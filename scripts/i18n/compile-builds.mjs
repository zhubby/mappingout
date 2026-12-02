/**
 * [INPUT]: 依赖固定 Build 目录、共用字段目录、术语、译稿和逐篇校对记录。
 * [OUTPUT]: 导出待译片段，并编译繁中资料包及已校对篇目清单。
 * [POS]: Build 的离线资料编译入口，保留清单、数字及攻略链接。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import fs from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { Converter } from 'opencc-js';
import { buildFields, buildProfessionPrefix, buildStructurePattern, preservesBuildStructure, validateBuildLanguagePack } from '../../src/i18n/build-fields.ts';
import { projectPath } from '../lib/paths.mjs';
import { numericIssues, numericSignature } from './english-source.mjs';
import { indexBuildProofreading } from './build-proofreading.mjs';

const sourcePath = projectPath('public/data/builds.json');
const packPath = projectPath('public/data/i18n/zh-TW/builds.json');
const cachePath = projectPath('data/i18n/builds-zh-TW-drafts.json');
const recordsPath = projectPath('data/i18n/build-proofreading.json');
const hash = source => createHash('sha256').update(source).digest('hex');
const read = async path => JSON.parse(await fs.readFile(path, 'utf8'));
const traditional = Converter({ from: 'cn', to: 'twp' });
const [raw, cache, prior, zhTerms, editorial, enSkills, zhSkills, records] = await Promise.all([
  fs.readFile(sourcePath),
  read(cachePath),
  read(projectPath('data/i18n/zh-TW-translations.json')),
  read(projectPath('data/i18n/zh-TW-terms.json')),
  read(projectPath('data/i18n/zh-TW-editorial.json')),
  read(projectPath('public/data/i18n/en/skills.json')),
  read(projectPath('public/data/i18n/zh-TW/skills.json')),
  read(recordsPath),
]);
const catalog = JSON.parse(raw);
const fields = buildFields(catalog);
const sourceHash = hash(raw);
const [option, ...args] = process.argv.slice(2);
const [arg, provider] = args;
if (option === '--import-proofreading') {
  if (!args.length) throw Error('Usage: --import-proofreading BATCH.json ...');
  indexBuildProofreading(catalog, fields, records, sourceHash);
  const entries = new Map(records.entries.map(entry => [entry.id, entry]));
  for (const file of args) {
    const batch = await read(file);
    if (!Array.isArray(batch.entries)) throw Error('Invalid Build proofreading batch: ' + file);
    for (const entry of batch.entries) {
      const previous = entries.get(entry.id);
      if (previous && !sameProofreadingEntry(previous, entry)) {
        throw Error('Conflicting Build proofreading entry: ' + entry.id + ' in ' + file);
      }
      entries.set(entry.id, entry);
    }
  }
  const pendingRecords = { ...records, entries: [...entries.values()] };
  indexBuildProofreading(catalog, fields, pendingRecords, sourceHash);
  records.entries = catalog.builds.flatMap(({ id }) => entries.has(id) ? [entries.get(id)] : []);
}
const { corrections, reviewed, remaining } = indexBuildProofreading(catalog, fields, records, sourceHash);
const dictionary = new Map();
for (const [english, value] of Object.entries(zhTerms.terms)) dictionary.set(english, traditional(value.text));
for (const [english, value] of Object.entries(editorial.terms)) dictionary.set(english, value);
for (const [key, english] of Object.entries(enSkills.fields)) {
  if (/(?:\/name|\/attribute)$/.test(key) && /\p{Script=Han}/u.test(zhSkills.fields[key] ?? '')) {
    dictionary.set(english, zhSkills.fields[key]);
  }
}
for (const [english, translated] of Object.entries(cache.terms)) dictionary.set(english, translated);
const terms = [...dictionary].filter(([english, zh]) => english.length > 3 && /\p{Script=Han}/u.test(zh));
terms.sort(([left], [right]) => right.length - left.length);
const escape = text => text.replace(/[.*+?^{}$()|[\]\\]/g, '\\$&');
const proseTerms = new RegExp('(?<![A-Za-z0-9])(?:' + terms.map(([english]) => escape(english)).join('|') + ')(?![A-Za-z0-9])', 'g');
const separates = new RegExp('(' + buildStructurePattern.source + ')', buildStructurePattern.flags);
const corruption = /<unk>|MOPROTECT|@@PVX-|[\u2581\u2047\uFFFD]|\p{Co}/u;
const latin = /[A-Za-z]/;
const sourceLiteral = /^(?:https?:\/\/\S+|>?[A-Za-z0-9+/]{20,}={0,2}<?)$/;
const wikiListPrefix = /^(?:[:;]+[ \t]*[*#]*|[*#]+)[ \t]*/;

function accepts(source, translation) {
  return typeof translation === 'string' && !!translation.trim() && !corruption.test(translation) &&
    /^\S[^\r\n]*$/u.test(translation) && numericIssues(source, translation).length === 0;
}

function getDraft(source) {
  const key = hash(source);
  const candidate = dictionary.get(source) ?? cache.drafts[key] ?? prior.fields[key]?.text;
  return accepts(source, candidate) ? candidate : undefined;
}

