# 第一百零一輪：比例基數、使用次數與成長表註號

本輪直接讀取59頁固定正文、簡述與Notes。
另讀成長表，以及Spirit Siphon和Ether Prodigy的註號。
採納40組完整英文標籤，共63字段。
63個新owner中，45字段改文，18字段保持現有正確譯文。
其他四套中文包與147份舊校對檔原字節保持。
沒有舊owner遷移或原位重審。
沒有新增暫緩；五類歷史暫緩保持。
原prepare-before因讀取封存檔缺少的historyHashes而失敗。
失敗根23份原件保持，修復根改讀第100輪before.json。
修復只影響證據工具，fixtures與驗收預期保持。
原收集器仍驗證批次100，拒絕了批次101的通過原件。
收集器修復r2只修正驗證與輸出的批次編號。
原12例瀏覽器執行不重跑；156份原件全部保留。
累計66,676字段已審，67,204字段待審。
全文逐句校對未完成。

Primal Rage標為承受傷害比例。
PvE為150…130…125%，PvP為200…160…150%。
這不是增加相同百分比的傷害。
Notes仍泛稱double damage，與新數列的差異明列。
Intensity的比例以原傷害為基數。
Armor of Earth標為移動速度降低。
Plague Signet使用剩餘病症期限的比例。
Life Attunement標為受到治療的增幅。

Imbue Health以當前體力為治療基數。
Infuse Health以失去的體力為治療基數。
Elemental Lord與Mist Form以法術基本能量消耗為基數。
後兩者的百分比不是治療機率。
Mist Form向下取整；PvP高於80%體力時不治療。
Contagion與Masochism以最大體力計算犧牲。
Order of Apostasy是最大體力損失，不能改為犧牲。

Make Your Time的表值是可得怒氣格數上限。
每盟友給2格怒氣，不是2個怒氣點。
Notes指出實際計入所有盟友，且不觸發Leadership回能。
Can’t Touch This表值是接觸技能失敗次數。
PvE正文allies與Notes隊伍成員的差異保持。
PvP只保護自身，不共用PvE範圍。
I Am the Strongest的攻擊次數按命中消耗。
失誤與格擋不扣；鐮刀命中三敵扣三次。
Assassin’s Remedy則按攻擊技能使用次數生效。
它不要求命中，PvE寵物攻擊例外另列。
Go for the Eyes的致命一擊機率是加成。
Notes指出實際按命中且多目標只有一個受加成。

Spirit Siphon的Energy gain1中，1是註號。
標籤譯為獲得能量（註1）。
註1假設靈具有完整30點能量。
成長表的9…16…21保留此假設，不宣稱固定回能。
困難模式敵靈41能量與約23秒回滿另列。
Ether Prodigy的Energy gained是持續期間累積量。
它與Aria of Zeal、Scavenger Strike的條件回能共用通用標籤。
Ether Prodigy註1只附於相鄰每秒回能欄。
該註使用無過載、每30秒重施的假設。
本輪不把此註號錯掛在累積回能欄。

Health四欄保留通用體力，避免全部解讀為最大體力。
Dryder’s Defenses限定元素護甲加成。
Shockwave的相鄰、附近與區域內範圍分開。
三包、兩包與一包成長數列保持。
Contemplation of Purity標為移除數量上限。
每失去一加持，移除一降咒與一病症。
四個Total damage表保留各自的額外傷害條件。
它們不是無條件總傷害。
名稱、相鄰正文、數列與未選機制不新增批准。

