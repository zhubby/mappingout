# 第243輪：首部曲八項任務與同名任務章節

本輪閱讀八段完整英文與50欄。
50個新owner；50欄改文、零欄原譯保持。
skills50欄，沒有catalog欄或舊owner遷移。
288份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Blood And Smoke (Ettin's Back) | 熱血與謎團（雙頭怪隱匿地） | 6 |
| Dropping Eaves (Ettin's Back) | 掉落的屋簷（雙頭怪隱匿地） | 6 |
| Eye For Profit (Druid's Overlook) | 無價的眼睛（德魯伊高地） | 6 |
| Helping the Dwarves (Yak's Bend) | 支援矮人（犛牛村） | 7 |
| Hungry Devourer (Beacon's Perch) | 饑餓的蠍子（畢肯高地） | 6 |
| Mysterious Message (Druid's Overlook) | 機密信息（德魯伊高地） | 6 |
| The Deserters (Beacon's Perch) | 叛徒（畢肯高地） | 6 |
| The False Gods (Temple of the Ages) | 假神（世紀神殿） | 7 |

八任務與五地點均採固定直接中文名稱。
雙頭怪隱匿地為探索區域；另四處為據點。
首部曲Mysterious Message由Envoy Ero在德魯伊高地接取。
Nightfall同名任務由Lonai在Sunspear Sanctuary接取。
首部曲採14270/r2729202，另一章節22947/r2722997留證。
機密信息採4808/r6612；舊譯機密資訊保留搜尋。
Blood And Smoke採6011/r8796的熱血與謎團。
4867/r6729小寫and模板的鮮血與迷團保留變體證據。
世紀神殿不套用旅者歷程的辛庫走廊錯誤顯示。
50改文欄保留舊譯搜尋別名，OpenCC字形重算。

## 品質自查與待審界限

48技能完整取得章節、前兩行與下一節已讀。
34個新技能窗口直接閱讀；十四同文技能窗口引用前輪。
八任務、五地點與另一章節同名任務全文已讀。
62英文窗口2141行與26中文窗口77行已核讀。
62英文快照均核固定雜湊，沒有缺頁。
補入同名任務兩頁，補頁前原調查保留。
50欄key、原譯、owner、引用及兩hash已讀。
296條中文匹配與24個標題命中已核讀。
前200條直接讀；後96條含59新正文與37條已讀同文。
37條同文逐字相等並以正文雜湊綁定。
中文歷史捕捉前置不當作當前遊戲條件。
Helping第58行接受任務授技與副職循環保持待審。
Hungry的Joe存活、卡住與超額肉消耗異常待審。
Dropping不可攻擊與對話完成條件保持待審。
Blood先取Bloody Heart的路線順序保持待審。
Eye不必與Grahm交談的條件保持待審。
Mysterious的Alari存活與劇情順序警示保持待審。
False Gods無須擊殺護衛與掉落異常保持待審。
前輪Locate Jinzo桑泉谷一欄保持原譯與零owner。
只批准所選八段完整取得句的任務、章節與地點身份。
授技時點、職業、前置、玩法、模式與獎勵待審。

## 驗證

採納前繁中紅測在Blood And Smoke舊譯失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
48個skills實體，50欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
繁英共100次顯示、48次搜尋、192次寬度核對。
兩張320原圖直接檢視，均定位Blood And Smoke取得列。
50個綁定以HTTP原字節比對public與dist。
三個HTTP資料包與當前產物一致。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中skills及重算sw.js。
其他語言包及英文資料包保持原字節。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins29915、adaptations83133。
前態錨定242封存及根外五份原件。
十一階段收據連續綁定執行前後輸入。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審81750字段，仍有52130字段待審。
已審不同英文11939段；仍有未審出現的不同英文30891段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；來源疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
