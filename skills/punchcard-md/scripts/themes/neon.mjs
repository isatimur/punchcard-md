// Neon: a neo-brutalist mint card. Hard black outlines, a hard shadow, hot pink stamps.

const MINT = '#bff3d3';
const INK = '#111111';
const PINK = '#ff5fa2';
const SUN = '#ffe14d';

export default {
  id: 'neon',
  label: 'Neon mint',
  mood: 'Mint card, hard black outlines and a hard shadow. Loud, friendly, a little playful.',
  fonts: ['Space+Grotesk:wght@500;700', 'Space+Mono:wght@400;700'],
  css: `
.theme-neon{background:${MINT};color:${INK};font-family:"Space Grotesk","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif}
.theme-neon .trim::before{content:"";position:absolute;inset:calc(var(--k)*1.5mm) calc(var(--k)*2.3mm) calc(var(--k)*2.3mm) calc(var(--k)*1.5mm);border:calc(var(--k)*.55mm) solid ${INK};border-radius:calc(var(--k)*1.6mm);box-shadow:calc(var(--k)*.9mm) calc(var(--k)*.9mm) 0 ${INK};background:#e9fff1;z-index:-1}
.theme-neon .trim{padding:calc(var(--k)*4.4mm) calc(var(--k)*6.2mm) calc(var(--k)*5.2mm) calc(var(--k)*4.4mm)}
.theme-neon .mark{background:${SUN};border:calc(var(--k)*.5mm) solid ${INK};border-radius:calc(var(--k)*1.2mm);padding:.28em;width:3em;height:3em;box-shadow:calc(var(--k)*.5mm) calc(var(--k)*.5mm) 0 ${INK}}
.theme-neon .biz{font-weight:700;font-size:1.75em;letter-spacing:-.04em;line-height:.98}
.theme-neon .sub{font-family:"Space Mono","Courier New",monospace;font-size:.62em;text-transform:uppercase;letter-spacing:.06em;margin-top:.5em}
.theme-neon .slot{background:#fff;border:calc(var(--k)*.5mm) solid ${INK}}
.theme-neon .slot .ico,.theme-neon .slot .txt{color:${INK}}
.theme-neon .slot.gift{background:${SUN};box-shadow:calc(var(--k)*.4mm) calc(var(--k)*.4mm) 0 ${INK}}
.theme-neon .slot.on{background:${PINK}}
.theme-neon .slot.on::after{background:${INK};inset:26%}
.theme-neon .reward{font-weight:700;font-size:.9em;background:${INK};color:${MINT};align-self:flex-start;padding:.18em .55em .22em;border-radius:.2em}
.theme-neon .serial{font-family:"Space Mono","Courier New",monospace;font-size:.62em;font-weight:700}
.theme-neon .backtext{font-size:.88em;line-height:1.35;font-weight:500}
.theme-neon .terms{font-family:"Space Mono","Courier New",monospace;font-size:.56em;line-height:1.35}
`,
};
