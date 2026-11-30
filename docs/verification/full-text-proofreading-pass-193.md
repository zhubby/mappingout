# 第193輪：48技能名稱與友敵、任務授技及環境對照界限

本輪批准48個技能名稱、144個新字段綁定。
每個同文字段分別核對固定來源及角色。
沒有舊owner遷移；顯示文字保持。
版本維持1.4.10。

## 核心實作

| 英文名稱 | 繁體名稱 | 新字段 |
|---|---|---:|
| Defile Enchantments | 敗壞加持 | 3 |
| Deflect Arrows | 弓箭閃避態勢 | 3 |
| Demonic Flesh | 惡魔肉體 | 3 |
| Displacement | 偏移 | 3 |
| Dodge | 閃避 | 3 |
| Drain Delusions | 枯竭幻象 | 3 |
| Draw Spirit | 靈之牽引 | 3 |
| Dwayna's Touch | 薇娜之觸 | 3 |
| Enduring Toxin | 持續毒素 | 3 |
| Entangling Asp | 蛇纏毒殺 | 3 |
| Epidemic | 病症擴散 | 3 |
| Eruption | 火山爆發 | 3 |
| Ether Phantom | 幽靈氣息 | 3 |
| Exhausting Assault | 衰竭突襲 | 3 |
| Expose Defenses | 弱點揭露 | 3 |
| Expunge Enchantments | 抹除加持 | 3 |
| Feedback | 反饋 | 3 |
| Feigned Neutrality | 陰影庇護 | 3 |
| Feral Lunge | 野性衝刺 | 3 |
| Fetid Ground | 惡臭地表 | 3 |
| Flame Djinn's Haste | 火靈之速 | 3 |
| Fleeting Stability | 短促穩定 | 3 |
| Flesh of My Flesh | 生體犧牲 | 3 |
| Focused Shot | 專注射擊 | 3 |
| Generous Was Tsungrai | 慷慨者桑雷 | 3 |
| Ghostly Haste | 幽魂之速 | 3 |
| Glyph of Elemental Power | 元素力量符號 | 3 |
| Grasping Earth | 地之束縛 | 3 |
| Guided Weapon | 引導武裝 | 3 |
| Hex Eater Signet | 噬咒紋章 | 3 |
| Hexbreaker Aria | 破咒詠唱 | 3 |
| Holy Haste | 神聖速度 | 3 |
| Illusion of Pain | 苦痛幻覺 | 3 |
| Incendiary Bonds | 燃燒連結 | 3 |
| Intimidating Aura | 威嚇靈氣 | 3 |
| Iron Mist | 鐵之迷霧 | 3 |
| Karei's Healing Circle | 嘉黎光環 | 3 |
| Keen Arrow | 鋒銳之箭 | 3 |
| Lamentation | 哀傷靈魂 | 3 |
| Leader's Zeal | 領導者的熱誠 | 3 |
| Lifebane Strike | 滅絕衝擊 | 3 |
| Lift Enchantment | 加持拔除 | 3 |
| Lightning Javelin | 閃電標槍 | 3 |
| Live Vicariously | 生命代理 | 3 |
| Lyric of Zeal | 熱情吟唱 | 3 |
| Magnetic Aura | 磁能靈氣 | 3 |
| Malicious Strike | 惡意狙殺 | 3 |
| Mantra of Concentration | 專注頌歌 | 3 |

40個NPC技能列與96個skills記錄或版本名稱各自綁定。
Seaguard Hala的Hex Eater Signet只取Foe第59行。
該列對應Boreas Seabed敵方，不採現行Henchman清單。
歷史移除記錄不替代目前敵方技能列。
Root Behemoth的Deflect Arrows只取一般Skills第26行。
鄰行Earth Shaker的Hard mode only不移到此名稱。
Wavecrest Stonebreak的Glyph of Elemental Power只批准名稱。
Water Magic 16仍附verify，不批准其階級或加成前後狀態。
Expose Defenses在The Deep只取Environmental Effects表的Related skill。
第300行與Aspect of Exposure對照，不當成授技或相同效果身份。
Dodge在The Charr Staging Area取遊俠完成Reward。
Feral Lunge在The Charr Patrol取遊俠完成Reward。
Eruption在Shalev’s Task取元素使完成Reward。
Live Vicariously在In Memory of Paulus取僧侶完成Reward。
Magnetic Aura在The Geomancer’s Test取元素使完成Reward。
Generous Was Tsungrai在Shackled Spirits取接受時Early benefits。
該任務保留Ritualist主職、primary=y與secondary=n。
Lightning Javelin在The Supremacy of Air取接受時Early benefits。
該任務保留pre-Searing元素使與test=n，不當成完成Reward。

