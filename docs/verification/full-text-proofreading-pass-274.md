# 第274輪：十八NPC與十五取得身份

本輪閱讀十八段完整取得句與47欄。
47個新owner；47欄改文，沒有舊owner遷移。
catalog9欄、skills38欄；319份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| The Judge (Traveler's Vale) | 審判者（旅人谷） | 1 |
| The Keeper (Cathedral of Flames) | The Keeper（火焰大教堂） | 4 |
| Thorgall Bludgeonhammer (Grenth's Footprint) | 棒槌索加爾（古蘭斯的足跡） | 2 |
| Thornwrath (Bloodstone Fen) | 憤怒棘刺（血石沼澤） | 2 |
| Thul Boulderrain (Snake Dance) | 石冰雹修勒（蛇舞） | 3 |
| Thul The Bull (Spearhead Peak) | 公牛休爾（槍尖山） | 3 |
| Tin Dao Kaineng (Haiju Lagoon) | Tin Dao Kaineng（海幽潟湖） | 1 |
| Tiss Danssir (Elona Reach) | 提斯丹瑟（伊洛那流域） | 3 |
| Tomton Spiriteater (Mount Qinkai) | Tomton Spiriteater（今凱山） | 3 |
| Tonfor Copperblood (Lornar's Pass) | Tonfor Copperblood（洛拿斯通道） | 4 |
| Topo the Protector (Depths of Madness) | Topo the Protector（瘋狂深淵） | 2 |
| Toris Stonehammer (Traveler's Vale) | Toris Stonehammer（旅人谷） | 1 |
| Torr the Relentless (Bloodstone Fen) | Torr the Relentless（血石沼澤） | 3 |
| Tortitudo Probo (Hell's Precipice) | Tortitudo Probo（地獄懸崖） | 2 |
| Trech Schmoogle (Diviner's Ascent) | Trech Schmoogle（預言者之坡） | 4 |
| Tree of Autumn (Talmark Wilderness) | 秋之樹（突馬克荒地） | 3 |
| Tree of Judgment (The Black Curtain) | Tree of Judgment（黑色帷幕） | 2 |
| Tree of Life (Bloodstone Fen) | 生命之樹（血石沼澤） | 4 |

八姓名依固定中文證據，十姓名完整保留英文。
英文回退只限固定證據，不推斷全球缺名。
十八段為5合作任務、1地城及12探索區。
去重15身份為3合作任務、1地城及11探索區。
The Judge採旅人谷12級場景，不套雷雲要塞28級。
The Keeper第1層守第二層入口，樓層玩法仍待審。
Sarlic the Judge、複數Keepers及技能名不代替NPC姓名。
棒槌索加爾舊表悲傷熔爐與新表古蘭斯的足跡衝突揭露。
三合作任務名稱各補兩固定引用。
血石沼澤依16745第67行及16746第30行。
伊洛那流域依16745第64行及16746第27行。
地獄懸崖依16745第60行及16746第23行。
瘋狂深淵依16128第483行；亞霸頓之門外是附註。
四局部terms共7新增引用；中央terms原字節保持。
三合作任務不套同名據點或地區。
海幽潟湖與瘋狂深淵為探索區；不套節慶任務或地城。
36基礎技能含9精英27普通；47欄18精英29普通。
兩PvP組共4欄，含2個實際PvP取得欄。
Illusion of Haste與Nature's Renewal分版。
47改文欄保留舊譯搜尋；OpenCC按固定算法重算。

## 品質自查與待審界限

英文71窗口1850行，全部直接讀，沒有歷史引用。
18NPC全文568行，預讀依當前快照綁定。
36技能完整Acquisition及邊界801行直接讀。
2PvP全文71行；2base前30行共60行另讀。
15地點選段410行；1856行全文原計畫保留。
不稱已讀15地點全文。
中文56窗口725行，54全文含一空頁及2選段。
16127為20/479行；16128為18/578行，不稱全文。
1744行中文全文原計畫保留。
16745與16746全文已包含725行，不重複增算。
382名稱與地點掃描及全部metadata、41標題、33terms主讀。
47完整欄位含key、現譯、owner、baseline、references與三hash已讀。
25警示及18候選理由主讀。
不冒稱代理報告所有evidence逐物件已讀。
273根外exit0且seal一致，只授程序完整性。
代理程序核查不代替直接閱讀，不授語義複審。
中文6269空頁不作正文證據。
Illusion of Haste的PvE冷卻5秒、PvP冷卻8秒。
Nature's Renewal的PvP主描述寫50–75% longer。
其簡述寫50–75% as long；原文矛盾保留待審。
版本身份核對不授效果、數值或機制批准。
Thornwrath與Tree of Life共點及可能不出待審。
Thul兩位首領的重生、寵物與捕捉條件待審。
Tonfor、Toris、Torr及Trech共點與不出條件待審。
Tortitudo生成時序、地點數及詞源待審。
Tin Dao的困難模式及海幽潟湖任務替換敵人待審。
生成、捕捉、前置、路線、時序、模式、數值、效果、樓層與玩法待審。
未獲獨立語義複審、人工批准或遊戲內核驗。

## 驗證

採納前繁中紅測須抓到舊譯差異。
語言編譯、覆蓋、型別、1330單元與正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
9個catalog與36個skills實體，47欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
每語47顯示、81搜尋、90幾何核對。
繁英合計94顯示、162搜尋、180幾何核對。
幾何依45實體的兩種寬度計算，與搜尋數分開。
四張320原圖直接檢視，取得行沒有橫向裁切。
47綁定以HTTP原字節比對public與dist，六包一致。
Service Worker停用，個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage與provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言與英文資料包保持原字節。
離線清單與啟動預快取按固定算法重算。
507診斷與2026未核實英文保持。

## 總進度

累計審讀83140字段；仍有50740字段待審。
已審不同英文12436段，未審出現仍有30394段。
兩種不同英文集合有重疊，不相加推算總數。
累計320份proof與13055條記錄。
texts29418、adaptations84523。
四旗標均false，完整逐句校對未完成。
未提交、推送、發布或部署。
[PROTOCOL]: Update this header on change, then check AGENTS.md
