/**
 * [INPUT]: 固定 NPC 快照、掉落解析、雙語投影、地圖查詢、事實審計與詳情元件。
 * [OUTPUT]: 驗證物品身份與條件分離，保留來源修訂、雙語展示及獨立物品搜尋。
 * [POS]: NPC 掉落回歸；分類連結不得進入物品清單。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {afterEach,describe,expect,it} from 'vitest';
import {npcFacts} from '../scripts/wiki/lib/content-facts.mjs';
import {auditContent} from '../scripts/i18n/audit-content.mjs';
import {englishSource} from '../scripts/i18n/english-source.mjs';
import {contentFields} from '../src/i18n/content-fields';
import {setLocale} from '../src/i18n';
import {projectContent,type ContentBundle} from '../src/i18n/content';
import {query,readFilters} from '../src/features/atlas/domain';
import {emptyPersonal} from '../src/storage/defaults';
import {WikiDetails} from '../src/shared/ui/WikiDetails';
import type {Entry,Catalog} from '../src/shared/contracts/catalog';

const reference={title:'Drop fixture',pageid:900003,revid:900004,url:'https://example.test/wiki',revisionUrl:'https://example.test/wiki?oldid=900004',revisedAt:'2026-11-01T00:00:00Z'};
const source=(body:string)=>({...reference,wikitext:`{{NPC infobox|profession=Warrior}}\n== Items dropped ==\n${body}`});
const pinned=(id:number)=>JSON.parse(fs.readFileSync(`data/wiki/pages/${id}.json`,'utf8'));
afterEach(()=>setLocale('zh-TW'));

describe('NPC item identities and complete drop conditions',()=>{
  it.each([
    [274551,['Bone','Keen Oni Claw','Keen Oni Talon','Monstrous Claw','Monstrous Eye','Monstrous Fang','Oni Blade','Oni Claw','Oni Daggers','Oni Shroud','Regurgitated Mass','Ungues of the Oni']],
    [43059,['Bolt of Cloth','Bolt of Silk','Jade Bracelet','Jade Brotherhood Garb','Jadeite Shard','Tattered Fan']],
    [37982,['Pile of Glittering Dust','Granite Slab',"Quansong's Focus",'Stone Remnants']],
  ])('does not turn annotation links into items on pinned page %i',(id,expected)=>{
    expect(npcFacts(pinned(id as number)).drops).toEqual(expected);
  });

  it.each([
    [24483,'Spectral Essence (always drops)'],
    [19475,'Totem Axe (unique; only in The Falls)'],
    [19748,'Ancient Eye (Prophecies only)\nForgotten Fan (unique, The Falls only)'],
    [9898,'Orrian Tome (quest item)'],
    [37982,'Pile of Glittering Dust (When it drops dust, it is always 16 piles in normal mode.)'],
    [12052,'Golden Lantern (only in Mount Qinkai)'],
    [43059,'Tattered Fan (unique, in Wajjun Bazaar only)'],
    [274551,"Keen Oni Claw (Echovald Forest only)\nKeen Oni Talon (The Jade Sea only)\nOni Claw (Shing Jea Island only)\nUngues of the Oni (unique, Rhea's Crater only)"],
    [44902,'Stygian Gemstone (only in Stygian Veil)'],
    [29522,'Nihil\'s Daggers (Only drops from the "special-sized" Fury Titan)'],
    [74221,'Vine Seed (always)'],
  ])('retains complete condition text from pinned page %i',(id,expected)=>{
    expect(npcFacts(pinned(id as number)).dropConditionsText).toBe(expected);
  });

  it('protects parentheses in link and template identities and isolates navigation',()=>{
    const facts=npcFacts(source('* [[Sword (weapon)|Sword]] (only in [[North]])\n* {{Item icon|Fan (unique)}} (always)\n[[Category:Items]]\n{{Navbox|[[Other item]]}}'));
    expect(facts.drops).toEqual(['Sword (weapon)','Fan (unique)']);
    expect(facts.dropConditionsText).toBe('Sword (only in North)\nFan (unique) (always)');
  });

  it('omits optional conditions for unique-only tags and ordinary item rows',()=>{
    const facts=npcFacts(source('* [[Axe]] ([[unique]])\n* [[Fan]] (unique item)\n* [[Bone]]'));
    expect(facts.drops).toEqual(['Axe','Fan','Bone']);
    expect(Object.hasOwn(facts,'dropConditionsText')).toBe(false);
    expect(npcFacts(source('')).drops).toEqual([]);
  });
});

describe('NPC drop condition consumers',()=>{
  it.each(['zh-TW','en'] as const)('searches structured item identities in both languages in %s without importing condition prose',locale=>{
    const original={records:[
      {id:'npc:fixture',name:'Fixture',kind:'boss',description:'',details:[],locations:[],npc:{drops:['Granite Slab'],dropConditionsText:'Only during hidden festival'}},
      {id:'npc:legacy',name:'Legacy',kind:'boss',description:'',details:[],locations:[]},
    ]} as unknown as Catalog;
    const fields=contentFields(original,'catalog');
    const pack=(language:'zh-TW'|'en')=>({version:1 as const,dataset:'catalog' as const,locale:language,sourceHash:'fixture',fields:Object.fromEntries(fields.map(field=>[field.key,language==='zh-TW'&&field.key.endsWith('/drops/0')?'花崗岩石板':field.source]))});
    const bundle={original,packs:{en:pack('en'),'zh-TW':pack('zh-TW')}} as ContentBundle<Catalog>;
    const projected=projectContent(bundle,locale);
    for(const term of ['Granite Slab','花崗岩石板'])expect(query(projected,readFilters('?kind=boss&q='+encodeURIComponent(term)),emptyPersonal()).map(row=>row.id)).toEqual(['npc:fixture']);
    expect(query(projected,readFilters('?kind=boss&q=hidden+festival'),emptyPersonal())).toEqual([]);
    expect(original.records[0].searchAliases).toBeUndefined();
    expect(original.records[0].npc!.drops).toEqual(['Granite Slab']);
  });

  it('extracts the optional translated field with its own NPC revision',()=>{
    const data={records:[{id:'npc:fixture',npc:{drops:['Vine Seed'],dropConditionsText:'Vine Seed (always)',reference}}]};
    const fields=contentFields(data,'catalog'),field=fields.find(field=>field.key==='records/npc:fixture/npc/dropConditionsText');
    expect(field).toMatchObject({source:'Vine Seed (always)',path:['records',0,'npc','dropConditionsText']});
    expect(englishSource(data,'catalog',field!)).toMatchObject({text:'Vine Seed (always)',kind:'wiki-text',references:[{pageid:900003,revid:900004}]});
  });

  it('rejects omitted or altered conditions in the factual audit',()=>{
    const root=fs.mkdtempSync(path.join(os.tmpdir(),'mappingout-npc-drops-'));
    const write=(file:string,value:unknown)=>{const target=path.join(root,file);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,JSON.stringify(value));};
    const page=source('* [[Dust]] (When it [[drop]]s dust, it is always 16 piles in [[normal mode]].)'),facts=npcFacts(page);
    try{
      write('data/i18n/overrides.json',{});write(`data/wiki/pages/${reference.pageid}.json`,page);
      for(const [dataset,value]of Object.entries({armor:{sets:[],offers:[]},calendar:{activities:[],rotations:[]},quests:{quests:[]},skills:{skills:[]}}))write(`public/data/${dataset}.json`,value);
      write('public/data/catalog.json',{records:[{id:'npc:fixture',npc:facts}]});
      expect(auditContent(root).report.evidenceErrors).toEqual([]);
      for(const replacement of [undefined,'Dust (always drops 16 piles)']){
        write('public/data/catalog.json',{records:[{id:'npc:fixture',npc:{...facts,dropConditionsText:replacement}}]});
        expect(auditContent(root).report.evidenceErrors.map((issue:any)=>issue.key)).toEqual(['npc:fixture/npc/dropConditionsText']);
      }
    }finally{fs.rmSync(root,{recursive:true,force:true});}
  });

  it.each([
    ['zh-TW','取得條件','Vine Seed（必定掉落）'],
    ['en','Acquisition requirements','Vine Seed (always)'],
  ] as const)('renders independent conditions in %s and supports legacy optional-field absence',(locale,label,text)=>{
    setLocale(locale);
    const npc={...npcFacts(source('* [[Vine Seed]] (always)')),dropConditionsText:text};
    const entry={id:'npc:fixture',npc,wiki:{...reference,fields:[]}} as unknown as Entry;
    const html=renderToStaticMarkup(createElement(WikiDetails,{entry}));
    expect(html).toContain(`<summary>${label}</summary>`);
    expect(html).toContain(`<p class="npc-drop-conditions">${text}</p>`);
    for(const empty of [undefined,'']){
      const without=renderToStaticMarkup(createElement(WikiDetails,{entry:{...entry,npc:{...npc,dropConditionsText:empty}}}));
      expect(without).not.toContain(`<summary>${label}</summary>`);
    }
  });
});
