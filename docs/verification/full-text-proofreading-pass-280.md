# 第280輪：四個NPC完整姓名

固定63欄；僅新增本輪owner。版本維持1.4.10。

| 固定英文 | 採用顯示 | 欄數 |
|---|---|---:|
| Balthazaar's Cursed | 巴薩澤的詛咒 | 17 |
| Resnar Mountainsight | 山視者雷斯拿 | 17 |
| Maak Frostfriend | 霜靈馬克 | 15 |
| Alana Kepkep | Alana Kepkep | 14 |

固定來源與身份判斷：

- Balthazaar固定雙a；模板5685/r8232提供歷史單a中文。NPC、Charge!及破滅石的技能地點鏈支持採用巴薩澤的詛咒。sic不等於官方改名。
- Resnar的Mountaininsight模板6776/r10758提供山視者雷斯拿。冰凍森林及梅蘭朵之箭交叉支持現行Mountainsight身份；無正式改名或誤拼方向證據。
- Maak的Frostfiend模板13722/r19813提供霜靈馬克。兩地點與Mind Freeze交叉支持Frostfriend身份；字形相近不是判斷依據。
- Alana模板6794/r10790的阿拉娜佩佩對應舊Pekpek。固定NPC12020/r2383506記載改名；現名Kepkep保留完整英文。未直接讀所連更新與討論頁。
- 四組歷史拼法在固定英文索引均無alias。前三個中文採用明列身份推論；沒有聲稱模板直接使用現名。

來源閱讀：英文13頁全文767行；中文12頁全文267行與兩表7行選段，共274行。完整正規化姓名掃描20行、標題4行、16個term物件均主讀。兩份大表僅讀選段。
來源、主讀、完整欄位、理由、前態與工具原件保存在 releases/proofreading-pass-280/；第279輪有效前態固定為verification-v4與根外完整讀回。

採納與驗證：

- 63個新owner及63處改文：catalog58、skills5；零owner遷移、零全域term變更、零新增引用。
- 累計83,422欄已審、50,458欄待審；12,499種英文已審，30,331種仍有未審出現。
- 326份proof、13,118個records；provenance texts29,355、adaptations84,805。
- 首欄紅測精確拒絕舊譯；正式繁英兩例通過。每語36直接顯示、27資料包欄、22搜尋與54幾何；合計72顯示、44搜尋、108幾何。
- 五個技能版本逐一核對URL、mode與完整取得正文；Mind Freeze含PvE及PvP兩版本。Maak與Alana的取得索引為1，其餘為0。
- 六個HTTP資料包完整原始位元組與public、dist相同。四張322寬繁英原圖經主代理直接檢視。無頁面錯誤或個人資料寫入。
- 1,330項測試、36個測試檔、typecheck、build與精確全庫audit通過。來源、scripts、tests及e2e原字節保持。
- 18個catalog nameSources依編譯契約更新為agent-proofread且references為空；既有中文舊譯僅供搜尋。

審核邊界：

另外63段含姓名長文不在完整姓名scope內：56欄保留既有owner，7欄仍待審。技能效果、數字與歷史中文差異仍待審。
PvP293538/r2733294無取得節；其Maak標題繼承base3957/r2733080。取得來源共用不批准兩版效果相同。
重複baseline引用陣列原樣保留：Balthazaar與Resnar各5重、Maak與Alana各4重；重複不增加頁數或生成點。
507項numeric diagnostics與2,026個unverified English保持。未提交、推送、部署、發布；未獲人工、遊戲內或獨立語義複審批准。
四旗標fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified均false。完整逐句校對持續。

[PROTOCOL]: Update this header on change, then check AGENTS.md
