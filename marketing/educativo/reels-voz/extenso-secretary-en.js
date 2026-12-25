// Formato extenso (≈35 s) · @finanziapp (EE. UU.), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js + _vivos3d.js + _gemelos3d.js + _cara3d.js + _bolso3d.js). Sale el lunes 4-ene-2027, 11:00 de Nueva York.
// en-secretary-9m · «She was a secretary for sixty-seven years. She died with over nine million dollars.» HISTORIA REAL. Guion, fuentes, cuentas y portada: guiones/2027-01-en-secretary-9m.md.
// Voz: VOZ_ELEVEN (Jon), sin tocar sus ajustes. El bolso con cremallera por boca, la secretaria que cumple años, el metro, la oficina de 1947 a 2014 y la ventisca: _bolso3d.js.
//
// Fuentes (copias leídas el 25-dic-2026):
// - NBC New York, 7-5-2018 (cita a The New York Times): «amassed over $9 million through decades of investments»; su sobrina: «when the boss would buy a stock, she would make the purchase for him, and then
//   buy the same stock for herself, but in a smaller amount because she was on a secretary's salary»; $6.24 millones a un fondo de becas y $2 millones entre su universidad y otro fondo de becas; entró en 1947.
//   https://www.nbcnewyork.com/news/local/legal-secretary-who-grew-a-9m-fortune-donates-most-of-it-to-students/134260/
// - NBC News, 7-5-2018: «unbeknownst to her friends and family, she was a closet millionaire»; murió en 2016.
//   https://www.nbcnews.com/news/us-news/sylvia-bloom-frugal-secretary-hid-9m-fortune-she-joins-list-n871996
// - FOX 5 New York, 9-5-2018: 67 años en el mismo despacho; en metro hasta que se jubiló, «even during snowstorms»; un compañero la vio salir del metro en plena ventisca con 96 años; «donated most of it to needy
//   students». https://www.fox5ny.com/news/secretary-who-amassed-9m-fortune-leaves-most-to-charity
// - La secretaria del vídeo es un personaje inventado: no copia a la mujer real. Su nombre solo va en el texto. El despacho, en ningún sitio.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), VIV = require('./_vivos3d'), GEM = require('./_gemelos3d'), CAR = require('./_cara3d'), BOL = require('./_bolso3d');

// ——— cuentas ———
cuadra('de 1947 a 2014 van 67 años', 2014 - 1947, 67);
cuadra('«most of it went to scholarships»: los 6,24 millones del fondo de becas ya son más de la mitad, aunque «over $9 million» fueran 10', 6.24 / 10 > 0.5, true);
cuadra('ejemplo: $50 al mes durante 40 años son $24,000 puestos', 50 * 12 * 40, 24000);
const FUTURO = 50 * (Math.pow(1 + 0.07 / 12, 480) - 1) / (0.07 / 12);
cuadra('ejemplo: al 7 % anual (mes a mes) serían unos $131,000', Math.round(FUTURO / 1000), 131);
cuadra('lunes 4/1/2027', new Date(Date.UTC(2027, 0, 4)).getUTCDay(), 1);

const TEXTO = `She was a secretary for 67 years. She died with over $9 million. Not even her family knew. 👜

Her name was Sylvia Bloom. She grew up in Brooklyn during the Great Depression, worked days and went to college at night. In 1947 she started as a legal secretary in New York, and she stayed 67 years.

How did she do it? Back then, secretaries handled their bosses' personal investments. Her niece told it like this: when the boss bought a stock, she placed his order, then bought the same stock for herself, in a smaller amount. Then she did the hard part. She waited. For decades.

She kept taking the subway to work, even in snowstorms. A coworker once saw her walking out of the station in the middle of one. She was 96.

After she died in 2016, $6.24 million went to a scholarship fund and $2 million to her old college and another scholarship fund.

You don't need to copy her stocks, or anyone's. Here's the boring part that did the work (an example, not a promise): $50 a month for 40 years is $24,000 out of your pocket. At 7% a year, compounded monthly, it would grow to about $131,000. Real markets go up and down, and you can lose money.

Who keeps saying "I'll start when I make more"? Send them this 👇
And tell me: what age did you start, or what's stopping you?

Educational only, not financial advice.

Sources: NBC New York and NBC News (May 7, 2018, citing The New York Times); FOX 5 New York (May 9, 2018). Checked Dec 25, 2026.

#truestory #investing #moneytips #newyear`;
cuadra('texto: ≤ 1.900 caracteres', [...TEXTO].length <= 1900, true);

