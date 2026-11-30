# 第187輪：47技能名稱與同名祝福暫緩

本輪批准47個技能名稱、235個新字段綁定。
原48候選已讀；Dark Aura整組5字段暫緩。
每個同文字段分別核對固定來源及角色。
沒有舊owner遷移；顯示文字保持。
版本維持1.4.10。

## 核心實作

| 英文名稱 | 繁體名稱 | 新字段 |
|---|---|---:|
| Assault Enchantments | 加持衝擊 | 5 |
| Attuned Was Songkai | 緩和者松凱 | 5 |
| Avatar of Balthazar | 巴薩澤化身 | 5 |
| Avatar of Grenth | 古蘭斯化身 | 5 |
| Avatar of Lyssa | 麗莎化身 | 5 |
| Avatar of Melandru | 梅蘭朵化身 | 5 |
| Ballad of Restoration | 復原歌謠 | 5 |
| Balthazar's Rage | 巴薩澤盛怒 | 5 |
| Banishing Strike | 驅逐攻擊 | 5 |
| Bed of Coals | 燒炭地床 | 5 |
| Blinding Surge | 盲目震盪 | 5 |
| Boon Signet | 恩賜紋章 | 5 |
| Burning Arrow | 燃燒箭 | 5 |
| Burning Speed | 速度燃燒 | 5 |
| Called Shot | 必中之箭 | 5 |
| Caltrops | 鐵蒺藜 | 5 |
| Caretaker's Charge | 照看者充能 | 5 |
| Channeled Strike | 導引衝擊 | 5 |
| Charging Strike | 急速攻擊 | 5 |
| Choking Gas | 窒息毒氣 | 5 |
| Clamor of Souls | 喧鬧之靈 | 5 |
| Consume Corpse | 屍體吸收 | 5 |
| Consume Soul | 靈魂毀滅 | 5 |
| Convert Hexes | 降咒轉換 | 5 |
| Critical Defenses | 致命防禦 | 5 |
| Critical Strike | 致命狙殺 | 5 |
| Dark Prison | 影牢 | 5 |
| Deathly Chill | 致命嚴寒 | 5 |
| Decapitate | 破壞砍擊 | 5 |
| Defender's Zeal | 防禦者狂熱 | 5 |
| Defensive Anthem | 防禦聖歌 | 5 |
| Depravity | 邪惡 | 5 |
| Destruction | 毀滅 | 5 |
| Destructive Was Glaive | 毀滅者葛雷薇 | 5 |
| Dissonance | 失調 | 5 |
| Divert Hexes | 降咒轉向 | 5 |
| Divine Healing | 神聖治癒 | 5 |
| Double Dragon | 雙龍 | 5 |
| Dwayna's Sorrow | 薇娜的憂傷 | 5 |
| Earthbind | 地縛 | 5 |
| Ebon Hawk | 烏木之鷹 | 5 |
| Empathic Removal | 情感移除 | 5 |
| Energy Boon | 能量恩賜 | 5 |
| Energy Tap | 能量抽取 | 5 |
| Enfeeble | 衰弱 | 5 |
| Envenom Enchantments | 加持毒害 | 5 |
| Essence Bond | 本質連結 | 5 |

96個NPC技能列名稱與44個catalog技能標題分開。
47個skills記錄名稱與47個版本名稱各自綁定。
Energy Tap在Lo Sha’s Gift只取Early benefits。
固定前提為幻術師主職，接受任務時授技。
四個Avatar名稱各5字段，全部都是技能角色。
它們沒有NPC名稱欄位，不與Avatar of Dwayna暫緩閉包混用。
Avatar of Balthazar與Champion、summon分開。
Avatar of Grenth與snow fighting skill分開。
Avatar of Lyssa與Lyssa’s Muse分開。
Avatar of Melandru與Melandru’s Watcher分開。
Argo的Bed of Coals分Ally與Foe兩列。
Ally指Gyala Hatchery，Foe指Boreas Seabed。
Henchman與Norn Fighting Tournament沒有此技能。
Daeman的Choking Gas只取Boreas Seabed Foe。
Henchman清單沒有此技能。
Jade Brotherhood Ritualist的Channeled Strike只取一般Skills。
During Winds of Change清單沒有此技能。
Blade Ancient Syu-Shai需隊伍成員持有Proof of Triumph才出現。
三個record各自綁定，不推成三隻同時存在。
Star Ancient Koosun探索區與合作任務分開。
Lian於Deactivating P.O.X.及Trial of Zinn是盟友。
Wajjun Bazaar在Closer to the Stars與The Gangs of Kaineng期間不出現。
Am Fah Leader只於Capturing the Orrian Tome出現。
Raptorhawk與Grun各三個record不作同時出現數量推論。

