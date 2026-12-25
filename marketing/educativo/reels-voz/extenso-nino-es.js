// Formato extenso (≈37 s) · @finanziapp.es (España), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js + _boli3d.js + _bombos3d.js). Sale el domingo 3-ene-2027.
// es-nino-uno-de-tres · «En el Niño le toca a uno de cada tres décimos. ¿Dónde está el truco?» Guion, fuentes, cuentas y portada: guiones/2026-12-es-nino-uno-de-tres.md.
// Voz: VOZ_ELEVEN (David Martin), sin tocar sus ajustes. Los dos bombos con cara, los décimos, las bolas y el billete de 20 €: _bombos3d.js.
//
// Fuentes (consultadas el 23-dic-2026):
// - Lista completa de premios del Niño por serie (elDiario.es, 5-ene-2026): https://www.eldiario.es/loteria-del-nino/sorteo-loteria-nino-2026-funciona-listado-premios-dia-pm_1_12866246.amp.html
// - «más de uno de cada tres» décimos con premio (El Debate, 5-ene-2026): https://www.eldebate.com/loteria-del-nino/20260105/probable-te-toque-loteria-nino-navidad-cns_371279.html
// - Sorteo del Niño de 2027, miércoles 6 de enero a las 12:00, mismos premios mayores (Ara, 7-dic-2026): https://es.ara.cat/sociedad/loteria-nino-2027-premios-horario-tienes-sorteo_1_5936118.html
// - Navidad: programa de premios en guiones/2026-12-es-no-tires-decimo.md (BOE-A-2010-19540).
// - Teléfono de atención de FEJAR (900 200 225, gratuito): https://fejar.org/contact/?lang=en
// - Las cuentas de números distintos que cobran salen de la tabla completa (simulación): Niño 34,56 % cobra algo y 7,57 % gana más de 20 €; Navidad 13,81 % y 5,20 %.
//   Supone tres terminaciones distintas en el Niño (si se repitieran, cobraría algo el 31,4 %: sigue siendo «uno de cada tres»).
// - Las terminaciones que se encienden en el vídeo son un ejemplo: no son las de ningún sorteo.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), BOL = require('./_boli3d'), BOM = require('./_bombos3d');

// ——— cuentas ———
const EMISION = 100000 * 200, REPARTO = 14000000, DECIMO = 20;   // por serie: 100.000 billetes de 200 €
cuadra('vuelve el 70 % de lo jugado', REPARTO / EMISION, 0.7);
cuadra('por décimo de 20 €, de media', DECIMO * REPARTO / EMISION, 14);
const NINO = { algo: 34.56, mas: 7.57 }, NAV = { algo: 13.81, mas: 5.20 };
cuadra('Niño: cobra algo uno de cada tres', Math.round(100 / NINO.algo), 3);
cuadra('Navidad: cobra algo uno de cada siete', Math.round(100 / NAV.algo), 7);
cuadra('Niño: gana más de 20 € uno de cada trece', Math.round(100 / NINO.mas), 13);
cuadra('Niño: de los que cobran, tres de cada cuatro solo recuperan', Math.round(4 * (1 - NINO.mas / NINO.algo)), 3);
cuadra('tabla del Niño: 35 = 27 + 8', Math.round(NINO.algo - NINO.mas) + Math.round(NINO.mas), Math.round(NINO.algo));
cuadra('tabla de Navidad: 14 = 9 + 5', Math.round(NAV.algo - NAV.mas) + Math.round(NAV.mas), Math.round(NAV.algo));
cuadra('muro de 13 décimos: 9 nada + 3 recuperan + 1 gana más', 9 + 3 + 1, 13);
cuadra('un premio de 200.000 € después del impuesto', 200000 - (200000 - 40000) * 0.20, 168000);
cuadra('sale un domingo: 3/1/2027', new Date(Date.UTC(2027, 0, 3)).getUTCDay(), 0);
cuadra('el sorteo del Niño: miércoles 6/1/2027', new Date(Date.UTC(2027, 0, 6)).getUTCDay(), 3);

const TEXTO = `En el Niño «toca» a uno de cada tres décimos. Casi siempre son tus propios 20 €. 👑

De cada 100 décimos:
• Navidad: 14 cobran algo. 9 solo recuperan los 20 € y 5 ganan más.
• El Niño: 35 cobran algo. 27 solo recuperan los 20 € y 8 ganan más.
• De media, los dos devuelven lo mismo: 14 € de cada 20.

¿El truco? El Niño devuelve el dinero a tres terminaciones. Navidad, solo a una.

Lo que no cabía en el vídeo:
• El primer premio del Niño son 200.000 € por décimo; el Gordo, 400.000 €. Reparte más veces, pero trozos más pequeños.
• Hacienda se queda el 20 % de lo que pase de 40.000 €. De 200.000 € te llegan 168.000 €.
• «Total, es dinero que me ha tocado». No: el reintegro son tus 20 € de siempre. Valen lo mismo que los que llevas en la cartera.

Juega solo lo que no te importe perder. Si el juego te preocupa, a ti o a alguien de casa: 900 200 225 (atención gratuita de FEJAR).

Mándaselo a quien te ha dicho «este año, al Niño» 👇

Contenido educativo, no es asesoramiento financiero. Cuentas hechas con la tabla de premios de 2026; las terminaciones del vídeo son un ejemplo.

Fuentes: Infobae (3/1/2026), elDiario.es y El Debate (5/1/2026), Ara (7/12/2026), BOE (normas de Loterías) y FEJAR. Consultadas el 23/12/2026.

#elniño #loteriadelniño #loteria #decimo`;
cuadra('texto: ≤ 1.900 caracteres', [...TEXTO].length <= 1900, true);

