/**
 * [INPUT]: 固定九頁技能快照、逐頁來源綁定與真實技能查詢。
 * [OUTPUT]: 驗證單次傷害上限、施法時間窗口與持續總量的獨立頻率。
 * [POS]: 最大傷害來源回歸；保護逐次判定、完整時間窗口與四項總量對照。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import fs from 'node:fs';
import {describe,expect,it} from 'vitest';
import {templates} from '../scripts/wiki/lib/wikitext.mjs';
import {compileGrowth} from '../scripts/wiki/lib/skill-library-facts.mjs';
import {compileEffects} from '../scripts/wiki/lib/skill-effects.mjs';
import {searchSkills} from '../src/features/skills/query';

const read=(path:string)=>JSON.parse(fs.readFileSync(path,'utf8'));
const snapshot=(id:number)=>read(`data/wiki/pages/${id}.json`);
const index=read('data/wiki/index.json');
const definitions=Object.fromEntries(read('data/wiki/skill-library-discovery.json').progressionTemplates.map((title:string)=>[title.replace(/^Template:/,'').toLowerCase(),snapshot(index.pages[index.aliases[title]||title].pageid).wikitext]));
const reviews=read('data/wiki/inputs/skill-effect-bindings.json');
const catalog=read('public/data/skills.json');
const cases=[
 {id:51838,effect:'growth:0:var2',scope:'per-hit',value:83,condition:"For 3…20…24 seconds, target foe's attacks do +10 damage, but there is a 50% chance that the damage from each attack will be done to that foe instead. (Maximum 15…83…100 damage.)"},
 {id:253918,effect:'growth:0:var2',scope:'per-hit',value:51,condition:"For 3…10…12 seconds, target foe's attacks do +10 damage, but there is a 50% chance that the damage from each attack will be done to that foe instead. (Maximum 15…51…60 damage.)"},
 {id:13729,effect:'growth:0:var3',scope:'per-hit',value:41,condition:'For 10…26…30 seconds, the next 1…8…10 times target other ally takes attack damage, this spell deals 66% of the damage back to the source (maximum of 5…41…50 damage)'},
 {id:1589,effect:'growth:0:var1',scope:'per-hit',value:17,condition:'While you maintain this enchantment, whenever target ally takes attack damage, this spell deals 33% of the damage back to the source (maximum 5…17…20 damage)'},
 {id:4422,effect:'growth:0:var2',scope:'single',value:21,condition:'You cannot deal more than 5…21…25 damage with a single skill or attack'},
] as const;
function compile(id:number,input=reviews){
 const page=snapshot(id),fields=templates(page.wikitext,'Skill infobox')[0].fields;
 return compileEffects(page,fields,compileGrowth(page,definitions),{},input);
}

describe('single-event maximum damage',()=>{
 it.each(cases)('keeps page $id cap conditions tied to the actual event',row=>{
  const effect=compile(row.id).effects.find((e:any)=>e.id===row.effect);
  expect(effect).toMatchObject({condition:row.condition,scope:row.scope,metric:'other',unit:'points',conditional:true,values:{12:row.value}});
  expect(effect.condition).not.toContain('requires the full duration');
 });
 it.each(cases)('queries page $id cap using its event scope',row=>{
  const skill=catalog.skills.find((s:any)=>s.variants.some((v:any)=>v.reference.pageid===row.id));
  const original=skill.variants.find((v:any)=>v.reference.pageid===row.id),variant={...original,...compile(row.id)};
  const data={...catalog,skills:[{...skill,variants:[variant]}]},options={levels:{attribute:12,titles:{}}};
  const query=(scope:string)=>`effect:(label:"Maximum damage" metric:other unit:points scope:${scope} value=${row.value})`;
  const matching=searchSkills(data,query(row.scope),options);
  expect(matching).toHaveLength(1);
  expect(matching[0].effects[variant.id].map(e=>e.id)).toEqual([row.effect]);
  expect(searchSkills(data,query(row.scope==='single'?'per-hit':'single'),options)).toHaveLength(0);
 });
 it.each(cases)('rejects stale page $id cap evidence',row=>{
  const input=structuredClone(reviews),review=input.pages.find((p:any)=>p.pageid===row.id);
  expect(review).toBeDefined();
  const condition=review.conditions.find((c:any)=>c.effectId===row.effect);
  condition.sentences.at(-1).expected+=' invented';
  expect(()=>compile(row.id,input)).toThrow(/source sentence|review/i);
 });
});

describe('full-duration maximum damage controls',()=>{
 it.each([16018,4342,207517,1513])('keeps page %i total distinct from per-hit caps',id=>{
  const maximum=compile(id).effects.find((e:any)=>e.label==='Maximum damage');
  expect(maximum).toMatchObject({scope:'single',metric:'other',unit:'points',condition:'Maximum damage in the Wiki table; requires the full duration and applicable trigger conditions.'});
  const original=catalog.skills.flatMap((s:any)=>s.variants).find((v:any)=>v.reference.pageid===id).effects.find((e:any)=>e.id===maximum.id);
  expect(maximum.values).toEqual(original.values);
 });
});

describe('cast duration windows',()=>{
 const windows=[{id:51838,value:20},{id:253918,value:10}];
 it.each(windows)('keeps page $id duration independent from each attack',row=>{
  const effect=compile(row.id).effects.find((e:any)=>e.id==='growth:0:var1');
  expect(effect).toMatchObject({label:'Duration',metric:'duration',unit:'seconds',scope:'single',values:{12:row.value}});
  expect(effect.condition).toEqual(cases.find(c=>c.id===row.id)!.condition.split('. (Maximum')[0]);
  expect(compile(row.id).effects.find((e:any)=>e.id==='growth:0:var2').scope).toBe('per-hit');
 });
 it.each(windows)('queries page $id by its whole cast window',row=>{
  const skill=catalog.skills.find((s:any)=>s.variants.some((v:any)=>v.reference.pageid===row.id));
  const original=skill.variants.find((v:any)=>v.reference.pageid===row.id),variant={...original,...compile(row.id)};
  const data={...catalog,skills:[{...skill,variants:[variant]}]},options={levels:{attribute:12,titles:{}}};
  const query=(scope:string)=>`effect:(label:"Duration" metric:duration unit:seconds scope:${scope} value=${row.value})`;
  expect(searchSkills(data,query('single'),options)[0]?.effects[variant.id].map(e=>e.id)).toEqual(['growth:0:var1']);
  expect(searchSkills(data,query('per-hit'),options)).toHaveLength(0);
 });
});
