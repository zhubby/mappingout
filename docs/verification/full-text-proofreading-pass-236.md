# 第236輪：三訓練師中文姓名與取得地點

本輪新增30個catalog欄的校對綁定。
三段完整英文共213個出現；183個既有owner保持。
30欄只修正空格與括號，不更改姓名或地點。
281份舊proof原字節保持，沒有舊owner遷移。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 | 既有欄位 |
|---|---|---:|---:|
| Libeh (Command Post) | 利貝（指揮所） | 10 | 62 |
| Pikin (Kamadan, Jewel of Istan) | 派金（卡瑪丹‧艾斯坦之鑽） | 10 | 61 |
| Shiloh (Sunspear Great Hall) | 席隆（日戟大會堂） | 10 | 60 |

利貝與指揮所由16853/r27918第3行直接支持。
派金由16834/r27925第3行直接支持。
完整卡瑪丹‧艾斯坦之鑽由17810/r28632全文支持。
席隆與日戟大會堂由16811/r27924第3行直接支持。
第13輪三條reason、183個綁定與譯文原字節保持。
Libeh需完成Building the Base: Prisoners of War才出現。
Pikin及Shiloh頁另列日戟階級條件。
原取得句未列這些條件；本輪保持待審。
30改文欄保留舊譯搜尋別名，OpenCC字形重算。

## 品質自查與待審界限

十技能完整取得章節、前兩行與下一節已讀。
三訓練師與三場景全文已讀。
16英文窗口772行與四中文全文220行已核讀。
30新欄的key、原譯、owner、引用及兩hash已讀。
41條中文匹配只作身份掃描。
另133技能快照只驗固定雜湊，不重新授予語義批准。
149英文快照與183既有owner逐項核完整性。
只批准所選訓練師姓名及地點。
機制、數值、技能正文、任務、階級與解鎖保持待審。

## 驗證

採納前繁中紅測在利貝舊括號失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
十catalog及143個skills實體，213欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
繁英共426次顯示、30次搜尋、612次寬度核對。
四張320原圖直接檢視，均定位利貝取得列。
213個綁定以HTTP原字節比對public與dist。
六個HTTP資料包與當前產物一致。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中catalog及重算sw.js。
skills、其他語言包與英文資料包保持原字節。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins29959、adaptations82879。
前態錨定235封存及根外五份原件。
十一階段收據連續綁定執行前後輸入。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審81494字段，仍有52386字段待審。
已審不同英文11894段；仍有未審出現的不同英文30936段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；來源疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
