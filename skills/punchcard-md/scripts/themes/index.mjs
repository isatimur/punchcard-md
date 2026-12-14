// Theme registry. To add a theme: copy a theme file, give it a new id,
// import it here, and add the id to the "theme" enum in both schema files.

import roast from './roast.mjs';
import neon from './neon.mjs';
import noir from './noir.mjs';
import riso from './riso.mjs';
import botanic from './botanic.mjs';

export const THEMES = Object.fromEntries([roast, neon, noir, riso, botanic].map((t) => [t.id, t]));
export const THEME_IDS = Object.keys(THEMES);
export const DEFAULT_THEME = 'roast';
