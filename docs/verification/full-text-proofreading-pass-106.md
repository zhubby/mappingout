# 第一百零六輪：土系傷害與施放前提

16頁固定正文、簡述、Notes及成長表已直接讀完。
本輪採納30組完整英文、34字段。
新增32個owner；32字段改文，其中skills 30與catalog 2。
Sandstorm完整正文的兩個catalog舊owner原位保持。
152份舊校對檔原字節保持，沒有舊owner重審或遷移。
累計66,850字段已審，67,030字段待審。
全文逐句校對未完成。

Earth damage統一採用土系傷害。
Half Range指法術施放距離為一般的一半。
Impale保留須接續雙重攻擊的前提。
Stoning沿用核定名稱石箭，不因外觀另造譯名。
Eruption在固定初始位置逐秒傷害，另施加十秒盲目。
Mystic Sandstorm以施法時的加持決定持續時間加倍。
Sandstorm的攻擊中敵人逐秒追加傷害。
Notes所述非獨立傷害包差異保持，不重算數列。
Churning Earth擊倒速度高於正常的敵人。
Unsteady Ground擊倒正在攻擊的敵人。
Mantra of Earth降低承受的土系傷害並回能。
Glowstone的回能公式與土系傷害成長分開。
原表0級4.5與正文公式差異未另批准。
Crippling Dagger保留現有殘癈字形。

Dancing Daggers完整合併Notes及獨立bug並存。
兩欄保留隨機、護盾與-2符號。
Stone Striker的bug保留強制類型與真正轉換的差異。
順序無關、石之打擊及寒冬名稱均保留。
未選定的待verify anomaly沒有新增owner或批准。
本輪沒有新增暫緩；歷史與第102、104輪暫緩保持。
第105輪Sacrifice與Total兩組六字段保持未選定。
原始數列、分類、單位、scope及metric保持。

