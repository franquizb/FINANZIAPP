// «HELLO, my name is $13.73» (en-min-wage-jan · FinanziApp, EE. UU. · sale el jueves 31 de diciembre de 2026, 11:00 de Nueva York).
// Protagonista: LA CHAPA, la pegatina «HELLO my name is» que en vez de un nombre lleva un sueldo por hora. A las 11:59 dice $13.73 y pone cara de corderito; dan las doce, gira como una
// tragaperras y cae en $15.00: le salen brazos y gafas de sol. La lleva una camarera que trabaja en Nochevieja.
// La prueba del envío: «se lo mandaría a mi hermano pequeño porque trabaja el día de Año Nuevo en una cafetería de Michigan».
//
// Los datos (comprobados el 23-dic-2026; la tabla con la frase y la web oficial de cada estado está en guiones/2026-12-en-min-wage-jan.md):
//  - Suben 16 estados el 1 de enero de 2027. La cuenta de 16 es la del Economic Policy Institute; las cifras, de la web de cada estado.
//  - Míchigan: $13.73 → $15.00. Rhode Island: $16.00 → $17.00. Virginia: $12.77 → $13.75. California: $17.40. Washington: $17.73.
//  - Nueva York no cambia el 1 de enero: $17.00 (ciudad, Long Island y Westchester) y $16.00 (resto). El mínimo federal sigue en $7.25, desde el 24 de julio de 2009.
//  - Hay ciudades con cifras más altas, y los puestos con propinas (y otros casos) tienen otra tarifa: va en la nota de pantalla y en el texto.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), VIV = require('./_vivos3d'), TAR = require('./_tarjeta3d'), GEM = require('./_gemelos3d'), BIL = require('./_billete3d'), CHA = require('./_chapa3d');

const ESTADOS = [['Arizona', 15.15, 15.65], ['California', 16.9, 17.4], ['Colorado', 15.16, 15.71], ['Connecticut', 16.94, 17.48], ['Maine', 15.1, 15.7], ['Michigan', 13.73, 15], ['Minnesota', 11.41, 11.87], ['Montana', 10.85, 11.2],
  ['Nebraska', 15, 15.26], ['New Jersey', 15.92, 16.48], ['Ohio', 11, 11.4], ['Rhode Island', 16, 17], ['South Dakota', 11.85, 12.3], ['Vermont', 14.42, 14.91], ['Virginia', 12.77, 13.75], ['Washington', 17.13, 17.73]];
const sube = (n) => { const e = ESTADOS.find(q => q[0] === n); return Math.round((e[2] - e[1]) * 100) / 100; };
cuadra('son 16 estados', ESTADOS.length, 16);
cuadra('Míchigan sube 1,27 por hora', sube('Michigan'), 1.27);
cuadra('Míchigan es el que más sube', Math.max(...ESTADOS.map(e => e[2] - e[1])).toFixed(2), '1.27');
cuadra('Míchigan a jornada completa: 1,27 × 2.080 horas', Math.round(1.27 * 2080 * 100) / 100, 2641.6);
cuadra('la nómina de ejemplo: 80 horas a 13,73', Math.round(80 * 13.73 * 100) / 100, 1098.4);
ESTADOS.forEach(([n, , b]) => cuadra('la cifra de la lista en 3D: ' + n, CHA.SCRIPT.includes(`'${n}', '${b.toFixed(2)}'`), true));
cuadra('Rhode Island sube un dólar', sube('Rhode Island'), 1);
cuadra('Virginia sube 98 centavos', sube('Virginia'), 0.98);
cuadra('Washington es la más alta de las 16', Math.max(...ESTADOS.map(e => e[2])), 17.73);
cuadra('el 1 de enero de 2027 es viernes', new Date(Date.UTC(2027, 0, 1)).getUTCDay(), 5);

