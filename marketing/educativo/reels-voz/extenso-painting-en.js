// Formato extenso (≈36 s) · @finanziapp (EE. UU.), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js + _vivos3d.js + _gemelos3d.js + _cara3d.js + _marco3d.js). Sale el lunes 11-ene-2027, 11:00 de Nueva York.
// en-ugly-painting · «This ugly painting cost four bucks. Behind it? Two million dollars.» HISTORIA REAL. Guion, fuentes, cuentas y portada: guiones/2027-01-en-ugly-painting.md.
// Voz: VOZ_ELEVEN (Jon), sin tocar sus ajustes; tomas grabadas el 25-dic-2026. El marco divo («IT'S ABOUT ME.»), la vaca del cuadro feo, el pliego de 1776, el impresor y la mesa del mercadillo: _marco3d.js.
//
// Fuentes (leídas el 25-dic-2026):
// - The Philadelphia Inquirer, 3-4-1991 (reeditada el 31-8-2009): «buys a ragged old painting because he likes its wooden frame. Price, $4.» · «hidden between the painting and its wood backing, he finds a folded document» · «an old painting of a country scene, which he later discarded along with the frame» · «ran off about 200 copies that night» · «sold at auction two months later for $2.42 million».
// - The New York Times, 1991 (citado por Kottke): «The ink was still wet on this copy when it was folded […] shows up in the bottom margin in reverse».
// - CBS News/AP, 30-6-2000: «paid $8.14 million for a 1776 copy» · «one of 25 that survive».
// - IRS, Topic 409: «Net capital gains from selling collectibles (such as coins or art) are taxed at a maximum 28% rate.» https://www.irs.gov/taxtopics/tc409
// - No es «the original Declaration» ni está firmada: «one of the first copies ever printed». Ni la casa de subastas, ni el comprador de 2000, ni el pueblo, en voz y pantalla. Nada de prometer tesoros en los marcos viejos.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), VIV = require('./_vivos3d'), GEM = require('./_gemelos3d'), CAR = require('./_cara3d'), MAR = require('./_marco3d');

// ——— cuentas ———
cuadra('«two million»: 2,42 millones', Math.floor(2420000 / 1e6), 2);
cuadra('«two point four million»', Math.round(2420000 / 1e5) / 10, 2.4);
cuadra('«nine years later, for eight»: 8,14 millones en 2000', [2000 - 1991, Math.floor(8140000 / 1e6)].join(), '9,8');
cuadra('lunes 11/1/2027', new Date(Date.UTC(2027, 0, 11)).getUTCDay(), 1);

const TEXTO = `He paid $4 for a painting because he liked the frame. Then he threw the frame away. 🖼️

TRUE STORY. 1989, a flea market in Pennsylvania. A man buys a ragged old country scene for $4. He doesn’t want the picture. He wants the frame. At home he takes it apart, and between the canvas and the wood backing there’s a folded document.

📜 One of the first printed copies of the Declaration of Independence, made the night of July 4, 1776. The ink was still wet when it was folded: the first line left a faint mark, backwards, at the bottom.
🤝 He had no idea what it was worth. It took a friend to tell him to get it appraised.
🔨 1991: $2.42 million. 2000: $8.14 million, to a buyer who planned to take it on tour so people could see it.
🗑️ And the frame? Not worth saving, he decided. Out it went, with the painting.

To be clear, this isn’t the signed parchment. That one is in the National Archives. This is one of about 200 printed that night to spread the news. Only 26 are known to survive.

💵 IF YOU EVER SELL A FIND
→ Owned it for more than a year? The top federal rate on collectibles is 28% of the profit.
→ A year or less? It’s taxed at the same rates as your paycheck.
→ State tax can come on top, and auction fees come out too. Nobody takes home the full number.

Most old frames are hiding nothing but dust. Still, turn it over before you toss it. 🐄

What’s the best thing you ever found secondhand? 👇
Send this to whoever can’t drive past a flea market.

Sources: The Philadelphia Inquirer (1991), CBS News/AP (2000), National Archives, IRS Topic 409.
Educational only, not financial or tax advice.

#truestory #fleamarket #thrifting #personalfinance`;

