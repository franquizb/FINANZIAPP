// Formato extenso (≈37 s) · @finanziapp.es (España), en 3D (tres.js + _paquete3d.js + _familia3d.js + _cara3d.js + _gasolina3d.js). Sale el miércoles 30-dic-2026 y solo vale ese día.
// es-gasolina-31 · «Si tu coche es de gasolina, llénalo antes de que acabe el año. Si es diésel, ni te muevas.» Guion, fuentes, cuentas y portada: guiones/2026-12-es-gasolina-31.md.
// Voz: VOZ_ELEVEN (David Martin), sin tocar sus ajustes. Las dos mangueras, los coches y la gasolinera: _gasolina3d.js.
//
// Fuentes (consultadas el 23-dic-2026):
// - Real Decreto-ley 49/2026, de 21 de diciembre (BOE del 22), art. 1 y preámbulo: en enero de 2027 la rebaja del Impuesto sobre Hidrocarburos es de 15 céntimos por litro en la gasolina y sigue en
//   20 en el gasóleo; vale del 1 al 31 de enero. https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-26787
// - Agencia Tributaria, carteles de tipos: en diciembre la rebaja era de 20 céntimos para los dos; gasolina 95: 27,269 → 32,269 cts/litro; diésel: 17,9 → 17,9.
//   https://sede.agenciatributaria.gob.es/Sede/todas-noticias/2026/diciembre/22/nuevas-medidas-combatir-crisis-energetica-medio.html
// - IVA de los carburantes: 21 % (el 10 % del RDL 7/2026 acabó el 30-jun-2026; los RDL 18, 25 y 49/2026 no lo repiten para carburantes).
// Lo que sube es el impuesto: el precio final lo pone cada gasolinera. En Canarias, Ceuta y Melilla este impuesto no se paga.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), CAR = require('./_cara3d'), GAS = require('./_gasolina3d');

// ——— cuentas ———
const IVA = 1.21, L50 = 50, r2 = (x) => Math.round(x * 100 + 1e-7) / 100;
cuadra('el 1 de enero: 20 − 15 = 5 cts de impuesto; con el 21 % de IVA, cts/litro', r2((20 - 15) * IVA), 6.05);
cuadra('y sale igual de los carteles: 32,269 − 27,269', r2(32.269 - 27.269), 5);
cuadra('en 50 litros, euros', r2(L50 * 6.05 / 100), 3.03);
cuadra('desde el 1 de febrero sin prórroga, gasolina: 15 cts + IVA × 50 litros', r2(15 * IVA * L50 / 100), 9.08);
cuadra('desde el 1 de febrero sin prórroga, diésel: 20 cts + IVA × 50 litros', r2(20 * IVA * L50 / 100), 12.1);
cuadra('sale el miércoles 30/12/2026', new Date(Date.UTC(2026, 11, 30)).getUTCDay(), 3);

const TEXTO = `Si tu coche es de gasolina, mañana es el último día para llenarlo con el impuesto más bajo. Si es diésel, tranqui: te toca en febrero. ⛽

Qué cambia el 1 de enero:
• Gasolina: la rebaja del impuesto baja de 20 a 15 céntimos por litro. Con el IVA, son 6 céntimos más por litro: unos 3 € en un depósito de 50 litros.
• Diésel: sigue con 20 céntimos de rebaja. Se queda igual.

Y el 31 de enero se acaba la rebaja para todos. Si no la alargan, desde el 1 de febrero un depósito de 50 litros lleva unos 9 € más de impuestos si es de gasolina y unos 12 € más si es diésel.

Guárdate las dos fechas:
📌 31 de diciembre: llena si es gasolina.
📌 31 de enero: llena sea lo que sea, si no hay prórroga.

Ojo:
• Lo que sube es el impuesto. El precio final lo pone cada gasolinera y también depende del mercado.
• Vale para la Península y Baleares. En Canarias, Ceuta y Melilla no se paga este impuesto.
• El decreto ya está en vigor, pero el Congreso todavía tiene que convalidarlo.
• Llena el depósito, no bidones: guardar gasolina en casa es peligroso.

¿Quién va siempre en reserva en tu casa? Mándaselo hoy, que mañana se acaba.

Contenido educativo, no es asesoramiento financiero. Cuentas nuestras para 50 litros, con el 21 % de IVA.

Fuentes: Real Decreto-ley 49/2026, de 21 de diciembre (BOE del 22), artículo 1. Agencia Tributaria, nota del 22-12-2026. Consultadas el 23-12-2026.

#gasolina #diesel #ahorro #coche #finanzaspersonales`;

