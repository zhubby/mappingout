# 第一百零二輪：治療總量、加成與冷卻期限

本輪直接讀取49頁固定正文、簡述、Notes與成長表。
採納38組完整標籤，共49字段與48個版本。
49個新owner中，37字段改文，12字段保持現有正確譯文。
其他四套中文包及148份舊校對檔原字節保持。
沒有舊owner遷移或原位重審。
累計66,725字段已審，67,155字段待審。
全文逐句校對未完成。

Total Healing與Total healing均譯為總治療量。
它們合計基礎與條件額外治療，不表示完全補滿體力。
各技能的病症、施法或攻擊、武器魔法與體力門檻分開。
Smiter’s Boon表值是額外神恩治療加成。
Aura of Faith表值是受到治療的增幅。
Aura of Restoration表值是法術能量消耗的治療比例。
PvE Notes限定基本能量消耗，PvP未列Notes不外推為實測。
Auspicious Incantation表值則是能量消耗的回能比例。
其回能0.5向上取整，不改為消耗折扣。

We Shall Return PvP的體力與能量增加以百分點計。
Notes例子為復活紋章25%能量加50百分點，結果75%。
不是以原能量百分比乘上加成率。
Naomei須在放下骨灰時有效；Restoration PvP不受影響。
Nature’s Renewal PvP完整正文與表格寫施法時間延長。
簡述卻寫as long，來源差異明列。
Time Ward的施法加快與冷卻加快分列。
Tryptophan Signet同時降低移動與攻擊速度。

Diversion的Recharge time譯為冷卻時間，不能寫充電。
此表既有單位仍為points，本輪不授予該單位批准。
Leader’s Zeal與Signet of Creation為獲得能量上限。
它們不增加角色的最大能量屬性。
Radiant Scythe限制額外傷害總量。
Holy Wrath計算受到攻擊傷害後的反傷觸發次數。
它不按使用者出手次數計，也不由間接傷害觸發。
Focused Anger標為怒氣獲得增幅，不能誤作總比例。

Hex Eater Signet表面標為相鄰盟友數。
Notes指出實際只作用於隊伍成員，範圍以施法者為中心。
Notes總移除數等於表值，並非表值以外再加目標。
來源差異明列，不授予額外盟友數的遊戲內批准。
Cleave正文及表值為1…2名，Notes實際為2…3名。
差異明列；相鄰傷害種類與數列保持未另核准。
Pious Assault移除加持的命中差異保持。
Ritual Lord不增加召喚力量固有效果。
Hundred Blades與Vow of Strength按攻擊觸發的Notes保持。
既有scope與數列未因標籤校對而改變。

Rejuvenation PvP的4 Party Members與8 Party Members暫緩。
兩欄來源是等級16靈、恢復魔法15的平均真實壽命。
原表0級分別為7.5與3.5秒。
現資料分別為8與4，且單位標為points。
小數與單位的來源處理尚待核對。
兩欄保持原譯與無owner狀態，不計入49字段。
deferred.json及deferred-contexts.json保存完整身份。
五類歷史暫緩繼續保持。

