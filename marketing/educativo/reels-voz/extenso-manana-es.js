// Formato extenso (≈34 s) · @finanziapp.es (España), en 3D (tres.js + _paquete3d.js + _familia3d.js + _cara3d.js + _cabalgata3d.js + _taco3d.js). Sale el lunes 28-dic-2026 a las 20:30 de Madrid.
// es-manana-te-los-doy · «La cena de Navidad la pagaste tú. Y aún te deben cincuenta euros.» El taco de calendario que siempre dice MAÑANA. Guion, fuentes y portada: guiones/2027-01-es-manana-te-los-doy.md.
// Los palos se los lleva EL TACO, nunca la persona que debe. Ninguna marca de mensajería ni de pagos; el chat es un cómic propio. Voz ya grabada (VOZ_ELEVEN): no cambiar ni una coma de las frases.
//
// Fuentes (leídas el 25-dic-2026; copias en el taller):
// - Sentencia del Juzgado de Primera Instancia n.º 6 de Granollers (Barcelona), juicio verbal 1358/2023, que firma una jueza: «queda constancia tanto de la cantidad total reclamada, al acompañar los justificantes bancarios […] como de la realidad
//   de la deuda, ante su reconocimiento […] en las conversaciones»; «no está sujeto a forma alguna, siendo perfectamente válido su concertación verbal (1278 del CC)»; condena a pagar 5.000 euros; «no es firme».
//   https://www.economistjurist.es/wp-content/uploads/sites/2/2024/02/Sentencia-whatsapp.pdf · Economist & Jurist (29-2-2024): «un préstamo verbal que le hizo un amigo, del que no había contrato por escrito».
// - Código Civil (https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763): art. 1964.2 (cinco años), art. 1973 (la prescripción se interrumpe «por cualquier acto de reconocimiento de la deuda por el deudor»), art. 1755 (sin intereses si no se pactaron).
// - Cataluña: art. 121-20 («prescriben a los diez años») y 121-14 (vuelve a empezar «de nuevo y completamente»), https://www.boe.es/buscar/act.php?id=BOE-A-2003-2410 · Navarra: cinco años, https://www.boe.es/buscar/act.php?id=BOE-A-1973-330
// - Sin abogado hasta 2.000 €: LEC, arts. 23.2.1.º y 31.2.1.º, https://www.boe.es/buscar/act.php?id=BOE-A-2000-323 · Antes hay que intentar un acuerdo: Ley Orgánica 1/2025, art. 5.1, https://www.boe.es/buscar/act.php?id=BOE-A-2025-76
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), CAR = require('./_cara3d'), CAB = require('./_cabalgata3d'), TAC = require('./_taco3d');

cuadra('sale el lunes 28/12/2026', new Date(Date.UTC(2026, 11, 28)).getUTCDay(), 1);
cuadra('8 cenas de 50 € son 400 €', 8 * 50, 400);
cuadra('cinco fajos de 1.000 € son 5.000 €', 5 * 1000, 5000);
cuadra('cinco años desde 2026', 2026 + 5, 2031);

const TEXTO = `No hace falta que escribas nada. Solo mándaselo. 😇

La cena de Navidad la pagaste tú, y cada vez que preguntas te dicen «sí, sí, mañana te los doy». Pues no borres ese mensaje: vale más de lo que parece.

En 2024, una jueza de Granollers (Barcelona) condenó a un hombre a devolver 5.000 € que le había prestado un amigo. No había contrato por escrito. Había un chat en el que reconocía la deuda, y los justificantes del banco. La sentencia todavía se podía recurrir.

¿Cuánto tiempo tienes? Cinco años como poco (Código Civil, art. 1964). En Cataluña, diez. Y cada vez que reconoce la deuda, el plazo vuelve a empezar (art. 1973).

Para que no se pierda:
1. Que conteste por escrito.
2. Que se vea cuánto es y de qué.
3. Guarda la conversación en el móvil, no solo una captura, y el justificante de lo que pagaste.

Si prefieres escribirle, algo así lo deja claro: «Oye, me debes 50 € de la cena del 19 de diciembre. ¿Qué día me los das?».

Y si un día toca ir al juzgado: hasta 2.000 € puedes ir sin abogado ni procurador, pero antes hay que intentar un acuerdo y poder demostrarlo. Intereses, solo si los pactasteis.

Contenido educativo, no es asesoramiento legal.

Fuentes: sentencia del Juzgado de Primera Instancia n.º 6 de Granollers, Economist & Jurist (29-2-2024) y BOE. Consultado el 25-12-2026.

#deudas #amigos #cenadenavidad #finanzaspersonales #sabiasque`;

