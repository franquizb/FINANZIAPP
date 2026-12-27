// Formato extenso (≈37 s) · @finanziapp (EE. UU.), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js + _vivos3d.js + _gemelos3d.js + _cara3d.js + _pase3d.js). Sale el sábado 9-ene-2027, 11:00 de Nueva York.
// en-first-class-for-life · «He paid a quarter million dollars to fly first class. For life.» HISTORIA REAL. Guion, fuentes, cuentas y portada: guiones/2027-01-en-first-class-for-life.md.
// Voz: VOZ_ELEVEN (Jon), sin tocar sus ajustes; tomas grabadas el 25-dic-2026. El pase dorado con alas y gorra de piloto («WHERE TO?»), el sándwich del asiento 1A, el asterisco que se escapa, la cocina de las doce: _pase3d.js.
//
// Fuentes (leídas el 25-dic-2026):
// - Narratively, 2019, «The Man With the Golden Airline Ticket», escrito por su hija: «The cost was $250,000» · «just as I was walking on the plane, they handed me a letter terminating the [pass]» · «When everyone was asleep in the house, and I had nobody to talk to […] I would telephone [the airline's] reservations» · «Then, after an hour of nothing they had to hang up. So I would make a reservation» · «I needed someone to talk to at midnight. The 800 number was open.»
// - Los Angeles Times, 5-5-2012: «calculated that each was costing [the airline] more than $1 million a year» · «an Illinois federal judge ruled that [he] had violated the contract by booking empty seats».
// - New York Post en Fox News, 13-5-2012: «more than 10 million miles and 10,000 flights» · «hopped planes to other cities just for a baseball game or a sandwich».
// - FTC, 16 CFR § 239.4: la publicidad de una garantía «lifetime» debe aclarar a qué vida se refiere. https://www.law.cornell.edu/cfr/text/16/239.4
// - Es una persona real que perdió a un hijo. Ni su nombre, ni el del hijo, ni la aerolínea, ni la ciudad del bocadillo. No se dice cómo murió. Él siempre negó haber hecho trampa; el juez dio la razón a la empresa. La escena de las doce va sin un solo chiste.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), VIV = require('./_vivos3d'), GEM = require('./_gemelos3d'), CAR = require('./_cara3d'), PAS = require('./_pase3d');

// ——— cuentas ———
cuadra('«a quarter million»: $250,000', 1000000 / 4, 250000);
cuadra('reservas canceladas: 2.523 de 3.009, el 84 %', Math.round(2523 / 3009 * 100), 84);
cuadra('sábado 9/1/2027', new Date(Date.UTC(2027, 0, 9)).getUTCDay(), 6);

const TEXTO = `He bought first class for life. Then, at the gate, they handed him a letter. ✈️

True story. In 1987 a man paid an airline $250,000 for a pass: unlimited first class, for life. He took about 10,000 flights. Some days it was just for a sandwich. He also gave seats and miles to strangers stuck at the airport.

The airline figured the pass was costing it more than $1 million a year. It counted 3,009 reservations in under four years, 2,523 of them canceled (84%), and in 2008 it ended the pass right at the gate. He always denied breaking the rules. A federal judge sided with the airline.

What the news missed is why he booked flights he didn't take. He told his daughter: after his son died, he'd call the airline at night, when everyone was asleep. “I needed someone to talk to at midnight. The 800 number was open.” When it was time to hang up, he'd make a reservation.

Read his daughter's story: Caroline Rothstein, “The Man With the Golden Airline Ticket” (Narratively).

Before you pay for anything “for life,” find three lines in the contract:
1️⃣ Who can cancel it.
2️⃣ For what reasons.
3️⃣ Whether you get your money back.

And if an ad promises a “lifetime” warranty, federal guides say it should make clear whose life it means.

Send this to whoever you'd call at midnight. 💛

Sources: Narratively (2019); Los Angeles Times (May 5, 2012); New York Post via Fox News (May 13, 2012); FTC Guides, 16 CFR § 239.4.

Educational only, not financial advice.

#truestory #fineprint #airtravel #friendship #finanziapp`;

