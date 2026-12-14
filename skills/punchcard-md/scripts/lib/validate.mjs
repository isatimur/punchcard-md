// Validate a punch card document. Zero dependencies: this mirrors schema/punchcard-md.schema.json,
// and test/engine.test.mjs keeps the two in step.

import { THEME_IDS } from '../themes/index.mjs';
import { PAPER_IDS, SIZE_IDS } from './papers.mjs';
import { ICON_IDS } from './icons.mjs';
import { charCount } from './text.mjs';

export const LIMITS = { business: 40, tagline: 50, reward: 60, terms: 200, back: 400, iconText: 2, prefix: 6 };
export const RANGES = { stamps: [3, 20], cards: [1, 500], start: [0, 99999], specimen: [0, 20] };
export const REQUIRED = ['business', 'reward'];
const TEXT = ['$schema', 'business', 'tagline', 'reward', 'icon', 'iconText', 'terms', 'back', 'prefix', 'size', 'paper', 'theme', 'lang'];
const NUMBERS = Object.keys(RANGES);
const FIELDS = [...TEXT, ...NUMBERS];
const LANG = /^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/;

/** Check a document. Returns { errors, warnings }; errors block rendering. */
export function validate(doc) {
  const errors = [];
  const warnings = [];
  if (!doc || typeof doc !== 'object' || Array.isArray(doc)) {
    return { errors: ['the file must hold one JSON object'], warnings };
  }
  for (const key of Object.keys(doc)) {
    if (!FIELDS.includes(key)) errors.push(`unknown field "${key}" (allowed: ${FIELDS.slice(1).join(', ')})`);
  }
  for (const key of REQUIRED) {
    if (typeof doc[key] !== 'string' || doc[key].trim() === '') errors.push(`"${key}" is required and must be non-empty text`);
  }
  for (const key of TEXT) {
    if (doc[key] !== undefined && typeof doc[key] !== 'string') errors.push(`"${key}" must be text`);
  }
  for (const [key, max] of Object.entries(LIMITS)) {
    if (typeof doc[key] === 'string' && charCount(doc[key]) > max) {
      errors.push(`"${key}" has ${charCount(doc[key])} characters; the limit is ${max}`);
    }
  }
  for (const [key, [lo, hi]] of Object.entries(RANGES)) {
    const v = doc[key];
    if (v !== undefined && (!Number.isInteger(v) || v < lo || v > hi)) errors.push(`"${key}" must be a whole number from ${lo} to ${hi}`);
  }
  const enums = { theme: THEME_IDS, paper: PAPER_IDS, size: SIZE_IDS, icon: ICON_IDS };
  for (const [key, list] of Object.entries(enums)) {
    if (typeof doc[key] === 'string' && !list.includes(doc[key])) errors.push(`"${key}" is "${doc[key]}"; use one of: ${list.join(', ')}`);
  }
  if (typeof doc.lang === 'string' && !LANG.test(doc.lang)) {
    errors.push(`"lang" is "${doc.lang}"; use a language tag such as "en", "pt-BR" or "ar"`);
  }
  if (Number.isInteger(doc.specimen) && Number.isInteger(doc.stamps ?? 8) && doc.specimen > (doc.stamps ?? 8)) {
    errors.push(`"specimen" is ${doc.specimen}, more than the ${doc.stamps ?? 8} stamps on the card`);
  }
  if (typeof doc.icon === 'string' && typeof doc.iconText === 'string' && doc.iconText) {
    warnings.push('both "icon" and "iconText" are set; the card uses "iconText"');
  }
  return { errors, warnings };
}
