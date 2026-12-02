/**
 * [INPUT]: 依赖版本、五套资料、Build 双语目录、逐篇校对记录与发布例外。
 * [OUTPUT]: 计算发布指纹并校验审校、许可与 Build 校订投影。
 * [POS]: 正式发布校验；资料变更使旧例外失效。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import { projectRoot } from '../lib/paths.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {validateI18n} from './validate-i18n.mjs';
import {buildFields, validateBuildLanguagePack} from '../../src/i18n/build-fields.ts';
import {indexBuildProofreading} from '../i18n/build-proofreading.mjs';

const root = projectRoot;
const buildSource = 'public/data/builds.json';
const buildTranslation = 'public/data/i18n/zh-TW/builds.json';
const buildProofreading = 'data/i18n/build-proofreading.json';
export const releaseInputs = [
  ...['catalog', 'armor', 'calendar', 'quests', 'skills'].flatMap(dataset => [
    `public/data/${dataset}.json`, `data/i18n/baseline/${dataset}.json`,
    ...['en', 'zh-TW'].map(locale => `public/data/i18n/${locale}/${dataset}.json`),
  ]),
  buildSource, buildTranslation, buildProofreading,
  'data/i18n/review.json', 'data/i18n/wiki-current-revisions.json',
  'public/fonts/manifest.json', 'src/i18n/en.json', 'src/i18n/zh-TW.json',
  'data/i18n/chinese-sources.json', 'data/i18n/huiji-sources.json',
  'data/i18n/zh-TW-terms.json', 'data/i18n/zh-TW-editorial.json',
  'data/i18n/zh-TW-provenance.json', 'data/i18n/legacy-search-aliases.json',
];
export function releaseFingerprint(directory = root) {
  const hash = createHash('sha256');
  for (const file of releaseInputs) hash.update(file + '\0').update(JSON.stringify(JSON.parse(fs.readFileSync(path.join(directory, file), 'utf8'))));
  return hash.digest('hex');
}

// Exceptions cover only the recorded editorial/licensing findings. Integrity,
// missing resources, stale Wiki revisions and source bindings always block.
export function applyReleaseException({version, findings, fingerprint, exception}) {
  if (!findings.length) return {errors: [], acceptedFindings: []};
  if (!exception || exception.version !== version || exception.fingerprint !== fingerprint || !exception.reason?.trim()) {
    return {errors: [...findings, 'Missing or stale version-specific release exception'], acceptedFindings: []};
  }
  const eligible = /^(?:\d+ (?:Chinese fields still require review against English Wiki|English fields still require Wiki source verification|translated fields require numeric\/token review|Chinese fields still contain untranslated Latin words)|Font distribution not approved: Friz Quadrata Std)$/;
  const actual = [...new Set(findings)].sort();
  const accepted = [...new Set(exception.acceptedFindings)].sort();
  if (actual.some(finding => !eligible.test(finding)) || JSON.stringify(actual) !== JSON.stringify(accepted)) {
    return {errors: [...findings, 'Release exception does not match the current eligible findings'], acceptedFindings: []};
  }
  return {errors: [], acceptedFindings: actual};
}

export function checkRelease(directory = root) {
  const validation = validateI18n(directory, true);
  const readJson = file => JSON.parse(fs.readFileSync(path.join(directory, file), 'utf8'));
  const version = readJson('package.json').version;
  if (version !== readJson('desktop/tauri.conf.json').version) validation.errors.push('Desktop and package versions differ');
  const rawBuilds = fs.readFileSync(path.join(directory, buildSource));
  const catalog = JSON.parse(rawBuilds);
  const sourceHash = createHash('sha256').update(rawBuilds).digest('hex');
  const fields = buildFields(catalog);
  const pack = readJson(buildTranslation);
  validateBuildLanguagePack(catalog, pack, sourceHash);
  const records = readJson(buildProofreading);
  const {corrections, reviewed, remaining} = indexBuildProofreading(catalog, fields, records, sourceHash);
  validation.stats.buildsReviewed = reviewed;
  validation.stats.buildsRemaining = remaining;
  if (remaining) validation.errors.push(`${remaining} PvX Build guides still require proofreading`);
  if (pack.reviewedBuildIds?.length !== reviewed ||
      records.entries.some(({ id }, index) => pack.reviewedBuildIds[index] !== id)) {
    validation.errors.push('Build language pack proofreading IDs differ from review records');
  }
  for (const {key, text} of fields) {
    if (corrections.has(key) && (pack.fields[key] ?? text) !== corrections.get(key)) {
      validation.errors.push('Build proofreading correction differs: ' + key);
    }
  }
  const exceptionPath = path.join(directory, 'data/i18n/release-exception.json');
  const exception = fs.existsSync(exceptionPath) ? readJson('data/i18n/release-exception.json') : null;
  return {...validation, ...applyReleaseException({version, findings: validation.errors, fingerprint: releaseFingerprint(directory), exception})};
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = checkRelease();
  console.log(JSON.stringify(result, null, 2));
  if (result.errors.length) process.exitCode = 1;
}
