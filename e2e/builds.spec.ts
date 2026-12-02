/**
 * [INPUT]: 依赖生产 Web 构建、固定 PvX 修订、繁中译文和本地技能库。
 * [OUTPUT]: 验证双语阅读、校对状态、英文回退、技能身份、模板和离线重读。
 * [POS]: Build 功能的真实浏览器验收。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import { expect, test } from '@playwright/test';
import { selectOption } from './select';

const cavesTitle = 'A/D Bloodstone Caves Runner';
const cavesId = 'pvx:102956';

test('opens a PvX guide, follows a skill, and finds builds using it', async ({ page, context }, testInfo) => {
  test.setTimeout(90_000);
  await context.addInitScript(() => localStorage.setItem('mappingout.locale', 'en'));
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  await page.getByRole('button', { name: 'Build', exact: true }).click();
  const search = page.getByRole('textbox', { name: 'Search builds' });
  await search.fill(cavesTitle);
  await page.locator('.build-result').filter({ hasText: cavesTitle }).first().click();
  const article = page.locator('.build-article');
  await expect(article.getByRole('heading', { name: cavesTitle, exact: true })).toBeVisible();
  await expect(article.getByRole('heading', { name: 'Equipment', exact: true })).toBeVisible();
  await expect(article.getByRole('link', { name: 'View revision' })).toHaveAttribute('href', /1285254/);
  await expect(article.locator('.build-slots').first().locator('li')).toHaveCount(8);
  await article.getByRole('button', { name: 'Copy build link' }).click();
  const copiedUrl = new URL(await page.evaluate(() => navigator.clipboard.readText()));
  expect(copiedUrl.searchParams.get('build')).toBe(new URL(page.url()).searchParams.get('build'));
  expect(copiedUrl.searchParams.get('bq')).toBeNull();
  const templateButton = article.getByRole('button', { name: /^Copy skill template / }).first();
  const code = await templateButton.locator('code').textContent();
  await templateButton.click();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(code);

  const skill = article.getByRole('button', { name: 'Shadow Form', exact: true }).first();
  await expect(skill.locator('img')).toBeVisible({ timeout: 25_000 });
  await page.screenshot({ path: testInfo.outputPath('build-desktop.png'), animations: 'disabled' });
  await skill.click();
  await expect(page.getByRole('heading', { name: 'Shadow Form', exact: true })).toBeVisible({ timeout: 25_000 });
  expect(new URL(page.url()).searchParams.get('sVersion')).toMatch(/^skill-version:gww:/);
  await page.getByRole('button', { name: 'Back to build' }).click();
  await expect(article.getByRole('heading', { name: cavesTitle, exact: true })).toBeVisible();
  await article.getByRole('button', { name: 'Shadow Form', exact: true }).first().click();
  await page.getByRole('button', { name: 'Find builds using this skill' }).click();
  await expect(page.locator('.build-skill-context')).toContainText('Shadow Form');
  await expect(page.locator('.build-result').filter({ hasText: cavesTitle }).first()).toBeVisible();
  await selectOption(page.getByRole('combobox', { name: 'Build mode' }), 'pve');
  await expect(page.locator('.build-result').filter({ hasText: cavesTitle }).first()).toBeVisible();
});

test('loads redirected builds and expands encoded and transcluded team variants', async ({ page, context }) => {
  await context.addInitScript(() => localStorage.setItem('mappingout.locale', 'en'));
  await page.goto('/?view=builds&build=pvx%3A111825');
  await expect(page.locator('#build-title')).toHaveText('Team - 7 Hero Knockdown Way', { timeout: 25_000 });
  await page.goto('/?view=builds&build=pvx%3A94559');
  const article = page.locator('.build-article');
  await expect(article).toContainText('Team - 1 Hero EoE Raptor Farmers');
  await expect(article.locator('.build-bar-title').filter({ hasText: /^[A-Za-z]+\/W Raptor Farmer$/ })).toHaveCount(7);
  await expect(article).not.toContainText('[build;');
  await page.goto('/?view=builds&build=pvx%3A111701');
  await expect(article.getByRole('heading', { name: 'Blood is Power', exact: true })).toBeVisible();
  await expect(article.getByRole('heading', { name: 'Communing Prot', exact: true })).toBeVisible();
  await expect(article.locator('.build-bar')).toHaveCount(14);
  await expect(article).not.toContainText('User:Krschkr/Templates');
});

test('reads all Ursan replacement skills offline and opens their parent skill', async ({ page, context }) => {
  test.setTimeout(90_000);
  await context.addInitScript(() => localStorage.setItem('mappingout.locale', 'en'));
  await page.goto('/?view=builds&build=pvx%3A36149');
  await expect(page.locator('#build-title')).toHaveText('Team - General Ursanway');
  await page.waitForFunction(async () => {
    if (!navigator.serviceWorker.controller) return false;
    const paths = ['/data/builds.json', '/data/skills.json', '/data/i18n/en/skills.json', '/data/i18n/zh-TW/skills.json'];
    return (await Promise.all(paths.map(path => caches.match(new URL(path, location.href))))).every(Boolean);
  });
  await context.setOffline(true);
  await page.reload();

  const article = page.locator('.build-article');
  for (const [name, revision, phrase] of [
    ['Ursan Strike', 2630190, 'slashing damage'],
    ['Ursan Rage', 2630189, 'knocked down'],
    ['Ursan Roar', 2741877, 'Weakened'],
    ['Ursan Force', 2691207, 'wooden barricades'],
    ['Totem of Man', 2684373, 'aspect returns to normal'],
  ] as const) {
    const slot = article.getByRole('button', { name, exact: true });
    await slot.click();
    await expect(slot).toHaveAttribute('aria-expanded', 'true');
    const detail = article.getByRole('region', { name });
    await expect(detail).toContainText(phrase);
    await expect(detail.getByRole('link', { name: 'View revision' })).toHaveAttribute('href', new RegExp('oldid=' + revision + '$'));
  }
  await context.setOffline(false);
  await article.getByRole('button', { name: 'Open transformation skill' }).click();
  await expect(page.getByRole('heading', { name: 'Ursan Blessing', exact: true })).toBeVisible();
  expect(new URL(page.url()).searchParams.get('sVersion')).toBe('skill-version:gww:58325');
  await page.getByRole('button', { name: 'Back to build' }).click();
  await expect(page.locator('#build-title')).toHaveText('Team - General Ursanway');
});

test('keeps a visited build and skill icons readable offline on a narrow screen', async ({ page, context }, testInfo) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 880 });
  await page.goto('/?view=builds');
  await page.getByRole('textbox', { name: '搜尋 Build' }).fill(cavesTitle);
  await page.locator('.build-result[data-build-id="pvx:102956"]').click();
  const article = page.locator('.build-article');
  await expect(article.getByRole('heading', { name: '裝備', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Build 目錄' })).toBeVisible();
  await expect(page.locator('.build-directory')).toBeHidden();
  await expect.poll(() => article.locator('.build-slot img').first().evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await page.screenshot({ path: testInfo.outputPath('build-mobile.png'), animations: 'disabled' });
  await page.waitForFunction(async () => {
    const image = document.querySelector<HTMLImageElement>('.build-slot img');
    if (!image || !navigator.serviceWorker.controller) return false;
    return (await Promise.all(['/data/builds.json', '/data/i18n/zh-TW/builds.json', '/data/skills.json', image.src]
      .map(path => caches.match(new URL(path, location.href))))).every(Boolean);
  });
  await context.setOffline(true);
  await page.reload();
  await expect(article.getByRole('heading', { name: '裝備', exact: true })).toBeVisible();
  await article.getByRole('button', { name: '閱讀英文原文', exact: true }).click();
  await expect(article.getByRole('heading', { name: cavesTitle, exact: true })).toBeVisible();
  await expect(article.getByRole('heading', { name: 'Equipment', exact: true })).toBeVisible();
  await expect.poll(() => article.locator('.build-slot img').first().evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
});

test('reads the Traditional Chinese guide and English original without changing its build or skill identity', async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto('/?view=builds&build=' + encodeURIComponent(cavesId));
  const article = page.locator('.build-article');
  await expect(article.getByRole('heading', { name: '裝備', exact: true })).toHaveAttribute('lang', 'zh-TW');
  await expect(article.getByText('繁體譯文已對照英文修訂校對。')).toBeVisible();
  await expect(article.locator('.build-prose[lang="zh-TW"]').first()).toContainText(/\p{Script=Han}/u);
  const title = article.locator('#build-title');
  await expect(title).toContainText(/\p{Script=Han}/u);
  const chineseTitle = (await title.textContent())!;
  const search = page.getByRole('textbox', { name: '搜尋 Build' });
  const result = page.locator('.build-result[data-build-id="pvx:102956"]');
  await search.fill(chineseTitle);
  await expect(result).toBeVisible();
  await search.fill(cavesTitle);
  await result.click();

  const guideUrl = page.url();
  await article.getByRole('button', { name: '閱讀英文原文', exact: true }).click();
  await expect(title).toHaveText(cavesTitle);
  await expect(article.getByRole('heading', { name: 'Equipment', exact: true })).toHaveAttribute('lang', 'en');
  await expect(page).toHaveURL(guideUrl);
  await article.getByRole('button', { name: '閱讀中文攻略', exact: true }).click();
  await expect(title).toHaveText(chineseTitle);
  await selectOption(page.getByLabel('Language / 語言'), 'en');
  await expect(title).toHaveText(cavesTitle);
  await expect(page).toHaveURL(guideUrl);
  await selectOption(page.getByLabel('Language / 語言'), 'zh-TW');
  await expect(title).toHaveText(chineseTitle);
  await article.getByRole('button', { name: '閱讀英文原文', exact: true }).click();
  await article.locator('.build-slot').getByText('Shadow Form', { exact: true }).first().click();
  await expect(page).toHaveURL(/sVersion=skill-version%3Agww%3A4422/);
});

test('keeps the pending status for a legacy Traditional Chinese pack', async ({ page, context }) => {
  await context.route('**/data/i18n/zh-TW/builds.json', async route => {
    const response = await route.fetch();
    const legacyPack = await response.json();
    delete legacyPack.reviewedBuildIds;
    await route.fulfill({ response, json: legacyPack });
  });
  await page.goto('/?view=builds&build=' + encodeURIComponent(cavesId));
  const article = page.locator('.build-article');
  await expect(article.getByText('繁體譯文由機器輔助翻譯，待校對。')).toBeVisible();
  await expect(article.getByRole('button', { name: '閱讀英文原文', exact: true })).toBeVisible();
});

test('opens the fixed English guide when the Traditional Chinese pack is unavailable', async ({ page, context }) => {
  await context.route('**/data/i18n/zh-TW/builds.json', route => route.fulfill({ status: 404 }));
  await page.goto('/?view=builds&build=' + encodeURIComponent(cavesId));
  const article = page.locator('.build-article');
  await expect(article.getByRole('heading', { name: cavesTitle, exact: true })).toHaveAttribute('lang', 'en');
  await expect(article.getByText('繁體中文譯文暫無法載入，目前顯示英文原文。')).toBeVisible();
  await expect(article.getByRole('button', { name: '閱讀英文原文', exact: true })).toHaveCount(0);
});
