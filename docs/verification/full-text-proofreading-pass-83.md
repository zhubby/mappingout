# 第八十三輪：命中傷害、移除觸發與格擋治療

本輪逐句校對40組英文、68個字段。
範圍涵蓋44版本及44頁固定修訂。
新增68個精確owner，全部修訂原繁中草稿。
沒有既有owner重寫或遷移。
累計65,293個已審字段，68,587個字段待審。
全文逐句校對保持未完成。
維持1.4.10，沒有提交、推送、發布或部署。

## 逐句決策

主代理比較44頁固定正文、簡述及Notes。
每列只採納選定的完整句。
未選相鄰句及Notes維持原覆蓋狀態。

| 技能 | 新字段 | 決策與界限 |
| --- | ---: | --- |
| Word of Healing | 3 | 低於百分之五十才追加治療；固定來源未述判定與首次治療的先後，不補造時序。 |
| Heal Area / Karei's Healing Circle | 2 | 生物包含敵我；Notes靈免疫治療及神恩僅使施法者受益保持。 |
| Divine Healing / Heaven's Delight | 2 | 隊伍成員不擴為所有盟友；施法者與範圍隊員分開。 |
| Generous Was Tsungrai | 2 | 桑雷沿既有技能名；持有時的最大體力與丟下骨灰後獲得體力分開，犧牲時序Notes保持。 |
| Auspicious Blow (PvP) | 2 | PvP能量獨立；造成傷害不是施法者受傷，虛弱不可格擋屬後句。 |
| Auspicious Blow | 2 | PvE能量獨立；收益屬攻擊者，虛弱不可格擋屬後句。 |
| Backbreaker | 1 | 命中同時限定額外傷害與擊倒；力量門檻延長擊倒留在後句。 |
| Concussion Shot | 1 | 須命中施法中的敵人；Notes指出暈眩施加才觸發中斷的bug，正文與Notes差異保留。 |
| Crippling Shot / Crippling Shot (PvP) | 2 | 兩版本同文閉包；殘廢術語與命中條件保持，不可格擋屬後句。 |
| Devastating Hammer | 1 | 時間只修飾虛弱；不把擊倒延長為同一成長期限，名稱沿既有欄位。 |
| Distracting Shot | 1 | 行動不限定魔法；技能額外停用與易中斷優先觸發Notes留在相鄰句。 |
| Dragon Slash | 2 | 怒氣格數不是額外攻擊次數；造成傷害與攻擊者獲怒氣分開。 |
| Forceful Blow | 1 | 目標態勢結束不是施法者態勢；虛弱與不可格擋屬後句。 |
| Jagged Strike | 1 | 命中後施加流血；起手攻擊與啟動時間Notes不加入本句。 |
| Marauder's Shot | 2 | 傷害由攻擊者造成；停用自己的非攻擊技能，不是敵人技能。 |
| Melandru's Shot / Melandru's Shot (PvP) | 2 | 兩版本同文閉包；移動或擊倒時的額外傷害及殘廢屬後句。 |
| Penetrating Attack (PvP) | 3 | PvP使用獨立傷害；護甲穿透只修飾此攻擊。 |
| Penetrating Attack | 3 | PvE使用獨立傷害；不改百分比護甲穿透為固定扣甲。 |
| Pin Down | 1 | 命中才施加殘廢；不增加來源未述傷害。 |
| Poison Arrow | 1 | 中毒與命中條件保持；準備技能建議留在Notes。 |
| Punishing Shot | 1 | 簡述明確為行動；不限制為施法中斷，AI用於傷害的Notes保持。 |
| Splinter Shot | 1 | 範圍以目標為中心；Notes指出目標本身不受此條件傷害，差異保持，不擅改正文。 |
| Sundering Attack (PvP) | 3 | PvP傷害與箭矢離弦時間獨立；不將穿透效果擴大為其他攻擊。 |
| Sundering Attack | 3 | PvE傷害與箭矢離弦時間獨立；保留護甲穿透百分比。 |
| Whirling Axe | 1 | 命中同時限定傷害與態勢結束；不可格擋留在後句。 |
| Winds of Disenchantment | 3 | 前句失去自己的神喚使加持；敵人剝除不限制神喚使，Notes先剝除後傷害保持。 |
| Mend Condition | 1 | condition指病症；須實際移除，不能以自己為目標的限制在前句。 |
| "It's Just a Flesh Wound." | 3 | 病症移除才加速；不是攻擊速度，領導回能異常留在Notes。 |
| Smite Condition | 1 | 簡述明確範圍以目標盟友為中心；不是施法者附近。 |
| Smite Hex | 1 | 簡述明確範圍以目標盟友為中心；保留神聖傷害，AI策略不加入本句。 |
| Shatter Hex | 1 | 附近與區域範圍分開；AI只對隊員使用不改正文盟友範圍。 |
| Reverse Hex | 2 | 期限內只減少下一次傷害；不是逐次或按秒減傷，實際移除為前提。 |
| Edge of Extinction | 3 | 死亡觸發者排除靈；受傷者須同類、低於門檻且在靈範圍，敵我皆受影響；Notes無類別及雙靈限制保持。 |
| Dwayna's Sorrow | 1 | 治療施法者的隊伍，不是死者的隊伍；被加持盟友可含僕從。 |
| Shield of Force | 1 | 相鄰且正在攻擊兩條件都保留；期限只修飾虛弱，下一次一次格擋在前句。 |
| Shield Guardian (PvP) | 1 | PvP治療量獨立；Notes以格擋者為治療中心，只結束該隊員加持，其他隊員仍能觸發。 |
| Shield Guardian | 1 | PvE治療量獨立；格擋對象為隊員、治療對象為盟友，Notes局部結束與中心保持。 |
| Twin Moon Sweep | 1 | Notes區分一次攻擊打擊兩次與簡述攻擊兩次異常；獲得體力不是治療，不可格擋不保證命中。 |
| Twin Moon Sweep (PvP) | 3 | PvP每次傷害減少與額外體力獨立；兩次打擊不是兩次技能使用，獲得體力不是治療。 |
| Feedback | 1 | 前句先移除指定敵人加持；能量損失不是施法者收益或每秒衰減。 |

