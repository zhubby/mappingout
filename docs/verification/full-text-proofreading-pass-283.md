# 第283輪：十八個完整取得句

十八句48欄逐句校對；43欄改文，凍霜三欄及Allobo兩欄保持原譯。新增48個owner，零遷移。版本1.4.10。

| 完整英文 | 採用顯示 | 欄數 |
|---|---|---:|
| Inscribed Ettin (Sparkfly Swamp, only during Finding Gadd) | Inscribed Ettin（火星蠅沼澤，僅在《尋找蓋德》期間） | 2 |
| Arrahhsh Mountainclub (Mount Qinkai, during Return of the Yeti) | Arrahhsh Mountainclub（今凱山，在《Return of the Yeti》期間） | 2 |
| "Spoiler-related boss" (Hell's Precipice) | 「涉及劇透的首領」（地獄懸崖主線任務） | 3 |
| Warrior's Construct (Sunjiang District mission and explorable area) | Warrior's Construct（孫江行政區主線任務和探索區域） | 3 |
| Dahgar, the Eye of Flame (Old Ascalon, only during Then and Now, Here and There) | Dahgar, the Eye of Flame（舊阿斯卡隆，僅在《Then and Now, Here and There》期間） | 4 |
| Commander Kubeh (Arkjok Ward, only during The Great Escape) | Commander Kubeh（阿爾科監禁區，僅在《大逃亡》期間） | 4 |
| Preceptor Zunark (Vehjin Mines, during To the Rescue) | Preceptor Zunark（威金礦坑，在《前往救援》期間） | 4 |
| Zadukar the Blessed (Joko's Domain, during A Deal's a Deal) | Zadukar the Blessed（傑格領地，在《A Deal's a Deal》期間） | 4 |
| Frostbite (Ice Floe and Talus Chute) | 凍霜（浮冰和碎石坡道） | 3 |
| Balt Duskstrider (Iron Mines of Moladune) | Balt Duskstrider（莫拉登礦山主線任務） | 3 |
| Dwayna's Cursed (Perdition Rock) | 薇娜的詛咒（破滅石） | 2 |
| Am Fah Leader (The Undercity, only during Capturing the Orrian Tome) | Am Fah Leader（地下城，僅在《Capturing the Orrian Tome》期間） | 2 |
| Dunshek the Purifier (The Shattered Ravines) | Dunshek the Purifier（碎裂溝谷） | 2 |
| Cry Darkday (Snake Dance) | 死亡悲鳴（蛇舞） | 2 |
| Chan the Dragon's Blood (The Undercity) | Chan the Dragon's Blood（地下城） | 2 |
| Creo Vulnero (Domain of Secrets) | Creo Vulnero（奧秘領地） | 2 |
| Allobo Dimdim (Spearhead Peak, Talus Chute) | Allobo Dimdim（槍尖山、碎石坡道） | 2 |
| Dosakaru Fevertouch (Perdition Rock) | 疾病之觸渡盛狩琉（破滅石） | 2 |

主代理已讀48個完整欄位物件與18份逐句提案理由。五套語料的同文精確閉包共48欄；此前均無owner。
英文61頁全文4,686行：本輪新讀53頁4,112行、重讀一頁38行；沿用上輪同修訂同雜湊七頁536行。沿用頁不計新讀。
中文保存290頁22,784行原件；64頁直接依賴共4,410原始行。主讀54頁全文850行、10頁選段424行，共1,274行。選段不計作全文。其餘226頁18,374行列為搜尋發現，不聲稱已主讀。
最終來源使用focused索引，保留初版scoped原件。source-contexts.json及primary-reading.json綁定原件、閱讀窗、提案與收據雜湊。

逐句決策：

- 13個缺完整中文姓名旁證的NPC保留完整英文；不以物品詞幹補全姓名。凍霜、薇娜的詛咒、死亡悲鳴及疾病之觸渡盛狩琉有完整中文模板。
- 七個任務條件全部保留。only during譯僅在任務期間；during不加僅。尋找蓋德、大逃亡及Nightfall前往救援有直接中文旁證。其餘四個任務保留英文專名。
- Commander Kubeh屬Kournan軍官，不套用英雄對戰頭銜；同文閉包含Barrage、Debilitating Shot、Savage Shot。
- To the Rescue採Nightfall quest，不套用Factions同名任務。Zunark及Zadukar取得句只有during，不從NPC頁增加only。
- Dahgar的2031/r2725606原行29跨章節形成四欄；catalog及skills各兩個取得索引全部保留並逐一驗收。
- 劇透alias核對實際首領身份，顯示保留涉及劇透的首領。Warrior's Construct同時保留孫江行政區主線任務和探索區域。Balt採莫拉登礦山主線任務。
- 凍霜與Allobo的兩地列舉不代表同時或必定生成。Creo地名移除導引註記；Chan任務排除、破滅石隨機首領與過場捕捉未在本句批准。

採納與驗證：

- catalog19欄、skills29欄；43欄改文、5欄保持。新增48個owner，零舊owner遷移、零全域term變更與零新增引用。
- 全部既有proof原字節與owner完整物件保持，包含entryIndex。舊封存及上輪根外exit0原件逐份核對。
- 累計83,519欄已審、50,361欄待審；12,538種英文已審，30,292種仍有未審出現。
- 329份proof、13,157個records；provenance texts29,316、adaptations84,902。
- 紅測精確拒絕首個舊取得句；正式繁英兩例通過。每語48欄直接顯示、104搜尋、60幾何及18技能版本；合計96顯示、208搜尋、120幾何。
- catalog12目標與skills15技能18版本共30次visit；每次驗1440及322寬。全部29個skills取得索引逐一讀回。搜尋按每句每套資料首欄核對英文、新譯及舊譯去重查詢。
- 六個HTTP資料包完整原始位元組與public、dist相同。四張322×1100原圖經主代理直接檢視；無頁面錯誤或個人寫入。
- 1,330項測試、36個測試檔、typecheck、build及全庫audit通過。src、scripts、tests、e2e及固定來源原字節保持。

507項numeric diagnostics與2,026個unverified English保持。技能效果、數值、生成、座標、捕捉、路線、時序與玩法仍待審。
根外程序只驗完整性；代理審讀不構成獨立語義複審。四旗標fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified均false。完整逐句校對持續。

[PROTOCOL]: Update this header on change, then check AGENTS.md
