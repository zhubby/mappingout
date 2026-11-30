/**
 * [INPUT]: 依赖正式资料、固定页面、取得编译边界和实际技能门禁。
 * [OUTPUT]: 验证完整攻略、拒绝失真入口与版本来源缓存绕过。
 * [POS]: 多攻略导航回归；预期身份逐项来自固定英文链接。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {describe,expect,it} from 'vitest';
import {skillFacts} from '../scripts/wiki/lib/skill-facts.mjs';
import {reference} from '../scripts/wiki/lib/content-facts.mjs';
import * as acquisitionModule from '../scripts/wiki/lib/skill-acquisition-links.mjs';
import {validateSkillData} from '../scripts/validate/validate-skills.mjs';
import {projectRoot} from '../scripts/lib/paths.mjs';
import type {SkillCatalog,SkillSource} from '../src/shared/contracts/skills';
import type {QuestCatalog} from '../src/shared/contracts/quests';
import type {Catalog} from '../src/shared/contracts/catalog';

// ---- 正式资料边界 ----
type QuestLink={questId:string;areaIndex?:number};
type LinkedSource=SkillSource&{questLinks?:QuestLink[]};
const skills=JSON.parse(fs.readFileSync('public/data/skills.json','utf8')) as SkillCatalog;
const quests=JSON.parse(fs.readFileSync('public/data/quests.json','utf8')) as QuestCatalog;
const catalog=JSON.parse(fs.readFileSync('public/data/catalog.json','utf8')) as Catalog;
const lookups={questByTitle:new Map(quests.quests.map(row=>[row.englishName,row.id])),
 zoneByTitle:new Map(catalog.records.filter(row=>row.kind==='zone'&&row.area&&row.wiki?.identityStatus!=='unresolved').map(row=>[row.area!.title,row.id]))};
const snapshot=(pageid:number)=>JSON.parse(fs.readFileSync(`data/wiki/pages/${pageid}.json`,'utf8'));
function version(pageid:number,variantPageid=pageid){
 const skill=skills.skills.find(row=>row.id===`skill:gww:${pageid}`);
 expect(skill,`正式技能 ${pageid} 必须存在`).toBeDefined();
 const variant=skill!.variants.find(row=>row.id===`skill-version:gww:${variantPageid}`);
 expect(variant,`正式版本 ${variantPageid} 必须存在`).toBeDefined();
 return variant!;
}
function source(pageid:number,index:number,variantPageid=pageid):LinkedSource{
 const value=version(pageid,variantPageid).acquisition[index];
 expect(value,`版本 ${variantPageid} 的取得行 ${index} 必须存在`).toBeDefined();
 return value as LinkedSource;
}
function destinationNames(links:QuestLink[]){
 return links.map(link=>{
  const quest=quests.quests.find(row=>row.id===link.questId);
  expect(quest,`攻略入口 ${link.questId} 必须命中正式任务`).toBeDefined();
  return quest!.englishName;
 });
}

// ---- 同一取得行同时提供地城攻略和任务攻略 ----
const huntingCaptures=[
 {pageid:6728,variantPageid:6728,index:20,revid:2733097,boss:'The Enforcer',qualifier:'during'},
 {pageid:10804,variantPageid:10804,index:8,revid:2738692,boss:'The Enforcer',qualifier:'only during'},
 {pageid:14581,variantPageid:14581,index:3,revid:2693537,boss:'Rake Blazeclaw',qualifier:'only during'},
 {pageid:4067,variantPageid:4067,index:10,revid:2733102,boss:'The Enforcer',qualifier:'only during'},
 {pageid:5281,variantPageid:5281,index:15,revid:2738494,boss:'The Enforcer',qualifier:'during'},
 {pageid:5281,variantPageid:321789,index:15,revid:2738494,boss:'The Enforcer',qualifier:'during'},
 {pageid:14507,variantPageid:14507,index:2,revid:2733189,boss:'Rake Blazeclaw',qualifier:'only during'},
 {pageid:4433,variantPageid:4433,index:2,revid:2727430,boss:'Rake Blazeclaw',qualifier:'only during'},
 {pageid:15783,variantPageid:15783,index:20,revid:2684220,boss:'The Enforcer',qualifier:'during'},
 {pageid:16283,variantPageid:16283,index:2,revid:2733018,boss:'Rake Blazeclaw',qualifier:'only during'},
];
describe('技能取得行的完整攻略入口',()=>{
 it.each(huntingCaptures)('版本 $variantPageid 的捕获入口保留地城与獵殺夏爾两个身份',fixture=>{
  const page=snapshot(fixture.pageid),actual=source(fixture.pageid,fixture.index,fixture.variantPageid);
  expect(page.revid).toBe(fixture.revid);
  const fixed=skillFacts(page).acquisition[fixture.index];
  expect(fixed.raw.replace(/^\*+\s*/,'' )).toBe(`[[${fixture.boss}]] ([[Rragar's Menagerie]], ${fixture.qualifier} [[The Hunting of the Charr]])`);
  expect(actual).toMatchObject({method:'capture',title:fixture.boss,
   areas:["Rragar's Menagerie",'The Hunting of the Charr'],reference:{pageid:fixture.pageid,revid:fixture.revid}});
  if(fixture.variantPageid===321789){
   const pvp=snapshot(321789);
   expect(pvp.revid).toBe(2738943);
   expect(version(5281,321789).reference.pageid).toBe(321789);
   expect(skillFacts(pvp).acquisition).toEqual([]);
   expect(actual.reference?.pageid).toBe(5281);
  }
  // 缺少第二链接、把 0 当作缺省值或按合法 ID 猜任务，均应在此失败。
  expect(actual.questLinks,'取得行必须提供源顺序中的两个攻略入口').toStrictEqual([
   {questId:'quest:gww:67860',areaIndex:0},
   {questId:'quest:gww:67244',areaIndex:1},
  ]);
  expect(destinationNames(actual.questLinks!)).toEqual(["Rragar's Menagerie",'The Hunting of the Charr']);
  expect(actual.questId,'多个入口不能继续暴露有歧义的单任务入口').toBeUndefined();
 });

 it('Aura of Restoration 的替代教学任务同时保留 title 和 areas[0] 入口',()=>{
  const page=snapshot(2756),actual=source(2756,4);
  expect(page.revid).toBe(2732814);
  expect(skillFacts(page).acquisition[4].raw.replace(/^\*+\s*/,'' )).toBe('[[Rally the Recruits (Tutorial)|Rally the Recruits]]/[[Take the Shortcut (Skip Tutorial)|Take the Shortcut]] ([[Island of Shehkah]])');
  expect(actual).toMatchObject({method:'quest',title:'Rally the Recruits (Tutorial)',
   areas:['Take the Shortcut (Skip Tutorial)','Island of Shehkah'],reference:{pageid:2756,revid:2732814}});
  expect(actual.questLinks,'替代教学任务不能只留下第一条攻略').toStrictEqual([
   {questId:'quest:gww:7679'},
   {questId:'quest:gww:2766',areaIndex:0},
  ]);
  expect(destinationNames(actual.questLinks!)).toEqual(['Rally the Recruits (Tutorial)','Take the Shortcut (Skip Tutorial)']);
  expect(actual.questId).toBeUndefined();
 });

 it('Burst of Aggression 的三个任务入口保持链接顺序并跳过探索区',()=>{
  const page=snapshot(16021),actual=source(16021,3);
  expect(page.revid).toBe(2733026);
  expect(skillFacts(page).acquisition[3].raw.replace(/^\*+\s*/,'' )).toBe('[[Tomb Guardian]] ([[Fahranur, The First City]], only during quests [[Mutu, the Oldest Child]], [[Misela, the Middle Child]], and [[Jedur, the Youngest Child]])');
  expect(actual).toMatchObject({method:'capture',title:'Tomb Guardian',
   areas:['Fahranur, The First City','Mutu, the Oldest Child','Misela, the Middle Child','Jedur, the Youngest Child'],
   reference:{pageid:16021,revid:2733026}});
  expect(actual.questLinks,'三个条件任务均须提供攻略且不能按 ID 排序').toStrictEqual([
   {questId:'quest:gww:25705',areaIndex:1},
   {questId:'quest:gww:25704',areaIndex:2},
   {questId:'quest:gww:25706',areaIndex:3},
  ]);
  expect(destinationNames(actual.questLinks!)).toEqual(['Mutu, the Oldest Child','Misela, the Middle Child','Jedur, the Youngest Child']);
  expect(actual.questId).toBeUndefined();
 });
});

