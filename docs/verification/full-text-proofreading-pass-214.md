# 第214輪：變幻之風的任務取得條件

本輪逐欄核對六段完整英文與45個出現。
45個新owner全部改文；catalog5、skills40。
沒有舊owner遷移；259份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Kai Shi Jo (The Undercity (Winds of Change), only during When Kappa Attack) | Kai Shi Jo（地下城（變幻之風），僅在任務「河童來襲」（When Kappa Attack） 期間） | 11 |
| Rai Zhon the Manipulator (Shenzun Tunnels (Winds of Change), before A Chance Encounter) | Rai Zhon the Manipulator（申贊通道（變幻之風），在任務「偶然相遇」（A Chance Encounter） 之前） | 9 |
| Suunshi Haisang (Shenzun Tunnels (Winds of Change), after A Chance Encounter) | Suunshi Haisang（申贊通道（變幻之風），在任務「偶然相遇」（A Chance Encounter） 之後） | 9 |
| Gowan Chobak (Shadow's Passage (Winds of Change), after A Chance Encounter) | Gowan Chobak（陰暗通道（變幻之風），在任務「偶然相遇」（A Chance Encounter） 之後） | 7 |
| Ajun Xi, Deft Blade (Gyala Hatchery (explorable area), only during Ever Closer to the Edge) | Ajun Xi, Deft Blade（蓋拉孵化所（探索區域），僅在任務「危及存亡之秋」（Ever Closer to the Edge） 期間） | 6 |
| Ajun Xi, Deft Blade (Gyala Hatchery (explorable area), during Ever Closer to the Edge) | Ajun Xi, Deft Blade（蓋拉孵化所（探索區域），在任務「危及存亡之秋」（Ever Closer to the Edge） 期間） | 3 |

三個任務使用中文活動頁名稱，並保留完整英文身份。
When Kappa Attack不是隨機河童攻擊事件。
A Chance Encounter不是一般偶然遭遇。
Rai Zhon與Suunshi保留不同的前後時序。
Gowan保留陰暗通道，不沿用申贊通道。
before與after不擴寫接受或完成任務的精確觸發。
Ajun Xi六欄保留only during，三欄只有during。
不能把另一技能來源的only加進Stolen Speed。
蓋拉孵化所保留探索區域身份。
撤回機械手與更接近邊緣的未證實混譯。
45個舊譯及45個第一版譯文逐欄加入搜尋別名。

## 品質自查與來源界限

15個技能的完整Acquisition章節已讀。
每節另讀前兩行與下一節標題。
五個NPC全文已讀；只批准六段取得句。
三個任務與四所在地讀固定身份及指定命中窗口。
四個中文地名模板與變幻之風活動頁全文已讀。
27份英文快照與五份中文快照均核固定雜湊。
45欄的key、現譯、owner與全部固定引用逐項已讀。
變幻之風沿用既有editorial詞彙。
活動頁明示部分中文名稱為TEMP；三個任務均保留英文。
危及存亡之秋依中文頁原字形，不擅改為危急。
第一版缺少中文證據的判斷已撤回。
第一版工具、選文、測試與暫存譯文原件全部保留。
最終修訂另做紅綠驗收；45欄沒有重複新增owner。
不批准獨立名稱、技能機制、數值、其他取得句或任務攻略。
Rush的Bukdek Byway未閉合英文句另案待審。

## 驗證

採納前紅測在Kai Shi Jo完整取得句失敗。
語言編譯、覆蓋、型別、1330項單元及正式構建通過。
Chrome繁中與英文兩例通過，無跳過或重試。
三個地圖條目與15個技能逐個驗收。
技能取得句按sVersion逐一切換版本。
兩語系共90次完整文字顯示斷言通過。
完整繁英、初稿與第一版取得句共88次搜尋通過。
18個實體兩語系共72次1440與320寬度核對。
四張320寬原圖均直接檢視。
全部45綁定以HTTP原字節比對public與dist。
每個綁定均有指定版本的實際顯示驗收。
Service Worker停用，個人資料寫入與pageerror為零。
src、scripts、tests與e2e四樹保持原字節。
data僅改新proof、模組地圖、aliases、coverage與provenance。
public與dist只改繁中catalog、skills與重算sw.js。
離線資源清單與啟動預快取按固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins30212、adaptations81709。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審80324字段，仍有53556字段待審。
已審不同英文11644段；仍有未審出現的不同英文31189段。
兩個集合有重疊，不能互補相減。
後續繼續完整取得條件與正文。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
