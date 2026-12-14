// Noir: charcoal card, gold hairlines, a high-contrast serif in capitals. Late-night bars and barbers.

const COAL = '#15120f';
const GOLD = '#cfa95a';
const GOLD_SOFT = 'rgba(207,169,90,.45)';

export default {
  id: 'noir',
  label: 'Noir gold',
  mood: 'Charcoal card with gold hairlines and spaced serif capitals. Quiet, late-night, expensive.',
  fonts: ['Cormorant+Garamond:ital,wght@0,500;0,700;1,500', 'Jost:wght@300;400;500'],
  css: `
.theme-noir{color:${GOLD};font-family:"Jost","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif;
  background:radial-gradient(130% 110% at 30% 0,#2a241c 0,${COAL} 60%,#0d0b09 100%)}
.theme-noir .trim::before{content:"";position:absolute;inset:calc(var(--k)*2mm);border:calc(var(--k)*.3mm) solid ${GOLD};box-shadow:0 0 0 calc(var(--k)*.7mm) ${COAL},0 0 0 calc(var(--k)*.95mm) ${GOLD_SOFT};z-index:-1}
.theme-noir .trim{padding:calc(var(--k)*5.2mm) calc(var(--k)*6.4mm) calc(var(--k)*4.6mm)}
.theme-noir .hd{flex-direction:row;justify-content:center;gap:.6em;text-align:center}
.theme-noir .mark{width:1.9em;height:1.9em;color:${GOLD}}
.theme-noir .biz{font-family:"Cormorant Garamond","Iowan Old Style",Georgia,serif;font-weight:700;font-size:1.5em;letter-spacing:.2em;text-transform:uppercase;text-align:center;padding-inline-start:.2em}
.theme-noir .sub{font-size:.52em;font-weight:400;letter-spacing:.34em;text-transform:uppercase;text-align:center;opacity:.8}
.theme-noir .stamps{justify-content:center;gap:var(--g)}
.theme-noir .slot{border:calc(var(--k)*.28mm) solid ${GOLD}}
.theme-noir .slot .ico,.theme-noir .slot .txt{color:${GOLD}}
.theme-noir .slot.gift{box-shadow:0 0 0 calc(var(--k)*.5mm) ${COAL},0 0 0 calc(var(--k)*.75mm) ${GOLD}}
.theme-noir .slot.on{background:${GOLD_SOFT}}
.theme-noir .slot.on::after{background:${COAL};inset:30%}
.theme-noir .reward{font-family:"Cormorant Garamond","Iowan Old Style",Georgia,serif;font-style:italic;font-weight:500;font-size:1.02em;text-align:center;margin-top:.3em;color:#e7d3a3}
.theme-noir .rowend{justify-content:center}
.theme-noir .serial{font-size:.5em;letter-spacing:.4em;font-weight:500;opacity:.75}
.theme-noir.back .hd{flex-direction:row;justify-content:center}
.theme-noir.back .mark{width:1.6em;height:1.6em}
.theme-noir .backtext{font-size:.74em;line-height:1.4;font-weight:300;letter-spacing:.04em;text-align:center;color:#e7d3a3}
.theme-noir .backtext li{padding-inline-start:0}
.theme-noir .backtext li::before{content:none}
.theme-noir .terms{font-size:.5em;letter-spacing:.1em;text-transform:uppercase;text-align:center;opacity:.8;line-height:1.4}
`,
};
