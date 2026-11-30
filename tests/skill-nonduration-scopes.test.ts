/**
 * [INPUT]: 三十一頁固定修訂、正式嚴格審查、繁英投影與技能查詢。
 * [OUTPUT]: 驗證34項非期限頻率、逐秒負對照與完整效果身份集合。
 * [POS]: 再生同句的數值角色回歸；來源編譯與worker複製各守獨立邊界。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {describe,expect,it} from 'vitest';
import {templates,section} from '../scripts/wiki/lib/wikitext.mjs';
import {compileGrowth} from '../scripts/wiki/lib/skill-library-facts.mjs';
import {compileEffects} from '../scripts/wiki/lib/skill-effects.mjs';
import {effectDescriptionSource,effectGrowthSignature} from '../scripts/wiki/lib/skill-effect-bindings.mjs';
import {projectContent} from '../src/i18n/content';
import {searchSkills} from '../src/features/skills/query';
type Scope='single'|'per-second'|'per-hit'|'per-trigger';
type Case={id:number;revid:number;effect:string;scope:Scope;metric:string;unit:string;value:number};
const cases:Case[]=[
 {"id":14892,"revid":2733098,"effect":"fixed:2","scope":"single","metric":"other","unit":"percent","value":25},
 {"id":14923,"revid":2733253,"effect":"fixed:2","scope":"single","metric":"other","unit":"percent","value":75},
 {"id":136089,"revid":2733301,"effect":"fixed:2","scope":"single","metric":"other","unit":"percent","value":75},
 {"id":313334,"revid":2737986,"effect":"growth:0:var2","scope":"per-hit","metric":"bonus-damage","unit":"points","value":13},
 {"id":1562,"revid":2674624,"effect":"fixed:2","scope":"single","metric":"speed","unit":"percent","value":50},
 {"id":253947,"revid":2731217,"effect":"fixed:2","scope":"single","metric":"speed","unit":"percent","value":50},
 {"id":41105,"revid":2658272,"effect":"growth:0:var1","scope":"single","metric":"damage","unit":"points","value":50},
 {"id":15393,"revid":2739052,"effect":"fixed:2","scope":"single","metric":"speed","unit":"percent","value":50},
 {"id":12404,"revid":2609933,"effect":"fixed:2","scope":"single","metric":"armor","unit":"points","value":80},
 {"id":4054,"revid":2732023,"effect":"fixed:2","scope":"single","metric":"other","unit":"percent","value":25},
 {"id":4436,"revid":2732831,"effect":"growth:0:var3","scope":"single","metric":"other","unit":"percent","value":52},
 {"id":1610,"revid":2661567,"effect":"fixed:2","scope":"single","metric":"other","unit":"percent","value":100},
 {"id":253922,"revid":2731245,"effect":"fixed:2","scope":"single","metric":"other","unit":"percent","value":100},
 {"id":1385,"revid":2733235,"effect":"fixed:2","scope":"single","metric":"other","unit":"points","value":8},
 {"id":142229,"revid":2738605,"effect":"fixed:2","scope":"single","metric":"other","unit":"points","value":3},
 {"id":41113,"revid":2732695,"effect":"fixed:2","scope":"single","metric":"speed","unit":"percent","value":25},
 {"id":4061,"revid":2719786,"effect":"fixed:1","scope":"single","metric":"armor","unit":"points","value":20},
 {"id":5877,"revid":2733153,"effect":"fixed:2","scope":"single","metric":"armor","unit":"points","value":24},
 {"id":41154,"revid":2732691,"effect":"fixed:3","scope":"single","metric":"armor","unit":"points","value":40},
 {"id":1486,"revid":2733086,"effect":"growth:0:var3","scope":"single","metric":"armor","unit":"points","value":40},
 {"id":16279,"revid":2733019,"effect":"fixed:2","scope":"single","metric":"other","unit":"percent","value":50},
 {"id":16279,"revid":2733019,"effect":"fixed:3","scope":"single","metric":"other","unit":"percent","value":75},
 {"id":2783,"revid":2659479,"effect":"fixed:2","scope":"per-trigger","metric":"energy-loss","unit":"points","value":1},
 {"id":16268,"revid":2733039,"effect":"fixed:2","scope":"single","metric":"other","unit":"percent","value":50},
 {"id":58326,"revid":2707358,"effect":"growth:0:var1","scope":"single","metric":"other","unit":"points","value":700},
 {"id":58326,"revid":2707358,"effect":"fixed:3","scope":"single","metric":"armor","unit":"points","value":80},
 {"id":14396,"revid":2733232,"effect":"fixed:2","scope":"single","metric":"armor","unit":"points","value":24},
 {"id":4234,"revid":2739368,"effect":"growth:0:var3","scope":"single","metric":"armor","unit":"points","value":22},
 {"id":4234,"revid":2739368,"effect":"growth:0:var4","scope":"single","metric":"armor","unit":"points","value":22},
 {"id":293522,"revid":2739029,"effect":"growth:0:var3","scope":"single","metric":"armor","unit":"points","value":22},
 {"id":293522,"revid":2739029,"effect":"growth:0:var4","scope":"single","metric":"armor","unit":"points","value":22},
 {"id":4312,"revid":2726486,"effect":"growth:0:var3","scope":"per-second","metric":"damage","unit":"points","value":17},
 {"id":2980,"revid":2733154,"effect":"fixed:2","scope":"single","metric":"other","unit":"percent","value":50},
 {"id":154809,"revid":2733303,"effect":"fixed:2","scope":"single","metric":"other","unit":"percent","value":50},
 {"id":12822,"revid":2719784,"effect":"fixed:4","scope":"per-hit","metric":"energy-gain","unit":"points","value":1},
];
const siblings=[
 {"id":14892,"effect":"growth:0:var1","metric":"regeneration","unit":"pips","scope":"per-second","value":6},
 {"id":14923,"effect":"growth:0:var1","metric":"regeneration","unit":"pips","scope":"per-second","value":4},
 {"id":136089,"effect":"growth:0:var1","metric":"regeneration","unit":"pips","scope":"per-second","value":4},
 {"id":313334,"effect":"growth:0:var3","metric":"regeneration","unit":"pips","scope":"per-second","value":6},
 {"id":1562,"effect":"growth:0:var2","metric":"degeneration","unit":"pips","scope":"per-second","value":7},
 {"id":253947,"effect":"growth:0:var2","metric":"degeneration","unit":"pips","scope":"per-second","value":5},
 {"id":41105,"effect":"growth:0:var2","metric":"degeneration","unit":"pips","scope":"per-second","value":5},
 {"id":15393,"effect":"growth:0:var2","metric":"degeneration","unit":"pips","scope":"per-second","value":3},
 {"id":12404,"effect":"fixed:1","metric":"regeneration","unit":"pips","scope":"per-second","value":7},
 {"id":4054,"effect":"growth:0:var2","metric":"degeneration","unit":"pips","scope":"per-second","value":3},
 {"id":4436,"effect":"growth:0:var2","metric":"degeneration","unit":"pips","scope":"per-second","value":4},
 {"id":1610,"effect":"growth:0:var2","metric":"degeneration","unit":"pips","scope":"per-second","value":7},
 {"id":253922,"effect":"growth:0:var2","metric":"degeneration","unit":"pips","scope":"per-second","value":7},
 {"id":1385,"effect":"growth:0:var2","metric":"regeneration","unit":"pips","scope":"per-second","value":3},
 {"id":142229,"effect":"growth:0:var2","metric":"regeneration","unit":"pips","scope":"per-second","value":3},
 {"id":41113,"effect":"growth:0:var2","metric":"regeneration","unit":"pips","scope":"per-second","value":3},
 {"id":4061,"effect":"fixed:2","metric":"degeneration","unit":"pips","scope":"per-second","value":-2},
 {"id":5877,"effect":"growth:0:var2","metric":"regeneration","unit":"pips","scope":"per-second","value":5},
 {"id":41154,"effect":"growth:0:var1","metric":"regeneration","unit":"pips","scope":"per-second","value":10},
 {"id":1486,"effect":"growth:0:var2","metric":"regeneration","unit":"pips","scope":"per-second","value":9},
 {"id":16279,"effect":"growth:0:var2","metric":"regeneration","unit":"pips","scope":"per-second","value":7},
 {"id":2783,"effect":"fixed:0","metric":"regeneration","unit":"pips","scope":"per-second","value":1},
 {"id":2783,"effect":"fixed:1","metric":"regeneration","unit":"pips","scope":"per-second","value":1},
 {"id":16268,"effect":"growth:0:var2","metric":"regeneration","unit":"pips","scope":"per-second","value":5},
 {"id":58326,"effect":"growth:0:var2","metric":"regeneration","unit":"pips","scope":"per-second","value":4},
 {"id":58326,"effect":"fixed:4","metric":"other","unit":"points","scope":"single","value":0},
 {"id":14396,"effect":"growth:0:var1","metric":"regeneration","unit":"pips","scope":"per-second","value":3},
 {"id":4234,"effect":"growth:0:var2","metric":"regeneration","unit":"pips","scope":"per-second","value":3},
 {"id":293522,"effect":"growth:0:var2","metric":"regeneration","unit":"pips","scope":"per-second","value":3},
 {"id":2980,"effect":"growth:0:var2","metric":"regeneration","unit":"pips","scope":"per-second","value":4},
 {"id":154809,"effect":"growth:0:var2","metric":"regeneration","unit":"pips","scope":"per-second","value":4},
 {"id":12822,"effect":"growth:0:var1","metric":"damage","unit":"points","scope":"single","value":25},
 {"id":12822,"effect":"growth:0:var3","metric":"energy-gain","unit":"points","scope":"single","value":4},
 {"id":12822,"effect":"fixed:3","metric":"regeneration","unit":"pips","scope":"per-second","value":-1},
] as const;
const read=(file:string)=>JSON.parse(fs.readFileSync(file,'utf8'));
const hash=(value:string|Buffer)=>createHash('sha256').update(value).digest('hex');
const raw=read('public/data/skills.json'),reviews=read('data/wiki/inputs/skill-effect-bindings.json');
const packs={en:read('public/data/i18n/en/skills.json'),'zh-TW':read('public/data/i18n/zh-TW/skills.json')};
const index=read('data/wiki/index.json'),page=(id:number)=>read('data/wiki/pages/'+id+'.json');
const definitions=Object.fromEntries(read('data/wiki/skill-library-discovery.json').progressionTemplates.map((title:string)=>[title.replace(/^Template:/,'').toLowerCase(),page(index.pages[index.aliases[title]||title].pageid).wikitext]));
const scopes:Scope[]=['single','per-second','per-hit','per-trigger'];
const valueOf=(effect:any)=>effect.values[effect.axisKind==='fixed'?'fixed':effect.axisKind==='title'?'10':'12'];
function context(id:number){
 const source=page(id),fields=templates(source.wikitext,'Skill infobox')[0].fields;
 const skill=raw.skills.find((skill:any)=>skill.variants.some((variant:any)=>variant.reference.pageid===id));
 const variant=skill.variants.find((variant:any)=>variant.reference.pageid===id);
 return {source,fields,skill,variant,growth:compileGrowth(source,definitions)};
}
function compiled(id:number,input=reviews){const c=context(id);return compileEffects(c.source,c.fields,c.growth,c.variant.reference,input);}
function projected(id:number,locale:'zh-TW'|'en'){
 const c=context(id),variant={...c.variant,...compiled(id)};
 return structuredClone(projectContent({original:{...raw,skills:[{...c.skill,variants:[variant]}]},packs},locale));
}
function query(data:any,row:{id:number;metric:string;unit:string;value:number},scope:Scope){
 const version='skill-version:gww:'+row.id;
 return searchSkills(data,'id:"'+version+'" effect:(metric:'+row.metric+' unit:'+row.unit+' scope:'+scope+' value='+row.value+')',
  {levels:{attribute:12,titles:{'sunspear-rank':10,'norn-rank':10}}}).flatMap(match=>(match.effects[version]||[]).map(effect=>effect.id));
}
function expectedIds(row:{id:number;metric:string;unit:string;value:number},scope:Scope){
 const {variant}=context(row.id);
 return variant.effects.filter((effect:any)=>{
  const fixedCase=cases.find(candidate=>candidate.id===row.id&&candidate.effect===effect.id);
  return effect.metric===row.metric&&effect.unit===row.unit&&(fixedCase?.scope??effect.scope)===scope&&valueOf(effect)===row.value;
 }).map((effect:any)=>effect.id);
}
function proof(row:Case){
 const c=context(row.id),input=structuredClone(reviews),description=effectDescriptionSource(c.fields.description);
 const effect=compiled(row.id).effects.find((effect:any)=>effect.id===row.effect);
 let review=input.pages.find((entry:any)=>entry.pageid===row.id);
 if(!review){review={pageid:row.id,revid:c.source.revid,descriptionHash:hash(c.fields.description),growthSignature:effectGrowthSignature(c.source,c.growth),ranges:[],conditions:[]};input.pages.push(review);}
 const selected=description.sentences.filter((sentence:any)=>sentence.text===effect.condition);
 expect(selected).toHaveLength(1);const sentence={occurrence:selected[0].occurrence,expected:selected[0].text};
 const scopeEvidence={kind:'description-sentence',...sentence},reason='固定完整數值來源把持續數值、命中與施法觸發分開。';
 if(effect.axisKind==='fixed'){
  const {scope,reference,...expected}=effect;
  review.fixedScopes=(review.fixedScopes||[]).filter((entry:any)=>entry.effectId!==row.effect);
  review.fixedScopes.push({effectId:row.effect,status:'reviewed',scope:row.scope,scopeEvidence,reason,expected});
 }else{
  const existing=review.conditions.find((entry:any)=>entry.effectId===row.effect)||{};
  review.conditions=review.conditions.filter((entry:any)=>entry.effectId!==row.effect);
  review.conditions.push({...existing,effectId:row.effect,status:'reviewed',scope:row.scope,sentences:[sentence],scopeEvidence,reason});
 }
 return input;
}

describe('non-duration numeric roles beside regeneration',()=>{
 it.each(cases)('compiles fixed revision $id effect $effect with its independent scope',row=>{
  expect(page(row.id).revid).toBe(row.revid);
  const effect=compiled(row.id).effects.find((effect:any)=>effect.id===row.effect);
  expect(effect).toMatchObject({metric:row.metric,unit:row.unit,scope:row.scope});expect(valueOf(effect)).toBe(row.value);
 });
 it.each([...new Set(cases.map(row=>row.id))])('recompiles the complete persisted variant on page %i',id=>{
  const {variant}=context(id),actual=compiled(id);
  for(const key of ['effects','descriptionParts','descriptionTemplate'])expect(JSON.parse(JSON.stringify(actual[key]))).toEqual(variant[key]);
 });
 it.each(siblings)('preserves page $id sibling $effect',row=>{
  const effect=compiled(row.id).effects.find((effect:any)=>effect.id===row.effect);
  expect(effect).toMatchObject({metric:row.metric,unit:row.unit,scope:row.scope});expect(valueOf(effect)).toBe(row.value);
 });
 it('binds Weaken Knees per-second damage to its unique Notes line and retains degeneration',()=>{
  const row=cases.find(row=>row.id===4312)!,c=context(4312),input=proof(row),review=input.pages.find((entry:any)=>entry.pageid===4312);
  const entry=review.conditions.find((entry:any)=>entry.effectId===row.effect),raw='* Both descriptions neglect to mention that the damage done while moving occurs each second.';
  expect(section(c.source.wikitext,'Notes').split(/\r?\n/).filter((line:string)=>line===raw)).toHaveLength(1);
  entry.scopeEvidence={kind:'section-line',section:'Notes',raw};
  expect(compiled(4312,input).effects.find((effect:any)=>effect.id===row.effect)).toMatchObject({scope:'per-second'});
  expect(compiled(4312).effects.find((effect:any)=>effect.id==='growth:0:var2')).toMatchObject({metric:'degeneration',scope:'per-second'});
  entry.scopeEvidence.raw+=' invented';expect(()=>compiled(4312,input)).toThrow(/Notes|binding review|scope/i);
 });
 it.each(cases.filter(row=>row.id!==4312))('rejects stale numeric scope evidence for page $id effect $effect',row=>{
  const input=proof(row);expect(compiled(row.id,input).effects.find((effect:any)=>effect.id===row.effect).scope).toBe(row.scope);
  for(const kind of ['revision','description','growth','evidence','signature']){
   const changed=structuredClone(input),review=changed.pages.find((entry:any)=>entry.pageid===row.id);
   const entry=row.effect.startsWith('fixed:')?review.fixedScopes.find((entry:any)=>entry.effectId===row.effect):review.conditions.find((entry:any)=>entry.effectId===row.effect);
   if(kind==='revision')review.revid++;
   if(kind==='description')review.descriptionHash='0'.repeat(64);
   if(kind==='growth'){
    if(review.growthSignature.length){const first=review.growthSignature[0];first.values[Object.keys(first.values)[0]]++;}
    else review.growthSignature.push({id:'invented'});
   }
   if(kind==='evidence')entry.scopeEvidence.expected+=' invented';
   if(kind==='signature'){
    if(row.effect.startsWith('fixed:'))entry.expected.condition+=' invented';
    else entry.sentences[0].expected+=' invented';
   }
   expect(()=>compiled(row.id,changed),kind).toThrow(/binding review|source sentence|signature|description|scope/i);
  }
 });
 it('keeps both language packs fresh for the complete raw bytes and English baseline',()=>{
  const sourceHash=hash(fs.readFileSync('public/data/skills.json')),englishHash=hash(JSON.stringify(packs.en.fields));
  const baselineHash=hash(JSON.stringify(read('data/i18n/baseline/skills.json')));
  for(const locale of ['zh-TW','en'] as const)expect(packs[locale]).toMatchObject({version:1,dataset:'skills',locale,sourceHash,englishHash,baselineHash});
 });
});
describe.each(['zh-TW','en'] as const)('non-duration search after real %s projection and cloning',locale=>{
 it.each(cases)('isolates all scopes on page $id effect $effect with complete identity sets',row=>{
  const data=projected(row.id,locale);
  for(const scope of scopes){const expected=expectedIds(row,scope);expect(query(data,row,scope),scope).toEqual(expected);expect(expected.includes(row.effect)).toBe(scope===row.scope);}
 });
 it('keeps both equal-valued Succor regeneration effects separate from spell energy loss',()=>{
  const row={id:2783,metric:'regeneration',unit:'pips',value:1},data=projected(2783,locale);
  expect(query(data,row,'per-second')).toEqual(['fixed:0','fixed:1']);
  for(const scope of scopes.filter(scope=>scope!=='per-second'))expect(query(data,row,scope)).toEqual([]);
 });
});
