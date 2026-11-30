# 第266輪：十八NPC與十七取得身份

本輪閱讀十八段完整英文與42欄。
42個新owner；39欄改文、三欄原譯保持。
catalog9欄與skills33欄；沒有舊owner遷移。
311份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Pytt Spitespew (Ring of Fire) | 惡吐皮特（火環群島） | 3 |
| Qik Sharpclaw (Stingray Strand) | 銳爪威克（魟魚湖濱） | 3 |
| Quickroot (Lornar's Pass) | 敏捷之根（洛拿斯通道） | 2 |
| Rage Maulhoof (The Black Curtain) | Rage Maulhoof（黑色帷幕） | 1 |
| Rago Kindlerock (Sorrow's Furnace) | 火石拉格（悲傷熔爐） | 1 |
| Rago the Scaled (D'Alessio Seaboard) | Rago the Scaled（達雷西海濱） | 3 |
| Rahse Windcatcher (Mourning Veil Falls) | Rahse Windcatcher（哀傷之幕瀑布） | 2 |
| Rahti, Flower of Dread (Zehlon Reach) | Rahti, Flower of Dread（列隆流域） | 1 |
| Raja Crux (Divinity Coast) | Raja Crux（神聖海岸） | 3 |
| Ramtha Brokenhoof (The Wilds) | Ramtha Brokenhoof（荒原） | 2 |
| Ravager of Dreams (Depths of Madness) | Ravager of Dreams（瘋狂深淵(亞霸頓之門外)） | 3 |
| Rawr Wildeye (North Kryta Province) | Rawr Wildeye（科瑞塔北部） | 1 |
| Razorfin Fleshrend (Rhea's Crater) | Razorfin Fleshrend（席亞火山口） | 3 |
| Razorjaw Longspine (Silent Surf) | Razorjaw Longspine（寂靜之浪） | 2 |
| Razortongue Frothspit (Archipelagos) | Razortongue Frothspit（群島） | 3 |
| Reaper of Agony (Depths of Madness) | Reaper of Agony（瘋狂深淵(亞霸頓之門外)） | 3 |
| Regent of Ice (Sepulchre of Dragrimmar) | Regent of Ice（爪格林瑪墳墓） | 3 |
| Rei Bi (What Waits in Shadow) | Rei Bi（What Waits in Shadow） | 3 |

四中文姓名與十四完整英文姓名分開。
惡吐皮特、銳爪威克、敏捷之根、火石拉格有直接模板支持。
其餘姓名保留完整英文；Rahti, Flower of Dread保留逗號。
十七取得身份為四合作任務、十一探索區、一地監、一任務。
四合作名稱為神聖海岸、荒原、火環群島、達雷西海濱。
四術語各補16745/r29178與16746/r26757，合八直接引用。
Zehlon局部採列隆流域，旅者五處乾淨對照支持。
第3969行錯貼黑色帷幕，原件保留並披露。
What Waits in Shadow保留英文任務名。
18060/r32094第35行有中文對照，但第3行標TEMP。
五術語九新引用；四既有中文NPC姓名確認。
中央術語保持原字節。
Rei Bi的括號綁任務；實際地圖是任務期間Dragon’s Throat探索區。
Raja Crux三欄原譯保持；舊中文先後條件與18/17等級差異待審。
Rawr原North Kryta與War in Kryta分列，不套Pello兩點規則。
Regent位於Sepulchre第一層，不合併終層NPC。
Ravager遠程AI、Quickroot重進、Rage約50%均待審。
Rago Kindlerock的seems限定不改為保證；與Rago the Scaled分開。
Rahti的Natural Resistance保持怪物技能身份。
Ramtha與Horm的額外目標身份分開。
Depths中文附註(亞霸頓之門外)保持。
三組PvE／PvP：Migraine、Melandru’s Shot、Hundred Blades。
三組共九欄分綁固定版本；三PvP頁全文126行另讀。
29基礎技能含八精英；20精英欄與22普通欄分列。
Quick Shot及Hundred Blades非精英歷史不覆蓋現版。
39改文欄保留舊譯搜尋別名，OpenCC依固定算法重算。

## 品質自查與待審界限

29技能完整取得章節、前兩行及下一節已核。
64英文窗口3785行：27新窗口949行與37同文引用。
18NPC全文533行、七技能窗口95行與二地點全文321行已讀。
47中文窗口544行：七新窗口57行與40同文引用。
44全文與三摘錄分列，無空快照。
原1639行中文全文計畫保留，不宣稱全讀。
22警示陳述與52補充項去重117行已讀。
窗口外補讀EN97行、ZH20行，不加主窗。
不宣稱143警示證據全物件實讀。
四額外中文頁另讀268行。
16745全文75、16746全文77、18060全文97行。
旅者只另讀868–874及3966–3977共19行。
旅者摘錄與名稱掃描不稱4045行全文。
三PvP全文與中文補讀均另綁修訂及雜湊。
42欄key、原譯、owner、baseline、references及三hash全讀。
528名稱掃描依完全相同text分376組，全部索引及metadata保持。
五個半開區間覆蓋376組；36標題、35術語全讀。
77同文引用、21舊收據metadata、111快照及窗口metadata已讀。
10 external摘要已讀；560巢狀僅程式完整性核驗。
416 window-line-count與144 direct-receipt-hash分列。
不宣稱560巢狀逐筆語義實讀。
17歷史context與12receipt缺旗標，保持缺省。
direct originals只有258/259，260僅保存前態。
261至265不供本批閱讀重用，不判斷其當前封存狀態。
十份root主讀分項收據獨占保存，來源只改三鍵。
初版警示及摘要數字沿用舊批的索引稿保留，使用修正版。
候選首稿誤估資料集分布與搜尋數；採納前修正並保留首稿。
採納前保存初版七工具與門禁；v2修正根外摘要為39改文、三保持。
來源只改readingReceipt、scope與status。
前輪Locate Jinzo桑泉谷一欄保持原譯與零owner。
只批准取得句的NPC姓名與括號身份。
生成、捕捉、前置、時序、戰術、路線、模式、數值與玩法待審。
未獲獨立語義複審、人工批准或遊戲內核驗。

## 驗證

採納前繁中紅測在Pytt Spitespew舊譯失敗。
語言編譯、覆蓋、型別、1330單元與正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
9個catalog與29個skills實體，42欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
每語言42顯示、77搜尋、76幾何核對。
繁英合計84顯示、154搜尋、152幾何核對。
四張320原圖直接檢視，兩資料集均定位惡吐皮特。
42綁定以HTTP原字節比對public與dist，六包一致。
Service Worker停用，個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage與provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言包與英文資料包保持原字節。
離線清單與啟動預快取依固定算法重算。
507診斷與2026未核實英文保持。

## 總進度

累計審讀82774字段；仍有51106字段待審。
已審不同英文12292段，未審出現仍有30538段。
兩種不同英文集合有重疊，不相加推算總數。
累計312份proof與12911條記錄。
texts29562、adaptations84157。
四旗標均false，完整逐句校對未完成。
未提交、推送、發布或部署。
[PROTOCOL]: Update this header on change, then check AGENTS.md
