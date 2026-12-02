/**
 * [INPUT]: 通过共用 Wiki 客户端读取 PvXwiki 的 Build 与 Archive 命名空间。
 * [OUTPUT]: 保存两套命名空间的页面、固定修订、引用模板展开及授权声明。
 * [POS]: Build 资料的网络采集入口，供离线编译复用。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { api, evidenceDir } from '../lib/client.mjs';
import { templates } from '../lib/wikitext.mjs';

const site = 'https://gwpvx.fandom.com';
const endpoint = `${site}/api.php`;
const namespaceNames = ['Build', 'Archive'];
const batchSize = 30;
const licenseUrl = 'https://creativecommons.org/licenses/by-nc-sa/2.5/';
const copyrightTitle = 'PvXwiki:Copyrights';
const expansionTitles = ['Build', 'Info', 'MeleeTeamBackline', 'MeleeTeamUsage']
  .map(name => `User:Krschkr/Templates/${name}`);
const expansionNames = new Set(expansionTitles.map(title => title.toLowerCase()));

async function discover(namespace) {
  const inventory = [];
  let continuation;
  do {
    const response = await api({
      action: 'query', list: 'allpages', apnamespace: namespace,
      aplimit: 'max', ...continuation,
    }, endpoint);
    inventory.push(...response.query.allpages);
    continuation = response.continue;
  } while (continuation);
  return inventory;
}

async function fetchRevisions(batch) {
  const response = await api({
    action: 'query', pageids: batch.map(page => page.pageid).join('|'),
    prop: 'revisions|info', rvprop: 'ids|timestamp|sha1|content', rvslots: 'main',
  }, endpoint);
  const result = new Map(response.query.pages.map(page => [page.pageid, page]));
  return batch.map(entry => {
    const page = result.get(entry.pageid);
    const revision = page?.revisions?.[0];
    if (page?.title !== entry.title || page.ns !== entry.ns || !revision?.revid ||
        !revision.sha1 || typeof revision.slots?.main?.content !== 'string') {
      throw new Error(`Missing PvXwiki revision or changed page identity: ${entry.title}`);
    }
    return page;
  });
}

async function fetchExpansions(pages) {
  const findCalls = text => templates(text).filter(template => expansionNames.has(template.name.toLowerCase()));
  const inputs = pages.flatMap(page => findCalls(page.revisions[0].slots.main.content).map(template => ({ page, template })));
  if (!inputs.length) return {};

  const { query: { pages: support } } = await api({
    action: 'query', titles: expansionTitles.join('|'), prop: 'revisions', rvprop: 'ids|timestamp|sha1',
  }, endpoint);
  const sourceByTitle = new Map(support.map(page => [page.title.toLowerCase(), page]));
  const expansions = {};
  const captured = new Set();
  for (const { page, template } of inputs) {
    const key = `${page.pageid}:${template.raw}`;
    if (captured.has(key)) continue;
    captured.add(key);
    const revision = page.revisions[0];
    const source = sourceByTitle.get(template.name.toLowerCase());
    const dependency = source?.revisions?.[0];
    if (!dependency?.revid || !dependency.sha1) throw new Error(`Missing PvXwiki support revision: ${template.name}`);
    const result = await api({
      action: 'expandtemplates', title: page.title, revid: revision.revid,
      text: template.raw, prop: 'wikitext',
    }, endpoint);
    const expanded = result.expandtemplates?.wikitext;
    if (!expanded?.trim() || expanded.includes('class="error"')) {
      throw new Error(`Could not expand PvXwiki template: ${page.title}/${template.name}`);
    }
    (expansions[page.pageid] ??= []).push({
      raw: template.raw, expanded, sourceRevid: revision.revid,
      reference: { title: source.title, pageid: source.pageid, revid: dependency.revid,
        timestamp: dependency.timestamp, sha1: dependency.sha1 },
    });
    inputs.push(...findCalls(expanded).map(nested => ({ page, template: nested })));
  }
  console.log(`PvXwiki expanded templates: ${captured.size}`);
  return expansions;
}

const { query: siteInfo } = await api({
  action: 'query', meta: 'siteinfo', siprop: 'general|namespaces|rightsinfo',
}, endpoint);
const license = { ...siteInfo.rightsinfo, deedUrl: licenseUrl };
if (siteInfo.general.server !== site || license.text !== 'CC BY-NC-SA 2.5' || !license.url) {
  throw new Error('PvXwiki origin or license changed');
}
const { query: { pages: [copyrights] } } = await api({
  action: 'query', titles: copyrightTitle, prop: 'revisions',
  rvprop: 'ids|timestamp|sha1|content', rvslots: 'main',
}, endpoint);
const copyright = copyrights?.revisions?.[0];
if (!copyright?.slots?.main?.content.includes(licenseUrl)) {
  throw new Error(`PvXwiki copyright policy no longer declares ${licenseUrl}`);
}
license.copyright = {
  title: copyrightTitle,
  pageid: copyrights.pageid,
  revid: copyright.revid,
  timestamp: copyright.timestamp,
  sha1: copyright.sha1,
  revisionUrl: `${site}/wiki/${copyrightTitle}?oldid=${copyright.revid}`,
  wikitext: copyright.slots.main.content,
};
const namespaces = {};
const pages = [];
for (const name of namespaceNames) {
  const match = Object.values(siteInfo.namespaces).find(namespace => namespace.canonical === name);
  if (!match) throw new Error(`Missing PvXwiki namespace: ${name}`);
  const inventory = await discover(match.id);
  if (!inventory.length || new Set(inventory.map(page => page.pageid)).size !== inventory.length) {
    throw new Error(`Invalid PvXwiki inventory: ${name}`);
  }
  namespaces[name] = { id: match.id, count: inventory.length };
  for (let offset = 0; offset < inventory.length; offset += batchSize) {
    pages.push(...await fetchRevisions(inventory.slice(offset, offset + batchSize)));
  }
  console.log(`PvXwiki ${name}: ${inventory.length} pages`);
}

const expansions = await fetchExpansions(pages);
const snapshot = { format: 1, site, license, retrievedAt: new Date().toISOString(), namespaces, expansions };
const output = path.join(evidenceDir, 'pvx-builds.json');
const temporary = `${output}.${process.pid}.tmp`;
const header = JSON.stringify(snapshot);
const body = `${header.slice(0, -1)},"pages":[\n${pages.map(page => JSON.stringify(page)).join(',\n')}\n]}\n`;
try {
  await fs.writeFile(temporary, body, 'utf8');
  await fs.rename(temporary, output);
} finally {
  await fs.rm(temporary, { force: true });
}
