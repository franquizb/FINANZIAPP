// Formato extenso (≈35 s) · @finanziapp.es (España), en 3D (tres.js + _paquete3d.js + _familia3d.js + _cara3d.js + _cabalgata3d.js + _taco3d.js + _pan3d.js + _croqueta3d.js). No caduca. Mejor un día laborable a las 13:30 de Madrid, con el hambre de antes de comer. La fecha la pone el supervisor.
// es-croqueta · «Se comió una croqueta que iba a la basura. Y lo despidieron.» La croqueta que susurra «por una no pasa nada…», y cada vez que lo dice, pasa algo. Guion, fuentes y portada: guiones/2027-01-es-croqueta.md.
// ES UN CASO REAL Y NO SE NOMBRA A NADIE: ni el supermercado (tampoco un color, un uniforme o un logotipo que lo recuerde), ni el trabajador, ni sus compañeras. El trabajador y la empresa no tienen cara: manos, y un traje con corbata.
// LO QUE NO SE DICE: que la cogiera del cubo de la basura (estaba en el carro de lo que se iba a tirar); que lo que va a la basura se pueda coger; que cobrara los 40.000 euros como hecho seguro (la sentencia dio a elegir); que lo dijera el Supremo; que alguien se chivara.
// En la mesa del final, agua: ni cañas, ni vino, ni copas. Voz ya grabada (VOZ_ELEVEN): no cambiar ni una coma de las frases.
//
// Fuentes (leídas el 26 y el 27-dic-2026; copias en el taller):
// - La sentencia, entera: Tribunal Superior de Justicia de Castilla-La Mancha, 1570/2024, de 15 de octubre (recurso 1329/2024); confirma la del Juzgado de lo Social n.º 1 de Toledo de 13-5-2024. https://www.supercontable.com/informacion/laboral/STSJ_CLM_1570-2024.Se_declara_improcedente_el_despido_.html
//   «el demandante no se comió el blíster entero de croquetas, sino UNA croqueta» · «no tiene ningún valor de mercado, ni siquiera ínfimo» · «readmita al demandante […] o bien le indemnice con la suma de 39.702,17 euros» · «en modo alguno para la imposición de la sanción más grave del mundo laboral».
// - 16 años de antigüedad: Directo al Paladar (19-11-2024) y La Marea (18-11-2024). La empresa eligió indemnizar, según El País, citado por La Marea.
// - La norma: Estatuto de los Trabajadores, arts. 54.1, 56.1 y 59.4 (https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430).
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), CAR = require('./_cara3d'), CAB = require('./_cabalgata3d'), TAC = require('./_taco3d'), PAN = require('./_pan3d'), CRO = require('./_croqueta3d');

cuadra('paquetes de 4,20 € que caben en 39.702,17 €', Math.floor(39702.17 / 4.2), 9452);
cuadra('y sobran, en euros', Math.round((39702.17 - 9452 * 4.2) * 100) / 100, 3.77);
cuadra('años de antigüedad, del 26-6-2007 al 10-7-2023', Math.floor((Date.UTC(2023, 6, 10) - Date.UTC(2007, 5, 26)) / 864e5 / 365.25), 16);

const TEXTO = `Para el grupo del trabajo, antes de comer. 🧆

La historia es real. Toledo, verano de 2023, tienda cerrada. Un empleado con 16 años de antigüedad se come una croqueta de las que iban a tirar. Dos días después, a la calle: según la empresa, se había comido el paquete entero.

Los jueces contestaron que fue una, que camino de la basura ya no valía nada y que echarlo era demasiado. Lo confirmó el Tribunal Superior de Justicia de Castilla-La Mancha en octubre de 2024: readmitirlo o pagarle 39.702,17 €. Esa elección es de la empresa y, según El País, eligió pagar.

⚠️ OJO, NO ES UN BUFÉ LIBRE
Comerse o llevarse cosas del trabajo sí puede acabar en un despido que un juez dé por bueno, aunque vayan a la basura. Aquí pesó que:
✅ fue una, no el paquete
✅ iba a la basura
✅ lo reconoció cuando le preguntaron
✅ fue algo puntual

Estaba prohibido y él lo sabía, así que sancionarlo, sí. Despedirlo, no.

⏳ ¿Te han despedido? Para reclamar tienes 20 días hábiles. Es muy poco y poca gente lo sabe: guárdate el dato.

En tu mesa, ¿quién se come la última? 👇

Contenido educativo; no es asesoramiento legal.
Fuentes: Tribunal Superior de Justicia de Castilla-La Mancha, sentencia 1570/2024; La Marea (18-11-2024) y Directo al Paladar (19-11-2024), que citan a El País; Estatuto de los Trabajadores, arts. 54, 56 y 59.4.

#croquetas #trabajo #despido #derechoslaborales #dinero`;

