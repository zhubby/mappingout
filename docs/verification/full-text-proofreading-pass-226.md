# 第226輪：訓練師姓名與地點取得身份

本輪核對六段完整英文與78欄。
78個新owner；25改文、53欄原譯保持。
本輪只有skills欄位，沒有catalog候選。
271份舊proof原字節保持，沒有舊owner遷移。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Baram (Kodash Bazaar) | Baram（庫丹西市集廣場） | 12 |
| Avena (Maguuma Stade) | 阿維娜 (梅古瑪叢林) | 14 |
| Captain Greywind (North Kryta Province) | 格雷溫軍官 (科瑞塔北部) | 13 |
| Harnil (Marhan's Grotto) | 哈爾尼 (馬翰洞穴) | 13 |
| Mazzim (Fishermen's Haven) | Mazzim（漁人避風港） | 13 |
| Taltosh (Grendich Courthouse) | 托爾特斯 (葛蘭迪法院) | 13 |

Baram保留完整英文；地名採庫丹西市集廣場。
8907/r2637784第71行直接列Baram為訓練師。
16789/r27923第3行以固定英文連結對照地名。
Kodash Bazaar與The Kodash Bazaar依同城NPC交叉確認。
Mazzim缺直接中文姓名，移除未證實的馬齊姆。
6885/r2727439第33行列Mazzim為訓練師。
中文歷史表只有Mazzim模板呼叫，不證中文姓名。
Avena、Captain Greywind、Harnil、Taltosh採直接模板。
四段53欄字詞與標點逐字保持。
Maguuma Stade採固定梅古瑪叢林，不自行改譯。
科瑞塔北部包含阿斯卡隆移民區，保留原句範圍。
中文歷史表不把地點縮小為移民區。
原文沒有場景標籤、期間或進度限制，不增加。
25改文欄保留舊譯搜尋別名，OpenCC字形重算。

## 品質自查與待審界限

72技能取得章節、前兩行與下一節已讀。
六個地點身份及NPC配對窗口已讀。
78英文與11中文快照均核固定雜湊。
1712英文窗口行與127中文窗口行均已讀。
78欄key、原譯、owner、引用及兩hash已讀。
222條中文名稱匹配只作掃描，未聲稱逐條讀完。
六個固定NPC英文頁缺失，不聲稱讀過缺頁。
取得章節與地點NPC清單交叉確認配對。
初版漏列The Kodash Bazaar頁，保留原件及標題解消。
只批准所選完整取得句的姓名與地點。
中文歷史技能表、機制、數值與解鎖條件不在批准範圍。
Imuk、Jiao、Scorch及第215輪來源疑點保持待審。

## 驗證

採納前只跑繁中紅測，在Baram完整取得句失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
72個skills實體與78欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
繁英共156次完整文字顯示、28次搜尋通過。
72實體共288次1440與320寬度核對通過。
兩張skills的320原圖直接檢視，均定位Baram目標列。
78個綁定以HTTP原字節比對public與dist。
六個HTTP資料包保持與當前產物一致。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中skills及重算sw.js。
繁中catalog保持原字節；其他語言包保持。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins30016、adaptations82481。
前態錨定225封存及根外五份原件。
十一階段收據連續綁定執行前後輸入。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審81096字段，仍有52784字段待審。
已審不同英文11840段；仍有未審出現的不同英文30993段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；來源疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
