# 第217輪：杜夏與巴薩的任務出現時序

本輪核對16段完整英文與56欄取得句。
56個新owner全部改文；catalog9、skills47。
沒有舊owner遷移；262份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Lieutenant Mahrik (Cliffs of Dohjok, only during A Land of Heroes) | Lieutenant Mahrik（杜夏懸崖，僅在任務「英雄之地」期間） | 7 |
| Brokk Ripsnort (Wilderness of Bahdza, before completion of Extinction) | Brokk Ripsnort（巴薩荒野，在任務「Extinction」完成前） | 1 |
| Brokk Ripsnort (Wilderness of Bahdza, only before completion of Extinction) | Brokk Ripsnort（巴薩荒野，僅在任務「Extinction」完成前） | 2 |
| Captain Shehnahr (Cliffs of Dohjok, only during A Land of Heroes) | Captain Shehnahr（杜夏懸崖，僅在任務「英雄之地」期間） | 3 |
| Cursed Salihm (Cliffs of Dohjok, only during Following the Trail) | Cursed Salihm（杜夏懸崖，僅在任務「Following the Trail」期間） | 5 |
| Ensign Jahan (Cliffs of Dohjok, only during A Land of Heroes) | Ensign Jahan（杜夏懸崖，僅在任務「英雄之地」期間） | 4 |
| Kahli, the Stiched (Cliffs of Dohjok, only during Following the Trail) | Kahli, the Stiched（杜夏懸崖，僅在任務「Following the Trail」期間） | 3 |
| Korrub, Flame of Dreams (Wilderness of Bahdza, after the completion of Destroy the Harpies) | Korrub, Flame of Dreams（巴薩荒野，在任務「Destroy the Harpies」完成後） | 1 |
| Korrub, Flame of Dreams (Wilderness of Bahdza, only after completion of Destroy the Harpies) | Korrub, Flame of Dreams（巴薩荒野，僅在任務「Destroy the Harpies」完成後） | 3 |
| Kunan the Loudmouth (Wilderness of Bahdza, after completion of Extinction) | Kunan the Loudmouth（巴薩荒野，在任務「Extinction」完成後） | 7 |
| Midshipman Beraidun (Cliffs of Dohjok, only during A Land of Heroes) | Midshipman Beraidun（杜夏懸崖，僅在任務「英雄之地」期間） | 5 |
| Scratcher (Wilderness of Bahdza, before completion of Destroy the Harpies and during Population Control) | Scratcher（巴薩荒野，在任務「Destroy the Harpies」完成前，以及任務「Population Control」期間） | 4 |
| Scratcher (Wilderness of Bahdza, before completion of Destroy the Harpies or during Population Control) | Scratcher（巴薩荒野，在任務「Destroy the Harpies」完成前，或在任務「Population Control」期間） | 3 |
| Screecher (Wilderness of Bahdza, before completion of Destroy the Harpies and during Population Control) | Screecher（巴薩荒野，在任務「Destroy the Harpies」完成前，以及任務「Population Control」期間） | 4 |
| Screecher (Wilderness of Bahdza, before completion of Destroy the Harpies or during Population Control) | Screecher（巴薩荒野，在任務「Destroy the Harpies」完成前，或在任務「Population Control」期間） | 3 |
| The Dark Blade (Cliffs of Dohjok, only during Following the Trail) | The Dark Blade（杜夏懸崖，僅在任務「Following the Trail」期間） | 1 |

四個英雄之地頭目保留only during限制。
三個Following the Trail頭目明示任務期間。
before或after completion均明示任務完成前後。
沒有only的原句不從NPC頁移入only。
Brokk完成Extinction前與Kunan完成後分別綁定。
Korrub保留完成Destroy the Harpies後的條件。
Scratcher與Screecher的and／or逐來源保留。
and分列出現時段，不加同時限制。
任務頁21283/r2737203第24行列Population Control例外。
不把and與or兩種來源改成相同英文。
英雄之地與兩個地點有固定直接中文身份。
四個其他任務與12個NPC缺少直接中文名稱。
該等身份保留完整英文，不沿用字面機譯。
中文頁箭頭及未翻譯英文連結不作中文名稱證據。
Kahli的Stiched拼字保持；NPC頁只列可能拼字異常。
Extinction不套用Edge of Extinction技能中文名。
56個舊譯逐欄保留搜尋別名。

## 品質自查與來源界限

20個技能完整Acquisition章節已讀。
每節另讀前兩行與下一節標題。
12個NPC全文及三個環境變化任務全文已讀。
另兩個任務與兩個地點讀固定身份及命中窗口。
中文16128第1至40及350至367行已讀。
中文18160第166至171及484至489行已讀。
39份英文與兩份中文快照均核固定雜湊。
56欄key、原譯、owner與全部固定引用逐項已讀。
同地區同任務的其餘未審取得句零遺漏。
不批准獨立NPC名稱、技能機制、數值或任務攻略。
三條前輪來源矛盾與其他正文保持待審。

## 驗證

紅測在Mahrik取得句失敗；一份重複封存測試未執行。
語言編譯、覆蓋、型別、1330項單元及正式構建通過。
Chrome繁中與英文兩例通過，無跳過或重試。
七個catalog與20個skills實體逐個驗收。
全部56欄逐項顯示；skills按sVersion核對卡片模式。
兩語系共112次完整文字顯示斷言通過。
完整英文、新譯與原譯共150次搜尋通過。
27個實體共108次1440與320寬度核對。
四張320寬原圖直接檢視；技能圖定位目標取得列。
56個綁定以HTTP原字節比對public與dist。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中catalog、skills及重算sw.js。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins30155、adaptations81889。
前態錨定216根封存與有效根外五份原件。
十一階段收據連續綁定執行前後輸入。
採納前工具曾誤改i18n為i0n；失敗原件與重現日誌保留。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審80504字段，仍有53376字段待審。
已審不同英文11701段；仍有未審出現的不同英文31132段。
兩集合有重疊，不能互補相減。
後續繼續完整取得條件與正文，來源矛盾分案核對。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