| 完整英文標籤 | 新字段 | 繁中標籤 | 語義決策 |
| --- | ---: | --- | --- |
| Faster Cast % | 1 | 施法加快（%） | Time Ward為法術施法加快比例；排除靈，與相鄰冷卻欄分開；不把加快率另解為相同百分比的時間減少。 |
| Healing bonus | 2 | 治療加成 | Smiter’s Boon兩版本均使神恩治療加成加倍；成長表0…38…48是加成量，不是總治療或治療機率。現有標籤保持。 |
| Longer cast % | 1 | 施法時間延長（%） | Nature’s Renewal PvP完整正文與表格是施法時間增加50…70…75%；簡述誤寫as long，兩者差異明列，不採較短施法的解讀。 |
| More energy % | 1 | 復活能量增加（百分點） | We Shall Return PvP在復活技能原有能量百分比上增加百分點；不是按該能量乘上增幅。Notes的Resurrection Signet例為25%加50%=75%。 |
| More health % | 1 | 復活體力增加（百分點） | We Shall Return PvP在復活技能原有體力百分比上增加百分點；不解讀為原比例的乘數。Naomei須在放下骨灰時有效，Restoration PvP不受影響。 |
| Speed boost % | 2 | 移動速度提升（%） | Burning Speed與Mindbender此欄為移動速度提升，不是攻速或施法速度；各自施法與著火機制分開。 |
| Total Healing | 1 | 總治療量 | Words of Comfort的總量為基礎加上目標有病症時的額外治療；不是完全補滿體力。 |
| Total healing | 3 | 總治療量 | 三欄分別在施法或攻擊、武器魔法、低於50%體力條件成立時合計基礎與額外治療；不是完全治癒或無條件總量。 |
| Maximum Health | 1 | 最大體力 | Volfen Blessing此欄設定最大體力，不是增加等量體力；現有標籤正確保持。 |
| Maximum health | 2 | 最大體力 | Raven與Ursan Blessing此欄為設定最大體力；統一Health用語，避免最大生命值混稱；不新增移除效果範圍批准。 |
| % extra Healing | 1 | 治療增幅（%） | Aura of Faith提高目標受到的治療，比例是增幅；神恩、神恩加持與Spirit Bond先後的Notes保持，不將其改為治療機率。 |
| + Recharge time | 1 | + 冷卻時間 | Diversion增加技能冷卻時間，不是充電時間；原資料仍將此成長表單位標為points，本輪只改標籤，不授予單位批准。 |
| Adjacent allies | 1 | 相鄰盟友數 | Hex Eater Signet固定表標為相鄰盟友；Notes指出實際僅隊伍成員、以施法者為中心且總移除數等於表值。來源差異保留，不宣稱額外盟友數已遊戲核驗。 |
| Adjacent damage | 1 | 相鄰敵人傷害 | Pious Assault此欄為移除托缽僧加持後對相鄰敵人的傷害，不是損壞物件。Notes不命中仍移除加持與重充異常另列。 |
| Armor reduction | 1 | 護甲降低 | Shadowy Burden減少目標對使用者攻擊的護甲；僅目標沒有其他降咒時適用，不是所有來源通用減防。 |
| Attribute Bonus | 1 | 屬性加成 | Shadow Theft增加使用者屬性並降低目標屬性；此表值是屬性幅度，不是額外獎勵。主副職屬性限制與死亡後持續的Notes分開。 |
| Attribute boost | 1 | 屬性加成 | Ritual Lord為下一技能增加祭祀屬性；Notes僅增加技能成長效果，不增加召喚力量固有效果。 |
| Maximum +damage | 1 | 額外傷害上限 | Radiant Scythe以當前能量每點給+1傷害，此欄是額外傷害上限；回能是否命中的正文與Notes差異不套入本欄。 |
| Slashing damage | 3 | 砍擊傷害 | Hundred Blades兩版本與Vow of Strength為砍擊傷害；現有譯文保持。Notes按攻擊觸發而非命中，未修改既有scope。 |
| Stance duration | 1 | 態勢持續時間 | Unseen Fury此欄為對目盲敵人不能被格擋的態勢期限，與較短目盲期限分開；現有標籤保持。 |
| % of Energy cost | 2 | 能量消耗的治療比例（%） | Aura of Restoration兩版本按法術能量消耗比例計算治療，PvE Notes明定只計基本消耗；共用標籤不額外宣稱PvP的未列Notes。PvE與PvP數列分開，不改為回能。 |
| % of energy cost | 1 | 能量消耗的回能比例（%） | Auspicious Incantation按下一法術能量消耗給能量；Notes回能0.5向上取整。這是回能比例，不是消耗折扣或治療。 |
| + Damage per foe | 1 | 每名相鄰敵人的額外傷害 | Club of a Thousand Bears每名相鄰敵人提供額外傷害，總額外傷害上限60；擊倒Notes不要求命中，與此傷害欄分開。 |
| % longer duration | 1 | 期限延長（%） | Blessed Aura延長使用者施放的僧侶加持；此欄是額外期限比例，不是延長後總比例。與武器修正的先後及取整保持。 |
| Adjacent foes hit | 1 | 命中的相鄰敵人數 | Cleave固定正文與表為額外1…2名相鄰敵人，Notes實為2…3；差異明列，表值與相鄰傷害類型不新增批准。 |
| Adrenaline gain % | 1 | 怒氣獲得增幅（%） | Focused Anger增加怒氣獲得量，表值是增幅，不是總獲得比例；Notes非乘數來源與100%堆疊界限保持。 |
| Damage per second | 1 | 每秒傷害 | Renewing Surge此欄為每秒傷害，與降咒結束回能分開；現有標籤正確保持。 |
| Longer duration % | 1 | 期限延長（%） | Mantra of Persistence延長幻術系降咒期限，此欄是延長比例，不是態勢自身期限或施法時間。 |
| Max energy gained | 2 | 獲得能量上限 | Leader’s Zeal與Signet of Creation限制本次獲得能量總量，不增加最大能量屬性；各自附近盟友與耳聞範圍召喚生物條件分開。 |
| Number of attacks | 1 | 受攻擊傷害觸發次數 | Holy Wrath計算目標受到攻擊傷害後的反傷觸發次數，不計自身出手；間接傷害不觸發，不能對自身施放。 |
| Poisoned duration | 1 | 中毒持續時間 | Falling Spider此欄為中毒病症期限；需要倒地目標且命中，與額外傷害分開。現有標籤保持。 |
| Speed reduction % | 1 | 移動與攻擊速度降低（%） | Tryptophan Signet同時降低移動與攻擊速度；表值是降低幅度，不是剩餘速度，兩種速度不能省略其中之一。 |
| Weakness Duration | 1 | 虛弱持續時間 | Ebon Hawk此欄為虛弱期限，與投射物土系傷害分開；Notes虛弱先於傷害結算不新增批准。現有標籤保持。 |
| % for Critical hit | 1 | 致命一擊機率加成（%） | Critical Eye此欄是額外致命一擊機率，不是包含武器與屬性的總機率；回能與致命攻擊固有效果堆疊另列。 |
| Damage each second | 2 | 每秒傷害 | Illusion of Pain兩版本的每秒直接傷害，與體力衰減分開；結束治療與PvP重施結束條件不互換。現有標籤保持。 |
| Damage reduction % | 1 | 承受傷害降低（%） | They’re on Fire僅降低著火敵人對耳聞範圍隊伍成員造成的傷害；比例是降低幅度，不是剩餘傷害。 |
| Damage to adjacent | 2 | 相鄰敵人傷害 | Unnatural Signet僅在目標受到降咒或加持時對相鄰敵人造成此傷害；PvE與PvP數列及技能停用分開。 |
| Energy reduction % | 1 | 能量消耗減少（%） | Renewing Memories持物時減少武器與持物魔法的能量消耗；Notes按基本消耗計算，不是直接能量損失或回能。 |

