// Formato extenso (≈33 s) · @finanziapp.es (España), en 3D (tres.js + _paquete3d.js + _familia3d.js + _cara3d.js + _cabalgata3d.js + _taco3d.js + _ascensor3d.js). Sale el lunes 11-ene-2027, 12:15 de Madrid.
// es-ascensor-bajo · «El dueño de un bajo no quería pagar el ascensor nuevo.» El ascensor sensible: cada «YO NO LO USO» lo hunde; cada vez que habla la ley, sube. Guion, fuentes y portada: guiones/2027-01-es-ascensor-bajo.md.
// El del bajo es UNA PUERTA que saca un cartel, nunca una persona (el caso del Supremo es de personas reales). No se insinúa que mienta ni que lo use a escondidas. Ninguna marca de ascensores ni de mensajería.
// EL RECORRIDO TIENE QUE CUADRAR: 5 → 0 → 3 (tres mazazos) · 3 → 0 · 0 → −1 · −1 → 2 · 2 → 4 · 4 → ático. Voz ya grabada (VOZ_ELEVEN): no cambiar ni una coma de las frases.
//
// Fuentes (leídas el 26-dic-2026; copias en el taller):
// - Tribunal Supremo, Sala de lo Civil, sentencia 152/2024, de 6 de febrero (texto completo): «cuando se instala un ascensor ex novo, los propietarios de los locales comerciales y de los garajes también deben contribuir al gasto que ello supone, y su exclusión
//   por la falta de uso resultaría abusiva»; dos dueños de «un local comercial en planta baja»; perdieron el 18-10-2018, el 9-10-2019 y (el que siguió) el 6-2-2024, con costas las tres veces; demanda del 1-6-2017. Y, citando la 276/2021 y la 381/2018: la exención de
//   «gastos de entretenimiento, conservación y reparación ordinaria del portal y del ascensor, no ampara que no deban contribuir a los gastos de instalación». https://civil-mercantil.com/sites/civil-mercantil.com/files/NCJ067233.pdf
// - Ley 49/1960, de Propiedad Horizontal, art. 9.2: «sin que la no utilización de un servicio exima del cumplimiento de las obligaciones correspondientes»; art. 9.1.e; art. 10.1.b. https://www.boe.es/buscar/act.php?id=BOE-A-1960-10906
// - La junta puede perdonarlo: Supremo, sentencia 277/2026, de 23 de febrero (leída en Vozpópuli, 26-10-2026, y Menorca Es Diari, 18-4-2026, no en la sentencia).
// - Cataluña: arts. 553-30.3 y 553-45.2 de su Código Civil. https://www.boe.es/buscar/act.php?id=BOE-A-2006-11130
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), CAR = require('./_cara3d'), CAB = require('./_cabalgata3d'), TAC = require('./_taco3d'), ASC = require('./_ascensor3d');

cuadra('sale el lunes 11/1/2027', new Date(Date.UTC(2027, 0, 11)).getUTCDay(), 1);
cuadra('meses de pleito: 1-6-2017 a 6-2-2024', (2024 - 2017) * 12 + (2 - 6), 80);
cuadra('ejemplo: 8 % de 60.000 €', 60000 * 8 / 100, 4800);

const TEXTO = `Para el grupo de vecinos. No digas que lo has mandado tú. 🤫

¿El del bajo paga el ascensor? Da igual que sea un piso o un local: la regla es la misma.

Caso real, en Valladolid: la comunidad aprobó un ascensor nuevo y los dueños de dos locales de la planta baja no querían pagarlo. Perdieron en el juzgado y en la Audiencia. Uno siguió hasta el Supremo y volvió a perder: más de seis años de pleito y las costas, las tres veces.

Míralo en dos minutos: pide los estatutos y busca tres palabras, «conservación», «mantenimiento» e «instalación». Lo que no esté escrito ahí no te libra, salvo que te lo perdone la junta. Y la junta puede, pero con un motivo y sin perjudicar gravemente al resto.

Un ejemplo: ascensor de 60.000 € y cuota del 8 % = 4.800 €.

Si en la casa vive o trabaja una persona con discapacidad o mayor de 70 años, la comunidad puede estar obligada a hacer la obra (art. 10 de la Ley de Propiedad Horizontal). En Cataluña manda su propio Código Civil, con la misma solución.

Cada edificio es distinto y hay plazos para impugnar un acuerdo: con dinero serio de por medio, pregunta al administrador o a un abogado.

Contenido educativo, no es asesoramiento legal.

Fuentes: Tribunal Supremo, sentencias 152/2024 y 277/2026 (esta última, leída en prensa); Ley de Propiedad Horizontal, arts. 9 y 10; Código Civil de Cataluña, arts. 553-30 y 553-45. Consultado el 26-12-2026.

#comunidaddevecinos #ascensor #juntadevecinos #finanzaspersonales #sabiasque`;

