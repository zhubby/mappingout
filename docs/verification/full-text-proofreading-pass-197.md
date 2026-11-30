# 第197輪：48技能名稱與技能類型、作用主體與中文舊機制界限

本輪批准48個技能名稱、96個新字段綁定。
每個同文字段分別核對固定來源及角色。
沒有舊owner遷移；顯示文字保持。
版本維持1.4.10。

## 核心實作

| 英文名稱 | 繁體名稱 | 新字段 |
|---|---|---:|
| Gaze from Beyond | 天外凝視 | 2 |
| Glowing Signet | 灼熱紋章 | 2 |
| Glyph of Essence | 本質符號 | 2 |
| Glyph of Sacrifice | 犧牲符號 | 2 |
| Godspeed | 天使賜福 | 2 |
| Griffon's Sweep | 獅鷲獸掃蕩 | 2 |
| Guiding Hands | 神引之手 | 2 |
| Heal Other | 治癒他人 | 2 |
| Healing Ring | 治療光環 | 2 |
| Heket's Rampage | 哈克衝擊 | 2 |
| Holy Veil | 神聖遮罩 | 2 |
| Hypochondria | 免疫破壞 | 2 |
| Imbue Health | 灌注體力 | 2 |
| Infuse Condition | 狀態移轉 | 2 |
| Inspired Enchantment | 靈感加持 | 2 |
| Inspired Hex | 降咒吸收 | 2 |
| Jamei's Gaze | 佳美的凝視 | 2 |
| Judge's Intervention | 審判干涉 | 2 |
| Kirin's Wrath | 麒麟之怒 | 2 |
| Lively Was Naomei | 復活者娜歐梅 | 2 |
| Lyric of Purification | 潔淨吟唱 | 2 |
| Lyssa's Balance | 麗莎的平衡 | 2 |
| Lyssa's Haste | 麗莎之迅速 | 2 |
| Mantra of Earth | 大地頌歌 | 2 |
| Mantra of Frost | 冰霜頌歌 | 2 |
| Mantra of Lightning | 閃電頌歌 | 2 |
| Mantra of Resolve | 意志頌歌 | 2 |
| Mantra of Signets | 紋章頌歌 | 2 |
| Mark of Subversion | 破壞印記 | 2 |
| Meditation | 冥想 | 2 |
| Mending Touch | 癒合之觸 | 2 |
| Mirage Cloak | 魔幻掩蔽 | 2 |
| Mirrored Stance | 鏡射態勢 | 2 |
| Muddy Terrain | 泥沼 | 2 |
| Mystic Sandstorm | 祕法沙風暴 | 2 |
| Natural Healing | 自然治癒 | 2 |
| Nature's Renewal | 自然再生 | 2 |
| Otyugh's Cry | 食腐獸的吶喊 | 2 |
| Persistence of Memory | 堅定記憶 | 2 |
| Pestilence | 瘟疫 | 2 |
| Pious Haste | 神性迅速 | 2 |
| Pious Restoration | 神性復原 | 2 |
| Predator's Pounce | 獵食者突襲 | 2 |
| Predatory Season | 獵食季節 | 2 |
| Price of Pride | 驕傲的代價 | 2 |
| Protective Bond | 保護連結 | 2 |
| Protector's Strike | 保護者之擊 | 2 |
| Recall | 回歸 | 2 |

96個字段均為skills記錄及核心版本名稱，各自綁定固定技能頁。
沒有NPC技能列、任務字段或同名實體字段。
兩Glyph固定無attribute，各自對應固定英文與中文名稱。
Glyph of Essence中文相關技能小節的redirect片段不當成整頁重新導向。
該片段不合併Glyph of Sacrifice，也不新增別名。
Heal Other與Jamei’s Gaze兩個duplicate各自綁定固定頁。
Mirrored Stance固定Hex Spell，不因英文Stance或中文態勢改類型。
Mystic Sandstorm固定Spell及怒氣5。
五個Mantra固定Stance，不因中文頌歌改成Chant。
四項Nature Ritual與各自召喚靈分開。
具有PvP分支的名稱只綁定本輪核心版本。

## 品質自查與來源界限

