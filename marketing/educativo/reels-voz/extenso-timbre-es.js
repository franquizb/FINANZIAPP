// Formato extenso (≈33 s) · @finanziapp.es (España), en 3D (tres.js + _paquete3d.js + _familia3d.js + _cara3d.js + _cabalgata3d.js + _taco3d.js + _timbre3d.js). Sale el domingo 10-ene-2027, 12:15 de Madrid.
// es-gordo-menos-uno · «A un pueblo entero le tocó el Gordo. Menos a un vecino.» El timbre al que nadie llamaba. Guion, fuentes y portada: guiones/2027-01-es-gordo-menos-uno.md.
// HISTORIA REAL (Sodeto, Huesca, 22-12-2011). Al vecino NO se le dibuja ni se le nombra (ni a la amiga ni a la socia): solo su timbre. No se dice que vendiera la tierra. Nada que anime a comprar lotería.
// Voz ya grabada (VOZ_ELEVEN): no cambiar ni una coma de las frases.
//
// Fuentes (leídas el 26-dic-2026; copias en el taller):
// - The New York Times (1-2-2012), en el Honolulu Star-Advertiser: «All but one household in Sodeto held at least a piece of a winning ticket»; «He had been trying to sell some land without much success. The day after the lottery a neighbor called to say he
//   would buy it. The next day another neighbor called […] refused to get into a bidding war»; «the friend still had not paid. But [la socia] had saved the ticket for her anyway». https://www.staradvertiser.com/?p=304196
// - ABC News (2-4-2012): «The local housewives association had gone door-to-door selling them, but forgot to knock on his»; setenta casas. https://abcnews.go.com/blogs/entertainment/2012/04/only-man-left-out-of-towns-lotto-win-plans-documentary
// - 99% Invisible (2017): «Each six euro ticket the housewives had sold was worth 100,000 euros»; «everyone got at least 100,000 euros. Everyone, except one»; casas color arena y tejado rojo. https://99percentinvisible.org/episode/el-gordo/
// - Xataka (22-12-2026): número 58268, papeletas de 6 € (5 de lotería y 1 para las fiestas), él a unos 800 metros. https://www.xataka.com/magnet/pueblo-aragon-271-habitantes-donde-gordo-navidad-toco-a-todos-a-vecino
// - Código Civil, art. 1450 (la venta obliga a los dos desde que acuerdan cosa y precio, «aunque ni la una ni el otro se hayan entregado»), https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763 · Ley del IRPF, disposición adicional 33.ª.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), CAR = require('./_cara3d'), CAB = require('./_cabalgata3d'), TAC = require('./_taco3d'), TIM = require('./_timbre3d');

cuadra('sale el domingo 10/1/2027', new Date(Date.UTC(2027, 0, 10)).getUTCDay(), 0);
cuadra('5 € son un cuarto de décimo: 400.000 / 4', 400000 * 5 / 20, 100000);
cuadra('exento hoy en ese cuarto', 40000 * 5 / 20, 10000);
cuadra('Hacienda, hoy, por papeleta', (100000 - 10000) * 20 / 100, 18000);
cuadra('70 casas menos una', 70 - 1, 69);

const TEXTO = `Para el grupo del pueblo, por si alguna vez os dejáis a alguien. 🔔

Sodeto (Huesca), 22 de diciembre de 2011. El Gordo cae en el número que la asociación de amas de casa había vendido puerta a puerta, a 6 € la papeleta. Cada una valía 100.000 €. Solo se olvidaron de una puerta: la de un vecino que vivía a las afueras.

¿Qué hizo él? Cogió la cámara y se fue a la plaza a grabar la fiesta. Al día siguiente, un vecino quiso comprarle la tierra que no conseguía vender. Al otro, otro más. No quiso ponerlos a pujar: «Es un pueblo pequeño. No quieres malos rollos». Años después le preguntaron si le daba rabia: «No, nada».

Desde entonces ya no hace falta llamar a las puertas: la gente va a buscar las papeletas y se acaban en unos días.

Lo de «guárdamela», bien contado: la venta obliga a los dos desde que acordáis qué papeleta y a qué precio, aunque nadie haya pagado todavía (Código Civil, art. 1450). Un «ya te diré» no vale. Y mejor por escrito, en el grupo.

En 2011 los premios no pagaban impuestos. Hoy, de esa papeleta, Hacienda se llevaría 18.000 €: los primeros 10.000 € están exentos y el resto paga el 20 %.

Y sin engañarnos: la probabilidad de que un número gane el Gordo es de 1 entre 100.000.

Contenido educativo, no es asesoramiento legal ni financiero.

Fuentes: The New York Times (1-2-2012), ABC News (2-4-2012), 99% Invisible (2017), Xataka (22-12-2026) y BOE. Consultado el 26-12-2026.

#pueblos #gordodenavidad #historiasreales #finanzaspersonales #sabiasque`;

const GUION = [
  [0, 'A un *pueblo entero* §le tocó *el Gordo*. §Menos a *un vecino*.'],
  [1, '*Sodeto*, Huesca. §La asociación vendió las papeletas *puerta a puerta*… §y en la suya §se *olvidaron de llamar*. §A los demás, *{{100.000 euros|cien mil euros}}* §como poco.'],
  [2, 'Al día siguiente, §por fin, *lo llaman*. §Un vecino quiere *comprarle la tierra* §que no conseguía vender. §Y al otro día, *otro*.'],
  [3, '¿Y la que aún no había *pagado la suya*? §*Se la habían guardado*.'],
  [4, 'Porque si dices *“guárdamela”* §y te dicen *“hecho”*, §ya es *tuya*. §Aunque *la debas*.'],
  [5, 'Mándalo al *grupo del pueblo*. §Por si os habéis *dejado a alguien*.']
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
  // 0 · A todo el pueblo… menos aquí
  { html: () => '' },
  // 1 · Sodeto; puerta a puerta; la suya, no; cien mil euros
  { html: () => rt('amb p', 'SODETO <span class="am">(HUESCA), 2011</span>', 'top:1500px') + [67, 68, 69].map(n => rt('verde', `CASAS: <span class="ve">${n}</span>`, 'top:1500px')).join('') + rt('amb p', '1 PAPELETA DE <span class="am">6 €</span> =', 'top:1206px'),
    anim: function (s, e, el) { const q = T1(e), r = el.querySelectorAll('.rt'); ver(r[0], s, 0.14, q.tA - 0.04); ver(r[1], s, q.d1, q.d2 - 0.01); ver(r[2], s, q.d2, q.d3 - 0.01); ver(r[3], s, q.d3, q.tC - 0.02); ver(r[4], s, q.tV + 0.16); } },
  // 2 · Por fin; ¿vendes la tierra?; ¡yo también!
  { html: () => bo('', '¿VENDES LA TIERRA?', 'left:55%;top:560px;font-size:66px;--c:82%') + bo('yo', '¡YO TAMBIÉN!', 'left:35%;top:560px;font-size:72px;--c:24%'),
    anim: function (s, e, el) { const q = T2(e), b = el.querySelectorAll('.bo'); ver(b[0], s, q.tV + 0.12, q.tT - 0.03); ver(b[1], s, q.tE + 0.02, q.tS + 0.42); } },
  // 3 · La papeleta guardada (sin rótulos: manda el cajón)
  { html: () => '' },
  // 4 · Guárdamela, hecho: ya es tuya
  { html: () => nota('Código Civil, art. 1450', 'top:1566px'), anim: function (s, e, el) { const q = T4(e); ver(el.querySelector('.nota'), s, q.tS + 0.12); } },
  // 5 · La lista del pueblo y el EJEM
  { html: () => bo('', '¡EJEM!', 'left:26%;top:1330px;font-size:84px;--c:80%'), anim: function (s, e, el) { const q = T5(e); ver(el.querySelector('.bo'), s, q.tE, q.tG - 0.04); } }
];