const GUION = [
  [0, 'Make §*minimum wage*? §In *{{16 states|sixteen states}}*, §your next shift §*after midnight* §*has to pay more*.'],
  [1, '§*Michigan* §jumps *the most*. §*{{$13.73|Thirteen seventy-three}}* §to §*{{$15|fifteen dollars}}* an hour. §Full time, that’s about §*{{$2,600|twenty-six hundred}}* §more a year.'],
  [2, '§*Rhode Island*, §up *a dollar*. §*Virginia*, §*{{98¢|ninety-eight cents}}*.'],
  [3, '§*California*, §*{{$17.40|seventeen forty}}*. §*Washington*, §*{{$17.73|seventeen seventy-three}}*.'],
  [4, '§*New York*? §*Not in January*. §And the *federal minimum* §is still §*{{$7.25|seven twenty-five}}*.'],
  [5, '§So look at your *first January pay stub*. §*Hourly rate*, §right there. §If it’s the *old number*, §*ask*.'],
  [6, '§Send this to §*whoever’s working* §*New Year’s Day*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 75 y 105 palabras', PALABRAS >= 75 && PALABRAS <= 105, true);

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .rt { position: absolute; left: 50%; top: 1392px; padding: 11px 34px 16px; border-radius: 22px; background: rgba(9,14,27,.93); border: 4px solid #ffd23f; color: #fff; font-size: 74px; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; }
  .rt.p { font-size: 54px; } .rt.v { border-color: #2ee07a; } .rt.r { border-color: #ff3b4e; } .rt .a { color: #ffd23f; } .rt .v { color: #4ff09a; } .rt .r { color: #ff6b78; }
  .sel { position: absolute; left: 50%; padding: 10px 44px 20px; border: 15px solid #e0102a; border-radius: 26px; background: rgba(255,250,240,.96); color: #e0102a; font-size: 112px; line-height: 1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; }
  .nota { position: absolute; left: 50%; white-space: nowrap; top: 1540px; font: 600 24px/1.34 ${MONO}; color: #e2e8f4; background: rgba(7,11,22,.86); border-radius: 10px; padding: 7px 14px; opacity: 0; }
  .flash { position: absolute; inset: 0; background: radial-gradient(circle at 50% 52%, #fff 0%, #fff 46%, #dfeaff 100%); opacity: 0; }
`;
const CX = 'data-t="translateX(-50%)"';

const ESCENAS = [
  { html: () => `<div class="rt" ${CX}>16 STATES. <span class="a">MIDNIGHT.</span></div><div class="nota" ${CX}>Tipped jobs can have a lower base rate, depending on the state</div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.rt'), s, M[1] + 0.06, M[2] - 0.07); ver(el.querySelector('.nota'), s, M[3] + 0.06, e.fin - e.ini - 0.12); } },
  { html: () => `<div class="nota" ${CX}>$1.27 more × 2,080 hours = $2,641.60 a year, before taxes</div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.nota'), s, M[6], e.fin - e.ini); } },
  { html: () => `<div class="rt p" style="top:1446px" ${CX}><span class="a">*Enlarged</span> to show detail</div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.rt'), s, M[0] - 0.1, M[1] - 0.1); } },
  { html: () => `<div class="nota" ${CX}>Some cities and counties set a higher minimum</div><div class="rt p" style="top:1446px" ${CX}><span class="a">Highest</span> of the 16</div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.nota'), s, M[0], M[2] - 0.1); ver(el.querySelector('.rt'), s, M[3] + 0.42, e.fin - e.ini); } },
  { html: () => `<div class="nota" ${CX}>Still $17 in NYC, Long Island &amp; Westchester · $16 elsewhere</div><div class="nota n2" ${CX}>Federal minimum wage: $7.25 since July 24, 2009</div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.nota'), s, M[1] - 0.05, M[2] - 0.08); ver(el.querySelector('.n2'), s, M[2] + 0.1, e.fin - e.ini); } },
  { html: () => `<div class="rt p" style="top:1412px" ${CX}>📸 <span class="a">Screenshot</span> this list</div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.rt'), s, M[3] + 0.42, e.fin - e.ini + 0.1); } },
  { html: () => `<div class="flash"></div>`,
    anim: function (s, e, el) { const f = s - (e.fin - e.ini - LAZO); el.querySelector('.flash').style.opacity = f < -0.1 ? 0 : f < 0 ? tramo(f, -0.1, 0) : 1 - tramo(f, 0.02, 0.2); } }
];

// Lo que comparten las escenas. C0 es la cámara del fotograma 0 y del último; LAZO, los segundos finales que ya son el principio.
const POSES = `
const C0 = [[0, 1.2, 5.05], [0, 1.14, 0]], TD = 0.42, LAZO = 0.56;
const CORD = { abre: 1.14, ojoG: 1.12, pup: 1.45, mx: 0, my: 0.3, cejaA: 1.25, cejaT: -1.1, bw: 0.15, bu: 0, bd: 0, bc: -0.085, bt: 0, bl: 0.2, bo: 0.012, bb: 0, rubor: 0.95, prieto: 0, feliz: 0, risa: 0 };
const GRITA = { abre: 1.28, ojoG: 1.24, pup: 0.5, cejaA: 1.4, cejaT: -0.6, bw: 0.17, bu: 0.05, bd: 0.12, bc: -0.01, bt: 0.32, bl: 0.45, bo: 0, bb: 0, rubor: 0.35, prieto: 0, feliz: 0, risa: 0 };
const RIEB = { abre: 1.08, ojoG: 1.05, pup: 1.1, cejaA: 0.8, cejaT: 0, bw: 0.23, bu: 0, bd: 0.13, bc: 0.09, bt: 0.36, bl: 0.45, bo: 0, bb: 0, rubor: 0.7, prieto: 0, feliz: 0, risa: 1 };
const CHULO = { abre: 0.9, ojoG: 1, pup: 1, cejaA: 0.9, cejaT: 0.35, bw: 0.24, bu: 0, bd: 0.05, bc: 0.12, bt: 0.5, bl: 0, bo: 0, bb: 0, rubor: 0.5, prieto: 0, feliz: 0, risa: 0.4 };
const SERIO = { abre: 0.72, ojoG: 1, pup: 0.9, cejaA: 0, cejaT: 0.75, bw: 0.12, bu: 0, bd: 0, bc: -0.02, bt: 0, bl: 0, bo: 0, bb: 0, prieto: 0, feliz: 0, risa: 0 };
const DUDA = { abre: 0.95, ojoG: 1, pup: 0.95, cejaA: 0.5, cejaT: -0.5, bw: 0.1, bu: 0, bd: 0, bc: -0.03, bt: 0, bl: 0, bo: 0.006, bb: 0, rubor: 0.4, prieto: 0, feliz: 0, risa: 0 };
// brazos de la chapa: en jarras, bíceps, arriba
const JARRAS = { mi: [1.0, 0.24, 0.2], md: [-1.0, 0.24, 0.2], ci: [1, 0.25, 0], cd: [-1, 0.25, 0], di: [-1, -0.2, 0.2], dd: [1, -0.2, 0.2], pi: [0, -1, 0], pd: [0, -1, 0], fi: 0.7, fd: 0.7 };
const BICEPS = { mi: [1.12, 1.1, 0.12], md: [-1.12, 1.1, 0.12], ci: [1, -0.6, 0], cd: [-1, -0.6, 0], di: [-0.5, 0.85, 0.2], dd: [0.5, 0.85, 0.2], pi: [-0.3, -0.5, 1], pd: [0.3, -0.5, 1], fi: 1, fd: 1 };
const ARRIBA = { mi: [1.22, 1.35, 0.16], md: [-1.22, 1.35, 0.16], ci: [1, -0.3, 0], cd: [-1, -0.3, 0], di: [0.3, 1, 0.1], dd: [-0.3, 1, 0.1], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 };
const COHETES = [[0.44, 1.7, -1.35, 3.6, -3.6, 1.5, '#ffd23f'], [0.66, 1.9, 1.5, 3.9, -3.6, 1.6, '#4ff0ff'], [0.92, 1.6, -0.5, 4.4, -3.7, 1.4, '#ff4f8b'], [1.2, 1.8, 1.0, 2.9, -3.7, 1.2, '#8bff7a']];
const cohetes = (K, s) => K.fuegos(s, COHETES.filter(q => s >= q[0]));
const aMano = (p, P) => [(P[0] - p.x) / p.esc, (P[1] - p.y) / p.esc - (p.alto || 0), (P[2] - p.z) / p.esc];   // un punto del mundo, en las medidas de la mano
const plato = (o) => W3.X.luz(Object.assign({ hemi: 0.95, sol: 1.5, solC: 0xfff2dc, contra: 0.9, fondo: 0x0a0f3a, suelo: 0x2a1240, cal: [1.2, 1.8, 2.6, 3.4, 0xffd9a0] }, o || {}));
// las 11:59: s < 0, el final del vídeo; s = 0, el primer fotograma; TD, las doce
function CORDERO(t, s, W) {
  const X = W.X, N = W.N, tk = Math.floor(s * 4 + 40), k = Math.min(1, (s * 4 + 40 - tk) * 5); N.luzBar(); X.sombra(2.6, 0, 0.9, 0); N.bar({ letrero: 0.75 + 0.25 * (Math.sin(t * 31) > -0.7) });
  N.relojN({ x: 0, y: 2.24, z: -2.3, esc: 0.74, min: 59, sg: 54 + (tk - 40 + (1 - Math.pow(1 - k, 3)) - 1) * 1.6, oro: 0, rz: 0.012 * Math.sin(s * 40) });
  N.chapa(0, Object.assign({}, CORD, { x: 0.014 * Math.sin(s * 52), y: 0, z: 0.3, alto: 0, brazos: 0, num: '$13.73', arco: -0.16 + 0.02 * Math.sin(s * 8), pecho: -0.12, ola: 0.35, olaF: s * 11, aplasta: 0.965 + 0.018 * Math.sin(s * 14), lado: -0.035 + 0.02 * Math.sin(s * 7), pup: 1.45 + 0.06 * Math.sin(s * 21), my: 0.3 + 0.1 * Math.sin(s * 6) }));
}
// la lista de los 16 sobre la misma barra; a: segundos desde que cae
function LISTA(t, s, a, W, o) {
  const X = W.X, N = W.N; N.luzBar({ hemi: 0.8, sol: 1.35, cal: [0.5, 1.2, 2.4, 3.6, 0xffe6c8] }); X.sombra(2.8, 0, 1.0, 0.2); N.bar({ letrero: 0.5, cosas: false }); if (o.cohete != null) cohetes(W.K, o.cohete + 0.44);
  const q = tramo(a, -0.16, 0), k = o.k, f = o.feliz ? 1 : 0; N.lista(Object.assign({}, f ? { abre: 1.02, cejaA: 0.8, risa: 1 } : { abre: 1.1, cejaA: 1.0 }, { x: 0, y: lerp(4.2, 0.02, q * q), z: 0.25 - 1.0 * (o.atras || 0), esc: 1, alto: 0.14, mx: f ? 0.2 * Math.sin(k * 2) : 0.5 * Math.sin(k * 3.1), my: f ? -0.6 : -0.3 - 0.4 * Math.abs(Math.sin(k * 1.7)), aplasta: 1 - 0.16 * imp(a, 0, 8) * Math.cos(a * 22), lado: 0.012 * Math.sin(k * 3), cejaT: -0.5 * (o.mano || 0) }, o.mano > 0.01 ? { mi: [lerp(1.42, 1.2, o.mano) + 0.06 * Math.sin(k * 15) * o.mano, lerp(1.0, 2.7, o.mano), lerp(0.2, -0.16, tramo(o.mano, 0, 0.3))], di: [0.1, 1, 0], pi: [0, 0, 1], fi: 0, ci: [1, -0.2, 0], my: 0 } : {}), a, 0.02);
  if (a > 0 && a < 2) { [-1, 1].forEach(q => X.polvo(a, 0, q * 1.5, 0.04, -0.1, 0.55)); W.F.chispas(a, 0, [0, 0.2, 0.7], 1.7, 18); W.F.confeti(a, 0.1, [0, 2.7, -0.3], 1.5, 80, 2); }
}
`;


// 0 · a) las 11:59: $13.73, cara de corderito → dan las doce, gira como una tragaperras → $15.00, brazos y gafas de sol · b) el coro de los 16 · c) salta al pecho de la camarera
const E0 = function (t, s, e, W, X, F, V, K, D, G, N) {
  const M = e.seg[0].marcas, TI = 0.88, TG = 1.2, TC = M[1] - 0.05, TB = M[2] - 0.05, TJ = M[3] + 0.02, TP = M[4] - 0.02, FIN = e.fin - e.ini;
  if (s < TC) {
    camara(W, via(s, [[0, C0[0], C0[1]], [TD, [0, 1.16, 4.62], [0, 1.16, 0], 'r'], [TI, [0, 1.3, 5.6], [0, 1.3, 0], 'g'], [TI + 0.2, [0, 1.12, 4.9], [0, 1.22, 0], 'g'], [TC, [0.06, 1.06, 4.5], [0, 1.2, 0], 'r']]), sacude(s, [[TD, 0.06], [TI, 0.16], [TG + 0.1, 0.05]]));
    if (s < TD) { CORDERO(t, s, W); return; }
    N.luzBar({ cal: [0.7, 1.2, 1.8, 3.0, 0xffe6b0] }); X.sombra(2.6, 0, 0.9, 0); N.bar({ letrero: 1 }); const g = rebote(tramo(s, TD - 0.02, TD + 0.1)); cohetes(K, s);
    N.relojN({ x: 0, y: 2.24, z: -2.3, esc: 0.74 + 0.1 * imp(s, TD, 6) * Math.abs(Math.sin((s - TD) * 22)), min: lerp(59, 60, g), sg: lerp(52.8, 60, g), oro: tramo(s, TD, TD + 0.12), rz: 0.12 * imp(s, TD, 5) * Math.sin((s - TD) * 38) });
    X.onda(0, s, TD, 0, 2.24, -2.2, 3.2, 0xffd23f); X.onda(1, s, TI, 0, 0.6, 0.6, 2.6, 0xffe9a8);
    const u = tramo(s, TD + 0.02, TI - 0.01), gi = 4 * PI * (1 - Math.pow(1 - u, 1.7)), br = tramo(s, TI + 0.03, TI + 0.06);
    if (s < TI) N.chapa(0, Object.assign({}, GRITA, { cen: 1, x: 0, y: 0.65 + 0.62 * Math.sin(PI * Math.min(1, u * 1.02)), z: 0.35, rx: -gi, alto: 0, brazos: 0, num: u < 0.12 ? '$13.73' : u < 0.86 ? '~' + (1 + Math.floor(u * 9)) : '$15.00', esc: lerp(1, 1.06, u) }));
    else {
      const a = rebote(tramo(s, TI + 0.04, TI + 0.22)), p = N.guion(s, Object.assign({}, RIEB, { mi: [0.7, 0.5, -0.1], md: [-0.7, 0.5, -0.1] }, {}), [[TI + 0.03, 0.09, Object.assign({}, ARRIBA)], [TG - 0.02, 0.1, Object.assign({}, CHULO, JARRAS)]]);
      N.chapa(0, Object.assign(p, { x: 0, y: 0, z: 0.35, esc: 1.06, alto: 0, brazos: br, num: '$15.00', tinta: '#0a8a3f', pecho: lerp(0, 0.75, a) + 0.2 * imp(s, TG, 5), aplasta: 1 - 0.34 * imp(s, TI, 9) * Math.cos((s - TI) * 24) + 0.05 * Math.sin(s * 9) * tramo(s, TG, TG + 0.1), gafas: s > TG - 0.16 ? 1 : 0, gafY: 1.5 * Math.pow(1 - tramo(s, TG - 0.16, TG), 1.4) + 0.05 * imp(s, TG, 8) * Math.sin((s - TG) * 40), lado: 0.05 * Math.sin((s - TI) * 7) }));
      X.lluvia(s, TI, { n: 46, dur: 0.09, de: [0, 0.9, -0.15], abre: [1.3, 0.4, 0.05], v: [0, 3.6, -0.1], dv: [4.6, 1.6, 0.5], suelo: 0.03, sem: 4, esc: 1.05 }); F.confeti(s, TI, [0, 0.9, 0.5], 1.5, 90, 2); F.chispas(s, TI, [0, 0.1, 0.7], 1.7, 26); X.polvo(s, TI, 0, 0.02, 0.6, 1.2); F.golpe(0, s, TI, [0.98, 0.02, 0.3], 0.6); F.chispas(s, TG, [0.3, 1.4, 0.8], 0.8, 14);
    }
    return;
  }
  if (s < TB) {   // el coro: 16 estados
    camara(W, via(s, [[TC, [0, 1.1, 5.4], [0, 1.5, 0]], [TC + 0.24, [0, 1.8, 7.5], [0, 1.86, 0], 'g'], [TB, [0.1, 1.72, 6.9], [0, 1.84, 0], 'r']]), sacude(s, [[TC + 0.05, 0.05]]));
    plato({ fondo: 0x101a66, suelo: 0x101a66 }); X.sombra(3.4, 0, 1.2, 0); D.rayos('#2540c8', '#1c31a8', { x: 0, y: 1.6, rz: t * 0.16 }); N.damero('#12207a', '#2f4fe0', { z: -0.5 });
    for (let i = 0; i < 16; i++) { const c = i % 4, r = Math.floor(i / 4), q = r * 4 + (r % 2 ? 3 - c : c), T0 = TC + 0.03 + 0.021 * q, u = rebote(tramo(s, T0, T0 + 0.17)); if (s < T0) continue; N.mini(i, { x: (c - 1.5) * 0.85 + 0.02 * (r % 2), y: 1.34 + r * 0.675 - 0.9 * (1 - u) + 0.07 * Math.abs(Math.sin(s * 9.5 + c * 0.9 + r)), z: -0.5 - 0.32 * r, esc: 0.74 * Math.max(0.05, u), rz: 0.09 * Math.sin(s * 9 + i * 1.7), ry: 0.12 * Math.sin(s * 7 + i) }); }
    const p = N.guion(s, Object.assign({}, CHULO, JARRAS), [[TC + 0.1, 0.1, Object.assign({}, RIEB, ARRIBA)]]); N.chapa(0, Object.assign(p, { x: 0, y: 0.52 + 0.1 * Math.abs(Math.sin(s * 9.5)), z: 1.1, esc: 0.7, alto: 0.3, num: '$15.00', tinta: '#0a8a3f', pecho: 0.6, gafas: 1, lado: 0.07 * Math.sin(s * 9.5) })); N.taburete({ x: 0, y: 0.5, z: 1.1, esc: 0.66 }); F.confeti(s, TC + 0.05, [0, 2.4, -1.6], 1.8, 90, 2);
    return;
  }
  // la camarera: la chapa le salta al pecho
  const im = imp(s, TJ, 6), ab = tramo(s, TP - 0.06, TP + 0.14);
  camara(W, via(s, [[TB, [-0.3, 1.5, 5.9], [0.0, 1.52, 0]], [TJ - 0.12, [-0.16, 1.5, 5.4], [0.04, 1.5, 0], 'r'], [TJ + 0.12, [0.1, 1.38, 4.5], [0.12, 1.36, 0], 'g'], [TP, [0.16, 1.42, 4.6], [0.12, 1.46, 0], 'r'], [FIN - 0.24, [0.14, 1.36, 4.2], [0.12, 1.42, 0], 'r'], [FIN, [0.12, 1.1, 1.9], [0.12, 1.02, 0], 's']]), sacude(s, [[TJ, 0.12], [TP + 0.1, 0.05]]));
  N.luzBar({ cal: [1.5, 1.4, 2.0, 3.2, 0xffd9a0] }); X.sombra(2.8, 0, 0.9, -0.4); N.bar({ letrero: 1 }); cohetes(K, s); N.relojN({ x: -1.12, y: 2.5, z: -2.3, esc: 0.62, min: 60, sg: 60 + s, oro: 1, rz: 0 });
  const J = (a, b) => Object.assign({}, a, b), d = F.guion(s, J(G.CP.medio, { abre: 0.42, bw: 0.12, bc: -0.03, cejaA: 0, mx: 0.2, my: -0.2, cab: [0.12, 0, 0.2], mi: [0.34, 0.92, 0.3], md: [-0.3, 0.86, 0.32] }), [[TJ - 0.02, 0.05, J(G.CP.pasmo, { mx: 0, my: 1, cab: [0.3, 0, 0], mi: [0.5, 1.2, 0.2], md: [-0.5, 1.2, 0.2] })], [TP - 0.06, 0.12, J(G.CP.alegre, { mx: 0, my: 0.2, cab: [0.02, 0.05, -0.06], mi: [0.46, 1.62, 0.12], md: [-0.46, 1.62, 0.12] })]]);
  const cam = N.camarera(Object.assign(d, { x: 0.12, y: -1.6 + 0.05 * ab * Math.abs(Math.sin(s * 11)), z: -0.85, esc: 2.62, incl: -0.16 * im, lado: 0.03 * Math.sin(s * 5) + 0.05 * ab * Math.sin(s * 11), ci: [1, -0.5, 0], cd: [-1, -0.5, 0], di: ab > 0.5 ? [0, 1, 0.1] : [0.2, 0.6, 0.4], dd: ab > 0.5 ? [0, 1, 0.1] : [-0.2, 0.6, 0.4], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.1, fd: 0.1 }));
  const P = cam.punto([0, 0.885, 0.205]), v = tramo(s, TJ - 0.22, TJ), A = [-0.66, 0.0, 0.5], q = suave(v), pe = v >= 1, e0 = 0.62, e1 = 0.44;
  const p = N.guion(s, Object.assign({}, CHULO, JARRAS), [[TJ - 0.32, 0.08, { aplasta: 0.72 }], [TJ - 0.22, 0.05, Object.assign({}, RIEB, ARRIBA, { aplasta: 1.12 })], [TJ, 0.05, Object.assign({}, RIEB, { mi: [1.0, 0.75, 0.3], md: [-1.0, 0.75, 0.3], aplasta: 1 })], [TJ + 0.2, 0.1, Object.assign({}, CHULO, JARRAS)], [TP, 0.08, Object.assign({}, RIEB, BICEPS)]]);
  N.chapa(0, Object.assign(p, { num: '$15.00', tinta: '#0a8a3f', gafas: 1, pecho: 0.6, x: lerp(A[0], P[0], q), y: lerp(A[1], P[1] - 0.65 * e1, q) + 1.5 * v * (1 - v) * 1.5, z: lerp(A[2], P[2] + 0.02, q), esc: lerp(e0, e1, q), alto: pe ? 0 : 0.3 * (1 - v), brazos: 1, rz: pe ? 0.05 * Math.sin((s - TJ) * 30) * im : -2 * PI * suave(v) * 0 + 0.5 * Math.sin(v * PI), aplasta: (p.aplasta || 1) - 0.25 * imp(s, TJ, 9) }));
  F.golpe(1, s, TJ, [P[0] + 0.62, P[1] - 0.42, P[2] + 0.3], 0.5); F.chispas(s, TJ, [P[0], P[1], P[2] + 0.2], 1.1, 20); X.onda(2, s, TJ, P[0], P[1], P[2] + 0.1, 1.3, 0xffe9a8); if (s > TP - 0.05) { X.lluvia(s, TP - 0.02, { n: 50, dur: 0.5, de: [0.1, 3.7, -0.75], abre: [1.7, 0.3, 0.2], v: [0, -1.2, 0], dv: [0.8, 0.8, 0.2], suelo: 0.03, sem: 9, esc: 1.0 }); F.confeti(s, TP, [0, 2.6, 0.3], 1.3, 70, 2); }
};

// 1 · a) el mapa: 16 teclas y Míchigan, la manopla, salta la que más · b) la fichadora se come $13.73 y escupe $15.00 · c) la bañera de monedas: $2,600 más al año
const E1 = function (t, s, e, W, X, F, V, K, D, G, N) {
  const M = e.seg[0].marcas, TM = M[1] - 0.05, TF = M[2] - 0.07, TB = TF + 0.46, TS = M[4] - 0.02, TQ = M[5] - 0.07, TN = M[6], FIN = e.fin - e.ini;
  if (s < TF) {
    const [mx, mz] = N.sitio('MI').map(v => v * 0.5), SU = { AZ: 0.5, CA: 0.5, CO: 0.55, CT: 0.54, ME: 0.6, MI: 1.27, MN: 0.46, MT: 0.35, NE: 0.26, NJ: 0.56, OH: 0.4, RI: 1, SD: 0.45, VT: 0.49, VA: 0.98, WA: 0.6 }, OR = ['WA', 'CA', 'AZ', 'MT', 'CO', 'SD', 'NE', 'MN', 'MI', 'OH', 'VA', 'NJ', 'CT', 'VT', 'RI', 'ME'];
    camara(W, via(s, [[0, [0.1, 9.4, 5.6], [0.02, 0, 0.25]], [0.42, [0.05, 8.0, 6.2], [0.08, 0.2, 0.12], 's'], [TM, [0.3, 7.0, 6.2], [0.4, 0.5, -0.1], 'r'], [TM + 0.34, [mx, 3.7, 5.4], [mx, 3.05, mz], 'g'], [TF, [mx - 0.1, 3.5, 5.0], [mx, 3.05, mz], 'r']]), sacude(s, [[TM, 0.08]]));
    plato({ hemi: 0.8, sol: 1.5, fondo: 0x0c1450, suelo: 0x0d1c66, contra: 0.7 }); X.sombra(3.6, 0.4, 0.4, -0.2); if (s > TM) D.rayos('#2540c8', '#1a2c9c', { x: mx, y: 3.0, z: -5.5, rz: t * 0.14 });
    const on = (k) => rebote(tramo(s, 0.03 + 0.024 * OR.indexOf(k), 0.2 + 0.024 * OR.indexOf(k))), v = tramo(s, TM, TM + 0.36), up = 1 - Math.pow(1 - v, 2.4);
    N.mapa({ x: 0, y: 0, z: 0, esc: 0.5, h: (k) => 0.1 + on(k) * (0.18 + 1.05 * SU[k] / 1.27) * (1 + 0.12 * Math.sin(s * 12 + OR.indexOf(k))), l: (k) => tramo(on(k), 0, 1), sin: s > TM ? 'MI' : null });
    if (s > TM) {
      const y = lerp(0.45, 2.35, up) + 0.16 * Math.sin((s - TM - 0.36) * 9) * tramo(s, TM + 0.34, TM + 0.44), es = lerp(0.474, 1.5, up); N.muelle(mx, 0.1, mz, y - 0.02, 0.2);
      N.estado('MI', Object.assign({}, GRITA, { x: mx, y, z: mz, rx: lerp(-PI / 2, 0, tramo(s, TM, TM + 0.2)), rz: 0.1 * Math.sin(s * 13), esc: es, alto: 0.0, aplasta: 1 + 0.35 * imp(s, TM + 0.05, 5) - 0.12 * imp(s, TM + 0.36, 6), mi: [0.6, 0.86, 0.12], md: [-0.62, 0.86, 0.12], ci: [1, -0.3, 0], cd: [-1, -0.3, 0], di: [0.3, 1, 0], dd: [-0.3, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 }, s > TM + 0.4 ? RIEB : {}));
      X.cae('mi', '+$1.27', s, TM + 0.3, { px: 540, py: 548, d: 5.6, alto: 178, max: 900, mat: X.ORO }); X.polvo(s, TM, mx, 0.3, mz, 1.1); F.chispas(s, TM + 0.3, [mx, 3.2, mz + 0.5], 1.4, 22); F.confeti(s, TM + 0.3, [mx, 3.0, mz - 0.3], 1.3, 70, 2);
    }
    return;
  }
  if (s < TQ) {
    camara(W, via(s, [[TF, [-0.35, 1.7, 7.4], [0, 1.72, 0]], [TB, [-0.02, 1.52, 6.3], [-0.08, 1.66, 0], 'g'], [TS - 0.06, [0.02, 1.5, 5.95], [-0.08, 1.62, 0], 'r'], [TS + 0.18, [-0.06, 1.8, 7.5], [-0.06, 2.2, 0], 'g'], [TQ, [-0.16, 1.76, 6.95], [-0.06, 2.12, 0], 'r']]), sacude(s, [[TB, 0.08], [TS, 0.13]]));
    plato({ fondo: 0x2a0f66, suelo: 0x2a0f66 }); X.sombra(3, 0, 1.2, 0); D.rayos('#6a2bd0', '#5520ae', { x: 0.1, y: 1.6, rz: -t * 0.14 }); N.damero('#3a148a', '#8d5bf0', { z: -0.3 });
    const mas = s > TB && s < TS - 0.1, ch = mas ? Math.abs(Math.sin((s - TB) * 13)) : 0, H = [-0.98, 0, 0.75], ff = N.guion(s, { abre: 1.0, mx: -0.7, my: 0.1, bw: 0.2, bc: 0.08 }, [[TF + 0.08, 0.12, { bw: 0.26, bu: 0.1, bd: 0.34, bc: 0, abre: 1.2, bl: 0.4 }], [TB - 0.02, 0.05, { bw: 0.12, bu: 0, bd: 0, bc: 0.02, bl: 0, prieto: 1 }], [TB + 0.16, 0.06, { prieto: 0, abre: 0.8, mx: 0, my: 0.6, bw: 0.13, bo: 0.02 }], [TS - 0.2, 0.08, { bo: 0, bw: 0.1, abre: 1.3, pup: 0.5, cejaA: 1.4, cejaT: -0.6, bc: -0.04 }], [TS - 0.02, 0.05, Object.assign({}, GRITA, { bw: 0.26, bu: 0.1, bd: 0.36, my: 0.8 })], [TS + 0.42, 0.12, Object.assign({}, RIEB, { mx: -0.4, my: 0.2 })]]);
    N.fichadora(Object.assign(ff, { x: 0.36, y: 0.02, z: -0.35, esc: 0.92, bw: ff.bw + 0.05 * ch, bolas: ch, aplasta: 1 - 0.07 * ch - 0.2 * imp(s, TB, 8) + 0.22 * imp(s, TS, 5) * Math.cos((s - TS) * 20), lado: 0.05 * Math.sin(s * 13) * (mas ? 1 : 0.3), estira: 1 + 0.07 * ch, reloj: s > TS ? 2 * PI * 4 * tramo(s, TS, TS + 0.6) : 0.3, palanca: 1.1 * Math.sin(PI * tramo(s, TS - 0.3, TS + 0.05)), mi: s > TS ? [1.25, 1.75, 0.2] : [1.2, 0.5 + 0.2 * ch, 0.3], md: s > TS ? [-1.25, 1.75, 0.2] : [-1.2, 0.5 + 0.2 * ch, 0.3], di: s > TS ? [0.3, 1, 0] : [0.1, -1, 0.2], dd: s > TS ? [-0.3, 1, 0] : [-0.1, -1, 0.2], pi: s > TS ? [0, 0, 1] : [-1, 0, 0], pd: s > TS ? [0, 0, 1] : [1, 0, 0], fi: 0.1, fd: 0.1 }));
    const BO = [0.36, 0.94, 0.12];   // la boca de la máquina
    // la ficha de $13.73 entra; la de $15.00 sale
    if (s < TB) { const v = tramo(s, TF + 0.12, TB), q = v * v, A = [-0.72, 1.35, 1.5]; N.ficha('$13.73', { x: lerp(A[0], BO[0], q), y: lerp(A[1], BO[1], q) + 0.7 * Math.sin(PI * v), z: lerp(A[2], BO[2], q), esc: lerp(1.08, 0.36, q), rz: 0.12 - 1.4 * q, rx: -0.5 * q }); }
    const u = tramo(s, TS, TS + 0.24); if (u > 0) X.cifra('q15', '$15.00', { px: 540 + 10 * Math.sin(s * 80) * imp(s, TS + 0.24, 8), py: 566, d: 6.0, alto: 226 * (1 + 0.16 * imp(s, TS + 0.24, 6) * Math.cos((s - TS) * 26)), max: 960, mat: X.ORO, desde: [BO[0], BO[1], BO[2] + 0.3, 0.05], u: 1 - Math.pow(1 - u, 2.2), rz: 0.5 * (1 - u), ry: 0.1 * Math.sin(s * 3) });
    const p = N.guion(s, Object.assign({}, DUDA, { mx: 0.6, my: 0.4, mi: [0.9, 1.15, 0.5], ci: [1, -0.2, 0], di: [0.5, 0.8, 0.2], pi: [0, 0, 1], fi: 0.2 }), [[TF + 0.14, 0.1, { mi: [1.25, 0.95, 0.4], fi: 0, abre: 1.1 }], [TB, 0.08, Object.assign({}, GRITA, { mx: 0.7, my: 0.4, mi: [0.86, 1.05, 0.34], md: [-0.86, 1.05, 0.34], di: [-0.2, 1, 0], dd: [0.2, 1, 0] })], [TS + 0.02, 0.08, Object.assign({}, RIEB, ARRIBA, { mx: 0.4, my: 0.8 })]]);
    N.chapa(0, Object.assign(p, { x: H[0], y: 0.02 + 0.16 * Math.abs(Math.sin((s - TS) * 10)) * (s > TS + 0.1 ? 1 : 0), z: H[2], esc: 0.56, ry: 0.32, num: s < TB ? '$13.73' : s < TS ? '~' + (1 + Math.floor((s - TB) * 12) % 8) : '$15.00', tinta: s > TS ? '#0a8a3f' : null, gafas: s > TS + 0.3 ? 1 : 0, gafY: 1.2 * (1 - tramo(s, TS + 0.3, TS + 0.44)), pecho: s > TS ? 0.6 : 0, lado: 0.05 * Math.sin(s * 10) }));
    [0.1, 0.34, 0.58].forEach((d, i) => F.humo(s, TB + 0.12 + d, [0.36 + (i % 2 ? 0.95 : -0.95), 1.95, -0.1], 0.6, 7, [(i % 2 ? 0.7 : -0.7), 0.7], 0.6)); F.chispas(s, TB, [BO[0], BO[1], 0.5], 0.9, 14); F.chispas(s, TS, [BO[0], BO[1], 0.5], 1.8, 26); X.onda(0, s, TS, BO[0], BO[1], 0.5, 2.4, 0xffe9a8); F.confeti(s, TS + 0.2, [0, 2.6, -0.4], 1.6, 90, 2);
    return;
  }
  // la bañera
  camara(W, via(s, [[TQ, [0.5, 2.5, 6.6], [0, 1.5, 0]], [TQ + 0.24, [0.12, 2.2, 6.4], [0, 1.8, 0], 'g'], [TN, [0, 2.1, 6.2], [0, 1.88, 0], 'r'], [FIN, [-0.26, 2.0, 5.8], [0, 1.84, 0], 'r']]), sacude(s, [[TN + 0.3, 0.08]]));
  plato({ fondo: 0x7a0f48, suelo: 0x7a0f48 }); X.sombra(3, 0, 1.2, 0); D.rayos('#cf1f6e', '#b0155a', { x: 0, y: 1.6, rz: t * 0.14 }); N.damero('#8a0f50', '#f2539a', { z: -0.3 });
  const ni = tramo(s, TQ - 0.1, TN), bo = 0.03 * Math.sin(s * 5); N.taza({ x: 0, y: 0.02, z: 0, esc: 1.12, ry: 0.0, nivel: 0.45 + 0.55 * ni });
  const p = N.guion(s, Object.assign({}, CHULO, { mi: [1.02, 0.62, 0.62], md: [-1.02, 0.62, 0.62], ci: [1, 0.3, 0], cd: [-1, 0.3, 0], di: [0.5, -0.4, 0.8], dd: [-0.5, -0.4, 0.8], pi: [0, -1, 0.2], pd: [0, -1, 0.2], fi: 0.35, fd: 0.35, mx: 0, my: 0.6 }), [[TN - 0.04, 0.1, Object.assign({}, RIEB, ARRIBA)], [TN + 0.62, 0.14, Object.assign({}, CHULO, BICEPS)]]);
  N.chapa(0, Object.assign(p, { x: 0, y: 0.98 + bo + 0.1 * Math.abs(Math.sin((s - TN) * 9)) * (s > TN ? 1 : 0), z: -0.1, esc: 0.8, alto: 0, num: '$15.00', tinta: '#0a8a3f', gafas: 1, pecho: 0.5, incl: -0.06, lado: 0.05 * Math.sin(s * 4) }));
  X.chorro(s, TQ - 0.4, FIN + 0.4, [-1.7, 4.4, -0.4], [-0.5, 1.4, 0.2], 0.05, 44, 1.15); X.chorro(s, TQ - 0.3, FIN + 0.4, [1.7, 4.4, -0.4], [0.5, 1.4, 0.2], 0.05, 44, 1.15);
  const n = Math.round(13 * Math.pow(tramo(s, TN - 0.62, TN + 0.26), 0.8)) * 200; if (s > TN - 0.62) X.cifra('anio', '+$' + n.toLocaleString('en-US'), { px: 540, py: 540, d: 5.2, alto: 188 * (1 + 0.2 * imp(s, TN + 0.26, 6) * Math.cos((s - TN - 0.26) * 24)), max: 940, mat: X.ORO, ry: 0.08 * Math.sin(s * 3) }); X.cae('mas', 'MORE A YEAR', s, M[7] + 0.02, { px: 540, py: 682, d: 5.1, alto: 72, max: 640, mat: D.mBla });
  F.chispas(s, TN + 0.26, [0, 3.2, 0.4], 1.6, 24); F.confeti(s, TN + 0.26, [0, 3.0, -0.8], 1.6, 90, 2); X.lluvia(s, TN + 0.24, { n: 26, dur: 0.12, de: [0, 1.7, 0.3], abre: [0.9, 0.1, 0.4], v: [0, 3.0, 0.4], dv: [3.2, 1.0, 1.0], suelo: 0.04, sem: 14, esc: 1.0 });
};

// 2 · Rhode Island, a tamaño real: +$1.00 · Virginia, dos centavos menos
const E2 = function (t, s, e, W, X, F, V, K, D, G, N) {
  const M = e.seg[0].marcas, TU = M[1] - 0.06, TV = M[2] - 0.08, TC = M[3] - 0.04, TR = TC + 0.5, FIN = e.fin - e.ini, KE = 2.4, [rx, rz] = N.sitio('RI').map(v => v * KE), [vx0, vz0] = N.sitio('VA').map(v => v * KE), vx = vx0 - rx, vz = vz0 - rz;
  const sac = sacude(s, [[TU + 0.08, 0.13], [TC, 0.08]]);
  camara(W, s < TV ? via(s, [[0, [0.35, 1.9, 6.6], [0.0, 1.5, 0]], [0.3, [0.06, 1.72, 6.1], [-0.04, 1.52, 0], 'g'], [TU, [-0.04, 1.62, 5.55], [-0.04, 1.5, 0], 'r'], [TU + 0.2, [0, 1.6, 6.0], [0, 1.72, 0], 'g'], [TV, [-0.12, 1.56, 5.6], [0, 1.72, 0], 'r']]) : via(s, [[TV, [vx + 1.2, 1.7, vz + 6.9], [vx + 0.5, 1.5, vz]], [TV + 0.22, [vx, 1.5, vz + 6.3], [vx, 1.62, vz], 'g'], [TC, [vx, 1.46, vz + 5.95], [vx, 1.62, vz], 'r'], [FIN, [vx + 0.16, 1.44, vz + 5.6], [vx + 0.02, 1.58, vz], 'r']]), sac);
  plato({ hemi: 0.85, sol: 1.45, fondo: 0x064a52, suelo: 0x0a5a78 }); X.sombra(3, s < TV ? 0 : vx, 1.2, s < TV ? 0 : vz); D.rayos('#0b8f86', '#087a73', { x: s < TV ? 0 : vx, y: 1.7, z: (s < TV ? 0 : vz) - 4.6, rz: t * 0.14 });
  N.mapa({ x: -rx, y: -0.24, z: -rz, esc: KE, h: () => 0.12, l: () => 1 });
  if (s < TV) {
    const lu = sale(tramo(s, 0, 0.26)), fu = tramo(s, TU, TU + 0.3), L = [lerp(2.4, 0.3, lu) + 2.6 * fu, 1.66 + 1.4 * fu * (1 - fu) - 0.6 * fu, 1.0], EL = 1.12;
    const g = rebote(tramo(s, TU, TU + 0.2)), ho = 0.05 * Math.abs(Math.sin(s * 12)), saltR = Math.max(0, Math.sin(PI * tramo(s, TU, TU + 0.34))), p = N.guion(s, Object.assign({}, RIEB, { mi: [0.5, 0.95, 0.1], ci: [1, -0.4, 0], di: [0.2, 1, 0], pi: [0, 0, 1], fi: 0, md: [-0.5, 0.35, 0.14] }), [[TU - 0.02, 0.06, Object.assign({}, GRITA, { mi: [0.6, 1.1, 0.1], md: [-0.6, 1.1, 0.1], di: [0.2, 1, 0], dd: [-0.2, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 })], [TU + 0.32, 0.08, Object.assign({}, CHULO, { gafas: 0, bw: 0.24, mi: [0.56, 0.98, 0.1], md: [-0.56, 0.98, 0.1], ci: [1, -0.6, 0], cd: [-1, -0.6, 0], di: [-0.5, 0.9, 0.1], dd: [0.5, 0.9, 0.1], pi: [-0.3, -0.4, 1], pd: [0.3, -0.4, 1], fi: 1, fd: 1 })]]);
    if (s > 0.02) N.estado('RI', Object.assign(p, { x: lerp(L[0], 0.12, tramo(s, TU, TU + 0.16)), y: lerp(L[1] - 0.44 + ho, 0.28, tramo(s, TU + 0.1, TU + 0.34)) + 1.0 * saltR, z: 1.08, esc: lerp(0.68, 1.42, g), alto: 0.14, mi: s < TU ? [0.5, 0.86 + 0.12 * Math.sin(s * 22), 0.1] : p.mi, rz: 0.06 * Math.sin(s * 11), aplasta: 1 + 0.2 * imp(s, TU + 0.02, 5) - 0.2 * imp(s, TU + 0.34, 7) }));
    N.lupa({ x: L[0], y: L[1], z: L[2] - 0.1, esc: EL * (1 - 0.4 * fu), rz: 0.03 * Math.sin(s * 4) - 3.4 * fu });
    const h = N.guion(s, Object.assign({}, DUDA, { abre: 0.7, bw: 0.12, mx: 0.8, my: 0.2, enf: 0.3 }), [[0.3, 0.1, { abre: 1.2, bw: 0.12, bd: 0.08, bc: 0, cejaA: 1.2 }], [TU, 0.06, Object.assign({}, GRITA, ARRIBA, { mx: 0.6 })]]), hp = { x: -0.72 - 0.9 * sale(tramo(s, TU, TU + 0.3)), y: 0.12 + 0.5 * Math.sin(PI * tramo(s, TU, TU + 0.34)), z: 0.6, esc: 0.6, alto: 0.3 };
    if (s < TU) { h.mi = aMano(hp, [L[0] - 0.68 * EL, L[1] - 0.95 * EL, L[2] - 0.1]); h.di = [0.5, 0.8, 0]; h.pi = [0, 0, 1]; h.fi = 0.95; h.ci = [0.4, -1, 0.3]; } N.chapa(0, Object.assign(h, hp, { num: '$15.00', tinta: '#0a8a3f', ry: 0.25, rz: 0.5 * tramo(s, TU, TU + 0.2), lado: 0.04 * Math.sin(s * 5) }));
    X.cae('ri', '+$1.00', s, TU + 0.16, { px: 540, py: 556, d: 5.4, alto: 204, max: 930, mat: X.ORO }); F.chispas(s, TU + 0.1, [0.2, 1.7, 1.2], 1.8, 26); X.onda(0, s, TU + 0.3, 0.1, 0.06, 1.0, 2.2, 0xffffff); F.confeti(s, TU + 0.16, [0, 2.8, 0], 1.5, 80, 2); X.polvo(s, TU + 0.34, 0.12, 0.1, 1.1, 1.1);
    return;
  }
  // Virginia: +$0.98… y la pequeña le enseña su dólar
  const u = rebote(tramo(s, TV + 0.04, TV + 0.26)), v = N.guion(s, Object.assign({}, RIEB, { mi: [0.44, 0.62, 0.2], md: [-0.4, 0.5, 0.2], ci: [1, -0.5, 0], cd: [-1, -0.5, 0], di: [0.2, 1, 0.1], dd: [-0.2, 1, 0.1], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 }), [[TC - 0.12, 0.1, { mi: [0.56, 0.3, 0.14], md: [-0.4, 0.3, 0.14], di: [0.6, 0.7, 0.1], dd: [-0.6, 0.7, 0.1] }], [TC, 0.08, Object.assign({}, CHULO, { gafas: 0, bw: 0.26, my: 0.9 })], [TR + 0.04, 0.09, Object.assign({}, DUDA, { mx: 0.95, my: -0.2, abre: 1.15, pup: 0.7, bw: 0.13, bc: -0.06, cejaT: -0.9, mi: [0.4, 0.0, 0.14], md: [-0.3, -0.02, 0.14], di: [0.2, -1, 0.2], dd: [-0.2, -1, 0.2], mx: -0.95, my: 0.5 })]]);
  N.estado('VA', Object.assign(v, { x: vx - 0.12, y: 0.1, z: vz, esc: 2.4 * Math.max(0.05, u), alto: 0.26, rz: 0.03 * Math.sin(s * 6), aplasta: 1 + 0.12 * imp(s, TV + 0.1, 5) * Math.sin(s * 30) - 0.14 * imp(s, TC, 7) - 0.07 * tramo(s, TR + 0.04, TR + 0.2), ti: [0.12, 0, 0.06, 0], td: [-0.2, 0, 0.06, 0] }));
  X.cae('va', '+$0.98', s, TC + 0.02, { px: 540, py: 556, d: 5.4, alto: 204, max: 930, mat: X.ORO }); F.chispas(s, TC, [vx, 2.4, vz + 0.4], 1.5, 22);
  if (s > TR - 0.2) { const q = rebote(tramo(s, TR - 0.04, TR + 0.14)), hb = 0.08 * Math.abs(Math.sin((s - TR) * 11)), bx = vx - 0.74, by = lerp(4.2, 1.02, sale(tramo(s, TR - 0.2, TR + 0.06))) + hb; N.estado('RI', Object.assign({}, RIEB, { x: bx, y: by, z: vz + 0.42, esc: 0.62, alto: 0.14, mx: 0.7, my: -0.3, mi: [0.42, 0.72, 0.1], ci: [1, -0.3, 0], di: [0, 1, 0], pi: [0, 0, 1], fi: 1, md: [-0.46, 0.5, 0.14], dd: [-0.6, 0.6, 0.1], fd: 0, rz: 0.08 * Math.sin(s * 12) })); N.bandera('+$1.00', { x: bx + 0.26, y: by + 0.56, z: vz + 0.5, esc: 0.74, rz: 0.1 * Math.sin(s * 12) }); }
};

// 3 · California hace surf sobre $17.40 · Washington, bajo su nube de siempre… hasta que llueve dinero: $17.73, la más alta de las 16
const E3 = function (t, s, e, W, X, F, V, K, D, G, N) {
  const M = e.seg[0].marcas, TC = M[1] - 0.06, TG = TC + 0.44, TW = M[2] - 0.1, TN = M[3] - 0.03, TR = TN + 0.36, FIN = e.fin - e.ini;
  if (s < TW) {
    camara(W, via(s, [[0, [1.1, 2.0, 7.4], [0.3, 1.4, 0]], [0.36, [0.2, 1.5, 6.5], [0, 1.55, 0], 'g'], [TC, [0.1, 1.42, 6.1], [0, 1.62, 0], 'r'], [TW, [-0.35, 1.5, 5.6], [0, 1.6, 0], 'r']]), sacude(s, [[TC + 0.02, 0.08], [TG + 0.5, 0.07]]));
    plato({ hemi: 0.95, sol: 1.7, fondo: 0x0a3a9a, suelo: 0x0b4fa8 }); D.rayos('#0f55c9', '#0a44a8', { x: 0.4, y: 1.5, rz: t * 0.14 }); X.halo({ x: 1.5, y: 3.4, z: -3, esc: 4.2, op: 0.5, color: 0xffd98a });
    const en = sale(tramo(s, 0, 0.36)), v = tramo(s, TG, TG + 0.5), sa = Math.sin(PI * v), bx = lerp(-2.6, 0.16, en) + 0.1 * Math.sin(s * 3), by = 0.34 + 0.07 * Math.sin(s * 7) + 0.5 * sa, br = 0.09 * Math.sin(s * 7 + 1) - 0.16 * (1 - en) - 0.35 * Math.sin(2 * PI * v);
    N.ola({ x: lerp(-3.4, 0.1, en) - 0.1 * s, y: 0.0 + 0.06 * Math.sin(s * 5), z: -0.85, esc: 1.02, rz: 0.02 * Math.sin(s * 4) }); N.agua({ x: 0, y: 0.22, z: 0.75, t: s });
    N.surf({ x: bx, y: by, z: 0.42, esc: 0.98, rz: br, rx: 0.12, ry: 0.12 });
    const c = N.guion(s, Object.assign({}, RIEB, { mi: [0.6, 0.66, 0.2], md: [-0.6, 0.5, 0.2], ci: [0.6, -1, 0], cd: [-0.6, -1, 0], di: [1, 0.3, 0.1], dd: [-1, 0.1, 0.1], pi: [0, -1, 0.2], pd: [0, -1, 0.2], fi: 0, fd: 0 }), [[TC, 0.1, Object.assign({}, CHULO, { gafas: 0, mi: [0.6, 0.7, 0.16], di: [0.4, 1, 0], pi: [0, 0, 1] })], [TG, 0.1, Object.assign({}, GRITA, { mi: [0.52, 0.82, 0.1], md: [-0.62, 0.82, 0.1], di: [0.2, 1, 0], dd: [-0.2, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1] })], [TG + 0.5, 0.1, Object.assign({}, CHULO, { mi: [0.6, 0.66, 0.2], md: [-0.6, 0.5, 0.2], di: [1, 0.3, 0.1], dd: [-1, 0.1, 0.1], pi: [0, -1, 0.2], pd: [0, -1, 0.2] })]]);
    N.estado('CA', Object.assign(c, { x: bx - 0.05, y: by + 0.02, z: 0.46, esc: 1.56, alto: 0.13, gafas: 1, rz: br + 0.05 * Math.sin(s * 6), ry: 2 * PI * v + 0.0001, aplasta: 1 - 0.13 * imp(s, TG + 0.5, 7) + 0.05 * Math.sin(s * 7) - 0.12 * tramo(s, TG - 0.12, TG) * (1 - tramo(s, TG, TG + 0.05)), ti: [0.4, 0, 0.06, 0], td: [-0.06, 0, 0.06, 0] }));
    X.cae('ca', '$17.40', s, TC, { px: 540, py: 552, d: 5.2, alto: 214, max: 940, mat: X.ORO }); F.chispas(s, TC + 0.1, [0, 2.4, 0.5], 1.6, 22);
    [[0.12, -0.9], [0.34, 0.2], [TG, 0.2], [TG + 0.5, 0.2], [TG + 0.52, 0.6]].forEach(([d, x], i) => { const a = s - d; if (a < 0 || a > 0.7) return; for (let j = 0; j < 14; j++) { const q = (j / 14 - 0.5) * 2.4, vv = 2.2 + 1.6 * Math.abs(Math.sin(j * 7.3 + i)); K.gota([x + q * 1.5 * a + q * 0.3, 0.3 + vv * a - 4.9 * a * a, 0.95 + 0.3 * Math.sin(j * 3.1)], [q, vv - 9.8 * a, 0], 1.5); } });
    return;
  }
  const oro = s > TR, gi = rebote(tramo(s, TR - 0.02, TR + 0.2));
  camara(W, via(s, [[TW, [-1.1, 1.9, 7.0], [-0.3, 1.5, 0]], [TW + 0.22, [0, 1.6, 6.3], [0, 1.68, 0], 'g'], [TN, [0, 1.52, 5.9], [0, 1.7, 0], 'r'], [TR + 0.2, [0.05, 1.5, 6.3], [0, 1.74, 0], 'r'], [FIN, [0.3, 1.44, 5.6], [0.03, 1.7, 0], 'r']]), sacude(s, [[TN + 0.02, 0.1], [TR, 0.05]]));
  plato(oro ? { hemi: 1.0, sol: 1.7, fondo: 0x064a2c, suelo: 0x064a2c } : { hemi: 0.75, sol: 0.95, fondo: 0x1a2550, suelo: 0x1a2550 }); X.sombra(3, 0, 1.2, 0); D.rayos(oro ? '#0c8a4e' : '#33457f', oro ? '#0a7040' : '#2a396c', { x: 0, y: 1.7, rz: t * (oro ? 0.3 : 0.08) }); N.damero(oro ? '#0a5a34' : '#1c2850', oro ? '#25b56c' : '#4a5f9e', { z: -0.3 });
  const yN = 2.02 + 0.03 * Math.sin(s * 5); N.nube({ x: 0.02, y: yN, z: -0.12, esc: 0.98 * (1 + 0.12 * imp(s, TR, 6)), gotas: oro ? 0 : 90, fin: 0.02 }, s);
  // el paraguas: primero la tapa; luego, del revés, para recoger monedas
  const wx = -0.12, P = oro ? [lerp(0.5, 0.94, gi), lerp(1.46, 1.16, gi), 0.62] : [0.5, 1.46 + 0.02 * Math.sin(s * 9), 0.42], pr = oro ? lerp(0.3, PI + 0.1 * Math.sin(s * 9), gi) : 0.3 + 0.05 * Math.sin(s * 8), pe = 0.7; N.paraguas({ x: P[0], y: P[1], z: P[2], esc: pe, rz: pr });
  const agarre = [P[0] + 0.4 * pe * Math.sin(pr), P[1] - 0.4 * pe * Math.cos(pr), P[2]], b = { x: wx, y: 0.02 + (s > TR ? 0.1 * Math.abs(Math.sin((s - TR) * 10)) : 0), z: 0.12, esc: 1.72, alto: 0.2 };
  const w = N.guion(s, Object.assign({}, SERIO, { abre: 0.55, my: -0.2, mx: 0, bw: 0.13, bc: -0.05, cejaT: -0.6, md: [-0.5, 0.16, 0.2], dd: [-0.2, -1, 0.1] }), [[TN - 0.1, 0.07, { abre: 1.1, my: 0.9, bc: -0.02 }], [TN + 0.02, 0.05, Object.assign({}, GRITA, { my: 1, md: [-0.56, 0.72, 0.2], dd: [-0.2, 1, 0], pd: [0, 0, 1] })], [TR + 0.1, 0.1, Object.assign({}, RIEB, { mx: 0.4, my: 0.4, md: [-0.58, 0.82, 0.16], dd: [-0.2, 1, 0], pd: [0, 0, 1] })], [TR + 0.7, 0.12, Object.assign({}, CHULO, { gafas: 0, mx: 0, my: 0, md: [-0.5, 0.3, 0.2], cd: [-1, 0.2, 0], fd: 0.7, dd: [0.6, -0.6, 0] })]]);
  w.mi = aMano(b, agarre); w.ci = [1, -0.6, 0]; w.di = [0, 1, 0]; w.pi = [-1, 0, 0]; w.fi = 1; N.estado('WA', Object.assign(w, b, { rz: 0.025 * Math.sin(s * 9), aplasta: 1 - 0.13 * imp(s, TN + 0.2, 7) + 0.03 * Math.sin(s * 10) }));
  X.cae('wa', '$17.73', s, TN, { px: 540, py: 548, d: 5.2, alto: 214, max: 940, mat: X.ORO }); F.chispas(s, TN + 0.1, [0, 2.6, 0.5], 1.6, 20);
  const c = tramo(s, TR - 0.02, TR + 0.2), cy = lerp(3.4, 1.42, c * c) + 0.07 * Math.abs(Math.sin((s - TR - 0.2) * 16)) * imp(s, TR + 0.2, 5) + b.y; if (s > TR - 0.02) { N.corona({ x: wx - 0.1, y: cy, z: 0.2, esc: 0.95, rz: 0.1 + 0.03 * Math.sin(s * 9), rx: 0.12 }); F.chispas(s, TR + 0.2, [wx, 1.7, 0.6], 0.9, 16); }
  if (oro) { X.lluvia(s, TR, { n: 110, dur: 1.9, de: [0.0, yN - 0.1, 0.05], abre: [0.95, 0.06, 0.22], v: [0, -1.0, 0.1], dv: [0.5, 0.6, 0.25], suelo: 0.03, sem: 21, esc: 0.95 }); X.lluvia(s, TR + 0.16, { n: 34, dur: 1.5, de: [0.98, yN, 0.62], abre: [0.3, 0.05, 0.2], v: [0, -1.4, 0], dv: [0.1, 0.3, 0.1], suelo: 1.02, sem: 5, esc: 0.9 }); F.confeti(s, TR + 0.05, [0, 2.7, -0.4], 1.5, 90, 2); }
};

// 4 · Nueva York no se levanta: NOT IN JANUARY · en el desván, la federal sopla las velas de 2009: $7.25
const E4 = function (t, s, e, W, X, F, V, K, D, G, N) {
  const M = e.seg[0].marcas, TG = M[0] - 0.02, TH = M[1] - 0.06, TA = M[2] - 0.1, TV = M[4] - 0.04, FIN = e.fin - e.ini;
  if (s < TA) {
    camara(W, via(s, [[0, [-0.8, 2.7, 7.8], [0, 1.5, 0]], [0.36, [-0.06, 2.1, 7.1], [0.02, 1.62, 0], 'g'], [TG, [0.02, 2.05, 6.9], [0.04, 1.6, 0], 'r'], [TH + 0.02, [0.06, 1.95, 6.6], [0.03, 1.6, 0], 'r'], [TH + 0.16, [0, 1.8, 6.2], [0, 1.62, 0], 'g'], [TA, [-0.12, 1.76, 5.7], [0, 1.58, 0], 'r']]), sacude(s, [[TG + 0.04, 0.05], [TH + 0.1, 0.1]]));
    plato({ hemi: 0.75, sol: 1.15, solC: 0xdfe6ff, fondo: 0x0b1244, suelo: 0x1a1260, contra: 0.8, cal: [0.9, 1.4, 2.2, 2.6, 0xffc98a] }); X.sombra(3, 0, 1.2, 0.4); D.rayos('#1b2a7c', '#152164', { x: 0, y: 2.4, rz: t * 0.05 }); N.damero('#1a1556', '#3c2f9a', { z: -0.3 }); X.halo({ x: -1.45, y: 3.35, z: -2.2, esc: 1.5, op: 0.9, color: 0xfff0c0 });
    const re = Math.sin(s * 5.2), gr = tramo(s, TG, TG + 0.06) * (1 - tramo(s, TH - 0.08, TH)); N.dormitorio({ sopla: -0.3 + 0.03 * re });
    const y = N.guion(s, { bw: 0.12, bd: 0.05, bc: 0, bt: 0, abre: 0, cejaA: 0.2, cejaT: 0.1 }, [[TG + 0.02, 0.06, { bw: 0.1, bd: 0, bc: -0.05, bo: 0.03 }], [TH - 0.26, 0.08, { bw: 0.13, bc: -0.08, bo: 0.01, cejaT: 0.8, abre: 0.4 }], [TH + 0.02, 0.05, { bw: 0.2, bd: 0.12, bc: -0.05, bl: 0, bo: 0, cejaT: 1.0, abre: 0.45 }], [TH + 0.5, 0.12, { bw: 0.13, bd: 0.05, bc: 0, abre: 0, cejaT: 0.1 }]]), al = rebote(tramo(s, TH - 0.04, TH + 0.12));
    const H = [0.0, 1.02, 1.95], hq = s > TH - 0.04;
    const ny = N.chapa(1, Object.assign(y, { x: 0, y: 0.8, z: 0.42, esc: 1.0, alto: 0, brazos: hq ? 1 : 0, num: 'NEW YORK', antifaz: 1, gorro: 1, antR: 0, antY: hq && s < TH + 0.5 ? 0.12 : 0, lado: 0.05 * Math.sin(s * 2.6) + 0.12 * gr * Math.sin(s * 46), incl: -0.08, aplasta: 1 + 0.035 * re - 0.1 * imp(s, TG + 0.02, 7) + 0.12 * imp(s, TH, 6), mi: [0.6, 0.5, 1.4], md: [-0.6, 0.5, 1.4], ci: [1, 0.1, 0.3], cd: [-1, 0.1, 0.3], di: [-0.8, 0.2, 0.4], dd: [0.8, 0.2, 0.4], pi: [0, 0, -1], pd: [0, 0, -1], fi: 0.6, fd: 0.6 }));
    if (s < TG + 0.02 || s > TH + 0.55) G.zetas(0, s + 3, [0.62, 2.25, 0.7], 1.3);
    // la chapa del dólar de más, a gritos
    const hx = 0.76, h = N.guion(s, Object.assign({}, CHULO, { mx: -0.6, my: 0.1, bw: 0.14 }), [[TG - 0.06, 0.05, { bo: 0.02, aplasta: 0.86 }], [TG, 0.05, Object.assign({}, GRITA, { bo: 0, aplasta: 1.1, mx: -0.8, my: 0.2, md: [-0.42, 0.42, 0.5], dd: [-0.7, 0.8, 0.1], pd: [0.7, 0, 0.5], cd: [-1, 0.2, 0], fd: 0.05, bd: 0.3, bw: 0.24 })], [TH + 0.08, 0.06, Object.assign({}, DUDA, { mx: -0.8, abre: 1.25, pup: 0.6, aplasta: 0.92, md: [-0.9, 0.16, 0.2], dd: [-0.4, -1, 0.1] })], [TH + 0.5, 0.1, { abre: 0.7, bw: 0.12, bc: -0.05, aplasta: 1 }]]), hv = tramo(s, TH + 0.04, TH + 0.3);
    N.chapa(0, Object.assign(h, { x: lerp(2.3, hx, sale(tramo(s, 0.08, 0.36))) + 0.34 * hv, y: 0.02 + 0.24 * Math.sin(PI * hv), z: 2.0, esc: 0.56, ry: -0.42, rz: -0.12 * hv, num: '$15.00', tinta: '#0a8a3f', gafas: 0, lado: 0.05 * Math.sin(s * 9) + 0.06 * gr * Math.sin(s * 50) }));
    if (s > TG && s < TH) D.rayas(s, { n: 9, x: 0.26, y: 1.05, z: 1.9, an: 0.6, al: 0.8, v: 3.4, l: 0.34, dir: [-0.7, 0.72] });
    if (hq) N.colgador(['NOT IN', 'JANUARY'], { x: H[0], y: lerp(-0.8, H[1] - 0.62, al), z: H[2], esc: 1.02 * lerp(0.5, 1, al), rz: 0.05 * Math.sin((s - TH) * 20) * imp(s, TH, 2.4) - 0.04 }); F.golpe(0, s, TH + 0.08, [0.62, 1.86, 1.9], 0.36);
    return;
  }
  // la federal, en el desván
  const T0 = TA, TI = M[3] - 0.04, so = tramo(s, TV - 0.02, TV + 0.14), as = tramo(s, TI, TV - 0.06) * (1 - tramo(s, TV - 0.04, TV + 0.02));
  camara(W, via(s, [[T0, [0.9, 3.0, 6.6], [0.2, 1.2, 0]], [T0 + 0.26, [0.1, 2.35, 5.7], [0.04, 1.42, 0], 'g'], [TV - 0.04, [0.0, 2.2, 5.2], [0.02, 1.42, 0], 'r'], [TV + 0.14, [0, 2.25, 5.75], [0, 1.5, 0], 'g'], [FIN, [-0.2, 2.15, 5.25], [0, 1.46, 0], 'r']]), sacude(s, [[TV, 0.12]]));
  plato({ hemi: 0.62, sol: 1.0, solC: 0xffd9a8, fondo: 0x1c0f08, suelo: 0x2c1a0c, contra: 0.7, cal: [1.5, 0.5, 1.5, 2.4, 0xffb35a] }); X.sombra(3, 0, 1.2, 0.4); N.desvan();
  const f = N.guion(s, Object.assign({}, SERIO, { abre: 0.4, cejaT: -0.3, bw: 0.12, bc: -0.03, my: -0.4 }), [[T0 + 0.3, 0.12, { abre: 0.75, my: 0, cejaA: 0.9, bo: 0.01 }], [TI, 0.16, { abre: 0.3, prieto: 0, bw: 0.09, bo: 0.05, bd: 0.04, cejaA: 1.2, my: -0.5 }], [TV - 0.05, 0.05, { bw: 0.09, bd: 0.13, bo: 0.02, abre: 0.9, my: -0.7 }], [TV + 0.34, 0.1, Object.assign({}, DUDA, { abre: 1.2, pup: 0.8, bw: 0.14, bc: -0.07, my: -0.6 })], [TV + 0.7, 0.12, { abre: 0.5, my: 0, bc: -0.05 }]]);
  N.chapa(2, Object.assign(f, { x: 0, y: 0.61, z: -0.06, esc: 0.98, alto: 0, brazos: 1, num: '$7.25', bigote: 1, tela: 1, pecho: 0.75 * as, incl: -0.12 * as + 0.16 * so * imp(s, TV, 3), aplasta: 1 + 0.1 * as + 0.02 * Math.sin(s * 5) - 0.12 * imp(s, TV, 7), lado: 0.03 * Math.sin(s * 3), mi: [1.02, 0.1, 0.42], md: [-1.02, 0.1, 0.42], fi: 0.3, fd: 0.3 }));
  const ap = tramo(s, TV + 0.02, TV + 0.12), ll = Math.max(1 - ap, rebote(tramo(s, TV + 0.62, TV + 0.8))); N.tarta9({ t: s, llama: ll, x: 0, y: 0.2, z: 1.5, esc: 0.96 });
  if (s > TV && s < TV + 0.26) D.rayas(s, { n: 10, x: 0, y: 1.0, z: 1.2, an: 0.7, al: 0.3, v: 2.6, l: 0.4, dir: [0, -1] });
  if (s > TV) { F.humo(s, TV + 0.06, [0, 1.0, 1.62], 0.7, 12, [0, 0.9], 1.1); X.polvo(s, TV, 0, 0.1, 1.2, 1.7); X.polvo(s, TV + 0.05, -1.5, 1.3, -0.8, 1.0); X.polvo(s, TV + 0.05, 1.5, 1.2, -0.8, 1.0); }
  X.cae('fed', '$7.25', s, TV, { px: 540, py: 556, d: 4.9, alto: 212, max: 900, mat: D.mBla });
};

// 5 · la nómina silba y tapa la tarifa con la mano; la chapa se la aparta: $13.73 · y si es la de antes: la lista de los 16 sobre la barra
const E5 = function (t, s, e, W, X, F, V, K, D, G, N) {
  const M = e.seg[0].marcas, TH = M[1] - 0.06, TR = M[2] - 0.02, TL = M[3] - 0.1, TP = M[4] - 0.06, FIN = e.fin - e.ini;
  if (s < TL) {
    camara(W, via(s, [[0, [-1.0, 2.3, 7.8], [0.1, 1.5, 0]], [0.34, [0.1, 1.8, 6.9], [0, 1.72, 0], 'g'], [1.3, [0.0, 1.76, 6.6], [0, 1.76, 0], 'r'], [TH - 0.04, [-0.14, 1.7, 6.2], [0, 1.8, 0], 'r'], [TH + 0.2, [0.04, 1.66, 5.9], [0.04, 1.84, 0], 'g'], [TR + 0.02, [0.08, 1.62, 5.7], [0.06, 1.84, 0], 'r'], [TR + 0.16, [0.1, 1.5, 5.25], [0.08, 1.82, 0], 'g'], [TL, [0.12, 1.46, 5.1], [0.08, 1.82, 0], 'r']]), sacude(s, [[TH, 0.12], [TR + 0.04, 0.06]]));
    plato({ hemi: 1.05, sol: 1.6, fondo: 0xd06a00, suelo: 0xd06a00 }); X.sombra(3, 0, 1.2, 0); D.rayos('#ff9f1c', '#f58a07', { x: 0, y: 1.7, rz: t * 0.14 }); N.damero('#c25e00', '#ffc46b', { z: -0.3 });
    const en = sale(tramo(s, 0.0, 0.34)), gu = tramo(s, TH - 0.03, TH + 0.08), ta = rebote(tramo(s, TH + 0.06, TH + 0.26)), pul = 0.2 * imp(s, TR, 3) * Math.abs(Math.cos((s - TR) * 9)), va = Math.sin(s * 6.4) * (1 - gu);
    const n = N.guion(s, { abre: 0.8, mx: 0.8, my: 0.7, bw: 0.055, bo: 0, bu: 0.045, bd: 0.05, bc: 0, bt: 0, bl: 0, cejaA: 1.2, cejaT: -0.4, rubor: 0.9, mi: [0.5, 0.86, 0.34], ci: [1, 0.2, 0.3], di: [-1, 0.06, 0], pi: [0, 0, -1], fi: 0.05, md: [-1.16, 0.62, 0.24], cd: [-1, 0.2, 0], dd: [0.4, -0.9, 0.1], pd: [0, 0, -1], fd: 0.4 }, [[1.2, 0.08, { mx: -0.75, my: -0.6 }], [1.55, 0.08, { mx: 0.85, my: 0.75 }], [TH - 0.08, 0.05, { mx: -0.5, my: -0.7, abre: 1.2 }], [TH, 0.05, Object.assign({}, GRITA, { bo: 0, mx: 0, my: -0.3, mi: [1.22, 1.86, 0.2], md: [-1.22, 1.86, 0.2], di: [0.2, 1, 0], dd: [-0.2, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0, bw: 0.2, bd: 0.2 })], [TR + 0.1, 0.1, Object.assign({}, DUDA, { mx: 0.35, my: -0.95, abre: 1.25, pup: 0.6, bw: 0.13, bc: -0.07 })]]);
    N.nomina(Object.assign(n, { x: lerp(3.0, 0.12, en) + 0.04 * va, y: 0.02 + 0.05 * Math.abs(Math.sin(s * 6.4)) * (1 - gu), z: 0, esc: 0.96, alto: 0.24, lado: 0.05 * va + 0.03 * Math.sin(s * 40) * imp(s, TH, 4), aplasta: 1 + 0.02 * Math.sin(s * 12.8) - 0.12 * imp(s, TH, 7), tarifa: ta * (1 + pul) }));


    // la chapa: sospecha, coge carrerilla y ¡zas!
    const v = tramo(s, TH - 0.22, TH), w = tramo(s, TH + 0.02, TH + 0.34), A = [-0.84, 0.02, 1.2], B = [0.2, 1.18, 0.9], C = [-0.62, 0.02, 1.1], q = v * v, hp = { x: w > 0 ? lerp(B[0], C[0], w) : lerp(A[0], B[0], q), y: w > 0 ? lerp(B[1], C[1], w * w) + 0.5 * Math.sin(PI * w) : lerp(A[1], B[1], q) + 0.4 * Math.sin(PI * v), z: w > 0 ? lerp(B[2], C[2], w) : lerp(A[2], B[2], q), esc: 0.52, alto: 0.3 };
    const h = N.guion(s, Object.assign({}, SERIO, { mx: 0.7, my: 0.7, abre: 0.62, cejaT: 0.9 }, JARRAS), [[0.9, 0.1, { my: 0.2, abre: 0.5 }], [1.5, 0.08, { my: 0.8, abre: 0.7, cejaA: 0.8 }], [TH - 0.36, 0.1, { aplasta: 0.72, mi: [1.0, 0.1, -0.3], md: [-1.0, 0.1, -0.3] }], [TH - 0.22, 0.05, Object.assign({}, GRITA, { aplasta: 1.14, mi: [1.05, 1.2, 0.4], md: [-1.0, 0.9, 0.2], di: [0.3, 1, 0], fi: 0, bd: 0.3, bw: 0.24 })], [TH + 0.3, 0.06, { aplasta: 0.84 }], [TH + 0.4, 0.1, Object.assign({}, CHULO, { aplasta: 1, mx: 0.8, my: 0.6, mi: [1.05, 0.98, 0.2], ci: [0.6, -1, 0], di: [0.8, 0.6, 0], pi: [0, 0, 1], fi: 0.5, md: [-1.0, 0.24, 0.2] })]]);
    N.chapa(0, Object.assign(h, hp, { ry: 0.3 * (1 - v) + 0.25 * w, rz: -0.5 * v * (1 - w) + 2 * PI * 0 * w, num: '$15.00', tinta: '#0a8a3f', lado: 0.05 * Math.sin(s * 5) }));
    F.golpe(2, s, TH, [0.98, 1.3, 0.9], 0.5); F.chispas(s, TH, [0.6, 0.95, 0.8], 1.3, 20); X.onda(1, s, TR, 0.72, 0.99, 0.75, 1.3, 0xffffff); F.chispas(s, TR + 0.02, [0.72, 1.0, 0.8], 0.9, 16);
    return;
  }
  // la lista cae sobre la barra
  const TB = TL + 0.16;
  camara(W, via(s, [[TL, [0.5, 2.2, 8.4], [0, 1.5, 0]], [TB, [0.06, 1.62, 7.2], [0, 1.36, 0], 'g'], [TB + 0.5, [0, 1.46, 6.6], [0, 1.3, 0], 'r'], [TP - 0.04, [-0.04, 1.45, 6.5], [0, 1.29, 0], 'r'], [FIN, [-0.06, 1.44, 6.36], [0, 1.28, 0], 'r']]), sacude(s, [[TB, 0.16], [TP + 0.06, 0.03]]));
  LISTA(t, s, s - TB, W, { k: s, mano: rebote(tramo(s, TP - 0.02, TP + 0.18)) });
};

// 6 · foto a la lista → vuela a quien trabaja el día de Año Nuevo → fogonazo: las 11:59 otra vez
const E6 = function (t, s, e, W, X, F, V, K, D, G, N) {
  const M = e.seg[0].marcas, FIN = e.fin - e.ini, TB = FIN - LAZO, TF = M[0] + 0.1, TW = M[1] - 0.14, TC = M[1] + 0.34, TY = M[2] - 0.04;
  if (s >= TB) { const q = s - FIN; camara(W, [C0[0], C0[1]]); CORDERO(t, q, W); return; }
  camara(W, via(s, [[0, [-0.06, 1.44, 6.36], [0, 1.28, 0]], [TF, [-0.03, 1.44, 6.4], [0, 1.22, 0], 'r'], [TW + 0.1, [0, 1.44, 6.4], [0, 0.98, 0], 's'], [TY, [0.05, 1.42, 6.3], [0, 0.98, 0], 'r'], [TB - 0.16, [0.0, 1.42, 6.1], [0, 1.0, 0], 'r'], [TB, [0, 1.3, 4.8], [0, 1.0, 0], 's']]), sacude(s, [[TF, 0.03], [TY, 0.05]]));
  LISTA(t, s, s + 3, W, { k: s + 9, feliz: s > TF, cohete: s > TY ? s - TY : null, mano: 1 - tramo(s, 0.0, 0.16), atras: suave(tramo(s, TF, TW + 0.1)) });
  // la chapa hace la foto
  const mv = rebote(tramo(s, 0.0, 0.18)), baja = tramo(s, TB - 0.22, TB - 0.02), hp = { x: 0.74, y: lerp(-1.6, -0.86, mv) + 0.06 * suave(tramo(s, TF, TW + 0.1)) - 1.6 * baja * baja, z: 1.6, esc: 0.56, alto: 0 }, P = [0.2, 0.06 + 0.02 * suave(tramo(s, TF, TW + 0.1)) + 0.03 * Math.sin(s * 7) - 0.5 * (1 - mv) - 1.6 * baja * baja, 2.0];
  const h = N.guion(s, Object.assign({}, CHULO, { gafas: 0, mx: -0.5, my: 0.7, abre: 0.7 }), [[TF - 0.06, 0.05, { prieto: 0, abre: 0.4 }], [TF + 0.1, 0.08, Object.assign({}, RIEB, { mx: -0.8, my: 0.2 })], [TY, 0.1, Object.assign({}, RIEB, { mx: -0.4, my: 0.5 })]]);
  h.md = aMano(hp, [P[0] + 0.06, P[1] - 0.2, P[2]]); h.cd = [-0.6, -1, 0.2]; h.dd = [-0.2, 1, 0]; h.pd = [0, 0, 1]; h.fd = 0.7; h.mi = s > TY ? [1.0, 1.36, 0.2] : [0.96, 0.2, 0.3]; h.di = s > TY ? [0.2, 1, 0] : [-0.4, -0.8, 0.3]; h.fi = 0.2; h.pi = [0, 0, 1];
  N.chapa(0, Object.assign(h, hp, { num: '$15.00', tinta: '#0a8a3f', gafas: 1, gafY: 0, lado: 0.06 * Math.sin(s * 8), ry: -0.15 })); N.movilN({ x: P[0], y: P[1], z: P[2], esc: 0.62, rz: 0.1 + 0.03 * Math.sin(s * 9), ry: PI * 0 + 0.12, flash: imp(s, TF, 9) });
  // quien trabaja el día 1
  const su = rebote(tramo(s, TW, TW + 0.22)), J = (a, b) => Object.assign({}, a, b), al = s > TY ? Math.abs(Math.sin((s - TY) * 9)) : 0, d = F.guion(s, J(G.CP.medio, { abre: 0.7, mx: 0.7, my: 0.3, cab: [0.05, 0.3, 0.06], mi: [0.26, 1.16, 0.34], md: [-0.26, 1.02, 0.34] }), [[TC - 0.14, 0.07, J(G.CP.pasmo, { mx: 0.5, my: 0.3, cab: [0.08, 0.25, 0], mi: [0.29, 1.07, 0.38], md: [-0.13, 1.0, 0.42] })], [TC + 0.06, 0.1, J(G.CP.alegre, { mx: 0.1, my: -0.1, cab: [0.12, 0.12, 0.08] })], [TY, 0.1, J(G.CP.alegre, { mx: 0, my: 0.2, cab: [0, 0.08, -0.08], feliz: 1 })]]);
  if (s > TW) {
    const cam = N.camarera(Object.assign(d, { x: -0.68, y: lerp(-3.6, -2.05, su) + 0.05 * al - 1.6 * baja * baja, z: 1.35, esc: 1.5, lado: 0.05 * Math.sin(s * 9) * (s > TY ? 1 : 0.3), ci: [1, -0.3, 0.2], cd: [-1, -0.3, 0.2], di: [-0.3, 1, 0], dd: [0.3, 1, 0], pi: [-0.6, 0, 0.8], pd: [0.6, 0, 0.8], fi: 0.5, fd: 0.5 })), ca = cam.punto('cab'), a = cam.punto('mi'), b = cam.punto('md'), f = tramo(s, TF + 0.08, TC), O = [P[0], P[1] + 0.12, P[2] + 0.1], Q = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.05, Math.max(a[2], b[2]) + 0.06], g = suave(f);
    N.fiesta({ x: ca[0] - 0.25, y: ca[1] + 0.21, z: ca[2] + 0.06, esc: 1.05, rz: 0.92 + 0.05 * Math.sin(s * 9) }); N.foto({ x: lerp(O[0], Q[0], g), y: lerp(O[1], Q[1], g) + 0.55 * Math.sin(PI * f), z: lerp(O[2], Q[2], g) + 0.2 * Math.sin(PI * f), esc: lerp(0.3, 0.8, Math.min(1, f * 1.6)), rz: lerp(0.4, 0.08, f) + 0.04 * Math.sin(s * 9), ry: 2 * PI * (1 - f) * (f > 0 ? 1 : 0) });
    F.corazones(s, TC, TB - 0.5, [ca[0] + 0.42, ca[1] - 0.1, ca[2] + 0.35], 0.42, 5); F.chispas(s, TC, Q, 0.8, 14);
  } else if (s > TF + 0.06) { const f = tramo(s, TF + 0.08, TC), g = suave(f); N.foto({ x: lerp(P[0], -0.5, g), y: P[1] + 0.12 + 0.55 * Math.sin(PI * f), z: P[2] + 0.12, esc: lerp(0.3, 0.8, Math.min(1, f * 1.6)), rz: 0.4 - 0.3 * f, ry: 2 * PI * (1 - f) }); }
  F.confeti(s, TY, [0, 2.6, -1.3], 1.8, 110, 2);
};

// Golpes: tiempos en segundos de la escena
const golpes = (L) => {
  const a = L.escenas.map((e, k) => ({ i: e.ini + EX[k], f: e.fin + (EX[k + 1] || 0), M: e.seg.flatMap(g => g.marcas).map(m => m - EX[k]) })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: Math.max(0, a[k].i + t), archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { const { M } = a[0], TD = 0.42, TI = 0.88, TG = 1.2, TC = M[1] - 0.05, TJ = M[3] + 0.02, TP = M[4] - 0.02; [0, 0.25].forEach(t => pon(0, t, 'tic', 0.6)); pon(0, TD, 'ayu-campana', 0.42, TD + 1.1); pon(0, TD + 0.04, 'dec-rodillo', 0.26, TI); pon(0, TI, 'caja', 0.42); pon(0, TI + 0.02, 'dec-monedas-muchas', 0.22, TI + 0.7); pon(0, TG, 'dec-brillo', 0.28); pon(0, TC - 0.05, 'whoosh', 0.32); [0.06, 0.16, 0.26].forEach((d, i) => pon(0, TC + d, 'pop', 0.26 + 0.03 * i)); pon(0, TC + 0.1, 'nin-vitores', 0.16, M[2] - 0.05); pon(0, TJ - 0.24, 'whoosh', 0.34); pon(0, TJ, 'abu-zasca', 0.46); pon(0, TP, 'dec-monedas', 0.28); }
  { const { M } = a[1], TM = M[1] - 0.05, TF = M[2] - 0.07, TB = TF + 0.46, TS = M[4] - 0.02, TQ = M[5] - 0.07, TN = M[6]; ['fir-plin1', 'fir-plin2', 'fir-plin3'].forEach((n, i) => pon(1, 0.05 + 0.13 * i, n, 0.26)); pon(1, TM, 'cena-resorte', 0.5); pon(1, TM + 0.32, 'ding', 0.26); pon(1, TF - 0.06, 'whoosh', 0.3); pon(1, TB, 'caj-mastica', 0.42); pon(1, TB + 0.42, 'caj-gulp1', 0.34); pon(1, TS, 'caja', 0.46); pon(1, TS + 0.32, 'dec-brillo', 0.24); pon(1, TQ - 0.06, 'whoosh', 0.3); pon(1, TQ, 'dec-monedas-muchas', 0.24, TN + 0.7); pon(1, TN - 0.6, 'jer-contador', 0.24, TN + 0.26); pon(1, TN + 0.28, 'abu-abono', 0.3); }
  { const { M } = a[2], TU = M[1] - 0.06, TV = M[2] - 0.08, TC = M[3] - 0.04, TR = TC + 0.5; pon(2, 0.12, 'abu-plin', 0.24); pon(2, TU, 'jer-boing', 0.42); pon(2, TU + 0.2, 'ding', 0.26); pon(2, TU + 0.34, 'hip-plaf', 0.28); pon(2, TV - 0.06, 'whoosh', 0.3); pon(2, TC, 'ding', 0.26); pon(2, TR + 0.04, 'pop', 0.4); pon(2, TR + 0.12, 'ott-risita', 0.26, TR + 0.9); }
  { const { M } = a[3], TC = M[1] - 0.06, TG = TC + 0.44, TW = M[2] - 0.1, TN = M[3] - 0.03, TR = TN + 0.36; pon(3, 0.1, 'fsa-chof', 0.3); pon(3, TC, 'ding', 0.26); pon(3, TG, 'whoosh', 0.34); pon(3, TG + 0.5, 'fsa-chof', 0.44); pon(3, TW - 0.06, 'whoosh', 0.3); pon(3, TN + 0.04, 'ding', 0.24); pon(3, TR, 'dec-monedas-muchas', 0.3, TR + 1.5); pon(3, TR + 0.2, 'ayu-tachan', 0.26); }
  { const { M } = a[4], TG = M[0] - 0.02, TH = M[1] - 0.06, TA = M[2] - 0.1, TI = M[3] - 0.04, TV = M[4] - 0.04; pon(4, 0, 'jer-ronca', 0.3, TG); pon(4, TG, 'ayu-toctoc', 0.3, TG + 0.42); pon(4, TH, 'whoosh', 0.3); pon(4, TH + 0.08, 'abu-sello', 0.5); pon(4, TH + 0.56, 'jer-ronca', 0.24, TA); pon(4, TA, 'hip-cruje', 0.3); pon(4, TI, 'fsa-aspira', 0.2, TV - 0.04); pon(4, TV, 'abu-sopla', 0.42); pon(4, TV + 0.04, 'hip-plaf', 0.36); pon(4, TV + 0.64, 'pop', 0.24); }
  { const { M } = a[5], TH = M[1] - 0.06, TR = M[2] - 0.02, TL = M[3] - 0.1, TP = M[4] - 0.06, TB = TL + 0.16; pon(5, 0.12, 'caj-silbido', 0.3); pon(5, 1.5, 'caj-silbido', 0.24, TH - 0.3); pon(5, TH - 0.24, 'whoosh', 0.34); pon(5, TH, 'abu-zasca', 0.48); pon(5, TH + 0.1, 'ott-susto', 0.26); pon(5, TR, 'ding', 0.3); pon(5, TB, 'hip-plaf', 0.5); pon(5, TB + 0.03, 'jer-contador', 0.3, TB + 0.6); pon(5, TP + 0.06, 'cena-timbre', 0.3); }
  { const { M } = a[6], FIN = a[6].f - a[6].i, TF = M[0] + 0.1, TC = M[1] + 0.34, TY = M[2] - 0.04, TB = FIN - 0.56; pon(6, TF, 'paq-foto', 0.5); pon(6, TF + 0.14, 'ott-vuelo', 0.22, TC); pon(6, TC, 'dec-brillo', 0.28); pon(6, TY, 'nin-vitores', 0.18, TB); pon(6, TB - 0.12, 'whoosh', 0.36); [0.06, 0.31].forEach(d => pon(6, TB + d, 'tic', 0.6)); }
  [1, 2, 3, 4, 5].forEach(k => pon(k, -0.06, 'whoosh', 0.28));
  return g;
};

const EX = [0, 0, 0, 0, 0, 0, 0];   // segundos de más que sigue cada escena sobre el hueco sin voz de la siguiente
const TRES = function (t, k, s, e, W) {
  const X = W.X, mov = (q, a, b) => ({ ini: q.ini + a, fin: q.fin + b, seg: q.seg.map(g => ({ marcas: g.marcas.map(m => m - a), res: g.res.map(r => ({ ini: r.ini - a })) })) }), j = s < EX[k] ? k - 1 : k, q = mov(ESC[j], EX[j], EX[j + 1] || 0);
  X.apagar(); W.F.empieza(); W.K.empieza(); W.G.empieza(); W.D.empieza(); W.N.empieza(); [E0, E1, E2, E3, E4, E5, E6][j](t, t - q.ini, q, W, X, W.F, W.V, W.K, W.D, W.G, W.N); W.D.acaba(); W.G.acaba(); W.K.acaba(); W.F.acaba(); X.cierra();
};

const TEXTO = `Make minimum wage? In 16 states, every hour you work after midnight on December 31 has to pay more.

New state minimums, January 1, 2027
Arizona $15.65
California $17.40
Colorado $15.71
Connecticut $17.48
Maine $15.70
Michigan $15.00
Minnesota $11.87
Montana $11.20
Nebraska $15.26
New Jersey $16.48
Ohio $11.40
Rhode Island $17.00
South Dakota $12.30
Vermont $14.91
Virginia $13.75
Washington $17.73

Good to know
• Biggest jump: Michigan, from $13.73 to $15.00. Full time (2,080 hours), that's about $2,640 more a year before taxes.
• Shift crosses midnight? The hours from 12 a.m. on are at the new rate.
• Some cities and counties set a higher minimum than their state.
• Jobs with tips can have a lower base rate in some states (not in California, Minnesota, Montana or Washington). Small employers and some teen jobs can differ too.
• New York doesn't change on January 1: still $17 in NYC, Long Island and Westchester, and $16 in the rest of the state.
• The federal minimum is still $7.25, same as in 2009.

What to do
Look at the first pay stub that includes January days and find the hourly rate. If it's the old number, ask payroll. If that doesn't fix it, your state labor department can help.

Know someone who's working New Year's Day? Send them the list before midnight.

Educational only, not financial or legal advice.
Sources: each state's labor department · governor.ny.gov · usa.gov · epi.org

#minimumwage #payday #newyear`;
cuadra('texto: 1.900 caracteres como mucho', TEXTO.length <= 1900, true);
ESTADOS.forEach(([n, , b]) => cuadra('la cifra del texto: ' + n, TEXTO.includes(`${n} $${b.toFixed(2)}\n`), true));

const pildoras = {
  'en-min-wage-jan': pildora3d({
    slug: 'en-min-wage-jan', cuenta: 'en', voz: VOZ_ELEVEN, T: { en: { titulo: 'Minimum wage goes up in 16 states on January 1, 2027: the full list', guion: GUION } },
    fijo: () => '<div class="hud i fmt">JANUARY 1</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'const SIN_TABLERO = 1;\n' + [PAQ, FAM, VIV, TAR, GEM, BIL, CHA].map(m => m.SCRIPT).join('\n') + '\n' + POSES + `\nconst EX = ${JSON.stringify(EX)};\nconst ` + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5], ['E6', E6]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, inicio: 0.42, pausas: { 0: { dur: 0.4 }, 1: { dur: 0.44 }, 2: { dur: 0.34 }, 3: { dur: 0.46 }, 4: { dur: 0.5 }, 5: { dur: 0.8 } }, sonidos: { escena: null }, cola: 1.25, corte2d: 'seco', sub: { max: 4, largo: 20, sinSuelta: true }, texto: { en: TEXTO } })
};
module.exports = { pildoras, GUION, PALABRAS };
