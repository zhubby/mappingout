# 第276輪：十八NPC與十八取得身份

本輪閱讀十八段完整取得句與44欄。
44個新owner；44欄改文，沒有舊owner遷移。
catalog12欄、skills32欄；321份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Vokur Grimshackles (Sorrow's Furnace) | 恐怖鏈條佛克（悲傷熔爐） | 3 |
| Vook Foomble (Salt Flats) | Vook Foomble（鹽灘） | 4 |
| Vrek Qwek Spek (Dragon's Gullet) | Vrek Qwek Spek（巨龍峽灣） | 2 |
| Vulg Painbrain (Ring of Fire) | 大力士弗格（火環群島） | 2 |
| Wagg Spiritspeak (Ferndale) | Wagg Spiritspeak（蕨谷） | 3 |
| Wandalz the Angry (Bahdok Caverns) | Wandalz the Angry（巴多克洞穴） | 3 |
| Wavecrest Stonebreak (Rhea's Crater) | Wavecrest Stonebreak（席亞火山口） | 2 |
| Whiskar Featherstorm (Griffon's Mouth) | 羽風暴威斯卡（獅鷲獸隘口） | 1 |
| Whispering Ritual Lord (Silent Surf) | Whispering Ritual Lord（寂靜之浪） | 2 |
| Wieshur the Inspiring (Domain of Secrets) | Wieshur the Inspiring（奧秘領地） | 2 |
| Willa the Unpleasant (Abaddon's Mouth) | 討厭的威拉（地獄隘口） | 2 |
| Wing, Three Blade (Bukdek Byway) | 三刃 溫（巴德克小徑） | 2 |
| Winglord Caromi (The Black Curtain) | Winglord Caromi（黑色帷幕） | 3 |
| Wissper Inssani (Elona Reach) | 威斯波音沙尼（伊洛那流域） | 2 |
| Woho Sacredhide (Silverwood) | 神聖甲皮烏胡（銀樹） | 2 |
| Wroth Yakslapper (Grenth's Footprint) | 犛牛打者烏司（古蘭斯的足跡） | 3 |
| Wyng Soothingclaw (Nebo Terrace) | Wyng Soothingclaw（尼伯山丘） | 3 |
| Wyt Sharpfeather (Mineral Springs) | 銳翅維特（礦物泉源） | 3 |

九姓名依固定中文證據，九姓名完整保留英文。
英文回退只限固定證據，不推斷全球缺名。
十八段為3合作任務及15探索區，地點各不重複。
三刃 溫修正機翼，三葉片的逐字誤譯。
13077英名及地點與13075技能取得行一致。
13078英名支持姓名；第5行錯圖片不採。
13076同名模板正文為Geckokaru Earthwind，排除正證。
三合作任務與據點地區分開，各補兩固定引用。
火環群島依16745第25行及16746第56行。
地獄隘口依16745第12行及16746第43行。
伊洛那流域依16745第64行及16746第27行。
奧秘領地依16128第519行；奧秘之門外是附註。
Silent Surf排除尼伯山丘錯別名，採寂靜之浪。
六局部terms共9新增引用及1既有引用精確行補充。
三任務6引用、Wing3引用；中央terms原字節保持。
27基礎技能含12精英及15普通技能，分別26及18欄。
四PvP組共10欄，含4個實際PvP取得欄。
44改文欄保留舊譯搜尋；OpenCC按固定算法重算。

## 品質自查與待審界限

英文67窗口1737行，全部直接讀，沒有歷史引用。
18NPC全文587行，預讀依當前快照綁定。
27技能完整Acquisition及邊界523行直接讀。
4PvP全文140行；4base前30行共120行另讀。
18地點選段487行；2277行全文原計畫保留。
不稱已讀18地點全文。
中文66窗口1306行，62全文及4選段，沒有空頁。
5117為27行、5119為16行、16128為32行、18160為475行。
5498行初始中文全文計畫及69行補讀全文原件保留。
四補讀全文69行已包含於1306行，不重複增算。
16745與16746全文也包含在1306行中。
663掃描全部metadata、46標題與36完整terms主讀。
已讀同頁同列scan原文以精確引用核對，截斷範圍補讀。
44完整欄位含key、現譯、owner、baseline、references與三hash已讀。
25警示及18候選理由主讀。
不冒稱所有evidence逐物件已讀。
275根外exit0且seal一致，只授程序完整性。
代理程序核查不代替直接閱讀，不授語義複審。
Crippling Anguish的PvE含減攻速，PvP沒有。
兩版退化、能量與冷卻差異待審。
Illusion of Haste的PvE初始移除Crippled，PvP沒有。
Signet of Spirits的PvE創造三靈；PvP在靈耳距內獲能。
Read the Wind的PvE含附加傷害；PvP僅箭速。
版本身份不授效果、數值或機制批准。
Woho、Wroth、Wyt六點與另外五首領共用，不混淆數量。
Wyng與另兩首領共一點；生成捕捉均待審。
Wissper的24(28)與任務24(30)記載差異待審。
Wandalz的NPC與地點等級差異也待審。
Sorrow’s Furnace選段缺任務表頭與括號說明，不推斷條件。
旅者歷程3344錯跨Silent Surf與尼伯山丘，排除該別名。
章節誤記及厥谷、巨龍峽谷等異寫不批准路線。
生成、捕捉、前置、路線、時序、模式、數值、效果與玩法待審。
未獲獨立語義複審、人工批准或遊戲內核驗。

## 驗證

採納前繁中紅測須抓到舊譯差異。
語言編譯、覆蓋、型別、1330單元與正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
12個catalog與27個skills實體，44欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
每語44顯示、90搜尋、78幾何核對。
繁英合計88顯示、180搜尋、156幾何核對。
幾何依39實體的兩種寬度計算，與搜尋數分開。
四張窄屏原圖直接檢視，取得行沒有橫向裁切。
44綁定以HTTP原字節比對public與dist，六包一致。
Service Worker停用，個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage與provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言與英文資料包保持原字節。
離線清單與啟動預快取按固定算法重算。
507診斷與2026未核實英文保持。

## 總進度

累計審讀83228字段；仍有50652字段待審。
已審不同英文12472段，未審出現仍有30358段。
兩種不同英文集合有重疊，不相加推算總數。
累計322份proof與13091條記錄。
texts29382、adaptations84611。
四旗標均false，完整逐句校對未完成。
未提交、推送、發布或部署。
[PROTOCOL]: Update this header on change, then check AGENTS.md
