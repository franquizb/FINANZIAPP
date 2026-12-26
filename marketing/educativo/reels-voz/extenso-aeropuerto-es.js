// Formato extenso (≈34 s) · @finanziapp.es (España), en 3D (tres.js + _paquete3d.js + _familia3d.js + _cara3d.js + _cabalgata3d.js + _taco3d.js + _mudanza3d.js + _torre3d.js). Sale el martes 12-ene-2027, 12:15 de Madrid.
// es-aeropuerto-10000 · «Por este aeropuerto ofrecieron diez mil euros.» La torre de control, en venta como un sofá viejo, y los mensajes de regateo que se le pegan en la frente. Guion, fuentes y portada: guiones/2027-01-es-aeropuerto-10000.md.
// LO QUE TIENE QUE QUEDAR CLARO: NO se vendió por 10.000 €. Se ofrecieron, un juez anuló la subasta y se vendió por 56,2 millones. No se nombra a quien pujó, ni a quien compró, ni al juez; nada de política ni de quién lo construyó; ninguna cifra exacta de lo que costó
// (las fuentes no coinciden: 450, 1.000 o 1.100 millones). Los mensajes son de diseño propio (tablillas naranjas, coral y lila con ventosa): no se parecen a ninguna aplicación. Voz ya grabada (VOZ_ELEVEN): no cambiar ni una coma de las frases.
//
// Fuentes (leídas el 25 y el 26-dic-2026; copias en el taller):
// - Público, con EFE (17-7-2015): «ha sido la única empresa en pujar», 10.000 euros; «se enajenan en el estado físico, jurídico y aeronáutico en que se encuentran, por lo que no admitirán reclamaciones sobre su estado». https://www.publico.es/economia/grupo-chino-compra-aeropuerto-ciudad.html
// - Poder Judicial: nota del 6-11-2015 (se abre el incidente y se suspende la subasta) y nota de febrero de 2016: «auto […] de fecha 27 de enero de 2016, en el que se declaraba la nulidad de actuaciones en el proceso de subasta pública».
// - Poder Judicial (1-3-2018): «En cuanto al precio total de venta de la unidad aeroportuaria, 56,2 millones de euros»; y 17-7-2018: «declara finalizado el proceso de venta».
// - Código Civil, arts. 1484, 1485 («aunque los ignorase… no regirá cuando se haya estipulado lo contrario, y el vendedor ignorara los vicios»), 1486 y 1490 («se extinguirán a los seis meses, contados desde la entrega»). https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763
// - Cataluña: art. 621-23.1 de su Código Civil («durante los tres años siguientes»). https://www.boe.es/buscar/act.php?id=BOE-A-2017-2466
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), CAR = require('./_cara3d'), CAB = require('./_cabalgata3d'), TAC = require('./_taco3d'), MUD = require('./_mudanza3d'), TOR = require('./_torre3d');

cuadra('sale el martes 12/1/2027', new Date(Date.UTC(2027, 0, 12)).getUTCDay(), 2);
cuadra('veces la oferta: 56.200.000 ÷ 10.000', 56200000 / 10000, 5620);

const TEXTO = `Para tu cuñado, el del «¿último precio?». 😌

Caso real: en 2015 el aeropuerto de Ciudad Real salió a subasta tal cual estaba y sin admitir reclamaciones. Solo pujó una empresa: 10.000 €. Había costado cientos de millones.

Mucha gente cree que se vendió por ese dinero. No: el juez anuló la subasta, puso un mínimo de 50 millones y en 2018 se cerró la venta por 56,2 millones: 5.620 veces aquella oferta.

Y si esta semana vendes un regalo de Reyes, de particular a particular:

1. Que te ofrezcan la mitad no quiere decir que valga la mitad: es la primera oferta.
2. Si tiene un fallo, escríbelo en el anuncio. Es lo que te protege.
3. Si lo sabías y te lo callaste, el «no se admiten devoluciones» no te libra. Tienen seis meses desde la entrega para reclamarte: devolvértelo o pedirte una rebaja.

Hablamos de fallos escondidos que ya estaban el día de la venta y por los que, de saberlos, no lo habrían comprado o habrían pagado menos. No cuenta lo que se ve en las fotos ni lo que ya te contaron. Y si de verdad no sabías que fallaba, haber pactado que no hay devoluciones sí te puede librar.

En Cataluña es otra regla: fallos que ya existían y salen en los tres años siguientes. Y si vende una tienda, manda la garantía legal, que es más larga.

¿Cuál es la peor oferta que te han hecho por algo que vendías?

Contenido educativo, no es asesoramiento legal.

Fuentes: Público, con EFE (17-7-2015); Poder Judicial, notas de noviembre de 2015, febrero de 2016 y marzo y julio de 2018; Código Civil, arts. 1484 a 1490; Código Civil de Cataluña, art. 621-23. Consultado el 26-12-2026.

#segundamano #ciudadreal #regalosdereyes #finanzaspersonales #sabiasque`;