## 驗收與界限

五套同文閉包、固定修訂及49字段身份逐一核對。
實際numericIssues對38組提案沒有提示。
511項數字診斷與2,026項未核實英文原字節保持。
原始資料、英文包、基線、成長數列與來源快照保持。
累計149份校對檔與9,997條記錄。
已審不同英文9,443段，未審出現的不同英文33,452段。
兩集合有重疊，不能互補計數。
provenance新增49項adaptation，無既有項轉換。
38項text origin移除；只有skills元資料改變。

正式型別、語言編譯、構建與1,317項單元通過。
單元共36文件，無失敗或待處理。
六例紅測均因舊譯與新預期比較失敗。
紅測前後產品與案例身份保持。
Chrome十二個新增雙語專項通過，retry均為0。
745為登錄清單數，不是執行或通過數。
其餘733例與Edge未重跑。
完成576份HTTP本文與public、dist原字節比較。
完成196次包字段、192次查詢、441次幾何與441次數值讀回。
144次正查詢與48次排除符合原有索引。
48版本的首個選定英文標籤在繁中依原始label命中。
每版本只查詢首個字段；49字段均完成文字、數值及幾何讀回。
本輪沒有修改搜尋實作。
48版本完成1440、390、320px三寬度讀回。
繁中原文切換與還原通過。
18張320px原圖逐張直接檢視，只含各組最後版本。
不宣稱48版本全部直接視覺檢視。
零個人資料寫入只涵蓋本輪十二例。

主代理採納、身份稽核與直接畫面檢視完成。
獨立複審、人工批准及遊戲內核驗均為false。
獨立程序讀回只證明身份，不等同獨立語義複審。
維持1.4.10；未提交、推送、發布或部署。
證據入口：releases/proofreading-pass-102/final-verification.json。

[PROTOCOL]: Update this header on change, then check AGENTS.md
