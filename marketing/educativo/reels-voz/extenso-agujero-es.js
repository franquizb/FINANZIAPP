// Formato extenso (≈35 s) · @finanziapp.es (España), en 3D (tres.js + _paquete3d.js + _familia3d.js + _cara3d.js + _cabalgata3d.js + _taco3d.js + _agujero3d.js). Previsto para el domingo 17-ene-2027, 12:15 de Madrid; mejor aún, el sábado 30 o el domingo 31 (los cambios de piso se juntan a fin de mes).
// es-fianza-agujero · «Te vas del piso y tapas los agujeros con pasta de dientes.» El agujero con bigote de menta y la pregunta que hace todo el mundo: «¿HUELE A MENTA?». Guion, fuentes y portada: guiones/2027-01-es-fianza-agujero.md.
// LO QUE NO SE DICE: que la LEY diga que los agujeros son uso normal (lo dicen los jueces, y con agujeros normales: un boquete, no); que ya no te puedan quitar la fianza; que los caseros sean unos ladrones (del casero solo se ven los zapatos, las llaves y la nariz, y no es un malo).
// Ninguna marca de dentífrico: el tubo es inventado. Voz ya grabada (VOZ_ELEVEN): no cambiar ni una coma de las frases.
//
// Fuentes (leídas el 25 y el 26-dic-2026; copias en el taller):
// - Los agujeros: Audiencia Provincial de Girona, sentencia 515/2023, de 29 de junio, que hace suya la de la Audiencia de Barcelona de 28-12-2021: no se le puede obligar «a que tape los agujeros hechos en la pared para colgar cuadros, estanterías u otros objetos de adorno si lo hecho se acomoda a criterios de normalidad». https://www.civil-mercantil.com/sites/civil-mercantil.com/files/NCJ066750.pdf
//   El límite («una verdadera labor de albañilería»): OCU, 13-8-2026. https://www.ocu.org/fincas-y-casas/gestion/alquiler/analisis/2021/01/gasto-limpieza-pintura-alquiler
// - La regla nueva: Ley de Arrendamientos Urbanos, art. 36.7, añadido por el Real Decreto-ley 29/2026, en vigor desde el 8-10-2026 y convalidado el 12-11-2026. https://www.boe.es/buscar/act.php?id=BOE-A-1994-26003 · https://www.boe.es/buscar/doc.php?id=BOE-A-2026-23755
// - El mes y los intereses: mismo artículo, 36.4 («devengará el interés legal, transcurrido un mes desde la entrega de las llaves»).
// - El interés legal, 3,25 %: disposición adicional 42.ª de la Ley 31/2022 (prorrogada); tabla del Banco de España, 2026.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), CAR = require('./_cara3d'), CAB = require('./_cabalgata3d'), TAC = require('./_taco3d'), HOY = require('./_agujero3d');

