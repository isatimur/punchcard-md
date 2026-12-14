// Build the website assets from the real engine. Never hand-draw a sample.
//   site/examples/<example>-<theme>.html  every example in every theme
//   site/shots/<theme>.jpg                 a screenshot of the first example per theme
//   site/sitemap.xml                       the home page plus every example page
// Run: npm run site            (shots need Playwright and skill-kit; skip them with --no-shots)
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderCard } from '../skills/punchcard-md/scripts/lib/render.mjs';
import { validate } from '../skills/punchcard-md/scripts/lib/validate.mjs';
import { THEME_IDS } from '../skills/punchcard-md/scripts/themes/index.mjs';

const SITE_URL = 'https://isatimur.github.io/punchcard-md/';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(root, 'site');
const exDir = path.join(site, 'examples');
const shotDir = path.join(site, 'shots');
rmSync(exDir, { recursive: true, force: true });
for (const d of [exDir, shotDir]) mkdirSync(d, { recursive: true });

const examples = readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json')).sort();
const pages = [];
for (const file of examples) {
  const name = path.basename(file, '.json');
  const doc = JSON.parse(readFileSync(path.join(root, 'examples', file), 'utf8'));
  const { errors } = validate(doc);
  if (errors.length) throw new Error(`${file}: ${errors.join('; ')}`);
  for (const theme of THEME_IDS) {
    const out = path.join(exDir, `${name}-${theme}.html`);
    writeFileSync(out, renderCard(doc, { theme }));
    pages.push({ out, name, theme });
  }
}
console.log(`rendered ${pages.length} pages into site/examples/`);

const today = new Date().toISOString().slice(0, 10);
const urls = [`  <url><loc>${SITE_URL}</loc><lastmod>${today}</lastmod></url>`]
  .concat(pages.map((p) => `  <url><loc>${SITE_URL}examples/${path.basename(p.out)}</loc></url>`));
writeFileSync(
  path.join(site, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
);
console.log(`wrote site/sitemap.xml: ${urls.length} URLs`);

if (!process.argv.includes('--no-shots')) {
  const { withBrowser } = await import('skill-kit');
  const { renderPreview } = await import('../skills/punchcard-md/scripts/lib/render.mjs');
  const tmp = path.join(root, '.cache', 'site-build');
  mkdirSync(tmp, { recursive: true });
  const first = JSON.parse(readFileSync(path.join(root, 'examples', examples[0]), 'utf8'));
  const firstName = path.basename(examples[0], '.json');
  await withBrowser(async ({ page, open }) => {
    // The hero: the first sheet of the first example, front page.
    await open(path.join(exDir, `${firstName}-roast.html`));
    await (await page.$('.sheet.front')).screenshot({ path: path.join(shotDir, 'sheet.jpg'), type: 'jpeg', quality: 84 });
    console.log('shot site/shots/sheet.jpg');
    // Each theme: a front and a back, side by side, with the first example.
    for (const theme of THEME_IDS) {
      const file = path.join(tmp, `${theme}.html`);
      writeFileSync(file, renderPreview(first, { themes: [theme] }));
      await open(file);
      const fit = await page.evaluate(() => document.documentElement.dataset.fit);
      if (fit !== 'ok') throw new Error(`${theme}: the text does not fit the card`);
      await (await page.$('.pair')).screenshot({ path: path.join(shotDir, `${theme}.jpg`), type: 'jpeg', quality: 88 });
      console.log(`shot site/shots/${theme}.jpg`);
    }
  }, { viewport: { width: 1100, height: 1000 }, deviceScaleFactor: 2 });
}
