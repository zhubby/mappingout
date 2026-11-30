# 第265輪：十八NPC與十七地點身份

本輪閱讀十八段完整英文與49欄。
49個新owner；49欄改文、零欄原譯保持。
catalog7欄與skills42欄；沒有舊owner遷移。
310份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Overseer Haubeh (Kodonur Crossroads) | Overseer Haubeh（科登諾路口） | 3 |
| Paka Blackhoof (The Wilds) | Paka Blackhoof（荒原） | 2 |
| Pantheras The Deceiver (Thunderhead Keep) | Pantheras The Deceiver（雷雲要塞） | 4 |
| Paranoia Ettin (Bloodstone Caves) | Paranoia Ettin（血石洞） | 4 |
| Pehnsed the Loudmouth (Vehjin Mines) | Pehnsed the Loudmouth（威金礦坑） | 2 |
| Pell Glitterglatter (Vulture Drifts) | Pell Glitterglatter（禿鷹沙丘） | 2 |
| Pello Agileclaw (North Kryta Province) | Pello Agileclaw（科瑞塔北部） | 3 |
| Perchingbyrd (Vulture Drifts) | Perchingbyrd（禿鷹沙丘） | 1 |
| Phy Deftcrest (Stingray Strand) | Phy Deftcrest（魟魚湖濱） | 4 |
| Pleoh the Ugly (Bloodstone Fen) | 醜陋的波里（血石沼澤） | 3 |
| Plexus Shadowhook (Abaddon's Mouth) | Plexus Shadowhook（地獄隘口） | 3 |
| Plunk Trudge (Diviner's Ascent) | Plunk Trudge（預言者之坡） | 2 |
| Poisonbough (Lornar's Pass) | Poisonbough（洛拿斯通道） | 2 |
| Pravus Obsideo (Perdition Rock) | 歐西迪奧普拉伏（破滅石） | 2 |
| Priest Zein Zuu (Nundu Bay) | Priest Zein Zuu（納度灣） | 4 |
| Priest of Dagnar (Borlis Pass) | Priest of Dagnar（柏里斯通道） | 3 |
| Psion Tanglebranch (Majesty's Rest) | Psion Tanglebranch（王者安息處） | 4 |
| Puugh the Slasher (Ruins of Surmia) | Puugh the Slasher（蘇米亞廢墟） | 1 |

兩中文姓名與十六完整英文姓名分開。
Pleoh the Ugly採醜陋的波里，Pravus Obsideo採歐西迪奧普拉伏。
6536/r10272與5911/r8605直接模板支持。
其餘姓名保留完整英文，Pantheras The Deceiver保留The大寫。
不以技能中文名補NPC姓名，EvilBoss範本不作NPC姓名。
十七去重地點為八合作任務、八探索區、一地監。
八合作為Abaddon、Bloodstone Fen、Borlis、Kodonur、Nundu、Ruins of Surmia、The Wilds及Thunderhead。
任務、同名據點、探索區與地監分列。
Kodonur局部採科登諾路口，科登諾入口保留alias。
八任務各補16745/r29178與16746/r26757直接引用。
八術語十六新引用；兩既有NPC術語確認，一處地名改文。
中央術語保持原字節。
Paranoia在Bloodstone Caves第一層，非Bloodstone Fen。
任務掉落、入口與key保持待審。
Paranoid Indignation與Spectral Agony為怪物技能。
Pantheras的1/6生成不納入身份批准。
Pello綁原North Kryta，非War in Kryta。
Poisonbough的Muddy Terrain現版普通，beta elite歷史另列。
Priest of Dagnar為Elementalist；non-fleshy與屍體異常待審。
Psion英文Majesty’s Rest與中文Talmark的Clumsiness列表衝突保留。
Puugh綁Ruins of Surmia合作，非同名quest或地標。
舊中文Executioner’s Strike列表差異不增刪。
Nundu合作與Marga Coast共用場景分列。
五組PvE／PvP：Wastrel’s Worry、Read the Wind、Fevered Dreams、Aegis及Shatter Delusions。
五PvP頁不在survey英文頁，補充材料另綁固定快照。
37個基礎技能含七精英；15精英欄與34普通欄分列。
不把首領的全部技能稱為精英捕捉。
49改文欄保留舊譯搜尋別名，OpenCC字形依固定算法重算。

## 品質自查與待審界限

37技能完整取得章節、前兩行及下一節已核。
72英文窗口4011行：29新窗口1191行與43同文引用。
18NPC全文508行、八新技能145行、三新地點538行實讀。
同文引用不重稱本輪直接閱讀。
60中文窗口1127行：12新窗口601行與48同文引用。
53非空全文、兩空快照及五摘錄分列。
兩空快照不授正文證據。
原5915行中文全文計畫保留，不宣稱全讀。
旅者431選定行按[0,115)、[115,230)、[230,345)、[345,431)讀。
旅者選定窗口不稱4045行全文。
20警示陳述、18補充項及去重54行已讀。
主窗口外補讀EN51行、ZH3行分列。
不聲稱104筆警示證據逐欄全讀。
16745全文75行與16746全文77行另讀，不計1127主窗。
49欄key、原譯、owner、baseline、references及三hash全讀。
458名稱掃描按完全相同text分302組。
原索引及title/pageid/revid/line/hits保持。
五個半開區間覆蓋302組；43標題、35術語全讀。
91同文引用、26舊收據metadata、11 external摘要已讀。
132快照與窗口metadata逐筆讀回，中文兩表按pageid綁定。
614巢狀引用只作程式完整性核驗。
198 direct-receipt-hash與416 window-line-count分列。
不宣稱614巢狀逐筆語義實讀。
21歷史context缺旗標與第240批中文direct未分列保持。
三direct fixed originals與258、259、260三保存前態分列。
不引用準備時未封存的261至264來源。
root checker通過；代理checker因Kodonur舊名差異exit1。
失敗原件保存，不宣稱代理checker通過。
九root實讀收據另列增補inventory，舊準備inventory不覆寫。
準備前態82638與264後82683分列，漂移不當本批覆蓋。
來源只改readingReceipt、scope與status。
工具creator修正中文數字相鄰替換，固定後不改七工具。
前輪Locate Jinzo桑泉谷一欄保持原譯與零owner。
只批准取得句的NPC姓名與地點身份。
生成、捕捉、前置、時序、戰術、路線、模式、數值與玩法待審。
未獲獨立語義複審、人工批准或遊戲內核驗。

## 驗證

採納前繁中紅測在Overseer Haubeh舊譯失敗。
語言編譯、覆蓋、型別、1330單元與正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
7個catalog與37個skills實體，49欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
每語言49顯示、75搜尋、88幾何核對。
繁英合計98顯示、150搜尋、176幾何核對。
四張320原圖直接檢視，兩資料集均定位Overseer Haubeh。
49綁定以HTTP原字節比對public與dist，六包一致。
Service Worker停用，個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage與provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言包與英文資料包保持原字節。
離線清單與啟動預快取依固定算法重算。
507診斷與2026未核實英文保持。

## 總進度

累計審讀82732字段；仍有51148字段待審。
已審不同英文12274段，未審出現仍有30556段。
兩種不同英文集合有重疊，不相加推算總數。
累計311份proof與12893條記錄。
texts29580、adaptations84115。
四旗標均false，完整逐句校對未完成。
未提交、推送、發布或部署。
[PROTOCOL]: Update this header on change, then check AGENTS.md
