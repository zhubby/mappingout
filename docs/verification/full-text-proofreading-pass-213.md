# 第213輪：週年精英的捕捉條件與頭目身份

本輪逐欄核對11段英文與94個出現。
78個新owner全部改文，16個舊owner原位保持。
catalog47、skills31新增綁定。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 | 保持舊欄位 |
|---|---|---:|---:|
| Abaddon's Cursed (Perdition Rock) (requires a party member to be carrying a Proof of Triumph) | Abaddon's Cursed（破滅石）（需要一名隊員正攜帶凱旋憑證） | 4 | 0 |
| Fureyst Sharpsight (Sacnoth Valley) (requires a party member to be carrying a Proof of Triumph) | Fureyst Sharpsight（聖諾谷）（需要一名隊員正攜帶凱旋憑證） | 4 | 0 |
| Yoannh the Rebuilder (The Ruptured Heart) (requires a party member to be carrying a Proof of Triumph) | Yoannh the Rebuilder（破裂之心）（需要一名隊員正攜帶凱旋憑證） | 6 | 0 |
| Fureyst Sharpsight (Sacnoth Valley, if a player carries a Proof of Triumph) | Fureyst Sharpsight（聖諾谷，若有玩家攜帶凱旋憑證） | 1 | 0 |
| Fureyst Sharpsight (Sacnoth Valley, only if a player carries a Proof of Triumph) | Fureyst Sharpsight（聖諾谷，僅在有玩家攜帶凱旋憑證時） | 1 | 0 |
| Note that as a PvE-only skill, Elite Skill Tomes cannot be used to learn this skill. | 請注意，此技能僅限 PvE，不能使用 Elite Skill Tomes 學習。 | 10 | 10 |
| Abaddon's Cursed | Abaddon's Cursed | 10 | 0 |
| Fureyst Sharpsight | Fureyst Sharpsight | 12 | 0 |
| Yoannh the Rebuilder | Yoannh the Rebuilder | 15 | 0 |
| Blade Ancient Syu-Shai | Blade Ancient Syu-Shai | 15 | 0 |
| Blade Ancient Syu-Shai (Raisu Palace (explorable area)) (requires a party member to be carrying a Proof of Triumph) | Blade Ancient Syu-Shai（萊蘇皇宮（探索區域））（需要一名隊員正攜帶凱旋憑證） | 0 | 6 |

requires保留必要條件，一名隊員正攜帶憑證。
不要求本人攜帶或全隊每人攜帶。
if與only if分別保留條件與必要條件。
不把攜帶條件改成一般請求或消耗憑證。
四名頭目缺直接中文名稱，保留完整英文。
中文活動頁的Addison誤寫不覆蓋Abaddon英文身份。
圖片檔名不是中文名稱證據。
十個頭目nameSources標示agent-proofread，沒有新增中文Wiki名稱證據。
Elite Skill Tomes保持完整英文物品類別。
技能百科十欄對齊第10輪地圖的完整PvE限制。
第56輪Blade Ancient Syu-Shai六個完整條件保持。
78個舊譯逐欄加入搜尋別名，既有別名保持。

## 品質自查與來源界限

十二個技能的完整Acquisition章節已讀。
每節另讀前兩行與下一節標題。
四個NPC全文已讀；只批准身份與本輪取得條件。
四個所在地讀前28行及頭目命中前後兩行。
20英文快照與五中文快照均固定雜湊。
中文活動頁與兩個一行模板全文已讀。
兩個捕捉表只讀直接英文身份列及前後一行。
94欄的key、現譯、owner與全部固定引用逐項已讀。
不批准其他技能機制、數值、NPC對話或Trivia。
所有258份舊proof原字節保持，沒有owner遷移。

## 驗證

採納前紅測在第一條完整Abaddon取得句失敗。
語言編譯、覆蓋、型別、1330項單元及正式構建通過。
Chrome繁中與英文兩例通過，沒有跳過或重試。
20個地圖條目與12個技能逐個驗收。
兩語系共104次完整文字顯示斷言通過。
完整中英新舊取得句及頭目名稱共86次搜尋通過。
32個實體兩語系共128次1440與320寬度核對。
四張320寬原圖均直接檢視，完整條件可讀。
94綁定以HTTP原字節比對public與dist。
42個未直接顯示綁定只驗資料包，不冒充畫面驗收。
Service Worker停用，個人資料寫入與pageerror為零。
src、scripts、tests與e2e四樹保持原字節。
data僅改新proof、模組地圖、aliases、coverage與provenance。
public與dist只改繁中catalog、skills與重算sw.js。
離線資源清單與啟動預快取按固定構建算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins30218、adaptations81664。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審80279字段，仍有53601字段待審。
已審不同英文11638段；仍有未審出現的不同英文31195段。
兩個集合有重疊，不能互補相減。
後續繼續完整取得條件與正文，不將名稱校對冒充機制批准。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
