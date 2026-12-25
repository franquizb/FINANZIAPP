// Formato extenso (≈40 s) · @finanziapp.es (España), en 3D (tres.js + _paquete3d.js + _familia3d.js + _cara3d.js + _mudanza3d.js). Sale el martes 5-ene-2027.
// es-alquiler-dos-anos · «¿Se te acaba el alquiler antes de 2029? Puedes quedarte hasta dos años más. Y el casero tiene que decir que sí.» Guion, fuentes y portada: guiones/2027-01-es-alquiler-dos-anos.md.
// Va a dar discusión: tono neutral, la norma por delante y las excepciones DICHAS en la voz. Nadie es el malo. Nada de política. Voz: VOZ_ELEVEN (David Martin), sin tocar sus ajustes.
//
// Fuentes (texto consolidado del BOE, leído el 25-dic-2026):
// - Real Decreto-ley 29/2026, de 6 de octubre, disposición final quinta (https://www.boe.es/buscar/act.php?id=BOE-A-2026-20823), en vigor desde el 8-10-2026 y convalidado por el Congreso el 12-11-2026
//   (https://www.boe.es/buscar/doc.php?id=BOE-A-2026-23755): contratos de vivienda habitual «vigentes en la fecha de entrada en vigor», cuya prórroga obligatoria «finalice antes del 31 de diciembre de 2028» (o la tácita),
//   con el inquilino al corriente de pago, «y lo haya estado mensualmente durante los ocho meses anteriores»: «previa solicitud del arrendatario, una prórroga extraordinaria por plazos anuales y hasta un máximo de dos
//   años adicionales. Durante esta prórroga se mantendrán los términos y condiciones del contrato en vigor. La solicitud deberá ser aceptada obligatoriamente por el arrendador, salvo que se hayan fijado otros términos o
//   condiciones por acuerdo entre las partes, o que se haya suscrito un nuevo contrato de arrendamiento, o que el arrendador haya comunicado […] la necesidad de ocupar la vivienda para sí o para sus familiares […]
//   siempre que concurra causa real y acreditada de necesidad». No se aplica si acuerdan renovar con una renta al menos un 5 % más baja; en zonas tensionadas va antes la del art. 10.3 de la LAU.
// - Disposición final sexta: subida anual entre el 8-10-2026 y el 31-12-2027: «En ausencia de este nuevo pacto entre las partes, el incremento de la renta a aplicar no podrá ser superior al dos por ciento»;
//   y si la renta supera «el límite máximo del precio aplicable conforme al sistema de índices de precios de referencia, no procederá la aplicación de incremento alguno».
// La norma no dice cómo pedirla: «por escrito» y «guarda una copia» son consejo nuestro.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), CAR = require('./_cara3d'), MUD = require('./_mudanza3d');

cuadra('sale el martes 5/1/2027', new Date(Date.UTC(2027, 0, 5)).getUTCDay(), 2);
cuadra('900 € + 2 % = 918 €', 900 * 1.02, 918);
cuadra('ocho meses antes del 8-10-2026 es febrero', 10 - 8, 2);

const TEXTO = `¿Se te acaba el contrato de alquiler antes de que termine 2028? Antes de buscar cajas, lee esto. 📦

Desde el 8 de octubre de 2026 existe una prórroga extraordinaria: puedes quedarte un año más, y otro después, hasta un máximo de dos. Mismo contrato y mismas condiciones. La pides tú, y el casero está obligado a aceptarla, salvo excepciones.

Lo que tiene que cumplirse:
• Es tu vivienda habitual. No vale para habitaciones sueltas, alquiler de temporada ni turístico.
• El contrato ya estaba en marcha el 8 de octubre de 2026.
• Tu prórroga obligatoria acaba antes del 31 de diciembre de 2028, o ya estás en la tácita.
• Estás al corriente de pago, y lo has estado cada mes durante los ocho anteriores.

Cuándo no toca:
• Si el dueño necesita el piso para él o para su familia, con una causa real y acreditada, y lo avisa en plazo.
• Si ya habéis pactado otras condiciones o firmado un contrato nuevo.
• Si renováis de acuerdo con una renta al menos un 5 % más baja.
En zonas tensionadas hay otra prórroga que va primero, si te corresponde: la del artículo 10.3 de la Ley de Arrendamientos Urbanos.

¿Y la subida? Si tu contrato cumple año hasta el 31 de diciembre de 2027, un 2 % como mucho si no pactáis otra: de 900 €, 918 €. Y ninguna si ya pagas más que el máximo del índice de precios de referencia.

La norma no dice cómo pedirla: hazlo por escrito, con tiempo, y guarda la respuesta. Si te dicen que no y crees que te toca, consulta a una asociación de inquilinos, a consumo o a un abogado.

Mándaselo a quien vive de alquiler contigo.

Contenido educativo, no es asesoramiento legal ni financiero.

Fuente: BOE, Real Decreto-ley 29/2026, disposiciones finales quinta y sexta. Consultado el 25-12-2026.

#alquiler #vivienda #inquilinos #finanzaspersonales #sabiasque`;

