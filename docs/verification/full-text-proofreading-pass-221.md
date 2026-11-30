# 第221輪：魔像與瑪古斯之石取得身份

本輪核對12段完整英文與73欄取得句。
73個新owner中72改文、1保持；catalog13、skills60。
266份舊proof原字節保持，沒有舊owner遷移。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Corsair Commander (Dajkah Inlet) | Corsair Commander（Dajkah Inlet） | 14 |
| Ashlyn Spiderfriend (Magus Stones) | Ashlyn Spiderfriend（瑪古斯之石） | 7 |
| Bredyss Longstride (Magus Stones) | Bredyss Longstride（瑪古斯之石） | 5 |
| Byndliss Flamecrown (Magus Stones) | Byndliss Flamecrown（瑪古斯之石） | 6 |
| Cairn the Berserker (Divinity Coast (explorable area)) | Cairn the Berserker（神聖海岸〔探索區域〕） | 9 |
| Indestructible Golem (The Elusive Golemancer) | Indestructible Golem（烏拉的實驗室） | 8 |
| Malfunctioning Regulator Golem (Oola's Lab) | Malfunctioning Regulator Golem（烏拉的實驗室〔地監〕） | 8 |
| Skomay Bonehewer (Magus Stones) | Skomay Bonehewer（瑪古斯之石） | 4 |
| Stone Golem (Pockmark Flats, only during The Geomancer's Test) | 石高崙（麻點平原，僅在地法師的考驗期間） | 1 |
| Timberland Guardian (Magus Stones, during Lab Space) | Timberland Guardian（瑪古斯之石，在任務「工廠空間」期間） | 2 |
| Timberland Guardian (Magus Stones, only during Lab Space) | Timberland Guardian（瑪古斯之石，僅在任務「工廠空間」期間） | 4 |
| Veturni Mindsquall (Magus Stones) | Veturni Mindsquall（瑪古斯之石） | 5 |

Corsair Commander不再誤套英雄對戰頭銜。
四職業NPC頁確認Dajkah Inlet挑戰頭目。
通用取得句省略職業，不補職業。
神喚使頁另列普通敵人，不能混用場景。
缺直接中文NPC與地點身份時保留完整英文。
Magus Stones採16127/r26239第420行瑪古斯之石。
18160/r37960同時出現瑪與馬兩種字形，已記錄差異。
中文捕捉頁箭頭只連NPC，不授予中文名字。
五個瑪古斯之石NPC保留完整英文。
Cairn保留英文；神聖海岸明列探索區域。
舊合作任務只供中文地名，不能混成探索區。
The Elusive Golemancer採任務名烏拉的實驗室。
16745/r29178第56行及16746/r26757第19行確認標題。
Oola’s Lab採烏拉的實驗室〔地監〕。
16127/r26239第208行明列地監消歧。
18160/r37960另寫嗚拉實驗室，採直接地監標題。
Lab Space採16127/r26239第429行工廠空間。
during與only during分別保留期間與僅在期間。
石高崙、麻點平原與地法師的考驗原譯保持。
72個舊譯逐欄保留搜尋別名，字形依OpenCC重算。

## 品質自查與待審界限

49技能取得章節、前兩行與下一節已讀。
14NPC與3任務全文、5地點身份與命中窗口已讀。
71英文與11中文快照均核固定雜湊。
73候選欄的key、原譯、owner、引用及兩hash已讀。
Byndliss兩頁等級24與27有差異，本輪不批准等級。
Indestructible Golem的體力衰退敘述有差異，不批准機制。
本輪只批准完整取得句身份與限制。
Jiao兩欄、Scorch兩欄及第215輪三條疑點保持待審。
不從來源疑點推論技能不可捕捉。

## 驗證

採納前紅測在Corsair Commander完整取得句失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
12個catalog與49個skills實體逐個驗收。
73欄逐項顯示；skills核sVersion與卡片模式。
繁英共146次完整文字顯示、130次搜尋通過。
61實體共244次1440與320寬度核對通過。
四張320原圖直接檢視；技能圖定位目標列。
73個綁定以HTTP原字節比對public與dist。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中catalog、skills及重算sw.js。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins30094、adaptations82142。
前態錨定220根封存與有效根外五份原件。
十一階段收據連續綁定執行前後輸入。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審80757字段，仍有53123字段待審。
已審不同英文11762段；仍有未審出現的不同英文31071段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；來源疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