const GUION = [
  [0, 'La *cena de Navidad* §la pagaste *tú*. §Y aún te deben *{{50 euros|cincuenta euros}}*.'],
  [1, 'Cada vez que *preguntas*, §lo mismo: §“sí, sí, *mañana te los doy*”.'],
  [2, 'Pues *no borres* ese mensaje. §Cerca de *Barcelona*, §una jueza *condenó* a un hombre §a devolverle a su amigo *{{5.000 euros|cinco mil euros}}*. §No había contrato: §había un *chat*.'],
  [3, 'Y hay más. §Tienes *{{5 años|cinco años}}* para reclamar, §*como poco*.'],
  [4, 'Y cada *“mañana te los doy”* §los pone otra vez a *cero*: §está *reconociendo la deuda*.'],
  [5, '*Mándaselo* a quien *tú sabes*. §No hace falta que §escribas *nada*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .06em; } #sub { text-shadow: 0 2px 14px rgba(0,0,0,.95), 0 0 5px rgba(0,0,0,.9); }
  #sub > div { margin: 0 -90px; padding: 30px 90px; background: radial-gradient(closest-side, rgba(7,11,22,.6) 0%, rgba(7,11,22,.42) 58%, rgba(7,11,22,0) 100%); } #sub .w.luego { opacity: .7; }
  .vin { background: radial-gradient(140% 90% at 50% 48%, transparent 64%, rgba(3,5,12,.26) 100%), linear-gradient(rgba(7,11,22,.66) 0%, rgba(7,11,22,.5) 19%, transparent 32%, transparent 85%, rgba(7,11,22,.42) 100%); }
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
  // 0 · Te deben 50 €: MAÑANA, MAÑANA, MAÑANA
  { html: () => '' },
  // 1 · El chat, y el taco que teclea
  { html: () => '' },
  // 2 · No borres; el juicio; sin contrato; con chat
  { html: () => rt('amb p', 'CERCA DE BARCELONA, <span class="am">2024</span>', 'top:1520px') + nota('Caso real, 2024. Presentó también<br>los justificantes del banco', 'top:1548px') + rt('amb p', 'SIN CONTRATO <span class="am">POR ESCRITO</span>', 'top:1440px') + rt('verde', 'PERO CON <span class="ve">CHAT</span>', 'top:1500px'),
    anim: function (s, e, el) { const q = T2(e), r = el.querySelectorAll('.rt'); ver(r[0], s, q.tJ + 0.12, q.tG - 0.02); ver(el.querySelector('.nota'), s, q.tM + 0.1, q.tN - 0.06); ver(r[1], s, q.tN + 0.2, q.tH - 0.05); ver(r[2], s, q.tH + 0.18); } },
  // 3 · El parquímetro de los cinco años
  { html: () => rt('amb p', 'PARA RECLAMAR: <span class="am">5 AÑOS</span>', 'top:1462px') + nota('Como poco. En Cataluña, 10', 'top:1552px'),
    anim: function (s, e, el) { const q = T3(e); ver(el.querySelector('.rt'), s, q.tT + 0.1); ver(el.querySelector('.nota'), s, q.tT + 0.7); } },
  // 4 · Se le escapa MAÑANA y vuelve a cero; cartel para la captura
  { html: () => rt('amb p', 'PARA RECLAMAR: <span class="am">5 AÑOS</span>', 'top:1462px') + nota('Como poco. En Cataluña, 10', 'top:1552px') + bo('yo', '¿Y MIS 50 €?', 'left:71%;top:1024px;font-size:60px;--c:52%') + bo('', '¡MAÑANA!', 'left:26%;top:716px;font-size:72px;--c:50%') + bo('', '¡MAÑANA!', 'left:26%;top:716px;font-size:72px;--c:50%') + rt('verde p', '«MAÑANA» = <span class="ve">RECONOCE LA DEUDA</span>', 'top:1470px;font-size:52px'),
    anim: function (s, e, el) { el.style.opacity = 1; const q = T4(e), r = el.querySelectorAll('.rt'), n = el.querySelector('.nota'), b = el.querySelectorAll('.bo'); [r[0], n].forEach(x => { if (!x) return; x.style.opacity = s < X3 ? 1 : 0; x.style.transform = 'translateX(-50%)'; }); ver(b[0], s, X3 + 0.12, q.t1 - 0.02); ver(b[1], s, q.t1, q.c1 + 0.3); ver(b[2], s, q.t2, q.c2 + 0.24); ver(r[1], s, q.c1 + 0.36, q.tB - 0.04); } },
  // 5 · La última hoja: HOY. Y otro taco nuevo
  { html: () => rt('amb p', 'ESTE VÍDEO <span class="am">SE LO DICE POR TI</span>', 'top:1448px'), anim: function (s, e, el) { const q = T5(e); ver(el.querySelector('.rt'), s, q.tN, q.tW - 0.06); } }
];

// ——— instantes de cada escena: los usan la animación (en la página) y los sonidos (aquí) ———
const TIEMPOS = `
const TQ = 0.28, X3 = 0.6, X4 = 1.98;   // rótulo del gancho · colas de la escena 3 y de la 4 dentro de la siguiente (la voz espera)
const T0 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { h1: 1.22, h2: 1.82, h3: R[R.length - 1].ini - 0.02, tG: R[R.length - 1].ini + 0.42 }; };
const T1 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { q0: 0.3, tT: M[0] - 0.06, tC: M[1] - 0.1, r1: M[1] + 0.06, r2: M[1] + 0.52, r3: R[R.length - 1].ini + 0.02, tO: R[R.length - 1].ini + 0.42 }; };
const T2 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { tS: R[0].ini + 0.02, tV: R[0].ini + 0.66, tJ: M[0] - 0.07, tL: M[0] + 0.3, tG: R[2].ini - 0.04, tM: M[2] - 0.05, tC: R[3].ini, tN: M[3] - 0.07, tH: M[4] - 0.07 }; };
const T3 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { tT: R[0].ini - 0.04, d4: R[0].ini + 0.62, d3: R[0].ini + 1.02, d2: M[1] - 0.08, tP: M[1] - 0.04 }; };
const T4 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { t1: R[0].ini - 0.02, c1: M[0] - 0.04, t2: R[1].ini - 0.36, c2: R[1].ini + 0.04, tT: M[1] - 0.06, tB: M[1] + 0.62 }; };
const T5 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, f = e.seg[0].ini + e.seg[0].dur; return { D, tA: X4, tH: R[1].ini + 0.02, tC: M[0] - 0.02, tE: M[1] - 0.02, tN: M[0] + 0.1, tF: f - 0.1, tW: D - 1.75, tP: D - 1.35 }; };
`;
const TI = new Function(TIEMPOS + 'return { TQ, X3, X4, T0, T1, T2, T3, T4, T5 };')();

// ——— ayudas de la página ———
const POSES = `
const LIENZO = document.getElementById('c3d'), borra = (h, v) => { const a = Math.round(h || 0), b = Math.round(v || 0), f = document.getElementById('bar-f'); if (a < 2 && b < 2) { if (LIENZO.style.filter) LIENZO.style.filter = ''; return; } f.setAttribute('stdDeviation', a + ' ' + b); LIENZO.style.filter = 'url(#bar)'; };
const pico = (s, t0, d) => Math.max(0, 1 - Math.abs(s - t0) / d), une = Object.assign, mix = (a, b, u) => { const m = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k], y = b[k]; m[k] = Array.isArray(x) && Array.isArray(y) ? mezcla(x, y, u) : typeof x === 'number' || typeof y === 'number' ? lerp(x == null ? (W3.K.DEF[k] || 0) : x, y == null ? (W3.K.DEF[k] || 0) : y, u) : u < 0.5 ? x : y; } return m; };
const AMAR = [W3.X.pulido(0xffb300, { roughness: 0.3, envMapIntensity: 0.4, emissive: 0xd98400, emissiveIntensity: 0.62 })], VERDV = [W3.X.pulido(0x18b35a, { roughness: 0.3, envMapIntensity: 0.4, emissive: 0x0f8a42, emissiveIntensity: 0.6 })], TINTA = new W3.X.T.MeshBasicMaterial({ color: 0x1a1430 });
const MUDAS = new Set(), muda = (m) => { if (!MUDAS.has(m)) W3.S.traverse(o => { if (o.isMesh && o.material === m) { o.castShadow = false; MUDAS.add(m); } }); };
const golpeT = (k, txt, s, t0, o, w, n) => { if (s < t0 - 0.13) return; W3.X.cae(k, txt, s, t0, o); const N = n || 12; for (let i = 0; i < N; i++) { const a = i / N * 6.2832; W3.X.cae(k + 'o' + i, txt, s, t0, Object.assign({}, o, { px: o.px + w * Math.cos(a), py: o.py + w * Math.sin(a), d: o.d + 0.035, mat: TINTA })); } muda(TINTA); };
// caras del taco (metros de la hoja)
const BUENO = { bw: 0.1, bu: 0.006, bd: 0.034, bt: 0.5, bl: 0.35, bc: 0.03, cejaA: 0.7 }, PILLO = { abre: 0.72, risa: 0.4, cejaA: 0.2, cejaT: 0.35, bw: 0.09, bc: 0.036, bx: 0.01 }, SUSTO = { abre: 1.3, ojoG: 1.14, pup: 0.55, cejaA: 1.4, cejaT: -0.5, bw: 0.045, bu: 0.014, bd: 0.04, bc: 0 }, APURO = { abre: 1.1, cejaA: 0.8, cejaT: -0.65, bw: 0.08, bc: -0.018, bo: 0.004 }, SILBA = { abre: 0.8, my: 0.7, cejaA: 0.8, bw: 0.024, bu: 0.012, bd: 0.012, bc: 0 }, CANTA = (s) => ({ bw: 0.075, bu: 0.012, bd: 0.03 + 0.045 * Math.abs(Math.sin(s * 19)), bt: 0.35, bl: 0.5, cejaA: 0.9 });
// la cena: s0 = 0 es el fotograma 0 (s0 < 0: el final del vídeo)
const ET = 0.86, CAM0 = [[0.06, 2.02, 2.95], [0, 0.86, -0.25]], CENA = (t, s0, C) => { C.cena(); C.cuenta({ u: lerp(0.22, 1, suave(tramo(s0, 0.02, 0.95))), z0: 0.34 }); };
const SAL = (s0) => ({ lado: 0.045 * Math.sin(s0 * 5.2), aplasta: 1 + 0.018 * Math.sin(s0 * 10.4) });
`;

// 0 · Gancho: 0,00 la mesa después de la cena, siete sillas vacías y el taco sonriendo · 0,28 TE DEBEN 50 € · 1,22 y 1,82 una mano arranca la hoja: MAÑANA, MAÑANA · 2,42 dos de golpe · 2,86 guiño
const E0 = function (t, s, e, W, X, F, K, Q, C) {
  const { h1, h2, h3, tG } = T0(e), D = e.fin - e.ini - 0.3; CENA(t, s, C); camara(W, via(s, [[0, CAM0[0], CAM0[1]], [h1, [0.05, 1.94, 2.72], [0, 0.86, -0.22], 'r'], [h3, [0.03, 1.88, 2.55], [0, 0.88, -0.2], 'r'], [tG + 0.05, [0.02, 1.76, 2.2], [0, 0.96, -0.1], 'g'], [D + 0.3, [0.02, 1.74, 2.1], [0, 0.97, -0.08], 'r']]), sacude(s, [[TQ, 0.045], [TQ + 0.15, 0.06], [h1, 0.02], [h2, 0.02], [h3, 0.035]]));
  const H = [h1, h2, h3], dur = 0.2, act = H.findIndex(h => s > h - dur && s < h + 0.02), alza = act >= 0 ? Math.pow(tramo(s, H[act] - dur + 0.04, H[act]), 1.5) * 0.9 : 0, ult = Math.max(...H.map(h => (s >= h ? h : -9))), tem = s - ult < 0.4 ? Math.exp(-(s - ult) * 8) * Math.sin((s - ult) * 40) : 0, gui = s > tG && s < tG + 0.34 ? 1 : 0;
  const T = C.taco(une({}, BUENO, gui ? { guina: 1, bc: 0.045, bx: 0.012 } : s > h3 + 0.05 ? PILLO : {}, SAL(s), { x: 0, y: C.YM, z: 0, esc: ET, t, alza, abre: (gui ? 1 : 1.0 * K.parpadea(s, 0.9)), my: act >= 0 ? -0.25 : 0.05, lado: 0.045 * Math.sin(s * 5.2) + 0.05 * tem, mx: 0 })); void T;
  const P = [0, C.YM + 0.5, 0.36]; H.forEach((h, i) => { C.arranca(i * 2, s, h, P, [[-0.95, 1.5, 0.75], [0.9, 1.6, 0.6], [-1.0, 1.7, 0.5]][i], ET); if (i === 2) C.arranca(5, s, h + 0.04, P, [0.85, 1.35, 0.8], ET); }); C.monton(s < h1 + 0.7 ? 0 : s < h2 + 0.6 ? 2 : 4, [-0.33, C.YM, 0.12], 0.62);
  // la mano que arranca
  if (s > h1 - 0.42 && s < h3 + 0.5) { const k = H.reduce((a, h) => Math.max(a, s < h ? 1 - Math.abs(s - h + 0.1) / 0.32 : 1 - (s - h) / 0.3), 0), u = suave(Math.max(0, Math.min(1, k * 1.6))), up = act >= 0 ? alza : 0, tira = H.reduce((a, h) => a + (s >= h && s < h + 0.3 ? Math.sin(PI * (s - h) / 0.3) : 0), 0), x = lerp(0.95, 0.22, u) + 0.24 * tira, y = C.YM + lerp(0.12, 0.2 + 0.42 * up, u) + 0.34 * tira, z = 0.42 + 0.2 * up + 0.12 * tira; C.manos(0, [x + 0.7, 0.62, 1.15], [x, y, z], { di: [-1, 0.45, -0.35], pi: [0.1, 0.2, -1], fi: [0.5, 0.5, 0.5, 0.5] }); }
  F.confeti(s + 0.3, 0, [-0.4, 1.9, -0.6], 0.8, 40, 2.6); F.confeti(s + 0.3, 0, [0.4, 1.9, -0.6], 0.8, 40, 2.6);
  golpeT('q1', 'TE DEBEN', s, TQ, { px: 540, py: 1236, d: 1.5, alto: 128, max: 860, rz: 0.02, mat: AMAR[0] }, 11, 12); golpeT('q2', '50 €', s, TQ + 0.15, { px: 540, py: 1444, d: 1.45, alto: 240, max: 900, rz: 0.02, mat: AMAR[0] }, 14, 14);
};

// 1 · «¿Me pasas los 50 €?» · el taco teclea, encantado · «sí, sí, mañana te los doy», tres veces; al chat se le van los ojos
const E1 = function (t, s, e, W, X, F, K, Q, C) {
  const { q0, tT, tC, r1, r2, r3, tO } = T1(e), D = e.fin - e.ini - 0.3; borra(90 * Math.max(pico(s, tT, 0.045), pico(s, tC, 0.045)), 0);
  if (s >= tT && s < tC) {   // ——— el taco, tecleando
    C.plato('ciruela'); camara(W, via(s, [[tT, [0.24, 1.12, 2.3], [0.06, 0.72, 0]], [tC, [0.14, 1.08, 2.05], [0.05, 0.72, 0], 'r']])); const k = Math.floor(s * 11) % 2, g = (i) => 0.05 * Math.abs(Math.sin(s * 17 + i * 1.6)); C.taco(une({}, BUENO, { bw: 0.085, my: -0.55, feliz: 0, abre: 0.8, bl: 0.6, bd: 0.03 }, { x: -0.1, y: 0.18, z: 0, esc: 1, t, lado: 0.05 * Math.sin(s * 17), aplasta: 1 + 0.02 * Math.sin(s * 34), mi: [0.13, 0.3 + g(0), 0.62], md: [-0.13, 0.3 + g(1), 0.62], di: [-0.1, -0.55, 1], dd: [0.1, -0.55, 1], pi: [0, -1, -0.4], pd: [0, -1, -0.4], fi: [0.5, 0.05, 0.6, 0.6], fd: [0.5, 0.05, 0.6, 0.6] })); C.teclado({ x: -0.1, y: 0.42, z: 0.72, rx: 0.28, k1: Math.floor(s * 23) % 21, k2: Math.floor(s * 17 + 7) % 21 }); void k; C.monton(38, [0.52, 0.0, -0.05], 1.0); C.arranca(3, s, tT + 0.3, [-0.1, 0.8, 0.4], [0.7, 1.5, -0.2], 0.7); return;
  }
  C.plato('verde'); const n = s < tC ? (s >= q0 ? 1 : 0) : 1 + (s >= r1 ? 1 : 0) + (s >= r2 ? 1 : 0) + (s >= r3 ? 1 : 0), L = [q0, r1, r2, r3], ul = Math.max(...L.map(h => (s >= h ? h : -9))), gol = Math.exp(-(s - ul) * 9) * Math.sin((s - ul) * 34), roll = suave(tramo(s, tO, tO + 0.42)), an = roll * PI * 1.1;
  camara(W, s < tT ? via(s, [[0, [0, 1.3, 3.35], [0, 1.21, 0]], [tT, [0, 1.29, 3.12], [0, 1.205, 0], 'r']]) : via(s, [[tC, [0, 1.29, 3.15], [0, 1.205, 0]], [r3, [0, 1.28, 3.02], [0, 1.2, 0], 'r'], [D + 0.3, [0, 1.28, 2.94], [0, 1.205, 0], 'r']]), sacude(s, [[q0, 0.012], [r1, 0.018], [r2, 0.018], [r3, 0.022]]));
  C.chat(une({}, s < tT ? { abre: 1.1, my: -0.5, cejaA: 0.8, bw: 0.06, bc: 0.03 } : roll > 0 ? { mx: 0.9 * Math.sin(an), my: 0.95 * Math.sin(PI * Math.min(1, roll * 1.05)) + 0.1, abre: 0.85, cejaA: 1.1, bw: 0.05, bc: -0.014 } : { my: -0.7, mx: -0.25, abre: 1 - 0.18 * (n - 1), cejaA: 0.2, bw: 0.055, bc: 0.02 - 0.014 * (n - 1) }, { x: 0, y: 1.12 - 0.06 * roll * 0, z: 0, esc: 1.04, n, aplasta: 1 + 0.035 * gol, lado: 0.012 * gol, mi: [0.55, -0.32, 0.16], md: [-0.55, -0.32, 0.16] })); if (n > 0) F.chispas(s, ul, [n > 1 ? -0.1 : 0.15, 1.5 - 0.27 * n, 0.2], 0.35, 7);
};

// ——— el juzgado: la jueza, el testigo y el taco en el banquillo ———
const SALA = function (t, s, X, F, K, Q, C, o) {
  Q.juzgado(); Q.mesa({ y: 0.35, z: -0.1, sinLampara: 1 }); C.jueza(une({ abre: 0.95 * K.parpadea(s, 0.4) }, { x: -0.24, y: 0.35, z: -0.6, mundo: 1, mi: [-0.03, 1.385, 0.2], di: [0.2, 0.2, 1], pi: [0, -1, 0], fi: 0.95, md: [-0.58, 1.27, 0.05], dd: [0.2, -0.1, 1], pd: [0, -1, 0], fd: 0.3 }, o.j)); Q.mazo({ x: -0.83, y: 1.215, z: 0.16, giro: o.giro });
  C.estrado({ x: 0.47, z: 0.85 }); C.chat(une({ abre: 0.95 * K.parpadea(s, 1.5), n: 4, lazo: 1 }, o.c, { x: 0.47, y: 0.94 + (o.cy || 0), z: 0.84, esc: 0.66 })); if (o.jus !== 0) C.justificante({ x: 0.47, y: 0.645, z: 1.16, rx: -0.95, esc: 0.66 });
  C.banquillo({ x: -0.47, z: 1.35 }); C.taco(une({}, { x: -0.47, y: 0.33, z: 1.3, esc: 0.7, t, ry: 0.2, ti: [0, -0.02, 0.06, -0.3], td: [0, -0.02, 0.06, -0.3] }, o.p)); C.monton(o.m || 0, [-0.98, 0, 0.7], 0.8);
};
// 2 · Un dedo gigante va a BORRAR · ¡PUM!, condenado · cinco fajos: 5.000 € · la carpeta del contrato, vacía y con polilla · el chat, testigo estrella
const E2 = function (t, s, e, W, X, F, K, Q, C) {
  const { tS, tV, tJ, tL, tG, tM, tC, tN, tH } = T2(e), D = e.fin - e.ini - 0.3; borra(100 * Math.max(pico(s, tJ, 0.05), pico(s, tN, 0.05), pico(s, tH, 0.05)), 0);
  if (s < tJ) {   // ——— no lo borres
    C.plato('verde'); const u = suave(tramo(s, 0.0, tS + 0.1)), pa = s > tS + 0.1 ? 1 : 0, re = suave(tramo(s, tV - 0.12, tV + 0.1)), tem = pa && re < 0.5 ? 0.008 * Math.sin(s * 60) : 0, sa = tramo(s, tV + 0.12, tV + 0.36), z = s - tV - 0.36, pl = z > 0 ? Math.exp(-z * 13) * Math.cos(z * 26) : 0; camara(W, via(s, [[0, [0, 1.28, 3.05], [0, 1.2, 0]], [tS + 0.1, [0, 1.22, 2.72], [0, 1.17, 0], 'r'], [tJ, [0, 1.22, 2.62], [0, 1.17, 0], 'r']]), sacude(s, [[tS + 0.1, 0.03]]));
    C.chat(une({}, re > 0.5 ? { feliz: 1, bw: 0.075, bd: 0.03, bt: 0.4, bl: 0.4, cejaA: 0.8 } : { abre: 1.3, ojoG: 1.16, pup: 0.5, my: -0.8, cejaA: 1.4, cejaT: -0.6, bw: 0.07, bu: 0.014, bd: 0.05, bl: 0.4 }, { x: 0, y: 1.12, z: 0, esc: 1.04, n: 3, borra: 1 - re, vuelve: rebote(tramo(s, tV, tV + 0.15)), brinca: 0.055 * Math.sin(PI * sa), chafa: 1 + 0.1 * Math.sin(PI * Math.min(1, sa * 1.6)) * (sa < 1 ? 1 : 0) - 0.2 * pl, vuR: 0.06 * Math.sin(2 * PI * sa), lado: tem * 2, aplasta: 1 + 0.03 * Math.sin(s * 30) * (1 - re) * u - 0.022 * pl, mi: re > 0.5 ? [0.54, -0.3, 0.16] : [0.57, 0.42, 0.16], md: re > 0.5 ? [-0.54, -0.3, 0.16] : [-0.57, 0.42, 0.16], di: re > 0.5 ? [0.1, -1, 0.2] : [0.1, 1, 0.1], dd: re > 0.5 ? [-0.1, -1, 0.2] : [-0.1, 1, 0.1], pi: re > 0.5 ? [-1, 0, 0] : [0, 0, 1], pd: re > 0.5 ? [1, 0, 0] : [0, 0, 1], fi: re > 0.5 ? 0.3 : 0, fd: re > 0.5 ? 0.3 : 0 })); if (s > tS && s < tS + 0.95) Q.suelta('¡NO!', '#c9152c', { x: 0.2, y: 1.12, z: 0.42, esc: 0.62 * rebote(tramo(s, tS, tS + 0.12)), rz: 0.14 + 0.03 * Math.sin(s * 40), op: 1 - tramo(s, tS + 0.8, tS + 0.95) });
    F.chispas(s, tV + 0.02, [-0.09, 0.66, 0.2], 0.35, 8);
    const y = lerp(0.05, 0.6, u) - 0.7 * re, zm = lerp(1.1, 0.34, u) + tem; C.manos(0, [0.75, y - 0.7, 1.0], [0.21, y - 0.09, zm + 0.1], { di: [-0.6, 0.6, -0.8], pi: [0, -1, -0.3], fi: [0.75, 0, 0.95, 0.95] }); return;
  }
  if (s >= tN && s < tH) {   // ——— el contrato: ni rastro
    C.plato('ciruela'); const u = 1 - Math.pow(1 - tramo(s, tN + 0.22, tN + 0.5), 2), a = s - tN - 0.42; camara(W, via(s, [[tN, [0.12, 1.18, 2.35], [0, 1.12, 0]], [tH, [0.05, 1.16, 1.95], [0, 1.12, 0], 'r']])); C.contrato0({ x: lerp(0, 0.2, u), y: 1.12, z: 0, abre: u, esc: 1.45, ry: 0.05 * Math.sin(s * 3) }); if (a > 0) C.polilla({ x: 0.06 + 0.2 * Math.sin(a * 5.5) - 0.1 * a, y: 1.12 + 0.45 * a + 0.04 * Math.sin(a * 17), z: 0.18 + 0.5 * a, t, esc: 2.0, rz: 0.3 * Math.sin(a * 9) }); F.humo(s, tN + 0.42, [0.25, 1.05, 0.1], 0.4, 9); return;
  }
  // ——— la sala
  const gol = s >= tG, z = s - tG, gi = gol ? 0.32 * Math.exp(-z * 5) * Math.abs(Math.sin(z * 16)) : 0.4 * (1 - Math.pow(tramo(s, tG - 0.14, tG), 2)) + 0.03 * Math.sin(s * 9), em = gol ? Math.exp(-z * 5) : 0, din = s >= tM && s < tN, es = s >= tH, sube = rebote(tramo(s, tL - 0.12, tL + 0.18));
  camara(W, es ? via(s, [[tH, [0.5, 1.5, 3.0], [0.46, 1.06, 0.8]], [D, [0.48, 1.44, 2.6], [0.46, 1.06, 0.8], 'r']]) : via(s, [[tJ, [0.02, 1.68, 4.9], [0.0, 1.12, 0]], [tG - 0.05, [0.0, 1.62, 4.5], [0.0, 1.1, 0], 'r'], [tM, [0.0, 1.6, 4.35], [0.0, 1.08, 0], 'r'], [tM + 0.26, [-0.02, 1.58, 4.1], [-0.01, 1.02, 0.2], 'g'], [tN, [-0.02, 1.57, 3.9], [-0.01, 1.01, 0.2], 'r']]), sacude(s, [[tL, 0.02], [tG, 0.1], [tC, 0.07]]));
  const sud = s > tG + 0.1, T1_ = une({}, !gol ? une({}, BUENO, { mx: 0.5, my: 0.2, abre: 0.9 * K.parpadea(s, 0.3) }) : es ? APURO : z < 0.6 ? SUSTO : din && s > tC ? une({}, SUSTO, { my: 0.7, mx: 0.5 }) : une({}, APURO, { my: 0.5, mx: 0.5 }), { aplasta: 1 - 0.18 * em * Math.cos(z * 24) - (sud ? 0.05 : 0), mi: gol ? [0.3, 0.86, 0.34] : [0.43, 0.34, 0.24], md: gol ? [-0.3, 0.86, 0.34] : [-0.43, 0.34, 0.24], di: gol ? [-0.3, 1, 0.1] : [0.2, -1, 0.3], dd: gol ? [0.3, 1, 0.1] : [-0.2, -1, 0.3], pi: gol ? [0, 0, -1] : [-1, 0, 0], pd: gol ? [0, 0, -1] : [1, 0, 0], fi: gol ? 0.1 : 0.35, fd: gol ? 0.1 : 0.35, Lb: 0.5 });
  SALA(t, s, X, F, K, Q, C, { giro: gi, m: 46, jus: s > tL ? 1 : 0, cy: -1.3 * (1 - sube), p: T1_, j: gol ? (es ? { bw: 0.2, bc: 0.09, mx: 0.5, my: -0.2, cejaA: 0.6 } : { abre: 0.72, enf: 0.35, cejaT: 0.5, bw: 0.2, bc: -0.03, mx: -0.1, my: -0.4 }) : { mx: 0.5, my: -0.25, bw: 0.2, bc: 0.06 }, c: es ? { feliz: s > tH + 0.5 ? 1 : 0, mx: 0, abre: 1, bw: 0.085, bd: 0.034, bt: 0.45, bl: 0.4, cejaA: 1, lazR: 0.5 * Math.sin((s - tH) * 22) * Math.exp(-(s - tH) * 3), lado: 0.04 * Math.sin(s * 7), aplasta: 1 + 0.05 * Math.sin((s - tH) * 18) * Math.exp(-(s - tH) * 4), mi: [0.36, -0.42, 0.42], di: [-0.4, 0.2, 1], pi: [0, -1, 0], fi: 0.1, md: [-0.5, 0.14, 0.2], dd: [0.5, 0.6, 0.3], pd: [0, 0, 1], fd: 0.9 } : { abre: 0.7, cejaA: 1, bw: 0.06, bc: 0.022, my: 0.1, mx: -0.3, mi: [0.3, -0.42, 0.42], di: [-0.4, 0.1, 1], pi: [0, -1, 0], fi: 0.05, md: [-0.56, -0.2, 0.2] } });
  F.golpe(0, s, tG, [-0.83, 1.25, 0.32], 0.34); F.humo(s, tG, [-0.83, 1.22, 0.3], 0.5, 12); if (s > tL) F.chispas(s, tL, [0.47, 1.0, 1.2], 0.5, 10);
  if (sud) [0, 1, 2, 3].forEach(i => { const u = ((s - tG) * 1.5 + i * 0.27) % 1, P = C.TAC.en([(i % 2 ? 1 : -1) * 0.27, 0.78 - 0.5 * u, 0.34]); C.tinta(P, 1.15 * Math.min(1, u * 6) * (1 - u * u)); });
  if (din) { [0, 1, 2, 3, 4].forEach(i => { const t0 = tM + 0.2 + 0.24 * i, u = sale(tramo(s, t0, t0 + 0.26)); if (s < t0) return; C.fajo(i, { x: lerp(-1.3, 0.2 + 0.01 * (i % 2), u), y: 1.21 + 0.055 + 0.108 * i, z: 0.24, ry: 0.5 * (1 - u) + 0.07 * (i % 2 ? 1 : -1), esc: 1 }); F.humo(s, t0 + 0.2, [0.2, 1.24 + 0.1 * i, 0.4], 0.16, 4); }); golpeT('n1', '5.000 €', s, tC, { px: 540, py: 1432, d: 1.55, alto: 205, max: 940, rz: 0.02, mat: AMAR[0] }, 13, 14); }
  if (es) X.halo({ x: 0.47, y: 1.3, z: 0.5, esc: 2.4, op: 0.5 * suave(tramo(s, tH + 0.05, tH + 0.3)), color: 0xffe9a0 }); void Q;
};

// ——— la calle del parquímetro ———
const CALLE = function (t, s, X, F, K, Q, C, o) { C.calle(); C.parquimetro(une({ x: 0.4, y: -0.34, z: -0.1 }, o.q)); C.monton(170, [-0.76, 0, -0.4], 1.25, 1); C.taco(une({ x: -0.32, y: 0.004, z: 0.3, esc: 0.9, t, ry: 0.1 }, o.p)); };
// 3 · La montaña de hojas ya no cabe · CINCO AÑOS, y bajando: cuatro, tres, dos… · el taco se frota las manos
const E3 = function (t, s, e, W, X, F, K, Q, C) {
  const { tT, d4, d3, d2 } = T3(e), D = e.fin - e.ini - 0.3 + X3, V = [tT, d4, d3, d2], v = s < d4 ? 5 : s < d3 ? 4 : s < d2 ? 3 : 2, ul = Math.max(...V.map(h => (s >= h ? h : -9))), sa = Math.exp(-(s - ul) * 9), fr = 0.045 * Math.sin(s * 21), ya = s > tT - 0.1;
  camara(W, via(s, [[0, [-0.12, 2.75, 3.6], [-0.42, 2.5, -0.2]], [tT - 0.32, [-0.04, 1.75, 4.2], [-0.06, 1.15, 0], 's'], [tT, [0.02, 1.56, 4.2], [0.02, 0.88, 0], 'r'], [d2, [0.04, 1.5, 3.9], [0.03, 0.87, 0], 'r'], [D, [0.05, 1.48, 3.72], [0.04, 0.87, 0], 'r']]), sacude(s, [[tT, 0.03]]));
  CALLE(t, s, X, F, K, Q, C, { q: { v, salto: sa, aplasta: 1 + 0.05 * sa * Math.sin((s - ul) * 30), abre: 0.8 * K.parpadea(s, 0.7), mx: -0.55, my: -0.5, cejaA: 0.2, bw: 0.11, bc: 0.0 }, p: une({}, ya ? une({}, PILLO, s > d2 + 0.1 ? SILBA : {}, { mx: s > d2 + 0.1 ? -0.4 : 0.75, my: s > d2 + 0.1 ? 0.6 : 0.5 }) : BUENO, { lado: 0.03 * Math.sin(s * 10), mi: [0.075 + fr, 0.44, 0.52], md: [-0.075 - fr, 0.46, 0.5], di: [-0.35, 0.9, 0.25], dd: [0.35, 0.9, 0.25], pi: [-1, 0, 0], pd: [1, 0, 0], fi: 0.12, fd: 0.12, ci: [1, -0.6, 0], cd: [-1, -0.6, 0] }) });
  for (let i = 0; i < 5; i++) C.arranca(6 + i, (s * 0.9 + i * 0.32) % 1.6, 0, [-0.8, 2.7, -0.1], [(i % 2 ? 0.06 : -0.35), 0.4, 0.3], 0.7); if (s > d2 + 0.12) [0, 1].forEach(i => { const u = (s * 0.85 + i * 0.5) % 1, P = C.TAC.en('boca'); Q.suelta(i ? '♪' : '♫', '#ffffff', { x: P[0] - 0.08 - 0.2 * u, y: P[1] + 0.06 + 0.4 * u, z: P[2] + 0.1, esc: 0.26 * Math.sin(PI * Math.min(1, u * 1.1)) + 0.001, rz: 0.3 * Math.sin(u * 9 + i) }); });
};

// 4 · «¿Y mis 50 €?» — «¡MAÑANA!» · ¡clin!, otra vez cinco años · se le escapa de nuevo · tirita · y el cartel para la captura
const CARTEL = function (t, s, tB, X, F, K, Q, C) {
  C.plato('ciruela'); const u = rebote(tramo(s, tB, tB + 0.3)), y = lerp(-0.6, 1.1, u); C.cartel3({ x: 0, y, z: 0.25, rz: 0.006 * Math.sin(s * 2) });
  C.taco(une({}, APURO, { x: -0.36, y: y - 0.93, z: 0.62, esc: 0.38, t, tirita: 1, mx: 0.6, my: 0.8, bw: 0.02, bu: 0, bd: 0, abre: 0.9 * K.parpadea(s, 1.7), lado: 0.03 * Math.sin(s * 3), mi: [0.3, 0.3, 0.3], md: [-0.3, 0.3, 0.3] })); void Q; void X; void F;
};
const E4 = function (t, s, e, W, X, F, K, Q, C) {
  if (s < X3) return E3(t, ESC[4].ini - ESC[3].ini + s, ESC[3], W, X, F, K, Q, C);
  const { t1, c1, t2, c2, tT, tB } = T4(e), D = e.fin - e.ini - 0.3 + X4; borra(90 * pico(s, tB, 0.05), 0);
  if (s >= tB) { camara(W, via(s, [[tB, [0, 1.2, 3.2], [0, 1.13, 0]], [D, [0, 1.2, 3.04], [0, 1.13, 0], 'r']])); CARTEL(t, s, tB, X, F, K, Q, C); return; }
  const d1 = s >= c1, dd = s >= c2, ul = dd ? c2 : d1 ? c1 : -9, a = s - ul, din = Math.exp(-a * 3.2) * Math.sin(a * 30), v = d1 ? (s > c1 + 0.55 && s < c2 ? 4 : 5) : 1, ha1 = s > t1 - 0.02 && s < c1 + 0.14, ha2 = s > t2 - 0.02 && s < c2 + 0.12, tapa = (s >= c1 + 0.14 && s < t2 - 0.02) || (s >= c2 + 0.12 && s < tT), ti = rebote(tramo(s, tT, tT + 0.16)), vib = tapa && s > t2 - 0.24 ? 0.012 * Math.sin(s * 70) : 0;
  camara(W, via(s, [[X3, [0.02, 1.5, 3.85], [0.02, 0.87, 0]], [c1 - 0.04, [0.0, 1.47, 3.62], [0.01, 0.87, 0], 'r'], [c1 + 0.1, [0.02, 1.49, 3.8], [0.02, 0.89, 0], 'g'], [t2, [0.0, 1.46, 3.62], [0.01, 0.86, 0], 'r'], [tB, [0.0, 1.44, 3.46], [0.01, 0.84, 0], 'r']]), sacude(s, [[c1, 0.06], [c2, 0.06], [tT, 0.03]]));
  CALLE(t, s, X, F, K, Q, C, { q: d1 ? { v, salto: Math.exp(-a * 5), din: 0.5 * din, aplasta: 1 + 0.07 * din, feliz: a > 0.06 && a < 0.9 ? 1 : 0, mx: -0.5, my: -0.4, bw: 0.16, bd: 0.07, bt: 0.4, bl: 0.4, bc: 0.03, cejaA: 1, rubor: 0.8 } : { v, abre: 0.62, mx: -0.5, my: -0.45, bw: 0.1, bc: -0.02, salto: 0.3 * Math.abs(Math.sin(s * 6)) },
    p: une({}, ti > 0.02 ? une({}, APURO, { bw: 0.02, bu: 0, bd: 0, mx: 0.4, my: 0.3 }) : ha1 || ha2 ? une(CANTA(s), { feliz: 0, mx: ha1 ? 0.3 : 0.5, my: 0.3, abre: ha2 ? 1.3 : 1 }) : tapa ? une({}, SUSTO, { mx: 0.8, my: 0.8 }) : s < t1 ? une({}, PILLO, { mx: s > X3 + 0.2 ? 0.7 : 0.6, my: 0.7 }) : BUENO, { tirita: ti, lado: 0.03 * Math.sin(s * 8) + vib, aplasta: 1 + (ha1 || ha2 ? 0.05 * Math.sin(s * 26) : 0), alza: s > t1 - 0.12 && s < t1 + 0.1 ? 0.5 * Math.sin(PI * tramo(s, t1 - 0.12, t1 + 0.1)) : 0 }, tapa ? { mi: [0.075, 0.5, 0.42], md: [-0.075, 0.5, 0.42], di: [-1, 0.15, 0], dd: [1, 0.15, 0], pi: [0, 0, -1], pd: [0, 0, -1], fi: 0.1, fd: 0.1, ci: [1, -0.5, 0], cd: [-1, -0.5, 0] } : ti > 0.02 ? { mi: [0.4, 0.3, 0.26], md: [-0.4, 0.3, 0.26] } : ha1 || ha2 ? { mi: [0.5, 0.72, 0.3], md: [-0.5, 0.72, 0.3], di: [0.4, 1, 0.2], dd: [-0.4, 1, 0.2], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 } : { mi: [0.075, 0.44, 0.52], md: [-0.075, 0.46, 0.5], di: [-0.35, 0.9, 0.25], dd: [0.35, 0.9, 0.25], pi: [-1, 0, 0], pd: [1, 0, 0], fi: 0.12, fd: 0.12, ci: [1, -0.6, 0], cd: [-1, -0.6, 0] }) });
  C.arranca(1, s, t1 + 0.06, [-0.3, 0.6, 0.75], [-0.8, 0.9, 0.9], 0.7); C.arranca(3, s, t2 + 0.06, [-0.3, 0.6, 0.75], [-0.7, 1.0, 1.0], 0.7); [c1, c2].forEach(q => { const B = C.PAR.en('campana'); F.chispas(s, q, B, 0.7, 16); }); if (s < t1 + 0.1) { const u = rebote(tramo(s, X3 + 0.04, X3 + 0.24)) * (1 - tramo(s, t1 - 0.06, t1 + 0.1)), to = 0.03 * Math.abs(Math.sin((s - X3) * 14)); C.manos(0, [1.35, 0.12, 1.0], [lerp(1.2, 0.08, u), 0.74 + to, 0.52], { di: [-1, -0.1, 0], pi: [0, -1, 0], fi: [0.3, 0.1, 0.3, 0.3] }); }
};

// 5 · Queda una hoja… HOY · abre el cajón y devuelve los 50 € · y una mano deja otro taco nuevo: MAÑANA
const E5 = function (t, s, e, W, X, F, K, Q, C) {
  if (s < X4) { const q = T4(ESC[4]), s4 = ESC[5].ini - ESC[4].ini + s; camara(W, via(s4, [[q.tB, [0, 1.2, 3.2], [0, 1.13, 0]], [ESC[4].fin - ESC[4].ini - 0.3 + X4, [0, 1.2, 3.04], [0, 1.13, 0], 'r']])); CARTEL(t, s4, q.tB, X, F, K, Q, C); return; }
  const { D, tH, tC, tE, tF, tW, tP } = T5(e); borra(110 * pico(s, tW, 0.06), 0);
  if (s >= tW) {   // ——— otra vez la mesa de la cena: un taco nuevo
    const s0 = s - D, u = 1 - Math.pow(tramo(s, tP - 0.22, tP), 2), ca = s < tP ? 1 : 0, z = s - tP, va = suave(tramo(s, tP + 0.12, tP + 0.42)), em = ca ? 0 : Math.exp(-z * 6) * Math.cos(z * 24); CENA(t, Math.min(0, s0), C); camara(W, via(s, [[tW, [0.1, 2.0, 2.75], [0, 0.9, -0.25]], [D, CAM0[0], CAM0[1], 'r']]), sacude(s, [[tP, 0.05]]));
    const y = C.YM + (ca ? 0.62 * u : 0), sl = SAL(s0); C.taco(une({}, BUENO, z > 0.5 && z < 0.8 ? { guina: 1 } : {}, { x: 0, y, z: 0, esc: ET, t, lado: ca ? 0 : sl.lado * suave(tramo(z, 0.2, 0.9)), aplasta: ca ? 1 : (1 - 0.16 * em) * lerp(1, sl.aplasta, suave(tramo(z, 0.2, 0.9))), my: 0.05 })); if (va < 1) C.manos(1, [1.15, y + 1.5, 0.5], [lerp(0.1, 0.9, va), y + 0.86 * ET + 0.62 * va, 0.1], { di: [-0.35, -1, 0.1], pi: [-1, 0, 0], fi: va > 0.1 ? 0.2 : 0.55 }); F.humo(s, tP, [0, C.YM + 0.03, 0.3], 0.5, 12); if (s0 > -0.31) { F.confeti(s0 + 0.3, 0, [-0.4, 1.9, -0.6], 0.8, 40, 2.6); F.confeti(s0 + 0.3, 0, [0.4, 1.9, -0.6], 0.8, 40, 2.6); } return;
  }
  // ——— la última hoja
  C.plato('azul'); const roto = s >= tH, z = s - tH, alza = s > tH - 0.24 && s < tH ? Math.pow(tramo(s, tH - 0.2, tH), 1.5) * 0.9 : 0, ab = rebote(tramo(s, tC + 0.16, tC + 0.42)) * (1 - suave(tramo(s, tF + 0.1, tF + 0.4))), sa = suave(tramo(s, tC + 0.42, tC + 0.78)), da = suave(tramo(s, tE + 0.1, tE + 0.42)), al = s >= tF, tem = roto && s < tC + 0.2 ? 0.01 * Math.sin(s * 60) : 0;
  camara(W, via(s, [[X4, [0.12, 1.62, 2.95], [0.0, 1.06, 0]], [tH - 0.03, [0.06, 1.58, 2.65], [0.0, 1.08, 0], 'r'], [tH + 0.14, [0.02, 1.5, 2.2], [0, 1.18, 0], 'g'], [tC, [0.02, 1.5, 2.15], [0, 1.18, 0], 'r'], [tC + 0.24, [0.02, 1.58, 2.7], [0, 0.98, 0], 'g'], [tF, [0.02, 1.55, 2.5], [0, 1.0, 0], 'r'], [tW, [0.02, 1.52, 2.4], [0, 1.02, 0], 'r']]), sacude(s, [[tH, 0.04]]));
  C.cajon({ x: 0, z: 0, abre: ab }); const B = [lerp(0.02, 0.0, da), lerp(0.56, lerp(0.86, 0.98, da), sa), lerp(0.32, lerp(0.46, 0.78, da), sa)];
  C.taco(une({}, !roto ? une({}, PILLO, { abre: 0.8 * K.parpadea(s, 0.2) }) : s < tC ? SUSTO : al ? { feliz: 1, cejaA: 1, bw: 0.1, bu: 0.006, bd: 0.05, bt: 0.35, bl: 0.45, bc: 0.03 } : da > 0.3 ? { abre: 0.95, cejaA: 0.9, cejaT: -0.45, bw: 0.075, bc: 0.02, my: -0.1 } : { my: -0.95, abre: 0.9, cejaT: -0.6, cejaA: 0.6, bw: 0.06, bc: -0.012 }, { x: 0, y: 0.765, z: -0.06, esc: 0.92, t, ry: 0.95 * (1 - suave(tramo(s, X4 + 0.12, X4 + 0.55))), gordo: 0.05, txt: roto ? 'HOY' : 'MAÑANA', palido: roto ? 1 - suave(tramo(s, tF, tF + 0.3)) : 0, rubor: roto ? (al ? 1 : 0) : 0.75, alza, lado: tem + (al ? 0.06 * Math.sin(s * 10) : 0), aplasta: al ? 1 + 0.04 * Math.sin(s * 20) : 1, mundo: 1 }, sa > 0.02 ? { mi: [B[0] + 0.33, B[1] - 0.1, B[2] - 0.02], md: [B[0] - 0.33, B[1] - 0.1, B[2] - 0.02], di: [-1, 0.35, 0.1], dd: [1, 0.35, 0.1], pi: [0, 0, -1], pd: [0, 0, -1], fi: [0.1, 0.4, 0.4, 0.4], fd: [0.1, 0.4, 0.4, 0.4], Lb: 0.8 } : roto && s < tC ? { mi: [0.3, 1.42, 0.16], md: [-0.3, 1.42, 0.16], di: [-0.5, 1, 0.1], dd: [0.5, 1, 0.1], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0, Lb: 0.6 } : { mi: [0.4, 1.08, 0.18], md: [-0.4, 1.08, 0.18] }));
  if (sa > 0.02) C.billete50({ x: B[0], y: B[1], z: B[2], rx: -0.12, t, plan: suave(tramo(s, tC + 0.44, tC + 0.7)), esc: 1.05 }); C.arranca(0, s, tH, [0, 1.3, 0.1], [-0.9, 1.5, 0.8], 0.92);
  if (s > tH - 0.5 && s < tH + 0.4) { const u = suave(tramo(s, tH - 0.5, tH - 0.2)) * (1 - suave(tramo(s, tH + 0.02, tH + 0.36))), ti = s >= tH ? tramo(s, tH, tH + 0.3) : 0, x = lerp(1.1, 0.23, u) + 0.2 * ti, y = 0.96 + 0.42 * alza + 0.5 * ti; C.manos(0, [x + 0.8, 0.7, 0.9], [x, y, 0.12 + 0.2 * alza], { di: [-1, 0.45, -0.3], pi: [0.1, 0.2, -1], fi: 0.5 }); }
  if (al) { F.confeti(s, tF, [-0.4, 1.4, 0.1], 1.0, 80, 2.8); F.confeti(s, tF + 0.05, [0.4, 1.4, 0.1], 1.0, 80, 2.8); } if (sa > 0.3) F.chispas(s, tC + 0.72, [0, 0.95, 0.6], 0.5, 12); void Q;
};
const TRES = function (t, k, s, e, W) { const X = W.X; X.apagar(); W.F.empieza(); W.K.empieza(); borra(0, 0); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, W.F, W.K, W.Q, W.C); W.K.acaba(); W.F.acaba(); X.cierra(); };

