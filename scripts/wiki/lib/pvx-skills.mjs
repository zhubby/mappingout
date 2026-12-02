/**
 * [INPUT]: 依赖 Guild Wars 技能模板格式、PvX 技能名称与固定技能库。
 * [OUTPUT]: 解析职业、属性与八个技能槽，关联技能及其版本身份。
 * [POS]: PvX 配装资料编译的技能身份边界。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

export function encodeSkillTemplate({ primary, secondary, attributes, skillIds }) {
  if (skillIds.length !== 8 || attributes.length > 15
    || new Set(attributes.map(({ id }) => id)).size !== attributes.length
    || attributes.some(({ id, rank }) => !Number.isInteger(id) || id < 0 || id > 63 || !Number.isInteger(rank) || rank < 0 || rank > 12)
    || skillIds.some(id => !Number.isInteger(id) || id < 0 || id > 32767)) return;
  const bits = [];
  function write(value, width) {
    for (let i = 0; i < width; i++) bits.push((value >> i) & 1);
  }
  const attributeWidth = attributes.some(({ id }) => id > 31) ? 6 : attributes.some(({ id }) => id > 15) ? 5 : 4;
  const skillWidth = Math.max(8, Math.ceil(Math.log2(Math.max(...skillIds) + 1)));
  write(14, 4);
  write(0, 4);
  write(0, 2);
  write(primary, 4);
  write(secondary, 4);
  write(attributes.length, 4);
  write(attributeWidth - 4, 4);
  for (const { id, rank } of attributes) {
    write(id, attributeWidth);
    write(rank, 4);
  }
  write(skillWidth - 8, 4);
  for (const skill of skillIds) write(skill, skillWidth);
  write(0, 1);
  let code = '';
  for (let offset = 0; offset < bits.length; offset += 6) {
    code += alphabet[bits.slice(offset, offset + 6).reduce((value, bit, index) => value | (bit << index), 0)];
  }
  return code;
}

export function decodeSkillTemplate(code) {
  if (typeof code !== 'string' || !/^[A-Za-z0-9+/]{12,100}={0,2}$/.test(code.trim())) return null;
  const digits = Array.from(code.trim().replace(/=+$/, ''), character => alphabet.indexOf(character));
  const bitLength = digits.length * 6;
  let offset = 0;
  function read(width) {
    let value = 0;
    for (let bit = 0; bit < width; bit++, offset++) {
      value |= ((digits[Math.floor(offset / 6)] >> (offset % 6)) & 1) << bit;
    }
    return value;
  }

  // 技能模板的每个字符由低位到高位读取。早期模板省略了类型字段。
  const type = read(4);
  if (type !== 0 && (type !== 14 || read(4) !== 0)) return null;
  const professionWidth = read(2) * 2 + 4;
  const primary = read(professionWidth);
  const secondary = read(professionWidth);
  if (primary > 10 || secondary > 10) return null;

  const attributeCount = read(4);
  const attributeWidth = read(4) + 4;
  const attributes = Array.from({ length: attributeCount }, () => ({ id: read(attributeWidth), rank: read(4) }));
  const skillWidth = read(4) + 8;
  // PvX 的部分旧模板只保留到第八个技能槽，省略零值尾位。
  if (offset + 8 * skillWidth > bitLength) return null;
  const skillIds = Array.from({ length: 8 }, () => read(skillWidth));
  while (offset < bitLength) if (read(1) !== 0) return null;
  return { primary, secondary, attributes, skillIds };
}

function nameKey(name) {
  return name.normalize('NFKC').toLowerCase().trim()
    .replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replaceAll('_', ' ')
    .replace(/(?:\s*\|?\s*@\s*\d+|\s*\|)\s*$/, '')
    .replace(/^"(.*)"(\s*\((?:pvp|codex)\))?$/, '$1$2')
    .replace(/!(?=\s*\((?:pvp|codex)\)$|$)/, '')
    .replace(/\s+/g, ' ').trim();
}

const punctuationKey = name => name.replace(/["'!,]/g, '');

export function createBuildSkillResolver(catalog, aliases = {}, pvxAliases = []) {
  const gameIds = new Map();
  const names = new Map();
  const punctuationNames = new Map();
  function indexName(index, key, skill, variant) {
    if (!key) return;
    const matches = index.get(key) ?? new Map();
    matches.set(variant.id, { skill, variant });
    index.set(key, matches);
  }
  function indexSkillName(name, skill, variant) {
    if (!name) return;
    const key = nameKey(name);
    indexName(names, key, skill, variant);
    indexName(punctuationNames, punctuationKey(key), skill, variant);
  }
  for (const skill of catalog.skills) {
    for (const variant of skill.variants) {
      for (const gameId of variant.gameIds) {
        if (gameIds.has(gameId)) throw new Error(`Duplicate skill game ID ${gameId}`);
        gameIds.set(gameId, { skill, variant });
      }
      const variantName = variant.englishName;
      indexSkillName(variantName, skill, variant);
      if (!/\((?:PvP|Codex)\)$/.test(variantName)) indexSkillName(variant.name, skill, variant);
      if (variant.format !== 'codex') {
        for (const name of [skill.englishName, skill.name, ...(skill.searchAliases ?? [])]) indexSkillName(name, skill, variant);
      }
    }
  }
  const aliasNames = new Map(Object.entries(aliases).map(([from, to]) => [nameKey(from), nameKey(to)]));
  const pvxIds = new Map(pvxAliases.map(({ name, gameId }) => [nameKey(name), gameId]));

  return ({ gameId, name = '', mode }) => {
    if (gameId === 0) return { gameId, name: name.trim() || 'Optional' };
    const originalName = name.trim();
    let match = gameIds.get(gameId);
    if (gameId === undefined && originalName) {
      const sourceKey = nameKey(originalName);
      const pvxId = pvxIds.get(sourceKey);
      const pvxMatch = gameIds.get(pvxId);
      if (pvxId !== undefined && !pvxMatch) return { gameId: pvxId, name: originalName };
      const versionSpecified = /\((?:pvp|codex|luxon|kurzick)\)$/.test(sourceKey);
      const key = pvxMatch
        ? nameKey(versionSpecified ? pvxMatch.variant.englishName : pvxMatch.skill.englishName)
        : aliasNames.get(sourceKey) ?? sourceKey;
      const choices = [...((names.get(key) ?? punctuationNames.get(punctuationKey(key)))?.values() ?? [])];
      if (choices.length === 1) [match] = choices;
      else if (new Set(choices.map(choice => choice.skill.id)).size === 1) {
        const preferred = mode ? choices.filter(choice => choice.variant.modes.includes(mode)) : [];
        const exact = preferred.length ? preferred : choices.filter(choice => punctuationKey(nameKey(choice.variant.englishName)) === punctuationKey(key));
        if (exact.length === 1) [match] = exact;
      }
      if (pvxMatch && (versionSpecified || !match || pvxMatch.skill.id !== match.skill.id)) match = pvxMatch;
      if (pvxMatch && match?.variant.id === pvxMatch.variant.id) gameId = pvxId;
    }
    if (!match) return gameId === undefined ? { name: originalName } : { gameId, name: originalName };
    return {
      name: originalName || match.variant.englishName,
      // 固定技能页的阵营技能 ID 按 Luxon、Kurzick 顺序编译。
      gameId: gameId ?? match.variant.gameIds[match.variant.attribute === 'Allegiance rank' && /\(kurzick\)$/.test(nameKey(originalName)) ? 1 : 0],
      skillId: match.skill.id,
      variantId: match.variant.id,
    };
  };
}
