// Formato extenso (≈33 s) · @finanziapp (EE. UU.), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js + _vivos3d.js + _tarjeta3d.js). Sale el domingo 27-dic-2026.
// en-fsa-deadline · «Your FSA money could die on New Year's Eve.» Guion, fuentes, cuentas y portada: guiones/2026-12-en-fsa-deadline.md.
// Voz: VOZ_ELEVEN (Jon), sin tocar sus ajustes. Protagonista: la tarjeta «FSA · $412» (_tarjeta3d.js). El malo: el reloj de Nochevieja.
//
// Fuentes (consultadas el 22-dic-2026):
// - IRS, Publication 969: «FSAs are generally "use-it-or-lose-it" plans… either a grace period or a carryover… up to 2½ months… Your employer isn't permitted to refund any part
//   of the balance to you.»: https://www.irs.gov/publications/p969
// - IRS, ajustes de 2026: traspaso máximo de 680 $ para los años de plan que empiezan en 2026:
//   https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill
// - FSAFEDS (programa del gobierno federal), qué gastos valen: gafas graduadas, lentillas, crema solar SPF 15+ de amplio espectro, analgésicos y tiritas: https://www.fsafeds.gov/explore/hcfsa/expenses
// - Los 412 $ y el precio de cada producto son un ejemplo inventado para el vídeo (la nota en pantalla lo dice).
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), VIV = require('./_vivos3d'), TAR = require('./_tarjeta3d');

// ——— cuentas ———
const SALDO = 412, PRECIO = { gafas: 245, lentillas: 110, crema: 22, pastillas: 14, tiritas: 21 }, QUEDA = [];
Object.values(PRECIO).reduce((a, p) => { QUEDA.push(a - p); return a - p; }, SALDO);
cuadra('la compra de ejemplo suma', Object.values(PRECIO).reduce((a, b) => a + b, 0), 412);
cuadra('lo que va quedando en la tarjeta', QUEDA.join(' '), '167 57 35 21 0');
cuadra('412 $ caben en el traspaso máximo de 680 $', SALDO < 680, true);
cuadra('jueves 31/12/2026', new Date(Date.UTC(2026, 11, 31)).getUTCDay(), 4);
cuadra('domingo 27/12/2026', new Date(Date.UTC(2026, 11, 27)).getUTCDay(), 0);

const TEXTO = `Your FSA money could die on New Year's Eve.

Most health care FSAs are "use it or lose it." Whatever you don't use by your plan's deadline is gone, and by IRS rules your employer can't give it back to you.

Do this before December 31:

1. Open your FSA account. Check the balance and the deadline. Many plans end December 31, but not all of them.
2. See if your plan has one of these two:
• Carryover: up to $680 can move into your next plan year. That's the IRS maximum for plan years starting in 2026, and your plan can allow less.
• Grace period: up to 2½ extra months to spend it.
A plan can have one or the other, not both. Some have neither.
3. Money left? These usually count: prescription glasses, reading glasses, contacts, broad-spectrum sunscreen (SPF 15 or higher), pain relievers and bandages. Regular sunglasses don't.
4. Buy it by your deadline and save the itemized receipt: what it was, the date and the price. Ordering glasses? Ask your plan which date counts.

Send this to whoever signed up for one and forgot.

Educational only, not financial or tax advice. Your plan's rules decide. Prices in the video are examples.

Sources (checked December 2026):
IRS Publication 969: use it or lose it, carryover, grace period, no refunds
IRS inflation adjustments for 2026: $680 maximum carryover
FSAFEDS.gov, eligible expenses: glasses, contacts, sunscreen, pain relievers, bandages

#FSA #healthinsurance #personalfinance`;

