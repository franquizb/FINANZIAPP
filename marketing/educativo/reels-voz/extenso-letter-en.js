// Formato extenso (≈39 s) · @finanziapp (EE. UU.), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js + _vivos3d.js + _tarjeta3d.js + _ayuda3d.js + _carta3d.js). Sale el domingo 3-ene-2027.
// en-ss-letter · «Your mom got a letter from Social Security. The raise on it isn't the raise she keeps.» Guion, fuentes, cuentas y portada: guiones/2027-01-en-ss-letter.md.
// Voz: VOZ_ELEVEN (Jon), sin tocar sus ajustes. Protagonista: MOM, la más lista del vídeo. El malo: la mano de Medicare, que sale de los sitios más inesperados a llevarse sus $6.50.
//
// Fuentes (consultadas el 23 y el 25-dic-2026; las URL completas, en la guía):
// - Federal Register, 26-oct-2026: «there will be a 3.6 percent cost-of-living increase in Social Security benefits effective December 2026», «payable in January 2027 and thereafter».
// - SSA, 14-oct-2026: «On average, Social Security retirement benefits will increase by about $75 per month starting in January.» Media: de $2,095 a $2,170.
// - CMS: «The standard monthly premium for Medicare Part B enrollees will be $209.40 for 2027, an increase of $6.50 from $202.90 in 2026.»
// - SSA OIG, 21-oct-2026: «Social Security beneficiaries do not need to register, apply, or otherwise activate the benefit increase – the COLA is automatic.»
// - Calendario de pagos de la SSA (publicación 05-10031): 2.º, 3.er y 4.º miércoles según el día de nacimiento. Quien cobra desde antes de mayo de 1997 o cobra también SSI, otra fecha.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), VIV = require('./_vivos3d'), TAR = require('./_tarjeta3d'), AYU = require('./_ayuda3d'), CARTA = require('./_carta3d');

