// Formato extenso (≈38 s) · @finanziapp (EE. UU.), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js + _vivos3d.js + _gemelos3d.js + _cara3d.js + _bote3d.js). Sale el martes 12-ene-2027, 11:00 de Nueva York.
// en-three-pennies · «Somebody paid eight hundred thousand dollars for three pennies.» HISTORIA REAL + LEY NUEVA. Guion, fuentes, cuentas y portada: guiones/2027-01-en-three-pennies.md.
// Voz: VOZ_ELEVEN (Jon), sin tocar sus ajustes; tomas grabadas el 25-dic-2026. Los tres últimos centavos (duques que se despiden) y el bote de pepinillos que se cree rico: _bote3d.js.
//
// Fuentes (leídas el 25-dic-2026):
// - ABC News, 15-12-2025: «the final set, No. 232, sold for $800,000, as it included the very last circulating pennies from Philadelphia and Denver and the final gold omega penny».
// - Common Cents Act (H.R. 10167, texto aprobado), art. 3(a): «may, if exact change cannot be provided at that time of such transaction, round the covered amount» · 1, 2, 6 y 7 «may be rounded down» · 3, 4, 8 y 9 «may be rounded up» · 3(d): no vale para tarjeta, cheque ni transferencia · 3(e): no obliga a nadie · 3(f): «the total transaction amount, including taxes».
// - Mayer Brown, 24-11-2026: firmada el 20-11-2026; «immediately establishes a federal framework for cash rounding».
// - Es «can», no «have to». No son «the last pennies ever made». Ni nombres de políticos, ni la casa de subastas. «Still one cent» habla de su valor como dinero: no se dice que no pueda haber ninguno raro.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), VIV = require('./_vivos3d'), GEM = require('./_gemelos3d'), CAR = require('./_cara3d'), JAR = require('./_bote3d');

// ═══ LA TABLA DEL REDONDEO ═══ Todo lo que sale en ella se cambia aquí, y en ningún otro sitio (revisar el 5-ene-2027 si hay guía nueva del Tesoro o de la Reserva Federal).
const TABLA = {
  titulo: 'PAYING CASH?', sub: 'IF THEY CAN’T MAKE CHANGE:',
  baja: { rot: '↓ DOWN', filas: [['.01 .02', '.00'], ['.06 .07', '.05']] },
  sube: { rot: '↑ UP', filas: [['.03 .04', '.05'], ['.08 .09', '.10']] },
  pie: ['Total with tax · Card or app: exact', 'Common Cents Act, signed Nov. 20, 2026']
};

// ——— cuentas ———
const redondea = (c) => { const u = c % 10; return c + ({ 1: -1, 2: -2, 6: -1, 7: -2, 3: 2, 4: 1, 8: 2, 9: 1 }[u] || 0); }, dolar = (c) => (c / 100).toFixed(2);
cuadra('4.137 centavos', dolar(4137), '41.37');
cuadra('$41.37 en metálico', dolar(redondea(4137)), '41.35');
cuadra('$4.62 y $4.63 en metálico', [dolar(redondea(462)), dolar(redondea(463))].join(), '4.60,4.65');
cuadra('la tabla dice lo mismo que la ley', [...TABLA.baja.filas, ...TABLA.sube.filas].flatMap(([a, b]) => a.split(' ').map(x => dolar(redondea(Math.round(+('0' + x) * 100))) === (+('0' + b)).toFixed(2))).every(Boolean), true);
cuadra('martes 12/1/2027', new Date(Date.UTC(2027, 0, 12)).getUTCDay(), 2);

const TEXTO = `Somebody paid $800,000 for three pennies. So… your jar? 🫙

TRUE STORY. In December 2025, the last set of pennies struck before the Mint stopped making them for circulation went to auction: one from Philadelphia, one from Denver and one in 24-karat gold. It sold for $800,000. (The buyer also got the three dies that struck them.)

The ones in your jar are still worth one cent each. 🪙 What’s new is how you spend without them.

🧾 THE COMMON CENTS ACT (federal, signed Nov. 20, 2026)
Paying cash, and the store can’t make exact change? It can round your total:
⬇️ Ends in 1, 2, 6 or 7: down
⬆️ Ends in 3, 4, 8 or 9: up

GOOD TO KNOW
→ “Can,” not “must.” And only if they can’t give exact change. Pennies are still legal money.
→ They round the total, tax included. Not each item.
→ Cards, apps, checks and gift cards: exact, to the penny.
→ A total of 1¢ or 2¢ can go up to 5¢.
→ Get paid in cash? Your employer can only round your pay up.

THE 2¢ TRICK
$4.62 in cash → $4.60. You save 2¢.
$4.63 in cash → $4.65. By card, $4.63. You save 2¢.

(The Mint can still make pennies for collectors. That’s why we say the last ones “before the Mint pulled the plug,” not the last ones ever.)

How many do you think are in yours? 👇
Send this to whoever has the jar.

Sources: Common Cents Act (H.R. 10167), secs. 2 and 3; ABC News, NBC and Boston.com (Dec. 2025); Mayer Brown (Nov. 24, 2026).
Educational only, not financial or legal advice.

#truestory #pennies #coins #personalfinance`;

