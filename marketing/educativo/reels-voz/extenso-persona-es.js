// Formato extenso (≈38 s) · @finanziapp.es (España), en 3D (tres.js + _paquete3d.js + _familia3d.js + _cara3d.js + _centralita3d.js). Sale el jueves 7-ene-2027.
// es-una-persona · «¿Llamas y solo te contesta una máquina? Di esto: quiero hablar con una persona.» Guion, fuentes y portada: guiones/2027-01-es-una-persona.md.
// Voz: VOZ_ELEVEN (David Martin), sin tocar sus ajustes. La centralita, el señor de la bata, la persona, las teclas, el recibo, las tijeras…: _centralita3d.js.
//
// Fuentes (consultadas el 25-dic-2026):
// - Ley 10/2025, de 26 de diciembre, por la que se regulan los servicios de atención a la clientela: https://www.boe.es/eli/es/l/2025/12/26/10/con
//   · Art. 8.1: «Se prohíbe el empleo de contestadores automáticos u otros medios análogos como medio exclusivo de atención a la clientela.»
//   · Art. 8.2: «…garantizando que el 95 % de las solicitudes de atención personalizadas sean atendidas, de media, en un plazo inferior a tres minutos desde que la clientela efectúe la solicitud.»
//   · Art. 17.3: «…relacionadas con facturación o cobros indebidos deberán ser respondidas en el plazo máximo de cinco días.» · Art. 17.1: «…en el plazo máximo de quince días hábiles…»
//   · Art. 4.4: «…no podrá suspenderse la prestación del servicio por parte del empresario con posterioridad a la presentación de la reclamación si la reclamación está directamente relacionada con el motivo
//     de la pretendida suspensión, salvo que el mantenimiento del servicio pudiera afectar a la seguridad de las personas o de las cosas y en tanto no tenga lugar la comunicación […] de la resolución expresa…»
//   · Art. 4: «…la entrega de una clave identificativa y un justificante por escrito…» · Art. 8.4: «Las empresas no podrán cortar una comunicación con el cliente por razón de tiempo de espera elevado.»
//   · Art. 2: luz, gas, agua, viajeros, correos y empresas con 250 trabajadores o más, más de 50 M€ de ventas o más de 43 de balance; 2.4 a 2.6: telecomunicaciones y banca, primero por sus normas.
//   · Disp. transitoria única: doce meses para adaptarse desde la entrada en vigor (28-12-2025) → 28-12-2026.
// Los importes del recibo son inventados.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), CAR = require('./_cara3d'), CEN = require('./_centralita3d');

cuadra('sale el jueves 7/1/2027', new Date(Date.UTC(2027, 0, 7)).getUTCDay(), 4);
cuadra('doce meses desde el 28/12/2025', new Date(Date.UTC(2025, 11 + 12, 28)).toISOString().slice(0, 10), '2026-12-28');
cuadra('95 de cada 100: quedan 5', 100 - 95, 5); cuadra('el recibo de ejemplo suma', 61 + 30, 91);

const TEXTO = `Si solo te contesta una máquina, di: «quiero hablar con una persona». Desde el 28 de diciembre te la tienen que dar. ☎️

Es la ley de atención al cliente (Ley 10/2025). A quién obliga: luz, gas, agua, tren, avión, autobús, barco y correos. Y a cualquier empresa grande que venda a particulares.

Guárdate esto para la próxima llamada:
1. Pide una persona. El 95 % de las llamadas, de media, en menos de 3 minutos.
2. ¿Te cobran de más? Cinco días para responderte.
3. Cualquier otra reclamación: 15 días hábiles.
4. Mientras se tramita, no te pueden cortar el servicio por ese mismo recibo (salvo por seguridad o si su sector dice otra cosa).
5. No te pueden colgar porque la espera sea larga.
6. Pide siempre el número de la reclamación y un justificante. Sin eso, es tu palabra contra la suya.

El móvil, internet y el banco también tienen que atenderte, pero van primero por sus propias normas.

¿Pasan de ti? Presenta una reclamación en consumo de tu comunidad o en la oficina municipal, con ese número.

Y con quien descuelga, buenas maneras: suele tener menos culpa que la máquina.

Mándaselo a quien lleva tres días peleándose con ella.

Contenido educativo, no es asesoramiento financiero ni jurídico.

Fuente: Ley 10/2025, de 26 de diciembre (BOE), artículos 2, 4, 8 y 17. Consultada el 25-12-2026.

#atencionalcliente #consumo #derechos #factura #reclamaciones`;
cuadra('texto: ≤ 1.900 caracteres', [...TEXTO].length <= 1900, true);

