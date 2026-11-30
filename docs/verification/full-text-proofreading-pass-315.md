# 第315輪：四位據點導師與兩個任務首領取得正文

六句6欄，6欄改文。新增6個owner，零遷移。版本1.4.10。

| 完整英文 | 採用顯示 | 欄數 |
|---|---|---:|
| Nicodemus (Leviathan Pits) | Nicodemus (利拜亞森礦場) | 1 |
| Ruben (Saint Anjeka's Shrine) | Ruben (聖者安捷卡的祭壇) | 1 |
| Pheobus (The Aurios Mines) | Pheobus (奧里歐斯礦坑) | 1 |
| Englebert (Amatz Basin) | Englebert (亞馬茲盆地) | 1 |
| Afflicted Yijo (Zen Daijun) | Afflicted Yijo (禎台郡) | 1 |
| Bound Kaolai (Tahnnakai Temple) | Bound Kaolai (譚納凱神殿) | 1 |

英文九頁全文873行。本批新讀九頁873行，沿用零頁。
中文13頁全文620行，另讀兩頁55行完整段落摘錄，共675選行。兩頁完整原件保留供重建，不能將摘錄算作全文閱讀。
六個完整欄位、六個原始取得物件及六個來源行均由主代理閱讀；34個原始搜尋與6個完整舊譯搜尋物件另讀，不增加全文行數。
54頁12,478行的中文搜尋發現資料與實際選讀範圍分開；沒有聲稱全部發現頁已讀。

名稱與取得身份：

- 1094/r2693179第30行原始取得句及10483/r2547709據點導師列確認Nicodemus與Leviathan Pits關係；14879/r21873全文直接映射利拜亞森礦場，排除18160第3344行錯置卑爾根溫泉。Nicodemus完整中文名無直接依據，保留完整英文。
- 1094/r2693179第31行及7605/r2678205導師列確認Ruben與Saint Anjeka's Shrine關係；14871/r21851全文映射聖者安捷卡的祭壇。Ruben完整中文名缺證，5444/r7829魯本安德伍德屬Luven Underwood，不借魯本詞幹。
- 1094/r2693179第32行直接連Pheobus與The Aurios Mines (outpost)，顯示label為The Aurios Mines；14880/r21874與18286/r36857第74行直接支持奧里歐斯礦坑，採里而非裡。Pheobus無完整中文名，保留英文；8559挑戰頁不代替缺少的outpost。
- 1094/r2693179第33行直接連Englebert與Amatz Basin (outpost)；14862/r21841及18160/r37960第25行支持亞馬茲盆地。Englebert無完整中文名，保留英文；8568挑戰任務不代替缺少的outpost。
- 1094/r2693179第36行、9688/r2680701技能列及6576/r2708007合作任務確認Afflicted Yijo的取得關係；14853/r21831、16745/r29178第15行與16746/r26757第46行支持禎台郡。NPC完整中文名缺證，保留Afflicted Yijo；不將台改臺，也不新增探索區或地監條件。
- 1094/r2693179第37行、51431/r2621998技能列與6582/r2703540合作任務確認Bound Kaolai取得關係；12591/r18039、13201/r18932與16745/16746映射譚納凱神殿。16130/r26232第1行定義箭頭，第131行反抗軍欣雷是技能；13322及18031護衛者高萊亦為Protective Was Kaolai技能，不能拼人物名。保留完整Bound Kaolai。
- 六個人物完整中文名缺直接映射，保留Nicodemus、Ruben、Pheobus、Englebert、Afflicted Yijo及Bound Kaolai完整英文姓名。
- 魯本安德伍德屬Luven Underwood，不借給Ruben；反抗軍欣雷及Protective Was Kaolai都是技能，不拼Bound Kaolai人名。
- 10483及7605確認前兩處為據點與技能導師；Pheobus、Englebert原行的rawTarget明確含(outpost)。8559及8568為同名挑戰任務，不能替代原始據點連結。
- 四位導師人物頁及The Aurios Mines (outpost)、Amatz Basin (outpost)兩頁仍不在固定索引。缺頁保持；不以同名頁補造來源。
- 奧里歐斯礦坑使用中文原字里；Leviathan Pits的卑爾根溫泉alias出自18160第3344行錯置段落，未沿用。
- Zen Daijun及Tahnnakai Temple在這兩句是合作任務；原始areaIndex=0的questLinks保持，不改成探索區或據點。
- 1094第30至33行為導師取得，第36及37行為捕捉取得；本批六句不增加原句未寫的解鎖或任務進度條件。

採納與驗證：

- 六欄全部是skills text，皆直接在取得區顯示。title與areas按鈕另讀現有欄位，沒有隨正文改譯；catalog零選欄。
- 全部同屬skill-version:gww:1094唯一版本，modes=[pve,pvp]。兩模式共用來源與版本，不虛構獨立PvP頁。
- 六個beforeChinese完整舊句經aliasAdds寫入各欄legacyAliases；正文換譯後保留英文、新譯及完整舊譯的精確版本source搜尋。
- 每語6正文、0包內限定欄、18搜尋、2幾何及1技能版本。六個HTTP資料包與public、dist原始位元組一致；無頁面錯誤或個人資料寫入。
- 紅測攔下舊譯。繁英各兩張322×1100原圖，分別拍acquisition3的Pheobus與acquisition6的Bound Kaolai；檔名包含取得索引，主代理檢視原圖。
- 1,330項測試、36個測試檔、typecheck、build及全庫audit通過。src、scripts、tests、e2e、固定英文與中文來源、baseline及前批證據原位元組保持。
- 累計84,758欄已審、49,122欄待審；13,081種英文已審，29,749種仍有未審出現。
- 361份proof、13,700個records；provenance texts28,773、adaptations86,141。

後續界線：

本批只校對六個取得正文，不新增title、地點或導航owner。Tuila及Gowan地點衝突、Gowan原行結構缺損與Keymaster of Murakai跨行註釋污染仍待來源專項。
507項numeric diagnostics與2,026個unverified English保持。完整逐句繁中校對持續，本批不宣稱全庫完成。
根外程序只核對完整性。fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified四旗標均false；沒有人工批准或遊戲內驗證。

[PROTOCOL]: Update this header on change, then check AGENTS.md
