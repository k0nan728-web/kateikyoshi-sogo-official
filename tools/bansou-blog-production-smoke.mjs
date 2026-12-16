import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';

const base = (process.env.APP_URL || 'https://kateikyoshi-sogo.com').replace(/\/$/, '');
const articlePath = '/bansou/blog/tsushinsei-tennyu-hennyu-difference/';
const indexPath = '/bansou/blog/';
const articleUrl = 'https://kateikyoshi-sogo.com' + articlePath;
const expectedTitle = '通信制高校の転入学と編入学の違いは？2027年度の手続き・単位・出願時期を解説';
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function fetchPublished(url, validate, label) {
  let last = 'no response';
  for (let attempt = 1; attempt <= 12; attempt++) {
    try {
      const response = await fetch(url, { cache: 'no-store', headers: { 'Cache-Control': 'no-cache' } });
      const body = await response.text();
      last = 'HTTP ' + response.status;
      if (response.ok && validate(body)) return body;
      if (response.ok) last = 'HTTP 200 but expected content not present yet';
    } catch (error) {
      last = String(error);
    }
    console.log(label + ': attempt ' + attempt + '/12 - ' + last);
    await wait(10000);
  }
  throw new Error(label + ' was not confirmed on production: ' + last);
}

const articleHtml = await fetchPublished(
  base + articlePath,
  html => html.includes(expectedTitle) &&
    html.includes('rel="canonical" href="' + articleUrl + '"') &&
    html.includes('"@type":"Article"'),
  'article'
);
const indexHtml = await fetchPublished(
  base + indexPath,
  html => html.includes('tsushinsei-tennyu-hennyu-difference'),
  'blog index'
);
const sitemap = await fetchPublished(
  base + '/sitemap.xml',
  xml => xml.includes('<loc>' + articleUrl + '</loc>'),
  'sitemap'
);

await mkdir('audit-results', { recursive: true });
const browser = await chromium.launch({ headless: true });
const failures = [];
const screenshots = [];
try {
  for (const width of [390, 1366]) {
    const page = await browser.newPage({ viewport: { width, height: width < 600 ? 844 : 900 } });
    const pageErrors = [];
    page.on('pageerror', error => pageErrors.push(error.message));
    const response = await page.goto(base + articlePath, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(500);
    const state = await page.evaluate(() => ({
      title: document.title,
      h1: document.querySelector('h1')?.innerText?.trim() || '',
      canonical: document.querySelector('link[rel="canonical"]')?.href || '',
      articleTextLength: document.querySelector('main article')?.innerText?.length || 0,
      scrollWidth: document.documentElement.scrollWidth,
      viewportWidth: innerWidth,
      articleSchema: [...document.querySelectorAll('script[type="application/ld+json"]')].some(node => {
        try { return JSON.parse(node.textContent)['@type'] === 'Article'; } catch { return false; }
      }),
    }));
    if (!response || response.status() !== 200) failures.push('production article HTTP ' + (response?.status() ?? 'no response'));
    if (state.title !== expectedTitle + '｜進路伴走ゼミナール') failures.push('unexpected production title at ' + width + 'px');
    if (state.h1 !== expectedTitle) failures.push('unexpected production H1 at ' + width + 'px');
    if (state.canonical !== articleUrl) failures.push('incorrect production canonical at ' + width + 'px');
    if (state.articleTextLength < 2500) failures.push('production article body appears incomplete at ' + width + 'px');
    if (state.scrollWidth > width + 1) failures.push('horizontal overflow at ' + width + 'px');
    if (!state.articleSchema) failures.push('Article schema missing at ' + width + 'px');
    if (pageErrors.length) failures.push('production page errors: ' + pageErrors.join('; '));
    const screenshot = 'audit-results/bansou-production-' + width + '.png';
    await page.screenshot({ path: screenshot, fullPage: true });
    screenshots.push(screenshot);
    await page.close();
  }

  const indexPage = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const indexResponse = await indexPage.goto(base + indexPath, { waitUntil: 'domcontentloaded', timeout: 30000 });
  const listing = await indexPage.locator('a[href="' + articlePath + '"]').count();
  if (!indexResponse || indexResponse.status() !== 200) failures.push('production blog index is not HTTP 200');
  if (!listing) failures.push('production blog index does not link to the article');
  await indexPage.screenshot({ path: 'audit-results/bansou-production-index-390.png', fullPage: true });
  await indexPage.close();
} finally {
  await browser.close();
}
const result = {
  base,
  articleUrl,
  articleHtmlConfirmed: articleHtml.includes(expectedTitle),
  indexHtmlConfirmed: indexHtml.includes('tsushinsei-tennyu-hennyu-difference'),
  sitemapConfirmed: sitemap.includes('<loc>' + articleUrl + '</loc>'),
  screenshots,
  failures,
};
await writeFile('audit-results/bansou-production-smoke.json', JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
if (failures.length) process.exitCode = 1;
