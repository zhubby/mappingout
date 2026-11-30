# 第154輪：二十段完整技能備註與時序校對

本輪新增20個精確校對owner，重譯20段完整Notes。
版本維持1.4.10。全文校對未完成。

## 核心實作

| 固定技能 | pageid / revid | 校對重點 |
|---|---|---|
| Explosive Growth | 5094 / 2686540 | 逐個召喚觸發；死亡後生成第二生物 |
| Triple Shot | 41144 / 2710816 | 20級、效忠與成本；基本傷害減少50...35% |
| Dark Apostasy | 4402 / 2720685 | 致命攻擊階級、移除先於命中、非頭目不可捕捉 |
| Choking Gas | 6534 / 2733131 | 箭未命中仍中斷；準備技能的弓限定 |
| Aura of the Lich | 4128 / 2731950 | 無屍召喚、+1屬性時點、超限僕從立即死亡 |
| Great Dwarf Weapon | 59251 / 2732696 | 召喚屬性、字尾20%、免疫擊倒與寵物 |
| Signet of Suffering | 4319 / 2735647 | 先流血、無限期待觸發、復活起身異常 |
| Signet of Ghostly Might | 4347 / 2733269 | 啟動當下靈範圍、偷取生命不加傷 |
| Animate Bone Minions | 14059 / 2731035 | 死亡觸發與使僕從死亡；三技能各觸發兩次 |
| Belly Smash | 8042 / 2731726 | 目標也目盲；普通與英雄/困難AI不同 |
| Glyph of Immolation | 51870 / 2683953 | 先燃燒、單一目標、投射物失手仍燃燒 |
| Illusion of Haste | 1574 / 2718858 | 結束、殘廢、重新施加；銘文與符文共同條件 |
| Grapple | 51903 / 2726449 | 自身擊倒延長、態勢移除順序與施放後延遲 |
| Glyph of Sacrifice | 8313 / 2695679 | 攻略與異常註記的中斷風險說法不同 |
| Psychic Instability | 1499 / 2736364 | PvE、19階、活力微風與每次首技能中斷 |
| Spiritleech Aura | 51869 / 2684102 | 偷取生命、體力損失、靈增益不追補 |
| Mantra of Signets | 1663 / 2721414 | 護甲計算末尾、不計+25上限；治療非體力獲得 |
| Divine Spirit | 2903 / 2695801 | 再生符號永久維持；完整英雄AI小節 |
| Shatter Delusions (PvP) | 253950 / 2731252 | PvP獨立版本；移除盟友精心施加的降咒 |
| Grenth's Aura | 51909 / 2664533 | 偷取生命不依傷害；遠程發射後命中前換鐮刀 |

20個字段均位於skills的完整Notes。五套投影中的完整同文閉包均已核對。
沒有舊owner重審或遷移。技能名稱、別名與原始英文保持。
Shatter Delusions (PvP)保留父技能1504與版本253950的獨立身份。

## 來源與範圍

主代理已閱讀20頁固定英文全文，逐段比對完整Notes。
58份中文名稱上下文中，單一名稱模板全文已讀；其他頁只讀身份行及鄰行。
另讀Vampirism、Triple Shot及Air of Superiority的三條身份行。
中文閱讀只支持名稱，不導入舊技能效果或數值。
Vampirism沿用第33輪名稱瀝血；Bloodsong及缺證專名保留英文。
Triple Shot中文身份行是三重箭；本輪正文保留英文，未改中央名稱。
Glyph of Sacrifice攻略稱無中斷風險，異常註記另稱1/4秒且仍能中斷。
譯文明示兩項來源說法，不授予保證免中斷。
Air of Superiority中央術語誤取「隨機效果列表」連結文字。
同一固定中文行的技能名為「優越之習」。本輪拒用錯誤名稱並保留英文。
name-followup.json保留原件；下一輪優先核對全部出現與舊owner，再修完整名稱閉包。
本輪73項精確語義角色逐一比對繁英全文。完整Notes校對不代表同頁其他字段已審。

## 驗證與設計自查

語言編譯、覆蓋統計、型別檢查、1,317項單元及正式構建通過。
修正後40例Chrome驗收通過，涵蓋20技能的繁體與英文介面。
初次40例驗收另行保留；Choking Gas一處名稱自查修正後重跑完整40例。
每例核對HTTP原字節、完整Notes及英文原文；繁體例另核對中文恢復。
驗收量測1440、390與320像素寬度，保存60張窄屏截圖。
真實worker每例均有執行；沒有個人資料寫入、頁面錯誤或案例錯誤。
主代理實際檢視Choking Gas及Triple Shot的兩張最終繁體320像素截圖。
其餘截圖保存為證據，未宣稱逐張人工檢視。
Choking Gas初稿誤用Vile Miasma中文名，最終回退英文；初稿、初次proof及編譯包原件保留。
本輪沒有執行其他既有瀏覽器案例或Edge。
十四份成功收據涵蓋採納、編譯、覆蓋、型別、單元、構建、瀏覽器與全庫稽核。
199份舊校對檔與68,694個舊owner保持。
public僅改skills繁體包的20個Notes；dist另改Service Worker內容版本。
src、scripts、tests、e2e、原始五套資料與其餘繁英投影原字節保持。
16份共用文字來源轉入逐欄來源；4份舊機器adaptation原位重分類。
textOrigins為31,825；adaptations為70,110。provenance維持pending。
原有504項數字診斷逐條保持；另增2項數字詞轉阿拉伯數字提示，總數506。
名稱閱讀初版誤將表格當單名模板而停止；第二版因缺少Grenth's Aura名稱停止。
原件與停止原因保存在scout；修正後才採納。
Triple Shot的first譯為第1階，Grapple的an additional second譯為額外1秒；數值與條件均符合英文。
初次稽核因預期accuracy-audit原字節不變而停止；原工具、收據及日誌全部保留。
後續精確核對只接受上述兩項新增提示；數字規則、譯文及舊診斷均未修改。
未核實英文2,026項與其他稽核成員保持。
根外讀回只證明原字節完整性，不等同獨立語義複審。

## 累計進度與後續

累計68,714個已審欄位，仍有65,166個待審欄位。
已審不同英文10,079段；仍有未審出現的不同英文32,812段。
累計200份校對檔與10,637條記錄。
下一輪先修Air of Superiority完整名稱影響，再繼續未審正文。
缺少固定基線的長文字段與歷史暫緩保持。
fullGoalComplete、independentPeerReview、humanApprovalGranted與inGameVerified均為false。
未提交、推送、發布、部署或升版。

[PROTOCOL]: Update this header on change, then check AGENTS.md