// ————————————————————————————————————————————————————————————————————————————————————————————————————————————————
// EL INTERÉS LEGAL: se cambia SOLO aquí. De aquí salen la nota de la pantalla («Interés legal: 3,25 % al año») y los céntimos del texto. El 8 del rótulo, el de la moneda del caracol y el de la voz son fijos:
// si con el tipo nuevo dejaran de ser ocho céntimos, este archivo se para y avisa. Entonces se corta «Ocho céntimos al día» (va entre dos puntos) y, con ella, el rótulo (c1 y c2, en E4) y el número de la moneda (tM, en _agujero3d.js).
const INTERES_LEGAL = 3.25, FIANZA = 900;
const AL_DIA = FIANZA * INTERES_LEGAL / 100 / 365, CENT = Math.round(AL_DIA * 100), CIFRAS = ['cero', 'un', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'];
cuadra('los céntimos al día que dice la voz', CENT, 8);
// ————————————————————————————————————————————————————————————————————————————————————————————————————————————————
cuadra('el 17/1/2027 es domingo', new Date(Date.UTC(2027, 0, 17)).getUTCDay(), 0);
cuadra('el 30/1/2027 es sábado', new Date(Date.UTC(2027, 0, 30)).getUTCDay(), 6);

const TEXTO = `Guarda la pasta de dientes. Y haz fotos. 🪥

Cuando dejas un piso de alquiler, los agujeros normales de colgar cuadros no los tienes que tapar: lo dicen las Audiencias de Barcelona y de Girona. Un boquete sí es cosa tuya.

NUEVO DESDE EL 8 DE OCTUBRE DE 2026
Al acabar el contrato, casero e inquilino tienen que firmar un papel con el estado de la vivienda. Si no hay papel, o no apunta daños, se da por hecho que la dejaste bien, salvo que él demuestre lo contrario.

AL DEVOLVER LAS LLAVES
1. Papel firmado por los dos.
2. Fotos y vídeo de cada cuarto.
3. Lecturas de luz, agua y gas.
4. Apunta el día: tiene un mes. Después te debe intereses: por ${FIANZA} €, ${CENT} céntimos al día.

❗ Sí te pueden descontar roturas, boquetes, suciedad fuera de lo normal y recibos sin pagar. Y mira si tu contrato dice algo de la pintura.

¿No paga? Reclámalo por escrito y con fecha. Por menos de 2.000 € puedes ir al juzgado sin abogado, pero antes hay que intentar un acuerdo. Y pregunta en tu comunidad autónoma si la fianza está depositada.

¿Tu contrato es anterior al 8 de octubre? El decreto no aclara si esa ventaja te vale. Firma el papel igual: es lo que te protege.

Muchos caseros la devuelven sin problema: esto no va contra ellos.

¿Tú has tapado alguno? 👇

Contenido educativo; no es asesoramiento legal.
Fuentes: Ley de Arrendamientos Urbanos, art. 36 (Real Decreto-ley 29/2026); Audiencia de Girona, sentencia 515/2023; Audiencia de Barcelona, 28-12-2021; OCU (13-8-2026); interés legal de 2026, Banco de España.

#fianza #alquiler #mudanza #piso #dinero`;

const GUION = [
  [0, 'Te vas del piso §y *tapas los agujeros* §con *pasta de dientes*. §Que te juegas la *fianza*: §*{{900 euros|novecientos euros}}*.'],
  [1, 'Pues *guarda el tubo*. §Los *jueces* de Barcelona y de Girona §lo tienen claro: §*colgar cuadros* §es *uso normal*. §Esos *no los tienes* que tapar.'],
  [2, 'Y desde *octubre* §hay *regla nueva*: §al salir, §*los dos firmáis* §un papel §con *los daños*.'],
  [3, '¿*No hay papel*? §Se da por hecho §que *lo dejaste bien*, §salvo que él *pruebe* §lo contrario.'],
  [4, '¿Y si pasa *un mes* §y *no paga*? §Te debe *intereses*. §*{{8 céntimos|Ocho céntimos}} al día*. §Así que *mejor* §*el papel*.'],
  [5, 'Mándaselo a quien §se esté *mudando* §y *huela a menta*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('la voz dice los mismos céntimos que la cuenta', limpiar(GUION[4][1]).toLowerCase().includes(CIFRAS[CENT] + ' céntimos al día') ? 1 : 0, 1);

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .06em; } #sub { text-shadow: 0 2px 14px rgba(0,0,0,.95), 0 0 5px rgba(0,0,0,.9); }
  #sub > div { margin: 0 -90px; padding: 30px 90px; background: radial-gradient(closest-side, rgba(7,11,22,.6) 0%, rgba(7,11,22,.42) 58%, rgba(7,11,22,0) 100%); } #sub .w.luego { opacity: .7; }
  .vin { background: radial-gradient(140% 90% at 50% 48%, transparent 64%, rgba(3,5,12,.26) 100%), linear-gradient(rgba(7,11,22,.62) 0%, rgba(7,11,22,.46) 18%, transparent 31%, transparent 85%, rgba(7,11,22,.42) 100%); }
  .nota { position: absolute; left: 50%; top: 1500px; font: 700 32px/1.36 ${MONO}; color: #e3e9f5; background: rgba(7,11,22,.88); border-radius: 12px; padding: 10px 20px; opacity: 0; text-align: center; white-space: nowrap; }
  .bo { position: absolute; left: 50%; top: 600px; padding: 14px 38px 20px; border-radius: 46px; background: #fffdf6; border: 7px solid #1b1430; color: #1b1430; font-size: 88px; line-height: 1.04; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; text-align: center; box-shadow: 0 12px 40px rgba(0,0,0,.35); }
  .bo:before { content: ''; position: absolute; left: var(--c, 50%); bottom: -47px; border: 23px solid transparent; border-top-color: #1b1430; } .bo:after { content: ''; position: absolute; left: calc(var(--c, 50%) + 8px); bottom: -28px; border: 15px solid transparent; border-top-color: #fffdf6; }
  .bo.arr:before { bottom: auto; top: -47px; border-top-color: transparent; border-bottom-color: #1b1430; } .bo.arr:after { bottom: auto; top: -28px; border-top-color: transparent; border-bottom-color: #fffdf6; }
  .bo b { color: #0a8f7a; } .bo.no b { color: #c9152c; }
`;
const nota = (txt, st) => `<div class="nota" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`, bo = (cls, txt, st) => `<div class="bo ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;
const MENTA = '¿HUELE<br>A <b>MENTA</b>?';

const ESCENAS = [
  { html: () => bo('arr', MENTA, 'left:46%;top:1262px;--c:74%'), anim: function (s, e, el) { const q = T0(e); ver(el.querySelector('.bo'), s, q.tQ, q.tA1 - 0.06); } },
  // 1 · La jueza pregunta lo mismo · hasta dónde llega «uso normal»
  { html: () => bo('', MENTA, 'left:29%;top:436px;font-size:74px;--c:52%') + bo('arr', '¿Y <b>YO</b>?', 'left:50%;top:1290px;font-size:128px;--c:46%') + bo('no', 'TÚ <b>NO</b>.', 'left:68%;top:446px;font-size:120px;--c:16%') + nota('Audiencias de Barcelona y Girona.<br>Agujeros normales: un boquete, no.', 'top:1532px;font-size:31px'), anim: function (s, e, el) { const q = T1(e), b = el.querySelectorAll('.bo'); ver(b[0], s, q.tQ, q.tM - 0.08); ver(b[1], s, q.tY + 0.08, q.tN - 0.03); ver(b[2], s, q.tN + 0.04); ver(el.querySelector('.nota'), s, q.tU + 0.15); } },
  // 2 · Hasta el papel arruga la nariz
  { html: () => bo('arr', MENTA, 'left:50%;top:1262px;--c:46%') + nota('Ley de Arrendamientos Urbanos, art. 36.7', 'top:1548px;font-size:32px'), anim: function (s, e, el) { const q = T2(e); ver(el.querySelector('.bo'), s, q.tW); ver(el.querySelector('.nota'), s, q.tP + 0.2); } },
  { html: () => nota('Salvo que él demuestre lo contrario.<br>Ley de Arrendamientos Urbanos, art. 36.7', 'top:1532px;font-size:32px'), anim: function (s, e, el) { const q = T3(e); ver(el.querySelector('.nota'), s, q.tB + 0.16); } },
  { html: () => nota(`Interés legal: ${String(INTERES_LEGAL).replace('.', ',')} % al año`, 'top:1548px;font-size:34px'), anim: function (s, e, el) { const q = T4(e); ver(el.querySelector('.nota'), s, q.tC + 0.25, q.tL - 0.04); } },
  { html: () => bo('', '<b>HOLA</b>', 'left:50%;top:440px;font-size:128px;--c:46%'), anim: function (s, e, el) { const q = T5(e); ver(el.querySelector('.bo'), s, q.tH, q.tV); } }
];

// ——— instantes de cada escena: los usan la animación (en la página) y los sonidos (aquí). Los golpes van en los silencios de verdad de la voz (medidos) ———
const TIEMPOS = `
const X5 = 2.25;   // cola: la hoja para la captura se queda quieta más de tres segundos
const fvoz = (e) => e.seg[0].ini + e.seg[0].dur;
const T0 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { tP: 0.3, tL: 0.64, tC: 0.98, tC2: 1.52, tS: M[1] + 0.02, tK: M[1] + 0.32, tN: M[2] - 0.12, tQ: M[2] + 0.12, tA1: M[3] - 0.18, tA2: M[3] + 0.36, tA3: M[3] + 0.84 }; };
const T1 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { g0: 0.04, g1: R[0].ini + 0.1, g2: R[0].ini + 0.6, tJ: M[0] - 0.13, tQ: M[0] + 0.2, c1: M[0] + 0.5, c2: M[1] - 0.42, tM: M[2] - 0.24, tE: M[2] + 0.12, tF: M[3] + 0.06, tU: M[3] + 0.12, tY: M[4] - 0.22, tN: M[4] + 0.44 }; };
const T2 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { p0: 0.1, l1: R[0].ini + 0.04, tP: M[1] - 0.18, h0: M[1] + 0.1, f0: M[2] + 0.02, f1: M[3] - 0.02, tW: M[3] + 0.06, d0: R[3].ini - 0.12, d1: R[3].ini + 0.36 }; };
const T3 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { b0: 0.16, b1: 0.44, tT: M[0] - 0.19, tS: M[0] + 0.1, l1: M[0] + 0.12, l2: R[0].ini + 0.02, tB: M[2] - 0.14, tG: M[2] + 0.3 }; };
const T4 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { d0: 0.1, d1: M[0] - 0.02, tM: R[0].ini + 0.04, tG: M[1] - 0.16, tC: M[2] - 0.18, tL: M[3] - 0.13, r0: M[3] + 0.02 }; };
const T5 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, f = fvoz(e); return { D, tN: X5 + 0.03, t0: X5 + 0.2, tH: M[1] + 0.1, tO: M[1] + 0.09, tV: f - 0.02, tF: f + 0.3 }; };
`;
const TI = new Function(TIEMPOS + 'return { X5, T0, T1, T2, T3, T4, T5, fvoz };')();

// ——— ayudas de la página ———
const POSES = `
const LIENZO = document.getElementById('c3d'), borra = (h, v) => { const a = Math.round(h || 0), b = Math.round(v || 0), f = document.getElementById('bar-f'); if (a < 2 && b < 2) { if (LIENZO.style.filter) LIENZO.style.filter = ''; return; } f.setAttribute('stdDeviation', a + ' ' + b); LIENZO.style.filter = 'url(#bar)'; };
const pico = (s, t0, d) => Math.max(0, 1 - Math.abs(s - t0) / d), une = Object.assign, mix = (a, b, u) => { const m = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k], y = b[k]; m[k] = Array.isArray(x) && Array.isArray(y) ? mezcla(x, y, u) : typeof x === 'number' || typeof y === 'number' ? lerp(x == null ? (W3.K.DEF[k] || 0) : x, y == null ? (W3.K.DEF[k] || 0) : y, u) : x === undefined ? y : y === undefined ? x : u < 0.5 ? x : y; } return m; };
const PUL3 = (c, e) => W3.X.pulido(c, { roughness: 0.3, envMapIntensity: 0.4, emissive: e, emissiveIntensity: 0.62 }), AMAR = [PUL3(0xffb300, 0xd98400)], ROJV = [PUL3(0xff4a3a, 0xd81a10)], VERDV = [PUL3(0x22c964, 0x0f9a48)], BLAN = [PUL3(0xffffff, 0xb8b8c8)], ROSA = [PUL3(0xff6a90, 0xe03060)], AZUV = [PUL3(0x2fb8d8, 0x0f8ab0)], TINTA = new W3.X.T.MeshBasicMaterial({ color: 0x1a1430 });
const MUDAS = new Set(), muda = (k, m) => { if (MUDAS.has(k)) return; MUDAS.add(k); W3.S.traverse(o => { if (o.isMesh && (o.material === m || o.material === TINTA)) o.castShadow = false; }); };
const golpeT = (k, txt, s, t0, o, w, n) => { if (s < t0 - 0.13) return; W3.X.cae(k, txt, s, t0, o); const N = n || 12; for (let i = 0; i < N; i++) { const a = i / N * 6.2832; W3.X.cae(k + 'o' + i, txt, s, t0, Object.assign({}, o, { px: o.px + w * Math.cos(a), py: o.py + w * Math.sin(a), d: o.d + 0.035, mat: TINTA })); } muda(k + txt, o.mat); };
const ondea = (z, k, f) => (z > 0 ? Math.exp(-z * k) * Math.sin(z * f) : 0), PI2 = Math.PI * 2;
// caras del agujero
const TERR = { abre: 1.35, pup: 0.55, my: -0.55, mx: -0.15, cejaA: 1.8, cejaT: -0.8, w: 0.095, h: 0.085, curva: -0.012, tiembla: 1, rubor: 0.7 }, DISI = { abre: 1.0, pup: 0.9, cejaA: 1.4, cejaT: -0.3, w: 0.068, h: 0.056, curva: 0, rubor: 1 }, FELI = { abre: 1.05, cejaA: 1.1, w: 0.135, h: 0.075, curva: 0.065, lengua: 0.7, rubor: 0.9 }, PRES = { abre: 0.62, my: 0.05, cejaA: 0.9, cejaT: 0.25, w: 0.12, h: 0.05, curva: 0.05, lengua: 0.3, rubor: 0.8 };
const ARRI = { mi: [0.35, 0.29, 0.12], md: [-0.35, 0.29, 0.12], di: [0.12, 1, 0], dd: [-0.12, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 }, JARR = { mi: [0.36, -0.12, 0.13], md: [-0.36, -0.12, 0.13], di: [-0.3, -0.9, 0.2], dd: [0.3, -0.9, 0.2], pi: [-1, 0, 0.2], pd: [1, 0, 0.2], fi: 0.5, fd: 0.5 };
const HX = 0.0, HY = 1.36, CAM0 = [[0.0, 1.54, 2.0], [0.0, 1.465, 0]], HER = { cejaT: 0.7, cejaA: 0.3, bw: 0.045, bc: 0.02, abre: 0.95, mx: 0.35, my: 0.9 }, TUB0 = { x: -0.15, y: 0.66, z: 0.44, rz: -0.2, esc: 0.86, tapa: 0, mi: [0.3, 0.3, 0.12], md: [-0.3, 0.3, 0.12] };
// el agujero, con el tubo apuntándole: el fotograma 0
const APUNTA = (A, s, k) => { A.piso({ sy: 1.3 }); A.hoyo(0, une({ t: s, x: HX, y: HY }, TERR, ARRI, k || {})); A.tubo(une({ t: s, capa: 0.35 }, TUB0, HER)); };
`;

// 0 · Gancho: 0,00 el agujero, con los ojos como platos y las manos arriba: un tubo de pasta de dientes le apunta como en un atraco · 0,3 ¡PFFF! · FIANZA: 900 € · una tarjeta lo alisa y le queda un bigote de menta; estornuda · unas llaves, y por debajo de la puerta la sombra de unos zapatos · una nariz: «¿HUELE A MENTA?» · y a taparlo con lo que sea: un calendario, una planta y alguien que silba
const E0 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { tP, tL, tC, tC2, tS, tK, tN, tQ, tA1, tA2, tA3 } = T0(e), D = e.fin - e.ini - 0.3 + T1(ESC[1]).g0; borra(95 * Math.max(pico(s, tK, 0.05), pico(s, tN, 0.045)), 0);
  if (s >= tK && s < tN) {   // ——— la puerta
    const z = s - tK, p1 = suave(tramo(z, 0.04, 0.2)), p2 = suave(tramo(z, 0.26, 0.42)); A.puerta({ zap: [lerp(-1.1, -0.24, p1), lerp(-0.95, 0.14, p2)], man: 0.7 * suave(tramo(z, 0.46, 0.62)) }); X.luz({ hemi: 0.5, sol: 0.42, solC: 0xffe8c8, contra: 0.3, fondo: 0x1f6a46, suelo: 0x9a6a38, cal: [0.5, 0, 0.5, 1.2, 0xffe0a0] }); W.niebla(14, 40); X.sombra(1.8, 0, 0.8, 0.3);
    [[0.04, -0.2, 0.66, 'CLIN'], [0.22, 0.2, 0.56, 'clin'], [0.4, -0.1, 0.78, 'CLIN']].forEach(([a, x, y, tx], i) => { const w = (z - a) / 0.5; if (w > 0 && w < 1) Q.suelta(tx, '#c8881a', { x: x + 0.06 * w, y: y + 0.16 * w, z: 0.5, esc: 0.42 * Math.min(1, w * 6), op: Math.min(1, 4 * (1 - w)), rz: 0.2 - 0.2 * i }); });
    camara(W, via(s, [[tK, [0.1, 0.62, 2.45], [0.02, 0.52, 0]], [tN, [0, 0.5, 2.1], [0, 0.46, 0], 'r']]), sacude(s, [[tK + 0.2, 0.012], [tK + 0.42, 0.012]])); return;
  }
  const zp = s - tP, tap = s > tA1; A.piso({ sy: tap ? 1.1 : 1.3, somb: tap ? 2.2 : 1.7 });
  // la pasta: chorro, pegote y tarjeta que lo alisa
  const pf = zp > 0 ? rebote(tramo(s, tP, tP + 0.13)) : 0, ali = tramo(s, tC + 0.1, tC2), CX = lerp(-0.62, 0.62, suave(ali)), que = 1 - suave(tramo(s, tC + 0.16, tC2 - 0.06)), bi = suave(tramo(s, tC + 0.22, tC2)), es = s - tS;
  if (s > tP - 0.02 && s < tP + 0.24) A.chorro(A.TUB.boca(), [HX, HY - 0.02, 0.05], tramo(s, tP - 0.02, tP + 0.05), 0.034 * (1 - tramo(s, tP + 0.12, tP + 0.24)));
  if (s > tP && que > 0.02 && s < tK) A.espuma([HX, HY + 0.02, 0.03], pf * (0.35 + 0.65 * que), 0.25 * (0.6 + 0.4 * que), { sx: 1.15, cae: 0.5 * tramo(s, tP + 0.2, tC) }); A.salpica(s, tP, [HX, HY, 0.12], 0.75, 34); if (s > tC && s < tK) A.salpica(s, tC + 0.3, [HX + 0.1, HY, 0.1], 0.3, 10);
  // él
  let P = {}; if (s < tP) P = une({}, TERR, ARRI, { my: -0.55 - 0.15 * tramo(s, 0, tP) }); else if (s < tC) P = une({}, TERR, ARRI, { prieto: zp < 0.14 ? 1 : 0, abre: 1.15, pup: 0.7, mx: 0.7 * Math.sin(zp * 17), my: 0.6 * Math.cos(zp * 17), w: 0.05, h: 0.03, taco: 0 }); else if (s < tK) { const ah = tramo(s, tC2 + 0.06, tS), ch = es > 0 ? Math.max(0, 1 - es / 0.22) : 0; P = une({}, DISI, JARR, { bigote: bi, mx: s < tC2 ? lerp(-1, 1, ali) : 0, my: -0.35, taco: bi, abre: 1.15 - 0.55 * ah, cejaA: 1.2 + 0.9 * ah, cejaT: -0.5, prieto: es > 0 && es < 0.2 ? 1 : 0, w: 0.05 + 0.03 * ah + 0.075 * ch, h: 0.035 + 0.025 * ah + 0.085 * ch, tiembla: ch * 2 }); } else P = une({}, DISI, JARR, { bigote: 1, t: s, mx: s < tQ ? 0.9 : -0.95 + 0.2 * Math.sin(s * 9), my: s < tQ ? 0.1 : 0.55, w: 0.054 + 0.006 * Math.sin(s * 21), h: 0.046, tiembla: 0.5 });
  if (s >= tN && s < tQ + 0.14) P = mix(une({}, TERR, JARR, { bigote: 1, mx: 0.75, my: 0.05, w: 0.1, h: 0.085, cejaT: -0.7 }), P, suave(tramo(s, tQ - 0.06, tQ + 0.12)));
  A.hoyo(0, une({ t: s, x: HX, y: HY }, P)); if (es > 0 && s < tK) { A.salpica(s, tS, [HX, HY, 0.1], 0.55, 16); [0, 1, 2].forEach(i => { const w = tramo(es, 0.02 + 0.03 * i, 0.55 + 0.05 * i); if (w > 0 && w < 1) A.pompa(i, { x: HX + [0.05, -0.12, 0.2][i] * (0.3 + w), y: HY + 0.02 + (0.34 + 0.1 * i) * w, z: 0.2 + 0.25 * w, esc: [0.085, 0.055, 0.045][i] * rebote(Math.min(1, w * 3)) }); }); }
  // el tubo, que se va tan contento
  if (s < tP + 0.85) { const re = zp > 0 ? 0.075 * Math.exp(-zp * 9) * Math.cos(zp * 22) : 0, va = suave(tramo(s, tP + 0.3, tP + 0.75)); A.tubo(une({ t: s, capa: 0.35 + 0.4 * va }, TUB0, HER, { y: TUB0.y - re - 0.95 * va, aprieta: zp > -0.05 ? Math.max(0, 1 - Math.abs(zp - 0.06) / 0.16) : 0.25 * tramo(s, 0, tP), lado: 0.03 * Math.sin(s * 9) * (1 - va) }, zp > 0.12 ? { feliz: 1, bw: 0.06, bd: 0.03, bl: 0.4, my: 0 } : {})); }
  if (s > tC && s < tC2 + 0.14) { const sal = tramo(s, tC2, tC2 + 0.14), TX = CX + 0.2 * sal, TY = HY + 0.03 + 0.03 * Math.sin(ali * 9); A.tarjeta({ x: TX - 0.03, y: TY, z: 0.13, rz: PI / 2 - 0.16, ry: -0.5, esc: 0.82 }); C.manos(1, [1.3, 0.5, 1.3], [TX + 0.17, TY - 0.2, 0.26], { di: [-0.7, 0.55, -0.4], pi: [-0.5, 0.1, -0.8], fi: 0.6, codo: [0.5, -0.5, 0.3], Lb: 1.25 }); }
  // la nariz
  if (s >= tN && s < tA1 + 0.3) { const en = suave(tramo(s, tN, tN + 0.26)), su = suave(tramo(s, tA1 - 0.02, tA1 + 0.2)), ol = Math.pow(0.5 + 0.5 * Math.sin((s - tN) * 15), 2); A.nariz({ x: lerp(lerp(1.0, HX + 0.17, en) - 0.045 * Math.sin((s - tN) * 5) * en, 1.3, su), y: HY + 0.2 + 0.018 * ol + 0.035 * Math.sin((s - tN) * 3.4) + 0.1 * su, z: 0.3, rz: 0.07 - 0.1 * ol, olfa: ol, esc: 0.98 }); }
  // lo que le ponen delante, cada vez peor
  if (tap) { const c = tramo(s, tA1 - 0.02, tA1), z1 = s - tA1; A.calendario({ x: HX - 0.03, y: HY + 0.13, z: 0.1, rz: 0.05 + 0.16 * ondea(z1, 6, 18), esc: 0.82 }); void c; if (s > tA2 - 0.16) { const u = rebote(tramo(s, tA2 - 0.16, tA2 + 0.08)); A.planta({ t: s, x: lerp(-1.6, -0.36, u), y: 0.01, z: 0.42, esc: 1.06, mece: Math.max(0, 1 - (s - tA2) / 0.6) }); } if (s > tA3 - 0.16) A.inquilina(SILBA(s, rebote(tramo(s, tA3 - 0.16, tA3 + 0.12)))); }
  camara(W, via(s, [[0, ...CAM0], [tP, [0, 1.53, 1.92], [0, 1.46, 0], 'r'], [tP + 0.1, [0.02, 1.56, 2.16], [0.01, 1.45, 0], 'g'], [tC2, [0, 1.54, 1.98], [0.01, 1.46, 0], 'r'], [tK, [0.01, 1.53, 1.86], [0.02, 1.46, 0], 'r'], [tN, [0.07, 1.54, 2.2], [0.07, 1.46, 0]], [tA1 - 0.03, [0.09, 1.53, 2.0], [0.09, 1.46, 0], 'r'], [tA1 + 0.16, [0, 1.42, 2.95], [0, 1.2, 0], 'g'], [D + 0.1, [0.03, 1.42, 2.75], [0.03, 1.2, 0], 'r']]), sacude(s, [[tP, 0.05], [tS, 0.025], [tA1, 0.05], [tA2, 0.02], [tA3, 0.02]]));
  if (s < tK) { const tem = 0.014 + 0.016 * Math.sin(s * 41) * (zp > 0.5 ? 0.5 : 1); golpeT('a1', 'FIANZA:', s, tL, { px: 540, py: 1318, d: 1.42, alto: 112, max: 900, rz: tem, mat: BLAN[0] }, 11, 12); golpeT('a2', '900  €', s, tL + 0.1, { px: 540, py: 1466, d: 1.4, alto: 158, max: 900, rz: tem, mat: AMAR[0] }, 13, 12); }
  if (tap) { golpeT('b1', 'FIANZA:', s, tA1 + 0.04, { px: 540, py: 1318, d: 1.42, alto: 112, max: 900, rz: 0.012, mat: BLAN[0] }, 11, 12); golpeT('b2', '900  €', s, tA1 + 0.22, { px: 540, py: 1466, d: 1.4, alto: 158, max: 900, rz: 0.012, mat: AMAR[0] }, 13, 12); }
};
// la inquilina, apoyada en la pared y silbando con una naturalidad imposible
const SILBA = (s, u) => ({ x: lerp(1.5, 0.5, u), y: 0.02, z: 0.4, esc: 1.12, ry: -0.18, lado: 0.2, mx: -0.75 + 0.2 * Math.sin(s * 3), my: 0.75, abre: 0.95, cejaA: 1.4, bw: 0.07, bu: 0.05 + 0.01 * Math.sin(s * 19), bd: 0.055 + 0.01 * Math.sin(s * 19), bc: 0, cab: [-0.2, 0.18, -0.12 + 0.06 * Math.sin(s * 5)], mi: [0.46, 0.62, 0.1], di: [0, -1, 0.1], md: [-0.5, 1.2, -0.12], dd: [-0.3, 0.9, -0.3], pd: [0, 0, -1], fd: 0.1, cd: [-0.6, -0.8, 0.2] });

// 1 · «Guarda el tubo»: a la caja del baño, con capa y todo · la jueza se inclina y olfatea: «¿HUELE A MENTA?» · ¡PUM!: el agujero escupe la pasta, le cae un marquito dorado y posa: USO NORMAL · y un boquete como una sandía levanta la mano: «¿Y YO?» · «TÚ NO.»
const E1 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { g0, g1, g2, tJ, tQ, c1, c2, tM, tE, tF, tU, tY, tN } = T1(e), D = e.fin - e.ini - 0.3; if (s < g0) { E0(t, ESC[1].ini - ESC[0].ini + s, ESC[0], W, X, F, K, Q, C, A); return; }
  borra(95 * Math.max(pico(s, g0, 0.045), pico(s, tJ, 0.05), pico(s, tY, 0.055), pico(s, tN, 0.055)), 0);
  if (s < tJ) {   // ——— a la caja
    A.piso({ sy: 0.6 }); const ba = Math.pow(tramo(s, g1, g2), 1.3), ce = suave(tramo(s, g2, g2 + 0.12)), TY = lerp(0.36, -0.42, ba); A.cajon({ x: 0, y: 0.01, z: 0.7, cierra: ce }); if (ba < 0.99) A.tubo(une({ t: s, x: 0, y: TY, z: 0.7, esc: 0.78, capa: 0.8 - 0.7 * ba, tapa: 1 }, s < g1 ? une({}, HER, { mx: 0, my: 0.2, feliz: 0, mi: [0.27, 0.24, 0.1], md: [-0.27, 0.24, 0.1] }) : { abre: 1.4, pup: 0.6, my: 0.9, cejaA: 1.8, cejaT: -0.8, bw: 0.03, bu: 0.014, bd: 0.022, bc: 0, mi: [0.3, 0.75, 0.1], md: [-0.3, 0.75, 0.1], di: [0, 1, 0], dd: [0, 1, 0], fi: 0, fd: 0 }));
    const Hy = s < g2 ? Math.max(0.47, TY + 0.74) : 0.47, en = suave(tramo(s, g1 - 0.3, g1)); C.manos(1, [1.1, 1.9, 1.4], [lerp(0.6, 0.02, en), lerp(1.7, Hy + 0.03, en), 0.74], { di: [-0.75, -0.15, -0.5], pi: [0, -1, 0], fi: 0.12, codo: [0.5, 0.4, 0.3], Lb: 1.35 }); if (s > g2) F.humo(s, g2 + 0.06, [0, 0.46, 0.95], 0.22, 9);
    camara(W, via(s, [[g0, [0.05, 1.25, 2.95], [0, 0.55, 0.6]], [g2, [0, 1.2, 2.75], [0, 0.5, 0.6], 'r'], [tJ, [0, 1.18, 2.65], [0, 0.48, 0.6], 'r']]), sacude(s, [[g2 + 0.05, 0.03]])); golpeT('g1', 'GUARDA', s, g1 - 0.04, { px: 540, py: 1330, d: 1.42, alto: 124, max: 900, rz: 0.012, mat: BLAN[0] }, 11, 12); golpeT('g2', 'EL  TUBO', s, g1 + 0.14, { px: 540, py: 1478, d: 1.4, alto: 138, max: 900, rz: 0.012, mat: AMAR[0] }, 11, 12); return;
  }
  // ——— el juicio
  Q.juzgado(); Q.mesa({ y: 0.35, z: -0.9, sinLampara: 1 }); const zm = s - tM, SXt = 0.21, SY = 0.44, esT = 0.82;
  if (s >= tY && s < tN) {   // ——— el boquete
    const z = s - tY, al = rebote(tramo(z, 0.06, 0.26)); A.trozo(1, { x: 0, y: 0.12, z: 0.8 }); A.hoyo(1, { t: s, x: 0, y: 0.7, z: 0.8, esc: 0.86, w: 0.33 + 0.02 * Math.sin(z * 9), h: 0.2 + 0.04 * Math.abs(Math.sin(z * 8)), curva: 0.07, abre: 1.15, mx: 0.2, my: 0.15, cejaA: 1.6, lengua: 0.6, rubor: 0.9, mi: [lerp(0.66, 0.74, al), lerp(-0.3, 1.02, al) + 0.05 * Math.sin(z * 17), 0.2], di: [lerp(0, 0.1, al), lerp(-1, 1, al), 0], pi: [0, 0, 1], fi: 0.02, md: [-0.72, -0.25, 0.2] }); camara(W, via(s, [[tY, [0.05, 1.2, 4.0], [0.03, 1.02, 0.6]], [tN, [0, 1.18, 3.75], [0.02, 1.02, 0.6], 'r']]), sacude(s, [[tY + 0.1, 0.02]])); return;
  }
  const esc_ = tramo(s, tE, tE + 0.1), pre = s > tE + 0.1, ma = rebote(tramo(s, tF - 0.18, tF + 0.06)), no = s >= tN, ol = Math.pow(0.5 + 0.5 * Math.sin((s - tJ) * 14), 2), inc = no ? 0 : 1 - suave(tramo(s, tM - 0.42, tM - 0.14)); A.trozo(0, { x: SXt, y: SY, z: 1.0, esc: esT });
  A.hoyo(0, une({ t: s, x: SXt, y: SY + 0.4, z: 1.0, esc: 0.8 }, s < tM - 0.1 ? une({}, DISI, JARR, { bigote: 1, mx: -0.8 + 0.25 * Math.sin(s * 8), my: s < tQ + 0.5 ? 0.5 : -0.2, w: 0.058, h: 0.046, tiembla: 0.8 }) : s < tE - 0.1 ? une({}, TERR, JARR, { bigote: 1, my: 0.1, mx: -0.5, prieto: zm > 0 && zm < 0.16 ? 1 : 0 }) : !pre ? une({}, TERR, JARR, { bigote: 1 - esc_, prieto: 1, w: 0.12, h: 0.1 }) : s < tF ? une({}, FELI, JARR, { my: 0.7 }) : une({}, PRES, JARR, { mi: [0.3, -0.13, 0.13], md: [-0.3, -0.13, 0.13], mx: no ? -0.6 : 0.3 * Math.sin(s * 3) })));
  if (s > tE - 0.02) { A.salpica(s, tE, [SXt, SY + 0.4, 1.12], 0.7, 30); A.salpica(s, tE + 0.03, [SXt, SY + 0.5, 1.12], 0.4, 18); } if (ma > 0.01) { A.marco({ x: SXt, y: lerp(2.1, SY + 0.51, ma), z: 1.03, rz: 0.03 * (1 - ma) + 0.05 * ondea(s - tF, 7, 20), esc: 0.77 }); if (s > tF) F.chispas(s, tF, [SXt, SY + 0.52, 1.15], 0.45, 14); }
  // la jueza: se inclina a oler; y luego, el mazo
  C.jueza(une({ x: -0.5 - 0.06 * inc, y: -0.06 - 0.12 * inc, z: 0.98, esc: 0.87, lado: -0.17 * inc, incl: 0.1 * inc, md: [-0.42, 0.9, 0.3], dd: [0, 0.2, 1], pd: [0, -1, 0], fd: 0.9, mi: no ? [0.34, 1.14, 0.4] : [0.36, 0.72, 0.24], di: no ? [0.1, 1, 0.1] : [0, -1, 0.2], pi: no ? [0, 0, 1] : [-1, 0, 0], fi: no ? [0.6, 0, 0.9, 0.9] : 0.3, cab: no ? [0.02, 0.1 + 0.32 * Math.sin((s - tN) * 13), 0] : [0.06 + 0.05 * ol * inc, 0.62 * inc + 0.1, -0.16 * inc] }, no ? { mx: -0.4, my: 0, abre: 0.85, cejaT: 0.35, bw: 0.1, bc: -0.02 } : inc > 0.5 ? { mx: 0.8, my: -0.15, abre: 0.7 + 0.2 * ol, cejaA: 1.2, bw: 0.09, bc: 0, bu: 0.004, bd: 0.006 } : zm < 0.2 ? { mx: 0.5, my: -0.2, cejaT: 0.5, bw: 0.12, bc: -0.01 } : { mx: 0.65, my: -0.15, abre: 0.85, cejaA: 0.8, bw: 0.16, bc: 0.06 }));
  if (s > tM - 0.6 && !no) { const g = zm < 0 ? 0.95 * suave(tramo(s, tM - 0.55, tM - 0.14)) * (1 - Math.pow(tramo(s, tM - 0.1, tM), 2)) : 0.16 * Math.max(0, Math.sin(Math.min(1, zm / 0.18) * PI)); A.peana({ x: -0.24, y: 0.42, z: 1.62, esc: 0.9 }); Q.mazo({ x: -0.24, y: 0.595, z: 1.62, ry: PI, giro: -g, esc: 0.62 }); F.golpe(0, s, tM, [-0.27, 0.5, 1.75], 0.15); }
  camara(W, via(s, [[tJ, [0.02, 1.16, 3.75], [0.02, 0.98, 0.6]], [tM - 0.05, [0.04, 1.12, 3.4], [0.03, 0.98, 0.6], 'r'], [tM + 0.12, [0.01, 1.18, 3.75], [0.02, 0.97, 0.6], 'g'], [tF - 0.02, [0.04, 1.15, 3.6], [0.04, 0.97, 0.6], 'r'], [tF + 0.16, [0.06, 1.12, 3.35], [0.06, 0.97, 0.6], 'g'], [tY, [0.08, 1.12, 3.2], [0.08, 0.97, 0.6], 'r'], [tN, [0.0, 1.14, 3.5], [0.0, 0.98, 0.6]], [D + 0.3, [-0.02, 1.12, 3.25], [-0.02, 0.98, 0.6], 'r']]), sacude(s, [[tM, 0.08], [tF, 0.035], [tN + 0.06, 0.02]]));
  if (s < tM - 0.1) { golpeT('j1', 'BARCELONA', s, c1, { px: 540, py: 1326, d: 1.42, alto: 116, max: 900, rz: 0.012, mat: BLAN[0] }, 11, 12); golpeT('j2', 'Y  GIRONA', s, c2, { px: 540, py: 1466, d: 1.4, alto: 116, max: 900, rz: 0.012, mat: AMAR[0] }, 11, 12); }
  if (s > tU - 0.14 && s < tY) { golpeT('u1', 'USO', s, tU, { px: 540, py: 1322, d: 1.42, alto: 124, max: 900, rz: 0.012, mat: BLAN[0] }, 11, 12); golpeT('u2', 'NORMAL', s, tU + 0.1, { px: 540, py: 1462, d: 1.4, alto: 124, max: 900, rz: 0.012, mat: VERDV[0] }, 11, 12); }
};

// 2 · El papel de la salida, muy serio, en la encimera: ESTADO DE LA VIVIENDA · DESDE OCTUBRE DE 2026 · ¡PUM!, NUEVO · los dos firman a la vez, como en un tratado de paz · «Daños: ninguno» · y hasta él arruga la nariz: «¿HUELE A MENTA?»
const E2 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { p0, l1, tP, h0, f0, f1, tW, d0, d1 } = T2(e), D = e.fin - e.ini - 0.3; A.cocina(); borra(85 * pico(s, 0, 0.06), 0); const sa = tramo(s, 0, p0 + 0.12), z = s - p0 - 0.12, ar = suave(tramo(s, tW - 0.06, tW + 0.16)) * (0.72 + 0.28 * Math.sin((s - tW) * 16)), fa = tramo(s, f0, f1), dn = tramo(s, d0, d1), PZ = 0.1;
  A.papel(une({ t: s, x: 0, y: 0.905 + 0.5 * Math.sin(PI * sa) * (1 - sa), z: PZ, aplasta: 1 + 0.08 * ondea(z, 8, 24), lado: 0.012 * Math.sin(s * 3), fa, fb: tramo(s, f0 + 0.05, f1 + 0.02), dan: dn, arruga: ar, mi: mezcla([0.6, 0.36, 0.14], [0.31, 0.83, 0.22], suave(tramo(s, 0.5, 0.74)) - suave(tramo(s, 1.2, 1.5))), di: mezcla([-0.2, -1, 0.2], [-0.6, 0.75, -0.1], suave(tramo(s, 0.5, 0.74)) - suave(tramo(s, 1.2, 1.5))), pi: [-0.5, 0, -0.8], fi: 0.45, md: [-0.6, 0.36, 0.14] }, s < tP ? { mx: 0.3 * Math.sin(s * 3), my: 0, abre: 0.9, cejaT: 0.35, bw: 0.07, bc: -0.012 } : s < f0 - 0.1 ? { my: 0.6, mx: 0.6 * Math.sin((s - tP) * 7), abre: 1.05, cejaA: 1, bw: 0.06, bc: 0.004 } : s < tW - 0.06 ? { my: -0.9, mx: 0.8 * Math.sin((s - f0) * 12), abre: 0.95, cejaA: 0.8, bw: 0.07, bc: 0.016 } : { my: 0.1, mx: s < d1 ? 0.7 : -0.7, abre: 0.72, cejaA: 1.3, cejaT: 0.3, bw: 0.05, bo: 0.008, bc: -0.006, rubor: 0.7 }));
  // las dos manos, cada una con su boli: el casero (verde) y la inquilina (rosa)
  const en = suave(tramo(s, h0, h0 + 0.42)), sl = suave(tramo(s, f1 + 0.08, f1 + 0.4)), G = (k, x0, u, dd) => { const x = x0 + 0.36 * u, y = 0.215 + 0.045 * Math.sin(u * 23), P = A.PAP.en([x, y, 0.09]); return mezcla([k * 1.5, 1.0, 1.0], [P[0], P[1], P[2] + 0.02], Math.max(0, en - dd)); };
  if (en > 0.01) { const Pi = G(1, 0.06, tramo(s, f0 + 0.05, f1 + 0.02), s > d0 - 0.2 ? 0 : sl), wr = s > d0 - 0.22 && s < d1 + 0.1, Pw = wr ? mezcla(Pi, A.PAP.en([-0.05 + 0.42 * dn, 0.5 + 0.03 * Math.sin(dn * 40), 0.1]), suave(tramo(s, d0 - 0.2, d0))) : s >= d1 + 0.1 ? mezcla(A.PAP.en([0.37, 0.5, 0.1]), [1.5, 1.1, 1.0], suave(tramo(s, d1 + 0.1, d1 + 0.45))) : Pi, Pd = G(-1, -0.42, fa, sl); [[Pd, 0, -1], [Pw, 1, 1]].forEach(([P, i, k]) => { A.boli(i, { x: P[0], y: P[1], z: P[2], rz: -k * 0.42, rx: 0.5 }); C.manos(i ? 1 : 2, [k * 1.55, 0.55, 1.5], [P[0] + k * 0.085, P[1] + 0.06, P[2] + 0.13], { di: [-k * 0.75, 0.25, -0.6], pi: [-k * 0.3, -0.3, -0.9], fi: [0.62, 0.55, 0.72, 0.8], codo: [k * 0.5, -0.6, 0.3], Lb: 1.3 }); }); }
  camara(W, via(s, [[0, [0, 1.74, 4.05], [0, 1.4, 0]], [tP - 0.03, [0, 1.7, 3.8], [0, 1.4, 0], 'r'], [tP + 0.14, [0.01, 1.74, 4.0], [0, 1.39, 0], 'g'], [f1, [0, 1.72, 3.6], [0, 1.47, 0], 's'], [D + 0.3, [0, 1.72, 3.45], [0, 1.5, 0], 'r']]), sacude(s, [[p0 + 0.12, 0.02], [tP, 0.06]]));
  if (s < f0 - 0.04) { golpeT('n1', 'NUEVO', s, tP, { px: 540, py: 1322, d: 1.42, alto: 150, max: 900, rz: 0.012, mat: ROJV[0] }, 13, 12); golpeT('n2', 'DESDE  OCTUBRE  DE  2026', s, l1, { px: 540, py: 1476, d: 1.4, alto: 92, max: 960, rz: 0.012, mat: BLAN[0] }, 9, 12); }
};

// 3 · ¿No hay papel? El casero se busca en los bolsillos: nada… y se le cae su propio tubo de pasta de dientes. La nariz, colorada · SIN PAPEL, SE DA POR BUENO · salvo que él pruebe lo contrario: por eso pasa la lupa
const E3 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { b0, b1, tT, tS, l1, l2, tB } = T3(e), D = e.fin - e.ini - 0.3; borra(90 * Math.max(pico(s, 0, 0.06), pico(s, tS, 0.045), pico(s, tB, 0.05)), 0);
  if (s < tB) {
    A.recibidor(); const bo_ = rebote(tramo(s, b0, b1)), EE = 1.12, z = s - tT, ca = Math.pow(tramo(s, tT - 0.3, tT), 2), rb = z > 0 ? 0.16 * Math.abs(Math.sin(Math.min(1, z / 0.3) * PI)) * Math.exp(-z * 3) : 0; A.casero({ t: s, x: -0.02, esc: EE, bols: bo_, taco: s > tT + 0.1 ? Math.abs(Math.sin((s - tT) * 9)) : 0 });
    // las manos, vacías
    [[2, -1], [0, 1]].forEach(([i, k]) => { const u = suave(tramo(s, b1 - 0.06, b1 + 0.24)); C.manos(i, [k * 0.5, 1.75, 0.0], mezcla([k * 0.26, 1.18, 0.42], [k * 0.5, 1.02 + 0.02 * Math.sin(s * 12), 0.56], u), { di: mezcla([-k * 0.2, -1, 0.1], [k * 0.75, 0.05, 0.7], u), pi: mezcla([-k, 0, 0], [0, 1, 0.35], u), fi: lerp(0.6, 0.04, u), codo: [k * 0.8, -0.2, 0.1], Lb: 1.05 }); }); if (s < tT) A.llaves({ x: 0.62, y: 0.98, z: 0.66, t: s, baila: 0.5, esc: 1.1 });
    // su tubo
    if (s > tT - 0.3) { const u = tramo(s, tT, tT + 0.34); A.tubo2({ x: lerp(0.24, 0.3, ca) + 0.1 * u, y: lerp(1.12, 0.09, ca) + rb, z: lerp(0.36, 0.72, ca), rz: lerp(-0.4, 1.36, ca) + 0.24 * u, ry: 0.5 * u, esc: 0.52 }); if (z > 0) F.humo(s, tT, [0.3, 0.05, 0.75], 0.16, 7); }
    // la nariz, que baja a mirar y se pone colorada
    if (s > tS) { const w = s - tS, en = suave(tramo(w, 0.04, 0.34)); A.nariz({ x: lerp(1.25, 0.56, en) - 0.012 * Math.sin(w * 13), y: 0.36 + 0.008 * Math.sin(w * 21), z: 0.86, rz: 0.12, rojo: suave(tramo(w, 0.34, 0.75)), olfa: 0.35 + 0.35 * Math.sin(w * 15), esc: 0.84 }); }
    camara(W, via(s, [[0, [0.05, 1.0, 3.45], [0, 0.62, 0]], [tT - 0.04, [0.03, 0.96, 3.2], [0, 0.58, 0], 'r'], [tS, [0.05, 0.9, 3.0], [0.04, 0.52, 0], 'r'], [tS + 0.001, [0.36, 0.62, 2.75], [0.34, 0.2, 0.7]], [tB, [0.38, 0.58, 2.45], [0.36, 0.2, 0.7], 'r']]), sacude(s, [[tT, 0.03]]));
  } else {
    A.piso({ sy: 1.3 }); const z = s - tB, LX = lerp(1.0, -0.06, suave(tramo(s, tB + 0.1, tB + 0.65))) + 0.09 * Math.sin((s - tB) * 3.2), LY = HY + 0.24 + 0.09 * Math.cos((s - tB) * 4.1), cer = LX < 0.3; A.hoyo(0, une({ t: s, x: HX, y: HY + 0.02 }, cer ? une({}, DISI, JARR, { abre: 1.3, pup: 0.7, mx: Math.max(-1, Math.min(1, (LX - HX) * 5)), my: 0.35, w: 0.1, h: 0.03, curva: 0.012, tiembla: 0.7, cejaA: 1.6, cejaT: -0.6 }) : une({}, FELI, JARR))); A.marco({ x: HX, y: HY + 0.135, z: 0.02 }); X.pon(X.lupa, { x: LX, y: LY, z: 0.4, rz: 0.25, esc: 0.58 }); A.nariz({ x: LX + 0.3, y: LY - 0.02, z: 0.5, olfa: 0.4 + 0.4 * Math.sin(s * 14), esc: 0.9 }); void z;
    camara(W, via(s, [[tB, [0.05, 1.5, 2.5], [0.04, 1.36, 0]], [D + 0.3, [0.03, 1.5, 2.24], [0.03, 1.37, 0], 'r']]), sacude(s, [[tB + 0.05, 0.02]]));
  }
  const dR = s > tS && s < tB ? 0.62 : 1.42; golpeT('s1', 'SIN  PAPEL,', s, l1, { px: 540, py: 1318, d: dR, alto: 112, max: 900, rz: 0.012, mat: BLAN[0] }, 11, 12); golpeT('s2', 'SE  DA  POR  BUENO', s, l2, { px: 540, py: 1458, d: dR - 0.015, alto: 124, max: 940, rz: 0.012, mat: VERDV[0] }, 11, 12);
};

// 4 · El caracol de los intereses: pasa un mes, sin pagar… ¡PAM!, y arranca: 8 CÉNTIMOS AL DÍA. La meta, a lo lejos: 900 €. Bosteza todo el estadio · así que mejor el papel: la hoja para la captura, AL DEVOLVER LAS LLAVES
const E4 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { d0, d1, tM, tG, tC, tL, r0 } = T4(e), D = e.fin - e.ini - 0.3 + X5; borra(80 * pico(s, 0, 0.06), 85 * pico(s, tL, 0.06)); const zg = s - tG;
  if (s < tL) {
    A.estadio({ t: s, bosteza: s < tC ? 0.06 : lerp(0.06, 0.8, suave(tramo(s, tC + 0.15, tC + 0.7))), panc: -4.2, sube: suave(tramo(s, tC - 0.12, tC + 0.12)) }); const av = zg > 0 ? 0.05 * zg : 0, est_ = zg > 0 ? 0.5 + 0.5 * Math.sin(zg * 6) : 0.1 * Math.sin(s * 7), SX = -0.18 + av; A.caracol(une({ t: s, x: SX, y: 0.02, z: 0.55, ry: 0.42, estira: est_ }, s < tG - 0.12 ? { mx: 0.5, my: 0.6, cejaT: 0, abre: 0.95, bw: 0.04, bc: 0.004 } : zg < 0.9 ? { mx: 0.9, my: 0.1, abre: 1.1, enf: 0.35, bw: 0.06, bu: 0.004, bd: 0.01, bc: 0.02 } : { mx: 0.4 * Math.sin(s * 2), my: 0.1, abre: 0.9, bw: 0.055, bu: 0.006, bd: 0.024, bc: 0.02, bl: 0.8 }));
    if (s < tG + 0.3) { const n = Math.max(1, Math.min(30, Math.floor(lerp(1, 31, tramo(s, d0, tM - 0.02))))), fu = suave(tramo(s, tG, tG + 0.26)), s2 = s > d1 + 0.1; A.dias(une({ x: 0.0, y: 1.62 + 1.9 * fu, z: 0.1, esc: 1.0 * (1 + 0.08 * ondea(s - tM, 7, 22) + 0.06 * ondea(s - d1 - 0.1, 7, 22)), ry: 0.02 }, s < tM ? { a: 'DÍA', b: String(n), c: '#ffd23a' } : !s2 ? { a: '1 MES', b: '', c: '#7dff9a' } : { a: 'SIN', b: 'PAGAR', c: '#ff5a5a' })); }
    if (zg > 0) { F.humo(s, tG, [0.5, 1.2, 0.8], 0.3, 12); const w = zg / 0.55; if (w < 1) Q.suelta('¡PAM!', '#e0304a', { x: 0.36, y: 1.3 + 0.12 * w, z: 1.2, esc: 0.72 * Math.min(1, w * 8), op: Math.min(1, 4 * (1 - w)), rz: -0.12 }); }
    if (s > tC + 0.5) [0, 1, 2].forEach(i => { const w = ((s - tC - 0.5) * 0.9 - 0.25 * i); if (w > 0 && w < 1) Q.suelta(['uaaah', 'uaah…', 'UAAAH'][i], '#4a5a9a', { x: [-0.6, 0.72, -0.5][i], y: 1.0 + 0.16 * w + [0, 0.02, 0.2][i], z: -0.6, esc: 0.5 * Math.min(1, w * 6), op: Math.min(1, 4 * (1 - w)), rz: 0.1 - 0.12 * i }); });
    camara(W, via(s, [[0, [0.1, 1.2, 4.1], [0.03, 1.06, 0]], [tG - 0.04, [0.06, 1.16, 3.85], [0.02, 1.06, 0], 'r'], [tG + 0.2, [0.1, 1.02, 3.75], [0.05, 0.86, 0], 'g'], [tC - 0.02, [0.12, 1.0, 3.6], [0.07, 0.86, 0], 'r'], [tC + 0.18, [0.14, 1.04, 3.8], [0.06, 0.84, 0], 'g'], [tL, [0.12, 1.02, 3.55], [0.06, 0.82, 0], 'r']]), sacude(s, [[tM, 0.015], [tG, 0.05], [tC, 0.06]]));
    golpeT('c1', '8  CÉNTIMOS', s, tC, { px: 540, py: 508, d: 1.42, alto: 118, max: 900, rz: 0.012, mat: AMAR[0] }, 12, 12); golpeT('c2', 'AL  DÍA', s, tC + 0.16, { px: 540, py: 632, d: 1.4, alto: 92, max: 900, rz: 0.012, mat: BLAN[0] }, 11, 12); return;
  }
  // ——— la hoja: completa y quieta más de tres segundos
  const su = rebote(tramo(s, tL - 0.02, tL + 0.22)), R_ = [1, 0, 1, 2, 3].map((q, i) => (i ? rebote(tramo(s, r0 + 0.13 * (i - 1), r0 + 0.13 * (i - 1) + 0.14)) : 1)); A.estadio({ t: s, bosteza: 0.5, panc: -9 }); A.hoja({ x: 0, y: lerp(-1.6, 1.075, su), z: 0.3, ren: R_ }); A.caracol({ t: s, x: lerp(-0.52, -0.2, tramo(s, tL, D)), y: 0.09 + 0.0, z: 0.5, esc: 0.27, ry: 0.35, estira: 0.5 + 0.5 * Math.sin(s * 5), mx: 0.5, my: 0.5, bw: 0.05, bc: 0.02 });
  camara(W, [[0, 1.2, 4.42], [0, 1.2, 0]], sacude(s, [[tL + 0.05, 0.02]]));
};

// 5 · Piso nuevo, cajas por medio. Un taladro… ¡toc!, y se abre otro agujerito: «HOLA». Encima de una caja, el tubo de pasta se gira despacio hacia él. Es el fotograma 0
const E5 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { D, tN, tH, tO, tV, tF } = T5(e); if (s < tN) { E4(t, ESC[5].ini - ESC[4].ini + s, ESC[4], W, X, F, K, Q, C, A); return; }
  borra(90 * pico(s, tN, 0.05), 0); const a = s - D, fin_ = suave(tramo(s, tF + 0.35, D - 0.12)), gi = suave(tramo(s, tV - 0.5, tF + 0.5)), zo = s - tO; A.piso({ sy: 1.1, somb: lerp(2.2, 1.7, tramo(s, tF, D)) }); A.caja3(0, { x: -0.26, y: 0.01, z: 0.46, esc: 1.4, ry: 0.04 }); A.caja3(1, { x: 0.74, y: 0.01, z: 0.42, esc: 1.1, ry: -0.2 }); A.caja3(3, { x: 0.86, y: 0.475, z: 0.36, ry: -0.05 }); 
  // el taladro
  if (s < tO + 0.4) { const sa = suave(tramo(s, tO, tO + 0.34)), pe = 0.05 * tramo(s, tN, tO), vb = zo < 0 ? 0.004 * Math.sin(s * 170) : 0, B = [HX + 1.1 * sa + vb, HY + vb + 0.1 * sa, 0.03 - pe + 0.5 * sa], ry = -0.72, dz = [Math.sin(ry), Math.cos(ry)]; void dz; A.taladro({ x: B[0], y: B[1], z: B[2], ry: 0.72, t: s, gira: zo < 0 ? 1 : 0.2 }); C.manos(1, [1.5, 0.3, 1.9], [B[0] + 0.57 * Math.sin(0.72) + 0.06, B[1] - 0.2, B[2] + 0.57 * Math.cos(0.72) + 0.03], { di: [-0.75, 0.15, 0.4], pi: [-0.4, 0, -0.9], fi: 0.85, codo: [0.4, -0.7, 0.2], Lb: 1.3 }); if (zo < 0) A.polvillo(s, [HX, HY - 0.01, 0.0], 1); }
  if (zo > 0) { const po = rebote(tramo(zo, 0, 0.2)), ho = s < tV, sa = Math.sin((s - tH) * 13); F.humo(s, tO, [HX, HY, 0.1], 0.16, 8); A.hoyo(0, une({ t: a, x: HX, y: HY, esc: Math.max(0.05, po) }, mix(une({}, FELI, { h: 0.06 + 0.03 * Math.abs(Math.sin(s * 9)), mx: lerp(0, -0.35, gi), my: lerp(0, -0.7, gi), mi: [0.4, 0.3, 0.14], md: [-0.34, -0.1, 0.13], di: [ho ? 0.35 * sa : 0, 1, 0], dd: [0.3, -0.9, 0.2], pi: [0, 0, 1], pd: [1, 0, 0.2], fi: 0, fd: 0.4 }), une({}, TERR, ARRI), fin_))); }
  // el tubo: de espaldas, como quien no quiere la cosa… y se va girando
  { const q = (k) => lerp(k[0], k[1], fin_), tp = suave(tramo(s, tF + 0.42, tF + 0.72)); A.tubo(une({ t: a, capa: 0.35 }, TUB0, mix({ mx: 0.8, my: 0.9, abre: 0.8, cejaA: 0.5, cejaT: 0.2, bw: 0.04, bc: 0.03 }, HER, fin_), { ry: lerp(-2.5, 0, gi), rz: q([0, TUB0.rz]), x: q([-0.44, TUB0.x]) , y: TUB0.y + 0.05 * Math.abs(Math.sin(fin_ * PI2 * 0.75)) * (1 - fin_), tapa: tp < 0.98 ? 1 : 0, tapaP: [-0.5 * tp, 0.7 * tp - 1.1 * tp * tp, 0.2 * tp], tapaG: 4 * tp })); }
  camara(W, via(s, [[tN, [0.1, 1.5, 3.4], [0.0, 1.32, 0]], [tO, [0.06, 1.5, 3.15], [0.0, 1.36, 0], 'r'], [tO + 0.18, [0.03, 1.52, 3.3], [-0.02, 1.4, 0], 'g'], [tV, [0.0, 1.52, 2.95], [-0.02, 1.44, 0], 'r'], [D, ...CAM0, 's']]), sacude(s, [[tO, 0.03]]));
};
const TRES = function (t, k, s, e, W) { const X = W.X; X.apagar(); W.F.empieza(); W.K.empieza(); W.HOY.cero(); borra(0, 0); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, W.F, W.K, W.Q, W.C, W.HOY); W.K.acaba(); W.F.acaba(); X.cierra(); };

