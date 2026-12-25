// Formato extenso (≈38 s) · @finanziapp.es (España), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js + _ayuda3d.js + _uvas3d.js). Sale el jueves 31-dic-2026 a las 12:15 de Madrid y solo vale ese día.
// es-uvas-dinero · «Doce uvas para tu dinero. Una al mes.» Guion, fuentes, gancho y portada: guiones/2026-12-es-uvas-dinero.md.
// Voz: VOZ_ELEVEN (David Martin), sin tocar sus ajustes. Mundo propio: _uvas3d.js (doce uvas con cara, una por mes, y el reloj de una torre inventada que se las quiere comer).
//
// Fuentes (consultadas el 23-dic-2026). Ningún consejo promete un ahorro concreto:
// - Febrero, «avisa 1 mes antes»: Ley 50/1980 de contrato de seguro, art. 22.2: «al menos, un mes de anticipación (…) cuando quien se oponga a la prórroga sea el tomador».
//   https://www.boe.es/buscar/act.php?id=BOE-A-1980-22501
// - Marzo: la potencia contratada se puede cambiar cada doce meses (en la práctica las distribuidoras dejan más veces) y el cambio tiene un coste: CNMC, «¿Cómo cambiar las condiciones del contrato?», pág. 6.
//   https://cnmc.es/sites/default/files/editor_contenidos/Energia/Consumidores/5.%20Cómo%20modificar%20las%20condiciones%20del%20contrato.pdf · 9,2 y 4,6 kW son solo un ejemplo del mando.
// - Abril, «desde el 6 de abril»: renta de 2026 por Internet, del 6 de abril al 30 de junio de 2027: calendario del contribuyente 2027, sede.agenciatributaria.gob.es. El borrador se puede modificar si faltan datos o son erróneos (manual de la renta).
// - Mayo, «gratis, 1 vez al año»: estado de comisiones «gratuitamente» y «al menos con periodicidad anual»: Real Decreto-ley 19/2017, art. 17.1. https://www.boe.es/buscar/act.php?id=BOE-A-2017-13644
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), AYU = require('./_ayuda3d'), UVA = require('./_uvas3d');

cuadra('sale el jueves 31/12/2026', new Date(Date.UTC(2026, 11, 31)).getUTCDay(), 4);
cuadra('la renta empieza un martes 6/4/2027', new Date(Date.UTC(2027, 3, 6)).getUTCDay(), 2);

const TEXTO = `Doce uvas, doce cosas que hacer con tu dinero en 2027. Una al mes, y ninguna te lleva más de una tarde. 🍇

• ENERO: cancela lo que pagas y no usas (apps, gimnasio, canales).
• FEBRERO: apunta cuándo vence cada seguro. Si quieres cambiarte, avisa con un mes de antelación.
• MARZO: mira qué potencia de luz pagas. Si te sobra, puedes bajarla; pregunta antes cuánto cuesta el cambio.
• ABRIL: la renta empieza el 6. Revisa el borrador antes de confirmarlo: alquiler, hijos, donativos.
• MAYO: pide a tu banco la lista de comisiones. Es gratis y te la deben dar al menos una vez al año.
• JUNIO: aparta media paga extra el mismo día que llegue.
• JULIO: vacaciones pagadas con lo ahorrado, no a plazos.
• AGOSTO: vende lo que lleva un año en el armario.
• SEPTIEMBRE: libros de segunda mano.
• OCTUBRE: compara tu hipoteca o tu alquiler con lo que hay ahora.
• NOVIEMBRE: apunta precios antes del Black Friday. Así sabrás si la rebaja es de verdad.
• DICIEMBRE: si compartís décimo, por escrito: quién juega y cuánto.

Guárdalo para no olvidarlo en marzo y mándaselo a quien cena contigo esta noche. Feliz año. 🥂

Fuentes: Ley 50/1980 (art. 22), Real Decreto-ley 19/2017 (art. 17), CNMC y Agencia Tributaria. Contenido educativo, no es asesoramiento financiero.`;

