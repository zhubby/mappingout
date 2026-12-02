/**
 * [INPUT]: 依赖 PvXwiki 攻略的语言投影、技能版本与职业图标。
 * [OUTPUT]: 呈现繁中攻略、固定英文原文、校对状态、技能栏和模板。
 * [POS]: Build 目录文章，使用应用导航跳到精确技能版本。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import { Fragment, useState, type ReactNode, type Ref } from 'react';
import { BookOpen, Copy, ExternalLink, Minus, Swords } from 'lucide-react';
import { t, useLocale } from '../../i18n';
import { originalOf } from '../../i18n/content';
import { assetUrl } from '../../shared/content/assetUrl';
import { professionById } from '../../shared/game/professions';
import type { BuildGuide, BuildGuideSection, BuildSkillIdentity } from '../../shared/contracts/builds';
import type { LibrarySkill, SkillCatalog, SkillVariant } from '../../shared/contracts/skills';
import { skillParamKeys } from '../skills/params';

export function indexSkills(data?: SkillCatalog) {
  const byId = new Map<string, LibrarySkill>();
  const variants = new Map<string, SkillVariant>();
  for (const skill of data?.skills ?? []) {
    byId.set(skill.id, skill);
    for (const variant of skill.variants) variants.set(variant.id, variant);
  }
  return { byId, variants };
}

export function BuildProfessions({ primary, secondary }: { primary?: number; secondary?: number }) {
  const entries = [primary, secondary].flatMap(id => {
    const entry = professionById.get(id ?? 0);
    return entry ? [entry] : [];
  });
  return <span className="build-professions">
    {entries.length ? entries.map((entry, index) => <img key={index} src={entry.icon} alt={entry.name} title={entry.name}/>) :
      <Swords size={18} aria-hidden="true"/>}
  </span>;
}

interface Props {
  build: BuildGuide;
  skills: ReturnType<typeof indexSkills>;
  patch: (values: Record<string, string>) => void;
  article: Ref<HTMLElement>;
  status: string;
  categories: string[];
  skillError: string;
  retrySkills: () => void;
  openBuild: (id: string) => void;
}

function GuideText({ section, openBuild, openSkill, renderBar }: {
  section: BuildGuideSection;
  openBuild: (id: string) => void;
  openSkill: (skill: BuildSkillIdentity) => void;
  renderBar: (index: number) => ReactNode;
}) {
  const original = originalOf(section);
  const proseLanguage = section.text === original.text ? 'en' : 'zh-TW';
  const inline = (text: string) => text.split(/@@PVX-LINK-(\d+)@@/).map((part, index) => {
    if (index % 2 === 0) return part;
    const linkIndex = Number(part);
    const link = section.links[linkIndex];
    if (!link) return null;
    const lang = link.label === original.links[linkIndex]?.label ? 'en' : 'zh-TW';
    if (link.skill) return <button key={index} lang={lang} className="build-inline-skill" onClick={() => openSkill(link.skill!)}>{link.label}</button>;
    if (link.target) return <button key={index} lang={lang} className="build-inline-skill" onClick={() => openBuild(link.target!)}>{link.label}</button>;
    return <a key={index} lang={lang} href={link.url} target="_blank" rel="noreferrer">{link.label}</a>;
  });
  return section.text.split(/@@PVX-BAR-(\d+)@@/).map((text, position) => position % 2
    ? <Fragment key={position}>{renderBar(Number(text))}</Fragment>
    : text.trim() && <div className="build-prose" key={position} lang={proseLanguage}>{text.trim().split(/\n\s*\n|(?=\n[*#]+\s*)/).map((group, index, groups) => {
    const list = group.trimStart().match(/^([*#]+)\s*(.*)$/s);
    if (!list) return group.trim() && <p key={index}>{inline(group.trim())}</p>;
    const kind = list[1][0];
    if (groups[index - 1]?.trimStart().startsWith(kind)) return null;
    const ListTag = kind === '*' ? 'ul' : 'ol';
    const rows = [];
    for (const item of groups.slice(index)) {
      const entry = item.trimStart().match(/^([*#]+)\s*(.*)$/s);
      if (!entry || entry[1][0] !== kind) break;
      rows.push(entry);
    }
    return <ListTag key={index}>{rows.map((entry, position) => <li key={position} style={entry[1].length > 1
      ? { marginInlineStart: Math.min(4, entry[1].length - 1) * 14 } : undefined}>{inline(entry[2])}</li>)}</ListTag>;
  })}</div>);
}

export default function BuildArticle({ build, skills, patch, article, status, categories, skillError, retrySkills, openBuild }: Props) {
  const locale = useLocale();
  const [showOriginal, setShowOriginal] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [activeReplacement, setActiveReplacement] = useState<{ bar: number; position: number }>();
  const original = originalOf(build);
  const hasTranslation = locale === 'zh-TW' && original !== build;
  const reading = showOriginal ? original : build;
  const translationStatus = hasTranslation
    ? build.translationReviewed ? '繁体译文已对照英文修订校对。' : '繁体译文由机器辅助翻译，待校对。'
    : '繁体中文译文暂不可用，当前显示英文原文。';
  async function copy(value: string, template = false) {
    try {
      await navigator.clipboard.writeText(value);
      setFeedback(template ? t('已复制技能模板') : t('链接已复制'));
    } catch {
      setFeedback(template ? t('无法复制技能模板。') : t('复制失败，请复制地址栏链接。'));
    }
  }
  function copyLink() {
    const url = new URL(location.href);
    url.search = new URLSearchParams({ view: 'builds', build: build.id }).toString();
    void copy(url.href);
  }
  function openSkill(slot: BuildSkillIdentity, variant = skills.variants.get(slot.variantId ?? '')) {
    if (!slot.skillId || !slot.variantId) return;
    const mode = build.mode && variant?.modes.includes(build.mode) ? build.mode : '';
    patch({
      ...Object.fromEntries(skillParamKeys.map(key => [key, ''])),
      view: 'skills',
      build: build.id,
      bReturn: build.id,
      skill: slot.skillId,
      sVersion: slot.variantId,
      sMode: mode,
    });
  }
  function renderBar(index: number) {
    const bar = reading.bars[index];
    if (!bar) return null;
    const sourceBar = original.bars[index];
    const activePosition = activeReplacement?.bar === index ? activeReplacement.position : undefined;
    const activeSlot = activePosition === undefined ? undefined : bar.skills[activePosition];
    const sourceActiveSlot = activePosition === undefined ? undefined : sourceBar.skills[activePosition];
    const replacement = activeSlot?.replacement;
    const replacementId = 'build-replacement-' + index;
    return <section className="build-bar">
        <strong className="build-bar-title">
          {(bar.primary || bar.secondary) && <BuildProfessions primary={bar.primary} secondary={bar.secondary}/>}
          {bar.name ? <span lang={bar.name === sourceBar.name ? 'en' : 'zh-TW'}>{bar.name}</span> : build.bars.length === 1 ? t('技能栏') : t('技能栏 {{v0}}', { v0: index + 1 })}
        </strong>
        {bar.attributes.length > 0 && <div className="build-attributes">
          {bar.attributes.map((attribute, position) => <span key={position}
            lang={attribute.name === sourceBar.attributes[position]?.name ? 'en' : 'zh-TW'}>{attribute.name} {attribute.rank}</span>)}
        </div>}
        <ol className="build-slots">
          {bar.skills.map((slot, position) => {
            const variant = skills.variants.get(slot.variantId ?? '');
            const optional = slot.gameId === 0 || /^(?:optional|empty|no skill)$/i.test(slot.name);
            const sourceSlot = sourceBar.skills[position];
            const skillName = (showOriginal ? variant?.englishName : variant?.name) || slot.name;
            const name = optional ? t('可选技能槽') : skillName || t('技能未收录');
            const lang = optional || !skillName ? locale : name === (variant?.englishName || sourceSlot.name) ? 'en' : 'zh-TW';
            const content = <>{variant ? <img src={assetUrl(variant.image)} width={36} height={36} loading="lazy" alt=""/> :
              <span className="build-slot-icon" aria-hidden="true"><Minus size={16}/></span>}<span lang={lang}>{name}</span></>;
            return <li key={position}>
              {slot.skillId && slot.variantId ?
                <button className={`build-slot${variant?.elite ? ' is-elite' : ''}`} title={slot.name || name}
                  onClick={() => openSkill(slot, variant)}>{content}</button> :
                slot.replacement ? <button className="build-slot" aria-expanded={activePosition === position}
                  aria-controls={activePosition === position ? replacementId : undefined}
                  onClick={() => setActiveReplacement(activePosition === position ? undefined : { bar: index, position })}>{content}</button> :
                <span className="build-slot" title={optional ? t('可选技能槽') : t('技能未收录')}>{content}</span>}
            </li>;
          })}
        </ol>
        {activeSlot && replacement && <div id={replacementId} className="build-replacement" role="region" aria-label={activeSlot.name}>
          <strong lang={activeSlot.name === sourceActiveSlot?.name ? 'en' : 'zh-TW'}>{activeSlot.name}</strong>
          <p lang={replacement.description === sourceActiveSlot?.replacement?.description ? 'en' : 'zh-TW'}>{replacement.description}</p>
          <div className="build-article-actions">
            <button className="quiet" onClick={() => openSkill(replacement.parent)}>{t('查看变身技能')}</button>
            <a className="quiet" href={replacement.revisionUrl} target="_blank" rel="noreferrer"><ExternalLink size={15}/>{t('查看修订')}</a>
          </div>
        </div>}
        {bar.code && <div className="build-template-codes">
          <button onClick={() => void copy(bar.code!, true)} aria-label={t('复制技能模板 {{v0}}', { v0: bar.code })}>
            <Copy size={14}/><code>{bar.code}</code>
          </button>
        </div>}
    </section>;
  }
  return <article className="build-article" ref={article} tabIndex={-1} aria-labelledby="build-title">
    <header className="build-article-header">
      <div className="build-article-heading">
        <div className="build-byline">
          <BuildProfessions primary={build.primary} secondary={build.secondary}/>
          <span>{status}</span>{build.mode && <span>{build.mode === 'pvp' ? 'PvP' : 'PvE'}</span>}
          {categories.map(category => <span key={category}>{category}</span>)}
        </div>
        <h2 id="build-title" lang={reading.title === original.title ? 'en' : 'zh-TW'}>{reading.title}</h2>
      </div>
      <div className="build-article-actions">
        <button className="quiet" onClick={copyLink}><Copy size={15}/>{t('复制 Build 链接')}</button>
        <a className="quiet" href={build.source.revisionUrl} target="_blank" rel="noreferrer"><ExternalLink size={15}/>{t('查看修订')}</a>
      </div>
      {feedback && <span className="build-feedback" role="status">{feedback}</span>}
    </header>
    {locale === 'zh-TW' && <div className="build-reading-controls">
      {hasTranslation && <button className="quiet" aria-pressed={showOriginal} onClick={() => setShowOriginal(value => !value)}>
        <BookOpen size={15} aria-hidden="true"/>{t(showOriginal ? '阅读中文攻略' : '阅读英文原文')}
      </button>}
      {!showOriginal && <p className="muted">{t(translationStatus)}</p>}
    </div>}
    {build.parentId && <button className="quiet" onClick={() => openBuild(build.parentId!)}>{t('查看原 Build')}</button>}
    {reading.archiveReason && <p className="build-overview" lang={reading.archiveReason === original.archiveReason ? 'en' : 'zh-TW'}>{reading.archiveReason}</p>}
    {skillError && <button className="quiet" onClick={retrySkills}>{t('重试下载')}</button>}
    <div className="build-guide">
      {reading.sections.map((section, index) => {
        if (!section.text.trim()) return null;
        const Heading = section.level === 2 ? 'h3' : section.level === 3 ? 'h4' : 'h5';
        return <div className="build-section" key={index}>
          {section.title && <Heading lang={section.title === original.sections[index]?.title ? 'en' : 'zh-TW'}>{section.title}</Heading>}
          <GuideText section={section} openBuild={openBuild} openSkill={openSkill} renderBar={renderBar}/>
        </div>;
      })}
    </div>
    <footer className="build-source">
      <span>{t('Build 资料来源')} · PvXwiki</span>
      {build.source.historyUrl && <a href={build.source.historyUrl} target="_blank" rel="noreferrer">{t('编辑历史')}</a>}
      <a href={assetUrl('licenses/pvxwiki.txt')} target="_blank" rel="noreferrer">CC BY-NC-SA 2.5</a>
    </footer>
  </article>;
}
