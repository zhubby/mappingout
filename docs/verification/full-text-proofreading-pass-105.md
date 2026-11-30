# 第一百零五輪：靈體力損失、護甲減益與偷取生命

本輪候選20頁完整原文與逐字段數列均已直接讀取。
採納其中15頁、14組完整標籤，共15字段與15個版本。
15個新owner中，13字段改文，2字段保持現有正確譯文。
其他四套中文包及151份舊校對檔原字節保持。
沒有舊owner遷移或原位重審。
累計66,818字段已審，67,062字段待審。
全文逐句校對未完成。

Agony標籤指出每名受影響敵人使靈自身損失體力。
它不表示敵人額外承受的體力損失。
Mantra of Lightning沿用其他元素的承受傷害降低表述。
Pure Was Li Ming持骨灰時令自身病症到期加快。
不把加快率另換成相同百分比期限縮短。
Elemental與Physical Resistance表列護甲減少量。
兩欄都不是降低承受傷害或額外護甲加成。
Energy Blast按扣除消耗後的現有能量計算傷害。
每點能量傷害與整次130上限分開。

Mantra of Recovery表列PvE幻術法術剩餘冷卻比例。
此比例結合態勢與Fast Casting，並保留註1。
表0級67與Notes的66差異明列，沒有重算數列。
Life Transfer分開敵方體力衰減與自身體力再生。
再生按每名受降咒敵人疊加，不是一次直接交換體力。
Spirit Light Weapon條件效果每秒額外獲得體力。
簡述healing錯誤與現有healing分類仍未批准。
Spiritleech Aura與Grenth’s Aura減少造成傷害並偷取生命。
兩者都不表示減少承受傷害。
Extend Conditions只延長傳播病症，不延長原目標病症。
Oppressive Gaze與Pulverizing Smash兩個期限標籤原譯保持。

Sacrifice與Total兩組六字段本輪未選定，沒有新增owner。
完整閉包包含Soul Taker的tag與兩個任務表格。
它們另列outsideScope，不能稱為已審。
本輪無新增語義暫緩；歷史與第102、104輪暫緩保持。
兩種Resistance的damage分類及其他原始分類未新增批准。
本輪不改原始數列、單位、scope、metric或搜尋實作。