const GUION = [
  [0, '*Doce uvas* §para tu dinero. §*Una al mes*.'],
  [1, '§*Enero*: §cancela lo que §no usas. §*Febrero*: §apunta cuándo §vence tu seguro. §*Marzo*: §mira qué §potencia de luz pagas.'],
  [2, '§*Abril*: §revisa el borrador §antes de confirmarlo. §*Mayo*: §pide a tu banco §la lista de comisiones. §*Junio*: §aparta §media paga extra.'],
  [3, '§*Julio*: §vacaciones pagadas, §no a plazos. §*Agosto*: §vende §lo que no usas. §*Septiembre*: §libros §de segunda mano.'],
  [4, '§*Octubre*: §compara tu hipoteca §o tu alquiler. §*Noviembre*: §apunta precios §antes del Black Friday. §*Diciembre*: §el décimo, a medias... §y por escrito.'],
  [5, '§*Guárdalo*, §y *mándaselo* a quien §cena contigo §esta noche.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 85 y 110 palabras', PALABRAS >= 85 && PALABRAS <= 110, true);
cuadra('voz: menos de 620 caracteres', GUION.map(([, t]) => limpiar(t)).join('').length < 620, true);
cuadra('texto de publicación: menos de 1.900 caracteres', TEXTO.length < 1900, true);

//@@ESCENAS@@
const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const NOMBRES = ['ENERO', 'FEBRERO', 'MARZO', 'ABRIL', 'MAYO', 'JUNIO', 'JULIO', 'AGOSTO', 'SEPTIEMBRE', 'OCTUBRE', 'NOVIEMBRE', 'DICIEMBRE'];
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; background: #0a1322; }
  .rt { position: absolute; left: 50%; top: 1412px; padding: 11px 30px 15px; border-radius: 22px; background: rgba(9,14,27,.94); border: 4px solid #f5b94a;
    color: #fff; font-size: 62px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums; box-shadow: 0 12px 44px rgba(0,0,0,.45); }
  .rt.turq { border-color: #5eead4; } .rt .a { color: #ffcf5a; } .rt .t { color: #5eead4; }
  .mes { position: absolute; left: 50%; top: 432px; display: flex; align-items: center; gap: 20px; padding: 8px 34px 12px 12px; border-radius: 60px; background: #0a1322; border: 5px solid #ffcf5a; color: #fff; font-size: 74px; line-height: 1; font-weight: 900; letter-spacing: -.01em; white-space: nowrap; opacity: 0; box-shadow: 0 12px 40px rgba(0,0,0,.4); }
  .mes b { display: inline-flex; align-items: center; justify-content: center; min-width: 88px; height: 88px; border-radius: 50%; background: #ffcf5a; color: #0a1322; font-size: 60px; font-weight: 900; font-variant-numeric: tabular-nums; }
  .uvs { position: absolute; left: 62px; right: 62px; top: 216px; height: 40px; display: flex; justify-content: space-between; align-items: center; }
  .uvs i { width: 34px; height: 38px; border-radius: 50% 50% 48% 48%; background: radial-gradient(circle at 34% 28%, #f2ffc4 0 10%, #b7e04a 34%, #6d9c1b 100%); border: 3px solid #0a1322; box-shadow: 0 3px 8px rgba(0,0,0,.45); }
  .uvs i.fue { background: rgba(10,19,34,.5); border-color: rgba(255,255,255,.55); box-shadow: none; }
  .uvs i.ya { transform: scale(1.62); border-color: #ffcf5a; box-shadow: 0 0 18px rgba(255,207,90,.9); }
  .velo { position: absolute; left: 0; right: 0; top: 0; height: 560px; background: linear-gradient(rgba(6,11,24,.62), rgba(6,11,24,.5) 44%, rgba(6,11,24,.46) 72%, rgba(6,11,24,0)); }
  .flash { position: absolute; inset: 0; background: radial-gradient(circle at 50% 50%, rgba(255,250,230,.95) 0%, rgba(255,222,150,.55) 34%, rgba(255,200,110,0) 74%); opacity: 0; mix-blend-mode: screen; }
  .pnl { position: absolute; left: 58px; right: 58px; top: 452px; background: #fff8e8; border: 8px solid #ffcf5a; border-radius: 38px; padding: 18px 30px 0; box-shadow: 0 24px 80px rgba(0,0,0,.6); overflow: hidden; transform-origin: 50% 0; }
  .pnl .cab { display: flex; justify-content: space-between; align-items: center; color: #c8102e; font-weight: 900; font-size: 84px; line-height: 1; letter-spacing: -.03em; margin-bottom: 12px; } .pnl .cab span { font-size: 46px; letter-spacing: 0; color: #fff8e8; background: #1b2a4a; border-radius: 16px; padding: 12px 22px; }
  .pnl .fil { display: flex; align-items: center; gap: 22px; height: 66px; border-top: 3px solid #eadcb8; color: #1b2a4a; font-size: 45px; font-weight: 750; letter-spacing: -.02em; white-space: nowrap; }
  .pnl .fil b { width: 118px; text-align: center; font-size: 38px; font-weight: 900; color: #fff; background: #5d8f17; border-radius: 12px; padding: 7px 0 8px; letter-spacing: .02em; }
  .pnl .pie7 { margin: 6px -30px 0; background: #1b2a4a; color: #ffcf5a; font-size: 42px; font-weight: 850; text-align: center; padding: 12px 0 16px; }
`;
const rt = (cls, txt, st) => `<div class="rt ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;
const PIES = [
  rt('', 'APPS, GIMNASIO, <span class="a">CANALES…</span>'), rt('', 'AVISA <span class="a">1 MES</span> ANTES'), rt('', '¿TE <span class="a">SOBRA</span> POTENCIA?'),
  rt('', 'DESDE EL <span class="a">6 DE ABRIL</span>'), rt('turq', '<span class="t">GRATIS</span>, 1 VEZ AL AÑO'), rt('turq', 'LA MITAD, <span class="t">A LA HUCHA</span>'),
  '', '', '', '', '', rt('', 'QUIÉN JUEGA Y <span class="a">CUÁNTO</span>', 'top:1446px')
];
// cada trimestre: tres planos; m = [nombre del mes, segunda marca, tercera marca]; cuándo sale cada rótulo de abajo: [marca, retraso]
const trimestre = (k) => ({
  html: () => `<div class="velo"></div><div class="uvs" data-k="${k}">${'<i></i>'.repeat(12)}</div>${[0, 1, 2].map(j => `<div class="mes" data-t="translateX(-50%)"><b>${3 * (k - 1) + j + 1}</b>${NOMBRES[3 * (k - 1) + j]}</div><div class="pie">${PIES[3 * (k - 1) + j]}</div>`).join('')}<div class="flash"></div>`,
  anim: function (s, e, el) { const K = +el.querySelector('.uvs').dataset.k, M = e.seg.flatMap(q => q.marcas), C = [0, M[3] - 0.12, M[6] - 0.12, 99], j = s < C[1] ? 0 : s < C[2] ? 1 : 2, n = 3 * (K - 1) + j, me = el.querySelectorAll('.mes'), pi = el.querySelectorAll('.pie'), CU = { 0: [1, 0.1], 1: [2, 0.1], 2: [2, 0], 3: [1, 0.05], 4: [2, 0.1], 5: [2, 0.62], 11: [2, 0] };
    for (let q = 0; q < 3; q++) { ver(me[q], s, C[q] + 0.02, C[q + 1] - 0.02); const r = pi[q] && pi[q].querySelector('.rt'), c = CU[3 * (K - 1) + q]; if (r && c) ver(r, s, M[3 * q + c[0]] + c[1], C[q + 1] - 0.02); }
    el.querySelectorAll('.uvs i').forEach((u, i) => { u.className = i < n ? 'fue' : i === n ? 'ya' : ''; }); el.querySelector('.flash').style.opacity = 0.34 * (j ? imp(s, C[j], 9) : imp(s, 0, 9)); }
});
const LISTA = ['Cancela lo que no usas', 'Mira cuándo vence tu seguro', '¿Te sobra potencia de luz?', 'Revisa el borrador', 'Pide la lista de comisiones', 'Aparta media paga extra', 'Vacaciones pagadas, sin plazos', 'Vende lo que no usas', 'Libros de segunda mano', 'Compara hipoteca o alquiler', 'Apunta precios', 'Décimo a medias, por escrito'];
const ESCENAS = [
  { html: () => '<div class="flash"></div>', anim: function (s, e, el) { const M = e.seg[0].marcas; el.querySelector('.flash').style.opacity = 0.06 * imp(s, 0.0, 7) + 0.7 * imp(s, M[1] - 0.1, 7); } },
  trimestre(1), trimestre(2), trimestre(3), trimestre(4),
  { html: () => `<div class="velo"></div><div class="pnl"><div class="cab"><b>12 UVAS</b><span>2027</span></div>${LISTA.map((t, i) => `<div class="fil"><b>${NOMBRES[i].slice(0, 3)}</b>${t}</div>`).join('')}<div class="pie7">Una al mes, para tu dinero</div></div><div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg.flatMap(q => q.marcas), T1 = M[2] - 0.08, p = el.querySelector('.pnl'), k = rebote(tramo(s, -0.02, 0.2)), v = tramo(s, T1 - 0.02, T1 + 0.14); p.style.transform = `translateY(${(1 - k) * 80 - 1500 * v * v}px) scale(${0.94 + 0.06 * k}) rotate(${-5 * v}deg)`; p.style.opacity = s > T1 + 0.16 ? 0 : 1; el.querySelectorAll('.fil').forEach((f, i) => { const u = tramo(s, 0.05 + 0.035 * i, 0.16 + 0.035 * i); f.style.transform = `translateX(${(1 - sale(u)) * -60}px)`; f.style.opacity = u > 0 ? 1 : 0; }); el.querySelector('.velo').style.opacity = s > e.fin - e.ini - 1.3 ? 0 : 1; el.querySelector('.flash').style.opacity = 0.35 * imp(s, 0, 7) + 0.4 * imp(s, T1 + 0.05, 6); } }
];

// ——— colores, caras y piezas que se repiten (van al navegador tal cual) ———
const POSES = `
const TURQV = W3.X.pulido(0x078474, { roughness: 0.22, metalness: 0.15, envMapIntensity: 0.6, emissive: 0x05705f, emissiveIntensity: 0.55 });
const PALE = [0x5fb4ea, 0x6f68b0, 0xf5a90a, 0xf56f98, 0x3f78e0, 0xf4583f, 0x12a9ba, 0xf57f12, 0xb8482a, 0x7448dc, 0x3f2380, 0x0d5442];
const CONTENTO = { bw: 0.4, bu: 0.03, bd: 0.26, bc: 0.16, bt: 0.36, bl: 0.4, risa: 1, cejaA: 0.8, abre: 1.0 };
const SONRIE = { bw: 0.34, bc: 0.2, bu: 0, bd: 0, bt: 0, cejaA: 0.5, risa: 0.4 };
const SUSTO = { bw: 0.2, bu: 0.18, bd: 0.27, bc: 0, bt: 0, bl: 0.35, risa: 0, abre: 1.25, ojoG: 1.22, pup: 0.5, cejaA: 1.4, cejaT: -0.4 };
const PENA = { enf: -0.7, cejaT: -1, cejaA: 0.2, bw: 0.28, bu: 0, bd: 0, bc: -0.15, bt: 0, risa: 0, abre: 0.86 };
const DOLOR = { prieto: 1, bw: 0.4, bu: 0.13, bd: 0.24, bc: -0.08, bt: 0.8, bl: 0, cejaT: 0.9, cejaA: 0.1 };
const RIE = { bw: 0.36, bu: 0.02, bd: 0.2, bc: 0.17, bt: 0.42, bl: 0.3, risa: 1, cejaA: 0.7, feliz: 1 };
const PLANO = { abre: 0.55, bw: 0.24, bc: -0.03, bu: 0, bd: 0, bt: 0, cejaA: -0.2, cejaT: 0, risa: 0 };
const ARRIBA = { mi: [0.5, 1.02, 0.12], md: [-0.5, 1.02, 0.12], di: [0.3, 1, 0.1], dd: [-0.3, 1, 0.1], fi: 0, fd: 0 };
const saltito = (s, t0, d, h) => { const u = (s - t0) / d; return u > 0 && u < 1 ? h * 4 * u * (1 - u) : 0; };
const tembla = (s, k) => k * Math.sin(s * 71) + 0.6 * k * Math.sin(s * 113 + 1);
const dong = (s, a, k) => ({ camp: k * 0.5 * Math.sin((s - a) * 13) * imp(s, a, 2.4), bad: -k * 0.8 * Math.sin((s - a) * 13 + 0.5) * imp(s, a, 2.4) });
const cae1 = (s, t) => { const u = tramo(s, t - 0.13, t); return { y: 0.95 * (1 - u * u), aplasta: s < t ? 1.14 : 1 - 0.24 * imp(s, t, 10) * Math.cos((s - t) * 26) }; };
const plato = (n, s, o) => { o = o || {}; const X = W3.X, c = PALE[n]; W3.U.escenario({ color: c, luz: o.luz == null ? 0.16 : o.luz, t: s, bombillas: o.bombillas, confeti: o.confeti }); X.luz({ hemi: o.hemi || 0.56, sol: o.sol || 0.92, solC: 0xfff4e0, contra: 0.55, fondo: c, suelo: c, cal: o.cal || [0.7, 0.7, 1.7, 2.4, 0xffe4bd], col: o.col || [0, 0, 3, 3], foco: o.foco || [0, 0, 0] }); X.sombra(o.r || 2.4, 0, 0.8, 0); };
const torre = (n, s, a, lado, q) => W3.U.reloj(Object.assign({ x: 0.74 * lado, y: 0, z: -1.75, ry: -0.2 * lado, esc: 0.6, hora: n + 1, minu: 0.98 + 0.02 * tramo(s, a - 0.1, a), bw: 0.3, bc: 0.14, mx: -0.5 * lado, my: -0.45, aplasta: 1 + 0.07 * imp(s, a, 6) * Math.sin((s - a) * 22) }, dong(s, a, 1), q || {}));
const CARTEL = (() => { const X = W3.X, T = X.T, g = X.grupo(), fr = X.pulido(0xffc552, { roughness: 0.3, envMapIntensity: 0.6, emissive: 0x8a4c00, emissiveIntensity: 0.45 }); X.pieza(g, X.placa(1.64, 0.56, 0.08, 0.05, 0.014), fr); const cara = (f, z, ry) => { const L = X.lienzo(1500, 460, f), m = new T.MeshStandardMaterial({ map: L.tx, roughness: 0.7, emissive: 0xffffff, emissiveMap: L.tx, emissiveIntensity: 0.1 }), q = X.pieza(g, new T.PlaneGeometry(1.55, 0.475), m, 0, 0, z); q.rotation.y = ry ? PI : 0; q.rotation.z = ry ? PI : 0; q.castShadow = false; }; const fon = (x) => { x.fillStyle = '#fff8e8'; x.fillRect(0, 0, 1500, 460); X.centra(x); };
  cara((x) => { fon(x); x.fillStyle = '#d3122a'; X.letra(x, '12 UVAS', '900', 270, 1380, X.IND); x.fillText('12 UVAS', 750, 158); x.fillStyle = '#1b2a4a'; X.letra(x, 'PARA TU DINERO', '900', 142, 1380, X.IND); x.fillText('PARA TU DINERO', 750, 364); }, 0.042); cara((x) => { fon(x); x.fillStyle = '#d3122a'; X.letra(x, '1 AL MES', '900', 380, 1400, X.IND); x.fillText('1 AL MES', 750, 242); }, -0.042, 1); return (o) => X.pon(g, o); })();
`;

// ——— los doce meses. T = { a, b: principio y final del plano; m: [nombre del mes, segunda marca, tercera marca] } ———
// ENERO · va a rastras de una bola de hierro («CUOTA»), saca unas tijeras y corta la cadena.
const M0 = function (s, T, W, X, F, A, U) {
  const [m0, m1, m2] = T.m, TC = m2 + 0.05, v = Math.max(0, s - TC), u = s - T.a, tira = 1 - suave(tramo(s, m1 - 0.12, m1 + 0.04)), pa = s * 21;
  camara(W, via(s, [[T.a, [0.55, 1.0, 4.3], [-0.03, 0.8, 0]], [m1, [0.32, 0.92, 3.85], [-0.02, 0.76, 0], 'r'], [TC, [0.1, 0.82, 3.6], [-0.02, 0.74, 0], 'r'], [T.b, [-0.12, 0.9, 4.0], [0.02, 0.84, 0], 'r']]), sacude(s, [[m0, 0.03], [TC, 0.08]]));
  plato(0, s); torre(0, s, m0, 1, s > TC ? Object.assign({}, SUSTO, { mx: -0.5, my: -0.4 }) : { risa: 0.6, bw: 0.34 });
  const xb = -0.5 + 0.1 * Math.min(u, 1) * (s < m1 ? 1 : 1) - 1.7 * v - 1.6 * v * v, R = 0.36, th = 1.7 * v / R * 0.9; U.bola({ x: xb + R * Math.sin(th), y: R - R * Math.cos(th), z: 0.05, esc: 0.86, rz: th + (s < TC ? 0.03 * Math.sin(pa) * tira : 0), ry: 0.12 });
  const xg = 0.36 + 0.05 * Math.sin(pa * 0.5) * tira - 0.04 * (1 - tira), sal = saltito(s, TC + 0.06, 0.44, 0.3) + saltito(s, TC + 0.52, 0.36, 0.16);
  const p = s < m1 - 0.12 ? Object.assign({}, DOLOR, { x: xg, z: 0.12, ry: 0.42, lado: -0.3, incl: 0.1, mi: [0.62, 0.62 + 0.1 * Math.sin(pa), 0.3], md: [-0.2, 0.5 - 0.1 * Math.sin(pa), 0.45], fi: 1, fd: 1, ti: [0.13, 0.12 * Math.max(0, Math.sin(pa)), 0.16 * Math.cos(pa), 0], td: [-0.13, 0.12 * Math.max(0, -Math.sin(pa)), -0.16 * Math.cos(pa), 0], aplasta: 1 + 0.03 * Math.sin(pa * 2), rubor: 0.7 })
    : A.guion(s, Object.assign({}, { x: xg, z: 0.12, ry: 0.3 * tira, lado: -0.3 * tira, abre: 0.9, cejaT: 0.6, cejaA: 0.4, mx: -0.7, my: -0.3, bw: 0.34, bc: 0.16, bd: 0.05, bt: 0.8, risa: 0.6, mi: [-0.12, 0.44, 0.5], md: [-0.34, 0.36, 0.42], fi: 0.9, fd: 0.9 }), [[TC + 0.02, 0.1, Object.assign({}, CONTENTO, ARRIBA, { mx: 0, my: 0.1, cejaT: 0, lado: 0.1, md: [-0.62, 0.66, 0.24], dd: [-0.5, 0.8, 0.2] }), 'g'], [TC + 0.4, 0.16, { lado: -0.1 }]]);
  p.y = (p.y || 0) + sal; if (s >= TC) p.aplasta = 1 + 0.1 * Math.sin((s - TC) * 16) * imp(s, TC, 3); U.uva(0, p);
  if (s < TC + 0.55) X.cadena([xb + 0.02 + (s > TC ? 1.7 * v : 0), 0.76, 0.14], [xg - 0.25, 0.34, 0.2], { comba: lerp(0.03, 0.08, 1 - tira), esc: 0.74, rota: s > TC ? v : -1 });
  if (s > m1 - 0.1) { const e = rebote(tramo(s, m1 - 0.1, m1 + 0.08)), ab = s < TC - 0.06 ? 0.62 * tramo(s, m1, m1 + 0.16) + 0.08 * Math.sin(s * 30) * (s > m1 + 0.16 ? 1 : 0) : s < TC ? 0.62 * (1 - tramo(s, TC - 0.06, TC)) : 0.02, g = suave(tramo(s, TC + 0.04, TC + 0.16)), h = U.manoDe(0, false); U.tijeras({ x: lerp(-0.14, h[0], g), y: lerp(0.5, h[1] + 0.18, g), z: lerp(0.56, h[2] + 0.08, g), rz: lerp(1.86, 0.5, g), ry: 0.1, esc: lerp(0.7, 0.6, g) * e, ab }); }
  F.golpe(0, s, TC, [-0.34, 0.48, 0.6], 0.24); F.chispas(s, TC, [-0.34, 0.48, 0.65], 0.8, 18); F.humo(s, m0, [xb, 0.08, 0.4, 1], 0.7, 9, [0, 0.1], 0.5);
};
// FEBRERO · bajo la lluvia con su paraguas «SEGURO»; al decir «vence», el viento se lo da la vuelta y se queda empapada.
const M1 = function (s, T, W, X, F, A, U) {
  const [m0, m1, m2] = T.m, TV = m2 + 0.08, k = suave(tramo(s, TV, TV + 0.12)), v = Math.max(0, s - TV), moj = tramo(s, TV + 0.2, TV + 0.5);
  camara(W, via(s, [[T.a, [-0.4, 0.86, 4.1], [0.02, 0.86, 0]], [TV, [-0.1, 0.82, 3.55], [0.02, 0.84, 0], 'r'], [TV + 0.12, [0.06, 0.72, 3.9], [0.02, 0.9, 0], 'g'], [T.b, [0.26, 0.86, 3.35], [0, 0.72, 0], 'r']]), sacude(s, [[m0, 0.03], [TV + 0.05, 0.07]]));
  plato(1, s, { luz: 0.13, hemi: 0.52, sol: 0.8, cal: [0.9, 0.3, 1.3, 2.2, 0xffe0b0], bombillas: false, confeti: false }); torre(1, s, m0, -1, s > TV ? Object.assign({}, RIE, { mx: 0.5 }) : { abre: 0.7, bw: 0.24, bc: -0.08, cejaT: -0.4 });
  U.llueve(s, { x0: -1.6, x1: 1.6, y0: 0, y1: 2.7, z: 0.35, tapa: s < TV + 0.1 ? [0.05, 1.2, 0.6] : null });
  const sube = 0.26 * Math.sin(PI * Math.min(1, v / 0.42)) * (v > 0 && v < 0.42 ? 1 : 0), ba = 0.035 * Math.sin(s * 7), pr = { x: 0.1, y: 1.44 - 0.44 * k + sube * 0.7 + 0.02 * Math.sin(s * 9), z: 0.24, rz: 0.33 + ba + 0.25 * imp(s, TV, 5) * Math.sin(v * 24), esc: 0.86, ab: s < TV ? 1 - 0.05 * Math.sin(s * 11) : lerp(1, -1, k) + 0.12 * imp(s, TV + 0.12, 6) * Math.sin(v * 40) }; U.paraguas(pr);
  const p = A.guion(s, Object.assign({}, SONRIE, { x: 0, z: 0, ry: 0.05, lado: 0.05 * Math.sin(s * 5), mx: 0.2, my: 0.5, mi: [0.42, 0.66, 0.26], md: [-0.46, 0.4, 0.2], di: [0, 0.4, 1], pi: [-1, 0, 0], fi: 1, fd: 0.4 }), [[TV, 0.1, Object.assign({}, SUSTO, { mi: [0.42, 0.78, 0.26], md: [-0.5, 0.92, 0.2], fd: 0, incl: -0.12, my: 0.8 }), 'g'], [TV + 0.44, 0.12, Object.assign({}, PLANO, { ojoG: 1, pup: 1, mx: 0, my: 0, incl: 0.05, mi: [0.44, 0.5, 0.3], md: [-0.42, 0.28, 0.12], fd: 0.2, lado: 0 })], [TV + 0.75, 0.16, { mx: 0.7, my: 0.5 }]]);
  p.y = sube; p.tinte = [1 - 0.3 * moj, 1 - 0.12 * moj, 1 + 1.1 * moj]; if (v > 0.42) p.aplasta = 1 - 0.18 * imp(s, TV + 0.42, 9) * Math.cos((v - 0.42) * 26); if (sube) { p.ti = [0.13, 0.02, 0.06 + 0.12 * Math.sin(s * 30), 0]; p.td = [-0.13, 0.02, 0.06 - 0.12 * Math.sin(s * 30), 0]; } U.uva(1, p);
  F.humo(s, TV, [0.13, 1.2, 0.5, 1], 0.7, 10, [0, 0.4], 0.5); F.chispas(s, TV + 0.43, [0, 0.1, 0.35], 0.7, 14);
};
// MARZO · una bombilla enorme la deslumbra; se pone las gafas de sol, baja el mando de la potencia y la bombilla encoge.
const M2 = function (s, T, W, X, F, A, U) {
  const [m0, m1, m2] = T.m, TG = m2 + 0.02, k = suave(tramo(s, TG, TG + 0.4)), kw = k < 0.35 ? '9,2 kW' : k < 0.75 ? '6,9 kW' : '4,6 kW', E = lerp(1.12, 0.6, k) * (1 + 0.012 * Math.sin(s * 40) * (1 - k)) + 0.06 * imp(s, TG + 0.4, 7) * Math.sin((s - TG) * 26), l = lerp(1, 0.28, k) * (1 + 0.1 * Math.sin(s * 47) * (1 - k));
  camara(W, via(s, [[T.a, [0.42, 1.0, 4.3], [0.0, 0.82, 0]], [m1, [0.26, 0.92, 3.95], [0, 0.78, 0], 'r'], [TG, [-0.02, 0.82, 3.7], [0.0, 0.74, 0.1], 'r'], [T.b, [-0.18, 0.88, 3.6], [0.02, 0.72, 0.1], 'r']]), sacude(s, [[m0, 0.03], [TG + 0.4, 0.04]]));
  plato(2, s, { luz: 0.1 + 0.14 * l, sol: 0.9 - 0.25 * l, cal: [0.5 + 1.1 * l, -0.42, 1.1, 0.9, 0xfff0a0] }); torre(2, s, m0, 1, k < 0.5 ? Object.assign({}, DOLOR, { mx: -0.5 }) : Object.assign({}, SONRIE));
  U.bombilla({ x: -0.48 - 0.08 * k, y: 0, z: -0.15, esc: E, luz: 0.7 * l }); X.halo({ x: -0.44, y: 0.85 * E, z: -0.4, esc: 2.2 * l + 0.2, op: 0.42 * l, color: 0xfff2b0 });
  U.mando({ x: -0.2, y: 0, z: 0.68, ry: 0.12, esc: 0.58, txt: kw, col: k < 0.75 ? '#e11d2e' : '#0a8576', giro: lerp(1.9, -0.8, k) + 0.05 * Math.sin(s * 30) * (k > 0 && k < 1 ? 1 : 0) });
  const p = A.guion(s, { x: 0.31, z: 0.28, ry: -0.3, lado: -0.14, incl: -0.06, prieto: 1, bw: 0.36, bu: 0.05, bd: 0.12, bc: -0.1, bt: 0.8, cejaT: 0.6, gaf: 0, mi: [0.16, 0.86, 0.36], md: [-0.34, 0.8, 0.34], fi: 0.1, fd: 0.1, pi: [0, 0, 1], pd: [0, 0, 1] }, [[m1 - 0.12, 0.12, Object.assign({}, SONRIE, { prieto: 0, gaf: 1, cejaT: 0, cejaA: 0.9, mi: [0.3, 0.72, 0.36], md: [-0.42, 0.42, 0.3], lado: 0.05, incl: 0, bt: 0 }), 'g'], [TG - 0.14, 0.12, { md: [-0.36, 0.2, 0.36], pd: [0, 0, -1], fd: 0.5, incl: 0.16, lado: 0.12, mi: [0.46, 0.36, 0.1], bt: 0.7, bd: 0.05 }, 'g'], [TG + 0.42, 0.14, { incl: 0, lado: -0.05, md: [-0.5, 0.44, 0.2], mi: [0.44, 0.92, 0.3], fi: 0, bt: 0.36, bd: 0.24, bw: 0.4, risa: 1 }, 'g']]);
  p.aplasta = 1 + 0.03 * Math.sin(s * 9) + 0.07 * imp(s, TG + 0.42, 6) * Math.sin((s - TG) * 20); p.y = saltito(s, TG + 0.46, 0.3, 0.1); U.uva(2, p);
  F.chispas(s, TG + 0.4, [-0.44, 0.6, 0.35], 0.6, 14);
};
// ABRIL · un cursor gigante va directo a «CONFIRMAR»; ella lo frena con las manos y lo echa: antes, el borrador («Alquiler ?»).
const M3 = function (s, T, W, X, F, A, U) {
  const [m0, m1, m2] = T.m, TB = m1 - 0.02, TP = m2 + 0.12, v = Math.max(0, s - TP), pa = s * 19, fr = tramo(s, TB, TP);
  camara(W, via(s, [[T.a, [-0.3, 1.1, 4.9], [0.1, 0.86, 0]], [TB, [-0.1, 1.0, 4.6], [0.1, 0.84, 0], 'r'], [TP, [0.12, 0.92, 4.35], [0.08, 0.82, 0], 'r'], [T.b, [0.2, 0.98, 3.95], [-0.08, 0.86, 0], 'r']]), sacude(s, [[m0, 0.03], [TB, 0.09], [TP, 0.07]]));
  plato(3, s); torre(3, s, m0, 1, s < TB ? { bw: 0.3 } : s < TP ? Object.assign({}, SUSTO) : Object.assign({}, RIE));
  U.folio({ x: -0.3, y: 1.0, z: -0.8, ry: 0.1, rz: 0.03 + 0.02 * imp(s, TB, 4) * Math.sin(s * 30), esc: 1.0 });
  X.pon(X.boton({ txt: 'CONFIRMAR', hunde: 0 }), { x: -0.37, y: 0.32 + 0.02 * imp(s, TB, 5), z: 0.72, rx: -0.3, ry: 0.16, esc: 0.35 });
  const xg = s < TB ? lerp(1.25, 0.1, suave(tramo(s, T.a - 0.05, TB - 0.02))) * -1 + 0.02 : -0.02 - 0.15 * fr + 0.02 * Math.sin(pa) * fr + 0.2 * suave(tramo(s, TP, TP + 0.12)) - 0.1 * suave(tramo(s, TP + 0.2, TP + 0.45)), xc = s < TB ? lerp(1.15, 0.36, Math.pow(tramo(s, T.a - 0.1, TB), 0.8)) : 0.36 - 0.15 * fr + 3.6 * v + 3 * v * v;
  X.pon(X.cursor, { x: xc, y: 0.6 + 0.02 * Math.sin(pa * 1.7) * (s < TP ? 1 : 0) + 1.2 * v, z: 0.36, rz: 1.42 - 5 * v, ry: -0.12, esc: 0.76 });
  const base = { x: xg, z: 0.3, ry: 0.42, lado: s < TB ? 0.2 : -0.26, mi: [0.3, 0.62, 0.42], md: [-0.02, 0.6, 0.52], di: [0, 0.6, 1], dd: [0, 0.6, 1], fi: 0, fd: 0 }, em = Object.assign({}, DOLOR, { prieto: 0, abre: 0.75, enf: 0.9, cejaT: 0.8, rubor: 0.9, mx: 0.6, bt: 0.8 });
  const p = s < TP ? Object.assign({}, base, s < TB ? SUSTO : em, { mx: 0.6, incl: s < TB ? 0 : 0.12, ti: [0.13, s < TB ? 0.1 * Math.max(0, Math.sin(pa)) : 0, -0.14 + 0.05 * Math.sin(pa * 1.4), 0], td: [-0.13, s < TB ? 0.1 * Math.max(0, -Math.sin(pa)) : 0, -0.02 + 0.05 * Math.cos(pa * 1.4), 0], aplasta: 1 - 0.1 * imp(s, TB, 7) + 0.012 * Math.sin(s * 60) })
    : A.guion(s, Object.assign({}, base, em), [[TP, 0.09, Object.assign({}, CONTENTO, { lado: -0.34, enf: 0, cejaT: 0, prieto: 0, mi: [0.5, 0.66, 0.5], md: [0.2, 0.66, 0.6], abre: 1, rubor: 0.3 }), 'g'], [TP + 0.24, 0.18, Object.assign({}, SONRIE, { lado: 0.05, ry: -0.1, mx: -0.5, my: 0.8, mi: [0.46, 0.38, 0.14], fi: 0.4, md: [-0.4, 0.98, 0.12], dd: [-0.35, 1, -0.2], fd: 0.85, guina: 0 })]]);
  if (s < TB) p.y = 0.04 * Math.abs(Math.sin(pa * 0.5)); U.uva(3, p);
  F.golpe(0, s, TB, [0.3, 0.72, 0.62], 0.24); F.chispas(s, TP, [0.36, 0.65, 0.6], 0.9, 18); F.humo(s, TB + 0.03, [-0.05, 0.05, 0.4, 1], 0.6, 9, [-0.3, 0.1], 0.6);
};
// MAYO · le pide las comisiones al banco y el banco le saca la lengua: una tira interminable que la envuelve como a una momia.
const M4 = function (s, T, W, X, F, A, U) {
  const [m0, m1, m2] = T.m, TT = m2 - 0.02, b = Math.pow(tramo(s, TT, TT + 0.5), 0.75), n = 6 * tramo(s, TT + 0.36, TT + 0.98), v = Math.max(0, s - TT), c1 = cae1(s, m0 + 0.02);
  camara(W, via(s, [[T.a, [0.5, 1.02, 4.3], [0.02, 0.86, 0]], [TT, [0.3, 0.94, 3.95], [0.02, 0.82, 0], 'r'], [TT + 0.4, [0.1, 1.12, 4.15], [0.02, 0.76, 0], 'g'], [T.b, [0.02, 0.92, 3.5], [0.12, 0.7, 0], 'r']]), sacude(s, [[m0, 0.03], [TT + 0.02, 0.06]]));
  plato(4, s); torre(4, s, m0, 1, s < TT ? { bw: 0.3 } : Object.assign({}, SUSTO, { mx: -0.3 }));
  const h = s > m1 && s < TT ? Math.abs(Math.sin((s - m1) * 15)) : 0, ab = suave(tramo(s, TT - 0.1, TT)); U.banco(Object.assign({ x: -0.46, y: 0, z: -0.5, ry: 0.2, esc: 0.78, aplasta: 1 }, ab > 0 ? { bw: 0.6, bu: 0.18 * ab, bd: 0.4 * ab, bt: 0, bl: 0, abre: lerp(0.8, 1.15, ab), cejaA: ab, enf: 0 } : { bw: 0.4, bc: -0.1, bu: 0, bd: 0, abre: 0.6, cejaA: -0.1, enf: 0.35, mx: 0.8, my: -0.2 }));
  if (b > 0) { const w = (u) => [-0.4 + 0.12 * u, Math.max(0.02 + 0.03 * Math.abs(Math.sin(u * 16 - s * 9)), 0.5 - 1.9 * Math.pow(Math.max(0, u - 0.05), 1.15) + 0.5 * u * (1 - u) * (1 - tramo(v, 0.3, 0.7))), -0.3 + 2.1 * u]; U.tira(w, 0.42, b, 3.0); }
  const pide = tramo(s, m1, m1 + 0.12), p = A.guion(s, Object.assign({}, SONRIE, { x: 0.42, z: 0.2, ry: -0.35, mx: -0.6, mi: [0.5, 0.36, 0.14], md: [-0.5, 0.36, 0.14] }), [[m1 - 0.04, 0.12, { md: [-0.44, 0.6, 0.38], dd: [-0.5, 0, 0.8], pd: [0, 1, 0], fd: 0, lado: 0.12, bd: 0.12, bw: 0.28 }, 'g'], [TT + 0.04, 0.1, Object.assign({}, SUSTO, { lado: -0.1, ry: -0.05, md: [-0.42, 0.86, 0.26], mi: [0.42, 0.86, 0.26], dd: [0, 0.6, 0.6], pd: [0, 0, 1], pi: [0, 0, 1], fi: 0, mx: -0.4, my: -0.4 }), 'g'], [TT + 0.4, 0.16, { mi: [0.3, 0.42, 0.2], md: [-0.3, 0.42, 0.2], mx: 0, my: 0 }], [TT + 0.95, 0.12, Object.assign({}, PLANO, { ojoG: 1.08, pup: 0.9, abre: 0.8 })], [TT + 1.15, 0.1, { mx: 0.9 }], [TT + 1.35, 0.1, { mx: -0.9 }]]);
  if (s < m0 + 0.6) { p.y = c1.y; p.aplasta = c1.aplasta; } p.lado = (p.lado || 0) + 0.07 * Math.sin(s * 13) * tramo(s, TT + 0.36, TT + 0.5) * (1 - tramo(s, TT + 0.98, TT + 1.2)); p.ry += n > 0 && n < 6 ? 0.25 * Math.sin(s * 17) : 0; if (n > 0) { p.fi = 1; p.fd = 1; } U.uva(4, p);
  if (n > 0) U.vendas(n, { x: p.x, y: 0, z: p.z, ry: p.ry, lado: p.lado, esc: 1.02, boca: false });
  F.humo(s, TT, [-0.4, 0.55, 0.0, 1], 0.6, 9, [0, 0.2], 0.5); F.chispas(s, m0 + 0.02, [0.42, 0.06, 0.5], 0.6, 12);
};
// JUNIO · de un golpe de kárate parte la paga extra en dos; una mitad va a la hucha.
const M5 = function (s, T, W, X, F, A, U) {
  const [m0, m1, m2] = T.m, TK = m2 + 0.06, TS = TK + 0.46, v = Math.max(0, s - TK), w = s - TS, dos = s >= TS;
  if (!dos) camara(W, via(s, [[T.a, [0.5, 0.86, 4.4], [0.06, 0.78, 0]], [TK - 0.3, [0.3, 0.72, 4.0], [0.05, 0.78, 0], 'r'], [TK, [0.12, 0.62, 3.75], [0.02, 0.84, 0], 'g'], [TS, [0.0, 0.7, 3.95], [0.02, 0.76, 0], 'r']]), sacude(s, [[m0, 0.03], [TK, 0.14]])); else camara(W, via(s, [[TS, [-0.32, 1.02, 4.0], [0.02, 0.8, 0]], [T.b, [0.1, 0.94, 3.5], [0.04, 0.78, 0], 'r']]), sacude(s, [[TS + 0.16, 0.07]]));
  plato(5, s); torre(5, s, m0, 1, s < TK ? { bw: 0.24, abre: 1.1, mx: -0.4 } : dos ? Object.assign({}, RIE) : Object.assign({}, SUSTO));
  if (!dos) { const E = 1.0, te = 0.012 * Math.sin(s * 34) * tramo(s, m1, TK) * (s < TK ? 1 : 0); [1, -1].forEach((k, i) => U.media(i, { x: -0.2 + te + k * (1.5 * v), y: Math.max(0.3, 0.64 + 1.5 * v - 6 * v * v), z: 0.02 + 0.3 * v, rz: -k * 3.2 * v, ry: 0.1, esc: E }));
    const sa = tramo(s, TK - 0.26, TK), xg = lerp(0.6, 0.3, suave(sa)), yg = s < TK ? 0.62 * Math.sin(sa * PI * 0.62) / Math.sin(PI * 0.62) : Math.max(0, 0.62 * (1 - Math.pow(v / 0.2, 2)));
    const p = A.guion(s, Object.assign({}, { x: 0.6, z: 0.24, ry: -0.35, enf: 1, cejaT: 0.8, abre: 0.72, mx: -0.7, bw: 0.24, bc: -0.1, mi: [0.44, 0.52, 0.28], md: [-0.16, 0.66, 0.48], di: [-0.3, 1, 0.4], dd: [-0.3, 1, 0.4], fi: 0, fd: 0, ti: [0.24, 0, -0.06, 0], td: [-0.2, 0, 0.12, 0] }), [[m1 - 0.05, 0.2, { mi: [0.4, 0.98, 0.1], md: [-0.42, 0.62, 0.36], lado: -0.12, bw: 0.18, bu: 0.05, bd: 0.05 }], [TK - 0.26, 0.12, { bw: 0.4, bu: 0.14, bd: 0.3, bt: 0.7, md: [-0.3, 1.0, 0.18], lado: -0.2 }, 'g'], [TK - 0.08, 0.08, { md: [-0.52, 0.56, 0.34], dd: [-1, -0.2, 0.3], pd: [0, -1, 0], lado: 0.22 }, 'r'], [TK + 0.22, 0.12, { bw: 0.34, bu: 0, bd: 0.05, bc: 0.14, lado: 0.05 }]]);
    p.x = xg; p.y = yg; if (sa > 0 && v < 0.2) { p.ti = [0.13, 0.1, -0.1, 0]; p.td = [-0.13, 0.2, 0.1, 0]; } U.uva(5, p); F.golpe(0, s, TK, [-0.18, 1.12, 0.45], 0.36); F.chispas(s, TK, [-0.2, 0.9, 0.4], 1.1, 26); }
  else { const TM = TS + 0.16, cc = tramo(s, TS - 0.04, TM), b = 0.16 * imp(s, TM, 6); A.hucha(Object.assign({}, s < TM ? { abre: 1.2, my: 0.9, bw: 0.24, bu: 0.05, bd: 0.12, bc: 0 } : RIE, { x: -0.3, y: 0, z: 0.05, ry: 0.22, esc: 1.04, aplasta: 1 - b * Math.cos((s - TM) * 24), mon: 0 }));
    U.media(1, { x: -0.3 + 0.16, y: lerp(2.1, 1.3, cc * cc) - (s > TM ? 0.1 * tramo(s, TM, TM + 0.1) : 0) + (s > TM ? b * 0.6 : 0), z: 0.0, ry: 0.25, rz: s < TM ? 0.5 * (1 - cc) : 0.04 * Math.sin((s - TM) * 20) * imp(s, TM, 4), esc: 0.52 });
    const r = suave(tramo(w, 0.3, 0.48)) * (1 - suave(tramo(w, 0.72, 0.9))); U.uva(5, Object.assign({}, SONRIE, { x: 0.48, z: 0.3, ry: -0.2, incl: 0.55 * r, feliz: r > 0.3 ? 1 : 0, mi: [0.06, 0.5, 0.46], md: [-0.06, 0.5, 0.46], di: [0, 1, 0.2], dd: [0, 1, 0.2], pi: [-1, 0, 0], pd: [1, 0, 0], fi: 0, fd: 0, mx: -0.4 })); F.golpe(0, s, TM, [-0.16, 1.16, 0.4], 0.2); F.chispas(s, TM, [-0.16, 1.14, 0.4], 0.8, 18);}
};
// JULIO · en el flotador «PAGADAS», gafas de sol y manos en la nuca; la aleta «PLAZOS» le da vueltas y ella le da un capón.
const M6 = function (s, T, W, X, F, A, U) {
  const [m0, m1, m2] = T.m, TB = m2 + 0.34, v = Math.max(0, s - TB), ag = 0.3, ba = 0.03 * Math.sin(s * 3.1), TQ = TB - 0.28, fi = 1.42 - 4.9 * Math.pow(1 - tramo(s, T.a, TQ), 1.35), sus = s > m2 - 0.06 && s < TB + 0.1;
  camara(W, via(s, [[T.a, [0.45, 1.22, 4.4], [0, 0.84, 0]], [m2 - 0.05, [0.2, 1.05, 3.95], [0, 0.82, 0], 'r'], [TB, [-0.1, 0.9, 3.7], [0, 0.8, 0.1], 'r'], [T.b, [-0.3, 1.02, 3.95], [0, 0.82, 0], 'r']]), sacude(s, [[m0, 0.02], [TB, 0.08]]));
  plato(6, s, { luz: 0.2, sol: 1.1, confeti: false, cal: [0.9, 1.2, 2.2, 1.8, 0xfff0b0] }); torre(6, s, m0, 1, s < m2 ? Object.assign({}, SONRIE, { mx: -0.3 }) : v > 0 ? Object.assign({}, RIE) : Object.assign({}, SUSTO)); U.agua(s, { y: ag });
  const F1 = s < TB ? fi : 1.42 + 0.1 * Math.sin(v * 9), hu = v > 0.1 ? 1.9 * (v - 0.1) : 0; U.aleta({ x: 0.98 * Math.cos(F1), y: ag + 0.08 + 0.03 * Math.sin(s * 8) - hu, z: 0.16 + 0.82 * Math.sin(F1), ry: s < TB ? 1.5708 - F1 : 0.15, rz: s < TB ? 0.06 * Math.sin(s * 7) : -0.5 * imp(s, TB, 1) * Math.sin(v * 13), esc: 0.8 });
  U.flotador({ x: 0, y: ag + 0.13 + ba, z: 0, ry: 0.14 * Math.sin(s * 1.6), rz: 0.04 * Math.sin(s * 2.4), rx: 0.05, esc: 0.98 });
  const p = A.guion(s, Object.assign({}, SONRIE, { x: 0, z: 0, gaf: 1, incl: -0.16, mi: [0.42, 0.96, -0.12], md: [-0.42, 0.96, -0.12], ci: [1, 0.2, 0], cd: [-1, 0.2, 0], fi: 0.3, fd: 0.3, lado: 0 }), [[m2 - 0.06, 0.1, Object.assign({}, SUSTO, { gaf: 0, incl: 0, mi: [0.44, 0.86, 0.26], md: [-0.44, 0.86, 0.26], fi: 0, fd: 0, mx: 0.7, my: -0.5 }), 'g'], [TB - 0.2, 0.1, { mx: 0.6, my: -0.6, mi: [0.4, 1.04, 0.16], lado: 0.08, enf: 0.8, cejaT: 0.7, bd: 0.05, bu: 0.05, bw: 0.24 }, 'g'], [TB - 0.07, 0.07, { mi: [0.3, 0.54, 0.52], fi: 1, incl: 0.16, lado: -0.06 }, 'r'], [TB + 0.22, 0.12, Object.assign({}, SONRIE, { enf: 0, cejaT: 0, gaf: 1, incl: -0.1, ojoG: 1, pup: 1, md: [-0.42, 0.96, -0.12], mi: [0.42, 0.96, -0.12], fi: 0.3, fd: 0.3 }), 'g']]);
  p.y = 0.15 + ba + (sus ? 0.06 : 0) + 0.06 * imp(s, m2 - 0.06, 5); p.ti = [0.13, 0.1, 0.1, 0]; p.td = [-0.13, 0.1, 0.1, 0]; if (sus) p.aplasta = 1.05 + 0.02 * Math.sin(s * 60); U.uva(6, p);
  F.golpe(0, s, TB, [0.36, 0.92, 1.15], 0.19); F.chispas(s, TB + 0.12, [0.2, ag + 0.1, 1.1], 0.8, 20);
};
// AGOSTO · etiqueta que te crio: «SE VENDE» a la tele, a la guitarra… y al reloj, que se indigna.
const M7 = function (s, T, W, X, F, A, U) {
  const [m0, m1, m2] = T.m, t1 = m1 + 0.02, t2 = m1 + 0.36, t3 = m2 + 0.34, v = Math.max(0, s - t3), im = (t) => imp(s, t, 8) * Math.sin((s - t) * 34);
  camara(W, via(s, [[T.a, [-0.5, 1.0, 4.5], [0, 0.86, 0]], [t1, [-0.3, 0.92, 4.1], [-0.02, 0.84, 0], 'r'], [t2, [0.2, 0.92, 4.0], [0.03, 0.84, 0], 'r'], [t3 - 0.16, [0.12, 1.0, 4.1], [0, 0.9, 0], 'r'], [t3 + 0.12, [0.02, 1.12, 3.5], [0, 1.02, 0], 'g'], [T.b, [-0.08, 1.12, 3.2], [0, 1.02, 0], 'r']]), sacude(s, [[m0, 0.03], [t1, 0.04], [t2, 0.04], [t3, 0.07]]));
  plato(7, s); const R = Object.assign({ x: 0, y: 0, z: -1.05, esc: 0.66, hora: 8, minu: 0, bw: 0.3, my: -0.5 }, dong(s, m0, 1), v > 0 ? { enf: 1, cejaT: 1, bw: 0.3, bu: 0.1, bc: -0.18, bd: 0.2 + 0.06 * Math.sin(s * 40), bt: 0.8, risa: 0, mx: 0, my: s > t3 + 0.12 ? 0.75 : -0.5, abre: 1.15, rubor: 1, mi: [0.9, 1.5, 0.4], md: [-0.9, 1.5, 0.4], fi: 0, fd: 0, aplasta: 1 + 0.07 * im(t3) } : { bc: 0.16, mx: s < t2 ? -0.7 : 0.7, risa: 0.4 }); U.reloj(R);
  U.tele({ x: -0.56, y: 0, z: -0.02, ry: 0.22, rz: 0.06 * im(t1), esc: 0.94 }); U.guitarra({ x: 0.58, y: 0.03, z: -0.05, ry: -0.2, rz: -0.12 + 0.08 * im(t2), esc: 0.92 });
  const vu = (t, dur) => suave(tramo(s, t - dur, t)), pega = (i, t, A0, B, o) => { if (s < t - 0.14) return; const k = vu(t, 0.14); U.vende(i, Object.assign({ x: lerp(A0[0], B[0], k), y: lerp(A0[1], B[1], k) + 0.12 * Math.sin(PI * k), z: lerp(A0[2], B[2], k), rz: lerp(2.2, o.r, k) + 0.12 * im(t), ry: o.ry, esc: o.e }, {})); };
  const xg = lerp(lerp(-0.06, -0.12, vu(t1, 0.2)), 0.12, suave(tramo(s, t1 + 0.1, t2 - 0.08))) * (1 - suave(tramo(s, t2 + 0.12, t2 + 0.34)));
  pega(0, t1, [xg - 0.3, 0.8, 0.6], [-0.6, 0.5, 0.34], { r: 0.12, ry: 0.2, e: 1 }); pega(1, t2, [xg + 0.3, 0.8, 0.6], [0.56, 0.36, 0.2], { r: -0.16, ry: -0.2, e: 1 }); pega(2, t3, [0.2, 1.05, 0.5], [0, 1.6, -0.68], { r: 0.08, ry: 0, e: 0.92 });
  const p = A.guion(s, Object.assign({}, SONRIE, { x: xg, z: 0.4, ry: 0, guina: 0, mi: [0.42, 0.5, 0.36], md: [-0.42, 0.5, 0.36], fi: 0.6, fd: 0.6 }), [[t1 - 0.18, 0.1, { md: [-0.5, 0.86, 0.2], mx: -0.7 }, 'g'], [t1 - 0.08, 0.08, { md: [-0.7, 0.52, 0.2], lado: 0.2, fd: 0, bw: 0.36, bd: 0.12 }, 'r'], [t2 - 0.2, 0.1, { md: [-0.44, 0.4, 0.2], fd: 0.6, mi: [0.5, 0.86, 0.2], mx: 0.7, lado: 0 }, 'g'], [t2 - 0.08, 0.08, { mi: [0.7, 0.42, 0.2], lado: -0.2, fi: 0 }, 'r'], [t2 + 0.14, 0.14, { mi: [0.3, 0.9, 0.36], lado: 0, mx: 0, my: 0.6, fi: 0.7, ry: 0.4 }], [t3 - 0.18, 0.08, { mi: [0.42, 1.06, 0.1], fi: 0, lado: 0.1 }, 'g'], [t3 + 0.16, 0.14, Object.assign({}, CONTENTO, { ry: 0, my: 0, guina: 1, mi: [0.5, 0.62, 0.36], pi: [0, 1, 0], di: [0.4, 0, 1], md: [-0.5, 0.62, 0.36], pd: [0, 1, 0], dd: [-0.4, 0, 1], bd: 0.12 }), 'g']]);
  p.y = -0.02 + saltito(s, t1 + 0.12, 0.2, 0.12) + saltito(s, t3 - 0.2, 0.3, 0.16); if (s > t3 + 0.1) p.y -= 0.28 * suave(tramo(s, t3 + 0.1, t3 + 0.3)); p.y = Math.max(p.y, -0.32); U.uva(7, p);
  F.chispas(s, t1, [-0.6, 0.5, 0.45], 0.6, 12); F.chispas(s, t2, [0.56, 0.4, 0.4], 0.6, 12); F.golpe(0, s, t3, [0.0, 1.6, -0.4], 0.22);
};
// SEPTIEMBRE · abre un libro usado y de dentro sale, literalmente, una segunda mano: chocan los cinco.
const M8 = function (s, T, W, X, F, A, U) {
  const [m0, m1, m2] = T.m, TA = m1 - 0.04, TM = m2 + 0.02, TH = m2 + 0.4, v = Math.max(0, s - TH), ab = lerp(0.62, 0.2, rebote(tramo(s, TA - 0.06, TA + 0.2))), u = suave(tramo(s, TM, TM + 0.16)), g = suave(tramo(s, TH - 0.12, TH));
  camara(W, via(s, [[T.a, [0.5, 1.02, 4.5], [0.06, 0.84, 0]], [TM, [0.28, 0.94, 4.1], [0.05, 0.82, 0], 'r'], [TH, [0.0, 0.86, 3.85], [0.02, 0.82, 0.1], 'r'], [T.b, [-0.2, 0.96, 4.1], [0.05, 0.84, 0], 'r']]), sacude(s, [[m0, 0.04], [TH, 0.09]]));
  plato(8, s); torre(8, s, m0, -1, s < TM ? { mx: 0.5 } : Object.assign({}, SUSTO, { mx: 0.6 }));
  const c = cae1(s, m0); U.libro({ x: 0.12, y: Math.max(0, c.y * 0.8), z: -0.12, ry: -0.14, esc: 1.0, ab: ab + 0.05 * Math.sin(s * 8) * (s > TA ? 1 : 0), mano: u, punta: [lerp(-0.02, -0.4, g), lerp(1.0, 0.8, g) + 0.05 * imp(s, TH, 6) * Math.sin(v * 30), lerp(0.62, 0.72, g)], di: [lerp(0, -0.35, g), 1, lerp(0.2, 0.1, g)], pi: [-1, 0, 0.4], fi: s < TH - 0.12 ? 0.25 + 0.25 * Math.sin(s * 22) : 0, cx: 0.34, pega: s > TA });
  const p = A.guion(s, Object.assign({}, SONRIE, { x: -0.5, z: 0.32, ry: 0.3, mx: 0.85, my: 0.0, mi: [0.34, 0.5, 0.4], md: [-0.44, 0.4, 0.2], fi: 0.3 }), [[TM - 0.02, 0.1, Object.assign({}, SUSTO, { lado: 0.2, ry: 0.15, mi: [0.4, 0.9, 0.2], md: [-0.42, 0.88, 0.2], fi: 0, fd: 0, mx: 0.7 }), 'g'], [TH - 0.2, 0.1, Object.assign({}, CONTENTO, { ojoG: 1, pup: 1, cejaT: 0, lado: 0.12, mi: [0.3, 1.02, 0.08], md: [-0.42, 0.42, 0.24], fd: 0.6 })], [TH - 0.09, 0.09, { mi: [0.36, 0.84, 0.42], di: [0.2, 1, 0.1], pi: [1, 0, 0.3], lado: -0.12 }, 'r'], [TH + 0.2, 0.16, Object.assign({}, RIE, { lado: 0 })]]);
  if (s < TM) { p.mx = 0.62 + 0.3 * Math.sin(s * 8.5); p.lado = (p.lado || 0) + 0.05 * Math.sin(s * 8.5); } p.capa = 0.6 * Math.sin(s * 5) + imp(s, TH, 3); p.y = saltito(s, TM - 0.02, 0.26, 0.1) + saltito(s, TH + 0.12, 0.34, 0.14); p.aplasta = 1 + 0.06 * imp(s, TH, 6) * Math.sin(v * 28); U.uva(8, p);
  F.golpe(0, s, TH, [-0.16, 0.94, 0.85], 0.3); F.chispas(s, TH, [-0.16, 0.94, 0.9], 1, 22); F.humo(s, TA, [0.2, 0.5, 0.5, 1], 0.8, 10, [0, 0.4], 0.6);
};
// OCTUBRE · se prueba casas como sombreros: la de €€€ la aplasta, la de €€ no la convence y la de € le queda de cine. El reloj hace de espejo.
const M9 = function (s, T, W, X, F, A, U) {
  const [m0, m1, m2] = T.m, H = [m0 + 0.02, m1 + 0.5, m2 + 0.22], E = [1.3, 1.0, 0.76], j = s < H[1] - 0.12 ? 0 : s < H[2] - 0.12 ? 1 : 2, ult = Math.max(0, s - H[2]);
  camara(W, via(s, [[T.a, [0.4, 1.1, 4.5], [0, 0.88, 0]], [H[1], [0.15, 0.98, 4.1], [0, 0.88, 0], 'r'], [H[2], [-0.1, 0.94, 3.9], [0, 0.88, 0], 'r'], [T.b, [-0.24, 1.02, 3.35], [0, 0.82, 0], 'r']]), sacude(s, [[H[0], 0.1], [H[1], 0.05], [H[2], 0.03]]));
  plato(9, s); torre(9, s, m0, -1, ult > 0 ? Object.assign({}, CONTENTO, { mx: 0.5, giro: 0, incl: 0.1 * Math.abs(Math.sin(ult * 9)), mi: [0.95, 1.7, 0.4], fi: 1, di: [0, 1, 0] }) : { enf: 0.3, bc: -0.12, mx: 0.5, giro: s > H[0] + 0.2 ? 0.32 * Math.sin((s - H[0]) * 11) : 0, abre: 0.7 });
  const pes = [0.24, 0.12, 0.03], ap = 1 - pes[j] * (s < H[j] ? 0 : 1) - pes[j] * 0.8 * imp(s, H[j], 9) * Math.cos((s - H[j]) * 26) + (s < H[j] && j ? 0.06 : 0), alto = 0.95 * ap;
  E.forEach((e, i) => { const t = H[i], t2 = i < 2 ? H[i + 1] - 0.1 : 99; if (s < t - 0.16 || s > t2 + 0.5) return; const k = tramo(s, t - 0.14, t), q = Math.max(0, s - t2), d = i ? 1 : -1; U.casita(i, { x: d * 3.4 * q, y: (s < t ? lerp(2.0, alto, k * k) : alto) + 1.6 * q - 5 * q * q, z: 0.02 + 0.3 * q, rz: 0.05 * Math.sin(s * 6) + (i ? 0.02 : -0.05) - d * 7 * q, ry: i === 2 ? 0.1 : 0.05 * Math.sin(s * 5), esc: e }); });
  const p = A.guion(s, Object.assign({}, { x: 0, z: 0.0, bw: 0.24, bc: 0.05, my: 0.7, mi: [0.5, 0.8, 0.14], md: [-0.5, 0.8, 0.14], fi: 0.1, fd: 0.1 }), [[H[0], 0.08, Object.assign({}, DOLOR, { ti: [0.2, 0, 0, 0], td: [-0.2, 0, 0, 0], mi: [0.42, 0.94, 0.1], md: [-0.42, 0.94, 0.1], rubor: 1 }), 'g'], [H[1] - 0.1, 0.1, { prieto: 0, bw: 0.28, bu: 0.04, bd: 0.08, bt: 0, abre: 1.1, my: 0.8, cejaT: 0, ti: [0.13, 0, 0.03, 0], td: [-0.13, 0, 0.03, 0], mi: [0.5, 0.8, 0.14], md: [-0.5, 0.8, 0.14], rubor: 0 }], [H[1] + 0.05, 0.12, Object.assign({}, PLANO, { my: 0.2, mx: -0.6, bc: -0.12, lado: 0.07, mi: [0.44, 0.34, 0.16], md: [-0.44, 0.34, 0.16] })], [H[2] - 0.1, 0.1, { abre: 1.1, my: 0.8, mx: 0, lado: 0 }], [H[2] + 0.05, 0.12, Object.assign({}, CONTENTO, { my: 0, mx: 0, abre: 1, cejaT: 0, mi: [0.46, 0.94, 0.14], md: [-0.4, 0.36, 0.22], fi: 0.3, fd: 0.7 }), 'g'], [H[2] + 0.4, 0.08, { guina: 1, lado: -0.1 }], [H[2] + 0.95, 0.12, { guina: 0, lado: 0.06 }]]);
  p.aplasta = ap; U.uva(9, p); F.golpe(0, s, H[0], [0.0, 0.9, 0.6], 0.3); F.humo(s, H[0], [0, 0.04, 0.35, 1], 0.9, 12, [0, 0.1], 0.5); F.chispas(s, H[2] + 0.02, [0, 1.15, 0.5], 1, 24);
};
// NOVIEMBRE · apunta «100 €» en su libreta; el precio se infla a 150 € cuando cree que nadie mira y vuelve con «¡OFERTA! 100 €». Pillado.
const M10 = function (s, T, W, X, F, A, U) {
  const [m0, m1, m2] = T.m, TI = m1 + 0.62, TO = m2 + 0.3, TP = m2 + 0.86, inf = suave(tramo(s, TI, TI + 0.16)) - suave(tramo(s, TO - 0.08, TO + 0.06)), v = Math.max(0, s - TP);
  camara(W, via(s, [[T.a, [0.6, 1.0, 4.5], [0.06, 0.86, 0]], [TI, [0.46, 0.94, 4.2], [0.07, 0.84, 0], 'r'], [TO, [0.34, 0.9, 4.05], [0.07, 0.84, 0], 'r'], [TP, [0.24, 0.92, 4.05], [0.06, 0.84, 0], 'r'], [TP + 0.14, [0.14, 0.94, 3.85], [0.03, 0.84, 0], 'g'], [T.b, [0.02, 0.96, 3.75], [0.02, 0.84, 0], 'r']]), sacude(s, [[m0, 0.03], [TI + 0.1, 0.03], [TO, 0.08], [TP, 0.06]]));
  plato(10, s, { luz: 0.18 }); torre(10, s, m0, -1, v > 0 ? Object.assign({}, RIE, { mx: 0.6 }) : inf > 0.2 ? Object.assign({}, SUSTO, { mx: 0.6 }) : { mx: 0.5 });
  const sil = s < TI ? 1 : 0, tx = s < TI + 0.06 ? { txt: '100 €', css: '#1b2a4a' } : s < TO ? { txt: '150 €', css: '#c8102e' } : { txt: '100 €', tach: '150 €', css: '#c8102e' };
  const q = A.guion(s, { bw: 0.12, bu: 0.05, bd: 0.05, bc: 0, mx: 0.8, my: 0.8, abre: 0.9 }, [[TI - 0.3, 0.12, { mx: -0.9, my: -0.1, abre: 0.62 }], [TI - 0.02, 0.1, { bw: 0.4, bc: 0.2, bt: 0.7, bd: 0.04, bu: 0, enf: 0.7, cejaT: 0.6, mx: 0.3 }, 'g'], [TO - 0.04, 0.1, Object.assign({}, CONTENTO, { mx: 0, my: 0, enf: 0, cejaT: -0.2, abre: 1 }), 'g'], [TP + 0.02, 0.1, Object.assign({}, SUSTO, { mx: -0.9, my: -0.2, bw: 0.26, bc: -0.14, bt: 0.7 }), 'g']]);
  U.precio(Object.assign({ x: 0.66, y: 0.02 + 0.03 * Math.sin(s * 5) * sil, z: -0.12, ry: -0.16, rz: 0.03 * Math.sin(s * 4) + 0.05 * inf + (v > 0 ? tembla(s, 0.012) : 0), esc: 0.69 * (1 + 0.24 * inf + 0.06 * imp(s, TO, 7) * Math.sin((s - TO) * 30)), aplasta: 1 }, q, tx));
  if (s > TO - 0.12) { const k = tramo(s, TO - 0.12, TO); U.oferta({ x: lerp(1.0, 0.64, k), y: lerp(1.7, 1.05, k), z: lerp(1.0, 0.16, k), rz: lerp(-1.2, 0.16, k) + 0.1 * imp(s, TO, 5) * Math.sin((s - TO) * 26), esc: lerp(1.8, 0.5, k) }); }
  const en = suave(tramo(s, TP - 0.16, TP)), esc = s > m1 && s < TI - 0.1 ? 1 : 0; const p = A.guion(s, Object.assign({}, SONRIE, { x: -0.55, z: 0.14, esc: 0.94, ry: 0.2, mx: 0.7, my: 0.1, mi: [0.1, 0.32, 0.5], md: [-0.22, 0.22, 0.42], fi: 0.8, fd: 0.7 }), [[m1 - 0.06, 0.1, { mx: -0.1, my: -0.8, incl: 0.1, bt: 0.8, bw: 0.24, bd: 0.03 }], [TI - 0.12, 0.12, { mx: 0.3, my: 0.8, incl: 0, lado: 0.08, bw: 0.16, bc: 0.02, bt: 0, bd: 0 }], [TO + 0.02, 0.12, { mx: 0.9, my: 0.1, abre: 0.6, cejaA: 0.4, lado: 0 }], [TP - 0.16, 0.14, Object.assign({}, CONTENTO, { mx: 0, my: 0, abre: 1, enf: 0.35, cejaT: 0.4, md: [0.0, 0.98, 0.3], mi: [0.5, 0.44, 0.3], di: [1, 0.2, 0.3], fi: 0.75, ry: 0.05 }), 'g']]);
  p.aplasta = 1 + 0.05 * imp(s, TP, 6) * Math.sin(v * 26); U.uva(10, p);
  const ma = U.manoDe(10, false); U.libreta({ x: lerp(-0.52, ma[0] - 0.02, en), y: lerp(0.25, ma[1] + 0.1, en), z: lerp(0.74, ma[2] + 0.06, en), rx: lerp(-0.72, -0.05, en), ry: lerp(0.25, 0.08, en), rz: lerp(0.08, -0.06, en) + 0.08 * imp(s, TP, 5) * Math.sin(v * 24), esc: lerp(0.68, 0.92, en) });
  if (s < TP - 0.1) { const wr = esc * 0.05, mb = U.manoDe(10, true); U.boli({ x: lerp(mb[0] - 0.08, -0.47 + wr * Math.sin(s * 23), esc), y: lerp(mb[1] - 0.1, 0.27 + wr * 0.5 * Math.sin(s * 37), esc), z: lerp(mb[2] + 0.02, 0.8, esc), rz: -0.32, rx: 0.35, esc: 0.58 }); }
  F.humo(s, TI + 0.04, [0.4, 0.6, 0.1], 0.8, 10, null, 0.5); F.golpe(0, s, TO, [0.64, 1.05, 0.4], 0.19); F.chispas(s, TP, [ma[0], ma[1] + 0.2, 0.7], 0.9, 20);
};
// DICIEMBRE · la valiente de la capa y la de enero firman las dos mitades del décimo y se abrazan.
const M11 = function (s, T, W, X, F, A, U) {
  const [m0, m1, m2] = T.m, S1 = m1 + 0.22, S2 = m2 - 0.02, v = Math.max(0, s - (S2 + 0.5)), f1 = tramo(s, S1, S1 + 0.4), f2 = tramo(s, S2, S2 + 0.42), c = cae1(s, m0 + 0.02), c2 = cae1(s, m0 + 0.12);
  camara(W, via(s, [[T.a, [-0.4, 1.06, 4.5], [0, 0.78, 0]], [S1, [-0.18, 0.92, 4.1], [-0.02, 0.76, 0], 'r'], [S2, [0.16, 0.88, 3.85], [0.03, 0.75, 0], 'r'], [S2 + 0.5, [0.05, 0.88, 3.7], [0, 0.75, 0], 'r'], [T.b, [0, 0.94, 4.05], [0, 0.82, 0], 'r']]), sacude(s, [[m0 + 0.02, 0.05], [m0 + 0.12, 0.05], [S2 + 0.5, 0.04]]));
  plato(11, s, { luz: 0.22 }); torre(11, s, m0, 0, Object.assign({ z: -1.55, x: 0 }, v > 0 ? RIE : { mx: Math.sin(s * 4) * 0.5 }));
  const su = 0.05 * imp(s, S2 + 0.5, 4) * Math.sin(v * 20); U.decimo({ x: 0, y: 0.4 + su, z: 0.5, rx: -0.12, rz: 0.012 * Math.sin(s * 5), esc: 0.63, f1, f2 });
  const cara = (k, S, f) => A.guion(s, Object.assign({}, SONRIE, { mx: k * -0.4, my: -0.4 }), [[S - 0.1, 0.1, { my: -0.8, mx: -k * 0.2, bt: 0.8, bd: 0.03, bw: 0.24, incl: 0.08 }], [S + 0.42, 0.12, { my: 0, mx: -k * 0.8, bt: 0, bd: 0, incl: 0, bw: 0.36 }], [S2 + 0.5, 0.12, Object.assign({}, CONTENTO, { feliz: 1, lado: k * 0.16, mx: 0 }), 'g']]);
  const pa = cara(-1, S1), pb = cara(1, S2); Object.assign(pa, { x: -0.4, z: 0.12, ry: 0.12, capa: 0.35 + 0.25 * Math.sin(s * 3), fase: s, mi: [0.24, 0.42, 0.44], md: [-0.26, 0.44, 0.44], fi: 0.9, fd: 0.9 }); Object.assign(pb, { x: 0.4, z: 0.12, ry: -0.12, mi: [0.26, 0.44, 0.44], md: [-0.24, 0.42, 0.44], fi: 0.9, fd: 0.9 });
  if (s < m0 + 0.7) { pa.y = c.y; pa.aplasta = c.aplasta; pb.y = c2.y; pb.aplasta = c2.aplasta; } else if (v > 0) { pa.y = saltito(v, 0.02, 0.32, 0.12); pb.y = saltito(v, 0.08, 0.32, 0.12); }
  pa.y = (pa.y || 0) + 0.3; pb.y = (pb.y || 0) + 0.3; [pa, pb].forEach((q, i) => { q.mi = i ? [0.1, 0.12, 0.42] : [0.24, 0.3, 0.2]; q.md = i ? [-0.24, 0.3, 0.2] : [-0.1, 0.12, 0.42]; q.fi = q.fd = 0.9; }); U.uva(11, pa); U.uva(0, pb);
  const firma = (S, f, x0) => { if (s < S - 0.12 || s > S + 0.56) return; const e = Math.min(tramo(s, S - 0.12, S - 0.02), 1 - tramo(s, S + 0.46, S + 0.56)); U.boli({ x: x0 + 0.21 * f, y: 0.29 + 0.02 * Math.sin(s * 60) + 0.3 * (1 - e), z: 0.62 + 0.2 * (1 - e), rz: -0.5, rx: 0.5, esc: 0.72 }); }; firma(S1, f1, -0.36); firma(S2, f2, 0.09);
  F.corazones(s, S2 + 0.5, T.b, [0, 1.15, 0.4], 0.7, 9); F.chispas(s, m0 + 0.02, [-0.4, 0.05, 0.4], 0.6, 12); F.chispas(s, m0 + 0.12, [0.4, 0.05, 0.4], 0.6, 12);
};

// ——— la foto de familia: el reloj con la bandeja y el cartel. gi: giro del cartel · q(i): cara de cada uva · r: cara del reloj ———
const FOTO = function (s, W, U, o) {
  U.escenario({ color: 0x2c1f74, luz: 0.2, t: s }); W.X.luz({ hemi: 0.55, sol: 0.88, solC: 0xfff0d8, contra: 0.7, fondo: 0x1a1250, suelo: 0x2c1f74, cal: [1.1, 0.3, 1.5, 2.6, 0xffdca0], col: [1.2, -1.8, 2.6, -1.2, 0x8a6bff] }); W.X.sombra(2.8, 0, 0.8, 0.3);
  const ba = o.ba || 0; U.reloj(Object.assign({ x: 0, y: 0, z: 0, hora: 12, minu: 0, mi: [0.9, 0.7 + ba, 0.78], md: [-0.9, 0.7 + ba, 0.78], pi: [0, 1, 0], pd: [0, 1, 0], di: [0.2, 0, 1], dd: [-0.2, 0, 1], fi: 0.3, fd: 0.3 }, o.r));
  U.bandeja({ x: 0, y: 0.6 + ba, z: 0.95, esc: 1 }, o.q); const g = o.gi || 0; CARTEL({ x: 0, y: 0.34 + ba * 0.6, z: 1.34, rx: PI * g - 0.06, rz: o.rz || 0, esc: 1 });
};
// 0 · Gancho (0–2,4 s, se entiende sin sonido): 0,00 suena la campana y las doce uvas pegan un bote en la bandeja, con el cartel «12 UVAS PARA TU DINERO» · «para tu dinero»: el reloj
// se come una y escupe una moneda a cámara · «Una al mes»: el cartel gira («1 AL MES») y las demás miran el hueco.
const E0 = function (t, s, e, W, X, F, A, U) {
  const M = e.seg[0].marcas, TA = M[0] - 0.12, TE = M[0] + 0.14, TS = M[0] + 0.46, TC = M[1] - 0.1, fin = e.fin - e.ini, plano = s < TA ? 0 : s < TC ? 1 : 2, v = Math.max(0, s - TE), w = Math.max(0, s - TS);
  camara(W, via(s, [
    [[0, [0.0, 1.46, 6.0], [0, 1.12, 0.6]], [0.3, [0.0, 1.42, 5.75], [0, 1.1, 0.6], 'r'], [0.46, [0.02, 1.3, 5.1], [0, 1.0, 0.7], 'g'], [TA, [0.04, 1.26, 4.95], [0, 0.98, 0.7], 'r']],
    [[TA, [0.4, 1.62, 4.1], [-0.06, 1.66, 0.4]], [TS, [0.16, 1.62, 3.7], [-0.02, 1.68, 0.4], 'r'], [TC, [0.05, 1.66, 3.95], [0, 1.68, 0.4], 'r']],
    [[TC, [-0.4, 1.1, 5.3], [0, 0.86, 0.8]], [fin, [-0.12, 1.04, 4.85], [0, 0.82, 0.9], 'r']]
  ][plano]), sacude(s, [[0, 0.06], [0.36, 0.05], [TE + 0.05, 0.05], [TS, 0.08], [TC + 0.12, 0.1]]));
  const D = plano === 0 ? dong(s, -0.05, 1.3) : {}, come = plano > 0, hu = (i) => i * 0.37;
  const uv = (i) => { if (i === 0 && come) return null; if (plano < 2) { const b = saltito(s, 0.01 + 0.02 * (i % 5), 0.24, 0.16 + 0.05 * (i % 3)) + saltito(s, 0.38 + 0.015 * (i % 4), 0.2, 0.1); return Object.assign({}, SUSTO, { y: b, mx: plano ? -0.7 : 0.25 * Math.sin(s * 9 + i), my: plano ? 0.7 : 0.75, lado: 0.07 * Math.sin(s * 31 + hu(i)), mi: [0.4, 0.92, 0.2], md: [-0.4, 0.92, 0.2], fi: 0, fd: 0, aplasta: 1 + 0.05 * Math.sin(s * 40 + i), bd: 0.27 + 0.05 * Math.sin(s * 50 + i), capa: 0.5, fase: s }); }
    const k = i === 1 ? 1 : 0, d = rebote(tramo(s, TC + 0.04 * (i % 4), TC + 0.2 + 0.04 * (i % 4))); return Object.assign({}, i === 4 || i === 1 ? SUSTO : { bw: 0.14, bu: 0.04, bd: 0.06, bc: 0, abre: 1.12, pup: 0.75, cejaA: 1, cejaT: -0.5 }, { mx: i % 4 === 0 ? 0 : -0.85 * d, my: i === 4 || i === 8 ? -0.8 : -0.1, giro: -0.28 * d * (i % 4 ? 1 : 0), y: 0.03 * Math.abs(Math.sin(s * 9 + i)), mi: k ? [0.3, 0.72, 0.34] : [0.4, 0.4, 0.22], md: k ? [-0.3, 0.72, 0.34] : [-0.4, 0.4, 0.22], capa: 0.3, fase: s }); };
  const r = plano === 0 ? { bw: 0.46, bu: 0.1, bd: 0.42 + 0.05 * Math.sin(s * 23), bt: 0.5, bl: 0.7, risa: 1, my: -0.75, abre: 1.1, cejaA: 0.7, enf: 0.35, aplasta: 1 + 0.03 * imp(s, 0, 5) * Math.sin(s * 30) }
    : plano === 1 ? A.guion(s, { bw: 0.42, bu: 0.14, bd: 0.5, bt: 0.5, bl: 0.75, risa: 1, mx: -0.6, my: 0.45, abre: 1.12, cejaA: 0.9, enf: 0.3, incl: -0.06, md: [-0.6, 2.0, 0.98], dd: [0.34, -1, 0.12], pd: [0, 0, -1], fd: 0.2 }, [[TE - 0.03, 0.08, { md: [-0.24, 1.98, 0.8], fd: 0.1 }, 'r'], [TE + 0.07, 0.07, { bu: 0, bd: 0.02, bw: 0.3, bl: 0, bt: 0, bc: 0.05, mx: 0, my: 0, incl: 0, prieto: 1, md: [-0.86, 1.1, 0.5], dd: [0, 0, 0] }, 'g'], [TS - 0.05, 0.05, { prieto: 0, abre: 1.3, bw: 0.22, bu: 0.16, bd: 0.2, incl: 0.12, cejaA: 1.3, enf: 0 }, 'r'], [TS + 0.18, 0.12, { bw: 0.4, bu: 0, bd: 0.05, bc: 0.18, abre: 1, incl: 0 }]])
      : { bw: 0.42, bc: 0.2, bd: 0.1, bt: 0.3, bl: 0.6, risa: 1, my: -0.7, mx: 0.2 * Math.sin(s * 7), enf: 0.3, cejaA: 0.5 };
  if (plano === 1 && s > TE + 0.08 && s < TS) r.aplasta = 1 + 0.04 * Math.sin((s - TE) * 44);
  FOTO(s, W, U, { ba: plano === 0 ? 0.03 * imp(s, 0, 5) * Math.sin(s * 34) : 0, r: Object.assign({}, D, r), q: uv, gi: plano === 2 ? suave(tramo(s, TC + 0.0, TC + 0.16)) + 0.05 * imp(s, TC + 0.16, 6) * Math.sin((s - TC) * 30) : 0, rz: plano === 0 ? 0.03 * imp(s, 0, 4) * Math.sin(s * 26) : 0 });
  if (plano === 1) {
    if (s < TE + 0.07) { const u = tramo(s, TE - 0.02, TE + 0.07), h = 0; U.uva(0, Object.assign({}, SUSTO, { x: lerp(-0.52, 0, u), y: lerp(1.27, 1.68, u), z: lerp(0.84, 0.5, u), esc: 0.52 * (1 - 0.85 * u), lado: 0.12 * Math.sin(s * 25), rrz: 0, mx: 0.6, my: 0.2, mi: [0.45, 0.9, 0.2], md: [-0.4, 1.0, 0.16], fi: 0, fd: 0, ti: [0.13, 0.03, 0.12 * Math.sin(s * 34), 0], td: [-0.13, 0.03, -0.12 * Math.sin(s * 34), 0] })); }
    if (s > TS) { const k = w / 0.42; if (k < 1) X.moneda(0.02 + 0.03 * k, 1.68 + 0.1 * Math.sin(k * PI), lerp(0.55, 3.15, Math.pow(k, 0.8)), 1.5708, 1.5708, 0.55 * Math.sin(k * 8) * (1 - 0.6 * k), 1.0 + 0.5 * k); for (let i = 0; i < 9; i++) { const a = 6.283 * X.azarDe(i, 3), q = Math.max(0, w - 0.02 * i); if (q > 0) X.moneda(0.5 * q * 2.4 * Math.cos(a), 1.68 + 1.2 * q * Math.sin(a) + 1.3 * q - 4 * q * q, 0.6 + 3.4 * q, 1.2 + 9 * q, 7 * q + i, 0, 0.5); } }
    F.humo(s, TE + 0.07, [0, 1.7, 0.6], 0.4, 8, null, 0.35); F.chispas(s, TS, [0, 1.7, 0.7], 1.2, 26);
  }
  if (plano === 2) { F.golpe(0, s, TC + 0.14, [0.72, 0.62, 1.5], 0.2); F.chispas(s, TC + 0.12, [0, 0.32, 1.5], 1.2, 26); }
  U.fuego(s, -0.12, [-1.3, 3.0, -2.2], 1.0, 0xff6b9a, 90); U.fuego(s, 0.34, [1.4, 2.7, -2.2], 0.9, 0x6bffe0, 80); U.fuego(s, TC, [1.3, 2.4, -2.2], 0.9, 0xffd34d, 80);
};
const TRI = function (t, k, s, e, W, X, F, A, U) { const M = e.seg.flatMap(q => q.marcas), C = [0, M[3] - 0.12, M[6] - 0.12, e.fin - e.ini], j = s < C[1] ? 0 : s < C[2] ? 1 : 2; MES[3 * (k - 1) + j](s, { a: C[j], b: C[j + 1], m: M.slice(3 * j, 3 * j + 3) }, W, X, F, A, U); };
// 5 · La lista entera para captura (las uvas asoman por debajo y la señalan) → brindis: las doce en la copa, el reloj da las doce y fuegos → la bandeja del principio, y el reloj guiña un ojo.
const E5 = function (t, s, e, W, X, F, A, U) {
  const M = e.seg.flatMap(q => q.marcas), T1 = M[2] - 0.08, fin = e.fin - e.ini, T2 = fin - 1.3, plano = s < T1 ? 0 : s < T2 ? 1 : 2, u = s - T1, v = s - T2;
  if (plano === 0) {
    camara(W, via(s, [[0, [0, 0.5, 4.75], [0, 2.0, 0]], [T1, [0.05, 0.52, 4.5], [0, 1.96, 0], 'r']])); plato(5, s, { luz: 0.24 });
    [[2, -0.5, 0.06], [11, 0.0, 0], [6, 0.5, 0.12]].forEach(([i, x, d], q) => { const k = rebote(tramo(s, 0.1 + d, 0.32 + d)), b = 0.07 * Math.abs(Math.sin(s * 6.3 + q * 0.8)); U.uva(i, Object.assign({}, q === 1 ? CONTENTO : RIE, { x, y: -0.7 + 0.7 * k + b, z: 1.7, esc: 0.72, my: 0.9, mx: -x * 0.5, incl: -0.2, lado: 0.1 * Math.sin(s * 6.3 + q), mi: [0.4, 1.0, 0.14], md: [-0.4, 1.0, 0.14], fi: 0.75, fd: 0.75, di: [0, 1, 0], dd: [0, 1, 0], gaf: 1, capa: 0.4, fase: s })); });
    F.confeti(s, 0.05, [-0.7, 0.2, 0.9], 1.1, 60, 2.4); F.confeti(s, 0.35, [0.7, 0.2, 0.9], 1.1, 60, 2.4);
  } else if (plano === 1) {
    const TE = M[3] - 0.1, br = imp(s, TE, 4); camara(W, via(s, [[T1, [-0.45, 1.5, 5.0], [0, 1.2, 0]], [T1 + 0.8, [-0.15, 1.36, 4.4], [0, 1.16, 0], 'r'], [T2, [0.22, 1.28, 4.0], [0, 1.12, 0], 'r']]), sacude(s, [[T1 + 0.05, 0.04], [TE, 0.07]]));
    U.escenario({ color: 0x2c1f74, luz: 0.2, t: s }); X.luz({ hemi: 0.55, sol: 0.9, solC: 0xfff0d8, contra: 0.8, fondo: 0x1a1250, suelo: 0x2c1f74, cal: [1.2, 0.3, 1.5, 2.6, 0xffdca0], col: [1.2, -1.8, 2.6, -1.2, 0x8a6bff] }); X.sombra(2.8, 0, 0.8, 0);
    U.reloj(Object.assign({}, RIE, { x: 0, y: 0, z: -1.5, esc: 0.72, hora: 12, minu: 0, mi: [0.95, 1.9, 0.3], md: [-0.95, 1.9, 0.3], di: [0.2, 1, 0], dd: [-0.2, 1, 0], fi: 0, fd: 0, aplasta: 1 + 0.03 * Math.sin(s * 12) }, dong(s, T1 + 0.05 + 0.62 * Math.floor(u / 0.62), 1)));
    U.copa({ x: 0, y: 0, z: 0.3, esc: 0.62, t: s, }); for (let i = 0; i < 12; i++) { const f = i < 5 ? 0 : i < 9 ? 1 : 2, n = [5, 4, 3][f], c = i - [0, 5, 9][f], x = (c - (n - 1) / 2) * [0.24, 0.235, 0.23][f], z = 0.3 + [0.3, 0.02, -0.22][f], y = [0.6, 0.68, 0.76][f] + 0.03 * Math.sin(s * 6 + i * 1.3) + saltito(s, TE + 0.03 * (i % 5), 0.34, 0.16); U.uva(i, Object.assign({}, i % 3 ? CONTENTO : RIE, { x, y, z, esc: 0.44, lado: 0.12 * Math.sin(s * 5 + i), mi: [0.42, 1.0, 0.1], md: [-0.42, 1.0, 0.1], fi: i % 2 ? 0 : 0.8, fd: i % 2 ? 0 : 0.8, gaf: 1, capa: 0.5, fase: s, my: 0.1 })); }
    [[-0.78, 'mama', 1], [0.78, 'papa', -1]].forEach(([x, n, k]) => A.gente(n, Object.assign({ x, y: -0.1, z: -0.35, ry: 0.42 * k, cab: [0.02, 0.1 * k, 0.05 * k * Math.sin(s * 4)], bw: 0.32, bd: 0.12, bc: 0.17, bt: 0.42, bl: 0.3, risa: 1, cejaA: 0.8, abre: 1, mx: k * 0.4, my: -0.2, mi: k > 0 ? [0.42, 1.2 + 0.1 * br, 0.4] : [0.36, 0.86, 0.2], md: k > 0 ? [-0.36, 0.86, 0.2] : [-0.42, 1.2 + 0.1 * br, 0.4], di: [0, 1, 0.2], dd: [0, 1, 0.2], fi: 0.7, fd: 0.7 })));
    [[0.0, -1.3, 2.9, 0xff6b9a], [0.28, 1.35, 3.05, 0x6bffe0], [0.66, -0.9, 3.3, 0xffd34d], [1.0, 1.0, 2.7, 0xc79bff], [1.4, -1.4, 2.7, 0x7ff0dc], [1.8, 1.4, 3.2, 0xff9f43], [2.2, -0.8, 3.0, 0xff6b9a]].forEach(([d, x, y, c]) => U.fuego(s, T1 + d, [x, y, -2.3], 1.05, c, 100)); F.confeti(s, TE, [0, 1.2, 0.4], 1.2, 90, 2.4);
  } else {
    camara(W, via(s, [[T2, [0.24, 1.36, 5.2], [0, 1.02, 0.6]], [fin, [0.0, 1.46, 6.0], [0, 1.12, 0.6]]])); const g = tramo(v, 0.42, 0.5) * (1 - tramo(v, 0.72, 0.8)), at = suave(tramo(v, 0.5, 1.2));
    FOTO(s, W, U, { r: { bw: 0.42, bu: 0.05 * at, bd: 0.1 + 0.3 * at, bc: 0.18 * (1 - at), bt: 0.4, bl: 0.5, risa: 1, my: -0.4 - 0.35 * at, abre: 1.05, cejaA: 0.7, enf: 0.35 * at, guina: g, lado: 0.05 * g, camp: -0.45 * at, bad: 0.7 * at },
      q: (i) => Object.assign({}, v < 0.55 ? (i % 2 ? CONTENTO : RIE) : { bw: 0.2, bu: 0.12 * at, bd: 0.18 * at, bc: 0.02, abre: 1.1, cejaA: 1, cejaT: -0.3, my: 0.75, pup: 0.75 }, { y: 0.05 * Math.abs(Math.sin(s * 7 + i * 0.6)) * (1 - at), lado: 0.06 * Math.sin(s * 6 + i), mi: v < 0.55 ? [0.42, 0.98, 0.1] : [0.38, 0.62, 0.3], md: v < 0.55 ? [-0.42, 0.98, 0.1] : [-0.38, 0.62, 0.3], fi: 0, fd: 0, capa: 0.4, fase: s, gaf: 0 }) });
    U.fuego(s, T2 - 0.2, [1.3, 2.9, -2.2], 0.9, 0x6bffe0, 80); U.fuego(s, fin - 0.12, [-1.3, 3.0, -2.2], 1.0, 0xff6b9a, 90);
  }
};

const TRES = function (t, k, s, e, W) { const X = W.X, sub = document.getElementById('sub'); X.apagar(); W.F.empieza(); W.A.empieza(); W.U.empieza(); if (k === 0) E0(t, s, e, W, X, W.F, W.A, W.U); else if (k === 5) E5(t, s, e, W, X, W.F, W.A, W.U); else TRI(t, k, s, e, W, X, W.F, W.A, W.U); W.U.acaba(); W.A.acaba(); W.F.acaba(); X.cierra(); if (sub) sub.style.visibility = k === 0 ? 'hidden' : 'visible'; };

// ——— efectos (sfx-uva-*: sintetizados para este Reel; el resto, de la casa). Ninguno cae sobre la última sílaba de una palabra importante ———
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, f: e.fin, M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res) })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  [1, 2, 3, 4].forEach(k => { const M = a[k].M; [0.02, M[3] - 0.1, M[6] - 0.1].forEach((t, j) => pon(k, t, `uva-dong${3 * (k - 1) + j}`, 0.3)); });
  { const { M } = a[0], TE = M[0] + 0.14, TS = M[0] + 0.46, TC = M[1] - 0.1; pon(0, 0.0, 'uva-dong11', 0.42); pon(0, 0.02, 'uva-coro', 0.5); pon(0, 0.2, 'whoosh', 0.3); pon(0, M[0] - 0.12, 'dec-aire', 0.26); pon(0, TE + 0.05, 'nin-nam', 0.6); pon(0, TE + 0.08, 'caj-mastica', 0.34, TS); pon(0, TS, 'caj-escupe', 0.5); pon(0, TS + 0.02, 'fir-plin1', 0.42); pon(0, TS + 0.05, 'dec-moneda', 0.3); pon(0, TC - 0.05, 'dec-aire', 0.3); pon(0, TC + 0.13, 'cena-madera', 0.36); }
  { const M = a[1].M, C1 = M[3] - 0.12, C2 = M[6] - 0.12, TC = M[2] + 0.05, TV = M[5] + 0.08, TG = M[8] + 0.02; pon(1, 0.04, 'paq-cadena', 0.36); pon(1, M[1] - 0.08, 'dec-clac', 0.3); pon(1, M[1] + 0.06, 'uva-snip', 0.26); pon(1, TC - 0.05, 'uva-snip', 0.62); pon(1, TC + 0.02, 'paq-rompe', 0.36, C1); pon(1, TC + 0.12, 'dec-bola', 0.34); pon(1, C1, 'uva-lluvia', 0.26, C2); pon(1, TV - 0.06, 'uva-flop', 0.4); pon(1, TV + 0.42, 'uva-chof', 0.24); pon(1, C2, 'uva-zumba', 0.34, TG + 0.12); pon(1, M[7] - 0.1, 'gas-gafas', 0.5); [0, 0.14, 0.28].forEach(d => pon(1, TG + d, 'dec-clac', 0.28)); pon(1, TG + 0.02, 'uva-baja', 0.44); pon(1, TG + 0.46, 'ding', 0.16); }
  { const M = a[2].M, C1 = M[3] - 0.12, C2 = M[6] - 0.12, TB = M[1] - 0.02, TP = M[2] + 0.12, TT = M[5] - 0.02, TK = M[8] + 0.06, TM = TK + 0.62; pon(2, 0.02, 'ayu-correteo', 0.34, TB); pon(2, TB - 0.08, 'abu-freno', 0.34, TB + 0.5); pon(2, TB, 'dec-golpe', 0.4); pon(2, TP - 0.62, 'abu-tensa', 0.3); pon(2, TP - 0.06, 'whoosh', 0.5); pon(2, TP + 0.02, 'jer-boing', 0.28); pon(2, TP + 0.36, 'dec-brillo', 0.12); pon(2, M[3] + 0.02, 'dec-bola', 0.26); pon(2, M[4], 'pop', 0.26); pon(2, TT, 'uva-rollo', 0.55); pon(2, TT + 0.42, 'abu-papeles', 0.3, C2); pon(2, TK - 0.24, 'dec-aire', 0.3); pon(2, TK - 0.14, 'uva-kiai', 0.55); pon(2, TK, 'hip-mazo', 0.5); pon(2, TK + 0.02, 'fir-parte', 0.4); pon(2, TM, 'fir-plin1', 0.36); pon(2, TM + 0.02, 'dec-moneda', 0.3); pon(2, TM + 0.1, 'jer-oinc', 0.36); }
  { const M = a[3].M, C1 = M[3] - 0.12, TB = M[2] + 0.34, t1 = M[4] + 0.02, t2 = M[4] + 0.36, t3 = M[5] + 0.34, TH = M[8] + 0.4; pon(3, 0.0, 'gas-hawai2', 0.36, M[2] - 0.04); pon(3, M[2] - 0.05, 'ott-susto', 0.34); pon(3, TB, 'dec-bola', 0.3); pon(3, TB + 0.3, 'uva-burbujas', 0.34, C1 + 0.4); [t1, t2, t3].forEach((t, i) => { pon(3, t, 'gas-pega', 0.6); pon(3, t, 'fir-palmada', 0.34 + 0.12 * (i === 2 ? 1 : 0)); }); pon(3, t3 + 0.1, 'abu-chan', 0.2); pon(3, M[6], 'dec-clac', 0.34); pon(3, M[7] - 0.4, 'abu-hojas', 0.42); pon(3, M[8] + 0.02, 'cena-resorte', 0.32); pon(3, TH, 'fir-palmada', 0.9); pon(3, TH + 0.01, 'dec-golpe', 0.24); }
  { const M = a[4].M, C2 = M[6] - 0.12, H = [M[0] + 0.02, M[1] + 0.5, M[2] + 0.22], TI = M[4] + 0.62, TO = M[5] + 0.3, TP = M[5] + 0.86, S1 = M[7] + 0.22, S2 = M[8] - 0.02; pon(4, H[0], 'abu-aplasta', 0.48); pon(4, H[0], 'dec-golpe', 0.34); pon(4, H[1] - 0.16, 'dec-aire', 0.3); pon(4, H[1], 'dec-golpe', 0.28); pon(4, H[2] - 0.16, 'dec-aire', 0.3); pon(4, H[2], 'dec-brillo', 0.32); pon(4, H[2] + 0.4, 'abu-guino', 0.22); pon(4, M[4], 'paq-lapiz', 0.36, TI - 0.12); pon(4, TI, 'abu-infla1', 0.36); pon(4, TO, 'ayu-sellazo', 0.5); pon(4, TP - 0.18, 'dec-aire', 0.32); pon(4, TP, 'abu-chan', 0.3, C2 + 0.4); pon(4, M[6] + 0.02, 'dec-bola', 0.3); pon(4, M[6] + 0.12, 'dec-bola', 0.3); pon(4, S1, 'fir-firma', 0.6, S1 + 0.46); pon(4, S2, 'fir-firma', 0.6, S2 + 0.46); pon(4, S2 + 0.5, 'abu-beso', 0.36); pon(4, S2 + 0.52, 'abu-arpa', 0.2); }
  { const M = a[5].M, F = a[5].f - a[5].i, T1 = M[2] - 0.08, T2 = F - 1.3, TE = M[3] - 0.1; pon(5, 0.0, 'ayu-letras', 0.3); pon(5, 0.12, 'abu-pops', 0.3); pon(5, 0.95, 'paq-foto', 0.36); pon(5, T1 - 0.1, 'dec-aire', 0.3); pon(5, T1 + 0.03, 'uva-dong11', 0.34); [[-0.32, 0.34], [0.34, 0.26], [0.9, 0.3]].forEach(([d, v]) => pon(5, T1 + d, 'uva-cohete', v)); pon(5, TE, 'cena-copas', 0.36); pon(5, TE + 0.35, 'nin-vitores', 0.26, T2 + 0.5); pon(5, TE + 0.5, 'gas-matasuegras', 0.26); pon(5, T2, 'dec-aire', 0.26); pon(5, T2 + 0.44, 'abu-guino', 0.3); pon(5, F - 0.72, 'abu-tensa', 0.34); }
  return g;
};

const pildoras = {
  'es-uvas-dinero': pildora3d({
    slug: 'es-uvas-dinero', cuenta: 'es', voz: VOZ_ELEVEN, T: { es: { titulo: 'Doce uvas para tu dinero: una al mes', guion: GUION } },
    fijo: () => '<div class="hud i fmt">NOCHEVIEJA</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'const SIN_TABLERO = true;\n' + PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + AYU.SCRIPT + '\n' + UVA.SCRIPT + '\n' + POSES + '\nconst ' + [['FOTO', FOTO], ['E0', E0], ['TRI', TRI], ['E5', E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ',\nMES = [' + [M0, M1, M2, M3, M4, M5, M6, M7, M8, M9, M10, M11].map(f => f.toString()).join(',\n') + '];',
    escenas: ESCENAS, tres: TRES, pausas: { 5: { dur: 1.85 } }, golpes, cola: 1.6, corte2d: 'seco', texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