// ——— sonidos: con los mismos instantes que la animación ———
const golpes = (L) => {
  const E = L.escenas, g = [], { TQ, X3, X4 } = TI, fv = (k) => E[k].seg[0].ini + E[k].seg[0].dur;
  const pon = (k, t, n, vol, fin) => { const x = { t: E[k].ini + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol }; if (fin != null) x.fin = E[k].ini + fin; if (x.fin == null || x.fin > x.t + 0.03) g.push(x); };
  { const { h1, h2, h3, tG } = TI.T0(E[0]);   // la cuenta se desenrolla, rótulo, ¡ras!, ¡ras!, ¡ras-ras! y el guiño
    pon(0, 0.02, 'uva-rollo', 0.1, 0.9); pon(0, TQ - 0.01, 'dec-golpe', 0.42); pon(0, TQ + 0.14, 'dec-golpe', 0.36); [h1, h2].forEach(h => pon(0, h - 0.13, 'tac-ras', 0.2)); pon(0, h3 - 0.13, 'tac-ras', 0.14); pon(0, h3 - 0.03, 'tac-ras2', 0.12); pon(0, tG + 0.02, 'tac-guino', 0.16); }
  { const { q0, tT, tC, r1, r2, r3, tO } = TI.T1(E[1]);   // burbujas, teclas y ojos en blanco
    pon(1, 0, 'whoosh', 0.14); pon(1, q0, 'pop', 0.16); pon(1, tT - 0.06, 'whoosh', 0.16); pon(1, tT + 0.04, 'tac-teclas', 0.16, tC - 0.02); pon(1, tC - 0.06, 'whoosh', 0.16); [r1, r2, r3].forEach((h, i) => pon(1, h, 'tac-burbuja' + (i + 1), 0.14)); pon(1, tO + 0.04, 'tac-ojos', 0.055); }
  { const { tS, tV, tJ, tL, tG, tM, tC, tN, tH } = TI.T2(E[2]);   // dedo, ¡no!, testigo, ¡PUM!, cinco fajos, 5.000 €, polilla y foco
    pon(2, 0.02, 'whoosh', 0.14); pon(2, tS, 'dec-golpe', 0.4); pon(2, tS + 0.02, 'jer-boing', 0.05); pon(2, tV - 0.06, 'tac-alivio', 0.05); pon(2, tV, 'tac-burbuja3', 0.1); pon(2, tJ - 0.06, 'whoosh', 0.2); pon(2, tL - 0.02, 'cena-resorte', 0.07); pon(2, tL + 0.12, 'dec-golpe', 0.1); pon(2, tG - 0.14, 'whoosh', 0.12); pon(2, tG - 0.005, 'cena-mazo', 0.26); pon(2, tG, 'dec-golpe', 0.5);
    [0, 1, 2, 3, 4].forEach(i => pon(2, tM + 0.4 + 0.24 * i, 'tac-fajo', 0.16)); pon(2, tC - 0.01, 'dec-golpe', 0.66); pon(2, tN - 0.42, 'caja', 0.14); pon(2, tN - 0.05, 'whoosh', 0.2); pon(2, tN + 0.2, 'tac-chirria', 0.05); pon(2, tN + 0.46, 'tac-polilla', 0.1, tH - 0.02); pon(2, tH - 0.06, 'whoosh', 0.2); pon(2, tH + 0.06, 'cen-luces', 0.05); pon(2, fv(2) - 0.06, 'abu-plin', 0.18); }
  { const { tT, d4, d3, d2 } = TI.T3(E[3]);   // la montaña, el reloj que baja y el silbidito
    pon(3, 0, 'whoosh', 0.16); pon(3, 0.05, 'abu-papeles', 0.05, 1.0); pon(3, tT - 0.01, 'dec-golpe', 0.42); [d4, d3, d2].forEach(h => pon(3, h, 'tac-baja', 0.12)); pon(3, fv(3) + 0.02, 'caj-silbido', 0.12); }
  { const { t1, c1, t2, c2, tT, tB } = TI.T4(E[4]);   // toquecito, ¡ras!, ¡CLIN!, otra vez ¡CLIN!, tirita y cartel
    pon(4, X3 + 0.2, 'tac-toque', 0.1); pon(4, t1 - 0.06, 'tac-ras', 0.08); pon(4, c1 - 0.01, 'tac-clin', 0.17); pon(4, c1 + 0.5, 'tac-baja', 0.06); pon(4, t2 - 0.06, 'tac-ras', 0.07); pon(4, c2 - 0.01, 'tac-clin', 0.08); pon(4, tT - 0.01, 'tac-tirita', 0.16); pon(4, tB - 0.06, 'whoosh', 0.18); pon(4, tB + 0.2, 'dec-golpe', 0.36); }
  { const { D, tH, tC, tE, tF, tW, tP } = TI.T5(E[5]);   // la última hoja, el cajón, la plancha, el alivio… y otro taco
    pon(5, X4 - 0.04, 'whoosh', 0.18); pon(5, tH - 0.13, 'tac-ras', 0.12); pon(5, tH + 0.02, 'tac-sorpresa', 0.09); pon(5, tC + 0.12, 'tac-cajon', 0.12); pon(5, tC + 0.44, 'tac-plancha', 0.07); pon(5, fv(5) - 0.02, 'ott-tachan', 0.26); pon(5, fv(5), 'abu-pops', 0.1); pon(5, tW - 0.08, 'whoosh', 0.3); pon(5, tP - 0.01, 'dec-golpe', 0.6); pon(5, tP + 0.01, 'tac-fajo', 0.2); pon(5, tP + 0.5, 'tac-guino', 0.2); void tE; void tF; void D; }
  return g.sort((x, y) => x.t - y.t);
};

