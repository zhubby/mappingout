# 第241輪：首部曲六項任務與探索區域

本輪閱讀六段完整英文與43欄。
43個新owner；43欄改文、零欄原譯保持。
skills43欄，沒有catalog欄或舊owner遷移。
286份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Caravan in Trouble (Eastern Frontier) | 商隊的麻煩（東方邊境） | 7 |
| Graven Images (North Kryta Province) | 雕刻的圖文（科瑞塔北部） | 6 |
| Helping the People of Ascalon (Old Ascalon) | 幫助阿斯卡隆居民（舊阿斯卡隆） | 8 |
| Supplies for the Duke (Old Ascalon) | 援助公爵（舊阿斯卡隆） | 7 |
| The Ascalon Settlement (North Kryta Province) | 阿斯卡隆移民區（科瑞塔北部） | 8 |
| The Last Hog (North Kryta Province) | 最後的冠軍豬（科瑞塔北部） | 7 |

六任務與三地點均採固定直接中文模板。
東方邊境、舊阿斯卡隆與科瑞塔北部為探索區域。
The Ascalon Settlement任務與Ascalon Settlement地點分開。
Caravan在東方邊境接取；不以麻點平原目的地替代。
商隊的麻煩採498/r4494；正文額外大字不取代模板名。
Helping頁名與技能鏈的小寫the保留固定英文身份。
43改文欄保留舊譯搜尋別名，OpenCC字形重算。

## 品質自查與待審界限

36技能完整取得章節、前兩行與下一節已讀。
28個新技能窗口直接閱讀；八同文技能窗口引用前輪。
六任務與三探索區域全文直接閱讀。
45英文窗口1775行與21中文窗口247行已核讀。
45英文快照均核固定雜湊，沒有缺頁。
43欄key、原譯、owner、引用及兩hash已讀。
147條中文匹配與17個標題命中已讀。
Scavengers兩命中是子字串，不作所選任務名。
科瑞塔北部採直接模板；柯字保留歷史別字界限。
Caravan的Laris死亡與重新領獎例外保持待審。
Graven夢魘波次及不傷Ithimar玩法保持待審。
Supplies的Supply Bearer存活及進區確認待審。
Settlement的Devona存活、前置與Wintersday條件待審。
Last Hog的科瑞塔戰爭審問後重新進區條件待審。
Helping的前置與六職業獎勵保持待審。
新來源reforgedmode金幣差異不在身份校對範圍。
前輪Locate Jinzo桑泉谷一欄保持原譯與零owner。
只批准所選六段完整取得句的任務與探索區域身份。
授技時點、職業、前置、玩法、模式與獎勵待審。

## 驗證

採納前繁中紅測在Caravan in Trouble舊譯失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
36個skills實體，43欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
繁英共86次顯示、36次搜尋、144次寬度核對。
兩張320原圖直接檢視，均定位Caravan取得列。
43個綁定以HTTP原字節比對public與dist。
三個HTTP資料包與當前產物一致。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中skills及重算sw.js。
其他語言包及英文資料包保持原字節。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins29928、adaptations83051。
前態錨定240封存及根外五份原件。
十一階段收據連續綁定執行前後輸入。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審81668字段，仍有52212字段待審。
已審不同英文11926段；仍有未審出現的不同英文30904段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；來源疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
