# 第281輪：四個完整取得句

四句9欄逐句重審；新增7個owner，精確遷移2個舊owner。版本1.4.10。

| 完整英文 | 採用顯示 | 欄數 |
|---|---|---:|
| Balthazaar's Cursed (Perdition Rock) | 巴薩澤的詛咒（破滅石） | 2 |
| Resnar Mountainsight (Frozen Forest) | 山視者雷斯拿（冰凍森林） | 2 |
| Maak Frostfriend (Spearhead Peak and Witman's Folly) | 霜靈馬克（槍尖山和威特曼的怪異建築） | 3 |
| Alana Kepkep (Witman's Folly) | Alana Kepkep（威特曼的怪異建築） | 2 |

本輪完整讀過9個欄位物件與四份提案理由。英文、中文、歷史拼法及地點身份沿用第280輪保存原件。
引用來源固定為第280輪source-contexts.json與scout/primary-reading.json及其雜湊。該原件含英文13頁全文767行、中文12頁全文267行及兩表7行選段。本輪不聲稱新讀這些全文。

身份決策：

- 前三個NPC採用280輪已記錄的歷史拼法身份鏈；Alana保留改名後Kepkep完整英文。
- Perdition Rock、Frozen Forest、Spearhead Peak及Witman's Folly均是探索地點。Maak的and列舉兩地，不新增同時生成或必出條件。
- Mind Freeze的PvP293538/r2733294無取得節；取得句繼承base3957/r2733080，兩版效果分開。

精確遷移：

- 267輪Resnar完整句的同一entry原有兩個bindings，本輪只移交這兩個綁定。
- 267輪檔案其餘17個entry物件與42個bindings完全保持；模組地圖同步改為現行數量。
- 四個完整英文句的全部精確出現共9欄；其他姓名欄、長句、備註與機制不在本輪範圍。

採納與驗證：

- catalog4欄、skills5欄全部改文；新增7個owner，兩個舊owner精確遷移，零全域term或新增引用。
- 累計83,429欄已審、50,451欄待審；12,502種英文已審，30,328種仍有未審出現。
- 327份proof、13,121個records；provenance texts29,352、adaptations84,812。
- 紅測精確拒絕首個舊取得句；正式繁英兩例通過。每語9欄直接顯示、24搜尋與18幾何；合計18顯示、48搜尋、36幾何。
- 五技能版本逐一核對URL、mode與完整取得正文；Maak兩版與Alana的取得索引為1，其餘為0。
- 六個HTTP資料包完整原始位元組與public、dist相同。四張322寬原圖經主代理直接檢視；無頁面錯誤或個人寫入。
- 1,330項測試、36個測試檔、typecheck、build及全庫audit通過。src、scripts、tests、e2e及固定來源原字節保持。
- 第280輪完整姓名63個綁定與譯文保持；本輪只修改完整取得句。

507項numeric diagnostics與2,026個unverified English保持。生成、座標、捕捉、前置、路線、時序、數值、技能效果及玩法仍待審。
四旗標fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified均false。完整逐句校對持續。

[PROTOCOL]: Update this header on change, then check AGENTS.md