// ---- 唯一奖励入口保留旧单值兼容 ----
describe('唯一技能奖励任务的兼容入口',()=>{
 it.each([
  {pageid:65950,revid:2645617,title:'The Hunting of the Charr',area:'Sacnoth Valley',questId:'quest:gww:67244',
   raw:'[[The Hunting of the Charr]] ([[Sacnoth Valley]])'},
  {pageid:63082,revid:2740687,title:'Mano a Norn-o',area:'Eye of the North (outpost)',questId:'quest:gww:63339',
   raw:'[[Mano a Norn-o]] ([[Eye of the North (outpost)|Eye of the North]])'},
 ])('技能 $pageid 的唯一奖励入口仍兼容 questId',fixture=>{
  const page=snapshot(fixture.pageid),actual=source(fixture.pageid,0);
  expect(page.revid).toBe(fixture.revid);
  expect(skillFacts(page).acquisition[0].raw.replace(/^\*+\s*/,'' )).toBe(fixture.raw);
  expect(actual).toMatchObject({method:'quest',title:fixture.title,areas:[fixture.area],
   reference:{pageid:fixture.pageid,revid:fixture.revid}});
  expect(actual.questLinks,'唯一奖励也必须进入统一攻略列表').toStrictEqual([{questId:fixture.questId}]);
  expect(destinationNames(actual.questLinks!)).toEqual([fixture.title]);
  expect(actual.questId).toBe(fixture.questId);
 });
});

