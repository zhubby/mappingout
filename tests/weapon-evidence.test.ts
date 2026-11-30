/**
 * [INPUT]: 依赖固定武器快照、旧记录与武器证据纯函数。
 * [OUTPUT]: 验证需求子句边界、多版本差异与严格身份拒绝。
 * [POS]: 武器事实警示回归；不编译资料或写入审查输入。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import * as evidence from '../scripts/wiki/lib/weapon-evidence.mjs';
import { weaponFacts } from '../scripts/wiki/lib/content-facts.mjs';

const catalog = JSON.parse(fs.readFileSync('public/data/catalog.json', 'utf8'));
const record = (title: string) => catalog.records.find((entry: any) => entry.englishName === title);
const facts = (title: string) => weaponFacts(JSON.parse(fs.readFileSync(`data/wiki/pages/${record(title).item.reference.pageid}.json`, 'utf8')));
const assess = (title: string, legacy?: any) => evidence.assessLegacyWeapon?.(legacy ?? record(title), facts(title));

describe('武器显示评估与严格身份边界', () => {
  it.each([
    ["Galigord's Stone Scroll", 'Earth Magic'], ["Rago's Flame Wand", 'Fire Magic'],
    ['Rotwing Recurve Bow', 'Marksmanship'], ['Focus of the Master', 'Soul Reaping'],
    ['Shield of the Condemned', 'Command']
  ])('识别 %s 的旧别名，不产生需求差异', (title, attribute) => {
    expect(evidence.legacyWeaponProfile(record(title)).attribute).toBe(attribute);
    expect(assess(title)?.confirmedDifferences).toEqual([]);
  });

  it.each(["Ssyn's Staff", 'Staff of the Wanderer', "Kerrsh's Staff"])('保留 %s 写在属性后或结尾的需求 9', title => {
    expect(evidence.legacyWeaponProfile(record(title)).requirement).toBe(9);
  });

  it('Ivor 的真正需求来自 Stats，而非信息框奖励属性', () => {
    expect(facts("Ivor's Icon").attribute).toBe('Smiting Prayers');
    expect(assess("Ivor's Icon")?.confirmedDifferences).toEqual([]);
  });

  it.each([
    ["Brohn's Holy Rod", 'requirement-attribute'], ['The Rockbreaker', 'requirement-rank'],
    ["Zehtuka's Horn", 'requirement-rank'], ['Daggers of the Hierophant', 'requirement']
  ])('保留 %s 的真实差异或缺漏', (title, field) => {
    expect(assess(title)?.confirmedDifferences).toEqual(expect.arrayContaining([expect.objectContaining({ field })]));
  });

  it.each(['Ogre-Slaying Knife', "Hassin's Shell"])('不把 %s 无需求和低数值当成错误', title => {
    expect(assess(title)?.confirmedDifferences).toEqual([]);
  });

  it.each(['Staff of the Forgotten (unique)', 'Golden Boar Scepter', "Kerrsh's Staff", "Droknar's Focus", "Droknar's Scepter", "Droknar's Staff"])('把 %s 变体摘要保留为未知，不当成属性冲突', title => {
    expect(assess(title)?.confirmedDifferences).toEqual([]);
    expect(assess(title)?.unknowns).toEqual(expect.arrayContaining([expect.objectContaining({ field: 'requirement' })]));
  });

  it('能量数值和当前类型都不能填补旧记录未声明的类型', () => {
    const legacy = { name: '未列类型', details: ['能量 +15', '暗黑伤害:11-22 (需求 9 灵魂收割)'] };
    const current = facts("Zoldark's Rod");
    for (const type of ['staff', 'Wand']) {
      const result = evidence.assessLegacyWeapon?.(legacy, { ...current, type });
      expect(result?.confirmedDifferences).toEqual([]);
      expect(result?.unknowns).toContainEqual({ field: 'type', reason: 'not-explicit-in-legacy' });
    }
  });

  it('只依据旧名明确类型确认类型冲突', () => {
    const legacy = { name: '测试法杖', details: ['暗黑伤害:11-22 (需求 9 灵魂收割)'] };
    expect(evidence.assessLegacyWeapon?.(legacy, facts("Zoldark's Rod"))?.confirmedDifferences)
      .toContainEqual({ field: 'type', kind: 'different', legacy: 'staff', current: 'wand' });
  });

  it('无法辨识的旧属性保留未知，不能断言旧记录有误', () => {
    const legacy = { name: '未列类型', details: ['能量 +12 (需求 9 无法辨识属性)'] };
    const result = assess('Focus of the Master', legacy);
    expect(result?.confirmedDifferences).toEqual([]);
    expect(result?.unknowns).toContainEqual({ field: 'requirement', reason: 'unrecognized-legacy-attribute' });
  });

  it('显示没有已证差异不能放行原本缺字段的严格匹配', () => {
    const current = facts("Galigord's Stone Scroll");
    expect(evidence.matchingWeaponProfile({}, current)).toEqual(['type', 'attribute']);
    expect(evidence.matchingWeaponProfile({ type: 'focus item' }, current)).toContain('attribute');
    expect(evidence.matchingWeaponProfile({ type: 'focus item', attribute: 'Earth Magic' }, { ...current, unique: false })).toContain('not-unique');
  });

  it('逐条绑定显示评估，删掉未知或改动需求后不能沿用批准输入', () => {
    const legacy = record("Galigord's Stone Scroll"), current = facts("Galigord's Stone Scroll");
    const reviewed = { confirmedDifferences: [], unknowns: [{ field: 'type', reason: 'not-explicit-in-legacy' }] };
    expect(evidence.reviewedWeaponAssessment?.(legacy, current, reviewed)).toEqual(reviewed);
    expect(() => evidence.reviewedWeaponAssessment?.(legacy, current, { confirmedDifferences: [], unknowns: [] })).toThrow();
    expect(() => evidence.reviewedWeaponAssessment?.(legacy, { ...current, stats: ['Energy +12 (Requires 8 Earth Magic)'] }, reviewed)).toThrow();
  });

  it.each([
    ['能量 +12 (需求 灵魂收割)，生命 +30', undefined],
    ['能量 +12，需求 灵魂收割；生命 +30', undefined],
    ['能量 +12 (需求 灵魂收割9)，生命 +30', 9]
  ])('只在需求子句读取等级：%s', (line, rank) => {
    const legacy = { name: '未列类型', details: [line] };
    expect(evidence.legacyWeaponProfile(legacy).requirement).toBe(rank);
    const result = assess('Focus of the Master', legacy);
    expect(result?.confirmedDifferences).toEqual(rank === undefined
      ? [{ field: 'requirement-rank', kind: 'missing', legacy: null, current: 9 }]
      : []);
  });

  it.each([
    [12, [{ field: 'requirement-rank', kind: 'different', legacy: 12, current: [8, 9] }]],
    [9, []]
  ])('等级 %s 仅在全部固定版本均不匹配时显示差异', (rank, differences) => {
    const legacy = { name: '未列类型', details: [`能量 +12 (需求 ${rank} 灵魂收割)`] };
    const current = { ...facts('Focus of the Master'), stats: ['Energy +12 (Requires 8 Soul Reaping)', 'Energy +12 (Requires 9 Soul Reaping)'] };
    const result = evidence.assessLegacyWeapon?.(legacy, current);
    expect(result?.confirmedDifferences).toEqual(differences);
    expect(result?.unknowns).toContainEqual({ field: 'requirement', reason: 'variant-summary' });
  });
});
