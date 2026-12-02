/**
 * [INPUT]: 依赖本地 PvXwiki 双语目录、技能资料和应用地址参数。
 * [OUTPUT]: 提供繁英 Build 检索、筛选、详情和技能跳转。
 * [POS]: Build 懒加载标签页，按需读取攻略与技能。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import { useMemo, useRef, useState } from 'react';
import { ArrowLeft, ChevronRight, List, Search, Swords, X } from 'lucide-react';
import { number, t, type UiKey } from '../../i18n';
import { originalOf } from '../../i18n/content';
import { professions } from '../../shared/game/professions';
import { DataStatus } from '../../shared/ui/DataStatus';
import Select from '../../shared/ui/Select';
import { useFeatureData } from '../../shared/content/useFeatureData';
import type { BuildCatalog, BuildGuide } from '../../shared/contracts/builds';
import type { FeatureProps } from '../../shared/contracts/feature';
import type { SkillCatalog } from '../../shared/contracts/skills';
import { buildFilters } from './params';
import BuildArticle, { BuildProfessions, indexSkills } from './BuildArticle';
import './builds.css';

const pageSize = 60;
const statuses: Record<string, UiKey> = {
  great: '推荐', good: '良好', testing: '试验', trial: '试验',
  archived: '存档', archive: '存档', unrated: '未评级',
};
const categories: Partial<Record<string, UiKey>> = {
  farming: 'Build 分类：刷宝', general: 'Build 分类：通用', hero: 'Build 分类：英雄',
  running: 'Build 分类：跑图', quest: 'Build 分类：任务', sc: 'Build 分类：速刷',
  'pve team': 'Build 分类：PvE 队伍', 'pvp team': 'Build 分类：PvP 队伍',
};
const normalized = (text: string) => text.normalize('NFKC').toLowerCase();
const labelFromKey = (value: string) => value.replaceAll('-', ' ').replace(/^./, char => char.toUpperCase());
const statusName = (status: string) => statuses[status] ? t(statuses[status]) : labelFromKey(status);
function categoryName(value: string) {
  const key = categories[value];
  return key ? t(key) : value.length <= 3 ? value.toUpperCase() : labelFromKey(value);
}

function skillIds(build: BuildGuide) {
  return [...new Set(build.bars.flatMap(bar => bar.skills.flatMap(slot => {
    const id = slot.skillId ?? slot.replacement?.parent.skillId;
    return id ? [id] : [];
  })))];
}

export default function BuildLibrary({ params, patch, manageResources }: FeatureProps) {
  const request = useFeatureData<BuildCatalog>('builds.json');
  const skillRequest = useFeatureData<SkillCatalog>('skills.json', !!request.data);
  const skills = useMemo(() => indexSkills(skillRequest.data), [skillRequest.data]);
  const [limit, setLimit] = useState(pageSize);
  const [mobile, setMobile] = useState<'detail' | 'list'>();
  const directory = useRef<HTMLElement>(null);
  const article = useRef<HTMLElement>(null);
  const filters: Record<string, string> = { ...buildFilters, ...params };
  const builds = request.data?.builds;
  const options = useMemo(() => ({
    statuses: [...new Set(builds?.map(build => build.status))],
    categories: [...new Set(builds?.flatMap(build => build.categories))].sort((left, right) => left.localeCompare(right)),
  }), [builds]);
  const index = useMemo(() => builds?.map(build => {
    const ids = skillIds(build);
    const search = normalized([
      build.title, originalOf(build).title, build.source.title,
      ...build.categories, ...build.categories.map(categoryName),
      ...build.bars.flatMap(bar => bar.skills.map(slot => slot.name)),
      ...ids.flatMap(id => {
        const skill = skills.byId.get(id);
        return skill ? [skill.name, skill.englishName, ...skill.searchAliases ?? []] : [];
      }),
    ].join(' '));
    return { build, ids, search };
  }), [builds, skills]);
  const matches = useMemo(() => {
    const terms = normalized(filters.bq).trim().split(/\s+/).filter(Boolean);
    return index?.filter(({ build, ids, search }) =>
      (!filters.bStatus || build.status === filters.bStatus) &&
      (!filters.bMode || build.mode === filters.bMode) &&
      (!filters.bCategory || build.categories.includes(filters.bCategory)) &&
      (!filters.bProfession || [build.primary, build.secondary, ...build.bars.flatMap(bar => [bar.primary, bar.secondary])].includes(Number(filters.bProfession))) &&
      (!filters.bSkill || ids.includes(filters.bSkill)) &&
      terms.every(term => search.includes(term)),
    ).map(({ build }) => build) ?? [];
  }, [index, filters.bq, filters.bStatus, filters.bMode, filters.bCategory, filters.bProfession, filters.bSkill]);
  const filter = (values: Record<string, string>) => {
    setLimit(pageSize);
    setMobile('list');
    directory.current?.scrollTo({ top: 0 });
    patch({ ...values, build: '' });
  };
  const select = (id: string) => {
    patch({ build: id });
    setMobile('detail');
    if (matchMedia('(max-width: 700px)').matches) {
      requestAnimationFrame(() => {
        article.current?.scrollIntoView({ block: 'start' });
        article.current?.focus({ preventScroll: true });
      });
    }
  };
  if (!request.data) return <main className="feature-page build-page">
    <DataStatus error={request.error} retry={request.retry} progress={request.progress}/>
    {request.error && <p>{t('Build 资料读取失败。')}</p>}
    {request.error && manageResources && <button className="primary" onClick={manageResources}>{t('打开资源管理')}</button>}
  </main>;

  const selectedId = request.data.redirects && Object.hasOwn(request.data.redirects, params.build)
    ? request.data.redirects[params.build] : params.build;
  const selected = builds?.find(item => item.id === selectedId) ?? matches[0];
  const reading = !!selected && (mobile === 'detail' || (mobile === undefined && !!params.build));
  const visible = matches.slice(0, limit);
  if (selected && matches.includes(selected) && !visible.includes(selected)) visible.push(selected);
  const filterSkill = skills.byId.get(filters.bSkill);
  return <main className="feature-page build-page">
    <header className="feature-heading">
      <div>
        <h1><Swords size={25}/>{t('Build')}</h1>
        <p>PvXwiki · {t('{{v0}} 个 Build', { v0: number(request.data.builds.length) })}</p>
      </div>
    </header>
    <div className="build-filters">
      <div className="build-search">
        <Search size={17} aria-hidden="true"/>
        <input type="text" aria-label={t('搜索 Build')} placeholder={t('搜索 Build 名称、用途或技能')} value={filters.bq}
          spellCheck={false} onChange={event => filter({ bq: event.target.value })}/>
        {filters.bq && <button aria-label={t('清空搜索')} onClick={() => filter({ bq: '' })}><X size={15}/></button>}
      </div>
      <label>{t('Build 模式')}<Select aria-label={t('Build 模式')} value={filters.bMode} options={[
        { value: '', label: t('全部模式') }, { value: 'pve', label: 'PvE' }, { value: 'pvp', label: 'PvP' },
      ]} onValueChange={bMode => filter({ bMode })}/></label>
      <label>{t('职业')}<Select aria-label={t('职业筛选')} value={filters.bProfession} options={[
        { value: '', label: t('所有职业') }, ...professions.map(({ id, name, icon }) => ({ value: id, label: name, icon })),
      ]} onValueChange={bProfession => filter({ bProfession })}/></label>
      <label>{t('Build 状态')}<Select aria-label={t('Build 状态')} value={filters.bStatus} options={[
        { value: '', label: t('全部状态') }, ...options.statuses.map(value => ({ value, label: statusName(value) })),
      ]} onValueChange={bStatus => filter({ bStatus })}/></label>
      <label>{t('Build 分类')}<Select aria-label={t('Build 分类')} value={filters.bCategory} options={[
        { value: '', label: t('全部分类') }, ...options.categories.map(value => ({ value, label: categoryName(value) })),
      ]} onValueChange={bCategory => filter({ bCategory })}/></label>
    </div>
    {filters.bSkill && <button className="quiet build-skill-context" title={t('清除技能筛选')}
      onClick={() => filter({ bSkill: '' })}>{t('技能筛选')} · {filterSkill?.name ?? filters.bSkill}<X size={14}/></button>}
    <div className="build-result-heading">
      <span role="status">{t('{{v0}} 个 Build', { v0: number(matches.length) })}</span>
      {selected && <button className="quiet build-mobile-toggle" onClick={() => setMobile(reading ? 'list' : 'detail')}>
        {reading ? <ArrowLeft size={15}/> : <List size={15}/>}
        {reading ? t('Build 目录') : t('查看 Build 攻略')}
      </button>}
      {Object.keys(buildFilters).some(key => filters[key]) &&
        <button className="quiet" onClick={() => filter(buildFilters)}>{t('重置 Build 筛选')}</button>}
    </div>
    <div className="build-layout" data-mobile={reading ? 'detail' : 'list'}>
      <aside className="build-directory" ref={directory} aria-label={t('Build 目录')}>
        {visible.map(build => {
          const originalTitle = originalOf(build).title;
          return <button key={build.id} className="build-result" data-build-id={build.id} aria-pressed={build.id === selected?.id} onClick={() => select(build.id)}>
            <BuildProfessions primary={build.primary} secondary={build.secondary}/>
            <div>
              <strong lang={build.title === originalTitle ? 'en' : 'zh-TW'} title={build.title === originalTitle ? undefined : originalTitle}>{build.title}</strong>
              <small>{[build.mode && (build.mode === 'pvp' ? 'PvP' : 'PvE'), statusName(build.status), build.categories[0] && categoryName(build.categories[0])].filter(Boolean).join(' · ')}</small>
            </div>
            <ChevronRight size={14}/>
          </button>;
        })}
        {matches.length > limit && <button className="load-more" onClick={() => setLimit(limit + pageSize)}>{t('加载更多 Build')}</button>}
        {!matches.length && <p className="build-empty">{t('未找到匹配 Build')}</p>}
      </aside>
      {selected && <BuildArticle key={selected.id} build={selected} skills={skills} patch={patch} article={article}
        status={statusName(selected.status)} categories={selected.categories.map(categoryName)} skillError={skillRequest.error} retrySkills={skillRequest.retry} openBuild={select}/>}
    </div>
  </main>;
}
