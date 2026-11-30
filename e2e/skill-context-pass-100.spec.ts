/**
 * [INPUT]: 54組完整效果條件預期、正式HTTP與既有技能資料。
 * [OUTPUT]: 驗證69字段、58版本、雙語搜尋及三寬度零寫入。
 * [POS]: 第100輪陷阱期限、骨灰持有與體力竊取驗收；沿用真實worker與原文切換。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import {expect,test,type BrowserContext,type Locator,type Page} from '@playwright/test';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
import {texts,groups} from './skill-context-pass-100.fixture';
type Locale='zh-TW'|'en';
type PersonalWrite={operation:string;url:string};
const dataPaths=['catalog','skills'].flatMap(dataset=>['/data/'+dataset+'.json','/data/i18n/en/'+dataset+'.json','/data/i18n/zh-TW/'+dataset+'.json']);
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
async function ensureGrowthOpen(page:Page){
 const growth=page.locator('.skill-growth');
 if(await growth.getAttribute('open')===null)await growth.locator(':scope > summary').click();
 await expect(growth).toHaveAttribute('open','');await expect(growth.locator(':scope > .skill-effects')).toBeVisible();
}

async function geometry(page:Page,target:Locator,width:number){
 await page.setViewportSize({width,height:1000});await target.scrollIntoViewIfNeeded();await expect(target).toBeVisible();
 const reading=await target.evaluate(element=>{
  const scroll=element.closest('.feature-page') as HTMLElement,range=document.createRange();range.selectNodeContents(element);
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

test.describe('complete skill condition pass 100 through the real worker',()=>{
 test.use({serviceWorkers:'block'});
 for(const locale of ['zh-TW','en'] as const)for(const group of groups)test(`pass 100 skill context group ${group.id} in ${locale}`,async({page,context},testInfo)=>{
  test.setTimeout(240000);
  const writes:PersonalWrite[]=[],errors:string[]=[],http:unknown[]=[],pending:Promise<void>[]=[],readings:unknown[]=[],queries:unknown[]=[],images:unknown[]=[],packFields:unknown[]=[];
  const packs=new Map<string,Record<string,string>>();
  await watchPersonal(context,locale,writes);page.on('pageerror',error=>errors.push(error.message));
  context.on('response',response=>{
   const path=new URL(response.url()).pathname;if(!dataPaths.includes(path))return;
   pending.push((async()=>{
    expect(response.status()).toBe(200);const body=await response.body();expect(body.equals(readFileSync('public'+path))).toBe(true);expect(body.equals(readFileSync('dist'+path))).toBe(true);
    http.push({path,sha256:createHash('sha256').update(body).digest('hex'),bytes:body.length});
    if(path.includes('/i18n/'))packs.set(path,JSON.parse(body.toString('utf8')).fields);
   })().catch(error=>{errors.push(String(error));}));
  });
  try{
   for(const [sampleIndex,sample] of group.variants.entries()){
    const idQuery='id:'+JSON.stringify(sample.variantId);
    await page.setViewportSize({width:1440,height:1000});await page.goto('/?'+new URLSearchParams({view:'skills',skill:sample.skillId,sVersion:sample.variantId,sq:idQuery,sRank:'12'}));
    await expect(page.locator('.skill-article')).toBeVisible({timeout:25000});await expect(page.locator('.skill-result')).toHaveCount(1);await expect(page.locator('.skill-version-card')).toHaveCount(1);
    await Promise.all(pending);await personalSnapshot(page);
    for(const lang of ['zh-TW','en'] as const)for(const field of sample.fields){
     const item=texts.find(item=>item.id===field.textId)!,expected=lang==='en'?item.en:field.expectedZh,actual=packs.get('/data/i18n/'+lang+'/skills.json')?.[field.key];
     packFields.push({key:field.key,locale:lang,expected,actual});expect(actual).toBe(expected);
    }
    const search=page.locator('.skill-search input'),item=texts.find(item=>item.id===sample.fields[0].textId)!;
    for(const [value,found]of [[item.en,locale==='en'||sample.englishLabelInChinese],[sample.fields[0].expectedZh,locale==='zh-TW']] as const){
     await search.fill(found?'id:"skill-version:pass100-no-match"':idQuery);await expect(page.locator('.skill-result')).toHaveCount(found?0:1);
     const query=idQuery+' effect:(label:'+JSON.stringify(value)+')';await search.fill(query);await expect(page.locator('.skill-result')).toHaveCount(found?1:0);await expect(page.locator('.skill-article')).toHaveCount(found?1:0);
     await expect(page.locator('.skill-query-error')).toHaveCount(0);expect(new URL(page.url()).searchParams.get('sq')).toBe(query);queries.push({query,found,actual:await page.locator('.skill-result').count()});
    }
    await search.fill('id:"skill-version:pass100-no-match"');await expect(page.locator('.skill-result')).toHaveCount(0);
    await search.fill(idQuery);await expect(page.locator('.skill-result')).toHaveCount(1);await expect(page.locator('.skill-article')).toBeVisible();
    for(const mode of locale==='zh-TW'?['localized','original']as const:['localized']as const){
     if(mode==='original')await page.getByRole('button',{name:'閱讀英文技能原文',exact:true}).click();
     await ensureGrowthOpen(page);await expect(page.locator('.skill-effect')).toHaveCount(sample.effectOrder.length);
     for(const field of sample.fields){
      const item=texts.find(item=>item.id===field.textId)!,expected=mode==='original'||locale==='en'?item.en:field.expectedZh;
      const card=page.locator('.skill-effect').nth(field.index),target=field.leaf==='label'?card.locator(':scope > div > strong').first():card.locator('.skill-condition');
      await expect(target).toHaveText(expected);await expect(card.locator('.skill-effect-number > strong')).toHaveText(String(field.value));
      for(const width of [1440,390,320])readings.push({key:field.key,expected,actual:await target.textContent(),mode,locale,value:field.value,actualValue:await card.locator('.skill-effect-number > strong').textContent(),geometry:await geometry(page,target,width)});
     }
     if(sampleIndex===group.variants.length-1){
      const file=`pass100-group-${group.id}-${locale}-${mode}-320.png`,path=testInfo.outputPath(file);await page.screenshot({path,animations:'disabled'});images.push({path,sha256:createHash('sha256').update(readFileSync(path)).digest('hex'),mode});await testInfo.attach(file,{path,contentType:'image/png'});
     }
    }
    if(locale==='zh-TW'){await page.getByRole('button',{name:'閱讀中文技能說明',exact:true}).click();const field=sample.fields[0],expected=field.expectedZh;const card=page.locator('.skill-effect').nth(field.index);await expect(field.leaf==='label'?card.locator(':scope > div > strong').first():card.locator('.skill-condition')).toHaveText(expected);}
   }
   await Promise.all(pending);await personalSnapshot(page);expect(writes).toEqual([]);expect(errors).toEqual([]);expect(page.workers().filter(item=>worker(item.url()))).toHaveLength(1);
  }finally{
   await Promise.all(pending);const path=testInfo.outputPath('pass100-context-evidence.json');writeFileSync(path,JSON.stringify({version:1,pass:100,locale,group:group.id,variantCount:group.variants.length,packFields,queries,readings,images,http,writes,errors,testErrors:testInfo.errors.map(item=>item.message)},null,2)+'\n');await testInfo.attach('pass100-context-evidence',{path,contentType:'application/json'});
  }
 });
});
