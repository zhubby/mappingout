/**
 * [INPUT]: 依赖真实跨轴技能、双语资料包及详情呈现。
 * [OUTPUT]: 验证轴标签只影响显示，不改变数值与身份。
 * [POS]: 技能成长轴的显示回归；不授予资料审校状态。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import fs from 'node:fs';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {afterEach,expect,it} from 'vitest';
import SkillDetails from '../src/features/skills/SkillDetails';
import {setLocale} from '../src/i18n';
import {originalOf,projectContent,type ContentBundle} from '../src/i18n/content';
import {skillAxisLabel,skillAxisLabels} from '../src/features/skills/skill-ui';
import {effectValue,searchSkills} from '../src/features/skills/query';
import type {Catalog} from '../src/shared/contracts/catalog';
import type {SkillCatalog,SkillLevels} from '../src/shared/contracts/skills';

const read=(path:string)=>JSON.parse(fs.readFileSync(path,'utf8'));
const source=read('public/data/skills.json') as SkillCatalog;
const fear=source.skills.find(skill=>skill.id==='skill:gww:41125')!;
const leadership=source.skills.filter(skill=>skill.variants.some(variant=>variant.attribute==='Leadership')).slice(0,3);
const original={...source,skills:[fear,...leadership]};
const bundle:ContentBundle<SkillCatalog>={original,packs:{en:read('public/data/i18n/en/skills.json'),'zh-TW':read('public/data/i18n/zh-TW/skills.json')}};
const levels:SkillLevels={attribute:12,attributes:{leadership:8},titles:{'sunspear-rank':5}};
const catalog:Catalog={version:1,campaigns:[],regions:[],professions:[],records:[]};
function renderDetails(data:SkillCatalog){
 const skill=data.skills[0];
 return renderToStaticMarkup(createElement(SkillDetails,{skill,data,catalog,levels,match:{skill,variants:skill.variants,effects:{},score:0},params:{},patch:()=>{},navigateZone:()=>{}}));
}
afterEach(()=>setLocale('zh-TW'));

it('renders the real Fear title and Leadership axes with their own localized ranks',()=>{
 setLocale('zh-TW');
 const data=projectContent(bundle,'zh-TW');
 const html=renderDetails(data);
 expect(html).toContain('日戟稱號階級 · 5');
 expect(html).toContain('領導 · 8');
});

it('uses the supplied locale projection and preserves canonical labels for original reading',()=>{
 const traditional=projectContent(bundle,'zh-TW'),english=projectContent(bundle,'en');
 const traditionalLabels=skillAxisLabels(traditional),englishLabels=skillAxisLabels(english);
 expect(skillAxisLabel('Sunspear rank',traditionalLabels)).toBe('日戟稱號階級');
 expect(skillAxisLabel('Leadership',traditionalLabels)).toBe('領導');
 expect(skillAxisLabel('Sunspear rank',traditionalLabels,true)).toBe('Sunspear rank');
 expect(skillAxisLabel('Leadership',traditionalLabels,true)).toBe('Leadership');
 expect(skillAxisLabel('Leadership',englishLabels)).toBe('Leadership');
 setLocale('en');
 expect(renderDetails(english)).toContain('Sunspear rank · 5');
 expect(renderDetails(english)).toContain('Leadership · 8');
 setLocale('zh-TW');
 expect(renderDetails(traditional)).toContain('領導 · 8');
});

it('keeps a conflicting canonical axis unavailable after a later matching label',()=>{
 const data=projectContent({...bundle,original:structuredClone(original)},'zh-TW');
 const conflicting=data.skills[2].variants.find(variant=>originalOf(variant).attribute==='Leadership')!;
 conflicting.attribute='衝突標籤';
 const labels=skillAxisLabels(data);
 expect(labels.has('Leadership')).toBe(false);
 expect(skillAxisLabel('Leadership',labels)).toBe('Leadership');
 expect(skillAxisLabel('Sunspear rank',labels)).toBe('日戟稱號階級');
 expect(renderDetails(data)).toContain('Leadership · 8');
});

it('preserves unknown axes and source suffixes instead of guessing their identity',()=>{
 const labels=skillAxisLabels(projectContent(bundle,'zh-TW'));
 expect(skillAxisLabel('Unknown rank',labels)).toBe('Unknown rank');
 expect(skillAxisLabel('Leadership*',labels)).toBe('Leadership*');
 expect(skillAxisLabel('Leadership1',labels)).toBe('Leadership1');
 expect(skillAxisLabel('leadership',labels)).toBe('leadership');
});

it('leaves real cross-axis values, numeric matches and source objects unchanged',()=>{
 const data=projectContent(bundle,'zh-TW');
 const before=JSON.stringify({original,data,levels});
 const variant=data.skills[0].variants[0];
 const effects=['growth:0:var1','growth:0:var2','growth:1:var1'].map(id=>variant.effects.find(effect=>effect.id===id)!);
 const query='name:Fear healing>=60 duration>=8';
 const matchesBefore=searchSkills(data,query,{levels});
 const labels=skillAxisLabels(data);
 for(const effect of effects)skillAxisLabel(originalOf(effect).axis,labels);
 renderDetails(data);
 expect(effects.map(effect=>effectValue(effect,levels))).toEqual([35,60,8]);
 expect(matchesBefore.map(match=>match.skill.id)).toEqual(['skill:gww:41125']);
 expect(searchSkills(data,query,{levels})).toEqual(matchesBefore);
 expect(effects.map(effect=>effect.axis)).toEqual(['Sunspear rank','Sunspear rank','Leadership']);
 expect(JSON.stringify({original,data,levels})).toBe(before);
});
