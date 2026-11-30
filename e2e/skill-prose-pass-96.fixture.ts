/**
 * [INPUT]: 第96輪2組Marauder正文與簡述；既有模板不改。
 * [OUTPUT]: 匯出逐字段文字、查詢能力與獨立數值預期。
 * [POS]: Marauder正文與簡述驗收；既有模板原字節保持。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
export const texts=[{"id":61,"en":"Bow Attack. Deals +25…49…55 damage. Your non-attack skills are disabled (5 seconds) if this attack hits.","zh":"弓術技能。額外造成 +25…49…55 點傷害。若此攻擊命中，你的非攻擊技能停用 5 秒。"},{"id":62,"en":"Bow Attack. If Marauder's Shot hits, you strike for +25…49…55 damage and all your non-attack skills are disabled for 5 seconds.","zh":"弓術技能。若掠奪者射擊命中，額外造成 +25…49…55 點傷害，且你的所有非攻擊技能停用 5 秒。"}];
export const groups=[{"id":1,"variants":[{"skillId":"skill:gww:2227","variantId":"skill-version:gww:2227","pageid":2227,"fields":[{"dataset":"skills","key":"skills/skill:gww:2227/variants/skill-version:gww:2227/conciseDescription","textId":61},{"dataset":"skills","key":"skills/skill:gww:2227/variants/skill-version:gww:2227/description","textId":62}],"rendered":{"en":"Bow Attack. If Marauder's Shot hits, you strike for +49 damage and all your non-attack skills are disabled for 5 seconds.","zh-TW":"弓術技能。如果掠奪者射擊命中，你會造成 +49 點傷害，且你的所有非攻擊技能會停用 5 秒。"},"slots":["+49"],"concise":{"en":"Bow Attack. Deals +25…49…55 damage. Your non-attack skills are disabled (5 seconds) if this attack hits.","zh-TW":"弓術技能。額外造成 +25…49…55 點傷害。若此攻擊命中，你的非攻擊技能停用 5 秒。"},"oldConcise":"弓術技能。造成 +25…49…55 傷害。如果這次攻擊命中，你的非攻擊技能將會被停用（5秒）。","conciseChanged":true,"effects":[{"index":0,"id":"growth:0:var1","rank":"12","value":49},{"index":1,"id":"fixed:1","rank":"fixed","value":5}]}]}];