| 完整英文標籤 | 新字段 | 繁中標籤 | 語義決策 |
| --- | ---: | --- | --- |
| Health | 4 | 體力 | 四欄分別為最大體力、每能量結束體力損失或治療；共用標籤只稱體力，不將單一機制套用全部。 |
| Nearby | 1 | 附近 | Shockwave的附近成長表合計兩包傷害；範圍標籤保持附近，不改寫數列或碎甲先後。 |
| Spells | 1 | 法術次數 | Signet of Illusions的數值是後續非幻術法術次數，不是法術種類或傷害。 |
| + Armor | 1 | + 元素護甲 | Dryder’s Defenses只增加元素護甲；保留加成方向，不宣稱增加所有傷害類型護甲。 |
| +Damage | 3 | +傷害 | 三個攻擊或寵物攻擊的額外傷害；現有加號與傷害標籤正確，保留原文。 |
| % Damage | 1 | 原傷害比例（%） | Intensity以原傷害的60…70%傷害區域其他敵人；數值是原傷害比例，不是傷害加成。 |
| % Longer | 1 | 延長比例（%） | Vocal Was Sogolon按比例延長戰嚎與聖歌；表值是增加的期限比例，不是延長後剩餘比例。 |
| % longer | 1 | 延長比例（%） | Chilling Winds延長下一個水系降咒的期限；表值是額外延長比例。 |
| % slower | 1 | 移動速度降低（%） | Armor of Earth的50…21…14%是速度降低幅度，不是剩餘速度或攻擊減速。 |
| Adjacent | 1 | 相鄰 | Shockwave的相鄰成長表合計三包傷害；現有範圍詞正確，保持相鄰及原數列。 |
| Damage % | 2 | 承受傷害比例（%） | Primal Rage的PvE150…130…125%、PvP200…160…150%是承受原傷害比例，不是增加同等百分比；Notes泛稱double damage的差異明列。 |
| Failures | 2 | 接觸技能失敗次數 | Can’t Touch This使下幾次接觸技能失敗，表值不是失敗機率；PvE盟友／隊伍成員的來源差異與PvP僅自身範圍分開。 |
| Health % | 2 | 復活體力（%） | Comfort Animal兩版本的此欄為寵物復活體力比例，與另一治療欄分開。 |
| Max foes | 1 | 敵人數上限 | To the Limit以敵人數計算怒氣，此數值是計入的敵人數上限，不是敵人體力。 |
| % Healing | 2 | 治療比例（%） | Imbue Health以自身當前體力為基數；Infuse Health以失去的體力為基數；共用標籤只寫治療比例，不寫治療加成。 |
| + Healing | 2 | + 治療 | Leader’s Comfort與Words of Comfort此欄均為額外治療；現有標籤保持。Leader’s Comfort的140上限指總治療，正文gain與Notes治療差異明列。 |
| Healing % | 3 | 基本能量消耗的治療比例（%） | Elemental Lord與Mist Form以法術基本能量消耗計算治療，非治療機率；Mist Form向下取整，PvP高於80%體力不受治療。 |
| Self heal | 2 | 自身治療 | Ghostmirror Light與Signet of Synergy的自身治療欄；各自觸發條件分開，前者正文gain與Notes實為治療差異保留。 |
| + Chance % | 2 | 致命一擊機率加成（%） | Go for the Eyes增加下一次攻擊的致命一擊機率；PvE與PvP數列分開。Notes按命中、多目標只一個受加成的差異明列。 |
| Adrenaline | 1 | 怒氣格數上限 | Make Your Time每盟友給2格怒氣，表值1…7…8是可獲得的怒氣格數上限，不是怒氣點；Notes實計所有盟友且不觸發Leadership回能。 |
| Percentage | 1 | 治療增幅（%） | Life Attunement增加受到的治療，表值14…43…50%為治療增幅，不是通用百分比或竊取體力加成。 |
| % of Damage | 1 | 傷害比例（%） | Pain Inverter以所受傷害的100…140%反傷；此欄是比例。每包80基礎上限不宣稱為全體總傷害上限。 |
| +Max Health | 1 | +最大體力 | Vital Weapon增加最大體力；現有最大體力與加號正確，保持原文。 |
| Energy lost | 1 | 失去能量 | Depravity於施法成功後造成能量損失；不是遺失物件或能量回復。 |
| In the area | 1 | 區域內 | Shockwave的區域內成長表為一包傷害；使用既有區域內範圍詞，不新增機制批准。 |
| Less energy | 1 | 能量消耗減少 | Anguished Was Lingwah減少祭祀降咒的能量消耗，不是直接回能；死亡掉落與重充異常另列。 |
| Sacrifice % | 2 | 最大體力犧牲比例（%） | Contagion與Masochism的百分比以最大體力為基數，且為犧牲；不改為普通體力損失。 |
| # of attacks | 1 | 攻擊次數（按命中計） | I Am the Strongest表面寫attacks，Notes明定按命中消耗；失誤與格擋不扣，鐮刀命中三敵扣三次。標籤明列差異。 |
| + Attributes | 2 | + 屬性 | Heroic Refrain與Seven Weapons Stance均增加屬性，現有通用標籤保持；前者限主副職具備屬性，後者限武器屬性且上限20。 |
| Duration (%) | 1 | 剩餘病症期限比例（%） | Plague Signet轉移病症時使用剩餘期限的100…180…200%，不是額外延長同等百分比。 |
| Enchantments | 1 | 加持次數 | Signet of Mystic Speed表值為瞬發加持的使用次數；閃現不扣次數，Notes無目標加持亦生效且重施不重置計數。 |
| Energy gain1 | 1 | 獲得能量（註1） | Spirit Siphon的1是註號，不是1點能量。原註1假設靈具有完整30能量；成長表9…16…21為此假設下獲得量。困難敵靈41能量與回滿約23秒另列。 |
| Maximum lost | 1 | 移除數量上限 | Contemplation of Purity每失去一加持移除一降咒與一病症；此欄限制移除數量，不是最大能量或體力損失。 |
| Regeneration | 1 | 體力再生 | Blood Renewal此欄為體力再生格數，不是能量再生；結束正文gain與Notes實為治療且不觸發Scourge Healing的差異保持。 |
| Total damage | 4 | 總傷害 | 四欄皆為基礎與條件額外傷害總量；持物、著火、無另一幻術降咒或武器魔法條件各自適用。現有標籤正確，不改數列。 |
| % Health loss | 1 | 最大體力損失比例（%） | Order of Apostasy每移除一僧侶加持，失去最大體力的一定比例；這是體力損失，不是犧牲。 |
| % less damage | 1 | 承受傷害降低（%） | Aura of Faith降低所承受的傷害；此欄是降低比例，不是剩餘傷害比例或護甲加成。 |
| Affected foes | 2 | 影響敵人數上限 | Unholy Feast兩版本均限制竊取體力的敵人數；不是無上限影響範圍，也不改為治療。 |
| Attack skills | 2 | 攻擊技能次數 | Assassin’s Remedy表值是攻擊技能使用次數，不要求命中；PvE Notes寵物攻擊例外保留，不外推PvP遊戲實測。 |
| Energy gained | 3 | 獲得能量 | Aria of Zeal與Scavenger Strike為條件回能；Ether Prodigy的10…34…50為持續期間累積表值。共用標籤不宣稱三欄皆瞬間回能；Ether Prodigy註1僅附每秒回能欄的無過載30秒循環假設。 |

