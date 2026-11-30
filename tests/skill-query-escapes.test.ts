/**
 * [INPUT]: 依賴真實技能查詢、雙語投影與正式Angelic Protection資料。
 * [OUTPUT]: 驗證引號內換行跳脫、既有引號與反斜線及雙語效果搜尋。
 * [POS]: 搜尋文字回歸；以公開投影保留原文關聯，真實worker另由瀏覽器驗證。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import {describe,expect,it} from 'vitest';
import fs from 'node:fs';
import {parseSkillQuery,searchSkills} from '../src/features/skills/query';
import {projectContent,type ContentBundle} from '../src/i18n/content';
import type {SkillCatalog} from '../src/shared/contracts/skills';

describe('quoted skill query escapes',()=>{
 it.each([
  ['line feed','label:"left\\nright"','left\nright'],
  ['carriage return',"label:'left\\rright'",'left\rright'],
  ['tab','label:"left\\tright"','left\tright'],
 ])('decodes an encoded %s without changing the text',(_name,query,value)=>{
  expect(parseSkillQuery(query)).toEqual({kind:'term',field:'label',op:':',value});
 });
 it.each([
  ['quoted phrase','label:"say \\"hello\\""','say "hello"'],
  ['literal backslash n','label:"Damage\\\\n taken"','Damage\\n taken'],
  ['single quote',"label:'ally\\'s effect'","ally's effect"],
  ['legacy escaped letter','label:"left\\qright"','leftqright'],
 ])('preserves the existing %s escape',(_name,query,value)=>{
  expect(parseSkillQuery(query)).toEqual({kind:'term',field:'label',op:':',value});
 });
});

describe.each(['zh-TW','en'] as const)('shipped effect search after %s projection',locale=>{
 it('finds the original multiline label through its JSON encoded query',()=>{
  const original=JSON.parse(fs.readFileSync('public/data/skills.json','utf8')) as SkillCatalog;
  const packs=Object.fromEntries((['zh-TW','en'] as const).map(language=>[language,JSON.parse(fs.readFileSync(`public/data/i18n/${language}/skills.json`,'utf8'))])) as ContentBundle<SkillCatalog>['packs'];
  const key='skills/skill:gww:15225/variants/skill-version:gww:15225/effects/growth:0:var1/label';
  expect(packs.en.fields[key]).toBe('Damage\n taken');
  const data=projectContent({original,packs},locale);
  const matches=searchSkills(data,'id:"skill-version:gww:15225" effect:(label:'+JSON.stringify(packs.en.fields[key])+')',{levels:{attribute:12,titles:{}}});
  expect(matches.flatMap(match=>match.variants.map(variant=>variant.id))).toEqual(['skill-version:gww:15225']);
  expect(matches[0]?.effects['skill-version:gww:15225'].map(effect=>effect.id)).toEqual(['growth:0:var1']);
 });
});
