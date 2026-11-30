# 第八十四輪：移除觸發、命中條件與回充速度

本輪逐句校對40組英文、65個字段。
範圍涵蓋42版本及42頁固定修訂。
新增65個精確owner，全部修訂原繁中草稿。
沒有既有owner重寫或遷移。
累計65,358個已審字段，68,522個字段待審。
全文逐句校對保持未完成。
維持1.4.10，沒有提交、推送、發布或部署。

## 逐句決策

主代理比較42頁固定正文、簡述及Notes。
每列只採納選定的完整句。
未選相鄰句及Notes維持原覆蓋狀態。

| 技能 | 新字段 | 決策與界限 |
| --- | ---: | --- |
| Corrupt Enchantment | 2 | 前句移除目標敵人加持；負號與衰減刻度保持，不改成傷害或每秒失去體力。 |
| Jaundiced Gaze | 3 | 持續窗口、施放時間與能量三範圍分開；只影響下一次加持，Notes不能移動中施放及後搖保持。 |
| Shatter Enchantment | 1 | 須實際移除才造成傷害；Notes先移除後傷害保持。 |
| Drain Enchantment | 2 | 能量與體力由施法者獲得；獲得體力不改為治療。 |
| Pain of Disenchantment | 1 | 相鄰範圍以該敵人為中心；體力損失不是傷害。 |
| Signet of Pious Light | 2 | 回充速度不是回充時間縮短百分比；Notes固定五秒回充異常保持。 |
| Pious Restoration | 1 | 移除自己的神喚使加持為前提；降咒不是英文hex字面，體力收益屬前句。 |
| Signet of Pious Restraint | 2 | PvE含範圍殘廢與回充速度；前句移除自己的神喚使加持，不擅加本句未重述期限。 |
| Rip Enchantment | 1 | 流血依實際加持移除觸發，不擴為施法即觸發。 |
| Reaper's Sweep | 1 | 前句失去自己的神喚使加持；期限修飾擊倒，不是技能停用。 |
| Signet of Pious Restraint (PvP) | 2 | PvP獨立50%回充速度；不套用PvE75%或範圍殘廢。 |
| Wearying Strike | 1 | 失去自己的神喚使加持才施加重傷；未移除時自身虛弱屬後句。 |
| Smite | 1 | 簡述明確攻擊者是目標；不改為施法者正在攻擊，Holy大寫不改機制。 |
| Faithful Intervention | 2 | 由傷害跨過門檻觸發結束；結束治療屬後句，簡述誤稱體力獲得的bug保持。 |
| Stunning Strike | 1 | 任一病症即可；Notes與施加病症技能同次觸發保持，不限定疾病。 |
| Jungle Strike | 1 | 目標原有殘廢才觸發額外範圍傷害；起手銜接與前句傷害保持。 |
| Renewing Smash (PvP) | 1 | 僅PvP版本；命中擊倒者同時限定回能與立即回充，不指重新攻擊。 |
| Cruel Spear | 1 | 未移動不等於被定身；重傷條件與前句額外傷害分開。 |
| Holy Spear | 2 | 只在命中召喚生物時觸發；來源未在本句明述範圍中心，不補造；飛行中轉為盟友的bug保持。 |
| Falling Spider | 2 | 前句必須打擊被擊倒敵人保持；傷害與中毒期限分開。 |
| Golden Phoenix Strike | 1 | 目標額外傷害與相鄰敵人傷害分開；未受加持時失敗屬前句，不推斷未述範圍中心。 |
| Broad Head Arrow | 1 | 暈眩不要求施法；施法條件只限定中斷，慢速箭與NPC行為Notes保持。 |
| Pious Assault | 3 | 自己的加持由簡述確認；Notes指出未命中仍移除加持，正文與Notes差異保持。 |
| Lotus Strike | 2 | 造成傷害與攻擊者回能分開；必須接續起手攻擊留在前句。 |
| Critical Strike | 2 | 技能回能與致命攻擊屬性額外回能分開；後者Notes表格不加入本句。 |
| Wild Strike / Wild Strike (PvP) | 2 | 兩版本同文閉包；命中條件同時限定兩效果，不可格擋與起手銜接在相鄰句。 |
| Blades of Steel | 3 | 依回充技能數計算，不是每次充能攻擊；Notes此技能計入自身與近身攻擊也加成的bug保持。 |
| Dismember | 3 | 重傷使目標最大體力降低；不是直接失去百分之二十當前體力。 |
| Shattering Assault | 1 | 無加號的傷害保持；Notes雙重攻擊各先傷害後移除及替代武器傷害bug保持。 |
| Falling Lotus Strike | 2 | 不是自己受到傷害；必須打擊被擊倒敵人留在前句。 |
| Oath Shot | 1 | 包含誓言之箭自身；命中分支及專精門檻保持，Notes失敗機率與未命中差異不改正文。 |
| Burning Shield | 1 | 前句持盾及下一次攻擊技能限定保持；近身與遠程分開，燃燒不是施法者受病症。 |
| Blood Bond | 1 | 死亡時仍受降咒，不是正在施法；以死者為治療中心，攻擊獲得體力分支另計。 |
| Vile Miasma | 2 | 病症只限定降咒及衰減，前句冰冷傷害保持；負號不改，血條顏色異常留在Notes。 |
| Malign Intervention | 1 | 恐懼骸骨沿既有正文術語；等級不是數量，Notes需可利用屍體但不利用及無主召喚不觸發獎勵保持。 |
| Victorious Sweep | 1 | 體力值不擅改百分比；正文單目標與Notes每個符合敵人受益差異保持，獲得不是治療。 |
| Gaze of Contempt | 2 | 嚴格高於百分之五十，不包含等於門檻；不改成施法者體力比較。 |
| Signet of Infection | 1 | 流血是前提、疾病是結果；兩數字稱號範圍保持。 |
| Signet of Clumsiness / Signet of Clumsiness (PvP) | 2 | 兩版本正文保持；PvE Notes指出相鄰者可獨立中斷且傷害需中斷，差異不反寫正文。 |
| Taste of Pain | 3 | 低於門檻；正文為體力獲得，Notes指出簡述誤稱治療的bug保持。 |