const FILTRO = '<svg width="0" height="0" style="position:absolute"><filter id="bar" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur id="bar-f" stdDeviation="0 0"/></filter></svg>';
const pildoras = {
  'es-manana-te-los-doy': pildora3d({
    slug: 'es-manana-te-los-doy', cuenta: 'es', voz: VOZ_ELEVEN, T: { es: { titulo: '«Sí, sí, mañana te los doy»: el mensaje que no debes borrar', guion: GUION } },
    fijo: () => FILTRO + '<div class="hud i fmt">¿QUIÉN TIENE RAZÓN?</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'var SIN_TABLERO = true;\n' + [PAQ, FAM, CAR, CAB, TAC].map(m => m.SCRIPT).join('\n') + '\n' + TIEMPOS + '\n' + POSES + '\nconst ' + [['E0', E0], ['E1', E1], ['SALA', SALA], ['E2', E2], ['CALLE', CALLE], ['E3', E3], ['CARTEL', CARTEL], ['E4', E4], ['E5', E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, sub: { max: 3, largo: 18 }, cola: 2.8, corte2d: 'seco', pausas: { 4: { frase: 0, dur: 0.25 + TI.X3 }, 5: { frase: 0, dur: 0.25 + TI.X4 } }, sonidos: { escena: null }, texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
