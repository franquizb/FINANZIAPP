// «WRITE-OFF?» (en-charity-1000 · FinanziApp, EE. UU. · sale el miércoles 30 de diciembre de 2026, 11:00 de Nueva York).
// Protagonista: EL VEINTE, un billete de 20 dólares de diseño inventado. Salta al cubo de la colecta creyendo que ya desgrava, y aparece el inspector: «RECEIPT?». Se queda blanco.
// La prueba del envío: «se lo mandaría a mi madre porque da en la iglesia todos los domingos y cree que eso no cuenta».
//
// Los datos (comprobados el 23-dic-2026 en irs.gov; citas literales en guiones/2026-12-en-charity-1000.md):
//  - IRS, Topic no. 506: «Beginning with tax year 2026, if you do not itemize, you may deduct up to $1,000 ($2,000 if filing jointly) of your cash contributions to certain qualified organizations».
//    «Gifts to individuals are not deductible». «…you must maintain a record of the contribution: a bank record or a written communication from the qualified organization…».
//  - IRS, nota de prensa y Pub. 6196 (10-2026): solo aportaciones en dinero; la ropa y los objetos no valen para esta deducción; se suma a la deducción estándar.
//  - IRS, Pub. 526: «cash» es efectivo, cheque, transferencia, pago por internet o tarjeta; un cheque enviado por correo cuenta el día en que se envía y un cargo en la tarjeta, el día del cargo.
// Es una DEDUCCIÓN: baja la renta que paga impuestos. En ningún sitio se dice que «te devuelven» 1.000 dólares ni que sea la primera vez (hubo una de 300 en 2020 y 2021).
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), VIV = require('./_vivos3d'), TAR = require('./_tarjeta3d'), BIL = require('./_billete3d');

cuadra('con declaración conjunta, el doble', 2 * 1000, 2000);
cuadra('en el tramo del 12 %, lo máximo que se ahorra (texto)', 0.12 * 1000, 120);
cuadra('en el tramo del 22 %, lo máximo que se ahorra (texto)', 0.22 * 1000, 220);
cuadra('del 30 al 31 de diciembre queda un día', (Date.UTC(2026, 11, 31) - Date.UTC(2026, 11, 30)) / 864e5, 1);

