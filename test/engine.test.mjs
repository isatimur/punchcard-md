// Engine tests: validation, rendering, serials, duplex mirroring, direction, schema agreement.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validate, LIMITS, RANGES, REQUIRED } from '../skills/punchcard-md/scripts/lib/validate.mjs';
import { renderCard, renderPreview, serialOf, stampGrid } from '../skills/punchcard-md/scripts/lib/render.mjs';
import { notesToHtml, textDir, langDir, esc } from '../skills/punchcard-md/scripts/lib/text.mjs';
import { PAPERS, PAPER_IDS, SIZES, SIZE_IDS, layout, sheetCount, BLEED } from '../skills/punchcard-md/scripts/lib/papers.mjs';
import { ICON_IDS } from '../skills/punchcard-md/scripts/lib/icons.mjs';
import { THEMES, THEME_IDS } from '../skills/punchcard-md/scripts/themes/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const examples = fs.readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json'));
const load = (f) => JSON.parse(fs.readFileSync(path.join(root, 'examples', f), 'utf8'));
const base = { business: 'Juniper Row Coffee', reward: 'Buy 7, the 8th is free.' };

test('there are at least five examples, and every one is valid', () => {
  assert.ok(examples.length >= 5);
  for (const f of examples) assert.deepEqual(validate(load(f)).errors, [], f);
});

test('validate: required fields, unknown fields, limits, ranges, enums', () => {
  assert.deepEqual(validate(base), { errors: [], warnings: [] });
  assert.match(validate({ reward: 'x' }).errors.join(), /"business" is required/);
  assert.match(validate({ business: 'x', reward: '  ' }).errors.join(), /"reward" is required/);
  assert.match(validate({ ...base, colour: 'red' }).errors.join(), /unknown field "colour"/);
  assert.match(validate({ ...base, business: 'x'.repeat(41) }).errors.join(), /41 characters; the limit is 40/);
  assert.match(validate({ ...base, theme: 'neon2' }).errors.join(), /"theme" is "neon2"/);
  assert.match(validate({ ...base, paper: 'a3' }).errors.join(), /"paper" is "a3"/);
  assert.match(validate({ ...base, size: 'huge' }).errors.join(), /"size" is "huge"/);
  assert.match(validate({ ...base, icon: 'rocket' }).errors.join(), /"icon" is "rocket"/);
  assert.match(validate({ ...base, stamps: 2 }).errors.join(), /"stamps" must be a whole number from 3 to 20/);
  assert.match(validate({ ...base, stamps: 8.5 }).errors.join(), /"stamps"/);
  assert.match(validate({ ...base, cards: 501 }).errors.join(), /"cards"/);
  assert.match(validate({ ...base, stamps: 6, specimen: 7 }).errors.join(), /"specimen" is 7/);
  assert.match(validate({ ...base, lang: 'english!' }).errors.join(), /"lang"/);
  assert.match(validate({ ...base, terms: 5 }).errors.join(), /"terms" must be text/);
  assert.match(validate([]).errors.join(), /one JSON object/);
  assert.equal(validate({ ...base, icon: 'cup', iconText: 'C' }).warnings.length, 1);
});

test('limits count characters, not UTF-16 units', () => {
  assert.deepEqual(validate({ ...base, tagline: '🌱'.repeat(50) }).errors, []);
  assert.equal(validate({ ...base, tagline: '🌱'.repeat(51) }).errors.length, 1);
});