## 品質自查與來源界限

原48候選的英文身份前25行與中文來源全文已讀。
可採納47份中文來源：22個技能頁與25個一行模板。
235字段逐欄核對key、現譯與固定引用身份。
126份可採納引用快照核對名稱小節及前後一行。
另讀友敵、Henchman、合作任務、持有物及主職前提。
另讀Lo Sha’s Gift的Early benefits與一般及Winds of Change清單。
共用模板無同名處只記引用依賴。
沒有宣稱126頁英文全文、技能機制或完整任務流程已審。
Blinding Surge中文頁17582修訂27761的英名寫作Blinding_Surge。
只容許該固定頁第4行的底線與空白對應，保留原文。
Assault Enchantments固定無attribute、Skill。
中文舊致命攻擊屬性與降咒類型不替代英文身份。
Called Shot、Empathic Removal及Essence Bond固定無attribute。
Banishing Strike固定Melee Attack，不是Scythe Attack。
Critical Strike固定Dual Attack，需接Off-Hand Attack。
Ballad of Restoration的Health gain與治療分開。
Consume Soul中文舊60偷取上限不替代英文70。
Destruction與Spirit of Destruction分開。
Dissonance與召喚靈、Dissonance (attack)分開。
Earthbind與Spirit of Earthbind分開。
Double Dragon中文舊Spell與火屬性增加不替代英文Enchantment Spell。
Energy Boon中文舊最大能量與結束治療不替代英文最大體力及初始回能。
Convert Hexes正文每項降咒護甲與bug只給10護甲分開另審。
Avatar of Melandru的NPC Notes舊病症無效措辭不替代技能正文。
中文舊數值、類型、別名與缺漏機制均不授予現行機制批准。
原scout的semanticReadingComplete=false保持。
Dark Aura技能頁14343修訂2733679的Otheruses區分任務祝福。
Deactivating R.O.X.頁160134修訂2699232第39行明確連向專用祝福。
該表格的Dark Aura不是死靈技能。
中文一行模板只證技能，缺祝福直接中文及英文專頁證據。
整組5字段保持待審，沒有拆分同文閉包。
Avatar of Dwayna整組7字段與第68、79、81、85、88、102及104輪歷史暫緩保持。

## 驗證

採納前generator曾因舊輪次前綴被門禁攔下，沒有寫入校對資料。
失敗程式、工具結果與前輪文件副本保留；v2精確修正前綴。
語言編譯、覆蓋、型別、1,321項單元及正式構建通過。
全庫稽核通過：233份proof、11,326條記錄，沒有owner遷移。
src、scripts、tests、e2e、public及dist全樹原字節保持。
沒有新增瀏覽器執行；第157輪40例Chrome只作相同產物的既有證據。
不宣稱這40例逐項覆蓋本輪47個名稱。
507項數字診斷與accuracy-audit原字節保持。
2,026項未核實英文保持；provenance仍為pending。
textOrigins為31,146；adaptations為77,265。
根外程序只驗完整性，不授予獨立語義複審。

## 改進方向與累計進度

累計已審75,880字段，仍有58,000字段待審。
已審不同英文10,712段；仍有未審出現的不同英文32,123段。
全文逐文本校對未完成；繼續名稱身份與完整正文逐項比較。
Avatar of Dwayna及Dark Aura閉包待補不同實體的固定身份及直接中文名稱證據。
fullGoalComplete、independentPeerReview、humanApprovalGranted及inGameVerified均為false。
未提交、推送、發布、部署或升版。

[PROTOCOL]: Update this header on change, then check AGENTS.md