// ——— cuentas ———
cuadra('subida media menos la de Medicare', (75 - 6.5).toFixed(2), '68.50');
cuadra('la prima de Medicare sube 6,50', (209.4 - 202.9).toFixed(2), '6.50');
cuadra('la media sube 75', 2170 - 2095, 75);
cuadra('2.095 $ más un 3,6 % son unos 2.170 $', Math.round(2095 * 1.036), 2170);
cuadra('segundo, tercer y cuarto miércoles de enero de 2027', [13, 20, 27].map(d => new Date(Date.UTC(2027, 0, d)).getUTCDay()).join(), '3,3,3');
cuadra('el 13 es el segundo miércoles', new Date(Date.UTC(2027, 0, 6)).getUTCDay(), 3);
cuadra('domingo 3/1/2027', new Date(Date.UTC(2027, 0, 3)).getUTCDay(), 0);
const GUION = [
  [0, "Your mom got a *letter* §from *Social Security*. §The *raise* on it §isn't the raise she *keeps*."],
  [1, "§Checks go up §*{{3.6%|three point six percent}}* in January. §For the average retiree, about §*{{$75|seventy-five dollars}}* a month."],
  [2, "§But if she's on *Medicare*, §that goes up too: §*{{$6.50|six dollars and fifty cents}}*, usually taken §*right out* of her §*check*."],
  [3, "§So §*{{$75|seventy-five}}* turns into §about *{{$68.50|sixty-eight fifty}}*."],
  [4, "§And if anyone *calls* §to {{“activate”|activate}} her raise? §It's a *scam*. §It's *automatic*."],
  [5, "§Payday depends on her §*birthday*. §Born the *{{1st|first}}* to the *{{10th|tenth}}*? §*January {{13th|thirteenth}}*. §{{11th|Eleventh}} to the {{20th|twentieth}}? §*January {{20th|twentieth}}*. §After that? §The *{{27th|twenty-seventh}}*."],
  [6, "§Send this to *her*. §Or better, §*call* her."]
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 95 y 118 palabras', PALABRAS >= 95 && PALABRAS <= 118, true);

// ——— los instantes de cada escena (segundos desde su principio): los comparten la animación y los efectos de sonido ———
const TT = {
  E0: (M, R) => { const TC = M[1] - 0.06; return { TZ: 0.56, TR: 0.86, TP: 1.28, TC, TL: TC + 0.42, TO: R[3].ini - 0.34 }; },
  E1: (M, R) => ({ TE: R[0].ini - 0.05, TS: R[0].fin + 0.28, T2: M[2] - 0.1, TD: R[1].ini - 0.05 }),
  E2: (M, R) => ({ TG: 0.3, T2: M[1] - 0.12, TK: M[1] - 0.02, T3: M[2] + 0.98, TM: M[2] + 0.27, TB: R[3].fin + 0.02 }),
  E3: (M, R) => ({ TC: R[0].ini - 0.08, TQ: M[2] - 0.42, TN: R[1].ini - 0.04 }),
  E4: (M, R) => ({ TA: R[0].ini - 0.12, TL: R[0].ini + 0.16, TD: M[2] - 0.22, TS: R[1].fin + 0.02, TH: M[3] - 0.12, TV: R[2].fin + 0.02 }),
  E5: (M, R) => ({ P: [0.3, 0.52, 0.74], TV: M[1] - 0.02, T1: M[2] - 0.05, J1: M[3], T2: M[4] - 0.05, J2: M[5], T3: M[6] - 0.05, J3: M[7], TT: R[R.length - 1].fin - 0.02 }),
  E6: (M, R, FIN) => ({ TB: 0.34, TL: M[1] + 0.1, TA: M[2] - 0.02, TV: FIN - 1.42 })
};

// ——— poses que se repiten y composición del fotograma 0 (a ella vuelve el último) ———
const POSES = `
const CM0 = { x: 0.42, y: 0, z: 0, esc: 1.06, ry: -0.26 }, BZ0 = { x: -0.74, z: 0.02, ry: 0.66 }, CAM0 = [[0.05, 1.3, 3.95], [-0.04, 1.3, 0]], SB0 = [0.02, 1.02, 0.62], CF0 = { px: 540, py: 588, d: 1.5, alto: 200 };
const ALEGRE = { abre: 1.12, ojoG: 1.1, pup: 1.1, cejaA: 0.7, cejaT: 0, enf: 0, bw: 0.32, bu: 0.04, bd: 0.22, bc: 0.1, bt: 0.4, bl: 0.4, bo: 0, prieto: 0, feliz: 0, rubor: 0.7, cI: 0, cD: 0, gI: 0, gD: 0, aI: 1, aD: 1, gy: 0, gr: 0, luz: 0 };
const PASMO = { abre: 1.2, ojoG: 1.16, pup: 0.6, cejaA: 0.9, cejaT: -0.5, enf: 0, bw: 0.12, bu: 0.06, bd: 0.12, bc: 0, bt: 0, bl: 0, bo: 0, prieto: 0, feliz: 0, rubor: 0.1, cI: 0, cD: 0, gI: 0, gD: 0, aI: 1, aD: 1, gy: -0.06, luz: 0 };
const ENCIMA = { abre: 0.6, ojoG: 1, pup: 1, cejaA: 0, cejaT: 0, enf: 0.05, bw: 0.15, bu: 0, bd: 0, bc: -0.012, bt: 0, bl: 0, bo: 0, prieto: 0, feliz: 0, rubor: 0, cI: -0.35, cD: 1.15, gI: 0.26, gD: -0.1, aI: 0.86, aD: 1.12, gy: -0.36, gr: 0, luz: 0 };
const LISTA = { abre: 0.7, ojoG: 1, pup: 1, cejaA: 0.1, cejaT: 0, enf: 0, bw: 0.24, bu: 0, bd: 0, bc: 0.11, bt: 0, bl: 0, bo: 0, bx: 0.03, prieto: 0, feliz: 0, rubor: 0.3, cI: 0, cD: 0.8, gI: 0, gD: -0.1, aI: 1, aD: 1, gy: -0.2, gr: 0, luz: 0 };
const RISA = { feliz: 1, prieto: 0, abre: 1, cejaA: 0.7, cejaT: 0, enf: 0, bw: 0.32, bu: 0.02, bd: 0.17, bc: 0.12, bt: 0.5, bl: 0.4, bo: 0, rubor: 0.9, cI: 0, cD: 0, gI: 0, gD: 0, aI: 1, aD: 1, gy: 0, gr: 0, luz: 0.2 };
const SERIA = { abre: 0.72, ojoG: 1, pup: 1, cejaA: 0, cejaT: 0.5, enf: 0.3, bw: 0.16, bu: 0, bd: 0, bc: -0.04, bt: 0, bl: 0, bo: 0, prieto: 0, feliz: 0, rubor: 0, cI: 0, cD: 0, gI: 0, gD: 0, aI: 1, aD: 1, gy: -0.1, gr: 0, luz: 0 };
const JARRAS = { mi: [0.32, 0.6, 0.12], md: [-0.32, 0.6, 0.12], ci: [1, 0.2, -0.4], cd: [-1, 0.2, -0.4], di: [-0.8, -0.4, 0.4], dd: [0.8, -0.4, 0.4], pi: [-0.4, 0, -0.9], pd: [0.4, 0, -0.9], fi: 0.7, fd: 0.7 };
const ondea = (P, s, k) => P.map((q, i) => (i === 0 || i === P.length - 1 ? q : [q[0] + k * 0.05 * Math.sin(s * 9 + i * 2), q[1] + k * 0.05 * Math.sin(s * 11 + i), q[2]]));
// la mano, asomada al buzón, al acecho del fajo: k 0 dentro … 1 encima de él
const HACE = (B, k) => lp3(B.BUZ.boca(0.12), [-0.46, 1.5, 0.4], k), acecha = (B, s, k) => { const W1 = B.BUZ.boca(0.1), H = HACE(B, k), md = lp3(W1, H, 0.55); md[1] += 0.1 * k; md[0] -= 0.05 * k; H[1] += 0.012 * Math.sin(s * 13); return B.mano([B.BUZ.boca(-0.45), W1, md, H], { dedos: [1, -0.3, 0.3], palma: [0.1, -1, 0.35], puno: 0.3 + 0.22 * Math.sin(s * 23), esc: 0.86, gira: -0.5 }); };
const lp3 = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
`;

// 0 · Gancho. a) MOM abre el sobre junto al buzón y sale disparado un fajo, «+$75», que le ilumina la cara · 0,56 s: del buzón sale la mano de Medicare y le arranca un pellizco: «−$6.50» · la mano se mete en el
// buzón, cierra la puerta y sube la bandera; ella gira la cabeza muy despacio hacia cámara, por encima de las gafas · b) «isn't the raise she keeps»: con la lupa encuentra la letra pequeña de la carta,
// «MEDICARE −$6.50». Se lleva la lupa al ojo, enorme, y mira al buzón: la mano se asoma, saluda y se esconde.
const E0 = function (t, s, e, W, X, F, V, K, A, B) {
  const M = e.seg[0].marcas, R = e.seg[0].res, { TZ, TR, TP, TC, TL, TO } = TT.E0(M, R), D = e.fin - e.ini - 0.3;
  B.luzCalle(); X.sombra(2.6, 0, 1.0, 0.2); B.calle(); X.nieve(t, 0, 0, -0.5, 5, 4, 5, 0.9);
  if (s < TC) {
    camara(W, via(s, [[0, CAM0[0], CAM0[1]], [TZ - 0.03, [0.03, 1.3, 3.72], [-0.03, 1.3, 0], 'r'], [TZ + 0.12, [-0.02, 1.3, 4.0], [-0.06, 1.28, 0], 'g'], [TP, [0.02, 1.31, 3.8], [0.0, 1.29, 0], 'r'], [TC, [0.34, 1.42, 2.75], [0.34, 1.29, 0]]]), sacude(s, [[0, 0.05], [TZ, 0.11], [TR, 0.06], [TP, 0.04]]));
    const g = imp(s, TZ, 7), pu = s < TZ - 0.06 ? 0.55 + 0.03 * Math.sin(s * 17) : s < TP - 0.1 ? lerp(0.55, 1, rebote(tramo(s, TZ - 0.06, TZ + 0.04))) : 1 - Math.pow(tramo(s, TP - 0.1, TP), 1.5); B.buzon(Object.assign({}, BZ0, { pu, ban: rebote(tramo(s, TP + 0.12, TP + 0.3)), tie: Math.sin(s * 55) * (imp(s, TZ, 6) + imp(s, TP, 7)) }));
    // la cifra
    const cu = { px: CF0.px + 10 * g * Math.sin(s * 88), py: CF0.py + 14 * imp(s, 0, 7) * Math.sin(s * 22) + 12 * g * Math.cos(s * 77), d: CF0.d, alto: CF0.alto * (1 + 0.07 * imp(s, 0, 7) - 0.1 * g), rz: -0.04 - 0.1 * suave(tramo(s, TZ, TZ + 0.2)) * (1 - 0.5 * tramo(s, TZ + 0.2, TP)), ry: 0.1 * Math.sin(s * 2.4) }; B.cifra('mas', '+$75', B.VERm, cu);
    // sobre y fajo
    const p = B.guion(s, Object.assign({}, ALEGRE, { luz: 1, mx: -0.35, my: -0.15, cab: [0.02, -0.02, 0.05], md: [-0.34, 0.78, 0.52], dd: [0.5, 0.75, 0.2], pd: [0.4, 0, 0.9], fd: 0.55, cd: [-1, -0.4, 0], mi: [0.06, 0.96, 0.62], di: [-0.5, 0.8, 0], pi: [-0.6, 0, 0.8], fi: 0.8, ci: [1, -0.3, 0] }),
      [[0.12, 0.2, { mi: [0.36, 0.98, 0.36], di: [0.3, 1, 0.1], pi: [-0.3, 0, 1], fi: 0.5 }], [TZ, 0.05, Object.assign({}, PASMO, { mx: -0.7, luz: 0.3, mi: [0.42, 1.0, 0.3], cab: [0, -0.1, -0.06] })], [TR, 0.06, { prieto: 1, bw: 0.24, bt: 0.8, bd: 0.05, bo: 0.02 }], [TR + 0.16, 0.08, Object.assign({}, PASMO, { mx: -0.8, my: 0.05, luz: 0, cab: [0.02, -0.2, 0] })], [TP + 0.06, 0.14, Object.assign({}, ENCIMA, { mx: -0.75, cD: 0, cI: 0, gI: 0, gD: 0, gy: -0.1 })], [TP + 0.18, 0.5, { cab: [0.09, 0.24, 0], mx: 0.03, gy: -0.38, my: -0.06 }], [TP + 0.18, 0.4, { mi: [0.34, 0.66, 0.2], di: [0, -1, 0.3], pi: [-1, 0, 0], md: [-0.34, 0.5, 0.3], dd: [0.2, -0.4, 0.9] }], [TP + 0.58, 0.2, Object.assign({}, ENCIMA, { gy: -0.38 })]]);
    Object.assign(p, CM0); p.lado = 0.05 * g * Math.sin(s * 40); p.aplasta = 1 - 0.05 * imp(s, TR, 9); B.mom(p);
    const h = B.MOM.punto('md'), so = [h[0] + 0.14, h[1] + 0.05, h[2] + 0.05]; B.sobre({ x: so[0], y: so[1], z: so[2], rz: -0.12 + 0.06 * g * Math.sin(s * 50), ry: 0.12, rx: -0.1, ab: 1, esc: 1.0 }); if (s < TZ + 0.1) { const a = B.MOM.punto('mi'); B.abrecartas({ x: a[0] - 0.02, y: a[1] + 0.03, z: a[2] + 0.04, rz: 0.5 + 1.2 * (1 - tramo(s, 0, 0.12)), rx: -0.2 }); }
    const hu = suave(tramo(s, TP + 0.05, TP + 0.3)), ff = [lerp(-0.13, so[0], hu), lerp(1.27 + 0.03 * Math.sin(s * 7) * (1 - g), 0.72, hu), 0.5], rasg = s > TR, W0 = B.BUZ.boca(-0.45), W1 = B.BUZ.boca(0.12);
    B.fajo(0, { x: ff[0] - 0.05 * tramo(s, TZ, TR) + 0.03 * Math.sin(s * 70) * tramo(s, TZ, TR) * (rasg ? 0 : 1), y: ff[1], z: ff[2], rz: 0.1 * Math.sin(s * 5) + (rasg ? -0.25 * imp(s, TR, 4) : 0.12 * tramo(s, TZ, TR)), ry: 0.25 * Math.sin(s * 3.1), esc: 1.0 * (rasg ? 0.9 : 1) * (1 - hu) + 0.001 }); if (s < TZ + 0.1) { X.halo({ x: ff[0], y: ff[1], z: ff[2] - 0.1, esc: 1.5, op: 0.75, color: 0xffe9a0 }); F.chispas(s, 0, ff, 0.9, 20); F.chispas(s, 0.3, ff, 0.6, 14); }
    for (let i = 0; i < 12; i++) { const a = s - 0.05 * i + 0.25; if (a < 0 || a > 1.5) continue; const an = 1.2 + 0.9 * (X.azarDe(i, 1) - 0.5) * 2; B.suelto(so[0] + (X.azarDe(i, 2) - 0.5) * 1.5 * a, so[1] + 1.7 * a * Math.sin(an) - 1.6 * a * a, so[2] + 0.35 * a * X.azarDe(i, 3), a * 6 + i, a * 4 + i * 2, a * 5, 0.95); }
    // la mano
    if (s <= TZ - 0.09) acecha(B, s, 0.85 + 0.15 * suave(tramo(s, 0, TZ - 0.12))); else if (s < TP + 0.02) { const sa = Math.pow(tramo(s, TZ - 0.09, TZ), 0.8), vu = suave(tramo(s, TR + 0.03, TP - 0.04)), P0 = [ff[0] - 0.2, ff[1] + 0.03, ff[2] + 0.06], tir = 0.16 * tramo(s, TZ + 0.02, TR) * Math.abs(Math.sin(s * 26)), PF = [P0[0] - tir - 0.1 * tramo(s, TR, TR + 0.05), P0[1], P0[2]], Hm = s < TZ ? lp3(HACE(B, 1), PF, sa) : lp3(W1, PF, 1 - vu), md = lp3(W1, Hm, 0.5); md[1] += 0.3 * sa * (1 - vu); const Q = B.mano(ondea([W0, W1, md, Hm], s, 0.6 * (1 - vu)), { dedos: [1, 0.05, 0.1], palma: [0, -0.4, 1], puno: s < TZ ? 0.1 : 0.72, esc: 0.86, gira: 0.4 }); if (s > TR && vu < 0.85) B.multa({ x: Q[0] + 0.1, y: Q[1] - 0.04, z: Q[2] + 0.1, rz: 0.1 + 0.2 * vu, esc: 0.62 * (1 - 0.6 * vu) }); }
    F.golpe(1, s, TZ, [ff[0] - 0.26, ff[1] - 0.12, ff[2] + 0.12], 0.17); F.chispas(s, TR, ff, 0.7, 16); [-1, 1].forEach(l => F.humo(s, TP, [W1[0] + l * 0.12, W1[1], W1[2] + 0.1], 0.25, 6, [l * 0.4, 0.1], 0.45));
    if (s > TR - 0.1) { const u = tramo(s, TR - 0.1, TR), q = imp(s, TR, 7); B.rotulo('menos', '−$6.50', { w: 1.7, h: 0.5 }, { px: 540 + 10 * q * Math.sin(s * 90), py: 1392 + 8 * q * Math.cos(s * 80), d: 1.9, ancho: 760 * (s < TR ? 2.3 - 1.3 * u * u : 1 - 0.06 * Math.sin(PI * tramo(s, TR, TR + 0.16))), rz: 0.05 }); [-1, 1].forEach(l => F.chispas(s, TR, X.enPantalla(540 + l * 380, 1392, 1.85), 0.42, 9)); }
  } else {
    const LP = [-0.3, 1.17, 0.5], ap = suave(tramo(s, TC, TC + 0.3)), lo = suave(tramo(s, TO, TO + 0.26)), mi = TO + 0.42;
    camara(W, via(s, [[TC, [-0.12, 1.32, 3.35], [-0.06, 1.24, 0.2]], [TL, [-0.1, 1.28, 3.12], [-0.06, 1.2, 0.2], 'r'], [TO, [-0.1, 1.22, 2.92], [-0.07, 1.14, 0.2], 'r'], [TO + 0.3, [0.14, 1.38, 2.95], [0.09, 1.28, 0.1], 'g'], [D + 0.3, [0.18, 1.4, 2.7], [0.13, 1.3, 0.1], 'r']]), [0, 0]);
    const aso = tramo(s, mi, mi + 0.14) * (1 - tramo(s, mi + 0.52, mi + 0.6)); B.buzon({ x: -0.52, z: -0.55, ry: 0.36, pu: 0.34 * aso, ban: 1, tie: 0.4 * Math.sin(s * 40) * imp(s, mi + 0.6, 8) }); if (aso > 0.02) { const a = B.BUZ.boca(-0.4), b = B.BUZ.boca(0.02), c = B.BUZ.boca(0.3); B.mano([a, b, [lerp(b[0], c[0], aso), lerp(b[1], c[1], aso) + 0.2 * aso, lerp(b[2], c[2], aso)]], { dedos: [0.25 * Math.sin(s * 22), 1, 0.15], palma: [0, 0, 1], puno: 0.1 + 0.25 * Math.abs(Math.sin(s * 22)), esc: 0.6, sinPulsera: 1 }); }
    // la lupa recorre la carta y luego va al ojo
    const LL = [[TC, LP[0] + 0.02, LP[1] + 0.14], [TL, LP[0] + 0.0, LP[1] - 0.05], [TL + 0.3, LP[0] - 0.02, LP[1] - 0.3], [TO, LP[0] + 0.05, LP[1] - 0.31]], ll = (() => { let a = LL[0]; for (let i = 1; i < LL.length; i++) if (s >= LL[i - 1][0]) { const u = suave(tramo(s, LL[i - 1][0], LL[i][0])); a = [0, lerp(LL[i - 1][1], LL[i][1], u), lerp(LL[i - 1][2], LL[i][2], u)]; } return a; })();
    const p = B.guion(s, Object.assign({}, SERIA, { gy: -0.2, cejaT: 0.1, enf: 0, mx: -0.75, my: 0.55, abre: 0.85, cab: [0.16, -0.3, 0.06], md: [-0.62, 0.92, 0.5], dd: [0.2, 1, 0.1], pd: [0.4, 0, -0.9], fd: 0.5, cd: [-0.6, -1, 0], fi: 0.8 }), [[TL + 0.3, 0.12, Object.assign({}, PASMO, { gy: -0.2, mx: -0.75, my: 0.6, cab: [0.18, -0.3, 0.06] })], [TO, 0.2, Object.assign({}, SERIA, { gy: 0, sinGafas: 0, mx: -0.35, my: 0, cab: [0.02, 0.1, 0.03], cejaT: 0.2 })], [mi + 0.02, 0.1, { mx: -0.9 }], [mi + 0.66, 0.14, Object.assign({}, LISTA, { mx: 0.05, gy: 0 })]]);
    Object.assign(p, CM0, { x: 0.42, z: -0.14, ry: -0.22 }); const ojoP = B.MOM.punto('cab'), Lm = lp3([ll[1], ll[2], LP[2] + 0.13], [ojoP[0] + 0.1, ojoP[1] + 0.01, ojoP[2] + 0.62], lo), man = [Lm[0] + lerp(0.2, 0.1, lo), Lm[1] - lerp(0.32, 0.4, lo), Lm[2] - 0.02]; p.mi = B.aLocal(p, man); p.di = [-0.35, 1, 0.1]; p.pi = [-0.5, 0, 0.85]; p.ci = [1, -0.6, 0]; p.gB = 1 + 0.95 * lo * tramo(s, TO + 0.12, TO + 0.24); B.mom(p);
    B.carta({ x: LP[0] - 0.03 - 0.5 * lo, y: LP[1] - 0.12 * lo + 0.02 * Math.sin(s * 3), z: LP[2] - 0.25 * lo, rz: 0.05 + 0.1 * lo, ry: 0.12, esc: 0.92 * lerp(0.7, 1, ap), fase: s * 3, ola: 0.7 }); B.lupa({ x: Lm[0], y: Lm[1], z: Lm[2], rz: lerp(-0.55, -0.24, lo), rx: 0, esc: lerp(1.0, 1.12, lo) });
    if (s > TL + 0.1 && s < TO + 0.05) { const u = rebote(tramo(s, TL + 0.1, TL + 0.3)) * (1 - tramo(s, TO - 0.05, TO + 0.05)); B.lente({ x: Lm[0], y: Lm[1], z: Lm[2] + 0.012, esc: Math.max(0.01, u) }); } if (s > TL + 0.3) F.chispas(s, TL + 0.3, [Lm[0], Lm[1], Lm[2] + 0.05], 0.4, 12);
  }
};

// 1 · a) «3.6%»: MOM mide el cheque, tira de él y se estira como un chicle; la cinta vuelve de golpe · b) «seventy-five dollars a month»: del cheque sale el fajo y ella se abanica con los billetes. Por un lado, la mano
// de Medicare ya se acerca de puntillas.
const E1 = function (t, s, e, W, X, F, V, K, A, B) {
  const M = e.seg[0].marcas, R = e.seg[0].res, { TE, TS, T2, TD } = TT.E1(M, R), D = e.fin - e.ini - 0.3, Y = B.YM;
  B.luzCocina(); X.sombra(2.4, 0, 1.1, 0.3); B.cocina(); B.mesa({ z: 0.1 }); B.taza({ x: 0.86, y: Y, z: 0.42, ry: -0.5 }); B.galletas({ x: -1.12, y: Y, z: 0.3 });
  camara(W, via(s, [[0, [0.1, 1.62, 3.6], [0.0, 1.4, 0]], [0.24, [0.05, 1.54, 3.15], [0, 1.38, 0], 'g'], [TE, [0.0, 1.52, 2.95], [0, 1.37, 0], 'r'], [TE + 0.5, [0.0, 1.5, 3.3], [0, 1.36, 0], 'g'], [TS, [-0.02, 1.5, 3.15], [0, 1.36, 0], 'r'], [T2, [-0.04, 1.5, 3.05], [0.0, 1.36, 0], 'r'], [T2 + 0.16, [0.06, 1.52, 3.4], [0.02, 1.38, 0], 'g'], [TD, [0.04, 1.52, 3.2], [0.01, 1.38, 0], 'r'], [TD + 0.12, [0.0, 1.5, 3.05], [0.0, 1.38, 0], 'g'], [D + 0.3, [-0.05, 1.49, 2.9], [-0.04, 1.37, 0], 'r']]), sacude(s, [[0.1, 0.04], [TS, 0.07], [TD, 0.07]]));
  const es = s < TE ? 0 : rebote(tramo(s, TE, TE + 0.5)), vib = s > TE ? 0.03 * Math.sin((s - TE) * 44) * imp(s, TE + 0.2, 4) : 0, an = 1 + 0.42 * es + vib, wCh = 0.9 * an, zC = 0.62, yC = 1.09;
  const dos = s >= T2, TOy = tramo(s, T2, T2 + 0.3), S0 = CM_(), mar = (k) => [k * wCh / 2, yC - 0.02, zC + 0.02];
  function CM_() { return { x: 0, z: -0.1, ry: 0, esc: 1.06 }; }
  const p = B.guion(s, Object.assign({}, SERIA, { gy: -0.3, cejaT: 0, enf: 0, my: 0.7, bw: 0.12, cab: [0.14, 0, 0], fi: 0.75, fd: 0.75, di: [0.4, 0.6, 0.6], dd: [-0.4, 0.6, 0.6], pi: [-0.5, 0, -0.8], pd: [0.5, 0, -0.8], ci: [1, -0.6, 0], cd: [-1, -0.6, 0] }),
    [[TE - 0.12, 0.1, { prieto: 1, bw: 0.24, bt: 0.9, bd: 0.05, cejaT: 0.6, cab: [0.06, 0, 0], my: 0 }], [TE + 0.42, 0.1, Object.assign({}, ALEGRE, { my: 0.4 })], [TS, 0.05, { prieto: 1, bw: 0.2, bt: 0, bd: 0.03, bo: 0.02 }], [TS + 0.2, 0.1, Object.assign({}, LISTA, { mx: 0, my: 0.1 })], [T2, 0.12, Object.assign({}, ALEGRE, { my: 0.5, luz: 0.6 })], [TD, 0.08, Object.assign({}, RISA, { cab: [-0.06, 0, 0.05] })], [TD + 0.95, 0.16, Object.assign({}, ENCIMA, { mx: -0.9, my: 0.1, cD: 0, cI: 0, gI: 0, gD: 0, gy: -0.1, bc: 0.02, cab: [0.02, -0.16, 0] })]]);
  Object.assign(p, S0); p.lado = 0.04 * Math.sin(s * 4) + (s > TE - 0.1 && s < TE + 0.4 ? 0.05 * Math.sin(s * 31) : 0);
  if (!dos) { p.mi = B.aLocal(S0, mar(1)); p.md = B.aLocal(S0, mar(-1)); p.gy = lerp(p.gy, 0.02, imp(s, TS, 6)); B.mom(p); B.cheque({ x: -wCh / 2, y: yC, z: zC, an, ola: 0.6 + 2 * Math.abs(vib) * 10, fase: s * 8 }); const l = s < TS ? lerp(0.2, wCh, s < TE ? suave(tramo(s, 0.02, 0.3)) * 0.98 : 1) : wCh * (1 - Math.pow(tramo(s, TS - 0.02, TS + 0.1), 2)); B.cinta({ x: -wCh / 2, y: yC - 0.215, z: zC + 0.12, l: Math.max(0.03, l), ola: s > TS - 0.02 ? 1.5 : 0.1, fase: s * 40, esc: 1 }); F.chispas(s, TS + 0.08, [-wCh / 2, yC - 0.18, zC + 0.2], 0.6, 14); }
  else {
    const Fh = [0.05, 1.16 + 0.05 * Math.sin(s * 5), 0.72], ab = Math.sin(s * 15) * tramo(s, TD, TD + 0.2) * (1 - tramo(s, TD + 0.95, TD + 1.1)); p.mi = [0.34, 0.98 + 0.04 * ab, 0.42]; p.di = [-0.2 + 0.4 * ab, 1, 0.1]; p.pi = [-0.6, 0, 0.8]; p.fi = 0.7; p.md = B.aLocal(S0, [-0.16, 0.98, 0.62]); p.dd = [0.4, 1, 0.1]; p.pd = [0, 0, 1]; p.fd = 0.5; B.mom(p);
    B.cheque({ x: -0.56, y: Y + 0.03, z: 0.72, rx: -1.32, an: 1.25 }); const u = rebote(tramo(s, T2 - 0.02, T2 + 0.26)); B.fajo(0, { x: lerp(-0.1, -0.12, u), y: lerp(0.85, 1.18, u) + 0.02 * Math.sin(s * 6), z: 0.76, rz: 0.12 * Math.sin(s * 4), ry: 0.2 * Math.sin(s * 3), esc: 1.25 * u }); X.halo({ x: -0.12, y: 1.2, z: 0.6, esc: 1.4 * u, op: 0.5, color: 0xffe9a0 });
    const hi = B.MOM.punto('mi'); [-2, -1, 0, 1, 2].forEach(i => B.suelto(hi[0] + 0.1 * Math.sin(i * 0.3) + 0.02, hi[1] + 0.12 + 0.01 * Math.abs(i), hi[2] + 0.02 + 0.006 * i, 0, 0.1, PI / 2 - i * 0.24 + 0.35 * ab, 1.0)); for (let i = 0; i < 14; i++) { const a = s - TD - 0.06 * i; if (a < 0 || a > 1.7) continue; B.suelto(-0.8 + 1.6 * X.azarDe(i, 1), 1.0 + 1.5 * a - 1.2 * a * a, 0.3 + 0.5 * X.azarDe(i, 2), a * 5 + i, a * 3 + i, a * 4, 1.0); }
    // la mano, de puntillas por la mesa
    const c = s - TD - 0.5; if (c > 0) { const av = lerp(-1.4, -0.36, suave(tramo(s, TD + 0.5, D + 0.2))), pa = Math.abs(Math.sin(s * 13)); B.mano([[-2.2, 1.0, 0.5], [av - 0.45, 1.22, 0.6], [av - 0.12, 1.12 + 0.03 * pa, 0.72], [av, 0.96 + 0.04 * pa, 0.78]], { dedos: [0.35, -1, 0.15], palma: [-1, 0, 0.2], puno: 0.12 + 0.2 * pa, esc: 0.8, gira: 0.3 }); }
  }
  if (s > TE - 0.02 && !dos) { const u = rebote(tramo(s, TE - 0.02, TE + 0.3)); B.cifra('pct', '+3.6%', B.VERm, { px: 540, py: 560, d: 1.9, alto: 188 * u, rz: -0.04, ry: 0.12 * Math.sin(s * 2.4) }); } if (s > TD - 0.12) { const u = tramo(s, TD - 0.12, TD), g = imp(s, TD, 7); B.cifra('mas', '+$75', B.VERm, { px: 540 + 9 * g * Math.sin(s * 88), py: 556, d: 1.9, alto: 200 * (s < TD ? 2.2 - 1.2 * u * u : 1), rz: -0.04, ry: 0.1 * Math.sin(s * 2.4) }); const v = rebote(tramo(s, TD + 0.42, TD + 0.62)); if (v > 0.01) B.rotulo('mes', 'A MONTH', { w: 1.3, h: 0.34, fondo: '#13205c', borde: '#ffd766', tinta: '#ffffff', canto: 0xc98a12 }, { px: 540, py: 1372, d: 1.8, ancho: 470 * v, rz: 0.03 }); }
};

// 2 · La mano sale de todas partes con su «−$6.50»: del bote de galletas («Medicare»), del reloj de cuco («goes up too») y, por último, del bolso de ella («right out of her check»). MOM la espera con la revista:
// ¡zas! Cierra el bolso.
const E2 = function (t, s, e, W, X, F, V, K, A, B) {
  const M = e.seg[0].marcas, R = e.seg[0].res, { TG, T2, TK, T3, TM, TB } = TT.E2(M, R), D = e.fin - e.ini - 0.3, Y = B.YM; B.luzCocina(); X.sombra(2.4, 0, 1.1, 0.3); B.cocina(); B.mesa({ z: 0.1 });
  if (s < T2) {
    // a) el bote de galletas
    const sa = rebote(tramo(s, TG, TG + 0.2)), G = [-0.42, Y, 0.62]; camara(W, via(s, [[0, [0.16, 1.66, 3.1], [-0.02, 1.46, 0.2]], [TG - 0.02, [0.12, 1.62, 2.95], [-0.02, 1.45, 0.2], 'r'], [TG + 0.14, [0.02, 1.62, 3.4], [-0.02, 1.52, 0.2], 'g'], [T2 + 0.05, [-0.02, 1.6, 3.1], [-0.03, 1.5, 0.2], 'r']]), sacude(s, [[TG, 0.09]]));
    B.galletas({ x: G[0], y: G[1], z: G[2], tapa: tramo(s, TG - 0.02, TG + 0.5), esc: 1.05 }); const top = lerp(0.2, 0.74, sa) + 0.02 * Math.sin(s * 9); if (s > TG) { B.mano(ondea([[G[0], G[1] + 0.3, G[2]], [G[0] - 0.04, G[1] + 0.3 + 0.35 * top, G[2]], [G[0] + 0.05, G[1] + 0.34 + 0.72 * top, G[2] + 0.06], [G[0] + 0.24, G[1] + 0.36 + 0.66 * top, G[2] + 0.14]], s, 0.7), { dedos: [0.75, 0.55, 0.3], palma: [0, 0, 1], puno: 0.72, esc: 0.78, gira: 0.5 }); const Q = B.MED.punta(); B.multa({ x: Q[0] + 0.15, y: Q[1] + 0.02, z: Q[2] + 0.08, rz: 0.12 * Math.sin(s * 7), esc: 0.62 * sa }); }
    F.chispas(s, TG, [G[0], G[1] + 0.6, G[2] + 0.2], 0.7, 16); for (let i = 0; i < 5; i++) { const a = s - TG; if (a < 0 || a > 0.9) break; X.halo({ x: G[0] + (i - 2) * 0.3 * a, y: G[1] + 0.5 + 1.6 * a - 3 * a * a, z: G[2] + 0.1, esc: 0.12, op: 0.8 * (1 - a), color: 0xffd9a0 }); }
    const p = B.guion(s, Object.assign({}, ALEGRE, { mx: -0.7, my: 0.5, cab: [0.12, -0.24, 0], md: [-0.42, 1.02, 0.34], dd: [-0.7, 0.3, 0.5], pd: [0, -1, 0], fd: 0.2, mi: [0.34, 0.8, 0.3], fi: 0.4 }), [[TG, 0.05, Object.assign({}, PASMO, { mx: -0.8, my: -0.1, cab: [-0.06, -0.2, 0.08], md: [-0.4, 0.98, 0.18], dd: [-0.3, 1, 0], pd: [0, 0, 1], fd: 0, mi: [0.4, 0.98, 0.18], di: [0.3, 1, 0], pi: [0, 0, 1], fi: 0 })], [TG + 0.5, 0.16, Object.assign({}, ENCIMA, { mx: -0.8, my: -0.1, cD: 0.5, cab: [0.04, -0.12, 0], md: [-0.34, 0.8, 0.2], mi: [0.34, 0.8, 0.2] })]]); Object.assign(p, { x: 0.36, z: -0.1, ry: -0.2, esc: 1.06 }); B.mom(p);
  } else if (s < T3) {
    // b) el reloj de cuco
    const ab = rebote(tramo(s, TK - 0.06, TK + 0.08)), C = [-0.34, 1.27, -0.1], sa = rebote(tramo(s, TK, TK + 0.18)), cu = Math.abs(Math.sin((s - TK) * 9)); camara(W, via(s, [[T2, [0.1, 1.72, 3.0], [0.02, 1.62, 0]], [TK - 0.02, [0.06, 1.72, 2.8], [0.0, 1.62, 0], 'r'], [TK + 0.12, [0.02, 1.7, 3.1], [0.0, 1.6, 0], 'g'], [TM, [0.0, 1.68, 2.9], [0.0, 1.6, 0], 'r'], [T3 + 0.05, [-0.04, 1.66, 2.66], [0.0, 1.58, 0], 'r']]), sacude(s, [[TK, 0.07], [TM, 0.05]]));
    B.cuco({ x: C[0], y: C[1], z: C[2], pu: ab, pen: 0.3 * Math.sin(s * 8), rz: 0.05 * Math.sin(s * 30) * imp(s, TK, 5), esc: 1.0 }); const S = [C[0], C[1] + 0.57, C[2] + 0.1], z = S[2] + 0.62 * sa - 0.16 * cu * tramo(s, TK + 0.2, TK + 0.3); B.mano([S, [S[0], S[1] + 0.04, lerp(S[2], z, 0.45)], [S[0] + 0.03, S[1], lerp(S[2], z, 0.8)], [S[0] + 0.05, S[1] - 0.02, z]], { dedos: [0.45, 0.5, 0.75], palma: [0.2, -0.5, 1], puno: 0.7, esc: 0.62, gira: 0.3, sinPulsera: z < 0.3 }); const Q = B.MED.punta(); B.multa({ x: Q[0] + 0.12, y: Q[1] + 0.03, z: Q[2] + 0.1, rz: 0.1 * Math.sin(s * 9), esc: 0.6 * sa * (1 - tramo(s, TM - 0.1, TM)) }); F.chispas(s, TK, [S[0], S[1], S[2] + 0.4], 0.6, 14);
    const p = B.guion(s, Object.assign({}, SERIA, { mx: -0.5, my: -0.3, cejaT: 0.2 }, JARRAS), [[TK, 0.05, Object.assign({}, PASMO, { mx: -0.85, my: -0.35, cab: [-0.04, -0.16, 0.05] })], [TK + 0.46, 0.14, Object.assign({}, ENCIMA, { mx: -0.8, cD: 0, cI: 0, gI: 0, gD: 0 })], [TM + 0.2, 0.3, Object.assign({}, ENCIMA, { cab: [0.08, 0.16, 0] })]]); Object.assign(p, { x: 0.42, z: 0.0, ry: -0.18, y: 0.1, esc: 1.06 }); B.mom(p);
  } else {
    // c) el bolso: sale de puntillas; revistazo
    const Bo = [0.3, Y, 0.62], out = suave(tramo(s, T3, T3 + 0.35)), av = suave(tramo(s, T3 + 0.35, TB - 0.12)), pl = s > TB, u = tramo(s, TB, TB + 0.06), vu = suave(tramo(s, TB + 0.24, TB + 0.42)), ci = s > TB + 0.42, cie = rebote(tramo(s, TB + 0.42, TB + 0.52)), pa = Math.abs(Math.sin(s * 15)) * (pl ? 0 : 1);
    camara(W, via(s, [[T3, [0.2, 1.62, 2.95], [0.02, 1.32, 0.2]], [T3 + 0.3, [0.1, 1.55, 3.1], [0.0, 1.32, 0.2], 'g'], [TB - 0.03, [0.0, 1.54, 2.85], [-0.02, 1.32, 0.2], 'r'], [TB + 0.1, [0.02, 1.55, 3.2], [0.0, 1.32, 0.2], 'g'], [D + 0.3, [0.04, 1.53, 3.0], [0.02, 1.34, 0.2], 'r']]), sacude(s, [[TB, 0.15], [TB + 0.46, 0.05]]));
    B.bolso({ x: Bo[0], y: Bo[1], z: Bo[2], ry: -0.15, ab: ci ? 1 - cie : 1, hin: ci ? 0.8 * imp(s, TB + 0.46, 6) : 0.4 * Math.abs(Math.sin(s * 12)) * (1 - out), esc: 1.02 });
    const x1 = lerp(Bo[0] - 0.05, -0.24, av) + 0.5 * vu * 0.9, y1 = Y + lerp(0.62, 0.27, Math.min(1, av * 2.2)) + 0.05 * pa, fin = [lerp(x1, Bo[0], vu), lerp(pl ? Y + 0.1 + 0.1 * (1 - u) : y1, Bo[1] + 0.3, vu), lerp(0.72, Bo[2], vu)]; if (!ci) { B.mano(ondea([[Bo[0], Bo[1] + 0.28, Bo[2]], [Bo[0], Bo[1] + 0.32 + 0.14 * out, Bo[2] + 0.04], [lerp(Bo[0] - 0.1, (Bo[0] + fin[0]) / 2, av), Bo[1] + 0.3 + (pl ? 0.12 : 0.2) * out, Bo[2] + 0.18], [fin[0], lerp(Bo[1] + 0.3, fin[1], out), fin[2]]], s, pl ? 0 : 0.4), { dedos: pl ? [-1, 0.0, 0.15] : [-0.45, -1 + 1.6 * (1 - Math.min(1, av * 2)), 0.2], palma: pl ? [0, 1, 0.15] : [0.4, 0, 1], puno: pl ? 0 : 0.14 + 0.25 * pa, esc: 0.76 * (pl ? 1 + 0.18 * imp(s, TB, 9) : 1), gira: 0.4 }); const Q = B.MED.punta(); B.multa({ x: Q[0] - 0.02, y: Q[1] + (pl ? 0.1 + 0.8 * tramo(s, TB, TB + 0.4) : 0.05), z: Q[2] + 0.14, rz: pl ? 3 * tramo(s, TB, TB + 0.4) : 0.1 * Math.sin(s * 8), esc: 0.6 * out * (pl ? 1 - tramo(s, TB + 0.3, TB + 0.45) : 1) }); }
    const lev = suave(tramo(s, T3 + 0.7, TB - 0.12)), baj = tramo(s, TB - 0.07, TB), sub = suave(tramo(s, TB + 0.24, TB + 0.5)), an = lerp(lerp(0.4, -0.35, lev), 1.75, baj) - 1.5 * sub;
    const p = B.guion(s, Object.assign({}, ENCIMA, { mx: 0.4, my: 0.5, cD: 0, cI: 0, gI: 0, gD: 0, cab: [0.1, 0.05, 0], fd: 0.8 }), [[T3 + 0.45, 0.2, { mx: -0.1, my: 0.6 }], [T3 + 0.7, 0.2, Object.assign({}, SERIA, { mx: -0.3, my: 0.6, cab: [0.14, -0.06, 0], cejaT: 0.7, bl: 0, bw: 0.12, bx: 0.05 })], [TB - 0.06, 0.05, { prieto: 1, bw: 0.3, bt: 0.9, bd: 0.08, bx: 0 }], [TB + 0.2, 0.1, Object.assign({}, SERIA, { mx: 0.2, my: 0.5 })], [TB + 0.5, 0.14, Object.assign({}, LISTA, { mx: 0, my: 0, cab: [0.02, 0.06, 0.05] })]]); Object.assign(p, { x: -0.08, z: -0.16, ry: 0.02, esc: 1.06 });
    const man = [lerp(lerp(-0.5, -0.5, lev), -0.32, baj) + 0.02, lerp(lerp(1.1, 1.5, lev), 1.12, baj) + 0.2 * sub, lerp(0.42, 0.62, baj)]; p.md = B.aLocal(p, man); p.dd = [0.3, 0.9, 0.3]; p.pd = [0.6, 0, 0.8]; p.fd = 0.85; p.cd = [-1, -0.2, 0]; if (ci) { p.mi = B.aLocal(p, [Bo[0] + 0.04, Bo[1] + 0.74, Bo[2] + 0.06]); p.di = [-0.2, -1, 0.1]; p.pi = [0, 0, -1]; p.fi = 0.3; } else p.mi = [0.34, 0.86, 0.26]; B.mom(p); const H = B.MOM.punto('md'); B.revista({ x: H[0], y: H[1], z: H[2], rz: -an * 0.12, rx: an, esc: 0.95 });
    F.golpe(2, s, TB, [-0.36, Y + 0.12, 0.98], 0.2); [-1, 1].forEach(l => F.humo(s, TB, [-0.24 + l * 0.24, Y + 0.05, 0.85], 0.4, 8, [l * 0.6, 0.1], 0.5)); F.chispas(s, TB + 0.46, [Bo[0], Bo[1] + 0.68, Bo[2] + 0.1], 0.4, 10);
  }
  if (s > TM - 0.12 && s < T3) { const u = tramo(s, TM - 0.12, TM), g = imp(s, TM, 7), k = 1; B.cifra('men', '−$6.50', B.ROJ, { px: 540 + 9 * g * Math.sin(s * 88), py: 1372, d: 1.7, alto: 168 * k * (s < TM ? 2.2 - 1.2 * u * u : 1), rz: 0.035, ry: 0.1 * Math.sin(s * 2.4) }); }
};

// 3 · La báscula de la cocina, con cara: el fajo de $75 la deja feliz; la mano se lleva su parte y la aguja (que es la nariz) baja a $68.50.
const E3 = function (t, s, e, W, X, F, V, K, A, B) {
  const M = e.seg[0].marcas, R = e.seg[0].res, { TC, TQ, TN } = TT.E3(M, R), D = e.fin - e.ini - 0.3, Y = B.YM, EB = 1.12, yP = Y + 0.86 * EB; B.luzCocina(); X.sombra(2.2, 0, 1.2, 0.3); B.cocina(); B.mesa({ z: 0.1 }); B.taza({ x: -0.8, y: Y, z: 0.4 });
  camara(W, via(s, [[0, [0.2, 1.8, 3.85], [0.0, 1.6, 0.4]], [TC, [0.12, 1.74, 3.62], [0, 1.6, 0.4], 'r'], [TC + 0.14, [0.04, 1.72, 3.9], [0, 1.6, 0.4], 'g'], [TQ, [0.0, 1.7, 3.7], [0, 1.6, 0.4], 'r'], [TN + 0.12, [-0.02, 1.68, 3.6], [0, 1.6, 0.4], 'r'], [D + 0.3, [-0.04, 1.66, 3.45], [0, 1.6, 0.4], 'r']]), sacude(s, [[TC, 0.09], [TN, 0.05]]));
  const osc = (t0, k) => (s > t0 ? k * Math.exp(-(s - t0) * 5) * Math.cos((s - t0) * 21) : 0), sac = tramo(s, TQ + 0.24, TN), val = s < TC ? 0 : s < TQ + 0.24 ? 75 * Math.min(1, tramo(s, TC, TC + 0.12)) + osc(TC + 0.12, 14) : lerp(75, 68.5, suave(sac)) + osc(TN, 2.4);
  const c = B.guion(s, Object.assign({}, { abre: 0.8, my: -0.9, bw: 0.24, bc: 0.05, cejaA: 0.2 }), [[TC, 0.05, { prieto: 1, bw: 0.36, bd: 0.06, bt: 0.8 }], [TC + 0.2, 0.1, Object.assign({}, ALEGRE, { my: -0.6, bt: 0.3, prieto: 0 })], [TQ + 0.1, 0.12, Object.assign({}, PASMO, { mx: 0.8, my: -0.7 })], [TN, 0.12, { abre: 0.8, ojoG: 1, pup: 1.1, mx: 0, my: 0.3, cejaA: 0.3, cejaT: -0.9, enf: -0.4, bw: 0.24, bu: 0, bd: 0.01, bc: -0.09, bt: 0 }], [TN + 0.6, 0.2, { my: -0.05, mx: 0, abre: 0.75 }]]); B.bascula(Object.assign(c, { x: 0, y: Y, z: 0.5, esc: EB, ry: 0, val, baja: s > TC ? 1 + 0.5 * imp(s, TC, 9) : 0, aplasta: 1 - 0.1 * imp(s, TC, 9) * Math.cos((s - TC) * 30), rubor: 0.5 }));
  const u = Math.pow(tramo(s, 0.0, TC), 2), yF = lerp(3.4, yP + 0.15, u) + 0.05 * Math.abs(osc(TC, 1)); B.fajo(s > TN - 0.06 ? 3 : 2, { x: 0, y: yF + 0.08, z: 0.52, rz: 0.03 * Math.sin(s * 3) + 0.6 * (1 - u), rx: -0.04, esc: 1.72 * (1 + 0.12 * imp(s, TN, 7)) }); [-1, 1].forEach(l => F.chispas(s, TC, [l * 0.66, yP + 0.2, 0.7], 0.6, 11)); [-1, 1].forEach(l => F.humo(s, TC, [l * 0.5, yP, 0.6], 0.3, 6, [l * 0.5, 0.1], 0.45));
  // la mano pellizca y se va, y vuelve a despedirse
  const en = suave(tramo(s, TQ - 0.1, TQ + 0.2)), sa = suave(tramo(s, TN - 0.02, TN + 0.36)), H = [lerp(1.5, 0.3, en) + 1.3 * sa, yF + 0.05 + 0.3 * sa, 0.68]; if (en > 0.01 && sa < 0.99) { B.mano(ondea([[1.9, 1.9, 0.3], [H[0] + 0.62, H[1] + 0.34, 0.5], [H[0] + 0.24, H[1] + 0.12, 0.62], H], s, 0.5), { dedos: [-1, -0.25, 0.1], palma: [0, -0.3, 1], puno: s > TQ + 0.2 ? 0.74 : 0.1, esc: 0.8, gira: 0.4 }); if (s > TQ + 0.24) { const Q = B.MED.punta(); B.multa({ x: Q[0] - 0.12, y: Q[1] + 0.03, z: Q[2] + 0.1, rz: -0.1, esc: 0.6 }); } }
  [-1, 1].forEach(l => F.chispas(s, TN, [l * 0.66, yF + 0.1, 0.7], 0.6, 11));
};

// 4 · Suena el teléfono de disco. Del auricular sale un lobo con corbata: «HI, THIS IS SOCIAL SECURITY…» · «It's a scam»: MOM lo vuelve a meter con un dedo y cuelga · «It's automatic»: sello y sorbo de café.
const E4 = function (t, s, e, W, X, F, V, K, A, B) {
  const M = e.seg[0].marcas, R = e.seg[0].res, { TA, TL, TD, TS, TH, TV } = TT.E4(M, R), D = e.fin - e.ini - 0.3, Y = B.YM, TX = [0.62, Y, 0.42]; B.luzCocina(); X.sombra(2.4, 0, 1.1, 0.3); B.cocina(); B.mesa({ z: 0.1 });
  camara(W, via(s, [[0, [0.5, 1.55, 2.9], [0.34, 1.22, 0.3]], [TA, [0.4, 1.5, 2.7], [0.3, 1.22, 0.3], 'r'], [TA + 0.2, [0.06, 1.7, 3.3], [0.0, 1.6, 0.1], 'g'], [TD, [0.0, 1.69, 3.12], [-0.03, 1.6, 0.1], 'r'], [TS + 0.04, [-0.06, 1.62, 2.9], [-0.05, 1.5, 0.1], 'g'], [TH, [0.0, 1.6, 3.1], [0.0, 1.46, 0.1]], [TV + 0.1, [0.02, 1.58, 3.1], [0.0, 1.45, 0.1], 'r'], [D + 0.3, [0.0, 1.55, 2.75], [0.0, 1.46, 0.1], 'r']]), sacude(s, [[TS, 0.07], [TH, 0.06], [TV, 0.05]]));
  const suena = s < TA - 0.06, tie = suena ? Math.sin(s * 74) : 0.4 * imp(s, TH, 8) * Math.sin(s * 60), des = s >= TA - 0.06 && s < TH; B.telefono({ x: TX[0], y: TX[1], z: TX[2], ry: -0.35, tie, col: des ? 0 : 1, esc: 1.15 }); if (suena) [0, 1].forEach(i => { const q = (s * 3 + i * 0.5) % 1; X.onda(i, s, s - 0.5 * q, TX[0], TX[1] + 0.35, TX[2], 0.9, 0xffd34d); });
  // el auricular va del teléfono a su mano y vuelve
  const co = suave(tramo(s, TA - 0.06, TA + 0.16)), vu = suave(tramo(s, TS + 0.24, TH)), q = co * (1 - vu), A0 = [TX[0], TX[1] + 0.4, TX[2]], A1 = [0.4, 1.38, 0.46], AU = lp3(A0, A1, q).map((v, i) => v + (i === 1 ? 0.12 * Math.sin(PI * q) : 0)), rzA = lerp(0, 1.02, q);
  const fuera = suave(tramo(s, TL - 0.05, TL + 0.3)), met = Math.pow(tramo(s, TD + 0.1, TS), 1.6), lo = fuera * (1 - met), hab = s > TL + 0.2 && s < TD ? Math.abs(Math.sin(s * 19)) : 0;
  const p = B.guion(s, Object.assign({}, SERIA, { gy: -0.1, mx: 0.75, my: 0.35, cejaT: 0, enf: 0, cejaA: 0.4 }, JARRAS), [[TA, 0.1, Object.assign({}, LISTA, { mx: 0.5, my: 0, cab: [0.02, 0.1, -0.05] })], [TL + 0.04, 0.06, Object.assign({}, PASMO, { mx: 0.2, my: 0, cab: [-0.03, -0.05, -0.08], gy: -0.05 })], [TL + 0.5, 0.2, Object.assign({}, ENCIMA, { mx: -0.1, my: 0, cab: [0.05, -0.04, 0] })], [TD, 0.1, Object.assign({}, SERIA, { gy: -0.3, mx: -0.05, my: 0.05, cejaT: 0.35 })], [TS + 0.05, 0.12, Object.assign({}, LISTA, { mx: 0.5, my: 0.2, gy: -0.1 })], [TH + 0.06, 0.16, Object.assign({}, LISTA, { mx: 0, my: 0, cab: [0.02, -0.05, 0.05] })]]);
  Object.assign(p, { x: 0.02, z: -0.16, ry: 0, esc: 1.06 }); if (co > 0.02 && s < TH + 0.02) { p.mi = B.aLocal(p, [AU[0] + 0.05, AU[1] - 0.02, AU[2] - 0.02]); p.di = [-0.35, 0.9, 0.3]; p.pi = [-0.8, 0, 0.6]; p.fi = 0.85; p.ci = [1, -0.5, 0]; }
  // el lobo
  const S = (() => { if (!des) return null; B.auricular({ x: AU[0], y: AU[1], z: AU[2], rz: rzA, ry: 0.2, esc: 1.15 }); B.cable([TX[0] - 0.1, TX[1] + 0.06, TX[2] + 0.05], B.AUR.punto([0.2, -0.05, 0])); return B.AUR.punto([-0.2, -0.06, 0]); })(), LH = [-0.42, 1.3, 0.74]; let nar = LH;
  if (S && lo > 0.01) { const H = lp3(S, LH, lo).map((v, i) => v + (i === 1 ? 0.02 * Math.sin(s * 11) * lo : 0)); nar = [H[0] + 0.09 * lo, H[1], H[2] + 0.42 * lo]; const ap = tramo(s, TD + 0.02, TD + 0.12); B.lobo(Object.assign({ de: S, a: H, cur: [0, 0.12 * lo, 0.06], esc: lerp(0.35, 1.3, Math.pow(lo, 0.8)), ry: 0.22, rz: 0.06 * Math.sin(s * 8), rx: 0.04 * hab, habla: hab, mx: 0.15, my: 0, chafa: 1 - 0.5 * ap * (1 - met) }, s > TD + 0.02 ? { abre: 1.2, enf: -0.4, pup: 0.5, biz: 1.2 } : { abre: 0.6, enf: 0.45 })); }
  // un dedo en la nariz, y para dentro
  const de = suave(tramo(s, TD - 0.22, TD)); if (de > 0.01 && s < TS + 0.2) { const Q = s < TS ? nar : S || nar, k = lerp(0.25, 0.03, de); p.md = B.aLocal(p, [Q[0] - 0.16 - k, Q[1] - 0.05, Q[2] + 0.06]); p.dd = [1, 0.12, -0.1]; p.pd = [0, 0, 1]; p.fd = 0.55; p.cd = [-0.6, -1, 0.3]; }
  if (s > TH) { const u = suave(tramo(s, TH + 0.1, TH + 0.4)); p.mi = [lerp(0.32, 0.17, u), lerp(0.6, 1.1, u), lerp(0.12, 0.46, u)]; p.di = [-0.7, 0.5, 0.2]; p.pi = [-0.3, 0, 0.9]; p.fi = 0.8; p.ci = [1, -0.4, 0]; } B.mom(p); if (s > TH) { const h = B.MOM.punto('mi'); B.taza({ x: h[0] - 0.07, y: h[1] - 0.08, z: h[2] + 0.06, ry: 0.5, rz: 0.12 * tramo(s, TH + 0.4, TH + 0.6), esc: 1.35 }); } else B.taza({ x: -0.72, y: Y, z: 0.5, esc: 1.35 });
  if (s > TL + 0.16 && s < TD + 0.1) { const u = rebote(tramo(s, TL + 0.16, TL + 0.36)) * (1 - tramo(s, TD, TD + 0.1)); B.bocadillo('hola', ['HI, THIS IS', 'SOCIAL SECURITY…'], { px: 440, py: 612, d: 1.6, ancho: 690 * u, rz: 0.03 * Math.sin(s * 9), cola: -1 }); }
  if (s > TS - 0.1 && s < TV - 0.06) { const u = tramo(s, TS - 0.1, TS), g = imp(s, TS, 7), f = 1 - tramo(s, TV - 0.16, TV - 0.06); B.rotulo('scam', 'SCAM', { w: 1.5, h: 0.56 }, { px: 540 + 10 * g * Math.sin(s * 90), py: 1400, d: 1.8, ancho: 720 * f * (s < TS ? 2.3 - 1.3 * u * u : 1), rz: 0.07 }); [-1, 1].forEach(l => F.chispas(s, TS, X.enPantalla(540 + l * 370, 1400, 1.85), 0.42, 9)); }
  if (s > TV - 0.09) { B.rotulo('auto', 'IT’S AUTOMATIC', { w: 2.0, h: 0.46, fondo: '#12a150', borde: '#eafff2', canto: 0x0a6b34 }, { px: 540, py: 1420, d: 1.8, ancho: 900 * Math.max(0.02, rebote(tramo(s, TV - 0.09, TV + 0.13))), rz: -0.04 }); [-1, 1].forEach(l => F.chispas(s, TV, X.enPantalla(540 + l * 450, 1420, 1.85), 0.42, 9)); }
};

// 5 · Para hacer captura: una tarta de tres pisos cae, plof, plof, plof, y se encienden las velas («birthday»). Detrás, MOM, con la cara iluminada, como en la foto de todos los cumpleaños. Cada piso es una fecha: del
// 1 al 10, JAN 13 · del 11 al 20, JAN 20 · del 21 al 31, JAN 27. Se enciende el que toca y al final se queda la tarta entera, quieta. La mano intenta robar nata y se lleva un manotazo.
const E5 = function (t, s, e, W, X, F, V, K, A, B) {
  const M = e.seg[0].marcas, R = e.seg[0].res, { P, TV, T1, J1, T2, J2, T3, J3, TT: TF } = TT.E5(M, R), D = e.fin - e.ini - 0.3, Y = B.YM, EX = 0.86, EY = 0.7, yT = (q) => Y - 0.02 + q * EY; B.luzCocina({ hemi: 0.74, sol: 1.0 }); X.sombra(2.8, 0, 1.6, 0.5); B.cocina(); B.mesa({ z: 0.1 });
  camara(W, via(s, [[0, [0.3, 1.9, 4.95], [0, 1.74, 0.5]], [P[0], [0.2, 1.9, 4.75], [0, 1.74, 0.5], 'r'], [P[2] + 0.1, [0.0, 1.95, 5.0], [0, 1.78, 0.5], 'r'], [T1, [0.0, 1.95, 4.8], [0, 1.78, 0.5], 'r'], [T1 + 0.2, [0.02, 2.0, 4.45], [0, 1.84, 0.5], 'g'], [T2 - 0.02, [0.0, 1.99, 4.36], [0, 1.83, 0.5], 'r'], [T2 + 0.2, [0.0, 1.95, 4.45], [0, 1.78, 0.5], 'g'], [T3 - 0.02, [0.0, 1.94, 4.38], [0, 1.77, 0.5], 'r'], [T3 + 0.24, [0.0, 1.94, 4.78], [0, 1.76, 0.5], 'g'], [D + 0.3, [0.0, 1.93, 4.68], [0, 1.76, 0.5], 'r']]), sacude(s, P.map(q => [q, 0.08]).concat([[TF + 0.5, 0.05]])));
  const piso = (q) => { const a = s - q; return a < -0.18 ? 0 : a < 0 ? Math.max(0.02, tramo(a, -0.18, 0)) : 1 + 0.1 * Math.exp(-a * 9) * Math.sin(a * 34); }, on = (a, b) => suave(tramo(s, a, a + 0.12)) * (b == null ? 1 : 1 - suave(tramo(s, b, b + 0.2))), todos = suave(tramo(s, J3 + 0.55, J3 + 0.8)) + 1 - suave(tramo(s, T1 - 0.1, T1)), luz = (a, j, b) => Math.max(0.52, Math.min(1, todos), on(a, b)) + 0.6 * imp(s, j, 5), ve = tramo(s, TV - 0.1, TV + 0.45);
  B.tarta({ x: 0, y: Y - 0.02, z: 0.5, t: s, pisos: P.map(piso), luz: [luz(T3, J3), luz(T2, J2, T3), luz(T1, J1, T2)], velas: ve, esc: EX }).scale.y = EY; P.forEach((q, i) => { [-1, 1].forEach(l => F.humo(s, q, [l * (0.84 - 0.18 * i), yT(0.4 + 0.5 * i), 1.0], 0.32, 7, [l * 0.5, 0.1], 0.5)); }); [J1, J2, J3].forEach((q, i) => [-1, 1].forEach(l => F.chispas(s, q, [l * ([0.55, 0.74, 0.94][i] * EX + 0.1), yT([1.58, 1.08, 0.58][i]), 0.9], 0.5, 9)));
  // MOM, detrás: aplaude, mira el piso que toca, asiente y vigila
  const dice = [J1, J2, J3].reduce((a, q) => a + imp(s, q, 6), 0), p = B.guion(s, Object.assign({}, PASMO, { my: -0.8, mi: [0.44, 1.26, 0.2], md: [-0.44, 1.26, 0.2], di: [0.2, 1, 0], dd: [-0.2, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 }), [[P[2] + 0.04, 0.06, Object.assign({}, RISA, { cejaA: 0.8, my: 0 })], [TV, 0.2, { luz: 0.75 }], [T1 - 0.02, 0.18, Object.assign({}, LISTA, { my: 0.6, mx: 0, gy: -0.1, luz: 0.45, cab: [0.12, 0, 0], mi: [0.3, 0.6, 0.2], md: [-0.3, 0.6, 0.2] })], [J1, 0.12, { my: 0, abre: 0.9, cejaA: 0.5 }], [T2, 0.16, { my: 0.7, abre: 0.7, cejaA: 0.1 }], [J2, 0.12, { my: 0, abre: 0.9, cejaA: 0.5 }], [T3, 0.16, { my: 0.8, abre: 0.7, cejaA: 0.1 }], [J3, 0.12, Object.assign({}, ALEGRE, { my: 0, luz: 0.5, bd: 0.12 })], [TF, 0.12, Object.assign({}, SERIA, { mx: 0.9, my: 0.6, cejaT: 0.7, luz: 0.4, cab: [0.1, 0.16, 0] })], [TF + 0.5, 0.04, { prieto: 1, bw: 0.24, bt: 0.8 }]]); Object.assign(p, { x: 0, y: lerp(0.12, 1.2, rebote(tramo(s, P[2] + 0.04, P[2] + 0.3))) + 0.02 * Math.abs(Math.sin(s * 6)) * (s < T1 ? 2 : 1) - 0.05 * dice * Math.sin(PI * Math.min(1, dice)), z: -0.75, esc: 1.0 });
  // ladrona de nata
  const en = suave(tramo(s, TF - 0.14, TF + 0.3)), fu = suave(tramo(s, TF + 0.54, TF + 0.76)); if (en > 0.01 && fu < 0.99) { const H = [lerp(1.9, 0.84, en) + 1.1 * fu, yT(1.42) + 0.03 * Math.sin(s * 14) - 0.1 * imp(s, TF + 0.5, 8), 0.66]; B.mano(ondea([[2.6, 2.2, 0.2], [H[0] + 0.6, H[1] + 0.22, 0.5], [H[0] + 0.24, H[1] + 0.12, 0.62], H], s, 0.5), { dedos: [-1, -0.35, 0], palma: [0, -0.2, 1], puno: 0.1 + 0.4 * Math.abs(Math.sin(s * 11)) * (s > TF + 0.5 ? 0 : 1), esc: 0.7, gira: 0.3 }); }
  if (s > TF + 0.16) { const b = tramo(s, TF + 0.4, TF + 0.5), a = suave(tramo(s, TF + 0.16, TF + 0.34)); p.mi = lp3([0.3, 0.6, 0.2], B.aLocal(p, [0.76, yT(1.42) + 0.5 - 0.4 * b, 0.42]), a); p.di = [0.5, 0.6 - 1.2 * b, 0.6]; p.pi = [0, -1, 0.3]; p.fi = 0.1; p.ci = [1, 0.6, 0]; } B.mom(p); B.gorro(B.MOM.punto([0.27, 1.69, 0.02]), -0.95 + 0.05 * Math.sin(s * 4), 0.8); F.golpe(0, s, TF + 0.5, [0.84, yT(1.42) + 0.1, 1.0], 0.2);
};

// 6 · a) «Send this to her»: MOM, sola con su taza. Vibra el móvil · «call her»: MY BOY. Se le ilumina la cara · b) la bandera del buzón sube: ha llegado otra carta. Mete el abrecartas… y el último fotograma es el primero.
const E6 = function (t, s, e, W, X, F, V, K, A, B) {
  const M = e.seg[0].marcas, FIN = e.fin - e.ini, { TB, TL, TA, TV } = TT.E6(M, null, FIN), Y = B.YM;
  if (s < TV) {
    const co = suave(tramo(s, TA - 0.05, TA + 0.26)), ab = suave(tramo(s, TA + 0.75, TA + 1.05)), vib = s > TB && s < TA - 0.05 ? Math.sin(s * 95) * (Math.floor((s - TB) * 3.4) % 2 ? 0.25 : 1) : 0; B.luzCocina({ hemi: lerp(0.62, 0.86, co), sol: lerp(0.8, 1.15, co), solC: 0xffe2b8, cal: [lerp(0.7, 1.7, co), 0.3, 1.7, 1.8, 0xffc98a] }); X.sombra(2.2, 0, 1.1, 0.3); B.cocina(); B.mesa({ z: 0.1 });
    camara(W, via(s, [[0, [0.5, 1.6, 3.5], [0.1, 1.3, 0]], [TB, [0.42, 1.56, 3.3], [0.09, 1.29, 0], 'r'], [TL, [0.3, 1.5, 3.05], [0.08, 1.3, 0], 'r'], [TA + 0.2, [0.12, 1.5, 2.75], [0.02, 1.38, 0]], [TV, [0.0, 1.5, 2.25], [-0.02, 1.42, 0], 'r']]), [0, 0]);
    const p = B.guion(s, Object.assign({}, SERIA, { cejaT: -0.5, enf: -0.35, gy: -0.12, my: 0.55, mx: -0.3, bw: 0.13, bc: -0.03, abre: 0.66, cab: [0.16, -0.12, 0.05], mi: [0.3, 0.86, 0.34], di: [-0.6, 0.5, 0.4], pi: [-0.6, 0, 0.7], fi: 0.7, md: [-0.3, 0.86, 0.34], dd: [0.6, 0.5, 0.4], pd: [0.6, 0, 0.7], fd: 0.7 }), [[TB + 0.1, 0.14, { mx: 0.6, my: 0.75, abre: 0.9, cejaT: -0.2, cejaA: 0.5, cab: [0.14, 0.14, 0] }], [TA, 0.16, Object.assign({}, PASMO, { mx: 0.35, my: 0.25, cejaT: -0.7, cab: [0.05, 0.08, 0.02], gy: 0, luz: 0.6, bc: 0.06, bw: 0.2, bd: 0.06 })], [TA + 0.3, 0.3, Object.assign({}, ALEGRE, { mx: 0.35, my: 0.2, cejaT: -0.6, cejaA: 0.8, pup: 1.35, luz: 0.9, rubor: 1, bd: 0.14 })], [TA + 0.8, 0.26, Object.assign({}, RISA, { luz: 0.8, rubor: 1, cab: [0.06, 0.06, -0.17], cejaT: -0.6, bd: 0.08 })]]); Object.assign(p, { x: -0.06, z: -0.1, ry: 0, esc: 1.06 });
    const Q0 = [0.46, Y + 0.05, 0.62], Q1 = [0.27, 1.24, 0.6], C = [0.3, 1.41, 0.2], Pm = lp3(lp3(Q0, Q1, co), C, ab), rx = lerp(lerp(-1.45, -0.1, co), 0, ab), ry = lerp(lerp(0, -0.42, co), -1.15, ab); B.movil({ x: Pm[0] + 0.006 * vib, y: Pm[1] + 0.008 * Math.abs(vib), z: Pm[2], rx, ry, rz: lerp(lerp(-0.2, 0.06, co), -0.12, ab) + 0.03 * vib, llama: s > TB - 0.02 ? 1 : 0, con: s > TA + 0.7 ? 1 : 0, esc: lerp(0.62, 0.62, co) });
    if (co > 0.02) { p.mi = B.aLocal(p, [Pm[0] + lerp(0.12, 0.13, ab), Pm[1] - lerp(0.16, 0.12, ab), Pm[2] - lerp(0.13, 0.05, ab)]); p.di = [-0.3, 1, 0.1]; p.pi = [-0.5, 0, 0.9]; p.fi = lerp(0.25, 0.5, ab); p.ci = [1, -0.7, 0]; if (ab > 0.02) { p.md = lp3([-0.3, 0.86, 0.34], [-0.05, 0.92, 0.36], ab); p.dd = [0.6, 0.6, 0.1]; p.pd = [0, 0, -1]; p.fd = 0.1; } } B.mom(p); B.taza({ x: -0.5, y: Y, z: 0.56, ry: 0.2, esc: 1.35 });
    if (s > TB && s < TA) X.halo({ x: Pm[0], y: Pm[1] + 0.06, z: Pm[2] + 0.1, esc: 0.9, op: 0.4 + 0.3 * Math.abs(vib), color: 0xff9ab0 }); X.halo({ x: 0, y: 1.45, z: -0.9, esc: 3.2 * co, op: 0.35 * co, color: 0xffd59a }); B.corazones(s, TA + 0.3, [0.1, 1.45, 0.35], 9, 1.3); F.chispas(s, TA, Pm, 0.4, 10);
  } else {
    const q = s - FIN, u = suave(tramo(q, -1.42, -1.0)), ban = rebote(tramo(q, -1.3, -1.1)) * (1 - Math.pow(tramo(q, -0.62, -0.46), 2)), abr = suave(tramo(q, -0.5, -0.12)), sac = suave(tramo(q, -0.98, -0.62));
    camara(W, via(q, [[-1.42, [-0.3, 1.36, 3.1], [-0.36, 1.26, 0]], [-1.0, [-0.26, 1.35, 3.0], [-0.3, 1.27, 0], 'r'], [-0.62, [0.02, 1.32, 3.7], [-0.06, 1.29, 0]], [0, CAM0[0], CAM0[1], 'r']]), sacude(q, [[-1.28, 0.04], [0, 0.03]])); B.luzCalle(); X.sombra(2.6, 0, 1.0, 0.2); B.calle(); X.nieve(q + 60, 0, 0, -0.5, 5, 4, 5, 0.9);
    B.buzon(Object.assign({}, BZ0, { ban, pu: rebote(tramo(q, -1.18, -1.0)) * (1 - Math.pow(tramo(q, -0.6, -0.46), 1.5)) + 0.55 * suave(tramo(q, -0.34, -0.06)), tie: Math.sin(q * 50) * imp(q, -1.28, 7) })); const b0 = B.BUZ.boca(-0.1), b1 = B.BUZ.boca(0.36);
    const p = B.guion(q, Object.assign({}, LISTA, { mx: -0.8, my: 0.1, gy: -0.1, md: [-0.5, 0.96, 0.4], dd: [-0.6, 0.5, 0.3], fd: 0.2, mi: [0.36, 0.7, 0.3] }), [[-1.05, 0.12, Object.assign({}, PASMO, { mx: -0.8, my: 0.05 })], [-0.62, 0.2, Object.assign({}, LISTA, { mx: -0.3, my: 0.5, gy: 0 })], [-0.5, 0.36, { md: [-0.34, 0.78, 0.52], dd: [0.5, 0.75, 0.2], pd: [0.4, 0, 0.9], fd: 0.55, cd: [-1, -0.4, 0], mi: [0.06, 0.96, 0.62], di: [-0.5, 0.8, 0], pi: [-0.6, 0, 0.8], fi: 0.8, ci: [1, -0.3, 0] }], [-0.14, 0.13, Object.assign({}, ALEGRE, { luz: 1, mx: -0.35, my: -0.15, cab: [0.02, -0.02, 0.05] })]]); Object.assign(p, CM0); if (q < -0.5) p.md = B.aLocal(p, lp3(lp3(b1, [b0[0], b0[1], b0[2]], 0), [0.0, 0.92, 0.62], sac).map((v, i) => v - [0.06, 0.06, 0][i])); B.mom(p);
    const h = B.MOM.punto('md'), so = [h[0] + 0.14, h[1] + 0.05, h[2] + 0.05]; if (q > -1.1) B.sobre({ x: so[0], y: so[1], z: so[2], rz: -0.12, ry: 0.12 + 0.5 * (1 - sac), rx: -0.1, ab: Math.pow(abr, 2), esc: 1.0 }); if (q > -0.5) { const a = B.MOM.punto('mi'); B.abrecartas({ x: a[0] - 0.02, y: a[1] + 0.03, z: a[2] + 0.04, rz: 1.7, rx: -0.2 }); } if (q > -0.12) { const k = tramo(q, -0.12, 0); B.cifra('mas', '+$75', B.VERm, { px: CF0.px, py: CF0.py, d: CF0.d, alto: CF0.alto * lerp(0.2, 1.07, k), rz: -0.04 }); B.fajo(0, { x: -0.13, y: lerp(so[1], 1.27, k), z: 0.5, esc: k }); X.halo({ x: -0.13, y: 1.27, z: 0.4, esc: 1.5 * k, op: 0.75, color: 0xffe9a0 }); }
    if (q > -0.3) acecha(B, q, 0.85 * suave(tramo(q, -0.3, -0.02)));   // y la mano, otra vez al acecho
    F.chispas(q, -1.28, [b1[0] + 0.1, b1[1] + 0.35, b1[2]], 0.4, 10); void u;
  }
};

const TEXTO = `Your mom got a letter from Social Security. The raise on it isn't the raise she keeps.

Benefits go up 3.6% in January 2027. For the average retired worker, that's about $75 a month: from $2,095 to $2,170. But Medicare goes up too. The standard Part B premium rises $6.50 a month, to $209.40, and it usually comes right out of the check. That leaves about $68.50.

Read her letter together:

1. The new amount, before deductions.
2. What comes out: Medicare, and taxes or other deductions if she has them.
3. What actually lands in the bank.

No letter in the mailbox? It may be in her online Social Security account.

When the money lands in January, by the day she was born:
• 1st to 10th: January 13
• 11th to 20th: January 20
• 21st to 31st: January 27
Benefits since before May 1997, or SSI too? Her dates are different.

Nobody needs to call, register or pay to "activate" anything. The raise is automatic. If someone calls about it, hang up and report it at ssa.gov/scam.

Send this to your mom. Or better, call her.

Educational only, not financial advice. Averages and the standard premium: her numbers may be different.

Sources: Federal Register (October 26, 2026), Social Security Administration (October 14, 2026, and its 2027 payment calendar), Centers for Medicare & Medicaid Services (2027 Part B premium), SSA Office of the Inspector General (October 21, 2026).

#socialsecurity #medicare #retirement #personalfinance`;

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .vin { background: radial-gradient(130% 80% at 50% 46%, transparent 52%, rgba(3,5,12,.62) 100%), linear-gradient(rgba(7,11,22,.94) 0%, rgba(7,11,22,.8) 14%, rgba(7,11,22,.72) 20.5%, rgba(7,11,22,.22) 25%, transparent 30%, transparent 76%, rgba(7,11,22,.8) 100%); }
  .nota { position: absolute; left: 50%; white-space: nowrap; top: 1546px; max-width: 940px; font: 600 24px/1.34 ${MONO}; color: #d3dcea; background: rgba(7,11,22,.84); border-radius: 10px; padding: 7px 14px; opacity: 0; }
`;
const nota = (txt) => `<div class="nota" data-t="translateX(-50%)">${txt}</div>`;
const ESCENAS = [
  { html: () => '', anim: function () {} },
  { html: () => nota('Average retired worker: $2,095 → $2,170 · SSA'), anim: function (s, e, el) { ver(el.querySelector('.nota'), s, e.seg[0].marcas[2] + 0.3, 9); } },
  { html: () => nota('Standard Part B: $202.90 → $209.40 a month · CMS'), anim: function (s, e, el) { ver(el.querySelector('.nota'), s, e.seg[0].marcas[2] + 0.2, 9); } },
  { html: () => nota('Average raise minus the Part B increase, a month'), anim: function (s, e, el) { ver(el.querySelector('.nota'), s, e.seg[0].res[1].ini + 0.1, 9); } },
  { html: () => '', anim: function () {} },
  { html: () => nota('Most retirees · since before May 1997, or with SSI: other dates'), anim: function (s, e, el) { ver(el.querySelector('.nota'), s, e.seg[0].marcas[2], 99); } },
  { html: () => '', anim: function () {} }
];

// ——— efectos de sonido, en su sitio (cache-voz/sfx-*.wav). Los «let-*» son propios de este Reel. ———
const golpes = (L) => {
  const g = [], E = L.escenas.map((e, k) => { const M = e.seg.flatMap(q => q.marcas), R = e.seg.flatMap(q => q.res), FIN = e.fin - e.ini; return Object.assign({ i: e.ini, FIN }, TT['E' + k](M, R, FIN)); });
  const pon = (k, t, n, vol, fin) => g.push({ t: Math.max(0, E[k].i + t), archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: E[k].i + fin } : {}) });
  { const { TZ, TR, TP, TL, TO } = E[0]; pon(0, 0, 'ayu-rasga', 0.3); pon(0, 0.02, 'caja', 0.26); pon(0, TZ - 0.17, 'let-buzon', 0.24); pon(0, TZ - 0.1, 'let-guante', 0.42); pon(0, TR - 0.02, 'abu-sello', 0.34); pon(0, TP - 0.17, 'let-buzon', 0.28); pon(0, TP + 0.6, 'beb-ceja', 0.13); pon(0, TL + 0.28, 'abu-plin', 0.08); pon(0, TO - 0.02, 'whoosh', 0.16); pon(0, TO + 0.16, 'jer-boing', 0.12); pon(0, TO + 0.44, 'let-goma', 0.16); pon(0, TO + 0.85, 'let-buzon', 0.18); }
  { const { TE, TS, T2, TD } = E[1]; pon(1, TE - 0.08, 'gas-estira', 0.11); pon(1, TS - 0.04, 'dec-clac', 0.2); pon(1, TS, 'abu-muelle', 0.14); pon(1, T2, 'whoosh', 0.14); pon(1, TD - 0.05, 'abu-sello', 0.24); pon(1, TD + 0.05, 'caja', 0.2); pon(1, TD + 0.7, 'abu-puntillas', 0.16); }
  { const { TG, T2, TK, T3, TM, TB } = E[2]; pon(2, TG - 0.1, 'let-guante', 0.36); pon(2, TG, 'pat-tapa', 0.2); pon(2, T2 - 0.05, 'whoosh', 0.16); pon(2, TK - 0.05, 'let-cuco', 0.1); pon(2, TM - 0.04, 'abu-sello', 0.24); pon(2, T3 - 0.04, 'whoosh', 0.16); pon(2, T3 + 0.36, 'abu-puntillas', 0.12, TB - 0.05); pon(2, TB - 0.02, 'fsa-splat', 0.5, TB + 0.46); pon(2, TB, 'abu-zasca', 0.36); pon(2, TB + 0.45, 'dec-clac', 0.4); }
  { const { TC, TQ, TN } = E[3]; pon(3, TC - 0.01, 'let-bascula', 0.13); pon(3, TQ - 0.06, 'whoosh', 0.12); pon(3, TQ + 0.2, 'let-goma', 0.07); pon(3, TN - 0.02, 'let-bascula', 0.16); pon(3, TN + 0.9, 'beb-cae', 0.12); }
  { const { TA, TL, TD, TS, TH, TV } = E[4]; pon(4, 0.0, 'pat-ring', 0.3, TA - 0.04); pon(4, TA - 0.04, 'dec-clac', 0.24); pon(4, TL + 0.1, 'let-lobo', 0.12, TD); pon(4, TD, 'pop', 0.2); pon(4, TS - 0.14, 'fsa-chof', 0.15); pon(4, TS, 'abu-sello', 0.3); pon(4, TH - 0.02, 'ott-bota', 0.12); pon(4, TV - 0.02, 'abu-sello', 0.3); pon(4, TV + 0.28, 'gas-sorbo', 0.16); }
  { const { P, TV, J1, J2, J3, TT: TF } = E[5]; P.forEach((q, i) => pon(5, q - 0.03, 'hip-plaf', 0.12 + 0.03 * i)); pon(5, TV - 0.08, 'let-velas', 0.16); [J1, J2, J3].forEach((q, i) => pon(5, q - 0.06, ['fir-plin1', 'fir-plin2', 'fir-plin3'][i], 0.11)); pon(5, TF - 0.05, 'let-goma', 0.1); pon(5, TF + 0.48, 'abu-zasca', 0.32); }
  { const { TB, TA, TV } = E[6], F = E[6].FIN; pon(6, TB, 'let-vibra', 0.12, TA - 0.03); pon(6, TA + 0.3, 'abu-arpa', 0.26); pon(6, TV - 0.06, 'whoosh', 0.2); pon(6, F - 1.34, 'let-buzon', 0.36); pon(6, F - 1.22, 'ding', 0.16); pon(6, F - 0.95, 'paq-papel', 0.24); pon(6, F - 0.63, 'let-buzon', 0.28); }
  [1, 2, 3, 4, 5, 6].forEach(k => pon(k, -0.08, 'whoosh', 0.22));
  return g;
};

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar(); W.F.empieza(); W.V.empieza(); W.K.empieza(); W.A.empieza(); W.M.empieza();
  [E0, E1, E2, E3, E4, E5, E6][k](t, s, e, W, X, W.F, W.V, W.K, W.A, W.M);
  W.M.acaba(); W.A.acaba(); W.K.acaba(); W.V.acaba(); W.F.acaba(); X.cierra();
};
const pildoras = {
  'en-ss-letter': pildora3d({
    slug: 'en-ss-letter', cuenta: 'en', voz: VOZ_ELEVEN, T: { en: { titulo: 'The Social Security raise in the letter isn’t the raise she keeps', guion: GUION } },
    fijo: () => '<div class="hud i fmt">CHECK THE MAIL</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'const SIN_TABLERO = 1;\n' + [PAQ, FAM, VIV, TAR, AYU, CARTA].map(m => m.SCRIPT).join('\n') + '\n' + POSES + '\nconst TT = {' + Object.entries(TT).map(([k, f]) => k + ': ' + f.toString()).join(', ') + '};\nconst ' + Object.entries({ E0, E1, E2, E3, E4, E5, E6 }).map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, inicio: 0.2, sonidos: { escena: null }, cola: 3, corte2d: 'seco', sub: { max: 4, largo: 20, sinSuelta: true }, texto: { en: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
