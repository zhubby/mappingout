/**
 * [INPUT]: 依赖 PvXwiki 固定修订和技能目录身份。
 * [OUTPUT]: 定义 Build 文章、译文校对状态、技能栏、模板代码和来源。
 * [POS]: Build 编译验证与应用目录之间的共用边界。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import type { SkillMode } from './skills';

export interface BuildSkillIdentity {
  gameId?: number;
  skillId?: string;
  variantId?: string;
}

export interface BuildSkill extends BuildSkillIdentity {
  name: string;
  replacement?: {
    pageid: number;
    revid: number;
    revisionUrl: string;
    description: string;
    parent: BuildSkillIdentity;
  };
}

export interface BuildBar {
  name?: string;
  primary?: number;
  secondary?: number;
  attributes: { name: string; rank: string | number }[];
  skills: BuildSkill[];
  code?: string;
}

export interface BuildGuideSection {
  title: string;
  level: number;
  text: string;
  links: { label: string; url?: string; target?: string; skill?: BuildSkillIdentity }[];
}

export interface BuildGuide {
  id: string;
  title: string;
  status: string;
  mode?: SkillMode;
  categories: string[];
  primary?: number;
  secondary?: number;
  parentId?: string;
  archiveReason?: string;
  translationReviewed?: boolean;
  bars: BuildBar[];
  sections: BuildGuideSection[];
  source: { title: string; revid: number; revisionUrl: string; historyUrl?: string };
}

export interface BuildCatalog {
  version: 1;
  builds: BuildGuide[];
  redirects?: Record<string, string>;
}
