# 第九十九輪：效果標籤、格擋、停用與成長表語境

原第99輪正式執行為10例通過、2例失敗。
兩例均因原始標籤換行的\n被解析為n。
原失敗、原12例、原50組預期與來源均保持。
本修訂只解碼引號內n/r/t為對應空白字元。
既有引號、反斜線及其他跳脫保持。
新增9項回歸；修正前5失敗、4通過，修正後9通過。
首次修正後的單元嘗試另因測試多做一次clone而有1例失敗。
該設定未重建正式客戶端的原文關聯；改用公開投影後重做紅綠驗證。
真正worker傳輸仍由原12例驗證。
原第99輪工具與失敗原件保持於原證據根。

本輪逐頁比較55頁固定正文、簡述及Notes。
另直接讀取六頁成長表與註記。
採納47組標籤與3組完整效果句，共50組英文。
62個標籤字段與4個完整句字段，合計66字段。
63個新owner中，62字段改文，一個怒氣點字段保持。
三個正確舊owner原字保持，沒有原位重審或owner遷移。
145份舊校對檔原字節保持。
本輪只改技能包62處，其他四套中文包保持。
累計66,544字段已審，67,336字段待審。
全文逐句校對未完成。

Disabled指技能停用，不是人的傷殘狀態。
Block指格擋，不是區塊或點選。
Recharge指技能冷卻，不是充電或儲值。
Condition指病症，不是一般條件。
Binding Ritual沿用縛靈儀式。
Well Spell沿用湧泉魔法。
上述種類術語已有校對依據，不新增種類名稱批准。

Balthazar Spirit的adrenaline points為怒氣點。
Notes說明一點為一格怒氣的1/25。
本輪保持怒氣點文字，不改為怒氣格數。
Defensive Stance的收益按怒氣格數計算，並受上限限制。
兩種計量不互換。

Ether Signet要求現有能量嚴格低於觸發門檻。
Warrior Endurance的上限限制本技能回能。
這不是角色的最大能量屬性。
Ghostmirror Light分開其他盟友治療與自身條件治療。
Spirit Transfer由最靠近使用者的靈失去體力。
Healing Burst的小隊效果實為治療。
其正文gain Health與Notes差異保持並明列。

Displacement PvP的第二表採10級靈及通靈15。
有效格擋次數另假設靈不受額外傷害或治療。
表格上限不是無條件硬上限。
Ether Prodigy的尾碼1是註號。
譯為註1，保留來源數字身份。
註1採30秒重施並避免超載累積。
其每秒能量不是瞬間收益或+6再生刻度。
Energetic Was Lee Sa的總量含完整持有再生與最後放下收益。
淨量再扣10點魔法消耗，負值與數列保持。

Ritual Lord來源寫冷卻加快，Notes寫冷卻時間縮短。
本輪只審標籤，不改寫百分比或速率公式。
Time Ward只審冷卻標籤，完整條件暫緩保持。
Cry of Frustration只審目標與範圍傷害標籤。
其完整條件暫緩保持。
Over the Limit兩個正確舊owner保持。
Life Sheath的移除病症數量舊owner保持。
Ghostmirror Light簡述gain Health與Notes治療差異保持。
技能名稱、Charr名稱與相鄰未選機制不另獲批准。
沒有新增暫緩；五類歷史暫緩保持。

