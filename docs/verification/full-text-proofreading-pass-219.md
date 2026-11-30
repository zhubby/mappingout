# 第219輪：任務限定敵人的身份與替代時段

本輪核對12段完整英文與55欄取得句。
55個新owner全部改文；catalog8、skills47。
264份舊proof原字節保持，沒有舊owner遷移。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Commander Chui Kantu (Jaya Bluffs, only during Honorable Combat) | Commander Chui Kantu（蛇野斷崖，僅在任務「Honorable Combat」期間） | 6 |
| Candy Corn Tyrant (North Kryta Province, only during Evil Residents or Evil Residents Code: Harmonica) | Candy Corn Tyrant（科瑞塔北部，僅在任務「Evil Residents」或任務「Evil Residents Code: Harmonica」期間） | 7 |
| Commander Chui Kantu (Jaya Bluffs, during Honorable Combat) | Commander Chui Kantu（蛇野斷崖，在任務「Honorable Combat」期間） | 1 |
| Disgruntled Zombie (North Kryta Province, only during Evil Residents or Evil Residents Code: Harmonica) | Disgruntled Zombie（科瑞塔北部，僅在任務「Evil Residents」或任務「Evil Residents Code: Harmonica」期間） | 10 |
| Glacial Griffon (Sifhalla, only during Cold as Ice) | Glacial Griffon（襲哈拉，僅在任務「冷冰冰」期間） | 6 |
| Glacial Griffon (only during Cold as Ice) | Glacial Griffon（僅在任務「冷冰冰」期間） | 2 |
| Harrk Facestab (Forum Highlands, only during Desperate Measures) | Harrk Facestab（高地廣場，僅在任務「Desperate Measures」期間） | 2 |
| Jiao Kuai the Swift (Jaya Bluffs, only during Honorable Combat) | Jiao Kuai the Swift（蛇野斷崖，僅在任務「Honorable Combat」期間） | 3 |
| Krastos (Turai's Procession, during Mad Little Pony) | Krastos（托雷長廊，在任務「Mad Little Pony」期間） | 1 |
| Krastos (Turai's Procession, only during Mad Little Pony) | Krastos（托雷長廊，僅在任務「Mad Little Pony」期間） | 3 |
| Qwytzylkak (Vehtendi Valley, only during The Killing Joke) | Qwytzylkak（巍天帝峽谷，僅在任務「致命玩笑」期間） | 7 |
| Render (Forum Highlands, only during Desperate Measures) | Render（高地廣場，僅在任務「Desperate Measures」期間） | 7 |

Commander Chui Kantu保留完整NPC身份。
NPC頁的commander不套用英雄對戰頭銜。
Render是NPC專名，不譯成渲染。
only保留僅在；單獨during不增寫only。
兩萬聖節任務以或連接，不要求同時存在。
Evil Residents與重複任務分別保留完整英文。
Honorable Combat保留英文；不採TEMP名稱。
中文18060/r32094第3行警示部分名稱為TEMP。
第58行光榮之戰不視為已定中文名稱。
冷冰冰採17181/r37721與17310/r26896直接連結。
致命玩笑採17592/r34672第61行雙語任務標題。
幻術大章魚是NPC描述，不是中文專名。
Glacial Griffon的無地點句不補入襲哈拉。
其餘缺直接身份的NPC與任務保留英文。
55個舊譯逐欄保留搜尋別名。

## 品質自查與待審界限

38技能取得章節、前兩行與下一節已讀。
9NPC與7任務全文、六地點身份與命中窗口已讀。
另讀Disrupting Shot全文與Disrupting Accuracy全文。
61英文與11中文快照均核固定雜湊。
57候選欄的key、原譯、owner、引用及兩hash已讀。
Jiao的during取得句有兩欄暫緩。
技能1240/r2712271第27行列Jiao取得Disrupting Accuracy。
NPC289211/r2477136第29行則列Disrupting Shot。
1240為Preparation；51922/r2733286為Bow Attack。
兩者不是同名別稱，不能逕自交換名稱。
尚不能確定哪頁需修正；不宣稱技能不可捕捉。
Dodge欄未證錯；兩欄按完整同文閉包一同暫緩。
英文、原譯與取得資料保持；沒有移除兩欄。
Disgruntled Zombie頁列移除Mad King技能列的方法。
本句只審出現條件，不批准捕捉操作與技能機制。
前輪Scorch兩欄及更早三條來源疑點保持待審。

## 驗證

採納前紅測在Commander Chui Kantu完整取得句失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
8個catalog與36個skills實體逐個驗收。
55欄逐項顯示；skills核sVersion與卡片模式。
繁英共110次完整文字顯示、120次搜尋通過。
44實體共176次1440與320寬度核對通過。
四張320原圖直接檢視；技能圖定位目標列。
55個綁定以HTTP原字節比對public與dist。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中catalog、skills及重算sw.js。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins30118、adaptations82013。
前態錨定218根封存與有效根外五份原件。
十一階段收據連續綁定執行前後輸入。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審80628字段，仍有53252字段待審。
已審不同英文11738段；仍有未審出現的不同英文31095段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；技能身份疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
