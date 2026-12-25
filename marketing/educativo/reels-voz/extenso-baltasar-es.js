// Formato extenso (≈37 s) · @finanziapp.es (España), en 3D (tres.js + _paquete3d.js + _familia3d.js + _cara3d.js + _cabalgata3d.js). Sale el lunes 4-ene-2027; la cabalgata es el martes 5.
// es-rey-baltasar · «Al Rey Baltasar lo denunciaron por un caramelazo. Y un juez tuvo que contestar.» Guion, fuentes y portada: guiones/2027-01-es-rey-baltasar.md.
// LO VEN NIÑOS: ni una palabra ni una imagen que ponga en duda a los Reyes. Sin el nombre de la mujer ni el del juez. Voz: VOZ_ELEVEN (David Martin), sin tocar sus ajustes.
//
// Fuentes (leídas el 25-dic-2026):
// - Auto del Juzgado de Instrucción n.º 4 de Huelva, 26-6-2010, diligencias previas 1861/2010: se pregunta si debe abstenerse porque el Rey Mago Baltasar «le han venido ofreciendo anhelados presentes
//   cada día 6 de enero desde que tiene uso de razón»; plantea la inmunidad de jurisdicción («hace más de dos mil años que no se resuelve la polémica en torno a su verdadero país de origen»); archiva por no ser
//   delito, y dice que es «un tema estricto de responsabilidad patrimonial de la administración, que es la que organiza la cabalgata y provee de caramelos».
//   https://www.legaltoday.com/historico/jurisprudencia/jurisprudencia-penal/auto-num-18612010-juzgado-instruccion-provincia-de-huelva-26-06-2010-2011-12-02/ · nota del TSJ de Andalucía en poderjudicial.es (1-12-2011)
// - Estepa (Sevilla): el Juzgado de lo Contencioso-Administrativo n.º 7 de Sevilla condenó al ayuntamiento en junio de 2013 a pagar 9.961 € por un caramelo en el ojo en la cabalgata de 2009.
//   https://noticias.juridicas.com/actualidad/noticias/11547-ya-llegan-los-reyes-magos-iquest;quien-responde-de-los-percances-de-la-cabalgata/
// - Plazo: Ley 39/2015, art. 67.1: un año; en daños físicos, «desde la curación o la determinación del alcance de las secuelas». https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565
// El auto habla de «la administración que organiza la cabalgata»: por eso la voz dice «a quien organiza la cabalgata. Normalmente, el ayuntamiento».
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), CAR = require('./_cara3d'), CAB = require('./_cabalgata3d');

cuadra('sale el lunes 4/1/2027', new Date(Date.UTC(2027, 0, 4)).getUTCDay(), 1);
cuadra('la cabalgata es el martes 5/1/2027', new Date(Date.UTC(2027, 0, 5)).getUTCDay(), 2);

const TEXTO = `Pasó de verdad: a una mujer le dieron con un caramelo en el ojo en la cabalgata de Huelva y denunció al Rey Mago Baltasar. 👑🍬

El juez lo dejó por escrito. Reconoce que Baltasar, «con el concurso de los Reyes Melchor y Gaspar», le ha traído «anhelados presentes» cada 6 de enero desde que tiene uso de razón. Y añade que «no es concebible» una cabalgata sin caramelos.

No era delito, y lo archivó. Pero apuntó el camino: si te hacen daño, se reclama a quien organiza la cabalgata.

¿Te llevas un buen golpe?
1. Ve a urgencias ese mismo día y guarda el informe.
2. Haz fotos: el golpe, la carroza y el sitio. Pide el teléfono a quien lo haya visto.
3. Presenta la reclamación en el registro del ayuntamiento, con las facturas y la baja, si la hay.
Tienes un año, que en las lesiones cuenta desde que te curas o se sabe qué secuelas quedan.

Ojo: no siempre pagan. En Estepa fueron 9.961 €, pero otras reclamaciones se rechazan. Cada caso se mira aparte, y hay que probar el golpe y las lesiones. Si la cabalgata la organiza una asociación, se le reclama a ella o a su seguro.

Mándaselo a quien se pone siempre en primera fila. Y mañana, a la cabalgata: con los peques un poco más atrás y el paraguas del revés. 😉

Contenido educativo, no es asesoramiento legal ni financiero.

Fuentes: auto del Juzgado de Instrucción n.º 4 de Huelva, 26-6-2010. Noticias Jurídicas, sobre la condena de Estepa (2013). Ley 39/2015, artículo 67. Consultadas el 25-12-2026.

#reyesmagos #cabalgata #baltasar #curiosidades #sabiasque`;

