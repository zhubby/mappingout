# 第232輪：首領取得身份與地監樓層

本輪閱讀七段完整英文與38欄。
38個新owner；26欄改文、12欄原譯保持。
catalog六欄、skills32欄，沒有舊owner遷移。
277份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Charr Prison Guard (Warband of Brothers, level 1) | Charr Prison Guard（戰爭軍團之友，第1層） | 2 |
| Charr Prison Guard (Warband of Brothers) | Charr Prison Guard（戰爭軍團之友） | 6 |
| Cursed Brigand (Shards of Orr) | Cursed Brigand（歐爾殘跡） | 6 |
| Flesheater (Rragar's Menagerie) | Flesheater (拉喀的牢籠) | 6 |
| Frazar Frostfur (Against the Charr) | Frazar Frostfur（對抗夏爾） | 6 |
| Gloop (Ooze Pit) | 古魯普 (烏茲地窖) | 6 |
| Gorlos Skinflayer (Heart of the Shiverpeaks) | Gorlos Skinflayer（席娃山脈之心） | 6 |

Charr Prison Guard採首領消歧頁93506/r2735387。
infobox姓名與顯示連結證首領身份，排除普通怪物。
明列level 1的兩欄譯第1層，不譯1級。
其他六欄不新增樓層；原句的資訊範圍保持。
Charr、Cursed、Frazar及Gorlos保留完整英文姓名。
移除未證實的逐詞中文姓名。
Gloop由15867/r28368第24行直接對照古魯普。
Flesheater及古魯普的姓名、括號與地點逐字保持。
Cursed首領頁列during Lost Souls，原取得句未列。
該出現條件保持待審，不加入本輪文字。
26改文欄保留舊譯搜尋別名，OpenCC字形重算。

## 品質自查與待審界限

28技能完整取得章節、前兩行與下一節已讀。
13個新技能窗口直接閱讀；15個同文技能引用前輪。
六首領及三個新地點或任務全文已讀。
三個同文場景全文引用前輪原件。
40英文快照均核固定雜湊，沒有缺頁。
1722英文窗口行與150中文窗口行已核讀。
四個新中文身份窗口均直接閱讀。
38欄key、原譯、owner、引用及兩hash已讀。
22條中文匹配只作身份掃描；周邊歷史機制不獲批准。
三角連結只證首領與技能配對，不證中文姓名。
只批准所選完整取得句的姓名、場景及明列樓層。
未批准機制、數值、解鎖、出現、獎勵或期間條件。
Avarr、Shons、Waray、Spider Matriarch、Dazehl及其他來源疑點保持待審。

## 驗證

採納前只跑繁中紅測，在Charr首領樓層舊譯失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
六個catalog與28個skills實體，38欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
繁英共76次完整文字顯示、70次搜尋通過。
34實體共136次1440與320寬度核對通過。
四張320原圖直接檢視，均定位Charr首領取得列。
38個綁定以HTTP原字節比對public與dist。
六個HTTP資料包保持與當前產物一致。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言包及英文資料包保持原字節。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins29981、adaptations82738。
前態錨定231封存及根外五份原件。
十一階段收據連續綁定執行前後輸入。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審81353字段，仍有52527字段待審。
已審不同英文11875段；仍有未審出現的不同英文30958段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；來源疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
