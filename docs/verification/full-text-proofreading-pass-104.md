# 第一百零四輪：病症轉移、條件傷害與啟用狀態

本輪直接讀取32頁固定正文、簡述、Notes與成長表。
31頁採納29組完整標籤，共34字段與31個版本。
34個新owner中，32字段改文，2字段保持現有正確譯文。
其他四套中文包及150份舊校對檔原字節保持。
沒有舊owner遷移或原位重審。
累計66,803字段已審，67,077字段待審。
全文逐句校對未完成。

Conditions transferred統一為轉移病症數。
Grenth施法者死亡不轉移及無敵人仍移除的Notes保持。
Spirit Light Weapon每秒獲得體力，與治療或再生格數分開。
Glyph of Restoration以基本能量消耗計算額外治療。
Defile與Desecrate Enchantments按受害敵人的加持數追加傷害。
Mantra三類元素標為承受傷害的降低幅度。
Attuned Was Songkai標為基本能量消耗的減少幅度。

None Shall Pass按擊倒敵人數縮短自身冷卻秒數。
表值不是敵人的回充速度或百分比。
Melandru’s Assault兩版本的範圍與加持前提分開。
Mystic Sandstorm每秒基本傷害與攻擊中敵人的額外傷害分開。
Pain Inverter表列觸及反傷上限的原傷害門檻。
原表與倍率公式的換算未另核准。
Jaundiced Gaze分開施法秒數縮短與能量點數減少。
Drunken Master按啟用時的醉酒或清醒狀態選擇增幅。
兩欄同時涵蓋移動與攻擊速度，不能相加。
Feel No Pain表值是醉酒啟用時的最大體力加成。

Infuriating Heat PvP一組一字段暫緩，無新owner。
正文寫33…66% as fast，簡述與表名寫增加33…66%。
總倍率與增幅互相衝突，延續第88輪疑義。
該欄原譯與無owner保持，完整來源另列於deferred-contexts。
五類歷史及第102輪兩項暫緩保持。
Spirit Light Weapon的healing分類、None Shall Pass的speed分類、
Mystic Sandstorm的single範圍與conditional false均未新增批准。
Jaundiced Gaze施法秒數的points單位亦未新增批准。
本輪不改原始數列、單位、scope、metric或搜尋實作。

