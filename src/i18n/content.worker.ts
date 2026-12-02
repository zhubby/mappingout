/**
 * [INPUT]: 依赖资料 JSON、双语语言包、字段目录与 HTTP 可用 SHA-256。
 * [OUTPUT]: 提供聚合下载进度、语言投影、Build 校对状态与原文回退。
 * [POS]: 内容读取 worker；下载、校验和投影都远离主线程。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import { contentFields, contentPaths, type ContentDataset, type Dataset } from './content-fields';
import { projectContent, type ContentBundle, type ContentProgress, type LanguagePack } from './content';
import type { Locale } from './index';
import { sha256Hex } from '../shared/browserCrypto';
import { validateBuildLanguagePack, type BuildLanguagePack } from './build-fields';
import type { BuildCatalog } from '../shared/contracts/builds';

export const CONTENT_IDLE_TIMEOUT_MS=30_000;
export const CONTENT_RESOURCE_TIMEOUT_MS=5*60_000;

export interface ContentWorkerRequest { id:number; dataset:ContentDataset; locale?:Locale; baseUrl:string }
interface ContentWorkerSuccess<T> { id:number; type:'success'; result:T }
interface ContentWorkerFailure { id:number; type:'error'; error:string }
interface ContentWorkerProgress { id:number; type:'progress'; progress:ContentProgress }
type ContentWorkerReply<T> = ContentWorkerSuccess<T>|ContentWorkerFailure|ContentWorkerProgress;
type ProgressReporter = (progress:ContentProgress)=>void;
type Fetcher = typeof fetch;
type ContentWorkerBundle<T> = ContentBundle<T>;
interface ProjectionResult<T> { data:T; original:T }
interface ResourceReadProgress { loadedBytes:number; totalBytes?:number }
interface ResourceReadOptions { idleTimeoutMs?:number; resourceTimeoutMs?:number }

const bundles=new Map<Dataset,Promise<ContentWorkerBundle<unknown>>>();
const buildSources = new Map<string, Promise<{ data: BuildCatalog; hash: string }>>();

function reportError(error:unknown):string {
  return error instanceof Error?error.message:String(error);
}

export async function readTextResource(
  url:string,
  onProgress:(progress:ResourceReadProgress)=>void,
  fetcher:Fetcher=fetch,
  options:ResourceReadOptions={},
):Promise<string> {
  const controller=new AbortController();
  const idleTimeoutMs=options.idleTimeoutMs??CONTENT_IDLE_TIMEOUT_MS;
  const resourceTimeoutMs=options.resourceTimeoutMs??CONTENT_RESOURCE_TIMEOUT_MS;
  let idleTimer!:ReturnType<typeof setTimeout>;
  let resourceTimer!:ReturnType<typeof setTimeout>;
  let timedOut:Error|undefined;
  let reader:ReadableStreamDefaultReader<Uint8Array>|undefined;
  let rejectTimeout:(error:Error)=>void=()=>{};
  const timeout=new Promise<never>((_,reject)=>{rejectTimeout=reject;});
  const stop=(error:Error)=>{
    if(timedOut)return;
    timedOut=error;
    controller.abort(error);
    rejectTimeout(error);
    void reader?.cancel(error).catch(()=>{});
  };
  const resetIdle=()=>{
    clearTimeout(idleTimer);
    idleTimer=setTimeout(()=>stop(new Error('Data read timed out without progress')),idleTimeoutMs);
  };
  const operation=(async()=>{
    resetIdle();
    resourceTimer=setTimeout(()=>stop(new Error('Data resource exceeded five minutes')),resourceTimeoutMs);
    const response=await fetcher(url,{signal:controller.signal});
    if(!response.ok)throw Error(`Data HTTP ${response.status}`);
    const header=response.headers.get('content-length');
    const parsedTotal=header?Number(header):undefined;
    const encoding=response.headers.get('content-encoding');
    let totalBytes=(!encoding||encoding.toLowerCase()==='identity')&&parsedTotal&&Number.isFinite(parsedTotal)&&parsedTotal>0?parsedTotal:undefined;
    // 浏览器返回解压后的字节；压缩长度不能用作进度总量。
    onProgress({loadedBytes:0,...(totalBytes?{totalBytes}:{})});
    if(!response.body){
      const value=await response.text();
      if(timedOut)throw timedOut;
      const loadedBytes=new TextEncoder().encode(value).byteLength;
      onProgress({loadedBytes,totalBytes:loadedBytes});
      return value;
    }
    reader=response.body.getReader();
    const decoder=new TextDecoder();
    let loadedBytes=0,text='';
    while(true){
      const part=await reader.read();
      if(timedOut)throw timedOut;
      if(part.done)break;
      if(part.value.byteLength){
        loadedBytes+=part.value.byteLength;
        if(totalBytes!==undefined&&loadedBytes>totalBytes)totalBytes=undefined;
        resetIdle();
        onProgress({loadedBytes,...(totalBytes?{totalBytes}:{})});
      }
      text+=decoder.decode(part.value,{stream:true});
    }
    onProgress({loadedBytes,totalBytes:loadedBytes});
    return text+decoder.decode();
  })();
  try{return await Promise.race([operation,timeout]);}
  catch(error){throw timedOut??(error instanceof Error?error:new Error(String(error)));}
  finally{
    clearTimeout(idleTimer);
    clearTimeout(resourceTimer);
    if(reader)reader.releaseLock();
  }
}

async function fetchAndVerify(dataset:Dataset,baseUrl:string,report:ProgressReporter,fetcher:Fetcher):Promise<ContentWorkerBundle<unknown>> {
  const paths=contentPaths(dataset).map(path=>path.slice('data/'.length));
  const resources=paths.map(()=>({loadedBytes:0,totalBytes:undefined as number|undefined,complete:false}));
  const reportDownload=(index?:number)=>report({
    phase:'fetching',resource:index===undefined?dataset:paths[index],
    ...(index===undefined?{}:{resourceIndex:index+1}),resourceCount:paths.length,
    completedResources:resources.filter(value=>value.complete).length,
    loadedBytes:resources.reduce((sum,value)=>sum+value.loadedBytes,0),
    ...(resources.every(value=>value.totalBytes!==undefined)?{totalBytes:resources.reduce((sum,value)=>sum+value.totalBytes!,0)}:{}),
  });
  reportDownload();
  const texts=await Promise.all(paths.map(async(path,index)=>{
    const result=await readTextResource(`${baseUrl}data/${path}`,value=>{
      Object.assign(resources[index],{loadedBytes:value.loadedBytes,totalBytes:value.totalBytes});
      reportDownload(index);
    },fetcher);
    resources[index].complete=true;
    reportDownload(index);
    return result;
  }));
  report({phase:'verifying',resource:`${dataset}.json`});
  const [raw,zh,en]=texts;
  const hash=await sha256Hex(raw);
  const packs={
    'zh-TW':JSON.parse(zh) as LanguagePack,
    en:JSON.parse(en) as LanguagePack,
  };
  for(const [locale,pack]of Object.entries(packs))if(pack.version!==1||pack.dataset!==dataset||pack.locale!==locale||pack.sourceHash!==hash)throw Error(`Stale ${locale} content pack: ${dataset}`);
  const englishHash=await sha256Hex(JSON.stringify(packs.en.fields));
  if(packs.en.englishHash!==englishHash||packs['zh-TW'].englishHash!==englishHash||!packs.en.baselineHash||packs['zh-TW'].baselineHash!==packs.en.baselineHash)throw Error(`Stale English translation baseline: ${dataset}`);
  const original=JSON.parse(raw);
  for(const field of contentFields(original,dataset))for(const [locale,pack]of Object.entries(packs))if(!pack.fields[field.key]?.trim())throw Error(`Missing ${locale} translation: ${field.key}`);
  return {original,packs};
}

function loadBundle(dataset:Dataset,baseUrl:string,report:ProgressReporter,fetcher:Fetcher):Promise<ContentWorkerBundle<unknown>> {
  let pending=bundles.get(dataset);
  if(!pending){
    pending=fetchAndVerify(dataset,baseUrl,report,fetcher).catch(error=>{
      bundles.delete(dataset);
      throw error;
    });
    bundles.set(dataset,pending);
  }
  return pending;
}

async function loadBuilds(request: ContentWorkerRequest, report: ProgressReporter, fetcher: Fetcher) {
  const paths = contentPaths('builds', request.locale);
  function read(path: string, index: number) {
    return readTextResource(request.baseUrl + path, progress => report({
      phase: 'fetching', resource: path.slice('data/'.length), resourceCount: paths.length,
      resourceIndex: index + 1, completedResources: index, ...progress,
    }), fetcher);
  }
  const url = request.baseUrl + paths[0];
  let source = buildSources.get(url);
  if (!source) {
    source = read(paths[0], 0).then(async text => {
      report({ phase: 'verifying', resource: 'builds.json' });
      const data = JSON.parse(text) as BuildCatalog;
      if (data?.version !== 1 || !Array.isArray(data.builds)) throw Error('Invalid Build catalog');
      return { data, hash: await sha256Hex(text) };
    }).catch(error => {
      buildSources.delete(url);
      throw error;
    });
    buildSources.set(url, source);
  }
  const { data: original, hash } = await source;
  if (!request.locale) return;
  if (request.locale === 'en') return { data: original };

  try {
    const pack = JSON.parse(await read(paths[1], 1)) as BuildLanguagePack;
    report({ phase: 'verifying', resource: paths[1].slice('data/'.length) });
    const fields = validateBuildLanguagePack(original, pack, hash);
    report({ phase: 'projecting', resource: 'builds' });
    const data = structuredClone(original);
    const reviewedIds = new Set(pack.reviewedBuildIds);
    for (const build of data.builds) {
      if (reviewedIds.has(build.id)) build.translationReviewed = true;
    }
    for (const field of fields) {
      let object = data as unknown as Record<string | number, unknown>;
      for (const part of field.path.slice(0, -1)) object = object[part] as typeof object;
      object[field.path.at(-1)!] = pack.fields[field.key];
    }
    return { data, original };
  } catch {
    // 旧桌面资料包与离线缓存仍可打开英文原文。
    return { data: original };
  }
}

export async function handleContentRequest(
  request:ContentWorkerRequest,
  postMessage:(message:ContentWorkerReply<unknown>)=>void,
  fetcher:Fetcher=fetch,
):Promise<void> {
  const report=(progress:ContentProgress)=>postMessage({id:request.id,type:'progress',progress});
  try{
    if(request.dataset==='builds'){
      const result = await loadBuilds(request, report, fetcher);
      postMessage({id:request.id,type:'success',result});
      return;
    }
    const bundle=await loadBundle(request.dataset,request.baseUrl,report,fetcher);
    if(!request.locale){
      postMessage({id:request.id,type:'success',result:undefined});
      return;
    }
    report({phase:'projecting',resource:request.dataset});
    const data=projectContent(bundle,request.locale);
    postMessage({id:request.id,type:'success',result:{data,original:bundle.original} satisfies ProjectionResult<unknown>});
  }catch(error){
    postMessage({id:request.id,type:'error',error:reportError(error)});
  }
}

type WorkerScope = typeof globalThis & {
  document?:Document;
  postMessage?:(message:ContentWorkerReply<unknown>)=>void;
  addEventListener?:(type:'message',listener:(event:MessageEvent<ContentWorkerRequest>)=>void)=>void;
};

const scope=globalThis as WorkerScope;
if(typeof scope.document==='undefined'&&scope.postMessage&&scope.addEventListener){
  scope.addEventListener('message',event=>{
    void handleContentRequest(event.data,message=>scope.postMessage?.(message));
  });
}