// ——— instantes de cada escena: los usan la animación (en la página) y los sonidos (aquí) ———
const TIEMPOS = `
const X3 = 0.95;   // cola de la escena 3 dentro de la 4: el silencio del cajón (la voz espera)
const T0 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { tD: 0.3, tB: 0.42, tB2: 0.66, tF: M[1] - 0.06, tM: R[2].ini + 0.06 }; };
const T1 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { tA: M[0] - 0.08, d1: 2.02, d2: 2.8, d3: 3.58, tC: M[1] - 0.07, tL: M[2] + 0.08, tG: M[2] + 0.42, tO: M[2] + 0.98, tV: M[3] - 0.07, tN: R[3].ini - 0.02 }; };
const T2 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { t1: R[0].ini - 0.25, tD: R[0].ini + 0.16, tV: M[1] - 0.05, tT: M[2] - 0.07, tP: M[2] + 0.62, tO: M[3] - 0.07, t2: M[3] + 0.16, t3: M[3] + 0.48, tE: R[2].ini - 0.12, tS: R[2].ini + 0.3 }; };
const T3 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { tA: M[0] - 0.62, tO: M[0] + 0.16, tM: M[0] + 0.42, tL: M[0] + 0.72, tG: M[0] + 1.12, tN: M[0] + 1.18 }; };
const T4 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { t1: R[0].ini - 0.05, t2: M[0] - 0.02, t3: R[1].ini + 0.16, tS: R[2].ini - 0.02, tP: M[2] - 0.04, tL: M[2] + 0.22 }; };
const T5 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, f = e.seg[0].ini + e.seg[0].dur; return { D, c1: 0.26, c2: 0.56, c3: 0.86, tA: M[0] - 0.1, tE: R[1].ini + 0.05, tG: f + 0.12, tF: D - 1.75 }; };
`;
const TI = new Function(TIEMPOS + 'return { X3, T0, T1, T2, T3, T4, T5 };')();

// ——— ayudas de la página ———
const POSES = `
const LIENZO = document.getElementById('c3d'), borra = (h, v) => { const a = Math.round(h || 0), b = Math.round(v || 0), f = document.getElementById('bar-f'); if (a < 2 && b < 2) { if (LIENZO.style.filter) LIENZO.style.filter = ''; return; } f.setAttribute('stdDeviation', a + ' ' + b); LIENZO.style.filter = 'url(#bar)'; };
const pico = (s, t0, d) => Math.max(0, 1 - Math.abs(s - t0) / d), une = Object.assign, mix = (a, b, u) => { const m = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k], y = b[k]; m[k] = Array.isArray(x) && Array.isArray(y) ? mezcla(x, y, u) : typeof x === 'number' || typeof y === 'number' ? lerp(x == null ? (W3.K.DEF[k] || 0) : x, y == null ? (W3.K.DEF[k] || 0) : y, u) : u < 0.5 ? x : y; } return m; };
const AMAR = [W3.X.pulido(0xffb300, { roughness: 0.3, envMapIntensity: 0.4, emissive: 0xd98400, emissiveIntensity: 0.62 })], ROJV = [W3.X.pulido(0xff4a3a, { roughness: 0.3, envMapIntensity: 0.4, emissive: 0xd81a10, emissiveIntensity: 0.62 })], VERDV = [W3.X.pulido(0x22c964, { roughness: 0.3, envMapIntensity: 0.4, emissive: 0x0f9a48, emissiveIntensity: 0.62 })], OROF = [W3.X.pulido(0xffa41a, { roughness: 0.24, envMapIntensity: 0.7, emissive: 0xd07800, emissiveIntensity: 0.6 })], TINTA = new W3.X.T.MeshBasicMaterial({ color: 0x1a1430 }), SOMB = new W3.X.T.MeshBasicMaterial({ color: 0x3a1a06, fog: false });
const MUDAS = new Set(), muda = (m) => { if (!MUDAS.has(m)) W3.S.traverse(o => { if (o.isMesh && o.material === m) { o.castShadow = false; MUDAS.add(m); } }); };
const golpeT = (k, txt, s, t0, o, w, n) => { if (s < t0 - 0.13) return; W3.X.cae(k, txt, s, t0, o); const N = n || 12; for (let i = 0; i < N; i++) { const a = i / N * 6.2832; W3.X.cae(k + 'o' + i, txt, s, t0, Object.assign({}, o, { px: o.px + w * Math.cos(a), py: o.py + w * Math.sin(a), d: o.d + 0.035, mat: TINTA })); } muda(TINTA); };
// el timbre: poses de cara
const BP = W3.TIM.PT, EN = (p) => une({ x: BP[0], y: BP[1], z: BP[2] }, p);
const ILU = { abre: 1.3, ojoG: 1.12, pup: 1.22, cejaA: 1.35, bw: 0.092, bu: 0.006, bd: 0.052, bt: 0.45, bl: 0.4, bc: 0.03, bigA: 0.26, hincha: 0.3, mx: 0.5, my: -0.15 }, CHASCO = { abre: 0.52, pup: 0.9, cejaA: -0.3, bw: 0.05, bu: 0.004, bd: 0.004, bc: -0.012, bigA: -0.36, mx: 0, my: 0.02 }, BESO = { abre: 0, cejaA: 1.1, bw: 0.024, bu: 0.017, bd: 0.017, lab: 2, bc: 0, hincha: 1, bigA: 0.12 }, GUSTO = { feliz: 1, bw: 0.115, bd: 0.075, bt: 0.4, bl: 0.5, bc: 0.03, cejaA: 1.2, rubor: 1.35, bigA: 0.4 }, HARTO = { abre: 0.5, enf: 0.25, cejaA: 0, cejaT: 0.5, bw: 0.05, bu: 0.004, bd: 0.004, bc: -0.014, bigA: -0.2 };
// el fotograma 0 (y el último): s0 = 0 es el principio
const CAM0 = [[0.05, 1.64, 2.78], [0, 1.17, 0.1]], PUE = { x: 0, z: -8.2, esc: 1 }, IGLE = { x: -1.02, z: -11.4, esc: 1.15 };
const PLAZA = (s, t, B, f) => { B.campo('dia'); B.pueblo(une({ f }, PUE)); B.poste(); };
const DEDO0 = (s0) => { const u = Math.min(0.3, s0) / 0.3, k = 0.022 * Math.sin(s0 * 17) * (1 - Math.max(0, u)); return [lerp(0.5, 0.41, u), 1.1 + k, lerp(0.74, 0.66, u)]; };
const APUNTA = { di: [-0.93, 0.1, -0.34], pi: [0, -1, -0.25], fi: [0.75, 0, 0.95, 0.95] };
`;

