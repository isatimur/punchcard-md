// Botanic: a sage garden-label card with an arched frame, deep forest ink and a display serif.

const SAGE = '#d7e3c9';
const FOREST = '#1f3d2b';
const MOSS = '#5f8a4a';

export default {
  id: 'botanic',
  label: 'Botanic sage',
  mood: 'Sage card inside an arched frame, forest ink and a display serif. Plant shop, bakery, market stall.',
  fonts: ['DM+Serif+Display:ital@0;1', 'Karla:wght@400;600;700'],
  css: `
.theme-botanic{background-color:${SAGE};background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.18) 0 .5mm,transparent .5mm 1.6mm);color:${FOREST};font-family:"Karla","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif}
.theme-botanic .trim::before{content:"";position:absolute;inset:calc(var(--k)*1.8mm);border:calc(var(--k)*.4mm) solid ${FOREST};border-radius:calc(var(--k)*14mm) calc(var(--k)*14mm) calc(var(--k)*2mm) calc(var(--k)*2mm);z-index:-1}
.theme-botanic .trim{padding:calc(var(--k)*5.2mm) calc(var(--k)*8mm) calc(var(--k)*4.6mm);text-align:center}
.theme-botanic .hd{justify-content:center;gap:.6em}
.theme-botanic .nm{text-align:start}
.theme-botanic .mark{width:2.6em;height:2.6em;color:${MOSS}}
.theme-botanic .biz{font-family:"DM Serif Display","Iowan Old Style",Georgia,serif;font-weight:400;font-size:1.7em;letter-spacing:-.01em}
.theme-botanic .sub{font-size:.66em;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:${MOSS}}
.theme-botanic .stamps{justify-content:center}
.theme-botanic .slot{border:calc(var(--k)*.4mm) solid ${FOREST};box-shadow:inset 0 0 0 calc(var(--k)*.7mm) ${SAGE},inset 0 0 0 calc(var(--k)*.95mm) ${MOSS};background:#f2f6ea}
.theme-botanic .slot .ico,.theme-botanic .slot .txt{color:${FOREST}}
.theme-botanic .slot.gift{background:${MOSS}}
.theme-botanic .slot.gift .ico,.theme-botanic .slot.gift .txt{color:#f2f6ea}
.theme-botanic .slot.on{background:${FOREST}}
.theme-botanic .slot.on::after{background:${SAGE};inset:34%}
.theme-botanic .reward{font-family:"DM Serif Display","Iowan Old Style",Georgia,serif;font-style:italic;font-size:1em}
.theme-botanic .rowend{justify-content:center}
.theme-botanic .serial{font-size:.58em;font-weight:700;letter-spacing:.22em;color:${MOSS}}
.theme-botanic .backtext{font-size:.84em;line-height:1.4;text-align:center}
.theme-botanic .backtext li{padding-inline-start:0}
.theme-botanic .backtext li::before{content:none}
.theme-botanic .terms{font-size:.6em;line-height:1.35;font-weight:600;letter-spacing:.04em}
`,
};
