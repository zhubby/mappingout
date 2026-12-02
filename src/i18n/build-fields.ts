/**
 * [INPUT]: 依赖固定 Build 目录、攻略链接及技能栏占位符。
 * [OUTPUT]: 提供繁中字段路径、结构校验和已校对篇目校验。
 * [POS]: Build 译文编译、分发校验和运行投影共用的字段目录。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import type { BuildCatalog } from '../shared/contracts/builds';

export interface BuildField {
  key: string;
  path: (string | number)[];
  text: string;
}

export function buildFields(catalog: BuildCatalog): BuildField[] {
  const fields: BuildField[] = [];
  catalog.builds.forEach((build, index) => {
    const add = (text: string | undefined, ...path: BuildField['path']) => {
      if (text?.trim()) fields.push({
        key: ['builds', build.id, ...path].join('/'),
        path: ['builds', index, ...path],
        text,
      });
    };
    add(build.title, 'title');
    add(build.archiveReason, 'archiveReason');
    build.bars.forEach((bar, barIndex) => {
      add(bar.name, 'bars', barIndex, 'name');
      bar.attributes.forEach((attribute, attributeIndex) =>
        add(attribute.name, 'bars', barIndex, 'attributes', attributeIndex, 'name'));
      bar.skills.forEach((skill, slot) =>
        add(skill.replacement?.description, 'bars', barIndex, 'skills', slot, 'replacement', 'description'));
    });
    build.sections.forEach((section, sectionIndex) => {
      add(section.title, 'sections', sectionIndex, 'title');
      add(section.text, 'sections', sectionIndex, 'text');
      section.links.forEach((link, linkIndex) =>
        add(link.label, 'sections', sectionIndex, 'links', linkIndex, 'label'));
    });
  });
  return fields;
}

export const buildStructurePattern = /@@PVX-(?:BAR|LINK)-\d+@@|^[ \t]*[*#]+(?=[^*#]|$)|\r?\n/gm;
export const buildProfessionPrefix = /^(?:Any|Mo|Me|Rt|[WRNEAPD])[ \t]*\/[ \t]*(?:Any|Mo|Me|Rt|[WRNEAPD])?(?=\s|:|$)/i;

export interface BuildLanguagePack {
  version: 1;
  locale: 'zh-TW';
  dataset: 'builds';
  sourceHash: string;
  reviewedBuildIds?: string[];
  fields: Record<string, string>;
}

export function preservesBuildStructure(source: string, translation: string): boolean {
  const tokens = (value: string) => value.match(buildStructurePattern) ?? [];
  const expected = tokens(source);
  const actual = tokens(translation);
  return expected.length === actual.length && expected.every((token, index) => token === actual[index]);
}

export function validateBuildLanguagePack(catalog: BuildCatalog, pack: BuildLanguagePack, sourceHash: string): BuildField[] {
  if (pack?.version !== 1 || pack.locale !== 'zh-TW' || pack.dataset !== 'builds' ||
      pack.sourceHash !== sourceHash || !pack.fields || typeof pack.fields !== 'object' || Array.isArray(pack.fields)) {
    throw Error('Invalid or stale Build translation pack');
  }
  const fields = buildFields(catalog).filter(({ key }) => Object.hasOwn(pack.fields, key));
  if (!fields.length || Object.keys(pack.fields).length !== fields.length) throw Error('Invalid Build translation keys');
  if (pack.reviewedBuildIds !== undefined) {
    const translatedIds = new Set(fields.map(({ path }) => catalog.builds[path[1] as number].id));
    if (!Array.isArray(pack.reviewedBuildIds) ||
        new Set(pack.reviewedBuildIds).size !== pack.reviewedBuildIds.length ||
        pack.reviewedBuildIds.some(id => !translatedIds.has(id))) {
      throw Error('Invalid Build proofreading IDs');
    }
  }
  for (const { key, path, text } of fields) {
    const translated = pack.fields[key];
    const hasName = path.at(-1) === 'title' || path.at(-1) === 'name';
    const prefix = hasName ? text.match(buildProfessionPrefix)?.[0] : undefined;
    if (typeof translated !== 'string' || !translated.trim() || !preservesBuildStructure(text, translated) ||
        (prefix && translated.match(buildProfessionPrefix)?.[0] !== prefix)) {
      throw Error('Invalid Build translation field: ' + key);
    }
  }
  return fields;
}
