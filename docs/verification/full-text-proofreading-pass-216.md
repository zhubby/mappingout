# 第216輪：Facet與單一任務的取得條件

本輪核對15段完整英文與51欄取得句。
51個新owner：33欄改文，18欄正確原譯保持。
catalog11欄、skills40欄；改文分別5欄與28欄。
沒有舊owner遷移；261份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Facet of Creation (Alcazia Tangle during The Cipher of Melandru, and Varajar Fells during The Path to Revelations) | Facet of Creation（糾結之艾卡滋亞：任務「梅蘭朵的刻文」期間；維拉戛陣地：任務「通往啟示的道路」期間） | 6 |
| Erulai the Inimical (Bloodstone Fen (explorable area), during All for One and One for Justice) | Erulai the Inimical（血石沼澤（探索區域），在任務「All for One and One for Justice」期間） | 8 |
| Facet of Chaos (The Dragon's Lair) | 渾沌之分身 (龍穴) | 3 |
| Facet of Darkness (The Dragon's Lair) | 黑暗之分身 (龍穴) | 3 |
| Facet of Death (Sparkfly Swamp during The Cipher of Grenth and Varajar Fells during The Path to Revelations) | Facet of Death（火星蠅沼澤：任務「古蘭斯的刻文」期間；維拉戛陣地：任務「通往啟示的道路」期間） | 2 |
| Facet of Death (Sparkfly Swamp during The Cipher of Grenth, and Varajar Fells during The Path to Revelations) | Facet of Death（火星蠅沼澤：任務「古蘭斯的刻文」期間；維拉戛陣地：任務「通往啟示的道路」期間） | 3 |
| Facet of Elements (The Dragon's Lair) | 元素之分身 (龍穴) | 3 |
| Facet of Existence (Riven Earth during The Cipher of Dwayna and Varajar Fells during The Path to Revelations) | Facet of Existence（撕裂大地：任務「薇娜的刻文」期間；維拉戛陣地：任務「通往啟示的道路」期間） | 2 |
| Facet of Existence (Riven Earth during The Cipher of Dwayna, and Varajar Fells during The Path to Revelations) | Facet of Existence（撕裂大地：任務「薇娜的刻文」期間；維拉戛陣地：任務「通往啟示的道路」期間） | 4 |
| Facet of Illusions (Magus Stones during The Cipher of Lyssa and Varajar Fells during The Path to Revelations) | Facet of Illusions（瑪古斯之石：任務「麗莎的刻文」期間；維拉戛陣地：任務「通往啟示的道路」期間） | 2 |
| Facet of Illusions (Magus Stones, only during The Cipher of Lyssa; Varajar Fells, only during The Path to Revelations) | Facet of Illusions（瑪古斯之石：僅在任務「麗莎的刻文」期間；維拉戛陣地：僅在任務「通往啟示的道路」期間） | 4 |
| Facet of Light (The Dragon's Lair) | 光之分身 (龍穴) | 3 |
| Facet of Nature (The Dragon's Lair) | 自然之分身 (龍穴) | 3 |
| Facet of Spirit (Varajar Fells, during The Path to Revelations) | Facet of Spirit（維拉戛陣地：任務「通往啟示的道路」期間） | 2 |
| Facet of Strength (The Dragon's Lair) | 力量之分身 (龍穴) | 3 |

All for One and One for Justice是一個完整任務名稱。
八欄撤回拆成兩個任務的譯法，保留完整英文名稱。
Erulai the Inimical未查得直接中文身份，保留英文。
血石沼澤的探索區域身份依技能、NPC與任務頁。
普通合作任務頁只證名稱，不覆蓋探索區域身份。
Creation、Death、Existence與Illusions分列地點及各自任務。
and連接兩項取得地點，不要求兩任務同時進行。
only during只在來源明示的四欄保留僅在。
Mantra of Recall兩欄只有during，不移入only。
Magus Stones依16127/r26239第420行寫瑪古斯之石。
五個EotN Facet的中文頁連結只顯示箭頭。
箭頭不是中文名稱證據；五個NPC保留英文。
Spirit本句只列維拉戛陣地，不補入安博灣。
六個Prophecies Facet與龍穴有直接中文身份。
該18欄保持原譯；不套用到不同的EotN NPC。
Death與Existence的逗號差異各自綁定完整來源。
重複取得索引各自綁定，不按顯示文字去重。
33欄舊譯加入逐欄搜尋別名，18欄不新增別名。

## 品質自查與來源界限

26個技能完整Acquisition章節已讀。
每節另讀前兩行與下一節標題。
12個NPC全文已讀；只批准本輪完整取得句。
六個任務與七個地點讀固定身份及指定窗口。
八個中文一行身份模板全文已讀。
中文16127第366至455行及17181第81至114行已讀。
51份英文與十份中文快照均核固定雜湊。
51欄key、原譯、owner及全部固定引用逐項已讀。
七個缺證身份已掃描固定中文頁；五個僅命中箭頭。
缺少獨立Bloodstone Fen探索區域快照的原始失敗保留。
不批准獨立NPC名稱、技能機制、數值或任務攻略。
其他取得句與三條前輪來源矛盾保持待審。

## 驗證

採納前紅測在Facet of Creation完整取得句失敗。
語言編譯、覆蓋、型別、1330項單元及正式構建通過。
Chrome繁中與英文兩例通過，無跳過或重試。
七個catalog與26個skills實體逐個驗收。
全部51欄逐項顯示；skills按sVersion核對卡片模式。
兩語系共102次完整文字顯示斷言通過。
完整英文、新譯與原譯共132次搜尋通過。
33個實體共132次1440與320寬度核對。
四張320寬原圖已檢視；另補兩張目標取得列原圖。
51個綁定以HTTP原字節比對public與dist。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中catalog、skills及重算sw.js。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins30171、adaptations81833。
前態錨定215根封存與有效根外五份原件。
十一階段收據連續綁定執行前後輸入。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審80448字段，仍有53432字段待審。
已審不同英文11685段；仍有未審出現的不同英文31148段。
兩集合有重疊，不能互補相減。
後續繼續完整取得條件與正文，來源矛盾分案核對。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
