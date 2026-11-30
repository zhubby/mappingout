/**
 * [INPUT]: 第107輪固定繁英預期與已完成的防抖查詢狀態。
 * [OUTPUT]: 八例驗證22字段、10版本、雙語查詢與三寬度。
 * [POS]: 型態與土系傷害驗收；無結果往返隔離效果查詢更新。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import {expect,test,type BrowserContext,type Locator,type Page} from '@playwright/test';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
import {texts,groups} from './skill-earth-pass-107.fixture';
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


test.describe('earth damage prose pass 107 through the real worker',()=>{
 test.use({serviceWorkers:'block'});
 for(const locale of ['zh-TW','en'] as const)for(const group of groups)test(`pass 107 prose group ${group.id} in ${locale}`,async({page,context},testInfo)=>{
  test.setTimeout(240000);
  const writes:PersonalWrite[]=[],errors:string[]=[],http:unknown[]=[],pending:Promise<void>[]=[],packFields:unknown[]=[],queries:unknown[]=[],readings:unknown[]=[],bodies:unknown[]=[],numeric:unknown[]=[],images:unknown[]=[],restorations:unknown[]=[];
  const packs=new Map<string,Record<string,string>>();
  await watchPersonal(context,locale,writes);page.on('pageerror',e=>errors.push(e.message));
  context.on('response',response=>{
   const path=new URL(response.url()).pathname;if(!dataPaths.includes(path))return;
   pending.push((async()=>{expect(response.status()).toBe(200);const body=await response.body();expect(body.equals(readFileSync('public'+path))).toBe(true);expect(body.equals(readFileSync('dist'+path))).toBe(true);http.push({path,sha256:createHash('sha256').update(body).digest('hex'),bytes:body.length});if(path.includes('/i18n/'))packs.set(path,JSON.parse(body.toString('utf8')).fields);})().catch(e=>{errors.push(String(e));}));
  });
  try{
   for(const [sampleIndex,sample] of group.variants.entries()){
    const idQuery='id:'+JSON.stringify(sample.variantId);
    await page.setViewportSize({width:1440,height:1000});await page.goto('/?'+new URLSearchParams({view:'skills',skill:sample.skillId,sVersion:sample.variantId,sq:idQuery,sRank:'12'}));
    await expect(page.locator('.skill-article')).toBeVisible({timeout:25000});await expect(page.locator('.skill-result')).toHaveCount(1);await expect(page.locator('.skill-version-card')).toHaveCount(1);await Promise.all(pending);await personalSnapshot(page);
    for(const lang of ['en','zh-TW'] as const)for(const field of sample.fields){
     const text=texts.find(t=>t.id===field.textId)!,expected=lang==='en'?text.en:text.zh,actual=packs.get('/data/i18n/'+lang+'/'+field.dataset+'.json')?.[field.key];packFields.push({dataset:field.dataset,key:field.key,locale:lang,expected,actual});expect(actual).toBe(expected);
    }
    const search=page.locator('.skill-search input');
    for(const item of sample.searches)for(const q of [{kind:'english-positive',phrase:item.en,found:true},{kind:'chinese-positive',phrase:item.zh,found:true},{kind:'stale-chinese-negative',phrase:item.old,found:false}]){
     await search.fill(q.found?'id:"skill-version:pass107-no-match"':idQuery);await expect(page.locator('.skill-result')).toHaveCount(q.found?0:1);
     const query=idQuery+' '+q.phrase.split('\n').filter(Boolean).map(line=>'text:'+JSON.stringify(line)).join(' ');await search.fill(query);await expect(page.locator('.skill-result')).toHaveCount(q.found?1:0);await expect(page.locator('.skill-article')).toHaveCount(q.found?1:0);await expect(page.locator('.skill-query-error')).toHaveCount(0);expect(new URL(page.url()).searchParams.get('sq')).toBe(query);queries.push({variantId:sample.variantId,key:item.key,...q,query,actual:await page.locator('.skill-result').count()});
    }
    for(const item of sample.effectFields)for(const q of [{kind:'effect-english',phrase:item.en,found:locale==='en'||item.englishLabelInChinese},{kind:'effect-chinese',phrase:item['zh-TW'],found:locale==='zh-TW'}]){
     await search.fill(q.found?'id:"skill-version:pass107-no-match"':idQuery);await expect(page.locator('.skill-result')).toHaveCount(q.found?0:1);
     const query=idQuery+' effect:(label:'+JSON.stringify(q.phrase)+')';await search.fill(query);await expect(page.locator('.skill-result')).toHaveCount(q.found?1:0);await expect(page.locator('.skill-article')).toHaveCount(q.found?1:0);await expect(page.locator('.skill-query-error')).toHaveCount(0);expect(new URL(page.url()).searchParams.get('sq')).toBe(query);queries.push({variantId:sample.variantId,key:item.key,...q,query,actual:await page.locator('.skill-result').count()});
    }
    await search.fill('id:"skill-version:pass107-no-match"');await expect(page.locator('.skill-result')).toHaveCount(0);
    await search.fill(idQuery);await expect(page.locator('.skill-result')).toHaveCount(1);await expect(page.locator('.skill-article')).toBeVisible();
    for(const mode of locale==='zh-TW'?['localized','original'] as const:['localized'] as const){
     if(mode==='original')await page.getByRole('button',{name:'閱讀英文技能原文',exact:true}).click();
     const contentLocale=mode==='original'?'en':locale,description=page.locator('.skill-description');
     await expect(description).toHaveText(sample.rendered[contentLocale]);const actualSlots=await description.locator('.skill-value').allTextContents();expect(actualSlots).toEqual(sample.slots);
     await ensureGrowthOpen(page);
     const targets=[{kind:'description',key:sample.variantId+'/rendered-description',expected:sample.rendered[contentLocale],locator:description},...sample.notes.map(note=>({kind:'note',key:note.key,expected:note[contentLocale],locator:page.locator('.skill-notes > p').nth(note.index)})),...sample.effectFields.map(field=>({kind:'effect',key:field.key,expected:field[contentLocale],locator:page.locator('.skill-effect').nth(field.index).locator(':scope > div > strong').first()}))];
     if(sample.notes.length){const notes=page.locator('.skill-notes');if(await notes.getAttribute('open')===null)await notes.locator(':scope > summary').click();await expect(notes).toHaveAttribute('open','');}
     await expect(page.locator('.skill-effect')).toHaveCount(sample.effects.length);
     for(const target of targets){await expect(target.locator).toHaveText(target.expected);bodies.push({variantId:sample.variantId,key:target.key,kind:target.kind,mode,expected:target.expected,actual:await target.locator.textContent(),slots:target.kind==='description'?actualSlots:[]});}
     for(const width of [1440,390,320]){
      for(const target of targets)readings.push({variantId:sample.variantId,key:target.key,kind:target.kind,mode,expected:target.expected,actual:await target.locator.textContent(),geometry:await geometry(page,target.locator,width)});
      for(const effect of sample.effects){const actual=await page.locator('.skill-effect').nth(effect.index).locator('.skill-effect-number > strong').textContent();expect(actual).toBe(String(effect.value));numeric.push({variantId:sample.variantId,mode,width,effectId:effect.id,expected:effect.value,actual});}
     }
     if(sampleIndex===group.variants.length-1)for(const [targetIndex,target] of targets.entries())for(const view of target.key.endsWith('/notes/2')?['head','tail'] as const:['tail'] as const){
      const measured=await geometry(page,target.locator,320);
      if(view==='head')await target.locator.evaluate(element=>{const scroll=element.closest('.feature-page') as HTMLElement;scroll.scrollBy({top:element.getBoundingClientRect().top-scroll.getBoundingClientRect().top-12,behavior:'instant'});});
      const file=`pass107-group-${group.id}-${locale}-${mode}-${targetIndex}-${view}-320.png`,path=testInfo.outputPath(file);await page.screenshot({path,animations:'disabled'});images.push({path,mode,variantId:sample.variantId,key:target.key,kind:target.kind,view,geometry:measured,sha256:createHash('sha256').update(readFileSync(path)).digest('hex')});await testInfo.attach(file,{path,contentType:'image/png'});
     }
    }
    if(locale==='zh-TW'){
     await page.getByRole('button',{name:'閱讀中文技能說明',exact:true}).click();
     const targets=[{key:sample.variantId+'/rendered-description',expected:sample.rendered['zh-TW'],locator:page.locator('.skill-description')},...sample.notes.map(note=>({key:note.key,expected:note['zh-TW'],locator:page.locator('.skill-notes > p').nth(note.index)})),...sample.effectFields.map(field=>({key:field.key,expected:field['zh-TW'],locator:page.locator('.skill-effect').nth(field.index).locator(':scope > div > strong').first()}))];
     for(const target of targets){const actual=await target.locator.textContent();expect(actual).toBe(target.expected);restorations.push({variantId:sample.variantId,key:target.key,expected:target.expected,actual});}
    }
   }
   await Promise.all(pending);await personalSnapshot(page);expect(writes).toEqual([]);expect(errors).toEqual([]);expect(page.workers().filter(w=>worker(w.url()))).toHaveLength(1);
  }finally{
   await Promise.all(pending);const path=testInfo.outputPath('pass107-prose-evidence.json');writeFileSync(path,JSON.stringify({version:1,pass:107,locale,group:group.id,packFields,queries,bodies,readings,numeric,images,restorations,http,writes,errors,testErrors:testInfo.errors.map(e=>e.message)},null,2)+'\n');await testInfo.attach('pass107-prose-evidence',{path,contentType:'application/json'});
  }
 });
});