const GUION = [
  [0, 'She was a *secretary* for *{{67 years|sixty-seven years}}*. §She died with over §*{{$9 million|nine million dollars}}*. §And not even her *family knew*.'],
  [1, 'Here’s how. §Back then, secretaries placed their *bosses’ stock orders*. §So when *he* bought a stock, §*she* bought the *same one*. §Just *less of it*.'],
  [2, 'She never *acted rich*. §She took the *subway* to work. §In a *snowstorm*. §At *{{96|ninety-six}}*.'],
  [3, '§Most of it went to *scholarships*. §For kids she’d *never meet*.'],
  [4, 'You don’t need *her boss*. §You need her *patience*. §*A little*, §*every time*, §for *decades*.'],
  [5, 'Send this to whoever says they’ll invest §*when they make more*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 85 y 120 palabras', PALABRAS >= 85 && PALABRAS <= 120, true);

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .rt { position: absolute; left: 50%; top: 1392px; padding: 11px 34px 16px; border-radius: 22px; background: rgba(9,14,27,.93); border: 4px solid #ffd23f; color: #fff; font-size: 74px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; box-shadow: 0 12px 44px rgba(0,0,0,.45); font-variant-numeric: tabular-nums; }
  .rt.p { font-size: 56px; } .rt i { font-style: normal; color: #ffd23f; }
  .nota { position: absolute; left: 50%; white-space: nowrap; top: 1544px; font: 600 25px/1.34 ${MONO}; color: #e2e8f4; background: rgba(7,11,22,.86); border-radius: 10px; padding: 7px 14px; opacity: 0; }
  .boc { position: absolute; left: 50%; top: 488px; background: #fff; border: 9px solid #141b2c; border-radius: 46px; padding: 12px 42px 20px; color: #141b2c; font-size: 72px; line-height: 1.04; font-weight: 900; letter-spacing: -.025em; white-space: nowrap; text-align: center; opacity: 0; box-shadow: 0 10px 34px rgba(0,0,0,.35); --x: 66%; }
  .boc::after { content: ''; position: absolute; left: var(--x); bottom: -33px; width: 48px; height: 48px; background: #fff; border-right: 9px solid #141b2c; border-bottom: 9px solid #141b2c; transform: translateX(-50%) skewX(12deg) rotate(45deg); border-radius: 0 0 10px 0; }
  .boc.r { color: #c9101d; } .boc.v { color: #0f7f73; }
  .flash.b { background: #fff; mix-blend-mode: normal; }
  .flash { position: absolute; inset: 0; background: radial-gradient(circle at 50% 56%, rgba(255,250,228,.98) 0%, rgba(255,214,120,.55) 34%, rgba(255,190,80,0) 74%); opacity: 0; mix-blend-mode: screen; }
`;
const rt = (cls, txt, st) => `<div class="rt ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`, nota = (txt, st) => `<div class="nota" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;
const boc = (cls, txt, st, dt) => `<div class="boc ${cls}" data-t="${dt == null ? 'translateX(-50%)' : dt}"${st ? ` style="${st}"` : ''}>${txt}</div>`;
const ESCENAS = [
  // 0 · Gancho
  { html: () => boc('', 'WHAT’S IN THE BAG?', '--x:70%') + '<div class="flash"></div>', anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.boc'), s, M[0] + 0.06, M[2] - 0.12); el.querySelector('.flash').style.opacity = 0.62 * imp(s, 0.34, 8) + 0.75 * imp(s, M[2] + 0.02, 10); } },
  // 1 · Cómo lo hizo
  { html: () => boc('r uno b1', 'BUY<br>1,000!', 'left:56px;top:500px;font-size:92px;--x:34%', '') + boc('v uno b2', '…and 10<br>for me.', 'left:640px;top:500px;font-size:70px;--x:16%', '') + boc('r b3', 'BUY!', 'left:70px;top:540px;font-size:92px;--x:34%', '') + boc('v b4', '+10', 'left:720px;top:892px;font-size:66px;padding:4px 30px 12px;--x:14%', '') + rt('', 'SAME STOCK. <i>LESS OF IT.</i>', 'top:1492px;font-size:62px') + nota('As told by her niece', 'top:1590px') + '<div class="flash b"></div>',
    anim: function (s, e, el) { const M = e.seg[0].marcas, D = e.fin - e.ini - 0.3, T2 = M[1] - 0.1, PA = (D - T2) / 6; { const b = ['.b1', '.b2', '.b3', '.b4'].map(q => el.querySelector(q)), TS = e.seg[0].res[0].ini + 0.1, a = s >= T2 ? (s - T2) % PA : -1; ver(b[0], s, 1.56, TS - 0.08); ver(b[1], s, TS + 0.14, T2 - 0.04); if (a >= 0) { ver(b[2], a, 0.1, 0.4); ver(b[3], a, 0.32, PA); } else b[2].style.opacity = b[3].style.opacity = 0; }
      ver(el.querySelector('.rt'), s, M[2] - 0.05); ver(el.querySelector('.nota'), s, M[0] + 0.9); let f = 0; if (s >= T2) f = 0.24 * Math.exp(-((s - T2) % PA) * 14); el.querySelector('.flash').style.opacity = f; } },
  // 2 · Nunca pareció rica
  { html: () => rt('', 'NEVER <i>ACTED RICH</i>', 'top:1500px') + boc('', 'WHAT’S IN THE BAG?', '--x:76%'), anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res; ver(el.querySelector('.rt'), s, R[0].ini - 0.05, M[0] - 0.1); ver(el.querySelector('.boc'), s, R[1].ini + 0.14, M[2] - 0.1); } },
  // 3 · Las becas
  { html: () => boc('', 'WHAT’S IN THE BAG?', '--x:50%') + rt('', '<i>$6.24 MILLION</i> FOR SCHOLARSHIPS', 'top:1500px;font-size:54px') + '<div class="flash"></div>', anim: function (s, e, el) { const R = e.seg[0].res; ver(el.querySelector('.boc'), s, 0.06, R[0].ini - 0.12); ver(el.querySelector('.rt'), s, R[0].ini + 0.1); el.querySelector('.flash').style.opacity = 0.32 * imp(s, R[0].ini - 0.1, 6); } },
  // 4 · Paciencia
  { html: () => boc('r', 'BUY!', 'left:640px;top:520px;font-size:104px;--x:16%', '') + nota('Stocks can also fall. Not a promise.', 'top:1500px;font-size:32px'), anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.boc'), s, 0.08, e.seg[0].res[0].ini + 0.08); ver(el.querySelector('.nota'), s, M[1] + 0.05); } },
  // 5 · Para quien «cuando gane más»
  { html: () => boc('', 'WHEN I MAKE MORE…', '--x:40%') + rt('', 'WE ALL <i>KNOW ONE</i>', 'top:1512px'), anim: function (s, e, el) { const g = e.seg[0]; ver(el.querySelector('.boc'), s, 0.42, g.ini + g.dur - 0.02); ver(el.querySelector('.rt'), s, 0.7, g.ini + g.dur - 0.02); } }
];

// ——— piezas comunes de las escenas: el fotograma 0 (y el último), sentarse en el metro, bocadillos ———
const COMUN = `
const J = (...a) => Object.assign({}, ...a), ond = (s, f, a) => a * Math.sin(s * f), PULG = [0, 1, 1, 1];
const CAM0 = [[0, 0.79, 0.78], [0, 0.768, -0.5]];
// el bolso en el asiento, a punto de reventar: s = 0 es el fotograma 0; con s < 0 sirve para el cierre
const APRIETA = { x: 0, y: 0.48, z: -0.58, esc: 0.5, inf: 0.92, ab: 0.24, tir: -1, luz: 1, bc: -0.02, abre: 1.3, ojoG: 1.24, pup: 0.42, cejaA: 0.75, cejaT: -0.7, rubor: 1, my: -0.1 };
function aguanta(s, B, ext) { const tm = Math.sin(s * 62), t2 = Math.sin(s * 47); return J(APRIETA, { inf: 0.92 + 0.035 * tm, ab: 0.24 + 0.05 * t2, bo: 0.006 * tm, rz: 0.012 * t2, aplasta: 1 + 0.012 * tm, mx: 0.25 * Math.sin(s * 9), cuelga: 0.3 * tm }, ext); }
const SIENTA = (y) => ({ ti: [0.11, -y, 0.46, 0], td: [-0.11, -y, 0.46, 0] });
const vuelo = (A, C, u, h) => [A[0] + (C[0] - A[0]) * u, A[1] + (C[1] - A[1]) * u + 4 * h * u * (1 - u), A[2] + (C[2] - A[2]) * u];
const JEFES = ['j47', 'j47', 'j78', 'j78', 'j89', 'j14', 'j14'];
const mezcla2 = (P, Q, u) => P.map((v, i) => mezcla(v, Q[i], u));
const GLOBO = { fondo: '#ffffff', borde: '#141b2c', tinta: '#141b2c' };
`;

// 0 · Gancho: 0,00 el bolso en el asiento del metro, a punto de reventar · 0,34 revienta: oro y $9,000,000 · 1,12 una mano con guante de ganchillo le cierra la cremallera de un tirón: SHHH. · silba ·
// 2,22 todo el vagón lo mira: «WHAT'S IN THE BAG?» · «LUNCH.» · 4,20 la foto de familia: tampoco lo sabe nadie.
const E0 = function (t, s, e, W, X, F, B, G) {
  const K = W.K, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, TB = 0.34, TM = 1.0, TZ = 1.14, TZ2 = 1.32, T1 = M[0] - 0.1, T2 = M[2] - 0.1, GE = B.GE;
  if (s < T1) {
    X.sombra(2, 0, 0.7, -0.4); const b = s - TB, on = b > 0, ce = s >= TZ, u = tramo(s, TZ, TZ2), pu = s > TZ2; const tq = B.traqueteo(t);
    camara(W, via(s, [[0, CAM0[0], CAM0[1]], [TB, [0, 0.785, 0.74], [0, 0.765, -0.5], 'r'], [TB + 0.12, [0, 0.93, 1.22], [0, 0.87, -0.5], 'g'], [TZ, [0.03, 0.92, 1.14], [0, 0.865, -0.5], 'r'], [TZ2, [-0.03, 0.9, 1.04], [0.01, 0.85, -0.5], 'g'], [T1, [0.05, 0.89, 0.94], [0, 0.83, -0.5], 'r']]), sacude(s, [[TB, 0.035], [TB + 0.1, 0.025], [TZ2, 0.02]]).map((v, i) => v + tq[i]));
    B.vagon(t); let p = aguanta(s, B);
    if (on && !pu) p = J(p, { ab: ce ? 0.95 : lerp(0.26, 1, Math.min(1, b / 0.06)) - 0.06 * Math.abs(Math.sin(b * 26)), tir: ce ? lerp(-1, 1, u * u) : -1, inf: 0.5 + 0.12 * Math.sin(b * 21) * Math.exp(-b * 2), luz: 1, bc: 0.02, bo: 0, prieto: b < 0.16 ? 1 : 0, abre: 1.3, ojoG: 1.25, pup: ce ? 0.4 : 0.55, my: ce ? -0.6 : 0.3, mx: ce ? lerp(-0.5, 0.6, u) : 0, aplasta: 1 + 0.13 * Math.sin(b * 24) * Math.exp(-b * 5), asa: -0.45 * Math.exp(-b * 2) * Math.cos(b * 16), rz: 0, cejaA: 1.1, cejaT: -0.3 });
    if (pu) { const a = s - TZ2, si = tramo(s, TZ2 + 0.22, TZ2 + 0.3); p = B.gui(a, J(B.POSEB, { x: 0, y: 0.48, z: -0.58, esc: 0.5, inf: 0.35, tir: 1, ab: 0, luz: 0, abre: 1.3, ojoG: 1.2, pup: 0.5, cejaA: 1.1, bc: -0.02, bo: 0.01, rubor: 0.8 }), [[0.02, 0.08, { aplasta: 0.92 }, 'g'], [0.1, 0.12, { aplasta: 1, bo: 0 }], [0.22, 0.1, { rev: 1, ow: 0.17, ab: 0.34, bc: 0, abre: 0.85, ojoG: 1, pup: 0.9, mx: 0.85, my: 0.55, cejaA: 0.7 }, 'g'], [0.6, 0.12, { mx: -0.9, my: 0.45 }]]); p.ab += 0.05 * si * Math.sin(s * 34); p.lado = 0.05 * si * Math.sin(s * 9); p.cuelga = 0.6 * Math.sin(a * 22) * Math.exp(-a * 4); }
    const BO = B.bolso(p);
    if (on && !pu) { const bo = BO.punto('boca'), k = Math.exp(-b * 1.4) * (1 - u); X.halo({ x: bo[0], y: bo[1], z: bo[2] + 0.12, esc: 1.0, op: 0.6 * k, color: 0xffd25a }); X.halo({ x: bo[0], y: bo[1] + 0.12, z: bo[2] + 0.05, esc: 1.9, op: 0.2 * k, color: 0xffb52e }); }
    if (!on) { const bo = BO.punto('boca'); X.halo({ x: bo[0], y: bo[1], z: bo[2] + 0.06, esc: 0.62, op: 0.34 + 0.12 * Math.sin(s * 47), color: 0xffd25a }); }
    if (on) { const v = 62, i1 = Math.floor((Math.min(s, TZ) - TB) * v); for (let i = 0; i <= i1; i++) { const a = b - i / v; if (a < 0 || a > 0.95) continue; const q = (k) => 2 * K.rd(i, k) - 1, sg = i % 2 ? 1 : -1; X.moneda(sg * (0.05 + (0.18 + 0.85 * K.rd(i, 4)) * a), 0.6 + (1.55 + 0.8 * K.rd(i, 2)) * a - 2.9 * a * a, -0.42 + (0.35 + 0.35 * q(3)) * a, a * 10 + i, i * 1.7, a * 7 * q(6), 0.24 * (0.8 + 0.4 * K.rd(i, 9)) * Math.min(1, a * 9)); } F.chispas(s, TB, [0, 0.62, -0.3], 0.42, 22); }
    for (let i = 0; i < 3; i++) { const q = (s * 1.5 + i * 0.37) % 1, k = i % 2 ? 1 : -1; if (!on || pu) K.gota(K.AGU, k * (0.24 + 0.07 * q), 0.82 - 0.05 * q + 0.03 * i, -0.4, { esc: 0.5 * Math.min(1, q * 6) * (1 - q), rz: k * 0.6 }); }
    // la mano de la señora: entra por la derecha, agarra el tirador y lo lleva de izquierda a derecha
    if (s > TM) { const en = suave(tramo(s, TM, TZ - 0.01)), sal = tramo(s, TZ2 + 0.1, TZ2 + 0.42), ti = BO.punto('tir'), H0 = [0.95, 0.35, 0.35], H1 = [ti[0] + 0.115, ti[1] - 0.015, ti[2] + 0.06], h = mezcla(mezcla(H0, H1, en), [1.05, 0.3, 0.4], sal * sal); B.manoG({ k: 0.4, S: [h[0] + 0.72, h[1] - 0.42, h[2] + 0.32], H: h, dedos: [-1, 0.12, -0.2], palma: [0, -0.1, -1], puno: [0.72, 0.78, 0.7, 0.62] }); }
    // el letrero y la cifra
    if (on && s < TZ2 - 0.02) { const u0 = sale(tramo(s, TB, TB + 0.1)), ab = tramo(s, TZ + 0.02, TZ2 - 0.02), k = (1 + 0.13 * Math.sin(tramo(s, TB + 0.08, TB + 0.3) * PI)) * (1 - ab * ab), bo = BO.punto('boca'); X.cifra('nueve', '$9,000,000', { px: 540, py: lerp(604, 1150, ab * ab), d: 0.62, alto: 190 * k, max: 960 * Math.min(k, 1.05), rx: -0.14, ry: 0.05 * Math.sin(s * 7), desde: [bo[0], bo[1], bo[2] + 0.05, 0.01], u: u0 }); }
    if (s > TZ2 - 0.12) X.cae('shh', 'SHHH.', s, TZ2 + 0.02, { px: 540, py: 604, d: 0.62, alto: 205, max: 780, rx: -0.12, rz: 0.05, mat: X.TURQ3 });
    if (s > TZ2 + 0.36) for (let i = 0; i < 3; i++) { const q = ((s - TZ2 - 0.36) * 1.7 + i * 0.36) % 1; if ((s - TZ2 - 0.36) * 1.7 + i * 0.36 < 0.36 * i) continue; B.nota(i, { x: 0.05 + 0.07 * i + 0.03 * Math.sin(q * 9), y: 0.66 + 0.24 * q, z: -0.3, rz: 0.25 * Math.sin(q * 7), esc: 0.36 * Math.min(1, q * 5) * (1 - tramo(q, 0.7, 1)) }); }
  } else if (s < T2) {
    X.sombra(3, 0, 0.9, 0); const a = s - T1, TQ = 0.14, TL = R[2].ini - T1 - 0.06, TH = TL + 0.72, ve = rebote(tramo(a, TL, TL + 0.16)), hi = imp(a, TH, 8), tq = B.traqueteo(t);
    camara(W, via(a, [[0, [0.3, 1.2, 3.6], [0, 1.06, -0.4]], [TL, [0.08, 1.12, 3.1], [0, 1.02, -0.4], 'r'], [T2 - T1, [-0.08, 1.08, 2.75], [0, 0.99, -0.4], 'r']]), sacude(a, [[TL + 0.04, 0.02]]).map((v, i) => v + tq[i])); B.vagon(t);
    const cot = (k, f) => ({ lado: k * (0.24 + 0.02 * Math.sin(s * 5 + f)), mx: k * 0.8, my: -0.55, cab: [0.16, -k * 0.35, 0] });
    B.dama('14', J(GE.medio, SIENTA(-0.06), { x: 0, y: -0.06, z: -0.56, mi: [0.25, 0.66, 0.34], md: [-0.25, 0.66, 0.34], di: [-0.7, -0.1, 0.4], dd: [0.7, -0.1, 0.4], pi: [-1, 0, 0], pd: [1, 0, 0], fi: 0.4, fd: 0.4, ci: [1, -0.4, 0], cd: [-1, -0.4, 0], mx: 0.5 * Math.sin(s * 3), my: 0.35, abre: F.parpadea(t, 0.3), bc: 0.17, cejaA: 0.6 + 0.5 * hi }));
    G.currante('enfermera', J(GE.mira, SIENTA(-0.2), { x: -0.6, y: -0.2, z: -0.52 }, cot(-1, 0), { mx: 0.85, cab: [0.18, 0.38, 0] })); G.currante('obrero', J(GE.pasmo, SIENTA(-0.2), { x: 0.63, y: -0.2, z: -0.52, bw: 0.15, bd: 0.2 }, cot(1, 1), { mx: -0.85, cab: [0.18, -0.38, 0] })); B.tipo('joven', J(GE.pasmo, { x: -0.98, z: -0.05, ry: 0.75, incl: 0.32, mx: 0.5, my: -0.6, cab: [0.1, 0.1, 0], bw: 0.12, bd: 0.16, md: [-0.24, 1.85, 0.1], dd: [0, 1, 0], fd: 0.9 })); B.tipo('j14', J(GE.mira, { x: 1.02, z: -0.08, ry: -0.75, incl: 0.32, mx: -0.5, my: -0.6, mi: [0.24, 1.85, 0.1], di: [0, 1, 0], fi: 0.9 }));
    const lf = ve > 0.02; B.bolso(B.gui(a, J(B.POSEB, { x: 0, y: 0.5, z: -0.1, esc: 0.46, inf: 0.3, brazos: 1, md: [-0.62, 0.18, 0.34], mi: [0.62, 0.18, 0.34], di: [-0.4, 0.2, 0.4], dd: [0.4, 0.2, 0.4], bo: 0.008, bc: 0.0, mx: 0, pup: 0.7, abre: 1.15, cejaA: 0.9, cejaT: -0.5, rubor: 0.7 }), [[0.1, 0.1, { mx: -0.9 }], [0.4, 0.1, { mx: 0.9 }], [TL - 0.04, 0.1, { mi: [0.52, 0.5, 0.42], di: [0, 1, 0.2], pi: [-0.3, 0, -1], fi: 0.9, mx: 0, my: 0.1, bc: 0.07, bo: 0, cejaT: 0, cejaA: 0.6, abre: 0.95 }, 'g'], [TH, 0.05, { inf: 0.62, luz: 0.9, ab: 0.2, rev: 1, abre: 1.3, pup: 0.45, aplasta: 1.08, bc: -0.01 }, 'g'], [TH + 0.16, 0.12, { md: [-0.04, 0.3, 0.56], dd: [0.6, 0.3, 0], pd: [0, 0, -1], fd: 0, ab: 0, luz: 0.15, inf: 0.4, aplasta: 1, mx: 0.6 }]])); if (lf) { const h = B.BOL.punto('mi'); B.lunch({ x: h[0], y: h[1] - 0.05, z: h[2] + 0.02, rz: -0.08 + 0.5 * (1 - ve) + 0.03 * Math.sin(s * 9), esc: 0.72 * Math.max(0.05, ve) }); }
    if (a > TH) { const q = a - TH; if (q < 0.7) X.moneda(0.02 + 0.5 * q, 0.62 + 2.3 * q - 4.6 * q * q, 0.2 + 0.9 * q, q * 14, 0.4, q * 9, 0.34); F.chispas(a, TH, [0, 0.62, 0.15], 0.35, 10); }
  } else {
    // foto de familia, con los jerséis de Navidad
    const a = s - T2, TF = 0.12, TG = R[3].ini - T2 - 0.02, gi = tramo(a, TG, TG + 0.14), ve = rebote(tramo(a, TG + 0.16, TG + 0.3)); X.sombra(3, 0, 1, 0); F.luzSalon({ hemi: 0.72, sol: 1.2, fondo: 0x2a1410 }); F.salon(t, {}); camara(W, via(a, [[0, [0.14, 1.24, 4.05], [0, 1.0, 0]], [D - T2, [-0.06, 1.14, 3.5], [0, 0.95, 0], 'r']]), sacude(a, [[TF, 0.02]]));
    const pose = (x, z, o) => J({ bw: 0.34, bd: 0.2, bt: 0.4, bl: 0.4, bc: 0.17, risa: 1, cejaA: 0.7 }, { x, z }, o), mir = (k, m) => (gi > 0 ? { mx: lerp(0, m, gi), my: lerp(0, -0.95, gi), cab: [0.22 * gi, 0.2 * m * gi, 0], bw: lerp(0.34, 0.1, gi), bd: lerp(0.2, 0.1, gi), bu: 0.05 * gi, bt: 0, bc: lerp(0.17, 0, gi), risa: 0, cejaA: lerp(0.7, 1.4, gi), abre: 1.2 } : {});
    F.persona('padre', pose(-0.58, -0.5, J({ ry: 0.15 }, mir(0, 0.6)))); F.persona('madre', pose(0.56, -0.42, J({ ry: -0.15 }, mir(0, -0.6)))); F.persona('nino', pose(-0.62, 0.2, J({ ry: 0.25 }, mir(0, 0.8))));
    B.dama('14', J(GE.picara, { x: 0, z: -0.05, abre: a > TG + 0.2 ? 0 : 0.95, risa: 1, bw: 0.3, mi: [0.14, 0.62, 0.3], md: [-0.14, 0.62, 0.3], di: [-0.8, 0, 0.3], dd: [0.8, 0, 0.3], fi: 0.3, fd: 0.3, cab: [0, 0, 0.06 * Math.sin(s * 3)] }));
    const te = 0.5 + 0.5 * Math.sin(s * 40); B.bolso(B.gui(a, J(B.POSEB, { x: 0, y: 0.02, z: 0.55, esc: 0.5, inf: 0.6 + 0.05 * te, ab: 0.07 + 0.04 * te, rev: 1, luz: 0.9, brazos: 1, bo: 0.007 * te, bc: 0.02, abre: 1.2, pup: 0.55, cejaA: 1, cejaT: -0.6, rubor: 0.9, md: [-0.26, 0.14, 0.62], dd: [0.8, 0.35, 0], pd: [0, 0, -1], mi: [0.26, 0.14, 0.62], di: [-0.8, 0.35, 0], pi: [0, 0, -1], fi: 0, fd: 0 }), [[TG + 0.1, 0.1, { mi: [0.5, 0.52, 0.42], di: [0, 1, 0.2], pi: [-0.3, 0, -1], fi: 0.9, md: [-0.66, 0.16, 0.3], dd: [0, -1, 0.3], ab: 0, luz: 0, inf: 0.3, bc: 0.07, bo: 0, cejaT: 0, abre: 0.95 }, 'g']])); if (ve > 0.02) { const h = B.BOL.punto('mi'); B.lunch({ x: h[0], y: h[1] - 0.05, z: h[2] + 0.02, rz: -0.08 + 0.5 * (1 - ve), esc: 0.78 * Math.max(0.05, ve) }); } else X.halo({ x: 0, y: 0.16, z: 0.85, esc: 0.8, op: 0.5 * te, color: 0xffd25a });
  }
};

// 1 · «Here's how.»: el tiempo rebobina de 2014 a 1947 · «Back then»: el jefe grita al teléfono BUY 1,000! y ella susurra «…and 10 for me.»: el bolso se traga una moneda: glup ·
// «So when he bought a stock, she bought the same one»: 1958, 1967, 1978, 1989, 2001, 2014; cambian el peinado, el teléfono, la máquina y los jefes, y el bolso engorda.
const E1 = function (t, s, e, W, X, F, B, G) {
  const K = W.K, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, T1 = M[0] - 0.1, TJ = 1.5, TS = R[0].ini + 0.1, T2 = M[1] - 0.1, PA = (D - T2) / 6, GE = B.GE; X.sombra(3, 0, 1, 0);
  const reb = s < T1, mont = s >= T2, jj = reb ? 6 - Math.min(6, Math.floor(tramo(s, 0.12, T1 - 0.08) * 6.99)) : mont ? Math.min(6, 1 + Math.floor((s - T2) / PA)) : 0, ts = reb ? 0 : mont ? T2 + (jj - 1) * PA : T1, a = s - ts, k = jj;
  // cada cambio de década: salto de todo el decorado, destello y empujón de cámara
  const sal = mont ? imp(a, 0, 7) * Math.cos(a * 26) : 0, gor = [0.02, 0.14, 0.27, 0.41, 0.56, 0.72, 0.9][k], tam = [0.5, 0.53, 0.56, 0.59, 0.63, 0.67, 0.72][k];
  const C = reb ? via(s, [[0, [0.18, 1.62, 3.6], [0.22, 1.66, 0]], [T1, [0.1, 1.56, 4.2], [0.04, 1.56, 0], 'r']]) : !mont ? via(s, [[T1, [0.1, 1.54, 4.35], [0.0, 1.55, 0]], [TS - 0.1, [-0.14, 1.5, 4.05], [-0.02, 1.55, 0], 'r'], [TS + 0.12, [0.34, 1.4, 3.15], [0.3, 1.36, 0], 'g'], [T2, [0.4, 1.38, 2.98], [0.33, 1.33, 0], 'r']]) : via(a, [[0, [0.0, 1.55, 4.15], [0.02, 1.54, 0]], [0.16, [0.04, 1.5, 4.3], [0.04, 1.54, 0], 'g'], [PA, [0.12 * (k % 2 ? 1 : -1), 1.48, 4.12], [0.05, 1.53, 0], 'r']]);
  camara(W, C, sacude(s, mont ? Array.from({ length: 6 }, (_, i) => [T2 + i * PA, 0.03]) : reb ? [] : [[TJ, 0.04]]));
  B.oficina(k); const an = reb ? Math.round(lerp(2014, 1947, suave(tramo(s, 0.1, T1 - 0.1)))) : B.ANOS[k]; B.calendario(an, { x: 0.47, y: 2.14 + 0.04 * sal + (reb || mont ? 0 : 1.7 * suave(tramo(s, TS - 0.1, TS + 0.12))), z: -1.46, rz: reb ? 0.05 * Math.sin(s * 40) : 0.09 * sal, esc: 1 + 0.12 * Math.max(0, sal) });
  // ella
  const hab = !reb && (mont ? a > 0.24 : s > TS), jef = !reb && (mont ? a < 0.36 : s > TJ && s < TS - 0.1), q = B.gui(s, J(F.POSE, GE.medio, { x: 0.13 - (k > 3 ? 0.045 * (k - 3) : 0), z: -0.5 + (k > 3 ? 0.03 * (k - 3) : 0), y: 0.03 * sal + (k > 3 ? 0.016 * (k - 3) : 0), aplasta: 1 + 0.09 * sal, mi: [0.21, 1.17, 0.17], ci: [1, -0.3, 0], di: [-0.25, 1, 0], pi: [-1, 0, 0.2], fi: 0.75, md: [-0.32, 0.84, 0.44], cd: [-1, -0.2, 0], dd: [0.5, 0, 0.8], pd: [0, -1, 0], fd: 0.3, mx: -0.7, my: -0.1, cab: [0.06, 0, 0], abre: F.parpadea(t, 0.2) }), []);
  if (hab) Object.assign(q, GE.picara, { md: [-0.06, 1.12, 0.3], dd: [0.55, 0.75, 0.1], pd: [0.5, 0, -1], fd: 0.05, cab: [0.05, 0.12, 0.08], mx: 0.35, my: 0.05, abre: 0.85, guina: mont && a > 0.42 ? 1 : 0, bw: 0.13, bc: 0.09, bu: 0.02, bd: 0.03 }); if (reb) Object.assign(q, { abre: 1.2, ojoG: 1.15, pup: 0.6, biz: 0, cab: [0, 0.4 * Math.sin(s * 30), 0], bw: 0.12, bd: 0.1, bu: 0.05 });
  const E = B.dama(B.ERAS[k], q), h = E.punto('mi'); B.tel(1, k, { x: h[0] - 0.015, y: h[1] + 0.01, z: h[2] + 0.01, rz: 0.2, rx: 0.15, esc: 0.95 });
  // el jefe
  const gr = jef ? 1 : 0, jt = 0.02 * Math.sin(s * 40) * gr, jp = J(gr ? GE.grita : GE.medio, { x: -0.82, z: -1.0, y: 0.12 + 0.05 * sal, ry: 0.3, aplasta: 1 + 0.08 * sal + jt, md: [-0.25, 1.44, 0.2], cd: [-1, -0.3, 0], dd: [0.15, 1, 0], pd: [1, 0, 0], fd: 0.8, mi: gr ? [0.4, 1.3 + 0.08 * Math.sin(s * 22), 0.35] : [0.34, 0.72, 0.1], di: gr ? [0.3, 0.8, 0.5] : [0, -1, 0.2], pi: [0, 0, 1], fi: gr ? 0.9 : 0.3, mx: gr ? 0.2 : -0.2, cab: [gr ? -0.05 : 0.05, 0, 0.04 * Math.sin(s * 24) * gr] }); const JF = B.tipo(JEFES[k], jp), jh = JF.punto('md'); if (k !== 5 && k !== 6) B.tel(0, k, { x: jh[0], y: jh[1], z: jh[2], ry: PI, rz: -0.1 });
  // el bolso: abre la cremallera, moneda, glup, y un poco más gordo cada vez
  const TG = mont ? 0.34 : TS + 0.62 - ts, g = a - TG, tr = !reb, boca_ = tr ? tramo(a, TG - 0.16, TG - 0.06) * (1 - tramo(a, TG + 0.1, TG + 0.17)) : 0, bul = tr && g > 0.12 ? Math.sin(tramo(g, 0.12, 0.36) * PI) : 0, ant = [0.0, 0.02, 0.14, 0.27, 0.41, 0.56, 0.72][k], infl = reb ? gor : lerp(ant, gor, rebote(tramo(g, 0.14, 0.34))), ult = k === 6 && !reb ? tramo(a, 0.36, PA) : 0;
  B.bolso(J(B.POSEB, { x: 0.5, y: 0.77 + 0.03 * sal, z: 0.3, esc: tam, inf: infl + 0.1 * bul + 0.03 * ult * Math.sin(s * 60), aplasta: 1 - 0.08 * sal - 0.1 * bul, ab: 0.75 * boca_ + 0.12 * ult, rev: 1, tir: 1, luz: 0.25 * boca_ * k / 6 + 0.9 * ult + 0.12 * k / 6, my: boca_ > 0.3 ? 0.9 : hab ? 0.4 : 0, mx: jef ? -0.8 : -0.35, abre: reb ? 1.2 : boca_ > 0.3 ? 1.25 : bul > 0.1 ? 1.1 : 1, feliz: tr && g > 0.36 && g < 0.62 && !ult ? 1 : 0, biz: reb ? 0.9 : 0, pup: ult ? 0.55 : 0.9, ojoG: 1 + 0.18 * ult, cejaA: 0.4 + 0.8 * boca_ + 0.6 * ult, cejaT: -0.5 * ult, bo: 0.008 * ult * Math.sin(s * 50), bc: 0.05, rubor: 0.35 + 0.08 * k, lado: reb ? 0.06 * Math.sin(s * 34) : 0, cuelga: 0.5 * sal + 0.3 * bul }));
  if (tr && g > -0.32 && g < 0.06) { const u = tramo(g, -0.32, 0.04), bo = B.BOL.punto('boca'), p = vuelo([h[0] - 0.02, h[1] + 0.05, h[2] + 0.05], [bo[0], bo[1] + 0.02, bo[2] - 0.02], u, 0.22); X.moneda(p[0], p[1], p[2], u * 14, 0.6, u * 5, 0.46 * (1 - 0.35 * u)); } if (tr) F.chispas(a, TG + 0.05, [0.5, 1.05, 0.6], 0.32, 8); if (mont) F.chispas(a, 0.0, [0.47, 2.15, -1.2], 1.3, 16);
};

// 2 · «She never acted rich»: el bolso tira hacia la limusina de los MILLIONAIRES; ella, hacia el SUBWAY · «In a snowstorm»: ventisca; un compañero pregunta WHAT'S IN THE BAG? · LUNCH. · «At ninety-six»: 96.
const E2 = function (t, s, e, W, X, F, B, G) {
  const K = W.K, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, T1 = M[0] - 0.04, TP = R[1].ini + 0.1, TL = M[1] + 0.34, T2 = M[2] - 0.06, TN = R[3].ini - 0.02, GE = B.GE; X.sombra(3.2, 0, 1, 0);
  const anda = (f, am) => { const c = Math.sin(f), d = Math.cos(f), A = am == null ? 0.16 : am; return { ti: [0.09, 0.09 * Math.max(0, d), A * c, 0.5 * Math.max(0, -c)], td: [-0.09, 0.09 * Math.max(0, -d), -A * c, 0.5 * Math.max(0, c)], y: 0.018 * Math.abs(d) }; };
  if (s < T1) {
    camara(W, via(s, [[0, [0.35, 1.5, 5.3], [0.16, 1.0, 0]], [T1, [-0.06, 1.42, 4.65], [0.04, 0.95, 0], 'r']])); B.calle(t, { viento: 0.7, n: 150, boca: { x: -1.25, z: -1.1, ry: 0.5 } }); B.limusina({ x: 1.35, z: -1.75, ry: -0.12, esc: 1.05 }); B.flechas({ x: 0.27, y: 0.05, z: -0.62, rz: -0.02, esc: 1.0 });
    // tira y afloja: ella hacia la izquierda, él con los brazos hacia la limusina
    const pa = anda(s * 13, 0.17), x = lerp(0.12, -0.42, suave(tramo(s, 0.35, T1))), ti = Math.sin(s * 26) * (1 - tramo(s, 0.5, 0.8)), E = B.dama('14', J(GE.medio, { x: x - 0.12, z: 0.5, ry: -1.05, incl: 0.16 + 0.05 * ti, md: [-0.02, 0.62, -0.5], cd: [-0.4, 0, -1], dd: [0, -0.3, -1], pd: [1, 0, 0], fd: 1, mi: [0.26, 0.7, 0.24], di: [0, 0.3, 1], fi: 0.6, cab: [-0.04, 0.35, 0], mx: 0.2, bw: 0.2, cejaA: 0.7, cejaT: 0.15, abre: F.parpadea(t, 0.7) }, pa), { abrigo: true }), h = E.punto('md'), bx = x + 0.62 + 0.05 * ti; B.bolso(J(B.POSEB, { x: bx, y: 0.05 + 0.02 * Math.abs(Math.sin(s * 13)), z: 0.62, esc: 0.46, ry: 0.55, lado: -0.2 + 0.05 * ti, inf: 0.4, brazos: 1, mi: [1.0, 0.62 + 0.05 * Math.sin(s * 17), 0.3], di: [1, 0.35, 0.1], pi: [0, 0, 1], fi: 0.1 + 0.4 * Math.max(0, Math.sin(s * 17)), md: [0.62, 0.78 + 0.05 * Math.sin(s * 17 + 1), 0.42], cd: [0, 1, 0.3], dd: [1, 0.35, 0.1], pd: [0, 0, 1], fd: 0.1 + 0.4 * Math.max(0, Math.sin(s * 17 + 1)), mx: 0.95, my: 0.35, cejaA: 1.1, cejaT: -0.8, bc: -0.05, bo: 0.004 * ti, abre: 1.1 })); const as = B.BOL.punto([-0.05, 1.12, 0]); B.correa(h, as, 0.05);
  } else if (s < T2) {
    const a = s - T1, vi = 1 + 0.4 * Math.sin(s * 5), pa = anda(s * 9, 0.14), z = lerp(-0.75, 0.3, suave(tramo(s, T1, TP + 0.5))), x = lerp(-0.62, -0.22, suave(tramo(s, T1, TP + 0.5))), qu = s > TP, ve = rebote(tramo(s, TL, TL + 0.18));
    camara(W, via(s, [[T1, [0.1, 1.32, 4.9], [0, 1.12, 0]], [TP, [0.14, 1.26, 4.35], [0.04, 1.06, 0], 'r'], [T2, [-0.02, 1.2, 4.05], [0.02, 1.02, 0], 'r']]), [0.012 * Math.sin(s * 31), 0.009 * Math.sin(s * 23)]); B.calle(t, { viento: 5.4, n: 250, boca: { x: -0.62, z: -1.35, ry: 0.32 } });
    const E = B.dama('14', J(GE.medio, { x, z, ry: 0.5, incl: 0.34 + 0.04 * vi, lado: -0.05, md: [-0.34, 0.6, -0.34], cd: [-1, 0, -0.4], dd: [-0.3, -0.3, -1], pd: [1, 0, 0], fd: 1, mi: [0.2, 1.24, 0.2], di: [-0.3, 1, 0], pi: [0, 0, -1], fi: 0.2, cab: [-0.22, -0.1, 0], abre: 0.8, bw: 0.18, bc: 0.12, cejaT: 0.35 }, pa), { abrigo: true }), h = E.punto('md'), bz = z + 0.42, bx = x + 0.38 + 0.03 * Math.sin(s * 7), cu = qu ? tramo(s, TP + 0.1, TP + 0.3) : 0;
    B.bolso(B.gui(s, J(B.POSEB, { x: bx, y: 0.05 + 0.03 * Math.abs(Math.sin(s * 9)), z: bz, esc: 0.5, ry: 0.12, rx: -0.12, inf: 0.45, brazos: 1, md: [-0.72, 0.16, 0.34], mi: [0.72, 0.16, 0.34], dd: [0, -0.4, 1], di: [0, -0.4, 1], bo: 0.012 * Math.sin(s * 44), bc: -0.01, cejaT: -0.6, cejaA: 0.8, abre: 0.7, mx: 0.2, luz: 0.25, ab: 0.05, rev: 1 }), [[TP + 0.08, 0.12, { mx: 0.9, my: 0.5, abre: 1.2, cejaA: 1.2 }, 'g'], [TL - 0.02, 0.1, { mi: [0.5, 0.56, 0.42], di: [0, 1, 0.2], pi: [-0.3, 0, -1], fi: 0.9, ab: 0, luz: 0, bo: 0, bc: 0.07, abre: 0.9, mx: 0, my: 0, cejaT: 0, cejaA: 0.6 }, 'g']])); B.correa(h, B.BOL.punto([-0.1, 1.1, 0]), 0.1);
    if (ve > 0.02) { const m = B.BOL.punto('mi'); B.lunch({ x: m[0], y: m[1] - 0.05, z: m[2] + 0.02, rz: -0.1 + 0.4 * (1 - ve) + 0.05 * Math.sin(s * 21), esc: 0.74 * Math.max(0.05, ve) }); }
    // el compañero, con el viento en contra
    const co = suave(tramo(s, T1 + 0.2, TP)); B.tipo('cole', J(qu ? GE.grita : GE.pasmo, { x: lerp(1.5, 0.78, co), z: -0.35, ry: -0.5, incl: -0.16 - 0.04 * vi, bw: qu ? 0.2 : 0.14, bu: 0.06, bd: qu ? 0.2 : 0.12, enf: 0, cejaT: -0.3, cejaA: 1.0, md: qu ? [-0.44, 1.0, 0.36] : [-0.3, 1.5, 0.2], dd: qu ? [-0.7, -0.2, 0.6] : [0.2, 1, 0], pd: [0, 0, 1], fd: qu ? [0.8, 0, 1, 1] : 0.2, mi: [0.3, 1.56, 0.16], di: [-0.2, 1, 0], fi: 0.3, mx: -0.7, my: -0.45, cab: [0.08, -0.15, 0] }, { ti: anda(s * 8, 0.1).ti, td: anda(s * 8, 0.1).td }));
    for (let i = 0; i < 7; i++) { const q = (s * 2.2 + i * 0.143) % 1; F.humo(s, s - q * 0.4, [bx - 0.3 - 0.4 * q, 0.06, bz - 0.1], 0.18, 2); }
  } else {
    const a = s - T2, n = tramo(s, TN - 0.02, TN + 0.3), gu = s > TN + 0.34; camara(W, via(s, [[T2, [0.16, 1.24, 2.85], [0.03, 1.36, 0]], [D, [-0.08, 1.2, 2.4], [0, 1.33, 0], 'r']]), sacude(s, [[TN, 0.05]])); B.calle(t, { viento: 4.6, n: 230, boca: { x: -0.85, z: -2.0, ry: 0.3 } });
    B.dama('14', J(GE.picara, { x: 0, z: 0.05, y: 0.02, mi: [0.26, 0.94, 0.26], md: [-0.26, 0.94, 0.26], di: [-0.4, 0.8, 0.3], dd: [0.4, 0.8, 0.3], pi: [-1, 0, 0], pd: [1, 0, 0], fi: 0.8, fd: 0.8, cab: [-0.02, 0, 0.07 * Math.sin(s * 4)], abre: 0.95, guina: gu && s < TN + 0.62 ? 1 : 0, bw: 0.3, bd: 0.05, bt: 0.7, cejaA: 0.8 }), { abrigo: true }); B.bolso(J(B.POSEB, { x: 0.36, y: 0.52, z: 0.42, esc: 0.42, ry: -0.2, lado: -0.08, inf: 0.45, bo: 0.014 * Math.sin(s * 46), bc: 0, abre: 0.9, my: 0.6, mx: -0.6, cejaT: -0.5, cejaA: 0.9, rubor: 0.9 }));
    if (s > TN - 0.13) X.cae('noventa', '96', s, TN + 0.02, { px: 540, py: 610, d: 1.35, alto: 250, max: 620, rx: -0.12, rz: 0.03, late: 0.02 * Math.sin(s * 8) }); F.chispas(s, TN, [0, 1.75, 0.6], 0.8, 18);
  }
};

// 3 · el banco del parque: a su lado, la boina y las gafas de ella. El bolso se abre él mismo la cremallera, despacio, y no sale oro: salen birretes · «For kids she'd never meet»: tres graduados los cazan al vuelo.
const E3 = function (t, s, e, W, X, F, B, G) {
  const K = W.K, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, TZ = 0.42, TB = R[0].ini - 0.1, TK = M[1] - 0.12, GE = B.GE; X.sombra(3.4, 0, 1.2, 0);
  const ab = suave(tramo(s, TZ, TB + 0.1)), lz = tramo(s, TZ, TB), al = suave(tramo(s, TB + 0.15, D - 0.2));
  camara(W, via(s, [[0, [0.12, 1.0, 2.5], [0.1, 0.94, 0]], [TB, [0.08, 0.98, 2.25], [0.08, 0.92, 0], 'r'], [TB + 0.5, [0, 1.16, 3.6], [0, 1.2, 0]], [D, [0, 1.3, 4.9], [0, 1.5, 0], 'r']]), sacude(s, [[TB, 0.02]])); B.parque({ luz: { cal: [1.0 + 0.45 * lz, -0.05, 1.2, 1.5, 0xffc86a] } });
  const BO = B.bolso(B.gui(s, J(B.POSEB, { x: -0.06, y: 0.485, z: 0.0, esc: 0.56, inf: 0.5, brazos: 1, ab: 0.98 * ab + 0.02 * Math.sin(s * 30) * ab, tir: lerp(1, -0.96, ab), luz: 0.25 + 0.75 * lz, mx: 0.75, my: -0.35, abre: 0.85, cejaT: -0.75, cejaA: 0.6, bc: 0.0, rubor: 0.5, mi: [0.66, 0.1, 0.3], md: [-0.66, 0.1, 0.3] }), [[0.24, 0.16, { mx: 0, my: 0.1, mi: [0.44, 0.24, 0.5], di: [-0.6, 0.2, -0.3], pi: [0, 0, -1], fi: 0.7 }], [TZ, TB + 0.1 - TZ, { mi: [-0.36, 0.24, 0.52] }], [TB + 0.12, 0.2, { mi: [0.62, 0.52, 0.3], di: [0.4, 1, 0.1], pi: [0, 0, 1], fi: 0, md: [-0.62, 0.52, 0.3], dd: [-0.4, 1, 0.1], pd: [0, 0, 1], fd: 0, my: 0.95, abre: 1.2, ojoG: 1.12, pup: 1.2, cejaT: -0.55, cejaA: 1.1, inf: 0.2, aplasta: 1.05 }, 'g']]));
  B.recuerdo({ x: 0.5, y: 0.485, z: 0.02, ry: -0.25, esc: 1.05 });
  // brillo de lágrima contenta
  if (s > TB + 0.5) [-1, 1].forEach(k => { const q = ((s - TB) * 0.8 + (k > 0 ? 0.35 : 0)) % 1, p = BO.punto([k * 0.24, 0.42 - 0.22 * q, 0.27]); K.gota(K.AGU, p[0], p[1], p[2], { esc: 0.62 * Math.min(1, q * 5) * (1 - tramo(q, 0.8, 1)) }); });
  const bo = BO.punto('boca'); X.halo({ x: bo[0], y: bo[1], z: bo[2] + 0.1, esc: 0.7 + 0.5 * lz, op: 0.55 * lz, color: 0xffd25a }); X.halo({ x: bo[0], y: bo[1] + 0.7, z: bo[2] - 0.1, esc: 3.0, op: 0.16 * tramo(s, TB, TB + 0.4), color: 0xffc04a });
  B.birretes(s, TB, { P: [bo[0], bo[1] + 0.05, bo[2] + 0.05], n: 70, raf: 1.35 }); for (let i = 0; i < 30; i++) { const a = s - TB - 0.03 * i; if (a > 0 && a < 1.4) { const q = (k) => 2 * K.rd(i, k) - 1; K.gota(K.ORO, bo[0] + 0.9 * q(1) * a, bo[1] + (1.4 + K.rd(i, 2)) * a - 0.6 * a * a, bo[2] + 0.1 + 0.4 * q(3) * a, { esc: 0.45 * (1 - a / 1.4) }); } }
  // los graduados saltan a por ellos
  [['gra1', -0.98, -0.75, 0], ['gra2', 0.98, -0.85, 0.12], ['gra3', 0.34, -1.75, 0.2]].forEach(([n, x, z, d]) => { const u = rebote(tramo(s, TK + d, TK + d + 0.3)); if (u <= 0) return; const sl = Math.abs(Math.sin((s - TK - d) * 6.2)) * tramo(s, TK + d + 0.2, TK + d + 0.4); B.tipo(n, J(GE.risa, GE.arriba(s * 12 + d * 20), { x, z, y: -1.7 * (1 - u) + 0.3 * sl, my: 0.8, cab: [-0.22, 0, 0.05 * Math.sin(s * 9 + d * 9)], ti: [0.12, 0.05 * sl, -0.1 * sl, 0.5 * sl], td: [-0.12, 0.05 * sl, -0.1 * sl, 0.5 * sl] })); });
};

// 4 · «You don't need her boss»: un bastón de teatro se lleva al jefe · «You need her patience»: el bolso medita entre telarañas y el reloj vuela · «A little, every time, for decades»: dominó de monedas que crecen, sobre
// una línea con baches: de la que cabe en un dedo a la que no cabe en la pantalla.
const E4 = function (t, s, e, W, X, F, B, G) {
  const K = W.K, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, TH = R[0].ini + 0.06, T1 = M[0] - 0.05, T2 = M[1] - 0.12, GE = B.GE;
  if (s < T1) {
    X.sombra(3, 0, 1, 0); X.luz({ hemi: 0.75, sol: 1.35, solC: 0xfff0da, contra: 0.6, fondo: 0x7a1230, suelo: 0xa31c40, cal: [0.9, -0.6, 2.0, 2.2, 0xffd9a0] }); B.rayos(0xd8264a, 0xa8163a, { x: 0, y: 1.5, z: -2.4, rz: s * 0.12 }); const fu = tramo(s, TH + 0.1, TH + 0.36), x = lerp(-0.1, 3.4, fu * fu), en = suave(tramo(s, TH - 0.24, TH)), gr = s < TH;
    camara(W, via(s, [[0, [0.2, 1.3, 4.6], [0, 1.2, 0]], [T1, [-0.06, 1.24, 4.05], [0, 1.15, 0], 'r']]), sacude(s, [[TH, 0.04]]));
    B.tipo('j47', J(gr ? GE.grita : GE.pasmo, { x, z: -0.2, lado: gr ? 0.03 * Math.sin(s * 30) : -0.35 * tramo(s, TH, TH + 0.12), y: 0.1 * Math.sin(fu * PI), md: [-0.27, 1.44, 0.2], cd: [-1, -0.3, 0], dd: [0.15, 1, 0], pd: [1, 0, 0], fd: 0.8, mi: gr ? [0.42, 1.4 + 0.1 * Math.sin(s * 22), 0.35] : [0.5, 1.2, 0.2], di: [0.3, 0.9, 0.3], pi: [0, 0, 1], fi: gr ? 0.9 : 0, ti: [0.15, 0.1 * Math.sin(fu * PI), 0.2 * fu, 0], td: [-0.15, 0.16 * Math.sin(fu * PI), 0.35 * fu, 0], aplasta: 1 + (gr ? 0.025 * Math.sin(s * 40) : 0) })); { const q = B.alguien('j47').punto('md'); B.tel(0, 0, { x: q[0], y: q[1], z: q[2], ry: PI, rz: -0.1 }); }
    B.baston({ x: lerp(3.6, 0.0, en) + (x + 0.1) - 0.02, y: 1.0, z: 0.16, ry: PI, esc: 0.82 });
    B.bolso(B.gui(s, J(B.POSEB, { x: 0.42, y: 0, z: 0.85, esc: 0.56, ry: -0.2, mx: -0.7, my: 0.6, abre: 0.7, cejaA: 0.2, cejaT: 0.3, bc: -0.02, inf: 0.35 }), [[TH, 0.08, { mx: 0.9, my: 0.3, abre: 1.25, cejaA: 1.2, cejaT: 0, bc: 0.08, lado: -0.08 }, 'g']]));
  } else if (s < T2) {
    const a = s - T1; X.sombra(3, 0, 1, 0); X.luz({ hemi: 0.7, sol: 1.25, solC: 0xf0e6ff, contra: 0.9, fondo: 0x2a1a5e, suelo: 0x3b2780, cal: [0.9, 0.4, 1.2, 1.8, 0xffd08a] }); B.rayos(0x4a30a4, 0x38238a, { x: 0, y: 1.35, z: -2.4, rz: -s * 0.05 }); camara(W, via(a, [[0, [0, 1.14, 3.9], [0, 1.02, 0]], [T2 - T1, [0, 1.1, 3.4], [0, 1.0, 0], 'r']]));
    B.reloj({ x: 0, y: 1.24, z: -1.2, esc: 0.84, h: 2 + a * 5.5 + 3 * a * a }); B.cojin({ x: 0, y: 0, z: 0.1, esc: 0.95 }); const fl = 0.05 * Math.sin(a * 5);
    B.bolso(J(B.POSEB, { x: 0, y: 0.38 + fl, z: 0.12, esc: 0.86, inf: 0.12, feliz: 1, cejaA: 0.7, bc: 0.06, brazos: 1, mi: [0.62, 0.2, 0.42], md: [-0.62, 0.2, 0.42], ci: [1, 0.1, 0.3], cd: [-1, 0.1, 0.3], di: [0.4, 0.75, 0.3], dd: [-0.4, 0.75, 0.3], pi: [0, 0.8, 0.5], pd: [0, 0.8, 0.5], fi: [0.9, 0.9, 0, 0], fd: [0.9, 0.9, 0, 0], cuelga: 0.1 * Math.sin(a * 5) })); const te = tramo(a, 0.1, 0.8); if (te > 0.02) { B.tela(0, { x: -0.5, y: 1.0 + fl, z: 0.3, esc: 0.5 * te }); B.tela(1, { x: 0.52, y: 1.02 + fl, z: 0.28, ry: PI, esc: 0.42 * te }); } [0, 1, 2].forEach(i => { const q = (a * 0.7 + i / 3) % 1; X.halo({ x: 0, y: 0.75 + fl, z: -0.3, esc: 1.2 + 1.8 * q, op: 0.2 * (1 - q), color: 0xffd98a }); });
  } else {
    // u(s): cuántas monedas han caído. Una con «A little», dos con «every time» y las demás, de carrerilla, con «for decades». Todo va 0,6 m en alto: el suelo no corta la línea
    const Y0 = 0.6, TF = M[3] + 0.42, TC = TF + 0.34, u = 1.0 * suave(tramo(s, M[1] + 0.02, M[1] + 0.34)) + 1.6 * suave(tramo(s, M[2] + 0.02, M[2] + 0.5)) + (B.ND - 3.62) * Math.pow(tramo(s, M[3] - 0.08, TF), 1.2) + 1.02 * Math.pow(tramo(s, TF, TC), 2), tope = B.ND - 2, i0 = Math.max(0, Math.min(tope - 0.001, u + 0.35)), i1 = Math.floor(i0), f = i0 - i1, ex = (A) => A[i1] + (A[i1 + 1] - A[i1]) * f, r = Math.pow(1.43, i0) * 0.055, em0 = 1 - suave(tramo(s, M[1] + 0.3, M[2] + 0.1)), cx = lerp(ex(B.XD), -0.075, em0), cy = Y0 + lerp(ex(B.HD), 0.0, em0), fi = suave(tramo(u, B.ND - 2.6, B.ND - 1.1)), pa = 3.4 * suave(tramo(s, TF + 0.06, TC + 0.04));
    X.sombra(Math.max(1.2, r * 7), cx, cy + r, 0); X.luz({ hemi: 0.78, sol: 1.45, solC: 0xfff0d6, contra: 0.7, fondo: 0x123a63, suelo: 0x0f2f55, cal: [0.5, cx, cy + r * 3, r * 3, 0xffd9a0] }); W.niebla(18, 60); B.rayos(0x1b5a92, 0x154a7c, { x: cx + r * 0.6, y: cy + r * 2.0, z: -3 - r * 5, esc: 0.55 + r * 1.7, rz: s * 0.06 });
    const sh = sacude(s, [[M[1] + 0.3, 0.05], [TC, 0.34]]).map(v => v * r), dd = (9.0 + 2.2 * em0 + 1.6 * fi) * r + 0.12; camara(W, [[cx - 1.2 * r + pa, cy + (2.3 + 0.2 * fi) * r + 0.3 * pa, dd], [cx + (0.35 + 1.7 * fi) * r + pa, cy + (1.5 + 1.0 * fi) * r - 0.35 * pa, 0]], sh); B.domino(u, { y: Y0 });
    // él empuja la primera, con un dedo
    if (i0 < 6) { const em = suave(tramo(s, M[1] - 0.08, M[1] + 0.1)); B.bolso(B.gui(s, J(B.POSEB, { x: -0.185, y: Y0, z: 0.01, esc: 0.15, ry: 0.62, brazos: 1, mi: [0.3 + 0.16 * em, 0.42, 0.66 + 0.3 * em], di: [0.2, 0.0, 1], pi: [-1, 0, 0], fi: [0.8, 0, 1, 1], mx: 0.45, bc: 0.08, cejaA: 0.7, inf: 0.15 }), [[M[1] + 0.34, 0.14, { feliz: 1, mi: [0.7, 0.3, 0.3], di: [0.4, 0.8, 0.2], fi: [0, 1, 1, 1] }, 'g']])); }
    if (s > TC - 0.02) { const P = [B.XD[B.ND - 1] + 2.4, Y0 + B.HD[B.ND - 1] + 0.7, 3.4]; F.chispas(s, TC - 0.02, [P[0], P[1] + 0.9, 3.6], 4.2, 34); F.humo(s, TC - 0.02, [P[0] - 1.6, P[1] - 0.3, 3.8], 2.6, 9); F.humo(s, TC - 0.02, [P[0] + 1.8, P[1] - 0.3, 3.8], 2.6, 9); }
  }
};

// 5 · «when they make more»: el chico de la corbata espera y espera… le crece la barba; el bolso le ofrece una moneda pequeña · vuelve al asiento del metro, se la traga, se hincha: el fotograma 0.
const E5 = function (t, s, e, W, X, F, B, G) {
  const K = W.K, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, v = e.seg[0].ini + e.seg[0].dur, TB = 0.42, TW = M[0] - 0.55, TM = R[0].ini + 0.1, T1 = v + 0.02, TG = T1 + 0.52, GE = B.GE;
  if (s < T1) {
    X.sombra(3, 0, 1, 0); X.luz({ hemi: 0.75, sol: 1.35, solC: 0xfff0da, contra: 0.6, fondo: 0x0d5a55, suelo: 0x12706a, cal: [0.9, -0.6, 2.0, 2.2, 0xffd9a0] }); B.rayos(0x18a093, 0x11857a, { x: 0, y: 1.4, z: -2.4, rz: s * 0.05 }); camara(W, via(s, [[0, [0.24, 1.36, 4.7], [0.04, 1.2, 0]], [T1, [-0.06, 1.24, 3.9], [0.03, 1.12, 0], 'r']]));
    const vi = suave(tramo(s, TW, TM + 0.15)), of = rebote(tramo(s, TM, TM + 0.2)), mir = s > TM + 0.12; B.reloj({ x: 0.02, y: 1.36, z: -1.35, esc: 0.98, h: 0.1 + 0.3 * s + 9 * vi * vi });
    B.tipo('joven', J(GE.medio, { x: -0.14, z: 0, incl: 0.1 * vi, aplasta: 1 - 0.035 * vi, cab: [mir ? 0.24 : -0.04, mir ? 0.22 : 0, 0.05 * Math.sin(s * 3)], mx: mir ? 0.6 : 0.1, my: mir ? -0.8 : 0.5, abre: lerp(1, 0.72, vi), mi: [0.42, 1.02, 0.3], ci: [1, -0.6, 0], di: [0.9, 0.35, 0.3], pi: [0, 0.9, 0.4], fi: 0, md: [-0.42, 1.02, 0.3], cd: [-1, -0.6, 0], dd: [-0.9, 0.35, 0.3], pd: [0, 0.9, 0.4], fd: 0, bw: mir ? 0.12 : 0.24, bu: mir ? 0.05 : 0, bd: mir ? 0.08 : 0, cejaA: mir ? 1.2 : 0.7 })); B.barba(vi); if (vi > 0.35) B.tela(2, { x: -0.62, y: 1.36, z: 0.18, esc: 0.42 * tramo(vi, 0.35, 1) });
    B.bolso(B.gui(s, J(B.POSEB, { x: 0.5, y: 0.1, z: 0.12, esc: 0.62, ry: -0.35, mx: -0.7, my: 0.75, abre: 0.6, cejaA: 0.2, cejaT: 0.25, bc: 0.0, inf: 0.3, brazos: 1, mi: [0.72, 0.12, 0.3], md: [-0.72, 0.12, 0.3], fd: [0.3, 0.3, 0.3, 0.3] }), [[TM - 0.04, 0.12, { md: [-0.62, 0.86, 0.46], cd: [-1, 0.2, 0], dd: [-0.2, 1, 0.1], pd: [0.2, 0, 1], fd: [0.7, 0.75, 0.2, 0.2], abre: 1, cejaA: 0.9, cejaT: 0, bc: 0.09 }, 'g']])); if (of > 0.02) { const p = B.BOL.punto('md'); X.moneda(p[0] - 0.01, p[1] + 0.07, p[2] + 0.02, PI / 2, 0.2 + 0.4 * Math.sin(s * 5), 0, 0.52 * of); F.chispas(s, TM + 0.08, [p[0], p[1] + 0.1, p[2] + 0.1], 0.3, 8); }
  } else {
    // de vuelta en el metro: se traga la moneda y aguanta, aguanta… hasta el fotograma 0
    X.sombra(2, 0, 0.7, -0.4); const a = s - T1, q = s - D, tq = B.traqueteo(t), ll = suave(tramo(a, TG - T1 + 0.1, D - T1 - 0.12)); camara(W, mezcla2([[0.05, 0.92, 1.5], [0, 0.85, -0.5]], CAM0, ll), tq.map(v_ => v_ * (1 - tramo(a, D - T1 - 0.25, D - T1)))); B.vagon(t);
    const g = s - TG, tr = Math.sin(tramo(g, 0.06, 0.26) * PI), P0 = J(B.POSEB, { x: 0, y: 0.48, z: -0.58, esc: 0.5, inf: 0.3, ab: 0.7 * tramo(g, -0.2, -0.08) * (1 - tramo(g, 0.02, 0.09)), rev: 1, tir: -1, my: 0.7, abre: 1.15, cejaA: 0.9, luz: 0.2, rubor: 0.4, aplasta: 1 - 0.1 * tr, bc: 0.03 }), P1 = aguanta(q, B); let p = {}; const w = suave(tramo(g, 0.12, D - TG - 0.16)); for (const k in P1) p[k] = typeof P1[k] === 'number' ? lerp(P0[k] == null ? P1[k] : P0[k], P1[k], w) : P1[k]; for (const k in P0) if (p[k] === undefined) p[k] = P0[k]; if (w < 0.999) { p.rev = 1; p.inf += 0.1 * tr + 0.05 * Math.sin(g * 26) * (1 - w) * (g > 0.1 ? 1 : 0); } else p.rev = 0;
    B.bolso(p); if (g < 0.05) { const u = tramo(g, -0.42, 0.03), bo = B.BOL.punto('boca'), c = vuelo([0.42, 1.25, 0.1], [bo[0], bo[1] + 0.02, bo[2] - 0.02], u, 0.12); X.moneda(c[0], c[1], c[2], u * 16, 0.6, u * 6, 0.24); } F.chispas(s, TG + 0.03, [0, 0.62, -0.3], 0.25, 8);
    if (w > 0) { const bo = B.BOL.punto('boca'); X.halo({ x: bo[0], y: bo[1], z: bo[2] + 0.06, esc: 0.62, op: (0.34 + 0.12 * Math.sin(q * 47)) * w, color: 0xffd25a }); }
    if (w > 0.4) for (let i = 0; i < 3; i++) { const z = ((q * 1.5 + i * 0.37) % 1 + 1) % 1, k = i % 2 ? 1 : -1; K.gota(K.AGU, k * (0.24 + 0.07 * z), 0.82 - 0.05 * z + 0.03 * i, -0.4, { esc: 0.5 * Math.min(1, z * 6) * (1 - z) * tramo(w, 0.4, 0.9), rz: k * 0.6 }); }
  }
};

// ——— efectos de sonido: los golpes, en los huecos de la voz; el silbido suena cada vez que el bolso disimula ———
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, D: e.fin - e.ini - 0.3, F: e.fin - e.ini, M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res), v: e.seg[0].ini + e.seg[0].dur })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { const { M, R } = a[0], TB = 0.34, TZ = 1.14, T1 = M[0] - 0.1, T2 = M[2] - 0.1, TL = R[2].ini - 0.06, TH = TL + 0.72, TG = R[3].ini - 0.02;
    pon(0, 0, 'sec-metro', 0.13, T2 - 0.02); pon(0, 0, 'sec-aguantaB', 0.24, TB); pon(0, TB - 0.03, 'sec-revienta', 0.32); pon(0, TZ - 0.02, 'sec-cierra', 0.16); pon(0, 1.36, 'ott-shh', 0.09); pon(0, 1.72, 'sec-silba', 0.05, T1 + 0.02);
    pon(0, T1 + 0.16, 'pop', 0.1); pon(0, TL - 0.03, 'pop', 0.12); pon(0, TH + 0.02, 'sec-hipo', 0.36); pon(0, TH + 0.19, 'sec-mmf', 0.3); pon(0, T2 - 0.03, 'paq-foto', 0.17); pon(0, TG + 0.14, 'sec-mmf', 0.14); pon(0, a[0].v - 0.0, 'sec-silba', 0.24, a[0].D + 0.02); }
  { const { M, R, D } = a[1], T1 = M[0] - 0.1, TS = R[0].ini + 0.1, T2 = M[1] - 0.1, PA = (D - T2) / 6;
    pon(1, T1 - 0.94, 'sec-rebobina', 0.16); pon(1, T1 + 0.04, 'sec-tecleo', 0.1, TS - 0.2); pon(1, 1.52, 'sec-grita', 0.11); pon(1, TS + 0.06, 'sec-susurro', 0.13); pon(1, TS + 0.53, 'sec-glup', 0.32); for (let i = 0; i < 6; i++) pon(1, T2 + i * PA - 0.01, 'sec-dec' + i, 0.24); pon(1, D - 0.32, 'sec-hincha', 0.13, D + 0.1); }
  { const { M, R, D } = a[2], T1 = M[0] - 0.04, TP = R[1].ini + 0.1, TL = M[1] + 0.34, TN = R[3].ini - 0.02;
    pon(2, 0, 'sec-viento', 0.06, T1); pon(2, 0.04, 'sec-nieve', 0.12, T1); pon(2, 0.12, 'sec-estira', 0.06); pon(2, 0.92, 'sec-estira', 0.05, T1); pon(2, T1, 'sec-viento', 0.09, D - 0.05); pon(2, TP + 0.12, 'pop', 0.1); pon(2, TL - 0.02, 'pop', 0.1); pon(2, M[2] - 0.24, 'sec-silba', 0.12, M[2] + 0.02); pon(2, TN - 0.04, 'gas-pega', 0.18); pon(2, TN + 0.52, 'abu-guino', 0.17); }
  { const { M, R, D } = a[3], TB = R[0].ini - 0.1; pon(3, 0.05, 'pop', 0.12); pon(3, 0.4, 'sec-abre', 0.18, TB + 0.08); pon(3, TB - 0.02, 'sec-birretes', 0.19); pon(3, TB, 'sec-acorde', 0.075, D + 0.15); pon(3, M[1] - 0.1, 'nin-vitores', 0.08, D); }
  { const { M, R } = a[4], TH = R[0].ini + 0.06, T1 = M[0] - 0.05, TC = M[3] + 0.76; pon(4, 0.06, 'sec-grita', 0.11, TH); pon(4, TH - 0.22, 'sec-baston', 0.13, T1); pon(4, T1, 'sec-cuenco', 0.11, M[1] - 0.05); pon(4, M[1] + 0.29, 'sec-dom1', 0.22); pon(4, M[2] + 0.28, 'sec-dom2', 0.2); pon(4, M[2] + 0.5, 'sec-dom3', 0.13); pon(4, M[3] - 0.03, 'sec-dom4', 0.09); pon(4, TC - 0.02, 'sec-mega', 0.62); }
  { const { M, R, v, F } = a[5], TM = R[0].ini + 0.1, T1 = v + 0.02, TG = T1 + 0.52; pon(5, 0.42, 'pop', 0.12); pon(5, M[0] - 0.95, 'sec-tictac', 0.15); pon(5, M[0] - 0.5, 'sec-barba', 0.14); pon(5, TM + 0.02, 'abu-plin', 0.14); pon(5, v - 0.02, 'whoosh', 0.3); pon(5, T1, 'sec-metro', 0.13, F); pon(5, TG - 0.1, 'sec-glup', 0.5); pon(5, TG + 0.16, 'sec-hincha', 0.36); pon(5, F - 0.55, 'sec-aguantaA', 0.36, F); }
  return g;
};

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar(); W.F.empieza(); W.V.empieza(); W.G.empieza(); W.BAG.empieza(t); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, W.F, W.BAG, W.G, W.V); W.BAG.acaba(); W.G.acaba(); W.V.acaba(); W.F.acaba(); X.cierra();
};

const pildoras = { 'en-secretary-9m': pildora3d({ slug: 'en-secretary-9m', cuenta: 'en', voz: VOZ_ELEVEN,
  T: { en: { titulo: 'The secretary who died with $9 million', guion: GUION } },
  fijo: () => '<div class="hud i fmt">TRUE STORY</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
  cssExtra: CSS, scriptExtra: 'const SIN_TABLERO = 1, PI3 = Math.PI;\n' + PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + VIV.SCRIPT + '\n' + GEM.SCRIPT + '\n' + CAR.SCRIPT + '\n' + BOL.SCRIPT + '\n' + COMUN + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
  escenas: ESCENAS, tres: TRES, golpes, cola: 1.55, corte2d: 'seco', texto: { en: TEXTO } }) };
module.exports = { pildoras, GUION, PALABRAS };