const GUION = [
  [0, 'This *ugly painting* cost §*{{$4|four bucks}}*. §Behind it? §*{{$2 million|Two million dollars}}*.'],
  [1, 'The buyer §doesn’t even *like* it. §He just wants §the *frame*.'],
  [2, 'He takes it apart, §and out comes §a *folded piece of paper*. §The *Declaration of Independence*.'],
  [3, 'One of §the *first copies ever printed*. §{{July 4|July fourth}}, §*{{1776|seventeen seventy-six}}*.'],
  [4, 'It sells for §*{{$2.4 million|two point four million}}*. §*Nine years* later, §for *{{$8 million|eight}}*.'],
  [5, 'And the *frame* §he wanted so bad? §He *threw it out*.'],
  [6, 'So *look before you toss*. §And if you sell, §the *IRS* can take §*up to {{28%|twenty-eight percent}}* of the profit.'],
  [7, 'Send this §to whoever §can’t drive past §a *flea market*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 80 y 120 palabras', PALABRAS >= 80 && PALABRAS <= 120, true);
cuadra('texto: 1.900 caracteres como mucho', TEXTO.length <= 1900, true);
const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .rt { position: absolute; left: 50%; top: 1440px; padding: 6px 36px 12px; border-radius: 20px; background: rgba(20,10,4,.92); border: 4px solid #ffcf7a; color: #ffe9bf; font-size: 78px; line-height: 1.1; font-weight: 900; letter-spacing: .01em; white-space: nowrap; opacity: 0; box-shadow: 0 12px 44px rgba(0,0,0,.45); }
  .nota { position: absolute; left: 50%; top: 1440px; width: 900px; transform: translateX(-50%); text-align: center; font-size: 47px; line-height: 1.16; font-weight: 800; letter-spacing: -.01em; color: #fff; background: rgba(12,14,30,.93); border: 4px solid #ff6a74; border-radius: 26px; padding: 14px 26px 18px; opacity: 0; box-shadow: 0 12px 44px rgba(0,0,0,.45); } .nota em { font-style: normal; color: #ffd45e; font-weight: 900; }
  .boc { position: absolute; left: 50%; top: 500px; background: #fff; border: 9px solid #141b2c; border-radius: 46px; padding: 8px 34px 16px; color: #141b2c; font-size: 78px; line-height: 1.04; font-weight: 900; letter-spacing: -.025em; white-space: nowrap; text-align: center; opacity: 0; box-shadow: 0 10px 34px rgba(0,0,0,.35); --x: 50%; }
  .boc::after { content: ''; position: absolute; left: var(--x); bottom: -30px; width: 42px; height: 42px; background: inherit; border-right: 9px solid #141b2c; border-bottom: 9px solid #141b2c; transform: translateX(-50%) skewX(12deg) rotate(45deg); border-radius: 0 0 10px 0; }
  .boc.fl { font-family: "DejaVu Serif", Georgia, serif; font-style: italic; font-size: 66px; letter-spacing: 0; }
`;
const T5 = 'translateX(-50%)', caj = (cls, txt, st, dt) => `<div class="${cls}" data-t="${dt == null ? T5 : dt}"${st ? ` style="${st}"` : ''}>${txt}</div>`;
const NADA = { html: () => '', anim: function () {} };
const ESCENAS = [
  NADA, NADA, NADA,
  // 3 · La noche del 4 de julio
  { html: () => caj('rt', 'JULY 4, 1776'), anim: function (s, e, el) { const m = e.seg[0].marcas; pop(el.querySelector('.rt'), s, m[1] - 0.06, 99, -1.5); } },
  NADA, NADA,
  // 6 · La tapa y Hacienda
  { html: () => caj('boc fl', '…it’s about me?', 'left:540px;top:490px;--x:46%') + '<div class="nota">Top federal rate on <em>collectibles</em><br>held <em>over a year</em></div>', anim: function (s, e, el) { const m = e.seg[0].marcas; pop(el.querySelector('.boc'), s, 0.56, 1.5, -2); const n = el.querySelector('.nota'), u = sale(tramo(s, m[2] - 0.24, m[2] - 0.04)); n.style.opacity = u; n.style.transform = 'translateX(-50%) translateY(' + (50 * (1 - u)).toFixed(1) + 'px)'; } },
  NADA
];

// ——— piezas comunes de las escenas (página): el fotograma 0 (y el último), vuelos y bocadillos ———
const COMUN = `
const J = (...a) => Object.assign({}, ...a), lim2 = (v, a, b) => Math.max(a, Math.min(b, v));
const vuelo = (A, C, u, h) => [A[0] + (C[0] - A[0]) * u, A[1] + (C[1] - A[1]) * u + 4 * h * u * (1 - u), A[2] + (C[2] - A[2]) * u], mezcla2 = (P, Q, u) => P.map((v, i) => mezcla(v, Q[i], u));
function pop(el, s, a, b, rz) { if (s < a || s > b) { el.style.opacity = 0; return; } const u = rebote(tramo(s, a, a + 0.16)), f = 1 - tramo(s, b - 0.07, b); el.style.opacity = Math.min(1, tramo(s, a, a + 0.04)) * f; el.style.transform = (el.dataset.t || '') + ' rotate(' + (rz || 0) + 'deg) scale(' + (0.55 + 0.45 * u).toFixed(3) + ')'; }
// el fotograma 0: la mesa del mercadillo; el marco guiña un ojo y una mano ya le está pegando el precio. q = 0 es el fotograma 0 (el ¡plas!)
const CAM0 = [[0, 1.03, 4.4], [0, 1.01, 0]], ME = "IT’S ABOUT ME.", GUI = { guina: 1, abre: 0.9, bw: 0.095, bc: 0.052, bd: 0.012, cejaA: 0.8, bigote: 0.12, brillo: 0.8 }, PG = [0.52, 0.26, 0.15];
function mesa0(C, K, X, F, W, q, o) { C.mercadillo(); X.sombra(2.0, 0, 0.8, 0.1); const pu = q < 0 ? 0 : 1, go = q >= 0 ? Math.exp(-q * 12) * Math.cos(q * 40) : 0, ll = suave(tramo(q, -0.42, -0.02)), va = suave(tramo(q, 0.1, 0.36)), M = q < 0 ? mezcla([1.9, -0.35, 1.3], [0.6, 0.22, 0.24], ll) : mezcla([0.6, 0.22, 0.24], [2.2, -0.5, 1.6], va);
  C.marco(J(GUI, { t: q + 40, precio: pu, aplasta: 1 - 0.035 * go, lado: -0.015 * go, vaca: { biz: 1, abre: 0.92 } }, o || {})); if (q < 0) C.pega4({ x: M[0] - 0.08, y: M[1] + 0.04, z: M[2] - 0.05 + 0.02, rz: -0.14 - 0.5 * (1 - ll), ry: -0.3 * (1 - ll) }); if (va < 1) C.mano('ella', { s: [M[0] + 1.35, M[1] - 0.95, M[2] + 1.35], m: M, d: [-0.85, 0.45, -0.25], p: [-0.35, 0, -1], f: [0.0, 0.5, 0.75, 0.85], c: [0.5, -0.6, 0.6] });
  // por detrás asoma la puntita de un papel
  const as = q < 0 ? rebote(tramo(q, -1.12, -0.9)) : 1; C.pliego({ x: -0.5 - 0.12 * as, y: 1.0 + 0.43 * as, z: -0.12, rz: 0.27 + 0.03 * Math.sin(q * 5) * (q < 0 ? 1 : 0), u: 0, esc: 1.08, brillo: 0.9 }); X.halo({ x: -0.64, y: 1.5, z: -0.2, esc: 0.95 * as, op: (q < 0 ? 0.3 + 0.35 * Math.exp(-Math.max(0, q + 0.95) * 3) : 0.3), color: 0xfff0b0 }); }
const TIN = (C) => C.TINTA, ASTI = (C) => C.ASTILLA;
// EL plano: el banco de casa. a = segundos desde el principio de la escena 2; M = sus marcas (la usan la 2 y el silencio del principio de la 3)
function hallazgo(C, K, X, F, W, a, M, FIN) {
  const TC = 1.04, TS = TC + 0.22, TL = 2.87, U1 = M[2] + 0.04, U2 = U1 + 0.62, U3 = U2 + 0.62, F2 = ESC[3].ini - ESC[2].ini, E = 0.74, LX = -0.1; C.banco(a > TC ? { hemi: 0.36, sol: 0.72, cal: [0.95, 0.7, 1.5, 1.2, 0xffcf88] } : {}); X.sombra(1.8, 0, 0.7, 0.2);
  const cr = a > TC ? Math.exp(-(a - TC) * 9) * Math.cos((a - TC) * 36) : 0, ab = rebote(tramo(a, TC, TC + 0.12)), sl = tramo(a, TS, TL - 0.14), so = suave(tramo(a, 1.95, 2.5)), ap = suave(tramo(a, TL - 0.02, TL + 0.4)), le = suave(tramo(a, U1 - 0.1, U3)), fin = FIN ? suave(tramo(a, F2 + FIN - 0.3, F2 + FIN)) : 0;
  camara(W, via(a, [[0, [0.16, 1.0, 3.55], [0.07, 0.9, 0]], [TC - 0.02, [0.12, 0.98, 3.3], [0.05, 0.88, 0], 'r'], [TC + 0.32, [0.06, 0.66, 1.34], [-0.07, 0.27, 0.03], 'g'], [TL - 0.3, [-0.02, 0.6, 1.24], [-0.08, 0.2, 0.08], 'r'], [TL + 0.34, [0.0, 1.1, 2.2], [0.0, 0.44, 0.35], 'g'], [U3, [0.03, 1.02, 2.72], [0.02, 0.76, 0.2], 'r'], [F2 + 0.75, [0.02, 0.98, 2.5], [0.02, 0.78, 0.2], 'r'], [F2 + 1.4, [0.0, 0.93, 1.5], [0.0, 0.9, 0.5], 'r']]), sacude(a, [[TC, 0.05]]));
  // el marco: gime de gusto… y se queda de piedra; la vaca mira hacia atrás y se quita el sombrero
  const gu = a < TC ? 1 : 0, ce = suave(tramo(a, U3 + 0.1, U3 + 0.5)); C.marco({ x: LX - 0.14 * ap, z: -0.12 * ap, t: a + 60, esc: E, ry: 0.1 * ap, abierto: ab, brillo: 0.6, feliz: gu ? 1 : 0, abre: gu ? 0.5 : ce > 0.5 ? 0.62 : 1.15, mx: ap > 0.5 ? 0.35 : 0.1, my: gu ? 0 : -0.95, bw: gu ? 0.07 : 0.05, bu: gu ? 0.012 : 0.015, bd: gu ? 0.05 + 0.02 * Math.sin(a * 7) : ce > 0.5 ? 0.006 : 0.05, bc: gu ? 0.03 : -0.01, cejaA: gu ? 1 : 0.8, cejaT: gu ? -0.6 : ce > 0.5 ? 0.5 : -0.4, lado: gu ? 0.03 * Math.sin(a * 6) : 0.01 * cr, aplasta: 1 - 0.03 * cr, cart: gu ? "IT’S ABOUT ME…" : null, cu: rebote(tramo(a, 0.12, 0.3)), cy: 0.1, cz: 0.4, ce: 1.1, md: gu ? [-0.7, 0.05, 0.44] : [-0.8, 0.55, 0.15], dd: gu ? [0.5, 0.6, 0] : [0, -1, 0.1], pd: gu ? [0, 0, -1] : [1, 0, 0], fd: gu ? 0.75 : 0.35, mi: [0.82, 0.6, 0.15], vaca: { biz: 0, giro: 0.0, mx: a < TC ? 0.6 : 0.2, my: a < TC ? 0.1 : -0.9, abre: a < TC ? 0.8 : 1.12, boca: a > TC && a < 1.9 ? 0.5 : 0, somb: so, ceja: a < TC ? 0 : 1, luz: 0.75 * suave(tramo(a, TC, TS + 0.6)) * (1 - 0.5 * ap) } });
  // él, detrás, a la derecha: destornillador; luego se asoma, sin respirar
  const P0 = { x: 0.62 - 0.05 * ap, y: -0.34, z: -0.34, ry: -0.5 + 0.12 * ap, incl: 0.16 + 0.1 * ap, cab: [0.14 + 0.1 * ap, -0.12 - 0.1 * ap, 0.05], abre: a < TC ? 0.9 : 1.2, ojoG: ap > 0.5 ? 1.08 : 1, mx: -0.35, my: -0.7, cejaA: lerp(0.3, 1.1, ap), cejaT: -0.35 * ap, bw: lerp(0.12, 0.08, ap), bu: 0.012 + 0.012 * ap, bd: lerp(0.01, 0.06, ap), bc: lerp(0.04, 0, ap) }, Q = C.comprador(P0), VX = [LX + 0.47, 0.32, 0.2], gd = a < TC ? 0.02 * Math.sin(a * 21) : 0; C.comprador(J(P0, { md: a < TC + 0.2 ? Q.dentro([VX[0] + 0.02, VX[1] + 0.3, VX[2]]) : [-0.3, 0.96, 0.32], dd: a < TC + 0.2 ? [0, -1, 0.1] : [0.2, 0.6, 0.6], pd: [1, 0, 0], fd: 0.9, mi: [0.34, 1.0, 0.24], di: [0, 0.4, 1], pi: [-1, 0, 0], fi: 0.5 })); if (a < TC + 0.12) C.destor({ x: VX[0], y: VX[1] + 0.32 + gd, z: VX[2], ry: a * 22, esc: 0.9 });
  // la luz que se escapa por la rendija y el polvo de doscientos años
  const lu = suave(tramo(a, TC, TC + 0.4)) * (1 - 0.75 * ap); X.halo({ x: LX - 0.02, y: 0.17, z: -0.02, esc: 0.95, op: 0.5 * lu, color: 0xffcf80 }); X.halo({ x: LX - 0.02, y: 0.165, z: -0.03, esc: 0.42, op: 0.5 * lu, color: 0xfff0c0 }); for (let i = 0; i < 10; i++) { const q = (a * (0.16 + 0.12 * K.rd(i, 3)) + K.rd(i, 1)) % 1; X.halo({ x: LX - 0.42 + 0.84 * K.rd(i, 2) + 0.03 * Math.sin(a * 2 + i), y: 0.5 - 0.42 * q + 0.35 * ap, z: 0.2 + 0.4 * K.rd(i, 4), esc: 0.014 + 0.01 * K.rd(i, 5), op: 0.55 * Math.sin(q * PI3) * suave(tramo(a, TC, TC + 0.3)), color: 0xffe9b8 }); }
  // EL PAPEL: asoma por la rendija, resbala a tironcitos, cae en el banco y se abre solo
  if (a > TS - 0.02) { const AL = 0.5, HL = 0.23 * 0.9, pa = lim2(sl + 0.03 * Math.sin(sl * PI3 * 6) * (1 - sl), 0, 1), de = -HL - 0.012 + pa * (2 * HL + 0.035), A = [LX - 0.02, 0.172 - Math.sin(AL) * de, 0.02 + Math.cos(AL) * de], TA = TL - 0.17, FA = [LX - 0.02, 0.172 - Math.sin(AL) * (HL + 0.023), 0.02 + Math.cos(AL) * (HL + 0.023)], ca = tramo(a, TA, TL), u = 0.5 * suave(tramo(a, U1, U1 + 0.56)) + 0.5 * suave(tramo(a, U2, U2 + 0.6)), B1 = [-0.02, 0.012, 0.6], B2 = [0.02, 0.6, 0.7], P = a < TA ? A : a < TL ? mezcla(FA, B1, ca * ca) : mezcla(B1, B2, le), rx = a < TA ? -(PI3 / 2 - AL) : a < TL ? lerp(-(PI3 / 2 - AL), -1.5, ca) : lerp(-1.5, -0.16, le), es = lerp(0.9, 1.0, le), br = 0.12 + 0.36 * suave(tramo(a, U1, U3)); C.pliego({ x: P[0], y: P[1] + (a > TL && a < TL + 0.3 ? 0.014 * Math.sin(tramo(a, TL, TL + 0.22) * PI3) : 0), z: P[2], rx, rz: a < TA ? 0.03 * Math.sin(a * 2.4) : 0.05 * (1 - le), u, esc: es, brillo: br }); X.halo({ x: P[0], y: P[1], z: P[2] - 0.2, esc: 2.1 * le + 0.3, op: 0.34 * le, color: 0xffd890 }); }
}
// las dos pujas: a = segundos desde el principio de la escena 4 (la usan la 4 y el principio de la 5)
function puja(C, K, X, F, W, a, M) {
  const T1 = 2.24, C0 = 2.5, C1 = 3.2, T2 = 3.84, dos = a > (C0 + C1) / 2, B = a - (dos ? T2 : T1), g = B > 0 ? Math.exp(-B * 9) * Math.cos(B * 36) : 0, TN = dos ? T2 : 1.44, em = dos ? suave(tramo(a, T2 + 0.2, T2 + 0.62)) : 0; C.subasta(); X.sombra(2.4, 0, 1.0, 0.3);
  camara(W, via(a, [[0, [0.2, 1.22, 4.7], [0.06, 1.1, 0]], [T1, [0.06, 1.2, 4.35], [0.02, 1.08, 0], 'r'], [C0 + 0.1, [0, 1.2, 4.5], [0, 1.08, 0], 'r'], [C1, [0.02, 1.2, 4.3], [0, 1.08, 0], 'r'], [T2 + 0.08, [0, 1.16, 4.05], [0, 1.04, 0], 'g'], [T2 + 1.0, [0, 1.16, 3.9], [0, 1.04, 0], 'r']]), sacude(a, [[T1, 0.09], [T2, 0.16]]));
  C.vitrina({ x: 0.02, z: -0.45, ano: dos ? '2000' : '1991', esc: 1 });
  // él se cuela delante y posa
  const en = dos ? rebote(tramo(a, C1, C1 + 0.3)) : suave(tramo(a, 0.12, 0.92)), XF = dos ? lerp(-1.7, -0.24, en) : lerp(-1.7, -0.28, en), an = !dos && en > 0.02 && en < 0.98 ? 1 : 0, E = 0.62; C.marco({ x: XF - 1.9 * em * em * 0.0 - 1.75 * em, y: 0.03 * Math.abs(Math.sin(a * 17)) * an, z: 0.62, t: a + 80, esc: E, ry: 0.12 * en, rz: 0.04 * Math.sin(a * 17) * an - 0.22 * em, brillo: 1, precio: 0, abre: em > 0.1 ? 1.25 : 0.7, mx: em > 0.1 ? 0.8 : 0.1, my: 0.1, bw: em > 0.1 ? 0.05 : 0.1, bu: em > 0.1 ? 0.02 : 0.004, bd: em > 0.1 ? 0.05 : 0.012, bc: em > 0.1 ? 0 : 0.056, cejaA: 0.8, bigote: 0.1, guina: !dos && a > 1.6 && a < 2.0 ? 1 : 0, cart: en > 0.9 && em < 0.1 ? 'IT’S ABOUT ME!' : null, cu: rebote(tramo(a, dos ? C1 + 0.3 : 0.98, dos ? C1 + 0.46 : 1.16)), cy: 0.12, cz: 0.4, ce: 1.15, md: [-0.7, 0.05, 0.44], dd: [0.5, 0.6, 0], pd: [0, 0, -1], fd: 0.75, mi: em > 0.1 ? [0.9, 1.0, 0.2] : [0.5, 1.66, 0.2], di: em > 0.1 ? [0.3, 1, 0] : [-0.6, 0.7, 0], pi: [0, 0, -1], fi: 0.2, vaca: { biz: 1, tapa: dos ? 0 : rebote(tramo(a, 1.7, 1.85)), abre: 0.6 } }); { const g0 = tramo(a, T2 + 0.06, T2 + 0.2), g1 = Math.min(em, 0.34), g2 = suave(tramo(a, T2 + 0.44, T2 + 0.66)); if (dos && g0 > 0 && g2 < 1) { const hx = lerp(1.7, XF + 0.64, suave(g0)) - 1.75 * g1 + 1.9 * g2; const S0 = [Math.max(1.5, hx + 1.2), 0.3, 1.45], H0 = [hx, 0.62, 0.86]; C.mano('guante', { s: S0, m: H0, d: [-1, 0.25, 0], p: [-0.2, 0, -1], f: 0, c: [0.3, -1, 0.2], L: 1.012 * Math.hypot(S0[0] - H0[0], S0[1] - H0[1], S0[2] - H0[2]) }); } }
  // el atril y el mazo (el segundo, más grande)
  const TH = dos ? T2 : T1, mg = dos ? 1.4 : 1, MX = 0.6, MY = 0.775, MZ = 0.42, li = suave(tramo(a, TH - 0.62, TH - 0.3)), ma = B < 0 ? li * (1 - Math.pow(tramo(a, TH - 0.15, TH), 2.4)) + (1 - li) * 0.16 : 0.22 * Math.max(0, Math.sin(Math.min(1, B / 0.2) * PI3)); C.atril({ x: MX, y: 0, z: MZ, ry: -0.16 }); C.peana({ x: MX - 0.04, y: MY, z: MZ + 0.02, esc: 0.5 }); C.mazo({ x: MX - 0.04 + 0.12 * ma, y: MY + 0.045 + 0.23 * mg + 0.36 * ma, z: MZ + 0.02, rz: -0.9 * ma, ry: 0.1, esc: 0.72 * mg }); if (B >= 0) { F.chispas(a, TH, [MX - 0.04, MY + 0.05, MZ + 0.2], dos ? 1.5 : 1.0, dos ? 20 : 12); }
  // la cifra: la primera entra en su hueco; la segunda, con el mazo
  if (!dos ? a > TN && a < C0 + 0.2 : a > T2 - 0.12) { const ok = dos ? '$8,140,000' : '$2,420,000', sa = !dos ? suave(tramo(a, C0, C0 + 0.2)) : 0; if (dos) X.cae('ocho', ok, a, T2, { px: 540, py: 1490, d: 2.4, alto: 190, max: 1000, rx: -0.05, rz: -0.025, mat: C.ROJO }); else X.cifra('dos', ok, { px: 540 - 900 * sa, py: 1490, d: 2.6, alto: 140 * rebote(tramo(a, TN, TN + 0.18)), max: 900 * Math.max(0.02, rebote(tramo(a, TN, TN + 0.18))), rx: -0.05, rz: 0.02, mat: C.ROJO }); }
  // vuelan los calendarios
  if (a > C0 - 0.05 && a < C1 + 0.5) for (let i = 1; i < 9; i++) { const u = tramo(a, C0 - 0.06 + 0.075 * i, C0 + 0.4 + 0.075 * i); if (u > 0 && u < 1) C.hojaCal(i, { x: lerp(-1.5, 1.9, u) + 0.2 * Math.sin(i * 3), y: 0.62 + 0.5 * Math.sin(u * PI3) + 0.3 * (K.rd(i, 1) - 0.5), z: 1.5, ry: 0.9 * Math.sin(u * 9 + i), rz: -0.5 * u + 0.3 * (K.rd(i, 2) - 0.5), rx: 0.4 * Math.sin(u * 7), esc: 1.25 }); }
  // dos fogonazos en la sala, sueltos (nunca más de dos por segundo)
  [[1.62, -1.2, 1.9], [2.02, 1.15, 2.0], [4.0, -1.15, 1.8]].forEach(([T, x, y]) => { const u = a - T; if (u >= 0 && u < 0.2) X.halo({ x, y, z: 1.2, esc: 1.1, op: 0.8 * (1 - u / 0.2), color: 0xffffff }); });
}
// tres brillos de recién lustrado, uno detrás de otro (estrella de cuatro puntas, pequeña)
function destello(K, X, a, L) { L.forEach(([x, y], i) => { const u = (a - 0.16 * i) / 0.34; if (u > 0 && u < 1) { const e = Math.sin(u * PI3); X.halo({ x, y, z: 0.32, esc: 0.2 * e, op: 0.95, color: 0xfffbe8 }); [-0.13, 0.13, -0.075, 0.075].forEach((d, k) => X.halo({ x: x + (k < 2 ? d * e : 0), y: y + (k < 2 ? 0 : d * 1.7 * e), z: 0.32, esc: 0.085 * e, op: 0.9, color: 0xfff6d0 })); } }); }
`;
// 0 · Gancho: la mesa del mercadillo. El marco guiña un ojo; una mano le pega el precio: $4 · 0,34 el lienzo se hincha y revienta por una esquina: $2,420,000 · la vaca se vuelve a mirar qué tiene detrás y se le descruzan los ojos · él cree que los focos son suyos: IT'S ABOUT ME. (en el hueco de la voz) · la vaca se tapa la cara (en el otro hueco).
const E0 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, D = e.fin - e.ini - 0.3, TB = 0.34, TV = 1.06, TM = 1.94, TT = 2.56, T2 = 2.84, b = s - TB;
  camara(W, via(s, [[0, CAM0[0], CAM0[1]], [TB, [0, 1.03, 4.34], [0, 1.01, 0], 'r'], [TB + 0.14, [0.06, 0.98, 4.62], [0.02, 0.97, 0], 'g'], [TV - 0.04, [0.04, 1.0, 4.5], [0.02, 0.98, 0], 'r'], [TV + 0.2, [-0.05, 1.2, 3.75], [-0.05, 1.15, 0], 'g'], [TM - 0.12, [-0.05, 1.2, 3.68], [-0.05, 1.15, 0], 'r'], [TM + 0.1, [0, 1.04, 4.4], [0, 1.0, 0], 'g'], [TT, [0.02, 1.12, 3.72], [0.0, 1.06, 0], 'r'], [T2 + 0.06, [0, 1.05, 4.32], [0, 1.01, 0], 'g'], [D + 0.3, [0, 1.06, 4.0], [0, 1.03, 0], 'r']]), sacude(s, [[TB, 0.1], [TB + 0.12, 0.05]]));
  const bu = suave(tramo(s, 0.1, TB)), go = b > 0 ? Math.exp(-b * 8) * Math.cos(b * 34) : 0, gi = suave(tramo(s, TV, TV + 0.2)) - suave(tramo(s, TV + 0.5, TV + 0.7)), po = suave(tramo(s, TM - 0.24, TM - 0.02)), ca = rebote(tramo(s, TM - 0.02, TM + 0.16)), ta = rebote(tramo(s, TT, TT + 0.14)), fin = suave(tramo(s, T2 + 0.1, T2 + 0.4)), pes = 0.012 * Math.sin(s * 5);
  if (b < 0) { mesa0(C, K, X, F, W, s, { bulto: bu }); return; }
  C.mercadillo(); X.sombra(2.0, 0, 0.8, 0.1);
  C.marco({ t: s + 40, precio: 1, roto: rebote(tramo(b, 0, 0.12)), bulto: 1 - 0.55 * tramo(b, 0, 0.12) + 0.05 * Math.sin(s * 30) * Math.exp(-b * 3), brillo: 0.7 + 0.3 * po, aplasta: 1 - 0.05 * go, lado: 0.02 * go + 0.03 * po, giro: -0.1 * po, vaca: { biz: s > TV + 0.34 ? 0 : 1, giro: gi, tapa: ta, abre: s < TV ? 1.15 : s > TT ? 0.9 : 1.12, mx: s > TV + 0.6 ? 0.5 : 0, my: s > TV + 0.6 && s < TT ? 0.5 : -0.3, boca: s > TV + 0.6 && s < TT ? 0.8 : 0.15, luz: Math.min(1, b * 6), ceja: s > TV + 0.4 ? 1 : 0.4 },
    abre: po > 0.4 ? 0.62 : 1.25, ojoG: po > 0.4 ? 1 : 1.08, guina: s > T2 + 0.44 && s < T2 + 0.8 ? 1 : 0, mx: po > 0.4 ? -0.25 : 0.35, my: po > 0.4 ? 0.1 : -0.7, cejaA: 0.9, cejaT: -0.1, bw: po > 0.4 ? 0.1 : 0.06, bu: po > 0.4 ? 0.004 : 0.02, bd: po > 0.4 ? 0.012 : 0.05, bc: po > 0.4 ? 0.055 : 0, bigote: 0.14 * po + 0.05 * Math.sin(s * 16) * po * (1 - fin), cart: ca > 0.01 ? ME : null, cu: Math.min(1.04, ca) * (1 - 0.0 * fin), cy: 0.1 + 0.29 * suave(tramo(s, T2 - 0.12, T2 + 0.08)), cz: 0.36, cx: -0.05, ce: 1.12,
    mi: po > 0.02 ? mezcla([0.86, 0.5, 0.18], [0.37, 1.15 + pes, 0.33], po) : [0.86, 0.62 + 0.3 * Math.max(0, go), 0.18], di: po > 0.5 ? [-0.75, 0.6, 0] : [0, -1, 0.2], pi: po > 0.5 ? [0, 0.2, -1] : [-1, 0, 0], fi: po > 0.5 ? [0.1, 0.7, 0.8, 0.9] : 0.35, ci: [1, 0.2, 0.2], md: ca > 0.01 ? [-0.7, 0.03 + 0.29 * suave(tramo(s, T2 - 0.12, T2 + 0.08)), 0.4] : [-0.86, 0.62 + 0.3 * Math.max(0, go), 0.18], dd: ca > 0.01 ? [0.5, 0.6, 0] : [0, -1, 0.2], pd: ca > 0.01 ? [0, 0, -1] : [1, 0, 0], fd: ca > 0.01 ? 0.75 : 0.35 });
  if (b < 0.6) F.chispas(s, TB, [0.36, 0.32, 0.4], 1.7, 22);
  // la cifra: sale por la esquina y se planta delante; cuando la voz la dice, late
  { const fu = suave(tramo(s, TM - 0.1, TM + 0.04)), vu = rebote(tramo(s, T2 - 0.14, T2 + 0.06)), u = rebote(tramo(s, TB + 0.02, TB + 0.24)), la = s > T2 ? 0.05 * Math.sin(tramo(s, T2, T2 + 0.3) * PI3) : 0; if (s < TM + 0.06 || s > T2 - 0.14) X.cifra('dos', '$2,420,000', { px: 540 + 200 * (1 - u) + (s < T2 - 0.2 ? 760 * fu : 0), py: 1492 - 170 * (1 - u) + (s < T2 - 0.2 ? 160 * fu : 420 * (1 - vu)), d: 2.5, alto: 150 * (0.1 + 0.9 * u) * (1 + la), max: 925 * (0.1 + 0.9 * u) * (1 + la), rx: -0.06, rz: -0.02 + 0.02 * Math.sin(s * 2) - (s < T2 - 0.2 ? 0.5 * fu : 0), mat: C.ROJO }); }
};

// 1 · LO QUIERE A ÉL. El comprador mira a la vaca (puaj), mide el marco con un metro y se le ponen ojos de corazón. El marco, de perfil: IT'S ABOUT ME. Y esta vez es verdad. La vaca lo ve venir.
const E1 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, TA = m[2] + 0.14, TC = D + 0.08, ir = suave(tramo(s, m[1] - 0.22, m[1] - 0.02)), me = suave(tramo(s, m[1], TA - 0.02)), am = rebote(tramo(s, TA - 0.04, TA + 0.16)), pu = suave(tramo(s, m[0] - 0.12, m[0] + 0.14)) - suave(tramo(s, m[1] - 0.2, m[1] + 0.05)), ca = rebote(tramo(s, TC - 0.02, TC + 0.14)), E = 0.63, XM = -0.26; C.mercadillo(); X.sombra(2.0, 0, 0.8, 0.1);
  camara(W, via(s, [[0, [0.24, 0.86, 3.5], [0.17, 0.72, 0]], [m[1], [0.22, 0.84, 3.35], [0.16, 0.72, 0], 'r'], [TA + 0.1, [0.2, 0.86, 3.12], [0.17, 0.74, 0], 'g'], [D + 0.3, [0.18, 0.86, 3.02], [0.17, 0.74, 0], 'r']]));
  C.marco({ x: XM, t: s + 44, esc: E, ry: 0.2 + 0.2 * am, precio: 1, brillo: 0.9, abre: am > 0.4 ? 0.62 : 0.9, mx: am > 0.4 ? 0.5 : 0.85, my: 0.25, bw: 0.095, bc: 0.055, bd: 0.012, cejaA: 0.8, bigote: 0.1 + 0.05 * Math.sin(s * 14) * am, lado: 0.03 * am, cart: ca > 0.01 ? ME : null, cu: Math.min(1.04, ca), cy: 0.1, cz: 0.4, ce: 1.2, md: ca > 0.01 ? [-0.66, 0.06, 0.44] : [-0.84, 0.5, 0.2], dd: ca > 0.01 ? [0.5, 0.6, 0] : [0, -1, 0.2], pd: ca > 0.01 ? [0, 0, -1] : [1, 0, 0], fd: ca > 0.01 ? 0.75 : 0.35, mi: [0.8, 0.48, 0.22], vaca: { biz: 1, mx: 0.6, my: 0.2, abre: pu > 0.5 ? 1.12 : am > 0.5 ? 0.5 : 0.85, ceja: pu, tapa: rebote(tramo(s, D + 0.1, D + 0.24)) } });
  // él se asoma por la derecha: puaj; luego mide, y se enamora
  const Y = 1.16 * E, A = [XM - 0.62 * E, Y, 0.3], B = mezcla(A, [XM + 0.7 * E, Y, 0.3], me), po = { x: 0.84, y: -0.5, z: 0.5, ry: -0.92, incl: 0.24 + 0.05 * am, cab: [0.02 + 0.05 * am, -0.1, 0.12 * pu], amor: am, abre: pu > 0.5 ? 0.62 : 1.15, mx: -0.2, my: -0.25, cejaA: pu > 0.5 ? 0.1 : 0.7, cejaT: pu > 0.5 ? 0.6 : -0.2, bw: am > 0.3 ? 0.22 : pu > 0.5 ? 0.15 : 0.16, bu: 0.012, bd: am > 0.3 ? 0.07 : pu > 0.5 ? 0.07 : 0.02, bt: am > 0.3 ? 0.6 : 0, bl: pu > 0.5 ? 1 : 0.3, bc: am > 0.3 ? 0.13 : pu > 0.5 ? -0.08 : 0.05 };
  const Q = C.comprador(po), RP = [0.56, 0.62, 0.72], wB = ir < 1 ? mezcla(RP, [A[0] + 0.1, A[1] - 0.05, A[2] + 0.03], ir) : [B[0] + 0.1, B[1] - 0.05, B[2] + 0.03], hB = Q.dentro(wB), hD = Q.dentro([0.62 - 0.1 * pu, 0.52 + 0.16 * pu, 0.62]); C.comprador(J(po, { md: hB, dd: [-0.2, 0.6, 0.8], pd: [1, 0, 0], fd: 0.8, cd: [-0.4, -1, 0.2], mi: hD, di: pu > 0.3 ? [-0.3, 0.8, 0.5] : [0, 0.2, 1], pi: [0.4, 0, 1], fi: pu > 0.3 ? 0.05 : 0.4 })); if (me > 0.02) C.metro(A, B);
};

// 2 · EL MASAJE. Destornillador; el marco gime de gusto: IT'S ABOUT ME… · ¡CRAC! (en el hueco de la voz): cede el listón de abajo · y de entre el lienzo y la tabla resbala, muy despacio, un papel doblado · cae en el banco y unas manos lo abren: IN CONGRESS, JULY 4, 1776.
const E2 = function (t, s, e, W, X, F, C, G) { hallazgo(C, W.K, X, F, W, s, e.seg[0].marcas); };

// 3 · LA NOCHE DEL 4 DE JULIO DE 1776. (1,05 s de silencio: todos miran el papel.) La cámara entra en él: un taller a la luz de las velas, un impresor con tinta hasta los codos y unos doscientos pliegos tendidos como la colada · a alguien le corre prisa y dobla uno con la tinta aún fresca.
const E3 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, g = e.seg[0], m = g.marcas, D = e.fin - e.ini - 0.3, T1 = g.ini - 0.06, T2 = m[1] - 0.12; if (s < T1) { hallazgo(C, K, X, F, W, ESC[2].fin - ESC[2].ini + s, ESC[2].seg[0].marcas, T1); return; }
  X.sombra(3.0, 0, 1.2, -0.6); const te = suave(tramo(s, T1, T1 + 0.5));
  if (s < T2) {
    // tiende uno recién impreso; la cámara retrocede y aparecen todos los demás
    const a = s - T1, L = T2 - T1, YP = 1.76, HX = -0.42, PX = 0.16; C.imprenta({ t: s, pren: 0 }); camara(W, via(a, [[0, [0.14, 1.52, 1.5], [0.14, 1.46, 0]], [L * 0.6, [0.02, 1.5, 3.1], [0.02, 1.4, -0.5], 'g'], [L, [0.02, 1.52, 3.7], [0.0, 1.42, -0.8], 'r']])); C.impresor({ x: HX, y: -0.06, z: 0.0, ry: 0.5, incl: -0.02, lado: -0.06, cab: [-0.12, 0.12, -0.05], my: 0.35, mx: 0.35, abre: 1.05, cejaA: 0.7, bw: 0.19, bc: 0.12, bd: 0.03, bt: 0.5, mi: [0.5, YP + 0.02, 0.24], md: [0.02, YP + 0.05, 0.5], di: [0.1, 1, 0], dd: [0.1, 1, 0], pi: [-0.5, 0, 0.8], pd: [0.5, 0, 0.8], fi: 0.75, fd: 0.75 }); C.pliego({ x: PX, y: YP - 0.42 + 0.01 * Math.sin(s * 3), z: 0.22, u: 1, esc: 0.86, rx: 0.03 * Math.sin(s * 2.4), rz: -0.02, brillo: 0.22 });
  } else {
    // la prisa: una mano se lo lleva y lo dobla con la tinta fresca
    const a = s - T2, L = D + 0.3 - T2, u = 1 - suave(tramo(a, 0.45, 0.8)) * 0.5 - suave(tramo(a, 0.86, 1.2)) * 0.5, ti = suave(tramo(a, 0.12, 0.4)), va = tramo(a, L - 0.32, L), ap = tramo(a, 1.16, 1.26); C.imprenta({ t: s, pren: rebote(tramo(a, 0.0, 0.14)) - suave(tramo(a, 0.6, 1.0)) }); camara(W, via(a, [[0, [0.04, 1.62, 3.0], [0, 1.44, 0]], [L, [0.02, 1.52, 2.5], [0, 1.4, 0], 'r']]), sacude(s, [[T2 + 0.02, 0.03]]));
    C.impresor({ x: -0.52, y: 0, z: -0.62, ry: 0.46, cab: [0.04, 0.2, 0.05], mx: 0.5, my: -0.1, abre: 1.3, ojoG: 1.08, pup: 0.7, cejaA: 1.2, cejaT: -0.5, bw: 0.1, bu: 0.03, bd: 0.1, bc: 0, mi: [0.5, 1.2, 0.5], di: [0.6, 0.5, 0.5], pi: [0, 0, 1], fi: 0, md: [-0.2, 1.5, 0.4], dd: [0.2, 1, 0.2], pd: [0, 0, 1], fd: 0 });
    const P = [0.04 + 0.05 * Math.sin(a * 9) * ti + 1.7 * va * va, 1.42 - 0.02 * ap + 0.3 * va * va, 0.62 + 0.7 * va * va]; C.pliego({ x: P[0], y: P[1], z: P[2], u: Math.max(0, u), esc: 0.92, rz: -0.05 + 0.05 * Math.sin(a * 11) * ti - 0.3 * va, brillo: 0.3 }); const hx = P[0] + 0.33 * (0.5 + 0.5 * u); C.mano('casaca', { s: [hx + 1.5, P[1] - 0.8, P[2] + 1.0], m: [lerp(hx + 1.2, hx, ti), lerp(P[1] - 0.5, P[1] - 0.12, ti), P[2] + 0.05], d: [-0.9, 0.35, 0], p: [0, 0, -1], f: [0.2, 0.7, 0.9, 1], c: [0.4, -1, 0.4] });
    if (ap > 0) for (let i = 0; i < 3; i++) { const b = a - 1.2 - 0.16 * i; if (b > 0 && b < 0.6) K.mete(TIN(C), P[0] - 0.13 + 0.1 * i, P[1] - 0.24 - 2.4 * b * b, P[2] + 0.02, { esc: 0.02 - 0.004 * i, sy: 1.5 }); }
  }
};

// 4 · LAS SUBASTAS. 1991 · $2,420,000 (el mazo, en el hueco) · vuelan nueve calendarios · 2000 · $8,140,000 (mazo más grande, al acabar la frase). En las dos, el marco se cuela delante del papel y posa.
const E4 = function (t, s, e, W, X, F, C, G) { puja(C, W.K, X, F, W, s, e.seg[0].marcas); };

// 5 · ¿Y EL MARCO QUE TANTO QUERÍA? (0,65 s: un guante lo aparta de la foto.) En casa se le cae a trozos; adiós, corazones · por el aire… ¡CLANG!, al cubo.
const E5 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, g = e.seg[0], m = g.marcas, D = e.fin - e.ini - 0.3, F4 = ESC[5].ini - ESC[4].ini, T1 = g.ini - 0.26, T2 = m[1] - 0.16, TC = g.ini + g.dur - 0.18; if (s < T1) { puja(C, K, X, F, W, F4 + s, ESC[4].seg[0].marcas); return; }
  if (s < T2) {
    const a = s - T1, TR = 0.92, ca = tramo(a, TR, TR + 0.12), am = 1 - rebote(tramo(a, TR + 0.12, TR + 0.26)), en = suave(tramo(a, TR + 0.3, TR + 0.5)); C.banco(); X.sombra(1.9, 0, 0.8, 0); camara(W, via(a, [[0, [0.16, 1.0, 3.3], [0.08, 0.86, 0]], [T2 - T1, [0.1, 0.98, 2.95], [0.06, 0.86, 0], 'r']]), sacude(a, [[TR + 0.02, 0.03]]));
    C.marco({ x: -0.16, t: s + 20, esc: 0.66, rz: 0.05 - 0.05 * ca, ry: 0.12, abierto: 1.2 * ca, brillo: 0.5, tirita: 1, abre: a < TR ? 0.6 : 0.9, feliz: a < TR - 0.1 ? 1 : 0, mx: 0.4, my: 0.3, bw: 0.1, bc: 0.06, bd: 0.012, cejaA: 0.8, bigote: 0.1, sinVaca: 0, vaca: { biz: 0.3, mx: 0.8, my: 0.2, abre: a > TR ? 1.1 : 0.7, ceja: a > TR ? 1 : 0 }, mi: [0.72, 1.2, 0.2], di: [0.3, 0.9, 0], fi: 0.3 });
    const po = { x: 0.72, y: -0.46, z: 0.16, ry: -0.7, incl: 0.16 - 0.1 * en, cab: [0.04, -0.2 + 0.5 * en, 0.12 * (1 - en)], amor: am > 0.05 ? Math.min(1, am) : 0, abre: 0.9, mx: lerp(-0.4, 0.2, en), my: -0.2, cejaA: 0.6 + 0.5 * en, cejaT: -0.3 * en, bw: lerp(0.2, 0.1, en), bc: lerp(0.13, -0.03, en), bd: 0.02 * (1 - en) }; const Q = C.comprador(po); C.comprador(J(po, { md: en > 0.3 ? mezcla(Q.dentro([0.36, 0.7, 0.42]), [-0.42, 1.0, 0.36], en) : Q.dentro([0.3, 0.72, 0.36]), dd: en > 0.5 ? [-0.6, 0.6, 0.4] : [-0.2, 0.4, 0.8], pd: en > 0.5 ? [0, 0.8, 0.6] : [1, 0, 0], fd: en > 0.5 ? 0 : 0.4, mi: en > 0.3 ? mezcla(Q.dentro([0.3, 0.3, 0.42]), [0.42, 1.0, 0.36], en) : Q.dentro([0.28, 0.26, 0.4]), di: en > 0.5 ? [0.6, 0.6, 0.4] : [0, 0.2, 1], pi: en > 0.5 ? [0, 0.8, 0.6] : [1, 0, 0], fi: en > 0.5 ? 0 : 0.4, ci: [1, -0.7, 0.9] }));
    if (ca > 0) [[-0.42, 0.28], [0.06, 0.2], [-0.2, 0.1]].forEach(([x, y], i) => { const b = a - TR - 0.04 * i, yy = y + 0.5 * b - 4 * b * b; if (yy > 0.02) K.mete(ASTI(C), x + 0.3 * b * (i - 1), yy, 0.3 + 0.4 * b, { rx: b * 9, rz: b * 7 + i, esc: 1 }); });
  } else {
    // vuela, encantado, y cae en el cubo
    const a = s - T2, L = TC - T2, u = tramo(a, 0, L), b = s - TC, go = b > 0 ? Math.exp(-b * 9) * Math.cos(b * 36) : 0, P = vuelo([-1.7, 1.9, 0.9], [0, 0.46, 0], u, 0.42); C.callejon(); X.sombra(2.2, 0, 1.0, 0); camara(W, via(a, [[0, [-0.2, 1.42, 3.7], [-0.16, 1.36, 0]], [L, [0, 1.2, 3.55], [0, 1.08, 0], 'r'], [D + 0.3 - T2, [0, 1.2, 3.3], [0, 1.1, 0], 'r']]), sacude(s, [[TC, 0.12]]));
    C.marco({ x: P[0], y: P[1] - 0.05 * Math.max(0, go), z: P[2], t: s + 20, esc: 0.6, rz: b > 0 ? 0.1 + 0.05 * go : lerp(-5.4, 0.1, u), brillo: 0.4, tirita: 1, abre: 1.1, prieto: b > 0 && b < 0.12 ? 1 : 0, bw: 0.09, bu: 0.01, bd: 0.05, bc: 0.05, cejaA: 1, mi: [0.86, b > 0 ? 0.9 : 1.2, 0.1], di: [0.4, 0.8, 0], md: [-0.86, b > 0 ? 0.9 : 1.2, 0.1], dd: [-0.4, 0.8, 0], fi: 0.1, fd: 0.1, manos: b > 0 ? 0 : 1, vaca: { biz: 0.2, abre: 1.12, boca: 0.8 } }); C.cubo({ tapa: 9.5, esc: 1 }); F.humo(s, TC, [0, 1.12, 0.3, 1], 0.8, 12); if (b >= 0) F.chispas(s, TC, [0, 1.15, 0.6], 1.0, 12);
  }
};

// 6 · LA TAPA. (1,85 s sin voz) EL plano: le cae una monda de plátano por peluca; la tapa baja despacio, le toca la cresta y lo empuja; él sigue sonriendo: «…it's about me?» Clonc. · «Look before you toss»: por la rendija asoman dos ojos · le cae encima una tarta de dinero (clonc otra vez) y un guante de traje corta una porción: UP TO 28%.
const E6 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, g = e.seg[0], m = g.marcas, F6 = e.fin - e.ini - 0.3, TP = 0.26, TS = 0.5, T0 = 0.52, T1 = 0.98, TC = 1.62, TM = g.ini + 0.08, TT = m[0] - 0.12, TK = m[1] - 0.14, TB = m[2] - 0.04; C.callejon(); X.sombra(2.2, 0, 1.0, 0);
  // la tapa: baja, toca la cresta, empuja (inclinada: por delante aún se le ven los ojos) y se cierra
  const d1 = suave(tramo(s, T0, T1)), d2 = tramo(s, T1, TC - 0.1), d3 = Math.pow(tramo(s, TC - 0.1, TC), 2), b = s - TC, gc = b > 0 ? Math.exp(-b * 9) * Math.cos(b * 36) : 0, as = suave(tramo(s, TM, TM + 0.24)) * (1 - Math.pow(tramo(s, TT - 0.05, TT), 2)), c = s - TT, gt = c > 0 ? Math.exp(-c * 9) * Math.cos(c * 34) : 0;
  let yl, tx; if (s < TC) { yl = s < T1 ? lerp(2.75, 1.5, d1) : lerp(lerp(1.5, 1.13, d2), 1.05, d3); tx = lerp(-0.1 * d1 - 0.17 * suave(d2), 0, d3); } else { yl = 1.05 + 0.11 * as + 0.012 * Math.max(0, gc + gt); tx = -0.2 * as + 0.02 * gc; }
  const ch = s < TC ? suave(tramo(s, T1, T1 + 0.34)) : 1, top = 1.13 - 0.105 * ch, Y = s < T1 ? 0.46 : s < TC ? Math.min(0.46, yl + 0.09 - top) : lerp(0.06, 0.245, as), dentro = s >= TC && as < 0.02;
  camara(W, via(s, [[0, [0, 1.2, 3.3], [0, 1.1, 0]], [T0, [0, 1.24, 3.05], [0, 1.2, 0], 'r'], [TC, [0, 1.24, 2.62], [0, 1.2, 0], 'r'], [TM + 0.05, [0, 1.24, 2.6], [0, 1.18, 0], 'r'], [TT - 0.12, [0, 1.2, 2.3], [0, 1.14, 0], 'r'], [TT + 0.14, [0.06, 2.5, 2.8], [0.03, 1.36, 0.02], 'g'], [TK, [0.05, 2.58, 2.74], [0.03, 1.36, 0.03], 'r'], [TB + 0.12, [0.08, 2.74, 2.72], [0.05, 1.48, 0.08], 'g'], [F6, [0.07, 2.7, 2.56], [0.05, 1.48, 0.08], 'r']]), sacude(s, [[TC, 0.05], [TT, 0.07]]));
  const pl = Math.pow(tramo(s, TP - 0.2, TP), 2), mi = suave(tramo(s, TP + 0.02, TP + 0.14)) * (1 - suave(tramo(s, TS + 0.06, TS + 0.2)));
  if (!dentro) C.marco({ y: Y - (s > TP ? 0.025 * Math.exp(-(s - TP) * 10) * Math.cos((s - TP) * 40) : 0), z: 0.06, t: s + 20, esc: 0.6, rz: 0.1 * (1 - ch), incl: 0.0, brillo: 0.4, platano: pl, chafa: ch, manos: 0, vaca: { biz: 0 }, abre: s > TC ? 1.2 * K.parpadea(s, 0.5) : 0.98 * K.parpadea(s, 0.3), mx: s > TC ? 0.9 * Math.sin((s - TM) * 5.2) : 0.12 * Math.sin(s * 3), my: s > TC ? 0.05 : 0.9 * mi + 0.45 * d1 * (1 - ch), bw: 0.1, bu: 0.004, bd: s > TS && s < 1.1 ? 0.03 + 0.02 * Math.sin(s * 26) : 0.01, bc: 0.056, cejaA: lerp(0.7, 1.1, d1), cejaT: -0.4 * d1, bigote: 0.08 });
  C.cubo({ tapa: (yl - 1.05) / 1.5, trx: tx, trz: s < TC ? 0.03 * Math.sin(s * 4) * (1 - d2) : 0.02 * gc });
  // la tarta y el cuchillo
  if (s > TT - 0.3) { const y = c < 0 ? lerp(3.4, 1.235, Math.pow(tramo(s, TT - 0.24, TT), 1.6)) : 1.235, co = suave(tramo(s, TK + 0.08, TB)), ki = suave(tramo(s, TK - 0.34, TK - 0.06)), baj = Math.pow(tramo(s, TK - 0.06, TK), 1.5), fu = suave(tramo(s, TK + 0.16, TB + 0.1)), bn = rebote(tramo(s, TB, TB + 0.18)); C.tarta({ x: -0.02, y, z: -0.02, ry: 0.42, esc: 1.06 * (1 - 0.05 * gt), corte: 0.9 * co, bandera: bn, brx: -0.36 }); if (s > TT) F.humo(s, TT, [0, 1.26, 0.42, 1], 0.6, 9);
    if (ki > 0 && fu < 1) { const M = mezcla([1.8, 2.7, 0.7], [0.62, 1.86, 0.36], ki), N = [M[0] + 1.3 * fu, M[1] - 0.3 * baj + 0.9 * fu, M[2] + 0.3 * fu]; C.mano('traje', { s: [N[0] + 1.3, N[1] + 0.7, N[2] + 0.7], m: N, d: [-0.9, -0.3, 0], p: [0, 0, -1], f: 0.9, c: [0.3, 1, 0.4] }); C.cuchillo({ x: N[0] - 0.08, y: N[1] - 0.0, z: N[2] + 0.02, rz: PI3 + 0.36, ry: 0.5, esc: 1.05 }); }
    const r = s - TK; if (r > 0 && r < 0.8) for (let i = 0; i < 9; i++) { const a = 0.4 + 2.2 * K.rd(i, 1), v = 0.5 + 0.8 * K.rd(i, 2); X.moneda(0.1 + v * r * Math.cos(a), 1.5 + (1.5 + 0.8 * K.rd(i, 3)) * r - 4.9 * r * r, 0.42 + v * r * Math.sin(a), s * 9 + i, i, s * 7, 0.3); } }
};

// 7 · ENVÍO Y BUCLE. Un descapotable pasa de largo, ve FLEA MARKET, frena y da marcha atrás; al copiloto se le cae el helado (¡plof!, en el hueco) · en la mesa, alguien ha rescatado al marco: brilla otra vez, con su vaca; por detrás asoma la puntita de un papel, y una mano le pega el precio: $4. Fotograma 0.
const E7 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, g = e.seg[0], m = g.marcas, F7 = e.fin - e.ini, q = s - F7, TF = 0.86, TA = 1.12, TH = g.ini + g.dur - 0.14, T2 = TH + 0.4;
  if (s < T2) {
    // el coche
    const fr = tramo(s, 0, TF), at = suave(tramo(s, TA + 0.08, 1.95)), X0 = s < TA ? lerp(-3.6, 0.85, 1 - Math.pow(1 - fr, 2.2)) : lerp(0.85, -0.3, at), cab = s < TA ? -0.075 * Math.sin(tramo(s, TF - 0.5, TA) * PI3) : 0.05 * Math.sin(at * PI3), bot = 0.012 * Math.sin(s * 34); C.carretera(); X.sombra(3.2, 0, 1.0, 0.4); camara(W, via(s, [[0, [-0.2, 1.62, 5.7], [-0.1, 1.56, 0]], [TF, [0.36, 1.62, 5.5], [0.34, 1.55, 0], 'r'], [TA + 0.1, [0.36, 1.62, 5.4], [0.34, 1.55, 0], 'r'], [1.95, [0.1, 1.6, 4.9], [0.08, 1.52, 0], 'r'], [T2, [0.1, 1.58, 4.7], [0.08, 1.5, 0], 'r']]), sacude(s, [[TF + 0.05, 0.03]])); C.letrero({ x: 0.06, y: -0.06, z: -0.95, esc: 1.0 }); C.coche({ x: X0, y: bot, z: 0.55, cab });
    const ve = s > TF - 0.2, SE = { y: -0.24 + bot, ti: [0.08, 0.62, 0.02, 0], td: [-0.08, 0.62, 0.02, 0] }, ll = suave(tramo(s, TF - 0.2, TF)), he = s > TH - 0.3; C.conductora(J(SE, { x: X0 - 0.14, y: SE.y + 0.05, z: 0.3, ry: 1.25 - 0.8 * ll, incl: 0.05 + 2.4 * cab, cab: [0, -0.2, 0], amor: 0, abre: ve ? 1.3 : 1.0, ojoG: ve ? 1.12 : 1, mx: -0.3, my: ve ? 0.3 : 0, cejaA: ve ? 1.1 : 0.4, bw: ve ? 0.22 : 0.18, bu: 0.02, bd: ve ? 0.14 : 0.02, bt: 0.5, bl: 0.4, bc: 0.1, mi: [0.2, 0.96, 0.44], di: [0, 0.6, 0.6], fi: 0.8, md: ve ? [-0.44, 1.62, 0.2] : [-0.2, 0.96, 0.44], dd: ve ? [-0.2, 1, 0] : [0, 0.6, 0.6], pd: ve ? [0, 0, 1] : [1, 0, 0], fd: ve ? [0.9, 0, 0.9, 0.9] : 0.8 }));
    const po = J(SE, { x: X0 + 0.34, y: SE.y - 0.06, z: 0.76, ry: 0.62, ti: [0.07, 0.66, -0.2, 0], td: [-0.07, 0.66, -0.2, 0], incl: 0.05 + 3 * cab, cab: [he ? 0.2 : -0.05, 0.0, he ? 0.12 : 0], abre: ve ? 1.2 : 0.95, feliz: s < TF - 0.3 ? 1 : 0, mx: he ? 0.4 : 0, my: he ? -0.7 : 0.1, cejaA: ve ? 0.9 : 0.4, cejaT: he ? -0.9 : -0.1, bw: he ? 0.12 : ve ? 0.1 : 0.2, bu: 0.01, bd: he ? 0.04 : ve ? 0.09 : 0.02, bc: he ? -0.05 : ve ? 0 : 0.1, mi: [0.38, 1.24, 0.42], di: [0, 1, 0.2], pi: [-1, 0, 0], fi: 0.8, md: he ? [-0.36, 1.4, 0.34] : [-0.3, 0.9, 0.3], dd: he ? [0, 1, 0] : [0, 0, 1], pd: [0, 0, 1], fd: he ? 0 : 0.5 }), H = C.copiloto(po), h = H.punto('mi'), sl = tramo(s, TF - 0.05, TF + 0.3), c2 = tramo(s, 1.98, TH), B = s < 1.98 ? [h[0] + 0.1 * sl - 0.02, h[1] + 0.14 - 0.035 * sl, h[2] + 0.02, -0.5 * sl] : [h[0] + 0.12 + 0.16 * c2, h[1] + 0.1 + 0.06 * c2 - 1.32 * c2 * c2, h[2] + 0.02 + 0.3 * c2, -0.5 - 2 * c2]; C.helado({ x: h[0], y: h[1] + 0.06, z: h[2] + 0.02, esc: 1.25, bola: s < TH ? J(B, { length: 5, 4: 1.25 }) : [h[0] + 0.28, 0.06, h[2] + 0.32, 0.4, 1.5] }); if (s >= TF - 0.1 && s < TA + 0.3) F.humo(s, TF - 0.08, [X0 - 1.0, 0.08, 0.95, 1], 0.7, 10); F.humo(s, TH, [h[0] + 0.28, 0.05, h[2] + 0.35, 1], 0.35, 7);
  } else {
    // rescatado: brilla; «fsst», asoma la puntita de papel, la vaca la mira… y él, a lo suyo, guiña un ojo
    camara(W, via(q, [[T2 - F7, [0.16, 1.14, 5.1], [0.06, 1.08, 0]], [-0.5, [0.03, 1.05, 4.5], [0.01, 1.02, 0], 'g'], [0, CAM0[0], CAM0[1], 'r']])); const as = suave(tramo(q, -1.05, -0.85)), re = suave(tramo(q, -0.55, -0.35)), mi = as * (1 - re); mesa0(C, K, X, F, W, q, { guina: q > -0.3 ? 1 : 0, abre: 0.9, mx: 0, brillo: lerp(1, 0.8, suave(tramo(q, -0.5, 0))), vaca: { biz: mi > 0.5 ? 0 : 1, abre: lerp(0.92, 1.15, mi), mx: -0.75 * mi, my: 0.85 * mi, ceja: mi, boca: 0.5 * mi } }); destello(K, X, q + 1.72, [[-0.5, 1.18], [0.36, 1.52], [0.6, 0.62]]);
  }
};


// ——— efectos de sonido; todos salen de las marcas (las mismas cuentas que en las escenas). El hilo: un minueto propio para clave, el himno del divo: a tiempo en el mercadillo, de gala en las subastas, en menor cuando baja la tapa, y al galope en el coche; los dos últimos compases resuelven en el fotograma 0. «IT'S ABOUT ME.» son cuatro notas de arpa. Los golpes gordos caen en los huecos de la voz; debajo de ella solo hay graves y agudos ———
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, D: e.fin - e.ini - 0.3, F: e.fin - e.ini, M: e.seg.flatMap(g => g.marcas), ini: e.seg[0].ini, v: e.seg[0].ini + e.seg[0].dur })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { pon(0, 0, 'mar-plas', 0.3); pon(0, 0, 'mar-mus-a', 0.085, a[2].i + 1.04 - a[0].i); pon(0, 0.33, 'mar-revienta', 0.34); pon(0, 1.21, 'mar-mu', 0.034); pon(0, 1.95, 'mar-yo', 0.12); pon(0, 2.55, 'mar-plof', 0.3); pon(0, 2.76, 'mar-grave', 0.2); }
  { const { M: m } = a[1], TA = m[2] + 0.14; pon(1, m[0] - 0.02, 'mar-puaj', 0.03); pon(1, m[1], 'mar-metro', 0.06); pon(1, TA, 'mar-corazon', 0.042); }
  { const { M: m } = a[2], TC = 1.04, U1 = m[2] + 0.04; pon(2, 0.02, 'mar-gusto', 0.07); pon(2, 0.1, 'mar-tornillo', 0.05); pon(2, TC - 0.01, 'mar-crac', 0.5); pon(2, 1.2, 'mar-mus-b1', 0.06); pon(2, TC + 0.2, 'mar-resbala', 0.06); pon(2, 2.86, 'mar-posa', 0.2); pon(2, U1, 'mar-abre1', 0.06); pon(2, U1 + 0.62, 'mar-abre2', 0.06); }
  { const { M: m } = a[3], T2 = m[1] - 0.12; pon(3, -0.25, 'mar-mus-b2', 0.24); pon(3, a[3].ini - 0.03, 'mar-mus-b3', 0.064); pon(3, T2 - 0.01, 'mar-prensa', 0.34); pon(3, T2 + 0.44, 'mar-dobla', 0.06); pon(3, T2 + 0.86, 'mar-dobla', 0.06); [1.24, 1.4, 1.56].forEach(t => pon(3, T2 + t, 'mar-gota', 0.05)); }
  { pon(4, 0, 'mar-mus-c', 0.088); pon(4, 0.14, 'mar-pasitos', 0.034); pon(4, 1.62, 'mar-flash', 0.05); pon(4, 2.02, 'mar-flash', 0.05); pon(4, 2.235, 'mar-mazo', 0.46); pon(4, 2.46, 'mar-hojas', 0.045); pon(4, 3.835, 'mar-mazo2', 0.55); pon(4, 4.0, 'mar-flash', 0.07); pon(4, 3.93, 'mar-aplauso', 0.17); pon(4, 4.04, 'mar-aparta', 0.18); }
  { const { M: m, v } = a[5], T1 = a[5].ini - 0.26, T2 = m[1] - 0.16; pon(5, T1 + 0.02, 'mar-mus-d', 0.066); pon(5, T1 + 0.91, 'mar-cric', 0.075); pon(5, T1 + 1.06, 'mar-pinchar', 0.034); pon(5, T2, 'mar-vuela', 0.05); pon(5, v - 0.19, 'mar-clang', 0.5); }
  { const { M: m, ini } = a[6]; pon(6, 0.25, 'mar-platano', 0.36); pon(6, 0.4, 'mar-mus-e', 0.17, 1.62); pon(6, 0.55, 'mar-chirria', 0.05); pon(6, 1.61, 'mar-clonc', 0.55); pon(6, ini + 0.08, 'mar-rendija', 0.06); pon(6, ini + 0.02, 'mar-mus-f', 0.13); pon(6, m[0] - 0.13, 'mar-tarta', 0.5); pon(6, m[1] - 0.15, 'mar-corta', 0.22); pon(6, m[1] + 0.02, 'mar-monedas', 0.05); pon(6, m[2] - 0.05, 'mar-cartel', 0.07); }
  { const { F, v } = a[7], TH = v - 0.14; pon(7, 0, 'mar-coche', 0.13); pon(7, 0.02, 'mar-mus-g', 0.08, TH + 0.02); pon(7, 0.76, 'mar-frena', 0.035); pon(7, 1.18, 'mar-atras', 0.05); pon(7, TH - 0.01, 'mar-helado', 0.42); pon(7, TH + 0.14, 'mar-pena', 0.1); pon(7, F - 1.92, 'mar-mus-h', 0.16); pon(7, F - 1.72, 'mar-brillos', 0.09); pon(7, F - 1.12, 'mar-asoma', 0.15); pon(7, F - 0.94, 'mar-mu2', 0.12); pon(7, F - 0.42, 'mar-manga', 0.08, F); pon(7, F - 0.31, 'mar-guino', 0.1); }
  return g;
};

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar(); W.F.empieza(); W.V.empieza(); W.G.empieza(); W.MAR.empieza(t); [E0, E1, E2, E3, E4, E5, E6, E7][k](t, s, e, W, X, W.F, W.MAR, W.G, W.V); W.MAR.acaba(); W.G.acaba(); W.V.acaba(); W.F.acaba(); X.cierra();
};

const pildoras = { 'en-ugly-painting': pildora3d({ slug: 'en-ugly-painting', cuenta: 'en', voz: VOZ_ELEVEN,
  T: { en: { titulo: 'Two million dollars behind an ugly painting', guion: GUION } },
  fijo: () => '<div class="hud i fmt">TRUE STORY</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
  cssExtra: CSS, scriptExtra: 'const SIN_TABLERO = 1, PI3 = Math.PI;\n' + PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + VIV.SCRIPT + '\n' + GEM.SCRIPT + '\n' + CAR.SCRIPT + '\n' + MAR.SCRIPT + '\n' + COMUN + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ["E5", E5], ["E6", E6], ["E7", E7]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
  escenas: ESCENAS, tres: TRES, golpes, cola: 2.25, corte2d: 'seco', sonidos: { escena: null }, musica: false, pausas: { 3: { dur: 1.3 }, 5: { dur: 0.9 }, 6: { dur: 2.1 } }, texto: { en: TEXTO } }) };
module.exports = { pildoras, GUION, PALABRAS };
