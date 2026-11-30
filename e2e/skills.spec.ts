/**
 * [INPUT]: 依赖生产技能页、自定义菜单与真实双语资料。
 * [OUTPUT]: 驗證完整常量來源、冷卻技能加成、檢索、成長、時間窗口、載入就緒與離線。
 * [POS]: 真實worker驗收含雙語來源、時間及逐次頻率、版本隔離和零寫入；僅舊資源用例替換私有HTTP回應。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import {test,expect,type BrowserContext,type Page} from '@playwright/test';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
import {selectOption} from './select';
import type {SkillCatalog} from '../src/shared/contracts/skills';
test('Traditional query guidance and point units work with displayed title names',async({page},testInfo)=>{
 await page.goto('/?view=skills');
 const search=page.getByRole('textbox',{name:'搜尋技能'});
 await expect(search).toHaveAttribute('placeholder','Healing Signet · 職業:戰士 治療>=150');
 await page.locator('.skill-query-help > summary').click();
 await expect(page.locator('.skill-query-help button').first()).toHaveText('職業:戰士 治療>=150');
 await expect(page.locator('.skill-query-help')).not.toContainText('标签');
 for(const name of ['戴爾狄摩排名','戴爾狄摩稱號階級']){
  await search.fill(`屬性:${name}`);
  await expect(page.locator('.skill-result')).toHaveCount(14);
  await search.fill(`屬性:${name} 能量>=5點`);
  await expect(page.locator('.skill-result')).toHaveCount(11);
 }
 await expect(page.locator('.skill-query-error')).toHaveCount(0);
 await page.screenshot({path:testInfo.outputPath('traditional-query.png'),animations:'disabled'});
});

// ---- 單次上限：真實資料、繁英原文與逐次查詢 ----
const maximumCapCases=[
 {id:51838,skill:51838,scope:'per-hit',values:[15,83,100,128],en:"For 3…20…24 seconds, target foe's attacks do +10 damage, but there is a 50% chance that the damage from each attack will be done to that foe instead. (Maximum 15…83…100 damage.)",zh:'在 3…20…24 秒內，目標敵人的攻擊傷害 +10 點，但每次攻擊有 50% 機率改由該敵人承受該次傷害。（傷害上限為 15…83…100 點。）'},
 {id:253918,skill:51838,scope:'per-hit',values:[15,51,60,75],en:"For 3…10…12 seconds, target foe's attacks do +10 damage, but there is a 50% chance that the damage from each attack will be done to that foe instead. (Maximum 15…51…60 damage.)",zh:'在 3…10…12 秒內，目標敵人的攻擊傷害 +10 點，但每次攻擊有 50% 機率改由該敵人承受該次傷害。（傷害上限為 15…51…60 點。）'},
 {id:13729,skill:13729,scope:'per-hit',values:[5,41,50,65],en:'For 10…26…30 seconds, the next 1…8…10 times target other ally takes attack damage, this spell deals 66% of the damage back to the source (maximum of 5…41…50 damage)',zh:'在 10…26…30 秒內，目標其他盟友接下來 1…8…10 次受到攻擊傷害時，本法術會對傷害來源造成相當於該次傷害 66% 的傷害（上限為 5…41…50 點）。'},
 {id:1589,skill:1589,scope:'per-hit',values:[5,17,20,25],en:'While you maintain this enchantment, whenever target ally takes attack damage, this spell deals 33% of the damage back to the source (maximum 5…17…20 damage)',zh:'維持此加持期間，每當目標盟友受到攻擊傷害時，本法術會對傷害來源造成相當於該次傷害 33% 的傷害（上限為 5…17…20 點）。'},
 {id:4422,skill:4422,scope:'single',values:[5,21,25,32],en:'You cannot deal more than 5…21…25 damage with a single skill or attack',zh:'你以單一技能或攻擊造成的傷害不能超過 5…21…25 點。'},
] as const;
const durationWindowCases=[
 {id:51838,effect:'growth:0:var1',role:'duration',label:'Duration',zhLabel:'持續時間',values:[3,20,24,31],en:"For 3…20…24 seconds, target foe's attacks do +10 damage, but there is a 50% chance that the damage from each attack will be done to that foe instead",zh:'在 3…20…24 秒內，目標敵人的攻擊傷害 +10 點，但每次攻擊有 50% 機率改由該敵人承受該次傷害。'},
 {id:253918,effect:'growth:0:var1',role:'duration',label:'Duration',zhLabel:'持續時間',values:[3,10,12,15],en:"For 3…10…12 seconds, target foe's attacks do +10 damage, but there is a 50% chance that the damage from each attack will be done to that foe instead",zh:'在 3…10…12 秒內，目標敵人的攻擊傷害 +10 點，但每次攻擊有 50% 機率改由該敵人承受該次傷害。'},
 {id:13729,effect:'growth:0:var1',role:'duration',label:'Duration',zhLabel:'持續時間',values:[10,26,30,37],en:maximumCapCases[2].en,zh:maximumCapCases[2].zh},
 {id:13729,effect:'growth:0:var2',role:'attack-count',label:'Number of attacks',zhLabel:'攻擊次數',values:[1,8,10,13],en:maximumCapCases[2].en,zh:maximumCapCases[2].zh},
] as const;
for(const locale of ['zh-TW','en'] as const)for(const fixture of maximumCapCases)test(`maximum cap ${fixture.id} preserves event condition and scope in ${locale}`,async({page,context},testInfo)=>{
 test.setTimeout(90000);
 await page.setViewportSize({width:320,height:1000});
 const writes:PersonalWrite[]=[],errors:string[]=[],http:{path:string;sha256:string;bytes:number}[]=[],pending:Promise<void>[]=[];
 await watchSourcePersonalWrites(context,locale,writes);
 page.on('pageerror',error=>errors.push(error.message));
 context.on('response',response=>{
  const path=new URL(response.url()).pathname;if(!sourceDataPaths.includes(path))return;
  pending.push((async()=>{
   expect(response.status()).toBe(200);
   const body=await response.body(),publicBody=readFileSync('public'+path),distBody=readFileSync('dist'+path);
   expect(body.equals(publicBody)).toBe(true);expect(body.equals(distBody)).toBe(true);
   http.push({path,sha256:createHash('sha256').update(body).digest('hex'),bytes:body.length});
  })().catch(error=>{errors.push(String(error));}));
 });
 const version=`skill-version:gww:${fixture.id}`,idQuery=`id:"${version}"`;
 await page.goto('/?'+new URLSearchParams({view:'skills',skill:`skill:gww:${fixture.skill}`,sVersion:version,sq:idQuery}));
 await expect(page.locator('.skill-article')).toBeVisible({timeout:25000});
 const search=page.getByRole('textbox',{name:locale==='zh-TW'?'搜尋技能':'Search skills'});
 const rankInput=page.getByRole('spinbutton',{name:locale==='zh-TW'?'屬性等級':'Attribute rank',exact:true});
 const readings:unknown[]=[],queries:unknown[]=[];
 const readCondition=async(rank:number,stage:string,original=false,selected?:typeof durationWindowCases[number])=>{
  const english=locale==='en'||original,label=selected?(english?selected.label:selected.zhLabel):(english?'Maximum damage':'最大傷害');
  const growth=page.locator('.skill-growth');if(await growth.getAttribute('open')===null)await growth.locator(':scope > summary').click();
  const effect=page.locator('.skill-version-card .skill-effect').filter({has:page.getByText(label,{exact:true})});
   await expect(effect).toHaveCount(1);await expect(effect).toBeVisible();
  const target=effect.locator('.skill-condition'),expected=english?(selected||fixture).en:(selected||fixture).zh;
  await expect(target).toHaveText(expected);await target.scrollIntoViewIfNeeded();
  const number=effect.locator('.skill-effect-number > strong'),scopeCode=selected?'single':fixture.scope;
  await expect(number).toHaveText(String((selected||fixture).values[[0,12,15,20].indexOf(rank)]));
  const scope=locale==='zh-TW'?(scopeCode==='single'?'單次':'每次命中'):(scopeCode==='single'?'Single':'Per hit');
  const scopeText=effect.locator(':scope > div').first().locator('span');
  await expect(scopeText).toContainText(scope);
  const geometry=await target.evaluate(element=>{
   const box=element.getBoundingClientRect(),range=document.createRange();range.selectNodeContents(element);
   return {text:element.textContent,viewport:{width:innerWidth,height:innerHeight},documentWidth:document.documentElement.scrollWidth,
    box:{left:box.left,right:box.right,top:box.top,bottom:box.bottom},scrollWidth:element.scrollWidth,clientWidth:element.clientWidth,
    fragments:Array.from(range.getClientRects()).map(r=>({left:r.left,right:r.right,top:r.top,bottom:r.bottom}))};
  });
  expect(geometry.documentWidth).toBeLessThanOrEqual(321);expect(geometry.scrollWidth).toBeLessThanOrEqual(geometry.clientWidth+1);
  expect(geometry.fragments.length).toBeGreaterThan(0);
  for(const rect of [geometry.box,...geometry.fragments]){
   expect(rect.left).toBeGreaterThanOrEqual(-1);expect(rect.right).toBeLessThanOrEqual(321);
   expect(rect.top).toBeGreaterThanOrEqual(-1);expect(rect.bottom).toBeLessThanOrEqual(1001);
  }
  readings.push({role:selected?.role||'maximum',effectId:selected?.effect||'maximum',rank,stage,expected,geometry,
   actualValue:await number.textContent(),scope:scopeCode,actualScope:await scopeText.textContent()});
  if(selected&&locale==='zh-TW'&&stage==='restored'&&rank===20)
   await page.screenshot({path:testInfo.outputPath(`window-${fixture.id}-${selected.role}-zh-TW-320.png`),animations:'disabled'});
 };
 for(const [index,rank]of [0,12,15,20].entries()){
  await search.fill(idQuery);await expect(page.locator('.skill-article')).toHaveCount(1);
  await rankInput.fill(String(rank));await expect(rankInput).toHaveValue(String(rank));
  const selected=durationWindowCases.filter(row=>row.id===fixture.id);
  for(const row of [undefined,...selected])await readCondition(rank,'normal',false,row);
  if(locale==='zh-TW'){
   await page.getByRole('button',{name:'閱讀英文技能原文',exact:true}).click();
   for(const row of [undefined,...selected])await readCondition(rank,'original',true,row);
   await page.getByRole('button',{name:'閱讀中文技能說明',exact:true}).click();
   for(const row of [undefined,...selected])await readCondition(rank,'restored',false,row);
   if(rank===20)await page.screenshot({path:testInfo.outputPath(`maximum-cap-${fixture.id}-zh-TW-320.png`),animations:'disabled'});
  }
  for(const found of [false,true]){
   const scope=found?fixture.scope:fixture.scope==='single'?'per-hit':'single';
   const query=`${idQuery} effect:(label:"Maximum damage" metric:other unit:points scope:${scope} value=${fixture.values[index]})`;
   await search.fill(query);await expect(page.locator('.skill-result')).toHaveCount(found?1:0);
   await expect(page.locator('.skill-article')).toHaveCount(found?1:0);
   await expect(page.locator('.skill-query-error')).toHaveCount(0);
   expect(new URL(page.url()).searchParams.get('sq')).toBe(query);queries.push({role:'maximum',rank,query,found,actualResults:await page.locator('.skill-result').count()});
  }
  if(fixture.id===51838||fixture.id===253918)for(const found of [false,true]){
   const window=selected[0],scope=found?'single':'per-hit';
   const query=`${idQuery} effect:(label:"Duration" metric:duration unit:seconds scope:${scope} value=${window.values[index]})`;
   await search.fill(query);await expect(page.locator('.skill-result')).toHaveCount(found?1:0);
   await expect(page.locator('.skill-article')).toHaveCount(found?1:0);
   await expect(page.locator('.skill-query-error')).toHaveCount(0);
   expect(new URL(page.url()).searchParams.get('sq')).toBe(query);
   queries.push({role:'duration',rank,scope,value:window.values[index],query,found,actualResults:await page.locator('.skill-result').count()});
  }
  await expectSourcePersonalEmpty(page);
 }
 await Promise.all(pending);
 // 同一資源含工作者快取回應事件；逐份body核對，資源種類另去重。
 expect([...new Set(http.map(row=>row.path))].sort()).toEqual([...sourceDataPaths].sort());
 expect(page.workers().filter(worker=>sourceWorker(worker.url()))).toHaveLength(1);
 expect(writes).toEqual([]);expect(errors).toEqual([]);
 const evidenceFile=testInfo.outputPath('maximum-cap-evidence.json');
 writeFileSync(evidenceFile,JSON.stringify({id:fixture.id,locale,readings,queries,http,personalWrites:writes,errors},null,2)+'\n');
 await testInfo.attach('maximum-cap-evidence',{path:evidenceFile,contentType:'application/json'});
});
// ---- 句首時間窗口：固定秒數、成長秒數與同句觸發隔離 ----
const castWindowCases=[
 {id:14943,skill:14943,label:'Duration',zhLabel:'持續時間',oldScope:'per-second',values:[4,9,10,12]},
 {id:1541,skill:1541,label:'Duration',zhLabel:'持續時間',oldScope:'per-hit',values:[4,9,10,12]},
 {id:14644,skill:14644,label:'Duration',zhLabel:'持續時間',oldScope:'per-trigger',values:[20,20,20,20]},
 {id:2216,skill:2216,label:'Duration',zhLabel:'持續時間',oldScope:'per-trigger',values:[10,74,90,117]},
 {id:1742,skill:1742,label:'Duration',zhLabel:'持續時間',oldScope:'per-trigger',values:[5,5,5,5]},
 {id:51874,skill:51874,label:'Ward duration',zhLabel:'結界持續時間',oldScope:'per-trigger',values:[5,17,20,25]},
] as const;
for(const locale of ['zh-TW','en'] as const)for(const fixture of castWindowCases)test(`cast window ${fixture.id} isolates its seconds in ${locale}`,async({page,context},testInfo)=>{
 test.setTimeout(90000);await page.setViewportSize({width:320,height:1000});
 const writes:PersonalWrite[]=[],errors:string[]=[],http:{path:string;sha256:string;bytes:number}[]=[],pending:Promise<void>[]=[];
 await watchSourcePersonalWrites(context,locale,writes);page.on('pageerror',error=>errors.push(error.message));
 context.on('response',response=>{
  const path=new URL(response.url()).pathname;if(!sourceDataPaths.includes(path))return;
  pending.push((async()=>{
   expect(response.status()).toBe(200);const body=await response.body();
   expect(body.equals(readFileSync('public'+path))).toBe(true);expect(body.equals(readFileSync('dist'+path))).toBe(true);
   http.push({path,sha256:createHash('sha256').update(body).digest('hex'),bytes:body.length});
  })().catch(error=>{errors.push(String(error));}));
 });
 const version=`skill-version:gww:${fixture.id}`,idQuery=`id:"${version}"`;
 await page.goto('/?'+new URLSearchParams({view:'skills',skill:`skill:gww:${fixture.skill}`,sVersion:version,sq:idQuery}));
 await expect(page.locator('.skill-article')).toBeVisible({timeout:25000});
 const search=page.getByRole('textbox',{name:locale==='zh-TW'?'搜尋技能':'Search skills'});
 const rankInput=page.getByRole('spinbutton',{name:locale==='zh-TW'?'屬性等級':'Attribute rank',exact:true});
 const readings:unknown[]=[],queries:unknown[]=[];
 const readWindow=async(rank:number,stage:string,original=false)=>{
  const growth=page.locator('.skill-growth');if(await growth.getAttribute('open')===null)await growth.locator(':scope > summary').click();
  const label=locale==='en'||original?fixture.label:fixture.zhLabel,value=String(fixture.values[[0,12,15,20].indexOf(rank)]);
  const effect=page.locator('.skill-version-card .skill-effect').filter({has:page.getByText(label,{exact:true})})
   .filter({has:page.locator('.skill-effect-number > strong',{hasText:new RegExp(`^${value}$`)})})
   .filter({has:page.locator('.skill-condition')});
  await expect(effect).toHaveCount(1);
  const scope=effect.locator(':scope > div').first().locator('span');await expect(scope).toContainText(locale==='zh-TW'?'單次':'Single');
  await expect(effect.locator('.skill-effect-number > strong')).toHaveText(value);
  await expect(effect.locator('.skill-condition')).not.toBeEmpty();
   const condition=effect.locator('.skill-condition');
   await expect(condition).toBeVisible();
   await condition.evaluate(element=>element.closest('.feature-page')!.scrollBy({top:element.getBoundingClientRect().bottom-900,behavior:'instant'}));
   const conditionEnd=await condition.evaluate(element=>{
    const range=document.createRange();range.selectNodeContents(element);const box=[...range.getClientRects()].at(-1)!;
    return {left:box.left,right:box.right,top:box.top,bottom:box.bottom};
   });
   expect(conditionEnd.left).toBeGreaterThanOrEqual(-1);expect(conditionEnd.right).toBeLessThanOrEqual(321);
   expect(conditionEnd.top).toBeGreaterThanOrEqual(150);expect(conditionEnd.bottom).toBeLessThanOrEqual(1001);
   await effect.evaluate(element=>element.closest('.feature-page')!.scrollBy({top:element.getBoundingClientRect().top-160,behavior:'instant'}));
  const geometry=await effect.evaluate(element=>{
    const header=element.firstElementChild!.getBoundingClientRect(),number=element.querySelector('.skill-effect-number')!.getBoundingClientRect();
    const box={left:Math.min(header.left,number.left),right:Math.max(header.right,number.right),top:Math.min(header.top,number.top),bottom:Math.max(header.bottom,number.bottom)};
    const effectBox=element.getBoundingClientRect();return {...box,effectBounds:{left:effectBox.left,right:effectBox.right,top:effectBox.top,bottom:effectBox.bottom},
    viewport:{width:innerWidth,height:innerHeight},documentWidth:document.documentElement.scrollWidth,
    scrollWidth:element.scrollWidth,clientWidth:element.clientWidth};
  });
  expect(geometry.documentWidth).toBeLessThanOrEqual(321);expect(geometry.scrollWidth).toBeLessThanOrEqual(geometry.clientWidth+1);
  expect(geometry.left).toBeGreaterThanOrEqual(-1);expect(geometry.right).toBeLessThanOrEqual(321);
  expect(geometry.top).toBeGreaterThanOrEqual(150);expect(geometry.bottom).toBeLessThanOrEqual(1001);
  readings.push({rank,actualRank:Number(await rankInput.inputValue()),stage,label,actualValue:await effect.locator('.skill-effect-number > strong').textContent(),
    actualScope:await scope.textContent(),condition:await condition.textContent(),geometry,conditionEnd});
  if(locale==='zh-TW'&&stage==='restored'&&rank===20)await page.screenshot({path:testInfo.outputPath(`cast-window-${fixture.id}-320.png`),animations:'disabled'});
 };
 for(const [index,rank]of [0,12,15,20].entries()){
   await search.fill(idQuery);await expect(page.locator('.skill-article')).toHaveCount(1);
   await expect(page.locator('.skill-effect.is-match')).toHaveCount(0);
   await rankInput.fill(String(rank));await expect(rankInput).toHaveValue(String(rank));
  await readWindow(rank,'normal');
  if(locale==='zh-TW'){
   await page.getByRole('button',{name:'閱讀英文技能原文',exact:true}).click();await readWindow(rank,'original',true);
   await page.getByRole('button',{name:'閱讀中文技能說明',exact:true}).click();await readWindow(rank,'restored');
  }
  for(const found of [false,true]){
   const scope=found?'single':fixture.oldScope,query=`${idQuery} effect:(label:"${fixture.label}" metric:duration unit:seconds scope:${scope} value=${fixture.values[index]})`;
   await search.fill(query);await expect(page.locator('.skill-result')).toHaveCount(found?1:0);await expect(page.locator('.skill-article')).toHaveCount(found?1:0);
   await expect(page.locator('.skill-query-error')).toHaveCount(0);expect(new URL(page.url()).searchParams.get('sq')).toBe(query);
   queries.push({rank,scope,value:fixture.values[index],query,found,actualResults:await page.locator('.skill-result').count()});
  }
  await expectSourcePersonalEmpty(page);
 }
 await Promise.all(pending);expect([...new Set(http.map(row=>row.path))].sort()).toEqual([...sourceDataPaths].sort());
 expect(page.workers().filter(worker=>sourceWorker(worker.url()))).toHaveLength(1);expect(writes).toEqual([]);expect(errors).toEqual([]);
 const file=testInfo.outputPath('cast-window-evidence.json');
 writeFileSync(file,JSON.stringify({id:fixture.id,locale,readings,queries,http,personalWrites:writes,errors},null,2)+'\n');
 await testInfo.attach('cast-window-evidence',{path:file,contentType:'application/json'});
});
test('resource ranges accept scientific notation without losing the page',async({page})=>{
 test.setTimeout(90000);
 const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('/?view=skills&sq=名称:"Distracting Shot"');
 await expect(page.locator('.skill-result')).toHaveCount(1,{timeout:25000});
 await page.locator('.skill-filter-panel > summary').click();
 await page.locator('.skill-resource-ranges > summary').click();
 const minimum=page.getByRole('spinbutton',{name:'能量 最低',exact:true});
 await minimum.fill('1e-7');
 await expect(minimum).toHaveValue('1e-7');
 await expect(page.locator('.skill-result')).toHaveCount(1);
 await minimum.fill('1e21');
 await expect(page.locator('.skill-result')).toHaveCount(0);
 await page.reload();
 await expect(page.getByRole('heading',{name:'職業技能',exact:true})).toBeVisible({timeout:25000});
 await expect(page.locator('.skill-result')).toHaveCount(0);
 expect(errors).toEqual([]);
});
test('skill acquisition opens the requested normal quest after browsing hard mode',async({page})=>{
 test.setTimeout(90000);
 await page.goto('/?view=skills&qMode=hard&sq=名称:"Healing Signet"');
 await expect(page.locator('.skill-acquisition')).toBeVisible({timeout:25000});
 await page.locator('.skill-acquisition-links').first().getByRole('button',{name:'任務攻略 · 戰士的考驗',exact:true}).click();
 await expect(page.locator('.quest-title')).toContainText('Warrior Test');
 await expect(page.getByRole('combobox',{name:'任務難度'})).toHaveAttribute('data-value','normal');
 await expect(page).toHaveURL(/quest=quest%3Agww%3A11772(?:&|$)/);
});
for(const locale of ['zh-TW','en'] as const)test(`Hunting acquisition preserves both named quest routes and defers quest data in ${locale}`,async({page,context})=>{
 test.setTimeout(90000);
 const questPaths=['/data/quests.json','/data/i18n/en/quests.json','/data/i18n/zh-TW/quests.json'];
 const questRequests:string[]=[];
 context.on('request',request=>{const path=new URL(request.url()).pathname;if(questPaths.includes(path))questRequests.push(path);});
 await page.addInitScript(value=>localStorage.setItem('mappingout.locale',value),locale);
 const skillUrl='/?'+new URLSearchParams({view:'skills',skill:'skill:gww:4067',sVersion:'skill-version:gww:4067',sq:'id:"skill-version:gww:4067"',qMode:'hard',qChapter:'prophecies',qKind:'mission',qRegion:'Ascalon',qStatus:'completed',qq:'Warrior Test'});
 await page.goto(skillUrl);
 await expect(page.locator('.skill-article')).toBeVisible({timeout:25000});
 const source=page.locator('.skill-acquisition > div').nth(10);
 await expect(source.locator('p')).toHaveText(locale==='zh-TW'?'The Enforcer（拉喀的牢籠，僅在「獵殺夏爾」任務期間）':"The Enforcer (Rragar's Menagerie, only during The Hunting of the Charr)");
 const prefix=locale==='zh-TW'?'任務攻略':'Quest guides';
 const routes=[{questId:'quest:gww:67860',name:locale==='zh-TW'?'拉喀的牢籠':"Rragar's Menagerie",english:"Rragar's Menagerie"},{questId:'quest:gww:67244',name:locale==='zh-TW'?'獵殺夏爾':'The Hunting of the Charr',english:'The Hunting of the Charr'}];
 for(const target of routes)await expect(source.getByRole('button',{name:`${prefix} · ${target.name}`,exact:true})).toBeVisible();
 await expect(source.getByRole('button',{name:new RegExp(`^${prefix} · `)})).toHaveCount(2);
 expect(questRequests).toEqual([]);
 if(locale==='zh-TW'){
  await page.getByRole('button',{name:'閱讀英文技能原文',exact:true}).click();
  for(const target of routes)await expect(source.getByRole('button',{name:`任務攻略 · ${target.english}`,exact:true})).toBeVisible();
  await expect(source.getByRole('button',{name:'任務攻略 · 獵殺夏爾',exact:true})).toHaveCount(0);
  expect(questRequests).toEqual([]);
  await page.getByRole('button',{name:'閱讀中文技能說明',exact:true}).click();
  for(const target of routes)await expect(source.getByRole('button',{name:`任務攻略 · ${target.name}`,exact:true})).toBeVisible();
 }
 for(const [index,target]of routes.entries()){
  if(index>0){await page.goto(skillUrl);await expect(source.getByRole('button',{name:`${prefix} · ${target.name}`,exact:true})).toBeVisible({timeout:25000});}
  await source.getByRole('button',{name:`${prefix} · ${target.name}`,exact:true}).click();
  await expect(page.locator('.quest-title')).toContainText(target.english);
  expect(new URL(page.url()).searchParams.get('quest')).toBe(target.questId);
  await expect(page.getByRole('combobox',{name:locale==='zh-TW'?'任務難度':'Difficulty',exact:true})).toHaveAttribute('data-value','normal');
  const params=new URL(page.url()).searchParams;
  expect(params.get('view')).toBe('quests');expect(params.get('qChapter')).toBe('all');
  for(const key of ['qMode','qKind','qRegion','qStatus','qq'])expect(params.has(key)).toBe(false);
  await expect.poll(()=>[...new Set(questRequests)].sort()).toEqual([...questPaths].sort());
 }
});
test('legacy questId-only skill resources keep the generic quest button',async({page,context})=>{
 test.setTimeout(90000);
 // 仅在本用例响应中移除新链接，并同步语言包身份；磁盘资料保持真实版本。
 const response=await page.request.get('/data/skills.json');expect(response.ok()).toBe(true);
 const jsonBody=await response.json() as SkillCatalog;
 const source=jsonBody.skills.find(skill=>skill.id==='skill:gww:4146')!.variants.find(variant=>variant.id==='skill-version:gww:4146')!.acquisition[0];
 delete (source as {questLinks?:unknown}).questLinks;source.questId='quest:gww:11772';
 const body=JSON.stringify(jsonBody),sourceHash=createHash('sha256').update(body).digest('hex');
 await context.route('**/data/skills.json',route=>route.fulfill({status:200,contentType:'application/json',body}));
 await context.route(/\/data\/i18n\/(?:en|zh-TW)\/skills\.json(?:\?|$)/,async route=>{
  const response=await route.fetch(),jsonBody=await response.json();jsonBody.sourceHash=sourceHash;
  await route.fulfill({response,json:jsonBody});
 });
 await page.goto('/?view=skills&qMode=hard&sq=名称:"Healing Signet"');
 const links=page.locator('.skill-acquisition-links').first();
 await expect(links.getByRole('button',{name:'任務攻略',exact:true})).toBeVisible({timeout:25000});
 await expect(links.getByRole('button',{name:'任務攻略 · 戰士的考驗',exact:true})).toHaveCount(0);
 await links.getByRole('button',{name:'任務攻略',exact:true}).click();
 await expect(page.locator('.quest-title')).toContainText('Warrior Test');
 expect(new URL(page.url()).searchParams.get('quest')).toBe('quest:gww:11772');
 await expect(page.getByRole('combobox',{name:'任務難度',exact:true})).toHaveAttribute('data-value','normal');
});
test('signed armor penalties remain negative in effects and numeric searches',async({page})=>{
 await page.goto('/?view=skills&sq=名称:"Healing Signet" 护甲<=-40');
 await expect(page.locator('.skill-result')).toHaveCount(1);
 await expect(page.locator('.skill-effect-number').filter({hasText:'-40'})).toBeVisible();
});
test('skill tab searches names, numeric effects and restores share links',async({page})=>{
 test.setTimeout(90000);
 await page.goto('/?view=skills&sq="Healing Signet"');
 await expect(page.getByRole('heading',{name:'職業技能',exact:true})).toBeVisible({timeout:25000});
 await expect(page.locator('.skill-article')).toContainText('Healing Signet');
 await page.getByRole('textbox',{name:'搜尋技能'}).fill('名称:"Healing Signet" 治疗>=150');
 await expect(page.locator('.skill-result')).toHaveCount(1);
 await page.getByRole('spinbutton',{name:'屬性等級'}).fill('0');
 await expect(page.locator('.skill-result')).toHaveCount(0);
 await page.getByRole('spinbutton',{name:'屬性等級'}).fill('12');
 await expect(page.locator('.skill-result')).toHaveCount(1);
 await page.reload();
 await expect(page.getByRole('textbox',{name:'搜尋技能'})).toHaveValue('名称:"Healing Signet" 治疗>=150');
 await expect(page.locator('.skill-result')).toHaveCount(1);
});
test('skill version comparison and syntax errors are explicit',async({page})=>{
 await page.goto('/?view=skills&sq=Empathy');
 await expect(page.locator('.skill-article')).toContainText('Empathy');
 await page.locator('.skill-result').first().click();
 await page.getByRole('checkbox',{name:'對照 PvE／PvP'}).check();
 await expect(page.locator('.skill-version-card')).toHaveCount(2);
 await page.getByRole('textbox',{name:'搜尋技能'}).fill('energy<=');
 await expect(page.locator('.skill-query-error')).toBeVisible();
 await page.getByRole('textbox',{name:'搜尋技能'}).fill('版本:PvP 名稱:Empathy');
 await expect(page.locator('.skill-result')).toHaveCount(1);
 await page.getByRole('checkbox',{name:'對照 PvE／PvP'}).uncheck();
 await expect(page.locator('.skill-version-card')).toHaveAttribute('aria-label',/^pvp$/i);
 await expect(page.locator('.skill-result')).toContainText('PvP');
});
test('Wiki resource icons and all menus use local themed controls',async({page})=>{
 await page.goto('/?view=skills&sq=名称:"Distracting Shot"');
 await expect(page.locator('.skill-article')).toContainText('Distracting Shot');
 await expect(page.locator('.skill-article .skill-resources img')).toHaveCount(3);
 const icons=await page.locator('.skill-article .skill-resources img').evaluateAll(images=>images.map(image=>({loaded:(image as HTMLImageElement).naturalWidth>0,src:image.getAttribute('src')})));
 expect(icons.every(icon=>icon.loaded&&icon.src?.includes('assets/skill-resources/'))).toBe(true);
 expect(await page.locator('select').count()).toBe(0);
 await selectOption(page.getByRole('combobox',{name:'技能版本'}),'pvp');
 await expect(page.locator('.skill-result')).toHaveCount(1);
});
test('visited skill details and icons remain usable offline',async({page,context})=>{
 test.setTimeout(90000);
 await page.setViewportSize({width:390,height:844});
 await page.goto('/?view=skills&sq="Healing Signet"');
 await expect(page.locator('.skill-article')).toBeVisible({timeout:25000});
 await page.evaluate(async()=>{await navigator.serviceWorker.ready;if(!navigator.serviceWorker.controller)await new Promise<void>(resolve=>navigator.serviceWorker.addEventListener('controllerchange',()=>resolve(),{once:true}));});
 await page.getByRole('textbox',{name:'搜尋技能'}).fill('名称:"Resurrection Signet"');
 await expect(page.locator('.skill-result')).toHaveCount(1);await page.locator('.skill-result').click();
 await expect.poll(()=>page.locator('.skill-article .skill-portrait').evaluate(image=>(image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
 await context.setOffline(true);
 await page.reload();
 await expect(page.locator('.skill-article')).toContainText('Resurrection Signet');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(390);
 expect(await page.locator('.skill-article .skill-portrait').evaluate(image=>(image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
});
test('missing legacy skill resources allow other tabs and a successful retry',async({page})=>{
 test.setTimeout(90000);
 await page.context().route('**/data/skills.json',route=>route.fulfill({status:404,body:'missing'}));
 await page.goto('/?view=skills');await expect(page.getByRole('alert')).toBeVisible();
 await expect(page.getByText('技能資料未安裝；請更新離線資源後重試。')).toBeVisible();
 await page.getByRole('button',{name:'世界地圖',exact:true}).click();await expect(page.locator('.map-panel')).toBeVisible();
 await page.context().unroute('**/data/skills.json');await page.getByRole('button',{name:'職業技能',exact:true}).click();
 await expect(page.getByRole('heading',{name:'職業技能',exact:true})).toBeVisible({timeout:25000});
});

// ---- 真實worker：雙語取得索引不越過正文或版本邊界 ----
type SourceLocale='zh-TW'|'en';
type SourceCase={name:string;variant:string;predicate:string;found:boolean};
type PersonalWrite={operation:string;url:string};
const sourceWorker=(url:string)=>/^\/build\/content\.worker-[^/]+\.js$/.test(new URL(url).pathname);
const sourceDataPaths=['catalog','skills'].flatMap(dataset=>['/data/'+dataset+'.json','/data/i18n/en/'+dataset+'.json','/data/i18n/zh-TW/'+dataset+'.json']);
const sourceFixtures=[
 {id:'brawling',skill:'skill:gww:63119',version:'skill-version:gww:63119',titles:{'zh-TW':'Brawling Headbutt',en:'Brawling Headbutt'},acquisition:{'zh-TW':'打小丑（由甘拿的佔領地的基羅伊石族提供）',en:"Punch the Clown (from Kilroy Stonekin in Gunnar's Hold)"},cases:[
  {name:'Chinese acquisition area',variant:'skill-version:gww:63119',predicate:'source:"基羅伊石族"',found:true},
  {name:'English acquisition area',variant:'skill-version:gww:63119',predicate:'source:"Kilroy Stonekin"',found:true},
  {name:'English body in general search',variant:'skill-version:gww:63119',predicate:'"headbutt target touched foe"',found:true},
  {name:'English body excluded from source',variant:'skill-version:gww:63119',predicate:'source:"headbutt target touched foe"',found:false},
  {name:'Chinese body in general search',variant:'skill-version:gww:63119',predicate:'"以頭槌攻擊接觸範圍內的目標敵人"',found:true},
  {name:'Chinese body excluded from source',variant:'skill-version:gww:63119',predicate:'source:"以頭槌攻擊接觸範圍內的目標敵人"',found:false},
 ] as SourceCase[]},
 {id:'charm',skill:'skill:gww:1490',version:'skill-version:gww:227503',titles:{'zh-TW':'迷魅動物',en:'Charm Animal'},acquisition:{'zh-TW':'這是 Codex 競技場中少數的永久技能之一。',en:'This is one of the few permanent skills available in the Codex Arena.'},cases:[
  {name:'Codex acquisition on its own variant',variant:'skill-version:gww:227503',predicate:'source:"Charm Animal (Codex)"',found:true},
  {name:'Codex acquisition excluded from normal variant',variant:'skill-version:gww:1490',predicate:'source:"Charm Animal (Codex)"',found:false},
 ] as SourceCase[]},
];
async function watchSourcePersonalWrites(context:BrowserContext,locale:SourceLocale,events:PersonalWrite[]){
 await context.exposeBinding('__sourceRecordWrite',(_source,event:PersonalWrite)=>events.push(event));
 await context.addInitScript(loc=>{
  localStorage.setItem('mappingout.locale',loc);
  const state=window as unknown as {__sourcePersonalWrites:PersonalWrite[];__sourceRecordWrite:(event:PersonalWrite)=>Promise<unknown>};
  state.__sourcePersonalWrites=[];
  const report=(operation:string)=>{const event={operation,url:location.href};state.__sourcePersonalWrites.push(event);void state.__sourceRecordWrite(event).catch(()=>{});};
  for(const method of ['add','put','delete','clear'] as const){
   const original=IDBObjectStore.prototype[method];
   Object.defineProperty(IDBObjectStore.prototype,method,{configurable:true,writable:true,value:function(this:IDBObjectStore,...args:unknown[]){if(this.name==='personal'&&this.transaction.db.name==='mappingout')report(method);return Reflect.apply(original,this,args);}});
  }
  const transaction=IDBDatabase.prototype.transaction;
  Object.defineProperty(IDBDatabase.prototype,'transaction',{configurable:true,writable:true,value:function(this:IDBDatabase,stores:string|string[],mode?:IDBTransactionMode,...args:unknown[]){if(this.name==='mappingout'&&(typeof stores==='string'?[stores]:Array.from(stores)).includes('personal')&&mode==='readwrite')report('readwrite-transaction');return Reflect.apply(transaction,this,[stores,mode,...args]);}});
  const remove=IDBFactory.prototype.deleteDatabase;
  Object.defineProperty(IDBFactory.prototype,'deleteDatabase',{configurable:true,writable:true,value:function(this:IDBFactory,name:string,...args:unknown[]){if(name==='mappingout')report('delete-database');return Reflect.apply(remove,this,[name,...args]);}});
 },locale);
}
async function expectSourcePersonalEmpty(page:Page){
 await expect.poll(()=>page.evaluate(async()=>(await indexedDB.databases()).some(db=>db.name==='mappingout'&&db.version===3))).toBe(true);
 const snapshot=await page.evaluate(async()=>{
  const info=(await indexedDB.databases()).find(db=>db.name==='mappingout');
  if(!info)return {databaseExists:false,version:null,keys:[],values:[]};
  return new Promise((resolve,reject)=>{
   const request=indexedDB.open('mappingout',3);request.onerror=()=>reject(request.error);
   request.onsuccess=()=>{const db=request.result,tx=db.transaction('personal','readonly'),store=tx.objectStore('personal'),keys=store.getAllKeys(),values=store.getAll();tx.oncomplete=()=>{db.close();resolve({databaseExists:true,version:db.version,keys:keys.result,values:values.result});};tx.onerror=()=>{db.close();reject(tx.error);};};
  });
 });
 expect(snapshot).toEqual({databaseExists:true,version:3,keys:[],values:[]});
 expect(await page.evaluate(()=>(window as unknown as {__sourcePersonalWrites:PersonalWrite[]}).__sourcePersonalWrites)).toEqual([]);
}
test.describe('bilingual acquisition source search with the real content worker',()=>{
 test.use({serviceWorkers:'block'});
 for(const locale of ['zh-TW','en'] as const)test(`source search respects body and variant boundaries in ${locale}`,async({page,context})=>{
  test.setTimeout(90000);
  const writes:PersonalWrite[]=[],pageErrors:string[]=[],workers:{fixture:string;url:string}[]=[],dataRequests:{fixture:string;path:string}[]=[];
  let fixtureId='';
  await watchSourcePersonalWrites(context,locale,writes);
  await page.setViewportSize({width:320,height:1000});
  page.on('pageerror',error=>pageErrors.push(error.message));
  page.on('worker',worker=>workers.push({fixture:fixtureId,url:worker.url()}));
  context.on('request',request=>{const path=new URL(request.url()).pathname;if(/^\/data\/(?:i18n\/(?:en|zh-TW)\/)?(?:catalog|armor|skills|calendar|quests)\.json$/.test(path))dataRequests.push({fixture:fixtureId,path});});
  for(const fixture of sourceFixtures){
   fixtureId=fixture.id;
   await page.goto('/?'+new URLSearchParams({view:'skills',skill:fixture.skill,sVersion:fixture.version}));
   const search=page.locator('.skill-search input');
   await expect(search).toBeVisible();
   await expect.poll(()=>page.workers().filter(worker=>sourceWorker(worker.url())).length).toBe(1);
   await expectSourcePersonalEmpty(page);
   for(const target of fixture.cases)await test.step(target.name,async()=>{
    const toggle=page.locator('.skill-result-heading > button');if(await toggle.getAttribute('aria-expanded')==='false')await toggle.click();
    const control='id:'+JSON.stringify(target.found?'skill-version:source-regression-no-match':target.variant),oppositeCount=target.found?0:1;
    await search.fill(control);
    await expect(page.locator('.skill-result')).toHaveCount(oppositeCount);
    await expect(page.locator('.skill-article')).toHaveCount(oppositeCount);
    const query='id:'+JSON.stringify(target.variant)+' '+target.predicate;
    await search.fill(query);
    await expect(search).toHaveValue(query);
    await expect(page.locator('.skill-result')).toHaveCount(target.found?1:0);
    await expect(page.locator('.skill-article')).toHaveCount(target.found?1:0);
    await expect(page.locator('.skill-query-error')).toHaveCount(0);
    expect(new URL(page.url()).searchParams.get('sq')).toBe(query);
    if(target.found){
     const article=page.locator('.skill-article'),active=page.locator('.skill-result.selected[aria-pressed="true"]');
     await expect(article.locator('#skill-title')).toHaveText(fixture.titles[locale]);
     await expect(active).toHaveCount(1);await expect(active.locator('strong')).toHaveText(fixture.titles[locale]);
     await expect(article.locator('.skill-version-card')).toHaveCount(1);
     await expect(article.locator('.skill-acquisition > div').first().locator(':scope > p')).toHaveText(fixture.acquisition[locale]);
     if(fixture.id==='charm'){
      await expect(article.locator('.skill-detail-controls > .select-trigger')).toHaveAttribute('data-value',target.variant);
      await expect(article.locator('.skill-version-card')).toHaveAttribute('aria-label','PvP · Codex');
     }
    }else{
     await expect(page.locator('#skill-title')).toHaveCount(0);
     await expect(page.locator('.skill-layout > .skill-empty')).toBeVisible();
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
    expect(page.workers().filter(worker=>sourceWorker(worker.url()))).toHaveLength(1);
    await expectSourcePersonalEmpty(page);
   });
   expect(workers.filter(worker=>worker.fixture===fixture.id&&sourceWorker(worker.url))).toHaveLength(1);
   expect(dataRequests.filter(request=>request.fixture===fixture.id).map(request=>request.path).sort()).toEqual([...sourceDataPaths].sort());
  }
  await expectSourcePersonalEmpty(page);
  expect(writes).toEqual([]);expect(pageErrors).toEqual([]);
 });
});

// ---- 第64輪：完整來源與冷卻狀態 ----
test.describe('complete fixed effect context through the real worker',()=>{
 test.use({serviceWorkers:'block'});
 for(const locale of ['zh-TW','en'] as const)test(`Enraged Lunge complete fixed context in ${locale}`,async({page,context},testInfo)=>{
  test.setTimeout(90000);
  const en='Your animal companion attempts an Enraged Lunge that deals +3…19…23 damage (maximum bonus 60) for each recharging Beast Mastery skill';
  const zh='你的動物夥伴會嘗試使用 Enraged Lunge；你每有一個正在冷卻的野獸支配技能，此攻擊便額外造成 +3…19…23 點傷害，總傷害加成最高為 60。';
  const prefix='skills/skill:gww:2569/variants/skill-version:gww:215073/effects/';
  const keys=[prefix+'growth:0:var1/condition',prefix+'fixed:1/condition',prefix+'fixed:1/label'];
  const writes:PersonalWrite[]=[],errors:string[]=[],http:{path:string;sha256:string;bytes:number}[]=[],pending:Promise<void>[]=[],readings:unknown[]=[],queries:unknown[]=[],images:unknown[]=[];
  await watchSourcePersonalWrites(context,locale,writes);
  page.on('pageerror',error=>errors.push(error.message));
  context.on('response',response=>{
   const path=new URL(response.url()).pathname;if(!sourceDataPaths.includes(path))return;
   pending.push((async()=>{
    expect(response.status()).toBe(200);const body=await response.body();expect(body.equals(readFileSync('public'+path))).toBe(true);expect(body.equals(readFileSync('dist'+path))).toBe(true);
    http.push({path,sha256:createHash('sha256').update(body).digest('hex'),bytes:body.length});
    if(path.includes('/i18n/')){
     const pack=JSON.parse(body.toString('utf8'));const expected=path.includes('/en/')?en:zh;
     if(path.endsWith('/skills.json'))for(const key of keys)expect(pack.fields[key]).toBe(expected);
    }
   })().catch(error=>{errors.push(String(error));}));
  });
  const idQuery='id:"skill-version:gww:215073"';
  await page.goto('/?'+new URLSearchParams({view:'skills',skill:'skill:gww:2569',sVersion:'skill-version:gww:215073',sq:idQuery,sRank:'12'}));
  await expect(page.locator('.skill-article')).toBeVisible({timeout:25000});await expectSourcePersonalEmpty(page);
  const search=page.locator('.skill-search input');
  // 標籤索引包含目前語言與英文原文；英文投影不載入中文標籤。
  const predicates=[['effect:(label:'+JSON.stringify(zh)+')',locale==='zh-TW'],['effect:(label:'+JSON.stringify(en)+')',true],['effect:(label:"◆")',false],['effect:(label:"充電")',false]] as const;
  for(const [predicate,found]of predicates){
   const baseline=found?'id:"skill-version:pass64-no-match"':idQuery;
   await search.fill(baseline);await expect(page.locator('.skill-result')).toHaveCount(found?0:1);
   const query=idQuery+' '+predicate;await search.fill(query);await expect(page.locator('.skill-result')).toHaveCount(found?1:0);await expect(page.locator('.skill-article')).toHaveCount(found?1:0);
   expect(new URL(page.url()).searchParams.get('sq')).toBe(query);queries.push({query,found,actual:await page.locator('.skill-result').count()});
  }
  await search.fill(idQuery);await expect(page.locator('.skill-result')).toHaveCount(1);await expect(page.locator('.skill-article')).toBeVisible();
  const growth=page.locator('.skill-growth');if(await growth.getAttribute('open')===null)await growth.locator(':scope > summary').click();
  const cards=page.locator('.skill-effect');await expect(cards).toHaveCount(2);
  for(const mode of locale==='zh-TW'?['localized','original'] as const:['localized'] as const){
   if(mode==='original')await page.getByRole('button',{name:'閱讀英文技能原文',exact:true}).click();
   const expected=mode==='original'||locale==='en'?en:zh;
   await expect(cards.nth(0).locator('.skill-condition')).toHaveText(expected);
   await expect(cards.nth(1).locator('.skill-condition')).toHaveText(expected);
   const label=cards.nth(1).locator(':scope > div > strong').first();await expect(label).toHaveText(expected);
   await expect(cards.nth(0).locator('.skill-effect-number > strong')).toHaveText('19');await expect(cards.nth(1).locator('.skill-effect-number > strong')).toHaveText('60');
   for(const width of [1440,390,320])for(const locator of [label,cards.nth(0).locator('.skill-condition'),cards.nth(1).locator('.skill-condition')]){
    await page.setViewportSize({width,height:1000});await locator.scrollIntoViewIfNeeded();
    const measured=await locator.evaluate(element=>{
     const scroll=element.closest('.feature-page') as HTMLElement,range=document.createRange();range.selectNodeContents(element);const last=[...range.getClientRects()].at(-1)!;
     scroll.scrollBy({top:Math.max(0,last.bottom-Math.min(innerHeight,scroll.getBoundingClientRect().bottom)+12),behavior:'instant'});
     const bound=scroll.getBoundingClientRect(),lines=[...range.getClientRects()];return {width:innerWidth,documentWidth:document.documentElement.scrollWidth,overflow:element.scrollWidth>element.clientWidth+1,linesInside:lines.every(r=>r.left>=Math.max(0,bound.left)-1&&r.right<=Math.min(innerWidth,bound.right)+1),tailInside:lines.at(-1)!.bottom<=Math.min(innerHeight,bound.bottom)+1&&lines.at(-1)!.top>=Math.max(0,bound.top)-1};
    });
    expect(measured).toEqual({width,documentWidth:width,overflow:false,linesInside:true,tailInside:true});readings.push({mode,expected,actual:await locator.textContent(),geometry:measured});
   }
   const file=`pass64-enraged-${locale}-${mode}-320.png`,path=testInfo.outputPath(file);await page.screenshot({path,animations:'disabled'});const data=readFileSync(path);images.push({path,file,sha256:createHash('sha256').update(data).digest('hex')});await testInfo.attach(file,{path,contentType:'image/png'});
  }
  if(locale==='zh-TW'){await page.getByRole('button',{name:'閱讀中文技能說明',exact:true}).click();await expect(cards.nth(1).locator('.skill-condition')).toHaveText(zh);}
  await Promise.all(pending);await expectSourcePersonalEmpty(page);expect(writes).toEqual([]);expect(errors).toEqual([]);expect(page.workers().filter(item=>sourceWorker(item.url()))).toHaveLength(1);expect(http.map(x=>x.path).sort()).toEqual([...sourceDataPaths].sort());
  const path=testInfo.outputPath('pass64-context-evidence.json');writeFileSync(path,JSON.stringify({version:1,pass:64,locale,keys,en,zh,queries,readings,images,http,writes,errors,workers:page.workers().map(w=>w.url())},null,2)+'\n');await testInfo.attach('pass64-context-evidence',{path,contentType:'application/json'});
 });
});
