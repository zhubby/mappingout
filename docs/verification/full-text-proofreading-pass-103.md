# 第一百零三輪：承傷比例、回能上限與死亡觸發

本輪直接讀取43頁固定正文、簡述、Notes與成長表。
採納30組完整標籤，共44字段與43個版本。
44個新owner中，32字段改文，12字段保持現有正確譯文。
其他四套中文包及149份舊校對檔原字節保持。
沒有舊owner遷移或原位重審。
累計66,769字段已審，67,111字段待審。
全文逐句校對未完成。

Frenzy兩版本的百分比表示承受原傷害的比例。
By Ural’s Hammer的相近標籤則表示造成傷害增幅。
兩者不能按字形相似套用同一語義。
Fear Me與Way of the Assassin標為致命一擊機率加成。
它們不表示包含武器與屬性的總機率。
Way of the Fox標為後續不可格擋的攻擊次數。

Destruction PvP的Notes表列達傷害上限所需存活時間。
0級的150秒是理論所需時間。
它不表示靈可超過正文的30秒壽命。
Reversal of Damage標為傷害轉移上限。
超過上限的剩餘傷害仍由目標承受。
Leader’s Zeal分開每名盟友回能與整次總上限。
Arcane Zeal限制每次施法獲得能量。
它按當前法術完成前已有加持數計算。

Tranquility標為加持到期加快。
不把加快率另換算為同百分比期限縮短。
施法者或受者範圍的來源差異及第81輪暫緩保持。
Practiced Stance延長準備技能生效期限。
它不延長施放準備技能所需時間。
Energy Surge表值只對目標計算。
附近敵人的75%傷害與能量不足條件分開。
Twin Moon Sweep額外獲得體力，不改為治療或最大體力。
Icy Veins由受降咒目標死亡觸發附近冰凍傷害。

三類既有資料差異明列，未因標籤校對授予批准。
Glyph的1能量法術治療表0級為31.5，現資料為32。
Winter’s Embrace的Notes寫每秒，現有scope為single。
Way of the Assassin兩欄正文為百分比，單位卻為points。
Flesh Golem屍體數的points單位也未新增批准。
本輪不改原始數列、單位、scope或搜尋實作。
本輪無新增暫緩，五類歷史及第102輪兩項暫緩保持。

