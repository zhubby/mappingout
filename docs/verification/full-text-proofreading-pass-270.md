# 第270輪：十八NPC與十六取得身份

本輪閱讀十八段完整取得句與46欄。
46個新owner；46欄改文，沒有舊owner遷移。
catalog8欄、skills38欄；315份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Skintekaru Manshredder (Perdition Rock) | 人類破壞者斯肯卡露（破滅石） | 2 |
| Skitt Skizzle (Ice Floe) | 斯克史奇梭（浮冰） | 4 |
| Skitt the Skizzle (Nebo Terrace) | Skitt the Skizzle（尼伯山丘） | 3 |
| Sky Quickfeather (Divinity Coast) | Sky Quickfeather（神聖海岸） | 2 |
| Slikk Sandhopper (North Kryta Province) | Slikk Sandhopper（科瑞塔北部） | 4 |
| Slog Bloodsplatter (Diessa Lowlands) | Slog Bloodsplatter（底耶沙低地） | 1 |
| Slonak Copperbark (Iron Mines of Moladune) | 銅皮斯羅納（莫拉登礦山） | 2 |
| Smoke Kindlefist (Special Ops: Flame Temple Corridor) | Smoke Kindlefist（Special Ops: Flame Temple Corridor） | 5 |
| Smukk Foombool (Snake Dance) | 司摩克芬布（蛇舞） | 4 |
| Smuush Fatfist (North Kryta Province) | Smuush Fatfist（科瑞塔北部） | 2 |
| Snap the Braineater (Tangle Root) | 食腦者斯耐（糾結之根） | 2 |
| Snapjaw Windshell (Archipelagos) | Snapjaw Windshell（群島） | 2 |
| Snyk the Hundred Tongue (Abaddon's Mouth) | 百舌斯尼科（地獄隘口） | 2 |
| Sotanaht the Tomb Guardian (Vloxen Excavations) | Sotanaht the Tomb Guardian（弗洛森古蹟） | 4 |
| Sourbeak Rotshell (Silent Surf) | Sourbeak Rotshell（寂靜之浪） | 3 |
| Spar the Ravager (Fort Ranik) | 破壞者示巴（瑞尼克要塞） | 1 |
| Spazz Mindrender (The Great Northern Wall) | 心靈之痛史帕茲（北方長城） | 1 |
| Spindle Agonyvein (Abaddon's Mouth) | 憤怒血脈史賓德（地獄隘口） | 2 |

九個直接中文姓名與九個完整英文姓名分列。
Skitt Skizzle是浮冰Imp；Skitt the Skizzle是尼伯山丘Skale。
後者保留完整英文，不共用斯克史奇梭。
英文回退只限固定證據，不推斷全球缺名。
十八括號為10探索、6合作任務、1支線與1地監。
十六不同身份為9探索、5合作任務、1支線與1地監。
Special Ops: Flame Temple Corridor保留完整英文支線名。
77420/r2697859的Secondary不作地點或合作任務。
Spar由拉尼克堡改為瑞尼克要塞，依17464/r27276。
第2行任務攻略與第65行Spar直接建立任務身份。
五合作任務補11局部引用；中央terms原字節保持。
弗洛森古蹟為地監；第3層仍待審。
寂靜之浪不採尼伯山丘錯貼；糾結之根不採糾結之恨。
31基礎技能含8精英與23普通；46欄含18精英與28普通。
五PvP組共14欄，含6個實際PvP取得欄。
Mind Wrack有兩個NPC取得行，各分兩版本。
Mind Freeze、Aegis、Go for the Eyes及Spoil Victor另綁PvP頁。
五組數值或作用對象差異只供分版，不授機制批准。
46改文欄保留舊譯搜尋；OpenCC按固定算法重算。

## 品質自查與待審界限

英文65窗口3611行：24新939行、41同文引用。
新讀18NPC全文534行、4技能窗口42行、兩地點全文363行。
31技能完整Acquisition、前兩行與下一節共709行直接讀。
中文58窗口624行：22新151行、36同文引用。
55完整窗口與3選行窗口分列；1214行全文原計畫保持。
4926、5117與16127是選行，不稱三頁全文。
505名稱掃描、全metadata、346文本組、45標題及34terms主讀。
原草稿尚未讀完敘述保持；後續完成收據補足。
兩補充中文原頁全文172行另直接讀。
4588舊Vatlaaw首領表不授批准；17464仍需翻譯。
五PvP原頁全文186行、五base前30行150行另讀。
十六地點各前20行共320行另讀，不稱十六全文。
46完整欄位含key、現譯、owner、baseline、references與三hash已讀。
22警示主讀；不冒稱所有證據物件逐欄實讀。
77直接引用綁22原件；258固定副本供引用。
259／260固定副本僅保存狀態，不稱有效引用。
261至266不供重用，不推斷其目前封存狀態。
269根外程序exit0且seal前後一致；不授獨立語義審核。
本批只審取得整句NPC姓名與括號身份。
Smoke兩場景與任務期間、Sourbeak任務排除仍待審。
Sotanaht樓層、Snyk困難屬性與所有共用生成條件仍待審。
生成、捕捉、前置、路線、時序、模式、數值與玩法仍待審。
未獲獨立語義複審、人工批准或遊戲內核驗。

## 驗證

採納前繁中紅測在Skintekaru舊譯失敗。
語言編譯、覆蓋、型別、1330單元與正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
8個catalog與31個skills實體，46欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
每語46顯示、78搜尋、78幾何核對。
繁英合計92顯示、156搜尋、156幾何核對。
四張320原圖直接檢視，兩資料集均定位Skintekaru。
46綁定以HTTP原字節比對public與dist，六包一致。
Service Worker停用，個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage與provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言與英文資料包保持原字節。
離線清單與啟動預快取按固定算法重算。
507診斷與2026未核實英文保持。

## 總進度

累計審讀82950字段；仍有50930字段待審。
已審不同英文12364段，未審出現仍有30466段。
兩種不同英文集合有重疊，不相加推算總數。
累計316份proof與12983條記錄。
texts29490、adaptations84333。
四旗標均false，完整逐句校對未完成。
未提交、推送、發布或部署。
[PROTOCOL]: Update this header on change, then check AGENTS.md