// 0 · Gancho: 0,00 un dedo se acerca al timbre, que no cabe en sí de ilusión · 0,30 pasa de largo · 0,42 el pueblo revienta: LE TOCÓ EL GORDO A TODO EL PUEBLO · 1,75 la flecha: MENOS AQUÍ · 2,3 mira a cámara y pasa la bola de paja
const E0 = function (t, s, e, W, X, F, K, Q, C, B) {
  const { tD, tB, tB2, tF, tM } = T0(e), D = e.fin - e.ini - 0.3, fi = s > tB, a = s - tB, ca = 1 - tramo(s, tF + 0.1, tF + 0.7) * 0.55;
  PLAZA(s, t, B, (i) => { if (!fi) return null; const r = a * 8.6 - (i % 7) * 0.5; if (r < 0) return null; const h = Math.abs(Math.sin(r)) * ca, k = 0.75 + 0.5 * ((i * 37) % 10) / 10; return { y: 0.34 * h * k, sy: 1 + (0.2 * h - 0.1) * ca, rz: 0.07 * Math.sin(r * 0.5 + i) * ca }; });
  B.iglesia(une({ camp: fi ? 0.75 * Math.sin(a * 11) : 0, cig: fi ? Math.abs(Math.sin(a * 13)) : 0, y: fi ? 0.12 * Math.abs(Math.sin(a * 8.6)) : 0 }, IGLE));
  camara(W, via(s, [[0, CAM0[0], CAM0[1]], [tD, [0.05, 1.63, 2.7], [0.01, 1.17, 0.1], 'r'], [tB + 0.2, [0.03, 2.02, 3.62], [0, 1.27, 0], 'g'], [tF, [0.02, 2.0, 3.48], [0, 1.26, 0], 'r'], [tF + 0.2, [0.0, 1.9, 3.2], [0, 1.24, 0], 'g'], [D + 0.3, [0.0, 1.86, 2.98], [0, 1.22, 0], 'r']]), sacude(s, [[tB, 0.07], [tB2, 0.04], [tF + 0.1, 0.05]]));
  // la cara: ilusión, chasco, «¿y a mí?» y la mirada a cámara
  const pasa = tramo(s, tD, tD + 0.26), mir = s < tD ? {} : s < tB + 0.1 ? { mx: lerp(0.5, -1, pasa), my: 0.15, bw: 0.06, bd: 0.03 } : s < tF + 0.055 ? { mx: 0.9 * Math.sin(a * 7.5), my: 0.55, abre: 1.3, bw: 0.05, bu: 0.012, bd: 0.034, bt: 0, bl: 0.3, cejaA: 1.5, cejaT: -0.3, bigA: 0.05, hincha: 0 } : s < tM - 0.02 ? { mx: 0, my: 0.95, abre: 1.2, bw: 0.04, bd: 0.02, bt: 0, bl: 0, cejaA: 1.2, cejaT: -0.4, bigA: -0.1, hincha: 0 } : null, sb = Math.exp(-Math.max(0, a) * 6) * Math.sin(Math.max(0, a) * 38);
  B.timbre(EN(mir ? une({}, ILU, mir, { t, pelo: fi ? Math.max(0, 1 - a * 2.2) : 0, lado: 0.05 * sb, aplasta: 1 + 0.05 * sb }) : une({}, CHASCO, { t, abre: CHASCO.abre * K.parpadea(s - tM - 0.34, 0) })));
  // el dedo que pasa de largo
  if (s < tD + 0.26) { const u = tramo(s, tD, tD + 0.24), P = s < tD ? DEDO0(s) : mezcla(DEDO0(tD), [-1.5, 1.5, 1.25], u * u * (3 - 2 * u)), S0 = mezcla([P[0] + 0.85, P[1] - 0.42, P[2] + 0.8], [-0.95, 0.9, 2.5], suave(tramo(s, tD, tD + 0.2))); C.manos(0, S0, P, APUNTA); }
  if (fi) { [[-1.5, -5.7, 0.5, 0], [1.62, -5.5, 2.75, 1]].forEach(([x, z, ry, i]) => { const h = Math.abs(Math.sin(a * 9 + i * 1.3)) * ca; B.tractor(i, { x, z, ry, esc: 0.92, bota: 0.13 * h, rz2: 0.05 * Math.sin(a * 18 + i), rueda: a * 0.3 }); [0, 0.45, 0.9, 1.35].forEach(q => F.humo(s, tB + 0.1 + q + 0.2 * i, [x + 0.2, 1.1, z + 0.2], 0.4, 7)); });
    F.confeti(s, tB, [-1.15, 0.5, -4.4], 1.5, 62, 2.6); F.confeti(s, tB + 0.04, [1.15, 0.5, -4.4], 1.5, 62, 2.6);
    [['¡DING!', '#d8202f', -0.64, 1.92, 0.04], ['¡DONG!', '#1f7fd0', 0.66, 1.94, 0.24], ['¡PIII!', '#e07a00', 0.68, 1.7, 0.5], ['¡DONG!', '#1f7fd0', -0.66, 1.72, 0.72], ['¡DING!', '#d8202f', 0.64, 1.9, 0.92]].forEach(([w, c, x, y, q], i) => { const z = s - tB - q; if (z < 0 || z > 0.44) return; Q.suelta(w, c, { x: x * (1 - 0.0 * i), y: y + 0.18 * z, z: -0.9, esc: 0.62 * rebote(Math.min(1, z / 0.13)), rz: (x < 0 ? 0.16 : -0.16) + 0.05 * Math.sin(z * 50), op: 1 - tramo(z, 0.32, 0.44) }); }); }
  if (s < tF + 0.02) { golpeT('q1', 'LE  TOCÓ  EL  GORDO', s, tB, { px: 540, py: 1362, d: 1.5, alto: 118, max: 985, rz: 0.012, mat: AMAR[0] }, 10, 12); golpeT('q2', 'A  TODO  EL  PUEBLO', s, tB2, { px: 540, py: 1484, d: 1.48, alto: 118, max: 985, rz: 0.012, mat: AMAR[0] }, 10, 12); }
  else { const u = tramo(s, tF, tF + 0.16), h = s - tF - 0.16; B.flecha({ x: 0, y: lerp(3.0, 1.72, u * u) + (h > 0 ? 0.075 * Math.abs(Math.sin(h * 9)) : 0), z: 0.3, esc: 0.6, ry: 0.25 * Math.sin(s * 5) }); golpeT('q3', 'MENOS  AQUÍ', s, tF + 0.16, { px: 540, py: 1452, d: 1.45, alto: 172, max: 940, rz: 0.012, mat: ROJV[0] }, 12, 12); }
  B.bolaPaja(s, tM - 0.02, { x0: -1.05, x1: 1.15, y: 0.7, z: 0.66, d: 0.98, esc: 0.8 });
};

