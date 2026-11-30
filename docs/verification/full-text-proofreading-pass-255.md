# 第255輪：十八NPC與十六地點身份

本輪閱讀十八段完整英文與43欄。
43個新owner；43欄改文、零欄原譯保持。
catalog12欄與skills31欄；沒有舊owner遷移。
300份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Grenth's Cursed (Perdition Rock) | 古蘭斯的詛咒（破滅石） | 2 |
| Gret Waveringmane (The Scar) | Gret Waveringmane（斷崖） | 3 |
| Grognard Gravelhead (Sorrow's Furnace) | 沙石頭郭格納（悲傷熔爐） | 2 |
| Groknar Weazlewortz (Against the Charr) | Groknar Weazlewortz（對抗夏爾） | 4 |
| Grun Galesurge (Ring of Fire) | 疾風各侖（火環群島） | 2 |
| Gryp Wickedwing (Stingray Strand) | Gryp Wickedwing（魟魚湖濱） | 1 |
| Hahan, Faithful Protector (Garden of Seborhin) | Hahan, Faithful Protector（希伯欣花園） | 2 |
| Hai Jii (Nahpui Quarter) | Hai Jii（納普區） | 2 |
| Hail Blackice (Spearhead Peak) | 黑冰海爾（槍尖山） | 2 |
| Haioss, Blessed Wind (Fahranur, The First City) | Haioss, Blessed Wind（舊城 法蘭努爾） | 2 |
| Haja Bloodwail (Gates of Kryta) | 血泣哈加（科瑞塔之門） | 2 |
| Hajkor, Mystic Flame (The Sulfurous Wastes) | Hajkor, Mystic Flame（硫磺荒地） | 4 |
| Hargg Plaguebinder (Ferndale) | Hargg Plaguebinder（蕨谷） | 2 |
| Harn Coldstone (Perdition Rock) | 冰石哈壬（破滅石） | 2 |
| Harth Mendbranch (Majesty's Rest) | Harth Mendbranch（王者安息處） | 2 |
| Harvest Soulreign (Against the Charr) | Harvest Soulreign（對抗夏爾） | 2 |
| Hassin Softskin (Plains of Jarin) | Hassin Softskin（賈林平原） | 3 |
| Hautoh the Pilferer (Domain of Secrets) | Hautoh the Pilferer（奧秘領地） | 4 |

古蘭斯的詛咒、沙石頭郭格納與疾風各侖採直接中文姓名。
黑冰海爾、血泣哈加與冰石哈壬採直接中文姓名。
其餘十二位NPC保留完整英文姓名。
Groknar與Harvest指向對抗夏爾主線任務。
對抗夏爾不替換為Grothmar探索區。
Hai Jii固定在納普區合作任務，不混據點告示引言。
三合作任務、一主線任務與十二探索區域分開。
科瑞塔之門採直接中文合作任務名，不混科瑞塔關所據點。
奧秘領地去除入口後綴；舊後綴保留局部別名。
兩處只改本輪canonical survey；中央術語保持。
悲傷熔爐固定為探索區域；口語dungeon不改身份。
43改文欄保留舊譯搜尋別名，OpenCC字形依固定算法重算。

## 品質自查與待審界限

29技能完整取得章節、前兩行與下一節已讀。
七新技能窗口直接閱讀；22同文技能窗口引用前輪。
十八NPC與十六地點身份已核。
27個NPC及地點全文直接閱讀；七同文地點全文引用。
63英文窗口3619行與49中文窗口1034行已核讀。
英文34新窗口1961行；29同文引用窗口。
35新中文窗口756行；14同文中文窗口引用前輪。
45非空中文頁全文與四摘錄分開。
最初5711行中文計畫保留；不宣稱全部已讀。
旅者18160續讀206行；窗口索引為[240,446)。
43同文引用核固定雜湊、窗口與快照，沒有缺頁。
43欄key、原譯、owner、引用及hash已讀。
597條中文匹配、36標題命中及34術語已讀。
掃描第346至355筆截斷後已補讀。
Against the Charr66438/r2718031為Quest infobox及Primary。
Groknar70281與Harvest66471指向同一主線任務。
中文16127/r26239第72行與16745第11行支持對抗夏爾。
Hai Jii19344/r2621970第19及23行支持納普區任務身份。
Nahpui6580/r2709901為合作任務。
Gates12284/r2729953為合作任務。
中文16745/r29178第54行與16746/r26757第17行支持科瑞塔之門。
Domain8987/r2740921為探索區域。
中文16128/r26235第519行的入口說明與奧秘領地分開。
旅者厥谷、尖槍山與王者安息地變體不覆蓋直接模板。
Zos Shivros山吉之街錯錨不採；哀傷只作alias。
旅者第1244行原始破損保持；The Scar Eater不混地點。
Grenth共用點及重進、Gret六點及任務替代保持待審。
Grognard十二點及未證實排除、Grun與Gryp共用點待審。
Hahan的Nightfallen Garden排除與Hail陪伴保持待審。
Haioss的Jokanur戰場區分與Hargg普通屬性失敗待審。
Harn巡邏共用機率與fleshy異常保持待審。
Harth稀有隱藏與模式屬性保持待審。
Harvest死亡即結束、過場與捕捉時序保持待審。
Hassin接近生成、遠程與AoE異常保持待審。
Ferndale路線、黑恐鳥、任務排除與伏敵保持待審。
Majesty路線、任務門與盟友保持待審。
Spearhead隨機盟友、Maw機率與portal外spawn待審。
Gates守衛、bonus、Oink、困難與失敗對白異常待審。
Nahpui前置、再生順序、屍體、捕捉與掉落保持待審。
Stingray任務spawn、隱藏戰術與War in Kryta例外待審。
Scar任務伏敵巡邏卡住、Plains洞穴資格與賞金門檻待審。
Sulfur氣體、任務地圖、盟敵、柱橋與怒氣保持待審。
Sulfur清圖失敗及收益保持待審。
四份來源引用已固定複製；原雜湊保持。
引用完整性v2核43直接窗口與18份主代理收據。
首版未支援第240輪中文直接窗口計數的失敗原件保留。
修正版明載未分列限制，不補造歷史閱讀。
兩版腳本、兩版報告與完整性交接原件保留。
完整性檢查不提供獨立語義複審或人工批准。
前輪Locate Jinzo桑泉谷一欄保持原譯與零owner。
只批准十八段完整取得句的NPC姓名與地點身份。
職業、前置、玩法、出現、捕捉、模式、數值及獎勵待審。

## 驗證

採納前繁中紅測在Grenth's Cursed舊譯失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
十二個catalog與29個skills實體，43欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
繁英共86次顯示、180次搜尋、164次寬度核對。
四張320原圖直接檢視；兩資料集均定位Grenth's Cursed。
43個綁定以HTTP原字節比對public與dist。
六個HTTP資料包與當前產物一致。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言包及英文資料包保持原字節。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins29760、adaptations83667。
前態錨定254封存及根外五份原件。
十一階段收據連續綁定執行前後輸入。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審82284字段，仍有51596字段待審。
已審不同英文12094段；仍有未審出現的不同英文30736段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；來源疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
