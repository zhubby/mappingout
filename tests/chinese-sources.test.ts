/**
 * [INPUT]: 依赖中文 Wiki 术语提取与固定页面样本。
 * [OUTPUT]: 驗證雙語NPC、技能圖示、fragment排除、雙語標籤與衝突保留。
 * [POS]: 资料维护边界回归；不把名称命中当作正文审校。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import {describe,expect,it} from 'vitest';
import fs from 'node:fs';
import {extractChineseTerms} from '../scripts/i18n/chinese-sources.mjs';
const page=(title:string,wikitext:string,site='fandom',pageid=1)=>({site,title,pageid,revid:7,wikitext,url:'https://example.test/wiki/'+encodeURIComponent(title),retrievedAt:'2026-11-19T00:00:00Z'});
describe('Chinese Wiki term evidence',()=>{
 it('reads the pinned traveler NPC name without treating map navigation as a name',()=>{
  const pages=JSON.parse(fs.readFileSync('data/i18n/chinese-sources.json','utf8')).pages;
  const traveler=pages.find((source:{pageid:number})=>source.pageid===15763);
  expect(traveler.revid).toBe(31755);
  const result=extractChineseTerms([traveler,pages.find((source:{pageid:number})=>source.pageid===18160)]);
  expect(result.terms['Nicholas the Traveler']).toMatchObject({text:'旅者尼可拉斯',aliases:[]});
  expect(result.terms['Nicholas the Traveler'].references).toHaveLength(1);
  expect(result.terms['Nicholas the Traveler'].references[0]).toMatchObject({pageid:15763,revid:31755});
  expect(result.terms['Nicholas the Traveler/Dialogue']).toBeUndefined();
 });
 it('prefers the pinned bounty identity over a Chung template linking to the game article',()=>{
  const pages=JSON.parse(fs.readFileSync('data/i18n/chinese-sources.json','utf8')).pages;
  const source=pages.find((source:{title:string})=>source.title==='模板:Chung, the Attuned');
  const bounty=pages.find((source:{pageid:number})=>source.pageid===16742);
  expect(source.revid).toBe(23973);
  expect(bounty.revid).toBe(29001);
  const result=extractChineseTerms([source,bounty]);
  expect(result.terms['Chung, the Attuned']).toMatchObject({text:'得道者 村',aliases:[]});
 });
 it('extracts an English skill identity without importing its obsolete numbers',()=>{
  const terms=extractChineseTerms([page('劈擊','{{技能列中|\n名稱=劈擊|\n英名=Cleave|\n描述=造成10傷害。|\n}}')]);
  expect(terms.terms.Cleave.text).toBe('劈擊');
  expect(terms.terms.Cleave.references[0]).toMatchObject({site:'fandom',pageid:1,revid:7});
  expect(terms.terms['造成10傷害。']).toBeUndefined();
 });
 it('prefers a pinned Fandom name to a different Huiji name',()=>{
  const terms=extractChineseTerms([page('Template:Eye of the North','[[極地之眼]]'),page('Template:Eye of the North','[[北方之眼]]','huiji',2)]);
  expect(terms.terms['Eye of the North'].text).toBe('極地之眼');
  expect(terms.terms['Eye of the North'].aliases).toContain('北方之眼');
 });
 it('does not silently select between conflicting equal-strength identities',()=>{
  const terms=extractChineseTerms([page('甲','{{技能列中|名稱=甲|英名=Shared name|}}'),page('乙','{{技能列中|名稱=乙|英名=Shared name|}}','fandom',2)]);
  expect(terms.terms['Shared name']).toBeUndefined();
  expect(terms.conflicts['Shared name'].map((term:{text:string})=>term.text)).toEqual(['甲','乙']);
 });
 it('removes presentation markup from names and preserves article templates',()=>{
  const terms=extractChineseTerms([page('列表','[[gww:Heart of the Shiverpeaks|席娃山脈<br>之心]]'),page('模板:Spell','[[咒文魔法]]','fandom',2)]);
  expect(terms.terms['Heart of the Shiverpeaks'].text).toBe('席娃山脈之心');
  expect(terms.terms.Spell.text).toBe('咒文魔法');
 });
 it.each(['File:金幣.png','Image:金幣.png','圖像:Gold.png','影像:Gold.png','檔案:Gold.png',':分類:金幣','Template:白影','模板:白影','樣版:Shiro Tagachi'])('does not turn %s into an English translation',target=>{
  const terms=extractChineseTerms([page('模板:Cost',`[[${target}]]`)]);
  expect(terms.terms.Cost).toBeUndefined();
 });
 it('does not accept the pinned Shiro template redirect as a Chinese character name',()=>{
  const terms=extractChineseTerms([page('Shiro Tagachi','#REDIRECT [[樣版:Shiro Tagachi]]')]);
  expect(terms.terms['Shiro Tagachi']).toBeUndefined();
 });
 it('uses the pinned skill icon identity instead of its random-effect navigation label',()=>{
  const pages=JSON.parse(fs.readFileSync('data/i18n/chinese-sources.json','utf8')).pages;
  const source=pages.find((p:{pageid:number})=>p.pageid===17181);expect(source.revid).toBe(37721);
  const result=extractChineseTerms([source]);
  expect(result.terms['Air of Superiority']).toMatchObject({text:'優越之習',aliases:[]});
  expect(result.terms['Air of Superiority'].references).toHaveLength(1);
  expect(result.terms['Air of Superiority'].references[0]).toMatchObject({pageid:17181,revid:37721});
 });
 it('rejects a random-effect navigation label without a skill identity',()=>{
  expect(extractChineseTerms([page('列表','[[gww:Air of Superiority|隨機效果列表]]')]).terms['Air of Superiority']).toBeUndefined();
 });
 it.each([
  '{{skill icon|甲}}{{skill icon|乙}} ([[gww:Air of Superiority|隨機效果列表]])',
  '{{skill icon|甲}} [[gww:Other skill|其他技能]] ([[gww:Air of Superiority|隨機效果列表]])',
 ])('does not infer a skill icon identity from an ambiguous row: %s',row=>{
  expect(extractChineseTerms([page('列表',row)]).terms['Air of Superiority']).toBeUndefined();
 });

 it.each([
  ['A Little Help From Above','從上面的一點幫助',17881],
  ['Mustering a Response','響應招集',17883],
  ['Riverside Assassination','河畔刺殺',17880],
  ['Temple of the Intolerable','無法容忍的神殿',17882],
  ["The Battle for Lion's Arch",'為了獅子拱門而戰',17884],
 ] as const)('reads %s from its pinned bilingual heading instead of the redirect parent',(english,chinese,pid)=>{
  const pages=JSON.parse(fs.readFileSync('data/i18n/chinese-sources.json','utf8')).pages;
  const result=extractChineseTerms(pages.filter((p:{pageid:number})=>[17412,pid].includes(p.pageid))).terms[english];
  expect(result.text).toBe(chinese);expect(result.aliases).not.toContain('科瑞塔戰爭主線任務');
  expect(result.references.map((p:{pageid:number;revid:number})=>[p.pageid,p.revid])).toEqual([[17412,28842]]);
 });
 it('rejects unresolved fragment redirects while retaining ordinary article redirects',()=>{
  for(const body of ['#REDIRECT [[總頁#Example quest]]','#重新導向 [[總頁#Example quest|錯誤顯示]]'])expect(extractChineseTerms([page('Example quest',body)]).terms['Example quest']).toBeUndefined();
  expect(extractChineseTerms([page('Example quest','#REDIRECT [[中文任務]]')]).terms['Example quest'].text).toBe('中文任務');
 });
 it('removes only the matching English prefix from an interwiki display label',()=>{
  const terms=extractChineseTerms([page('列表','[[gww:Example quest|Example quest 中文任務]]\n[[gww:Other quest|Different 中文任務]]')]).terms;
  expect(terms['Example quest'].text).toBe('中文任務');expect(terms['Other quest'].text).toBe('Different 中文任務');
 });
});