| 完整英文 | 新owner／舊owner保持 | 繁中 | 語義決策 |
| --- | ---: | --- | --- |
| Spell. Cause an Eruption at target foe's location. Each second for 5 seconds, foes near this location are struck for 10…34…40 earth damage and are Blinded for 10 seconds. | 1／0 | 咒文魔法。在目標敵人的位置引發火山爆發。接下來5秒，每秒對該位置附近的敵人造成10…34…40點土系傷害，並施加10秒盲目。 | Eruption固定在目標所在位置，持續期間逐秒傷害並施加盲目；不是每次持續5秒，也不跟隨目標移動。 |
| Skill. Must follow a dual attack. Target foe is struck for 25…85…100 earth damage and suffers from a Deep Wound for 5…17…20 seconds. | 1／0 | 技能。須接續雙重攻擊。對目標敵人造成25…85…100點土系傷害，並施加持續5…17…20秒的重傷。 | Impale保留雙重攻擊前提與重傷期限；Notes指出先傷害後重傷，沒有新增擊殺或命中例外。 |
| Stance. For 30…78…90 seconds, whenever you take earth damage, the damage is reduced by 26…45…50% and you gain 2 Energy. | 1／0 | 態勢。持續30…78…90秒。每當你承受土系傷害，該傷害降低26…45…50%，並獲得2點能量。 | Mantra of Earth降低承受的土系傷害並回能；不是降低自己造成的傷害。與已審效果標籤對齊。 |
| Spell. Create a sandstorm at your location that lasts 3 seconds. Each second, foes nearby this location take 10…34…40 earth damage. Attacking foes take an additional 10…18…20 damage. If you are enchanted when you cast this spell, it lasts twice as long. | 1／0 | 咒文魔法。在你的位置製造持續3秒的沙暴。每秒對該位置附近的敵人造成10…34…40點土系傷害，正在攻擊的敵人另受10…18…20點傷害。若施法時你身上有加持，沙暴的持續時間加倍。 | Mystic Sandstorm以施法時的加持決定期限加倍；沙暴固定在初始位置，攻擊中敵人追加傷害，不是對敵人發動攻擊。 |
| Elite Spell. Create a Sandstorm at target foe's location. For 10 seconds, nearby foes are struck for 20…36…40 earth damage each second and attacking foes are struck for an additional 10…26…30 earth damage each second. | 1／2 | 精英咒文魔法。在目標敵人所在位置創造沙塵暴。持續 10 秒，每秒對附近敵人造成 20…36…40 點土系傷害；正在攻擊的敵人每秒另外受到 10…26…30 點土系傷害。 | Sandstorm沿用catalog已審完整正文；兩個舊owner原位保持，只為skills新增owner。基本與攻擊中敵人加傷都逐秒計算；Notes指出加傷不是獨立傷害包。 |
| Spell. Send out a large stone, striking target foe for 45…93…105 earth damage if it hits. If Stoning hits a foe suffering from Weakness, that foe is knocked down. | 1／0 | 咒文魔法。發射一塊大石頭，命中時對目標敵人造成45…93…105點土系傷害。若石箭命中患有虛弱的敵人，將其擊倒。 | Stoning沿用核定名稱石箭；保留投射物命中與虛弱擊倒前提，不因名稱外觀另造譯名。 |
| Spell. Deals 10…34…40 earth damage each second (5 seconds). Hits foes near target's initial location. Causes knock-down to foes moving faster than normal. | 1／0 | 咒文魔法。每秒造成10…34…40點土系傷害（持續5秒），命中目標初始位置附近的敵人。移動速度高於正常速度的敵人受此傷害時會被擊倒。 | Churning Earth擊倒速度高於正常的敵人；不能簡化成任何移動中敵人。範圍固定於目標初始位置。 |
| Half Range Spell. Projectile: deals 15…51…60 earth damage. Inflicts Crippled condition (3…13…15 seconds) if target foe is moving. | 1／0 | 咒文魔法，施放距離為一般的一半。投射物：造成15…51…60點土系傷害。若目標敵人正在移動，施加持續3…13…15秒的殘癈。 | Crippling Dagger的half range修飾法術施放距離，不是武器攻擊距離。保留移動前提及現有殘癈字形。 |
| Half Range Spell. Three projectiles: each deals 5…29…35 earth damage. Counts as a lead attack. | 1／0 | 咒文魔法，施放距離為一般的一半。三枚投射物各造成5…29…35點土系傷害，並視為引導攻擊。 | Dancing Daggers分別計算三枚投射物傷害；沿用已審Lead Attack為引導攻擊，不改成三次攻擊或武器攻擊。 |
| Half Range Spell. Projectile: deals 10…30…35 earth damage. Interrupts a skill. | 1／0 | 咒文魔法，施放距離為一般的一半。投射物：造成10…30…35點土系傷害，並中斷一項技能。 | Disrupting Dagger保留投射物、半施放距離與技能中斷；沒有新增Distracting Shot才有的停用期限。 |
| Spell. Deals 26…85…100 earth damage. Causes knock-down. Also hits foes near this foe. | 1／0 | 咒文魔法。對目標及其附近的敵人造成26…85…100點土系傷害，並將其擊倒。 | Dragon’s Stomp簡述包含目標及附近敵人；與Earthquake是重複技能，但各來源身份分開，不授予未選定正文owner。 |
| Spell. Deals 26…85…100 earth damage. Also hits foes near target. Causes knock-down. | 1／0 | 咒文魔法。對目標及其附近的敵人造成26…85…100點土系傷害，並將其擊倒。 | Earthquake簡述保留附近範圍與擊倒；不把Hero Usage的三敵人施法偏好添加成玩家技能前提。 |
| Spell. Projectile: deals 10…70…85 earth damage and inflicts Weakness condition (5…13…15 seconds). | 1／0 | 咒文魔法。投射物：造成10…70…85點土系傷害，並施加持續5…13…15秒的虛弱。 | Ebon Hawk簡述保留投射物及虛弱病症；Notes指出虛弱先於傷害計算，未把虛弱誤作普通數值削弱。 |
| Spell. Deals 10…34…40 earth damage each second (5 seconds). Hits foes near target's initial location. Inflicts Blindness condition (10 seconds). | 1／0 | 咒文魔法。每秒造成10…34…40點土系傷害（持續5秒），命中目標初始位置附近的敵人，並施加10秒盲目。 | Eruption簡述分開逐秒傷害窗口與盲目期限；固定初始位置，Blind沿用已審盲目術語。 |
| Spell. Projectile: deals 5…41…50 earth damage. You gain 5 Energy plus 1 Energy for every 2 ranks of Energy Storage if target foe is Weakened. | 1／0 | 咒文魔法。投射物：造成5…41…50點土系傷害。若目標敵人患有虛弱，你獲得5點能量，另加1點能量（能量儲存每2級）。 | Glowstone條件回能是固定5點加上每2級能量儲存的1點；與土系魔法傷害成長分開。原成長表4.5與正文公式差異不另批准或重算。 |
| Skill. Deals 25…85…100 earth damage. Inflicts Deep Wound condition (5…17…20 seconds). Must follow a dual attack. | 1／0 | 技能。造成25…85…100點土系傷害，並施加持續5…17…20秒的重傷。須接續雙重攻擊。 | Impale簡述保留雙重攻擊前提、土系傷害與重傷期限；不是匕首攻擊技能。 |
| Stance. (30…78…90 seconds.) Reduces earth damage you take by 26…45…50%. You gain 2 Energy when you take earth damage. | 1／0 | 態勢。（持續30…78…90秒。）你承受的土系傷害降低26…45…50%。每當你承受土系傷害，獲得2點能量。 | Mantra of Earth簡述將減傷方向由自己造成傷害改回承受傷害；保留每次土系受傷回能。 |
| Spell. (3 seconds.) Deals 10…34…40 earth damage each second. Deals an additional 10…18…20 damage to attacking foes. Hits foes nearby your initial location. Lasts twice as long if you are enchanted. | 1／0 | 咒文魔法。（持續3秒。）每秒造成10…34…40點土系傷害，對正在攻擊的敵人另造成10…18…20點傷害。命中你初始位置附近的敵人；若你身上有加持，持續時間加倍。 | Mystic Sandstorm簡述的attacking foes是正在攻擊的敵人，enchanted是身上有加持；施法時判定由完整正文核對。 |
| Elite Spell. Deals 20…36…40 earth damage each second (10 seconds). Hits foes near target foe's initial location. Hits attacking foes for 10…26…30 more earth damage each second. | 2／0 | 精英咒文魔法。每秒造成20…36…40點土系傷害（持續10秒），命中目標敵人初始位置附近的敵人。正在攻擊的敵人每秒另受10…26…30點土系傷害。 | Sandstorm兩包簡述同文閉包一起校對；保留初始位置及逐秒額外傷害，不將攻擊中敵人誤譯成攻擊敵人。 |
| Spell. Projectile: deals 45…93…105 earth damage. Causes knock-down if target foe is Weakened. | 1／0 | 咒文魔法。投射物：造成45…93…105點土系傷害；若目標敵人患有虛弱，將其擊倒。 | Stoning簡述保留投射物與虛弱病症前提；Weakened不是泛指能力被削弱。 |
| Elite Spell. Deals 10…34…40 earth damage each second (5 seconds) and causes knock-down to attacking foes. Hits foes near target's initial location. | 2／0 | 精英咒文魔法。每秒造成10…34…40點土系傷害（持續5秒），並擊倒正在攻擊的敵人。命中目標初始位置附近的敵人。 | Unsteady Ground兩包簡述同文閉包一起校對；擊倒要求正在攻擊，與Churning Earth的高於正常速度條件分開。 |
| Spell. Cause an Eruption at target foe's location. Each second for 5 seconds, foes near this location are struck for [[MO:growth:0:var1]] earth damage and are Blinded for 10 seconds. | 1／0 | 咒文魔法。在目標敵人的位置引發火山爆發。接下來5秒，每秒對該位置附近的敵人造成[[MO:growth:0:var1]]點土系傷害，並施加10秒盲目。 | Eruption動態模板逐項保留原MO槽位；五秒傷害窗口與十秒盲目期限分開，投影與靜態正文對齊。 |
| Skill. Must follow a dual attack. Target foe is struck for [[MO:growth:0:var1]] earth damage and suffers from a Deep Wound for [[MO:growth:0:var2]] seconds. | 1／0 | 技能。須接續雙重攻擊。對目標敵人造成[[MO:growth:0:var1]]點土系傷害，並施加持續[[MO:growth:0:var2]]秒的重傷。 | Impale模板的傷害與重傷期限分別保留原MO槽位；保留雙重攻擊前提。 |
| Stance. For [[MO:growth:0:var1]] seconds, whenever you take earth damage, the damage is reduced by [[MO:growth:0:var2]] and you gain 2 Energy. | 1／0 | 態勢。持續[[MO:growth:0:var1]]秒。每當你承受土系傷害，該傷害降低[[MO:growth:0:var2]]，並獲得2點能量。 | Mantra of Earth模板保留期限與含百分比投影的原槽位；不額外添加第二個百分號。 |
| Spell. Create a sandstorm at your location that lasts 3 seconds. Each second, foes nearby this location take [[MO:growth:0:var1]] earth damage. Attacking foes take an additional [[MO:growth:0:var2]] damage. If you are enchanted when you cast this spell, it lasts twice as long. | 1／0 | 咒文魔法。在你的位置製造持續3秒的沙暴。每秒對該位置附近的敵人造成[[MO:growth:0:var1]]點土系傷害，正在攻擊的敵人另受[[MO:growth:0:var2]]點傷害。若施法時你身上有加持，沙暴的持續時間加倍。 | Mystic Sandstorm模板分開基本與條件傷害槽位，保留施法時加持與固定初始位置。 |
| Elite Spell. Create a Sandstorm at target foe's location. For 10 seconds, nearby foes are struck for [[MO:growth:0:var1]] earth damage each second and attacking foes are struck for an additional [[MO:growth:0:var2]] earth damage each second. | 1／0 | 精英咒文魔法。在目標敵人所在位置創造沙塵暴。持續10秒，每秒對附近敵人造成[[MO:growth:0:var1]]點土系傷害；正在攻擊的敵人每秒另受[[MO:growth:0:var2]]點土系傷害。 | Sandstorm模板逐秒基本與額外傷害各保留原槽位；兩個catalog舊owner不遷移或重審。 |
| Spell. Send out a large stone, striking target foe for [[MO:growth:0:var1]] earth damage if it hits. If Stoning hits a foe suffering from Weakness, that foe is knocked down. | 1／0 | 咒文魔法。發射一塊大石頭，命中時對目標敵人造成[[MO:growth:0:var1]]點土系傷害。若石箭命中患有虛弱的敵人，將其擊倒。 | Stoning模板保留原傷害槽位、命中與虛弱擊倒前提；名稱沿用核定石箭。 |
| *When the skill activates it will make a bell sound once per projectile.<br>The daggers will randomly trigger -2 physical damage mods on shields even though they cause earth damage. | 1／0 | *技能啟用時，每枚投射物各發出一次鈴聲。<br>這些匕首雖造成土系傷害，仍會隨機觸發護盾上的「-2物理傷害」詞綴。 | Dancing Daggers合併Notes字段完整翻譯兩段；鈴聲按啟用時每枚投射物計算，保留隨機觸發及-2符號，不將bug改寫成正常傷害類型。 |
| bug: The daggers will randomly trigger -2 physical damage mods on shields even though they cause earth damage. | 1／0 | 錯誤：這些匕首雖造成土系傷害，仍會隨機觸發護盾上的「-2物理傷害」詞綴。 | Dancing Daggers獨立bug字段保留錯誤標記、隨機觸發、護盾與-2符號；與合併Notes同文並存，不刪除來源字段。 |
| bug: This skill does not convert damage but instead forces the damage type of all dealt damage to be earth damage. For example when applying Winter on top of stone striker, physical damage is not converted into earth damage, since winter has no effect on it - it still considers the damage to be of physical type. This is irrespective of which damage converting skill is used first. | 1／0 | 錯誤：此技能不會真正轉換傷害，而是強制將所有造成傷害的類型設為土系。例如，在石之打擊之上施加寒冬時，物理傷害不會轉換成土系傷害，因為寒冬對它不起作用，仍將該傷害視為物理類型。不論先使用哪一個傷害轉換技能，結果都相同。 | Stone Striker完整bug保留來源所述強制類型與物理判定差異及施放順序無關；沿用石之打擊與寒冬名稱，不批准未選定且待verify的anomaly，也不宣稱遊戲內核驗。 |