// 1 · Sodeto desde el aire · puerta a puerta: 67, 68, 69 · el timbre se prepara… y la señora da la lista por terminada · 100.000 € por papeleta
const E1 = function (t, s, e, W, X, F, K, Q, C, B) {
  const { tA, d1, d2, d3, tC, tL, tG, tO, tV, tN } = T1(e), D = e.fin - e.ini - 0.3; borra(95 * Math.max(pico(s, tA, 0.05), pico(s, tC, 0.05), pico(s, tV, 0.05)), 0);
  if (s < tA) {   // ——— la maqueta del pueblo
    B.campo('dia'); X.sombra(6.5, 0, 0.5, 0); B.pueblo({ x: 0, z: 0, esc: 1 }); B.iglesia({ x: -0.1, z: -3.0, esc: 1.12, camp: 0.3 * Math.sin(s * 5), cig: Math.max(0, Math.sin(s * 9)) }); B.casita({ x: 1.2, z: 3.5, ry: -0.35, esc: 0.62 }); camara(W, via(s, [[0, [3.6, 8.2, 12.2], [0.3, 0.2, 0.7]], [tA, [2.6, 6.4, 10.4], [0.35, 0.35, 0.6], 'r']])); return;
  }
  if (s < tC) {   // ——— puerta a puerta
    X.luz({ hemi: 0.9, sol: 1.4, solC: 0xffefd0, contra: 0.4, fondo: 0x9fd4ee, suelo: 0xcfae72 }); W.niebla(20, 60); X.sombra(3.4, 0, 1.0, 0.6); const L = [d1, d2, d3], SU = L.map(h => (s >= h ? Math.exp(-(s - h) * 5) : 0)), AB = L.map(h => rebote(tramo(s, h + 0.1, h + 0.34))), xi = (i) => B.PX[i] + 1.06;
    let x, y = 0, i = s < d1 + 0.42 ? 0 : s < d2 + 0.42 ? 1 : 2; const v = i === 0 ? tramo(s, tA, d1 - 0.12) : tramo(s, L[i - 1] + 0.42, L[i] - 0.14), x0 = i === 0 ? xi(0) + 0.5 : xi(i - 1); x = lerp(x0, xi(i), suave(v)); y = 0.2 * Math.abs(Math.sin(v * PI * 2)) * (v < 1 ? 1 : 0); const ll = suave(tramo(s, L[i] - 0.24, L[i] - 0.03)) * (1 - suave(tramo(s, L[i] + 0.26, L[i] + 0.42)));
    B.calle({ t, suena: SU, abre: AB, feliz: L.map(h => s > h) }); const bx = B.PX[i] + 0.6;
    B.senora({ x, y, z: 0.56, ry: v < 1 && i > 0 ? 0.75 : -0.42, lado: v < 1 ? 0.06 * Math.sin(v * PI * 4) : 0, bw: 0.25, bd: 0.09, bt: 0.55, bl: 0.3, bc: 0.08, abre: K.parpadea(s, 0.4), mx: ll > 0.3 ? -0.5 : 0.2, cab: [0, ll > 0.3 ? -0.2 : 0.1, 0.05 * Math.sin(s * 9)], mundo: 1, md: mezcla([x - 0.42, 0.62 + y, 0.8], [bx + 0.1, 1.08, 0.26], ll), dd: ll > 0.2 ? [-0.5, 0.62, -0.5] : [-0.1, -1, 0.2], pd: ll > 0.2 ? [0.2, -0.4, -1] : [1, 0, 0], fd: ll > 0.2 ? [0.7, 0, 0.9, 0.9] : 0.4, mi: [x + 0.36, 0.5 + y, 0.82], di: [0, -0.4, 1], pi: [-1, 0, 0], fi: 0.9, Ld: 0.8, ceP: [0.36, 0.3, 0.28] });
    L.forEach((h, j) => { const z = s - h - 0.12; if (z < 0 || z > 0.42) return; const u = z / 0.42; B.papeleta({ x: lerp(B.PX[j] + 1.2, B.PX[j] - 0.12, u), y: 0.7 + 0.75 * Math.sin(PI * u) + 0.1 * u, z: lerp(1.05, 0.0, u), rz: 1.2 * (1 - u), ry: 0.5 * Math.sin(z * 14), esc: 0.52 * (1 - 0.35 * u), feliz: 1, bw: 0.08, bd: 0.04 }); });
    L.forEach((h, j) => { [['¡DING,', '#d8202f', 0, -0.3], ['DONG!', '#1f6fc4', 0.17, 0.26]].forEach(([w, c, q, dx]) => { const z = s - h - q; if (z < 0 || z > 0.46) return; Q.suelta(w, c, { x: B.PX[j] + 0.6 + dx, y: 1.9 - 0.05 * (q ? 0 : 1) + 0.12 * z, z: 0.5, esc: 0.5 * rebote(Math.min(1, z / 0.12)), rz: 0.1 - 0.2 * (q ? 1 : 0), op: 1 - tramo(z, 0.34, 0.46) }); }); F.chispas(s, h, [B.PX[j] + 0.6, 1.16, 0.2], 0.4, 8); });
    const cx = via(s, [[tA, [-1.5, 0, 0], [0, 0, 0]], [d1 + 0.3, [-1.3, 0, 0], [0, 0, 0], 'r'], [d2 - 0.05, [0.4, 0, 0], [0, 0, 0]], [d2 + 0.3, [0.46, 0, 0], [0, 0, 0], 'r'], [d3 - 0.05, [2.12, 0, 0], [0, 0, 0]], [tC, [2.24, 0, 0], [0, 0, 0], 'r']])[0][0]; W.camara(cx, 1.5, 4.25, cx, 1.16, 0); return;
  }
  if (s < tV) {   // ——— el timbre se prepara y la señora se da la vuelta
    B.campo('tarde'); B.poste(); const lle = tramo(s, tC - 0.1, tL - 0.32), da = suave(tramo(s, tG - 0.12, tG + 0.14)), va = tramo(s, tG + 0.1, tV + 0.1), sx = -1.02 + 0.25 * va, sz = lerp(-4.4, -2.5, lle) - 3.4 * va * va, bo_ = (lle < 1 || va > 0) ? 0.07 * Math.abs(Math.sin(s * 15)) : 0, ll = s > tL - 0.05 && s < tG;
    B.senora({ x: sx, y: bo_, z: sz, ry: lerp(0.18, 2.95, da), lado: bo_ ? 0.05 * Math.sin(s * 15) : 0, feliz: ll ? 1 : 0, bw: 0.25, bd: ll ? 0.12 : 0.04, bt: 0.5, bl: 0.3, bc: 0.08, cab: [ll ? -0.12 : 0.22, 0, 0], mundo: 1, mi: ll ? [sx + 0.38, 1.42, sz + 0.3] : [sx + 0.26, 0.78 + bo_, sz + 0.45], di: ll ? [0.2, 1, 0.1] : [-0.6, 0.5, 0.4], pi: ll ? [0, 0, 1] : [0, 0, -1], fi: ll ? 0 : 0.6, md: [sx - 0.36, 0.5 + bo_, sz + 0.2], dd: [0, -1, 0.3], pd: [1, 0, 0], fd: 0.8 }); if (da < 0.5) B.lista({ x: sx + 0.2, y: 0.86 + bo_, z: sz + 0.52, rx: -0.35, ry: -0.2, esc: 0.27, n: 3 });
    if (s > tL && s < tG + 0.34) Q.suelta('¡LISTO!', '#0f8f86', { x: -0.86, y: 1.9, z: -2.0, esc: 0.78 * rebote(tramo(s, tL, tL + 0.12)), rz: 0.1, op: 1 - tramo(s, tG + 0.2, tG + 0.34) });
    const pei = tramo(s, tC, tC + 0.1) * (1 - tramo(s, tL - 0.32, tL - 0.2)), ce = suave(tramo(s, tL - 0.3, tL - 0.1)), ab = tramo(s, tO, tO + 0.1), des = suave(tramo(s, tO + 0.16, tO + 0.4)), mz = 0.03 * Math.sin(s * 26);
    const P0 = une({}, ILU, { mx: -0.85, my: 0, bd: 0.02, hincha: 0.2, mi: [0.36 + mz, -0.2 + 0.02 * Math.cos(s * 26), 0.24], di: [-0.95, 0.3, 0.05], pi: [0, 0, -1], fi: [0.3, 0.1, 0.85, 0.9], ci: [1, -0.4, 0.3], md: [-0.44, -0.4, 0.12], Lb: 0.42 }), P1 = une({}, BESO, { mi: [0.46, -0.4, 0.12], di: [0.15, -1, 0.2], pi: [-1, 0, 0], fi: 0.5, ci: [1, 0.1, 0], md: [-0.44, -0.4, 0.12], Lb: 0.42 });
    B.timbre(EN(une({ t }, ab > 0 ? (des > 0.3 ? une({}, CHASCO, { mx: -0.6 * (1 - tramo(s, tO + 0.4, tO + 0.5)), hincha: 0.9 * (1 - des), cejaT: -0.5, lado: 0.02 * Math.sin(s * 40) * (1 - des) }) : une({}, BESO, { abre: 0.9 * ab, guina: 1, mx: -0.7 })) : ce > 0.4 ? une({}, P1, { hincha: ce, aplasta: 1 + 0.012 * Math.sin(s * 9) }) : P0, pei > 0.5 ? { pelo: 0.12 * Math.abs(Math.sin(s * 13)) } : {})));
    camara(W, via(s, [[tC, [-0.28, 1.56, 3.2], [-0.26, 1.2, 0]], [tO, [-0.27, 1.52, 2.96], [-0.24, 1.2, 0], 'r'], [tV, [-0.16, 1.5, 2.6], [-0.12, 1.2, 0], 'g']])); return;
  }
  // ——— a los demás, cien mil euros como poco
  const a = s - tV; B.campo('dia'); X.sombra(5.5, 0, 0.5, 0); B.pueblo({ x: 0, z: 0, esc: 1, f: (i) => { const r = a * 7.6 - (i % 5) * 0.45, h = r > 0 ? Math.abs(Math.sin(r)) : 0; return { y: 0.16 * h, sy: 1 + 0.14 * h - 0.06, rz: 0.04 * Math.sin(r + i) }; } }); B.iglesia({ x: -0.1, z: -3.0, esc: 1.12, camp: 0.7 * Math.sin(s * 11), cig: Math.abs(Math.sin(s * 12)) });
  camara(W, via(s, [[tV, [0.2, 3.3, 8.4], [0, 1.25, 0]], [tN, [0.08, 3.0, 7.7], [0, 1.2, 0], 'g'], [D + 0.3, [0, 2.9, 7.3], [0, 1.18, 0], 'r']]), sacude(s, [[tN, 0.08]]));
  [[-1.1, 0.9], [1.6, 0.95], [-2.3, 0.9]].forEach(([x, y], i) => { F.billetes(s, tV + 0.05 + 0.12 * i, [x, y, 0.1], 0.72, 10, 2.6); });
  for (let i = 0; i < 64; i++) { const v = 1.7 + 1.3 * K.rd(i, 2), y0 = 5.2 - ((a * v + 5 * K.rd(i, 3)) % 5.2), x = (K.rd(i, 1) - 0.5) * 4.6, z = 1.2 + 2.0 * K.rd(i, 4); if (a > 0.05) X.moneda(x, y0, z, 1.3 + s * 5 + i, s * 3 + i, 0, 0.62); }
  B.papeleta({ x: 0, y: 1.98 + 0.1 * Math.abs(Math.sin(s * 8)), z: 4.0, rx: -0.2, esc: 1.12 * rebote(tramo(s, tV + 0.02, tV + 0.24)), feliz: 1, bw: 0.11, bd: 0.07, bt: 0.4, bl: 0.4, t0: s * 9, ola: 1, dob: 0.18, rz: 0.07 * Math.sin(s * 8), cejaA: 1 });
  golpeT('n1', '100.000 €', s, tN, { px: 540, py: 1420, d: 1.55, alto: 190, max: 980, rz: 0.012, mat: AMAR[0] }, 13, 14);
};