const GUION = [
  [0, 'He paid *{{$250,000|a quarter million dollars}}* §to fly *first class*. §*For life*.'],
  [1, 'So he *flew*. §*{{10,000|Ten thousand}} flights*. §Sometimes §just to get a *sandwich*.'],
  [2, 'It cost the airline §*over a million a year*. §So one day, §at the gate, §they hand him a *letter*. §*It’s over*.'],
  [3, 'They said §he booked *seats nobody used*. §A *judge* §sided with the airline. §*Lifetime* means §whatever the *fine print* says.'],
  [4, 'Here’s what the news missed: §after his son died, §he’d call the airline §at midnight, §just to have *someone to talk to*. §Before hanging up, §he’d book a flight.'],
  [5, 'Send this §to whoever you’d call §at *midnight*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 80 y 120 palabras', PALABRAS >= 80 && PALABRAS <= 120, true);
const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .rt { position: absolute; left: 50%; top: 1440px; padding: 6px 34px 12px; border-radius: 20px; background: rgba(9,14,27,.94); border: 4px solid #ff5a68; color: #fff; font-size: 84px; line-height: 1.1; font-weight: 900; letter-spacing: -.01em; white-space: nowrap; opacity: 0; box-shadow: 0 12px 44px rgba(0,0,0,.45); }
  .tel { position: absolute; left: 404px; top: 560px; width: 420px; height: 206px; display: flex; align-items: center; justify-content: center; text-align: center; background: rgba(255,248,232,.96); border-radius: 58px; color: #22304a; font-size: 62px; line-height: 1.12; font-weight: 800; letter-spacing: -.01em; opacity: 0; box-shadow: 0 10px 40px rgba(0,0,0,.35); transform-origin: 6% 100%; }
  .tel::after { content: ''; position: absolute; left: 38px; bottom: -34px; border: 24px solid transparent; border-top: 26px solid rgba(255,248,232,.96); border-left: 26px solid rgba(255,248,232,.96); border-bottom-width: 18px; border-right-width: 14px; transform: rotate(8deg); }
`;
const T5 = 'translateX(-50%)', caj = (cls, txt, st, dt) => `<div class="${cls}" data-t="${dt == null ? T5 : dt}"${st ? ` style="${st}"` : ''}>${txt}</div>`;
const ESCENAS = [
  // 0 · Gancho (nada encima: todo está en el mundo)
  { html: () => '', anim: function () {} },
  // 1 · El bocadillo
  { html: () => '', anim: function () {} },
  // 2 · La carta
  { html: () => caj('rt', '/ YEAR'), anim: function (s, e, el) { const m = e.seg[0].marcas; pop(el.querySelector('.rt'), s, m[0] + 0.34, m[1] - 0.06, -1.5); } },
  // 3 · La letra pequeña
  { html: () => '', anim: function () {} },
  // 4 · Las doce: el bocadillo del teléfono, vacío… y la respuesta. Aparece y se va despacio, sin rebotes
  { html: () => '<div class="tel"><span>NOWHERE.<br>JUST TALK.</span></div>', anim: function (s, e, el) { const m = e.seg[0].marcas, b = el.querySelector('.tel'), x = el.querySelector('span'), u = suave(tramo(s, m[1] + 0.1, m[1] + 0.6)), f = 1 - suave(tramo(s, m[4] + 0.1, m[4] + 0.6)); b.style.opacity = u * f; b.style.transform = 'scale(' + (0.94 + 0.06 * u).toFixed(3) + ')'; x.style.opacity = suave(tramo(s, m[3] + 0.46, m[3] + 0.9)); } },
  // 5 · Envío y bucle
  { html: () => '', anim: function () {} }
];

// ——— piezas comunes de las escenas (página): el fotograma 0 (y el último), la cocina de las doce, bocadillos y vuelos ———
const COMUN = `
const J = (...a) => Object.assign({}, ...a), lim2 = (v, a, b) => Math.max(a, Math.min(b, v)), PLAN = { di: [0, 1, 0], dd: [0, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 };
const vuelo = (A, C, u, h) => [A[0] + (C[0] - A[0]) * u, A[1] + (C[1] - A[1]) * u + 4 * h * u * (1 - u), A[2] + (C[2] - A[2]) * u], mezcla2 = (P, Q, u) => P.map((v, i) => mezcla(v, Q[i], u));
function pop(el, s, a, b, rz) { if (s < a || s > b) { el.style.opacity = 0; return; } const u = rebote(tramo(s, a, a + 0.16)), f = 1 - tramo(s, b - 0.07, b); el.style.opacity = Math.min(1, tramo(s, a, a + 0.04)) * f; el.style.transform = (el.dataset.t || '') + ' rotate(' + (rz || 0) + 'deg) scale(' + (0.55 + 0.45 * u).toFixed(3) + ')'; }
const correP = (f, a, h) => { const c = Math.cos(f), s = Math.sin(f); return { ti: [0.12, (h || 0.16) * Math.max(0, s), 0.02 + a * c, -0.5 * c * (a / 0.3)], td: [-0.12, (h || 0.16) * Math.max(0, -s), 0.02 - a * c, 0.5 * c * (a / 0.3)] }; };
// el fotograma 0: el pase sale volando de la cartera, directo a la cámara; detrás, él corre. q = 0 es el fotograma 0; se estampa contra el cristal en q = TG
const TG = 0.33, CAM0 = [[0, 1.0, 3.2], [0, 1.0, 0]], HOM = [-0.86, 0, -1.55], CARW = [-0.32, 1.0, -1.08], CRI = [0.0, 0.13, 0.62], JUB = { abre: 1.25, ojoG: 1.12, bw: 0.205, bu: 0.03, bd: 0.2, bt: 0.26, bl: 0.5, bc: 0.05, camp: 0.5, cejaA: 1, cejaT: -0.3, rubor: 0.8 };
function hombre0(C, q, o) { o = o || {}; const f = q * 17 + 0.6, z = HOM[2] + (o.z || 0), y = 0.05 * Math.abs(Math.sin(f)) * (o.para ? 0 : 1), H = C.viajero(J({ x: HOM[0] + (o.x || 0), y, z, ry: 0.12, incl: 0.2, cab: [-0.12, 0.2, 0], mx: 0.5, my: 0.1, abre: 1.2, cejaA: 0.8, bw: 0.17, bu: 0.02, bd: 0.12, bt: 0.4, bl: 0.4, bc: 0.05, mi: [CARW[0] - HOM[0] - 0.04, CARW[1] - 0.02 - y, CARW[2] - HOM[2] - 0.06], ci: [0.4, -1, 0], di: [0.2, 0.2, 1], pi: [0, 1, 0], fi: 0.35, md: [-0.5, 0.86, -0.16], cd: [-1, -0.2, -0.4], dd: [0, -1, 0], pd: [1, 0, 0], fd: 0.9 }, correP(f, 0.3), o.p || {})), m = H.punto('md'), a = H.punto('mi'); C.maleta({ x: m[0], y: m[1] - 0.03, z: m[2], ry: 0.5, bal: -0.3 - 0.16 * Math.sin(f) }); C.cartera({ x: a[0] + 0.02, y: a[1] + 0.02, z: a[2] + 0.02, rx: 0.55, ry: 0.2, abre: o.abre == null ? 1 : o.abre, esc: 1.15 }); return H; }
function gancho0(C, K, X, q, o, W) { o = o || {}; if (W) camara(W, via(q, [[-0.52, [0.02, 1.03, 3.42], [0, 1.0, 0]], [0, CAM0[0], CAM0[1]]])); C.aeropuerto(); X.sombra(2.6, 0, 0.8, -0.6); hombre0(C, q, { abre: rebote(tramo(q, -0.36, -0.24)) });
  const u = lim2((q + 0.3) / (0.3 + TG), 0, 1), f = Math.pow(u, 0.62), P = vuelo(CARW, CRI, f, 0.05); if (u > 0.001) C.pase(J(JUB, { x: P[0] + 0.24 * Math.sin(f * PI3), y: P[1] - 0.12 * (1 - u), z: P[2], esc: lerp(0.1, 1, Math.pow(u, 0.56)), rx: 0.34 * (1 - u), rz: 0.2 * (1 - u), al: 0.45 + 0.55 * Math.sin(q * 46 + 1), atras: 0.5, gy: 0.05 * (1 - u), mi: [0.5, 0.72, 0.42], md: [-0.5, 0.72, 0.42], ti: [0.17, 0.1, -0.34, 1.0], td: [-0.17, 0.12, -0.3, 1.0] }, PLAN));
  for (let i = 0; i < 9; i++) { const w = i / 9 * f * 0.86, R = vuelo(CARW, CRI, w, 0.05); if (u > 0.02) X.halo({ x: R[0] + 0.24 * Math.sin(w * PI3) + 0.1 * Math.sin(i * 7), y: R[1] + 0.35 * w + 0.1 * Math.cos(i * 5), z: R[2] - 0.12, esc: 0.12 + 0.34 * w, op: 0.75 * (1 - u) + 0.12, color: 0xffd873 }); } }
// la puerta de embarque: a = segundos desde que se corta a ella (la usan la escena 2 y el silencio del principio de la 3)
const LET = 1.94, AL1 = 2.62, AL2 = 3.3, PRE = 3.72;
function embarca(C, K, X, F, W, a, FIN) {
  C.embarque(); X.sombra(2.0, 0, 0.8, 0.4); const M0 = 0.72, GI = 0.98, TO = LET - 0.52, u = suave(tramo(a, 0, M0)), z = lerp(1.35, 0.22, u), gi = suave(tramo(a, GI, GI + 0.26)), pa = a < M0 ? 1 : 0, f = a * 17, ot = suave(tramo(a, TO, TO + 0.3)), le = suave(tramo(a, LET, LET + 0.3)), pe = suave(tramo(a, LET + 0.34, LET + 0.62)), s1 = a > AL1, s2 = a > AL2, tr = pe * 0.6 + (s1 ? 0.2 : 0) + (s2 ? 0.2 : 0);
  camara(W, via(a, [[0, [0.0, 1.16, 3.95], [0, 1.0, 0]], [M0, [0, 1.12, 3.7], [0, 0.98, 0], 'r'], [TO, [0.02, 1.08, 3.55], [0.02, 0.96, 0], 'r'], [LET + 0.1, [0.12, 1.02, 3.0], [0.14, 0.94, 0], 'g'], [AL1 - 0.06, [0.14, 1.0, 2.86], [0.16, 0.92, 0], 'r'], [AL1 + 0.22, [0.2, 1.0, 3.5], [0.2, 0.84, 0], 'g'], [AL2 + 0.3, [0.22, 0.98, 3.4], [0.22, 0.83, 0], 'r'], [FIN, [0.27, 0.92, 2.95], [0.28, 0.82, 0], 'r']]));
  const HM = C.viajero(J({ x: -0.44, z: z - 0.06, y: pa * 0.03 * Math.abs(Math.sin(f)), ry: PI3 * (1 - gi) + 0.24 * gi, cab: [0.28 * le, 0.3 * ot, 0], mx: 0.55 * ot, my: -0.4 * ot, abre: 1.05 - 0.3 * pe, cejaA: lerp(0.8, 0.1, pe), cejaT: -0.75 * pe, bw: lerp(0.2, 0.09, pe), bc: lerp(0.13, -0.02, pe), bd: 0.02 * (1 - pe), mi: [0.34, 0.66, 0.06], di: [0, -1, 0], pi: [-1, 0, 0], fi: 0.4, md: [-0.38, 0.72, 0.04], dd: [0, -1, 0], pd: [1, 0, 0], fd: 0.9 }, pa ? correP(f, 0.24) : {})), h = HM.punto('md'); C.maleta({ x: h[0], y: h[1] - 0.03, z: h[2], ry: 0.3 + PI3 * (1 - gi), bal: pa * 0.2 * Math.sin(f) });
  // el sobre: lo tiende la mano (nosotros somos la mano) y él lo coge
  const en = sale(tramo(a, 0.66, 0.94)), PM = [0.3 + 0.9 * (1 - en), 0.72 - 0.4 * (1 - en), 1.5], PP = [0.36, 0.4, 0.6], PS = mezcla(PM, PP, ot), ab = suave(tramo(a, LET - 0.04, LET + 0.24)), caeS = tramo(a, AL1 + 0.1, AL1 + 0.5);
  if (a > 0.64) { C.sobre({ x: PS[0], y: PS[1] - 0.42 * caeS * caeS, z: PS[2] + 0.12 * caeS, rx: -0.12 - 1.2 * caeS, rz: 0.06 * (1 - ot) + 0.4 * caeS, esc: lerp(0.92, 1.0, ot), u: ab }); if (ot < 0.95) C.mano({ s: [1.5, -0.5, 2.6], m: [PM[0] + 0.28 + 0.8 * ot, PM[1] - 0.09 - 0.5 * ot, PM[2] - 0.05 + 0.4 * ot], d: [-1, 0.3, -0.2], p: [0, 0.2, -1], f: [0.3, 0.5, 0.9, 1], c: [1, 0, 0.4] }); }
  // él: brinca hacia la puerta, se vuelve feliz, lee… y se le caen las alas
  const br = pa * Math.abs(Math.sin(f * 0.5)), g1 = Math.exp(-Math.max(0, a - AL1) * 6) * (s1 ? 1 : 0), g2 = Math.exp(-Math.max(0, a - AL2) * 6) * (s2 ? 1 : 0), ca = rebote(tramo(a, PRE, PRE + 0.18)), co = ot > 0.5 && caeS < 0.1, DE = [0.2, 0.3, 0.34], pas = correP(f * 0.8, 0.2, 0.14);
  const Q = C.pase({ x: 0.36, y: 0.02 + 0.16 * br, z, ry: PI3 * (1 - gi) - 0.14 * gi, aplasta: 1 + 0.06 * br - 0.05 * g1 - 0.06 * g2 - 0.03 * tr, incl: 0.05 * tr, lado: s1 && !s2 ? -0.05 * (1 - g1) : 0, abre: lerp(1.15, 0.78, tr), mx: ca > 0 ? -0.25 : -0.05, my: ca > 0 ? 0.35 : ot > 0.4 ? -0.6 : 0.2, pup: lerp(1.05, 0.8, pe), cejaA: lerp(0.9, 0.35, tr), cejaT: lerp(-0.25, -1, tr), rubor: lerp(0.8, 0.25, tr), bw: lerp(0.18, 0.085, pe), bu: 0.02 * (1 - pe) + 0.006, bd: 0.11 * (1 - pe) + 0.006, bt: 0.3, bl: 0.4 * (1 - pe), bc: lerp(0.06, -0.045, tr), al: lerp(0.4 + 0.5 * Math.sin(a * 30) * (pa || 0.35), -0.42, tr), atras: 0.35, sinI: s2 ? 1 : 0, sinD: s1 ? 1 : 0, gy: 0.03 * br, grx: 0.12 * tr, cart: ca > 0.01 ? 'where to?' : null, cu: 0.86 * ca, cy: 0.36, crz: 0.03 * Math.sin(a * 6), mi: co ? [DE[0], DE[1], 0.42] : [0.46, 0.24, 0.1], md: co ? [-DE[0], DE[1], 0.42] : [-0.46, 0.24, 0.1], di: co ? [-0.4, 0.7, 0.2] : [0, -1, 0.1], dd: co ? [0.4, 0.7, 0.2] : [0, -1, 0.1], pi: co ? [-1, 0, -0.2] : [-1, 0, 0], pd: co ? [1, 0, -0.2] : [1, 0, 0], fi: 0.55, fd: 0.55, ti: pa ? pas.ti : [0.15, 0, 0.02, 0], td: pa ? pas.td : [-0.15, 0, 0.02, 0] });
  // las alas, sueltas: caen como hojas y se quedan en el suelo
  [[-1, AL1, -0.12], [1, AL2, 0.66]].forEach(([k, T, x1]) => { if (a < T) return; const v = tramo(a, T, T + 0.62), A = Q.punto([k * 0.36, 0.8, -0.03]), B = [x1, 0.05, 0.95], w = v * v * (1.6 - 0.6 * v), on = Math.sin(v * 9) * (1 - v); C.ala(k, { x: lerp(A[0], B[0], v) + 0.1 * on, y: lerp(A[1], B[1], w), z: lerp(A[2], B[2], v), rx: -1.46 * v, ry: 0, rz: k * lerp(-0.4, 0.5, v) + 0.5 * on }); });
}
// la lupa sobre la letra pequeña: a = segundos desde que se corta a ella (la usan el final de la 3 y el principio de la 4) · AN = cuándo pasa a la norma
const LUPA = { AN: 1.62 };
function lupaC(C, K, X, F, W, a) {
  const AN = LUPA.AN, mu = suave(tramo(a, AN, AN + 0.2)), v = mu > 0.5 ? 1 : 0, en = rebote(tramo(a, -0.1, 0.16)), Y = -3.3; C.contrato(); X.sombra(1.8, 0, Y, 0); camara(W, via(a, [[0, [0, Y, 3.5], [0, Y, 0]], [AN, [0, Y, 3.3], [0, Y, 0], 'r'], [AN + 2.2, [0, Y, 3.18], [0, Y, 0], 'r']]));
  const bal = Math.sin(mu * PI3), LX = 0.02 + 0.3 * bal, LY = Y + 0.075 - 1.5 * (1 - en) + 0.05 * bal, RZ = 0.36 + 0.03 * Math.sin(a * 2.2) - 0.1 * bal; C.lupa({ x: LX, y: LY, z: 0.5, rz: RZ, esc: 1.06, txt: v ? 2 : 1 });
  const P = { x: -0.1 + 0.27 * bal, y: Y - 1.22 - 1.2 * (1 - en), z: 0.42, esc: 0.5 }, h = [LX + Math.sin(RZ) * 0.8 * 1.06, LY - Math.cos(RZ) * 0.8 * 1.06], M = [(h[0] - P.x) / 0.5, (h[1] - P.y) / 0.5, 0.2], cam = a > AN + 0.5;
  C.pase(J(P, { sinI: 1, sinD: 1, abre: v ? 1 : 1.25, ojoG: v ? 1 : 1.1, pup: v ? 1 : 0.75, mx: cam ? 0 : 0.1, my: cam ? 0.1 : 0.95, cejaA: v ? 0.8 : 1.3, cejaT: v ? -0.15 : -0.5, bw: v ? 0.1 : 0.085, bu: v ? 0.006 : 0.03, bd: v ? 0.012 : 0.09, bc: v ? 0.03 : -0.01, rubor: 0.4, lado: -0.04 + 0.05 * bal, mi: [Math.min(0.74, M[0]), Math.min(1.0, M[1]), 0.2], ci: [1, -0.6, 0], di: [-0.3, 1, 0], pi: [0, 0, -1], fi: 0.9, md: [-0.46, 0.34, 0.2], dd: [0, -1, 0.2], pd: [1, 0, 0] }));
  // el asterisco, cazado al principio de la frase; cuando se va la lupa, se escurre
  if (!v) { const q = K.guion ? 0 : 0, te = 0.012 * Math.sin(a * 46), sa = rebote(tramo(a, 0.2, 0.36)); C.aster({ x: LX - 0.41 + te, y: LY + 0.09, z: 0.55, esc: 0.4 * (0.4 + 0.6 * sa), abre: 1.3, pup: 0.55, mx: a > 0.9 ? 0.6 : -0.6, my: -0.3, bw: 0.06, bu: 0.004, bd: 0.012, bc: 0.03, lado: 0.1 * Math.sin(a * 20) }); }
}
// las doce: k = segundos desde que se corta a la cocina (la usan la escena 4 y el silencio del principio de la 5). Un solo plano, sin cortes ni golpes · V = marcas de la voz en ese reloj
const DOCE = { AU: 1.15, CA: 0, SE: 0 };
function cocina0(C, K, X, F, W, k, V, FIN) {
  const au = suave(tramo(k, 0.95, 1.75)), T1 = V[4] - 0.12, T2 = T1 + 0.95, qu = suave(tramo(k, T1, T1 + 0.62)), an = suave(tramo(k, T2, T2 + 0.5)), se = suave(tramo(k, T2 + 0.42, T2 + 0.92)), ba = suave(tramo(k, V[3] + 0.75, V[3] + 1.3)), ap = suave(tramo(k, T2 + 1.1, T2 + 2.0)), res = 0.008 * Math.sin(k * 1.9), u = suave(tramo(k, 0, FIN)); X.sombra(1.5, 0, 0.8, 0);
  C.cocina({ t: k, seg: (k * 0.1047) % 6.283, avion: tramo(k, FIN - 2.25, FIN + 0.1) }); camara(W, [[lerp(0.05, 0.05, u), lerp(1.47, 1.42, u), lerp(3.62, 3.22, u)], [lerp(0.03, 0.05, u), lerp(1.24, 1.2, u), 0]]);
  // él: descuelga, escucha, habla bajito
  const ha = tramo(k, V[1], V[1] + 0.3) * (1 - tramo(k, V[4] - 0.2, V[4])), bo = ha * (0.5 + 0.5 * Math.sin(k * 9.5)) * (0.5 + 0.5 * Math.sin(k * 3.7 + 1)), MD = mezcla([-0.02, 0.98 + 0.24, 0.5], [-0.235, 1.425, 0.2], au), pa = K.parpadea(k, 1.1), H = C.encasa({ x: -0.45, y: -0.24, z: -0.08, ry: 0.6, incl: 0.1 + res, cab: [0.17 + 0.03 * ap, 0.08 + 0.1 * ap, -0.05 - 0.05 * ap], abre: lerp(0.66, 0.6, ap) * pa, my: -0.62, mx: lerp(0.15, 0.35, ap), cejaA: 0.2, cejaT: lerp(-0.72, -0.5, ap), bw: 0.085 + 0.012 * bo, bu: 0.004 + 0.004 * bo, bd: 0.004 + 0.022 * bo, bc: lerp(-0.022, 0.022, ap), ti: [0.13, 0.24, 0.5, 0], td: [-0.13, 0.24, 0.5, 0], md: MD, cd: [-1, -0.8, 0], dd: mezcla([0.3, -0.2, 1], [0.2, 1, 0.2], au), pd: mezcla([0, -1, 0.2], [1, 0, 0], au), fd: 0.8, mi: [0.2, 1.055 + res, 0.44], di: [0.3, 0, 1], pi: [0, -1, 0], fi: 0.15 }), m = H.punto('md');
  C.telef({ x: -0.13, y: 0.775, z: 0.42, ry: 0.2 }); C.auri({ x: lerp(-0.135, m[0] + 0.02, au), y: lerp(0.965, m[1], au), z: lerp(0.355, m[2] + 0.01, au), rz: 1.4 * au, ry: lerp(0.2, 0.5, au) }); C.cable([-0.23, 0.8, 0.4], [lerp(-0.23, m[0] + 0.03, au), lerp(0.94, m[1] - 0.12, au), lerp(0.36, m[2], au)], lerp(0.05, 0.13, au));
  // el pase: pregunta, entiende, se quita la gorra y se sienta a su lado
  const pr = suave(tramo(k, 0.35, 0.8)), E = 0.44, G1 = [0.3, 0.92, 0.26], L0 = 0, c1 = suave(tramo(k, T1, T1 + 0.5)), c2 = suave(tramo(k, T1 + 0.42, T1 + 1.0)), GO = qu > 0 ? mezcla(mezcla([0, 1.135, 0, -0.04, 0], [0.12, 1.24, 0.22, -0.2, -0.24], c1), [0.0, 0.2, 0.37, 0.2, 0.0], c2) : null, xP = lerp(0.24, 0.13, an), pp = an > 0 && an < 1 ? correP(k * 13, 0.1, 0.07) : null, y0 = 0.7725, mira = suave(tramo(k, V[1], V[1] + 0.5)), at = suave(tramo(k, V[0] - 0.12, V[0] + 0.45));
  C.pase({ x: xP, y: y0 - 0.185 * E * se + 0.012 * Math.abs(Math.sin(k * 13)) * (pp ? 1 : 0), z: lerp(0.2, 0.3, an), esc: E, ry: lerp(-0.34, -0.12, se), abre: lerp(1.05, 0.82, ba) * K.parpadea(k, 0.2), mx: lerp(-0.75, -0.85, mira), my: lerp(0.55, 0.45, se), cejaA: lerp(0.8, 0.45, at), cejaT: lerp(-0.3, -0.72, at), bw: lerp(0.13, 0.078, at), bd: lerp(0.02, 0.005, at), bc: lerp(lerp(0.06, -0.004, at), 0.02, ba), rubor: lerp(0.45, 0.32, at), al: lerp(lerp(0.02, -0.34, at), -0.62, ba), atras: 0.4, lado: 0.075 * ap + 0.01 * Math.sin(k * 1.7), cart: pr > 0.01 && ba < 0.62 ? 'WHERE TO?' : null, cu: Math.min(pr, 1 - 0.9 * ba), cy: lerp(0.42, 0.3, ba), gor: GO, mi: GO ? [GO[0] + 0.24, GO[1] + 0.02 - 0.06 * c2, GO[2] + 0.06] : [0.47, 0.26, 0.12], md: GO ? mezcla([-0.47, 0.26, 0.12], [GO[0] - 0.24, GO[1] - 0.04, GO[2] + 0.06], c2) : [-0.47, 0.26, 0.12], di: GO ? [-0.6, 0.5, 0.2] : [0, -1, 0.1], dd: c2 > 0.5 ? [0.6, 0.5, 0.2] : [0, -1, 0.1], pi: GO ? [-1, 0, 0] : [-1, 0, 0], fi: GO ? 0.6 : 0.35, fd: c2 > 0.5 ? 0.6 : 0.35, ti: pp ? pp.ti : [0.15, 0.19 * se, 0.02 + 0.3 * se, -0.25 * se], td: pp ? pp.td : [-0.15, 0.19 * se, 0.02 + 0.3 * se, -0.25 * se] });
}
const TK = 1.35, E4M = () => ESC[4].seg[0].marcas.map(x => x - TK), KF = () => ESC[4].fin - ESC[4].ini - TK;
`;
// 0 · Gancho: el pase sale de la cartera directo a la cámara · 0,33 se estampa contra el cristal y le caen tres sellos · 1,28 WHERE TO? · el panel gira: PARIS, SYDNEY, LONDON… A SANDWICH · mira a cámara, parpadea, se encoge de alas y despega.
const E0 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, D = e.fin - e.ini - 0.3, TS = [0.42, 0.68, 0.94], TP = 1.12, TC = 1.3, TB = 1.36, V = [[TB + 0.04, 'PARIS', 0.16], [1.74, 'SYDNEY', 0.14], [2.03, 'LONDON', 0.14], [2.32, 'A SANDWICH', 0.22]], b = s - TG;
  const CB = [[0, 1.12, 3.9], [0, 1.1, 0]], TR = 2.7, TV = 3.04; camara(W, via(s, [[0, CAM0[0], CAM0[1]], [TP, [0, 1.0, 3.14], [0, 1.0, 0], 'r'], [TP + 0.2, CB[0], CB[1], 'g'], [TR - 0.04, [0, 1.12, 3.78], [0, 1.1, 0], 'r'], [TR + 0.14, [0.0, 1.06, 3.58], [0.02, 1.05, 0], 'g'], [D, [0.0, 1.06, 3.54], [0.02, 1.07, 0], 'r']]), sacude(s, [[TG, 0.09], [TS[0], 0.05], [TS[1], 0.05], [TS[2], 0.07], [TB + 0.1, 0.03]]));
  if (b < 0) { gancho0(C, K, X, s); return; }
  C.aeropuerto(); X.sombra(2.6, 0, 0.8, -0.6);
  // él llega sin aliento
  const ll = suave(tramo(s, TG, 0.95)), pa = ll < 1; hombre0(C, s, { x: -0.2 * ll, z: 0.35 * ll, para: !pa, abre: 1, p: pa ? {} : J(correP(0, 0), { y: -0.15, ti: [0.15, 0.15, 0.02, 0], td: [-0.15, 0.15, 0.02, 0], incl: 0.4 + 0.03 * Math.sin(s * 14), cab: [-0.2, 0.3, 0], mx: 0.4, my: s > TB && s < TR ? 0.8 : 0.2, bw: 0.12, bd: 0.08, bu: 0.02, cejaA: 1, mi: [0.46, 0.86, 0.46], di: [0.2, 0.2, 1], md: [-0.44, 0.62, 0.1] }) });
  if (s < TP) {
    const q = Math.exp(-b * 9) * Math.cos(b * 30), g = TS.reduce((a, T) => a + (s > T ? Math.exp(-(s - T) * 15) : 0), 0), pr = TS.some(T => s > T - 0.02 && s < T + 0.1);
    C.pase(J(JUB, { x: CRI[0], y: CRI[1] - 0.03 * g, z: CRI[2], aplasta: 1 - 0.14 * q - 0.1 * g, ancho: 1 + 0.05 * q, prieto: pr ? 1 : 0, bw: 0.205 + 0.03 * q, bd: pr ? 0.1 : 0.17, by: 0.05, al: 0.5 + 0.35 * Math.sin(s * 34), atras: 0.2, gy: 0.08 * Math.max(0, q) + 0.05 * g, mi: [0.52, 0.66 + 0.02 * g, 0.42], md: [-0.52, 0.66 + 0.02 * g, 0.42], ti: [0.2, 0.06, -0.3, 1], td: [-0.2, 0.06, -0.3, 1], texto: 0 }, PLAN)); F.chispas(s, TG, [0, 0.95, 0.75], 1.5, 22);
  } else {
    // se despega, planta los pies y saca el cartel
    const u = sale(tramo(s, TP, TP + 0.18)), P = mezcla(CRI, [0.1, 0, -0.15], u), at = tramo(s, TP + 0.16, TP + 0.34), ca = rebote(tramo(s, TC - 0.06, TC + 0.12)), mira = s < TB + 0.02 ? 0 : s < TR ? 1 : 0, par = tramo(s, TR + 0.08, TR + 0.13) - tramo(s, TR + 0.17, TR + 0.22), enc = rebote(tramo(s, TR + 0.2, TR + 0.32)) * (1 - tramo(s, TV - 0.05, TV)), v = tramo(s, TV, D + 0.3), ido = v * v, hu = V.reduce((a, [T]) => a + (s > T ? Math.exp(-(s - T) * 12) : 0), 0);
    C.pase({ x: P[0], y: P[1] + 0.05 * Math.sin(at * PI3) + 2.9 * ido, z: P[2] + 0.5 * ido, aplasta: 1 - 0.12 * Math.sin(at * PI3) + 0.16 * Math.sin(v * PI3) - 0.12 * tramo(s, TV - 0.06, TV) * (1 - v), abre: (mira ? 1.15 : 1.05) * (1 - 0.98 * par), my: mira ? 0.95 : 0, mx: mira ? -0.2 : 0, cejaA: mira ? 0.8 + 0.5 * hu : enc > 0.1 ? 1.25 : 0.5, cejaT: -0.3, bw: s > TV ? 0.2 : enc > 0.2 ? 0.1 : mira ? 0.11 : 0.15, bu: s > TV ? 0.03 : 0.008, bd: s > TV ? 0.17 : mira ? 0.07 + 0.02 * hu : enc > 0.2 ? 0.008 : 0.03, bc: s > TV ? 0.05 : enc > 0.2 ? -0.015 : 0.07, bl: 0.4, bt: 0.3, al: mira || s < TR ? 0.2 + 0.1 * Math.sin(s * 9) : s > TV - 0.02 ? 0.4 + 0.9 * Math.sin(s * 60) : 0.1 + 0.85 * enc, incl: mira ? -0.05 : 0, cart: s > TC - 0.06 && enc < 0.15 && s < TV - 0.06 ? 'WHERE TO?' : null, cu: ca, mi: mezcla([0.52, 0.3, 0.12], [0.62, 0.62, 0.2], enc), md: mezcla([-0.52, 0.3, 0.12], [-0.62, 0.62, 0.2], enc), di: enc > 0.3 ? [1, 0.2, 0.3] : [0, -1, 0.2], dd: enc > 0.3 ? [-1, 0.2, 0.3] : [0, -1, 0.2], pi: enc > 0.3 ? [0, 1, 0.2] : [-1, 0, 0], pd: enc > 0.3 ? [0, 1, 0.2] : [1, 0, 0], fi: enc > 0.3 ? 0.05 : 0.3, fd: enc > 0.3 ? 0.05 : 0.3, ti: [0.15, v > 0 ? 0.04 : 0, v > 0 ? -0.1 : 0.02, v > 0 ? 0.9 : 0], td: [-0.15, v > 0 ? 0.0 : 0, v > 0 ? -0.14 : 0.02, v > 0 ? 0.9 : 0] });
    if (v > 0) F.humo(s, TV, [0.1, 0.05, -0.1, 1], 0.8, 12);
  }
  // los tres sellos en el cristal; al despegarse él, se caen
  [[540, 1150, 790, -0.05], [556, 1326, 830, 0.04], [522, 1500, 710, -0.05]].forEach(([px, py, an, rz], i) => { const T = TS[i]; if (s < T - 0.08) return; const u = tramo(s, T - 0.08, T), k = s < T ? 1 + 1.9 * (1 - u * u) : 1 - 0.09 * Math.sin(tramo(s, T, T + 0.16) * PI3), c = Math.max(0, s - TP + 0.05 - 0.03 * (2 - i)); if (c > 0.42) return; C.sello(i, { px: px + (i - 1) * 260 * c, py: py + 9000 * c * c - 300 * c, ancho: an * k, d: 1.9 - 0.01 * i, rz: rz + (i % 2 ? 2.6 : -2.6) * c, op: s < T ? 0.4 + 0.6 * u : 1 }); });
  // el panel
  if (s > TB - 0.02) { const y = 1.95 + 1.5 * (1 - rebote(tramo(s, TB - 0.02, TB + 0.14))); let k = 0; V.forEach(([T], i) => { if (s >= T) k = i; }); const de = k ? V[k - 1][1] : '', u = tramo(s, V[k][0], V[k][0] + V[k][2]); C.panel({ x: 0, y, z: -1.5, esc: 0.84, de, a: V[k][1], u: s < V[0][0] ? 0 : u, rx: 0.06 }); }
};

// 1 · EL BOCADILLO. Vuela agarrado al pase por encima del mundo (torre, ópera, reloj…) y el contador llega a 10,000 FLIGHTS · y en el asiento 1A viaja un sándwich, con servilleta y cinturón: le sirven champán. Él, orgulloso.
const E1 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, TX = m[1] - 0.1, TB = m[2] + 0.02;
  if (s < TX) {
    const u = s / TX, f = Math.sin(s * 21), bo = 0.05 * Math.sin(s * 7); C.cielo(); X.sombra(2.4, 0, 0.6, 0); camara(W, via(s, [[0, [0.5, 0.9, 4.4], [0.1, 0.86, 0]], [0.3, [0, 0.72, 5.0], [0, 0.66, 0], 'g'], [TX, [-0.1, 0.7, 4.8], [0, 0.64, 0], 'r']]), sacude(s, [[m[0] + 1.18, 0.05]]));
    C.mundo({ y: -1.1, z: -0.5, esc: 1.14, gira: -0.5 + 3.75 * u }); [[-1.7, 1.5, -2.4, 0.9, 3], [1.4, 0.55, -1.8, 0.8, 4], [0.2, 2.0, -3, 1, 2.6], [-0.9, 0.2, -2.6, 0.7, 3.4]].forEach(([x, y, z, k, v]) => { const L = 5.2, q = ((x - v * s + 2.6) % L + L) % L - 2.6; C.nube(q * 1.2, y, z, k); });
    // el pase tira; él, detrás, en horizontal, con su maleta
    const en = 1 - sale(tramo(s, 0, 0.26)), P = [0.36 - 1.2 * en, 0.42 + bo - 1.2 * en], Q = C.pase(J(JUB, { x: P[0], y: P[1], z: 0.3, esc: 0.86, ry: -0.16, rz: -0.14, bw: 0.18, bd: 0.13, bt: 0.3, al: 0.35 + 0.75 * f, atras: 0.3, mi: [0.66, 0.98, 0.1], di: [0.5, 1, 0], pi: [0, 0, 1], fi: 1, md: [-0.56, 0.2, 0.1], dd: [-0.6, -0.8, 0], pd: [0, 0, 1], fd: 0.7, ti: [0.12, 0.06, -0.12, 0.8], td: [-0.16, 0.02, -0.16, 0.8] })), h = Q.punto('md'), ra = 1.02 + 0.06 * Math.sin(s * 7 + 1), R = 0.86, mL = [0.3, 1.86, 0.1], c = Math.cos(-ra), z = Math.sin(-ra), ox = h[0] - R * (mL[0] * c - mL[1] * z), oy = h[1] - R * (mL[0] * z + mL[1] * c), H = C.viajero({ x: ox, y: oy, z: 0.24, rz: -ra, esc: R, cab: [-0.1, 0, 0.5], abre: 1.2, mx: 0.4, my: 0.3, cejaA: 1.1, bw: 0.19, bu: 0.02, bd: 0.12, bt: 0.4, bl: 0.4, bc: 0.08, mi: mL, ci: [1, 0, 0], di: [0.1, 1, 0], pi: [0, 0, -1], fi: 0.9, md: [-0.46, 0.66 + 0.04 * Math.sin(s * 11), 0.1], dd: [0, -1, 0], pd: [1, 0, 0], fd: 0.9, ti: [0.14, 0.04 + 0.08 * Math.sin(s * 15), 0.02, 0.5], td: [-0.12, 0.04 - 0.08 * Math.sin(s * 15), 0.02, 0.5] }), w = H.punto('md'); C.maleta({ x: w[0], y: w[1], z: w[2], bal: -0.7 + 0.14 * Math.sin(s * 11), rz: 0, esc: 0.9 });
    // contador
    const n = 10000 * Math.pow(tramo(s, 0.12, m[0] + 1.16), 2.2), ll = rebote(tramo(s, 0.08, 0.26)), go = Math.exp(-Math.max(0, s - m[0] - 1.18) * 8) * (s > m[0] + 1.18 ? 1 : 0); C.contador({ x: 0, y: -0.11 - 1.4 * (1 - ll), z: 1.1, rx: -0.03, n: Math.min(10000, n), esc: 0.73 + 0.06 * go });
  } else {
    // primera clase: él presenta, orgulloso, a su acompañante… y la cámara descubre quién va en el 1A
    const a = s - TX, TP = m[2] + 0.02; C.cabina(); X.sombra(2.0, 0, 0.8, 0); camara(W, via(s, [[TX, [0.42, 1.16, 2.5], [0.5, 1.02, 0]], [TP, [0.36, 1.16, 2.36], [0.42, 1.03, 0], 'r'], [TP + 0.26, [-0.62, 1.04, 3.06], [-0.55, 0.91, 0], 'g'], [D, [-0.6, 1.0, 2.8], [-0.56, 0.9, 0], 'r']]), sacude(s, [[TP + 0.26, 0.02]]));
    C.bocata({ x: -0.6, y: 0.565, z: 0.14, ry: 0.06, esc: 1.08, rz: 0.012 * Math.sin(s * 5) }); const as = suave(tramo(s, TX + 0.1, TX + 0.5));
    C.viajero({ x: 0.62, y: -0.2, z: 0.1, ry: -0.16, incl: -0.04, cab: [0.1 + 0.08 * Math.sin(as * PI3), -0.42, 0.08], mx: -0.75, my: -0.2, abre: 0.95, risa: 0.7, cejaA: 0.8 + 0.4 * as, cejaT: -0.3, bw: 0.2, bc: 0.15, bd: 0.02, ti: [0.13, 0.22, 0.5, 0], td: [-0.13, 0.22, 0.5, 0], mi: [0.14, 1.12, 0.27], ci: [1, -0.6, 0.2], di: [-1, 0.4, 0.1], pi: [0, 0, -1], fi: 0.1, md: mezcla([-0.42, 0.95, 0.3], [-0.56, 1.14, 0.3], as), cd: [-0.6, -1, 0], dd: [-1, 0.2, 0.3], pd: [0, 1, 0.3], fd: 0 });
    // la copa del pasajero y la mano que sirve
    const u = tramo(s, TP + 0.2, D - 0.04), o = 0.008 * Math.sin(s * 9); C.copa({ x: -1.055, y: 0.735, z: 0.26, esc: 1.2, u: Math.max(0.05, 0.96 * u) }); C.mano({ s: [-2.3, 2.1, 0.9], m: [-1.3, 1.33 + o, 0.34], d: [1, -0.4, 0], p: [0, 0, -1], f: 0.85, c: [-0.4, -1, 0.4] }); C.botella({ x: -1.44, y: 1.4 + o, z: 0.27, rz: -2.05, esc: 0.86 }); if (u > 0 && u < 1) for (let i = 0; i < 10; i++) { const q = i / 9; K.mete(K.ORO, -1.056 - 0.012 * (1 - q), 1.17 - 0.28 * q, 0.268, { esc: 0.0085 }); }
    // el pase, entre los asientos: lo mira… mira a cámara y parpadea
    const mi = s < D - 0.52, par = tramo(s, D - 0.36, D - 0.31) - tramo(s, D - 0.26, D - 0.21); C.pase({ x: 0.0, y: 0.6, z: -0.46, esc: 0.58, mx: mi ? -0.9 : -0.35, my: mi ? -0.3 : 0.05, abre: 1.1 * (1 - par), cejaA: 0.6 + 0.5 * tramo(s, D - 0.54, D - 0.42), bw: 0.12, bd: 0.012, bc: 0.03, al: 0.9 });
  }
};

// 2 · LA CARTA. El avión-hucha despega una y otra vez y pierde monedas por el ala: −$1,000,000 al año; cada vez más flaco · en la puerta, ya con un pie dentro, una mano les tiende un sobre: THE END. · se le cae un ala…
const E2 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, TX = m[1] - 0.06, TN = m[0] + 0.02;
  if (s < TX) {
    const SA = [0.02, 0.8, 1.56], k = s < SA[1] ? 0 : s < SA[2] ? 1 : 2, u = Math.min(1, (s - SA[k]) / 0.74), h = Math.sin(Math.min(1, u) * PI3), fl = Math.min(1, (k + suave(u)) / 3); C.cielo(); X.sombra(2.6, 0, 0.8, 0); camara(W, via(s, [[0, [0.3, 0.9, 5.2], [0, 0.86, 0]], [TX, [-0.1, 0.8, 4.8], [0, 0.78, 0], 'r']]), sacude(s, [[TN, 0.08]]));
    [[-1.9, 1.7, -2.4, 0.9, 3.4], [1.4, 1.2, -1.8, 0.8, 4.4], [0.2, 2.2, -3, 1, 2.6], [-0.9, -0.2, -2.6, 0.9, 3.8], [1.9, -0.5, -2, 1, 4.6]].forEach(([x, y, z, q, v]) => { const L = 5.6, w = ((x - v * s + 2.8) % L + L) % L - 2.8; C.nube(w * 1.2, y, z, q); });
    const P = [-0.1 + 0.1 * (k + suave(Math.min(1, u))), 0.62 + 0.42 * h, 0], gu = 0.02 * Math.sin(s * 40) * (0.4 + fl), H = C.hucha({ x: P[0], y: P[1] + gu, z: P[2], esc: 0.92, ry: 0.62, rx: -0.1 - 0.32 * Math.sin(Math.min(1, u) * 2 * PI3), rz: -0.05 + 0.06 * Math.sin(s * 9), flaco: fl, aplasta: 1 + 0.06 * h, abre: lerp(0.9, 1.25, fl), pup: lerp(1, 0.55, fl), mx: -0.4, my: -0.3 * fl, cejaA: lerp(0.3, 1.1, fl), cejaT: -0.8 * fl, bw: lerp(0.13, 0.085, fl), bu: 0.02 * fl + 0.004, bd: lerp(0.02, 0.1, fl), bc: lerp(0.05, -0.02, fl) }), A = H.punto([-0.86, -0.3, 0.1]);
    // las monedas, por debajo del ala
    for (let i = 0; i < 100; i++) { const T = 0.1 + i * 0.0215, a = s - T; if (a < 0 || a > 1.2) continue; const r = (q) => K.rd(i, q) - 0.5; X.moneda(A[0] - (0.9 + 1.1 * K.rd(i, 1)) * a + 0.16 * r(2) + 0.1, A[1] - 0.1 + 0.4 * r(3) * a - 2.6 * a * a, A[2] + 0.2 * r(4) + 0.5 * a, a * 9 + i, i * 1.3, a * 7, 0.62 + 0.3 * K.rd(i, 5)); }
    X.cae('menos', '−$1,000,000', s, TN, { px: 552, py: 1330, d: 2.2, alto: 170, max: 900, rx: -0.06, rz: -0.025, mat: C.ROJO });
  } else { if (s < TX + 0.02) F.parpadea(t, 0); embarca(C, K, X, F, W, s - TX, e.fin - e.ini - TX + 1.0); }
};

// 3 · LA LETRA PEQUEÑA. (0,9 s de silencio: se le cae la otra ala, «where to?») · FOR LIFE*: al asterisco le salen patas y echa a correr hoja abajo, entre asientos «NOBODY» · cae el mazo y el asterisco salta al plato de la aerolínea: la balanza se inclina · la lupa: «UNLESS WE SAY IT WAS MISUSED. NO REFUND.»
const E3 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, F2 = ESC[2].fin - ESC[2].ini - (ESC[2].seg[0].marcas[1] - 0.06), TX = e.seg[0].ini - 0.1, TJ = m[1] - 0.1, TG_ = m[1] + 0.06, TL = m[3] - 0.08;
  if (s < TX) { embarca(C, K, X, F, W, F2 + s, F2 + TX); return; }
  if (s < TJ) {
    const a = s - TX, TA = 0.34, L = TJ - TX, c = suave(tramo(a, TA + 0.08, TA + 0.56)), y = lerp(3.12, 1.3, c) - 0.95 * tramo(a, TA + 0.5, L), z = lerp(4.9, 4.55, c); C.contrato(); X.sombra(2.6, 0, y, 0); camara(W, [[0.25 * Math.sin(c * PI3) * 0.4, y, z], [0, y, 0]], sacude(s, [[TX + TA, 0.03]]));
    // el asterisco: a su sitio, saca patas, mira a los lados y corre por el pasillo
    const sal = tramo(a, 0.16, 0.28), co = Math.max(0, a - TA), PX = [[0, 0.98, 3.42], [TA, 0.98, 3.42], [TA + 0.26, 0.2, 2.3], [TA + 0.62, -0.05, 1.05], [TA + 1.1, 0.1, 0.1], [L, 0.0, -0.75]]; let P = [PX[0][1], PX[0][2]]; for (let i = 1; i < PX.length; i++) if (a >= PX[i - 1][0]) { const u = tramo(a, PX[i - 1][0], PX[i][0]); P = [lerp(PX[i - 1][1], PX[i][1], u), lerp(PX[i - 1][2], PX[i][2], u)]; } C.aster({ x: P[0] + 0.05 * Math.sin(co * 11), y: P[1] - 0.1 * (1 - sal) + 0.05 * Math.abs(Math.sin(co * 20)) + 0.1 * Math.sin(sal * PI3), z: 0.12 + 0.5 * suave(tramo(a, TA, TA + 0.2)), esc: lerp(0.86, 1, sal), abre: a < 0.16 ? 0.05 : 1.3, mx: a < 0.26 ? -0.8 : a < TA ? 0.8 : -0.2, my: co > 0 ? 0.7 : 0, pup: 0.55, corre: co > 0 ? co * 34 : null, lado: 0.12 * Math.sin(co * 17), bw: 0.055, bu: 0.01, bd: co > 0 ? 0.045 : 0.012, bc: 0 });
    // él, detrás, con la lupa
    const q = a - TA - 0.16, yy = 3.9 - 2.55 * q - 0.35 * Math.max(0, q - 0.5) * 0; if (q > 0) { const f = q * 24, Y = lerp(4.1, P[1] + 0.5, suave(Math.min(1, q / 0.5))), pp = correP(f, 0.24, 0.16), Q = C.pase(J({ x: lerp(-0.6, P[0] * 0.5 - 0.02, Math.min(1, q / 0.4)), y: Y + 0.05 * Math.abs(Math.sin(f)), z: 0.72, esc: 0.62, sinI: 1, sinD: 1, lado: 0.07 * Math.sin(f), abre: 1.2, gB: 1, my: -0.8, cejaA: 0.8, cejaT: 0.35, bw: 0.12, bu: 0.012, bd: 0.07, bt: 0.5, bc: 0.0, gy: 0.05 * Math.abs(Math.sin(f)), mi: [0.62, 0.42, 0.4], di: [0.4, -0.3, 0.6], pi: [-1, 0, 0], fi: 0.9, md: [-0.6, 0.55, -0.1 + 0.25 * Math.sin(f)], dd: [-0.3, 0.6, 0], pd: [1, 0, 0], fd: 0.8 }, pp)), h = Q.punto('mi'); C.lupa({ x: h[0] + 0.1, y: h[1] - 0.3, z: h[2] + 0.05, rz: 2.75, esc: 0.42, txt: 0 }); }
  } else if (s < TL) {
    // el juzgado: el mazo · y el asterisco, que salta al plato de la aerolínea
    const TS = TG_ + 0.62, b = s - TG_, gol = b > 0 ? Math.exp(-b * 8) * Math.cos(b * 34) : 0, c = s - TS, u = c < 0 ? 0.16 * gol : -0.86 * Math.min(1.25, suave(tramo(c, 0, 0.3)) * (1 + 0.24 * Math.exp(-Math.max(0, c - 0.3) * 5) * Math.cos(Math.max(0, c - 0.3) * 15))); C.juzgado(); X.sombra(2.2, 0, 0.8, 0.2);
    camara(W, via(s, [[TJ, [0.1, 0.94, 3.95], [0, 0.84, 0]], [TG_ + 0.12, [0, 0.96, 4.1], [0, 0.88, 0], 'g'], [TS - 0.1, [0, 1.04, 4.35], [0, 0.96, 0], 'r'], [TL, [0.0, 1.06, 4.15], [0, 0.98, 0], 'r']]), sacude(s, [[TG_, 0.12], [TS + 0.02, 0.04]])); C.balanza({ y: 0.07, z: -0.1, u, esc: 0.94 }); const A = C.BAL.plato(-1), B = C.BAL.plato(1), sa = tramo(s, TS - 0.34, TS), tr = c > 0 ? 1 : 0;
    C.hucha({ x: A[0] - 0.05, y: A[1] + 0.17 + 0.05 * Math.max(0, gol), z: A[2], esc: 0.34, ry: 0.42, abre: 1, mx: tr ? 0.7 : 0.2, my: tr ? 0.3 : 0, risa: tr, cejaA: tr ? 0.9 : 0.4, bw: tr ? 0.17 : 0.1, bc: tr ? 0.08 : 0.02, bd: tr ? 0.06 : 0.01, bt: 0.5, al: 0 });
    C.pase({ x: B[0], y: B[1] + 0.02 + 0.06 * Math.max(0, gol), z: B[2] + 0.02, esc: 0.46, sinI: 1, sinD: 1, ry: -0.3, prieto: b > 0 && b < 0.12 ? 1 : 0, abre: tr ? 1.3 : 1.05, ojoG: tr ? 1.12 : 1, pup: tr ? 0.55 : 1, mx: tr ? -0.7 : -0.3, my: tr ? -0.7 : 0, cejaA: tr ? 1.3 : 0.6, cejaT: -0.6, bw: tr ? 0.07 : 0.09, bu: tr ? 0.03 : 0.006, bd: tr ? 0.07 : 0.008, bc: tr ? 0 : 0.01, lado: 0.12 * u, mi: tr ? [0.5, 1.0, 0.1] : [0.46, 0.3, 0.1], md: tr ? [-0.5, 1.0, 0.1] : [-0.46, 0.3, 0.1], di: tr ? [0, 1, 0] : [0, -1, 0], dd: tr ? [0, 1, 0] : [0, -1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: tr ? 0.1 : 0.4, fd: tr ? 0.1 : 0.4 });
    if (sa > 0) { const P0 = [-0.05, 0.08, 1.0], P1 = [A[0] + 0.17, A[1] + 0.03, A[2] + 0.16], P = sa < 1 ? vuelo(P0, P1, sa, 0.22) : P1; C.aster({ x: P[0], y: P[1], z: P[2], esc: 0.44, corre: sa < 1 ? s * 30 : null, abre: 1.2, pup: 0.7, mx: tr ? 0.8 : -0.4, my: tr ? 0.4 : 0.2, bw: 0.07, bu: 0.004, bd: 0.03, bc: 0.05, lado: sa < 1 ? -sa * 6.283 : 0.06 * Math.sin(s * 12) }); }
    const ma = b < 0 ? 0.95 * (1 - Math.pow(tramo(s, TJ, TG_), 2.2)) : 0.05 * Math.max(0, Math.sin(Math.min(1, b / 0.16) * PI3)) + 1.3 * suave(tramo(b, 0.3, 0.52)); if (ma < 1.25) C.mazo({ x: 0 + 0.3 * ma, y: 0.49 + 0.5 * ma, z: 0.62, rz: -0.75 * ma, esc: 1 }); F.humo(s, TG_, [0, 0.12, 0.8, 1], 0.62, 10); if (b >= 0) F.chispas(s, TG_, [0, 0.3, 0.95], 1.1, 14);
  } else lupaC(C, K, X, F, W, s - TL);
};

// 4 · LAS DOCE. (Acaba la lupa: la norma, 1,35 s.) Corte a la cocina a oscuras y se calla la música: lámpara, teléfono, el reloj en las 12:00 y, en la silla de al lado, una gorra de niño que nadie señala. «WHERE TO?» — «NOWHERE. JUST TALK.» El pase se quita la gorra y se sienta a su lado. Sin chistes, sin golpes, un solo plano.

const E4 = function (t, s, e, W, X, F, C, G) {
  if (s < TK) { lupaC(C, W.K, X, F, W, ESC[3].fin - ESC[3].ini - (ESC[3].seg[0].marcas[3] - 0.08) + s); return; }
  cocina0(C, W.K, X, F, W, s - TK, E4M(), KF() + ESC[5].seg[0].ini - 0.2);
};

// 5 · ENVÍO Y BUCLE. (1,5 s más de cocina: por la ventana pasa un avión pequeñito.) Dos móviles se encienden a la vez a las 12:00 en dos casas: «you up?» · «always.» · y por debajo de una puerta asoma él, con las alas pegadas con tirita: WHERE TO? · coge carrerilla, viene a cámara… y sale otra vez de la cartera: fotograma 0.
const E5 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini, q = s - D, TX = e.seg[0].ini - 0.2, TL = TX + 0.16, TA = m[0] + 0.02, TB = m[0] + 0.74, TP = e.seg[0].ini + e.seg[0].dur + 0.06, TF = D - 0.52, TV = TF - 0.52;
  if (s < TX) { cocina0(C, K, X, F, W, KF() + s, E4M(), KF() + TX); return; }
  if (s >= TF) { gancho0(C, K, X, q, {}, W); return; }
  const on = s > TL ? 1 : 0, p = suave(tramo(s, TP, TP + 0.34)), lu = suave(tramo(s, TP + 0.3, TP + 0.6)); C.cuartos({ u: on, puerta: lu }); X.sombra(1.8, 0.4, 0.8, 0); camara(W, via(s, [[TX, [0, 1.0, 4.3], [0, 0.99, 0]], [TP, [0, 1.0, 4.12], [0, 0.99, 0], 'r'], [TP + 0.36, [0.66, 0.72, 1.18], [0.66, 0.6, -1.2], 'g'], [TV, [0.66, 0.72, 1.06], [0.66, 0.6, -1.2], 'r'], [TF, [0.66, 0.76, 1.16], [0.66, 0.72, -1.2], 'r']]));
  const fu = tramo(s, TP + 0.02, TP + 0.2), vb = (T) => { const a = s - T; return a > 0 && a < 0.3 ? 0.035 * Math.sin(a * 90) * (1 - a / 0.3) : 0; }; if (fu < 1) [[-0.4, TA, TL], [0.4, TB, TL]].forEach(([x, T, L], i) => C.movil(i, { x: x + 0.6 * fu * fu * (i ? -1 : -1), y: 0.565 - 1.6 * fu * fu, z: 1.4, rx: -0.07, rz: vb(L) + vb(T), on: s < L ? 0 : s < T ? 1 : 2 })); if (on && fu < 0.5) [-0.4, 0.4].forEach(x => X.halo({ x, y: 1.05, z: 1.25, esc: 1.5, op: 0.3, color: 0x7aa8ff }));
  // se cuela por debajo de la puerta, plano como una tarjeta, y se levanta de un brinco
  const T0 = TP + 0.3, a = s - T0; if (a < 0) return; const de = suave(tramo(a, 0, 0.24)), le = rebote(tramo(a, 0.24, 0.46)), ca = rebote(tramo(a, 0.46, 0.64)), an = suave(tramo(s, TV - 0.2, TV)), v = tramo(s, TV, TF), w = v * v * (0.4 + 0.6 * v), E = 0.62, Z = lerp(-1.62 + 0.0, -0.86, de), pp = v > 0 ? null : an > 0 ? correP(s * 30, 0.12, 0.08) : null;
  C.pase(J(v > 0 ? J(JUB, PLAN, { mi: [0.5, 0.72, 0.42], md: [-0.5, 0.72, 0.42], ti: [0.17, 0.1, -0.34, 1.0], td: [-0.17, 0.12, -0.3, 1.0] }) : { abre: 1.12 * K.parpadea(s, 0.4), ojoG: 1.04, cejaA: 0.9, cejaT: -0.35, bw: 0.17, bu: 0.012, bd: 0.07, bt: 0.45, bc: 0.075, rubor: 0.7, ti: pp ? pp.ti : [0.15, 0, 0.02, 0], td: pp ? pp.td : [-0.15, 0, 0.02, 0] }, { x: 0.66 - 0.0 * w, y: 0.03 * (1 - le) + 0.16 * Math.sin(tramo(a, 0.24, 0.42) * PI3) + 0.42 * w, z: lerp(Z + 0.69 * E * (1 - le) * 0.6, 0.5, w) - 0.16 * an * (1 - w), rx: -1.5708 * (1 - le) + 0.24 * w, fondo: lerp(0.1, 1, le), esc: E, tir: 1, aplasta: 1 - 0.12 * an * (1 - v) + 0.05 * Math.sin(v * PI3), al: v > 0 ? 0.4 + 0.7 * Math.sin(s * 46) : 0.25 + 0.32 * Math.sin(s * 24) * ca, atras: 0.3, cart: v > 0 || an > 0.45 ? null : ca > 0.01 ? 'WHERE TO?' : null, cu: ca * (1 - 0.7 * an), rz: 0.05 * Math.sin(s * 8) * (1 - v) * le }));
};


// ——— efectos de sonido; todos salen de las marcas (las mismas cuentas que en las escenas). El hilo: una melodía propia que se queda sin acompañamiento con la carta, se corta EN SECO al llegar a la cocina (ahí solo hay un tictac y un avión muy lejos) y vuelve despacito con los móviles ———
const golpes = (L) => {
  const TK = 1.35, a = L.escenas.map(e => ({ i: e.ini, D: e.fin - e.ini - 0.3, F: e.fin - e.ini, M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res), ini: e.seg[0].ini, v: e.seg[0].ini + e.seg[0].dur })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  pon(0, 0, 'pas-mus-a', 0.088); pon(3, a[3].ini - 0.1, 'pas-mus-b', 0.1); pon(5, a[5].F - 4.43, 'pas-mus-c', 0.082);
  { pon(0, 0.0, 'pas-fiu', 0.062); pon(0, 0.33, 'pas-cristal', 0.24); [0.42, 0.68, 0.94].forEach((t, i) => pon(0, t - 0.01, 'pas-sello' + (i + 1), 0.4)); pon(0, 1.1, 'pas-despega', 0.084); pon(0, 1.28, 'pas-ding', 0.054); pon(0, 1.42, 'pas-panel', 0.18); [[1.4, 'flaps'], [1.74, 'flaps'], [2.03, 'flaps'], [2.32, 'flaps-largo']].forEach(([t, n]) => pon(0, t, 'pas-' + n, 0.083)); pon(0, 2.79, 'pas-plink', 0.06); pon(0, 2.9, 'pas-hum', 0.075); pon(0, 3.02, 'pas-despegue', 0.09); }
  { const { M: m, D } = a[1], TX = m[1] - 0.1, TP = m[2] + 0.02; pon(1, 0, 'pas-viento', 0.1, TX); pon(1, 0.12, 'pas-contador', 0.12); pon(1, TX, 'pas-plink', 0.053); pon(1, TP + 0.02, 'whoosh', 0.1); pon(1, TP + 0.26, 'pas-tachan', 0.09); pon(1, TP + 0.3, 'pas-champan', 0.08, D + 0.25); pon(1, D - 0.35, 'pas-plink', 0.055); }
  { const { M: m } = a[2], TX = m[1] - 0.06; pon(2, 0, 'pas-motor', 0.12, TX); pon(2, 0.1, 'pas-monedas', 0.07, TX); pon(2, 0.12, 'pas-oinc', 0.045); pon(2, m[0] + 0.01, 'pas-menos', 0.4); pon(2, TX + 0.02, 'pas-brincos', 0.14); pon(2, TX + 0.68, 'pas-papel', 0.08); pon(2, TX + 1.46, 'pas-papel', 0.075); pon(2, TX + 1.88, 'pas-sobre', 0.12); pon(2, TX + 2.62, 'pas-ala1', 0.12); pon(2, TX + 3.3, 'pas-ala2', 0.13); pon(2, TX + 3.72, 'pas-ding-bajo', 0.07); }
  { const { M: m, ini } = a[3], TX = ini - 0.1, TG = m[1] + 0.06, TS = TG + 0.62, TL = m[3] - 0.08; pon(3, TX, 'pas-rollo', 0.12); pon(3, TX + 0.16, 'pas-salta', 0.07); pon(3, TX + 0.36, 'pas-patitas', 0.08, m[1] - 0.1); pon(3, TG - 0.01, 'pas-mazo', 0.5); pon(3, TS - 0.34, 'pas-brinco', 0.033); pon(3, TS, 'pas-balanza', 0.125); pon(3, TL + 0.02, 'pas-lupa', 0.13); pon(3, TL + 1.62, 'pas-lupa2', 0.1); }
  { const { M: m } = a[4], T1 = m[4] - 0.12; pon(4, TK, 'pas-tictac', 0.2); pon(4, TK + 1.02, 'pas-auricular', 0.12); pon(4, TK + 1.2, 'pas-tono', 0.02); pon(4, T1 + 0.05, 'pas-gorra', 0.05); pon(4, T1 + 0.95 + 0.7, 'pas-sienta', 0.08); }
  { const { M: m, F, ini, v } = a[5], TX = ini - 0.2, TL = TX + 0.16, TP = v + 0.06, TF = F - 0.52, TV = TF - 0.52; pon(5, TX - 2.35, 'pas-avion-lejos', 0.06, TX + 0.02); pon(5, TL, 'pas-vibra', 0.09); pon(5, m[0] + 0.02, 'pas-msg1', 0.065); pon(5, m[0] + 0.74, 'pas-msg2', 0.065); pon(5, TP, 'whoosh', 0.09); pon(5, TP + 0.3, 'pas-desliza', 0.12); pon(5, TP + 0.54, 'pas-levanta', 0.085); pon(5, TP + 0.76, 'pas-ding', 0.09); pon(5, TV - 0.02, 'pas-viene', 0.13); pon(5, TF + 0.14, 'pas-cartera', 0.12); }
  return g;
};

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar(); W.F.empieza(); W.V.empieza(); W.G.empieza(); W.PAS.empieza(t); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, W.F, W.PAS, W.G, W.V); W.PAS.acaba(); W.G.acaba(); W.V.acaba(); W.F.acaba(); X.cierra();
};

const pildoras = { 'en-first-class-for-life': pildora3d({ slug: 'en-first-class-for-life', cuenta: 'en', voz: VOZ_ELEVEN,
  T: { en: { titulo: 'First class for life', guion: GUION } },
  fijo: () => '<div class="hud i fmt">TRUE STORY</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
  cssExtra: CSS, scriptExtra: 'const SIN_TABLERO = 1, PI3 = Math.PI;\n' + PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + VIV.SCRIPT + '\n' + GEM.SCRIPT + '\n' + CAR.SCRIPT + '\n' + PAS.SCRIPT + '\n' + COMUN + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ["E5", E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
  escenas: ESCENAS, tres: TRES, golpes, cola: 2.5, corte2d: 'seco', sonidos: { escena: null }, musica: false, pausas: { 3: { dur: 1.0 }, 4: { dur: 3.1 }, 5: { dur: 1.7 } }, texto: { en: TEXTO } }) };
module.exports = { pildoras, GUION, PALABRAS };
