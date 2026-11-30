# 第249輪：十八首領與十五地點身份

本輪閱讀十八段完整英文與88欄。
88個新owner；88欄改文、零欄原譯保持。
catalog16欄與skills72欄；沒有舊owner遷移。
294份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Arlak Stoneleaf (Ice Caves of Sorrow) | 岩葉阿拉克（悲傷冰谷） | 4 |
| Beastmaster Korg (Rragar's Menagerie) | Beastmaster Korg（拉喀的牢籠） | 4 |
| Bolis Hillshaker (Thunderhead Keep) | Bolis Hillshaker（雷雲要塞） | 4 |
| Katye Bloodburner (Sacnoth Valley) | Katye Bloodburner（聖諾谷） | 5 |
| Kemil the Inept (Alcazia Tangle) | Kemil the Inept（糾結之艾卡滋亞） | 5 |
| Koren Wildrunner (Drakkar Lake) | Koren Wildrunner（卓卡湖） | 5 |
| Murakai's Steward (Cathedral of Flames) | Murakai's Steward（火焰大教堂） | 5 |
| Priest of Menzies (Fissure of Woe) | 曼席斯的祭司（災難裂痕） | 5 |
| Raptorhawk (Snake Dance) | 兇猛之鷹（蛇舞） | 5 |
| Seear Windlash (Talus Chute) | 疾風牙西爾（碎石坡道） | 5 |
| Shelkeh the Hungry (The Alkali Pan) | Shelkeh the Hungry（金屬熔爐） | 5 |
| Taskmaster Durgon (Vloxen Excavations) | Taskmaster Durgon（弗洛森古蹟） | 5 |
| Taskmaster Kurg (Vloxen Excavations) | Taskmaster Kurg（弗洛森古蹟） | 5 |
| The Master (Cathedral of Flames) | The Master（火焰大教堂） | 5 |
| Toshau Sharpspear (Garden of Seborhin) | Toshau Sharpspear（希伯欣花園） | 5 |
| Tyndir Flamecaller (Cathedral of Flames) | Tyndir Flamecaller（火焰大教堂） | 5 |
| Wioli the Infectious (Crystal Overlook) | Wioli the Infectious（水晶高地） | 5 |
| Yerk Plopsquirt (Nebo Terrace) | Yerk Plopsquirt（尼伯山丘） | 6 |

岩葉阿拉克、曼席斯的祭司、兇猛之鷹與疾風牙西爾採直接中文姓名。
其餘十四位首領保留完整英文姓名。
Murakai中文姓名不授予其Steward中文姓名。
The Master的技能與任務字串誤命中不授予中文姓名。
Tyndir的Tynder變體只保留證據，不造中文姓名。
悲傷冰谷與雷雲要塞為合作任務，不混用據點。
拉喀的牢籠、火焰大教堂與弗洛森古蹟為地監。
其餘十處為探索區域。
Fissure of Woe改為災難裂痕，災難裂縫僅舊別名。
88改文欄保留舊譯搜尋別名，OpenCC字形重算。

## 品質自查與待審界限

59技能完整取得章節、前兩行與下一節已讀。
19新技能窗口直接閱讀；40同文技能窗口引用前輪。
十八首領與十五地點全文窗口已核。
25個NPC及地點窗口直接閱讀；八同文地點窗口引用前輪。
92英文窗口4266行與32中文窗口786行已核讀。
26新中文窗口直接閱讀；六同文中文窗口引用前輪。
26中文頁全文與六頁摘錄分開；最初5663行計畫保留。
54同文引用核固定雜湊、窗口與快照，沒有缺頁。
88欄key、原譯、owner、引用及兩hash已讀。
383條中文匹配與22個標題命中已讀。
33項術語已讀；雷雲第1至80行已補讀。
災難裂痕11060/r2737669第2行name與第15行名稱已核。
英文1213/r2687573第35行與中文4879/r6738直接對照。
Priest中文16742/r29001第56行直接支持曼席斯的祭司。
Beastmaster伏敵、任務與第2層保持待審。
Katye任務門檻、Priest任務限制與Koren巡邏保持待審。
Durgon樓層、任務、鑰匙與武器異常保持待審。
Kurg第11行Vloven拼寫與第13、17行Vloxen分開。
Murakai樓層、Master通往第3層門前條件保持待審。
Master與Tyndir另外兩段level2完整句未採納。
Seear、Raptorhawk與Yerk共用出現點保持待審。
弗洛森任務門、復活與鑰匙異常保持待審。
花園轉換時序、水晶高地資格與Family Soul影響待審。
冰谷存活與異常、雷雲波次、bonus與機率保持待審。
裂痕任務、資格與失敗例外保持待審。
首次survey範圍失敗與來源引用修復原件完整保留。
1952引用改指雜湊完全相同的248範圍修正前原件。
前輪Locate Jinzo桑泉谷一欄保持原譯與零owner。
只批准十八段完整取得句的NPC姓名與地點身份。
職業、前置、玩法、出現、捕捉、模式、數值及獎勵待審。

## 驗證

採納前繁中紅測在Arlak Stoneleaf舊譯失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
十六個catalog與59個skills實體，88欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
繁英共176次顯示、198次搜尋、300次寬度核對。
四張320原圖直接檢視，均定位Arlak Stoneleaf取得列。
88個綁定以HTTP原字節比對public與dist。
六個HTTP資料包與當前產物一致。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言包及英文資料包保持原字節。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins29868、adaptations83371。
前態錨定248封存及根外五份原件。
十一階段收據連續綁定執行前後輸入。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審81988字段，仍有51892字段待審。
已審不同英文11986段；仍有未審出現的不同英文30844段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；來源疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
