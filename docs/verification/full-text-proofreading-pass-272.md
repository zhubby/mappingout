# 第272輪：十八NPC與十四取得身份

本輪閱讀十八段完整取得句與53欄。
53個新owner；53欄改文，沒有舊owner遷移。
catalog12欄、skills41欄；317份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Tachi Forvent (Kessex Peak) | Tachi Forvent（凱席斯山峰） | 3 |
| Tahmu (Nahpui Quarter) | Tahmu（納普區） | 2 |
| Tain the Corrupter (Yatendi Canyons) | Tain the Corrupter（亞天帝峽谷） | 3 |
| Talous the Mad (Rhea's Crater) | Talous the Mad（席亞火山口） | 2 |
| Tama Blessedhoof (The Wilds) | Tama Blessedhoof（荒原） | 2 |
| Tang Stonecut (Vulture Drifts) | Tang Stonecut（禿鷹沙丘） | 2 |
| Tanzit Razorstone (Sorrow's Furnace) | 銳岩坦席特（悲傷熔爐） | 3 |
| Tarlok Evermind (Ferndale) | Tarlok Evermind（蕨谷） | 2 |
| Tarnok Forgerunner (Sorrow's Furnace) | 熔爐操作者塔諾克（悲傷熔爐） | 2 |
| Tarom Rockbreaker (Plains of Jarin) | Tarom Rockbreaker（賈林平原） | 2 |
| Taskmaster Bellok (Vloxen Excavations) | Taskmaster Bellok（弗洛森古蹟） | 4 |
| Taskmaster Larn (Attack on Jalis's Camp) | Taskmaster Larn（攻擊亞里斯的陣營） | 5 |
| Taskmaster Nard (Attack on Jalis's Camp) | Taskmaster Nard（攻擊亞里斯的陣營） | 5 |
| Taskmaster Sadi-Belai (Kodonur Crossroads) | Taskmaster Sadi-Belai（科登諾路口） | 3 |
| Taskmaster Suli (Kodonur Crossroads) | Taskmaster Suli（科登諾路口） | 3 |
| Taskmaster Vanahk (Kodonur Crossroads) | Taskmaster Vanahk（科登諾路口） | 2 |
| Tenezel the Quick (Holdings of Chokhin) | Tenezel the Quick（舟克辛卷藏室） | 4 |
| Tenshek Roundbody (The Hidden City of Ahdashim) | Tenshek Roundbody（隱藏之城 哈達辛） | 4 |

兩個直接中文姓名與十六個完整英文姓名分列。
銳岩坦席特依12944/r18435；岩字依直接模板。
熔爐操作者塔諾克依12948/r18439直接模板。
英文回退只限固定證據，不推斷全球缺名。
十八括號為10探索、5合作任務、1地監及2支線。
十四不同身份為9探索、3合作任務、1地監及1支線。
科登諾路口依16745第51行與16746第14行。
隱藏之城 哈達辛依16128第283行與18160第115行。
空格保持；中點變體及科登諾入口衝突分列。
兩個局部terms共四引用；中央terms原字節保持。
納普區任務、探索區與據點分開。
荒原合作任務不以旅者outpost引用定名。
悲傷熔爐為地下探索區；弗洛森古蹟為地監。
攻擊亞里斯的陣營是Secondary支線任務。
64059/r2625524亦列minimission，不當合作任務或地名。
Taskmaster與Commander、Corporal、Lieutenant身份分綁。
不把技能表內技能名套作NPC中文姓名。
31基礎技能含10精英與21普通；53欄26精英27普通。
兩PvP組共8欄，含3個實際PvP取得欄。
Penetrating Attack與Escape的版本分別綁定。
傷害、施法及近戰結束條件只供分版。
53改文欄保留舊譯搜尋；OpenCC按固定算法重算。

## 品質自查與待審界限

英文63窗口3443行：23新705行、40同文引用。
新讀18NPC全文547行、4技能窗口44行及任務全文114行。
31技能完整Acquisition、前兩行與下一節678行直接讀。
中文26窗口658行：7新504行、19同文引用。
21完整窗口與5選行窗口分列；5614行原計畫保持。
旅者歷程407選行不是4045行全文。
402名稱掃描、269文本組、全metadata、18標題與32terms主讀。
53完整欄位含key、現譯、owner、baseline、references與三hash已讀。
兩PvP全文60行、兩base前30行60行另讀。
十四地點各前20行280行另讀，不稱十四全文。
四補充中文全文154行及隱藏之城三選行另讀。
兩NPC短模板及三選行與新窗口重疊，不增算新窗口。
22警示主讀；不冒稱所有證據物件逐欄實讀。
準備腳本曾把Penetrating Attack兩欄誤設三欄，失敗原件保留。
精英欄字串與整數比較造成0統計；有效警示v2改為26欄。
候選文字、理由與綁定保持；沒有將錯誤統計寫入產品。
59直接引用綁18原件；259／260固定副本供引用。
258固定副本只保存狀態，不稱有效引用。
261至266不供重用，不推斷現行封存狀態。
271根外程序exit0且seal前後一致，只授程序完整性。
代理名稱建議不代替主讀，不授獨立語義複審。
本批只審取得整句NPC姓名與括號身份。
Tachi困難模式、Tah Mu拼法及路線、Tama生成待審。
Tanzit與Tarnok生成verify、Bellok第2層與bug待審。
Tenezel任務排除與Larn、Nard波次攻略仍待審。
Armor of Sanctity的Justiciar Kimii及Death Nova的Cerris缺閉括號待審。
生成、捕捉、前置、路線、時序、模式、數值與玩法仍待審。
未獲獨立語義複審、人工批准或遊戲內核驗。

## 驗證

採納前繁中紅測須抓到舊譯差異。
語言編譯、覆蓋、型別、1330單元與正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
10個catalog與31個skills實體，53欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
每語53顯示、90搜尋、82幾何核對。
繁英合計106顯示、180搜尋、164幾何核對。
四張320原圖直接檢視，取得行沒有橫向裁切。
53綁定以HTTP原字節比對public與dist，六包一致。
Service Worker停用，個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage與provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言與英文資料包保持原字節。
離線清單與啟動預快取按固定算法重算。
507診斷與2026未核實英文保持。

## 總進度

累計審讀83049字段；仍有50831字段待審。
已審不同英文12400段，未審出現仍有30430段。
兩種不同英文集合有重疊，不相加推算總數。
累計318份proof與13019條記錄。
texts29454、adaptations84432。
四旗標均false，完整逐句校對未完成。
未提交、推送、發布或部署。
[PROTOCOL]: Update this header on change, then check AGENTS.md
