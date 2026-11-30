# 第275輪：十八NPC與十六取得身份

本輪閱讀十八段完整取得句與44欄。
44個新owner；44欄改文，沒有舊owner遷移。
catalog12欄、skills32欄；320份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Tree of Regrowth (Tangle Root) | 成長之樹（糾結之根） | 4 |
| Tree of Renewal (D'Alessio Seaboard) | Tree of Renewal（達雷西海濱） | 1 |
| Tree of Solitude (Nebo Terrace) | Tree of Solitude（尼伯山丘） | 2 |
| Tree of Vitality (The Wilds) | 活力之樹（荒原） | 1 |
| Tureksin the Delegator (The Ruptured Heart) | Tureksin the Delegator（破裂之心） | 2 |
| Twig Slipfall (Nebo Terrace) | Twig Slipfall（尼伯山丘） | 4 |
| Uhiwi the Smoky (The Shattered Ravines) | Uhiwi the Smoky（碎裂溝谷） | 2 |
| Ulhar Stonehound (Thunderhead Keep) | 靈魂荊棘烏洛（雷雲要塞） | 2 |
| Unthet Rotwood (Frozen Forest) | 腐爛木恩邪（冰凍森林） | 2 |
| Uussh Visshta (Elona Reach) | 尤西畢斯塔（伊洛那流域） | 3 |
| Vah the Crafty (The Alkali Pan) | Vah the Crafty（金屬熔爐） | 3 |
| Vahlen the Silent (The Sulfurous Wastes) | Vahlen the Silent（硫磺荒地） | 2 |
| Valetudo Rubor (Hell's Precipice) | 瓦雷修朵 魯巴（地獄懸崖） | 2 |
| Varny the Zealot (Tunnels of the Forsaken) | Varny the Zealot（Tunnels of the Forsaken） | 3 |
| Vassa Ssiss (Elona Reach) | 伐沙席斯（伊洛那流域） | 4 |
| Virag Bladestone (Ice Caves of Sorrow) | 刃岩畢拉克（悲傷冰谷） | 4 |
| Vision of Despair (Domain of Pain) | Vision of Despair（苦痛領地） | 2 |
| Vizz Vexflume (The Falls) | Vizz Vexflume（陷落區） | 1 |

八姓名依固定中文證據，十姓名完整保留英文。
英文回退只限固定證據，不推斷全球缺名。
十八段為7合作任務、1地城及10探索區。
去重16身份為6合作任務、1地城及9探索區。
Tunnels of the Forsaken保留英文，不自造中文。
Varny的post-Searing地城與pre-Searing Forsaken Tunnels分開。
Ulhar本批雷雲28級，不套旅人谷或柏里斯12級。
Avah the Crafty是Vah的子字串假陽性。
瓦雷修朵 魯巴採固定姓名空格；刃岩畢拉克採岩字。
六合作任務各補兩固定引用。
達雷西海濱依16745第29行及16746第60行。
荒原依16745第19行及16746第50行。
雷雲要塞依16745第44行及16746第7行。
伊洛那流域依16745第64行及16746第27行。
地獄懸崖依16745第60行及16746第23行。
悲傷冰谷依16745第6行及16746第37行。
苦痛領地依16128第507行；恐懼之門外是附註。
七局部terms共12新增引用及1既有引用精確行補充；中央terms原字節保持。
合作任務與據點地區分開；陷落區與同名NPC分開。
29基礎技能的精英與普通數量依固定警示scope實測。
兩PvP組共5欄，含2個實際PvP取得欄。
Mind Wrack與Ether Renewal分版。
44改文欄保留舊譯搜尋；OpenCC按固定算法重算。

## 品質自查與待審界限

英文65窗口1634行，全部直接讀，沒有歷史引用。
18NPC全文563行，預讀依當前快照綁定。
29技能完整Acquisition及邊界560行直接讀。
2PvP全文69行；2base前30行共60行另讀。
16地點選段442行；2534行全文原計畫保留。
不稱已讀16地點全文。
中文55窗口1143行，51全文及4選段，沒有空頁。
4925為18行、4927為26行、16128為58行、18160為436行。
5433行中文全文原計畫保留，不稱4頁全文。
16745與16746全文包含在1143行中，不重複增算。
382名稱與地點掃描及全部metadata、41標題、34terms主讀。
44完整欄位含key、現譯、owner、baseline、references與三hash已讀。
25警示及18候選理由主讀。
不冒稱所有evidence逐物件已讀。
274根外exit0且seal一致，只授程序完整性。
代理程序核查不代替直接閱讀，不授語義複審。
Mind Wrack的PvE每點流失能量附加5至25傷害，PvP無此項。
能量降零的15至100結束傷害另分。
Ether Renewal的PvE持續5至20秒、能量1至4。
PvP固定10秒、能量1至3；原頁bug區分healing與health gain。
版本身份不授效果、數值或機制批准。
Tree of Renewal及Tree of Solitude的Natural Resistance待審。
Twig的research needed模型疑點、共點及生成待審。
Varny的stub、Reforgedmode、第3層及16/26級待審。
Vahlen武器使用與掉落差異、Uhiwi農法條件待審。
Virag被Mursaat殺、投石機與Evennia路線待審。
旅者歷程有二章誤記與糾結之恨異寫，不批准章節路線。
生成、捕捉、前置、路線、時序、模式、數值、效果、樓層與玩法待審。
未獲獨立語義複審、人工批准或遊戲內核驗。

## 驗證

採納前繁中紅測須抓到舊譯差異。
語言編譯、覆蓋、型別、1330單元與正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
12個catalog與29個skills實體，44欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
每語44顯示、87搜尋、82幾何核對。
繁英合計88顯示、174搜尋、164幾何核對。
幾何依41實體的兩種寬度計算，與搜尋數分開。
四張321px原圖直接檢視，取得行沒有橫向裁切。
44綁定以HTTP原字節比對public與dist，六包一致。
Service Worker停用，個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage與provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言與英文資料包保持原字節。
離線清單與啟動預快取按固定算法重算。
507診斷與2026未核實英文保持。

## 總進度

累計審讀83184字段；仍有50696字段待審。
已審不同英文12454段，未審出現仍有30376段。
兩種不同英文集合有重疊，不相加推算總數。
累計321份proof與13073條記錄。
texts29400、adaptations84567。
四旗標均false，完整逐句校對未完成。
未提交、推送、發布或部署。
[PROTOCOL]: Update this header on change, then check AGENTS.md
