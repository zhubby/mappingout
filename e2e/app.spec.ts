/**
 * [INPUT]: 依赖生产网页、地图数据和共用菜单操作。
 * [OUTPUT]: 驗證職業圖例、地圖篩選、探索版本名稱、NPC 掉落條件與離線互動。
 * [POS]: 地圖瀏覽器回歸；版本身份、雙語搜尋及掉落展示保持零個人寫入。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import {selectOption} from './select';
import { expect, test, type BrowserContext, type Page } from '@playwright/test';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';

async function expectOriginalName(page:Page,name:string) {
  const source=page.locator('.detail-scroll .original-content');
  await source.locator(':scope > summary').click();
  await expect(source.locator('pre')).toContainText('"englishName": "'+name+'"');
  await source.locator(':scope > summary').click();
  await expect(page.locator('.detail-scroll .english-name')).toHaveCount(0);
}


test('skill markers match all ten professions and keep their collapsed legend available offline on mobile', async ({ page, context, request }, testInfo) => {
  await page.setViewportSize({width:1440, height:900});
  const catalog = await (await request.get('/data/catalog.json')).json();
  const chinese = await (await request.get('/data/i18n/zh-TW/catalog.json')).json();
  const skills = new Map<string, Set<number>>();
  for (const entry of catalog.records.filter((entry: any) => entry.kind === 'skill')) {
    const name = chinese.fields[`records/${entry.id}/name`];
    const professions = skills.get(name) ?? new Set<number>();
    professions.add(entry.profession);
    skills.set(name, professions);
  }
  await page.goto('/?kind=skill&region=3%3A3&map=3%3A3');
  await expect(page.locator('.atlas-marker.skill').first()).toBeVisible();
  const markers = await page.locator('.atlas-marker.skill').evaluateAll(elements => elements.map(element => ({ name: element.getAttribute('aria-label')!.replace(/^技能：/, ''), profession: Number((element as HTMLElement).dataset.profession) })));
  expect([...new Set(markers.map(marker => marker.profession))].sort((a, b) => a - b)).toEqual([1,2,3,4,5,6,7,8,9,10]);
  for (const marker of markers) expect(skills.get(marker.name), marker.name).toContain(marker.profession);
  await page.waitForFunction(() => Array.from(document.querySelectorAll<HTMLImageElement>('.atlas-marker.skill img')).every(image => image.complete && image.naturalWidth > 0));
  const toggle = page.getByRole('button', { name: /技能點 · 職業圖例/ });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('.profession-legend-items')).toBeHidden();
  await expect(page.locator('.map-heading .profession-legend-toggle')).toHaveCount(1);
  await expect(page.getByText('原始地圖 · 地標已核對', {exact:true})).toHaveCount(0);
  await expect(toggle).toHaveText('');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('.profession-legend-items li')).toHaveCount(10);
  await page.screenshot({path:testInfo.outputPath('profession-legend-desktop.png'), animations:'disabled'});
  await page.keyboard.press('Escape');
  await expect(page.locator('.profession-legend-items')).toBeHidden();
  await expect(toggle).toBeFocused();
  await toggle.press('Enter');
  await expect(page.locator('.profession-legend-items')).toBeVisible();
  await toggle.press('Tab');
  await expect(page.locator('.profession-legend-items')).toBeHidden();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await expect(page.locator('.profession-legend-items')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) await new Promise<void>(resolve => navigator.serviceWorker.addEventListener('controllerchange', () => resolve(), { once: true }));
  });
  await expect.poll(() => page.evaluate(async () => {
    const images = Array.from(document.querySelectorAll<HTMLImageElement>('.profession-legend-items img'));
    return images.length === 10 && (await Promise.all(images.map(async image => image.src.startsWith('data:') || !!await caches.match(image.src, { ignoreVary: true })))).every(Boolean);
  })).toBe(true);
  await context.setOffline(true);
  await page.reload();
  await toggle.click();
  await page.waitForFunction(() => Array.from(document.querySelectorAll<HTMLImageElement>('.profession-legend-items img, .atlas-marker.skill img')).every(image => image.complete && image.naturalWidth > 0));
  await context.setOffline(false);
  await page.locator('.legend-items').getByRole('button', { name: '技能', exact: false }).click();
  await expect(page.locator('.atlas-marker.skill')).toHaveCount(0);
  await expect(page.getByRole('region', { name: '技能職業圖例' })).toHaveCount(0);
  await page.locator('.legend-items').getByRole('button', { name: '技能', exact: false }).click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

test.describe('profession legend touch layout', () => {
  test.use({viewport:{width:390, height:844}, isMobile:true, hasTouch:true});

  test('legend stays two rows of five in both languages and closes on outside taps', async ({page}, testInfo) => {
    await page.goto('/?kind=skill&map=3:3');
    for (const locale of ['zh-TW', 'en']) {
      await selectOption(page.getByRole('combobox', {name:'Language / 語言'}), locale);
      const toggle = page.getByRole('button', {name:locale === 'en' ? 'Skill locations · Professions' : '技能點 · 職業圖例', exact:true});
      for (const width of [1440, 820, 390, 320]) {
        await page.setViewportSize({width, height:844});
        await expect(toggle).toHaveAttribute('aria-expanded', 'false');
        await toggle.tap();
        const panel = page.locator('.profession-legend-items');
        await expect(panel).toBeVisible();
        const items = await panel.locator('li').evaluateAll(elements => elements.map(element => {
          const bounds = element.getBoundingClientRect(); return {x:Math.round(bounds.x), y:Math.round(bounds.y)};
        }));
        expect(items).toHaveLength(10);
        expect(new Set(items.map(item => item.x)).size).toBe(5);
        expect(new Set(items.map(item => item.y)).size).toBe(2);
        const bounds = await panel.boundingBox();
        const map = await page.locator('.map-stage').boundingBox();
        expect(bounds!.x).toBeGreaterThanOrEqual(map!.x);
        expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(map!.x + map!.width);
        expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(map!.y + map!.height);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
        if (width === 390 && locale === 'zh-TW') await page.screenshot({path:testInfo.outputPath('profession-legend-mobile.png'), animations:'disabled'});
        await toggle.tap();
        await expect(panel).toBeHidden();
        await toggle.tap();
        await page.getByRole('button', {name:locale === 'en' ? 'Zoom in' : '放大', exact:true}).tap();
        await expect(panel).toBeHidden();
      }
    }
  });
});

test('NPC skills keep mode, mission and level conditions without subsection headings', async ({ page }) => {
  for (const [id, condition] of [
    ['boss:1:18f9e0515f33e488', 'Earth Shaker (elite, Hard mode only)'],
    ['boss:2:11dea906d48da837', 'Shadow Form (elite; only during the Eternal Grove and Unwaking Waters missions)'],
    ['boss:2:609442ae935712a6', 'Shadow Shroud (elite) (levels 25, 28, and 30 only)']
  ]) {
    await page.goto(`/?kind=boss&selected=${encodeURIComponent(id)}`);
    await selectOption(page.getByLabel('Language / 語言'), 'en');
    await page.getByText('Skills and appearance conditions', { exact: true }).click();
    await expect(page.locator('.npc-skill-source')).toBeVisible();
    await expect(page.locator('.npc-skill-source')).toContainText(condition);
  }
});

// ---- 掉落身份與完整條件：真實資料、雙語與個人資料隔離 ----
type DropLocale='zh-TW'|'en';
type DropWrite={operation:string;url:string};
const dropDataPaths=['/data/catalog.json','/data/i18n/en/catalog.json','/data/i18n/zh-TW/catalog.json'];
const dropFixtures=[
  {name:'Oni',id:'boss:2:609442ae935712a6',pageid:274551,revid:2684782,
    conditions:{'zh-TW':'Keen Oni Claw（僅在科凡德森林掉落）\nKeen Oni Talon（僅在碧玉海掉落）\nOni Claw（僅在星岬島掉落）\n鬼爪（獨特物品，僅在席亞火山口掉落）',en:"Keen Oni Claw (Echovald Forest only)\nKeen Oni Talon (The Jade Sea only)\nOni Claw (Shing Jea Island only)\nUngues of the Oni (unique, Rhea's Crater only)"},
    summary:{index:4,'zh-TW':'掉落物品：Bone · Keen Oni Claw · Keen Oni Talon · Monstrous Claw · Monstrous Eye · Monstrous Fang · Oni Blade · Oni Claw · Oni Daggers · Oni Shroud · Regurgitated Mass · 鬼爪',en:'Items dropped: Bone · Keen Oni Claw · Keen Oni Talon · Monstrous Claw · Monstrous Eye · Monstrous Fang · Oni Blade · Oni Claw · Oni Daggers · Oni Shroud · Regurgitated Mass · Ungues of the Oni'}},
  {name:'Jade Brotherhood Ritualist',id:'boss:2:1545d0afd755fb6d',pageid:43059,revid:2543131,
    conditions:{'zh-TW':'破舊之扇（獨特物品，僅在瓦江市場掉落）',en:'Tattered Fan (unique, in Wajjun Bazaar only)'},
    summary:{index:4,'zh-TW':'掉落物品：布料 · 絲綢 · 翡翠手鐲 · Jade Brotherhood Garb · 硬玉 · 破舊之扇',en:'Items dropped: Bolt of Cloth · Bolt of Silk · Jade Bracelet · Jade Brotherhood Garb · Jadeite Shard · Tattered Fan'}},
  {name:'Quansong Spiritspeak',id:'boss:2:9e24691ef02f43dd',pageid:37982,revid:2733879,
    conditions:{'zh-TW':'閃爍之土（在普通模式掉落此材料時，數量必定為 16 堆。）',en:'Pile of Glittering Dust (When it drops dust, it is always 16 piles in normal mode.)'},
    summary:{index:3,'zh-TW':'掉落物品：閃爍之土 · 花崗岩石板 · 全嵩的集中器 · Stone Remnants',en:"Items dropped: Pile of Glittering Dust · Granite Slab · Quansong's Focus · Stone Remnants"}},
  {name:'Eidolon',id:'boss:1:5ed6a029220718a3',pageid:24483,revid:2513192,
    conditions:{'zh-TW':'Spectral Essence（必定掉落）',en:'Spectral Essence (always drops)'},summary:undefined},
];
async function watchDropPersonalWrites(context:BrowserContext,locale:DropLocale,writes:DropWrite[]){
  await context.exposeBinding('__dropRecordWrite',(_source,event:DropWrite)=>writes.push(event));
  await context.addInitScript(loc=>{
    localStorage.setItem('mappingout.locale',loc);
    const state=window as unknown as {__dropWrites:DropWrite[];__dropRecordWrite:(event:DropWrite)=>Promise<unknown>};state.__dropWrites=[];
    const report=(operation:string)=>{const event={operation,url:location.href};state.__dropWrites.push(event);void state.__dropRecordWrite(event).catch(()=>{});};
    for(const method of ['add','put','delete','clear'] as const){
      const original=IDBObjectStore.prototype[method];
      Object.defineProperty(IDBObjectStore.prototype,method,{configurable:true,writable:true,value:function(this:IDBObjectStore,...args:unknown[]){if(this.name==='personal'&&this.transaction.db.name==='mappingout')report(method);return Reflect.apply(original,this,args);}});
    }
    const transaction=IDBDatabase.prototype.transaction;
    Object.defineProperty(IDBDatabase.prototype,'transaction',{configurable:true,writable:true,value:function(this:IDBDatabase,stores:string|string[],mode?:IDBTransactionMode,...args:unknown[]){if(this.name==='mappingout'&&(typeof stores==='string'?[stores]:Array.from(stores)).includes('personal')&&mode==='readwrite')report('readwrite-transaction');return Reflect.apply(transaction,this,[stores,mode,...args]);}});
    const remove=IDBFactory.prototype.deleteDatabase;
    Object.defineProperty(IDBFactory.prototype,'deleteDatabase',{configurable:true,writable:true,value:function(this:IDBFactory,name:string,...args:unknown[]){if(name==='mappingout')report('delete-database');return Reflect.apply(remove,this,[name,...args]);}});
    for(const method of ['setItem','removeItem','clear'] as const){
      const original=Storage.prototype[method];
      Object.defineProperty(Storage.prototype,method,{configurable:true,writable:true,value:function(this:Storage,...args:unknown[]){if(this===localStorage&&(method==='clear'||args[0]!=='mappingout.locale'))report(`localStorage.${method}:${String(args[0]??'')}`);return Reflect.apply(original,this,args);}});
    }
  },locale);
}
async function expectDropPersonalEmpty(page:Page){
  await expect.poll(()=>page.evaluate(async()=>(await indexedDB.databases()).some(db=>db.name==='mappingout'&&db.version===3))).toBe(true);
  const snapshot=await page.evaluate(async()=>new Promise((resolve,reject)=>{
    const request=indexedDB.open('mappingout',3);request.onerror=()=>reject(request.error);
    request.onsuccess=()=>{const db=request.result,tx=db.transaction('personal','readonly'),store=tx.objectStore('personal'),keys=store.getAllKeys(),values=store.getAll();tx.oncomplete=()=>{db.close();resolve({version:db.version,keys:keys.result,values:values.result});};tx.onerror=()=>{db.close();reject(tx.error);};};
  }));
  expect(snapshot).toEqual({version:3,keys:[],values:[]});
  expect(await page.evaluate(()=>(window as unknown as {__dropWrites:DropWrite[]}).__dropWrites)).toEqual([]);
  return snapshot;
}
test.describe('NPC drop conditions with the real content worker',()=>{
  test.use({serviceWorkers:'block'});
  for(const locale of ['zh-TW','en'] as const)for(const fixture of dropFixtures)test(`drop conditions ${fixture.name} retain identity and requirements in ${locale}`,async({page,context},testInfo)=>{
    test.setTimeout(60000);
    const writes:DropWrite[]=[],errors:string[]=[],http:{path:string;sha256:string;bytes:number}[]=[],pending:Promise<void>[]=[];
    await watchDropPersonalWrites(context,locale,writes);page.on('pageerror',error=>errors.push(error.message));
    context.on('response',response=>{
      const path=new URL(response.url()).pathname;if(!dropDataPaths.includes(path))return;
      pending.push((async()=>{expect(response.status()).toBe(200);const body=await response.body();expect(body.equals(readFileSync('public'+path))).toBe(true);expect(body.equals(readFileSync('dist'+path))).toBe(true);http.push({path,sha256:createHash('sha256').update(body).digest('hex'),bytes:body.length});})().catch(error=>{errors.push(String(error));}));
    });
    await page.setViewportSize({width:1440,height:1000});
    await page.goto('/?'+new URLSearchParams({kind:'boss',selected:fixture.id}));
    const condition=page.locator('.npc-drop-conditions');
    await expect(condition).toHaveCount(1);
    const disclosure=condition.locator('..'),label=locale==='zh-TW'?'取得條件':'Acquisition requirements';
    await expect(disclosure.locator(':scope > summary')).toHaveText(label);
    await disclosure.locator(':scope > summary').click();
    await expect(condition).toHaveText(fixture.conditions[locale]);
    expect(await condition.textContent()).toBe(fixture.conditions[locale]);
    if(fixture.summary)await expect(page.locator('.detail-stat').filter({hasText:fixture.summary[locale]})).toHaveText(fixture.summary[locale]);
    const raw=page.locator('.detail-scroll .original-content');await raw.locator(':scope > summary').click();
    const original=JSON.parse(await raw.locator('pre').innerText());
    expect(original.id).toBe(fixture.id);expect(original.npc.reference).toMatchObject({title:fixture.name,pageid:fixture.pageid,revid:fixture.revid});
    expect(original.npc.dropConditionsText).toBe(fixture.conditions.en);
    for(const falseItem of ['drop','normal mode','Wajjun Bazaar',"Rhea's Crater"])expect(original.npc.drops).not.toContain(falseItem);
    await raw.locator(':scope > summary').click();
    const readings:unknown[]=[];
    for(const width of [1440,390,320]){
      await page.setViewportSize({width,height:1000});
      if(width<801)await page.locator('.mobile-nav button').last().click();
      await expect(condition).toBeVisible();await expect(condition).toHaveText(fixture.conditions[locale]);
      expect(await condition.textContent()).toBe(fixture.conditions[locale]);
      const geometry=await condition.evaluate(element=>{
        const scroll=element.closest('.detail-scroll') as HTMLElement;scroll.scrollTop=0;
        const before=scroll.scrollTop,range=document.createRange();range.selectNodeContents(element);
        const initial=[...range.getClientRects()].at(-1)!;scroll.scrollBy({top:initial.bottom-scroll.getBoundingClientRect().bottom+12,behavior:'instant'});
        const end=[...range.getClientRects()].at(-1)!,box=scroll.getBoundingClientRect(),text=element.getBoundingClientRect();
        return {width:innerWidth,documentWidth:document.documentElement.scrollWidth,scrollBefore:before,scrollAfter:scroll.scrollTop,scrollHeight:scroll.scrollHeight,clientHeight:scroll.clientHeight,
          container:{left:box.left,right:box.right,top:box.top,bottom:box.bottom},text:{left:text.left,right:text.right,scrollWidth:element.scrollWidth,clientWidth:element.clientWidth},end:{left:end.left,right:end.right,top:end.top,bottom:end.bottom}};
      });
      expect(geometry.documentWidth).toBeLessThanOrEqual(width+1);expect(geometry.text.scrollWidth).toBeLessThanOrEqual(geometry.text.clientWidth+1);
      expect(geometry.text.left).toBeGreaterThanOrEqual(geometry.container.left-1);expect(geometry.text.right).toBeLessThanOrEqual(geometry.container.right+1);
      expect(geometry.end.left).toBeGreaterThanOrEqual(geometry.container.left-1);expect(geometry.end.right).toBeLessThanOrEqual(geometry.container.right+1);
      expect(geometry.end.top).toBeGreaterThanOrEqual(geometry.container.top-1);expect(geometry.end.bottom).toBeLessThanOrEqual(geometry.container.bottom+1);
      readings.push({width,condition:await condition.textContent(),geometry});
      if(width===320)await page.screenshot({path:testInfo.outputPath(`drop-${fixture.pageid}-${locale}-320.png`),animations:'disabled'});
    }
    const personal=await expectDropPersonalEmpty(page);
    await Promise.all(pending);expect([...new Set(http.map(row=>row.path))].sort()).toEqual([...dropDataPaths].sort());expect(writes).toEqual([]);expect(errors).toEqual([]);
    const file=testInfo.outputPath('npc-drop-evidence.json');writeFileSync(file,JSON.stringify({id:fixture.id,locale,readings,original,summary:fixture.summary?.[locale],http,personal,personalWrites:writes,errors},null,2)+'\n');
    await testInfo.attach('npc-drop-evidence',{path:file,contentType:'application/json'});
  });
  for(const locale of ['zh-TW','en'] as const)test(`drop item search preserves English identity and former Chinese aliases in ${locale}`,async({page,context,request},testInfo)=>{
    test.setTimeout(90000);await page.setViewportSize({width:1440,height:1000});
    const writes:DropWrite[]=[],queries:unknown[]=[];await watchDropPersonalWrites(context,locale,writes);
    const pack=await (await request.get(`/data/i18n/${locale}/catalog.json`)).json();
    for(const [id,names]of [
      ['boss:2:609442ae935712a6',['Keen Oni Claw','敏銳的鬼爪','Monstrous Fang','大麥克']],
      ['boss:2:1545d0afd755fb6d',['Jade Brotherhood Garb','翡翠兄弟會服裝']],
      ['boss:2:9e24691ef02f43dd',['Stone Remnants','石頭遺跡','Granite Slab','花崗岩石板']],
    ] as const)for(const name of names){
      await page.goto('/?'+new URLSearchParams({kind:'boss',q:name}));
      const title=pack.fields[`records/${id}/name`],result=page.locator('.result').filter({has:page.getByText(title,{exact:true})});
      await expect(result).toHaveCount(1);await result.click();
      await expect.poll(()=>new URL(page.url()).searchParams.get('selected')).toBe(id);
      await expect(page.locator('.detail-title-row h2')).toHaveText(title);
      queries.push({query:name,id,selected:new URL(page.url()).searchParams.get('selected'),title});
    }
    const personal=await expectDropPersonalEmpty(page);expect(writes).toEqual([]);
    const file=testInfo.outputPath('npc-drop-search-evidence.json');writeFileSync(file,JSON.stringify({locale,queries,personal,personalWrites:writes},null,2)+'\n');
    await testInfo.attach('npc-drop-search-evidence',{path:file,contentType:'application/json'});
  });
});

// ---- 探索版本名稱：固定身份、完整舊稱查詢與雙語取得入口 ----
const explorableFixtures=[
  {name:'Raisu Palace',zone:'zone:gww:10970',area:'gww:10970',mission:'zone:2:146',pageid:10970,revid:2699046,
    zh:'萊蘇皇宮（探索區域）',oldZh:'萊蘇皇宮（可探索區域）',missionZh:'萊蘇皇宮',skill:'skill:gww:1516',variant:'skill-version:gww:1516',skillEn:'Arcane Languor',skillZh:'魔法耗盡',acquisition:1,areaIndex:1},
  {name:'Sunjiang District',zone:'zone:2:166',area:'2:166',mission:'zone:2:165',pageid:10987,revid:2741269,
    zh:'孫江行政區（探索區域）',oldZh:'孫江行政區（可探索區域）',missionZh:'孫江行政區',skill:'skill:gww:1730',variant:'skill-version:gww:1730',skillEn:'Broad Head Arrow',skillZh:'闊首箭',acquisition:0,areaIndex:1},
];
function watchExplorableHttp(context:BrowserContext,paths:string[]){
  const http:{path:string;sha256:string;bytes:number}[]=[],errors:string[]=[],pending:Promise<void>[]=[];
  context.on('response',response=>{
    const path=new URL(response.url()).pathname;if(!paths.includes(path))return;
    pending.push((async()=>{expect(response.status()).toBe(200);const body=await response.body();expect(body.equals(readFileSync('public'+path))).toBe(true);expect(body.equals(readFileSync('dist'+path))).toBe(true);http.push({path,sha256:createHash('sha256').update(body).digest('hex'),bytes:body.length});})().catch(error=>{errors.push(String(error));}));
  });
  return {http,errors,pending};
}
test.describe('explorable area names with preserved bilingual identity',()=>{
  test.use({serviceWorkers:'block'});
  for(const locale of ['zh-TW','en'] as const)for(const fixture of explorableFixtures)test(`explorable identity ${fixture.name} preserves mission boundaries and old queries in ${locale}`,async({page,context,request},testInfo)=>{
    test.setTimeout(90000);await page.setViewportSize({width:1440,height:1000});
    const writes:DropWrite[]=[],queries:unknown[]=[],readings:unknown[]=[];await watchDropPersonalWrites(context,locale,writes);
    const {http,errors,pending}=watchExplorableHttp(context,dropDataPaths);page.on('pageerror',error=>errors.push(error.message));
    const raw=await (await request.get('/data/catalog.json')).json(),sourceName=fixture.name+' (explorable area)',title=locale==='zh-TW'?fixture.zh:sourceName;
    const original=async()=>{const disclosure=page.locator('.detail-scroll .original-content');await disclosure.locator(':scope > summary').click();const value=JSON.parse(await disclosure.locator('pre').innerText());await disclosure.locator(':scope > summary').click();return value;};
    await page.goto('/?'+new URLSearchParams({kind:'zone',selected:fixture.mission,campaign:'2',region:'2:1'}));
    await expect(page.locator('.detail-title-row h2')).toHaveText(locale==='zh-TW'?fixture.missionZh:fixture.name);
    await expect(page.locator('.progress-section')).toHaveCount(0);
    const mission=await original();expect(mission).toEqual(raw.records.find((entry:any)=>entry.id===fixture.mission));expect(mission.area.type).toBe('Cooperative');expect(mission.vanquishable).toBe(false);
    await page.goto('/?'+new URLSearchParams({kind:'zone',selected:fixture.zone,campaign:'2',region:'2:1'}));
    await expect(page.locator('.detail-title-row h2')).toHaveText(title);
    const explored=await original();expect(explored).toEqual(raw.records.find((entry:any)=>entry.id===fixture.zone));
    expect(explored.area).toMatchObject({title:sourceName,type:'Explorable area',reference:{pageid:fixture.pageid,revid:fixture.revid}});expect(explored.vanquishable).toBe(true);
    for(const width of [1440,390,320]){
      await page.setViewportSize({width,height:1000});if(width<801)await page.locator('.mobile-nav button').first().click();
      const area=page.getByLabel(locale==='zh-TW'?'區域篩選':'Area filter');await area.click();
      const menu=page.getByRole('listbox');await expect(menu.locator(`[data-value="${fixture.area}"]`)).toHaveText(title);
      await expect(menu.locator(`[data-value="${fixture.mission.slice(5)}"]`)).toHaveText(locale==='zh-TW'?fixture.missionZh:fixture.name);
      await menu.locator(`[data-value="${fixture.area}"]`).click();await expect(area).toHaveAttribute('data-value',fixture.area);await expect(area).toHaveText(title);
      for(const query of [fixture.zh,fixture.oldZh,sourceName]){
        if(width<801)await page.locator('.mobile-nav button').first().click();
        await page.getByRole('textbox',{name:locale==='zh-TW'?'搜尋資料':'Search information'}).fill(query);
        const result=page.locator('.result').filter({has:page.getByText(title,{exact:true})});await expect(result).toHaveCount(1);await result.click();
        await expect.poll(()=>new URL(page.url()).searchParams.get('selected')).toBe(fixture.zone);await expect(page.locator('.detail-title-row h2')).toHaveText(title);
        queries.push({width,query,selected:new URL(page.url()).searchParams.get('selected'),title});
      }
      await expect(page.getByRole('button',{name:locale==='zh-TW'?'標記已清圖':'Mark as vanquished',exact:true})).toBeVisible();
      const heading=page.locator('.detail-title-row h2');await heading.scrollIntoViewIfNeeded();
      const geometry=await heading.evaluate(element=>{const box=element.getBoundingClientRect(),container=element.closest('.detail-scroll')!.getBoundingClientRect();return {width:innerWidth,documentWidth:document.documentElement.scrollWidth,scrollWidth:element.scrollWidth,clientWidth:element.clientWidth,left:box.left,right:box.right,top:box.top,bottom:box.bottom,container:{left:container.left,right:container.right,top:container.top,bottom:container.bottom}};});
      expect(geometry.documentWidth).toBeLessThanOrEqual(width+1);expect(geometry.scrollWidth).toBeLessThanOrEqual(geometry.clientWidth+1);expect(geometry.left).toBeGreaterThanOrEqual(geometry.container.left-1);expect(geometry.right).toBeLessThanOrEqual(geometry.container.right+1);expect(geometry.top).toBeGreaterThanOrEqual(geometry.container.top-1);expect(geometry.bottom).toBeLessThanOrEqual(geometry.container.bottom+1);
      readings.push({width,title,geometry});if(width===320)await page.screenshot({path:testInfo.outputPath(`explorable-${fixture.pageid}-${locale}-320.png`),animations:'disabled'});
    }
    const personal=await expectDropPersonalEmpty(page);await Promise.all(pending);expect([...new Set(http.map(row=>row.path))].sort()).toEqual([...dropDataPaths].sort());expect(errors).toEqual([]);expect(writes).toEqual([]);
    const file=testInfo.outputPath('explorable-identity-evidence.json');writeFileSync(file,JSON.stringify({locale,zone:fixture.zone,mission,explored,queries,readings,http,personal,personalWrites:writes,errors},null,2)+'\n');await testInfo.attach('explorable-identity-evidence',{path:file,contentType:'application/json'});
  });
  for(const locale of ['zh-TW','en'] as const)test(`explorable acquisition search preserves all eighty old field aliases in ${locale}`,async({page,context,request},testInfo)=>{
    test.setTimeout(90000);await page.setViewportSize({width:1440,height:1000});
    const writes:DropWrite[]=[],queries:unknown[]=[],fields:unknown[]=[],readings:unknown[]=[];await watchDropPersonalWrites(context,locale,writes);
    const paths=['catalog','skills'].flatMap(dataset=>[`/data/${dataset}.json`,`/data/i18n/en/${dataset}.json`,`/data/i18n/zh-TW/${dataset}.json`]);
    const {http,errors,pending}=watchExplorableHttp(context,paths);page.on('pageerror',error=>errors.push(error.message));
    for(const dataset of ['catalog','skills']){
      const en=await (await request.get(`/data/i18n/en/${dataset}.json`)).json(),zh=await (await request.get(`/data/i18n/zh-TW/${dataset}.json`)).json();
      for(const [key,source]of Object.entries(en.fields)){
        const fixture=explorableFixtures.find(value=>source===value.name+' (explorable area)');if(!fixture)continue;
        expect(zh.fields[key]).toBe(fixture.zh);expect(zh.legacyAliases[key]).toContain(fixture.oldZh);fields.push({dataset,key,english:source,chinese:zh.fields[key],aliases:zh.legacyAliases[key]});
      }
    }
    expect(fields).toHaveLength(80);
    for(const fixture of explorableFixtures){
      await page.goto('/?'+new URLSearchParams({view:'skills',skill:fixture.skill,sVersion:fixture.variant,sq:`id:"${fixture.variant}"`}));
      await expect(page.locator('#skill-title')).toHaveText(locale==='zh-TW'?fixture.skillZh:fixture.skillEn);
      const search=page.getByRole('textbox',{name:locale==='zh-TW'?'搜尋技能':'Search skills'});
      for(const queryName of [fixture.zh,fixture.oldZh,fixture.name+' (explorable area)']){
        await search.fill('id:"explorable-test-no-match"');await expect(page.locator('.skill-article')).toHaveCount(0);
        const query=`id:"${fixture.variant}" source:"${queryName}"`;await search.fill(query);await expect(page.locator('.skill-article')).toHaveCount(1);await expect(page.locator('.skill-query-error')).toHaveCount(0);
        await expect(page.locator('#skill-title')).toHaveText(locale==='zh-TW'?fixture.skillZh:fixture.skillEn);queries.push({skill:fixture.skill,variant:fixture.variant,query,found:true,actualQuery:new URL(page.url()).searchParams.get('sq')});
      }
      const other=explorableFixtures.find(value=>value!==fixture)!;await search.fill(`id:"${fixture.variant}" source:"${other.zh}"`);await expect(page.locator('.skill-article')).toHaveCount(0);
      queries.push({skill:fixture.skill,query:`id:"${fixture.variant}" source:"${other.zh}"`,found:false});
      await search.fill(`id:"${fixture.variant}"`);await expect(page.locator('.skill-article')).toHaveCount(1);
      const button=page.locator('.skill-acquisition-links').getByRole('button',{name:locale==='zh-TW'?fixture.zh:fixture.name+' (explorable area)',exact:true});await expect(button).toHaveCount(1);
      for(const width of [1440,390,320]){
        await page.setViewportSize({width,height:1000});await button.scrollIntoViewIfNeeded();
        const geometry=await button.evaluate(element=>{const bounds=element.getBoundingClientRect();return {width:innerWidth,documentWidth:document.documentElement.scrollWidth,left:bounds.left,right:bounds.right,top:bounds.top,bottom:bounds.bottom,scrollWidth:element.scrollWidth,clientWidth:element.clientWidth};});
        expect(geometry.documentWidth).toBeLessThanOrEqual(width+1);expect(geometry.scrollWidth).toBeLessThanOrEqual(geometry.clientWidth+1);expect(geometry.left).toBeGreaterThanOrEqual(-1);expect(geometry.right).toBeLessThanOrEqual(width+1);expect(geometry.top).toBeGreaterThanOrEqual(0);expect(geometry.bottom).toBeLessThanOrEqual(1001);
        readings.push({skill:fixture.skill,width,text:await button.textContent(),geometry});if(width===320)await page.screenshot({path:testInfo.outputPath(`explorable-source-${fixture.pageid}-${locale}-320.png`),animations:'disabled'});
      }
    }
    const personal=await expectDropPersonalEmpty(page);await Promise.all(pending);expect([...new Set(http.map(row=>row.path))].sort()).toEqual([...paths].sort());expect(errors).toEqual([]);expect(writes).toEqual([]);
    const file=testInfo.outputPath('explorable-acquisition-evidence.json');writeFileSync(file,JSON.stringify({locale,fields,queries,readings,http,personal,personalWrites:writes,errors},null,2)+'\n');await testInfo.attach('explorable-acquisition-evidence',{path:file,contentType:'application/json'});
  });
});

// ---- 已核對掉落摘要：固定物品序列與模板污染隔離 ----
const npcSummaryFixtures=[
  {ids:['boss:1:5ed6a029220718a3','boss:1:16c15ac06a244c35','boss:1:030cc10127a90946'],name:'Eidolon',pageid:24483,revid:2513192,index:3,
    en:['Frozen Remnant','Spectral Essence'],zh:['Frozen Remnant','Spectral Essence'],condition:{en:'Spectral Essence (always drops)',zh:'Spectral Essence（必定掉落）'},sample:true},
  {ids:['boss:1:18f9e0515f33e488'],name:'Root Behemoth',pageid:19475,revid:2538976,index:4,
    en:['Behemoth Jaw','Chitin Fragment','Monstrous Claw','Totem Axe'],zh:['巨獸顎','Chitin Fragment','Monstrous Claw','圖騰斧'],condition:{en:'Totem Axe (unique; only in The Falls)',zh:'圖騰斧（獨特物品；僅在陷落區掉落）'},sample:false},
  {ids:['boss:1:40182de1bbd92145'],name:'Wind Rider',pageid:19748,revid:2577371,index:4,
    en:['Ancient Eye','Forgotten Fan'],zh:['遠古之眼','遺忘之扇'],condition:{en:'Ancient Eye (Prophecies only)\nForgotten Fan (unique, The Falls only)',zh:'遠古之眼（僅限《Prophecies》）\n遺忘之扇（獨特物品，僅在陷落區掉落）'},sample:false},
  {ids:['boss:2:30661c57f0cf9e8a'],name:'Am Fah Leader',pageid:9898,revid:2569056,index:3,
    en:['Orrian Tome','Plague Idol',"Rien's Sacrifice"],zh:['Orrian Tome','瘟疫法器',"Rien's Sacrifice"],condition:{en:'Orrian Tome (quest item)',zh:'Orrian Tome（任務物品）'},sample:false},
  {ids:['boss:2:036d59f49255f775','boss:2:bd2ebb93263fea0c'],name:'Arrahhsh Mountainclub',pageid:12052,revid:2692888,index:3,
    en:["Arrahhsh's Aegis",'Fur Square','Golden Lantern','Stolen Provisions','Yeti Plating'],zh:['阿爾拉席的神盾','毛皮','Golden Lantern','Stolen Provisions','Yeti Plating'],condition:{en:'Golden Lantern (only in Mount Qinkai)',zh:'Golden Lantern（僅在今凱山掉落）'},sample:false},
  {ids:['boss:3:a43160883c49be0e'],name:'Earth Tormentor',pageid:44902,revid:2603916,index:4,
    en:['Scythe of Corruption','Stygian Gemstone','Torment Gemstone'],zh:['Scythe of Corruption','冥獄寶石','苦痛寶石'],condition:{en:'Stygian Gemstone (only in Stygian Veil)',zh:'冥獄寶石（僅在 Stygian Veil 掉落）'},sample:false},
  {ids:['boss:3:c44a7d318361fb3e'],name:'Fury Titan',pageid:29522,revid:2677365,index:4,
    en:["Nihil's Daggers",'Titan Gemstone'],zh:["Nihil's Daggers",'泰坦寶石'],condition:{en:'Nihil\'s Daggers (Only drops from the "special-sized" Fury Titan)',zh:'Nihil\'s Daggers（僅由「特殊體型」的 Fury Titan 掉落）'},sample:false},
  {ids:['boss:4:be5dcb3486fb77c7'],name:'Timberland Guardian',pageid:74221,revid:2573181,index:3,
    en:['Sentient Vine','Vine Seed'],zh:['Sentient Vine','Vine Seed'],condition:{en:'Vine Seed (always)',zh:'Vine Seed（必定掉落）'},sample:false},
  {ids:['boss:1:8387433a3f890d6c'],name:'Ice Beast',pageid:24378,revid:2558194,index:3,
    en:['Frozen Remnant','Spectral Essence'],zh:['Frozen Remnant','Spectral Essence'],condition:undefined,sample:true},
  {ids:['boss:3:fbc8b2772be606df'],name:'Korr, Living Flame',pageid:21325,revid:2466156,index:3,
    en:['Ethereal Garment','Immolated Djinn Essence',"Korr's Focus",'Pile of Glittering Dust'],zh:['Ethereal Garment','Immolated Djinn Essence',"Korr's Focus",'閃爍之土'],condition:undefined,sample:true},
];
test.describe('reviewed NPC summaries without foreign source markup',()=>{
  test.use({serviceWorkers:'block'});
  for(const locale of ['zh-TW','en'] as const)test(`NPC summaries retain thirteen item sequences without template leakage in ${locale}`,async({page,context,request},testInfo)=>{
    test.setTimeout(90000);await page.setViewportSize({width:1440,height:1000});
    const writes:DropWrite[]=[],fields:unknown[]=[],readings:unknown[]=[];await watchDropPersonalWrites(context,locale,writes);
    const {http,errors,pending}=watchExplorableHttp(context,dropDataPaths);page.on('pageerror',error=>errors.push(error.message));
    const raw=await (await request.get('/data/catalog.json')).json(),en=await (await request.get('/data/i18n/en/catalog.json')).json(),zh=await (await request.get('/data/i18n/zh-TW/catalog.json')).json();
    let itemFields=0;
    for(const fixture of npcSummaryFixtures)for(const id of fixture.ids){
      const record=raw.records.find((entry:any)=>entry.id===id),summaryKey=`records/${id}/details/${fixture.index}`,conditionKey=`records/${id}/npc/dropConditionsText`;
      expect(record.npc.reference).toMatchObject({title:fixture.name,pageid:fixture.pageid,revid:fixture.revid});expect(record.npc.drops).toEqual(fixture.en);expect(record.npc.dropConditionsText).toBe(fixture.condition?.en);
      const expectedEn='Items dropped: '+fixture.en.join(' · '),expectedZh='掉落物品：'+fixture.zh.join(' · ');
      expect(en.fields[summaryKey]).toBe(expectedEn);expect(zh.fields[summaryKey]).toBe(expectedZh);expect(zh.fields[summaryKey]).not.toMatch(/模板:|Template:|\{\{|\}\}/i);
      if(fixture.condition){expect(en.fields[conditionKey]).toBe(fixture.condition.en);expect(zh.fields[conditionKey]).toBe(fixture.condition.zh);}else{expect(en.fields[conditionKey]).toBeUndefined();expect(zh.fields[conditionKey]).toBeUndefined();}
      const items=fixture.en.map((source,index)=>{const key=`records/${id}/npc/drops/${index}`;expect(en.fields[key]).toBe(source);expect(zh.fields[key]).toBe(fixture.zh[index]);expect(JSON.stringify(zh.legacyAliases[key]??[])).not.toMatch(/Reclaim Essence/);itemFields++;return {key,english:en.fields[key],chinese:zh.fields[key],aliases:zh.legacyAliases[key]};});
      fields.push({id,summaryKey,english:en.fields[summaryKey],chinese:zh.fields[summaryKey],items,condition:fixture.condition});
    }
    expect(fields).toHaveLength(13);expect(itemFields).toBe(38);
    for(const fixture of npcSummaryFixtures.filter(value=>value.sample)){
      const id=fixture.ids[0],expected=locale==='zh-TW'?'掉落物品：'+fixture.zh.join(' · '):'Items dropped: '+fixture.en.join(' · ');
      await page.setViewportSize({width:1440,height:1000});await page.goto('/?'+new URLSearchParams({kind:'boss',selected:id}));
      const summary=page.locator('.detail-stat').filter({hasText:expected});await expect(summary).toHaveCount(1);await expect(summary).toHaveText(expected);expect(await summary.textContent()).toBe(expected);
      const disclosure=page.locator('.detail-scroll .original-content');await disclosure.locator(':scope > summary').click();
      const original=JSON.parse(await disclosure.locator('pre').innerText());expect(original).toEqual(raw.records.find((entry:any)=>entry.id===id));expect(original.npc.drops).toEqual(fixture.en);expect(original.npc.dropConditionsText).toBe(fixture.condition?.en);await disclosure.locator(':scope > summary').click();
      if(fixture.condition){const conditions=page.locator('.npc-drop-conditions');await conditions.locator('..').locator(':scope > summary').click();expect(await conditions.textContent()).toBe(locale==='zh-TW'?fixture.condition.zh:fixture.condition.en);}else await expect(page.locator('.npc-drop-conditions')).toHaveCount(0);
      for(const width of [1440,390,320]){
        await page.setViewportSize({width,height:1000});if(width<801)await page.locator('.mobile-nav button').last().click();
        const geometry=await summary.evaluate(element=>{const scroll=element.closest('.detail-scroll') as HTMLElement;scroll.scrollTop=0;const before=scroll.scrollTop,range=document.createRange();range.selectNodeContents(element);const initial=[...range.getClientRects()].at(-1)!;scroll.scrollBy({top:initial.bottom-scroll.getBoundingClientRect().bottom+12,behavior:'instant'});const end=[...range.getClientRects()].at(-1)!,container=scroll.getBoundingClientRect();return {width:innerWidth,documentWidth:document.documentElement.scrollWidth,scrollBefore:before,scrollAfter:scroll.scrollTop,scrollWidth:element.scrollWidth,clientWidth:element.clientWidth,container:{left:container.left,right:container.right,top:container.top,bottom:container.bottom},end:{left:end.left,right:end.right,top:end.top,bottom:end.bottom}};});
        expect(geometry.documentWidth).toBeLessThanOrEqual(width+1);expect(geometry.scrollWidth).toBeLessThanOrEqual(geometry.clientWidth+1);expect(geometry.end.left).toBeGreaterThanOrEqual(geometry.container.left-1);expect(geometry.end.right).toBeLessThanOrEqual(geometry.container.right+1);expect(geometry.end.top).toBeGreaterThanOrEqual(geometry.container.top-1);expect(geometry.end.bottom).toBeLessThanOrEqual(geometry.container.bottom+1);
        readings.push({id,width,summary:await summary.textContent(),geometry});if(width===320)await page.screenshot({path:testInfo.outputPath(`npc-summary-${fixture.pageid}-${locale}-320.png`),animations:'disabled'});
      }
    }
    const personal=await expectDropPersonalEmpty(page);await Promise.all(pending);expect([...new Set(http.map(row=>row.path))].sort()).toEqual([...dropDataPaths].sort());expect(errors).toEqual([]);expect(writes).toEqual([]);
    const file=testInfo.outputPath('npc-summary-evidence.json');writeFileSync(file,JSON.stringify({locale,fields,itemFields,readings,http,personal,personalWrites:writes,errors},null,2)+'\n');await testInfo.attach('npc-summary-evidence',{path:file,contentType:'application/json'});
  });
});

test('area review separates missions, dungeons and genuine vanquishing targets', async ({ page }) => {
  await page.goto('/?kind=zone&selected=zone%3A4%3A330');
  await selectOption(page.getByLabel('Language / 語言'), 'en');
  await expectOriginalName(page,'Battledepths');
  await expect(page.locator('.progress-section')).toHaveCount(0);
  await expect(page.locator('.detail-stat').filter({ hasText: 'not a vanquishing target' })).toBeVisible();
  await page.goto('/?kind=zone&selected=zone%3A4%3A352');
  await expectOriginalName(page,'Shards of Orr');
  await expect(page.locator('.progress-section')).toHaveCount(0);
  await page.goto('/?kind=zone&selected=zone%3A2%3A146');
  await expectOriginalName(page,'Raisu Palace');
  await expect(page.locator('.progress-section')).toHaveCount(0);
  await selectOption(page.getByLabel('Campaign filter'), '2');
  await selectOption(page.getByLabel('Region filter'), '2:1');
  await page.getByRole('textbox', { name: 'Search information' }).fill('Raisu Palace (explorable area)');
  await page.locator('.result').first().click();
  await expectOriginalName(page,'Raisu Palace (explorable area)');
  await selectOption(page.getByLabel('Area filter'), 'gww:10970');
  await expect(page.locator('.result')).toHaveCount(1);
  await expect(page.getByRole('button', { name: 'Mark as vanquished', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: /定位地點/ })).toHaveCount(0);
  await page.getByRole('button', { name: 'Mark as vanquished', exact: true }).click();
  await page.getByRole('textbox', { name: 'Character name' }).fill('區域核對者');
  await page.getByRole('button', { name: 'Create an explorer', exact: true }).last().click();
  await page.getByRole('button', { name: 'Close dialog' }).click();
  await page.getByRole('button', { name: 'Mark as vanquished', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Completed · Undo', exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('button', { name: 'Completed · Undo', exact: true })).toBeVisible();
  await expectOriginalName(page,'Raisu Palace (explorable area)');
  await expect(page.getByLabel('Area filter')).toHaveAttribute('data-value', 'gww:10970');
});

test('quest sources retain legacy search and suppress unconfirmed map targets', async ({ page }) => {
  await page.goto('/?kind=boss&selected=boss%3A4%3Ad7559ebaf4f6df63');
  await expect(page.locator('.detail-title-row h2')).toContainText('破碎的婚約');
  const source=page.locator('.detail-scroll .original-content');
  await source.locator(':scope > summary').click();
  await expect(source.locator('pre')).toContainText('Prenuptial Disagreement (female)');
  await expect(source.locator('pre')).toContainText('Prenuptial Disagreement (male)');
  await expect(page.getByRole('button', { name: '定位地點 1', exact: true })).toBeDisabled();
  await expect(page.locator('.atlas-marker.chosen')).toHaveCount(0);
  await page.getByLabel('搜尋資料').fill('奥伦·奥拉夫多蒂尔');
  await expect(page.locator('.result').first()).toBeVisible();
});

test('equipment distinguishes random skins, unique versions and unresolved identities', async ({ page }) => {
  await page.goto('/?kind=green&selected=green%3A4%3A7b9386f35d7ca447');
  await selectOption(page.getByLabel('Language / 語言'), 'en');
  await expect(page.locator('.detail-stat').first()).toContainText('variable stats');
  await expect(page.locator('.detail-stat').filter({ hasText: 'not guaranteed drops' })).toBeVisible();
  await page.goto('/?kind=green&selected=green%3A4%3Aecf1ba7c4a1af6ae');
  await expectOriginalName(page,'Bonecage Scythe (unique)');
  await expect(page.locator('.description')).toContainText('unique scythe');
  await page.goto('/?kind=green&selected=green%3A4%3Afa6b4893b980e1a7');
  await expect(page.locator('.wiki-pending')).toContainText('has not been identified');
  await expect(page.getByRole('button', { name: 'Locate 1 on the map', exact: true })).toBeDisabled();
});
test('Wiki content supports bilingual search, revisions, PvP differences and skill learning', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: '搜尋資料' }).fill('Tainted Flesh');
  await page.locator('.result').first().click();
  await expectOriginalName(page,'Tainted Flesh');
  await expect(page.locator('.wiki-badge')).toContainText('在地化資料');
  await expect(page.locator('.wiki-provenance a[href*="oldid="]')).toHaveCount(1);
  await page.getByText('檢視舊版資料原文', { exact: true }).click();
  await expect(page.locator('.wiki-disclosure[open]')).toContainText('檢視舊版資料原文');
  await page.getByRole('textbox', { name: '搜尋資料' }).fill('Hundred Blades');
  await page.locator('.result').first().click();
  await expect(page.getByRole('heading', { name: 'PvP 版本', exact: true })).toBeVisible();
  await expect(page.locator('.detail-stat').filter({ hasText: '冷卻 20 秒' })).toBeVisible();
  await page.goto('/?kind=skill&selected=skill%3A4%3A295');
  await expect(page.getByRole('button', { name: '標記已學會', exact: true })).toBeVisible();
  await page.goto('/?kind=skill&selected=skill%3A3%3A292');
  await expectOriginalName(page,'Junundu Siege');
  await expect(page.locator('.progress-section')).toHaveCount(0);
});

test('story guide keeps plot spoilers collapsed and preserves alternative routes', async ({ page }) => {
  await page.goto('/');
  await selectOption(page.getByLabel('Language / 語言'), 'en');
  await page.getByRole('button', { name: 'Story guides', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Story guides', exact: true })).toBeVisible();
  await expect(page.locator('.story-guide')).toHaveCount(4);
  await expect(page.locator('.story-guide[open]')).toHaveCount(0);
  const nightfall = page.locator('.story-guide').nth(2);
  await nightfall.locator(':scope > summary').click();
  await expect(nightfall.locator('.story-note').filter({ hasText: 'alternative route' })).toBeVisible();
  await expect(nightfall.locator('a[href*="oldid="]')).toHaveCount(2);
});

test('collector detail uses the correct NPC and cost-specific trade variant', async ({ page }) => {
  await page.goto('/?kind=collector&selected=collector%3A3%3A128');
  await selectOption(page.getByLabel('Language / 語言'), 'en');
  await expectOriginalName(page,'Kaya (collector)');
  await expect(page.locator('.description')).toContainText('Vehtendi Valley');
  await expect(page.locator('.detail-stat').first()).toContainText('5 Heket Tongue');
  await page.goto('/?kind=collector&selected=collector%3A2%3A179');
  await expect(page.locator('.detail-stat').first()).toContainText('3 Imperial Commendation');
  await expect(page.locator('.detail-stat').filter({ hasText: 'Forbidden Key' })).toBeVisible();
  await expect(page.locator('.detail-stat').filter({ hasText: 'Identification Kit · Uses remaining: 25' })).toHaveCount(0);
  await page.goto('/?kind=collector&selected=collector%3A3%3A175');
  await expectOriginalName(page,'Smuggler (mesmer)');
  await expect(page.locator('.detail-stat').first()).toContainText('1 Kournan Coin');
});

test('search, map location, share URL and responsive layout',async({page})=>{
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('/'); await expect(page.getByRole('textbox',{name:'搜尋資料'})).toBeVisible();
  await page.getByRole('textbox',{name:'搜尋資料'}).fill('劈擊');
  await page.locator('.result').filter({hasText:'劈擊'}).first().click();
  await expect(page.locator('.detail-title-row h2')).toHaveText('劈擊');
  await page.getByRole('button',{name:'定位地點 1',exact:true}).click();
  await expect(page.locator('.atlas-marker.chosen').first()).toBeVisible();
  await expect.poll(()=>page.evaluate(()=>{const p=document.querySelector('.atlas-marker.chosen')!.getBoundingClientRect(),m=document.querySelector('.leaflet-host')!.getBoundingClientRect();return Math.abs(p.x+13-m.x-m.width/2)+Math.abs(p.y+13-m.y-m.height/2);})).toBeLessThan(3);
  const url=page.url();await page.reload();await expect(page.locator('.detail-title-row h2')).toHaveText('劈擊');expect(page.url()).toBe(url);
  await page.getByRole('button',{name:'放大',exact:true}).click();await page.getByRole('button',{name:'顯示完整地圖'}).click();
  await page.setViewportSize({width:390,height:844});await expect(page.getByTestId('atlas-map')).toBeVisible();
  await expect.poll(()=>page.evaluate(()=>{const p=document.querySelector('.atlas-marker.chosen')!.getBoundingClientRect(),m=document.querySelector('.leaflet-host')!.getBoundingClientRect();return Math.abs(p.x+13-m.x-m.width/2)+Math.abs(p.y+13-m.y-m.height/2);})).toBeLessThan(3);
  await page.locator('.mobile-nav').getByRole('button',{name:'查詢'}).click();await expect(page.getByRole('textbox',{name:'搜尋資料'})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);expect(errors).toEqual([]);
});
test('character isolation, notes, backup preview and recovery',async({page})=>{
  await page.goto('/');await page.getByRole('button',{name:'建立探索者',exact:true}).click();
  await page.getByRole('textbox',{name:'角色名稱'}).fill('伊洛那旅人');await page.getByRole('button',{name:'建立探索者',exact:true}).last().click();
  await page.getByRole('button',{name:'關閉對話框'}).click();
  await page.getByRole('textbox',{name:'搜尋資料'}).fill('劈擊');await page.locator('.result').first().click();
  await page.getByRole('button',{name:'標記已捕獲'}).click();await expect(page.getByRole('button',{name:'已完成 · 點選撤銷'})).toBeVisible();
  await page.reload();await expect(page.getByRole('button',{name:'已完成 · 點選撤銷'})).toBeVisible();
  await page.getByRole('button',{name:'新增筆記'}).click();await page.getByTestId('atlas-map').click({position:{x:300,y:300}});
  await page.getByRole('textbox',{name:'筆記內容'}).fill('從這裡開始');await page.getByRole('button',{name:'儲存筆記'}).click();
  await page.getByRole('button',{name:'資料備份',exact:true}).click();
  const downloadPromise=page.waitForEvent('download');await page.getByRole('button',{name:/匯出個人資料/}).click();const download=await downloadPromise;const filename=await download.path();
  await page.getByRole('button',{name:'關閉對話框'}).click();await page.getByRole('button',{name:'管理角色'}).click();
  await page.getByRole('textbox',{name:'角色名稱'}).fill('第二位角色');await page.getByRole('button',{name:'建立探索者',exact:true}).click();await page.getByRole('button',{name:'關閉對話框'}).click();
  await expect(page.getByRole('button',{name:'標記已捕獲'})).toBeVisible();
  await page.getByRole('button',{name:'資料備份',exact:true}).click();await page.getByLabel('匯入備份檔案').setInputFiles(filename!);
  await expect(page.getByText('1 位角色', {exact:true})).toBeVisible();await page.getByRole('button',{name:'確認取代並還原'}).click();
  await expect(page.getByRole('button',{name:'已完成 · 點選撤銷'})).toBeVisible();await expect(page.locator('.atlas-marker.note')).toHaveCount(1);
  await page.getByLabel('匯入備份檔案').setInputFiles({name:'bad.json',mimeType:'application/json',buffer:Buffer.from('{"version":99}')});await expect(page.getByRole('status')).toContainText('不支援');await expect(page.getByRole('button',{name:'已完成 · 點選撤銷'})).toBeVisible();
});
test('all categories and offline visited resources',async({page,context})=>{
  await page.goto('/');await expect(page.locator('.result').first()).toBeVisible();
  for(const name of ['Boss / 來源','裝備','收藏家','寵物','寶藏','區域']) { await page.getByRole('button',{name,exact:true}).first().click(); await page.locator('.result').first().click();await expect(page.locator('.detail-title-row h2')).toBeVisible(); }
  await page.evaluate(async()=>{await navigator.serviceWorker.ready;if(!navigator.serviceWorker.controller)await new Promise<void>(r=>navigator.serviceWorker.addEventListener('controllerchange',()=>r(),{once:true}));});
  await expect(page.locator('.leaflet-image-layer')).toBeVisible();await page.waitForFunction(()=>{const i=document.querySelector('.leaflet-image-layer') as HTMLImageElement;return i?.complete&&i.naturalWidth>0;});
  await expect.poll(async()=>page.evaluate(async()=>{const i=document.querySelector('.leaflet-image-layer') as HTMLImageElement;return !!await caches.match(i.src);})).toBe(true);
  await context.setOffline(true);await page.reload();await expect(page.getByTestId('atlas-map')).toBeVisible();await expect(page.locator('.result').first()).toBeVisible();
  await page.waitForFunction(()=>{const i=document.querySelector('.leaflet-image-layer') as HTMLImageElement;return i?.complete&&i.naturalWidth>0;});await context.setOffline(false);
});
test('treasure dates, vanquishing, filters and layer switches persist',async({page})=>{
  await page.goto('/');await page.getByRole('button',{name:'建立探索者',exact:true}).click();await page.getByRole('textbox',{name:'角色名稱'}).fill('成就記錄者');await page.getByRole('button',{name:'建立探索者',exact:true}).last().click();await page.getByRole('button',{name:'關閉對話框'}).click();
  await page.getByRole('button',{name:'寶藏',exact:true}).first().click();await page.locator('.result').first().click();await page.getByLabel('寶藏開啟日期').fill('2026-01-15');await page.getByRole('button',{name:'標記已開啟'}).click();await expect(page.getByText('上次開啟：2026-01-15')).toBeVisible();await page.reload();await expect(page.getByText('上次開啟：2026-01-15')).toBeVisible();
  await page.getByRole('button',{name:'區域',exact:true}).first().click();await page.getByText('僅顯示可追蹤的未完成目標').click();await page.locator('.result').first().click();await page.getByRole('button',{name:'標記已清圖'}).click();await expect(page.getByRole('button',{name:'已完成 · 點選撤銷'})).toBeVisible();
  await page.getByText('僅顯示可追蹤的未完成目標').click();await page.getByRole('button',{name:'技能',exact:true}).first().click();await selectOption(page.getByLabel('篇章篩選'), '2');await selectOption(page.getByLabel('地區篩選'), '2:2');await selectOption(page.getByLabel('職業篩選'), '7');
  await expect(page.locator('.result').first()).toBeVisible();await expect(page.getByLabel('地圖地區')).toHaveAttribute('data-value', '2:2');
  await page.locator('.result').first().click();await expect(page.locator('.atlas-marker.skill.chosen').first()).toBeVisible();
  const layer=page.locator('.legend-items').getByRole('button',{name:'技能',exact:false});await layer.click();await expect(layer).toHaveAttribute('aria-pressed','false');await expect(page.locator('.atlas-marker.skill')).toHaveCount(0);await page.reload();await expect(page.locator('.legend-items').getByRole('button',{name:'技能',exact:false})).toHaveAttribute('aria-pressed','false');
  await expect(page.locator('.atlas-marker.skill')).toHaveCount(0);
});
test('type changes clear hidden filters and regional results locate within their region',async({page})=>{
  await page.goto('/');await page.locator('.result').first().waitFor();
  await selectOption(page.getByLabel('職業篩選'), '1');await selectOption(page.getByLabel('技能屬性篩選'), 'axe-mastery');
  await page.getByRole('button',{name:'Boss / 來源',exact:true}).first().click();
  await expect(page.getByLabel('技能屬性篩選')).toHaveCount(0);await expect(page.locator('.result').first()).toBeVisible();
  expect(new URL(page.url()).searchParams.has('attribute')).toBe(false);
  await page.getByRole('button',{name:'裝備',exact:true}).first().click();
  await expect(page.getByLabel('職業篩選')).toHaveCount(0);await expect(page.locator('.result').first()).toBeVisible();
  expect(new URL(page.url()).searchParams.has('profession')).toBe(false);
  await page.goto('/?kind=skill&campaign=2&region=2%3A2&map=2%3A2&q='+encodeURIComponent('劈擊'));
  await page.locator('.result').first().click();
  await expect(page.getByLabel('地圖地區')).toHaveAttribute('data-value', '2:2');await expect(page.getByLabel('地區篩選')).toHaveAttribute('data-value', '2:2');
  await expect(page.locator('.atlas-marker.chosen').first()).toBeVisible();
  await page.reload();await expect(page.getByLabel('地圖地區')).toHaveAttribute('data-value', '2:2');
  await page.goto('/?kind=boss&attribute='+encodeURIComponent('精通斧術'));
  await expect(page.locator('.result').first()).toBeVisible();
  expect(new URL(page.url()).searchParams.has('attribute')).toBe(false);
});
test('tabs synchronize progress and a stale tab cannot overwrite it',async({page,context})=>{
  await page.goto('/');await page.getByRole('button',{name:'建立探索者',exact:true}).click();
  await page.getByRole('textbox',{name:'角色名稱'}).fill('跨頁探索者');await page.getByRole('button',{name:'建立探索者',exact:true}).last().click();await page.getByRole('button',{name:'關閉對話框'}).click();
  const other=await context.newPage();await other.goto('/');await other.locator('.result').first().waitFor();
  const stale=await context.newPage();
  await stale.addInitScript(()=>Object.defineProperty(globalThis,'BroadcastChannel',{value:undefined,configurable:true}));
  await stale.goto('/');await stale.locator('.result').first().waitFor();
  await page.getByLabel('搜尋資料').fill('劈擊');await page.locator('.result').first().click();await page.getByRole('button',{name:'標記已捕獲'}).click();
  await expect(other.locator('.character-summary small')).toHaveText('已記錄 1 個技能');
  await expect(stale.locator('.character-summary small')).toHaveText('已記錄 0 個技能');
  const layer=stale.locator('.legend-items').getByRole('button',{name:'Boss / 來源',exact:false});await layer.click();await expect(layer).toHaveAttribute('aria-pressed','false');
  await expect(stale.locator('.character-summary small')).toHaveText('已記錄 1 個技能');
  await page.reload();await expect(page.getByRole('button',{name:'已完成 · 點選撤銷'})).toBeVisible();
  await page.getByLabel('搜尋資料').fill('毁灭之鎚');await page.locator('.result').first().click();
  await other.getByLabel('搜尋資料').fill('战斗愤怒');await other.locator('.result').first().click();
  await Promise.all([page.getByRole('button',{name:'標記已捕獲'}).click(),other.getByRole('button',{name:'標記已捕獲'}).click()]);
  await expect(page.locator('.character-summary small')).toHaveText('已記錄 3 個技能');await expect(other.locator('.character-summary small')).toHaveText('已記錄 3 個技能');
  await page.reload();await expect(page.locator('.character-summary small')).toHaveText('已記錄 3 個技能');
  await other.close();await stale.close();
});
test('opening the report preserves the HTML shell for offline reloads',async({page,context})=>{
  await page.goto('/');await page.locator('.result').first().waitFor();
  await page.evaluate(async()=>{await navigator.serviceWorker.ready;if(!navigator.serviceWorker.controller)await new Promise<void>(r=>navigator.serviceWorker.addEventListener('controllerchange',()=>r(),{once:true}));});
  await page.getByRole('button',{name:'資料說明'}).click();
  const popupPromise=page.waitForEvent('popup');await page.getByRole('link',{name:'檢視完整資料驗證報告'}).click();const popup=await popupPromise;await popup.waitForLoadState();
  await expect.poll(()=>page.evaluate(async()=>!!await caches.match(new URL('data/report.json',location.href)))).toBe(true);
  expect(await page.evaluate(async()=>(await caches.match(location.origin+'/'))?.headers.get('content-type'))).toContain('text/html');
  await popup.close();await context.setOffline(true);await page.reload();await expect(page.getByTestId('atlas-map')).toBeVisible();await expect(page.locator('.result').first()).toBeVisible();
  await context.setOffline(false);
});