| 完整英文標籤 | 新字段 | 繁中標籤 | 語義決策 |
| --- | ---: | --- | --- |
| Health loss per foe affected | 2 | 每名受影響敵人造成的靈體力損失 | Agony兩版本此欄計算靈對每名敵人造成體力損失時，自身損失的體力；不是敵人額外損失。聽力範圍、每秒頻率及不同召喚等級分開。 |
| Lightning damage reduction % | 1 | 承受閃電傷害降低（%） | Mantra of Lightning表值是承受閃電傷害的降低幅度，與每次受傷回能分開；不是剩餘傷害比例。沿用第104輪其他元素標籤。 |
| Poison and Weakness duration | 1 | 中毒和虛弱持續時間 | Oppressive Gaze在敵人已有病症時施加中毒與虛弱，兩者期限相同；虛弱覆蓋中毒。現有標籤正確保持；shadow與typeless的正文簡述差異不批准。 |
| Condition duration reduction % | 1 | 自身病症到期加快（%） | Pure Was Li Ming正文與簡述均為持骨灰時自身病症到期加快，不將加快率換算成相同百分比期限縮短。放下骨灰移除盟友病症是另一效果，與本欄分開。 |
| - Armor against physical damage | 1 | 對物理傷害的護甲減少量 | Elemental Resistance此欄是物理護甲減少量，以正數列出負面效果；不是物理減傷加成。對元素傷害固定加40護甲另列，Notes的護甲下限與特殊不生效bug保持。既有damage分類未新增批准。 |
| - Armor against elemental damage | 1 | 對元素傷害的護甲減少量 | Physical Resistance此欄是元素護甲減少量，以正數列出負面效果；不是元素減傷加成。對物理傷害固定加40護甲另列，Notes的護甲下限與特殊不生效bug保持。既有damage分類未新增批准。 |
| Armor-ignoring damage per energy | 1 | 每點能量的無視護甲傷害 | Energy Blast按施法完成且扣除基本5能量後的現有能量點數計算，每點傷害與整次130傷害上限分開。此欄不是能量消耗或總傷害。 |
| Effective PvE recharge time (%)1 | 1 | PvE幻術法術冷卻時間比例（%）〔1〕 | Mantra of Recovery表與註1是本態勢和Fast Casting在PvE對幻術法術的合併剩餘冷卻時間比例，不是加快百分比。保留註1；表0級67與Notes寫剩餘66的差異明列，不重算數列。 |
| Health degeneration/regeneration | 1 | 敵方體力衰減／自身體力再生 | Life Transfer對每名受降咒敵人施加體力衰減，施法者按每名敵人獲得同值體力再生；不是一次直接體力交換。再生格數、疊加及目標降咒結束時停止的Notes保持。 |
| Weakness and Deep Wound duration | 1 | 虛弱和重傷持續時間 | Pulverizing Smash命中已被擊倒敵人時施加虛弱與重傷，期限相同；重傷覆蓋虛弱。現有標籤正確保持，不省略既有命中前提。 |
| Additional health gain per second | 1 | 每秒額外獲得體力 | Spirit Light Weapon目標盟友在靈的聽力範圍內，每秒額外獲得此體力；不是治療或再生格數。簡述healing用詞的bug明列，既有healing分類不新增批准。 |
| Damage converted to life stealing | 1 | 造成傷害減少及偷取生命量 | Spiritleech Aura以同一表值減少靈的攻擊傷害並增加偷取生命，偷取生命類靈仍能受益；不是按最終傷害比例換算。效果只在啟用時施加給當時聽力範圍內的靈，之後召喚或移入不補施加。 |
| Longer duration of conditions (%) | 1 | 傳播病症的期限延長（%） | Extend Conditions延長傳播至附近敵人的病症期限，不延長原目標病症。30秒上限先於其他延長效果套用；表值是增幅，不是延長後總比例。 |
| Life stealing and damage reduction | 1 | 偷取生命與造成傷害減少量 | Grenth’s Aura以同值減少自身鐮刀命中造成傷害並偷取生命，初始對相鄰敵人偷取生命另有觸發。不是降低承受傷害；偷取量不受原可造成傷害影響。 |

## 驗收與界限

五套同文閉包、固定修訂及15字段身份逐一核對。
實際numericIssues對14組提案沒有提示。
511項數字診斷與2,026項未核實英文原字節保持。
原始資料、英文包、基線、成長數列與來源快照保持。
累計152份校對檔與10,070條記錄。
已審不同英文9,516段，未審出現的不同英文33,379段。
兩集合有重疊，不能互補計數。
provenance新增15項adaptation，沒有舊adaptation轉換。
14項text origin移除；只有skills元資料改變。

正式型別、語言編譯、構建與1,317項單元通過。
單元共36文件，無失敗或待處理。
六例紅測均因舊譯與新預期比較失敗。
紅測前後產品與案例身份保持。
Chrome十二個新增雙語專項通過，retry均為0。
781為登錄清單數，不是執行或通過數。
其餘769例與Edge未重跑。
完成180份HTTP本文與public、dist原字節比較。
完成60次包字段、60次查詢、135次幾何與135次數值讀回。
45次正查詢與15次排除符合原有索引。
15版本的首個選定英文標籤在繁中依原始label命中。
15字段均完成文字、數值及三寬度幾何讀回。
三個寬度為1440、390與320px。
繁中原文切換與還原通過。
18張320px原圖逐張直接檢視，只含各組最後版本。
不宣稱15版本全部直接視覺檢視。
零個人資料寫入只涵蓋本輪十二例。

主代理採納、身份稽核與直接畫面檢視完成。
獨立複審、人工批准及遊戲內核驗均為false。
獨立程序讀回只證明身份，不等同獨立語義複審。
維持1.4.10；未提交、推送、發布或部署。
證據入口：releases/proofreading-pass-105/final-verification.json。

[PROTOCOL]: Update this header on change, then check AGENTS.md
