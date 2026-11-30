# 第314輪：Vraxx 完整姓名與標題、正文邊界

一個完整姓名12欄，12欄改文。新增12個owner，零遷移。版本1.4.10。

| 完整英文 | 採用顯示 | 欄數 |
|---|---|---:|
| Vraxx the Condemned | Vraxx the Condemned | 12 |

英文12頁全文698行，中文4頁全文678行，均為本批新讀。零沿用，無選段冒充全文。
十二個完整欄位與取得物件、七個發現查詢、完整提案與實際UI來源行號均由主代理閱讀；發現搜尋不增加全文頁數。

姓名與身份決策：

- 68110/r2550554確認同一Skeleton聖言者首領；五個技能取得來源皆連此完整人物名。16127/r26239第1行定義英文boss箭頭，第169行箭頭後「士兵的狂暴」是技能，不是人物中文名。完整姓名、詞幹及舊譯全庫搜尋未找到直接中文全名；Lev the Condemned是另一懸賞人物，不能借用。十二欄採完整英文Vraxx the Condemned；十個title只含姓名，13944/r2738922第35行的兩個text也只有姓名，不補地監、樓層或任務。四個PvP版本沿用各自PvE取得來源；九版本身份保持。
- 68110/r2550554確認亡靈骷髏聖言者首領。16127/r26239第1行說明英文首領箭頭，第20至31行是職業欄，第169行箭頭後的「士兵的狂暴」是技能名稱，不能借作人物中文姓名。
- 完整姓名、Vraxx詞幹與舊譯均無直接中文全名映射。Lev the Condemned及其懸賞是另一人物，不能借用Condemned稱號或姓名。保留完整英文Vraxx the Condemned，不拼接姓名。
- Cathedral of Flames是三層地監；Temple of the Damned是獨立任務。人物頁的第2層與任務期間屬玩法語境，本批姓名欄不補入地監、樓層或任務條件。
- 13944/r2738922是Signet of Return技能頁，第35行只有完整人物名。兩版本text與十個title都只寫姓名；其他已校對取得正文與第313批23欄保持。
- 四個PvP版本沿用各自PvE取得來源，版本身份仍獨立；九個技能版本與一個catalog目標逐一核對。

採納與驗證：

- 一個catalog title、九個skills title及兩個skills text。只有兩個text直接顯示；十個title逐欄查包與投影，不能用相同文字出現在正文就宣稱標題有直接渲染。
- 任務按鈕areaIndex=0讀areas[0]，本批姓名title不改按鈕文字或連結。地監攻略連結身份屬既有結構界線，後續另案核對。
- 十二個beforeChinese完整舊名經既有aliasAdds流程保存於各欄legacyAliases。正文與title同時改名後仍可搜尋舊名；source查詢指取得者，name查詢只指技能名稱。
- 每語2正文、10包內標題、4搜尋、20幾何與9技能版本；六個HTTP資料包與public、dist位元組相同，無頁面錯誤或個人資料寫入。
- 紅測攔下Signet of Return舊譯；四張322×1100原圖分別保存繁英PvE及PvP兩版本，檔名包含variantId，主代理檢視原圖。
- 1,330項測試、36個測試檔、typecheck、build及全庫audit通過。src、scripts、tests、e2e、固定英文與中文來源、baseline及前批證據原位元組保持。
- 累計84,752欄已審、49,128欄待審；13,075種英文已審，29,755種仍有未審出現。
- 360份proof、13,694個records；provenance texts28,779、adaptations86,135。

後續界線：

本批完成Vraxx姓名的精確12欄閉包，不擴成地點、樓層、任務或導航資料修正。Tuila及Gowan的取得地點矛盾與Keymaster of Murakai跨行註釋污染保持待處理。
507項numeric diagnostics與2,026個unverified English保持。完整逐句繁中校對持續；本批未宣稱全庫完成。
根外程序只核對完整性。fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified四旗標均false；沒有人工批准或遊戲內驗證。

[PROTOCOL]: Update this header on change, then check AGENTS.md
