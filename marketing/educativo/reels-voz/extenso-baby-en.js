// Formato extenso (≈37 s) · @finanziapp (EE. UU.), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js + _vivos3d.js + _tarjeta3d.js + _ayuda3d.js + _bebe3d.js). Sale el viernes 1-ene-2027.
// en-new-year-baby · «A baby born today can get $1,000 from the U.S. Treasury. But only if a parent asks.» Guion, fuentes, cuentas y portada: guiones/2027-01-en-new-year-baby.md.
// Voz: VOZ_ELEVEN (Jon), sin tocar sus ajustes. Protagonista: Baby New Year (_bebe3d.js). La banda sonora del chiste: la polilla, que es lo único que hay dentro de la caja.
//
// OJO: el nombre oficial de la cuenta lleva el apellido de un político. No sale en la voz, ni en pantalla, ni en el texto de la publicación: «a federal account for kids» e IRS.gov/Form4547.
//
// Fuentes (consultadas el 23 y el 25-dic-2026; las URL completas, en la guía):
// - IRS, 6-nov-2026: «The federal government provides a one-time $1,000 contribution […] for eligible U.S. citizens born between Jan. 1, 2025, and Dec. 31, 2028. To claim the contribution, you must submit Form 4547 […]
//   and select the option for the $1,000 pilot program contribution.»
// - IRS (revisado el 21-oct-2026): «You must elect the $1,000 contribution for your child, even if Treasury automatically opened the account.» Requisitos: ciudadano de EE. UU., nacido en esas fechas y con número de la SS.
// - Tesoro, 1-oct-2026: «over 60 million more eligible children now have an account ready to be claimed»; «Eligible children must also have their […] Account claimed to receive the one-time $1,000 seed contribution».
// - IR-2026-42 (31-mar-2026): «taxpayers to fill out a one-page form»; «just need to check the box on a form».
// - Instrucciones del Form 4547 (12/2025): bloqueo hasta el 31 de diciembre del año anterior al de los 18; inversiones permitidas: fondos que siguen un índice de empresas sobre todo de EE. UU.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), VIV = require('./_vivos3d'), TAR = require('./_tarjeta3d'), AYU = require('./_ayuda3d'), BEB = require('./_bebe3d');

