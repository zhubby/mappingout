/**
 * [INPUT]: 完整同盟獎勵備註、20字段與真實catalog HTTP及worker。
 * [OUTPUT]: 四例讀回全部20字段；兩來源代表驗證名稱搜尋、備註索引邊界、成本收益與三寬度。
 * [POS]: NPC備註只讀驗收；原文以完整JSON披露。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import {expect,test,type BrowserContext,type Locator,type Page} from '@playwright/test';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
import {fields,groups} from './alliance-faction-notes-pass-113.fixture';
type Locale='zh-TW'|'en';
type PersonalWrite={operation:string;url:string};
const dataPaths=['/data/catalog.json','/data/i18n/en/catalog.json','/data/i18n/zh-TW/catalog.json'];
const worker=(url:string)=>/^\/build\/content\.worker-[^/]+\.js$/.test(new URL(url).pathname);
async function watchPersonal(context:BrowserContext,locale:Locale,writes:PersonalWrite[]){
 await context.exposeBinding('__skillTextRecordWrite',(_source,event:PersonalWrite)=>writes.push(event));
 await context.addInitScript(loc=>{
  localStorage.setItem('mappingout.locale',loc);
  const state=window as unknown as {__skillTextWrites:PersonalWrite[];__skillTextRecordWrite:(event:PersonalWrite)=>Promise<unknown>};state.__skillTextWrites=[];
  const report=(operation:string)=>{const event={operation,url:location.href};state.__skillTextWrites.push(event);void state.__skillTextRecordWrite(event).catch(()=>{});};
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
   Object.defineProperty(Storage.prototype,method,{configurable:true,writable:true,value:function(this:Storage,...args:unknown[]){if(this===localStorage&&(method==='clear'||args[0]!=='mappingout.locale'))report('localStorage.'+method+':'+String(args[0]??''));return Reflect.apply(original,this,args);}});
  }
 },locale);
}
async function personalSnapshot(page:Page){
 await expect.poll(()=>page.evaluate(async()=>(await indexedDB.databases()).some(db=>db.name==='mappingout'&&db.version===3))).toBe(true);
 const personal=await page.evaluate(async()=>new Promise((resolve,reject)=>{
  const request=indexedDB.open('mappingout',3);request.onerror=()=>reject(request.error);
  request.onsuccess=()=>{const db=request.result,tx=db.transaction('personal','readonly'),store=tx.objectStore('personal'),keys=store.getAllKeys(),values=store.getAll();tx.oncomplete=()=>{db.close();resolve({version:db.version,keys:keys.result,values:values.result});};tx.onerror=()=>{db.close();reject(tx.error);};};
 }));
 expect(personal).toEqual({version:3,keys:[],values:[]});
 expect(await page.evaluate(()=>(window as unknown as {__skillTextWrites:PersonalWrite[]}).__skillTextWrites)).toEqual([]);
 return personal;
}

async function geometry(page:Page,target:Locator,width:number){
 await page.setViewportSize({width,height:1000});if(width<801)await page.locator('.mobile-nav button').last().click();await target.scrollIntoViewIfNeeded();await expect(target).toBeVisible();
 const reading=await target.evaluate(element=>{
  const scroll=element.closest('.detail-scroll') as HTMLElement,range=document.createRange();range.selectNodeContents(element);
  const last=[...range.getClientRects()].at(-1)!;
  scroll.scrollBy({top:Math.max(0,last.bottom-Math.min(innerHeight,scroll.getBoundingClientRect().bottom)+12),behavior:'instant'});
  const rectangles=[...range.getClientRects()],lastLine=rectangles.at(-1)!,box=element.getBoundingClientRect(),container=scroll.getBoundingClientRect();
  const bounds=(r:DOMRect)=>({left:r.left,right:r.right,top:r.top,bottom:r.bottom});
  return {width:innerWidth,documentWidth:document.documentElement.scrollWidth,scrollWidth:element.scrollWidth,clientWidth:element.clientWidth,
   container:{left:Math.max(0,container.left),right:Math.min(innerWidth,container.right),top:Math.max(0,container.top),bottom:Math.min(innerHeight,container.bottom)},
   box:bounds(box),end:bounds(lastLine),lines:rectangles.map(bounds)};
 });
 expect(reading.width).toBe(width);expect(reading.documentWidth).toBeLessThanOrEqual(width+1);expect(reading.scrollWidth).toBeLessThanOrEqual(reading.clientWidth+1);
 expect(reading.lines.length).toBeGreaterThan(0);
 for(const line of reading.lines){expect(line.left).toBeGreaterThanOrEqual(reading.container.left-1);expect(line.right).toBeLessThanOrEqual(reading.container.right+1);}
 expect(reading.end.top).toBeGreaterThanOrEqual(reading.container.top-1);expect(reading.end.bottom).toBeLessThanOrEqual(reading.container.bottom+1);
 return reading;
}



type RawRecord={id:string;npc:{notes:string};[key:string]:unknown};
async function openNotes(page:Page,locale:Locale){
 const summary=page.locator('.detail-scroll details > summary').filter({hasText:locale==='zh-TW'?/^NPC 備註$/:/^NPC notes$/});
 await expect(summary).toHaveCount(1);const box=summary.locator('..');if(!await box.evaluate(e=>(e as HTMLDetailsElement).open))await summary.click();return box.locator(':scope > p');
}
test.describe('Alliance faction notes pass 113 through the real worker',()=>{
 test.use({serviceWorkers:'block'});
 for(const locale of ['zh-TW','en'] as const)for(const group of groups)test(`pass 113 NPC notes group ${group.id} in ${locale}`,async({page,context},testInfo)=>{
  test.setTimeout(240000);const writes:PersonalWrite[]=[],errors:string[]=[],http:unknown[]=[],pending:Promise<void>[]=[],packFields:unknown[]=[],queries:unknown[]=[],bodies:unknown[]=[],readings:unknown[]=[],quantities:unknown[]=[],originals:unknown[]=[],restorations:unknown[]=[],images:unknown[]=[];
  const packs=new Map<string,Record<string,string>>();let rawCatalog:{records:RawRecord[]}|undefined;
  await watchPersonal(context,locale,writes);page.on('pageerror',e=>errors.push(e.message));
  context.on('response',response=>{const path=new URL(response.url()).pathname;if(!dataPaths.includes(path))return;pending.push((async()=>{
   expect(response.status()).toBe(200);const body=await response.body();expect(body.equals(readFileSync('public'+path))).toBe(true);expect(body.equals(readFileSync('dist'+path))).toBe(true);http.push({path,sha256:createHash('sha256').update(body).digest('hex'),bytes:body.length});const data=JSON.parse(body.toString('utf8'));if(path.includes('/i18n/'))packs.set(path,data.fields);else rawCatalog=data;
  })().catch(e=>{errors.push(String(e));}));});
  try{
   for(const key of group.keys){
    const field=fields.find(x=>x.key===key)!,expected=locale==='en'?field.en:field.zh;
    await page.setViewportSize({width:1440,height:1000});await page.goto('/?'+new URLSearchParams({kind:'boss',selected:field.id}));await expect(page.locator('.detail-title-row h2')).toHaveText(field.names[locale],{timeout:25000});await Promise.all(pending);await personalSnapshot(page);
    const raw=rawCatalog!.records.find(x=>x.id===field.id)!;expect(raw.npc.notes).toBe(field.en);const target=await openNotes(page,locale);
    if(key===group.keys[0])for(const pf of [field,...fields.filter(f=>f.key!==key)])for(const lang of ['en','zh-TW'] as const){const wanted=lang==='en'?pf.en:pf.zh,actual=packs.get('/data/i18n/'+lang+'/catalog.json')?.[pf.key];packFields.push({key:pf.key,locale:lang,expected:wanted,actual});expect(actual).toBe(wanted);}
    await expect(target).toHaveText(expected);bodies.push({id:field.id,key,expected,actual:await target.textContent()});
    const search=page.getByRole('textbox',{name:locale==='zh-TW'?'搜尋資料':'Search information'}),result=page.locator('.result.selected').filter({has:page.getByText(field.names[locale],{exact:true})});
    await search.fill('pass113-npc-notes-no-match');await expect(page.locator('.result')).toHaveCount(0);const query=field.names[locale];await search.fill(query);await expect(result).toHaveCount(1);expect(new URL(page.url()).searchParams.get('q')).toBe(query);queries.push({id:field.id,key,kind:'localized-positive',query,found:true,actual:await result.count(),total:await page.locator('.result').count()});await result.click();await expect(page.locator('.detail-title-row h2')).toHaveText(field.names[locale]);
    const negative=expected.replace(/\s+/g,' ').trim();await search.fill(negative);await expect(page.locator('.result')).toHaveCount(0);expect(new URL(page.url()).searchParams.get('q')).toBe(negative);queries.push({id:field.id,key,kind:'notes-excluded-negative',query:negative,found:false,actual:await result.count(),total:await page.locator('.result').count()});
    await search.fill('');await expect(search).toHaveValue('');await expect.poll(()=>new URL(page.url()).searchParams.get('selected')).toBe(field.id);await expect(page.locator('.detail-title-row h2')).toHaveText(field.names[locale]);await openNotes(page,locale);await expect(target).toHaveText(expected);
    const disclosure=page.locator('.detail-scroll .original-content');await disclosure.locator(':scope > summary').click();const original=JSON.parse(await disclosure.locator('pre').innerText());expect(original).toEqual(raw);expect(original.npc.notes).toBe(field.en);originals.push({id:field.id,key,original,expectedEnglish:field.en,actualEnglish:original.npc.notes});await disclosure.locator(':scope > summary').click();await expect(target).toHaveText(expected);restorations.push({id:field.id,key,expected,actual:await target.textContent()});
    for(const width of [1440,390,320]){readings.push({id:field.id,key,expected,actual:await target.textContent(),geometry:await geometry(page,target,width)});const actualText=(await target.textContent())!,roles=field.quantityRoles.map(r=>({role:r.role,expected:locale==='en'?r.en:r.zh,occurrences:actualText.split(locale==='en'?r.en:r.zh).length-1}));for(const role of roles)expect(role.occurrences).toBe(1);quantities.push({id:field.id,key,width,roles});}
    const file=`pass113-${field.id.replaceAll(':','-')}-notes-${locale}-320.png`,path=testInfo.outputPath(file);await page.screenshot({path,animations:'disabled'});images.push({id:field.id,key,path,sha256:createHash('sha256').update(readFileSync(path)).digest('hex')});await testInfo.attach(file,{path,contentType:'image/png'});
   }
   await Promise.all(pending);await personalSnapshot(page);expect(writes).toEqual([]);expect(errors).toEqual([]);expect(page.workers().filter(w=>worker(w.url()))).toHaveLength(1);
  }finally{await Promise.all(pending);const path=testInfo.outputPath('pass113-npc-notes-evidence.json');writeFileSync(path,JSON.stringify({version:1,pass:113,locale,group:group.id,packFields,queries,bodies,readings,quantities,originals,restorations,images,http,writes,errors,testErrors:testInfo.errors.map(e=>e.message)},null,2)+'\n');await testInfo.attach('pass113-npc-notes-evidence',{path,contentType:'application/json'});}
 });
});