// 2 · Amanece · ¡DING, DONG!: por fin · el dedo con boina: «¿VENDES LA TIERRA?» · la tierra se atusa el pelo · otro dedo: «¡YO TAMBIÉN!»
const E2 = function (t, s, e, W, X, F, K, Q, C, B) {
  const { t1, tD, tV, tT, tP, tO, t2, t3, tE, tS } = T2(e), D = e.fin - e.ini - 0.3; borra(95 * Math.max(pico(s, tT, 0.05), pico(s, tO, 0.05)), 0);
  if (s >= tT && s < tO) {   // ——— la tierra
    B.campo('dia'); const pe = suave(tramo(s, tP + 0.1, tP + 0.5)), a = s - tT, su = s < tP, on = 0.05 * Math.sin(s * 22) * (pe > 0 && pe < 1 ? 1 : 0);
    B.tierra(une({ x: -0.06, y: 0, z: 0, t, peina: pe, carR: 0.04 * Math.sin(s * 2) }, su ? { abre: 0.6, my: -0.3, mx: -0.2, cejaA: 0.2, cejaT: -0.6, bw: 0.06, bc: -0.018, md: [-0.2, 0.05, 0.62], dd: [0.6, 0.7, -0.2], pd: [0, 0, -1], fd: 0.8, aplasta: 1 + 0.02 * Math.sin(s * 5), rubor: 0.5 } : { abre: s < tP + 0.55 ? 1.25 : 1, feliz: s > tP + 0.72 ? 1 : 0, mx: 0.6, my: 0.5, cejaA: 1.3, bw: 0.1, bd: 0.045, bt: 0.5, bl: 0.3, bc: 0.04, mi: [0.47 + on, 0.74 + on, 0.16], md: [-0.47 - on, 0.74 + on, 0.16], di: [-0.6, 0.8, 0.1], dd: [0.6, 0.8, 0.1], pi: [-1, 0, 0], pd: [1, 0, 0], fi: 0.25, fd: 0.25, ci: [1, 0.2, 0], cd: [-1, 0.2, 0], aplasta: 1 + 0.04 * Math.sin((s - tP) * 20) * Math.exp(-(s - tP) * 4), lado: 0.03 * Math.sin(s * 9) }));
    const u = suave(tramo(s, tP - 0.2, tP + 0.06)); if (u > 0) { const P = [lerp(1.3, 0.56, u), 1.16 + 0.02 * Math.sin(s * 11), 0.42]; C.manos(1, [P[0] + 0.9, P[1] - 0.35, P[2] + 0.7], P, { di: [-1, -0.25, 0], pi: [0, -1, 0], fi: [0.75, 0, 0.95, 0.95] }); B.boina(0, { x: P[0] - 0.05, y: P[1] + 0.09, z: P[2] + 0.05, esc: 0.92, mx: -0.6, my: -0.5, abre: 1.1 }); }
    if (su) F.humo(s, tT + 0.18, [0.1, 0.2, 0.55], 0.22, 6, [0, -0.1]); if (s > tP) { F.chispas(s, tP + 0.12, [0, 0.9, 0.5], 0.6, 12); F.corazones(s, tP + 0.3, tP + 0.9, [0, 0.75, 0.5], 0.75, 7); }
    camara(W, via(s, [[tT, [0.05, 1.3, 2.9], [0, 0.86, 0]], [tP, [0.05, 1.28, 2.7], [0, 0.85, 0], 'r'], [tP + 0.2, [0.16, 1.32, 2.95], [0.1, 0.86, 0], 'g'], [tO, [0.16, 1.3, 2.8], [0.1, 0.86, 0], 'r']])); return;
  }
  // ——— el timbre, en su poste
  const dos = s >= tO; B.campo(dos ? 'dia' : 'alba'); B.poste(); B.casita({ x: 1.55, z: -2.0, ry: -0.35 }); if (!dos) { const h = lerp(-0.6, 5.2, sale(tramo(s, 0, 1.5))); X.halo({ x: -5.6, y: h + 1.2, z: -30, esc: 11, op: 0.4, color: 0xffb060 }); X.halo({ x: -5.6, y: h + 1.2, z: -29.5, esc: 4.6, op: 0.9, color: 0xffe0a0 }); }
  const L = dos ? [t2, t3] : [t1], ul = Math.max(...L.map(h => (s >= h ? h : -9))), z = s - ul, din = z < 0.62 ? Math.exp(-z * 2.4) : 0, vib = din * Math.sin(z * 75);
  if (!dos) {
    const cu = s > tD ? 0.62 * rebote(tramo(s, tD, tD + 0.3)) * (1 - suave(tramo(s, tV - 0.06, tV + 0.2))) + 0.1 * Math.exp(-(s - tD) * 3) * Math.sin((s - tD) * 14) : s < t1 ? 0.16 + 0.02 * Math.sin(s * 3) : 0, hab = s > tV;
    B.timbre(EN(une({ t, cuelga: cu, suena: din, hunde: s > t1 - 0.03 && s < t1 + 0.2 ? 1 : 0, lado: 0.05 * vib, x: BP[0] + 0.012 * vib }, s < t1 ? { abre: 0.0, bw: 0.03, bu: 0.004, bd: 0.012 + 0.01 * Math.sin(s * 6), bc: 0, cejaA: -0.2, bigA: -0.25, pelo: 0.25 } : s < t1 + 0.16 ? une({}, ILU, { abre: 1.3, ojoG: 1.2, pup: 0.6, pelo: 1, mx: 0, hincha: 0 }) : !hab ? GUSTO : une({}, ILU, { mx: 0.65, my: 0.05, hincha: 0, bd: 0.03 + 0.012 * Math.sin(s * 14) }))));
    if (s < t1) for (let i = 0; i < 3; i++) { const u = (s * 0.8 + i / 3) % 1; Q.suelta('Z', '#5b6fb0', { x: 0.42 + 0.22 * u, y: 1.55 + 0.5 * u, z: 0.4, esc: 0.34 + 0.24 * u, rz: 0.2 * Math.sin(u * 7), op: Math.sin(PI * u) }); }
    const u1 = suave(tramo(s, t1 - 0.62, t1 - 0.02)), re = suave(tramo(s, t1 + 0.14, t1 + 0.46)), ent = suave(tramo(s, tV - 0.06, tV + 0.18)); let P = mezcla([1.3, 0.95, 1.1], [0.41, 1.1, 0.62], u1), O = APUNTA; if (re > 0) P = mezcla(P, [1.35, 1.2, 0.9], re); if (ent > 0) { P = mezcla([1.35, 1.2, 0.9], [0.62, 1.02 + 0.016 * Math.sin(s * 12), 0.5], ent); O = { di: [-1, 0.06, -0.1], pi: [0, -1, 0], fi: [0.75, 0, 0.95, 0.95] }; } C.manos(1, [P[0] + 0.9, P[1] - 0.4, P[2] + 0.75], P, O); if (ent > 0) B.boina(0, { x: P[0] - 0.04, y: P[1] + 0.09, z: P[2] + 0.05, esc: 0.95, mx: -0.7, my: 0.1, abre: 1.05 * K.parpadea(s, 1.1) });
    if (s > tD && s < tV + 0.1) F.corazones(s, tD, tV - 0.55, [0, 1.35, 0.5], 0.9, 8); camara(W, via(s, [[0, [0.12, 1.62, 3.3], [0.05, 1.26, 0]], [t1 - 0.05, [0.06, 1.56, 2.7], [0.02, 1.2, 0], 'r'], [t1 + 0.1, [0.04, 1.6, 2.95], [0.02, 1.2, 0], 'g'], [tV - 0.05, [0.06, 1.58, 2.9], [0.04, 1.18, 0], 'r'], [tV + 0.2, [0.2, 1.56, 3.05], [0.2, 1.2, 0], 'g'], [tT, [0.2, 1.54, 2.85], [0.21, 1.2, 0], 'r']]), sacude(s, [[t1, 0.06], [t1 + 0.22, 0.04]]));
    if (s < tV - 0.02) { golpeT('d1', '¡DING,', s, t1, { px: 330, py: 1424, d: 1.5, alto: 150, max: 460, rz: 0.06, mat: ROJV[0] }, 11, 12); golpeT('d2', 'DONG!', s, t1 + 0.22, { px: 760, py: 1470, d: 1.48, alto: 150, max: 460, rz: -0.05, mat: AMAR[0] }, 11, 12); }
    return;
  }
  // al otro día, otro
  const ro = Math.min(1, tramo(s, t2, t2 + 0.1) * 0.4 + tramo(s, t3, t3 + 0.1) * 0.35 + tramo(s, tE, tE + 0.15) * 0.25), emp = suave(tramo(s, tE - 0.08, tE + 0.16)), ti = rebote(tramo(s, tS, tS + 0.16)), chi = s > tS + 0.12;
  B.timbre(EN(une({ t, suena: din, hunde: L.some(h => s > h - 0.03 && s < h + 0.12) ? 1 : 0, roja: ro, tirita: ti, lado: 0.05 * vib + (s > tE && !chi ? 0.05 * Math.sin(s * 30) : 0), x: BP[0] + 0.012 * vib }, s < t2 ? une({}, ILU, { mx: 0.6, hincha: 0 }) : chi ? une({}, HARTO, { mx: 0, mi: [0.045, -0.455, 0.25], di: [-0.06, 1, 0], pi: [0, 0, -1], fi: [0.7, 0, 0.95, 0.95], ci: [1, -0.5, 0.3], bw: 0.03, bu: 0.014, bd: 0.014 }) : s < tE ? une({}, GUSTO, { rubor: 1, prieto: s > t3 ? 1 : 0, feliz: s > t3 ? 0 : 1 }) : { prieto: 1, bw: 0.09, bd: 0.05, bb: 0.3, bt: 0.4, cejaT: -0.5, cejaA: 0.8, bigA: 0.1, pelo: 0.6 })));
  { const pu = L.reduce((a, h) => Math.max(a, 1 - Math.abs(s - h) / 0.15), 0), P = mezcla([0.5 - 0.09 * Math.max(0, pu), 1.08, 0.68], [1.5, 1.3, 0.9], emp); C.manos(1, [P[0] + 0.9, P[1] - 0.4, P[2] + 0.75], P, une({}, APUNTA, emp > 0 ? { fi: 0.1, di: [-0.4, 0.8, 0.2] } : {})); B.boina(0, { x: P[0] + 0.02, y: P[1] + 0.09, z: P[2] + 0.08, esc: 0.9, mx: emp > 0 ? -0.9 : -0.7, abre: emp > 0 ? 1.3 : 0.9, rz: -0.6 * emp }); }
  if (s > tE - 0.3) { const u = suave(tramo(s, tE - 0.3, tE)), sal = suave(tramo(s, tS + 0.1, tS + 0.42)), P = mezcla(mezcla([-1.5, 0.9, 1.0], [-0.42 + 0.1 * emp, 1.05, 0.7], u), [-1.5, 1.0, 1.0], sal); C.manos(2, [P[0] - 0.9, P[1] - 0.4, P[2] + 0.75], P, { di: [0.93, 0.12, -0.34], pi: [0, -1, -0.25], fi: [0.75, 0, 0.95, 0.95] }); B.boina(1, { x: P[0] - 0.02, y: P[1] + 0.09, z: P[2] + 0.08, esc: 0.9, mx: 0.7, abre: 1.1 }); }
  F.golpe(0, s, tE, [0.46, 1.2, 0.8], 0.22); if (s > tS) F.chispas(s, tS, [0, 1.14, 0.6], 0.3, 8); if (chi) Q.suelta('SHHH', '#3b4a86', { x: 0.2, y: 0.8, z: 0.6, esc: 0.42 * rebote(tramo(s, tS + 0.12, tS + 0.26)), rz: -0.12, op: 1 });
  camara(W, via(s, [[tO, [0.2, 1.58, 3.05], [0.18, 1.18, 0]], [tE - 0.25, [0.18, 1.56, 2.9], [0.16, 1.18, 0], 'r'], [tE + 0.1, [0.0, 1.58, 2.9], [0.0, 1.18, 0], 'g'], [tS, [0.0, 1.55, 2.7], [0.0, 1.18, 0], 'r'], [D + 0.3, [0.0, 1.5, 2.35], [0.0, 1.18, 0], 'r']]), sacude(s, [[t2, 0.03], [t3, 0.03], [tE, 0.05]]));
};

