// Formato extenso (≈31 s) · @finanziapp (EE. UU.), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js + _vivos3d.js + _gemelos3d.js). Sale el lunes 28-dic-2026, 11:00 de Nueva York.
// en-overtime-tt · «Worked overtime this year? Look for two letters: T, T.» Guion, fuentes, cuentas y portada: guiones/2026-12-en-overtime-tt.md.
// Voz: VOZ_ELEVEN (Jon), sin tocar sus ajustes. Los gemelos T y T, el impreso gigante, los currantes, la prensa y la caja registradora: _gemelos3d.js.
//
// Fuentes (leídas enteras el 23-dic-2026):
// - IRS, «One, Big, Beautiful Bill Act: Tax deductions for working Americans and seniors» (FS-2025-03): 2025–2028; se deduce «the pay that exceeds their regular rate of pay – such as the
//   "half" portion of "time-and-a-half"»; tope $12,500 ($25,000 en declaración conjunta); baja con MAGI por encima de $150,000 ($300,000); vale para quien detalla gastos y para quien no.
//   https://www.irs.gov/newsroom/one-big-beautiful-bill-act-tax-deductions-for-working-americans-and-seniors
// - IRS, FS-2026-13 (agosto de 2026): desde 2026 solo se deduce lo que la empresa haya puesto en el W-2; si falta, hay que pedir un W-2c; no vale el formulario 4852; se declara en el
//   Schedule 1-A. https://www.irs.gov/pub/taxpros/fs-2026-13.pdf
// - IRS, General Instructions for Forms W-2 and W-3 (2026): código TT de la casilla 12, solo la mitad de «time-and-a-half»; el W-2 se entrega al trabajador «by February 1, 2027».
//   https://www.irs.gov/pub/irs-pdf/iw2w3.pdf
// - IRS, Notice 2025-69, ejemplo 2: con el total de horas extra del recibo pagadas a time-and-a-half, la mitad extra sale «dividing $15,000 by 3».
//   https://www.irs.gov/pub/irs-drop/n-25-69.pdf
// - La cuenta es un ejemplo: 5 horas extra a la semana, 50 semanas, $25 la hora. El impreso, los billetes y los recibos son inventados.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), VIV = require('./_vivos3d'), GEM = require('./_gemelos3d');

// ——— cuentas ———
const HORA = 25, MEDIA = HORA / 2, EXTRA = 5 * MEDIA * 50;
cuadra('la mitad extra de una hora de $25', MEDIA, 12.5);
cuadra('5 h × $12.50 × 50 semanas', EXTRA, 3125);
cuadra('lo cobrado por esas horas extra (5 × $37.50 × 50)', 5 * HORA * 1.5 * 50, 9375);
cuadra('lo cobrado a time-and-a-half ÷ 3 = la mitad extra', 9375 / 3, EXTRA);
cuadra('cabe en el tope de $12,500', EXTRA <= 12500, true);
cuadra('lunes 28/12/2026', new Date(Date.UTC(2026, 11, 28)).getUTCDay(), 1);
cuadra('el W-2, el lunes 1/2/2027 (el 31 de enero es domingo)', new Date(Date.UTC(2027, 1, 1)).getUTCDay(), 1);

const TEXTO = `Worked overtime this year? Look for two letters on your W-2: TT. 🔎

TT is a new code in box 12. It shows your overtime premium: the extra half in time-and-a-half. For 2025 through 2028, you can deduct it from the income your federal income tax is based on.

What to know:
• Up to $12,500 a year ($25,000 if married filing jointly). It starts shrinking at $150,000 of modified income ($300,000 joint).
• You don't have to itemize. You claim it on Schedule 1-A.
• Only the extra half counts, and only overtime that federal law (the FLSA) requires. Paid double time? Still just the "half."
• It's about federal income tax. Social Security and Medicare still come out.
• From 2026 on, if it's not on your W-2, you can't deduct it. Missing or wrong? Ask your employer for a corrected one (Form W-2c).
• You need a valid Social Security number. Married? You have to file jointly.
• Employers have until February 1, 2027 to send your W-2.

Quick check: find the year-to-date overtime pay on your last pay stub. If it was all time-and-a-half, divide it by 3. That should be close to your TT amount.

The example: 5 extra hours a week × $12.50 (half of $25) × 50 weeks = $3,125.

Who never says no to an extra shift? Send it to them 👇
And tell me: how many hours of overtime did you work this year?

Educational only, not financial or tax advice. The W-2 in the video is a cartoon.

Sources: IRS FS-2025-03 (deductions for working Americans), FS-2026-13, Notice 2025-69 (example 2) and 2026 General Instructions for Forms W-2 and W-3. Checked Dec 23, 2026.

#overtime #w2 #taxes #paycheck`;
cuadra('texto: ≤ 1.900 caracteres', [...TEXTO].length <= 1900, true);

