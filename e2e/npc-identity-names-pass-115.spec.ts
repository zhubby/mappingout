/**
 * [INPUT]: 九個固定NPC完整名稱、160字段與歷史別名。
 * [OUTPUT]: 十二例繁英包讀回、來源查詢與三寬度畫面。
 * [POS]: 地圖驗證名稱；技能title只驗證包與索引，完整取得段落保持既有狀態。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import {expect,test,type BrowserContext,type Locator,type Page} from '@playwright/test';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
import {fields,groups} from './npc-identity-names-pass-115.fixture';
type Locale='zh-TW'|'en';
type PersonalWrite={operation:string;url:string};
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


async function geometry(page:Page,target:Locator,width:number,family:string){
 await page.setViewportSize({width,height:1000});if(family==='catalog'&&width<801)await page.locator('.mobile-nav button').last().click();await target.scrollIntoViewIfNeeded();await expect(target).toBeVisible();
 const reading=await target.evaluate(element=>{
  const scroll=element.closest('.detail-scroll,.feature-page') as HTMLElement,range=document.createRange();range.selectNodeContents(element);
  const last=[...range.getClientRects()].at(-1)!;scroll.scrollBy({top:Math.max(0,last.bottom-Math.min(innerHeight,scroll.getBoundingClientRect().bottom)+12),behavior:'instant'});
  const rectangles=[...range.getClientRects()],lastLine=rectangles.at(-1)!,box=element.getBoundingClientRect(),container=scroll.getBoundingClientRect();
  const bounds=(r:DOMRect)=>({left:r.left,right:r.right,top:r.top,bottom:r.bottom});
  return {width:innerWidth,documentWidth:document.documentElement.scrollWidth,scrollWidth:element.scrollWidth,clientWidth:element.clientWidth,container:{left:Math.max(0,container.left),right:Math.min(innerWidth,container.right),top:Math.max(0,container.top),bottom:Math.min(innerHeight,container.bottom)},box:bounds(box),end:bounds(lastLine),lines:rectangles.map(bounds)};
 });
 expect(reading.width).toBe(width);expect(reading.documentWidth).toBeLessThanOrEqual(width+1);expect(reading.scrollWidth).toBeLessThanOrEqual(reading.clientWidth+1);expect(reading.lines.length).toBeGreaterThan(0);
 for(const line of reading.lines){expect(line.left).toBeGreaterThanOrEqual(reading.container.left-1);expect(line.right).toBeLessThanOrEqual(reading.container.right+1);}
 expect(reading.end.top).toBeGreaterThanOrEqual(reading.container.top-1);expect(reading.end.bottom).toBeLessThanOrEqual(reading.container.bottom+1);return reading;
}
test.describe('NPC identity names pass 115 through the real worker',()=>{
 test.use({serviceWorkers:'block'});
 for(const locale of ['zh-TW','en'] as const)for(const group of groups)test(`pass 115 ${group.family} names group ${group.id} in ${locale}`,async({page,context},testInfo)=>{
  test.setTimeout(240000);const writes:PersonalWrite[]=[],errors:string[]=[],http:unknown[]=[],pending:Promise<void>[]=[],packFields:unknown[]=[],queries:unknown[]=[],bodies:unknown[]=[],readings:unknown[]=[],originals:unknown[]=[],restorations:unknown[]=[],images:unknown[]=[];
  const family=group.family,dataPaths=['/data/'+family+'.json','/data/i18n/en/'+family+'.json','/data/i18n/zh-TW/'+family+'.json'],packs=new Map<string,Record<string,string>>();let rawData:any;
  await watchPersonal(context,locale,writes);page.on('pageerror',e=>errors.push(e.message));
  context.on('response',response=>{const path=new URL(response.url()).pathname;if(!dataPaths.includes(path))return;pending.push((async()=>{
   expect(response.status()).toBe(200);const body=await response.body();expect(body.equals(readFileSync('public'+path))).toBe(true);expect(body.equals(readFileSync('dist'+path))).toBe(true);http.push({path,sha256:createHash('sha256').update(body).digest('hex'),bytes:body.length});const data=JSON.parse(body.toString('utf8'));if(path.includes('/i18n/'))packs.set(path,data.fields);else rawData=data;
  })().catch(e=>{errors.push(String(e));}));});
  try{
   for(const [index,sample] of group.samples.entries()){
    const field=fields.find(x=>x.dataset===family&&x.key===sample.key)!,name=locale==='en'?field.en:field.zh,idQuery='id:'+JSON.stringify(sample.variant);
    await page.setViewportSize({width:1440,height:1000});await page.goto('/?'+new URLSearchParams(family==='catalog'?{kind:'boss',selected:sample.id}:{view:'skills',skill:sample.id,sVersion:sample.variant,sq:idQuery}));
    await expect(page.locator(family==='catalog'?'.detail-title-row h2':'.skill-article')).toBeVisible({timeout:25000});await Promise.all(pending);await personalSnapshot(page);
    if(index===0)for(const pf of fields.filter(f=>f.dataset===family))for(const lang of ['en','zh-TW'] as const){const expected=lang==='en'?pf.en:pf.zh,actual=packs.get('/data/i18n/'+lang+'/'+family+'.json')?.[pf.key];packFields.push({dataset:family,key:pf.key,locale:lang,expected,actual});expect(actual).toBe(expected);}
    let target:Locator,expected:string;
    if(family==='catalog'){target=page.locator('.detail-title-row h2');expected=name;}
    else{target=page.locator('.skill-acquisition > div').nth(sample.acquisition).locator(':scope > p');expected=sample.body[locale];await expect(page.locator('#skill-title')).toHaveText(sample.skillNames[locale]);await expect(page.locator('.skill-result')).toHaveCount(1);}
    await expect(target).toHaveText(expected);bodies.push({key:sample.key,kind:family==='catalog'?'reviewed-name':'unchanged-acquisition-prose',expected,actual:await target.textContent()});
    const search=family==='catalog'?page.getByRole('textbox',{name:locale==='zh-TW'?'搜尋資料':'Search information'}):page.locator('.skill-search input');
    for(const [kind,value] of [['localized',name],['english',field.en],['legacy',field.old]] as const){
     const query=family==='catalog'?value:idQuery+' source:'+JSON.stringify(value),sentinel=family==='catalog'?'pass115-name-no-match':'id:"skill-version:pass115-no-match"';await search.fill(sentinel);await expect(page.locator(family==='catalog'?'.result':'.skill-article')).toHaveCount(0);
     await search.fill(query);const result=page.locator(family==='catalog'?'.result.selected':'.skill-article');await expect(result).toHaveCount(1);expect(new URL(page.url()).searchParams.get(family==='catalog'?'q':'sq')).toBe(query);
     if(family==='catalog')expect(new URL(page.url()).searchParams.get('selected')).toBe(sample.id);else await expect(page.locator('.skill-query-error')).toHaveCount(0);
     queries.push({key:sample.key,kind,query,value,found:true,actual:await result.count()});
    }
    const negative=family==='catalog'?'pass115-absent-full-name':idQuery+' source:'+JSON.stringify(sample.negativeSource);await search.fill(negative);await expect(page.locator(family==='catalog'?'.result':'.skill-article')).toHaveCount(0);expect(new URL(page.url()).searchParams.get(family==='catalog'?'q':'sq')).toBe(negative);queries.push({key:sample.key,kind:'absent-name',query:negative,found:false,actual:0});
    await search.fill(family==='catalog'?'':idQuery);await expect(target).toHaveText(expected);await expect.poll(()=>new URL(page.url()).searchParams.get(family==='catalog'?'selected':'sVersion')).toBe(family==='catalog'?sample.id:sample.variant);
    if(family==='catalog'){
     const raw=rawData.records.find((x:any)=>x.id===sample.id),disclosure=page.locator('.detail-scroll .original-content');await disclosure.locator(':scope > summary').click();const original=JSON.parse(await disclosure.locator('pre').innerText());expect(original).toEqual(raw);expect(original.npc.title).toBe(field.en);originals.push({key:sample.key,kind:'complete-record-json',original,expectedEnglish:field.en,actualEnglish:original.npc.title});await disclosure.locator(':scope > summary').click();
    }else{
     const raw=rawData.skills.find((s:any)=>s.id===sample.id).variants.find((v:any)=>v.id===sample.variant).acquisition[sample.acquisition];expect(raw.title).toBe(field.en);expect(raw.text).toBe(sample.body.en);
     if(locale==='zh-TW')await page.getByRole('button',{name:'閱讀英文技能原文',exact:true}).click();await expect(target).toHaveText(sample.body.en);originals.push({key:sample.key,kind:'unchanged-acquisition-prose-toggle',expectedEnglish:sample.body.en,actualEnglish:await target.textContent(),rawTitle:raw.title});if(locale==='zh-TW')await page.getByRole('button',{name:'閱讀中文技能說明',exact:true}).click();
    }
    await expect(target).toHaveText(expected);restorations.push({key:sample.key,expected,actual:await target.textContent()});
    for(const width of [1440,390,320])readings.push({key:sample.key,expected,actual:await target.textContent(),geometry:await geometry(page,target,width,family)});
    const file=`pass115-${family}-${index+1}-group${group.id}-${locale}-320.png`,path=testInfo.outputPath(file);await page.screenshot({path,animations:'disabled'});images.push({key:sample.key,path,sha256:createHash('sha256').update(readFileSync(path)).digest('hex')});await testInfo.attach(file,{path,contentType:'image/png'});
   }
   await Promise.all(pending);await personalSnapshot(page);expect(writes).toEqual([]);expect(errors).toEqual([]);expect(page.workers().filter(w=>worker(w.url()))).toHaveLength(1);
  }finally{await Promise.all(pending);const path=testInfo.outputPath('pass115-name-evidence.json');writeFileSync(path,JSON.stringify({version:1,pass:115,locale,family,group:group.id,packFields,queries,bodies,readings,originals,restorations,images,http,writes,errors,testErrors:testInfo.errors.map(e=>e.message)},null,2)+'\n');await testInfo.attach('pass115-name-evidence',{path,contentType:'application/json'});}
 });
});
