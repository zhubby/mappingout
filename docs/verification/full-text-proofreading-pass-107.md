# 第一百零七輪：型態、敵方目標觸發與土系傷害

10頁固定正文、簡述、Notes及成長表已直接讀完。
本輪採納15組完整英文、22字段與10版本。
新增18個owner；17字段改文，1字段保持正確原譯。
改文分為skills 13字段與catalog 4字段。
153份舊校對檔原字節保持。
沒有舊owner重審或遷移。
累計66,868字段已審，67,012字段待審。
全文逐句校對未完成。

四個既有owner原位保持。
它們是Stone Sheath的skills完整正文、Unsteady Ground兩個catalog完整正文，及Ebon Dust Aura的標籤。
同文閉包的新字段沿用其已審文字。
Aftershock的「+ 土系傷害」原譯保持並新增owner。
倒地敵人的加傷前提仍在原效果條件中。

Avatar of Melandru分開PvE與PvP簡述。
PvE體力上限+150，移除範圍內全隊各1種病症。
PvP體力上限+100，只移除自身2種病症。
兩者皆由失去神喚使加持觸發，技能停用45秒。
Sliver Armor由成為敵方法術或攻擊目標觸發。
它不要求承傷、命中或成功格擋。
傷害只作用於附近一名敵人。
Stone Striker保留承受與造成傷害兩個方向。
正文只列元素與物理傷害，不擴寫待核實的其他傷害。
Unsteady Ground逐秒傷害固定在初始位置。
擊倒前提是敵人正在攻擊。
Crippling Victory修正Cripples病症與體力比較。
其簡述只提目標，Notes指出所有命中敵人皆受病症。
本譯不增加「僅限目標」限制，也不擴寫未選定Notes。
Dust Trap兩段Notes完整保留無視護甲及土系傷害。
獨立bug保留錯誤標記，不刪除重複來源字段。

Stone Striker待verify異常單字段保持原譯與無owner。
本輪沒有新增語義暫緩；歷史暫緩保持。
第105輪Sacrifice與Total兩組六字段保持未選定。
第106輪兩項順序提示解除是前輪既有結果。
本輪509項數字診斷及2,026項未核實英文原字節保持。
原始數列、分類、單位、scope及metric保持。

