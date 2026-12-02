/**
 * [INPUT]: 依赖 PvXwiki 快照、公开 Build 目录、技能库和 Guild Wars Wiki 变身技能修订。
 * [OUTPUT]: 核对页面覆盖、永久修订、技能关联、繁中译文及许可署名。
 * [POS]: Web、容器与桌面分发共用的 Build 数据校验。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { decodeSkillTemplate } from '../wiki/lib/pvx-skills.mjs';
import { skillFacts } from '../wiki/lib/skill-facts.mjs';
import { validateBuildLanguagePack } from '../../src/i18n/build-fields.ts';

const site = 'https://gwpvx.fandom.com';
const licenseUrl = 'https://creativecommons.org/licenses/by-nc-sa/2.5/';
const buildId = page => `pvx:${page.pageid}`;
const normalizedTitle = title => title.replaceAll('_', ' ').trim();

export async function validateBuildData(publicDir, directory) {
  const fail = message => { throw Error(`PvX Build 部署校验失败：${message}`); };
  async function read(file) {
    try { return JSON.parse(await fs.readFile(file, 'utf8')); }
    catch { fail(`缺失或无法解析 ${file}`); }
  }
  const [raw, snapshot, skills, translation] = await Promise.all([
    fs.readFile(path.join(publicDir, 'data/builds.json'), 'utf8'),
    read(path.join(directory, 'data/wiki/pvx-builds.json')),
    read(path.join(publicDir, 'data/skills.json')),
    read(path.join(publicDir, 'data/i18n/zh-TW/builds.json')),
  ]);
  const catalog = JSON.parse(raw);
  const notice = await fs.readFile(path.join(publicDir, 'licenses/pvxwiki.txt'), 'utf8').catch(() => '');
  if (!notice.includes(licenseUrl) || !notice.includes(`${site}/wiki/PvX_wiki`)) fail('缺少 PvXwiki 改编署名与许可证链接');
  if (catalog?.version !== 1 || catalog.source !== site || catalog.license !== licenseUrl ||
      !Array.isArray(catalog.builds) || !catalog.builds.length || !catalog.redirects || !catalog.coverage) {
    fail('builds.json 格式或来源无效');
  }
  const pages = new Map(snapshot.pages.map(page => [buildId(page), page]));
  if (pages.size !== snapshot.pages.length || snapshot.site !== site || snapshot.license.deedUrl !== licenseUrl) fail('来源快照无效');
  for (const page of pages.values()) {
    const revision = page.revisions[0];
    const text = revision?.slots?.main?.content;
    if (typeof text !== 'string' || createHash('sha1').update(text).digest('hex') !== revision.sha1) {
      fail('来源正文与修订哈希不符 ' + page.title);
    }
  }
  for (const namespace of Object.values(snapshot.namespaces)) {
    if (snapshot.pages.filter(page => page.ns === namespace.id).length !== namespace.count) fail('来源命名空间覆盖不完整');
  }
  const exactTitles = new Map(snapshot.pages.map(page => [normalizedTitle(page.title), page]));
  const identities = new Map(catalog.builds.map(build => [build.id, build]));
  const redirects = Object.entries(catalog.redirects);
  const variants = new Map(skills.skills.flatMap(skill => skill.variants.map(variant => [variant.id, { skillId: skill.id, gameIds: variant.gameIds }])));
  if (identities.size !== catalog.builds.length || identities.size + redirects.length !== pages.size) fail('来源页面覆盖不完整');
  for (const [id, targetId] of redirects) {
    const page = pages.get(id);
    const wikitext = page?.revisions[0].slots.main.content.replace(/<!--[^]*?-->/g, '');
    const redirect = wikitext?.match(/^\s*#redirect\s*\[\[([^\]#]+)(?:#[^\]]*)?\]\]/i);
    if (!redirect || identities.has(id) || id === targetId || !identities.has(targetId) ||
        exactTitles.get(normalizedTitle(redirect[1]))?.pageid !== pages.get(targetId)?.pageid) {
      fail(`重定向目标无效 ${id} → ${targetId}`);
    }
  }
  let bars = 0;
  let linked = 0;
  let replacementLinked = 0;
  const replacementPages = new Map();
  const skillLinkMatches = slot => {
    const variant = variants.get(slot.variantId);
    return !!variant && variant.skillId === slot.skillId && variant.gameIds.includes(slot.gameId);
  };
  for (const build of catalog.builds) {
    const page = pages.get(build.id);
    const revision = page?.revisions[0];
    const source = build.source;
    const pageUrl = page && `${site}/wiki/${encodeURIComponent(page.title.replaceAll(' ', '_')).replaceAll('%3A', ':')}`;
    if (!revision || page.redirect || source?.pageid !== page.pageid || source.title !== page.title ||
        source.revid !== revision.revid || source.timestamp !== revision.timestamp ||
        source.revisionUrl !== `${pageUrl}?oldid=${revision.revid}` || source.historyUrl !== `${pageUrl}?action=history`) {
      fail(`固定修订或来源链接无效 ${build.id}`);
    }
    if (!Array.isArray(build.bars) || !Array.isArray(build.sections)) fail(`攻略结构无效 ${build.id}`);
    const barPositions = [];
    for (const section of build.sections) {
      barPositions.push(...Array.from(section.text.matchAll(/@@PVX-BAR-(\d+)@@/g), match => Number(match[1])));
      const links = Array.from(section.text.matchAll(/@@PVX-LINK-(\d+)@@/g), match => Number(match[1]));
      if (links.length !== section.links.length || links.some((index, position) => index !== position)) {
        fail('攻略链接位置无效 ' + build.id);
      }
      for (const link of section.links) {
        if (link.skill && !skillLinkMatches(link.skill)) fail('攻略技能身份无效 ' + build.id + ' · ' + link.label);
        if (link.target && !pages.has(link.target)) fail('攻略内链目标不存在 ' + build.id + ' · ' + link.target);
        if (!link.skill && !/^https?:\/\//i.test(link.url ?? '')) fail('攻略外链无效 ' + build.id);
      }
    }
    if (barPositions.length !== build.bars.length || barPositions.some((index, position) => index !== position)) {
      fail('攻略技能栏顺序无效 ' + build.id);
    }
    bars += build.bars.length;
    for (const bar of build.bars) {
      if (!Array.isArray(bar.skills) || bar.skills.length !== 8) fail(`技能栏槽数无效 ${build.id}`);
      if (bar.code) {
        const parsed = decodeSkillTemplate(bar.code);
        if (!parsed || parsed.skillIds.some((id, position) => id !== bar.skills[position].gameId)) {
          fail('技能模板与技能栏不一致 ' + build.id);
        }
      }
      for (const slot of bar.skills) {
        if (slot.gameId === 0 && !slot.skillId && !slot.variantId && !slot.replacement) continue;
        if (slot.replacement) {
          const { pageid, revid, revisionUrl, description, parent } = slot.replacement;
          if (!Number.isSafeInteger(pageid) || !parent || parent.gameId !== 2374 || !skillLinkMatches(parent) ||
              slot.gameId !== undefined || slot.skillId || slot.variantId) fail(`变身技能身份无效 ${build.id} · ${slot.name}`);
          if (!replacementPages.has(pageid)) replacementPages.set(pageid, await read(path.join(directory, 'data/wiki/pages', pageid + '.json')));
          const fixed = replacementPages.get(pageid);
          const expectedUrl = 'https://wiki.guildwars.com/index.php?title=' + encodeURIComponent(slot.name) + '&oldid=' + revid;
          if (fixed.pageid !== pageid || fixed.title !== slot.name || fixed.revid !== revid ||
              fixed.revisionUrl !== revisionUrl || revisionUrl !== expectedUrl ||
              createHash('sha1').update(fixed.wikitext).digest('hex') !== fixed.sha1 ||
              !fixed.wikitext.includes('[[Ursan Blessing]]') || !description || skillFacts(fixed)?.description !== description) {
            fail(`变身技能修订无效 ${build.id} · ${slot.name}`);
          }
          replacementLinked++;
        } else {
          if (!skillLinkMatches(slot)) fail(`技能身份无效 ${build.id} · ${slot.name}`);
          linked++;
        }
      }
    }
  }
  const expected = { pages: pages.size, builds: identities.size, redirects: redirects.length, bars, linked, replacementLinked };
  for (const [name, value] of Object.entries(expected)) {
    if (catalog.coverage[name] !== value) fail(`覆盖统计不一致 ${name}`);
  }
  if (!catalog.coverage.unresolved || Object.keys(catalog.coverage.unresolved).length) fail('仍有未关联技能槽');
  const localizedFields = validateBuildLanguagePack(catalog, translation, createHash('sha256').update(raw).digest('hex')).length;
  return { ...expected, localizedFields };
}