// ——— sonidos: con los mismos instantes que la animación ———
const golpes = (L) => {
  const E = L.escenas, g = [];
  const pon = (k, t, n, vol, fin) => { const x = { t: E[k].ini + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol }; if (fin != null) x.fin = E[k].ini + fin; if (x.fin == null || x.fin > x.t + 0.03) g.push(x); };
  { const { tP, tL, tC, tS, tK, tN, tQ, tA1, tA2, tA3 } = TI.T0(E[0]);   // el pfff, el sello de la fianza y el estornudo, bajitos, que la voz va encima · ¡clac!, la puerta, en el silencio tras «dientes» · snif, snif · ¡plaf!, el calendario, en el silencio antes de «novecientos euros» · y a silbar
    pon(0, 0.0, 'hoy-duelo', 0.05, 0.3); pon(0, tP, 'hoy-pfff', 0.055); pon(0, tL, 'pop', 0.03); pon(0, tL + 0.1, 'pop', 0.03); pon(0, tC + 0.1, 'hoy-raspa', 0.045); pon(0, tS - 0.1, 'hoy-achis', 0.05); pon(0, tS + 0.06, 'hoy-pompas', 0.025); pon(0, tK - 0.05, 'whoosh', 0.045); pon(0, tK + 0.04, 'hoy-llaves', 0.045); [0.2, 0.42].forEach(q => pon(0, tK + q, 'hoy-paso', 0.05)); pon(0, tN - 0.01, 'hoy-puerta', 0.27, tN + 0.26); pon(0, tQ, 'pop', 0.03); [0.16, 0.66].forEach(q => pon(0, tQ + q, 'hoy-snif', 0.035)); pon(0, tA1, 'hoy-plaf', 0.32); pon(0, tA2 - 0.14, 'hoy-planta', 0.035); pon(0, tA3 - 0.02, 'hoy-paso', 0.035); pon(0, tA3 + 0.12, 'hoy-silba', 0.05); }
  { const { g0, g1, g2, tJ, tQ, c1, c2, tM, tE, tF, tU, tY, tN } = TI.T1(E[1]);   // a la caja, y las solapas en el silencio · ¡pum!, el mazo, tras «claro» · «¿y yo?» y «tú no», en los suyos
    pon(1, g0 - 0.05, 'whoosh', 0.07); pon(1, g1 - 0.04, 'pop', 0.025); pon(1, g1, 'hoy-mete', 0.03); pon(1, g2 + 0.1, 'hoy-caja', 0.22); pon(1, tJ - 0.03, 'whoosh', 0.05); pon(1, tQ, 'pop', 0.03); pon(1, tQ + 0.08, 'hoy-snif', 0.035); [c1, c2].forEach(q => pon(1, q, 'pop', 0.02)); pon(1, tM, 'hoy-mazo', 0.33, tM + 0.26); pon(1, tE, 'hoy-escupe', 0.045); pon(1, tF, 'hoy-marco', 0.07); pon(1, tU + 0.1, 'pop', 0.025); pon(1, tU + 0.12, 'hoy-tachan', 0.035); pon(1, tY - 0.03, 'whoosh', 0.05); pon(1, tY + 0.03, 'hoy-yo', 0.2); pon(1, tN - 0.03, 'whoosh', 0.03); pon(1, tN + 0.02, 'hoy-no', 0.06); }
  { const { p0, l1, tP, f0, tW, d0 } = TI.T2(E[2]);   // se posa · ¡pum!, NUEVO, en el silencio · clic, clic, los bolis, en el siguiente · firman · visto
    pon(2, -0.04, 'whoosh', 0.09); pon(2, p0 + 0.04, 'hoy-papel', 0.07); pon(2, l1, 'pop', 0.03); pon(2, 0.76, 'hoy-gafas', 0.03); pon(2, tP, 'dec-golpe', 0.28); pon(2, f0 - 0.2, 'hoy-clics', 0.17); pon(2, f0, 'hoy-firma', 0.025); pon(2, tW, 'pop', 0.03); pon(2, tW + 0.06, 'hoy-snif', 0.035); pon(2, d0, 'hoy-escribe', 0.022); pon(2, TI.fvoz(E[2]) - 0.1, 'hoy-visto', 0.12); }
  { const { b0, tT, tS, l1, l2, tB } = TI.T3(E[3]);   // los forros · se le cae su tubo, en el silencio · colorada · y la campanita de «bien», en el siguiente
    pon(3, -0.04, 'whoosh', 0.08); pon(3, b0, 'hoy-forros', 0.03); pon(3, tT, 'hoy-tubo', 0.28); pon(3, tS - 0.03, 'whoosh', 0.025); pon(3, l1, 'pop', 0.025); pon(3, tS + 0.34, 'hoy-colorada', 0.025); pon(3, l2, 'pop', 0.025); pon(3, tB - 0.03, 'whoosh', 0.05); pon(3, tB + 0.02, 'hoy-bien', 0.2); pon(3, tB + 0.42, 'hoy-lupa', 0.022); }
  { const { d0, d1, tM, tG, tC, tL, r0 } = TI.T4(E[4]);   // pasan los días · sin pagar · ¡pam! · ocho céntimos, antes de que lo diga · bosteza el estadio · y la hoja
    pon(4, -0.04, 'whoosh', 0.08); pon(4, d0, 'hoy-dias', 0.025); pon(4, tM, 'pop', 0.03); pon(4, d1 + 0.1, 'hoy-sinpagar', 0.13); pon(4, tG, 'hoy-pam', 0.32); pon(4, tG + 0.2, 'hoy-caracol', 0.025, tC); pon(4, tC, 'hoy-centimos', 0.3); pon(4, tC + 0.5, 'hoy-bostezo', 0.03); pon(4, tL - 0.05, 'whoosh', 0.07); pon(4, tL, 'hoy-hoja', 0.22); [0, 1, 2, 3].forEach(i => pon(4, r0 + 0.13 * i, `hoy-fila${i}`, 0.035)); pon(4, TI.fvoz(E[4]) - 0.24, 'hoy-listo', 0.12); }
  { const { D, tN, tO, tH, tV, tF } = TI.T5(E[5]);   // el taladro, muy bajo · ¡toc!, en el silencio tras «mudando» · hola · el tubo se gira · salta el tapón
    pon(5, tN - 0.05, 'whoosh', 0.1); pon(5, tN + 0.12, 'hoy-taladro', 0.026, tO); pon(5, tO, 'hoy-toc', 0.42, tO + 0.17); pon(5, tH + 0.08, 'hoy-hola', 0.06); pon(5, tV + 0.02, 'hoy-gira', 0.17); pon(5, tF + 0.44, 'hoy-tapon', 0.24); pon(5, D - 0.62, 'hoy-duelo', 0.2, D); }
  return g.sort((x, y) => x.t - y.t);
};

const FILTRO = '<svg width="0" height="0" style="position:absolute"><filter id="bar" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur id="bar-f" stdDeviation="0 0"/></filter></svg>';
const pildoras = {
  'es-fianza-agujero': pildora3d({
    slug: 'es-fianza-agujero', cuenta: 'es', voz: VOZ_ELEVEN, T: { es: { titulo: 'No tapes los agujeros con pasta de dientes (900 €)', guion: GUION } },
    fijo: () => FILTRO + '<div class="hud i fmt">¿QUIÉN TIENE RAZÓN?</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'var SIN_TABLERO = true;\n' + [PAQ, FAM, CAR, CAB, TAC, HOY].map(m => m.SCRIPT).join('\n') + '\n' + TIEMPOS + '\n' + POSES + '\nconst SILBA = ' + SILBA.toString() + ',\n' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, sub: { max: 3, largo: 18 }, cola: 1.45, corte2d: 'seco', pausas: { 5: { frase: 0, dur: 0.25 + TI.X5 } }, sonidos: { escena: null }, texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