## 品質自查與來源界限

48頁英文技能身份前25行與48份中文來源全文已讀。
中文來源為13個技能頁、34個一行模板及一個完整技能列表模板。
Draw Spirit的固定中文來源為完整列表模板。
144字段逐欄核對key、現譯與固定引用身份。
96份引用快照核對名稱小節及前後一行。
另讀七任務前提、五Reward、兩Early benefits及環境表表頭。
另讀Hala友敵、Root Behemoth模式鄰行及Wavecrest屬性verify。
共用模板無同名處只記引用依賴。
沒有宣稱96頁全文、技能機制或完整任務流程已審。
Dodge技能與Line of sight機制分開。
Feedback技能與Feedback命名空間分開。
Displacement技能與Spirit of Displacement分開。
Generous Was Tsungrai技能與Shackled Spirit敵人分開。
Draw Spirit、Epidemic、Glyph of Elemental Power與Lift Enchantment固定無attribute。
Hexbreaker Aria固定無attribute、Chant及怒氣8。
Exhausting Assault固定Dual Attack，前置卻為lead attack。
Entangling Asp固定Spell，連擊前置不改其技能類型。
Iron Mist固定Earth Magic，不因其加速Air Magic法術改屬性。
Holy Haste固定Divine Favor，不因其加速Healing Prayers法術改屬性。
Leader’s Zeal固定Motivation，不由名稱推成Leadership。
Karei’s Healing Circle治療全部鄰接creatures，不縮限盟友。
Demonic Flesh不傷害觸發技能的目標，即使目標鄰接自己。
Flesh of My Flesh按現有體力減半後復活隊員，不按最大體力。
Live Vicariously的獲體力受益者為施法者。
Drain Delusions中文舊回充10及兩倍回能不批准。
Epidemic中文舊能量10、回充15及附近範圍不批准。
Glyph of Elemental Power中文正文15秒與英文註解25秒矛盾另審。
Hex Eater Signet中文舊施展2、回充45及回能上限7不批准。
Illusion of Pain中文舊十秒及按衰減每點20治療不批准。
Lightning Javelin中文舊無屬性、技能及能量10不批准。
Mantra of Concentration中文舊長時效及下個技能全程防中斷不批准。
In Memory of Paulus的錯用目標仍保留sic，不擴張名稱審讀至該句。
其他中文舊數值、完整正文與機制仍另審。
原scout的semanticReadingComplete=false保持。
Avatar of Dwayna整組7字段與Dark Aura整組5字段繼續排除。
第68、79、81、85、88、102及104輪歷史暫緩保持。

## 驗證

採納前身份及任務dry-run通過；全部計數由現行欄位實算。
語言編譯、覆蓋、型別、1,321項單元及正式構建通過。
全庫稽核通過：239份proof、11,614條記錄，沒有owner遷移。
src、scripts、tests、e2e、public及dist全樹原字節保持。
沒有新增瀏覽器執行；第157輪40例Chrome只作相同產物的既有證據。
不宣稱這40例逐項覆蓋本輪48個名稱。
507項數字診斷與accuracy-audit原字節保持。
2,026項未核實英文保持；provenance仍為pending。
textOrigins為30,858；adaptations為78,463。
根外程序只驗完整性，不授予獨立語義複審。

## 改進方向與累計進度

累計已審77,078字段，仍有56,802字段待審。
已審不同英文11,000段；仍有未審出現的不同英文31,835段。
全文逐文本校對未完成；繼續名稱身份與完整正文逐項比較。
Avatar of Dwayna及Dark Aura閉包待補不同實體的固定身份及直接中文名稱證據。
fullGoalComplete、independentPeerReview、humanApprovalGranted及inGameVerified均為false。
未提交、推送、發布、部署或升版。

[PROTOCOL]: Update this header on change, then check AGENTS.md