## 驗收與界限

五套同文閉包、固定修訂及63字段身份逐一核對。
實際numericIssues對40組提案沒有提示。
511項數字診斷與2,026項未核實英文原字節保持。
原始資料、英文包、基線、成長數列與來源快照保持。
累計148份校對檔與9,959條記錄。
已審不同英文9,405段，未審出現的不同英文33,490段。
兩集合有重疊，不能互補計數。
provenance新增62項adaptation。
Signet of Mystic Speed的Enchantments既有項由english-retranslation轉為agent-proofread。
39項text origin移除；只有skills元資料改變。

正式測試型別、語言編譯、構建與1,317項單元通過。
完整單worker單元共36文件，無失敗或待處理。
六例繁中紅測均因舊譯與新預期比較失敗。
紅測前後產品與案例身份保持。
Chrome十二個新增雙語專項通過，案例retry均為0。
733為登錄清單數，不是執行或通過數。
其餘721例與Edge未重跑。
完成708份HTTP本文與public、dist原字節比較。
完成252次包字段、236次查詢、567次幾何與567次數值讀回。
177次正查詢與59次排除符合原有索引。
59版本的首個選定英文標籤在繁中依原始label命中。
每個版本只查詢首個選定字段；63字段全部完成文字、數值與幾何讀回。
本輪沒有修改搜尋實作。
59個版本完成1440、390、320px三寬度讀回。
繁中原文切換與還原通過。
18張320px原圖直接檢視，只含各組最後版本。
不宣稱59版本全部直接視覺檢視。
零個人資料寫入只涵蓋本輪十二例。
證據根位於內建磁碟，工作區提供連結入口。

主代理採納、身份稽核與直接畫面檢視完成。
獨立複審、人工批准及遊戲內核驗均為false。
獨立程序讀回只證明身份，不等同獨立語義複審。
維持1.4.10；未提交、推送、發布或部署。
證據入口：releases/proofreading-pass-101-collector-repair-r2/final-verification.json。

[PROTOCOL]: Update this header on change, then check AGENTS.md
