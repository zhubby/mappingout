/**
 * [INPUT]: 依赖旧武器文字、固定 Stats 与人工来源约束。
 * [OUTPUT]: 在需求子句内解析旧规格，并提供独立显示评估。
 * [POS]: 严格身份拒绝语义不变；全部版本不符才确认等级差异。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import { attributes } from './skill-facts.mjs';

const aliases = {
  'Axe Mastery': ['斧术精通', '精通斧术', '斧头精通'], 'Hammer Mastery': ['锤术精通', '精通锤术', '鎚术精通'],
  Swordsmanship: ['剑术精通', '精通剑术'], Marksmanship: ['弓术精通', '弓术', '射术', '弓系精通'],
  'Dagger Mastery': ['匕首精通', '精通匕首'], 'Scythe Mastery': ['镰刀精通', '精通镰刀'],
  'Spear Mastery': ['矛术精通', '精通矛术', '标枪精通'],
  'Divine Favor': ['神恩'], 'Smiting Prayers': ['惩戒祈祷', '惩戒魔法'],
  'Protection Prayers': ['防护祈祷', '保护祈祷'], 'Death Magic': ['死亡魔法'],
  'Spawning Power': ['召唤力量', '召唤'], Communing: ['神唤', '神谕'],
  'Channeling Magic': ['导引魔法', '引导魔法', '导引'], 'Restoration Magic': ['复原魔法', '恢复魔法'],
  Leadership: ['统御', '领导'], Mysticism: ['神秘', '秘法'], Expertise: ['专精'],
  'Critical Strikes': ['致命攻击', '致命一击'], 'Energy Storage': ['能量储存', '能量存储'],
  'Earth Magic': ['土魔法'], 'Fire Magic': ['火魔法'], 'Soul Reaping': ['灵魂收割']
};
const compactText = text => text.replace(/\s+/g, '').toLowerCase();
function legacyAttribute(text) {
  const compact = compactText(text);
  return Object.keys(attributes).find(name => [...(aliases[name] || []), attributes[name], name].filter(Boolean).some(label => compact.includes(compactText(label))));
}
function legacyRequirement(record) {
  const lines = (record.legacy || record).details;
  const line = lines.find(text => /(?:需求|需要|要求|需)/.test(text));
  if (!line) return { kind: 'missing' };
  if (/无属性要求|无(?:需|需求|要求)/.test(line)) return { kind: 'none', line };
  const tail = line.slice(line.search(/(?:需求|需要|要求|需)/)).replace(/^(?:需求|需要|要求|需)[\s.:：]*/, '').split(/[)）,，;；]/, 1)[0].trim();
  const digits = tail.match(/^(\d+)/) || tail.match(/(\d+)$/);
  return { kind: 'specified', line, rank: digits ? Number(digits[1]) : undefined, attribute: legacyAttribute(tail), variant: /相关属性|所需求属性|需求属性|各种属性|多职业/.test(line) };
}
export function legacyWeaponProfile(record) {
  const lines = (record.legacy || record).details;
  const compact = lines.map(line => line.replace(/\s+/g, ''));
  const requirement = compact.find(line => /(?:需求|需要|要求|需)/.test(line));
  const parsedRequirement = legacyRequirement(record);
  let attribute;
  if (requirement) attribute = legacyAttribute(requirement);
  const damage = compact.join(' ').match(/(?:^|[^\d])(\d+)[\-–](\d+)(?=[^\d]|$)/);
  let type;
  // === 旧身份快照兼容 ===
  // 保留原猜型值供严格绑定；显示评估不采用这些值。
  if (compact.some(line => /^能量[:：]?\+10(?:$|[(（])/.test(line))) type = 'staff';
  else if (damage) {
    const range = `${Number(damage[1])}-${Number(damage[2])}`;
    type = { '6-28': 'axe', '19-35': 'hammer', '15-22': 'sword', '15-28': 'bow', '7-17': 'daggers', '14-27': 'spear', '9-41': 'scythe', '11-22': 'wand' }[range];
  } else if (compact.some(line => /^能量[:：]?\+12/.test(line))) type = 'focus item';
  else if (compact.some(line => /^(?:防御|护甲)[:：]?16/.test(line))) type = 'shield';
  return { type, attribute, requirement: parsedRequirement.rank, damage: damage ? `${Number(damage[1])}-${Number(damage[2])}` : undefined };
}
export function matchingWeaponProfile(legacy, current) {
  const reasons = [];
  const type = /^(?:shortbow|longbow|flatbow|recurve bow|hornbow)$/i.test(current.type) ? 'bow' : current.type.toLowerCase();
  if (!legacy.type || legacy.type !== type) reasons.push('type');
  if (!legacy.attribute || legacy.attribute.toLowerCase() !== current.attribute.toLowerCase()) reasons.push('attribute');
  if (!current.unique) reasons.push('not-unique');
  return reasons;
}

const normalizedType = type => /^(?:shortbow|longbow|flatbow|recurve bow|hornbow)$/i.test(type) ? 'bow' : type.toLowerCase();
function explicitLegacyType(record) {
  const legacy = record.legacy || record;
  const text = [legacy.name || '', ...legacy.details.filter(line => /^(?:武器类型|类型)[:：]/.test(line))].join(' ');
  const labels = { staff: /法杖|\bstaff\b/i, wand: /魔杖|权杖|\bwand\b|\bscepter\b/i, 'focus item': /焦点|聚能器|\bfocus\b/i, shield: /盾|\bshield\b/i, bow: /弓|\bbow\b/i, hammer: /锤|鎚|棒槌|\bhammer\b/i, axe: /斧|\baxe\b/i, sword: /剑|\bsword\b/i, daggers: /匕首|\bdaggers?\b/i, scythe: /镰刀|\bscythe\b/i, spear: /矛|标枪|\bspear\b/i };
  const found = Object.keys(labels).filter(type => labels[type].test(text));
  return found.length === 1 ? found[0] : undefined;
}
function fixedRequirements(stats) {
  const requirements = [];
  let unsupported = false;
  for (const line of stats) {
    if (!/requires\b/i.test(line)) continue;
    const matches = [...line.matchAll(/requires\s+(\d+)\s+([^)]*)\)/gi)];
    if (!matches.length) unsupported = true;
    for (const match of matches) {
      const attribute = match[2].trim();
      const known = Object.keys(attributes).find(name => name && name.toLowerCase() === attribute.toLowerCase());
      if (!known && attribute !== '<attribute>') unsupported = true;
      requirements.push({ rank: Number(match[1]), attribute: known || attribute });
    }
  }
  return { requirements, unsupported };
}