// 3 · La papeleta guardada: el papelito de la deuda en la puerta del cajón… y dentro, arropada, «GUARDADA». Dos manos, una lágrima, la cifra. Y silencio
const CAJON = function (t, s, e, W, X, F, K, Q, C, B) {
  const { tA, tO, tM, tL, tN, tG } = T3(e), D = e.fin - e.ini - 0.3 + X3, ab = s < tA ? 0 : 1 - Math.pow(1 - tramo(s, tA, tA + 0.78), 2.4), z = 0.04 + B.COC.D2 * 0.98 * ab, tb = s > tM ? 0.0055 * Math.sin(s * 43) * (1 - 0.6 * tramo(s, tG + 0.2, D)) : 0, al = suave(tramo(s, tL, tL + 0.62));
  B.cocina({ abre: ab, luz: ab * (0.82 + 0.18 * suave(tramo(s, tO, tG))) });
  camara(W, via(s, [[0, [0.2, 1.22, 1.72], [0.17, 0.95, 0]], [tA, [0.12, 1.3, 1.95], [0.1, 0.94, 0], 'r'], [tA + 0.72, [0.0, 2.36, 1.92], [0.0, 0.87, 0.52], 's'], [tL, [0.0, 2.34, 1.86], [0.0, 0.89, 0.5], 'r'], [tN + 0.3, [0.0, 2.32, 1.98], [0.0, 1.04, 0.52], 's'], [D, [0.0, 2.26, 1.88], [0.0, 1.05, 0.52], 'r']]));
  // el papelito, pegado por fuera
  const eno = s < 0.9 ? 0 : 1; const ca = tramo(s, tA + 0.06, tA + 0.5); if (ca < 1) B.papelito({ x: 0.27 + 0.25 * ca, y: 0.94 - 1.1 * ca * ca, z: z + 0.09 + 0.25 * ca, rx: 0.9 * ca, rz: 0.05 + 0.02 * Math.sin(s * 3) - 0.8 * ca, esc: 0.86, abre: K.parpadea(s, 0.6), mx: eno ? 0 : -0.5, my: 0, cejaT: 0.7, bw: 0.045, bc: -0.014, aplasta: 1 + 0.05 * Math.sin((s - 0.95) * 24) * (s > 0.95 ? Math.exp(-(s - 0.95) * 5) : 0) });
  if (ab < 0.05) return;
  // ella: duerme, abre los ojos y sonríe
  const P = [tb, lerp(0.94, 1.2, al), lerp(z - 0.68, z - 0.5, al)], rx = lerp(-0.98, -0.74, al), ojos = suave(tramo(s, tO, tO + 0.3)), llo = s > tG + 0.02; B.papeleta({ x: P[0], y: P[1] + tb * 0.6, z: P[2], rx, rz: tb * 1.6, esc: 0.66, abre: ojos * 0.96 * (s > tO + 0.5 ? K.parpadea(s - tO, 0.9) : 1), my: lerp(0.3, 0.75, al), pup: 1.25, ojoG: 1 + 0.08 * ojos, cejaA: 0.3 + 0.7 * ojos, cejaT: -0.35 * ojos, bw: lerp(0.03, 0.075, ojos), bc: lerp(0.008, 0.034, ojos), bd: 0.004 + 0.012 * al, bu: 0.004, rubor: 0.55 + 0.45 * ojos, dob: 0.12 * al, feliz: llo && s > tG + 0.24 ? 1 : 0 });
  // dos manos que tiemblan
  const m = suave(tramo(s, tM, tM + 0.4)); if (m > 0) [[0, 1], [1, -1]].forEach(([i, k]) => { const G = [P[0] + k * lerp(0.42, 0.335, m), P[1] - 0.13, P[2] + 0.13], H = mezcla([k * 0.95, 0.8, 1.5], G, m); B.manosG(i, [k * 1.05, 0.55, 1.75], [H[0], H[1] + tb * (k > 0 ? 1.4 : -1.2), H[2]], { di: [-k * 0.34, 0.86, -0.36], pi: [-k * 0.86, -0.1, -0.45], fi: [0.05, 0.2, 0.24, 0.3], codo: [k, -0.4, 0.2], Lb: 1.02 }); });
  B.motas(t, [0, 0.8, z - 0.5], 1.1, 60, ab); X.halo({ x: 0, y: 0.98, z: z - 0.62, esc: 1.7, op: 0.2 * ab, color: 0xffa030 });
  // la lágrima
  const T_ = [0.1, P[1] + 0.17, P[2] + 0.02]; if (s > tG - 0.42 && s < tG) { const u = tramo(s, tG - 0.42, tG); K.gota(K.AGU, lerp(0.16, T_[0], u), lerp(2.02, T_[1], u * u), lerp(1.42, T_[2], u), { esc: 1.9 }); } if (s >= tG && s < tG + 0.5) { const a = s - tG; for (let i = 0; i < 8; i++) { const an = i / 8 * 6.28, v = 0.34 + 0.12 * (i % 3); K.gota(K.AGU, T_[0] + v * a * Math.cos(an), T_[1] + 0.5 * a - 2.2 * a * a + 0.02, T_[2] + 0.04 + v * a * Math.sin(an) * 0.7, { esc: 0.75 * (1 - a / 0.5) }); } }
  // la cifra: no cae, amanece
  if (s > tN) { const v = sale(tramo(s, tN, tN + 0.5)), o = { px: 540, py: 556 - 5 * Math.sin(s * 2), d: 1.3, alto: 142, max: 820, rx: -0.08, ry: 0.05 * Math.sin(s * 1.7), mat: OROF[0], desde: [T_[0], T_[1], T_[2] + 0.1, 0.01], u: v }; X.cifra('g1', '100.000 €', o); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.2832; X.cifra('g1o' + i, '100.000 €', une({}, o, { px: o.px + 6.5 * Math.cos(a), py: o.py + 6.5 * Math.sin(a) + 2, d: 1.33, mat: SOMB })); } }
};
const E3 = function (t, s, e, W, X, F, K, Q, C, B) { CAJON(t, s, e, W, X, F, K, Q, C, B); };

