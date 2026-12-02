/**
 * [INPUT]: 依赖 PvX 固定技能栏范例、官方模板格式和现有技能库。
 * [OUTPUT]: 验证技能槽顺序、空位、名称归一与 PvE／PvP 版本关联。
 * [POS]: Build 技能编译的身份回归。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createBuildSkillResolver, decodeSkillTemplate } from '../scripts/wiki/lib/pvx-skills.mjs';

const catalog = JSON.parse(readFileSync('public/data/skills.json', 'utf8'));
const wiki = JSON.parse(readFileSync('data/wiki/index.json', 'utf8'));
const reviewed = JSON.parse(readFileSync('data/wiki/inputs/pvx-skill-aliases.json', 'utf8'));
const resolve = createBuildSkillResolver(catalog, wiki.aliases, reviewed.aliases);

describe('PvX skill identity', () => {
  it('decodes the fixed FoW Farmer template and the official legacy example', () => {
    // PvX Build:A/D FoW Farmer, revision 1284668.
    expect(decodeSkillTemplate('Owpk4Jf8ImqEPiOzB0b5AWNIN5EE')).toEqual({
      primary: 7, secondary: 10,
      attributes: [{ id: 30, rank: 2 }, { id: 31, rank: 12 }, { id: 35, rank: 8 }, { id: 41, rank: 10 }],
      skillIds: [572, 826, 1031, 2415, 1539, 2101, 2356, 1043],
    });
    expect(decodeSkillTemplate('ABJRkncAAAoVAAAAAAAA')).toEqual({
      primary: 1, secondary: 4, attributes: [{ id: 17, rank: 12 }, { id: 19, rank: 12 }],
      skillIds: [0, 0, 346, 0, 0, 0, 0, 0],
    });
    expect(decodeSkillTemplate('OQcS85IT6M0kHQ3lNQpZ5ihO')).toMatchObject({
      primary: 1, secondary: 7, skillIds: [826, 2356, 1031, 2423, 1037, 1641, 2233, 929],
    });
    expect(decodeSkillTemplate('Owpk4Jf8ImqEPiOzB0b5AWNIN5')).toBeNull();
    expect(decodeSkillTemplate('<build>')).toBeNull();
  });

  it('prioritizes template game ID and honors explicit PvP names', () => {
    expect(resolve({ gameId: 1114, name: 'Spirit Bond (PvP)', mode: 'pvp' })).toMatchObject({
      gameId: 1114, skillId: 'skill:gww:13696', variantId: 'skill-version:gww:13696',
    });
    expect(resolve({ name: 'Spirit Bond (PvP)', mode: 'pve' })).toMatchObject({
      gameId: 2892, skillId: 'skill:gww:13696', variantId: 'skill-version:gww:154807',
    });
    expect(resolve({ name: 'Spirit Bond', mode: 'pvp' })).toMatchObject({
      gameId: 2892, variantId: 'skill-version:gww:154807',
    });
  });

  it('normalizes PvX labels and keeps unresolved source values', () => {
    expect(resolve({ name: 'I Am Unstoppable@10' })).toMatchObject({
      gameId: 2356, skillId: 'skill:gww:58318', variantId: 'skill-version:gww:58318',
    });
    expect(resolve({ name: 'glyph of lesser energy|@0' })).toMatchObject({ gameId: 200 });
    expect(resolve({ name: 'Optional' })).toEqual({ name: 'Optional' });
    expect(resolve({ gameId: 999999, name: 'Spirit Bond' })).toEqual({ gameId: 999999, name: 'Spirit Bond' });
  });

  it('selects the version from the page mode for abbreviated skills and preserves explicit allegiance', () => {
    expect(resolve({ name: 'Aura of Rest', mode: 'pve' })).toMatchObject({ gameId: 180 });
    expect(resolve({ name: 'Aura of Rest', mode: 'pvp' })).toMatchObject({ gameId: 3375 });
    expect(resolve({ name: 'Summon Spirits (Luxon)' })).toMatchObject({ gameId: 2051 });
    expect(resolve({ name: 'Summon Spirits (Kurzick)' })).toMatchObject({ gameId: 2100 });
    expect(resolve({ name: 'RC' })).toMatchObject({ gameId: 276 });
    expect(resolve({ name: "Tenai's Heat" })).toMatchObject({ gameId: 1093 });
  });
});
