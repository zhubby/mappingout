/**
 * [INPUT]: 依赖固定成长模板、角色审查、技能脚注与属性数值查询。
 * [OUTPUT]: 验证脚注尾标与属性轴分离，数值、身份和动态说明保持原值。
 * [POS]: 成长轴来源回归；只接受相邻配对脚注，不重写资料文件。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import fs from 'node:fs';
import {describe,expect,it} from 'vitest';
import {compileGrowth} from '../scripts/wiki/lib/skill-library-facts.mjs';
import {compileEffects} from '../scripts/wiki/lib/skill-effects.mjs';
import {templates} from '../scripts/wiki/lib/wikitext.mjs';
import {reference} from '../scripts/wiki/lib/content-facts.mjs';
import {effectValue,searchSkills} from '../src/features/skills/query';
import type {SkillCatalog,SkillVariant} from '../src/shared/contracts/skills';

const read=(file:string)=>JSON.parse(fs.readFileSync(file,'utf8'));
const snapshot=(pageid:number)=>read(`data/wiki/pages/${pageid}.json`);
const definitions={'skill progression':snapshot(11540).wikitext};
const raw:SkillCatalog=read('public/data/skills.json');
const effectBindingReviews=read('data/wiki/inputs/skill-effect-bindings.json');
function compile(page:any){
  const fields=templates(page.wikitext,'Skill infobox')[0]?.fields||{};
  return compileEffects(page,fields,compileGrowth(page,definitions),reference(page),effectBindingReviews);
}
const cases=[
  {pageid:207627,revid:2720879,id:'growth:1:var1',label:'Max effective blocks',at0:4,at15:6},
  {pageid:207694,revid:2675909,id:'growth:1:var1',label:'4 Party Members',at0:8,at15:13},
  {pageid:207694,revid:2675909,id:'growth:1:var3',label:'8 Party Members',at0:4,at15:6},
];
function progression(axis:string){return `{{Skill progression\n|attribute=${axis}\n|var1 name=Effect\n|var1 at0=4\n|var1 at15=6\n}}`;}
const synthetic=(text:string)=>({title:'Axis source fixture',wikitext:text});
const axisOf=(axis:string,following='')=>compileGrowth(synthetic(progression(axis)+following),definitions)[0].axis;

describe('fixed growth axis footnotes',()=>{
  it.each(cases)('uses the canonical axis for $pageid / $id while retaining the table values',({pageid,revid,id,label,at0,at15})=>{
    const page=snapshot(pageid);
    expect(page.revid).toBe(revid);
    const effects=compile(page).effects;
    expect(effects.find((effect:any)=>effect.id===id)).toMatchObject({id,label,axis:'Spawning Power',axisKind:'attribute',values:{0:at0,15:at15}});
  });

  it.each([207627,207694])('changes only the footnoted axis in the full compiled page %i',(pageid)=>{
    const page=snapshot(pageid),result=compile(page);
    const original=raw.skills.flatMap(skill=>skill.variants).find(variant=>variant.reference.pageid===pageid)!;
    expect(result.effects).toEqual(original.effects.map(effect=>effect.id.startsWith('growth:1:')?{...effect,axis:'Spawning Power'}:pageid===207694&&effect.id==='growth:0:var2'?{...effect,condition:'This spirit heals all party members within earshot for 3…9…10 Health each second. This spirit loses 3…9…10 Health for each party member healed in this way',conditional:true}:effect));
    expect(result.descriptionTemplate).toBe(original.descriptionTemplate);
    expect(result.descriptionParts).toEqual(original.descriptionParts);
    expect(result.descriptionParts.filter((part:any)=>part.effectId).map((part:any)=>part.effectId)).toEqual(pageid===207627?['growth:0:var1','growth:0:var2']:['growth:0:var1','growth:0:var2','growth:0:var2','growth:0:var3']);
  });

  it.each(cases)('applies the spawning-power override to numeric search for $pageid / $id',({pageid,id,label,at0,at15})=>{
    const skill=raw.skills.find(skill=>skill.variants.some(variant=>variant.reference.pageid===pageid))!;
    const original=skill.variants.find(variant=>variant.reference.pageid===pageid)!;
    const variant={...original,...compile(snapshot(pageid))} as SkillVariant;
    const data={...raw,skills:[{...skill,variants:[variant]}]};
    const effect=variant.effects.find(effect=>effect.id===id)!;
    const low={attribute:0,attributes:{'spawning-power':0},titles:{}};
    const high={attribute:0,attributes:{'spawning-power':15},titles:{}};
    expect(effectValue(effect,low)).toBe(at0);
    expect(effectValue(effect,high)).toBe(at15);
    const query=`effect:(label:"${label}" value=${at15})`;
    expect(searchSkills(data,query,{levels:low})).toHaveLength(0);
    const matches=searchSkills(data,query,{levels:high});
    expect(matches).toHaveLength(1);
    expect(matches[0].effects[variant.id].map(effect=>effect.id)).toEqual([id]);
  });
});

describe('growth axis footnote boundary',()=>{
  it.each([
    ['[[Spawning Power]]<sup>1</sup>',"\n:''<sup>1</sup>Based on a fixed primary rank.",'Spawning Power'],
    ['[[Spawning Power]]*',"\n:''*Based on a fixed primary rank.*''",'Spawning Power'],
    ['[[Scale 2]]<sup>3</sup>',"\n:''<sup>3</sup>Based on a fixed primary rank.",'Scale 2'],
  ])('separates a matching adjacent footnote from %s',(axis,following,expected)=>{
    expect(axisOf(axis,following)).toBe(expected);
  });

  it.each([
    ['Scale 2','', 'Scale 2'],
    ['[[Scale 2]]','', 'Scale 2'],
    ['Spawning Power1',"\n:''<sup>1</sup>A note.",'Spawning Power1'],
    ['[[Spawning Power1]]',"\n:''<sup>1</sup>A note.",'Spawning Power1'],
    ['[[Spawning Power]]1',"\n:''<sup>1</sup>A note.",'Spawning Power1'],
    ['Spawning Power*',"\n:''*A note.*''",'Spawning Power*'],
    ['[[Scale*]]',"\n:''*A note.*''",'Scale*'],
    ['[[Spawning Power]]<sup>1</sup>','', 'Spawning Power1'],
    ['[[Spawning Power]]<sup>1</sup>',"\n:''<sup>2</sup>A different note.",'Spawning Power1'],
    ['[[Spawning Power]]<sup>1</sup>',"\nA separate paragraph.\n:''<sup>1</sup>A later note.",'Spawning Power1'],
    ['[[Spawning Power]]<sup>1</sup>',"\n== Notes ==\n:''<sup>1</sup>A later note.",'Spawning Power1'],
    ['[[Spawning Power]]<sup>1</sup>',"\n:''<sup>1</sup>",'Spawning Power1'],
    ['[[Spawning Power]]*',"\n:''*An unclosed note.",'Spawning Power*'],
    ['[[Spawning Power]]**',"\n:''*A note.*''",'Spawning Power**'],
    ['[[Spawning Power]]*',"\n:''**A different marker.**''",'Spawning Power*'],
    ['[[Spawning Power|Custom scale]]<sup>1</sup>',"\n:''<sup>1</sup>A note.",'Custom scale1'],
    ['[[Spawning Power]]<sup>1</sup> plus 2',"\n:''<sup>1</sup>A note.",'Spawning Power1 plus 2'],
  ])('retains unsupported or unpaired source axis %s',(axis,following,expected)=>{
    expect(axisOf(axis,following)).toBe(expected);
  });

  it('binds a repeated raw template only to its own following footnote',()=>{
    const template=progression('[[Spawning Power]]<sup>1</sup>');
    const after="\n:''<sup>1</sup>Based on this table only.\n";
    expect(compileGrowth(synthetic(`${template}\n${template}${after}`),definitions).map((row:any)=>[row.id,row.axis])).toEqual([['growth:0:var1','Spawning Power1'],['growth:1:var1','Spawning Power']]);
    expect(compileGrowth(synthetic(`${template}${after}${template}`),definitions).map((row:any)=>[row.id,row.axis])).toEqual([['growth:0:var1','Spawning Power'],['growth:1:var1','Spawning Power1']]);
  });

  it('does not bind the clean second template note to a commented first occurrence',()=>{
    const template=progression('[[Spawning Power]]<sup>1</sup>');
    const commented=template.replace('|attribute=','|attribute=<!-- source annotation -->');
    const after="\n:''<sup>1</sup>Based on this table only.\n";
    expect(compileGrowth(synthetic(`${commented}\n${template}${after}`),definitions).map((row:any)=>[row.id,row.axis])).toEqual([['growth:0:var1','Spawning Power1'],['growth:1:var1','Spawning Power']]);
  });

  it('keeps a matching note with the commented first occurrence',()=>{
    const template=progression('[[Spawning Power]]<sup>1</sup>');
    const commented=template.replace('|attribute=','|attribute=<!-- source annotation -->');
    const after="\n:''<sup>1</sup>Based on this table only.\n";
    expect(compileGrowth(synthetic(`${commented}${after}${template}`),definitions).map((row:any)=>[row.id,row.axis])).toEqual([['growth:0:var1','Spawning Power'],['growth:1:var1','Spawning Power1']]);
  });

  it('does not borrow a matching footnote from a nested growth template',()=>{
    const template=progression('[[Spawning Power]]<sup>1</sup>');
    const wrapped=`{{Wrapper|body=${template}\n:''<sup>1</sup>Inside the wrapper only.\n}}`;
    expect(compileGrowth(synthetic(`${wrapped}\n${template}`),definitions).map((row:any)=>[row.id,row.axis])).toEqual([['growth:0:var1','Spawning Power1']]);
  });

  it('keeps a top-level matching footnote after an identical nested template',()=>{
    const template=progression('[[Spawning Power]]<sup>1</sup>');
    const wrapped=`{{Wrapper|body=${template}}}`;
    expect(compileGrowth(synthetic(`${wrapped}\n${template}\n:''<sup>1</sup>For the top-level table only.`),definitions).map((row:any)=>[row.id,row.axis])).toEqual([['growth:0:var1','Spawning Power']]);
  });
});