| 完整英文標籤 | 新字段 | 繁中標籤 | 語義決策 |
| --- | ---: | --- | --- |
| Conditions transferred | 3 | 轉移病症數 | Grenth’s Fingers、Plague Sending與Plague Touch均計算從自身轉移的病症數；不是條件轉讓。範圍與技能種類各自分開；Grenth施法者死亡不轉移及無敵人仍移除的Notes保持。 |
| Damage (adjacent foes) | 2 | 傷害（相鄰敵人） | Death Blossom兩版本此欄是命中後對目標相鄰敵人的傷害，與目標的攻擊加傷分開；既有標籤保持。PvE Notes指出無視護甲，未外推PvP未列Notes為遊戲實測。 |
| Damage per enchantment | 2 | 每個加持的額外傷害 | Defile與Desecrate Enchantments依各受害敵人身上的加持數追加傷害；不是施法者的加持數，也不是總傷害。 |
| Health gain per second | 1 | 每秒獲得體力 | Spirit Light Weapon此欄是每秒獲得體力，不是治療或再生格數；Notes明列簡述將條件效果寫成healing不正確。現有metric為healing不因標籤校對授予批准。 |
| % of energy cost healed | 1 | 基本能量消耗的治療比例（%） | Glyph of Restoration按法術基本能量消耗計算額外治療；Notes不受消耗修正影響。與基本治療分開，不是能量恢復或消耗折扣。 |
| + Armor-ignoring damage | 1 | 無視護甲的額外傷害 | Melandru’s Assault PvE成長表明列無視護甲；Notes指出實為對目標與其附近敵人的獨立傷害包，並非寵物攻擊每個附近敵人。加傷支援不放大附近傷害的差異保持。 |
| Additional crit chance% | 1 | 致命一擊機率加成（%） | Way of the Master持非匕首武器時增加致命一擊機率；不是總機率，也不適用匕首。沿用已審致命一擊術語。 |
| Cold damage reduction % | 1 | 承受冰凍傷害降低（%） | Mantra of Frost此欄為承受冰凍傷害的降低幅度；不是剩餘比例或造成傷害降低，與受傷回能分開。 |
| Damage to adjacent foes | 1 | 相鄰敵人傷害 | Cleave此欄為目標相鄰敵人承受的傷害。Notes指出無視護甲的物理傷害、不觸發命中效果；表述為slashing的來源差異及額外敵人數差異保持。 |
| Energy cost reduction % | 1 | 基本能量消耗減少（%） | Attuned Was Songkai持骨灰時減少法術及縛靈儀式的基本能量消耗；表值是減少幅度，不是剩餘消耗。Notes減少量從0.5向下取整，結果按原表另列。 |
| Faster recharge per foe | 1 | 每名擊倒敵人的冷卻縮短量 | None Shall Pass每擊倒一名敵人縮短自身冷卻若干秒，合計最多25秒；不是敵人回充加快比例。既有metric speed與points單位不新增批准；負值冷卻的bug保持。 |
| Fire damage reduction % | 1 | 承受火焰傷害降低（%） | Mantra of Flame此欄為承受火焰傷害的降低幅度；與受傷回能分開，不解作剩餘比例。 |
| + Damage (on moving foe) | 1 | 對移動中敵人的額外傷害 | Enraged Smash PvP僅命中移動中的敵人時追加傷害並擊倒；與命中回怒氣分開。英文換行保持在完整來源身份內，中文自然換行由版面決定。 |
| + Damage (enchanted foe) | 1 | 目標有加持時的額外傷害 | Melandru’s Assault PvP以攻擊命中的目標有加持為前提，對目標及相鄰敵人追加傷害；不要求每名相鄰敵人各自有加持，不套用PvE附近範圍。 |
| + Damage (on moving foe) | 1 | 對移動中敵人的額外傷害 | Enraged Smash PvE僅命中移動中的敵人時追加傷害並擊倒；與命中回怒氣分開。PvE與PvP怒氣數列保持獨立。 |
| + Enchantment % duration | 1 | 加持期限延長（%） | Extend Enchantments此表為加持期限增幅，不是延長後總比例。Notes指出下一個施加在使用者身上的神喚使加持均能受益，不限自己施放，包含重新施加；來源差異明列。 |
| Earth damage reduction % | 1 | 承受土系傷害降低（%） | Mantra of Earth此欄為承受土系傷害的降低幅度；與受傷回能分開，不解作剩餘比例。 |
| conditional Earth damage | 1 | 攻擊中敵人的額外土系傷害 | Mystic Sandstorm對正在攻擊的敵人追加此土系傷害；與每秒基本傷害分開。既有scope single與conditional false不因標籤校對授予批准。 |
| Damage taken to reach cap | 1 | 觸及反傷上限的原傷害門檻 | Pain Inverter此表列讓反傷達到基礎80上限的原傷害門檻，不是已達上限狀態。傷害由受降咒敵人造成，反傷回到該敵人；多目標與多傷害包分別觸發。僅沿用原表，表值與倍率公式的換算未另核准。 |
| Additional piercing damage | 1 | 額外穿刺傷害 | Ebon Vanguard Sniper Support此欄是機率觸發的額外穿刺傷害，不是基礎或無條件總傷害；一般10%與夏爾25%條件分開。 |
| Damage to foes in the area | 1 | 範圍內敵人傷害 | Splinter Shot僅被格擋時對目標周圍範圍敵人造成此傷害；Notes明列目標本身不受這項條件傷害。 |
| Enchantment cast reduction | 1 | 加持施法時間縮短量 | Jaundiced Gaze移除加持後，下一個加持法術縮短施法時間；表值是秒數，不是百分比。既有points單位不新增批准；不能移動施放及仍有後搖的Notes保持。 |
| Enchantment cost reduction | 1 | 加持能量消耗減少 | Jaundiced Gaze移除加持後，下一個加持法術少消耗此能量點數；不是回能或消耗百分比。與施法縮短及生效窗口分開。 |
| unconditional Earth damage | 1 | 基本土系傷害 | Mystic Sandstorm每秒對施法初始位置附近敵人造成此基本土系傷害；攻擊中敵人另受額外傷害。加持只令沙暴期限加倍，不使本欄數值加倍。 |
| Additional lightning damage | 1 | 額外閃電傷害 | Lightning Bolt命中移動中敵人時追加閃電傷害；Notes為獨立傷害包，與基礎傷害及25%護甲穿透分開。沿用已審閃電傷害術語。 |
| Speed increase % (if drunk) | 1 | 醉酒啟用：移動與攻擊速度提升（%） | Drunken Master在啟用時醉酒，改用較高的移動與攻擊速度增幅；不是兩欄相加，也不要求整段期限持續醉酒。 |
| Speed increase % (if sober) | 1 | 清醒啟用：移動與攻擊速度提升（%） | Drunken Master在啟用時清醒，使用此移動與攻擊速度增幅；與醉酒替代增幅分開，不只表示移動速度。 |
| Conditional + maximum Health | 1 | 醉酒啟用時的最大體力加成 | Feel No Pain在啟用時醉酒才增加最大體力；表值是加成，不是設定最大體力為該數值，也不是普通體力獲得或再生。 |
| Damage to summoned creatures | 2 | 對敵方召喚生物的傷害 | Spiritual Pain兩版本此欄作用於目標範圍內的敵方召喚生物；與直接目標傷害分開，不傷害友方召喚生物。 |

