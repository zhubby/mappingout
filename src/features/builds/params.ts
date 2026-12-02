/**
 * [INPUT]: 依赖 Build 目录地址参数。
 * [OUTPUT]: 提供 Build 参数键与清除筛选时的初始值。
 * [POS]: 应用路由、Build 目录和技能返回入口的共用地址契约。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
export const buildFilters = { bq: '', bStatus: '', bMode: '', bProfession: '', bCategory: '', bSkill: '' };
export const buildParamKeys = ['build', 'bReturn', ...Object.keys(buildFilters)];
