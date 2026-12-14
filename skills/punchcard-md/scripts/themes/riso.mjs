// Riso: two-colour risograph print. Blue and fluorescent pink, a little off register, halftone dots.

const BLUE = '#2150d0';
const PINK = '#ff4fa3';
const PAPER = '#fbf8f2';

export default {
  id: 'riso',
  label: 'Riso two-colour',
  mood: 'Blue and fluorescent pink, a little off register, halftone dots. Zine counter, record shop.',
  fonts: ['Bricolage+Grotesque:opsz,wght@12..96,400..800'],
  css: `
.theme-riso{background:${PAPER};color:${BLUE};font-family:"Bricolage Grotesque","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif}
.theme-riso .trim::before{content:"";position:absolute;right:0;top:0;width:46%;height:62%;background-image:radial-gradient(${PINK} 34%,transparent 38%);background-size:calc(var(--k)*2.6mm) calc(var(--k)*2.6mm);-webkit-mask-image:linear-gradient(225deg,#000 0,transparent 78%);mask-image:linear-gradient(225deg,#000 0,transparent 78%);opacity:.85;z-index:-1}
.theme-riso .trim{padding:calc(var(--k)*4.6mm) calc(var(--k)*5.4mm) calc(var(--k)*4.2mm)}
.theme-riso .hd{align-items:flex-start}
.theme-riso .mark{color:${BLUE};background:${PINK};border-radius:50%;padding:.55em;mix-blend-mode:multiply;width:3.3em;height:3.3em}
.theme-riso .biz{font-weight:800;font-size:2em;letter-spacing:-.045em;line-height:.92;text-shadow:calc(var(--k)*.5mm) calc(var(--k)*.4mm) 0 ${PINK};mix-blend-mode:multiply}
.theme-riso .sub{font-size:.7em;font-weight:600;letter-spacing:.04em;margin-top:.6em}
.theme-riso .slot{border:calc(var(--k)*.6mm) solid ${BLUE};background:#fff}
.theme-riso .slot .ico,.theme-riso .slot .txt{color:${BLUE}}
.theme-riso .slot.gift{background:${PINK};border-color:${BLUE}}
.theme-riso .slot.gift .ico,.theme-riso .slot.gift .txt{color:${BLUE}}
.theme-riso .slot.on::after{inset:0;background:${PINK};mix-blend-mode:multiply;transform:translate(calc(var(--k)*.55mm),calc(var(--k)*.45mm))}
.theme-riso .reward{font-weight:700;font-size:.95em;letter-spacing:-.01em;border-top:calc(var(--k)*.5mm) solid ${BLUE};padding-top:.35em}
.theme-riso .serial{font-size:.62em;font-weight:700;color:${PINK};text-shadow:.05em .05em 0 ${BLUE}}
.theme-riso .backtext{font-size:.88em;line-height:1.36;font-weight:500}
.theme-riso .terms{font-size:.62em;font-weight:500;line-height:1.35}
`,
};