test('the skill copy of the schema matches schema/, and both match the engine', () => {
  const a = fs.readFileSync(path.join(root, 'schema/punchcard-md.schema.json'), 'utf8');
  const b = fs.readFileSync(path.join(root, 'skills/punchcard-md/schema.json'), 'utf8');
  assert.equal(b, a, 'copy schema/punchcard-md.schema.json to skills/punchcard-md/schema.json');
  const schema = JSON.parse(a);
  assert.deepEqual(schema.properties.theme.enum, THEME_IDS);
  assert.deepEqual(schema.properties.paper.enum, PAPER_IDS);
  assert.deepEqual(schema.properties.size.enum, SIZE_IDS);
  assert.deepEqual(schema.properties.icon.enum, ICON_IDS);
  assert.deepEqual(schema.required, REQUIRED);
  for (const [k, max] of Object.entries(LIMITS)) assert.equal(schema.properties[k].maxLength, max, k);
  for (const [k, [lo, hi]] of Object.entries(RANGES)) {
    assert.equal(schema.properties[k].minimum, lo, k);
    assert.equal(schema.properties[k].maximum, hi, k);
  }
});

test('layout: cards, bleed and crop marks fit every size on every sheet', () => {
  for (const s of SIZE_IDS) {
    for (const p of PAPER_IDS) {
      const lay = layout(s, p);
      const { w, h } = SIZES[s];
      assert.ok(lay.perSheet >= 4, `${s}/${p}`);
      const last = [lay.x(lay.cols - 1) + w, lay.y(lay.rows - 1) + h];
      assert.ok(lay.x(0) - BLEED - 3.4 - 2.4 >= 0, 'crop marks stay on the sheet (left)');
      assert.ok(last[0] + BLEED + 3.4 + 2.4 <= PAPERS[p].w + 0.01, `${s}/${p} right`);
      assert.ok(last[1] + BLEED + 3.4 + 2.4 <= PAPERS[p].h + 0.01, `${s}/${p} bottom`);
    }
  }
  assert.equal(sheetCount(16, 'business', 'a4'), 2);
  assert.equal(sheetCount(layout('business', 'a4').perSheet, 'business', 'a4'), 1);
});

