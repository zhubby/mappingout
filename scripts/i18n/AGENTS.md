# i18n/
> L2 | Parent: ../AGENTS.md

audit-content.mjs: 英文基线、固定修订、护甲备注与 NPC 完整地點、同盟及掉落條件審計。
chinese-sources.mjs: 中文名稱與NPC身份提取；排除fragment總頁、剝除對應英文前綴，保留技能圖示與導覽門禁。
fetch-chinese-sources.mjs: Fandom 正文及模板固定修订采集；断点续跑。
translate-traditional.mjs: 可续跑繁体初稿；按范围修复术语格式、坏稿及数值词元。
check-wiki-revisions.mjs: 对照英文基线检查 Wiki 当前修订。
compile-content.mjs: 五套繁英投影与逐文本校对；保留旧名和来源雜湊。
compile-builds.mjs: 编译绑定固定英文的 Build 繁中包，采用逐篇校订字段并输出已校对篇目。
build-proofreading.mjs: 验证 Build 篇目修订、校订字段、数值与结构，逐字核对旧模板代码。
compile-traditional-ui.mjs: 繁体界面与新旧效果查询；属性别名合并历史查询与最终资料标签。
english-source.mjs: 固定英文、旧武器差异与未知披露、NPC简述、PvP独立修订、日期和带符号数值校验、审校哈希。
local-translate.py: 本地翻译模型适配。
local-traditional.py: 在线限流后的 Argos 繁体重译；保护术语及数值。
review-report.mjs: 按来源与译文哈希汇总待审字段。
proofreading.mjs: 逐文本索引与动态效果身份校验；拒绝冲突及过期绑定。
proofreading-report.mjs: 五套资料的字段及独立正文覆盖、未审风险和来源更新统计；待审字段清零时标记完成。
review-ui.mjs: 界面文案校订与编辑用词维护。
reviewed-skills.mjs: 已审技能中文与数量差异说明。
reviewed-traveler-items.mjs: 旅者交换物品的中文名称。
translate-public-text.mjs: 公共资料翻译命令。
translate-quests.mjs: 旧任务及技能命令转入繁体重新翻译入口。
translate-ui.mjs: 界面翻译命令。

[PROTOCOL]: Update this header on change, then check AGENTS.md
