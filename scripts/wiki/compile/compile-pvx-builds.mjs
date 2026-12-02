/**
 * [INPUT]: 依赖 PvXwiki 固定快照、本地技能版本和变身技能修订。
 * [OUTPUT]: 编译攻略、技能栏、变身说明、游戏模板、重定向与覆盖统计。
 * [POS]: Build 静态目录编译入口；刷新和构建均可在离线环境复现。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import fs from 'node:fs/promises';
import { projectPath } from '../../lib/paths.mjs';
import { plainText, templates } from '../lib/wikitext.mjs';
import { createBuildSkillResolver, decodeSkillTemplate, encodeSkillTemplate } from '../lib/pvx-skills.mjs';
import { skillFacts } from '../lib/skill-facts.mjs';

const read = async file => JSON.parse(await fs.readFile(projectPath(file), 'utf8'));
const [snapshot, skills, aliases, wiki] = await Promise.all([
  read('data/wiki/pvx-builds.json'), read('public/data/skills.json'),
  read('data/wiki/inputs/pvx-skill-aliases.json'), read('data/wiki/index.json'),
]);
const resolveSkill = createBuildSkillResolver(skills, {
  ...wiki.aliases,
  'Draw Condition': 'Draw Conditions', 'Rend Enchantment': 'Rend Enchantments',
  'GoLE': 'Glyph of Lesser Energy', 'UA': 'Unyielding Aura', 'Steadfast Soul': 'Aura of Stability',
  // Archive:Team - Moebius E-Denial（1265380）的两组完整技能栏均确认此简称。
  'Ressmonkey Fear Me': '"Fear Me!"',
}, aliases.aliases);
const professions = [
  ['w', 'warrior'], ['r', 'ranger'], ['mo', 'monk'], ['n', 'necromancer'], ['me', 'mesmer'],
  ['e', 'elementalist'], ['a', 'assassin'], ['rt', 'ritualist'], ['p', 'paragon'], ['d', 'dervish'],
];
const professionIds = new Map(professions.flatMap((names, index) => names.map(name => [name, index + 1])));
const attributeNames = [
  'Fast Casting', 'Illusion Magic', 'Domination Magic', 'Inspiration Magic', 'Blood Magic', 'Death Magic',
  'Soul Reaping', 'Curses', 'Air Magic', 'Earth Magic', 'Fire Magic', 'Water Magic', 'Energy Storage',
  'Healing Prayers', 'Smiting Prayers', 'Protection Prayers', 'Divine Favor', 'Strength', 'Axe Mastery',
  'Hammer Mastery', 'Swordsmanship', 'Tactics', 'Beast Mastery', 'Expertise', 'Wilderness Survival',
  'Marksmanship', '', '', '', 'Dagger Mastery', 'Deadly Arts', 'Shadow Arts', 'Communing',
  'Restoration Magic', 'Channeling Magic', 'Critical Strikes', 'Spawning Power', 'Spear Mastery',
  'Command', 'Motivation', 'Leadership', 'Scythe Mastery', 'Wind Prayers', 'Earth Prayers', 'Mysticism',
];
const attributeProfessions = [
  5,5,5,5,4,4,4,4,6,6,6,6,6,3,3,3,3,1,1,1,1,1,2,2,2,2,0,0,0,7,7,7,8,8,8,7,8,9,9,9,9,10,10,10,10,
];
const normalize = value => value.toLowerCase().replace(/[^a-z]/g, '');
const attributeKeys = attributeNames.map(normalize);
const attributeAliases = new Map([
  ['earthp', 43], ['earp', 43], ['earthprayer', 43], ['earthm', 9], ['airm', 8],
  ['wilder', 24], ['marks', 25], ['sword', 20], ['critical', 35], ['spirit', 32],
]);
const pveCategories = new Set(['farming', 'running', 'general', 'hero', 'pve', 'pve team', 'quest', 'sc']);
const pvpCategories = new Set(['pvp', 'pvp team', 'ab', 'cm', 'codex', 'fa', 'gvg', 'ha', 'hb', 'jq', 'ra', 'ta']);
const pageKey = title => title.replaceAll('_', ' ').trim();
const pageId = page => 'pvx:' + page.pageid;
const index = new Map(snapshot.pages.map(page => [pageKey(page.title), page]));
const foldedIndex = new Map(snapshot.pages.map(page => [pageKey(page.title).toLowerCase(), page]));
function findPage(title) {
  const key = pageKey(title);
  return index.get(key) ?? foldedIndex.get(key.toLowerCase());
}
const barPattern = /\[build(?=\s|\])([^\]]*)\]((?:(?!\[\/?build(?=\s|\]))[\s\S])*?)\[\/build\s*\]/gi;
const openBarPattern = /\[build(?=\s|\])([^\]]*)\]((?:[ \t]*\[(?!\/build\b)[^\]\r\n]*\]){1,8})/gi;
const inlineBarNames = new Set(['mini skill bar', 'miniskillbar', 'skill bar', 'scalable skill bar', 'pvxsmall', 'pvxbig']);
const archive = new Set(Object.entries(snapshot.namespaces).filter(([name])=>name==='Archive').map(([, value])=>value.id));
const redirects = Object.create(null);
const builds = [];
const ursanBlessing = resolveSkill({ gameId: 2374 });
if (!ursanBlessing.variantId) throw Error('Ursan Blessing is missing from the skill library');
const transformationSkills = new Map();
for (const id of [63158, 63595, 63596, 63597, 63599]) {
  const page = await read(`data/wiki/pages/${id}.json`);
  const facts = skillFacts(page);
  if (!facts?.description) throw Error('Missing transformation skill description: ' + page.title);
  transformationSkills.set(page.title, {
    pageid: id,
    revid: page.revid,
    revisionUrl: page.revisionUrl,
    description: facts.description,
    parent: { skillId: ursanBlessing.skillId, variantId: ursanBlessing.variantId, gameId: ursanBlessing.gameId },
  });
}
const barMarker = /@@PVX-BAR-(\d+)@@/g;

function normalizeMarkup(text) {
  return text.replace(/\{\{\{!\}\}/g, '{@@PVX-PIPE@@')
    .replace(/\{\{!\}\}/g, '@@PVX-PIPE@@')
    .replace(/(\{\{skill pvxicon\|[^{}\n]+)\}(?=\{\{skill pvxicon\|)/gi, '$1}} ')
    // 保留固定修订中的常驻与每月属性方案。
    .replace(/\{\{#ifeq:\s*\{\{CURRENTMONTH\}\}\s*\|\s*(\d{1,2})\s*\|\s*(\[build[^\]]+\])\s*\|\s*(\[build[^\]]+\])\s*\}\}((?:\s*\[[^\]\n]+\])+\s*\[\/build\])/gi,
      (_, month, seasonal, regular, slots) => regular + slots + '\n' + seasonal.replace(/\]$/, ' name="Flux · month ' + month + '"]') + slots);
}

function expandTabs(text) {
  for (const template of templates(text)) {
    if (/^tabber$/i.test(template.name)) {
      const tabs = Object.entries(template.fields).filter(([key]) => key.startsWith('text'));
      const expanded = tabs.map(([key, value]) => {
        const title = template.fields['title' + key.slice(4)];
        return (title ? '\n\n' + title + '\n\n' : '') + expandTabs(value);
      }).join('\n\n');
      if (expanded) text = text.replace(template.raw, expanded);
    }
  }
  return text;
}

function professionPair(value = '') {
  return value.split('/').map(name => professionIds.get(normalize(name)));
}

function attributeId(rawName, primary, secondary) {
  const key = normalize(rawName);
  if (attributeKeys.includes(key)) return attributeKeys.indexOf(key);
  if (attributeAliases.has(key)) return attributeAliases.get(key);
  const ids = attributeKeys.flatMap((name, id) => key.length >= 3 && name.startsWith(key) ? [id] : []);
  const relevant = ids.filter(id => [primary, secondary].includes(attributeProfessions[id]));
  if (relevant.length === 1) return relevant[0];
  if (ids.length === 1) return ids[0];
}

function matchSlot(raw, mode) {
  let name = raw.trim();
  if (/^(?:optional(?:\s+skill)?|opt|empty|no skill|none|n\/a|[-–—?]+|\d+(?:st|nd|rd|th) skill)?$/i.test(name)) {
    return resolveSkill({ gameId: 0, name });
  }
  name = name.replace(/\s*\|\s*(?:@)?\d+\s*$/, '').trim();
  const slot = resolveSkill({ name, mode });
  const replacement = !slot.skillId && transformationSkills.get(slot.name);
  return replacement ? { ...slot, replacement } : slot;
}

function readBar(parameters, body, mode, context = {}) {
  const pairs = [...parameters.matchAll(/([\w -]*?\w)\s*=\s*(?:"([^"]*)"|([^\s\]]+))/g)]
    .map(([, key, quoted, bare]) => [key.trim(), quoted ?? bare]);
  const fields = Object.fromEntries(pairs.map(([key, value]) => [normalize(key), value]));
  const [primary, secondary] = professionPair(fields.prof || context.prof || '');
  const name = context.name || fields.name;
  const attributes = pairs.filter(([key, value]) => /^\d+(?:\+\d+)*$/.test(value) && !/^(?:name|prof|position|level)$/i.test(key))
    .map(([key, rank]) => {
      const id = attributeId(key, primary, secondary);
      return { ...(id === undefined ? {} : { id }), name: attributeNames[id] || key.replaceAll('_', ' '), rank };
    });
  const slots = [...body.matchAll(/\[([^\]\n]*)\]/g)].map(match => matchSlot(match[1], mode));
  if (!slots.length) return;
  if (slots.length < 8) slots.push(...Array.from({ length: 8 - slots.length }, () => matchSlot('', mode)));
  const templateAttributes = attributes.map(({ id, rank }) => ({ id, rank: Number(rank.split('+')[0]) }));
  const code = slots.length === 8 && primary && templateAttributes.every(({id})=>id!==undefined) && slots.every(slot => slot.gameId !== undefined)
    ? encodeSkillTemplate({ primary, secondary: secondary ?? 0, attributes: templateAttributes, skillIds: slots.map(slot => slot.gameId) }) : undefined;
  return { ...(name && { name: plainText(name) }), primary, secondary, attributes, skills: slots, code };
}

function readCode(code, context) {
  code = code.trim();
  const parsed = decodeSkillTemplate(code);
  if (!parsed) return;
  const { primary, secondary, attributes, skillIds } = parsed;
  return { name: context.name && plainText(context.name), primary, secondary, attributes: attributes.map(({ id, rank }) => ({
    id, name: attributeNames[id] || 'Attribute ' + id, rank,
  })), skills: skillIds.map(gameId => resolveSkill({ gameId })), code };
}

function popBars(text, bars, mode, context = {}) {
  const keep = bar => {
    if (!bar) return '';
    bars.push(bar);
    return '\n@@PVX-BAR-' + (bars.length - 1) + '@@\n';
  };
  for (const template of templates(text)) {
    const kind = template.name.toLowerCase();
    const fields = template.fields;
    if (kind === 'variantbar') {
      const input = fields.template || fields.code || '';
      const outer = { name: fields.name, prof: fields.prof };
      const encoded = input.match(/^\[build\s*;\s*([A-Za-z0-9+/=]+)\s*\]$/i)?.[1] ?? input;
      const decoded = readCode(encoded, outer);
      const replacement = decoded ? keep(decoded) : popBars(input, bars, mode, outer);
      text = text.replace(template.raw, replacement || plainText(fields.name || ''));
    } else if (inlineBarNames.has(kind)) {
      const first = kind === 'scalable skill bar' ? 2 : 1;
      const slots = Array.from({ length: 8 }, (_, i) => fields[i + first] ?? '');
      text = text.replace(template.raw, () => keep(readBar('', slots.map(slot => '[' + slot + ']').join(''), mode, context)));
    } else if (/^(?:skill template|template code|build template|skilltemplate|template)$/.test(kind)) {
      const code = Object.values(fields).find(value => decodeSkillTemplate(value));
      if (code) text = text.replace(template.raw, keep(readCode(code, { name: fields.name || context.name })));
    } else if (/\{\{|\[build(?=\s|\])/i.test(Object.values(fields).join(' '))) {
      const inner = template.raw.slice(2, -2);
      text = text.replace(template.raw, '{{' + popBars(inner, bars, mode, context) + '}}');
    }
  }
  text = text.replace(/\[build\s*;\s*([A-Za-z0-9+/=]+)\s*\]/gi, (raw, code) => {
    const decoded = readCode(code, context);
    return decoded ? keep(decoded) : raw;
  }).replace(barPattern, (_, parameters, body) => keep(readBar(parameters, body, mode, context)))
    .replace(openBarPattern, (_, parameters, body) => keep(readBar(parameters, body, mode, context)));
  return text.replace(/<(?:\/)?pvx(?:big|small)\b[^>]*>/gi, '');
}

function remainingInlineBars(text, bars, mode) {
  // 历史页面会将技能栏放在跨区段的表格和模板内。
  return text.replace(/\{\{\s*(?:mini skill bar|miniskillbar|skill bar|scalable skill bar|pvxsmall|pvxbig)\s*(?:\|[^{}]*)?\}\}/gi,
    raw => popBars(raw, bars, mode));
}

function canonicalWikiUrl(title) {
  return snapshot.site + '/wiki/' + encodeURIComponent(title.replaceAll(' ', '_')).replaceAll('%3A', ':');
}

function cleanup(text, mode) {
  const references = [];
  const placeholder = (label, url, target, skill) => {
    references.push({ label: plainText(label), ...(skill?.skillId && skill?.variantId
      ? { skill: { skillId: skill.skillId, variantId: skill.variantId, gameId: skill.gameId } }
      : { url, target }) });
    return '@@PVX-LINK-' + (references.length - 1) + '@@';
  };
  const normalized = text.replace(/\[\[([^\]\n]+)\]\]/g, (original, raw) => {
    const [untrimmed, ...parts] = raw.split('|');
    const title = untrimmed.trim().replace(/^:/, '');
    const label = parts.at(-1) || title.replace(/^[^:]+:(?=.)/, '');
    if (/^(?:category|de|fr|es|pl|ja):/i.test(title)) return '';
    if (/^(?:file|image):/i.test(title)) return placeholder(parts.length ? label : title.slice(title.indexOf(':') + 1), canonicalWikiUrl(title));
    const [pageTitle, fragment] = title.split('#');
    const target = findPage(pageTitle);
    const hash = fragment ? '#' + encodeURIComponent(fragment.replaceAll(' ', '_')) : '';
    const url = /^(?:gww?|guildwiki):/i.test(title)
      ? 'https://wiki.guildwars.com/wiki/' + encodeURIComponent(pageTitle.replace(/^[^:]+:/, '').replaceAll(' ', '_')) + hash
      : canonicalWikiUrl(pageTitle) + hash;
    const skill = /^(?:gww?|guildwiki):/i.test(title) && resolveSkill({ name: pageTitle.replace(/^[^:]+:/, '').replaceAll('_', ' '), mode });
    return placeholder(label, url, target && pageId(target), skill?.skillId ? skill : undefined);
  }).replace(/\[(https?:\/\/[^\s\]]+)(?:\s+([^\]]+))?\]/gi, (_,url,label)=>placeholder(label || url,url))
    .replace(/<tabber\b[^>]*>|<\/tabber>|^\|-?\|?\s*$/gim,'')
    .replace(/__\w+__/g, '');
  let rendered = normalized;
  for (let pass = 0; pass < 6; pass++) {
    const previous = rendered;
    for (const template of templates(rendered)) {
      const { fields, name, raw } = template;
      const kind = name.toLowerCase();
      let replacement;
      if (/^(?:real-vetting|tocright|toc|farmcat|dungeon build|costume brawl build)$/.test(kind) || / nav(?:box)?$/.test(kind)) replacement = '';
      else if (['youtube', '#tag:youtube'].includes(kind) && /^[\w-]{11}$/.test(fields[1] || '')) replacement = placeholder('YouTube', 'https://www.youtube.com/watch?v=' + fields[1]);
      else if (/^(?:inlinepvx|(?:skill )?pvxicon|skill icon|icon|optional skill)$/.test(kind)) {
        const label = plainText(fields[1] || fields.name || '');
        const skill = resolveSkill({ name: label, mode });
        replacement = skill.skillId ? placeholder(label, undefined, undefined, skill) : label;
      } else if (kind === 'professionicon') replacement = fields[1] || '';
      else if (professions.some(([, name]) => name === kind)) replacement = name[0].toUpperCase() + name.slice(1).toLowerCase();
      else if (/^(?:(?:template:)?beginner-build|anchor|fixbunching)$/.test(kind)) replacement = '';
      else if (kind.startsWith('formatnum:')) replacement = name.slice('formatnum:'.length);
      else if (kind === 'unknown' || kind === 'n/a') replacement = kind === 'unknown' ? 'Unknown' : 'N/A';
      else if (kind === 'userbox') replacement = fields[4] || '';
      else if (kind === 'gw') {
        const label = plainText(fields[1] || '');
        const skill = resolveSkill({ name: label, mode });
        replacement = label ? placeholder(label, 'https://wiki.guildwars.com/wiki/' + encodeURIComponent(label.replaceAll(' ', '_')), undefined, skill) : '';
      }
      else if (/^(?:template:)?equipment-template$/.test(kind)) replacement = Object.values(fields).filter(Boolean).join(' · ');
      else if (kind.startsWith('requires-')) replacement = kind.replace('requires-', 'Requires ').replaceAll('-', ' ');
      else if (/^(?:tabber|equipment|flux|loglink|build-stub|build[- ]update|hero mode|beginnerteamnavbox|user:vegetaledefender\/collapsible|archive-pending|rewrite|merge(?:-draft)?)$/.test(kind)) replacement = Object.values(fields).filter(Boolean).join('\n\n');
      else if (kind === 'variantbar' && fields.template?.includes('@@PVX-BAR-')) replacement = [fields.name, fields.template].filter(Boolean).join('\n\n');
      else if (!Object.keys(fields).length && /^(?:build|archive):/i.test(name)) {
        const target = findPage(name);
        replacement = placeholder(name.replace(/^[^:]+:/, ''), canonicalWikiUrl(name), target && pageId(target));
      }
      if (replacement !== undefined) rendered = rendered.replace(raw, () => replacement);
    }
    if (previous === rendered) break;
  }
  const cleaned = plainText(rendered).replaceAll('@@PVX-PIPE@@', '|')
    .replace(/^[ \t]*\{\|[^\n]*|^[ \t]*\|\}[^\n]*|^[ \t]*\|-[^\n]*$/gm, '')
    .replace(/^[ \t]*[!|]+[ \t]*(?:[^|\n]*\b(?:style|class|colspan|rowspan)\s*=[^|\n]*\|\s*)?/gm, '')
    .replace(/\s+(?:!!|\|\|)\s+/g, ' · ').replace(/\n{3,}/g, '\n\n').trim();
  const links = [];
  const remapped = cleaned.replace(/@@PVX-LINK-(\d+)@@/g, (_, id) => {
    links.push(references[Number(id)]);
    return '@@PVX-LINK-' + (links.length - 1) + '@@';
  });
  return { text: remapped, links };
}

function articleSections(text, bars, mode) {
  const inSourceOrder = [];
  const expanded = remainingInlineBars(popBars(expandTabs(normalizeMarkup(text)), bars, mode), bars, mode);
  const ordered = expanded.replace(barMarker, (_, index) => {
    inSourceOrder.push(bars[Number(index)]);
    return '@@PVX-BAR-' + (inSourceOrder.length - 1) + '@@';
  });
  bars.splice(0, bars.length, ...inSourceOrder);
  const pieces = ordered.split(/^(={2,6})[ \t]*([^=\n]+?)[ \t]*\1[ \t]*$/gm);
  const sections = [];
  for (let i = 0; i < pieces.length; i += i === 0 ? 1 : 3) {
    const title = i ? plainText(pieces[i + 1]) : '';
    const level = i ? pieces[i].length : 2;
    const content = cleanup(pieces[i ? i + 2 : 0], mode);
    if (title || content.text) sections.push({ title, level, ...content });
  }
  return sections;
}

for (const page of snapshot.pages) {
  const revision = page.revisions[0];
  let wikitext = revision.slots.main.content.replace(/<!--[\s\S]*?-->/g, '');
  for (const fragment of snapshot.expansions?.[page.pageid] ?? []) {
    if (revision.revid !== fragment.sourceRevid || !wikitext.includes(fragment.raw)) {
      throw Error('PvX template invocation does not match the source revision: ' + page.title + ' · ' + fragment.raw);
    }
    wikitext = wikitext.replaceAll(fragment.raw, () => fragment.expanded.trim());
  }
  const redirect = wikitext.match(/^\s*#redirect\s*\[\[([^\]#]+)(?:#[^\]]*)?\]\]/i);
  if (redirect) {
    const target = findPage(redirect[1]);
    if (!target) throw Error('PvX missing redirect target: ' + page.title);
    redirects[pageId(page)] = pageId(target);
    continue;
  }
  const vetting = templates(wikitext, 'Real-Vetting')[0]?.fields || {};
  const category = Object.entries(vetting).flatMap(([key, value]) => /^\d+$/.test(key) ? [value.trim().toLowerCase()] : []);
  const categories = [...new Set(category.filter(value => pveCategories.has(value) || pvpCategories.has(value)))];
  const title = page.title.replace(/^[^:]+:/, '');
  const mode = categories.some(value=>pvpCategories.has(value)) || /\b(?:pvp|codex)\b/i.test(title) ? 'pvp'
    : page.ns === snapshot.namespaces.Build.id || categories.some(value=>pveCategories.has(value)) ? 'pve' : undefined;
  const rating = (vetting.rating || 'unrated').toLowerCase().trim();
  const status = archive.has(page.ns) ? 'archived' : rating;
  const bars = [];
  const sections = articleSections(wikitext, bars, mode);
  const [titlePrimary, titleSecondary] = professionPair(title.split(' ')[0]);
  const primary = titlePrimary || bars[0]?.primary;
  const secondary = titlePrimary ? titleSecondary : bars[0]?.secondary;
  const pageUrl = canonicalWikiUrl(page.title);
  const parentPath = page.title.slice(0, page.title.lastIndexOf('/'));
  const parent = findPage(parentPath);
  const source = { title: page.title, pageid: page.pageid, revid: revision.revid, timestamp: revision.timestamp,
    revisionUrl: pageUrl + '?oldid=' + revision.revid, historyUrl: pageUrl + '?action=history' };
  for (const bar of bars) {
    if (!bar.primary && primary && !/^team\b/i.test(title)) {
      bar.primary = primary;
      bar.secondary = secondary;
    }
  }
  builds.push({ id: pageId(page), title, status, mode, categories, primary, secondary, bars, sections, source,
    ...(parent && { parentId: pageId(parent) }), ...(vetting.reason1 && { archiveReason: plainText(vetting.reason1) }) });
}

const ordering = { great: 0, good: 1, testing: 2, unrated: 3, archived: 4 };
builds.sort((left, right) => (ordering[left.status] ?? 3) - (ordering[right.status] ?? 3) || left.title.localeCompare(right.title, 'en'));
const slots = builds.flatMap(build => build.bars.flatMap(bar => bar.skills));
const linked = slots.filter(slot => slot.skillId).length;
const replacementLinked = slots.filter(slot => slot.replacement).length;
const unresolved = new Map();
for (const slot of slots) {
  if (slot.gameId === 0 || slot.skillId || slot.replacement) continue;
  const label = slot.name || String(slot.gameId);
  unresolved.set(label, (unresolved.get(label) ?? 0) + 1);
}
const coverage = { pages: snapshot.pages.length, builds: builds.length, redirects: Object.keys(redirects).length,
  bars: builds.reduce((sum, build)=>sum+build.bars.length, 0), linked, replacementLinked,
  unresolved: Object.fromEntries([...unresolved].sort((a,b)=>b[1]-a[1] || a[0].localeCompare(b[0]))) };
const header = JSON.stringify({ version: 1, source: snapshot.site, license: snapshot.license.deedUrl, redirects, coverage });
const output = header.slice(0, -1) + ',"builds":[\n' + builds.map(build=>JSON.stringify(build)).join(',\n') + '\n]}\n';
const target = projectPath('public/data/builds.json');
const temporary = target + '.' + process.pid + '.tmp';
try {
  await fs.writeFile(temporary, output);
  await fs.rename(temporary, target);
} finally {
  await fs.rm(temporary, { force: true });
}
console.log('PvXwiki', { ...coverage, unresolved: unresolved.size });
