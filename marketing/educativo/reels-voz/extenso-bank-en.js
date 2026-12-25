// Formato extenso (≈30 s) · @finanziapp (EE. UU.), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js + _vivos3d.js + _gemelos3d.js + _cara3d.js + _movil3d.js). Sale el martes 5-ene-2027, 11:00 de Nueva York.
// en-bank-error · «The bank puts a hundred twenty thousand dollars in your account. By mistake. Can you keep it?» HISTORIA REAL. Guion, fuentes, cuentas, portada y orden para grabar: guiones/2027-01-en-bank-error.md.
// Voz: VOZ_ELEVEN (Jon), sin tocar sus ajustes. Todos los golpes salen de las marcas § y de los tramos *resaltados*: al grabar la voz, las escenas se recolocan solas.
// El móvil con conciencia, el coche de carreras liante, el saco que se equivoca de puerta, la pareja (personajes inventados) y sus decorados: _movil3d.js.
//
// Fuentes (leídas el 25-dic-2026):
// - CBS News, 9-2019 (con la denuncia de la policía estatal): ingreso de más de $120,000 «the result of a […] bank teller's mistake»; «Before the funds had mistakenly been deposited, the couple had $1,121»; gastaron más de $100,000
//   (entrada de $15,000 para un todoterreno, dos quads por unos $10,000, caravana de $4,500, un coche de carreras, facturas y $15,000 a amigos) «Rather than checking with the bank»; el banco lo retiró en junio y la cuenta quedó en descubierto.
// - WTVR/CNN, 9-9-2019: «typed in the wrong account number during a bank transaction»; el banco intentó localizarlos y pactar un plan de pagos.
// - Condena, febrero de 2020, dos fuentes: PennLive (se declararon culpables de robo; siete años de «probation», devolver $107,416 y 100 horas de servicio comunitario) y Williamsport Sun-Gazette («sentenced to seven years probation»; 100 horas cada uno).
// - La ley: 18 Pa.C.S. § 3924, «Theft of property lost, mislaid, or delivered by mistake».
// - Sin nombres de personas ni del banco, tampoco en el texto. «Probation» es libertad vigilada: ni rejas ni celda.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), VIV = require('./_vivos3d'), GEM = require('./_gemelos3d'), CAR = require('./_cara3d'), MOV = require('./_movil3d');

// ——— cuentas ———
cuadra('saldo: 1,121 + 120,000 = 121,121', 1121 + 120000, 121121);
cuadra('saldo del jardín: −15,000 (entrada del todoterreno) y −4,500 (caravana)', [121121 - 15000, 121121 - 15000 - 4500].join(), '106121,101621');
cuadra('«eleven hundred bucks» son los $1,121, redondeados', Math.floor(1121 / 100) * 100, 1100);
cuadra('«a hundred seven thousand dollars» son los $107,416, redondeados', Math.floor(107416 / 1000), 107);
cuadra('martes 5/1/2027', new Date(Date.UTC(2027, 0, 5)).getUTCDay(), 2);


const TEXTO = `The bank puts $120,000 in your account by mistake. Can you keep it? 📱

True story. Pennsylvania, 2019. A couple had $1,121 in the bank. Then a teller typed the wrong account number, and about $120,000 meant for someone else landed in their account.

They didn't call the bank. They put $15,000 down on an SUV, bought a $4,500 camper, two four-wheelers and a race car, paid bills and gave $15,000 to friends. Over $100,000, gone.

Then the bank found the mistake and took the money back. Their account dropped to $107,416 below zero.

In 2020 they pleaded guilty to theft. Seven years' probation, 100 hours of community service each, and $107,416 to pay back.

Why is it theft? In Pennsylvania, if you know money reached you by mistake and you keep it instead of taking reasonable steps to give it back, that can be theft (18 Pa.C.S. § 3924). Laws vary by state, but "the bank messed up" doesn't make it yours.

If it happens to you:
1. Don't touch it. Not even "just a little."
2. Call the bank, using the number on your card.
3. Ask them to confirm the mistake and the reversal in writing.
4. Keep that amount in the account until it's fixed.

Who would've bought the race car? Send them this 👇
Be honest: what would you do in the first five minutes?

Educational only, not financial or legal advice.

Sources: CBS News and CNN/WTVR (Sept 2019); PennLive and Williamsport Sun-Gazette (Feb 2020); 18 Pa.C.S. § 3924. Checked Dec 25, 2026.

#truestory #bank #moneytips #didyouknow`;
cuadra('texto: ≤ 1.900 caracteres', [...TEXTO].length <= 1900, true);

