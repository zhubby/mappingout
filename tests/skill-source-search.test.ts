/**
 * [INPUT]: 依賴真實雙語投影、structuredClone、技能查詢及正式資料。
 * [OUTPUT]: 驗證跨語來源、字段別名範圍、版本隔離及未投影兼容。
 * [POS]: worker傳輸後的來源搜尋回歸；不以手填索引替代投影。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import {describe,expect,it} from 'vitest';
import fs from 'node:fs';
import {contentFields} from '../src/i18n/content-fields';
import {projectContent,type ContentBundle} from '../src/i18n/content';
import {searchSkills} from '../src/features/skills/query';
import type {SkillCatalog,SkillVariant} from '../src/shared/contracts/skills';

const reference={title:'Fixture',pageid:1,revid:1,url:'https://wiki.guildwars.com/wiki/Fixture',revisionUrl:'https://wiki.guildwars.com/index.php?oldid=1',revisedAt:'2026-11-24',retrievedAt:'2026-11-24'};
const options={levels:{attribute:12,titles:{}}};
const translations:Record<string,string>={EntityNameOnly:'實體名稱詞',VariantNameOnly:'版本名稱詞',DescriptionOnly:'完整正文詞',ConciseOnly:'精簡正文詞',TemplateOnly:'範本正文詞',NoteOnly:'備註詞',TagOnly:'標籤詞',EffectLabelOnly:'效果標題詞',EffectConditionOnly:'效果條件詞',PveTitleToken:'冒險取得標題',PveTextToken:'冒險取得正文',PveAreaToken:'冒險取得地點',PvpTitleToken:'競技取得標題',PvpTextToken:'競技取得正文',PvpAreaToken:'競技取得地點'};
function variant(id:string,mode:'pve'|'pvp',energy:number):SkillVariant{
 const resource=(value:number)=>({text:String(value),value,kind:'number' as const});
 const prefix=mode==='pve'?'Pve':'Pvp';
 return {id,name:'VariantNameOnly',englishName:'VariantNameOnly',gameIds:[1],modes:[mode],profession:1,attribute:'Tactics',campaigns:[0],type:'Signet',elite:false,pveOnly:false,image:'',
  description:'DescriptionOnly',conciseDescription:'ConciseOnly',descriptionTemplate:'TemplateOnly',descriptionParts:[],
  resources:{energy:resource(energy),recharge:resource(10),activation:resource(1),adrenaline:resource(0),upkeep:resource(0),sacrifice:resource(0),overcast:resource(0)},target:'allies',range:'casting',aoe:'none',tags:['TagOnly'],
  effects:[{id:'effect',label:'EffectLabelOnly',metric:'damage',unit:'points',scope:'single',condition:'EffectConditionOnly',conditional:true,axis:'Tactics',axisKind:'attribute',values:{12:5},reference}],
  acquisition:[{method:'quest',title:`${prefix}TitleToken`,text:`${prefix}TextToken`,areas:[`${prefix}AreaToken`],questLinks:[{questId:'quest:fixture',areaIndex:0}],zoneIds:['zone:fixture'],reference}],notes:['NoteOnly'],related:[],reference};
}
function fixture():ContentBundle<SkillCatalog>{
 const original:SkillCatalog={version:1,referenceVersion:'fixture',skills:[{id:'skill:fixture',name:'EntityNameOnly',englishName:'EntityNameOnly',legacyEntryIds:[],variants:[variant('pve','pve',5),variant('pvp','pvp',10)]}],resourceIcons:[],tracks:[],coverage:{discovered:1,included:1,variants:2,excluded:0,dynamicEffects:2}};
 const fields=contentFields(original,'skills');
 const packs=Object.fromEntries((['zh-TW','en'] as const).map(locale=>[locale,{version:1,dataset:'skills',locale,sourceHash:'fixture',fields:Object.fromEntries(fields.map(field=>[field.key,locale==='zh-TW'?(translations[field.source]??field.source):(field.english??field.source)]))}])) as ContentBundle<SkillCatalog>['packs'];
 packs['zh-TW'].legacyAliases={
  'skills/skill:fixture/variants/pve/acquisition/0/areas/0':['OldSourceArea','舊取得地點'],
  'skills/skill:fixture/variants/pve/description':'OldBodyAlias',
  'skills/skill:fixture/variants/pve/name':['OldVariantAlias','舊版本名稱'],
  'skills/skill:fixture/name':'OldEntityAlias',
 };
 return {original,packs};
}
const ids=(data:SkillCatalog,query:string)=>searchSkills(data,query,options).flatMap(match=>match.variants.map(v=>v.id));
describe.each(['zh-TW','en'] as const)('source search after %s projection and worker cloning',locale=>{
 it('finds bilingual acquisition title, text, area and their field aliases',()=>{
  const data=structuredClone(projectContent(fixture(),locale));
  for(const token of ['PveTitleToken','冒險取得標題','PveTextToken','冒險取得正文','PveAreaToken','冒險取得地點','OldSourceArea','舊取得地點']){
   expect(ids(data,`source:${token}`),token).toEqual(['pve']);
   expect(ids(data,token).length,token).toBeGreaterThan(0);
  }
 });
 it('keeps names, body, notes, tags, effects and their aliases out of source searches',()=>{
  const data=structuredClone(projectContent(fixture(),locale));
  for(const token of ['EntityNameOnly','實體名稱詞','VariantNameOnly','版本名稱詞','DescriptionOnly','完整正文詞','ConciseOnly','精簡正文詞','TemplateOnly','範本正文詞','NoteOnly','備註詞','TagOnly','標籤詞','EffectLabelOnly','效果標題詞','EffectConditionOnly','效果條件詞','OldBodyAlias','OldVariantAlias','舊版本名稱','OldEntityAlias']){
   expect(ids(data,token).length,token).toBeGreaterThan(0);
   expect(ids(data,`source:${token}`),token).toEqual([]);
  }
 });
 it('never borrows another variant source, cost or mode to satisfy a conjunction',()=>{
  const data=structuredClone(projectContent(fixture(),locale));
  for(const query of ['source:冒險取得地點 mode:pvp','source:冒險取得地點 energy>=10','source:冒險取得地點 source:競技取得地點','source:OldSourceArea mode:pvp'])expect(ids(data,query),query).toEqual([]);
  expect(ids(data,'source:冒險取得地點 mode:pve energy<=5')).toEqual(['pve']);
  expect(ids(data,'source:競技取得地點 mode:pvp energy>=10')).toEqual(['pvp']);
  expect(ids(data,'source:quest')).toEqual(['pve','pvp']);
 });
 it('preserves raw data and acquisition identities across cached projections and cloning',()=>{
  const input=fixture(),before=JSON.stringify(input.original);
  const projected=projectContent(input,locale),cloned=structuredClone(projected);
  expect(projectContent(input,locale)).toBe(projected);
  const facts=(data:SkillCatalog)=>data.skills.flatMap(s=>s.variants.map(v=>[v.id,v.gameIds,v.modes,v.resources,v.effects.map(e=>[e.id,e.values,e.reference]),v.acquisition.map(a=>[a.method,a.questLinks,a.zoneIds,a.reference]),v.reference]));
  expect(facts(cloned)).toEqual(facts(input.original));
  expect(JSON.stringify(input.original)).toBe(before);
  const other=structuredClone(projectContent(input,locale==='en'?'zh-TW':'en'));
  expect(ids(other,'source:舊取得地點')).toEqual(['pve']);
  expect(JSON.stringify(input.original)).toBe(before);
 });
 it('finds the shipped Kilroy acquisition in both languages after worker cloning',()=>{
  const original=JSON.parse(fs.readFileSync('public/data/skills.json','utf8')) as SkillCatalog;
  const packs=Object.fromEntries((['zh-TW','en'] as const).map(language=>[language,JSON.parse(fs.readFileSync(`public/data/i18n/${language}/skills.json`,'utf8'))])) as ContentBundle<SkillCatalog>['packs'];
  const data=structuredClone(projectContent({original,packs},locale));
  for(const token of ['基羅伊石族','"Kilroy Stonekin"'])expect(ids(data,`id:"skill-version:gww:63119" source:${token}`)).toEqual(['skill-version:gww:63119']);
 });
});
it('retains source method and local acquisition search on unprojected resources',()=>{
 const {original}=fixture();
 expect(ids(original,'source:quest')).toEqual(['pve','pvp']);
 for(const token of ['PveTitleToken','PveTextToken','PveAreaToken'])expect(ids(original,`source:${token}`)).toEqual(['pve']);
 expect(ids(original,'source:DescriptionOnly')).toEqual([]);
});
