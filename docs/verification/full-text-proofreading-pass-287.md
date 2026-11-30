# 第287輪：十八個完整取得句

十八句42欄；33欄改文、9欄保持。新增42個owner，零遷移。版本1.4.10。

| 完整英文 | 採用顯示 | 欄數 |
|---|---|---:|
| Mallus Funo (Dragon's Gullet, only during The Titan Source) | Mallus Funo（巨龍峽灣，僅在泰坦根源期間） | 2 |
| Anmat the Trickster (Against the Charr and Sacnoth Valley) | Anmat the Trickster（對抗夏爾主線任務與聖諾谷探索區域） | 2 |
| Edibbo Kepkep (Talus Chute and Spearhead Peak) | Edibbo Kepkep（碎石坡道和槍尖山） | 2 |
| Tyndir Flamecaller (Cathedral of Flames, level 2) | Tyndir Flamecaller（火焰大教堂第2層） | 2 |
| Eidolon (Iron Mines of Moladune, Ring of Fire, and Abaddon's Mouth) | 艾多倫（莫拉登礦山、火環群島與地獄隘口主線任務） | 3 |
| Arkhel Havenwood (Frozen Forest) | 精神木阿勒克爾 (冰凍森林) | 3 |
| Berg Frozenfist (Ice Caves of Sorrow) | 冰泉貝勒哥（悲傷冰谷主線任務） | 2 |
| Boreal Kubeclaw (Frozen Forest) | 錘爪普雷亞 (冰凍森林) | 2 |
| Sheng Pai (Dragon's Throat, only during What Waits in Shadow) | Sheng Pai（龍喉探索區域，僅在《What Waits in Shadow》期間） | 2 |
| Afflicted Guardsman Chun (Bukdek Byway, only during The Afflicted Guard) | Afflicted Guardsman Chun（巴德克小徑，僅在《The Afflicted Guard》期間） | 3 |
| Drinkmaster Tahnu (Bukdek Byway, only during The Drunken Master) | Drinkmaster Tahnu（巴德克小徑，僅在《The Drunken Master》期間） | 3 |
| The Afflicted Ako (Vizunah Square and Shadow's Passage) | The Afflicted Ako（薇茹廣場主線任務與陰暗通道探索區域） | 3 |
| The Afflicted Maaka (Unwaking Waters and The Eternal Grove) | The Afflicted Maaka（沉睡之水與永恆之林主線任務） | 3 |
| Dorn Stonebreaker (Altrumm Ruins) | Dorn Stonebreaker（奧楚蘭廢墟挑戰任務） | 2 |
| Bound Jaizhanju (Tahnnakai Temple mission) | Bound Jaizhanju（譚納凱神殿主線任務） | 2 |
| Sword Ancient Kai (Raisu Palace mission and explorable area) | Sword Ancient Kai（萊蘇皇宮主線任務與探索區域） | 2 |
| Bound Tiendi (Domain of Fear, during A History of Violence) | Bound Tiendi（恐懼領地，在暴力的歷史期間） | 2 |
| Ryver Mossplanter (Arborstone mission and explorable area, not during Song and Stone) | Ryver Mossplanter（亭石主線任務與探索區域，不在《Song and Stone》期間） | 2 |

英文62頁全文5,567行；新讀53頁4,244行，沿用同修訂同雜湊九頁1,323行。沿用頁不計新讀。
中文保存307頁原件28,707行。111頁直接依賴含99頁全文1,812行、12頁選段518行，共2,330行。選段不計作全文；196頁搜尋發現不聲稱已讀。
中文新讀89頁1,267行；沿用22頁相同修訂、完整快照及選段1,063行，不計新讀。94組terms與editorial、42個完整欄物件已讀。
112個中文主讀窗口與固定原行核對。第21頁未閉合表格保留全文；兩份遊俠和戰士圖例共39行完整讀取，無缺失圖例。

逐句決策：

- Tyndir的level 2是地下城第2層，NPC本身24級。中文Tynder拼法保留原件，不造全域別名。
- Sheng Pai位於龍喉探索區域。獨立探索快照缺失，NPC與任務原件提供身份證據；不借用挑戰任務身份。What Waits in Shadow中文來源自稱名稱暫定，採完整英文。
- Ryver保留亭石主線及探索區域，完整Song and Stone不拆詞；not during保持否定。NPC頁額外Wardens On the March條件不移入取得句。
- 六個任務條件含四個only during、一個during及一個not during。Bound Tiendi的during不加僅；兩個缺中文任務證據的完整英文名保留。
- 艾多倫保留三地順序並標明主線任務；沉睡之水、永恆之林、奧楚蘭廢墟挑戰任務與萊蘇皇宮雙身份逐項分開。
- 完整中文NPC名缺證時保留英文。物品詞幹、其他NPC及技能名不能補全姓名。Mallus、Edibbo、Arkhel及Boreal九欄保持。

採納與驗證：

- catalog18欄、skills24欄；33改文、9保持。既有proof原字節與owner完整物件保持，零舊owner遷移、零全域term變更。
- 累計83,694欄已審、50,186欄待審；12,610種英文已審，30,220種仍有未審出現。
- 333份proof、13,229個records；provenance texts29,244、adaptations85,077。
- 正式紅測命中地下城舊句。繁英兩例每語42欄顯示、100搜尋、54幾何與15技能版本；24個技能取得索引全部讀回。
- 六個HTTP包與public、dist原始位元組一致。四張322×1100原圖經主代理檢視；無頁面錯誤或個人資料寫入。
- 1,330項測試、36個測試檔、typecheck、build及全庫audit通過。src、scripts、tests、e2e與固定來源原字節保持。

507項numeric diagnostics與2,026個unverified English保持。效果、數值、生成、座標、捕捉、路線、時序與玩法仍待審。
根外程序只驗完整性。四旗標fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified均false。完整逐句校對持續。

[PROTOCOL]: Update this header on change, then check AGENTS.md