const GUION = [
  [0, '¿Se te acaba el *alquiler* §antes de *{{2029|dos mil veintinueve}}*? §Puedes *quedarte* §hasta *dos años* más. §Y el casero §tiene que decir que *sí*.'],
  [1, 'Es una *prórroga* extraordinaria. §La pides *tú*, §y sigue el *mismo contrato*, §con las *mismas condiciones*.'],
  [2, 'Dos *requisitos*: §contrato en marcha §el *{{8 de octubre|ocho de octubre}}*, §y *{{8 meses|ocho meses}}* §pagando *al día*.'],
  [3, '¿Cuándo *no vale*? §Si el dueño *necesita* de verdad el piso, §para él §o su *familia*. §O si ya habéis *pactado* otra cosa.'],
  [4, '¿Y la *subida*? §En {{2027|dos mil veintisiete}}, §un *{{2 %|dos por ciento}}* como mucho, §si no firmas otra.'],
  [5, 'Antes de *firmar* nada nuevo, §pide la prórroga *por escrito*. §Y guarda una *copia*.'],
  [6, '*Mándaselo* a quien §vive de *alquiler* contigo.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .1em; } #sub { text-shadow: 0 2px 14px rgba(0,0,0,.95), 0 0 5px rgba(0,0,0,.9); }
  #sub > div { margin: 0 -90px; padding: 30px 90px; background: radial-gradient(closest-side, rgba(7,11,22,.6) 0%, rgba(7,11,22,.42) 58%, rgba(7,11,22,0) 100%); } #sub .w.luego { opacity: .7; }   /* detrás hay cuadros claros: las palabras que faltan por decir también se leen */
  .vin { background: radial-gradient(140% 90% at 50% 48%, transparent 64%, rgba(3,5,12,.26) 100%), linear-gradient(rgba(7,11,22,.68) 0%, rgba(7,11,22,.54) 19%, transparent 32%, transparent 85%, rgba(7,11,22,.42) 100%); }
  .rt { position: absolute; left: 50%; top: 1392px; padding: 11px 32px 16px; border-radius: 22px; background: rgba(9,14,27,.93); border: 4px solid #e2e8f0;
    color: #fff; font-size: 72px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums; box-shadow: 0 12px 44px rgba(0,0,0,.5); text-align: center; }
  .rt.p { font-size: 58px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #ef4444; background: rgba(52,7,10,.95); } .rt.verde { border-color: #4ade80; }
  .rt .am { color: #ffcf5a; } .rt .ro { color: #ff8379; } .rt .ve { color: #6ef0a0; }
  .nota { position: absolute; left: 50%; top: 1500px; font: 700 33px/1.32 ${MONO}; color: #e3e9f5; background: rgba(7,11,22,.88); border-radius: 12px; padding: 8px 18px; opacity: 0; text-align: center; white-space: nowrap; }
  .flash { position: absolute; inset: 0; background: #fff; opacity: 0; }
  .vhs { position: absolute; inset: 0; opacity: 0; overflow: hidden; background: repeating-linear-gradient(rgba(0,0,0,.16) 0 3px, rgba(255,255,255,.03) 3px 7px); }
  .vhs i { position: absolute; left: 0; right: 0; height: 46px; background: linear-gradient(rgba(255,255,255,0), rgba(255,255,255,.4) 45%, rgba(255,255,255,.12) 70%, rgba(255,255,255,0)); }
  .vhs b { position: absolute; left: 66px; top: 508px; font: 700 54px/1 ${MONO}; letter-spacing: .04em; color: #fff; text-shadow: 4px 0 rgba(255,60,80,.75), -4px 0 rgba(60,220,255,.75), 0 4px 18px rgba(0,0,0,.6); }
`;
const nota = (txt, st) => `<div class="nota" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`, rt = (cls, txt, st) => `<div class="rt ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`, vhs = (txt) => `<div class="vhs"><i></i><i></i><i></i><b>${txt}</b></div>`;

const NOTA0 = 'Prórrogas que acaban antes del 31-12-2028.<br>Vivienda habitual. Hay excepciones.';
const ESCENAS = [
  // 0 · Atascado, rebobinado, +2 AÑOS y el casero que dice que sí
  { html: () => vhs('◀◀ REBOBINANDO') + rt('verde p', 'TIENE QUE <span class="ve">ACEPTARLA</span>', 'top:1384px') + nota(NOTA0, 'top:1488px') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const q = T0(e); cinta(el.querySelector('.vhs'), s, q.tZ, q.tP + 0.06); ver(el.querySelector('.rt'), s, q.tS + 0.05); ver(el.querySelector('.nota'), s, q.tP + 0.35); el.querySelector('.flash').style.opacity = s >= q.tZ ? 0.6 * imp(s, q.tZ, 15) : 0; } },
  // 1 · La pides tú y el contrato se estira
  { html: () => rt('verde p', 'TIENE QUE <span class="ve">ACEPTARLA</span>', 'top:1384px') + nota(NOTA0, 'top:1488px') + rt('amb p', 'PRÓRROGA <span class="am">EXTRAORDINARIA</span>', 'top:1436px') + rt('amb', 'LA PIDES <span class="am">TÚ</span>', 'top:1436px') + rt('verde p', 'MISMO CONTRATO, <span class="ve">+2 AÑOS</span>', 'top:1478px'),
    anim: function (s, e, el) { el.style.opacity = 1; const q = T1(e), r = el.querySelectorAll('.rt'), n = el.querySelector('.nota'); [r[0], n].forEach(x => { if (!x) return; x.style.opacity = s < X0 ? 1 : 0; x.style.transform = 'translateX(-50%)'; }); ver(r[1], s, X0 + 0.1, q.tA - 0.08); ver(r[2], s, q.tA + 0.02, q.tB - 0.08); ver(r[3], s, q.t2 + 0.08); } },
  // 2 · Las dos cerraduras
  { html: () => nota('No vale para habitaciones ni temporada', 'top:1512px') + `<div class="flash"></div>`, anim: function (s, e, el) { const q = T2(e); ver(el.querySelector('.nota'), s, 0.5, q.tO); void q; } },
  // 3 · La balanza y el otro acuerdo
  { html: () => rt('roja p', '¿CUÁNDO <span class="ro">NO VALE</span>?', 'top:1420px') + rt('amb p', 'SI <span class="am">LO NECESITA</span> DE VERDAD', 'top:1420px') + nota('Causa real y acreditada, avisada a tiempo', 'top:1512px') + rt('amb p', 'SI YA HAY <span class="am">OTRO ACUERDO</span>', 'top:1484px'),
    anim: function (s, e, el) { const q = T3(e), r = el.querySelectorAll('.rt'); ver(r[0], s, X2 + 0.06, q.tA - 0.05); ver(r[1], s, q.tA + 0.05, q.tC - 0.06); ver(el.querySelector('.nota'), s, q.tA + 0.45, q.tC - 0.06); ver(r[2], s, q.tC + 0.1); } },
  // 4 · El recibo y el tope
  { html: () => rt('amb', '900 € → <span class="am">918 €</span>', 'top:1424px') + nota('Si no firmas otra subida · hasta el 31-12-2027', 'top:1526px'),
    anim: function (s, e, el) { const q = T4(e); ver(el.querySelector('.rt'), s, q.tT + 0.22); ver(el.querySelector('.nota'), s, q.tT + 0.5); } },
  // 5 · El mensaje, para hacer captura
  { html: () => `<div class="flash"></div>`, anim: function (s, e, el) { const q = T5(e); el.querySelector('.flash').style.opacity = s >= q.tF ? 0.75 * imp(s, q.tF, 8) : 0; } },
  // 6 · Suspiro, ¡ding dong! y la mudanza hacia delante: empalma con el fotograma 0
  { html: () => rt('amb p', 'MÁNDASELO A <span class="am">TU COMPI DE PISO</span>', 'top:1452px;font-size:52px') + vhs('▶▶ AVANZANDO'),
    anim: function (s, e, el) { const q = T6(e); ver(el.querySelector('.rt'), s, 0.2, q.tD - 0.04); cinta(el.querySelector('.vhs'), s, q.tG, q.D - 0.3); } }
];

// ——— instantes de cada escena: los usan la animación (en la página) y los sonidos (aquí) ———
const TIEMPOS = `
const TQ = 0.26, DR = 1.95, X0 = 0.5, X2 = 0.8;   // rótulo del gancho · lo que dura el rebobinado · cola del gancho (dentro de la escena 1) y de la puerta (dentro de la 3)
const T0 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res, tZ = 1.34; return { tT: 1.0, tZ, tP: tZ + DR, tA: tZ + DR * 0.4, tC: M[3] - 0.08, tS: R[4].ini - 0.02 }; };
const T1 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { tA: M[0] - 0.06, tB: M[1] - 0.05, t1: R[2].ini + 0.05, t2: R[3].ini + 0.05 }; };
const T2 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { k0: M[0] - 0.05, c0: R[1].fin + 0.04, k1: M[2] - 0.2, c1: R[R.length - 1].fin + 0.02, tO: R[R.length - 1].fin + 0.2 }; };
const T3 = (e) => { const M = e.seg[0].marcas; return { tA: M[0] - 0.02, tH: M[2] - 0.05, tC: M[3] - 0.08 }; };
const T4 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { tG: 0.3, tT: M[1] - 0.06, R }; };
const T5 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { tF: M[1] - 0.17, tE: M[0] - 0.05, R }; };
const T6 = (e) => { const D = e.fin - e.ini, f = e.seg[0].ini + e.seg[0].dur; return { D, tD: f + 0.34, tG: D - 1.45, tL: D - 0.5 }; };
`;
const TI = new Function(TIEMPOS + 'return { TQ, DR, X0, X2, T0, T1, T2, T3, T4, T5, T6 };')();

// ——— ayudas de la página ———
const POSES = `
const LIENZO = document.getElementById('c3d'), borra = (h, v) => { const a = Math.round(h || 0), b = Math.round(v || 0), f = document.getElementById('bar-f'); if (a < 2 && b < 2) { if (LIENZO.style.filter) LIENZO.style.filter = ''; return; } f.setAttribute('stdDeviation', a + ' ' + b); LIENZO.style.filter = 'url(#bar)'; };
const cinta = (n, s, a, b) => { const v = s >= a && s < b; n.style.opacity = v ? 1 : 0; if (!v) return; n.querySelectorAll('i').forEach((x, i) => { x.style.top = (((s - a) * (900 + 370 * i) * (i % 2 ? -1 : 1) + 700 * i) % 2000 + 2000) % 2000 - 40 + 'px'; }); n.querySelector('b').style.opacity = Math.floor((s - a) * 7) % 4 === 3 ? 0.25 : 1; };
const pico = (s, t0, d) => Math.max(0, 1 - Math.abs(s - t0) / d), une = Object.assign, mix = (a, b, u) => { const m = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k], y = b[k]; m[k] = Array.isArray(x) && Array.isArray(y) ? mezcla(x, y, u) : typeof x === 'number' || typeof y === 'number' ? lerp(x == null ? (W3.K.DEF[k] || 0) : x, y == null ? (W3.K.DEF[k] || 0) : y, u) : u < 0.5 ? x : y; } return m; };
const ROJOV = [W3.X.pulido(0xd30f22, { roughness: 0.35, envMapIntensity: 0.35, emissive: 0xb00418, emissiveIntensity: 0.6 })], VERDV = [W3.X.pulido(0x0fa24b, { roughness: 0.3, envMapIntensity: 0.4, emissive: 0x0a8a3c, emissiveIntensity: 0.55 })], BLAN = new W3.X.T.MeshBasicMaterial({ color: 0xfffdf4, toneMapped: false });
const MUDAS = new Set(), muda = (m) => { if (!MUDAS.has(m)) W3.S.traverse(o => { if (o.isMesh && o.material === m) { o.castShadow = false; MUDAS.add(m); } }); };
const golpeT = (k, txt, s, t0, o, w, n) => { if (s < t0 - 0.13) return; W3.X.cae(k, txt, s, t0, o); const N = n || 12; for (let i = 0; i < N; i++) { const a = i / N * 6.2832; W3.X.cae(k + 'o' + i, txt, s, t0, Object.assign({}, o, { px: o.px + w * Math.cos(a), py: o.py + w * Math.sin(a), d: o.d + 0.035, mat: BLAN })); } muda(BLAN); };
// caras del sofá (metros del sofá)
const PANICO = { abre: 1.3, ojoG: 1.2, pup: 0.42, cejaA: 1.2, cejaT: -0.6, bw: 0.15, bu: 0.04, bd: 0.13, bt: 0.26, bl: 0.5, camp: 0.85, bc: 0, mof: 1.05 }, APRIETA = { prieto: 1, cejaA: 0.2, cejaT: 0.7, bw: 0.17, bu: 0.035, bd: 0.05, bt: 0.5, bb: 0.5, bo: 0.014, bc: -0.01, mof: 1.12 }, CONTENTO = { abre: 0.95, bw: 0.18, bc: 0.07, cejaA: 0.4 }, FELIZ = { feliz: 1, cejaA: 0.8, bw: 0.19, bu: 0.012, bd: 0.13, bt: 0.24, bl: 0.5, bc: 0.05 }, PASMO = { abre: 1.2, ojoG: 1.1, pup: 0.7, cejaA: 1.2, bw: 0.07, bu: 0.03, bd: 0.055, bc: 0 };
const C_BIEN = { abre: 0.92, risa: 0.5, cejaA: 0.4, bw: 0.24, bc: 0.12 }, C_RIE = { abre: 0.9, risa: 0.8, cejaA: 0.7, bw: 0.26, bd: 0.12, bt: 0.5, bc: 0.11 }, C_PIENSA = { abre: 0.8, my: 0.5, mx: 0.4, cejaA: 0.6, cejaT: -0.2, bw: 0.14, bc: -0.01 };
// ——— el atasco: s0 = 0 es el fotograma 0 (s0 < 0: el final del vídeo). tiron(s0): sacudidas hacia el descansillo
const tiron = (s0) => { const q = ((s0 + 10) % 0.36) / 0.36; return Math.pow(Math.max(0, Math.sin(PI * Math.min(1, q * 1.6))), 1.5); };
const ATASCO = function (t, s0, X, F, K, H, o) {
  o = o || {}; const ti = tiron(s0), es = o.estira || 0, z = H.ZP - 0.1 - 0.05 * ti - 0.72 * es, tem = 0.008 * Math.sin(s0 * 70), G = [H.HU - 0.04, 1.09], P = une({}, mix(PANICO, APRIETA, es > 0.02 ? 1 : 0), { x: H.PUX, y: 0.05 + 0.02 * ti, z, rx: -0.08 - 0.05 * ti, rz: 0.03 * Math.sin(s0 * 17), esc: H.ESF, estrecha: 0.9 - 0.02 * ti, aplasta: 1 + 0.03 * ti, t, my: 0.05, mx: 0.05 * Math.sin(s0 * 23), mundo: 1, Lb: 0.4, mi: [H.PUX + G[0] + tem, G[1] - 0.03 * ti, H.ZP + 0.21], md: [H.PUX - G[0] + tem, G[1] - 0.03 * ti, H.ZP + 0.21], di: [1, 0.1 + 0.08 * ti, 0], dd: [-1, 0.1 + 0.08 * ti, 0], pi: [0, 0, -1], pd: [0, 0, -1], fi: [0, 0.2, 0.2, 0.2], fd: [0, 0.2, 0.2, 0.2], ci: [1, 0.1, 0.35], cd: [-1, 0.1, 0.35], ti: [-0.03, 0.02 + 0.03 * ti, 0.05, -0.35], td: [0.03, 0.02 + 0.03 * ti, 0.05, -0.35] });
  H.piso(0, t, { sinLampara: 1 }); H.lampara({ x: H.PUX + 0.04 + 0.1 * es, z: H.ZP - 0.98 - 0.26 * Math.min(1, es * 2), esc: 1, abre: 0.72, enf: 0.45, cejaT: 0.5, bw: 0.04, bc: -0.016, mx: 0.4 * Math.sin(s0 * 3), my: -0.3, maleta: 1, md: [-0.24, 0.52, 0.1], fd: 1, mi: [0.24, 1.02, 0.18], di: [-0.6, 0.6, 0.3], cabX: 0.12, aplasta: 1 + 0.03 * Math.sin(s0 * 17) });
  H.mozos([H.PUX, 1.02 + 0.02 * ti, z - 0.2, 0.27], t); H.sofa(P); [-1, 1].forEach(k => { if (ti > 0.5 && !es) F.chispas(s0, Math.floor((s0 + 10) / 0.36) * 0.36 - 10 + 0.1, [H.PUX + k * 0.5, 1.02, H.ZP + 0.22], 0.35, 6); }); return P;
};
const CAM0 = [[-1.5, 1.2, 1.42], [-1.5, 0.87, -1.7]];
// el salón ya montado, con la lámpara y el gato a su aire
const SALON = (t, H, o) => { o = o || {}; H.piso(1, t, une({ gato: une({ t, duerme: 1 }, o.gato), lamp: une({ feliz: 0, abre: W3.K.parpadea(t, 0.6), bw: 0.055, bc: 0.022, mx: -0.5, dob: [0.03 * Math.sin(t * 1.7), 0.05] }, o.lamp) }, o.piso)); };
`;

// 0 · Gancho: 0,00 tiran de él y se agarra al marco · 0,26 ¿SE ACABA TU CONTRATO? · 1,00 se lo llevan, los brazos se estiran como gomas… · 1,34 ¡ZAS!, rebobinado · 2,12 cae en su sitio · 3,3 +2 AÑOS · el casero: SÍ
const E0 = function (t, s, e, W, X, F, K, H) {
  const { tT, tZ, tP, tA, tC, tS } = T0(e), D = e.fin - e.ini - 0.3; borra(110 * pico(s, tC, 0.05), 0);
  if (s < tZ) {
    const es = Math.pow(tramo(s, tT, tZ - 0.06), 1.6); H.luzPiso({ sx: H.PUX, sz: -1.2, somb: 2.0 }); camara(W, via(s, [[0, CAM0[0], CAM0[1]], [tT, [-1.5, 1.19, 1.3], [-1.5, 0.87, -1.7], 'r'], [tZ, [-1.5, 1.17, 1.2], [-1.5, 0.89, -1.7], 'r']]), sacude(s, [[TQ, 0.03], [TQ + 0.16, 0.035]])); ATASCO(t, s, X, F, K, H, { estira: es });
    if (es > 0) { } golpeT('q1', '¿SE ACABA', s, TQ, { px: 540, py: 1348, d: 1.7, alto: 128, max: 900, rz: 0.03, mat: ROJOV[0] }, 11, 10); golpeT('q2', 'TU CONTRATO?', s, TQ + 0.16, { px: 540, py: 1492, d: 1.7, alto: 122, max: 960, rz: 0.03, mat: ROJOV[0] }, 11, 10); return;
  }
  if (s < tC) {   // ——— el rebobinado: todo vuelve a su sitio
    const p = Math.min(1, (s - tZ) / DR), q = H.deMudanza(p), z = s - tA, ya = p > 0.4, fin = suave(tramo(s, tP + 0.1, tP + 0.4)), bo = s > tP ? Math.abs(Math.sin((s - tP) * 5.4)) * Math.exp(-(s - tP) * 0.5) : 0; H.luzPiso({ sx: lerp(H.PUX, H.SX, Math.min(1, p * 3)), somb: 2.7 }); const pu = s > tP + 0.4 ? tramo(s, tP + 0.4, tC) : 0;
    H.piso(p, t, { gato: p >= 1 ? { t, duerme: 1 } : {}, lamp: p >= 1 ? { feliz: 1, bw: 0.06, bu: 0.004, bd: 0.03, bc: 0.02, dob: [0.05 * Math.sin(s * 5.4), 0.05] } : {} }); camara(W, [q.cam[0].map((v, i) => v + [0.1 * pu, 0, -0.16 * pu][i]), q.cam[1]], sacude(s, [[tA, 0.09], [tP - 0.04, 0.06]]));
    const tap = ya ? lerp(1.5, 0, Math.pow(tramo(p, 0.84, 0.955), 2)) : 0, cara = !ya ? (p < 0.1 ? APRIETA : PANICO) : p < 0.56 ? { prieto: 1, bw: 0.12, bu: 0.01, bd: 0.02, bo: 0.01, bc: 0, cejaA: 0 } : p < 0.84 ? { abre: 1.15, ojoG: 1.08, pup: 0.8, mx: 0.9 * Math.sin(s * 9), my: 0.45, cejaA: 0.9, bw: 0.09, bu: 0.02, bd: 0.05, bc: 0.01 } : mix({ abre: 1.1, my: 0.8, cejaA: 0.9, bw: 0.1, bc: 0.03, bd: 0.02, bu: 0.004 }, FELIZ, p > 0.965 ? 1 : 0);
    H.sofa(une({}, cara, q.pose, { t, tapete: tap, sinTapete: ya && p < 0.84 ? 1 : 0, muelle: ya && p < 0.62 ? Math.sin(PI * tramo(p, 0.41, 0.6)) : 0, hund: 0.7 * Math.exp(-Math.max(0, z) * 6) * (ya ? 1 : 0) + 0.25 * fin, aplasta: q.pose.aplasta * (1 + 0.05 * bo - 0.04 * imp(s, tP - 0.04, 9) * (s > tP - 0.04 ? 1 : 0)), Lb: p < 0.12 ? lerp(2.2, 0.62, tramo(p, 0, 0.12)) : 0.62 }, p < 0.14 ? { mundo: 1, mi: mezcla([H.PUX + 0.43, 1.09, H.ZP + 0.21], [q.pose.x + 0.6, q.pose.y + 0.5, q.pose.z + 0.45], tramo(p, 0.05, 0.14)), md: mezcla([H.PUX - 0.43, 1.09, H.ZP + 0.21], [q.pose.x - 0.6, q.pose.y + 0.5, q.pose.z + 0.45], tramo(p, 0.05, 0.14)) } : p < 0.4 ? { mi: [1.0, 1.0, 0.4], md: [-1.0, 1.0, 0.4], di: [0.4, 1, 0.2], dd: [-0.4, 1, 0.2], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 } : p >= 1 ? { mi: mezcla([0.76, 0.6, 0.56], [0.92, 1.12 + 0.1 * bo, 0.42], fin), md: mezcla([-0.76, 0.6, 0.56], [-0.92, 1.12 + 0.1 * bo, 0.42], fin), di: mezcla([0, -0.75, 0.6], [0.2, 1, 0.1], fin), dd: mezcla([0, -0.75, 0.6], [-0.2, 1, 0.1], fin), pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.6, fd: 0.6 } : {}));
    H.polvareda(s, tA, [H.SX, 0, H.SZ + 0.25], 1.15, 30); F.humo(s, tA, [H.SX, 0.05, H.SZ + 0.5, 1], 0.8, 14); H.polvareda(s, tP - 0.06, [H.SX, 1.0, H.SZ - 0.1], 0.4, 12); if (p < 0.2) { H.polvareda(s, tZ, [H.PUX, 0, H.ZP + 0.35], 0.8, 18); F.humo(s, tZ, [H.PUX, 0.1, H.ZP + 0.1], 0.7, 12); }
    if (s > tP - 0.14) { golpeT('m2', '+2 AÑOS', s, tP, { px: 540, py: 1378, d: 1.75, alto: 200, max: 940, rz: -0.03, mat: VERDV[0] }, 14); F.confeti(s, tP, [H.SX - 0.6, 0.9, -0.2], 1.0, 70, 2.6); F.confeti(s, tP + 0.05, [H.SX + 0.6, 0.9, -0.2], 1.0, 70, 2.6); }
    return;
  }
  // ——— el casero asoma y dice que sí
  const a = s - tC, sal = rebote(tramo(s, tC + 0.02, tC + 0.3)), si = suave(tramo(s, tS - 0.16, tS)), as = Math.sin((s - tS) * 13) * (s > tS ? Math.exp(-(s - tS) * 2.6) : 0); H.luzPiso({ sx: H.PUX, sz: -1.0, somb: 2.0 }); H.piso(1, t, { sinLampara: 1, sinGato: 1, puerta: -1.75 }); camara(W, via(s, [[tC, [-1.35, 1.3, 1.15], [-1.47, 1.1, -1.7]], [tS, [-1.42, 1.3, 0.92], [-1.47, 1.12, -1.7], 'r'], [tS + 0.12, [-1.45, 1.3, 0.62], [-1.46, 1.14, -1.7], 'g'], [D + X0, [-1.46, 1.3, 0.5], [-1.46, 1.15, -1.7], 'r']]), sacude(s, [[tS, 0.03]]));
  H.casero(une({}, mix(C_PIENSA, C_RIE, si), { x: H.PUX + lerp(0.62, 0.03, sal), z: H.ZP - 0.32, esc: 0.96, lado: lerp(-0.25, 0.02, sal), abre: 0.95 * K.parpadea(s, 0.4), cab: [0.16 * as + (1 - si) * -0.06, 0.05 * Math.sin(s * 2), 0.05 * (1 - si)], mi: mezcla([0.14, 1.03, 0.3], [0.4, 1.14 + 0.03 * as, 0.4], si), di: mezcla([-0.3, 1, 0.1], [-1, 0.05, 0.1], si), pi: mezcla([0, 0.2, -1], [0, 0, -1], si), fi: si > 0.5 ? [0, 1, 1, 1] : [0.2, 0.2, 1, 1], md: [-0.36, 0.7, 0.2] })); golpeT('si', 'SÍ', s, tS, { px: 842, py: 612, d: 1.35, alto: 240, max: 400, rz: 0.1, mat: VERDV[0] }, 15); F.chispas(s, tS, [H.PUX + 0.36, 1.12, H.ZP + 0.1], 0.6, 14); void a; void X;
};

// 1 · Con manta y mando; «tú», señalando a cámara; el contrato se estira: +1 AÑO, +1 AÑO
const E1 = function (t, s, e, W, X, F, K, H) {
  if (s < X0) return E0(t, ESC[1].ini - ESC[0].ini + s, ESC[0], W, X, F, K, H);
  const { tA, tB, t1, t2 } = T1(e), D = e.fin - e.ini - 0.3; borra(80 * pico(s, tB, 0.05), 0); H.luzPiso({ sx: H.SX, somb: 2.6 });
  if (s < tB) {
    const u = suave(tramo(s, tA, tA + 0.18)), re = 0.5 + 0.5 * Math.sin(s * 2.4), pul = s > X0 + 0.45 && s < X0 + 0.65 ? 1 : 0; SALON(t, H); camara(W, via(s, [[X0, [1.35, 1.36, 2.3], [1.2, 0.86, -1.0]], [tA, [1.22, 1.3, 1.95], [1.2, 0.86, -1.0], 'r'], [tA + 0.16, [1.22, 1.16, 1.92], [1.22, 0.8, -1.0], 'g'], [tB, [1.22, 1.15, 1.82], [1.22, 0.8, -1.0], 'r']]));
    H.sofa(une({}, mix({ abre: 0.7 * K.parpadea(s, 0.3), bw: 0.17, bc: 0.06, cejaA: 0.2, my: 0.1, mx: 0.1 }, { abre: 1.05, bw: 0.15, bu: 0.01, bd: 0.07, bt: 0.4, bl: 0.4, bc: 0.045, cejaA: 0.9 }, u), { x: H.SX, z: H.SZ, esc: H.ESF, t, manta: 1, hund: 0.35, aplasta: 1 + 0.012 * re, mi: mezcla([0.5, 0.66, 0.72 + 0.02 * pul], [0.46, 0.76 + 0.03 * Math.sin(s * 16) * u, 0.92], u), di: mezcla([-0.15, 0.12, 1], [-0.5, 0.42, 0.85], u), pi: mezcla([0, -1, 0.1], [0.1, -0.7, 0.7], u), fi: u > 0.5 ? [0.9, 0, 1, 1] : 0.6, md: [-0.62, 0.66, 0.6], dd: [0.6, 0.1, 0.5], pd: [0, -1, 0], fd: 0.4 }));
    if (u < 0.5) { const m = H.SOF.en('mi'); H.mando({ x: m[0] - 0.01, y: m[1] + 0.05, z: m[2] + 0.07, rx: 0.12, esc: 0.92 }); if (pul) X.halo({ x: m[0], y: m[1] + 0.05, z: m[2] + 0.24, esc: 0.35, op: 0.9, color: 0xff5a5a }); } return;
  }
  // ——— el contrato
  const a = s - tB, en = rebote(tramo(s, tB + 0.02, tB + 0.32)), g1 = tramo(s, t1, t1 + 0.34), g2 = tramo(s, t2, t2 + 0.34), u1 = rebote(g1), u2 = rebote(g2), gum = Math.sin(PI * g1) + Math.sin(PI * g2), cog = Math.max(tramo(s, t1 - 0.16, t1) * (1 - g1), tramo(s, t2 - 0.16, t2) * (1 - g2)), fin = suave(tramo(s, t2 + 0.4, t2 + 0.6)); SALON(t, H, { gato: { duerme: 0, abre: 1.1, mx: -0.6, my: 0.5 * (u1 + u2) / 2, giro: -0.5 }, lamp: { abre: 1.1, my: 0.3, cejaA: 0.8, bw: 0.04, bu: 0.012, bd: 0.02 * (u1 + u2), bc: 0 } });
  camara(W, via(s, [[tB, [1.1, 1.3, 2.62], [1.2, 0.72, -0.6]], [t1, [1.16, 1.32, 2.68], [1.2, 0.76, -0.6], 'r'], [t2, [1.18, 1.36, 2.86], [1.2, 0.84, -0.6], 'r'], [t2 + 0.3, [1.2, 1.4, 3.1], [1.2, 0.9, -0.6], 'g'], [D + 0.3, [1.22, 1.4, 3.0], [1.2, 0.9, -0.6], 'r']]), sacude(s, [[t1 + 0.24, 0.03], [t2 + 0.24, 0.035]]));
  H.sofa(une({}, mix(CONTENTO, PASMO, g1 > 0 ? 1 - fin : 0), fin > 0.5 ? FELIZ : {}, { x: H.SX - 0.42, z: H.SZ, esc: H.ESF, ry: 0.26, t, manta: 1, mx: 0.75, my: 0.2 + 0.4 * (u1 + u2) / 2, aplasta: 1 + 0.02 * Math.sin(s * 9), mi: mezcla([0.76, 0.6, 0.56], [0.6, 0.98, 0.5], fin), md: mezcla([-0.76, 0.6, 0.56], [-0.6, 0.98, 0.5], fin), di: fin > 0.3 ? [-0.8, 0.5, 0.2] : [0, -0.75, 0.6], dd: fin > 0.3 ? [0.8, 0.5, 0.2] : [0, -0.75, 0.6], pi: fin > 0.3 ? [-1, 0, 0.2] : [0, -0.4, -1], pd: fin > 0.3 ? [1, 0, 0.2] : [0, -0.4, -1], fi: 0.15, fd: 0.15 }));
  H.contrato(une({}, cog > 0.05 ? { prieto: 1, bw: 0.1, bo: 0.01, bt: 0.5, bb: 0.5, bu: 0.015, bd: 0.03, cejaT: 0.5 } : gum > 0.1 ? { abre: 1.2, pup: 0.7, cejaA: 1.2, bw: 0.07, bu: 0.03, bd: 0.07, bl: 0.4 } : fin > 0.3 ? { feliz: 1, cejaA: 0.7, bw: 0.13, bc: 0.05, bd: 0.05, bt: 0.4, bl: 0.4 } : { bw: 0.12, bc: 0.045, bd: 0.03, bt: 0.5, cejaA: 0.5 }, { x: lerp(2.3, 1.47, en), z: 0.12, esc: 0.76, ry: -0.12, t, u1, u2, gum, ancho: 1 + 0.16 * fin * (0.8 + 0.2 * Math.sin(s * 6)), aplasta: 1 - 0.2 * cog + 0.05 * Math.sin(a * 13) * Math.exp(-a * 4), mi: cog > 0.05 ? [0.6, -0.25, 0.15] : gum > 0.1 ? [0.55, 0.5, 0.1] : fin > 0.3 ? [0.33, -0.15, 0.12] : [0.62, 0.1, 0.12], md: cog > 0.05 ? [-0.6, -0.25, 0.15] : gum > 0.1 ? [-0.55, 0.5, 0.1] : fin > 0.3 ? [-0.33, -0.15, 0.12] : [-0.62, -0.1, 0.12], di: gum > 0.1 ? [0.2, 1, 0] : fin > 0.3 ? [-0.35, 1, 0.1] : null, dd: gum > 0.1 ? [-0.2, 1, 0] : fin > 0.3 ? [0.35, 1, 0.1] : null, fi: cog > 0.05 || fin > 0.3 ? 0.8 : 0.1, fd: cog > 0.05 || fin > 0.3 ? 0.8 : 0.1 })); F.chispas(s, t1 + 0.24, [1.47, 0.6, 0.3], 0.8, 16); F.chispas(s, t2 + 0.24, [1.47, 0.6, 0.3], 0.9, 18); void X;
};

// 2 · Dos llaves con ojos, dos cerraduras: clac, clac, y la puerta se abre
const E2 = function (t, s, e, W, X, F, K, H) {
  const { k0, c0, k1, c1, tO } = T2(e), D = e.fin - e.ini - 0.3; X.luz({ hemi: 1.0, sol: 1.3, solC: 0xfff0d6, contra: 0.4, fondo: 0xffc862, suelo: 0xc98a52, cal: [0.9, -0.5, 1.8, 1.7, 0xffd9a0] }); W.niebla(14, 40); X.sombra(2.0, 0, 1, 0); const ab = rebote(tramo(s, tO, tO + 0.4));
  camara(W, via(s, [[0, [0.25, 1.32, 3.1], [0.02, 1.2, 0]], [k0, [0.05, 1.24, 2.62], [0.01, 1.14, 0], 'r'], [k1, [-0.03, 1.2, 2.5], [0.01, 1.1, 0], 'r'], [tO, [0.0, 1.18, 2.42], [0.01, 1.09, 0], 'r'], [tO + 0.26, [0, 1.16, 2.7], [0, 1.02, 0], 'g'], [D + X2, [0, 1.16, 2.52], [0, 0.98, 0], 'r']]), sacude(s, [[c0, 0.035], [c1, 0.045], [tO, 0.03]]));
  H.dosCerraduras({ ok: [s >= c0 ? tramo(s, c0, c0 + 0.2) + 0.01 : 0, s >= c1 ? tramo(s, c1, c1 + 0.2) + 0.01 : 0], abre: 1.9 * ab, sale: [0.16, 0.42].map(x => rebote(tramo(s, x, x + 0.22))) });
  [[k0, c0, 0], [k1, c1, 1]].forEach(([a, b, i]) => { const L = H.DOS.boca(i), en = suave(tramo(s, a, a + 0.34)), me = suave(tramo(s, Math.max(a + 0.36, b - 0.42), b - 0.16)), gi = suave(tramo(s, b - 0.15, b)), sa = tramo(s, b + 0.05, b + 0.3); if (sa >= 1) return; const bo = Math.abs(Math.sin((s - a) * 9)) * 0.12 * (1 - en), Q = [lerp(1.0, L[0], en), lerp(i ? 0.35 : 1.0, L[1], en) + bo - 0.0 - 1.6 * sa * sa, lerp(1.1, lerp(L[2] + 0.42, L[2] + 0.03, me), en) + 0.5 * sa]; H.llave(i, une({}, gi > 0.2 && sa < 0.05 ? { prieto: 1, bw: 0.045, bt: 0.5, bb: 0.5, bu: 0.006, bd: 0.012 } : sa > 0 ? { feliz: 1, bw: 0.05, bd: 0.03, bc: 0.02, bl: 0.4 } : { abre: 1.1, mx: -0.3, bw: 0.045, bc: 0.02, bd: 0.008 }, { x: Q[0], y: Q[1], z: Q[2], ry: lerp(0.35, -0.1, me), giroL: -1.57 * gi, esc: 0.56 })); });
  F.chispas(s, c0, [0.36, 1.36, 0.25], 0.6, 14); F.chispas(s, c1, [0.36, 0.79, 0.25], 0.6, 14); if (s < k0 && s > 0.75) [0, 1].forEach(i => { const L = H.DOS.boca(i), q = ((s * 1.6 + i * 0.4) % 1); X.halo({ x: L[0], y: L[1], z: L[2] + 0.06, esc: 0.5 * q + 0.1, op: 0.7 * (1 - q), color: 0xffe28a }); });
  if (s > tO - 0.05) { const v = s - tO; X.halo({ x: 0, y: 1.0, z: -0.4, esc: 3.4, op: 0.2 * ab, color: 0xffd58a }); H.sofa(une({}, FELIZ, { x: 0, y: 0.12 * Math.abs(Math.sin(v * 9)), z: -0.55, esc: 0.72, t, mi: [0.98, 1.05, 0.4], md: [-0.98, 1.05, 0.4], di: [0.4, 1, 0.2], dd: [-0.4, 1, 0.2], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 })); F.confeti(s, tO + 0.02, [-0.3, 0.9, 0.0], 0.9, 60, 2); F.confeti(s, tO + 0.05, [0.3, 0.9, 0.0], 0.9, 60, 2); }
};

// 3 · Balanza: el sofá, muy ufano; sube el dueño, sube su hija con la maleta, y se inclina con justicia · dos manos sobre otro papel firmado
const E3 = function (t, s, e, W, X, F, K, H) {
  if (s < X2) return E2(t, ESC[3].ini - ESC[2].ini + s, ESC[2], W, X, F, K, H);
  const { tA, tH, tC } = T3(e), D = e.fin - e.ini - 0.3; borra(100 * pico(s, tC, 0.05), 0);
  if (s < tC) {
    H.plato('lila'); const t1 = tA + 0.42, t2 = tH + 0.32, os = (x, k) => (s >= x ? Math.exp(-(s - x) * 3.4) * Math.sin((s - x) * 11) * k : 0), inc = 0.2 + 0.015 * Math.sin(s * 2) - 0.26 * suave(tramo(s, t1, t1 + 0.35)) - 0.17 * suave(tramo(s, t2, t2 + 0.35)) + os(t1, -0.07) + os(t2, -0.05); camara(W, via(s, [[X2, [-0.42, 1.12, 2.35], [-0.3, 0.86, 0]], [tA - 0.1, [-0.36, 1.12, 2.5], [-0.24, 0.86, 0], 'r'], [tA + 0.25, [0.03, 1.1, 3.5], [0.045, 0.78, 0], 'g'], [tH, [0.06, 1.1, 3.44], [0.05, 0.78, 0], 'r'], [tC, [0.1, 1.08, 3.34], [0.055, 0.78, 0], 'r']]), sacude(s, [[t1, 0.025], [t2, 0.025]]));
    const B = F.balanza({ x: 0, y: -0.02, z: 0, esc: 0.86, inc, bal: 0.04 * Math.sin(s * 3) }), c1 = tramo(s, t1 - 0.26, t1), c2 = tramo(s, t2 - 0.26, t2), en = suave(tramo(s, t2 + 0.06, t2 + 0.2)); H.sofa(une({}, mix({ abre: 0.6, cejaA: 0.5, bw: 0.17, bc: 0.05, mx: -0.2, my: 0.2 }, { abre: 1.08, mx: 0.8, my: -0.1, cejaA: 1, cejaT: -0.5, bw: 0.09, bu: 0.004, bd: 0.02, bc: -0.01 }, c1), en > 0.3 ? { abre: 0.95, mx: 0.75, cejaA: 0.7, cejaT: -0.5, bw: 0.13, bd: 0.004, bc: 0.045 } : {}, { x: B.izq[0], y: B.izq[1] - 0.005, z: B.izq[2] + 0.02, esc: 0.34, rz: 0.1 * inc, ry: 0.2, t, mi: en > 0.1 ? [0.92, 1.02 + 0.06 * Math.sin(s * 13), 0.4] : [0.76, 0.6, 0.56], di: en > 0.1 ? [0.3 * Math.sin(s * 13), 1, 0.2] : [0, -0.75, 0.6], pi: en > 0.1 ? [0, 0, 1] : [0, -0.4, -1], fi: en > 0.1 ? 0 : 0.35 }));
    if (s > t1 - 0.26) H.casero(une({}, C_BIEN, { x: B.der[0] - 0.03 - (s > t2 - 0.3 ? 0.13 : 0) * suave(tramo(s, t2 - 0.3, t2 - 0.1)), y: B.der[1] + 1.6 * (1 - c1) * (1 - c1), z: B.der[2], esc: 0.46, ry: -0.3, abre: 0.92 * K.parpadea(s, 0.2), mx: -0.4, aplasta: 1 - 0.14 * imp(s, t1, 9) * (s >= t1 ? 1 : 0), mi: s > t2 ? [0.42, 0.98, 0.16] : [0.36, 0.62, 0.14], di: s > t2 ? [0.7, 0.4, 0] : null, md: [-0.3, 1.02, 0.34], dd: [0.8, 0.5, 0.2], pd: [0, 0, -1], cab: [0, 0, 0.04 * Math.sin(s * 3)] }));
    if (s > t2 - 0.26) { const Y = B.der[1] + 1.6 * (1 - c2) * (1 - c2); H.hija(une({}, { abre: 0.95 * K.parpadea(s, 1.3), risa: 0.5, cejaA: 0.5, bw: 0.22, bd: 0.07, bt: 0.5, bc: 0.11 }, { x: B.der[0] + 0.1, y: Y, z: B.der[2] + 0.05, esc: 0.46, ry: -0.35, mx: -0.4, aplasta: 1 - 0.14 * imp(s, t2, 9) * (s >= t2 ? 1 : 0), md: [-0.2, 0.64, 0.3], fd: 0.9, mi: [0.3, 1.0 + 0.03 * Math.sin(s * 14), 0.2], di: [0.35, 1, 0.1], pi: [0, 0, 1], fi: 0 })); H.maleta({ x: B.der[0] - 0.034, y: Y + 0.3, z: B.der[2] + 0.17, esc: 0.42, ry: -0.25 }); }
    F.humo(s, t1, [B.der[0], B.der[1] + 0.02, 0.1], 0.35, 10); F.humo(s, t2, [B.der[0], B.der[1] + 0.02, 0.1], 0.35, 10); return;
  }
  // ——— «o si ya habéis pactado otra cosa»: el sofá y el dueño, ante el papel ya firmado
  const a = s - tC, ca = tramo(s, tC, tC + 0.24), tS = tC + 0.36, se = sale(tramo(s, tS - 0.06, tS + 0.02)), go = s >= tS ? imp(s, tS, 9) : 0, PY = 0.5 + 0.9 * (1 - ca) * (1 - ca) - 0.03 * go, ase = suave(tramo(s, tC + 0.1, tC + 0.26)), sa = 0.06 * Math.sin((s - tS) * 9) * (s > tS + 0.1 ? 1 : 0); H.plato('rosa'); camara(W, via(s, [[tC, [-0.1, 1.28, 3.5], [0, 0.92, 0]], [D + 0.3, [0.06, 1.24, 3.12], [0, 0.92, 0], 'r']]), sacude(s, [[tS, 0.045]]));
  H.sofa(une({}, s > tS ? FELIZ : CONTENTO, { x: -0.5, z: -0.35, y: 0.18, esc: 0.72, ry: 0.42, mx: 0.6, my: 0.05, lado: 0.5 * sa, t, mundo: 1, Lb: 1.2, mi: mezcla([-0.4, 0.7, 0.3], [-0.325, PY + 0.1, 0.53], ase), di: [0.85, 0.1, 0.5], pi: [0.41, 0, -0.91], fi: [0.2, 0.35, 0.35, 0.35], ci: [0, -1, 0.2], md: [-1.0, 0.64, 0.05] })); H.casero(une({}, C_RIE, { x: 0.47, z: -0.05, ry: -0.42, mx: -0.45, my: -0.05, abre: 0.9 * K.parpadea(s, 0.8), cab: [1.6 * sa, 0, 0], md: mezcla([-0.3, 0.8, 0.36], [0.105, PY + 0.1, 0.6], ase), dd: [-0.85, 0.1, 0.5], pd: [-0.41, 0, -0.91], fd: [0.2, 0.35, 0.35, 0.35], cd: [-0.4, -1, 0.1], mi: [0.34, 0.6, 0.14] }));
  F.papel('acuerdo', { x: 0, y: PY, z: 0.46, rx: -0.1, rz: -0.02 + 0.03 * go, esc: 0.8 }, (x, w, h) => { x.fillStyle = '#fffdf6'; x.fillRect(0, 0, w, h); x.fillStyle = '#17685c'; x.fillRect(0, 0, w, 270); X.centra(x); x.fillStyle = '#ffffff'; X.letra(x, 'ACUERDO', '900', 190, w - 90, X.IND); x.fillText('ACUERDO', w / 2, 146); for (let i = 0; i < 6; i++) { x.fillStyle = '#cfd6e2'; x.fillRect(90, 350 + i * 82, i === 5 ? 420 : w - 180, 30); } x.strokeStyle = '#2f4fd0'; x.lineWidth = 16; x.lineCap = 'round'; x.beginPath(); x.moveTo(110, 1090); x.bezierCurveTo(200, 900, 240, 1200, 320, 1050); x.bezierCurveTo(360, 960, 400, 1160, 470, 1040); x.stroke(); x.strokeStyle = '#c9152c'; x.beginPath(); x.moveTo(580, 1100); x.bezierCurveTo(640, 910, 720, 940, 690, 1070); x.bezierCurveTo(680, 1160, 800, 960, 890, 1050); x.stroke(); x.fillStyle = '#9aa5b8'; x.fillRect(100, 1180, 370, 10); x.fillRect(560, 1180, 370, 10); });
  if (se > 0) { const q = X.enPantalla(548, 1330, 1.9); H.suelta('FIRMADO', '#17685c', { x: q[0], y: q[1], z: q[2], esc: 0.6 * (1 + 0.5 * (1 - se)), rz: 0.16, op: se }); } void a;
};

// 4 · El recibo se viene arriba: 900, 940, 990… y le ponen tope: 918 €
const E4 = function (t, s, e, W, X, F, K, H) {
  const { tG, tT } = T4(e), D = e.fin - e.ini - 0.3; H.plato('lila'); const ya = s >= tT, z = s - tT, u = tramo(s, tG, tT - 0.1), esc = [0, 0.3, 0.62].reduce((q, x) => q + rebote(tramo(u, x, x + 0.24)) / 3, 0), monto = ya ? 918 : [900, 930, 960, 990][Math.min(3, Math.round(esc * 3))], al = ya ? 1.02 - 0.3 * Math.exp(-z * 6) * Math.cos(z * 19) : 1 + 0.32 * esc + 0.012 * Math.sin(s * 24) * esc, ba = ya ? 0 : 1 - Math.pow(tramo(s, tT - 0.22, tT), 2);
  camara(W, via(s, [[0, [0.3, 1.1, 2.75], [0, 0.72, 0]], [tT - 0.1, [0.02, 1.06, 3.15], [0, 0.88, 0], 'r'], [tT + 0.1, [0, 1.15, 3.05], [0, 0.86, 0], 'g'], [D + 0.3, [-0.06, 1.14, 2.86], [0, 0.87, 0], 'r']]), sacude(s, [[tT, 0.09]])); const tem = 0.02 * Math.sin(s * 40) * esc;
  const r = H.recibo(une({}, ya ? (z < 0.35 ? { prieto: 1, bw: 0.1, bo: 0.01, bt: 0.5, bb: 0.5, bu: 0.02, bd: 0.03, cejaA: -0.2 } : { abre: 1.0, my: 0.8, cejaA: 0.8, cejaT: -0.6, bw: 0.08, bc: -0.03, bu: 0.004, bd: 0.005 }) : { abre: 0.95, enf: 0.3, cejaT: 0.7, cejaA: 0.2, bw: 0.12 + 0.02 * esc, bc: 0.045, bt: 0.5, bu: 0.006, bd: 0.03 + 0.03 * esc }, { x: 0, z: 0, esc: 0.85, monto: monto + ' €', col: ya ? '#0f7a48' : monto > 900 ? '#c9152c' : '#161b2c', aplasta: al, lado: ya ? 0 : 0.05 * Math.sin(s * 9) * (1 - 0.5 * esc), t, mi: ya ? [0.62, 0.62 - 0.1 * Math.exp(-z * 4), 0.16] : [0.62, 1.22 + tem, 0.12], md: ya ? [-0.62, 0.62 - 0.1 * Math.exp(-z * 4), 0.16] : [-0.62, 1.22 - tem, 0.12], ci: ya ? null : [1, -0.4, 0], cd: ya ? null : [-1, -0.4, 0], fi: ya ? 0.1 : 1, fd: ya ? 0.1 : 1, ti: ya ? null : [0.03, 0.06 * esc, 0, 0.5 * esc], td: ya ? null : [-0.03, 0.06 * esc, 0, 0.5 * esc] }));
  if (s > tT - 0.22) H.tope({ x: 0, y: 0.85 * r.userData.alto + 0.01 + 1.1 * ba * ba, z: 0.05, esc: 0.85, rz: 0.02 * Math.sin(s * 3) * (ya ? 1 : 0) }); [-1, 1].forEach(k => { F.humo(s, tT, [0.45 * k, 0.85 * r.userData.alto, 0.1], 0.4, 9); F.chispas(s, tT, [0.5 * k, 0.85 * r.userData.alto, 0.25], 0.6, 12); }); if (!ya && u > 0) [0, 1, 2, 3, 4, 5].forEach(i => { const q = ((s * 2.2 + i * 0.37) % 1), k = i % 2 ? 1 : -1; K.mete(FLE, k * (0.5 + 0.06 * (i % 3)), 0.25 + 1.3 * q, -0.15 - 0.1 * i, { esc: 0.7 * Math.sin(PI * q) * esc + 0.001 }); });
};

// 5 · El mensaje, para hacer captura: el sofá lo sujeta y mira por encima
const E5 = function (t, s, e, W, X, F, K, H) {
  const { tF, tE } = T5(e), D = e.fin - e.ini - 0.3, en = rebote(tramo(s, 0.0, 0.32)), vi = s >= tF ? 1 : 0; H.plato('menta'); camara(W, via(s, [[0, [0, 1.2, 3.12], [0, 1.1, 0]], [D + 0.3, [0, 1.2, 2.98], [0, 1.1, 0], 'r']])); const y = lerp(-0.4, 0.975, en) + 0.004 * Math.sin(s * 3);
  H.sofa(une({}, vi ? FELIZ : { abre: 1.05 * K.parpadea(s, 0.8), my: s < tE ? -0.75 : -0.35, mx: 0.35 * Math.sin(s * 3.2), cejaA: 0.6, bw: 0.14, bc: 0.05 }, { x: 0, y: y + 0.285, z: -0.32, esc: 0.5, t, mundo: 1, Lb: 1.7, mi: [0.49, y + 0.02, 0.36], md: [-0.49, y + 0.02, 0.36], di: [-0.85, 0.4, 0.4], dd: [0.85, 0.4, 0.4], pi: [-0.4, 0, -1], pd: [0.4, 0, -1], fi: 0.5, fd: 0.5, ci: [1, -0.3, 0], cd: [-1, -0.3, 0] })); H.movil({ x: 0, y, z: 0.4, esc: 0.9, visto: vi, rz: 0.006 * Math.sin(s * 2) }); if (vi) F.chispas(s, tF, [0.36, y - 0.18, 0.6], 0.5, 12);
};

// 6 · Se hunde, feliz · ¡ding dong! · la mudanza hacia delante, a toda velocidad, y otra vez agarrado al marco
const E6 = function (t, s, e, W, X, F, K, H) {
  const { D, tD, tG, tL } = T6(e); borra(0, 0);
  if (s >= tL) { const s0 = s - D; H.luzPiso({ sx: H.PUX, sz: -1.2, somb: 2.0 }); const u = tramo(s, tL, tL + 0.12); camara(W, via(s, [[tL, [-1.5, 1.24, 1.75], [-1.5, 0.9, -1.7]], [D, CAM0[0], CAM0[1], 'g']]), sacude(s, [[tL, 0.06]])); ATASCO(t, s0, X, F, K, H, {}); if (u < 1) H.polvareda(s, tL, [H.PUX, 0, H.ZP + 0.3], 0.6, 14); return; }
  if (s >= tG) { const p = 1 - Math.pow(tramo(s, tG, tL), 1.15), q = H.deMudanza(p); H.luzPiso({ sx: lerp(H.PUX, H.SX, Math.min(1, p * 3)), somb: 2.7 }); H.piso(p, t); camara(W, q.cam); H.sofa(une({}, PANICO, q.pose, { t, mi: [1.0, 1.0, 0.4], md: [-1.0, 1.0, 0.4], di: [0.4, 1, 0.2], dd: [-0.4, 1, 0.2], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 })); return; }
  const su = suave(tramo(s, 1.25, 1.7)), dd = s >= tD, z = s - tD, sal = dd ? Math.sin(PI * tramo(z, 0.02, 0.3)) : 0; H.luzPiso({ sx: H.SX, somb: 2.6 }); SALON(t, H, { gato: dd ? { duerme: 0, susto: rebote(tramo(z, 0, 0.12)), abre: 1.3, pup: 0.6, giro: -0.4 } : { duerme: 1 }, gatoY: 0, piso: { gatoY: 0.35 * sal }, lamp: dd ? { x: 2.02, feliz: 0, abre: 1.25, pup: 0.6, cejaA: 1.2, bw: 0.04, bu: 0.02, bd: 0.04, bc: 0, luz: Math.floor(z * 16) % 2 ? 0.2 : 1, dob: [0.02, 0.02] } : { x: 2.02, feliz: 1, bw: 0.06, bd: 0.012, bc: 0.03, dob: [-0.16 * su + 0.015 * Math.sin(s * 3), 0.08] } });
  camara(W, via(s, [[0, [1.5, 1.42, 2.8], [1.37, 0.92, -1.0]], [tD, [1.4, 1.36, 2.5], [1.34, 0.92, -1.0], 'r'], [tD + 0.12, [1.2, 1.3, 1.55], [1.2, 0.9, -1.0], 'g'], [tG, [1.18, 1.3, 1.5], [1.18, 0.9, -1.0], 'r']]), sacude(s, [[tD + 0.02, 0.04]]));
  H.sofa(une({}, dd ? PANICO : s < 1.3 ? une({}, CONTENTO, { mx: lerp(0.1, 0.8, tramo(s, 0.4, 0.8)), my: 0.5 * tramo(s, 0.4, 0.8), bw: 0.16, bd: 0.03, bt: 0.4, cejaA: 0.8 }) : mix(CONTENTO, { feliz: 1, cejaA: 0.7, bw: 0.17, bu: 0.004, bd: 0.02, bc: 0.075 }, su > 0.4 ? 1 : 0), { x: H.SX, y: 0.2 * sal, z: H.SZ, esc: H.ESF, t, manta: dd && z > 0.1 ? 0 : 1, hund: dd ? 0 : su, aplasta: dd ? 1 + 0.16 * sal : 1 - 0.05 * su + 0.012 * Math.sin(s * 3), muelle: dd ? tramo(z, 0.04, 0.12) : 0, tapete: dd ? 0.25 * sal : 0, mi: dd ? [0.95, 1.12, 0.4] : s < 0.95 ? mezcla([0.5, 0.78, 0.6], [0.72, 1.02, 0.66], suave(tramo(s, 0.28, 0.46))) : mezcla([0.72, 1.02, 0.66], [0.76, 0.6, 0.56], suave(tramo(s, 0.95, 1.25))), md: dd ? [-0.95, 1.12, 0.4] : [-0.76, 0.6, 0.56], di: dd ? [0.3, 1, 0.1] : [0, -0.75, 0.6], dd: dd ? [-0.3, 1, 0.1] : [0, -0.75, 0.6], pi: dd ? [0, 0, 1] : [0, -0.4, -1], pd: dd ? [0, 0, 1] : [0, -0.4, -1], fi: dd ? 0 : 0.35, fd: dd ? 0 : 0.35, mx: dd ? -0.6 : s < 1.3 ? 0.8 * tramo(s, 0.4, 0.8) : 0 }));
  if (dd) { const q = X.enPantalla(300, 620, 1.3), w = X.enPantalla(470, 760, 1.3); H.suelta('¡DING', '#c9152c', { x: q[0], y: q[1], z: q[2], esc: 0.42 * rebote(tramo(z, 0, 0.1)), rz: 0.14 + 0.04 * Math.sin(z * 50) }); H.suelta('DONG!', '#c9152c', { x: w[0], y: w[1], z: w[2], esc: 0.42 * rebote(tramo(z, 0.2, 0.3)), rz: 0.08 }); } else { const tV = 0.42, tL2 = 1.3, v = tramo(s, tV, tL2); if (v > 0 && v < 1) { const A = [H.SX + 0.1, 0.8, -0.2], B = [H.SX + 0.76, 1.36, -1.0], f = (q) => { const g = 2 * PI * Math.max(0, Math.min(1, (q - 0.15) / 0.7)); return [lerp(A[0], B[0], q) - 0.42 * Math.sin(g) * (1 - 0.3 * q), lerp(A[1], B[1], q) + 0.19 * (1 - Math.cos(g)), lerp(A[2], B[2], q) + 0.25 * Math.sin(PI * q)]; }, P = f(v), Q = f(v + 0.02), dx = Q[0] - P[0], dy = Q[1] - P[1], dz = Q[2] - P[2]; X.pon(X.avion, { x: P[0], y: P[1], z: P[2], ry: Math.atan2(dx, dz), rx: -Math.atan2(dy, Math.hypot(dx, dz)), esc: 0.36 }); } if (s > tL2) { F.chispas(s, tL2, [H.SX + 0.74, 1.36, -0.8], 0.5, 10); F.corazones(s, tL2 + 0.02, tD, [H.SX + 0.5, 1.4, -0.7], 0.55, 6); } }
};

// ——— utilería de la página: flechas que suben ———
const EXTRA = `
const FLE = (() => { const X = W3.X, T = X.T, q = new T.Shape(); q.moveTo(0, 0.16); q.lineTo(0.13, 0.0); q.lineTo(0.055, 0.0); q.lineTo(0.055, -0.15); q.lineTo(-0.055, -0.15); q.lineTo(-0.055, 0.0); q.lineTo(-0.13, 0.0); q.closePath(); return W3.K.nube(12, new T.ExtrudeGeometry(q, { depth: 0.04, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }), X.pulido(0xe22338, { roughness: 0.35, emissive: 0xb00418, emissiveIntensity: 0.5 }), true); })();
`;
// el desenfoque se apaga al empezar CADA fotograma: el motor no los pinta siempre en orden y se quedaba encendido en las escenas que no lo usan
const TRES = function (t, k, s, e, W) { const X = W.X; X.apagar(); W.F.empieza(); W.K.empieza(); borra(0, 0); [E0, E1, E2, E3, E4, E5, E6][k](t, s, e, W, X, W.F, W.K, W.H); W.K.acaba(); W.F.acaba(); X.cierra(); };

// ——— sonidos: con los mismos instantes que la animación ———
const golpes = (L) => {
  const E = L.escenas, g = [], M = E.map(e => e.seg[0].marcas), R = E.map(e => e.seg[0].res), { TQ, DR, X0, X2 } = TI, fv = (k) => E[k].seg[0].ini + E[k].seg[0].dur;
  const pon = (k, t, n, vol, fin) => { const x = { t: E[k].ini + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol }; if (fin != null) x.fin = E[k].ini + fin; if (x.fin == null || x.fin > x.t + 0.03) g.push(x); };
  { const { tT, tZ, tA, tP, tC, tS } = TI.T0(E[0]);   // tirones, rótulo, goma, ¡twang!, rebobinado, culetazo, libros, cuadros, luz, gato, tapete, +2 AÑOS y el sí
    [0.08, 0.44, 0.8].forEach(x => pon(0, x, 'mud-tiron', 0.18)); pon(0, TQ - 0.01, 'dec-golpe', 0.5); pon(0, TQ + 0.15, 'dec-golpe', 0.6); pon(0, tT - 0.06, 'mud-goma', 0.06, tZ); pon(0, tZ - 0.01, 'mud-twang', 0.36); pon(0, tZ + 0.03, 'mud-rebobina', 0.17, tP + 0.04);
    pon(0, tA - 0.01, 'dec-golpe', 0.7); pon(0, tA + 0.01, 'jer-boing', 0.16); pon(0, tA + 0.08, 'mud-libros', 0.2); [0.57, 0.63, 0.69, 0.75].forEach(p => pon(0, tZ + DR * p, 'mud-cuadro', 0.2)); pon(0, tZ + DR * 0.66, 'tic', 0.3); pon(0, tZ + DR * 0.955, 'pop', 0.07);
    pon(0, tP - 0.01, 'dec-golpe', 0.55); pon(0, tP + 0.02, 'ott-tachan', 0.09); pon(0, tC - 0.1, 'whoosh', 0.18); pon(0, tS - 0.01, 'dec-golpe', 0.5); pon(0, R[0][4].fin + 0.03, 'ding', 0.26); }
  { const { tA, tB, t1, t2 } = TI.T1(E[1]);   // mando, «tú», el contrato y sus dos estirones
    pon(1, X0 - 0.05, 'whoosh', 0.16); pon(1, X0 + 0.45, 'tic', 0.4); pon(1, tA - 0.04, 'whoosh', 0.14); pon(1, tA + 0.14, 'pop', 0.2); pon(1, tB - 0.06, 'whoosh', 0.18); pon(1, tB + 0.2, 'cena-resorte', 0.08); pon(1, t1 - 0.02, 'mud-estira1', 0.09); pon(1, t2 - 0.02, 'mud-estira2', 0.075); }
  { const { k0, c0, k1, c1, tO } = TI.T2(E[2]);   // placas, llaves, clac, clac y ¡tachán!
    pon(2, 0, 'whoosh', 0.14); pon(2, 0.17, 'pop', 0.2); pon(2, 0.43, 'pop', 0.1); pon(2, k0 + 0.02, 'abu-llaves', 0.13); pon(2, c0 - 0.1, 'mud-clac', 0.42); pon(2, k1 + 0.02, 'abu-llaves', 0.1); pon(2, c1 - 0.1, 'mud-clac', 0.5); pon(2, tO - 0.03, 'ayu-puertas', 0.2); pon(2, tO + 0.05, 'ott-tachan', 0.3); pon(2, tO + 0.06, 'abu-pops', 0.09); pon(2, tO + 0.36, 'jer-boing', 0.09); }
  { const { tA, tH, tC } = TI.T3(E[3]);   // balanza: el dueño, la hija con la maleta; el papel y su sello
    pon(3, X2 - 0.05, 'whoosh', 0.18); pon(3, tA + 0.41, 'mud-plato', 0.3); pon(3, tH + 0.31, 'mud-plato', 0.26); pon(3, tC - 0.08, 'whoosh', 0.18); pon(3, tC + 0.18, 'pat-carta', 0.09); pon(3, tC + 0.35, 'pat-sello', 0.26); pon(3, tC + 0.35, 'dec-golpe', 0.4); }
  { const { tG, tT } = TI.T4(E[4]), u = tT - 0.1 - tG;   // sube, sube, sube… y el tope
    pon(4, 0, 'whoosh', 0.14); [0, 0.3, 0.62].forEach((x, i) => pon(4, tG + u * x, 'mud-sube' + (i + 1), 0.1)); pon(4, tT - 0.24, 'whoosh', 0.12); pon(4, tT - 0.005, 'mud-tope', 0.72); pon(4, tT + 0.22, 'tic', 0.3); }
  { const { tF } = TI.T5(E[5]); pon(5, 0, 'whoosh', 0.18); pon(5, 0.24, 'pop', 0.14); pon(5, tF - 0.01, 'paq-foto', 0.4); }   // el móvil y la foto
  { const { D, tD, tG, tL } = TI.T6(E[6]);   // avión de papel, suspiro, ¡ding dong!, susto, avance rápido y otra vez al marco
    pon(6, 0, 'whoosh', 0.12); pon(6, 0.42, 'abu-avion', 0.07); pon(6, 1.3, 'pop', 0.1); pon(6, fv(6) + 0.02, 'mud-suspiro', 0.18, tD); pon(6, tD - 0.01, 'ayu-dindon', 0.45, tG + 0.05); pon(6, tD + 0.02, 'cena-resorte', 0.2); pon(6, tD + 0.12, 'mud-miau', 0.18); pon(6, tG - 0.02, 'mud-avanza', 0.34, tL); pon(6, tL - 0.01, 'dec-golpe', 0.55); pon(6, tL, 'jer-boing', 0.12); pon(6, D - 0.28, 'mud-tiron', 0.22); }
  void M; return g.sort((x, y) => x.t - y.t);
};

const FILTRO = '<svg width="0" height="0" style="position:absolute"><filter id="bar" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur id="bar-f" stdDeviation="0 0"/></filter></svg>';
const pildoras = {
  'es-alquiler-dos-anos': pildora3d({
    slug: 'es-alquiler-dos-anos', cuenta: 'es', voz: VOZ_ELEVEN, T: { es: { titulo: '¿Se te acaba el alquiler? Puedes quedarte hasta dos años más', guion: GUION } },
    fijo: () => FILTRO + '<div class="hud i fmt">ALQUILER</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'var SIN_TABLERO = true;\n' + PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + CAR.SCRIPT + '\n' + MUD.SCRIPT + '\n' + TIEMPOS + '\n' + POSES + '\n' + EXTRA + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5], ['E6', E6]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, sub: { max: 3, largo: 18 }, cola: 2.7, corte2d: 'seco', pausas: { 1: { frase: 0, dur: 0.25 + TI.X0 }, 3: { frase: 0, dur: 0.25 + TI.X2 } }, sonidos: { escena: null }, texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