// 显示评估只读取原文证据，不使用兼容旧身份快照的猜型值。
export function assessLegacyWeapon(record, current) {
  const confirmedDifferences = [], unknowns = [];
  const type = explicitLegacyType(record);
  if (!type) unknowns.push({ field: 'type', reason: 'not-explicit-in-legacy' });
  else if (type !== normalizedType(current.type)) confirmedDifferences.push({ field: 'type', kind: 'different', legacy: type, current: normalizedType(current.type) });

  const legacy = legacyRequirement(record), fixed = fixedRequirements(current.stats);
  const requirements = fixed.requirements;
  const difference = (field, kind, before, after) => confirmedDifferences.push({ field, kind, legacy: before, current: after });
  const unknown = reason => unknowns.push({ field: 'requirement', reason });
  if (fixed.unsupported) unknown('unrecognized-fixed-stats');
  else if (!requirements.length) {
    if (legacy.kind === 'specified') {
      if (legacy.rank !== undefined && legacy.attribute) difference('requirement', 'different', { rank: legacy.rank, attribute: legacy.attribute }, null);
      else unknown('unrecognized-legacy-requirement');
    }
  } else if (legacy.kind === 'missing' || legacy.kind === 'none') difference('requirement', legacy.kind, null, requirements);
  else {
    const ranks = [...new Set(requirements.map(value => value.rank))];
    if (legacy.rank === undefined) {
      if (/[零一二三四五六七八九十?？]/.test(legacy.line)) unknown('unrecognized-legacy-rank');
      else if (ranks.length === 1) difference('requirement-rank', 'missing', null, ranks[0]);
      else unknown('multiple-fixed-requirements');
    } else if (!ranks.includes(legacy.rank)) difference('requirement-rank', 'different', legacy.rank, ranks.length === 1 ? ranks[0] : ranks);

    if (legacy.variant || requirements.length > 1 || requirements.some(value => value.attribute === '<attribute>')) unknown('variant-summary');
    else if (!legacy.attribute) unknown('unrecognized-legacy-attribute');
    else if (legacy.attribute.toLowerCase() !== requirements[0].attribute.toLowerCase()) difference('requirement-attribute', 'different', legacy.attribute, requirements[0].attribute);
  }
  return { confirmedDifferences, unknowns };
}

export function reviewedWeaponAssessment(record, current, reviewed) {
  const assessment = assessLegacyWeapon(record, current);
  if (JSON.stringify(assessment) !== JSON.stringify(reviewed)) throw new Error(`Weapon display assessment changed: ${record.id || current.reference?.title || ''}`);
  return assessment;
}
