/**
 * [INPUT]: 依赖动态说明组件、Cleave 固定角色编译与服务端呈现。
 * [OUTPUT]: 验证不同来源角色各自保留符号，不重复负号。
 * [POS]: 技能详情的可见数值回归；不改变成长数值。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import fs from 'node:fs';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {expect,it} from 'vitest';
import {SkillDescription} from '../src/features/skills/skill-ui';
import type {SkillCatalog,SkillVariant} from '../src/shared/contracts/skills';
import {compileGrowth} from '../scripts/wiki/lib/skill-library-facts.mjs';
import {compileEffects} from '../scripts/wiki/lib/skill-effects.mjs';
import {templates} from '../scripts/wiki/lib/wikitext.mjs';

it('preserves each Cleave sign while binding main-target bonus and adjacent damage separately',()=>{
 const data=JSON.parse(fs.readFileSync('public/data/skills.json','utf8')) as SkillCatalog;
 const original=data.skills.find(skill=>skill.id==='skill:gww:4050')!.variants[0];
 const page=JSON.parse(fs.readFileSync('data/wiki/pages/4050.json','utf8')),fields=templates(page.wikitext,'Skill infobox')[0].fields;
 const growth=compileGrowth(page,{'skill progression':JSON.parse(fs.readFileSync('data/wiki/pages/11540.json','utf8')).wikitext});
 const reviews=JSON.parse(fs.readFileSync('data/wiki/inputs/skill-effect-bindings.json','utf8'));
 const variant={...original,...compileEffects(page,fields,growth,original.reference,reviews)};
 const html=renderToStaticMarkup(createElement(SkillDescription,{variant,levels:{attribute:12,titles:{}}}));
 const values=[...html.matchAll(/<strong[^>]*>([^<]*)<\/strong>/g)].map(match=>match[1]);
 const parts=variant.descriptionParts.filter(part=>part.raw);
 expect(parts.map(part=>[part.effectId,part.raw])).toEqual([['growth:0:var1','+10…34…40'],['growth:0:var2','1…2…2'],['growth:0:var3','10…34…40']]);
 expect(values).toEqual(['+34','2','34']);
});

it('renders an already negative growth value with one minus sign',()=>{
 const variant={descriptionTemplate:'[[MO:reduction]]%',descriptionParts:[{effectId:'reduction',raw:'-5…-10…-15'}],effects:[{id:'reduction',axisKind:'fixed',values:{fixed:-10},label:'Reduction'}]} as SkillVariant;
 const html=renderToStaticMarkup(createElement(SkillDescription,{variant,levels:{attribute:12,titles:{}}}));
 expect(html).toContain('>-10</strong>%');
 expect(html).not.toContain('--10');
});
