# 第202輪：47名稱的據點、地城、任務條件與NPC角色

本輪批准47個通用名稱、511個新字段綁定。
每個同文字段分別核對固定來源及角色。
沒有舊owner遷移；顯示文字保持。
版本維持1.4.10。

## 核心實作

| 英文名稱 | 繁體名稱 | 新字段 |
|---|---|---:|
| The Catacombs | 地下墓穴 | 13 |
| The False Gods | 假神 | 13 |
| Bogroot Growths | 泥塘根源地 | 12 |
| Breaker Hollow | 斷崖谷 | 12 |
| Featherclaw | 利爪培得 | 12 |
| Hall of Monuments | 史蹟殿堂 | 12 |
| Pytt Spitespew | 惡吐皮特 | 12 |
| Thul Boulderrain | 石冰雹修勒 | 12 |
| Cairn the Destroyer | 破壞者凱恩 | 11 |
| Cairn the Relentless | 無情的凱恩 | 11 |
| Captain Langmar | 隊長連瑪 | 11 |
| Champion's Dawn | 勇士曙光 | 11 |
| Cold as Ice | 冷冰冰 | 11 |
| Digo Murkstalker | 黑暗潛行者戴高 | 11 |
| Dosakaru Fevertouch | 疾病之觸渡盛狩琉 | 11 |
| Geckokaru Earthwind | 大地之風給考卡露 | 11 |
| Goss Darkweb | 黑網高斯 | 11 |
| Grun Galesurge | 疾風各侖 | 11 |
| Harvest Temple | 豐收神殿 | 11 |
| Jyth Sprayburst | 爆浪基什 | 11 |
| Mercia the Smug | 驕傲的莫西亞 | 11 |
| Optimus Caliph | 卡利發奧普利斯 | 11 |
| Quickroot | 敏捷之根 | 11 |
| Sarlic the Judge | 判官沙立克 | 11 |
| Seafarer's Rest | 航海者休憩處 | 11 |
| Shards of Orr | 歐爾殘跡 | 11 |
| Skintekaru Manshredder | 人類破壞者斯肯卡露 | 11 |
| Spindle Agonyvein | 憤怒血脈史賓德 | 11 |
| The Barradin Estate | 巴拉丁領地 | 11 |
| Umbral Grotto | 陰影石穴 | 11 |
| Willa the Unpleasant | 討厭的威拉 | 11 |
| Ashford Abbey | 灰色淺灘修道院 | 10 |
| Aspenwood Gate (Luxon) | 楊木大門(勒克森) | 10 |
| Darkrime Delves | 黑霜洞穴 | 10 |
| Foible's Fair | 佛伊伯市集 | 10 |
| Jade Flats (Luxon) | 翡翠淺灘(勒克森) | 10 |
| Marika Granitehand | 石拳麻立卡 | 10 |
| O Brave New World | 噢! 壯觀的新世界 | 10 |
| Sepulchre of Dragrimmar | 爪格林瑪墳墓 | 10 |
| Skitt Skizzle | 斯克史奇梭 | 10 |
| Slavers' Exile | 奴隸商人放逐地 | 10 |
| Smukk Foombool | 司摩克芬布 | 10 |
| Sunspear Sanctuary | 日戟避難所 | 10 |
| The Cipher of Melandru | 梅蘭朵的刻文 | 10 |
| Tsumei Village | 蘇梅村 | 10 |
| Ulhar Stonehound | 靈魂荊棘烏洛 | 10 |
| Zin Ku Corridor | 辛庫走廊 | 10 |

511字段均為原有獨立名稱；325個catalog、68個quests與118個skills字段分別綁定。
名稱同文閉包全部納入；沒有舊owner或owner遷移。

## 品質自查與來源界限

