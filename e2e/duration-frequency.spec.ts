/**
 * [INPUT]: 正式技能HTTP資料、繁英投影與固定期限和病症角色。
 * [OUTPUT]: 驗證頻率查詢、精確效果身份、三寬度尾端與零個人寫入。
 * [POS]: 第57輪真實worker驗收；原始附件保存HTTP身份與逐效果幾何。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import {expect,test,type BrowserContext,type Locator,type Page} from '@playwright/test';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';

type Locale='zh-TW'|'en';
type Scope='single'|'per-second'|'per-trigger';
interface EffectCase {id:string;scope:Scope;value:number;metric:string;unit:string;wrong?:Scope}
interface SkillCase {id:number;effects:EffectCase[]}
interface PersonalWrite {operation:string;url:string}
interface HttpBody {path:string;sha256:string;bytes:number}
const scenarios:{name:string;skills:SkillCase[]}[]=[
 {name:'windows',skills:[
  {id:1228,effects:[{id:'growth:0:var1',scope:'single',value:10,metric:'duration',unit:'seconds',wrong:'per-second'},{id:'fixed:1',scope:'per-second',value:3,metric:'regeneration',unit:'pips'}]},
  {id:1668,effects:[{id:'fixed:1',scope:'single',value:10,metric:'duration',unit:'seconds',wrong:'per-trigger'},{id:'growth:0:var1',scope:'per-trigger',value:13,metric:'other',unit:'points',wrong:'single'}]},
 ]},
 {name:'conditions',skills:[
  {id:6571,effects:[{id:'fixed:2',scope:'single',value:5,metric:'duration',unit:'seconds',wrong:'per-second'},{id:'growth:0:var1',scope:'per-second',value:7,metric:'duration',unit:'seconds',wrong:'single'}]},
  {id:15414,effects:[{id:'growth:0:var2',scope:'per-trigger',value:17,metric:'duration',unit:'seconds',wrong:'per-second'},{id:'fixed:2',scope:'per-second',value:-4,metric:'degeneration',unit:'pips'}]},
 ]},
];
const dataPaths=['catalog','skills'].flatMap(dataset=>['/data/'+dataset+'.json','/data/i18n/en/'+dataset+'.json','/data/i18n/zh-TW/'+dataset+'.json']);
const scopeLabels={'zh-TW':{single:'單次','per-second':'每秒','per-trigger':'每次觸發'},en:{single:'Single','per-second':'Per second','per-trigger':'Per trigger'}};
const read=(path:string)=>JSON.parse(readFileSync(path,'utf8'));
const raw=read('public/data/skills.json'),packs={'zh-TW':read('public/data/i18n/zh-TW/skills.json'),en:read('public/data/i18n/en/skills.json')};
const worker=(url:string)=>/^\/build\/content\.worker-[^/]+\.js$/.test(new URL(url).pathname);
async function watchPersonal(context:BrowserContext,locale:Locale,writes:PersonalWrite[]){
 await context.exposeBinding('__durationRecordWrite',(_source,event:PersonalWrite)=>writes.push(event));
 await context.addInitScript(loc=>{
  localStorage.setItem('mappingout.locale',loc);
  const state=window as unknown as {__durationWrites:PersonalWrite[];__durationRecordWrite:(event:PersonalWrite)=>Promise<unknown>};state.__durationWrites=[];
  const report=(operation:string)=>{const event={operation,url:location.href};state.__durationWrites.push(event);void state.__durationRecordWrite(event).catch(()=>{});};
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
 expect(await page.evaluate(()=>(window as unknown as {__durationWrites:PersonalWrite[]}).__durationWrites)).toEqual([]);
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
  const end=[...range.getClientRects()].at(-1)!,box=element.getBoundingClientRect(),container=scroll.getBoundingClientRect();
  return {width:innerWidth,documentWidth:document.documentElement.scrollWidth,scrollWidth:element.scrollWidth,clientWidth:element.clientWidth,
   container:{left:Math.max(0,container.left),right:Math.min(innerWidth,container.right),top:Math.max(0,container.top),bottom:Math.min(innerHeight,container.bottom)},
   box:{left:box.left,right:box.right,top:box.top,bottom:box.bottom},end:{left:end.left,right:end.right,top:end.top,bottom:end.bottom}};
 });
 expect(reading.width).toBe(width);expect(reading.documentWidth).toBeLessThanOrEqual(width+1);expect(reading.scrollWidth).toBeLessThanOrEqual(reading.clientWidth+1);
 expect(reading.box.left).toBeGreaterThanOrEqual(reading.container.left-1);expect(reading.box.right).toBeLessThanOrEqual(reading.container.right+1);
 expect(reading.end.left).toBeGreaterThanOrEqual(reading.container.left-1);expect(reading.end.right).toBeLessThanOrEqual(reading.container.right+1);
 expect(reading.end.top).toBeGreaterThanOrEqual(reading.container.top-1);expect(reading.end.bottom).toBeLessThanOrEqual(reading.container.bottom+1);
 return reading;
}
test.describe('duration frequency through the real content worker',()=>{
 test.use({serviceWorkers:'block'});
 for(const locale of ['zh-TW','en'] as const)for(const scenario of scenarios){
  test(`duration frequency ${scenario.name} in ${locale}`,async({page,context},testInfo)=>{
   test.setTimeout(120000);const writes:PersonalWrite[]=[],errors:string[]=[],http:HttpBody[]=[],pending:Promise<void>[]=[],readings:unknown[]=[],queries:unknown[]=[],originals:unknown[]=[],screenshots:unknown[]=[];
   await watchPersonal(context,locale,writes);page.on('pageerror',error=>errors.push(error.message));
   context.on('response',response=>{
    const path=new URL(response.url()).pathname;if(!dataPaths.includes(path))return;
    pending.push((async()=>{
     expect(response.status()).toBe(200);const body=await response.body(),publicBody=readFileSync('public'+path),distBody=readFileSync('dist'+path);
     expect(body.equals(publicBody)).toBe(true);expect(body.equals(distBody)).toBe(true);
     http.push({path,sha256:createHash('sha256').update(body).digest('hex'),bytes:body.length});
    })().catch(error=>{errors.push(String(error));}));
   });
   for(const sample of scenario.skills){
    const version=`skill-version:gww:${sample.id}`,skill=raw.skills.find((skill:any)=>skill.variants.some((variant:any)=>variant.id===version)),variant=skill.variants.find((variant:any)=>variant.id===version),idQuery=`id:"${version}"`;
    await page.setViewportSize({width:1440,height:1000});await page.goto('/?'+new URLSearchParams({view:'skills',skill:skill.id,sVersion:version,sq:idQuery,sRank:'12'}));
    await expect(page.locator('.skill-article')).toBeVisible({timeout:25000});
    const search=page.getByRole('textbox',{name:locale==='zh-TW'?'搜尋技能':'Search skills'}),rank=page.getByRole('spinbutton',{name:locale==='zh-TW'?'屬性等級':'Attribute rank',exact:true});
    await rank.fill('12');await expect(rank).toHaveValue('12');
    const effectLocator=(id:string)=>page.locator('.skill-version-card .skill-effect').nth(variant.effects.findIndex((effect:any)=>effect.id===id));
    const text=(id:string,field:string,language:Locale=locale)=>packs[language].fields[`skills/${skill.id}/variants/${version}/effects/${id}/${field}`];
    for(const fixture of sample.effects.filter(effect=>effect.wrong))for(const found of [false,true]){
     const scope=found?fixture.scope:fixture.wrong!,query=`${idQuery} effect:(metric:${fixture.metric} unit:${fixture.unit} scope:${scope} value=${fixture.value})`;
     await search.fill(query);await expect(page.locator('.skill-query-error')).toHaveCount(0);await expect(page.locator('.skill-result')).toHaveCount(found?1:0);await expect(page.locator('.skill-article')).toHaveCount(found?1:0);
     expect(new URL(page.url()).searchParams.get('sq')).toBe(query);
     const matched=found?await page.locator('.skill-version-card .skill-effect').evaluateAll((elements,ids)=>elements.flatMap((element,index)=>element.classList.contains('is-match')?[ids[index]]:[]),variant.effects.map((effect:any)=>effect.id)):[];
     const expected=found?[fixture.id]:[];expect(matched).toEqual(expected);
     queries.push({pageid:sample.id,variantId:version,effectId:fixture.id,query,found,scope,value:fixture.value,expectedEffectIds:expected,actualEffectIds:matched,actualResults:await page.locator('.skill-result').count(),actualQuery:new URL(page.url()).searchParams.get('sq')});
    }
    await search.fill(idQuery);await expect(page.locator('.skill-article')).toHaveCount(1);
    await expect(page.locator('.skill-effect.is-match')).toHaveCount(0);await ensureGrowthOpen(page);
    if(locale==='zh-TW'){
     await page.getByRole('button',{name:'閱讀英文技能原文',exact:true}).click();await ensureGrowthOpen(page);
     for(const fixture of sample.effects){const target=effectLocator(fixture.id);await expect(target.locator('.skill-condition')).toHaveText(text(fixture.id,'condition','en'));originals.push({variantId:version,effectId:fixture.id,condition:await target.locator('.skill-condition').textContent()});}
     await page.getByRole('button',{name:'閱讀中文技能說明',exact:true}).click();await ensureGrowthOpen(page);
    }
    for(const width of [1440,390,320]){
     for(const fixture of sample.effects){
      const target=effectLocator(fixture.id),condition=target.locator('.skill-condition'),header=target.locator(':scope > div').first();
      expect(variant.effects.find((effect:any)=>effect.id===fixture.id)).toMatchObject({scope:fixture.scope,metric:fixture.metric,unit:fixture.unit});
      await expect(header.locator('strong')).toHaveText(text(fixture.id,'label'));await expect(header.locator('span')).toContainText(scopeLabels[locale][fixture.scope]);
      await expect(target.locator('.skill-effect-number > strong')).toHaveText(String(fixture.value));await expect(condition).toHaveText(text(fixture.id,'condition'));
      const measured=await geometry(page,condition,width);
      readings.push({pageid:sample.id,variantId:version,effectId:fixture.id,width,expectedScope:fixture.scope,scopeText:await header.locator('span').textContent(),value:fixture.value,actualValue:await target.locator('.skill-effect-number > strong').textContent(),condition:await condition.textContent(),label:await header.locator('strong').textContent(),geometry:measured});
     }
     if(width===320){
      const file=`duration-${scenario.name}-${sample.id}-${locale}-320.png`,path=testInfo.outputPath(file);await page.screenshot({path,animations:'disabled'});
      const bytes=readFileSync(path);screenshots.push({pageid:sample.id,file,sha256:createHash('sha256').update(bytes).digest('hex'),bytes:bytes.length,width:320});
      await testInfo.attach(file,{path,contentType:'image/png'});
     }
    }
   }
   const personal=await personalSnapshot(page);await Promise.all(pending);
   expect([...new Set(http.map(row=>row.path))].sort()).toEqual([...dataPaths].sort());expect(page.workers().filter(item=>worker(item.url()))).toHaveLength(1);expect(writes).toEqual([]);expect(errors).toEqual([]);
   const file=testInfo.outputPath('duration-frequency-evidence.json');writeFileSync(file,JSON.stringify({version:1,pass:57,scenario:scenario.name,locale,readings,queries,originals,screenshots,http,personal,personalWrites:writes,workers:page.workers().map(item=>item.url()),errors},null,2)+'\n');
   await testInfo.attach('duration-frequency-evidence',{path:file,contentType:'application/json'});
  });
 }
});