const GUION = [
  [0, 'Somebody paid §*{{$800,000|eight hundred thousand dollars}}* §for *{{3 pennies|three pennies}}*.'],
  [1, 'They were §the *last ones made* §before the Mint §*pulled the plug*. §One’s *solid gold*. §The ones in *your jar*? §Still *one cent*. §*Each*.'],
  [2, 'But stores §are *running out*, §so there’s a *new federal law*. §If they §*can’t make change*, §they *can round* §your *cash total*. §Ends in {{1, 2, 6 or 7|one, two, six or seven}}? §*Down*. §{{3, 4, 8 or 9|Three, four, eight or nine}}? §*Up*.'],
  [3, 'Cards §still pay *to the penny*. §So if it ends in *{{2|two}}*, §pay *cash*. §If it ends in *{{3|three}}*, §use a *card*.'],
  [4, 'You just saved §*two cents*. §*You’re welcome*.'],
  [5, 'Send this §to whoever §has *the jar*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 80 y 120 palabras', PALABRAS >= 80 && PALABRAS <= 120, true);
cuadra('texto: 1.900 caracteres como mucho', TEXTO.length <= 1900, true);
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .rt { position: absolute; left: 50%; top: 1375px; padding: 4px 38px 12px; border-radius: 22px; background: #ffd45e; border: 9px solid #141b2c; color: #141b2c; font-size: 104px; line-height: 1.08; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; box-shadow: 0 12px 44px rgba(0,0,0,.45); }
  .boc { position: absolute; left: 50%; top: 480px; background: #fff; border: 9px solid #141b2c; border-radius: 50px; padding: 6px 40px 16px; color: #141b2c; font-size: 104px; line-height: 1.04; font-weight: 900; letter-spacing: -.03em; white-space: nowrap; text-align: center; opacity: 0; box-shadow: 0 10px 34px rgba(0,0,0,.35); --x: 50%; }
  .boc::after { content: ''; position: absolute; left: var(--x); bottom: -30px; width: 42px; height: 42px; background: inherit; border-right: 9px solid #141b2c; border-bottom: 9px solid #141b2c; transform: translateX(-50%) skewX(12deg) rotate(45deg); border-radius: 0 0 10px 0; }
  .boc.p { font-size: 78px; border-width: 8px; padding: 4px 32px 14px; }
`;
const T5 = 'translateX(-50%)', caj = (cls, txt, st, dt) => `<div class="${cls}" data-t="${dt == null ? T5 : dt}"${st ? ` style="${st}"` : ''}>${txt}</div>`;
const NADA = { html: () => '', anim: function () {} };
const ESCENAS = [
  // 0 · Gancho
  { html: () => caj('rt', 'FOR 3 PENNIES') + caj('boc', 'I’M RICH.'), anim: function (s, e, el) { pop(el.querySelector('.rt'), s, 0.4, 1.2, -1.5); pop(el.querySelector('.boc'), s, 2.5, 99, -2); } },
  // 1 · Las últimas y el tasador
  { html: () => caj('boc b1', 'I’M RICH.') + caj('boc p b2', 'I’M RICH!') + caj('boc p b3', 'I’M… RICH?'), anim: function (s, e, el) { const m = e.seg[0].marcas, q = (c) => el.querySelector(c); if (s < 0.5) { el.style.opacity = 1; const b = q('.b1'); b.style.opacity = s < 0.46 ? 1 : 0; b.style.transform = b.dataset.t + ' rotate(-2deg)'; } else q('.b1').style.opacity = 0; pop(q('.b2'), s, m[4] - 0.14, m[5] - 0.2, 2); pop(q('.b3'), s, m[5] + 0.12, m[6] + 0.26, -2); } },
  NADA, NADA,
  // 4 · La despedida
  { html: () => caj('boc p b1', 'SO LONG!', 'left:300px;top:520px;--x:34%') + caj('rt ah', 'YOU SAVED:', 'top:1318px;font-size:70px;border-width:7px') + caj('boc b2', 'I’M RICH.'), anim: function (s, e, el) { const m = e.seg[0].marcas, q = (c) => el.querySelector(c); pop(q('.b1'), s, 0.12, 0.98, -3); pop(q('.ah'), s, m[0] - 0.02, m[1] + 0.22, -1.5); pop(q('.b2'), s, m[1] + 0.42, 99, -2); } },
  // 5 · Envío y bucle
  { html: () => caj('boc b2', 'I’M RICH.'), anim: function (s, e, el) { const b = el.querySelector('.b2'); el.style.opacity = 1; b.style.opacity = s < 0.5 ? 1 : 0; b.style.transform = b.dataset.t + ' rotate(-2deg)'; } }
];

// ——— piezas comunes de las escenas (página): el fotograma 0 (y el último), los planos que siguen de una escena a la siguiente ———
const COMUN = `
const J = (...a) => Object.assign({}, ...a), lim2 = (v, a, b) => Math.max(a, Math.min(b, v)), RICO = 'I’M RICH.';
const vuelo = (A, C, u, h) => [A[0] + (C[0] - A[0]) * u, A[1] + (C[1] - A[1]) * u + 4 * h * u * (1 - u), A[2] + (C[2] - A[2]) * u], mezcla2 = (P, Q, u) => P.map((v, i) => mezcla(v, Q[i], u));
function pop(el, s, a, b, rz) { if (s < a || s > b) { el.style.opacity = 0; return; } const u = rebote(tramo(s, a, a + 0.16)), f = 1 - tramo(s, b - 0.07, b); el.style.opacity = Math.min(1, tramo(s, a, a + 0.04)) * f; el.style.transform = (el.dataset.t || '') + ' rotate(' + (rz || 0) + 'deg) scale(' + (0.55 + 0.45 * u).toFixed(3) + ')'; }
// saludo real: la mano arriba, girando la muñeca
const REAL = (t, i) => ({ mi: [0.38, 0.62 + 0.02 * Math.sin(t * 7 + i), 0.14], di: [0.2 + 0.28 * Math.sin(t * 7 + i * 1.3), 1, 0.05], pi: [0.5 * Math.cos(t * 7 + i * 1.3), 0, 1], fi: 0.06 });
// la tele: los tres duques bajan en sus cojines. q = 0 es el fotograma 0; el mazo cae en q = 0,28
const CAM0 = [[0, 1.4, 4.86], [0, 1.2, 0]], TMZ = 0.28;
function tele0(C, K, X, F, W, q, o) { o = o || {}; const b = q - TMZ, go = b > 0 ? Math.exp(-b * 7) * Math.cos(b * 30) : 0, t = q + 20; C.salon(); X.sombra(2.2, 0, 1.0, 0.4); C.tele({ t, luz: 1, telon: suave(tramo(q, -1.3, -0.84)), rotulo: o.rotulo == null ? 1 - suave(tramo(b, 0, 0.12)) : o.rotulo });
  if (q > -1.28) [0, 1, 2].forEach(i => { const ba = suave(tramo(q, -1.12 + 0.08 * i, 0.22 + 0.03 * i)), x = (i - 1) * 0.655, y = 1.13 + 0.6 * (1 - ba) + 0.012 * Math.sin(t * 3 + i) - 0.05 * go + (b > 0 && b < 0.4 ? 0.16 * Math.sin(tramo(b, 0.02 + 0.03 * i, 0.3 + 0.03 * i) * PI3) : 0), su = b > 0.02 && b < 0.34; C.cojin(i, { x, y: y - (b > 0 ? 0.12 * Math.sin(tramo(b, 0.04, 0.3) * PI3) : 0), z: -0.36, rz: 0.025 * Math.sin(t * 2.2 + i * 2), hondo: su ? 0 : 0.6, cuerda: Math.max(0.05, 2.36 - y) });
    C.moneda(i, J({ t: t + i, x, y, z: -0.33, sent: 1, rz: 0.03 * Math.sin(t * 2.2 + i * 2), abre: su ? 1.35 : (i === 2 ? 0.62 : 0.86) * K.parpadea(t, i * 0.7 + 0.4), mx: su ? 0 : 0.25 * Math.sin(t * 1.3 + i), my: su ? 0.4 : 0.05, cejaA: su ? 1.2 : 0.5, bw: su ? 0.045 : 0.07, bu: su ? 0.02 : 0.004, bd: su ? 0.045 : 0.012, bc: su ? 0 : 0.034, brillo: 0.6, so: su && i !== 2 ? 0.45 * Math.sin(tramo(b, 0.02, 0.34) * PI3) : 0, md: [-0.24, 0.1, 0.2], fd: 0.4 }, su ? {} : REAL(t, i))); });
  // delante, de espaldas, algo de cristal se está incorporando
  const su = suave(tramo(q, -0.7, 0.35)); C.bote({ t, x: 0.5, y: -1.56 + 0.42 * su - 0.03 * go, z: 1.95, ry: PI3, rz: -0.05 + 0.05 * su, tele: 1, pies: 0, tapaR: 0.05 * Math.sin(t * 2), manos: 0 }); }
// el bote en su nevera, con las gafas puestas: «I'M RICH.» (sigue al principio de la escena 1). a = segundos desde que caen las gafas
function rico(C, K, X, F, W, a, t) { C.nevera(); X.sombra(1.9, 0, 0.8, 0); const u = rebote(tramo(a, 0, 0.14)), g = a > 0 ? Math.exp(-a * 8) * Math.cos(a * 34) : 0; C.bote({ t, cuenta: 1, tele: 1, gafas: a < 0 ? Math.pow(tramo(a, -0.2, 0), 2) : 1, aplasta: 1 - 0.05 * g, bw: 0.15 * u + 0.05, bc: 0.075, bd: 0.012 + 0.03 * u, bt: 0.7, tapaR: -0.22 * u, lado: 0.07 * u * Math.sin(a * 5 + 0.6), cejaA: 0.9, mi: mezcla([0.44, 0.24, 0.5], [0.56, 0.9, 0.34], u), di: a > 0 ? [-0.3, 0.95, 0.1] : [-0.4, 0.4, -0.6], pi: a > 0 ? [-0.6, 0, 1] : [-1, 0, 0], fi: a > 0 ? [0, 0, 0.95, 0.95] : 0.9, md: mezcla([-0.56, 0.32, 0.22], [-0.6, 0.62, 0.28], u), dd: [0.8, 0.3, 0.3], pd: [0.3, 0, -1], fd: 0.9 }); }
// el abrazo: el bote, con sus dos centavos (sigue al principio de la escena 5). a = segundos desde que los coge
function abrazo(C, K, X, F, W, a, t) { const u = rebote(tramo(a, -0.05, 0.16)), me = 0.05 * Math.sin(a * 5.2) * Math.min(1, Math.max(0, a) * 3); C.nevera({ hemi: 0.6, sol: 1.0, cal: [1.2, 0, 1.9, 1.6, 0xffd8a0] }); X.sombra(1.9, 0, 0.8, 0.1); C.haz(0, { x: 0, y: 2.1, z: -0.5, an: 2.7, al: 5.0, op: 0.5 }); camara(W, via(a, [[-0.05, [0, 1.0, 3.5], [0, 0.84, 0]], [0.2, [0, 0.98, 3.2], [0, 0.84, 0], 'g'], [1.4, [0, 0.98, 2.95], [0, 0.86, 0], 'r']]));
  C.bote({ t, cuenta: 1, lado: me, feliz: 1, llora: 1, bw: 0.12 * u + 0.02, bc: 0.07, bd: 0.02, bt: 0.5, cejaA: 0.7, cejaT: -0.8, tapaR: 0.06, mi: [0.44, 0.13, 0.8], di: [-0.95, 0.12, 0.05], pi: [0.1, 0.9, -0.3], fi: 0.25, ci: [1, -0.2, 0.4], md: [-0.44, 0.13, 0.8], dd: [0.95, 0.12, 0.05], pd: [-0.1, 0.9, -0.3], fd: 0.25, cd: [-1, -0.2, 0.4] });
  [3, 4].forEach((n, i) => { const k = i ? 1 : -1; C.moneda(n, { t: t + n, x: k * 0.21 + me * 0.4, y: 0.13 + 0.015 * Math.sin(a * 7 + i), z: 0.66, esc: 0.68, rz: -k * 0.12 + me, feliz: 1, bw: 0.07, bc: 0.04, bd: 0.01, cejaT: -0.5, cejaA: 0.5, rubor: 0.9, manos: 0, piernas: 0.1 }); }); }
`;
// 0 · Gancho. En la tele, tres centavos con cara de duques bajan en cojines de terciopelo · 0,28 ¡MAZO! (antes de la primera palabra): $800,000 FOR 3 PENNIES · contraplano: el bote de encima de la nevera, con telarañas y un ojo ya abierto, se mira la barriga · cuenta con los dedos, se le acaban; rotulador en el cristal: ×4,137 · le caen del cielo unas gafas de sol: I'M RICH.
const E0 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, D = e.fin - e.ini - 0.3, TC = 1.2, TF = 1.5, TR = 1.86, TG = 2.44, b = s - TMZ;
  if (s < TC) {
    camara(W, via(s, [[0, CAM0[0], CAM0[1]], [TMZ - 0.01, [0, 1.4, 4.8], [0, 1.2, 0], 'r'], [TMZ + 0.12, [0, 1.36, 4.95], [0, 1.12, 0], 'g'], [TC, [0, 1.38, 4.55], [0, 1.14, 0], 'r']]), sacude(s, [[TMZ, 0.11], [TMZ + 0.13, 0.05]])); tele0(C, K, X, F, W, s);
    const ma = b < 0 ? Math.pow(1 - tramo(s, 0.02, TMZ), 0.8) : 0.3 * Math.sin(Math.min(1, b / 0.2) * PI3) + 1.2 * suave(tramo(b, 0.3, 0.6)); if (ma < 1.15 || b < 0.2) C.mazoTV({ x: 0.74 + 0.36 * ma, y: 0.92 + 0.95 * ma, z: 1.15, rz: -0.95 * ma, ry: 0.1, esc: 0.86 }); if (b >= 0) { F.humo(s, TMZ, [0.6, 0.62, 1.2, 1], 0.9, 12); F.chispas(s, TMZ, [0.5, 0.75, 1.2], 1.9, 22); }
    if (b > -0.06) X.cae('och', '$800,000', s, TMZ, { px: 540, py: 1235, d: 3.4, alto: 206, max: 955, rx: -0.05, rz: -0.02, mat: C.ROJO }); return;
  }
  if (s >= TG - 0.2) { camara(W, via(s, [[TG - 0.2, [0.03, 0.92, 3.05], [0.02, 0.8, 0]], [TG, [0.02, 0.94, 2.95], [0.01, 0.83, 0], 'r'], [TG + 0.14, [0, 0.95, 2.74], [0, 0.86, 0], 'g'], [D + 0.6, [0, 0.95, 2.6], [0, 0.88, 0], 'r']]), sacude(s, [[TG, 0.03]])); rico(C, K, X, F, W, s - TG, t); return; }
  // el bote despierta
  const a = s - TC, ab = tramo(a, 0.2, 0.3), co = suave(tramo(s, TF - 0.08, TF + 0.06)) * (1 - suave(tramo(s, TR - 0.12, TR))), es = tramo(s, TR + 0.02, TR + 0.36), nd = Math.floor(tramo(s, TF, TR - 0.1) * 5.99); C.nevera(); X.sombra(1.9, 0, 0.8, 0);
  camara(W, via(s, [[TC, [0.05, 0.9, 3.5], [0.03, 0.76, 0]], [TC + 0.26, [0.03, 0.92, 3.2], [0.02, 0.78, 0], 'g'], [TG - 0.2, [0.03, 0.92, 3.05], [0.02, 0.8, 0], 'r']]));
  const ra = suave(tramo(s, TR - 0.12, TR + 0.02)), mR = [lerp(-0.26, 0.42, es), 0.2 + 0.02 * Math.sin(s * 60) * (es > 0 && es < 1 ? 1 : 0), 0.62], ALZ = [0.5, 0.86, 0.42], ALD = [-0.5, 0.86, 0.42];
  C.bote({ t, telas: 1 - tramo(s, TF - 0.04, TF + 0.06), guina: ab < 0.5 ? 1 : 0, tele: 1, my: co > 0.5 ? 0.1 : es > 0 ? -0.85 : -0.9, mx: es > 0 ? -0.5 + es : co > 0.5 ? 0.6 * Math.sin(s * 16) : 0, abre: 1.05, cejaA: 0.7, cejaT: 0.1, bw: es > 0 ? 0.06 : 0.07, bc: es > 0 ? 0.02 : 0.03, bu: 0.01, bd: co > 0.5 ? 0.03 : 0.012, bl: es > 0 ? 0.9 : 0, lado: 0.03 * Math.sin(s * 9) * co, aplasta: 1 + 0.03 * Math.exp(-a * 8) * Math.cos(a * 30), cuenta: es, rotu: ra > 0.4 ? 1 : 0,
    mi: ra > 0 ? mezcla(ALZ, mR, ra) : mezcla([0.3, 0.42, 0.6], ALZ, co), di: ra > 0.4 ? [-0.5, 0.45, -0.5] : co > 0.4 ? [0, 1, 0] : [-0.9, 0.2, 0], pi: ra > 0.4 ? [-1, 0, 0] : co > 0.4 ? [0, 0, 1] : [0, 0, -1], fi: ra > 0.4 ? 0.9 : co > 0.4 ? [nd > 4 ? 0 : 1, nd > 0 ? 0 : 1, nd > 1 ? 0 : 1, nd > 2 ? 0 : 1] : 0.15, md: mezcla([-0.56, 0.32, 0.22], ALD, co * (1 - ra)), dd: co > 0.4 ? [0, 1, 0] : [-0.05, -1, 0.1], pd: co > 0.4 ? [0, 0, 1] : [1, 0, 0], fd: co > 0.4 ? 0 : 0.35 });
  F.humo(s, TC + 0.06, [0, 0.05, 0.5, 1], 0.4, 7);
};

// 1 · LAS ÚLTIMAS. (1,25 s sin voz) La última prensa de la fábrica de moneda estampa la última y las tres posan con sus maletas · alguien tira del ENCHUFE, literal: la máquina se duerme y ellas se quitan el sombrero · en la oscuridad, la de oro macizo se enciende sola · corte: el bote en la mesa del tasador, de balneario: NOPE. NOPE. NOPE.
const E1 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, F0 = ESC[1].ini - ESC[0].ini, TA = 0.46, TP = 0.76, TQ = m[1] - 0.12, TY = m[2] + 0.06, TD = TY + 0.2, TO = m[3] + 0.24, TT = m[4] - 0.2, N1 = m[5] - 0.2, N2 = m[6] - 0.2, N3 = m[6] + 0.3;
  if (s < TA) { camara(W, via(s, [[0, [0, 0.95, 2.64], [0, 0.88, 0]], [TA, [0, 0.95, 2.56], [0, 0.88, 0], 'r']])); rico(C, K, X, F, W, F0 + s - 2.44, t); return; }
  const SEP = 0.52, ES = 0.78;
  if (s < TQ) {
    // sale la última
    const a = s - TP, go = a < 0 ? 0 : Math.exp(-a * 7), pi = s < TP ? tramo(s, TP - 0.1, TP) : 1 - suave(tramo(s, TP + 0.08, TP + 0.36)), sa = tramo(s, TP + 0.14, TP + 0.62), mir = suave(tramo(s, m[1] - 0.44, m[1] - 0.2)); C.fabrica({ luz: 1 }); X.sombra(2.5, 0, 1.0, 1.0); camara(W, via(s, [[TA, [0, 1.42, 5.1], [0, 1.24, 0]], [TP, [0, 1.38, 4.9], [0, 1.2, 0], 'r'], [m[0], [0, 1.2, 4.6], [0, 1.08, 0.3], 's'], [TQ, [0, 1.16, 4.4], [0, 1.06, 0.3], 'r']]), sacude(s, [[TP, 0.08]])); C.cartelT('lst', 'LAST SHIFT', { x: 0.06, y: 2.84, z: -0.2, w: 1.16, h: 0.3 });
    C.prensa({ t, golpe: pi, vida: 1, giro: s * 5, cara: { prieto: a > -0.05 && a < 0.2 ? 1 : 0, my: -0.8, mx: 0.1, abre: 0.85, bc: 0.06, bw: 0.19, cejaT: -0.6, cejaA: 0.5 } }); F.humo(s, TP + 0.02, [0.62, 2.9, -0.1, 1], 0.9, 9);
    [0, 1, 2].forEach(i => { let P = [(i - 1) * SEP, 0, 1.35], rz = 0, u = 1; if (i === 2) { u = sa; if (u < 1) { P = u < 0.45 ? mezcla([0, 0.72, 0.3], [0.1, 0.36, 0.98], u / 0.45) : vuelo([0.1, 0.36, 0.98], [SEP, 0, 1.35], (u - 0.45) / 0.55, 0.26); rz = -6.28 * (1 - u); } if (s < TP + 0.12) return; } const ll = i === 2 && s > TP + 0.62 ? Math.exp(-(s - TP - 0.62) * 9) * Math.cos((s - TP - 0.62) * 34) : 0; C.moneda(i, { t: t + i, x: P[0], y: P[1], z: P[2], rz, esc: ES, ry: mir * (i === 0 ? 2.5 : i === 1 ? 2.9 : -2.5), aplasta: 1 - 0.14 * ll, abre: 0.9 * K.parpadea(t, i), mx: i === 2 ? -0.3 : 0.5 * (1 - sa), my: 0.1, bw: 0.075, bc: 0.036, bd: 0.012, cejaA: 0.6, brillo: i === 2 ? 0.9 : 0.4, md: i === 2 ? [-0.36, 0.24, 0.1] : [-0.4, 0.2, 0.1], ...(i === 2 && s > TP + 0.7 && mir < 0.3 ? REAL(t, i) : {}) }); if (mir < 0.6) C.maleta(i, { x: P[0] - 0.36, y: i === 2 && u < 1 ? -3 : 0, z: 1.4, esc: 0.8 }); });
  } else if (s < TD) {
    // el enchufe
    const u = Math.pow(tramo(s, TY - 0.03, TY + 0.1), 0.7), te = 0.02 * Math.sin(s * 60) * tramo(s, TQ + 0.2, TY), L = 1; C.fabrica({ luz: L }); X.sombra(1.6, 0, 0.8, 0.8); camara(W, via(s, [[TQ, [-0.12, 1.06, 2.5], [-0.02, 1.0, 0.3]], [TY, [-0.05, 1.04, 2.3], [0.02, 1.0, 0.3], 'r'], [TD, [0.02, 1.04, 2.5], [0.06, 1.0, 0.3], 'g']]), sacude(s, [[TY, 0.06]])); C.enchufe({ x: -0.06, y: 1.02, z: 0.2, u: u + te * 0.6 }); const ag = suave(tramo(s, TQ + 0.02, TQ + 0.2)), H = [0.12 + 0.24 * u + 0.6 * (1 - ag), 1.12 - 0.05 * u, 0.62 + 0.62 * u + 0.3 * (1 - ag)]; C.manoT({ s: [H[0] + 1.3, H[1] - 0.7, H[2] + 0.7], m: H, d: [-1, 0.1, -0.2], p: [-0.2, 0, -1], f: 0.72, c: [0.3, -1, 0.3] }); F.chispas(s, TY, [-0.04, 1.1, 0.36], 1.0, 16);
  } else if (s < TT) {
    // se duerme; ellas se descubren; la de oro se enciende
    const a = s - TD, vi = 1 - suave(tramo(a, 0.0, 0.42)), L = 1 - suave(tramo(a, 0.0, 0.24)), oro = rebote(tramo(s, TO + 0.02, TO + 0.3)), q = suave(tramo(a, 0.1, 0.36)); C.fabrica({ luz: L }); X.sombra(2.5, 0, 1.0, 1.0); camara(W, via(s, [[TD, [0, 1.12, 4.3], [0, 1.02, 0.3]], [TO, [0, 1.06, 3.95], [0, 0.94, 0.3], 'r'], [TO + 0.3, [0.3, 0.84, 3.4], [0.28, 0.72, 0.6], 's'], [TT, [0.34, 0.8, 3.1], [0.32, 0.68, 0.6], 'r']])); C.prensa({ t, golpe: 0.4 * (1 - vi), vida: vi, giro: 5 * TD, cara: { bc: 0.05, bw: 0.17, cejaT: -0.8, my: -0.8 }, rubor: 0.4 + 0.6 * vi }); F.humo(s, TD + 0.1, [0.62, 2.9, -0.1, 1], 0.6, 6);
    [0, 1, 2].forEach(i => { const g = i === 2, tr = g ? 1 - oro : 1, ciega = !g && oro > 0.3; C.moneda(i, { t: t + i, x: (i - 1) * SEP, y: 0, z: 1.35, esc: ES, so: g ? 0 : q * (ciega ? 0.55 : 1), abre: ciega ? 0.35 : g ? lerp(0.6, 0.72, oro) : 0.7, mx: ciega ? 0.9 : 0, my: g ? 0.1 : -0.3, cejaT: ciega ? 0.6 : -0.95 * (g ? 1 - oro : 1), cejaA: 0.7, bw: g ? 0.07 : 0.06, bc: ciega ? -0.012 : lerp(-0.034, 0.04, g ? oro : 0), bd: 0.006, brillo: g ? lerp(0.1, 2.2, oro) : 0.1 + 0.5 * oro, lado: g ? -0.1 * oro : 0, giro: ciega ? 0.25 : 0, mi: g ? mezcla([0.36, 0.2, 0.2], [0.3, 0.52, 0.2], oro) : [0.4, 0.2, 0.1], di: g && oro > 0.3 ? [-0.7, 0.6, 0] : [0.1, -1, 0.1], pi: g && oro > 0.3 ? [0, 0, -1] : [-1, 0, 0], fi: 0.35, md: g ? mezcla([-0.24, 0.34, 0.24], [-0.38, 0.24, 0.1], oro) : [-0.4, 0.2, 0.1], dd: g && oro < 0.4 ? [0.5, 0.8, 0] : [-0.1, -1, 0.1], pd: [0, 0, -1] }); C.maleta(i, { x: (i - 1) * SEP - 0.35, y: 0, z: 1.4, esc: 0.8 }); });
    if (oro < 0.5) C.panuelo(0, { x: SEP - 0.2, y: 0.36, z: 1.6, esc: 0.8 }, t); if (oro > 0.02) { X.halo({ x: SEP, y: 0.42, z: 1.2, esc: 1.7 * oro, op: 0.8, color: 0xffd060 }); X.halo({ x: SEP, y: 0.42, z: 1.18, esc: 3.4 * oro, op: 0.34, color: 0xffb030 }); [[0.22, 0.66, 0], [-0.2, 0.3, 0.4], [0.26, 0.2, 0.8]].forEach(([x, y, f]) => { const u = (s * 1.2 + f) % 1; X.halo({ x: SEP + x, y, z: 1.5, esc: 0.16 * Math.sin(u * PI3), op: 0.95, color: 0xffffff }); }); }
  } else {
    // el tasador
    const a = s - TT, g = (T) => (s > T ? Math.exp(-(s - T) * 8) * Math.cos((s - T) * 34) : 0), pe = s > N1 + 0.1 ? 0 : 1, lx = via(s, [[TT, [-0.62, 0, 0], [0, 0, 0]], [N1 - 0.12, [-0.34, 0, 0], [0, 0, 0], 's'], [N1 + 0.3, [-0.34, 0, 0], [0, 0, 0]], [N2 - 0.14, [0.34, 0, 0], [0, 0, 0], 's'], [D, [0.36, 0, 0], [0, 0, 0]]])[0][0]; C.tasador(); X.sombra(1.9, 0, 0.6, 0.1); camara(W, via(s, [[TT, [0.0, 1.06, 3.5], [0.0, 0.76, 0]], [N1, [0.0, 1.02, 3.3], [0, 0.76, 0], 'r'], [N2, [0.02, 1.0, 3.1], [0.0, 0.78, 0], 'r'], [D + 0.3, [0.02, 0.98, 2.9], [0, 0.8, 0], 'r']]), sacude(s, [[N1, 0.05], [N2, 0.05], [N3, 0.08]]));
    C.bote({ t, x: -0.06, y: 0, z: -0.2, toalla: 1, pepinos: pe, cuenta: 1, pies: 0, aplasta: 1 - 0.04 * (g(N1) + g(N2) + 1.6 * g(N3)), abre: 1.25, my: s > N3 ? 0.6 : -0.7, mx: lx * 1.6, cejaA: pe ? 0.3 : 1.1, cejaT: pe ? 0 : -0.7, bw: pe ? 0.12 : s > N3 ? 0.05 : 0.07, bc: pe ? 0.07 : -0.03, bu: 0.006, bd: pe ? 0.012 : 0.03, mi: [0.55, 0.36, 0.3], md: [-0.55, 0.36, 0.3] }); if (!pe) [-1, 1].forEach((k, i) => { const u = tramo(s, N1 + 0.1, N1 + 0.5); C.pepino(i, { x: k * (0.2 + 0.24 * u), y: 0.72 - 0.7 * u * u, z: 0.42 + 0.28 * u, rx: -1.5 * u, rz: k * 3 * u }); });
    [[-0.34, 0.72], [0.36, 0.74], [-0.02, 0.92]].forEach(([x, z], i) => C.suelta(i, { x, y: 0.03, z, rx: -PI3 / 2, rz: i })); C.lupa({ x: lx, y: 0.24 + 0.02 * Math.sin(s * 5), z: 0.98, rx: -0.72, esc: 0.72 }); C.taza({ t, x: 0.6, y: 0, z: 0.3, esc: 0.74, ry: -0.3, abre: s > N1 ? 0.9 : 0.5, mx: s > N1 ? -0.8 : 0, cejaA: s > N1 ? 1 : 0.4, bc: s > N1 ? -0.006 : 0.008 });
    [[N1, 262, 1570, 138, 0.13], [N2, 822, 1556, 138, -0.12]].forEach(([T, px, py, al, rz], i) => { if (s > T - 0.07) X.cae('no' + i, 'NOPE', s, T, { px, py, d: 2.0, alto: al, max: 480, rx: -0.08, rz, mat: C.ROJO }); }); if (s > N3 - 0.07) X.cae('no2', 'NOPE', s, N3, { px: 540, py: 1140, d: 1.9, alto: 230, max: 720, rx: -0.06, rz: -0.05, mat: C.ROJO });
  }
};

// 2 · LA LEY. La caja abre el cajón: del hueco de los centavos sale una polilla con su maleta · fanfarria: los tres duques desenrollan la ley · el bote quiere cobrar sus $41.37; no hay cambio, ¡clac!: $41.35 · la tabla (6 s entera y quieta, para la captura): los que bajan se tiran por un tobogán; los que suben, a pulso por una escalera.
const E2 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, TB = m[1] - 0.04, TC = m[2] - 0.08, TK = 4.24, TT = m[6] - 0.24;
  if (s < TB) {
    // el cajón y la polilla
    const ab = rebote(tramo(s, 0.05, 0.22)), a = s - 0.42, u = tramo(a, 0, 0.85), P = vuelo([0.52, 0.3, 1.0], [0.02, 1.08, 1.25], suave(u), 0.08); C.tienda(); X.sombra(2.0, 0, 0.8, 0.4); camara(W, via(s, [[0, [0.1, 1.9, 3.5], [0.06, 0.78, 0.2]], [0.4, [0.16, 1.92, 3.2], [0.14, 0.74, 0.3], 'r'], [TB, [0.02, 1.8, 3.3], [0.02, 0.98, 0.3], 'r']]), sacude(s, [[0.2, 0.03]])); C.registradora({ cajon: ab, total: '$0.00', x: 0, z: -0.2 });
    if (a > 0) { const pa = [P[0] + 0.05 * Math.sin(s * 11), P[1] + 0.03 * Math.sin(s * 17), P[2]]; C.polilla({ t: s, x: pa[0], y: pa[1], z: pa[2], esc: 0.5 + 0.55 * Math.min(1, u * 2), rz: 0.14 * Math.sin(s * 9), my: 0.2, mx: u > 0.7 ? 0 : -0.5, cejaT: -0.6, bc: -0.004 }); const e2 = 0.3 + 0.4 * Math.min(1, u * 2); C.maleta(3, { x: pa[0] + 0.2 * (0.5 + 0.55 * Math.min(1, u * 2)), y: pa[1] - 0.46 * (0.5 + 0.55 * Math.min(1, u * 2)), z: pa[2] + 0.1, esc: e2, rz: 0.2 * Math.sin(s * 8) }); } F.humo(s, 0.36, [0.55, 0.3, 0.8, 1], 0.3, 7);
  } else if (s < TC) {
    // los heraldos
    const a = s - TB, un = sale(tramo(a, 0.1, 0.5)), so = s > TC - 0.18 ? Math.abs(Math.sin(tramo(s, TC - 0.18, TC + 0.14) * PI3 * 2)) : 0; C.tienda(); X.sombra(2.0, 0, 1.0, 0.3); camara(W, via(a, [[0, [0, 1.42, 4.6], [0, 1.32, 0]], [0.5, [0, 1.36, 4.35], [0, 1.28, 0], 's'], [TC - TB, [0, 1.34, 4.1], [0, 1.27, 0], 'r']]), sacude(a, [[0.42, 0.03]])); C.pergamino({ x: 0, y: 2.24, z: 0.2, u: un, esc: 0.98 });
    [0, 1].forEach(i => { const k = i ? 1 : -1, en = rebote(tramo(a, 0.0, 0.22)); C.moneda(i, { t: t + i, x: k * 0.62, y: -0.7 * (1 - en) + 0.03 * Math.abs(Math.sin(a * 9 + i)), z: 0.72, esc: 0.84, ry: -k * 0.2, mx: 0.3 * k, my: 0.5, abre: 0.85, bw: 0.07, bc: 0.034, bd: 0.02, cejaA: 0.7, ...(i ? { md: [-0.3, 0.86, 0.0], dd: [0.2, 1, 0], pd: [0, 0, -1], fd: 0.6 } : { mi: [0.3, 0.86, 0.0], di: [-0.2, 1, 0], pi: [0, 0, -1], fi: 0.6 }) }); }); const en = rebote(tramo(a, 0.08, 0.3)); C.moneda(2, { t, x: 0.0, y: -0.7 * (1 - en), z: 0.95, esc: 0.8, ry: 0.34, abre: 0.5, enf: 0, bw: 0.024, bu: 0.012, bd: 0.012 + 0.012 * so, bc: 0, cejaA: 0.8, aplasta: 1 + 0.05 * so, lado: 0.08, mi: [0.4, 0.34, 0.3], di: [-0.6, 0.4, 0.2], pi: [0, 0, -1], fi: 0.8, brillo: 0.9 }); C.trompeta({ x: 0.1, y: 0.4 - 0.7 * (1 - en), z: 1.26, ry: -0.24, rz: 0.12 + 0.08 * so, esc: 1.0 + 0.06 * so });
    if (so > 0) [0, 1, 2].forEach(i => { const u = tramo(s, TC - 0.18 + 0.03 * i, TC + 0.1 + 0.03 * i); X.halo({ x: 0.75 + 0.3 * u, y: 0.62 + 0.18 * (i - 1) * u + 0.12, z: 1.2, esc: 0.12 + 0.14 * u, op: 0.8 * (1 - u), color: 0xffe08a }); });
  } else if (s < TT) {
    // $41.37 → $41.35
    const b = s - TK, g = b > 0 ? Math.exp(-b * 8) * Math.cos(b * 34) : 0, sh = suave(tramo(b, 0, 0.12)), pe = suave(tramo(b, 0.75, 1.1)); C.tienda(); X.sombra(2.0, 0, 0.9, 0.3); camara(W, via(s, [[TC, [0.0, 1.3, 4.0], [0.0, 0.98, 0]], [TK, [0.0, 1.26, 3.72], [0.0, 1.0, 0], 'r'], [TK + 0.16, [0.0, 1.2, 3.5], [0.0, 1.02, 0], 'g'], [TT, [0, 1.18, 3.3], [0, 1.0, 0], 'r']]), sacude(s, [[TK, 0.07]])); C.registradora({ x: 0.0, y: 0.5 + 0.02 * g, z: -0.75, cajon: 0.0, total: b < 0 ? '$41.37' : '$41.35', tono: b < 0 ? 0 : 1, esc: 1.06 }); C.cuboT({ x: 0, y: -0.24, z: -0.7 });
    C.bote({ t, x: -0.02, y: 0, z: 0.42, esc: 0.72, ry: b < 0 ? 0.0 : 0, cuenta: 1, giro: 0, abre: b < 0 ? 0.9 : 1.35, ojoG: 1 + 0.08 * sh, pup: 1 - 0.4 * sh, mx: b < 0 ? 0.1 : -0.1 + 0.6 * pe * Math.sin(s * 7), my: b < 0 ? 0.8 : lerp(0.7, -0.4, pe), cejaA: 0.7 + 0.6 * sh, cejaT: -0.9 * sh, bw: b < 0 ? 0.12 : 0.085, bc: b < 0 ? 0.06 : -0.02, bu: b < 0 ? 0.006 : 0.03, bd: b < 0 ? 0.02 : 0.1, bl: b < 0 ? 0 : 0.6, tapa: b > 0 ? 0.5 * Math.exp(-b * 5) : 0, aplasta: 1 - 0.05 * g, llora: pe, mi: b < 0 ? [0.5, 0.86, 0.3] : [0.37, 0.4 + 0.04 * sh, 0.46], di: b < 0 ? [-0.1, 1, 0] : [-0.24, 0.95, 0.1], pi: b < 0 ? [0, 0, 1] : [0, 0, -1], fi: 0, md: b < 0 ? [-0.5, 0.86, 0.3] : [-0.37, 0.4 + 0.04 * sh, 0.46], dd: b < 0 ? [0.1, 1, 0] : [0.24, 0.95, 0.1], pd: b < 0 ? [0, 0, 1] : [0, 0, -1], fd: 0 });
    // los dos centavos que se van volando
    if (b > 0 && b < 1.1) [0, 1].forEach(i => { const u = tramo(b, 0.02 + 0.08 * i, 0.95 + 0.08 * i), P = vuelo([0.42, 1.76, -0.5], [i ? 1.25 : 0.95, 2.3, 0.8], u, 0.3); C.suelta(i, { x: P[0], y: P[1], z: P[2], ry: b * 14 + i, rz: b * 5, esc: 0.9 }); });
  } else {
    // la tabla
    const a = s - TT, ca = Math.pow(tramo(a, 0, 0.16), 2), g = a > 0.16 ? Math.exp(-(a - 0.16) * 9) * Math.cos((a - 0.16) * 36) : 0, TI = [6.6, 7.24, 7.8, 8.28], TJ = [m[8], 10.02, 10.76, 11.14], ba = s > m[7] - 0.03 ? 1 : 0, su = s > m[9] - 0.03 ? 1 : 0, gb = ba ? Math.exp(-(s - m[7]) * 7) : 0, gs = su ? Math.exp(-(s - m[9]) * 7) : 0; C.tienda({ hemi: 0.86 }); X.sombra(2.2, 0, 1.0, 0.3); camara(W, via(a, [[0, [0, 1.12, 4.62], [0, 1.13, 0]], [0.3, [0, 1.12, 4.46], [0, 1.13, 0], 's'], [D + 0.3 - TT, [0, 1.12, 4.32], [0, 1.13, 0], 'r']]), sacude(s, [[TT + 0.16, 0.05]]));
    C.tabla(TABLA, { x: 0, y: 1.52 + 2.2 * (1 - ca) + 0.03 * Math.abs(g), z: 0, rz: 0.012 * g, hi: su ? 2 : ba && s < m[8] - 0.04 ? 1 : 0 });
    C.tobogan({ x: 0.0, y: 0, z: 0.35, esc: 0.98 }); C.escalera({ x: 0.5, y: 0, z: 0.35, esc: 0.84 });
    // bajan: 1, 2, 6 y 7
    ['1', '2', '6', '7'].forEach((d, i) => { const T = TI[i], w = tramo(s, T - 0.34, T), u = tramo(s, T, T + 0.44), p = C.TOB.P(suave(u) * 0.93), fx = -0.75 + 0.2 * i, ll = tramo(s, T + 0.44, T + 0.6); if (w <= 0) return; const Q = u < 1 ? [p[0] - 0.02, p[1] + 0.015, 0.36] : mezcla([p[0] - 0.02, p[1] + 0.015, 0.36], [fx, 0.004, 0.6], suave(ll)); C.numero(d, { x: Q[0] + (1 - w) * 0.16, y: Q[1] + (u < 1 ? 0 : 0.16 * Math.sin(ll * PI3)) + 0.12 * Math.abs(Math.sin(gb * 5)) * gb, z: Q[2], rz: u > 0 && u < 1 ? 0.3 : 0, esc: 0.25 * rebote(w), mx: u < 1 ? -0.6 : 0, my: u < 1 ? -0.6 : 0.4 }); });
    // suben: 3, 4, 8 y 9
    ['3', '4', '8', '9'].forEach((d, i) => { const T = TJ[i], w = rebote(tramo(s, T - 0.1, T + 0.06)), ob = 0.62 - 0.185 * i, u = tramo(s, T + 0.02, T + 0.02 + 0.13 * (4 - i) + 0.1), esf = 0.02 * Math.abs(Math.sin(u * PI3 * 4)) * (u < 1 ? 1 : 0); if (s < T - 0.1) return; C.numero(d, { x: 0.5 + 0.02 * Math.sin(u * 22) * (u < 1 ? 1 : 0), y: 0.02 + ob * u + esf + 0.06 * gs * Math.abs(Math.sin(gs * 6)), z: 0.46, esc: 0.215 * w, rz: 0.08 * Math.sin(u * 22) * (u < 1 ? 1 : 0), my: 0.8, mx: 0 }); });
    // y los tres, de público
    const lado = ba && s < m[8] - 0.04 ? 1 : su ? 2 : 0; [[0, 0.17, 0.5], [1, 0.8, 0.45]].forEach(([i, x, z]) => { const en = rebote(tramo(a, 0.2 + 0.1 * i, 0.44 + 0.1 * i)); C.moneda(i, { t: t + i, x, y: 0.03 * Math.abs(Math.sin(s * 6 + i)) - 0.6 * (1 - en), z, esc: 0.46, abre: 0.95 * K.parpadea(t, i), mx: i ? -0.7 : s < m[8] - 0.2 ? -0.7 : 0.7, my: s > m[8] ? 0.4 : -0.1, bw: 0.07, bc: 0.034, bd: lado ? 0.03 : 0.01, cejaA: 0.7, ...(i === 0 && lado === 1 ? { md: [-0.42, 0.1, 0.24], dd: [-0.4, -1, 0], pd: [0, 0, -1], fd: [0.9, 0, 0.9, 0.9] } : {}), ...(i === 1 && lado === 2 ? { md: [-0.36, 0.7, 0.16], dd: [-0.1, 1, 0], pd: [0, 0, 1], fd: [0.9, 0, 0.9, 0.9] } : {}) }); });
  }
};

// 3 · EL TRUCO, como un número de magia. Cae la tarjeta gigante: sigue pagando al céntimo · el de la chistera saca un billete del sombrero: $4.62 → $4.60 · el vaquero desenfunda la tarjeta: $4.63 se queda en $4.63 · los dos tiques bailan.
const E3 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, T2 = m[1] - 0.14, TB = m[2] - 0.02, TV = 3.46, T3 = m[3] - 0.1, TD = 4.56, TX = 5.0, TF = TX + 0.22; C.escenario(); X.sombra(2.2, 0, 1.0, 0.3);
  const ba = (T, i) => (s > T ? Math.abs(Math.sin((s - T) * 9 + i)) : 0), bai = (T, i) => (s > T ? Math.sin((s - T) * 9 + i) : 0), g = (T) => (s > T ? Math.exp(-(s - T) * 8) * Math.cos((s - T) * 34) : 0);
  const T0 = (x) => C.tique(0, { t, x, y: 0.09 * ba(TV + 0.04, 0), z: 0.1, lado: 0.14 * bai(TV + 0.04, 0), txt: s < TV ? '$4.62' : '$4.60', tono: s < TV ? 0 : 1, mx: s < TV ? -0.7 : 0, my: s < TV ? 0.1 : 0, abre: s > TV && s < TV + 0.3 ? 1.3 : 0.95 * K.parpadea(t, 0.2), bw: s > TV ? 0.1 : 0.06, bc: s > TV ? 0.06 : 0.02, bd: s > TV ? 0.04 : 0.01, cejaA: s > TV ? 0.9 : 0.5, aplasta: 1 - 0.06 * g(TV), mi: s > TV ? [0.5, 0.8 + 0.1 * bai(TV, 1), 0.14] : [0.5, 0.36, 0.14], di: s > TV ? [0.2, 1, 0] : [0.1, -1, 0.1], pi: s > TV ? [0, 0, 1] : [-1, 0, 0], fi: s > TV ? 0 : 0.3, md: s > TV ? [-0.5, 0.8 - 0.1 * bai(TV, 1), 0.14] : [-0.5, 0.36, 0.14], dd: s > TV ? [-0.2, 1, 0] : [-0.1, -1, 0.1], pd: s > TV ? [0, 0, 1] : [1, 0, 0], fd: s > TV ? 0 : 0.3 });
  const no = s > T3 + 0.1 && s < TD - 0.12 ? Math.sin((s - T3) * 19) : 0, T1 = (x) => C.tique(1, { t, x, y: 0.09 * ba(TX, 1.5), z: 0.1, giro: 0.42 * no, lado: 0.14 * bai(TX, 1.5), txt: '$4.63', tono: s < TX - 0.02 ? 0 : 2, mx: no ? 0 : 0.6, my: 0.1, abre: no ? 0.5 : 0.95 * K.parpadea(t, 1.3), bw: no ? 0.05 : s > TX ? 0.1 : 0.06, bc: no ? -0.024 : s > TX ? 0.06 : 0.02, bd: s > TX ? 0.04 : 0.008, cejaT: no ? 0.7 : 0, cejaA: s > TX ? 0.9 : 0.4, aplasta: 1 - 0.06 * g(TX), mi: s > TX ? [0.5, 0.8 + 0.1 * bai(TX, 0), 0.14] : no ? [0.36, 0.72, 0.36] : [0.5, 0.36, 0.14], di: s > TX ? [0.2, 1, 0] : no ? [0, 1, 0.1] : [0.1, -1, 0.1], pi: s > TX || no ? [0, 0, 1] : [-1, 0, 0], fi: no ? [0.9, 0, 0.9, 0.9] : s > TX ? 0 : 0.3, md: s > TX ? [-0.5, 0.8 - 0.1 * bai(TX, 0), 0.14] : [-0.5, 0.36, 0.14], dd: s > TX ? [-0.2, 1, 0] : [-0.1, -1, 0.1], pd: s > TX ? [0, 0, 1] : [1, 0, 0], fd: s > TX ? 0 : 0.3 });
  if (s < T2) {
    // la tarjeta gigante, sostenida por los dos
    const ca = Math.pow(tramo(s, 0.04, 0.24), 2), b = s - 0.24, q = b > 0 ? Math.exp(-b * 8) * Math.cos(b * 32) : 0; camara(W, via(s, [[0, [0, 1.06, 3.9], [0, 0.98, 0]], [0.3, [0, 1.02, 3.7], [0, 0.96, 0], 's'], [T2, [0, 1.0, 3.35], [0, 0.94, 0], 'r']]), sacude(s, [[0.24, 0.05]]));
    C.tarjeta({ x: 0, y: 1.16 + 1.9 * (1 - ca) - 0.03 * q, z: 0.2, esc: 2.05, rz: 0.02 * Math.sin(s * 3), ry: 0.12 * Math.sin(s * 2.4) }); [0, 1].forEach(i => { const k = i ? 1 : -1; C.moneda(i, { t: t + i, x: k * 0.4, y: 0, z: 0.42, esc: 1.0, aplasta: 1 - 0.1 * Math.max(0, q), my: 0.6, mx: -0.2 * k, abre: 0.9 * K.parpadea(t, i), bw: 0.075, bc: 0.036, bd: 0.012, cejaA: 0.6, mi: [0.34, 0.86 + 0.01 * Math.sin(s * 20), 0.0], di: [-0.1, 1, 0], pi: [0, 0, -1], fi: 0.4, md: [-0.34, 0.86 + 0.01 * Math.sin(s * 20), 0.0], dd: [0.1, 1, 0], pd: [0, 0, -1], fd: 0.4 }); });
  } else if (s < T3) {
    // el mago
    const vo = suave(tramo(s, T2 + 0.08, T2 + 0.42)) * (1 - suave(tramo(s, TV + 0.02, TV + 0.2))), bi = rebote(tramo(s, TB, TB + 0.18)), va = suave(tramo(s, TV - 0.2, TV)), hu = tramo(s, T2 + 0.5, TB); camara(W, via(s, [[T2, [0.0, 0.98, 3.8], [0.0, 0.88, 0]], [TB, [0.0, 0.96, 3.6], [0.0, 0.88, 0], 'r'], [TV, [0.02, 0.96, 3.5], [0.02, 0.88, 0], 'r'], [T3, [0.06, 0.96, 3.3], [0.06, 0.88, 0], 'r']]), sacude(s, [[TV, 0.03]])); T0(0.46);
    const X0 = -0.52, Z0 = 0.34, E = 1.12, HX = X0 + 0.34 * E, HY = (0.45 - 0.04) * E; C.moneda(0, { t, x: X0, y: 0, z: Z0, esc: E, vo, abre: s > TB ? 1 : 0.62, mx: s > TV ? 0.4 : 0.7, my: s > TB && s < TV ? 0.6 : -0.35, bw: 0.075, bc: 0.04, bd: s > TB ? 0.03 : 0.012, cejaA: s > TB ? 1 : 0.6, guina: s > TV ? 1 : 0, md: s > TB - 0.1 ? mezcla([-0.38, 0.24, 0.1], [-0.44, 0.7, 0.2], Math.min(1.05, bi)) : [-0.4, 0.34 + 0.05 * Math.sin(s * 22) * vo, 0.24], dd: s > TB ? [-0.45, 1, 0.1] : [-0.1, -1, 0.1], pd: s > TB ? [0.3, 0, 1] : [1, 0, 0], fd: s > TB ? 0.05 : 0.4 });
    if (s > TB - 0.02 && va < 1) { const A = [HX - 0.02, HY + 0.1 + 0.4 * bi, Z0 + 0.22], B = [0.46, 0.5, 0.34], P = va > 0 ? vuelo(A, B, va, 0.2) : A; C.billete({ x: P[0], y: P[1], z: P[2], rz: PI3 / 2 * (1 - Math.min(1, bi)) + 0.08 * Math.sin(s * 14) + va * 2, ry: 0.2 * Math.sin(s * 9), esc: 0.95 * Math.min(1, 0.4 + 0.6 * bi) * (1 - 0.5 * va) }); } F.chispas(s, TB, [HX, HY + 0.2, Z0 + 0.3], 1.1, 16); F.chispas(s, TV, [0.2, 1.36, 0.3], 0.8, 14);
  } else if (s < TF) {
    // el vaquero desenfunda
    const de = rebote(tramo(s, TD, TD + 0.12)), pa = suave(tramo(s, TX - 0.2, TX)); camara(W, via(s, [[T3, [0.0, 0.98, 3.8], [0.0, 0.88, 0]], [TD, [0.0, 0.96, 3.6], [0.0, 0.88, 0], 'r'], [TD + 0.12, [0.02, 0.95, 3.45], [0.01, 0.88, 0], 'g'], [TF, [0.0, 0.96, 3.3], [0, 0.88, 0], 'r']]), sacude(s, [[TD, 0.03], [TX, 0.03]])); T1(-0.42);
    const X1 = 0.5, Z1 = 0.34, E = 1.12, te = s < TD ? 0.02 * Math.sin(s * 40) : 0, H = mezcla([-0.4, 0.2 + te, 0.2], [-0.34, 0.84, 0.3], de); C.moneda(1, { t, x: X1, y: 0, z: Z1, esc: E, abre: de < 0.2 ? 0.42 : 0.9, mx: -0.6, my: 0.05, cejaT: de < 0.2 ? 0.6 : 0, cejaA: 0.5, bw: 0.06, bc: 0.03, lado: 0.12 * de * (1 - pa), md: H, dd: de > 0.1 ? [-0.7, 0.7, 0] : [-0.2, -1, 0.2], pd: de > 0.1 ? [0, 0, -1] : [1, 0, 0], fd: de > 0.1 ? 0.6 : [0.4, 0.1 + 0.3 * Math.abs(Math.sin(s * 16)), 0.1 + 0.3 * Math.abs(Math.sin(s * 16 + 1)), 0.2], mi: [0.4, 0.3, 0.12] }); if (de > 0.02 && pa < 1) { const A = [X1 + H[0] * E - 0.02, 1.24, Z1 + 0.3], B = [-0.42, 0.52, 0.36], P = pa > 0 ? vuelo(A, B, pa, 0.2) : A; C.tarjeta({ x: P[0], y: P[1], z: P[2], rz: 0.2 * (1 - pa) - 5 * (1 - Math.min(1, de)), esc: 0.95 * Math.min(1.1, de) * (1 - 0.5 * pa) }); } F.chispas(s, TX, [-0.2, 1.38, 0.3], 0.8, 14);
  } else {
    // bailan los dos, con los centavos a hombros
    camara(W, via(s, [[TF, [0, 1.06, 4.1], [0, 0.96, 0]], [D + 0.3, [0, 1.06, 3.8], [0, 0.96, 0], 'r']])); T0(-0.46); T1(0.46); [0, 1].forEach(i => { const k = i ? 1 : -1, T = i ? TX : TV + 0.04, f = i ? 1.5 : 0, la = 0.14 * bai(T, f), al = 1.24; C.moneda(i, { t: t + i, x: k * 0.46 - Math.sin(la) * al, y: 0.09 * ba(T, f) + 0.2 + (al - 0.2) * Math.cos(la) - 0.02, z: 0.12, rz: la, esc: 0.5, sent: 1, feliz: 1, bw: 0.08, bc: 0.045, bd: 0.03, mi: [0.38, 0.6, 0.12], di: [0.2, 1, 0], pi: [0, 0, 1], fi: 0, md: [-0.38, 0.6, 0.12], dd: [-0.2, 1, 0], pd: [0, 0, 1], fd: 0 }); });
  }
};

// 4 · LA DESPEDIDA. (2,05 s sin voz) Los tres duques suben al cielo en sus cojines, con el pañuelo: SO LONG! Al cruzarse con dos centavos viejos que bajan en una esponja de fregar, se quitan el sombrero · YOU SAVED: $0.02, tan macizo como los $800,000 · el bote los abraza: I'M RICH. (y esta vez es verdad)
const E4 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, g = e.seg[0], m = g.marcas, D = e.fin - e.ini - 0.3, TL = 2.16, TC = m[0] + 0.58, TA = m[1] + 0.28; if (s >= TA - 0.05) { abrazo(C, K, X, F, W, s - TA, t); return; }
  const lu = suave(tramo(s, 0.0, 0.5)); C.nevera({ hemi: 0.5, sol: 0.9 }); X.sombra(2.6, 0, 1.6, 0.2); C.haz(0, { x: 0, y: 2.1, z: -0.5, an: 2.7, al: 5.0, op: 0.62 * lu }); C.haz(1, { x: 0, y: 2.1, z: 0.3, an: 1.7, al: 4.8, op: 0.34 * lu });
  camara(W, via(s, [[0, [0, 1.62, 5.1], [0, 1.52, 0]], [1.3, [0, 1.8, 5.3], [0, 1.84, 0], 's'], [TL, [0, 1.36, 4.5], [0, 1.2, 0], 's'], [TA, [0, 1.3, 4.2], [0, 1.14, 0], 'r']]), sacude(s, [[TC, 0.1]]));
  // suben los tres (la de oro, la primera)
  const suv = (i) => 1.0 + (i === 2 ? 0.62 : 0) + 3.4 * Math.pow(tramo(s, 0.22, 2.25), 1.75), es = 3.95 - 2.67 * suave(tramo(s, 0.0, TL)); [0, 1, 2].forEach(i => { const x = i === 2 ? 0 : i ? 0.8 : -0.8, y = suv(i) + 0.015 * Math.sin(t * 3 + i), z = i === 2 ? -0.42 : 0.0, cr = i === 2 ? 0 : suave(tramo(Math.abs(y + 0.3 - es), 0.95, 0.35)); if (y > 4.6) return; C.cojin(i, { x, y, z, esc: 1.0, hondo: 0.6, cuerda: 5 }); C.moneda(i, { t: t + i, x, y, z: z + 0.03, sent: 1, abre: 0.72, mx: i === 2 ? 0.2 : (i ? -0.8 : 0.8) * Math.min(1, cr + 0.3), my: cr > 0.4 ? 0.1 : -0.75, cejaT: -0.8, cejaA: 0.6, bw: 0.06, bc: 0.012, bd: 0.006, brillo: 0.6, so: cr, ...(cr > 0.1 ? {} : { mi: [0.4, 0.66 + 0.03 * Math.sin(t * 9 + i), 0.16], di: [0.3 * Math.sin(t * 9 + i), 1, 0], pi: [0, 0, 1], fi: 0.8 }), md: [-0.26, 0.12, 0.2] }); if (cr < 0.1) C.panuelo(i, { x: x + 0.43, y: y + 0.88, z: z + 0.2, rz: 0.3 * Math.sin(t * 9 + i), esc: 1.0 }, t + i); });
  // bajan los dos, en la esponja
  const ll = s > TL ? Math.exp(-(s - TL) * 8) * Math.cos((s - TL) * 30) : 0, cb = suave(tramo(Math.abs(suv(0) + 0.3 - es), 0.95, 0.35)); C.esponja({ x: 0, y: es - 0.04 * ll, z: 0.72, rz: 0.03 * Math.sin(s * 3), cuerda: 5 }); [3, 4].forEach((n, i) => { const k = i ? 1 : -1; C.moneda(n, { t: t + n, x: k * 0.26, y: es - 0.04 * ll, z: 0.74, esc: 0.8, sent: 1, abre: s > TL ? 0.85 : 0.6 * K.parpadea(t, i), mx: cb > 0.3 ? 0.8 * k : 0, my: s > TL ? -0.7 : -0.1, cejaT: -0.5, cejaA: 0.5, bw: 0.06, bc: 0.026, bd: 0.006, so: n === 3 ? cb : 0, md: i ? [-0.2, 0.1, 0.24] : [-0.4, 0.3, 0.2], fd: 0.9, mi: i && cb > 0.2 ? [0.38, 0.6, 0.14] : [0.3, 0.12, 0.22], di: i && cb > 0.2 ? [0.2 * Math.sin(t * 9), 1, 0] : [0, -1, 0.2], pi: i && cb > 0.2 ? [0, 0, 1] : [-1, 0, 0], fi: 0.3 }); }); C.baston({ x: -0.6, y: es + 0.34, z: 0.96, esc: 0.8 }); C.maleta(3, { x: 0.0, y: es, z: 0.98, esc: 0.55 });
  // el bote, abajo: dice adiós con el pañuelo; luego alarga los brazos
  const br = suave(tramo(s, 1.5, TL)); C.bote({ t, x: 0, y: 0, z: 0, esc: 0.84, cuenta: 1, my: lerp(0.9, 0.5, br), mx: 0, abre: 1.05, cejaT: -0.8, cejaA: 0.7, bw: lerp(0.08, 0.1, br), bc: lerp(-0.005, 0.05, br), bd: lerp(0.01, 0.03, br), llora: 0.8, mi: mezcla([0.56, 0.98 + 0.04 * Math.sin(t * 9), 0.3], [0.52, 0.86, 0.6], br), di: br > 0.5 ? [-0.2, 0.8, 0.5] : [0.3 * Math.sin(t * 9), 1, 0], pi: [0, br > 0.5 ? 0.8 : 0, 1], fi: br > 0.5 ? 0 : 0.8, md: mezcla([-0.56, 0.32, 0.22], [-0.52, 0.86, 0.6], br), dd: br > 0.5 ? [0.2, 0.8, 0.5] : [-0.05, -1, 0.1], pd: br > 0.5 ? [0, 0.8, 1] : [1, 0, 0], fd: br > 0.5 ? 0 : 0.35 }); if (br < 0.4) C.panuelo(3, { x: 0.49, y: 1.12, z: 0.42, rz: 0.3 * Math.sin(t * 9), esc: 1.2 }, t);
  // $0.02: cae como cayeron los 800.000… y suena a dos centavos
  if (s > TC - 0.12) X.cae('dos', '$0.02', s, TC, { px: 540, py: 1545, d: 2.4, alto: 230, max: 800, rx: -0.05, rz: -0.02, mat: C.ROJO });
};

// 5 · ENVÍO Y BUCLE. El bote, abrazado a sus dos centavos: I'M RICH. · el padre, en chándal, se vacía el bolsillo en el bote sin mirar, como cada noche: clinc · en la tele: BREAKING… Tres centavos bajan en cojines de terciopelo. Fotograma 0.
const E5 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, F5 = e.fin - e.ini, q = s - F5, T0 = 0.5, T1 = F5 - 1.96, A4 = ESC[5].ini - ESC[4].ini - (ESC[4].seg[0].marcas[1] + 0.28);
  if (s < T0) { abrazo(C, K, X, F, W, A4 + s, t); return; }
  if (s < T1) {
    const a = s - T0, L = T1 - T0, en = suave(tramo(a, 0.0, 0.26)), vu = suave(tramo(a, 0.26, 0.5)); C.nevera(); X.sombra(2.2, 0, 1.0, 0.2); camara(W, via(a, [[0, [0.1, 1.3, 4.3], [0.14, 1.0, 0]], [L, [0.1, 1.28, 3.95], [0.13, 1.02, 0], 'r']]));
    C.bote({ t, x: -0.3, y: 0, z: 0.1, esc: 0.84, cuenta: 1, tapa: 1, tapaR: -0.9, abre: 0.0, feliz: 1, bw: 0.09, bc: 0.05, aplasta: 1 - 0.03 * Math.abs(Math.sin(a * 20)) * (a > 0.6 ? 1 : 0), md: [-0.56, 0.3, 0.2], mi: [0.56, 0.3, 0.2] });
    const P = C.padre({ x: 0.7 + 0.6 * (1 - en), y: -0.62, z: 0.1, ry: -0.6, cab: [0.05, 0.9, 0.05], abre: 0.7, mx: 0.8, my: 0.1, bw: 0.08, bc: 0.03, bd: 0.02, cejaA: 0.4, mi: [0.36, 0.7, 0.2] }), H = P.dentro([-0.02 + 0.03 * Math.sin(a * 24) * vu, 1.62, 0.36]); C.padre({ x: 0.7 + 0.6 * (1 - en), y: -0.62, z: 0.1, ry: -0.6, incl: 0.03, cab: [0.02, 0.62, 0.05], abre: 0.7 * K.parpadea(t, 0.6), mx: 0.8, my: 0.1, bw: 0.045, bu: 0.012, bd: 0.012, bc: 0, cejaA: 0.4, mi: [0.36, 0.7, 0.2], md: mezcla([-0.34, 0.72, 0.2], H, en), dd: vu > 0.4 ? [-0.2, -1, 0.2] : [-0.8, 0.3, 0.2], pd: vu > 0.4 ? [0.2, -0.3, 1] : [0, 1, 0], fd: vu > 0.4 ? 0.15 : 0.8, cd: [0, 1, 0.2] });
    for (let i = 0; i < 9; i++) { const b = a - 0.42 - 0.085 * i; if (b > 0 && b < 0.42) { const y = 1.5 - 3.2 * b * b; if (y > 0.98) X.moneda(-0.3 + 0.16 * (K.rd(i, 1) - 0.5) + 0.25 * (0.4 - b), y, 0.34 + 0.1 * (K.rd(i, 2) - 0.5), b * 14 + i, i, b * 9, 0.34); } }
    return;
  }
  camara(W, via(q, [[T1 - F5, [0.22, 1.5, 5.5], [0.12, 1.24, 0]], [0, CAM0[0], CAM0[1], 's']])); tele0(C, K, X, F, W, q, { rotulo: rebote(tramo(q, -1.86, -1.6)) });
};


// ——— efectos de sonido; todos salen de las marcas (las mismas cuentas que en las escenas). El hilo: «Auld Lang Syne» (melodía tradicional, dominio público): en una caja de música mientras posan las últimas, se queda sin cuerda cuando tiran del enchufe, vuelve entera en la despedida y el padre la acaba silbando. Los golpes gordos caen en los huecos de la voz; el primero, antes de la primera palabra ———
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, D: e.fin - e.ini - 0.3, F: e.fin - e.ini, M: e.seg.flatMap(g => g.marcas), ini: e.seg[0].ini, v: e.seg[0].ini + e.seg[0].dur })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { const { v } = a[0]; pon(0, 0.02, 'jar-arpa', 0.12); pon(0, 0.272, 'jar-mazo', 0.55); pon(0, 1.21, 'jar-cristal', 0.04); pon(0, 1.22, 'jar-mus-a', 0.12, a[1].i + 0.46); pon(0, 1.5, 'jar-dedos', 0.04); pon(0, 1.88, 'jar-rotu', 0.03); pon(0, 2.43, 'jar-gafas', 0.036); pon(0, v - 0.13, 'jar-caja', 0.18); }
  { const { M: m } = a[1], TY = m[2] + 0.06; pon(1, 0.42, 'jar-maquina', 0.16); pon(1, 0.75, 'jar-estampa', 0.5); pon(1, 0.9, 'jar-rueda', 0.12); pon(1, 1.08, 'jar-mus-b1', 0.2); pon(1, 1.5, 'jar-mus-b2', 0.062); pon(1, 3.13, 'jar-mus-b3', 0.075, m[4] - 0.12); pon(1, TY - 0.01, 'jar-tiron', 0.12); pon(1, m[3] - 0.17, 'jar-suspira', 0.07); pon(1, m[3] + 0.24, 'jar-oro', 0.034); pon(1, m[4] - 0.2, 'jar-mus-c', 0.045, m[5] - 0.2); pon(1, m[5] - 0.205, 'jar-nope', 0.42); pon(1, m[6] - 0.205, 'jar-nope', 0.42); pon(1, m[6] + 0.295, 'jar-nope3', 0.5); }
  { const { M: m } = a[2], TC = m[2] - 0.08, TT = m[6] - 0.24; pon(2, 0.03, 'jar-cajon', 0.15); pon(2, 0.02, 'jar-mus-d', 0.09, TC - 0.2); pon(2, 0.42, 'jar-polilla', 0.04); pon(2, m[1] + 0.06, 'jar-desenrolla', 0.05); pon(2, TC - 0.18, 'jar-fanfarria', 0.15); pon(2, TC + 0.36, 'jar-mus-e', 0.05, 4.23); pon(2, 4.235, 'jar-clac', 0.42); pon(2, 4.3, 'jar-fuga', 0.022); pon(2, 4.42, 'jar-mus-e2', 0.05, TT + 0.1); pon(2, TT + 0.15, 'jar-tabla', 0.42); pon(2, TT + 0.22, 'jar-mus-f', 0.1, a[2].D); [6.6, 7.24, 7.8, 8.28].forEach((t, i) => pon(2, t, 'jar-baja' + i, 0.034)); pon(2, 9.22, 'jar-pum', 0.3); [m[8], 10.02, 10.76, 11.14].forEach((t, i) => pon(2, t, 'jar-sube' + i, 0.034)); pon(2, m[9] + 0.36, 'jar-arriba', 0.085); }
  { const { M: m } = a[3]; pon(3, 0.21, 'jar-tarjeta', 0.36); pon(3, 0.06, 'jar-mus-g', 0.1, 3.42); pon(3, 3.96, 'jar-mus-g', 0.085, a[3].D); pon(3, m[1] - 0.16, 'jar-chistera', 0.1); pon(3, m[2] - 0.02, 'jar-saca', 0.024); pon(3, 3.41, 'jar-ding', 0.11, 3.62); pon(3, 4.02, 'jar-nono', 0.03); pon(3, 4.53, 'jar-desenfunda', 0.17); pon(3, 5.36, 'jar-bip', 0.1); }
  { const { M: m } = a[4], TA = m[1] + 0.28; pon(4, TA - 9 * 0.42, 'jar-mus-h1', 0.32); pon(4, TA - 9 * 0.42 + 2.2, 'jar-mus-h2', 0.085); pon(4, TA - 9 * 0.42 + 3.74, 'jar-mus-h3', 0.2); pon(4, 0.3, 'jar-cuerda', 0.04); pon(4, 2.12, 'jar-esponja', 0.14); pon(4, m[0] + 0.575, 'jar-dos', 0.2); pon(4, m[1] + 0.46, 'jar-mimo', 0.12); }
  { const { F, v } = a[5]; pon(5, 0.58, 'jar-mus-i', 0.026); pon(5, 0.96, 'jar-calderilla', 0.034); pon(5, v - 0.1, 'jar-clinc', 0.2); pon(5, F - 1.94, 'jar-enciende', 0.16); pon(5, F - 1.72, 'jar-redoble', 0.13); pon(5, F - 1.32, 'jar-telon', 0.12); pon(5, F - 1.1, 'jar-sube-arpa', 0.2); }
  return g;
};

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar(); W.F.empieza(); W.V.empieza(); W.G.empieza(); W.JAR.empieza(t); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, W.F, W.JAR, W.G, W.V); W.JAR.acaba(); W.G.acaba(); W.V.acaba(); W.F.acaba(); X.cierra();
};

const pildoras = { 'en-three-pennies': pildora3d({ slug: 'en-three-pennies', cuenta: 'en', voz: VOZ_ELEVEN,
  T: { en: { titulo: 'Three pennies sold for $800,000', guion: GUION } },
  fijo: () => '<div class="hud i fmt">TRUE STORY</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
  cssExtra: CSS, scriptExtra: 'const SIN_TABLERO = 1, PI3 = Math.PI, TABLA = ' + JSON.stringify(TABLA) + ';\n' + PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + VIV.SCRIPT + '\n' + GEM.SCRIPT + '\n' + CAR.SCRIPT + '\n' + JAR.SCRIPT + '\n' + COMUN + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ["E5", E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
  escenas: ESCENAS, tres: TRES, golpes, cola: 1.98, corte2d: 'seco', sonidos: { escena: null }, musica: false, inicio: 0.42, pausas: { 0: { dur: 0.42 }, 1: { dur: 1.5 }, 4: { dur: 2.3 } }, texto: { en: TEXTO } }) };
module.exports = { pildoras, GUION, PALABRAS };
