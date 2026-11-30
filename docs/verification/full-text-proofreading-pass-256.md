# 第256輪：十八NPC與十七地點身份

本輪閱讀十八段完整英文與39欄。
39個新owner；39欄改文、零欄原譯保持。
catalog7欄與skills32欄；沒有舊owner遷移。
301份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Henge Guardian (Aurora Glade) | 聖地守護者（歐若拉林地） | 2 |
| Hepp Bilespitter (Bloodstone Fen) | 吐沫者黑普（血石沼澤） | 1 |
| Hessper Sasso (Thirsty River) | Hessper Sasso（乾枯河流） | 3 |
| Hew Gruntruck (Watchtower Coast) | Hew Gruntruck（瞭望塔海岸） | 4 |
| Hojanukun Mindstealer (Garden of Seborhin) | Hojanukun Mindstealer（希伯欣花園） | 2 |
| Hops Flameinator (Talmark Wilderness) | Hops Flameinator（突馬克荒地） | 3 |
| Horm Frostrider (The Wilds) | Horm Frostrider（荒原） | 2 |
| Hormak Ironcurse (Ice Caves of Sorrow) | 鐵咒浩馬克（悲傷冰谷） | 2 |
| Hoss Rainswell (The Falls) | 雨源浩斯（陷落區） | 2 |
| Hukhrah Earthslove (Mount Qinkai) | Hukhrah Earthslove（今凱山） | 2 |
| Huma Cleansinghoof (Ettin's Back) | Huma Cleansinghoof（雙頭怪隱匿地） | 2 |
| Hussar Ironfeast (Traveler's Vale) | 食鐵哈薩（旅人谷） | 1 |
| Hyl Thunderwing (Mineral Springs) | 雷翼合爾（礦物泉源） | 2 |
| Ice Beast (Mineral Springs) | 冰獸（礦物泉源） | 4 |
| Ice Drake (Borlis Pass) | Ice Drake（柏里斯通道） | 1 |
| Igmon Quivcaver (Diessa Lowlands) | Igmon Quivcaver（底耶沙低地） | 1 |
| Ijan the Cursed (Gates of Kryta) | 詛咒者奸（科瑞塔之門） | 3 |
| Inallay Splintercall (Morostav Trail) | Inallay Splintercall（摩洛神秘通道） | 2 |

聖地守護者、吐沫者黑普、鐵咒浩馬克採直接中文姓名。
雨源浩斯、食鐵哈薩、雷翼合爾、冰獸與詛咒者奸採直接中文姓名。
其餘十位NPC保留完整英文姓名。
Ice Drake維持完整英文，不以冰龍獸合併Whiskar Featherstorm。
七合作任務與十探索區域分開。
科瑞塔之門採16745與16746直接中文任務名。
科瑞塔關所留局部別名，不覆蓋中央術語。
歐若拉林地名稱保持，補直接中文任務引用。
兩處只改本輪canonical survey；中央術語保持。
雙頭怪隱匿地採模板408；旅者隱匿第錯字不覆蓋。
The Falls採探索區，不混同名NPC與landmark。
39改文欄保留舊譯搜尋別名，OpenCC字形依固定算法重算。

## 品質自查與待審界限

30技能完整取得章節、前兩行與下一節已讀。
八新技能窗口直接閱讀；22同文技能窗口引用前輪。
十八NPC與十七地點身份已核。
24個NPC及地點全文直接閱讀；11同文地點全文引用。
65英文窗口3798行與73中文窗口1465行已核讀。
英文32新窗口1396行；33同文引用窗口。
34新中文窗口962行；39同文中文窗口引用前輪。
68中文全文含66非空全文與兩空快照；五摘錄分開。
6269與18382為空快照；不作正文證據。
最初5702行中文計畫保留；不宣稱全部已讀。
旅者18160窗口索引[0,561)全讀。
窗口索引不等於原文連續行號。
72同文引用核固定雜湊、窗口與快照。
39欄key、原譯、owner、引用及hash已讀。
443條中文匹配、54標題命中及35術語已讀。
掃描第188至216筆截斷後已補讀。
Ice Drake154736/r2594437第28行列替代首領。
Borlis12032/r2729947第129及187行支持替代身份。
中文4612/r28718第51與53行混寫不採。
Gates12284/r2729953為合作任務。
中文16745/r29178第54行與16746/r26757第17行支持科瑞塔之門。
Aurora12183/r2741937為合作任務。
中文16745第22行與16746第53行支持歐若拉林地。
Henge死亡即完成與三敵全滅觸發差別待審。
Henge過場與捕捉時點保持待審。
Hew與Gack共用點、Hops可選出現及重進路線待審。
Hojanukun任務排除、Horm談判bonus與Hoss職業歷史待審。
Huma與Edmi共用點、Hussar五首領共用點與非肉身待審。
Hyl六點與Defend固定點、Ice Beast灌注與任務排除待審。
Igmon六首領共用與單區數量保持待審。
Borlis火把門炸藥bonus、Whiskar替代與同伴完成異常待審。
Diessa任務spawn、伏敵及八人路線保持待審。
Mineral洞穴、掉落、清圖與任務替代保持待審。
Mount通路、賞金與Oni伏敵保持待審。
Talmark地形與生成、Traveler任務spawn與舊捕捉前置待審。
三份來源引用已固定複製；原雜湊保持。
引用完整性v2核72直接窗口與18份主代理收據。
首版不識第245輪newNpcAndMissionWindowsRead的失敗原件保留。
v2讀既有欄位，不增加或改寫歷史閱讀收據。
第240輪中文直接窗口數未分列；限制保留。
兩版腳本、兩版報告與完整性交接原件保留。
完整性檢查不提供獨立語義複審或人工批准。
前輪Locate Jinzo桑泉谷一欄保持原譯與零owner。
只批准十八段完整取得句的NPC姓名與地點身份。
職業、前置、玩法、出現、捕捉、模式、數值及獎勵待審。

## 驗證

採納前繁中紅測在Hessper Sasso舊譯失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
七個catalog與30個skills實體，39欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
繁英共78次顯示、150次搜尋、148次寬度核對。
四張320原圖直接檢視。
catalog定位Hessper Sasso；skills定位Henge Guardian。
39個綁定以HTTP原字節比對public與dist。
六個HTTP資料包與當前產物一致。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言包及英文資料包保持原字節。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins29742、adaptations83706。
前態錨定255封存及根外五份原件。
十一階段收據連續綁定執行前後輸入。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審82323字段，仍有51557字段待審。
已審不同英文12112段；仍有未審出現的不同英文30718段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；來源疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
