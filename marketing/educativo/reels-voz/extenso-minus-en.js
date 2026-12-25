// Formato extenso (≈31 s) · @finanziapp (EE. UU.), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js + _vivos3d.js + _gemelos3d.js + _cara3d.js + _menos3d.js). Sale el jueves 7-ene-2027, 11:00 de Nueva York.
// en-minus-sign · «Ninety-two quadrillion dollars. That's what this guy sees on his monthly statement.» HISTORIA REAL. Guion, fuentes, cuentas y portada: guiones/2027-01-en-minus-sign.md.
// Voz: VOZ_ELEVEN (Jon), sin tocar sus ajustes; tomas grabadas el 25-dic-2026. El signo menos que va de pie («AHEM.»), los micrófonos con ojos, la Tierra con calculadora, el móvil que estornuda y la cifra de diecisiete dígitos: _menos3d.js.
//
// Fuentes (leídas el 25-dic-2026):
// - ABC News, 17-7-2013: «A Pennsylvania man was briefly the richest man in the world-or maybe the poorest.» · «I was a little jolted because I saw a negative number in front of a lot of digits» · «The actual amount read "-92, 233, 720, 368, 547, 800.00."»
// - WTOP (cita a CNN), 17-7-2013: el servicio «had subtracted more than $92 quadrillion from the Pennsylvania man's $140 account balance»; al entrar en su cuenta, «his balance was $0».
// - Christian Science Monitor, 17-7-2013: «$92 quadrillion, or 5,411 times the national debt» · «had just become the world's richest man».
// - Philadelphia Daily News, 15-7-2013: «I got word that they still need me to renew the credit card that's attached to this account».
// - Plazo para avisar de un error: 60 días desde el extracto donde aparece. Reglamento E (12 CFR § 1005.11(b)(1)) y, en tarjetas de crédito y por escrito, Reglamento Z (12 CFR § 1026.13(b)(1)). https://www.law.cornell.edu/cfr/text/12/1005.11
// - Ni el nombre del hombre, ni el de la empresa. No fue rico: el extracto estaba mal y su saldo real era cero. Él sí vio el signo; quienes se lo dejaron fueron los titulares.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), VIV = require('./_vivos3d'), GEM = require('./_gemelos3d'), CAR = require('./_cara3d'), MNS = require('./_menos3d');

// ——— cuentas ———
const CIFRA = 92233720368547800;
cuadra('«ninety-two quadrillion»: 92 × 10^15', Math.floor(CIFRA / 1e15), 92);
cuadra('17 cifras', String(CIFRA).length, 17);
cuadra('entre 5.411, la deuda de entonces: 17,05 billones', Math.round(CIFRA / 5411 / 1e10) / 100, 17.05);
cuadra('«five thousand times»: 5.411', 5411 >= 5000 && 5411 < 5500, true);
cuadra('−2^63 centavos, en dólares, redondeado a cientos', ((-(2n ** 63n)) / 10000n) * 100n === -92233720368547700n && Math.round(Number(2n ** 63n % 10000n) / 10000) === 1, true);
cuadra('jueves 7/1/2027', new Date(Date.UTC(2027, 0, 7)).getUTCDay(), 4);

const TEXTO = `He opened his monthly statement and became the richest man on Earth. Almost.

True story. July 2013, Pennsylvania. A guy with about $140 in an online payment account gets his statement by email: $92,233,720,368,547,800. That was 5,411 times the national debt. The news called him the richest man in the world.

He saw what most headlines left out: a minus sign. For a moment he thought he owed 92 quadrillion dollars.

It was a glitch. He logged in and his balance was $0. The company apologized. And that same weekend, it told him he still had to renew the credit card on his account.

Opening your own January statement?
• Check the sign, not just the number.
• Something's off? Report it within 60 days of the first statement that shows it. Credit card? Send it in writing.
• With a bank account, they have 10 business days to look into it. They can take longer if they put the money back while they check.
• If somebody stole from you, report it the same day. The longer you wait, the more you can lose.
• Get a case number.

P.S. Send it to the friend who codes. They'll know this one: the lowest number a signed 64-bit integer can hold is -9,223,372,036,854,775,808. Read that as cents and you get -$92,233,720,368,547,758.08. Look familiar? The company never said that's what happened, but it sure looks like it.

Who opens their banking app with one eye closed? 👇

General information for the U.S. Educational only, not financial advice.

Sources: ABC News, WTOP/CNN and Christian Science Monitor (July 17, 2013); Philadelphia Daily News (July 15, 2013); 12 CFR 1005.11 and 1026.13. Checked Dec 25, 2026.

#truestory #banking #money #personalfinance`;
cuadra('texto: ≤ 1.900 caracteres', [...TEXTO].length <= 1900, true);

