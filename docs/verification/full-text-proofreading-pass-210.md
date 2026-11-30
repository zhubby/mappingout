# 第210輪：48個名稱身份與171新綁定

本輪核對48個名稱，新增171個欄位owner。
catalog71、quests27、skills73分別綁定。
全部現譯保持，沒有舊owner遷移。
版本維持1.4.10。

## 核心實作

| 英文名稱 | 繁體名稱 | 新字段 |
|---|---|---:|
| Mursaat Hammer | 馬賽特鎚 | 4 |
| Ogre-Slaying Knife | 殺害食人魔之刀 | 4 |
| Renegade Necromancer | 背叛的死靈法師 | 4 |
| Securing the Vale | 巡查旅人谷 | 4 |
| Splintertrunk | 碎裂之枝 | 4 |
| Straight to the Top | 分裂翡翠兄弟會 | 4 |
| Tanglewood Copse | 譚格塢樹林 | 4 |
| The Deep | 深處 | 4 |
| The Necromancer's Novice | 死靈法師的新成員 | 4 |
| The Necromancer's Path | 死靈法師之路 | 4 |
| The Warrior's Path | 戰士之路 | 4 |
| The Wayward Monk | 任性的僧侶 | 4 |
| Tree of Life | 生命之樹 | 4 |
| Tree of Regrowth | 成長之樹 | 4 |
| Tree of Vitality | 活力之樹 | 4 |
| Victo's Battle Axe | 維多的戰斧 | 4 |
| Victo's Blade | 維多的劍刃 | 4 |
| Victo's Bulwark | 維多的堡壘盾 | 4 |
| Victo's Maul | 維多的槌子 | 4 |
| Warrior Test | 戰士的考驗 | 4 |
| Warrior's Challenge | 戰士的挑戰 | 4 |
| Wenslauss' Chalice | 瓦茲拉斯聖杯 | 4 |
| Wenslauss' Faith | 瓦茲拉夫的信仰 | 4 |
| Woe Spreader | 災難散佈者 | 4 |
| Yahnur Market | 雅諾爾市集 | 4 |
| Zalo Soulhaunch | 鬼腳紮洛 | 4 |
| Zos Shivros Channel | 佐席洛斯水道 | 4 |
| A Flickering Flame | 若隱若現的火焰 | 3 |
| A Hunter's Pride | 獵人的榮譽 | 3 |
| A Monk's Mission | 僧侶任務 | 3 |
| Amatz Basin | 亞馬茲盆地 | 3 |
| Army Life | 戰場的命運 | 3 |
| Ascalon Academy | 阿斯卡隆學院 | 3 |
| Bakkir the Forsaken | 被遺忘的貝克 | 3 |
| Be Very, Very Quiet... | 要非常..非常安靜 | 3 |
| Bear Club for Women | 擊敗母熊(公熊) | 3 |
| Bristlefire | 火焰刺棘 | 3 |
| Brol Migo Hinga | 比羅米哥辛加 | 3 |
| Brrne's Recurve Bow | 博內的反曲弓 | 3 |
| Chung's Focus | 村的集中器 | 3 |
| Cobalt Talon | 深藍之爪 | 3 |
| Cuthbert the Chaste | 嚴謹的卡司柏特 | 3 |
| Damis the Malignant | 邪惡的達米斯 | 3 |
| Dark Gateway | 黑暗的道路 | 3 |
| Darwym the Spiteful | 惡毒的達溫 | 3 |
| Death in the Ruins | 廢墟的死者 | 3 |
| Deeprunner's Map | 藏寶圖 | 3 |
| Defend Denravi | 保衛丹拉維 | 3 |

逐名理由與逐欄角色保存在source-reading.json及selection.json。
英文身份頁前40行或較短全文已讀。
固定中文名稱窗口已讀；短模板讀全文。
171欄逐項讀取key、現譯、owner與全部引用身份。
114頁固定引用的名稱命中及前後一行已讀。
五頁僅為依賴，沒有宣稱讀完114頁正文。
依賴頁為Mission infobox、Vanquisher、Factions challenge mission reward，
以及Prophet’s Path與Wajjun Bazaar兩份Zaishen vanquish頁。

## 品質自查與來源界限

Straight to the Top與Necromancer’s Path的Notes欄是改變spawns清單子項。
另讀Wajjun Bazaar 10981/rev2673342第234–255行。
另讀Prophet’s Path 9935/rev2723150第79–90行。
兩份Path在Hero’s Challenge屬替代前置。
另讀38768/rev2743494第15–31行，不要求全部Path完成。
六項任務的acquisition/areas按during條件綁定，不當作地點。
The Deep依33971/rev2737665的Elite任務核對。
catalog區域與Kanaxai所在地、quests任務名分別綁定。
Zos Shivros Channel與Amatz Basin依Challenge任務核對。
Ascalon Academy依災變前Cooperative任務核對，與PvP battle分開。
Ogre-Slaying Knife是無屬性unique劍，不是匕首類。
Mursaat Hammer與Victo四件武器分別綁定物品。
Wenslauss的聚能器與法杖保留固定中文不同音譯。
Woe Spreader物品與Sessk, Woe Spreader頭目分開。
三個Tree是植物僧侶頭目，不是技能或可互動樹。
Bristlefire的名稱火焰字樣不表示火系機制；固定頁列Earth Magic。
Bear Club for Women固定頁明列女性角色要求。
兩份固定中文直接連結用擊敗母熊(公熊)，保留此專名。
這個名稱不判定獵物性別，也不批准Men版本。
Deeprunner’s Map是Master任務，不是四塊地圖物品。
Be Very, Very Quiet...與缺File的Vael名稱組分開。
Worthy Deeds (Done Dirt Cheap)新增缺File頁63981/rev2562546，整組暫緩。
其餘歷史排除與缺File候選保持。
本輪僅審名稱身份，不批准完整正文與數值機制。

## 驗證

語言編譯、覆蓋、型別、1328項單元與正式構建通過。
單元維持36文件；產品程式與既有測試沒有變更。
全庫稽核核對256份proof、12184條記錄及79897個owner。
255份舊proof及全部歷史原字節保持。
src、scripts、tests、e2e、public及dist六樹原字節保持。
data僅改新proof、proof地圖、coverage與provenance四件。
沒有新增瀏覽器執行；第209輪兩例Chrome為相同public與dist的既有證據。
第209輪兩例並未明確覆蓋本輪171欄。
507數字診斷、2026未核實英文與accuracy-audit保持。
provenance仍為pending；textOrigins30288、adaptations81282。
採納前工具引號與換行逃脫失敗原件保留。
失敗記錄明列為工具轉錄，不冒充子程序原始stream。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審79897字段，仍有53983字段待審。
已審不同英文11569段；仍有未審出現的不同英文31265段。
兩集合有重疊；未審出現數不是相減所得。
後續繼續名稱與完整正文校對，並補固定File來源。
全文逐文本校對仍未完成。
fullGoalComplete、independentPeerReview、humanApprovalGranted及inGameVerified均false。
版本維持1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
