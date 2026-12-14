// The built-in stamp icons: drawn here, 24 x 24, round strokes, no fills.
// The markup is authored in this file; no user text ever reaches it.

export const ICONS = {
  cup: '<path d="M4 9.5h12.5V14a5 5 0 0 1-5 5h-2.5a5 5 0 0 1-5-5z"/><path d="M16.5 10.5h1.3a2.4 2.4 0 0 1 0 4.8h-1.3"/><path d="M8 3.2c-1.1 1.1 1.1 2 0 3.2M12 3.2c-1.1 1.1 1.1 2 0 3.2"/>',
  scissors: '<circle cx="6" cy="6.5" r="2.6"/><circle cx="6" cy="17.5" r="2.6"/><path d="M8.2 8 20 17.5M8.2 16 20 6.5"/>',
  leaf: '<path d="M5 19.5C4.5 10.5 10 4.5 20 4c.4 10-4.6 16-13.5 16"/><path d="M5 19.5 13 11"/>',
  bread: '<path d="M4.5 11.5a4.3 4.3 0 0 1 2.4-6.2h10.2a4.3 4.3 0 0 1 2.4 6.2V19h-15z"/><path d="M9 11.5v3.5M12 11.5v3.5M15 11.5v3.5"/>',
  bike: '<circle cx="5.8" cy="16" r="3.6"/><circle cx="18.2" cy="16" r="3.6"/><path d="M5.8 16 10 8h5l3.2 8M10 8l2.2 8M8.8 6h3"/>',
  paw: '<path d="M8 16.4c0-2.8 2.1-4.2 4-4.2s4 1.4 4 4.2c0 1.9-1.6 2.8-4 2.8s-4-.9-4-2.8z"/><circle cx="5.8" cy="11.2" r="1.7"/><circle cx="9.6" cy="6.9" r="1.7"/><circle cx="14.4" cy="6.9" r="1.7"/><circle cx="18.2" cy="11.2" r="1.7"/>',
  star: '<path d="m12 3.2 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17.2l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  heart: '<path d="M12 20s-8-4.9-8-10.7A4.5 4.5 0 0 1 12 6.6a4.5 4.5 0 0 1 8 2.7C20 15.100 12 20 12 20z"/>',
};
export const ICON_IDS = Object.keys(ICONS);
export const DEFAULT_ICON = 'star';

/** An icon as inline SVG. The caller sets the size and colour with CSS. */
export function iconSvg(id) {
  return `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[id] || ICONS[DEFAULT_ICON]}</svg>`;
}
