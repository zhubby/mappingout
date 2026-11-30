/**
 * [INPUT]: 依赖固定 NPC 快照、地点解析、字段目录、审计与详情组件。
 * [OUTPUT]: 验证同盟地点完整提取、未知结构阻断与独立来源展示。
 * [POS]: NPC 同盟地点回归；临时审计资料不写入正式资料。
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
import {WikiDetails} from '../src/shared/ui/WikiDetails';
import type {Entry} from '../src/shared/contracts/catalog';

const reference={title:'Alliance fixture',pageid:900001,revid:900002,url:'https://example.test/wiki',revisionUrl:'https://example.test/wiki?oldid=900002',revisedAt:'2026-11-01T00:00:00Z'};
const source=(body:string,heading='Locations')=>({...reference,wikitext:`{{NPC infobox|profession=Warrior}}\n== ${heading} ==\n${body}`});
const hierarchy='*[[Campaign]]\n**[[Region]]\n';
const validLine='***{{NPC location|Northern Gate}} (Kurzick [[alliance]])';
const error=/NPC alliance locations.*Alliance fixture/;
afterEach(()=>setLocale('zh-TW'));

describe('NPC alliance location source boundary',()=>{
  it.each([
    [26945,'Guild hall (Kurzick alliance)'],
    [26944,'Guild hall (Luxon alliance)'],
  ])('retains the full condition from pinned page %i without changing flat areas', (pageid,expected)=>{
    const page=JSON.parse(fs.readFileSync(`data/wiki/pages/${pageid}.json`,'utf8'));
    const facts=npcFacts(page);
    const catalog=JSON.parse(fs.readFileSync('public/data/catalog.json','utf8'));
    const row=catalog.records.find((entry:any)=>entry.npc?.reference.pageid===pageid);
    expect(facts.allianceLocationsText).toBe(expected);
    expect(facts.areas).toEqual(row.npc.areas);
    expect(facts.areasText).toBe(row.npc.areasText);
    expect(facts.areas).toHaveLength(14);
    expect(facts.areas).toContain('Guild hall');
    expect(facts.areas).not.toContain(expected);
  });

  it('preserves template aliases, the second location parameter and source order across sections',()=>{
    const facts=npcFacts(source(`${hierarchy}***{{npc_LOCATION|Northern Gate|outpost}} (Luxon [[alliance]])\n== Missions ==\n*{{NPC location|Southern Gate}} (Kurzick [[alliance]])`,'Mission'));
    expect(facts.allianceLocationsText).toBe('Northern Gate (outpost) (Luxon alliance)\nSouthern Gate (Kurzick alliance)');
  });

  it('omits the optional field when only unrelated Notes mention an alliance',()=>{
    const facts=npcFacts(source(`${hierarchy}***{{NPC location|Northern Gate}}\n== Notes ==\nA Kurzick [[alliance]] member.`));
    expect(Object.hasOwn(facts,'allianceLocationsText')).toBe(false);
  });

  it.each([
    ['missing closing parenthesis',`${hierarchy}${validLine.slice(0,-1)}`],
    ['missing opening parenthesis',`${hierarchy}${validLine.replace(' (Kurzick',' Kurzick')}`],
    ['missing location template',`${hierarchy}***[[Northern Gate]] (Kurzick [[alliance]])`],
    ['incomplete location template',`${hierarchy}***{{NPC location|Northern Gate} (Kurzick [[alliance]])`],
    ['empty location',`${hierarchy}***{{NPC location|}} (Kurzick [[alliance]])`],
    ['two location templates',`${hierarchy}***{{NPC location|Northern Gate}} {{NPC location|Southern Gate}} (Kurzick [[alliance]])`],
    ['both factions without pairing',`${hierarchy}***{{NPC location|Northern Gate}} (Kurzick and Luxon [[alliance]])`],
    ['unknown faction',`${hierarchy}***{{NPC location|Northern Gate}} (Other [[alliance]])`],
    ['unexplained trailing condition',`${hierarchy}${validLine} after victory`],
    ['nested condition',`${hierarchy}***{{NPC location|Northern Gate}} (Kurzick [[alliance]] (after victory))`],
    ['extra template parameter',`${hierarchy}***{{NPC location|Northern Gate|outpost|extra}} (Kurzick [[alliance]])`],
    ['unknown named parameter',`${hierarchy}***{{NPC location|Northern Gate|condition=after victory}} (Kurzick [[alliance]])`],
    ['duplicate explicit parameter',`${hierarchy}***{{NPC location|1=Northern Gate|1=Southern Gate}} (Kurzick [[alliance]])`],
    ['implicit explicit overwrite',`${hierarchy}***{{NPC location|Northern Gate|1=Southern Gate}} (Kurzick [[alliance]])`],
    ['conditional ancestor',`*[[Campaign]] after victory\n**[[Region]]\n${validLine}`],
    ['conditional ancestor label',`*[[Campaign]]\n**[[Region|Region after victory]]\n${validLine}`],
    ['alliance ancestor',`*[[Campaign]] (Kurzick [[alliance]])\n**[[Region]]\n***{{NPC location|Northern Gate}}`],
    ['missing depth ancestor',`*[[Campaign]]\n${validLine}`],
    ['condition after same-depth stack reset',`${hierarchy}***{{NPC location|Elsewhere}}\n*[[New campaign]]\n${validLine}`],
    ['condition after shallower stack reset',`${hierarchy}***{{NPC location|Elsewhere}}\n**[[New region]]\n****{{NPC location|Northern Gate}} (Kurzick [[alliance]])`],
    ['condition attached to a parent',`${hierarchy}${validLine}\n****[[Sub-location]]`],
    ['unexplained section context',`After victory:\n${hierarchy}${validLine}`],
    ['same location in another branch',`${hierarchy}${validLine}\n*[[Other campaign]]\n**[[Other region]]\n***{{NPC location|Northern Gate}}`],
    ['same linked location in another branch',`${hierarchy}${validLine}\n*[[Other campaign]]\n**[[Other region]]\n***[[Northern Gate]]`],
    ['same linked location with a condition',`${hierarchy}${validLine}\n*[[Other campaign]]\n**[[Other region]]\n***[[Northern Gate]] (during quest)`],
    ['same aliased location with a condition',`${hierarchy}${validLine}\n*[[Other campaign]]\n**[[Other region]]\n***[[Northern_Gate|Northern Gate]] after victory`],
    ['duplicate conditional line',`${hierarchy}${validLine}\n${validLine}`],
    ['same location for both alliances',`${hierarchy}${validLine}\n***{{NPC location|Northern Gate}} (Luxon [[alliance]])`],
    ['partially consumed alliance mention',`${hierarchy}${validLine}\n***Other [[alliance]] condition`],
    ['same location in another section',`${hierarchy}${validLine}\n== Mission ==\n*{{NPC location|Northern Gate}}`],
    ['same linked location with a condition in another section',`${hierarchy}${validLine}\n== Mission ==\n*[[Northern Gate]] (during quest)`],
  ])('blocks %s',(_name,body)=>{
    expect(()=>npcFacts(source(body))).toThrow(error);
  });
});

describe('NPC alliance location consumers',()=>{
  it('collects only the optional condition text and binds its own NPC revision',()=>{
    const data={records:[{id:'npc:fixture',npc:{areas:['Northern Gate'],areasText:'*Northern Gate (Kurzick alliance)',allianceLocationsText:'Northern Gate (Kurzick alliance)',reference}},{id:'npc:ordinary',npc:{areas:['Elsewhere']}}]};
    const fields=contentFields(data,'catalog');
    const field=fields.find(field=>field.key==='records/npc:fixture/npc/allianceLocationsText');
    expect(field).toMatchObject({source:'Northern Gate (Kurzick alliance)',path:['records',0,'npc','allianceLocationsText']});
    expect(fields.some(field=>field.key.endsWith('/areasText'))).toBe(false);
    expect(fields.filter(field=>field.key.endsWith('/allianceLocationsText'))).toHaveLength(1);
    expect(englishSource(data,'catalog',field!)).toMatchObject({text:'Northern Gate (Kurzick alliance)',kind:'wiki-text',references:[{title:'Alliance fixture',pageid:900001,revid:900002}]});
  });

  it('audits omitted or altered condition text and the retained full source text',()=>{
    const root=fs.mkdtempSync(path.join(os.tmpdir(),'mappingout-npc-alliance-'));
    const write=(file:string,value:unknown)=>{const target=path.join(root,file);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,JSON.stringify(value));};
    const page=source(hierarchy+validLine),facts=npcFacts(page);
    const catalog=(npc:unknown)=>({records:[{id:'npc:fixture',npc}]});
    try{
      write('data/i18n/overrides.json',{});
      write(`data/wiki/pages/${reference.pageid}.json`,page);
      write('public/data/armor.json',{sets:[],offers:[]});
      write('public/data/calendar.json',{activities:[],rotations:[]});
      write('public/data/quests.json',{quests:[]});
      write('public/data/skills.json',{skills:[]});
      write('public/data/catalog.json',catalog(facts));
      expect(auditContent(root).report.evidenceErrors).toEqual([]);
      for(const replacement of [undefined,'Northern Gate (Luxon alliance)']){
        write('public/data/catalog.json',catalog({...facts,allianceLocationsText:replacement,areasText:'Northern Gate'}));
        expect(auditContent(root).report.evidenceErrors.map((issue:any)=>issue.key)).toEqual(['npc:fixture/npc/areasText','npc:fixture/npc/allianceLocationsText']);
      }
    }finally{fs.rmSync(root,{recursive:true,force:true});}
  });

  it.each([
    ['zh-TW','同盟限定所在地','北門（庫茲柯同盟）'],
    ['en','Alliance-specific locations','Northern Gate (Kurzick alliance)'],
  ] as const)('renders a separate condition disclosure in %s and omits empty disclosures',(locale,label,text)=>{
    setLocale(locale);
    const npc={...npcFacts(source(hierarchy+validLine)),allianceLocationsText:text};
    const entry={id:'npc:fixture',npc,wiki:{...reference,fields:[]}} as unknown as Entry;
    const html=renderToStaticMarkup(createElement(WikiDetails,{entry}));
    expect(html).toContain(`<summary>${label}</summary>`);
    expect(html).toContain(`<p class="npc-alliance-locations">${text}</p>`);
    for(const empty of [undefined,'']){
      const without=renderToStaticMarkup(createElement(WikiDetails,{entry:{...entry,npc:{...npc,allianceLocationsText:empty}}}));
      expect(without).not.toContain(`<summary>${label}</summary>`);
    }
  });
});
