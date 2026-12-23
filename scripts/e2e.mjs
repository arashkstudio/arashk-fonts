// Browser tests. `node scripts/e2e.mjs [url]` — without a url it serves dist/ under /arashk-fonts/.
// Needs playwright. E2E_BROWSERS=chromium,firefox,webkit  E2E_OFFLINE=1 skips checks that need the font CDN.
import { createServer } from 'node:http';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import playwright from 'playwright';

const offline = !!process.env.E2E_OFFLINE;
const label = process.argv[2] ? 'live' : 'prebuild';
let url = process.argv[2];
let server;
if (!url) {
  server = createServer(async (req, res) => {
    const file = req.url.split(/[?#]/)[0].replace(/^\/arashk-fonts\//, '') || 'index.html';
    try {
      const body = await readFile(`dist/${file}`);
      res.setHeader('content-type', file.endsWith('.html') ? 'text/html; charset=utf-8' : file.endsWith('.png') ? 'image/png' : 'text/plain');
      res.end(body);
    } catch { res.statusCode = 404; res.end(); }
  });
  await new Promise((r) => server.listen(4173, r));
  url = 'http://localhost:4173/arashk-fonts/';
}

const WIDTHS = [320, 375, 390, 430, 768, 1024, 1280, 1440];
const ROUTES = ['home', 'library', 'categories', 'playground', 'compare', 'font-cairo', 'favorites', 'guide'];
const log = [];
let failed = 0;
const check = (ok, name) => { if (!ok) failed++; log.push(`${ok ? 'PASS' : 'FAIL'} | ${name}`); };

for (const engine of (process.env.E2E_BROWSERS ?? 'chromium').split(',')) {
  const browser = await playwright[engine].launch();
  const open = async (width) => {
    const context = await browser.newContext({ viewport: { width, height: 850 }, reducedMotion: 'reduce' });
    if (offline) await context.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error' && !(offline && /net::|Failed to load/.test(m.text()))) errors.push(m.text()); });
    await page.goto(url, { waitUntil: 'load' });
    return { context, page, errors };
  };
  const go = async (page, route) => { await page.evaluate((r) => { location.hash = r; }, route); await page.waitForTimeout(400); };

  for (const width of WIDTHS) {
    const { context, page, errors } = await open(width);
    const bad = [];
    for (const route of ROUTES) {
      await go(page, route);
      const [scroll, headings] = await page.evaluate(() => [document.documentElement.scrollWidth, document.querySelectorAll('h1').length]);
      if (scroll > width || headings !== 1) bad.push(`${route}:${scroll}px,h1=${headings}`);
    }
    check(!bad.length, `${engine} ${width}px layout on all pages ${bad.join(' ')}`);
    check(!errors.length, `${engine} ${width}px no console errors ${errors.slice(0, 3).join(' / ')}`);
    await context.close();
  }

  for (const width of [390, 1440]) {
    const { context, page, errors } = await open(width);
    const t = (ok, name) => check(ok, `${engine} ${width}px ${name}`);
    const cards = () => page.locator('.card').count();
    try {
      if (width < 1100) await page.click('.menu-btn');
      await page.click('#nav a[href="#library"]');
      await page.waitForSelector('.toolbar');
      t((await cards()) === 12, 'navigation and library load');
      await page.fill('.toolbar input', 'وزير');
      t((await cards()) === 1, 'search with Arabic yeh');
      await page.fill('.toolbar input', '');
      if (width <= 700) await page.click('.filter-toggle');
      await page.locator('#filters select').nth(0).selectOption('formal');
      t((await page.innerText('.result-count')).startsWith('۷'), 'category filter');
      await page.locator('#filters select').nth(0).selectOption('');
      await page.locator('#filters select').nth(4).selectOption('recent');
      t((await page.locator('.card h3').first().innerText()) === 'Firjar', 'sorting');
      while (await page.locator('.center .btn').count()) await page.click('.center .btn');
      const links = await page.locator('.card-actions a.primary').evaluateAll((a) => a.map((x) => x.href));
      t(links.length === 55 && new Set(links).size === 55 && links.filter((l) => l.startsWith('https://fonts.google.com/specimen/')).length === 54 && links.includes('https://github.com/google/fonts/tree/main/ofl/thabit'), '55 unique download links');
      await page.click('[aria-label="نمایش فهرستی"]');
      await page.locator('.card .fav').first().click();
      await page.reload();
      await go(page, 'favorites');
      t((await cards()) === 1, 'favorite survives reload');
      await page.locator('.card .fav').click();
      t((await page.locator('.empty').count()) === 1, 'favorite removal');
      await go(page, 'compare');
      await page.click('.compare-bar .btn');
      await page.click('.compare-bar .btn');
      t((await page.locator('.column').count()) === 4, 'compare four');
      await page.locator('.column header .icon-btn').first().click();
      t((await page.locator('.column').count()) === 3, 'compare remove');
      await go(page, 'playground');
      await page.fill('.panel textarea', 'گچ‌پژ کی ۱۲۳');
      await page.locator('.panel select').nth(0).selectOption('cairo');
      await page.locator('.panel select').nth(1).selectOption('900');
      t((await page.locator('.canvas-text').evaluate((e) => getComputedStyle(e).fontWeight)) === '900' && (await page.innerText('.canvas-text')).includes('گچ'), 'playground text and weight');
      await page.click('[aria-label="تغییر به پوستهٔ روشن"]');
      await page.reload();
      t((await page.evaluate(() => document.documentElement.dataset.theme)) === 'light', 'theme survives reload');
      await page.goto(`${url}#font-lalezar`);
      await page.reload();
      t((await page.innerText('h1')) === 'Lalezar', 'deep link');

      if (!offline && width === 1440) {
        await go(page, 'playground');
        const ids = await page.locator('.panel select').nth(0).locator('option').evaluateAll((o) => o.map((x) => x.value));
        const broken = [];
        for (const id of ids) {
          await page.locator('.panel select').nth(0).selectOption(id);
          const ok = await page.waitForSelector('.canvas-text.ready', { timeout: 30000 }).then(() => true, () => false);
          if (!ok) broken.push(id);
        }
        t(ids.length === 55 && !broken.length, `all 55 families render ${broken.join(' ')}`);
      }
    } catch (e) { t(false, `flow stopped: ${e.message.split('\n')[0]}`); }
    t(!errors.length, `no errors during flows ${errors.slice(0, 3).join(' / ')}`);
    await context.close();
  }

  if (label === 'live') {
    const context = await browser.newContext();
    for (const file of ['', 'sitemap.xml', 'robots.txt', 'og.png']) {
      const res = await context.request.get(url + file);
      check(res.status() === 200, `${engine} GET /${file} -> ${res.status()}`);
    }
    const page = await context.newPage();
    await page.goto(url);
    const meta = await page.evaluate(() => [document.querySelector('link[rel=canonical]')?.href, document.querySelector('meta[property="og:image"]')?.content]);
    check(meta[0] === url && meta[1] === `${url}og.png`, `${engine} canonical and social image ${meta.join(' ')}`);
    await context.close();
  }
  await browser.close();
}

server?.close();
log.push(`${failed ? 'FAILED' : 'OK'}: ${failed} failing of ${log.length}${offline ? ' (offline mode)' : ''}`);
console.log(log.join('\n'));
await mkdir('report', { recursive: true });
await writeFile(`report/e2e-${label}.txt`, log.join('\n') + '\n');
process.exit(failed ? 1 : 0);
