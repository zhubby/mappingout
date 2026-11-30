# 第244輪：首部曲五項任務與接取地點

本輪閱讀五段完整英文與30欄。
30個新owner；30欄改文、零欄原譯保持。
skills30欄，沒有catalog欄或舊owner遷移。
289份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| The Hot Springs Murders (Nebo Terrace) | 溫泉殺人事件（尼伯山丘） | 6 |
| The Lost Princess (Fishermen's Haven) | 失蹤的公主（漁人避風港） | 6 |
| The Price of Steel (Silverwood) | 鋼鐵的價值（銀樹） | 6 |
| The Royal Papers (Fishermen's Haven) | 王室記錄（漁人避風港） | 6 |
| The Undead Hordes (Beetletun) | 不死族群（甲蟲鎮） | 6 |

五任務與四地點均採固定直接中文名稱。
尼伯山丘、銀樹為探索區域。
漁人避風港、甲蟲鎮為據點。
溫泉殺人事件在尼伯山丘接取，不改成卑爾根溫泉。
失蹤的公主、王室記錄均在漁人避風港接取。
世紀神殿與魟魚湖濱是目標地，不替代接取據點。
鋼鐵的價值在銀樹接取；怨言瀑布是後續對話與領獎地。
不死族群在甲蟲鎮接取，不改成瞭望塔海岸。
Royal Scribe's Papers是物品，不替代王室記錄任務名。
30改文欄保留舊譯搜尋別名，OpenCC字形重算。

## 品質自查與待審界限

30技能完整取得章節、前兩行與下一節已讀。
17個新技能窗口直接閱讀；十三同文技能窗口引用前輪。
五任務與四地點全文已讀。
39英文窗口1412行與18中文窗口160行已核讀。
16個新中文窗口直接閱讀；兩個同文窗口引用前輪。
39英文快照均核固定雜湊，沒有缺頁。
30欄key、原譯、owner、引用及兩hash已讀。
142條中文匹配與15個標題命中已讀。
首次輸出截斷的63至65索引已單獨補讀。
達雷西海濱普通敵群的the undead hordes不作任務名。
中文歷史捕捉前置不當作當前遊戲條件。
溫泉殺人事件第74行科瑞塔戰爭中斷保持待審。
失蹤的公主第65行同時接取與暗示先後、第66行標記異常待審。
鋼鐵的價值第39行偵察兵無須存活、第75至76行對話跳過待審。
王室記錄第30行護衛無須擊殺與另一路徑待審。
不死族群第86至91行波次、代殺與NPC存活條件待審。
新來源reforgedmode金幣差異保持待審。
前輪Locate Jinzo桑泉谷一欄保持原譯與零owner。
只批准所選五段完整取得句的任務與接取地點身份。
授技時點、職業、前置、玩法、模式與獎勵待審。

## 驗證

採納前繁中紅測在The Hot Springs Murders舊譯失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
30個skills實體，30欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
繁英共60次顯示、30次搜尋、120次寬度核對。
兩張320原圖直接檢視，均定位The Hot Springs Murders取得列。
30個綁定以HTTP原字節比對public與dist。
三個HTTP資料包與當前產物一致。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中skills及重算sw.js。
其他語言包及英文資料包保持原字節。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins29910、adaptations83163。
前態錨定243封存及根外五份原件。
十一階段收據連續綁定執行前後輸入。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審81780字段，仍有52100字段待審。
已審不同英文11944段；仍有未審出現的不同英文30886段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；來源疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
