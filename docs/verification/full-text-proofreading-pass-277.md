# 第277輪：十八NPC與十八取得身份

本輪閱讀十八段完整取得句與46欄。
46個新owner；46欄改文，沒有舊owner遷移。
catalog10欄、skills36欄；322份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Xisni Dream Haunt (Mourning Veil Falls) | Xisni Dream Haunt（哀傷之幕瀑布） | 2 |
| Xuekao, the Deceptive (Pongmei Valley) | Xuekao, the Deceptive（朋美谷） | 2 |
| Yakun Trueshot (Moddok Crevice) | Yakun Trueshot（摩多克裂縫） | 4 |
| Yamesh Mindclouder (Vehtendi Valley) | Yamesh Mindclouder（巍天帝峽谷） | 4 |
| Yammiron, Ether Lord (The Mirror of Lyss) | Yammiron, Ether Lord（麗之鏡湖） | 2 |
| Yammirvu, Ether Guardian (The Hidden City of Ahdashim) | Yammirvu, Ether Guardian（隱藏之城 哈達辛） | 2 |
| Yino Burlyhaunch (Borlis Pass) | Yino Burlyhaunch（柏里斯通道） | 1 |
| Zaim Grimeclaw (Sanctum Cay) | Zaim Grimeclaw（神聖沙灘） | 3 |
| Zalnax (Vloxen Excavations) | Zalnax（弗洛森古蹟） | 4 |
| Zalo Soulhaunch (The Scar) | 鬼腳紮洛（斷崖） | 4 |
| Zarr MentalMelt (Sage Lands) | 精神毀滅者雜勒（賢者領地） | 1 |
| Zealot Sheoli (Nundu Bay) | Zealot Sheoli（納度灣） | 3 |
| Zeki Lament (Riverside Province) | 悲痛的傑奇（河畔地帶） | 3 |
| Zelnehlun Fastfoot (The Floodplain of Mahnkelon) | Zelnehlun Fastfoot（曼克隆氾濫平原） | 3 |
| Zhu Hanuku (Boreas Seabed) | Zhu Hanuku（風神海床） | 1 |
| Ziinfaun Lifeforce (Xaquang Skyway) | Ziinfaun Lifeforce（夏安便道） | 2 |
| Ziyad Soulreaper (D'Alessio Seaboard) | Ziyad Soulreaper（達雷西海濱） | 2 |
| Zukra Cadava (Divinity Coast) | Zukra Cadava（神聖海岸） | 3 |

三姓名依固定中文證據，十五姓名完整保留英文。
回退只限固定證據，不推斷全球缺名。
十八段為8合作任務、9探索區與1地城。
風神海床修正北風之神海底的逐字誤譯。
13220/r21858第1行為風神海床主線任務模板。
16745第58行、16746第21行補合作任務身份。
隱藏之城 哈達辛依16128第283行與18160第115行。
保留隱藏之城．哈達辛為來源異寫。
七既有任務各補16745與16746固定引用。
納度灣13/44、神聖海岸14/45、達雷西海濱29/60。
神聖沙灘32/63、柏里斯通道35/66、摩多克裂縫37/68。
河畔地帶57/20；斜線依16745/16746行號。
Sage Lands採賢者領地，排除荒原錯別名。
十局部terms新增19引用；中央terms原字節保持。
32基礎技能含9精英及23普通技能，分別21及25欄。
三PvP組共7欄，含3個實際PvP取得欄。
46改文欄保留舊譯搜尋；OpenCC按固定算法重算。

## 品質自查與待審界限

英文71窗口1939行，全部直接讀，沒有歷史引用。
18NPC全文582行；32完整Acquisition及邊界711行。
32技能含33目標取得行，Energy Surge同頁含兩NPC。
Cruel Spear止於檔尾德文連結，沒有下一節標題。
3PvP全文101行；3base前30行共90行另讀。
18地點選段545行；3212行全文原計畫保留。
不稱已讀18地點全文。
中文49窗口1220行，46全文及3選段，沒有空頁。
16127為18行、16128為67行、18160為507行。
5730行中文全文原計畫保留，不稱3頁全文已讀。
預讀與當前快照逐列相等，不重複增算。
362掃描全部metadata、37標題與36完整terms主讀。
156原文引用同頁同列已讀窗口，206原文逐列另讀。
15英文姓名標點正規化補查無額外命中。
46完整欄位含key、現譯、owner、baseline、references與三hash已讀。
25警示與18候選理由主讀，不冒稱所有evidence物件已讀。
276根外exit0且seal一致，只授程序完整性。
代理程序核查不代替直接閱讀，不授語義複審。
Pongmei的ingame name=Ferndale衝突不改朋美谷。
Zelnehlun的尚未完成任務與任務active措辭不合併。
Yino、Ziyad、Zukra各一點與另外五首領共用。
Zalo六點與另外五首領共用；Zaim與Zeki未給點數。
Zalnax正文與首領表第2層；map1第1層不作所在層。
Zalnax與Xalnax命名異常及前置待審。
MentalMelt特殊大小寫保留。
旅者歷程把Sage Lands誤標荒原，排除該別名。
同頁493、1311、2958把The Wilds與Sage Lands分開。
Harrier’s Toss啟動時間PvE1/2、PvP1。
Crippling Anguish的PvE含減攻速，兩版退化等數值不同。
Signet of Agony回復時間PvE8、PvP20。
版本身份不授效果、數值、機制或捕捉玩法批准。
生成、捕捉、前置、路線、時序、模式、數值、效果與玩法待審。
未獲獨立語義複審、人工批准或遊戲內核驗。

## 驗證

繁中紅測抓到首筆Xisni舊譯差異，採納前輸入不變。
語言編譯、覆蓋、型別、1330單元與正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
9個catalog與32個skills實體，46欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
每語46顯示、84搜尋、82幾何核對。
繁英合計92顯示、168搜尋、164幾何核對。
幾何依41實體的兩種寬度計算，與搜尋數分開。
四張322×1100原圖直接檢視，取得行沒有橫向裁切。
46綁定以HTTP原字節比對public與dist，六包一致。
Service Worker停用，個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage與provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言與英文資料包保持原字節。
離線清單與啟動預快取按固定算法重算。
507診斷與2026未核實英文保持。

## 後續改進

累計審讀83274字段；仍有50606字段待審。
已審不同英文12490段，未審出現仍有30340段。
兩種不同英文集合有重疊，不相加推算總數。
累計323份proof與13109條記錄。
texts29364、adaptations84657。
四旗標均false，完整逐句校對未完成。
繼續完整逐句校對，來源條件與身份批准分開。
未提交、推送、發布或部署。
[PROTOCOL]: Update this header on change, then check AGENTS.md