const GUION = [
  [0, '*{{$92 quadrillion|Ninety-two quadrillion dollars}}*. §That’s what this guy sees §on his *monthly statement*.'],
  [1, '*{{5,000 times|Five thousand times}}* the §*national debt*, back then. §The news calls him §the *richest man on Earth*.'],
  [2, 'What the headlines *left out*? §One tiny §*minus sign*.'],
  [3, 'He didn’t *have* §{{$92 quadrillion|ninety-two quadrillion}}. §He *owed* it.'],
  [4, 'It was a *glitch*. §His real balance §was *zero*. §And the app still wanted him §to *update his credit card*.'],
  [5, 'If you see a *mistake* §on your statement, §you’ve got §*{{60 days|sixty days}}* §to *report it*.'],
  [6, 'Send this to whoever’s *scared* §to open their §*banking app*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 80 y 120 palabras', PALABRAS >= 80 && PALABRAS <= 120, true);

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .rt { position: absolute; left: 50%; top: 1500px; padding: 11px 34px 16px; border-radius: 22px; background: rgba(9,14,27,.94); border: 4px solid #ff5a5f; color: #fff; font-size: 64px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; box-shadow: 0 12px 44px rgba(0,0,0,.45); }
  .rt i { font-style: normal; color: #ff6b70; } .rt s { text-decoration-thickness: 9px; text-decoration-color: #ff3a44; color: #c4ccdc; }
  .nota { position: absolute; left: 50%; white-space: nowrap; top: 1610px; font: 600 29px/1.34 ${MONO}; color: #e2e8f4; background: rgba(7,11,22,.88); border-radius: 10px; padding: 7px 14px; opacity: 0; }
  .boc { position: absolute; left: 50%; top: 500px; background: #fff; border: 9px solid #141b2c; border-radius: 46px; padding: 8px 34px 16px; color: #141b2c; font-size: 72px; line-height: 1.04; font-weight: 900; letter-spacing: -.025em; white-space: nowrap; text-align: center; opacity: 0; box-shadow: 0 10px 34px rgba(0,0,0,.35); --x: 50%; }
  .boc::after { content: ''; position: absolute; left: var(--x); bottom: -30px; width: 42px; height: 42px; background: inherit; border-right: 9px solid #141b2c; border-bottom: 9px solid #141b2c; transform: translateX(-50%) skewX(12deg) rotate(45deg); border-radius: 0 0 10px 0; }
  .flash { position: absolute; inset: 0; background: radial-gradient(circle at 50% 42%, rgba(255,255,255,.98) 0%, rgba(220,235,255,.55) 38%, rgba(200,225,255,0) 78%); opacity: 0; mix-blend-mode: screen; }
  .vhs { position: absolute; inset: 0; opacity: 0; background: repeating-linear-gradient(0deg, rgba(0,0,0,.26) 0 5px, rgba(255,255,255,.05) 5px 10px); }
  .vhs b { position: absolute; left: 0; right: 0; height: 74px; background: linear-gradient(180deg, rgba(255,255,255,0), rgba(255,255,255,.5) 45%, rgba(160,220,255,.35) 60%, rgba(255,255,255,0)); }
  .vhs u { position: absolute; left: 50%; top: 1490px; transform: translateX(-50%); text-decoration: none; font: 800 74px/1 ${MONO}; color: #fff; letter-spacing: .04em; text-shadow: 5px 0 0 rgba(255,40,80,.7), -5px 0 0 rgba(40,220,255,.7); white-space: nowrap; }
  .tab { position: absolute; left: 46px; right: 46px; top: 484px; background: linear-gradient(180deg, #1b2140, #10142a); border: 7px solid #ff5a5f; border-radius: 40px; padding: 22px 38px 24px; color: #fff; box-shadow: 0 24px 80px rgba(0,0,0,.55); opacity: 0; }
  .tab h2 { margin: 0 0 14px; font-size: 80px; line-height: .98; font-weight: 900; letter-spacing: -.03em; color: #ff6b70; text-align: center; white-space: nowrap; } .tab h2 span { color: #fff; }
  .tab p { margin: 12px 0 0; text-align: center; font: 600 25px/1.3 ${MONO}; color: #aab6d0; letter-spacing: -.02em; white-space: nowrap; }
  .fi { display: flex; align-items: center; gap: 24px; padding: 10px 0; border-top: 3px solid rgba(255,255,255,.14); opacity: 0; }
  .fi u { text-decoration: none; flex: 0 0 74px; height: 74px; border-radius: 50%; background: #ff5a5f; color: #fff; font-size: 50px; font-weight: 900; display: flex; align-items: center; justify-content: center; }
  .fi b { font-size: 53px; line-height: 1.1; font-weight: 800; letter-spacing: -.02em; } .fi b em { font-style: normal; color: #ffd98a; font-weight: 900; } .fi b em.n { font-size: 80px; letter-spacing: -.03em; display: inline-block; line-height: 1; } .fi b s { text-decoration: none; display: block; font-size: 36px; font-weight: 600; color: #b8c4dc; letter-spacing: 0; margin-top: 4px; }
`;
const T5 = 'translateX(-50%)', caj = (cls, txt, st, dt) => `<div class="${cls}" data-t="${dt == null ? T5 : dt}"${st ? ` style="${st}"` : ''}>${txt}</div>`;
const ESCENAS = [
  // 0 · Gancho
  { html: () => caj('nota', 'Pennsylvania, July 2013') + caj('boc b1', 'ow!', 'left:300px;top:1240px;--x:80%', '') + '<div class="flash"></div>',
    anim: function (s, e, el) { const m = e.seg[0].marcas; ver(el.querySelector('.nota'), s, m[0] + 0.05); pop(el.querySelector('.b1'), s, 2.98, 3.5, 7); el.querySelector('.flash').style.opacity = Math.max(0.75 * imp(s, 3.24, 11), 0.75 * imp(s, 3.92, 11)); } },
  // 1 · El más rico
  { html: () => caj('nota', '$92 quadrillion ≈ 5,400 × the U.S. national debt in 2013', 'font-size:28px') + '<div class="flash"></div>',
    anim: function (s, e, el) { ver(el.querySelector('.nota'), s, 0.3, 2.42); el.querySelector('.flash').style.opacity = Math.max(0.5 * imp(s, 3.42, 9), 0.4 * imp(s, 4.12, 11), 0.4 * imp(s, 4.6, 11)); } },
  // 2 · El palito
  { html: () => '<div class="flash"></div>', anim: function (s, e, el) { const m = e.seg[0].marcas; el.querySelector('.flash').style.opacity = 0.3 * imp(s, m[1] - 0.06, 10); } },
  // 3 · Lo debía
  { html: () => caj('rt', '<s>RICHEST</s> <i>POOREST</i> MAN ON EARTH', 'top:548px;font-size:57px') + '<div class="vhs"><b class="v1"></b><b class="v2"></b><u>◄◄ REWIND</u></div>',
    anim: function (s, e, el) { const g = e.seg[0], m = g.marcas, A = g.ini + 0.06, B = m[1] - 0.2; ver(el.querySelector('.rt'), s, 0.12, A); const v = el.querySelector('.vhs'); v.style.opacity = s > A && s < B ? 1 : 0; el.querySelector('.v1').style.top = (1900 - ((s * 2300) % 2000)).toFixed(0) + 'px'; el.querySelector('.v2').style.top = (1900 - ((s * 3100 + 900) % 2000)).toFixed(0) + 'px'; } },
  // 4 · El fallo
  { html: () => caj('nota', 'This really happened. Same weekend.', 'top:1600px;font-size:34px'), anim: function (s, e, el) { const m = e.seg[0].marcas; ver(el.querySelector('.nota'), s, m[3] + 0.25); } },
  // 5 · Pantalla para captura
  { html: () => '<div class="tab" data-t=""><h2>WRONG NUMBER<br><span>ON YOUR STATEMENT?</span></h2><div class="fi f1"><u>1</u><b>Check the <em>sign</em>,<br>not just the number.</b></div><div class="fi f2"><u>2</u><b>Report it within <em class="n">60 DAYS</em><br>of that statement.</b></div><div class="fi f3"><u>3</u><b>Get a <em>case number</em>,<br>in writing.</b></div><p>U.S. federal rules for electronic transfers and credit cards</p></div>',
    anim: function (s, e, el) { const g = e.seg[0], m = g.marcas, tb = el.querySelector('.tab'), u = sale(tramo(s, 0, 0.2)); tb.style.opacity = 1; tb.style.transform = 'translateY(' + (-70 * (1 - u)).toFixed(1) + 'px) scale(' + (0.95 + 0.05 * u).toFixed(3) + ')'; [['.f1', 0.16], ['.f2', 0.34], ['.f3', 0.52]].forEach(([q, x]) => { const f = el.querySelector(q), k = sale(tramo(s, x, x + 0.18)); f.style.opacity = k; f.style.transform = 'translateX(' + (-60 * (1 - k)).toFixed(1) + 'px)'; }); const n = el.querySelector('.n'), pu = tramo(s, m[2] - 0.05, m[2] + 0.1) * (1 - tramo(s, m[2] + 0.9, m[2] + 1.2)); const z = pu * Math.abs(Math.sin((s - m[2]) * 8)); n.style.color = pu > 0.02 ? 'rgb(255,' + Math.round(217 + 30 * z) + ',' + Math.round(138 + 110 * z) + ')' : ''; n.style.textShadow = pu > 0.02 ? '0 0 ' + Math.round(34 * z) + 'px rgba(255,190,60,.9)' : ''; } },
  // 6 · Envío y bucle
  { html: () => '<div class="flash"></div>', anim: function (s, e, el) { el.querySelector('.flash').style.opacity = 0; } }
];

// ——— piezas comunes de las escenas (página): la mesa del fotograma 0 (y del último), bocadillos y vueltas ———
const COMUN = `
const J = (...a) => Object.assign({}, ...a), PULG = [0, 1, 1, 1], lim2 = (v, a, b) => Math.max(a, Math.min(b, v));
const vuelo = (A, C, u, h) => [A[0] + (C[0] - A[0]) * u, A[1] + (C[1] - A[1]) * u + 4 * h * u * (1 - u), A[2] + (C[2] - A[2]) * u], mezcla2 = (P, Q, u) => P.map((v, i) => mezcla(v, Q[i], u));
function pop(el, s, a, b, rz) { if (s < a || s > b) { el.style.opacity = 0; return; } const u = rebote(tramo(s, a, a + 0.16)), f = 1 - tramo(s, b - 0.07, b); el.style.opacity = Math.min(1, tramo(s, a, a + 0.04)) * f; el.style.transform = (el.dataset.t || '') + ' rotate(' + (rz || 0) + 'deg) scale(' + (0.55 + 0.45 * u).toFixed(3) + ')'; }
// las cifras caen fila a fila, de abajo arriba: q = 0 es el fotograma 0
const INI = [0, 8, 16], TFI = [0.24, 0.01, -0.19], CAM0 = [[0, 0.8, 2.78], [0, 0.36, -0.2]];
function caida(q) { return (i, g) => { const a = q - TFI[g.f] - 0.022 * (i - INI[g.f]); if (a < -0.2) return { no: 1 }; if (a < 0) { const u = (a + 0.2) / 0.2; return { y: 7.5 * (1 - u * u), rx: -0.5 * (1 - u) * (i % 2 ? 1 : -1), rz: 0.3 * (1 - u) * (i % 3 - 1) }; } return { sy: 1 - 0.34 * Math.exp(-a * 13) * Math.cos(a * 42) }; }; }
const bote = (q) => Math.max(0, ...[-0.15, 0.09, 0.34].map((T, i) => { const a = q - T, d = 0.2 + 0.05 * i; return a > 0 && a < d ? Math.sin(a / d * PI3) * (0.07 + 0.035 * i) : 0; }));
function mesa0(C, K, q) {
  C.cocina({}); C.extracto({ x: 0.02, y: 0.008, z: 0.3, rx: -PI3 / 2, rz: 0.05 }); C.num({ z: -0.2, esc: 0.2, dy: 1.1, f: caida(q) }); const b = bote(q);
  C.taza({ x: 0.37, y: b, z: 0.8, esc: 0.86, lado: 0.12 * Math.sin(q * 34) * (b > 0 ? 1 : 0), ry: -0.12, abre: 1.28, ojoG: 1.3, pup: 0.45, cejaA: 1.4, cejaT: -0.7, bw: 0.02, bu: 0.016, bd: 0.022, bc: -0.004, mx: -0.35, my: q < 0.7 ? 0.7 : 0.1 }); [-0.15, 0.09, 0.34].forEach((T, i) => C.cafe(q - T, [0.37, 0.27, 0.8], 0.7 + 0.25 * i));
  C.plato({ x: -0.34, y: 0.5 * b, z: 0.84, esc: 0.8 }); const v = tramo(q, 0.36, 0.84), P = v > 0 ? vuelo([-0.34, 0.2, 0.84], [0.365, 0.25, 0.8], v, 0.5) : [-0.34, 0.17 + 1.1 * b, 0.84]; C.tostada({ x: P[0], y: P[1], z: P[2], esc: 0.78, rz: v > 0 ? -2 * PI3 * suave(v) + 0.1 * v : 0.1 + 0.2 * Math.sin(q * 26) * (b > 0 ? 1 : 0), rx: -0.12, abre: 1.25, ojoG: 1.15, pup: 0.5, cejaA: 1, cejaT: -0.6, bw: 0.026, bu: 0.022, bd: 0.03, bc: -0.006 }); C.cafe(q - 0.83, [0.37, 0.3, 0.8], 0.9);
}
// el móvil, caído en la mesa
const MOVIL0 = { x: 0.44, y: 0.03, z: 0.36, rx: -1.45, rz: 0.55, esc: 0.34, cara: 0, brazos: 0, pant: 'saldo' };
// la cámara del plano grande: T = segundos desde que se tumba (sigue de la escena 2 a la 3)
const camMenos = (T) => via(T, [[-3, [-1.0, 1.62, 0.85], [-1.03, 1.47, -1.5]], [-0.5, [-1.02, 1.6, 0.66], [-1.05, 1.47, -1.5], 'r'], [0, [-1.07, 1.59, 0.54], [-1.11, 1.46, -1.5], 'r'], [0.36, [-1.06, 1.58, 0.6], [-1.1, 1.46, -1.5], 'r'], [1.25, [-0.06, 1.62, 6.1], [-0.05, 1.12, -1.2]], [2.2, [-0.06, 1.58, 5.75], [-0.05, 1.12, -1.2], 'r']]);
const PRE3 = 0.99; // lo que lleva tumbado cuando empieza la escena 3 (dura 4,34 s la 2, y cae en 3,35)
const volteo = (a) => a <= 0 ? {} : a < 0.07 ? { ry: a / 0.07 * PI3 / 2 } : a < 0.14 ? { ry: -(1 - (a - 0.07) / 0.07) * PI3 / 2, rojo: 1 } : { rojo: 1, esc: 1 + 0.12 * Math.exp(-(a - 0.14) * 14) };
`;

// 0 · Gancho: 0,00 las cifras caen en la mesa del desayuno como martillazos · 0,74 el hombre asoma por detrás · 1,02 un palito llega corriendo: «ahem.» · 1,60 un pulgar gigante, ¡chof! · 2,72 descorcha: el tapón le da al palito · 2,96 la tele entra por la ventana.
const E0 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, GE = C.GE, TP = 0.62, TS = 1.02, TD = 1.6, TH = 1.96, TU = 2.42, TB = 2.72, TC = 2.98, TM = 3.0, TX = m[1] - 0.12; X.sombra(1.9, 0, 0.4, 0.2); mesa0(C, K, s); C.movil(MOVIL0);
  camara(W, via(s, [[0, CAM0[0], CAM0[1]], [0.4, [0, 0.82, 3.0], [0, 0.37, -0.2], 'g'], [TS, [0, 0.8, 2.88], [0, 0.39, -0.2], 'r'], [TS + 0.3, [0.08, 0.43, 2.26], [0.05, 0.305, 1.06]], [TD, [0.05, 0.42, 2.14], [0.03, 0.295, 1.06], 'r'], [TH, [0.04, 0.42, 2.16], [0.03, 0.29, 1.06], 'r'], [TH + 0.26, [0, 0.72, 3.05], [0, 0.43, -0.2], 'g'], [TC + 0.2, [0, 0.72, 2.95], [0, 0.45, -0.2], 'r'], [TC + 0.6, [0.02, 0.9, 2.45], [0.02, 0.76, -0.5]], [D, [0.0, 0.93, 2.2], [0.02, 0.81, -0.5], 'r']]), sacude(s, [[0.0, 0.05], [0.1, 0.06], [0.36, 0.11], [TD, 0.06], [TB, 0.05], [TC, 0.03]]));
  // el hombre: se asoma por detrás de la cifra, mira a cámara y descorcha
  if (s > TP) {
    const u = rebote(tramo(s, TP, TP + 0.24)), be = suave(tramo(s, TU, TU + 0.2)), ga = s > TB ? 1 : 0, pa = suave(tramo(s, TX, TX + 0.22)), A = [0.36, 1.45, 0.42], B = [-0.36, 1.45, 0.42]; C.tipo(J(s > TB ? GE.gozo : GE.ojazos, { y: -0.78 - 0.62 * (1 - u) + (ga ? 0.03 * Math.abs(Math.sin((s - TB) * 11)) : 0), z: -0.75, mx: s < 1.9 ? 0 : s < TU ? 0 : 0.05, my: s < 1.0 ? -0.5 : s < TU ? 0 : 0.1, lado: ga ? 0.05 * Math.sin((s - TB) * 9) : 0, cab: [0, 0, 0.04 * Math.sin(s * 5)], mi: mezcla(A, [0.44, 1.6, 0.34], be), ci: [1, -0.2, 0], di: be > 0.5 ? [-0.6, 0.5, 0.3] : [0, 0, 1], pi: be > 0.5 ? [-0.6, 0, -0.6] : [0, -1, 0], fi: be > 0.5 ? 0.85 : 0.45, md: pa > 0 ? mezcla(be > 0.5 ? [0.26, 1.3, 0.42] : B, [-0.36, 1.5, 0.32], pa) : mezcla(B, [0.26, 1.3, 0.42], be), cd: [-1, -0.2, 0], dd: pa > 0.5 ? [0, 1, 0.1] : be > 0.5 ? [1, 0.1, 0.2] : [0, 0, 1], pd: pa > 0.5 ? [0, 0, 1] : be > 0.5 ? [0, 0, -1] : [0, -1, 0], fd: be > 0.5 ? 0.8 : 0.45 }));
    if (be > 0.02) { const sh = s < TB ? 0.02 * Math.sin(s * 90) * tramo(s, TU + 0.1, TB) : 0; C.botella({ x: 0.36 + sh, y: lerp(-0.4, 0.42, be), z: -0.38, rz: -0.12, esc: 0.86 }); if (s < TB) C.corcho({ x: 0.432 + sh, y: lerp(-0.4, 0.42, be) + 0.585, z: -0.38, rz: -0.12, esc: 0.9 }); C.espuma(s - TB, [0.435, 1.03, -0.38], 0.72); F.chispas(s, TB, [0.435, 1.06, -0.3], 0.35, 14); }
    if (pa > 0) C.extracto({ x: -0.38, y: lerp(0.2, 0.96, pa), z: -0.36, rz: 0.09 + 0.02 * Math.sin(s * 7), rx: -0.05, esc: 0.42 });
  }
  if (s > TB && s < TC + 0.5) { const u = tramo(s, TB, TC), w = tramo(s, TC, TC + 0.4), P = w > 0 ? vuelo([0.03, 0.24, 1.06], [-0.75, 0.05, 1.5], w, 0.22) : vuelo([0.435, 1.03, -0.38], [0.03, 0.24, 1.06], u, 0.24); C.corcho({ x: P[0], y: P[1], z: P[2], rz: s * 26, rx: s * 14, esc: 0.95 }); }
  // el palito: llega sin aliento, levanta su cartel, ¡chof!, se despega, y el tapón
  if (s > TS) {
    const ll = sale(tramo(s, TS, TS + 0.32)), le = rebote(tramo(s, TS + 0.3, TS + 0.46)), py = s < TD - 0.1 ? 9 : s < TD ? lerp(1.0, 0.24, Math.pow(tramo(s, TD - 0.1, TD), 1.4)) : s < TH - 0.12 ? lerp(0.24, 0.036, tramo(s, TD, TD + 0.05)) + 0.006 * Math.sin(s * 40) : s < TH + 0.1 ? lerp(0.036, 1.3, suave(tramo(s, TH - 0.12, TH + 0.1))) : 9, pl = s > TD ? (s < TU ? 0.15 : lerp(0.15, 1, rebote(tramo(s, TU, TU + 0.22)))) : 1, ko = s > TC ? 1 : 0, kq = s - TC;
    const P = C.palo({ x: lerp(0.66, 0.03, ll), z: 1.06, esc: 0.25, ry: -0.7 * (1 - ll), aplasta: pl * (ko ? 1 - 0.3 * Math.exp(-kq * 12) * Math.cos(kq * 40) : 1) * (1 + 0.03 * Math.sin(s * 22) * (s < TD ? 1 : 0)), lado: ll < 1 ? -0.16 : ko ? 0.5 * Math.exp(-kq * 5) * Math.sin(kq * 22) : 0.02 * Math.sin(s * 14), paso: s * 34, anda: ll < 1 ? 1.2 : 0, abre: pl < 0.5 ? 1.2 : 1.12, ojoG: 1.08, pup: 0.7, prieto: ko && kq < 0.5 ? 1 : 0, biz: s > TU && !ko ? 0.9 : 0, mx: 0, my: s > TD - 0.3 && s < TD ? 1 : 0.1, cejaA: 0.7, cejaT: -0.35, bw: 0.032, bu: 0.006, bd: le > 0.1 && s < TD ? 0.02 + 0.03 * Math.abs(Math.sin(s * 13)) : 0.03, mi: le > 0.02 && pl > 0.9 && s < TD ? mezcla([0.24, 0.3, 0.12], [0.29, 0.62, 0.14], le) : [0.24, 0.3, 0.12], di: le > 0.3 && s < TD ? [0, 1, 0] : [0, -1, 0.1], pi: [0, 0, 1], fi: le > 0.3 && s < TD ? 0.9 : 0.4, md: [-0.24, 0.34, 0.12], manos: pl > 0.4 ? 1 : 0, piernas: pl > 0.4 ? 0.2 : 0.06 });
    if (le > 0.02 && s < TD + 0.03) { const h = P.punto('mi'); C.cartel('ahem.', { x: h[0] - 0.02, y: h[1] - 0.02, z: h[2] + 0.01, rz: -0.06 + 0.04 * Math.sin(s * 9), esc: 0.17 * le }); } if (ll < 1 && s > TS + 0.05) F.humo(s, TS + 0.05, [0.4, 0.02, 1.06], 0.22, 6);
    if (py < 5) { C.pulgar({ x: 0.03, y: py, z: 1.08, esc: 0.36, rz: 0.04 * Math.sin(s * 30) * (s > TD ? 1 : 0), aplasta: s > TD && s < TD + 0.3 ? 1 - 0.12 * Math.exp(-(s - TD) * 12) : 1 }); F.humo(s, TD, [-0.06, 0.02, 1.06], 0.3, 8); F.humo(s, TD, [0.12, 0.02, 1.06], 0.3, 8); }
  }
  // la tele entra por la ventana
  if (s > TM) [[0.58, 1.12, -0.5], [0.12, 1.36, -0.66], [0.52, 0.74, -0.02]].forEach((Q, i) => { const T = TM + 0.1 * i, u = rebote(tramo(s, T, T + 0.26)); if (s < T) return; C.micro(i, { x: lerp(-0.6, Q[0], u), y: lerp(1.5, Q[1], u) + 0.012 * Math.sin(s * 8 + i * 2), z: lerp(-2.3, Q[2], u), px: 1.3, py: 1.9 - 0.3 * i, pz: -2.4, esc: 0.86, ry: -0.55, rz: 0.06 * Math.sin(s * 6 + i), mx: -0.7, my: i === 1 ? -0.6 : 0.1, ojoG: 1.12, cejaA: 1.0, abre: F.parpadea(t, i * 0.7) * 1.1 }); });
};

// 1 · La cifra cae en el balancín y la deuda de EE. UU. sale volando · el periódico: RICHEST MAN ON EARTH · la gala: corona, llave y confeti. El palito, «AHEM.» subido al micrófono: se lo sacude · «AHEM!!» con bengalas: le cae la corona encima.
const E1 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, GE = C.GE, TG = m[2] - 0.2, TN = m[1] + 0.02;
  if (s < TN - 0.36) {
    const TK = 0.46, b = s - TK, u = b < 0 ? -0.33 : 0.2 - 0.53 * Math.exp(-b * 13) * Math.cos(b * 24), TE = 1.16; C.cielo(); X.sombra(3.2, 0, 1, 0); camara(W, via(s, [[0, [0.75, 1.0, 4.1], [0.1, 0.85, 0]], [TK, [0.7, 1.0, 3.9], [0.1, 0.9, 0], 'r'], [TK + 0.35, [0.45, 2.0, 4.8], [0.02, 1.14, -0.3], 'g'], [TN - 0.36, [0.3, 1.9, 4.35], [0.02, 1.04, -0.3], 'r']]), sacude(s, [[TK, 0.12], [TK + 0.1, 0.06]]));
    C.balancin(u, { ry: 0.34 }); const A = C.BAL.punto(1.05), B = C.BAL.punto(-1.02), ny = b < 0 ? B[1] + 7 * Math.pow(Math.max(0, -b), 1.5) * 1.4 : B[1]; if (b > -0.34) C.num({ x: B[0] + 0.1, y: ny, z: B[2], esc: 0.33, dy: 1.08, f: () => ({ sy: b > 0 ? 1 - 0.25 * Math.exp(-b * 12) * Math.cos(b * 36) : 1 }) }); F.humo(s, TK, [B[0] - 0.8, 0.1, B[2] + 0.3], 1.1, 10); F.humo(s, TK, [B[0] + 0.9, 0.1, B[2] + 0.3], 1.1, 10);
    // la pesa: tan pancha… y al cielo
    const up = tramo(b, 0, 0.55), P = b < 0 ? A : [A[0] + 0.1 * up, A[1] + 7.4 * up - 1.2 * up * up, A[2] + 1.5 * up]; if (up < 1) C.pesa(J(b < 0 ? { abre: 0.6, risa: 0.4, bw: 0.12, bc: 0.05, cejaA: 0.4, mx: 0.1, mi: [0.5, 0.16, 0.2], md: [-0.5, 0.16, 0.2], di: [-1, 0, 0], dd: [1, 0, 0], fi: 1, fd: 1 } : J(GE.pasmo, { bw: 0.085, bu: 0.03, bd: 0.09, mi: [0.62, 0.86, 0.1], md: [-0.62, 0.86, 0.1], di: [0, 1, 0], dd: [0, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 }), { x: P[0], y: P[1], z: P[2], ry: 0.1, rz: b < 0 ? 0.0 : 0.5 * up * Math.sin(b * 16), rx: b < 0 ? 0 : -0.5 * up, aplasta: b < 0 ? 1 + 0.02 * Math.sin(s * 6) : 1 + 0.3 * Math.exp(-b * 9) }));
    if (s > TK + 0.62 && s < TE) { const v = tramo(s, TK + 0.62, TE); C.pesa(J(GE.pasmo, { bw: 0.085, bu: 0.03, bd: 0.09, x: 0.7 + 0.2 * v, y: 3.0 + 0.6 * v - 0.7 * v * v, z: -3 - 1.5 * v, rz: v * 9, esc: 0.8 * (1 - 0.5 * v), mi: [0.62, 0.86, 0.1], md: [-0.62, 0.86, 0.1] })); } if (s >= TE) { const q = s - TE, ab = rebote(tramo(q, 0, 0.18)), x = 0.62 + 0.12 * Math.sin(q * 4), y = 2.75 - 0.95 * q, z = -0.9, r = 0.14 * Math.sin(q * 4 + 1); C.paraca({ x, y: y + 0.1, z, rz: r, esc: 0.84 * Math.max(0.05, ab) }); C.pesa(J(C.GE.ojazos, { x: x + 0.3 * Math.sin(r), y: y - 0.72, z, rz: r * 1.4, esc: 0.62, bw: 0.07, bo: 0.012, bu: 0, bd: 0, biz: 0.9, abre: 1.1, mi: [0.5, 0.86, 0.1], md: [-0.5, 0.86, 0.1], di: [0, 1, 0], dd: [0, 1, 0], pi: [-1, 0, 0], pd: [1, 0, 0], fi: 0.8, fd: 0.8 })); F.humo(s, TE, [x, y + 0.5, z + 0.3], 0.7, 8);
      // …y colgado de ella, con su cartelito, él
      const Q = C.palo({ x: x - 0.08 + 1.05 * Math.sin(r), y: y - 1.09, z: z + 0.14, esc: 0.36, rz: r * 1.6, lado: 0.08 * Math.sin(q * 7), abre: 1.05, my: -0.1, mx: -0.2, cejaA: 0.6, cejaT: -0.2, bw: 0.034, bu: 0.004, bd: 0.012 + 0.03 * Math.abs(Math.sin(s * 14)), ti: [0.07, 0.03 + 0.04 * Math.sin(q * 9), 0.04], td: [-0.07, 0.03 - 0.04 * Math.sin(q * 9), 0.04], mi: [0.12, 1.04, 0.02], ci: [1, 0, 0], di: [0, 1, 0], pi: [0, 0, 1], fi: 0.9, md: [-0.3, 0.6, 0.14], dd: [0, 1, 0], pd: [0, 0, 1], fd: 0.9 }), h = Q.punto('md'); C.cartel('ahem.', { x: h[0] - 0.12, y: h[1] - 0.13, z: h[2] + 0.02, rz: 0.3 + 0.08 * Math.sin(q * 6), esc: 0.4 }); }
  } else {
    const TA = TG + 0.2, TF = TA + 0.42, TB2 = TF + 0.36, TI = D - 0.44, TL = D - 0.24, g2 = suave(tramo(s, TF + 0.04, TB2 + 0.06)); X.sombra(3.2, 0, 1, -0.4); C.gala({ t });
    camara(W, via(s, [[TN - 0.36, [0, 1.42, 5.4], [0, 1.12, -0.8]], [TG, [0, 1.42, 5.2], [0, 1.12, -0.8], 'r'], [TF, [-0.04, 1.36, 4.6], [-0.02, 1.1, -0.8], 'r'], [TB2, [-0.02, 1.04, 4.3], [0.0, 0.96, 0.0]], [D, [0.0, 1.0, 3.95], [-0.05, 0.93, 0.0], 'r']]), sacude(s, [[TN, 0.06], [TF, 0.03], [TL, 0.06]]));
    if (s > TG - 0.1) {
      C.numG(); C.alfombra(6, {}); C.confeti(s - TG, { z: -0.2 }); if (s > TB2) C.confeti(s - TB2 + 0.05, { z: 0.3, n: 200, an: 1.2 });
      // él, encantado: saluda, y se inclina
      const re = suave(tramo(s, TI, TI + 0.18)), P = C.tipo(J(GE.gozo, { x: 0.46, z: 0.2, ry: -0.06, corona: s < TI + 0.08 ? 1 : 0, y: 0.04 * Math.abs(Math.sin(s * 9)) * (1 - re), incl: 0.62 * re, lado: 0.04 * Math.sin(s * 5), cab: [0.2 * re, 0, 0.05 * Math.sin(s * 6)], feliz: re > 0.5 ? 1 : 0, mi: mezcla([0.42, 1.72 + 0.03 * Math.sin(s * 12), 0.2], [0.34, 1.0, 0.7], re), di: re > 0.5 ? [0.4, -0.4, 0.6] : [0.25 * Math.sin(s * 14), 1, 0], pi: [0, 0, 1], fi: 0, md: [-0.24, 0.98, 0.32], cd: [-1, -0.2, 0], dd: [0.9, 0.2, 0], pd: [0, 0, -1], fd: 0.4 })); C.llaveC({ x: 1.02, z: 0.0, rz: -0.1 + 0.02 * Math.sin(s * 4), esc: 0.98 });
      // la tele, de rodillas a sus pies
      const sq = s - TF; [[-0.52, 0.86, 2.1], [0.95, 0.5, 1.5], [0.42, 0.34, 1.6]].forEach((Q, i) => { const sh = i === 0 && sq > -0.14 && sq < 0.36 ? Math.sin(sq * 62) * (1 - tramo(sq, 0.1, 0.36)) : 0, lo = i === 0 && s < TF ? 1 : 0; C.micro(i, { x: Q[0] - (i === 0 ? 0.62 * g2 : 0), y: Q[1] + 0.014 * Math.sin(s * 7 + i * 2) - (i === 0 ? 0.1 * g2 : 0), z: Q[2], px: Q[0] - 0.2 + 0.2 * i, py: -1.4, pz: Q[2] - 0.5, esc: 0.92, ry: 0.36 - 0.3 * i, rz: 0.24 * sh, mx: lo ? 0.05 : 0.6 - 0.5 * i, my: lo && s > TA + 0.12 ? 1 : 0.35, biz: lo && s > TA + 0.12 ? 0.7 : 0, prieto: Math.abs(sh) > 0.15 ? 1 : 0, ojoG: 1.12, cejaA: 0.9, cejaT: lo ? 0.5 : 0 }); });
      // 2 · AHEM. subido al micrófono · se lo sacude como una miga
      if (s < TF + 0.42) { const y0 = 0.86 + 0.17, v = tramo(s, TF, TF + 0.4), su = rebote(tramo(s, TG + 0.02, TG + 0.2)), Q = C.palo({ x: -0.52 + (v > 0 ? -0.9 * v : 0), y: y0 - 0.5 * (1 - su) + (v > 0 ? 1.4 * v - 2.0 * v * v : 0), z: 2.1 + 0.3 * v, esc: 0.27, rz: v > 0 ? 9 * v : 0, abre: 1.05, ojoG: v > 0 ? 1.25 : 1, cejaA: 0.7, cejaT: v > 0 ? -0.6 : 0.2, bw: 0.034, bu: 0.004, bd: v > 0 ? 0.06 : 0.02 + 0.035 * Math.abs(Math.sin(s * 14)), mx: 0.2, mi: [0.29, 0.64, 0.14], di: [0, 1, 0], pi: [0, 0, 1], fi: 0.9, md: v > 0 ? [-0.32, 0.8, 0.1] : [-0.2, 0.3, 0.16] }), h = Q.punto('mi'); C.cartel('AHEM.', { x: h[0] + (v > 0 ? 0.6 * v : 0), y: h[1] - 0.02, z: h[2] + 0.01, rz: v > 0 ? -7 * v : 0.05 * Math.sin(s * 9), esc: 0.29 * su }); }
      // 3 · AHEM!! con bengalas · y la corona
      if (s > TB2 - 0.12) { const su = rebote(tramo(s, TB2 - 0.12, TB2 + 0.08)), ta = s > TL ? 1 : 0, x = -0.4, z = 0.62, Q = C.palo({ x, y: 0.05 * Math.abs(Math.sin(s * 12)) * (ta ? 0 : 1), z, esc: 0.5 * su, abre: 1.15, risa: 0, cejaA: 0.8, cejaT: 0.5, bw: 0.05, bu: 0.01, bd: 0.075, bl: 0.4, bt: 0.2, mi: [0.3, 0.82, 0.14], md: [-0.3, 0.82, 0.14], di: [0.2, 1, 0], dd: [-0.2, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.9, fd: 0.9, aplasta: ta ? 1 - 0.3 * Math.exp(-(s - TL) * 12) : 1, manos: ta ? 0 : 1 }); if (!ta) { ['mi', 'md'].forEach((k, j) => { const h = Q.punto(k); X.halo({ x: h[0], y: h[1] + 0.14, z: h[2] + 0.02, esc: 0.34 + 0.08 * Math.sin(s * 50 + j), op: 0.9, color: 0xffe08a }); for (let q = 0; q < 3; q++) F.chispas(s, TB2 + 0.12 * q + 0.06 * j, [h[0], h[1] + 0.14, h[2]], 0.24, 9); }); } C.cartel('AHEM!!', { x: x + 0.02, y: 0.44 + 0.03 * Math.sin(s * 11), z: z - 0.14, rz: 0.05 * Math.sin(s * 10), esc: 0.62 * su, t: s });
        if (s > TI + 0.08) { const u = tramo(s, TI + 0.08, TL), A = P.punto('coco'), Qc = u < 1 ? vuelo(A, [x, 0.16, z], u, 0.3) : [x, 0.13 + 0.05 * Math.exp(-(s - TL) * 9) * Math.abs(Math.sin((s - TL) * 26)), z]; C.corona({ x: Qc[0], y: Qc[1], z: Qc[2], rz: u < 1 ? 2.2 * u * PI3 - 2.2 * PI3 * suave(u) : 0.1 * Math.exp(-(s - TL) * 7) * Math.sin((s - TL) * 30), esc: 1.16 }); F.humo(s, TL, [x, 0.05, z + 0.1], 0.6, 10); } }
    }
    // el periódico entra girando y se va
    if (s < TG + 0.12) { const u = sale(tramo(s, TN - 0.36, TN)), v = tramo(s, TG - 0.12, TG + 0.12); X.encara(C.DIA, { px: 540 - 900 * v * v, py: 1130 + 500 * v * v, d: 2.3, ancho: (60 + 920 * u) * (1 + 0.05 * imp(s, TN, 9)), an: 1.36, rz: 9.5 * (1 - u) + 0.05 + 1.4 * v, ry: 0.1 * (1 - u) }); }
  }
};

// 2 · Silencio. El confeti, quieto en el aire. La corona se mueve sola: sale él, se sacude el polvo, corre hasta el pedestal «RESERVED» que nadie miraba, se coloca la pajarita, carraspea… y se tumba. Es un signo menos. Y la cifra se pone roja, dígito a dígito.
const E2 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, GE = C.GE, TV = 0.98, TM = m[1] - 0.07, T = s - TM, ro = tramo(T, 0.5, 1.2), S = C.GAL.sitio; X.sombra(s < TV ? 2.6 : 2.4, s < TV ? 0 : -0.6, s < TV ? 0.8 : 1.2, s < TV ? 0.2 : -1.2); C.gala({ t: s < TV ? 0.4 : 0.4 + 0.2 * (s - TV), rojo: ro, haces: 0.3 * (1 - tramo(s, 0, 0.3)) + 0.1 });
  C.numG((i) => volteo(T - 0.12 - 0.052 * i)); C.confeti(1.02, { z: 0.1, n: 260, zmax: s < TV ? 0.35 : T < 0.4 ? -1.35 : null }); C.alfombra(6, {});
  if (s < TV) {
    // el suelo de la gala, congelado
    camara(W, via(s, [[0, [-0.12, 0.62, 2.5], [-0.25, 0.44, 0.4]], [0.5, [-0.18, 0.56, 2.2], [-0.32, 0.38, 0.5], 'r'], [TV, [-0.35, 0.56, 2.1], [-0.6, 0.42, 0.4], 'r']]));
    const u = rebote(tramo(s, 0.3, 0.52)), w = s < 0.3 ? Math.sin(s * 46) * tramo(s, 0.06, 0.24) : 0, x = -0.4, z = 0.62, co = tramo(s, 0.6, TV), Q = C.palo({ x: x - 1.5 * co * co, z: z - 0.1 * co, esc: 0.5, ry: -0.9 * tramo(s, 0.62, 0.72), lado: co > 0 ? 0.12 : s > 0.5 ? 0.03 * Math.sin(s * 40) : 0, paso: s * 32, anda: co > 0 ? 1.2 : 0, abre: s < 0.52 ? 1.0 : 0.75, biz: s < 0.5 ? 0.6 : 0, cejaA: 0.2, cejaT: 0.7, bw: 0.034, bc: -0.012, mx: s > 0.42 && s < 0.62 ? 0.7 : 0, mi: u > 0.1 && s < 0.6 ? [0.26, 0.86 + 0.1 * u, 0.12] : [0.24, 0.42, 0.16], di: s < 0.6 ? [0, 1, 0] : [-0.4, 0.3, 0.8], pi: [0, 0, 1], fi: 0.3, md: s > 0.44 && s < 0.64 ? [-0.14, 0.42 + 0.1 * Math.sin(s * 44), 0.2] : [-0.24, 0.42, 0.16], dd: [0.6, 0, 0.3], fd: 0.3 });
    C.corona({ x: x + 0.62 * u, y: 0.13 + 0.03 * Math.abs(w) + 0.42 * Math.sin(u * PI3) * (1 - 0.6 * u) - 0.11 * u, z: z - 0.05 * u, rz: 0.1 * w - 1.35 * u, esc: 1.16 }); if (s > 0.44 && s < 0.9) F.humo(s, 0.44, [x + 0.12, 0.12, z + 0.05], 0.24, 6);
    C.tipo(J(GE.gozo, { x: 0.62, z: -0.1, feliz: 1, mi: [0.42, 1.72, 0.2], di: [0, 1, 0], pi: [0, 0, 1], fi: 0, md: [-0.24, 0.98, 0.32], dd: [0.9, 0.2, 0], pd: [0, 0, -1], fd: 0.4 }));
  } else {
    camara(W, camMenos(T), sacude(s, [[TM, 0.05], [TM + 0.08, 0.025]]));
    const sa = tramo(s, TV, TV + 0.2), P = sa < 1 ? vuelo([S[0] - 0.36, S[1] - 0.5, S[2] + 0.3], S, sa, 0.34) : S, tu = T < -0.3 ? 0 : T < 0 ? Math.pow(tramo(T, -0.3, 0), 2.3) : 1, gol = T > 0 ? Math.exp(-T * 11) * Math.cos(T * 44) : 0, cof = s > TV + 0.2 && s < 1.5, aj = s > 1.6 && s < m[0] - 0.12, uno = s > m[0] - 0.02 && T < -0.1;
    C.palo({ x: P[0], y: P[1], z: P[2], esc: 0.45, tumba: tu + 0.05 * gol * (T > 0 ? 1 : 0), aplasta: (T > 0 ? 1 - 0.2 * gol : sa < 1 ? 1.1 : 1 - 0.18 * Math.exp(-(s - TV - 0.2) * 12)) * (cof ? 1 - 0.1 * Math.abs(Math.sin((s - TV - 0.2) * 20)) : 1), lazo: 1, brillo: T > 0 ? 0.4 + 0.3 * Math.sin(T * 9) : 0, anda: 0, abre: T > 0 ? (T < 0.25 ? 1.2 : 1.0 * F.parpadea(T + 1.6, 0)) : cof ? 0.6 : 1, prieto: 0, mx: T > 0.3 && T < 1.0 ? 0.95 : 0, my: 0, cejaA: T > 0 ? 0.9 : uno ? 0.9 : 0.4, cejaT: 0, bw: T > 0 ? 0.05 : 0.032, bc: T > 0 ? 0.018 : 0.004, bu: 0.004, bd: cof ? 0.012 + 0.035 * Math.abs(Math.sin((s - TV - 0.2) * 20)) : 0.005,
      mi: cof ? [0.1, 0.62, 0.24] : aj ? [0.09, 0.46, 0.22] : uno ? [0.27, 0.74, 0.16] : [0.25, 0.3, 0.12], di: cof ? [-1, 0.2, 0] : aj ? [-0.8, 0.3, 0] : uno ? [0, 1, 0] : [0, -1, 0.1], pi: cof || aj ? [0, 0, -1] : [0, 0, 1], fi: uno ? [0.8, 0, 1, 1] : cof ? 0.95 : 0.5, md: aj ? [-0.09, 0.46, 0.22] : [-0.25, 0.3, 0.12], dd: aj ? [0.8, 0.3, 0] : [0, -1, 0.1], pd: aj ? [0, 0, -1] : [1, 0, 0], fd: 0.5 });
    if (T > 0) { F.humo(s, TM, [S[0] - 0.24, S[1] - 0.05, S[2] - 0.02], 0.2, 6); F.humo(s, TM, [S[0] + 0.22, S[1] - 0.05, S[2] - 0.02], 0.2, 6); X.halo({ x: S[0], y: S[1] + 0.05, z: S[2] - 0.16, esc: 0.9 + 0.5 * tramo(T, 0.4, 1.2), op: 0.75 * tramo(T, 0, 0.12), color: 0xffb0a0 }); }
  }
};

// 3 · Todo en rojo: −$92,233,720,368,547,800. Él se da cuenta · marcha atrás: el confeti vuelve al cañón, las cifras suben, la alfombra se enrolla con él dentro · la Tierra, con visera y calculadora, le pasa la factura: YOU OWE.
const E3 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, g = e.seg[0], m = g.marcas, D = e.fin - e.ini - 0.3, GE = C.GE, T = s + PRE3, A = g.ini + 0.06, TT = m[1] - 0.2, S = C.GAL.sitio;
  if (s < TT) {
    const v = tramo(s, A, TT - 0.06), re = s > A; X.sombra(3.2, 0, 1, 0); C.gala({ t: re ? 0.6 - 4 * v : 0.6 + 0.2 * s, rojo: 1, haces: 0 }); camara(W, camMenos(T), re ? [0.012 * Math.sin(s * 71), 0.01 * Math.cos(s * 83)] : sacude(s, [[0.36, 0.04]])); C.alfombra(6 * (1 - v), {});
    C.numG((i) => { const o = volteo(T - 0.12 - 0.052 * i), a = s - A - 0.12 - 0.04 * (22 - i); return a > 0 ? J(o, { y: 26 * a * a, rx: -a * 2, no: a > 0.5 ? 1 : 0 }) : o; }); C.palo({ x: S[0], y: S[1], z: S[2], esc: 0.45, tumba: 1, brillo: 0.5, abre: F.parpadea(t, 1.2), mx: s < 0.5 ? 0.6 : 0, cejaA: 0.9, bw: 0.05, bc: 0.018 });
    C.confeti(re ? (1.02 + 9 * A) * (1 - v) : 1.02 + 9 * s, { z: 0.1, n: 260 }); X.halo({ x: S[0], y: S[1] + 0.05, z: S[2] - 0.16, esc: 1.4 + 0.12 * Math.sin(s * 9), op: 0.8, color: 0xffb0a0 });
    // él, en primer término: se le va la sonrisa
    const mi_ = tramo(s, 0.16, 0.4), pe = s > 0.42, gi = re ? 14 * v * v : 0, al = re ? suave(tramo(s, A + 0.1, TT - 0.25)) : 0, X0 = 0.4, Z0 = 2.9, Y0 = -0.9; C.tipo(J(pe ? GE.pena : GE.gozo, { x: X0, y: Y0 + 0.03 * Math.sin(s * 20) * (pe ? 1 : 0), z: Z0, ry: gi, cab: [0, s < 0.16 ? 0 : s < 0.42 ? 0.5 * Math.sin(mi_ * PI3) : 0, 0], ojoG: pe ? 1.15 : 1, abre: pe ? 1.1 : 1, pup: pe ? 0.55 : 1, mx: 0, my: 0.1, bw: pe ? 0.15 : 0.4, bo: pe ? 0.02 : 0, mi: al > 0.2 ? [0.2, 0.95, 0.1] : [0.34, 1.32, 0.34], md: al > 0.2 ? [-0.2, 0.95, 0.1] : [-0.34, 1.32, 0.34], di: [-0.3, 1, 0], dd: [0.3, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.2, fd: 0.2 })); if (al > 0.02) C.rollo({ x: X0, y: Y0 + 0.02, z: Z0, ry: gi * 1.1, alto: 1.22 * al });
  } else {
    // la Tierra pasa factura
    const b = s - TT, TF = m[1] - 0.08, u = rebote(tramo(s, TF - 0.12, TF + 0.1)), en = rebote(tramo(b, 0, 0.22)); X.sombra(2.6, 0, 0.8, 0.4); C.espacio(t); camara(W, via(s, [[TT, [0.1, 1.0, 4.3], [0, 0.98, 0]], [TF, [0.05, 1.0, 4.1], [0, 0.96, 0], 'r'], [TF + 0.14, [0, 0.98, 3.9], [0, 0.93, 0], 'g'], [D, [0, 0.98, 3.7], [0, 0.92, 0], 'r']]), sacude(s, [[TF, 0.07]]));
    const P = C.tierra({ x: -0.12, y: 0.34 - 0.7 * (1 - en), z: -0.55, esc: 1.0, lado: 0.05 * Math.sin(s * 5), incl: 0.08, abre: 0.72, mx: 0.35, my: -0.35, enf: 0.3, cejaT: 0.7, cejaA: 0.1, bw: 0.13, bc: -0.03, mi: [0.5, 0.36, 1.0], di: [0, -1, 0.2], pi: [-0.4, 0, -1], fi: 0.6, md: [-0.92, 0.62, 0.5] }); const fx = lerp(0.1, -0.09, u), fy = lerp(0.2, 0.44, u), fz = lerp(0.4, 1.25, u); C.factura({ x: fx, y: fy, z: fz, rz: 0.05 - 0.02 * Math.sin(s * 6), rx: -0.06, esc: lerp(0.3, 0.92, u) }); if (u > 0.5) { const q = C.menosFac(); C.palo({ x: q.x, y: q.y, z: q.z, rx: q.rx, rz: q.rz, esc: q.esc, tumba: 1, abre: F.parpadea(s + 0.4, 0), mx: 0, cejaA: 0.8, guina: s > TF + 0.34 && s < TF + 0.52 ? 1 : 0, bw: 0.05, bc: 0.02 }); }
    const X1 = 0.62, Z1 = 0.5; C.tipo(J(GE.pena, { x: X1, y: -0.34, z: Z1, ry: -0.3, abre: 1.15, ojoG: 1.2, pup: 0.5, mx: -0.7, my: 0.1, lado: 0.03 * Math.sin(s * 30), mi: [0.2, 0.95, 0.1], md: [-0.2, 0.95, 0.1] })); C.rollo({ x: X1, y: -0.32, z: Z1, ry: 2.2, alto: 1.2 });
  }
};

// 4 · El móvil estornuda y las cifras salen volando como pelusas · $0.00: pasa una pelusa; el palito, con la maleta, se marcha · ¡ding!: PLEASE UPDATE YOUR CREDIT CARD 🙂. El hombre (y el palito) miran a cámara, muy despacio.
const E4 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, GE = C.GE, TA = R[0].ini - 0.06, TZ = m[1] - 0.04, TD = m[3] - 0.1, b = s - TA, z = s > TZ; X.sombra(2.2, 0, 0.7, 0); C.cocina({ luz: { fondo: 0x14424e } });
  camara(W, via(s, [[0, [0.05, 0.78, 2.95], [0.08, 0.62, -0.1]], [TA, [0.03, 0.78, 2.7], [0.06, 0.62, -0.1], 'r'], [TA + 0.16, [0.05, 0.8, 3.1], [0.06, 0.6, -0.1], 'g'], [TZ, [0.03, 0.78, 2.9], [0.05, 0.6, -0.1], 'r'], [TD, [0.04, 0.8, 2.75], [0.07, 0.6, -0.1], 'r'], [TD + 0.2, [0.06, 0.82, 2.82], [0.08, 0.62, -0.1], 'g'], [D, [0.08, 0.86, 2.6], [0.1, 0.64, -0.1]]]), sacude(s, [[TA, 0.09], [TD, 0.03]]));
  // el móvil: ah… ah… ¡ACHÍS!
  const ah = b < 0 ? tramo(s, 0.04, TA - 0.06) : 0, ac = b > 0 ? Math.exp(-b * 6) : 0, son = s > m[2] - 0.05 ? 1 : 0, av = rebote(tramo(s, TD, TD + 0.2)); C.movil({ x: -0.2, z: -0.05, esc: 0.64, ry: 0.12, incl: -0.24 * ah + 0.5 * ac * Math.cos(b * 14), aplasta: 1 + 0.1 * ah - 0.2 * ac * Math.cos(b * 20), lado: son ? 0.05 * Math.sin(s * 5) : 0, pant: b < 0 ? 'num' : 'cero', fallo: b > 0 ? 0.9 * (1 - tramo(b, 0.05, 0.8)) : 0.25 * ah * Math.abs(Math.sin(s * 25)), aviso: av, abre: b < 0 ? lerp(1, 0.25, ah) : z && !son ? 0.55 : 1.05 * F.parpadea(t, 0.3), prieto: b > -0.05 && b < 0.4 ? 1 : 0, risa: son ? 0.5 : 0, pup: son ? 1.25 : 0.9, cejaA: b < 0 ? 1.2 * ah : son ? 0.9 : 0.2, cejaT: son ? -0.3 : b < 0 ? -0.5 : 0, bw: b < 0 ? 0.07 + 0.03 * ah : b < 0.3 ? 0.1 : son ? 0.14 : 0.07, bu: b < 0 ? 0.03 * ah : b < 0.3 ? 0.04 : 0, bd: b < 0 ? 0.12 * ah : b < 0.3 ? 0.08 : 0.004, bc: son ? 0.06 : 0, rubor: son ? 0.8 : 0.4 * ah, mx: son ? 0.5 : 0, my: 0, mi: son ? mezcla([0.6, 0.5, 0.2], [0.42, 0.17, 0.24], av) : [0.6, 0.5, 0.2], md: son ? mezcla([-0.6, 0.5, 0.2], [-0.42, 0.21, 0.24], av) : [-0.6, 0.5, 0.2], di: son && av > 0.3 ? [-0.1, 1, 0.1] : [0, -1, 0.2], dd: son && av > 0.3 ? [0.1, 1, 0.1] : [0, -1, 0.2], fi: 0.5, fd: 0.5 });
  // las cifras, como pelusas
  if (b > 0 && b < 1.15) { C.num({ x: -0.2, y: 0.12, z: 0.1, esc: 0.09, dy: 1.1, f: (i) => { const q = (k) => 2 * K.rd(i, k) - 1, a = b * (0.8 + 0.4 * K.rd(i, 8)); return { x: 11 * q(1) * a * (1 - 0.3 * a), y: (6 + 8 * K.rd(i, 2)) * a - 7 * a * a + 0.5 * Math.sin(a * 9 + i), z: (6 + 9 * K.rd(i, 3)) * a, rx: a * 7 * q(4), ry: a * 8 * q(5), rz: a * 6 * q(6), rojo: 1, esc: 1.7 * (1 - tramo(b, 0.6, 1.1)) }; } }); F.humo(s, TA, [-0.2, 0.5, 0.2], 0.9, 14); for (let i = 0; i < 26; i++) { const a = b - 0.004 * i; if (a < 0 || a > 0.5) continue; const q = (k) => 2 * K.rd(i, k + 20) - 1; K.mete(K.AGU, -0.2 + 1.2 * q(1) * a, 0.55 + 0.7 * q(2) * a - 1.6 * a * a, 0.1 + 3 * K.rd(i, 23) * a, { esc: 0.012 + 0.012 * K.rd(i, 4), rx: PI3 / 2 }); } }
  if (z) { const u = tramo(s, TZ + 0.12, TZ + 1.25); if (u > 0 && u < 1) C.pelusa({ x: lerp(-0.72, 0.8, u), y: 0.1 + 0.1 * Math.abs(Math.sin(u * 11)), z: 0.78, rz: -u * 13, esc: 1.0 }); }
  // el palito: cae sentado, hace la maleta y se va… hasta que suena el aviso
  if (b > 0.05) { const c = tramo(b, 0.05, 0.42), P0 = vuelo([-0.2, 0.5, 0.2], [0.18, 0, 0.72], c, 0.3), an = tramo(s, TZ + 0.45, TD - 0.05), pa = s > TD; const x = P0[0] + 0.2 * an, P = C.palo({ x, y: P0[1], z: P0[2], esc: 0.3, rz: c < 1 ? -6.283 * c : 0, ry: pa ? 0 : an > 0 ? 0.8 : 0, paso: s * 15, anda: an > 0 && !pa ? 0.8 : 0, lado: an > 0 && !pa ? 0.03 * Math.sin(s * 15) : 0, abre: pa ? 0.62 * (s > TD + 0.62 && s < TD + 0.74 ? 0.1 : 1) : an > 0 ? 0.6 : 1.1, ojoG: 1, mx: pa ? (s < TD + 0.34 ? -0.8 : 0) : an > 0 ? 0.5 : -0.5, my: an > 0 && !pa ? -0.5 : 0.1, cejaA: pa ? 0 : 0.4, cejaT: pa ? 0 : -0.5, bw: 0.034, bc: pa ? -0.002 : -0.012, mi: [0.25, 0.26, 0.12], fi: 0.8, md: [-0.25, 0.3, 0.12] }), h = P.punto('mi'); if (c >= 1 && s > TZ + 0.1) C.maleta({ x: h[0] + 0.012, y: Math.max(0, h[1] - 0.112), z: h[2], esc: 0.27 * rebote(tramo(s, TZ + 0.1, TZ + 0.3)), ry: an > 0 && !pa ? 0.8 : 0 }); }
  // él: mira la pantalla, suspira… y gira la cara hacia la cámara, muy despacio
  const gi = suave(tramo(s, TD + 0.35, D - 0.28)), pes = s > D - 0.2 && s < D - 0.08; C.tipo(J(b < 0 ? GE.pena : s < TZ ? GE.ojazos : s < TD ? { abre: 1, cejaA: 0.5, cejaT: -0.4, bw: 0.16, bc: 0.05 } : GE.seco, { x: 0.46, y: -0.66, z: -0.5, ry: -0.34 * (1 - gi), cab: [0.02, lerp(-0.5, 0, gi), 0], mx: lerp(-0.75, 0, suave(tramo(s, TD + 0.5, D - 0.3))), my: lerp(-0.2, 0, gi), abre: b < 0 ? 1.1 : s < TZ ? 1.25 : s < TD ? 1 : pes ? 0.05 : lerp(0.9, 0.6, gi), mi: [0.36, 0.9, 0.2], md: b < 0 ? [-0.2, 1.3, 0.4] : [-0.36, 0.9, 0.2], dd: b < 0 ? [0.4, 1, 0] : [0, -1, 0.2], pd: [0, 0, -1], fd: 0.3 }));
};

// 5 · Pantalla para captura (la tabla va en 2D). El palito, debajo, representa cada punto: «el signo» (él), los 60 días (un taco que se deshoja) y el número de caso, pegado en la frente.
const E5 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, g = e.seg[0], m = g.marcas, D = e.fin - e.ini - 0.3, T1 = 0.2, T2 = m[1] + 0.02, T3 = m[3] - 0.1; X.sombra(2.4, 0, 0.8, 0.2); C.tablero(); camara(W, [[0.03 * Math.sin(s * 0.9), 1.42, 3.7], [0, 1.24, 0]], sacude(s, [[T2, 0.03], [T3 + 0.08, 0.03]])); const en = rebote(tramo(s, 0.02, 0.24)), f = s < T1 ? 0 : s < T2 ? 1 : s < T3 ? 2 : 3, q2 = rebote(tramo(s, T2 - 0.06, T2 + 0.12)), q3 = rebote(tramo(s, T3, T3 + 0.14)), h = 0.04 * Math.abs(Math.sin(s * 9)) * (f === 1 ? 1 : 0.3);
  const P = C.palo({ x: f === 2 ? -0.26 : -0.02, y: h - 1.0 * (1 - en), z: 0.35, esc: 0.74, lado: 0.05 * Math.sin(s * 6), ry: f === 2 ? 0.14 : 0, abre: 1.05 * F.parpadea(t, 0.5), ojoG: 1.05, risa: f === 1 ? 0.4 : 0, mx: f === 1 ? 0 : f === 2 ? 0.6 : 0, my: f === 1 ? 0.5 : f === 2 ? 0 : 0.8, biz: f === 3 ? 0.8 : 0, cejaA: 0.8, cejaT: f === 2 ? 0.3 : 0, bw: 0.045, bu: 0.004, bd: 0.012 + 0.03 * Math.abs(Math.sin(s * 14)) * (s < g.ini + g.dur ? 1 : 0), bc: 0.014, aplasta: f === 3 ? 1 - 0.14 * Math.exp(-(s - T3 - 0.1) * 11) * (s > T3 + 0.1 ? 1 : 0) : 1,
    mi: f === 1 ? [0.14, 0.42, 0.24] : f === 2 ? [0.34, 0.5, 0.16] : [0.3, 0.76, 0.16], di: f === 1 ? [-1, 0.1, -0.2] : f === 2 ? [1, 0.2, 0] : [0.1, 1, 0], pi: f === 1 ? [0, 1, 0] : [0, 0, 1], fi: f === 1 ? [0, 1, 1, 1] : f === 2 ? 0.2 : [0, 1, 1, 1], ci: [1, 0.1, 0], md: f === 1 ? [-0.14, 0.42, 0.24] : f === 3 ? [-0.3, 0.76, 0.16] : [-0.24, 0.3, 0.14], dd: f === 1 ? [1, 0.1, -0.2] : f === 3 ? [-0.1, 1, 0] : [0, -1, 0.1], pd: f === 1 ? [0, 1, 0] : [0, 0, 1], fd: f === 1 || f === 3 ? [0, 1, 1, 1] : 0.4, cd: [-1, 0.1, 0] });
  if (f === 2 || (f === 3 && s < T3 + 0.12)) C.hojas60(s - T2, { x: 0.32, y: 0.36 + 0.3 * (1 - q2), z: 0.35, rz: -0.06 + 0.02 * Math.sin(s * 9), ry: -0.14, esc: 0.98 * Math.max(0.01, q2) * (1 - tramo(s, T3, T3 + 0.12)) });
  if (f === 3) { const c = P.punto('cara'); C.caso({ x: c[0] + 0.01, y: c[1] + 0.13 + 0.9 * (1 - q3), z: c[2] + 0.075 + 0.3 * (1 - q3), rz: -0.09, esc: 0.62 }); }
};

// 6 · Enero. Debajo de la manta, un ojo; el móvil, lo más lejos posible · se abre la app: $47.12. Uf · entra él, se estira y se tumba delante: −$47.12. «HI.» · el móvil sale volando, cae en la mesa del desayuno… y empiezan a caer cifras: el fotograma 0.
const E6 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, g = e.seg[0], m = g.marcas, D = e.fin - e.ini, v = g.ini + g.dur, TA = m[1] - 0.14, TP = v + 0.06, TT = TP + 0.56, TO = TT + 0.46, TV = TO + 0.3, TC = D - 0.64, q = s - D;
  if (s < TA) {
    // la habitación
    const mi = 0.012 * Math.sin(s * 62) * (s > 0.7 ? 1.4 : 0.6); C.cuarto(); X.sombra(2.6, 0, 1, 0); camara(W, via(s, [[0, [0.05, 1.12, 4.0], [0.0, 1.0, -0.3]], [TA, [-0.08, 1.12, 3.3], [-0.12, 0.98, -0.3], 'r']])); const P = C.bulto({ x: 0.44, z: -0.4, aplasta: 1 + 0.02 * Math.sin(s * 5), guina: 1, abre: 1.22, ojoG: 1.2, pup: 0.5, mx: -0.6, my: 0.4, cejaA: 1.2, cejaT: -0.5, mano: [-0.98 + mi, 1.16, 1.05] }), h = P.punto(); C.movil({ x: h[0] - 0.03, y: h[1] - 0.24, z: h[2] - 0.04, esc: 0.5, ry: 0.3, rz: 0.04 + mi, cara: 0, brazos: 0, pant: 'saldo' });
  } else if (s < TO) {
    // la pantalla: $47.12 · y él
    const T = s - TT, tu = T < -0.24 ? 0 : T < 0 ? Math.pow(tramo(T, -0.24, 0), 2.2) : 1, gol = T > 0 ? Math.exp(-T * 11) * Math.cos(T * 44) : 0; C.cuarto(); X.sombra(1.6, 0, 0.8, 0.4); X.luz({ hemi: 0.6, sol: 1.0, solC: 0xdfe8ff, contra: 0.9, fondo: 0x0e1238, suelo: 0x141a4a, cal: [1.2, 0.2, 1.4, 1.6, 0xbfe0ff] }); camara(W, via(s, [[TA, [0.02, 1.2, 2.7], [0, 1.18, 0]], [TP, [0, 1.2, 2.12], [0, 1.19, 0]], [TT, [0, 1.2, 2.08], [0, 1.19, 0], 'r'], [TO, [0, 1.2, 2.0], [0, 1.19, 0], 'r']]), sacude(s, [[TT, 0.03]]));
    const mi = 0.004 * Math.sin(s * 60); C.movil({ x: mi, y: 0.12, z: 0, esc: 1.12, cara: 0, brazos: 0, pant: T > 0.1 ? 'rojo' : 'saldo' }); const E = 0.166, AN = C.rot('sal', '$47.12', {}).an, u = rebote(tramo(s, m[1] - 0.02, m[1] + 0.2)), tt = AN + 0.82, xm = (-tt / 2 + 0.36) * E, xs = (-tt / 2 + 0.82 + AN / 2) * E, y0 = 1.12; C.rot('sal', '$47.12', { x: xs + mi, y: y0, z: 0.12, esc: E, f: (i) => { const o = volteo(T - 0.1 - 0.05 * i); return Object.assign({}, o, { mat: o.rojo ? C.ROJO : C.ORO, esc: (o.esc || 1) * u, no: u < 0.02 ? 1 : 0 }); } });
    // la mano que sujeta el móvil
    if (s > TP) { const en = suave(tramo(s, TP, TP + 0.24)), x = lerp(0.62, xm, en), es = s > TP + 0.24 && T < -0.24 ? 1 : 0, P = C.palo({ x: x + mi, y: y0 + (0.4065 - 0.1094) * E * (T > -0.3 ? tramo(T, -0.3, -0.1) : 0), z: 0.135 + (en < 1 ? 0.07 : 0), esc: E, tumba: tu + 0.05 * gol, aplasta: (es ? 1 + 0.13 * Math.sin(tramo(s, TP + 0.24, TT - 0.24) * PI3) : 1) * (T > 0 ? 1 - 0.18 * gol : 1), ry: en < 1 ? -0.8 : 0, paso: s * 30, anda: en < 1 ? 1.1 : 0, abre: es ? 0.3 : T > 0 ? 1.0 : 1, mx: T > 0 ? 0 : -0.3, cejaA: T > 0 ? 0.9 : 0.4, bw: es ? 0.03 : 0.05, bd: es ? 0.05 : 0.004, bu: es ? 0.02 : 0.004, bc: 0.02, mi: es ? [0.24, 0.98, 0.06] : [0.24, 0.34, 0.14], md: es ? [-0.24, 0.98, 0.06] : [-0.24, 0.34, 0.14], di: es ? [0.2, 1, 0] : [0, -1, 0.1], dd: es ? [-0.2, 1, 0] : [0, -1, 0.1], pi: [0, 0, 1], pd: [0, 0, 1] }), hi = rebote(tramo(T, 0.12, 0.28)); if (hi > 0.02) C.cartel('HI.', { x: xm + 0.02, y: y0 + 0.13, z: 0.17, rz: 0.06 * Math.sin(s * 12), esc: 0.3 * hi }); if (T > 0) F.chispas(s, TT, [xm, y0 + 0.1, 0.2], 0.2, 12); }
  } else if (s < TV) {
    // el ojo
    const u = tramo(s, TO, TO + 0.1); C.cuarto(); X.sombra(1.6, 0, 0.8, 0.4); X.luz({ hemi: 0.5, sol: 0.7, solC: 0xffc0c0, contra: 0.9, fondo: 0x0e1238, suelo: 0x141a4a, cal: [1.8, 0.1, 0.8, 1.4, 0xff5a50] }); camara(W, [[0.02, 0.7, 1.75 - 0.3 * u], [-0.1, 0.6, 0.2]], [0.02 * Math.sin(s * 90), 0.02 * Math.cos(s * 77)]); C.bulto({ x: 0, z: -0.4, guina: 0, abre: 1.3, ojoG: lerp(1.2, 1.5, u), pup: lerp(0.6, 0.18, u), mx: -0.1, my: 0, cejaA: 1.6, cejaT: -0.5, aplasta: 1 + 0.12 * u, mano: [-1.3, 0.4, 0.6] });
  } else {
    // el móvil, por los aires, hasta la mesa del desayuno
    const u = tramo(s, TV, TC), w = s - TC, cam = s < TC ? mezcla2([[0, 1.5, 3.0], [0, 1.45, -0.2]], CAM0, suave(tramo(s, TV + 0.08, TC + 0.05))) : CAM0; X.sombra(1.9, 0, 0.4, 0.2); mesa0(C, K, q); camara(W, cam, sacude(s, [[TC, 0.06], [D - 0.05, 0.05]])); const M = MOVIL0, bo = w > 0 ? 0.1 * Math.exp(-w * 7) * Math.abs(Math.sin(w * 17)) : 0; if (s < TC) { const P = vuelo([-0.5, 1.9, 1.3], [M.x, M.y, M.z], u, 0.3); C.movil(J(M, { x: P[0], y: P[1], z: P[2], rx: lerp(5, M.rx, u) + 6.283 * (1 - u), rz: lerp(4, M.rz, u), pant: 'rojo' })); } else { C.movil(J(M, { y: M.y + bo, rx: M.rx + 0.8 * bo, pant: w < 0.3 ? 'rojo' : 'saldo' })); F.humo(s, TC, [M.x, 0.03, M.z + 0.2], 0.4, 8); }
  }
};

// ——— efectos de sonido: los golpes, justo antes de la palabra o en los huecos; todos salen de las marcas (las mismas cuentas que en las escenas) ———
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, D: e.fin - e.ini - 0.3, F: e.fin - e.ini, M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res), ini: e.seg[0].ini, v: e.seg[0].ini + e.seg[0].dur })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { pon(0, 0.0, 'men-fila1', 0.17); pon(0, 0.24, 'men-fila2', 0.3); pon(0, 0.62, 'men-asoma', 0.05); pon(0, 0.83, 'men-plop', 0.1); pon(0, 1.03, 'men-patitas', 0.16); pon(0, 1.36, 'men-ahem1', 0.16); pon(0, 1.6, 'men-chof', 0.46); pon(0, 1.82, 'men-ventosa', 0.08); pon(0, 2.42, 'men-boing', 0.05); pon(0, 2.72, 'men-corcho', 0.36); pon(0, 2.98, 'men-coscorron', 0.12); pon(0, 3.0, 'men-micros', 0.1); pon(0, 3.24, 'men-fotos', 0.2); }
  { const { M: m, D } = a[1], TK = 0.46, TN = m[1] + 0.02, TG = m[2] - 0.2, TF = TG + 0.62, TB2 = TF + 0.36, TL = D - 0.24; pon(1, 0, 'whoosh', 0.22); pon(1, TK - 0.01, 'men-golpazo', 0.5); pon(1, TK + 0.07, 'men-grito-sube', 0.055); pon(1, TK + 0.7, 'men-paraca', 0.24); pon(1, TN - 0.37, 'men-periodico', 0.34); pon(1, TG, 'men-gala', 0.08); pon(1, TG + 0.22, 'men-ahem2', 0.055); pon(1, TF - 0.12, 'men-sacudida', 0.11); pon(1, TB2, 'men-ahem3', 0.09); pon(1, TL - 0.01, 'men-corona', 0.34); }
  { const { M: m } = a[2], TV = 0.98, TM = m[1] - 0.07; pon(2, 0, 'men-para', 0.34); pon(2, 0.07, 'men-corona-mueve', 0.3); pon(2, 0.5, 'men-palmadas', 0.26); pon(2, 0.62, 'men-patitas', 0.26); pon(2, TV + 0.06, 'men-sube', 0.24); pon(2, TV + 0.16, 'men-ahem', 0.32); pon(2, TM - 0.01, 'men-barra', 0.47); pon(2, TM + 0.12, 'men-rojo', 0.3); }
  { const { M: m, ini } = a[3], A = ini + 0.06, TT = m[1] - 0.2; pon(3, 0.28, 'men-dun', 0.34); pon(3, A, 'men-rebobina', 0.09, TT); pon(3, TT - 0.04, 'whoosh', 0.2); pon(3, m[1] - 0.29, 'men-factura', 0.21); }
  { const { M: m, R, D } = a[4], TA = R[0].ini - 0.06, TZ = m[1] - 0.04, TD = m[3] - 0.1; pon(4, 0.02, 'men-ah', 0.2); pon(4, TA - 0.01, 'men-achis', 0.4); pon(4, TZ + 0.12, 'men-maleta', 0.08); pon(4, TZ + 0.24, 'men-grillo', 0.14, m[2] - 0.02); pon(4, TZ + 0.5, 'men-paseo', 0.12, TD); pon(4, TD, 'men-aviso', 0.13); pon(4, D - 0.21, 'men-parpadeo', 0.24); }
  { const { M: m } = a[5]; pon(5, 0, 'men-tabla', 0.28); [0.16, 0.34, 0.52].forEach(x => pon(5, x, 'pop', 0.06)); pon(5, m[1] + 0.01, 'men-taco', 0.16); pon(5, m[3] - 0.03, 'men-pegatina', 0.24); }
  { const { M: m, v, F } = a[6], TA = m[1] - 0.14, TP = v + 0.06, TT = TP + 0.56, TO = TT + 0.46, TV = TO + 0.3, TC = F - 0.64; pon(6, 0, 'whoosh', 0.16); pon(6, 0.02, 'men-corazon', 0.34, TA); pon(6, TA + 0.02, 'men-abre', 0.1); pon(6, v - 0.02, 'men-uf', 0.24); pon(6, TP + 0.02, 'men-patitas', 0.26); pon(6, TP + 0.23, 'men-bostezo', 0.24); pon(6, TT - 0.01, 'men-barrita', 0.4); pon(6, TT + 0.1, 'men-rojo', 0.2, TO); pon(6, TT + 0.15, 'men-hi', 0.34); pon(6, TO, 'men-grito', 0.34); pon(6, TV - 0.03, 'whoosh', 0.3); pon(6, TC - 0.01, 'men-movil-cae', 0.4); pon(6, F - 0.19, 'men-fila0', 0.3); }
  return g;
};

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar(); W.F.empieza(); W.V.empieza(); W.G.empieza(); W.MNS.empieza(t); [E0, E1, E2, E3, E4, E5, E6][k](t, s, e, W, X, W.F, W.MNS, W.G, W.V); W.MNS.acaba(); W.G.acaba(); W.V.acaba(); W.F.acaba(); X.cierra();
};

const pildoras = { 'en-minus-sign': pildora3d({ slug: 'en-minus-sign', cuenta: 'en', voz: VOZ_ELEVEN,
  T: { en: { titulo: 'The richest man on Earth? Check the sign', guion: GUION } },
  fijo: () => '<div class="hud i fmt">TRUE STORY</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
  cssExtra: CSS, scriptExtra: 'const SIN_TABLERO = 1, PI3 = Math.PI;\n' + PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + VIV.SCRIPT + '\n' + GEM.SCRIPT + '\n' + CAR.SCRIPT + '\n' + MNS.SCRIPT + '\n' + COMUN + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ["E5", E5], ["E6", E6]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
  escenas: ESCENAS, tres: TRES, golpes, cola: 2.3, corte2d: 'seco', sonidos: { escena: null }, pausas: { 2: { dur: 1.5 }, 3: { dur: 0.9 } }, texto: { en: TEXTO } }) };
module.exports = { pildoras, GUION, PALABRAS };
