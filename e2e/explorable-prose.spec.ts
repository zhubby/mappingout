/**
 * [INPUT]: 固定探索複合文本、正式繁英資料與真實內容worker。
 * [OUTPUT]: 驗證72字段、完整取得條件、任務圖注與歷史來源查詢。
 * [POS]: 第56輪只讀瀏覽器回歸；來源身份、窄屏與個人資料隔離共用門禁。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import {expect,test,type APIRequestContext,type BrowserContext,type Locator,type Page} from '@playwright/test';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';

type Locale='zh-TW'|'en';
type Dataset='catalog'|'skills'|'quests';
interface ProofField {dataset:Dataset;key:string;en:string;zh:string;oldZh:string;alias:boolean;aliases:string[]}
interface PersonalWrite {operation:string;url:string}
interface HttpBody {path:string;sha256:string;bytes:number}
interface Bundle {raw:any;en:any;zh:any}
// ---- 固定selection的literal閉包；執行時不讀取releases ----
const selectionSha256='33959b78d718336e7b7b4d87c53479a5d352ae4edcd6b3546da8699c86da4784';
const fieldFixtures:ProofField[]=[
  {"dataset":"catalog","key":"records/zone:2:166/description","en":"Explorable area · Sunjiang District (explorable area) · Kaineng City","zh":"探索區域 · 孫江行政區（探索區域） · 凱寧城","oldZh":"探索區域 · 孫江行政區（可探索區域） · 凱寧城","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:e6c3aea83e9afd7e/description","en":"Ranger boss · Sunjiang District (explorable area) / Vizunah Square","zh":"遊俠頭目 · 孫江行政區（探索區域） / 薇茹廣場","oldZh":"遊俠 boss·孫江行政區（可探索區域）/薇茹廣場","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:ce616b38a8cb412e/description","en":"Ranger boss · Sunjiang District (explorable area) / Vizunah Square","zh":"遊俠頭目 · 孫江行政區（探索區域） / 薇茹廣場","oldZh":"遊俠 boss·孫江行政區（可探索區域）/薇茹廣場","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:bda1f4bd50e91c92/description","en":"Assassin boss · Sunjiang District (explorable area) / Vizunah Square","zh":"暗殺者頭目 · 孫江行政區（探索區域） / 薇茹廣場","oldZh":"暗殺者 boss·孫江行政區（可探索區域）/薇茹廣場","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:0e38c9debea4d7bd/description","en":"Assassin boss · Sunjiang District (explorable area) / Vizunah Square","zh":"暗殺者頭目 · 孫江行政區（探索區域） / 薇茹廣場","oldZh":"暗殺者 boss·孫江行政區（可探索區域）/薇茹廣場","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:ba04b9ed76f77b6d/description","en":"Warrior boss · Sunjiang District (explorable area) / Sunjiang District","zh":"戰士頭目 · 孫江行政區（探索區域） / 孫江行政區","oldZh":"戰士 boss·孫江行政區（可探索區域）/孫江行政區","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:a57dfd72ea579d9c/description","en":"Warrior boss · Sunjiang District (explorable area) / Sunjiang District","zh":"戰士頭目 · 孫江行政區（探索區域） / 孫江行政區","oldZh":"戰士 boss·孫江行政區（可探索區域）/孫江行政區","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:76052d91938b7675/description","en":"Ranger boss · Sunjiang District (explorable area) / Sunjiang District","zh":"遊俠頭目 · 孫江行政區（探索區域） / 孫江行政區","oldZh":"遊俠 boss·孫江行政區（可探索區域）/孫江行政區","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:19f33f214e7bbfed/description","en":"Ranger boss · Sunjiang District (explorable area) / Sunjiang District","zh":"遊俠頭目 · 孫江行政區（探索區域） / 孫江行政區","oldZh":"遊俠 boss·孫江行政區（可探索區域）/孫江行政區","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:72bb15681b771321/description","en":"Monk boss · Sunjiang District (explorable area) / Sunjiang District","zh":"僧侶頭目 · 孫江行政區（探索區域） / 孫江行政區","oldZh":"僧侶 boss·孫江行政區（可探索區域）/孫江行政區","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:b89d87be472595b8/description","en":"Monk boss · Sunjiang District (explorable area) / Sunjiang District","zh":"僧侶頭目 · 孫江行政區（探索區域） / 孫江行政區","oldZh":"僧侶 boss·孫江行政區（可探索區域）/孫江行政區","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:503b82c217110184/description","en":"Necromancer boss · Sunjiang District (explorable area) / Sunjiang District","zh":"死靈法師頭目 · 孫江行政區（探索區域） / 孫江行政區","oldZh":"死靈法師 boss·孫江行政區（可探索區域）/孫江行政區","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:534de36ad5f204cc/description","en":"Necromancer boss · Sunjiang District (explorable area) / Sunjiang District","zh":"死靈法師頭目 · 孫江行政區（探索區域） / 孫江行政區","oldZh":"死靈法師 boss·孫江行政區（可探索區域）/孫江行政區","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:43400588b75681d2/description","en":"Mesmer boss · Sunjiang District (explorable area) / Sunjiang District","zh":"幻術師頭目 · 孫江行政區（探索區域） / 孫江行政區","oldZh":"幻術師 boss·孫江行政區（可探索區域）/孫江行政區","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:0d30930b1e19c36f/description","en":"Mesmer boss · Sunjiang District (explorable area) / Sunjiang District","zh":"幻術師頭目 · 孫江行政區（探索區域） / 孫江行政區","oldZh":"幻術師 boss·孫江行政區（可探索區域）/孫江行政區","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:05d882708be573d2/description","en":"Elementalist boss · Sunjiang District (explorable area) / Sunjiang District","zh":"元素使頭目 · 孫江行政區（探索區域） / 孫江行政區","oldZh":"元素使 boss·孫江行政區（可探索區域）/孫江行政區","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:da6aa777406b4113/description","en":"Elementalist boss · Sunjiang District (explorable area) / Sunjiang District","zh":"元素使頭目 · 孫江行政區（探索區域） / 孫江行政區","oldZh":"元素使 boss·孫江行政區（可探索區域）/孫江行政區","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:308c2b827431b5e1/description","en":"Warrior boss · Raisu Palace (explorable area) / Raisu Palace","zh":"戰士頭目 · 萊蘇皇宮（探索區域） / 萊蘇皇宮","oldZh":"戰士 boss·萊蘇皇宮（可探索區域）/萊蘇皇宮","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:ba67a9f00d97a369/description","en":"Warrior boss · Raisu Palace (explorable area) / Raisu Palace","zh":"戰士頭目 · 萊蘇皇宮（探索區域） / 萊蘇皇宮","oldZh":"戰士 boss·萊蘇皇宮（可探索區域）/萊蘇皇宮","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:b2dc8b8fd405e00e/description","en":"Ranger boss · Raisu Palace (explorable area) / Raisu Palace","zh":"遊俠頭目 · 萊蘇皇宮（探索區域） / 萊蘇皇宮","oldZh":"遊俠 boss·萊蘇皇宮（可探索區域）/萊蘇皇宮","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:dd6c59d4f2a3f257/description","en":"Ranger boss · Raisu Palace (explorable area) / Raisu Palace","zh":"遊俠頭目 · 萊蘇皇宮（探索區域） / 萊蘇皇宮","oldZh":"遊俠 boss·萊蘇皇宮（可探索區域）/萊蘇皇宮","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:adb7aad31d9ebbd5/description","en":"Monk boss · Raisu Palace (explorable area) / Raisu Palace","zh":"僧侶頭目 · 萊蘇皇宮（探索區域） / 萊蘇皇宮","oldZh":"僧侶 boss·萊蘇皇宮（可探索區域）/萊蘇皇宮","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:e303315a04e1e706/description","en":"Monk boss · Raisu Palace (explorable area) / Raisu Palace","zh":"僧侶頭目 · 萊蘇皇宮（探索區域） / 萊蘇皇宮","oldZh":"僧侶 boss·萊蘇皇宮（可探索區域）/萊蘇皇宮","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:8c424e8ac2a4c988/description","en":"Necromancer boss · Raisu Palace (explorable area) / Raisu Palace","zh":"死靈法師頭目 · 萊蘇皇宮（探索區域） / 萊蘇皇宮","oldZh":"死靈法師 boss·萊蘇皇宮（可探索區域）/萊蘇皇宮","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:1d83c29ccf9413ce/description","en":"Necromancer boss · Raisu Palace (explorable area) / Raisu Palace","zh":"死靈法師頭目 · 萊蘇皇宮（探索區域） / 萊蘇皇宮","oldZh":"死靈法師 boss·萊蘇皇宮（可探索區域）/萊蘇皇宮","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:fbc8a0c22e9f8938/description","en":"Mesmer boss · Raisu Palace (explorable area) / Raisu Palace","zh":"幻術師頭目 · 萊蘇皇宮（探索區域） / 萊蘇皇宮","oldZh":"幻術師 boss·萊蘇皇宮（可探索區域）/萊蘇皇宮","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:8324045e58a20feb/description","en":"Mesmer boss · Raisu Palace (explorable area) / Raisu Palace","zh":"幻術師頭目 · 萊蘇皇宮（探索區域） / 萊蘇皇宮","oldZh":"幻術師 boss·萊蘇皇宮（可探索區域）/萊蘇皇宮","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:29f2379ec4da8b72/description","en":"Elementalist boss · Raisu Palace (explorable area) / Raisu Palace","zh":"元素使頭目 · 萊蘇皇宮（探索區域） / 萊蘇皇宮","oldZh":"元素使 boss·萊蘇皇宮（可探索區域）/萊蘇皇宮","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:35e374c48ad06e4a/description","en":"Elementalist boss · Raisu Palace (explorable area) / Raisu Palace","zh":"元素使頭目 · 萊蘇皇宮（探索區域） / 萊蘇皇宮","oldZh":"元素使 boss·萊蘇皇宮（可探索區域）/萊蘇皇宮","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:26ee99bdce6ab033/description","en":"Assassin boss · Raisu Palace (explorable area) / Raisu Palace","zh":"暗殺者頭目 · 萊蘇皇宮（探索區域） / 萊蘇皇宮","oldZh":"暗殺者 boss·萊蘇皇宮（可探索區域）/萊蘇皇宮","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:c1f18900b1d34e70/description","en":"Assassin boss · Raisu Palace (explorable area) / Raisu Palace","zh":"暗殺者頭目 · 萊蘇皇宮（探索區域） / 萊蘇皇宮","oldZh":"暗殺者 boss·萊蘇皇宮（可探索區域）/萊蘇皇宮","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:6feb7bf949cabc48/description","en":"Ritualist boss · Raisu Palace (explorable area) / Raisu Palace","zh":"祭祀者頭目 · 萊蘇皇宮（探索區域） / 萊蘇皇宮","oldZh":"祭祀者 boss·萊蘇皇宮（可探索區域）/萊蘇皇宮","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:67497bb72ecae3df/description","en":"Ritualist boss · Raisu Palace (explorable area) / Raisu Palace","zh":"祭祀者頭目 · 萊蘇皇宮（探索區域） / 萊蘇皇宮","oldZh":"祭祀者 boss·萊蘇皇宮（可探索區域）/萊蘇皇宮","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:bf3104866e29abf0/description","en":"Assassin boss · Raisu Palace (explorable area) / Kaineng City","zh":"暗殺者頭目 · 萊蘇皇宮（探索區域） / 凱寧城","oldZh":"暗殺者 boss·萊蘇皇宮（可探索區域）/凱寧城","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:eca509acb5e79b83/description","en":"Assassin boss · Raisu Palace (explorable area) / Kaineng City","zh":"暗殺者頭目 · 萊蘇皇宮（探索區域） / 凱寧城","oldZh":"暗殺者 boss·萊蘇皇宮（可探索區域）/凱寧城","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/boss:2:a11f12eb778bafdf/description","en":"Assassin boss · Raisu Palace (explorable area) / Kaineng City","zh":"暗殺者頭目 · 萊蘇皇宮（探索區域） / 凱寧城","oldZh":"暗殺者 boss·萊蘇皇宮（可探索區域）/凱寧城","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/zone:gww:10970/description","en":"Explorable area · Raisu Palace (explorable area) · Kaineng City","zh":"探索區域 · 萊蘇皇宮（探索區域） · 凱寧城","oldZh":"探索區域 · 萊蘇皇宮（可探索區域） · 凱寧城","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/zone:2:164/details/3","en":"Exits: The Fissure of Woe / Sunjiang District (explorable area) / Tahnnakai Temple (explorable area) / The Underworld","zh":"出入口：災難裂痕 / 孫江行政區（探索區域） / 譚納凱神殿（探索區域） / 地下世界","oldZh":"出口：災難裂痕 / 孫江行政區（可探索區域） / 譚納凱神殿（可探索區域） / 地下世界","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/zone:2:168/details/3","en":"Exits: Boreas Seabed (outpost) / Maatu Keep / Sunjiang District (explorable area) / Tanglewood Copse","zh":"出入口：風神海床（據點） / 麻都堡壘 / 孫江行政區（探索區域） / 譚格塢樹林","oldZh":"出口：北風之神海底（前哨站）/麻都堡壘/孫江行政區（可探索區域）/譚格塢樹林","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/green:2:e804e4646c7f64b0/description","en":"Phi's Wisdom is a unique wand dropped by Arcane Ancient Phi, a boss who can be found in Raisu Palace (mission) and Raisu Palace (explorable area).","zh":"Phi's Wisdom 是由頭目 Arcane Ancient Phi 掉落的獨特手杖。該頭目可在萊蘇皇宮（任務）與萊蘇皇宮（探索區域）找到。","oldZh":"Phi 的智慧者是奧術古 Phi 掉落的獨特魔杖，Phi 是一個可以在萊蘇皇宮（任務）和萊蘇皇宮（可探索區域）中找到的 Boss。","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/green:2:e804e4646c7f64b0/details/4","en":"Acquisition: Phi's Wisdom is a unique wand dropped by Arcane Ancient Phi, a boss who can be found in Raisu Palace (mission) and Raisu Palace (explorable area).","zh":"取得：Phi's Wisdom 是由頭目 Arcane Ancient Phi 掉落的獨特手杖。該頭目可在萊蘇皇宮（任務）與萊蘇皇宮（探索區域）找到。","oldZh":"取得：Phi 的智慧者是奧術古 Phi 掉落的獨特魔杖，Phi 是一個可以在萊蘇皇宮（任務）和萊蘇皇宮（可探索區域）中找到的 Boss。","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/green:2:77546212a5a117f4/description","en":"Ky's Chalice is a unique focus item dropped by Untouched Ancient Ky, a boss in Raisu Palace and Raisu Palace (explorable area).","zh":"Ky's Chalice 是由頭目 Untouched Ancient Ky 掉落的獨特副手物品。該頭目位於萊蘇皇宮與萊蘇皇宮（探索區域）。","oldZh":"Ky 的聖杯是由萊蘇皇宮和萊蘇皇宮（可探索區域）的 Boss UntouchedAncient Ky 掉落的獨特焦點物品。","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/green:2:77546212a5a117f4/details/4","en":"Acquisition: Ky's Chalice is a unique focus item dropped by Untouched Ancient Ky, a boss in Raisu Palace and Raisu Palace (explorable area).","zh":"取得：Ky's Chalice 是由頭目 Untouched Ancient Ky 掉落的獨特副手物品。該頭目位於萊蘇皇宮與萊蘇皇宮（探索區域）。","oldZh":"取得：Ky 的聖杯是由萊蘇皇宮和萊蘇皇宮（可探索區域）的 Boss UntouchedAncient Ky 掉落的獨特焦點物品。","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/green:2:ff58ce8148e907c1/description","en":"Brrne's Recurve Bow is a unique bow dropped by Famished Ancient Brrne, a boss who can be found in Raisu Palace or Raisu Palace (explorable area).","zh":"博內的反曲弓是由頭目 Famished Ancient Brrne 掉落的獨特弓。該頭目可在萊蘇皇宮或萊蘇皇宮（探索區域）找到。","oldZh":"博內的反曲弓是由飢餓的古代 Brrne 掉落的獨特弓，這是一個可以在萊蘇皇宮或萊蘇皇宮（可探索區域）中找到的 Boss。","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/green:2:ff58ce8148e907c1/details/5","en":"Acquisition: Brrne's Recurve Bow is a unique bow dropped by Famished Ancient Brrne, a boss who can be found in Raisu Palace or Raisu Palace (explorable area).","zh":"取得：博內的反曲弓是由頭目 Famished Ancient Brrne 掉落的獨特弓。該頭目可在萊蘇皇宮或萊蘇皇宮（探索區域）找到。","oldZh":"取得：博內的反曲弓是由飢餓的遠古布恩掉落的獨特弓，這是一個可以在萊蘇皇宮或萊蘇皇宮（可探索區域）中找到的 Boss。","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/green:2:dc453c19458eeb1c/description","en":"Kaolin Protection Staff is a unique staff dropped by Monk's Construct, a boss in Sunjiang District (explorable area) and Sunjiang District.","zh":"高林保護法仗是由頭目 Monk's Construct 掉落的獨特法杖。該頭目位於孫江行政區（探索區域）與孫江行政區。","oldZh":"高林保護法仗是僧侶的構造體掉落的獨特員工，孫江行政區（可探索區域）和孫江行政區中的 Boss。","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/green:2:dc453c19458eeb1c/details/7","en":"Acquisition: Kaolin Protection Staff is a unique staff dropped by Monk's Construct, a boss in Sunjiang District (explorable area) and Sunjiang District.","zh":"取得：高林保護法仗是由頭目 Monk's Construct 掉落的獨特法杖。該頭目位於孫江行政區（探索區域）與孫江行政區。","oldZh":"取得：高林保護法仗是僧侶的構造體掉落的獨特員工，孫江行政區（可探索區域）和孫江行政區的 Boss。","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/green:2:0b082d7efcb7de54/description","en":"Kaolin Accursed Staff is a unique staff dropped by Necromancer's Construct, a boss who can be found in Sunjiang District or Sunjiang District (explorable area).","zh":"高林詛咒法仗是由頭目 Necromancer's Construct 掉落的獨特法杖。該頭目可在孫江行政區或孫江行政區（探索區域）找到。","oldZh":"高林詛咒法仗是由死靈法師的構造體掉落的獨特員工，這是一個可以在孫江行政區或孫江行政區（可探索區域）中找到的 Boss。","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/green:2:0b082d7efcb7de54/details/6","en":"Acquisition: Kaolin Accursed Staff is a unique staff dropped by Necromancer's Construct, a boss who can be found in Sunjiang District or Sunjiang District (explorable area).","zh":"取得：高林詛咒法仗是由頭目 Necromancer's Construct 掉落的獨特法杖。該頭目可在孫江行政區或孫江行政區（探索區域）找到。","oldZh":"取得：高林詛咒法仗是由死靈法師的構造體掉落的獨特員工，這是一個可以在孫江行政區或孫江行政區（可探索區域）中找到的 Boss。","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/green:2:a91a1dcd3ec75531/description","en":"Kkraz's Indulgence is a unique focus item dropped by Doomed Ancient Kkraz, a boss who can be found in Raisu Palace and Raisu Palace (explorable area).","zh":"Kkraz's Indulgence 是由頭目 Doomed Ancient Kkraz 掉落的獨特副手物品。該頭目可在萊蘇皇宮與萊蘇皇宮（探索區域）找到。","oldZh":"Kkraz 的放縱是由註定遠古 Kkraz 掉落的獨特焦點物品，這是一個可以在萊蘇皇宮和萊蘇皇宮（可探索區域）中找到的 Boss。","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/green:2:a91a1dcd3ec75531/details/4","en":"Acquisition: Kkraz's Indulgence is a unique focus item dropped by Doomed Ancient Kkraz, a boss who can be found in Raisu Palace and Raisu Palace (explorable area).","zh":"取得：Kkraz's Indulgence 是由頭目 Doomed Ancient Kkraz 掉落的獨特副手物品。該頭目可在萊蘇皇宮與萊蘇皇宮（探索區域）找到。","oldZh":"取得：Kkraz 的放縱是由註定遠古 Kkraz 掉落的獨特焦點物品，這是一個可以在萊蘇皇宮和萊蘇皇宮（可探索區域）中找到的 Boss。","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/green:2:d88bbf6d1cc73a00/description","en":"Koosun's Fire Staff is a unique staff dropped by Star Ancient Koosun, a boss in Raisu Palace (explorable area).","zh":"庫桑火法杖是由頭目 Star Ancient Koosun 掉落的獨特法杖。該頭目位於萊蘇皇宮（探索區域）。","oldZh":"庫桑火法杖是萊蘇皇宮（可探索區域）的 Boss 星古古孫掉落的獨特法杖。","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/green:2:d88bbf6d1cc73a00/details/5","en":"Acquisition: Koosun's Fire Staff is a unique staff dropped by Star Ancient Koosun, a boss in Raisu Palace (explorable area).","zh":"取得：庫桑火法杖是由頭目 Star Ancient Koosun 掉落的獨特法杖。該頭目位於萊蘇皇宮（探索區域）。","oldZh":"取得：庫桑火法杖是萊蘇皇宮（可探索區域）的Boss古星古孫掉落的獨特法杖。","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/green:2:02c896811227cecb/description","en":"Sseer's Wish is a unique focus item dropped by Defiant Ancient Sseer, a boss who can be found in Raisu Palace (mission) or Raisu Palace (explorable area).","zh":"Sseer's Wish 是由頭目 Defiant Ancient Sseer 掉落的獨特副手物品。該頭目可在萊蘇皇宮（任務）或萊蘇皇宮（探索區域）找到。","oldZh":"Sseer 的願望是由挑釁的古代 Sseer 掉落的獨特焦點物品，這是一個可以在萊蘇皇宮（任務）或萊蘇皇宮（可探索區域）中找到的 Boss。","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/green:2:02c896811227cecb/details/4","en":"Acquisition: Sseer's Wish is a unique focus item dropped by Defiant Ancient Sseer, a boss who can be found in Raisu Palace (mission) or Raisu Palace (explorable area).","zh":"取得：Sseer's Wish 是由頭目 Defiant Ancient Sseer 掉落的獨特副手物品。該頭目可在萊蘇皇宮（任務）或萊蘇皇宮（探索區域）找到。","oldZh":"取得：Sseer 的願望是由挑釁的古代 Sseer 掉落的獨特焦點物品，這是一個可以在萊蘇皇宮（任務）或萊蘇皇宮（可探索區域）中找到的 Boss。","alias":false,"aliases":[]},
  {"dataset":"catalog","key":"records/skill:2:217/skill/acquisition/0/text","en":"The Afflicted Huan (Vizunah Square and Sunjiang District (explorable area))","zh":"The Afflicted Huan（薇茹廣場與孫江行政區（探索區域））","oldZh":"受折磨的胡安（薇茹廣場和孫江行政區（可探索區域））","alias":true,"aliases":["受折磨的胡安（薇茹廣場和孫江行政區（可探索區域））"]},
  {"dataset":"skills","key":"skills/skill:gww:1730/variants/skill-version:gww:1730/acquisition/0/text","en":"The Afflicted Huan (Vizunah Square and Sunjiang District (explorable area))","zh":"The Afflicted Huan（薇茹廣場與孫江行政區（探索區域））","oldZh":"受折磨的胡安（薇茹廣場和孫江行政區（可探索區域））","alias":true,"aliases":["受折磨的胡安（薇茹廣場和孫江行政區（可探索區域））"]},
  {"dataset":"catalog","key":"records/skill:2:273/skill/acquisition/0/text","en":"The Afflicted Soon Kim (Vizunah Square and Sunjiang District (explorable area))","zh":"The Afflicted Soon Kim（薇茹廣場與孫江行政區（探索區域））","oldZh":"受折磨的 Soon Kim（薇茹廣場和孫江行政區（可探索區域））","alias":true,"aliases":["受折磨的 Soon Kim（薇茹廣場和孫江行政區（可探索區域））"]},
  {"dataset":"skills","key":"skills/skill:gww:4422/variants/skill-version:gww:4422/acquisition/0/text","en":"The Afflicted Soon Kim (Vizunah Square and Sunjiang District (explorable area))","zh":"The Afflicted Soon Kim（薇茹廣場與孫江行政區（探索區域））","oldZh":"受折磨的 Soon Kim（薇茹廣場和孫江行政區（可探索區域））","alias":true,"aliases":["受折磨的 Soon Kim（薇茹廣場和孫江行政區（可探索區域））"]},
  {"dataset":"skills","key":"skills/skill:gww:4422/variants/skill-version:gww:136070/acquisition/0/text","en":"The Afflicted Soon Kim (Vizunah Square and Sunjiang District (explorable area))","zh":"The Afflicted Soon Kim（薇茹廣場與孫江行政區（探索區域））","oldZh":"受折磨的 Soon Kim（薇茹廣場和孫江行政區（可探索區域））","alias":true,"aliases":["受折磨的 Soon Kim（薇茹廣場和孫江行政區（可探索區域））"]},
  {"dataset":"catalog","key":"records/skill:2:290/skill/acquisition/1/text","en":"Defiant Ancient Sseer (Raisu Palace (explorable area))","zh":"Defiant Ancient Sseer（萊蘇皇宮（探索區域））","oldZh":"挑釁的古代 Sseer（萊蘇皇宮（可探索區域））","alias":true,"aliases":["挑釁的古代 Sseer（萊蘇皇宮（可探索區域））"]},
  {"dataset":"skills","key":"skills/skill:gww:4223/variants/skill-version:gww:4223/acquisition/1/text","en":"Defiant Ancient Sseer (Raisu Palace (explorable area))","zh":"Defiant Ancient Sseer（萊蘇皇宮（探索區域））","oldZh":"挑釁的古代 Sseer（萊蘇皇宮（可探索區域））","alias":true,"aliases":["挑釁的古代 Sseer（萊蘇皇宮（可探索區域））"]},
  {"dataset":"skills","key":"skills/skill:gww:4223/variants/skill-version:gww:321751/acquisition/1/text","en":"Defiant Ancient Sseer (Raisu Palace (explorable area))","zh":"Defiant Ancient Sseer（萊蘇皇宮（探索區域））","oldZh":"挑釁的古代 Sseer（萊蘇皇宮（可探索區域））","alias":true,"aliases":["挑釁的古代 Sseer（萊蘇皇宮（可探索區域））"]},
  {"dataset":"catalog","key":"records/skill:2:344/skill/acquisition/0/text","en":"Blade Ancient Syu-Shai (Raisu Palace (explorable area)) (requires a party member to be carrying a Proof of Triumph)","zh":"Blade Ancient Syu-Shai（萊蘇皇宮（探索區域））（需要一名隊員正攜帶凱旋憑證）","oldZh":"BladeAncientSyu-Shai（萊蘇皇宮（可探索區域））（請隊員攜帶凱旋憑證）","alias":true,"aliases":["BladeAncientSyu-Shai（萊蘇皇宮（可探索區域））（請隊員攜帶凱旋憑證）"]},
  {"dataset":"catalog","key":"records/skill:2:345/skill/acquisition/0/text","en":"Blade Ancient Syu-Shai (Raisu Palace (explorable area)) (requires a party member to be carrying a Proof of Triumph)","zh":"Blade Ancient Syu-Shai（萊蘇皇宮（探索區域））（需要一名隊員正攜帶凱旋憑證）","oldZh":"BladeAncientSyu-Shai（萊蘇皇宮（可探索區域））（請隊員攜帶凱旋憑證）","alias":true,"aliases":["BladeAncientSyu-Shai（萊蘇皇宮（可探索區域））（請隊員攜帶凱旋憑證）"]},
  {"dataset":"catalog","key":"records/skill:2:349/skill/acquisition/0/text","en":"Blade Ancient Syu-Shai (Raisu Palace (explorable area)) (requires a party member to be carrying a Proof of Triumph)","zh":"Blade Ancient Syu-Shai（萊蘇皇宮（探索區域））（需要一名隊員正攜帶凱旋憑證）","oldZh":"BladeAncientSyu-Shai（萊蘇皇宮（可探索區域））（請隊員攜帶凱旋憑證）","alias":true,"aliases":["BladeAncientSyu-Shai（萊蘇皇宮（可探索區域））（請隊員攜帶凱旋憑證）"]},
  {"dataset":"skills","key":"skills/skill:gww:313298/variants/skill-version:gww:313298/acquisition/0/text","en":"Blade Ancient Syu-Shai (Raisu Palace (explorable area)) (requires a party member to be carrying a Proof of Triumph)","zh":"Blade Ancient Syu-Shai（萊蘇皇宮（探索區域））（需要一名隊員正攜帶凱旋憑證）","oldZh":"BladeAncientSyu-Shai（萊蘇皇宮（可探索區域））（請隊員攜帶凱旋憑證）","alias":true,"aliases":["BladeAncientSyu-Shai（萊蘇皇宮（可探索區域））（請隊員攜帶凱旋憑證）"]},
  {"dataset":"skills","key":"skills/skill:gww:313303/variants/skill-version:gww:313303/acquisition/0/text","en":"Blade Ancient Syu-Shai (Raisu Palace (explorable area)) (requires a party member to be carrying a Proof of Triumph)","zh":"Blade Ancient Syu-Shai（萊蘇皇宮（探索區域））（需要一名隊員正攜帶凱旋憑證）","oldZh":"BladeAncientSyu-Shai（萊蘇皇宮（可探索區域））（請隊員攜帶凱旋憑證）","alias":true,"aliases":["BladeAncientSyu-Shai（萊蘇皇宮（可探索區域））（請隊員攜帶凱旋憑證）"]},
  {"dataset":"skills","key":"skills/skill:gww:313297/variants/skill-version:gww:313297/acquisition/0/text","en":"Blade Ancient Syu-Shai (Raisu Palace (explorable area)) (requires a party member to be carrying a Proof of Triumph)","zh":"Blade Ancient Syu-Shai（萊蘇皇宮（探索區域））（需要一名隊員正攜帶凱旋憑證）","oldZh":"BladeAncientSyu-Shai（萊蘇皇宮（可探索區域））（請隊員攜帶凱旋憑證）","alias":true,"aliases":["BladeAncientSyu-Shai（萊蘇皇宮（可探索區域））（請隊員攜帶凱旋憑證）"]},
  {"dataset":"quests","key":"quests/quest:gww:380/sections/notes-1/blocks/notes-1-4/text","en":"After completing the mission for the first time, the sectioned off area of Sunjiang District (explorable area) will be accessible, and in turn so will the six construct bosses.","zh":"首次完成此任務後，即可進入孫江行政區（探索區域）原先隔開的區域，並到達六個構造體頭目所在處。","oldZh":"第一次完成任務後，孫江行政區的隔離區域（可探索區域）將可以進入，六個建築 Boss 也將進入。","alias":false,"aliases":[]},
  {"dataset":"quests","key":"quests/quest:gww:277355/images/image:293769/caption","en":"Raisu Palace (explorable area) map","zh":"萊蘇皇宮（探索區域）地圖","oldZh":"萊蘇皇宮（可探索區域）地圖","alias":false,"aliases":[]},
  {"dataset":"quests","key":"quests/quest:gww:278224/images/image:11749/caption","en":"Sunjiang District (explorable area) map","zh":"孫江行政區（探索區域）地圖","oldZh":"孫江行政區（可探索區域）地圖","alias":false,"aliases":[]},
];
const field=(dataset:Dataset,key:string)=>fieldFixtures.find(value=>value.dataset===dataset&&value.key===key)!;
const text=(value:ProofField,locale:Locale)=>locale==='zh-TW'?value.zh:value.en;
const aliases=(value:unknown):string[]=>typeof value==='string'?[value]:Array.isArray(value)?value:[];
const paths=(dataset:Dataset)=>['/data/'+dataset+'.json','/data/i18n/en/'+dataset+'.json','/data/i18n/zh-TW/'+dataset+'.json'];
async function bundle(request:APIRequestContext,dataset:Dataset):Promise<Bundle>{
  const [raw,en,zh]=await Promise.all(paths(dataset).map(async path=>(await request.get(path)).json()));
  return {raw,en,zh};
}
function verifyFields(dataset:Dataset,data:Bundle){
  return fieldFixtures.filter(value=>value.dataset===dataset).map(value=>{
    expect(data.en.fields[value.key]).toBe(value.en);expect(data.zh.fields[value.key]).toBe(value.zh);
    expect(aliases(data.zh.legacyAliases?.[value.key])).toEqual(value.aliases);
    if(value.alias)expect(aliases(data.zh.legacyAliases?.[value.key])).toContain(value.oldZh);
    return {...value,actualEnglish:data.en.fields[value.key],actualChinese:data.zh.fields[value.key],actualAliases:aliases(data.zh.legacyAliases?.[value.key])};
  });
}
async function watchPersonal(context:BrowserContext,locale:Locale,writes:PersonalWrite[]){
  await context.exposeBinding('__proseRecordWrite',(_source,event:PersonalWrite)=>writes.push(event));
  await context.addInitScript(loc=>{
    localStorage.setItem('mappingout.locale',loc);
    const state=window as unknown as {__proseWrites:PersonalWrite[];__proseRecordWrite:(event:PersonalWrite)=>Promise<unknown>};state.__proseWrites=[];
    const report=(operation:string)=>{const event={operation,url:location.href};state.__proseWrites.push(event);void state.__proseRecordWrite(event).catch(()=>{});};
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
async function emptyPersonal(page:Page){
  await expect.poll(()=>page.evaluate(async()=>(await indexedDB.databases()).some(db=>db.name==='mappingout'&&db.version===3))).toBe(true);
  const snapshot=await page.evaluate(async()=>new Promise((resolve,reject)=>{
    const request=indexedDB.open('mappingout',3);request.onerror=()=>reject(request.error);
    request.onsuccess=()=>{const db=request.result,tx=db.transaction('personal','readonly'),store=tx.objectStore('personal'),keys=store.getAllKeys(),values=store.getAll();tx.oncomplete=()=>{db.close();resolve({version:db.version,keys:keys.result,values:values.result});};tx.onerror=()=>{db.close();reject(tx.error);};};
  }));
  expect(snapshot).toEqual({version:3,keys:[],values:[]});expect(await page.evaluate(()=>(window as unknown as {__proseWrites:PersonalWrite[]}).__proseWrites)).toEqual([]);
  return snapshot;
}
function watchHttp(context:BrowserContext,expectedPaths:string[],errors:string[]){
  const http:HttpBody[]=[],pending:Promise<void>[]=[];
  context.on('response',response=>{
    const path=new URL(response.url()).pathname;if(!expectedPaths.includes(path))return;
    pending.push((async()=>{expect(response.status()).toBe(200);const body=await response.body();expect(body.equals(readFileSync('public'+path))).toBe(true);expect(body.equals(readFileSync('dist'+path))).toBe(true);http.push({path,sha256:createHash('sha256').update(body).digest('hex'),bytes:body.length});})().catch(error=>{errors.push(String(error));}));
  });
  return {http,pending};
}
async function measure(page:Page,target:Locator,width:number,atlas=false){
  await page.setViewportSize({width,height:1000});
  if(atlas&&width<801)await page.locator('.mobile-nav button').last().click();
  await target.scrollIntoViewIfNeeded();await expect(target).toBeVisible();
  const geometry=await target.evaluate(element=>{
    let scroll=element.parentElement;
    while(scroll&&!(scroll.scrollHeight>scroll.clientHeight+1&&/(auto|scroll)/.test(getComputedStyle(scroll).overflowY)))scroll=scroll.parentElement;
    scroll??=document.scrollingElement as HTMLElement;
    scroll.scrollTop=0;
    const before=scroll.scrollTop,range=document.createRange();range.selectNodeContents(element);
    const initial=[...range.getClientRects()].at(-1)!;
    const raw=scroll.getBoundingClientRect(),bottom=Math.min(innerHeight,raw.bottom);
    scroll.scrollBy({top:Math.max(0,initial.bottom-bottom+12),behavior:'instant'});
    const end=[...range.getClientRects()].at(-1)!,container=scroll.getBoundingClientRect();
    return {width:innerWidth,documentWidth:document.documentElement.scrollWidth,scrollWidth:element.scrollWidth,clientWidth:element.clientWidth,scrollBefore:before,scrollAfter:scroll.scrollTop,
      container:{left:Math.max(0,container.left),right:Math.min(innerWidth,container.right),top:Math.max(0,container.top),bottom:Math.min(innerHeight,container.bottom)},end:{left:end.left,right:end.right,top:end.top,bottom:end.bottom}};
  });
  expect(geometry.documentWidth).toBeLessThanOrEqual(width+1);expect(geometry.scrollWidth).toBeLessThanOrEqual(geometry.clientWidth+1);
  expect(geometry.end.left).toBeGreaterThanOrEqual(geometry.container.left-1);expect(geometry.end.right).toBeLessThanOrEqual(geometry.container.right+1);
  expect(geometry.end.top).toBeGreaterThanOrEqual(geometry.container.top-1);expect(geometry.end.bottom).toBeLessThanOrEqual(geometry.container.bottom+1);
  return geometry;
}
async function originalEntry(page:Page,expected:unknown){
  const disclosure=page.locator('.detail-scroll .original-content');await disclosure.locator(':scope > summary').click();
  const original=JSON.parse(await disclosure.locator('pre').innerText());expect(original).toEqual(expected);await disclosure.locator(':scope > summary').click();return original;
}
const atlasFixtures=[
  {id:'zone:gww:10970',kind:'zone',image:'zone-10970'},
  {id:'zone:2:166',kind:'zone',image:'zone-10987'},
  {id:'boss:2:72bb15681b771321',kind:'boss',image:'boss-24016'},
  {id:'green:2:dc453c19458eeb1c',kind:'green',image:'weapon-11788'},
];
const skillFixtures=[
  {id:'skill:gww:1730',version:'skill-version:gww:1730',index:0,image:1730},
  {id:'skill:gww:4422',version:'skill-version:gww:4422',index:0,image:4422},
  {id:'skill:gww:4223',version:'skill-version:gww:4223',index:1,image:4223},
  {id:'skill:gww:313298',version:'skill-version:gww:313298',index:0,image:313298},
];
const questFixtures=[
  {id:'quest:gww:380',key:'quests/quest:gww:380/sections/notes-1/blocks/notes-1-4/text',kind:'note',image:'note-380'},
  {id:'quest:gww:277355',key:'quests/quest:gww:277355/images/image:293769/caption',kind:'caption',image:'caption-293769'},
  {id:'quest:gww:278224',key:'quests/quest:gww:278224/images/image:11749/caption',kind:'caption',image:'caption-11749'},
];

test.describe('reviewed explorable prose through the real content worker',()=>{
  test.use({serviceWorkers:'block'});
  for(const locale of ['zh-TW','en'] as const){
    test('explorable prose atlas preserves complete identities in '+locale,async({page,context,request},testInfo)=>{
      test.setTimeout(120000);const writes:PersonalWrite[]=[],errors:string[]=[],readings:unknown[]=[],originals:unknown[]=[];
      await watchPersonal(context,locale,writes);page.on('pageerror',error=>errors.push(error.message));
      const expectedPaths=paths('catalog'),{http,pending}=watchHttp(context,expectedPaths,errors),data=await bundle(request,'catalog');
      for(const sample of atlasFixtures){
        await page.setViewportSize({width:1440,height:1000});await page.goto('/?'+new URLSearchParams({kind:sample.kind,selected:sample.id}));
        await expect(page.locator('.detail-title-row h2')).toHaveText((locale==='zh-TW'?data.zh:data.en).fields['records/'+sample.id+'/name']);
        const value=field('catalog','records/'+sample.id+'/description'),description=page.locator('.detail-scroll .description');await expect(description).toHaveText(text(value,locale));
        let measured=description,measuredField=value;
        if(sample.kind==='green'){
          measuredField=field('catalog','records/'+sample.id+'/details/7');measured=page.locator('.detail-stat').filter({hasText:text(measuredField,locale)});
          await expect(measured).toHaveCount(1);await expect(measured).toHaveText(text(measuredField,locale));
          if(locale==='zh-TW'){expect(await description.textContent()).toContain('獨特法杖');expect(await description.textContent()).not.toContain('員工');expect(await description.textContent()).not.toContain('（任務）');}
        }
        const original=await originalEntry(page,data.raw.records.find((row:any)=>row.id===sample.id));originals.push({id:sample.id,original});
        for(const width of [1440,390,320]){
          const geometry=await measure(page,measured,width,true);await expect(description).toHaveText(text(value,locale));await expect(measured).toHaveText(text(measuredField,locale));
          readings.push({id:sample.id,key:measuredField.key,width,text:await measured.textContent(),description:await description.textContent(),geometry});
          if(width===320)await page.screenshot({path:testInfo.outputPath('prose-atlas-'+sample.image+'-'+locale+'-320.png'),animations:'disabled'});
        }
      }
      const fields=verifyFields('catalog',data),personal=await emptyPersonal(page);await Promise.all(pending);
      expect([...new Set(http.map(row=>row.path))].sort()).toEqual(expectedPaths.sort());expect(writes).toEqual([]);expect(errors).toEqual([]);
      const file=testInfo.outputPath('explorable-prose-atlas-evidence.json');writeFileSync(file,JSON.stringify({selectionSha256,locale,fields,readings,originals,http,personal,personalWrites:writes,errors},null,2)+'\n');await testInfo.attach('explorable-prose-atlas-evidence',{path:file,contentType:'application/json'});
    });
    test('explorable prose acquisition preserves carrier conditions and old source queries in '+locale,async({page,context,request},testInfo)=>{
      test.setTimeout(120000);const writes:PersonalWrite[]=[],errors:string[]=[],readings:unknown[]=[],queries:unknown[]=[],originals:unknown[]=[];
      await watchPersonal(context,locale,writes);page.on('pageerror',error=>errors.push(error.message));
      const expectedPaths=[...paths('catalog'),...paths('skills')],{http,pending}=watchHttp(context,expectedPaths,errors),data=await bundle(request,'skills');
      for(const sample of skillFixtures){
        const key='skills/'+sample.id+'/variants/'+sample.version+'/acquisition/'+sample.index+'/text',value=field('skills',key),expected=text(value,locale);
        await page.setViewportSize({width:1440,height:1000});await page.goto('/?'+new URLSearchParams({view:'skills',skill:sample.id,sVersion:sample.version,sq:'id:"'+sample.version+'"'}));
        const source=page.locator('.skill-acquisition > div > p').filter({hasText:expected});await expect(source).toHaveCount(1);await expect(source).toHaveText(expected);
        const rawSkill=data.raw.skills.find((row:any)=>row.id===sample.id),rawVariant=rawSkill.variants.find((row:any)=>row.id===sample.version);expect(rawVariant.acquisition[sample.index].text).toBe(value.en);
        if(locale==='zh-TW'){
          await page.getByRole('button',{name:'閱讀英文技能原文',exact:true}).click();
          const original=page.locator('.skill-acquisition > div > p').filter({hasText:value.en});await expect(original).toHaveCount(1);await expect(original).toHaveText(value.en);
          originals.push({version:sample.version,key,english:await original.textContent()});await page.getByRole('button',{name:'閱讀中文技能說明',exact:true}).click();await expect(source).toHaveText(expected);
        }else originals.push({version:sample.version,key,english:await source.textContent()});
        if(sample.image===313298){expect(value.zh).toContain('需要一名隊員正攜帶凱旋憑證');expect(value.en).toContain('requires a party member to be carrying a Proof of Triumph');}
        const search=page.getByRole('textbox',{name:locale==='zh-TW'?'搜尋技能':'Search skills'});
        for(const queryText of [value.zh,value.oldZh,value.en]){
          await search.fill('id:"explorable-prose-no-match"');await expect(page.locator('.skill-article')).toHaveCount(0);
          const query='id:"'+sample.version+'" source:"'+queryText+'"';await search.fill(query);await expect(page.locator('.skill-article')).toHaveCount(1);await expect(page.locator('.skill-query-error')).toHaveCount(0);await expect(source).toHaveText(expected);
          queries.push({version:sample.version,query,source:queryText,found:true,actualQuery:new URL(page.url()).searchParams.get('sq')});
        }
        const other=skillFixtures[sample.image===1730||sample.image===4422?2:0],otherField=field('skills','skills/'+other.id+'/variants/'+other.version+'/acquisition/'+other.index+'/text'),negative='id:"'+sample.version+'" source:"'+otherField.zh+'"';
        await search.fill(negative);await expect(page.locator('.skill-article')).toHaveCount(0);queries.push({version:sample.version,query:negative,source:otherField.zh,found:false});
        await search.fill('id:"'+sample.version+'"');await expect(source).toHaveText(expected);
        for(const width of [1440,390,320]){
          const geometry=await measure(page,source,width);await expect(source).toHaveText(expected);readings.push({version:sample.version,key,width,text:await source.textContent(),geometry});
          if(width===320)await page.screenshot({path:testInfo.outputPath('prose-skill-'+sample.image+'-'+locale+'-320.png'),animations:'disabled'});
        }
      }
      const fields=verifyFields('skills',data),personal=await emptyPersonal(page);await Promise.all(pending);
      expect([...new Set(http.map(row=>row.path))].sort()).toEqual(expectedPaths.sort());expect(writes).toEqual([]);expect(errors).toEqual([]);
      const file=testInfo.outputPath('explorable-prose-skills-evidence.json');writeFileSync(file,JSON.stringify({selectionSha256,locale,fields,readings,queries,originals,http,personal,personalWrites:writes,errors},null,2)+'\n');await testInfo.attach('explorable-prose-skills-evidence',{path:file,contentType:'application/json'});
    });
    test('explorable prose quests preserve first completion and localized map captions in '+locale,async({page,context,request},testInfo)=>{
      test.setTimeout(120000);const writes:PersonalWrite[]=[],errors:string[]=[],readings:unknown[]=[],originals:unknown[]=[],images:unknown[]=[];
      await watchPersonal(context,locale,writes);page.on('pageerror',error=>errors.push(error.message));
      const data=await bundle(request,'quests'),imagePaths=['/assets/quests/293769-80a174d52fea.webp','/assets/quests/11749-154e8b13cc1b.webp'],expectedPaths=[...paths('quests'),...imagePaths],{http,pending}=watchHttp(context,expectedPaths,errors);
      for(const sample of questFixtures){
        await page.setViewportSize({width:1440,height:1000});await page.goto('/?'+new URLSearchParams({view:'quests',quest:sample.id}));
        await expect(page.locator('#quest-title')).toBeVisible();const value=field('quests',sample.key),expected=text(value,locale),rawQuest=data.raw.quests.find((row:any)=>row.id===sample.id);
        const target=sample.kind==='note'?page.locator('.quest-block').filter({hasText:expected}):page.locator('.quest-images figcaption').filter({hasText:expected});
        await expect(target).toHaveCount(1);await expect(target).toHaveText(expected);
        if(sample.kind==='note'){
          const raw=rawQuest.sections.find((row:any)=>row.id==='notes-1').blocks.find((row:any)=>row.id==='notes-1-4');expect(raw.text).toBe(value.en);
          if(locale==='zh-TW'){expect(expected).toContain('首次完成此任務後');expect(expected).toContain('並到達六個構造體頭目所在處');await page.getByRole('button',{name:'閱讀英文原文',exact:true}).click();const original=page.locator('.quest-block').filter({hasText:value.en});await expect(original).toHaveText(value.en);originals.push({key:sample.key,english:await original.textContent()});await page.getByRole('button',{name:'閱讀中文攻略',exact:true}).click();}
          else originals.push({key:sample.key,english:await target.textContent()});
        }else{
          const rawImage=rawQuest.images[0];expect(rawImage.caption).toBe(value.en);const figure=target.locator('..'),image=figure.locator('button img');await expect(image).toHaveAttribute('alt',expected);
          await target.scrollIntoViewIfNeeded();await expect.poll(()=>image.evaluate(element=>(element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);expect(new URL(await image.getAttribute('src')||'',page.url()).pathname).toBe('/'+rawImage.file);
          if(locale==='zh-TW'){await page.getByRole('button',{name:'閱讀英文原文',exact:true}).click();await expect(target).toHaveText(expected);await expect(image).toHaveAttribute('alt',expected);await page.getByRole('button',{name:'閱讀中文攻略',exact:true}).click();}
          images.push({quest:sample.id,key:sample.key,raw:rawImage,caption:await target.textContent(),alt:await image.getAttribute('alt'),originalToggleChecked:locale==='zh-TW',originalToggleKeepsLocalizedCaption:locale==='zh-TW'?true:undefined});
        }
        for(const width of [1440,390,320]){
          const geometry=await measure(page,target,width);await expect(target).toHaveText(expected);readings.push({quest:sample.id,key:sample.key,width,text:await target.textContent(),geometry});
          if(width===320)await page.screenshot({path:testInfo.outputPath('prose-quest-'+sample.image+'-'+locale+'-320.png'),animations:'disabled'});
        }
        if(sample.kind==='caption'){
          await target.locator('..').locator('button').click();const dialog=page.getByRole('dialog',{name:locale==='zh-TW'?'路線圖預覽':'Route map preview'});await expect(dialog).toBeVisible();await expect(dialog.locator('img')).toHaveAttribute('alt',expected);await page.keyboard.press('Escape');await expect(dialog).not.toBeVisible();
        }
      }
      const fields=verifyFields('quests',data),personal=await emptyPersonal(page);await Promise.all(pending);
      expect([...new Set(http.map(row=>row.path))].sort()).toEqual(expectedPaths.sort());expect(writes).toEqual([]);expect(errors).toEqual([]);
      const file=testInfo.outputPath('explorable-prose-quests-evidence.json');writeFileSync(file,JSON.stringify({selectionSha256,locale,fields,readings,originals,images,http,personal,personalWrites:writes,errors},null,2)+'\n');await testInfo.attach('explorable-prose-quests-evidence',{path:file,contentType:'application/json'});
    });
  }
});