const GUION = [
  [0, 'The bank puts §*{{$120,000|a hundred twenty thousand dollars}}* in your account. §*By mistake*. §Can you *keep it*?'],
  [1, 'A couple in Pennsylvania had §*{{$1,100|eleven hundred bucks}}*. §Then a teller typed the §*wrong account number*.'],
  [2, 'Did they *call the bank*? §*Nope*. §They bought an §*SUV*, §a *camper*… §and a *race car*.'],
  [3, 'They got §*{{7 years’|seven years’}} probation*. §And §*{{$107,000|a hundred seven thousand dollars}}* to *pay back*.'],
  [4, 'If it *happens to you*: §*don’t touch it*. §*Call the bank*.'],
  [5, 'Send this to whoever §*would’ve bought* the §*race car*.']
];
const VOZ = GUION.map(([, t]) => limpiar(t)), PALABRAS = VOZ.join(' ').split(/\s+/).filter(Boolean).length;
cuadra('voz: ≤ 460 caracteres en total', VOZ.reduce((a, t) => a + t.length, 0) <= 460, true);

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .rt { position: absolute; left: 50%; top: 1500px; padding: 11px 34px 16px; border-radius: 22px; background: rgba(9,14,27,.93); border: 4px solid #ffd23f; color: #fff; font-size: 70px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; box-shadow: 0 12px 44px rgba(0,0,0,.45); font-variant-numeric: tabular-nums; }
  .rt i { font-style: normal; color: #ffd23f; } .rt.rojo { border-color: #ff4a5c; } .rt.rojo i { color: #ff6a78; }
  .nota { position: absolute; left: 50%; white-space: nowrap; top: 1604px; font: 600 27px/1.34 ${MONO}; color: #e2e8f4; background: rgba(7,11,22,.88); border-radius: 10px; padding: 7px 14px; opacity: 0; }
  .boc { position: absolute; left: 50%; top: 500px; background: #fff; border: 9px solid #141b2c; border-radius: 46px; padding: 12px 42px 20px; color: #141b2c; font-size: 72px; line-height: 1.04; font-weight: 900; letter-spacing: -.025em; white-space: nowrap; text-align: center; opacity: 0; box-shadow: 0 10px 34px rgba(0,0,0,.35); --x: 50%; }
  .boc::after { content: ''; position: absolute; left: var(--x); bottom: -33px; width: 48px; height: 48px; background: #fff; border-right: 9px solid #141b2c; border-bottom: 9px solid #141b2c; transform: translateX(-50%) skewX(12deg) rotate(45deg); border-radius: 0 0 10px 0; }
  .boc.r { color: #c9101d; } .boc.v { color: #0f7f73; } .boc.n { background: #ff5a1f; color: #fff; } .boc.n::after { background: #ff5a1f; }
  .menos { position: absolute; background: #d0142a; color: #fff; border: 7px solid #fff; border-radius: 22px; padding: 4px 26px 10px; font-size: 74px; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; box-shadow: 0 10px 30px rgba(0,0,0,.4); font-variant-numeric: tabular-nums; }
  .sello { position: absolute; left: 50%; top: 1130px; color: #12a150; border: 14px solid #12a150; border-radius: 26px; background: rgba(255,255,255,.95); padding: 6px 44px 16px; font-size: 128px; font-weight: 900; letter-spacing: -.01em; white-space: nowrap; opacity: 0; box-shadow: 0 16px 50px rgba(0,0,0,.4); }
  .flash { position: absolute; inset: 0; background: radial-gradient(circle at 50% 56%, rgba(255,250,228,.98) 0%, rgba(255,214,120,.55) 34%, rgba(255,190,80,0) 74%); opacity: 0; mix-blend-mode: screen; }
  .sirena { position: absolute; inset: 0; opacity: 0; mix-blend-mode: screen; }
`;
const T5 = 'translateX(-50%)', caj = (cls, txt, st, dt) => `<div class="${cls}" data-t="${dt == null ? T5 : dt}"${st ? ` style="${st}"` : ''}>${txt}</div>`;
const ESCENAS = [
  // 0 · Gancho
  { html: () => caj('boc n', 'VROOM?', 'left:560px;top:500px;font-size:84px;--x:16%', '') + caj('boc v b1', 'YES!', 'left:90px;top:1030px;font-size:86px;--x:50%', '') + '<div class="flash"></div>',
    anim: function (s, e, el) { const m = e.seg[0].marcas, T1 = m[0] + 0.7, TV = lerp(T1, m[1], 0.45), TA = m[1] - 0.04; pop(el.querySelector('.n'), s, TV + 0.12, TA - 0.02, 4); pop(el.querySelector('.b1'), s, m[2] + 0.36, 99, -5); el.querySelector('.flash').style.opacity = 0.7 * imp(s, 0.34, 8); } },
  // 1 · La cuenta equivocada
  { html: () => caj('rt', 'IN THE BANK: <i>$1,121</i>', 'top:1530px') + caj('boc r', 'OOPS.', 'left:640px;top:900px;font-size:104px;--x:18%', '') + caj('boc b1', 'WRONG DOOR!', 'top:500px;font-size:84px'),
    anim: function (s, e, el) { const m = e.seg[0].marcas, T1 = m[1] - 0.08, T2 = m[2] + 0.36; ver(el.querySelector('.rt'), s, m[0] - 0.04, T1 - 0.04); pop(el.querySelector('.r'), s, m[2] + 0.04, T2, 5); pop(el.querySelector('.b1'), s, T2 + 0.16, 99, -2); } },
  // 2 · Nope
  { html: () => caj('menos b1', '−$15,000 DOWN', 'left:60px;top:930px;font-size:62px', '') + caj('menos b2', '−$4,500', 'left:660px;top:930px;font-size:62px', '') + caj('nota', '+ $15,000 to friends, two four-wheelers, bills…', 'top:486px'),
    anim: function (s, e, el) { const m = e.seg[0].marcas; pop(el.querySelector('.b1'), s, m[2] + 0.12, m[4] - 0.02, -5); pop(el.querySelector('.b2'), s, m[3] + 0.16, m[4] + 0.2, 5); ver(el.querySelector('.nota'), s, m[2] + 0.1); } },
  // 3 · La cuenta
  { html: () => '<div class="sirena"></div>' + caj('nota', '+ 100 hours of community service', 'top:1560px;font-size:32px') + caj('rt rojo r2', 'TO PAY BACK: <i>$107,416</i>', 'top:1512px;font-size:66px'),
    anim: function (s, e, el) { const m = e.seg[0].marcas, T1 = 0.95, T2 = m[0] - 0.1, T3 = m[1] - 0.06, sr = el.querySelector('.sirena'), q = s > T1 + 0.75 && s < T2 ? 0.5 : 0, a = Math.floor((s - T1) * 6) % 2; sr.style.opacity = q; sr.style.background = a ? 'radial-gradient(90% 60% at 0% 40%, rgba(255,30,50,.9), rgba(255,30,50,0))' : 'radial-gradient(90% 60% at 100% 40%, rgba(40,90,255,.95), rgba(40,90,255,0))'; ver(el.querySelector('.nota'), s, m[0] + 0.7, T3 - 0.02);
      const r = el.querySelector('.r2'), n = Math.max(0, Math.floor((s - m[2] - 0.5) / 0.42) + 1); ver(r, s, m[2] - 0.04); const tx = 'TO PAY BACK: <i>$' + (107416 - n).toLocaleString('en-US') + '</i>'; if (r.innerHTML !== tx) r.innerHTML = tx; } },
  // 4 · Bien hecho
  { html: () => caj('rt', 'DON’T <i>TOUCH IT</i>', 'top:1512px') + caj('rt r2', '<i>CALL</i> THE BANK', 'top:1512px') + caj('nota', 'Get it in writing. Laws vary by state.', 'top:1618px'),
    anim: function (s, e, el) { const m = e.seg[0].marcas; ver(el.querySelector('.rt'), s, m[0] - 0.02, m[1] - 0.06); ver(el.querySelector('.r2'), s, m[1] - 0.02); ver(el.querySelector('.nota'), s, m[1] + 0.05); } },
  // 5 · Envío
  { html: () => caj('sello', 'RETURNED', '') + caj('nota n1', 'Get it in writing. Laws vary by state.', 'top:1618px') + caj('boc n', 'VROOM?', 'left:590px;top:520px;font-size:84px;--x:16%', '') + caj('rt', 'WE ALL <i>KNOW ONE</i>', 'top:1512px'),
    anim: function (s, e, el) { const g = e.seg[0], m = g.marcas, T1 = m[0] - 0.08, v = g.ini + g.dur, q = el.querySelector('.sello'); pop(q, s, 0.12, T1, -8); ver(el.querySelector('.n1'), s, -1, T1); pop(el.querySelector('.n'), s, m[1] - 0.1, v + 0.2, 4); ver(el.querySelector('.rt'), s, m[0] + 0.1, v + 0.1); } }
];

// ——— piezas comunes de las escenas (página): el fotograma 0 (y el último), la cama, las vueltas ———
const COMUN = `
const J = (...a) => Object.assign({}, ...a), ond = (s, f, a) => a * Math.sin(s * f), PULG = [0, 1, 1, 1];
const lim2 = (v, a, b) => Math.max(a, Math.min(b, v)), vuelo = (A, C, u, h) => [A[0] + (C[0] - A[0]) * u, A[1] + (C[1] - A[1]) * u + 4 * h * u * (1 - u), A[2] + (C[2] - A[2]) * u], mezcla2 = (P, Q, u) => P.map((v, i) => mezcla(v, Q[i], u));
// bocadillos y etiquetas que saltan (capa 2D): de a a b segundos
function pop(el, s, a, b, rz) { if (s < a || s > b) { el.style.opacity = 0; return; } const u = rebote(tramo(s, a, a + 0.16)), f = 1 - tramo(s, b - 0.07, b); el.style.opacity = Math.min(1, tramo(s, a, a + 0.04)) * f; el.style.transform = (el.dataset.t || '') + ' rotate(' + (rz || 0) + 'deg) scale(' + (0.55 + 0.45 * u).toFixed(3) + ')'; }
// el móvil duerme en la mesilla: s = 0 es el fotograma 0; con s < 0 sirve para el cierre
const MESI = { mesilla: 0.5, mz: 1.5 }, CAM0 = [[0, 1.27, 4.16], [0, 1.235, 1.5]];
function sueno(s, ext) { const r = Math.sin(s * 3.1 + 0.6); return J({ x: 0, y: 0.54, z: 1.55, gorro: 1, abre: 0.3, my: -0.5, mx: 0.15, cejaA: -0.3, bw: 0.028, bu: 0.012, bd: 0.014, bc: 0, brillo: 0.8, aplasta: 1 + 0.014 * r, lado: 0.05 + 0.012 * r, arco: 0.1 + 0.03 * r, rubor: 0.5, mi: [0.4, 0.16, 0.24], md: [-0.4, 0.16, 0.24] }, ext); }
// burbuja de sueño que sale de la boca
function burbuja(W, X, TEL, k) { if (k < 0.02) return; const b = W.BUR || (W.BUR = (() => { const g = X.grupo(), m = new X.T.Mesh(new X.T.SphereGeometry(1, 30, 22), X.pulido(0xbfe6ff, { roughness: 0.05, envMapIntensity: 1.6, transparent: true, opacity: 0.42, emissive: 0x6ab8ff, emissiveIntensity: 0.25 })); g.add(m); return g; })()), p = TEL.punto([0.05, 0.6, 0.075]); X.pon(b, { x: p[0] + 0.075 * k, y: p[1] - 0.05 * k, z: p[2] + 0.1 * k, esc: 0.115 * k }); }
const CAMA = { ella: { x: -0.46, z: -0.66, y: -0.02, ti: [0.1, 0.62, 0.5, 0], td: [-0.1, 0.62, 0.5, 0], mi: [0.2, 0.84, 0.36], md: [-0.3, 0.84, 0.36], di: [-0.5, -0.2, 0.6], dd: [0.5, -0.2, 0.6] }, el: { x: 0.46, z: -0.66, y: -0.1, ti: [0.1, 0.7, 0.5, 0], td: [-0.1, 0.7, 0.5, 0], mi: [0.3, 0.92, 0.36], md: [-0.2, 0.92, 0.36], di: [-0.5, -0.2, 0.6], dd: [0.5, -0.2, 0.6] } };
`;

// 0 · Gancho: 0,00 el móvil duerme con su gorro y su burbuja, $1,121 · 0,34 ¡DING!: el saldo rueda como una tragaperras hasta $121,121, se le salen los ojos y salta +$120,000 ·
// la pareja, boquiabierta en la cama; la persiana sube de golpe y al otro lado están los faros del coche: VROOM? · «By mistake»: el móvil saca su aviso, CALL THE BANK · «Can you keep it?»: un dedazo lo borra.
const E0 = function (t, s, e, W, X, F, M, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, TB = 0.34, T1 = m[0] + 0.7, TV = lerp(T1, m[1], 0.45), TA = m[1] - 0.04, TS = m[2] + 0.12, GE = M.GE;
  if (s < T1) {
    X.sombra(2.6, 0, 1, 1); const b = s - TB, on = b > 0, br = 0.05 * tramo(s, 0.06, TB) * Math.sin(s * 190); M.alcoba(J(MESI, { oro: on ? Math.min(1, b * 9) : 0 })); M.persiana(1);
    camara(W, via(s, [[0, CAM0[0], CAM0[1]], [TB, [0, 1.27, 4.02], [0, 1.235, 1.5], 'r'], [TB + 0.13, [0.04, 1.5, 4.75], [0.0, 1.42, 1.5], 'g'], [T1, [-0.12, 1.44, 4.5], [0, 1.4, 1.5], 'r']]), sacude(s, [[TB, 0.045], [TB + 0.1, 0.03]]));
    const u = tramo(s, TB, TB + 1.0), sa = on ? rebote(tramo(b, 0.02, 0.2)) : 0, bo = imp(s, TB, 5) * Math.sin(b * 30), TE = M.movil(!on ? sueno(s, { arco: 0.1 + br, brillo: 0.8 + 0.2 * tramo(s, 0.1, TB) }) : { x: 0, y: 0.54 + 0.2 * Math.max(0, Math.sin(tramo(b, 0, 0.32) * PI)), z: 1.55, gorro: 0, oro: Math.min(1, b * 9), sale: 0.62 * sa + 0.05 * Math.sin(b * 22) * Math.exp(-b * 2), ojoG: 1.2, pup: 0.42, abre: 1.3, cejaA: 1.4, bw: 0.14, bu: 0.05, bd: 0.13 + 0.03 * Math.sin(s * 24), bl: 0.4, bt: 0.12, aplasta: 1 + 0.12 * bo, arco: 0.1 * bo + 0.05 * Math.sin(b * 9), sal: ['$1,121', '$121,121', u], mi: [0.62, 1.02 + 0.05 * Math.sin(s * 26), 0.2], md: [-0.62, 1.02 + 0.05 * Math.cos(s * 26), 0.2], ci: [1, 0, 0], cd: [-1, 0, 0], di: [0.3, 1, 0], dd: [-0.3, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 });
    if (!on) burbuja(W, X, TE, 0.72 + 0.28 * Math.sin(s * 3.1 + 0.6) + 0.5 * tramo(s, 0.18, TB)); else {
      // el gorro sale volando con la DING
      const q = Math.min(1, b / 0.9); if (q < 1) { const sp = TE.punto('saldo'), k = Math.exp(-b * 1.2); X.halo({ x: sp[0], y: sp[1], z: sp[2] + 0.1, esc: 1.3, op: 0.5 * k, color: 0xffd25a }); }
      const i1 = Math.floor((s - TB) * 58); for (let i = 0; i <= i1; i++) { const a = b - i / 58; if (a > 1.0) continue; const r = (k) => 2 * K.rd(i, k) - 1, sg = i % 2 ? 1 : -1; X.moneda(sg * (0.22 + (0.2 + 0.9 * K.rd(i, 4)) * a), 0.9 + (1.5 + 0.9 * K.rd(i, 2)) * a - 2.8 * a * a, 1.7 + (0.25 + 0.3 * r(3)) * a, a * 10 + i, i * 1.7, a * 7 * r(6), 0.26 * (0.8 + 0.4 * K.rd(i, 9)) * Math.min(1, a * 9)); } F.chispas(s, TB, [0, 1.3, 1.9], 0.6, 24);
      const sp = TE.punto('saldo'); X.cifra('ciento', '+$120,000', { px: 540, py: 575, d: 1.9, alto: 178 * (1 + 0.14 * Math.sin(tramo(s, TB + 0.08, TB + 0.32) * PI)), max: 960, rx: -0.14, ry: 0.05 * Math.sin(s * 6), desde: [sp[0], sp[1], sp[2] + 0.05, 0.01], u: sale(tramo(s, TB + 0.02, TB + 0.16)) }); }
  } else {
    const a = s - T1, c = s >= TA; X.sombra(3.2, 0, 1, -0.2); const pv = tramo(s, TV, TV + 0.07); M.alcoba({ oro: 1 }); M.persiana(1 - pv);
    if (!c) camara(W, via(s, [[T1, [0.06, 1.5, 3.95], [0, 1.56, 0]], [TV - 0.02, [0, 1.52, 3.65], [0, 1.58, 0], 'r'], [TV + 0.16, [0.02, 1.62, 3.5], [0, 1.72, -0.2], 'g'], [TA, [0.0, 1.64, 3.25], [0, 1.73, -0.2], 'r']]), sacude(s, [[TV + 0.05, 0.025]])); else camara(W, via(s, [[TA, [0, 1.42, 3.0], [0, 1.4, 0.1]], [D, [-0.04, 1.4, 2.75], [0, 1.38, 0.1], 'r']]), sacude(s, [[TA + 0.05, 0.02], [TS + 0.06, 0.025]]));
    // el coche, al otro lado de la ventana
    const vr = tramo(s, TV + 0.1, TV + 0.2); M.bolido({ x: 0, y: 1.3 + 0.02 * Math.sin(s * 60) * vr, z: -2.5, esc: 0.86, luces: pv * (0.7 + 0.3 * Math.sin(s * 60)), cejaA2: [0.25, 0.4 + 1.2 * rebote(tramo(s, TV + 0.2, TV + 0.36))], mx: 0.1, bd: 0.09, guina: s > TV + 0.62 && s < TV + 0.84 ? 1 : 0 }, t);
    const si = c ? tramo(s, TS + 0.12, TS + 0.24) : 0, no = si * Math.sin((s - TS) * 24), mira = c ? 0 : tramo(a, 0.42, 0.56), cu = (o, k, i) => { const p = J(o, si > 0.5 ? GE.picara : c ? GE.mira : GE.pasmo, { mx: si > 0.5 ? 0 : -k * 0.75 * (1 - mira), my: si > 0.5 ? 0 : -0.55 * (1 - mira), cab: [si > 0.5 ? 0.09 * no : 0.14 * (1 - mira), -k * 0.28 * (1 - mira) * (1 - si), 0.02 * Math.sin(s * 5 + i)], y: o.y + 0.03 * Math.abs(Math.sin(tramo(a, 0, 0.24) * PI)) }); return p; };
    M.gente('ella', cu(CAMA.ella, -1, 0)); M.gente('el', cu(CAMA.el, 1, 1));
    // el móvil: enseña el saldo, y luego su aviso
    const av = rebote(tramo(s, TA + 0.02, TA + 0.16)), sw = tramo(s, TS, TS + 0.17), de = c && s > TS + 0.08, TE = M.movil(J({ x: 0, y: 0.76 + 0.02 * Math.abs(Math.sin(s * 12)) * (c ? 0 : 1), z: 0.36, esc: 0.6, oro: c ? 1 - 0.75 * tramo(s, TA, TA + 0.2) : 1, sal: ['$1,121', '$121,121', 1], ojoG: 1.2, pup: 0.5, abre: 1.25, cejaA: 1.1, cejaT: -0.6, bw: 0.1, bu: 0.02, bd: 0.07, bc: -0.04, sale: c ? 0 : 0.28 * Math.exp(-a * 1.6), mx: c ? 0 : 0.5 * Math.sin(a * 7), my: 0.4, lado: de ? 0.1 * Math.sin((s - TS) * 26) : 0.03 * Math.sin(s * 9), arco: de ? 0.35 * Math.sin((s - TS) * 26) : 0.06 * Math.sin(s * 9) }, c ? { mi: [0.5, 1.46, 0.12], md: [-0.5, 1.46, 0.12], ci: [1, -0.2, 0], cd: [-1, -0.2, 0], di: [-0.5, 1, 0], dd: [0.5, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.6, fd: 0.6 } : { mi: [0.55, 0.62, 0.3], md: [-0.55, 0.62, 0.3], di: [0.5, 0.9, 0.2], dd: [-0.5, 0.9, 0.2], pi: [0, 0.3, 1], pd: [0, 0.3, 1], fi: 0, fd: 0 }));
    if (c && sw < 1) { M.aviso(0, { x: -1.5 * sw * sw, y: 1.72 + 0.1 * sw, z: 0.5, rz: 0.03 * Math.sin(s * 11) + 0.5 * sw, ry: -0.5 * sw, esc: 0.98 * Math.max(0.03, av) }); F.chispas(s, TA + 0.04, [0, 1.75, 0.6], 0.6, 12); }
    if (c && s > TS - 0.22 && s < TS + 0.19) { const en = suave(tramo(s, TS - 0.2, TS)), fu = tramo(s, TS, TS + 0.2), x = lerp(lerp(1.3, 0.42, en), -1.5, suave(fu)); M.mano('el', { k: 0.42, S: [Math.max(x + 1.0, 1.5), 1.3, 1.05], H: [x + 0.3, 1.66, 0.78], dedos: [-1, 0.12, -0.15], palma: [0, -0.2, -1] }); }
  }
};

// 1 · El cuartito de la cuenta 4477, con su montoncito: $1,121 · la cajera teclea 4-4-7… y se le va el dedo: 4477 en vez de 4471 · la puerta revienta y entra el saco de $120,000: WRONG DOOR!
const E1 = function (t, s, e, W, X, F, M, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, T1 = m[1] - 0.08, T2 = m[2] + 0.36, GE = M.GE; X.sombra(3.2, 0, 1, 0);
  if (s < T1) {
    const g = s - m[0], h = Math.max(0, Math.sin(tramo(g, 0, 0.3) * PI)); camara(W, via(s, [[0, [0.3, 1.42, 4.5], [0, 1.1, 0]], [T1, [-0.14, 1.28, 3.75], [0, 0.98, 0], 'r']])); M.cuenta({ abre: 0 }); M.monton(0, 0.66 + 0.12 * h, 0.2, 14, 0.55, h); if (g > 0) F.chispas(s, m[0], [0, 0.95, 0.4], 0.45, 14);
    const cont = (o, k) => J(GE.medio, o, { mx: -k * 0.5, my: -0.45, cab: [0.12, -k * 0.24, 0.03 * Math.sin(s * 3 + k)], abre: F.parpadea(t, k * 0.4), bw: g > 0 ? 0.32 : 0.24, bc: 0.17, risa: g > 0 ? 0.8 : 0, y: 0.02 * Math.abs(Math.sin(s * 4 + k)) }); M.gente('ella', cont({ x: -0.66, z: -0.15, mi: [0.16, 0.86, 0.34], md: [-0.16, 0.86, 0.34], di: [-0.7, 0.3, 0.3], dd: [0.7, 0.3, 0.3], fi: 0.3, fd: 0.3 }, -1)); M.gente('el', cont({ x: 0.68, z: -0.15, mi: [0.36, 0.62, 0.16], md: [-0.32, 0.72, 0.42], di: [0, -1, 0.2], dd: [-0.8, 0.2, 0.5], pd: [0, 1, 0], fd: 0 }, 1));
    // el móvil, orgulloso, le quita el polvo al montoncito
    const f = Math.sin(s * 15) * (g > 0 ? 0 : 1); M.movil({ x: 0.0, y: 0, z: 0.82, esc: 0.5, alto: 0.26, piernas: 1, feliz: g > 0.05 ? 1 : 0, mx: 0.2, my: 0.7, bw: 0.1, bc: 0.06, cejaA: 0.5, lado: 0.05 * Math.sin(s * 5), arco: 0.12 * Math.sin(s * 5), aplasta: 1 + 0.05 * h, mi: g > 0 ? [0.6, 1.2, 0.1] : [0.42 + 0.1 * f, 1.3, -0.1], md: g > 0 ? [-0.6, 1.2, 0.1] : [-0.5, 0.5, 0.25], ci: [1, 0, 0], cd: [-1, 0, 0], di: [0.2, 1, 0], dd: g > 0 ? [-0.2, 1, 0] : [0, -1, 0.3], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 });
  } else if (s < T2) {
    // las teclas: 4, 4, 7 y, cuando tocaba el 1, otra vez el 7
    const a = s - T1, TW = m[2] - 0.02, pa = (TW - T1 - 0.12) / 3.35, TK = [T1 + 0.1, T1 + 0.1 + pa, T1 + 0.1 + 2 * pa, TW], TE = ['4', '4', '7', '7'], n = TK.filter(x => s >= x).length, mal = s >= TW, i = Math.max(0, n - 1), hun = n ? Math.exp(-(s - TK[i]) * (i === 3 ? 2.5 : 9)) : 0; X.luz({ hemi: 0.8, sol: 1.35, solC: 0xfff2dc, contra: 0.6, fondo: mal ? 0xb51226 : 0x17a398, suelo: mal ? 0xb51226 : 0x17a398 });
    camara(W, via(s, [[T1, [-0.1, 4.1, 3.9], [-0.18, 0.1, 0.05]], [TW, [-0.24, 3.85, 3.5], [-0.34, 0.12, -0.1], 'r'], [TW + 0.12, [-0.36, 3.6, 2.85], [-0.42, 0.2, -0.36], 'g'], [T2, [-0.36, 3.5, 2.75], [-0.42, 0.2, -0.38], 'r']]), sacude(s, [[TW, 0.07]])); const Q = M.teclado({ txt: '4477'.slice(0, n), mal, pulsa: n ? TE[i] : null, hun });
    // el dedo va de tecla en tecla; al final duda entre el 1 y el 7
    const P = (x) => Q.tecla(x), sig = n < 4 ? TE[n] : '7', de = n ? TE[i] : '5', u = n < 4 ? suave(tramo(s, (n ? TK[i] : T1 - 0.1) + 0.05, TK[n] - 0.03)) : 1, A = P(de), C = P(sig); let h = mezcla(A, C, u); if (n === 3) { const du = P('1'), w = Math.sin(u * PI); h = mezcla(h, du, 0.75 * w); } const al = 0.34 * Math.sin(u * PI) * (n < 4 ? 1 : 0) + 0.04 * (1 - hun); M.mano('cajera', { k: 0.72, S: [h[0] + 1.35, h[1] + 1.0, h[2] + 2.3], H: [h[0] + 0.2, h[1] + 0.4 + al, h[2] + 0.42], dedos: [-0.32, -0.62, -0.66], palma: [0, -1, 0.4] });
  } else {
    const a = s - T2, ap = tramo(a, 0, 0.07), en = suave(tramo(a, 0.03, 0.17)), pof = rebote(tramo(a, 0.15, 0.36)), te = Math.exp(-Math.max(0, a - 0.17) * 6) * Math.sin(a * 44); camara(W, via(a, [[0, [0, 1.36, 4.5], [0, 1.12, 0]], [0.14, [0, 1.32, 4.1], [0, 1.08, 0], 'r'], [0.24, [0, 1.4, 4.9], [0, 1.14, 0], 'g'], [D - T2, [0.1, 1.32, 4.45], [0, 1.1, 0], 'r']]), sacude(a, [[0.05, 0.04], [0.18, 0.08]])); M.cuenta({ abre: Math.min(1.05, ap), taburete: false });
    const ap_ = 0.4 * pof; M.gente('ella', J(GE.pasmo, { x: -0.58 - ap_, z: 0.15, lado: 0.26 * pof, ry: 0.35, mx: 0.8, my: 0.2, md: [-0.35, 1.5, 0.2], mi: [0.35, 1.05, 0.3], dd: [-0.2, 1, 0], di: [0.3, 1, 0.2], fi: 0, fd: 0, pi: [1, 0, 0.3], aplasta: 1 + 0.05 * te })); M.gente('el', J(GE.pasmo, { x: 0.6 + ap_, z: 0.15, lado: -0.26 * pof, ry: -0.35, mx: -0.8, my: 0.1, mi: [0.35, 1.6, 0.2], md: [-0.35, 1.15, 0.3], di: [0.2, 1, 0], dd: [-0.3, 1, 0.2], fi: 0, fd: 0, pd: [-1, 0, 0.3], aplasta: 1 + 0.05 * te }));
    M.saco({ x: 0, y: 0.0 + 0.1 * Math.sin(en * PI), z: lerp(-2.2, -0.12, en), esc: 1.02 + 0.16 * pof, ancho: lerp(0.62, 1, pof), aplasta: 1 + 0.1 * te + 0.12 * (1 - pof), papel: 1, mi: [0.62, 0.62, 0.62], ci: [1, -0.6, 0], di: [0, 1, 0.1], pi: [0, 0, 1], md: [-0.7, 0.95 + 0.06 * Math.sin(s * 14), 0.36], cd: [-1, -0.4, 0], dd: [-0.2, 1, 0], pd: [0, 0, 1], fd: 0, mx: 0.3, my: -0.2, cejaA: 0.8, bw: 0.12, bu: 0.01, bd: 0.07, bc: 0.06, bt: 0.4, ti: [0.24, 0.06 * Math.max(0, Math.sin(a * 30)) * (1 - en), 0.05, 0] });
    M.movil({ x: -0.5, y: 0, z: 1.0, esc: 0.42, alto: 0.24, piernas: 1, abre: 1.3, ojoG: 1.2, pup: 0.4, cejaA: 1.3, cejaT: -0.5, bw: 0.12, bu: 0.04, bd: 0.12, sale: 0.35 * pof, sal: ['$1,121', '$121,121', tramo(a, 0.16, 0.5)], oro: pof, aplasta: 1 + 0.18 * te, arco: 0.25 * Math.sin(s * 20), mi: [0.6, 1.0, 0.1], md: [-0.6, 1.0, 0.1], di: [0.4, 1, 0], dd: [-0.4, 1, 0], fi: 0, fd: 0, pi: [0, 0, 1], pd: [0, 0, 1] });
    F.humo(a, 0.05, [-0.5, 0.2, -0.9], 0.6, 8); F.humo(a, 0.05, [0.5, 0.2, -0.9], 0.6, 8); for (let i = 0; i < 26; i++) { const q = a - 0.16 - 0.006 * i; if (q < 0 || q > 0.9) continue; const r = (k) => 2 * K.rd(i, k) - 1; X.moneda(0.9 * r(1) * q * 1.6, 1.7 + (1.6 + K.rd(i, 2)) * q - 3.4 * q * q, 0.3 + 0.8 * K.rd(i, 3) * q, q * 9 + i, i, q * 7, 0.34); }
  }
};

// 2 · «Did they call the bank?»: el móvil, con ojitos y cartel; el dedo se acerca al botón verde… «Nope.»: se lleva el cartel de un manotazo y el móvil gira como una peonza ·
// en el jardín caen del cielo el todoterreno (−$15,000), la caravana (−$4,500) y el coche de carreras, que entra derrapando.
const E2 = function (t, s, e, W, X, F, M, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, TN = m[0] - 0.05, T1 = m[1] - 0.06, GE = M.GE;
  if (s < T1) {
    X.sombra(2.6, 0, 0.8, 0.4); const no = s >= TN, b = s - TN; M.cuenta({ abre: 0.0, taburete: false }); M.saco({ x: 0.02, z: -0.75, esc: 1.0, papel: 0, mx: 0.2 * Math.sin(s * 3), my: -0.3, bw: 0.1, bc: 0.05, cejaA: 0.4 });
    camara(W, via(s, [[0, [0.14, 1.04, 4.05], [0.02, 0.9, 0.5]], [TN, [0.02, 0.98, 3.6], [0.02, 0.85, 0.5], 'r'], [TN + 0.16, [0, 1.02, 3.8], [0, 0.86, 0.5], 'g'], [T1, [-0.06, 1.0, 3.6], [0, 0.84, 0.5], 'r']]), sacude(s, [[TN + 0.04, 0.045]]));
    const gi = no ? 4 * PI * sale(tramo(b, 0.03, 0.55)) : 0, du = Math.sin(tramo(s, 0.35, TN) * PI * 3), TE = M.movil(J({ x: 0, y: 0, z: 0.55, esc: 0.78, alto: 0.24, piernas: 1, boton: 1, pulsa: 0.5 + 0.5 * Math.sin(s * 9), sal: ['$121,121', '$121,121', 1], giro: gi, ry: gi, oro: 0.12 }, no ? { giro: 0, abre: 1.3, ojoG: 1.2, pup: 0.4, biz: 0.9, cejaA: 1.2, bw: 0.1, bu: 0.04, bd: 0.08, bo: 0.01, arco: 0.35 * Math.sin(b * 22) * Math.exp(-b * 3), mi: [0.72, 0.8, 0.0], md: [-0.72, 0.8, 0.0], ci: [0, 0, -1], cd: [0, 0, -1], di: [1, 0.2, 0], dd: [-1, 0.2, 0], fi: 0, fd: 0 } : { ry: 0, abre: 1.05, ojoG: 1.18, pup: 1.35, cejaA: 0.9, cejaT: -0.95, bw: 0.06, bc: 0.035, my: 0.5, mx: 0.25 * du, arco: 0.09 * Math.sin(s * 4), md: [-0.5, 1.28, 0.08], cd: [-1, -0.2, 0], dd: [0.4, 1, 0], pd: [0, 0, 1], fd: 0.6, mi: [0.5, 1.28, 0.08], ci: [1, -0.2, 0], di: [-0.4, 1, 0], pi: [0, 0, 1], fi: 0.6 }));
    // el cartel en su mano izquierda; el dedo duda sobre el botón y lo barre
    const sw = tramo(b, 0.0, 0.2); if (sw < 1) { const h = no ? [0, 1.3, 0.66] : [0.02, 1.3 + 0.02 * Math.sin(s * 8), 0.66]; M.aviso(0, { x: h[0] - (no ? 1.9 * sw * sw : 0), y: h[1] + 0.12 + (no ? 0.4 * sw : 0), z: h[2], rz: (no ? 1.4 * sw : 0.05 * Math.sin(s * 8)), esc: 1.14 }); }
    const en = suave(tramo(s, 0.3, 0.85)), bo = [0.02, 0.36, 0.72], hx = lerp(1.35, 0.3, en) + 0.05 * du, hy = lerp(0.5, bo[1] + 0.03, en) + 0.05 * Math.abs(du), H = no ? mezcla([hx, hy, 0.95], [-1.2, 1.42, 0.95], suave(tramo(b, -0.02, 0.18))) : [hx, hy, 0.95]; if (b < 0.19) M.mano('el', { k: 0.4, S: [Math.max(1.5, H[0] + 1.0), H[1] - 0.55, 1.5], H: [H[0] + 0.12, H[1], H[2]], dedos: [-1, no ? 0.3 : -0.12, -0.3], palma: [0, -0.3, -1] }); if (no) { F.chispas(s, TN + 0.05, [0, 1.1, 0.9], 0.6, 14); }
  } else {
    const T2 = m[2] - 0.13, T3 = m[3] - 0.1, T4 = m[4] + 0.02, a = s - T1; X.sombra(5, 0, 1, -0.6); M.jardin({}); camara(W, via(s, [[T1, [0.2, 1.75, 6.5], [0.05, 1.4, -0.6]], [T3, [0.08, 1.7, 6.1], [0.05, 1.38, -0.6], 'r'], [T4, [0, 1.62, 5.8], [0.05, 1.32, -0.4], 'r'], [T4 + 0.3, [-0.1, 1.5, 5.6], [0.05, 1.2, 0], 'g'], [D, [-0.12, 1.45, 5.35], [0.05, 1.17, 0], 'r']]), sacude(s, [[T2 + 0.13, 0.08], [T3 + 0.13, 0.08], [T4 + 0.24, 0.05]]));
    const cae = (T) => { const u = tramo(s, T, T + 0.13), b = s - T - 0.13; return { y: 5.2 * (1 - u * u) + (b > 0 ? 0.2 * Math.abs(Math.sin(b * 11)) * Math.exp(-b * 6) : 0), ap: b > 0 ? 1 - 0.24 * Math.exp(-b * 9) * Math.cos(b * 26) : 1.12, b }; };
    const A = cae(T2), C = cae(T3); if (s > T2) { M.suv({ x: -0.98, y: A.y, z: -1.5, ry: 0.36, aplasta: A.ap }); M.gente('ella', J(GE.risa, GE.arriba(s * 12), { x: -1.12, y: A.y + 0.72 * A.ap + 0.1 * Math.abs(Math.sin(s * 9)), z: -1.86, ry: 0.15, esc: 0.88, sol: true, ti: [0.16, 0.06 * Math.max(0, Math.sin(s * 9)), 0.1, 0], td: [-0.16, 0, 0.1, 0] })); F.humo(s, T2 + 0.13, [-1.0, 0.1, -0.6], 1.3, 10); }
    if (s > T3) { M.caravana({ x: 1.12, y: C.y, z: -1.75, ry: -0.3, aplasta: C.ap }); M.gente('el', J(GE.risa, GE.arriba(s * 12 + 2), { x: 1.18, y: C.y + 0.86 * C.ap + 0.1 * Math.abs(Math.sin(s * 9 + 1)), z: -2.0, ry: -0.15, esc: 0.8, sol: true })); F.humo(s, T3 + 0.13, [1.1, 0.1, -0.7], 1.3, 10); }
    // el móvil recibe un bofetón con cada compra y sigue con su cartel
    const g = [T2 + 0.13, T3 + 0.13, T4 + 0.1].reduce((q, x) => Math.max(q, s > x ? Math.exp(-(s - x) * 7) : 0), 0), n = s > T3 + 0.13 ? 2 : s > T2 + 0.13 ? 1 : 0, S_ = ['$121,121', '$106,121', '$101,621'], pm = -0.5; const TE = M.movil({ x: pm, y: 0, z: 1.55, esc: 0.72, alto: 0.24, piernas: 1, hora: 1, ry: 0.12, sal: [S_[Math.max(0, n - 1)], S_[n], n ? tramo(s, (n === 1 ? T2 : T3) + 0.13, (n === 1 ? T2 : T3) + 0.42) : 1], abre: g > 0.3 ? 0.4 : 1.15, prieto: g > 0.55 ? 1 : 0, ojoG: 1.15, pup: 0.6, cejaA: 0.9, cejaT: -0.8, bw: 0.1, bu: 0.03, bd: 0.08 + 0.02 * Math.sin(s * 22), arco: -0.7 * g + 0.12 * Math.sin(s * 7), aplasta: 1 - 0.14 * g, mi: [0.5, 1.0 + 0.05 * Math.sin(s * 13), 0.18], ci: [1, 0, 0], di: [0, 1, 0], pi: [0, 0, 1], fi: 0.9, md: [-0.55, 0.9 + 0.12 * Math.sin(s * 15), 0.15], cd: [-1, 0, 0], dd: [-0.4, 1, 0], pd: [0, 0, 1], fd: 0 }), h = TE.punto('mi'); M.aviso(1, { x: h[0] + 0.1, y: h[1] - 0.05, z: h[2] + 0.02, rz: 0.12 * Math.sin(s * 13) - 0.3 * g, ry: -0.1, esc: 0.9 });
    // el coche entra derrapando desde la derecha, con humo, y guiña
    if (s > T4 - 0.05) { const u = tramo(s, T4 - 0.05, T4 + 0.26), q = sale(u), b = s - T4 - 0.26, x = lerp(5.2, 0.86, q), z = lerp(-0.4, 1.2, q); M.bolido({ x, z, ry: lerp(-1.9, -0.32, suave(u)), esc: 0.86, balan: 0.16 * (1 - q) + (b > 0 ? 0.09 * Math.sin(b * 24) * Math.exp(-b * 5) : 0), giraR: s * 40, dir: 0.5 * (1 - q), fuego: 0.9, cejaA2: [0.25, 0.3 + 1.2 * rebote(tramo(s, T4 + 0.3, T4 + 0.44))], bd: 0.11, bc: 0.11, bw: 0.28, risa: 0.4, mx: -0.25 }, t); for (let i = 0; i < 6; i++) { const c = T4 + 0.02 + 0.045 * i, w = sale(tramo(c, T4 - 0.05, T4 + 0.26)); F.humo(s, c, [lerp(5.2, 0.86, w) + 0.5, 0.12, lerp(-0.4, 1.2, w) - 0.6], 0.55, 4); } }
  }
};

// 3 · (sin voz) el aviso es ya la pancarta de META: el coche la atraviesa y la parte en dos · el banco se da cuenta: baja la manguera, aspira y el saldo cae a −$107,416; sirenas ·
// «seven years' probation»: ¡BAM! y un calendario de siete años se despliega hasta el suelo · «to pay back»: el coche, de cochecito de monedas: $1 la vuelta.
const E3 = function (t, s, e, W, X, F, M, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, T1 = 0.95, T2 = m[0] - 0.12, T3 = m[1] - 0.07, GE = M.GE;
  if (s < T1) {
    const TR = 0.34, u = tramo(s, 0, TR), b = s - TR, z = b < 0 ? lerp(-9, 0.0, u * u * 0.4 + u * 0.6) : 7.5 * b, sa = b > 0 ? Math.min(1, b / 0.3) : 0; X.sombra(4.4, 0, 1, 0.5); M.jardin({ casa: false }); camara(W, via(s, [[0, [0.35, 0.95, 5.3], [0, 1.15, 0]], [TR, [0.25, 0.85, 5.0], [0, 1.1, 0], 'r'], [T1, [-0.2, 0.9, 5.4], [0.1, 1.2, 0.4], 'g']]), sacude(s, [[TR, 0.1], [TR + 0.12, 0.05]]));
    M.aviso(2, { x: 0, y: 1.42, z: 0, t: s, rota: sale(sa), esc: 1.0 }); const sx = sale(tramo(s, TR + 0.02, TR + 0.42)); M.bolido({ x: lerp(0.15, 0.5, sx), y: 0.35 * Math.sin(tramo(s, TR - 0.05, TR + 0.4) * PI), z: Math.min(z, 2.1 + 0.4 * tramo(s, TR + 0.28, T1)), ry: -0.2 * sx, esc: 0.95, cabeceo: 0.3 * Math.sin(tramo(s, TR - 0.08, TR + 0.42) * PI), giraR: s * 60, fuego: 1, bw: 0.32, bd: 0.15, bc: 0.13, cejaA2: [0.3, 1.3], enf: 0.25, risa: 0.5, guina: s > TR + 0.3 ? 1 : 0 }, t);
    // el móvil, de juez de línea, sale despedido
    const fl = tramo(s, TR, TR + 0.5); M.movil({ x: -0.74 - 0.5 * fl, y: 0.6 * Math.sin(fl * PI), z: 0.5 + 0.8 * fl, esc: 0.62, alto: 0.24, piernas: 1, hora: 1, ry: 0.5 + 5.5 * fl, sal: ['−$$$', '−$$$', 1], abre: 1.3, ojoG: 1.2, pup: 0.4, cejaA: 1.2, cejaT: -0.6, bw: 0.12, bu: 0.05, bd: 0.12, mi: [0.62, 0.95, 0.25], md: [-0.62, 0.95, 0.25], di: [0, 0.8, 0.8], dd: [0, 0.8, 0.8], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 });
    F.chispas(s, TR, [0, 1.3, 0.4], 1.2, 22); for (let i = 0; i < 8; i++) F.humo(s, 0.05 * i, [0.1, 0.1, lerp(-9, 0, i / 7) - 1.0], 0.5, 3);
  } else if (s < T2) {
    const a = s - T1, Q = T2 - T1, TA = 0.24, ba = suave(tramo(a, 0, TA)), tr = tramo(a, TA, 0.62) * (1 - tramo(a, Q - 0.4, Q - 0.25)), ro = tramo(a, 0.62, 0.84), si = Math.floor(a * 6) % 2, x = 0.02 * Math.sin(s * 70) * tr; X.sombra(2.8, 0, 1, 0.5); M.jardin({ noche: 1, luz: { hemi: 0.5, sol: 0.7, solC: 0xaabcff, contra: 0.5, fondo: 0x16204a, suelo: 0x2c5a44, cal: [ro > 0.3 && si ? 2.6 : 0.2, -1.6, 1.4, 1.8, 0xff2038], col: [ro > 0.3 && !si ? 2.8 : 0.2, 1.6, 1.4, 1.8, 0x2a5cff] } });
    camara(W, via(a, [[0, [0.2, 1.45, 4.0], [0, 1.42, 0.4]], [0.6, [0.05, 1.3, 3.5], [0, 1.3, 0.4], 'r'], [0.8, [0, 1.12, 3.1], [0, 1.02, 0.4], 'g'], [Q, [-0.06, 1.08, 2.85], [0, 1.0, 0.4], 'r']]), sacude(a, [[TA, 0.03], [0.64, 0.05], [0.8, 0.05]]));
    // la manguera: baja, se le engancha a la cabeza y tira
    const my = lerp(4.4, 1.86, ba) + (ro > 0 ? 3.2 * suave(tramo(a, 0.74, 1.05)) : 0) + 0.02 * Math.sin(s * 50) * tr; if (my < 4.2) M.manguera({ B: [x, my, 0.5], A: [0.7, 6.2, -0.6], t, traga: tr });
    M.movil({ x, y: 0.1 * tr, z: 0.5, esc: 0.88, alto: 0.22, piernas: 1, hora: 1, rojo: ro, neg: ro > 0.02 ? 1 : 0, sal: ro > 0.02 ? ['−$$$', '−$107,416', tramo(a, 0.62, 1.1)] : ['−$$$', '−$$$', 1], aplasta: 1 + 0.22 * tr - 0.14 * Math.exp(-Math.max(0, a - 0.66) * 7) * (a > 0.62 ? 1 : 0), abre: 1.3, ojoG: 1.2 + 0.12 * tr, pup: 0.38, cejaA: 1.4, cejaT: -0.7, my: ro > 0.5 ? -0.2 : 0.95 * tr, bw: 0.1 + 0.03 * ro, bu: 0.05, bd: 0.11, bo: ro > 0.4 ? 0.014 : 0, arco: 0.05 * Math.sin(s * 44) * (tr + 0.7 * ro), mi: tr > 0.3 ? [0.5, 1.42, 0.05] : [0.24, 0.92, 0.32], md: tr > 0.3 ? [-0.5, 1.42, 0.05] : [-0.24, 0.92, 0.32], ci: [1, 0, 0], cd: [-1, 0, 0], di: tr > 0.3 ? [0, 1, 0] : [-0.4, 1, 0], dd: tr > 0.3 ? [0, 1, 0] : [0.4, 1, 0], pi: [0, 0, tr > 0.3 ? 1 : -1], pd: [0, 0, tr > 0.3 ? 1 : -1], fi: 0, fd: 0, rubor: 0.8 });
    // monedas que suben
    if (tr > 0.02 || a < 0.9) for (let i = 0; i < 46; i++) { const c = TA + 0.05 + 0.0085 * i, q = (a - c) / 0.3; if (q < 0 || q > 1) continue; const r = (k) => 2 * K.rd(i, k) - 1; X.moneda(lerp(0.34 * r(1), 0.1 * r(2), q) + x, lerp(0.75, 1.92, q * q), 0.72 - 0.12 * q, q * 12 + i, i, q * 9, 0.36 * (1 - 0.4 * q)); } if (ro > 0.05) for (let i = 0; i < 6; i++) { const q = (s * 1.6 + i / 6) % 1, k = i % 2 ? 1 : -1; K.gota(K.AGU, k * (0.36 + 0.2 * q), 1.25 - 0.25 * q * q + 0.1 * q, 0.62, { esc: 0.8 * (1 - q), rz: k * 0.7 }); }
  } else if (s < T3) {
    // el juzgado: el mazo y el calendario
    const a = s - T2, TB = 0.12, u = 7.05 * tramo(a, TB + 0.05, Math.min(1.15, T3 - T2 - 0.35)), y7 = 2.5, b = a - TB; X.sombra(3.4, 0, 1.3, 0); M.juzgado({}); camara(W, via(a, [[0, [0.2, 1.6, 5.0], [0.0, 1.44, 0]], [TB + 0.1, [0.1, 1.55, 5.3], [0, 1.4, 0], 'g'], [T3 - T2, [-0.12, 1.5, 5.1], [0, 1.42, 0], 'r']]), sacude(a, [[TB, 0.1], [TB + 0.1, 0.05]]));
    M.siete(u, { x: 0, y: y7, z: -0.15, rz: 0.012 * Math.sin(s * 14) * Math.exp(-Math.max(0, b) * 2), esc: 0.79 }); const mz = a < TB ? lerp(1.0, 0, Math.pow(a / TB, 2)) : 0.35 * Math.sin(tramo(b, 0, 0.16) * PI) + 3.2 * suave(tramo(b, 0.28, 0.6)); if (mz < 3) M.mazo({ x: 0.1 + 0.4 * mz, y: y7 + 0.34 + 0.8 * mz, z: 0.05, rz: 0.12 + 0.55 * mz, esc: 0.95 }); F.chispas(a, TB, [0, y7 + 0.1, 0.4], 0.9, 20);
    const sigue = lim2(0.55 - 0.17 * u, -0.7, 0.5); M.gente('ella', J(GE.pena, { x: -0.98, z: 0.3, ry: 0.3, mx: 0.7, my: sigue, mi: [0.12, 0.82, 0.3], md: [-0.12, 0.82, 0.3], di: [-0.7, 0.2, 0.3], dd: [0.7, 0.2, 0.3], cab: [0.16 - 0.2 * sigue, 0.25, 0], abre: 1.0 })); M.gente('el', J(GE.pena, { x: 1.0, z: 0.3, ry: -0.3, mx: -0.7, my: sigue, mi: [0.12, 0.9, 0.3], md: [-0.12, 0.9, 0.3], di: [-0.7, 0.2, 0.3], dd: [0.7, 0.2, 0.3], cab: [0.16 - 0.2 * sigue, -0.25, 0], abre: 1.0 }));
  } else {
    // el cochecito de monedas
    const a = s - T3, w = Math.sin(a * 7.4), ry = -0.24; X.sombra(3, 0, 0.9, 0); X.luz({ hemi: 0.82, sol: 1.4, solC: 0xfff0da, contra: 0.7, fondo: 0x2a7fc4, suelo: 0x2f8f8a, cal: [0.8, 0.8, 1.9, 2.0, 0xffd9a0] }); M.rayos(0x3f9fe0, 0x2f86cc, { x: 0, y: 1.5, z: -3, rz: s * 0.08 }); camara(W, via(a, [[0, [0.5, 1.5, 4.7], [0.1, 1.12, 0]], [D - T3, [0.05, 1.32, 3.95], [0.1, 1.06, 0], 'r']]), sacude(a, [[0.05, 0.03]]));
    const po = rebote(tramo(a, 0, 0.18)); M.columpio({ x: -0.06, ry, esc: 0.88 * (0.75 + 0.25 * po) }); const c = M.bolido({ x: -0.06, y: 0.47 + 0.03 * Math.abs(w), ry, esc: 0.7, cabeceo: 0.17 * w, balan: 0.03 * Math.cos(a * 7.4), abre: 0.66, enf: -0.8, cejaT: -0.9, cejaA: 0.55, bc: -0.075, bd: 0, bu: 0, bw: 0.2, mx: 0.45 * Math.sin(a * 2.6), my: -0.25, diente: 0 }, t), q = c.punto([0, 1.0, -0.16]); M.peque({ x: q[0], y: q[1] - 0.33, z: q[2], ry, esc: 0.62, incl: -0.12 * w, risa: 1, bw: 0.32, bd: 0.24, bu: 0.02, bc: 0.16, bt: 0.34, bl: 0.4, cejaA: 0.8, mi: [0.4, 1.0 + 0.05 * w, 0.1], di: [0.3, 1, 0], pi: [0, 0, 1], fi: 0, md: [-0.18, 0.56, 0.34], dd: [0, -0.4, 1], fd: 0.8, ti: [0.24, 0.3, 0.3, 0.4], td: [-0.24, 0.3, 0.3, 0.4] });
    // monedas que caen en la ranura: una por vuelta
    const TM = m[2] - T3 + 0.5, n = Math.floor((a - TM) / 0.42) + 1, f = ((a - TM) % 0.42 + 0.42) % 0.42 / 0.42; if (a > TM - 0.42) { const u = a < TM ? (a - TM + 0.42) / 0.42 : f, P = vuelo([1.6, 1.3, 1.6], [0.98, 0.78, 0.92], Math.min(1, u * 1.25), 0.16); if (u < 0.8) X.moneda(P[0], P[1], P[2], u * 14, 0.5, u * 6, 0.4); }
  }
};

// 4 · La misma noche, bien hecha · ¡DING!: cae el saco en la cama · «don't touch it»: una mano se acerca y el móvil la espanta de un manotazo · «Call the bank»: por fin, el dedo pulsa el botón verde.
const E4 = function (t, s, e, W, X, F, M, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, T1 = m[0] - 0.08, T2 = m[1] - 0.08, GE = M.GE;
  if (s < T1) {
    const TC = 0.2, b = s - TC, on = b > 0, q = on ? Math.exp(-b * 6) * Math.sin(b * 26) : 0; X.sombra(3.2, 0, 1, -0.2); M.alcoba({ oro: 0.25 + 0.6 * tramo(s, TC, TC + 0.1) }); M.persiana(1); camara(W, via(s, [[0, [0.1, 1.5, 4.2], [0, 1.52, 0]], [TC + 0.12, [0, 1.52, 4.0], [0, 1.5, 0], 'g'], [T1, [-0.08, 1.46, 3.5], [0, 1.44, 0], 'r']]), sacude(s, [[TC, 0.07]]));
    M.saco({ x: 0, y: on ? 0.62 + 0.16 * Math.abs(Math.sin(b * 9)) * Math.exp(-b * 4) : lerp(3.4, 0.62, Math.pow(s / TC, 2)), z: 0.0, esc: 0.82, alto: 0.12, aplasta: on ? 1 - 0.3 * q : 1.15, ti: [0.3, 0.02, 0.42, -0.9], td: [-0.3, 0.02, 0.42, -0.9], mx: 0.5 * Math.sin(s * 5), my: 0.1, bw: 0.1, bc: 0.05, cejaA: 0.7, md: [-0.62, 0.95 + 0.07 * Math.sin(s * 14), 0.3], cd: [-1, -0.3, 0], dd: [-0.2, 1, 0], pd: [0, 0, 1], fd: 0, mi: [0.8, 0.3, 0.3] });
    const sa = on ? 0.16 * Math.abs(Math.sin(b * 8)) * Math.exp(-b * 4) : 0, cu = (o, k) => J(o, on ? GE.pasmo : GE.duerme, { x: o.x * 1.62, y: o.y + sa, lado: k * 0.1 * (on ? 1 : 0), mx: on ? -k * 0.8 : 0, my: 0, cab: on ? [0, -k * 0.35, 0] : [0.3, 0, k * 0.25] }); M.gente('ella', cu(CAMA.ella, -1)); M.gente('el', cu(CAMA.el, 1));
    const al = s > 0.55 ? rebote(tramo(s, 0.55, 0.72)) : 0; M.movil({ x: 0, y: 0.72 + sa, z: 0.82, esc: 0.5, oro: 0.5 * (on ? 1 : 0), sal: ['$1,121', '$121,121', tramo(s, TC, TC + 0.6)], abre: 1.1, ojoG: 1.15, pup: 0.7, cejaA: 1.0, cejaT: 0.25 * al, bw: 0.08, bu: 0.01, bd: 0.03, bc: 0.02, mi: [0.44, 1.5 * al + 0.3 * (1 - al), 0.15], di: al > 0.5 ? [0, 1, 0] : [0, -1, 0.2], pi: [0, 0, 1], fi: al > 0.5 ? PULG : 0.3, lado: 0.04 * Math.sin(s * 6) });
  } else if (s < T2) {
    const a = s - T1, TG = 0.42, b = a - TG, en = suave(tramo(a, 0.02, TG - 0.04)), re = b > 0 ? sale(tramo(b, 0, 0.16)) : 0, te = b > 0 ? Math.exp(-b * 6) * Math.sin(b * 60) : 0; X.sombra(2.8, 0, 0.9, 0.2); M.alcoba({ oro: 0.8 }); camara(W, via(a, [[0, [0.12, 1.46, 4.0], [0.03, 1.3, 0.1]], [T2 - T1, [-0.02, 1.4, 3.6], [0.02, 1.26, 0.1], 'r']]), sacude(a, [[TG, 0.05]]));
    M.saco({ x: -0.36, y: 0.62, z: -0.05, esc: 0.84, alto: 0.1, ti: [0.3, 0.0, 0.42, -0.9], td: [-0.3, 0.0, 0.42, -0.9], mx: 0.8, my: 0.35, abre: 1.2, ojoG: 1.12, cejaA: 1.1, bw: 0.07, bu: 0.02, bd: 0.04, bc: 0, aplasta: 1 + 0.05 * te });
    // la mano se acerca a las monedas; el móvil salta y ¡zas!
    const hx = lerp(lerp(1.5, 0.2, en), 1.15, re), hy = lerp(lerp(1.6, 1.94, en), 2.2, re) + 0.03 * te; M.mano('el', { k: 0.4, S: [Math.max(1.6, hx + 1.0), hy - 0.7, 0.9], H: [hx, hy, 0.5], dedos: [-1, b > 0 ? 0.6 : -0.15, 0], palma: [0, -1, 0.2], puno: b > 0 ? 0 : [0.2, 0.15 + 0.25 * Math.sin(s * 16), 0.15 - 0.2 * Math.sin(s * 16), 0.3] }); const go = b > -0.14 ? Math.sin(tramo(b, -0.14, 0.1) * PI) : 0;
    M.movil({ x: 0.5, y: 0.74 + 0.2 * go, z: 0.62, esc: 0.66, oro: 0.35, sal: ['$121,121', '$121,121', 1], ry: -0.2, enf: 0.7, cejaT: 0.8, cejaA: 0.1, abre: 0.95, mx: 0.5, my: 0.5, bw: 0.09, bu: 0.01, bd: 0.05, bt: 0.5, bc: -0.03, arco: 0.4 * go, lado: 0.14 * go, md: [-0.5 + 0.55 * go, 1.25 + 0.5 * go, 0.1], cd: [-1, 0, 0.3], dd: [0.7 * go - 0.2, 1, 0], pd: [0.6, 0, 1], fd: 0, mi: [0.44, 0.6, 0.2], ci: [1, 0, 0], di: [-0.6, 0.1, 0.3], fi: 0.8 }); F.chispas(s, T1 + TG, [0.42, 1.98, 0.7], 0.45, 14);
  } else {
    const a = s - T2, TP = Math.min(0.34, (D - T2) * 0.5), pu = tramo(a, TP - 0.05, TP) * (1 - tramo(a, TP + 0.16, TP + 0.24)), ok = a > TP + 0.05; X.sombra(2.6, 0, 1, 0.6); M.alcoba({ oro: 0.5 }); camara(W, via(a, [[0, [0.06, 1.4, 3.35], [0, 1.4, 0.5]], [TP, [0.02, 1.34, 3.05], [0, 1.35, 0.5], 'r'], [D - T2 + 0.3, [0, 1.36, 3.3], [0, 1.38, 0.5], 'g']]), sacude(a, [[TP, 0.03]]));
    M.movil({ x: 0, y: 0.72 - 0.02 * pu, z: 0.6, esc: 0.86, boton: 1, pulsa: pu, oro: 0.0, sal: ['$121,121', '$121,121', 1], abre: ok ? 1 : 1.25, feliz: ok ? 1 : 0, ojoG: 1.15, pup: 0.9, cejaA: 1.0, cejaT: ok ? 0 : -0.5, bw: ok ? 0.15 : 0.06, bu: 0.01, bd: ok ? 0.12 : 0.02, bc: ok ? 0.06 : 0.02, bl: 0.4, bt: ok ? 0.35 : 0, aplasta: 1 - 0.07 * pu + (ok ? 0.05 * Math.sin((a - TP) * 24) * Math.exp(-(a - TP) * 4) : 0), rubor: 0.9, mi: ok ? [0.6, 1.1, 0.15] : [0.3, 0.92, 0.3], md: ok ? [-0.6, 1.1, 0.15] : [-0.3, 0.92, 0.3], ci: [1, 0, 0], cd: [-1, 0, 0], di: ok ? [0.3, 1, 0] : [-0.5, 1, 0], dd: ok ? [-0.3, 1, 0] : [0.5, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: ok ? 0 : 0.7, fd: ok ? 0 : 0.7 });
    const H = mezcla([1.1, 0.7, 1.35], [0.13, 0.845, 0.86 - 0.02 * pu], suave(tramo(a, -0.02, TP - 0.04))), sa = suave(tramo(a, TP + 0.22, TP + 0.5)); M.mano('ella', { k: 0.4, S: [1.5, -0.1, 2.0], H: mezcla(H, [1.2, 0.5, 1.5], sa), dedos: [-0.72, 0.12, -0.7], palma: [-0.4, -0.6, -0.6] }); if (ok) { F.corazones && F.corazones(s, T2 + TP + 0.05, [0, 1.7, 0.8], 0.7, 9); [0, 1, 2].forEach(i => { const q = ((a - TP) * 1.7 - i * 0.22); if (q > 0 && q < 1) X.halo({ x: 0, y: 0.86, z: 0.75, esc: 0.5 + 1.8 * q, op: 0.4 * (1 - q), color: 0x3dff9a }); }); }
  }
};

// 5 · El saco se despide con sombrero y maleta: RETURNED · en la ventana, el coche tienta otra vez: VROOM? · el móvil lo aparta con el dedo como si fuera un aviso, baja la persiana y se duerme: el fotograma 0.
const E5 = function (t, s, e, W, X, F, M, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini, v = e.seg[0].ini + e.seg[0].dur, T1 = m[0] - 0.08, TS = v + 0.12, TP = TS + 0.26, TD = TP + 0.3, GE = M.GE;
  if (s < T1) {
    X.sombra(3.2, 0, 1, 0); M.cuenta({ abre: 1, taburete: false }); const a = s, an = Math.sin(a * 13), le = suave(tramo(a, 0.45, T1 + 0.5)); camara(W, via(a, [[0, [0.12, 1.42, 4.3], [0, 1.2, 0]], [T1, [-0.06, 1.38, 4.0], [0, 1.18, 0], 'r']])); M.saco({ x: 0, z: lerp(0.05, -1.4, le), ry: 0, esc: 1.0, sombrero: 1, maleta: 1, y: 0.03 * Math.abs(an), lado: 0.05 * an, risa: 0.9, bw: 0.13, bu: 0.01, bd: 0.08, bc: 0.07, bt: 0.4, mi: [0.56, 1.12 + 0.05 * Math.sin(s * 16), 0.3], ci: [1, -0.2, 0], di: [0.2, 1, 0], pi: [0, 0, 1], fi: 0, md: [-0.78, 0.34, 0.3], fd: 0.9, ti: [0.24, 0.1 * Math.max(0, an), 0.05 - 0.1 * an, 0], td: [-0.24, 0.1 * Math.max(0, -an), 0.05 + 0.1 * an, 0] });
    const ad = (o, k) => J(GE.risa, o, { bw: 0.3, mx: -k * 0.4, cab: [0, -k * 0.2, 0.04 * Math.sin(s * 6)] }); M.gente('ella', ad({ x: -0.82, z: 0.35, ry: 0.2, md: [-0.45, 1.4 + 0.05 * Math.sin(s * 15), 0.2], dd: [-0.25 + 0.3 * Math.sin(s * 15), 1, 0], pd: [0, 0, 1], fd: 0, cd: [-1, 0, 0] }, -1)); M.gente('el', ad({ x: 0.84, z: 0.35, ry: -0.2, mi: [0.48, 1.5 + 0.05 * Math.sin(s * 15 + 1), 0.2], di: [0.25 + 0.3 * Math.sin(s * 15 + 1), 1, 0], pi: [0, 0, 1], fi: 0, ci: [1, 0, 0] }, 1)); M.movil({ x: 0.6, y: 0, z: 1.05, esc: 0.4, alto: 0.24, piernas: 1, feliz: 1, bw: 0.12, bc: 0.05, cejaA: 0.8, arco: 0.15 * Math.sin(s * 9), mi: [0.55, 1.1, 0.1], md: [-0.55, 1.1, 0.1], di: [0.4 * Math.sin(s * 15), 1, 0], dd: [0.4 * Math.sin(s * 15 + 1), 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0, sal: ['$1,121', '$1,121', 1] });
  } else {
    // el móvil ya duerme en la mesilla; al fondo, la ventana
    const q = s - D, sw = tramo(s, TS, TS + 0.2), pe = tramo(s, TP, TP + 0.13), ap = rebote(tramo(s, T1 + 0.12, T1 + 0.34)), w = suave(tramo(s, TD, D - 0.1)), r = 0.02 * Math.sin(s * 64); X.sombra(3, 0, 1, 0.6); M.alcoba(J(MESI, { oro: 0 })); M.persiana(pe);
    const CV = [[0.02, 1.62, 4.3], [0.0, 1.66, 0.0]]; camara(W, w > 0 ? mezcla2(CV, CAM0, w) : via(s, [[T1, [0.14, 1.66, 4.75], [0.02, 1.7, 0.0]], [TS, CV[0], CV[1], 'r']]), sacude(s, [[TP + 0.12, 0.03]]).map(z => z * (1 - w)));
    if (pe < 0.99) M.bolido({ x: 3.4 * sw * sw, y: lerp(0.4, 1.34, ap) + r, z: -2.45, ry: 0.5 * sw, esc: 0.9, luces: 0.55 + 0.45 * Math.sin(s * 60), balan: -0.3 * sw, cejaA2: [0.25, 0.3 + 1.25 * Math.max(0, Math.sin((s - m[1]) * 9)) * (s > m[1] - 0.05 ? 1 : 0)], bd: 0.09, mx: sw > 0 ? -1 : 0.1, abre: sw > 0 ? 1.2 : 1, pup: sw > 0 ? 0.5 : 1 }, t);
    const de = s > m[1] - 0.12 && s < TD + 0.12, br = suave(tramo(s, TS - 0.3, TS - 0.02)) * (1 - suave(tramo(s, TP + 0.12, TD + 0.1))), so = sueno(Math.min(0, q)), P = J(so, de ? { abre: 0.72, enf: 0.4, mx: 0.1, my: 0.9, cejaA: 0.3, cejaT: 0.35, bw: 0.06, bc: -0.03 } : {}, { brillo: 0.8 + 0.2 * (de ? 1 : 0), mi: mezcla(so.mi, [lerp(0.42, 1.75, sale(sw)), 1.42 + 0.1 * Math.sin(sw * PI), 0.1], br), ci: [1, 0, 0], di: br > 0.3 ? [-0.2 + 1.2 * sw, 1, -0.2] : null, pi: [0, 0, 1], fi: br > 0.3 ? PULG : 0.3 }); const salto = suave(tramo(s, TD - 0.04, TD + 0.34)), P2 = J(P, { x: lerp(-0.56, 0, salto), y: lerp(0.75, 0.54, salto) + 0.5 * Math.sin(salto * PI), z: lerp(0.25, 1.55, salto), esc: lerp(0.8, 1, salto), aplasta: P.aplasta * (1 + 0.1 * Math.sin(salto * 2 * PI)) }), TE = M.movil(P2); if (!de && s > TD + 0.3) burbuja(W, X, TE, (0.72 + 0.28 * Math.sin(q * 3.1 + 0.6)) * tramo(s, TD + 0.3, TD + 0.6)); else if (s < m[1] - 0.12) burbuja(W, X, TE, 0.72 + 0.28 * Math.sin(s * 3.1));
  }
};

// ——— efectos de sonido: los golpes, en los huecos de la voz; todos salen de las marcas, como la imagen ———
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, D: e.fin - e.ini - 0.3, F: e.fin - e.ini, M: e.seg.flatMap(g => g.marcas), v: e.seg[0].ini + e.seg[0].dur })), g = [], mix = (p, q, u) => p + (q - p) * u, pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { const { M: m } = a[0], TB = 0.34, T1 = m[0] + 0.7, TV = mix(T1, m[1], 0.45), TA = m[1] - 0.04, TS = m[2] + 0.12; pon(0, 0, 'mov-burbuja', 0.2, TB); pon(0, TB - 0.01, 'mov-ding', 0.22); pon(0, TB + 0.04, 'mov-rodillos', 0.16); pon(0, T1 + 0.02, 'mov-ih', 0.08); pon(0, TV - 0.02, 'mov-persube', 0.16); pon(0, TV + 0.16, 'mov-vroom', 0.13); pon(0, TA + 0.01, 'mov-bloop', 0.14); pon(0, TS - 0.09, 'mov-barre', 0.15); pon(0, TS + 0.24, 'mov-ohoh', 0.06); }
  { const { M: m } = a[1], T1 = m[1] - 0.08, T2 = m[2] + 0.36, TW = m[2] - 0.02, pa = (TW - T1 - 0.12) / 3.35; pon(1, m[0] - 0.02, 'abu-plin', 0.14); pon(1, T1 + 0.1, 'mov-tec4', 0.08); pon(1, T1 + 0.1 + pa, 'mov-tec4', 0.08); pon(1, T1 + 0.1 + 2 * pa, 'mov-tec7', 0.09); pon(1, TW, 'mov-error', 0.12); pon(1, T2 - 0.01, 'mov-irrumpe', 0.2); pon(1, T2 + 0.24, 'mov-uaa', 0.06); }
  { const { M: m } = a[2], TN = m[0] - 0.05, T2 = m[2] - 0.13, T3 = m[3] - 0.1, T4 = m[4] + 0.02; pon(2, 0.08, 'mov-bloop', 0.11); pon(2, TN - 0.1, 'mov-barre', 0.2); pon(2, TN + 0.05, 'mov-peonza', 0.12); pon(2, T2, 'mov-caeA', 0.24); pon(2, T3, 'mov-caeB', 0.22); pon(2, T4 - 0.04, 'mov-derrape', 0.15); }
  { const { M: m, D } = a[3], T1 = 0.95, T2 = m[0] - 0.12, T3 = m[1] - 0.07, H = Math.min(1.15, T3 - T2 - 0.35); pon(3, 0, 'mov-meta', 0.5); pon(3, 0.4, 'mov-uaa', 0.2); pon(3, T1 + 0.14, 'mov-aspira', 0.44, T1 + 0.72); pon(3, T1 + 0.62, 'mov-hunde', 0.36); pon(3, T1 + 0.84, 'mov-sirena', 0.08, T2); pon(3, T2 + 0.1, 'mov-mazo', 0.26); for (let i = 1; i <= 7; i++) pon(3, T2 + 0.17 + (H - 0.17) * i / 7.05 - 0.05, 'mov-hoja' + i, 0.1); pon(3, T3 + 0.02, 'mov-feria', 0.07, D); for (let n = 0; n < 12; n++) { const x = m[2] + 0.5 + 0.42 * n; if (x < D - 0.05) pon(3, x - 0.07, 'mov-ranura', 0.08); } }
  { const { M: m, D } = a[4], T1 = m[0] - 0.08, T2 = m[1] - 0.08, TP = Math.min(0.34, (D - T2) * 0.5); pon(4, 0.03, 'ding', 0.16); pon(4, 0.19, 'mov-plof', 0.34); pon(4, T1 + 0.33, 'mov-manotazo', 0.2); pon(4, T2 + TP - 0.03, 'mov-llama', 0.14); }
  { const { M: m, v, F } = a[5], T1 = m[0] - 0.08, TS = v + 0.12, TP = TS + 0.26, TD = TP + 0.3; pon(5, 0.1, 'abu-sello', 0.24); pon(5, 0.42, 'mov-pasitos', 0.1, T1 + 0.2); pon(5, m[1] - 0.1, 'mov-vroom', 0.1); pon(5, TS - 0.03, 'mov-aparta', 0.4); pon(5, TP, 'mov-perbaja', 0.36); pon(5, TD - 0.02, 'mov-salto', 0.3); pon(5, F - 0.62, 'mov-ronca', 0.3, F); }
  return g;
};

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar(); W.F.empieza(); W.V.empieza(); W.G.empieza(); W.MOV.empieza(t); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, W.F, W.MOV, W.G, W.V); W.MOV.acaba(); W.G.acaba(); W.V.acaba(); W.F.acaba(); X.cierra();
};

const pildoras = { 'en-bank-error': pildora3d({ slug: 'en-bank-error', cuenta: 'en', voz: VOZ_ELEVEN,
  T: { en: { titulo: 'The bank’s $120,000 mistake', guion: GUION } },
  fijo: () => '<div class="hud i fmt">TRUE STORY</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
  cssExtra: CSS, scriptExtra: 'const SIN_TABLERO = 1, PI3 = Math.PI;\n' + PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + VIV.SCRIPT + '\n' + GEM.SCRIPT + '\n' + CAR.SCRIPT + '\n' + MOV.SCRIPT + '\n' + COMUN + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
  escenas: ESCENAS, tres: TRES, golpes, cola: 1.6, corte2d: 'seco', pausas: { 3: { dur: 2.05 } }, texto: { en: TEXTO } }) };
module.exports = { pildoras, GUION, PALABRAS };
