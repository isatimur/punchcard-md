// Render a punch card document to one self-contained, print-ready HTML file.
// The file holds sheets in pairs: a front page, then a back page for the same cards.
// On the back page every row is mirrored left to right, so a long-edge flip
// (the usual duplex setting) lines each back up with its front.

import { esc, langDir, notesToHtml } from './text.mjs';
import { PAPERS, SIZES, DEFAULT_PAPER, DEFAULT_SIZE, BLEED, layout } from './papers.mjs';
import { iconSvg, DEFAULT_ICON } from './icons.mjs';
import { THEMES, THEME_IDS, DEFAULT_THEME } from '../themes/index.mjs';

const BASE_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact;-webkit-text-size-adjust:100%}
body{background:#d9d7d2;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;padding:32px 16px;display:flex;flex-direction:column;align-items:center;gap:36px}
.sheetbox{display:flex;flex-direction:column;gap:10px;align-items:flex-start}
.cap{font:500 13px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;color:#4a4843}
.sheet{position:relative;flex:none;background:#fff;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,.12),0 14px 34px rgba(0,0,0,.16)}
.marks{position:absolute;left:0;top:0;pointer-events:none}
.pos{position:absolute}
.face{position:relative;width:calc(var(--cw) + 2*var(--bl));height:calc(var(--ch) + 2*var(--bl));overflow:hidden;flex:none}
.trim{position:absolute;left:var(--bl);top:var(--bl);width:var(--cw);height:var(--ch);display:flex;flex-direction:column;overflow:hidden;isolation:isolate;
  padding:calc(var(--k)*4.2mm) calc(var(--k)*5mm);font-size:calc(var(--k)*10pt*var(--scale,1));overflow-wrap:anywhere}
.hd{flex:none;display:flex;align-items:center;gap:.7em}
.mark{flex:none;display:grid;place-items:center;width:3.1em;height:3.1em;line-height:1}
.mark .ico{width:100%;height:100%}
.mark .txt{font-size:1.5em;font-weight:700}
.nm{min-width:0}
.face.back .biz{font-size:1.2em}
.face.back .hd{margin-bottom:0}
.biz{line-height:1.05}
.sub{margin-top:.25em}
.stamps{list-style:none;flex:none;display:grid;grid-template-columns:repeat(var(--cols),var(--d));gap:var(--g);justify-content:space-between;align-content:center;margin:calc(var(--k)*2mm) 0 calc(var(--k)*1.2mm)}
.slot{position:relative;display:grid;place-items:center;width:var(--d);height:var(--d);border-radius:50%}
.slot .ico{width:56%;height:56%;opacity:.3}
.slot .txt{font-size:calc(var(--d)*.5);font-weight:700;opacity:.3;line-height:1}
.slot.gift .ico,.slot.gift .txt{opacity:1}
.slot.on .ico,.slot.on .txt{display:none}
.slot.on::after{content:"";position:absolute;inset:18%;border-radius:50%}
.reward{flex:none}
.rowend{flex:none;margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;gap:1em}
.serial{font-variant-numeric:tabular-nums;white-space:nowrap}
.backtext{flex:1 1 auto;min-height:0;overflow:hidden;margin-top:calc(var(--k)*2.2mm)}
.backtext p+p,.backtext p+ul,.backtext ul+p{margin-top:.5em}
.backtext ul{list-style:none}
.backtext li{position:relative;padding-inline-start:1.1em}
.backtext li::before{content:"–";position:absolute;inset-inline-start:0}
.terms{flex:none;margin-top:calc(var(--k)*1.6mm)}
.pair{display:flex;gap:28px;flex-wrap:wrap;justify-content:center}
.preview{display:flex;flex-direction:column;align-items:center;gap:12px}
.preview figcaption{font:500 14px/1.3 system-ui,-apple-system,"Segoe UI",sans-serif;color:#26282c}
.preview figcaption span{color:#5f6368;font-weight:400}
.preview .face{box-shadow:0 1px 3px rgba(0,0,0,.14),0 12px 28px rgba(0,0,0,.16)}
@media print{
  body{background:none;padding:0;display:block;width:var(--page-w)}
  .cap{display:none}
  .sheetbox{break-after:page}
  .sheetbox:last-child{break-after:auto}
  .sheet{box-shadow:none}
}`;

// Shrink the text of a face in small steps until it fits inside the trim box.
// Runs again after web fonts load and before printing. Sets data-fit on <html>.
const FIT_SCRIPT = `(function(){function over(f){var t=f.querySelector('.trim');var b=f.querySelector('.backtext');return !!t&&(t.scrollHeight>t.clientHeight+1||t.scrollWidth>t.clientWidth+1||(b&&b.scrollHeight>b.clientHeight+1));}function fit(){var bad=0;document.querySelectorAll('.face').forEach(function(f){var s=1;f.style.setProperty('--scale','1');while(over(f)&&s>0.56){s=Math.round((s-0.03)*100)/100;f.style.setProperty('--scale',String(s));}f.setAttribute('data-scale',String(s));if(over(f))bad++;});document.documentElement.setAttribute('data-fit',bad?'overflow':'ok');}
fit();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);addEventListener('load',fit);addEventListener('beforeprint',fit);})();`;

function pick(table, id, what) {
  const v = table[id];
  if (!v) throw new Error(`unknown ${what} "${id}"; use one of: ${Object.keys(table).join(', ')}`);
  return v;
}

function fontLink(themes) {
  const families = [...new Set(themes.flatMap((t) => t.fonts || []))];
  if (!families.length) return '';
  return `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join('&amp;')}&amp;display=swap">`;
}

/** Stamp grid: rows and columns, and the circle size in mm that fits the zone under the heading. */
export function stampGrid(n, size) {
  const rows = n <= 5 ? 1 : n <= 16 ? 2 : 3;
  const cols = Math.ceil(n / rows);
  const k = size.w / 85;
  const gap = 2.4;
  const zoneW = size.w - 2 * 5 * k;
  const hd = size.h > 55 ? 19 : 15;
  const zoneH = size.h - 2 * 4.2 * k - hd - 6 - 2;
  const d = Math.min(11, (zoneW - (cols - 1) * gap) / cols, (zoneH - (rows - 1) * gap) / rows);
  return { rows, cols, d: Math.round(d * 100) / 100, gap };
}

/** The serial of card i (0-based): prefix and zero-padded number. */
export function serialOf(doc, i, total) {
  const first = doc.start ?? 1;
  const digits = Math.max(4, String(first + total - 1).length);
  return `${doc.prefix || ''}${String(first + i).padStart(digits, '0')}`;
}

function markHtml(doc) {
  if (doc.iconText) return `<span class="mark"><span class="txt" dir="auto">${esc(doc.iconText)}</span></span>`;
  return `<span class="mark">${iconSvg(doc.icon || DEFAULT_ICON)}</span>`;
}

function slotInner(doc) {
  return doc.iconText ? `<span class="txt" dir="auto">${esc(doc.iconText)}</span>` : iconSvg(doc.icon || DEFAULT_ICON);
}

function faceStyle(size, grid) {
  const k = (size.w / 85).toFixed(4);
  return `--cw:${size.w}mm;--ch:${size.h}mm;--bl:${BLEED}mm;--k:${k};--d:${grid.d}mm;--g:${grid.gap}mm;--cols:${grid.cols}`;
}

/** The front of one card. Every user string is escaped here. */
function front(doc, theme, size, serial, punched) {
  const n = doc.stamps ?? 8;
  const grid = stampGrid(n, size);
  const slots = Array.from({ length: n }, (_, i) => {
    const cls = ['slot', i < punched ? 'on' : '', i === n - 1 ? 'gift' : ''].filter(Boolean).join(' ');
    return `<li class="${cls}">${slotInner(doc)}</li>`;
  }).join('');
  return `<div class="face front theme-${theme.id}" style="${faceStyle(size, grid)}"><div class="trim">
<header class="hd">${markHtml(doc)}<div class="nm"><h2 class="biz" dir="auto">${esc(doc.business)}</h2>${doc.tagline ? `<p class="sub" dir="auto">${esc(doc.tagline)}</p>` : ''}</div></header>
<ol class="stamps">${slots}</ol>
<p class="reward" dir="auto">${esc(doc.reward)}</p>
<div class="rowend"><span></span><span class="serial">${esc(serial)}</span></div>
</div></div>`;
}

/** The back of one card: the back text (or the reward), the terms line and the serial. */
function back(doc, theme, size, serial) {
  const grid = stampGrid(doc.stamps ?? 8, size);
  const text = doc.back && doc.back.trim() ? notesToHtml(doc.back) : `<p dir="auto">${esc(doc.reward)}</p>`;
  return `<div class="face back theme-${theme.id}" style="${faceStyle(size, grid)}"><div class="trim">
<header class="hd">${markHtml(doc)}<div class="nm"><h2 class="biz" dir="auto">${esc(doc.business)}</h2></div></header>
<div class="backtext">${text}</div>
${doc.terms ? `<p class="terms" dir="auto">${esc(doc.terms)}</p>` : ''}
<div class="rowend"><span></span><span class="serial">${esc(serial)}</span></div>
</div></div>`;
}

/** Crop marks for the cells that hold a card: two short lines at each corner, outside the bleed. */
function marks(cells, size, lay, paper) {
  const off = BLEED + 0.4;
  const len = 2.4;
  const lines = [];
  for (const [r, c] of cells) {
    const x0 = lay.x(c);
    const y0 = lay.y(r);
    const x1 = x0 + size.w;
    const y1 = y0 + size.h;
    for (const y of [y0, y1]) {
      lines.push(`M${x0 - off - len} ${y}H${x0 - off}`, `M${x1 + off} ${y}H${x1 + off + len}`);
    }
    for (const x of [x0, x1]) {
      lines.push(`M${x} ${y0 - off - len}V${y0 - off}`, `M${x} ${y1 + off}V${y1 + off + len}`);
    }
  }
  return `<svg class="marks" width="${paper.w}mm" height="${paper.h}mm" viewBox="0 0 ${paper.w} ${paper.h}" aria-hidden="true"><path d="${lines.join('')}" fill="none" stroke="#000" stroke-width=".18"/></svg>`;
}

/** All sheets: for each group of cards a front page, then its back page (rows mirrored). */
function sheets(doc, theme, sizeId, paperId) {
  const size = SIZES[sizeId];
  const paper = PAPERS[paperId];
  const lay = layout(sizeId, paperId);
  const total = doc.cards ?? lay.perSheet;
  const per = lay.perSheet;
  const count = Math.ceil(total / per);
  const out = [];
  for (let s = 0; s < count; s++) {
    const idx = Array.from({ length: Math.min(per, total - s * per) }, (_, j) => s * per + j);
    for (const side of ['front', 'back']) {
      const cells = [];
      const items = idx
        .map((i) => {
          const j = i - s * per;
          const r = Math.floor(j / lay.cols);
          const c = side === 'front' ? j % lay.cols : lay.cols - 1 - (j % lay.cols);
          cells.push([r, c]);
          const serial = serialOf(doc, i, total);
          const face = side === 'front' ? front(doc, theme, size, serial, i === 0 ? doc.specimen ?? 0 : 0) : back(doc, theme, size, serial);
          return `<div class="pos" data-card="${i + 1}" style="left:${lay.x(c) - BLEED}mm;top:${lay.y(r) - BLEED}mm">${face}</div>`;
        })
        .join('\n');
      out.push(`<div class="sheetbox"><p class="cap">Sheet ${s + 1} of ${count} · ${side}${side === 'back' ? ' · flip on the long edge' : ''}</p>
<section class="sheet ${side}" style="width:${paper.w}mm;height:${paper.h - 0.2}mm">${marks(cells, size, lay, paper)}
${items}
</section></div>`);
    }
  }
  return out.join('\n');
}

function page({ doc, themes, paper, body, webfonts }) {
  const lang = doc.lang || 'en';
  return `<!doctype html>
<html lang="${esc(lang)}" dir="${langDir(lang)}" data-fit="pending">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(doc.business)} · punch cards</title>
${webfonts ? fontLink(themes) : ''}
<style>
@page{size:${paper.w}mm ${paper.h}mm;margin:0}
:root{--page-w:${paper.w}mm;--page-h:${paper.h}mm}
${BASE_CSS}
${themes.map((t) => t.css).join('\n')}
</style>
</head>
<body>
${body}
<script>${FIT_SCRIPT}</script>
</body>
</html>
`;
}

/** Render the sheets: front and back pages with crop marks. Options override the document. */
export function renderCard(doc, { theme, paper, size, webfonts = true } = {}) {
  const paperId = paper || doc.paper || DEFAULT_PAPER;
  const sizeId = size || doc.size || DEFAULT_SIZE;
  const t = pick(THEMES, theme || doc.theme || DEFAULT_THEME, 'theme');
  const p = pick(PAPERS, paperId, 'paper');
  pick(SIZES, sizeId, 'size');
  return page({ doc, themes: [t], paper: p, body: sheets(doc, t, sizeId, paperId), webfonts });
}

/** Render the first card (front and back, no sheet) in several themes side by side. */
export function renderPreview(doc, { themes = THEME_IDS, paper, webfonts = true } = {}) {
  const list = themes.map((id) => pick(THEMES, id, 'theme'));
  const p = pick(PAPERS, paper || doc.paper || DEFAULT_PAPER, 'paper');
  const s = pick(SIZES, doc.size || DEFAULT_SIZE, 'size');
  const total = doc.cards ?? 1;
  const body = list
    .map((t) => {
      const serial = serialOf(doc, 0, total);
      return `<figure class="preview"><div class="pair">${front(doc, t, s, serial, doc.specimen ?? 0)}${back(doc, t, s, serial)}</div><figcaption>${esc(t.id)} <span>· ${esc(t.label)}</span></figcaption></figure>`;
    })
    .join('\n');
  return page({ doc, themes: list, paper: p, body, webfonts });
}