| 完整英文 | 新owner／舊owner保持 | 繁中 | 語義決策 |
| --- | ---: | --- | --- |
| Elite Enchantment Spell. For 5…17…20 seconds, you and target ally have +1…24…30 armor and are immune to critical hits. When you cast this spell, all foes near you and your target take 15…59…70 earth damage and are Weakened for 5…17…20 seconds. | 2／1 | 精英加持魔法。持續 5…17…20 秒，你和目標盟友獲得 +1…24…30 護甲，並免疫致命一擊。施放此魔法時，你和你的目標附近的所有敵人受到 15…59…70 點土系傷害，並受到虛弱影響，持續 5…17…20 秒。 | Stone Sheath沿用skills已審完整正文；兩個catalog字段新增owner，舊owner原位保持。保留雙方護甲、免疫致命一擊、施法時傷害與虛弱。 |
| Elite Form. (10…74…90 seconds.) You have +150 maximum Health, +30 elemental armor, and your attacks deal earth damage. Cure 1 condition from all party members in earshot whenever you lose a Dervish enchantment. This skill is disabled for 45 seconds. | 2／0 | 精英型態。（持續10…74…90秒。）你的體力上限增加+150，針對元素傷害獲得+30護甲，且攻擊造成土系傷害。每當你失去神喚使加持，移除音量所及範圍內所有隊員各1種病症。此技能停用45秒。 | Avatar of Melandru PvE移除音量所及範圍內全隊各1種病症；體力上限+150。保留45秒停用，不能誤作冷卻時間。 |
| Elite Form. (10…74…90 seconds.) You have +100 maximum Health, +30 elemental armor, and your attacks deal earth damage. Cure 2 conditions from yourself whenever you lose a Dervish enchantment. This skill is disabled for 45 seconds. | 2／0 | 精英型態。（持續10…74…90秒。）你的體力上限增加+100，針對元素傷害獲得+30護甲，且攻擊造成土系傷害。每當你失去神喚使加持，移除你身上的2種病症。此技能停用45秒。 | Avatar of Melandru PvP只移除自身2種病症；體力上限+100。與PvE全隊效果分開，沿用型態及神喚使術語。 |
| Enchantment Spell. For 5…10…11 seconds, you have 25…45…50% chance to block attacks and whenever you are the target of a hostile spell or attack one nearby foe is struck for 5…29…35 earth damage. | 1／0 | 加持魔法。持續5…10…11秒，你有25…45…50%機率格擋攻擊。每當你成為敵方法術或攻擊的目標，對附近一名敵人造成5…29…35點土系傷害。 | Sliver Armor在成為敵方法術或攻擊目標時觸發；不是自己發動攻擊，也不要求承傷或成功格擋。傷害只作用於附近一名敵人。 |
| Enchantment Spell. For 5…25…30 seconds, whenever you take or deal elemental or physical damage, that damage is converted to earth damage. | 1／0 | 加持魔法。持續5…25…30秒，每當你承受或造成元素或物理傷害，將該傷害轉為土系傷害。 | Stone Striker正文保留承受與造成兩個方向，以及元素或物理傷害範圍。第106輪bug保留；不批准待verify的其他傷害類型聲明。 |
| Elite Spell. You create Unsteady Ground at target foe's location. For 5 seconds, nearby foes take 10…34…40 earth damage each second. Attacking foes struck by Unsteady Ground are knocked down. | 1／2 | 精英咒文魔法。在目標敵人所在位置造成地動山搖。持續 5 秒，附近敵人每秒受到 10…34…40 點土系傷害。被地動山搖擊中時正在攻擊的敵人會倒地。 | Unsteady Ground沿用catalog已審完整正文；兩個舊owner原位保持，只為skills新增owner。逐秒傷害固定於目標初始位置；擊倒要求正在攻擊。 |
| Scythe Attack. (3…7…8 seconds) Cripples target foe. If your health is greater than target foe's, all adjacent foes take 10…26…30 earth damage. | 1／0 | 鐮刀攻擊。使目標敵人殘癈，持續3…7…8秒。若你的體力高於目標敵人，對所有相鄰敵人造成10…26…30點土系傷害。 | Crippling Victory修正Cripples病症及體力比較。簡述只提目標，Notes指出所有命中敵人皆受殘癈；本譯沒有增加「僅限目標」限制，也不擴寫未選定Notes。 |
| Enchantment Spell. (5…10…11 seconds.) You have 25…45…50% chance to block. Deals 5…29…35 earth damage to one nearby foe whenever you are the target of a hostile spell or attack. | 1／0 | 加持魔法。（持續5…10…11秒。）你有25…45…50%機率格擋。每當你成為敵方法術或攻擊的目標，對附近一名敵人造成5…29…35點土系傷害。 | Sliver Armor簡述保留成為敵方目標的觸發與一名附近敵人的範圍，並將block沿用格擋術語。 |
| Enchantment Spell. (5…25…30 seconds.) Converts elemental and physical damage you take or deal to earth damage. | 1／0 | 加持魔法。（持續5…25…30秒。）將你承受或造成的元素及物理傷害轉為土系傷害。 | Stone Striker簡述保留雙向元素及物理傷害轉換；不將合併Notes中待核實的混沌等傷害聲明加進正文。 |
| Enchantment Spell. For [[MO:growth:0:var1]] seconds, you have [[MO:growth:0:var2]] chance to block attacks and whenever you are the target of a hostile spell or attack one nearby foe is struck for [[MO:growth:0:var3]] earth damage. | 1／0 | 加持魔法。持續[[MO:growth:0:var1]]秒，你有[[MO:growth:0:var2]]機率格擋攻擊。每當你成為敵方法術或攻擊的目標，對附近一名敵人造成[[MO:growth:0:var3]]點土系傷害。 | Sliver Armor模板保留期限、含百分比格擋率與傷害三個原MO槽位；觸發前提與靜態正文對齊。 |
| Enchantment Spell. For [[MO:growth:0:var1]] seconds, whenever you take or deal elemental or physical damage, that damage is converted to earth damage. | 1／0 | 加持魔法。持續[[MO:growth:0:var1]]秒，每當你承受或造成元素或物理傷害，將該傷害轉為土系傷害。 | Stone Striker模板保留原期限槽位與雙向傷害範圍；來源bug差異保持。 |
| Elite Spell. You create Unsteady Ground at target foe's location. For 5 seconds, nearby foes take [[MO:growth:0:var1]] earth damage each second. Attacking foes struck by Unsteady Ground are knocked down. | 1／0 | 精英咒文魔法。在目標敵人所在位置造成地動山搖。持續5秒，附近敵人每秒受到[[MO:growth:0:var1]]點土系傷害。被地動山搖擊中時正在攻擊的敵人會倒地。 | Unsteady Ground模板保留逐秒傷害槽位、五秒窗口與正在攻擊的擊倒前提，與既有catalog完整正文對齊。 |
| + Earth damage | 1／1 | + 土系傷害 | Aftershock的+ Earth damage標籤沿用Ebon Dust Aura已審同文與加號；只為Aftershock新增owner，倒地敵人前提仍在原效果條件中。 |
| The damage dealt is armor-ignoring earth damage. | 1／0 | 造成的是無視護甲的土系傷害。 | Dust Trap完整Notes保留無視護甲與土系兩個傷害屬性；不重算原始數列或更改分類。 |
| bug: The damage dealt is armor-ignoring earth damage. | 1／0 | 錯誤：造成的是無視護甲的土系傷害。 | Dust Trap獨立bug保留錯誤標記；與合併Notes同文並存，來源字段不刪除。 |