function titleDraft(source, prefix) {
  const exact = getDraft(source);
  if (exact?.match(buildProfessionPrefix)?.[0] === prefix) return exact;
  const tail = source.slice(prefix.length).trimStart();
  if (!tail) return source;
  const draft = getDraft(tail);
  if (draft) return prefix + ' ' + draft;
  return source.replace(proseTerms, term => dictionary.get(term));
}

function replaceSegments(text, translate) {
  return text.split(separates).map((segment, index) => {
    if (index % 2 !== 0) return segment;
    const source = segment.trim();
    if (!latin.test(source) || sourceLiteral.test(source)) return segment;
    let translated = translate(source);
    if (translated === source) return segment;
    const prefix = source.match(wikiListPrefix)?.[0] ?? '';
    translated = prefix + translated.replace(wikiListPrefix, '');
    const offset = segment.indexOf(source);
    return segment.slice(0, offset) + translated + segment.slice(offset + source.length);
  }).join('');
}

function sameProofreadingEntry(left, right) {
  if (left.revid !== right.revid || left.notes !== right.notes || !right.correctedFields) return false;
  const fields = Object.entries(left.correctedFields);
  return fields.length === Object.keys(right.correctedFields).length &&
    fields.every(([key, value]) => right.correctedFields[key] === value);
}

async function write(path, data, indent) {
  const temporary = path + '.' + process.pid + '.tmp';
  try {
    await fs.writeFile(temporary, JSON.stringify(data, null, indent) + '\n');
    await fs.rename(temporary, path);
  } finally {
    await fs.rm(temporary, { force: true });
  }
}

if (option === '--export') {
  if (!arg) throw Error('Usage: --export OUTPUT.json');
  const pending = new Set();
  for (const { key, path, text } of fields) {
    if (corrections.has(key)) continue;
    const prefix = (path.at(-1) === 'title' || path.at(-1) === 'name') && text.match(buildProfessionPrefix)?.[0];
    if (prefix) {
      const tail = text.slice(prefix.length).trimStart();
      if (latin.test(tail) && !getDraft(tail) && getDraft(text)?.match(buildProfessionPrefix)?.[0] !== prefix) pending.add(tail);
      continue;
    }
    if (getDraft(text)) continue;
    replaceSegments(text, source => {
      if (!getDraft(source)) pending.add(source);
      return source;
    });
  }
  await write(arg, [...pending]);
  console.log({ exported: pending.size });
  process.exit(0);
}
if (option === '--import') {
  if (!arg || !provider) throw Error('Usage: --import DRAFTS.json PROVIDER');
  const translations = await read(arg);
  if (!translations || Array.isArray(translations) || typeof translations !== 'object') throw Error('Expected an English-to-Chinese object');
  let accepted = 0;
  let rejected = 0;
  for (const [english, candidate] of Object.entries(translations)) {
    const translated = typeof candidate === 'string' ? traditional(candidate.trim()) : candidate;
    if (!accepts(english, translated) || translated === english || !/\p{Script=Han}/u.test(translated)) {
      rejected++;
      continue;
    }
    cache.drafts[hash(english)] = translated;
    accepted++;
  }
  if (accepted) {
    cache.providers = [...new Set([...cache.providers, provider])];
    cache.drafts = Object.fromEntries(Object.entries(cache.drafts).sort(([left], [right]) => left.localeCompare(right)));
    await write(cachePath, cache);
  }
  console.log({ accepted, rejected, provider });
} else if (option && option !== '--import-proofreading') throw Error('Unknown Build translation option ' + option);

const covered = new Set();
const translatedFields = Object.create(null);
for (const { key, path, text } of fields) {
  const prefix = (path.at(-1) === 'title' || path.at(-1) === 'name') && text.match(buildProfessionPrefix)?.[0];
  const translated = corrections.get(key) ?? (prefix ? titleDraft(text, prefix) : getDraft(text) ?? replaceSegments(text, source => {
    const draft = getDraft(source);
    if (draft) return draft;
    const terminology = source.replace(proseTerms, term => dictionary.get(term));
    return accepts(source, terminology) ? terminology : source;
  }));
  if (translated === text || !preservesBuildStructure(text, translated)) continue;
  // 逐片段已排除模型残留。整节只复核数值，旧模板代码保留原字节。
  if (JSON.stringify(numericSignature(text)) !== JSON.stringify(numericSignature(translated))) continue;
  translatedFields[key] = translated;
  covered.add(path[1]);
}

const pack = {
  version: 1,
  locale: 'zh-TW',
  dataset: 'builds',
  sourceHash,
  reviewedBuildIds: records.entries.map(({ id }) => id),
  fields: translatedFields,
};
validateBuildLanguagePack(catalog, pack, pack.sourceHash);
const bytes = Buffer.byteLength(JSON.stringify(pack)) + 1;
if (bytes > 25 * 1024 * 1024) throw Error('Build language pack exceeds the static asset size limit');
if (option === '--import-proofreading') await write(recordsPath, records, 2);
await write(packPath, pack);
console.log({ translated: Object.keys(translatedFields).length, fields: fields.length, guides: covered.size, reviewed, remaining, bytes });