| 英文標籤或效果句 | 新字段 | 決策 |
| --- | ---: | --- |
| Block % | 1 | Bladeturn Refrain的百分比是格擋攻擊機率；不是物件區塊。 |
| Disabled | 1 | Gift of Health停用使用者其他治療祈禱技能；不是人的傷殘狀態。 |
| Casting % | 1 | Deadly Haste的Casting限定半程魔法施放；Over the Limit正確舊owner原字保持，不重審速率公式。 |
| Recharge % | 1 | Deadly Haste的Recharge指技能冷卻；Over the Limit正確舊owner原字保持，不重審速率公式。 |
| Signet(s) | 1 | Keystone Signet數列是下一批對敵紋章次數；不是紋章名稱的英文複數後綴。 |
| Hexes lost | 1 | Pious Restoration成功移除自身神喚使加持後失去降咒；不是丟失物品。 |
| Other heal | 1 | Ghostmirror Light先治療目標其他盟友；自身條件治療為另項，不能自選。 |
| Area damage | 3 | Cry of Frustration與Enchanter Conundrum兩版本的範圍傷害；不是區域物件損壞，既有Cry條件暫緩保持。 |
| Target damage | 3 | Cry of Frustration與Enchanter Conundrum兩版本的目標傷害；不改範圍75%或其他數值。 |
| Blocks X hits | 1 | Displacement PvP表格的hits指格擋攻擊次數；靈每次承受60傷害，不是點選。 |
| Damage  taken | 1 | Angelic Protection每秒承受傷害門檻；先受傷再治療，不改為傷害減免。 |
| Well duration | 1 | Well of Darkness的Well是湧泉魔法；沿用既有技能種類術語。 |
| Attribute rank | 1 | Master of Magic將元素屬性設為指定等級；不是競賽排名或額外增加值。 |
| Energy ceiling | 2 | Warrior Endurance兩版本限制本技能可將現有能量提升到的數值；不是最大能量屬性。 |
| Binding Rituals | 2 | Soul Twisting兩版本按使用縛靈儀式次數結束；沿用既有技能種類術語。 |
| Max energy req. | 1 | Ether Signet須嚴格低於來源能量門檻才有效；標籤不改寫為最大能量需求。 |
| Less energy cost | 1 | Expert Focus減少弓攻擊技能的基礎能量消耗；不是現有能量減少或百分比。 |
| % Faster Recharge | 1 | Way of the Empty Palm的Recharge為副手與雙重攻擊冷卻；不改數值或冷卻算式。 |
| % Faster recharge | 1 | Ritual Lord來源寫冷卻加快，Notes實際縮短冷卻時間；只改標籤並保留來源差異。 |
| % faster recharge | 1 | Discharge Enchantment的回充加快只在敵人受降咒時生效；條件不變。 |
| Adrenaline points | 1 | Balthazar Spirit給予的是怒氣點；Notes一點為一格的1/25，不改為怒氣格數。 |
| Disabled Duration | 1 | Focused Shot停用使用者其他攻擊技能；不是傷殘時間或冷卻時間。 |
| Faster Recharge % | 1 | Time Ward標籤的Recharge指技能冷卻；只審標籤，既有完整條件暫緩保持。 |
| Faster recharge % | 2 | Mantra of Inscriptions與Symbolic Posture限定成功啟動的紋章；冷卻不是充電。 |
| Conditions removed | 2 | Conviction與Pure Was Li Ming移除的是病症；Life Sheath正確舊owner原字保持。 |
| Spirit health loss | 1 | Spirit Transfer由最靠近使用者的靈失去體力；己方或敵方靈皆可，不是精神健康。 |
| Duration (vs Charr) | 1 | Ebon Vanguard Assassin Support的較長存活秒數限目標為Charr；名稱沿用不另批准。 |
| Energy gain/second1 | 1 | Ether Prodigy表格尾碼1是註號；註1採30秒重施且無超載累積，不是瞬間回能或+6再生刻度。 |
| Gain 8…15…17 Energy | 1 | Offering of Spirit由使用者獲得能量；附近有靈只免除體力犧牲，數列保持。 |
| Well spell duration | 1 | Well of Ruin的Well spell指湧泉魔法；湧泉期限與碎甲持續時間分開。 |
| + Damage >90% health | 1 | Unsuspecting Strike的額外傷害限定目標原先體力嚴格高於90%；不是使用者體力。 |
| Damage per condition | 1 | Crystal Wave按敵人移除的病症數造成額外傷害；不是一般條件數，Notes非獨立傷害封包保持。 |
| Max effective blocks | 1 | Displacement PvP第二表的有效次數採固定10級靈、通靈15與靈不受額外傷害或治療的假設；不是無條件硬上限。 |
| Recharge reduction % | 1 | Soul Twisting PvP成長標籤為Recharge reduction；只改標籤，不改來源更快與縮短的算式。 |
| Blind and Dazed duration | 1 | Smoke Trap施加目盲與暈眩；不是盲視能力，90秒陷阱期限另列。 |
| Dazed and Blind duration | 1 | Temple Strike命中施加暈眩與目盲；不是地圖盲區，前置導引攻擊保持。 |
| Duration (vs other foes) | 1 | Ebon Vanguard Assassin Support的較短存活期限限非Charr目標；不是相對比較速度。 |
| Heal/second-loss/member | 2 | Rejuvenation兩版本每秒治療小隊成員，靈按每名實際獲治療成員失去相同體力；second是秒不是第二次。 |
| Maximum adrenaline gain | 1 | Defensive Stance結束按近戰攻擊技能數取得怒氣格數並受上限限制；不是腎上腺素。 |
| Blind and bleeding duration | 1 | Black Powder Mine施加目盲及流血病症；Notes火焰傷害差異不納入此標籤。 |
| Maximum Cripple applications | 2 | Harrier Grasp兩版本按施加殘廢次數結束；不是癱瘓應用程式，兩版本攻擊類別差異保持。 |
| Crippled and Bleeding duration | 2 | Barbed Trap與Caltrops同為殘廢及流血期限；觸發距離與半程限制不互相移植。 |
| Armor-ignoring damage per condition | 2 | Signet of Deadly Corruption兩版本按目標病症數造成無視護甲傷害；130總上限與PvP雙重攻擊前置保持。 |
| Disease, Poison, and Weakness duration | 1 | Virulence施加三項病症且要求目標原有病症；持續時間同列，不是三次傷害。 |
| Energy gain (when dropped) | 1 | Energetic Was Lee Sa放下骨灰才一次獲得能量；不是地面掉落物獎勵。 |
| Total energy gain (if held) | 1 | Energetic Was Lee Sa表格總量合併完整持有的+2再生與最後放下收益；不是只有再生或只有放下收益。 |
| Net energy gain (en-spell cost) | 1 | Energetic Was Lee Sa表格以完整持有再生加放下收益再減10點施法消耗；保留負值與原始數列。 |
| Party healing | 1 | Healing Burst的額外效果實為治療，作用於施法者小隊且以目標為中心；Notes與正文gain Health措辭差異明列。 |
| Your next 5…8 attacks do an additional +14…20 damage | 2 | I Am the Strongest數量指後續命中次數；Notes未命中或格擋不計，多目標逐命中計次，不改動名稱。 |
| Your non-Mesmer skills are disabled for 4 seconds | 1 | Signet of Humility停用使用者非幻術師技能；敵人精英技能停用期限為另一項。 |

