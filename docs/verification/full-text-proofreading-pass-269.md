# 第269輪：十八NPC與任務取得身份

本輪閱讀十八段完整取得句與42欄。
42個新owner；42欄改文，沒有舊owner遷移。
catalog13欄、skills29欄；314份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Sehlon, Beautiful Water (Bahdok Caverns) | Sehlon, Beautiful Water（巴多克洞穴） | 3 |
| Sentasi, the Jade Maul (Silent Surf) | Sentasi, the Jade Maul（寂靜之浪） | 2 |
| Sergeant Behnwa (Turai's Procession) | Sergeant Behnwa（托雷長廊） | 3 |
| Sessk, Woe Spreader (Maishang Hills) | Sessk, Woe Spreader（麥尚山丘） | 3 |
| Setikor Fireflower (Holdings of Chokhin) | Setikor Fireflower（舟克辛卷藏室） | 3 |
| Sevv Squallfroth (Salt Flats) | Sevv Squallfroth（鹽灘） | 2 |
| Shadow Spawn (Raven's Point) | Shadow Spawn（渡鴉岬角） | 1 |
| Shadow of Death (The Black Curtain) | Shadow of Death（黑色帷幕） | 1 |
| Shak-Jarin the Justicebringer (Vehjin Mines) | Shak-Jarin the Justicebringer（威金礦坑） | 2 |
| Shakahm the Summoner (Domain of Secrets) | 召喚者‧夏卡姆（奧秘領地(奧秘之門外)） | 2 |
| Shekoss the Stony (Joko's Domain) | Shekoss the Stony（傑格領地） | 3 |
| Shen, the Magistrate (Wajjun Bazaar) | 執法者宣（瓦江市場） | 2 |
| Sheng Pai (What Waits in Shadow) | Sheng Pai（任務：何者在陰影中潛行） | 4 |
| Shezel Slowreaper (The Mirror of Lyss) | Shezel Slowreaper（麗之鏡湖） | 2 |
| Shreader Sharptongue (Xaquang Skyway) | Shreader Sharptongue（夏安便道） | 2 |
| Shrieker of Dread (Domain of Fear) | Shrieker of Dread（恐懼領地(恐懼之門外)） | 2 |
| Siska Scalewand (Archipelagos) | Siska Scalewand（群島） | 2 |
| Skigg the Tongue (D'Alessio Seaboard) | Skigg the Tongue（達雷西海濱） | 3 |

兩個直接中文NPC姓名與十六個完整英文姓名分列。
召喚者‧夏卡姆依14628/r28481，保留U+2027。
執法者宣依15184/r22458；缺term不等於無中文名。
英文姓名保留三個逗號及Shak-Jarin連字號。
英文回退只限本批固定證據，不推斷全球缺名。
十八括號身份為十五探索區、一地監、一合作任務及一任務。
渡鴉岬角是地監；闇黑陰影屬任務，不移給Shadow Spawn。
達雷西海濱是合作任務；補16745及16746兩直接引用。
Sheng Pai保留英文；括號標任務何者在陰影中潛行。
18060/r32094第35行提供任務名，第3行TEMP警告保持。
What Waits in Shadow不稱地點、合作任務或支線。
兩Domain沿中央門外限定；中央術語原字節保持。
局部terms只增夏卡姆、任務與達雷西兩任務引用。
27基礎技能13精英14普通；42欄27精英15普通。
Discord三欄、Aura of Thorns兩欄，共5欄逐版本分綁。
首稿Aura三欄誤記與v2更正均保留。
Discord施法PvE1秒、PvP2秒；Aura能量PvE5、PvP10。
上述差異只分版本，不授數值或機制校對批准。
42改文欄保留舊譯搜尋；OpenCC按固定算法重算。

## 品質自查與待審界限

英文63窗口3724行：27新913行、36同文引用。
新讀18NPC全文552行、7技能窗口67行、兩地點全文294行。
27技能Acquisition、前兩行與下一節直接讀548行。
What Waits in Shadow全文146行另直接讀，不計新窗口。
中文20窗口711行：4新543行、16同文引用。
新中文含Shen模板1行、極地21行、三部曲82行、旅者439行。
後三者均為選行；5271行全文原計畫保持，不稱全讀。
四補充中文原頁全文279行；任務模板包含152行。
兩PvP原頁全文55行、兩base前30行共60行另讀。
42完整欄位的key、現譯、owner、baseline、references與三hash已讀。
322名稱掃描分214同文組由子代理實讀，索引metadata保持。
14完整標題與36完整terms由子代理審讀。
主代理讀18提案及11疑點，不冒稱逐筆直接讀322掃描。
主代理直接讀23警示與87補充英文身份原行。
73證據物件不稱全欄實讀；程序核查不授語義批准。
52直接引用綁22原件，originals為258／259／260。
267只供英文8938；268只供英文10526及中文13224。
261至266不供重用，不推斷其目前封存狀態。
歷史缺省旗標不當false；不遞迴核歷史巢狀根外收據。
268根外程序讀回exit0，seal前後一致，不授獨立語義審核。
Behnwa寵物不可馴服、Sessk及Setikor困難屬性仍待審。
Sevv單一共用點與Skigg兩共用點分開，生成玩法待審。
Shekoss路線與任務排除、Sheng技能異常及Shezel生成待審。
Shadow Spawn的取得本批為普通技能，不誤作Invoke Lightning。
旅者寂靜之浪錯貼尼伯山丘及五處Prophet錯貼均不採。
來源只改readingReceipt、scope與status。
本批只審完整取得句NPC姓名與括號身份。
生成、捕捉、前置、路線、時序、模式、數值與玩法仍待審。
未獲獨立語義複審、人工批准或遊戲內核驗。

## 驗證

採納前繁中紅測在Sehlon舊譯失敗。
語言編譯、覆蓋、型別、1330單元與正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
13個catalog與27個skills實體，42欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
每語42顯示、93搜尋、80幾何核對。
繁英合計84顯示、186搜尋、160幾何核對。
四張320原圖直接檢視，兩資料集均定位Sehlon。
42綁定以HTTP原字節比對public與dist，六包一致。
Service Worker停用，個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage與provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言及英文資料包保持原字節。
離線清單與啟動預快取按固定算法重算。
507診斷與2026未核實英文保持。

## 總進度

累計審讀82904字段；仍有50976字段待審。
已審不同英文12346段，未審出現仍有30484段。
兩種不同英文集合有重疊，不相加推算總數。
累計315份proof與12965條記錄。
texts29508、adaptations84287。
四旗標均false，完整逐句校對未完成。
未提交、推送、發布或部署。
[PROTOCOL]: Update this header on change, then check AGENTS.md
