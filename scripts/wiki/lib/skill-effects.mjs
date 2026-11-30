/**
 * [INPUT]: 依賴固定技能說明、數值原位、逐等級成長表和來源角色審查。
 * [OUTPUT]: 編譯正文關聯、完整常量來源、獨立頻率、實體等級與共存數量。
 * [POS]: 唯一候選預設解析；顯式頻率優先，成長時間的全部引用須屬於同一窗口角色。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import {plainText} from './wikitext.mjs';
import {applyReviewedFixedScopes,effectDescriptionSource,rangeGrowthCandidates,reviewedEffectBindings} from './skill-effect-bindings.mjs';
export const resourceKeys=['energy','adrenaline','activation','recharge','upkeep','sacrifice','overcast'];
export function resourcesOf(fields){
 return Object.fromEntries(resourceKeys.map(key=>{
  const text=plainText(fields[key]??(key==='overcast'?fields.exhaustion:'')??'');
  if(key==='activation'&&!text&&/attack/i.test(fields.type||''))return [key,{text:'Attack speed',value:null,kind:'attack-speed'}];
  if(key==='recharge'&&/^(m|morale|morale boost)$/i.test(text))return [key,{text:'Morale boost',value:null,kind:'morale'}];
  const value=text?Number(text.replace(/%$/,'')):0;
  return [key,{text:text||'0',value:Number.isFinite(value)?value:null,kind:Number.isFinite(value)?'number':'dynamic'}];
 }));
}
const scopeOf=text=>/per second|each second|every second|each second|regeneration|degeneration/i.test(text)?'per-second':/each (?:attack|hit)|whenever.*(?:attack|hit)|on hit/i.test(text)?'per-hit':/whenever|every time|each time|when .*(?:ends|dies|cast|use)/i.test(text)?'per-trigger':'single';
const conditional=text=>/\b(?:if|when|whenever|while|unless|for each|every time|each time|per (?:enchantment|condition|hex|foe))\b/i.test(text);
export function metricOf(label){
 const s=label.toLowerCase().trim();
 if(/duration|seconds|time before/.test(s)||s==='deep wound')return 'duration';
 if(/steal|stolen|life.?steal/.test(s)&&/health|life|damage/.test(s))return 'life-steal';
 if(/\+.*damage|bonus.*damage|additional.*damage/.test(s))return 'bonus-damage';
 if(/damage/.test(s)&&!/reduction|absorb|reduced/.test(s))return 'damage';
 if(/\bheal(?:ing|s|ed)?\b|health (?:gain|restored)/.test(s)&&!/maximum/.test(s))return 'healing';
 if(/energy.*(?:gain|return|steal)|(?:gain|return).*energy/.test(s))return 'energy-gain';
 if(/energy.*(?:loss|lost|drain)|(?:drain|lost).*energy/.test(s))return 'energy-loss';
 if(/degeneration/.test(s))return 'degeneration';
 if(/regeneration/.test(s))return 'regeneration';
 if(/armor|armour/.test(s))return 'armor';
 if(/speed|faster|slower|recharge reduction|activation reduction/.test(s))return 'speed';
 if(/^health loss\b/.test(s))return 'other';
 if(/number|foes|allies|enchantments|conditions|hexes|minions|spirits|attacks|rituals|spells|arrows|targets/.test(s))return 'count';
 return 'other';
}
// 固定成长表的实体等级标签；常量中的等级差与每级经验值不进入此分支。
const entityLevelLabels=new Set(['Level','Spirit level','Shambling Horror level','Jagged Horror level','Assassin level','Ice Imp level','Mursaat level','Naga Shaman level','Ruby Djinn level']);
const unitOf=(metric,label)=>metric==='other'&&entityLevelLabels.has(label)?'levels':/percent|%/.test(label)?'percent':metric==='duration'?'seconds':['regeneration','degeneration'].includes(metric)?'pips':metric==='count'?'count':'points';
const sentenceAt=(text,position)=>{const separator=/(?<!\bvs)\.(?:\s|$)|\n/gi,before=text.slice(0,position).split(separator).at(-1)||'',after=text.slice(position).split(separator)[0];return plainText(before+after).trim();};
// 只以數值原位辨認句首時間；後續觸發或每秒效果不改變此窗口。
const castWindowAt=(source,start,end)=>/^For(?: the next)?$/i.test(plainText(source.slice(0,start).split(/(?<!\bvs)\.(?:\s|$)|\n/gi).at(-1)||''))&&/^seconds?\b/i.test(plainText(source.slice(end)));
function rangeMetric(source,start,end,context){
 const after=plainText(source.slice(end,end+100)),before=plainText(source.slice(Math.max(0,start-80),start));
 if(/^seconds?\b/i.test(after))return 'duration';
 const rate=/^(?:health|energy)\s+(degeneration|regeneration)\b/i.exec(after);
 if(rate)return rate[1].toLowerCase();
 if(/^(?:(?:fire|cold|lightning|earth|holy|dark|chaos|physical|slashing|piercing|blunt|armor.ignoring)\s+)?damage\b/i.test(after))return /additional|extra|\+\s*$/i.test(before)?'bonus-damage':'damage';
 if(/^health\b/i.test(after))return /steal|stolen/i.test(before)?'life-steal':/heal|gain|restore/i.test(before)?'healing':'other';
 return metricOf(context);
}
export function compileEffects(page,fields,growth,reference,reviews){
 const description=effectDescriptionSource(fields.description),{source}=description;
 const positions=description.positions.map(position=>({...position,metric:rangeMetric(source,position.start,position.end,position.context)}));
 const ranges=positions.map(p=>p.item),review=reviewedEffectBindings(page,fields,growth,reviews,description);
 const ambiguity=message=>{throw Error(`Skill effect binding review required / ${page.title||page.pageid}: ${message}`);};
 for(const position of positions){
  const candidates=rangeGrowthCandidates(position.item,growth);
  if(candidates.length>1&&!review.ranges.has(position.occurrence))ambiguity(`ambiguous range ${position.occurrence}`);
 }
 const effects=growth.map(row=>{
  const candidates=positions.filter(({item})=>Number(item.fields[1])===row.anchors[0]&&Object.values(row.anchors).some(v=>v===Number(item.fields[2])));
  const decision=review.conditions.get(row.id);
  const colliding=candidates.some(({item})=>growth.filter(other=>Number(item.fields[1])===other.anchors[0]&&Object.values(other.anchors).some(v=>v===Number(item.fields[2]))).length>1);
  if(!decision&&(colliding||new Set(candidates.map(p=>p.context)).size>1))ambiguity(`ambiguous condition ${row.id}`);
  const context=decision?[...new Set(decision.sentences.map(sentence=>sentence.expected))].join('. '):candidates[0]?.context||'';
  const maximum=/^maximum damage/i.test(row.label),metric=decision?.metric||(maximum?'other':metricOf(row.label));
  const linked=positions.filter(position=>{
   const binding=review.ranges.get(position.occurrence);
   return binding?binding.status==='reviewed'&&binding.effectId===row.id:rangeGrowthCandidates(position.item,growth).some(candidate=>candidate.id===row.id);
  });
  const window=metric==='duration'&&linked.length>0&&linked.every(position=>castWindowAt(source,position.start,position.end));
  return {...row,metric,unit:unitOf(metric,row.label),scope:decision?.scope||(window?'single':scopeOf(`${row.label} ${context}`)),condition:maximum&&!decision?'Maximum damage in the Wiki table; requires the full duration and applicable trigger conditions.':context,conditional:maximum||conditional(context),...(decision?.status==='unresolved'?{uncertain:true}:{}),reference};
 });
 const descriptionParts=[];let cursor=0;
 for(const {item,start,end,metric,occurrence}of positions){
  const prefix=plainText(source.slice(cursor,start));if(prefix)descriptionParts.push({id:`text:${descriptionParts.length}`,text:(cursor?' ':'')+prefix+' '});
  const candidates=rangeGrowthCandidates(item,effects),decision=review.ranges.get(occurrence);
  const effect=decision?effects.find(e=>e.id===decision.effectId):candidates[0];
  if(decision?.status==='unresolved')for(const candidate of candidates)candidate.uncertain=true;
  if(!effect){const conflicting=effects.filter(e=>e.anchors[0]===Number(item.fields[1])||e.metric===metric);if(conflicting.length===1)conflicting[0].uncertain=true;else for(const e of conflicting)if(e.anchors[0]===Number(item.fields[1]))e.uncertain=true;}
  descriptionParts.push({id:`value:${descriptionParts.length}`,...(effect?{effectId:effect.id}:{}),raw:plainText(item.raw)});cursor=end;
 }
 const suffix=plainText(source.slice(cursor));if(suffix)descriptionParts.push({id:`text:${descriptionParts.length}`,text:' '+suffix});
 let constants=source;for(const item of ranges)constants=constants.replace(item.raw,'◆');
 const prose=plainText(constants);
 const fixedSentences=effectDescriptionSource(prose).sentences,fixedOrigins=new Map();
 for(const match of prose.matchAll(/(?<![\w.])[-+−]?\d+(?:\.\d+)?\b/g)){
  const value=Number(match[0].replace('−','-')),start=match.index,maskedContext=sentenceAt(prose,start),origin=fixedSentences.find(sentence=>start>=sentence.start&&start<sentence.end)?.occurrence,context=description.sentences[origin]?.text||maskedContext,after=prose.slice(start+match[0].length,start+match[0].length+50),before=prose.slice(Math.max(0,start-45),start);
  const rate=/^\s*(health|energy)(?:\s+and\s+[-+−]?\d+(?:\.\d+)?\s+(?:health|energy))?\s+(regeneration|degeneration)\b/i.exec(after);
  let label=context,metric='other',unit='points';
  if(/^\s*seconds?\b/i.test(after)){metric='duration';unit='seconds';label='Duration';}
  else if(/^\s*(?:(?:fire|cold|lightning|earth|holy|dark|chaos|physical|slashing|piercing|blunt|armor.ignoring)\s+)?damage\b/i.test(after)){metric=match[0].startsWith('+')||/\+\s*$|additional\s*$|extra\s*$/i.test(before)?'bonus-damage':'damage';label=metric==='bonus-damage'?'Bonus damage':'Damage';}
  else if(rate){metric=rate[2].toLowerCase();unit='pips';label=`${rate[1][0].toUpperCase()}${rate[1].slice(1).toLowerCase()} ${metric}`;}
  else if(/^\s*health\b/i.test(after)){metric=/steal|stolen/i.test(before)?'life-steal':/heal|gain|restore/i.test(before)?'healing':'other';label=metric==='other'?'Health':metric==='healing'?'Healing':'Life steal';}
  else if(/^\s*energy\b/i.test(after)){metric=/lose|loss|drain/i.test(before)?'energy-loss':/gain|steal|return|restore/i.test(before)?'energy-gain':'other';label=metric==='other'?'Energy':metric==='energy-gain'?'Energy gain':'Energy loss';}
  else if(/^\s*(?:armor|armour)\b/i.test(after))metric='armor';
  else if(/^\s*%/.test(after)){unit='percent';metric=/speed|faster|slower/i.test(after.slice(0,35))?'speed':'other';}
  else if(/^\s*(?:foes?|allies|targets?|(?:level\s+◆\s+)?spirits?|minions?|attacks?|hexes|enchantments?|conditions?|Asura Summon)\b/i.test(after)){metric='count';unit='count';}
  const scope=metric==='duration'&&castWindowAt(prose,start,start+match[0].length)?'single':scopeOf(maskedContext);
  const id=`fixed:${effects.length}`;
  fixedOrigins.set(id,origin);
  effects.push({id,label,metric,unit,scope,condition:context,conditional:conditional(context),axis:'No Attribute',axisKind:'fixed',values:{fixed:value},reference});
 }
 applyReviewedFixedScopes(page,description,effects,fixedOrigins,review.fixedScopes);
 const descriptionTemplate=descriptionParts.map(part=>part.effectId?`[[MO:${part.effectId}]]`:part.text||part.raw).join('').trim();
 return {effects:effects.map(({anchors,template,...effect})=>effect),descriptionParts,descriptionTemplate};
}
export function tagsOf(fields,categories,description){
 const tags=new Set();
 for(const[key,value]of Object.entries(fields))if(/^(causes|removes)\d*$/.test(key)){
  const label=plainText(value).trim();
  if(label)tags.add(key.startsWith('removes')?`${label} removal`:label);
 }
 for(const category of categories){let match=/^Category:Skills that cause (.+)$/.exec(category);if(match)tags.add(match[1]);match=/^Category:(.+) removing skills$/.exec(category);if(match)tags.add(`${match[1]} removal`);}
 const checks={Interrupt:/\binterrupt/i,Knockdown:/knock.?down/i,Healing:/\bheal(?:s|ed|ing)?\b/i,Resurrection:/\bresurrect/i,'Enchantment removal':/remove.*enchantment|enchantment.*removed/i,'Hex removal':/remove.*hex|hex.*removed/i,'Condition removal':/remove.*condition|condition.*removed/i};
 for(const[tag,pattern]of Object.entries(checks))if(pattern.test(description))tags.add(tag);
 // Wiki 将免除法术新增过载归入移除类；标签依正文区分。
 if(/\bdo(?:es|\[es\])? not cause Overcast\b/i.test(plainText(description))){
  for(const tag of tags)if(/^Overcast removal$/i.test(tag))tags.delete(tag);
  tags.add('Overcast Prevention');
 }
 return [...tags].sort();
}
