/**
 * [INPUT]: 依赖 Wiki 信息框、顶层分隔符、表格、技能职业与链接解析。
 * [OUTPUT]: 提取修訂引用、NPC 服務、同盟地點、掉落身份與完整條件及武器事實。
 * [POS]: 對象事實解析；掉落註解獨立於物品身份，同盟歧義阻斷編譯。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import { templates, plainText, section, links, splitTopLevel } from './wikitext.mjs';
import { professions } from './skill-facts.mjs';
import { wikiTables } from './tables.mjs';

export function reference(page) {
  const { title, pageid, revid, url, revisionUrl, revisedAt, retrievedAt } = page;
  return { title, pageid, revid, url, revisionUrl, revisedAt, retrievedAt };
}
function npcService(value = '') {
  const cells = splitTopLevel(value.replace(/\{\{\s*(?:pipe|!)\s*\}\}/gi, '|'));
  // 服务表格只把首个顶层管道前段视作属性，链接内及后续管道保留。
  return plainText(cells.length > 1 ? cells.slice(1).join('|') : cells[0]);
}
function npcAllianceLocations(page) {
  const parts = page.wikitext.split(/^==\s*([^=\n]+?)\s*==\s*$/m), sections = [];
  for (let i = 1; i < parts.length; i += 2) {
    if (!/^(?:locations?|missions?)$/i.test(parts[i].trim())) continue;
    const rows = parts[i + 1].split('\n').map((raw, index) => {
      const list = /^\s*(\*+)\s*(.*?)\s*$/.exec(raw);
      return { raw, line: index + 1, heading: parts[i].trim(), depth: list?.[1].length || 0, body: list?.[2] || '', locations: templates(raw, 'NPC location') };
    }).filter(row => row.raw.trim());
    sections.push({ rows, alliance: /\balliances?\b/i.test(parts[i + 1]) });
  }
  if (!sections.some(value => value.alliance)) return '';
  const fail = (row, reason) => { throw new Error(`NPC alliance locations: ${page.title} (${row.heading}, line ${row.line}): ${reason}`); };
  const identity = value => value.replaceAll('_', ' ').replace(/\s+/g, ' ').trim().toLowerCase();
  const locationIdentity = template => {
    const location = template.fields[1]?.trim() || '';
    return identity(/^\[\[[^\]\n]+\]\]$/.test(location) ? links(location)[0]?.title || '' : plainText(location));
  };
  const counts = new Map();
  for (const { rows } of sections) for (const row of rows) {
    for (const template of row.locations) {
      let positional = 0; const seen = new Set();
      for (const parameter of splitTopLevel(template.raw.slice(2, -2)).slice(1)) {
        const pair = splitTopLevel(parameter, '='), key = pair.length > 1 ? pair[0].trim() : String(++positional);
        if (!['1', '2'].includes(key) || seen.has(key)) fail(row, 'Unknown or repeated NPC location parameter');
        seen.add(key);
      }
      if (!locationIdentity(template) || /[{}\[\]]/.test(plainText(template.raw))) fail(row, 'Incomplete NPC location');
      const key = locationIdentity(template); counts.set(key, (counts.get(key) || 0) + 1);
    }
    const remainder = row.locations.reduce((text, template) => text.replace(template.raw, ''), row.raw);
    for (const location of links(remainder)) {
      const key = identity(location.title); counts.set(key, (counts.get(key) || 0) + 1);
    }
  }
  const output = [];
  for (const { rows, alliance } of sections) {
    if (!alliance) continue;
    if (rows.some(row => !row.depth)) fail(rows.find(row => !row.depth), 'Unexplained section context');
    let ancestors = [];
    rows.forEach((row, index) => {
      ancestors = ancestors.filter(parent => parent.depth < row.depth);
      if (/\balliances?\b/i.test(row.raw)) {
        if (row.locations.length !== 1) fail(row, 'Expected one complete NPC location');
        const template = row.locations[0], start = row.raw.indexOf(template.raw);
        if (!/^\s*\*+\s*$/.test(row.raw.slice(0, start)) || !/^\s*\(\s*(?:Kurzick|Luxon)\s+\[\[\s*alliance\s*\]\]\s*\)\s*$/i.test(row.raw.slice(start + template.raw.length)) || (row.raw.match(/\balliances?\b/gi) || []).length !== 1) fail(row, 'Unexplained alliance condition');
        if (ancestors.length !== row.depth - 1 || ancestors.some((parent, depth) => parent.depth !== depth + 1 || !/^\[\[[^\]|#\n]+\]\]$/.test(parent.body))) fail(row, 'Conditional or missing list ancestor');
        if (rows[index + 1]?.depth > row.depth) fail(row, 'Alliance location is not a leaf');
        if (counts.get(locationIdentity(template)) !== 1) fail(row, 'Ambiguous repeated location');
        output.push(plainText(row.body));
      }
      ancestors.push(row);
    });
  }
  return output.join('\n');
}
function npcDrops(page) {
  const drops = [], conditions = [];
  for (const line of section(page.wikitext, 'Items dropped').split('\n')) {
    const body = /^\s*\*+\s*(.*?)\s*$/.exec(line)?.[1];
    if (!body) continue;
    const [main, ...annotation] = splitTopLevel(body, '(');
    drops.push(...links(main).map(link => link.title), ...templates(main, 'Item icon').map(template => plainText(template.fields[1])));
    if (annotation.length && !/^unique(?: item)?\)$/i.test(plainText(annotation.join('(')).trim())) conditions.push(plainText(body));
  }
  return {
    drops: [...new Set(drops)].filter(title => title && !/^(?:unique(?: item)?$|Category:)/i.test(title)),
    ...(conditions.length ? { dropConditionsText: conditions.join('\n') } : {})
  };
}
export function npcFacts(page) {
  const box = templates(page.wikitext, 'NPC infobox')[0]?.fields;
  if (!box) throw new Error(`Missing NPC infobox: ${page.title}`);
  const aliases = { w: 1, r: 2, mo: 3, n: 4, me: 5, e: 6, a: 7, rt: 8, p: 9, d: 10 };
  const profession = value => Object.entries(professions).find(([name]) => name.toLowerCase() === plainText(value).toLowerCase())?.[1] ?? aliases[plainText(value).toLowerCase()] ?? 0;
  const areaText = ['Locations', 'Location', 'Missions', 'Mission'].map(heading => section(page.wikitext, heading)).join('\n');
  const allianceLocationsText = npcAllianceLocations(page);
  return {
    title: page.title, boss: /^(y|yes|true|1|boss)$/i.test(box.boss || ''), service: npcService(box.service),
    profession: profession(box.profession), secondaryProfession: profession(box.profession2), thirdProfession: profession(box.profession3),
    level: plainText(box.level), type: plainText(box.type), affiliation: plainText(box.affiliation),
    areas: [...new Set([...templates(areaText, 'NPC location').map(t => `${t.fields[1]}${t.fields[2] ? ` (${t.fields[2]})` : ''}`), ...areaText.split('\n').filter(line => /^\*{2,}\s*\[\[/.test(line)).map(line => links(line)[0]?.title).filter(Boolean)])],
    areasText: plainText(areaText),
    ...(allianceLocationsText ? { allianceLocationsText } : {}),
    skills: templates(section(page.wikitext, 'Skills')).filter(t => /^(?:Monster )?Skill icon$/i.test(t.name)).map(t => plainText(t.fields[1])),
    skillsText: plainText(section(page.wikitext, 'Skills')),
    ...npcDrops(page),
    reference: reference(page)
  };
}
export function weaponFacts(page) {
  const box = templates(page.wikitext, 'Weapon infobox')[0]?.fields;
  const stats = section(page.wikitext, 'Stats').split('\n').filter(line => /^[:*]|^===/.test(line)).map(line => plainText(line.replace(/^[:*]+\s*/, '').replace(/^=+|=+$/g, '')));
  if (!box || !stats.length || stats.some(line => line.includes('{{'))) throw new Error(`Unparsed weapon: ${page.title}`);
  let intro = page.wikitext.split(/^==/m)[0];
  for (const template of templates(intro)) if (['weapon infobox', 'otheruses', 'other uses'].includes(template.name.toLowerCase())) intro = intro.replace(template.raw, '');
  const acquisition = intro + '\n' + ['Acquisition', 'Location', 'Locations'].map(heading => section(page.wikitext, heading)).join('\n');
  const versions = ['Versions', 'Damage type'].flatMap(heading => wikiTables(section(page.wikitext, heading)));
  return { type: plainText(box.type), bowClass: plainText(box.bowclass), attribute: plainText(box.attribute), damageType: plainText(box.damagetype), unique: /^(y|yes|true|1)$/i.test(box.unique || ''), stats, versions, acquisitionText: plainText(acquisition.replace(/__NOTOC__/g, '')), acquisitionTitles: links(acquisition).map(link => link.title), reference: reference(page) };
}