test('render: front and back pages, crop marks, page size', () => {
  for (const theme of THEME_IDS) {
    for (const paper of PAPER_IDS) {
      const html = renderCard({ ...base, cards: 5 }, { theme, paper });
      const p = PAPERS[paper];
      assert.match(html, new RegExp(`@page\\{size:${p.w}mm ${p.h}mm;margin:0\\}`));
      assert.equal((html.match(/<section class="sheet front"/g) || []).length, 1);
      assert.equal((html.match(/<section class="sheet back"/g) || []).length, 1);
      assert.equal((html.match(/class="face front /g) || []).length, 5);
      assert.equal((html.match(/class="face back /g) || []).length, 5);
      assert.equal((html.match(/<svg class="marks"/g) || []).length, 2);
      assert.match(html, new RegExp(`theme-${theme}`));
      assert.match(html, /data-fit="pending"/);
    }
  }
});

test('duplex: the back of each card sits in the mirrored column, in the same row', () => {
  const lay = layout('business', 'a4');
  const html = renderCard({ ...base, cards: lay.perSheet }, { paper: 'a4', size: 'business' });
  const left = (side, n) => Number(html.split(`<section class="sheet ${side}"`)[1].match(new RegExp(`data-card="${n}" style="left:([\\d.]+)mm;top:([\\d.]+)mm"`)).slice(1, 3).join(' ').split(' ')[0]);
  const top = (side, n) => Number(html.split(`<section class="sheet ${side}"`)[1].match(new RegExp(`data-card="${n}" style="left:([\\d.]+)mm;top:([\\d.]+)mm"`))[2]);
  const w = SIZES.business.w + 2 * BLEED;
  for (let n = 1; n <= lay.perSheet; n++) {
    assert.ok(Math.abs(left('front', n) + left('back', n) + w - PAPERS.a4.w) < 0.01, `card ${n} mirrors`);
    assert.equal(top('front', n), top('back', n), `card ${n} level`);
  }
});

test('serial numbers run in order with prefix and padding', () => {
  assert.equal(serialOf({}, 0, 8), '0001');
  assert.equal(serialOf({ prefix: 'JR-', start: 101 }, 2, 10), 'JR-0103');
  assert.equal(serialOf({ start: 99998 }, 3, 5), '100001');
  const html = renderCard({ ...base, cards: 3, prefix: 'X', start: 7 });
  for (const s of ['X0007', 'X0008', 'X0009']) assert.equal((html.match(new RegExp(`class="serial">${s}<`, 'g')) || []).length, 2, s);
});

test('stamps: a grid that fits, specimen punches the first card only', () => {
  for (const n of [3, 8, 12, 20]) for (const s of SIZE_IDS) assert.ok(stampGrid(n, SIZES[s]).d >= 3, `${n}/${s}`);
  const html = renderCard({ ...base, cards: 2, stamps: 8, specimen: 3 });
  assert.equal((html.match(/class="slot on"/g) || []).length, 3);
  assert.equal((html.match(/class="slot gift"/g) || []).length, 2);
});

test('icons and icon text', () => {
  for (const icon of ICON_IDS) assert.match(renderCard({ ...base, icon }), /<svg class="ico"/);
  const html = renderCard({ ...base, iconText: '33' });
  assert.match(html, /<span class="txt" dir="auto">33<\/span>/);
  assert.doesNotMatch(html, /<svg class="ico"/);
});

test('notes: paragraphs, lists and line breaks', () => {
  const html = notesToHtml('First line\nsecond line\n\n- one\n- two\n\nLast.');
  assert.equal(html, '<p dir="auto">First line<br>second line</p>\n<ul><li dir="auto">one</li><li dir="auto">two</li></ul>\n<p dir="auto">Last.</p>');
  assert.equal(notesToHtml(''), '');
});

test('render: options override the document; unknown values throw', () => {
  assert.match(renderCard({ ...base, theme: 'noir' }), /theme-noir/);
  assert.match(renderCard({ ...base, theme: 'noir' }, { theme: 'riso' }), /theme-riso/);
  assert.throws(() => renderCard(base, { theme: 'neon2' }), /unknown theme/);
  assert.throws(() => renderCard(base, { paper: 'a3' }), /unknown paper/);
  assert.throws(() => renderCard(base, { size: 'huge' }), /unknown size/);
  assert.doesNotMatch(renderCard(base, { webfonts: false }), /fonts\.googleapis/);
  assert.match(renderCard(base), /fonts\.googleapis/);
});

test('preview: a front and a back per theme, with labels', () => {
  const html = renderPreview(base);
  assert.equal((html.match(/<figure class="preview">/g) || []).length, THEME_IDS.length);
  for (const id of THEME_IDS) assert.match(html, new RegExp(`${id} <span>· ${esc(THEMES[id].label)}`));
  assert.equal((renderPreview(base, { themes: ['noir'] }).match(/<figure/g) || []).length, 1);
});

test('right-to-left and non-Latin text', () => {
  assert.equal(textDir('مرحبا'), 'rtl');
  assert.equal(langDir('ar'), 'rtl');
  assert.equal(langDir('pt-BR'), 'ltr');
  const doc = { business: 'مخبز الزيتون', reward: 'اشترِ سبعة والثامن علينا.', lang: 'ar' };
  assert.deepEqual(validate(doc).errors, []);
  const html = renderCard(doc);
  assert.match(html, /<html lang="ar" dir="rtl"/);
  assert.match(html, /<h2 class="biz" dir="auto">مخبز الزيتون<\/h2>/);
  assert.match(renderCard({ business: 'ことりパン', reward: '八個目は無料です。' }), /ことりパン/);
});

test('every theme has an id, label, mood, fonts and scoped CSS', () => {
  assert.equal(THEME_IDS.length, 5);
  for (const [id, t] of Object.entries(THEMES)) {
    assert.equal(t.id, id);
    for (const k of ['label', 'mood', 'css']) assert.equal(typeof t[k], 'string', `${id}.${k}`);
    assert.ok(Array.isArray(t.fonts));
    for (const rule of t.css.split('}').map((r) => r.trim()).filter(Boolean)) {
      assert.match(rule, new RegExp(`^\\.theme-${id}`), `${id}: scope every rule to .theme-${id}: ${rule.slice(0, 60)}`);
    }
  }
});
