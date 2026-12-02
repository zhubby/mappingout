# tests/
> L2 | Parent: ../AGENTS.md

auto-backup.test.ts: 快照合并、失败重试和卸载取消。
browser-crypto.test.ts: 原生与 HTTP SHA-256 一致性、安全随机 UUID 格式。
content-accuracy.test.ts: NPC简述、PvP属性独立来源、备注依赖隔离、繁英日期、带符号数值、worker校验与资源超时。
npc-alliance-locations.test.ts: NPC 同盟地点完整行、祖先与重复拒绝、独立来源字段、事实审计和双语折叠。
npc-drop-conditions.test.ts: 掉落身份與條件分離、雙語物品搜尋、固定修訂、篡改拒絕及雙語折疊。
container-release.test.ts: 容器事件分流、OCI 索引 HTTP 协议、公开拉取门禁与单调频道聚合。
data.test.ts: 资料转换、引用与地图输入校验。
deployment.test.ts: 构建输入、入口与图标预缓存、含 PvX 目录的全量离线清单和部署规则。
desktop-release.test.ts: 三平台版本、安装盘、签名与下载地址的发布聚合回归。
desktop-updates.test.ts: 启动更新、延期安装与重启数据屏障。
domain.test.ts: 查询、当前角色进度索引与隔离。
features.test.ts: 护甲性别列、子页与配方隔离、方案备注防篡改、材料和周期。
quests.test.ts: 前置分支、角色范围评估、任务奖励与真实 v3 存储迁移。
quest-data.test.ts: 固定比较符、连结分隔符、按键与职业模板、兵种图标列头、货币数量、导航隔离及技能授予。
skill-data.test.ts: 技能边界、空标签与 Health 误判、过载免除、动态链接、vs. 目标、再生格数和备注表格及算式回归。
skill-acquisition-links.test.ts: 正式取得行全部攻略、字段标签与唯一奖励兼容；拒绝入口失真、伪造 PvP 来源与版本引用缓存绕过。
skill-growth-axis.test.ts: 成长轴相邻脚注配对、普通数字名称保留、独立属性等级与数值检索关联。
skill-effect-bindings.test.ts: 完整常量來源、遮罩隔離、固定範圍身份、等級與數量隔離、獨立頻率及雙語查詢門禁。
skill-maximum-damage.test.ts: 五項單次傷害上限、兩項施法時間窗口的獨立頻率與查詢；失效證據拒絕及四項持續總量對照。
skill-duration-scopes.test.ts: 16項期限與每級增量、6項逐秒病症、兄弟效果及失效來源拒絕；繁英真實投影後的精確效果查詢。
skill-nonduration-scopes.test.ts: 34項非期限頻率、逐秒傷害與34個兄弟對照；固定來源、失效證據及繁英複製後的完整效果集合。
skills.test.ts: 双语数量别名与科学计数值查询、稳定分面缓存及效果隔离。
skill-query-escapes.test.ts: 引號內換行跳脫、既有反斜線及正式雙語效果保留原文關聯的搜尋。
skill-source-search.test.ts: 真實投影與worker複製後的雙語來源、別名範圍及版本隔離。
skill-description.test.ts: Cleave 固定来源角色内存编译、逐次符号与负数说明呈现。
skill-axis-labels.test.ts: 真实跨轴成长的双语标签、原文、歧义与数值身份不变。
i18n.test.ts: 界面語言、地圖雙語取得搜尋、英文缺字與基線、入口身份及備份。
traditional-chinese.test.ts: 旧语言迁移、称号阶级新旧查询、效果名称与不可写存储回归。
chinese-sources.test.ts: 中文身份與固定修訂回歸；涵蓋fragment總頁排除、雙語標籤及技能圖示與導覽門禁。
proofreading.test.ts: 逐文本绑定、动态效果身份与重复次数、冲突及代理审读边界。
release-exception.test.ts: 发布例外的版本与输入绑定。
resources.test.ts: 签名资源构建与发布行为。
service-worker.test.ts: 安装、已访问的繁英资料和 PvX 目录交接、路径拒绝、全量离线与消息 API。
wiki.test.ts: Wiki 转换、跨行取得注释、NPC 服务单元格、链接管道、实体解码及来源约束。
weapon-evidence.test.ts: 需求子句边界、固定版本等级、旧别名与严格身份拒绝；显示评估不以能量猜型。
project-paths.test.ts: 非根目录 CLI、空格路径、桌面环境与显式 Wiki 证据根回归。
pvx-skills.test.ts: 固定配装模板、技能槽顺序和 PvE／PvP 技能身份回归。
fixtures/: 固定签名资源与测试输入。

[PROTOCOL]: Update this header on change, then check AGENTS.md
