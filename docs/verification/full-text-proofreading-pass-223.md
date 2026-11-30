# 第223輪：科瑞塔戰爭懸賞姓名與取得身份

本輪核對15段完整英文與87欄。
87個新owner全部改文；catalog15、skills72。
268份舊proof原字節保持，沒有舊owner遷移。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Joh the Hostile (Scoundrel's Rise (War in Kryta)) | 敵意 舟（惡漢山丘〔科瑞塔戰爭〕） | 7 |
| Amalek the Unmerciful (Watchtower Coast (War in Kryta)) | 殘酷者阿莫列克（瞭望塔海岸〔科瑞塔戰爭〕） | 7 |
| Carnak the Hungry (The Black Curtain (War in Kryta)) | 飢餓者卡納克（黑色帷幕〔科瑞塔戰爭〕） | 5 |
| Destor the Truth Seeker (Kessex Peak (War in Kryta)) | 真實追尋者戴斯特（凱席斯山峰〔科瑞塔戰爭〕） | 7 |
| Insatiable Vakar (North Kryta Province (War in Kryta)) | 強欲者瓦卡（科瑞塔北部〔科瑞塔戰爭〕） | 7 |
| Justiciar Amilyn (Kessex Peak (War in Kryta)) | 判官 亞蜜琳（凱席斯山峰〔科瑞塔戰爭〕） | 4 |
| Justiciar Kasandra (D'Alessio Seaboard (explorable area)) | 判官 卡珊卓拉（達雷西海濱〔探索區域〕） | 6 |
| Justiciar Marron (Kessex Peak (War in Kryta)) | 判官 馬隆（凱席斯山峰〔科瑞塔戰爭〕） | 7 |
| Lerita the Lewd (Nebo Terrace (War in Kryta)) | Lerita the Lewd（尼伯山丘〔科瑞塔戰爭〕） | 6 |
| Maximilian the Meticulous (Nebo Terrace (War in Kryta)) | 細心的馬希米連（尼伯山丘〔科瑞塔戰爭〕） | 3 |
| Minea the Obscene (Watchtower Coast (War in Kryta)) | Minea the Obscene（瞭望塔海岸〔科瑞塔戰爭〕） | 6 |
| Sarnia the Red-Handed (North Kryta Province (War in Kryta)) | 染血之手薩妮亞（科瑞塔北部〔科瑞塔戰爭〕） | 5 |
| Teral the Punisher (Kessex Peak (War in Kryta)) | Teral the Punisher（凱席斯山峰〔科瑞塔戰爭〕） | 6 |
| Vess the Disputant (Divinity Coast (explorable area)) | 爭論者 薇絲（神聖海岸〔探索區域〕） | 7 |
| Zaln the Jaded (D'Alessio Seaboard (explorable area)) | 精疲力竭的薩恩（達雷西海濱〔探索區域〕） | 4 |

敵對約翰改為固定標籤敵意 舟。
法官馬龍改為判官 馬隆。
正義卡桑德拉改為判官 卡珊卓拉。
赤手薩尼亞改為染血之手薩妮亞。
十二個中文姓名採17425/r29491懸賞標籤。
十二份英文Wanted任務均以目標NPC交叉確認。
17427/r27144的字詞、順序、空格與譯名差異已記錄。
Vess採爭論者 薇絲；另一快照寫爭論者 伐斯。
Joh、三個Justiciar與Vess保留固定標籤空格。
Lerita、Minea、Teral缺直接中文NPC身份，保留完整英文。
War in Kryta場景與The War in Kryta導引任務分開。
十五句沒有任務期間限制，不增加Wanted、during或only。
87個舊譯逐欄保留搜尋別名，字形依OpenCC重算。

## 品質自查與待審界限

63技能取得章節、前兩行與下一節已讀。
15NPC與12任務全文、9地點及戰爭身份窗口已讀。
99英文與16中文快照均核固定雜湊。
87候選欄的key、原譯、owner、引用及兩hash已讀。
只批准完整取得句的NPC與場景身份。
Imuk雙地點整句兩欄、Jiao兩欄、Scorch兩欄及第215輪疑點保持待審。
中文歷史機制、數值、生成條件與任務獎勵不在批准範圍。

## 驗證

採納前紅測在敵意 舟完整取得句失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
14個catalog與63個skills實體逐個驗收。
87欄逐項顯示；skills核sVersion與卡片模式。
繁英共174次完整文字顯示、180次搜尋通過。
77實體共308次1440與320寬度核對通過。
四張320原圖直接檢視；技能圖定位目標列。
87個綁定以HTTP原字節比對public與dist。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中catalog、skills及重算sw.js。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins30061、adaptations82305。
前態錨定222根封存與有效根外五份原件。
十一階段收據連續綁定執行前後輸入。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審80920字段，仍有52960字段待審。
已審不同英文11795段；仍有未審出現的不同英文31038段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；來源疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
