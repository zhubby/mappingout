# 第228輪：首領取得姓名與固定地點

本輪閱讀六段47欄，採納五段40欄。
40個新owner、40欄改文；Avarr七欄保持待審。
catalog五欄、skills35欄，沒有舊owner遷移。
273份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Ancient Ooze (Ooze Pit) | Ancient Ooze（烏茲地窖） | 7 |
| Asterius the Mighty (Varajar Fells) | Asterius the Mighty（維拉戛陣地） | 8 |
| Borrguus Blisterbark (Sacnoth Valley) | 風吼 柏格斯 (聖諾谷) | 7 |
| Gordam Griefgiver (Against the Charr) | Gordam Griefgiver（對抗夏爾） | 8 |
| Taameh the Frigid (Bjora Marches) | Taameh the Frigid（碧拉邊境） | 10 |

Ancient Ooze、Asterius the Mighty保留完整英文姓名。
Gordam Griefgiver、Taameh the Frigid保留完整英文姓名。
四個中文姓名缺直接標籤，移除未證實的逐詞譯文。
三角符號只證首領與技能配對，不證中文姓名。
Borrguus採固定風吼 柏格斯，保留姓名空格。
16742/r29001第26行及16743/r27175第24行直接對照。
四個地點及原任務名採固定英文連結對照。
Against the Charr仍指對抗夏爾任務場景。
不替換成Grothmar Wardowns探索區。
原文沒有期間或進度條件，不增加。
40改文欄保留舊譯搜尋別名，OpenCC字形重算。

## 品質自查與待審界限

34技能完整取得章節、前兩行與下一節已核讀。
31個新技能窗口直接閱讀，三個同文引用前輪原件。
六首領、五地點與一任務頁全文已讀。
46英文快照均核固定雜湊，沒有缺頁。
1888英文窗口行與189中文窗口行已核讀。
六個新中文窗口均直接閱讀。
47欄key、原譯、owner、引用及兩hash已讀。
41條中文匹配已作身份掃描；周邊歷史機制不獲批准。
只批准所選完整取得句的姓名及地點或原任務身份。
未批准機制、數值、解鎖、出現、獎勵或期間條件。
Avarr the Fallen完整七欄保持原譯及未審owner。
16127/r26239第344行寫亞加摩瑞因。
18160/r37960第883行寫亞加摩瑞恩。
Jaga Moraine兩種拼寫另案核實，不靜默選字。
Imuk、Jiao、Scorch及第215輪來源疑點保持待審。

## 驗證

採納前只跑繁中紅測，在Ancient Ooze取得句失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
五個catalog與28個skills實體，40欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
繁英共80次完整文字顯示、60次搜尋通過。
33實體共132次1440與320寬度核對通過。
四張320原圖直接檢視，均定位Ancient Ooze取得列。
40個綁定以HTTP原字節比對public與dist。
六個HTTP資料包保持與當前產物一致。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言包及英文資料包保持原字節。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins30005、adaptations82587。
前態錨定227封存及根外五份原件。
十一階段收據連續綁定執行前後輸入。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審81202字段，仍有52678字段待審。
已審不同英文11851段；仍有未審出現的不同英文30982段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；來源疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