// 4 · «GUÁRDAMELA» y «HECHO» se dan la mano: YA ES TUYA · la papeleta le saca la lengua al «ME DEBES 6 €»
const E4 = function (t, s, e, W, X, F, K, Q, C, B) {
  if (s < X3) return CAJON(t, ESC[4].ini - ESC[3].ini + s, ESC[3], W, X, F, K, Q, C, B);
  const { t1, t2, t3, tS, tP, tL } = T4(e), D = e.fin - e.ini - 0.3; borra(95 * pico(s, tP, 0.05), 0);
  if (s >= tP) {   // ——— aunque la debas
    C.plato('ciruela'); const le = rebote(tramo(s, tL, tL + 0.14)), a = s - tL, pp = 0.5 + 0.5 * Math.sin(a * 30); B.papeleta({ x: -0.05, y: 1.34 + 0.03 * Math.sin(s * 7), z: 0, esc: 1.12, lado: 0.1 * le + 0.03 * Math.sin(s * 9), incl: 0.05, leng: le * (0.85 + 0.25 * (a > 0 ? pp : 0)), lengR: 0.16 * Math.sin(a * 26), guina: le > 0.5 ? 1 : 0, mx: 0.8, my: -0.7, bw: 0.06, bd: 0.012 + 0.024 * le, bc: 0.03, cejaA: 1.1, ola: 1, t0: s * 10, dob: 0.16 });
    B.papelito({ x: 0.24, y: 0.62 - 0.03 * le, z: 0.2, esc: 1.0, rz: -0.06, abre: 1.15, ojoG: 1.08, pup: 0.7, mx: -0.6, my: 0.9, cejaA: 1.2, cejaT: -0.2 + 0.9 * tramo(s, tL + 0.3, tL + 0.42), bw: 0.036, bu: 0.006, bd: 0.02, bc: 0, aplasta: 1 - 0.06 * le * Math.sin(a * 22) * Math.exp(-Math.max(0, a) * 4), lado: 0.05 * Math.sin(s * 13) }); for (let i = 0; i < 6; i++) { const u = (a * 2.2 + i / 6) % 1; if (a > 0) K.gota(K.AGU, -0.03 + 0.12 * (i % 3 - 1) + 0.35 * u, 1.2 - 0.5 * u - 0.1 * u * u, 0.2 + 0.2 * u, { esc: 0.7 * (1 - u) }); }
    camara(W, via(s, [[tP, [0.06, 1.2, 2.75], [0.03, 1.1, 0]], [D + 0.3, [0.03, 1.18, 2.5], [0.02, 1.1, 0], 'r']])); return;
  }
  C.plato('azul'); const b1 = rebote(tramo(s, X3 + 0.02, X3 + 0.2)), b2 = rebote(tramo(s, X3 + 0.16, X3 + 0.36)), dice = s > t3 - 0.2, jun = suave(tramo(s, t3 - 0.3, t3)), ap = s > t3, sac = ap ? 0.07 * Math.sin((s - t3) * 26) * Math.exp(-(s - t3) * 2.6) : 0, h1 = s > t1 && s < t1 + 0.85 ? 0.05 * Math.sin((s - t1) * 26) * (1 - tramo(s, t1 + 0.5, t1 + 0.85)) : 0, h2 = s > t3 - 0.2 && s < t3 + 0.5 ? 0.06 * Math.sin((s - t3 + 0.2) * 26) * (1 - tramo(s, t3 + 0.1, t3 + 0.5)) : 0, sub = tramo(s, tS, tS + 0.2);
  const M1 = mezcla([0.6, 1.3, 0.35], [0.12, 1.2 + sac, 0.3], jun), M2 = mezcla([-0.44, 0.94, 0.32], [-0.17, 1.19 + sac, 0.26], jun);
  if (b1 > 0.02) B.boca2(0, { x: -0.03, y: 1.6, z: 0, esc: Math.max(0.02, b1), aplasta: 1 + h1, lado: 0.03 * Math.sin(s * 4), mundo: b1 > 0.9 ? 1 : 0, mi: b1 > 0.9 ? M1 : [0.75, -0.2, 0.2], di: jun > 0.5 ? [-1, -0.1, 0] : [-0.2, 1, 0.1], pi: jun > 0.5 ? [0, 0, -1] : [0, 0, 1], fi: jun > 0.5 ? 0.42 : 0.1, ci: [1, -0.5, 0.3], my: jun > 0.2 ? -0.6 : 0, abre: K.parpadea(s, 0.3), risa: ap ? 0.9 : 0, md: b1 > 0.9 ? [-0.5, 1.22, 0.14] : [-0.72, -0.3, 0.1], Lb: 0.62 });
  if (b2 > 0.02) B.boca2(1, { x: 0.1, y: 0.68, z: 0, esc: Math.max(0.02, b2), aplasta: 1 + h2, mudo: dice ? 0 : 1, lado: -0.03 * Math.sin(s * 4 + 1), mundo: b2 > 0.9 ? 1 : 0, md: b2 > 0.9 ? M2 : [-0.6, 0.1, 0.2], dd: jun > 0.5 ? [1, 0.1, 0] : [0.2, 1, 0.1], pd: jun > 0.5 ? [0, 0, 1] : [0, 0, 1], fd: jun > 0.5 ? 0.42 : 0.1, cd: [-1, 0.5, 0.3], my: jun > 0.2 || !dice ? 0.6 : 0, ojoG: dice ? 1 : 1.06, abre: K.parpadea(s, 1.2), risa: ap ? 0.9 : 0, mi: b2 > 0.9 ? [0.6, 0.32, 0.14] : [0.6, -0.3, 0.1] });
  F.golpe(0, s, t3, [-0.02, 1.21, 0.6], 0.3); F.chispas(s, t3, [-0.02, 1.21, 0.5], 0.8, 18); if (s > tS - 0.05) { F.confeti(s, tS, [0, 1.1, 0.4], 0.8, 60, 2.0); }
  camara(W, via(s, [[X3, [0, 1.36, 3.0], [0, 1.36, 0]], [t2, [0, 1.34, 2.9], [0, 1.34, 0], 'r'], [t3, [0, 1.32, 3.1], [0, 1.28, 0], 's'], [tP, [0, 1.3, 2.95], [0, 1.27, 0], 'r']]), sacude(s, [[t3, 0.05], [tS, 0.07]])); void sub;
  golpeT('y1', 'YA  ES  TUYA', s, tS, { px: 540, py: 1010, d: 1.5, alto: 190, max: 985, rz: 0.04, mat: VERDV[0] }, 12, 12);
};

// 5 · La lista del pueblo: tres marcas verdes y una casa sin marcar · ¡EJEM! · un dedo se acerca despacio: es el fotograma 0
const E5 = function (t, s, e, W, X, F, K, Q, C, B) {
  const { D, c1, c2, c3, tA, tE, tG, tF } = T5(e); borra(95 * pico(s, tG, 0.05), 0);
  if (s < tG) {
    B.campo('dia'); const n = s < c1 ? 0 : s < c2 ? 1 : s < c3 ? 2 : 3, ul = Math.max(...[c1, c2, c3].map(h => (s >= h ? h : -9))), g = Math.exp(-(s - ul) * 9) * Math.sin((s - ul) * 34), aro = tramo(s, tA, tA + 0.14), as = rebote(tramo(s, tE - 0.24, tE)), tos = s > tE ? Math.exp(-(s - tE) * 3) * Math.abs(Math.sin((s - tE) * 17)) : 0;
    B.lista({ x: 0, y: 1.36, z: 0, rz: 0.012 * g, esc: 0.9 + 0.02 * g, n, aro, late: Math.sin(s * 12), rx: -0.04 }); [c1, c2, c3].forEach((h, i) => F.chispas(s, h, [0.31, 1.61 - 0.212 * i, 0.15], 0.3, 7));
    if (as > 0.01) B.timbre({ x: 0.3 - 0.02 * tos, y: lerp(-0.4, 0.42, as) + 0.05 * tos, z: 0.42, esc: 0.8, t, lado: 0.06 * tos * Math.sin(s * 40), abre: s < tE ? 0.9 : 0.75, mx: s > tE + 0.35 ? 0 : -0.4, my: s > tE + 0.35 ? 0 : 0.6, cejaA: 1.1, cejaT: 0.1, bw: 0.045 + 0.02 * tos, bu: 0.004 + 0.01 * tos, bd: 0.006 + 0.034 * tos, bigA: 0.12 + 0.3 * tos, mi: [0.16, -0.31 + 0.03 * tos, 0.25], di: [-0.7, 0.5, 0], pi: [0, 0, -1], fi: 0.85, ci: [1, -0.4, 0.3], md: [-0.44, -0.4, 0.12], Lb: 0.45 });
    camara(W, via(s, [[0, [0.05, 1.6, 3.2], [0, 1.4, 0]], [c3, [0.04, 1.58, 3.0], [0, 1.38, 0], 'r'], [tA + 0.4, [0.05, 1.5, 3.05], [0.02, 1.24, 0], 's'], [tG, [0.05, 1.46, 2.9], [0.02, 1.22, 0], 'r']])); return;
  }
  // ——— otra vez el poste: el dedo se acerca despacio
  const s0 = s - D, u = tramo(s, tF, D), v = suave(tramo(s, tF, D)); PLAZA(s, t, B, null); B.iglesia(une({}, IGLE)); const ve = s > tF + 0.2, il = suave(tramo(s, tF + 0.3, D - 0.15));
  B.timbre(EN(une({ t }, !ve ? une({}, CHASCO, { abre: 0.62, mx: s < tF - 0.1 ? -0.3 : 0.55, my: 0.05 }) : une({}, mix(une({}, CHASCO, { mx: 0.6 }), ILU, il), { bt: il > 0.5 ? ILU.bt : 0, bl: il > 0.5 ? ILU.bl : 0 }))));
  const P = mezcla([1.05, 0.98, 1.35], DEDO0(0), v); C.manos(0, [P[0] + 0.85, P[1] - 0.42, P[2] + 0.8], [P[0], P[1] + 0.012 * Math.sin(s * 9) * (1 - u), P[2]], APUNTA); void s0;
  camara(W, via(s, [[tG, [0.02, 1.6, 2.98], [0, 1.18, 0.06]], [D, CAM0[0], CAM0[1], 'r']]));
};
const TRES = function (t, k, s, e, W) { const X = W.X; X.apagar(); W.F.empieza(); W.K.empieza(); borra(0, 0); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, W.F, W.K, W.Q, W.C, W.TIM); W.K.acaba(); W.F.acaba(); X.cierra(); };