const GUION = [
  [0, 'Al Rey *Baltasar* §lo *denunciaron* §por un *caramelazo*. §Y un *juez* §tuvo que *contestar*.'],
  [1, '§*Huelva*, {{2010|dos mil diez}}. §A una mujer §le dan en el *ojo*, §y *denuncia* §al Rey Mago.'],
  [2, '*Primera* duda del juez: §¿puedo *juzgarlo*, §si me trae *regalos* §cada *{{6 de enero|seis de enero}}*?'],
  [3, '*Segunda*: §si es *rey* §y viene de *Oriente*… §igual tiene *inmunidad*.'],
  [4, 'Al final lo *archivó*: §no es *delito*. §Pero dejó escrito §a quién *reclamar*: §a quien *organiza* la cabalgata. §Normalmente, §el *ayuntamiento*.'],
  [5, '¿Y *pagan*? §En *Estepa*, §por otro *ojo*: §*{{9.961 €|nueve mil novecientos sesenta y un euros}}*.'],
  [6, 'Si te dan *fuerte*: §*urgencias* ese mismo día, §*fotos*, §*testigos* §y *reclamación*. §Tienes *{{1 año|un año}}*.'],
  [7, '*Mándaselo* a quien §se pone siempre §en *primera fila*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .1em; } #sub { text-shadow: 0 2px 14px rgba(0,0,0,.95), 0 0 5px rgba(0,0,0,.85); }
  .vin { background: radial-gradient(140% 90% at 50% 48%, transparent 62%, rgba(3,5,12,.3) 100%), linear-gradient(rgba(7,11,22,.68) 0%, rgba(7,11,22,.46) 17%, transparent 30%, transparent 84%, rgba(7,11,22,.45) 100%); }
  .rt { position: absolute; left: 50%; top: 1392px; padding: 11px 32px 16px; border-radius: 22px; background: rgba(9,14,27,.93); border: 4px solid #e2e8f0;
    color: #fff; font-size: 72px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums; box-shadow: 0 12px 44px rgba(0,0,0,.5); text-align: center; }
  .rt.p { font-size: 58px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #ef4444; background: rgba(52,7,10,.95); } .rt.verde { border-color: #4ade80; }
  .rt .am { color: #ffcf5a; } .rt .ro { color: #ff8379; } .rt .ve { color: #6ef0a0; }
  .nota { position: absolute; left: 50%; top: 1500px; font: 700 33px/1.3 ${MONO}; color: #e3e9f5; background: rgba(7,11,22,.88); border-radius: 12px; padding: 8px 18px; opacity: 0; text-align: center; white-space: nowrap; }
  .cita { position: absolute; left: 50%; top: 1338px; width: 860px; box-sizing: border-box; padding: 20px 40px 22px; border-radius: 26px; background: #fffaf0; color: #161b2c; font-size: 52px; line-height: 1.14; font-weight: 850; letter-spacing: -.015em; text-align: center; opacity: 0; box-shadow: 0 16px 50px rgba(0,0,0,.5); }
  .cita em { font-style: normal; color: #c9152c; } .cita small { display: block; margin-top: 9px; font: 700 27px/1.2 ${MONO}; letter-spacing: .03em; color: #6b7388; }
  .flash { position: absolute; inset: 0; background: #fff; opacity: 0; }
`;
const nota = (txt, st) => `<div class="nota" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`, rt = (cls, txt, st) => `<div class="rt ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;

const ESCENAS = [
  // 0 · El caramelazo y la carpeta
  { html: () => `<div class="flash"></div>`, anim: function (s, e, el) { el.querySelector('.flash').style.opacity = s >= TP0 ? 0.5 * imp(s, TP0, 16) : 0; } },
  // 1 · Huelva, 2010
  { html: () => rt('amb', 'HUELVA · <span class="am">2010</span>', 'top:1420px') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const q = T1(e); ver(el.querySelector('.rt'), s, 0.04, q.tA - 0.06); el.querySelector('.flash').style.opacity = s >= q.tZ ? 0.55 * imp(s, q.tZ, 14) : 0; } },
  // 2 · Primera duda: los regalos
  { html: () => rt('amb', 'DUDA <span class="am">1</span>', 'top:1470px') + `<div class="cita" data-t="translateX(-50%)">«…<em>anhelados presentes</em> cada día 6 de enero desde que tiene uso de razón»<small>Literal, del auto del juez</small></div>`,
    anim: function (s, e, el) { const q = T2(e); ver(el.querySelector('.rt'), s, 0.06, q.tA - 0.06); ver(el.querySelector('.cita'), s, q.tB - 0.05); } },
  // 3 · Segunda duda: Oriente
  { html: () => rt('amb', 'DUDA <span class="am">2</span>', 'top:1470px'), anim: function (s, e, el) { const q = T3(e); ver(el.querySelector('.rt'), s, 0.06, q.tB - 0.06); } },
  // 4 · Archivado, el dedo y el ayuntamiento
  { html: () => rt('verde', 'NO ES <span class="ve">DELITO</span>', 'top:1420px') + rt('amb p', 'RECLAMA A <span class="am">QUIEN LA ORGANIZA</span>', 'top:1448px'),
    anim: function (s, e, el) { const q = T4(e), r = el.querySelectorAll('.rt'); ver(r[0], s, q.tB, q.tC - 0.08); ver(r[1], s, q.tP + 0.1); } },
  // 5 · ¿Y pagan?
  { html: () => rt('amb p', 'ESTEPA (SEVILLA), <span class="am">2013</span>', 'top:1420px') + nota('No siempre pagan: cada caso se mira aparte', 'top:1512px') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const q = T5(e); ver(el.querySelector('.rt'), s, q.tB + 0.06); ver(el.querySelector('.nota'), s, q.tC + 0.55); el.querySelector('.flash').style.opacity = s >= q.tC ? 0.5 * imp(s, q.tC, 9) : 0; } },
  // 6 · Pergamino para hacer captura
  { html: () => '' },
  // 7 · Primera fila y vuelta a empezar
  { html: () => rt('amb p', '¿QUIÉN VA EN <span class="am">PRIMERA FILA</span>?', 'top:1452px'), anim: function (s, e, el) { const q = T7(e); ver(el.querySelector('.rt'), s, 0.25, q.tG - 0.1); } }
];

// ——— instantes de cada escena: los usan la animación (en la página) y los sonidos (aquí) ———
const TIEMPOS = `
const TP0 = 0.25, TC0 = 0.5;
// instantes de cada escena
const T0 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { TJ: M[2] - 0.08, tU: R[4].ini - 0.04 }; };
const T1 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res, tZ = R[1].fin + 0.1; return { tA: M[1] - 0.06, tZ, tD: Math.max(tZ + 0.28, M[3] - 0.04) }; };
const T2 = (e) => { const M = e.seg[0].marcas; return { tA: M[0] - 0.06, tB: M[1] - 0.04, tC: M[2] + 0.1 }; };
const T3 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { tB: M[1] - 0.05, tS: R[3].ini - 0.1 }; };
const T4 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res, tM = R[0].fin + 0.02; return { tM, tB: tM + 0.42, tC: M[1] + 0.08, tD: M[2] + 0.05, tP: M[3] - 0.08, tT: M[3] + 0.55, tG: R[4].ini - 0.05 }; };
const T5 = (e) => { const M = e.seg[0].marcas; return { tB: M[0] - 0.05, tC: M[2] - 0.04 }; };
const T7 = (e) => { const D = e.fin - e.ini, f = e.seg[0].ini + e.seg[0].dur; return { D, tB: f + 0.08, tG: D - 0.95 }; };
`;
const TI = new Function(TIEMPOS + 'return { TP0, TC0, T0, T1, T2, T3, T4, T5, T7 };')();

// ——— ayudas de la página ———
const POSES = `
const LIENZO = document.getElementById('c3d'), borra = (h, v) => { const a = Math.round(h || 0), b = Math.round(v || 0), f = document.getElementById('bar-f'); if (a < 2 && b < 2) { if (LIENZO.style.filter) LIENZO.style.filter = ''; return; } f.setAttribute('stdDeviation', a + ' ' + b); LIENZO.style.filter = 'url(#bar)'; };
const pico = (s, t0, d) => Math.max(0, 1 - Math.abs(s - t0) / d), une = Object.assign, mix = (a, b, u) => { const m = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k], y = b[k]; m[k] = Array.isArray(x) && Array.isArray(y) ? mezcla(x, y, u) : typeof x === 'number' || typeof y === 'number' ? lerp(x == null ? (W3.K.DEF[k] || 0) : x, y == null ? (W3.K.DEF[k] || 0) : y, u) : u < 0.5 ? x : y; } return m; };
const BLAN = new W3.X.T.MeshBasicMaterial({ color: 0xfffdf4, toneMapped: false }), OROC = W3.X.pulido(0xf59a00, { roughness: 0.3, envMapIntensity: 0.4, emissive: 0xc76a00, emissiveIntensity: 0.5 });
const MUDAS = new Set(), muda = (m) => { if (!MUDAS.has(m)) W3.S.traverse(o => { if (o.isMesh && o.material === m) { o.castShadow = false; MUDAS.add(m); } }); };
// cifra maciza con filo de pegatina: cae de golpe en t0
const golpeT = (k, txt, s, t0, o, w) => { if (s < t0 - 0.13) return; W3.X.cae(k, txt, s, t0, o); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832; W3.X.cae(k + 'o' + i, txt, s, t0, Object.assign({}, o, { px: o.px + w * Math.cos(a), py: o.py + w * Math.sin(a), d: o.d + 0.035, mat: BLAN })); } muda(BLAN); };
// caras del caramelo
const APARTA = { abre: 1.28, ojoG: 1.2, pup: 0.5, cejaA: 1.1, cejaT: -0.55, bw: 0.092, bu: 0.03, bd: 0.098, bt: 0.24, bl: 0.5, camp: 0.75, bc: 0, rubor: 0.7 }, PILLO = { abre: 0.62, enf: 0.32, cejaT: 0.75, cejaA: -0.1, bw: 0.12, bc: 0.05, bt: 0.55, bu: 0.004, bd: 0.034, rubor: 0.7 }, ANGEL = { abre: 1.02, my: 0.6, mx: 0.35, pup: 1.15, cejaA: 1.0, cejaT: -0.6, bw: 0.05, bu: 0.004, bd: 0.006, bc: 0.04, rubor: 1, aur: 1 },
  YUJU = { feliz: 1, cejaA: 1, bw: 0.12, bu: 0.012, bd: 0.1, bt: 0.26, bl: 0.5, bc: 0.045, rubor: 1 }, GULP = { abre: 1.2, ojoG: 1.12, pup: 0.6, cejaA: 1, cejaT: -0.5, bw: 0.05, bu: 0.004, bd: 0.005, bo: 0.006, bc: -0.02, rubor: 0.6 }, PLASTA = { abre: 1.16, ojoG: 1.24, pup: 0.95, biz: 0.55, cejaA: 0.7, cejaT: -0.5, bw: 0.115, bu: 0.022, bd: 0.036, bt: 0.5, bb: 0.46, bo: 0.012, bc: -0.012, rubor: 0.9 };
// caras de la gente (F)
const B_NOBLE = { abre: 0.92, bw: 0.2, bc: 0.1, cejaA: 0.15 }, B_PLATO = { abre: 1.18, ojoG: 1.12, pup: 0.68, cejaA: 1.35, cejaT: -0.15, bw: 0.095, bu: 0.045, bd: 0.085, bc: 0 }, B_RIE = { abre: 0.86, risa: 0.7, cejaA: 0.6, bw: 0.25, bu: 0, bd: 0.13, bt: 0.5, bc: 0.11 }, B_SILBA = { abre: 0.95, mx: 0.6, my: 0.55, cejaA: 1, bw: 0.05, bu: 0.032, bd: 0.036, bc: 0 },
  J_SERIO = { abre: 0.72, enf: 0.18, cejaA: -0.15, cejaT: 0.35, bw: 0.16, bc: -0.035, gaf: 0.9 }, J_OJOS = { abre: 1.14, ojoG: 1.1, pup: 0.7, cejaA: 1.1, cejaT: -0.15, bw: 0.085, bu: 0.02, bd: 0.05, bc: 0, gaf: 1 }, J_TIERNO = { abre: 0.86, risa: 0.7, cejaA: 0.7, cejaT: -0.5, bw: 0.2, bu: 0, bd: 0.01, bc: 0.13, gaf: 1 };
const FOR = (o) => Object.assign({ fi: 0.25, fd: 0.25 }, o);
// ——— el vuelo hacia la pantalla: s0 = 0 es el fotograma 0; s0 < 0, el final del vídeo (a cámara lenta) ———
const CAMV = [0, 1.55, 3.2], MIRV = [0, 1.45, 0];
const RUTA = (s0) => { const u = -s0; return s0 >= 0 ? [0, 1.46 + 0.8 * s0, 0.95 + 3 * s0] : [0.42 * Math.pow(tramo(u, 0, 0.95), 1.3), 1.46 - 0.8 * u + 1.773 * u * u, 0.95 - 4.6 * u]; };
const FONDO_V = function (t, s0, X, F, K, Q, o) {   // la calle y la carroza con Baltasar, que acaba de lanzarlo
  o = o || {}; Q.calle(t, { sz: -1.5, somb: 4.4 }); const zc = -3.55; Q.carroza(t, { x: 0, y: -0.2, z: zc, sinEstrella: 1 }); if (o.sinRey) return; const q = suave(tramo(s0, -0.5, -0.12)), r = Math.sin(s0 * 30);
  Q.baltasar(une({}, mix(B_RIE, B_PLATO, q), { x: 0, y: 0.78, z: zc + 0.35, incl: 0.1 - 0.05 * q, cab: [0.05, 0, 0.03 * r * q], mi: mezcla([0.38, 1.3, 0.62], [0.5, 1.42, 0.42], q), di: mezcla([0.1, 0.2, 1], [0.35, 1, 0.2], q), pi: [0, -0.3, 1], fi: 0, md: mezcla([-0.4, 0.95, 0.3], [-0.5, 1.4, 0.4], q), dd: mezcla([0, 0.3, 1], [-0.35, 1, 0.2], q), pd: [0, 0, 1], fd: 0 }));
};
const VUELO = function (t, s0, W, X, F, K, Q, sh) {
  FONDO_V(t, s0, X, F, K, Q); camara(W, [CAMV, MIRV], sh); const P = RUTA(s0), g = suave(tramo(s0, -0.62, -0.3)), tem = 0.02 * Math.sin(s0 * 60);
  Q.caramelo(une({}, mix(YUJU, APARTA, g), { x: P[0], y: P[1], z: P[2], esc: 0.52, rz: 6.283 * (1 - suave(tramo(s0, -0.95, -0.36))) + 0.1 * Math.sin(s0 * 9) * g, ry: 0.05, aplasta: 1 + 0.1 * tramo(s0, 0.05, TP0), feliz: g < 0.5 ? 1 : 0, mi: mezcla([0.86, 0.12, 0.05], [0.6, 0.4 + tem, 0.46], g), md: mezcla([-0.86, 0.12, 0.05], [-0.6, 0.4 - tem, 0.46], g), pi: mezcla([0, 0, 1], [0, -0.35, 1], g), pd: mezcla([0, 0, 1], [0, -0.35, 1], g) }));
  Q.rayas(s0 + 3, [0, P[1], 0], 0.42, 1.7, 9, 46); for (let i = 0; i < 12; i++) { const k = (j) => K.rd(i, j), v = ((s0 * (0.5 + 0.3 * k(1)) + 4 + k(2)) % 1), z = -3 + 4.6 * v; Q.dulce((k(3) < 0.5 ? -1 : 1) * (0.34 + 0.8 * k(4)) * (0.5 + 0.6 * v), 2.3 - 1.6 * v * k(5), z, { rx: t * 5 + i, ry: i, rz: t * 4 + i * 2, esc: 1.05 }); }
};
`;

// 0 · Gancho: 0,00 el caramelo viene hacia ti · 0,25 ¡PAF! y se rompe el cristal · 0,50 la carpeta: DENUNCIADO · 1,35 Baltasar asoma con los ojos como platos · el caramelo, con aureola · el juez por encima de las gafas
const E0 = function (t, s, e, W, X, F, K, Q) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, TP = TP0, TC = TC0, { TJ, tU } = T0(e); void M; void R; borra(90 * pico(s, TJ, 0.05), 0);
  if (s < TP) { VUELO(t, s, W, X, F, K, Q); return; }
  if (s < TJ) {
    const a = s - TP, c = s - TC, tS = 1.12, tR = 1.3, sa = tramo(s, tS, tS + 0.22), sh = sacude(s, [[TP, 0.05], [TC, 0.045]]); FONDO_V(t, 0.4, X, F, K, Q, { sinRey: s > 0.95 }); camara(W, via(s, [[TP, CAMV, MIRV], [TJ, [0, 1.56, 3.13], [0, 1.47, 0], 'r']]), sh);
    // el caramelo: estampado, resbala a tirones y se sienta en la carpeta
    const tir = Math.floor(tramo(s, 0.62, tS) * 4 + 0.35) / 4, res = 0.02 * tramo(s, 0.5, tS) + 0.055 * tir, tem = Math.exp(-a * 7) * Math.sin(a * 46), P1 = [0, 1.66 - res, 1.7], P2 = [-0.178, 1.64, 1.86], u = suave(sa), P = mezcla(P1, P2, u); P[1] += 0.12 * Math.sin(PI * sa);
    const an = suave(tramo(s, 1.86, 2.02)), mira = suave(tramo(s, 1.5, 1.6)), ph = sa < 1 ? PLASTA : an > 0.02 ? mix(GULP, ANGEL, an) : GULP;
    Q.caramelo(une({}, ph, { x: P[0], y: P[1], z: P[2], esc: lerp(0.52, 0.3, u), plano: (1 - u) * (1 + 0.1 * tem), aplasta: 1 + 0.05 * tem + (sa >= 1 ? -0.16 * imp(s, tS + 0.22, 9) * Math.cos((s - tS - 0.22) * 26) : 0), rz: 0.05 * Math.sin(a * 5) * (1 - u) + 0.1 * u, ry: 0.25 * u, t: s,
      mx: sa < 1 ? 0 : an > 0.3 ? 0.35 : mira > 0.5 ? 0.9 : 0.1, my: sa < 1 ? -0.1 : an > 0.3 ? 0.6 : mira > 0.5 ? 0.1 : -0.7, mi: sa < 1 ? [0.8, 0.34 + 0.05 * tem, 0.1] : mezcla([0.6, -0.16, 0.3], [0.68, -0.2, 0.22], an), md: sa < 1 ? [-0.8, 0.34 - 0.05 * tem, 0.1] : mezcla([-0.62, -0.12, 0.3], [-0.5, -0.24, 0.4], an), ei: sa < 1 ? 1 : lerp(0.8, 0.35, an), ed: 1 }));
    // Baltasar asoma por detrás
    if (s > tR - 0.02) { const v = rebote(tramo(s, tR, tR + 0.22)), mi = tramo(s, 1.62, 1.74), al = tramo(s, 2.06, 2.16), y0 = lerp(0.5, 0.95, v), et = 0.467, qq = une({}, B_PLATO, { busto: 1, x: 0.195, y: y0, z: 1.52, esc: et, ry: -0.06, cab: [lerp(0.2, 0, mi), lerp(0, -0.35, suave(mi)) + 0.35 * suave(al), 0.05 * suave(mi)], mx: lerp(lerp(0, -0.85, mi), 0, al), my: lerp(-0.85, -0.1, Math.max(mi, al)), corY: 0.16 * Math.sin(PI * tramo(s, tR + 0.1, tR + 0.42)), abre: K.parpadea(s, 1.02) * 1.18, cejaA: 1.35 + 0.3 * Math.sin(PI * al), mundo: 1, mi: [0.262, 1.522, 1.9], md: [0.062, 1.527, 1.9], di: [0, 0.5, 0.9], dd: [0, 0.5, 0.9], pi: [0, -1, 0.4], pd: [0, -1, 0.4], fi: 0.55, fd: 0.55 }); Q.baltasar(qq); }
    // la carpeta cae y se queda apoyada
    if (s > TC - 0.16) { const k = tramo(s, TC - 0.15, TC), b = c > 0 ? Math.exp(-c * 11) * Math.sin(c * 30) : 0; Q.carpeta({ x: 0.004, y: lerp(2.05, 1.331, k * k) + 0.02 * b, z: 1.92, esc: 0.425, rx: -0.05, rz: lerp(0.35, -0.028, k) + 0.05 * b }); if (c >= 0) F.humo(s, TC, [0, 1.12, 1.96, 1], 0.32, 12); }
    Q.cristal(1 - 0.55 * tramo(s, 1.2, 1.5) - 0.45 * tramo(s, 1.5, 1.9), 0.35 + 0.65 * sale(tramo(a, 0, 0.07))); Q.esquirlas(s, TP, 540, 800); const pf = tramo(s, TP + 0.01, TP + 0.09), q = X.enPantalla(800, 560, 0.9); if (s < 1.05) Q.suelta('¡PAF!', '#e01442', { x: q[0], y: q[1], z: q[2], esc: 0.23 * rebote(pf) * (1 - tramo(s, 0.93, 1.05)), rz: 0.2 }); return;
  }
  // ——— el juez lee la carpeta y levanta la vista por encima de las gafas
  const a = s - TJ, up = suave(tramo(s, tU, tU + 0.16)), ba = suave(tramo(s, tU - 0.05, tU + 0.3)); Q.juzgado(); Q.mesa({ z: 0.62 }); camara(W, via(s, [[TJ, [0.1, 1.5, 2.75], [0, 1.24, 0]], [tU, [0.02, 1.48, 2.45], [0, 1.25, 0], 'r'], [tU + 0.14, [0, 1.46, 2.12], [0, 1.28, 0], 'g'], [D + 0.3, [0, 1.46, 2.0], [0, 1.29, 0], 'r']]));
  const yF = 1.0 - 0.075 * ba; Q.carpeta({ x: 0, y: yF + 0.006 * Math.sin(s * 5), z: 0.5, esc: 0.6, rx: -0.12 }); Q.juez(une({}, mix(une({}, J_SERIO, { my: -0.7, mx: 0.5 * Math.sin(a * 5.5) }), J_OJOS, up), { gaf: 0.35 + 0.65 * rebote(tramo(s, tU + 0.05, tU + 0.24)), cab: [0.16 - 0.12 * up, 0, 0], abre: lerp(0.75, 1.14 * (s > tU + 0.55 ? K.parpadea(s - tU - 0.55, 2.62) : 1), up), mundo: 1, mi: [0.44, yF - 0.1, 0.36], md: [-0.44, yF - 0.1, 0.36], di: [-0.6, 0.8, 0.0], dd: [0.6, 0.8, 0.0], pi: [0, 0, 1], pd: [0, 0, 1], fi: [0, 0.2, 0.2, 0.2], fd: [0, 0.2, 0.2, 0.2] }));
};

// 1 · La carroza de Huelva · el caramelo con mala leche · «¡ZAS!» en el ojo · la señora señala y él silba con aureola
const E1 = function (t, s, e, W, X, F, K, Q) {
  const D = e.fin - e.ini - 0.3, { tA, tZ, tD } = T1(e); borra(110 * pico(s, tA, 0.05), 0);
  if (s < tA) {   // ——— la carroza viene hacia nosotros
    const zc = lerp(-4.3, -3.1, s / tA), tr = Math.sin(s * 7), lz = [0.12, 0.72].map(x => tramo(s, x, x + 0.16) * (1 - tramo(s, x + 0.26, x + 0.5))), b = lz[0], b2 = lz[1]; Q.calle(t, { sz: -1.6, somb: 4.6 }); Q.carroza(t, { x: 0, y: 0.02 * Math.abs(tr), z: zc, rz: 0 }); camara(W, via(s, [[0, [0.85, 0.95, 2.6], [0.05, 1.75, -2.6]], [tA, [0.25, 1.2, 1.9], [0, 1.8, -2.6], 'r']]));
    Q.baltasar(une({}, B_RIE, { x: 0, y: 0.98 + 0.02 * Math.abs(tr), z: zc + 0.35, incl: 0.05 + 0.1 * Math.max(b, b2), lado: 0.05 * Math.sin(s * 5), cab: [0, 0.1 * Math.sin(s * 4), 0], md: mezcla([-0.5, 1.15, 0.2], [-0.55, 1.72, 0.42], b), dd: mezcla([-0.2, 0.6, 1], [-0.1, 1, 0.5], b), pd: [0, 0.4, 1], fd: 0.1, mi: mezcla([0.5, 1.15, 0.2], [0.55, 1.72, 0.42], b2), di: mezcla([0.2, 0.6, 1], [0.1, 1, 0.5], b2), pi: [0, 0.4, 1], fi: 0.1 }));
    Q.llueve(s + 1.2, 0, 99, { P: [-0.95, 2.7, zc + 0.9], aP: [0.5, 0.3, 0.5], V: [-0.3, 2.4, 2.6], aV: [1.3, 1.1, 1.3], n: 30, dura: 1.7, suelo: 0.05, esc: 1.1, sem: 1 }); Q.llueve(s + 1.2, 0, 99, { P: [0.95, 2.7, zc + 0.9], aP: [0.5, 0.3, 0.5], V: [0.3, 2.4, 2.6], aV: [1.3, 1.1, 1.3], n: 30, dura: 1.7, suelo: 0.05, esc: 1.1, sem: 5 });
    const tJ = tA - 0.3, j = Math.max(0, s - tJ), fr = 0.03 * Math.sin(s * 26), P = s < tJ ? [-0.5, 1.2, zc + 1.02] : [-0.5 + 2.2 * j, 1.2 + 3.6 * j - 4 * j * j, zc + 1.02 + 7 * j]; Q.caramelo(une({}, PILLO, { x: P[0], y: P[1], z: P[2], esc: 0.5, aplasta: s < tJ ? 1 - 0.28 * tramo(s, tJ - 0.18, tJ) + 0.05 * Math.sin(s * 13) : 1.15, rz: -j * 5, ry: 0.2, mx: 0.5, mi: [0.3 + fr, -0.16, 0.42], md: [-0.3 + fr, -0.16, 0.42], ei: 0.7, ed: 0.7 }));
  } else if (s < tD) {   // ——— directo al ojo
    const a = s - tA, ya = s >= tZ, z = s - tZ, L = tZ - tA; Q.calle(t, { sz: 0, somb: 3, luz: { cal: [1.7, -0.4, 1.9, 1.6, 0xffd6a0] } }); camara(W, via(s, [[tA, [-0.12, 1.46, 2.55], [0.0, 1.42, 0]], [tZ, [0.06, 1.42, 2.12], [0.1, 1.38, 0], 'r'], [tZ + 0.08, [0.02, 1.42, 2.35], [0.08, 1.38, 0], 'g'], [tD, [0.02, 1.42, 2.3], [0.08, 1.38, 0], 'r']]), sacude(s, [[tZ, 0.06]]));
    const u = a / L, v = u < 0.5 ? 0.72 * sale(u / 0.5) : 0.72 + 0.17 * tramo(u, 0.5, 0.88) + 0.11 * Math.pow(tramo(u, 0.88, 1), 2), sus = suave(tramo(u, 0.56, 0.68)); void D;
    const p = une({}, mix({ abre: 0.95, risa: 0.6, cejaA: 0.6, bw: 0.26, bu: 0, bd: 0.17, bt: 0.42, bl: 0.45, bc: 0.08 }, { abre: 1.25, ojoG: 1.2, pup: 0.5, cejaA: 1.4, bw: 0.1, bu: 0.04, bd: 0.08, bc: 0 }, sus), { x: 0.25, z: 0, ry: -0.26, mx: -0.5 * sus, my: 0.35, mi: [0.52, 1.5 + 0.05 * Math.sin(s * 14), 0.2], di: [0.2, 1, 0], pi: [0, 0, 1], fi: 0, md: [-0.42, 0.98, 0.42], dd: [-0.1, 0.4, 1], pd: [0, 1, 0.2], fd: 0.1 });
    if (ya) une(p, { mx: 0, abre: 1.1, pup: 0.6, cejaA: 1.2, bw: 0.13, bu: 0.03, bd: 0.1, bt: 0.4, cab: [-0.28 * Math.exp(-z * 5), 0.24 * Math.exp(-z * 5), -0.1], lado: -0.1 * Math.exp(-z * 4), tomate: rebote(tramo(z, 0.05, 0.26)), md: mezcla([-0.42, 0.98, 0.42], [-0.4, 1.28, 0.34], suave(tramo(z, 0.05, 0.25))) }); Q.senora(p); const O = Q.SRA.en('ojo');
    if (!ya) { const A = [-0.95, 2.05, 0.75], B = [O[0] - 0.05, O[1] + 0.02, O[2] + 0.14], P = mezcla(A, B, v); P[1] += 0.12 * Math.sin(PI * v); const pd = Math.sin(s * 40) * sus; Q.caramelo(une({}, mix(YUJU, APARTA, sus), { feliz: sus < 0.5 ? 1 : 0, x: P[0], y: P[1], z: P[2], esc: 0.29, ry: 0.75 - 0.35 * sus, rz: -0.35 + 0.35 * sus, mx: 0.4 * sus, mi: [0.62, 0.3 + 0.24 * pd, 0.42], md: [-0.62, 0.3 - 0.24 * pd, 0.42] })); if (sus < 0.5) K.mete && Q.rayas(0, [9, 9, 9], 0, 0, 0, 0); }
    else { F.golpe(0, s, tZ, [O[0], O[1], O[2] + 0.1], 0.36); const P = [O[0] - 0.02 - 1.3 * z, O[1] + 1.5 * z - 5 * z * z, O[2] + 0.2 + 0.8 * z]; Q.caramelo(une({}, PLASTA, { x: P[0], y: P[1], z: P[2], esc: 0.29, rz: z * 12, plano: 0.5 * Math.exp(-z * 14) })); const q = X.enPantalla(300, 640, 1.2); Q.suelta('¡ZAS!', '#e01442', { x: q[0], y: q[1], z: q[2], esc: 0.34 * rebote(tramo(z, 0, 0.1)), rz: -0.16 }); }
  } else {   // ——— «y denuncia al Rey Mago»
    const a = s - tD, L = D + 0.3 - tD, se = rebote(tramo(s, tD + 0.02, tD + 0.2)), hi = rebote(tramo(s, tD + 0.16, tD + 0.36)); Q.calle(t, { sz: 0, somb: 3, luz: { cal: [1.7, -0.2, 1.9, 1.8, 0xffd6a0] } }); camara(W, via(s, [[tD, [0.05, 1.42, 3.0], [0.02, 1.18, 0]], [D + 0.3, [0, 1.4, 2.7], [0.02, 1.2, 0], 'r']]));
    Q.senora({ x: -0.38, z: 0.05, ry: 0.42, guina: 1, enf: 0.55, cejaT: 0.8, cejaA: -0.1, mx: 0.45, bw: 0.15, bu: 0.02, bd: 0.075 + 0.045 * Math.abs(Math.sin(s * 13)), bt: 0.4, bc: -0.03, cab: [0, 0.1, 0.03 * Math.sin(s * 13)], tomate: 1, hielo: hi, mi: mezcla([0.4, 0.8, 0.3], [0.5, 1.03 + 0.02 * Math.sin(s * 22), 0.42], se), di: [1, 0.16, 0.05], pi: [0, -1, 0.2], fi: [0.9, 0, 1, 1], md: mezcla([-0.36, 0.95, 0.3], [-0.36, 1.42, 0.36], hi), dd: [0.55, 0.7, 0.1], pd: [0.6, 0, -0.8], cd: [-1, -0.4, 0.1], fd: 0.3 });
    Q.baltasar(une({}, B_PLATO, { x: 0.46, z: -0.3, ry: -0.42, mx: -0.45, my: 0.05, abre: 1.18 * K.parpadea(s, 0.2), cab: [0, -0.1, 0.05 * Math.sin(s * 5)], incl: -0.05, mi: [0.06, 1.0, 0.36], di: [-1, 0.45, 0.2], pi: [0, 0, -1], ci: [1, -0.5, 0.2], fi: 0.1, md: [-0.46, 1.16, 0.34], dd: [-0.35, 1, 0.1], pd: [0, 0, 1], fd: 0.05 }));
    const u = a / L, x = lerp(0.2, -0.32, u), bo = Math.abs(Math.sin(s * 11)); Q.caramelo(une({}, ANGEL, { x, y: 0.79 + 0.05 * bo, z: 0.78, esc: 0.33, t: s, ry: -0.25, rz: 0.1 * Math.sin(s * 11), mx: 0.5, aur: rebote(tramo(a, 0.1, 0.35)), aplasta: 1 - 0.1 * (1 - bo), bw: 0.032, bu: 0.018, bd: 0.02, bc: 0, mi: [0.5, -0.24, -0.1], md: [-0.5, -0.24, -0.1], ei: 0.7, ed: 0.7 }));
  }
};

// 2 · El juez levanta un dedo · oso, tren y pelota «De: Baltasar» · se enternece · los tapa con la toga y el tren sigue por debajo
const E2 = function (t, s, e, W, X, F, K, Q) {
  const D = e.fin - e.ini - 0.3, { tA, tB, tC } = T2(e), YM = Q.YM; borra(90 * pico(s, tA, 0.05), 0); Q.juzgado(); Q.mesa({ z: 0.62 });
  if (s < tA) {   // ——— «primera duda»
    camara(W, via(s, [[0, [-0.15, 1.5, 2.6], [0.02, 1.26, 0]], [tA, [0.05, 1.47, 2.1], [0.05, 1.3, 0], 'r']])); const u = rebote(tramo(s, 0.04, 0.24)); Q.juez(une({}, J_SERIO, { abre: 0.8 * K.parpadea(s, 1.9), cejaA: 0.3, cab: [0.04, 0.06, 0.03], bw: 0.12 + 0.03 * Math.sin(s * 19), bu: 0.008, bd: 0.03 + 0.03 * Math.abs(Math.sin(s * 11)), bc: -0.02, mi: mezcla([0.3, 0.95, 0.4], [0.4, 1.32, 0.42], u), di: [0.02, 1, 0.05], pi: [0, 0, 1], fi: [1, 0, 1, 1], ci: [1, -0.6, 0], md: [-0.28, 0.93, 0.46], dd: [1, 0, 0.3], pd: [0, -1, 0], fd: 0.3 })); Q.caramelo(une({}, GULP, { x: -0.265, y: YM + 0.13 + 0.008 * Math.sin(s * 40), z: 0.72, esc: 0.32, t: s, ry: 0.4, mx: 0.7, my: 0.55, mi: [0.6, -0.16, 0.3], md: [-0.62, -0.16, 0.2] })); return;
  }
  const ap = (t0) => rebote(tramo(s, t0, t0 + 0.24)), ti = suave(tramo(s, tB, tB + 0.2)), ta = suave(tramo(s, tC, tC + 0.32)), tapado = s > tC + 0.1; camara(W, via(s, [[tA, [0.2, 1.62, 3.05], [0.02, 1.1, 0.1]], [tB, [0.06, 1.56, 2.82], [0.01, 1.09, 0.1], 'r'], [tC, [-0.03, 1.54, 2.74], [0, 1.08, 0.1], 'r'], [D + 0.3, [0.05, 1.54, 2.64], [0.01, 1.07, 0.1], 'r']]), sacude(s, [[tC + 0.2, 0.03]]));
  const u0 = 0.9 + (s - tA) * 0.85, fv = (u) => [0.12 + 0.3 * Math.cos(u / 0.27 + 2.4), 0.84 + 0.13 * Math.sin(u / 0.27 + 2.4)], PT = fv(u0), yo = 0.56 * 1.1, bo = Math.abs(Math.sin((s - tA) * 6.4)) * 0.26 * Math.exp(-(s - tA) * 1.3), osoX = -0.335, peX = 0.41;
  if (!tapado || ta < 0.98) { const a1 = ap(tA + 0.02), a2 = ap(tA + 0.14), a3 = ap(tA + 0.2); if (ta < 0.45) Q.oso({ x: osoX, y: YM - 0.7 * (1 - a1), z: 0.6, esc: 1.1, ry: 0.16, cabZ: 0.12 * Math.sin(s * 6), cabY: 0.2 * ti, bi: 0.4 + 0.5 * Math.abs(Math.sin(s * 8)) * (1 - ti), bd: 0.3 }); if (ta < 0.6) Q.tren(u0, fv, YM - 0.4 * (1 - a2), 0.8); if (ta < 0.85) Q.pelota({ x: peX, y: YM + bo + 0.5 * (1 - a3), z: 0.52, gz: 0.4 + (s - tA) * 2 * Math.exp(-(s - tA) * 1.2), esc: 0.8 }); if (ta < 0.6 && s > tA + 0.2) F.humo(s, tA + 0.24 + 0.3 * Math.floor((s - tA - 0.24) / 0.3), [PT[0] + 0.06, YM + 0.36, PT[1]], 0.3, 5, [-0.1, 0.4], 0.5); }
  if (ta > 0.02) { const lb = [[osoX, 0.62, yo * 0.94 * tramo(ta, 0.1, 0.35), 0.2], [peX, 0.56, 0.3 * tramo(ta, 0.75, 1), 0.17], [PT[0], PT[1], 0.25 * tramo(ta, 0.4, 0.7) + 0.015 * Math.sin(s * 60), 0.13], [fv(u0 - 0.34)[0], fv(u0 - 0.34)[1], 0.18 * tramo(ta, 0.4, 0.7), 0.12]]; Q.PANO({ orejas: [-1, 1].map(k => [osoX + 0.125 * k, 0.6, 0.1 * tramo(ta, 0.2, 0.4), 0.045]), y: YM, x0: -0.6, x1: lerp(-0.58, 0.72, ta), z0: 0.3, z1: 1.32, fr: 1.1, bultos: lb, t: s }); }
  // la cara del juez: susto → ternura → muy digno
  const base = mix(mix(J_OJOS, J_TIERNO, ti), une({}, J_SERIO, { abre: 0.62, my: 0.55, bw: 0.13, bc: 0.02, cejaA: 0.7, cejaT: -0.1 }), ta), sil = tapado ? tramo(s, tC + 0.36, tC + 0.44) : 0; if (sil > 0) une(base, { bw: lerp(base.bw, 0.05, sil), bu: 0.03 * sil, bd: 0.034 * sil, bc: 0 });
  Q.juez(une({}, base, { x: 0.13 * ti * (1 - 0.4 * ta), cab: [lerp(0.14, 0.1, ti) * (1 - ta) - 0.06 * ta, lerp(0.0, -0.3, ti) * (1 - ta), 0.12 * ti * (1 - ta)], mx: lerp(lerp(0.3 * Math.sin(s * 9), -0.55, ti), 0.5, ta), my: lerp(-0.5, -0.2, ti) * (1 - ta) + 0.6 * ta, mundo: 1, md: mezcla(mezcla([-0.5, 1.12, 0.3], [-0.3, YM + 0.62, 0.62], ti), [-0.5, YM + 0.12, 0.8], ta), dd: mezcla([-0.3, 1, 0.1], [0.1, -0.2, 1], ti), pd: mezcla([0, 0, 1], [0, -1, 0.2], ti), fd: 0.15, mi: mezcla(mezcla([0.5, 1.12, 0.3], [0.34, YM + 0.12, 0.62], ti), mezcla([-0.42, YM + 0.5, 0.95], [0.62, YM + 0.2, 0.8], ta), tramo(s, tC - 0.12, tC)), di: ta > 0 ? [0.4, 0, 1] : mezcla([0.3, 1, 0.1], [-1, 0, 0.4], ti), pi: mezcla([0, 0, 1], [0, -1, 0], Math.max(ti, ta)), fi: 0.15 }));
  if (tapado && s > tC + 0.42) { const c = s - tC - 0.42, q = X.enPantalla(700, 1000, 1.5); Q.suelta('¡CHU-CHÚ!', '#e01442', { x: q[0], y: q[1] + 0.05 * c, z: q[2], esc: 0.42 * rebote(tramo(c, 0, 0.14)), rz: 0.1 + 0.04 * Math.sin(s * 30) }); F.humo(s, tC + 0.44, [0.66, YM + 0.12, 0.9], 0.42, 10, [0.2, 0.5], 0.8); }
};

// 3 · El mapa se desenrolla · corona que brilla · pasaporte de oro: PAÍS DE ORIGEN · sello ¿INMUNIDAD? · Baltasar silba y el caramelo se cuela con su corona de cartón
const E3 = function (t, s, e, W, X, F, K, Q) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, { tB, tS } = T3(e); borra(90 * pico(s, tB, 0.05), 0); Q.juzgado({ sinSillon: 1 });
  if (s < tB) {   // ——— el mapa y el rey
    const u = Math.min(1, 1.06 * sale(tramo(s, 0.02, 0.36))), re = R[1].ini, br = Math.exp(-Math.max(0, s - re) * 3) * (s >= re ? 1 : 0); camara(W, via(s, [[0, [0.25, 1.5, 3.5], [0.02, 1.36, -0.2]], [tB, [-0.05, 1.46, 3.0], [0, 1.4, -0.2], 'r']]), sacude(s, [[0.34, 0.03]])); Q.mapa({ x: 0.14, y: 2.16, z: -0.75, u, t: s, esc: 1.12 });
    Q.baltasar(une({}, B_NOBLE, { x: -0.27, z: 0.25, ry: 0.22, cab: [-0.06 - 0.06 * tramo(s, re, re + 0.2), 0.05, 0], abre: 0.92 * K.parpadea(s, 0.9), mx: 0.15, bw: 0.21, bc: 0.13, mi: mezcla([0.34, 0.78, 0.26], [0.26, 1.72, 0.2], suave(tramo(s, re - 0.12, re + 0.08))), di: [-0.35, 1, -0.1], pi: [-0.6, 0, -0.6], fi: [0.6, 0, 1, 1], ci: [1, -0.3, 0.1], md: [-0.36, 0.76, 0.24], dd: [1, 0, 0.2], pd: [0, 0, -1], fd: 0.5 })); const c = Q.BAL.en([0, 1.84, 0.2]); if (br > 0.02) { X.halo({ x: c[0], y: c[1], z: c[2], esc: 1.0 * br + 0.2, op: 0.9 * br, color: 0xffe9a0 }); F.chispas(s, re, [c[0], c[1], c[2] + 0.05], 0.8, 16); }
    const ca = rebote(tramo(s, 0.5, 0.72)); Q.caramelo(une({}, PILLO, { x: 0.46, y: lerp(0.2, 0.72, ca), z: 0.6, esc: 0.42, t: s, som: 1, ry: -0.2, mx: -0.5, my: 0.3, rz: 0.08 * Math.sin(s * 8), mi: [0.62, -0.22, 0.2], md: [-0.62, -0.22, 0.2] })); void M; return;
  }
  // ——— el pasaporte
  const a = s - tB, ab = suave(tramo(s, tB + 0.02, tB + 0.3)), se = sale(tramo(s, tS, tS + 0.07)), hu = s >= tS ? imp(s, tS, 9) : 0; camara(W, via(s, [[tB, [-0.04, 1.31, 3.02], [0, 1.18, 0.3]], [D + 0.3, [0.02, 1.3, 2.82], [0.01, 1.18, 0.3], 'r']]), sacude(s, [[tS, 0.05]])); Q.mapa({ x: 0.2, y: 2.12, z: -1.15, u: 1, t: s, esc: 1.12 });
  const PP = [-0.065, 1.04 - 0.03 * hu, 0.95]; Q.pasaporte({ x: PP[0], y: PP[1], z: PP[2], esc: 0.69, abre: 0.78 * ab, sello: s >= tS ? se : 0, rz: -0.02, ry: -0.04 }); if (s >= tS) F.humo(s, tS, [0.16, 0.74, 1.0], 0.22, 9);
  const sil = 0.5 + 0.5 * Math.sin(s * 9); Q.baltasar(une({}, B_SILBA, { x: -0.36, y: 0.33, z: -0.3, esc: 0.86, ry: 0.16, abre: 0.98 * K.parpadea(s, 1.4), cab: [-0.06, -0.06, 0.05 * Math.sin(s * 4.5)], lado: 0.03 * Math.sin(s * 4.5), bw: 0.06, bu: 0.036 + 0.018 * sil, bd: 0.04 + 0.016 * sil, corY: 0.05 * hu, mundo: 1, mi: [PP[0] - 0.03, PP[1] - 0.02, PP[2] - 0.05], di: [0.6, 0.5, 0.4], pi: [0, 0, -1], fi: 0.5, ci: [0.6, -1, 0], md: [-0.7, 0.9, 0.1], dd: [1, 0.2, 0.1], pd: [0, 0, -1], fd: 0.4 })); { const b = Q.BAL.en('boca'); for (let i = 0; i < 3; i++) { const q = ((a * 1.1 + i / 3) % 1); Q.suelta(i % 2 ? '♫' : '♪', '#0a9a5e', { x: b[0] + 0.08 + 0.4 * q, y: b[1] + 0.02 + 0.2 * q + 0.05 * Math.sin(q * 9 + i), z: b[2] + 0.12, esc: (0.5 + 0.4 * q) * Math.min(1, q * 6), op: 1 - tramo(q, 0.75, 1), rz: 0.3 * Math.sin(a * 9 + i) }); } }
  const ca = rebote(tramo(s, tB + 0.25, tB + 0.5)); Q.caramelo(une({}, s >= tS + 0.1 ? YUJU : ANGEL, { aur: 0, x: 0.255, y: lerp(1.2, 1.42, ca) + 0.015 * Math.abs(Math.sin(s * 8)), z: 0.84, esc: 0.23, t: s, som: 1, ry: -0.25, mx: -0.5, my: -0.3, rz: 0.08 * Math.sin(s * 8), mi: [0.66, 0.18, 0.2], md: [-0.6, -0.2, 0.2], ed: 0.5 }));
};

// 4 · El mazo sella ARCHIVADO · fiesta · el dedo del juez busca culpable · cruza la plaza y da con el ayuntamiento, que traga saliva
const E4 = function (t, s, e, W, X, F, K, Q) {
  const D = e.fin - e.ini - 0.3, { tM, tB, tC, tD, tP, tT, tG } = T4(e), YM = Q.YM; borra(100 * Math.max(pico(s, tB, 0.05), pico(s, tP, 0.07)), 0);
  if (s < tB) {   // ——— ¡pum!
    const ya = s >= tM, z = s - tM, lev = ya ? 1.5 * sale(tramo(z, 0.07, 0.3)) : lerp(1.0, 1.25, suave(tramo(s, 0, tM - 0.13))) - 1.25 * Math.pow(tramo(s, tM - 0.12, tM), 2); Q.juzgado(); Q.mesa({ z: 0.62, sinLampara: 1 }); camara(W, via(s, [[0, [0.12, 2.35, 1.95], [0, 0.9, 0.74]], [tM, [0.03, 2.15, 1.7], [0, 0.88, 0.74], 'r'], [tB, [0, 2.06, 1.62], [0, 0.88, 0.75], 'r']]), sacude(s, [[tM, 0.09]]));
    Q.juez(une({}, J_SERIO, { incl: 0.1, cab: [0.1, 0, 0], enf: 0.4, bt: 0.4, bd: 0.03, mundo: 1, mi: ya ? [0.62, YM + 0.24, 0.66] : [0.62, YM + 0.2 + 0.62 * Math.sin(lev), 0.62], di: [-0.6, 0.2, 0.6], fi: 1, md: [-0.5, YM + 0.04, 0.6], dd: [0.6, 0, 0.6], pd: [0, -1, 0], fd: 0.1 })); Q.carpeta({ x: -0.02, y: YM + 0.03 - 0.012 * (ya ? imp(s, tM, 9) : 0), z: 0.78, rx: -PI / 2 + 0.12, rz: 0.03, esc: 0.62, sello: ya ? sale(tramo(z, 0, 0.05)) : 0 });
    Q.mazo({ x: -0.02 + 0.75 * (ya ? sale(tramo(z, 0.07, 0.32)) : 0), y: YM + 0.06 + 0.32 * lev, z: 0.78 - 0.1 * lev, giro: lev, ry: 0.35 }); F.humo(s, tM, [0, YM + 0.03, 0.55, 1], 0.55, 14); F.chispas(s, tM, [0, YM + 0.1, 0.95], 0.9, 20); return;
  }
  if (s < tC) {   // ——— «no es delito»: fiesta
    const a = s - tB, sa = Math.abs(Math.sin(a * 6.4)); Q.juzgado({ sinSillon: 1 }); camara(W, via(s, [[tB, [0.2, 1.3, 3.2], [0.02, 1.25, 0]], [tC, [-0.06, 1.28, 2.85], [0.02, 1.26, 0], 'r']])); F.confeti(s, tB - 0.1, [-0.5, 1.2, 0.6], 1.1, 70, 2.4); F.confeti(s, tB - 0.02, [0.55, 1.2, 0.5], 1.1, 70, 2.4);
    Q.baltasar(une({}, B_RIE, { x: -0.24, z: 0, y: 0.05 * sa, ry: 0.15, lado: 0.05 * Math.sin(a * 6.4), cab: [-0.1, 0.12, 0], corY: 0.1 * (1 - sa), mi: [0.42, 1.4 + 0.05 * sa, 0.3], di: [0.4, 1, 0.1], pi: [0, 0, 1], fi: 0, md: [-0.52, 1.5, 0.24], dd: [-0.1, 1, 0], pd: [0, 0, 1], fd: 1, cd: [-1, -0.4, 0] })); Q.caramelo(une({}, YUJU, { x: 0.45, y: 0.98 + 0.3 * sa, z: 0.35, esc: 0.44, rz: -0.2 - 6.283 * suave(tramo(a, 0.05, 0.5)), t: s, aplasta: 0.9 + 0.2 * sa, mi: [0.8, 0.34, 0.1], md: [-0.8, 0.34, 0.1] })); return;
  }
  const dedo = (P, L, o) => { Q.juez(une({}, J_SERIO, { mundo: 1, Li: L, mi: P, fi: [1, 0, 1, 1], ci: [0, -1, 0.2] }, o)); };
  if (s < tP) {   // ——— el dedo señala a uno, al otro… y sigue
    const a = s - tC, pa = suave(tramo(s, tD - 0.06, tD + 0.14)), no = tramo(s, tP - 0.42, tP - 0.36), wag = 0.09 * Math.sin((s - tP + 0.42) * 24) * no, ent = sale(tramo(a, 0, 0.16)); Q.juzgado({ sinSillon: 1 }); camara(W, via(s, [[tC, [0.0, 1.32, 2.85], [0.02, 1.24, 0]], [tP, [0.06, 1.31, 2.6], [0.05, 1.22, 0], 'r']]));
    const P = [lerp(-1.3, lerp(-0.42, 0.12, pa), ent) + wag, lerp(1.22, 1.1, pa) + 0.12 * no, 0.62]; dedo(P, 1.5, { x: -1.75, z: 0.45, ry: 0.5, di: [1, no * 1.2, 0.05], pi: [0, -1, 0.3] });
    Q.baltasar(une({}, mix(B_PLATO, { abre: 0.9, bw: 0.17, bc: 0.06, cejaA: 0.9, cejaT: -0.5, risa: 0.3 }, pa), { x: -0.06, z: -0.15, ry: -0.12, mx: lerp(-0.6, 0.75, pa), my: -0.35, biz: 0, cab: [0.06, 0.12 * Math.sin(a * 22) * (1 - pa) + 0.2 * pa, 0], incl: -0.08 * (1 - pa), mi: [0.34, 1.02, 0.3], di: [-0.3, 1, 0.1], pi: [0, 0, 1], fi: 0.05, md: [-0.42, 0.92, 0.28], dd: [-0.5, 1, 0.1], pd: [0, 0, 1], fd: 0.05 }));
    const gu = tramo(s, tD + 0.1, tD + 0.2); Q.caramelo(une({}, gu > 0 ? GULP : ANGEL, { x: 0.47, y: 0.98 + 0.012 * Math.sin(s * 50) * gu, z: 0.42, esc: 0.46, t: s, aur: 1 - gu, ry: -0.35, mx: gu > 0 ? -0.75 : 0.4, my: gu > 0 ? 0.0 : 0.6, aplasta: 1 - 0.1 * gu, mi: mezcla([0.6, -0.2, 0.2], [0.72, 0.36, 0.2], gu), md: mezcla([-0.6, -0.2, 0.2], [-0.72, 0.36, 0.2], gu) })); if (gu > 0) [0, 1].forEach(i => { const q = ((s * 1.8 + i * 0.5) % 1); X.pon(F.gota(i), { x: 0.47 + (i ? 0.2 : -0.16), y: 1.26 - 0.28 * q, z: 0.6, esc: 0.9 * Math.sin(PI * q) + 0.01 }); }); return;
  }
  // ——— la plaza: el dedo cruza y toca al ayuntamiento
  const a = s - tP, ll = suave(tramo(s, tP + 0.05, tT)), toc = s - tT, ya = toc >= 0, tb = ya ? Math.exp(-toc * 6) * Math.sin(toc * 30) : 0, gl = tramo(s, tG + 0.1, tG + 0.62); Q.plaza(); camara(W, via(s, [[tP, [-0.35, 1.35, 5.0], [0, 1.42, 0]], [tT, [-0.05, 1.32, 4.55], [0.02, 1.34, 0], 'r'], [tT + 0.12, [0.02, 1.26, 4.0], [0.03, 1.22, 0], 'g'], [D + 0.3, [0.05, 1.24, 3.55], [0.03, 1.16, 0], 'r']]), sacude(s, [[tT, 0.04]]));
  const t2 = tG - 0.95, to2 = s - t2, dos = to2 >= 0, yo = suave(tramo(s, tT + 0.3, tT + 0.5)) * (1 - suave(tramo(s, t2 - 0.08, t2 + 0.06))), tb2 = dos ? Math.exp(-to2 * 6) * Math.sin(to2 * 30) : 0, em = Math.max(ya ? Math.exp(-toc * 5) : 0, dos ? Math.exp(-to2 * 5) : 0);
  let cul = ya ? mix({ abre: 1.2, ojoG: 1.1, pup: 0.55, cejaA: 1.0, cejaT: -0.6, bw: 0.17, bu: 0.012, bd: 0.014, bo: 0.02, bc: -0.03, rubor: 1 }, { abre: 1.05, ojoG: 1.04, pup: 0.85, cejaA: 1.4, cejaT: -0.7, bw: 0.1, bu: 0.03, bd: 0.05 + 0.03 * Math.abs(Math.sin(s * 15)), bo: 0, bc: 0, rubor: 0.8 }, yo) : { abre: 0.85, mx: 0.6, my: 0.6, cejaA: 0.7, bw: 0.09, bu: 0.05, bd: 0.055, bc: 0 }; if (gl > 0 && gl < 1) une(cul, { bw: 0.08, bu: 0.006, bd: 0.006, bo: 0, bc: -0.02 });
  const mR = [1.02, 0.45, 0.3], mL = [-1.02, 0.45, 0.3], yoP = [0.3, 0.45 + 0.03 * Math.sin(s * 15), 0.62], ner = [0.6, 0.36, 0.66]; Q.ayunta(une({}, cul, { x: 0.06, z: -0.2, ry: -0.06, t: s, hora: 0.8 + a * 0.02, mx: ya ? lerp(lerp(-0.75, 0.1, yo), 0.05, suave(tramo(s, tG - 0.2, tG))) : cul.mx, my: ya ? lerp(-0.35, 0, yo) : cul.my, aplasta: 1 + 0.07 * tb + 0.06 * tb2 - 0.05 * Math.sin(PI * gl), lado: 0.035 * em * Math.cos((dos ? to2 : Math.max(0, toc)) * 22), traga: gl, abre: ya ? 1.2 * K.parpadea(s, 1.1) : 0.85, camp2: 0.5 * em * Math.sin(s * 18), mi: ya ? mezcla(mezcla(mR, ner, suave(tramo(toc, 0.1, 0.3))), yoP, yo) : mR, md: ya ? mezcla(mL, [-1.1, 1.05, 0.4], suave(tramo(toc, 0.1, 0.3))) : mL, di: ya ? [-0.8, 0.6, -0.1] : null, dd: ya ? [-0.2, 1, 0.1] : null, pd: [0, 0, 1], pi: [0, 0, -1], fi: ya ? 0.25 + 0.6 * (1 - yo) : 0.2 }));
  const pin = (ya ? 0.16 * Math.sin(PI * tramo(toc, 0.06, 0.4)) : 0) * 1 + 0.13 * Math.sin(PI * tramo(s, t2 - 0.3, t2)), P = [lerp(-1.9, -0.63, ll) - pin, lerp(1.2, 0.84, ll) + 0.12 * Math.sin(PI * ll), lerp(1.2, 0.4, ll) + 0.15 * pin]; dedo(P, 2.0, { x: -2.6, z: 1.3, ry: 0.4, di: [1, 0.02, -0.22], pi: [0, -1, 0.3], ci: [0, -1, 0] }); F.chispas(s, t2, [-0.36, 0.86, 0.36], 0.6, 12);
  if (ya) { F.chispas(s, tT, [-0.44, 0.84, 0.42], 0.7, 14); [0, 1, 2, 3].forEach(i => { const q = ((s * 1.5 + i * 0.27) % 1), k = i % 2 ? 1 : -1; X.pon(F.gota(i), { x: 0.06 + k * (0.62 + 0.06 * i), y: 1.55 - 0.55 * q, z: 0.24, esc: 2.1 * Math.sin(PI * q) * tramo(toc, 0.1, 0.3) + 0.01 }); }); } if (gl > 0.25) { const q = X.enPantalla(815, 1262, 2.6); Q.suelta('¡GLUP!', '#2a6fae', { x: q[0], y: q[1], z: q[2], esc: 0.5 * rebote(tramo(gl, 0.25, 0.5)), rz: -0.12 }); }
};

// 5 · «Vuelva usted mañana» · se hincha · ¡9.961 €! y el caramelo haciendo surf
const E5 = function (t, s, e, W, X, F, K, Q) {
  const D = e.fin - e.ini - 0.3, { tB, tC } = T5(e); Q.plaza({ somb: 3.2 }); const caja_ = (o) => Q.ayunta(une({ x: 0.0, z: -0.2 }, o));
  if (s < tB) {   // ——— se hace el sueco
    camara(W, via(s, [[0, [0.12, 1.2, 4.1], [0.02, 1.16, 0]], [tB, [0.02, 1.14, 3.5], [0.02, 1.08, 0], 'r']])); const to = [0.22, 0.42, 0.62].reduce((q, x) => q + (s >= x ? Math.exp(-(s - x) * 16) : 0), 0); caja_({ cierra: 1 + 0.02 * to, abre: 0.8 * K.parpadea(s, 0.4), mx: 0.85 * Math.sin(s * 3 + 0.8), my: 0.75, cejaA: 1.0, cejaT: -0.2, aplasta: 1 + 0.015 * to, rubor: 0.5, mi: [0.98, 0.72, 0.5], md: [-0.98, 0.72, 0.5], ci: [1, 0.2, 0], cd: [-1, 0.2, 0] });
    const g = to > 0.4 ? 1 : 0; Q.caramelo(une({}, { abre: 0.8, enf: 0.5, cejaT: 0.8, bw: 0.07, bu: 0.004, bd: 0.03, bc: -0.03, bt: 0.4, mx: -0.6, my: 0.4 }, { x: 0.37, y: 0.4 + 0.03 * g, z: 0.75, esc: 0.4, t: s, ry: -0.5, rz: 0.08 * g, md: [-0.5, 0.22 + 0.1 * g, -0.25 * g - 0.05], ed: 0.5, mi: [0.55, -0.24, 0.2] })); return;
  }
  if (s < tC) {   // ——— llega la sentencia y se va hinchando
    const a = s - tB, L = tC - tB, u = a / L, lle = sale(tramo(a, 0.0, 0.22)), en = suave(tramo(u, 0.56, 0.72)), inf = suave(tramo(u, 0.64, 1)), vi = Math.sin(s * 55) * inf; camara(W, via(s, [[tB, [0.0, 1.16, 3.75], [0.0, 1.12, 0]], [tC, [0, 1.12, 3.15], [0.0, 1.02, 0], 'r']]), [0.012 * vi, 0.008 * Math.cos(s * 47) * inf]);
    caja_({ cierra: 1, abre: 1.2, ojoG: 1 + 0.16 * inf, pup: 1 - 0.45 * inf, my: lerp(-0.6, 0, inf), mx: 0, cejaA: 0.9 + 0.5 * inf, cejaT: -0.5, rubor: 0.4 + 0.7 * inf, aplasta: 1 - 0.07 * inf + 0.012 * vi, lado: 0.012 * vi, mi: mezcla([0.98, 0.72, 0.5], [0.5, 0.62, 0.78], inf), md: mezcla([-0.98, 0.72, 0.5], [-0.5, 0.62, 0.78], inf), di: [-0.6, 0.8, 0], dd: [0.6, 0.8, 0], pi: [0, 0, -1], pd: [0, 0, -1], camp2: 0.4 * vi });
    if (en < 1) F.papel('sentencia', { x: lerp(1.5, 0, lle), y: lerp(lerp(1.6, 0.98, lle), 0.6, en), z: lerp(1.35, 0.2, en), rx: -0.9 * en, rz: lerp(-0.8, 0.03 * Math.sin(s * 9), lle), esc: lerp(0.74, 0.46, en) }, (x, w, h) => { x.fillStyle = '#fffdf6'; x.fillRect(0, 0, w, h); x.fillStyle = '#c9152c'; x.fillRect(0, 0, w, 270); X.centra(x); x.fillStyle = '#ffffff'; X.letra(x, 'SENTENCIA', '900', 160, w - 80, X.IND); x.fillText('SENTENCIA', w / 2, 145); x.fillStyle = '#161b2c'; X.letra(x, 'A PAGAR', '900', 230, w - 110, X.IND); x.fillText('A PAGAR', w / 2, 480); X.letra(x, 'el ayuntamiento', '800', 100, w - 160, X.IN); x.fillText('el ayuntamiento', w / 2, 660); for (let i = 0; i < 7; i++) { x.fillStyle = '#c9d0de'; x.fillRect(90, 800 + i * 74, i === 6 ? 420 : w - 180, 28); } });
    Q.caramelo(une({}, GULP, { x: 0.45, y: 0.32, z: 0.85, esc: 0.32, t: s, ry: -0.45, mx: -0.7, my: 0.4, mi: [0.7, 0.3, 0.2], md: [-0.7, 0.3, 0.2] })); return;
  }
  // ——— la cascada
  const a = s - tC, ab = rebote(tramo(a, 0, 0.12)), va = Math.sin(s * 21); camara(W, via(s, [[tC, [0, 1.12, 3.1], [0, 1.0, 0]], [tC + 0.16, [0.02, 1.36, 4.35], [0.0, 1.06, 0], 'g'], [D + 0.3, [-0.12, 1.32, 3.95], [0.0, 1.04, 0], 'r']]), sacude(s, [[tC, 0.1], [tC + 0.12, 0.05]]));
  caja_({ cierra: 0, abre: 1.24, ojoG: 1.14, pup: 0.6, cejaA: 1.3 + 0.1 * va, cejaT: -0.3, my: -0.5, mx: 0.2 * Math.sin(s * 5), rubor: 1, bw: 0.42 * ab, bu: 0.05, bd: 0.27 * ab + 0.02 * va, bt: 0.18, bl: 0.45, bc: 0.02, aplasta: 1 + 0.03 * va * Math.exp(-a * 1.5), mi: [1.08, 1.2 + 0.05 * va, 0.4], md: [-1.08, 1.2 - 0.05 * va, 0.4], di: [0.3, 1, 0.1], dd: [-0.3, 1, 0.1], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0, camp2: 0.6 * Math.sin(a * 16) * Math.exp(-a * 1.2) });
  X.lluvia(s, tC, { n: 230, dur: 2.2, de: [0, 0.58, 0.28], abre: [0.3, 0.06, 0.04], v: [0, 1.5, 2.1], dv: [0.9, 0.9, 0.8], esc: 1.05, sem: 3 }); F.golpe(1, s, tC, [0, 0.6, 0.4], 0.55); golpeT('e5', '9.961 €', s, tC + 0.1, { px: 540, py: 640, d: 2.2, alto: 255, max: 960, mat: OROC, rz: -0.02 }, 13);
  const v = tramo(a, 0.16, 1.7), q = [0.42 * Math.sin(v * 4.4) * (0.45 + 0.55 * v), 0.62 + 0.85 * Math.sin(PI * Math.min(1, v * 1.5)) * (1 - 0.5 * v) - 0.18 * v, 0.45 + 1.15 * v]; if (a > 0.14) { const in_ = 0.35 * Math.cos(v * 4.4) * (1 - tramo(v, 0.8, 1)); X.moneda(q[0], q[1] - 0.2, q[2], 0.35, s * 2, -in_, 2.5); Q.caramelo(une({}, YUJU, { x: q[0], y: q[1], z: q[2], esc: 0.42, t: s, rz: -in_, mi: [0.86, 0.1 + 0.1 * va, 0.1], md: [-0.86, 0.1 - 0.1 * va, 0.1] })); }
};

// 6 · Pergamino para hacer captura: Baltasar y el juez miran por encima; el caramelo salta de punto en punto
const E6 = function (t, s, e, W, X, F, K, Q) {
  const M = e.seg[0].marcas, D = e.fin - e.ini - 0.3, u = sale(tramo(s, 0.02, 0.4)), paso = s < M[0] - 0.05 ? 0 : s < M[1] - 0.05 ? 1 : s < M[3] - 0.02 ? 2 : s < M[4] - 0.05 ? 3 : 4; Q.juzgado({ sinSillon: 1 }); camara(W, via(s, [[0, [0, 1.3, 3.45], [0, 1.28, 0]], [0.5, [0, 1.3, 3.33], [0, 1.28, 0], 'g'], [D + 0.3, [0, 1.3, 3.27], [0, 1.28, 0], 'r']]), sacude(s, [[0.38, 0.03]]));
  Q.pergamino({ x: 0, y: 1.165, z: 0.95, esc: 0.645, u: Math.max(0.05, u), paso, rz: 0.004 * Math.sin(s * 2) }); const sal = rebote(tramo(s, 0.1, 0.36)), mir = -0.75 + 0.25 * (paso < 2 ? 1 : 0);
  Q.baltasar(une({}, B_NOBLE, { busto: 1, x: -0.36, y: lerp(0.3, 0.83, sal), z: 0.2, esc: 0.68, ry: 0.1, abre: 1.0 * K.parpadea(s, 0.7), mx: 0.25, my: mir, cab: [0.1, 0.05, 0], cejaA: 0.7, mundo: 1, mi: [-0.2, 1.2, 0.5], md: [-0.5, 1.2, 0.5] }));
  Q.juez(une({}, J_TIERNO, { x: 0.345, y: lerp(0.25, 0.79, sal), z: 0.2, esc: 0.72, ry: -0.1, abre: 1.0 * K.parpadea(s, 1.6), mx: -0.25, my: mir, cab: [0.1, -0.05, 0], cejaA: 0.9, gaf: 0.7, mundo: 1, mi: [0.5, 1.2, 0.5], md: [0.2, 1.2, 0.5] }));
  // el caramelo cae de punto en punto por el margen derecho
  const Y = [1.7, 1.384, 1.243, 1.103, 0.94], ts = [0.42, M[0] - 0.05, M[1] - 0.05, M[3] - 0.02, M[4] - 0.05], i = paso, v = i ? tramo(s, ts[i], ts[i] + 0.2) : 1, y0 = i ? Y[i - 1] : Y[0], yy = i ? lerp(y0, Y[i], v * v) : Y[0], bo = i && v >= 1 ? Math.exp(-(s - ts[i] - 0.2) * 9) * Math.cos((s - ts[i] - 0.2) * 24) : 0; if (s > 0.4) Q.caramelo(une({}, i === 4 && v >= 1 ? APARTA : i ? { abre: 1.05, mx: -0.7, cejaA: 0.6, bw: 0.09, bu: 0.004, bd: 0.05, bt: 0.4, bl: 0.4, bc: 0.03 } : ANGEL, { aur: 0, x: i === 4 ? lerp(0.455, 0.492, v) : i ? 0.455 : 0.02, y: yy + 0.01, z: 1.05, esc: i === 4 ? 0.15 : i ? 0.17 : 0.2, t: s, ry: -0.2, aplasta: 1 - 0.16 * bo + (v < 1 ? 0.14 : 0), rz: 0.05 * Math.sin(s * 9), md: i ? [-0.88, 0.02 + 0.06 * Math.sin(s * 13), 0.2] : [-0.7, -0.1, 0.2], ed: 0.45, mi: [0.62, 0.3, 0.2] }));
};

// 7 · La abuela, con el paraguas del revés · el caramelo asoma, coge carrerilla y salta hacia ti: empalma con el fotograma 0
const E7 = function (t, s, e, W, X, F, K, Q) {
  const { D, tB, tG } = T7(e); borra(0, 90 * pico(s, tG, 0.05));
  if (s >= tG) { VUELO(t, s - D, W, X, F, K, Q); return; }
  const cer = suave(tramo(s, tB, tB + 0.25)), an = Math.sin(s * 7.2); Q.calle(t, { sz: 0, somb: 3, luz: { cal: [1.8, -0.1, 1.9, 1.8, 0xffd6a0] } }); camara(W, via(s, [[0, [0.2, 1.68, 3.15], [0.02, 1.13, 0]], [tB, [-0.02, 1.62, 2.8], [0.02, 1.13, 0], 'r'], [tB + 0.24, [0.0, 1.56, 2.35], [0.03, 1.15, 0], 'g'], [tG, [0.0, 1.55, 2.25], [0.03, 1.17, 0], 'r']])); Q.valla({ z: 0.42, y: -0.12 });
  const co = Math.sin(s * 3.6), em = 0.5 + 0.5 * Math.sin(s * 5.2); F.abuela({ x: -0.29 + 0.03 * co, z: 0.04, esc: 1.06, lado: 0.07 * co, risa: 0.7, abre: 1.0 * K.parpadea(s, 0.8), my: s < tB ? 0.4 : -0.6, mx: s < tB ? 0.1 : 0.4, cejaA: 0.6, bw: 0.32, bu: 0, bd: 0.15 + 0.03 * Math.sin(s * 11), bt: 0.5, bl: 0.35, bc: 0.16, cab: [0, 0.1, 0.05 * co], mi: [0.3, 0.98, 0.6], di: [0.2, 1, 0.3], pi: [0, 0, -1], fi: 0.8, md: [-0.22, 0.74, 0.5], dd: [0.7, 0.4, 0.5], pd: [0, 1, 0], fd: 0.2, ci: [0.9, -0.5, 0.2], cd: [-0.9, -0.4, 0.1] });
  Q.juez(une({}, J_TIERNO, { x: 0.17, z: -0.95, ry: -0.06, y: 0.14 + 0.05 * Math.abs(Math.sin(s * 5)), risa: 1, bw: 0.24, bd: 0.13, bt: 0.45, bl: 0.4, my: 0.5, abre: 0.9 * K.parpadea(s, 1.8), mi: [0.5, 1.62 + 0.06 * an, 0.1], di: [0.2, 1, 0], pi: [0, 0, 1], fi: 0, md: [-0.42, 1.0, 0.2] })); Q.senora({ x: 0.6, z: -0.05, ry: -0.25, y: 0.03 * Math.abs(Math.sin(s * 6)), gafas: 1, bw: 0.25, bd: 0.15 + 0.03 * em, bt: 0.42, bl: 0.4, bc: 0.08, cejaA: 0.6, mi: [0.42, 1.42, 0.25], di: [0.1, 1, 0], fi: 0, pi: [0, 0, 1], md: [-0.36, 1.2 + 0.04 * em, 0.36], dd: [-0.1, 1, 0.2], pd: [0, 0, 1], fd: [0, 1, 1, 1] });
  const PU = [0.06, 0.62 + 0.012 * an, 0.78]; Q.paraguas({ x: PU[0], y: PU[1], z: PU[2], rz: 0.05 * co, rx: 0.1, esc: 0.86, lleno: Math.min(1, 0.45 + 0.6 * s / tB), ry: 0.2 }); Q.llueve(s + 1.5, 0, tB + 1.4, { P: [0.3, 3.1, 0.62], aP: [0.16, 0.3, 0.12], V: [0, -0.6, 0.3], aV: [0.1, 0.4, 0.1], g: 5.5, n: 15, dura: 0.78, esc: 1.05, sem: 9 }); Q.llueve(s + 1.5, 0, 99, { P: [0, 3.2, -1.2], aP: [1.8, 0.3, 0.7], V: [0, -0.4, 0.2], aV: [0.3, 0.4, 0.2], g: 5, n: 40, dura: 1.05, esc: 1, sem: 14 });
  if (s > tB) {   // asoma, mira a los lados, retrocede escarbando y sale disparado
    const a = s - tB, L = tG - tB, sa = rebote(tramo(a, 0.02, 0.24)), ca = tramo(a, L - 0.42, L - 0.16), sl = tramo(a, L - 0.14, L), x = lerp(0.12, -0.2, suave(ca)) + 0.45 * sl; Q.caramelo(une({}, PILLO, { x, y: lerp(0.8, 1.17, sa) + 0.02 * Math.sin(s * 30) * ca + 0.55 * sl, z: 0.98 + 1.0 * sl, esc: 0.44, t: s, mx: ca > 0.1 ? 0.2 : 0.8 * Math.sin(a * 9), my: ca > 0.1 ? 0.2 : 0, rz: 0.1 * Math.sin(a * 9) - 0.25 * ca - sl * 2, aplasta: 1 - 0.25 * ca * (1 - sl) + 0.2 * sl, mi: ca > 0.05 ? [0.62, 0.05 + 0.2 * Math.sin(s * 34), 0.3] : [0.26 + 0.05 * Math.sin(s * 25), -0.15, 0.42], md: ca > 0.05 ? [-0.62, 0.05 - 0.2 * Math.sin(s * 34), 0.3] : [-0.26 + 0.05 * Math.sin(s * 25), -0.15, 0.42], ei: 0.75, ed: 0.75 })); if (ca > 0.05 && sl < 0.5) F.humo(s, tG - 0.4 + 0.12 * Math.floor((s - tG + 0.4) / 0.12), [x - 0.16, 1.02, 0.98], 0.3, 7, [-0.7, 0.2], 0.3);
  }
};

const TRES = function (t, k, s, e, W) { const X = W.X; X.apagar(); W.F.empieza(); W.K.empieza(); [E0, E1, E2, E3, E4, E5, E6, E7][k](t, s, e, W, X, W.F, W.K, W.Q); W.K.acaba(); W.F.acaba(); X.cierra(); };

// Sonidos, en los mismos instantes que la animación (segundos desde el principio de cada escena)
const golpes = (L) => {
  const E = L.escenas, g = [], D = E.map((e, i) => e.fin - e.ini - (i < 7 ? 0.3 : 0)), M = E.map(e => e.seg[0].marcas), R = E.map(e => e.seg[0].res);
  const pon = (k, t, n, vol, fin) => { const x = { t: E[k].ini + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol }; if (fin != null) x.fin = E[k].ini + fin; if (x.fin == null || x.fin > x.t + 0.03) g.push(x); };
  { const { TJ, tU } = TI.T0(E[0]);   // vuelo, ¡PAF!, carpeta, chirrido en el cristal, asoma el rey, aureola, el juez
    pon(0, 0, 'bal-vuelo', 0.42, 0.26); pon(0, TI.TP0 - 0.01, 'bal-paf', 0.6); pon(0, TI.TC0 - 0.01, 'dec-golpe', 0.62); pon(0, 0.62, 'bal-resbala', 0.12, 1.13); pon(0, 1.12, 'pop', 0.26); pon(0, 1.29, 'jer-boing', 0.09); pon(0, 1.85, 'bal-angel', 0.12, TJ); pon(0, TJ - 0.06, 'whoosh', 0.18); pon(0, tU + 0.04, 'gas-gafas', 0.18); }
  { const { tA, tZ, tD } = TI.T1(E[1]);   // cabalgata, salto, cámara lenta, ¡zas!, hielo, de puntillas
    pon(1, 0, 'bal-fanfarria', 0.15, tA + 0.02); pon(1, 0.02, 'bal-lluvia', 0.1, tA); pon(1, tA - 0.3, 'cena-resorte', 0.12); pon(1, tA, 'bal-lento', 0.2, tZ); pon(1, tA + (tZ - tA) * 0.62, 'pat-ay', 0.05, tZ); pon(1, tZ, 'abu-zasca', 0.5); pon(1, tD + 0.14, 'paq-hielo', 0.12); pon(1, tD + 0.1, 'abu-puntillas', 0.12, D[1]); }
  { const { tA, tB, tC } = TI.T2(E[2]);   // dedo en alto, juguetes, arpa, toga y ¡chu-chú!
    pon(2, 0, 'whoosh', 0.16); pon(2, 0.05, 'abu-plin', 0.13); pon(2, tA - 0.05, 'whoosh', 0.22); pon(2, tA + 0.02, 'cena-resorte', 0.13); pon(2, tA + 0.2, 'ott-bota', 0.07); pon(2, tA + 0.12, 'bal-tren', 0.12, tC + 0.12); pon(2, tB, 'abu-arpa', 0.1); pon(2, tC, 'jer-trapo', 0.3); pon(2, tC + 0.14, 'bal-trensordo', 0.2, D[2]); pon(2, tC + 0.42, 'bal-chuchu', 0.12, D[2] + 0.12); }
  { const { tB, tS } = TI.T3(E[3]);   // mapa, corona, pasaporte, silbido y sello
    pon(3, 0, 'uva-rollo', 0.2, 0.36); pon(3, 0.33, 'gas-cartel', 0.26); pon(3, R[3][1].ini, 'bal-angel', 0.09, tB + 0.3); pon(3, tB - 0.03, 'pat-carta', 0.3); pon(3, tB + 0.5, 'jer-silba', 0.06, tS - 0.05); pon(3, tS - 0.01, 'pat-sello', 0.42); }
  { const { tM, tB, tC, tD, tP, tT, tG } = TI.T4(E[4]), t2 = tG - 0.95;   // mazo, vítores, disco rayado, dedo de goma, toques y ¡glup!
    pon(4, tM - 0.12, 'whoosh', 0.16); pon(4, tM - 0.005, 'cena-mazo', 0.85); pon(4, tM, 'abu-sello', 0.4); pon(4, tB - 0.06, 'whoosh', 0.18); pon(4, tB - 0.02, 'nin-vitores', 0.09, tC); pon(4, tB, 'abu-pops', 0.06, tC); pon(4, tC - 0.02, 'pat-rasca', 0.24); pon(4, tC + 0.05, 'gas-estira', 0.09, tD - 0.05); pon(4, tD - 0.04, 'gas-estira', 0.07, tD + 0.3); pon(4, tD + 0.12, 'jer-glup', 0.1); [0.42, 0.29, 0.16].forEach(x => pon(4, tP - x, 'pat-tic', 0.2)); pon(4, tP - 0.05, 'whoosh', 0.24); pon(4, tT - 0.4, 'gas-estira', 0.09, tT); pon(4, tT, 'bal-toque', 0.2); pon(4, t2, 'bal-toque', 0.24); pon(4, tG + 0.14, 'caj-gulp3', 0.2); }
  { const { tB, tC } = TI.T5(E[5]);   // toc, toc, toc; el papel; se hincha; revienta y llueven monedas
    pon(5, 0.2, 'ayu-toctoc', 0.24, 0.95); pon(5, tB, 'pat-carta', 0.3); pon(5, tB + (tC - tB) * 0.56, 'paq-papel', 0.34); pon(5, tC - 0.44, 'abu-tensa', 0.17, tC); pon(5, tC - 0.01, 'dec-golpe', 0.62); pon(5, tC, 'abu-revienta', 0.16); pon(5, tC + 0.1, 'dec-monedas-muchas', 0.13, D[5] + 0.1); pon(5, D[5] - 0.62, 'caja', 0.18); }
  { const m = M[6];   // pergamino y saltitos
    pon(6, 0, 'uva-rollo', 0.2, 0.4); pon(6, 0.38, 'gas-cartel', 0.16); [m[0], m[1], m[3]].forEach(x => pon(6, x + 0.13, 'pop', 0.11)); pon(6, m[4] + 0.13, 'abu-plin', 0.13); }
  { const { D: F, tB, tG } = TI.T7(E[7]);   // la cabalgata, el paraguas, el pillo, carrerilla y «¡apartaaa!»
    pon(7, 0, 'bal-fanfarria', 0.12, tG); pon(7, 0, 'bal-paraguas', 0.11, tB + 0.2); pon(7, tB, 'cena-resorte', 0.24); pon(7, tB + 0.2, 'ott-risita', 0.24, tG - 0.42); pon(7, tG - 0.42, 'bal-escarba', 0.42); pon(7, tG - 0.14, 'jer-boing', 0.24); pon(7, tG - 0.08, 'whoosh', 0.34); pon(7, tG, 'bal-aparta', 0.5, F); }
  return g.sort((x, y) => x.t - y.t);
};

const FILTRO = '<svg width="0" height="0" style="position:absolute"><filter id="bar" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur id="bar-f" stdDeviation="0 0"/></filter></svg>';
const pildoras = {
  'es-rey-baltasar': pildora3d({
    slug: 'es-rey-baltasar', cuenta: 'es', voz: VOZ_ELEVEN, T: { es: { titulo: 'Denunciaron al Rey Baltasar por un caramelazo, y esto contestó el juez', guion: GUION } },
    fijo: () => FILTRO + '<div class="hud i fmt">CASO REAL</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'var SIN_TABLERO = true;\n' + PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + CAR.SCRIPT + '\n' + CAB.SCRIPT + '\n' + TIEMPOS + '\n' + POSES + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5], ['E6', E6], ['E7', E7]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    inicio: 0.3, escenas: ESCENAS, tres: TRES, golpes, sub: { max: 3, largo: 18 }, cola: 2.6, corte2d: 'seco', sonidos: { escena: null }, texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