| 完整英文標籤 | 新字段 | 繁中標籤 | 語義決策 |
| --- | ---: | --- | --- |
| Increased Damage % | 2 | 承受傷害比例（%） | Frenzy兩版本的175…125%與200…150%是承受原傷害的比例，不是造成傷害增幅；與33%攻速分開。減傷在Frenzy之後結算的Notes保持。 |
| Increased damage % | 1 | 造成傷害增幅（%） | By Ural’s Hammer提高被復活隊伍成員造成的傷害；25…33%是增幅，不是剩餘傷害比例。不得套用大小寫不同的Frenzy承傷解讀。 |
| Subsequent attacks | 1 | 後續不可格擋的攻擊次數 | Way of the Fox表值是不能被格擋的後續攻擊次數；效果在期限或次數耗盡時結束，不是攻速或傷害。 |
| + Critical % chance | 1 | 致命一擊機率加成（%） | Fear Me提高對靜止敵人近戰攻擊的致命一擊機率；這是額外機率，不是總機率。附近敵人失能與怒氣充能Notes不混入本欄。 |
| 1 Energy spell heal | 3 | 消耗1能量法術的治療量 | Aura of Restoration兩版本及Glyph of Restoration此表列消耗1能量法術的治療量；Glyph包含基本治療與按消耗計算的額外治療。PvE Notes明定不計消耗修正，PvP未列Notes不外推。Glyph原表0級31.5而現資料32的取整差異明列，不授予數列批准。 |
| Damage while moving | 4 | 移動時傷害 | 四技能只在敵人移動時造成此傷害，既有標籤保持。Binding Chains與Shameful Fear正文寫每秒，Weaken Knees與Winter’s Embrace由Notes補明每秒；Winter’s Embrace現有scope為single的差異不以本欄批准消除。 |
| Expiration rate (%) | 2 | 加持到期加快（%） | Tranquility兩版本令加持提早到期；表值是到期加快比例，不改寫成同百分比期限縮短。期限向下取整；完整正文與簡述對施法者或受者的範圍差異及第81輪暫緩保持。 |
| Item spell duration | 1 | 抱持魔法持續時間 | Anguished Was Lingwah此欄為持有骨灰的最長期限；沿用已審抱持魔法術語，不是一般物品壽命或降咒期限。 |
| Knock down chance % | 1 | 擊倒機率（%） | Great Dwarf Weapon此欄為武器命中時擊倒的機率，與額外傷害及20秒武器魔法期限分開。 |
| Knock down duration | 1 | 擊倒持續時間 | Reaper’s Sweep在移除加持後擊倒的持續時間；既有標籤正確保持，不批准無條件擊倒。 |
| Lifespan in seconds | 1 | 達到傷害上限所需存活時間 | Destruction PvP的Notes表題明定累積至150傷害所需存活時間；不是靈的30秒壽命。0級150秒是理論所需時間，不表示靈實際可活150秒；原數列與施法者羅盤範圍bug保持。 |
| Max damage returned | 1 | 傷害轉移上限 | Reversal of Damage是下一次傷害中轉移給來源的最大量；超過上限仍承受剩餘傷害，不是全額反彈。無敵人仍能防傷，轉移先於其他減傷的Notes保持。 |
| Max energy per ally | 1 | 每名盟友對應的回能上限 | Leader’s Zeal按附近盟友數讓使用者獲得能量；本欄為每名盟友對應量，不是盟友的最大能量屬性。整次回能總上限由另一欄限定。 |
| Maximum Energy gain | 1 | 每次施法獲得能量上限 | Arcane Zeal依使用者已有加持數回能；此欄限制每次施法獲得量，不提高最大能量。加持數在當前法術完成前計算，不包含尚未完成的新加持。 |
| maximum Holy damage | 1 | 最大神聖傷害 | Signet of Mystic Wrath按自身加持數造成神聖傷害並受本欄上限限制；既有譯文正確保持，不是每個加持各自的上限。 |
| Cast time % increase | 2 | 施法時間增加百分比 | Enchanter’s Conundrum兩版本延長目標施放加持的施法時間；100…200%是增加幅度，不是延長後總比例或施法失敗率。既有標籤保持；PvP正文重複description標記不授予批准。 |
| Enchantments removed | 4 | 移除加持數 | 四技能此欄計算移除的加持數，不是已移除狀態。Chilblains作用於範圍敵人，另三技能作用於目標；Pain of Disenchantment體力損失、Rend自身失血與Strip竊取體力各自分開。 |
| + Critical hit chance | 1 | 致命一擊機率加成 | Way of the Assassin持匕首時增加致命一擊機率，不是總機率；原表與正文為百分比而既有單位為points，差異明列，不授予單位批准。 |
| + Health regeneration | 2 | + 體力再生 | Feel No Pain與Volfen Blessing此欄為體力再生格數；既有譯文保持，不改為每秒等量體力或最大體力加成。 |
| + Wilderness Survival | 1 | + 求生 | Trapper’s Focus提高求生屬性；既有術語與加號正確保持，不是技能期限或陷阱傷害直接加成。 |
| Attack speed increase | 1 | 攻擊速度增加 | Way of the Assassin持匕首時提高攻擊速度，既有標籤保持。正文為百分比而現有單位為points的差異明列；不把攻速增幅換算為相同百分比攻擊間隔縮短。 |
| Corpses left on death | 1 | 死亡留下的屍體數 | Animate Flesh Golem此欄為血肉魔像死亡後留下的可利用屍體數；不是召喚所需屍體或等級。少見生成活NPC的bug保持，既有points單位不新增批准。 |
| Healing on next spell | 1 | 下一個法術的額外治療量 | Boon Signet令下一個以盟友為目標的治療或防護祈禱法術額外治療；法術本身不必含治療，但無指定目標的群體法術不觸發。 |
| Increased energy cost | 1 | 額外能量消耗 | Roaring Winds使範圍內非靈生物施放戰嚎與聖歌額外消耗能量；是新增消耗點數，不是回能、能量屬性或百分比。Notes也作用於怒氣戰嚎與聖歌。 |
| Longer Preparations % | 1 | 準備技能期限延長（%） | Practiced Stance延長準備技能的生效期限；不是施放準備技能所需時間。30…300%是期限增幅，與冷卻加快50%分開。 |
| Total Damage (Target) | 1 | 目標總傷害 | Energy Surge此表是目標失去能量數乘7的傷害；附近敵人只受該傷害75%，不能互換。實際能量不足時依實際失去量計算，不批准無條件滿表傷害。 |
| + Damage when critical | 2 | 致命一擊時額外傷害 | Keen Arrow兩版本在致命一擊時額外造成此傷害；與基礎攻擊加傷分開，不能把critical誤譯為關鍵。 |
| Additional cold damage | 1 | 額外冰凍傷害 | Mystic Twister在使用者受到加持時追加寒冷傷害；與基本寒冷傷害分開，不是無條件總量。 |
| Additional health gain | 2 | 額外獲得體力 | Twin Moon Sweep兩版本因移除加持而額外獲得體力；不是治療、最大體力或健康狀態。PvE Notes的一次攻擊兩次命中與PvP每擊25%減傷條件分開。 |
| Cold damage upon death | 1 | 目標死亡時的冰凍傷害 | Icy Veins在受降咒目標死亡時對附近敵人造成寒冷傷害；不是施法者死亡，也不是初始傷害。降咒先於初始傷害，因此初始擊殺也能觸發的Notes保持。 |