// ——— sonidos: con los mismos instantes que la animación ———
const golpes = (L) => {
  const E = L.escenas, g = [], { X3 } = TI;
  const pon = (k, t, n, vol, fin) => { const x = { t: E[k].ini + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol }; if (fin != null) x.fin = E[k].ini + fin; if (x.fin == null || x.fin > x.t + 0.03) g.push(x); };
  pon(0, 0, 'tim-lecho', 1);   // la música, callada mientras el cajón está abierto (la hace el taller: lecho.py; si cambian los tiempos, rehacerla)
  { const { tD, tB, tB2, tF, tM } = TI.T0(E[0]);   // el dedo pasa de largo, el pueblo revienta… y de golpe, silencio: la flecha y la bola de paja
    pon(0, tD - 0.03, 'whoosh', 0.2); pon(0, tB - 0.01, 'dec-golpe', 0.34); pon(0, tB, 'tim-fiesta', 0.135, tF); pon(0, tB2 - 0.01, 'dec-golpe', 0.26); pon(0, tF - 0.1, 'tim-flecha', 0.1); pon(0, tF + 0.15, 'dec-golpe', 0.28); pon(0, tM + 0.02, 'tim-paja', 0.12); pon(0, tM + 0.42, 'gas-grillo', 0.05); }
  { const { tA, d1, d2, d3, tC, tL, tG, tO, tV, tN } = TI.T1(E[1]);   // tres timbres, tres saltitos · el peine, el pecho que se hincha y se deshincha · monedas
    pon(1, 0, 'whoosh', 0.13); pon(1, tA - 0.06, 'whoosh', 0.16); [d1, d2, d3].forEach((h, i) => { pon(1, h, 'tim-din' + i, 0.095); pon(1, h + 0.14, 'pen-hoja', 0.045); }); [d1 + 0.44, d2 + 0.44].forEach(h => pon(1, h, 'tim-salta', 0.12));
    pon(1, tC - 0.06, 'whoosh', 0.16); pon(1, tC + 0.03, 'tim-peine', 0.1); pon(1, tL - 0.34, 'sec-hincha', 0.05, tG); pon(1, tL, 'pop', 0.13); pon(1, tG + 0.12, 'tim-salta', 0.07); pon(1, tG + 0.44, 'tim-salta', 0.045); pon(1, tO, 'pop', 0.06); pon(1, tO + 0.14, 'jer-desinfla', 0.09, tV - 0.02);
    pon(1, tV - 0.06, 'whoosh', 0.18); pon(1, tV + 0.05, 'dec-monedas-muchas', 0.045); pon(1, tN + 0.0, 'dec-golpe', 0.5); pon(1, tN + 0.9, 'caja', 0.045); }
  { const { t1, tD, tV, tT, tP, tO, t2, t3, tE, tS } = TI.T2(E[2]);   // ronquido, ¡ding, dong!, desmayo · suspiro de la tierra · timbrazos cansados, empujón, tirita y ¡shhh!
    pon(2, 0, 'whoosh', 0.13); pon(2, 0.12, 'jer-ronca', 0.045, t1 - 0.5); pon(2, t1 - 0.005, 'tim-dindon', 0.17); pon(2, t1, 'dec-golpe', 0.24); pon(2, t1 + 0.22, 'dec-golpe', 0.12); pon(2, tD + 0.02, 'tim-desmayo', 0.055); pon(2, tV + 0.12, 'pop', 0.13);
    pon(2, tT - 0.06, 'whoosh', 0.12); pon(2, tT + 0.14, 'mud-suspiro', 0.04); pon(2, tP, 'men-asoma', 0.035); pon(2, tP + 0.14, 'tac-guino', 0.07); pon(2, tP + 0.2, 'tim-peine', 0.05); pon(2, tO - 0.06, 'whoosh', 0.17); [t2, t3].forEach(h => pon(2, h, 'tim-cansado', 0.09)); pon(2, tE, 'tim-empuja', 0.15); pon(2, tE + 0.03, 'pop', 0.06); pon(2, tS, 'tac-tirita', 0.17); pon(2, tS + 0.15, 'jer-shh', 0.09); }
  { const { tA, tG, tN } = TI.T3(E[3]), M = E[3].seg[0].marcas;   // el cajón, la caja de música, la lágrima… y nada más
    pon(3, 0, 'whoosh', 0.1); pon(3, tA, 'tim-cajon', 0.095); pon(3, M[0] - 0.04, 'tim-cajita', 0.07, tG + 0.1); pon(3, tG, 'tim-lagrima', 0.13); pon(3, tN + 0.02, 'tim-amanece', 0.11, tN + 0.62); }
  { const { t1, t3, tS, tP, tL } = TI.T4(E[4]);   // dos bocadillos, apretón, sello y pedorreta
    pon(4, X3 - 0.05, 'whoosh', 0.18); pon(4, X3 + 0.04, 'pop', 0.13); pon(4, X3 + 0.18, 'pop', 0.09); pon(4, t1, 'tac-burbuja1', 0.1); pon(4, t3 - 0.2, 'tac-burbuja2', 0.07); pon(4, t3, 'caj-apreton', 0.045); pon(4, t3, 'fir-palmada', 0.1); pon(4, tS + 0.01, 'dec-golpe', 0.5); pon(4, tS + 0.02, 'abu-sello', 0.12); pon(4, tS + 0.05, 'abu-pops', 0.04); pon(4, tP - 0.06, 'whoosh', 0.13); pon(4, tL, 'tim-pedorreta', 0.13); pon(4, tL + 0.32, 'gas-susto', 0.03); }
  { const { c1, c2, c3, tA, tE, tG, tF } = TI.T5(E[5]);   // tres marcas, la casilla vacía, ¡ejem! y el dedo que se acerca
    pon(5, 0, 'whoosh', 0.14); [c1, c2, c3].forEach((h, i) => pon(5, h, 'tim-marca' + i, 0.14)); pon(5, tA, 'tim-vacia', 0.1); pon(5, tE, 'men-ahem3', 0.12); pon(5, tG - 0.06, 'whoosh', 0.15); pon(5, tF - 0.04, 'tim-acerca', 0.09); }
  return g.sort((x, y) => x.t - y.t);
};

const FILTRO = '<svg width="0" height="0" style="position:absolute"><filter id="bar" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur id="bar-f" stdDeviation="0 0"/></filter></svg>';
const pildoras = {
  'es-gordo-menos-uno': pildora3d({
    slug: 'es-gordo-menos-uno', cuenta: 'es', voz: VOZ_ELEVEN, T: { es: { titulo: 'A todo el pueblo le tocó el Gordo. Menos a uno', guion: GUION } },
    fijo: () => FILTRO + '<div class="hud i fmt">CASO REAL</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'var SIN_TABLERO = true;\n' + [PAQ, FAM, CAR, CAB, TAC, TIM].map(m => m.SCRIPT).join('\n') + '\n' + TIEMPOS + '\n' + POSES + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['CAJON', CAJON], ['E3', E3], ['E4', E4], ['E5', E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, sub: { max: 3, largo: 18 }, cola: 2.3, musica: false, corte2d: 'seco', pausas: { 4: { frase: 0, dur: 0.25 + TI.X3 } }, sonidos: { escena: null }, texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