// ---- 纯取得边界：每种损坏独立复算，不重复读取全库 ----
describe('取得资料拒绝失真的攻略入口',()=>{
 const mutations:[string,(entries:LinkedSource[])=>void][]=[
  ['删除第二攻略',entries=>entries[10].questLinks!.splice(1,1)],
  ['换成另一个有效任务 ID',entries=>{entries[10].questLinks![1].questId='quest:gww:63339';}],
  ['越界 areas 下标',entries=>{entries[10].questLinks![1].areaIndex=2;}],
  ['字符串 areas 下标',entries=>{(entries[10].questLinks![1] as unknown as {areaIndex:unknown}).areaIndex='1';}],
  ['重复任务 ID',entries=>{entries[10].questLinks!.push({...entries[10].questLinks![0]});}],
 ];
 it.each(mutations)('拒绝%s',(name,mutate)=>{
  const page=snapshot(4067);
  const actual=acquisitionModule.compileSkillAcquisition(page,lookups) as LinkedSource[];
  expect(actual[10].questLinks).toStrictEqual([
   {questId:'quest:gww:67860',areaIndex:0},{questId:'quest:gww:67244',areaIndex:1},
  ]);
  mutate(actual);
  expect(()=>acquisitionModule.assertSkillAcquisition(actual,page,lookups),name).toThrow(/Skill acquisition mismatch/);
 });
});

describe('固定取得行的标签和去重边界',()=>{
 it('同一任务再次出现在原行时保留第一次字段角色和源顺序',()=>{
  const fixed=skillFacts(snapshot(4067)).acquisition[10];
  expect(acquisitionModule.acquisitionQuestLinks({...fixed,raw:`${fixed.raw} [[The Hunting of the Charr]]`},lookups.questByTitle)).toStrictEqual([
   {questId:'quest:gww:67860',areaIndex:0},{questId:'quest:gww:67244',areaIndex:1},
  ]);
 });
 it('已知任务不能由 title 或 areas 提供标签时阻断编译',()=>{
  const fixed=skillFacts(snapshot(4067)).acquisition[10];
  expect(()=>acquisitionModule.acquisitionQuestLinks({...fixed,areas:["Rragar's Menagerie"]},lookups.questByTitle)).toThrow(/quest label missing: The Hunting of the Charr/);
 });
});

describe('实际技能门禁的版本与取得来源',()=>{
 it('拒绝以 PvP 自身修订冒充实际继承的 Flail 取得来源',async()=>{
  const changed=structuredClone(skills),skill=changed.skills.find(row=>row.id==='skill:gww:5281')!;
  const pvp=skill.variants.find(row=>row.id==='skill-version:gww:321789')!;
  expect(pvp.acquisition[15].reference?.pageid).toBe(5281);
  pvp.acquisition[15].reference={...pvp.reference};
  const directory=fs.mkdtempSync(path.join(os.tmpdir(),'mappingout-acquisition-source-'));
  const publicDir=path.join(directory,'public');
  try{
   fs.mkdirSync(path.join(publicDir,'data'),{recursive:true});
   fs.writeFileSync(path.join(publicDir,'data/skills.json'),JSON.stringify(changed));
   fs.symlinkSync(path.join(projectRoot,'public/assets'),path.join(publicDir,'assets'),process.platform==='win32'?'junction':'dir');
   for(const file of ['quests.json','catalog.json'])fs.copyFileSync(path.join(projectRoot,'public/data',file),path.join(publicDir,'data',file));
   await expect(validateSkillData(publicDir,projectRoot)).rejects.toThrow(/Flail \(PvP\)/);
  }finally{fs.rmSync(directory,{recursive:true,force:true});}
 },60000);
 it('命中已验证群组的缓存后仍拒绝 Flail PvE 的伪造修订网址',async()=>{
  const changed=structuredClone(skills),skill=changed.skills.find(row=>row.id==='skill:gww:5281')!;
  const pve=skill.variants.find(row=>row.id==='skill-version:gww:5281')!;
  expect(pve.reference).toMatchObject({pageid:5281,revid:2738494,title:'Flail'});
  expect(pve.reference).toStrictEqual(reference(snapshot(5281)));
  pve.reference.revisionUrl='https://example.invalid/index.php?oldid=2738494';
  for(const effect of pve.effects)effect.reference={...pve.reference};
  const directory=fs.mkdtempSync(path.join(os.tmpdir(),'mappingout-variant-reference-'));
  const publicDir=path.join(directory,'public');
  try{
   fs.mkdirSync(path.join(publicDir,'data'),{recursive:true});
   fs.writeFileSync(path.join(publicDir,'data/skills.json'),JSON.stringify(changed));
   fs.symlinkSync(path.join(projectRoot,'public/assets'),path.join(publicDir,'assets'),process.platform==='win32'?'junction':'dir');
   for(const file of ['quests.json','catalog.json'])fs.copyFileSync(path.join(projectRoot,'public/data',file),path.join(publicDir,'data',file));
   await expect(validateSkillData(publicDir,projectRoot)).rejects.toThrow(/来源.*Flail/);
  }finally{fs.rmSync(directory,{recursive:true,force:true});}
 },60000);
});