const GUION = [
  [0, 'Por este *aeropuerto* §ofrecieron *{{10.000 euros|diez mil euros}}*. §Había costado *cientos de millones*.'],
  [1, '*Ciudad Real*, §{{2015|dos mil quince}}. §Se subasta *tal cual está* §y *sin reclamaciones*, §como un *sofá* de segunda mano. §Y *solo puja* una empresa.'],
  [2, '¿Se lo llevó? §*No*. §Un juez *anuló* la subasta, §y acabó vendido por *{{56 millones|cincuenta y seis millones}}*.'],
  [3, 'Así que si vendes un *regalo de Reyes* §y te ofrecen *la mitad*, §*respira*.'],
  [4, 'Pero *ojo*: §si sabes que falla §y *te lo callas*, §lo de “no se admiten *devoluciones*” §no te salva. §Tienen *{{6 meses|seis meses}}* §para reclamarte.'],
  [5, 'Mándaselo a *tu cuñado*, §el del *“¿último precio?”*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .06em; } #sub { text-shadow: 0 2px 14px rgba(0,0,0,.95), 0 0 5px rgba(0,0,0,.9); }
  #sub > div { margin: 0 -90px; padding: 30px 90px; background: radial-gradient(closest-side, rgba(7,11,22,.6) 0%, rgba(7,11,22,.42) 58%, rgba(7,11,22,0) 100%); } #sub .w.luego { opacity: .7; }
  .vin { background: radial-gradient(140% 90% at 50% 48%, transparent 64%, rgba(3,5,12,.26) 100%), linear-gradient(rgba(7,11,22,.62) 0%, rgba(7,11,22,.46) 18%, transparent 31%, transparent 85%, rgba(7,11,22,.42) 100%); }
  .nota { position: absolute; left: 50%; top: 1500px; font: 700 32px/1.36 ${MONO}; color: #e3e9f5; background: rgba(7,11,22,.88); border-radius: 12px; padding: 10px 20px; opacity: 0; text-align: center; white-space: nowrap; }
  .visor { position: absolute; left: 150px; top: 470px; width: 780px; height: 1010px; opacity: 0; } .visor i { position: absolute; width: 96px; height: 96px; border: 11px solid #fff; filter: drop-shadow(0 2px 8px rgba(0,0,0,.6)); }
  .visor i:nth-child(1) { left: 0; top: 0; border-right: 0; border-bottom: 0; } .visor i:nth-child(2) { right: 0; top: 0; border-left: 0; border-bottom: 0; } .visor i:nth-child(3) { left: 0; bottom: 0; border-right: 0; border-top: 0; } .visor i:nth-child(4) { right: 0; bottom: 0; border-left: 0; border-top: 0; }
  .fogo { position: absolute; inset: 0; background: #fffdf4; opacity: 0; }
`;
const nota = (txt, st) => `<div class="nota" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;

const ESCENAS = [
  { html: () => '' },
  { html: () => '' },
  { html: () => '' },
  // 3 · La foto del anuncio: visor y un solo destello, suave
  { html: () => '<div class="fogo"></div><div class="visor"><i></i><i></i><i></i><i></i></div>', anim: function (s, e, el) { const q = T3(e), v = el.querySelector('.visor'), f = el.querySelector('.fogo'), a = tramo(s, q.t0 + 0.12, q.t0 + 0.3) * (1 - tramo(s, q.tF + 0.2, q.tF + 0.34)); v.style.opacity = a; v.style.transform = 'scale(' + (1.12 - 0.12 * suave(tramo(s, q.t0 + 0.12, q.tF - 0.05)) - (s > q.tF ? 0.05 * Math.exp(-(s - q.tF) * 9) : 0)) + ')'; f.style.opacity = s < q.tF - 0.04 ? 0 : 0.5 * tramo(s, q.tF - 0.04, q.tF) * Math.exp(-Math.max(0, s - q.tF) * 7); } },
  // 4 · Notas de la regla
  { html: () => nota('Si lo sabías y no lo dijiste.<br>Código Civil, arts. 1484 a 1490.<br>En Cataluña, tres años.', 'top:1470px'), anim: function (s, e, el) { const q = T4(e); ver(el.querySelector('.nota'), s, q.tS + 0.34); } },
  { html: () => '' }
];

// ——— instantes de cada escena: los usan la animación (en la página) y los sonidos (aquí) ———
const TIEMPOS = `
const X2 = 0.72, X3 = 0.78;   // colas para que se lean «¿LO CAMBIAS POR UNA MOTO?» y «¿Y 11.000?» (la voz espera)
const fvoz = (e) => e.seg[0].ini + e.seg[0].dur;
const T0 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { tA: 0.3, tN: 0.52, tF: 1.12, tQ: 1.74, tM: 2.02, tB: 2.0, tR: R[2].ini - 0.02, tS: R[2].ini + 0.62 }; };
const T1 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { tC: 0.24, tP: 0.56, tY: M[0] - 0.04, tS: M[1] - 0.1, tE: R[1].ini - 0.16, tR: R[2].ini - 0.03, tF: M[3] - 0.1, tO: R[3].ini - 0.12, tV: M[4] - 0.34, p1: M[4] + 0.02, tZ: M[4] + 0.42, tG: fvoz(e) - 0.32, tL: fvoz(e) - 0.2, tM: fvoz(e) + 0.1 }; };
const T2 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { t0: X2, q1: X2 + 0.06, q2: X2 + 0.18, tN: M[0] - 0.01, a1: M[1] - 0.02, a2: R[1].ini - 0.03, tB: M[2] - 0.12, tV: R[2].ini - 0.14, tC: R[2].ini + 0.02, tO: R[2].ini + 0.3, tM: fvoz(e) + 0.08 }; };
const T3 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { t0: X3, tF: X3 + 0.86, tM: M[0] - 0.08, tT: M[0] + 0.16, tR: M[1] - 0.12 }; };
const T4 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { tM: 0.2, tG: M[0] - 0.12, tC: M[1] + 0.06, tF: M[2] - 0.14, tU: M[2] + 0.02, tD: M[3] - 0.02, tS: M[4] - 0.17, g1: R[2].ini - 0.42, g2: R[2].ini + 0.02, g3: R[2].ini + 0.44 }; };
const T5 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, f = fvoz(e); return { D, k0: 0.06, k1: 1.5, tE: f - 0.12, tV: f + 0.16, tK: f + 0.36 }; };
`;
const TI = new Function(TIEMPOS + 'return { X2, X3, T0, T1, T2, T3, T4, T5, fvoz };')();

// ——— ayudas de la página ———
const POSES = `
const LIENZO = document.getElementById('c3d'), borra = (h, v) => { const a = Math.round(h || 0), b = Math.round(v || 0), f = document.getElementById('bar-f'); if (a < 2 && b < 2) { if (LIENZO.style.filter) LIENZO.style.filter = ''; return; } f.setAttribute('stdDeviation', a + ' ' + b); LIENZO.style.filter = 'url(#bar)'; };
const pico = (s, t0, d) => Math.max(0, 1 - Math.abs(s - t0) / d), une = Object.assign, mix = (a, b, u) => { const m = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k], y = b[k]; m[k] = Array.isArray(x) && Array.isArray(y) ? mezcla(x, y, u) : typeof x === 'number' || typeof y === 'number' ? lerp(x == null ? (W3.K.DEF[k] || 0) : x, y == null ? (W3.K.DEF[k] || 0) : y, u) : x === undefined ? y : y === undefined ? x : u < 0.5 ? x : y; } return m; };
const PUL3 = (c, e) => W3.X.pulido(c, { roughness: 0.3, envMapIntensity: 0.4, emissive: e, emissiveIntensity: 0.62 }), AMAR = [PUL3(0xffb300, 0xd98400)], ROJV = [PUL3(0xff4a3a, 0xd81a10)], VERDV = [PUL3(0x22c964, 0x0f9a48)], AZUV = [PUL3(0x6fc4ff, 0x2f86d8)], TINTA = new W3.X.T.MeshBasicMaterial({ color: 0x1a1430 });
const MUDAS = new Set(), muda = (k, m) => { if (MUDAS.has(k)) return; MUDAS.add(k); W3.S.traverse(o => { if (o.isMesh && (o.material === m || o.material === TINTA)) o.castShadow = false; }); };
const golpeT = (k, txt, s, t0, o, w, n) => { if (s < t0 - 0.13) return; W3.X.cae(k, txt, s, t0, o); const N = n || 12; for (let i = 0; i < N; i++) { const a = i / N * 6.2832; W3.X.cae(k + 'o' + i, txt, s, t0, Object.assign({}, o, { px: o.px + w * Math.cos(a), py: o.py + w * Math.sin(a), d: o.d + 0.035, mat: TINTA })); } muda(k + txt, o.mat); };
// caras de la torre
const CALLA = { bu: 0.014, bd: 0.014 }, SUSTO = { cuello: 0.55, viento: 0.3, abre: 1.2, my: 0.9, biz: 0.5, pup: 0.85, cejaA: 1.2, cejaT: -0.4, bw: 0.4, bu: 0.1, bd: 0.16, bc: 0.03, cuelga: 0 }, DIGNA = { abre: 0.5, my: -0.1, cejaA: 0.1, cejaD: 0.09, cejaI: -0.03, bw: 0.34, bu: 0.014, bd: 0.014, bc: -0.07 }, PENAT = { abre: 0.8, my: -0.3, cejaT: -0.9, cejaA: 0.4, bw: 0.3, bu: 0.02, bd: 0.03, bc: -0.15 }, ORGU = { abre: 0.9, risa: 0.7, my: 0.05, cejaA: 1, bw: 0.52, bu: 0.05, bd: 0.18, bc: 0.17, pecho: 1, viento: 1, rubor: 1 }, OFEN = { abre: 0.74, cejaT: 0.75, cejaA: 0.2, bw: 0.28, bu: 0.014, bd: 0.014, bc: -0.09 };
const CAM0 = [[0.24, 2.42, 6.5], [0.24, 2.36, 0]];
// un mensaje que llega volando desde la cámara y se pega: ¡plof!, y se queda vibrando. o: { i, k (golpe), e (escala), rz, dx, dy, sin (sin golpe) }
const pega = (A, F, s, t0, P, o) => { const v = 0.17, a = s - t0, e = o.e || 1; if (a < -v) return; if (a < 0) { const u = 1 + a / v, q = 1 - u; A.mensaje(o.i, { x: P[0] + q * (o.dx == null ? 0.7 : o.dx) * e, y: P[1] + q * (o.dy == null ? 0.5 : o.dy) * e, z: P[2] + q * 3.4 * e, cz: (o.rz || 0) - 0.5 * q, esc: e }); return; } const q = Math.exp(-a * 6.5); A.mensaje(o.i, { x: P[0], y: P[1], z: P[2], cz: (o.rz || 0) + 0.15 * q * Math.sin(a * 40), cx: 0.2 * q * Math.sin(a * 47 + 1), crece: 1 + 0.18 * q * Math.cos(a * 34), esc: e }); if (!o.sin) F.golpe(o.k || 0, s, t0, [P[0], P[1], P[2] + 0.1 * e], 0.42 * e); };
const despega = (A, s, t1, P, o) => { const a = s - t1; if (a < 0 || a > 0.9) return; A.mensaje(o.i, { x: P[0] - 0.5 * a, y: P[1] + 0.4 * a - 5.5 * a * a, z: P[2] + 0.5 * a, cz: (o.rz || 0) + 2.4 * a, esc: o.e || 1 }); };
const cri = (Q, s, t0, x, y, z, k, c) => { const a = s - t0; if (a < 0 || a > 0.5) return; Q.suelta('cri', c, { x: x + 0.04 * Math.sin(a * 60), y: y + 0.35 * a, z, esc: k * Math.min(1, a * 14), rz: 0.12 * Math.sin(a * 44), op: 1 - tramo(a, 0.34, 0.5) }); };
`;

// 0 · Gancho: 0,00 ¡plof!, «¿ÚLTIMO PRECIO?» en la frente · 0,52 cae en la pista, chiquitita, la oferta: 10.000 € · 1,12 se desenrolla COSTÓ CIENTOS DE MILLONES · 2,15 la torre mira a cámara y cruza una bola de paja · 3,2 la factura sigue rodando y aplasta la oferta
const E0 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { tA, tN, tF, tQ, tM, tB, tR, tS } = T0(e), D = e.fin - e.ini - 0.3; A.aeropuerto(); const as = suave(tramo(s, tN + 0.1, tN + 0.34)) * (1 - rebote(tramo(s, tF - 0.04, tF + 0.2)));
  const im = Math.exp(-s * 8) * Math.cos(s * 32), mira = suave(tramo(s, tA, tA + 0.22)), serio = suave(tramo(s, tM - 0.12, tM + 0.1)), sus = suave(tramo(s, tS, tS + 0.4)), rod = s > tF && s < tQ ? 1 : s > tR && s < tR + 0.45 ? 0.6 : 0;
  let P = s < tA + 0.22 ? mix(SUSTO, une({}, SUSTO, { my: -0.75, biz: 0.1, bu: 0.05, bd: 0.09 }), mira) : s < tM - 0.12 ? une({}, SUSTO, { my: -0.75, biz: 0, abre: s < tF ? 0.95 - 0.3 * as : 1.25, cejaA: s < tF ? 0.7 : 1.4, cejaD: 0.14 * as, bu: s < tF ? 0.02 : 0.1, bd: s < tF ? 0.02 : 0.16, bw: s < tF ? 0.26 : 0.4 }) : mix(une({}, SUSTO, { my: -0.75, biz: 0 }), une({}, DIGNA, { cuello: 0.55 }), serio); if (sus > 0) P = mix(P, une({}, PENAT, { cuello: 0.5, abre: 0.3 }), sus);
  A.torre(une({ t, viento: 0.3 * (1 - serio) + 0.02, aplasta: 1 - 0.06 * im + 0.012 * rod * Math.sin(s * 70), incl: -0.1 * im + 0.1 * as, vence: 0.3 * as - 0.06 * rod, carR: 0.16 * Math.sin((s - tM) * 6.5) * serio * Math.exp(-Math.max(0, s - tM) * 0.7), etR: 0.5 * Math.sin((s - tM) * 7) * serio }, P, { cuello: P.cuello + 0.14 * as })); pega(A, F, s, 0, A.TOR.en('frente'), { i: 0, k: 0, rz: 0.05 });
  // la oferta: chiquitita y maciza
  const la = s < tF ? 0.02 : 3.55 * (1 - Math.pow(1 - tramo(s, tF, tQ), 2.2)) + 2.8 * (1 - Math.pow(1 - tramo(s, tR, tR + 0.6), 2)), z0 = 0.8, zR = z0 + la + A.FAC.radio(la), ZN = 4.85, z = s - tN, bo = z < 0 ? 0 : Math.exp(-z * 7) * Math.abs(Math.sin(z * 15)), sa = s > tQ - 0.06 ? Math.max(0, Math.sin(PI * tramo(s, tQ - 0.06, tQ + 0.26))) : 0, ap = 1 - tramo(zR, ZN - 0.12, ZN + 0.32);
  if (s > tN - 0.24 && ap > 0.02) A.maciza('of', '10.000 €', AMAR[0], { x: 0, y: 0.03 + (z < 0 ? 4.6 * Math.pow(-z / 0.24, 1.3) : 0.5 * bo + 0.34 * sa), z: ZN, esc: 0.31, ap: ap * (1 - 0.3 * Math.exp(-Math.max(0, z) * 12) * (z > 0 ? 1 : 0)), rz: 0.1 * bo + 0.1 * sa }); if (z > 0) F.humo(s, tN, [0, 0.05, ZN + 0.1], 0.5, 10);
  if (s > tF - 0.02) { A.factura({ x: 0, y: 0.02, z: z0, largo: la }); if (rod) for (let i = 0; i < 4; i++) F.humo(s, tF + 0.14 * i, [i % 2 ? 1.9 : -1.9, 0.05, z0 + 0.6 + i], 0.5, 6); }
  A.bolaPaja(s, tB, { x0: -4.4, x1: 4.6, z: 3.7, y: 0.03, d: 1.7, esc: 2.3 });
  camara(W, via(s, [[0, ...CAM0], [tA, [0.22, 2.44, 6.35], CAM0[1], 'r'], [tA + 0.3, [0, 6.8, 12.8], [0, 0.1, 0], 'g'], [tN + 0.36, [0, 6.2, 11.6], [0, 0.1, 0], 's'], [tF, [0, 6.2, 11.5], [0, 0.12, 0], 'r'], [tQ, [0, 7.1, 13.1], [0, 0.08, 0], 's'], [tM, [0, 7.0, 12.9], [0, 0.1, 0], 'r'], [tR, [0.7, 6.2, 11.5], [0, 0.22, 0], 's'], [D + 0.3, [0.2, 5.7, 10.6], [0, 0.55, 0], 'r']]), sacude(s, [[0, 0.11], [tN, 0.03], [tQ, 0.04], [tR + 0.35, 0.05]]));
};

// 1 · Ciudad Real, 2015: «TE DOY 10.000 Y PASO HOY» · la subasta, con todas las sillas vacías; TAL CUAL ESTÁ, SIN RECLAMACIONES, como el sofá de al lado · una sola paleta: 10.000 € · se le cae el flequillo · «¿LO CAMBIAS POR UNA MOTO?»
const E1 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { tC, tP, tY, tS, tE, tR, tF, tO, tV, p1, tZ, tG, tL, tM } = T1(e), D = e.fin - e.ini - 0.3 + X2; borra(95 * Math.max(pico(s, tS, 0.05), pico(s, tV, 0.05)), 0);
  if (s < tS) {   // ——— el sitio y el año
    A.aeropuerto({ sz: 0 }); const z = s - tP, im = z > 0 ? Math.exp(-z * 7) * Math.cos(z * 30) : 0, P = z < -0.1 ? une({}, PENAT, { cuello: 0.55, mx: 0.3 }) : z < 0.4 ? une({}, SUSTO, {}) : une({}, OFEN, { cuello: 0.55, my: 0.7, mx: 0.1 }); A.torre(une({ t, x: 0, viento: 0.25, ry: 0.34, aplasta: 1 - 0.06 * im }, P)); const Fr = A.TOR.en('frente'); if (z < 0) pega(A, F, s + 9, 0, Fr, { i: 0, rz: 0.05, sin: 1 }); else despega(A, s, tP, Fr, { i: 0, rz: 0.05 }); pega(A, F, s, tP, Fr, { i: 1, k: 1, rz: -0.05 });
    camara(W, via(s, [[0, [-1.0, 2.3, 8.6], [0.2, 1.9, 0]], [tP, [-0.8, 2.3, 8.2], [0.2, 1.93, 0], 'r'], [tS, [-0.4, 2.3, 7.7], [0.18, 2.0, 0], 'r']]), sacude(s, [[tP, 0.07]]));
    golpeT('c1', 'CIUDAD  REAL', s, tC, { px: 540, py: 1336, d: 1.5, alto: 128, max: 900, rz: 0.012, mat: AMAR[0] }, 11, 12); golpeT('c2', '2015', s, tY, { px: 540, py: 1486, d: 1.48, alto: 140, max: 900, rz: 0.012, mat: AMAR[0] }, 11, 12); return;
  }
  if (s < tV) {   // ——— la tarima
    A.sala({ sinFoco: s > tE, cerca: s > tE + 0.05 }); const cu = lerp(lerp(0.42, 1.14, rebote(tramo(s, tS + 0.12, tS + 0.44))), 0.78, suave(tramo(s, tF, tF + 0.22))), v = suave(tramo(s, tE, tE + 0.16)), sf = rebote(tramo(s, tF, tF + 0.28)), so = tramo(s, tO, tO + 0.5), re = s - tR, mir = s > tF + 0.1;
    const P = s < tE ? une({}, DIGNA, { abre: 0.95, cejaA: 0.9, mx: 0.5 * Math.sin((s - tS) * 7), bc: 0.02 }) : !mir ? une({}, OFEN, { cejaT: 0.2, abre: 0.82, mx: s < tR ? 0.75 : 0, my: s < tR ? 0 : -0.7 }) : une({}, OFEN, { mx: 0.95, my: -0.5, cejaD: 0.1, cejaI: -0.04 }); A.torre(une({ x: 0, y: 0.36, z: -3, esc: 0.6, t, cuello: cu, viento: 0.45, etG: 1 + 0.5 * v * (1 - suave(tramo(s, tR - 0.1, tR + 0.1))), etR: 0.3 * v * Math.sin((s - tE) * 14) * Math.exp(-(s - tE) * 3), sello: re > 0 ? rebote(tramo(s, tR, tR + 0.22)) : 0, seR: re > 0 ? 0.1 * Math.exp(-re * 4) * Math.sin(re * 20) : 0, giro: mir ? 0.12 : 0 }, P));
    if (sf > 0.02) { W.H.sofa({ x: 1.22, y: 0.36 + 0.5 * Math.sin(PI * tramo(s, tF, tF + 0.3)), z: -2.6, esc: 0.7 * sf, ry: -0.42, mx: -0.75, my: 0.45, abre: 1, muelle: so, aplasta: 1 + 0.12 * Math.sin((s - tF) * 24) * Math.exp(-(s - tF) * 4), guina: s > tO + 0.42 && s < tO + 0.72 ? 1 : 0, cejaA: 1, mi: [0.8, 0.9, 0.5], di: [0.2, 1, 0], pi: [0, 0, 1], fi: 0 }); A.carton({ x: 1.05, y: 0.5, z: -2.02, esc: 0.46 * sf, ry: -0.36, rz: 0.05 * Math.sin(s * 6), rx: -0.12 }); }
    camara(W, via(s, [[tS, [0, 2.5, 7.4], [0, 1.86, -1.5]], [tE - 0.06, [0, 2.45, 6.8], [0, 1.98, -1.6], 'r'], [tE + 0.16, [0.2, 2.66, 1.05], [0.2, 2.56, -3], 'g'], [tR - 0.08, [0.18, 2.66, 0.9], [0.18, 2.56, -3], 'r'], [tR + 0.14, [0.1, 2.22, 1.2], [0.1, 2.12, -3], 'g'], [tF - 0.04, [0.1, 2.2, 1.05], [0.1, 2.11, -3], 'r'], [tF + 0.2, [0.58, 1.6, 2.65], [0.58, 1.27, -3], 'g'], [tV, [0.6, 1.58, 2.35], [0.6, 1.3, -3], 'r']]), sacude(s, [[tR + 0.1, 0.03], [tF + 0.26, 0.03]])); return;
  }
  if (s < tG) {   // ——— la sala vacía, y una sola paleta
    A.sala({ lz: 3.6, sz: 2.6, sinFoco: 1 }); const u = rebote(tramo(s, p1, p1 + 0.24)); A.paleta({ x: 0.95, y: lerp(-0.2, 1.18, u), z: 3.9, ry: PI, rz: 0.1 * Math.sin((s - p1) * 13) * Math.exp(-Math.max(0, s - p1) * 2.4) + 0.03 * Math.sin(s * 5), esc: 0.86 }); cri(Q, s, tV + 0.03, 0.52, 1.25, 1.5, 0.66, '#2a1636'); cri(Q, s, tV + 0.24, -0.5, 1.3, 1.5, 0.66, '#3a1a4a');
    camara(W, via(s, [[tV, [0, 2.3, -2.7], [0.1, 1.0, 4]], [tZ - 0.06, [0.05, 2.2, -2.3], [0.2, 1.05, 4], 'r'], [tZ + 0.12, [0.72, 1.85, 1.15], [0.9, 1.52, 4], 'g'], [tG, [0.74, 1.84, 1.35], [0.92, 1.54, 4], 'r']]), sacude(s, [[p1 + 0.12, 0.012]])); return;
  }
  // ——— se le cae el flequillo… y otro mensaje
  A.sala({ sinFoco: 1, cerca: 1 }); const fl = tramo(s, tL, tL + 0.16), z = s - tM, im = z > 0 ? Math.exp(-z * 7) * Math.cos(z * 30) : 0, P = z < -0.08 ? une({}, DIGNA, { abre: 0.95 - 0.5 * suave(fl), my: 0 }) : z < 0.3 ? une({}, SUSTO, { cuello: 0.9 }) : une({}, DIGNA, { abre: 0.46, my: 0 });
  A.torre(une({ x: 0, y: 0.36, z: -3, esc: 0.6, t }, P, { sello: 1, cuello: 0.9 - 0.05 * im, viento: 0.62 * (1 - fl * fl) - (fl >= 1 ? 0.12 * Math.exp(-(s - tL - 0.16) * 6) * Math.sin((s - tL - 0.16) * 22) : 0), incl: -0.1 * im })); pega(A, F, s, tM, A.TOR.en('frente'), { i: 2, k: 2, e: 0.6, rz: 0.04 });
  camara(W, via(s, [[tG, [0.12, 2.42, 1.0], [0.12, 2.34, -3]], [tM, [0.12, 2.42, 0.8], [0.12, 2.36, -3], 'r'], [D + 0.3, [0.1, 2.44, 0.5], [0.1, 2.38, -3], 'r']]), sacude(s, [[tM, 0.04]]));
};

// 2 · «¿VENDIDO POR 10.000 €?» ¡PUM!: NO · SUBASTA ANULADA · y el marcador de la estación: 2015 → 2018, VENDIDO, 56.200.000 € · llueven monedas, la torre saca pecho… «¿Y 11.000?»
const E2 = function (t, s, e, W, X, F, K, Q, C, A) {
  if (s < X2) { E1(t, ESC[2].ini - ESC[1].ini + s, ESC[1], W, X, F, K, Q, C, A); return; }
  const { t0, q1, q2, tN, a1, a2, tB, tV, tC, tO, tM } = T2(e), D = e.fin - e.ini - 0.3 + X3; borra(95 * Math.max(pico(s, t0, 0.05), pico(s, tB, 0.05)), 0);
  if (s < tB) {   // ——— la paleta viene a por ella… y el mazo
    A.sala({ sinFoco: 1, cerca: 1 }); const z = s - tN, u = tramo(s, t0 - 0.05, tN - 0.1), sal = Math.abs(Math.sin(u * PI * 3)), im = z > 0 ? Math.exp(-z * 6) * Math.cos(z * 28) : 0, px = lerp(1.75, 0.56, u), PY = 0.36;
    const P = z < 0 ? une({}, PENAT, { mx: 0.9, my: -0.35, abre: 1.05, lado: 0.05 * u, cejaT: -0.7 }) : z < 0.55 ? une({}, SUSTO, { biz: 0, mx: 0.7, my: -0.5 }) : une({}, DIGNA, { abre: 0.86, mx: 0.55, my: -0.55, cejaA: 0.9, bc: 0.09, bw: 0.4 }); A.torre(une({ x: -0.38, y: PY + 0.1 * Math.max(0, im), z: -3, esc: 0.6, t }, P, { sello: 1, cuello: 0.62, viento: z > 0.5 ? 0.45 : 0.05 }));
    if (z < 0) A.paleta({ x: px, y: PY + 0.09 + 0.22 * sal, z: -2.3, rz: 0.14 * Math.cos(u * PI * 3), esc: 0.92 }); else { [0, 1].forEach(i => { const g = i ? 1 : -1; if (z < 1.1) A.paletaRota(i, { x: 0.56 + g * (0.2 + 1.5 * z), y: Math.max(0.2, 0.86 + 2.2 * z - 5.2 * z * z), z: -2.15 + 0.7 * z, rz: g * -5.5 * z, rx: 2.4 * z, esc: 0.92 }); }); for (let i = 0; i < 16; i++) { const a = 6.28 * K.rd(i, 1), v = 1.2 + 2 * K.rd(i, 2), y = 0.6 + (1.4 + 2 * K.rd(i, 3)) * z - 4.6 * z * z; if (y > 0.36 && z < 1) K.mete(ASTI, 0.56 + v * z * Math.cos(a), y, -2.2 + 0.7 * v * z * Math.sin(a), { rx: 9 * z + i, rz: 12 * z * (K.rd(i, 4) - 0.5) + i, esc: 1 }); } F.humo(s, tN, [0.36, 0.42, -2.1], 0.7, 14); F.humo(s, tN + 0.02, [0.8, 0.42, -2.1], 0.7, 14); }
    if (s > tN - 0.3) { const g = z < 0 ? -1.15 * (1 - Math.pow(tramo(s, tN - 0.26, tN), 2.4)) : -0.14 * Math.sin(PI * tramo(s, tN, tN + 0.13)) - 1.2 * suave(tramo(s, a1 + 0.34, a1 + 0.7)), L = 1.72; if (g > -1.18) A.mazo({ x: 0.56 + L - L * Math.cos(g), y: PY + 0.34 - L * Math.sin(g), z: -2.3, rz: g, esc: 0.76 }); } F.golpe(0, s, tN, [0.56, 0.75, -1.85], 0.5);
    camara(W, via(s, [[t0, [0.12, 1.9, 2.5], [0.12, 1.26, -3]], [tN, [0.12, 1.85, 2.1], [0.12, 1.26, -3], 'r'], [tN + 0.14, [0.1, 1.95, 2.6], [0.1, 1.22, -3], 'g'], [tB, [0.06, 1.9, 2.2], [0.06, 1.25, -3], 'r']]), sacude(s, [[tN, 0.09], [a1, 0.03], [a2, 0.04]]));
    if (s < tN + 0.02) { golpeT('v1', '¿VENDIDO  POR', s, q1, { px: 540, py: 1300, d: 1.5, alto: 118, max: 900, rz: 0.012, mat: AMAR[0] }, 11, 12); golpeT('v2', '10.000  €?', s, q2, { px: 540, py: 1446, d: 1.48, alto: 146, max: 900, rz: 0.012, mat: AMAR[0] }, 11, 12); } else if (s < a1 - 0.06) golpeT('no', '¡NO!', s, tN + 0.05, { px: 540, py: 1390, d: 1.5, alto: 290, max: 900, rz: -0.02, mat: ROJV[0] }, 15, 12); else { golpeT('a1', 'SUBASTA', s, a1 + 0.04, { px: 540, py: 1300, d: 1.5, alto: 160, max: 900, rz: 0.012, mat: ROJV[0] }, 12, 12); golpeT('a2', 'ANULADA', s, a2, { px: 540, py: 1474, d: 1.48, alto: 160, max: 900, rz: 0.012, mat: ROJV[0] }, 12, 12); } return;
  }
  // ——— el marcador
  A.aeropuerto({ sz: 0, sy: 2.4, somb: 5 }); const FIN = '56.200.000 €', INI = '    10.000 €', y0 = tB + 0.08, y1 = tV - 0.16, ua = 3 * tramo(s, y0, y1), ia = Math.floor(ua), fa = ua - ia, an = 2015 + Math.min(3, ia), fin = (i) => tV - 0.34 + 0.03 * i, gi = (i) => ((s - tB) / 0.075 + i * 0.37) % 1, txt = FIN.split('').map((c, i) => { if (s >= fin(i)) return c; if (s < y0 + 0.05 + 0.02 * i) return INI[i]; return i === 2 || i === 6 ? '.' : i === 10 ? ' ' : i === 11 ? '€' : String(Math.floor(10 * K.rd(i + 1, Math.floor((s - tB) / 0.075)))); }).join('');
  const ve = s > tV + 0.02, z = s - tV, hin = suave(tramo(s, tO, tO + 0.22)), m = s - tM, des = m > 0 ? suave(tramo(m, 0.16, 0.5)) : 0, im = m > 0 ? Math.exp(-m * 7) * Math.cos(m * 30) : 0;
  A.marcador({ x: 0, y: 4.62 + (z > 0 ? 0.05 * Math.exp(-z * 7) * Math.sin(z * 40) : 0), z: 0.3, anio: String(an), txt, vendido: ve, esc: 1 + (z > 0 ? 0.05 * Math.exp(-z * 7) * Math.cos(z * 20) : 0), g1: (i) => (i === 3 && ua < 3 && fa > 0.5 ? 1 - fa : 0), g2: (i) => (s < fin(i) && s > y0 + 0.05 && i !== 10 ? gi(i) : 0) });
  let P = mix(une({}, SUSTO, { biz: 0.1, my: 0.95, abre: 1.1, bu: 0.05, bd: 0.08, viento: 0.25 }), une({}, ORGU, {}), hin); if (m > -0.05) P = mix(m < 0.16 ? une({}, SUSTO, { pecho: 1, viento: 0.9 }) : une({}, ORGU, { pecho: 1 }), une({}, DIGNA, { pecho: 0, viento: 0, abre: 0.46 }), des); A.torre(une({ t, z: -0.7 }, P, { cuello: 0.55 + 0.1 * hin * (1 - des), etiqueta: s > tV ? 0 : 1, cartel: 1, vendida: suave(tramo(s, tV + 0.06, tV + 0.34)), aplasta: 1 - 0.05 * im + 0.03 * hin * (1 - des) * Math.sin((s - tO) * 9) * Math.exp(-(s - tO) * 2), incl: -0.08 * im - 0.05 * hin * (1 - des) }));
  pega(A, F, s, tM, A.TOR.en('frente'), { i: 3, k: 0, rz: 0.03, e: 1.35 }); if (s > tC) { X.lluvia(s, tC, { n: 120, dur: 1.7, de: [0, 7.4, -1.5], abre: [2.8, 0.5, 0.9], v: [0, -1.4, 0], dv: [0.25, 0.8, 0.25], suelo: 0.0, esc: 1.25 }); }
  camara(W, via(s, [[tB, [0, 3.3, 9.9], [0, 3.2, 0]], [tV, [0, 3.35, 9.1], [0, 3.32, 0], 'r'], [tM, [0, 3.35, 8.6], [0, 3.36, 0], 'r'], [D + 0.3, [0, 3.35, 8.0], [0, 3.4, 0], 'r']]), sacude(s, [[tV, 0.06], [tM, 0.06]]));
};

// 3 · El salón, después de Reyes: el robot de cocina posa para la foto · «TE DOY LA MITAD», y se le abre la tapa · en la estantería, la torre en miniatura: RESPIRA
const E3 = function (t, s, e, W, X, F, K, Q, C, A) {
  if (s < X3) { E2(t, ESC[3].ini - ESC[2].ini + s, ESC[2], W, X, F, K, Q, C, A); return; }
  const { t0, tF, tM, tT, tR } = T3(e), D = e.fin - e.ini - 0.3, z = s - tM, yo = suave(tramo(s, tR, tR + 0.3)), ta = s < tT ? 0 : rebote(tramo(s, tT, tT + 0.2)) * (1 - suave(tramo(s, tR + 0.02, tR + 0.3))), res = Math.sin(PI * tramo(s, tR + 0.02, D + 0.1)), im = z > 0 ? Math.exp(-z * 7) * Math.cos(z * 30) : 0; borra(95 * pico(s, t0, 0.05), 0); A.salon({ yr: 1.55 });
  const PO1 = { mi: [0.74, 0.72, 0.2], md: [-0.66, 0.44, 0.4], di: [0.3, 1, 0.1], dd: [1, 0.1, 0.1], pi: [0, 0, 1], pd: [0, 0, -1], fi: 0, fd: 0.45, cd: [-1, 0.2, 0] }, ACH = { mi: [0.78, 0.6, 0.35], md: [-0.78, 0.6, 0.35], di: [0.4, 1, 0.1], dd: [-0.4, 1, 0.1], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 }, YOG = { mi: [0.62, 0.34, 0.5], md: [-0.62, 0.34, 0.5], di: [0.25, 0.3, 1], dd: [-0.25, 0.3, 1], pi: [0, 1, 0], pd: [0, 1, 0], fi: [0.8, 0.8, 0.1, 0.05], fd: [0.8, 0.8, 0.1, 0.05] };
  let P = s < tM + 0.02 ? une({ risa: 0.6, abre: s > tF && s < tF + 0.16 ? 0.12 : 1, mx: 0.05, bw: 0.13, bu: 0.012, bd: 0.05, bc: 0.05, cejaA: 0.9, rubor: 1, lado: 0.05 * Math.sin((s - t0) * 4) }, PO1) : z < 0.55 ? une({ abre: 1.3, pup: 0.6, my: 0.6, biz: 0.3, bw: 0.075, bu: 0.05, bd: 0.06, bc: 0, cejaA: 1.6, cejaT: -0.4 }, ACH) : une({ abre: 0.95, my: -0.2, bw: 0.09, bu: 0.01, bd: 0.012, bc: -0.045, cejaA: 0.6, cejaT: -0.9 }, ACH); if (yo > 0) P = mix(P, une({ abre: 0, feliz: yo > 0.6 ? 1 : 0, bw: 0.07, bu: 0.008, bd: 0.008, bc: 0.05, cejaA: 0.9, cejaT: -0.2, rubor: 1 }, YOG), yo);
  A.robot(une({ x: 0.08, y: 0.74 * yo + 0.03 * res * yo, z: 0, ry: s < tF + 0.2 ? 0.2 * Math.sin((s - t0) * 3.2) : 0, tapa: ta, aplasta: 1 - 0.1 * im + 0.1 * res * yo - 0.03 * yo, ruleta: 0.4 * Math.sin(s * 3) + 2 * im }, P)); const FR = A.ROB.en([0, 0.94, 0.5]); if (s < tR + 0.26) { if (s < tR) pega(A, F, s, tM, FR, { i: 4, k: 0, e: 0.62, rz: -0.03 }); else despega(A, s, tR, FR, { i: 4, e: 0.62, rz: -0.03 }); } if (s > tT) { F.humo(s, tT, [-0.15, 1.2, 0], 0.7, 14, [0, 0.9], 0.8); F.humo(s, tT + 0.1, [0.18, 1.2, 0], 0.7, 14, [0, 1.1], 0.8); F.humo(s, tT + 0.24, [0, 1.25, 0], 0.7, 12, [0, 1.2], 0.8); }
  A.carton({ x: -0.5, y: 0.2, z: 0.62, ry: 0.26, rx: -0.22, rz: 0.06, esc: 0.52 });
  const sus = suave(tramo(s, tR - 0.3, tR - 0.05)); A.torre({ x: -0.72, y: 1.6, z: -1.5, esc: 0.23, t, cuello: 1, ry: 0.3 * sus, lado: -0.13 * sus, mx: 0.6 * sus, my: -0.4 * sus, abre: lerp(0.95, 0.7, sus), bw: lerp(0.34, 0.17, sus), bu: sus * 0.07 + 0.014, bd: sus * 0.1 + 0.014, bc: 0.05, cejaA: 0.8, viento: 0.25 + 0.5 * res * yo, etiqueta: 0, cartel: 0 });
  camara(W, via(s, [[t0, [0, 1.3, 4.5], [0, 0.88, 0]], [tF, [0, 1.28, 4.15], [0, 0.88, 0], 'r'], [tM, [0, 1.3, 4.0], [0, 0.92, 0], 'r'], [tM + 0.3, [0, 1.4, 4.2], [0, 1.08, 0], 'g'], [tR - 0.2, [0, 1.42, 4.05], [0, 1.1, 0], 'r'], [tR + 0.2, [-0.04, 1.68, 4.75], [-0.04, 1.52, 0], 's'], [D + 0.3, [-0.04, 1.7, 4.6], [-0.04, 1.55, 0], 'r']]), sacude(s, [[tM, 0.05], [tT, 0.03]]));
  if (s > tR - 0.13) { const k = 1 + 0.1 * res; golpeT('re', 'RESPIRA', s, tR, { px: 540, py: 1452, d: 1.5, alto: 150 * k, max: 860 * k, rz: 0.012, mat: AZUV[0] }, 12, 12); }
};

// 4 · «¿ME LO SUBES A CASA?» · la grieta de atrás y el calcetín · «NO SE ADMITEN DEVOLUCIONES»… que se desploma · 6 MESES PARA RECLAMAR
const E4 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { tM, tG, tC, tF, tU, tD, tS, g1, g2, g3 } = T4(e), aso = s < g1 ? 0 : s < g2 ? 1 : s < g3 ? 2 : 3, tir = [g1, g2, g3].reduce((a, h) => a + (s > h ? Math.exp(-(s - h) * 12) : 0), 0), D = e.fin - e.ini - 0.3, z = s - tM, im = z > 0 ? Math.exp(-z * 7) * Math.cos(z * 30) : 0, gi = suave(tramo(s, tG, tG + 0.2)) - suave(tramo(s, tF, tF + 0.18)), ca = tramo(s, tM + 0.02, tM + 0.24), y = 0.74 * (1 - ca * ca), gl = s > tM + 0.24 ? Math.exp(-(s - tM - 0.24) * 9) * Math.cos((s - tM - 0.24) * 30) : 0, su = rebote(tramo(s, tU, tU + 0.24)), d = s - tD, cl = s - tS; borra(70 * Math.max(pico(s, tG + 0.1, 0.05), pico(s, tF + 0.09, 0.05)), 0); A.salon({ yr: 1.55 });
  const YOG = { mi: [0.62, 0.34, 0.5], md: [-0.62, 0.34, 0.5], di: [0.25, 0.3, 1], dd: [-0.25, 0.3, 1], pi: [0, 1, 0], pd: [0, 1, 0], fi: [0.8, 0.8, 0.1, 0.05], fd: [0.8, 0.8, 0.1, 0.05] }, BAJ = { mi: [0.66, 0.3, 0.2], md: [-0.66, 0.3, 0.2], di: [0.1, -1, 0.2], dd: [-0.1, -1, 0.2], pi: [-1, 0, 0], pd: [1, 0, 0], fi: 0.3, fd: 0.3 }, NERV = { abre: 1.1, pup: 0.75, bw: 0.09, bu: 0.01, bd: 0.012, bo: 0.012, bc: -0.02, cejaA: 1.2, cejaT: -0.7 }, BUENO = { abre: 0.95, risa: 0.7, my: 0.45, mx: 0.65 * Math.sin((s - tU) * 3.6 - 1.4), bw: 0.1, bu: 0.01, bd: 0.012, bc: 0.05, cejaA: 1.4, cejaT: -0.3, rubor: 1 }, PALO = { mi: [0.36, 0.86, 0.56], di: [-0.5, 0.5, 0.1], pi: [-0.3, 0, -1], fi: 0.7, md: [-0.7, 0.3, 0.2], dd: [-0.1, -1, 0.2], pd: [1, 0, 0], fd: 0.3 }, PAV = { abre: 1.3, pup: 0.55, my: 0.1, bw: 0.09, bu: 0.05, bd: 0.07, bc: -0.03, cejaA: 1.6, cejaT: -0.6 };
  const P = z < 0 ? une({ abre: 0, feliz: 1, bw: 0.07, bu: 0.008, bd: 0.008, bc: 0.05, cejaA: 0.9, cejaT: -0.2, rubor: 1 }, YOG) : s < tG ? une({}, NERV, BAJ, { mx: 0.95 * Math.sin((s - tM) * 13), my: 0 }) : s < tU - 0.02 ? une({}, NERV, BAJ, { mx: 0 }) : d < 0 ? une({}, BUENO, PALO) : cl < 0 ? une({}, PAV, BAJ, { mx: 0.4, my: -0.6, mi: [0.72, 0.62, 0.3], di: [0.3, 1, 0], pi: [0, 0, 1], fi: 0 }) : une({}, PAV, BAJ, { my: -0.75, bw: 0.08, bu: 0.012, bd: 0.014, bo: 0.01, bc: -0.03, abre: 1.15, mi: [0.3, 0.2, 0.66], md: [-0.3, 0.2, 0.66], di: [-0.5, 0.8, 0], dd: [0.5, 0.8, 0], pi: [0, 0, -1], pd: [0, 0, -1] });
  A.robot(une({ x: 0.08 * (1 - tramo(s, tG, tG + 0.1)), y, z: 0, ry: PI * gi, grieta: 1, asoma: s > tU ? aso : 0, calcetin: suave(tramo(s, tC - 0.26, tC)), aplasta: 1 - 0.08 * im - 0.12 * gl - (cl > 0 ? 0.12 * Math.exp(-cl * 7) * Math.cos(cl * 26) : 0), lado: (s < tU ? 0.012 * Math.sin(s * 44) : 0.03 * tir * Math.sin(s * 70)) }, P, s > tU && d < 0 && aso ? { mx: s < g2 ? -0.95 : 0.1, my: s < g2 ? -0.5 : 0.2, risa: 0.3, abre: 1.05 + 0.2 * tir, bw: 0.13, bu: 0.018, bd: 0.03, bt: 1, bc: 0.03, cejaT: -0.8, cejaA: 1.3 } : {})); if (z < 0.62) { const FR = A.ROB.en([0, 0.94, 0.5]); pega(A, F, s, tM, FR, { i: 5, k: 1, e: 0.62, rz: 0.04 }); } if (ca >= 1) F.humo(s, tM + 0.24, [0, 0.04, 0.5], 0.6, 10); if (s > tC) F.humo(s, tC, [0, 0.42, 0.62], 0.3, 8); if (gi > 0.5 && s < tC) for (let i = 0; i < 6; i++) { const a = (s - tG - 0.16) - 0.09 * i; if (a > 0 && a < 0.5) K.mete(ASTI, 0.12 * (K.rd(i, 1) - 0.5), Math.max(0.03, 0.4 - 0.2 * K.rd(i, 2) - 3.2 * a * a), 0.56 + 0.25 * a, { esc: 0.7, rx: 9 * a + i, rz: i }); }
  // sudor
  if (s > tM + 0.3 && s < tG + 0.05) K.chorro(K.AGU, s, tM + 0.3, tG, { P: [0.5, 0.75, 0.3], V: [0.7, 1.0, 0.4], aV: [0.3, 0.3, 0.2], g: 6, n: 11, dura: 0.6, esc: 1.5 });
  if (s > g1 && d < 0) K.chorro(K.AGU, s, g1 + 0.1, tD, { P: [0.42, 0.78, 0.3], V: [0.7, 1.0, 0.4], aV: [0.3, 0.3, 0.2], g: 6, n: 8, dura: 0.6, esc: 1.4 }); [g1, g2, g3].forEach((h, i) => F.humo(s, h, [-0.44 + 0.08 * i, 0.3, 0.42], 0.16, 5));
  // el cartel: sube, presume… y se desploma
  if (s > tU - 0.02) { const q = Math.max(0, d), B = d < 0 ? { x: 0.3, y: lerp(0.5, 1.86, su) + 0.02 * Math.sin(s * 9), z: 0.6, rz: -0.03 + 0.07 * Math.sin((s - tU) * 15) * Math.exp(-(s - tU) * 3), rx: 0 } : { x: 0.3 - 0.2 * tramo(q, 0, 0.36), y: Math.max(0.1, 1.86 - 7.4 * q * q) + (q > 0.48 ? 0.1 * Math.abs(Math.sin((q - 0.48) * 16)) * Math.exp(-(q - 0.48) * 8) : 0), z: 0.6 + 0.4 * tramo(q, 0, 0.45), rz: -0.03 + 0.16 * suave(tramo(q, 0, 0.46)), rx: -1.34 * suave(tramo(q, 0.16, 0.5)) }; A.cartelNo(une({ esc: 1.16 * Math.max(0.05, Math.min(1, su)), palo: d < 0.05 ? 1 : 0 }, B)); if (q > 0.46) { F.humo(s, tD + 0.47, [-0.4, 0.05, 1.05], 0.6, 12); F.humo(s, tD + 0.48, [0.5, 0.05, 1.05], 0.6, 12); } if (d > 0) A.paloRoto({ x: 0.42 + 0.5 * q, y: Math.max(0.05, 0.9 + 0.5 * q - 5 * q * q), z: 0.7, rz: -0.3 - 5 * Math.min(q, 0.42) }); }
  camara(W, via(s, [[0, [-0.04, 1.62, 4.6], [-0.04, 1.36, 0]], [tM, [-0.02, 1.55, 4.3], [-0.02, 1.26, 0], 'r'], [tM + 0.3, [0, 1.3, 4.1], [0, 0.94, 0], 'g'], [tG, [0, 1.28, 3.9], [0, 0.92, 0], 'r'], [tG + 0.2, [0, 1.2, 3.5], [0, 0.74, 0], 'g'], [tF, [0, 1.16, 3.15], [0, 0.72, 0], 'r'], [tF + 0.24, [0.06, 1.58, 4.75], [0.06, 1.3, 0], 'g'], [tD, [0.06, 1.55, 4.45], [0.06, 1.3, 0], 'r'], [tD + 0.4, [0, 1.4, 4.4], [0, 0.78, 0], 's'], [tS, [0, 1.36, 4.3], [0, 0.3, 0], 'r'], [D + 0.3, [0, 1.3, 3.95], [0, 0.2, 0], 'r']]), sacude(s, [[tM, 0.05], [tM + 0.24, 0.03], [tC, 0.03], [tD + 0.47, 0.06], [tS, 0.1]]));
  if (cl > -0.13) { A.selloRegla(s, tS, { px: 540, py: 1226, d: 1.6, ancho: 1010, rz: 0.03 }); golpeT('m1', '6  MESES', s, tS, { px: 540, py: 1144, d: 1.5, alto: 200, max: 830, rz: 0.03, mat: ROJV[0] }, 13, 12); golpeT('m2', 'PARA  RECLAMAR', s, tS + 0.06, { px: 540, py: 1318, d: 1.48, alto: 120, max: 850, rz: 0.03, mat: ROJV[0] }, 10, 12); }
};

// 5 · El pulgar del cuñado teclea «¿ÚLTIMO PRECIO?» · el mensaje sale por la ventana, cruza el cielo y va derecho a la frente de la torre: es el fotograma 0
const E5 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { D, k0, k1, tE, tV, tK } = T5(e); borra(0, 90 * pico(s, tK, 0.05));
  if (s < tK) {   // ——— junto a la ventana
    A.salon({ yr: 1.1 }); const n = 15 * tramo(s, k0, k1), vol = s - tE, baja = Math.pow(tramo(s, tE + 0.06, tE + 0.34), 2), MX = 1.62, MY = 2.5 - 2.4 * baja, MZ = 1.3, E_ = 0.55; A.movil({ x: MX, y: MY, z: MZ, n, esc: E_, rz: 0.02 * Math.sin(s * 3) - 0.3 * baja, rx: -0.04 });
    // el pulgar: a saltitos por las teclas y, al final, ¡allá va!
    const KT = [[2, 0], [4, 1], [1, 2], [3, 0], [5, 1], [2, 2], [4, 0], [0, 1], [3, 2]], kt = tramo(s, k0, k1) * 8, i0 = Math.min(7, Math.floor(kt)), f0 = kt - i0, a = A.MOV.tecla(...KT[i0]), b = A.MOV.tecla(...KT[i0 + 1]), sal = Math.sin(PI * Math.min(1, f0 * 1.2)), bot = [0.02, -0.97, 0.03], ir = suave(tramo(s, k1, k1 + 0.22)), L = mezcla(mezcla(a, b, suave(Math.min(1, f0 * 1.2))), bot, ir), alz = s < k1 ? 0.16 * sal : 0.32 * Math.sin(PI * ir) + (s > k1 + 0.22 && s < tE ? 0.2 * suave(tramo(s, k1 + 0.24, tE - 0.12)) * (1 - tramo(s, tE - 0.09, tE)) : 0) + 0.5 * tramo(s, tE + 0.05, tE + 0.3), Pw = A.MOV.en(L); A.pulgar({ x: Pw[0] + 0.7 * baja, y: Pw[1], z: Pw[2] + 0.13 + alz * 0.6, pulsa: alz < 0.03 ? 1 : 0, esc: 0.55, gira: 0.5 + 0.05 * Math.sin(s * 9) });
    if (vol > 0) { const u = vol / (tK - tE + 0.05), Pm = [lerp(1.62, 1.82, u), 2.75 + 1.0 * u - 0.35 * u * u, lerp(1.6, -3.6, u * u)]; A.mensaje(0, { x: Pm[0], y: Pm[1], z: Pm[2], cz: 0.05 + 0.5 * Math.sin(u * 5) * (1 - u), esc: 0.62 * Math.min(1, 0.2 + vol * 6) }); F.humo(s, tE, [1.62, 2.2, 1.55], 0.4, 10); }
    camara(W, via(s, [[0, [1.62, 2.72, 4.5], [1.62, 2.62, 0]], [tE, [1.62, 2.7, 4.2], [1.62, 2.6, 0], 'r'], [tK, [1.66, 2.8, 3.9], [1.72, 3.0, 0], 's']]), sacude(s, [[tE, 0.03]])); return;
  }
  // ——— el vuelo, por encima de la pista
  const u = tramo(s, tK, D), Zm = lerp(43, 1.05, Math.pow(u, 0.94)), q = s - D; A.aeropuerto({ nubes: 1, cz: Zm, sz: Math.max(1.6, Zm - 6), sy: 2, somb: 6 }); const ve = suave(tramo(q, -1.0, -0.8)), P = mix(une({}, DIGNA, { cuello: 0.55, viento: 0.25, mx: 0.4 }), une({}, SUSTO, { my: 0.5, biz: 0.1, abre: 1.28 }), ve), cer = suave(tramo(q, -0.3, 0)); A.torre(une({ t }, mix(P, SUSTO, cer))); const Fr = A.TOR.en('frente');
  const g = suave(tramo(q, -0.4, 0)), M = [lerp(0.34 * Math.sin(u * 7), Fr[0], g), lerp(lerp(7.0, 3.3, suave(u)) + 0.14 * Math.sin(u * 16), Fr[1], g), Math.max(Fr[2], Zm)]; A.mensaje(0, { x: M[0], y: M[1], z: M[2], cz: lerp(0.13 * Math.sin(u * 13), 0.05, g), cy: 0.16 * Math.cos(u * 9) * (1 - g) });
  const gap = lerp(4.5, CAM0[0][2] - Fr[2], suave(tramo(q, -0.3, 0))), h = suave(tramo(q, -0.42, 0)), Pc = [lerp(M[0] * 0.5, CAM0[0][0], h), lerp(M[1] + 1.75, CAM0[0][1], h), M[2] + gap], Lc = [lerp(M[0] * 0.5, CAM0[1][0], h), lerp(M[1] + 0.12, CAM0[1][1], h), lerp(M[2] - 2, 0, h)]; camara(W, [Pc, Lc], [0, 0]); for (let i = 0; i < 26; i++) { const zz = M[2] + 2 - ((s * 34 + 27 * K.rd(i, 1)) % 24), an = 6.28 * K.rd(i, 2), r = 1.7 + 1.8 * K.rd(i, 3); if (g < 0.6) K.mete(RAYO, M[0] + r * Math.cos(an), M[1] + 0.4 + r * Math.sin(an), zz, { sz: 1, esc: (1 - g) * (0.6 + 0.8 * K.rd(i, 4)) }); }
};
const TRES = function (t, k, s, e, W) { const X = W.X; X.apagar(); W.F.empieza(); W.K.empieza(); borra(0, 0); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, W.F, W.K, W.Q, W.C, W.TOR); W.K.acaba(); W.F.acaba(); X.cierra(); };

