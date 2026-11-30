# 第240輪：星岬寺十二項任務身份

本輪閱讀十三段40欄；其中十二段39欄採納。
39個新owner；39欄改文、零欄原譯保持。
skills39欄，沒有catalog欄或舊owner遷移。
285份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Condition Removal (Shing Jea Monastery) | Condition Removal（星岬寺） | 3 |
| Defense Against Hexes (Shing Jea Monastery) | Defense Against Hexes（星岬寺） | 2 |
| Disenchantment Course (Shing Jea Monastery) | Disenchantment Course（星岬寺） | 3 |
| Disruption (Shing Jea Monastery) | Disruption（星岬寺） | 6 |
| Locate Jinzo (Shing Jea Monastery) | Locate Jinzo（星岬寺） | 2 |
| Locate Professor Gai (Shing Jea Monastery) | Locate Professor Gai（星岬寺） | 4 |
| Locate Reng Ku (Shing Jea Monastery) | Locate Reng Ku（星岬寺） | 3 |
| Locate Ronsu (Shing Jea Monastery) | Locate Ronsu（星岬寺） | 4 |
| Locate Sister Tai (Shing Jea Monastery) | Locate Sister Tai（星岬寺） | 2 |
| Locate Sujun (Shing Jea Monastery) | Locate Sujun（星岬寺） | 3 |
| Locate Talon Silverwing (Shing Jea Monastery) | Locate Talon Silverwing（星岬寺） | 3 |
| Snaring Course (Shing Jea Monastery) | Snaring Course（星岬寺） | 4 |

十二任務保留完整英文名稱，不採未證實中文名稱。
星岬寺採直接中文模板，英文頁列為城鎮。
Snaring Course指牽制戰術，不沿用軍鼓課程。
Condition Removal任務與通用病症移除模板分開。
Disruption任務不套用擾亂紋章或瓦解之網技能名稱。
英文主職業、授技、既有技能與武器條件保持待審。
39改文欄保留舊譯搜尋別名，OpenCC字形重算。
39新校對綁定中有兩欄取代既有機器來源紀錄。
首次預檢錯估來源紀錄增量；原工具與失敗原件保留。
記憶體真實編譯確認11移除與37新增來源紀錄。

## 品質自查與待審界限

37技能完整取得章節、前兩行與下一節已讀。
35個新技能窗口直接閱讀；兩同文技能窗口引用前輪。
十二任務與Sunqua Vale全文直接閱讀。
Shing Jea Monastery全文引用前輪同文窗口。
51英文窗口2273行與九中文窗口120行已核讀。
51英文快照均核固定雜湊，沒有缺頁。
40欄key、原譯、owner、引用及兩hash已讀。
115條中文匹配與五個部分名稱標題命中已讀。
五命中都是技能、技能模板或通用模板，不證任務中文名。
14731/r2738878第28行以桑泉谷（Sunqua Vale）列Locate Jinzo。
25377/r2631968第8、9、31行列星岬寺接取並授技。
任務第28、41行把Sunqua Vale列作尋人地點。
該完整取得句一欄保持原譯與零owner，另案核實。
Condition Removal的Resilient Weapon機制異常待審。
Defense Against Hexes的授技者對白錯誤保持待審。
Disenchantment Course的Life Sheath版本差異待審。
只批准所選十二段完整取得句的任務與城鎮身份。
機制、數值、前置、授技、職業、武器與獎勵待審。

## 驗證

採納前繁中紅測在Condition Removal舊譯失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
36個skills實體，39欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
繁英共78次顯示、72次搜尋、144次寬度核對。
兩張320原圖直接檢視，均定位Condition Removal取得列。
39個綁定以HTTP原字節比對public與dist。
三個HTTP資料包與當前產物一致。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中skills及重算sw.js。
其他語言包及英文資料包保持原字節。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins29934、adaptations83008。
前態錨定239封存及根外五份原件。
十三階段收據保留文件讀回失敗與修復。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審81625字段，仍有52255字段待審。
已審不同英文11920段；仍有未審出現的不同英文30910段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；來源疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
