/**
 * [INPUT]: 依赖技能说明、Notes 原始行、完整成长与角色审查。
 * [OUTPUT]: 提供統一定位、實際數值候選、完整條件與獨立常量頻率證據門禁。
 * [POS]: 纯来源关联层；成长绑定描述句或 Notes；常量另核完整签名与所属句。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import {createHash} from 'node:crypto';
import {plainText,templates,section} from './wikitext.mjs';

const hash=text=>createHash('sha256').update(text).digest('hex');
const canonical=value=>JSON.stringify(value,(_,item)=>item&&typeof item==='object'&&!Array.isArray(item)?Object.fromEntries(Object.keys(item).sort().map(key=>[key,item[key]])):item);
const fail=(page,message)=>{throw Error(`Skill effect binding review / ${page.title||page.pageid}: ${message}`);};

export function effectDescriptionSource(description=''){
 let source=description.replace(/<!--[\s\S]*?-->/g,'');
 for(let n=0;n<4;n++){
  let cursor=0,changed=false,next='';
  for(const item of templates(source)){
   const start=source.indexOf(item.raw,cursor),end=start+item.raw.length;
   if(start<0)throw Error('Skill description template position is missing');
   next+=source.slice(cursor,start);
   if(/^(gray|grey|sic)$/i.test(item.name)){next+=item.name.toLowerCase()==='sic'?'':item.fields[1]||'';changed=true;}
   else next+=item.raw;
   cursor=end;
  }
  if(!changed)break;
  source=next+source.slice(cursor);
 }
 source=source.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g,'$2');
 const sentences=[];let cursor=0;
 for(const match of source.matchAll(/(?<!\bvs)\.(?:\s|$)|\n/gi)){
  const end=match.index,text=plainText(source.slice(cursor,end)).trim();
  if(text)sentences.push({occurrence:sentences.length,start:cursor,end,text});
  cursor=end+match[0].length;
 }
 const text=plainText(source.slice(cursor)).trim();
 if(text)sentences.push({occurrence:sentences.length,start:cursor,end:source.length,text});
 const positions=[];cursor=0;
 // 全部顶层模板先推进游标，禁止在 Wrapper 中借用嵌套同值范围。
 for(const item of templates(source)){
  const start=source.indexOf(item.raw,cursor),end=start+item.raw.length;
  if(start<0)throw Error('Skill description range position is missing');
  cursor=end;if(!/^(gr|gr2)$/i.test(item.name))continue;
  const sentence=sentences.find(s=>start>=s.start&&start<=s.end);
  positions.push({occurrence:positions.length,item,start,end,context:sentence?.text||'',sentenceOccurrence:sentence?.occurrence});
 }
 return {source,positions,sentences};
}

export function effectGrowthSignature(page,growth){
 const progression=templates(page.wikitext.replace(/<!--[\s\S]*?-->/g,'')).filter(t=>/^skill progression/i.test(t.name));
 return growth.map(row=>({...row,factor:row.id.startsWith('growth:')?progression[Number(row.id.split(':')[1])]?.fields[`${row.id.split(':')[2]} factor`]??null:null}));
}

export function rangeGrowthCandidates(item,growth){
 const first=Number(item.fields[1]),last=Number(item.fields[2]),negative=item.fields[3]?.trim()==='-';
 const equals=(value,anchor)=>value===anchor||(negative&&value===-Math.abs(anchor));
 return growth.filter(row=>{
  const ranks=Object.keys(row.anchors).map(Number).filter(Number.isFinite).sort((a,b)=>a-b);
  const valueRanks=Object.keys(row.values).map(Number),firstRank=row.values[0]===undefined?Math.min(...valueRanks):0;
  // 显式表的 0/15 是展示别名；缺少该等级时使用实际末列。
  const endpoint=rank=>row.values[rank]??(row.template==='Explicit progression table'?row.values[Math.max(...valueRanks)]:undefined);
  return equals(row.values[firstRank],first)&&ranks.some(rank=>rank>0&&equals(endpoint(rank),last));
 });
}

export function reviewedEffectBindings(page,fields,growth,reviews,description=effectDescriptionSource(fields.description)){
 if(new Set(growth.map(row=>row.id)).size!==growth.length)fail(page,'duplicate growth effect identity');
 if(reviews!==undefined&&(reviews.version!==1||!Array.isArray(reviews.pages)))fail(page,'unsupported review format');
 const entries=reviews?.pages.filter(entry=>entry.pageid===page.pageid)||[];
 if(entries.length>1)fail(page,'duplicate page review');
 const review=entries[0],ranges=new Map(),conditions=new Map();
 if(!review)return {ranges,conditions,fixedScopes:[]};
 if(review.revid!==page.revid)fail(page,'stale page revision');
 if(review.descriptionHash!==hash(fields.description||''))fail(page,'stale description hash');
 if(canonical(review.growthSignature)!==canonical(effectGrowthSignature(page,growth)))fail(page,'stale growth signature');
 if(!Array.isArray(review.ranges)||!Array.isArray(review.conditions))fail(page,'missing ranges or conditions');
 if(review.fixedScopes!==undefined&&!Array.isArray(review.fixedScopes))fail(page,'invalid fixed scope review list');
 for(const entry of review.ranges){
  const position=description.positions[entry.occurrence];
  if(!Number.isInteger(entry.occurrence)||ranges.has(entry.occurrence)||position?.item.raw!==entry.raw||!entry.reason?.trim())fail(page,'invalid range occurrence, raw source, or reason');
  if(entry.status==='unresolved'){
   if(entry.effectId!==null)fail(page,'unresolved range must not assign an effect');
  }else if(entry.status!=='reviewed'||!rangeGrowthCandidates(position.item,growth).some(row=>row.id===entry.effectId))fail(page,'range role has no matching actual growth values');
  ranges.set(entry.occurrence,entry);
 }
 for(const entry of review.conditions){
  if(!growth.some(row=>row.id===entry.effectId)||conditions.has(entry.effectId)||!entry.reason?.trim()||!Array.isArray(entry.sentences))fail(page,'invalid condition effect or reason');
  if(!['reviewed','unresolved'].includes(entry.status))fail(page,'invalid condition review status');
  if(entry.metric!==undefined&&entry.metric!=='armor')fail(page,'unsupported reviewed metric');
  if(entry.metric==='armor'&&!/armor/i.test(growth.find(row=>row.id===entry.effectId).label))fail(page,'reviewed armor role lacks armor label');
  if(entry.status==='unresolved'){
   if(entry.sentences.length)fail(page,'unresolved condition must not select source sentences');
  }else if(!entry.sentences.length)fail(page,'condition requires source sentences');
  let previous=-1;
  for(const sentence of entry.sentences){
   if(!Number.isInteger(sentence.occurrence)||sentence.occurrence<=previous||description.sentences[sentence.occurrence]?.text!==sentence.expected)fail(page,'stale or unordered condition source sentence');
   previous=sentence.occurrence;
  }
  if(entry.scope!==undefined||entry.scopeEvidence!==undefined){
   if(entry.status!=='reviewed'||!['single','per-second','per-hit','per-trigger'].includes(entry.scope)||!entry.scopeEvidence)fail(page,'invalid scope or missing scope evidence');
   const evidence=entry.scopeEvidence;
   if(evidence.kind==='description-sentence'){
    if(!entry.sentences.some(sentence=>sentence.occurrence===evidence.occurrence&&sentence.expected===evidence.expected))fail(page,'scope evidence is not a reviewed condition sentence');
   }else if(evidence.kind==='section-line'){
    const source=page.wikitext.replace(/<!--[\s\S]*?-->/g,''),matches=text=>text.split(/\r?\n/).filter(line=>line===evidence.raw).length;
    if(evidence.section!=='Notes'||typeof evidence.raw!=='string'||!evidence.raw.trim()||matches(source)!==1||matches(section(source,'Notes'))!==1)fail(page,'stale or nonunique Notes scope evidence');
   }else fail(page,'unsupported scope evidence kind');
  }
  conditions.set(entry.effectId,entry);
 }
 for(const [occurrence,entry]of ranges){
  const condition=conditions.get(entry.effectId);
  if(entry.status==='reviewed'&&condition&&!condition.sentences.some(sentence=>sentence.occurrence===description.positions[occurrence].sentenceOccurrence))fail(page,'condition omits a reviewed source branch');
 }
 return {ranges,conditions,fixedScopes:review.fixedScopes||[]};
}

export function applyReviewedFixedScopes(page,description,effects,origins,entries){
 const seen=new Set();
 for(const entry of entries){
  const effect=effects.find(effect=>effect.id===entry.effectId&&effect.axisKind==='fixed');
  if(!effect||!/^fixed:\d+$/.test(entry.effectId)||seen.has(entry.effectId))fail(page,'unknown or duplicate fixed scope effect');
  seen.add(entry.effectId);
  const {scope,reference,...signature}=effect;
  if(canonical(signature)!==canonical(entry.expected))fail(page,'stale fixed scope effect signature');
  if(entry.status!=='reviewed'||!entry.reason?.trim()||!['single','per-second','per-hit','per-trigger'].includes(entry.scope))fail(page,'invalid fixed scope decision');
  const evidence=entry.scopeEvidence,sentence=description.sentences[evidence?.occurrence];
  if(evidence?.kind!=='description-sentence'||!Number.isInteger(evidence.occurrence)||!sentence||sentence.text!==evidence.expected||origins.get(effect.id)!==evidence.occurrence)fail(page,'fixed scope evidence is not the numeric source sentence');
  if(sentence.text!==effect.condition)fail(page,'fixed scope source condition changed');
  effect.scope=entry.scope;
 }
}
