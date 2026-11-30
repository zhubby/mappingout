# 第250輪：十八首領與十七地點身份

本輪閱讀十八段完整英文與72欄。
72個新owner；72欄改文、零欄原譯保持。
catalog15欄與skills57欄；沒有舊owner遷移。
295份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Bohdalz the Furious (Vehtendi Valley) | Bohdalz the Furious（巍天帝峽谷） | 4 |
| Bosun Mohrti (Marga Coast) | Bosun Mohrti（馬加海岸） | 4 |
| Bramblehash (Sage Lands) | 刺藤之心（賢者領地） | 4 |
| Brood Warden (Arachni's Haunt) | Brood Warden（奧拉克妮的棲息地） | 4 |
| Brrrr Windburn (Talus Chute) | 火焰牙布勒（碎石坡道） | 4 |
| Buhon Icelord (The Floodplain of Mahnkelon) | Buhon Icelord（曼克隆氾濫平原） | 4 |
| Captain Denduru (Consulate Docks) | Captain Denduru（領事館碼頭） | 4 |
| Captain Mhedi (Barbarous Shore) | Captain Mhedi（野蠻河岸） | 4 |
| Ceru Gloomrunner (Iron Mines of Moladune) | Ceru Gloomrunner（莫拉登礦山） | 4 |
| Chrysos the Magnetic (Thunderhead Keep) | Chrysos the Magnetic（雷雲要塞） | 4 |
| Chunk Clumpfoot (Lornar's Pass) | Chunk Clumpfoot（洛拿斯通道） | 4 |
| Clobberhusk (Lornar's Pass) | Clobberhusk（洛拿斯通道） | 4 |
| Cootle Sizzlehorn (Prophet's Path) | Cootle Sizzlehorn（先知之路） | 4 |
| Crystal Ettin (Bloodstone Caves) | Crystal Ettin（血石洞） | 4 |
| Cyss Gresshla (Dunes of Despair) | Cyss Gresshla（絕望沙丘） | 4 |
| Dabineh Deathbringer (Sunward Marches) | Dabineh Deathbringer（向陽邊境） | 4 |
| Durnar Skullcracker (The Frost Gate) | Durnar Skullcracker（寒霜之門） | 4 |
| Enadiz the Hardheaded (Arkjok Ward) | Enadiz the Hardheaded（阿爾科監禁區） | 4 |

刺藤之心與火焰牙布勒採直接中文姓名。
其餘十六位首領保留完整英文姓名。
Bohdalz、Chunk與Clobberhusk等姓名機器誤譯改回英文。
Buhon地點改為曼克隆氾濫平原。
領事館碼頭與寒霜之門採直接中文任務名稱。
兩任務名只補局部canonical survey；中央術語保持。
寒霜之門不沿用據點後綴；舊整句保留搜尋。
五合作任務、兩地監與十探索區域分開。
72改文欄保留舊譯搜尋別名，OpenCC字形重算。

## 品質自查與待審界限

46技能完整取得章節、前兩行與下一節已讀。
16新技能窗口直接閱讀；30同文技能窗口引用前輪。
十八首領與十七地點身份已核。
25個NPC及地點全文直接閱讀；十同文地點全文引用。
81英文窗口4170行與41中文窗口1064行已核讀。
24新中文窗口直接閱讀；17同文中文窗口引用前輪。
35非空中文頁全文、一空快照與五摘錄分開。
最初5768行中文計畫保留；不宣稱全部已讀。
57同文引用核固定雜湊、窗口與快照，沒有缺頁。
72欄key、原譯、owner、引用及hash已讀。
420條中文匹配、27標題命中及35術語已讀。
領事館碼頭5209/r2742302為合作任務。
Captain Denduru29525/r2605150第11行對照任務。
中文16128/r26235第87行直接命名領事館碼頭。
16745/r29178第24行與16746/r26757第55行交叉確認。
寒霜之門12260/r2729948為合作任務。
Durnar17696/r2625359第12行對照任務。
中文376導向17827/r28678據點，不替代任務名稱。
16745第71行與16746第34行支持寒霜之門任務名。
中文18385/r36642血石洞為空快照，不提供正文證據。
16127/r26239第124行直接支持血石洞名稱。
旅者18160的Sage Lands與Prophet錯誤錨文字保留。
直接模板402與416支持賢者領地及先知之路。
Bohdalz任務排除、傷害時序與路線保持待審。
Brrrr、Ceru、Chrysos與Durnar共用出現點保持待審。
Brood與Crystal樓層、任務及掉落保持待審。
Mhedi大群、過量引敵與捕捉保持待審。
Clobberhusk重進、共用點及普通怪替代保持待審。
Cootle與Cyss共用點及不出現保持待審。
Dabineh路線、任務不出現及雙捕捉保持待審。
阿爾科門檻、洛拿斯資格與待研究條件保持待審。
先知之路任務與異常、賢者領地任務與伏敵待審。
向陽任務排除、寒霜動畫與異常、巍天帝機率待審。
canonicalize模板空白assert失敗原件與修正版保留。
兩份可變來源引用已固定複製；原雜湊保持。
前輪Locate Jinzo桑泉谷一欄保持原譯與零owner。
只批准十八段完整取得句的NPC姓名與地點身份。
職業、前置、玩法、出現、捕捉、模式、數值及獎勵待審。

## 驗證

採納前繁中紅測在Bohdalz the Furious舊譯失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
十五個catalog與46個skills實體，72欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
繁英共144次顯示、198次搜尋、244次寬度核對。
四張320原圖直接檢視，均定位Bohdalz取得列。
72個綁定以HTTP原字節比對public與dist。
六個HTTP資料包與當前產物一致。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言包及英文資料包保持原字節。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins29850、adaptations83443。
前態錨定249封存及根外五份原件。
十一階段收據連續綁定執行前後輸入。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審82060字段，仍有51820字段待審。
已審不同英文12004段；仍有未審出現的不同英文30826段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；來源疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