// ——— cuentas ———
cuadra('viernes 1/1/2027', new Date(Date.UTC(2027, 0, 1)).getUTCDay(), 5);
cuadra('quien nace el 1/1/2027 cumple 18 en 2045, y ese año se abre', 2027 + 18, 2045);
cuadra('el periodo de crecimiento acaba el 31/12 del año anterior al de los 18 (ejemplo del IRS: nace en 2025, acaba en 2042)', 2025 + 18 - 1, 2042);
const GUION = [
  [0, "A baby born *today* §can get *{{$1,000|a thousand dollars}}* §from the *U.S. Treasury*. §But only if a *parent asks*."],
  [1, "Same goes for §every baby born in §*{{2025|twenty twenty-five}}* and §*{{2026|twenty twenty-six}}*."],
  [2, "It goes into a §*federal account* for kids. §The government opened *millions* of them §in *October*. §But the *thousand* §*doesn't show up* on its own."],
  [3, "§You have to check §*one box*. §It's on *IRS Form {{4547|forty-five forty-seven}}*. §*One page*."],
  [4, "§Your baby needs to be a §*U.S. citizen* with a §*Social Security number*."],
  [5, "§The money gets *invested*, §and it stays *locked* §until the year they turn §*{{18|eighteen}}*."],
  [6, "§Send this to the §*newest parents* you know."]
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 95 y 110 palabras', PALABRAS >= 95 && PALABRAS <= 110, true);

// ——— los instantes de cada escena (segundos desde su principio): los comparten la animación y los efectos de sonido ———
const TT = {
  E0: (M, R) => { const TC = R[2].ini - 0.12, TP = R[3].ini - 0.15; return { TS: 1.2, TC, TF: TC + 0.3, TG: M[2] + 0.02, TP, TB: TP + 0.47 }; },
  E1: (M, R) => { const T6 = R[1].ini - 0.06; return { T0: M[0] - 0.1, T5: R[0].ini - 0.08, T6, TF: T6 + 0.74 }; },
  E2: (M, R) => { const TP = M[0] - 0.06; return { TP, TA: TP + 0.62, T1: M[1] - 0.1, TM: R[1].ini - 0.04, TO: R[2].ini - 0.04, T2: M[3] - 0.1, TS: M[4] + 0.06 }; },
  E3: (M) => { const TF = M[1] + 0.53; return { TK: M[1] + 0.12, TF, TJ: TF + 0.36, TB: Math.max(M[2] + 0.02, TF + 0.42), TP: M[3] - 0.06 }; },
  E4: (M, R) => { const C2 = R[1].ini - 0.1; return { TQ: 0.12, C1: R[0].ini - 0.1, C2, TM: C2 + 0.62 }; },
  E5: (M, R) => { const TL = R[1].ini - 0.06, TY = R[2].fin + 0.13; return { TI: R[0].ini - 0.05, TC: M[1] - 0.12, TL, TM: TL + 0.42, T3: TY - 0.86, TY }; },
  E6: (M, R, FIN) => { const TA = M[1] + 0.02; return { TA, TB: TA + 0.42, TV: FIN - 1.3, T1: FIN - 0.98 }; }
};

// ——— poses que se repiten y composición del fotograma 0 (a ella vuelve el último) ———
const POSES = `
const CB0 = { x: 0.46, y: 0.3, z: 1.02, esc: 1.14, ry: -0.45 }, CJ0 = { x: -0.1, z: -0.12 }, ANG0 = 0.62, CAM0 = [[0.02, 1.2, 5.0], [0.0, 1.24, 0]], MIL0 = { px: 540, py: 562, d: 2.0, alto: 180 };
const GOZO = { abre: 1.12, ojoG: 1.08, pup: 1.15, cejaA: 0.7, cejaT: 0, enf: 0, bw: 0.29, bu: 0.04, bd: 0.22, bc: 0.1, bl: 0.42, bo: 0, prieto: 0, feliz: 0, rubor: 0.7, cI: 0, cD: 0, gI: 0, gD: 0, aI: 1, aD: 1, biz: 0 };
const PASMO = { abre: 1.22, ojoG: 1.14, pup: 0.55, cejaA: 1.1, cejaT: -0.6, enf: 0, bw: 0.1, bu: 0.06, bd: 0.11, bc: 0, bl: 0, bo: 0, prieto: 0, feliz: 0, rubor: 0.1, cI: 0, cD: 0, gI: 0, gD: 0, aI: 1, aD: 1, biz: 0 };
const JUEZ = { abre: 0.62, ojoG: 1, pup: 0.95, cejaA: 0, cejaT: 0, enf: 0.05, bw: 0.13, bu: 0, bd: 0, bc: -0.01, bl: 0, bo: 0, bx: 0.02, prieto: 0, feliz: 0, rubor: 0, cI: -0.45, cD: 1.45, gI: 0.26, gD: -0.12, aI: 0.82, aD: 1.12, biz: 0 };
const SERIO = { abre: 0.72, ojoG: 1, pup: 0.95, cejaA: -0.1, cejaT: 0.75, enf: 0.45, bw: 0.13, bu: 0, bd: 0, bc: -0.05, bl: 0, bo: 0, prieto: 0, feliz: 0, rubor: 0, cI: 0, cD: 0, gI: 0, gD: 0, aI: 1, aD: 1, biz: 0 };
const RISA = { feliz: 1, prieto: 0, abre: 1, cejaA: 0.8, cejaT: 0, enf: 0, bw: 0.27, bu: 0.02, bd: 0.2, bc: 0.11, bl: 0.5, bo: 0, rubor: 0.9, cI: 0, cD: 0, gI: 0, gD: 0, aI: 1, aD: 1, biz: 0 };
const JARRAS = { mi: [0.262, 0.2, 0.11], md: [-0.262, 0.2, 0.11], ci: [1, 0.1, -0.35], cd: [-1, 0.1, -0.35], di: [-0.7, -0.5, 0.5], dd: [0.7, -0.5, 0.5], pi: [-0.5, 0, -0.8], pd: [0.5, 0, -0.8], fi: 0.75, fd: 0.75 };
const CRUZA = { mi: [-0.1, 0.33, 0.29], md: [0.1, 0.3, 0.27], ci: [1, -0.45, 0.3], cd: [-1, -0.45, 0.3], di: [-1, 0.12, -0.1], dd: [1, 0.12, -0.1], pi: [0, 0, -1], pd: [0, 0, -1], fi: 0.35, fd: 0.35 };
const ALTO = { mi: [0.42, 0.74, 0.16], md: [-0.42, 0.74, 0.16], ci: [1, -0.3, 0], cd: [-1, -0.3, 0], di: [0.3, 1, 0.1], dd: [-0.3, 1, 0.1], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 };
const POSE_ = {}, RB_ = 0.345; const NOCHE_E = (X, o) => X.luz(Object.assign({ hemi: 0.78, sol: 1.12, solC: 0xfff0dc, contra: 1.0, fondo: 0x151a52, suelo: 0x3a3f8c, cal: [1.6, 1.4, 2.6, 3.2, 0xffd9a0], col: [0.9, -2.4, 2.4, 1.2, 0x7f9bff] }, o || {}));
// la polilla vuela de A a B dando bandazos
const vuelo = (s, a, b, A, C, amp) => { const u = tramo(s, a, b), w = suave(u), k = Math.sin(PI * u) * (amp == null ? 0.22 : amp); return [lerp(A[0], C[0], w) + k * Math.sin(s * 13), lerp(A[1], C[1], w) + k * Math.sin(s * 17 + 1) + 0.18 * k * 3, lerp(A[2], C[2], w) + 0.4 * k * Math.cos(s * 11)]; };
`;

// 0 · Gancho. a) Baby New Year abre de un tirón la caja «BABY'S $1,000»: telarañas y una polilla («$0» en las alas) que se le posa en la nariz. A la cifra le sale un «?» · 1,2 s: «NOBODY ASKED» · gira la
// cabeza muy despacio hacia cámara y levanta una ceja · b) «U.S. Treasury»: baja a la ventanilla montado en la bola de Año Nuevo y alarga la mano; el cajero le enseña el fajo… · «only if a parent asks»: el fajo se
// va y cae la persiana, «PARENTS ONLY». El bebé se pone un bigote postizo y vuelve a pedirlo, muy serio.
const E0 = function (t, s, e, W, X, F, V, K, A, B) {
  const M = e.seg[0].marcas, R = e.seg[0].res, { TC, TS } = TT.E0(M, R);
  if (s < TC) {
    camara(W, via(s, [[0, CAM0[0], CAM0[1]], [0.3, [0.0, 1.2, 4.62], [0.0, 1.24, 0], 'r'], [TS - 0.02, [-0.02, 1.2, 4.5], [0.02, 1.24, 0], 'r'], [TS + 0.1, [0.0, 1.2, 4.72], [0.03, 1.22, 0], 'g'], [1.62, [0.16, 1.24, 4.4], [0.16, 1.21, 0.3], 'r'], [TC, [0.47, 1.44, 3.7], [0.44, 1.2, 1.0]]]), sacude(s, [[0.0, 0.03], [0.27, 0.09], [TS, 0.1]]));
    B.luzCuarto(); X.sombra(2.6, 0, 1.0, 0.3); B.cuarto(); K.fuegos(t + 0.35, [[0.0, 1.7, -1.75, 2.55, -2.25, 0.42, 0xff4d8d], [0.6, 1.9, -1.25, 2.9, -2.25, 0.36, 0xffd23f], [1.1, 1.6, -1.6, 3.0, -2.25, 0.4, 0x38e8c6]]);
    const q = tramo(s, 0, 0.27), ang = s < 0.27 ? lerp(ANG0, 2.02, q * (2 - q) * 0.75 + 0.25 * q) : 2.02 - 0.16 * Math.exp(-(s - 0.27) * 9) * Math.abs(Math.sin((s - 0.27) * 26)), va = rebote(tramo(s, 0.46, 0.66)), g = imp(s, TS, 7);
    B.cajaF(Object.assign({}, CJ0, { ang, plR: 0.05 * Math.sin(s * 40) * (imp(s, 0.27, 5) + g) }));
    B.mil(Object.assign({}, MIL0, { t: s, py: MIL0.py - 26 * suave(tramo(s, 1.62, TC)) + 9 * Math.sin(s * 70) * imp(s, 0.27, 7) + 7 * g * Math.cos(s * 80), int: va, intY: 1.2 * Math.pow(1 - tramo(s, 0.46, 0.58), 2), cae: suave(tramo(s, 0.5, 0.74)), tie: imp(s, 0.27, 5) + g, ry: 0.1 * Math.sin(s * 2.2) }));
    F.humo(s, 0.2, [-0.3, 0.75, 0.2], 0.5, 9, [0, 0.2], 0.6); F.humo(s, 0.27, [-1.2, 0.5, 1.2], 0.35, 8, null, 0.5); F.chispas(s, 0.27, [-1.05, 1.1, 1.3], 0.6, 12);
    // el bebé
    const p = B.guion(s, Object.assign({}, GOZO, { mx: -0.75, my: 0.05, cab: [0.02, -0.06, 0.05], lado: -0.13, fi: 0.75, fd: 0.75 }), [[0.1, 0.14, Object.assign({}, ALTO, { lado: 0.05, cab: [-0.05, -0.1, 0.02] })], [0.42, 0.07, Object.assign({}, PASMO, { mx: -0.7, my: 0, lado: 0, incl: 0.05 })], [0.52, 0.2, { mi: [0.3, 0.5, 0.24], md: [-0.3, 0.5, 0.24], fi: 0.3, fd: 0.3 }], [0.9, 0.06, { biz: 1.25, mx: 0, my: 0.1, abre: 0.98, pup: 0.85, cejaA: 0.5, cejaT: -0.5, bw: 0.15, bu: 0, bd: 0, bo: 0.016, cab: [0, 0.05, 0], incl: 0 }], [TS - 0.01, 0.04, { prieto: 1, bw: 0.2, bd: 0.04, bo: 0.02 }], [TS + 0.17, 0.08, Object.assign({}, JUEZ, { cD: 0, gD: 0, cI: 0, gI: 0, abre: 0.6, mx: -0.7, cab: [0.04, -0.12, 0] })], [TS + 0.17, 0.2, { mi: [0.35, 0.2, 0.1], md: [-0.35, 0.2, 0.1], fi: 0.3, fd: 0.3 }], [TS + 0.36, 0.52, { cab: [0.03, 0.43, 0], mx: 0.06 }], [TS + 0.72, 0.24, JUEZ]]);
    Object.assign(p, CB0); B.bloque({ x: CB0.x + 0.02, z: CB0.z + 0.02, ry: -0.2 }); if (s < 0.14) { const Q = [B.CJF.dw / 2 + 0.05, -0.3, 0.06], a = B.CJF.enPuerta(Q), b = B.CJF.enPuerta([Q[0], Q[1] - 0.22, Q[2]]), f = 1 - tramo(s, 0.07, 0.14), ma = B.aLocal(p, a), mb = B.aLocal(p, b), L = (u, v) => u.map((z, i) => lerp(v[i], z, f)); p.mi = L(ma, p.mi); p.md = L(mb, p.md); }
    p.aplasta = 1 - 0.13 * imp(s, TS, 11) + 0.05 * Math.sin(PI * tramo(s, 0.08, 0.3)); p.x += 0.05 * tramo(s, 0, 0.2); p.som = [0, 0.32 * Math.sin(PI * tramo(s, TS, TS + 0.24)) + 0.1 * Math.sin(PI * tramo(s, 0.27, 0.42)), 0, 0, 0, 0.18 * Math.sin(PI * tramo(s, TS, TS + 0.24)), 1]; B.bebe(0, p);
    // la polilla
    const N = B.BEB[0].punto('nariz'), T1 = 0.36, T2 = 0.92; if (s > T1) { const N2 = [N[0], N[1] + 0.04, N[2] + 0.06], P = s < T2 ? vuelo(s, T1, T2, [-0.5, 1.0, -0.3], N2, 0.2) : s < TS + 0.06 ? N2 : vuelo(s, TS + 0.06, TS + 0.75, N2, [1.35, 2.5, 1.4], 0.25), po = s > T2 && s < TS + 0.06; B.polilla({ x: P[0], y: P[1], z: P[2], esc: lerp(1.9, 1.05, suave(tramo(s, T1 + 0.2, T2))), t: s, al: po ? 0.55 + 0.12 * Math.sin(s * 9) : null, abre: po ? 0.42 : 0.7, ry: po ? -0.1 : 0.4 * Math.sin(s * 9), rx: po ? -0.12 : 0 }); }
    // sello
    if (s > TS - 0.1) { const u = tramo(s, TS - 0.1, TS), k = s < TS ? 2.3 - 1.3 * u * u : 1 - 0.06 * Math.sin(PI * tramo(s, TS, TS + 0.16)); B.rotulo('nadie', 'NOBODY ASKED', { w: 2.3, h: 0.44 }, { px: 540 + 10 * g * Math.sin(s * 90), py: 1404 + 8 * g * Math.cos(s * 80), d: 1.9, ancho: 985 * k, rz: 0.045, rx: s < TS ? -0.5 * (1 - u) : 0 }); [-1, 1].forEach(l => F.chispas(s, TS, X.enPantalla(540 + l * 470, 1404, 1.85), 0.42, 9)); }
  } else {
    const { TF, TG, TP, TB } = TT.E0(M, R), D = e.fin - e.ini - 0.3, V0 = { x: -0.42, z: -0.62, ry: 0.3, esc: 0.8 };
    camara(W, via(s, [[TC, [0.36, 1.95, 5.6], [0.0, 1.74, 0]], [TF + 0.1, [0.16, 1.66, 5.0], [0.0, 1.52, 0], 'g'], [TG, [0.08, 1.62, 4.7], [0.01, 1.52, 0], 'r'], [TP - 0.04, [0.06, 1.62, 4.66], [0.0, 1.52, 0], 'r'], [TP + 0.12, [0.04, 1.6, 4.95], [0.0, 1.5, 0], 'g'], [TB - 0.03, [0.06, 1.62, 4.75], [0.02, 1.52, 0], 'r'], [TB + 0.16, [0.15, 1.7, 4.3], [0.13, 1.56, 0.1], 'g'], [D + 0.3, [0.16, 1.72, 4.08], [0.14, 1.58, 0.1], 'r']]), sacude(s, [[TF, 0.05], [TP, 0.12], [TB, 0.04]]));
    NOCHE_E(X); X.sombra(2.6, 0, 1.2, 0); const per = s < TP - 0.14 ? 0 : Math.pow(tramo(s, TP - 0.14, TP), 1.6) - 0.07 * Math.exp(-(s - TP) * 12) * Math.abs(Math.sin((s - TP) * 34)) * (s > TP ? 1 : 0); B.ventanilla(Object.assign({}, V0, { per, tie: imp(s, TP, 8) * Math.sin(s * 90) }));
    // el bebé llega montado en la bola
    const bj = rebote(tramo(s, TC - 0.02, TF)), yb = lerp(3.0, 0.82, bj), osc = 0.05 * Math.sin((s - TF) * 5) * imp(s, TF, 1.2), xb = 0.6 + osc, zb = 0.55; B.bola({ x: xb, y: yb, z: zb, t: s, gira: s * 1.1, rz: -osc * 0.4, esc: 0.92 }); if (s > TF - 0.05) [[-0.3, 0.2], [0.34, -0.1], [0.05, 0.34], [-0.1, -0.3]].forEach(([a, b], i) => X.halo({ x: xb + a, y: yb + b, z: zb + 0.45, esc: 0.42, op: 0.9 * Math.pow(Math.max(0, Math.sin(s * 9 + i * 1.7)), 6), color: 0xffffff }));
    const as = { x: xb, y: yb + 0.33, z: zb, esc: 1.06, ry: -0.5 };
    // el cajero enseña el fajo y se lo lleva
    const of = suave(tramo(s, TF + 0.05, TF + 0.4)) * (1 - Math.pow(tramo(s, TG, TG + 0.16), 0.7)), H = [lerp(0.1, 0.5, of), 1.62 + 0.02 * Math.sin(s * 8), lerp(-0.42, 0.48, of)]; B.VEN.brazo(H, { dedos: [0.55, 0.25, 1], palma: [0, 1, 0.1], puno: 0.12 }); if (of > 0.03 && per < 0.6) { const P = B.VEN.palma(); B.fajo(0, { x: P[0], y: P[1] + 0.08, z: P[2], ry: 0.2, rz: 0.06 + 0.05 * Math.sin(s * 9), esc: 1.05 }); if (s < TG) X.halo({ x: P[0], y: P[1] + 0.1, z: P[2] - 0.1, esc: 1.1, op: 0.55 * of, color: 0xffe08a }); }
    const pide = [-0.5, 0.42, 0.3], agarra = 0.5 + 0.5 * Math.sin(s * 17);
    const p = B.guion(s, Object.assign({}, GOZO, { mx: -0.3, my: -0.2, mi: [0.12, 1.02, 0.02], di: [0, 1, 0], pi: [0, 0, 1], fi: 0.9, ci: [1, 0.2, 0.2], md: [-0.4, 0.75, 0.1], dd: [-0.4, 1, 0], pd: [0, 0, 1], fd: 0 }),
      [[TF + 0.02, 0.12, { md: pide, dd: [-1, 0.1, 0.35], pd: [0, 1, 0.1], cd: [-0.6, -0.8, 0], mx: -0.55, my: 0.1, pup: 1.3 }], [TF + 0.1, 0.16, { mi: [0.3, 0.2, 0.2], di: [0, -1, 0.4], fi: 0.3 }], [TG + 0.08, 0.06, Object.assign({}, PASMO, { mx: -0.7, my: 0.1, md: [-0.66, 0.44, 0.34], fd: 1 })], [TP, 0.05, { prieto: 1, bw: 0.2, bd: 0.04, bo: 0.02, md: [-0.47, 0.58, 0.2], cd: [-1, -0.3, 0], fd: 0, dd: [-0.15, 1, 0], pd: [0, 0, 1], mi: [0.47, 0.58, 0.2], ci: [1, -0.3, 0], di: [0.15, 1, 0], pi: [0, 0, 1], fi: 0 }], [TP + 0.18, 0.08, Object.assign({}, PASMO, { mx: -0.6, pup: 0.6 })],
        [TB - 0.1, 0.09, { md: [-0.06, 0.62, 0.42], dd: [0.3, 1, -0.2], pd: [0, 0, -1], fd: 0.7 }], [TB, 0.05, Object.assign({}, SERIO, { mx: 0, my: 0 })], [TB + 0.06, 0.16, JARRAS], [TB + 0.1, 0.24, { cab: [0.02, 0.42, 0] }], [TB + 0.42, 0.16, { cI: 0.1, cD: 1.5, gD: -0.5, gI: 0 }]]);
    if (s > TF + 0.14 && s < TG + 0.08) { p.fd = 0.55 * agarra; p.lado = 0.04 * Math.sin(s * 8.5); } if (s > TB) p.big = [0, 0, 0, 0.0 - 0.34 * suave(tramo(s, TB + 0.62, TB + 0.8)), rebote(tramo(s, TB - 0.02, TB + 0.12))];
    Object.assign(p, as, { sube: -0.03, ti: [0.33, -0.1, 0.22, 0.5], td: [-0.33, -0.1, 0.22, 0.5], cab: s < TB ? [0.02, -0.02, 0] : p.cab }); if (s < TF) { p.aplasta = 1 + 0.08 * (1 - bj); p.som = [0, 0.3 * (1 - tramo(s, TC, TF)), 0, 0, 0, 0, 1]; } else p.aplasta = 1 - 0.08 * imp(s, TF, 9) * Math.cos((s - TF) * 26) - 0.05 * imp(s, TP, 9); if (s > TP) p.som = [0, 0.16 * Math.sin(PI * tramo(s, TP, TP + 0.2)), 0, 0, 0, 0, 1]; B.bebe(0, p);
    F.chispas(s, TP, B.VEN.punto([-0.6, 1.3, 0.35]), 0.7, 14); [-1, 1].forEach(l => F.humo(s, TP, B.VEN.punto([l * 0.7, 1.3, 0.3]), 0.35, 7, [l * 0.5, 0], 0.5)); if (s > TB) F.chispas(s, TB, B.BEB[0].punto('nariz'), 0.35, 10);
    B.lluvia(s + 3, 170, { x: [-1.5, 1.6], y: [0, 3.6], z: [-0.3, 1.5], v: 0.85, op: 1 - 0.75 * tramo(s, TP, TP + 0.5) });
  }
};

// 1 · «Same goes for every baby…»: hay cola. NOW SERVING: NOBODY. Tres bebés dan golpecitos con el pie · «2025» (rizos) levanta la mano · «2026» escupe el chupete · los tres a la vez miran a cámara y levantan la ceja.
const E1 = function (t, s, e, W, X, F, V, K, A, B) {
  const M = e.seg[0].marcas, R = e.seg[0].res, { T0, T5, T6, TF } = TT.E1(M, R), D = e.fin - e.ini - 0.3;
  camara(W, via(s, [[0, [0.82, 1.1, 2.75], [0.76, 0.98, 0]], [T0, [0.78, 1.12, 2.9], [0.7, 1.0, 0], 'r'], [T0 + 0.3, [0.06, 1.2, 4.95], [0.0, 1.26, 0], 'g'], [T5, [0.0, 1.18, 4.8], [0.0, 1.26, 0], 'r'], [T5 + 0.12, [-0.56, 1.05, 2.95], [-0.58, 1.0, 0], 'g'], [T6 - 0.02, [-0.6, 1.05, 2.8], [-0.62, 0.99, 0], 'r'], [T6 + 0.12, [0.0, 1.05, 2.95], [0.0, 1.0, 0], 'g'], [TF - 0.02, [0.02, 1.05, 2.85], [0.0, 1.0, 0], 'r'], [TF + 0.12, [0.0, 1.14, 4.9], [0.0, 1.26, 0], 'g'], [D + 0.3, [0.0, 1.1, 4.6], [0.0, 1.2, 0], 'r']]), sacude(s, [[T5, 0.05], [T6, 0.05], [TF, 0.05]]));
  X.luz({ hemi: 0.82, sol: 1.08, solC: 0xfff0dc, contra: 0.9, fondo: 0x0a2f33, suelo: 0x15574f, cal: [1.9, 0.4, 2.7, 2.6, 0xffd9a0], col: [0.8, -2.2, 1.8, 2.0, 0x5ff0dc] }); X.sombra(2.4, 0, 0.8, 0.2); B.cola({ txt: 'NOBODY', off: s < T0 + 0.5 && Math.floor(s * 9) % 3 === 2 });
  const pie = (f) => Math.max(0, Math.sin(s * 15.7 + f)), q = suave(tramo(s, TF, TF + 0.16)), mira = suave(tramo(s, TF - 0.06, TF + 0.14)), ceja = tramo(s, TF + 0.14, TF + 0.3);
  const base = (f, o) => Object.assign({}, SERIO, JARRAS, { ti: [0.13, 0, 0.05, -0.55 * pie(f)], aplasta: 1 + 0.012 * Math.sin(s * 15.7 + f), cab: [0.03, 0.24 * (1 - mira), 0.03 * Math.sin(s * 3.1 + f)], mx: 0.5 * (1 - mira) }, o || {});
  const juez = (p) => { if (ceja > 0) ['cI', 'cD', 'gI', 'gD', 'abre', 'aI', 'aD', 'cejaT', 'enf', 'cejaA'].forEach(k => { p[k] = lerp(p[k] || (k === 'aI' || k === 'aD' ? 1 : 0), JUEZ[k], sale(ceja)); }); return p; };
  // 2027: lleva el bigote colgando y se lo quita de un tirón
  const p0 = base(0, { x: 0.75, z: 0.2, ry: -0.08 }); if (s < T0 + 0.5) { const u = tramo(s, 0.16, 0.34); p0.big = [0, 0.02, 0.02 + 0.5 * u, -0.4, 1]; p0.cI = 0.6; if (s > 0.1) { p0.mi = [lerp(0.14, 0.46, u), lerp(0.6, 0.5, u), 0.36]; p0.di = [-0.2, 1, 0]; p0.pi = [-1, 0, 0]; p0.fi = 0.9; } if (u >= 1) { const a = s - 0.34; p0.big = a < 0.5 ? [0.9 + 1.6 * a, -0.2 + 1.2 * a - 6 * a * a, 0.5, -0.4 + a * 9, 1] : null; } } B.bebe(0, juez(p0));
  // 2026: chupete, y ¡pop!
  const po = s > T6, a6 = s - T6, p1 = base(1.1, { x: 0, z: 0.28, chu: 1, ry: 0 }); if (po && a6 < 0.72) Object.assign(p1, a6 < 0.36 ? PASMO : GOZO, { chu: 0, mx: 0, cab: [-0.04, 0, 0], bw: a6 < 0.14 ? 0.07 : 0.24, mi: [0.4, 0.7, 0.2], di: [0.2, 1, 0], pi: [0, 0, 1], fi: 0, md: [-0.4, 0.7, 0.2], dd: [-0.2, 1, 0], pd: [0, 0, 1], fd: 0 }); if (po) p1.chu = 0; B.bebe(1, juez(p1));
  if (po && a6 < 0.7) { const P = B.BEB[1].punto('nariz'), z = P[2] + 2.6 * a6; X.pon(B.chupeteS, { x: P[0] - 0.12 * a6, y: P[1] - 0.12 + 1.1 * a6 - 2.2 * a6 * a6, z, rx: a6 * 13, rz: a6 * 7, esc: 1 }); F.chispas(s, T6, [P[0], P[1] - 0.12, P[2] + 0.1], 0.45, 12); }
  // 2025: levanta la mano, «¡yo, yo!»
  const ha = s > T5 && s < TF, a5 = s - T5, p2 = base(2.3, { x: -0.75, z: 0.2, ry: 0.08, esc: 1.05 }); if (ha) { const b = Math.abs(Math.sin(a5 * 13)); Object.assign(p2, GOZO, { mx: 0, cab: [-0.03, 0, 0.06 * Math.sin(a5 * 13)], md: [-0.34, 0.86 + 0.05 * b, 0.12], cd: [-1, -0.2, 0], dd: [-0.05, 1, 0], pd: [0, 0, 1], fd: 0, mi: [0.3, 0.2, 0.12], di: [0, -1, 0.3], fi: 0.6, y: 0.07 * b, ti: [0.13, 0.03 * b, 0.05, 0.3 * b], td: [-0.13, 0.03 * b, 0.05, 0.3 * b] }); F.chispas(s, T5 + 0.04, [-0.75, 1.0, 0.6], 0.5, 14); } B.bebe(2, juez(p2)); void q;
};

// 2 · a) «A federal account for kids»: una hucha en su pedestal se abre sola, clac · b) «opened millions»: no está sola. Cientos, hasta el horizonte, se abren en ola; en todas, el hueco de puntos «$1,000» ·
// c) «doesn't show up»: el bebé se ha tirado de cabeza dentro («HELLO?», y el eco); sale la polilla y cae la pegatina de juguetería: «$1,000 NOT INCLUDED». El bebé asoma sentado en la hucha y mira a cámara.
const E2 = function (t, s, e, W, X, F, V, K, A, B) {
  const M = e.seg[0].marcas, R = e.seg[0].res, { TP, TA, T1, TM, TO, T2, TS } = TT.E2(M, R), D = e.fin - e.ini - 0.3, ES = 1.22, HY = 0.34;
  X.luz({ hemi: 0.86, sol: 1.1, solC: 0xfff0dc, contra: 1.0, fondo: 0x2a1466, suelo: 0x46279a, cal: [1.8, 0.8, 2.8, 3.4, 0xffd9a0], col: [0.9, -2.2, 2.2, 2.4, 0xff8fd0] }); X.sombra(s > T1 && s < T2 ? 4.2 : 2.6, 0, 0.8, 0.4);
  const cam = s < T1 ? via(s, [[0, [0.5, 1.95, 5.6], [0.3, 1.5, 0.9]], [0.22, [0.4, 1.7, 5.35], [0.3, 1.36, 0.9], 'g'], [TP, [0.32, 1.68, 5.2], [0.29, 1.32, 0.9], 'r'], [TA, [0.26, 1.7, 5.05], [0.27, 1.34, 0.9], 'r'], [T1 + 0.05, [0.2, 1.76, 4.8], [0.25, 1.38, 0.9], 'r']])
    : s < T2 ? via(s, [[T1, [0.0, 1.9, 4.6], [0.0, 1.0, 0.4]], [T1 + 0.45, [0.0, 3.3, 6.0], [0.0, 1.0, -1.7], 'g'], [T2 + 0.05, [0.0, 3.9, 6.9], [0.0, 1.05, -2.2], 'r']])
    : via(s, [[T2, [0.12, 2.0, 4.7], [0.0, 1.5, 0.9]], [TS - 0.05, [0.06, 1.96, 4.5], [0.0, 1.5, 0.9], 'r'], [TS + 0.1, [0.0, 1.96, 4.8], [0.0, 1.47, 0.9], 'g'], [D + 0.3, [0.0, 1.94, 4.4], [0.0, 1.52, 0.9], 'r']]);
  camara(W, cam, sacude(s, [[0.2, 0.06], [TP, 0.05], [TA, 0.06], [TM, 0.05], [TO, 0.05], [TS, 0.1]]));
  // la multitud
  const COLS = [0xff9db4, 0xffc46b, 0x86e0d2, 0xa9c4ff]; B.granja(300, (j) => { const f = Math.floor(j / 20), c = j % 20 - 9.5, x = c * 1.04 + (f % 2) * 0.5; if (f === 0 && Math.abs(x) < 1.35) return null; const r = X.azarDe(j, 3), to = T1 + 0.12 + 0.085 * f + 0.1 * r + 0.012 * Math.abs(c), a = s < T2 ? rebote(tramo(s, to, to + 0.17)) : 1, sal = s < T2 ? Math.sin(PI * tramo(s, to, to + 0.24)) : 0; return { x, y: 0.12 * sal, z: -0.55 - f * 1.12, esc: 0.92, sy: 1 + 0.1 * sal, tapa: 1.08 * a, fan: f < 9 ? rebote(tramo(s, to + 0.09, to + 0.3)) : 0, fanY: Math.sin(s * 4 + j), col: COLS[(j * 7 + f) % 4] }; });
  // la hucha del pedestal
  const cae = rebote(tramo(s, 0, 0.24)), ab = s < TA ? 0.06 * Math.max(0, Math.sin(s * 40)) * tramo(s, TA - 0.22, TA) : 1.12 * rebote(tramo(s, TA, TA + 0.2)), den = s >= T2, y0 = HY + lerp(2.4, 0, cae); B.pedestal({ x: 0, z: 0.9 });
  const h = B.guion(s, { abre: 0, bw: 0.1, bc: 0.02, cejaA: -0.2 }, [[0.2, 0.06, { prieto: 1, bw: 0.16, bc: -0.04 }], [0.4, 0.08, { prieto: 0, abre: 0.55, bw: 0.12, bc: 0.06, mx: 0.5 }], [TA, 0.05, Object.assign({}, PASMO, { mx: 0, my: -0.7 })], [TA + 0.34, 0.12, Object.assign({}, GOZO, { mx: 0.4, my: 0, bl: 0.3 })], [T2 - 0.02, 0.02, Object.assign({}, PASMO, { my: -0.8, mx: 0, pup: 0.7, bw: 0.12, bd: 0.03, bu: 0.0, bo: 0.02 })], [TS, 0.05, { prieto: 1, bw: 0.26, bd: 0.03, bo: 0.03 }], [TS + 0.26, 0.12, { prieto: 0, abre: 0.9, my: 0.7, mx: 0, cejaA: 0.5, cejaT: -0.9, bw: 0.24, bc: 0.02, bd: 0.02, bo: 0.03, pup: 0.9 }]]);
  B.hucha(Object.assign(h, { x: 0, y: y0, z: 0.9, esc: ES, tapa: ab, aplasta: 1 - 0.16 * imp(s, 0.2, 9) * Math.cos((s - 0.2) * 30) + 0.1 * imp(s, TA, 8) - 0.1 * imp(s, TS, 9), lado: den && s < TS ? 0.045 * Math.sin(s * 21) : 0.02 * Math.sin(s * 5), ry: s < T1 ? 0.12 : 0 }));
  F.humo(s, 0.2, [-0.5, HY + 0.05, 1.3], 0.35, 8, [-0.6, 0], 0.5); F.humo(s, 0.2, [0.5, HY + 0.05, 1.3], 0.35, 8, [0.6, 0], 0.5);
  if (s > TA && s < T2) { const u = tramo(s, TA, TA + 0.3); X.halo({ x: 0, y: y0 + 1.15, z: 0.9, esc: 1.6 * u, op: 0.75 * (1 - 0.5 * tramo(s, TA + 0.3, T1)), color: 0xffe9a8 }); }
  if (s > TA + 0.1 && s < T2) B.fantasma({ x: 0, y: y0 + 1.42 + 0.03 * Math.sin(s * 5), z: 0.95, esc: 1.1 * rebote(tramo(s, TA + 0.1, TA + 0.3)), rz: 0.05 * Math.sin(s * 6) });
  if (s < T1 && s > TP - 0.12) { const u = tramo(s, TP - 0.12, TP), k = s < TP ? 2.0 - u * u : 1; B.rotulo('fed', ['FEDERAL ACCOUNT', 'FOR KIDS'], { w: 1.9, h: 0.62, k: [0.5, 0.5], fondo: '#13205c', borde: '#ffd766', tinta: ['#ffffff', '#ffd34d'], canto: 0xc98a12 }, { px: 540, py: 1390, d: 1.9, ancho: 800 * k, rz: -0.03 }); }
  // rótulos de la ola
  if (s > TM - 0.1 && s < T2) { const u = tramo(s, TM - 0.1, TM), o = s > TO - 0.1; B.rotulo('mill', 'MILLIONS OPENED', { w: 2.3, h: 0.42, fondo: '#12a150', borde: '#eafff2', canto: 0x0a6b34 }, { px: 540, py: 1290, d: 1.9, ancho: 940 * (s < TM ? 2 - u * u : 1), rz: 0.02 }); if (o) { const v = tramo(s, TO - 0.1, TO); B.rotulo('oct', 'OCTOBER 2026', { w: 1.9, h: 0.38, fondo: '#fffaf0', borde: '#d3121f', tinta: '#d3121f', canto: 0xb00d19 }, { px: 540, py: 1452, d: 1.85, ancho: 640 * (s < TO ? 2 - v * v : 1), rz: -0.035 }); } }
  // el bebé
  const boca_ = [0, HY + 0.74 * ES, 0.9];
  if (!den) {
    const p = B.guion(s, Object.assign({}, JUEZ, { x: 0.9, z: 1.3, ry: -0.42, esc: 0.98, cI: 0, cD: 0, gI: 0, gD: 0, mx: -0.8, cab: [0.02, -0.12, 0], abre: 0.8 }), [[0.0, 0.06, PASMO], [0.2, 0.05, { prieto: 1 }], [0.4, 0.1, Object.assign({}, SERIO, { mx: -0.8, my: -0.1 })], [0.46, 0.2, JARRAS], [TA, 0.05, Object.assign({}, PASMO, { mx: -0.8, my: -0.2 })], [TA + 0.24, 0.12, Object.assign({}, GOZO, ALTO, { mx: -0.7, my: -0.2, pup: 1.3 })]]);
    B.bloque({ x: 0.9, z: 1.3, ry: -0.2 }); p.y = 0.3 + 0.06 * Math.abs(Math.sin((s - TA) * 11)) * (s > TA + 0.24 ? 1 : 0); if (s > T1) { p.ry = -0.35 - 0.3 * tramo(s, T1, T1 + 0.3); p.som = [0, 0.18 * Math.abs(Math.sin(s * 13)), 0, 0, 0, 0.1 * Math.sin(s * 17), 1]; } B.bebe(0, p);
    if (s > T1) B.lluvia(s, 60, { x: [-2.2, 2.2], y: [0.6, 3.6], z: [-1, 1.5], v: 0.9 });
  } else if (s < TS + 0.08) {
    // de cabeza dentro de la hucha: solo se ven el pañal y las piernas
    const f = s * 19; B.bebe(0, Object.assign({}, POSE_, { calvo: 1, x: 0.02 * Math.sin(s * 23), y: boca_[1] + 0.43 + 0.02 * Math.sin(s * 21), z: 0.9, rz: PI + 0.07 * Math.sin(s * 9), ry: 0.0, som: [0, 0, 0, 0, 0, 0, 0], ti: [0.16, -0.12 + 0.05 * Math.sin(f), 0.04 + 0.15 * Math.sin(f), 0.5 * Math.sin(f)], td: [-0.16, -0.12 - 0.05 * Math.sin(f), 0.04 - 0.15 * Math.sin(f), -0.5 * Math.sin(f)], mi: [0.2, 0.62, 0.1], md: [-0.2, 0.62, 0.1] })); B.chistera({ x: 0.74, y: HY - 0.33, z: 1.45, rz: 0.2, rx: 0.1 });
    [[0.0, 'HELLO?', 1], [0.26, 'HELLO?', 0.72], [0.48, 'HELLO?', 0.5]].forEach(([d, tx, k], i) => { const a = s - T2 - 0.05 - d; if (a < 0) return; const u = rebote(tramo(a, 0, 0.14)); X.cifra('eco' + i, tx, { px: [300, 800, 560][i], py: [760, 700, 590][i] - 40 * a, d: 2.0, alto: 118 * k * u, rz: [-0.12, 0.1, -0.05][i], mat: X.TURQ3 }); });
  } else {
    const a = s - TS, sb = rebote(tramo(a, 0.08, 0.26)), p = B.guion(s, Object.assign({}, PASMO, { mi: [0.4, 0.42, 0.2], di: [-0.3, 0.1, 1], pi: [0, -1, 0], md: [-0.4, 0.42, 0.2], dd: [0.3, 0.1, 1], pd: [0, -1, 0], fi: 0.6, fd: 0.6 }), [[TS + 0.42, 0.14, Object.assign({}, JUEZ, { cD: 0, gD: 0, cI: 0, gI: 0, mx: 0 })], [TS + 0.78, 0.22, JUEZ]]); Object.assign(p, { x: 0, y: lerp(boca_[1] - 0.9, boca_[1] - 0.3, sb), z: 0.9, esc: 1.0, som: [0, 0, 0, 0, 0, 0, 0], ti: [0.12, 0.05, 0.1, 0], td: [-0.12, 0.05, 0.1, 0] }); p.lado = 0.03 * Math.sin(s * 3); B.bebe(0, p); B.chistera({ x: 0.74, y: HY - 0.33, z: 1.45, rz: 0.2, rx: 0.1 });
    const C = B.BEB[0].punto([0, 1.13, 0.06]); B.polilla({ x: C[0], y: C[1] + 0.1, z: C[2], esc: 1.0, t: s, al: 0.5 + 0.12 * Math.sin(s * 7), abre: 0.42, rx: -0.1 });
  }
  if (den && s < TS + 0.06 && s > TS - 0.46) { const P = vuelo(s, TS - 0.46, TS + 0.06, [0.1, boca_[1], 1.0], [0.1, boca_[1] + 0.95, 1.3], 0.2); B.polilla({ x: P[0], y: P[1], z: P[2], esc: 1.2, t: s, abre: 0.6 }); }
  if (s > TS - 0.1) { const u = tramo(s, TS - 0.1, TS), g = imp(s, TS, 7); B.pegatina('noinc', ['$1,000', 'NOT INCLUDED'], { px: 540 + 9 * g * Math.sin(s * 88), py: 1330 + 8 * g * Math.cos(s * 77), d: 1.9, ancho: 880 * (s < TS ? 2.2 - 1.2 * u * u : 1 + 0.02 * Math.sin(s * 5)), rz: 0.07 + 0.25 * (1 - u) }); F.chispas(s, TS, X.enPantalla(540, 1330, 1.8), 0.7, 18); }
};

// 3 · a) «one box»: el bebé señala la casilla y salta; entra tu mano con el lápiz (pulsera del hospital: PARENT) y la marca: golpe, confeti y cae el fajo · b) «Form 4547»: la cámara se aleja y sube hasta el número ·
// c) «One page»: el bebé levanta la esquina para ver si hay más. No hay más.
const E3 = function (t, s, e, W, X, F, V, K, A, B) {
  const M = e.seg[0].marcas, D = e.fin - e.ini - 0.3, { TK, TF, TJ, TB, TP } = TT.E3(M), FO = { x: 0, y: 1.86, z: -0.5, ola: 0.6, fase: s * 2 };
  X.luz({ hemi: 0.9, sol: 1.06, solC: 0xfff4e4, contra: 0.7, fondo: 0xf47a2c, suelo: 0xe05f1c, cal: [0.9, 0.6, 2.6, 3.2, 0xffe2b8] }); X.sombra(2.7, 0, 1.4, 0);
  camara(W, via(s, [[0, [-0.5, 1.42, 3.15], [-0.32, 1.2, -0.5]], [TK, [-0.44, 1.38, 2.85], [-0.34, 1.18, -0.5], 'r'], [TF, [-0.46, 1.34, 2.65], [-0.38, 1.16, -0.5], 'r'], [TF + 0.12, [-0.4, 1.36, 3.05], [-0.28, 1.2, -0.5], 'g'], [TB, [-0.3, 1.4, 3.2], [-0.2, 1.28, -0.5], 'r'], [TB + 0.42, [0.0, 2.2, 5.9], [0.0, 2.36, -0.5], 'g'], [TP - 0.03, [0.06, 2.24, 5.6], [0.0, 2.38, -0.5], 'r'], [TP + 0.14, [0.0, 2.2, 5.95], [0.0, 2.37, -0.5], 'g'], [D + 0.3, [-0.06, 2.2, 5.65], [-0.03, 2.35, -0.5], 'r']]), sacude(s, [[TF, 0.12], [TP, 0.07]]));
  const enr = 0.56 * suave(tramo(s, TP + 0.16, TP + 0.44)) + 0.02 * Math.sin(s * 9) * tramo(s, TP + 0.44, TP + 0.5); B.formulario(Object.assign({}, FO, { enr, dcha: 1, rz: 0.012 * Math.sin(s * 30) * imp(s, TF, 6) })); const um = tramo(s, TK, TF); if (um > 0.01) B.marca(FO, um);
  // tu mano con el lápiz
  const en = suave(tramo(s, 0.0, TK - 0.08)), sa = suave(tramo(s, TF + 0.16, TF + 0.55)); if (sa < 1) { const P = B.FOR.punto(B.trazo(um)), off = [lerp(1.5, 0, en) + 1.9 * sa, lerp(-1.3, 0, en) - 1.5 * sa, lerp(0.9, 0.02, en) + 0.7 * sa + 0.12 * Math.sin(PI * tramo(s, TK - 0.14, TK))]; X.pon(B.lapiz, { x: P[0] + off[0], y: P[1] + off[1], z: P[2] + off[2], rx: 0.86, rz: -0.52 + 0.1 * Math.sin(PI * um), esc: 0.92 }); B.lapiz.updateMatrixWorld(true); const H = B.lapiz.localToWorld(new X.T.Vector3(0.05, 0.86, 0.0)).toArray(); B.PAD.pone([H[0] + 1.55, H[1] - 1.9, H[2] + 2.0], [H[0] + 0.24, H[1] - 0.34, H[2] + 0.34], { dedos: [-0.5, 0.75, -0.2], palma: [-0.6, -0.1, -0.7], puno: 0.85, gira: 0.35 }); }
  if (s > TF - 0.02) { const C = B.FOR.punto([B.CASILLA[0] + 0.1, B.CASILLA[1] + 0.1, 0.1]); F.chispas(s, TF, C, 0.9, 26); X.halo({ x: C[0], y: C[1], z: C[2] + 0.1, esc: 1.5, op: 0.9 * imp(s, TF, 8), color: 0xfff1b8 }); K.estalla(s, TF, C, { n: 170, k: 2.6, V: [0.5, 1.3, 0.9], g: 3, dura: 2.0, sem: 11, esc: 1.1 }); }
  // el bebé
  const salta = Math.abs(Math.sin(s * 10.5)), base = { x: -1.0, z: 0.35, esc: 0.92, ry: 0.32 }, va = suave(tramo(s, TB, TB + 0.4));
  if (s < TP) {
    const p = B.guion(s, Object.assign({}, GOZO, { mx: 0.35, my: 0.45, cejaT: 0.5, cejaA: 0.4, bd: 0.18, bl: 0.3, mi: [0.3, 0.98, 0.0], ci: [1, 0.2, 0.2], di: [0.35, 1, -0.3], pi: [0, 0, -1], fi: 0.7, md: [-0.16, 1.05, 0.1], cd: [-1, 0.2, 0.2], dd: [0.3, 1, -0.2], pd: [0, 0, -1], fd: 0.7, cab: [-0.22, 0.12, 0.02] }), [[TF, 0.05, { prieto: 1 }], [TF + 0.14, 0.1, Object.assign({}, GOZO, { mx: 0.1, my: -0.8, cab: [-0.2, 0, 0], mi: [0.3, 0.52, 0.34], di: [0, 0.3, 1], pi: [0, 1, 0], md: [-0.3, 0.52, 0.34], dd: [0, 0.3, 1], pd: [0, 1, 0], fi: 0.1, fd: 0.1 })], [TJ, 0.06, Object.assign({}, PASMO, { my: 0.4 })], [TJ + 0.14, 0.1, Object.assign({}, RISA, { cab: [-0.04, 0, 0] })]]);
    Object.assign(p, base, { x: lerp(-1.0, 0.7, va), z: lerp(0.35, 1.0, va), ry: lerp(0.32, -0.22, va), y: lerp(-0.1, 0.3, va) + (s < TF ? 0.07 * salta : s > TJ + 0.14 ? 0.08 * Math.abs(Math.sin((s - TJ) * 9)) : 0) + 0.25 * Math.sin(PI * va), aplasta: 1 - 0.15 * imp(s, TJ, 8), lado: s > TJ + 0.14 ? 0.1 * Math.sin((s - TJ) * 9) : 0 }); if (s > TJ) p.som = [0, 0.2 * Math.sin(PI * tramo(s, TJ, TJ + 0.22)), 0, 0, 0, 0, 1]; B.bebe(0, p); if (va > 0) B.bloque({ x: 0.71, y: lerp(-0.5, 0, va), z: 1.0, ry: 0.2 });
    if (s > TF + 0.02) { const Q = B.BEB[0].punto([0, 0.56, 0.36]), u = tramo(s, TF + 0.02, TJ), P = [Q[0], lerp(4.6, Q[1], u * u), Q[2]]; B.fajo(0, { x: P[0], y: P[1], z: P[2], rz: u < 1 ? 0.5 * (1 - u) : 0.12 * Math.sin((s - TJ) * 9), rx: -0.12, ry: 0.3, esc: 1.3 }); F.chispas(s, TJ, Q, 0.5, 14); }
    for (let i = 0; i < 26; i++) { const a = s - TF - 0.1 - 0.9 * X.azarDe(i, 1); if (a < 0 || a > 2.6) continue; const y = 4.2 - 1.75 * a; B.suelto(-1.5 + 3.0 * X.azarDe(i, 2) + 0.16 * Math.sin(a * 5 + i), y, -0.25 + 1.2 * X.azarDe(i, 3), 0.7 * Math.sin(a * 5 + i), a * 2 + i, 0.6 * Math.sin(a * 4 + i * 2), 1.15); }
  } else {
    const a = s - TP, p = B.guion(s, Object.assign({}, GOZO, { mx: -0.6, my: 0.4, cab: [0.16, -0.2, 0] }), [[TP + 0.12, 0.1, Object.assign({}, SERIO, { mx: -0.7, my: 0.3, cejaT: 0, cejaA: 0.4 })], [TP + 0.5, 0.1, Object.assign({}, PASMO, { mx: -0.6, my: 0.1 })], [TP + 0.72, 0.12, Object.assign({}, JUEZ, { cab: [0, -0.1, 0.12], cI: 0.9, cD: 0.9, gI: 0, gD: 0, abre: 0.8, aI: 1, aD: 1, md: [-0.44, 0.42, 0.18], dd: [-0.9, 0.5, 0.3], pd: [0, 1, 0.3], ci: [0.3, -1, 0], cd: [-0.3, -1, 0], fi: 0.05, fd: 0.05 })]]); const Q = B.FOR.punto([1.0, -1.42, 0.3]);
    Object.assign(p, { x: 0.62, z: 0.55, y: 0.1, esc: 1.0, ry: -0.5 + 0.4 * suave(tramo(s, TP + 0.6, TP + 0.8)) }); if (s > TP + 0.1) { p.mi = [0.34, 0.98, 0.02]; p.ci = [1, -0.2, -0.2]; p.di = [0.1, 1, -0.2]; p.pi = [0, 0, -1]; p.fi = 0.5; } B.bebe(0, p); void a;
    const u = tramo(s, TP - 0.02, TP + 0.08); B.rotulo('una', ['1 PAGE.', 'THAT’S IT.'], { w: 1.5, h: 0.72, k: [0.5, 0.5], fondo: '#13205c', borde: '#ffd766', tinta: ['#ffd34d', '#ffffff'], canto: 0xc98a12 }, { px: 400, py: 940, d: 2.0, ancho: 620 * (2 - u * u), rz: 0.04 });
  }
};

// 4 · Número de magia. Se quita la chistera, le da un toque y salen dos cartas enormes: «U.S. CITIZEN» y «SOCIAL SECURITY NUMBER». Reverencia… y de la chistera sale también la polilla.
const E4 = function (t, s, e, W, X, F, V, K, A, B) {
  const R = e.seg[0].res, { TQ, C1, C2, TM } = TT.E4(null, R), D = e.fin - e.ini - 0.3;
  X.luz({ hemi: 0.62, sol: 0.9, solC: 0xfff0dc, contra: 0.7, fondo: 0x2a0610, suelo: 0x3a1408, foco: [2.0, 0, 0.5], cal: [1.5, 0.3, 1.0, 2.6, 0xffd08a] }); X.sombra(2.4, 0, 1.0, 0.2); B.telon({});
  camara(W, via(s, [[0, [0.3, 1.15, 3.7], [0.0, 0.98, 0]], [C1 - 0.02, [0.12, 1.2, 3.75], [0.0, 1.02, 0], 'r'], [C1 + 0.14, [-0.06, 1.34, 4.6], [0.0, 1.34, 0], 'g'], [C2 - 0.02, [-0.02, 1.34, 4.45], [0.0, 1.34, 0], 'r'], [C2 + 0.12, [0.04, 1.34, 4.65], [0.0, 1.34, 0], 'g'], [TM, [0.02, 1.32, 4.45], [0.0, 1.32, 0], 'r'], [D + 0.3, [0.0, 1.3, 4.3], [0.0, 1.3, 0], 'r']]), sacude(s, [[C1 + 0.02, 0.06], [C2 + 0.02, 0.06]]));
  // la chistera: de la cabeza a las manos, boca arriba
  const q = suave(tramo(s, TQ, TQ + 0.34)), bote = 0.05 * (imp(s, C1 - 0.02, 7) + imp(s, C2 - 0.02, 7)), Hh = [0, 0.5 - bote, 0.52];
  const p = B.guion(s, Object.assign({}, GOZO, { mx: 0, my: 0, mi: [0.4, 1.0, 0.1], di: [-0.4, 1, 0], pi: [-1, 0, 0], md: [-0.4, 1.0, 0.1], dd: [0.4, 1, 0], pd: [1, 0, 0], fi: 0.5, fd: 0.5, bd: 0.14 }), [[TQ, 0.34, { mi: [0.3, 0.36, 0.42], di: [0, 0.4, 1], pi: [-1, 0, 0], md: [-0.3, 0.36, 0.42], dd: [0, 0.4, 1], pd: [1, 0, 0], ci: [1, -0.5, 0], cd: [-1, -0.5, 0] }], [TQ + 0.3, 0.14, Object.assign({}, SERIO, { my: 0.9, cejaA: 0.7, cejaT: 0, enf: 0, cab: [0.2, 0, 0], bw: 0.1 })], [C1 - 0.02, 0.06, Object.assign({}, GOZO, { my: -0.8, mx: -0.5, cab: [-0.1, -0.1, 0] })], [C1 + 0.45, 0.14, Object.assign({}, SERIO, { my: 0.9, cejaA: 0.7, cejaT: 0, enf: 0, cab: [0.18, 0, 0], bw: 0.1 })], [C2 - 0.02, 0.06, Object.assign({}, GOZO, { my: -0.8, mx: 0.5, cab: [-0.1, 0.1, 0] })], [C2 + 0.36, 0.14, Object.assign({}, RISA, { cab: [0.05, 0, 0] })], [TM + 0.1, 0.08, Object.assign({}, PASMO, { my: 0.2, mx: 0.3, cejaT: 0 })], [TM + 0.34, 0.14, Object.assign({}, JUEZ, { cI: 0, gI: 0, cab: [0.02, 0, 0] })]]);
  Object.assign(p, { som: [0, 0, 0, 0, 0, 0, 0], y: 0.02 * Math.abs(Math.sin(s * 9)), lado: 0.04 * Math.sin(s * 4.5), esc: 1.05 }); B.bebe(0, p);
  { const a = [0.0, 0.5 + RB_ * 0.8 + 0.27, 0.0].map((v, i) => v * (i === 1 ? 1.05 : 1)), h = [0, 1, 2].map(i => lerp(a[i], Hh[i], q) + (i === 1 ? 0.35 * Math.sin(PI * q) : 0)); B.chistera({ x: h[0], y: h[1], z: h[2], rx: lerp(-0.1, PI + 0.28, q), rz: lerp(-0.13, 0, q) + 0.05 * Math.sin(s * 30) * (imp(s, C1 - 0.3, 5) - imp(s, C1, 30)), esc: 1.05 }); }
  const bocaS = [0, Hh[1] + 0.02, Hh[2]], brillo = (t0) => { if (s > t0 - 0.22 && s < t0 + 0.4) X.halo({ x: bocaS[0], y: bocaS[1] + 0.1, z: bocaS[2], esc: 1.0, op: 0.5 * Math.min(1, tramo(s, t0 - 0.22, t0)) * (1 - tramo(s, t0 + 0.05, t0 + 0.4)), color: 0xffe08a }); }; brillo(C1); brillo(C2);
  // las cartas
  [[C1, -0.53, 1.74, 0.07], [C2, 0.53, 1.74, -0.06]].forEach(([t0, x, y, rz], i) => { if (s < t0 - 0.06) return; const u = tramo(s, t0 - 0.06, t0 + 0.2), w = sale(u), re = rebote(u); B.cartas(i, { x: lerp(bocaS[0], x, w), y: lerp(bocaS[1], y, w) + 0.35 * Math.sin(PI * u) + 0.02 * Math.sin(s * 3 + i * 2), z: lerp(bocaS[2], -0.5, w), ry: (1 - w) * (i ? 7 : -7) + 0.07 * Math.sin(s * 2.3 + i), rz: rz + 0.02 * Math.sin(s * 2.7 + i), esc: lerp(0.2, 1.02, re) }); F.chispas(s, t0 + 0.12, [x, y, -0.3], 0.8, 22); K.estalla(s, t0, bocaS, { n: 70, k: 1.5, V: [i ? 0.8 : -0.8, 2.6, 0.3], g: 3.4, dura: 1.5, sem: 30 + i }); });
  // la polilla, con su saludo
  if (s > TM) { const P = vuelo(s, TM, TM + 0.42, bocaS, [0.02, 1.29, 0.12], 0.16), f = s > TM + 0.42; B.polilla({ x: P[0], y: P[1] + (f ? 0.02 * Math.sin(s * 8) : 0), z: P[2], esc: 1.02, t: s, al: f ? 0.45 + 0.12 * Math.sin(s * 8) : null, abre: 0.5, my: 0.1, rx: f ? 0.45 * Math.sin(PI * tramo(s, TM + 0.5, TM + 0.9)) : 0 }); }
};

// 5 · a) «invested»: el fajo entra en la hucha, la tapa se cierra y la hucha lo saborea · b) «locked»: le cae un candado enorme; el bebé intenta morderlo con su único diente · c) «eighteen»: los años pasan
// volando, 2027 → 2045; al bebé le salen el birrete y un bigote de verdad, y el candado se abre.
const E5 = function (t, s, e, W, X, F, V, K, A, B) {
  const M = e.seg[0].marcas, R = e.seg[0].res, { TI, TC, TL, TM, T3, TY } = TT.E5(M, R), D = e.fin - e.ini - 0.3, PX = -0.36, ES = 1.45;
  const anio = s < T3 ? 2027 : 2027 + 18 * Math.pow(tramo(s, T3, TY), 1.15), ab = s > TY + 0.1, fl = s > T3 && s < TY ? 0.5 + 0.5 * Math.sin((anio - 2027) * 2 * PI) : 1;
  B.luzCuarto({ hemi: 0.4 + 0.42 * fl, sol: 0.45 + 0.7 * fl }); X.sombra(2.6, 0, 1.1, 0.3); B.cuarto();
  camara(W, via(s, [[0, [0.2, 1.4, 4.7], [0.0, 1.16, 0.2]], [TI, [0.1, 1.36, 4.4], [0.0, 1.14, 0.2], 'r'], [TC, [0.0, 1.36, 4.3], [0.0, 1.14, 0.2], 'r'], [TL - 0.02, [-0.1, 1.4, 4.45], [0.0, 1.2, 0.2], 'r'], [TL + 0.12, [0.0, 1.36, 4.85], [0.0, 1.18, 0.2], 'g'], [TM, [0.1, 1.3, 4.0], [0.02, 1.14, 0.4], 'r'], [T3 - 0.06, [0.16, 1.24, 3.2], [0.0, 1.06, 0.6], 'r'], [T3 + 0.12, [0.0, 1.46, 5.0], [0.0, 1.42, 0.2], 'g'], [TY, [0.0, 1.46, 4.8], [0.0, 1.42, 0.2], 'r'], [D + 0.3, [0.02, 1.42, 4.5], [0.02, 1.38, 0.2], 'r']]), sacude(s, [[TI + 0.16, 0.04], [TL, 0.13], [TM + 0.08, 0.05], [TY, 0.08]]));
  // la hucha
  const tapa = s < TI + 0.1 ? 1.12 : s < TY + 0.1 ? 1.12 * Math.pow(1 - tramo(s, TI + 0.1, TI + 0.2), 1.6) : 1.12 * rebote(tramo(s, TY + 0.1, TY + 0.3)), mas = s > TI + 0.2 && s < TC + 0.3 ? 1 : 0;
  const h = B.guion(s, Object.assign({}, PASMO, { my: -0.8, mx: 0.2, pup: 1.1 }), [[TI + 0.18, 0.05, { prieto: 1, bw: 0.18, bu: 0, bd: 0, bc: 0.02 }], [TI + 0.34, 0.1, { prieto: 0, feliz: 1, bc: 0.1, bw: 0.24, rubor: 1, cejaA: 0.8 }], [TL - 0.16, 0.08, Object.assign({}, PASMO, { my: -1 })], [TL, 0.04, { prieto: 1, bw: 0.28, bd: 0.05, bo: 0.03 }], [TL + 0.26, 0.12, { prieto: 0, abre: 0.8, bo: 0, my: 0.8, mx: 0.2, bw: 0.16, bd: 0, bu: 0, bc: -0.03, cejaT: -0.5 }], [T3, 0.1, { my: 0, mx: 0, abre: 0.5, cejaT: 0 }], [TY + 0.1, 0.08, Object.assign({}, GOZO, { my: -0.2 })]]);
  B.hucha(Object.assign(h, { x: PX, z: 0, esc: ES, tapa, aplasta: 1 - 0.05 * mas * Math.abs(Math.sin(s * 17)) - 0.17 * imp(s, TL, 8) * Math.cos((s - TL) * 28) + 0.05 * (s > TY ? imp(s, TY + 0.1, 6) : 0), lado: mas * 0.04 * Math.sin(s * 17), ry: 0.1 }));
  const bocaH = [PX, 0.76 * ES, 0];
  // el fajo entra
  if (s < TI + 0.12) { const u = tramo(s, 0.1, TI + 0.12), A0 = [0.72, 1.2, 0.8], w = suave(u); B.fajo(0, { x: lerp(A0[0], bocaH[0], w), y: lerp(A0[1], bocaH[1] - 0.12, w) + 1.0 * Math.sin(PI * u) * (1 - 0.3 * u), z: lerp(A0[2], bocaH[2], w), rz: u * 6.283, esc: lerp(1.35, 1.0, w) }); }
  if (s > TI + 0.18) F.chispas(s, TI + 0.18, [bocaH[0], bocaH[1], 0.5], 0.7, 14);
  if (s > TI + 0.14 && s < TL - 0.02) { const u = tramo(s, TI + 0.14, TI + 0.24); B.rotulo('inv', 'INVESTED', { w: 1.6, h: 0.42, fondo: '#12a150', borde: '#eafff2', canto: 0x0a6b34 }, { px: 540, py: 1330, d: 1.9, ancho: 660 * (2 - u * u), rz: -0.03 }); }
  // el candado
  const Kc = [PX, 0.62, 0.86]; if (s > TL - 0.2) { const u = tramo(s, TL - 0.2, TL), g = imp(s, TL, 6), cae = ab ? tramo(s, TY + 0.12, TY + 0.55) : 0; B.candado({ x: Kc[0] + 0.02 * g * Math.sin(s * 70) - 0.25 * cae, y: lerp(4.2, Kc[1], u * u) + 0.1 * g * Math.abs(Math.sin((s - TL) * 18)) - 0.25 * cae * cae, z: Kc[2] + 0.35 * cae, rz: 0.05 * Math.sin((s - TL) * 14) * imp(s, TL, 3) + 0.35 * cae, rx: 0.2 * cae, arco: ab ? rebote(tramo(s, TY + 0.02, TY + 0.14)) : 1 - tramo(s, TL, TL + 0.08), esc: 0.98 }); F.golpe(2, s, TL, [Kc[0] - 0.4, Kc[1] + 0.35, Kc[2] + 0.35], 0.3); [-1, 1].forEach(l => F.humo(s, TL, [PX + l * 0.6, 0.06, 0.7], 0.45, 9, [l * 0.7, 0.1], 0.6)); }
  // el bebé
  const mu = suave(tramo(s, TM - 0.06, TM + 0.08)), vu = suave(tramo(s, T3 - 0.12, T3 + 0.04)), tib = s > TM + 0.06 && s < T3 - 0.08;
  const p = B.guion(s, Object.assign({}, GOZO, { mx: -0.6, my: -0.2, mi: [0.34, 0.7, 0.2], di: [0.2, 1, 0], pi: [0, 0, 1], fi: 0, md: [-0.46, 0.66, 0.24], dd: [-0.8, 0.5, 0], pd: [0, 1, 0], fd: 0 }), [[TI + 0.2, 0.1, Object.assign({}, RISA, ALTO)], [TL - 0.02, 0.05, Object.assign({}, PASMO, { mx: -0.7, mi: [0.35, 0.4, 0.2], md: [-0.35, 0.4, 0.2], fi: 0.3, fd: 0.3 })], [TM - 0.12, 0.1, Object.assign({}, SERIO, { mx: -0.8 })], [TM, 0.06, { bw: 0.26, bu: 0.05, bd: 0.13, bl: 0.3, prieto: 1, cejaT: 0.8 }], [T3, 0.06, Object.assign({}, SERIO, JARRAS, { abre: 0.5, cejaT: 0, enf: 0, mx: 0 })], [TY + 0.04, 0.08, Object.assign({}, PASMO, { mx: -0.6 })], [TY + 0.44, 0.16, Object.assign({}, JUEZ, { bc: 0.05, bw: 0.17 })]]);
  Object.assign(p, { x: lerp(0.62, 0.24, mu) + vu * 0.4, y: lerp(0, 0.3, mu) - 0.3 * vu, z: lerp(0.75, 0.72, mu) + vu * 0.1, ry: lerp(-0.45, -0.72, mu) + vu * 0.57, esc: 1.06 }); if (tib) { p.lado = -0.05 + 0.05 * Math.sin(s * 46); p.cab = [0.06 * Math.sin(s * 52), 0.1, 0.08 * Math.sin(s * 40)]; const G = [Kc[0] - 0.1, Kc[1] + 0.82, Kc[2] + 0.02], G2 = [Kc[0] + 0.34, Kc[1] + 0.12, Kc[2] + 0.2]; B.bloque({ x: 0.26, z: 0.72, ry: -0.3 }); p.mi = B.aLocal(p, G2); p.md = B.aLocal(p, G); p.di = p.dd = [0, 0.3, -1]; p.fi = p.fd = 0.7; }
  const ed = tramo(s, T3 + 0.1, TY); p.bir = s > TY - 0.1 ? rebote(tramo(s, TY - 0.1, TY + 0.1)) : 0; if (s > T3) { const k = 1 - tramo(s, TY - 0.14, TY - 0.02); p.som = [0, 1.6 * (1 - k), 0, 0, 0, 2 * (1 - k), k > 0.01 ? 1 : 0]; } if (ed > 0.05) p.big = [0, 0, 0, 0, 0.8 * suave(ed)]; if (s > T3 && s < TY) p.aplasta = 1 + 0.03 * Math.sin(anio * 9); B.bebe(0, p);
  if (tib) { const N = B.BEB[0].punto('nariz'); [0, 1, 2].forEach(i => F.chispas(s, TM + 0.1 + 0.26 * i, [N[0] - 0.12, N[1] - 0.13, N[2] + 0.1], 0.32, 9)); }
  // contador de años
  if (s > T3 - 0.06) { const u = rebote(tramo(s, T3 - 0.06, T3 + 0.14)); B.anos({ x: 0, y: lerp(3.6, 2.0, u), z: -0.1, v: s < TY ? anio : 2045, esc: 0.98, rz: 0.03 * Math.sin(s * 40) * (s < TY ? 1 : imp(s, TY, 6)) }); F.chispas(s, TY, [0, 2.0, 0.3], 1.2, 30); }
  if (ab) { X.halo({ x: bocaH[0], y: bocaH[1] + 0.3, z: 0, esc: 2.2, op: 0.8 * tramo(s, TY + 0.1, TY + 0.3), color: 0xffe08a }); K.estalla(s, TY + 0.12, [bocaH[0], bocaH[1], 0.1], { n: 130, k: 1.8, V: [0, 3.0, 0.4], g: 3.2, dura: 2.0, sem: 51 }); }
};

// 6 · a) El tablero para capturar, con los padres nuevos dormidos encima y el bebé vigilando en medio; un avión de papel despierta a la madre, y ella a él · b) la caja fuerte otra vez, ahora con los $1,000 dentro:
// portazo, se sacude las manos… y vuelve a tirar de la puerta: el último fotograma es el primero.
const E6 = function (t, s, e, W, X, F, V, K, A, B) {
  const M = e.seg[0].marcas, FIN = e.fin - e.ini, { TV, TA, TB } = TT.E6(M, null, FIN);
  if (s < TV) {
    const ent = rebote(tramo(s, 0, 0.26)), sal = Math.pow(tramo(s, TV - 0.16, TV), 2), dY = lerp(2.6, 0, ent) - 3.2 * sal;
    B.luzCuarto({ hemi: 0.86 }); X.sombra(2.4, 0, 1.2, 0.3); B.cuarto(); camara(W, via(s, [[0, [0.0, 1.66, 5.05], [0.0, 1.66, 0.3]], [0.28, [0.0, 1.66, 5.05], [0.0, 1.66, 0.3], 'r'], [TV, [0.0, 1.64, 4.86], [0.0, 1.64, 0.3], 'r']]), sacude(s, [[0.2, 0.05], [TA, 0.03]]));
    const YB = 1.4, ZB = 0.32, top = YB + B.TH / 2 + 0.03; B.tablero({ x: 0, y: YB + dY, z: ZB, rz: 0.01 * Math.sin(s * 40) * imp(s, 0.2, 5) });
    // los padres: la mejilla en el borde del tablero, una mano por encima
    const dor = (f) => 0.5 + 0.5 * Math.sin(s * 2.6 + f), des = (t0) => [[t0, 0.06, Object.assign({}, PASMO, { bw: 0.12, bd: 0.14, bu: 0.05, cab: [0.02, 0, 0], cuello: 0.03 })], [t0 + 0.7, 0.2, { abre: 1.0, ojoG: 1, pup: 1, my: 0.9, mx: 0, cab: [0.3, 0, 0], bd: 0.04, bu: 0.01, bw: 0.12, cejaT: -0.2, cejaA: 0.6 }]];
    const pm = B.guion(s, { abre: 0, cejaA: -0.4, cejaT: -0.3, bw: 0.1, bu: 0.02, bd: 0.05 + 0.03 * dor(0), bc: 0, cab: [0.12, 0.1, 0.42] }, des(TA)), pp = B.guion(s, { abre: 0, cejaA: -0.4, cejaT: -0.2, bw: 0.12, bu: 0.02, bd: 0.07 + 0.05 * dor(2), bc: 0, cab: [0.1, -0.1, -0.46] }, des(TB));
    const yM = top - 1.3, yP = top - 1.36, mano = (k, x) => ({ ['m' + k]: null }); void mano;
    const lim_ = (p, o) => { const q = {}; for (const k in p) if (!['mi', 'md', 'ci', 'cd', 'di', 'dd', 'pi', 'pd', 'fi', 'fd', 'ti', 'td', 'som', 'big', 'chu', 'bir', 'die', 'sube', 'rx', 'rz', 'aI', 'aD', 'cI', 'cD', 'gI', 'gD'].includes(k)) q[k] = p[k]; return Object.assign(q, o); };
    const zM = ZB - 0.34; B.padres('ma', lim_(pm, { x: -0.62, y: yM + dY - 0.02 * dor(0) * (s < TA ? 1 : 0), z: zM, md: [-0.16, 1.26, 0.42], dd: [0.1, -0.3, 1], pd: [0, -1, 0.2], cd: [-1, 0.2, 0.3], fd: 0.35, mi: [0.14, 1.27, 0.42], di: [0, -0.3, 1], pi: [0, -1, 0.2], ci: [1, 0.2, 0.3], fi: 0.35 }));
    B.padres('pa', lim_(pp, { x: 0.63, y: yP + dY - 0.025 * dor(2) * (s < TB ? 1 : 0), z: zM, md: [-0.16, 1.32, 0.42], dd: [0, -0.3, 1], pd: [0, -1, 0.2], cd: [-1, 0.2, 0.3], fd: 0.35, mi: [0.18, 1.32, 0.42], di: [-0.1, -0.3, 1], pi: [0, -1, 0.2], ci: [1, 0.2, 0.3], fi: 0.35 }));
    // el bebé, en medio
    const pb = B.guion(s, Object.assign({}, JUEZ, { cI: 0, cD: 0, gI: 0, gD: 0, abre: 0.7, mx: -0.9, my: 0.1, mi: [0.26, 0.42, 0.3], md: [-0.26, 0.42, 0.3], di: [0, -0.2, 1], dd: [0, -0.2, 1], pi: [0, -1, 0], pd: [0, -1, 0], fi: 0.4, fd: 0.4 }), [[0.5, 0.12, { mx: 0.9 }], [TA - 0.12, 0.1, { mx: -0.9 }], [TA, 0.06, Object.assign({}, PASMO, { mx: -0.9 })], [TB, 0.08, { mx: 0.9 }], [TB + 0.4, 0.16, Object.assign({}, RISA, { cab: [0.05, 0, 0] })], [TB + 1.3, 0.2, Object.assign({}, JUEZ, { bc: 0.05, bw: 0.17, cab: [0.05, 0, 0] })]]);
    Object.assign(pb, { x: 0.0, y: top - 0.33 + dY + 0.02 * Math.sin(s * 3), z: ZB - 0.3, esc: 0.74 }); B.bebe(0, pb);
    // zetas y avión
    if (s < TB) [0, 1, 2, 3].forEach(i => { const pa = i % 2, t1 = pa ? TB : TA; if (s > t1) return; const q = ((s * 0.8 + i / 4) % 1); X.cifra('zz' + i, 'Z', { px: (pa ? 930 : 150) + 40 * Math.sin(q * 6 + i), py: 560 - 190 * q, d: 1.9, alto: (34 + 46 * q) * Math.sin(PI * Math.min(1, q * 1.1)) + 1, rz: 0.2 * Math.sin(q * 5), mat: X.TURQ3 }); });
    { const u = tramo(s, TA - 0.55, TA), Q = [-0.6, top + 0.32, ZB + 0.05]; if (s > TA - 0.55 && s < TA + 0.7) { const a = Math.max(0, s - TA), w = suave(u), S0 = [0.9, 0.2, 3.4]; X.pon(X.avion, { x: lerp(S0[0], Q[0], w) - 0.3 * a, y: lerp(S0[1], Q[1], w) + 0.35 * Math.sin(PI * u) + 0.9 * a - 3.2 * a * a, z: lerp(S0[2], Q[2], w) + 0.5 * a, ry: PI + 0.5 + a * 5, rx: 0.35, rz: 0.3 * Math.sin(s * 9) + a * 6, esc: 0.42 }); } F.golpe(0, s, TA, [Q[0], Q[1], Q[2] + 0.2], 0.24); F.chispas(s, TB, [0.62, top + 0.34, ZB + 0.3], 0.5, 12); }
  } else {
    const q = s - FIN, T1 = -0.98, u = tramo(q, -1.2, T1), tira = Math.pow(tramo(q, -0.24, 0), 1.7), ang = q < T1 ? 2.02 * (1 - u * u) : ANG0 * tira + 0.03 * Math.abs(Math.sin((q - T1) * 30)) * imp(q, T1, 10), g = imp(q, T1, 7);
    camara(W, via(q, [[-1.3, [0.1, 1.24, 4.5], [0.06, 1.22, 0]], [T1, [0.06, 1.22, 4.65], [0.04, 1.22, 0], 'r'], [T1 + 0.12, [0.0, 1.2, 5.05], [0.0, 1.24, 0], 'g'], [0, CAM0[0], CAM0[1], 'r']]), sacude(q, [[T1, 0.11], [0.0, 0.03]]));
    B.luzCuarto(); X.sombra(2.6, 0, 1.0, 0.3); B.cuarto(); K.fuegos(q + 0.35, [[0.0, 1.7, -1.75, 2.55, -2.25, 0.42, 0xff4d8d], [0.6, 1.9, -1.25, 2.9, -2.25, 0.36, 0xffd23f], [1.1, 1.6, -1.6, 3.0, -2.25, 0.4, 0x38e8c6]]);
    B.cajaF(Object.assign({}, CJ0, { ang, rueda: -5 * (1 - tramo(q, T1, T1 + 0.5)) * (q > T1 ? 1 : 0), plR: 0.05 * Math.sin(q * 40) * g })); if (q < T1) { B.fajo(0, { x: CJ0.x, y: 0.53, z: -0.55, esc: 1.5, ry: 0.1 }); X.halo({ x: CJ0.x, y: 0.7, z: -0.5, esc: 1.9, op: 0.6, color: 0xffe08a }); }
    B.mil(Object.assign({}, MIL0, { t: q, py: MIL0.py + 9 * Math.sin(q * 70) * g, tie: g, ry: 0.1 * Math.sin(q * 2.2) }));
    const pl = 0.5 + 0.5 * Math.sin((q - T1) * 24), p = B.guion(q, Object.assign({}, GOZO, { mx: -0.7, my: 0.05, md: [-0.5, 0.5, 0.36], dd: [-1, 0.3, 0.2], pd: [-0.6, 0, -0.8], fd: 0, mi: [0.3, 0.45, 0.25], fi: 0.2 }), [[T1 + 0.02, 0.05, { prieto: 1, bw: 0.24, bd: 0.05 }], [T1 + 0.14, 0.08, Object.assign({}, JUEZ, { bc: 0.06, bw: 0.18, mx: 0, cI: 0, gI: 0, cab: [0.02, 0.42, 0], mi: [0.07, 0.28, 0.36], di: [-0.3, 1, 0.2], pi: [-1, 0, 0], md: [-0.07, 0.28, 0.36], dd: [0.3, 1, 0.2], pd: [1, 0, 0], ci: [1, -0.4, 0], cd: [-1, -0.4, 0], fi: 0.05, fd: 0.05 })], [-0.36, 0.2, Object.assign({}, GOZO, { mx: -0.75, my: 0.05, cab: [0.02, -0.06, 0.05], lado: -0.13, fi: 0.75, fd: 0.75 })]]);
    Object.assign(p, CB0); if (q > T1 + 0.2 && q < -0.36) { const v = 0.14 * pl; p.mi = [0.05 + v, 0.27 + 0.08 * pl, 0.36]; p.md = [-0.05 - v, 0.27 - 0.08 * pl, 0.36]; } B.bloque({ x: CB0.x + 0.02, z: CB0.z + 0.02, ry: -0.2 });
    if (q > -0.36) { const Q = [B.CJF.dw / 2 + 0.05, -0.3, 0.06], a = B.CJF.enPuerta(Q), b = B.CJF.enPuerta([Q[0], Q[1] - 0.22, Q[2]]), f = suave(tramo(q, -0.36, -0.2)), ma = B.aLocal(p, a), mb = B.aLocal(p, b), L = (z, y) => z.map((n, i) => lerp(y[i], n, f)); p.mi = L(ma, p.mi); p.md = L(mb, p.md); }
    p.aplasta = 1 - 0.1 * imp(q, T1, 11); p.som = [0, 0.3 * Math.sin(PI * tramo(q, T1, T1 + 0.24)), 0, 0, 0, 0, 1]; B.bebe(0, p); [-1, 1].forEach(l => F.humo(q + 10, T1 + 10, [CJ0.x + l * 0.8, 0.6 + 0.5 * l, 0.3], 0.35, 7, [l * 0.6, 0], 0.5)); F.chispas(q, T1, [0.3, 1.0, 0.6], 0.8, 18);
  }
};
const TEXTO = `The New Year's baby can get $1,000 from the U.S. Treasury. If someone asks.

It's the same for U.S. citizen babies born from January 1, 2025 through December 31, 2028. The money goes into a federal account for kids. In October, Treasury opened one for over 60 million kids who didn't have it yet. But an open account doesn't mean the $1,000 is in there. A parent has to ask.

How to ask:

1. Start at IRS.gov/Form4547. It's one page. You can send it through your IRS online account, the program's official app, or with your tax return.
2. Check the box for the $1,000.
3. Names, birth dates and Social Security numbers have to match the Social Security records.
4. Claim the account. They verify it's really you. Treasury says the $1,000 only comes after that.

Good to know:
• Just had the baby? The Social Security number comes first. The easy way is at the hospital, with the birth certificate paperwork.
• It's invested in funds that track U.S. stock indexes, so it can go up or down.
• It stays locked until January 1 of the year your kid turns 18. After that, IRA rules apply: taking it out can mean taxes, plus an extra 10% in some cases.

Send this to the newest parents you know. They're tired. They probably never saw the box.

Educational only, not financial or tax advice.

Sources: IRS (Form 4547 instructions, November 6, 2026 update), U.S. Treasury (October 1, 2026), Social Security Administration.

#newparents #newborn #parenting #personalfinance`;
const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .nota { position: absolute; left: 50%; white-space: nowrap; top: 1546px; max-width: 920px; font: 600 24px/1.34 ${MONO}; color: #d3dcea; background: rgba(7,11,22,.84); border-radius: 10px; padding: 7px 14px; opacity: 0; }
  .velo { position: absolute; left: 0; right: 0; top: 0; height: 620px; background: linear-gradient(rgba(7,11,22,.9) 0, rgba(7,11,22,.88) 430px, rgba(7,11,22,.5) 510px, rgba(7,11,22,0) 620px); }
`;
const nota = (txt) => `<div class="nota" data-t="translateX(-50%)">${txt}</div>`;
const ESCENAS = [
  { html: () => '', anim: function () {} },
  { html: () => nota('Born Jan 1, 2025 through Dec 31, 2028 · IRS'), anim: function (s, e, el) { ver(el.querySelector('.nota'), s, e.seg[0].marcas[0] + 0.2, 9); } },
  { html: () => nota('U.S. Treasury, Oct 1, 2026: over 60 million'), anim: function (s, e, el) { ver(el.querySelector('.nota'), s, e.seg[0].res[1].ini + 0.1, e.seg[0].marcas[3] - 0.14); } },
  { html: () => '<div class="velo"></div>', anim: function (s, e, el) { el.style.opacity = 1; } },   // papel blanco detrás del subtítulo: velo oscuro

  { html: () => '', anim: function () {} },
  { html: () => nota('U.S. stock index funds. Can go up or down'), anim: function (s, e, el) { ver(el.querySelector('.nota'), s, e.seg[0].res[0].ini + 0.14, e.seg[0].res[1].ini - 0.1); } },
  { html: () => '', anim: function () {} }
];
// ——— efectos de sonido, en su sitio (cache-voz/sfx-*.wav). Los «beb-*» son propios de este Reel. ———
const golpes = (L) => {
  const g = [], E = L.escenas.map((e, k) => { const M = e.seg.flatMap(q => q.marcas), R = e.seg.flatMap(q => q.res), FIN = e.fin - e.ini; return Object.assign({ i: e.ini, FIN }, TT['E' + k](M, R, FIN)); });
  const pon = (k, t, n, vol, fin) => g.push({ t: Math.max(0, E[k].i + t), archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: E[k].i + fin } : {}) });
  { const { TS, TC, TF, TG, TP, TB } = E[0]; pon(0, 0, 'beb-cofre', 0.5); pon(0, 0.36, 'beb-aleteo', 0.24); pon(0, 0.56, 'jer-boing', 0.13); pon(0, TS - 0.01, 'abu-sello', 0.36); pon(0, TS + 0.08, 'beb-aleteo', 0.14); pon(0, TS + 0.72, 'beb-ceja', 0.18); pon(0, TC - 0.08, 'whoosh', 0.24); pon(0, TC, 'dec-brillo', 0.12); pon(0, TF - 0.02, 'abu-muelle', 0.16); pon(0, TG, 'paq-tiron', 0.2, TG + 0.4); pon(0, TP - 0.19, 'fsa-reja', 0.2); pon(0, TB - 0.03, 'pop', 0.3); pon(0, TB, 'abu-muelle', 0.13); pon(0, TB + 0.62, 'beb-cae', 0.24); }
  { const { T0, T5, T6, TF } = E[1]; pon(1, 0.16, 'ayu-rasga', 0.15); pon(1, T0 - 0.06, 'whoosh', 0.18); pon(1, T0 + 0.12, 'ott-neon', 0.14); pon(1, T0 + 0.1, 'beb-pies', 0.14, T5); pon(1, T5, 'pop', 0.16); pon(1, T5 + 0.05, 'ayu-bebe', 0.09); pon(1, T6 - 0.02, 'fir-tapon', 0.34); pon(1, TF - 0.08, 'whoosh', 0.14); pon(1, TF + 0.16, 'beb-ceja', 0.24); }
  { const { TP, TA, T1, TM, TO, T2, TS } = E[2]; pon(2, 0.19, 'abu-aplasta', 0.32); pon(2, 0.24, 'jer-oinc', 0.22); pon(2, TP - 0.02, 'abu-sello', 0.24); pon(2, TA - 0.01, 'dec-tapa', 0.3); pon(2, TA + 0.06, 'dec-brillo', 0.16); pon(2, T1 - 0.02, 'whoosh', 0.22); pon(2, T1 + 0.14, 'beb-clacs', 0.26); pon(2, TM - 0.02, 'abu-sello', 0.24); pon(2, TO - 0.02, 'abu-sello', 0.22); pon(2, T2 - 0.06, 'whoosh', 0.2); pon(2, T2 + 0.05, 'beb-hello', 0.08); pon(2, TS - 0.46, 'beb-aleteo', 0.12); pon(2, TS - 0.02, 'abu-aplasta', 0.22); pon(2, TS + 0.1, 'fir-tapon', 0.2); pon(2, TS + 0.82, 'beb-ceja', 0.09); }
  { const { TK, TF, TJ, TB, TP } = E[3]; pon(3, TK, 'ott-raya', 0.1); pon(3, TF + 0.02, 'abu-sello', 0.36); pon(3, TF + 0.06, 'ding', 0.16); pon(3, TF + 0.06, 'caja', 0.24); pon(3, TJ, 'abu-aplasta', 0.2); pon(3, TB, 'whoosh', 0.18); pon(3, TP - 0.02, 'abu-sello', 0.3); pon(3, TP + 0.2, 'paq-papel', 0.26); pon(3, TP + 0.7, 'beb-cae', 0.07); }
  { const { TQ, C1, C2, TM } = E[4]; pon(4, TQ, 'gas-chistera', 0.24); pon(4, C1 - 0.06, 'pop', 0.2); pon(4, C1, 'dec-brillo', 0.1); pon(4, C2 - 0.06, 'pop', 0.18); pon(4, C2, 'dec-brillo', 0.08); pon(4, TM, 'beb-aleteo', 0.12); }
  { const { TI, TL, TM, T3, TY } = E[5]; pon(5, 0.1, 'abu-sopla', 0.2); pon(5, TI + 0.14, 'dec-tapa', 0.22); pon(5, TI + 0.62, 'caj-gulp1', 0.2); pon(5, TL - 0.03, 'pat-clonc', 0.34); pon(5, TL - 0.02, 'abu-aplasta', 0.24); pon(5, TM, 'beb-diente', 0.24, T3); pon(5, T3, 'beb-anios', 0.2); pon(5, TY, 'ding', 0.3); pon(5, TY + 0.03, 'dec-clac', 0.34); pon(5, TY + 0.12, 'dec-tapa', 0.26); pon(5, TY + 0.2, 'abu-arpa', 0.24); }
  { const { TA, TB, TV, T1 } = E[6]; pon(6, 0.18, 'hip-plaf', 0.24); pon(6, 0.3, 'ott-ronca', 0.1, TA); pon(6, TA - 0.55, 'abu-avion', 0.14); pon(6, TA, 'abu-plin', 0.18); pon(6, TA + 0.05, 'gas-susto', 0.12); pon(6, TB, 'gas-susto', 0.12); pon(6, TV - 0.16, 'whoosh', 0.24); pon(6, T1 - 0.01, 'hip-portazo', 0.5); pon(6, T1 + 0.12, 'ayu-cajafuerte', 0.2, T1 + 0.62); pon(6, T1 + 0.3, 'fir-palmada', 0.24); pon(6, T1 + 0.56, 'fir-palmada', 0.24); }
  [1, 2, 3, 4, 5, 6].forEach(k => pon(k, -0.08, 'whoosh', 0.24));
  return g;
};

const VACIA = function () {};
const LISTAS = { E0: typeof E0 !== 'undefined' ? E0 : VACIA, E1: typeof E1 !== 'undefined' ? E1 : VACIA, E2: typeof E2 !== 'undefined' ? E2 : VACIA, E3: typeof E3 !== 'undefined' ? E3 : VACIA, E4: typeof E4 !== 'undefined' ? E4 : VACIA, E5: typeof E5 !== 'undefined' ? E5 : VACIA, E6: typeof E6 !== 'undefined' ? E6 : VACIA };
const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar(); W.F.empieza(); W.V.empieza(); W.K.empieza(); W.A.empieza(); W.B.empieza();
  [E0, E1, E2, E3, E4, E5, E6][k](t, s, e, W, X, W.F, W.V, W.K, W.A, W.B);
  W.B.acaba(); W.A.acaba(); W.K.acaba(); W.V.acaba(); W.F.acaba(); X.cierra();
};
const pildoras = {
  'en-new-year-baby': pildora3d({
    slug: 'en-new-year-baby', cuenta: 'en', voz: VOZ_ELEVEN, T: { en: { titulo: 'The New Year’s baby can get $1,000. If someone asks.', guion: GUION } },
    fijo: () => '<div class="hud i fmt">NEW YEAR’S DAY</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'const SIN_TABLERO = 1;\n' + [PAQ, FAM, VIV, TAR, AYU, BEB].map(m => m.SCRIPT).join('\n') + '\n' + POSES + '\nconst TT = {' + Object.entries(TT).map(([k, f]) => k + ': ' + f.toString()).join(', ') + '};\nconst ' + Object.entries(LISTAS).map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, inicio: 0.2, sonidos: { escena: null }, cola: 3.3, corte2d: 'seco', sub: { max: 4, largo: 20, sinSuelta: true }, texto: { en: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
