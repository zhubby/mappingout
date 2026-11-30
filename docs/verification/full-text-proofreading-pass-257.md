# 第257輪：十八NPC與十七地點身份

本輪閱讀十八段完整英文與50欄。
50個新owner；50欄改文、零欄原譯保持。
catalog13欄與skills37欄；沒有舊owner遷移。
302份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Incetol, Devout of Depths (Rhea's Crater) | Incetol, Devout of Depths（席亞火山口） | 2 |
| Inscribed Guardian (Finding the Bloodstone) | Inscribed Guardian（尋找血石） | 5 |
| Ipillo Wupwup (Witman's Folly) | 益皮洛烏坡烏坡（威特曼的怪異建築） | 3 |
| Irwyn the Severe (Sanctum Cay) | Irwyn the Severe（神聖沙灘） | 1 |
| Issah Sshay (Thirsty River) | 依沙席（乾枯河流） | 4 |
| Jadam Spearspinner (Warband of Brothers) | Jadam Spearspinner（戰爭軍團之友） | 5 |
| Jarimiya the Unmerciful (Vehtendi Valley) | 殘酷 賈里米亞（巍天帝峽谷） | 2 |
| Jedeh the Mighty (Crystal Overlook) | 強者 捷地（水晶高地） | 4 |
| Jerneh Nightbringer (The Floodplain of Mahnkelon) | Jerneh Nightbringer（曼克隆氾濫平原） | 3 |
| Jin, the Purifier (Bukdek Byway) | Jin, the Purifier（巴德克小徑） | 2 |
| Jishol Darksong (Resplendent Makuun) | Jishol Darksong（奢華之城莫肯） | 2 |
| Joknang Earthturner (Bahdok Caverns) | Joknang Earthturner（巴多克洞穴） | 4 |
| Jollen Steelblight (Frozen Forest) | 劣鋼招連（冰凍森林） | 2 |
| Jolo Lighthaunch (Deldrimor Bowl) | Jolo Lighthaunch（戴爾狄摩盆地） | 1 |
| Jonar Stonebender (Ice Caves of Sorrow) | 石工喬那（悲傷冰谷） | 3 |
| Jonk Shuffle (Salt Flats) | 狡猾的竹克（鹽灘） | 2 |
| Jormungand (Drakkar Lake) | Jormungand（卓卡湖） | 2 |
| Josinq the Whisperer (Resplendent Makuun) | Josinq the Whisperer（奢華之城莫肯） | 3 |

益皮洛烏坡烏坡、依沙席、劣鋼招連採直接中文姓名。
殘酷 賈里米亞、強者 捷地、石工喬那與狡猾的竹克採直接中文姓名。
其餘十一位NPC保留完整英文姓名。
Jarimiya採16742/r29001第37行賞金模板姓名。
旅者殘酷 賈米里變體不覆蓋直接模板。
Resplendent Makuun採16128/r26235第319行奢華之城莫肯。
去除顯示換行標記；旅者空格與標點變體不覆蓋。
兩處只補本輪空term；中央術語保持。
三合作任務、兩主線任務與十二探索區域分開。
Finding the Bloodstone採主線任務，不混Bloodstone Caves地監。
Warband of Brothers採主線任務，不混Cathedral of Flames地監。
Bahdok Caverns採探索區，不混Moddok任務。
Sanctum、Thirsty與Ice Caves任務不混同名據點。
50改文欄保留舊譯搜尋別名，OpenCC字形依固定算法重算。

## 品質自查與待審界限

33技能完整取得章節、前兩行與下一節已讀。
13新技能窗口直接閱讀；20同文技能窗口引用前輪。
十八NPC與十七地點身份已核。
23個NPC及地點全文直接閱讀；12同文地點全文引用。
68英文窗口3638行與41中文窗口1089行已核讀。
英文36新窗口1294行；32同文引用窗口。
19新中文窗口691行；22同文中文窗口引用前輪。
36非空中文全文與五摘錄分開；零空快照。
最初5775行中文計畫保留；不宣稱全部已讀。
旅者18160窗口索引[0,459)全讀。
窗口索引不等於原文連續行號。
54同文引用核固定雜湊、窗口與快照。
50欄key、原譯、owner、引用及hash已讀。
375掃描按完全相同text分為279組。
各組保留全部原索引、pageid、revid、行號與hits。
四組範圍全讀；未省略不同文本。
27標題命中及35術語已讀。
Guardian71068/r2321094第29行稱能捕捉但困難。
Finding66649/r2695097第90行稱無法捕捉。
第48行死亡即完成；捕捉衝突保持待審。
不推定過場或捕捉時間窗；Sentry不等於Guardian。
中文16127/r26239第468行只支持尋找血石名稱。
第472行空欄不支持Guardian捕捉。
第472行另列警示證據，不計入主窗口1089行。
Warband66440/r2734501第172行十五秒只指Maultooth。
該捕捉時序不套用Jadam Spearspinner。
原文第170行為二十秒轉場；與第172行分開。
固定原文與中文指明行已補讀；收據原件保留。
14警示陳述已讀；不聲稱83筆證據全部逐欄實讀。
共用出現點、任務排除與Jormungand稀有機率待審。
Jormungand未證實替代說法、隨從復活、掉落與路線待審。
兩份來源引用已固定複製；原雜湊保持。
引用完整性v2核54直接窗口與21份既有閱讀收據。
首版不識第238輪newBossAndPlaceWindowsRead的失敗原件保留。
v2讀既有欄位，不增加或改寫歷史閱讀收據。
第240輪中文直接窗口數未分列；限制保留。
兩版腳本、兩版報告與partial reading原件保留。
完整性檢查不提供獨立語義複審或人工批准。
前輪Locate Jinzo桑泉谷一欄保持原譯與零owner。
只批准十八段完整取得句的NPC姓名與地點身份。
職業、前置、玩法、出現、捕捉、模式、數值及獎勵待審。

## 驗證

採納前繁中紅測在Incetol, Devout of Depths舊譯失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
13個catalog與33個skills實體，50欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
繁英共100次顯示、186次搜尋、184次寬度核對。
四張320原圖直接檢視；兩資料集均定位Incetol取得列。
50個綁定以HTTP原字節比對public與dist。
六個HTTP資料包與當前產物一致。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言包及英文資料包保持原字節。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins29724、adaptations83756。
前態錨定256封存及根外五份原件。
十一階段收據連續綁定執行前後輸入。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審82373字段，仍有51507字段待審。
已審不同英文12130段；仍有未審出現的不同英文30700段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；來源疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
