// Sheet sizes and card sizes in millimetres, plus the sheet layout.
// Cards sit on a grid. Every card has a 3 mm bleed; crop marks sit outside the bleed.

export const PAPERS = {
  a4: { w: 210, h: 297, label: 'A4' },
  letter: { w: 215.9, h: 279.4, label: 'US Letter' },
};
export const PAPER_IDS = Object.keys(PAPERS);
export const DEFAULT_PAPER = 'a4';

export const SIZES = {
  business: { w: 89, h: 51, label: 'Business card, 89 x 51 mm' },
  credit: { w: 85.6, h: 54, label: 'Credit card, 85.6 x 54 mm' },
  square: { w: 60, h: 60, label: 'Square, 60 x 60 mm' },
};
export const SIZE_IDS = Object.keys(SIZES);
export const DEFAULT_SIZE = 'business';

export const BLEED = 3;
export const GAP = 12; // trim to trim, between neighbouring cards
export const EDGE = 6.5; // sheet edge to the outer trim edge, at least

/** The grid for one card size on one sheet: columns, rows and the trim position of each cell. */
export function layout(sizeId, paperId) {
  const s = SIZES[sizeId];
  const p = PAPERS[paperId];
  const cols = Math.max(1, Math.floor((p.w - 2 * EDGE + GAP) / (s.w + GAP)));
  const rows = Math.max(1, Math.floor((p.h - 2 * EDGE + GAP) / (s.h + GAP)));
  const gw = cols * s.w + (cols - 1) * GAP;
  const gh = rows * s.h + (rows - 1) * GAP;
  const x0 = (p.w - gw) / 2;
  const y0 = (p.h - gh) / 2;
  const r = (n) => Math.round(n * 1000) / 1000;
  return { cols, rows, perSheet: cols * rows, x: (c) => r(x0 + c * (s.w + GAP)), y: (rw) => r(y0 + rw * (s.h + GAP)) };
}

/** Sheets needed for `cards` cards. Each sheet prints a front page and a back page. */
export function sheetCount(cards, sizeId, paperId) {
  return Math.ceil(cards / layout(sizeId, paperId).perSheet);
}
