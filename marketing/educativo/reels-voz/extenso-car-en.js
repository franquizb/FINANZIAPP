// Formato extenso (≈30 s) · @finanziapp (EE. UU.), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js + _vivos3d.js + _gemelos3d.js + _lazo3d.js). Sale el martes 29-dic-2026, 11:00 de Nueva York.
// en-car-red-bow · «That new car with the giant red bow? You might be able to deduct the loan interest.» Guion, fuentes, cuentas y portada: guiones/2026-12-en-car-red-bow.md.
// Voz: VOZ_ELEVEN (Jon), sin tocar sus ajustes. El lazo rojo gigante, el coche, la vecina en pijama, las fábricas y el ordenador: _lazo3d.js.
//
// Fuentes (leídas el 23-dic-2026):
// - IRS, «One, Big, Beautiful Bill Act: Tax deductions for working Americans and seniors» (FS-2025-03): 2025–2028; máximo $10,000 al año; baja con MAGI por encima de $100,000
//   ($200,000 en conjunta); préstamo posterior al 31-dic-2024; «lease payments do not qualify»; «used vehicles do not qualify»; uso personal; garantía sobre el vehículo; menos de 14.000
//   libras; montaje final en EE. UU.; vale para quien detalla gastos y para quien no; el VIN va en la declaración.
//   https://www.irs.gov/newsroom/one-big-beautiful-bill-act-tax-deductions-for-working-americans-and-seniors
// - Reglamento final, T.D. 10054, 91 FR 57214 (8-sep-2026, en vigor desde el 9-nov-2026): § 1.163-16(e)(3), el montaje final se mira en la fábrica que dice el VIN (descodificador de la NHTSA) o en
//   el «final assembly point» de la etiqueta de la ventanilla; el preámbulo: «cannot be determined reliably from its make and model»; uso personal, más del 50 % del tiempo (tú, tu pareja o tu
//   familia); baja $200 por cada $1,000 de más. https://www.federalregister.gov/documents/2026/09/08/2026-18219/car-loan-interest-deduction
// - El coche, la pegatina, el ordenador y el VIN de la pantalla son inventados (el VIN lleva I, O y Q, que uno de verdad no lleva).
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), VIV = require('./_vivos3d'), GEM = require('./_gemelos3d'), LAZ = require('./_lazo3d');

// ——— cuentas del ejemplo del texto: $40,000 al 7 % a 60 meses ———
const PREST = 40000, IM = 0.07 / 12, N = 60, CUOTA = PREST * IM / (1 - Math.pow(1 + IM, -N)); let sal = PREST, INT1 = 0; for (let i = 0; i < 12; i++) { const k = sal * IM; INT1 += k; sal -= CUOTA - k; }
cuadra('cuota al mes', Math.round(CUOTA), 792);
cuadra('intereses del primer año', Math.round(INT1), 2581);
cuadra('ahorro al 22 %', Math.round(INT1 * 0.22), 568);
cuadra('el máximo se acaba $50,000 después ($200 por cada $1,000)', 10000 / 200 * 1000, 50000);
cuadra('los $2,581 del ejemplo: con $113,000 de ingresos, 13 tramos de $200, ya no queda nada', Math.max(0, Math.round(INT1) - 200 * Math.ceil((113000 - 100000) / 1000)), 0);
cuadra('y con $112,000 aún quedan $181', Math.round(INT1) - 200 * Math.ceil((112000 - 100000) / 1000), 181);
cuadra('martes 29/12/2026', new Date(Date.UTC(2026, 11, 29)).getUTCDay(), 2);

const TEXTO = `That new car with the giant red bow? You might be able to deduct the loan interest. 🎀

It’s a federal deduction for 2025 through 2028: up to $10,000 a year of interest on a new-car loan. You don’t have to itemize.

It counts only if:
• The car is new. Used cars don’t qualify, and neither do leases.
• You took out the loan after December 31, 2024, and it’s secured by the car.
• It’s for personal use: you, your spouse or family, more than half the time.
• Its final assembly was in the United States. Not the brand, not the model: that exact car.
• It weighs under 14,000 pounds.

How to check: find “final assembly point” on the window sticker, or type the VIN into NHTSA’s free VIN decoder and look at the plant.

It shrinks by $200 for every $1,000 of modified income over $100,000 ($200,000 if married filing jointly). That comes off your own interest, so the less interest you paid, the sooner it’s gone.

Example: $40,000 at 7% for 60 months is about $2,581 of interest in the first year. In the 22% bracket, that’s about $568 less federal income tax. Filing single and making $113,000? Already gone.

At tax time you’ll need the VIN on your return.

Know someone who just drove home with the bow on top? Send it to them 👇
And tell me: where was yours assembled?

Educational only, not financial or tax advice. The car, the sticker and the VIN in the video are made up.

Sources: IRS FS-2025-03 (deductions for working Americans) and final rule T.D. 10054, 91 FR 57214 (in effect since Nov 9, 2026). Checked Dec 23, 2026.

#newcar #carloan #taxes #moneytips`;
cuadra('texto: ≤ 1.900 caracteres', [...TEXTO].length <= 1900, true);