48頁英文技能身份前25行與48份中文來源全文已讀。
中文來源為17個技能頁及31個一行模板。
96字段逐欄核對key、現譯與固定引用身份。
48份引用快照核對名稱小節及前後一行。
沒有宣稱48頁全文或技能完整機制已審。
Griffon’s Sweep被格擋才令目標倒地；中文舊迴避措辭不批准。
Guiding Hands起始移除盲目，後續指定次數攻擊不能格擋。
Healing Ring治療鄰接敵人與盟友，不治療自己；Divine Favor例外另審。
Heket’s Rampage使用攻擊技能才結束。
Holy Veil、Hypochondria、Lyssa’s Balance及Recall固定無attribute。
Hypochondria中文舊施展1與回充10不批准。
Imbue Health按自己的當前體力治療另一盟友，上限300。
Infuse Condition把自己新受病症轉給最近自己的僕從。
Inspired Enchantment移除敵人加持；Inspired Hex移除盟友降咒。
兩者的中文舊能量成長及前者正文加持吸收舊字不批准。
Judge’s Intervention否定下次致命傷害，只傷一個附近敵人。
Kirin’s Wrath固定施法初始位置，沒有跟隨移動。
Lively Was Naomei放下骨灰才復活範圍隊員，零能量保持。
Lyric of Purification是下一次紋章觸發，不是每次紋章。
Lyssa’s Balance在自己與敵人加持數相等時仍有效。
中文只寫少於的條件不批准。
Lyssa’s Haste開始及結束均中斷，Wind Prayers4或以下才50%失敗。
其Dervish加持回充快33%，不改成時間減少33%。
Earth、Frost及Lightning三Mantra各自只減指定元素傷害並回2能量。
中文舊回1能量不批准。
Mantra of Resolve的Power Block例外及一次保護另審。
其中文舊能量7至2不批准。
Mantra of Signets中文成長表時效上限25不批准。
Meditation不觸發自身結束；Mirage Cloak的全部移除anomaly另審。
Mystic Sandstorm以初始位置作用；施放時有加持才雙倍時效。
Nature’s Renewal使維持加持能量雙倍，不改成法術消耗雙倍。
Otyugh’s Cry只增自己寵物護甲及無法格擋。
中文舊全部動物敵意、30秒、20甲及失敗前提不批准。
Persistence of Memory使被中斷法術立即回充，不是防止中斷。
Pious Haste的50%取代25%；Mysticism0的bug另審。
Pious Restoration成功失去Dervish加持才除降咒。
Predator’s Pounce由寵物命中，體力受益者也是寵物。
Predatory Season正文your attacks與簡述creatures主體差異另審。
其中文舊施展5及精靈字樣不批准。
Price of Pride中文舊時效成長與能量1至7不批准。
Protective Bond按目標最大體力5%限制單次傷害，付能量者是施法者。
其Notes多人分攤及最低屬性規則另審。
Recall加持維持在自己，結束才傳至施放時選定的另一盟友。
目標死亡時不傳送且不停用技能的例外另審。
其他中文舊數值、完整正文與機制仍另審。
原scout的semanticReadingComplete=false保持。
Avatar of Dwayna整組7字段與Dark Aura整組5字段繼續排除。
第68、79、81、85、88、102及104輪歷史暫緩保持。

## 驗證

採納前48身份及96字段dry-run通過；全部計數由現行欄位實算。
語言編譯、覆蓋、型別、1,321項單元及正式構建通過。
全庫稽核通過：243份proof、11,806條記錄，沒有owner遷移。
src、scripts、tests、e2e、public及dist全樹原字節保持。
沒有新增瀏覽器執行；第157輪40例Chrome只作相同產物的既有證據。
不宣稱這40例逐項覆蓋本輪48個名稱。
507項數字診斷與accuracy-audit原字節保持。
2,026項未核實英文保持；provenance仍為pending。
textOrigins為30,666；adaptations為78,915。
根外程序只驗完整性，不授予獨立語義複審。

## 改進方向與累計進度

累計已審77,530字段，仍有56,350字段待審。
已審不同英文11,192段；仍有未審出現的不同英文31,643段。
全文逐文本校對未完成；繼續名稱身份與完整正文逐項比較。
Avatar of Dwayna及Dark Aura閉包待補不同實體的固定身份及直接中文名稱證據。
fullGoalComplete、independentPeerReview、humanApprovalGranted及inGameVerified均為false。
未提交、推送、發布、部署或升版。

[PROTOCOL]: Update this header on change, then check AGENTS.md