const GUION = [
  [0, 'Se comió §*una croqueta* §que iba *a la basura*. §Y *lo despidieron*.'],
  [1, 'La tienda, *cerrada*. §Él, con §*{{16 años|dieciséis años}} de antigüedad*. §Y según la empresa, §se comió *el paquete entero*: §*{{4,20 €|cuatro euros con veinte}}*.'],
  [2, 'Los *jueces* contestaron: §no, §*fue una*. §Y *camino de la basura*, §ya *no valía nada*.'],
  [3, 'O lo *readmitían*, §o le pagaban §*casi {{40.000 euros|cuarenta mil euros}}*.'],
  [4, 'Cuidado, que esto §*no es un bufé libre*: §estaba *prohibido* §y él *lo sabía*. §*Sancionarlo, sí*. §*Despedirlo, no*.'],
  [5, 'Mándaselo a quien §*siempre se come la última*. §La de *la vergüenza*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .06em; } #sub { text-shadow: 0 2px 14px rgba(0,0,0,.95), 0 0 5px rgba(0,0,0,.9); }
  #sub > div { margin: 0 -90px; padding: 30px 90px; background: radial-gradient(closest-side, rgba(7,11,22,.6) 0%, rgba(7,11,22,.42) 58%, rgba(7,11,22,0) 100%); } #sub .w.luego { opacity: .7; }
  .vin { background: radial-gradient(140% 90% at 50% 48%, transparent 64%, rgba(3,5,12,.26) 100%), linear-gradient(rgba(7,11,22,.62) 0%, rgba(7,11,22,.46) 18%, transparent 31%, transparent 85%, rgba(7,11,22,.42) 100%); }
  .nota { position: absolute; left: 50%; top: 1500px; font: 700 32px/1.36 ${MONO}; color: #e3e9f5; background: rgba(7,11,22,.88); border-radius: 12px; padding: 10px 20px; opacity: 0; text-align: center; white-space: nowrap; }
  .bo { position: absolute; left: 50%; top: 600px; padding: 14px 38px 20px; border-radius: 46px; background: #fffdf6; border: 7px solid #1b1430; color: #1b1430; font-size: 88px; line-height: 1.04; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; text-align: center; box-shadow: 0 12px 40px rgba(0,0,0,.35); }
  .bo:before { content: ''; position: absolute; left: var(--c, 50%); bottom: -47px; border: 23px solid transparent; border-top-color: #1b1430; } .bo:after { content: ''; position: absolute; left: calc(var(--c, 50%) + 8px); bottom: -28px; border: 15px solid transparent; border-top-color: #fffdf6; }
  .bo.arr:before { bottom: auto; top: -47px; border-top-color: transparent; border-bottom-color: #1b1430; } .bo.arr:after { bottom: auto; top: -28px; border-top-color: transparent; border-bottom-color: #fffdf6; }
  .bo b { color: #c8501e; }
`;
const nota = (txt, st) => `<div class="nota" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`, bo = (cls, txt, st) => `<div class="bo ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;

const ESCENAS = [
  { html: () => bo('', '¿POR <b>UNA</b>?', 'left:34%;top:436px;font-size:100px;--c:62%'), anim: function (s, e, el) { const q = T0(e); ver(el.querySelector('.bo'), s, q.tB); } },
  { html: () => bo('', '¿POR <b>UNA</b>?', 'left:34%;top:436px;font-size:100px;--c:62%') + bo('', '<b>UNA</b>.', 'left:26%;top:440px;font-size:112px;--c:40%'), anim: function (s, e, el) { const q = T1(e), b = el.querySelectorAll('.bo'); el.style.opacity = 1; if (b[0]) { b[0].style.opacity = s < 0.16 ? 1 : 0; b[0].style.transform = 'translateX(-50%)'; } ver(b[1], s, q.tU); } },
  { html: () => bo('', '<b>UNA</b>.', 'left:26%;top:440px;font-size:112px;--c:40%'), anim: function (s, e, el) { const b = el.querySelector('.bo'); el.style.opacity = 1; if (b) { b.style.opacity = s < X2 ? 1 : 0; b.style.transform = 'translateX(-50%)'; } } },
  { html: () => nota('Dan para 9.452 paquetes', 'top:1548px;font-size:36px'), anim: function (s, e, el) { const q = T3(e); ver(el.querySelector('.nota'), s, q.tN); } },
  { html: () => nota('Dan para 9.452 paquetes', 'top:1548px;font-size:36px') + bo('', 'VALE, <b>VALE</b>', 'left:40%;top:446px;font-size:96px;--c:58%'), anim: function (s, e, el) { const q = T4(e), n = el.querySelectorAll('.nota'); el.style.opacity = 1; if (n[0]) { n[0].style.opacity = s < X4 - 0.03 ? 1 : 0; n[0].style.transform = 'translateX(-50%)'; } ver(el.querySelector('.bo'), s, q.tV, q.l0 + 0.34); } },
  { html: () => bo('arr', 'POR UNA NO PASA <b>NADA</b>…', 'left:50%;top:1408px;font-size:66px;--c:50%'), anim: function (s, e, el) { const q = T5(e); ver(el.querySelector('.bo'), s, q.tB, q.tO - 0.06); } }
];

// ——— instantes de cada escena: los usan la animación (en la página) y los sonidos (aquí). Los golpes van en los silencios de verdad de la voz (medidos) ———
const TIEMPOS = `
const X1 = 0.9, X2 = 0.85, X4 = 0.75, X5 = 0.7;   // colas: la etiqueta de 39.702 € · «UNA», y le suenan las tripas a la corbata · la banderita en lo alto · sanción sí, despido no
const fvoz = (e) => e.seg[0].ini + e.seg[0].dur;
const T0 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { l1: 0.18, l2: 0.3, tN: M[1] + 0.06, tF: M[2] - 0.24, tG: M[2] + 0.08, tB: M[2] + 0.26, tE: M[2] + 0.44, tC: fvoz(e) + 0.32 }; };
const T1 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res, f = fvoz(e); return { t0: X1, tK: M[0] - 0.2, tD: M[1] - 0.3, tZ: M[2] - 0.28, tT: M[2] + 0.36, tP: M[3] - 0.22, s1: R[2].ini - 0.02, s2: R[2].ini + 0.44, tE: M[4] + 0.05, tU: f + 0.0, tR: f + 0.3 }; };
const T2 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { t0: X2, tR: M[0] - 0.24, tN: M[0], tM: M[1] - 0.2, l1: M[1] - 0.12, tC: M[2] - 0.12, tZ: M[3] - 0.14 }; };
const T3 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { t0: 0.02, tV: R[0].ini + 0.05, tO: M[0] + 0.03, l1: M[1] + 0.05, tN: M[1] + 0.7, tF: fvoz(e) + 0.04 }; };
const T4 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { t0: X4, tB: X4 + 0.3, tP: M[1] - 0.2, tD: M[2] - 0.12, tV: M[2] + 0.1, l0: M[3] - 0.3, l1: M[3] + 0.06, l1b: M[3] + 0.58, l2: M[4] + 0.04, l2b: M[4] + 0.52 }; };
const T5 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, f = fvoz(e); return { D, t0: X5, tA: M[0] + 0.02, tQ: M[1] - 0.24, f, tR: f + 0.2, tB: f + 0.66, tH: f + 1.02, tS: f + 1.78, tO: f + 2.64 }; };
`;
const TI = new Function(TIEMPOS + 'return { X1, X2, X4, X5, T0, T1, T2, T3, T4, T5, fvoz };')();

// ——— ayudas de la página ———
const POSES = `
const LIENZO = document.getElementById('c3d'), borra = (h, v) => { const a = Math.round(h || 0), b = Math.round(v || 0), f = document.getElementById('bar-f'); if (a < 2 && b < 2) { if (LIENZO.style.filter) LIENZO.style.filter = ''; return; } f.setAttribute('stdDeviation', a + ' ' + b); LIENZO.style.filter = 'url(#bar)'; };
const LUZ = { l: 1, c: 1 }, oscu = (v) => { if (v > 0.985) return; LIENZO.style.filter = 'brightness(' + Math.max(0.03, v).toFixed(3) + ')'; };   // la luz de la tienda y su cartelito, cuando se entra desde el final
const pico = (s, t0, d) => Math.max(0, 1 - Math.abs(s - t0) / d), une = Object.assign, mix = (a, b, u) => { const m = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k], y = b[k]; m[k] = Array.isArray(x) && Array.isArray(y) ? mezcla(x, y, u) : typeof x === 'number' || typeof y === 'number' ? lerp(x == null ? (W3.K.DEF[k] || 0) : x, y == null ? (W3.K.DEF[k] || 0) : y, u) : x === undefined ? y : y === undefined ? x : u < 0.5 ? x : y; } return m; };
const PUL3 = (c, e) => W3.X.pulido(c, { roughness: 0.3, envMapIntensity: 0.4, emissive: e, emissiveIntensity: 0.62 }), AMAR = [PUL3(0xffb300, 0xd98400)], ROJV = [PUL3(0xff4a3a, 0xd81a10)], BLAN = [PUL3(0xffffff, 0xb8b8c8)], AMAV = [W3.X.pulido(0xffc21e, { roughness: 0.3, envMapIntensity: 0.4, emissive: 0xffa200, emissiveIntensity: 0.95 })], BLAV = [W3.X.pulido(0xffffff, { roughness: 0.3, envMapIntensity: 0.4, emissive: 0xd8d8e8, emissiveIntensity: 0.9 })], TINTA = new W3.X.T.MeshBasicMaterial({ color: 0x1a1430 });
const MUDAS = new Set(), muda = (k, m) => { if (MUDAS.has(k)) return; MUDAS.add(k); W3.S.traverse(o => { if (o.isMesh && (o.material === m || o.material === TINTA)) o.castShadow = false; }); };
const golpeT = (k, txt, s, t0, o, w, n) => { if (s < t0 - 0.13) return; W3.X.cae(k, txt, s, t0, o); const N = n || 12; for (let i = 0; i < N; i++) { const a = i / N * 6.2832; W3.X.cae(k + 'o' + i, txt, s, t0, Object.assign({}, o, { px: o.px + w * Math.cos(a), py: o.py + w * Math.sin(a), d: o.d + 0.035, mat: TINTA })); } muda(k + txt, o.mat); };
const ondea = (z, k, f) => (z > 0 ? Math.exp(-z * k) * Math.sin(z * f) : 0), PI2 = Math.PI * 2;
// caras de la croqueta: muchísima cara dura
const PICA = { abre: 0.68, mx: 0.55, my: 0.12, cejaD: 0.055, cejaA: 0.5, cejaT: 0.1, bw: 0.09, bc: 0.042, bx: 0.014, rubor: 0.9 }, INOC = { abre: 0.86, mx: -0.7, my: 0.7, cejaA: 1.2, cejaT: -0.3, bw: 0.035, bu: 0.014, bd: 0.016, bc: 0, rubor: 0.8 }, UY = { abre: 1.2, pup: 0.7, my: 0, cejaA: 1.8, cejaT: -0.5, bw: 0.04, bu: 0.016, bd: 0.028, bc: 0, rubor: 0.8 }, OFEN = { abre: 0.8, mx: 0.3, cejaA: 0.2, cejaT: 0.7, bw: 0.06, bc: -0.02, rubor: 0.9 }, REINA = { abre: 0.62, my: -0.1, cejaA: 1.1, cejaD: 0.03, bw: 0.12, bu: 0.008, bd: 0.05, bc: 0.05, bl: 0.5, rubor: 1 };
const YB = 1.005, CAM0 = [[0, 1.2, 2.0], [0, 1.1, 0]], H0 = [0.4, 1.335, 0.16], S0 = [1.0, 1.6, 0.7], RED = 0.3 / 0.55;
// la croqueta en la bandeja y la mano, a un palmo: el fotograma 0
const TIENTA = (A, W, s, o) => { o = o || {}; const n = o.n || 0, d = o.d || [0, 0]; A.croqueta(0, une({ t: s, x: d[0], y: YB + d[1], z: 0.02, esc: 0.55, lado: 0.03 * Math.sin(s * 4.1), aplasta: 1 + 0.015 * Math.sin(s * 6), mi: [0.58, -0.2, 0.22], md: [-0.58, -0.2, 0.22] }, PICA, { cejaD: 0.05 + 0.032 * Math.sin(s * 7.5) }, o.p || {})); if (!d[0]) A.vaho([-0.06, YB + 0.17, 0.05], [H0[0] - 0.13, H0[1] + 0.13, 0.12], s, (o.v == null ? 1 : o.v)); A.mano(o.m || 0, [S0[0] + d[0], S0[1] + d[1], S0[2]], mezcla([H0[0] - 0.012 * Math.sin(s * 3.2), H0[1] + 0.012 * Math.sin(s * 4.3), H0[2]], [0.16 + d[0], YB + 0.13 + d[1], 0.2], n), { di: mezcla([-0.85, -0.38, 0], [-0.8, -0.6, -0.1], n), pi: [0, -1, 0.1], fi: lerp(0.16 + 0.11 * Math.sin(s * 9.5), 0.75, n) }); };
`;

// 0 · Gancho: 0,00 la tienda a oscuras y la croqueta en su bandeja, A LA BASURA, levantando una ceja; una mano, a un palmo · 0,2 DESPEDIDO POR UNA CROQUETA · ¡ÑAM!, y solo quedan migas · ¡CLAC!, un foco: la mano, con migas · la croqueta vuelve de fantasma, con su aureola de perejil: «¿POR UNA?» · la etiqueta se da la vuelta sola: 39.702 € · se le cae la ceja
const E0 = function (t, s, e, W, X, F, K, Q, C, A) {
  const N = W.PAN, { l1, l2, tN, tF, tG, tB, tE, tC } = T0(e), D = e.fin - e.ini - 0.3 + X1, ca = (1 - suave(tramo(s, tG - 0.06, tG + 0.16))) * LUZ.c; A.tienda({ t: s, cartel: ca, luz: LUZ.l });
  if (s < tN + 0.12) { const na = suave(tramo(s, tN - 0.26, tN - 0.05)), ll = Math.pow(tramo(s, tN - 0.04, tN + 0.12), 1.3); TIENTA(A, W, s, { n: na, d: [0.75 * ll, 0.7 * ll], v: 1 - na, p: na > 0.35 ? { abre: 0.6, cejaA: 1, bw: 0.1, bc: 0.05, bd: 0.02, mx: 0.3, my: 0.4 } : {} }); }
  A.migas(s, tN, [0.02, YB, 0.1], 0.62, 60, { flota: 1, dur: 1.15 }); A.migas(s, tN + 0.05, [0.44, 1.6, 0.2], 0.4, 30, { suelo: 0.835, dur: 1.2, sem: 2 }); { const w = (s - tN) / 0.62; if (w > 0 && w < 1) Q.suelta('¡ÑAM!', '#e0304a', { x: 0.08, y: 1.3 + 0.05 * w, z: 0.5, esc: 0.58 * rebote(Math.min(1, w * 5)), op: Math.min(1, 4 * (1 - w)), rz: -0.12 }); }
  // ¡clac!: la mano, con las migas encima
  if (s > tF - 0.05) { const u = rebote(tramo(s, tF - 0.05, tF + 0.1)), fu = suave(tramo(s, tG + 0.06, tG + 0.34)), z = s - tF, X_ = lerp(lerp(0.95, 0.27, u), 1.1, fu), Y_ = lerp(1.05, 1.33, u) + 0.006 * Math.sin(s * 46) * (1 - fu); if (fu < 0.98) { const b = A.mano(0, [1.05, 0.9, 0.7], [X_, Y_, 0.2], { di: [-0.05, 1, 0.02], pi: [0, 0, 1], fi: 0.02, codo: [0.5, -0.6, 0.3] }); void b; for (let i = 0; i < 9; i++) A.miga(X_ - 0.06 + 0.12 * K.rd(i, 3), Y_ + 0.03 + 0.24 * K.rd(i, 4), 0.255, 0.5 + 0.5 * K.rd(i, 5), i); } N.foco(1, { x: 0.27, y: 0.8, z: 0.1, r: 0.4, alto: 3.2, op: z > 0 ? 3.4 * (1 - fu) : 0 }); }
  // y vuelve
  if (s > tG) { const u = rebote(tramo(s, tG, tG + 0.36)), g = suave(tramo(s, tE + 0.14, tE + 0.36)), gi = 3 * suave(tramo(s, tE - 0.02, tE + 0.24)), cae = tramo(s, tC, tC + 0.7), P = s < tE - 0.05 ? une({}, INOC, { mx: 0.5 * Math.sin(s * 5), my: 0.1, abre: 0.95, cejaA: 1.5, cejaT: -0.5 }) : une({}, UY, { mx: 0, my: s < tC ? -0.75 : -0.35, tiembla: s < tC ? 0.4 : 0 }); A.croqueta(1, une({ t: s, x: 0, y: lerp(0.9, 1.115, u) + 0.012 * Math.sin(s * 4), z: 0.1, esc: 0.53 * Math.max(0.05, u), lado: 0.04 * Math.sin(s * 3), cae, mi: [0.62, lerp(-0.2, 0.12, u), 0.22], md: [-0.62, lerp(-0.2, 0.12, u), 0.22], di: [0.5, 0.8, 0.2], dd: [-0.5, 0.8, 0.2], pi: [0, 0.3, 1], pd: [0, 0.3, 1], fi: 0.05, fd: 0.05 }, P, { etq: { a: 'A LA BASURA', b: '39.702 €', gira: gi, esc: lerp(1, 2.2, g), x: lerp(0.37, 0, g), y: lerp(0.35, -0.19, g), z: lerp(0.31, 1.0, g) } })); if (s < tG + 0.6) F.humo(s, tG, [0, 0.9, 0.15], 0.2, 9); if (s > tE + 0.3) F.chispas(s, tE + 0.3, [0, 0.95, -0.2], 0.8, 16); }
  camara(W, via(s, [[0, ...CAM0], [tN - 0.02, [0.01, 1.2, 1.9], [0.01, 1.1, 0], 'r'], [tN + 0.12, [0.03, 1.24, 2.14], [0.03, 1.12, 0], 'g'], [tF - 0.02, [0.05, 1.24, 2.02], [0.04, 1.14, 0], 'r'], [tF + 0.12, [0.04, 1.27, 2.16], [0.04, 1.16, 0], 'g'], [tE, [0, 1.27, 2.05], [0, 1.15, 0], 'r'], [tE + 0.22, [0, 1.24, 1.98], [0, 1.12, 0], 'g'], [D + 0.1, [0, 1.22, 1.84], [0, 1.1, 0], 'r']]), sacude(s, [[l1, 0.02], [l2, 0.03], [tN, 0.03], [tF, 0.05], [tE + 0.3, 0.02]]));
  if (s < tE - 0.02) { golpeT('a1', 'DESPEDIDO', s, l1, { px: 540, py: 1356, d: 1.42, alto: 132, max: 940, rz: 0.012, mat: BLAV[0] }, 11, 12); golpeT('a2', 'POR  UNA  CROQUETA', s, l2, { px: 540, py: 1496, d: 1.4, alto: 132, max: 960, rz: 0.012, mat: AMAV[0] }, 11, 12); }
};

// 1 · La acusación: la persiana se cierra de golpe, CERRADA · de la pared se cae un diploma, 16 AÑOS · un traje sin cara planta un paquete en la mesa y le da al sello: EL PAQUETE ENTERO, 4,20 € · el fantasma levanta un dedo: «UNA» · y al traje le suenan las tripas: ¡RRRUG!
const E1 = function (t, s, e, W, X, F, K, Q, C, A) {
  if (s < X1) { E0(t, ESC[1].ini - ESC[0].ini + s, ESC[0], W, X, F, K, Q, C, A); return; }
  const { t0, tK, tD, tZ, tT, tP, s1, s2, tE, tU, tR } = T1(e), D = e.fin - e.ini - 0.3 + X2; borra(90 * Math.max(pico(s, t0, 0.05), pico(s, tD, 0.05), pico(s, tT, 0.05)), 0);
  if (s < tD) {   // ——— la persiana
    const u = tramo(s, t0 - 0.1, tK), z = s - tK, b = Math.min(1, 0.18 + 0.82 * Math.pow(u, 2.1)) - (z > 0 ? 0.03 * Math.abs(Math.sin(z * 22)) * Math.exp(-z * 9) : 0); A.persiana({ t: s, baja: b, mece: z > 0 ? Math.exp(-z * 3) : 0.4 * u }); if (z > 0) [-0.8, 0, 0.8].forEach(x => F.humo(s, tK, [x, 0.06, 0.05], 0.22, 6)); A.croqueta(1, une({ t: s, x: -0.46, y: 0.96 + 0.02 * Math.sin(s * 4), z: 0.95, esc: 0.62, ry: 0.35, mi: [0.55, 0.1, 0.25], md: [-0.55, -0.15, 0.2], di: [0.4, 0.9, 0.2], pi: [0, 0.4, 1], fi: 0.05 }, z < 0 ? une({}, INOC, { mx: 0.8, my: 0.5 }) : une({}, UY, { mx: 0.6, my: 0.2, prieto: z < 0.12 ? 1 : 0 })));
    camara(W, via(s, [[t0, [0.05, 1.86, 5.3], [0, 1.84, 0]], [tK - 0.03, [0.02, 1.84, 4.9], [0, 1.82, 0], 'r'], [tK + 0.12, [0, 1.84, 5.1], [0, 1.81, 0], 'g'], [tD, [0, 1.84, 4.95], [0, 1.81, 0], 'r']]), sacude(s, [[tK, 0.1]])); return;
  }
  if (s < tT) {   // ——— dieciséis años
    A.despacho({ clavo: 1 }); const z = s - tZ, w = Math.max(0, z), Yf = 0.5, yy = 1.52 - 15 * w * w, sue = Math.sqrt((1.52 - Yf) / 15), y = yy > Yf ? yy : Yf + 0.05 * Math.abs(Math.sin((w - sue) * 16)) * Math.exp(-(w - sue) * 7), br = tramo(s, tD + 0.4, tD + 0.8); A.diploma({ x: 0.02, y, z: w > 0 ? -0.46 + 0.4 * Math.min(1, w * 3.6) : -0.5, rz: z < -0.16 ? 0.02 * Math.sin(s * 3) : z < 0 ? -0.2 * tramo(z, -0.16, 0) : -0.2 + 0.32 * Math.min(1, w / sue), rx: w > sue ? -0.12 : 0, esc: 1 + 0.03 * Math.sin(PI2 * br) }); if (w > sue) [-0.4, 0.4].forEach(x => F.humo(s, tZ + sue, [x, 0.06, 0.1], 0.2, 7)); if (br > 0 && br < 1) F.chispas(s, tD + 0.45, [0, 1.6, -0.3], 0.5, 12);
    A.croqueta(1, une({ t: s, x: lerp(0.34, 0.22, suave(tramo(z, 0, 0.26))), y: lerp(0.82, 1.3, suave(tramo(z, 0, 0.26))) + 0.02 * Math.sin(s * 4), z: 0.5, esc: 0.42, ry: -0.3 }, z < -0.14 ? une({}, PICA, { mx: -0.6, my: 0.7, abre: 0.95, cejaA: 1.2, bc: 0.03 }) : une({}, UY, { mx: -0.6, my: z < 0.3 ? 0.5 : -0.5, prieto: Math.abs(z - sue) < 0.09 ? 1 : 0 }), z < -0.14 ? {} : { mi: [0.2, -0.1, 0.42], md: [-0.2, -0.1, 0.42], di: [-0.3, 0.9, 0.1], dd: [0.3, 0.9, 0.1], pi: [0, 0, -1], pd: [0, 0, -1], fi: 0.1, fd: 0.1 }));
    camara(W, via(s, [[tD, [0.05, 1.42, 3.35], [0.02, 1.22, 0]], [tZ - 0.02, [0.02, 1.42, 2.95], [0.02, 1.24, 0], 'r'], [tZ + 0.3, [0.02, 1.3, 3.1], [0.02, 0.98, 0], 's'], [tT + 0.05, [0.02, 1.28, 2.95], [0.02, 0.96, 0], 'r']]), sacude(s, [[tZ + 0.26, 0.06]])); return;
  }
  // ——— el traje y el paquete
  A.despacho({ mesa: 1 }); const zp = s - tP, pl = Math.pow(tramo(s, tP - 0.16, tP), 2), se = (q) => Math.max(0, 1 - Math.abs(s - q) / 0.13), gol = Math.max(se(s1), se(s2)), tr = s > tR ? Math.min(1, (s - tR) * 8) * (1 - suave(tramo(s, tR + 0.62, tR + 0.95))) : 0, tap = suave(tramo(s, tR + 0.06, tR + 0.26));
  A.traje({ t: s, x: 0, y: 0, z: -0.34, tripa: tr, lado: 0.012 * Math.sin(s * 2.6) + 0.03 * gol, incl: 0.05 * pl * (1 - tap) });
  A.paquete({ x: -0.14, y: lerp(2.5, 0.8, pl), z: 0.36, ry: 0.1, esc: 0.66, aplasta: 1 + 0.12 * ondea(zp, 8, 28), mx: s < s1 ? 0 : 0.7, my: s < tU ? 0.1 : 0.7, abre: 1.1, pup: 0.8, cejaA: 1.4, cejaT: -0.7, bw: 0.026, bu: 0.006, bd: 0.012, bc: 0 }); if (zp > 0) [-0.5, 0.26].forEach(x => F.humo(s, tP, [x, 0.84, 0.56], 0.18, 6));
  // las manos: una planta el paquete, la otra sella; y luego, las dos a la tripa
  const TB = (k) => [k * 0.13, 1.03 + 0.012 * Math.sin(s * 24) * tr, 0.13], m2 = s < tP + 0.14 ? mezcla([-0.38, 2.42, 0.3], [-0.42, 1.06, 0.5], pl) : mezcla([-0.42, 1.06, 0.5], [-0.62, 0.86, 0.5], suave(tramo(s, tP + 0.14, tP + 0.4))), Sy = lerp(1.14, 0.83, Math.pow(gol, 0.6)), nud = 1 - suave(tramo(s, tP - 0.08, tP + 0.16)), m1 = s < s1 - 0.4 ? mezcla([0.55, 0.92, 0.45], [0.085, 1.5 + 0.012 * Math.sin(s * 14), 0.11], nud) : [0.42, Sy + 0.2, 0.62]; const h1 = mezcla(m1, TB(1), tap), h2 = mezcla(m2, TB(-1), tap); A.mano(1, [0.56, 1.42, -0.28], h1, { di: mezcla(mezcla([-0.5, -0.75, 0.2], [-0.75, 0.6, 0.15], nud), [-0.9, -0.15, 0.1], tap), pi: mezcla(mezcla([-0.7, -0.3, -0.3], [-0.2, 0, -1], nud), [0, 0, -1], tap), fi: lerp(0.7, 0.1, tap), codo: [0.8, -0.4, 0.3], Lb: 1.0 }); A.mano(2, [-0.56, 1.42, -0.28], h2, { di: mezcla([0.5, -0.8, 0.2], [0.9, -0.15, 0.1], tap), pi: mezcla([0.6, -0.6, 0], [0, 0, -1], tap), fi: lerp(0.25, 0.1, tap), codo: [-0.8, -0.4, 0.3], Lb: 1.0 }); if (s > s1 - 0.4) A.selloE({ x: 0.42, y: lerp(Sy, 0.803, tap), z: 0.62, rz: 0.1 * tap, esc: 0.86 });
  // «UNA»
  const li = rebote(tramo(s, tU - 0.02, tU + 0.2)); A.croqueta(1, une({ t: s, x: -0.36, y: 1.3 + 0.016 * Math.sin(s * 4), z: 0.4, esc: 0.37, ry: 0.22 + 0.42 * Math.sin((s - tE) * 13) * suave(tramo(s, tE + 0.1, tE + 0.3)) * (1 - suave(tramo(s, tU - 0.3, tU - 0.1))) }, s < tU - 0.05 ? une({}, OFEN, { mx: 0.6, my: -0.3 }) : s < tR ? une({}, OFEN, { mx: 0, my: 0, abre: 0.95, cejaA: 1, cejaT: 0.3, bw: 0.05, bd: 0.03, bu: 0.012, bc: 0 }) : une({}, PICA, { mx: 0.7, my: -0.4 }), { mi: [0.6, lerp(-0.18, 0.42, li), 0.24], di: [lerp(0, 0.05, li), lerp(-1, 1, li), 0.05], pi: [0, 0, 1], fi: li > 0.4 ? [0.85, 0, 0.95, 0.95] : 0.4 }));
  if (s > tR) { const w = tramo(s, tR, tR + 0.75); if (w < 1) Q.suelta('¡RRRUG!', '#c8501e', { x: 0.1 + 0.012 * Math.sin(s * 60), y: 1.2 + 0.03 * Math.sin(s * 44), z: 0.62, esc: 0.72 * rebote(Math.min(1, w * 6)), op: Math.min(1, 5 * (1 - w)), rz: 0.08 + 0.05 * Math.sin(s * 52) }); }
  camara(W, via(s, [[tT, [0.05, 1.44, 3.2], [0, 1.12, 0]], [tP - 0.03, [0.03, 1.42, 2.95], [0, 1.12, 0], 'r'], [tP + 0.13, [0.03, 1.44, 3.15], [0, 1.1, 0], 'g'], [tU, [0, 1.4, 2.8], [0, 1.1, 0], 'r'], [tR, [0, 1.4, 2.72], [0, 1.11, 0], 'r'], [tR + 0.14, [0.02, 1.4, 2.85], [0.02, 1.11, 0], 'g'], [D + 0.1, [0.03, 1.38, 2.6], [0.03, 1.12, 0], 'r']]), sacude(s, [[tP, 0.07], [s1, 0.02], [s2, 0.02], [tR, 0.03]]));
  if (s < tE - 0.08) { golpeT('p1', 'EL  PAQUETE', s, s1, { px: 540, py: 1330, d: 1.42, alto: 122, max: 920, rz: 0.012, mat: ROJV[0] }, 11, 12); golpeT('p2', 'ENTERO', s, s2, { px: 540, py: 1470, d: 1.4, alto: 132, max: 920, rz: 0.012, mat: ROJV[0] }, 11, 12); } else golpeT('p3', '4,20  €', s, tE, { px: 540, py: 1430, d: 1.42, alto: 178, max: 920, rz: 0.012, mat: AMAR[0] }, 13, 12);
};

// 2 · El juicio: PRUEBA N.º 1, unas migas bajo una campana de cristal · el juez se acerca con la lupa… ¡RRRUG! Se giran todos; él tose · ¡PUM!: FUE UNA · y la etiqueta se da la vuelta sola: de 4,20 € a 0 €
const E2 = function (t, s, e, W, X, F, K, Q, C, A) {
  if (s < X2) { E1(t, ESC[2].ini - ESC[1].ini + s, ESC[1], W, X, F, K, Q, C, A); return; }
  const { t0, tR, tN, tM, l1, tC, tZ } = T2(e), D = e.fin - e.ini - 0.3; borra(90 * pico(s, t0, 0.05), 0);
  if (s >= tC) {   // ——— ella, en el banquillo: la etiqueta, de 4,20 € a 0 €
    Q.juzgado({ sinSillon: 1, luz: { hemi: 0.92, sol: 1.5, solC: 0xffe6bc, contra: 0.7, cal: [1.9, 0.5, 1.75, 2.0, 0xffb860] } }); const z = s - tC, zz = s - tZ, sa = rebote(tramo(s, tC, tC + 0.22)); A.banquillo({ x: 0, y: 0.5, z: 0.6 }); A.croqueta(1, une({ t: s, x: 0, y: lerp(1.16, 1.325, sa) + 0.012 * Math.sin(s * 4), z: 0.78, esc: 0.62, mi: [0.44, -0.3, 0.72], md: [-0.44, -0.3, 0.72], di: [0.1, -0.35, 1], dd: [-0.1, -0.35, 1], pi: [0, -1, 0], pd: [0, -1, 0], fi: 0.55, fd: 0.55, lado: 0.03 * Math.sin(s * 3) }, zz < 0.02 ? une({}, REINA, { mx: 0, my: z < 0.45 ? 0 : -0.55, abre: 0.7, cejaA: 0.7, cejaD: 0.075 }) : zz < 0.34 ? une({}, UY, { my: -0.8, abre: 1.1 }) : une({}, OFEN, { mx: 0, my: -0.1, abre: 0.9, cejaA: 0.5, cejaT: 0.8, bw: 0.05, bc: -0.028 }), { etq: { a: '4,20 €', b: '0 €', gira: 3 * suave(tramo(s, tZ - 0.03, tZ + 0.2)), esc: 2.75 * (1 + 0.1 * ondea(zz - 0.2, 6, 20)), x: 0, y: -0.47, z: 0.99, rz: 0.05 * Math.sin(s * 3.2) } })); if (zz > 0.16) F.chispas(s, tZ + 0.18, [0, 0.86, 1.6], 0.4, 12);
    camara(W, via(s, [[tC, [0.04, 1.5, 3.2], [0.0, 1.2, 0.7]], [tZ, [0.02, 1.49, 3.04], [0, 1.2, 0.7], 'r'], [tZ + 0.2, [0, 1.49, 2.96], [0, 1.2, 0.7], 'g'], [D + 0.3, [0, 1.49, 2.84], [0, 1.2, 0.7], 'r']]), sacude(s, [[tZ + 0.18, 0.02]])); return;
  }
  Q.juzgado(); const zr = s - tR, zm = s - tM, rug = zr > 0 ? Math.exp(-zr * 3) * Math.min(1, zr * 14) : 0, ac = suave(tramo(s, t0, t0 + 0.7)) * (1 - suave(tramo(s, tR + 0.02, tR + 0.18))), tos = suave(tramo(s, tR + 0.1, tR + 0.22)) * (1 - suave(tramo(s, tM - 0.3, tM - 0.14))), g = zm < 0 ? 0.95 * suave(tramo(s, tM - 0.42, tM - 0.13)) * (1 - Math.pow(tramo(s, tM - 0.09, tM), 2)) : 0.15 * Math.max(0, Math.sin(Math.min(1, zm / 0.18) * PI2 / 2));
  A.campana({ x: 0.0, y: 0.8, z: 0.95, esc: 0.72 });
  Q.juez(une({ x: 0.02, y: -0.02 - 0.05 * ac + 0.012 * Math.sin(zr * 50) * rug, z: 0.0, esc: 1.08, mundo: 1, gaf: 1, incl: 0.2 * ac, mi: mezcla([0.34, 1.26 - 0.02 * ac, 0.66], [0.12, 1.42, 0.42], tos), di: mezcla([-0.35, 1, 0.3], [-0.9, 0.35, 0.1], tos), pi: mezcla([-0.6, 0, 0.8], [0, 0, -1], tos), fi: 0.85, md: [-0.36, 1.0 + 0.1 * suave(tramo(s, tM - 0.4, tM - 0.14)) * (zm < 0 ? 1 : 0), 0.6], dd: [0.2, 0.2, 1], pd: [0, -1, 0], fd: 0.9, cab: [0.12 + 0.2 * ac, 0.02, 0] }, s < tR ? { mx: 0.05, my: -0.6, abre: 0.95, cejaA: 1.1, bw: 0.13, bc: 0.0 } : s < tN - 0.02 ? { mx: 0.75 * Math.sin(zr * 14), my: 0.1, abre: 1.25, pup: 0.7, cejaA: 1.8, bw: 0.07, bu: 0.02, bd: 0.03, bc: 0 } : zm < 0 ? { cab: [0.08, 0.34 * Math.sin((s - tN) * 22), 0], abre: 0.6, cejaT: 0.3, bw: 0.12, bc: -0.03 } : { mx: 0, my: -0.1, cejaT: 0.35, abre: 0.85, bw: 0.15, bc: zm < 0.3 ? -0.02 : 0.03 }));
  if (tos < 0.6 && s < tR + 0.2) { const L_ = { x: 0.11 + 0.035 * Math.sin((s - t0) * 2.6), y: 1.36 - 0.05 * ac, z: 0.74 + 0.1 * ac, rz: 0.35, esc: 0.5 }; X.pon(X.lupa, L_); A.ojoLupa(une({}, L_, { z: L_.z - 0.004, rz: -0.04, mx: 0.6 * Math.sin((s - t0) * 5), my: -0.5 })); } if (zr > 0) { const w = zr / 0.56; if (w < 1) Q.suelta('¡RRRUG!', '#c8501e', { x: 0.03 + 0.012 * Math.sin(s * 60), y: 1.05 + 0.02 * Math.sin(s * 44), z: 1.5, esc: 0.84 * rebote(Math.min(1, w * 5)), op: Math.min(1, 6 * (1 - w)), rz: -0.06 + 0.05 * Math.sin(s * 52) }); }
  // se giran todos: el traje y ella
  const gir = suave(tramo(s, tR + 0.05, tR + 0.22)); A.traje({ t: s, x: -0.8, y: -0.05, z: -0.35, esc: 0.98, lado: 0.02 * Math.sin(s * 3) - 0.1 * gir }); A.croqueta(1, une({ t: s, x: 0.5, y: 1.42 + 0.014 * Math.sin(s * 4), z: 0.6, esc: 0.36, ry: -0.3 }, s < tR ? une({}, INOC, { mx: -0.5, my: -0.5 }) : zm < 0 ? une({}, PICA, { mx: -0.85, my: 0.1, cejaD: 0.07, cejaI: 0.03 }) : une({}, REINA, { mx: 0, my: -0.1 }), { mi: [0.6, zm > 0 ? 0.35 : -0.15, 0.24], di: zm > 0 ? [0.05, 1, 0] : [0.1, -1, 0.2], pi: [0, 0, 1], fi: zm > 0 ? [0.85, 0, 0.95, 0.95] : 0.4 }, { etq: { a: '4,20 €', b: '0 €', gira: 0 } }));
  if (s > tM - 0.5) { A.peana({ x: -0.36, y: 0.86, z: 1.4, esc: 0.8 }); Q.mazo({ x: -0.36, y: 1.015, z: 1.4, ry: PI2 / 2, giro: -g, esc: 0.55 }); F.golpe(0, s, tM, [-0.36, 0.96, 1.55], 0.15); }
  camara(W, via(s, [[t0, [0.05, 1.42, 3.7], [0.02, 1.08, 0.3]], [tR - 0.02, [0.02, 1.38, 3.3], [0.02, 1.1, 0.3], 'r'], [tR + 0.14, [0.03, 1.4, 3.6], [0.02, 1.1, 0.3], 'g'], [tM - 0.03, [0.02, 1.4, 3.45], [0.02, 1.1, 0.3], 'r'], [tM + 0.13, [0, 1.42, 3.75], [0.02, 1.08, 0.3], 'g'], [tC, [0, 1.4, 3.55], [0.02, 1.08, 0.3], 'r']]), sacude(s, [[tR, 0.04], [tM, 0.1]]));
  golpeT('u1', 'FUE  UNA', s, l1, { px: 540, py: 1486, d: 1.42, alto: 160, max: 900, rz: 0.012, mat: AMAR[0] }, 13, 12);
};

// 3 · Dos puertas: VUELVE y 39.702,17 € · la segunda se abre sola: una avalancha de paquetes, y ella arriba, con su banderita: CASI 40.000 €
const E3 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { t0, tV, tO, l1, tN, tF } = T3(e), D = e.fin - e.ini - 0.3 + X4; borra(90 * pico(s, 0, 0.06), 0); const zo = s - tO, a1 = 0.32 * rebote(tramo(s, tV, tV + 0.25)) * (1 - 0.6 * suave(tramo(s, tO - 0.1, tO + 0.2))), a2 = zo > 0 ? rebote(tramo(s, tO, tO + 0.16)) : 0.03 * Math.abs(Math.sin(s * 40)) * tramo(s, tO - 0.35, tO), su = suave(tramo(s, tO + 0.2, tO + 1.25)); A.puertas({ abre: [a1, a2] }); A.avalancha(s, tO, [0.56, 1.05, -0.5], 1.25); if (zo > 0) F.humo(s, tO, [0.56, 1.0, 0.2], 0.4, 14);
  const TOP = A.alto(0, 0.55), Y_ = lerp(0.98, TOP + 0.24, su) + (zo > 0 ? 0.05 * Math.sin(s * 19) * (1 - su) : 0.014 * Math.sin(s * 4)), ba = s > tF, di = zo < 0; A.croqueta(1, une({ t: s, x: lerp(0, -0.05, su), y: Y_, z: lerp(1.0, 0.62, su), esc: 0.46, lado: zo > 0 ? 0.24 * Math.sin(s * 11) * (1 - su) : 0 }, di ? une({}, INOC, { mx: s < tV - 0.1 ? 0 : s < tO - 0.36 ? -0.8 : 0.85, my: 0.2, abre: 1, cejaA: 1.3 }) : s < tF ? une({}, UY, { prieto: zo < 0.2 ? 1 : 0, bw: 0.07, bd: 0.05 }) : REINA, ba ? { mi: [0.62, 0.32, 0.2], di: [0, 0.6, 0.6], pi: [-0.6, 0, 0.6], fi: 0.9, md: [-0.6, 0.05, 0.24], dd: [-0.4, 0.8, 0.2], pd: [0.2, 0.3, 1], fd: 0.1 } : di ? { mi: [0.62, s > tO - 0.4 ? 0.1 : -0.15, 0.24], md: [-0.62, s > tV - 0.12 && s < tO - 0.35 ? 0.1 : -0.15, 0.24], di: [0.9, 0.3, 0], dd: [-0.9, 0.3, 0], fi: [0.8, 0, 0.9, 0.9], fd: [0.8, 0, 0.9, 0.9] } : { mi: [0.6, 0.4, 0.2], md: [-0.6, 0.4, 0.2], di: [0.2, 1, 0], dd: [-0.2, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 }));
  if (ba) { const P = A.CRQ[1].en([0.64, 0.3, 0.24]), u = rebote(tramo(s, tF, tF + 0.2)); A.bandera({ x: P[0], y: P[1] - 0.24, z: P[2], t: s, esc: Math.max(0.05, u) }); }
  camara(W, via(s, [[0, [0, 1.6, 4.7], [0, 1.56, 0]], [tO - 0.03, [0.04, 1.58, 4.4], [0.02, 1.58, 0], 'r'], [tO + 0.14, [0, 1.66, 4.85], [0, 1.52, 0], 'g'], [l1 + 0.3, [0, 1.66, 4.75], [0, 1.52, 0], 'r'], [D + 0.1, [0, 1.68, 4.4], [0, 1.55, 0], 'r']]), sacude(s, [[tO, 0.11], [tO + 0.4, 0.04], [l1, 0.03]]));
  golpeT('k1', 'CASI', s, l1, { px: 540, py: 1322, d: 1.42, alto: 112, max: 900, rz: 0.012, mat: BLAN[0] }, 11, 12); golpeT('k2', '40.000  €', s, l1 + 0.14, { px: 540, py: 1466, d: 1.4, alto: 158, max: 940, rz: 0.012, mat: AMAR[0] }, 13, 12);
};

// 4 · Se viene arriba: gorro de cocinera y un cartel, BUFÉ LIBRE · le cae encima otro mucho más grande, PROHIBIDO COMER SIN PAGAR, y la deja plana como una tortita · «VALE, VALE» · EN ESTE CASO: SANCIÓN, SÍ · DESPIDO, NO
const E4 = function (t, s, e, W, X, F, K, Q, C, A) {
  if (s < X4) { E3(t, ESC[4].ini - ESC[3].ini + s, ESC[3], W, X, F, K, Q, C, A); return; }
  const { t0, tB, tP, tD, tV, l0, l1, l1b, l2, l2b } = T4(e), D = e.fin - e.ini - 0.3 + X5; borra(90 * pico(s, t0, 0.05), 0); A.bufe(); const zp = s - tP, w = s - tV, fu = tramo(s, tD, tD + 0.3), ce = Math.pow(tramo(s, tP - 0.17, tP), 2), hi = rebote(tramo(s, tV - 0.04, tV + 0.2)), des = suave(tramo(s, tD - 0.06, tV));
  // su cartelito, que baja de unas cuerdas… y sale volando
  if (zp < 0.5) { const b = rebote(tramo(s, tB - 0.2, tB + 0.06)), q = Math.max(0, zp); A.cartelBufe({ x: 2.4 * q, y: lerp(3.0, 1.73, b) + 1.6 * q, z: -0.12, rz: 0.02 * Math.sin(s * 5) + 0.05 * ondea(s - tB, 4, 12) - 3 * q, esc: 1.0 }); }
  // el otro, mucho más grande, con sitio abajo para la tortita
  const YS = 1.56, vib = 0.02 * ondea(zp, 8, 30), y0 = lerp(3.7, YS, ce) + 2.4 * fu * fu; if (s > tP - 0.17 && fu < 1) { A.cartelNo({ x: 0, y: y0 + vib, z: 0.46, rz: 0.012 + 0.02 * ondea(zp, 6, 24) }); if (zp > 0) [-0.6, 0.6].forEach(x => F.humo(s, tP, [x, 0.86, 0.6], 0.2, 7)); }
  { const pl = zp < -0.01 ? 0 : 1 - hi, enC = zp >= -0.01 ? 1 - des : 0, P = s < tP ? une({}, REINA, { mx: 0.4 * Math.sin(s * 3), my: s > tB - 0.1 ? 0.6 : 0, abre: s > tP - 0.2 ? 1.25 : 0.66, cejaA: s > tP - 0.2 ? 1.8 : 1.1 }) : w < -0.02 ? une({}, UY, { prieto: zp < 0.42 ? 1 : 0, mx: zp < 0.42 ? 0 : 0.5 * Math.sin((zp - 0.42) * 9), my: zp < 0.42 ? 0 : 0.7, cejaA: 0.7, bw: 0.07, bu: 0.004, bd: 0.008, bc: -0.03, rubor: 1 }) : s < l0 + 0.4 ? une({}, OFEN, { cejaT: -0.4, cejaA: 1, mx: -0.3, my: 0.3, bw: 0.06, bu: 0.012, bd: 0.02 + 0.014 * Math.sin(s * 22), bc: 0 }) : s < l2 ? une({}, OFEN, { cejaT: -0.5, cejaA: 0.8, my: -0.45, mx: 0, abre: 0.8, bc: -0.026 }) : une({}, PICA, { mx: 0, my: -0.1, cejaD: 0.05 + 0.02 * Math.sin(s * 7) });
    A.croqueta(0, une({ t: s, x: enC * 0.02, y: lerp(1.02, 1.115 - 0.05 * Math.max(0, zp - 0.3) + vib, enC) + 0.11 * Math.max(0, Math.sin(Math.min(1, Math.max(0, w) / 0.26) * PI2 / 2)), z: zp < -0.01 ? 0.26 : lerp(0.56, 0.26, suave(tramo(s, tD + 0.24, tD + 0.46))), esc: lerp(0.7, 0.58, enC), rz: enC * -0.07, rx: 0.5 * enC * (des > 0 ? des : 0), plana: pl, gorro: s < tP ? rebote(tramo(s, t0 + 0.06, t0 + 0.3)) : 0, lado: 0.03 * Math.sin(s * 3) * (1 - enC), aplasta: 1 + 0.12 * ondea(w - 0.1, 7, 24) }, P, s < tP ? { mi: [0.7, 0.26, 0.2], md: [-0.7, 0.26, 0.2], di: [0.7, 0.7, 0.1], dd: [-0.7, 0.7, 0.1], pi: [0, 0.4, 1], pd: [0, 0.4, 1], fi: 0.04, fd: 0.04 } : w < -0.02 ? { mi: [0.62, 0.22, 0.1], md: [-0.62, 0.22, 0.1], di: [0.4, 1, 0], dd: [-0.4, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 } : s < l0 + 0.4 ? { mi: [0.56, 0.2, 0.3], md: [-0.56, 0.2, 0.3], di: [0.1, 1, 0], dd: [-0.1, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 } : { mi: [0.56, -0.2, 0.26], md: [-0.56, -0.2, 0.26] })); }
  camara(W, via(s, [[t0, [0, 1.42, 3.15], [0, 1.24, 0.2]], [tP - 0.04, [0.02, 1.42, 2.95], [0, 1.24, 0.2], 'r'], [tP + 0.12, [0, 1.52, 3.6], [0, 1.55, 0.4], 'g'], [tD, [0, 1.52, 3.42], [0, 1.54, 0.4], 'r'], [tV + 0.16, [0, 1.3, 2.95], [0, 0.95, 0.3], 's'], [D + 0.1, [0, 1.28, 2.66], [0, 0.92, 0.3], 'r']]), sacude(s, [[tB, 0.015], [tP, 0.13], [l1, 0.01], [l2b, 0.03]]));
  if (s > l0 - 0.14) { golpeT('z0', 'EN  ESTE  CASO:', s, l0, { px: 440, py: 1180, d: 1.42, alto: 78, max: 760, rz: 0.012, mat: BLAN[0] }, 8, 12); golpeT('z1', 'SANCIÓN,', s, l1, { px: 388, py: 1336, d: 1.4, alto: 118, max: 600, rz: 0.012, mat: BLAN[0] }, 10, 12); golpeT('z2', 'SÍ', s, l1b, { px: 856, py: 1330, d: 1.38, alto: 122, max: 300, rz: 0.012, mat: AMAR[0] }, 12, 12); golpeT('z3', 'DESPIDO,', s, l2, { px: 388, py: 1490, d: 1.4, alto: 118, max: 600, rz: 0.012, mat: BLAN[0] }, 10, 12); golpeT('z4', 'NO', s, l2b, { px: 868, py: 1488, d: 1.38, alto: 124, max: 300, rz: 0.012, mat: ROJV[0] }, 12, 12); }
};

// 5 · La de la vergüenza: una mesa entre compañeros, con agua. Seis tenedores van a por la última… y se paran en el aire; las seis personas, al techo · silencio · ella, bajito: «POR UNA NO PASA NADA…» · y entra una mano con manga de toga · clic, se apaga la luz: es el fotograma 0
const E5 = function (t, s, e, W, X, F, K, Q, C, A) {
  if (s < X5) { E4(t, ESC[5].ini - ESC[4].ini + s, ESC[4], W, X, F, K, Q, C, A); return; }
  const N = W.PAN, { D, t0, tA, tQ, f, tR, tB, tH, tS, tO } = T5(e), YC = A.YM + 0.121; if (s >= tO + 0.1) { const a = s - D, u = suave(tramo(s, tO + 0.12, tO + 0.4)); LUZ.l = u; LUZ.c = rebote(tramo(s, tO + 0.28, tO + 0.46)); E0(a, a, ESC[0], W, X, F, K, Q, C, A); LUZ.l = LUZ.c = 1; camara(W, CAM0, [0, 0, 0]); oscu(lerp(0.05, 1, suave(tramo(s, tO + 0.1, tO + 0.28)))); return; }
  borra(90 * pico(s, t0, 0.05), 0); A.comedor({ luz: 1 }); const q = Math.min(s, f), up = suave(tramo(s, tQ - 0.04, tQ + 0.12)), zr = s - tR;
  // seis personas: primero miran el plato con hambre; de golpe, todas al techo
  [[-0.44, -0.66, 0, -0.22], [0.44, -0.66, 1, -0.22], [-0.23, -1.05, 2, 0.05], [0.23, -1.05, 3, 0.05], [-0.56, -1.45, 4, 0.3], [0.56, -1.45, 5, 0.3]].forEach(([x, z, i, y], k) => { const sx = Math.sign(x), l = k % 2 ? 1 : -1, tri = i === 3 && zr > 0 && zr < 0.5; N.comensal(i, une({ x, y, z, ry: -0.2 * sx * (1 - 0.6 * up), mundo: 1, mi: [x - 0.26, y + 0.3, z + 0.1], md: [x + 0.26, y + 0.3, z + 0.1] }, up < 0.5 ? { mx: -0.55 * sx, my: -0.8, abre: 1.1, cejaA: 1, bw: 0.13, bc: 0.05, bl: s > tA + 0.3 ? 0.6 : 0, bd: s > tA + 0.3 ? 0.04 : 0.006, cab: [0.16, -0.1 * sx, 0] } : { mx: 0.5 * Math.sin(q * 1.6 + k * 2), my: tri ? -0.9 : 1, abre: 1.05, cejaA: 1.2, cejaT: tri ? -0.5 : 0, bw: 0.07, bu: 0.034, bd: 0.038, bc: 0, cab: [-0.46 * up, l * 0.14, l * 0.07] })); });
  // seis tenedores que se paran a un dedo de ella
  [[-0.205, 0.07, 0.0, -0.96, 0.26, -0.05, 2], [0.208, 0.05, 0.0, 0.99, 0.12, -0.04, 3], [-0.225, 0.0, 0.07, -1, 0.1, 0.1, 4], [0.225, 0.0, 0.07, 1, 0.1, 0.1, 5], [-0.2, -0.055, 0.17, -0.88, 0.12, 0.46, 0], [0.2, -0.055, 0.17, 0.88, 0.12, 0.46, 1]].forEach(([px, py, pz, dx, dy, dz, i], k) => { const t1 = tA + 0.3 + 0.06 * k, u = suave(tramo(s, tA - 0.05 + 0.05 * k, t1)), L = Math.hypot(dx, dy, dz), r = 0.6 * (1 - u) - 0.012 * ondea(s - t1, 9, 46); A.empuna(k, i, [px + dx / L * r, YC + py + dy / L * r, pz + dz / L * r], [dx, dy, dz]); });
  // ella, con su banderita
  const w = s - tB, H_ = (P) => [P[0] * RED, YC + (P[1] - YB) * RED, (P[2] - 0.02) * RED], en = suave(tramo(s, tH, tS)); A.croqueta(0, une({ t: s, x: 0, y: YC, z: 0, esc: 0.3, mi: [0.5, -0.24, 0.3], md: [-0.5, -0.24, 0.3], lado: s < f ? 0 : 0.03 * Math.sin((s - D) * 4.1), aplasta: 1 + 0.015 * Math.sin((s - D) * 6) }, s < tQ ? une({}, UY, { mx: s < tA ? 0 : 0.85 * Math.sign(Math.sin((s - tA) * 7)), my: s < tA ? 0.2 : 0.05, cejaA: 1.6, bc: 0.01 }) : s < tB - 0.1 ? une({}, PICA, { mx: s < tQ + 0.55 ? -0.75 : s < f + 0.1 ? 0.75 : 0, my: 0.5, cejaD: 0.03 }) : s > tH + 0.3 ? une({}, PICA, { cejaD: 0.05 + 0.032 * Math.sin((s - D) * 7.5) }) : une({}, PICA, { mx: 0, my: 0, bw: 0.07, bu: 0.01, bd: 0.012 + 0.014 * Math.abs(Math.sin(w * 13)), bc: 0.03, cejaD: 0.06 })));
  A.banderita({ x: -0.075, y: YC + 0.082, z: -0.015, rz: 0.06, esc: 0.94 });
  if (zr > 0 && zr < 0.55) Q.suelta('rrrug…', '#c8501e', { x: 0.3 + 0.004 * Math.sin(s * 60), y: 1.03, z: -0.32, esc: 0.24 * rebote(Math.min(1, zr * 8)), op: Math.min(1, 6 * (1 - zr / 0.55)), rz: 0.05 });
  // la séptima mano
  if (en > 0) A.mano(4, [lerp(1.0, 0.6, en), YC + 0.235 + 0.05 * (1 - en), 0.3], [lerp(0.78, H_(H0)[0], en) - 0.0065 * Math.sin((s - D) * 3.2), H_(H0)[1] + 0.016 + 0.0065 * Math.sin((s - D) * 4.3) + 0.06 * (1 - en), H_(H0)[2] + 0.02], { di: [-0.85, -0.38, 0], pi: [0, -1, 0.1], fi: 0.16 + 0.11 * Math.sin((s - D) * 9.5), codo: [0, 0.2, 1], Lb: 0.46 });
  camara(W, via(s, [[t0, [0, 1.22, 1.32], [0, 0.985, 0]], [tA - 0.05, [0, 1.22, 1.24], [0, 0.985, 0], 'r'], [tA + 0.5, [0, 1.5, 2.25], [0, 1.12, 0], 's'], [f, [0, 1.48, 2.14], [0, 1.11, 0], 'r'], [tH, [0, 1.46, 2.08], [0, 1.1, 0], 'r'], [tS, [0, 1.38, 1.8], [0, 1.07, 0], 's'], [tO + 0.2, [0, 1.38, 1.77], [0, 1.07, 0], 'r']]), sacude(s, [[tQ, 0.012]]));
  oscu(1 - 0.95 * suave(tramo(s, tO, tO + 0.09)));
};
const TRES = function (t, k, s, e, W) { const X = W.X; X.apagar(); W.F.empieza(); W.K.empieza(); W.PAN.cero(); W.CRO.cero(); W.CRO.sinVerde(); borra(0, 0); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, W.F, W.K, W.Q, W.C, W.CRO); W.K.acaba(); W.F.acaba(); X.cierra(); };

// ——— sonidos: con los mismos instantes que la animación. La música (un contrabajo de puntillas) se calla antes de cada golpe, y después de «vergüenza» no vuelve: ese silencio es el final ———
const golpes = (L) => {
  const E = L.escenas, g = [];
  const pon = (k, t, n, vol, fin) => { const x = { t: E[k].ini + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol }; if (fin != null) x.fin = E[k].ini + fin; if (x.fin == null || x.fin > x.t + 0.03) g.push(x); };
  const bajo = (k, t, fin, v) => pon(k, t, 'cro-bajo', v || 0.2, fin), sig = (k, x) => E[k + 1].ini - E[k].ini + x;
  { const { l1, l2, tN, tF, tG, tB, tE, tC } = TI.T0(E[0]);   // ¡ñam!, bajito, que la voz va encima · ¡clac!, el foco, en el silencio tras «basura» · la caja y la ceja, en el de después de «despidieron»
    bajo(0, 0, tN - 0.04); pon(0, l1, 'cro-sello', 0.06); pon(0, l2, 'cro-sello', 0.06); pon(0, tN - 0.02, 'cro-nam', 0.16); pon(0, tF - 0.01, 'cro-clac', 0.34, tF + 0.22); pon(0, tG, 'cro-fantasma', 0.045); pon(0, tB, 'pop', 0.03); pon(0, tE, 'cro-gira', 0.045); pon(0, TI.fvoz(E[0]) + 0.01, 'cro-caja', 0.3); pon(0, tC - 0.02, 'cro-ceja', 0.22); }
  { const { t0, tK, tD, tZ, tT, tP, s1, s2, tE, tU, tR } = TI.T1(E[1]);   // ¡clank!, tras «cerrada» · el diploma, antes de «y según» · el paquete en la mesa, antes de «se comió» · «una», y la tripa, cuando la voz ya ha terminado
    pon(1, t0 - 0.06, 'whoosh', 0.1); bajo(1, t0, tK - 0.02); pon(1, t0, 'cro-persiana', 0.05, tK); pon(1, tK, 'cro-clank', 0.34, tK + 0.22); pon(1, tD - 0.05, 'whoosh', 0.05); bajo(1, tD + 0.02, tZ - 0.02); pon(1, tD + 0.45, 'cro-brilla', 0.03); pon(1, tZ, 'cro-clavo', 0.2); pon(1, tZ + 0.25, 'cro-marco', 0.15); pon(1, tT - 0.05, 'whoosh', 0.05); pon(1, tP - 0.12, 'whoosh', 0.05); pon(1, tP, 'cro-paquete', 0.36, tP + 0.22); bajo(1, tP + 0.24, tU - 0.03); pon(1, s1, 'cro-sello', 0.07); pon(1, s2, 'cro-sello', 0.07); pon(1, tE, 'pop', 0.04); pon(1, tU, 'cro-una', 0.24); pon(1, tR, 'cro-rug0', 0.34); }
  { const { t0, tR, tN, tM, tC, tZ } = TI.T2(E[2]);   // ¡rrrug!, el juez, tras «contestaron» · ¡pum!, justo antes de «fue una» · y la etiqueta, a cero, antes de «ya no valía nada»
    pon(2, t0 - 0.06, 'whoosh', 0.1); bajo(2, t0 + 0.02, tR - 0.02); pon(2, t0 + 0.3, 'cro-lupa', 0.03); pon(2, tR, 'cro-rug1', 0.38, tN); pon(2, tN + 0.05, 'cro-ejem', 0.05); pon(2, tM, 'cro-mazo', 0.42, tM + 0.24); pon(2, tC - 0.05, 'whoosh', 0.09); bajo(2, tC, tZ - 0.08); pon(2, tZ - 0.06, 'cro-cero', 0.28, tZ + 0.26); pon(2, TI.fvoz(E[2]) + 0.02, 'cro-ofende', 0.16); }
  { const { tV, tO, l1, tF } = TI.T3(E[3]);   // chirría una puerta · revienta la otra, tras «readmitían» · el alud, por debajo · ¡olé!, cuando la voz calla
    pon(3, -0.05, 'whoosh', 0.09); bajo(3, 0, tO - 0.02); pon(3, tV, 'cro-puerta', 0.045); pon(3, tO, 'cro-revienta', 0.36, tO + 0.17); pon(3, tO + 0.17, 'cro-alud', 0.05, TI.fvoz(E[3])); [0, 0.14].forEach(q => pon(3, l1 + q, 'pop', 0.03)); pon(3, tF, 'cro-ole', 0.26); }
  { const { t0, tB, tP, tD, l0, l1, l1b, l2, l2b } = TI.T4(E[4]);   // el gorro y el cartelito · ¡plaf!, tras «libre» · se despega, antes de «y él lo sabía» · en este caso: sí · no
    pon(4, t0 - 0.05, 'whoosh', 0.09); bajo(4, t0, tP - 0.02); pon(4, t0 + 0.06, 'cro-gorro', 0.06); pon(4, tB - 0.12, 'cro-cartel', 0.05); pon(4, tP, 'cro-plaf', 0.42, tP + 0.24); pon(4, tD + 0.03, 'cro-despega', 0.12); pon(4, l0, 'cro-caso', 0.26, l0 + 0.24); bajo(4, l1, sig(4, TI.X5 - 0.05)); pon(4, l1, 'pop', 0.03); pon(4, l1b, 'cro-si', 0.1); pon(4, l2, 'pop', 0.03); pon(4, l2b, 'cro-no', 0.24, l2b + 0.22); }
  { const { t0, tA, tQ, tR, tB, tH, tO } = TI.T5(E[5]);   // seis tenedores · todos al techo, antes de «la de la vergüenza»… y silencio: una tripa, ella bajito, la tela de la toga y el interruptor
    pon(5, t0 - 0.05, 'whoosh', 0.09); bajo(5, t0, tQ - 0.02); pon(5, t0 + 0.04, 'cro-plato', 0.06); [0, 1, 2, 3, 4, 5].forEach(i => pon(5, tA + 0.3 + 0.06 * i, `cro-ten${i}`, 0.045)); pon(5, tQ - 0.02, 'cro-techo', 0.28, tQ + 0.3); pon(5, tR, 'cro-rug2', 0.17); pon(5, tB, 'cro-psst', 0.2); pon(5, tH, 'cro-toga', 0.1); pon(5, tO - 0.01, 'cro-clic', 0.34); pon(5, tO + 0.26, 'cro-clac', 0.22); }
  return g.sort((x, y) => x.t - y.t);
};

const FILTRO = '<svg width="0" height="0" style="position:absolute"><filter id="bar" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur id="bar-f" stdDeviation="0 0"/></filter></svg>';
const pildoras = {
  'es-croqueta': pildora3d({
    slug: 'es-croqueta', cuenta: 'es', voz: VOZ_ELEVEN, T: { es: { titulo: 'Despedido por una croqueta. Casi 40.000 €', guion: GUION } },
    fijo: () => FILTRO + '<div class="hud i fmt">CASO REAL</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'var SIN_TABLERO = true;\n' + [PAQ, FAM, CAR, CAB, TAC, PAN, CRO].map(m => m.SCRIPT).join('\n') + '\n' + TIEMPOS + '\n' + POSES + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, sub: { max: 3, largo: 18 }, cola: 3.35, musica: false, corte2d: 'seco', pausas: { 1: { frase: 0, dur: 0.25 + TI.X1 }, 2: { frase: 0, dur: 0.25 + TI.X2 }, 4: { frase: 0, dur: 0.25 + TI.X4 }, 5: { frase: 0, dur: 0.25 + TI.X5 } }, sonidos: { escena: null }, texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
