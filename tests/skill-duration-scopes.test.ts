/**
 * [INPUT]: 固定修訂、數值原位、顯式來源審查與繁英真實投影。
 * [OUTPUT]: 驗證16項期限頻率、6項逐秒病症與失效證據拒絕。
 * [POS]: 持續時間邊界回歸；隔離期限、增量與逐次施加的病症秒數。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import fs from 'node:fs';
import {describe,expect,it} from 'vitest';
import {createHash} from 'node:crypto';
import {templates} from '../scripts/wiki/lib/wikitext.mjs';
import {compileGrowth} from '../scripts/wiki/lib/skill-library-facts.mjs';
import {compileEffects} from '../scripts/wiki/lib/skill-effects.mjs';
import {effectDescriptionSource,effectGrowthSignature} from '../scripts/wiki/lib/skill-effect-bindings.mjs';
import {searchSkills} from '../src/features/skills/query';
import {projectContent} from '../src/i18n/content';
const read=(p:string)=>JSON.parse(fs.readFileSync(p,'utf8'));
const page=(id:number)=>read(`data/wiki/pages/${id}.json`),index=read('data/wiki/index.json');
const definitions=Object.fromEntries(read('data/wiki/skill-library-discovery.json').progressionTemplates.map((title:string)=>[title.replace(/^Template:/,'').toLowerCase(),page(index.pages[index.aliases[title]||title].pageid).wikitext]));
const reviews=read('data/wiki/inputs/skill-effect-bindings.json'),raw=read('public/data/skills.json');
const row=(id:string,label:string,low:number,high:number)=>({id,label,axis:'Fire Magic',axisKind:'attribute',values:{0:low,12:high,15:high},anchors:{0:low,15:high},template:'Skill progression'});
function synthetic(description:string,growth:any[]=[]){
 const source={pageid:999,revid:1,title:'Duration source fixture',wikitext:''},fields={description};
 return {source,fields,growth,compile:(input?:any)=>compileEffects(source,fields,growth,{},input)};
}
function fixed(id:number,input=reviews){const source=page(id),fields=templates(source.wikitext,'Skill infobox')[0].fields;return compileEffects(source,fields,compileGrowth(source,definitions),{},input);}
describe('numeric cast windows',()=>{
 it.each(['For 5 seconds, gain 2 Health each second.','For the next 5 seconds, whenever you cast a spell, gain 2 Energy.','For 5 seconds, each attack deals 10 damage.'])('keeps only the leading fixed window single: %s',description=>{
  const effects=synthetic(description).compile().effects;
  expect(effects.find((e:any)=>e.metric==='duration')).toMatchObject({scope:'single',values:{fixed:5}});
  expect(effects.filter((e:any)=>e.metric!=='duration').some((e:any)=>e.scope!=='single')).toBe(true);
 });
 it.each(['For {{gr|3|20}} seconds, gain 2 Health each second.','For the next {{gr|3|20}} seconds, each attack deals 10 damage.'])('keeps a uniquely mapped growth window single: %s',description=>{
  expect(synthetic(description,[row('growth:0:var1','Duration',3,20)]).compile().effects[0]).toMatchObject({scope:'single',metric:'duration'});
 });
 it('keeps a later triggered duration separate from the leading fixed window',()=>{
  const effects=synthetic('For 5 seconds, whenever you cast a spell, you suffer Bleeding for 10 seconds.').compile().effects;
  expect(effects.map((e:any)=>[e.values.fixed,e.scope])).toEqual([[5,'single'],[10,'per-trigger']]);
 });
 it('keeps the triggered growth duration separate from the window in the same sentence',()=>{
  const effects=synthetic('For {{gr|3|20}} seconds, whenever you cast a spell, foes Burn for {{gr|1|4}} seconds.',[row('growth:0:var1','Duration',3,20),row('growth:0:var2','Burning duration',1,4)]).compile().effects;
  expect(effects.slice(0,2).map((e:any)=>e.scope)).toEqual(['single','per-trigger']);
 });
 it.each(['Whenever you attack, foes are Blinded for 5 seconds.','When triggered, every second for 5 seconds, foes take 10 damage.'])('retains a nonleading triggered duration: %s',description=>{
  expect(synthetic(description).compile().effects.find((e:any)=>e.metric==='duration').scope).not.toBe('single');
 });
 it('does not treat every reference as a window when one growth curve also serves triggered seconds',()=>{
  const description='For {{gr|3|20}} seconds, whenever you attack, foes Burn for {{gr|3|20}} seconds.';
  expect(synthetic(description,[row('growth:0:var1','Duration',3,20)]).compile().effects[0].scope).toBe('per-hit');
 });
 it('keeps an explicit reviewed decision ahead of the default window rule',()=>{
  const fixture=synthetic('For {{gr|3|20}} seconds, whenever you attack, foes take 10 damage.',[row('growth:0:var1','Duration',3,20)]);
  const sentence={occurrence:0,expected:'For 3…17…20 seconds, whenever you attack, foes take 10 damage'};
  const input={version:1,pages:[{pageid:999,revid:1,descriptionHash:createHash('sha256').update(fixture.fields.description).digest('hex'),growthSignature:effectGrowthSignature(fixture.source,fixture.growth),ranges:[],conditions:[{effectId:'growth:0:var1',status:'reviewed',sentences:[sentence],scope:'per-trigger',scopeEvidence:{kind:'description-sentence',...sentence},reason:'測試顯式來源決策的優先順序。'}]}]};
  expect(fixture.compile(input).effects[0].scope).toBe('per-trigger');
 });
});

// ---- 期限與頻率：固定來源，不以發行證據作執行期輸入 ----
type DurationCase={id:number;revid:number;effect:string;scope:'single'|'per-trigger';value:number;sentence:number};
const durationCases:DurationCase[]=[
 {id:14892,revid:2733098,effect:'fixed:1',scope:'single',value:10,sentence:1},
 {id:1228,revid:2695722,effect:'growth:0:var1',scope:'single',value:10,sentence:2},
 {id:4316,revid:2738602,effect:'fixed:1',scope:'single',value:10,sentence:2},
 {id:41105,revid:2658272,effect:'fixed:2',scope:'single',value:10,sentence:2},
 {id:6571,revid:2711215,effect:'fixed:2',scope:'single',value:5,sentence:1},
 {id:14073,revid:2683897,effect:'fixed:1',scope:'single',value:5,sentence:2},
 {id:41149,revid:2740810,effect:'fixed:2',scope:'single',value:10,sentence:2},
 {id:6572,revid:2683468,effect:'fixed:2',scope:'single',value:3,sentence:1},
 {id:14131,revid:2733038,effect:'fixed:2',scope:'single',value:5,sentence:2},
 {id:1492,revid:2731200,effect:'growth:0:var1',scope:'single',value:9,sentence:1},
 {id:16250,revid:2686608,effect:'fixed:2',scope:'single',value:3,sentence:2},
 {id:4571,revid:2684961,effect:'fixed:2',scope:'single',value:2,sentence:1},
 {id:15414,revid:2739055,effect:'growth:0:var2',scope:'per-trigger',value:17,sentence:1},
 {id:16016,revid:2683698,effect:'fixed:2',scope:'single',value:10,sentence:2},
 {id:1668,revid:2731694,effect:'fixed:1',scope:'single',value:10,sentence:1},
 {id:1742,revid:2738924,effect:'fixed:3',scope:'single',value:3,sentence:1},
];
const repeatedConditions=[
 {id:6571,effect:'growth:0:var1',value:7},
 {id:14073,effect:'fixed:2',value:10},
 {id:6572,effect:'growth:0:var2',value:3},
 {id:4298,effect:'growth:0:var2',value:3},
 {id:321740,effect:'growth:0:var2',value:2},
 {id:4571,effect:'growth:0:var2',value:21},
];
const siblings=[
 [14892,'growth:0:var1','regeneration','per-second',6],
 [1228,'fixed:1','regeneration','per-second',3],
 [4316,'growth:0:var1','degeneration','per-second',7],
 [41105,'growth:0:var2','degeneration','per-second',5],
 [6571,'growth:0:var2','damage','per-second',22],
 [14073,'growth:0:var1','damage','per-second',34],
 [41149,'growth:0:var1','energy-loss','single',8],
 [41149,'fixed:1','degeneration','per-second',-1],
 [6572,'growth:0:var1','damage','per-second',17],
 [14131,'growth:0:var1','damage','single',50],
 [14131,'growth:0:var2','regeneration','per-second',3],
 [1492,'fixed:1','degeneration','per-second',-2],
 [16250,'growth:0:var1','damage','single',58],
 [16250,'growth:0:var2','damage','per-second',21],
 [4571,'growth:0:var1','damage','per-second',34],
 [15414,'growth:0:var1','duration','single',26],
 [15414,'fixed:2','degeneration','per-second',-4],
 [16016,'growth:0:var1','damage','single',54],
 [16016,'growth:0:var2','degeneration','per-second',4],
 [1668,'growth:0:var1','other','per-trigger',13],
 [1742,'growth:1:var1','duration','single',41],
 [1742,'fixed:2','duration','single',5],
 [1742,'fixed:4','duration','per-trigger',10],
 [321740,'growth:0:var1','other','per-second',2],
 [4298,'growth:0:var1','damage','per-second',42],
] as const;
const packs={en:read('public/data/i18n/en/skills.json'),'zh-TW':read('public/data/i18n/zh-TW/skills.json')};
function projected(id:number,locale:'zh-TW'|'en'){
 const skill=raw.skills.find((s:any)=>s.variants.some((v:any)=>v.reference.pageid===id));
 const original=skill.variants.find((v:any)=>v.reference.pageid===id),variant={...original,...fixed(id)};
 return structuredClone(projectContent({original:{...raw,skills:[{...skill,variants:[variant]}]},packs},locale));
}
function queried(data:any,id:number,scope:string,value:number){
 const variant=`skill-version:gww:${id}`;
 return searchSkills(data,`id:"${variant}" effect:(metric:duration unit:seconds scope:${scope} value=${value})`,{levels:{attribute:12,titles:{'sunspear-rank':10}}})
  .flatMap(match=>(match.effects[variant]||[]).map(effect=>effect.id));
}
function scopedProof(row:DurationCase){
 const input=structuredClone(reviews),source=page(row.id),fields=templates(source.wikitext,'Skill infobox')[0].fields,growth=compileGrowth(source,definitions);
 let review=input.pages.find((entry:any)=>entry.pageid===row.id);
 if(!review){review={pageid:row.id,revid:source.revid,descriptionHash:createHash('sha256').update(fields.description).digest('hex'),growthSignature:effectGrowthSignature(source,growth),ranges:[],conditions:[]};input.pages.push(review);}
 const sentence=effectDescriptionSource(fields.description).sentences[row.sentence],evidence={kind:'description-sentence',occurrence:sentence.occurrence,expected:sentence.text};
 if(row.effect.startsWith('fixed:')){
  const {scope,reference,...expected}=fixed(row.id).effects.find((effect:any)=>effect.id===row.effect);
  review.fixedScopes=(review.fixedScopes||[]).filter((entry:any)=>entry.effectId!==row.effect);
  review.fixedScopes.push({effectId:row.effect,expected,status:'reviewed',scope:row.scope,scopeEvidence:evidence,reason:'固定數值原位證明期限與後續頻率各自獨立。'});
 }else{
  review.conditions=review.conditions.filter((entry:any)=>entry.effectId!==row.effect);
  review.conditions.push({effectId:row.effect,status:'reviewed',scope:row.scope,sentences:[{occurrence:sentence.occurrence,expected:sentence.text}],scopeEvidence:evidence,reason:'完整來源句證明此成長秒數的獨立角色。'});
 }
 return input;
}
describe('duration roles independent of regeneration and pulse rates',()=>{
 it.each(durationCases)('compiles page $id effect $effect from its fixed revision',row=>{
  expect(page(row.id).revid).toBe(row.revid);
  const effect=fixed(row.id).effects.find((effect:any)=>effect.id===row.effect);
  expect(effect).toMatchObject({metric:'duration',unit:'seconds',scope:row.scope});
  expect(effect.values[effect.axisKind==='fixed'?'fixed':'12']).toBe(row.value);
 });
 it.each(repeatedConditions)('retains page $id repeated condition $effect',row=>{
  const effect=fixed(row.id).effects.find((effect:any)=>effect.id===row.effect);
  expect(effect).toMatchObject({metric:'duration',unit:'seconds',scope:'per-second'});
  expect(effect.values[effect.axisKind==='fixed'?'fixed':'12']).toBe(row.value);
 });
 it.each(siblings)('retains page %i sibling %s', (id,effectId,metric,scope,value)=>{
  const effect=fixed(id).effects.find((effect:any)=>effect.id===effectId);
  expect(effect).toMatchObject({metric,scope});
  expect(effect.values[effect.axisKind==='fixed'?'fixed':effect.axisKind==='title'?'10':'12']).toBe(value);
 });
 it('keeps Soul Ignition burning out of the equal-valued overcast range',()=>{
  const content=fixed(321740),review=reviews.pages.find((entry:any)=>entry.pageid===321740);
  expect(content.descriptionParts.filter((part:any)=>part.effectId==='growth:0:var2')).toEqual([]);
  expect(content.descriptionParts.filter((part:any)=>part.effectId==='growth:0:var1')).toHaveLength(1);
  expect(review.conditions.find((entry:any)=>entry.effectId==='growth:0:var2')).toMatchObject({scope:'per-second',scopeEvidence:{kind:'section-line',section:'Notes',raw:'* The Burning duration is applied every second and matches the amount of Overcast removed.'}});
 });
 it.each(durationCases)('rejects stale page $id scope proof for $effect',row=>{
  const input=scopedProof(row);
  expect(fixed(row.id,input).effects.find((effect:any)=>effect.id===row.effect).scope).toBe(row.scope);
  for(const kind of ['revision','description','growth','sentence','signature']){
   const changed=structuredClone(input),review=changed.pages.find((entry:any)=>entry.pageid===row.id);
   const entry=row.effect.startsWith('fixed:')?review.fixedScopes.find((entry:any)=>entry.effectId===row.effect):review.conditions.find((entry:any)=>entry.effectId===row.effect);
   if(kind==='revision')review.revid++;
   if(kind==='description')review.descriptionHash='0'.repeat(64);
   if(kind==='growth')review.growthSignature[0].values['0']++;
   if(kind==='sentence')entry.scopeEvidence.expected+=' invented';
   if(kind==='signature'){
    if(row.effect.startsWith('fixed:'))entry.expected.condition+=' invented';
    else entry.sentences[0].expected+=' invented';
   }
   expect(()=>fixed(row.id,changed),kind).toThrow(/binding review|source sentence|signature|description|scope/i);
  }
 });
});
describe.each(['zh-TW','en'] as const)('duration search after real %s projection and cloning',locale=>{
 it.each(durationCases)('isolates page $id effect $effect from every wrong scope',row=>{
  const data=projected(row.id,locale);
  expect(queried(data,row.id,row.scope,row.value)).toEqual([row.effect]);
  for(const scope of ['single','per-second','per-hit','per-trigger'].filter(scope=>scope!==row.scope)){
   const expected=row.id===6572&&scope==='per-second'?['growth:0:var2']:[];
   expect(queried(data,row.id,scope,row.value),scope).toEqual(expected);
  }
 });
 it.each(repeatedConditions)('retains page $id condition $effect in per-second searches',row=>{
  const data=projected(row.id,locale);
  expect(queried(data,row.id,'per-second',row.value)).toEqual([row.effect]);
  const single=row.id===6572?['fixed:2']:row.id===4571?[]:[];
  expect(queried(data,row.id,'single',row.value)).toEqual(single);
  for(const scope of ['per-hit','per-trigger'])expect(queried(data,row.id,scope,row.value)).toEqual([]);
 });
});
describe('real fixed source windows and sibling triggers',()=>{
 const cases=[[14943,'growth:0:var1',9],[1541,'growth:0:var1',9],[14644,'fixed:0',20],[2216,'growth:0:var1',74],[1742,'fixed:2',5],[51874,'growth:0:var1',17]] as const;
 it.each(cases)('compiles page %i window %s independently', (id,effectId,value)=>{
  const effect=fixed(id).effects.find((e:any)=>e.id===effectId);
  expect(effect).toMatchObject({metric:'duration',unit:'seconds',scope:'single'});expect(effect.values[effect.axisKind==='fixed'?'fixed':'12']).toBe(value);
 });
 it.each(cases)('queries page %i window %s at its whole duration',(id,effectId,value)=>{
  const skill=raw.skills.find((s:any)=>s.variants.some((v:any)=>v.reference.pageid===id)),original=skill.variants.find((v:any)=>v.reference.pageid===id);
  const variant={...original,...fixed(id)},data={...raw,skills:[{...skill,variants:[variant]}]};
  const query=(scope:string)=>`effect:(metric:duration unit:seconds scope:${scope} value=${value})`;
  const options={levels:{attribute:12,titles:{}}};
  expect(searchSkills(data,query('single'),options)[0]?.effects[variant.id].map(e=>e.id)).toContain(effectId);
  for(const scope of ['per-hit','per-second','per-trigger'])expect(searchSkills(data,query(scope),options).flatMap(m=>m.effects[variant.id].map(e=>e.id))).not.toContain(effectId);
 });
 it.each([[14943,'growth:0:var2','per-second'],[2216,'growth:0:var2','per-trigger'],[51874,'growth:0:var2','per-trigger'],[1742,'fixed:4','per-trigger']] as const)('retains page %i sibling %s frequency',(id,effectId,scope)=>{
  expect(fixed(id).effects.find((e:any)=>e.id===effectId).scope).toBe(scope);
 });
});
