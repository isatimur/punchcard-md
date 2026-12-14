// What `npm run print-check` prints. The kit (skill-kit) does the rest:
// it opens each case in Chromium, prints it to PDF, and checks the page count and the text scale.
// Every example x theme x paper prints a front page and a back page for each sheet of cards.
// The measure below also checks the duplex rule: each back sits exactly mirrored behind its front.
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderCard } from '../skills/punchcard-md/scripts/lib/render.mjs';
import { validate } from '../skills/punchcard-md/scripts/lib/validate.mjs';
import { PAPER_IDS, DEFAULT_SIZE, sheetCount, layout } from '../skills/punchcard-md/scripts/lib/papers.mjs';
import { THEME_IDS } from '../skills/punchcard-md/scripts/themes/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function* cases() {
  const examples = readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json')).sort();
  for (const file of examples) {
    const doc = JSON.parse(readFileSync(path.join(root, 'examples', file), 'utf8'));
    const { errors } = validate(doc);
    if (errors.length) throw new Error(`${file}: ${errors.join('; ')}`);
    const size = doc.size || DEFAULT_SIZE;
    for (const theme of THEME_IDS) {
      for (const paper of PAPER_IDS) {
        const total = doc.cards ?? layout(size, paper).perSheet;
        yield {
          name: `${path.basename(file, '.json')}-${theme}-${paper}`,
          html: renderCard(doc, { theme, paper }),
          pages: sheetCount(total, size, paper) * 2,
        };
      }
    }
  }
}

/** Fronts and backs: same top, mirrored left, inside the sheet; marks and cards stay on the page. */
export async function measure(page) {
  const result = await page.evaluate(() => {
    const px = (el) => el.getBoundingClientRect();
    const fronts = [...document.querySelectorAll('.sheet.front')];
    const backs = [...document.querySelectorAll('.sheet.back')];
    if (!fronts.length || fronts.length !== backs.length) return { ok: false, note: 'front and back sheets do not pair up' };
    for (let s = 0; s < fronts.length; s++) {
      const fw = px(fronts[s]).width;
      const front = [...fronts[s].querySelectorAll('.pos')];
      const back = [...backs[s].querySelectorAll('.pos')];
      if (front.length !== back.length) return { ok: false, note: `sheet ${s + 1}: ${front.length} fronts, ${back.length} backs` };
      for (const f of front) {
        const b = backs[s].querySelector(`.pos[data-card="${f.dataset.card}"]`);
        if (!b) return { ok: false, note: `card ${f.dataset.card} has no back` };
        const fr = px(f);
        const br = px(b);
        const fl = fr.left - px(fronts[s]).left;
        const bl = br.left - px(backs[s]).left;
        if (Math.abs(fl + bl + fr.width - fw) > 0.6) return { ok: false, note: `card ${f.dataset.card}: back is not mirrored (${fl.toFixed(1)} / ${bl.toFixed(1)})` };
        if (Math.abs(fr.top - px(fronts[s]).top - (br.top - px(backs[s]).top)) > 0.6) return { ok: false, note: `card ${f.dataset.card}: back is not level with the front` };
        const sr = px(fronts[s]);
        if (fr.left < sr.left - 0.5 || fr.right > sr.right + 0.5 || fr.top < sr.top - 0.5 || fr.bottom > sr.bottom + 0.5) return { ok: false, note: `card ${f.dataset.card} leaves the sheet` };
      }
    }
    return { ok: true, note: `${fronts.length} sheet pair${fronts.length === 1 ? '' : 's'} mirror correctly` };
  });
  return result;
}

// Below this the fit script has shrunk the text too far to read.
export const minScale = 0.7;