## 驗收與界限

五套同文閉包、固定修訂及44字段身份逐一核對。
實際numericIssues對30組提案沒有提示。
511項數字診斷與2,026項未核實英文原字節保持。
原始資料、英文包、基線、成長數列與來源快照保持。
累計150份校對檔與10,027條記錄。
已審不同英文9,473段，未審出現的不同英文33,422段。
兩集合有重疊，不能互補計數。
provenance新增40項adaptation。
另4項english-retranslation轉為agent-proofread。
這4項均為Enchantments removed標籤。
29項text origin移除；只有skills元資料改變。

正式型別、語言編譯、構建與1,317項單元通過。
單元共36文件，無失敗或待處理。
六例紅測均因舊譯與新預期比較失敗。
紅測前後產品與案例身份保持。
Chrome十二個新增雙語專項通過，retry均為0。
757為登錄清單數，不是執行或通過數。
其餘745例與Edge未重跑。
完成516份HTTP本文與public、dist原字節比較。
完成176次包字段、172次查詢、396次幾何與396次數值讀回。
129次正查詢與43次排除符合原有索引。
43版本的首個選定英文標籤在繁中依原始label命中。
每版本只查詢首個字段；44字段均完成文字、數值及幾何讀回。
43版本完成1440、390、320px三寬度讀回。
繁中原文切換與還原通過。
18張320px原圖逐張直接檢視，只含各組最後版本。
不宣稱43版本全部直接視覺檢視。
零個人資料寫入只涵蓋本輪十二例。

主代理採納、身份稽核與直接畫面檢視完成。
獨立複審、人工批准及遊戲內核驗均為false。
獨立程序讀回只證明身份，不等同獨立語義複審。
維持1.4.10；未提交、推送、發布或部署。
證據入口：releases/proofreading-pass-103/final-verification.json。

[PROTOCOL]: Update this header on change, then check AGENTS.md
