# 第220輪：毀滅者取得身份與地下城樓層

本輪核對12段完整英文與56欄取得句。
56個新owner全部改文；catalog11、skills45。
265份舊proof原字節保持，沒有舊owner遷移。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Avatar of Destruction (dervish) (Destruction's Depths) | Avatar of Destruction（神喚使）（破壞的深淵） | 3 |
| Avatar of Destruction (Destruction's Depths) | Avatar of Destruction（破壞的深淵） | 9 |
| Avatar of Destruction (warrior) (Destruction's Depths) | Avatar of Destruction（戰士）（破壞的深淵） | 2 |
| Bringer of Destruction (Genius Operated Living Enchanted Manifestation) | Bringer of Destruction（天才操控而讓生活豐富迷人的表現） | 6 |
| Flesh of Destruction (Glint's Challenge) | Flesh of Destruction（Glint's Challenge） | 6 |
| Hand of Destruction (Glint's Challenge) | Hand of Destruction（Glint's Challenge） | 6 |
| Heart of Destruction (Glint's Challenge) | Heart of Destruction（Glint's Challenge） | 5 |
| Mind of Destruction (Glint's Challenge) | Mind of Destruction（Glint's Challenge） | 5 |
| Reaper of Destruction (Raven's Point) | Reaper of Destruction（渡鴉岬角） | 5 |
| Reaper of Destruction (Raven's Point: levels 1 and 2) | Reaper of Destruction（渡鴉岬角：第1層與第2層） | 3 |
| Single Ugly Grawl Seeks Same for Mindless Destruction in Ascalon (Sacnoth Valley) | 單獨醜陋的穴居人尋找在阿斯卡隆大肆破壞的同好（聖諾谷） | 2 |
| Storm of Destruction (Riven Earth) | Storm of Destruction（撕裂大地） | 4 |

Avatar of Destruction保留完整NPC英文。
dervish採神喚使，warrior採戰士。
16759/r25388及166/r25379的重新導向已核。
13580/r32924與13539/r32914正文確認職業。
兩職業NPC頁互指同名頭目。
管道標籤省略職業的句子不增加職業。
原句未列樓層時不補入樓層。
渡鴉岬角第1層與第2層不是角色等級。
63909/r2718930及66072/r2626462交叉確認樓層。
四個挑戰頭目保持各自身份。
Glint’s Challenge缺直接中文標題，保留完整英文。
G.O.L.E.M.採天才操控而讓生活豐富迷人的表現。
75987/r2267284第10行確認完整任務名與別名。
16745/r29178第52行與16746/r26757第15行列中文名。
穴居人任務採17181/r37721第253行完整標題。
該行w:c:前綴不完整，英文任務與獎勵另行交叉確認。
65951/r2645620第30行列技能任務取得。
66717/r2701824第20至23行列Weakness Trap獎勵。
此項是任務，不是NPC名稱。
56個舊譯逐欄保留搜尋別名。

## 品質自查與待審界限

31技能取得章節、前兩行與下一節已讀。
9NPC與4任務全文、三地點身份及命中窗口已讀。
47英文與9中文快照均核固定雜湊。
56候選欄的key、原譯、owner、引用及兩hash已讀。
中文精英捕捉頁的箭頭只連結NPC，不授予中文名。
通用Avatar頁不在固定快照；兩職業頁直接互指。
歷史中文職業頁只供身份，不批准歷史技能機制。
本輪未新增來源矛盾；前輪待審欄保持原字節。
Jiao兩欄、Scorch兩欄及第215輪三條疑點保持待審。
不從來源疑點推論技能不可捕捉。

## 驗證

採納前紅測在Avatar神喚使完整取得句失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
10個catalog與31個skills實體逐個驗收。
56欄逐項顯示；skills核sVersion與卡片模式。
繁英共112次完整文字顯示、132次搜尋通過。
41實體共164次1440與320寬度核對通過。
四張320原圖直接檢視；技能圖定位目標列。
56個綁定以HTTP原字節比對public與dist。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中catalog、skills及重算sw.js。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins30106、adaptations82069。
前態錨定219根封存與有效根外五份原件。
十三份收據連續綁定執行前後輸入。
原始audit因漏算OpenCC舊譯別名字形而失敗，原件完整保留。
只修預期模型；六欄額外錶現別名由既有編譯器產生。
修復門禁的階段索引誤寫，audit-recheck因缺清單而失敗。
該次未更動輸入，失敗收據與日誌均保留。
修復門禁先通過，再以audit-verified重算轉換。
不修改產品或放寬比較。
十一正常階段加兩份失敗收據均連續綁定。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審80684字段，仍有53196字段待審。
已審不同英文11750段；仍有未審出現的不同英文31083段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；來源疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
