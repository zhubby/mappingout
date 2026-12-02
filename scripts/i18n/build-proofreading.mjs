/**
 * [INPUT]: 依赖固定英文目录、逐篇校对记录、共用字段目录和技能模板解码。
 * [OUTPUT]: 校验篇目修订、原样模板代码和繁中校订，并返回覆盖统计。
 * [POS]: Build 译文编译与校对复核共用的记录入口。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import { preservesBuildStructure, buildProfessionPrefix } from '../../src/i18n/build-fields.ts';
import { decodeSkillTemplate } from '../wiki/lib/pvx-skills.mjs';
import { numericIssues } from './english-source.mjs';

const encodedBlock = /^[ \t]*>[A-Za-z0-9+/]{20,}(?:\r?\n[A-Za-z0-9+/]+)*={0,2}</gm;

function preservesBuildValues(source, translation) {
  const sourceBlocks = source.match(encodedBlock) ?? [];
  const translationBlocks = translation.match(encodedBlock) ?? [];
  if (sourceBlocks.length !== translationBlocks.length ||
      sourceBlocks.some((block, index) => block.trim() !== translationBlocks[index].trim())) return false;
  source = source.replace(encodedBlock, '');
  translation = translation.replace(encodedBlock, '');
  const sourceLines = source.split(/\r?\n/);
  const translationLines = translation.split(/\r?\n/);
  for (const [index, line] of sourceLines.entries()) {
    if (!decodeSkillTemplate(line)) continue;
    if (line.trim() !== translationLines[index]?.trim()) return false;
    // 模板代码可能含有与机译残留重名的字节序列。
    sourceLines[index] = '';
    translationLines[index] = '';
  }
  return numericIssues(sourceLines.join('\n'), translationLines.join('\n')).length === 0;
}

export function indexBuildProofreading(catalog, fields, records, sourceHash) {
  if (records.version !== 1 || records.locale !== 'zh-TW' ||
      records.status !== 'agent-reviewed-not-in-game-verified' ||
      records.sourceHash !== sourceHash || !Array.isArray(records.entries)) {
    throw Error('Invalid or stale Build proofreading records');
  }
  const builds = new Map(catalog.builds.map(build => [build.id, build]));
  const sourceFields = new Map(fields.map(field => [field.key, field]));
  const reviewed = new Set();
  const corrections = new Map();
  for (const { id, revid, notes, correctedFields } of records.entries) {
    const build = builds.get(id);
    if (!build || revid !== build.source.revid || reviewed.has(id) || typeof notes !== 'string' || !notes.trim() ||
        !correctedFields || typeof correctedFields !== 'object' || Array.isArray(correctedFields)) {
      throw Error('Invalid Build proofreading entry: ' + id);
    }
    reviewed.add(id);
    for (const [key, translation] of Object.entries(correctedFields)) {
      const field = sourceFields.get(key);
      if (!field || !key.startsWith(`builds/${id}/`) || typeof translation !== 'string' ||
          !translation.trim() || !preservesBuildStructure(field.text, translation) ||
          !preservesBuildValues(field.text, translation)) {
        throw Error('Invalid Build proofreading field: ' + key);
      }
      const hasName = ['title', 'name'].includes(field.path.at(-1));
      const prefix = hasName && field.text.match(buildProfessionPrefix)?.[0];
      if (prefix && translation.match(buildProfessionPrefix)?.[0] !== prefix) {
        throw Error('Invalid Build proofreading profession: ' + key);
      }
      corrections.set(key, translation);
    }
  }
  return { corrections, reviewed: reviewed.size, remaining: builds.size - reviewed.size };
}
