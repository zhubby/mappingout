/**
 * [INPUT]: 依赖固定技能取得行、任务标题索引和地图区域索引。
 * [OUTPUT]: 编译完整攻略入口；复算并校验整组取得内容与来源。
 * [POS]: 技能编译和验证共用的取得边界；不创建自由文本标签。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import {skillFacts} from './skill-facts.mjs';
import {links} from './wikitext.mjs';
import {reference} from './content-facts.mjs';
import {isDeepStrictEqual} from 'node:util';

export function acquisitionQuestLinks(source,questByTitle){
 const output=[],seen=new Set();
 for(const link of links(source.raw)){
  const questId=questByTitle.get(link.title);
  if(!questId)continue;
  const areaIndex=source.title===link.title?undefined:source.areas.indexOf(link.title);
  if(areaIndex===-1)throw Error(`Skill acquisition quest label missing: ${link.title}`);
  if(seen.has(questId))continue;
  seen.add(questId);
  output.push({questId,...(areaIndex===undefined?{}:{areaIndex})});
 }
 return output;
}

export function compileSkillAcquisition(page,{questByTitle,zoneByTitle}){
 const facts=skillFacts(page);
 if(!facts)throw Error(`Missing skill acquisition source: ${page.title}`);
 return facts.acquisition.map(({raw,...source})=>{
  const questLinks=acquisitionQuestLinks({...source,raw},questByTitle);
  const zoneIds=[...new Set(links(raw).map(link=>zoneByTitle.get(link.title)).filter(Boolean))];
  return {...source,reference:reference(page),...(questLinks.length?{questLinks}:{}),
   ...(questLinks.length===1?{questId:questLinks[0].questId}:{}),...(zoneIds.length?{zoneIds}:{})};
 });
}

export function assertSkillAcquisition(actual,page,lookups){
 const expected=compileSkillAcquisition(page,lookups);
 if(!isDeepStrictEqual(actual,expected))throw Error(`Skill acquisition mismatch: ${page.title}`);
}