const GUION = [
  [0, 'Gave money to *charity* this year? §You can *deduct* up to §*{{$1,000|a thousand dollars}}*. §Even if you §don’t §*itemize*.'],
  [1, '*{{$2,000|Two thousand}}* if you file §*jointly*. §It’s *new* for *{{2026|twenty twenty-six}}*, §and it’s §*on top of* your §*standard deduction*.'],
  [2, '§*Three traps*. §That bag of *old clothes*? §*Doesn’t count*. §It has to be §*money*.'],
  [3, 'The *{{$20|twenty}}* you dropped in a §*bucket*? §*No receipt*, §*no deduction*.'],
  [4, 'Your neighbor’s §*fundraiser page*? §Only if it goes to a §*real charity*.'],
  [5, 'So give by *{{December 31st|December thirty-first}}*, §and §*keep the receipt*.'],
  [6, 'Send this to whoever §*never skips* the §*collection plate*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 80 y 105 palabras', PALABRAS >= 80 && PALABRAS <= 105, true);

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .rt { position: absolute; left: 50%; top: 1392px; padding: 11px 34px 16px; border-radius: 22px; background: rgba(9,14,27,.93); border: 4px solid #ffd23f; color: #fff; font-size: 74px; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; }
  .rt.p { font-size: 54px; } .rt.v { border-color: #2ee07a; } .rt.r { border-color: #ff3b4e; } .rt .a { color: #ffd23f; } .rt .v { color: #4ff09a; }
  .sel { position: absolute; left: 50%; padding: 10px 44px 20px; border: 15px solid #e0102a; border-radius: 26px; background: rgba(255,250,240,.96); color: #e0102a; font-size: 112px; line-height: 1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; }
  .nota { position: absolute; left: 50%; white-space: nowrap; top: 1540px; font: 600 24px/1.34 ${MONO}; color: #e2e8f4; background: rgba(7,11,22,.86); border-radius: 10px; padding: 7px 14px; opacity: 0; }
  .flash { position: absolute; inset: 0; background: radial-gradient(circle at 50% 46%, #fff 0%, #fff3c4 38%, #ffcb45 100%); opacity: 0; }
`;
const CX = 'data-t="translateX(-50%)"';

const ESCENAS = [
  { html: () => `<div class="nota" ${CX}>Tax year 2026 · cash gifts · IRS Topic 506</div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.nota'), s, M[1], e.fin - e.ini); } },
  { html: () => `<div class="rt" ${CX}>Married, <span class="a">filing jointly</span></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.rt'), s, M[0] - 0.12, M[1] - 0.06); } },
  { html: () => `<div class="rt p v" style="top:1446px" ${CX}>Cash · check · card · transfer</div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.rt'), s, M[4] - 0.05, e.fin - e.ini); } },
  { html: () => `<div class="nota" ${CX}>Bank record or note from the charity · IRS Pub. 526</div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.nota'), s, M[1], M[2] - 0.02); } },
  { html: () => `<div class="sel" style="top:742px">NOT A CHARITY</div><div class="nota" ${CX}>Check the name: irs.gov · Tax Exempt Organization Search</div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas; sellazo(el.querySelector('.sel'), s, M[1] - 0.34, M[1] + 0.12, -8); ver(el.querySelector('.nota'), s, M[2] - 0.1, e.fin - e.ini); } },
  { html: () => '', anim: function () {} },
  { html: () => `<div class="flash"></div>`,
    anim: function (s, e, el) { const f = s - (e.fin - e.ini - 0.42); el.querySelector('.flash').style.opacity = f < -0.12 ? 0 : f < 0 ? tramo(f, -0.12, 0) : 1 - tramo(f, 0, 0.16); } }
];

// Lo que comparten las escenas. C0 es la cámara del fotograma 0 y del último.
const POSES = `
const C0 = [[0, 1.17, 5.1], [0, 1.21, 0]], TL = 0.3;
const GRITA = { abre: 1.28, ojoG: 1.24, pup: 0.5, cejaA: 1.4, cejaT: -0.6, bw: 0.17, bu: 0.05, bd: 0.12, bc: -0.01, bt: 0.32, bl: 0.45, bo: 0, bb: 0, rubor: 0.35, prieto: 0, feliz: 0, risa: 0 };
const RIEB = { abre: 1.1, ojoG: 1.08, pup: 1.1, cejaA: 0.8, cejaT: 0, bw: 0.2, bu: 0, bd: 0.12, bc: 0.08, bt: 0.36, bl: 0.45, bo: 0, bb: 0, rubor: 0.7, prieto: 0, feliz: 0, risa: 1 };
const TIESO = { abre: 1.3, ojoG: 1.2, pup: 0.4, cejaA: 1.3, cejaT: -1, bw: 0.09, bu: 0, bd: 0.15, bc: -0.05, bt: 0, bl: 0.25, bo: 0.01, bb: 0, rubor: 0, prieto: 0, feliz: 0, risa: 0 };
const SERIO = { abre: 0.72, ojoG: 1, pup: 0.9, cejaA: 0, cejaT: 0.75, bw: 0.11, bu: 0, bd: 0, bc: -0.02, bt: 0, bl: 0, bo: 0, bb: 0, prieto: 0, feliz: 0, risa: 0 };
const ALZA = { mi: [0.96, 0.9, 0.22], md: [-0.96, 0.9, 0.22], ci: [1, -0.3, 0], cd: [-1, -0.3, 0], di: [0.3, 1, 0.1], dd: [-0.3, 1, 0.1], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 };
const JARRAS = { mi: [0.8, 0.2, 0.14], md: [-0.8, 0.2, 0.14], ci: [1, 0.2, 0], cd: [-1, 0.2, 0], di: [-1, -0.2, 0.2], dd: [1, -0.2, 0.2], pi: [0, -1, 0], pd: [0, -1, 0], fi: 0.6, fd: 0.6 };
const circo = (o) => W3.X.luz(Object.assign({ hemi: 0.95, sol: 1.55, solC: 0xfff2dc, contra: 0.9, fondo: 0x7a0a1c, suelo: 0x7a0a1c, cal: [1.2, 1.8, 2.6, 3.4, 0xffd9a0] }, o || {}));
// el salto al cubo: s < 0, el vuelo de antes (el final del vídeo acaba aquí); s = 0, el primer fotograma; TL, el chapuzón
function SALTO(t, s, W) {
  const X = W.X, D = W.D; circo(); X.sombra(2.4, 0, 1, 0); D.rayos('#e01f3a', '#b20f28', { x: 0, y: 1.3, rz: t * 0.12 }); D.pista('#c8102e', '#e01f3a', '#ffd23f');
  const y = 1.717 - 2.0 * s - 5.2 * s * s, lat = Math.sin(s * 30);
  D.billete(0, Object.assign({}, GRITA, { cen: 1, x: 0.02 * lat, y, z: 0.12, rz: 0.1 + 0.5 * s, ry: -0.06, esc: 1.2, alto: 0.12, estira: lerp(1, 0.6, tramo(s, 0.03, 0.17)), aplasta: 1.03 + 0.14 * tramo(s, 0.05, TL), curva: lerp(0.5, -1.3, tramo(s, 0.03, 0.17)), arco: 0.25 * (1 - tramo(s, 0.03, 0.12)), ola: 1.1, olaF: s * 44, riza: 0.5, mx: 0, my: -0.9, mi: [0.76, 0.86 + 0.07 * Math.sin(s * 48), 0.2], md: [-0.76, 0.88 - 0.07 * Math.sin(s * 48), 0.2], ci: [1, -0.2, 0], cd: [-1, -0.2, 0], di: [0.35, 1, 0], dd: [-0.35, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0, ti: [lerp(0.36, 0.16, tramo(s, 0.02, 0.12)), 0.02, lerp(0.32, 0.06, tramo(s, 0.02, 0.12)), -0.75], td: [-lerp(0.36, 0.16, tramo(s, 0.02, 0.12)), 0.05, lerp(0.3, 0.06, tramo(s, 0.02, 0.12)), -0.75] }));
  D.rayas(s, { n: 18, x: 0, y: 2.5, z: -0.4, an: 2.2, al: 2.4, v: 3.2, l: 0.8, dir: [0, 1] });
  return y;
}
`;

// 0 · a) el salto al cubo → «$1,000 WRITE-OFF» → la paleta «RECEIPT?» y se queda blanco · b) golpe de kárate: rodaja de 1.000 a TAXABLE INCOME · c) «itemize»: la lista, partida en dos
const E0 = function (t, s, e, W, X, F, V, K, D) {
  const M = e.seg[0].marcas, TI = 1.36, TK = M[0] - 0.05, TH = M[1] + 0.04, TL2 = M[2] - 0.05, TJ = M[3] + 0.08, FIN = e.fin - e.ini;
  if (s < TK) {
    camara(W, via(s, [[0, C0[0], C0[1]], [TL, [0.02, 1.08, 4.9], [0, 1.12, 0], 'r'], [TL + 0.3, [0.0, 1.36, 6.2], [0, 1.53, 0], 'g'], [TI - 0.02, [0.05, 1.4, 5.85], [0, 1.52, 0], 'r'], [TI + 0.2, [-0.08, 1.36, 6.0], [0, 1.52, 0], 'g'], [TK, [-0.16, 1.3, 5.5], [-0.02, 1.46, 0], 'r']]), sacude(s, [[TL, 0.12], [TI, 0.1]]));
    let yb = 0;
    if (s < TL) SALTO(t, s, W); else {
      circo(); X.sombra(2.4, 0, 1, 0); D.rayos('#e01f3a', '#b20f28', { x: 0, y: 1.3, rz: t * 0.12 }); D.pista('#c8102e', '#e01f3a', '#ffd23f');
      const v = rebote(tramo(s, TL + 0.04, TL + 0.4)), pa = tramo(s, TI + 0.02, TI + 0.62), cae = rebote(tramo(s, TI, TI + 0.25)); yb = lerp(0.14, 1.0, v) - 0.07 * cae + 0.02 * Math.abs(Math.sin(s * 9)) * (1 - cae);
      const p = D.guion(s, Object.assign({}, RIEB, ALZA, { mx: 0, my: 0.5, mi: [1.12, 0.62, 0.3], md: [-1.12, 0.62, 0.3] }), [[TL + 0.2, 0.12, { my: 0, mx: 0 }], [TI - 0.02, 0.07, Object.assign({}, TIESO, { mx: -0.4, my: 0.9, mi: [0.74, 0.56, 0.3], md: [-0.74, 0.56, 0.3], di: [-0.2, 1, 0.1], dd: [0.2, 1, 0.1] })], [TI + 0.5, 0.1, { mx: 0, my: 0, bw: 0.12, bd: 0.17 }]]);
      Object.assign(p, { x: 0.012 * Math.sin(s * 60) * (s > TI ? 1 : 0), y: yb, z: 0.2, esc: 1.2, alto: 0.01, estira: lerp(0.58, 0.68, v), curva: -1.1, ola: s < TI ? 0.8 : 0.25, olaF: s * 16, lado: s < TI ? 0.07 * Math.sin(s * 13) : 0, pal: pa, aplasta: 1 + 0.16 * imp(s, TL + 0.12, 6) * Math.sin((s - TL) * 26) - 0.12 * imp(s, TI, 7) }); D.billete(0, p); if (s > TI + 0.1) D.suda(D.BIS[0], s, 1, 9);
      // «$1,000 WRITE-OFF» sale del cubo; la paleta lo tira
      const n = rebote(tramo(s, TL + 0.02, TL + 0.3)), n2 = rebote(tramo(s, TL + 0.16, TL + 0.4)), c = Math.max(0, s - TI + 0.03), g = c * c * 5200, la = 0.05 * Math.sin(s * 11);
      if (g < 1700) { X.cifra('mil', '$1,000', { px: 540 + 260 * c, py: lerp(1080, 566, n) + g, d: 6.7, alto: lerp(40, 208, n), max: 960, rz: -c * 2.2, ry: la, mat: X.ORO }); if (s > TL + 0.16) X.cifra('wo', 'WRITE−OFF', { px: 540 - 200 * c, py: lerp(1000, 712, n2) + g * 0.9, d: 6.65, alto: lerp(20, 80, n2), max: 610, rz: c * 2.6, ry: la, mat: D.mBla }); }
      [-1, 1].forEach(l => X.lluvia(s, TL, { n: 34, dur: 0.24, de: [0.42 * l, 1.05, 0.1], abre: [0.16, 0.05, 0.3], v: [1.5 * l, 3.5, 0.5], dv: [0.9, 1.4, 1.1], g: 8.4, suelo: 0, sem: 4 + l, esc: 0.8 })); F.confeti(s, TL + 0.02, [0, 1.1, 0.1], 1.25, 60, 1.6); F.chispas(s, TL, [0, 1.15, 0.5], 1.6, 20); X.onda(0, s, TL, 0, 1.1, 0.7, 2.4, 0xffe08a); X.halo({ x: 0, y: 1.6, z: -0.7, esc: 4.4, op: 0.5 * imp(s, TL, 2.4), color: 0xffd76a });
    }
    // el cubo: mira hacia arriba con miedo, se lo traga y pone cara de «a mí no me mires»
    const bo = imp(s, TL, 6) * Math.cos((s - TL) * 30), cb = F.guion(s, { abre: 1.3, ojoG: 1.2, pup: 0.6, cejaA: 1.5, cejaT: -0.7, mx: 0, my: 1, bw: 0.09, bu: 0.05, bd: 0.09, bc: -0.03, bt: 0, bl: 0.2, rubor: 0.4 }, [[TL, 0.04, { prieto: 1, bw: 0.2, bu: 0.02, bd: 0.03 }], [TL + 0.24, 0.08, { prieto: 0, my: 0.6, bw: 0.17, bd: 0.1, bc: 0.08, bt: 0.4, bl: 0.4, cejaT: 0 }], [TI + 0.06, 0.08, { mx: 0.7, my: 0.7, pup: 0.7, bw: 0.1, bu: 0, bd: 0.02, bc: -0.03, bt: 0, bl: 0, cejaT: -0.8 }]]);
    D.cubo(Object.assign(cb, { x: 0.006 * Math.sin(s * 70) * (s < TL ? 1 : 0), y: 0, z: 0, esc: 1.12, aplasta: 1 - 0.26 * bo, asa: -1.2 + 0.4 * bo, rz: 0.02 * Math.sin(s * 40) * (s < TL ? 1 : 0) }));
    // el inspector y su paleta de jurado
    if (s > TI - 0.2) {
      const u = rebote(tramo(s, TI - 0.16, TI + 0.1)), z = tramo(s, TI, TK), P = [-0.09, lerp(-1.6, 0.99, u), -0.14], I = F.guion(s, Object.assign({}, F.POSE, { abre: 0.62, pup: 0.9, mx: -0.7, my: -0.5, cejaA: 0.2, cejaT: 0.6, bw: 0.13, bc: -0.05, cab: [0.1, -0.4, 0.06] }), [[TI + 0.36, 0.1, { mx: 0.05, my: 0.05, cejaA: 1.2, cejaT: -0.1, cab: [0.02, -0.12, -0.08], bc: 0.05 }]]);
      const ix = 1.06, iy = lerp(-2.4, 0.0, u), iz = 0.12; F.inspector(Object.assign(I, { x: ix, y: iy, z: iz, ry: -0.16, esc: 1.16, md: [(P[0] - ix) / 1.16, (P[1] - iy) / 1.16, -0.2], cd: [-0.3, -1, 0.2], dd: [0, 1, 0], pd: [0.2, 0, 1], fd: 1, mi: [0.3, 1.02, 0.24], ci: [1, -0.4, 0], di: [-1, 0.2, 0.2], pi: [0, 0, -1], fi: 0.7 }));
      const b = imp(s, TI, 6) * Math.sin((s - TI) * 34); D.paleta('RECEIPT?', { x: P[0], y: P[1] - 0.05, z: P[2], esc: 2.18, rz: 0.04 + 0.07 * b, rx: 0.02 }); F.chispas(s, TI, [P[0], P[1] + 1.35, P[2] + 0.3], 1.7, 20);
    }
  } else if (s < TL2) {
    // el kárate
    const L = e.fin; camara(W, via(s, [[TK, [0.5, 1.62, 5.6], [0.05, 1.42, 0]], [TH - 0.12, [0.16, 1.58, 5.05], [0.03, 1.42, 0], 'r'], [TH + 0.05, [0.06, 1.5, 4.85], [0.03, 1.36, 0], 'g'], [TL2, [-0.1, 1.5, 5.15], [0.02, 1.36, 0], 'r']]), sacude(s, [[TH, 0.12]]));
    circo({ fondo: 0x0f2a8f, suelo: 0x0f2a8f }); X.sombra(2.2, 0, 1, 0); D.rayos('#2f6bff', '#1a48d6', { x: 0.1, y: 1.7, rz: -t * 0.1 }); D.pista('#1a48d6', '#2f6bff', '#ffd23f');
    const a = s - TH, g = tramo(s, TH - 0.09, TH), ex = tramo(s, TK + 0.1, TH - 0.12), dd = X.enPantalla(590, 1262, 2.45), u = a > 0 ? sale(tramo(a, 0.02, 0.36)) : 0, ho = a > 0 ? Math.sin(PI * tramo(a, 0.0, 0.4)) : 0;
    const o = { x: 0.34, y: 0.42 + (a > 0 ? 0.03 * Math.abs(Math.sin(a * 30)) * imp(s, TH, 7) : 0), z: 0 }; D.bloque(Object.assign(o, { bx: u * (dd[0] - 0.33 - o.x), by: u * (dd[1] - 0.31 - o.y) + 0.45 * ho, bz: u * (dd[2] - 0.326 - o.z), brz: -0.5 * ho * (1 - u) + 0.03 * Math.sin(s * 6) * u, bry: 0.05 * Math.sin(s * 4) * u }));
    const p = D.guion(s, Object.assign({}, SERIO, { mx: 0, my: -0.3, mi: [0.1, 0.1, 0.44], md: [-0.1, 0.1, 0.44], ci: [1, -0.5, 0.2], cd: [-1, -0.5, 0.2], di: [0, 1, 0], dd: [0, 1, 0], pi: [-1, 0, 0], pd: [1, 0, 0], fi: 0, fd: 0 }), [
      [TK + 0.12, 0.3, { mi: [0.72, 1.32, 0.05], di: [0, 1, 0], pi: [-0.3, 0, 1], ci: [1, 0.2, 0], md: [-0.8, 0.5, 0.35], dd: [-0.4, 1, 0.2], pd: [0, 0, 1], cejaT: 1.1, bw: 0.12, bd: 0.03, bt: 0.8, bo: 0.02, lado: -0.12, mx: 0.35, my: -0.7 }],
      [TH - 0.09, 0.09, { mi: [0.24, 0.0, 0.62], di: [0, -0.7, 1], pi: [-1, 0, 0], ci: [1, 0.6, 0], lado: 0.1, incl: 0.16, bw: 0.17, bu: 0.05, bd: 0.13, bt: 0.4, bl: 0.4, bo: 0, abre: 1.1, cejaT: 1 }, 'l'],
      [TH + 0.26, 0.14, Object.assign({}, RIEB, JARRAS, { lado: 0, incl: 0, mx: 0, my: -0.3 })]]);
    Object.assign(p, { x: 0.1, y: 0.7 + 0.1 * Math.sin(PI * ex) * 0 + 0.24 * Math.sin(PI * tramo(s, TH - 0.34, TH + 0.02)) + 0.03 * Math.abs(Math.sin(s * 8)) * (a > 0.4 ? 1 : 0), z: -0.42, esc: 1.14, cinta: 1, curva: 0.35, ola: 0.7, olaF: s * 11, estira: 1 - 0.06 * ex + 0.1 * g * (a < 0.1 ? 1 : 0), aplasta: 1 + 0.06 * ex - 0.14 * imp(s, TH, 7) }); D.billete(0, p);
    F.golpe(0, s, TH, [0.34, 1.1, 0.5], 0.95); X.onda(1, s, TH, 0.34, 1.0, 0.45, 1.8, 0xfff0b0); F.humo(s, TH, [0.34, 0.5, 0.3], 0.8, 12, [0, 0.3], 0.5); X.halo({ x: dd[0], y: dd[1], z: dd[2] - 0.7, esc: 1.7, op: 0.55 * u, color: 0xffd76a });
    if (a < 0) D.rayas(s, { n: 14, x: 0.7, y: 2.0, z: -0.8, an: 2.2, al: 2.2, v: 1.6 + 3 * ex, l: 0.7, dir: [0, 1] });
  } else {
    // la lista de gastos, de un tajo
    camara(W, via(s, [[TL2, [-0.35, 1.32, 5.3], [0.05, 1.42, 0]], [TJ - 0.06, [-0.1, 1.36, 4.8], [0.03, 1.4, 0], 'r'], [TJ + 0.12, [0.12, 1.4, 5.1], [0.05, 1.4, 0], 'g'], [FIN, [0.24, 1.42, 4.5], [0.12, 1.36, 0], 'r']]), sacude(s, [[TL2 + 0.14, 0.07], [TJ, 0.1]]));
    circo({ fondo: 0x9a3a00, suelo: 0x9a3a00 }); X.sombra(2.4, 0, 1, 0); D.rayos('#ff9a2e', '#f77f14', { x: 0.1, y: 1.4, rz: t * 0.1 }); D.pista('#f77f14', '#ff9a2e', '#fff3c4');
    const ca = tramo(s, TL2 - 0.04, TL2 + 0.14), a = tramo(s, TJ + 0.02, TJ + 0.62); D.lista({ x: 0.02, y: 1.42 + 1.9 * (1 - ca * ca), z: -0.2, esc: 0.98, rz: 0.03 * imp(s, TL2 + 0.14, 6) * Math.sin(s * 40), a, tajo: imp(s, TJ, 7) * (s >= TJ ? 1 : 0), largo: 1 });
    const f = tramo(s, TJ - 0.16, TJ + 0.1), f2 = suave(tramo(s, TJ + 0.14, TJ + 0.36));
    if (f > 0) { const x = f < 1 ? lerp(-1.75, 1.05, f) : lerp(1.05, 0.42, f2), y = f < 1 ? lerp(0.85, 1.95, f) : lerp(1.95, 0.86, f2) + 0.35 * Math.sin(PI * f2), p = D.guion(s, Object.assign({}, SERIO, { bw: 0.16, bu: 0.04, bd: 0.12, bt: 0.4, bl: 0.4, bc: 0, abre: 1.1, mi: [0.98, 0.42, 0.3], di: [1, 0, 0], pi: [0, 0, 1], md: [-0.9, 0.2, 0.1], fd: 0.9, ti: [0.52, 0.18, 0.2, 0], td: [-0.1, 0.02, 0, 0.6] }), [[TJ + 0.24, 0.12, Object.assign({}, RIEB, { guina: 1, ti: [0.27, 0, 0.08, 0], td: [-0.27, 0, 0.08, 0], mi: [0.88, 0.72, 0.3], ci: [1, -0.4, 0], di: [-0.1, 1, 0], pi: [0, 0, 1], fi: 0.85, md: [-0.8, 0.2, 0.14], cd: [-1, 0.2, 0], dd: [1, -0.2, 0.2], pd: [0, -1, 0], fd: 0.6 })]]); Object.assign(p, { cen: 1, x, y, z: 0.75, rz: f < 1 ? 0.42 : 0.42 * (1 - f2), ry: f < 1 ? 0.35 : 0.35 * (1 - f2) - 0.1 * f2, esc: 0.95, cinta: 1, curva: 0.3, ola: 0.8, olaF: s * 14, estira: f < 1 ? 1.1 : 1, aplasta: 1 - 0.12 * imp(s, TJ + 0.36, 8) }); D.billete(0, p); if (f < 1) D.rayas(s, { n: 16, x: x - 0.9, y: y - 0.35, z: 0.3, an: 0.9, al: 1.8, v: 4, l: 0.9, dir: [0.93, 0.36] }); }
    F.chispas(s, TJ, [0.1, 1.45, 0.3], 1.8, 26); X.onda(2, s, TJ, 0.05, 1.42, 0.2, 2.2, 0xffffff); K.estalla(s, TJ + 0.02, [0, 1.45, 0.1], { n: 70, k: 2.4, V: [0, 0.6, 0.8], g: 3, dura: 1.3, sem: 12, esc: 1 }); X.polvo(s, TL2 + 0.14, 0, 0.05, 0, 0.8);
  }
};

// 1 · la boda: 1.000 + 1.000 = 2.000 · «NEW FOR 2026» · y estaban encima de una tarta: la deducción estándar
const E1 = function (t, s, e, W, X, F, V, K, D) {
  const M = e.seg[0].marcas, FIN = e.fin - e.ini, TU = 0.26, TN = M[1] - 0.04, TR = M[2] - 0.04, TO = M[3] + 0.1, TS = M[4], Y = 1.58;
  camara(W, via(s, [[0, [0, 2.0, 3.5], [0, 2.06, 0]], [TU, [0, 2.0, 3.1], [0, 2.05, 0], 'r'], [TN, [0.16, 2.04, 2.9], [0, 2.05, 0], 'r'], [TN + 0.14, [0.1, 2.02, 3.12], [0, 2.04, 0], 'g'], [TR, [-0.08, 2.02, 2.95], [0, 2.03, 0], 'r'], [TR + 0.34, [0.0, 1.5, 6.9], [0, 1.4, 0], 'g'], [FIN, [0.34, 1.6, 6.3], [0.02, 1.36, 0], 'r']]), sacude(s, [[TU, 0.05], [TN, 0.04], [TO, 0.08]]));
  circo({ fondo: 0x6a0f3f, suelo: 0x6a0f3f, sol: 1.45 }); X.sombra(2.4, 0, 1.2, 0); D.rayos('#d92a7a', '#b21660', { x: 0, y: 1.7, rz: t * 0.1 }); X.navidad(t, 0.5);
  const j = imp(s, TO, 6) * Math.cos((s - TO) * 26), sa = Math.sin(PI * tramo(s, TO - 0.3, TO)); D.tarta(Object.assign(F.guion(s, { abre: 1.1, pup: 1.1, mx: 0, my: 0.7, cejaA: 0.8, cejaT: 0, bw: 0.13, bd: 0.06, bc: 0.06 }, [[TO, 0.05, { prieto: 1, bw: 0.17, bd: 0.02 }], [TO + 0.26, 0.08, { prieto: 0, my: 0, bw: 0.18, bd: 0.11, bc: 0.08, risa: 1 }]]), { x: 0, y: 0, z: 0, aplasta: 1 - 0.12 * j * (s > TO ? 1 : 0), late: Math.max(0, Math.sin(PI * tramo(s, TS, TS + 0.3))) * 2 }));
  const u = sale(tramo(s, 0, TU)), ch = imp(s, TU, 7) * Math.cos((s - TU) * 30) * (s >= TU ? 1 : 0), yt = Y + 0.42 * sa - (s > TO ? 0.2 * j * 0.6 : 0), be = tramo(s, TU + 0.05, TU + 0.2) * (1 - tramo(s, TN - 0.1, TN)), Ez = 0.12;
  [[0, -1], [1, 1]].forEach(([i, k]) => {
    const c = k < 0 ? ['mi', 'ci', 'di', 'pi', 'fi', 'md', 'cd', 'dd', 'pd', 'fd'] : ['md', 'cd', 'dd', 'pd', 'fd', 'mi', 'ci', 'di', 'pi', 'fi'], p = D.guion(s, Object.assign({}, RIEB, { mx: -k * 0.9, my: 0, prieto: 0 }), [[TU, 0.05, { prieto: 1 }], [TU + 0.42, 0.08, { prieto: 0, mx: -k * 0.4 }], [TN + 0.02, 0.08, { mx: k * -0.2, my: -0.7, abre: 1.3, pup: 0.7 }], [TN + 0.5, 0.1, { my: 0, mx: 0, abre: 1.1, pup: 1.1 }], [TO, 0.05, { prieto: 1 }], [TO + 0.3, 0.06, { prieto: 0 }]]);
    p[c[0]] = [-k * 0.7, 0.36 + 0.1 * Math.sin(s * 9), 0.3]; p[c[1]] = [-k, -0.8, 0.3]; p[c[2]] = [-k * 0.3, 1, 0.2]; p[c[3]] = [k * 0.3, 0, 1]; p[c[4]] = 0.5; p[c[5]] = [k * 0.95, 0.86 + 0.12 * Math.sin(s * 14 + i), 0.2]; p[c[6]] = [k, -0.3, 0]; p[c[7]] = [k * 0.3, 1, 0]; p[c[8]] = [0, 0, 1]; p[c[9]] = 0;
    Object.assign(p, { x: k * lerp(1.05, 0.37, u) - k * 0.03 * ch, y: yt + 0.02 * Math.abs(Math.sin(s * 8 + i)) * (1 - sa), z: Ez, ry: -k * 0.16, esc: 0.5, lado: -k * (0.05 + 0.06 * be), curva: 0.2, ola: 0.5, olaF: s * 9 + i * 2, aplasta: 1 - 0.12 * ch - (s > TO ? 0.2 * j : 0), copa: i ? 0 : 1, copaY: 0.12 * Math.max(0, ch) + 0.35 * sa, pajarita: i ? 0 : 1, velo: i ? 1 : 0, cor: tramo(s, TU + 0.1, TU + 0.2) * (1 - tramo(s, TN - 0.1, TN)), ti: [0.27, 0.02 * sa, 0.08, 0], td: [-0.27, 0, 0.08, 0] }); D.billete(i, p);
  });
  // cada uno trae mil; al chocar, dos mil
  if (s < TU + 0.03) [[-1, 'ma'], [1, 'mb']].forEach(([k, c]) => X.cifra(c, '$1,000', { px: 540 + k * lerp(345, 120, u), py: 640, d: 2.3, alto: 112, max: 390, rz: -k * 0.08, mat: X.ORO }));
  const n = rebote(tramo(s, TU - 0.02, TU + 0.22)), r = suave(tramo(s, TR, TR + 0.3)), la = 1 + 0.12 * Math.sin(PI * tramo(s, TO, TO + 0.22)); if (s > TU - 0.02) X.cifra(s < TR + 0.1 ? 'dosmil' : 'masdos', s < TR + 0.1 ? '$2,000' : '+$2,000', { px: 540, py: lerp(622, 548, r), d: lerp(2.2, 4.4, r), alto: lerp(262, 160, r) * n * la, max: 980 * la, ry: 0.06 * Math.sin(s * 5), rx: -0.4 * (1 - n), mat: X.ORO });
  X.onda(0, s, TU, 0, 2.2, 0.5, 1.2, 0xffd1e6); F.chispas(s, TU, [0, 2.2, 0.5], 1.0, 20); F.corazones(s, TU, TU + 1.3, [0, 2.0, 0.35], 0.62, 13); if (s > TO) F.corazones(s, TO, FIN - 0.4, [0, 2.2, 0.35], 0.8, 10);
  if (s > TN - 0.05 && s < TR + 0.3) { const q = rebote(tramo(s, TN - 0.04, TN + 0.2)), f = tramo(s, TR - 0.02, TR + 0.26); D.estrella({ x: 0.02 + 0.9 * f, y: 1.66 - 1.2 * f * f + 0.3 * f, z: 0.95, esc: 0.37 * q + 0.001, gira: s * 0.8, rz: -0.1 + 0.05 * Math.sin(s * 7) - f * 2, ry: 0.1 * Math.sin(s * 4) }); }
  F.confeti(s, TN, [0, 1.75, 0.7], 0.62, 60, 1.6); F.chispas(s, TN, [0, 1.75, 1.0], 0.9, 18); F.confeti(s, TO, [0, 1.9, 0.4], 1.1, 60, 1.8); X.onda(1, s, TO, 0, 1.5, 0.9, 2.4, 0xfff0c0); X.halo({ x: 0, y: 1.9, z: -1.2, esc: 4.6, op: 0.32, color: 0xffb3d9 });
};

// 2 · a) tres ratoneras: la tercera le pilla la esquina · b) la bolsa de ropa quiere entrar en el club «MONEY ONLY» y sale volando; al billete le abren la puerta
const E2 = function (t, s, e, W, X, F, V, K, D) {
  const M = e.seg[0].marcas, FIN = e.fin - e.ini, TB = M[1] - 0.05, T = [0.16, 0.42, 0.7];
  if (s < TB) {
    camara(W, via(s, [[0, [-0.35, 2.35, 4.7], [-0.13, 0.92, 0]], [T[2], [0.12, 2.1, 4.5], [0.05, 0.94, 0], 'r'], [T[2] + 0.16, [0.28, 1.72, 4.5], [0.16, 1.26, 0], 'g'], [TB, [0.34, 1.6, 4.0], [0.2, 1.16, 0], 'r']]), sacude(s, T.map((q, i) => [q, i === 2 ? 0.1 : 0.05])));
    circo({ fondo: 0x2c0f6b, suelo: 0x2c0f6b }); X.sombra(2.2, 0, 0.6, 0); D.rayos('#7a3df0', '#5f27cf', { x: 0, y: 1.0, rz: t * 0.1 }); D.pista('#5f27cf', '#7a3df0', '#a97bff');
    const X3 = [-0.7, 0, 0.7]; T.forEach((q, i) => { const a = s < q ? 0 : 1 - Math.pow(1 - tramo(s, q, q + 0.05), 2); if (i < 2 || s < q + 0.02) D.ratonera(i, { x: X3[i], y: 0.02 + (s > q ? 0.14 * Math.abs(Math.sin((s - q) * 16)) * imp(s, q, 6) : 0), z: 0.55, esc: 0.98, rx: 0.3, ry: -X3[i] * 0.2, a }); F.golpe(i, s, q, [X3[i], 0.5, 0.85], 0.62); });
    const H = [[-0.05, -0.75, -0.66], [T[0] - 0.02, -0.66, 0.02], [T[1] - 0.02, 0.02, 0.62], [T[2], 0.62, 0.5]]; let x = -0.7, hop = 0; H.forEach(([q, a, b], i) => { const f = i < 3 ? H[i + 1][0] : q + 0.5; if (s >= q) { const u = tramo(s, q, f); x = lerp(a, b, suave(u)); hop = (i < 3 ? 0.5 : 0.8) * Math.sin(PI * (i < 3 ? u : tramo(s, q, q + 0.5))); } });
    const g = s > T[2], p = D.guion(s, Object.assign({}, TIESO, ALZA, { rubor: 0.4, mx: 0, my: -1, bw: 0.13, bd: 0.05, bt: 0.8 }), [[T[2], 0.05, Object.assign({}, GRITA, { bw: 0.2, bd: 0.17, bu: 0.06, my: 0.3, mx: -0.3 })]]);
    Object.assign(p, { x, y: 0.12 + hop, z: 0.0, esc: 0.92, ry: g ? 0.16 : 0, rz: g ? 0.14 * Math.sin((s - T[2]) * 34) * imp(s, T[2], 2) : 0.1 * Math.sin(s * 22), curva: 0.3, ola: g ? 1.4 : 0.8, olaF: s * 30, aplasta: 1 + 0.12 * Math.sin(hop * 3), trampa: g ? 1 : 0, rubor: g ? 1 : 0.4, ti: [0.27, 0.02 + 0.1 * Math.abs(Math.sin(s * 20)), 0.1, 0.3], td: [-0.27, 0.02 + 0.1 * Math.abs(Math.cos(s * 20)), 0.1, 0.3] }); D.billete(0, p); if (g) D.suda(D.BIS[0], s, 1, 10);
    return;
  }
  const TP = TB + 0.42, TD = M[2] - 0.02, TA = M[3] - 0.04, TM = M[4], TC = TM + 0.26;
  camara(W, via(s, [[TB, [-0.7, 1.3, 5.7], [-0.2, 1.56, 0]], [TD - 0.05, [-0.1, 1.42, 5.1], [-0.04, 1.6, 0], 'r'], [TD + 0.12, [0.1, 1.5, 5.9], [0, 1.6, 0], 'g'], [TA, [0.2, 1.5, 5.6], [0, 1.6, 0], 'r'], [TA + 0.3, [0.1, 1.42, 5.3], [0, 1.58, 0], 'g'], [FIN, [-0.12, 1.36, 4.9], [0, 1.52, 0], 'r']]), sacude(s, [[TB + 0.02, 0.03], [TD, 0.14], [TC, 0.05]]));
  const ab = suave(tramo(s, TA, TA + 0.32)); X.luz({ hemi: 0.8, sol: 1.25, solC: 0xe9ddff, contra: 0.4, fondo: 0x180a3a, suelo: 0x2a1259, cal: [2.6 * ab, 0, 1.2, 1.2, 0xffc44d], col: [1.4, 0, 2.7, 1.2, 0xff3fa4] }); X.sombra(2.6, 0, 1.2, 0.5);
  D.club({ x: 0, y: 0, z: 0, mirilla: suave(tramo(s, TP, TP + 0.1)) * (1 - tramo(s, TA - 0.12, TA)), abre: ab, neon: (0.86 + 0.14 * Math.sin(s * 31)) * (s < TB + 0.08 ? 0.3 : 1) * (1 + 0.5 * Math.max(0, Math.sin(PI * tramo(s, TM, TM + 0.4)))), cara: F.guion(s, { abre: 0.6, pup: 0.9, mx: -0.3, my: -0.6, cejaA: 0, cejaT: 0.8 }, [[TD - 0.14, 0.06, { abre: 0.45, cejaT: 1.2 }]]) });
  // la bolsa: llega muy digna, llama y pone ojitos → guantazo
  const ll = suave(tramo(s, TB, TB + 0.26)), v = s - TD;
  if (v < 0.9) {
    const b = F.guion(s, { abre: 1, pup: 1, mx: 0.3, my: 0.3, cejaA: 0.6, bw: 0.15, bc: 0.07, bt: 0, rubor: 0.6, mi: [0.7, 0.62, 0.1], ci: [1, -0.4, 0], di: [0.2, 1, -0.4], fi: 0.9, md: [-0.62, 0.3, 0.2], fd: 0.3 }, [[TP - 0.04, 0.1, { abre: 1.2, pup: 1.5, my: 0.8, mx: 0.2, cejaT: -0.9, cejaA: 1, bw: 0.13, bc: 0.09, mi: [0.13, 0.12, 0.6], md: [-0.13, 0.12, 0.6], ci: [1, -0.6, 0], cd: [-1, -0.6, 0], di: [-0.3, 1, 0.3], dd: [0.3, 1, 0.3], pi: [-1, 0, 0], pd: [1, 0, 0], fi: 0.1, fd: 0.1 }], [TD, 0.03, { prieto: 1, abre: 1.3, bw: 0.17, bu: 0.05, bd: 0.13, bc: -0.03, bl: 0.4, cejaA: 1.6, mi: [0.9, 0.5, 0.5], md: [-0.9, 0.5, 0.5], di: [0.4, 0.4, 1], dd: [-0.4, 0.4, 1] }]]);
    const w = Math.max(0, v), kn = Math.abs(Math.sin((s - TB) * 24)) * tramo(s, TB + 0.22, TB + 0.26) * (1 - tramo(s, TP - 0.02, TP)); D.bolsa(Object.assign(b, { x: lerp(-1.5, -0.2, ll) - 0.9 * w * 1.4, y: 0.05 * Math.abs(Math.sin(s * 16)) * (1 - ll) + (w > 0 ? 3.0 * w - 3.2 * w * w : 0), z: 0.95 + 3.4 * w, ry: lerp(0.9, 0.12, tramo(s, TP - 0.1, TP + 0.06)) + w * 7, rz: w * 3.4, rx: -w * 3, esc: 1.12, aplasta: 1 - 0.34 * imp(s, TD, 9) * (w > 0 ? 1 : 0) + 0.05 * Math.sin(s * 15) * (1 - ll), lado: 0.1 * kn }));
    if (kn > 0.6) F.chispas(s, TB + 0.26, [0.45, 1.05, 0.5], 0.4, 6);
  }
  if (s > TD - 0.05 && s < TD + 0.5) { const L = 1.3 * rebote(tramo(s, TD - 0.05, TD + 0.03)) * (1 - suave(tramo(s, TD + 0.24, TD + 0.46))); if (L > 0.05) D.guante({ x: 0, y: D.CLU.Y - 0.05, z: 0.08, L, rx: 0.32, esc: 1.15 }); }
  D.ropa(s, TD, [-0.15, 1.0, 1.0], 1.5); F.golpe(2, s, TD, [-0.1, 1.05, 1.0], 1.15); X.onda(2, s, TD, -0.1, 1.05, 1.5, 2.4, 0xffffff); F.humo(s, TD, [-0.15, 0.9, 1.4], 1.2, 16, [0, 0.4], 0.6);
  // le toca al billete: alfombra, gafas de sol… y un calcetín en la cabeza
  if (s > TA - 0.1) {
    const u = suave(tramo(s, TA - 0.08, TA + 0.44)), c = tramo(s, TC - 0.22, TC), p = D.guion(s, Object.assign({}, RIEB, { bw: 0.14, bd: 0, bt: 0, bc: 0.09, risa: 0, cejaA: 0.9, cejaT: 0.2 }, JARRAS), [[TM - 0.04, 0.12, { mi: [0.86, 0.78, 0.3], ci: [1, -0.4, 0], di: [0.2, 1, 0], pi: [0, 0, 1], fi: 0.2, bw: 0.19, bd: 0.09, bt: 0.4 }], [TC, 0.05, Object.assign({}, SERIO, { cejaT: -0.4, cejaA: 1, abre: 0.9, mx: 0, my: 0.9, bw: 0.1, bc: -0.04 })], [TC + 0.4, 0.08, { my: 0, abre: 0.6 }]]);
    Object.assign(p, { x: lerp(1.75, 0, u), y: 0.07 * Math.abs(Math.sin(s * 13)) * (1 - tramo(s, TA + 0.4, TA + 0.5)), z: 1.0, esc: 1.12, ry: lerp(-0.7, 0, u), lado: 0.08 * Math.sin(s * 13) * (1 - u) - 0.05, curva: 0.25, ola: 0.5, olaF: s * 9, gafas: 1, gafY: -0.17 * rebote(tramo(s, TC, TC + 0.14)), gafR: 0.12 * tramo(s, TC, TC + 0.1), calcetin: s > TC - 0.22 ? 1 : 0, calY: 1.3 * (1 - c * c), aplasta: 1 - 0.16 * imp(s, TC, 8) }); D.billete(0, p);
    X.lluvia(s, TA + 0.1, { n: 40, dur: 1.4, de: [0, 2.9, 0.9], abre: [1.2, 0.2, 0.5], v: [0, 0.4, 0], dv: [0.4, 0.5, 0.3], suelo: 0, sem: 7, esc: 0.85 }); F.chispas(s, TA + 0.06, [0, 1.2, 0.3], 1.8, 24); X.halo({ x: 0, y: 1.1, z: 0.25, esc: 3.4 * ab, op: 0.55 * ab, color: 0xffd35a });
  }
};

// 3 · el cubo sin fondo: se queda colgado en el aire, enseña el cartel y se cae al cañón
const E3 = function (t, s, e, W, X, F, V, K, D) {
  const M = e.seg[0].marcas, FIN = e.fin - e.ini, TA = 0.35, TV = 0.78, TQ = M[1] - 0.06, TF = M[2] - 0.02, TS = TF + 0.74, BY = 1.32, cor = s > TF + 0.16;
  if (!cor) camara(W, via(s, [[0, [0.7, 1.85, 5.2], [0.22, 1.86, 0]], [TA, [0.55, 1.6, 5.0], [0.2, 1.56, 0], 'r'], [TV + 0.08, [0.4, 0.12, 4.9], [0.2, 0.3, 0], 'g'], [TQ, [0.2, 0.0, 4.5], [0.2, 0.24, 0], 'r'], [TF, [0.12, -0.05, 4.15], [0.2, 0.2, 0], 'r'], [TF + 0.16, [0.12, 0.0, 4.3], [0.2, 0.0, 0], 'r']]), sacude(s, [[TA, 0.05]])); else { const u = tramo(s, TF + 0.16, FIN); camara(W, [[0.2 + 0.1 * u, 1.1 - 1.6 * u, 0.9], [0.2, -17, -1.0]], sacude(s, [[TS, 0.16]])); }
  X.luz({ hemi: 1.05, sol: 1.75, solC: 0xfff0d0, contra: 0.7, fondo: 0x4cc4f5, suelo: 0x4cc4f5, cal: [0.9, 1.5, 2.2, 3.0, 0xffe0b0] }); X.sombra(2.6, 0.2, 0.9, 0); W.niebla(60, 160); D.canon({ x: -0.3 }); const g = imp(s, TA, 6) * Math.cos((s - TA) * 28) * (s > TA ? 1 : 0), g2 = imp(s, 0.6, 6) * Math.cos((s - 0.6) * 28) * (s > 0.6 ? 1 : 0);
  if (!cor) D.cubo(Object.assign(F.guion(s, { abre: 1.1, pup: 1.1, mx: 0, my: 1, cejaA: 1, bw: 0.12, bd: 0.09, bc: 0.05, bl: 0.4 }, [[TA, 0.04, { prieto: 1, bw: 0.2, bd: 0.02 }], [TV, 0.08, { prieto: 0, abre: 1.25, pup: 0.6, my: -1, bw: 0.08, bu: 0.03, bd: 0.05, bc: -0.02, cejaT: -0.8, cejaA: 1.4 }], [TQ - 0.1, 0.1, { mx: 0.4, my: 0.2, bw: 0.09, bu: 0, bd: 0, bc: -0.02 }]]), { x: 0.2, y: BY, z: 0, esc: 0.86, sinFondo: 1, asa: 0, aplasta: 1 - 0.2 * g + 0.14 * g2, rz: 0.03 * Math.sin(s * 3) }));
  // entra tan contento, sale por debajo… y todavía no lo sabe
  const y = s < TV ? lerp(3.3, -0.3, Math.pow(tramo(s, -0.1, TV), 1.7)) : -0.3 + 0.015 * Math.sin(s * 5), a = Math.max(0, s - TF), pr = tramo(s, TV - 0.16, TV);
  const p = D.guion(s, Object.assign({}, RIEB, ALZA, { my: 0.2 }), [[TV + 0.02, 0.06, { bw: 0.15, bd: 0.04, bt: 0.5, risa: 0 }], [TV + 0.34, 0.08, { my: -1, bw: 0.12, bd: 0, bt: 0, bc: 0.02, mi: [0.8, 0.14, 0.25], md: [-0.8, 0.14, 0.25], di: [0.2, -1, 0.2], dd: [-0.2, -1, 0.2], pi: [-1, 0, 0], pd: [1, 0, 0] }], [TV + 0.6, 0.06, Object.assign({}, TIESO, { my: 0, bw: 0.08, bd: 0.02, bu: 0.01, bl: 0, cejaA: 1, rubor: 0.2 })], [TQ - 0.02, 0.1, { mi: [0.14, 1.02, 0.3], ci: [1, -0.1, 0], di: [0, 1, 0], pi: [0, 0, 1], fi: 1, md: [-0.84, 0.16, 0.3], dd: [-0.7, 0.3, 0.6], pd: [0, 1, 0.3], fd: 0, bw: 0.12, bd: 0, bc: -0.05, cejaT: -0.9 }], [TF - 0.02, 0.05, Object.assign({}, GRITA, ALZA, { my: 0.4 })]]);
  Object.assign(p, { cen: 1, x: 0.2, z: 0.0, esc: 0.92, alto: 0.2, estira: lerp(0.8, 1, pr), curva: lerp(-0.6, 0.35, pr), ola: s < TV ? 1 : s < TF ? 0.3 : 1.5, olaF: s * 24, pal: tramo(s, TV + 0.62, TF + 0.1) * 0.85, ti: [0.24, 0.02 + (s > TF - 0.35 ? 0.09 * Math.sin(s * 40) : 0), 0.06, 0.4], td: [-0.24, 0.02 - (s > TF - 0.35 ? 0.09 * Math.sin(s * 40) : 0), 0.06, 0.4] });
  if (!cor) { Object.assign(p, { y: y - 5.5 * a * a - (a > 0 ? 0 : 0), aplasta: 1 + (a > 0 ? 0.5 * tramo(a, 0, 0.14) : 0) }); D.billete(0, p); if (s > TQ - 0.06) { const m = D.BIS[0].punto('mi'), q = rebote(tramo(s, TQ - 0.06, TQ + 0.12)); D.tabla('NO RECEIPT', { x: m[0] - 0.02, y: m[1] - 0.2 - (1 - q) * 0.4, z: m[2] + 0.03, esc: 1.2 * q + 0.001, rz: 0.05 + 0.04 * Math.sin(s * 8) }); } if (s > TV + 0.6 && s < TF) D.suda(D.BIS[0], s, 0.9, 7); if (a > 0) D.rayas(s, { n: 18, x: 0.2, y: p.y + 1.2, z: -0.2, an: 1.3, al: 2.2, v: 4, l: 0.9, dir: [0, 1] }); } else {
    // visto desde arriba: cara al cielo, cada vez más pequeño
    const k = tramo(s, TF + 0.1, TS), yy = lerp(-1.6, -16.4, k * k * 0.6 + k * 0.4); if (s < TS) { Object.assign(p, { y: yy, x: 0.2, z: -1.0 * tramo(-yy, 0, 17) - 0.02, rx: -1.45, rz: 0.4 * Math.sin(s * 9), ry: 0, esc: 1.15, pal: 1, mi: [0.9, 0.8 + 0.2 * Math.sin(s * 26), 0.3], md: [-0.9, 0.8 - 0.2 * Math.sin(s * 26), 0.3] }); D.billete(0, p); D.rayas(s, { n: 0, x: 0, y: 0, z: 0, an: 1, al: 1 }); }
    if (s > TS) { F.humo(s, TS, [0.2, -15.6, -0.98], 6, 16, [0, 1.6], 0.9); const n = rebote(tramo(s, TS + 0.04, TS + 0.28)); X.cifra('cero', '$0', { px: 540, py: lerp(960, 900, n), d: 4, alto: 430 * n, max: 900, rz: -0.06 + 0.03 * Math.sin(s * 9), mat: D.mRoj }); }
  }
};

// 4 · la página del vecino: ojitos para un jacuzzi → «NOT A CHARITY» → el móvil se da la vuelta: banco de alimentos
const E4 = function (t, s, e, W, X, F, V, K, D) {
  const M = e.seg[0].marcas, FIN = e.fin - e.ini, TS = M[1] - 0.34, TG = M[1] + 0.1, TR = M[2] - 0.02, x0 = 0.44;
  camara(W, via(s, [[0, [-0.7, 1.05, 5.4], [-0.1, 1.12, 0]], [0.3, [-0.3, 1.1, 4.9], [0, 1.12, 0], 'g'], [TS - 0.02, [0.1, 1.14, 4.75], [0.03, 1.12, 0], 'r'], [TS + 0.12, [0.0, 1.12, 5.3], [0, 1.1, 0], 'g'], [TG, [0.0, 1.12, 5.2], [0, 1.1, 0], 'r'], [TG + 0.3, [0.3, 1.16, 5.3], [0.03, 1.1, 0], 'g'], [FIN, [0.0, 1.06, 4.8], [0.02, 1.08, 0], 'r']]), sacude(s, [[TS + 0.1, 0.13], [TR, 0.07]]));
  circo({ fondo: 0xb87400, suelo: 0xe09a10, sol: 1.5 }); X.sombra(2.4, 0, 1, 0); D.rayos('#ffcf3a', '#ffb81c', { x: x0, y: 1.3, rz: t * 0.1 }); D.pista('#ffb81c', '#ff9d1e', '#fff3c4');
  const en = rebote(tramo(s, -0.06, 0.24)), gi = suave(tramo(s, TG, TG + 0.34)), ho = Math.sin(PI * tramo(s, TG - 0.02, TG + 0.36)), v = gi > 0.5;
  const f = F.guion(s, { abre: 1.22, pup: 1.5, enf: -0.3, mx: -0.35, my: -0.1, cejaA: 1, cejaT: -1.1, bw: 0.13, bc: 0.1, bt: 0, rubor: 0.9 }, [[0.5, 0.1, { mx: 0, my: 0, guina: 0 }], [TS + 0.02, 0.05, { abre: 1.3, pup: 0.45, enf: 0, cejaT: -0.5, cejaA: 1.5, bw: 0.1, bd: 0.09, bu: 0.02, bc: -0.03, rubor: 0.3, mx: 0, my: 0.6 }], [TG + 0.16, 0.02, { abre: 1.05, pup: 1.1, cejaA: 0.8, cejaT: 0, bw: 0.2, bd: 0.1, bu: 0, bc: 0.09, bt: 0.36, bl: 0.4, rubor: 0.7, my: -0.1, mx: 0.3 }]]), man = 0.12 * Math.sin(s * 12);
  D.telefono(Object.assign(f, { x: x0, y: -0.02 + 0.28 * ho, z: 0, ry: -0.14 + PI * gi + 0.05 * Math.sin(s * 3), esc: lerp(0.4, 1, en), aplasta: 1 + 0.05 * Math.sin(s * 9) - 0.12 * imp(s, TS + 0.1, 7) - 0.08 * imp(s, TR, 8), mi: v ? [0.88, 1.35 + man, 0.2] : [0.62, 1.28 + man * 0.3, 0.42], md: v ? [-0.88, 1.35 - man, 0.2] : [-0.62, 1.28 - man * 0.3, 0.42], ci: [1, -0.8, 0], cd: [-1, -0.8, 0], di: v ? [0.3, 1, 0] : [-0.5, 1, 0], dd: v ? [-0.3, 1, 0] : [0.5, 1, 0], pi: v ? [0, 0, 1] : [-1, 0, 0.2], pd: v ? [0, 0, 1] : [1, 0, 0.2], fi: 0.05, fd: 0.05 }));
  // el billete: ojos de corazón y directo al botón; frenazo; y al banco de alimentos, de cabeza
  const b0 = suave(tramo(s, 0.06, 0.36)), p = D.guion(s, Object.assign({}, RIEB, { mx: 0.7, my: 0.5, bl: 0.7, bd: 0.14 }, ALZA, { mi: [0.95, 0.62, 0.35], di: [1, 0.5, 0.2] }), [[TS, 0.05, Object.assign({}, TIESO, { mx: 0.6, my: 0.6, mi: [0.72, 0.5, 0.4], md: [-0.72, 0.5, 0.4], di: [-0.2, 1, 0], dd: [0.2, 1, 0] })], [TG + 0.12, 0.1, { cejaT: -0.4, bw: 0.12, bd: 0.04, mx: 0.7 }], [TR - 0.06, 0.08, Object.assign({}, RIEB, ALZA, { mx: 0, my: 0 })]]);
  Object.assign(p, { x: lerp(-1.7, -0.56, b0) + 0.03 * Math.sin(s * 11), y: 0.06 + 0.13 * Math.abs(Math.sin(s * 9)) * (s < TS ? 1 : 0) + 0.3 * Math.sin(PI * tramo(s, TR - 0.04, TR + 0.32)) + 0.14 * Math.abs(Math.sin((s - TR) * 9)) * (s > TR + 0.32 ? 1 : 0), z: 0.85, ry: lerp(0.5, 0.22, b0), esc: 0.66, lado: 0.08 * Math.sin(s * 10), curva: 0.3, ola: 0.8, olaF: s * 13, cor: (s > 0.12 ? rebote(tramo(s, 0.12, 0.3)) : 0) * (1 - tramo(s, TS, TS + 0.05)), pal: tramo(s, TS + 0.04, TS + 0.24) * 0.7 * (1 - tramo(s, TR - 0.1, TR + 0.12)), aplasta: 1 - 0.12 * imp(s, TS + 0.1, 7) }); D.billete(0, p); if (s < TS) F.corazones(s, 0.2, TS, [-0.5, 0.7, 1.0], 0.5, 8);
  F.confeti(s, TR, [x0, 1.9, 0.4], 1.15, 80, 2); F.chispas(s, TR, [x0, 0.6, 0.4], 1.6, 24); X.onda(0, s, TR, x0, 0.6, 0.4, 2.2, 0xb9ffd2); if (s > TR) { F.corazones(s, TR, FIN - 0.3, [-0.4, 0.9, 1.0], 0.7, 9); X.halo({ x: x0, y: 1.0, z: -0.8, esc: 4, op: 0.4 * tramo(s, TR, TR + 0.2), color: 0xffffff }); } F.humo(s, TS + 0.1, [x0, 0.1, 0.5], 1, 12, [0, 0.2], 0.5);
};

// 5 · la losa DEC 31 baja: el billete se cuela por debajo… y vuelve a sacar el brazo a por el recibo · y el inspector, por fin, le da el visto bueno
const E5 = function (t, s, e, W, X, F, V, K, D) {
  const M = e.seg[0].marcas, FIN = e.fin - e.ini, T1 = Math.max(0.8, M[0] - 0.42), TB = M[0] - 0.12, TA = M[1] + 0.26, TZ = TA + 0.2, TC = TZ + 0.34;
  if (s < TC) {
    const co = suave(tramo(s, T1 - 0.1, T1 + 0.16)); camara(W, via(s, [[0, [0.5, 1.0, 5.9], [0.1, 1.42, 0]], [T1 - 0.12, [0.1, 0.92, 5.3], [0, 1.3, 0], 'r'], [T1 + 0.2, [-0.12, 0.62, 4.5], [-0.02, 0.98, 0], 'g'], [TA, [-0.12, 0.58, 4.1], [-0.05, 0.92, 0], 'r'], [TZ, [-0.05, 0.62, 4.4], [0, 0.98, 0], 'g'], [TC, [0.0, 0.66, 4.55], [0, 1.0, 0], 'r']]), sacude(s, [[T1 - 0.02, 0.06], [TZ, 0.2]]));
    X.luz({ hemi: 0.7, sol: 1.35, solC: 0xffe2b0, contra: 0.5, fondo: 0x2a1a0c, suelo: 0x6b4c2c, cal: [2.4, 0, 0.7, -0.7, 0xffb84d], col: [0.9, -1.8, 1.2, 2.4, 0xff8a2e] }); X.sombra(2.6, 0, 1, 0.4);
    const hu = s < T1 ? lerp(1.5, 0.5, tramo(s, 0, T1)) : s < TA + 0.08 ? lerp(0.5, 0.3, tramo(s, T1, TA + 0.08)) : lerp(0.3, 0, Math.pow(tramo(s, TA + 0.08, TZ), 2)); D.losa({ x: 0, y: 0, z: 0, hueco: hu + 0.008 * Math.sin(s * 60), lrz: 0.004 * Math.sin(s * 47) });
    // corre, se tira y pasa
    const r = tramo(s, 0, T1 - 0.34), d = tramo(s, T1 - 0.34, T1 + 0.06);
    if (d < 1) { const p = D.guion(s, Object.assign({}, GRITA, { mx: -0.3, my: 0.7, mi: [0.9, 0.3 + 0.3 * Math.sin(s * 20), 0.3], md: [-0.9, 0.3 - 0.3 * Math.sin(s * 20), 0.3], ci: [1, -0.4, 0], cd: [-1, -0.4, 0], di: [0.2, 1, 0.2], dd: [-0.2, 1, 0.2], fi: 0.8, fd: 0.8 }), [[T1 - 0.36, 0.08, { mi: [0.7, 0.98, 0.1], md: [-0.7, 0.98, 0.1], di: [0, 1, 0], dd: [0, 1, 0], fi: 0, fd: 0, my: 0.9 }]]), k = suave(d); Object.assign(p, { cen: 1, x: lerp(1.15, 0.28, sale(r)) - 0.23 * k, y: lerp(0.86, 0.2, k) + 0.12 * Math.abs(Math.sin(s * 15)) * (1 - k), z: lerp(1.9, 1.25, r) - 2.3 * d, ry: -0.35 * (1 - k), rx: -1.32 * k, esc: 0.95, lado: 0.1 * Math.sin(s * 15) * (1 - k), curva: 0.3, ola: 1, olaF: s * 26, ti: [0.27, 0.05 + 0.18 * Math.max(0, Math.sin(s * 15)), 0.12, 0.3], td: [-0.27, 0.05 + 0.18 * Math.max(0, -Math.sin(s * 15)), 0.12, 0.3] }); D.billete(0, p); if (k > 0 && s < T1 + 0.05) { F.humo(s, T1 - 0.2, [0.1, 0.05, 0.8], 0.8, 10, [0, 0.1], 0.5); D.rayas(s, { n: 10, x: 0.1, y: 0.5, z: 0.9, an: 1.2, al: 1.4, v: 4, l: 0.7, dir: [0, 1] }); } }
    // el recibo se le ha caído fuera
    const TK = T1 - 0.2, cd = tramo(s, TK, TK + 0.3), ti = suave(tramo(s, TA, TA + 0.13)), rx = -0.62, H0 = [0.1, 0.13, 0.5], pal = tramo(s, TB, TB + 0.16), g1 = suave(tramo(s, TB + 0.16, TB + 0.34)), g2 = suave(tramo(s, TB + 0.36, TA - 0.05)), fl = Math.sin(s * 34) * 0.03 * (s < TA ? 1 : 0);
    if (s > TK && ti < 1) D.recibo({ x: lerp(lerp(-0.1, rx, cd), -0.1, ti), y: lerp(1.2 - 0.64 * cd + 0.5 * Math.sin(PI * cd), 0.1, ti), z: lerp(1.0, -0.6, ti), rz: lerp(0.5, 0.09, cd) + 0.03 * Math.sin(s * 3), rx: lerp(-0.12, -1.4, ti), esc: 0.98, onda: 0.6, f: s * 5 }); if (s > TK && s < TA) X.halo({ x: rx, y: 0.6, z: 0.7, esc: 2.2, op: 0.4 * cd * (0.8 + 0.2 * Math.sin(s * 8)), color: 0xfff0b0 });
    // asoma por la rendija y saca el brazo a tientas
    if (s > TB - 0.1 && s < TZ - 0.02) { const h = s < TA ? [lerp(lerp(0.2, 0.62, g1), -0.36, g2) + fl, 0.14 + Math.abs(fl) * 2, lerp(-0.2, lerp(1.0, 0.98, g2), pal)] : [lerp(-0.36, 0.0, ti), 0.12, lerp(0.98, -0.5, ti)]; D.manga([0.1, 0.16, -0.7], h, { codo: [0, 0.2, 0], dedos: [s < TB + 0.36 ? 0.5 : -0.7, 0.1, 0.8], palma: [0, -1, 0.1], puno: s > TA - 0.04 ? 1 : 0.1 + 0.2 * Math.abs(Math.sin(s * 14)) }); }
    if (s > T1 + 0.12 && s < TZ) { const p = Object.assign({}, D.POSE_D, TIESO, { bw: 0.12, bd: 0.02, bt: 0.8, mx: s < TB + 0.36 ? 0.6 : -0.7, my: -0.2, cejaT: -0.8 }); Object.assign(p, { x: 0.12, y: 0.0, z: -0.42, esc: 0.98, alto: 0.0, aplasta: 0.44, curva: 0.1, ola: 0.2, olaF: s * 9, mi: [0.5, 0.05, -0.3], md: [-0.5, 0.05, -0.3] }); if (s < TA + 0.06) D.billete(0, p); }
    F.humo(s, TZ - 0.01, [-0.8, 0.05, 0.5], 1.5, 14, [-1.2, 0.2], 0.6); F.humo(s, TZ, [0.8, 0.05, 0.5], 1.5, 14, [1.2, 0.2], 0.6); X.polvo(s, TZ, 0, 0.03, 0.4, 1.3); F.chispas(s, TZ, [0, 0.15, 0.5], 1.8, 24); K.tierra(s, 0.02, [0, 2.5, 0.3], 0.9, 1.0, 18);
    return;
  }
  // visto bueno
  camara(W, via(s, [[TC, [0.25, 1.14, 5.2], [0.02, 1.14, 0]], [TC + 0.22, [0.06, 1.12, 4.9], [0.02, 1.12, 0], 'g'], [FIN, [-0.1, 1.1, 4.45], [0.02, 1.08, 0], 'r']]), sacude(s, [[TC + 0.12, 0.07]]));
  circo({ fondo: 0xb87400, suelo: 0xe09a10 }); X.sombra(2.4, 0, 1, 0); D.rayos('#17b35c', '#109a4d', { x: 0, y: 1.2, rz: t * 0.12 }); D.pista('#109a4d', '#0c7d3d', '#ffd23f');
  const u = rebote(tramo(s, TC - 0.02, TC + 0.18)), p = Object.assign({}, D.POSE_D, RIEB, { x: -0.16, y: 0.4 + 0.06 * Math.abs(Math.sin((s - TC) * 11)), z: 0.4, esc: 1.0, mx: 0.1, my: -0.1, prieto: s > TC + 0.3 ? 1 : 0, lado: 0.05 * Math.sin(s * 9), curva: 0.4, ola: 0.6, olaF: s * 10, rubor: 1, mi: [0.38, -0.24, 0.68], md: [-0.38, -0.24, 0.68], ci: [1, -0.3, 0.1], cd: [-1, -0.3, 0.1], di: [-0.9, 0.3, 0.3], dd: [0.9, 0.3, 0.3], pi: [0, 0, -1], pd: [0, 0, -1], fi: 0.35, fd: 0.35 }); D.billete(0, p); D.recibo({ x: p.x, y: p.y + 0.08, z: 1.13, esc: 0.72, rz: 0.03 + p.lado, onda: 0.3, f: s * 4 }); D.podio({ x: p.x, y: 0, z: 0.4 });
  { const P = [-0.26, lerp(-1.5, 1.3, u), -0.05], ix = 0.76, iy = lerp(-2.2, 0.0, u), iz = -0.3; F.inspector(Object.assign({}, F.POSE, { x: ix, y: iy, z: iz, ry: -0.2, abre: 0.9, pup: 1.1, mx: -0.5, my: -0.4, cejaA: 0.8, bw: 0.17, bc: 0.1, rubor: 0.5, cab: [0.1, -0.2, 0.1], md: [P[0] - ix, P[1] - iy, P[2] - iz], cd: [-0.4, -1, 0.2], dd: [0, 1, 0], pd: [0, 0, 1], fd: 1, mi: [0.34, 1.0, 0.2], fi: 0.6 })); D.paleta('OK ✓', { bien: 1, x: P[0], y: P[1] - 0.05, z: P[2] + 0.05, esc: 1.14, rz: 0.05 + 0.07 * imp(s, TC + 0.14, 6) * Math.sin(s * 34) }); }
  F.confeti(s, TC + 0.1, [0, 1.4, 0.4], 1.1, 90, 2); F.corazones(s, TC + 0.1, FIN, [-0.1, 1.0, 1.0], 0.7, 9); F.chispas(s, TC + 0.12, [0.1, 2.0, 0.4], 1.5, 22);
};

// 6 · en la iglesia: la abuela, el platillo que guiña… y otra vez al aire: el último fotograma es el primero
const E6 = function (t, s, e, W, X, F, V, K, D) {
  const M = e.seg[0].marcas, FIN = e.fin - e.ini, TX = FIN - 0.42, TN = M[0] - 0.06, TP = M[1] + 0.02, TB = TX - 0.44;
  if (s >= TX) { camara(W, via(s, [[TX, [0.05, 1.5, 5.5], [0, 1.52, 0]], [FIN, C0[0], C0[1], 'r']])); SALTO(t, s - FIN, W); const r = s - FIN; D.cubo({ x: 0.006 * Math.sin(r * 70), y: 0, z: 0, esc: 1.12, abre: 1.3, ojoG: 1.2, pup: 0.6, cejaA: 1.5, cejaT: -0.7, mx: 0, my: 1, bw: 0.09, bu: 0.05, bd: 0.09, bc: -0.03, bt: 0, bl: 0.2, rubor: 0.4, asa: -1.2, rz: 0.02 * Math.sin(r * 40) }); return; }
  camara(W, via(s, [[0, [0.55, 1.5, 4.9], [0.1, 1.42, 0]], [TN, [0.2, 1.46, 4.4], [0.04, 1.4, 0], 'r'], [TN + 0.2, [0.05, 1.42, 4.05], [0.02, 1.34, 0], 'g'], [TB, [-0.12, 1.4, 3.7], [0, 1.32, 0], 'r'], [TX, [0.0, 1.5, 4.6], [0, 2.3, 0], 's']]), sacude(s, [[TP, 0.05], [TB, 0.06]]));
  X.luz({ hemi: 0.85, sol: 1.35, solC: 0xffe9c8, contra: 0.6, fondo: 0x141a3c, suelo: 0x5b2a3a, cal: [1.8, 1.2, 1.8, 2.6, 0xffc98a], col: [1.2, -2.0, 2.2, 0.6, 0x7a5bff] }); X.sombra(2.4, 0, 1.2, 0.2); D.iglesia({}); [[-1.95, 0xffb703], [0, 0xff8fab], [1.95, 0x2ec4b6]].forEach(([x, c]) => X.halo({ x, y: 2.9, z: -2.3, esc: 3.2, op: 0.3 + 0.05 * Math.sin(t * 2 + x), color: c }));
  // la abuela, con el platillo por delante
  const dn = tramo(s, TN, TN + 0.22), re = imp(s, TP, 6) * Math.cos((s - TP) * 26) * (s > TP ? 1 : 0), im = Math.sin(PI * tramo(s, TB - 0.16, TB + 0.1)), yp = 0.92 - 0.06 * re + 0.02 * Math.sin(s * 3) - 0.16 * im * (s < TB ? 1 : -1.2), A = F.guion(s, Object.assign({}, F.POSE, { mx: -0.4, my: -0.4, cejaA: 0.6, bw: 0.2, bc: 0.14, rubor: 0.7 }), [[TN + 0.1, 0.1, { mx: 0, my: -0.5 }], [TP, 0.08, { prieto: 1, bw: 0.24 }], [TB - 0.02, 0.06, { prieto: 0, abre: 1.2, my: 1, mx: 0, bw: 0.18, bd: 0.12, bl: 0.4 }]]);
  F.abuela(Object.assign(A, { x: 0.42, y: -0.1, z: -0.1, esc: 1.42, ry: -0.16, mi: [0.12, 0.7, 0.52], md: s < TN ? [-0.44, 1.02, 0.4] : [lerp(-0.44, -0.62, dn), lerp(1.02, 0.7, dn), 0.4], ci: [1, -0.6, 0.2], cd: [-1, -0.6, 0.2], fi: 0.5, fd: 0.4, cab: [0.08, -0.16, -0.06 + 0.05 * Math.sin(s * 5)] }));
  D.platillo(Object.assign(F.guion(s, { abre: 1.1, pup: 1.2, mx: -0.2, my: 1, cejaA: 1, bw: 0.12, bu: 0.05, bd: 0.12, bc: 0.02, bt: 0.2 }, [[TN + 0.16, 0.05, { prieto: 1, bw: 0.18, bu: 0, bd: 0.03, bc: 0.08 }], [TP - 0.1, 0.06, { prieto: 0, guina: 1, mx: 0, my: 0, bw: 0.2, bd: 0.1, bc: 0.1, bt: 0.4 }], [TB, 0.05, { guina: 0, abre: 1.25, my: 1, pup: 0.7, bw: 0.1, bu: 0.05, bd: 0.1, bt: 0 }]]), { x: -0.3, y: yp - 0.05, z: 0.9, rx: -0.34, esc: 0.84, aplasta: 1 - 0.1 * re, rz: 0.05 * Math.sin(s * 4) }));
  // el billete: de la mano de la abuela al platillo, y del platillo al cielo
  const q = s < TN ? 0 : dn, up = Math.max(0, s - TB), sal = up > 0 ? 7.2 * up - 1.5 * up * up : 0, p = D.guion(s, Object.assign({}, RIEB, ALZA, { mx: 0, my: 0 }), [[TN, 0.05, Object.assign({}, GRITA, { my: -0.8 })], [TN + 0.22, 0.08, Object.assign({}, RIEB, { prieto: 1, mi: [0.52, 0.02, 0.36], ci: [0.2, -1, 0.5], di: [-0.5, -0.6, 0.5], pi: [0, -1, 0.3], md: [-0.8, 0.86, 0.2] })], [TB - 0.02, 0.05, Object.assign({}, GRITA, ALZA, { prieto: 0, my: 0.9 })]]);
  Object.assign(p, { x: lerp(-0.52, -0.3, q) + 0.3 * tramo(up, 0, 0.3), y: lerp(1.46, 1.3, q) + 0.4 * Math.sin(PI * q) - 0.06 * re * (q >= 1 ? 1 : 0) - 0.12 * im * (up > 0 ? 0 : 1) + sal, z: lerp(0.55, 0.86, q), esc: 0.58, alto: 0.12, ry: 0.1, lado: 0.12 * Math.sin(s * 9) * (up > 0 ? 0.3 : 1), aplasta: 1 - 0.25 * im * (up > 0 ? 0 : 1) + (up > 0 ? 0.35 * imp(s, TB, 5) : 0) - 0.15 * re, curva: 0.35, ola: 0.7, olaF: s * 13, ti: [0.27, 0, 0.12, 0.2], td: [-0.27, 0, 0.12, 0.2] }); D.billete(0, p);
  X.lluvia(s, TN + 0.2, { n: 16, dur: 0.12, de: [-0.3, 1.1, 1.05], abre: [0.3, 0.05, 0.1], v: [0, 2.0, 0.5], dv: [1.2, 0.7, 0.6], suelo: 0, sem: 21, esc: 0.5 }); F.chispas(s, TN + 0.2, [-0.3, 1.2, 1.1], 0.9, 16); F.corazones(s, TP - 0.05, TB, [0.3, 1.75, 0.5], 0.6, 12); F.chispas(s, TB, [-0.3, 1.2, 1.1], 1.3, 22); X.onda(1, s, TB, -0.3, 1.2, 1.1, 1.4, 0xffe08a); if (up > 0) D.rayas(s, { n: 18, x: -0.1, y: p.y - 0.5, z: 0.6, an: 1.2, al: 2.4, v: 4, l: 0.9, dir: [0, 1] });
};

// Golpes: tiempos en segundos de la escena
const golpes = (L) => {
  const a = L.escenas.map((e, k) => ({ i: e.ini + EX[k], f: e.fin + (EX[k + 1] || 0), M: e.seg.flatMap(g => g.marcas).map(m => m - EX[k]), R: e.seg.flatMap(g => g.res).map(r => ({ ini: r.ini - EX[k] })) })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: Math.max(0, a[k].i + t), archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { const { M } = a[0], TI = 1.36, TH = M[1] + 0.04, TL2 = M[2] - 0.05, TJ = M[3] + 0.08; pon(0, 0, 'whoosh', 0.4); pon(0, 0.29, 'hip-plaf', 0.5); pon(0, 0.31, 'dec-monedas-muchas', 0.34); pon(0, 0.36, 'abu-abono', 0.3); pon(0, TI - 0.02, 'fir-tapon', 0.5); pon(0, TI + 0.02, 'abu-guino', 0.0); pon(0, TI + 0.06, 'hip-cruje', 0.2); pon(0, TH - 0.12, 'whoosh', 0.34); pon(0, TH, 'abu-zasca', 0.5); pon(0, TH + 0.3, 'ding', 0.26); pon(0, TL2 + 0.12, 'abu-aplasta', 0.34); pon(0, TJ - 0.1, 'whoosh', 0.34); pon(0, TJ, 'ayu-rasga', 0.42); }
  { const { M } = a[1], TU = 0.26, TN = M[1] - 0.04, TR = M[2] - 0.04, TO = M[3] + 0.1; pon(1, TU, 'abu-beso', 0.42); pon(1, TU + 0.04, 'ding', 0.26); pon(1, TN, 'dec-tapa', 0.46); pon(1, TR, 'whoosh', 0.3); pon(1, TO, 'jer-boing', 0.34); pon(1, TO + 0.06, 'dec-brillo', 0.24); }
  { const { M } = a[2], TB = M[1] - 0.05, TD = M[2] - 0.02, TA = M[3] - 0.04, TM = M[4]; [0.16, 0.42, 0.7].forEach((t, i) => pon(2, t, 'dec-clac', i === 2 ? 0.6 : 0.46)); pon(2, 0.74, 'ott-susto', 0.2); pon(2, TB + 0.24, 'ayu-toctoc', 0.4, TB + 0.5); pon(2, TB + 0.42, 'dec-rodillo', 0.18, TB + 0.56); pon(2, TD, 'hip-plaf', 0.5); pon(2, TD + 0.02, 'jer-boing', 0.34); pon(2, TA + 0.04, 'abu-arpa', 0.26); pon(2, TM + 0.27, 'pop', 0.34); }
  { const { M } = a[3], TF = M[2] - 0.02; pon(3, 0, 'caj-silbido', 0.24, 0.36); pon(3, 0.34, 'caj-gulp1', 0.36); pon(3, 0.6, 'pop', 0.36); pon(3, 0.8, 'abu-freno', 0.2, 1.1); pon(3, M[1] - 0.05, 'abu-plin', 0.26); pon(3, TF + 0.04, 'caj-silbido', 0.4, TF + 0.74); pon(3, TF + 0.76, 'abu-pof', 0.55); }
  { const { M } = a[4], TS = M[1] - 0.34, TG = M[1] + 0.1, TR = M[2] - 0.02; pon(4, 0.02, 'pop', 0.3); pon(4, 0.16, 'abu-arpa', 0.24, TS); pon(4, TS + 0.1, 'abu-sello', 0.6); pon(4, TG, 'whoosh', 0.36); pon(4, TR + 0.02, 'ayu-tachan', 0.3); }
  { const { M } = a[5], T1 = Math.max(0.8, M[0] - 0.42), TB = M[0] - 0.12, TA = M[1] + 0.26, TZ = TA + 0.2, TC = TZ + 0.34; pon(5, 0, 'ott-prensa', 0.3, T1 + 0.1); pon(5, T1 - 0.34, 'whoosh', 0.34); [0.2, 0.34].forEach(d => pon(5, TB + d, 'tic', 0.34)); pon(5, TA, 'ott-raya', 0.3, TA + 0.16); pon(5, TZ, 'abu-desploma', 0.6); pon(5, TC + 0.1, 'ding', 0.34); pon(5, TC + 0.12, 'ayu-tachan', 0.26); }
  { const { M } = a[6], FIN = a[6].f - a[6].i, TN = M[0] - 0.06, TP = M[1] + 0.02, TB = FIN - 0.86; pon(6, TN + 0.2, 'dec-monedas', 0.3); pon(6, TP - 0.08, 'dec-brillo', 0.26); pon(6, TB, 'jer-boing', 0.44); pon(6, TB + 0.04, 'whoosh', 0.36); }
  [1, 2, 3, 4, 5, 6].forEach(k => pon(k, -0.06, 'whoosh', 0.28));
  return g.filter(x => x.vol > 0);
};

const EX = [0, 0, 0, 0.16, 0.42, 0, 0.42];   // segundos de más que sigue cada escena sobre el hueco sin voz de la siguiente
const TRES = function (t, k, s, e, W) {
  const X = W.X, mov = (q, a, b) => ({ ini: q.ini + a, fin: q.fin + b, seg: q.seg.map(g => ({ marcas: g.marcas.map(m => m - a), res: g.res.map(r => ({ ini: r.ini - a })) })) }), j = s < EX[k] ? k - 1 : k, q = mov(ESC[j], EX[j], EX[j + 1] || 0);
  X.apagar(); W.F.empieza(); W.K.empieza(); W.D.empieza(); [E0, E1, E2, E3, E4, E5, E6][j](t, t - q.ini, q, W, X, W.F, W.V, W.K, W.D); W.D.acaba(); W.K.acaba(); W.F.acaba(); X.cierra();
};

const TEXTO = `Gave money to charity this year? For 2026 you can deduct up to $1,000 of it, even if you don't itemize.
$2,000 if you're married and file jointly. It's on top of your standard deduction.

What counts
✅ Money: cash, check, card, bank transfer or online payment
✅ Your church, food bank or shelter, if it's a qualified charity
✅ Small gifts add up: $20 a week is over $1,000 by December

What doesn't
❌ Clothes, furniture, canned food (not for this deduction)
❌ A person. A neighbor's fundraiser page counts only if the money goes to a real charity
❌ Donor-advised funds

What you need
🧾 Proof for every dollar: a bank record, or a receipt with the charity's name, the date and the amount
🧾 $250 or more in one gift: a letter from the charity
🔎 Is it a real charity? Look it up: Tax Exempt Organization Search, on irs.gov

What it's worth
It's a deduction, not cash back. Give $1,000 and you save about $120 in the 12% bracket, or $220 in the 22% bracket.

The deadline is December 31. A check counts the day you mail it. A card counts the day you're charged.

If you drop cash in the plate every Sunday, use a check or your church's app instead. That way there's a record.

Know someone who never skips the collection plate? Send them this before Thursday night.

Educational only, not financial or tax advice.
Sources: IRS Topic 506 · IRS Pub. 526 · IRS Pub. 6196 (Oct 2026)

#taxes #charity #taxtips`;
cuadra('texto: 1.900 caracteres como mucho', TEXTO.length <= 1900, true);
cuadra('20 dólares por semana pasan de 1.000 al año', 20 * 52 > 1000, true);
cuadra('el 31 de diciembre de 2026 es jueves', new Date(Date.UTC(2026, 11, 31)).getUTCDay(), 4);

const pildoras = {
  'en-charity-1000': pildora3d({
    slug: 'en-charity-1000', cuenta: 'en', voz: VOZ_ELEVEN, T: { en: { titulo: 'Gave to charity in 2026? You can deduct up to $1,000 without itemizing', guion: GUION } },
    fijo: () => '<div class="hud i fmt">DEADLINE: DEC 31</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'const SIN_TABLERO = 1;\n' + [PAQ, FAM, VIV, TAR, BIL].map(m => m.SCRIPT).join('\n') + '\n' + POSES + `\nconst EX = ${JSON.stringify(EX)};\nconst ` + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5], ['E6', E6]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, inicio: 0.42, pausas: { 0: { dur: 0.42 }, 1: { dur: 0.46 }, 2: { dur: 0.56 }, 3: { dur: 0.66 }, 4: { dur: 0.46 }, 5: { dur: 0.72 } }, sonidos: { escena: null }, cola: 1.2, corte2d: 'seco', sub: { max: 4, largo: 20, sinSuelta: true }, texto: { en: TEXTO } })
};
module.exports = { pildoras, GUION, PALABRAS };