const GUION = [
  [0, '¿Llamas §y solo te contesta §*una máquina*? §Di esto: §*quiero hablar* §*con una persona*.'],
  [1, 'Desde el §*{{28|veintiocho}} de diciembre*, §una gran empresa §*no puede* atenderte §solo con un *robot*.'],
  [2, '§La *luz*, §el *gas*, §el *agua*, §el *tren*, §el *avión*.'],
  [3, 'Y la §*persona*, §en *menos de tres minutos*.'],
  [4, 'No siempre, §pero en §*{{95|noventa y cinco}} de cada {{100|cien}}* llamadas.'],
  [5, '¿Te han §cobrado *de más*? §*Cinco días* para responderte.'],
  [6, 'Y mientras lo miran, §*no te pueden cortar* §el servicio §por ese *recibo*.'],
  [7, '§Ojo: §el *móvil* §y el *banco* §tienen sus *propias normas*.'],
  [8, 'Pide siempre §el *número de la reclamación*.'],
  [9, '§Y mándaselo a quien se §*pelea con la máquina*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length, LETRAS = GUION.map(([, t]) => limpiar(t).length).reduce((a, b) => a + b, 0);
cuadra('guion: ≤ 110 palabras', PALABRAS <= 110, true); cuadra('voz: ≤ 600 caracteres', LETRAS <= 600, true);

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; } #sub { text-shadow: 0 2px 14px rgba(0,0,0,.95), 0 0 6px rgba(0,0,0,.9); }
  #sub .w.act { background: rgba(6,24,36,.78); } #sub .w.luego { opacity: .6; }
  .vin { background: radial-gradient(140% 90% at 50% 48%, transparent 62%, rgba(4,10,24,.32) 100%), linear-gradient(rgba(8,16,34,.80) 0%, rgba(8,16,34,.58) 18%, rgba(8,16,34,.16) 27%, transparent 33%, transparent 84%, rgba(8,16,34,.44) 100%); }
  .rt { position: absolute; left: 50%; top: 1392px; padding: 11px 32px 16px; border-radius: 22px; background: rgba(9,14,27,.94); border: 4px solid #e2e8f0;
    color: #fff; font-size: 72px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums; box-shadow: 0 12px 44px rgba(0,0,0,.5); text-align: center; }
  .rt.p { font-size: 56px; } .rt.g { font-size: 88px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #ef4444; background: rgba(52,7,10,.95); } .rt.verde { border-color: #4ade80; }
  .rt .am { color: #ffcf5a; } .rt .ro { color: #ff8379; } .rt .ve { color: #6ef0a0; }
  .nota { position: absolute; left: 50%; top: 1500px; font: 700 31px/1.3 ${MONO}; color: #e3e9f5; background: rgba(7,11,22,.86); border-radius: 12px; padding: 8px 18px; opacity: 0; text-align: center; white-space: nowrap; }
  .flash { position: absolute; inset: 0; background: #fff; opacity: 0; }
  #tabla { position: absolute; left: 70px; width: 884px; top: 610px; opacity: 0; visibility: hidden; border-radius: 74px; background: #0f1b33; box-shadow: 0 0 0 10px #05080f, 0 0 0 17px #cfd8e6, 0 34px 90px rgba(0,0,0,.6); padding: 34px 34px 32px; color: #fff; font-family: Inter, sans-serif; }
  #tabla .cab { display: flex; align-items: center; gap: 24px; padding: 0 12px 6px; } #tabla .cab i { flex: none; width: 92px; height: 92px; border-radius: 50%; background: #22c55e; display: flex; align-items: center; justify-content: center; } #tabla .cab i svg { width: 52px; height: 52px; }
  #tabla h2 { margin: 0; font: 900 76px/1 'Inter Display', Inter, sans-serif; letter-spacing: -.03em; white-space: nowrap; } #tabla .cab small { display: block; margin-top: 6px; font: 700 30px/1.1 Inter, sans-serif; color: #7ee2b0; white-space: nowrap; }
  #tabla .f { display: flex; align-items: center; justify-content: space-between; gap: 18px; margin-top: 15px; padding: 17px 28px 20px; border-radius: 30px; background: #1b2b4d; }
  #tabla .q { font: 800 41px/1.12 Inter, sans-serif; letter-spacing: -.012em; color: #dfe8f8; } #tabla .q small { display: block; margin-top: 3px; font: 700 27px/1.2 Inter, sans-serif; color: #93a7cc; letter-spacing: 0; }
  #tabla .e { font: 900 74px/1 'Inter Display', Inter, sans-serif; letter-spacing: -.035em; color: #ffcf5a; white-space: nowrap; } #tabla .e span { font-size: 44px; letter-spacing: -.02em; }
  #tabla .di { background: #ffcf5a; justify-content: center; } #tabla .di .q { color: #1c1503; font: 900 50px/1.06 'Inter Display', Inter, sans-serif; letter-spacing: -.028em; white-space: nowrap; }
  #tabla .p { margin-top: 17px; padding: 19px 10px 23px; border-radius: 30px; background: #22c55e; color: #04200f; font: 900 53px/1 'Inter Display', Inter, sans-serif; letter-spacing: -.03em; text-align: center; white-space: nowrap; }
  #tabla .c { margin-top: 15px; font: 700 27px/1.28 Inter, sans-serif; color: #a9b9d6; text-align: center; }
  .cap { position: absolute; right: -20px; top: -50px; padding: 10px 24px 13px; border-radius: 20px; background: #ffffff; color: #0f1b33; font: 900 36px/1 Inter, sans-serif; transform: rotate(4deg); box-shadow: 0 8px 24px rgba(0,0,0,.45); }
`;
const rt = (cls, txt, st) => `<div class="rt ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`, nota = (txt, st) => `<div class="nota" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;
const TABLA2D = `<div id="tabla"><div class="cap">📸 HAZ CAPTURA</div><div class="cab"><i><svg viewBox="0 0 24 24" fill="#fff"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.200.2 2.400.6 3.600.1.300 0 .7-.2 1z"/></svg></i><div><h2>TU LLAMADA</h2><small>Lo que manda la ley desde el 28-12-2026</small></div></div>
  <div class="f di"><div class="q">«Quiero hablar con una persona»</div></div>
  <div class="f"><div class="q">Una persona<small>95 de cada 100 llamadas, de media</small></div><div class="e"><span>menos de</span> 3 min</div></div>
  <div class="f"><div class="q">Te cobran de más<small>respuesta, como mucho</small></div><div class="e">5 días</div></div>
  <div class="f"><div class="q">Otra reclamación<small>respuesta, como mucho</small></div><div class="e">15 días<span> hábiles</span></div></div>
  <div class="p">Pide el número de la reclamación</div><div class="c">Luz, gas, agua, viajes, correos y grandes empresas (Ley 10/2025). Móvil y banco: primero, sus propias normas.</div></div>`;

const FL = () => `<div class="flash"></div>`;
const ESCENAS = [
  // 0 · La máquina, ¡UNA PERSONA! y la frase
  { html: () => rt('amb', 'EN MENOS DE <span class="am">3 MINUTOS</span>', 'top:488px;font-size:60px') + FL(), anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.rt'), s, 1.2, M[3] - 0.12); el.querySelector('.flash').style.opacity = 0.32 * imp(s, 0.5, 13) * (s >= 0.5 ? 1 : 0); } },
  // 1 · La rayuela de teclas y el sello
  { html: () => rt('roja p', '«OPCIÓN <span class="ro">NO VÁLIDA</span>»', 'top:1486px') + FL(), anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.rt'), s, 0.86, M[2] - 0.12); el.querySelector('.flash').style.opacity = 0.32 * imp(s, M[2] + 0.02, 12) * (s >= M[2] + 0.02 ? 1 : 0); } },
  // 2 · Los cinco
  { html: () => rt('verde p', 'TODOS, <span class="ve">OBLIGADOS</span>', 'top:1462px;font-size:70px'), anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.rt'), s, M[4] + 0.25); } },
  // 3 · La puerta
  { html: () => FL(), anim: function (s, e, el) { const M = e.seg[0].marcas; el.querySelector('.flash').style.opacity = 0.45 * imp(s, M[0] - 0.03, 7) * (s >= M[0] - 0.03 ? 1 : 0); } },
  // 4 · Cien llamadas
  { html: () => rt('verde p', 'DE CADA <span class="ve">100 LLAMADAS</span>', 'top:1500px;font-size:62px'), anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.rt'), s, M[1] + 0.35); } },
  // 5 · El recibo
  { html: () => rt('amb p', 'PARA <span class="am">RESPONDERTE</span>', 'top:1500px;font-size:62px') + nota('Importes de ejemplo', 'top:1500px;font-size:27px'), anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.rt'), s, M[1] + 0.35); ver(el.querySelector('.nota'), s, 0.3, M[1] - 0.05); } },
  // 6 · Las tijeras
  { html: () => nota('Si ya has reclamado por ese recibo (art. 4.4, con excepciones)', 'top:1526px;font-size:26px') + FL(), anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.nota'), s, M[1] + 0.1); el.querySelector('.flash').style.opacity = 0.32 * imp(s, M[0], 12) * (s >= M[0] ? 1 : 0); } },
  // 7 · El móvil y el banco
  { html: () => rt('amb p', 'ELLOS, CON <span class="am">OTRAS NORMAS</span>', 'top:1452px;font-size:60px'), anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.rt'), s, M[3]); } },
  // 8 · La tabla
  { html: () => '', anim: null },
  // 9 · Jubilada… hasta que suena
  { html: () => rt('amb p', 'MÁNDASELO A <span class="am">QUIEN SE PELEA</span> CON ELLA', 'top:1470px;font-size:44px'), anim: function (s, e, el) { const q = FINAL(e); ver(el.querySelector('.rt'), s, q.tV + 0.2, q.tR - 0.05); } }
];

// ——— ayudas de la página ———
const POSES = `
const LIENZO = document.getElementById('c3d'), borra = (h, v) => { const a = Math.round(h || 0), b = Math.round(v || 0), f = document.getElementById('bar-f'); if (a < 2 && b < 2) { if (LIENZO.style.filter) LIENZO.style.filter = ''; return; } f.setAttribute('stdDeviation', a + ' ' + b); LIENZO.style.filter = 'url(#bar)'; };
const pico = (s, t0, d) => Math.max(0, 1 - Math.abs(s - t0) / d), muelle = (a, k, w) => a < 0 ? 0 : 1 - Math.exp(-a * (k || 9)) * Math.cos(a * (w || 24)), pal = (s, v) => Math.abs(Math.sin(s * (v || 15)));
const ROJOV = W3.X.pulido(0xe0102c, { roughness: 0.32, envMapIntensity: 0.35, emissive: 0xc00420, emissiveIntensity: 0.6 }), ORO_ = W3.Q.ORO;
// texto macizo con filo que cae de golpe en t0: caeR(clave, líneas, s, t0, { px, py, d, ancho, rz })
const caeR = (k, L, s, t0, o) => { if (s < t0 - 0.13) return; const u = tramo(s, t0 - 0.13, t0), w = tramo(s, t0, t0 + 0.2), q = s < t0 ? 0 : Math.exp(-(s - t0) * 9), z = s < t0 ? 1 + 2.4 * (1 - u * u) : 1 - 0.13 * Math.sin(w * PI) * (1 - w); W3.Q.rot3(k, L, { px: o.px + 12 * q * Math.sin(s * 90), py: o.py + 12 * q * Math.cos(s * 77), d: o.d, ancho: o.ancho * z, rx: -0.5 * (1 - u), ry: 0.1 * Math.sin((s - t0) * 2.1), rz: o.rz || 0 }); };
// letrero que cae sobre algo: escala y giro del golpe
const golpeL = (s, t0) => { const u = tramo(s, t0 - 0.12, t0), a = s - t0; return s < t0 - 0.12 ? 0 : a < 0 ? 1 + 1.6 * (1 - u) : 1 - 0.12 * Math.exp(-a * 9) * Math.cos(a * 30); };
// caras
const CHILLA = { abre: 0.95, enf: 0.7, cejaT: 1, cejaA: 0.2, bw: 0.36, bu: 0.06, bd: 0.44, bt: 0.24, bl: 0.45, bc: 0 }, CONTENTO = { abre: 1, cejaA: 0.7, bw: 0.32, bu: 0, bd: 0.16, bc: 0.15, bt: 0.55, bl: 0.3, risa: 0.7 }, SUSTO = { abre: 1.2, ojoG: 1.14, pup: 0.6, cejaA: 1.3, bw: 0.13, bu: 0.05, bd: 0.12, bc: 0 };
// la máquina hablando sin parar (s < 0: justo antes del principio; el vídeo acaba y empieza aquí)
const PARLA = (s, o) => Object.assign({ t: s + 20, bw: 0.165, bc: 0.055, bu: 0.004 + 0.012 * pal(s, 23), bd: 0.03 + 0.055 * pal(s, 15), bt: 0.75, bl: 0.3, abre: 1.04 * W3.K.parpadea(s + 1.2, 0), cejaA: 0.8 + 0.5 * Math.sin(s * 6), mx: 0.28 * Math.sin(s * 5), my: 0.02, rubor: 1, cab: [0.03 * Math.sin(s * 9), 0.15 * Math.sin(s * 4.2), 0.07 * Math.sin(s * 5.3)], mono: 0.1 * pal(s, 9), monoz: 0.04 * Math.sin(s * 8), lado: 0.03 * Math.sin(s * 5.3),
  mi: [0.5 + 0.02 * Math.sin(s * 13), 1.47 + 0.05 * Math.sin(s * 11), 0.55], md: [-0.5 + 0.02 * Math.sin(s * 12), 1.47 - 0.05 * Math.sin(s * 11), 0.55], di: [-0.12, 1, 0.1], dd: [0.12, 1, 0.1], pi: [-0.5, 0, 1], pd: [0.5, 0, 1], ci: [1, -0.6, 0], cd: [-1, -0.6, 0] }, o);
const CAM0 = [[0, 1.52, 2.95], [0, 1.4, 0]];
const MAQ = function (t, s, W, X, F, K, Q, C, sh, o) {
  o = o || {}; Q.luz(); X.sombra(3, 0, 1.2, 0); camara(W, C, sh); Q.cuadro({ t: s + 20, z: -1.9, rojo: o.rojo }); Q.robot(PARLA(s, o.pose)); const c = o.cae || 0;
  [-1, 1].forEach((k, i) => { const w = 0.03 * Math.sin(s * 11 + i * 3.1) + (i ? 0.02 : -0.02); if (c < 0.7) Q.letrero(i ? 'llorar' : 'averias', i ? [['PARA LLORAR', 150], ['MARQUE 2', 176, '#e0122f']] : [['PARA AVERÍAS', 150], ['MARQUE 1', 176, '#0a8f8c']], { x: k * (0.268 + 0.9 * c), y: 1.0 + 0.008 * Math.sin(s * 22 + i * 3) + 1.1 * c - 6 * c * c, z: 0.62 + 0.5 * c, rz: w - k * 5 * c, rx: -0.12 - 3 * c, esc: 0.52 }, { w: 1.0, h: 0.46 }); });
};
// la tabla: vive en la capa fija para que no parpadee al pasar de la escena 8 a la 9
const tablaV = (k, s, e) => { const T = document.getElementById('tabla'); let p = 0, f = 9; if (k === 8) { p = rebote(tramo(s, 0.02, 0.26)); f = s; } else if (k === 9) { const q = FINAL(e); p = 1 - tramo(s, q.tV - 0.16, q.tV - 0.02); } T.style.visibility = p > 0.001 ? 'visible' : 'hidden'; T.style.opacity = Math.min(1, p * 1.6); T.style.transform = 'translateY(' + (k === 9 ? -140 * (1 - p) : 80 * (1 - p)) + 'px) scale(' + (0.86 + 0.14 * p) + ')'; if (p > 0) [...T.querySelectorAll('.f, .p')].forEach((n, i) => { const u = rebote(tramo(f, 0.05 + i * 0.05, 0.23 + i * 0.05)); n.style.opacity = Math.min(1, u * 1.5); n.style.transform = 'scale(' + (0.8 + 0.2 * u) + ')'; }); };
// instantes de la última escena: tV vuelve la voz · tR suena el teléfono · tG vuelve a la centralita (empalma)
const FINAL = (e) => { const D = e.fin - e.ini; return { D, tV: e.seg[0].ini, tR: D - 1.62, tG: D - 0.42 }; };
`;

// 0 · Gancho: 0,00 la máquina, pegada a la cámara, no calla · 0,50 ¡UNA PERSONA!: se le cae la sonrisa y echa humo · «di esto»: el señor levanta la frase en una pancarta
const E0 = function (t, s, e, W, X, F, K, Q) {
  const M = e.seg[0].marcas, D = e.fin - e.ini - 0.3, TN = 0.5, tC = M[2] - 0.1; borra(0, 0);
  if (s < tC) {
    const a = s - TN, ya = a >= 0, sube = rebote(tramo(s, TN - 0.16, TN + 0.06)), C = via(s, [[0, ...CAM0], [TN - 0.04, [0.02, 1.5, 2.7], [0, 1.4, 0], 'r'], [TN + 0.09, [-0.12, 1.62, 4.35], [-0.14, 1.24, 0], 'g'], [tC, [-0.2, 1.58, 4.1], [-0.15, 1.24, 0], 'r']]);
    const corto = ya ? tramo(a, 0.7, 0.8) : 0, ch = corto * (Math.sin(s * 47) > 0.2 ? 1 : 0), helada = { t: 3 + 0.0 * s, abre: 1.3 - 0.5 * ch, ojoG: 1.15, pup: 0.42 + 0.3 * ch, cejaA: 1.5, cejaT: -0.3, biz: 0.9 * corto, bw: 0.1, bu: 0.0, bd: 0.012 * corto, bc: -0.012, bo: 0.012 * corto, bt: 0, sonrisa: a - 0.1, humea: tramo(a, 0.15, 0.6), luces: corto ? ch : 1, mono: 1.1 * Math.exp(-Math.max(0, a) * 3.5) * pal(a, 13), monoz: 0.25 * corto * Math.sin(s * 31), cab: [-0.07 * Math.exp(-Math.max(0, a) * 5), 0.02 * Math.sin(s * 60) * corto, 0.05 * Math.sin(Math.max(0, a) * 34) * Math.exp(-Math.max(0, a) * 4) + 0.1 * corto * Math.sin(s * 19)], cuello: 0.16 * Math.exp(-Math.max(0, a) * 6), lado: 0, mi: [0.78, 1.26 - 0.2 * tramo(a, 0.1, 0.5), 0.3], md: [-0.78, 1.26 - 0.2 * tramo(a, 0.1, 0.5), 0.3], di: [0.5, 0.8, 0.2], dd: [-0.5, 0.8, 0.2] };
    MAQ(t, s, W, X, F, K, Q, C, sacude(s, [[TN, 0.16], [TN + 0.75, 0.03]]), { cae: ya ? a : 0, rojo: ya ? tramo(a, 0.1, 0.2) : 0, pose: ya ? helada : null });
    if (ya) { [['oi', 1], ['od', -1]].forEach(([q, k]) => { const P = Q.ROB.punto(q); [0.12, 0.36, 0.6, 0.84, 1.08, 1.32, 1.56, 1.8].forEach(d => F.humo(s, TN + d, [P[0], P[1] + 0.05, P[2]], 0.42, 5, [0.5 * k, 0.9], 0.75)); }); if (corto) [0.72, 0.95, 1.2, 1.5, 1.8].forEach((d, i) => F.chispas(s, TN + d, [(i % 2 ? 0.3 : -0.3), 1.9 + 0.1 * i, 0.3], 0.8, 12)); }
    if (s > TN - 0.16) { const g = Math.exp(-Math.max(0, a - 0.5) * 3); Q.senor(Object.assign({}, a < 0.95 ? CHILLA : { abre: 0.9, enf: 0.5, cejaT: 0.8, bw: 0.2, bu: 0.02, bd: 0.05, bt: 0.9, bc: -0.04 }, { x: -0.46, y: -0.47 - 1.2 * (1 - sube), z: 1.25, esc: 1, bd: (a < 0.95 ? 0.4 + 0.06 * Math.sin(s * 40) : 0.05), cab: [-0.16 * g, 0.42, 0.05 * Math.sin(s * 31) * g], lado: -0.05, incl: 0.06, movil: 1, movilG: PI + 0.5, mi: [0.44, 1.26 + 0.012 * Math.sin(s * 50) * g, 0.36], di: [-0.1, 1, 0.1], pi: [-0.8, 0, -0.6], fi: 0.5, ci: [1, -0.7, 0], md: [-0.4, 1.5 + 0.06 * Math.sin(s * 23), 0.12], dd: [0.1, 1, 0], pd: [0, 0, 1], fd: 1, cd: [-1, -0.4, 0] })); }
    caeR('una', [['¡UNA', ROJOV, 0.8], ['PERSONA!', ROJOV, 1.0]], s, TN, { px: 540, py: 1436, d: 2.05, ancho: 800, rz: -0.03 }); [-1, 1].forEach(k => F.humo(s, TN, [0.5 * k - 0.14, 0.62, 1.7, 1], 0.5, 11)); F.chispas(s, TN, [-0.14, 0.85, 1.8], 1.0, 22);
  } else {   // ——— la pancarta
    const a = s - tC, t1 = M[3], t2 = M[4]; Q.luz({ fondo: 0xff9a4a }); X.sombra(3, 0, 1, 0); borra(24 * pico(s, tC, 0.09), 0); camara(W, via(s, [[tC, [0.35, 1.3, 4.0], [0, 1.3, 0]], [t1 - 0.05, [0.05, 1.45, 4.3], [0, 1.42, 0], 'r'], [t1 + 0.12, [0, 1.62, 5.15], [0, 1.64, 0], 'g'], [D + 0.3, [-0.12, 1.62, 4.95], [0, 1.66, 0], 'r']]), sacude(s, [[t1, 0.07], [t2, 0.1]])); Q.plato('a', { pared: 0xff9b45, s1: '#fff0d8', s2: '#ffd9a8', zocalo: 0x12a8a0 });
    const u1 = golpeL(s, t1), u2 = golpeL(s, t2), alza = s >= t1 - 0.12, bote = 0.03 * Math.sin(s * 9), yP = 2.0 + bote;
    Q.senor(Object.assign({}, CONTENTO, { x: 0, z: 0, esc: 1.0, bd: 0.07 + 0.13 * pal(s, 13), cejaT: 0.35, y: 0.05 * Math.max(0, Math.sin(s * 9)) * (alza ? 1 : 0), cab: [alza ? -0.05 : 0.05, 0.12 * Math.sin(s * 3), 0.05 * Math.sin(s * 5)], ti: [0.13, 0, 0.05, 0], td: [-0.13, 0, 0.05, 0] }, alza ? { md: [-0.42, 1.5 + bote, 0.3], dd: [0.3, 1, 0], pd: [0.4, 0, 0.8], fd: 0.85, cd: [-1, -0.3, 0.2], mi: [0.42, 1.5 + bote, 0.3], di: [-0.3, 1, 0], pi: [-0.4, 0, 0.8], fi: 0.85, ci: [1, -0.3, 0.2] } : { mi: [0.4, 1.62 + 0.04 * Math.sin(s * 17), 0.35], di: [0, 1, 0.1], pi: [-0.3, 0, 1], fi: 0.75, ci: [1, -0.6, 0], md: [-0.4, 0.98, 0.18], dd: [0.6, -0.6, 0.2], pd: [0, 0, -1], fd: 0.6 }));
    if (alza) { [-1, 1].forEach(k => X.pon(PALO[k > 0 ? 1 : 0], { x: k * 0.42, y: 1.7 + bote, z: 0.33 })); Q.letrero('q1', [['QUIERO HABLAR', 236]], { x: 0, y: yP + 0.35, z: 0.42, esc: Math.max(0.001, u1), rz: -0.02 + 0.01 * Math.sin(s * 7) }, { w: 1.9, h: 0.44, borde: '#e0122f' }); if (u2 > 0) Q.letrero('q2', [['CON UNA PERSONA', 212, '#e0122f']], { x: 0, y: yP - 0.08, z: 0.46, esc: Math.max(0.001, u2), rz: 0.015 }, { w: 1.9, h: 0.44, borde: '#e0122f', fondo: '#fff3c4' }); }
    const asoma = suave(tramo(s, t1 + 0.1, t1 + 0.35)); if (asoma > 0) Q.robot({ t: s, x: 1.75 - 0.72 * asoma, y: -0.3, z: -1.2, esc: 1.05, ry: -0.35, lado: 0.14, abre: 1.2, ojoG: 1.1, pup: 0.7, mx: -0.7, my: 0.3, cejaA: 1.2, cejaT: -0.8, bw: 0.09, bu: 0.004, bd: 0.012, bc: -0.03, bo: 0.008, bt: 0, tubos: 0, mi: [0.4, 1.1, 0.4], md: [-0.35, 1.2, 0.42], dd: [0.7, 0.7, 0], di: [-0.7, 0.7, 0], fi: 0.2, fd: 0.2 });
  }
};

// 1 · La rayuela: 1, 2, almohadilla… y al principio otra vez. Y el sello
const E1 = function (t, s, e, W, X, F, K, Q) {
  const M = e.seg[0].marcas, D = e.fin - e.ini - 0.3, tC = M[2] - 0.12; borra(0, 0);
  if (s < tC) {
    const KEY = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'], P = (i) => [-1.28 + 1.28 * (i % 3), 0.42, -1.95 + 1.28 * Math.floor(i / 3)], RUTA = [0, 1, 11, 0, 1, 11, 0], pas = [0.3, 0.36, 0.5, 0.26, 0.3, 0.5, 0.4]; borra(22 * pico(s, 0, 0.07), 0); Q.luz({ fondo: 0x3a2f8a, suelo: 0x3f35a0, hemi: 0.95 }); X.sombra(5.5, 0, 0, 0); camara(W, via(s, [[0, [0.55, 5.0, 6.9], [0.03, 0.78, -0.2]], [tC, [-0.4, 5.7, 6.5], [0, 0.72, -0.2], 'r']]), [0, 0]);
    let i = 0, t0 = 0.05; while (i < RUTA.length - 2 && s >= t0 + pas[i]) { t0 += pas[i]; i++; } const u = tramo(s, t0 + 0.05, t0 + pas[i]), A = P(RUTA[i]), B = P(RUTA[i + 1]), lejos = RUTA[i] === 11 ? 1 : 0, h = lejos ? 1.7 : 0.75, x = A[0] + (B[0] - A[0]) * u, z = A[2] + (B[2] - A[2]) * u, y = A[1] + 4 * h * u * (1 - u), dir = Math.atan2(B[0] - A[0], B[2] - A[2]); let tk = 0.05; const G = {}; RUTA.forEach((r, j) => { const q = s - tk; if (q >= -0.02 && q < 0.42) G[r] = Math.max(G[r] || 0, 1 - q / 0.42); tk += pas[j] || 0; });
    KEY.forEach((k, j) => { const p = P(j), g = G[j] || 0; Q.tecla(k, { x: p[0], y: 0, z: p[2], esc: 1.14, hunde: g, col: g > 0.05 ? (j === 11 ? 0xff5a4f : 0x5dffb0) : null }); }); 
    Q.senor(Object.assign({}, lejos && u > 0 ? Object.assign({}, SUSTO, { bd: 0.3, bw: 0.24 }) : { abre: 1, enf: 0.3, cejaT: 0.5, bw: 0.2, bu: 0.02, bd: 0.1, bt: 0.6, bc: 0 }, { x, y: y - 0.02, z, esc: 0.8, ry: lejos ? 6.283 * u * 2 + 0.3 : dir * 0.6, rx: lejos ? -0.5 * Math.sin(PI * u) : 0, aplasta: 1 - 0.22 * Math.exp(-Math.max(0, s - t0) * 16), cab: [-0.4, 0, 0], movil: 1, mi: [0.42, 1.3, 0.2], di: [0.1, 1, 0], pi: [-1, 0, 0], fi: 0.6, md: [-0.62, 1.15 + 0.35 * Math.sin(PI * u), 0], dd: [-0.6, 0.6, 0], pd: [0, 0, 1], ti: [0.15, 0.24 * Math.sin(PI * u), 0.22 * Math.sin(PI * u), -0.3], td: [-0.15, 0.14 * Math.sin(PI * u), -0.24 * Math.sin(PI * u), 0.4] }));
    Q.robot(PARLA(s, { x: 1.72, y: -1.85, z: -3.5, esc: 1.66, my: -0.35, mx: -0.6 + 0.3 * (x / 1.3), bd: 0.05 + 0.07 * pal(s, 14), incl: 0.06, ry: -0.12, cab: [0.16, -0.14 + 0.1 * (x / 1.3), 0.06 * Math.sin(s * 7)], tubos: 0, mi: [0.72, 1.15 + 0.08 * Math.sin(s * 9), 0.62], md: [-0.72, 1.15 - 0.08 * Math.sin(s * 9), 0.62], di: [0.1, 0.5, 1], dd: [-0.1, 0.5, 1], pi: [0, -1, 0.3], pd: [0, -1, 0.3], fi: 0.15, fd: 0.15 })); tk = 0.05; RUTA.forEach((r, j) => { const p = P(r); if (r === 11) F.golpe(j % 3, s, tk + 0.02, [p[0], 0.75, p[2]], 0.55); else F.humo(s, tk, [p[0], 0.42, p[2], 1], 0.45, 8); tk += pas[j] || 0; });
  } else {   // ——— el sello
    const a = s - M[2], ya = a >= 0; borra(22 * pico(s, tC, 0.08), 0); const C = via(s, [[tC, [0.25, 1.6, 3.7], [0, 1.45, 0]], [M[2], [0, 1.55, 3.25], [0, 1.4, 0], 'r'], [M[2] + 0.12, [0, 1.58, 3.95], [0, 1.36, 0], 'g'], [D + 0.3, [-0.12, 1.55, 3.55], [0, 1.38, 0], 'r']]); Q.luz(); X.sombra(3, 0, 1.2, 0); camara(W, C, sacude(s, [[M[2], 0.14], [M[3] + 0.02, 0.07]])); Q.cuadro({ t: s, z: -1.9, rojo: ya ? 1 : 0 });
    Q.robot(ya ? { t: s, abre: 1.15, ojoG: 1.1, pup: 0.7, biz: 1.1, my: -0.55, cejaA: 1.1, cejaT: -0.7, bw: 0.1, bu: 0.01, bd: 0.02, bc: -0.03, bt: 0, humea: 0.5, mono: 0.8 * Math.exp(-a * 4) * pal(a, 14), cab: [0.1 * Math.exp(-a * 5), 0.03 * Math.sin(s * 5), 0.05 * Math.sin(a * 26) * Math.exp(-a * 4)], aplasta: 1 - 0.1 * Math.exp(-a * 9), mi: [0.78, 1.0, 0.35], md: [-0.78, 1.0, 0.35], di: [0.6, 0.6, 0.4], dd: [-0.6, 0.6, 0.4] } : PARLA(s, { mi: [0.5, 1.6, 0.5], di: [0, 1, 0.1] }));
    const g1 = golpeL(s, M[2]), g2 = golpeL(s, M[3] + 0.02); if (g1 > 0) Q.letrero('pro', [['PROHIBIDO', 250, '#ffffff']], { x: 0, y: 1.02, z: 0.86, esc: Math.max(0.001, g1 * 0.86), rz: -0.07, rx: -0.05 }, { w: 1.34, h: 0.36, fondo: '#e0122f', borde: '#7a0616' }); if (g2 > 0) Q.letrero('solo', [['ATENDERTE SOLO', 176], ['CON UN ROBOT', 176, '#e0122f']], { x: 0, y: 0.62, z: 0.88, esc: Math.max(0.001, g2 * 0.86), rz: 0.02, rx: -0.05 }, { w: 1.34, h: 0.46, borde: '#7a0616' }); F.chispas(s, M[2], [0, 1.05, 1.0], 1.1, 22); [-1, 1].forEach(k => F.humo(s, M[2], [0.55 * k, 1.0, 0.8], 0.55, 11));
  }
};

// 2 · Luz, gas, agua, tren y avión: saltan uno a uno
const E2 = function (t, s, e, W, X, F, K, Q) {
  const M = e.seg[0].marcas.map((x, i) => i ? x : Math.min(x, 0.1)), D = e.fin - e.ini - 0.3, PO = [[-0.74, 1.98], [0, 2.06], [0.74, 1.98], [-0.48, 0.98], [0.4, 0.98]], ES = [0.72, 0.72, 0.7, 0.8, 0.72], tF = M[4] + 0.3; borra(20 * pico(s, 0, 0.06), 0); Q.luz({ fondo: 0x2a5fe0, suelo: 0x2450c4, sol: 1.3 }); X.sombra(3.2, 0, 1.2, 0); camara(W, via(s, [[0, [0.3, 1.5, 4.3], [-0.1, 1.55, 0]], [M[4], [-0.1, 1.45, 4.75], [0, 1.44, 0], 'r'], [tF + 0.1, [0, 1.45, 5.15], [0, 1.4, 0], 'g'], [D + 0.3, [0.05, 1.45, 4.85], [0, 1.4, 0], 'r']]), sacude(s, M.map(x => [x, 0.05]))); Q.rayos('az', '#2a5fe0', '#3f78f5', { z: -4, y: 1.45, rz: s * 0.35 });
  PO.forEach(([x, y], i) => { const r = s - M[i] + 0.04; if (r < 0) return; const u = muelle(r, 8, 22), sal = s > tF ? 0.16 * Math.abs(Math.sin((s - tF) * 8 - i * 0.5)) : 0; Q.icono(i, Object.assign({ x, y: y - 1.1 * (1 - u) + sal, z: 0.05 * i, esc: ES[i] * Math.min(1, 0.25 + r * 7), aplasta: 1 + 0.2 * Math.exp(-r * 8) * Math.cos(r * 24), lado: 0.12 * Math.sin(r * 9) * Math.exp(-r * 2) + 0.04 * Math.sin(s * 4 + i), ry: 0.2 * Math.sin(s * 2.2 + i) }, s > tF ? { feliz: i % 2, abre: 1.05, cejaA: 0.8, bw: 0.1, bu: 0.004, bd: 0.075, bc: 0.03, bt: 0.45, bl: 0.4, rubor: 0.9 } : r < 0.5 ? { abre: 1.2, ojoG: 1.12, pup: 0.7, cejaA: 1.2, bw: 0.045, bu: 0.02, bd: 0.045, rubor: 0.6 } : { abre: 1.0, cejaA: 0.4, bw: 0.085, bu: 0.002, bd: 0.035, bc: 0.03, bt: 0.5, rubor: 0.7, mx: 0.4 * Math.sin(s * 3 + i) })); F.chispas(s, M[i] - 0.02, [x, y, 0.4], 0.9, 14); X.halo({ x, y, z: -0.6, esc: 2.2, op: 0.7 * Math.exp(-Math.max(0, r) * 4), color: [0xffd84a, 0xff9a4a, 0x7fd8ff, 0xffffff, 0xbfffe8][i] }); });
};

// 3 · La frase, como un rayo, abre la puerta: una PERSONA
const E3 = function (t, s, e, W, X, F, K, Q) {
  const M = e.seg[0].marcas, D = e.fin - e.ini - 0.3, tA = Math.max(0.16, M[0] - 0.03), a = s - tA, ya = a >= 0, ab = ya ? muelle(a, 7, 15) : 0, t3 = M[1]; borra(18 * pico(s, 0, 0.06), 0); Q.luz({ fondo: 0x7a3bc8, hemi: 0.7 + 0.25 * Math.min(1, ab), sol: 1.1 + 0.3 * Math.min(1, ab) }); X.sombra(3.2, 0, 1, 0); camara(W, via(s, [[0, [0.2, 1.4, 5.0], [0, 1.3, 0]], [tA, [0.1, 1.4, 4.7], [0, 1.3, 0], 'r'], [tA + 0.12, [0, 1.42, 5.5], [0, 1.32, 0], 'g'], [t3, [0, 1.4, 4.9], [0, 1.24, 0], 'r'], [t3 + 0.12, [0, 1.42, 5.2], [0, 1.22, 0], 'g'], [D + 0.3, [0, 1.4, 4.75], [0, 1.2, 0], 'r']]), sacude(s, [[tA, 0.13], [t3, 0.09]])); Q.plato('mo', { pared: 0x8a4bd8, s1: '#e8dcff', s2: '#cdb8ff', dib: 'gota', zocalo: 0xffc233 });
  Q.puerta({ x: 0, z: -1.15, abre: Math.min(1.1, ab), esc: 1.14, luz: Math.min(1, ab) }); if (s < tA + 0.14) Q.relampago([-1.5, -0.2, 2.2], [0.55, 1.35, -0.95], 0, tramo(s, 0.0, tA), s, 0.075);
  if (ya) { const p = suave(tramo(a, 0.02, 0.5)); X.halo({ x: 0, y: 1.6, z: -0.9, esc: 6, op: 0.5 * Math.min(1, ab), color: 0xffe08a }); Q.persona(Object.assign({}, CONTENTO, { x: -0.12, y: 0.06 * pal(a, 7) * (1 - tramo(a, 0.5, 0.6)), z: -1.0 + 1.2 * p, esc: 1.16, aplasta: 1 + 0.06 * Math.sin(a * 16) * Math.exp(-a * 3), bd: 0.1 + 0.08 * pal(s, 9), abre: 1.02 * K.parpadea(s, 0.8), guina: 0, cab: [0.02, 0.08 * Math.sin(s * 3), 0.07 * Math.sin(s * 4)], lado: 0.03 * Math.sin(s * 4), cafe: 1, mi: [0.4, 0.98, 0.32], di: [-0.4, 0.4, 0.8], pi: [-1, 0, 0.1], fi: 0.75, md: [-0.5 + 0.1 * Math.sin(s * 13), 1.52, 0.22], dd: [-0.25 + 0.5 * Math.sin(s * 13), 1, 0], pd: [0, 0, 1], fd: 0 })); F.confeti(s, tA, [0, 1.6, -0.6], 1.5, 60, 2); F.chispas(s, tA, [0, 1.5, -0.2], 1.6, 26); }
  if (s > t3 - 0.15) { const u = rebote(tramo(s, t3 - 0.1, t3 + 0.16)), r = s - t3; Q.crono({ x: 0.68, y: 0.7 * u - 0.35 * (1 - u), z: 0.95, esc: 0.52 * Math.max(0.01, u), ry: -0.25, rz: 0.12 * Math.sin(r * 30) * Math.exp(-r * 4) + 0.02 * Math.sin(s * 22), seg: 180 - Math.max(0, r) * 7 }); }
  caeR('men', [['MENOS DE', ORO_, 0.62], ['3 MINUTOS', ORO_, 1]], s, t3 + 0.12, { px: 500, py: 1420, d: 2.6, ancho: 860, rz: -0.025 });
};

// 4 · Cien llamadas: noventa y cinco se encienden
const E4 = function (t, s, e, W, X, F, K, Q) {
  const M = e.seg[0].marcas, D = e.fin - e.ini - 0.3, t0 = Math.max(0.15, M[0] - 0.25), t9 = M[1] + 0.28, n = (i) => t0 + (t9 - t0) * Math.pow(i / 95, 0.85); borra(18 * pico(s, 0, 0.06), 0); Q.luz({ fondo: 0x12606e }); X.sombra(3.4, 0, 1.2, 0); camara(W, via(s, [[0, [-0.4, 1.9, 4.4], [-0.1, 1.84, 0]], [t9, [0.1, 1.75, 4.9], [0, 1.74, 0], 'r'], [t9 + 0.12, [0, 1.7, 5.4], [0, 1.63, 0], 'g'], [D + 0.3, [0, 1.72, 5.1], [0, 1.7, 0], 'r']]), sacude(s, [[t9, 0.1]])); Q.cuadro({ t: s, z: -2.2 });
  Q.panel({ x: 0, y: 1.82, z: 0, esc: 0.84, ry: 0.04 * Math.sin(s * 1.5), luz: (i) => i < 95 ? (s >= n(i) ? 1 + 0.6 * Math.exp(-(s - n(i)) * 7) : 0) : (s > t9 ? -(0.45 + 0.55 * Math.max(0, Math.sin(s * 9 + i))) : 0) });
  const bo = 0.04 * pal(s, 8); Q.persona(Object.assign({}, CONTENTO, { x: -0.94, y: -0.3 + bo, z: 0.62, esc: 1.0, ry: 0.5, bd: 0.12, mi: [0.5, 1.3 + 0.03 * Math.sin(s * 20), 0.3], di: [0.5, 0.8, -0.2], pi: [0, 0, 1], fi: s > t9 ? 0.95 : 0.1, md: [-0.32, 0.9, 0.2], mx: 0.4 })); Q.robot({ t: s, x: 1.1, y: -0.64, z: 0.55, esc: 0.9, ry: -0.55, tubos: 0, abre: 0.62, enf: 0.5, cejaT: 0.7, mx: -0.6, my: 0.3, bw: 0.1, bu: 0.004, bd: 0.006, bc: -0.045, bt: 0, cab: [0.04, 0, -0.06], mi: [-0.24, 0.86, 0.5], md: [0.24, 0.78, 0.52], di: [-1, 0.2, 0.1], dd: [1, 0.2, 0.1], pi: [0, 0, -1], pd: [0, 0, -1], fi: 0.6, fd: 0.6, ci: [1, -0.5, 0.2], cd: [-1, -0.5, 0.2] });
  caeR('n95', [['95', ORO_, 1]], s, t9, { px: 540, py: 1352, d: 2.7, ancho: 330, rz: -0.02 });
};

// 5 · El recibo disimula… hasta que se ve lo que cobra de más. Cinco días
const E5 = function (t, s, e, W, X, F, K, Q) {
  const M = e.seg[0].marcas, D = e.fin - e.ini - 0.3, tM = M[0] + 0.05, tD = M[1], a = s - tM, ya = a >= 0, b = s - tD, cal = suave(tramo(s, tD - 0.16, tD + 0.06)); borra(18 * pico(s, 0, 0.06) + 14 * pico(s, tD - 0.06, 0.08), 0); Q.luz({ fondo: 0x7a4bd6 }); X.sombra(3, 0, 1, 0);
  camara(W, via(s, [[0, [0.35, 1.25, 4.2], [0.05, 1.05, 0]], [tM - 0.05, [0.1, 1.2, 3.9], [0, 1.02, 0], 'r'], [tM + 0.12, [0.02, 1.02, 3.0], [0, 0.86, 0], 'g'], [tD - 0.16, [-0.05, 1.02, 2.85], [0, 0.86, 0], 'r'], [tD + 0.06, [0.1, 1.4, 4.9], [0.06, 1.22, 0]], [D + 0.3, [0, 1.38, 4.55], [0.06, 1.2, 0], 'r']]), sacude(s, [[tM, 0.08], [tD + 0.1, 0.09]])); Q.plato('mo', { pared: 0x8a4bd8, s1: '#e8dcff', s2: '#cdb8ff', dib: 'gota', zocalo: 0xffc233 });
  const tapa = 1 - tramo(a, 0, 0.1), x = -0.42 * cal; Q.recibo(Object.assign({ x, y: 0.03 * pal(s, ya ? 0 : 7), z: 0, esc: 1.12, curva: 0.35, ola: ya ? 0.9 * Math.exp(-a * 2) + 0.25 : 0.3, olaF: s * 9, lado: ya ? 0.07 * Math.sin(a * 24) * Math.exp(-a * 4) : 0.05 * Math.sin(s * 5), incl: 0, mi: tapa > 0.5 ? [0.2, 0.42, 0.24] : [0.68, 1.12 + 0.03 * Math.sin(s * 19), 0.12], md: tapa > 0.5 ? [-0.2, 0.36, 0.26] : [-0.68, 1.12 - 0.03 * Math.sin(s * 19), 0.12], di: tapa > 0.5 ? [-1, 0.1, 0] : [0.2, 1, 0], dd: tapa > 0.5 ? [1, 0.1, 0] : [-0.2, 1, 0], pi: tapa > 0.5 ? [0, 0, -1] : [0, 0, 1], pd: tapa > 0.5 ? [0, 0, -1] : [0, 0, 1], fi: 0.05, fd: 0.05, aplasta: 1 + 0.07 * Math.exp(-Math.max(0, a) * 8) * Math.sin(Math.max(0, a) * 26) }, ya ? (b > 0.3 ? { abre: 0.9, my: -0.5, mx: 0.5, cejaA: 1, cejaT: -0.9, bw: 0.09, bu: 0.004, bd: 0.01, bc: -0.045, bt: 0, rubor: 0.9 } : { abre: 1.25, ojoG: 1.14, pup: 0.5, cejaA: 1.4, bw: 0.1, bu: 0.012, bd: 0.05, bt: 0.55, bb: 0.4, bo: 0.007, rubor: 0.8 }) : { abre: 0.9, mx: 0.85 * Math.sin(s * 3.4), my: 0.4, cejaA: 0.9, bw: 0.035, bu: 0.018, bd: 0.022, rubor: 0.5 }));
  if (ya) { const P = Q.REC().punto([0.4, 1.28, 0.06]), P2 = Q.REC().punto([-0.42, 1.25, 0.06]); [[P, 1], [P2, -1]].forEach(([p, k], j) => K.chorro(K.AGU, s, tM, D, { P: p, V: [0.7 * k, 1.1, 0.4], aV: [0.4, 0.4, 0.2], g: 4.5, n: 7, dura: 0.7, esc: 1.5, sem: j })); F.chispas(s, tM, P, 0.8, 12); } else { [0.15, 0.55].forEach((d, i) => { const r = s - d; if (r > 0 && r < 0.9) X.pon(NOTA[i], { x: 0.3 + 0.3 * r + 0.04 * Math.sin(r * 14), y: 1.45 + 0.55 * r, z: 0.35, esc: 0.17 * Math.min(1, r * 6) * (1 - tramo(r, 0.7, 0.9)), rz: 0.25 * Math.sin(r * 9) }); }); }
  if (s > tD - 0.16) { const paso = 0.17, k = Math.min(4, Math.max(0, Math.floor((b - 0.05) / paso))), u = k < 4 ? cl(((b - 0.05) % paso) / paso) : 0, H = (n) => ['DÍA', String(n + 1), '', '#e0122f']; X.calendario({ x: 0.57, y: 1.86 + 0.03 * Math.sin(s * 8), z: 0.35, esc: 0.66 * cal * (k === 4 ? 1 + 0.12 * Math.exp(-(b - 0.05 - 4 * paso) * 8) : 1), ry: -0.12, rz: 0.04 * Math.sin(s * 9), abajo: H(Math.min(4, k + (b > 0.05 && k < 4 ? 1 : 0))), hoja: b > 0.05 && k < 4 ? H(k) : null, a: suave(u) }); }
  caeR('d5', [['5 DÍAS', ORO_, 1]], s, tD + 0.1, { px: 540, py: 1385, d: 2.8, ancho: 800, rz: -0.03 });
};

// 6 · Las tijeras van a por el cable… y una persona las para
const E6 = function (t, s, e, W, X, F, K, Q) {
  const M = e.seg[0].marcas, D = e.fin - e.ini - 0.3, tP = M[0] + 0.02, tT = M[1] + 0.02, a = s - tP, ya = a >= 0, baja = suave(tramo(s, 0.1, tP)); borra(18 * pico(s, 0, 0.06), 0); Q.luz({ fondo: 0xffc233 }); X.sombra(3.2, 0, 1.2, 0);
  camara(W, via(s, [[0, [-0.3, 1.8, 4.7], [0, 1.84, 0]], [tP - 0.04, [0, 1.72, 4.3], [0, 1.76, 0], 'r'], [tP + 0.1, [0.05, 1.75, 4.95], [0, 1.74, 0], 'g'], [tT, [0.05, 1.74, 4.7], [0, 1.74, 0], 'r'], [tT + 0.1, [0, 1.74, 5.05], [0, 1.72, 0], 'g'], [D + 0.3, [-0.1, 1.74, 4.75], [0, 1.74, 0], 'r']]), sacude(s, [[tP, 0.14], [tT, 0.1]])); Q.plato('d', { pared: 0xffc93f, s1: '#fff4d0', s2: '#ffe49a', dib: 'raya', zocalo: 0x2f6df2 });
  const tem = ya ? 0.012 * Math.exp(-a * 3) * Math.sin(s * 60) : 0.014 * Math.sin(s * 47) * baja, yB = 1.28 + tem; Q.enchufe({ x: -0.98, y: 1.02, z: 0.05, ry: 0.65, esc: 0.8 }); Q.cable(0, (u, o) => o.set(-0.93 + 1.64 * u, 1.02 + (yB - 0.44 - 1.02) * u - 0.2 * Math.sin(PI * u) + tem * Math.sin(u * 40), 0.12 * Math.sin(PI * u)), 0.05);
  Q.icono(0, Object.assign({ x: 0.74, y: yB, z: 0.05, esc: 0.8, lado: ya ? 0.06 * Math.sin(s * 5) : 0.05 * Math.sin(s * 41), ry: -0.25 }, ya && a > 0.35 ? { feliz: a < 1.4 ? 1 : 0, abre: 1, cejaA: 0.8, bw: 0.1, bu: 0.004, bd: 0.08, bc: 0.035, bt: 0.45, bl: 0.4, rubor: 1 } : { abre: 1.3, ojoG: 1.2, pup: 0.45, mx: -0.7, my: 0.35, cejaA: 1.5, cejaT: -0.5, bw: 0.085, bu: 0.02, bd: 0.09, bt: 0.22, bl: 0.4, rubor: 0.5 })); X.halo({ x: 0.74, y: yB + 0.1, z: -0.35, esc: ya ? 3.2 : 1.8 + 0.8 * Math.sin(s * 33), op: ya ? 0.75 : 0.35, color: 0xfff0a0 });
  const chas = ya ? 0.62 + 0.14 * Math.exp(-a * 6) * Math.cos(a * 34) : 0.5 + 0.5 * Math.cos(s * 13), yT = ya ? 1.98 + 0.3 * sale(tramo(a, 0, 0.14)) + 0.03 * Math.sin(s * 6) : 2.5 - 0.4 * baja; Q.tijeras(Object.assign({ x: -0.16, y: yT, z: 0.16, esc: 1.0, rz: ya ? 0.12 * Math.sin(a * 22) * Math.exp(-a * 4) - 0.05 : 0.04 * Math.sin(s * 9), abre: chas }, ya ? (a < 0.5 ? { abre2: 0, ojoG: 1.2, pup: 0.4, cejaA: 1.2, cejaT: -0.4, bw: 0.06, bu: 0.02, bd: 0.055, bt: 0.2, biz: 0.7 } : { cejaT: -0.9, cejaA: 0.8, my: -0.3, bw: 0.075, bu: 0.003, bd: 0.005, bc: -0.035 }) : { cejaT: 1.1, enf: 0.6, my: -0.6, bw: 0.1, bu: 0.004, bd: 0.05, bc: 0.03, bt: 0.9 }));
  if (s > tP - 0.14) { const u = sale(tramo(s, tP - 0.14, tP)), re = ya ? 0.03 * Math.exp(-a * 7) * Math.sin(a * 40) : 0; Q.alto({ S: [-1.9, 0.1, 2.0], H: [-1.5 + 1.2 * u + re, 0.95 + 0.42 * u, 0.62 - 0.12 * u], codo: [0.2, -1, 0.2], dedos: [0.45, 1, 0.05], palma: [0.5, 0.2, 0.4], puno: 0, L: 2.3, k: 1.75 }); } F.golpe(1, s, tP, [-0.12, 1.62, 0.75], 0.5); F.chispas(s, tP, [-0.12, 1.6, 0.7], 1.2, 20);
  const g = golpeL(s, tT); if (g > 0) Q.letrero('tram', [['EN TRÁMITE', 250, '#ffffff']], { x: 0.0, y: 1.15, z: 1.9, esc: Math.max(0.001, g * 0.72), rz: -0.05 + 0.02 * Math.sin(s * 5) }, { w: 1.5, h: 0.4, fondo: '#0f9d58', borde: '#064a2a' }); F.chispas(s, tT, [0, 1.15, 2.0], 0.8, 18);
};

// 7 · El móvil y el banco asoman, silban y se esconden
const E7 = function (t, s, e, W, X, F, K, Q) {
  const M = e.seg[0].marcas, D = e.fin - e.ini - 0.3, t1 = Math.min(M[1] - 0.06, 0.3), t2 = M[2] - 0.06, tN = M[3], tE = D - 0.32; borra(18 * pico(s, 0, 0.06), 0); const ab = 0.1 + 0.7 * suave(tramo(s, 0.02, 0.5)) - 0.98 * suave(tramo(s, tE, tE + 0.24)); Q.luz({ fondo: 0x6a1040, suelo: 0x8a2a5a }); X.sombra(3.2, 0, 1, 0);
  camara(W, via(s, [[0, [0.2, 1.5, 4.6], [0, 1.3, 0]], [t2, [-0.1, 1.42, 4.9], [0, 1.24, 0], 'r'], [tN, [0, 1.4, 4.7], [0, 1.2, 0], 'r'], [tN + 0.12, [0, 1.42, 5.05], [0, 1.2, 0], 'g'], [D + 0.3, [0, 1.4, 4.85], [0, 1.2, 0], 'r']]), sacude(s, [[tN, 0.06], [tE + 0.2, 0.07]])); Q.rayos('ro', '#e8488a', '#f56aa4', { z: -4, y: 1.4 }); Q.cortina({ abre: Math.max(0, ab), z: 0.55, t: s, mueve: s < 0.35 || s > tE ? 1 : 0.15 });
  const u1 = muelle(s - t1, 7, 16) * (1 - tramo(s, tE - 0.1, tE + 0.12)), u2 = muelle(s - t2, 7, 16) * (1 - tramo(s, tE - 0.06, tE + 0.16)), susto = s > tE - 0.34, sil = { bw: 0.035, bu: 0.02 + 0.008 * Math.sin(s * 21), bd: 0.024 + 0.008 * Math.sin(s * 21), bt: 0 }, pil = { abre: 1.28, ojoG: 1.14, pup: 0.5, cejaA: 1.3, bw: 0.07, bu: 0.02, bd: 0.05, bt: 0.3 };
  if (s > t1 - 0.1) Q.movilV(Object.assign({ x: -0.6 - 0.9 * (1 - u1), y: 0.03 * pal(s, 6), z: 0.0, esc: 0.98, lado: 0.07 * Math.sin(s * 4) + 0.3 * (1 - u1), cejaA: 0.9, mx: 0.75 * Math.sin(s * 2.6), my: 0.45, rubor: 0.6, mi: [0.62, 0.78, 0.22], md: [-0.62, 0.78, 0.22] }, susto ? pil : sil)); if (s > t2 - 0.1) Q.bancoV(Object.assign({ x: 0.58 + 1.1 * (1 - u2), y: 0.03 * pal(s + 0.2, 6), z: 0.0, esc: 0.86, lado: -0.05 * Math.sin(s * 4) - 0.3 * (1 - u2), cejaA: 0.9, mx: -0.75 * Math.sin(s * 2.3), my: 0.45 }, susto ? pil : sil));
  [[t1, -0.35, 1.55, 0], [t2, 0.55, 1.35, 1], [t1 + 0.75, -0.7, 1.7, 2], [t2 + 0.75, 0.3, 1.5, 3]].forEach(([d, x, y, i]) => { const r = s - d - 0.25; if (r > 0 && r < 1.1 && s < tE) X.pon(NOTA[i], { x: x + 0.05 * Math.sin(r * 12), y: y + 0.55 * r, z: 0.6, esc: 0.2 * Math.min(1, r * 6) * (1 - tramo(r, 0.85, 1.1)), rz: 0.25 * Math.sin(r * 9 + i) }); });
};

// 8 · La tabla para la captura; el señor y la persona asoman por detrás
const TABLA = function (t, s, W, X, F, K, Q, o) {
  Q.luz({ fondo: 0x12a8a0 }); X.sombra(3, 0, 1, 0); camara(W, [[0.1 * Math.sin(s * 0.9), 1.35, 4.2], [0, 1.3, 0]], [0, 0]); Q.plato('tq', { pared: 0x17b3aa, s1: '#dff7f2', s2: '#b8ece4', zocalo: 0xff8a4a }); const P = X.enPantalla(300, 690, 3.5), R = X.enPantalla(790, 700, 3.5), b = (f) => 0.012 * Math.sin(s * 5 + f), u = o && o.u != null ? o.u : 1;
  Q.senor(Object.assign({}, CONTENTO, { x: P[0], y: P[1] - 1.3 - 0.5 * (1 - u) + b(0), z: P[2], esc: 0.96, bd: 0.12, my: -0.4 + 0.3 * Math.sin(s * 1.7), mx: 0.4, abre: K.parpadea(s, 0.3), cab: [0.04, 0.1, 0.05 * Math.sin(s * 2)], mi: [0.4, 1.28, 0.32], di: [0, 0.5, 1], pi: [0, -1, 0.2], fi: 0.1, md: [-0.4, 1.28, 0.32], dd: [0, 0.5, 1], pd: [0, -1, 0.2], fd: 0.1 }));
  Q.persona(Object.assign({}, CONTENTO, { x: R[0], y: R[1] - 1.29 - 0.5 * (1 - u) + b(2), z: R[2], esc: 0.98, bd: 0.1, my: -0.35 + 0.3 * Math.sin(s * 1.4 + 1), mx: -0.4, abre: K.parpadea(s, 1.1), cab: [0.04, -0.1, -0.05 * Math.sin(s * 2)], mi: [0.4, 1.26, 0.32], di: [0, 0.5, 1], pi: [0, -1, 0.2], fi: 0.1, md: [-0.4, 1.26, 0.32], dd: [0, 0.5, 1], pd: [0, -1, 0.2], fd: 0.1 }));
};
const E8 = function (t, s, e, W, X, F, K, Q) { borra(18 * pico(s, 0, 0.06), 0); TABLA(t, s, W, X, F, K, Q, { u: rebote(tramo(s, 0.12, 0.45)) }); };

// 9 · La máquina, jubilada, riega su maceta… suena un teléfono y se le ilumina la cara: empalma con el principio
const E9 = function (t, s, e, W, X, F, K, Q) {
  const { D, tV, tR, tG } = FINAL(e); borra(0, 0); if (s < tV - 0.05) { TABLA(t, s + 3, W, X, F, K, Q, {}); return; }
  if (s < tG) {
    const a = s - tR, ya = a >= 0, va = suave(tramo(a, 0.45, 1.2)), sue = ya ? (Math.sin(a * 13) > -0.55 ? 1 : 0.15) : 0; borra(20 * pico(s, tV - 0.05, 0.07) + 26 * tramo(s, tG - 0.08, tG), 0); Q.luz({ fondo: 0xffe08a, sol: 1.5 }); X.sombra(3.2, 0, 1, 0); camara(W, via(s, [[tV - 0.05, [-0.4, 1.5, 5.3], [0, 1.22, 0]], [tR, [0.1, 1.45, 4.75], [0.02, 1.22, 0], 'r'], [tR + 0.12, [0.1, 1.5, 5.0], [0.05, 1.24, 0], 'g'], [tR + 0.5, [0.1, 1.5, 4.8], [0.1, 1.3, 0], 'r'], [tG, [0.1, 1.55, 3.0], [0.12, 1.5, 0]]]), sacude(s, ya ? [[tR, 0.05]] : [])); Q.plato('ja', { pared: 0xffd75a, s1: '#d8f0c0', s2: '#b8e0a0', dib: 'gota', zocalo: 0x3fae6a });
    Q.maceta({ x: -0.98, y: 0, z: 0.35, esc: 0.8, t: s }); const rx = -0.5, ry_ = 1.09 + 0.03 * Math.sin(s * 3);
    Q.robot(Object.assign({ t: s, x: 0.36 - 0.24 * va, y: 0, z: -0.05 + 0.3 * va, esc: 1, sombrero: a < 0.42 ? 1 : 0, mono: ya ? 0.7 * Math.exp(-Math.max(0, a - 0.42) * 4) * pal(a, 14) : 0, lado: ya ? 0 : 0.06 + 0.02 * Math.sin(s * 2), tubos: 0, luces: ya ? 1 : 0.2, md: ya ? [-0.55, 1.45 + 0.05 * Math.sin(s * 20), 0.45] : [rx - 0.02, ry_ + 0.02, 0.5], dd: ya ? [-0.2, 1, 0.2] : [-0.7, 0.3, 0.4], pd: ya ? [0.4, 0, 1] : [0, 0, 1], fd: ya ? 0 : 0.8, mi: ya ? [0.55, 1.45 - 0.05 * Math.sin(s * 20), 0.45] : [0.52, 0.62, 0.32], di: ya ? [0.2, 1, 0.2] : [-0.3, -0.5, 0.3], pi: ya ? [-0.4, 0, 1] : [0, 0, -1], fi: ya ? 0 : 0.6 }, !ya ? { feliz: 1, cejaA: 0.6, bw: 0.15, bc: 0.06, bu: 0.002, bd: 0.03, bt: 0.8, cab: [0.08, -0.18, 0.08 * Math.sin(s * 2)] } : a < 0.4 ? { abre: 1.25, ojoG: 1.12, pup: 0.55, cejaA: 1.3, bw: 0.07, bu: 0.02, bd: 0.05, mx: 0.8, cab: [0, 0.4 * Math.min(1, a * 8), -0.05] } : { abre: 1.2, ojoG: 1.16, pup: 1.25, cejaA: 1.2, bw: 0.19, bu: 0.01, bd: 0.12, bc: 0.06, bt: 0.55, bl: 0.4, cab: [0, 0.4 * (1 - va), 0.05 * Math.sin(s * 16)] }));
    if (!ya) { Q.regadera({ x: 0.36 + rx - 0.16, y: ry_ + 0.02, z: 0.52, rz: 0.42 + 0.06 * Math.sin(s * 3), esc: 0.95 }); K.chorro(K.AGU, s + 5, 0, 99, { P: [0.36 + rx - 0.16 - 0.56, ry_ + 0.0, 0.52], V: [-0.35, -0.2, -0.1], aV: [0.14, 0.1, 0.12], g: 6, n: 26, dura: 0.42, esc: 1.0, suelo: 0.5 }); } else if (a < 0.9) { X.pon(Q.regadera({}), { x: -0.3 - 0.7 * a, y: Math.max(0.16, 1.11 + 0.6 * a - 5 * a * a), z: 0.6, rz: 0.42 + 4 * Math.min(0.5, a), esc: 0.95 }); }
    if (ya && a >= 0.42) X.pon(PAMELA(), { x: 0.36 + 0.5 * (a - 0.42), y: 2.0 + 3.6 * (a - 0.42) - 3 * (a - 0.42) * (a - 0.42), z: -0.1, rz: -5 * (a - 0.42), rx: -2 * (a - 0.42) });
    Q.telefono({ x: 1.0, y: 0.0, z: 0.75, esc: 0.86, ry: -0.35, suena: sue, t: s }); if (ya) { X.halo({ x: 1.0, y: 0.4, z: 0.4, esc: 2.4, op: 0.6 * sue, color: 0xff8a8a }); [0, 0.45, 0.9].forEach(d => F.chispas(s, tR + d, [1.0, 0.75, 0.9], 0.9, 12)); if (a > 0.42) { const P = Q.ROB.punto('cab'); F.chispas(s, tR + 0.42, P, 1.4, 22); } }
  } else { const s0 = s - D; borra(26 * (1 - tramo(s, tG, tG + 0.12)), 0); MAQ(t, s0, W, X, F, K, Q, via(s, [[tG, [0.05, 1.56, 3.3], [0, 1.44, 0]], [D, ...CAM0, 'r']]), [0, 0], {}); }
};

// ——— utilería de la página ———
const EXTRA = `
const cl = (x) => Math.max(0, Math.min(1, x));
const PALO = [0, 1].map(() => { const X = W3.X, g = X.grupo(); X.pieza(g, new X.T.CylinderGeometry(0.028, 0.028, 1.5, 14), W3.Q.luce(0xb9773a, 0.14)); return g; });
const NOTA = [0, 1, 2, 3].map((i) => { const X = W3.X, T = X.T, g = X.grupo(), m = W3.Q.luce([0x1f2a44, 0x7a4bd6, 0xe0122f, 0x0a8f8c][i], 0.3); X.pieza(g, W3.K.gB, m, -0.2, -0.45, 0).scale.set(0.24, 0.18, 0.1); X.pieza(g, new T.CylinderGeometry(0.045, 0.045, 1.0, 10), m, 0.0, 0.05, 0); const b = X.pieza(g, new T.BoxGeometry(0.42, 0.12, 0.08), m, 0.19, 0.46, 0); b.rotation.z = -0.35; g.traverse(o => { if (o.isMesh) o.castShadow = false; }); return g; });
let PAM = null; const PAMELA = () => { if (PAM) return PAM; const X = W3.X, T = X.T, F = W3.F, g = X.grupo(), m = W3.Q.luce(0xf2cf84, 0.18, { roughness: 0.95, side: T.DoubleSide }), to = (p) => F.torno(p[0][1] > p[p.length - 1][1] ? p.slice().reverse() : p, 50); X.pieza(g, to([[0.3, 0.02], [0.72, -0.05], [0.8, -0.08], [0.72, -0.03], [0.32, 0.05]]), m); X.pieza(g, to([[0.36, 0.02], [0.35, 0.2], [0.29, 0.33], [0.16, 0.39], [0, 0.4]]), m); X.pieza(g, new T.CylinderGeometry(0.362, 0.368, 0.1, 50, 1, true), W3.Q.luce(0xff5a7a, 0.2), 0, 0.09, 0); return (PAM = g); };
`;

const TRES = function (t, k, s, e, W) { const X = W.X; X.apagar(); W.F.empieza(); W.K.empieza(); W.Q.empieza(); [E0, E1, E2, E3, E4, E5, E6, E7, E8, E9][k](t, s, e, W, X, W.F, W.K, W.Q); W.Q.acaba(); W.K.acaba(); W.F.acaba(); X.cierra(); tablaV(k, s, e); };
// ——— efectos, con los mismos instantes que el dibujo (t = segundos de cada escena) ———
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, D: e.fin - e.ini - 0.3, F: e.fin - e.ini, M: e.seg.flatMap(g => g.marcas), V: e.seg[0].ini })), g = [];
  const pon = (k, t, f, vol, fin) => { const x = { t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${f}.wav`), vol }; if (fin != null) x.fin = a[k].i + fin; if (x.fin == null || x.fin > x.t + 0.03) g.push(x); };
  { const { M } = a[0], TN = 0.5, tC = M[2] - 0.1;   // parlotea, ¡UNA PERSONA!, se le cae la sonrisa, hierve, chisporrotea; dos golpes de pancarta
    pon(0, 0, 'cen-bla', 0.2, TN - 0.02); pon(0, TN - 0.02, 'dec-golpe', 0.55); pon(0, TN + 0.1, 'cen-sonrisa', 0.17); pon(0, TN + 0.3, 'fir-tetera', 0.06, tC); pon(0, TN + 0.7, 'cen-corto', 0.11, tC); pon(0, 1.2, 'pop', 0.16); pon(0, tC - 0.12, 'whoosh', 0.16); pon(0, M[3] - 0.01, 'abu-sello', 0.24); pon(0, M[4] - 0.01, 'abu-sello', 0.3); }
  { const { M } = a[1], tC = M[2] - 0.12; let k = 0.05; pon(1, 0, 'cen-bla2', 0.035, tC);   // rayuela con los tonos de marcar y «opción no válida»; el sello
    [[0, 0.3], [1, 0.36], [11, 0.5], [0, 0.26], [1, 0.3], [11, 0.5], [0, 0.4]].forEach(([r, p]) => { if (k < tC - 0.1) { pon(1, k, r === 11 ? 'cen-tg' : r ? 'cen-t2' : 'cen-t1', 0.05, tC); if (r === 11) pon(1, k + 0.06, 'cen-no', 0.028, tC); } k += p; });
    pon(1, M[2] - 0.02, 'ayu-sellazo', 0.3); pon(1, M[2] + 0.2, 'pat-baja', 0.09); pon(1, M[3], 'abu-sello', 0.26); }
  { const { M } = a[2]; pon(2, -0.05, 'whoosh', 0.16); M.forEach((m, i) => { const x = i ? m : Math.min(m, 0.1); pon(2, x - 0.02, 'cena-resorte', 0.05); pon(2, x, 'rey-nota' + [4, 6, 7, 9, 11][i], 0.07); }); pon(2, M[4] + 0.27, 'pop', 0.08); }
  { const { M } = a[3], tA = Math.max(0.16, M[0] - 0.03), t3 = M[1];   // el rayo, la puerta, la persona, el cronómetro y el rótulo
    pon(3, Math.max(0, tA - 0.4), 'cen-rayo', 0.22, tA + 0.03); pon(3, tA, 'dec-golpe', 0.6); pon(3, tA + 0.02, 'fir-puerta', 0.12); pon(3, tA + 0.3, 'fir-oro', 0.04, t3); for (let i = 0; i < 9; i++) pon(3, t3 + 0.05 + i * 0.2, 'pat-tic', 0.1); pon(3, t3 + 0.12, 'dec-golpe', 0.5); }
  { const { M } = a[4], t9 = M[1] + 0.28; pon(4, -0.05, 'whoosh', 0.15); pon(4, Math.max(0.1, t9 - 1.25), 'cen-luces', 0.075, t9 + 0.1); pon(4, t9, 'dec-golpe', 0.55); pon(4, t9 + 0.12, 'fir-plin3', 0.1); }
  { const { M } = a[5], tM = M[0] + 0.05, tD = M[1];   // silba, disimula, se le ve; cinco hojas del calendario
    pon(5, -0.05, 'whoosh', 0.15); pon(5, 0.08, 'jer-silba', 0.055, tM - 0.02); pon(5, tM - 0.02, 'gas-susto', 0.12); pon(5, tM, 'abu-hojas', 0.12); pon(5, tD - 0.12, 'whoosh', 0.16); for (let i = 0; i < 4; i++) pon(5, tD + 0.06 + i * 0.17, 'pat-carta', 0.14); pon(5, tD + 0.09, 'dec-golpe', 0.5); }
  { const { M } = a[6], tP = M[0] + 0.02, tT = M[1] + 0.02; pon(6, -0.05, 'whoosh', 0.15); for (let s = 0.242; s < tP - 0.05; s += 0.4833) pon(6, s - 0.06, 'uva-snip', 0.09); pon(6, tP - 0.02, 'fir-palmada', 0.3); pon(6, tP, 'dec-golpe', 0.5); pon(6, tP + 0.36, 'fir-plin2', 0.1); pon(6, tT - 0.02, 'ayu-sellazo', 0.28); }
  { const { M, D } = a[7], t1 = Math.min(M[1] - 0.06, 0.3), t2 = M[2] - 0.06, tE = D - 0.32; pon(7, -0.05, 'whoosh', 0.15); pon(7, t1, 'caj-asoman', 0.045); pon(7, t1 + 0.25, 'jer-silba', 0.03); pon(7, t2, 'caj-asoman', 0.045); pon(7, t2 + 0.3, 'caj-silbido', 0.028); pon(7, tE - 0.1, 'ott-correteo', 0.13, tE + 0.5); }
  { pon(8, -0.02, 'whoosh', 0.16); for (let i = 0; i < 5; i++) pon(8, 0.1 + i * 0.05, 'pop', 0.09); }
  { const { F, V } = a[9], tR = F - 1.62, tG = F - 0.42;   // foto, riega, ¡riiing!, vuela la pamela y otra vez a parlotear
    pon(9, 0.35, 'paq-foto', 0.4); pon(9, V - 0.14, 'whoosh', 0.17); pon(9, V, 'bal-lluvia', 0.035, tR); pon(9, tR, 'cen-ring', 0.26, tG + 0.05); pon(9, tR + 0.42, 'cena-gorro', 0.3); pon(9, tR + 0.45, 'jer-ahh', 0.12, tG); pon(9, tG - 0.1, 'whoosh', 0.24); pon(9, tG + 0.02, 'cen-bla3', 0.22, F); }
  return g.sort((x, y) => x.t - y.t);
};

const FILTRO = '<svg width="0" height="0" style="position:absolute"><filter id="bar" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur id="bar-f" stdDeviation="0 0"/></filter></svg>';
const pildoras = {
  'es-una-persona': pildora3d({
    slug: 'es-una-persona', cuenta: 'es', voz: VOZ_ELEVEN, T: { es: { titulo: 'Di «quiero hablar con una persona»: la ley te la da en menos de tres minutos', guion: GUION } },
    fijo: () => FILTRO + TABLA2D + '<div class="hud i fmt">LEY NUEVA</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'var SIN_TABLERO = true;\n' + PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + CAR.SCRIPT + '\n' + CEN.SCRIPT + '\n' + POSES + '\n' + EXTRA + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5], ['E6', E6], ['E7', E7], ['TABLA', TABLA], ['E8', E8], ['E9', E9]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, pausas: { 9: { dur: 1.35 } }, cola: 2.3, corte2d: 'seco', sonidos: { escena: null }, texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS, LETRAS };