const GUION = [
  [0, 'El dueño de un *bajo* §no quería pagar el *ascensor nuevo*. §Fue al *juzgado*, §a la *Audiencia* §y al *Supremo*. §Perdió *tres veces*.'],
  [1, 'Decía lo de siempre: §que él *no lo usa*.'],
  [2, 'Pero la *ley* §lo pone con todas las letras: §*no usar* un servicio §no te libra de *pagarlo*. §Y si el ascensor es *nuevo*, §pagan hasta los *garajes*.'],
  [3, '¿Cuándo *se libra*? §Si lo dicen los *estatutos*, §o lo perdona *la junta*.'],
  [4, 'Y cuidado con la *trampa*: §si solo pone *“mantenimiento”*, §la *instalación* §la paga *igual*.'],
  [5, 'Mándalo al *grupo de vecinos*. §Y *silencia el chat* §*{{8 horas|ocho horas}}*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .06em; } #sub { text-shadow: 0 2px 14px rgba(0,0,0,.95), 0 0 5px rgba(0,0,0,.9); }
  #sub > div { margin: 0 -90px; padding: 30px 90px; background: radial-gradient(closest-side, rgba(7,11,22,.6) 0%, rgba(7,11,22,.42) 58%, rgba(7,11,22,0) 100%); } #sub .w.luego { opacity: .7; }
  .vin { background: radial-gradient(140% 90% at 50% 48%, transparent 64%, rgba(3,5,12,.26) 100%), linear-gradient(rgba(7,11,22,.62) 0%, rgba(7,11,22,.46) 18%, transparent 31%, transparent 85%, rgba(7,11,22,.42) 100%); }
  .rt { position: absolute; left: 50%; top: 1392px; padding: 11px 32px 16px; border-radius: 22px; background: rgba(9,14,27,.93); border: 4px solid #e2e8f0;
    color: #fff; font-size: 72px; line-height: 1.12; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums; box-shadow: 0 12px 44px rgba(0,0,0,.5); text-align: center; }
  .rt.p { font-size: 56px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #ef4444; background: rgba(52,7,10,.95); } .rt.verde { border-color: #4ade80; }
  .rt .am { color: #ffcf5a; } .rt .ro { color: #ff8379; } .rt .ve { color: #6ef0a0; }
  .nota { position: absolute; left: 50%; top: 1500px; font: 700 32px/1.32 ${MONO}; color: #e3e9f5; background: rgba(7,11,22,.88); border-radius: 12px; padding: 8px 18px; opacity: 0; text-align: center; white-space: nowrap; }
  .bo { position: absolute; left: 50%; top: 600px; padding: 14px 38px 20px; border-radius: 46px; background: #fffdf6; border: 7px solid #1b1430; color: #1b1430; font-size: 74px; line-height: 1.08; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; text-align: center; box-shadow: 0 12px 40px rgba(0,0,0,.35); }
  .bo:before { content: ''; position: absolute; left: var(--c, 50%); bottom: -47px; border: 23px solid transparent; border-top-color: #1b1430; } .bo:after { content: ''; position: absolute; left: calc(var(--c, 50%) + 8px); bottom: -28px; border: 15px solid transparent; border-top-color: #fffdf6; } .bo.yo { background: #ffd33d; } .bo.yo:after { border-top-color: #ffd33d; } .bo .ro { color: #c9152c; }
`;
const nota = (txt, st) => `<div class="nota" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`, rt = (cls, txt, st) => `<div class="rt ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`, bo = (cls, txt, st) => `<div class="bo ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;

const ESCENAS = [
  // 0 · Se cae del 5 al 0; tres mazazos lo suben al 3
  { html: () => nota('Tribunal Supremo,<br>sentencia 152/2024', 'top:1562px'), anim: function (s, e, el) { const q = T0(e); ver(el.querySelector('.nota'), s, q.h3 + 0.22); } },
  // 1 · Insiste el del bajo: del 3 al 0
  { html: () => '' },
  // 2 · La ley, y abajo, el garaje
  { html: () => bo('', '¿NOSOTROS TAMBIÉN?', 'left:44%;top:1052px;font-size:62px;--c:30%') + bo('yo', 'TAMBIÉN.', 'left:70%;top:470px;font-size:80px;--c:18%'), anim: function (s, e, el) { const q = T2(e), b = el.querySelectorAll('.bo'); ver(b[0], s, q.tQ, q.tT + 0.02); ver(b[1], s, q.tT + 0.04, q.z1 + 0.5); } },
  // 3 · Las dos salidas
  { html: () => '' },
  // 4 · La trampa y la tabla para la captura
  { html: () => nota('Lo dice el Supremo: 381/2018,<br>276/2021 y 152/2024', 'top:1590px'), anim: function (s, e, el) { const q = T4(e); ver(el.querySelector('.nota'), s, q.tI + 0.5, q.tB - 0.04); } },
  // 5 · El grupo echa humo; antifaz; y otra nota
  { html: () => rt('roja', '<span class="ro">214</span> MENSAJES NUEVOS', 'top:1470px;font-size:64px'), anim: function (s, e, el) { el.style.opacity = 1; const q = T5(e); ver(el.querySelector('.rt'), s, q.tM + 0.68, q.tS + 0.12); } }
];

// ——— instantes de cada escena: los usan la animación (en la página) y los sonidos (aquí) ———
const TIEMPOS = `
const X4 = 2.75;   // cola de la escena 4 dentro de la 5: la tabla para la captura (la voz espera)
const T0 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { c0: 0.3, c1: 0.98, m1: 0.66, m2: 0.99, tP: R[1].ini - 0.12, h1: R[2].ini - 0.02, h2: R[3].ini + 0.0, h3: R[4].ini - 0.02, p1: M[4] + 0.04, p2: R[5].ini + 0.02, p3: R[5].ini + 0.42 }; };
const T1 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { r0: 0.22, su: 0.62, tU: M[0] - 0.16, tC: M[0] + 0.06, c0: R[0].ini + 0.24, c1: R[0].ini + 0.72 }; };
const T2 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { tL: R[0].ini - 0.02, s1: M[0] + 0.5, s2: M[1], s3: M[1] + 0.62, s4: M[2] + 0.04, s5: M[2] + 0.62, tG: M[3] - 0.08, tD: M[3] + 0.32, f1: M[3] + 0.62, tQ: M[3] + 0.78, tT: M[4] + 0.36, z1: M[4] + 0.78, z2: M[4] + 1.0, z3: M[4] + 1.2 }; };
const T3 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { ar: 0.42, a1: M[0] - 0.06, r1: M[0] + 0.12, l1: R[1].ini, a2: M[1] - 0.06, r2: M[1] + 0.1, l2: R[2].ini, d0: M[1] + 0.3 }; };
const T4 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { ar: 0.34, o1: 0.42, tP: M[0] - 0.07, tW: R[1].ini - 0.04, tT: M[1] - 0.1, tI: R[2].ini - 0.02, tA: M[2] - 0.06, tI2: M[2] + 0.04, tB: R[3].ini + 0.42 }; };
const T5 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, f = e.seg[0].ini + e.seg[0].dur; return { D, tM: X4, tS: M[0] - 0.12, an: M[0] + 0.12, ta: M[0] + 0.46, tZ: f + 0.16, tH: D - 1.02, tN: D - 0.62 }; };
`;
const TI = new Function(TIEMPOS + 'return { X4, T0, T1, T2, T3, T4, T5 };')();

// ——— ayudas de la página ———
const POSES = `
const LIENZO = document.getElementById('c3d'), borra = (h, v) => { const a = Math.round(h || 0), b = Math.round(v || 0), f = document.getElementById('bar-f'); if (a < 2 && b < 2) { if (LIENZO.style.filter) LIENZO.style.filter = ''; return; } f.setAttribute('stdDeviation', a + ' ' + b); LIENZO.style.filter = 'url(#bar)'; };
const pico = (s, t0, d) => Math.max(0, 1 - Math.abs(s - t0) / d), une = Object.assign, mix = (a, b, u) => { const m = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k], y = b[k]; m[k] = Array.isArray(x) && Array.isArray(y) ? mezcla(x, y, u) : typeof x === 'number' || typeof y === 'number' ? lerp(x == null ? (W3.K.DEF[k] || 0) : x, y == null ? (W3.K.DEF[k] || 0) : y, u) : x === undefined ? y : y === undefined ? x : u < 0.5 ? x : y; } return m; };
const AMAR = [W3.X.pulido(0xffb300, { roughness: 0.3, envMapIntensity: 0.4, emissive: 0xd98400, emissiveIntensity: 0.62 })], ROJV = [W3.X.pulido(0xff4a3a, { roughness: 0.3, envMapIntensity: 0.4, emissive: 0xd81a10, emissiveIntensity: 0.62 })], VERDV = [W3.X.pulido(0x22c964, { roughness: 0.3, envMapIntensity: 0.4, emissive: 0x0f9a48, emissiveIntensity: 0.62 })], TINTA = new W3.X.T.MeshBasicMaterial({ color: 0x1a1430 });
const MUDAS = new Set(), muda = (m) => { if (!MUDAS.has(m)) W3.S.traverse(o => { if (o.isMesh && o.material === m) { o.castShadow = false; MUDAS.add(m); } }); };
const golpeT = (k, txt, s, t0, o, w, n) => { if (s < t0 - 0.13) return; W3.X.cae(k, txt, s, t0, o); const N = n || 12; for (let i = 0; i < N; i++) { const a = i / N * 6.2832; W3.X.cae(k + 'o' + i, txt, s, t0, Object.assign({}, o, { px: o.px + w * Math.cos(a), py: o.py + w * Math.sin(a), d: o.d + 0.035, mat: TINTA })); } muda(TINTA); if (o.mat) muda(o.mat); };
// el piso de la frente sale de la altura de verdad: así el recorrido cuadra siempre
const YP = W3.ASC.Y, FHH = W3.ASC.FH, PISO = (y, tope) => { const p = Math.max(-1, Math.min(tope == null ? 6 : tope, Math.round(y / FHH))); return p === 6 ? 'ÁT' : String(p); };
// caras del ascensor
const PENA = { hh: 0.3, abre: 0.94, my: -0.25, pup: 1.2, cejaT: -0.85, cejaA: 0.6, cs: -1, ab: 0.1, tem: 1, rubor: 0.5 }, PAVOR = { abre: 1.3, ojoG: 1.12, pup: 0.55, cejaA: 1.5, cejaT: -0.5, cs: -0.15, hh: 0.4, ab: 0.72, tem: 0.4 }, DIGNO = { abre: 0.72, cejaA: 0.9, cejaD: 0.05, cs: 0.55, hh: 0.26, my: -0.25, rubor: 0.7 }, PUCHERO = { abre: 0.7, my: -0.5, cejaT: -0.8, cejaA: 0.4, cs: -0.85, hh: 0.24, ab: 0.3, tem: 0.7 }, ASOMBRO = { abre: 1.25, ojoG: 1.06, cejaA: 1.4, cs: 0.25, hh: 0.3, ab: 0.28 };
const CARA0 = une({}, PENA, { nota: 1, mi: [0.72, 0.38, 0.5], md: [-0.72, 0.38, 0.5], di: [0, -1, 0.2], dd: [0, -1, 0.2], pi: [-1, 0, 0], pd: [1, 0, 0], fi: 0.3, fd: 0.3 }), CAMC = (y) => [[0, y + 1.44, 3.46], [0, y + 1.24, 0]];
const RAYAS = W3.K.nube(60, new W3.X.T.BoxGeometry(0.018, 1, 0.018), new W3.X.T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, toneMapped: false, depthWrite: false }), false);
const rayas3 = (s, y, sg, f) => { for (let i = 0; i < 34; i++) { const x = (W3.K.rd(i, 1) < 0.5 ? -1 : 1) * (0.72 + 0.5 * W3.K.rd(i, 2)), v = 9 + 6 * W3.K.rd(i, 3), yy = ((s * v * sg + 7 * W3.K.rd(i, 4)) % 7 + 7) % 7 - 3.2; W3.K.mete(RAYAS, x, y + 1 + yy, 0.95 + 0.5 * W3.K.rd(i, 5), { sy: f * (0.7 + 0.9 * W3.K.rd(i, 6)), esc: 1 }); } };
const lagrimas = (s, t0, t1, A, K, k) => { [['oi', -1], ['od', 1]].forEach(([q, g], i) => { const P = A.ASC.en(q); K.chorro(K.AGU, s, t0, t1, { P: [P[0] + g * 0.05, P[1], P[2]], V: [g * 0.75, 1.5, 0.5], aV: [0.25, 0.35, 0.2], g: 6.5, n: 15, dura: 0.75, esc: 2.0 * (k || 1), sem: i }); }); };
const frenazo = (z) => (z < 0 ? { y: 0, ap: 1.04 } : { y: 0.5 * Math.abs(Math.sin(z * 8.6)) * Math.exp(-z * 4.4), ap: 1 - 0.3 * Math.exp(-z * 9) * Math.cos(z * 27) });
`;

// 0 · Gancho: 0,00 el ascensor llora con una nota en la frente · 0,30 se cae: 5, 4, 3, 2, 1, 0 · 0,98 frenazo: ¿EL BAJO PAGA EL ASCENSOR? · 1,8 la puerta del bajo saca el cartel · 3,2, 4,0 y 4,8: juzgado, Audiencia y Supremo, ¡PUM!, un piso por mazazo · SÍ, SÍ y SÍ
const E0 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { c0, c1, m1, m2, tP, h1, h2, h3, p1, p2, p3 } = T0(e), D = e.fin - e.ini - 0.3, HH = [h1, h2, h3];
  // altura de la cabina: arriba del todo, caída, rebote y un piso por mazazo
  const u = tramo(s, c0, c1), fr = frenazo(s - c1), sub = HH.reduce((a, h) => a + FHH * suave(tramo(s, h, h + 0.27)) + 0.2 * Math.sin(PI * tramo(s, h + 0.2, h + 0.52)), 0), subC = HH.reduce((a, h) => a + FHH * suave(tramo(s, h + 0.01, h + 0.31)), 0), y = s < c1 ? YP(6) * (1 - Math.pow(u, 1.7)) : fr.y + sub, yC = s < c1 ? y : subC, cae_ = s > c0 && s < c1, z = s - c1;
  A.edificio({ y: yC, x: s > tP && s < h1 ? -0.4 : 0 }); const pu = HH.findIndex(h => s >= h && s < h + 0.55), zh = pu >= 0 ? s - HH[pu] : 9, gol = Math.exp(-zh * 8);
  // la cara
  const dig = suave(tramo(s, h3 + 0.3, h3 + 0.7)), se = suave(tramo(s, p1, p1 + 0.25)); let P;
  if (s < c0) P = une({}, CARA0, { ab: 0.1 + 0.05 * Math.sin(s * 40) }); else if (s < c1 + 0.05) P = une({}, PAVOR, { nota: 1, notaU: suave(tramo(s, c0, c0 + 0.12)), my: 0.5, mi: [0.66, 1.98, 0.42], md: [-0.66, 1.98, 0.42], di: [0.2, 1, 0.1], dd: [-0.2, 1, 0.1], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0, Lb: 1.2 }); else if (s < h1 - 0.02) P = une({}, PENA, { nota: 1, notaU: 1 - suave(tramo(s, c1 + 0.12, c1 + 0.3)), mx: s > tP ? -0.9 : 0.5 * Math.sin(z * 9) * Math.exp(-z * 2), my: s > tP ? 0.1 : -0.2, ab: 0.22 + 0.14 * Math.sin(s * 17), cs: -0.95 }); else if (zh < 0.34) P = une({}, PAVOR, { my: 0.6, pup: 0.75, cs: 0.1, ab: 0.45, tem: 0 }); else if (dig > 0.02) P = mix(ASOMBRO, DIGNO, dig); else P = une({}, ASOMBRO, { ab: 0.22, cs: pu >= 1 ? 0.35 : 0.05, tem: 0.2, my: 0.2 });
  if (s > h1) { P.nota = s < h1 + 0.5 ? 1 : 0; P.notaU = tramo(s, h1, h1 + 0.1); }
  if (se > 0.02) P = une(P, { mi: [0.2, 0.36 + 0.015 * Math.sin(s * 24), 0.68], md: [-0.2, 0.36 - 0.015 * Math.sin(s * 24), 0.68], di: [-0.9, 0.3, 0], dd: [0.9, 0.3, 0], pi: [0, 0, -1], pd: [0, 0, -1], fi: 0.6, fd: 0.6, ab: 0, lado: 0.02 * Math.sin(s * 5) });
  A.ascensor(une({ t, y, piso: s < c0 + 0.05 ? '5' : PISO(y, 5), fle: cae_ ? -1 : pu >= 0 && zh < 0.4 ? 1 : 0, aplasta: s < c1 ? 1 + 0.05 * u : z < 1 ? fr.ap : 1 + 0.14 * gol * Math.cos(zh * 26) }, P));
  if (cae_) { rayas3(s, y, 1, u); } if (s < c0) lagrimas(s + 1, 0.4, 2, A, K, 0.8); else if (s > c1 + 0.2 && s < h1 + 0.1) lagrimas(s, c1 + 0.25, h1 - 0.1, A, K, 1);
  if (s >= c1) { F.humo(s, c1, [-0.5, 0.05, 0.7], 0.7, 14); F.humo(s, c1 + 0.02, [0.5, 0.05, 0.7], 0.7, 14); X.onda(0, s, c1, 0, 0.03, 0.5, 1.6, 0xffffff); }
  // la puerta del bajo y su cartel
  const ri = rebote(tramo(s, tP, tP + 0.2)), ca = rebote(tramo(s, tP + 0.14, tP + 0.38)); A.bajo({ x: -1.52, z: 0.15, rendija: 0.34 * ri * (1 - 0.9 * suave(tramo(s, h2, h2 + 0.3))), mx: 0.75, my: -0.05, cejaT: 0.55, abre: 0.85 * K.parpadea(s, 0.8) }); if (ca > 0.02 && s < h1 + 0.6) A.cartel({ x: lerp(-1.35, -0.86, ca), y: 1.22 + 0.05 * Math.sin(s * 15), z: 1.05, rz: 0.1 * Math.sin(s * 15), esc: 0.74 * Math.max(0.05, ca), palo: 0.95 });
  // el mazo: sube desde abajo y a la derecha
  HH.forEach((h, i) => { if (s < h - 0.34 || s > h + 0.34) return; const g = s < h ? 0.85 * (1 - Math.pow(tramo(s, h - 0.3, h), 2.2)) : -0.12 * Math.sin(PI * tramo(s, h, h + 0.1)) + 0.9 * suave(tramo(s, h + 0.1, h + 0.34)), yb = i ? FHH * i - 0.42 : 0.3, L = 2.45; A.mazo({ x: 2.5 - L * Math.cos(g), y: yb - L * Math.sin(g), z: i ? 0.98 : 1.25, rz: g }); if (!i && s > h - 0.24) F.humo(s, h - 0.24, [0.9, 0.05, 1.3], 0.6, 12); });
  HH.forEach((h, i) => F.golpe(i, s, h, [0.05, FHH * i + 0.12, 1.35], 0.5));
  camara(W, via(s, [[0, ...CAMC(yC)], [c0, ...CAMC(yC).map((q, i) => (i ? q : [0, q[1], 3.24])), 'r'], [c0 + 0.2, [0, yC + 1.75, 5.7], [0, yC + 0.95, 0], 'g'], [c1, [0, yC + 1.7, 5.5], [0, yC + 0.95, 0], 'r'], [tP - 0.1, [0, yC + 1.6, 4.8], [0, yC + 1.0, 0], 'r'], [tP + 0.18, [-0.6, yC + 1.65, 6.0], [-0.6, yC + 1.14, 0], 'g'], [h1 - 0.16, [-0.58, yC + 1.6, 5.7], [-0.56, yC + 1.12, 0], 'r'], [h1 + 0.12, [0, yC + 1.6, 5.6], [0, yC + 1.02, 0], 'g'], [h3, [0, yC + 1.6, 5.4], [0, yC + 1.02, 0], 'r'], [p1 + 0.1, [0, yC + 1.5, 4.8], [0, yC + 1.04, 0], 's'], [D + 0.3, [0, yC + 1.46, 4.45], [0, yC + 1.06, 0], 'r']]), sacude(s, [[c1, 0.12], [m2, 0.04], [h1, 0.09], [h2, 0.09], [h3, 0.12], [p1, 0.03], [p2, 0.03], [p3, 0.05]]));
  if (s < tP + 0.72) { golpeT('q1', '¿EL  BAJO  PAGA', s, m1, { px: 540, py: 1424, d: 1.5, alto: 132, max: 930, rz: 0.012, mat: AMAR[0] }, 11, 12); golpeT('q2', 'EL  ASCENSOR?', s, m2, { px: 540, py: 1572, d: 1.48, alto: 132, max: 930, rz: 0.012, mat: AMAR[0] }, 11, 12); }
  [['j1', 'JUZGADO:  SÍ', h1, h2], ['j2', 'AUDIENCIA:  SÍ', h2, h3], ['j3', 'SUPREMO:  SÍ', h3, p1 - 0.05]].forEach(([k, w, a, b]) => { if (s < b - 0.13) golpeT(k, w, s, a + 0.02, { px: 540, py: 1458, d: 1.5, alto: 150, max: 960, rz: 0.012, mat: VERDV[0] }, 12, 12); });
  [[p1, 206, 0.06], [p2, 540, -0.02], [p3, 874, -0.07]].forEach(([a, x, r], i) => golpeT('s' + i, 'SÍ', s, a, { px: x, py: 1440, d: 1.5, alto: 200, max: 262, rz: r, mat: VERDV[0] }, 13, 12));
};

// 1 · La puerta del bajo insiste: el cartel sube, piso a piso, hasta el tercero… y el ascensor se hunde: 3, 2, 1, 0
const E1 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { r0, su, tU, tC, c0, c1 } = T1(e), D = e.fin - e.ini - 0.3; borra(0, 70 * pico(s, tU, 0.05));
  if (s < tU) {   // ——— la rendija
    A.edificio({ y: 0, x: -1.2 }); const ri = rebote(tramo(s, r0, r0 + 0.2)), ca = suave(tramo(s, r0 + 0.12, r0 + 0.34)), al = Math.pow(tramo(s, su, tU + 0.05), 1.6) * 6.5; A.bajo({ x: -1.52, z: 0.15, rendija: 0.36 * ri, mx: 0.6, my: 0.9 * tramo(s, su, su + 0.2), cejaT: 0.5, cejaA: 0.4 + 0.6 * tramo(s, su, su + 0.2), abre: 0.9 * K.parpadea(s, 1.4), aplasta: 1 + 0.02 * Math.sin(s * 30) * ri });
    if (ca > 0.02) A.cartel({ x: lerp(-1.4, -0.92, ca), y: 1.2 + al, z: 1.0, rz: 0.08 * Math.sin(s * 22), esc: 0.8 * Math.max(0.05, ca), palo: 0.9 + al / 0.8 }); if (al > 0.05) F.humo(s, su, [-0.95, 0.9, 1.0], 0.3, 8);
    camara(W, via(s, [[0, [-1.0, 1.5, 3.9], [-1.18, 1.18, 0]], [su, [-1.02, 1.48, 3.6], [-1.18, 1.2, 0], 'r'], [tU, [-1.0, 1.62, 3.7], [-1.14, 1.6, 0], 's']]), sacude(s, [[r0, 0.02]])); return;
  }
  // ——— en el tercero
  const u = tramo(s, c0, c1), fr = frenazo(s - c1), y = s < c1 ? YP(3) * (1 - Math.pow(u, 1.6)) : fr.y, cae_ = s > c0 && s < c1, ve = s > tC + 0.1, sc = rebote(tramo(s, tC - 0.04, tC + 0.18)); A.edificio({ y });
  const P = s < tC + 0.06 ? une({}, DIGNO, { mx: 0.1, mi: [0.5, 0.98, 0.7], di: [-0.3, 0.9, 0.2], pi: [0, 0, -1], fi: [0.4, 0.2, 0.6, 0.7] }) : s < c0 ? une({}, PENA, { mx: -0.7, my: -0.05, abre: 1.15, ab: 0.16, cs: lerp(0.3, -0.9, suave(tramo(s, tC + 0.06, c0))) }) : s < c1 + 0.04 ? une({}, PAVOR, { my: 0.5, mi: [0.66, 1.98, 0.42], md: [-0.66, 1.98, 0.42], di: [0.2, 1, 0.1], dd: [-0.2, 1, 0.1], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0, Lb: 1.2 }) : une({}, PUCHERO, {});
  A.ascensor(une({ t, y, piso: PISO(y, 5), fle: cae_ ? -1 : 0, aplasta: s < c1 ? 1 + 0.04 * u : fr.ap }, P)); if (sc > 0.02 && y > 2.4) A.cartel({ x: -0.44, y: YP(3) + lerp(-1.2, 0.98, sc), z: 1.05, rz: 0.12 * Math.sin(s * 16), esc: 0.82, palo: 9 }); void ve;
  if (cae_) rayas3(s, y, 1, u); if (s >= c1) { F.humo(s, c1, [-0.5, 0.05, 0.7], 0.7, 14); F.humo(s, c1 + 0.02, [0.5, 0.05, 0.7], 0.7, 14); lagrimas(s, c1 + 0.12, 9, A, K, 1); }
  camara(W, via(s, [[tU, [0, y + 1.5, 4.5], [0, y + 1.0, 0]], [c0, [0, y + 1.45, 4.1], [0, y + 1.02, 0], 'r'], [c0 + 0.16, [0, y + 1.7, 5.4], [0, y + 0.9, 0], 'g'], [c1 + 0.1, [0, y + 1.6, 5.0], [0, y + 0.95, 0], 'r'], [D + 0.3, [0, y + 1.42, 4.0], [0, y + 1.0, 0], 'r']]), sacude(s, [[tC + 0.1, 0.03], [c1, 0.11]]));
};

// 2 · El libro de la ley: «SIN QUE LA NO UTILIZACIÓN DE UN SERVICIO EXIMA…» · y al garaje, a dar la noticia: «¿NOSOTROS TAMBIÉN?» «TAMBIÉN.»
const E2 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { tL, s1, s2, s3, s4, s5, tG, tD, f1, tQ, tT, z1, z2, z3 } = T2(e), D = e.fin - e.ini - 0.3; borra(0, 80 * pico(s, tG, 0.05));
  if (s < tG) {   // ——— habla la ley
    A.edificio({ y: 0 }); const z = s - tL, ca = Math.pow(tramo(s, tL - 0.26, tL), 2), im = z > 0 ? Math.exp(-z * 7) * Math.cos(z * 26) : 0, su = 0.25 * tramo(s, s1, s1 + 0.62) + 0.25 * tramo(s, s2 - 0.12, s2 + 0.42) + 0.25 * tramo(s, s3 - 0.08, s3 + 0.5) + 0.25 * tramo(s, s4, s5), or = suave(tramo(s, s4, s5));
    const P = z < 0 ? une({}, PUCHERO, { my: 0.7 * ca, abre: lerp(0.7, 1.2, ca) }) : une({}, mix(ASOMBRO, DIGNO, or), { my: lerp(-0.55, -0.2, or), mx: 0.5 * Math.sin(s * 3.4) * (1 - or), cejaA: 1.1, ab: 0 }); A.ascensor(une({ t, y: 0.05 * Math.max(0, im), piso: '0', aplasta: 1 - 0.05 * im, md: [-0.62, 0.62, 0.86], mi: [0.62, 0.62, 0.86], di: [0.1, 1, 0], dd: [-0.1, 1, 0], pi: [-0.3, 0, 1], pd: [0.3, 0, 1], fi: 0.5, fd: 0.5 }, P));
    if (s > tL - 0.26) A.libro({ x: 0, y: lerp(3.4, 0.56, ca) + 0.04 * im, z: 1.02, rx: -0.1 + 0.05 * im, esc: 0.86, sub: su }); if (s > s1 - 0.3) { const en = suave(tramo(s, s1 - 0.3, s1 - 0.02)), sa = suave(tramo(s, s5 + 0.08, s5 + 0.3)), B = A.LIB.en(A.LIB.punta(Math.min(0.9999, su))); A.rotulador({ x: lerp(1.5, B[0], en) + 1.4 * sa, y: lerp(0.3, B[1], en) - 0.4 * sa, z: B[2] + 0.5 * (1 - en) + 0.4 * sa, rz: -2.05 + 0.05 * Math.sin(s * 28), rx: -0.75, esc: 0.85 }); }
    if (z > 0) { F.humo(s, tL, [-0.6, 0.02, 1.0], 0.6, 12); F.humo(s, tL, [0.6, 0.02, 1.0], 0.6, 12); }
    camara(W, via(s, [[0, [0, 1.45, 4.3], [0, 1.02, 0]], [tL, [0, 1.42, 4.1], [0, 1.02, 0], 'r'], [tL + 0.2, [0, 1.42, 4.35], [0, 1.0, 0], 'g'], [s1, [0, 1.36, 4.05], [0, 0.98, 0], 'r'], [s4, [0, 1.3, 3.75], [0, 0.94, 0], 'r'], [tG, [0, 1.3, 3.85], [0, 1.0, 0], 'r']]), sacude(s, [[tL, 0.07]])); return;
  }
  // ——— el garaje
  const ll = tramo(s, tG - 0.05, tG + 0.4), y = 2.0 * Math.pow(1 - ll, 2), lz = s < tD ? 0.25 : s < z3 + 0.1 ? 1 : 1 - 0.75 * suave(tramo(s, z3 + 0.05, z3 + 0.25)); A.garaje({ luz: lz });
  const di = s > tT - 0.04, P = di ? une({}, DIGNO, { my: -0.7, cs: 0.5, ab: s < tT + 0.4 ? 0.2 + 0.2 * Math.abs(Math.sin((s - tT) * 16)) : 0, cejaA: 1 }) : une({}, DIGNO, { my: -0.7, mx: 0.3 * Math.sin(s * 5), ab: s > tD - 0.1 && s < tD + 0.3 ? 0.4 : 0.1, cs: 0.2 }); A.ascensor(une({ t, x: 0, y, z: -2.3, esc: 1.0, piso: y > 1.0 ? '0' : '-1', fle: ll < 1 ? -1 : 0, aplasta: 1 + (di ? 0.05 * Math.sin((s - tT) * 22) * Math.exp(-(s - tT) * 5) : 0) }, P));
  const Z = [z1, z2, z3], SI = [[-0.6, 0.75, 0, 0.88], [0.62, 0.75, 1, 0.88], [0.02, 2.1, 2, 0.52]]; SI.forEach(([x, z, i, k]) => { const de = s > f1 + 0.1 * i, ab = de ? (s < Z[i] ? rebote(tramo(s, f1 + 0.1 * i, f1 + 0.1 * i + 0.2)) : 1 - tramo(s, Z[i], Z[i] + 0.14)) : 0, a = i === 0 ? [0, 0.66 * ab] : [0.66 * ab, 0], sp = s > Z[i] ? Math.exp(-(s - Z[i]) * 6) * Math.sin((s - Z[i]) * 26) : de ? 0.4 * Math.exp(-(s - f1) * 6) * Math.sin((s - f1) * 26) : 0; A.coche(i, { x, z, esc: k, t, ry: x < -0.1 ? 0.12 : x > 0.1 ? -0.12 : 0, faro: a, my: 0.7, mx: x < -0.1 ? 0.5 : x > 0.1 ? -0.5 : 0, aplasta: 1 - 0.07 * sp + 0.012 * Math.sin(s * 2.4 + i), bw: i === 0 && s > tQ && s < tT ? 0.08 : 0.07, bd: i === 0 && s > tQ && s < tQ + 0.7 ? 0.02 + 0.03 * Math.abs(Math.sin(s * 15)) : 0.005 + (de ? 0 : 0.01 * Math.abs(Math.sin(s * 2.4 + i))) }); if (s > Z[i]) F.humo(s, Z[i], [x, 0.75 * k + 0.2, z + 0.2], 0.3 * k, 7); });
  if (s < f1) [0, 1, 2].forEach(i => { const u = (s * 0.7 + i / 3) % 1; Q.suelta('Z', '#c9d6ff', { x: [-0.75, 0.8, 0.1][i] + 0.15 * u, y: [1.25, 1.25, 0.95][i] + 0.4 * u, z: 1.1, esc: 0.34 + 0.14 * u, rz: 0.2 * Math.sin(u * 7), op: Math.sin(PI * u) }); });
  camara(W, via(s, [[tG, [0, 2.4, 6.0], [0, 1.15, -0.6]], [tQ, [-0.06, 2.3, 5.6], [-0.04, 1.12, -0.6], 'r'], [tT, [-0.04, 2.25, 5.4], [-0.02, 1.12, -0.6], 'r'], [tT + 0.15, [0, 2.2, 5.1], [0, 1.18, -0.6], 'g'], [D + 0.3, [0, 2.2, 5.2], [0, 1.12, -0.6], 'r']]), sacude(s, [[tD, 0.02], [tT, 0.03]]));
};

// 3 · Las dos salidas: el rollo de estatutos, con polvo y lazo; las manos de la junta… y la puerta del bajo, bailando
const E3 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { ar, a1, r1, l1, a2, r2, l2, d0 } = T3(e), D = e.fin - e.ini - 0.3, u = 1 - Math.pow(1 - tramo(s, -0.05, ar), 3), hv = -1.5 + 3 * u, YS = 1.96, A1 = rebote(tramo(s, a1, a1 + 0.24)), A2 = rebote(tramo(s, a2, a2 + 0.24)), g = (h) => (s >= h ? Math.exp(-(s - h) * 6) * Math.sin((s - h) * 26) : 0);
  A.salidas({ a: [A1, A2], salta: [g(l1), g(l2)] }); const dentro = suave(tramo(s, D - 0.42, D + 0.1));
  A.ascensor(une({ t, x: 0, y: YS + 1.3 * (u - 1) * 1.1, z: -0.3, esc: 0.68, piso: hv < -0.5 ? '-1' : hv < 0.5 ? '0' : hv < 1.4 ? '1' : '2', fle: u < 0.98 ? 1 : 0, cs: s > d0 ? 0.35 : 0.1, ab: s > d0 + 0.3 ? 0.18 : 0, my: s < ar ? 0.3 : -0.75, mx: s < a1 ? 0.5 * Math.sin(s * 6) : s < a2 ? -0.6 : 0.55, abre: 1.05 * K.parpadea(s, 0.5), cejaA: 1.2, cejaD: 0.05, rubor: 0.6 }, {}));
  // el rollo, desde el fondo del armario
  if (s > r1) { const v = tramo(s, r1, r1 + 0.42), z = s - r1; A.rollo({ x: -0.62, y: 0.5 + 0.42 * Math.sin(PI * v), z: lerp(-0.5, 0.42, v), esc: 0.88 * Math.min(1, 0.3 + v), rz: 0.12 * Math.sin(s * 7), abre: z < 0.5 ? 0.35 : 1, mx: 0.2, bw: 0.06, bd: s > l1 && s < l1 + 0.5 ? 0.012 + 0.02 * Math.abs(Math.sin(s * 17)) : 0.006, bu: 0.004, cejaA: 0.8, aplasta: 1 - 0.14 * Math.exp(-Math.max(0, z - 0.42) * 8) * Math.cos((z - 0.42) * 26) * (z > 0.42 ? 1 : 0) }); [0, 0.14, 0.3, 0.5].forEach((q, i) => F.humo(s, r1 + q, [-0.62 + 0.15 * (i % 2 ? 1 : -1), 0.6, 0.3], 0.5, 10)); }
  // la junta: manos a favor
  [[0.42, 0.0, 0], [0.64, 0.1, 1], [0.84, 0.2, 2]].forEach(([x, q, i]) => { const v = rebote(tramo(s, r2 + q, r2 + q + 0.2)), ap = 1 - dentro; if (v < 0.02) return; C.manos(i, [x, -0.1, -0.1], [x + 0.02 * Math.sin(s * 9 + i), lerp(0.1, 0.98 + 0.05 * i, v) * ap + 0.1 * (1 - ap), 0.02], { di: [0.1 * Math.sin(s * 8 + i), 1, 0], pi: [0, 0, 1], fi: 0, codo: [0.4, 0, -1] }); });
  // la puerta del bajo pasa bailando
  if (s > d0) { const v = tramo(s, d0, D + 0.02), sa = Math.abs(Math.sin(v * PI * 3)), xz = via(v, [[0, [-1.5, 0, 2.2], [0, 0, 0]], [0.45, [-0.2, 0, 1.6], [0, 0, 0]], [0.8, [0.66, 0, 1.0], [0, 0, 0]], [1, [0.66, 0, -0.1], [0, 0, 0]]])[0]; A.bajo({ suelta: 1, x: xz[0], y: 0.2 * sa, z: xz[2], esc: 0.52, lado: 0.26 * Math.cos(v * PI * 3), giro: 0.5 * Math.sin(v * PI * 3), feliz: 1, cejaA: 1.2, aplasta: 1 + 0.12 * (sa - 0.5) }); ['♪', '♫'].forEach((n, i) => { const w = (s * 1.3 + i * 0.5) % 1; Q.suelta(n, i ? '#7a3fa8' : '#d8202f', { x: xz[0] + (i ? 0.4 : -0.4) + 0.1 * w, y: 1.05 + 0.4 * w, z: xz[2] + 0.2, esc: 0.3 * Math.sin(PI * w) + 0.001, rz: 0.4 * Math.sin(w * 8) }); }); }
  camara(W, via(s, [[0, [0, 2.2, 5.9], [0, 2.05, 0]], [a1, [0, 2.15, 5.7], [0, 2.0, 0], 'r'], [a1 + 0.3, [-0.04, 2.12, 5.55], [-0.03, 1.95, 0], 'g'], [a2, [-0.03, 2.12, 5.5], [-0.02, 1.94, 0], 'r'], [a2 + 0.3, [0.04, 2.12, 5.5], [0.03, 1.94, 0], 'g'], [D + 0.3, [0.03, 2.1, 5.35], [0.02, 1.92, 0], 'r']]), sacude(s, [[l1, 0.025], [l2, 0.025]]));
};

// 4 · La trampa: un ojo enorme tras la lupa · «mantenimiento» en la letra pequeña · la trampilla: LA INSTALACIÓN, TAMBIÉN LA PAGA · y la tabla para la captura
const TABLA = function (t, s, tB, F, C, A) { C.plato('verde'); const u = rebote(tramo(s, tB, tB + 0.3)); A.tabla({ x: 0, y: lerp(-0.9, 1.12, u), z: 0, rz: 0.004 * Math.sin(s * 2), esc: 0.9 }); };
const E4 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { ar, o1, tP, tW, tT, tI, tA, tI2, tB } = T4(e), D = e.fin - e.ini - 0.3 + X4; borra(95 * Math.max(pico(s, tP, 0.05), pico(s, tT, 0.05), pico(s, tB, 0.05)), 0);
  if (s >= tB) { camara(W, via(s, [[tB, [0, 1.3, 3.34], [0, 1.24, 0]], [D, [0, 1.3, 3.2], [0, 1.24, 0], 'r']])); TABLA(t, s, tB, F, C, A); return; }
  if (s < tP) {   // ——— cuarto piso, con la lupa
    const u = 1 - Math.pow(1 - tramo(s, -0.05, ar), 3), y = lerp(YP(2), YP(4), u), z = s - ar, oj = rebote(tramo(s, o1, o1 + 0.2)); A.edificio({ y }); const L = [lerp(0.95, 0.29, oj), y + lerp(0.5, 1.2, oj), 0.98]; A.ascensor(une({ t, y, piso: PISO(y, 5), fle: u < 0.98 ? 1 : 0, aplasta: z > 0 ? 1 + 0.08 * Math.exp(-z * 7) * Math.sin(z * 28) : 1.03, mundo: s > o1 - 0.05 ? 1 : 0, mi: s > o1 - 0.05 ? [Math.min(0.8, L[0] + 0.3), L[1] - 0.66, 1.0] : [0.72, 0.38, 0.5], di: s > o1 - 0.05 ? [-0.5, 0.8, 0.1] : [0, -1, 0.2], pi: s > o1 - 0.05 ? [-0.4, 0, -1] : [-1, 0, 0], fi: s > o1 - 0.05 ? 0.75 : 0.3, mx: 0.5 * Math.sin(s * 5), my: 0, abre: 0.62, cejaA: 0.6, cejaT: 0.35, cs: 0.05, hh: 0.2, ab: 0 }, {})); if (s > o1 - 0.05) A.lupa({ x: L[0], y: L[1], z: L[2], rz: -0.35 + 1.4 * 0.0, esc: 0.92, ojo: { abre: 1.15 * K.parpadea(s, 1.55), mx: 0.6 * Math.sin(s * 5), my: -0.1, pup: 0.95 } });
    camara(W, via(s, [[0, [0, y + 1.5, 4.9], [0, y + 1.02, 0]], [ar, [0, y + 1.45, 4.4], [0, y + 1.02, 0], 'r'], [tP, [0.05, y + 1.36, 3.6], [0.06, y + 1.08, 0], 'r']]), sacude(s, [[ar, 0.02]])); return;
  }
  if (s < tT) {   // ——— la letra pequeña
    C.plato('ciruela'); A.papel({ x: 0, y: 1.12, z: 0, rx: -0.08, rz: 0.02 }); const v = suave(tramo(s, tP + 0.05, tW + 0.08)), im = s > tW ? Math.exp(-(s - tW) * 6) * Math.sin((s - tW) * 24) : 0; A.lupa({ x: lerp(-0.42, 0.04, v) + 0.006 * Math.sin(s * 9), y: lerp(1.34, 1.03, v) + 0.006 * Math.cos(s * 7), z: 0.44, corre: lerp(-1, 0, v), esc: 0.98 + 0.07 * im }); if (s > tW) F.chispas(s, tW, [0.04, 1.05, 0.7], 0.6, 14);
    camara(W, via(s, [[tP, [-0.1, 1.26, 3.0], [-0.06, 1.16, 0]], [tW, [0.03, 1.2, 2.6], [0.02, 1.1, 0], 's'], [tT, [0.03, 1.18, 2.35], [0.03, 1.08, 0], 'r']]), sacude(s, [[tW, 0.02]])); return;
  }
  // ——— la trampilla
  const ab = rebote(tramo(s, tA, tA + 0.16)), z = Math.max(0, s - tA - 0.08), ca = 4.6 * z * z, qu = s > tA && s < tA + 0.1 ? 1 : 0; A.trampilla({ ab }); const yb = 3 - ca; if (ca < 5) { A.bajo({ suelta: 1, x: -0.12, y: yb, z: 0.05, esc: 0.6, lado: s < tA ? 0.05 * Math.sin(s * 9) : 0.5 * z, giro: -0.12, abre: s < tA ? 0.8 : 1.3, pup: s < tA ? 1 : 0.5, my: s < tA ? 0.1 : -0.7, mx: 0.2, cejaA: s < tA ? 0.5 : 1.5, cejaT: s < tA ? 0.3 : -0.6 }); A.cartel({ i: 1, x: 0.38, y: 3 + 1.22 - ca * 0.86, z: 0.3, palo: 0.8, esc: 0.72, rz: s < tA ? 0.08 * Math.sin(s * 9) : -0.9 * z }); } if (s > tA) { F.humo(s, tA + 0.08, [-0.4, 3.05, 0.5], 0.6, 12); F.humo(s, tA + 0.1, [0.4, 3.05, 0.5], 0.6, 12); } void qu;
  camara(W, via(s, [[tT, [0.05, 5.1, 3.9], [0.05, 3.42, 0]], [tA, [0.05, 5.0, 3.7], [0.05, 3.38, 0], 'r'], [tA + 0.3, [0.05, 5.3, 3.3], [0.05, 2.9, 0], 'g'], [tB, [0.05, 5.3, 3.1], [0.05, 2.85, 0], 'r']]), sacude(s, [[tI, 0.05], [tA, 0.05], [tI2, 0.06]]));
  golpeT('i1', 'LA  INSTALACIÓN,', s, tI, { px: 540, py: 1268, d: 1.5, alto: 128, max: 960, rz: 0.012, mat: AMAR[0] }, 11, 12); golpeT('i2', 'TAMBIÉN  LA  PAGA', s, tI2, { px: 540, py: 1406, d: 1.48, alto: 128, max: 960, rz: 0.012, mat: ROJV[0] }, 11, 12);
};

// 5 · El ático: 214 mensajes nuevos, el móvil echa humo · antifaz y tapones: SILENCIADO 8 HORAS · y otra nota en la frente: es el fotograma 0
const E5 = function (t, s, e, W, X, F, K, Q, C, A) {
  if (s < X4) { const q = T4(ESC[4]), s4 = ESC[5].ini - ESC[4].ini + s, D4 = ESC[4].fin - ESC[4].ini - 0.3 + X4; camara(W, via(s4, [[q.tB, [0, 1.3, 3.34], [0, 1.24, 0]], [D4, [0, 1.3, 3.2], [0, 1.24, 0], 'r']])); TABLA(t, s4, q.tB, F, C, A); return; }
  const { D, tM, tS, an, ta, tZ, tH, tN } = T5(e), a = s - tM, u = 1 - Math.pow(1 - tramo(a, -0.05, 0.4), 3), y = lerp(YP(4), YP(6), u), dia = suave(tramo(s, tN - 0.02, tN + 0.3)), duer = s > tZ - 0.1, z = s - tN; borra(95 * pico(s, tM, 0.05), 0);
  A.edificio({ y, hora: 'noche' }); if (dia > 0) { const L = (p, q) => p + (q - p) * dia; X.luz({ hemi: L(0.5, 0.92), sol: L(0.7, 1.3), solC: dia > 0.5 ? 0xfff0dc : 0xaec0ff, contra: L(0.5, 0.45), fondo: dia > 0.5 ? 0x9fcbe8 : 0x141a34, suelo: 0x8a90a0, cal: [L(0.9, 0.5), L(0.9, 0.2), y + L(1.9, 1.4), L(1.9, 3.0), 0xffe6c0] }); }
  const NM = s < tM + 0.3 ? 1 : s < tM + 0.42 ? 27 : s < tM + 0.54 ? 88 : s < tM + 0.66 ? 139 : 214, ul = [0.3, 0.42, 0.54, 0.66].map(q => tM + q).filter(q => s >= q).pop() || -9, vi = Math.exp(-(s - ul) * 7) * Math.sin((s - ul) * 60), pa = rebote(tramo(s, an, an + 0.24)), tp = rebote(tramo(s, ta, ta + 0.18)), guar = suave(tramo(s, tS - 0.02, tS + 0.24)), son = tramo(s, tN, tN + 0.1), des = suave(tramo(s, tN + 0.04, tN + 0.34)), ron = Math.sin((s - tZ) * 5.2);
  // la cara: agobio, alivio, sueño… y otra vez el puchero
  let P = s < tS ? une({}, ASOMBRO, { my: -0.55, mx: 0.35, cejaT: -0.5, cs: -0.35, ab: 0.14, abre: s > ul && s < ul + 0.1 ? 1.35 : 1.05, mi: [0.62, 0.36, 0.86], di: [-0.2, 1, 0.1], pi: [-0.2, 0, 1], fi: [0.5, 0.5, 0.55, 0.6] }) : !duer ? une({}, DIGNO, { cs: 0.6, abre: 0.4, my: 0, mi: mezcla([0.5, 1.42, 0.66], [0.72, 0.38, 0.5], suave(tramo(s, ta + 0.2, ta + 0.5))), md: mezcla([-0.5, 1.42, 0.66], [-0.72, 0.38, 0.5], suave(tramo(s, ta + 0.2, ta + 0.5))), di: s < ta + 0.34 ? [-0.2, 1, 0] : [0, -1, 0.2], dd: s < ta + 0.34 ? [0.2, 1, 0] : [0, -1, 0.2], pi: s < ta + 0.34 ? [0, 0, -1] : [-1, 0, 0], pd: s < ta + 0.34 ? [0, 0, -1] : [1, 0, 0], fi: 0.4, fd: 0.4 }) : une({}, DIGNO, { cs: 0.55, hh: 0.2 + 0.05 * ron, ab: 0.12 + 0.1 * Math.max(0, ron), abre: 0.02 });
  if (son > 0) P = mix(P, CARA0, des); P.nota = s >= tN ? 1 : 0; P.notaU = 0; const anti = s < tN ? Math.min(1, pa) : Math.max(0, 1 - tramo(s, tN, tN + 0.17));
  A.ascensor(une({ t, y, piso: s > tZ ? 'ZZZ' : PISO(y, 6), fle: u < 0.98 ? 1 : 0, aplasta: (duer && s < tN ? 1 + 0.02 * ron : 1) - (z > 0 ? 0.08 * Math.exp(-z * 9) * Math.cos(z * 28) : 0), lado: s < tS ? 0.012 * vi : 0 }, P, { antifaz: anti, tapones: s < tN + 0.3 ? tp * (1 - tramo(s, tN, tN + 0.16)) : 0, mono: anti > 0.02 ? 0 : 1 }));
  // el antifaz sale volando al despertar
  if (guar < 1) { const M = [lerp(0.3, 1.6, guar), y + 0.66 + 0.02 * vi, 1.02]; A.movil({ x: M[0], y: M[1], z: M[2], rz: -0.1 + 0.05 * vi, esc: 0.7 * Math.max(0.02, rebote(tramo(s, tM + 0.02, tM + 0.24))), n: NM, late: Math.max(0, Math.exp(-(s - ul) * 6)) }); for (let i = 0; i < 9; i++) F.humo(s, tM + 0.4 + 0.12 * i, [M[0] + 0.12 * Math.sin(i * 2), M[1] + 0.5, M[2] + 0.05], 0.32, 6, [0, 0.9], 0.7); }
  if (duer && s < tN) [0, 1, 2].forEach(i => { const w = ((s - tZ) * 0.8 + i / 3) % 1; if (s - tZ < i * 0.35) return; Q.suelta('Z', '#c9b8ff', { x: 0.3 + 0.12 * w, y: y + 1.1 + 0.75 * w, z: 1.0, esc: 0.24 + 0.2 * w, rz: 0.25 * Math.sin(w * 7), op: Math.sin(PI * w) }); });
  if (s > tH) { const v = suave(tramo(s, tH, tN)), w = suave(tramo(s, tN + 0.06, tN + 0.36)), H = mezcla(mezcla([1.35, y + 1.5, 1.6], [0.36, y + 1.66, 0.84], v), [1.5, y + 1.4, 1.7], w); C.manos(1, [H[0] + 0.9, H[1] - 0.55, H[2] + 0.5], H, { di: [-0.95, 0.25, -0.2], pi: [-0.1, 0, -1], fi: 0.05 }); } F.golpe(0, s, tN, [0.3, y + 1.72, 1.0], 0.17); if (z > 0.16) lagrimas(s + 1, tN + 1.16, 99, A, K, 0.8 * tramo(z, 0.16, 0.4));
  camara(W, via(s, [[tM, [0, y + 1.55, 4.7], [0, y + 1.02, 0]], [tM + 0.4, [0.05, y + 1.5, 4.2], [0.04, y + 1.04, 0], 'r'], [tS, [0.06, y + 1.45, 3.9], [0.05, y + 1.06, 0], 'r'], [tZ, [0, y + 1.38, 3.6], [0, y + 1.1, 0], 's'], [tN, [0, y + 1.33, 3.44], [0, y + 1.12, 0], 'r'], [D, ...CAMC(y), 'r']]), sacude(s, [[tN, 0.05]]));
};
const TRES = function (t, k, s, e, W) { const X = W.X; X.apagar(); W.F.empieza(); W.K.empieza(); borra(0, 0); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, W.F, W.K, W.Q, W.C, W.ASC); W.K.acaba(); W.F.acaba(); X.cierra(); };

// ——— sonidos: con los mismos instantes que la animación ———
const golpes = (L) => {
  const E = L.escenas, g = [], { X4 } = TI, fv = (k) => E[k].seg[0].ini + E[k].seg[0].dur;
  const pon = (k, t, n, vol, fin) => { const x = { t: E[k].ini + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol }; if (fin != null) x.fin = E[k].ini + fin; if (x.fin == null || x.fin > x.t + 0.03) g.push(x); };
  { const { c0, c1, m1, tP, h1, h2, h3, p1, p2, p3 } = TI.T0(E[0]);   // tiritona, caída, frenazo · la puerta y su cartel · tres mazazos con su campanita · SÍ, SÍ y SÍ
    pon(0, 0, 'asc-tiembla', 0.14, c0); pon(0, c0 - 0.02, 'asc-cae', 0.078, c1); pon(0, m1 - 0.01, 'dec-golpe', 0.15); pon(0, c1 - 0.01, 'asc-frenazo', 0.26); pon(0, tP - 0.02, 'tac-chirria', 0.035); pon(0, tP + 0.16, 'jer-boing', 0.035); [h1, h2, h3].forEach((h, i) => { pon(0, h - 0.24, 'whoosh', 0.06); pon(0, h - 0.005, 'asc-mazo' + i, 0.19); }); [p1, p2, p3].forEach((h, i) => pon(0, h, 'asc-si' + i, 0.17)); }
  { const { r0, su, tU, tC, c0, c1 } = TI.T1(E[1]);   // la rendija, el palo que se estira hasta el tercero, y otra vez abajo
    pon(1, 0, 'whoosh', 0.12); pon(1, r0, 'tac-chirria', 0.035); pon(1, r0 + 0.14, 'pop', 0.045); pon(1, su, 'asc-palo', 0.09, tU + 0.04); pon(1, tU - 0.06, 'whoosh', 0.16); pon(1, tC, 'pop', 0.1); pon(1, c0 - 0.02, 'asc-cae', 0.06, c1); pon(1, c1 - 0.01, 'asc-frenazo', 0.27); }
  { const { tL, s1, s2, s3, s4, s5, tG, tD, f1, tQ, tT, z1, z2, z3 } = TI.T2(E[2]);   // ¡pum!, el libro · cuatro pasadas de rotulador · el garaje se despierta y se vuelve a dormir
    pon(2, tL - 0.2, 'whoosh', 0.14); pon(2, tL - 0.01, 'pen-libro', 0.2); pon(2, tL, 'dec-golpe', 0.3); [s1, s2 - 0.12, s3 - 0.08, s4].forEach((h, i) => pon(2, h, 'asc-rotula' + i, 0.055)); void s5; pon(2, tG - 0.06, 'whoosh', 0.17); pon(2, tG + 0.3, 'asc-ding', 0.09); void tD; [0, 1, 2].forEach(i => pon(2, f1 + 0.1 * i, 'asc-faro', 0.1)); pon(2, tQ, 'asc-mec', 0.05); pon(2, tT + 0.04, 'pop', 0.11); [z1, z2, z3].forEach((h, i) => pon(2, h, 'asc-freno' + i, 0.07)); }
  { const { ar, a1, r1, a2, r2, d0 } = TI.T3(E[3]);   // llega al segundo · tos de polvo · manos arriba · bailecito
    pon(3, 0, 'whoosh', 0.1); pon(3, ar - 0.06, 'asc-ding', 0.085); pon(3, a1, 'tac-chirria', 0.06); pon(3, r1 + 0.02, 'sil-tos', 0.05); pon(3, r1 + 0.4, 'abu-pof', 0.08); pon(3, a2, 'tac-chirria', 0.05); [0, 0.1, 0.2].forEach(q => pon(3, r2 + q, 'pop', 0.07)); pon(3, d0 + 0.12, 'asc-baile', 0.07); }
  { const { ar, o1, tP, tW, tT, tI, tA, tI2, tB } = TI.T4(E[4]);   // llega al cuarto · ojo enorme · la lupa encuentra · la trampilla · la tabla
    pon(4, 0, 'whoosh', 0.14); pon(4, ar - 0.06, 'asc-ding', 0.08); pon(4, o1, 'asc-ojo', 0.08); pon(4, tP - 0.06, 'whoosh', 0.11); pon(4, tW, 'fir-plin1', 0.1); pon(4, tT - 0.06, 'whoosh', 0.17); pon(4, tI, 'dec-golpe', 0.38); pon(4, tA, 'asc-trampilla', 0.13, tB); pon(4, tI2, 'dec-golpe', 0.4); pon(4, tB - 0.06, 'whoosh', 0.17); pon(4, tB + 0.2, 'dec-golpe', 0.34); }
  { const { D, tM, tS, an, ta, tZ, tH, tN } = TI.T5(E[5]);   // el ático: avisos, humo · antifaz, tapones, ronquido · ¡paf!
    pon(5, X4 - 0.06, 'whoosh', 0.17); pon(5, tM + 0.12, 'asc-ding', 0.08); [0.3, 0.42, 0.54, 0.66].forEach((q, i) => pon(5, tM + q, 'asc-aviso' + i, 0.1)); pon(5, tM + 0.86, 'asc-aviso4', 0.08); pon(5, tM + 1.0, 'fsa-pff', 0.035); pon(5, tS, 'whoosh', 0.12); pon(5, an, 'asc-goma', 0.12); pon(5, ta, 'asc-tapon', 0.13); pon(5, ta + 0.1, 'asc-tapon', 0.11); pon(5, tZ + 0.1, 'jer-ronca', 0.07, tH + 0.1); pon(5, tH + 0.02, 'whoosh', 0.12); pon(5, tN, 'asc-paf', 0.24); pon(5, tN + 0.12, 'asc-tiembla', 0.13, D); void fv; }
  return g.sort((x, y) => x.t - y.t);
};

const FILTRO = '<svg width="0" height="0" style="position:absolute"><filter id="bar" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur id="bar-f" stdDeviation="0 0"/></filter></svg>';
const pildoras = {
  'es-ascensor-bajo': pildora3d({
    slug: 'es-ascensor-bajo', cuenta: 'es', voz: VOZ_ELEVEN, T: { es: { titulo: '¿El vecino del bajo paga el ascensor?', guion: GUION } },
    fijo: () => FILTRO + '<div class="hud i fmt">¿QUIÉN TIENE RAZÓN?</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'var SIN_TABLERO = true;\n' + [PAQ, FAM, CAR, CAB, TAC, ASC].map(m => m.SCRIPT).join('\n') + '\n' + TIEMPOS + '\n' + POSES + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['TABLA', TABLA], ['E4', E4], ['E5', E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, sub: { max: 3, largo: 18 }, cola: 2.5, corte2d: 'seco', pausas: { 5: { frase: 0, dur: 0.25 + TI.X4 } }, sonidos: { escena: null }, texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