Word of Healing保留低於50%的追加治療條件。
固定來源未述判定與首次治療的先後。
治療生物同時包含敵我。
隊伍成員不擴為所有盟友。
桑雷名稱沿既有技能名。
持有骨灰的最大體力與丟下時獲得體力分開。
Auspicious Blow、Dragon Slash及Marauder's Shot由攻擊者造成傷害。
傷害不是攻擊者受到的傷害。
怒氣格數不是額外攻擊次數。
Marauder's Shot停用自己的非攻擊技能。
PvE與PvP的能量、傷害及治療量分開。
Concussion Shot保留施放魔法時命中的條件。
Notes指出暈眩施加才觸發中斷的bug。
正文與Notes差異保持，不授予遊戲內機制確認。
Distracting Shot與Punishing Shot中斷行動。
不將行動限定為施放魔法。
Splinter Shot範圍以目標為中心。
Notes指出目標本身不受條件傷害，差異保持。
病症與一般條件分開。
Smite Condition及Smite Hex由簡述確認目標盟友範圍。
Shatter Hex保持附近範圍。
Reverse Hex只減少期限內下一次傷害。
Edge of Extinction同時保留死亡、同類、範圍與體力門檻。
死亡觸發者排除靈；傷害影響敵我。
Dwayna's Sorrow治療施法者隊伍。
Shield of Force限定相鄰且正在攻擊的敵人。
Shield Guardian由格擋者作為治療中心。
Notes只結束該隊員的加持，其他隊員仍能觸發。
Twin Moon Sweep區分一次攻擊與兩次打擊。
Notes指出簡述攻擊兩次的異常，保持差異。
不可格擋不保證命中。
獲得體力不改為治療。

## 採納與資料身份

新增skill-complete-context-pass-83.json。
40條記錄綁定68個新字段位置。
原有129份校對檔原字節保持。
累計130份校對檔、9,046條記錄。
已審不同英文為8,530段。
仍有未審出現的不同英文34,403段。
兩集合有重疊，不能互補計數。
五套資料的同文閉包逐欄核對。
只有技能繁中包68個新字段改文。
原始資料、英文包及五套基線保持。
其餘四套繁中包保持。
數值、ID、頻率與正文模板保持。
provenance改變68個適配來源。
其中56個新增，12個機器重譯來源改為代理審讀。
這12個來源原先不是校對owner，沒有owner遷移。
33個舊整句來源移除，沒有新增整句來源。
只有技能資料集的來源元資料改變。
524項數字診斷總數及種類保持。
Word of Healing及Edge of Extinction各三項數量順序提示只更新中文。
其餘518項提示原字節內容保持。
沒有新增或移除提示。
2,026項未核實英文內容保持。
16,245份歷史及194份修改前副本保持。

## 測試範圍

語言編譯、測試型別與正式構建通過。
單worker完整單元1,308項、35個文件通過。
原有時間上限保持，零失敗或待執行。
Chrome本輪16個雙語專項案例全部通過。
涵蓋全部68字段及44版本。
459是正式登錄清單數，不是通過數。
本輪沒有執行完整459例回歸或Edge。
其餘443例沒有在本輪重跑。
前輪結果保留為歷史，不計為本輪執行。

完成272次雙語包字段讀回。
完成176次查詢，97次命中、79次排除。
完成612次文字幾何與數值讀回。
寬度為1,440、390及320像素。
528份HTTP本文與正式產物原字節核對。
繁中原文切換及還原逐次斷言。
零個人資料寫入只涵蓋本輪16例。
9個繁中完整英文原標籤查詢命中。
35個純英文條件全文查詢排除。
英文頁排除未載入的中文字段。
本輪沒有修改搜尋實作。

24張正式320px原圖逐張直接檢視。
截圖每組只含最後一個版本。
不宣稱全部44版本直接視覺審查。
68字段另有三寬度幾何證據。
相鄰正文、分類與其他效果保持原覆蓋狀態。

## 理由更正與界限

修改前八個繁中紅測均預期失敗。
失敗位於HTTP繁中字段比較的第93行。
紅測執行前後全部追蹤輸入保持。
紅測日誌、trace與輸入身份保留。
來源摘要以regex與逐行邊界獨立重建。
測試安裝使用獨立階段，沒有與準備重疊。
型別及紅測的前後身份相等。
installation-handoff.json保留完整核對。
原始附件及收集摘要均綁定pass83。

主代理在正式採納前刪除一條理由的未證時序推斷。
Word of Healing譯文與測試預期沒有變更。
selection及root-review更正前原件完整保留。
reason-clarification.json綁定更正前後雜湊。
正式來源門禁通過後才啟動正式瀏覽器。

主代理逐句採納與完整身份稽核完成。
沒有完成獨立複審。
independentPeerReview、humanApprovalGranted、inGameVerified均為false。
本輪沒有新增暫緩句。
Tranquility兩版本及其時間與範圍差異保持。
Defy Pain PvE五個負號字段繼續待審。
Time Ward三字段暫緩及原owner保持。
封存入口為releases/proofreading-pass-83/final-verification.json。
全文逐句校對保持未完成。

[PROTOCOL]: Update this header on change, then check AGENTS.md