加持移除觸發以實際移除為前提。
自己的神喚使加持與敵人加持分開。
Corrupt Enchantment及Vile Miasma保留負號與衰減刻度。
Jaundiced Gaze分開窗口、施放縮短秒數與能量減免。
只影響下一次加持魔法。
Notes的移動限制與施放後搖保持。
Signet of Pious Light及Restraint保留回充速度百分比。
不換算為回充時間縮短百分比。
PvE與PvP數值和範圍分開。
Pious Light固定五秒回充異常保留在Notes。
Pain of Disenchantment造成體力損失。
Smite以目標正在攻擊為條件。
Faithful Intervention由傷害使體力降至50%以下觸發結束。
結束治療屬後句，簡述的體力獲得異常保持。
Stunning Strike接受任一病症，不限疾病。
Jungle Strike保留命中已殘廢敵人的條件。
Renewing Smash僅採納PvP版本。
命中擊倒敵人才回能並立即回充。
Holy Spear限命中召喚生物。
Holy Spear及Golden Phoenix Strike不補造未述範圍中心。
Broad Head Arrow的施法條件只限定中斷。
暈眩不要求目標正在施法。
Pious Assault正文的命中條件保持。
Notes未命中仍移除加持的差異保持。
Critical Strike技能回能與屬性回能分開。
Blades of Steel按回充匕首技能數計算。
60點上限、自身計入與近身攻擊異常保持。
Dismember降低最大體力。
Shattering Assault保留無加號傷害。
Notes各次先傷害後移除及替代武器傷害異常保持。
Falling Lotus由攻擊者造成傷害。
Oath Shot未命中停用全部技能，包含自身。
Notes的失敗與未命中差異保持。
Burning Shield限定前句被格擋的近身攻擊。
Blood Bond要求死亡時仍受降咒。
治療範圍以死者為中心。
Malign Intervention沿既有恐懼骸骨術語。
無主、召喚等級及Notes的屍體界限保持。
Victorious Sweep正文單目標與Notes逐個受益差異保持。
體力值不改為百分比，體力獲得不改為治療。
Gaze of Contempt嚴格高於50%，Taste of Pain低於50%。
Signet of Infection以流血為前提、疾病為結果。
Signet of Clumsiness兩版本正文保持。
PvE Notes的中斷與傷害差異不反寫正文。