48候選英文身份前40行或較短全文及中文名稱窗口已讀。
排除Ring of Fire Islands整組10字段後，本輪批准47名稱。
中文一行模板讀全文，長文只讀全部名稱命中前後兩行。
511字段逐欄核對key、現譯與固定引用身份。
269份固定引用頁讀所有名稱命中及前後一行。
另補讀兩份任務表頭、生成條件父項、兩精英區Getting there及寺廟戰場區塊。
沒有直接名稱的共享模板只作依賴，沒有宣稱引用全文已審。
The Catacombs：崩壞前探索區；與Catacombs of Kathandrax地城分開。取得欄位為崩壞前任務所在地。
The False Gods：Secondary任務；Brother Mizar於Temple of the Ages提供，名稱不批准六職業獎勵整句。title是授技任務名；areas是Abbot Ramoth於此任務期間出現的條件，不是地名。
Bogroot Growths：兩層地城；Tekks’s War與Giriff’s War為兩個相連任務，名稱不合併任務。quests名稱為地城活動，Tekks’s War及Giriff’s War是不同任務；取得地點仍為此地城。
Breaker Hollow：The Jade Sea據點；Archipelagos與Mount Qinkai出口，與同名地區未合併。Befriending the Luxons的表格格為Location，與Eurus授任NPC分開。
Featherclaw：Griffon幻術師頭目，28(30)；與Raptorhawk及Old Red Claw共用三生成點。各catalog記錄、地圖點及取得title共用固定NPC身份；不同生成位置不代表不同NPC。
Hall of Monuments：Far Shiverpeaks探索區，game link646；個人化區域，不等同單一monument。九個givenAt是任務取得地點；只核Guild Wars個人化區域名稱，不核GW2同名區域。
Pytt Spitespew：Ring of Fire幻術師頭目，Rider，28(30)；與Grun Galesurge及Jyth Sprayburst共用生成點。各catalog記錄、地圖點及取得title共用固定NPC身份；不同生成位置不代表不同NPC。
Thul Boulderrain：Snake Dance的Giant遊俠頭目，28(30)；與Kor Stonewrath共用生成點，不保證每次出現。各catalog記錄、地圖點及取得title共用固定NPC身份；不同生成位置不代表不同NPC。
Cairn the Destroyer：Abaddon’s Mouth任務的Jade construct戰士頭目，28(30)；與其他Cairn分開。各catalog記錄、地圖點及取得title共用固定NPC身份；不同生成位置不代表不同NPC。
Cairn the Relentless：Abaddon’s Mouth任務的Jade construct遊俠頭目，28(30)；與Cairn the Troubling及Destroyer分開。各catalog記錄、地圖點及取得title共用固定NPC身份；不同生成位置不代表不同NPC。
Captain Langmar：Ebon Vanguard首領，Human戰士20(20)，Eye of the North及Bonus Mission Pack；與崩壞前Lieutenant Langmar分開。兩個acquisition/areas/0實際是from授任NPC，九個givenBy亦是NPC；不批准為地名。
Champion's Dawn：Istan據點；Cliffs of Dohjok與Plains of Jarin相連。中文只讀旅者名稱窗口。攻略分號小節指據點；防守任務完整正文另審。
Cold as Ice：Secondary solo minimission；Sif Shadowhunter於Sifhalla提供，對Glacial Griffon；與技能或據點分開。title是授技任務；areas為Glacial Griffon僅此任務期間生成的條件，不是地名。
Digo Murkstalker：Nightmare幻術師頭目level28，Iron Mines of Moladune任務，兩可能生成點與Balt及Ceru共用；不保證出現。各catalog記錄、地圖點及取得title共用固定NPC身份；不同生成位置不代表不同NPC。
Dosakaru Fevertouch：Perdition Rock的Dragon/Drake死靈頭目28(30)，三個共享生成點；不保證出現。各catalog記錄、地圖點及取得title共用固定NPC身份；不同生成位置不代表不同NPC。
Geckokaru Earthwind：Perdition Rock的Dragon/Drake元素頭目28(30)，三個共享生成點；不保證出現，東北卡牆bug另審。各catalog記錄、地圖點及取得title共用固定NPC身份；不同生成位置不代表不同NPC。
Goss Darkweb：Abaddon’s Mouth任務的Dryder死靈頭目28(30)，共享生成點且不保證出現。各catalog記錄、地圖點及取得title共用固定NPC身份；不同生成位置不代表不同NPC。
Grun Galesurge：Ring of Fire任務的Rider僧侶頭目28(30)，與Pytt及Jyth共用生成點。各catalog記錄、地圖點及取得title共用固定NPC身份；不同生成位置不代表不同NPC。
Harvest Temple：The Jade Sea據點，須完成Unwaking Waters任務；出口為explorable版Unwaking Waters。只批准寺廟共同地點名。據點與Unwaking Waters任務內寺廟戰場分為不同role，不批准為同一實例。
Jyth Sprayburst：Ring of Fire的Rider元素使頭目28(30)，與Pytt及Grun共用生成點。各catalog記錄、地圖點及取得title共用固定NPC身份；不同生成位置不代表不同NPC。
Mercia the Smug：Mursaat幻術頭目，同在兩個mission出現；與Cairn等共享生成點。各catalog記錄、地圖點及取得title共用固定NPC身份；不同生成位置不代表不同NPC。
Optimus Caliph：Mursaat元素頭目，同在兩個mission出現；Abaddon’s Mouth僅右下生成點。各catalog記錄、地圖點及取得title共用固定NPC身份；不同生成位置不代表不同NPC。
Quickroot：Lornar’s Pass的Plant僧侶頭目28(30)，與Clobberhusk等共享生成點。各catalog記錄、地圖點及取得title共用固定NPC身份；不同生成位置不代表不同NPC。
Sarlic the Judge：Abaddon’s Mouth的Mursaat死靈頭目28(30)，與Mercia等共享生成點。各catalog記錄、地圖點及取得title共用固定NPC身份；不同生成位置不代表不同NPC。
Seafarer's Rest：The Jade Sea據點，出口Rhea’s Crater與Silent Surf；技能導師Rayea。NPC位置、出口及givenAt均指固定據點。
Shards of Orr：三層地城，Lost Souls為相連任務；中文只讀精英技能捕捉頁名稱前後兩行。quests名稱為地城活動，Lost Souls是相連任務；取得字段為Cursed Brigand所在地。
Skintekaru Manshredder：Perdition Rock的Dragon戰士頭目28(30)，三位置共享且可被普通Drake替代。各catalog記錄、地圖點及取得title共用固定NPC身份；不同生成位置不代表不同NPC。
Spindle Agonyvein：Abaddon’s Mouth的Dryder僧侶頭目28(30)，四生成位置且不保證出現。各boss記錄共用固定NPC身份；名稱批准不證明地圖點或生成數量完整。
The Barradin Estate：崩壞前Ascalon據點，出口Green Hills County；與Duke Barradin人物分開。技能取得字段為崩壞前任務所在地，與Duke Barradin人物分開。
Umbral Grotto：Tarnished Coast據點與Slavers’ Exile遠征集結處；中文旅者長文名稱窗口只核名稱。兩組zone記錄共用據點名稱；Drunken Master取得地點是Deeprunner’s Map任務所在地。
Willa the Unpleasant：Abaddon’s Mouth的Mursaat僧侶頭目28(30)，與Cairn等共用位置。各catalog記錄、地圖點及取得title共用固定NPC身份；不同生成位置不代表不同NPC。
Ashford Abbey：崩壞前Ascalon據點，出口Lakeside County與The Catacombs。技能取得字段為崩壞前任務所在地，不擴到崩壞後Sardelac Sanitarium。
Aspenwood Gate (Luxon)：The Jade Sea的Luxon據點，與Fort Aspenwood戰場及Kurzick版分開。Luxon據點與Fort Aspenwood戰場、同名任務及Kurzick版分開。
Darkrime Delves：Bjora Marches相連三層地城，The Misanthropic Jotun Principle另為任務。quests名稱為地城活動，The Misanthropic Jotun Principle另為任務；取得字段為Grelk Icelash或Havok-kin所在地。
Foible's Fair：崩壞前Ascalon據點，出口Wizard’s Folly；崩壞後位置不可探索。取得字段為Vassar或Ralena授予的崩壞前任務所在地。
Jade Flats (Luxon)：The Jade Sea的Luxon據點，與Jade Quarry戰場和同名任務分開。Luxon據點與Jade Quarry戰場、同名任務及Kurzick版分開。
Marika Granitehand：Iron Mines of Moladune的Stone Summit矮人戰士頭目28(30)，隨機生成且共享位置。各catalog記錄、地圖點及取得title共用固定NPC身份；不同生成位置不代表不同NPC。
O Brave New World：Blorf在Vlox’s Falls授予的Secondary任務；授技能與地點角色分開。title是授技任務；areas為Shock of Destruction在Arbor Bay於此任務期間生成的條件。
Sepulchre of Dragrimmar：兩層地城，出口Drakkar Lake，The Anvil of Dragrimmar為相連任務。quests名稱為地城活動，The Anvil of Dragrimmar另為任務；取得字段為Regent of Ice或Fragment of Antiquities所在地。
Skitt Skizzle：Ice Floe的Imp元素頭目28(30)，與Nebo Terrace的Skitt the Skizzle分開。各catalog記錄、地圖點及取得title共用固定NPC身份；不同生成位置不代表不同NPC。
Slavers' Exile：五層精英地城，出口Verdant Cascades；The Last Hierophant另為任務。quests名稱為地城活動，The Last Hierophant的givenAt為此地城；不合併任務名稱。
Smukk Foombool：Snake Dance的Troll戰士頭目26(30)，與兩名頭目共享位置且不保證生成。各catalog記錄、地圖點及取得title共用固定NPC身份；不同生成位置不代表不同NPC。
Sunspear Sanctuary：Kourna地下Town，出口Command Post與Marga Coast；兩中文長頁共17名稱窗口。五個givenAt及表格Location格指Town；Command Post為相鄰探索區。
The Cipher of Melandru：Kerrsh在Tarnished Haven授予的Secondary任務；與刻文物品及Facet of Creation分開。title是授技任務；areas與目標Notes中的獨立名稱為影響生成的任務條件，不是刻文物品或地名。
Tsumei Village：Shing Jea Island據點，出口Panjiang Peninsula與Sunqua Vale。取得地點為Captain Bei Chi於A Treaty’s a Treaty期間出現的據點；任務條件整句另審。
Ulhar Stonehound：Stone Summit矮人遊俠頭目，在Traveler’s Vale、Borlis Pass及Thunderhead Keep共用身份，等級分開。三個場景共用同一NPC身份，等級及取得技能按場景分開。
Zin Ku Corridor：Kaineng City據點、導師Tombo及精英區入口；不是Temple of the Ages的別名身份。requirements為FoW與UW進入地點；Tombo導師所在地與Yokuni分開，不批准為Temple of the Ages別名。

