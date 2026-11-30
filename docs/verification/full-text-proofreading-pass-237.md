# 第237輪：六首領英文姓名與任務場景

本輪閱讀六段完整英文與36欄。
36個新owner；36欄改文、零欄原譯保持。
catalog六欄、skills30欄，沒有舊owner遷移。
282份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Acolyte of Melandru (Marga Coast) | Acolyte of Melandru（馬加海岸） | 6 |
| Hamlen the Fallen (The Ruptured Heart) | Hamlen the Fallen（破裂之心） | 6 |
| Lieutenant Shagu (Barbarous Shore) | Lieutenant Shagu（野蠻河岸） | 6 |
| Overseer Boktek (Kodonur Crossroads) | Overseer Boktek（Kodonur Crossroads） | 6 |
| Ranshek, Carrion Eater (Moddok Crevice) | Ranshek, Carrion Eater（摩多克裂縫） | 6 |
| Selwin the Fervent (Sanctum Cay) | Selwin the Fervent（神聖沙灘） | 6 |

六姓名完整英文；三角連結與模板不證中文姓名。
Acolyte of Melandru是首領，不沿用錯位句法。
Kodonur中文作科登諾入口及科登諾路口。
保留英文Kodonur Crossroads，中文用字保持待審。
Kodonur、Moddok及Sanctum Cay均核合作任務身份。
不混同名哨站或探索區。
Shagu頁列The Foolhardy Father啟用時不出現。
原取得句未列；該任務條件保持待審。
Moddok任務頁另列擊殺昆蟲首領影響獎勵的警告。
該警告保持待審，不加入原取得句。
36改文欄保留舊譯搜尋別名，OpenCC字形重算。

## 品質自查與待審界限

21技能完整取得章節、前兩行與下一節已讀。
九新技能窗口直接閱讀；12同文窗口引用前輪。
六首領與五新場景全文已讀；一同文場景引用前輪。
33英文窗口1799行與六中文窗口172行已核讀。
33英文快照均核固定雜湊，沒有缺頁。
36欄key、原譯、owner、引用及兩hash已讀。
124條中文匹配及姓名頁標題掃描已讀。
中文Shagu頁仍用完整英文姓名。
只批准所選完整取得句的英文姓名與場景身份。
機制、數值、出現、任務、解鎖、獎勵及樓層待審。
Kodonur用字、Shagu任務與Moddok警告另案核實。

## 驗證

採納前繁中紅測在Acolyte of Melandru舊譯失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
六catalog及21個skills實體，36欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
繁英共72次顯示、66次搜尋、108次寬度核對。
四張320原圖直接檢視，均定位Acolyte取得列。
36個綁定以HTTP原字節比對public與dist。
六個HTTP資料包與當前產物一致。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言包及英文資料包保持原字節。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins29953、adaptations82915。
前態錨定236封存及根外五份原件。
十一階段收據連續綁定執行前後輸入。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審81530字段，仍有52350字段待審。
已審不同英文11900段；仍有未審出現的不同英文30930段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；來源疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
