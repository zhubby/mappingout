/**
 * [INPUT]: 真實技能 HTTP 與 worker；手寫繁英全文、註記及數值期望。
 * [OUTPUT]: 100 字段讀回、135 精確文字版面與 243 數值控制。
 * [POS]: 第60輪完整回歸；第61輪同步Shadow既有模板控制。簡述只證明搜尋。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import {expect,test,type BrowserContext,type Locator,type Page} from '@playwright/test';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
type Locale='zh-TW'|'en';
type ScenarioName='regeneration'|'allies'|'blind-armor'|'ward-movement';
type ReadingMode='localized'|'original';
type Scope='single'|'per-second'|'per-trigger';
interface TextCase {id:number;group:ScenarioName;en:string;zh:string;keys:{dataset:'catalog'|'skills';key:string}[]}
interface EffectCase {id:string;index:number;scope:Scope;metric:string;unit:string;value:number}
interface SkillCase {pageid:number;skillId:string;variantId:string;templateEntry:number|null;rendered:Record<Locale,string>;slots:string[];conciseEntry?:number;notesCount:number;notes:{index:number;entryId:number}[];conditions:{index:number;effectId:string;entryId:number}[];effects:EffectCase[]}
interface PersonalWrite {operation:string;url:string}
interface HttpBody {sequence:number;navigation:number;path:string;status:number;sha256:string;bytes:number}
interface CapturedPack {fields:Record<string,string>;sha256:string;path:string;navigation:number}
const texts:TextCase[]=[
 {"id":1,"en":"Enchantment Spell. For 5…17…20 seconds, you have +1…3…4 Health regeneration for each enchantment (maximum of 8) on you.","zh":"加持魔法。持續 5…17…20 秒，你身上每有一個加持，便獲得 +1…3…4 體力再生，最多計算 8 個加持。","group":"regeneration","keys":[{"dataset":"skills","key":"skills/skill:gww:1385/variants/skill-version:gww:1385/description"}]},
 {"id":2,"en":"Enchantment Spell. For 5…17…20 seconds, you have +1…3…4 Health regeneration for each enchantment (maximum of 3) on you.","zh":"加持魔法。持續 5…17…20 秒，你身上每有一個加持，便獲得 +1…3…4 體力再生，最多計算 3 個加持。","group":"regeneration","keys":[{"dataset":"skills","key":"skills/skill:gww:1385/variants/skill-version:gww:142229/description"}]},
 {"id":3,"en":"Weapon Spell. For 3…10…12 seconds, target ally has a Resilient Weapon. While suffering from a hex or condition, that ally gains +1…5…6 Health regeneration and +24 armor.","zh":"武裝魔法。持續 3…10…12 秒，目標盟友獲得 Resilient Weapon。該盟友受到降咒或病症影響時，獲得 +1…5…6 體力再生與 +24 護甲。","group":"regeneration","keys":[{"dataset":"skills","key":"skills/skill:gww:5877/variants/skill-version:gww:5877/description"}]},
 {"id":4,"en":"Elite Hex Spell. For 1…13…16 seconds, target foe suffers -1…3…4 Health degeneration and takes 5…17…20 damage while moving.","zh":"精英降咒魔法。持續 1…13…16 秒，目標敵人受到 -1…3…4 體力衰減，並在移動時受到 5…17…20 點傷害。","group":"regeneration","keys":[{"dataset":"catalog","key":"records/skill:2:236/description"},{"dataset":"catalog","key":"records/skill:2:236/skill/description"},{"dataset":"skills","key":"skills/skill:gww:4312/variants/skill-version:gww:4312/description"}]},
 {"id":5,"en":"Weapon Spell. For 3…7…8 seconds, target ally has a Weapon of Warding that grants target ally +2…4…4 Health regeneration and a 50% chance to block.","zh":"武裝魔法。持續 3…7…8 秒，Weapon of Warding 賦予目標盟友 +2…4…4 體力再生與 50% 格擋機率。","group":"regeneration","keys":[{"dataset":"skills","key":"skills/skill:gww:2980/variants/skill-version:gww:2980/description"}]},
 {"id":6,"en":"Weapon Spell. For 3…7…8 seconds, target ally has a Weapon of Warding that grants target ally +2…4…4 Health regeneration and a 50% chance to block. Weapon of Warding ends if that ally attacks.","zh":"武裝魔法。持續 3…7…8 秒，Weapon of Warding 賦予目標盟友 +2…4…4 體力再生與 50% 格擋機率。若該盟友攻擊，Weapon of Warding 便會結束。","group":"regeneration","keys":[{"dataset":"skills","key":"skills/skill:gww:2980/variants/skill-version:gww:154809/description"}]},
 {"id":7,"en":"Shout. You have +3…6…7 Health regeneration and attack 25% faster (10 seconds for each dead ally).","zh":"戰嚎。獲得 +3…6…7 體力再生，且攻擊加快 25%（每名死亡盟友計算 10 秒持續時間）。","group":"regeneration","keys":[{"dataset":"skills","key":"skills/skill:gww:14892/variants/skill-version:gww:14892/conciseDescription"}]},
 {"id":8,"en":"Shout. (15 seconds.) Party members in earshot gain +1…4…5 Health regeneration. Only affects party members below 75% Health.","zh":"戰嚎。持續 15 秒。音量所及範圍內的隊伍成員獲得 +1…4…5 體力再生。只影響體力低於 75% 的隊伍成員。","group":"regeneration","keys":[{"dataset":"skills","key":"skills/skill:gww:14923/variants/skill-version:gww:14923/conciseDescription"}]},
 {"id":9,"en":"Shout. (10 seconds.) Party members in earshot gain +1…4…5 Health regeneration. Only affects party members below 75% Health.","zh":"戰嚎。持續 10 秒。音量所及範圍內的隊伍成員獲得 +1…4…5 體力再生。只影響體力低於 75% 的隊伍成員。","group":"regeneration","keys":[{"dataset":"skills","key":"skills/skill:gww:14923/variants/skill-version:gww:136089/conciseDescription"}]},
 {"id":10,"en":"Enchantment Spell. (4…9…10 seconds.) You have +7 Health regeneration and +80 armor. Ends if you hit with an attack or use a skill.","zh":"加持魔法。持續 4…9…10 秒，獲得 +7 體力再生與 +80 護甲。若你的攻擊命中，或你使用技能，此加持結束。","group":"regeneration","keys":[{"dataset":"skills","key":"skills/skill:gww:12404/variants/skill-version:gww:12404/conciseDescription"}]},
 {"id":11,"en":"Elite Hex Spell. (6…25…30 seconds.) Target and nearby foes have -1…3…4 Health degeneration and receive 25% less benefit from healing.","zh":"精英降咒魔法。持續 6…25…30 秒。目標與附近敵人受到 -1…3…4 體力衰減，獲得的治療效果降低 25%。","group":"allies","keys":[{"dataset":"catalog","key":"records/skill:0:17/skill/conciseDescription"},{"dataset":"skills","key":"skills/skill:gww:4054/variants/skill-version:gww:4054/conciseDescription"}]},
 {"id":12,"en":"Enchantment Spell. (5…17…20 seconds.) You have +1…3…4 Health regeneration for each enchantment (maximum of 8) on you.","zh":"加持魔法。持續 5…17…20 秒。你身上每有一個加持，便獲得 +1…3…4 體力再生，最多計算 8 個加持。","group":"allies","keys":[{"dataset":"skills","key":"skills/skill:gww:1385/variants/skill-version:gww:1385/conciseDescription"}]},
 {"id":13,"en":"Enchantment Spell. (5…17…20 seconds.) You have +1…3…4 Health regeneration for each enchantment (maximum of 3) on you.","zh":"加持魔法。持續 5…17…20 秒。你身上每有一個加持，便獲得 +1…3…4 體力再生，最多計算 3 個加持。","group":"allies","keys":[{"dataset":"skills","key":"skills/skill:gww:1385/variants/skill-version:gww:142229/conciseDescription"}]},
 {"id":14,"en":"Elite Enchantment Spell. (8…18…20 seconds.) You have +20 armor and enemy spells cannot target you. You cannot attack and have -2 energy degeneration.","zh":"精英加持魔法。持續 8…18…20 秒。你獲得 +20 護甲，敵方咒文魔法無法以你為目標。你無法攻擊，並受到 -2 能量衰減。","group":"allies","keys":[{"dataset":"catalog","key":"records/skill:0:27/skill/conciseDescription"},{"dataset":"skills","key":"skills/skill:gww:4061/variants/skill-version:gww:4061/conciseDescription"}]},
 {"id":15,"en":"Weapon Spell. (3…10…12 seconds.) +1…5…6 Health regeneration and +24 armor. No effect unless target ally is hexed or has a condition.","zh":"武裝魔法。持續 3…10…12 秒。提供 +1…5…6 體力再生與 +24 護甲。只有目標盟友受到降咒或病症影響時才有效。","group":"allies","keys":[{"dataset":"skills","key":"skills/skill:gww:5877/variants/skill-version:gww:5877/conciseDescription"}]},
 {"id":16,"en":"Enchantment Spell. (10 seconds.) You gain +7…10 Health regeneration and +40 armor. You are Blind (5 seconds).","zh":"加持魔法。持續 10 秒，獲得 +7…10 體力再生與 +40 護甲。你受到盲目影響，持續 5 秒。","group":"allies","keys":[{"dataset":"catalog","key":"records/skill:2:359/skill/conciseDescription"},{"dataset":"catalog","key":"records/skill:2:360/skill/conciseDescription"},{"dataset":"skills","key":"skills/skill:gww:41154/variants/skill-version:gww:41154/conciseDescription"}]},
 {"id":17,"en":"Enchantment Spell. (30…54…60 seconds.) You have +3…7…8 health regeneration and a 75% chance to block. No effect unless your Health is below 50%.","zh":"加持魔法。持續 30…54…60 秒。獲得 +3…7…8 體力再生與 75% 格擋機率。只有你的體力低於 50% 時才有效。","group":"allies","keys":[{"dataset":"skills","key":"skills/skill:gww:16279/variants/skill-version:gww:16279/conciseDescription"}]},
 {"id":18,"en":"Enchantment Spell. +1 Health regeneration and +1 Energy regeneration. Cannot self-target. You lose 1 Energy each time target ally casts a spell.","zh":"加持魔法。提供 +1 體力再生與 +1 能量再生。無法以自己為目標。目標盟友每次施放咒文魔法時，你失去 1 點能量。","group":"allies","keys":[{"dataset":"skills","key":"skills/skill:gww:2783/variants/skill-version:gww:2783/conciseDescription"}]},
 {"id":19,"en":"Elite Form. You lose all effects and take on the aspect of the wolf (60 seconds). All your attributes are set to 0 and wolf attacks replace your skills, and you have 80 armor, 660…700 Health and 2…4 Health regeneration.","zh":"精英形態。失去所有效果並取得狼的特性，持續 60 秒。你的所有屬性設為 0，狼的攻擊會取代你的技能；你擁有 80 護甲、660…700 點體力與 2…4 體力再生。","group":"allies","keys":[{"dataset":"catalog","key":"records/skill:4:296/skill/conciseDescription"},{"dataset":"skills","key":"skills/skill:gww:58326/variants/skill-version:gww:58326/conciseDescription"}]},
 {"id":20,"en":"Enchantment Spell. (20 seconds) +24 armor and +1…3…4 Health regeneration. Renewal: Whenever an enchantment on you ends.","zh":"加持魔法。持續 20 秒。獲得 +24 護甲與 +1…3…4 體力再生。續期：你身上的加持每次結束時，此加持便重新施加。","group":"allies","keys":[{"dataset":"skills","key":"skills/skill:gww:14396/variants/skill-version:gww:14396/conciseDescription"}]},
 {"id":21,"en":"Enchantment Spell. For [[MO:growth:0:var1]] seconds, you have [[MO:growth:0:var2]] Health regeneration for each enchantment (maximum of 8) on you.","zh":"加持魔法。持續 [[MO:growth:0:var1]] 秒，你身上每有一個加持，便獲得 [[MO:growth:0:var2]] 體力再生，最多計算 8 個加持。","group":"blind-armor","keys":[{"dataset":"skills","key":"skills/skill:gww:1385/variants/skill-version:gww:1385/descriptionTemplate"}]},
 {"id":22,"en":"Enchantment Spell. For [[MO:growth:0:var1]] seconds, you have [[MO:growth:0:var2]] Health regeneration for each enchantment (maximum of 3) on you.","zh":"加持魔法。持續 [[MO:growth:0:var1]] 秒，你身上每有一個加持，便獲得 [[MO:growth:0:var2]] 體力再生，最多計算 3 個加持。","group":"blind-armor","keys":[{"dataset":"skills","key":"skills/skill:gww:1385/variants/skill-version:gww:142229/descriptionTemplate"}]},
 {"id":23,"en":"Weapon Spell. For [[MO:growth:0:var1]] seconds, target ally has a Resilient Weapon. While suffering from a hex or condition, that ally gains [[MO:growth:0:var2]] Health regeneration and +24 armor.","zh":"武裝魔法。持續 [[MO:growth:0:var1]] 秒，目標盟友獲得 Resilient Weapon。該盟友受到降咒或病症影響時，獲得 [[MO:growth:0:var2]] 體力再生與 +24 護甲。","group":"blind-armor","keys":[{"dataset":"skills","key":"skills/skill:gww:5877/variants/skill-version:gww:5877/descriptionTemplate"}]},
 {"id":24,"en":"Weapon Spell. For [[MO:growth:0:var1]] seconds, target ally has a Weapon of Warding that grants target ally [[MO:growth:0:var2]] Health regeneration and a 50% chance to block.","zh":"武裝魔法。持續 [[MO:growth:0:var1]] 秒，Weapon of Warding 賦予目標盟友 [[MO:growth:0:var2]] 體力再生與 50% 格擋機率。","group":"blind-armor","keys":[{"dataset":"skills","key":"skills/skill:gww:2980/variants/skill-version:gww:2980/descriptionTemplate"}]},
 {"id":25,"en":"Weapon Spell. For [[MO:growth:0:var1]] seconds, target ally has a Weapon of Warding that grants target ally [[MO:growth:0:var2]] Health regeneration and a 50% chance to block. Weapon of Warding ends if that ally attacks.","zh":"武裝魔法。持續 [[MO:growth:0:var1]] 秒，Weapon of Warding 賦予目標盟友 [[MO:growth:0:var2]] 體力再生與 50% 格擋機率。若該盟友攻擊，Weapon of Warding 便會結束。","group":"blind-armor","keys":[{"dataset":"skills","key":"skills/skill:gww:2980/variants/skill-version:gww:154809/descriptionTemplate"}]},
 {"id":26,"en":"While suffering from a hex or condition, that ally gains +1…5…6 Health regeneration and +24 armor","zh":"該盟友受到降咒或病症影響時，獲得 +1…5…6 體力再生與 +24 護甲","group":"blind-armor","keys":[{"dataset":"skills","key":"skills/skill:gww:5877/variants/skill-version:gww:5877/effects/growth:0:var2/condition"}]},
 {"id":27,"en":"You are Blinded for 5 seconds","zh":"你受到盲目影響，持續 5 秒","group":"blind-armor","keys":[{"dataset":"skills","key":"skills/skill:gww:41154/variants/skill-version:gww:41154/effects/fixed:1/condition"}]},
 {"id":28,"en":"For 30…54…60 seconds, if you are below 50% Health, you have +3…7…8 health regeneration and a 75% chance to block attacks","zh":"持續 30…54…60 秒，若你的體力低於 50%，便獲得 +3…7…8 體力再生，並有 75% 機率格擋攻擊","group":"blind-armor","keys":[{"dataset":"skills","key":"skills/skill:gww:16279/variants/skill-version:gww:16279/effects/growth:0:var1/condition"},{"dataset":"skills","key":"skills/skill:gww:16279/variants/skill-version:gww:16279/effects/growth:0:var2/condition"}]},
 {"id":29,"en":"*The health regeneration is given only to those allies in earshot who are below 75% health at the moment this skill is used. It will continue on all affected allies until the shout expires, even when their health goes above 75%.\n*Heroes use this skill when a party member is below 75% health.\nHeroes consider party members outside of the actual range (roughly twice of earshot).\n\nThis skill will affect summoned creatures, like spirits or minions, if used by a summoned ally, such as the Imperial Guard Captain.","zh":"*體力再生只授予使用此技能當下位於音量所及範圍內，且體力低於 75% 的盟友。效果會持續到戰嚎結束，即使受影響盟友的體力已高於 75%。\n*當隊伍成員的體力低於 75% 時，英雄會使用此技能。\n英雄判定是否施放時，也會將實際範圍外的隊伍成員納入考慮，判定範圍約為音量所及範圍的兩倍。\n\n由召喚出的盟友（例如 Imperial Guard Captain）使用時，此技能也會影響靈或不死僕從等召喚生物。","group":"blind-armor","keys":[{"dataset":"skills","key":"skills/skill:gww:14923/variants/skill-version:gww:14923/notes/0"}]},
 {"id":30,"en":"bug: Heroes consider party members outside of the actual range (roughly twice of earshot).","zh":"錯誤：英雄判定是否施放時，也會將實際範圍外的隊伍成員納入考慮，判定範圍約為音量所及範圍的兩倍。","group":"blind-armor","keys":[{"dataset":"skills","key":"skills/skill:gww:14923/variants/skill-version:gww:14923/notes/1"}]},
 {"id":31,"en":"*This is a core skill, but Guild Wars Eye of the North is required to obtain the skill.\n*Party members only need to be nearby the Ranger or the pet for the initial application of the skill; once it is acquired, they may leave nearby range without losing its effect.\n*The player does not need an active pet to use this skill.\nThe description omits to mention that all pets in the party are affected as well. \nThe concise description omits that the additional damage only applies to attacks. \nThe actual range is in the area.","zh":"*這是核心技能，但需要 Guild Wars Eye of the North 才能取得。\n*隊伍成員只須在首次施加技能時位於遊俠或寵物附近；取得效果後，即可離開附近範圍而不失去效果。\n*使用此技能時，無須有寵物在場。\n完整說明未提及隊伍中的所有寵物也會受影響。\n簡述未提及額外傷害只適用於攻擊。\n實際作用範圍為「區域內（in the area）」。","group":"ward-movement","keys":[{"dataset":"skills","key":"skills/skill:gww:313334/variants/skill-version:gww:313334/notes/0"}]},
 {"id":32,"en":"bug: The actual range is in the area.","zh":"錯誤：實際作用範圍為「區域內（in the area）」。","group":"ward-movement","keys":[{"dataset":"skills","key":"skills/skill:gww:313334/variants/skill-version:gww:313334/notes/3"}]},
 {"id":33,"en":"Similar to Deadly Paradox, Migraine does not affect attack skill activation times.\nMonsters won't cast Migraine on you when at least five of your skills are recharging.","zh":"與 Deadly Paradox 相同，Migraine 不影響攻擊技能的啟用時間。\n當你至少有五個技能正在冷卻時，怪物不會對你施放 Migraine。","group":"ward-movement","keys":[{"dataset":"skills","key":"skills/skill:gww:1610/variants/skill-version:gww:1610/notes/0"}]},
 {"id":34,"en":"bug: Similar to Deadly Paradox, Migraine does not affect attack skill activation times.","zh":"錯誤：與 Deadly Paradox 相同，Migraine 不影響攻擊技能的啟用時間。","group":"ward-movement","keys":[{"dataset":"skills","key":"skills/skill:gww:1610/variants/skill-version:gww:1610/notes/1"}]},
 {"id":35,"en":"* The maximum number of enchantments is capped at 8 (including Mystic Regeneration), not the maximum number (“pips”) of health regeneration caused by this spell.","zh":"* 計算的加持數量上限為 8（包括 Mystic Regeneration），並非此法術造成的體力再生格數上限。","group":"ward-movement","keys":[{"dataset":"skills","key":"skills/skill:gww:1385/variants/skill-version:gww:1385/notes/0"}]},
 {"id":36,"en":"* This enchantment is still removable by non-targeted and non-spell enchantment removal, such as Signet of Disenchantment and Winds of Disenchantment.\n* Maintainable using Glyph of Swiftness or Arcane Echo and a 20% Of Enchanting weapon mod at 15 or higher Earth Magic.\nThe armor bonus from this skill only applies to physical damage.","zh":"* 此加持仍可被不指定目標的加持移除效果，或非咒文魔法的加持移除效果移除，例如 Signet of Disenchantment 與 Winds of Disenchantment。\n* 使用 Glyph of Swiftness 或 Arcane Echo，搭配 20% Of Enchanting 武器升級組件，且地系魔法達 15 級以上時，即可持續維持此加持。\n此技能的護甲加成只適用於物理傷害。","group":"ward-movement","keys":[{"dataset":"skills","key":"skills/skill:gww:4061/variants/skill-version:gww:4061/notes/0"}]},
 {"id":37,"en":"* After reaching the first allegiance rank, Kurzick/Luxon Supporter, level 20 characters may learn this skill from a Kurzick Bureaucrat or Luxon Scavenger for 3,000 faction.\n* The skill icon for the Kurzick version is on top, and the icon for the Luxon version is on the bottom.\n*Combines well with Asuran Scan on martial classes.","zh":"* 達到第一個效忠階級 Kurzick/Luxon Supporter 後，20 級角色可向庫茲柯理事或 Luxon Scavenger 花費 3,000 陣營值學習此技能。\n* Kurzick 版本的技能圖示在上方，Luxon 版本在下方。\n*使用武器攻擊的職業適合搭配 Asuran Scan 使用此技能。","group":"ward-movement","keys":[{"dataset":"skills","key":"skills/skill:gww:41154/variants/skill-version:gww:41154/notes/0"}]},
 {"id":38,"en":"This skill does not actually become disabled, as it can be instantly recharged by Glyph of Renewal, and the recharge reduced by Glyph of Swiftness.\n* The ward actually grants +12…22…24 armor against non-elemental damage and +24…43…48 against elemental damage. This distinction is important for the armor cap and armor calculation.\n* The AI cannot detect a ward's presence. While remaining inside would be favourable, even flagged NPCs characters will run out of its protection whenever hit.","zh":"此技能實際上不會進入停用狀態：Glyph of Renewal 能使其立即完成冷卻，Glyph of Swiftness 能縮短其冷卻時間。\n* 此結界實際上提供對非元素傷害的 +12…22…24 護甲，以及對元素傷害的 +24…43…48 護甲。這項區分會影響護甲上限與護甲計算。\n* AI 無法偵測結界的存在。留在結界內雖然較有利，即使已用旗幟指定位置的 NPC 角色，被擊中時仍會跑出結界保護範圍。","group":"ward-movement","keys":[{"dataset":"skills","key":"skills/skill:gww:4234/variants/skill-version:gww:4234/notes/0"}]},
 {"id":39,"en":"bug: This skill does not actually become disabled, as it can be instantly recharged by Glyph of Renewal, and the recharge reduced by Glyph of Swiftness.","zh":"錯誤：此技能實際上不會進入停用狀態，因為 Glyph of Renewal 能使其立即完成冷卻，Glyph of Swiftness 能縮短其冷卻時間。","group":"ward-movement","keys":[{"dataset":"skills","key":"skills/skill:gww:4234/variants/skill-version:gww:4234/notes/1"},{"dataset":"skills","key":"skills/skill:gww:4234/variants/skill-version:gww:293522/notes/1"}]},
 {"id":40,"en":"* Both descriptions neglect to mention that the damage done while moving occurs each second.","zh":"* 完整說明與簡述都未提及：移動時的傷害每秒發生。","group":"ward-movement","keys":[{"dataset":"skills","key":"skills/skill:gww:4312/variants/skill-version:gww:4312/notes/0"},{"dataset":"skills","key":"skills/skill:gww:51867/variants/skill-version:gww:51867/notes/0"}]}
];
const scenarios:{name:ScenarioName;skills:SkillCase[]}[]=[
 {"name":"regeneration","skills":[{"pageid":1385,"skillId":"skill:gww:1385","variantId":"skill-version:gww:1385","templateEntry":21,"rendered":{"en":"Enchantment Spell. For 17 seconds, you have +3 Health regeneration for each enchantment (maximum of 8) on you.","zh-TW":"加持魔法。持續 17 秒，你身上每有一個加持，便獲得 +3 體力再生，最多計算 8 個加持。"},"slots":["17","+3"],"conciseEntry":12,"notesCount":1,"notes":[{"index":0,"entryId":35}],"conditions":[],"effects":[{"id":"growth:0:var1","index":0,"scope":"single","metric":"duration","unit":"seconds","value":17},{"id":"growth:0:var2","index":1,"scope":"per-second","metric":"regeneration","unit":"pips","value":3},{"id":"fixed:2","index":2,"scope":"single","metric":"other","unit":"points","value":8}]},{"pageid":142229,"skillId":"skill:gww:1385","variantId":"skill-version:gww:142229","templateEntry":22,"rendered":{"en":"Enchantment Spell. For 17 seconds, you have +3 Health regeneration for each enchantment (maximum of 3) on you.","zh-TW":"加持魔法。持續 17 秒，你身上每有一個加持，便獲得 +3 體力再生，最多計算 3 個加持。"},"slots":["17","+3"],"conciseEntry":13,"notesCount":0,"notes":[],"conditions":[],"effects":[{"id":"growth:0:var1","index":0,"scope":"single","metric":"duration","unit":"seconds","value":17},{"id":"growth:0:var2","index":1,"scope":"per-second","metric":"regeneration","unit":"pips","value":3},{"id":"fixed:2","index":2,"scope":"single","metric":"other","unit":"points","value":3}]}]},
 {"name":"allies","skills":[{"pageid":154809,"skillId":"skill:gww:2980","variantId":"skill-version:gww:154809","templateEntry":25,"rendered":{"en":"Weapon Spell. For 7 seconds, target ally has a Weapon of Warding that grants target ally +4 Health regeneration and a 50% chance to block. Weapon of Warding ends if that ally attacks.","zh-TW":"武裝魔法。持續 7 秒，Weapon of Warding 賦予目標盟友 +4 體力再生與 50% 格擋機率。若該盟友攻擊，Weapon of Warding 便會結束。"},"slots":["7","+4"],"notesCount":0,"notes":[],"conditions":[],"effects":[{"id":"growth:0:var1","index":0,"scope":"single","metric":"duration","unit":"seconds","value":7},{"id":"growth:0:var2","index":1,"scope":"per-second","metric":"regeneration","unit":"pips","value":4},{"id":"fixed:2","index":2,"scope":"single","metric":"other","unit":"percent","value":50}]},{"pageid":2783,"skillId":"skill:gww:2783","variantId":"skill-version:gww:2783","templateEntry":null,"rendered":{"en":"Enchantment Spell. While you maintain this Enchantment, target other ally gains +1 Health and +1 Energy regeneration, but you lose 1 Energy each time that ally casts a Spell.","zh-TW":"加持魔法。維持此加持期間，目標其他盟友獲得 +1 體力再生和 +1 能量再生。每當該盟友施放咒文魔法，你失去 1 點能量。"},"slots":[],"conciseEntry":18,"notesCount":1,"notes":[],"conditions":[],"effects":[{"id":"fixed:0","index":0,"scope":"per-second","metric":"regeneration","unit":"pips","value":1},{"id":"fixed:1","index":1,"scope":"per-second","metric":"regeneration","unit":"pips","value":1},{"id":"fixed:2","index":2,"scope":"per-trigger","metric":"energy-loss","unit":"points","value":1}]}]},
 {"name":"blind-armor","skills":[{"pageid":41154,"skillId":"skill:gww:41154","variantId":"skill-version:gww:41154","templateEntry":null,"rendered":{"en":"Enchantment Spell. You are Blinded for 5 seconds. For 10 seconds, you gain +10 Health regeneration and +40 armor.","zh-TW":"加持魔法。你受到盲目影響，持續 5 秒。持續 10 秒，你獲得 +10 體力再生與 +40 護甲。"},"slots":["+10"],"conciseEntry":16,"notesCount":1,"notes":[{"index":0,"entryId":37}],"conditions":[{"index":1,"effectId":"fixed:1","entryId":27}],"effects":[{"id":"growth:0:var1","index":0,"scope":"per-second","metric":"regeneration","unit":"pips","value":10},{"id":"fixed:1","index":1,"scope":"single","metric":"duration","unit":"seconds","value":5},{"id":"fixed:2","index":2,"scope":"single","metric":"duration","unit":"seconds","value":10},{"id":"fixed:3","index":3,"scope":"single","metric":"armor","unit":"points","value":40}]},{"pageid":4061,"skillId":"skill:gww:4061","variantId":"skill-version:gww:4061","templateEntry":null,"rendered":{"en":"Elite Enchantment Spell. For 18 seconds, you gain +20 armor and cannot be the target of enemy spells, but cannot attack and have -2 energy degeneration.","zh-TW":"精英加持魔法。持續 18 秒，你獲得 +20 護甲，且無法成為敵方咒文魔法的目標；但你無法攻擊，並受到 -2 能量衰減。"},"slots":["18"],"conciseEntry":14,"notesCount":2,"notes":[{"index":0,"entryId":36}],"conditions":[],"effects":[{"id":"growth:0:var1","index":0,"scope":"single","metric":"duration","unit":"seconds","value":18},{"id":"fixed:1","index":1,"scope":"single","metric":"armor","unit":"points","value":20},{"id":"fixed:2","index":2,"scope":"per-second","metric":"degeneration","unit":"pips","value":-2}]}]},
 {"name":"ward-movement","skills":[{"pageid":4234,"skillId":"skill:gww:4234","variantId":"skill-version:gww:4234","templateEntry":null,"rendered":{"en":"Elite Ward Spell. Create a Ward Against Harm at this location. For 13 seconds, non-spirit allies in this area have +3 health regeneration, +22 armor, and an additional +22 armor against elemental damage. This spell is disabled for 20 seconds.","zh-TW":"精英結界魔法。在此位置建立守護結界。持續 13 秒，區域內的非靈盟友獲得 +3 體力再生及 +22 護甲，對元素傷害再額外獲得 +22 護甲。此魔法停用 20 秒。"},"slots":["13","+3","+22","+22"],"notesCount":2,"notes":[{"index":0,"entryId":38},{"index":1,"entryId":39}],"conditions":[],"effects":[{"id":"growth:0:var1","index":0,"scope":"single","metric":"duration","unit":"seconds","value":13},{"id":"growth:0:var2","index":1,"scope":"per-second","metric":"regeneration","unit":"pips","value":3},{"id":"growth:0:var3","index":2,"scope":"single","metric":"armor","unit":"points","value":22},{"id":"growth:0:var4","index":3,"scope":"single","metric":"armor","unit":"points","value":22},{"id":"fixed:4","index":4,"scope":"single","metric":"duration","unit":"seconds","value":20}]},{"pageid":4312,"skillId":"skill:gww:4312","variantId":"skill-version:gww:4312","templateEntry":null,"rendered":{"en":"Elite Hex Spell. For 13 seconds, target foe suffers -3 Health degeneration and takes 17 damage while moving.","zh-TW":"精英降咒魔法。持續 13 秒，目標敵人有 -3 格體力衰減，並在移動時受到 17 點傷害。"},"slots":["13","-3","17"],"notesCount":1,"notes":[{"index":0,"entryId":40}],"conditions":[],"effects":[{"id":"growth:0:var1","index":0,"scope":"single","metric":"duration","unit":"seconds","value":13},{"id":"growth:0:var2","index":1,"scope":"per-second","metric":"degeneration","unit":"pips","value":3},{"id":"growth:0:var3","index":2,"scope":"per-second","metric":"damage","unit":"points","value":17}]}]}
];

const widths=[1440,390,320];
const dataPaths=['/data/catalog.json','/data/skills.json','/data/i18n/en/catalog.json','/data/i18n/en/skills.json','/data/i18n/zh-TW/catalog.json','/data/i18n/zh-TW/skills.json'];
const scopeLabels={'zh-TW':{single:'單次','per-second':'每秒','per-trigger':'每次觸發'},en:{single:'Single','per-second':'Per second','per-trigger':'Per trigger'}};
const raw=JSON.parse(readFileSync('public/data/skills.json','utf8'));
const text=(id:number,locale:Locale)=>{const value=texts.find(item=>item.id===id);if(!value)throw Error('Missing manual literal '+id);return locale==='en'?value.en:value.zh;};
const worker=(url:string)=>/^\/build\/content\.worker-[^/]+\.js$/.test(new URL(url).pathname);
async function watchPersonal(context:BrowserContext,locale:Locale,writes:PersonalWrite[]){
 await context.exposeBinding('__skillDescriptionRecordWrite',(_source,event:PersonalWrite)=>writes.push(event));
 await context.addInitScript(loc=>{
  localStorage.setItem('mappingout.locale',loc);
  const state=window as unknown as {__skillDescriptionWrites:PersonalWrite[];__skillDescriptionRecordWrite:(event:PersonalWrite)=>Promise<unknown>};state.__skillDescriptionWrites=[];
  const report=(operation:string)=>{const event={operation,url:location.href};state.__skillDescriptionWrites.push(event);void state.__skillDescriptionRecordWrite(event).catch(()=>{});};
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
 expect(await page.evaluate(()=>(window as unknown as {__skillDescriptionWrites:PersonalWrite[]}).__skillDescriptionWrites)).toEqual([]);
 return personal;
}
async function openDetails(page:Page,sample:SkillCase){
 const growth=page.locator('.skill-growth');
 if(await growth.getAttribute('open')===null)await growth.locator(':scope > summary').click();
 await expect(growth).toHaveAttribute('open','');await expect(growth.locator(':scope > .skill-effects')).toBeVisible();
 await expect(page.locator('.skill-effect')).toHaveCount(sample.effects.length);
 if(sample.notesCount){
  const notes=page.locator('.skill-notes');
  if(await notes.getAttribute('open')===null)await notes.locator(':scope > summary').click();
  await expect(notes).toHaveAttribute('open','');await expect(notes.locator(':scope > p')).toHaveCount(sample.notesCount);
 }else await expect(page.locator('.skill-notes')).toHaveCount(0);
}
async function geometry(page:Page,target:Locator,width:number){
 await target.scrollIntoViewIfNeeded();await expect(target).toBeVisible();
 const reading=await target.evaluate(element=>{
  const scroll=element.closest('.feature-page') as HTMLElement,range=document.createRange();range.selectNodeContents(element);
  const initial=[...range.getClientRects()].filter(r=>r.width>0&&r.height>0),last=initial.at(-1)!;
  scroll.scrollBy({top:Math.max(0,last.bottom-Math.min(innerHeight,scroll.getBoundingClientRect().bottom)+12),behavior:'instant'});
  const rectangles=[...range.getClientRects()].filter(r=>r.width>0&&r.height>0),lastLine=rectangles.at(-1)!,box=element.getBoundingClientRect(),container=scroll.getBoundingClientRect();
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
test.describe('skill description complete text through the real content worker',()=>{
 test.use({serviceWorkers:'block'});
 for(const locale of ['zh-TW','en'] as const)for(const scenario of scenarios){
  test('skill description text '+scenario.name+' in '+locale,async({page,context},testInfo)=>{
   test.setTimeout(240000);
   const writes:PersonalWrite[]=[],errors:string[]=[],http:HttpBody[]=[],pending:Promise<void>[]=[],fieldReadbacks:unknown[]=[],readings:unknown[]=[],numericReadings:unknown[]=[],templateReadbacks:unknown[]=[],conciseQueries:unknown[]=[],screenshots:unknown[]=[],navigations:unknown[]=[];
   const packs=new Map<string,CapturedPack>();let personalBefore:unknown=null,personal:unknown=null,status='incomplete',navigation=0,sequence=0;
   const failures:string[]=[];
   await watchPersonal(context,locale,writes);page.on('pageerror',error=>errors.push(error.message));
   context.on('response',response=>{
    const path=new URL(response.url()).pathname;if(!dataPaths.includes(path))return;
    const identity={sequence:++sequence,navigation,path,status:response.status()};
    pending.push((async()=>{
     expect(response.status()).toBe(200);const body=await response.body();
     expect(body.equals(readFileSync('public'+path))).toBe(true);expect(body.equals(readFileSync('dist'+path))).toBe(true);
     const sha256=createHash('sha256').update(body).digest('hex');http.push({...identity,sha256,bytes:body.length});
     if(path.includes('/i18n/'))packs.set(path,{...JSON.parse(body.toString('utf8')),sha256,path,navigation:identity.navigation});
    })().catch(error=>{errors.push(String(error));}));
   });
   try{
    expect(texts).toHaveLength(40);expect(texts.flatMap(item=>item.keys)).toHaveLength(50);expect(new Set(texts.flatMap(item=>item.keys.map(key=>key.dataset+':'+key.key))).size).toBe(50);
    for(const [sampleIndex,sample] of scenario.skills.entries()){
     const skill=raw.skills.find((item:any)=>item.id===sample.skillId),variant=skill.variants.find((item:any)=>item.id===sample.variantId),idQuery='id:"'+sample.variantId+'"';
     expect(variant.effects.map((effect:any)=>effect.id)).toEqual(sample.effects.map(effect=>effect.id));
     await Promise.all(pending);navigation++;
     await page.setViewportSize({width:1440,height:1000});await page.goto('/?'+new URLSearchParams({view:'skills',skill:sample.skillId,sVersion:sample.variantId,sq:idQuery,sRank:'12'}));
     await expect(page.locator('.skill-article')).toBeVisible({timeout:25000});await expect(page.locator('.skill-version-card')).toHaveCount(1);await expect(page.locator('.skill-result')).toHaveCount(1);
     const rank=page.getByRole('spinbutton',{name:locale==='zh-TW'?'屬性等級':'Attribute rank',exact:true});await rank.fill('12');await expect(rank).toHaveValue('12');
     expect(new URL(page.url()).searchParams.get('sq')).toBe(idQuery);expect(new URL(page.url()).searchParams.get('sVersion')).toBe(sample.variantId);
     const workerUrls=page.workers().map(item=>item.url());expect(workerUrls).toHaveLength(1);expect(workerUrls.every(worker)).toBe(true);
     navigations.push({navigation,pageid:sample.pageid,skillId:sample.skillId,variantId:sample.variantId,query:idQuery,actualQuery:new URL(page.url()).searchParams.get('sq'),actualVersion:new URL(page.url()).searchParams.get('sVersion'),rank:await rank.inputValue(),workers:workerUrls});
     await Promise.all(pending);
     if(sampleIndex===0){
      personalBefore=await personalSnapshot(page);
      for(const item of texts.filter(item=>item.group===scenario.name))for(const binding of item.keys){
       const path='/data/i18n/'+locale+'/'+binding.dataset+'.json',pack=packs.get(path);expect(pack).toBeDefined();expect(pack!.navigation).toBe(navigation);
       const expected=locale==='en'?item.en:item.zh,actual=pack!.fields[binding.key]??null;
       fieldReadbacks.push({entryId:item.id,dataset:binding.dataset,key:binding.key,locale,expected,actual,httpPath:path,httpSha256:pack!.sha256});
       expect.soft(actual,'manual literal '+locale+' '+binding.key).toBe(expected);
      }
     }
     if(sample.conciseEntry){
      const search=page.getByRole('textbox',{name:locale==='zh-TW'?'搜尋技能':'Search skills',exact:true});
      for(const kind of ['negative','positive'] as const){
       const phrase=kind==='negative'?'__mappingout_pass60_no_match__':text(sample.conciseEntry,locale),query=idQuery+' text:'+JSON.stringify(phrase),expectedResults=kind==='negative'?0:1;
       await search.fill(query);await expect(search).toHaveValue(query);
       if(kind==='negative'){await expect(page.locator('.skill-result')).toHaveCount(0);await expect(page.locator('.skill-article')).toHaveCount(0);}
       else{await expect.soft(page.locator('.skill-result')).toHaveCount(1);await expect.soft(page.locator('.skill-article')).toHaveCount(1);}
       await expect(page.locator('.skill-query-error')).toHaveCount(0);expect(new URL(page.url()).searchParams.get('sq')).toBe(query);
       const queryWorkers=page.workers().map(item=>item.url());expect(queryWorkers).toHaveLength(1);expect(queryWorkers.every(worker)).toBe(true);
       conciseQueries.push({pageid:sample.pageid,variantId:sample.variantId,entryId:sample.conciseEntry,locale,kind,phrase,query,actualQuery:new URL(page.url()).searchParams.get('sq'),expectedResults,actualResults:await page.locator('.skill-result').count(),actualArticles:await page.locator('.skill-article').count(),workers:queryWorkers});
      }
      await search.fill(idQuery);await expect(page.locator('.skill-result')).toHaveCount(1);await expect(page.locator('.skill-article')).toBeVisible();
     }
     const modes:ReadingMode[]=locale==='zh-TW'?['localized','original']:['localized'];
     for(const mode of modes){
      if(mode==='original')await page.getByRole('button',{name:'閱讀英文技能原文',exact:true}).click();
      await openDetails(page,sample);const contentLocale:Locale=mode==='original'?'en':locale,description=page.locator('.skill-description');
      const expectedRendered=sample.rendered[contentLocale];await expect.soft(description).toHaveText(expectedRendered);
      const actualSlots=await description.locator('.skill-value').allTextContents();expect.soft(actualSlots).toEqual(sample.slots);
      templateReadbacks.push({pageid:sample.pageid,variantId:sample.variantId,locale,contentLocale,mode,templateEntry:sample.templateEntry,control:sample.templateEntry===null,expectedRendered,actualRendered:await description.textContent(),expectedSlots:sample.slots,actualSlots});
      const targets:{field:string;entryId:number|null;locator:Locator;expected:string}[]=[{field:'description',entryId:sample.templateEntry,locator:description,expected:expectedRendered}];
      for(const note of sample.notes)targets.push({field:'notes/'+note.index,entryId:note.entryId,locator:page.locator('.skill-notes > p').nth(note.index),expected:text(note.entryId,contentLocale)});
      for(const condition of sample.conditions)targets.push({field:'condition/'+condition.effectId,entryId:condition.entryId,locator:page.locator('.skill-version-card .skill-effect').nth(condition.index).locator('.skill-condition'),expected:text(condition.entryId,contentLocale)});
      for(const target of targets)await expect.soft(target.locator).toHaveText(target.expected);
      for(const width of widths){
       await page.setViewportSize({width,height:1000});
       for(const fixture of sample.effects){
        const effect=variant.effects[fixture.index],target=page.locator('.skill-version-card .skill-effect').nth(fixture.index),header=target.locator(':scope > div').first();
        expect(effect).toMatchObject({id:fixture.id,scope:fixture.scope,metric:fixture.metric,unit:fixture.unit});
        expect(effect.values[effect.axisKind==='fixed'?'fixed':'12']).toBe(fixture.value);
        await expect(header.locator('span')).toContainText(scopeLabels[locale][fixture.scope]);await expect(target.locator('.skill-effect-number > strong')).toHaveText(String(fixture.value));
        numericReadings.push({pageid:sample.pageid,variantId:sample.variantId,effectId:fixture.id,index:fixture.index,width,mode,locale,contentLocale,scope:fixture.scope,scopeText:await header.locator('span').textContent(),value:fixture.value,actualValue:await target.locator('.skill-effect-number > strong').textContent(),metric:fixture.metric,unit:fixture.unit});
       }
       for(const target of targets){
        const measured=await geometry(page,target.locator,width);
        readings.push({pageid:sample.pageid,variantId:sample.variantId,field:target.field,entryId:target.entryId,width,mode,locale,contentLocale,expected:target.expected,actual:await target.locator.textContent(),geometry:measured});
       }
       if(width===320){
        const file='skill-description-'+scenario.name+'-'+sample.pageid+'-'+locale+'-'+mode+'-320.png',path=testInfo.outputPath(file);await page.screenshot({path,animations:'disabled'});
        const body=readFileSync(path);screenshots.push({pageid:sample.pageid,mode,file,sha256:createHash('sha256').update(body).digest('hex'),bytes:body.length,width:320});await testInfo.attach(file,{path,contentType:'image/png'});
       }
      }
     }
    }
    personal=await personalSnapshot(page);await Promise.all(pending);
    for(let index=1;index<=navigation;index++)expect([...new Set(http.filter(row=>row.navigation===index).map(row=>row.path))].sort()).toEqual([...dataPaths].sort());
    expect(page.workers().filter(item=>worker(item.url()))).toHaveLength(1);expect(writes).toEqual([]);expect(errors).toEqual([]);
    status=testInfo.errors.length?'failed':'passed';
   }catch(error){failures.push(String(error));throw error;}
   finally{
    await Promise.all(pending);
    const file=testInfo.outputPath('skill-description-text-evidence.json');
    writeFileSync(file,JSON.stringify({version:1,pass:60,status,scenario:scenario.name,locale,fieldReadbacks,readings,numericReadings,templateReadbacks,conciseQueries,screenshots,navigations,http:http.sort((a,b)=>a.sequence-b.sequence),personalBefore,personal,personalWrites:writes,workers:page.workers().map(item=>item.url()),errors,failures},null,2)+'\n');
    await testInfo.attach('skill-description-text-evidence',{path:file,contentType:'application/json'});
   }
  });
 }
});
