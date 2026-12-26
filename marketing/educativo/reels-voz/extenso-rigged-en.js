// Formato extenso (≈34 s) · @finanziapp (EE. UU.), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js + _vivos3d.js + _gemelos3d.js + _cara3d.js + _concurso3d.js). Sale el jueves 7-ene-2027, 11:00 de Nueva York.
// en-rigged-contest · «A children's hospital opens an envelope. Inside: a million dollars.» HISTORIA REAL. Guion, fuentes, cuentas y portada: guiones/2027-01-en-rigged-contest.md.
// Voz: VOZ_ELEVEN (Jon), sin tocar sus ajustes; tomas grabadas el 25-dic-2026. La caja de patatas del «TRY AGAIN.», el reglamento, el hombre de SECURITY (sin cara) y su chaqueta forrada de pegatinas, el sobre, el padre del sillón: _concurso3d.js.
//
// Fuentes (leídas el 25-dic-2026):
// - The Dallas Morning News, 5-2-2020 (recupera su noticia del 8-12-1995): «received a plain white envelope with only a Dallas postmark and no return address or note. But inside was only the $1 million winning game piece» · «The prize will be awarded in $50,000 annual donations over 20 years.»
// - Associated Press, 11-9-2001: «both prosecution and defense sources confirmed that [he] was behind the contribution» · la empresa «waived contest rules that required such pieces be redeemed only by winners and agreed to pay […] $50,000 a year for 20 years».
// - Departamento de Justicia de EE. UU., 21-8-2001: «fixing the outcome of several of [the] contests by controlling the distribution of the high value prize pieces».
// - Condena (agencia, 10-1-2003): «sentenced Thursday to 37 months in prison» · «director of security for [the company], which ran the games for the fast-food chain».
// - FTC, «What To Know About Real Contests and Prizes»: «Real sweepstakes are free and by chance. It's illegal to ask you to pay or buy something to enter or to increase your odds of winning.» https://consumer.ftc.gov/articles/fake-prize-sweepstakes-and-lottery-scams
// - Ni la cadena, ni el juego, ni el hospital, ni el nombre. La caja es un diseño propio (crema y azul). No se dice por qué lo mandó: nadie lo sabe seguro.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), VIV = require('./_vivos3d'), GEM = require('./_gemelos3d'), CAR = require('./_cara3d'), RIG = require('./_concurso3d');

// ——— cuentas ———
cuadra('50.000 $ al año, 20 años: un millón', 50000 * 20, 1000000);
cuadra('«six years later»: del matasellos (24-11-1995) a la detención (21-8-2001)', Math.round((Date.UTC(2001, 7, 21) - Date.UTC(1995, 10, 24)) / (365.25 * 864e5)), 6);
cuadra('jueves 7/1/2027', new Date(Date.UTC(2027, 0, 7)).getUTCDay(), 4);

const TEXTO = `A children's hospital opened a plain white envelope. Inside was a million dollars. ✉️

True story. Late 1995. No return address, no note, just a postmark and one tiny game piece from a fast-food contest: the $1 million winner. One of only three.

The rules said winners couldn't give their prize away. The company paid anyway: $50,000 a year for 20 years.

Almost six years later, the FBI arrested the man who had been stealing the winning pieces since 1989. His job? Director of security for the company that ran the contest. He got 37 months in prison.

And the envelope? Sources on both sides of the case said it came from him. Nobody knows for sure why. The company kept paying the hospital anyway.

So that one really was rigged. Here's what to remember before you enter the next one:
• Real sweepstakes are free. It's illegal to make you pay or buy something to enter, or to improve your odds.
• You never pay to collect a prize. No "taxes", no "shipping", no gift cards.
• Contests of skill are different: those can charge an entry fee.
• Got asked for money? Report it at ReportFraud.ftc.gov.

Who has been saying "those things are rigged" for 30 years? Send them this. They earned it 👇

Educational only, not financial advice.

Sources: The Dallas Morning News (Feb. 5, 2020); Associated Press (2001); U.S. Department of Justice (Aug. 21, 2001); wire report on the sentencing (Jan. 10, 2003); FTC, consumer.ftc.gov. Checked Dec 25, 2026.

#truestory #sweepstakes #scamalert #money`;
cuadra('texto: ≤ 1.900 caracteres', [...TEXTO].length <= 1900, true);