## 驗收與界限

五套同文閉包、固定修訂及34字段身份逐一核對。
實際numericIssues核對30組提案，沒有數量或順序提示。
MO佔位符順序逐項保持。
Unsteady Ground兩包簡述解除兩項數字順序提示。
其餘509項診斷與2,026項未核實英文保持。
原preflight因要求511項全保持而失敗，原收據保留。
驗證器修訂只允許這兩項解除，產品與案例保持。
原始資料、英文包、基線、數列與來源快照保持。
累計153份校對檔與10,100條記錄。
已審不同英文9,545段，未審出現的不同英文33,349段。
兩集合有重疊，不能互補計數。
provenance新增30項adaptation，轉換2項english-retranslation。
28項text origin移除；只有skills及catalog元資料改變。

正式型別、語言編譯、構建與1,317項單元通過。
單元共36文件，無失敗或待處理。
四例紅測均因舊譯與新預期比較失敗。
Chrome八個新增雙語專項通過，retry均為0。
789為登錄清單數；其餘781例與Edge未重跑。
完成192份HTTP本文與public、dist原字節比較。
完成136次包字段、108次查詢。
其中正查詢72次，舊譯排除36次。
完成57次正文或Notes、171次幾何讀回。
完成297次效果數值與19次繁中還原。
三個寬度為1440、390與320px。
16版本正文展示包含既有上下文，不增加未選定正文owner。
34字段皆由HTTP讀回；簡述另有雙語查詢與舊譯排除。
24張原圖逐張直接檢視，只含四組最後版本的正文及選定Notes。
Stone Striker長bug另有首尾原圖。
不宣稱16版本全部直接視覺檢視。
零個人資料寫入只涵蓋本輪八例。

主代理採納、身份稽核與直接畫面檢視完成。
獨立複審、人工批准及遊戲內核驗均為false。
獨立程序讀回只證明身份，不等同獨立語義複審。
維持1.4.10；未提交、推送、發布或部署。
證據入口：releases/proofreading-pass-106/final-verification.json。

[PROTOCOL]: Update this header on change, then check AGENTS.md