## 驗收與界限

五套同文閉包、固定修訂及34字段身份逐一核對。
實際numericIssues對29組提案沒有提示。
511項數字診斷與2,026項未核實英文原字節保持。
原始資料、英文包、基線、成長數列與來源快照保持。
累計151份校對檔與10,056條記錄。
已審不同英文9,502段，未審出現的不同英文33,393段。
兩集合有重疊，不能互補計數。
provenance新增32項adaptation。
Defile與Desecrate兩項english-retranslation轉為agent-proofread。
28項text origin移除；只有skills元資料改變。

原第104輪型別命令引用不存在的tsconfig.e2e.json，TS5058退出1。
失敗原件與原根全量身份列入修復根歷史。
修復根使用前輪明確型別參數，未修改原件。
正式型別、語言編譯、構建與1,317項單元通過。
單元共36文件，無失敗或待處理。
六例紅測均因舊譯與新預期比較失敗。
紅測前後產品與案例身份保持。
Chrome十二個新增雙語專項通過，retry均為0。
769為登錄清單數，不是執行或通過數。
其餘757例與Edge未重跑。
完成372份HTTP本文與public、dist原字節比較。
完成136次包字段、124次查詢、306次幾何與306次數值讀回。
93次正查詢與31次排除符合原有索引。
31版本的首個選定英文標籤在繁中依原始label命中。
每版本只查詢首個字段；34字段均完成文字、數值及幾何讀回。
31版本完成1440、390、320px三寬度讀回。
繁中原文切換與還原通過。
18張320px原圖逐張直接檢視，只含各組最後版本。
不宣稱31版本全部直接視覺檢視。
零個人資料寫入只涵蓋本輪十二例。

主代理採納、身份稽核與直接畫面檢視完成。
獨立複審、人工批准及遊戲內核驗均為false。
獨立程序讀回只證明身份，不等同獨立語義複審。
維持1.4.10；未提交、推送、發布或部署。
證據入口：releases/proofreading-pass-104-typecheck-repair-r1/final-verification.json。

[PROTOCOL]: Update this header on change, then check AGENTS.md