const GUION = [
  [0, 'A *children’s hospital* §opens an *envelope*. §Inside: §*{{$1 million|a million dollars}}*.'],
  [1, '*No name*. §*No note*. §Just a *winning piece* §from a *fast-food contest*.'],
  [2, 'The rules say §you *can’t give* a prize *away*. §The company *pays anyway*: §*{{$50,000|fifty grand}} a year*, §for *{{20 years|twenty years}}*.'],
  [3, '*Six years later*, §the FBI *arrests the guy* §*stealing* the winning pieces. §The contest’s own §*head of security*.'],
  [4, 'And the *envelope*? §That was *him*.'],
  [5, 'So yeah, §it was *rigged*. §And *by law*, §you never have to *buy anything* §to enter a *sweepstakes*.'],
  [6, 'Send this to whoever §*always said* those things were rigged. §They were *right*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 80 y 120 palabras', PALABRAS >= 80 && PALABRAS <= 120, true);

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .rt { position: absolute; left: 50%; top: 1500px; padding: 11px 34px 16px; border-radius: 22px; background: rgba(9,14,27,.94); border: 4px solid #ffc83d; color: #fff; font-size: 66px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; box-shadow: 0 12px 44px rgba(0,0,0,.45); }
  .rt i { font-style: normal; color: #ffd35c; }
  .nota { position: absolute; left: 50%; white-space: nowrap; top: 1610px; font: 600 29px/1.34 ${MONO}; color: #e2e8f4; background: rgba(7,11,22,.88); border-radius: 10px; padding: 7px 14px; opacity: 0; }
  .boc { position: absolute; left: 50%; top: 500px; background: #fff; border: 9px solid #141b2c; border-radius: 46px; padding: 8px 34px 16px; color: #141b2c; font-size: 72px; line-height: 1.04; font-weight: 900; letter-spacing: -.025em; white-space: nowrap; text-align: center; opacity: 0; box-shadow: 0 10px 34px rgba(0,0,0,.35); --x: 50%; }
  .boc::after { content: ''; position: absolute; left: var(--x); bottom: -30px; width: 42px; height: 42px; background: inherit; border-right: 9px solid #141b2c; border-bottom: 9px solid #141b2c; transform: translateX(-50%) skewX(12deg) rotate(45deg); border-radius: 0 0 10px 0; }
  .ta { position: absolute; background: #fffdf6; border: 5px dashed #1f4fae; border-radius: 16px; color: #1f3a78; font-weight: 900; font-size: 40px; letter-spacing: -.02em; padding: 3px 16px 7px; white-space: nowrap; opacity: 0; box-shadow: 0 6px 18px rgba(0,0,0,.35); }
  .sel { position: absolute; left: 50%; top: 520px; color: #ff3b4a; border: 20px solid #ff3b4a; border-radius: 34px; padding: 0 44px 18px; font-size: 212px; line-height: 1.02; font-weight: 900; letter-spacing: -.035em; white-space: nowrap; opacity: 0; background: rgba(18,10,20,.55); text-shadow: 0 6px 30px rgba(0,0,0,.4); }
  .tab { position: absolute; left: 46px; right: 46px; top: 484px; background: linear-gradient(180deg, #16284e, #0d1830); border: 7px solid #ffc83d; border-radius: 40px; padding: 22px 38px 28px; color: #fff; box-shadow: 0 24px 80px rgba(0,0,0,.55); opacity: 0; }
  .tab h2 { margin: 0 0 14px; font-size: 84px; line-height: .98; font-weight: 900; letter-spacing: -.03em; color: #ffd35c; text-align: center; white-space: nowrap; } .tab h2 span { color: #fff; }
  .fi { display: flex; align-items: center; gap: 24px; padding: 13px 0; border-top: 3px solid rgba(255,255,255,.14); opacity: 0; }
  .fi u { text-decoration: none; flex: 0 0 74px; height: 74px; border-radius: 50%; background: #ffc83d; color: #14203c; font-size: 50px; font-weight: 900; display: flex; align-items: center; justify-content: center; }
  .fi b { font-size: 53px; line-height: 1.1; font-weight: 800; letter-spacing: -.02em; } .fi b em { font-style: normal; color: #ffd98a; font-weight: 900; } .fi b s { text-decoration: none; display: block; font-size: 53px; font-weight: 900; color: #8fe8d8; letter-spacing: -.02em; }
`;
const T5 = 'translateX(-50%)', caj = (cls, txt, st, dt) => `<div class="${cls}" data-t="${dt == null ? T5 : dt}"${st ? ` style="${st}"` : ''}>${txt}</div>`;
const TA = [[90, 620, -8], [760, 560, 6], [420, 520, -3], [70, 860, 5], [800, 800, -6], [250, 720, 8], [600, 690, -9], [30, 1080, -5], [830, 1030, 7], [330, 940, 4], [650, 900, -4], [480, 1090, 9]];
const ESCENAS = [
  // 0 · Gancho
  { html: () => caj('boc b1', '??', 'left:36px;top:742px;font-size:62px;--x:70%', '') + caj('boc b2', '??', 'left:872px;top:728px;font-size:62px;--x:30%', ''), anim: function (s, e, el) { pop(el.querySelector('.b1'), s, 2.98, 9, -6); pop(el.querySelector('.b2'), s, 3.1, 9, 6); } },
  // 1 · El concurso
  { html: () => caj('rt r1', 'NO <i>NAME.</i>') + caj('rt r2', 'NO <i>NOTE.</i>') + caj('boc b1', 'ow!', 'left:300px;top:640px;--x:75%', '') + caj('nota', '1995', 'font-size:44px;top:1560px') + TA.map(([x, y, r], i) => `<div class="ta t${i}" data-t="" style="left:${x}px;top:${y}px">TRY AGAIN.</div>`).join(''),
    anim: function (s, e, el) { const g = e.seg[0], m = g.marcas; ver(el.querySelector('.r1'), s, g.ini - 0.04, m[0] - 0.02); ver(el.querySelector('.r2'), s, m[0] - 0.02, m[1] - 0.02); pop(el.querySelector('.b1'), s, 2.1, 2.5, -8); ver(el.querySelector('.nota'), s, 1.84, 3.42); for (let i = 0; i < 12; i++) { const T = 2.82 + 0.5 * Math.pow(i / 11, 0.7), R = [-8, 6, -3, 5, -6, 8, -9, -5, 7, 4, -4, 9][i]; pop(el.querySelector('.t' + i), s, T, 3.46, R); } } },
  // 2 · La norma y la empresa
  { html: () => caj('rt', '$50,000 <i>× 20 YEARS</i>'), anim: function (s, e, el) { const m = e.seg[0].marcas; ver(el.querySelector('.rt'), s, m[3] - 0.04); } },
  // 3 · Seis años después
  { html: () => caj('nota n1', 'August 2001', 'font-size:38px') + caj('boc b1', 'ow.', 'left:120px;top:620px;--x:70%', '') + caj('nota n2', 'He took the winning pieces from 1989 to 2001', 'top:1610px'), anim: function (s, e, el) { const m = e.seg[0].marcas; ver(el.querySelector('.n1'), s, 0.2, m[0] - 0.05); pop(el.querySelector('.b1'), s, 0.98, 1.4, -7); ver(el.querySelector('.n2'), s, m[1] + 0.1, m[2] - 0.05); } },
  // 4 · El sobre (nada encima)
  { html: () => '', anim: function () {} },
  // 5 · Amañado, y la pantalla para captura
  { html: () => caj('sel', 'RIGGED', '') + '<div class="tab" data-t=""><h2>REAL SWEEPSTAKES<br><span>ARE FREE</span></h2><div class="fi f1"><u>1</u><b>They can’t make you <em>pay</em><br>or <em>buy</em> to enter.</b></div><div class="fi f2"><u>2</u><b>They can’t make you <em>pay</em><br>to collect.</b></div><div class="fi f3"><u>3</u><b>Asked for money? It’s a <em>scam</em>:<s>ReportFraud.ftc.gov</s></b></div></div>',
    anim: function (s, e, el) { const g = e.seg[0], m = g.marcas, T1 = m[1] - 0.06, u = sale(tramo(s, T1, T1 + 0.2)), tb = el.querySelector('.tab'); pop(el.querySelector('.sel'), s, g.res[0].ini - 0.06, T1, -7); tb.style.opacity = s < T1 ? 0 : 1; tb.style.transform = 'translateY(' + (-70 * (1 - u)).toFixed(1) + 'px) scale(' + (0.95 + 0.05 * u).toFixed(3) + ')'; [['.f1', 0.1], ['.f2', 0.24], ['.f3', 0.38]].forEach(([q, x]) => { const f = el.querySelector(q), k = sale(tramo(s, T1 + x, T1 + x + 0.18)); f.style.opacity = k; f.style.transform = 'translateX(' + (-60 * (1 - k)).toFixed(1) + 'px)'; }); } },
  // 6 · Envío y bucle
  { html: () => caj('boc b1', 'mm-hm.', 'left:690px;top:490px;--x:20%', ''), anim: function (s, e, el) { const m = e.seg[0].marcas; pop(el.querySelector('.b1'), s, m[1] + 0.42, m[1] + 0.95, 5); } }
];

// ——— piezas comunes de las escenas (página): la mesa del fotograma 0 (y del último), bocadillos y vueltas ———
const COMUN = `
const J = (...a) => Object.assign({}, ...a), PULG = [0, 1, 1, 1], SENA = [0.75, 0, 1, 1], lim2 = (v, a, b) => Math.max(a, Math.min(b, v));
const vuelo = (A, C, u, h) => [A[0] + (C[0] - A[0]) * u, A[1] + (C[1] - A[1]) * u + 4 * h * u * (1 - u), A[2] + (C[2] - A[2]) * u], mezcla2 = (P, Q, u) => P.map((v, i) => mezcla(v, Q[i], u));
function pop(el, s, a, b, rz) { if (s < a || s > b) { el.style.opacity = 0; return; } const u = rebote(tramo(s, a, a + 0.16)), f = 1 - tramo(s, b - 0.07, b); el.style.opacity = Math.min(1, tramo(s, a, a + 0.04)) * f; el.style.transform = (el.dataset.t || '') + ' rotate(' + (rz || 0) + 'deg) scale(' + (0.55 + 0.45 * u).toFixed(3) + ')'; }
const CAM0 = [[0.04, 0.74, 2.55], [0.04, 0.5, 0]], CX = 0.38, CZ = 0.12, CE = 0.5, OX = -0.25, OZ = -0.28, SX = -0.23, SY = 0.24, SZ = 0.34;
// caras de la caja
const SUSTO = { tieso: 1, abre: 1.3, ojoG: 1.25, pup: 0.45, cejaA: 1.2, cejaT: -0.4, bw: 0.055, bu: 0.03, bd: 0.055, bc: 0 }, CULPA = { abre: 1, ojoG: 1.05, pup: 0.8, cejaA: 0.6, cejaT: -0.8, bw: 0.08, bo: 0.012, bc: -0.012, bu: 0, bd: 0 };
// el oso abre el sobre: q = 0 es el fotograma 0 (el abrecartas ya ha pasado y la solapa se levanta sola)
function correo0(C, K, q, o) {
  o = o || {}; C.correo(); const ca = tramo(q, -0.62, -0.36), co = tramo(q, -0.28, -0.02), le = suave(tramo(q, -0.36, -0.24)), so = rebote(tramo(q, -0.06, 0.24)), bo = q > -0.36 ? 0.03 * Math.exp(-(q + 0.36) * 9) * Math.abs(Math.sin((q + 0.36) * 24)) : 0;
  if (!o.sinSobre && ca > 0) { const y = lerp(1.7, 0.02, ca * ca), A = [SX, y, SZ + 0.1], P = mezcla(A, [SX, SY, SZ], le); C.sobre('a', { x: P[0], y: P[1], z: P[2], rx: lerp(-1.5, 0, le) + (ca < 1 ? 0.5 * Math.sin(ca * 7) : 0), rz: ca < 1 ? 0.3 * (1 - ca) : 0.012 * Math.sin(q * 60) * (co > 0 && co < 1 ? 1 : 0), esc: 0.72, solapa: 0.7 * so, luz: 0.85 * so }); }
  const P = { x: OX, z: OZ, esc: 0.86, abre: 1.15, ojoG: 1.12, my: q < -0.3 ? (q < -0.62 ? 0.7 : 0.2) : -0.6, mx: 0.1, cejaA: 0.7, bw: 0.05, bu: 0.01, bd: 0.03, cab: [0.12 * le, 0.05, 0.03 * Math.sin(q * 5)], md: mezcla([-0.3, 0.1, 0.62], [-0.24, 0.24, 0.72], le), mi: mezcla([0.34, 0.12, 0.62], [lerp(0.34, -0.12, co), 0.46 + 0.02 * Math.sin(q * 70) * (co > 0 && co < 1 ? 1 : 0), 0.74], le) };
  const O = C.oso(o.oso ? J(P, o.oso) : P); if (!o.sinAbre && q > -0.34 && q < 0.35) { const h = O.punto('mi'); C.abrecartas({ x: h[0] - 0.02, y: h[1] + 0.02, z: h[2], rz: 1.25, esc: 0.8 }); }
  if (!o.sinCaja) C.caja(J(SUSTO, { x: CX, z: CZ, esc: CE, ry: -0.22, tieso: q < -0.62 ? 0.3 : 1, temb: q, mx: -0.8, my: q < -0.4 ? 0.4 : -0.25, y: bo, mi: [0.52, 0.42, 0.26], md: [-0.5, 0.42, 0.26], di: [-0.3, 1, 0], dd: [0.3, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.2, fd: 0.2 }, o.caja || {}));
  return O;
}
// la sala de los agentes: la caja, en el suelo; él, siempre cortado por el cuello
const LADR = { x: 0.3, z: -0.4, esc: 1.45 }, CAJA3 = { x: -0.42, z: 1.35, esc: 0.5 }, CAMG = [[0, 0.62, 4.25], [0, 0.4, 0]];
`;

// 0 · Gancho: el sobre se abre solo · 0,26 salta la pegatina: WINNER · $1,000,000, pegada a la cámara · 1,16 se le planta a la caja en la frente (se le caen dos patatas) · «a million dollars»: el millón, macizo · y los dos miran a cámara: ???
const E0 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, TP = 0.26, TV = 0.94, TF = 1.16, TM = m[2] - 0.08, TQ = 2.92, de = s - TF, gol = de > 0 ? Math.exp(-de * 9) * Math.cos(de * 32) : 0, sal = s > TM ? 0.06 * Math.abs(Math.sin((s - TM) * 13)) * Math.exp(-(s - TM) * 3) : 0; X.sombra(1.8, 0, 0.4, 0.2);
  camara(W, via(s, [[0, CAM0[0], CAM0[1]], [TP, [0.04, 0.73, 2.48], [0.04, 0.5, 0], 'r'], [TV, [0.04, 0.73, 2.52], [0.04, 0.51, 0], 'r'], [TF + 0.08, [0.09, 0.74, 2.6], [0.08, 0.55, 0], 'g'], [TF + 0.2, [0.1, 0.74, 2.58], [0.09, 0.55, 0], 'r'], [TF + 0.46, [0.33, 0.76, 1.62], [0.35, 0.6, 0.12]], [TM - 0.04, [0.34, 0.75, 1.4], [0.36, 0.61, 0.12], 'r'], [TM + 0.16, [0.05, 0.78, 3.0], [0.05, 0.63, 0], 'g'], [D, [0.05, 0.76, 2.78], [0.05, 0.61, 0], 'r']]), sacude(s, [[TP, 0.02], [TF, 0.05], [TM, 0.08]]));
  const mira = s < TF ? { mx: s > TP ? 0.1 : -0.8, my: s > TP ? 0.1 : -0.3 } : s < TQ ? { mx: 0, my: 1, biz: 1 } : { mx: 0, my: 0 }, FU = { 7: TF + 0.1, 16: TF + 0.26 };
  correo0(C, K, s, { oso: s > TP ? { mx: s < TF ? 0.5 : s < TQ ? 0.95 : 0, my: s < TF ? 0.2 : s < TQ ? 0.1 : 0, abre: 1.25, ojoG: 1.2, pup: 0.6, cejaA: 1.2, cejaT: -0.4, y: sal, cab: [0, s < TF ? 0.15 : s < TQ ? 0.5 : 0, s > TQ ? 0.12 : 0.03], bw: 0.045, bu: 0.012, bd: s > TF ? 0.055 : 0.03, md: [-0.24, 0.24, 0.72], mi: s < 0.4 ? [-0.12, 0.46, 0.74] : [0.26, 0.2, 0.68] } : {},
    caja: J(mira, { aplasta: 1 - 0.22 * gol, incl: de > 0 ? -0.22 * Math.exp(-de * 6) : 0, y: sal, frente: de > 0 ? 1 : 0, peg: 1, ry: s < TF ? -0.22 : -0.1, lado: de > 0.3 && s < TM ? 0.05 * Math.sin(de * 9) : 0, prieto: de > 0 && de < 0.18 ? 1 : 0, f: (i) => (FU[i] && s > FU[i] ? { no: 1 } : null), mi: s > TQ ? [0.62, 0.52, 0.2] : [0.52, 0.42, 0.26], md: s > TQ ? [-0.62, 0.52, 0.2] : [-0.5, 0.42, 0.26], di: s > TQ ? [0.8, 0.5, 0.2] : [-0.3, 1, 0], dd: s > TQ ? [-0.8, 0.5, 0.2] : [0.3, 1, 0], pi: s > TQ ? [0, 1, 0.3] : [0, 0, 1], pd: s > TQ ? [0, 1, 0.3] : [0, 0, 1] }) });
  // la pegatina
  if (s > TP && s < TF) { const u = sale(tramo(s, TP, TP + 0.3)), v = Math.pow(tramo(s, TV, TF), 1.5), H = C.CAJ.punto('frente'), A = vuelo([SX, SY + 0.16, SZ], [0.02, 0.56, 1.3], u, 0.2), P = v > 0 ? vuelo([0.02, 0.56, 1.3], H, v, 0.1) : A; C.gana({ x: P[0], y: P[1], z: P[2], ry: (1 - u) * 12.6 + 0.2 * Math.sin(s * 10) * (1 - v), rz: 0.05 * Math.sin(s * 7) - 0.07 * v + 6.283 * v, esc: lerp(lerp(0.08, 0.46, u) + 0.07 * tramo(s, TP + 0.3, TV), 0.31, v) }); }
  [[7, -0.02, 0.0], [16, 0.12, 0.6]].forEach(([i, dx, r]) => { const a = s - FU[i]; if (a < 0) return; const y = Math.max(0.018, 0.86 + 0.8 * a - 4.9 * a * a), q = y > 0.02 ? a : Math.min(a, 0.56); C.patata(CX + dx * 0.6 + 0.28 * (i === 7 ? -1 : 0.7) * Math.min(a, 0.55), y, CZ + 0.24 + 0.2 * Math.min(a, 0.55), 1.57, r + q * 5, 0, 0.3); });
  if (s > TM - 0.14) { X.cae('millon', '$1,000,000', s, TM, { px: 540, py: 590, d: 2.95, alto: 184, max: 960, rx: -0.08, rz: -0.015, mat: C.AZUL }); F.chispas(s, TM, [0, 0.95, -0.1], 0.9, 22); }
};

// 1 · NO NAME: el remite, vacío · NO NOTE: el oso lo sacude y no cae nada · la pegatina · y 1995: un niño se la arranca del moflete (ow!): TRY AGAIN. · la cola da la vuelta a la manzana · la caja, con el moflete en carne viva, suda aceite.
const E1 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, g = e.seg[0], D = e.fin - e.ini - 0.3, TN = m[0] - 0.03, TW = m[1] - 0.06, TC = m[1] + 0.27, TR = 2.04, TG = m[2] + 0.02, TV = 3.44;
  if (s < TC) {
    X.sombra(1.8, 0, 0.4, 0.2); const nt = s >= TN, w = tramo(s, TN, TN + 0.16), sh = nt && s < TW ? Math.sin((s - TN) * 44) * (1 - tramo(s, TW - 0.12, TW)) : 0; camara(W, via(s, [[0, [-0.06, 0.62, 1.92], [-0.06, 0.5, 0.3]], [TN, [-0.06, 0.6, 1.72], [-0.06, 0.5, 0.4], 'r'], [TN + 0.14, [-0.02, 0.62, 2.0], [-0.04, 0.53, 0.2], 'g'], [TW, [-0.02, 0.62, 1.9], [-0.02, 0.53, 0.2], 'r'], [TW + 0.18, [0.4, 0.7, 1.12], [0.4, 0.64, 0.2]], [TC, [0.4, 0.69, 0.98], [0.4, 0.65, 0.2], 'r']]));
    C.correo(); const rz = nt ? lerp(0.03, 3.14, sale(w)) + 0.1 * sh : 0.03 + 0.02 * Math.sin(s * 5), O = C.oso({ x: -0.06, z: -0.28, esc: 0.86, y: 0, mx: nt ? 0 : -0.2, my: nt ? -0.5 : -0.4, abre: 1.05, cejaA: nt ? 1 : 0.4, cejaT: -0.3, bw: 0.045, bd: nt ? 0.03 : 0.006, cab: [nt ? 0.15 : 0.05, 0, 0.05 * sh], orej: nt ? 0.3 : 0, mi: [0.3, nt ? 0.52 : 0.4, 0.62], md: [-0.3, nt ? 0.52 : 0.4, 0.62] }); C.sobre('a', { x: -0.06, y: (nt ? 0.4 : 0.38) + 0.03 * sh, z: 0.36, rz, esc: 0.86, solapa: 0.65, luz: 0 }); if (!nt) C.remite('a', rebote(tramo(s, g.ini - 0.05, g.ini + 0.14)) * (1 + 0.06 * Math.sin(s * 16)));
    if (nt) { const a = s - TN - 0.1; if (a > 0) { const y = Math.max(0.02, 0.24 - 0.35 * a), z = 0.4; for (let i = 0; i < 5; i++) K.mete(K.AGU, -0.06 + 0.09 * (i - 2) + 0.03 * Math.sin(a * 8 + i), y - 0.03 * (i % 2), z, { esc: 0.006 }); } }
    C.caja(J(SUSTO, { x: CX + 0.02, z: CZ, esc: CE, ry: s > TW ? 0 : -0.25, tieso: 0.7, frente: 1, mx: s > TW ? 0 : -0.8, my: s > TW ? 1 : 0, biz: s > TW ? 1 : 0, mi: [0.52, 0.42, 0.26], md: [-0.5, 0.42, 0.26], di: [0, 1, 0], dd: [0, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1] }));
  } else {
    // 1995 (la caja y el niño, a escala de la cola)
    const ce = s >= TV, b = s - TR, pu = tramo(s, TR, TR + 0.13), Z = 0.92, E = 0.36; C.barrio(t); X.sombra(s > TG && !ce ? 4.6 : 1.4, 0, 0.3, s > TG && !ce ? -1.4 : 0.8);
    camara(W, ce ? via(s, [[TV, [-0.02, 0.4, 2.0], [0.0, 0.33, Z]], [D, [0.02, 0.4, 1.78], [0.02, 0.34, Z], 'r']]) : via(s, [[TC, [0.12, 0.42, 2.45], [0.12, 0.33, Z]], [TR, [0.12, 0.42, 2.2], [0.12, 0.33, Z], 'r'], [TG, [0.12, 0.42, 2.1], [0.12, 0.33, Z], 'r'], [TG + 0.42, [1.5, 4.7, 6.6], [0.05, 0.8, -1.2]], [TV, [1.1, 4.4, 6.1], [0.05, 0.8, -1.2], 'r']]), sacude(s, [[TR + 0.05, 0.012]]));
    const ow = b > 0 ? Math.exp(-b * 7) : 0; C.caja(J(ce ? CULPA : b < 0 ? { bw: 0.09, bc: 0.03, cejaA: 0.5, cejaT: -0.4, mx: 0.6 } : b < 0.24 ? J(SUSTO, { prieto: 1, bw: 0.07, bd: 0.07 }) : CULPA, { x: 0, y: 0.025, z: Z, esc: E, tieso: ce ? 0.1 : b > 0 ? ow : 0.1, peg: pu >= 1 || ce ? 2 : 1, pegU: pu, irrit: ce ? 1 : b > 0 ? 0.7 : 0, tirita: ce ? 1 : 0, giro: ce ? 0.42 * suave(tramo(s, TV + 0.12, TV + 0.34)) : 0.1 * ow, lado: ce ? 0.03 * Math.sin(s * 5) : -0.1 * ow, aplasta: 1 + 0.12 * ow, mx: ce ? (s < TV + 0.36 ? 0.7 : -0.5) : b > 0 ? 0.6 : 0.7, my: ce ? 0 : 0.05, mi: [0.56, 0.3, 0.22], md: ce ? [-0.4, 0.36, 0.34] : [-0.56, 0.3, 0.22], dd: ce ? [0.4, 1, 0.1] : [0, -1, 0.2], pd: ce ? [0, 0, 1] : [1, 0, 0], fd: ce ? SENA : 0.3 }));
    if (!ce) { const P = C.CAJ.punto('peg'), N0 = [0.36, 0.025, Z + 0.1], En = 0.42, dentro = (p) => [(p[0] - N0[0]) / En, (p[1] - N0[1]) / En, (p[2] - N0[2]) / En], A = dentro([P[0] + 0.03, P[1], P[2] + 0.02]), B = [-0.15, 1.02, 0.42], q = b < 0 ? suave(tramo(s, TC, TR - 0.06)) : 1; C.nino({ x: N0[0], y: N0[1] + 0.05 * Math.abs(Math.sin(s * 12)) * En, z: N0[2], esc: En, helice: s * (b > 0 ? 26 : 9), cab: [0, -0.4, 0.06 * Math.sin(s * 8)], mx: b > 0.1 && b < 0.4 ? 0 : -0.7, abre: 1.1, bw: 0.26, bc: b > 0.18 ? -0.04 : 0.12, bu: 0.02, bd: b > 0.18 ? 0.05 : 0.18, bt: 0.3, cejaA: 0.8, md: b < 0 ? mezcla([-0.3, 0.4, 0.3], A, q) : mezcla(A, B, sale(tramo(b, 0, 0.16))), dd: b < 0 ? [-1, 0, -0.2] : [-0.2, 1, 0], pd: [0, 0, 1], fd: b < 0 ? 0.3 : 0.7 }); if (b > 0 && b < 0.5) F.chispas(s, TR + 0.04, [P[0], P[1], P[2] + 0.04], 0.12, 9); }
    // el sudor de aceite
    if (ce) { const a = tramo(s, TV + 0.2, D), h = C.CAJ.punto([-0.33, 0.8 - 0.32 * a * a, 0.13]); K.mete(K.ORO, h[0], h[1], h[2], { esc: 0.026 * Math.min(1, a * 6) }); const h2 = C.CAJ.punto([0.36, 0.84 - 0.2 * a, 0.12]); K.mete(K.ORO, h2[0], h2[1], h2[2], { esc: 0.018 * Math.min(1, a * 4) }); }
  }
};

// 2 · El reglamento golpea la mesa: NO GIVING PRIZES AWAY · una mano con traje le baja la hoja y le pone una magdalena encima · y nieva: $50,000, veinte años seguidos, sobre el oso.
const E2 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, TB = 0.34, TH = m[0] - 0.08, TT = m[1] - 0.1, TM = TT + 0.42, T5 = m[2] - 0.1, TX = m[3], b = s - TB; X.sombra(2.0, 0, 0.5, 0.2); C.correo();
  camara(W, via(s, [[0, [0.02, 0.78, 2.75], [0.02, 0.57, 0]], [TB, [0.02, 0.76, 2.65], [0.02, 0.57, 0], 'r'], [TB + 0.16, [0.02, 0.82, 3.0], [0.02, 0.63, 0], 'g'], [TT, [0.02, 0.78, 2.7], [0.02, 0.65, 0], 'r'], [T5, [0.02, 0.8, 2.75], [0.02, 0.63, 0], 'r'], [T5 + 0.5, [0.0, 0.97, 3.1], [0.0, 0.63, 0.1]], [D, [-0.02, 0.88, 2.8], [-0.02, 0.58, 0.1], 'r']]), sacude(s, [[TB, 0.1], [TB + 0.09, 0.05], [TM + 0.02, 0.02]]));
  const salt = b > 0 ? 0.07 * Math.exp(-b * 7) * Math.abs(Math.sin(b * 20)) : 0, ho = rebote(tramo(s, TH, TH + 0.2)) * (1 - suave(tramo(s, TT + 0.16, TT + 0.38))), ta = rebote(tramo(s, TM, TM + 0.2)), fel = s > TM + 0.12, ab = suave(tramo(s, TM + 0.5, TM + 0.8)), n = lim2(Math.floor((s - T5 - 0.35) / 0.1) + 1, 0, 20), pil = tramo(s, T5 + 0.5, T5 + 2.4);
  // el oso y la caja
  C.oso({ x: -0.46, z: -0.3, esc: 0.86, y: salt, abre: s < TH ? 1.2 : s < TT ? 0.9 : 1.15, ojoG: 1.12, pup: s < TB + 0.4 ? 0.6 : 1, mx: s < T5 ? 0.6 : 0.1, my: s > T5 ? 0.7 - 0.5 * pil : 0.1, orej: s > TH && s < TM ? 0.9 : 0, cejaA: s > T5 ? 1 : 0.6, cejaT: s > TH && s < TM ? -0.9 : -0.3, bw: s > T5 ? 0.08 : 0.04, bc: s > TH && s < TM ? -0.03 : 0.035, bu: 0.004, bd: s > T5 ? 0.06 : 0.008, risa: s > T5 ? 0.4 : 0, cab: [s > T5 ? -0.25 + 0.2 * pil : 0, s < T5 ? 0.3 : 0.1, 0.05 * Math.sin(s * 7)], mi: s > T5 ? [0.56, 0.62 + 0.06 * Math.sin(s * 13), 0.2] : [0.3, 0.14, 0.6], md: s > T5 ? [-0.56, 0.62 + 0.06 * Math.cos(s * 12), 0.2] : [-0.3, 0.14, 0.6], ci: [0.7, -0.6, 0.2], cd: [-0.7, -0.6, 0.2] });
  C.caja(J(s < TM ? SUSTO : { abre: 1.1, risa: 0.4, cejaA: 0.7, bw: 0.12, bc: 0.05, bu: 0.005, bd: 0.05 }, { x: 0.5, z: -0.05, esc: CE, y: salt * 1.2, ry: -0.3, frente: 1, tieso: s < TB ? 0.3 : s < TM ? 1 : 0.15, temb: s, mx: s < T5 ? -0.8 : -0.3, my: s < T5 ? 0 : 0.7, mi: s > T5 ? [0.6, 0.85, 0.2] : [0.56, 0.4, 0.24], md: s > T5 ? [-0.6, 0.85, 0.2] : [-0.5, 0.4, 0.26], di: [0, 1, 0], dd: [0, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 }));
  // el reglamento
  if (s > TB - 0.16 && ab < 1) { const y = b < 0 ? lerp(0, 1.6, Math.pow(-b / 0.16, 0.8)) : 0; C.regla(J(fel ? { feliz: 1, bw: 0.13, bc: 0.06, cejaA: 0.8, rubor: 1 } : { enf: 0.6, cejaT: 0.9, cejaA: 0.2, bw: 0.13, bu: 0.02, bd: s > TH ? 0.05 + 0.08 * Math.abs(Math.sin(s * 15)) : 0.01, bc: -0.03, mx: 0, my: -0.1 }, { x: 0.05 + 1.1 * ab, y, z: 0.32, esc: 0.5, aplasta: b > 0 ? 1 - 0.22 * Math.exp(-b * 11) * Math.cos(b * 38) : 1.1, lado: fel ? 0.06 * Math.sin(s * 9) : 0, hoja: ho, tarta: ta, nata: fel ? 1 : 0, mi: s > TH && s < TT ? [0.62, 0.86, 0.3] : [0.66, 0.34, 0.2], di: s > TH && s < TT ? [0.4 * Math.sin(s * 15), 1, 0] : [0, -1, 0.2], pi: [0, 0, 1], fi: s > TH && s < TT ? SENA : 0.4, md: s > TH && s < TT ? [-0.56, 0.4, 0.2] : [-0.66, 0.34, 0.2], dd: s > TH && s < TT ? [0.9, 0, 0.2] : [0, -1, 0.2], fd: s > TH && s < TT ? 0.9 : 0.4 })); if (b > 0) { F.humo(s, TB, [-0.2, 0.03, 0.5], 0.5, 8); F.humo(s, TB, [0.3, 0.03, 0.5], 0.5, 8); } }
  // la mano con traje: baja la hoja y deja la magdalena
  if (s > TT && s < TM + 0.62) { const u = suave(tramo(s, TT, TT + 0.18)), v = suave(tramo(s, TT + 0.2, TM)), w = suave(tramo(s, TM + 0.24, TM + 0.6)), A = [1.2, 1.7, 0.7], B = [0.2, 1.02 - 0.42 * tramo(s, TT + 0.16, TT + 0.36), 0.42], Q = [0.22, 0.86, 0.42], P = w > 0 ? mezcla2([Q], [A], w)[0] : v > 0 ? mezcla(B, Q, v) : mezcla(A, B, u); C.traje({ s: [P[0] + 1.3, P[1] + 0.75, P[2] + 0.1], m: P, d: [-1, -0.25, -0.1], p: [0, -1, 0], f: 0.25 }); }
  // nieve de cheques: uno por año
  for (let i = 0; i < 20; i++) { const T = T5 + (i ? 0.28 + 0.1 * i : 0), a = s - T; if (a < 0) continue; const r = (k) => 2 * K.rd(i, k) - 1, F0 = i ? [-0.28 + 0.62 * r(1), 0.03 + 0.017 * i, 0.44 + 0.34 * K.rd(i, 2)] : [-0.46, 0.86, -0.2], du = i ? 0.62 : 0.75, u = Math.min(1, a / du), A = i ? [F0[0] + 0.25 * r(3), 1.7, F0[2] + 0.1] : [0.02, 1.35, 1.2], P = i ? [lerp(A[0], F0[0], u) + 0.09 * Math.sin(u * 9 + i) * (1 - u), lerp(A[1], F0[1], u), lerp(A[2], F0[2], u)] : u < 0.62 ? [0.02 + 0.04 * Math.sin(u * 12), lerp(1.35, 0.5, sale(u / 0.62)), 1.2] : vuelo([0.02, 0.5, 1.2], F0, (u - 0.62) / 0.38, 0.35); C.cheque(i, { x: P[0], y: P[1], z: P[2], rx: i ? lerp(-0.3 + 0.8 * r(4), -1.5, u * u) : u < 0.62 ? 0.1 * Math.sin(u * 14) : lerp(0, -1.25, (u - 0.62) / 0.38), ry: i ? 0.5 * r(5) * (1 - u) : 0, rz: i ? 0.7 * r(6) : 0.08 * Math.sin(u * 10), esc: i ? 0.8 : lerp(0.92, 0.7, tramo(u, 0.62, 1)) }); }
  if (s > T5 + 0.3) C.anio(Math.max(1, n), n < 20 ? ((s - T5 - 0.35) / 0.1) % 1 : 1, { x: 0.35, y: 0.33, z: 0.7, rx: -0.1, ry: -0.14, esc: 0.56 * rebote(tramo(s, T5 + 0.3, T5 + 0.5)) });
};

// 3 · Seis años después: se enciende el foco. El agente, con pinzas, le arranca la pegatina: TRY AGAIN. · ella aguanta, tiembla… y señala con una patata · el hombre de la chaqueta, con la cara pixelada, sube las manos y se le abre: forrada de premios · la credencial: HEAD OF SECURITY.
const E3 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, TL = 0.12, TR = 0.9, TS = 1.42, TB = 1.76, TM = TB + 0.12, TA = m[1] - 0.1, TP = m[2] - 0.05, TI = m[3] - 0.12;
  if (s < TB) {
    const on = s > TL ? 1 : 0, b = s - TR, pu = tramo(s, TR, TR + 0.12), ow = b > 0 ? Math.exp(-b * 6) : 0, X0 = -0.22, Z0 = 1.0, tm = 0.008 * Math.sin(s * 64); C.rueda({ tab: [X0, Z0], lamp: [X0, 2.05, Z0 + 0.05], foco: on, bal: 0.05 * Math.sin(s * 4) }); X.sombra(1.8, 0, 0.7, 0.8);
    camara(W, via(s, [[0, [0.02, 1.0, 3.35], [0.0, 0.86, 0.9]], [TR, [0.02, 0.98, 3.0], [-0.02, 0.86, 0.9], 'r'], [TS, [0.0, 0.98, 2.85], [-0.02, 0.88, 0.9], 'r'], [TB, [0.1, 0.98, 2.7], [0.06, 0.9, 0.9], 'r']]), sacude(s, [[TR + 0.05, 0.02]]));
    const se = s > TS ? rebote(tramo(s, TS, TS + 0.16)) : 0; C.caja(J(b < 0 ? CULPA : b < 0.26 ? J(SUSTO, { prieto: 1, bw: 0.07 }) : J(CULPA, { mx: se > 0.5 ? -0.5 : 0.8 }), { x: X0 + tm, y: 0.45, z: Z0, esc: 0.5, tieso: 0.25 + 0.75 * ow, temb: s, peg: pu >= 1 ? 2 : 1, pegU: pu, irrit: b > 0 ? 1 : 0, lado: -0.1 * ow, aplasta: 1 + 0.1 * ow, f: (i) => (i === 24 && se > 0.05 ? { no: 1 } : null), mi: se > 0 ? mezcla([0.5, 0.4, 0.3], [0.68, 0.66, 0.3], se) : [0.5, 0.36, 0.3], di: se > 0.3 ? [1, 0.25, 0.1] : [-0.6, 0.8, 0], pi: [0, 0, 1], fi: se > 0.3 ? 0.8 : 0.5, md: [-0.5, 0.36, 0.3], dd: [0.6, 0.8, 0], pd: [0, 0, 1], fd: 0.5 })); if (se > 0.05) { const h = C.CAJ.punto('mi'); C.patata(h[0] + 0.09, h[1] + 0.02, h[2] + 0.02, 0, 0, -1.33, 0.36); }
    [[-0.34, 0.7, 0], [0.35, 0.78, 0.35], [-0.2, 0.86, 0.6]].forEach(([x, y, f], i) => { const a = (s * 0.8 + f) % 1, h = C.CAJ.punto([x, y - 0.3 * a * a, 0.14 + 0.03 * i]); if (on) K.mete(K.ORO, h[0], h[1], h[2], { esc: 0.017 * Math.min(1, a * 6) }); });
    // el agente y sus pinzas
    const P = C.CAJ.punto('peg'), N0 = [0.5, -0.12, 0.72], En = 0.86, A = [(P[0] + 0.12 - N0[0]) / En, (P[1] + 0.02 - N0[1]) / En, (P[2] + 0.12 - N0[2]) / En], B = [-0.12, 1.42, 0.5], q = b < 0 ? suave(tramo(s, 0.3, TR - 0.1)) : 1, H = b < 0 ? mezcla([0.1, 0.86, 0.62], A, q) : mezcla(A, B, sale(tramo(b, 0, 0.18))), ga = suave(tramo(s, m[0] - 0.02, m[0] + 0.16)) * (1 - 0 * se), Q = C.agente({ x: N0[0], y: N0[1], z: N0[2], ry: -0.35, esc: En, gafas: ga, cab: [0.1, -0.35 + (se > 0.5 ? 0.7 : 0), 0], mx: se > 0.5 ? 0.8 : -0.8, my: -0.1, abre: 0.8, cejaA: 0.4 + 0.6 * ga, cejaT: 0.4, bw: 0.13, bc: -0.02, md: H, cd: [-0.4, -1, 0.2], dd: b < 0 ? [-0.8, 0, 0.3] : [-0.2, 1, 0], pd: [0, -1, 0.2], fd: [0.2, 0.2, 0.9, 1] }), h = Q.punto('md'); C.pinzas({ x: h[0], y: h[1], z: h[2] + 0.02, rz: b < 0 ? 1.45 : 0.3, abre: b < -0.12 ? 1 : 0, esc: 0.6 }); if (b > 0 && b < 0.4) F.chispas(s, TR + 0.03, [P[0], P[1], P[2] + 0.05], 0.18, 9);
  } else {
    // el hombre de la chaqueta
    const ma = rebote(tramo(s, TM, TM + 0.22)), ab = rebote(tramo(s, TA, TA + 0.34)), pl = 0.3 * Math.exp(-(s - TM) * 1.6) * Math.sin((s - TM) * 9); C.rueda({ foco: 1, lampara: 0, lamp: [0.3, 3.4, 1.4], luz: { hemi: 0.6, sol: 1.2 } }); X.sombra(3.4, 0, 1.4, 0); const L = C.ladron(J(LADR, { manos: ma, abre: ab, placa_: pl + (s > TI ? 0.22 * Math.exp(-(s - TI) * 5) * Math.sin((s - TI) * 24) : 0), t: s })), c = L.punto('cred');
    camara(W, via(s, [[TB, [0.3, 0.5, 3.6], [0.3, 0.45, -0.4]], [TM + 0.1, [0.2, 0.95, 4.4], [0.26, 1.2, -0.4]], [TA, [0.18, 1.05, 4.3], [0.28, 1.36, -0.4], 'r'], [TA + 0.3, [0.24, 1.05, 4.75], [0.3, 1.36, -0.4], 'g'], [TP, [0.27, 1.08, 4.3], [0.3, 1.38, -0.4], 'r'], [TI, [c[0], c[1] + 0.03, c[2] + 1.5], c, 'g'], [D, [c[0], c[1] + 0.02, c[2] + 1.36], c, 'r']]), sacude(s, [[TA + 0.1, 0.03], [TI, 0.03]]));
    if (ab > 0.6) for (let i = 0; i < 7; i++) { const k = i % 2 ? 1 : -1, q = (s * 1.3 + i * 0.29) % 1; X.halo({ x: 0.3 + k * (0.62 + 0.36 * K.rd(i, 1 + Math.floor(s * 1.3 + i * 0.29))), y: 1.05 + 0.95 * K.rd(i, 2 + Math.floor(s * 1.3 + i * 0.29)), z: 0.35, esc: 0.42 * Math.sin(q * PI3), op: 0.8 * Math.sin(q * PI3) * (s < TP + 0.3 ? 1 : 0), color: 0xfff0b0 }); }
    if (s < TP + 0.2) C.caja(J(SUSTO, { x: -0.62, y: 0, z: 0.95, esc: 0.5, ry: 0.5, peg: 2, irrit: 1, mx: 0.8, my: 0.9, bd: ab > 0.3 ? 0.1 : 0.05, tieso: 1, temb: s, mi: [0.56, 0.6, 0.26], md: [-0.56, 0.6, 0.26], di: [0, 1, 0], dd: [0, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 }));
  }
};

// 4 · EL SOBRE. Silencio. Del bolsillo de dentro asoma, a tironcitos, un sobre blanco; se vence y cae despacio, como una hoja, hasta los pies de la caja. Boca arriba: «Children's Hospital». A ella se le empiezan a caer las patatas. «And the envelope? That was him.»
const E4 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, g = e.seg[0], m = g.marcas, D = e.fin - e.ini - 0.3, TV = 1.3, TC = 1.4, TS = 2.36, TH = m[0] - 0.06, EC = 0.8, FIN = [-0.03, 0.014, 1.3], CJ = { x: -0.2, z: 0.72 }; C.rueda({ foco: 1, lampara: 0, lamp: [0.1, 3.2, 1.7], luz: { hemi: 0.5, sol: 1.05 } }); X.sombra(3.2, 0, 1.2, 0.3); const L = C.ladron(J(LADR, { manos: 1, abre: 1, placa_: 0.04 * Math.sin(s * 3), t: 0.4 })), B = L.punto('bols'), gi = L.giro();
  // asoma en tres tirones, se vence y cae como una hoja
  const as = 0.045 * rebote(tramo(s, 0.2, 0.34)) + 0.065 * rebote(tramo(s, 0.52, 0.66)) + 0.085 * rebote(tramo(s, 0.86, 1.0)), ve = suave(tramo(s, 1.12, TC)), u = tramo(s, TC, TS), v = Math.pow(u, 1.15), P0 = [B[0], B[1] - 0.12 + as * 1.35 + 0.03 * ve, B[2] - 0.02 + 0.16 * ve], P = u > 0 ? [lerp(P0[0], FIN[0], suave(v)) + 0.3 * Math.sin(v * 9.4) * (1 - v), lerp(P0[1], FIN[1], v), lerp(P0[2], FIN[2], suave(v))] : P0, tq = s - TS;
  C.sobre('b', { x: P[0], y: P[1], z: P[2], rx: u > 0 ? lerp(gi.x + 0.7, -1.571, suave(v)) + 0.5 * Math.sin(v * 9.4 + 1) * (1 - v) : gi.x + 0.7 * ve, ry: lerp(gi.y, 0, Math.min(1, ve + u)), rz: u > 0 ? 0.55 * Math.cos(v * 9.4) * (1 - v) + 0.06 * v : gi.z + 0.05 * Math.sin(s * 30) * (as > 0 && s < 1.02 ? 1 : 0), esc: lerp(0.58, EC, suave(v)) });
  // la caja lo sigue con la mirada; se queda mirándolo; y luego, a él
  const el_ = s > TH, ca = rebote(tramo(s, TS + 0.06, TS + 0.2)), FU = {}; [[3, TS + 0.3], [22, TS + 0.66], [11, TS + 1.0], [27, TH + 0.24], [6, TH + 0.44]].forEach(([i, T]) => { FU[i] = T; });
  C.caja(J(SUSTO, CJ, { esc: 0.5, y: 0, ry: 0.06, peg: 2, irrit: 1, tieso: 1 - 0.7 * tramo(s, TS + 0.1, TS + 1.4), temb: s < TS ? s : 0, mx: el_ ? 0.75 : u > 0 ? lerp(0.75, 0.1, v) : 0.75, my: el_ ? 0.95 : u > 0 ? lerp(0.95, -0.95, v) : 0.95, incl: el_ ? -0.1 : 0.12 * ca, abre: s > TS ? 1.2 : 1.3, ojoG: s > TS ? 1.18 : 1.25, pup: s > TS ? 0.7 : 0.45, cejaT: -0.5, bw: s > TS ? 0.035 : 0.055, bu: s > TS ? 0.012 : 0.03, bd: s > TS ? 0.02 : 0.055, f: (i) => (FU[i] && s > FU[i] ? { no: 1 } : null), mi: [0.5, 0.2, 0.24], md: [-0.5, 0.2, 0.24] }));
  Object.keys(FU).forEach((k, j) => { const a = s - FU[k]; if (a < 0) return; const q = C.CAJ.FR[k], y = Math.max(0.018, 0.78 + 0.5 * a - 4.9 * a * a), w = Math.min(a, 0.46), sx = q.x < 0 ? -1 : 1; C.patata(CJ.x + q.x * 0.5 + sx * (0.24 + 0.05 * j) * w * 1.3, y, CJ.z + 0.2 + (0.3 + 0.12 * (j % 3)) * w, 1.571, j * 1.1 + w * 6, 0, 0.32); });
  const alto = [B[0] - 0.12, B[1] - 0.42, B[2] + 1.4]; camara(W, s < TV ? via(s, [[0, alto, [B[0] - 0.02, B[1] + 0.04, B[2]]], [TV, [alto[0] + 0.05, alto[1] + 0.05, alto[2] - 0.26], [B[0] - 0.01, B[1] + 0.06, B[2]], 'r']]) : via(s, [[TV, [0.12, 1.02, 4.9], [0.16, 1.16, 0]], [TC + 0.5, [0.12, 1.0, 4.7], [0.12, 1.0, 0.2], 'r'], [TS, [0.0, 1.12, 3.5], [-0.02, 0.44, 0.9]], [TS + 0.34, [-0.05, 1.3, 2.6], [-0.06, 0.38, 1.02]], [TH - 0.1, [-0.05, 1.26, 2.46], [-0.06, 0.38, 1.02], 'r'], [TH + 0.3, [0.02, 0.98, 3.9], [0.12, 1.1, 0]], [D, [0.04, 0.96, 3.7], [0.12, 1.1, 0], 'r']]), sacude(s, [[TS, 0.012]]));
};

// 5 · Se le caen todas: calva · el ladrón, esposado, le arranca la suya: TRY AGAIN. IN 37 MONTHS. · RIGGED · y la pantalla para captura (la tabla va en 2D): el reglamento enseña la letra pequeña, NO PURCHASE NECESSARY.
const E5 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, g = e.seg[0], m = g.marcas, D = e.fin - e.ini - 0.3, T1 = m[1] - 0.06, TR = g.ini + 0.08, CJ = { x: -0.2, z: 0.72 };
  if (s < T1) {
    const YA = { 3: 1, 22: 1, 11: 1, 27: 1, 6: 1 }, cu = (i) => (i === 14 ? 0.66 : 0.02 + 0.5 * Math.pow(((i * 7) % 30) / 30, 0.8)), b = s - TR, pu = tramo(s, TR, TR + 0.12), ow = b > 0 ? Math.exp(-b * 6) : 0, ce = suave(tramo(s, 0.62, TR - 0.02)); C.rueda({ foco: 1, lampara: 0, lamp: [0, 2.6, 1.7], luz: { hemi: 0.55, sol: 1.1 } }); X.sombra(1.8, 0, 0.6, 0.6);
    camara(W, via(s, [[0, [-0.16, 0.74, 2.6], [-0.17, 0.6, 0.72]], [0.62, [-0.16, 0.72, 2.4], [-0.17, 0.58, 0.72], 'r'], [TR - 0.02, [0.0, 0.54, 1.86], [0.0, 0.44, 0.8]], [T1, [0.0, 0.52, 1.72], [0.0, 0.43, 0.8], 'r']]), sacude(s, [[TR + 0.04, 0.012], [g.res[0].ini - 0.05, 0.02]]));
    C.caja(J(b > 0 && b < 0.2 ? J(SUSTO, { prieto: 1 }) : { abre: 1.15, ojoG: 1.12, pup: 0.75, cejaT: -0.7, cejaA: 0.8, bw: 0.06, bc: -0.02 }, CJ, { esc: 0.5, tieso: 0.3, peg: pu >= 1 || s < 0.42 ? 2 : 1, pegU: pu, pegT: s < 0.42 ? 'TRY AGAIN.' : 'TRY AGAIN.|IN 37 MONTHS.', irrit: 1, mx: b > -0.2 ? 0.6 : 0, my: s < 0.62 ? 0.6 : b > 0.2 ? -0.3 : 0.2, lado: -0.06 * ow, f: (i) => (YA[i] || s > cu(i) ? { no: 1 } : i === 14 && s > 0.45 ? { rz: 0.5 * Math.sin((s - 0.45) * 26) } : null), mi: [0.52, 0.2, 0.2], md: [-0.5, 0.2, 0.2] }));
    for (let i = 0; i < 30; i++) { if (YA[i]) continue; const a = s - cu(i); if (a < 0) continue; const q = C.CAJ.FR[i], sx = q.x < 0 ? -1 : 1, y = Math.max(0.018 + 0.012 * (i % 3), 0.8 + 0.9 * a - 4.9 * a * a), w = Math.min(a, 0.5); C.patata(CJ.x + q.x * 0.5 + sx * (0.3 + 0.5 * K.rd(i, 1)) * w, y, CJ.z + 0.1 + 0.3 * K.rd(i, 2) * w, 1.571, i + w * 7, 0, 0.32); } [[-0.48, 1.14], [0.34, 1.2], [0.28, 1.05], [-0.4, 1.34], [-0.62, 0.98]].forEach(([x, z], j) => C.patata(x, 0.018, z, 1.571, j * 1.1, 0, 0.32));
    C.sobre('b', { x: -0.03, y: 0.014, z: 1.3, rx: -1.571, rz: 0.06, esc: 0.8 });
    // sus manos, esposadas
    if (ce > 0.02) { const P = C.CAJ.punto('peg'), E = 0.6, q = b > 0 ? sale(tramo(b, 0, 0.16)) : 0, Hx = P[0] + 0.13 + 0.09 * q + 0.8 * (1 - ce), Hy = P[1] + 0.02 + 0.07 * q, Hz = P[2] + 0.06 + 0.08 * q; C.ladron({ x: Hx - 0.0 * E, y: Hy - 0.86 * E, z: Hz - 0.52 * E, esc: E, esposas: 1, abre: 0, cred: 0, t: s }); if (b > 0) F.chispas(s, TR + 0.03, [P[0], P[1], P[2] + 0.04], 0.14, 9); }
  } else {
    const a = s - T1, en = rebote(tramo(a, 0.04, 0.26)), ho = rebote(tramo(s, m[2] - 0.05, m[2] + 0.16)), sal = 0.03 * Math.abs(Math.sin(s * 8)); X.sombra(2.4, 0, 0.8, 0.2); C.tablon(); camara(W, [[0.03 * Math.sin(s * 0.9), 1.4, 3.8], [0, 1.24, 0]], sacude(a, [[0.05, 0.03]]));
    C.regla({ x: 0.34, y: -1.0 * (1 - en) + 0.3 * sal, z: 0.2, esc: 0.56, ry: -0.2, hoja: 0, feliz: 0, risa: 0.5, abre: 1, mx: -0.7, my: 0, cejaA: 0.8, bw: 0.13, bu: 0.004, bd: 0.02 + 0.05 * Math.abs(Math.sin(s * 14)), bc: 0.05, rubor: 1, lado: 0.03 * Math.sin(s * 5), mi: [0.66, 0.5, 0.2], di: [0.2, 1, 0], pi: [0, 0, 1], fi: 0.1 });
    // la caja, calva, con tres patatas repeinadas y una lupa
    const PE = { 13: [0.02, 0.9], 16: [0.05, 0.72], 19: [0.0, 0.62] }, Q = C.caja({ x: -0.4, y: -1.0 * (1 - en) + sal, z: 0.3, esc: 0.6, ry: 0.22, peg: 2, tirita: 1, irrit: 0.6, abre: 1.05 * F.parpadea(t, 0.3), mx: 0.6, my: 0.1, cejaA: 0.8, bw: 0.1, bc: 0.04, bu: 0.004, bd: 0.012 + 0.04 * Math.abs(Math.sin(s * 12)), lado: 0.03 * Math.sin(s * 6), f: (i) => (PE[i] ? { rz: PE[i][1], y: 0.02, x: -0.12 } : { no: 1 }), mi: mezcla([0.6, 0.1, 0.4], [0.78, 0.3, 0.62], ho), di: [-0.6, 0.8, 0], pi: [0, 0, 1], fi: 0.85, md: [-0.56, 0.34, 0.2] }), h = Q.punto('mi'); C.lupa({ x: h[0] - 0.26 * 0.86, y: h[1] + 0.37 * 0.86, z: h[2] + 0.03, esc: 0.86, texto: 1 });
  }
};

// 6 · Un padre en su sillón, brazos cruzados: treinta años esperando · la caja le cuelga la medalla: WAS RIGHT · él, por costumbre, le arranca la pegatina: TRY AGAIN. · y por la ranura de la puerta cae un sobre blanco… en la mesa del oso: el fotograma 0.
const E6 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, g = e.seg[0], m = g.marcas, D = e.fin - e.ini, TM = m[1] - 0.02, TR = TM + 1.08, TS = D - 1.3, TX = D - 0.84, q = s - D;
  if (s < TX) {
    const ran = rebote(tramo(s, TS, TS + 0.12)), dr = s > TS + 0.02; C.salon({ ranura: ran }); X.sombra(3.0, 0, 1, 0); const R = C.SAL.ranura;
    camara(W, via(s, [[0, [0.0, 1.3, 4.6], [0, 0.98, 0]], [TM, [0.0, 1.22, 3.5], [0, 0.96, 0], 'r'], [TM + 0.2, [0.0, 1.16, 3.0], [0, 0.94, 0.1], 'g'], [TR, [0.0, 1.12, 2.7], [0, 0.92, 0.1], 'r'], [TS - 0.06, [0.02, 1.12, 2.55], [0, 0.92, 0.1], 'r'], [TS + 0.16, [R[0] - 0.28, R[1] + 0.12, R[2] + 1.55], [R[0], R[1] - 0.04, R[2]], 'g'], [TX, [R[0] - 0.24, R[1] + 0.1, R[2] + 1.3], [R[0], R[1] - 0.12, R[2]], 'r']]), sacude(s, [[TM + 0.02, 0.02], [TR + 0.05, 0.015]]));
    // él
    const b = s - TR, no = s > TM + 0.36 && s < TM + 0.95 ? 0.1 * Math.abs(Math.sin((s - TM - 0.36) * 11)) : 0, al = suave(tramo(s, TR - 0.26, TR)) , qi = b > 0 ? sale(tramo(b, 0, 0.18)) : 0, MZ = [0, 0.86, 0.47], N = { y: -0.16, z: 0.05 }, A = [0.09, MZ[1] - N.y, MZ[2] - N.z + 0.07], B = [0.46, 1.42, 0.5]; C.padre(J(N, { ti: [0.16, 0.18, 0.62, 0], td: [-0.16, 0.18, 0.62, 0], cab: [0.1 * (s > TM ? 1 : 0) + 1.6 * no, 0, 0.02 * Math.sin(s * 2)], abre: b > 0.24 ? 0.75 : s < TM ? 0.72 * F.parpadea(t, 1.4) : 0.8, mx: 0, my: s > TM + 0.05 && s < TM + 0.36 ? -0.8 : s > TR - 0.3 && b < 0.5 ? -0.9 : 0, cejaA: b > 0.5 ? 1.1 : s > TM ? 0.6 : 0.1, cejaT: s < TM ? 0.5 : 0.1, bw: s > TM + 0.3 && b < 0 ? 0.24 : 0.17, bc: s < TM ? 0.005 : b < 0.24 ? 0.07 : -0.03, bu: 0, bd: 0, mi: al > 0 ? mezcla(mezcla([-0.13, 1.0, 0.36], A, al), B, qi) : [-0.13, 1.0, 0.36], di: al > 0.4 ? (b > 0 ? [0.3, 1, 0] : [-0.8, 0.3, 0.2]) : [-1, 0.1, 0.1], pi: al > 0.4 ? [0, 0.2, 1] : [0, 0, -1], fi: 0.6, ci: [0.6, -0.6, 0.4], md: [0.12, 0.93, 0.38], dd: [1, 0.1, 0.1], pd: [0, 0, -1], fd: 0.6, cd: [-0.6, -0.6, 0.4] }));
    const col = rebote(tramo(s, TM, TM + 0.16)); 
    // la caja, repeinada, con la medalla
    const PE = { 13: [0.02, 0.9], 16: [0.05, 0.72], 19: [0.0, 0.62] }, en = suave(tramo(s, 0.35, 1.1)), CX_ = lerp(-1.4, -0.52, en) + 0.08 * suave(tramo(s, TM - 0.3, TM)) - 0.06 * suave(tramo(s, TM + 0.1, TM + 0.4)), sal = s < 1.1 ? 0.05 * Math.abs(Math.sin(s * 13)) : s > TM - 0.24 && s < TM ? 0.36 * Math.sin(tramo(s, TM - 0.24, TM) * PI3) : 0, fa = b > 0.34, Q = C.caja({ x: CX_, y: sal, z: 0.72, esc: 0.5, ry: 0.4, peg: 2, tirita: 1, abre: fa ? 0.4 : 1.08, mx: fa ? 0.3 : 0.6, my: 0.5, cejaA: 0.7, cejaT: fa ? -0.3 : -0.1, bw: 0.11, bc: fa ? -0.03 : 0.05, bu: 0.004, bd: s > TM && !fa ? 0.06 : 0.008, lado: 0.03 * Math.sin(s * 5), f: (i) => (PE[i] ? { rz: PE[i][1], y: 0.02, x: -0.12 } : { no: 1 }), mi: fa ? [0.18, 0.66, 0.36] : s < TM ? [0.56, 0.7, 0.3] : [0.54, 0.86, 0.2], di: fa ? [-1, 0.2, 0] : [0.3, 1, 0], pi: fa ? [0, 0, -1] : [0, 0, 1], fi: fa ? 0.1 : s < TM ? 0.8 : 0, md: s > TM && !fa ? [-0.54, 0.86, 0.2] : [-0.56, 0.32, 0.2], dd: s > TM && !fa ? [0, 1, 0] : [0, -1, 0.2], pd: [0, 0, 1], fd: 0.1 });
    if (s < TM) { const h = Q.punto('mi'), z = tramo(s, TM - 0.22, TM), P = z > 0 ? vuelo([h[0], h[1] - 0.16, h[2] + 0.03], MZ, z, 0.12) : [h[0], h[1] - 0.16, h[2] + 0.03]; C.medalla({ x: P[0], y: P[1], z: P[2], rz: 0.12 * Math.sin(s * 7) * (1 - z), esc: 0.5 + 0.12 * z }); } else { C.medalla({ x: MZ[0], y: MZ[1] - 0.02 * (1 - col), z: MZ[2], rz: 0.24 * Math.exp(-(s - TM) * 4) * Math.sin((s - TM) * 15), esc: 0.62, u: tramo(b, 0, 0.3) }); if (s < TM + 0.7) F.chispas(s, TM, [MZ[0], MZ[1], MZ[2] + 0.06], 0.4, 14); }
    // el sobre, por la ranura
    if (dr) { const v = tramo(s, TS + 0.06, TS + 0.26), c = tramo(s, TS + 0.26, TX), y = R[1] - 1.0 * c * c; C.sobre('a', { x: R[0], y: y + 0.01, z: R[2] + lerp(-0.12, 0.16, v) + 0.12 * c, rx: lerp(-1.5, -1.25, v) + 1.3 * c, rz: 0.1 * Math.sin(s * 14) * v, esc: 0.6 }); }
  } else { X.sombra(1.8, 0, 0.4, 0.2); camara(W, mezcla2([[0.02, 0.9, 2.9], [0.02, 0.6, 0]], CAM0, suave(tramo(q, -0.8, -0.1))), sacude(q, [[-0.36, 0.02]])); correo0(C, K, q); }
};

// ——— efectos de sonido: los golpes, justo antes de la palabra o en los huecos; todos salen de las marcas (las mismas cuentas que en las escenas). En el bolsillo, solo papel ———
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, D: e.fin - e.ini - 0.3, F: e.fin - e.ini, M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res), ini: e.seg[0].ini, v: e.seg[0].ini + e.seg[0].dur })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { const { M: m } = a[0], TF = 1.16, TM = m[2] - 0.08; pon(0, 0.0, 'rig-abre', 0.1); pon(0, 0.25, 'rig-pin', 0.26); pon(0, 0.95, 'rig-hoja', 0.07); pon(0, TF - 0.01, 'rig-plas', 0.36); pon(0, TF + 0.6, 'rig-plic1', 0.07); pon(0, TF + 0.76, 'rig-plic2', 0.15); pon(0, TM - 0.01, 'rig-millon', 0.28); pon(0, 2.98, 'rig-hum', 0.06); }
  { const { M: m, D, ini } = a[1], TN = m[0] - 0.03, TW = m[1] - 0.06, TC = m[1] + 0.27, TR = 2.04, TG = m[2] + 0.02, TV = 3.44; pon(1, 0, 'whoosh', 0.13); pon(1, ini - 0.02, 'rig-recuadro', 0.14); pon(1, TN, 'rig-sacude', 0.24); pon(1, TW, 'whoosh', 0.12); pon(1, TC, 'rig-gentio', 0.1, TV); pon(1, TR - 0.02, 'rig-ras-ay', 0.18); pon(1, TG + 0.05, 'whoosh', 0.12); pon(1, 2.8, 'rig-cola', 0.17); pon(1, TV + 0.3, 'rig-gota', 0.07); }
  { const { M: m } = a[2], TB = 0.34, TH = m[0] - 0.08, TT = m[1] - 0.1, TM = TT + 0.42, T5 = m[2] - 0.1; pon(2, 0, 'whoosh', 0.12); pon(2, TB - 0.01, 'rig-tocho', 0.46); pon(2, TH, 'rig-hoja', 0.14); pon(2, TH + 0.42, 'rig-dedo', 0.16, TT); pon(2, TT + 0.12, 'rig-baja', 0.13); pon(2, TM, 'rig-magdalena', 0.23); pon(2, T5 - 0.02, 'rig-caja', 0.11); pon(2, T5 + 0.35, 'rig-anios', 0.1); }
  { const { M: m } = a[3], TR = 0.9, TS = 1.42, TB = 1.76, TM = TB + 0.12, TA = m[1] - 0.1, TI = m[3] - 0.12; pon(3, 0.1, 'rig-foco', 0.34); pon(3, TR - 0.02, 'rig-ras-ay2', 0.14); pon(3, m[0], 'rig-gafas', 0.1); pon(3, TS, 'rig-senala', 0.12); pon(3, TB - 0.05, 'whoosh', 0.17); pon(3, TM, 'rig-manos', 0.2); pon(3, TA, 'rig-chaqueta', 0.17); pon(3, TI - 0.24, 'whoosh', 0.12); pon(3, TI - 0.01, 'rig-cred', 0.3); }
  { const { M: m } = a[4], TS = 2.36, TH = m[0] - 0.06; [0.18, 0.5, 0.84].forEach((x, i) => pon(4, x, 'rig-tiron', 0.2 + 0.05 * i)); pon(4, 1.1, 'rig-vence', 0.18); pon(4, 1.4, 'rig-cae', 0.24); pon(4, TS - 0.01, 'rig-suelo', 0.42); [[TS + 0.3, 1], [TS + 0.66, 2], [TS + 1.0, 3], [TH + 0.24, 4], [TH + 0.44, 5]].forEach(([x, n]) => pon(4, x + 0.44, `rig-plic${n}`, [0, 0.07, 0.13, 0.15, 0.2, 0.22][n])); }
  { const { M: m, R, ini } = a[5], TR = ini + 0.08, T1 = m[1] - 0.06; pon(5, 0.36, 'rig-calva', 0.23, TR + 0.25); pon(5, 0.42, 'pop', 0.16); pon(5, 0.74, 'rig-esposas', 0.24); pon(5, TR - 0.02, 'rig-ras', 0.24); pon(5, R[0].ini - 0.08, 'rig-sello', 0.42); pon(5, T1 - 0.02, 'rig-tabla', 0.18); [0.1, 0.24, 0.38].forEach(x => pon(5, T1 + x, 'pop', 0.07)); pon(5, m[2] - 0.05, 'rig-lupa', 0.14); }
  { const { M: m, F } = a[6], TM = m[1] - 0.02, TR = TM + 1.08, TS = F - 1.3; pon(6, 0, 'whoosh', 0.10); pon(6, 0.05, 'rig-reloj', 0.12, TM - 0.1); pon(6, TM, 'rig-medalla', 0.17); pon(6, TM + 0.44, 'rig-mmhm', 0.4); pon(6, TR - 0.02, 'rig-ras', 0.34); pon(6, TR + 0.24, 'rig-guau', 0.26); pon(6, TS - 0.02, 'rig-ranura', 0.36); pon(6, F - 0.84, 'whoosh', 0.09); pon(6, F - 0.37, 'rig-suelo', 0.3); pon(6, F - 0.32, 'rig-rasga', 0.3); }
  return g;
};

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar(); W.F.empieza(); W.V.empieza(); W.G.empieza(); W.RIG.empieza(t); [E0, E1, E2, E3, E4, E5, E6][k](t, s, e, W, X, W.F, W.RIG, W.G, W.V); W.RIG.acaba(); W.G.acaba(); W.V.acaba(); W.F.acaba(); X.cierra();
};

const pildoras = { 'en-rigged-contest': pildora3d({ slug: 'en-rigged-contest', cuenta: 'en', voz: VOZ_ELEVEN,
  T: { en: { titulo: 'A million dollars in a plain white envelope', guion: GUION } },
  fijo: () => '<div class="hud i fmt">TRUE STORY</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
  cssExtra: CSS, scriptExtra: 'const SIN_TABLERO = 1, PI3 = Math.PI;\n' + PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + VIV.SCRIPT + '\n' + GEM.SCRIPT + '\n' + CAR.SCRIPT + '\n' + RIG.SCRIPT + '\n' + COMUN + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ["E5", E5], ["E6", E6]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
  escenas: ESCENAS, tres: TRES, golpes, cola: 2.2, corte2d: 'seco', sonidos: { escena: null }, pausas: { 4: { dur: 2.95 }, 5: { dur: 0.9 } }, texto: { en: TEXTO } }) };
module.exports = { pildoras, GUION, PALABRAS };