## 驗收與界限

五套同文閉包、來源修訂與字段身份逐一核對。
實際numericIssues對50組提案沒有提示。
511項數字診斷與2,026項未核實英文原字節保持。
原始資料、英文包、基線、成長數列與來源快照保持。
累計146份校對檔與9,865條記錄。
已審不同英文9,311段，未審出現的不同英文33,584段。
兩集合有重疊，不能互補計數。
provenance新增62項adaptation。
一項english-retranslation轉為agent-proofread。
49項text origin移除；只有skills元資料改變。

正式測試型別、語言編譯與構建通過。
完整單worker單元1,317項、36文件通過。
六例繁中紅測均因舊譯與新預期比較失敗。
紅測前後產品與案例身份保持。
Chrome十二個新增雙語專項通過，案例retry均為0。
709為登錄清單數，不是執行或通過數。
其餘697例與Edge未重跑。
完成660份HTTP本文與public、dist原字節比較。
完成264次包字段與220次查詢讀回。
162次正查詢及58次排除符合原有索引。
52個原始完整英文標籤在繁中仍可命中。
三個純英文效果句在繁中排除；只修正引號內n/r/t跳脫。
55個版本完成1440、390、320px三寬度讀回。
594次幾何及594次效果數值讀回符合固定預期。
繁中原文切換與還原均通過。
18張320px原圖直接檢視，只含各組最後版本。
不宣稱55版本全部直接視覺檢視。
零個人資料寫入只涵蓋本輪十二例。
證據根位於內建磁碟，工作區提供連結入口。

主代理採納、身份稽核與直接畫面檢視完成。
獨立複審、人工批准與遊戲內核驗均為false。
獨立程序讀回只證明身份，不等同獨立語義複審。
維持1.4.10；未提交、推送、發布或部署。
證據入口：releases/proofreading-pass-99-query-repair-r1/final-verification.json。

[PROTOCOL]: Update this header on change, then check AGENTS.md