## 採納與資料身份

新增skill-complete-context-pass-84.json。
40條記錄綁定65個新字段位置。
原有130份校對檔原字節保持。
累計131份校對檔、9,086條記錄。
已審不同英文為8,570段。
仍有未審出現的不同英文34,363段。
兩集合有重疊，不能互補計數。
五套資料的同文閉包逐欄核對。
只有技能繁中包65個新字段改文。
原始資料、英文包及五套基線保持。
其餘四套繁中包保持。
數值、ID、頻率與正文模板保持。
provenance改變65個適配來源。
其中40個新增，25個機器重譯來源改為代理審讀。
這25個來源原先不是校對owner，沒有owner遷移。
25個舊整句來源移除，沒有新增整句來源。
只有技能資料集的來源元資料改變。
整份accuracy-audit.json原字節保持。
524項數字診斷及2,026項未核實英文保持。
所選65字段在採納前後均無數字診斷。
16,619份歷史及195份修改前副本保持。

## 測試範圍

語言編譯、測試型別與正式構建通過。
單worker完整單元1,308項、35個文件通過。
原有時間上限保持，零失敗或待執行。
Chrome本輪16個雙語專項案例全部通過。
涵蓋全部65字段及42版本。
475是正式登錄清單數，不是通過數。
本輪沒有執行完整475例回歸或Edge。
其餘459例沒有在本輪重跑。
前輪結果保留為歷史，不計為本輪執行。

完成260次雙語包字段讀回。
完成168次查詢，93次命中、75次排除。
完成585次文字幾何與數值讀回。
寬度為1,440、390及320像素。
504份HTTP本文與正式產物原字節核對。
繁中原文切換及還原逐次斷言。
零個人資料寫入只涵蓋本輪16例。
9個繁中完整英文原標籤查詢命中。
33個純英文條件全文查詢排除。
英文頁排除未載入的中文字段。
本輪沒有修改搜尋實作。

24張正式320px原圖逐張直接檢視。
截圖每組只含最後一個版本。
不宣稱全部42版本直接視覺審查。
65字段另有三寬度幾何證據。
相鄰正文、分類與其他效果保持原覆蓋狀態。

## 執行證據與界限

修改前八個繁中紅測均預期失敗。
失敗位於HTTP繁中字段比較的第93行。
紅測執行前後全部追蹤輸入保持。
紅測日誌、trace與輸入身份保留。
來源摘要以regex與逐行邊界獨立重建。
測試安裝使用獨立階段，沒有與準備重疊。
型別及紅測的前後身份相等。
installation-handoff.json保留完整核對。
原始附件及收集摘要均綁定pass84。
正式來源門禁通過後才啟動正式瀏覽器。

主代理逐句採納與完整身份稽核完成。
沒有完成獨立複審。
independentPeerReview、humanApprovalGranted、inGameVerified均為false。
本輪沒有新增暫緩句。
Tranquility兩版本及其時間與範圍差異保持。
Defy Pain PvE五個負號字段繼續待審。
Time Ward三字段暫緩及原owner保持。
封存入口為releases/proofreading-pass-84/final-verification.json。
全文逐句校對保持未完成。

[PROTOCOL]: Update this header on change, then check AGENTS.md
