import { chromium, webkit } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';

const base = process.env.APP_URL || 'http://127.0.0.1:4173';
const articlePath = '/bansou/blog/futoukou-winter-break-study-plan/';
const articleUrl = 'https://kateikyoshi-sogo.com' + articlePath;
const routes = [
  { path: '/bansou/blog/', type: 'index' },
  { path: articlePath, type: 'article' },
  { path: '/bansou/blog/tsushinsei-tennyu-hennyu-difference/', type: 'article' },
  { path: '/bansou/blog/tsushinsei-support-school-checkpoints/', type: 'article' },
];
const widths = [320, 390, 414, 768, 1024, 1366, 1920];
const out = 'audit-results';
await mkdir(out, { recursive: true });
const results = [];
const failures = [];

const sitemapResponse = await fetch(base + '/sitemap.xml');
if (!sitemapResponse.ok) failures.push('sitemap: HTTP ' + sitemapResponse.status);
const sitemap = await sitemapResponse.text();
if (!sitemap.includes('<loc>' + articleUrl + '</loc>')) failures.push('sitemap: new article URL missing');

for (const [engine, type] of Object.entries({ chromium, webkit })) {
  const browser = await type.launch();
  try {
    for (const route of routes) {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      const pageErrors = [];
      page.on('pageerror', error => pageErrors.push(error.message));
      try {
        const response = await page.goto(base + route.path, { waitUntil: 'networkidle' });
        if (!response || response.status() !== 200) {
          failures.push(route.path + ': HTTP ' + (response?.status() ?? 'no response') + ' (' + engine + ')');
          continue;
        }
        await page.evaluate(() => document.fonts.ready);
        const meta = await page.evaluate(() => ({
          title: document.title,
          description: document.querySelector('meta[name="description"]')?.content || '',
          canonical: document.querySelector('link[rel="canonical"]')?.href || '',
          h1: document.querySelectorAll('h1').length,
          bodyText: document.querySelector('main')?.innerText || '',
          schemas: [...document.querySelectorAll('script[type="application/ld+json"]')].map(node => {
            try { return JSON.parse(node.textContent); } catch { return null; }
          }).filter(Boolean),
          links: [...document.querySelectorAll('a[href]')].map(a => a.href),
          badAnchors: [...document.querySelectorAll('a[href^="#"]')]
            .map(a => a.getAttribute('href'))
            .filter(href => href.length > 1 && !document.getElementById(decodeURIComponent(href.slice(1)))),
        }));
        if (!meta.title) failures.push(route.path + ': missing title (' + engine + ')');
        if (meta.description.length < 50) failures.push(route.path + ': missing/short description (' + engine + ')');
        if (meta.canonical !== 'https://kateikyoshi-sogo.com' + route.path) failures.push(route.path + ': incorrect canonical (' + engine + ')');
        if (meta.h1 !== 1) failures.push(route.path + ': expected one H1, got ' + meta.h1 + ' (' + engine + ')');
        if (meta.badAnchors.length) failures.push(route.path + ': broken in-page anchors (' + engine + ')');
        if (route.type === 'article') {
          if (meta.bodyText.length < 2500) failures.push('article body appears incomplete (' + engine + ')');
          if (!meta.schemas.some(schema => schema['@type'] === 'Article')) failures.push('article schema missing/invalid (' + engine + ')');
          if (!meta.schemas.some(schema => schema['@type'] === 'FAQPage')) failures.push('FAQ schema missing/invalid (' + engine + ')');
          if (!meta.links.includes(new URL('/bansou/', base).href)) failures.push('article missing service-page link (' + engine + ')');
          if (!meta.links.some(link => link.includes('/contact/?brand=bansou'))) failures.push('article missing consultation link (' + engine + ')');
        } else {
          if (!meta.schemas.some(schema => schema['@type'] === 'Blog')) failures.push('blog schema missing/invalid (' + engine + ')');
          if (!meta.links.includes(new URL(articlePath, base).href)) failures.push('blog index missing new article link (' + engine + ')');
        }

        const internalTargets = [...new Set(meta.links.map(href => {
          const url = new URL(href);
          return url.origin === new URL(base).origin ? url.origin + url.pathname + url.search : null;
        }).filter(Boolean))];
        for (const target of internalTargets) {
          const linkResponse = await page.request.get(target);
          if (!linkResponse.ok()) failures.push(route.path + ': internal link HTTP ' + linkResponse.status() + ' ' + target);
        }

        for (const width of widths) {
          await page.setViewportSize({ width, height: width < 600 ? 844 : 900 });
          await page.waitForTimeout(80);
          const state = await page.evaluate(() => ({
            width: innerWidth,
            scrollWidth: document.documentElement.scrollWidth,
            badImages: [...document.images].filter(img => img.complete && img.naturalWidth === 0).map(img => img.src),
            mainOverflow: [...document.querySelectorAll('main *')].filter(el => {
              const rect = el.getBoundingClientRect();
              return rect.width > 0 && (rect.left < -1 || rect.right > innerWidth + 1);
            }).slice(0, 8).map(el => ({ tag: el.tagName, className: String(el.className), text: el.textContent?.trim().slice(0, 60) })),
          }));
          if (state.scrollWidth > width + 1) failures.push(route.path + ': horizontal page overflow at ' + width + 'px (' + engine + ')');
          if (state.badImages.length) failures.push(route.path + ': broken image at ' + width + 'px (' + engine + ')');
          if (state.mainOverflow.length) failures.push(route.path + ': element overflow at ' + width + 'px (' + engine + ')');
          results.push({ engine, route: route.path, width, ...state, pageErrors });
          if ([390, 1366].includes(width)) {
            await page.screenshot({
              path: out + '/bansou-blog-' + route.type + '-' + engine + '-' + width + '.png',
              fullPage: true,
            });
          }
        }
        if (pageErrors.length) failures.push(route.path + ': page errors (' + engine + '): ' + pageErrors.join('; '));
      } catch (error) {
        failures.push(route.path + ' (' + engine + '): ' + String(error));
      } finally {
        await context.close();
      }
    }
  } finally {
    await browser.close();
  }
}
await writeFile(out + '/bansou-blog-matrix.json', JSON.stringify({ results, failures }, null, 2));
console.log(JSON.stringify({ checks: results.length, failures }, null, 2));
if (failures.length) process.exitCode = 1;