## 驗收與界限

五套同文閉包、固定修訂及22字段身份逐一核對。
實際numericIssues核對15組提案，沒有數量或順序提示。
MO佔位符順序逐項保持。
原始資料、英文包、基線、數列與來源快照保持。
累計154份校對檔與10,115條記錄。
已審不同英文9,557段，未審出現的不同英文33,334段。
兩集合有重疊，不能互補計數。
provenance新增14項adaptation，轉換4項english-retranslation。
13項text origin移除；只有skills及catalog元資料改變。

正式型別、語言編譯、構建與1,317項單元通過。
單元共36文件，無失敗或待處理。
四例紅測均因舊譯與新預期比較失敗。
Chrome首跑六例通過、兩例因查詢防抖等待缺口失敗。
原案例、trace、收據及失敗目錄保持。
修訂沿用第105輪無結果往返，先等搜尋完成再展開成長表。
只有新增案例與模組地圖改動；譯文與產品程式保持。
單元與構建結果沿用；修訂型別及清單另行驗證。
修訂後八例重新執行並通過，retry均為0。
797為登錄清單數；其餘789例與Edge未重跑。
完成120份HTTP本文與public、dist原字節比較。
完成88次包字段與50次查詢。
其中正查詢34次，排除16次。
完成42次正文、Notes或標籤讀回。
完成126次幾何、279次效果數值讀回。
完成14次繁中還原。
三個寬度為1440、390與320px。
10版本正文展示包含既有上下文，不增加未選定正文owner。
22字段皆由HTTP讀回；簡述及Notes另有雙語查詢與舊譯排除。
兩個效果標籤均完成文字、數值及三寬度讀回。
21個原圖檔案逐張直接檢視，共15個不同雜湊。
原圖只含四組最後版本，不宣稱10版本全部直接視覺檢視。
零個人資料寫入只涵蓋本輪八例。

主代理採納、身份稽核與直接畫面檢視完成。
獨立複審、人工批准及遊戲內核驗均為false。
獨立程序讀回只證明身份，不等同獨立語義複審。
維持1.4.10；未提交、推送、發布或部署。
證據入口：releases/proofreading-pass-107/final-verification.json。

[PROTOCOL]: Update this header on change, then check AGENTS.md
