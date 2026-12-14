// Roast: a kraft-paper card with oxblood ink and a soft, heavy serif. Café counter, hand stamped.
// All sizes scale with --k (card width / 85 mm), so the card fills every size.

const KRAFT = '#dcb88a';
const RED = '#a8231b';
const BROWN = '#3b1a12';

export default {
  id: 'roast',
  label: 'Roast kraft',
  mood: 'Kraft paper, oxblood ink and a soft heavy serif. A café counter card, stamped by hand.',
  fonts: ['Fraunces:opsz,wght@9..144,400..900'],
  css: `
.theme-roast{color:${BROWN};font-family:"Fraunces","Iowan Old Style",Georgia,"Noto Naskh Arabic","Noto Serif JP",serif;
  background-color:${KRAFT};background-image:radial-gradient(circle at 18% 24%,rgba(110,62,20,.16) 0 .35mm,transparent .5mm),radial-gradient(circle at 72% 66%,rgba(110,62,20,.13) 0 .3mm,transparent .45mm),radial-gradient(circle at 44% 82%,rgba(255,240,210,.28) 0 .5mm,transparent .7mm),radial-gradient(120% 100% at 25% 15%,#ebcfa3 0,#d9b182 55%,#c99d6c 100%);
  background-size:3.1mm 3.1mm,4.3mm 4.3mm,5.7mm 5.7mm,100% 100%}
.theme-roast .trim::before{content:"";position:absolute;inset:calc(var(--k)*1.7mm);border:calc(var(--k)*.5mm) solid ${RED};border-radius:calc(var(--k)*4.2mm);z-index:-1}
.theme-roast .hd{border-bottom:calc(var(--k)*.4mm) solid ${RED};padding-bottom:.45em;gap:.8em}
.theme-roast .mark{color:${RED}}
.theme-roast .biz{font-weight:850;font-size:1.95em;letter-spacing:-.025em;color:${RED};text-shadow:.03em .03em 0 rgba(255,240,215,.55)}
.theme-roast .sub{font-size:.8em;font-style:italic;font-weight:500;color:${BROWN}}
.theme-roast .slot{border:calc(var(--k)*.5mm) solid ${RED};background:rgba(255,244,222,.22)}
.theme-roast .slot .ico,.theme-roast .slot .txt{color:${RED}}
.theme-roast .slot.gift{border-style:double;border-width:calc(var(--k)*.9mm)}
.theme-roast .slot.on{border-color:${BROWN}}
.theme-roast .slot.on::after{background:${BROWN};box-shadow:inset 0 .3mm .5mm rgba(0,0,0,.6)}
.theme-roast .reward{font-size:.95em;font-weight:700;font-style:italic;color:${BROWN}}
.theme-roast .serial{font-size:.68em;font-weight:700;letter-spacing:.08em;color:${RED}}
.theme-roast .backtext{font-size:.92em;line-height:1.38;font-weight:500}
.theme-roast .terms{font-size:.68em;font-style:italic;line-height:1.3;color:#5b3322}
`,
};