// ——— sonidos: con los mismos instantes que la animación ———
const golpes = (L) => {
  const E = L.escenas, g = [];
  const pon = (k, t, n, vol, fin) => { const x = { t: E[k].ini + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol }; if (fin != null) x.fin = E[k].ini + fin; if (x.fin == null || x.fin > x.t + 0.03) g.push(x); };
  { const { tA, tN, tF, tQ, tB, tR } = TI.T0(E[0]);   // ¡plof! · la oferta, un tintineo de nada · la factura, que rueda y luego la aplasta · la bola de paja
    pon(0, 0, 'aer-plof0', 0.34); pon(0, tA, 'whoosh', 0.09); pon(0, tN, 'aer-tin', 0.13); pon(0, tN + 0.1, 'aer-cuello', 0.03); pon(0, tF - 0.02, 'aer-rollo', 0.1); pon(0, tQ - 0.02, 'aer-tope', 0.12); pon(0, tB, 'tim-paja', 0.07); pon(0, tR, 'aer-rollo', 0.06); pon(0, tR + 0.33, 'aer-chof', 0.09); }
  { const { tC, tP, tY, tS, tE, tR, tF, tO, tV, p1, tZ, tL, tM } = TI.T1(E[1]);   // Ciudad Real, 2015 · el cuello, la etiqueta, la tabla · el sofá y su muelle · grillos, la paleta · el flequillo que se cae y ¡plof!
    pon(1, tC, 'dec-golpe', 0.17); pon(1, tP, 'aer-plof1', 0.2); pon(1, tY, 'dec-golpe', 0.2); pon(1, tS - 0.06, 'whoosh', 0.16); pon(1, tS + 0.12, 'aer-cuello', 0.04); pon(1, tE, 'aer-etiqueta', 0.07); pon(1, tR, 'aer-tabla', 0.13); pon(1, tF, 'jer-boing', 0.06); pon(1, tO + 0.06, 'abu-muelle', 0.05); pon(1, tV - 0.05, 'whoosh', 0.1); pon(1, tV + 0.02, 'aer-grillo', 0.09); pon(1, p1, 'aer-paleta', 0.08); pon(1, tZ - 0.02, 'whoosh', 0.07); pon(1, tL, 'aer-flequillo', 0.09); pon(1, tM, 'aer-plof2', 0.3); }
  { const { t0, q1, q2, tN, a1, a2, tB, tV, tC, tO, tM } = TI.T2(E[2]);   // la paleta a saltitos · ¡PUM! · SUBASTA ANULADA · láminas de estación, campanil y monedas · saca pecho… ¡plof!, y se desinfla
    pon(2, t0 - 0.06, 'whoosh', 0.14); [0.33, 0.66].forEach(q => pon(2, t0 - 0.05 + q * (tN - 0.05 - t0), 'pop', 0.05)); pon(2, q1, 'dec-golpe', 0.13); pon(2, q2, 'dec-golpe', 0.13); pon(2, tN - 0.24, 'whoosh', 0.09); pon(2, tN - 0.005, 'aer-mazo', 0.34); pon(2, a1 + 0.04, 'dec-golpe', 0.19); pon(2, a2, 'dec-golpe', 0.2); pon(2, tB - 0.06, 'whoosh', 0.15); pon(2, tB + 0.08, 'aer-laminas', 0.1, tV + 0.02); pon(2, tV, 'aer-campanil', 0.075); pon(2, tC + 0.5, 'aer-monedas', 0.075, tM + 0.5); pon(2, tO, 'aer-hincha', 0.05); pon(2, tM, 'aer-plof3', 0.3); pon(2, tM + 0.16, 'jer-desinfla', 0.06); }
  { const { t0, tF, tM, tT, tR } = TI.T3(E[3]);   // la foto · ¡plof!, se abre la tapa · el cuenco de yoga y el aire
    pon(3, t0 - 0.06, 'whoosh', 0.15); pon(3, tF - 0.03, 'paq-foto', 0.1); pon(3, tM, 'aer-plof1', 0.19); pon(3, tT, 'aer-tapa', 0.09); pon(3, tR, 'aer-cuenco', 0.08); pon(3, tR + 0.1, 'aer-aire', 0.035); }
  { const { tM, tG, tC, tF, tU, tD, tS, g1, g2, g3 } = TI.T4(E[4]);   // ¡plof! y culetazo · media vuelta, cascotes, el calcetín · el cartel, que se parte y se cae · el sello
    pon(4, tM, 'aer-plof2', 0.22); pon(4, tM + 0.24, 'aer-culo', 0.12); pon(4, tG, 'whoosh', 0.1); pon(4, tG + 0.2, 'aer-cascotes', 0.06); pon(4, tC - 0.02, 'aer-calcetin', 0.16); pon(4, tF, 'whoosh', 0.1); pon(4, tU, 'pop', 0.1); [g1, g2, g3].forEach((h, i) => pon(4, h, 'aer-crec' + i, 0.06)); pon(4, tD, 'aer-crac', 0.13); pon(4, tD + 0.47, 'cena-madera', 0.085); pon(4, tS, 'aer-sello', 0.31); }
  { const { D, k0, k1, tE, tV, tK } = TI.T5(E[5]);   // ocho toquecitos y ¡allá va! · la ventana · el vuelo, que silba cada vez más cerca (y el ¡plof! es el fotograma 0)
    pon(5, 0, 'whoosh', 0.1); pon(5, k0, 'aer-teclas', 0.08); void k1; void tV; pon(5, tE, 'aer-envia', 0.17); pon(5, tK - 0.06, 'whoosh', 0.14); pon(5, tK, 'aer-vuela', 0.17, D); }
  return g.sort((x, y) => x.t - y.t);
};