const GUION = [
  [0, 'En el Niño le toca a *uno de cada tres* décimos. §En Navidad, a *uno de cada siete*. §¿Dónde está *el truco*?'],
  [1, 'El Niño §devuelve el dinero a *tres terminaciones*. §Navidad, *solo a una*.'],
  [2, 'O sea: de cada *cuatro* que cobran en el Niño, §*tres* solo §recuperan §sus *veinte euros*.'],
  [3, '¿Y ganar de verdad, §más de lo que *pagaste*? §*Uno de cada trece*.'],
  [3, 'Y de media, §los dos devuelven *lo mismo*: §*catorce euros* de cada veinte.'],
  [4, '¿Te devolvieron los *veinte euros* el otro día? §Gastarlos en el Niño §*no es jugar gratis*. §Es *volver a apostarlos*.'],
  [5, '*Mándaselo* a quien te ha dicho: §«este año, §*al Niño*».']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 88 y 112 palabras', PALABRAS >= 88 && PALABRAS <= 112, true);

const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .rt { position: absolute; left: 50%; top: 1392px; padding: 11px 32px 16px; border-radius: 22px; background: rgba(9,14,27,.93); border: 4px solid #e2e8f0;
    color: #fff; font-size: 72px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums; box-shadow: 0 12px 44px rgba(0,0,0,.5); }
  .rt.p { font-size: 54px; } .rt.g { font-size: 104px; padding: 4px 34px 12px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #ff6b6b; background: rgba(92,8,16,.96); } .rt.viol { border-color: #b79bff; background: rgba(48,20,110,.96); }
  .rt .am { color: #ffcf5a; } .rt .r { color: #ff8379; }
  .boc { position: absolute; left: 0; top: 0; padding: 16px 40px 24px; border-radius: 48px; background: #fff; color: #14110d; font-size: 84px; line-height: 1.04; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; box-shadow: 0 14px 40px rgba(0,0,0,.45); }
  .boc b { color: #5a2fae; } .boc::after { content: ''; position: absolute; left: 50%; bottom: -44px; border: 24px solid transparent; border-top: 32px solid #fff; border-left: 14px solid #fff; }
  .flash { position: absolute; inset: 0; background: radial-gradient(circle at 50% 50%, rgba(255,246,214,.95) 0%, rgba(255,214,130,.55) 32%, rgba(255,190,90,0) 72%); opacity: 0; mix-blend-mode: screen; }
  /* tabla para hacer captura: las columnas llevan encima a su bombo (3D) */
  .tab { position: absolute; inset: 0; opacity: 0; color: #1c1330; } .tab .tit { position: absolute; left: 92px; top: 566px; font-size: 84px; line-height: .98; font-weight: 900; letter-spacing: -.03em; color: #fff; text-shadow: 0 6px 24px rgba(0,0,0,.6); }
  .tab .tit em { font-style: normal; color: #ffcf5a; } .tab .pan { position: absolute; left: 70px; top: 822px; width: 940px; border-radius: 40px; overflow: hidden; background: #fffaf0; box-shadow: 0 22px 60px rgba(0,0,0,.5); }
  .tab .fi { position: relative; height: 142px; display: grid; grid-template-columns: 424px 258px 258px; align-items: center; border-bottom: 4px solid #eadfcb; } .tab .fi:last-child { border-bottom: 0; background: #ffcf5a; height: 160px; }
  .tab .fi b { padding-left: 34px; font-size: 48px; line-height: 1.04; font-weight: 800; letter-spacing: -.02em; } .tab .fi u { text-decoration: none; text-align: center; font-size: 104px; line-height: 1; font-weight: 900; letter-spacing: -.04em; } .tab .fi u.n { color: #b91c2b; } .tab .fi u.i { color: #5a2fae; }
  .tab .fi b.p { font-size: 42px; white-space: nowrap; } .tab .fi:last-child u { color: #1c1330; } .tab .fi.d u { opacity: .62; } .tab .em { position: absolute; left: 50%; top: 1436px; }
`;
const rt = (cls, txt, st) => `<div class="rt ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;
const TABLA = () => `<div class="tab"><div class="tit">De cada<br><em>100</em><br>décimos</div><div class="pan">
  <div class="fi"><b>Cobran algo</b><u class="n">14</u><u class="i">35</u></div><div class="fi d"><b>Solo recuperan<br>sus 20 €</b><u class="n">9</u><u class="i">27</u></div>
  <div class="fi"><b>Ganan más<br>de 20 €</b><u class="n">5</u><u class="i">8</u></div><div class="fi"><b class="p">Vuelven de media,<br>de cada 20 €</b><u>14 €</u><u>14 €</u></div></div></div>`;

const ESCENAS = [
  // 0 · El duelo
  { html: () => rt('g roja', '1 <span class="am">de</span> 7', 'left:276px;top:1398px') + rt('g viol', '1 <span class="am">de</span> 3', 'left:804px;top:1398px') + rt('g roja', '1 <span class="am">de</span> 7', 'top:1398px') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const { M, R } = MR(e), r = el.querySelectorAll('.rt'), tC = M[0] + 0.12, tD = M[1] - 0.12; ver(r[0], s, TV + 0.06, TB - 0.04); ver(r[1], s, TN + 0.06, TB - 0.04); ver(r[2], s, R[1].ini + 0.05, tD - 0.02); el.querySelector('.flash').style.opacity = 0.34 * imp(s, 0.1, 9) + 0.3 * imp(s, TB, 8); } },
  // 1 · Las terminaciones
  { html: () => rt('p viol', '<span class="am">3 de cada 10</span> recuperan sus 20 €', 'top:1412px') + rt('p roja', '<span class="am">1 de cada 10</span> recupera sus 20 €', 'top:1412px'),
    anim: function (s, e, el) { const { M, R } = MR(e), r = el.querySelectorAll('.rt'); ver(r[0], s, R[0].ini + 0.34, M[1] - 0.14); ver(r[1], s, R[1].ini + 0.1, e.fin - e.ini - 0.32); } },
  // 2 · Cuatro que cobran
  { html: () => rt('', 'SOLO RECUPERAN <span class="am">SUS 20 €</span>', 'top:1302px;font-size:66px') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const { M, R } = MR(e); ver(el.querySelector('.rt'), s, M[2] + 0.2); el.querySelector('.flash').style.opacity = 0.22 * imp(s, 0.05, 6); } },
  // 3 · Uno de cada trece, y la tabla
  { html: () => rt('amb g', '1 <span class="am">de cada</span> 13', 'top:1392px;font-size:92px') + TABLA() + rt('p', '📸 HAZ <span class="am">CAPTURA</span>', 'top:1452px') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const { M, R } = MR(e), tT = M[2] - 0.12; ver(el.querySelector('.rt'), s, M[1] + 0.3, tT - 0.02); el.querySelector('.flash').style.opacity = 0.4 * imp(s, M[1] + 0.02, 6); tabla(el, s, tT, M); ver(el.querySelectorAll('.rt')[1], s, M[3] + 0.5); } },
  // 4 · Volver a apostarlos
  { html: () => TABLA() + rt('p', '📸 HAZ <span class="am">CAPTURA</span>', 'top:1452px') + rt('roja', '20 €, <span class="am">otra vez en juego</span>', 'top:1446px;font-size:64px'),
    anim: function (s, e, el) { el.style.opacity = 1; const { M, R } = MR(e), E3 = ESC[3], q = MR(E3);   // opacity: el motor funde la entrada de cada escena y la tabla parpadearía
      if (s < TTAB) tabla(el, s + (e.ini - E3.ini), q.M[2] - 0.12, q.M); el.querySelector('.tab').style.opacity = s < TTAB ? 1 : 0; const r = el.querySelectorAll('.rt'); ver(r[0], s, -1, TTAB); ver(r[1], s, R[2].fin + 0.12); } },
  // 5 · Mándaselo
  { html: () => `<div class="boc">Este año, <b>¡al Niño!</b></div>` + rt('roja', '20 €, <span class="am">otra vez en juego</span>', 'top:1446px;font-size:64px'),
    anim: function (s, e, el) { el.style.opacity = 1; const { M, D } = MR(e), b = el.querySelector('.boc'), k = rebote(tramo(s, M[0] - 0.04, M[0] + 0.2)) * (1 - tramo(s, D - 0.74, D - 0.62)); ver(el.querySelector('.rt'), s, -1, TGU); b.style.opacity = k > 0.02 ? 1 : 0; b.style.transform = 'translate(' + (540 - b.offsetWidth / 2) + 'px,' + 500 + 'px) rotate(-2deg) scale(' + Math.max(0.01, k) + ')'; } }
];

// ═════════ escenas (se ejecutan en el navegador) ═════════
const AYUDA = `
const TB = 1.62, TN = 0.3, TV = 0.74, TTAB = 0.62, TGU = 0.8, PN = 0.216, EN = 0.4, YC = 1.4;   // corte a las tarjetas · se enciende el del Niño y el de Navidad · la tabla invade la escena 4 y el eructo, la 5 · podio, tamaño de los bombos y altura de su centro
const MR = (e) => ({ M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res), D: e.fin - e.ini });
const vib = (s, t0, f, k) => (s < t0 ? 0 : Math.exp(-(s - t0) * k) * Math.sin((s - t0) * f)), cosa = (s, t0, f, k) => (s < t0 ? 0 : Math.exp(-(s - t0) * k) * Math.cos((s - t0) * f)), entre = (s, a, b) => s >= a && s < b, pico = (s, a, b) => (s <= a || s >= b ? 0 : Math.sin(PI * (s - a) / (b - a)));
const LUZ_D = (X, o) => { X.luz(Object.assign({ hemi: 0.84, sol: 1.25, contra: 0.9, cal: [2.0, 0, 2.3, 2.2, 0xffe6bf], fondo: 0x240a2c }, o || {})); X.sombra(3, 0, 1, 0); W3.B.suelo(false); };
const PODIOS = (O, x) => { O.podio(0, { x: -x, y: 0, z: 0, esc: 0.72, h: 0.3, col: 0x9a1522 }); O.podio(1, { x: x, y: 0, z: 0, esc: 0.72, h: 0.3, col: 0x4f279c }); };
// las filas de la tabla: tres de golpe y la cuarta, con «lo mismo»
function tabla(el, s, tT, M) {
  const c = el.querySelector('.tab'); c.style.opacity = s >= tT ? 1 : 0; if (s < tT) return; el.querySelector('.tit').style.transform = 'translateX(' + (-520 * (1 - sale(tramo(s, tT, tT + 0.22)))) + 'px)';
  el.querySelector('.pan').style.transform = 'translateY(' + (700 * (1 - rebote(tramo(s, tT - 0.02, tT + 0.26)))) + 'px)'; const t4 = M[2] + 0.62;
  el.querySelectorAll('.fi').forEach((f, i) => { const t0 = i < 3 ? tT + 0.2 + 0.12 * i : t4; f.querySelectorAll('u').forEach((u, j) => { const k = tramo(s, t0 + 0.06 * j, t0 + 0.06 * j + 0.2), g = 1 + 0.14 * (i === 3 ? pico(s, M[3] + 0.04, M[3] + 0.3) : 0); u.style.opacity = k > 0 ? '' : 0; u.style.transform = k < 1 ? 'scale(' + Math.max(0.01, rebote(k)) + ')' : g > 1.001 ? 'scale(' + g + ')' : 'none'; }); });
}
// marcador: 7 décimos de Navidad y 3 del Niño; uno de cada se enciende
const S7 = (i) => (i < 4 ? [-0.475 + (i - 1.5) * 0.226, 1.87] : [-0.475 + (i - 5) * 0.226, 1.74]), S3 = (i) => [0.49 + (i - 1) * 0.302, 1.79];
function marcador(O, X, F, s, tN, tV, ap, ola) {
  for (let i = 0; i < 10; i++) { const n = i > 6, [x, y] = n ? S3(i - 7) : S7(i), gana = i === 5 || i === 8, t0 = n ? tN : tV, k = gana ? tramo(s, t0, t0 + 0.28) : 0, e = ap ? ap(i) : 1, w = !n && ola ? ola(i) : 0; if (e < 0.02) continue;
    O.dec(i, { x, y: y + 0.012 * Math.sin(s * 5 + i * 1.3) + 0.015 * w, z: 0.1 + 0.14 * k, ry: 2 * PI * sale(k), rz: 0.03 * Math.sin(s * 4 + i), esc: (n ? 0.288 : 0.216) * e * (1 + (n ? 0.34 : 0.5) * rebote(k) + 0.2 * w), cara: k > 0.35 ? 'toca' : n ? 'nin' : 'nav', tinte: gana ? 1 : 1 - 0.34 * tramo(s, t0, t0 + 0.2) });
    if (gana && k > 0) { X.halo({ x, y, z: 0.0, esc: (n ? 0.95 : 0.8) * rebote(k) * (1 + 0.06 * Math.sin(s * 9)), op: 0.75, color: 0xffd66a }); F.chispas(s, t0 + 0.08, [x, y, 0.35], 0.34, 14); } }
}
// EL DUELO. a = segundos desde el fotograma 0 (negativo al final del vídeo: así empalma el bucle)
const SENOR = (t, o) => Object.assign({ t, abre: 0.74, enf: 0.12, mx: 0.6, my: -0.05, cejaA: 0.5, cejaT: 0.18, bw: 0.2, bc: 0.05, mi: [1.12, -0.62, 0.62], md: [-1.2, -0.7, 0.42], fi: 0.6, fd: 0.6, bigY: 0.4 * Math.sin(t * 5) }, o);
const CRIO = (t, o) => Object.assign({ t, abre: 0.95, mx: -0.6, my: 0, cejaA: 0.35, cejaT: 0.55, bw: 0.24, bc: 0.17, mi: [1.2, -0.62, 0.42], md: [-1.1, -0.6, 0.62], fi: 0.75, fd: 0.75 }, o);
function duelo(t, a, W, X, F, o) {
  o = o || {}; const O = W.O, tg = 0.1, em = pico(a, -0.13, 0.36), sN = pico(a, TN - 0.03, TN + 0.29) + 0.8 * pico(a, TN + 0.31, TN + 0.59) + 0.6 * pico(a, TN + 0.61, TN + 0.87) + 0.5 * pico(a, TN + 0.89, TN + 1.13), sV = pico(a, TV, TV + 0.34), fe = tramo(a, TN, TN + 0.14), fv = tramo(a, TV, TV + 0.14);
  LUZ_D(X); O.vs({ t, y: -0.1 }); PODIOS(O, 0.5);
  O.bombo('nav', SENOR(t, { x: -0.5 + 0.1 * em, y: PN + 0.05 * sV, z: 0, esc: EN, ry: 0.3 - 0.2 * fv, lado: -0.13 * em - 0.09 * vib(a, tg, 17, 4), aplasta: 1 - 0.1 * cosa(a, tg, 24, 7), som: { y: 0.14 * sV + 0.2 * imp(a, tg, 9), r: -0.12 * vib(a, tg, 15, 4) }, abre: lerp(0.74, 0.92, fv), mx: lerp(0.6, 0, fv), cejaA: 0.5 + 0.4 * fv, bc: 0.05 + 0.1 * fv, bd: 0.05 * fv, mi: mezcla([1.12, -0.62, 0.62], [1.0, 0.95 + 0.3 * sV, 0.5], fv * 0.0), md: mezcla([-1.2, -0.7, 0.42], [-1.12, 0.75, 0.42], fv), pd: [0, 0, 1], fd: 0.6 * (1 - fv) }));
  O.bombo('nin', CRIO(t, { x: 0.5 - 0.1 * em, y: PN + 0.12 * sN, z: 0, esc: EN, ry: -0.3 + 0.24 * fe, lado: 0.13 * em + 0.09 * vib(a, tg, 17, 4) + 0.07 * Math.sin(a * 11) * fe, aplasta: 1 - 0.1 * cosa(a, tg, 24, 7) + 0.05 * sN, som: { y: 0.24 * sN + 0.16 * imp(a, tg, 9), r: 0.12 * vib(a, tg, 15, 4) }, mx: lerp(-0.6, -0.1, fe), my: 0.4 * fe, cejaT: lerp(0.55, -0.2, fe), cejaA: 0.35 + 0.6 * fe, ojoG: 1 + 0.08 * fe, mi: mezcla([1.2, -0.62, 0.42], [1.08, 0.92, 0.3], fe), md: mezcla([-1.1, -0.6, 0.62], [-1.02, 0.92, 0.35], fe), pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.75 * (1 - fe), fd: 0.75 * (1 - fe), ti: [0.36, 0, 0.12 + 0.1 * sN, 0.5 * sN], td: [-0.36, 0, 0.12 + 0.1 * sN, 0.5 * sN] }));
  F.golpe(0, a, tg, [0, 0.86, 0.55], 0.27); marcador(O, X, F, a, TN, TV, o.ap);
  return [0, 1.1, 4.3, 0, 1.04, 0];
}
const gente = (W, F, n, p) => (n === 'abuela' ? F.abuela(p) : n === 'bueno' ? W.B.amigo('bueno', p) : F.persona(n, p));
`;

// 0 · EL DUELO: uno de tres y uno de siete · el premio son los mismos 20 € · el de los siete · ¿y el truco?
const E0 = function (t, s, e, W, X, F) {
  const O = W.O, { M, R, D: DD } = MR(e), D = DD - 0.3, tC = M[0] + 0.12, tD = M[1] - 0.12;
  if (s < TB) {
    duelo(t, s, W, X, F); camara(W, via(s, [[0, [0, 1.1, 4.3], [0, 1.04, 0]], [0.1, [0, 1.1, 4.12], [0, 1.03, 0]], [0.5, [0.0, 1.1, 4.3], [0.0, 1.05, 0], 'g'], [TB, [0.02, 1.1, 4.16], [0.0, 1.06, 0]]]), sacude(s, [[0.1, 0.035], [TN, 0.012]]));
  } else if (s < tC) {
    // el premio y lo que costó: lo mismo. El crío disimula
    const u = s - TB, tG = 0.36, g1 = sale(tramo(u, 0.0, 0.22)), g2 = tramo(u, tG - 0.12, tG), im = u > tG ? 1 : 0, di = suave(tramo(u, tG + 0.16, tG + 0.34)); LUZ_D(X, { cal: [2.3, 0.6, 1.8, 2.2, 0xffe6bf] }); O.vs({ t, corte: -0.32, y: -0.1 }); PODIOS(O, 0.5);
    O.bombo('nin', CRIO(t, { x: 0.5, y: PN + 0.05 * pico(u, 0, 0.26), esc: EN, chup: 0, ry: 0, lado: 0.04 * Math.sin(u * 9) - 0.08 * vib(u, tG, 20, 5), aplasta: 1 - 0.09 * im * cosa(u, tG, 26, 7), som: { y: 0.2 * pico(u, tG, tG + 0.26), r: 0.1 * vib(u, tG, 14, 4) }, abre: lerp(1.0, 0.7, di), mx: im ? lerp(0.6, -0.75, di) : -0.3, my: im ? lerp(-0.9, 0.85, di) : -0.5, cejaA: lerp(0.5, 1.0, im), cejaT: im ? -0.3 : 0.3, bw: lerp(0.32, 0.085, di), bu: 0.03 + 0.02 * di, bd: lerp(0.17, 0.05 + 0.014 * Math.sin(u * 24), di), bt: 0.6 * (1 - di), bl: 0.4 * (1 - di), bc: lerp(0.17, 0, di), risa: 0.4 * (1 - im), pup: im && !di ? 0.6 : 1, mi: [1.22, -0.82 - 0.05 * im * cosa(u, tG, 26, 7), 1.3], md: [-1.22, -0.82, 1.3], ci: [1, -0.5, 0.2], cd: [-1, -0.5, 0.2], di: [-0.12, 1, 0.1], dd: [0.12, 1, 0.1], pi: [-1, 0, 0], pd: [1, 0, 0], fi: 0.55, fd: 0.55 }));
    O.dec(10, { x: 0.5 - 0.214, y: 0.49 + 0.01 * Math.sin(u * 7), z: 0.62, esc: 0.415, ry: PI * (1 - g1), rz: 0.035, cara: 'p20', dorso: 'toca' }); O.dec(11, { x: 0.5 + 0.214 + 0.9 * (1 - g2), y: 0.49 + 0.35 * (1 - g2), z: 0.62, esc: 0.415, rz: -0.04 - 0.8 * (1 - g2) - 0.06 * vib(u, tG, 26, 6), cara: 'c20' });
    F.golpe(1, u, tG, [0.94, 0.62, 0.85], 0.15); F.chispas(u, 0.2, [0.26, 0.5, 0.9], 0.3, 12); if (di > 0.4) W.B.notas(u, tG + 0.3, tC - TB - 0.1, [0.8, 0.86, 0.5], 0.5, 0.1);
    camara(W, via(u, [[0, [0.5, 0.94, 3.0], [0.5, 0.86, 0]], [tG, [0.5, 0.93, 2.86], [0.5, 0.86, 0], 'g'], [tC - TB, [0.5, 0.92, 2.74], [0.5, 0.86, 0]]]), sacude(u, [[tG, 0.03]]));
  } else if (s < tD) {
    // el señor y sus siete
    const u = s - tC, tL = R[1].ini - tC, d = tD - tC, f = tramo(u, tL, tL + 0.16), ola = (i) => pico(u, 0.05 + 0.07 * i, 0.27 + 0.07 * i); LUZ_D(X, { cal: [2.2, -0.7, 2.2, 2.2, 0xffe0b0] }); O.vs({ t, corte: 0.16, y: -0.1 }); PODIOS(O, 0.5); marcador(O, X, F, u, -9, tL, null, ola);
    O.bombo('nav', SENOR(t, { x: -0.5, y: PN + 0.05 * pico(u, tL, tL + 0.3), esc: EN, ry: 0.1, lado: 0.03 * Math.sin(u * 5), abre: lerp(0.66, 0.95, f), my: lerp(0.8, 0.3, f), mx: lerp(lerp(-0.6, 0.6, tramo(u, 0.05, tL)), 0, f), cejaA: 0.6 + 0.4 * f, cejaT: 0.1, bw: lerp(0.15, 0.24, f), bd: 0.08 * f, bc: lerp(0.02, 0.15, f), som: { y: 0.26 * pico(u, tL, tL + 0.34), r: -0.06 }, bigY: 0.8 * Math.sin(u * 16) * f, md: mezcla([-1.15, 0.75, 0.42], [-1.1, 0.8, 0.45], f), pd: [0, 0, 1], fd: 0.1, mi: mezcla([0.98, 0.02, 0.95], [1.15, 0.7, 0.45], f), pi: mezcla([-1, 0, 0.2], [0, 0, 1], f), fi: 0.5 * (1 - f) }));
    O.bombo('nin', CRIO(t, { x: 0.5, y: PN, esc: EN, ry: -0.4, mx: -1, my: 0.4, abre: 0.55, cejaT: 0.2, lado: 0.06 * Math.sin(u * 4) }));
    camara(W, via(u, [[0, [-0.42, 1.26, 3.38], [-0.44, 1.21, 0]], [tL, [-0.46, 1.27, 3.24], [-0.47, 1.23, 0]], [d, [-0.48, 1.28, 3.1], [-0.49, 1.25, 0]]]), sacude(u, [[tL, 0.02]]));
  } else {
    // ¿dónde está el truco? El señor sospecha y el crío mira a otro lado
    const u = s - tD, d = D - tD, ac = suave(tramo(u, 0.05, 0.5)), tT = R[2].ini - tD, pi_ = tramo(u, tT, tT + 0.12), y0 = 0.2; LUZ_D(X, { hemi: 0.62, sol: 0.9, cal: [2.8, -0.1, 1.9, 1.7, 0xffd9a0] }); O.vs({ t, y: -0.1 }); PODIOS(O, 0.42);
    O.bombo('nav', SENOR(t, { x: lerp(-0.48, -0.33, ac), y: y0, esc: 0.345, ry: 0.62, lado: -0.16 * ac, incl: 0.08 * ac, abre: lerp(0.8, 0.55, ac), enf: 0.5 * ac, cejaT: 0.7 * ac, cejaI: 0.6 * ac, mx: 0.7, my: 0.05, pup: 0.7, bw: 0.13, bc: -0.08, mi: [1.05, 0.35, 0.75], pi: [-1, 0, 0], fi: 0.7, md: [-1.05, -0.45, 0.6], som: { r: -0.05 } }));
    O.bombo('nin', CRIO(t, { x: 0.37, y: y0 + 0.012 * Math.abs(Math.sin(u * 13)), esc: 0.345, ry: -0.12, lado: -0.07 * ac + 0.02 * Math.sin(u * 26) * pi_, abre: 1.12, pup: 0.6, mx: lerp(-0.7, 0.9, tramo(u, 0.2, 0.36)) - 1.5 * pico(u, tT - 0.02, tT + 0.5), my: 0.55, cejaA: 1.1, cejaT: -0.75, mi: [0.95, -0.55, 0.75], md: [-0.95, -0.55, 0.75], fi: 0.5, fd: 0.5, som: { y: 0.06 * Math.abs(Math.sin(u * 13)) } }));
    [[0, 0.6, 1.1], [1, 0.24, 1.14], [2, 0.66, 0.94]].forEach(([i, x, y], j) => { const k = ((u * 1.5 + j * 0.37) % 1); if (u > 0.2) X.pon(F.gota(i), { x: x + 0.05 * k * (x > 0.45 ? 1 : -1), y: y - 0.22 * k * k, z: 0.42, esc: 0.5 * Math.min(1, k * 5) * (1 - 0.4 * k) }); });
    camara(W, via(u, [[0, [0, 1.0, 3.3], [0.02, 0.88, 0]], [d, [0.02, 0.98, 2.95], [0.02, 0.89, 0]]]));
  }
};

// 1 · LAS TERMINACIONES: el crío toca tres bolas; el señor, una
const E1 = function (t, s, e, W, X, F) {
  const O = W.O, { M, R, D: DD } = MR(e), D = DD - 0.3, c1 = M[1] - 0.12, ni = s < c1, u = ni ? s : s - c1, d = ni ? c1 : D - c1, es = 0.37, y0 = 0.17, CY = y0 + YC * es, R0 = 0.6, PO = (i, r) => { const a = (199 - 24.2 * i) * PI / 180; return [(r || R0) * Math.cos(a), CY + (r || R0) * Math.sin(a)]; };
  const LU = ni ? [2, 4, 7] : [6], tL = ni ? [R[0].ini - 0.06, R[0].ini + 0.2, R[0].ini + 0.46] : [R[1].ini + 0.06], on = (i) => { const k = LU.indexOf(i); return k < 0 ? 0 : tramo(u, tL[k] - (ni ? 0 : c1), tL[k] - (ni ? 0 : c1) + 0.16); }, T0 = tL.map(x => x - (ni ? 0 : c1));
  LUZ_D(X, { cal: [2.2, 0, 2.3, 2.2, ni ? 0xe6dcff : 0xffe0b0] }); O.vs({ t, corte: ni ? -0.95 : 0.95, y: -0.1 }); O.podio(ni ? 1 : 0, { x: 0, y: 0, z: 0, esc: 0.72, h: y0 / 0.72, col: ni ? 0x4f279c : 0x9a1522 });
  for (let i = 0; i < 10; i++) { const o = on(i), p = PO(i), ap = rebote(tramo(u, 0.0 + 0.018 * i, 0.16 + 0.018 * i)), bo = pico(u, 0.1 + 0.05 * i, 0.3 + 0.05 * i); O.bola(i, { d: i, x: p[0] * (0.6 + 0.4 * ap), y: CY + (p[1] - CY) * (0.6 + 0.4 * ap) + 0.03 * bo, z: 0.34 + 0.1 * o, esc: 0.066 * Math.max(0.01, ap) * (1 + 0.75 * rebote(o) + 0.12 * o * Math.sin(u * 9)), on: o }); if (o > 0) { X.halo({ x: p[0], y: p[1], z: 0.3, esc: 0.62 * o, op: 0.8, color: 0xffd66a }); F.chispas(u, T0[LU.indexOf(i)], [p[0], p[1], 0.6], 0.26, 12); } }
  const H = (i) => { const p = PO(i, R0 - 0.02); return [p[0] / es, (p[1] - CY) / es, 1.0]; };
  if (ni) {
    const v = (k) => suave(tramo(u, T0[k] - 0.16, T0[k])), fin = suave(tramo(u, T0[2] + 0.22, T0[2] + 0.42)), sa = pico(u, T0[0], T0[0] + 0.24) + pico(u, T0[1], T0[1] + 0.24) + pico(u, T0[2], T0[2] + 0.26);
    O.bombo('nin', CRIO(t, { x: 0, y: y0 + 0.05 * sa, esc: es, ry: 0, chup: 0, lado: 0.06 * Math.sin(u * 8), aplasta: 1 + 0.05 * sa, som: { y: 0.18 * sa }, abre: lerp(1, 0.7, fin), mx: lerp(lerp(-0.9, -0.5, v(1)), lerp(0.9, 0, fin), v(2)), my: lerp(0.1, 0.8, v(1)) * (1 - v(2)), cejaA: 0.7, cejaT: 0.3, bw: 0.3, bd: 0.13 + 0.06 * sa, bt: 0.55, bl: 0.4, bc: 0.17, risa: 0.5 * fin, md: mezcla(mezcla(mezcla([-1.15, -0.5, 0.6], H(2), v(0)), H(4), v(1)), [-1.08, -0.35, 0.7], fin), mi: mezcla(mezcla([1.15, -0.5, 0.6], H(7), v(2)), [1.08, -0.35, 0.7], fin), fi: 0.3, fd: 0.3, ti: [0.36, 0, 0.12, 0], td: [-0.36, 0, 0.12, 0] }));
  } else {
    const v = suave(tramo(u, T0[0] - 0.2, T0[0])), fi = suave(tramo(u, T0[0] + 0.34, T0[0] + 0.54)), mn = tramo(u, T0[0] + 0.42, T0[0] + 0.74);
    O.bombo('nav', SENOR(t, { x: 0, y: y0 + 0.03 * pico(u, T0[0], T0[0] + 0.24), esc: es, ry: 0, abre: lerp(0.72, 1.0, fi), enf: 0.1 * (1 - fi), mx: lerp(lerp(-0.4, 0.7, v), 0, fi), my: lerp(0.6 * v, -0.1, fi), cejaA: 0.5 + 0.5 * fi, cejaT: lerp(0.1, -0.8, fi), bw: lerp(0.2, 0.13, fi), bc: lerp(0.08, -0.14, fi), mono: mn * mn, som: { y: 0.1 * pico(u, T0[0], T0[0] + 0.26), r: 0 }, mi: mezcla(mezcla([1.1, -0.4, 0.7], H(6), v), [1.32, -0.2, 0.6], fi), md: mezcla([-1.12, -0.5, 0.6], [-1.32, -0.2, 0.6], fi), di: fi > 0.4 ? [1, 0.25, 0.3] : null, dd: fi > 0.4 ? [-1, 0.25, 0.3] : null, pi: [0, 1, 0.5], pd: [0, 1, 0.5], fi: 0.3 * (1 - fi), fd: 0.6 * (1 - fi), lado: 0.02 * Math.sin(u * 5) }));
  }
  camara(W, via(u, [[0, [ni ? -0.06 : 0.06, 1.0, 3.5], [0, 0.93, 0]], [0.3, [0, 1.0, 3.3], [0, 0.93, 0], 'g'], [d, [0, 1.0, 3.16], [0, 0.94, 0]]]), sacude(u, T0.map(x => [x, 0.012])));
};

// 2 · CUATRO QUE COBRAN: a tres se les cae la sonrisa
const E2 = function (t, s, e, W, X, F) {
  const O = W.O, { M, R, D: DD } = MR(e), D = DD - 0.3, G = [['abuela', -0.79], ['padre', -0.27], ['mama', 0.25], ['bueno', 0.77]], TC = [M[0] + 0.02, M[1] + 0.04, M[2] + 0.06, 99]; LUZ_D(X, { cal: [2.0, 0, 2.6, 2.6, 0xfff0d0], fondo: 0x2a1460 }); W.B.sol({ x: 0, y: 1.1, z: -2.2, esc: 11, rz: t * 0.25, tono: 'malva' });
  G.forEach(([n, x], i) => {
    const ab = n === 'abuela', k = tramo(s, TC[i], TC[i] + 0.24), c = suave(k), en = rebote(tramo(s, 0.02 + 0.05 * i, 0.26 + 0.05 * i)), f = 8.6 + 0.7 * i, sa = Math.abs(Math.sin(s * f + i * 1.1)) * (1 - c), y = -1.5 * (1 - en) + 0.13 * sa - 0.04 * c, al = ab ? 1.7 : i === 3 ? 2.12 : 2.0, ba = ab ? 0.84 : 1.0, ty = lerp(al, ba, c), tz = lerp(0.24, 0.42, c), cae = pico(s, TC[i] + 0.1, TC[i] + 0.5), P = { x, y, z: 0.02 * i, ry: -0.1 * x, esc: ab ? 1.02 : 1, mi: [0.2, ty - 0.03, tz], md: [-0.2, ty - 0.03, tz], ci: [1, -0.2, 0], cd: [-1, -0.2, 0], di: [-0.25, 1, 0.1], dd: [0.25, 1, 0.1], pi: [-0.5, 0, -1], pd: [0.5, 0, -1], fi: 0.5, fd: 0.5, abre: lerp(1.02, 0.6, c), mx: c > 0.5 ? 0 : 0.2 * Math.sin(s * 3 + i), my: lerp(0.35, -0.85, c), cejaA: lerp(0.9, 0.35, c), cejaT: lerp(-0.1, -0.95, c), bw: lerp(0.32, 0.2, c), bu: 0.02 * (1 - c), bd: lerp(0.17, 0.01, c), bt: 0.5 * (1 - c), bl: 0.35 * (1 - c), bc: lerp(0.17, -0.13, c), risa: 0.5 * (1 - c), cab: [0.2 * c, 0, 0.06 * Math.sin(s * f) * (1 - c)], aplasta: 1 + 0.04 * sa - 0.05 * cae, sinPies: false };
    if (i === 3) { const g = tramo(s, TC[2] + 0.2, TC[2] + 0.5); P.abre = lerp(1.02, 0.85, g); P.mx = 0; } gente(W, F, n, P);
    O.dec(12 + i, { x: x * (i % 3 ? 1 : 0.95), y: y + ty * (ab ? 1.02 : 1) + 0.04 * (1 - c), z: tz + 0.06, esc: lerp(0.48, 0.44, c) * Math.max(0.01, en), ry: 2 * PI * sale(k), rz: 0.05 * Math.sin(s * f + i) * (1 - c), cara: i === 3 && s > TC[2] + 0.12 ? 'mas' : k > 0.35 ? 'dev' : 'toca' }); if (i < 3) F.humo(s, TC[i] + 0.1, [x, y + ty, 0.5], 0.26, 7, null, 0.45);
  });
  F.confeti(s, 0.05, [0, 1.9, 0.6], 1.1, 54, 2.0); if (s > TC[2]) { F.confeti(s, TC[2] + 0.12, [0.77, 1.9, 0.6], 0.6, 30, 1.8); X.halo({ x: 0.77, y: 1.75, z: -0.3, esc: 1.7, op: 0.6 * tramo(s, TC[2] + 0.1, TC[2] + 0.4), color: 0xffd66a }); }
  const su = rebote(tramo(s, 0.3, 0.56)), p3 = tramo(s, TC[0], TC[0] + 0.16); O.bombo('nin', CRIO(t, { x: 0, y: lerp(-1.0, -0.12, su) + 0.04 * Math.abs(Math.sin(s * 9)) * (1 - p3), z: 0.95, esc: 0.25, ry: 0, lado: 0.07 * Math.sin(s * 9) * (1 - p3), mx: p3 ? -0.6 + 1.2 * tramo(s, TC[0], TC[2] + 0.3) : 0, my: p3 ? 0.9 : 0.2, cejaA: p3 ? 1.1 : 0.5, cejaT: p3 ? -0.8 : 0.4, abre: p3 ? 1.1 : 0.9, pup: p3 ? 0.65 : 1, mi: p3 ? [0.7, 0.1, 0.95] : [1.1, 0.7, 0.4], md: p3 ? [-0.7, 0.1, 0.95] : [-1.1, 0.7, 0.4], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.1, fd: 0.1, sinPies: true }));
  camara(W, via(s, [[0, [0, 1.34, 5.1], [0, 1.22, 0]], [M[0] - 0.1, [0, 1.32, 4.7], [0, 1.22, 0]], [M[0] + 0.14, [-0.14, 1.4, 4.2], [-0.14, 1.36, 0], 'g'], [TC[2] + 0.1, [-0.02, 1.4, 4.35], [-0.02, 1.36, 0]], [D, [0.0, 1.4, 4.6], [0.0, 1.34, 0]]]), sacude(s, [[TC[0] + 0.1, 0.02], [TC[1] + 0.1, 0.02], [TC[2] + 0.1, 0.025]]));
};

// 3 · UNO DE CADA TRECE · la tabla para hacer captura
const E3 = function (t, s, e, W, X, F) {
  const O = W.O, { M, R, D: DD } = MR(e), tT = M[2] - 0.12;
  if (s < tT) {
    const tU = M[1] + 0.02, g = tramo(s, tU, tU + 0.26), gg = rebote(g), re = tramo(s, tU + 0.3, tU + 0.5); LUZ_D(X, { cal: [2.2, 0, 2.4, 2.2, 0xffe6bf] }); O.vs({ t, corte: -0.5, y: -0.1 }); O.podio(1, { x: 0.14, y: 0, z: 0, esc: 0.72, h: 0.2, col: 0x4f279c });
    // 4 + 5 + 4 décimos: 9 no cobran, 3 recuperan y 1 gana más (el del centro)
    const FI = [[4, 1.93], [5, 1.725], [4, 1.52]], OR = [3, 7, 0, 10, 5, 12, 2, 8, 11, 4, 9, 1], RE = [2, 5, 11]; let n = 0; FI.forEach(([c, y]) => { for (let j = 0; j < c; j++) { const i = n++, x = (j - (c - 1) / 2) * 0.39, ce = i === 6, o = OR.indexOf(i), t0 = 0.34 + (tU - 0.62) * o / 12, k = ce ? g : tramo(s, t0, t0 + 0.2), ap = rebote(tramo(s, 0.012 * i, 0.16 + 0.012 * i)), w = ce ? gg : 0; if (ap < 0.02) continue;
      O.dec(i, { x: x, y: y + 0.008 * Math.sin(s * 6 + i) - (ce ? 0.05 * w : 0), z: 0.05 + (ce ? 0.75 * w : 0), esc: 0.365 * ap * (1 + (ce ? 1.15 * w : 0)), ry: 2 * PI * sale(k), rz: 0.02 * Math.sin(s * 5 + i * 2) + (ce ? 0.05 * Math.sin(s * 7) * w : 0), cara: k < 0.35 ? 'nin' : ce ? 'mas' : RE.includes(i) ? 'dev' : 'nada', tinte: ce ? 1 : 1 - 0.3 * g }); } });
    if (g > 0) { X.halo({ x: 0, y: 1.68, z: 0.5, esc: 2.0 * gg, op: 0.75, color: 0xffd66a }); F.chispas(s, tU + 0.05, [0, 1.7, 1.0], 0.6, 22); F.confeti(s, tU + 0.05, [0, 1.7, 0.7], 0.8, 34, 1.8); }
    const an = tramo(s, 0.3, tU - 0.3), sa = pico(s, tU, tU + 0.3) + 0.7 * pico(s, tU + 0.32, tU + 0.6); O.bombo('nin', CRIO(t, { x: 0.14, y: 0.144 + 0.08 * sa, esc: EN, ry: 0, chup: s < tU - 0.1 ? 1 : 0, lado: 0.03 * Math.sin(s * 6), my: 0.95, mx: 0.8 * Math.sin(s * 5.2) * (1 - g), abre: 1.05, ojoG: 1.04, cejaA: 1.0, cejaT: lerp(lerp(0.1, -0.95, an), -0.1, g), bw: 0.3, bd: 0.18 * g, bt: 0.5 * g, bl: 0.4 * g, bc: 0.17, som: { y: 0.24 * sa }, mi: mezcla(mezcla([1.1, 0.5, 0.5], [0.72, -0.25, 1.0], an), [1.1, 0.85, 0.35], g), md: mezcla(mezcla([-1.1, 0.5, 0.5], [-0.72, -0.25, 1.0], an), [-1.1, 0.85, 0.35], g), pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.5 * an * (1 - g), fd: 0.5 * an * (1 - g) }));
    O.bombo('nav', SENOR(t, { x: -0.74, y: 0.1, z: -0.35, esc: 0.37, ry: 0.45, my: 0.8, mx: 0.5, abre: 0.6, cejaI: 0.7, bc: re ? -0.05 : 0.1, bw: 0.17, mi: [0.9, 0.1, 0.85], fi: 0.6 }));
    camara(W, via(s, [[0, [0.04, 1.16, 4.5], [0, 1.1, 0]], [0.3, [0.02, 1.16, 4.28], [0, 1.1, 0], 'g'], [tU, [0, 1.16, 4.12], [0, 1.1, 0]], [tT, [0, 1.18, 3.9], [0, 1.12, 0], 'g']]), sacude(s, [[tU + 0.06, 0.03]]));
  } else tablaTres(t, s - tT, W, X, F, M[2] + 0.62 - tT);
};
// los dos bombos, encima de su columna
const tablaTres = function (t, u, W, X, F, t4) {
  const O = W.O, y = (i) => 1.125 + 0.1 * (1 - rebote(tramo(u, 0.06 + 0.07 * i, 0.32 + 0.07 * i))) * -5, em = tramo(u, t4 + 0.1, t4 + 0.34), sa = pico(u, t4 + 0.3, t4 + 0.56); LUZ_D(X, { hemi: 0.9 }); O.vs({ t, corte: -0.1, y: 0.1, esc: 1 });
  O.bombo('nav', SENOR(t, { x: 0.218, y: y(0) + 0.03 * sa, z: 0, esc: 0.205, ry: 0.42 * (1 - em) + 0.2 * em, mx: 0.7, abre: lerp(0.7, 0.9, em), cejaT: lerp(0.3, -0.3, em), bc: lerp(0.0, 0.13, em), lado: -0.08 * em, sinPies: true, mi: [1.0, -0.45, 0.8], md: [-1.05, -0.6, 0.5] }));
  O.bombo('nin', CRIO(t, { x: 0.698, y: y(1) + 0.03 * sa, z: 0, esc: 0.205, ry: -0.42 * (1 - em) - 0.2 * em, mx: -0.7, abre: lerp(0.95, 0.8, em), cejaT: lerp(0.5, -0.3, em), lado: 0.08 * em, sinPies: true, mi: [1.05, -0.6, 0.5], md: [-1.0, -0.45, 0.8] }));
  camara(W, [[0, 1.0, 4.2], [0, 1.0, 0]]);
};

// 4 · VOLVER A APOSTARLOS: el billete vuelve a casa tan contento… y el crío se lo come
const E4 = function (t, s, e, W, X, F) {
  const O = W.O, { M, R, D: DD } = MR(e), D = DD - 0.3, a1 = M[0] - 0.1, a2 = M[1] - 0.06, a3 = M[2] - 0.06;
  if (s < TTAB) { const q = MR(ESC[3]).M; tablaTres(t, s + (e.ini - ESC[3].ini) - (q[2] - 0.12), W, X, F, q[2] + 0.62 - (q[2] - 0.12)); return; }
  const BI = (o) => O.billete(Object.assign({ abre: 1, bw: 0.24, bd: 0.12, bt: 0.5, bl: 0.4, bc: 0.17, cejaA: 0.7, fase: s * 9, onda: 0.035 }, o));
  if (s < a1) {
    // sale de la chistera: ¡han vuelto los 20!
    const tS = Math.max(TTAB + 0.18, R[0].ini - 0.55), u = s - tS, k = tramo(u, 0, 0.42), ca = u > 0.42 ? Math.abs(Math.sin((u - 0.42) * 8.6)) : 0, x = lerp(-0.42, 0.24, k), y = 1.17 + 1.05 * k - 1.52 * k * k + 0.12 * ca; LUZ_D(X, { cal: [2.2, -0.2, 2.3, 2.2, 0xffe6bf] }); O.vs({ t, corte: 0.55, y: -0.1 }); O.podio(0, { x: -0.42, y: 0, z: 0, esc: 0.72, h: 0.2, col: 0x9a1522 });
    O.bombo('nav', SENOR(t, { x: -0.42, y: 0.144, esc: EN, ry: 0.18, aplasta: 1 - 0.1 * pico(u, -0.16, 0.02) + 0.05 * pico(u, 0, 0.24), som: { y: 0.95 * pico(u, -0.04, 0.6), r: -0.5 * pico(u, -0.04, 0.6) }, abre: 0.95, mx: u > 0 ? 0.6 : 0, my: u > 0 ? 0.4 : 0.6, cejaA: 0.9, cejaT: -0.1, bw: 0.24, bd: 0.08, bc: 0.16, mi: mezcla([1.05, 0.2, 0.7], [1.25, 0.55, 0.5], tramo(u, 0, 0.2)), md: mezcla([-1.05, 0.2, 0.7], [-1.2, 0.6, 0.5], tramo(u, 0, 0.2)), pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.05, fd: 0.05 }));
    if (u > -0.02) BI({ x, y, z: 0.45, esc: lerp(0.2, 0.53, sale(k)), rz: lerp(1.2, 0, sale(k)) + 0.12 * Math.sin(u * 8.6), ry: 0.1 * Math.sin(u * 5), risa: 0.5, mi: [0.98, 0.12 + 0.36 * k + 0.1 * Math.sin(u * 17), 0.12], md: [-0.98, 0.12 + 0.36 * k - 0.1 * Math.sin(u * 17), 0.12], pi: [0, 0, 1], pd: [0, 0, 1], ti: [0.22, -0.72 + 0.1 * ca, 0.08, 0.4 * ca], td: [-0.22, -0.72 + 0.1 * (1 - ca), 0.08, 0] }); F.chispas(s, tS, [-0.42, 1.4, 0.4], 0.5, 20); F.confeti(s, tS, [-0.35, 1.45, 0.4], 0.6, 26, 1.6); F.corazones(s, tS + 0.5, a1 - 0.2, [0.3, 1.1, 0.5], 0.5, 5);
    camara(W, via(s, [[TTAB, [-0.36, 1.08, 3.3], [-0.34, 0.98, 0]], [tS - 0.05, [-0.34, 1.08, 3.1], [-0.33, 0.98, 0]], [tS + 0.4, [-0.02, 1.08, 3.6], [-0.04, 0.98, 0], 'g'], [a1, [0.0, 1.06, 3.4], [-0.03, 0.97, 0]]]), sacude(s, [[tS, 0.02]]));
  } else if (s < a2) {
    // el crío le enseña un décimo
    const u = s - a1, d = a2 - a1, en = rebote(tramo(u, 0.02, 0.3)), te = suave(tramo(u, 0.35, 0.6)); LUZ_D(X, { cal: [2.3, 0.3, 2.0, 2.2, 0xe6dcff] }); O.vs({ t, corte: -0.25, y: -0.1 }); O.podio(1, { x: 0.46, y: 0, z: 0, esc: 0.72, h: 0.2, col: 0x4f279c });
    O.bombo('nin', CRIO(t, { x: 0.46 + 0.8 * (1 - en), y: 0.144, esc: EN, ry: -0.5, chup: 0, lado: -0.05, abre: 0.62, enf: 0.3, mx: -0.7, my: -0.1, cejaT: 0.7, cejaA: 0.5, cejaI: 0.6, bw: 0.3, bd: 0.05, bt: 0.9, bc: 0.18, md: [-0.95, 0.42 + 0.06 * Math.sin(u * 9), 0.95], dd: [-0.2, 1, 0.1], pd: [0.4, 0, -1], fd: 0.5, mi: [1.0, -0.5, 0.6] })); const q = O.en('nin', 'md');
    O.dec(0, { x: q[0] - 0.06, y: q[1] + 0.13, z: q[2] + 0.03, esc: 0.42, cara: 'nin', rz: 0.08 + 0.05 * Math.sin(u * 9), ry: 0.15 });
    BI({ x: -0.29 + 0.02 * te, y: 0.62 + 0.03 * Math.abs(Math.sin(u * 7)), z: 0.4, esc: 0.46, ry: 0.22, rz: 0.06 * te, abre: 1.1, pup: lerp(1, 1.35, te), mx: 0.55, my: 0.95, cejaA: 1, bw: lerp(0.14, 0.22, te), bd: lerp(0.03, 0.12, te), bt: 0.3, mi: [0.86, lerp(0.05, 0.3, te), 0.3], md: [-0.86, -0.1, 0.2] });
    camara(W, via(u, [[0, [0.04, 1.02, 3.3], [0.02, 0.88, 0]], [d, [0.05, 1.0, 3.0], [0.04, 0.88, 0]]]));
  } else if (s < a3) {
    // aspira: el billete se agarra al señor… y se escurre
    const u = s - a2, d = a3 - a2, ab = sale(tramo(u, 0, 0.16)), tz = 0.5 + 0.5 * Math.sin(u * 15), es = suave(tramo(u, d - 0.34, d)), vz = u * 46; LUZ_D(X, { cal: [2.6, 0.4, 1.8, 2.0, 0xe6dcff] }); O.vs({ t: t * 3, corte: -0.3, y: -0.1 }); O.podio(1, { x: 0.52, y: 0, z: 0, esc: 0.72, h: 0.2, col: 0x4f279c }); O.podio(0, { x: -0.72, y: 0, z: -0.1, esc: 0.62, h: 0.2, col: 0x9a1522 });
    O.bombo('nin', CRIO(t * 2.2, { x: 0.52, y: 0.144, esc: EN, ry: -0.62, chup: 0, lado: 0.1 * ab, incl: 0, aplasta: 1 + 0.03 * Math.sin(vz), abre: 0.9, enf: 0.4, pup: 0.7, mx: -0.6, my: -0.2, cejaT: 0.9, cejaA: 0.2, bw: 0.34 * ab, bu: 0.2 * ab, bd: 0.3 * ab, bt: 0, bl: 0.7, bc: 0, by: 0.02, mi: [1.05, -0.7, 0.3], md: [-0.7, -0.95, 0.8], fi: 0.9, fd: 0.9 })); const bo = O.en('nin', 'boca');
    O.bombo('nav', SENOR(t, { x: -0.72, y: 0.12, z: -0.1, esc: 0.34, ry: 0.6, lado: 0.08 - 0.05 * tz, abre: 1.1, pup: 0.7, mx: 0.8, cejaA: 1, cejaT: -0.6, bw: 0.2, bd: 0.12, bc: -0.1, som: { y: 0.05 * tz, r: -0.18 }, mi: [1.05, 0.25, 1.15], md: [0.35, 0.12, 1.35], fi: 0.85, fd: 0.85 }));
    const pb = mezcla([-0.03 + 0.05 * tz, 0.86, 0.42], bo, es), k = 1 - 0.72 * es; BI({ x: pb[0], y: pb[1], z: pb[2], esc: 0.5 * k, rz: 0.12 + 0.05 * Math.sin(vz) - 0.5 * es, ry: 0.25 + 0.4 * es, aplasta: 1 - 0.14 * tz - 0.2 * es, onda: 0.075, fase: -s * 26, abre: 1.25, pup: 0.5, mx: 0.7, my: 0, cejaA: 1.2, cejaT: -0.9, bw: 0.2, bu: 0.08, bd: 0.2, bt: 0, bl: 0.6, bc: -0.04, md: [-1.02, 0.0, 0.1], cd: [0, 0.4, 0], fd: 0.9, mi: [0.7, 0.62, 0.1], ti: [0.95, -0.3 + 0.1 * Math.sin(vz), 0.0, 0], td: [0.85, -0.5 - 0.1 * Math.sin(vz), 0.0, 0] });
    for (let i = 0; i < 9; i++) { const q = ((u * 2.1 + i * 0.137) % 1), v = q * q, z0 = [-0.9 + 0.2 * (i % 4), 0.35 + 0.17 * (i % 7), 0.55], p = mezcla(z0, bo, v); if (u > 0.06) X.moneda(p[0], p[1], p[2], q * 9 + i, q * 7, 0, 0.5 * (1 - 0.75 * v)); }
    camara(W, via(u, [[0, [0.0, 1.0, 3.35], [-0.02, 0.88, 0]], [d, [0.12, 0.98, 2.9], [0.12, 0.88, 0]]]), [0.008 * Math.sin(vz), 0.008 * Math.cos(vz * 1.3)]);
  } else {
    // ¡ñam! Mastica, eructa y sale otro décimo
    const u = s - a3, tN = 0.1, tE = R[2].fin - a3 + 0.03, ma = u > tN && u < tE - 0.1 ? Math.sin((u - tN) * 21) : 0, ab = rebote(tramo(u, tE, tE + 0.2)), cl = tramo(u, 0, tN); LUZ_D(X, { cal: [2.4, 0.3, 2.0, 2.0, 0xe6dcff] }); O.vs({ t, corte: -0.75, y: -0.1 }); O.podio(1, { x: 0, y: 0, z: 0, esc: 0.72, h: 0.2, col: 0x4f279c });
    O.bombo('nin', CRIO(t, { x: 0, y: 0.144, esc: EN, ry: 0, chup: 0, aplasta: 1 - 0.06 * ma - 0.1 * cosa(u, tN, 26, 8) + 0.07 * pico(u, tE - 0.1, tE + 0.16), lado: 0.04 * ma, som: { y: 0.1 * Math.max(0, ma) + 0.3 * pico(u, tE, tE + 0.3) }, abre: u < tE - 0.1 ? lerp(0.9, 0.12, cl) : 0.95, risa: u < tE - 0.1 ? 0.9 : 0.2, mx: 0, my: u > tE ? -0.3 : 0, cejaA: 0.8, cejaT: 0.1, bw: u < tN ? 0.34 : u < tE ? 0.17 + 0.05 * ma : 0.27, bu: u < tN ? 0.2 * (1 - cl) : u < tE ? 0.01 : 0.1, bd: u < tN ? 0.3 * (1 - cl) : u < tE ? 0.02 : 0.2, bc: u < tE ? 0.12 : 0.08, bx: u < tE ? 0.05 * ma : 0, bl: u > tE ? 0.6 : 0, mi: mezcla([0.72, -0.55, 1.02], [1.12, 0.1, 0.6], ab), md: mezcla([-0.72, -0.55, 1.02], [-1.12, 0.1, 0.6], ab), pi: [0, 0, ab > 0.5 ? 1 : -1], pd: [0, 0, ab > 0.5 ? 1 : -1], fi: 0.2, fd: 0.2 })); const bo = O.en('nin', 'boca');
    F.golpe(0, u, tN, [bo[0], bo[1] + 0.02, bo[2] + 0.2], 0.3); if (u > tE) { O.dec(0, { x: 0, y: bo[1] - 0.08 * ab, z: bo[2] + 0.06 + 0.1 * ab, rx: -0.3 * (1 - ab), esc: 0.43 * Math.max(0.05, ab), rz: 0.05 * vib(u, tE, 18, 3), cara: 'nin' }); F.humo(u, tE, [0, bo[1], bo[2] + 0.1], 0.36, 9, null, 0.5); }
    camara(W, via(u, [[0, [0.05, 0.98, 3.2], [0.02, 0.86, 0]], [tN, [0.0, 0.96, 3.02], [0, 0.85, 0], 'g'], [Math.max(tN + 0.1, D + TGU - a3), [0, 0.95, 2.72], [0, 0.82, 0]]]), sacude(u, [[tN, 0.05], [tE, 0.02]]));
  }
};

// 5 · A QUIEN TE HA DICHO «ESTE AÑO, AL NIÑO»: la abuela elige, y vuelta al duelo
const E5 = function (t, s, e, W, X, F) {
  if (s < TGU) return E4(t, s + (e.ini - ESC[4].ini), ESC[4], W, X, F);
  const O = W.O, { M, D } = MR(e), a = s - D, tE = M[0] - 0.04, tB = D - 0.66;
  if (a > -0.5) { duelo(t, a, W, X, F, { ap: (i) => rebote(tramo(a, -0.42 + 0.028 * i, -0.2 + 0.028 * i)) }); camara(W, via(a, [[-0.5, [0, 1.12, 4.7], [0, 1.02, 0]], [0, [0, 1.1, 4.3], [0, 1.04, 0], 'g']])); return; }
  const k = suave(tramo(s, tE - 0.05, tE + 0.16)), ba = suave(tramo(s, tB, D - 0.5)), du = 1 - k, os = Math.sin(s * 4.6), mn = tramo(s, tE + 0.18, tE + 0.5); LUZ_D(X); O.vs({ t, corte: -0.05 * k, y: -0.1 }); PODIOS(O, 0.62);
  O.bombo('nav', SENOR(t, { x: -0.62, y: PN, z: -0.12, esc: EN, ry: 0.42, lado: lerp(-0.08, 0.07, k), abre: lerp(0.8, 1.1, k), pup: lerp(1, 0.65, k), mx: 0.7, my: 0.1, cejaA: 0.6 + 0.5 * k, cejaT: lerp(-0.1, -0.95, k), bw: lerp(0.24, 0.16, k), bd: lerp(0.06, 0.12, k), bc: lerp(0.15, -0.14, k), mono: mn * mn, som: { y: 0.3 * pico(s, tE + 0.05, tE + 0.4), r: -0.3 * k }, mi: mezcla([1.0, -0.2 + 0.05 * os, 1.05], [0.3, -0.92, 0.95], k), di: k < 0.5 ? [0.6, 0.8, 0.3] : [-1, 0.2, 0.2], pi: k < 0.5 ? [0, 0, -1] : [0, 0, -1], fi: 0.5 * du + 0.1, md: [-1.12, -0.5, 0.5] })); if (k < 0.5) { const q = O.en('nav', 'mi'); O.dec(1, { x: q[0], y: q[1] + 0.09, z: q[2] + 0.03, esc: 0.33, rz: -0.12, cara: 'nav' }); }
  const sa = Math.abs(Math.sin((s - tE) * 9)) * k * (1 - ba); O.bombo('nin', CRIO(t, { x: 0.62, y: PN + 0.07 * sa, z: -0.12, esc: EN, ry: -0.42 + 0.3 * k, lado: 0.05 * os, mx: lerp(-0.7, -0.2, k), my: 0.1, abre: 1, guina: pico(s, tE + 0.6, tE + 1.1), cejaA: 0.8, cejaT: lerp(0.4, -0.1, k), som: { y: 0.16 * sa }, md: mezcla([-1.0, -0.2 - 0.05 * os, 1.05], [-1.02, 0.8, 0.4], k), dd: k < 0.5 ? [-0.6, 0.8, 0.3] : null, pd: k < 0.5 ? [0, 0, -1] : [0, 0, 1], fd: 0.5 * du, mi: mezcla([1.12, -0.5, 0.5], [1.02, 0.8, 0.4], k), pi: [0, 0, 1], fi: 0.6 * du })); if (k < 0.5) { const q = O.en('nin', 'md'); O.dec(2, { x: q[0], y: q[1] + 0.09, z: q[2] + 0.03, esc: 0.33, rz: 0.12, cara: 'nin' }); }
  const ya = -2.2 * ba * ba + 0.05 * sa, dud = du * Math.sin(s * 7.5); F.abuela({ x: 0, y: ya, z: 0.32, esc: 0.8, ry: 0.35 * dud * 0.6 + 0.1 * k, lado: 0.05 * dud, cab: [0.02, 0.4 * dud, -0.06 * k], mx: lerp(0.8 * Math.sign(dud), 0, k), my: 0.05, abre: lerp(0.95, 0.9, k), cejaA: 0.6 + 0.4 * k, bw: lerp(0.15, 0.33, k), bd: lerp(0.02, 0.17, k), bt: 0.5 * k, bl: 0.35 * k, bc: lerp(-0.02, 0.17, k), risa: 0.4 * k, mi: mezcla([0.16, 0.98, 0.34], [0.36, 1.3 + 0.03 * Math.sin(s * 11), 0.22], k), di: mezcla([-0.6, 0.8, 0], [0, 1, 0.1], k), pi: k > 0.5 ? [-0.3, 0, -1] : [0, 0, -1], fi: 0.5, md: mezcla([-0.24, 0.78, 0.34], [-0.34, 0.8, 0.3], k), fd: 0.4 }); if (k > 0.02) O.dec(3, { x: 0.36 * 0.8 + 0.02, y: ya + (1.3 + 0.03 * Math.sin(s * 11)) * 0.8 + 0.13, z: 0.32 + 0.25, esc: 0.37 * k, rz: -0.08 + 0.06 * Math.sin(s * 11), cara: 'nin' });
  if (k > 0) { F.confeti(s, tE + 0.02, [0.3, 1.3, 0.5], 0.6, 26, 1.5); F.corazones(s, tE + 0.1, tB - 0.2, [0.62, 1.2, 0.4], 0.5, 6); }
  camara(W, via(s, [[TGU, [-0.02, 1.14, 4.0], [0, 0.98, 0]], [tE, [0, 1.12, 3.78], [0, 0.99, 0]], [tE + 0.2, [0.02, 1.12, 3.62], [0.02, 0.99, 0], 'g'], [D - 0.5, [0, 1.12, 3.9], [0, 1.0, 0]]]), sacude(s, [[tE + 0.02, 0.02]]));
};

const TRES = function (t, k, s, e, W) { const X = W.X; X.apagar(); W.B.suelo(true); W.F.empieza(); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, W.F); W.F.acaba(); X.cierra(); };

// ═════════ sonido ═════════
const golpes = (L) => {
  const TB = 1.62, TN = 0.3, TV = 0.74, TTAB = 0.62, TGU = 0.8, a = L.escenas.map(e => ({ i: e.ini, f: e.fin, D: e.fin - e.ini, M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res) })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { const { M, R } = a[0], tC = M[0] + 0.12, tD = M[1] - 0.12, tL = R[1].ini; pon(0, 0.0, 'nin-bombo', 0.34, TB); pon(0, 0.09, 'nin-choque', 0.7); pon(0, TN, 'fir-plin3', 0.42); pon(0, TV, 'fir-plin1', 0.36); pon(0, TB, 'whoosh', 0.3); pon(0, TB + 0.16, 'ding', 0.3); pon(0, TB + 0.35, 'nin-carton', 0.6); pon(0, TB + 0.56, 'fir-silbido', 0.24, tC); pon(0, tC, 'dec-aire', 0.24); for (let i = 0; i < 7; i++) pon(0, tC + 0.12 + 0.07 * i, 'tic', 0.3); pon(0, tL + 0.02, 'fir-plin1', 0.42); pon(0, tD, 'whoosh', 0.22); pon(0, tD + 0.3, 'nin-chupete', 0.4); pon(0, R[2].fin + 0.02, 'jer-chan', 0.34); }
  { const { M, R } = a[1], c1 = M[1] - 0.12; pon(1, 0.02, 'nin-bolas', 0.4); [-0.06, 0.2, 0.46].forEach((x, i) => pon(1, R[0].ini + x, 'fir-plin' + (i + 1), 0.5)); pon(1, c1, 'whoosh', 0.26); pon(1, c1 + 0.02, 'nin-bolas', 0.34); pon(1, R[1].ini + 0.06, 'nin-gong', 0.42); pon(1, R[1].ini + 0.62, 'nin-monoculo', 0.4); }
  { const { M } = a[2]; pon(2, 0.03, 'nin-vitores', 0.34, M[0] + 0.3); pon(2, 0.05, 'abu-pops', 0.3); [M[0] + 0.02, M[1] + 0.04, M[2] + 0.06].forEach((x, i) => pon(2, x + 0.06, 'nin-cae' + (i + 1), 0.46)); pon(2, M[2] + 0.42, 'ayu-wah', 0.24); }
  { const { M, R } = a[3], tT = M[2] - 0.12, tU = M[1] + 0.02; pon(3, 0.02, 'whoosh', 0.22); for (let o = 0; o < 12; o++) pon(3, 0.36 + (tU - 0.62) * o / 12, 'tic', 0.34); pon(3, tU, 'fir-oro', 0.44); pon(3, tT, 'paq-papel', 0.34); [0, 1, 2].forEach(i => pon(3, tT + 0.22 + 0.12 * i, 'pop', 0.26)); pon(3, M[2] + 0.62, 'pop', 0.34); pon(3, M[3] + 0.06, 'fsa-campana', 0.3); }
  { const { M, R } = a[4], a1 = M[0] - 0.1, a2 = M[1] - 0.06, a3 = M[2] - 0.06, tS = Math.max(TTAB + 0.18, R[0].ini - 0.55), tE = R[2].fin + 0.03; pon(4, TTAB - 0.02, 'whoosh', 0.24); pon(4, tS, 'fir-tapon', 0.4); pon(4, tS + 0.1, 'ayu-tachan', 0.2, a1); pon(4, a1 + 0.02, 'dec-aire', 0.22); pon(4, a1 + 0.32, 'caj-psst', 0.34); pon(4, a2, 'fsa-aspira', 0.42, a3); pon(4, a3 + 0.08, 'nin-nam', 0.7); pon(4, a3 + 0.34, 'caj-mastica', 0.36, tE - 0.05); pon(4, tE, 'caj-eructo', 0.42); }
  { const { M, D } = a[5], tE = M[0] - 0.04; pon(5, TGU - 0.02, 'whoosh', 0.24); pon(5, tE, 'pop', 0.4); pon(5, tE + 0.06, 'nin-vitores', 0.22, D - 0.6); pon(5, tE + 0.34, 'nin-monoculo', 0.34); pon(5, D - 0.66, 'gas-resbala', 0.26); pon(5, D - 0.42, 'abu-pops', 0.34); }
  return g;
};

const pildoras = {
  'es-nino-uno-de-tres': pildora3d({
    slug: 'es-nino-uno-de-tres', cuenta: 'es', voz: VOZ_ELEVEN, T: { es: { titulo: 'En el Niño toca a uno de cada tres… y casi siempre son tus propios 20 €', guion: GUION } },
    fijo: () => '<div class="hud i fmt">6 DE ENERO</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: PAQ.SCRIPT + '\nconst SIN_TABLERO = true;\n' + FAM.SCRIPT + '\n' + BOL.SCRIPT + '\n' + BOM.SCRIPT + '\n' + AYUDA + '\nconst tablaTres = ' + tablaTres.toString() + ',\n' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, cola: 1.35, corte2d: 'seco', pausas: { 2: { frase: 0, dur: 0.5 }, 4: { frase: 0, dur: 1.6 }, 5: { frase: 0, dur: 0.85 } }, texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