const GUION = [
  [0, 'Worked *overtime* this year? §Look for two letters: §*T*, §*T*.'],
  [1, 'They go on your *{{W-2|W two}}*, in §*box twelve*. §That’s your overtime premium: §the *extra half* in §*time-and-a-half*.'],
  [2, 'You can §deduct up to *{{$12,500|twelve thousand five hundred dollars}}* of it. §Even if you don’t §*itemize*.'],
  [3, '*Five extra hours* a week, at *{{$25|twenty-five}} an hour*? §That’s about *{{$3,100|thirty-one hundred dollars}}* with §*no federal income tax* on it.'],
  [4, 'But if it’s §*not reported*, §you can’t deduct it. §So save your *last pay stub*, §and check when your *{{W-2|W two}}* comes.'],
  [5, 'Send this to whoever §*never says no* to an §*extra shift*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 90 y 120 palabras', PALABRAS >= 90 && PALABRAS <= 120, true);

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .rt { position: absolute; left: 50%; top: 1392px; padding: 11px 32px 16px; border-radius: 22px; background: rgba(9,14,27,.93); border: 4px solid #e2e8f0;
    color: #fff; font-size: 72px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums; box-shadow: 0 12px 44px rgba(0,0,0,.5); }
  .rt.p { font-size: 58px; } .rt.g { font-size: 92px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #ef4444; background: rgba(52,7,10,.95); } .rt.turq { border-color: #5eead4; }
  .rt .a { color: #ffcf5a; } .rt .r { color: #ff8379; } .rt .t { color: #5eead4; }
  .nota { position: absolute; left: 70px; top: 1560px; max-width: 830px; font: 600 25px/1.34 ${MONO}; color: #dbe4f1; background: rgba(7,11,22,.86); border-radius: 10px; padding: 7px 14px; opacity: 0; }
  .flash { position: absolute; inset: 0; background: radial-gradient(circle at 50% 56%, rgba(255,246,214,.95) 0%, rgba(255,214,130,.55) 32%, rgba(255,190,90,0) 72%); opacity: 0; mix-blend-mode: screen; }
  .flash.f2 { background: radial-gradient(circle at 50% 56%, rgba(255,120,100,.95) 0%, rgba(255,60,48,.5) 36%, rgba(255,40,40,0) 76%); }
`;
const nota = (txt, st, dt) => `<div class="nota"${dt ? ` data-t="${dt}"` : ''}${st ? ` style="${st}"` : ''}>${txt}</div>`, rt = (cls, txt, st) => `<div class="rt ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;

const ESCENAS = [
  // 0 · Gancho
  { html: () => rt('amb g', 'WORKED <span class="a">OVERTIME?</span>', 'top:1492px') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res; ver(el.querySelector('.rt'), s, 0.42, M[1] - 0.2); el.querySelector('.flash').style.opacity = 0.5 * imp(s, 0.28, 11) + 0.3 * imp(s, M[1], 9) + 0.3 * imp(s, M[2], 9); } },
  // 1 · La casilla 12 y la media moneda
  { html: () => rt('turq', '<span class="t">BOX 12</span> · CODE <span class="t">TT</span>', 'top:1492px') + rt('amb', '$25 + <span class="a">$12.50</span>', 'top:1520px'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'); ver(r[0], s, R[1].ini + 0.06, M[1] - 0.06); ver(r[1], s, R[3].ini + 0.05); } },
  // 2 · Tope y sin detallar gastos
  { html: () => rt('amb p', 'DEDUCT UP TO', 'top:520px') + nota('Up to $25,000 if married filing jointly') + rt('turq', 'NO <span class="t">ITEMIZING</span> NEEDED', 'top:1500px') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'), tN = R[0].ini + 0.42; ver(r[0], s, tN - 0.1, M[1] - 0.08); ver(el.querySelector('.nota'), s, tN + 0.3, M[1] - 0.08); ver(r[1], s, M[2] + 0.12); el.querySelector('.flash').style.opacity = 0.4 * imp(s, tN, 8) + 0.35 * imp(s, M[2], 9); } },
  // 3 · La cuenta
  { html: () => nota('5 h × <b>$12.50</b> (extra half) × 50 weeks = $3,125', 'left:50%;font-size:29px;max-width:960px;white-space:nowrap;top:1545px', 'translateX(-50%)') + rt('turq p', 'NO <span class="t">FEDERAL INCOME TAX</span>', 'top:1452px') + nota('Social Security and Medicare still apply') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, n = el.querySelectorAll('.nota'); ver(n[0], s, M[0] + 0.1, M[1] - 0.08); ver(el.querySelector('.rt'), s, R[3].ini + 0.1); ver(n[1], s, R[3].ini + 0.5); el.querySelector('.flash').style.opacity = 0.55 * imp(s, R[2].ini + 0.05, 7); } },
  // 4 · Si no está declarado
  { html: () => rt('roja', 'NOT REPORTED = <span class="r">$0</span>', 'top:1500px') + rt('amb p', 'OVERTIME PAY ÷ 3 = <span class="a">YOUR TT</span>', 'top:1506px') + nota('If it was paid at time-and-a-half', 'left:300px;top:1604px') + rt('turq', 'W-2: DUE BY <span class="t">FEB 1</span>', 'top:1500px') + `<div class="flash f2"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'); ver(r[0], s, M[1] + 0.05, M[2] - 0.08); ver(r[1], s, R[1].ini + 0.1, M[3] - 0.08); ver(el.querySelector('.nota'), s, R[1].ini + 0.3, M[3] - 0.08); ver(r[2], s, R[2].ini + 0.05); el.querySelector('.f2').style.opacity = s < M[2] ? 0.16 + 0.14 * Math.sin(s * 11) + 0.3 * imp(s, R[0].ini + 0.08, 8) : 0; } },
  // 5 · Envío
  { html: () => rt('amb', 'SEND THIS TO <span class="a">THEM</span>', 'top:1520px'),
    anim: function (s, e, el) { const R = e.seg[0].res; ver(el.querySelector('.rt'), s, 0.15, R[1].fin + 0.02); } }
];

// ——— piezas comunes de las escenas ———
const COMUN = `
const BX = (i, o) => Object.assign({ x: i ? 0.36 : -0.36, y: 0.94, z: -0.12, esc: 0.72 }, o);
const NOCHE = (bx, k) => ({ hemi: 0.3, sol: 0.05, contra: 0.35, fondo: 0x040a14, suelo: 0x0a1a26, cal: [0.9 * k, bx, 1.7, 1.1, 0xffe9b8], col: [0.25, 0, 1.6, 0.6, 0x5a78ff] });
const HAZ = (G, bx, k) => { const P = [-1.35, 1.0, 1.75], D = [bx - P[0], 1.66 - P[1], -0.3 - P[2]]; G.linterna({ P, D, esc: 1.25, haz: k, largo: 1.95, abre: 0.9 }); };
const cocoDe = (a, y, z) => { a.g.updateMatrixWorld(true); return a.C.g.localToWorld(new W3.X.T.Vector3(0, y, z || 0)).toArray(); };
const arco = (P, Q, u, h) => [P[0] + (Q[0] - P[0]) * u, P[1] + (Q[1] - P[1]) * u + 4 * h * u * (1 - u), P[2] + (Q[2] - P[2]) * u];
`;

// 0 · Gancho: 0,00 los dos callados en la casilla a oscuras y una linterna que barre · 0,28 los pilla · 0,86 se tiran al suelo · 1,4 desde dentro: agachados bajo la ventana y dos caras
// buscándolos encima · en cada «T», uno aparece subido a la cabeza de quien lo buscaba.
const E0 = function (t, s, e, W, X, F) {
  const G = W.G, { CA, MA } = G, J = G.junta, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, TB = 0.28, TD = 0.84, TR = Math.max(1.3, Math.min(1.46, M[0] - 0.1)), T1 = M[1], T2 = M[2], TC = T1 - 0.36, tem = (k, f) => 0.006 * k * Math.sin(s * f);
  X.sombra(3, 0, 1.2, 0);
  if (s < TR) {
    const u = tramo(s, 0, TB), bx = lerp(-1.15, -0.05, suave(u)), on = s < TB + 0.1 ? 0.04 : s < TB + 0.34 ? (Math.floor((s - TB) * 26) % 2 ? 0.35 : 1) : 1, luz = tramo(s, TB, TB + 0.12);
    camara(W, via(s, [[0, [-0.1, 1.8, 2.95], [-0.02, 1.76, 0]], [TB, [-0.04, 1.79, 2.88], [0, 1.75, 0], 'r'], [TB + 0.11, [0.02, 1.81, 2.7], [0, 1.775, 0], 'g'], [TD - 0.02, [0.05, 1.81, 2.6], [0, 1.775, 0], 'r'], [TR, [0.1, 1.77, 2.88], [0, 1.69, 0]]]), sacude(s, [[TB, 0.07], [TD + 0.12, 0.05]]));
    if (luz < 1) X.luz(NOCHE(bx, 1)); if (luz > 0) G.luzSala({ hemi: lerp(0.3, 0.62, luz), sol: lerp(0.05, 1.0, luz), cal: [0.9 + 0.6 * imp(s, TB, 7), 0, 1.8, 1.9, 0xffe2a8], col: [1.1 * on, 0, 1.5, 0.7, 0x35e0ca] });
    G.sala({ t, ventanas: false }); G.impreso({ neon: on, bombilla: 0.15 + 0.6 * luz }); HAZ(G, bx + 0.05 * Math.sin(s * 9) * luz, 1 - 0.93 * tramo(s, TB, TB + 0.14));
    X.halo({ x: bx, y: 1.62, z: 0.35, esc: 1.9, op: 0.34 * (1 - tramo(s, TB, TB + 0.12)), color: 0xffe9b0 });
    const ag = { y: 0.94 - 0.6, z: -0.42, aplasta: 0.86 }, mira = (k) => ({ mx: k, my: -0.1 });
    G.gemelo(0, Object.assign(G.gui(s, J(CA.shh, MA.cad, MA.shhD, BX(0), { mx: -0.95, my: 0.1, lado: 0.05 }), [[0, TB, { mx: -0.5 }, 'r'], [TB - 0.01, 0.07, J(CA.susto, MA.cara, { x: -0.315, y: 1.08, aplasta: 1.16, lado: 0 }), 'g'], [TB + 0.12, 0.14, { y: 0.94, aplasta: 0.94 }], [TB + 0.3, 0.2, { aplasta: 1 }], [TD, 0.13, J(CA.glup, ag), 'l'], [TD + 0.13, 0.12, { aplasta: 1, y: 0.4 }, 'g'], [TD + 0.2, 0.1, mira(0.8)]]), { giro: tem(6 * (s > TB && s < TD ? 1 : 0), 74) }));
    G.gemelo(1, Object.assign(G.gui(s, J(CA.shh, MA.cad, MA.shhI, BX(1), { mx: -0.95, my: 0.1, lado: -0.05 }), [[0, TB, { mx: -0.6 }, 'r'], [TB + 0.02, 0.07, J(CA.susto, MA.arriba, { x: 0.315, y: 1.12, aplasta: 1.18, lado: 0, bw: 0.105 }), 'g'], [TB + 0.15, 0.14, { y: 0.94, aplasta: 0.94 }], [TB + 0.33, 0.2, { aplasta: 1 }], [TD + 0.06, 0.13, J(CA.glup, ag), 'l'], [TD + 0.19, 0.12, { aplasta: 1, y: 0.37 }, 'g'], [TD + 0.26, 0.1, mira(-0.8)]]), { giro: tem(6 * (s > TB && s < TD ? 1 : 0), 81) }));
    F.pow(0, s, TB, [-0.02, 1.98, -0.5], 1.05, 0.42); F.chispas(s, TB, [0, 1.9, 0.2], 1.0, 20); F.humo(s, TD + 0.12, [0, 1.0, 0.05], 0.7, 12);
  } else if (s < TC) {
    const a = s - TR, L = TC - TR, b1 = 0.55 * Math.sin(a * 5.2 - 0.6), gi = Math.sin(a * 5.2 - 0.6);
    camara(W, via(s, [[TR, [-0.2, 1.24, 3.5], [-0.02, 1.2, 0]], [TC, [0.12, 1.26, 3.08], [0.02, 1.2, 0], 'r']]), sacude(s, [[TR + 0.1, 0.04]]));
    G.luzSala({ hemi: 0.5, sol: 0.55, contra: 0.7, cal: [1.5, 0.2 + b1, 1.9, 1.2, 0xffe2a8], col: [1.3, 0, 1.9, -0.9, 0x35e0ca] }); G.sala({ t, z: -1.5, taquillas: true }); G.reves();
    [-0.56, 0.42].forEach((x, i) => G.fajo(i, { x, y: 0, z: 0.42, ry: 0.06 * (i ? -1 : 1), esc: 1.05 })); G.fajo(2, { x: 1.36, y: 0, z: 0.36, ry: 0.2, esc: 1.05 });
    const su = (i) => rebote(tramo(a, 0.06 + 0.09 * i, 0.36 + 0.09 * i)), W1 = (o) => Object.assign({}, G.CP.busca, { cab: [0.16, 0.34 * gi, 0.05 * gi], mx: 0.9 * gi, my: 0.35 }, o);
    const A = G.currante('enfermera', W1({ x: -0.42, y: 0.12 - 0.75 * (1 - su(0)), z: -0.52, incl: 0.16, esc: 1.04, md: [-0.27, 1.2, 0.34], dd: [0, 0.25, 1], pd: [1, 0, 0], cd: [-1, -0.6, -0.2], fd: 0.9 })); G.linterna({ P: A.punto('md'), D: [b1 * 1.1, -0.16, 1], esc: 1.15, haz: 0.8, largo: 2.0, abre: 0.8 });
    G.currante('obrero', W1({ x: 0.42, y: 0.06 - 0.75 * (1 - su(1)), z: -0.52, incl: 0.16, esc: 1.0, cab: [0.16, 0.34 * Math.sin(a * 5.2 + 1.6), 0], mx: 0.9 * Math.sin(a * 5.2 + 1.6), mi: [0.17, 1.62, 0.3], di: [-0.9, 0.15, 0.1], pi: [0, -1, 0.1], ci: [1, -0.2, 0.2], fi: 0 })); X.halo({ x: b1 * 1.3, y: 1.3, z: 1.2, esc: 1.2, op: 0.3 * Math.max(0, 1 - Math.abs(b1) * 3), color: 0xffefc4 });
    const te = 0.012 * Math.sin(s * 60);
    G.gemelo(0, G.gui(a, J(CA.glup, MA.cad, { x: -0.36 + te * 0.4, y: 0.75, z: 0.46, esc: 0.74, my: -0.8 }), [[0, 0.1, { y: 0.21, aplasta: 0.72 }, 'l'], [0.1, 0.16, { aplasta: 0.94 }, 'b'], [0.24, 0.16, J(CA.shh, MA.shhD, { my: 0, mx: 0.12, lado: 0.07 }), 'g'], [0.85, 0.16, { cejaA: 1.3, my: -0.7 }]]));
    const g2 = G.gui(a, J(CA.glup, MA.boca, { x: 0.38 - te * 0.4, y: 0.75, z: 0.44, esc: 0.72, my: -0.8 }), [[0.05, 0.1, { y: 0.21, aplasta: 0.74 }, 'l'], [0.15, 0.16, { aplasta: 0.93 }, 'b'], [0.5, 0.14, J(CA.feliz, MA.boca, { lado: -0.08, aplasta: 0.95 }), 'g'], ]); if (a > 0.5) g2.y += 0.015 * Math.abs(Math.sin(s * 26)); G.gemelo(1, g2);
    F.humo(s, TR + 0.1, [0, 0.25, 0.6], 0.6, 10);
  } else {
    const P1 = tramo(s, T1 - 0.12, T1 + 0.02), P2 = tramo(s, T2 - 0.12, T2 + 0.02);
    camara(W, via(s, [[TC, [0.1, 1.97, 4.7], [0, 1.95, 0]], [T1 - 0.04, [0.04, 2.0, 4.6], [0, 2.0, 0], 'r'], [T1 + 0.1, [-0.12, 2.08, 4.35], [-0.05, 2.14, 0], 'g'], [T2 - 0.02, [-0.1, 2.08, 4.3], [-0.05, 2.15, 0], 'r'], [T2 + 0.12, [0.08, 2.1, 4.2], [0.02, 2.17, 0], 'g'], [D + 0.1, [0.02, 2.1, 4.02], [0, 2.18, 0], 'r']]), sacude(s, [[T1 + 0.02, 0.06], [T2 + 0.02, 0.08]]));
    G.luzSala({ hemi: 0.66, sol: 1.1, cal: [1.2 + 2 * imp(s, T1, 6) + 2 * imp(s, T2, 6), 0, 2.2, 2.6, 0xffd08a] }); G.sala({ t }); G.impreso({ neon: 1 });
    const duda = (f) => Math.sin((s - TC) * 9 + f), h1 = imp(s, T1 + 0.02, 7), h2 = imp(s, T2 + 0.02, 7), pas = (T, o) => (s < T ? Object.assign({}, G.CP.busca, { bo: 0.012, cejaT: -0.4, cejaA: 0.6 }, o) : Object.assign({}, G.CP.pasmo, { my: -0.9, bw: 0.16, cab: [-0.1, 0, 0] }));
    const A = G.currante('enfermera', Object.assign({ x: -0.36, z: 0.98, ry: 0.06, mi: [0.3, 1.02, 0.28], di: [0.4, 0.6, 0.5], pi: [0, 0.6, 1], fi: 0.1, aplasta: 1 - 0.1 * h1 }, pas(T1, { mx: 0.8 * duda(0), cab: [0, 0.3 * duda(0), 0] }))), B = G.currante('obrero', Object.assign({ x: 0.36, z: 0.98, ry: -0.06, md: [-0.3, 1.04, 0.28], dd: [-0.4, 0.6, 0.5], pd: [0, 0.6, 1], fd: 0.1, aplasta: 1 - 0.1 * h2 }, pas(T2, { mx: -0.8 * duda(0.7), cab: [0, -0.3 * duda(0.7), 0] })));
    const sube = (i, a, P, T) => { if (P <= 0) return; const c = cocoDe(a, i ? 1.36 : 1.5, 0), k = rebote(tramo(s, T - 0.12, T + 0.16)), q = imp(s, T + 0.02, 8); G.gemelo(i, J(CA.risa, MA.tada, { x: c[0], y: c[1] - 0.5 * (1 - k) - 0.015, z: c[2] + 0.02, esc: 0.62 * Math.max(0.2, k), aplasta: 1 + 0.16 * Math.sin((s - T) * 26) * q, lado: (i ? -1 : 1) * 0.1 * Math.sin((s - T) * 7) * (0.35 + q), ti: [0.11, 0, 0.02, 0], td: [-0.11, 0, 0.02, 0], ojoG: 1.08 })); };
    sube(0, A, P1, T1); sube(1, B, P2, T2); F.pow(1, s, T1 - 0.02, [-0.4, 2.35, 0.7], 0.85, 0.36); F.pow(2, s, T2 - 0.02, [0.42, 2.4, 0.7], 0.95, 0.36); F.chispas(s, T1, [-0.4, 2.2, 1.0], 0.9, 16); F.chispas(s, T2, [0.4, 2.25, 1.0], 0.9, 16);
    G.billetes(s, T1, { n: 34, raf: 0.12, P: [-0.36, 1.9, 0.8], V: [-0.5, 3.0, 0.7], aV: [1.6, 1.4, 0.8], g: 5.5, suelo: 0, dura: 2.2, sem: 1 }); G.billetes(s, T2, { n: 60, raf: 0.2, P: [0.36, 1.9, 0.8], V: [0.4, 3.2, 0.8], aV: [1.8, 1.5, 0.9], g: 5.5, suelo: 0, dura: 2.2, sem: 2 });
  }
};

// 1 · «W-2»: los gemelos presumen de cabecera y saltan a la casilla 12; sube el cristal y se quedan pegados · la moneda entera (aburrida) y la media moneda, que es la suya.
const E1 = function (t, s, e, W, X, F) {
  const G = W.G, { CA, MA } = G, J = G.junta, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, TJ = Math.max(0.5, M[0] - 0.42), TL = TJ + 0.36, TG = TL + 0.16, TE = M[1] - 0.05, TH = R[2].ini + 0.04, TA = R[3].ini;
  X.sombra(3, 0, 1.2, 0);
  if (s < TE) {
    camara(W, via(s, [[0, [-0.5, 2.42, 4.6], [-0.36, 2.3, 0]], [TJ - 0.02, [-0.34, 2.4, 4.35], [-0.32, 2.3, 0], 'r'], [TL, [0.02, 1.76, 3.15], [0, 1.74, 0]], [TE, [0.06, 1.8, 2.66], [0, 1.78, 0], 'r']]), sacude(s, [[TL, 0.05], [TL + 0.09, 0.05], [TG + 0.17, 0.06]]));
    G.luzSala({ hemi: 0.64, sol: 1.05 }); G.sala({ t }); G.impreso({ neon: s < TL ? 0.8 + 0.2 * Math.sin(s * 30) : 1, cristal: suave(tramo(s, TG, TG + 0.15)) });
    const va = (i, x0) => { const T0 = TJ + 0.09 * i, u = tramo(s, T0, T0 + 0.36), A = [x0, 2.25, 0.2], B = [i ? 0.36 : -0.36, 0.94, -0.12], P = arco(A, B, u, 0.42), pg = tramo(s, TG + 0.12, TG + 0.19), q = imp(s, T0 + 0.36, 9);
      const base = u < 1 ? J(CA.risa, MA.tada, { mi: i ? MA.tada.mi : [0.5, 1.0, 0.1], lado: (i ? -1 : 1) * 0.09 * Math.sin(s * 10 + i) }) : pg < 1 ? J(CA.ahh, MA.arriba) : J(CA.aprieta, MA.cristal, { bw: 0.17, bu: 0.055, bd: 0.07, bt: 0.8, ojoG: 1.12, prieto: 0, abre: 1.2, pup: 0.5, biz: i ? 0 : 1, my: 0.2, mof: 1 });
      const b2 = u <= 0 ? 0.05 * Math.abs(Math.sin(s * 10 + i)) : 0; G.gemelo(i, J(base, { x: P[0] + (pg >= 1 ? 0.006 * Math.sin(s * 38 + i) : 0), y: P[1] + b2, z: P[2] + 0.06 * pg, esc: lerp(0.5, 0.72, u), rx: u > 0 && u < 1 ? -2 * PI3 * suave(u) : 0, aplasta: 1 - 0.24 * q, giro: pg >= 1 ? (i ? -0.05 : 0.05) : 0 })); if (pg > 0) G.GEM[i].g.scale.z *= 1 - 0.42 * pg; };
    va(0, 0.06); va(1, 0.5); F.humo(s, TL, [-0.36, 0.98, 0.1], 0.5, 8); F.humo(s, TL + 0.09, [0.36, 0.98, 0.1], 0.5, 8); F.chispas(s, TG + 0.16, [0, 1.6, 0.15], 0.9, 16); if (s < TJ) X.halo({ x: -0.66, y: 2.93, z: 0.1, esc: 1.6, op: 0.4 * imp(s, R[0].ini, 3), color: 0xffe2a0 });
  } else {
    const a = s - TE, cae = tramo(s, TH - 0.34, TH), pos = arco([1.9, 1.2, 0.1], [0.44, 0, 0.1], cae, 0.75), lle = tramo(s, TA - 0.16, TA + 0.1), alza = suave(tramo(s, TA + 0.14, TA + 0.36)), va = Math.max(0, s - TA - 0.62), vx = 2.2 * va * va, f = s * 21;
    camara(W, via(s, [[TE, [-0.66, 1.02, 3.45], [-0.46, 0.88, 0]], [TH - 0.2, [-0.5, 0.98, 3.05], [-0.42, 0.85, 0], 'r'], [TH + 0.06, [0.02, 1.04, 4.15], [0, 0.94, 0], 'g'], [TA - 0.1, [0.04, 1.02, 3.95], [0, 0.92, 0], 'r'], [TA + 0.2, [0.06, 1.14, 4.1], [0.02, 1.04, 0], 'g'], [D + 0.1, [0.1, 1.12, 3.8], [0.04, 1.02, 0], 'r']]), sacude(s, [[TH, 0.08], [TA + 0.36, 0.04]]));
    G.luzSala({ hemi: 0.68, sol: 1.15, cal: [1.2 + 2 * imp(s, TH, 5), 0.5, 1.8, 1.8, 0xffc070], col: [0.8, -1.2, 1.5, 1.2, 0x9a6bff] }); G.sala({ t, pared: 0x6a2f8c, zocalo: 0x43195f, ventanas: false });
    const mir = tramo(s, TH - 0.3, TH - 0.1); const bz = Math.sin(PI3 * tramo(s, TE + 0.38, TH - 0.42)), bos = Math.min(1, 1.5 * bz) * (1 - mir); G.moneda(0, { x: -0.47, z: 0, y: 0.02 * Math.abs(Math.sin(a * 5)), abre: lerp(lerp(0.45, 0, Math.min(1, 1.7 * bz)), 1.15, mir), cejaT: -0.35, cejaA: 0.9 * mir + 0.7 * bos, mx: 0.9 * mir, bw: 0.09 + 0.01 * bos, bc: -0.035 * (1 - bos), bu: 0.05 * mir + 0.055 * bos, bd: 0.05 * mir + 0.1 * bos, bl: 0.5 * bos, aplasta: 1 + 0.02 * Math.sin(a * 5) + 0.07 * bos, lado: -0.04 * Math.sin(a * 2.5) - 0.06 * bos, giro: 0.25 * mir, mi: [lerp(0.6, 0.5, bos), lerp(0.5, 1.16, bos), 0.12], ci: [1, 0.1, 0], di: [0.2 * bos, bos > 0.5 ? 1 : -1, 0.2], fi: 0.8 * bos, md: [-0.6, 0.5, 0.12] });
    G.letrero('reg', ['REGULAR', '$25'], { x: -0.46, y: 0.21, z: 0.62, rx: -0.12, esc: rebote(tramo(s, TE + 0.12, TE + 0.4)) * (1 - tramo(s, TA + 0.02, TA + 0.16)) + 0.001 }, { w: 0.68, h: 0.36, fondo: '#3b4354', canto: 0x20263a });
    const q = imp(s, TH, 8), bot = s > TH && s < TA + 0.1 ? 0.11 * Math.abs(Math.sin((s - TH) * 8.5)) : 0; if (cae > 0) G.moneda(1, J(CA.risa, { x: pos[0] - 0.02 * alza + vx, y: pos[1] + bot + 0.72 * alza + (va > 0 ? 0.03 * Math.abs(Math.sin(f)) : 0), z: pos[2], esc: lerp(1, 0.82, alza), rz: cae < 1 ? -2 * PI3 * (1 - cae) : 0.08 * Math.sin(s * 12), aplasta: 1 - 0.22 * q, bw: 0.1, bc: 0.05, bd: 0.09, bt: 0.4, ojoG: 1.1, abre: 1.05, ti: [0.16, 0.03 + 0.05 * Math.abs(Math.sin(s * 9)), 0.03, 0.3], mi: [0.76, 1.12 + 0.08 * Math.sin(s * 13), 0.12], ci: [1, 0, 0], di: [0.3, 1, 0], fi: 0 }));
    G.letrero('ext', ['EXTRA HALF', '$12.50'], { x: 0.4 + 0.3 * alza, y: 0.21 - 0.5 * alza, z: 0.66, rx: -0.12, esc: rebote(tramo(s, TH + 0.08, TH + 0.34)) * (1 - alza) + 0.001 }, { w: 0.74, h: 0.36 });
    if (lle > 0) [0, 1].forEach(i => { const x = lerp(i ? 2.3 : 1.7, i ? 0.74 : 0.1, sale(lle)) + vx, co = s < TA + 0.12 || va > 0, up = alza > 0.1; G.gemelo(i, J(CA.feliz, up ? { mi: [0.24, 1.08, 0.12], md: [-0.24, 1.08, 0.12], ci: [1, 0, 0], cd: [-1, 0, 0], di: [0.1, 0.5, -0.6], dd: [-0.1, 0.5, -0.6], pi: [0, 1, 0], pd: [0, 1, 0], fi: 0, fd: 0 } : MA.tada, co ? G.pasos(f + i * 2, 0.2) : {}, { x, y: co ? 0.03 * Math.abs(Math.sin(f)) : 0, z: 0.16 - 0.1 * i, esc: 0.62, giro: va > 0 ? 0.7 : co ? -0.7 : 0, aplasta: 1 - 0.12 * Math.sin(alza * PI3) })); });
    F.pow(1, s, TH, [0.5, 0.75, -0.35], 0.95, 0.34); F.chispas(s, TH, [0.5, 0.5, 0.4], 0.9, 18); F.humo(s, TH, [0.5, 0.06, 0.2], 0.6, 10); F.humo(s, TA + 0.66, [0.4, 0.06, 0.3], 0.6, 10);
  }
};

// 2 · La prensa de los impuestos aplasta un fajo («TAXED»); llegan los gemelos sentados en el suyo, enseñan el pase TT y la prensa frena a un dedo · la lista de recibos, reventada.
const E2 = function (t, s, e, W, X, F) {
  const G = W.G, { CA, MA } = G, J = G.junta, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, TP = 0.17, TS = Math.max(0.92, R[0].ini - 0.12), TN = R[0].ini + 0.42, TG = M[1] - 0.05, TI = M[2];
  X.sombra(3.2, 0, 1.2, 0);
  if (s < TG) {
    const av = 1.62 * suave(tramo(s, 0.36, TS - 0.14)), baja = tramo(s, TS - 0.16, TS), va = suave(tramo(s, TN - 0.18, TN + 0.16));
    camara(W, via(s, [[0, [-0.35, 1.5, 3.7], [-0.05, 1.36, 0]], [TP, [-0.3, 1.5, 3.55], [-0.04, 1.34, 0], 'r'], [0.4, [-0.2, 1.52, 3.6], [-0.05, 1.42, 0], 'r'], [TS - 0.1, [0.02, 1.7, 4.1], [0, 1.68, 0]], [TS + 0.06, [0.06, 1.72, 3.75], [0, 1.74, 0], 'g'], [TN - 0.14, [0.08, 1.7, 3.6], [0, 1.74, 0], 'r'], [TN + 0.1, [0.0, 1.5, 3.1], [0, 1.64, 0], 'g'], [TG, [-0.08, 1.46, 2.82], [0, 1.6, 0], 'r']]), sacude(s, [[TP, 0.11], [TS, 0.05], [TN, 0.1]]));
    G.luzSala({ hemi: 0.6, sol: 1.1, contra: 1, cal: [1.0, 1.4, 2.4, 2.0, 0xffb070], col: [0.9, -1.3, 1.4, 1.4, 0x6a8cff] }); G.sala({ t, pared: 0x2f4a8a, zocalo: 0x1c2c5c, ventanas: false }); G.cinta(av);
    const h0 = 0.7, h1 = 2.05, arr = lerp(1.95, 2.95, suave(tramo(s, 0.62, TS - 0.16))), y = s < TP ? lerp(arr, h0, Math.pow(tramo(s, 0.02, TP), 2)) : s < TS - 0.16 ? lerp(h0, arr, suave(tramo(s, TP + 0.12, 0.62))) : s < TS + 0.3 ? lerp(arr, h1, Math.pow(baja, 2)) + 0.03 * imp(s, TS, 10) * Math.sin((s - TS) * 70) : lerp(h1, 3.4, Math.pow(tramo(s, TS + 0.32, TS + 0.62), 1.6)), asus = tramo(s, TS - 0.02, TS + 0.05);
    G.prensa(Object.assign({ z: 0, alto2: y, mx: 0.05, my: 0.75, aplasta: 1 - 0.12 * imp(s, TP, 9) }, asus > 0.5 ? { abre: 1.25, ojoG: 1.15, pup: 0.5, enf: -0.3, cejaT: -0.8, cejaA: 0.7, bw: 0.12, bu: 0.05, bd: 0.09, bc: 0, bo: 0, my: 0.9 } : s > TP && s < 0.7 ? { cejaT: 0.8, bw: 0.24, bc: 0.08, bt: 0.8, bd: 0.05, my: 0.8 } : {}));
    G.fajo(0, { x: av, y: 0.61, z: 0, aplasta: s < TP ? 0 : 1, sello: s < TP ? 0 : 1 }); G.fajo(1, { x: av - 1.62, y: 0.61, z: 0 }); G.fajo(2, { x: av - 3.24, y: 0.61, z: 0 }); F.humo(s, TP, [0, 0.66, 0.42], 0.8, 14); F.pow(0, s, TP, [0, 0.95, -0.55], 1.1, 0.26); F.chispas(s, TP, [0, 0.75, 0.55], 0.9, 16);
    const X0 = av - 1.62, sal = tramo(s, TS - 0.14, TS - 0.04), fe = s > TS + 0.36, bo = fe ? 0.09 * Math.abs(Math.sin((s - TS) * 11)) : 0; [0, 1].forEach(i => { const T0 = s < TS - 0.2 ? J(CA.pillo, MA.cad, { mx: 0.6 }) : s < TS + 0.36 ? J(i ? CA.pillo : CA.chulo, i ? MA.cad : MA.cad) : J(i ? CA.feliz : CA.risa, MA.arriba); G.gemelo(i, J(T0, { x: X0 + (i ? 0.27 : -0.27), y: 0.81 + (i ? bo : fe ? 0.09 * Math.abs(Math.cos((s - TS) * 11)) : 0), z: 0.06, esc: lerp(0.5, 0.62, va), lado: 0.05 * Math.sin(s * 12 + i) }, i === 0 && s >= TS - 0.2 && !fe ? { mi: [0.36, lerp(0.4, 1.12, sal), 0.3], ci: [1, -0.4, 0], di: [0, 1, 0.1], pi: [-0.4, 0, 1], fi: 0.75 } : {})); });
    if (s >= TS - 0.2 && !fe) { const p = G.GEM[0].punto('mi'); G.pase({ x: p[0] - 0.01, y: p[1] + 0.17, z: p[2] + 0.03, rz: -0.08 + 0.05 * Math.sin(s * 20), esc: 1.25 }); X.halo({ x: p[0], y: p[1] + 0.17, z: p[2] - 0.04, esc: 0.9, op: 0.55, color: 0x5cffe9 }); } F.chispas(s, TS, [-0.05, 1.5, 0.4], 0.7, 12);
    X.cae('tope', '$12,500', s, TN, { px: 540, py: 742, d: 1.9, alto: 205, max: 900 }); F.confeti(s, TN, [0, 1.3, 0.6], 0.8, 70, 2.2);
  } else {
    const TU = TG + 0.26, cae = tramo(s, TG + 0.02, TU), rot = s >= TI, u = rebote(tramo(s, TI, TI + 0.24)), q = imp(s, TI, 7);
    camara(W, via(s, [[TG, [0.25, 1.75, 4.2], [0, 1.62, 0]], [TU, [0.12, 1.7, 3.95], [0, 1.58, 0], 'r'], [TI, [0.02, 1.66, 3.6], [0, 1.52, 0], 'r'], [TI + 0.12, [0, 1.42, 3.05], [0, 1.36, 0], 'g'], [D + 0.1, [-0.1, 1.38, 2.75], [0, 1.32, 0], 'r']]), sacude(s, [[TU, 0.09], [TI, 0.1]]));
    G.luzSala({ hemi: 0.7, sol: 1.1, cal: [1 + 2.4 * q, 0, 1.4, 1.6, 0xffd08a] }); G.sala({ t, pared: 0x1b6470 }); G.lista({ x: 0, y: 1.72 + 3.4 * (1 - cae * cae) + 0.05 * Math.sin((s - TU) * 24) * imp(s, TU, 7), z: 0, rz: 0.03 * Math.sin((s - TU) * 15) * imp(s, TU, 5), rota: rot }); F.humo(s, TU, [0, 0.12, 0.3], 1, 14);
    if (!rot) [0, 1].forEach(i => { const T0 = TU + (i ? 0.52 : 0.16), v = tramo(s, T0 - 0.05, T0 + 0.05); if (v <= 0) return; const k = i ? 1 : -1, y = i ? 1.02 : 1.3, w = (f) => Math.sin((s - T0) * f + i), P = [k * 0.36 + 0.03 * w(9), y + 0.05 * w(13), lerp(-0.2, 0.36 + 0.04 * w(17), v)]; G.agujero(i, { x: k * 0.36, y, z: 0.022, rz: i * 0.8, esc: 2.1 * v + 0.001 }); G.gemelo(i, J(CA.pillo, MA.cad, { x: k * 0.3, y: 0.1, z: -0.7, esc: 1.2 })); const H = G.GEM[i].dentro(P), m = i ? 'd' : 'i'; G.gemelo(i, J(CA.pillo, MA.cad, { x: k * 0.3, y: 0.1, z: -0.7, esc: 1.2, ['m' + m]: H, ['c' + m]: [i ? -1 : 1, 0.2, 0], ['d' + m]: [0.25 * w(11), 0.75, 0.65], ['p' + m]: [0, -0.65, 0.75], ['f' + m]: [0.1, 0.35 + 0.35 * w(15), 0.35 + 0.35 * w(15 + i), 0.35 + 0.35 * w(14)] })); F.chispas(s, T0, [k * 0.36, y, 0.2], 0.6, 10); for (let q = 0; q < 5; q++) { const b = s - T0, r = (z) => X.azarDe(i * 9 + q + 30, z) - 0.5; if (b > 0 && b < 0.9) G.trozo(20 + i * 5 + q, { x: k * 0.36 + 1.5 * b * r(1), y: y + 1.4 * b * (0.6 + r(2)) - 2.8 * b * b, z: 0.2 + 1.1 * b, rx: b * 9, ry: b * 7 * r(3), rz: b * 6, esc: 0.8 }); } });
    if (rot) { const p = (i) => J(i ? CA.feliz : CA.risa, MA.tada, { x: (i ? 0.33 : -0.33) * (0.6 + 0.4 * u), y: 0.42 + 0.1 * u + 0.03 * Math.abs(Math.sin(s * 9 + i)), z: -0.25 + 0.5 * u, esc: 0.45 + 0.33 * u, lado: (i ? -1 : 1) * (0.12 + 0.05 * Math.sin(s * 8)), mi: i ? [0.66, 0.8, 0.14] : [0.3, 1.05, 0.0], md: i ? [-0.3, 1.05, 0.0] : [-0.66, 0.8, 0.14], aplasta: 1 + 0.1 * q * Math.sin(s * 40) }); G.gemelo(0, p(0)); G.gemelo(1, p(1)); }
    F.pow(2, s, TI, [0, 1.15, -0.4], 1.5, 0.32); F.chispas(s, TI, [0, 1.1, 0.4], 1.3, 26); if (rot) for (let i = 0; i < 16; i++) { const a = s - TI, r = (k) => X.azarDe(i + 60, k) - 0.5, x = 2.6 * r(1) * a * 1.5, y = 1.2 + 1.4 * r(2) + 2.4 * a - 3.4 * a * a, z = 0.3 + 1.8 * a * (r(3) + 0.6); if (y > 0.02) G.trozo(i, { x, y, z, rx: a * 9 * r(4) + i, ry: a * 7, rz: a * 6 * r(5), esc: 0.7 + r(6) }); }
  }
};

// 3 · La caja registradora: cada dato es un salto en una tecla; $3,125; el cajón sale disparado · la prensa vuelve a por el dinero y el pase la manda a casa.
const E3 = function (t, s, e, W, X, F) {
  const G = W.G, { CA, MA } = G, J = G.junta, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, TA = R[0].ini + 0.1, TB = R[1].ini + 0.08, TC = Math.max(TB + 0.5, M[0] - 0.12), TD = R[2].ini + 0.05, TI = M[1] - 0.06, TS = R[3].ini + 0.42;
  X.sombra(3.4, 0, 1, 0.3);
  if (s < TI) {
    const K = [-0.64, 0, 0.64], yk = 0.725, kd = (T, T2) => tramo(s, T, T + 0.05) * (1 - tramo(s, T2, T2 + 0.12)), PS = Math.min(0.33, (TB - 0.42 - TA) / 4.5), nS = Math.min(4, Math.floor((s - TA) / PS)), uS = s >= TA && s < TA + 4 * PS ? (s - TA) / PS - nS : 0, t1 = s < TA + 4 * PS ? tramo(s, TA, TA + 0.05) * (uS < 0.3 ? 1 : 1 - tramo(uS, 0.3, 0.6)) : kd(TA, TC - 0.2), t2 = Math.max(kd(TB, TC - 0.16), kd(TC, 99)), t3 = kd(TC + 0.05, 99), vis = s < TA ? 0 : s < TB ? [5, 6, 7, 8, 1][nS] : s < TC + 0.05 ? 2 : s < TD ? 3 : 4, tv = s < TA ? 0 : s < TB ? TA + nS * PS : s < TC + 0.05 ? TB : s < TD ? TC + 0.05 : TD, ca = rebote(tramo(s, TD, TD + 0.22));
    const PL = s < TB - 0.3 ? [[0, [-0.1, 1.5, 3.9], [-0.26, 1.24, 0.2]], [TA, [-0.14, 1.48, 3.7], [-0.27, 1.22, 0.2], 'r'], [TB - 0.3, [-0.34, 1.42, 3.2], [-0.32, 1.2, 0.2], 'r']] : s < TC - 0.24 ? [[TB - 0.3, [0.42, 1.5, 3.7], [0.02, 1.24, 0.2]], [TC - 0.24, [0.24, 1.42, 3.2], [0, 1.2, 0.2], 'r']] : [[TC - 0.24, [0.3, 1.5, 4.5], [0.05, 1.14, 0]], [TC + 0.05, [0.2, 1.46, 4.3], [0.03, 1.12, 0], 'r'], [TD, [0.05, 1.42, 4.15], [0, 1.1, 0], 'r'], [TD + 0.14, [0, 1.4, 3.85], [0, 1.14, 0], 'g'], [TI, [-0.12, 1.36, 3.55], [0, 1.16, 0], 'r']];
    camara(W, via(s, PL), sacude(s, [[TA, 0.06], [TB, 0.06], [TC + 0.05, 0.07], [TD, 0.12]])); G.luzSala({ hemi: 0.66, sol: 1.15, cal: [1.1 + 2.5 * imp(s, TD, 5), 0, 1.7, 2.2, 0xffd08a], col: [0.6, 1.4, 1.6, 1.2, 0xff9a5a] }); G.sala({ t, pared: 0xb0501f, zocalo: 0x6e2810, ventanas: false });
    G.registradora({ t: [t1, t2, t3], visor: vis, vuelta: vis ? rebote(tramo(s, tv, tv + 0.14)) : 1, cajon: 0.62 * ca, timbre: imp(s, TD, 3) * Math.sin(s * 60), x: 0.012 * imp(s, TD, 6) * Math.sin(s * 80) });
    const salto = (i) => { const T0 = i ? TB : TA, k0 = i ? 1 : 0, k1 = i ? 2 : 1, T1 = TC + (i ? 0.05 : 0), u0 = tramo(s, T0 - 0.24, T0), u1 = tramo(s, T1 - 0.26, T1), fin = s > TD, bt = !i && s >= TA && s < TA + 4 * PS + 0.4, q = (bt ? 0.8 * imp(s, TA + nS * PS, 12) : imp(s, T0, 8)) * (s < T1 - 0.26 ? 1 : 0) + imp(s, T1, 8); if (u0 <= 0) return; const P = s < T1 - 0.26 ? [K[k0], lerp(2.7, yk, u0 * u0), 0.42] : arco([K[k0], yk, 0.42], [K[k1], yk, 0.42], u1, 0.5), en = u0 < 1 || (u1 > 0 && u1 < 1), y = P[1] - (en ? 0 : 0.085) + (bt ? 1.1 * uS * (1 - uS) : 0) + (fin ? 0.13 * Math.abs(Math.sin((s - TD) * 10 + i * 1.5)) : 0);
      G.gemelo(i, J(fin ? (i ? CA.feliz : CA.risa) : en ? CA.ahh : s < T0 + 0.35 ? CA.risa : CA.pillo, en || fin ? MA.arriba : MA.cad, { x: P[0], y, z: P[2], esc: 0.62, aplasta: 1 - 0.3 * q, mx: !en && !fin ? (i ? -0.3 : 0.5) : 0, lado: fin ? 0.12 * Math.sin((s - TD) * 10 + i) : 0, ti: en ? [0.13, 0.05, -0.05, 0.5] : [0.11, 0, 0.02, 0], td: en ? [-0.13, 0.02, 0.05, -0.2] : [-0.11, 0, 0.02, 0] })); };
    salto(0); salto(1); [[TA, -0.64], [TB, 0], [TC + 0.05, 0.64]].forEach(([T, x], i) => { F.chispas(s, T, [x, 0.8, 0.7], 0.6, 12); F.humo(s, T, [x, 0.74, 0.6], 0.4, 7); }); F.pow(0, s, TD, [0, 1.75, -0.45], 1.35, 0.34); F.chispas(s, TD, [0, 1.7, 0.1], 1.2, 22);
    G.billetes(s, TD, { n: 52, raf: 0.5, P: [0, 0.4, 0.9], aP: [0.7, 0.05, 0.2], V: [0, 3.0, 0.5], aV: [2.1, 0.9, 0.5], g: 6.5, suelo: 0, dura: 2.6, sem: 4 }); X.lluvia(s, TD, { n: 24, dur: 0.5, de: [0, 0.4, 1.0], abre: [0.7, 0, 0.1], v: [0, 3.0, 0.6], dv: [1.9, 0.9, 0.5], suelo: 0, esc: 0.4, g: 8 });
  } else {
    const a = s - TI, ba = suave(tramo(s, TI + 0.12, TS - 0.12)), fre = tramo(s, TS, TS + 0.06), su = Math.pow(tramo(s, TS + 0.5, TS + 1.15), 1.5), y = lerp(2.9, 1.62, ba) + 0.03 * imp(s, TS, 9) * Math.sin(s * 70) + 2.2 * su, sal = tramo(s, TS - 0.1, TS + 0.02);
    camara(W, via(s, [[TI, [0.35, 1.52, 4.7], [0.02, 1.36, 0]], [TS - 0.05, [0.18, 1.52, 4.35], [0, 1.36, 0], 'r'], [TS + 0.1, [0.05, 1.5, 4.0], [0, 1.34, 0], 'g'], [D + 0.1, [-0.16, 1.44, 3.55], [0, 1.26, 0], 'r']]), sacude(s, [[TS, 0.05]]));
    G.luzSala({ hemi: 0.64, sol: 1.1, cal: [1.1, 0.9, 1.9, 2.0, 0xffd08a], col: [0.8, -1.2, 1.5, 1.2, 0x9a6bff] }); G.sala({ t, pared: 0xb0501f, zocalo: 0x6e2810, ventanas: false }); [[-0.47, 0], [0.47, 0], [0, 0.21]].forEach(([x, y0], i) => G.fajo(i, { x, y: y0, z: 0.05, ry: 0.03 * (i - 1) }));
    G.prensa({ z: -0.16, alto2: y, my: 0.8, mx: 0.1, ...(fre > 0.5 ? { abre: 0.9, enf: -0.6, cejaT: -1, cejaA: 0.6, bw: 0.13, bc: -0.1, bo: 0.02, pup: 0.8, my: 0.6 } : { cejaT: 0.8, abre: 0.7, bw: 0.2, bc: 0.09, bt: 0.7, bd: 0.05 }) });
    G.gemelo(0, J(s < TS - 0.1 ? J(CA.feliz, MA.cad) : J(CA.chulo, MA.cad), { x: -0.3, y: 0.42, z: 0.1, esc: 0.64, lado: 0.06 }, s >= TS - 0.1 ? { mi: [0.36, lerp(0.4, 0.98, sal), 0.3], ci: [1, -0.4, 0], di: [0, 1, 0.1], pi: [-0.4, 0, 1], fi: 0.75 } : {})); G.gemelo(1, J(s < TS + 0.1 ? CA.feliz : CA.risa, MA.tada, { x: 0.32, y: 0.42 + 0.03 * Math.abs(Math.sin(s * 9)), z: 0.1, esc: 0.62, lado: -0.08, mi: [0.66, 0.9 + 0.1 * Math.sin(s * 9), 0.14] }));
    if (s >= TS - 0.1) { const p = G.GEM[0].punto('mi'); G.pase({ x: p[0], y: p[1] + 0.19, z: p[2] + 0.04, rz: -0.05, esc: 1.2 }); X.halo({ x: p[0], y: p[1] + 0.12, z: p[2] - 0.04, esc: 1.0, op: 0.55, color: 0x5cffe9 }); }
    if (s > TS + 0.1) X.pon(F.gota(1), { x: 0.42, y: y + 1.0 - 0.5 * tramo(s, TS + 0.1, TS + 0.6), z: 0.35, esc: 1.3 }); G.billetes(s, TI - 0.6, { n: 26, raf: 1.8, P: [0.1, 1.5, -0.95], V: [0, 1.6, 0], aV: [1.4, 0.6, 0.2], g: 4, suelo: 0, dura: 2.2, sem: 6 });
  }
};

// 4 · Casilla vacía y cartel de «MISSING» · el último recibo de sueldo, gigante, y los gemelos detrás · llega el W-2 y ahí están.
const E4 = function (t, s, e, W, X, F) {
  const G = W.G, { CA, MA } = G, J = G.junta, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, TP = R[0].ini + 0.1, TK = M[2] - 0.05, TL = M[3] - 0.05, TV = R[2].ini + 0.12;
  X.sombra(3.2, 0, 1.2, 0);
  if (s < TK) {
    const al = 0.5 + 0.5 * Math.sin(s * 11), pe = tramo(s, TP - 0.14, TP), pas = tramo(s, 0.04, 0.24);
    camara(W, via(s, [[0, [-0.4, 1.86, 3.7], [0.04, 1.72, 0]], [TP - 0.06, [-0.2, 1.8, 3.3], [0.06, 1.7, 0], 'r'], [TP + 0.1, [0.02, 1.74, 3.1], [0.06, 1.64, 0], 'g'], [TK, [0.12, 1.7, 2.9], [0.06, 1.6, 0], 'r']]), sacude(s, [[0.02, 0.05], [TP, 0.1]]));
    X.luz({ hemi: 0.42, sol: 0.55, contra: 0.7, solC: 0xffd8d0, fondo: 0x1a0608, suelo: 0x2c0e10, cal: [1.2 + 2.2 * al, 0, 1.6, 1.5, 0xff3a2a], col: [0.6, 0.9, 1.7, 2.0, 0xffc8a0] }); G.sala({ t, pared: 0x7a1f24, zocalo: 0x4c1014, ventanas: false }); G.impreso({ neon: 0.25 + 0.75 * al, rojo: 1, vacia: true, bombilla: 0.2 + 0.3 * al });
    if (pe > 0) G.cartel({ x: -0.16, y: 1.52, z: lerp(2.2, 0.13, pe * pe), rz: -0.06 + 0.05 * Math.sin((s - TP) * 20) * imp(s, TP, 5), rx: 0.4 * (1 - pe), esc: 0.86 }); F.pow(0, s, TP, [-0.16, 1.55, 0.05], 1.05, 0.26); F.humo(s, TP, [-0.16, 1.2, 0.3], 0.7, 10);
    G.currante('camarera', Object.assign({}, G.CP.pasmo, { x: lerp(1.5, 0.47, sale(pas)), y: 0.16, z: 0.95, ry: -0.35, mx: -0.7, my: 0.05, cab: [0, -0.1, 0.08 + 0.03 * Math.sin(s * 30)], mi: [0.25, 1.34, 0.17], md: [-0.25, 1.34, 0.17], ci: [1, -0.4, 0], cd: [-1, -0.4, 0], di: [-0.3, 1, 0.05], dd: [0.3, 1, 0.05], pi: [-1, 0, 0], pd: [1, 0, 0], fi: 0.05, fd: 0.05, bd: 0.27 + 0.05 * imp(s, TP, 4) }));
  } else if (s < TL) {
    const a = s - TK, su = rebote(tramo(a, 0, 0.26)), as = (i) => rebote(tramo(s, R[1].ini + 0.12 + 0.12 * i, R[1].ini + 0.4 + 0.12 * i));
    camara(W, via(s, [[TK, [0.3, 1.36, 4.2], [0, 1.1, 0]], [R[1].ini + 0.1, [0.14, 1.32, 3.85], [0, 1.08, 0], 'r'], [TL, [-0.12, 1.26, 3.45], [0, 1.05, 0], 'r']]), sacude(s, [[R[1].ini + 0.14, 0.04]])); G.luzSala({ hemi: 0.68, sol: 1.15, cal: [1.2, 0.4, 1.9, 2.0, 0xffd08a] }); G.sala({ t, taquillas: true });
    const y = 0.84 - 1.3 * (1 - su); G.nomina({ x: 0, y, z: 0.34, esc: 0.88, rz: 0.02 * Math.sin(s * 4), rx: -0.04 }); G.currante('enfermera', Object.assign({}, G.CP.alegre, { x: 0, y: 0.24, z: 0.0, abre: 1.1, my: 0.1 + 0.3 * Math.sin(s * 3), cab: [0.1, 0.08 * Math.sin(s * 4), 0.05], mi: [0.49, y + 0.02, 0.35], md: [-0.49, y + 0.02, 0.35], ci: [1, 0.2, -0.4], cd: [-1, 0.2, -0.4], di: [-0.4, 0.1, 1], dd: [0.4, 0.1, 1], pi: [-1, 0, 0], pd: [1, 0, 0], fi: 0.7, fd: 0.7 }));
    [0, 1].forEach(i => { const k = i ? 1 : -1, u = as(i); if (u > 0) G.gemelo(i, J(i ? CA.feliz : CA.risa, { x: k * 0.42, y: lerp(0.3, 1.05, u) + 0.012 * Math.sin(s * 9 + i * 2), z: 0.17, esc: 0.6, lado: -k * 0.1 * u, mx: i ? 0 : 0.3, my: i ? 0 : -0.2, mi: [0.2, 0.6, 0.36], md: [-0.2, 0.6, 0.36], ci: [1, 0.3, -0.2], cd: [-1, 0.3, -0.2], di: [0, -1, 0.25], dd: [0, -1, 0.25], pi: [0, -0.2, -1], pd: [0, -0.2, -1], fi: 0.35, fd: 0.35 })); });
  } else {
    const TT = TL + 0.24, ca = tramo(s, TL, TT), y = 3.6 * (1 - ca * ca) + 0.05 * Math.abs(Math.sin((s - TT) * 17)) * imp(s, TT, 7), on = s < TT + 0.08 ? 0.05 : s < TT + 0.26 ? (Math.floor((s - TT) * 26) % 2 ? 0.3 : 1) : 1;
    camara(W, via(s, [[TL, [-0.25, 1.9, 4.6], [0, 1.72, 0]], [TT, [-0.18, 1.86, 4.3], [0, 1.72, 0], 'r'], [TT + 0.3, [0, 1.78, 3.3], [0, 1.75, 0], 'g'], [D + 0.1, [0.1, 1.8, 2.86], [0, 1.775, 0], 'r']]), sacude(s, [[TT, 0.13], [TV, 0.05]])); G.luzSala({ hemi: 0.64, sol: 1.05, cal: [1 + 2 * imp(s, TV, 5), 0, 1.9, 2.0, 0xffd08a] }); G.sala({ t }); G.impreso({ y, neon: on });
    X.polvo(s, TT, 0, 0.02, 0.2, 1.2); F.humo(s, TT, [0, 0.1, 0.35], 1.2, 18); [0, 1].forEach(i => { const T0 = TT + 0.2 + 0.1 * i, u = rebote(tramo(s, T0, T0 + 0.26)); if (u > 0) G.gemelo(i, J(i ? CA.feliz : CA.risa, i ? MA.cad : MA.cad, i ? MA.okI : MA.okD, BX(i, { y: 0.94 + y - 0.9 * (1 - u), z: -0.1 }), { lado: (i ? -1 : 1) * 0.06 * Math.sin(s * 9), aplasta: 1 + 0.12 * Math.sin((s - T0) * 24) * imp(s, T0 + 0.1, 6) })); });
    const v = rebote(tramo(s, TV - 0.05, TV + 0.2)); if (v > 0) G.visto({ x: 0, y: 1.2, z: 0.5, esc: 0.78 * v, rz: 0.06 * Math.sin(s * 6), ry: 0.2 * Math.sin(s * 3) }); F.chispas(s, TV, [0, 1.4, 0.6], 1, 20); X.onda(0, s, TV, 0, 1.4, 0.3, 1.2, 0x7dffb0);
  }
};

// 5 · Tres currantes dormidos de pie; el megáfono pregunta y suben la mano sin abrir los ojos · los gemelos apagan el neón y vuelven a callarse: el fotograma 0.
const E5 = function (t, s, e, W, X, F) {
  const G = W.G, { CA, MA } = G, J = G.junta, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, TB = Math.max(0.42, M[0] - 0.62), TU = M[0] + 0.08, TZ = R[1].fin + 0.06, TO = TZ + 0.62;
  X.sombra(3.2, 0, 1.2, 0);
  if (s < TZ) {
    camara(W, via(s, [[0, [0.25, 1.54, 4.1], [0.02, 1.42, 0]], [TB, [0.14, 1.68, 4.15], [0, 1.63, 0], 'r'], [TU - 0.04, [0.08, 1.68, 4.3], [0, 1.67, 0], 'r'], [TU + 0.08, [0.0, 1.66, 4.05], [0, 1.64, 0], 'g'], [TZ, [-0.14, 1.6, 3.7], [0, 1.54, 0], 'r']]), sacude(s, [[TB, 0.05], [TU + 0.08, 0.06]])); G.luzSala({ hemi: 0.62, sol: 1.1, cal: [1.0, 0.5, 2.2, 2.2, 0xffc98a] }); G.sala({ t, taquillas: true });
    ['enfermera', 'obrero', 'camarera'].forEach((n, i) => { const T0 = TU + 0.07 * i, u = rebote(tramo(s, T0, T0 + 0.18)), ab = tramo(s, T0 + 0.42 + 0.1 * i, T0 + 0.5 + 0.1 * i), o = Math.sin(s * 1.9 + i * 0.5), q = G.elCurrante(n).o, d = J(G.CP.dormido, { lado: 0.1 * o * (1 - u) + 0.05, cab: [lerp(0.34, -0.06, u), 0, lerp(0.34 + 0.05 * o, 0, u)] }), des = ab > 0.5 ? J(G.CP.alegre, { cab: [-0.06, 0, 0] }) : {}; const mano = 'i', k = 1, hx = q.rh + 0.1, hy = q.hombro - q.brazo * 0.86, H = mezcla([k * hx, hy, 0.08], [k * (q.rh + 0.1), q.hombro + q.brazo * 0.86, 0.1], u);
      G.currante(n, J(d, { x: (i - 1) * 0.6, z: 0.15 - 0.06 * Math.abs(i - 1), y: 0.06 * Math.sin(u * PI3) }, des, { ['m' + mano]: H, ['c' + mano]: [k, 0.1, 0], ['d' + mano]: u > 0.1 ? [0.05 * k, 1, 0] : [0, -1, 0.1], ['p' + mano]: [0, 0, 1], ['f' + mano]: 0.3 * (1 - u) })); if (s < T0 + 0.05) G.zetas(i, s + i * 0.37, [(i - 1) * 0.6 + 0.2, 1.72 + 0.08 * (i === 1), 0.3], 0.9); });
    const b = rebote(tramo(s, TB, TB + 0.2)) * (1 - tramo(s, TU + 0.08, TU + 0.24)); if (s > TB - 0.3) { const m = suave(tramo(s, TB - 0.28, TB - 0.06)); G.megafono({ x: 0.68, y: 2.06 + 1.1 * (1 - m) + 1.6 * suave(tramo(s, TU + 0.12, TU + 0.4)), z: -0.75, ry: -0.3, rx: 0.32, esc: 0.82, late: 0.07 * Math.sin(s * 60) * (s > TB && s < TB + 0.7 ? 1 : 0) }); } if (b > 0) G.bocadillo('turno', ['EXTRA', 'SHIFT?'], { x: -0.2, y: 1.66, z: 0, esc: 0.9 * b, rz: 0.03 * Math.sin(s * 14) * imp(s, TB, 3) }, { w: 1.12, h: 0.6, cola: 0.84, punta: 0.1 });
    [0, 1, 2].forEach(i => F.chispas(s, TU + 0.07 * i + 0.1, [(i - 1) * 0.6 + (i === 2 ? -0.3 : 0.3), 1.95, 0.4], 0.5, 8));
  } else {
    const off = s >= TO, bx = lerp(-1.75, -1.15, tramo(s, TO + 0.2, D)), hz = off ? tramo(s, TO + 0.2, TO + 0.5) : 0;
    camara(W, via(s, [[TZ, [0.12, 1.76, 3.25], [0.02, 1.74, 0]], [TO, [0.02, 1.78, 3.05], [0, 1.75, 0], 'r'], [D, [-0.1, 1.8, 2.95], [-0.02, 1.76, 0], 'r']]), sacude(s, [[TO, 0.03]])); if (off) X.luz(NOCHE(bx, hz)); else G.luzSala({ hemi: 0.62, sol: 1.0, col: [1.1, 0, 1.5, 0.7, 0x35e0ca] });
    G.sala({ t, ventanas: false }); G.impreso({ neon: off ? 0.04 : 1, bombilla: off ? 0.15 : 0.7 }); const ti = off ? 0.1 * (1 - tramo(s, TO + 0.05, TO + 0.25)) : 0.12 * tramo(s, TO - 0.1, TO); if (s < TO + 0.6) G.cordon({ x: 0.66, y: 2.06, z: 0.03, tira: ti }); if (hz > 0) { HAZ(G, bx, hz); X.halo({ x: bx, y: 1.62, z: 0.35, esc: 1.9, op: 0.34 * hz, color: 0xffe9b0 }); }
    G.gemelo(0, G.gui(s - TZ, J(CA.risa, MA.cad, BX(0), { md: [-0.5, 1.0, 0.16], cd: [-1, 0, 0], dd: [-0.1, 1, 0], pd: [0, 0, 1], fd: 0 }), [[0, 0.3, { lado: 0.08 }], [TO - TZ + 0.08, 0.2, J(CA.shh, MA.cad, MA.shhD, { lado: 0.05, mx: 0 }), 'g'], [TO - TZ + 0.5, 0.25, { mx: -0.95, my: 0.1 }]]));
    G.gemelo(1, G.gui(s - TZ, J(CA.pillo, MA.cad, BX(1), { mi: [0.42, 1.16, 0.2], ci: [1, 0, 0], di: [0, 1, 0], pi: [-1, 0, 0], fi: 0.8, mx: 0.5, my: -0.7 }), [[TO - TZ - 0.1, 0.1, { mi: [0.42, 1.0, 0.2], aplasta: 0.93 }], [TO - TZ + 0.1, 0.22, J(CA.shh, MA.cad, MA.shhI, { lado: -0.05, mx: 0, my: 0, aplasta: 1 }), 'g'], [TO - TZ + 0.55, 0.25, { mx: -0.95, my: 0.1 }]]));
  }
};

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar(); W.F.empieza(); W.V.empieza(); W.G.empieza(); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, W.F); W.G.acaba(); W.V.acaba(); W.F.acaba(); X.cierra();
};

// ——— efectos de sonido ———
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, f: e.fin, p: e.pausa, M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res) })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { const { M, R } = a[0], TR = Math.max(1.3, Math.min(1.46, M[0] - 0.1)), T1 = M[1], T2 = M[2]; pon(0, 0.0, 'ott-shh', 0.3, 0.28); pon(0, 0.26, 'ott-susto', 0.5); pon(0, 0.36, 'ott-neon', 0.36); pon(0, 0.95, 'dec-parada', 0.34); pon(0, TR + 0.08, 'ott-asoman', 0.32); pon(0, TR + 0.3, 'ott-shh', 0.3); pon(0, T1 - 0.06, 'pop', 0.6); pon(0, T1 + 0.2, 'dec-moneda', 0.4); pon(0, T2 - 0.06, 'pop', 0.6); pon(0, T2 + 0.2, 'dec-monedas', 0.42); }
  { const { M, R } = a[1], TJ = Math.max(0.5, M[0] - 0.42), TL = TJ + 0.36, TG = TL + 0.16, TH = R[2].ini + 0.04, TA = R[3].ini; pon(1, TJ, 'dec-aire', 0.34); pon(1, TL, 'cena-madera', 0.4); pon(1, TG, 'dec-sube', 0.26); pon(1, TG + 0.14, 'ott-cristal', 0.5); pon(1, M[1] - 0.05, 'dec-aire', 0.26); pon(1, TH, 'ott-bota', 0.42); pon(1, TA - 0.16, 'ott-correteo', 0.34, TA + 0.2); pon(1, TA + 0.3, 'abu-plin', 0.36); }
  { const { M, R } = a[2], TS = Math.max(0.92, R[0].ini - 0.12), TN = R[0].ini + 0.42, TG = M[1] - 0.05; pon(2, 0.17, 'ott-prensa', 0.74); pon(2, TS, 'ott-frena', 0.5); pon(2, TN + 0.02, 'dec-golpe', 0.5); pon(2, TN + 0.1, 'abu-arpa', 0.24); pon(2, TG + 0.26, 'ott-cae', 0.6); pon(2, M[2] + 0.02, 'paq-rompe', 0.5); pon(2, M[2] + 0.3, 'ott-risa', 0.26); }
  { const { M, R } = a[3], TA = R[0].ini + 0.1, TB = R[1].ini + 0.08, TC = Math.max(TB + 0.5, M[0] - 0.12), TD = R[2].ini + 0.05, TI = M[1] - 0.06, TS = R[3].ini + 0.42; pon(3, TA, 'ott-tecla1', 0.6); pon(3, TB, 'ott-tecla2', 0.6); pon(3, TC + 0.05, 'ott-tecla3', 0.66); pon(3, TD, 'caja', 0.6); pon(3, TD + 0.2, 'dec-monedas-muchas', 0.3, TI); pon(3, TI + 0.1, 'abu-puntillas', 0.36, TS); pon(3, TS, 'ott-frena', 0.4); pon(3, TS + 0.55, 'ott-vuelo', 0.3); }
  { const { M, R } = a[4], TK = M[2] - 0.05, TT = M[3] + 0.19, TV = R[2].ini + 0.12; pon(4, 0.0, 'ott-raya', 0.42); pon(4, 0.2, 'ott-alarma', 0.2, TK); pon(4, R[0].ini + 0.1, 'abu-sello', 0.62); pon(4, TK, 'paq-papel', 0.4); pon(4, R[1].ini + 0.14, 'pop', 0.4); pon(4, R[1].ini + 0.26, 'pop', 0.4); pon(4, TT, 'ott-cae', 0.7); pon(4, TT + 0.1, 'ott-neon', 0.34); pon(4, TV + 0.04, 'ding', 0.42); }
  { const { M, R } = a[5], TB = Math.max(0.42, M[0] - 0.62), TU = M[0] + 0.08, TO = R[1].fin + 0.68; pon(5, 0.0, 'ott-ronca', 0.42, TB + 0.05); pon(5, TB, 'ott-megafono', 0.46); pon(5, TU, 'ott-manos', 0.42); pon(5, TO, 'ott-apaga', 0.55); pon(5, TO + 0.2, 'ott-shh', 0.42); }
  return g;
};

const pildoras = { 'en-overtime-tt': pildora3d({ slug: 'en-overtime-tt', cuenta: 'en', voz: VOZ_ELEVEN,
  T: { en: { titulo: 'Worked overtime? Look for TT', guion: GUION } },
  fijo: () => '<div class="hud i fmt">MONEY, EXPLAINED</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
  cssExtra: CSS, scriptExtra: 'const SIN_TABLERO = 1, PI3 = Math.PI;\n' + PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + VIV.SCRIPT + '\n' + GEM.SCRIPT + '\n' + COMUN + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
  escenas: ESCENAS, tres: TRES, golpes, cola: 1.9, corte2d: 'seco', texto: { en: TEXTO } }) };
module.exports = { pildoras, GUION, PALABRAS };
