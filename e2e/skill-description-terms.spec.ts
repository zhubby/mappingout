/**
 * [INPUT]: 真實HTTP、內容worker與已採納的第63輪靜態雙語預期。
 * [OUTPUT]: 全文讀回、雙語搜尋、三寬度正文及零個人寫入證據。
 * [POS]: 技能全文術語正式回歸；獨立複審未完成。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import {expect,test,type BrowserContext,type Locator,type Page} from '@playwright/test';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
import {texts,cases} from './skill-description-terms.fixture';
type Locale='zh-TW'|'en';
interface PersonalWrite {operation:string;url:string}
interface HttpBody {sequence:number;path:string;status:number;sha256:string;bytes:number}
interface Pack {fields:Record<string,string>;sha256:string}
const raw=JSON.parse(readFileSync('public/data/skills.json','utf8'));
const paths=['/data/catalog.json','/data/skills.json','/data/i18n/en/catalog.json','/data/i18n/en/skills.json','/data/i18n/zh-TW/catalog.json','/data/i18n/zh-TW/skills.json'];
const widths=[1440,390,320];
const scopeLabels={'zh-TW':{'single':'單次','per-second':'每秒'},en:{single:'Single','per-second':'Per second'}};
const worker=(url:string)=>/^\/build\/content\.worker-[^/]+\.js$/.test(new URL(url).pathname);
const phrase=(id:number,locale:Locale)=>{const row=texts.find(row=>row.id===id);if(!row)throw Error('Missing literal '+id);return locale==='en'?row.en:row.zh;};

// ==== 只觀測個人資料寫入；不攔截資料載入 ====
async function watchPersonal(context:BrowserContext,locale:Locale,writes:PersonalWrite[]){
 await context.exposeBinding('__pass63RecordWrite',(_source,event:PersonalWrite)=>{writes.push(event);});
 await context.addInitScript(loc=>{
  localStorage.setItem('mappingout.locale',loc);
  const state=window as unknown as {__pass63Writes:PersonalWrite[];__pass63RecordWrite:(event:PersonalWrite)=>Promise<unknown>};
  state.__pass63Writes=[];
  const report=(operation:string)=>{const event={operation,url:location.href};state.__pass63Writes.push(event);void state.__pass63RecordWrite(event).catch(()=>{});};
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
 expect(await page.evaluate(()=>(window as unknown as {__pass63Writes:PersonalWrite[]}).__pass63Writes)).toEqual([]);
 return personal;
}
async function geometry(page:Page,target:Locator,width:number){
 await target.scrollIntoViewIfNeeded();await expect(target).toBeVisible();
 const value=await target.evaluate(element=>{
  const scroll=element.closest('.feature-page') as HTMLElement,range=document.createRange();range.selectNodeContents(element);
  const initial=[...range.getClientRects()].filter(r=>r.width>0&&r.height>0),last=initial.at(-1)!;
  scroll.scrollBy({top:Math.max(0,last.bottom-Math.min(innerHeight,scroll.getBoundingClientRect().bottom)+12),behavior:'instant'});
  const lines=[...range.getClientRects()].filter(r=>r.width>0&&r.height>0),box=element.getBoundingClientRect(),container=scroll.getBoundingClientRect();
  const bounds=(r:DOMRect)=>({left:r.left,right:r.right,top:r.top,bottom:r.bottom});
  return {width:innerWidth,documentWidth:document.documentElement.scrollWidth,scrollWidth:element.scrollWidth,clientWidth:element.clientWidth,
   container:{left:Math.max(0,container.left),right:Math.min(innerWidth,container.right),top:Math.max(0,container.top),bottom:Math.min(innerHeight,container.bottom)},
   box:bounds(box),start:bounds(lines[0]),end:bounds(lines.at(-1)!),lines:lines.map(bounds)};
 });
 expect(value.width).toBe(width);expect(value.documentWidth).toBeLessThanOrEqual(width+1);expect(value.scrollWidth).toBeLessThanOrEqual(value.clientWidth+1);
 expect(value.lines.length).toBeGreaterThan(0);
 for(const line of value.lines){expect(line.left).toBeGreaterThanOrEqual(value.container.left-1);expect(line.right).toBeLessThanOrEqual(value.container.right+1);}
 expect(value.end.top).toBeGreaterThanOrEqual(value.container.top-1);expect(value.end.bottom).toBeLessThanOrEqual(value.container.bottom+1);
 return value;
}

test.describe('skill description terms using real content',()=>{
 test.use({serviceWorkers:'block'});
 for(const locale of ['zh-TW','en'] as const)for(const sample of cases){
  test('pass63 description '+sample.pageid+' in '+locale,async({page,context},testInfo)=>{
   test.setTimeout(90000);
   const writes:PersonalWrite[]=[],errors:string[]=[],http:HttpBody[]=[],pending:Promise<void>[]=[],fieldReadbacks:unknown[]=[],bodyReadbacks:unknown[]=[],restorationReadbacks:unknown[]=[],readings:unknown[]=[],numericReadings:unknown[]=[],queries:unknown[]=[],screenshots:unknown[]=[],failures:string[]=[];
   const packs=new Map<string,Pack>();let personalBefore:unknown=null,personal:unknown=null,status='incomplete',sequence=0,navigation:unknown=null;
   await watchPersonal(context,locale,writes);page.on('pageerror',error=>errors.push(error.message));
   context.on('response',response=>{
    const path=new URL(response.url()).pathname;if(!paths.includes(path))return;
    const identity={sequence:++sequence,path,status:response.status()};
    pending.push((async()=>{
     expect(response.status()).toBe(200);const body=await response.body();
     expect(body.equals(readFileSync('public'+path))).toBe(true);expect(body.equals(readFileSync('dist'+path))).toBe(true);
     const sha256=createHash('sha256').update(body).digest('hex');http.push({...identity,sha256,bytes:body.length});
     if(path.includes('/i18n/'))packs.set(path,{...JSON.parse(body.toString('utf8')),sha256});
    })().catch(error=>{errors.push(String(error));}));
   });
   try{
    const skill=raw.skills.find((item:any)=>item.id===sample.skillId),variant=skill.variants.find((item:any)=>item.id===sample.variantId),idQuery='id:"'+sample.variantId+'"';
    expect(variant.effects.map((effect:any)=>effect.id)).toEqual(sample.effects.map(effect=>effect.id));
    await page.setViewportSize({width:1440,height:1000});await page.goto('/?'+new URLSearchParams({view:'skills',skill:sample.skillId,sVersion:sample.variantId,sq:idQuery,sRank:'12'}));
    await expect(page.locator('.skill-article')).toBeVisible({timeout:25000});await expect(page.locator('.skill-version-card')).toHaveCount(1);await expect(page.locator('.skill-result')).toHaveCount(1);
    const rank=page.getByRole('spinbutton',{name:locale==='zh-TW'?'屬性等級':'Attribute rank',exact:true});await expect(rank).toHaveValue('12');
    expect(new URL(page.url()).searchParams.get('sq')).toBe(idQuery);expect(new URL(page.url()).searchParams.get('sVersion')).toBe(sample.variantId);
    const workerUrls=page.workers().map(item=>item.url());expect(workerUrls).toHaveLength(1);expect(workerUrls.every(worker)).toBe(true);
    navigation={skillId:sample.skillId,variantId:sample.variantId,query:idQuery,actualQuery:new URL(page.url()).searchParams.get('sq'),actualVersion:new URL(page.url()).searchParams.get('sVersion'),rank:await rank.inputValue(),workers:workerUrls};
    await Promise.all(pending);personalBefore=await personalSnapshot(page);
    for(const entryId of sample.fieldEntries){
     const item=texts.find(row=>row.id===entryId)!;
     for(const binding of item.keys){
      const path='/data/i18n/'+locale+'/'+binding.dataset+'.json',pack=packs.get(path);expect(pack).toBeDefined();
      const expected=phrase(entryId,locale),actual=pack!.fields[binding.key]??null;
      fieldReadbacks.push({entryId,dataset:binding.dataset,key:binding.key,locale,expected,actual,httpPath:path,httpSha256:pack!.sha256});
      expect.soft(actual,'HTTP full field '+locale+' '+binding.key).toBe(expected);
     }
    }
    const search=page.getByRole('textbox',{name:locale==='zh-TW'?'搜尋技能':'Search skills',exact:true}),sentinel='__mappingout_pass63_no_match__';
    const queryCases=[{kind:'sentinel-negative',phrase:sentinel,expected:0},
     {kind:'full-concise-zh-positive',phrase:phrase(sample.conciseEntry,'zh-TW'),expected:1},
     {kind:'full-concise-en-positive',phrase:phrase(sample.conciseEntry,'en'),expected:1},
     ...(sample.changedConcise?[{kind:'stale-concise-zh-negative',phrase:sample.oldConcise,expected:0}]:[])];
    for(const queryCase of queryCases){
     const baselineQuery=idQuery+(queryCase.expected===1?' text:'+JSON.stringify(sentinel):''),baselineCount=1-queryCase.expected;
     await search.fill(baselineQuery);await expect(search).toHaveValue(baselineQuery);
     await expect(page.locator('.skill-result')).toHaveCount(baselineCount);await expect(page.locator('.skill-article')).toHaveCount(baselineCount);
     expect(new URL(page.url()).searchParams.get('sq')).toBe(baselineQuery);
     const baseline={query:baselineQuery,actualQuery:new URL(page.url()).searchParams.get('sq'),actualInput:await search.inputValue(),results:await page.locator('.skill-result').count(),articles:await page.locator('.skill-article').count()};
     const query=idQuery+' text:'+JSON.stringify(queryCase.phrase);await search.fill(query);await expect(search).toHaveValue(query);
     await expect.soft(page.locator('.skill-result'),'query result '+queryCase.kind).toHaveCount(queryCase.expected);
     await expect.soft(page.locator('.skill-article'),'query article '+queryCase.kind).toHaveCount(queryCase.expected);
     await expect(page.locator('.skill-query-error')).toHaveCount(0);expect(new URL(page.url()).searchParams.get('sq')).toBe(query);
     const workers=page.workers().map(item=>item.url());expect(workers).toHaveLength(1);expect(workers.every(worker)).toBe(true);
     queries.push({...queryCase,locale,query,actualQuery:new URL(page.url()).searchParams.get('sq'),actualInput:await search.inputValue(),actualResults:await page.locator('.skill-result').count(),actualArticles:await page.locator('.skill-article').count(),baseline,workers});
    }
    await search.fill(idQuery);await expect(page.locator('.skill-result')).toHaveCount(1);await expect(page.locator('.skill-article')).toBeVisible();
    const modes=locale==='zh-TW'?['localized','original'] as const:['localized'] as const;
    for(const mode of modes){
     if(mode==='original')await page.getByRole('button',{name:'閱讀英文技能原文',exact:true}).click();
     const contentLocale:Locale=mode==='original'?'en':locale,description=page.locator('.skill-description'),expected=sample.rendered[contentLocale];
     await expect.soft(description,'complete rendered body').toHaveText(expected);
     const actualSlots=await description.locator('.skill-value').allTextContents();expect(actualSlots).toEqual(sample.slots);
     bodyReadbacks.push({mode,locale,contentLocale,templateEntry:sample.templateEntry,expected,actual:await description.textContent(),expectedSlots:sample.slots,actualSlots});
     const growth=page.locator('.skill-growth');if(await growth.getAttribute('open')===null)await growth.locator(':scope > summary').click();
     await expect(growth.locator(':scope > .skill-effects')).toBeVisible();await expect(page.locator('.skill-effect')).toHaveCount(sample.effects.length);
     for(const width of widths){
      await page.setViewportSize({width,height:1000});
      for(const fixture of sample.effects){
       const effect=variant.effects[fixture.index],target=page.locator('.skill-version-card .skill-effect').nth(fixture.index),header=target.locator(':scope > div').first();
       expect(effect).toMatchObject({id:fixture.id,axisKind:fixture.axisKind,axis:fixture.axis,scope:fixture.scope,metric:fixture.metric,unit:fixture.unit});expect(effect.values[fixture.valueKey]).toBe(fixture.value);
       await expect(header.locator('span')).toContainText(scopeLabels[locale][fixture.scope]);await expect(target.locator('.skill-effect-number > strong')).toHaveText(String(fixture.value));
       numericReadings.push({...fixture,width,mode,locale,contentLocale,scopeText:await header.locator('span').textContent(),actualValue:await target.locator('.skill-effect-number > strong').textContent()});
      }
      readings.push({width,mode,locale,contentLocale,expected,actual:await description.textContent(),geometry:await geometry(page,description,width)});
      if(width===320){
       const file='pass63-'+sample.pageid+'-'+locale+'-'+mode+'-320.png',path=testInfo.outputPath(file);await page.screenshot({path,animations:'disabled'});
       const body=readFileSync(path);screenshots.push({mode,locale,contentLocale,file,sha256:createHash('sha256').update(body).digest('hex'),bytes:body.length,width:320,height:1000});await testInfo.attach(file,{path,contentType:'image/png'});
      }
     }
    }
    if(locale==='zh-TW'){
     await page.getByRole('button',{name:'閱讀中文技能說明',exact:true}).click();
     const actual=await page.locator('.skill-description').textContent(),expected=sample.rendered['zh-TW'];
     expect.soft(actual,'restored localized body').toBe(expected);restorationReadbacks.push({locale,expected,actual});
    }
    personal=await personalSnapshot(page);await Promise.all(pending);
    expect(http.map(row=>row.path).sort()).toEqual([...paths].sort());expect(writes).toEqual([]);expect(errors).toEqual([]);
    status=testInfo.errors.length?'failed':'passed';
   }catch(error){failures.push(String(error));throw error;}
   finally{
    await Promise.all(pending);
    const file=testInfo.outputPath('pass63-browser-evidence.json');
    writeFileSync(file,JSON.stringify({version:1,pass:63,status,preparationOnly:false,independentPeerReview:false,pageid:sample.pageid,skillId:sample.skillId,variantId:sample.variantId,locale,fieldReadbacks,queries,bodyReadbacks,restorationReadbacks,readings,numericReadings,screenshots,navigation,http:http.sort((a,b)=>a.sequence-b.sequence),personalBefore,personal,personalWrites:writes,workers:page.workers().map(item=>item.url()),errors,failures},null,2)+'\n');
    await testInfo.attach('pass63-browser-evidence',{path:file,contentType:'application/json'});
   }
  });
 }
});
