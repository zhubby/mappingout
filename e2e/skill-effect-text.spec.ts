/**
 * [INPUT]: 正式技能HTTP資料、固定繁英完整文字與既有數值頻率身份。
 * [OUTPUT]: 驗證71字段、14效果、三寬度與英文原文及零個人寫入。
 * [POS]: 第59輪文字驗收延續；第64輪改用固定完整來源句，斷言保持。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import {expect,test,type BrowserContext,type Locator,type Page} from '@playwright/test';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
type Locale='zh-TW'|'en';
type ScenarioName='party'|'enchantments'|'allies'|'movement';
type ReadingMode='localized'|'original';
type Scope='single'|'per-second'|'per-trigger';
interface TextCase {id:number;group:ScenarioName;decision:'change'|'keep';en:string;zh:string;keys:string[]}
interface EffectCase {id:string;index:number;scope:Scope;metric:string;unit:string;value:number;condition:number;labelText?:number;label?:Record<Locale,string>}
interface SkillCase {pageid:number;skillId:string;variantId:string;effectOrder:string[];effects:EffectCase[]}
interface PersonalWrite {operation:string;url:string}
interface HttpBody {path:string;sha256:string;bytes:number}
const texts:TextCase[]=[
 {"id":1,"group":"party","decision":"change","en":"For each dead ally, you gain 10 seconds of +3…6…7 Health regeneration and your attack speed increases by 25%","zh":"每有一名死亡盟友，你便獲得 10 秒的 +3…6…7 體力再生，且攻擊速度提高 25%","keys":["skills/skill:gww:14892/variants/skill-version:gww:14892/effects/fixed:2/label","skills/skill:gww:14892/variants/skill-version:gww:14892/effects/fixed:1/condition","skills/skill:gww:14892/variants/skill-version:gww:14892/effects/fixed:2/condition"]},
 {"id":2,"group":"party","decision":"change","en":"For 15 seconds, all party members within earshot and below 75% Health gain +1…4…5 Health regeneration","zh":"持續 15 秒，音量所及範圍內所有體力低於 75% 的隊員獲得 +1…4…5 體力再生","keys":["skills/skill:gww:14923/variants/skill-version:gww:14923/effects/fixed:2/label","skills/skill:gww:14923/variants/skill-version:gww:14923/effects/fixed:1/condition","skills/skill:gww:14923/variants/skill-version:gww:14923/effects/fixed:2/condition"]},
 {"id":3,"group":"party","decision":"change","en":"For 10 seconds, all party members within earshot and below 75% Health gain +1…4…5 Health regeneration","zh":"持續 10 秒，音量所及範圍內所有體力低於 75% 的隊員獲得 +1…4…5 體力再生","keys":["skills/skill:gww:14923/variants/skill-version:gww:136089/effects/fixed:2/label","skills/skill:gww:14923/variants/skill-version:gww:136089/effects/fixed:1/condition","skills/skill:gww:14923/variants/skill-version:gww:136089/effects/fixed:2/condition"]},
 {"id":4,"group":"party","decision":"keep","en":"For 3…13…15 seconds, all party members near you or near your pet deal +5…13…15 additional damage with attacks and gain +1…6…7 Health regeneration","zh":"在 3…13…15 秒內，您或您的寵物附近的所有隊伍成員都會透過攻擊造成 +5…13…15 額外傷害並獲得 +1…6…7 體力再生","keys":["skills/skill:gww:313334/variants/skill-version:gww:313334/effects/growth:0:var1/condition","skills/skill:gww:313334/variants/skill-version:gww:313334/effects/growth:0:var2/condition","skills/skill:gww:313334/variants/skill-version:gww:313334/effects/growth:0:var3/condition"]},
 {"id":5,"group":"enchantments","decision":"change","en":"For 5…17…20 seconds, target moves and attacks 50% slower and suffers -1…7…8 Health degeneration","zh":"持續 5…17…20 秒，目標移動與攻擊均減緩 50%，並受到 -1…7…8 體力衰減","keys":["skills/skill:gww:1562/variants/skill-version:gww:1562/effects/fixed:2/label","skills/skill:gww:1562/variants/skill-version:gww:1562/effects/fixed:2/condition"]},
 {"id":6,"group":"enchantments","decision":"change","en":"For 5…17…20 seconds, target moves 50% slower and suffers -2…5…6 Health degeneration","zh":"持續 5…17…20 秒，目標的移動速度降低 50%，並受到 -2…5…6 體力衰減","keys":["skills/skill:gww:1562/variants/skill-version:gww:253947/effects/fixed:2/label","skills/skill:gww:1562/variants/skill-version:gww:253947/effects/fixed:2/condition"]},
 {"id":7,"group":"enchantments","decision":"change","en":"For the next 4…15…18 seconds, target foe attacks 50% slower, and that foe suffers -1…3…3 Health degeneration","zh":"接下來 4…15…18 秒，目標敵人的攻擊減緩 50%，並受到 -1…3…3 體力衰減","keys":["skills/skill:gww:15393/variants/skill-version:gww:15393/effects/fixed:2/label","skills/skill:gww:15393/variants/skill-version:gww:15393/effects/fixed:2/condition"]},
 {"id":8,"group":"allies","decision":"change","en":"For 4…9…10 seconds, you have +7 Health regeneration and +80 armor","zh":"持續 4…9…10 秒，你獲得 +7 體力再生與 +80 護甲","keys":["skills/skill:gww:12404/variants/skill-version:gww:12404/effects/fixed:2/label","skills/skill:gww:12404/variants/skill-version:gww:12404/effects/fixed:1/condition","skills/skill:gww:12404/variants/skill-version:gww:12404/effects/fixed:2/condition"]},
 {"id":9,"group":"enchantments","decision":"change","en":"For 6…25…30 seconds, target foe and all nearby foes suffer -1…3…4 Health degeneration, and gain 25% less benefit from healing","zh":"持續 6…25…30 秒，目標敵人與附近所有敵人受到 -1…3…4 體力衰減，獲得的治療效果降低 25%","keys":["skills/skill:gww:4054/variants/skill-version:gww:4054/effects/fixed:2/label","skills/skill:gww:4054/variants/skill-version:gww:4054/effects/fixed:2/condition"]},
 {"id":10,"group":"enchantments","decision":"change","en":"For 5…17…20 seconds, target foe suffers -1…7…8 Health degeneration and takes 100% longer to activate skills","zh":"持續 5…17…20 秒，目標敵人受到 -1…7…8 體力衰減，啟用技能所需時間增加 100%","keys":["skills/skill:gww:1610/variants/skill-version:gww:1610/effects/fixed:2/label","skills/skill:gww:1610/variants/skill-version:gww:1610/effects/fixed:2/condition"]},
 {"id":28,"group":"enchantments","decision":"change","en":"For 4…14…16 seconds, target foe suffers -1…7…8 Health degeneration and takes 100% longer to activate skills","zh":"持續 4…14…16 秒，目標敵人受到 -1…7…8 體力衰減，啟用技能所需時間增加 100%","keys":["skills/skill:gww:1610/variants/skill-version:gww:253922/effects/fixed:2/label","skills/skill:gww:1610/variants/skill-version:gww:253922/effects/fixed:2/condition"]},
 {"id":11,"group":"enchantments","decision":"change","en":"For 5…17…20 seconds, you have +1…3…4 Health regeneration for each enchantment (maximum of 8) on you","zh":"持續 5…17…20 秒，你身上每有一個加持，便獲得 +1…3…4 體力再生，最多計算 8 個加持","keys":["skills/skill:gww:1385/variants/skill-version:gww:1385/effects/fixed:2/label","skills/skill:gww:1385/variants/skill-version:gww:1385/effects/fixed:2/condition"]},
 {"id":12,"group":"enchantments","decision":"change","en":"For 5…17…20 seconds, you have +1…3…4 Health regeneration for each enchantment (maximum of 3) on you","zh":"持續 5…17…20 秒，你身上每有一個加持，便獲得 +1…3…4 體力再生，最多計算 3 個加持","keys":["skills/skill:gww:1385/variants/skill-version:gww:142229/effects/fixed:2/label","skills/skill:gww:1385/variants/skill-version:gww:142229/effects/fixed:2/condition"]},
 {"id":13,"group":"party","decision":"change","en":"For 18…25 seconds, you and your pet attack 25% faster and have +1…3 Health regeneration","zh":"持續 18…25 秒，你與寵物攻擊加快 25%，並獲得 +1…3 體力再生","keys":["skills/skill:gww:41113/variants/skill-version:gww:41113/effects/fixed:2/label","skills/skill:gww:41113/variants/skill-version:gww:41113/effects/fixed:2/condition"]},
 {"id":14,"group":"allies","decision":"change","en":"For 8…18…20 seconds, you gain +20 armor and cannot be the target of enemy spells, but cannot attack and have -2 energy degeneration","zh":"持續 8…18…20 秒，你獲得 +20 護甲，且無法成為敵方咒文魔法的目標；但你無法攻擊，並受到 -2 能量衰減","keys":["skills/skill:gww:4061/variants/skill-version:gww:4061/effects/fixed:1/label","skills/skill:gww:4061/variants/skill-version:gww:4061/effects/fixed:1/condition","skills/skill:gww:4061/variants/skill-version:gww:4061/effects/fixed:2/condition"]},
 {"id":15,"group":"allies","decision":"change","en":"While suffering from a hex or condition, that ally gains +1…5…6 Health regeneration and +24 armor","zh":"該盟友受到降咒或病症影響時，獲得 +1…5…6 體力再生與 +24 護甲","keys":["skills/skill:gww:5877/variants/skill-version:gww:5877/effects/fixed:2/label","skills/skill:gww:5877/variants/skill-version:gww:5877/effects/fixed:2/condition"]},
 {"id":16,"group":"party","decision":"keep","en":"For 10 seconds, you gain +7…10 Health regeneration and +40 armor","zh":"在 10 秒內，您獲得 +7…10 體力再生和 +40 護甲","keys":["skills/skill:gww:41154/variants/skill-version:gww:41154/effects/fixed:3/label","skills/skill:gww:41154/variants/skill-version:gww:41154/effects/fixed:2/condition","skills/skill:gww:41154/variants/skill-version:gww:41154/effects/fixed:3/condition"]},
 {"id":17,"group":"allies","decision":"keep","en":"For 5…11…13 seconds, target ally gains +3…9…10 Health regeneration and 20…40…45 armor","zh":"在 5…11…13 秒內，目標盟友獲得 +3…9…10 體力再生和 20…40…45 護甲","keys":["skills/skill:gww:1486/variants/skill-version:gww:1486/effects/growth:0:var1/condition","skills/skill:gww:1486/variants/skill-version:gww:1486/effects/growth:0:var2/condition","skills/skill:gww:1486/variants/skill-version:gww:1486/effects/growth:0:var3/condition"]},
 {"id":18,"group":"allies","decision":"change","en":"Armor","zh":"護甲","keys":["skills/skill:gww:1486/variants/skill-version:gww:1486/effects/growth:0:var3/label"]},
 {"id":19,"group":"allies","decision":"change","en":"For 30…54…60 seconds, if you are below 50% Health, you have +3…7…8 health regeneration and a 75% chance to block attacks","zh":"持續 30…54…60 秒，若你的體力低於 50%，便獲得 +3…7…8 體力再生，並有 75% 機率格擋攻擊","keys":["skills/skill:gww:16279/variants/skill-version:gww:16279/effects/fixed:2/label","skills/skill:gww:16279/variants/skill-version:gww:16279/effects/fixed:3/label","skills/skill:gww:16279/variants/skill-version:gww:16279/effects/fixed:2/condition","skills/skill:gww:16279/variants/skill-version:gww:16279/effects/fixed:3/condition"]},
 {"id":20,"group":"allies","decision":"change","en":"While you maintain this Enchantment, target other ally gains +1 Health and +1 Energy regeneration, but you lose 1 Energy each time that ally casts a Spell","zh":"維持此加持期間，目標其他盟友獲得 +1 體力再生和 +1 能量再生。每當該盟友施放咒文魔法，你失去 1 點能量","keys":["skills/skill:gww:2783/variants/skill-version:gww:2783/effects/fixed:0/condition","skills/skill:gww:2783/variants/skill-version:gww:2783/effects/fixed:1/condition","skills/skill:gww:2783/variants/skill-version:gww:2783/effects/fixed:2/condition"]},
 {"id":21,"group":"movement","decision":"change","en":"For 60 seconds, you have 80 armor, 660…700 Health, and 2…4 Health regeneration","zh":"持續 60 秒，你擁有 80 護甲、660…700 點體力與 2…4 體力再生","keys":["skills/skill:gww:58326/variants/skill-version:gww:58326/effects/growth:0:var1/condition","skills/skill:gww:58326/variants/skill-version:gww:58326/effects/growth:0:var2/condition"]},
 {"id":22,"group":"movement","decision":"change","en":"For 60 seconds, you have 80 armor, 660…700 Health, and 2…4 Health regeneration","zh":"持續 60 秒，你擁有 80 護甲、660…700 體力與 2…4 體力再生","keys":["skills/skill:gww:58326/variants/skill-version:gww:58326/effects/fixed:3/label","skills/skill:gww:58326/variants/skill-version:gww:58326/effects/fixed:2/condition","skills/skill:gww:58326/variants/skill-version:gww:58326/effects/fixed:3/condition"]},
 {"id":23,"group":"movement","decision":"change","en":"For 20 seconds, you have +24 armor and +1…3…4 Health regeneration","zh":"持續 20 秒，你獲得 +24 護甲與 +1…3…4 體力再生","keys":["skills/skill:gww:14396/variants/skill-version:gww:14396/effects/fixed:2/label","skills/skill:gww:14396/variants/skill-version:gww:14396/effects/fixed:1/condition","skills/skill:gww:14396/variants/skill-version:gww:14396/effects/fixed:2/condition"]},
 {"id":24,"group":"movement","decision":"change","en":"+Armor","zh":"+護甲","keys":["skills/skill:gww:4234/variants/skill-version:gww:4234/effects/growth:0:var3/label","skills/skill:gww:4234/variants/skill-version:gww:293522/effects/growth:0:var3/label"]},
 {"id":25,"group":"movement","decision":"change","en":"+Armor vs elemental damage","zh":"+護甲（對抗元素傷害）","keys":["skills/skill:gww:4234/variants/skill-version:gww:4234/effects/growth:0:var4/label","skills/skill:gww:4234/variants/skill-version:gww:293522/effects/growth:0:var4/label"]},
 {"id":26,"group":"movement","decision":"change","en":"For 1…13…16 seconds, target foe suffers -1…3…4 Health degeneration and takes 5…17…20 damage while moving","zh":"持續 1…13…16 秒，目標敵人受到 -1…3…4 體力衰減，並在移動時受到 5…17…20 點傷害","keys":["skills/skill:gww:4312/variants/skill-version:gww:4312/effects/growth:0:var1/condition","skills/skill:gww:4312/variants/skill-version:gww:4312/effects/growth:0:var2/condition","skills/skill:gww:4312/variants/skill-version:gww:4312/effects/growth:0:var3/condition"]},
 {"id":27,"group":"movement","decision":"change","en":"For 3…7…8 seconds, target ally has a Weapon of Warding that grants target ally +2…4…4 Health regeneration and a 50% chance to block","zh":"持續 3…7…8 秒，Weapon of Warding 賦予目標盟友 +2…4…4 體力再生與 50% 格擋機率","keys":["skills/skill:gww:2980/variants/skill-version:gww:2980/effects/fixed:2/label","skills/skill:gww:2980/variants/skill-version:gww:154809/effects/fixed:2/label","skills/skill:gww:2980/variants/skill-version:gww:2980/effects/fixed:2/condition","skills/skill:gww:2980/variants/skill-version:gww:154809/effects/fixed:2/condition"]}
];
const scenarios:{name:ScenarioName;skills:SkillCase[]}[]=[
 {
  "name": "party",
  "skills": [
   {
    "pageid": 14923,
    "skillId": "skill:gww:14923",
    "variantId": "skill-version:gww:14923",
    "effectOrder": [
     "growth:0:var1",
     "fixed:1",
     "fixed:2"
    ],
    "effects": [
     {
      "id": "fixed:1",
      "index": 1,
      "scope": "single",
      "metric": "duration",
      "unit": "seconds",
      "value": 15,
      "condition": 2,
      "label": {
       "en": "Duration",
       "zh-TW": "持續時間"
      }
     },
     {
      "id": "fixed:2",
      "index": 2,
      "scope": "single",
      "metric": "other",
      "unit": "percent",
      "value": 75,
      "condition": 2,
      "labelText": 2
     }
    ]
   },
   {
    "pageid": 136089,
    "skillId": "skill:gww:14923",
    "variantId": "skill-version:gww:136089",
    "effectOrder": [
     "growth:0:var1",
     "fixed:1",
     "fixed:2"
    ],
    "effects": [
     {
      "id": "fixed:1",
      "index": 1,
      "scope": "single",
      "metric": "duration",
      "unit": "seconds",
      "value": 10,
      "condition": 3,
      "label": {
       "en": "Duration",
       "zh-TW": "持續時間"
      }
     },
     {
      "id": "fixed:2",
      "index": 2,
      "scope": "single",
      "metric": "other",
      "unit": "percent",
      "value": 75,
      "condition": 3,
      "labelText": 3
     }
    ]
   }
  ]
 },
 {
  "name": "enchantments",
  "skills": [
   {
    "pageid": 1385,
    "skillId": "skill:gww:1385",
    "variantId": "skill-version:gww:1385",
    "effectOrder": [
     "growth:0:var1",
     "growth:0:var2",
     "fixed:2"
    ],
    "effects": [
     {
      "id": "fixed:2",
      "index": 2,
      "scope": "single",
      "metric": "other",
      "unit": "points",
      "value": 8,
      "condition": 11,
      "labelText": 11
     }
    ]
   },
   {
    "pageid": 142229,
    "skillId": "skill:gww:1385",
    "variantId": "skill-version:gww:142229",
    "effectOrder": [
     "growth:0:var1",
     "growth:0:var2",
     "fixed:2"
    ],
    "effects": [
     {
      "id": "fixed:2",
      "index": 2,
      "scope": "single",
      "metric": "other",
      "unit": "points",
      "value": 3,
      "condition": 12,
      "labelText": 12
     }
    ]
   }
  ]
 },
 {
  "name": "allies",
  "skills": [
   {
    "pageid": 2783,
    "skillId": "skill:gww:2783",
    "variantId": "skill-version:gww:2783",
    "effectOrder": [
     "fixed:0",
     "fixed:1",
     "fixed:2"
    ],
    "effects": [
     {
      "id": "fixed:0",
      "index": 0,
      "scope": "per-second",
      "metric": "regeneration",
      "unit": "pips",
      "value": 1,
      "condition": 20,
      "label": {
       "en": "Health regeneration",
       "zh-TW": "體力再生"
      }
     },
     {
      "id": "fixed:1",
      "index": 1,
      "scope": "per-second",
      "metric": "regeneration",
      "unit": "pips",
      "value": 1,
      "condition": 20,
      "label": {
       "en": "Energy regeneration",
       "zh-TW": "能量再生"
      }
     },
     {
      "id": "fixed:2",
      "index": 2,
      "scope": "per-trigger",
      "metric": "energy-loss",
      "unit": "points",
      "value": 1,
      "condition": 20,
      "label": {
       "en": "Energy loss",
       "zh-TW": "能量損失"
      }
     }
    ]
   },
   {
    "pageid": 5877,
    "skillId": "skill:gww:5877",
    "variantId": "skill-version:gww:5877",
    "effectOrder": [
     "growth:0:var1",
     "growth:0:var2",
     "fixed:2"
    ],
    "effects": [
     {
      "id": "fixed:2",
      "index": 2,
      "scope": "single",
      "metric": "armor",
      "unit": "points",
      "value": 24,
      "condition": 15,
      "labelText": 15
     }
    ]
   }
  ]
 },
 {
  "name": "movement",
  "skills": [
   {
    "pageid": 4312,
    "skillId": "skill:gww:4312",
    "variantId": "skill-version:gww:4312",
    "effectOrder": [
     "growth:0:var1",
     "growth:0:var2",
     "growth:0:var3"
    ],
    "effects": [
     {
      "id": "growth:0:var1",
      "index": 0,
      "scope": "single",
      "metric": "duration",
      "unit": "seconds",
      "value": 13,
      "condition": 26,
      "label": {
       "en": "Duration",
       "zh-TW": "持續時間"
      }
     },
     {
      "id": "growth:0:var2",
      "index": 1,
      "scope": "per-second",
      "metric": "degeneration",
      "unit": "pips",
      "value": 3,
      "condition": 26,
      "label": {
       "en": "Health degeneration",
       "zh-TW": "體力衰減效果"
      }
     },
     {
      "id": "growth:0:var3",
      "index": 2,
      "scope": "per-second",
      "metric": "damage",
      "unit": "points",
      "value": 17,
      "condition": 26,
      "label": {
       "en": "Damage while moving",
       "zh-TW": "移動時傷害"
      }
     }
    ]
   },
   {
    "pageid": 2980,
    "skillId": "skill:gww:2980",
    "variantId": "skill-version:gww:2980",
    "effectOrder": [
     "growth:0:var1",
     "growth:0:var2",
     "fixed:2"
    ],
    "effects": [
     {
      "id": "fixed:2",
      "index": 2,
      "scope": "single",
      "metric": "other",
      "unit": "percent",
      "value": 50,
      "condition": 27,
      "labelText": 27
     }
    ]
   }
  ]
 }
];

const widths=[1440,390,320];
const dataPaths=['/data/catalog.json','/data/skills.json','/data/i18n/en/catalog.json','/data/i18n/en/skills.json','/data/i18n/zh-TW/catalog.json','/data/i18n/zh-TW/skills.json'];
const scopeLabels={'zh-TW':{single:'單次','per-second':'每秒','per-trigger':'每次觸發'},en:{single:'Single','per-second':'Per second','per-trigger':'Per trigger'}};
const raw=JSON.parse(readFileSync('public/data/skills.json','utf8'));
const text=(id:number,locale:Locale)=>{const value=texts.find(item=>item.id===id);if(!value)throw Error('Missing literal text '+id);return locale==='en'?value.en:value.zh;};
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
test.describe('skill effect complete text through the real content worker',()=>{
 test.use({serviceWorkers:'block'});
 for(const locale of ['zh-TW','en'] as const)for(const scenario of scenarios){
  test('skill effect text '+scenario.name+' in '+locale,async({page,context},testInfo)=>{
   test.setTimeout(180000);
   const writes:PersonalWrite[]=[],errors:string[]=[],http:HttpBody[]=[],pending:Promise<void>[]=[],fieldReadbacks:unknown[]=[],readings:unknown[]=[],screenshots:unknown[]=[],navigations:unknown[]=[];
   const packs=new Map<string,{fields:Record<string,string>}>();let personalBefore:unknown=null,personal:unknown=null,status='incomplete';
   const failures:string[]=[];
   await watchPersonal(context,locale,writes);page.on('pageerror',error=>errors.push(error.message));
   context.on('response',response=>{
    const path=new URL(response.url()).pathname;if(!dataPaths.includes(path))return;
    pending.push((async()=>{
     expect(response.status()).toBe(200);const body=await response.body();
     expect(body.equals(readFileSync('public'+path))).toBe(true);expect(body.equals(readFileSync('dist'+path))).toBe(true);
     http.push({path,sha256:createHash('sha256').update(body).digest('hex'),bytes:body.length});
     if(path.includes('/i18n/'))packs.set(path,JSON.parse(body.toString('utf8')));
    })().catch(error=>{errors.push(String(error));}));
   });
   try{
    expect(texts).toHaveLength(28);expect(texts.flatMap(item=>item.keys)).toHaveLength(71);expect(new Set(texts.flatMap(item=>item.keys)).size).toBe(71);
    for(const [sampleIndex,sample] of scenario.skills.entries()){
     const skill=raw.skills.find((item:any)=>item.id===sample.skillId),variant=skill.variants.find((item:any)=>item.id===sample.variantId),idQuery='id:"'+sample.variantId+'"';
     expect(variant.effects.map((effect:any)=>effect.id)).toEqual(sample.effectOrder);
     await page.setViewportSize({width:1440,height:1000});await page.goto('/?'+new URLSearchParams({view:'skills',skill:sample.skillId,sVersion:sample.variantId,sq:idQuery,sRank:'12'}));
     await expect(page.locator('.skill-article')).toBeVisible({timeout:25000});await expect(page.locator('.skill-version-card')).toHaveCount(1);await expect(page.locator('.skill-result')).toHaveCount(1);
     const rank=page.getByRole('spinbutton',{name:locale==='zh-TW'?'屬性等級':'Attribute rank',exact:true});await rank.fill('12');await expect(rank).toHaveValue('12');
     expect(new URL(page.url()).searchParams.get('sq')).toBe(idQuery);expect(new URL(page.url()).searchParams.get('sVersion')).toBe(sample.variantId);
     navigations.push({pageid:sample.pageid,skillId:sample.skillId,variantId:sample.variantId,query:idQuery,actualQuery:new URL(page.url()).searchParams.get('sq'),actualVersion:new URL(page.url()).searchParams.get('sVersion'),rank:await rank.inputValue()});
     if(sampleIndex===0){
      await Promise.all(pending);personalBefore=await personalSnapshot(page);
      const pack=packs.get('/data/i18n/'+locale+'/skills.json');expect(pack).toBeDefined();
      for(const item of texts.filter(item=>item.group===scenario.name))for(const key of item.keys){
       const expected=locale==='en'?item.en:item.zh,actual=pack!.fields[key];
       fieldReadbacks.push({entryId:item.id,key,locale,decision:item.decision,expected,actual});
       expect.soft(actual,'literal '+locale+' '+key).toBe(expected);
      }
     }
     const modes:ReadingMode[]=locale==='zh-TW'?['localized','original']:['localized'];
     for(const mode of modes){
      if(mode==='original')await page.getByRole('button',{name:'閱讀英文技能原文',exact:true}).click();
      await ensureGrowthOpen(page);await expect(page.locator('.skill-effect')).toHaveCount(sample.effectOrder.length);
      const contentLocale:Locale=mode==='original'?'en':locale;
      for(const width of widths){
       for(const fixture of sample.effects){
        const effect=variant.effects[fixture.index],target=page.locator('.skill-version-card .skill-effect').nth(fixture.index),header=target.locator(':scope > div').first();
        expect(effect).toMatchObject({id:fixture.id,scope:fixture.scope,metric:fixture.metric,unit:fixture.unit});
        expect(effect.values[effect.axisKind==='fixed'?'fixed':'12']).toBe(fixture.value);
        await expect(header.locator('span')).toContainText(scopeLabels[locale][fixture.scope]);await expect(target.locator('.skill-effect-number > strong')).toHaveText(String(fixture.value));
        const label=fixture.labelText?text(fixture.labelText,contentLocale):fixture.label![contentLocale],condition=text(fixture.condition,contentLocale);
        for(const [field,locator,expected] of [['label',header.locator('strong'),label],['condition',target.locator('.skill-condition'),condition]] as const){
         await expect(locator).toHaveText(expected);const measured=await geometry(page,locator,width);
         readings.push({pageid:sample.pageid,variantId:sample.variantId,effectId:fixture.id,field,width,mode,locale,contentLocale,expected,actual:await locator.textContent(),scope:fixture.scope,scopeText:await header.locator('span').textContent(),value:fixture.value,actualValue:await target.locator('.skill-effect-number > strong').textContent(),metric:fixture.metric,unit:fixture.unit,geometry:measured});
        }
       }
       if(width===320){
        const file='skill-text-'+scenario.name+'-'+sample.pageid+'-'+locale+'-'+mode+'-320.png',path=testInfo.outputPath(file);await page.screenshot({path,animations:'disabled'});
        const body=readFileSync(path);screenshots.push({pageid:sample.pageid,mode,file,sha256:createHash('sha256').update(body).digest('hex'),bytes:body.length,width:320});await testInfo.attach(file,{path,contentType:'image/png'});
       }
      }
     }
    }
    personal=await personalSnapshot(page);await Promise.all(pending);
    expect([...new Set(http.map(row=>row.path))].sort()).toEqual([...dataPaths].sort());expect(page.workers().filter(item=>worker(item.url()))).toHaveLength(1);expect(writes).toEqual([]);expect(errors).toEqual([]);
    status=testInfo.errors.length?'failed':'passed';
   }catch(error){failures.push(String(error));throw error;}
   finally{
    await Promise.all(pending);
    const file=testInfo.outputPath('skill-effect-text-evidence.json');
    writeFileSync(file,JSON.stringify({version:1,pass:59,status,scenario:scenario.name,locale,fieldReadbacks,readings,screenshots,navigations,http,personalBefore,personal,personalWrites:writes,workers:page.workers().map(item=>item.url()),errors,failures},null,2)+'\n');
    await testInfo.attach('skill-effect-text-evidence',{path:file,contentType:'application/json'});
   }
  });
 }
});
