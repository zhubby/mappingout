# 第238輪：六首領英文姓名與探索地點

本輪閱讀六段完整英文與30欄。
30個新owner；30欄改文、零欄原譯保持。
catalog六欄、skills24欄，沒有舊owner遷移。
283份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Acolyte of Balthazar (Jahai Bluffs) | Acolyte of Balthazar（夏亥峭壁） | 5 |
| Churrta the Rock (Jahai Bluffs) | Churrta the Rock（夏亥峭壁） | 5 |
| Lunto Sharpfoot (Marga Coast) | Lunto Sharpfoot（馬加海岸） | 5 |
| Shelboh the Ravenous (Jahai Bluffs) | Shelboh the Ravenous（夏亥峭壁） | 5 |
| Terob Roundback (The Floodplain of Mahnkelon) | Terob Roundback（曼克隆氾濫平原） | 5 |
| Tundoss the Destroyer (Jahai Bluffs) | Tundoss the Destroyer（夏亥峭壁） | 5 |

六姓名完整英文；三角連結與模板不證中文姓名。
Acolyte of Balthazar是首領，不沿用錯位句法。
曼克隆氾濫平原取代馬恩克隆洪氾區。
夏亥峭壁、馬加海岸與曼克隆氾濫平原均核探索區身份。
Churrta頁列Eavesdropping啟用時不出現。
Terob頁列Weird Waters啟用時可能不出現。
原取得句未列；兩項任務出現條件保持待審。
Terob原文的不確定性保持，不改作必定不出現。
Tundoss怪物版與可捕捉一般版的差異另案核實。
30改文欄保留舊譯搜尋別名，OpenCC字形重算。

## 品質自查與待審界限

17技能完整取得章節、前兩行與下一節已讀。
11新技能窗口直接閱讀；六同文窗口引用前輪。
六首領全文已讀；三場景全文引用前輪同文窗口。
26英文窗口1063行與兩中文窗口88行已核讀。
26英文快照均核固定雜湊，沒有缺頁。
30欄key、原譯、owner、引用及兩hash已讀。
77條中文匹配與空姓名頁標題掃描已讀。
只批准所選完整取得句的英文姓名與場景身份。
機制、數值、出現、任務、解鎖、獎勵及捕捉版本待審。

## 驗證

採納前繁中紅測在Acolyte of Balthazar舊譯失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
六catalog及17個skills實體，30欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
繁英共60次顯示、72次搜尋、92次寬度核對。
四張320原圖直接檢視，均定位Acolyte取得列。
30個綁定以HTTP原字節比對public與dist。
六個HTTP資料包與當前產物一致。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言包及英文資料包保持原字節。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins29947、adaptations82945。
前態錨定237封存及根外五份原件。
十一階段收據連續綁定執行前後輸入。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審81560字段，仍有52320字段待審。
已審不同英文11906段；仍有未審出現的不同英文30924段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；來源疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
