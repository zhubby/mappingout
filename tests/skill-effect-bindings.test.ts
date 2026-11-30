/**
 * [INPUT]: 依赖固定技能快照、成长模板与来源关联编译器。
 * [OUTPUT]: 驗證完整常量來源、範圍身份、共享條件、等級修飾與獨立頻率。
 * [POS]: 技能正文与成长行的来源角色回归；不写资料产物。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {afterEach,describe,expect,it} from 'vitest';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {templates} from '../scripts/wiki/lib/wikitext.mjs';
import {compileGrowth} from '../scripts/wiki/lib/skill-library-facts.mjs';
import {compileEffects} from '../scripts/wiki/lib/skill-effects.mjs';
import {effectDescriptionSource,effectGrowthSignature} from '../scripts/wiki/lib/skill-effect-bindings.mjs';
import {searchSkills} from '../src/features/skills/query';
import {EffectValue} from '../src/features/skills/skill-ui';
import {setLocale} from '../src/i18n';

const read=(file:string)=>JSON.parse(fs.readFileSync(file,'utf8'));
const snapshot=(id:number)=>read(`data/wiki/pages/${id}.json`);
const index=read('data/wiki/index.json');
const discovery=read('data/wiki/skill-library-discovery.json');
const reviews=read('data/wiki/inputs/skill-effect-bindings.json');
const definitions=Object.fromEntries(discovery.progressionTemplates.map((title:string)=>[title.replace(/^Template:/,'').toLowerCase(),snapshot(index.pages[index.aliases[title]||title].pageid).wikitext]));
function fixed(id:number){const page=snapshot(id),fields=templates(page.wikitext,'Skill infobox')[0].fields;return {page,fields,growth:compileGrowth(page,definitions)};}
function reviewed(source:ReturnType<typeof fixed>,bindings:[number,string|null][],conditions:any[]=[]){
 const progression=templates(source.page.wikitext).filter((t:any)=>/^skill progression/i.test(t.name));
 const growthSignature=source.growth.map((r:any)=>({...r,factor:progression[Number(r.id.split(':')[1])]?.fields[`${r.id.split(':')[2]} factor`]??null}));
 return {version:1,pages:[{pageid:source.page.pageid,revid:source.page.revid,descriptionHash:createHash('sha256').update(source.fields.description).digest('hex'),growthSignature,ranges:bindings.map(([occurrence,effectId])=>({occurrence,raw:templates(source.fields.description).filter((t:any)=>/^(gr|gr2)$/i.test(t.name))[occurrence].raw,effectId,status:effectId?'reviewed':'unresolved',reason:'固定正文职责与成长表逐项核对。'})),conditions}]};
}
const compile=(source:ReturnType<typeof fixed>,reviews?:any)=>compileEffects(source.page,source.fields,source.growth,{},reviews);
function compiledCatalog(id:number){
 const result=compile(fixed(id),reviews),data=read('public/data/skills.json');
 const skill=data.skills.find((s:any)=>s.variants.some((v:any)=>v.reference.pageid===id)),original=skill.variants.find((v:any)=>v.reference.pageid===id);
 const variant={...original,...result},catalog={...data,skills:[{...skill,variants:[variant]}]};
 const matchingIds=(query:string)=>searchSkills(catalog,query,{levels:{attribute:12,titles:{}}}).flatMap(match=>match.effects[variant.id].map(effect=>effect.id));
 return {variant,matchingIds};
}
describe('created entity level units',()=>{
 afterEach(()=>setLocale('zh-TW'));
 it.each([
  [51860,'growth:0:var1','Level',12,10],
  [207518,'growth:0:var1','Spirit level',12,7],
  [14053,'growth:0:var1','Shambling Horror level',12,14],
  [14053,'growth:0:var2','Jagged Horror level',12,12],
  [4128,'growth:0:var2','Level',12,14],
  [63124,'growth:0:var1','Assassin level',5,20],
  [58308,'growth:0:var1','Ice Imp level',0,14],
  [58310,'growth:0:var1','Mursaat level',5,20],
  [58309,'growth:0:var1','Naga Shaman level',5,20],
  [58311,'growth:0:var1','Ruby Djinn level',5,20],
  [41123,'growth:0:var1','Level',3,10],
  [63118,'growth:0:var1','Level',3,8],
  [14059,'growth:0:var1','Level',0,0],
  [3952,'growth:0:var1','Level',15,25],
  [51865,'growth:0:var1','Spirit level',22,29],
 ] as const)('compiles page %i %s as entity levels and keeps %s value',(id,effectId,label,rank,value)=>{
  const effect=compile(fixed(id),reviews).effects.find((e:any)=>e.id===effectId);
  expect(effect).toMatchObject({label,metric:'other',unit:'levels'});
  expect(effect.values[rank]).toBe(value);
 });
 it.each([[1490,'fixed:0',4],[1005,'fixed:0',250]] as const)('keeps page %i %s separate from created entity levels',(id,effectId,value)=>{
  expect(compile(fixed(id),reviews).effects.find((e:any)=>e.id===effectId)).toMatchObject({unit:'points',values:{fixed:value}});
 });
 it.each(['levels','level','LeVeL','级','級','等级','等級'])('queries canonical entity levels using %s without matching sibling Health loss',(unit)=>{
  const {variant,matchingIds}=compiledCatalog(51860);
  variant.effects.find((e:any)=>e.id==='growth:0:var1').unit='levels';
  expect(matchingIds(`effect:(unit:${unit} value=10)`)).toEqual(['growth:0:var1']);
  expect(matchingIds(`effect:(unit:${unit} value=9)`)).toEqual([]);
 });
 it.each([['zh-TW','級'],['en','lvl']] as const)('renders the canonical level unit in %s',(locale,unit)=>{
  setLocale(locale);
  const effect={...compile(fixed(51860),reviews).effects[0],unit:'levels'};
  expect(renderToStaticMarkup(createElement(EffectValue,{effect,levels:{attribute:12,titles:{}}}))).toBe(`<strong>10</strong> <small>${unit}</small>`);
 });
});
describe('independent effect trigger and duration scopes',()=>{
 const corrected=[
  [4564,'growth:0:var1','energy-gain','points',5,'per-hit','per-second'],
  [4564,'fixed:1','duration','seconds',20,'single','per-second'],
  [1651,'fixed:1','duration','seconds',10,'single','per-second'],
  [4230,'fixed:2','duration','seconds',12,'single','per-second'],
  [15247,'growth:0:var1','duration','seconds',17,'single','per-second'],
  [2939,'fixed:1','duration','seconds',10,'single','per-trigger'],
 ] as const;
 it.each(corrected)('classifies page %i effect %s by its own numeric role',(id,effectId,metric,unit,value,scope)=>{
  const {variant}=compiledCatalog(id),effect=variant.effects.find((e:any)=>e.id===effectId);
  expect(effect).toMatchObject({metric,unit,scope});
  expect(effect.values[effect.axisKind==='fixed'?'fixed':'12']).toBe(value);
 });
 it.each(corrected)('queries only page %i effect %s at its accepted frequency',(id,effectId,metric,unit,value,scope,oldScope)=>{
  const {matchingIds}=compiledCatalog(id);
  expect(matchingIds(`effect:(metric:${metric} unit:${unit} scope:${scope} value=${value})`)).toContain(effectId);
  expect(matchingIds(`effect:(metric:${metric} unit:${unit} scope:${oldScope} value=${value})`)).not.toContain(effectId);
 });
 it.each([
  [4564,'fixed:2','per-second'],[1651,'growth:0:var1','per-second'],
  [4230,'growth:0:var1','per-second'],[4230,'growth:0:var2','per-trigger'],
  [15247,'fixed:1','per-second'],[2939,'growth:0:var1','per-trigger'],
 ] as const)('preserves the separate sibling frequency on page %i effect %s',(id,effectId,scope)=>{
  expect(compiledCatalog(id).variant.effects.find((e:any)=>e.id===effectId).scope).toBe(scope);
 });
});
describe('fixed source context',()=>{
 it('keeps Enraged Lunge bonus growth in the complete fixed-cap condition without creating extra constants',()=>{
  const {page,fields,growth}=fixed(215073);
  expect(page.revid).toBe(2738428);
  const result=compileEffects(page,fields,growth,{},reviews);
  const sentence='Your animal companion attempts an Enraged Lunge that deals +3…19…23 damage (maximum bonus 60) for each recharging Beast Mastery skill';
  expect(result.effects).toHaveLength(2);
  expect(result.effects[1]).toMatchObject({id:'fixed:1',label:sentence,condition:sentence,metric:'other',unit:'points',scope:'single',values:{fixed:60}});
  expect(result.effects[0]).toMatchObject({id:'growth:0:var1',condition:sentence,values:{0:3,12:19,15:23}});
 });
 it('checks fixed duration evidence against the complete source sentence',()=>{
  const source=fixed(1651),input=structuredClone(reviews);
  const review=input.pages.find((p:any)=>p.pageid===1651),entry=review.fixedScopes.find((e:any)=>e.effectId==='fixed:1');
  const sentence='For 10 seconds, you have +0…4…5 Energy regeneration';
  entry.expected.condition=sentence;
  const result=compile(source,input);
  expect(result.effects.find((e:any)=>e.id==='fixed:1')).toMatchObject({condition:sentence,scope:'single',values:{fixed:10}});
 });
});
describe('fixed source effect quantities',()=>{
 it('keeps the number of leveled spirits separate from their level, damage and lifespan',()=>{
  const {variant}=compiledCatalog(3152),effect=(id:string)=>variant.effects.find((e:any)=>e.id===id);
  expect(effect('fixed:2')).toMatchObject({metric:'count',unit:'count',scope:'single',axisKind:'fixed',conditional:false,values:{fixed:3}});
  expect(effect('growth:0:var1')).toMatchObject({metric:'other',unit:'levels',values:{0:1,12:10,15:12}});
  expect(effect('growth:0:var2')).toMatchObject({metric:'damage',unit:'points',values:{0:5,12:17,15:20}});
  expect(effect('fixed:3')).toMatchObject({metric:'duration',unit:'seconds',values:{fixed:60}});
 });
 it.each(['effect:(metric:count unit:count value=3)','效果:(指标:数量 单位:数量 数值=3)','效果:(指標:數量 單位:數量 數值=3)'])('queries the actual created spirit count with %s',(query)=>{
  const {matchingIds}=compiledCatalog(3152);
  expect(matchingIds(query)).toEqual(['fixed:2']);
  expect(matchingIds('effect:(metric:other unit:points value=3)')).toEqual([]);
  expect(matchingIds('effect:(metric:other unit:levels value=10)')).toEqual(['growth:0:var1']);
 });
 it.each(['Create 3 spiritual effects.','Gain 3 Energy while near a spirit.'])('does not infer a spirit count from an unrelated numeric role: %s',(description)=>{
  const source=fixed(3152),result=compileEffects(source.page,{description},[],{},undefined);
  expect(result.effects).toHaveLength(1);
  expect(result.effects[0].metric).not.toBe('count');
  expect(result.effects[0].unit).not.toBe('count');
 });
 it.each([58308,58310,58309,58311])('classifies Asura summon cap on page %i as a fixed entity count',(id)=>{
  const {variant,matchingIds}=compiledCatalog(id),cap=variant.effects.find((e:any)=>e.id==='fixed:2');
  expect(cap).toMatchObject({metric:'count',unit:'count',scope:'single',axisKind:'fixed',values:{fixed:1}});
  expect(matchingIds('effect:(metric:count unit:count value=1)')).toEqual(['fixed:2']);
  expect(matchingIds('effect:(metric:other unit:points value=1)')).not.toContain('fixed:2');
 });
 it.each(['Only 1 Asura Summoning can be active at a time.','Gain 1 Health.','Summon a level 1 creature.'])('does not treat a distinct quantity as an Asura summon cap: %s',(description)=>{
  const source=fixed(58308),result=compileEffects(source.page,{description},[],{},undefined);
  expect(result.effects).toHaveLength(1);
  expect(result.effects[0].metric).not.toBe('count');
  expect(result.effects[0].unit).not.toBe('count');
 });
 it.each([51860,207518])('classifies Agony page %i enemy Health loss as points per second',(id)=>{
  const {variant}=compiledCatalog(id);
  expect(variant.effects.find((e:any)=>e.id==='growth:0:var2')).toMatchObject({metric:'other',unit:'points',scope:'per-second',values:{12:9}});
  expect(variant.effects.find((e:any)=>e.id==='growth:0:var3')).toMatchObject({metric:'other',unit:'points',scope:'per-trigger',values:{12:9}});
 });
 it.each([51860,207518])('queries the actual Health-loss effect on Agony page %i',(id)=>{
  const {matchingIds}=compiledCatalog(id);
  expect(matchingIds('effect:(metric:other unit:points scope:per-second value=9 label:"Health loss to foes per second")')).toEqual(['growth:0:var2']);
  expect(matchingIds('effect:(metric:count unit:count scope:per-second value=9 label:"Health loss to foes per second")')).not.toContain('growth:0:var2');
 });
 it('keeps the PvE Deep Wound duration separate from the window and bonus damage',()=>{
  const {variant}=compiledCatalog(14942);
  expect(variant.effects.find((e:any)=>e.id==='growth:0:var1')).toMatchObject({metric:'duration',unit:'seconds',values:{12:17}});
  expect(variant.effects.find((e:any)=>e.id==='growth:0:var2')).toMatchObject({metric:'bonus-damage',unit:'points',values:{12:41}});
  expect(variant.effects.find((e:any)=>e.id==='growth:0:var3')).toMatchObject({metric:'duration',unit:'seconds',values:{12:17}});
 });
 it('finds the PvE Deep Wound effect even when the same-valued window also matches',()=>{
  const {matchingIds}=compiledCatalog(14942);
  expect(matchingIds('effect:(metric:duration unit:seconds value=17 label:"Deep Wound")')).toEqual(['growth:0:var1','growth:0:var3']);
  expect(matchingIds('effect:(metric:other unit:points value=17 label:"Deep Wound")')).not.toContain('growth:0:var3');
 });
 it('preserves the separate PvP Deep Wound duration and critical-hit trigger',()=>{
  const {variant,matchingIds}=compiledCatalog(207593);
  expect(variant.effects.find((e:any)=>e.id==='growth:0:var2')).toMatchObject({metric:'duration',unit:'seconds',values:{12:17}});
  expect(variant.effects.find((e:any)=>e.id==='growth:0:var2').condition).toContain('criticals');
  expect(variant.effects.some((e:any)=>e.id==='growth:0:var3')).toBe(false);
  expect(matchingIds('effect:(metric:duration unit:seconds value=17 label:"Deep Wound")')).toEqual(['growth:0:var1','growth:0:var2']);
 });
 it('keeps Cleave adjacent-foe quantity distinct from both damage effects',()=>{
  const {variant,matchingIds}=compiledCatalog(4050);
  expect(variant.effects.find((e:any)=>e.id==='growth:0:var1')).toMatchObject({metric:'bonus-damage',unit:'points',values:{12:34}});
  expect(variant.effects.find((e:any)=>e.id==='growth:0:var2')).toMatchObject({metric:'count',unit:'count',values:{12:2}});
  expect(variant.effects.find((e:any)=>e.id==='growth:0:var3')).toMatchObject({metric:'damage',unit:'points',values:{12:34}});
  expect(matchingIds('effect:(metric:count unit:count value=2)')).toEqual(['growth:0:var2']);
 });
});
describe('fixed source role bindings',()=>{
 it.each([[1477,0,'growth:0:var1',12,8],[1634,0,'growth:0:var1',12,4],[41123,3,'growth:0:var4',5,20]] as const)('binds the actual source quantity for page %i',(id,occurrence,effectId,rank,value)=>{
  const source=fixed(id),result=compile(source,reviews);
  const part=result.descriptionParts.filter((p:any)=>p.raw)[occurrence];
  expect(part.effectId).toBe(effectId);
  expect(result.effects.find((e:any)=>e.id===part.effectId).values[rank]).toBe(value);
 });
 it('blocks unreviewed identical numeric candidates instead of choosing the first row',()=>{
  expect(()=>compile(fixed(6697))).toThrow(/review|ambig/i);
 });
 it('keeps both Shatterstone ranges static when identical labels do not prove row identity',()=>{
  const source=fixed(4332),result=compile(source,reviewed(source,[[0,null],[1,null]],source.growth.map((r:any)=>({effectId:r.id,status:'unresolved',sentences:[],reason:'两行 Cold damage 标签相同；来源顺序不证明身份。'}))));
  expect(result.descriptionParts.filter((p:any)=>p.raw).map((p:any)=>p.effectId)).toEqual([undefined,undefined]);
  expect(result.effects.filter((e:any)=>e.id.startsWith('growth:')).every((e:any)=>e.uncertain)).toBe(true);
  expect(result.descriptionTemplate).not.toContain('[[MO:');
 });
});

describe('source review gates',()=>{
 const clone=()=>structuredClone(reviews);
 const entry=(input:any,id=1477)=>input.pages.find((p:any)=>p.pageid===id);
 it.each(['revid','descriptionHash','growthSignature','factor','axisKind','values'])('rejects a stale %s pin',(field)=>{
  const input=clone(),p=entry(input);
  if(field==='revid')p.revid++;
  else if(field==='descriptionHash')p.descriptionHash='wrong';
  else if(field==='growthSignature')p.growthSignature.reverse();
  else if(field==='factor')p.growthSignature[1].factor='10';
  else if(field==='axisKind')p.growthSignature[0].axisKind='title';
  else p.growthSignature[0].values[12]=9;
  expect(()=>compile(fixed(1477),input)).toThrow(/stale/i);
 });
 it('rejects a changed old title curve even when both endpoint values stay equal',()=>{
  const input=clone();entry(input,41123).growthSignature.find((r:any)=>r.id==='growth:1:var3').values[5]=20;
  expect(()=>compile(fixed(41123),input)).toThrow(/growth signature/i);
 });
 it.each(['duplicate range','duplicate condition','range raw','range index','unknown effect','wrong quantity','sentence text','sentence index','sentence order','empty condition','unknown condition status','missing condition status'])('rejects %s evidence',(kind)=>{
  const input=clone(),p=entry(input),condition=p.conditions[0];
  if(kind==='duplicate range')p.ranges.push(p.ranges[0]);
  if(kind==='duplicate condition')p.conditions.push(p.conditions[0]);
  if(kind==='range raw')p.ranges[0].raw='{{gr|2|10}}';
  if(kind==='range index')p.ranges[0].occurrence=100;
  if(kind==='unknown effect')p.ranges[0].effectId='growth:0:missing';
  if(kind==='wrong quantity')p.ranges[0].effectId='growth:0:varf';
  if(kind==='sentence text')condition.sentences[0].expected+=' invented';
  if(kind==='sentence index')condition.sentences[0].occurrence=100;
  if(kind==='sentence order')condition.sentences.push(condition.sentences[0]);
  if(kind==='empty condition')condition.sentences=[];
  if(kind==='unknown condition status')condition.status='revoked';
  if(kind==='missing condition status')delete condition.status;
  expect(()=>compile(fixed(1477),input)).toThrow(/review/i);
 });
 it('requires a reviewed condition for ancillary derived rows with colliding input anchors',()=>{
  const input=clone();entry(input,1477).conditions=[];
  expect(()=>compile(fixed(1477),input)).toThrow(/condition/i);
 });
 it.each(['Soul Ignition','Energy Drain'])('blocks deletion of the non-direct condition for %s',(title)=>{
  const input=clone(),id=index.pages[title].pageid,p=entry(input,id);
  p.conditions=p.conditions.filter((c:any)=>c.effectId!==(title==='Soul Ignition'?'growth:0:var2':'growth:0:varf'));
  expect(()=>compile(fixed(id),input)).toThrow(/condition/i);
 });
 it('requires all distinct source branches for a shared row instead of selecting one sentence',()=>{
  const source=fixed(2023),input=clone();entry(input,2023).conditions[0].sentences.pop();
  expect(()=>compile(source,input)).toThrow(/branch|condition/i);
 });
 it('rejects duplicate growth identities before selecting a reviewed effect',()=>{
  const source=fixed(1477);source.growth.push(source.growth[0]);
  expect(()=>compile(source,reviews)).toThrow(/duplicate|signature/i);
 });
});

describe('shared and non-direct source roles',()=>{
 it.each([51860,207518])('uses the spirit-cost trigger scope for Agony page %i',(id)=>{
  expect(compile(fixed(id),reviews).effects.find((e:any)=>e.id==='growth:0:var3').scope).toBe('per-trigger');
 });
 it('retains Soul Ignition per-second Burning scope from its exact Notes evidence',()=>{
  expect(compile(fixed(321740),reviews).effects.find((e:any)=>e.id==='growth:0:var2').scope).toBe('per-second');
 });
 it('retains both Brutal Strike branches in source order',()=>{
  const result=compile(fixed(2023),reviews),effect=result.effects.find((e:any)=>e.id==='growth:0:var1');
  expect(effect.condition).toBe('Your animal companion attempts a Brutal Strike that deals +5…29…35 damage. If that attack strikes a foe whose Health is below 50%, that foe takes an additional +5…29…35 damage');
  expect(effect.conditional).toBe(true);
  expect(result.descriptionParts.filter((p:any)=>p.raw).map((p:any)=>p.effectId)).toEqual(['growth:0:var1','growth:0:var1']);
 });
 it.each([51865,207694])('retains the complete healing and spirit-cost condition for Rejuvenation page %i',(id)=>{
  const result=compile(fixed(id),reviews),effect=result.effects.find((e:any)=>e.id==='growth:0:var2');
  expect(effect.condition).toBe('This spirit heals all party members within earshot for 3…9…10 Health each second. This spirit loses 3…9…10 Health for each party member healed in this way');
  expect(effect.scope).toBe('per-second');
  expect(effect.conditional).toBe(true);
 });
 it('uses the numeric-free formula sentence as Energy Drain derived context',()=>{
  const result=compile(fixed(index.pages['Energy Drain'].pageid),reviews);
  expect(result.effects.find((e:any)=>e.id==='growth:0:varf').condition).toBe('You gain 3 Energy for each point of Energy lost');
  expect(result.descriptionParts.filter((p:any)=>p.raw).map((p:any)=>p.effectId)).toEqual(['growth:0:var1']);
 });
 it('preserves Soul Ignition Burning as a table-only row with its own nonnumeric source sentence',()=>{
  const source=reviews.pages.find((p:any)=>p.conditions.some((c:any)=>c.reason.includes('Burning duration')));
  const result=compile(fixed(source.pageid),reviews);
  expect(result.descriptionParts.filter((p:any)=>p.raw).map((p:any)=>p.effectId)).toEqual(['growth:0:var1']);
  expect(result.effects.find((e:any)=>e.id==='growth:0:var2').condition).toBe('You and all adjacent foes are afflicted with burning while this enchantment is active');
 });
 it.each(reviews.pages.filter((p:any)=>p.conditions.some((c:any)=>c.metric==='armor')).map((p:any)=>[p.pageid]))('keeps reviewed Ward armor out of damage classification for page %i',(id:number)=>{
  const result=compile(fixed(id),reviews),effect=result.effects.find((e:any)=>e.id==='growth:0:var4');
  expect(effect.metric).toBe('armor');
  expect(effect.label).toBe('+Armor vs elemental damage');
  expect(result.descriptionParts.filter((p:any)=>p.raw)[3].effectId).toBe(effect.id);
  const data=read('public/data/skills.json'),skill=data.skills.find((s:any)=>s.variants.some((v:any)=>v.reference.pageid===id)),original=skill.variants.find((v:any)=>v.reference.pageid===id);
  const catalog={...data,skills:[{...skill,variants:[{...original,...result}]}]},options={levels:{attribute:12,titles:{}}};
  expect(searchSkills(catalog,'effect:(metric:armor label:"+Armor vs elemental damage")',options)).toHaveLength(1);
  expect(searchSkills(catalog,'effect:(metric:bonus-damage label:"+Armor vs elemental damage")',options)).toHaveLength(0);
 });
});

describe('reviewed scope evidence gates',()=>{
 it.each(['invalid scope','missing evidence','invalid kind','wrong section','stale line','duplicate line','moved line','wrong description sentence'])('rejects %s',(kind)=>{
  const input=structuredClone(reviews),id=kind==='wrong description sentence'?51860:321740,source=fixed(id),p=input.pages.find((p:any)=>p.pageid===id),c=p.conditions.find((c:any)=>c.scope);
  if(kind==='invalid scope')c.scope='every-time';
  if(kind==='missing evidence')delete c.scopeEvidence;
  if(kind==='invalid kind')c.scopeEvidence.kind='unverified';
  if(kind==='wrong section')c.scopeEvidence.section='Trivia';
  if(kind==='stale line')c.scopeEvidence.raw+=' invented';
  if(kind==='duplicate line')source.page.wikitext+='\n'+c.scopeEvidence.raw+'\n';
  if(kind==='moved line')source.page.wikitext=source.page.wikitext.replace(c.scopeEvidence.raw,'')+'\n== Extra ==\n'+c.scopeEvidence.raw+'\n';
  if(kind==='wrong description sentence')c.scopeEvidence.occurrence=2;
  expect(()=>compile(source,input)).toThrow(/scope|review/i);
 });
});

describe('fixed numeric scope evidence gates',()=>{
 it.each(['partial signature','extra signature key','wrong value','changed condition','changed conditional','changed unit','changed label','unknown effect','growth effect','duplicate effect','wrong sentence','missing evidence','wrong evidence kind','invalid scope','missing status','empty reason','invalid list'])('rejects %s',(kind)=>{
  const input=structuredClone(reviews),page=input.pages.find((p:any)=>p.pageid===1651),entry=page.fixedScopes[0];
  if(kind==='partial signature')delete entry.expected.values;
  if(kind==='extra signature key')entry.expected.extra='unverified';
  if(kind==='wrong value')entry.expected.values.fixed++;
  if(kind==='changed condition')entry.expected.condition+=' invented';
  if(kind==='changed conditional')entry.expected.conditional=!entry.expected.conditional;
  if(kind==='changed unit')entry.expected.unit='points';
  if(kind==='changed label')entry.expected.label='Energy gain';
  if(kind==='unknown effect')entry.effectId='fixed:99';
  if(kind==='growth effect')entry.effectId='growth:0:var1';
  if(kind==='duplicate effect')page.fixedScopes.push(structuredClone(entry));
  if(kind==='wrong sentence')entry.scopeEvidence={kind:'description-sentence',occurrence:2,expected:effectDescriptionSource(fixed(1651).fields.description).sentences[2].text};
  if(kind==='missing evidence')delete entry.scopeEvidence;
  if(kind==='wrong evidence kind')entry.scopeEvidence.kind='section-line';
  if(kind==='invalid scope')entry.scope='every-time';
  if(kind==='missing status')delete entry.status;
  if(kind==='empty reason')entry.reason='';
  if(kind==='invalid list')page.fixedScopes={};
  expect(()=>compile(fixed(1651),input)).toThrow(/fixed scope|review/i);
 });
 it('rejects a fixed id shifted by a new earlier numeric constant even with refreshed page pins',()=>{
  const source=fixed(1651),input=structuredClone(reviews),page=input.pages.find((p:any)=>p.pageid===1651);
  source.fields.description=source.fields.description.replace('For 10 seconds','For 2 allies, for 10 seconds');
  page.descriptionHash=createHash('sha256').update(source.fields.description).digest('hex');
  expect(()=>compile(source,input)).toThrow(/fixed scope|review/i);
 });
 it('binds repeated identical numeric sentences by their exact occurrence',()=>{
  const source=fixed(1651),input=structuredClone(reviews),page=input.pages.find((p:any)=>p.pageid===1651);
  const sentence=source.fields.description.split('. ')[1];source.fields.description+=` ${sentence}.`;
  page.descriptionHash=createHash('sha256').update(source.fields.description).digest('hex');
  const repeated=effectDescriptionSource(source.fields.description).sentences.at(-1);
  page.fixedScopes[0].scopeEvidence={kind:'description-sentence',occurrence:repeated.occurrence,expected:repeated.text};
  expect(()=>compile(source,input)).toThrow(/fixed scope|review/i);
 });
});

describe('complete fixed role replay',()=>{
 const corrected:[number,number,string][]=[[14942,2,'growth:0:var3'],[207593,1,'growth:0:var2'],[51860,1,'growth:0:var2'],[51860,2,'growth:0:var3'],[207518,1,'growth:0:var2'],[207518,2,'growth:0:var3'],[4050,0,'growth:0:var1'],[14061,0,'growth:0:var1'],[221975,0,'growth:0:var1'],[16178,1,'growth:0:var2'],[1634,0,'growth:0:var1'],[1477,0,'growth:0:var1'],[13124,0,'growth:0:var1'],[4102,1,'growth:0:var2'],[51870,0,'growth:0:var1'],[6697,0,'growth:0:var1'],[7828,1,'growth:0:var2'],[2390,1,'growth:0:var2'],[293537,1,'growth:0:var2'],[13457,0,'growth:0:var1'],[2960,1,'growth:0:var2'],[15246,1,'growth:0:var2'],[4221,1,'growth:0:var2'],[51869,1,'growth:0:var2'],[2028,0,'growth:0:var1'],[2028,1,'growth:0:var2'],[16267,2,'growth:0:var3'],[4337,3,'growth:0:var4'],[4267,1,'growth:0:var2'],[5239,0,'growth:0:var1'],[313296,2,'growth:0:var3'],[253814,1,'growth:0:var2'],[41123,3,'growth:0:var4'],[4234,3,'growth:0:var4'],[293522,3,'growth:0:var4'],[51874,1,'growth:0:var2'],[51854,1,'growth:0:var2']];
 it.each(corrected)('repairs independently identified page %i range %i to %s',(id,occurrence,effectId)=>{
  expect(compile(fixed(id),reviews).descriptionParts.filter((p:any)=>p.raw)[occurrence].effectId).toBe(effectId);
 });
 it.each(reviews.pages.map((p:any)=>[p.pageid]))('replays every reviewed range and complete condition for page %i',(id:number)=>{
  const source=fixed(id),result=compile(source,reviews),review=reviews.pages.find((p:any)=>p.pageid===id);
  for(const range of review.ranges)expect(result.descriptionParts.filter((p:any)=>p.raw)[range.occurrence].effectId??null).toBe(range.effectId);
  for(const condition of review.conditions)expect(result.effects.find((e:any)=>e.id===condition.effectId).condition).toBe([...new Set(condition.sentences.map((s:any)=>s.expected))].join('. '));
  for(const row of source.growth){const effect=result.effects.find((e:any)=>e.id===row.id);expect([effect.id,effect.axis,effect.axisKind,effect.values]).toEqual([row.id,row.axis,row.axisKind,row.values]);}
 });
 it('preserves all 33 minus-prefix occurrences and their existing growth bindings',()=>{
  const data=read('public/data/skills.json');let total=0,bound=0;
  for(const variant of data.skills.flatMap((s:any)=>s.variants)){
   const source=fixed(variant.reference.pageid),positions=effectDescriptionSource(source.fields.description).positions,negative=positions.filter((p:any)=>p.item.fields[3]==='-');
   if(!negative.length)continue;
   const result=compile(source,reviews),parts=result.descriptionParts.filter((p:any)=>p.raw),original=variant.descriptionParts.filter((p:any)=>p.raw);
   for(const p of negative){total++;expect(parts[p.occurrence].raw).toBe(original[p.occurrence].raw);expect(parts[p.occurrence].effectId).toBe(original[p.occurrence].effectId);if(parts[p.occurrence].effectId)bound++;}
  }
  expect([total,bound]).toEqual([33,33]);
 });
});

describe('source occurrence and signed endpoint eligibility',()=>{
 const row={id:'growth:0:var1',label:'Damage',axis:'Fire Magic',axisKind:'attribute',values:{0:5,12:17,15:20},anchors:{0:5,15:20},template:'Skill progression'};
 const synthetic=(description:string,rows:any[]= [row])=>({page:{pageid:999,revid:1,title:'Occurrence fixture',wikitext:''},fields:{description},growth:rows});
 it('uses the same comment-stripped source for repeated range and sentence occurrences',()=>{
  const source=synthetic('Spell. <!-- {{gr|5|20}} --> Deal {{gr|5|20}} damage. Deal {{gr|5|20}} damage.');
  const parsed=effectDescriptionSource(source.fields.description);
  expect(parsed.positions.map((p:any)=>[p.occurrence,p.sentenceOccurrence])).toEqual([[0,1],[1,2]]);
  expect(parsed.sentences.map((s:any)=>s.text)).toEqual(['Spell','Deal 5…17…20 damage','Deal 5…17…20 damage']);
 });
 it('does not borrow a nested identical range from a preceding wrapper',()=>{
  const parsed=effectDescriptionSource('Spell. {{Wrapper|{{gr|5|20}}}} Then deal {{gr|5|20}} damage.');
  expect(parsed.positions).toHaveLength(1);
  expect(parsed.positions[0].start).toBe('Spell. {{Wrapper|{{gr|5|20}}}} Then deal '.length);
 });
 it('expands nested gray text and drops sic before range and condition indexing',()=>{
  const parsed=effectDescriptionSource('Spell. {{gray|{{grey|Deal {{gr|5|20}} [[Damage|damage]].}}}} {{sic|{{gr|5|20}}}}');
  expect(parsed.positions).toHaveLength(1);
  expect(parsed.sentences[1].text).toBe('Deal 5…17…20 damage');
 });
 it('keeps decimal range parameters and vs. targets inside one source sentence',()=>{
  const parsed=effectDescriptionSource('Skill. Lasts {{gr|0.5|2.5}} seconds vs. burning foes. Then ends.');
  expect(parsed.sentences.map((s:any)=>s.text)).toEqual(['Skill','Lasts 0.5…2…2.5 seconds vs. burning foes','Then ends']);
  expect(parsed.positions[0].sentenceOccurrence).toBe(1);
 });
 it.each(['+','-'])('preserves a %s presentation prefix without changing positive growth values',(sign)=>{
  const source=synthetic(`Spell. Deal {{gr|5|20|${sign}}} damage.`),result=compileEffects(source.page,source.fields,source.growth,{});
  expect(result.descriptionParts.find((p:any)=>p.raw)).toMatchObject({effectId:row.id,raw:`${sign}5…17…20`});
  expect(result.effects[0].values).toEqual(row.values);
 });
 it('matches a minus presentation prefix to the actual negative growth curve',()=>{
  const negative={...row,label:'Damage reduction',values:{0:-5,12:-17,15:-20},anchors:{0:-5,15:-20}};
  const source=synthetic('Spell. Deal {{gr|5|20|-}} less damage.',[negative]);
  expect(compileEffects(source.page,source.fields,source.growth,{}).descriptionParts.find((p:any)=>p.raw).effectId).toBe(row.id);
 });
 it('keeps unique Lightbringer Signet roles across the actual rank-three to rank-eight table',()=>{
  const source=fixed(13771),result=compile(source,reviews);
  expect(Object.keys(source.growth[0].values)).toEqual(['3','4','5','6','7','8']);
  expect(source.growth.map((r:any)=>r.values[3])).toEqual([4,22]);
  expect(result.descriptionParts.filter((p:any)=>p.raw).map((p:any)=>p.effectId)).toEqual(['table:0','table:1']);
  expect(result.effects.some((e:any)=>e.uncertain)).toBe(false);
 });
 it('allows one reviewed growth row to serve identical source sentences and deduplicates condition text',()=>{
  const source=synthetic('Spell. Deal {{gr|5|20}} damage. Deal {{gr|5|20}} damage.');
  const input={version:1,pages:[{pageid:999,revid:1,descriptionHash:createHash('sha256').update(source.fields.description).digest('hex'),growthSignature:effectGrowthSignature(source.page,source.growth),ranges:[0,1].map(occurrence=>({occurrence,raw:'{{gr|5|20}}',effectId:row.id,status:'reviewed',reason:'两次同值伤害共享单行。'})),conditions:[{effectId:row.id,status:'reviewed',sentences:[1,2].map(occurrence=>({occurrence,expected:'Deal 5…17…20 damage'})),reason:'保留两次来源位置；显示相同完整句一次。'}]}]};
  expect(compileEffects(source.page,source.fields,source.growth,{},input).effects[0].condition).toBe('Deal 5…17…20 damage');
 });
});