const GUION = [
  [0, 'That §new car with the *giant red bow*? §You might be able to deduct §*the loan interest*.'],
  [1, 'Up to *{{$10,000|ten thousand dollars}}* a year. §Even if you don’t §*itemize*.'],
  [2, 'But §the car has to be §*new*, §for *personal use*, §and *assembled in the United States*. §Not *the brand*. §*That exact car*.'],
  [3, '§Look at the *window sticker*. §Or type *the VIN* into the government’s §*free decoder*.'],
  [4, '§*Leases* don’t count. §*Used cars* don’t count. §And it *shrinks* once you make over *{{$100,000|a hundred thousand}}*.'],
  [5, 'Send this to §whoever got *the car with the bow*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 80 y 120 palabras', PALABRAS >= 80 && PALABRAS <= 120, true);

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .rt { position: absolute; left: 50%; top: 1392px; padding: 11px 32px 16px; border-radius: 22px; background: rgba(9,14,27,.93); border: 4px solid #e2e8f0;
    color: #fff; font-size: 72px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums; box-shadow: 0 12px 44px rgba(0,0,0,.5); }
  .rt.p { font-size: 58px; } .rt.g { font-size: 88px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #ef4444; background: rgba(52,7,10,.95); } .rt.turq { border-color: #5eead4; }
  .rt .a { color: #ffcf5a; } .rt .r { color: #ff8379; } .rt .t { color: #5eead4; }
  .nota { position: absolute; left: 70px; top: 1560px; max-width: 830px; font: 600 25px/1.34 ${MONO}; color: #dbe4f1; background: rgba(7,11,22,.86); border-radius: 10px; padding: 7px 14px; opacity: 0; }
  .flash { position: absolute; inset: 0; background: radial-gradient(circle at 50% 40%, rgba(255,246,214,.95) 0%, rgba(255,214,130,.55) 32%, rgba(255,190,90,0) 72%); opacity: 0; mix-blend-mode: screen; }
`;
const nota = (txt, st) => `<div class="nota"${st ? ` style="${st}"` : ''}>${txt}</div>`, rt = (cls, txt, st) => `<div class="rt ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;

const ESCENAS = [
  { html: () => rt('amb', 'NEW CAR = <span class="a">TAX BREAK?</span>', 'top:1206px') + rt('amb p', 'LOAN INTEREST: <span class="a">DEDUCTIBLE?</span>', 'top:1470px') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res; const r = el.querySelectorAll('.rt'); ver(r[0], s, 0.44, M[1] - 0.12); ver(r[1], s, R[1].ini - 0.02); el.querySelector('.flash').style.opacity = 0.45 * imp(s, 0.3, 10) + 0.4 * imp(s, R[1].ini, 8); } },
  { html: () => rt('amb p', 'DEDUCT UP TO', 'top:512px') + rt('turq', 'NO <span class="t">ITEMIZING</span> NEEDED', 'top:1452px') + rt('amb p', 'A YEAR', 'top:858px') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'); ver(r[0], s, R[0].ini + 0.3, M[0] - 0.08); ver(r[1], s, M[1] + 0.15); ver(r[2], s, R[0].fin + 0.02, M[0] - 0.08); el.querySelector('.flash').style.opacity = 0.4 * imp(s, R[0].ini + 0.12, 8); } },
  { html: () => rt('turq', '<span class="t">✓</span> NEW', 'top:1490px') + rt('turq', '<span class="t">✓</span> PERSONAL USE', 'top:1490px') + rt('amb p', 'SAME CAR. <span class="a">DIFFERENT PLANT.</span>', 'top:1500px') ,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'); ver(r[0], s, R[0].ini + 0.04, R[1].ini - 0.03); ver(r[1], s, R[1].ini + 0.04, M[3] - 0.05); ver(r[2], s, M[4] + 0.05); } },
  { html: () => rt('amb p', 'LOOK FOR <span class="a">FINAL ASSEMBLY</span>', 'top:1510px') + rt('turq', '<span class="t">FREE</span> VIN DECODER', 'top:1500px') + nota('Run by the U.S. highway safety agency (NHTSA)', 'top:1610px'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'); ver(r[0], s, R[0].ini + 0.03, M[1] - 0.06); ver(r[1], s, M[2] - 0.08); ver(el.querySelector('.nota'), s, M[2] + 0.1); } },
  { html: () => rt('roja', 'LEASE: <span class="r">NO</span>', 'top:1452px') + rt('roja', 'USED: <span class="r">NO</span>', 'top:1452px') + rt('amb p', 'SHRINKS OVER <span class="a">$100,000</span>', 'top:1490px') + nota('$200,000 if married filing jointly', 'top:1594px'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'); ver(r[0], s, R[0].fin + 0.04, M[1] - 0.05); ver(r[1], s, R[1].fin + 0.04, M[2] - 0.05); ver(r[2], s, R[2].ini + 0.1); ver(el.querySelector('.nota'), s, R[3].ini + 0.1); } },
  { html: () => rt('amb', 'SEND THIS TO <span class="a">THEM</span>', 'top:1452px'),
    anim: function (s, e, el) { const R = e.seg[0].res; ver(el.querySelector('.rt'), s, 0.15, R[0].fin + 0.05); } }
];

// ——— poses que se repiten y el conjunto coche + lazo del fotograma 0 ———
const COMUN = `
const LC = { chulo: Object.assign({}, W3.G.NEU, { abre: 0.62, cejaD: 1, cejaI: 0.1, bw: 0.135, bc: 0.085, bd: 0.055, bt: 0.9, mx: 0.05 }), aire: Object.assign({}, W3.G.NEU, { abre: 1, cejaA: 0.8, bw: 0.155, bu: 0.01, bd: 0.12, bc: 0.08, bt: 0.34, bl: 0.4, risa: 1 }), hundido: Object.assign({}, W3.G.NEU, { abre: 0.7, enf: -0.6, cejaT: -0.95, cejaA: 0.3, bw: 0.1, bc: -0.065, my: 0.35 }), ofendido: Object.assign({}, W3.G.NEU, { abre: 0.9, enf: 0.5, cejaT: 0.7, bw: 0.1, bc: -0.05, bu: 0.01, bd: 0.02 }) };
const LM = { cad: { mi: [0.5, 0.42, 0.26], md: [-0.5, 0.42, 0.26], ci: [1, -0.3, 0], cd: [-1, -0.3, 0], di: [-0.75, -0.5, 0.4], dd: [0.75, -0.5, 0.4], pi: [-0.5, 0, -0.8], pd: [0.5, 0, -0.8], fi: 0.35, fd: 0.35 },
  tada: { mi: [0.8, 0.62, 0.36], md: [-0.8, 0.62, 0.36], ci: [0.3, -1, 0], cd: [-0.3, -1, 0], di: [0.8, 0.6, 0.2], dd: [-0.8, 0.6, 0.2], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 },
  arriba: { mi: [0.6, 1.02, 0.3], md: [-0.6, 1.02, 0.3], ci: [1, 0, 0], cd: [-1, 0, 0], di: [0.2, 1, 0], dd: [-0.2, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 },
  barbi: { mi: [0.13, 0.36, 0.38], md: [-0.5, 0.42, 0.26], ci: [1, -0.6, 0], cd: [-1, -0.3, 0], di: [-0.35, 1, 0.1], dd: [0.75, -0.5, 0.4], pi: [-0.4, 0, -1], pd: [0.5, 0, -0.8], fi: [0.1, 0.2, 1, 1], fd: 0.35 },
  cae: { mi: [0.36, 0.1, 0.16], md: [-0.36, 0.1, 0.16], ci: [1, 0, 0], cd: [-1, 0, 0], di: [0, -1, 0.1], dd: [0, -1, 0.1], pi: [-1, 0, 0], pd: [1, 0, 0], fi: 0.2, fd: 0.2 },
  cara: { mi: [0.3, 0.72, 0.34], md: [-0.3, 0.72, 0.34], ci: [1, -0.4, 0], cd: [-1, -0.4, 0], di: [-0.25, 1, 0], dd: [0.25, 1, 0], pi: [-1, 0, 0], pd: [1, 0, 0], fi: 0, fd: 0 } };
const SENTADO = { ti: [0.27, 0.26, 0.36, -1.15], td: [-0.27, 0.26, 0.36, -1.15] };
// línea de poses del lazo (con SU postura de partida, no la de los gemelos)
const GL = (s, base, K) => W3.G.gui(s, Object.assign({}, W3.L.POSEL, base), K);
// el lazo sentado en el techo del coche k: enTecho(L, k, pose del coche, pose del lazo)
const enTecho = (L, k, c, p) => { L.coche(k, Object.assign({ esc: 0.74 }, c)); const P = L.COC[k].techo(-0.3), e = p.esc || 1; return L.lazo(Object.assign({}, p, SENTADO, { esc: e, x: P[0], y: P[1] - 0.25 * e + (p.dy || 0), z: P[2] + 0.1 })); };
const NIEVA = (X, t) => X.nieve(t, 0, 0, 0.6, 7, 5.2, 6, 0.9);
`;

// 0 · Gancho: 0,00 el lazo posa en el techo, encantado; el coche pone los ojos en blanco · 0,30 se hincha y guiña · 1,3 la vecina en pijama llega con la linterna y él posa para la «foto» ·
// «the loan interest»: ella alumbra la pegatina de la ventanilla y a él ni lo mira.
const E0 = function (t, s, e, W, X, F) {
  const G = W.G, L = W.L, J = G.junta, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, TB = 0.3, TV = Math.max(1.35, M[1] - 0.12), TI = R[1].ini, TH = R[0].ini;
  X.sombra(3.4, 0, 1.2, 0); L.luzNieve({ cal: [1.0 + 2 * imp(s, TB, 5) + 1.2 * imp(s, TH, 5), 0.8, 2.4, 2.6, 0xffc08a] }); L.entrada({ t }); NIEVA(X, t);
  if (s < TV) {
    camara(W, via(s, [[0, [0.34, 1.5, 4.75], [0.02, 1.53, 0]], [TB, [0.28, 1.48, 4.6], [0.02, 1.52, 0], 'r'], [TB + 0.12, [0.1, 1.24, 4.15], [0, 1.44, 0], 'g'], [TH - 0.02, [0.04, 1.25, 4.05], [0, 1.45, 0], 'r'], [TH + 0.14, [-0.04, 1.3, 4.62], [0, 1.52, 0], 'g'], [TV, [-0.18, 1.3, 4.25], [0, 1.5, 0], 'r']]), sacude(s, [[TB, 0.06], [TH + 0.04, 0.05]]));
    const q = imp(s, TB, 6), bo = -0.05 * q * Math.abs(Math.cos((s - TB) * 22)), p = GL(s, J(LC.chulo, LM.cad, { t, inf: 1, lado: 0.05, esc: 1 }), [[TB - 0.12, 0.1, { aplasta: 0.88 }, 'g'], [TB, 0.1, J(LC.aire, LM.tada, { inf: 1.22, aplasta: 1.1, guina: -1, lado: -0.05 }), 'g'], [TB + 0.16, 0.2, { aplasta: 1, inf: 1.12 }], [TH - 0.12, 0.1, { aplasta: 0.86, inf: 1.0 }], [TH, 0.14, J(LC.aire, LM.arriba, { inf: 1.34, aplasta: 1.08, esc: 1.14, lado: 0.03 }), 'g'], [TH + 0.16, 0.2, { aplasta: 1 }], [TH + 0.62, 0.22, J(LC.chulo, LM.barbi, { inf: 1.16, esc: 1.06, lado: 0.09, giro: 0.12 })]]); const h2 = tramo(s, TH, TH + 0.1) * (1 - 0.55 * tramo(s, TH + 0.34, TH + 0.6)), tb = h2 * (1 + 0.5 * imp(s, TH + 0.1, 6) * Math.cos((s - TH) * 26)); p.late = 1 + 4 * q + 4 * imp(s, TH, 5); p.t = t; p.dy = bo;
    enTecho(L, 0, { ry: -0.24, bote: bo, aplasta: 1 - 0.13 * tb, balancea: 0.02 * Math.sin(s * 30) * q, abre: s < TB ? 0.75 : s < TH ? lerp(1.1, 0.5, tramo(s, TB + 0.2, TB + 0.5)) : lerp(1.2, 0.5, tramo(s, TH + 0.5, TH + 0.8)), my: s < TB ? -0.4 : lerp(-0.9, -1, tramo(s, TB, TB + 0.4)), mx: 0.1, bw: 0.13, bc: -0.03, cejaA: 0.3 * tramo(s, TB, TB + 0.1) }, p); F.pow(0, s, TB, [-0.05, 1.8, -1.0], 1.8, 0.34); F.chispas(s, TB, [0, 1.75, 0.6], 1.5, 26); F.chispas(s, TH + 0.04, [0, 1.8, 0.5], 1.9, 22); F.humo(s, TH + 0.04, [-0.75, 0.12, 0.9], 0.5, 6); F.humo(s, TH + 0.04, [0.75, 0.12, 0.7], 0.5, 6); X.halo({ x: 0.05, y: 1.54, z: 0.35, esc: 0.7, op: 0.9 * imp(s, TB + 0.05, 7), color: 0xffffff });
  } else {
    const a = s - TV, lleg = sale(tramo(a, 0, 0.42)), mira = tramo(s, TI - 0.12, TI + 0.05), of = tramo(s, TI + 0.12, TI + 0.3);
    camara(W, via(s, [[TV, [0.55, 1.42, 5.2], [0.28, 1.3, 0]], [TI - 0.1, [0.42, 1.4, 4.8], [0.28, 1.3, 0], 'r'], [TI + 0.12, [0.5, 1.24, 4.05], [0.3, 1.2, 0], 'g'], [D + 0.1, [0.56, 1.22, 3.8], [0.32, 1.18, 0], 'r']]), sacude(s, [[TI, 0.03]]));
    enTecho(L, 0, { x: -0.3, ry: -0.86, abre: 0.7, mx: 0.8, my: 0, bw: 0.13, bc: 0.02, pegEsc: 1.45 }, GL(s, J(LC.aire, LM.arriba, { t, inf: 1.12, giro: 0.1, lado: 0.12 * Math.sin(s * 5) * (1 - of), esc: 0.95 }), [[TV + 0.4, 0.16, J(LC.chulo, LM.barbi, { lado: 0.1 })], [TI - 0.3, 0.14, J(LC.aire, LM.tada)], [TI + 0.12, 0.16, J(LC.ofendido, LM.cad, { inf: 0.92, mx: 0.8, my: 0.6, lado: -0.08 })]]));
    const x = lerp(2.4, 0.98, lleg), v = L.vecina({ x, z: 0.82, y: 0.05 * Math.abs(Math.sin(a * 16)) * (1 - lleg), ry: lerp(-0.7, -0.95, mira), esc: 0.98, abre: 1.1, cejaA: lerp(0.4, 1, mira), bw: 0.12, bu: 0.05 * mira, bd: 0.09 * mira, bc: 0, mx: -0.5, my: lerp(-0.7, 0.05, mira), cab: [lerp(-0.16, 0.05, mira), 0, 0.06], mi: [0.16, lerp(1.12, 1.0, mira), 0.42], di: [0, lerp(0.35, 0.05, mira), 1], pi: [-1, 0, 0], ci: [1, -0.7, 0], fi: 0.9, incl: 0.08 * mira }); const P = v.punto('mi'), Q = mira < 0.5 ? L.LAZ.punto([0, 0, 0.2]) : L.COC[0].g.localToWorld(new X.T.Vector3(0.75, 1.22, 0.1)).toArray(); G.linterna({ P, D: [Q[0] - P[0], Q[1] - P[1], Q[2] - P[2]], esc: 1.1, haz: 1, largo: Math.hypot(Q[0] - P[0], Q[1] - P[1], Q[2] - P[2]) - 0.1, abre: 0.7 }); X.halo({ x: Q[0], y: Q[1], z: Q[2] + 0.12, esc: 0.9, op: lerp(0.45, 0.12, mira), color: 0xffeebd }); F.humo(s, TV + 0.02, [2.0, 0.1, 0.8], 0.6, 10);
  }
};

// 1 · «$10,000» macizo: el lazo lo presenta como si fuera su precio · la caja de recibos, fuera de una patada.
const E1 = function (t, s, e, W, X, F) {
  const G = W.G, L = W.L, J = G.junta, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, TN = R[0].ini + 0.14, TK = M[0] - 0.05, TP = M[1];
  X.sombra(3.4, 0, 1.2, 0); L.luzNieve({ cal: [1.0 + 2 * imp(s, TN, 5), 0.4, 2.2, 2.4, 0xffd08a] }); L.entrada({ t }); NIEVA(X, t);
  if (s < TK) {
    camara(W, via(s, [[0, [-0.35, 1.34, 4.7], [0, 1.26, 0]], [TN - 0.05, [-0.2, 1.32, 4.4], [0, 1.24, 0], 'r'], [TN + 0.1, [0, 1.26, 4.2], [0, 1.2, 0], 'g'], [TK, [0.18, 1.24, 3.9], [0, 1.18, 0], 'r']]), sacude(s, [[TN, 0.11]]));
    const q = imp(s, TN, 7); L.lazo(GL(s, J(LC.chulo, LM.cad, { t, y: 0, z: 0.3, inf: 1.1, esc: 1 }), [[TN - 0.12, 0.12, J(LC.aire, LM.arriba, { inf: 1.2, my: -0.6 }), 'g'], [TN + 0.7, 0.2, J(LC.chulo, LM.barbi, { lado: 0.1 })]])); L.coche(0, { x: 0.1, z: -1.5, ry: 0.35, abre: 0.6, mx: -0.3, my: -0.1, bote: 0.03 * q });
    X.cae('tope', '$10,000', s, TN, { px: 540, py: 735, d: 1.9, alto: 215, max: 960 }); F.pow(1, s, TN, [0, 1.75, -0.6], 1.7, 0.32); G.billetes(s, TN, { n: 80, raf: 0.5, P: [0, 1.4, -0.4], aP: [0.9, 0.2, 0.2], V: [0, 3.4, 0.8], aV: [1.8, 1.4, 0.8], g: 5, suelo: 0.02, dura: 3, sem: 3 }); F.confeti(s, TN, [0, 1.7, 0.5], 0.9, 70, 2.4);
  } else {
    const v = tramo(s, TP, TP + 0.6), pat = imp(s, TP, 6);
    camara(W, via(s, [[TK, [0.4, 1.2, 4.4], [0.1, 0.94, 0]], [TP - 0.04, [0.28, 1.16, 4.1], [0.06, 0.94, 0], 'r'], [TP + 0.12, [0.1, 1.12, 3.8], [0.0, 0.92, 0], 'g'], [D + 0.1, [-0.06, 1.1, 3.5], [-0.04, 0.9, 0], 'r']]), sacude(s, [[TP, 0.08]]));
    L.coche(0, { x: -0.1, z: -1.6, ry: 0.4, abre: 0.9, mx: 0.4 }); const pie = tramo(s, TP - 0.14, TP); L.lazo(GL(s, J(LC.ofendido, LM.cad, { t, x: -0.38, z: 0.2, esc: 0.95, inf: 1.05, mx: 0.7, my: 0.4 }), [[TP - 0.22, 0.12, { lado: 0.16, ti: [0.05, 0.12, -0.3, 0.6] }, 'g'], [TP - 0.08, 0.08, J(LC.aire, LM.tada, { lado: -0.14, ti: [0.42, 0.5, 0.42, -0.7] }), 'g'], [TP + 0.3, 0.2, J(LC.chulo, LM.cad, { lado: 0.04, ti: [0.12, 0, 0.03, 0] })]]));
    L.cajaR({ x: 0.52 + 3.4 * v, y: 0.02 + 2.6 * v - 2.2 * v * v, z: 0.42 - 0.5 * v, rz: -7 * v, ry: -0.3 + 5 * v, aplasta: 1 - 0.2 * pat }); F.pow(2, s, TP, [0.62, 0.45, 0.2], 0.8, 0.3); F.chispas(s, TP, [0.55, 0.4, 0.6], 0.9, 16);
    for (let i = 0; i < 18; i++) { const a = s - TP; if (a < 0 || a > 1.6) continue; const r = (k) => X.azarDe(i + 90, k); G.trozo(i, { x: 0.5 + a * (0.6 + 2.6 * r(1)), y: Math.max(0.03, 0.5 + a * (1.6 + 2.4 * r(2)) - 2.6 * a * a), z: 0.3 + 1.2 * a * (r(3) - 0.3), rx: a * 9 + i, ry: a * 7 * r(4), rz: a * 6, esc: 1.3 + r(5) }); }
  }
};

// 2 · «But the car»: el foco se va del lazo al coche y él se queda a oscuras · NEW, PERSONAL USE · dos fábricas, dos coches iguales: YES y NO; al lazo se le va el aire y sale volando.
const E2 = function (t, s, e, W, X, F) {
  const G = W.G, L = W.L, J = G.junta, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, TF = M[0] + 0.1, TA = M[3] - 0.05, TY = R[2].ini + 1.0, TN = M[4] + 0.1, TS = M[5];
  X.sombra(3.4, 0, 1.2, 0);
  if (s < TA) {
    const u = suave(tramo(s, TF, TF + 0.22)), n = imp(s, R[0].ini + 0.05, 7), p = imp(s, R[1].ini + 0.05, 7);
    X.luz({ hemi: 0.3, sol: 0.18, contra: 0.5, solC: 0x9ab4ff, fondo: 0x070b1c, suelo: 0x141d38, cal: [2.6, lerp(0, 0.1, u), lerp(2.1, 0.8, u), 2.4, 0xfff0c8], col: [0.5, -1.6, 1.4, 1.6, 0x6a8cff], foco: [0.6, 0, 0.4, 0xfff0c8] }); G.sala({ t, pared: 0x27306a, zocalo: 0x161c44, ventanas: false, lamparas: false });
    camara(W, via(s, [[0, [0.1, 1.5, 4.5], [0, 1.5, 0]], [TF, [0.06, 1.48, 4.35], [0, 1.48, 0], 'r'], [TF + 0.26, [0, 1.15, 4.75], [0, 1.07, 0], 'g'], [R[0].ini, [-0.02, 1.14, 4.6], [0, 1.06, 0], 'r'], [TA, [-0.2, 1.12, 4.2], [0, 1.03, 0], 'r']]), sacude(s, [[R[0].ini + 0.05, 0.05], [R[1].ini + 0.05, 0.05]]));
    const fo = [0, lerp(1.6, 0.5, u), lerp(0.2, 0.9, u)]; L.foco({ P: [0.9, 4.4, 2.6], a: fo, r: lerp(0.95, 1.15, u) });
    enTecho(L, 0, { ry: -0.16, abre: lerp(0.5, 1.2, u), ojoG: 1 + 0.12 * u, cejaA: u, bw: 0.17, bu: 0, bd: 0.07 * u, bc: 0.07 * u + 0.01, bt: 0.4 * u, my: -0.1, aplasta: 1 - 0.05 * n - 0.05 * p, bote: 0.04 * (n + p) }, GL(s, J(LC.aire, LM.arriba, { t, inf: 1.12, esc: 1 }), [[TF + 0.04, 0.14, J(G.CA.glup, LM.cad, { inf: 1, my: 0.7, bo: 0.014 }), 'g'], [TF + 0.4, 0.4, J(LC.hundido, LM.cae, { inf: 0.72, cae: 0.24, my: 0.7 })], [R[1].ini, 0.3, { inf: 0.62, cae: 0.32 }]]));
    F.chispas(s, R[0].ini + 0.05, [0.2, 1.0, 1.4], 1.2, 20); F.chispas(s, R[1].ini + 0.05, [-0.2, 1.0, 1.4], 1.2, 20);
  } else {
    const sal = (k, T) => suave(tramo(s, T, T + 0.75)), a0 = sal(0, TA + 0.02), a1 = sal(1, TA + 0.12), TV = TN + 0.18, vu = tramo(s, TV, TV + 1.15), en1 = tramo(s, TN - 0.34, TN - 0.06);
    G.luzSala({ hemi: 0.68, sol: 1.15, cal: [1.1, 0, 2.0, 2.6, 0xffd08a], col: s > TN ? [1.4, 1.3, 1.2, 1.6, 0xff3a2a] : [1.0 * tramo(s, TY - 0.1, TY), -1.3, 1.2, 1.6, 0x37ff8a] }); G.sala({ t, pared: 0x2f4a8a, zocalo: 0x1c2c5c, ventanas: false, lamparas: false });
    camara(W, via(s, [[TA, [0, 1.8, 6.5], [0, 1.22, 0]], [TY - 0.2, [-0.14, 1.7, 5.9], [-0.08, 1.14, 0], 'r'], [TY + 0.1, [-0.62, 1.6, 5.2], [-0.44, 1.07, 0], 'g'], [TN - 0.3, [-0.54, 1.6, 5.1], [-0.4, 1.07, 0], 'r'], [TN + 0.06, [0.58, 1.6, 5.2], [0.44, 1.08, 0], 'g'], [TN + 0.8, [0.16, 1.74, 6.7], [0.07, 1.2, 0]], [D + 0.1, [-0.02, 1.7, 6.42], [-0.02, 1.16, 0], 'r']]), sacude(s, [[TY, 0.05], [TN, 0.07]]));
    [[0, -1.0, a0], [1, 1.0, a1]].forEach(([k, x, u]) => { L.fabrica(k, { x, z: -0.75, t, esc: 0.98 }); L.cintaF(k, { x, z: -0.6, av: -1.5 * u }); }); const cz = (u) => -1.1 + 1.75 * u, no = s > TN;
    L.coche(0, { x: -1.0, y: 0.15, z: cz(a0), esc: 0.43, rueda: -4 * a0, abre: s > TY ? 1.1 : 0.9, bw: 0.17, bd: s > TY ? 0.09 : 0, bt: 0.4, bc: 0.06, cejaA: s > TY ? 0.7 : 0, bote: s > TY && s < TY + 0.7 ? 0.12 * Math.abs(Math.sin((s - TY) * 12)) : 0, mat: 0 }); L.coche(1, { x: 1.0, y: 0.15, z: cz(a1), esc: 0.43, rueda: -4 * a1, ...(no ? { abre: 0.9, enf: -0.6, cejaT: -1, cejaA: 0.4, bw: 0.12, bc: -0.08, my: 0.3 } : { abre: 0.9, bw: 0.15, bc: 0.05 }) });
    const h0 = 0.15 + 1.665 * 0.43, S0 = [-1.0, h0 - 0.08, cz(a0) - 0.05], S1 = [1.0, h0 - 0.08, cz(a1) - 0.05]; let P = arco3(S0, S1, en1, 0.6), p = GL(s, J(LC.hundido, LM.cad, SENTADO, { t, esc: 0.44, inf: 0.66, cae: 0.28 }), [[TY - 0.05, 0.14, J(LC.aire, LM.arriba, { inf: 1.05, cae: 0 }), 'g'], [TN - 0.36, 0.1, J(LC.chulo, LM.tada)], [TN, 0.1, J(G.CA.susto, LM.cara, { inf: 1.0 }), 'g']]);
    if (vu > 0) { const w = 1 - Math.pow(1 - vu, 1.6), an = w * 15; P = [1.0 - 1.0 * w + 0.95 * Math.sin(an) * (1 - 0.7 * w), h0 + 0.95 * Math.sin(w * PI3) + 0.35 * Math.sin(an * 1.3) * (1 - w) + (0.02 - h0) * w * w, 0.75 + 0.42 * w + 0.4 * Math.cos(an) * (1 - w)]; p = Object.assign({}, p, J(G.CA.susto, LM.arriba), { inf: lerp(1.0, 0.12, w), cae: 0.75 * w, gris: 0.55 * w, late: 8 * (1 - w), rz: -an * 1.1 * (1 - tramo(vu, 0.86, 1)), viento: 1 - w, esc: lerp(0.44, 0.62, w) }); if (vu >= 1) p = Object.assign(p, J(LC.hundido, LM.cae), { inf: 0.12, cae: 0.75, gris: 0.55, rz: 0, late: 0, viento: 0, lado: 0.12 }); for (let i = 1; i < 6; i++) { const b = tramo(s - i * 0.035, TV, TV + 1.15), c = 1 - Math.pow(1 - b, 1.6), d = c * 15; if (b > 0 && b < 1) X.halo({ x: 1.0 - c + 0.95 * Math.sin(d) * (1 - 0.7 * c), y: h0 + 0.3 + 0.95 * Math.sin(c * PI3) + 0.35 * Math.sin(d * 1.3) * (1 - c) + (0.02 - h0) * c * c, z: 0.6 + 0.42 * c + 0.4 * Math.cos(d) * (1 - c), esc: 0.42 - 0.05 * i, op: 0.3 - 0.045 * i, color: 0xffffff }); } }
    const rs = (T) => rebote(tramo(s, T, T + 0.28)) + 0.001; if (s > TY) G.letrero('si', ['YES'], { x: -1.0, y: 1.92, z: 0.14, rz: 0.08 + 0.06 * Math.sin((s - TY) * 22) * imp(s, TY, 5), esc: rs(TY) }, { w: 0.98, h: 0.48, fondo: '#16a34a', borde: '#ffffff', canto: 0x0b5c2a }); if (no) G.letrero('no', ['NO'], { x: 1.0, y: 1.92, z: 0.14, rz: -0.07 + 0.06 * Math.sin((s - TN) * 22) * imp(s, TN, 5), esc: rs(TN) }, { w: 0.8, h: 0.48, fondo: '#dc2626', borde: '#ffffff', canto: 0x6d0a0a });
    L.lazo(Object.assign(p, { x: P[0], y: P[1], z: P[2] })); F.chispas(s, TY, [-1.0, 1.0, 1.1], 0.8, 14); F.humo(s, TV, [1.0, 1.0, 0.8], 0.6, 10); if (no) X.pon(F.gota(2), { x: 1.17, y: 0.52 - 0.2 * ((s * 1.4) % 1), z: cz(a1) + 0.78, esc: 0.9 * (1 - (s * 1.4) % 1) });
  }
};

// 3 · La pegatina gigante: la vecina alumbra la línea que importa y el lazo, medio desinflado, busca su nombre · el ordenador: teclea el VIN a dos manos y sale «U.S.A. ✓».
const E3 = function (t, s, e, W, X, F) {
  const G = W.G, L = W.L, J = G.junta, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, TS = R[0].ini + 0.12, TV = M[1] - 0.05, TO = M[2] - 0.08;
  X.sombra(3.4, 0, 1.2, 0);
  if (s < TV) {
    const cae = tramo(s, 0, 0.2), ba = suave(tramo(s, TS - 0.05, TS + 0.35)), fx = lerp(-0.55, 0.5, ba), y = 1.15 + 3 * (1 - cae * cae);
    camara(W, via(s, [[0, [0.34, 1.42, 5.6], [0.02, 1.5, 0]], [0.22, [0.28, 1.4, 5.4], [0.02, 1.48, 0], 'r'], [TS + 0.1, [0.06, 1.3, 4.7], [0.02, 1.38, 0], 'g'], [TV, [-0.08, 1.26, 4.35], [0.02, 1.32, 0], 'r']]), sacude(s, [[0.2, 0.1]])); G.luzSala({ hemi: 0.6, sol: 0.95, cal: [1.5, fx, 1.0, 1.2, 0xfff0c0], col: [0.8, -1.4, 1.4, 1.4, 0x9a6bff] }); G.sala({ t, pared: 0x6a2f8c, zocalo: 0x43195f, ventanas: false, lamparas: false });
    L.pegatina({ x: 0, y, z: 0, rz: 0.02 * Math.sin((s - 0.2) * 22) * imp(s, 0.2, 6), rx: -0.03 }); F.humo(s, 0.2, [0, 0.2, 0.3], 1, 14); X.halo({ x: fx, y: 0.86, z: 0.12, esc: 1.0, op: 0.12, color: 0xffeebd }); const v = L.vecina({ x: 1.0, z: 0.75, ry: -0.6, abre: 1.05, bw: 0.14, bd: 0.06, bc: 0.05, mx: -0.6, my: 0.1, cejaA: 0.7, mi: [0.1, 1.08, 0.42], di: [0, 0.05, 1], fi: 0.9, pi: [-1, 0, 0], esc: 0.92 }), P = v.punto('mi'); G.linterna({ P, D: [fx - P[0], 0.86 - P[1], 0.1 - P[2]], esc: 1.05, haz: 0.42, largo: Math.hypot(fx - P[0], 0.86 - P[1], 0.1 - P[2]), abre: 0.55 });
    L.lazo(GL(s, J(LC.hundido, LM.cad, { t, x: -0.72, y: 0.0, z: 0.8, esc: 0.62, inf: 0.3, cae: 0.6, gris: 0.3, giro: 0.5, mx: 0.6, my: -0.5 }), [[TS + 0.1, 0.2, J(G.CA.ahh, LM.arriba, { inf: 0.5, cae: 0.35, my: -0.6, mx: 0.5, gris: 0.2 })]]));
  } else {
    const a = s - TV, n = 17 * tramo(s, TV + 0.12, TO - 0.12), ok = s > TO, q = imp(s, TO, 6), tec = !ok && s > TV + 0.1;
    camara(W, via(s, [[TV, [0.45, 1.9, 4.3], [0.02, 1.32, 0]], [TO - 0.12, [0.2, 1.8, 3.75], [0, 1.32, 0], 'r'], [TO + 0.12, [0.04, 1.62, 4.75], [0, 1.5, 0], 'g'], [D + 0.1, [-0.14, 1.6, 4.35], [0, 1.5, 0], 'r']]), sacude(s, [[TO, 0.05]])); G.luzSala({ hemi: 0.66, sol: 1.05, cal: [1.0 + 1.5 * q, 0, 1.6, 1.8, ok ? 0x7dffb0 : 0xffd08a] }); G.sala({ t, pared: 0x1b6470, zocalo: 0x123f4b, ventanas: false, lamparas: false }); L.ordenador({ t, n, listo: ok ? 1 : 0, pulsa: tec ? s * 16 : null, y: 0.12 });
    const ca = tramo(s, TO - 0.16, TO + 0.02); if (s > TO - 0.16) L.lazo(GL(s, J(LC.aire, LM.arriba, SENTADO, { t, y: lerp(3.6, 1.85, ca * ca), z: 0.04, esc: 0.66, inf: 0.9, aplasta: 1.12 }), [[TO + 0.02, 0.07, { aplasta: 0.74 }], [TO + 0.09, 0.2, { aplasta: 1, inf: 0.95 }, 'b'], [TO + 0.5, 0.2, J(LC.chulo, LM.cad, { inf: 0.88, cae: 0.04, lado: 0.06 })]]));
    if (s < TO + 0.24) [-1, 1].forEach((k, i) => L.manoT(i, { x: k * (0.42 + 0.7 * tramo(s, TO, TO + 0.2)) + 0.14 * Math.sin(s * 7 + i * 2), y: 0.62 - 0.7 * tramo(s, TO, TO + 0.2) + (tec ? 0.07 * Math.abs(Math.sin(s * 25 + i * 1.6)) : 0.04), z: 0.98 + 0.08 * Math.sin(s * 9 + i), k, puno: tec ? 0.25 + 0.3 * Math.abs(Math.sin(s * 25 + i * 1.6)) : 0.1, ok: 0 })); F.chispas(s, TO, [0, 1.35, 0.4], 1.2, 22); F.humo(s, TO + 0.02, [0, 2.04, 0.1], 0.6, 10); F.confeti(s, TO, [0, 1.3, 0.5], 0.7, 50, 2);
  }
};

// 4 · Dos portazos en la cara (LEASE, USED) y el medidor de ingresos: cuanto más sube, más encoge.
const E4 = function (t, s, e, W, X, F) {
  const G = W.G, L = W.L, J = G.junta, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, P0 = R[0].fin + 0.02, P1 = R[1].fin + 0.02, T2 = M[1] - 0.05, TM = M[2] - 0.05, TS = R[2].ini, TC = R[3].ini + 0.1;
  X.sombra(3.4, 0, 1.2, 0);
  if (s < TM) {
    const k = s < T2 ? 0 : 1, T0 = k ? T2 : 0, TP = k ? P1 : P0, x0 = k ? 0.85 : -0.85, ce = Math.pow(tramo(s, TP - 0.12, TP), 2), ap = tramo(s, TP, TP + 0.03), q = imp(s, TP, 5), an = tramo(s, T0, TP - 0.05);
    camara(W, via(s, k ? [[T2, [1.3, 1.42, 5.6], [0.85, 1.28, 0]], [P1 - 0.05, [1.1, 1.38, 5.15], [0.85, 1.27, 0], 'r'], [P1 + 0.1, [0.85, 1.3, 4.8], [0.85, 1.24, 0], 'g'], [TM, [0.7, 1.28, 4.6], [0.85, 1.22, 0], 'r']] : [[0, [-0.4, 1.42, 5.8], [-0.85, 1.28, 0]], [P0 - 0.05, [-0.6, 1.38, 5.2], [-0.85, 1.27, 0], 'r'], [P0 + 0.1, [-0.85, 1.3, 4.8], [-0.85, 1.24, 0], 'g'], [T2, [-1.0, 1.28, 4.6], [-0.85, 1.22, 0], 'r']]), sacude(s, [[P0, 0.14], [P1, 0.14]]));
    G.luzSala({ hemi: 0.64, sol: 1.05, cal: [1.1, x0, 1.8, 1.8, 0xffd08a], col: [2.2 * q, x0, 1.4, 1.4, 0xff3a2a] }); G.sala({ t, pared: 0x8a3a5a, zocalo: 0x5a2038, ventanas: false, lamparas: false }); L.puerta(0, { x: -0.85, z: -0.7, esc: 0.9, abre: k ? 0 : 1 - ce, rz: 0.012 * Math.sin(s * 60) * (k ? 0 : q) }); L.puerta(1, { x: 0.85, z: -0.7, esc: 0.9, abre: k ? 1 - ce : 1, rz: 0.012 * Math.sin(s * 60) * (k ? q : 0) });
    const z = lerp(1.1, -0.38, suave(an)), inf = k ? 0.55 : 0.75; if (ap <= 0) L.lazo(J(k ? LC.chulo : LC.aire, LM.tada, G.pasos(s * 17, 0.16), { t, x: x0 + (k ? 0.5 : 0.5) * (1 - suave(an)), z, y: 0.03 * Math.abs(Math.sin(s * 17)), giro: PI3 + 0.35 * (1 - an), esc: 0.8, inf, cae: 0.1 + 0.1 * k })); else { L.lazo(J(G.CA.aprieta, LM.arriba, { t, x: x0, z: -0.3 + 0.25 * tramo(s, TP + 0.2, TP + 0.6), y: 0, esc: 0.8, inf: inf - 0.15, cae: 0.2 + 0.25 * tramo(s, TP + 0.15, TP + 0.5), giro: 0, late: 6 * q, biz: 1, ...(s > TP + 0.3 ? J(LC.hundido, LM.cae, { abre: 0.8, biz: 1 }) : {}) })); L.LAZ.g.scale.z *= 1 - 0.72 * (1 - tramo(s, TP + 0.16, TP + 0.42)); }
    F.pow(k, s, TP, [x0, 1.05, -0.45], 1.35, 0.32); F.chispas(s, TP, [x0, 1.1, 0.4], 1.2, 22); if (s > TP + 0.15) [0, 1, 2].forEach(i => { const a = s * 5 + i * 2.1; F.chispas(s, s - 0.18, [x0 + 0.42 * Math.cos(a), 1.35 + 0.05 * Math.sin(a * 2), 0.1 + 0.3 * Math.sin(a)], 0.0001, 0); });
  } else {
    const u = tramo(s, TM + 0.15, TC), ni = 0.3 + 0.22 * suave(tramo(s, TM, TS)) + 0.42 * suave(tramo(s, TS, D - 0.35)), enc = suave(tramo(s, TS + 0.05, D - 0.3)), es = lerp(0.95, 0.26, enc), sal = Math.floor((s - TS) * 7), pul = s > TS ? 0.05 * Math.abs(Math.sin((s - TS) * 7 * PI3)) : 0;
    camara(W, via(s, [[TM, [-0.3, 1.45, 5.3], [0.02, 1.36, 0]], [TS, [-0.16, 1.42, 5.0], [0.02, 1.32, 0], 'r'], [D - 0.3, [0.1, 0.92, 3.8], [0.12, 0.76, 0]], [D + 0.1, [0.13, 0.88, 3.65], [0.14, 0.73, 0], 'r']]), sacude(s, [[TC, 0.05]])); G.luzSala({ hemi: 0.64, sol: 1.05, cal: [1.1, 0, 1.8, 2.0, 0xffd08a], col: [1.6 * tramo(s, TS, TS + 0.2) * (0.6 + 0.4 * Math.sin(s * 12)), 0.7, 1.4, 1.2, 0xff3a2a] }); G.sala({ t, pared: 0x2f6a4a, zocalo: 0x1a4430, ventanas: false, lamparas: false });
    L.medidor({ x: 0.46, z: 0.05, esc: 0.92, nivel: ni }); L.lazo(J(s < TS ? LC.chulo : G.CA.susto, s < TS ? LM.cad : LM.cara, { t, x: lerp(-0.44, -0.34, enc), z: 0.2, esc: es * (1 + pul), inf: lerp(0.8, 0.5, enc), cae: 0.15 + 0.2 * enc, mx: 0.7, my: s < TS ? 0 : -0.2, late: 3 * enc })); for (let i = 0; i < 3; i++) F.humo(s, TS + 0.3 + i * 0.5, [-0.44, 0.5 * es + 0.1, 0.4], 0.35, 6);
  }
};

// 5 · La vecina le da a la bomba; se hincha, sale volando, da una vuelta y cae en el techo del coche: el fotograma 0.
const E5 = function (t, s, e, W, X, F) {
  const G = W.G, L = W.L, J = G.junta, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, TV = Math.max(1.25, R[0].ini - 0.1), TA = TV + 0.95, TP = TA + 0.32;
  X.sombra(3.4, 0, 1.2, 0); L.luzNieve({ cal: [1.0 + 2 * imp(s, TA, 5), 0.8, 2.4, 2.6, 0xffc08a] }); L.entrada({ t }); NIEVA(X, t);
  if (s < TV) {
    const n = 3, f = (s - 0.05) / (TV - 0.15) * n, b = Math.floor(Math.max(0, f)), fr = f - b, sube = f < 0 ? 1 : fr < 0.45 ? 1 - suave(fr / 0.45) : suave((fr - 0.45) / 0.55), h = Math.min(n, b + suave(Math.min(1, Math.max(0, fr) / 0.45))) / n, inf = lerp(0.25, 1.25, h), es = lerp(0.42, 0.98, h);
    camara(W, via(s, [[0, [0.34, 1.22, 4.2], [0.2, 0.95, 0]], [TV, [0.12, 1.34, 4.7], [0.12, 1.12, 0], 'r']]), sacude(s, [[0.05 + 0.2 * (TV - 0.15) / 3, 0.02], [0.05 + 1.2 * (TV - 0.15) / 3, 0.03], [0.05 + 2.2 * (TV - 0.15) / 3, 0.05]])); L.coche(0, { x: -0.15, z: -1.3, ry: 0.3, esc: 0.8, abre: 1, my: -0.2, mx: 0.2, cejaA: 0.5 * h });
    const P = [-0.36, 0, 0.25]; L.lazo(J(h < 0.4 ? LC.hundido : h < 0.75 ? G.CA.ahh : LC.aire, h < 0.75 ? LM.cad : LM.arriba, { t, x: P[0], z: P[2], esc: es * (1 + 0.05 * imp(fr, 0.2, 5)), inf, cae: lerp(0.65, 0, h), gris: lerp(0.4, 0, h), late: 4 })); L.bomba({ x: 0.8, z: 0.35, sube, a: [P[0] + 0.12 * es, 0.62 * es, P[2] - 0.2] }); const yA = L.BOM.asa(sube)[1];
    L.vecina({ x: 0.84, z: 0.02, y: 0, ry: -0.12, incl: 0.34 * (1 - sube) + 0.06, abre: 0.9, bw: 0.16, bd: 0.05, bt: 0.8, bc: 0.02, prieto: sube < 0.4 ? 1 : 0, cejaT: 0.5, mx: -0.6, mi: [0.12, yA, 0.34], md: [-0.16, yA, 0.34], ci: [1, 0.2, -0.3], cd: [-1, 0.2, -0.3], di: [-0.5, -0.4, 0.6], dd: [0.5, -0.4, 0.6], pi: [0, -1, 0.2], pd: [0, -1, 0.2], fi: 0.85, fd: 0.85, cab: [0.1, -0.1, 0] });
  } else {
    const v = tramo(s, TV, TA), w = suave(v), post = s >= TA, q = imp(s, TA, 6), bo = -0.07 * q * Math.abs(Math.cos((s - TA) * 20)), cz = { esc: 0.74, ry: -0.24, bote: bo, abre: post ? lerp(1.2, 0.75, tramo(s, TA + 0.3, TA + 0.6)) : 1.1, my: post ? -0.4 : -0.9, mx: 0.1, bw: 0.13, bc: post ? -0.03 : 0, bd: post ? 0 : 0.05, cejaA: post ? 0 : 0.6 };
    camara(W, via(s, [[TV, [0.6, 1.56, 5.6], [0.06, 1.7, 0]], [TA, [0.46, 1.52, 5.05], [0.03, 1.57, 0], 'r'], [TA + 0.16, [0.4, 1.5, 4.9], [0.02, 1.54, 0], 'g'], [D, [0.34, 1.5, 4.75], [0.02, 1.53, 0], 'r']]), sacude(s, [[TA, 0.09]]));
    if (!post) { L.coche(0, cz); const T0 = L.COC[0].techo(-0.3), PV = (q) => { const c = suave(q); return [T0[0] - 0.45 * (1 - c) + 0.6 * Math.sin(c * 2 * PI3) * (1 - 0.5 * c), lerp(0.3, T0[1] - 0.25, c) + 1.05 * Math.sin(q * PI3), lerp(1.3, T0[2] + 0.1, c)]; }, P = PV(v); L.lazo(J(LC.aire, LM.tada, { t, x: P[0], y: P[1], z: P[2], esc: 1, inf: 1.2, rz: -w * 4 * PI3, viento: 1 - v, late: 5, cae: 0.35 * Math.sin(s * 26) })); for (let i = 1; i < 7; i++) { const b = tramo(s - i * 0.03, TV, TA), B = PV(b); if (b > 0) X.halo({ x: B[0], y: B[1] + 0.6, z: B[2] - 0.2, esc: 0.8 - 0.08 * i, op: 0.34 - 0.045 * i, color: 0xffd0d6 }); } }
    else enTecho(L, 0, cz, Object.assign(GL(s, J(LC.aire, LM.tada, { inf: 1.25, aplasta: 0.8, esc: 1 }), [[TA + 0.02, 0.2, { aplasta: 1, inf: 1.1 }, 'b'], [TA + 0.5, 0.3, J(LC.chulo, LM.cad, { inf: 1, lado: 0.05 })]]), { t, late: 1 + 4 * q, dy: bo }));
    F.pow(0, s, TA, [-0.05, 1.8, -1.0], 1.7, 0.3); F.confeti(s, TA, [0, 1.8, 0.5], 1, 80, 2.4); F.humo(s, TA, [0, 1.3, 0.3], 0.9, 14); F.chispas(s, TA, [0, 1.75, 0.6], 1.3, 22);
  }
};

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar(); W.F.empieza(); W.V.empieza(); W.G.empieza(); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, W.F); W.G.acaba(); W.V.acaba(); W.F.acaba(); X.cierra();
};

// ——— efectos de sonido ———
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, f: e.fin, p: e.pausa, M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res) })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { const { M, R } = a[0], TV = Math.max(1.35, M[1] - 0.12), TI = R[1].ini; pon(0, 0.0, 'dec-brillo', 0.2, 0.26); pon(0, 0.2, 'abu-infla1', 0.42); pon(0, 0.3, 'pop', 0.5); pon(0, 0.34, 'ott-tachan', 0.24); pon(0, R[0].ini - 0.1, 'abu-tensa', 0.22, R[0].ini + 0.1); pon(0, R[0].ini, 'abu-infla2', 0.44); pon(0, R[0].ini + 0.06, 'jer-boing', 0.2); pon(0, TV + 0.02, 'abu-puntillas', 0.26); pon(0, TV + 0.36, 'jer-interruptor', 0.34); pon(0, TI - 0.12, 'jer-interruptor', 0.36); pon(0, TI + 0.3, 'fsa-pff', 0.2); }
  { const { M, R } = a[1], TN = R[0].ini + 0.14, TK = M[0] - 0.05, TP = M[1]; pon(1, TN, 'dec-golpe', 0.5); pon(1, TN + 0.02, 'ott-tachan', 0.24); pon(1, TN + 0.06, 'dec-monedas-muchas', 0.34, TK + 0.1); pon(1, TK, 'whoosh', 0.2); pon(1, TP, 'hip-plaf', 0.46); pon(1, TP + 0.1, 'fir-hojas', 0.3); }
  { const { M, R } = a[2], TF = M[0] + 0.1, TA = M[3] - 0.05, TY = R[2].ini + 1.0, TN = M[4] + 0.1, TV = TN + 0.18; pon(2, TF, 'dec-apagon', 0.4); pon(2, TF + 0.36, 'jer-desinfla', 0.22); pon(2, R[0].ini + 0.08, 'ding', 0.3); pon(2, R[1].ini + 0.08, 'ding', 0.3); pon(2, TA, 'ayu-cinta', 0.15, TY - 0.1); pon(2, TY, 'abu-sello', 0.46); pon(2, TN - 0.36, 'jer-boing', 0.28); pon(2, TN, 'abu-sello', 0.52); pon(2, TV + 0.02, 'car-globo', 0.4); pon(2, TV + 1.13, 'abu-pof', 0.3); }
  { const { M, R } = a[3], TV = M[1] - 0.05, TO = M[2] - 0.08; pon(3, 0.2, 'ott-cae', 0.52); pon(3, R[0].ini + 0.14, 'dec-brillo', 0.22); for (let i = 0; i < 17; i++) pon(3, TV + 0.12 + (TO - 0.24 - TV) * i / 17, 'ott-tecla' + (1 + i % 3), 0.15 + 0.04 * (i % 2)); pon(3, TO + 0.02, 'abu-pof', 0.28); pon(3, TO + 0.06, 'ding', 0.38); pon(3, TO + 0.1, 'ott-tachan', 0.24); }
  { const { M, R } = a[4], P0 = R[0].fin + 0.02, P1 = R[1].fin + 0.02, TM = M[2] - 0.05, TS = R[2].ini; pon(4, P0, 'hip-portazo', 0.46); pon(4, P0 + 0.32, 'abu-gira', 0.18); pon(4, P1, 'hip-portazo', 0.46); pon(4, P1 + 0.32, 'abu-gira', 0.18); pon(4, TM, 'whoosh', 0.2); pon(4, TS + 0.1, 'gas-llena', 0.22); pon(4, TS + 0.42, 'jer-desinfla', 0.24); }
  { const { R } = a[5], TV = Math.max(1.25, R[0].ini - 0.1), TA = TV + 0.95; [0, 1, 2].forEach(i => pon(5, 0.05 + i * (TV - 0.15) / 3, 'abu-infla' + (i + 1), 0.4)); pon(5, TV, 'jer-vuelo', 0.36); pon(5, TA, 'abu-pof', 0.42); pon(5, TA + 0.02, 'jer-boing', 0.24); pon(5, TA + 0.16, 'ott-tachan', 0.3); pon(5, TA + 0.8, 'ding', 0.24); }
  return g;
};

const pildoras = { 'en-car-red-bow': pildora3d({ slug: 'en-car-red-bow', cuenta: 'en', voz: { ...VOZ_ELEVEN, en: { ...VOZ_ELEVEN.en, tempo: 0.93, pausaMax: 0.45 } },
  T: { en: { titulo: 'The car with the giant red bow', guion: GUION } },
  fijo: () => '<div class="hud i fmt">MONEY, EXPLAINED</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
  cssExtra: CSS, scriptExtra: 'const SIN_TABLERO = 1, PI3 = Math.PI, arco3 = (P, Q, u, h) => [P[0] + (Q[0] - P[0]) * u, P[1] + (Q[1] - P[1]) * u + 4 * h * u * (1 - u), P[2] + (Q[2] - P[2]) * u];\n' + PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + VIV.SCRIPT + '\n' + GEM.SCRIPT + '\n' + LAZ.SCRIPT + '\n' + COMUN + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
  escenas: ESCENAS, tres: TRES, golpes, cola: 1.9, pausas: { 2: { dur: 0.5 }, 3: { dur: 0.45 }, 4: { dur: 0.34 }, 5: { dur: 0.5 } }, corte2d: 'seco', texto: { en: TEXTO } }) };
module.exports = { pildoras, GUION, PALABRAS };