Harvest Temple只批准共同地點名；據點與任務戰場保留不同role及實例。
Ring of Fire Islands的catalog/regions/1:3/name缺直接固定引用，整組10字段暫緩。
原48名稱scout、來源缺口與部分閱讀紀錄原字節保持。
中文舊內容、完整正文、條件整句與alias身份仍另審。
Avatar of Dwayna整組7字段與Dark Aura整組5字段繼續排除。
第68、79、81、85、88、102及104輪歷史暫緩保持。

## 驗證

採納前47身份與511字段dry-run通過。
正式prepare之前另執行完整語義預檢；名稱、字段與引用頁各自實算。
首次完整單元1320通過、1例超過5秒；失敗原件保持。
相同5秒上限單檔11例及完整重跑1321例通過；沒有改測試、提高上限或開啟retry。
固定audit.py沿用12名稱舊斷言；recovery/audit.py修為47，原工具保持。
語言編譯、覆蓋、型別、正式構建與恢復稽核通過。
全庫稽核通過：248份proof、11,938條記錄，沒有owner遷移。
src、scripts、tests、e2e、public及dist全樹原字節保持。
沒有新增瀏覽器執行；第157輪40例Chrome只作相同產物的既有證據。
不宣稱既有瀏覽器案例逐項覆蓋本輪47個名稱。
507項數字診斷及accuracy-audit原字節保持。
2,026項未核實英文保持；provenance仍為pending。
textOrigins為30,534；adaptations為79,935。
根外程序只驗完整性，不授予獨立語義複審。

## 改進方向與累計進度

累計已審78,550字段，仍有55,330字段待審。
已審不同英文11,324段；仍有未審出現的不同英文31,511段。
全文逐文本校對未完成；後續繼續核對其他名稱與完整正文。
Ring of Fire Islands整組待補根地區欄位的直接固定引用。
Temple of the Ages的既有alias「辛庫走廊」仍未獲身份批准。
fullGoalComplete、independentPeerReview、humanApprovalGranted及inGameVerified均為false。
未提交、推送、發布、部署或升版。

[PROTOCOL]: Update this header on change, then check AGENTS.md