export function itemFamilyFacts(pages) {
  const variants = pages.map(itemFacts);
  if (variants.length < 2 || variants.some(facts => facts.classification !== 'unique-weapon')) throw new Error('Invalid weapon family');
  return { ...variants[0], classification: 'weapon-family', attribute: variants.map(facts => facts.attribute).join(' / '), stats: pages.flatMap((page, index) => [`${page.title}：`, ...variants[index].stats]), variants, acquisitionTitles: [...new Set(variants.flatMap(facts => facts.acquisitionTitles))] };
}

export function itemFacts(page) {
  const weapon = templates(page.wikitext, 'Weapon infobox')[0];
  const item = templates(page.wikitext, 'Item infobox')[0];
  if (!weapon && !item) throw new Error(`Missing item infobox: ${page.title}`);
  if (weapon && /^(y|yes|true|1)$/i.test(weapon.fields.unique || '')) return { ...weaponFacts(page), classification: 'unique-weapon' };
  const box = (weapon || item).fields;
  const intro = page.wikitext.split(/^==/m)[0].replace((weapon || item).raw, '').replace(/__NOTOC__/g, '');
  const acquisition = intro + '\n' + ['Acquisition', 'Location', 'Locations'].map(heading => section(page.wikitext, heading)).join('\n');
  return {
    type: plainText(box.type) || (box.uses ? 'Kit' : 'Item'), attribute: plainText(box.attribute), unique: /^(y|yes|true|1)$/i.test(box.unique || ''),
    classification: weapon ? 'variable-weapon' : 'item', stats: box.uses ? [`Uses: ${plainText(box.uses)}`] : [],
    introduction: plainText(intro), acquisitionText: plainText(section(page.wikitext, 'Acquisition')),
    acquisitionTitles: links(acquisition).map(link => link.title), reference: reference(page)
  };
}
