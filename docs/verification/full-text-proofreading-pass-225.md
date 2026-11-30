# 第225輪：變幻之風取得姓名與任務場景

本輪核對14段完整英文與42欄。
42個新owner全部改文；catalog8、skills34。
270份舊proof原字節保持，沒有舊owner遷移。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Reisen the Phoenix (only during Raid on Kaineng Center) | Reisen the Phoenix（僅在「凱寧中心攻防戰」期間） | 3 |
| Apep, Unending Night (Kaineng Center (explorable area), during Raid on Kaineng Center) | Apep, Unending Night（凱寧中心〔探索區域〕，在「凱寧中心攻防戰」期間） | 1 |
| Apep, Unending Night (during Raid on Kaineng Center) | Apep, Unending Night（在「凱寧中心攻防戰」期間） | 2 |
| Fah Yu the Shadow's Eye (The Marketplace, during Tracking the Corruption) | Fah Yu the Shadow's Eye（市集，在「追蹤腐化」期間） | 3 |
| Jang Wen (Dragon's Throat, only during What Waits in Shadow) | Jang Wen（龍喉，僅在「何者在陰影中潛行」期間） | 3 |
| Jang Wen (What Waits in Shadow) | Jang Wen（何者在陰影中潛行） | 6 |
| Jeijou, Shadow Whispered (Nahpui Quarter (explorable area), during Architect of Corruption) | Jeijou, Shadow Whispered（納普區〔探索區域〕，在「腐化製造者」期間） | 3 |
| Jeijou, Shadow Whispered (Nahpui Quarter (explorable area), only during Architect of Corruption) | Jeijou, Shadow Whispered（納普區〔探索區域〕，僅在「腐化製造者」期間） | 2 |
| Jeijou, Shadow Whispered (Nahpui Quarter, only during Architect of Corruption) | Jeijou, Shadow Whispered（納普區，僅在「腐化製造者」期間） | 3 |
| Monstrous Afflicted Ritualist (Morostav Trail (Winds of Change), only during Cleansing Morostav Trail) | Monstrous Afflicted Ritualist（摩洛神秘通道（變幻之風），僅在「清理摩洛神秘通道」期間） | 3 |
| Reisen the Phoenix (Kaineng Center (explorable area), during Raid on Kaineng Center) | Reisen the Phoenix（凱寧中心〔探索區域〕，在「凱寧中心攻防戰」期間） | 4 |
| Seiran of the Cards (Dragon's Throat, only during What Waits in Shadow) | Seiran of the Cards（龍喉，僅在「何者在陰影中潛行」期間） | 3 |
| Seiran of the Cards (What Waits in Shadow) | Seiran of the Cards（何者在陰影中潛行） | 3 |
| Tainted Zunraa (Zen Daijun (Winds of Change), during Cleansing Zen Daijun) | Tainted Zunraa（禎台郡（變幻之風），在「清理禎台郡」期間） | 3 |

Reisen是姓名，移除重新安裝與重新啟動誤譯。
八個NPC缺直接中文姓名證據，保留完整英文。
18060/r32094第3行明示當時NPC及任務仍有TEMP名稱。
六個任務名採該頁直接英文連結，不逐字猜譯。
採清理禎台郡、清理摩洛神秘通道與追蹤腐化。
採腐化製造者、何者在陰影中潛行與凱寧中心攻防戰。
Jang Wen、Seiran使用變更後的龍喉區域。
中文龍喉挑戰任務頁只證名稱，不移植挑戰標籤。
取得句未標探索區時，不新增探索區標籤。
Fah Yu只寫市集，不補據點或探索區標籤。
Jeijou三種句式逐句保留during與only during。
Apep、Reisen期間短句不補地點或新增only。
Jang Wen、Seiran任務短句不增加期間限制。
Tainted Zunraa按技能during，不借NPC頁增加only。
Monstrous Afflicted Ritualist不誤譯為巨魔。
42欄舊譯逐欄保留搜尋別名，OpenCC字形重算。

## 品質自查與待審界限

21技能取得章節、前兩行與下一節已讀。
其中1技能只供待審分號句控制，不授予owner。
8NPC與7任務全文、5地點及篇章窗口已讀。
41英文與9中文快照均核固定雜湊。
1843英文窗口行與121中文窗口行均已讀。
43調查欄的key、原譯、owner、引用及兩hash已讀。
初版缺頁披露少列兩項；保留原件並補列六項。
缺龍喉、市集、凱寧中心探索區固定英文頁。
另缺摩洛、孫江與禎台郡變幻之風區域頁。
不聲稱讀過缺頁；NPC及任務全文交叉確認場景。
Fah Yu孫江分號句延續第215輪來源疑點。
分號後任務在市集，不默認與孫江同地或同時要求。
該欄未採納，原譯及未審狀態保持。
Imuk、Jiao、Scorch及前輪來源疑點保持待審。
只批准完整取得句身份與原有期間範圍。
中文歷史機制、數值、生成規則與任務獎勵不在批准範圍。

## 驗證

採納前只跑繁中紅測，在Reisen完整取得句失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
8個catalog與20個skills實體逐個驗收。
42欄逐項顯示；skills核sVersion與卡片模式。
繁英共84次完整文字顯示、132次搜尋通過。
28實體共112次1440與320寬度核對通過。
四張320原圖直接檢視；技能圖定位目標列。
42個綁定以HTTP原字節比對public與dist。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中catalog、skills及重算sw.js。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins30022、adaptations82403。
前態錨定224有效封存與修復後根外五份原件。
本輪沿用第223輪正常工具模板，十一階段收據連續綁定輸入。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審81018字段，仍有52862字段待審。
已審不同英文11834段；仍有未審出現的不同英文30999段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；來源疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