const FILTRO = '<svg width="0" height="0" style="position:absolute"><filter id="bar" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur id="bar-f" stdDeviation="0 0"/></filter></svg>';
const pildoras = {
  'es-aeropuerto-10000': pildora3d({
    slug: 'es-aeropuerto-10000', cuenta: 'es', voz: VOZ_ELEVEN, T: { es: { titulo: 'Ofrecieron 10.000 € por un aeropuerto', guion: GUION } },
    fijo: () => FILTRO + '<div class="hud i fmt">CASO REAL</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'var SIN_TABLERO = true;\n' + [PAQ, FAM, CAR, CAB, TAC, MUD, TOR].map(m => m.SCRIPT).join('\n') + '\n' + TIEMPOS + '\n' + POSES + "\nconst ASTI = W3.K.nube(40, new W3.X.T.BoxGeometry(0.09, 0.03, 0.05), W3.Q.luce(0xe9d2a8, 0.2), true), RAYO = W3.K.nube(40, new W3.X.T.BoxGeometry(0.014, 0.014, 1.7), new W3.X.T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, toneMapped: false, depthWrite: false, fog: false }), false);\nconst " + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, sub: { max: 3, largo: 18 }, cola: 2.0, corte2d: 'seco', pausas: { 2: { frase: 0, dur: 0.25 + TI.X2 }, 3: { frase: 0, dur: 0.25 + TI.X3 } }, sonidos: { escena: null }, texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