const GUION = [
  [0, 'Si tu coche es de *gasolina*, §*llénalo* §antes de que acabe el año. §Si es *diésel*, §ni te muevas.'],
  [1, 'El {{1|uno}} de enero §sube el *impuesto* §de la gasolina: §*{{6 céntimos|seis céntimos}}* §por litro, §con el {{IVA|iva}}. §El del *diésel* §se queda *igual*.'],
  [2, 'En un depósito §de *{{50 litros|cincuenta litros}}*, §son *{{3 euros|tres euros}}*. §No te haces *rico*. §Pero hoy §son *tuyos*.'],
  [3, 'Y ojo, *diésel*, §que tú vas *después*.'],
  [4, 'La rebaja §de los carburantes §acaba el *{{31|treinta y uno}} de enero*. §Si no la *alargan*, §en *febrero* §un depósito sube §*{{9 euros|nueve euros}}* §si es de gasolina… §y *{{12|doce}}* §si es diésel.'],
  [5, 'Mándaselo §a quien siempre §va en *reserva*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .1em; } #sub { text-shadow: 0 2px 14px rgba(0,0,0,.95), 0 0 5px rgba(0,0,0,.85); }
  .vin { background: radial-gradient(140% 90% at 50% 48%, transparent 60%, rgba(3,5,12,.34) 100%), linear-gradient(rgba(7,11,22,.7) 0%, rgba(7,11,22,.5) 17%, transparent 31%, transparent 82%, rgba(7,11,22,.5) 100%); }
  .rt { position: absolute; left: 50%; top: 1392px; padding: 11px 32px 16px; border-radius: 22px; background: rgba(9,14,27,.93); border: 4px solid #e2e8f0;
    color: #fff; font-size: 72px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums; box-shadow: 0 12px 44px rgba(0,0,0,.5); }
  .rt.p { font-size: 60px; } .rt.g { font-size: 92px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #ef4444; background: rgba(52,7,10,.95); } .rt.verde { border-color: #4ade80; }
  .rt .a { color: #ffcf5a; } .rt .r { color: #ff8379; } .rt .v { color: #6ef0a0; }
  .nota { position: absolute; left: 50%; top: 1500px; font: 700 33px/1.3 ${MONO}; color: #e3e9f5; background: rgba(7,11,22,.86); border-radius: 12px; padding: 8px 18px; opacity: 0; text-align: center; white-space: nowrap; }
  .flash { position: absolute; inset: 0; background: #fff; opacity: 0; }
  .flash.f2 { background: radial-gradient(circle at 50% 60%, rgba(255,120,100,.95) 0%, rgba(255,60,48,.5) 36%, rgba(255,40,40,0) 76%); }
`;
const nota = (txt, st) => `<div class="nota" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`, rt = (cls, txt, st) => `<div class="rt ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;

const ESCENAS = [
  // 0 · El grito y la hamaca
  { html: () => rt('g amb', 'DIÉSEL: <span class="a">TRANQUI</span>', 'top:1372px') + `<div class="flash f2"></div>`,
    anim: function (s, e, el) { ver(el.querySelector('.rt'), s, 1.72, 2.58); el.querySelector('.f2').style.opacity = 0.3 * imp(s, 0.42, 8); } },
  // 1 · Las campanadas
  { html: () => rt('roja', 'SUBE EL <span class="r">IMPUESTO</span>', 'top:1392px') + rt('roja', '<span class="r">POR LITRO</span>', 'top:1424px') + nota('El precio final lo pone cada gasolinera', 'top:1512px') + nota('Península y Baleares', 'top:1560px') + rt('g amb', 'DIÉSEL: <span class="a">IGUAL</span>', 'top:1392px') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, r = el.querySelectorAll('.rt'), n = el.querySelectorAll('.nota'); ver(r[0], s, M[0] + 0.12, M[2] - 0.1); ver(r[1], s, M[2] + 0.22, M[3] + 0.3); ver(r[2], s, M[6]); ver(n[0], s, M[0] + 0.3, M[3] + 0.3); ver(n[1], s, M[3] + 0.6, M[5] + 0.2); el.querySelector('.flash').style.opacity = 0.95 * imp(s, M[3] + 0.35, 7) * (s >= M[3] + 0.35 ? 1 : 0); } },
  // 2 · Los tres euros
  { html: () => `<div class="flash f2"></div>`, anim: function () {} },
  // 3 · La hamaca
  { html: () => '', anim: function () {} },
  // 4 · Febrero
  { html: () => rt('amb p', 'SI NO HAY <span class="a">PRÓRROGA</span>', 'top:1452px') + nota('Impuestos de 50 litros, con el 21 % de IVA', 'top:1548px'),
    anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.rt'), s, M[2] + 0.1, M[4] - 0.1); ver(el.querySelector('.nota'), s, M[5] + 0.1); } },
  // 5 · Captura, envío y empalme
  { html: () => rt('amb p', 'MÁNDASELO A <span class="a">QUIEN VA EN RESERVA</span>', 'top:1488px;font-size:45px'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, D = e.fin - e.ini; ver(el.querySelector('.rt'), s, M[1] + 0.3, D - 1.0); } }
];

// ——— ayudas de la página ———
const POSES = `
const ROJOV = [W3.X.pulido(0xd30f22, { roughness: 0.35, envMapIntensity: 0.35, emissive: 0xb00418, emissiveIntensity: 0.6 }), W3.X.mat(0x4a040b, { roughness: 0.6 })], VERDV = [W3.X.pulido(0x0fa24b, { roughness: 0.3, envMapIntensity: 0.4, emissive: 0x0a8a3c, emissiveIntensity: 0.55 }), W3.X.mat(0x04341a, { roughness: 0.6 })], NEGV = [W3.X.pulido(0x20242f, { roughness: 0.3, envMapIntensity: 0.6, emissive: 0x181b24, emissiveIntensity: 0.5 }), W3.X.mat(0x07080c, { roughness: 0.6 })], AMBV = [W3.X.pulido(0xffa61f, { roughness: 0.3, envMapIntensity: 0.45, emissive: 0xd07400, emissiveIntensity: 0.6 }), W3.X.mat(0x5a2c00, { roughness: 0.6 })];
const BLAN = new W3.X.T.MeshBasicMaterial({ color: 0xfff8ea, toneMapped: false });
const MUDAS = new Set(), muda = (m) => { if (!MUDAS.has(m)) W3.S.traverse(o => { if (o.isMesh && o.material === m) { o.castShadow = false; MUDAS.add(m); } }); };
// texto macizo con contorno de pegatina: cae de golpe en t0 (golpeT) o ya está puesto (fijaT)
const golpeT = (k, txt, s, t0, o, w) => { if (s < t0 - 0.13) return; W3.X.cae(k, txt, s, t0, o); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832; W3.X.cae(k + 'o' + i, txt, s, t0, Object.assign({}, o, { px: o.px + w * Math.cos(a), py: o.py + w * Math.sin(a), d: o.d + 0.035, mat: BLAN })); } muda(BLAN); };
const fijaT = (k, txt, o, w) => { W3.X.cifra(k, txt, o); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832; W3.X.cifra(k + 'o' + i, txt, Object.assign({}, o, { px: o.px + w * Math.cos(a), py: o.py + w * Math.sin(a), d: o.d + 0.035, mat: BLAN })); } muda(BLAN); };
// manos en puntos del mundo: agarra(manguera, pose, { mi: [x, y, z], md: [x, y, z] })
const agarra = (Q, p, H) => { Q.pone(p); Q.g.updateMatrixWorld(true); const o = {}; for (const k in H) o[k] = Q.g.worldToLocal(new W3.T.Vector3(...H[k])).toArray(); return Q.pone(Object.assign({}, p, o)); };
// fuegos artificiales repartidos por el cielo, uno cada 0,6 s
const cohetes = (G, s, z) => { for (let i = 0; i < 14; i++) { const t0 = i * 0.62 - 0.5; if (s > t0 && s < t0 + 1.3) G.fuego(s, t0, [[-3.2, 2.6, -0.6, 3.6, -3.8, 1.2][i % 6], [4.4, 5.0, 5.6, 4.2, 5.2, 4.7][i % 6], z || -8], 1.7, i % 4); } };
// barrido: desenfoque horizontal (o vertical) del lienzo 3D en un latigazo de cámara
const LIENZO = document.getElementById('c3d'), borra = (h, v) => { const a = Math.round(h || 0), b = Math.round(v || 0), f = document.getElementById('bar-f'); if (a < 2 && b < 2) { if (LIENZO.style.filter) LIENZO.style.filter = ''; return; } f.setAttribute('stdDeviation', a + ' ' + b); LIENZO.style.filter = 'url(#bar)'; };
const pico = (s, t0, d) => Math.max(0, 1 - Math.abs(s - t0) / d);
const PANICO = { abre: 1.28, ojoG: 1.3, pup: 0.5, cejaA: 1.3, cejaT: -0.9, bw: 0.14, bu: 0.1, bd: 0.145, bc: 0, bt: 0.16, bb: 0.09, bl: 0.5, camp: 0.9, enf: 0, risa: 0, rubor: 0.5 };
const RISA = { feliz: 1, cejaA: 0.7, cejaT: -0.3, bw: 0.13, bu: 0.012, bd: 0.13, bc: 0.05, bt: 0.24, bl: 0.45, bb: 0, camp: 0 };
const CHULO = { abre: 0.62, mx: 0, my: 0, cejaA: 0.35, cejaT: 0.15, bw: 0.085, bu: 0.004, bd: 0.012, bc: 0.045, bx: 0.02, bt: 0, bb: 0, bl: 0 };
// la verde pegando el grito, abrazada al despertador (es el fotograma 0; la escena 5 acaba aquí)
const GRITO = (s) => Object.assign({}, PANICO, { incl: 0.24, ry: 0.03 * Math.sin(s * 9), ojoG: 1.3 + 0.025 * Math.sin(s * 41), mx: 0.1 * Math.sin(s * 23), my: -0.08, bw: 0.142 + 0.006 * Math.sin(s * 47), bd: 0.142 + 0.01 * Math.sin(s * 43), camp: 0.85 + 0.15 * Math.sin(s * 61), aplasta: 1.03 + 0.02 * Math.sin(s * 52), lado: 0.035 * Math.sin(s * 33), cano: [0.17, -0.33 + 0.02 * Math.sin(s * 37), 1.13 + 0.02 * Math.sin(s * 31), 0.2, 0.24], mi: [0.272, 0.24, 0.3], md: [-0.272, 0.24, 0.3], di: [-0.35, 0.15, 0.9], dd: [0.35, 0.15, 0.9], pi: [-1, 0, -0.25], pd: [1, 0, -0.25], ci: [1, 0.2, -0.2], cd: [-1, 0.2, -0.2] });
const GRITON = function (t, s, W, X, F, K, G, C, sh) {
  const v = 0.5 + 0.5 * Math.sin(s * 25); G.luzN({ hemi: 0.95, col: [1.5 * v, 0.1, 0.3, 1.0, 0xff3b30] }); X.sombra(2.2, 0, 0.7, 0.1); G.estacion(t); cohetes(G, 3.2 + s); camara(W, C, sh);
  G.surtidor(0, { x: 0.92, y: 0, z: -1.15, ry: -0.3, txt: ['ÚLTIMO DÍA', '31', '#ff5a4a'], luz: 0.6 + 0.4 * v }); const g = GRITO(s); G.verde(g); G.despertador({ x: 0, y: 0.255, z: 0.4, rx: -0.12, esc: 0.6, suena: 1, t: s, txt: '23:59' }); G.manga(0, G.VERDE.punto('cola'), G.SUR[0].boca(), { sa: [0.1, -0.3, -0.3] });
  const B = G.VERDE.punto('boq'); K.chorro(K.VER, s, -1, 9, { P: B, V: [-0.45, 0.5, 0.9], aV: [0.6, 0.5, 0.5], n: 26, g: 4.2, dura: 0.6, esc: 0.95 }); [-1, 1].forEach(k => K.chorro(K.VER, s, -1, 9, { P: G.VERDE.punto([k * 0.2, 0.86, 0.12]), V: [k * 0.8, 0.75, 0.25], aV: [0.3, 0.35, 0.2], n: 9, g: 4, dura: 0.6, esc: 0.75, sem: k + 3 }));
};
// boquilla dentro de un punto del mundo: coloca a la manguera y dobla la boquilla hasta P
const enchufa = (Q, p, P, h, k) => { Q.pone(p); Q.g.updateMatrixWorld(true); const l = Q.d.worldToLocal(new W3.T.Vector3(...P)); return Q.pone(Object.assign({}, p, { cano: [h == null ? 0.3 : h, l.x, l.y, l.z, k == null ? 0.25 : k] })); };
// la negra tumbada en la hamaca con la copa
const TUMBADA = (s) => Object.assign({}, CHULO, { x: 0.04, y: 0.33, z: 0.1, lado: -0.5 + 0.03 * Math.sin(s * 3.1), incl: -0.08, ry: 0.06, gaf: [0, 0, 0, 0], ti: [-0.52, 0.3, 0.26, -1.15, -0.55], td: [-0.6, 0.42, 0.18, -1.15, -0.3], rod: 0.3, mi: [0.62, 0.86, -0.12], di: [-0.7, 0.6, 0], ci: [1, 0.1, -0.2], pi: [0, -0.2, 1], md: [-0.4, 0.74, 0.26], dd: [0.1, 1, 0.1], pd: [0.7, 0, 0.6], cd: [-1, -0.5, 0.2], fd: 0.75 });
// la copa en la mano y la pajita larga hasta la boca
const SORBO = (G, s, o) => { const m = G.NEGRA.punto('md'), c = [m[0] + 0.015, m[1] - 0.13, m[2] + 0.05]; G.copa({ x: c[0], y: c[1], z: c[2], rz: -0.06 + 0.04 * Math.sin(s * 5), esc: 1.2 }); G.pajita(c, G.NEGRA.punto(o || [-0.035, 0.572, 0.2]), 0.16); };
`;

// 0 · Gancho: 0,00 la verde grita abrazada a las 23:59 · 0,42 LLÉNALO ANTES DE ENERO · 1,60 latigazo a la negra en su hamaca · 2,50 la verde llena el coche a presión · «si es diésel»: coche con pepinos en los faros
const E0 = function (t, s, e, W, X, F, K, G) {
  const M = e.seg[0].marcas, D = e.fin - e.ini - 0.3, TN = 0.42, tB = 1.6, tC = 2.5, tD = M[2] - 0.06, tE = M[3] - 0.02; borra(130 * pico(s, tB, 0.09) + 60 * pico(s, tC, 0.05), 0);
  if (s < TN) { GRITON(t, s, W, X, F, K, G, via(s, [[0, [0, 0.68, 2.14], [0, 0.585, 0.1]], [TN, [0.02, 0.66, 2.0], [0, 0.59, 0.1], 'r']]), sacude(s, [[0.02, 0.03], [0.22, 0.02], [0.36, 0.02]])); return; }
  if (s < tB) {   // ——— el rótulo: bota del susto delante del surtidor
    const a = s - TN, sal = 0.17 * Math.abs(Math.sin(a * 8.4)) * Math.exp(-a * 0.7), px = tramo(s, tB - 0.11, tB); G.luzN({ hemi: 1.0, col: [1.6 * (0.5 + 0.5 * Math.sin(s * 25)), -0.3, 0.5, 1.2, 0xff3b30] }); X.sombra(3, 0, 0.8, 0); G.estacion(t); cohetes(G, 3.2 + s);
    camara(W, via(s, [[TN, [0, 0.62, 3.1], [0, 0.44, 0]], [tB - 0.11, [0.06, 0.6, 2.8], [0, 0.43, 0], 'r'], [tB, [0.5, 0.6, 2.8], [2.4, 0.45, 0], 'l']]), sacude(s, [[TN, 0.12]]));
    G.surtidor(0, { x: 0.86, y: 0, z: -0.95, ry: -0.3, txt: ['ÚLTIMO DÍA', '31', '#ff5a4a'], luz: 0.6 + 0.35 * Math.sin(s * 25) }); const g = GRITO(s); G.verde(Object.assign(g, { rebota: sal, incl: 0.06, aplasta: g.aplasta + 0.14 * Math.cos(a * 16.8) * Math.exp(-a), mi: [0.272, 0.36, 0.3], md: [-0.272, 0.36, 0.3], ti: [0.15 + 0.1 * sal, sal * 0.5, 0.05, 0.5 * sal, 0.4], td: [-0.15 - 0.1 * sal, sal * 0.2, 0.05, 0.3 * sal, -0.4], ojoG: 1.34 })); G.despertador({ x: 0, y: 0.375 + sal, z: 0.4, esc: 0.6, suena: 1, t: s }); G.manga(0, G.VERDE.punto('cola'), G.SUR[0].boca());
    K.chorro(K.VER, s, 0, 9, { P: G.VERDE.punto('boq'), V: [-0.5, 0.9, 0.7], aV: [0.8, 0.6, 0.6], n: 30, g: 4.2, dura: 0.7, esc: 1.05 }); F.humo(s, TN, [0, 0.03, 0.3, 1], 0.9, 18);
    golpeT('a1', 'LLÉNALO', s, TN, { px: 540, py: 1240, d: 2.0, alto: 216, max: 930, rz: 0.025, mat: ROJOV }, 13); golpeT('a2', 'ANTES DE ENERO', s, TN + 0.1, { px: 540, py: 1440, d: 2.0, alto: 150, max: 930, rz: 0.025, mat: ROJOV }, 12); F.golpe(0, s, TN, X.enPantalla(540, 1230, 2.15), 0.5);
  } else if (s < tC) {   // ——— la negra, en su playa
    G.luzP({}); X.sombra(3, 0, 0.8, 0); G.arena(); const ll = 1 - tramo(s, tB, tB + 0.12), sor = suave(tramo(s, tB + 0.2, tB + 0.42)), cej = tramo(s, tB + 0.5, tB + 0.62);
    camara(W, via(s, [[tB, [-1.1, 0.98, 3.3], [-2.6, 0.7, 0]], [tB + 0.13, [0.0, 0.94, 3.25], [-0.02, 0.68, 0], 'g'], [tC, [0.1, 0.9, 2.95], [0.03, 0.7, 0], 'r']]), sacude(s, [[tB + 0.12, 0.03]])); void ll;
    G.palmera({ x: -1.18, y: 0, z: -0.55, t }); G.surtidor(1, { x: 1.2, y: 0, z: -0.75, ry: -0.35, txt: ['DIÉSEL', '+0', '#ffb52e'] }); const bal = 0.06 * Math.sin(s * 3.1); G.hamaca({ A: [-1.1, 1.2, -0.25], B: [1.08, 1.3, -0.3], sag: 0.8, ancho: 0.86, bal }); 
    const p = Object.assign(TUMBADA(s), { bw: lerp(0.085, 0.022, sor), bu: lerp(0.004, 0.014, sor), bd: 0.014, bc: lerp(0.045, 0, sor), bx: -0.03 * sor, cAb: 2.6 * cej, cejaT: 0.2, gaf: [-0.05 * cej, 0.06 * cej, 0.1 * cej, 0] }); G.negra(p); SORBO(G, s); G.manga(1, G.NEGRA.punto('cola'), G.SUR[1].boca(), { sa: [0.2, -0.3, -0.3], sb: [0, -0.7, 0.3] });
  } else if (s < tD) {   // ——— la verde llena el coche a presión
    const a = s - tC, bo = a * 13, g = Math.max(0, Math.sin(bo)), lle = tramo(s, tC, tD - 0.1); G.luzN({ col: [0.8, -0.5, 0.6, 1.6, 0xff8a5a] }); X.sombra(3, 0, 0.8, 0); G.estacion(t); camara(W, via(s, [[tC, [0.25, 1.02, 4.4], [0.03, 0.84, 0]], [tD, [0.08, 0.95, 3.95], [0.0, 0.82, 0], 'r']]), sacude(s, [[tC + 0.03, 0.05]]));
    G.surtidor(0, { x: 1.2, y: 0, z: -1.5, ry: -0.35, txt: ['LITROS', String(Math.floor(4 + 46 * lle)).padStart(2, '0'), '#5dff9a'] }); G.coche({ x: -0.2, y: 0, z: 0.05, ry: -0.36, esc: 0.8, abre: 1.2, ojoG: 1.12 + 0.12 * g, pup: 0.7 - 0.2 * g, cejaA: 1 + g, cejaT: -0.5, mx: 0.7, my: 0.5, bw: 0.12, bu: 0.01, bd: 0.02 + 0.02 * g, bc: -0.02, infla: 0.35 + 0.65 * lle + 0.15 * g, aplasta: 1 - 0.07 * g + 0.05 * lle, sinTapa: 1, col: 0xe2362b }); const P = G.COC.punto('tapa');
    enchufa(G.VERDE, Object.assign({}, PANICO, { x: 0.68, y: 0.34, z: -0.3, ry: -0.3, lado: 0.16 + 0.05 * g, aplasta: 1 - 0.14 * g, bw: 0.13, bu: 0.02, bd: 0.05, bt: 0.45, bb: 0.45, bl: 0, camp: 0, prieto: g > 0.55 ? 1 : 0, cejaT: 0.8, cejaA: 0.2, rubor: 0.9, mi: [0.25, 0.36 - 0.03 * g, 0.12], md: [-0.25, 0.36 - 0.03 * g, 0.12], di: [-0.5, 0.3, 0.8], dd: [0.5, 0.3, 0.8], pi: [-1, 0, -0.2], pd: [1, 0, -0.2], ti: [0.12, 0, 0.05, 0, 0.3], td: [-0.12, 0, 0.05, 0, -0.3], rod: 1 }), [P[0], P[1] - 0.05, P[2]], 0.34, 0.34); X.pon(CAJON, { x: 0.68, y: 0.17, z: -0.3, ry: -0.3 });
    G.manga(0, G.VERDE.punto('cola'), G.SUR[0].boca(), {}); [-1, 1].forEach(k => K.chorro(K.VER, s, tC, 9, { P: G.VERDE.punto([k * 0.2, 0.9, 0.1]), V: [k * 0.8, 0.9, 0.3], aV: [0.4, 0.4, 0.3], n: 12, g: 4, dura: 0.6, esc: 0.9, sem: k + 3 }));
  } else {   // ——— diésel: ni te muevas
    const des = tramo(s, tD + 0.34, tD + 0.52), cae = tramo(s, tD + 0.4, tD + 0.72), vu = tE, po = tramo(s, vu - 0.02, vu + 0.14), ya = s > vu + 0.12, ab = des * (1 - (ya ? 1 : 0)); G.luzP({}); X.sombra(3, 0, 0.8, 0); G.arena(); camara(W, via(s, [[tD, [-0.2, 1.0, 4.7], [0.05, 0.74, 0]], [tD + 0.5, [0, 0.95, 4.45], [0.05, 0.73, 0], 'r'], [D, [0.14, 0.9, 4.0], [0.05, 0.72, 0], 'r']]), sacude(s, [[vu + 0.12, 0.04]]));
    G.palmera({ x: -1.35, y: 0, z: -1.2, t }); G.sombrilla({ x: 0.3, y: 0, z: -1.5, rz: -0.12, esc: 1.05 }); G.toalla({ x: -0.2, y: 0, z: 0.1, ry: 0.08 });
    G.coche({ x: -0.34, y: 0, z: 0, ry: 0.1, esc: 0.84, col: 0x2f74e0, abre: 1.15, ojoG: 1 + 0.14 * ab, pup: 0.7, mx: 0.75, my: 0.35, cejaA: 0.2 + 0.9 * ab, cejaT: -0.6 * ab, bw: lerp(0.13, 0.07, ab), bu: lerp(0.004, 0.02, ab), bd: lerp(0.02, 0.03, ab), bc: lerp(0.07, -0.02, ab), pepino: 1, aplasta: 1 + 0.03 * Math.sin(s * 5) + 0.05 * ab - 0.12 * imp(s, vu + 0.12, 9), ti: 0 }); PEPINO(G, W, s, { t0: tD + 0.36, vu, cae, po, ya });
    const m = s < vu + 0.12 ? po : 1 - suave(tramo(s, vu + 0.3, vu + 0.46)), pt = 0.03 * Math.abs(Math.sin((s - vu) * 11)) * (1 - m) * (ya ? 1 : 0), re = ya ? [-0.38, 0.78 + pt, 0.46] : [-0.33, 0.34, 0.12]; G.negra(Object.assign({}, CHULO, { x: 0.62, y: 0, z: 0.3, ry: -0.3, lado: -0.05 + 0.12 * m, gaf: [0, 0, 0, 0], bc: 0.05, mi: [0.3, 0.56, 0.24], di: [-0.1, 1, 0.1], pi: [-0.6, 0, 0.6], fi: 0.75, ci: [1, -0.4, 0], brazoL: 0.8, md: mezcla(re, [-0.42, 0.55, 0.8], m), dd: ya && m < 0.5 ? [-0.7, 0, 0.6] : m > 0.2 ? [-0.2, 1, 0.1] : null, pd: ya && m < 0.5 ? [0, -1, 0] : m > 0.2 ? [-0.2, 0, -1] : [0, 0, 1], cd: [-0.5, -0.6, 0.3] })); const c = G.NEGRA.punto('mi'), cq = [c[0] - 0.01, c[1] - 0.13, c[2] + 0.04]; G.copa({ x: cq[0], y: cq[1], z: cq[2], rz: 0.06, esc: 1.2 }); G.pajita(cq, [cq[0] - 0.12, cq[1] + 0.42, cq[2]], 0.02);
    if (!ab) for (let i = 0; i < 3; i++) { const q = ((s * 0.7 + i / 3) % 1); G.suelta('Z', '#2f74e0', { x: -0.62 - 0.25 * q, y: 1.15 + 0.6 * q, z: 0.4, esc: 0.2 + 0.24 * q, rz: 0.3 * Math.sin(q * 6), op: Math.sin(PI * q) }); }
  }
};

// 1 · Campanadas con gotas-uva · el surtidor pega el salto · +6 cts y se le caen los papeles · la foto · el +0 de la negra
const E1 = function (t, s, e, W, X, F, K, G) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, tA = M[0] - 0.05, tB = M[2] - 0.06, tC = M[3] + 0.35, tD = M[5] + 0.25, tF = R[3] ? R[3].ini : M[6]; borra(60 * pico(s, tD, 0.05), 0);
  const noche = () => { G.estacion(t); cohetes(G, s); };
  if (s < tA) {   // ——— doce gotas en un segundo
    const du = tA - 0.08, n = 12, k = Math.min(n, Math.floor(n * tramo(s, 0.02, du) + 0.001)), f = (n * tramo(s, 0.02, du)) % 1, inf = 0.15 + 0.95 * k / n, ab = Math.abs(Math.sin(PI * n * tramo(s, 0.02, du))); G.luzN({}); X.sombra(2.6, 0, 0.8, 0); noche(); camara(W, via(s, [[0, [-0.12, 0.86, 2.55], [0.02, 0.74, 0]], [tA, [0.06, 0.8, 2.1], [0, 0.72, 0], 'r']]), sacude(s, [[0.02, 0.04]]));
    G.reloj({ x: 0.5, y: 1.62, z: -1.0, ry: -0.2, esc: 0.72 + 0.05 * imp(f, 0, 6), h: -0.02 * (1 - k / n), m: -0.1 * (1 - k / n) }); G.surtidor(0, { x: -0.85, y: 0, z: -1.05, ry: 0.35, txt: ['UVAS', String(k).padStart(2, '0'), '#5dff9a'] });
    G.verde({ abre: 1.2, ojoG: 1.18 + 0.12 * k / n, pup: 0.6, my: 0.1, biz: 0.6 * k / n, cejaA: 1.1, cejaT: -0.5, infla: inf, bw: 0.05, bu: 0.02 + 0.045 * ab, bd: 0.02 + 0.045 * ab, bc: 0, bt: 0.2, aplasta: 1 - 0.05 * ab, rubor: 0.7, mi: [0.19, 0.115, 0.33], md: [-0.22, 0.4 + 0.12 * ab, 0.34], dd: [0.6, 0.75, 0.1], pd: [0.2, 0, -1], fd: 0.55, di: [-0.7, 0.15, 0.5], pi: [0, 1, 0], cano: [0.25, -0.2 - 0.05 * ab, 1.24 + 0.06 * ab, 0.1, 0.16] });
    G.plato({ x: 0.06, y: 0.19, z: 0.42, rx: 0.32 }); G.SUVA.forEach((p, i) => { if (i < k) return; const c = Math.cos(0.32), q = Math.sin(0.32); K.gota(K.VER, 0.06 + p[0], 0.19 + p[1] * c - p[2] * q, 0.42 + p[1] * q + p[2] * c, { esc: 2.7, sy: 0.85 }); }); [0, 1].forEach(j => { const u = f + j * 0.5, i = k + j; if (i >= n || u > 1) return; const p = G.SUVA[i]; K.gota(K.VER, lerp(0.06 + p[0], 0, u), lerp(0.29, 0.57, u) + 0.12 * Math.sin(PI * u), lerp(0.44, 0.2, u) + 0.12 * Math.sin(PI * u), { esc: 2.7 * (1 - 0.3 * u), rz: u * 5 }); });
  } else if (s < tB) {   // ——— el surtidor da el salto
    const j = tramo(s, tA + 0.02, tA + 0.2), es = 1 + 0.42 * Math.exp(-(s - tA) * 4.5) * Math.abs(Math.sin((s - tA) * 13)) + 0.1 * j, gi = suave(tramo(s, tA + 0.14, tA + 0.3)), vu = suave(tramo(s, tA + 0.72, tA + 0.9)); G.luzN({ col: [1.8 * (0.5 + 0.5 * Math.sin(s * 25)), 0.6, 1.0, 1.0, 0xff3b30] }); X.sombra(2.8, 0, 0.8, 0); noche(); camara(W, via(s, [[tA, [-0.02, 0.98, 3.45], [0.03, 0.9, 0]], [tB, [0.12, 0.96, 3.05], [0.06, 0.9, 0], 'r']]), sacude(s, [[tA + 0.03, 0.1], [tA + 0.26, 0.05]]));
    G.surtidor(0, { x: 0.52, y: 0, z: -0.35, ry: -0.16, estira: es, globo: 1 + 0.25 * imp(s, tA + 0.04, 5), txt: ['IMPUESTO', s < tA + 0.1 ? '+0' : '+' + Math.min(6, 1 + Math.floor((s - tA - 0.1) * 14)), '#ff5a4a'], luz: 0.7 + 0.3 * Math.sin(s * 25) }); F.golpe(0, s, tA + 0.03, [0.5, 1.5, 0.2], 0.5); K.gota(K.VER, 0, -5, 0, {});
    G.verde(Object.assign({}, PANICO, { x: -0.42, z: 0.12, ry: lerp(-0.05, 0.75, gi) - 0.85 * vu, abre: 1.25, ojoG: 1.25, mx: 0.8 * gi * (1 - vu), my: 0.5 * (1 - vu), infla: 0.9 * (1 - tramo(s, tA + 0.12, tA + 0.24)), bw: 0.055, bu: 0.03, bd: 0.05, bt: 0, bb: 0, bl: 0.3, camp: 0, rebota: 0.12 * Math.abs(Math.sin((s - tA) * 9)) * Math.exp(-(s - tA) * 2), md: [-0.255, 0.44, 0.2], dd: [0.15, 1, 0], pd: [1, 0, 0.1], mi: [0.255, 0.44, 0.2], di: [-0.15, 1, 0], pi: [-1, 0, 0.1], cano: [0.2, -0.06, 1.46, 0.05, -0.1] })); G.manga(0, G.VERDE.punto('cola'), G.SUR[0].boca(), {});
    K.chorro(K.VER, s, tA + 0.12, tA + 0.3, { P: G.VERDE.punto([0, 0.57, 0.2]), V: [0.3, 0.8, 1.6], aV: [0.8, 0.6, 0.5], n: 60, g: 5, dura: 0.7, esc: 1.7 });
  } else if (s < tC) {   // ——— +6 cts: se le caen los papeles
    const a = s - tB; G.luzN({ col: [1.4 * imp(s, tB, 3), 0, 0.6, 1.4, 0xff5a40] }); X.sombra(2.8, 0, 0.8, 0); noche(); camara(W, via(s, [[tB, [0, 0.8, 3.25], [0, 0.62, 0]], [tC, [-0.1, 0.78, 2.85], [0, 0.62, 0], 'r']]), sacude(s, [[tB + 0.04, 0.12]])); G.surtidor(0, { x: 1.0, y: 0, z: -1.2, ry: -0.35, txt: ['IMPUESTO', '+6', '#ff5a4a'] });
    G.verde(Object.assign({}, PANICO, { rebota: 0.2 * Math.abs(Math.sin(a * 9)) * Math.exp(-a * 1.4), lado: 0.09 * Math.sin(a * 21), bw: 0.12, bo: 0.012, bu: 0.03, bd: 0.06, bt: 0.3, bb: 0.2, bl: 0.2, camp: 0, mi: [0.34 + 0.12 * Math.sin(a * 17), 0.86 + 0.14 * Math.cos(a * 17), 0.22], md: [-0.34 + 0.12 * Math.sin(a * 15 + 1), 0.86 + 0.14 * Math.cos(a * 15 + 1), 0.22], di: [0.3, 1, 0.2], dd: [-0.3, 1, 0.2], pi: [0, 0, 1], pd: [0, 0, 1], cano: [0.2, 0.05 * Math.sin(a * 30), 1.46, 0.05, -0.1] })); G.papeles(s, tB + 0.02, { P: [0, 0.75, 0.3], V: [0, 2.3, 0.7], n: 30, dura: 2.6, esc: 0.95 }); G.manga(0, G.VERDE.punto('cola'), G.SUR[0].boca(), {});
    golpeT('b1', '+6 CTS', s, tB + 0.06, { px: 540, py: 1290, d: 2.3, alto: 250, max: 940, rz: -0.03, mat: ROJOV }, 14); F.golpe(0, s, tB + 0.06, X.enPantalla(540, 1290, 2.45), 0.6);
  } else if (s < tD) {   // ——— la foto
    const a = s - tC; G.luzP({ fondo: 0x2a1a50 }); X.sombra(3, 0, 0.8, 0); G.arena(); camara(W, via(s, [[tC, [0.05, 0.92, 3.1], [0, 0.84, 0]], [tD, [-0.05, 0.9, 2.88], [0, 0.85, 0], 'r']]), sacude(s, [[tC + 0.02, 0.05]])); G.palmera({ x: -1.3, y: 0, z: -1.2, t });
    const en = rebote(tramo(s, tC + 0.02, tC + 0.24)), yb = -0.75 * (1 - en), rf = 0.035 * Math.sin(a * 9) - 0.25 * (1 - en), j = Math.abs(Math.sin(a * 15)); G.foto({ x: 0, y: 0.56 + yb, z: 0.36, rz: rf, ry: 0.04 * Math.sin(a * 5), esc: 0.8 });
    G.negra(Object.assign({}, RISA, { x: 0.02, y: 0.53 + yb, z: 0, gaf: [-0.01, 0.03 * Math.sin(a * 15), 0, 0], feliz: 1, cejaA: 1 + 0.4 * j, bw: 0.125, bd: 0.075 + 0.035 * j, bt: 0.3, aplasta: 1 - 0.05 * j, lado: 0.07 * Math.sin(a * 7.5), mi: [0.4, 0.28 - 0.35 * rf, 0.34], md: [-0.42, 0.28 + 0.35 * rf, 0.34], di: [-0.35, 0.1, 1], dd: [0.35, 0.1, 1], pi: [-1, 0, -0.35], pd: [1, 0, -0.35], fi: 0.45, fd: 0.45, brazoL: 0.72 }));
  } else {   // ——— el diésel se queda igual: columpio en el +0 y matasuegras
    const a = s - tD, ig = tF + 0.06, so = tramo(s, ig, ig + 0.12), rec = tramo(s, ig + 0.42, ig + 0.56), ex = sale(so) * (1 - rec); G.luzP({}); X.sombra(3, 0, 0.8, 0); G.arena(); camara(W, via(s, [[tD, [0.3, 0.9, 4.2], [0.04, 0.84, 0]], [ig, [0.1, 0.88, 3.75], [0.05, 0.83, 0], 'r'], [D, [-0.02, 0.86, 3.45], [0.06, 0.82, 0], 'r']]), sacude(s, [[ig + 0.04, 0.03]]));
    G.palmera({ x: 1.35, y: 0, z: -1.3, t, ry: 1 }); G.sombrilla({ x: -1.15, y: 0, z: -1.7, rz: 0.12, esc: 1 }); const bl = 0.05 * Math.sin(a * 5); G.mas({ x: -0.6, y: 0.74, z: 0.02, rz: 0.06 * Math.sin(a * 6), esc: 0.95 }); G.cero({ x: 0.3, y: 0.02, z: 0, rz: bl });
    G.negra(Object.assign({}, CHULO, { x: 0.3, y: 0.22, z: 0.1, lado: bl * 0.8, incl: -0.12, gaf: [-0.02, 0, 0.05, 0], cejaA: 0.6 + 0.5 * so, infla: 0.7 * so * (1 - rec), bw: lerp(0.085, 0.022, so * (1 - rec)), bu: 0.006, bd: 0.012, bc: 0.05 * (1 - so), ti: [0.17, 0.1 + 0.05 * Math.sin(a * 6), 0.5, -0.9, 0.2], td: [-0.17, 0.1 - 0.05 * Math.sin(a * 6), 0.5, -0.9, -0.2], mi: [0.4, 0.68, 0.2], di: [0.5, 0.5, -0.6], pi: [-0.6, 0.3, -0.6], fi: 0.85, md: mezcla([-0.4, 0.68, 0.2], [-0.2, 0.42, 0.34], so), dd: so > 0.5 ? [0.3, 1, 0.1] : [-0.5, 0.5, -0.6], pd: so > 0.5 ? [1, 0, 0.2] : [0.6, 0.3, -0.6], fd: 0.85 })); const B = G.NEGRA.punto([0, 0.565, 0.2]); if (so > 0) G.matasuegras({ x: B[0], y: B[1], z: B[2] + 0.02, ry: 0.55, rz: 0.03, ex, t: s, esc: 1.0 });
  }
};

// 2 · El depósito se llena · el coche eructa tres euros · «no te haces rico» · al bolsillo
const E2 = function (t, s, e, W, X, F, K, G) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, tA = M[1] - 0.04, tB = M[2] - 0.06, tC = M[3] - 0.06, tr = R[2] ? R[2].ini : tB + 0.5; borra(0, 0);
  if (s < tA) {
    const v = suave(tramo(s, 0.05, tA - 0.16)), g = Math.max(0, Math.sin(s * 15)) * (1 - tramo(s, tA - 0.2, tA - 0.1)), ll = tramo(s, tA - 0.22, tA); G.luzN({ hemi: 1.15 }); X.sombra(3, 0, 0.8, 0); G.estacion(t); camara(W, via(s, [[0, [0.5, 1.1, 4.5], [-0.06, 0.78, 0]], [tA, [0.15, 1.02, 3.95], [-0.05, 0.76, 0], 'r']]), sacude(s, [[0.02, 0.04]]));
    G.coche({ x: -0.12, y: 0, z: -0.05, ry: -0.78, esc: 0.8, panza: 1.08, nivel: v, t: s, sinTapa: 1, abre: 1.15, ojoG: 1.05 + 0.2 * ll, pup: 0.75, mx: 0.6, my: 0.1, cejaA: 0.7 + 0.6 * ll, cejaT: -0.4, infla: 0.2 + 0.7 * v + 0.12 * g, bw: 0.1, bu: 0.006, bd: 0.012 + 0.012 * g, bc: 0.02 - 0.05 * ll, aplasta: 1 - 0.05 * g + 0.06 * v, col: 0xe2362b }); const P = G.COC.punto('tapa');
    enchufa(G.VERDE, { x: 0.6, y: 0.44, z: -0.62, ry: -0.05, lado: 0.12, aplasta: 1 - 0.12 * g, abre: 1.1, ojoG: 1.12, mx: -0.6, my: -0.3, cejaA: 0.6, cejaT: 0.4, bw: 0.07, bu: 0.006, bd: 0.02, bc: 0.05, bl: 0.6, mi: [0.24, 0.44 - 0.04 * g, 0.2], md: [-0.24, 0.44 - 0.04 * g, 0.2], di: [-0.8, 0.1, 0.4], dd: [0.8, 0.1, 0.4], pi: [-0.4, 0, -1], pd: [0.4, 0, -1] }, [P[0], P[1] - 0.05, P[2]], 0.3, 0.3); X.pon(CAJON, { x: 0.6, y: 0.27, z: -0.62, ry: -0.05 });
  } else if (s < tB) {   // ——— el eructo: tres monedas
    const a = s - tA, te = [0.0, 0.13, 0.26], im = te.reduce((q, x) => Math.max(q, imp(a, x, 7)), 0); G.luzN({ hemi: 1.1, cal: [2.2, 0, 1.0, 2.0, 0xffd27a] }); X.sombra(2.6, 0, 0.8, 0); G.estacion(t); camara(W, via(s, [[tA, [-0.1, 0.78, 3.15], [0, 0.74, 0]], [tB, [0.08, 0.76, 2.85], [0, 0.74, 0], 'r']]), sacude(s, te.map(x => [tA + x, 0.05])));
    G.coche({ x: 0, y: 0, z: -0.45, ry: 0.0, esc: 0.92, col: 0xe2362b, abre: 1.2, ojoG: 1.12 + 0.14 * im, pup: 0.6, my: -0.25, cejaA: 0.8 + im, cejaT: -0.4, bw: 0.13 + 0.03 * im, bu: 0.05 + 0.03 * im, bd: 0.05 + 0.05 * im, bc: 0, bl: 0.5, bt: 0.15, infla: 0.75 * (1 - tramo(a, 0.26, 0.5)), aplasta: 1 + 0.1 * im }); const P = [0, 0.42, 0.45];
    te.forEach((x, i) => { const b = a - x; if (b < 0) return; const X1 = [-0.36, 0, 0.36][i], u = sale(Math.min(1, b / 0.34)), w = Math.max(0, b - 0.34), y = lerp(P[1], 1.08 + (i === 1 ? 0.07 : 0), u) + 0.03 * Math.sin(w * 7 + i) + 0.22 * Math.sin(PI * u) * 0.5; G.euro(lerp(P[0], X1 * 0.98, u), y, lerp(P[2], 0.75, u), { esc: lerp(0.3, 0.84, u), ry: (1 - u) * 9 + 0.25 * Math.sin(w * 5 + i), rz: 0.1 * Math.sin(w * 4 + i * 2) }); F.chispas(s, tA + x, [P[0], P[1], P[2] + 0.1], 0.6, 12); });
    const t3 = Math.max(tA + 0.42, R[1].ini + 0.04); golpeT('c1', '3 €', s, t3, { px: 540, py: 1345, d: 1.9, alto: 280, max: 900, rz: 0.03, mat: VERDV }, 15); F.golpe(0, s, t3, X.enPantalla(540, 1345, 2.05), 0.42);
  } else if (s < tC) {   // ——— chistera y monóculo
    const pf = tr + 0.1, z = tramo(s, pf, pf + 0.4), tr_ = s > pf; G.luzP({ fondo: 0x3a1030, suelo: 0x5a1a40, hemi: 0.75, cal: [2.4, 0.4, 1.9, 2.0, 0xffd27a], foco: [2.2, 0, 0] }); X.sombra(2.6, 0, 0.8, 0); G.fondo(0); X.navidad(t, 0.8); camara(W, via(s, [[tB, [0.16, 0.8, 3.3], [0, 0.84, 0]], [tC, [-0.06, 0.78, 2.85], [0, 0.82, 0], 'r']]), sacude(s, [[tB + 0.03, 0.04], [pf, 0.05]]));
    G.coche({ x: 0, y: 0, z: -0.3, ry: 0.06, esc: 0.88, col: 0xe2362b, chistera: 1, mono: 1, chY: 2.6 * z - 2.6 * z * z + 0.012 * Math.sin(s * 9), chX: 0.6 * z, chR: -2.6 * z, moY: tr_ ? -0.62 * tramo(s, pf, pf + 0.2) : 0, moZ: 0.05, moR: tr_ ? 1.2 * z : 0, abre: tr_ ? 1.15 : 0.6, ojoG: tr_ ? 1.12 : 1, mx: tr_ ? 0 : 0.2, my: tr_ ? 0.6 : 0.1, cejaA: tr_ ? 1.2 : 0.5, cejaT: tr_ ? -0.9 : 0.1, cAb: 1, bw: tr_ ? 0.07 : 0.12, bu: tr_ ? 0.012 : 0.004, bd: tr_ ? 0.03 : 0.012, bc: tr_ ? -0.03 : 0.07, aplasta: 1 - 0.1 * imp(s, pf, 6) });
    [-0.24, 0, 0.24].forEach((x, i) => G.euro(x, 0.2 + 0.014 * Math.sin(s * 6 + i), 0.95, { esc: 0.6, ry: 0.35 * Math.sin(s * 3 + i) }));
  } else {   // ——— al bolsillo
    const a = s - tC, te = [0.1, 0.24, 0.38], gu = s > M[4] + 0.36 ? 1 : 0; G.luzN({ hemi: 1.25, sol: 1.9, contra: 0.4, fondo: 0x2d5fa8, cal: [1.2, 0.6, 1.8, 2.0, 0xffe2b0] }); X.sombra(2.6, 0, 0.8, 0); camara(W, via(s, [[tC, [0.1, 1.16, 3.3], [0, 1.04, 0]], [D, [-0.04, 1.14, 2.95], [0.02, 1.08, 0], 'r']]), sacude(s, te.map(x => [tC + x + 0.12, 0.025]).concat([[tC + 0.02, 0.03]])));
    const li = te.reduce((q, x) => q + (a > x + 0.12 ? 1 : 0), 0), aso = rebote(tramo(s, tC + 0.34, tC + 0.62)), da = suave(tramo(s, M[4] - 0.02, M[4] + 0.26)), yv = lerp(-0.4, 0.68, aso) + 0.02 * Math.sin(s * 9) * aso; G.bolsillo({ x: 0, y: 0, z: 0, abre: 1, lleno: 0.18 * li * (1 - 0.3 * aso) });
    te.forEach((x, i) => { const b = a - x + 0.3; if (b < 0) return; const u = Math.min(1, b / 0.42), y = 2.6 - 1.52 * u * u, x0 = [-0.46, 0.47, 0.05][i]; if (i === 2 && da > 0) return; if (u >= 1 && i < 2) G.euro(x0, 1.1 + 0.025 * Math.sin(s * 9 + i), -0.08, { esc: 0.95, rz: [0.2, -0.25][i] }); else if (u < 1) G.euro(x0, y, -0.08, { esc: 0.95, rx: (1 - u) * 5, rz: (1 - u) * 2 }); });
    G.verde({ x: 0.0, y: yv, z: -0.24, lado: 0.05 * Math.sin(s * 7), abre: 1.05, guina: gu, my: -0.05, cejaA: 0.8, bw: 0.125, bu: 0.006, bd: 0.08, bc: 0.05, bt: 0.32, bl: 0.4, rubor: 0.8, mi: mezcla(mezcla([0.24, 0.8, 0.02], [0.33, 0.5, 0.34], tramo(aso, 0.62, 0.95)), [0.33, 0.3, 0.8], da), di: mezcla([-0.3, 0.2, 1], [-0.45, 0.8, 0.3], da), pi: mezcla([0, -1, 0.3], [-0.3, 0, -1], da), fi: 0.35 + 0.3 * da, md: mezcla([-0.24, 0.8, 0.02], [-0.33, 0.5, 0.34], tramo(aso, 0.62, 0.95)), dd: [0.3, 0.2, 1], pd: [0, -1, 0.3], fd: 0.35, brazoL: 0.95 }); if (da > 0) { const m = G.VERDE.punto('mi'); G.euro(m[0] - 0.03, m[1] + 0.12, m[2] + 0.08, { esc: 0.95, ry: 0.35 * Math.sin((s - M[4]) * 7), rz: 0.1 * Math.sin(s * 5) }); F.chispas(s, M[4] + 0.22, [m[0], m[1] + 0.12, m[2] + 0.15], 0.7, 16); }
  }
};

// 3 · La negra se parte de risa… y se parte la hamaca
const E3 = function (t, s, e, W, X, F, K, G) { CAIDA(t, s, e.seg[0].marcas[0] + 0.12, W, X, F, K, G, e.seg[0].res[1].fin); };

// 4 · La cinta de la rebaja · la guillotina del 31 de enero · «si no la alargan» · febrero: suben las barras · +9 € · +12 €
const E4 = function (t, s, e, W, X, F, K, G) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, P0 = e.pausa ? e.pausa.voz : 0.9, tA = P0 - 0.12, tG = R[0].ini + 0.55 * (R[0].fin - R[0].ini), tC = M[2] - 0.06, tD = M[3] - 0.06, t9 = R[3].ini, t12 = R[4].ini + 0.04; borra(0, 40 * pico(s, t12, 0.06));
  if (s < tA) { CAIDA(t, 50 + s, 49.2, W, X, F, K, G, 0); return; }
  const esc = () => { G.estacion(t); X.sombra(3.2, 0, 1, 0); };
  if (s < tC) {   // ——— la cinta entera / la corta el 31 de enero
    const f = s * 9, cae = tramo(s, tG - 0.16, tG), hc = s >= tG, a = s - tG, fl = hc ? sale(tramo(a, 0, 0.16)) : 0, su = 0.045 * Math.sin(f), Lh = [-0.9 + 0.08 * fl, lerp(1.34, 1.16, fl) + su, 0.26], Rh = [0.9 - 0.08 * fl, lerp(1.34, 1.16, fl) + 0.045 * Math.sin(f + 1), 0.26];
    G.luzN({ hemi: 1.1, col: [1.6 * imp(s, tG, 4), 0, 1, 1.4, 0xff5a40] }); esc(); camara(W, via(s, [[tA, [-0.1, 1.05, 4.75], [0, 1.0, 0]], [tG - 0.2, [0.05, 1.1, 4.5], [0, 1.06, 0], 'r'], [tG + 0.05, [0, 1.0, 4.35], [0, 0.98, 0], 'g'], [tC, [0.06, 0.98, 4.05], [0, 0.95, 0], 'r']]), sacude(s, [[tA + 0.02, 0.03], [tG, 0.17]]));
    const ale = { rubor: 0.6, bw: 0.12, bu: 0.012, bd: 0.11, bt: 0.24, camp: 0, bb: 0 }, sus = { prieto: a < 0.24 ? 1 : 0, ojoG: 1.2, abre: 1.2, bw: 0.06, bu: 0.03, bd: 0.045, bt: 0, bb: 0, camp: 0 };
    agarra(G.VERDE, Object.assign({}, hc ? PANICO : RISA, hc ? sus : ale, { x: -0.7, ry: 0.16, rebota: hc ? 0 : 0.07 * Math.abs(Math.sin(f)), lado: hc ? 0.14 * imp(s, tG + 0.1, 5) : 0.06 * Math.sin(f), mx: 0.7, md: null, dd: [0.2, 1, 0], pd: [0, 0, 1], di: hc ? [0.2, 1, 0] : [0, 1, 0], pi: [0, 0, 1], fi: hc ? 0.1 : 0.7, fd: 0.7, brazoL: 0.72 }), { md: Lh, mi: hc ? [-0.38 - 0.1 * fl, 0.95, 0.3] : [-0.4, 1.02 + su, 0.33] });
    agarra(G.NEGRA, Object.assign({}, hc ? PANICO : RISA, hc ? sus : ale, { x: 0.7, ry: -0.16, rebota: hc ? 0 : 0.07 * Math.abs(Math.sin(f + 1.5)), lado: hc ? -0.14 * imp(s, tG + 0.1, 5) : 0.06 * Math.sin(f + 1), mx: -0.7, gaf: hc ? [-0.03, -0.12, 0.1, 0.01] : [0.01, 0.03, 0, 0], feliz: 0, di: [-0.2, 1, 0], pi: [0, 0, 1], dd: hc ? [-0.2, 1, 0] : [0, 1, 0], pd: [0, 0, 1], fd: hc ? 0.1 : 0.7, fi: 0.7, brazoL: 0.72 }), { mi: Rh, md: hc ? [0.38 + 0.1 * fl, 0.95, 0.3] : [0.4, 1.02 + su, 0.33] });
    G.hojaG({ x: 0, y: hc ? 0.05 * imp(s, tG, 9) * Math.abs(Math.sin(a * 34)) : (1.78 + 0.03 * Math.sin(s * 11)) * (1 - cae * cae), z: 0.36, hoja: '31', esc: 0.76 });
    if (!hc) G.cinta(0, Lh, Rh, { alto: 0.36, onda: 0.04, t: s });
    else { const u = sale(tramo(a, 0, 0.2)), vi = Math.exp(-a * 4); G.cinta(0, Lh, [lerp(-0.05, -0.72, u), lerp(1.3, 0.7, u) + 0.1 * Math.sin(a * 26) * vi, 0.44], { alto: 0.36, onda: 0.06 * Math.exp(-a * 2), t: s, u0: 0, u1: 0.5, suelta: 1 }); G.cinta(1, [lerp(0.05, 0.72, u), lerp(1.3, 0.7, u) + 0.1 * Math.cos(a * 26) * vi, 0.44], Rh, { alto: 0.36, onda: 0.06 * Math.exp(-a * 2), t: s, u0: 0.5, u1: 1 }); F.chispas(s, tG, [0, 1.25, 0.5], 1.1, 24); [-1, 1].forEach(k => F.humo(s, tG, [0.4 * k, 0.03, 0.5, 1], 0.55, 12)); F.golpe(1, s, tG, [0, 1.25, 0.55], 0.4); }
  } else if (s < tD) {   // ——— «si no la alargan»: tiran de los dos trozos
    const es = suave(tramo(s, tC + 0.02, tD - 0.24)), sn = tramo(s, tD - 0.24, tD - 0.12), tm = 0.012 * Math.sin(s * 70) * es, pr = es > 0.3 && sn < 0.5 ? 1 : 0; G.luzN({ hemi: 1.1 }); esc(); camara(W, via(s, [[tC, [0.0, 0.92, 4.0], [0, 0.86, 0]], [tD, [0, 0.9, 3.5], [0, 0.86, 0], 'r']]), sacude(s, [[tC + 0.02, 0.03], [tD - 0.24, 0.07]])); G.surtidor(0, { x: -1.3, z: -1.4, ry: 0.4 }); G.surtidor(1, { x: 1.3, z: -1.4, ry: -0.4 });
    const gap = lerp(0.22, 0.02, es) + 0.62 * sn, y = 0.78 + tm, hx = 0.45 - 0.03 * es, cara = { prieto: pr, abre: 1.1, ojoG: 1.08, cejaA: 0, cejaT: 0.9, bw: 0.12, bu: 0.025, bd: 0.04, bt: 0.5, bb: 0.5, bc: 0, rubor: 0.9, fi: 0.95, fd: 0.95, rod: 0.8 };
    agarra(G.VERDE, Object.assign({}, cara, { x: -0.62 - 0.05 * es, ry: 0.4, lado: 0.2 * es - 0.5 * sn + tm, mx: 0.5, di: [0.9, 0.2, 0.3], dd: [0.9, 0.2, 0.3], pi: [0, 0, -1], pd: [0, 0, 1], cd: [-0.6, -0.8, 0.4] }), { mi: [-hx, y + 0.06, 0.44], md: [-hx - 0.07, y - 0.08, 0.5] }); agarra(G.NEGRA, Object.assign({}, cara, { x: 0.62 + 0.05 * es, ry: -0.4, lado: -0.2 * es + 0.5 * sn - tm, mx: -0.5, gaf: [0.0, -0.06, 0, 0.0], di: [-0.9, 0.2, 0.3], dd: [-0.9, 0.2, 0.3], pi: [0, 0, 1], pd: [0, 0, -1], ci: [0.6, -0.8, 0.4] }), { md: [hx, y + 0.06, 0.44], mi: [hx + 0.07, y - 0.08, 0.5] });
    const ti = es * (1 - sn); G.cinta(0, [-hx, y, 0.52], [-gap, y + 0.3 * sn, 0.54], { alto: 0.4, tira: 0.8 * ti, onda: 0.1 * sn, t: s, u0: 0, u1: 0.5, suelta: 1 }); G.cinta(1, [gap, y + 0.3 * sn, 0.54], [hx, y, 0.52], { alto: 0.4, tira: 0.8 * ti, onda: 0.1 * sn, t: s, u0: 0.5, u1: 1 }); [-1, 1].forEach(k => K.chorro(k < 0 ? K.VER : K.ORO, s, tC + 0.2, tD, { P: [k * 0.72, 1.12, 0.2], V: [k * 0.7, 0.9, 0.3], aV: [0.4, 0.4, 0.3], n: 13, g: 4, dura: 0.6, esc: 1.1, sem: k + 5 }));
  } else {   // ——— febrero: las barras
    const h1 = 0.42 * suave(tramo(s, tD + 0.1, t9 - 0.05)), h9 = 0.5 * rebote(tramo(s, t9, t9 + 0.26)), z12 = tramo(s, t12 - 0.02, t12 + 0.3), h12 = 1.02 * rebote(z12), hv = h1 + h9, hn = h1 + 0.5 * rebote(tramo(s, t9 + 0.03, t9 + 0.29)) * (1 - 0) + h12, a9 = s >= t9, a12 = s >= t12, ali = a9 && !a12, tm = s < t9 ? 0.012 * Math.sin(s * 80) : 0, sus = tramo(s, t12 + 0.02, t12 + 0.16);
    G.luzN({ hemi: 1.1, col: [1.5 * imp(s, t12, 3), 0.4, 2.4, 1.4, 0xff5a40] }); esc(); cohetes(G, s - tD); camara(W, via(s, [[tD, [0, 1.0, 3.6], [0, 0.95, 0]], [t9, [0, 1.12, 3.75], [0, 1.08, 0], 'r'], [t9 + 0.3, [0.02, 1.4, 4.2], [0, 1.36, 0], 'g'], [t12 - 0.02, [0.0, 1.42, 4.3], [0.0, 1.38, 0], 'r'], [t12 + 0.3, [0.22, 2.2, 4.3], [0.14, 2.22, 0], 'g'], [D, [0.46, 2.3, 3.55], [0.38, 2.32, 0], 's']]), sacude(s, [[tD + 0.05, 0.12], [t9, 0.08], [t12, 0.13]]));
    const cg = tramo(s, tD - 0.1, tD + 0.04); G.hojaG({ x: 0, y: 1.1 - 1.1 * cg * cg + hv * 0.0 + 0.35, z: -0.55, hoja: '1', esc: 1.0 });  G.barra(0, { x: -0.52, h: hv + tm }); G.barra(1, { x: 0.52, h: hn - tm }); [-0.52, 0.52].forEach(x => { F.humo(s, tD + 0.06, [x, 0.03, 0.4, 1], 0.4, 12); });
    G.verde(Object.assign({}, a9 ? { abre: 1.2, ojoG: 1.2, pup: 0.55, cejaA: 1.2, cejaT: -0.9, bw: 0.09, bo: 0.01, bu: 0.02, bd: 0.03, bt: 0.4, bb: 0.4 } : PANICO, { x: -0.52, y: hv + tm, z: 0, ry: 0.12, mx: a12 ? 0.7 : 0.1, my: a12 ? 0.5 : -0.4, lado: 0.07 * Math.sin(s * 13), mi: [0.36, 0.62 + 0.1 * Math.sin(s * 19), 0.1], md: [-0.36, 0.62 - 0.1 * Math.sin(s * 19), 0.1], di: [0.8, 0.5, 0], dd: [-0.8, 0.5, 0], pi: [0, -1, 0.3], pd: [0, -1, 0.3], camp: 0 }));
    const gr = GRITO(s - D); G.negra(Object.assign({}, a12 ? Object.assign({}, gr, { incl: 0.05 }) : ali ? Object.assign({}, CHULO, { bw: 0.05, bu: 0.012, bd: 0.022, bc: 0.01 }) : Object.assign({}, CHULO, { bc: -0.02, bw: 0.06 }), { x: 0.52, y: hn - tm, z: 0, ry: a12 ? -0.1 : -0.12, lado: a12 ? 0.05 * Math.sin(s * 33) : 0.04 * Math.sin(s * 6), gaf: [-0.155 * sale(sus), 0.12 * sus, 0.3 * sus, 0.02 * sus], abre: a12 ? 1.28 : 0.9, mi: a12 ? [0.24, 0.72, 0.24] : ali ? [0.16, 0.97, 0.2] : [0.33, 0.34, 0.12], di: a12 ? [-0.3, 1, 0] : ali ? [-1, 0.3, 0] : null, pi: a12 ? [-1, 0, 0.2] : ali ? [0, -0.4, -1] : null, md: a12 ? [-0.24, 0.72, 0.24] : [-0.33, 0.34, 0.12], dd: a12 ? [0.3, 1, 0] : null, pd: a12 ? [1, 0, 0.2] : null })); if (ali) K.chorro(K.ORO, s, t9 + 0.35, t12, { P: [0.7, hn + 1.0, 0.2], V: [0.7, 0.5, 0.3], aV: [0.2, 0.2, 0.2], n: 7, g: 4, dura: 0.6 });
    const T9 = t9 + 0.02, T12 = t12 + 0.02; TEXTOB(X, W, s, T9, '+9 €', -0.47, hv - 0.34, 0.36, ROJOV, 'd9'); TEXTOB(X, W, s, T12, '+12 €', 0.52, hn - 0.34, 0.36, ROJOV, 'd12'); F.chispas(s, t9, [-0.52, hv, 0.4], 0.9, 18); F.chispas(s, t12, [0.52, hn, 0.4], 1.2, 26); if (a12) K.chorro(K.ORO, s, t12, 99, { P: G.NEGRA.punto('boq'), V: [-0.1, 1.5, 0.3], aV: [0.7, 0.5, 0.4], n: 26, g: 4.2, dura: 0.7, esc: 0.9 });
  }
};

// 5 · Cartel para la captura · el coche de la reserva · la verde lo ve y grita (empalma con el fotograma 0)
const E5 = function (t, s, e, W, X, F, K, G) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, tA = M[1] + 0.3, tL = tA + 1.42, tG = D - 0.5; borra(110 * pico(s, tA, 0.06), 0);
  if (s < tA) {   // ——— el cartel (quieto lo justo para capturarlo; ellos asoman por arriba)
    const en = rebote(tramo(s, 0.0, 0.26)), f = s * 5, le = Math.sin(s * 3.2); G.luzN({ hemi: 1.15, sol: 1.7 }); X.sombra(3, 0, 1, 0); G.estacion(t); camara(W, via(s, [[0, [0, 1.0, 4.62], [0, 1.14, 0]], [0.26, [0, 1.12, 4.5], [0, 1.215, 0], 'g'], [tA, [0, 1.12, 4.38], [0, 1.215, 0], 'r']]), sacude(s, [[0.05, 0.06]])); G.captura({ x: 0, y: lerp(-1.4, 0.97, en), z: 0.2, esc: 0.82 });
    const mira = s < 2.0 ? -0.9 : 0; G.verde({ x: -0.45, y: lerp(-1, 1.25, rebote(tramo(s, 0.16, 0.42))), z: 0.02, lado: 0.05 * Math.sin(f), abre: K.parpadea(s, 0.6) * 1.08, mx: 0.3 * le, my: mira, cejaA: 0.5, bw: 0.1, bu: 0.005, bd: 0.05, bc: 0.05, bt: 0.4, rubor: 0.7, mi: mezcla([0.24, 0.72, -0.02], [0.3, 0.6, 0.25], tramo(s, 0.34, 0.46)), md: mezcla([-0.24, 0.72, -0.02], [-0.3, 0.6, 0.25], tramo(s, 0.34, 0.46)), di: [0, 0.3, 1], dd: [0, 0.3, 1], pi: [0, -1, 0.3], pd: [0, -1, 0.3], fi: 0.35, fd: 0.35 }); G.negra(Object.assign({}, CHULO, { x: 0.45, y: lerp(-1, 1.25, rebote(tramo(s, 0.26, 0.52))), z: 0.02, lado: -0.05 * Math.sin(f + 1), abre: 1.05 * K.parpadea(s, 1.9), ojoG: 1.1, gaf: mezcla([0, 0, 0, 0], [-0.13, 0.05, 0.25, 0.015], sale(tramo(s, 1.0, 1.16))), mx: -0.3 * le, my: mira, cejaA: 1.0, cejaT: -0.8, bw: 0.06, bu: 0.004, bd: 0.012, bc: -0.03, bo: 0.004, mi: mezcla([0.24, 0.72, -0.02], [0.3, 0.6, 0.25], tramo(s, 0.34, 0.46)), md: mezcla([-0.24, 0.72, -0.02], [-0.3, 0.6, 0.25], tramo(s, 0.34, 0.46)), di: [0, 0.3, 1], dd: [0, 0.3, 1], pi: [0, -1, 0.3], pd: [0, -1, 0.3], fi: 0.35, fd: 0.35 }));
  } else if (s < tL) {   // ——— el coche llega a tirones
    const a = s - tA, u = tramo(s, tA, tL - 0.35), sal = (x) => { const n = 4, q = x * n, i = Math.floor(q), fr = q - i; return (i + suave(Math.min(1, fr * 1.7))) / n; }, z = lerp(-3.2, 0.1, Math.min(1, sal(u))), ti = Math.max(0, Math.sin(u * 4 * 2 * PI - 0.6)) * (u < 1 ? 1 : 0), fin = tL - 0.35, mu = tramo(s, fin, fin + 0.12), pi = (Math.sin(s * 17) > -0.2 ? 1 : 0.15); G.luzN({ hemi: 1.05, col: [1.4 * pi, 0, 1.5, z + 1.3, 0xffa31a] }); X.sombra(3.2, 0, 0.8, 0); G.estacion(t); camara(W, via(s, [[tA, [0.5, 1.0, 3.9], [0.0, 0.7, -0.6]], [fin, [0.1, 0.9, 3.6], [0, 0.74, 0], 'r'], [tL, [0.02, 0.84, 3.3], [0, 0.74, 0], 'r']]), sacude(s, [[tA + 0.02, 0.05], [fin, 0.07]])); G.surtidor(0, { x: 1.25, y: 0, z: -0.9, ry: -0.4 });
    G.coche({ x: 0, y: 0, z, ry: 0.07 * Math.sin(a * 9) * (1 - mu), rz: 0.05 * Math.sin(a * 23) * (1 - mu), esc: 0.92, col: 0xf0a62e, piloto: pi, rueda: z * 4, incl: 0.09 * ti - 0.02, aplasta: 1 - 0.09 * ti - 0.08 * imp(s, fin, 7) * Math.cos((s - fin) * 24), abre: lerp(1.2, 0.62, mu), ojoG: lerp(1.2, 1, mu), pup: 0.55, my: 0.1, mx: 0.35 * Math.sin(a * 7), cejaA: 1.2 - mu, cejaT: -1, bw: 0.13, bo: 0.014 * (1 - mu), bu: 0.02, bd: lerp(0.05, 0.075, mu), bt: 0.3 * (1 - mu), bb: 0.25 * (1 - mu), bl: 0.9 * mu, bc: -0.03 }); for (let i = 0; i < 5; i++) F.humo(s, tA + 0.05 + i * 0.22, [0.35 * (i % 2 ? 1 : -1), 1.0, lerp(-3.2, 0.1, i / 4.6), 0], 0.8, 9, [0.2, 0.6], 0.7); F.humo(s, fin, [0, 1.05, 0.5], 0.9, 14, [0, 0.5], 0.7);
    [-1, 1].forEach(k => K.chorro(K.AGU, s, tA, tL, { P: [k * 0.6, 1.05, z + 0.5], V: [k * 0.7, 0.9, 0.4], aV: [0.3, 0.3, 0.3], n: 9, g: 4, dura: 0.6, esc: 1.2, sem: k + 2 }));
  } else if (s < tG) {   // ——— la verde lo ve
    const a = s - tL, sus = tramo(s, tL + 0.12, tL + 0.26); G.luzN({ hemi: 1.0, col: [0.9 * sus, 0.1, 0.4, 1.1, 0xff3b30] }); X.sombra(2.4, 0, 0.8, 0); G.estacion(t); camara(W, via(s, [[tL, [-0.1, 0.78, 2.7], [0, 0.66, 0]], [tG, [0, 0.7, 2.2], [0, 0.58, 0.05], 'r']]), sacude(s, [[tL + 0.14, 0.04]])); G.surtidor(0, { x: 0.92, y: 0, z: -1.15, ry: -0.3, txt: ['ÚLTIMO DÍA', '31', '#ff5a4a'] }); void a;
    const cg = suave(tramo(s, tG - 0.34, tG)); const g0 = GRITO(s - D), b = { incl: 0, ry: 0, abre: lerp(0.8, 1.3, sus), ojoG: lerp(1, 1.36, sus), pup: lerp(1, 0.42, sus), mx: 0, my: -0.05, cejaA: lerp(0.2, 1.5, sus), cejaT: -0.8 * sus, bw: lerp(0.09, 0.05, sus), bu: lerp(0.004, 0.02, sus), bd: lerp(0.01, 0.03, sus), bc: lerp(0.045, 0, sus), rubor: 0.5, bt: 0, bb: 0, bl: 0, camp: 0, aplasta: 1 + 0.1 * imp(s, tL + 0.16, 7), rebota: 0.14 * Math.sin(PI * tramo(s, tL + 0.14, tL + 0.34)), mi: [0.33, 0.4, 0.14], md: [-0.33, 0.4, 0.14], di: [0.3, -0.6, 0.6], dd: [-0.3, -0.6, 0.6], pi: g0.pi, pd: g0.pd, ci: g0.ci, cd: g0.cd, lado: 0, cano: mezcla([0.25, -0.29, 1.17, 0.06, 0.2], [0.2, -0.1, 1.44, 0.08, -0.1], sus) }; const m = {}; for (const k in b) m[k] = Array.isArray(b[k]) ? mezcla(b[k], g0[k] || b[k], cg) : lerp(b[k], g0[k] == null ? b[k] : g0[k], cg); G.verde(m); G.manga(0, G.VERDE.punto('cola'), G.SUR[0].boca(), { sa: [0.1, -0.3, -0.3] }); G.despertador({ x: lerp(-0.5, 0, cg), y: lerp(0.18, 0.255, cg), z: lerp(0.3, 0.4, cg), rx: -0.12 * cg, esc: 0.6, suena: tramo(s, tL + 0.1, tL + 0.14), t: s - D });
  } else GRITON(t, s - D, W, X, F, K, G, via(s, [[tG, [0, 0.69, 2.26], [0, 0.59, 0.08]], [D, [0, 0.68, 2.14], [0, 0.585, 0.1], 'r']]), sacude(s, [[tG + 0.02, 0.04], [D - 0.2, 0.02]]));
};

// ——— utilería y planos compartidos (página) ———
const EXTRA = `
const CAJON = (() => { const X = W3.X, g = X.grupo(), m = X.mat(0xc98a4a, { roughness: 0.8 }), n = X.mat(0x9a6430, { roughness: 0.85 }); X.pieza(g, X.placa(0.62, 0.34, 0.02, 0.46, 0.012), m); [-0.1, 0, 0.1].forEach(y => X.pieza(g, X.placa(0.64, 0.02, 0.006, 0.475, 0.003), n, 0, y, 0)); return g; })();
// el pepino del faro derecho de la pantalla se cae y un guante lo vuelve a poner
const PEPI = (() => { const X = W3.X, T = X.T, g = X.grupo(), m = W3.G.lum(X.lienzo(256, 256, (x, w) => { const q = x.createRadialGradient(128, 128, 20, 128, 128, 128); q.addColorStop(0, '#eefbd0'); q.addColorStop(0.7, '#bfe58c'); q.addColorStop(1, '#79bd57'); x.fillStyle = q; x.fillRect(0, 0, w, w); x.fillStyle = '#f6ffe0'; for (let i = 0; i < 12; i++) { x.save(); x.translate(128, 128); x.rotate(i / 12 * 2 * Math.PI); x.beginPath(); x.ellipse(0, -58, 8, 20, 0, 0, 7); x.fill(); x.restore(); } }).tx, 0.25); X.pieza(g, new T.CylinderGeometry(0.165, 0.165, 0.035, 34), [X.mat(0x2f8a3a, { roughness: 0.5 }), m, m], 0, 0, 0, Math.PI / 2); return g; })();
const PEPINO = (G, W, s, o) => { const c = G.COC.d.children.filter(q => q.geometry && q.geometry.type === 'CylinderGeometry' && Array.isArray(q.material))[1]; if (!c) return; const su = s >= o.t0 && !o.ya; c.visible = !su; if (!su) return; const P = G.COC.punto([0.4, 0.64, 1.0]), e = 0.84, u = o.po; if (u > 0) { W.X.pon(PEPI, { x: lerp(P[0] + 0.35, P[0], u), y: lerp(P[1] + 0.1, P[1], u), z: P[2] + 0.12 * (1 - u), ry: 0.1, esc: e }); } else { const q = o.cae; W.X.pon(PEPI, { x: P[0] + 0.1 * q, y: Math.max(0.03, P[1] - 0.62 * q * q), z: P[2] + 0.2 * q, rx: q > 0.95 ? -1.5 : -1.4 * q, rz: 2 * q, esc: e }); } };
// la foto: la verde pillada a medio parpadeo (se hace una vez, al cargar)
{ const X = W3.X, G = W3.G, K = W3.K, c = document.getElementById('c3d'); try { W3.fotograma(0, 0, 0, {}, () => { X.apagar(); W3.F.empieza(); K.empieza(); G.luzN({ hemi: 1.5, sol: 1.9, cal: [3, 0.2, 1.0, 2.2, 0xffffff] }); X.sombra(2, 0, 0.8, 0); G.estacion(0); G.verde({ x: 0.02, ry: 0.12, lado: 0.12, abre: 1.05, ojoG: 1.16, gA: 1.1, gB: 0.86, biz: 1.1, mx: 0.1, my: 0.3, pup: 0.6, cejaA: 0.9, cejaT: -0.9, cAa: 1.4, rubor: 0.9, bw: 0.115, bo: 0.02, bu: 0.03, bd: 0.055, bt: 0.45, bb: 0.35, bl: 0.6, by: -0.02, gorG: -0.5, mi: [0.36, 0.86, 0.12], md: [-0.36, 0.86, 0.12], di: [0.3, 1, 0], dd: [-0.3, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], cano: [0.2, 0.12, 1.4, 0.05, -0.1] }); W3.camara(0, 0.8, 2.0, 0, 0.72, 0); K.acaba(); W3.F.acaba(); X.cierra(); }); const w_ = c.width, h_ = w_ * 640 / 900; G.fotoC.x.drawImage(c, 0, (c.height - h_) / 2, w_, h_, 0, 0, 900, 640); G.fotoC.tx.needsUpdate = true; } catch (err) { console.error('foto', err); } X.apagar(); }
// texto macizo pegado a la cara de una barra
const TEXTOB = (X, W, s, t0, txt, x, y, z, m, k) => { if (s < t0) return; const u = rebote(tramo(s, t0, t0 + 0.24)), v = new W.T.Vector3(x, y, z).project(W.cam), d = new W.T.Vector3(x, y, z).sub(W.cam.position).dot(W.cam.getWorldDirection(new W.T.Vector3())); fijaT(k, txt, { px: 540 + v.x * 540, py: 960 - v.y * 960, d: d - 0.05, alto: 178 * (0.4 + 0.6 * u) * 4 / d, max: 345 * 4 / d * (0.4 + 0.6 * u), mat: m }, 7); };
// la hamaca: risa, crujido, batacazo y silencio. tR = cuándo se rompe
const CAIDA = function (t, s, tR, W, X, F, K, G, tm) {
  const a = s - tR, ro = a > 0, c = tramo(a, 0.06, 0.2), sil = a > 0.5, f = s * 17; G.luzP({}); X.sombra(3, 0, 0.8, 0); G.arena(); G.palmera({ x: -1.18, y: 0, z: -0.55, t }); G.surtidor(1, { x: 1.2, y: 0, z: -0.75, ry: -0.35, txt: ['DIÉSEL', '+0', '#ffb52e'] }); G.sombrilla({ x: -0.75, y: 0, z: -2.2, rz: 0.15, esc: 1.05 });
  camara(W, ro ? via(a, [[0, [0.02, 0.92, 3.1], [0.02, 0.76, 0]], [0.24, [0.05, 0.78, 3.0], [0.08, 0.6, 0], 'g'], [0.55, [0.08, 0.74, 2.75], [0.12, 0.6, 0], 'r'], [2.2, [0.1, 0.7, 2.15], [0.14, 0.6, 0], 'r']]) : via(a, [[-3, [-0.2, 0.98, 3.7], [0.0, 0.76, 0]], [0, [0.02, 0.92, 3.1], [0.02, 0.76, 0], 'r']]), sacude(a, [[0.02, 0.05], [0.2, 0.17]]));
  const A = [-1.1, 1.2, -0.25], B = [1.08, 1.3, -0.3]; if (!ro) G.hamaca({ A, B, sag: 0.8 + 0.03 * Math.sin(f), ancho: 0.86, bal: 0.05 * Math.sin(s * 9) }); else { const q = c * c; G.hamaca({ A: [lerp(-1.1, -0.72, q), lerp(1.2, 0.05, q), -0.2], B, sag: lerp(0.8, 0.42, q), ancho: 0.86, cabo: [lerp(-1.1, -0.95, q), lerp(1.2, 0.03, q), 0.1] }); }
  if (!ro) { const j = Math.abs(Math.sin(f)); G.negra(Object.assign(TUMBADA(s), RISA, { feliz: 1, gaf: [0.0, 0.03 * Math.sin(f), 0, 0], aplasta: 1 - 0.06 * j, lado: -0.55 + 0.05 * Math.sin(f), bd: 0.09 + 0.05 * j, ti: [-0.62, 0.36 + 0.12 * Math.sin(f), 0.24, -1.2, -0.5], td: [-0.7, 0.44 - 0.12 * Math.sin(f), 0.14, -1.2, -0.2], md: [-0.42, 0.34 + 0.16 * j, 0.24], dd: [-0.6, 0.2, 0.6], pd: [0, -1, 0.1], cd: [-0.6, 0.8, 0.2], fd: 0.1, mi: [0.27, 0.27 + 0.03 * j, 0.3], di: [-0.8, 0.35, 0.1], pi: [0, 0, -1], ci: [1, -0.4, 0.2], fi: 0.15 })); [0, 1, 2].forEach(i => { const q = ((s * 1.5 + i / 3) % 1); G.suelta('JA', '#e2362b', { x: [-0.4, -0.08, -0.5][i] - 0.05 * q, y: 1.12 + 0.3 * q + 0.1 * (i % 2), z: 0.2, esc: 0.26 + 0.2 * q, rz: 0.3 * Math.sin(i * 4 + q * 4), op: Math.sin(PI * q) }); }); K.chorro(K.AGU, s, 0, tR, { P: G.NEGRA.punto([-0.2, 0.84, 0.14]), V: [-0.7, 0.8, 0.3], aV: [0.3, 0.3, 0.2], n: 9, g: 4, dura: 0.6 }); }
  else { const y = lerp(0.33, -0.02, c * c), bo = 0.05 * Math.abs(Math.sin((a - 0.2) * 20)) * imp(a, 0.2, 9), yo = suave(tramo(a, 1.0, 1.14)), mi = K.parpadea(a + 1.35, 0); G.negra({ x: 0.16, y: y + (c >= 1 ? bo : 0), z: 0.1, lado: lerp(-0.55, -0.16, c), incl: -0.06, aplasta: 1 - 0.3 * imp(a, 0.2, 10), gaf: [lerp(0, -0.075, tramo(a, 0.18, 0.26)), 0.34 * tramo(a, 0.18, 0.26), 0.1, 0.02], abre: a < 0.2 ? 1.25 : 1.0 * mi, ojoG: a < 0.2 ? 1.25 : 1.06, prieto: a > 0.18 && a < 0.42 ? 1 : 0, pup: 0.8, mx: 0, my: 0.02, cejaA: sil ? 0.6 + 0.6 * yo : 1.2, cejaT: sil ? -0.35 : -0.6, bw: a < 0.42 ? 0.1 : 0.045, bu: a < 0.42 ? 0.05 : 0.004, bd: a < 0.42 ? 0.06 : 0.006, bc: sil ? -0.012 : 0, bt: a < 0.42 ? 0.3 : 0, ti: [0.25, 0.12 * (1 - c) + 0.02, 0.55, -1.1, 0.35], td: [-0.32, 0.12 * (1 - c) + 0.02, 0.5, -1.1, -0.4], rod: 0.4, mi: a < 0.3 ? [0.5, 0.95, 0.2] : [0.42, 0.06, 0.1], di: a < 0.3 ? [0.4, 1, 0] : [0.7, -0.2, 0.6], pi: a < 0.3 ? [0, 0, 1] : [0, -1, 0], md: a < 0.3 ? [-0.42, 0.9, 0.2] : mezcla([-0.4, 0.06, 0.12], [-0.1, 0.42, 0.34], yo), dd: a < 0.3 ? [-0.4, 1, 0] : mezcla([-0.7, -0.2, 0.6], [0.55, 0.35, -0.6], yo), pd: a < 0.3 ? [0, 0, 1] : [0, -1, 0], fd: 0.6 * yo }); [-1, 1].forEach(k => F.humo(s, tR + 0.2, [0.15 + 0.45 * k, 0.03, 0.3, 1], 0.75, 14, null, 0.8)); F.golpe(1, s, tR + 0.02, [-0.85, 1.15, 0], 0.4); }
};
`;

const TRES = function (t, k, s, e, W) { const X = W.X; X.apagar(); W.F.empieza(); W.K.empieza(); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, W.F, W.K, W.G); W.K.acaba(); W.F.acaba(); X.cierra(); };

// Sonidos, en los mismos instantes que la animación (segundos desde el principio de cada escena)
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, D: e.fin - e.ini - 0.3, F: e.fin - e.ini, P: e.pausa, M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res), v: e.seg[e.seg.length - 1] })), g = [];
  const pon = (k, t, n, vol, fin) => { const x = { t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol }; if (fin != null) x.fin = a[k].i + fin; if (x.fin == null || x.fin > x.t + 0.03) g.push(x); };
  { const { M, D } = a[0], tD = M[2] - 0.06, tE = M[3] - 0.02;   // el grito y la hamaca
    pon(0, 0, 'gas-despertador', 0.36, 0.42); pon(0, 0, 'gas-grito', 0.4, 0.43); pon(0, 0.42, 'gas-despertador', 0.14, 1.52); pon(0, 0.41, 'dec-golpe', 0.8); pon(0, 1.5, 'whoosh', 0.5); pon(0, 1.62, 'gas-hawai', 0.34, 2.5); pon(0, 1.84, 'gas-sorbo', 0.42); pon(0, 2.5, 'gas-bombea', 0.42, tD); pon(0, tD, 'gas-hawai2', 0.32, D); pon(0, tD + 0.36, 'gas-resbala', 0.42); pon(0, tE + 0.1, 'gas-pega', 0.55); }
  { const { M, R, D } = a[1], tA = M[0] - 0.05, tB = M[2] - 0.06, tC = M[3] + 0.35, tD = M[5] + 0.25, ig = (R[3] ? R[3].ini : M[6]) + 0.06;   // campanadas, salto, papeles, foto, +0
    pon(1, 0.02, 'gas-uvas', 0.5, tA + 0.5); pon(1, tA + 0.02, 'gas-salto', 0.5); pon(1, tA + 0.14, 'gas-escupe', 0.4); pon(1, tB + 0.05, 'dec-golpe', 0.75); pon(1, tB + 0.12, 'abu-papeles', 0.32, tC); pon(1, tC - 0.03, 'paq-foto', 0.6); pon(1, tC + 0.2, 'gas-risita', 0.3, tD); pon(1, tD, 'gas-hawai', 0.28, D); pon(1, ig + 0.02, 'gas-matasuegras', 0.42); }
  { const { M, R, D } = a[2], tA = M[1] - 0.04, tB = M[2] - 0.06, tC = M[3] - 0.06, t3 = Math.max(tA + 0.42, R[1].ini + 0.04), pf = R[2].ini + 0.1;   // depósito, eructo, chistera, bolsillo
    pon(2, 0.03, 'gas-llena', 0.4, tA - 0.04); pon(2, tA - 0.02, 'caj-eructo', 0.6); [0, 0.13, 0.26].forEach(x => pon(2, tA + x + 0.02, 'dec-moneda', 0.4)); pon(2, t3, 'dec-golpe', 0.55); pon(2, t3 + 0.03, 'caja', 0.35, tB); pon(2, tB, 'gas-ricos', 0.4, pf); pon(2, pf, 'gas-chistera', 0.5); pon(2, tC, 'whoosh', 0.3); pon(2, tC + 0.22, 'gas-bolsillo', 0.5); pon(2, tC + 0.36, 'cena-resorte', 0.22); pon(2, M[4] + 0.16, 'ding', 0.32); void D; }
  { const { M } = a[3], tR = M[0] + 0.12; pon(3, 0, 'gas-risa', 0.34, tR - 0.02); pon(3, tR - 0.42, 'gas-hamaca', 0.85); }   // la hamaca
  { const { M, R, P, D, v } = a[4], P0 = P ? P.voz : 0.9, tA = P0 - 0.12, tG = R[0].ini + 0.55 * (R[0].fin - R[0].ini), tC = M[2] - 0.06, tD = M[3] - 0.06, t9 = R[3].ini, t12 = R[4].ini + 0.04;   // silencio, cinta, guillotina, barras
    pon(4, 0.12, 'gas-grillo', 0.4, tA); pon(4, tA, 'whoosh', 0.35); pon(4, tG - 0.17, 'gas-guillotina', 0.75); pon(4, tC + 0.02, 'gas-estira', 0.34, tD - 0.24); pon(4, tD - 0.3, 'gas-gomazo', 0.55); pon(4, tD + 0.02, 'dec-golpe', 0.65); pon(4, tD + 0.1, 'gas-barras', 0.34, t9); pon(4, t9 + 0.02, 'gas-nueve', 0.55); pon(4, t12 + 0.02, 'gas-doce', 0.7); pon(4, t12 + 0.14, 'gas-gafas', 0.3); pon(4, v.ini - a[4].i + v.dur + 0.02, 'gas-grito-negra', 0.5, D + 0.02); }
  { const { M, F } = a[5], tA = M[1] + 0.3, tL = tA + 1.42, tG = F - 0.5;   // cartel, coche en reserva, grito
    pon(5, 0.02, 'gas-cartel', 0.5); pon(5, tA - 0.08, 'whoosh', 0.45); pon(5, tA, 'gas-tirones', 0.6, tL + 0.12); pon(5, tL + 0.1, 'gas-susto', 0.6); pon(5, tL + 0.12, 'gas-despertador', 0.36, F); pon(5, tG, 'gas-grito-fin', 0.42, F); }
  return g.sort((x, y) => x.t - y.t);
};

const FILTRO = '<svg width="0" height="0" style="position:absolute"><filter id="bar" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur id="bar-f" stdDeviation="0 0"/></filter></svg>';
const pildoras = {
  'es-gasolina-31': pildora3d({
    slug: 'es-gasolina-31', cuenta: 'es', voz: VOZ_ELEVEN, T: { es: { titulo: 'Gasolina: llena antes del 31 de diciembre. Diésel: te toca en enero', guion: GUION } },
    fijo: () => FILTRO + '<div class="hud i fmt">ÚLTIMO DÍA: 31</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'var SIN_TABLERO = true;\n' + PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + CAR.SCRIPT + '\n' + GAS.SCRIPT + '\n' + POSES + '\n' + EXTRA + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, pausas: { 1: { dur: 0.55 }, 4: { dur: 1.05 }, 5: { dur: 2.2 } }, cola: 2.6, corte2d: 'seco', sonidos: { escena: null }, texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