const GUION = [
  [0, "Your *FSA money* §could *die* §on *New Year's Eve*."],
  [1, "It's §*use it* §or *lose it*. §And by §*IRS rules*, §your employer §*can't refund it* to you."],
  [2, "§Some plans carry over §up to *{{$680|six hundred eighty dollars}}*. §Some give you *{{2½|two and a half}} extra months*. §Some give you §*nothing*."],
  [2, "§*Check yours today*."],
  [3, "§Money left? §*Glasses*, §*contacts*, §*sunscreen*, §*pain relievers*, §*bandages*. §They *all count*."],
  [4, "§Buy it by *{{December 31st|December thirty-first}}*, §and *save the receipt*."],
  [5, "§Send this to whoever §signed up for one §and *forgot*."]
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 75 y 95 palabras', PALABRAS >= 75 && PALABRAS <= 95, true);

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .nota { position: absolute; left: 50%; white-space: nowrap; top: 1540px; max-width: 900px; font: 600 24px/1.34 ${MONO}; color: #c3cede; background: rgba(7,11,22,.84); border-radius: 10px; padding: 7px 14px; opacity: 0; }
  .negro { position: absolute; inset: 0; background: #05030a; opacity: 0; }
  .flash { position: absolute; inset: 0; background: radial-gradient(circle at 50% 40%, rgba(255,250,226,.98) 0%, rgba(255,224,140,.6) 34%, rgba(255,196,90,0) 76%); opacity: 0; mix-blend-mode: screen; }
`;
const nota = (txt) => `<div class="nota" data-t="translateX(-50%)">${txt}</div>`;

const ESCENAS = [
  { html: () => `<div class="flash"></div>`, anim: function (s, e, el) { el.querySelector('.flash').style.opacity = 0.55 * imp(s, 0.02, 9) + 0.5 * imp(s, e.seg[0].marcas[1] - 0.05, 9); } },
  { html: () => nota('IRS Publication 969'), anim: function (s, e, el) { ver(el.querySelector('.nota'), s, e.seg[0].marcas[3] + 0.3, 9); } },
  { html: () => nota('Max for plan years starting in 2026 · IRS'), anim: function (s, e, el) { ver(el.querySelector('.nota'), s, e.seg[0].marcas[1] + 0.2, e.seg[0].marcas[2] - 0.12); } },
  { html: () => nota('Example prices. Check your plan’s eligible list'), anim: function (s, e, el) { ver(el.querySelector('.nota'), s, e.seg[0].marcas[1] + 0.3, 9); } },
  { html: () => '', anim: function () {} },
  { html: () => `<div class="negro"></div>`, anim: function (s, e, el) { el.querySelector('.negro').style.opacity = Math.max(0, 1 - Math.abs(s - (e.fin - e.ini - 0.42)) / 0.11); } }
];

// ——— poses de la tarjeta que se repiten y composición del fotograma 0 (a ella vuelve el último) ———
const POSES = `
const C0 = [[0, 0.96, 4.5], [0, 1.06, 0]], RJ0 = { x: 0, y: 1.5, z: -0.7, esc: 0.766, rx: 0.1 };
const PANICO = { abre: 1.25, ojoG: 1.16, pup: 0.5, cejaA: 1.1, cejaT: -0.6, bw: 0.2, bu: 0.04, bd: 0.13, bc: -0.05, bt: 0.24, bl: 0.35, bo: 0.004, prieto: 0, feliz: 0, rubor: 0.1 };
const GRITO = { abre: 1.25, ojoG: 1.26, pup: 0.4, cejaA: 1.4, cejaT: -0.7, bw: 0.13, bu: 0.1, bd: 0.17, bc: 0, bt: 0.18, bl: 0.45, bo: 0, prieto: 0, feliz: 0, rubor: 0.1 };
const RIE = { bw: 0.2, bu: 0.0, bd: 0.13, bc: 0.09, bt: 0.32, bl: 0.4, bo: 0, risa: 1, abre: 1.0, ojoG: 1, pup: 1.05, cejaA: 0.7, cejaT: 0, enf: 0, prieto: 0, feliz: 0, rubor: 0.5 };
const PENA = { abre: 1.1, pup: 1.3, ojoG: 1.08, enf: -0.4, cejaA: 0.6, cejaT: -1, bw: 0.12, bu: 0.0, bd: 0.02, bc: -0.06, bt: 0, bl: 0, bo: 0.006, prieto: 0, feliz: 0, rubor: 0.4 };
const SERIA = { abre: 0.72, pup: 0.9, ojoG: 1, enf: 0, cejaA: 0, cejaT: 0, bw: 0.13, bu: 0, bd: 0, bc: 0, bt: 0, bl: 0, bo: 0, prieto: 0, feliz: 0, rubor: 0.1 };
const MALO = { abre: 0.82, mx: 0, my: -0.75, pup: 0.8, enf: 0.5, cejaA: 0, cejaT: 0.8, bw: 0.42, bu: 0.02, bd: 0.2, bc: 0.13, bt: 0.55 };
const VER3 = W3.X.pulido(0x17a34a, { roughness: 0.28, emissive: 0x0a5a26, emissiveIntensity: 0.55 });
const corre = (p, f, a) => { p.ti = [0.24, 0.2 * a * Math.max(0, Math.sin(f)), 0.3 * a * Math.cos(f), 0.6 * a * Math.max(0, Math.sin(f))]; p.td = [-0.24, 0.2 * a * Math.max(0, -Math.sin(f)), -0.3 * a * Math.cos(f), 0.6 * a * Math.max(0, -Math.sin(f))]; p.y = (p.y || 0) + 0.05 * a * Math.abs(Math.sin(f)); p.lado = (p.lado || 0) + 0.09 * a * Math.sin(f); return p; };
const ARRIBA = { mi: [0.8, 0.98, 0.2], md: [-0.8, 0.98, 0.2], ci: [1, -0.3, 0], cd: [-1, -0.3, 0], di: [0.3, 1, 0], dd: [-0.3, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 };
const noche = (o) => W3.X.luz(Object.assign({ hemi: 0.72, sol: 1.05, solC: 0xe6e4ff, contra: 1.0, fondo: 0x1a0f45, suelo: 0x2b1a63, cal: [1.5, 1.4, 2.6, 3.2, 0xffd9a0], col: [1.3, -2.4, 2.2, 1.6, 0xa855f7] }, o || {}));
const COHETES = [[0.0, 1.9, -1.9, 4.0, -6, 1.3, 0xff4d8d], [0.55, 2.1, 2.1, 4.6, -6.5, 1.5, 0xffd23f], [1.15, 1.8, 0.3, 5.4, -7, 1.4, 0x38e8c6], [1.5, 2.3, -2.6, 2.6, -6, 1.1, 0x8b9bff], [0.9, 2.0, 2.8, 2.4, -6.2, 1.1, 0xff8a3d]];
`;

// 0 · Gancho. Da la hora: el reloj malo se ríe y a la tarjeta se le escapan los billetes hechos confeti · 0,6 s: revienta el suelo y la lápida «R.I.P. $412 · DEC 31» la levanta en el aire ·
// «New Year's Eve»: otra campanada; tus manos intentan coger el dinero y se te deshace entre los dedos.
const E0 = function (t, s, e, W, X, F, V, K) {
  const M = e.seg[0].marcas, D = e.fin - e.ini - 0.3, TL = 0.44, TI = 0.6, TB = M[1] - 0.04, EL = 0.9, EC = 0.83, alto = 1.12 * EL - 0.02;
  camara(W, via(s, [[0, C0[0], C0[1]], [TL, [0.02, 0.94, 4.16], [0, 1.04, 0], 'r'], [TI + 0.1, [0.0, 0.84, 4.5], [0, 1.02, 0], 'g'], [TB - 0.05, [-0.1, 0.92, 4.05], [0, 1.1, 0], 'r'], [TB + 0.22, [0.0, 1.0, 5.5], [0, 1.4, 0], 'g'], [D + 0.3, [0.12, 1.02, 5.05], [0, 1.36, 0], 'r']]), sacude(s, [[0.0, 0.07], [TI, 0.09], [TB, 0.09]]));
  noche(); X.sombra(2.6, 0, 1.0, 0); K.ciudad(); K.fuegos(t, COHETES);
  // el reloj: da la campanada, se asoma por detrás de la lápida y vuelve a subir para la segunda
  const u1 = suave(tramo(s, TI - 0.08, TI + 0.2)), u2 = suave(tramo(s, TB - 0.1, TB + 0.2)), bo = imp(s, 0, 5) * Math.cos(s * 34) + (s > TB ? imp(s, TB, 5) * Math.cos((s - TB) * 34) : 0), ri = s > TI ? 0.03 * Math.sin(s * 24) * (1 - u2) : 0;
  K.reloj(Object.assign({}, RJ0, MALO, { t, y: RJ0.y + 0.36 * u1 + 0.34 * u2 + ri, x: 0.34 * u1 * (1 - u2), rz: -0.12 * u1 * (1 - u2) + 0.05 * bo, aplasta: 1 + 0.1 * bo, min: 59 + 0.5 * rebote(tramo(s, 0, 0.12)) + 0.5 * rebote(tramo(s, TB, TB + 0.12)), risa: 1, bd: 0.2 + 0.1 * Math.abs(Math.sin(s * 13)), my: -0.85, mx: -0.35 * u1 * (1 - u2), som: [0, 0.16 * Math.abs(bo), 0.2 * bo] }));
  [[0, -0.04, 1.7, 0xffe08a], [1, 0.08, 2.2, 0xff7aa8], [2, TB - 0.04, 1.9, 0xffe08a]].forEach(([k, q, r, c]) => { const P = K.REL.punto(0, 0, 0.3); X.onda(k, s, q, P[0], P[1], P[2], r, c); });
  // la lápida
  const v = rebote(tramo(s, TL, TI + 0.06)), yL = lerp(-1.25, 0, v), tb = s > TB ? 0.02 * Math.sin((s - TB) * 50) * imp(s, TB, 4) : 0; if (s > TL - 0.02) { K.lapida({ x: tb, y: yL, z: 0.42, esc: EL, rz: 0.012 * Math.sin(s * 30) * imp(s, TI, 4) }); K.tierra(s, TL + 0.02, [0, 0.03, 0.55], 0.62, 2.5, 34); F.humo(s, TL + 0.03, [-0.62, 0.04, 0.7], 0.5, 9, [-1, 0.2], 0.5); F.humo(s, TL + 0.05, [0.62, 0.04, 0.7], 0.5, 9, [1, 0.2], 0.5); F.chispas(s, TI - 0.03, [-0.6, 0.6, 0.7], 0.7, 10); F.chispas(s, TI - 0.03, [0.6, 0.6, 0.7], 0.7, 10); }
  // la tarjeta: brazos en alto con los fajos → sale despedida → sentada encima, manos en las mejillas → agarrada a la piedra
  const al = alto * v + 0.1 * Math.sin(PI * tramo(s, TL + 0.03, TI + 0.16)), tie = 0.012 * Math.sin(s * 70), ab = imp(s, 0, 6) + (s > TB ? imp(s, TB, 5) : 0);
  const p = K.guion(s, Object.assign({}, PANICO, { alto: 0.3, gorro: [1, -0.34, 0, 0.26], mx: 0.0, my: 0.95, mi: [0.74, 0.84, 0.3], md: [-0.74, 0.84, 0.3], ci: [1, -0.4, 0], cd: [-1, -0.4, 0], di: [0.2, 1, 0.1], dd: [-0.2, 1, 0.1], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.9, fd: 0.9 }),
    [[TL - 0.02, 0.06, Object.assign({}, GRITO, { my: -0.9, incl: 0.04 })], [TL + 0.04, 0.12, { alto: 0.02, ti: [0.5, 0.14, 0.24, 0.3], td: [-0.5, 0.14, 0.24, 0.3], mi: [1.0, 0.95, 0.2], md: [-1.0, 0.95, 0.2], fi: 0, fd: 0, di: [0.5, 1, 0], dd: [-0.5, 1, 0] }], [TI + 0.14, 0.14, { ti: [0.56, 0.0, 0.2, 0.5], td: [-0.56, 0.0, 0.2, 0.5], mi: [0.53, 0.36, 0.24], md: [-0.53, 0.36, 0.24], ci: [1, -0.7, 0.2], cd: [-1, -0.7, 0.2], di: [-0.16, 1, 0.05], dd: [0.16, 1, 0.05], pi: [-0.7, 0, 0.7], pd: [0.7, 0, 0.7], fi: 0.05, fd: 0.05, my: -1, bw: 0.11, bu: 0.12, bd: 0.2 }], [TI + 0.62, 0.1, { my: 0, mx: 0, incl: 0 }], [TB, 0.06, { prieto: 1, bw: 0.24, bu: 0.05, bd: 0.12, bo: 0.02, mi: [0.72, -0.06, 0.3], md: [-0.72, -0.06, 0.3], di: [-0.3, -1, 0.2], dd: [0.3, -1, 0.2], pi: [-1, 0, 0], pd: [1, 0, 0], fi: 0.5, fd: 0.5 }], [TB + 0.3, 0.1, Object.assign({}, GRITO, { my: -0.7, mx: 0, bw: 0.15 })]]);
  p.x = tie; p.y = al; p.z = 0.46; p.esc = EC; p.ola = s > TB ? 0.9 * imp(s, TB, 5) : 0; p.olaF = s * 46; p.lado = 0.04 * Math.sin(s * 17) + 0.07 * imp(s, 0, 5) * Math.sin(s * 52 + 0.9) + 0.12 * Math.sin(PI * tramo(s, TL, TI + 0.2)); p.arco = s > TB ? 0.25 * imp(s, TB, 5) : 0; if (s > TB + 0.02) { const a = s - TB; p.gorro = [1, -0.34 - 0.9 * a, 0.02 + 2.6 * a - 2.2 * a * a, 0.26 + a * 7]; } K.tarjeta(p); K.suda(s, 1, 10);
  if (s < TL + 0.06) [[1, 'mi', 0], [-1, 'md', 1]].forEach(([k, m, i]) => { const h = K.CAR.punto(m); K.fajo(i, { x: h[0], y: h[1] + 0.03, z: h[2] + 0.04, rz: 0.25 * k + 0.12 * Math.sin(s * 40), ry: 0.1, esc: 0.86 }); });
  // el dinero se va: billetes que salen de la tarjeta y se hacen confeti
  const C = K.CAR.punto([0, 0.75, 0.05]), Q = [0, 0.95, 0.55]; [-1, 1].forEach(l => K.pierde(s + 0.4, 0, { n: 15, raf: 0.75, P: [l * 0.5, Q[1], Q[2]], aP: [0.16, 0.16, 0.05], V: [l * 1.35, 1.9, 0.7], aV: [0.75, 1.0, 0.5], vida: [0.32, 0.62], esc: 0.92, sem: 2 + l, k: 14 }));
  [-1, 1].forEach(l => K.pierde(s, TI, { n: 8, raf: TB - TI, P: [l * 0.74, 1.45, 0.45], aP: [0.1, 0.3, 0.05], V: [l * 1.25, 1.4, 0.6], aV: [0.6, 0.6, 0.4], vida: [0.4, 0.7], esc: 0.9, sem: 9 + l * 2, k: 12 })); K.pierde(s, TB, { n: 11, raf: 0.5, P: [C[0] - 0.42, 1.5, 0.55], aP: [0.14, 0.3, 0.05], V: [-1.5, 0.9, 0.7], aV: [1.0, 1.3, 0.5], g: 2.6, vida: [0.45, 0.9], esc: 0.95, sem: 5, k: 16 }); K.pierde(s, TB, { n: 11, raf: 0.5, P: [C[0] + 0.42, 1.5, 0.55], aP: [0.14, 0.3, 0.05], V: [1.5, 0.9, 0.7], aV: [1.0, 1.3, 0.5], g: 2.6, vida: [0.45, 0.9], esc: 0.95, sem: 6, k: 16 });
  // tus manos: cierran el puño y dentro solo queda confeti
  if (s > TB + 0.1) { const a = suave(tramo(s, TB + 0.12, TB + 0.42)), g1 = TB + 0.62, g2 = TB + 0.86; [[1, g1, 885, 1090, 0.3], [-1, g2, 190, 1030, 1.4]].forEach(([k, g, px, py, f], i) => { const d = 2.3, P = X.enPantalla(px + 26 * Math.sin(s * 7 + f), py + lerp(760, 0, a) - 60 * Math.sin(PI * tramo(s, g - 0.12, g + 0.16)), d), B = X.enPantalla(px + 250 * k, 2350, d - 0.3), c = tramo(s, g - 0.05, g + 0.03), h = K.tuya(k, P, { desde: B, dedos: [-0.12 * k, 1, -0.28], palma: [-0.25 * k, 0.1, 1], puno: 0.12 + 0.88 * c }); if (s < g) K.suelta(h[0], h[1] + 0.12 + 0.5 * (1 - tramo(s, TB + 0.2, g)), h[2] + 0.03, 0.4 * Math.sin(s * 9), 0.2, 0.5 * k + 0.3 * Math.sin(s * 6 + i), 1.05); K.estalla(s, g, [h[0], h[1] + 0.05, h[2] + 0.05], { n: 60, k: 1.9, V: [0, 0.9, 0.2], g: 2.8, dura: 1.2, sem: 90 + i, esc: 0.9 }); }); }
};

// 1 · a) «Use it»: la tarjeta tira de su dinero hacia abajo · «lose it»: la trituradora se la lleva para arriba y hace confeti con los billetes ·
// b) «IRS rules»: tu jefe viene corriendo a devolverte el dinero y cae la reja; se estampa contra los barrotes · «can't refund it»: «NO REFUNDS», y los dedos no llegan a tocarse.
const E1 = function (t, s, e, W, X, F, V, K) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, TL = M[1] - 0.02, TC = M[2] - 0.1;
  if (s < TC) {
    const y0 = 1.56, bx = K, tira = suave(tramo(s, 0.04, M[0] + 0.16)), sube = tramo(s, TL, TL + 0.16), fin = tramo(s, TL + 0.16, TC + 0.1), my = lerp(lerp(0.12, 0.0, tira), 0.46, rebote(sube)) + 0.1 * fin + 0.02 * Math.sin(s * 42) * (1 - sube), mor = 0.5 + 0.5 * Math.sin(s * (s > TL ? 46 : 22));
    camara(W, via(s, [[0, [0.3, 1.5, 5.2], [0, 1.68, 0]], [M[0] + 0.1, [0.12, 1.4, 4.85], [0, 1.69, 0], 'r'], [TL + 0.16, [-0.05, 1.45, 4.45], [0, 1.79, 0], 'g'], [TC + 0.1, [-0.12, 1.5, 4.2], [0, 1.82, 0], 'r']]), sacude(s, [[TL + 0.06, 0.06]]));
    X.luz({ hemi: 0.6, sol: 1.0, solC: 0xffe9f6, contra: 1.0, fondo: 0x240a35, suelo: 0x341046, cal: [1.6, 0.6, 1.2, 2.6, 0xffd9a0], col: [1.5, -1.6, 2.6, 1.4, 0xff2a5a] }); X.sombra(2.2, 0, 1.4, 0); X.halo({ x: 0, y: 1.9, z: -1.2, esc: 5.4, op: 0.42, color: 0xff3a6a });
    K.tritura({ x: 0.012 * Math.sin(s * 60), y: y0, z: -0.12, esc: 0.84, rz: 0.03 * Math.sin(s * 9), aplasta: 1 + 0.04 * Math.sin(s * 30), muerde: mor, luz: s > TL && Math.floor(s * 12) % 2 === 0, cara: { abre: 0.95, my: -0.8, pup: s > TL ? 1.15 : 0.7, enf: 0.6, risa: s > TL ? 0.8 : 0 } });
    const by = y0 + 0.2 * 0.84, p = K.guion(s, { alto: 0.3, abre: 1, my: 0.9, cejaT: 0.8, cejaA: 0.1, enf: 0.25, bw: 0.17, bu: 0.02, bd: 0.05, bc: 0.0, bt: 1, rubor: 0.5, mi: [0.11, 1.12, 0.3], md: [-0.11, 1.12, 0.3], ci: [1, 0.2, 0], cd: [-1, 0.2, 0], di: [-0.5, 0.5, 0.5], dd: [0.5, 0.5, 0.5], pi: [0, 0.2, -1], pd: [0, 0.2, -1], fi: 0.95, fd: 0.95, ti: [0.3, 0, 0.3, 0], td: [-0.3, 0, 0.3, 0], incl: -0.1 }, [[TL, 0.07, Object.assign({}, GRITO, { my: 1, incl: 0.04, alto: 0.3 })], [TL + 0.04, 0.12, { ti: [0.42, -0.28, 0.1, 0.7], td: [-0.34, -0.36, 0.16, 0.7] }]]);
    p.y = my; p.z = 0.1; p.esc = 0.8; p.lado = 0.05 * Math.sin(s * (s > TL ? 21 : 13)); p.arco = 0.15; if (s > TL) { p.ti = [0.42 + 0.1 * Math.sin(s * 26), -0.24 + 0.08 * Math.cos(s * 26), 0.12, 0.7]; p.td = [-0.36 + 0.1 * Math.sin(s * 26 + 2), -0.3 + 0.08 * Math.cos(s * 26 + 2), 0.12, 0.7]; } K.tarjeta(p); K.suda(s, 1, 8);
    // tira de billetes de las manos a los dientes
    const A = K.CAR.punto('mi'), B = K.CAR.punto('md'), P = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2], Q = [0, by, 0.22], paso = 0.3, L = Math.hypot(P[0] - Q[0], P[1] - Q[1], P[2] - Q[2]), corre = s < TL ? -0.3 * tira : 2.6 * (s - TL); for (let i = -1; i < Math.ceil(L / paso) + 2; i++) { const u = (i * paso + (((corre % paso) + paso) % paso) - 0.12) / L; if (u < -0.12 || u > 1.02) continue; K.suelta(lerp(P[0], Q[0], u) + 0.02 * Math.sin(s * 30 + i), lerp(P[1], Q[1], u), lerp(P[2], Q[2], u) + 0.012 * (i % 2), 0.1 * (i % 2 ? 1 : -1), 0.25 * Math.sin(i * 2 + s * 12), PI / 2 + 0.07 * (i % 2 ? 1 : -1), 0.95); }
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].forEach(i => { const q = 0.02 + i * 0.11 - 0.3; if (q > TC) return; [-1, 1].forEach(k => K.estalla(s, q, [k * 0.58, y0 + 0.22, 0.3], { n: s > TL ? 26 : 12, k: 1.5, V: [k * 0.9, 0.3, 0.7], g: 3, dura: 1.3, sem: i * 2 + (k > 0 ? 1 : 0), esc: 0.95 })); });
  } else {
    const TR = M[3] - 0.02, TG = TR + 0.16, TJ = Math.max(TG + 0.2, M[4] + 0.02), TN = R[3].ini + 0.06, bar = rebote(tramo(s, TR, TG + 0.1)), a = s - TJ;
    camara(W, via(s, [[TC, [-0.5, 1.2, 4.9], [0.02, 1.2, -0.3]], [TR, [-0.34, 1.12, 4.5], [0.02, 1.2, -0.3], 'r'], [TG + 0.12, [-0.1, 1.14, 4.85], [0.02, 1.26, -0.3], 'g'], [TJ - 0.03, [0.0, 1.14, 4.7], [0.02, 1.24, -0.3], 'r'], [TJ + 0.1, [-0.02, 1.5, 3.62], [0.0, 1.54, -0.6], 'g'], [TN - 0.08, [0.05, 1.5, 3.5], [0.02, 1.55, -0.6], 'r'], [TN + 0.12, [0.04, 1.16, 4.6], [0.02, 1.24, -0.3], 'g'], [D + 0.3, [-0.06, 1.14, 4.2], [0.0, 1.2, -0.3], 'r']]), sacude(s, [[TG, 0.1], [TJ, 0.07], [TN, 0.06]]));
    X.luz({ hemi: 0.95, sol: 1.05, solC: 0xfff0dc, contra: 0.9, fondo: 0x2b3f86, suelo: 0x3a4d8c, cal: [1.9, 0.6, 2.2, 0.9, 0xffdcb4], col: [0.8, -2.0, 1.6, 2.2, 0x5aa0ff] }); X.sombra(2.6, 0, 1.0, -0.4); K.arco({ z: -0.72 }); X.halo({ x: 0.1, y: 1.4, z: -5.2, esc: 7, op: 0.5, color: 0xffc27a });
    K.reja({ x: 0, y: lerp(2.9, 0, tramo(s, TR, TG) * tramo(s, TR, TG)) + 0.1 * Math.abs(Math.sin((s - TG) * 16)) * imp(s, TG, 7) * (s > TG ? 1 : 0), z: -0.42 + (s > TJ ? 0.05 * Math.sin(a * 44) * imp(s, TJ, 6) : 0), rx: s > TJ ? 0.05 * Math.sin(a * 40) * imp(s, TJ, 6) : 0 }); F.humo(s, TG, [0, 0.05, -0.2], 1.1, 26, null, 0.6); F.chispas(s, TG, [0, 0.1, -0.1], 1.2, 26);
    // el jefe: corre con el saco, se estampa, se queda pegado y estira el brazo
    K.banda('papa', 'YOUR BOSS'); const co = tramo(s, TC - 0.05, TJ), ch = s > TJ, zJ = lerp(-4.0, -0.78, co), f = s * 21, res = ch ? 0.1 * tramo(a, 0.1, 0.45) : 0, es = 1.08;
    const pj = F.guion(s, { incl: 0.16, abre: 1.05, my: -0.25, mx: -0.35, bw: 0.3, bu: 0, bd: 0.16, bc: 0.12, bt: 0.45, cejaA: 0.5, cab: [0.02, -0.12, 0] }, [[TJ - 0.12, 0.08, { ojoG: 1.3, abre: 1.2, pup: 0.4, bw: 0.17, bu: 0.1, bd: 0.2, bc: 0, bt: 0.2, cejaA: 1.2 }], [TJ, 0.05, { incl: 0.06, prieto: 1, abre: 0.05, bw: 0.24, bu: 0.05, bd: 0.05, bt: 1, cejaA: -0.2, cejaT: 0.6, cab: [-0.1, 0.0, 0.16] }], [TJ + 0.42, 0.14, { prieto: 0, abre: 1.0, ojoG: 1.05, pup: 1.2, enf: -0.4, cejaT: -0.9, cejaA: 0.6, bw: 0.18, bu: 0, bd: 0.03, bc: -0.07, bt: 0, mx: -0.7, my: -0.6, cab: [0.1, -0.16, 0.06] }]]);
    Object.assign(pj, { x: 0.42, y: ch ? 0 : 0.07 * Math.abs(Math.sin(f)), z: zJ - res, esc: es, ry: -0.1, aplasta: ch ? 1 + 0.1 * Math.sin(a * 32) * imp(s, TJ, 5) : 1, ti: ch ? [0.16, 0, 0.04, 0] : [0.13, 0.2 * Math.max(0, Math.sin(f)), 0.26 * Math.cos(f), 0.4], td: ch ? [-0.16, 0, 0.04, 0] : [-0.13, 0.2 * Math.max(0, -Math.sin(f)), -0.26 * Math.cos(f), 0.4] });
    const est = ch ? suave(tramo(s, TN - 0.1, TN + 0.25)) : 0; pj.mi = [0.32, 1.0, 0.36]; pj.di = [-0.3, 0.6, 0.6]; pj.pi = [-0.8, 0, 0.3]; pj.fi = 0.4; pj.md = [lerp(-0.26, -0.36, est), lerp(1.0, 0.98, est), lerp(0.36, 0.78, est)]; pj.dd = [lerp(0.3, -0.25, est), lerp(0.6, -0.12, est), 0.6]; pj.pd = [0.7 - 0.7 * est, est, 0.3]; pj.fd = lerp(0.4, 0.0, est); F.persona('papa', pj);
    const fl = ch ? 0.42 : 1; K.saco({ x: 0.45, y: 0.62 + pj.y, z: zJ + (ch ? 0.17 : 0.36), esc: 0.62, fino: fl, rz: 0.08 * Math.sin(f) * (ch ? 0 : 1), aplasta: ch ? 1 + 0.12 * Math.sin(a * 30) * imp(s, TJ, 5) : 1 });
    if (ch) { F.golpe(1, s, TJ, [0.42, 1.55, -0.98], 0.7); F.humo(s, TJ, [0.42, 1.0, -0.3], 0.6, 12, null, 0.4); X.lluvia(s, TJ, { n: 26, dur: 0.12, de: [0.45, 1.0, -0.5], abre: [0.2, 0.2, 0.05], v: [0, 1.5, 1.4], dv: [1.6, 0.8, 0.8], suelo: 0.01, esc: 0.5, sem: 4 }); }
    // la tarjeta: saluda, celebra… reja… intenta llegar… llora a chorro
    const p = K.guion(s, Object.assign({}, RIE, { alto: 0.3, mx: 0.75, my: 0.4, mi: [0.9, 0.8, 0.2], md: [-0.86, 0.72, 0.2], ci: [1, -0.4, 0], cd: [-1, -0.4, 0], di: [0.3, 1, 0], dd: [-0.3, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0, ry: 0.36 }), [[TR + 0.02, 0.08, Object.assign({}, GRITO, { mx: 0.5, my: 0.7, mi: [0.8, 0.5, 0.3], md: [-0.8, 0.5, 0.3] })], [TJ + 0.36, 0.14, Object.assign({}, PENA, { mx: 0.9, my: 0.35, mi: [0.98, 0.72, -0.16], di: [0.6, 0.5, -0.6], pi: [0, 1, 0.2], ci: [0.4, -1, 0], fi: 0, md: [-0.7, 0.2, 0.3], ry: 0.42, lado: -0.08 })], [TN + 0.02, 0.1, { bw: 0.2, bu: 0.06, bd: 0.16, bc: -0.05, bt: 0.2, bl: 0.4, my: 0.2, mx: 0, ry: 0.12, enf: -0.6, mi: [0.7, 0.24, 0.3], di: [0.1, -1, 0.3], pi: [-1, 0, 0] }]]);
    p.x = -0.46; p.z = 0.5; p.esc = 0.7; p.y = s < TR ? 0.16 * Math.abs(Math.sin(s * 11)) : 0; p.lado = (p.lado || 0) + 0.07 * imp(s, TG, 6) * Math.sin(s * 44); if (s > TN) p.bd = 0.12 + 0.07 * Math.abs(Math.sin(s * 15)); K.tarjeta(p); if (s > TN + 0.04) K.llora(s, TN + 0.04, 99, 0.95);
    if (s > TN - 0.1) K.letrero('nore', 'NO REFUNDS', { w: 1.5, h: 0.42 }, { x: 0.36, y: 0.86, z: -0.16 + 1.6 * (1 - tramo(s, TN - 0.1, TN)), rz: -0.09 + 0.05 * Math.sin((s - TN) * 30) * imp(s, TN, 6), esc: 0.82 * (1 + 0.7 * (1 - tramo(s, TN - 0.1, TN))) }); F.golpe(2, s, TN, [0.36, 0.86, -0.36], 0.8);
  }
};

// 2 · Tres puertas, como en un concurso. 1: «CARRYOVER up to $680», la barra de altura «MAX $680» y la tarjeta, que mide 412 $, cabe y se ve en 2027 · 2: «GRACE PERIOD 2½ MONTHS», le salen
// disparadas las hojas de enero, febrero y medio marzo · 3: «NOTHING», se tira en plancha… y detrás hay una pared de ladrillo · «Check yours today»: se despega y te lo pide en la cara.
const E2 = function (t, s, e, W, X, F, V, K) {
  const M = e.seg.flatMap(g => g.marcas), R = e.seg.flatMap(g => g.res), D = e.fin - e.ini - 0.3, ES = 0.7, XP = [-1.8, 0, 1.8], TB = M[1] - 0.06, T2 = M[2] - 0.12, N = M[4] - 0.02, T3 = Math.min(M[3] - 0.06, N - 0.6), T4 = M[5] - 0.12, B = [R[1].ini - 0.1, R[1].ini + 0.2, R[1].ini + 0.5], TP = R[R.length - 1].ini + 0.1;
  camara(W, via(s, [[0, [-1.6, 1.3, 4.6], [-1.75, 1.16, 0]], [0.36, [-1.84, 1.18, 3.95], [-1.8, 1.14, 0], 'r'], [T2 - 0.04, [-1.76, 1.16, 3.78], [-1.8, 1.14, 0], 'r'], [T2 + 0.24, [0.07, 1.16, 3.98], [0, 1.14, 0], 'g'], [T3 - 0.02, [-0.05, 1.15, 3.78], [0, 1.14, 0], 'r'], [T3 + 0.24, [1.74, 1.16, 4.0], [1.8, 1.14, 0], 'g'], [N, [1.78, 1.15, 3.9], [1.8, 1.14, 0], 'r'], [N + 0.14, [1.8, 1.14, 3.72], [1.8, 1.13, 0], 'g'], [T4, [1.82, 1.14, 3.84], [1.8, 1.14, 0], 'r'], [D + 0.3, [1.79, 1.14, 3.76], [1.8, 1.14, 0], 'r']]), sacude(s, [[TB + 0.12, 0.04], [B[0], 0.03], [B[1], 0.03], [B[2], 0.04], [N, 0.12], [T4 + 0.26, 0.05]]));
  X.luz({ hemi: 0.85, sol: 1.05, solC: 0xfff0dc, contra: 0.5, fondo: 0x16285c, suelo: 0x6f86c4, cal: [1.1, s < T2 ? -1.0 : s < T3 ? 0.8 : 2.6, 2.4, 2.4, 0xffd9a0], col: [0.7, 0, 2.6, 2.6, 0x7fb4ff] }); K.pared();
  const ab = [rebote(tramo(s, 0.02, 0.34)), rebote(tramo(s, T2 + 0.16, T2 + 0.42)), rebote(tramo(s, N - 0.3, N - 0.06))]; XP.forEach((x, i) => { K.puerta(i, { x, y: 0, z: 0, esc: ES, abre: ab[i] }); X.sombra(0.9, x, 0.4, 0); });
  if (s < T2 + 0.1) {   // puerta 1
    const u = suave(tramo(s, 0.04, 0.44)), p = K.guion(s, Object.assign({}, RIE, ARRIBA, { alto: 0.3, my: 0.2 }), [[TB, 0.08, Object.assign({}, GRITO, { my: 1, mi: [0.62, 1.0, 0.2], md: [-0.62, 1.0, 0.2] })], [TB + 0.34, 0.12, { mi: [0.66, 0.3, 0.2], md: [-0.66, 0.3, 0.2], di: [0.1, -1, 0.3], dd: [-0.1, -1, 0.3], my: 0.95, bw: 0.12, bu: 0, bd: 0.03, bc: -0.02, bt: 0, bl: 0 }], [Math.max(TB + 0.6, R[0].ini + 0.3), 0.12, Object.assign({}, RIE, ARRIBA, { my: 0, feliz: 1 })]]);
    p.x = lerp(-1.12, XP[0], u); p.z = lerp(1.5, 0.12, u); p.y = 0.38 * Math.sin(PI * u) + (s > TB + 0.7 ? 0.05 * Math.abs(Math.sin(s * 14)) : 0); p.ry = lerp(-2.6, 0, suave(tramo(s, 0.2, 0.52))); p.esc = 0.64; p.aplasta = 1 - 0.16 * imp(s, TB + 0.1, 6) * (s > TB ? 1 : 0); K.tarjeta(p);
    const b = rebote(tramo(s, TB - 0.12, TB + 0.16)); if (s > TB - 0.12) K.barra({ x: XP[0], y: lerp(1.5, 0.895, b), z: 0.035, esc: 0.72, rz: 0.05 * Math.sin((s - TB) * 16) * imp(s, TB, 3) }); [-1, 1].forEach(l => K.estalla(s, 0.36, [XP[0] + l * 0.45, 0.8, 0.2], { n: 40, k: 1.6, V: [l * 0.4, 1.2, 0.8], g: 2.6, dura: 1.6, sem: 7 + l })); X.halo({ x: XP[0], y: 0.75, z: -0.5, esc: 2.4, op: 0.5, color: 0xffe9a8 }); }
  else if (s < T3 + 0.12) {   // puerta 2
    const u = suave(tramo(s, T2 + 0.06, T2 + 0.36)), h = (b) => Math.sin(PI * tramo(s, b, b + 0.24)), p = K.guion(s, Object.assign({}, RIE, { alto: 0.3, mx: 0.3, mi: [0.72, 0.3, 0.3], md: [-0.72, 0.3, 0.3] }), [[B[0] - 0.02, 0.07, { mi: [0.66, 0.72, 0.26], di: [0, 1, 0], pi: [0, 0, 1], fi: 0.5, mx: 0.8, my: 0.3, abre: 1.2, pup: 0.7, bw: 0.13, bu: 0.06, bd: 0.12, bc: 0 }], [B[1] - 0.02, 0.07, { md: [-0.66, 0.72, 0.26], dd: [0, 1, 0], pd: [0, 0, 1], fd: 0.5, mx: -0.8 }], [B[2] - 0.02, 0.07, { mx: 0, my: 1, prieto: 1 }], [B[2] + 0.2, 0.1, Object.assign({}, RIE, { my: 0 })]]);
    p.x = lerp(-1.3, 0.0, u); p.z = 1.0; p.y = 0.12 + 0.2 * Math.sin(PI * u) + 0.1 * (h(B[0]) + h(B[1]) + h(B[2])); p.ry = lerp(0.9, 0, u); p.esc = 0.62; p.lado = 0.05 * Math.sin(s * 9); p.aplasta = 1 - 0.14 * (s > B[2] ? imp(s, B[2], 7) : 0); K.tarjeta(p);
    const L = K.CAR.punto('mi'), Q = K.CAR.punto('md'), C = K.CAR.punto('cima'); [[L, 0.13, 0.03, -0.1], [Q, 0.13, 0.03, 0.12], [C, 0.2, 0.12, 0.16]].forEach(([P, dy, dz, rz], i) => { const v = sale(tramo(s, B[i] - 0.22, B[i])); if (v <= 0) return; K.hoja(i, { x: lerp(0, P[0] + (i === 2 ? 0.08 : 0), v), y: lerp(0.6, P[1] + dy, v) + 0.3 * Math.sin(PI * v), z: lerp(-0.4, P[2] + dz, v), rx: (1 - v) * 5, ry: (1 - v) * 3, rz: rz + 0.05 * Math.sin(s * 11 + i), esc: 0.55 * (0.4 + 0.6 * v) }); F.chispas(s, B[i], [P[0], P[1] + dy, P[2] + 0.1], 0.5, 10); });
    X.halo({ x: 0, y: 0.75, z: -0.5, esc: 2.2, op: 0.5, color: 0xffc766 }); }
  else {   // puerta 3 y primer plano
    const v = suave(tramo(s, T4, T4 + 0.28)), u = tramo(s, T3 + 0.1, N), cae = Math.pow(tramo(s, N + 0.42, T4), 1.6), a = s - N, p = K.guion(s, Object.assign({}, RIE, { alto: 0.3, incl: 0.34, mi: [0.5, 1.2, 0.5], md: [-0.5, 1.2, 0.5], ci: [1, 0, 0], cd: [-1, 0, 0], di: [0, 1, 0.3], dd: [0, 1, 0.3], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0, ti: [0.24, 0.1, -0.4, 1.2], td: [-0.24, -0.05, -0.45, 1.2] }), [[N - 0.02, 0.04, { incl: 0, mi: [0.95, 0.98, 0.03], md: [-0.95, 0.98, 0.03], ti: [0.52, -0.1, 0.02, 1.2], td: [-0.52, -0.1, 0.02, 1.2], di: [0.6, 1, 0], dd: [-0.6, 1, 0] }], [T4, 0.16, Object.assign({}, GRITO, { mi: [0.62, -0.05, 0.34], md: [-0.62, -0.05, 0.34], ti: [0.26, 0, 0.1, 0.3], td: [-0.26, 0, 0.1, 0.3], di: [-0.3, 0.6, 0.4], dd: [0.3, 0.6, 0.4] })], [T4 + 0.32, 0.1, { bw: 0.17, bu: 0.03, bd: 0.12, bc: 0, pup: 0.9, ojoG: 1.1, cejaA: 0.8, cejaT: -0.3 }]]);
    p.x = s < N ? lerp(2.15, 1.8, u) : 1.8; p.y = s < N ? lerp(0.1, 0.42, u) + 0.25 * Math.sin(PI * u) : lerp(lerp(0.42, 0.02, cae), 0.6, v); p.z = s < N ? lerp(2.9, 0.1, u * u * 0.4 + u * 0.6) : lerp(0.1, 2.16, v); p.ry = PI * (1 + v); p.esc = 0.62; p.aplasta = s > N && s < T4 ? 1 + 0.22 * imp(s, N, 5) * Math.cos(a * 36) : 1; p.lado = s < N ? 0.25 * (1 - u) : 0.14 * (1 - v) * tramo(s, N + 0.3, T4); if (v > 0.9) { p.bd = 0.05 + 0.1 * Math.abs(Math.sin(s * 13)); p.y += 0.012 * Math.sin(s * 9); p.lado = 0.05 * Math.sin(s * 5); } K.tarjeta(p);
    F.golpe(2, s, N, [1.8, 0.92, 0.02], 0.95); F.humo(s, N, [1.8, 0.5, 0.25], 0.8, 16, null, 0.45); F.chispas(s, N, [1.8, 0.95, 0.3], 1.2, 22); if (v > 0.5) K.suda(s, 0.7, 6);
    if (s > TP - 0.12) { const w = tramo(s, TP - 0.12, TP); K.letrero('chk', ['CHECK YOUR PLAN', 'TODAY'], { w: 1.7, h: 0.72, k: [0.46, 0.54], fondo: '#e11d2e', tinta: ['#ffffff', '#ffe066'], borde: '#ffffff', canto: 0x8a0f1c }, { x: 1.8, y: 0.85, z: 2.36 + 0.7 * (1 - w), esc: 0.36 * (1 + 0.6 * (1 - w)), rz: -0.05 + 0.04 * Math.sin((s - TP) * 30) * imp(s, TP, 6) }); } }
};

// 3 · Se tira de cabeza al carrito. Cada producto le cae encima, la transforma y le baja la cifra: gafas (167 $), lentillas (57 $), crema (35 $), analgésico —que le hace el chichón— (21 $) y tiritas —que lo tapan— (0 $).
const E3 = function (t, s, e, W, X, F, V, K) {
  const M = e.seg[0].marcas, D = e.fin - e.ini - 0.3, H = [1, 2, 3, 4, 5].map(i => M[i] + 0.05), TC = M[6] - 0.02, Q = [412, 167, 57, 35, 21, 0], NO = ['gafas', 'lentillas', 'crema', 'pastillas', 'tiritas'], Y0 = 0.86, EC = 0.8, TJ = Math.max(0.36, M[0] - 0.1), av = 3.0 * s;
  camara(W, via(s, [[0, [0.5, 2.1, 4.3], [0, 1.45, 0]], [TJ, [0.16, 1.5, 3.7], [0, 1.24, 0], 'r'], [H[0], [-0.12, 1.42, 3.5], [0, 1.24, 0], 'r'], [H[1], [0.14, 1.4, 3.4], [0, 1.25, 0], 'r'], [H[2], [-0.1, 1.4, 3.35], [0, 1.25, 0], 'r'], [H[3], [0.1, 1.4, 3.4], [0, 1.25, 0], 'r'], [H[4], [-0.06, 1.4, 3.3], [0, 1.25, 0], 'r'], [TC, [0, 1.38, 3.3], [0, 1.24, 0], 'r'], [TC + 0.2, [0, 1.5, 4.0], [0, 1.2, 0], 'g'], [D + 0.3, [0.1, 1.46, 3.8], [0, 1.2, 0], 'r']]), sacude(s, [[TJ, 0.07]].concat(H.map(h => [h, 0.045]), [[TC + 0.1, 0.06]])));
  X.luz({ hemi: 0.95, sol: 1.0, solC: 0xffffff, contra: 0.5, fondo: 0x9fcdf5, suelo: 0xcfdcf0, cal: [0.5, -1.4, 2.4, 2.4, 0xffe0b0], col: [0.5, 1.6, 2.4, 2.4, 0x9fd0ff] }); K.pasillo(av); X.sombra(1.5, 0, 0, 0.012);
  const bot = imp(s, TJ, 6) * (s > TJ ? 1 : 0), hit = H.reduce((a, h) => a + (s > h ? imp(s, h, 7) : 0), 0), idx = H.filter(h => s >= h).length; K.carro({ x: 0, y: 0.05 * Math.abs(Math.sin((s - TJ) * 16)) * bot + 0.006 * Math.abs(Math.sin(s * 31)), z: 0, rueda: av / 0.07, incl: -0.06 * bot, lado: 0.012 * Math.sin(s * 23) });
  const u = tramo(s, TJ - 0.44, TJ), base = Object.assign({}, GRITO, ARRIBA, { alto: 0.1, ti: [0.2, -0.42, 0.12, 0], td: [-0.2, -0.42, 0.12, 0], biz: 0 }), AS = { mi: [0.62, 0.12, 0.42], md: [-0.62, 0.12, 0.42], di: [0, 0.4, 1], dd: [0, 0.4, 1], pi: [0, -1, 0], pd: [0, -1, 0], fi: 0.5, fd: 0.5 };
  const p = K.guion(s, base, [[TJ, 0.1, Object.assign({}, SERIA, AS, { abre: 1, cejaA: 0.9, cejaT: 0.3, bw: 0.12, bc: 0.03, my: 0 })], [H[0], 0.07, { gafas: 1, abre: 1.2, ojoG: 1.2, pup: 1.1, bw: 0.17, bu: 0.0, bd: 0.12, bc: 0.08, bt: 0.32, bl: 0.3 }], [H[1], 0.07, { gafas: 0, lente: 1, ojoG: 1.12, pup: 0.75, abre: 1.2, bw: 0.12, bu: 0.05, bd: 0.1, bc: 0, mx: 0 }], [H[1] + 0.22, 0.1, Object.assign({}, RIE)], [H[2], 0.06, { crema: 1, prieto: 1, risa: 0, bw: 0.2, bu: 0.0, bd: 0.03, bc: -0.04, bt: 1 }], [H[2] + 0.24, 0.1, Object.assign({}, RIE, { feliz: 1 })], [H[3], 0.05, { chichon: 1, feliz: 0, prieto: 1, risa: 0, bw: 0.22, bu: 0.06, bd: 0.14, bc: -0.05, bl: 0.6 }], [H[3] + 0.18, 0.1, { prieto: 0, abre: 1.1, biz: 1, pup: 0.6, bw: 0.14, bu: 0, bd: 0.05, bl: 0.7, cejaA: 0.6, cejaT: -0.9 }], [H[4], 0.06, { tirita: 1, biz: 0, prieto: 1 }], [H[4] + 0.2, 0.1, Object.assign({}, RIE, { feliz: 1, rubor: 0.9 })], [TC, 0.1, Object.assign({}, RIE, ARRIBA, { feliz: 0, abre: 1.1, bd: 0.17 })]]);
  p.x = lerp(1.5, 0, suave(u)); p.y = s < TJ ? lerp(1.9, Y0, u) + 1.0 * Math.sin(PI * u) : Y0 - 0.07 * hit + 0.05 * bot + (s > TC ? 0.07 * Math.abs(Math.sin((s - TC) * 13)) : 0); p.z = lerp(1.2, 0.0, suave(u)); p.rz = -2 * PI * (1 - suave(u)); p.esc = EC; p.aplasta = 1 - 0.13 * hit - 0.18 * bot; p.lado = 0.05 * Math.sin(s * 8) + (s < TJ ? 0 : 0.1 * hit * (idx % 2 ? 1 : -1)); p.arco = 0.35 * hit; p.monto = '$' + (idx ? Math.round(lerp(Q[idx - 1], Q[idx], suave(tramo(s, H[idx - 1], H[idx - 1] + 0.2)))) : 412); p.mCol = idx > 4 ? '#138a43' : idx && s < H[idx - 1] + 0.26 ? '#d1121f' : '#0b3a6e'; K.tarjeta(p);
  // los productos: caen, rebotan en la cabeza con la etiqueta a la vista y van al carrito
  const RE = [[-0.3, 0.7, 0.08], [0.3, 0.7, 0.08], [-0.32, 0.78, 0.2], [0.32, 0.8, 0.2], [0, 0.74, 0.24]]; NO.forEach((n, i) => { const h = H[i], l = i % 2 ? 1 : -1, a = s - h; if (a < -0.34) return; const A = [l * 0.1, 1.72, 0.34], C = [l * 0.34, 1.76, 0.8], Z = RE[i]; if (a < 0) { const v = tramo(s, h - 0.34, h); K.prod(n, { x: A[0], y: lerp(3.3, A[1], v * v), z: A[2], rz: l * 0.9 * (1 - v), esc: 1.15 }); return; } const v = tramo(a, 0, 0.62), w = suave(v), f = (q) => (1 - w) * (1 - w) * A[q] + 2 * w * (1 - w) * C[q] + w * w * Z[q]; K.prod(n, { x: f(0), y: f(1), z: f(2), rz: -l * 0.22 * Math.sin(PI * v), ry: -l * 0.2 * Math.sin(PI * v), esc: lerp(1.2, 0.72, Math.pow(w, 2)) }); F.golpe(i % 3, s, h, [l * 0.1, 1.58, -0.08], 0.46); });
  K.estalla(s, H[2], [0, 1.32, 0.35], { n: 80, k: 2.0, V: [0, 0.5, 0.6], g: 4, dura: 0.9, esc: 1.3, sem: 41, cols: [4] }); F.chispas(s, H[1], [0.17, 1.42, 0.2], 0.6, 14); F.chispas(s, H[4], [0.24, 1.66, 0.2], 0.6, 14);
  if (s > TC - 0.02) { [-1, 1].forEach(l => K.estalla(s, TC + 0.06, [l * 0.8, 1.0, 0.6], { n: 130, k: 2.4, V: [-l * 0.7, 2.6, 0], g: 3, dura: 1.9, sem: 60 + l })); X.cae('cero', '$0 LOST!', s, TC + 0.1, { px: 540, py: 1390, d: 1.5, alto: 250, max: 960, rz: -0.04, mat: VER3 }); }
};

// 4 · El recibo cae del cielo y se le estampa «DEC 31» · el reloj viene a tragarse lo que quede: aspira con todas sus fuerzas… y no hay nada, 0 $. La tarjeta, agarrada a su recibo, le saca la lengua.
const E4 = function (t, s, e, W, X, F, V, K) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, TS = R[0].ini - 0.02, TG = M[1] - 0.08, TF = Math.min(TG + 0.98, D - 0.5), TOD = { gafas: 0, lente: 0, tirita: 1, chichon: 1, crema: 0, monto: '$0', mCol: '#138a43' };
  noche({ hemi: 0.85, fondo: 0x24145c, suelo: 0x34246f }); K.ciudad(); K.fuegos(t, COHETES);
  if (s < TG) {
    const u = rebote(tramo(s, 0.0, 0.34)), g = s > TS ? imp(s, TS + 0.02, 5) : 0; camara(W, via(s, [[0, [0.4, 1.5, 4.6], [0, 1.3, 0]], [0.36, [0.1, 1.4, 4.0], [0.02, 1.26, 0], 'r'], [TS, [-0.04, 1.36, 3.75], [0.02, 1.26, 0], 'r'], [TS + 0.16, [0, 1.36, 4.05], [0.02, 1.26, 0], 'g'], [TG + 0.1, [0.04, 1.36, 3.85], [0.02, 1.26, 0], 'r']]), sacude(s, [[0.2, 0.04], [TS + 0.02, 0.1]])); X.sombra(1.8, 0, 0.4, 0);
    K.recibo({ x: -0.2, y: lerp(3.6, 1.0, u), z: 0, esc: 0.86, rz: 0.03 + 0.03 * Math.sin(s * 7) * (1 - g) - 0.06 * g, onda: 0.5 + 0.7 * g, fase: -s * 9, sello: tramo(s, TS - 0.1, TS) });
    const p = K.guion(s, Object.assign({}, RIE, TOD, { alto: 0.3, my: 0.9, mx: -0.7, mi: [0.74, 0.5, 0.3], md: [-0.86, 0.86, -0.1], dd: [-0.4, 1, 0], pd: [0, 0, 1], fd: 0.8 }), [[TS, 0.05, { prieto: 1, bw: 0.2, bu: 0.02, bd: 0.05, bt: 1, mi: [0.8, 0.98, 0.2], di: [0.4, 1, 0] }], [TS + 0.26, 0.1, Object.assign({}, RIE, { mx: 0, my: 0.2, feliz: 0 })]]); p.x = 0.33; p.z = 0.62; p.y = 0.05 * Math.abs(Math.sin(s * 9)) + 0.16 * Math.sin(PI * tramo(s, TS, TS + 0.26)); p.esc = 0.6; p.ry = -0.12; p.lado = 0.05 * Math.sin(s * 9); K.tarjeta(p);
    X.cae('dic31', 'DEC 31', s, TS, { px: 540, py: 960, d: 1.5, alto: 300, max: 940, rz: -0.06, mat: X.ROJO3 }); F.golpe(0, s, TS, [-0.1, 1.0, -0.4], 0.95); F.chispas(s, TS, [0, 1.3, 0.6], 1.6, 30); [-1, 1].forEach(l => K.estalla(s, TS, [l * 0.6, 1.3, 0.4], { n: 60, k: 2.2, V: [l, 1.2, 0.8], g: 3, dura: 1.4, sem: 20 + l }));
  } else {
    const a = s - TG, asp = tramo(a, 0.22, 0.4) * (1 - tramo(s, TF - 0.05, TF + 0.05)), tr = s > TF; camara(W, via(s, [[TG, [0.3, 1.3, 4.9], [0, 1.4, 0]], [TG + 0.26, [0.04, 1.24, 4.5], [0.07, 1.38, 0], 'g'], [TF, [0.0, 1.2, 4.12], [0.08, 1.36, 0], 'r'], [TF + 0.14, [0.05, 1.22, 4.4], [0.08, 1.36, 0], 'g'], [D + 0.3, [0.1, 1.22, 4.18], [0.08, 1.36, 0], 'r']]), sacude(s, [[TG + 0.22, 0.05]])); X.sombra(1.8, 0, 0.6, 0);
    const y = lerp(4.2, 1.8, rebote(tramo(a, 0, 0.26))), inf = 1 + 0.09 * asp + 0.02 * asp * Math.sin(s * 60); K.reloj(tr ? { x: 0, y: y - 0.05, z: -0.35, esc: 0.62, rx: 0.12, t, min: 60, aplasta: 0.86 + 0.06 * Math.sin((s - TF) * 26) * imp(s, TF, 3), abre: 0.95, my: -0.7, pup: 1.2, enf: -0.6, cejaA: 0.5, cejaT: -1, bw: 0.2, bu: 0, bd: 0.02, bc: -0.1, bt: 0, som: [0.04, -0.13, -0.34] } : { x: 0.012 * asp * Math.sin(s * 70), y, z: -0.35, esc: 0.62 * inf, rx: 0.16, t, min: 60, abre: lerp(0.9, 1.25, asp), my: -0.9, pup: 0.7, enf: 0.4 * (1 - asp), cejaA: asp, cejaT: 0.6, bw: lerp(0.42, 0.17, asp), bu: 0.02 + 0.16 * asp, bd: lerp(0.2, 0.24, asp), bc: 0.12 * (1 - asp), bt: 0.4 * (1 - asp), som: [0, 0.02, 0] });
    const B = K.REL.punto(0, -0.42, 0.25); if (asp > 0.05) K.aspira(s, B, { n: 34, R: 1.0, k: asp, dz: 1.7 }); if (tr) { F.humo(s, TF, [B[0], B[1] - 0.05, B[2] + 0.1], 0.35, 9, [0, -0.4], 0.35); K.estalla(s, TF, B, { n: 5, k: 0.7, V: [0, -0.1, 1.0], g: 1.6, dura: 1.6, sem: 77, esc: 1.5 }); }
    const p = K.guion(s, Object.assign({}, TOD, { alto: 0.3, abre: 0.62, my: 0.85, mx: 0, pup: 0.9, cejaA: 0.2, cejaT: 0.5, bw: 0.15, bu: 0, bd: 0.0, bc: 0.03, mi: [0.44, 0.3, 0.44], md: [-0.44, 0.44, 0.44], di: [-1, 0.2, 0], dd: [1, 0.2, 0], pi: [0, 0, -1], pd: [0, 0, -1], fi: 0.7, fd: 0.7 }), [[TG + 0.3, 0.1, { prieto: 1, bt: 1, bw: 0.2, bd: 0.03 }], [TF, 0.07, Object.assign({}, RIE, { my: 0.6, risa: 0, bw: 0.18, bd: 0.1, bl: 1, bt: 0.2, cejaA: 0.9, abre: 0.9 })], [TF + 0.36, 0.1, Object.assign({}, RIE, { my: 0, feliz: 1, rubor: 1 })]]); p.x = 0; p.z = 0.7; p.esc = 0.86; p.y = tr ? 0.06 * Math.abs(Math.sin((s - TF) * 12)) : 0.05 * asp * Math.abs(Math.sin(s * 30)); p.arco = -0.3 * asp; p.ola = 0.7 * asp; p.olaF = s * 50; p.lado = 0.04 * Math.sin(s * 8); K.tarjeta(p);
    const h = K.CAR.punto([0.0, 0.16, 0.3]); K.recibo({ x: h[0] + 0.39, y: h[1] + 0.33 + 0.1 * asp, z: h[2] + 0.02, esc: 0.42, rz: -0.18 + 0.12 * Math.sin(s * (asp > 0.1 ? 34 : 7)) - 0.03 * asp, onda: 0.4 + 1.3 * asp, fase: -s * (asp > 0.1 ? 40 : 8), sello: 1 });
  }
};

// 5 · Un cajón de los trastos: dentro duerme otra tarjeta, olvidada, con polvo y telarañas · un avión de papel le trae el mensaje y le da en la frente · «forgot»: abre los ojos, oye la campanada, grita ·
// la cámara se mete en su pupila… y sale por la de la tarjeta del principio: el último fotograma es el primero.
const E5 = function (t, s, e, W, X, F, V, K) {
  const M = e.seg[0].marcas, R = e.seg[0].res, FIN = e.fin - e.ini, TV = FIN - 0.42, TP = M[1] - 0.02, TH = R[0].ini + 0.02, TG = Math.max(TH + 0.75, R[0].ini + 0.8), TZ = TV - 0.42;
  if (s >= TV) { const q = s - FIN; E0(q, q, ESC[0], W, X, F, V, K); const P = K.CAR.punto([0.215, 0.6, 0.1]), Z = K.CAR.punto([0.215, 0.6, 0.34]); camara(W, via(s, [[TV, Z, P], [FIN - 0.02, C0[0], C0[1], 's']]), [0, 0, 0]); return; }
  const l = suave(tramo(s, 0.02, 0.36)), des = s > TH, gr = s > TG;
  X.luz({ hemi: 0.16 + 0.44 * l, sol: 0.08 + 0.62 * l, solC: 0xffe6c0, contra: 0.6 * l, fondo: 0x1a0f0c, suelo: 0x3a2318, cal: [0.8 * l + (gr ? 1.1 * imp(s, TG, 4) + 0.9 * (s > TG + 0.72 ? imp(s, TG + 0.72, 4) : 0) : 0), 0.6, 2.4, 1.6, 0xffd08a], col: [0.5, -1.6, 2, 1, 0x7f9bff] }); K.cajon({ x: 0, y: 0, z: 0 });
  const p = K.guion(s, { alto: 0.02, ti: [0.3, 0.0, 0.42, -0.5], td: [-0.3, 0.0, 0.42, -0.5], abre: 0, cejaA: -0.2, cejaT: 0, bw: 0.09, bu: 0.0, bd: 0.05, bc: 0, telas: 1, polvo: 1, rubor: 0, mi: [0.62, 0.02, 0.3], md: [-0.62, 0.02, 0.3], monto: '$412' }, [[TP, 0.05, { prieto: 1, abre: 0, bw: 0.2, bd: 0.03, bt: 1, bc: -0.03 }], [TP + 0.24, 0.12, { prieto: 0, abre: 0.42, my: 0.5, pup: 1, bw: 0.1, bd: 0.0, bt: 0, bc: -0.03, cejaT: 0.5 }], [TH, 0.06, { polvo: 0, telas: 0, abre: 1.25, ojoG: 1.18, my: 0.2, cejaA: 1, cejaT: -0.4, bw: 0.07, bu: 0.03, bd: 0.07, bc: 0 }], [TG, 0.06, Object.assign({}, GRITO, { my: 0.1, pup: 0.5, mi: [0.56, 0.42, 0.26], md: [-0.56, 0.42, 0.26], di: [-0.1, 1, 0], dd: [0.1, 1, 0], pi: [-0.6, 0, 0.8], pd: [0.6, 0, 0.8], fi: 0, fd: 0 })], [TZ, 0.36, { pup: 1.7 }]]);
  p.x = 0; p.y = 0.12 + (s > TP ? 0.03 * imp(s, TP, 7) : 0) + (des ? 0.08 * Math.sin(PI * tramo(s, TH, TH + 0.2)) : 0); p.z = 0.32; p.rx = lerp(-0.86, -0.7, tramo(s, TH, TH + 0.16)); p.esc = 0.86; p.aplasta = 1 + (s < TP ? 0.03 * Math.sin(s * 4.2) : 0); if (s < TP) { p.bd = 0.03 + 0.05 * Math.max(0, Math.sin(s * 4.2)); p.bu = p.bd * 0.5; } if (gr) { p.x = 0.012 * Math.sin(s * 70); p.lado = 0.028 * Math.sin(s * 47); } K.tarjeta(p);
  const Pa = K.CAR.punto([0.215, 0.6, 0.1]), Pb = K.CAR.punto([0.215, 0.6, 0.3]);
  camara(W, via(s, [[0, [0.3, 1.9, 3.5], [0, 0.42, 0.3]], [0.4, [0.08, 2.35, 3.05], [0, 0.44, 0.08], 'r'], [TP, [-0.05, 2.4, 2.85], [0, 0.46, 0.05], 'r'], [TH, [0.03, 2.3, 2.7], [0, 0.46, 0.05], 'r'], [TH + 0.14, [0, 2.1, 2.35], [0, 0.46, 0.02], 'g'], [TG, [0.02, 2.05, 2.25], [0, 0.46, 0.02], 'r'], [TG + 0.12, [0, 2.3, 2.7], [0, 0.46, 0.02], 'g'], [TZ, [0.0, 2.2, 2.55], [0, 0.46, 0.02], 'r'], [TV, Pb, Pa, 's']]), sacude(s, [[TP, 0.04], [TG, 0.09], [TG + 0.72, 0.07]]));
  if (s < TP + 0.02) [0, 1, 2].forEach(i => { const q = ((s * 0.62 + i / 3) % 1), A = K.CAR.punto([0.1 + 0.42 * q, 0.62 + 0.42 * q, 0.3 + 0.2 * q]); X.cifra('z' + i, 'Z', { px: 700 + 170 * q + 30 * Math.sin(q * 7), py: 820 - 300 * q, d: 2.0, alto: (70 + 90 * q) * Math.sin(PI * Math.min(1, q * 1.15)) + 1, rz: -0.2 + 0.3 * Math.sin(q * 6), mat: X.TURQ3 }); });
  // el avión con el mensaje
  const u = tramo(s, 0.18, TP), Q = K.CAR.punto([0, 0.86, 0.12]); if (s < TH + 0.1) { const w = s < TP ? u : 1, a = [1.4, 2.6, 2.6], P = [0, 1, 2].map(i => lerp(a[i], Q[i], suave(w)) + (i === 1 ? 0.35 * Math.sin(PI * w) : i === 0 ? 0.25 * Math.sin(w * 5) * (1 - w) : 0)), reb = s > TP ? imp(s, TP, 5) : 0; X.pon(X.avion, { x: P[0], y: P[1] + 0.1 * reb, z: P[2] + 0.1 * reb, ry: 0.5 + 0.6 * (1 - w), rx: 0.5, rz: 0.4 * Math.sin(s * 7) * (1 - w) + 0.3 * reb, esc: 0.5 }); }
  F.golpe(0, s, TP, Q, 0.4); if (des) { F.humo(s, TH, K.CAR.punto([0, 0.5, 0.0]), 0.8, 22, null, 0.6); }
  if (s > TP - 0.02 && s < TZ) { const w = rebote(tramo(s, TP, TP + 0.2)), sb = suave(tramo(s, TG - 0.06, TG + 0.12)); K.letrero('msg', ['CHECK YOUR FSA!', 'IT EXPIRES DEC 31'], { w: 1.8, h: 0.62, k: [0.5, 0.5], fondo: '#1f6feb', tinta: ['#ffffff', '#ffe066'], borde: '#ffffff', canto: 0x123f8a }, Object.assign((([x, y, z]) => ({ x, y, z }))(X.enPantalla(540, 600 - 66 * sb - 500 * Math.pow(tramo(s, TZ - 0.16, TZ), 2), 1.7)), { rx: -0.62, rz: -0.03 + 0.02 * Math.sin(s * 8), esc: (0.4 - 0.045 * sb) * Math.max(0.01, w) })); }
  if (gr) { const L = [[-1, 0.4], [1, 0.4]]; L.forEach(([k]) => K.estalla(s, TG, [k * 0.7, 0.5, 0.1], { n: 40, k: 1.8, V: [k * 0.4, 2, 0.6], g: 3, dura: 1.2, sem: 30 + k })); K.suda(s, 1, 8); [-1, 1].forEach(l => K.pierde(s, TG + 0.05, { n: 13, raf: 1.1, P: [l * 0.6, 0.5, -0.05], aP: [0.08, 0.1, 0.1], V: [l * 0.75, 1.9, 0.5], aV: [0.45, 0.6, 0.4], g: 2.4, vida: [0.45, 0.8], esc: 0.85, sem: 14 + l * 2, k: 13 })); }
};

// ——— efectos de sonido, en su sitio (cache-voz/sfx-*.wav). Los «fsa-*» son propios de este Reel. ———
const golpes = (L) => {
  const a = L.escenas.map((e, k) => ({ i: e.ini + EX[k], f: e.fin + (EX[k + 1] || 0), M: e.seg.flatMap(g => g.marcas).map(m => m - EX[k]), R: e.seg.flatMap(g => g.res).map(r => ({ ini: r.ini - EX[k] })) })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: Math.max(0, a[k].i + t), archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { const { M } = a[0], TB = M[1] - 0.04; pon(0, 0.0, 'fsa-campana', 0.62); pon(0, 0.02, 'abu-hojas', 0.25); pon(0, 0.44, 'hip-plaf', 0.42); pon(0, 0.58, 'abu-sello', 0.62); pon(0, TB, 'fsa-campana', 0.34); pon(0, TB + 0.62, 'pop', 0.22); pon(0, TB + 0.86, 'pop', 0.22); }
  { const { M, R } = a[1], TL = M[1] - 0.02, TC = M[2] - 0.1, TR = M[3] - 0.02, TG = TR + 0.16, TJ = Math.max(TG + 0.2, M[4] + 0.02), TN = R[3].ini + 0.06; pon(1, 0.0, 'fsa-tritura', 0.2, TC); pon(1, 0.02, 'abu-tensa', 0.26, M[0] + 0.1); pon(1, TL, 'abu-muelle', 0.26); pon(1, TC - 0.06, 'whoosh', 0.28); pon(1, TC + 0.02, 'abu-carrera', 0.2, TR); pon(1, TG - 0.18, 'fsa-reja', 0.5); pon(1, TJ, 'abu-zasca', 0.4); pon(1, TJ + 0.05, 'dec-monedas-muchas', 0.16); pon(1, TN - 0.01, 'abu-sello', 0.42); }
  { const { M, R } = a[2], TB = M[1] - 0.06, T2 = M[2] - 0.12, N = M[4] - 0.02, T3 = Math.min(M[3] - 0.06, N - 0.6), T4 = M[5] - 0.12, B = [0, 1, 2].map(i => R[1].ini - 0.1 + 0.3 * i), TP = R[R.length - 1].ini + 0.1; pon(2, 0.04, 'dec-tapa', 0.3); pon(2, 0.3, 'dec-brillo', 0.26); pon(2, TB + 0.02, 'cena-resorte', 0.26); pon(2, Math.max(TB + 0.6, R[0].ini + 0.3), 'ding', 0.24); pon(2, T2 - 0.02, 'whoosh', 0.26); pon(2, T2 + 0.18, 'dec-tapa', 0.26); B.forEach((b, i) => { pon(2, b - 0.05, 'pop', 0.24 + 0.03 * i); pon(2, b - 0.12, 'paq-papel', 0.18); }); pon(2, T3 - 0.02, 'whoosh', 0.26); pon(2, T3 + 0.12, 'abu-carrera', 0.22, N); pon(2, N, 'fsa-splat', 0.7); pon(2, T4, 'dec-aire', 0.26); pon(2, TP, 'abu-sello', 0.4); }
  { const { M } = a[3], H = [1, 2, 3, 4, 5].map(i => M[i] + 0.05), TC = M[6] - 0.02, TJ = Math.max(0.36, M[0] - 0.1); pon(3, 0.0, 'dec-rodillo', 0.16, TC); pon(3, TJ - 0.44, 'caj-silbido', 0.22, TJ); pon(3, TJ, 'abu-cacharros', 0.36); ['abu-plin', 'ding', 'fsa-chof', 'cena-mazo', 'abu-pops'].forEach((n, i) => pon(3, H[i], n, [0.26, 0.24, 0.32, 0.36, 0.2][i])); pon(3, TC + 0.02, 'caja', 0.4); pon(3, TC + 0.1, 'dec-golpe', 0.3); pon(3, TC + 0.62, 'caj-gentio', 0.24, a[3].f - a[3].i); }
  { const { M, R } = a[4], D = a[4].f - a[4].i - 0.3, TS = R[0].ini - 0.02, TG = M[1] - 0.08, TF = Math.min(TG + 0.98, D - 0.5); pon(4, 0.04, 'paq-papel', 0.4); pon(4, TS, 'abu-sello', 0.62); pon(4, TG - 0.04, 'whoosh', 0.26); pon(4, TG + 0.2, 'fsa-aspira', 0.22, TF); pon(4, TF, 'fsa-pff', 0.46); pon(4, TF + 0.4, 'hip-din', 0.24); }
  { const { M, R } = a[5], FIN = a[5].f - a[5].i, TP = M[1] - 0.02, TH = R[0].ini + 0.02, TG = Math.max(TH + 0.75, R[0].ini + 0.8), TZ = FIN - 0.84; pon(5, 0.0, 'dec-rodillo', 0.26, 0.34); pon(5, 0.02, 'fsa-ronca', 0.42, TP); pon(5, Math.max(0.2, TP - 0.62), 'abu-avion', 0.2, TP); pon(5, TP, 'abu-plin', 0.26); pon(5, TH, 'cena-resorte', 0.22); pon(5, TG, 'fsa-campana', 0.6); pon(5, TG + 0.72, 'fsa-campana', 0.46); pon(5, TG + 0.08, 'hip-grito', 0.36, TZ + 0.1); pon(5, TZ, 'dec-aire', 0.4); }
  [1, 2, 3, 4, 5].forEach(k => pon(k, -0.06, 'whoosh', 0.28));
  return g;
};

const VACIA = function () {};
const EX = [0, 0, 0, 0.1, 0.45, 0.5];   // segundos de más que sigue cada escena sobre el hueco sin voz de la siguiente
const TRES = function (t, k, s, e, W) {
  const X = W.X, mov = (q, a, b) => ({ ini: q.ini + a, fin: q.fin + b, seg: q.seg.map(g => ({ marcas: g.marcas.map(m => m - a), res: g.res.map(r => ({ ini: r.ini - a })) })) }), j = s < EX[k] ? k - 1 : k, q = mov(ESC[j], EX[j], EX[j + 1] || 0);
  { const i = SUB.findIndex(g => g.palabras.length === 1 && g.palabras[0].txt === '31st,'); if (i > 0) { SUB[i - 1].palabras.push(...SUB[i].palabras); SUB[i - 1].fin = SUB[i].fin; SUB.splice(i, 1); } }   // «Buy it by December 31st,» en un solo golpe de subtítulo
  X.apagar(); W.F.empieza(); W.K.empieza(); [E0, E1, E2, E3, E4, E5][j](t, t - q.ini, q, W, X, W.F, W.V, W.K); W.K.acaba(); W.F.acaba(); X.cierra();
};

const pildoras = {
  'en-fsa-deadline': pildora3d({
    slug: 'en-fsa-deadline', cuenta: 'en', voz: VOZ_ELEVEN, T: { en: { titulo: 'Your FSA money may expire on December 31: what to do today', guion: GUION } },
    fijo: () => '<div class="hud i fmt">DEADLINE: DEC 31</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'const SIN_TABLERO = 1;\n' + [PAQ, FAM, VIV, TAR].map(m => m.SCRIPT).join('\n') + '\n' + POSES + `\nconst EX = ${JSON.stringify(EX)};\nconst ` + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, inicio: 0.42, pausas: { 1: { dur: 0.45 }, 2: { dur: 0.5, frase: 1 }, 3: { dur: 0.6 }, 4: { dur: 0.75 }, 5: { dur: 0.9 } }, sonidos: { escena: null }, cola: 2.6, corte2d: 'seco', sub: { max: 4, largo: 20, sinSuelta: true }, texto: { en: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
