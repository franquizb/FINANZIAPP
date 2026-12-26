// Formato extenso (≈34 s) · @finanziapp.es (España), en 3D (tres.js + _paquete3d.js + _familia3d.js + _cara3d.js + _cabalgata3d.js + _taco3d.js + _peseta3d.js). Sale el sábado 9-ene-2027, 12:15 de Madrid.
// es-500-pesetas · «Una mujer se encuentra casi quinientos euros en un cajero. Y los entrega.» La peseta que vive dentro del Código Civil y no se ha jubilado: la ley todavía calcula en pesetas la recompensa. Guion, fuentes y portada: guiones/2027-01-es-500-pesetas.md.
// LA PESETA ES DE DISEÑO PROPIO: sin efigie, sin escudo y sin letras de ninguna moneda que haya existido; los billetes y el cajero, también, y sin marca. No se dice el banco ni el barrio de la mujer. No se dice «te toca el 10 %» a secas (es el 10 % de las primeras
// 2.000 pesetas y el 5 % del resto), ni «vas a la cárcel» (la pena es de multa, y «puede ser»). Voz ya grabada (VOZ_ELEVEN): no cambiar ni una coma de las frases.
//
// Fuentes (leídas el 25 y el 26-dic-2026; copias en el taller):
// - Noticias de Navarra (7-9-2023): «Una vecina de Pamplona encontró hace dos años una cantidad cercana a 500 euros al lado de un cajero automático […] y los entregó en la Jefatura Superior de Policía de Navarra, donde ahora, al no haber sido reclamado el dinero, le ha sido entregado».
//   https://www.noticiasdenavarra.com/sucesos/2023/09/07/policia-entrega-mujer-pamplona-500-7226639.html
// - Onda Vasca (7-9-2023): los devolvió «a mediados de agosto de 2021»; «se ha procedido a aplicar el artículo 615 del Código Civil». https://www.ondavasca.com/una-pamplonesa-recibe-los-cerca-de-500-euros-que-encontro-en-un-cajero-hace-dos-anos/
// - Código Civil, arts. 615 y 616 («la décima parte de la suma […]. Cuando el valor del hallazgo excediese de 2.000 pesetas, el premio se reducirá a la vigésima parte en cuanto al exceso»). https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763
// - Código Penal, art. 254 («se apropiare de una cosa mueble ajena, será castigado con una pena de multa de tres a seis meses»; hasta 400 euros, de uno a dos). https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444
// - Cataluña: art. 542-22 de su Código Civil (seis meses). https://www.boe.es/buscar/act.php?id=BOE-A-2006-11130
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), CAR = require('./_cara3d'), CAB = require('./_cabalgata3d'), TAC = require('./_taco3d'), PES = require('./_peseta3d');

const PTA = 166.386, r2 = (x) => Math.round(x * 100) / 100, premio = (e) => r2(2000 / PTA * 0.10 + (e - 2000 / PTA) * 0.05);
cuadra('sale el sábado 9/1/2027', new Date(Date.UTC(2027, 0, 9)).getUTCDay(), 6);
cuadra('500 € en pesetas', Math.round(500 * PTA), 83193);
cuadra('2.000 pesetas en euros', r2(2000 / PTA), 12.02);
cuadra('premio por 500 €', premio(500), 25.6);
cuadra('premio por 50 €', premio(50), 3.1);
cuadra('premio por 1.000 €', premio(1000), 50.6);
cuadra('el tique del súper', r2(1.30 + 6.42 + 2.15 + 2.15), 12.02);

const TEXTO = `Sí, en 2027 la ley sigue contando en pesetas. Artículo 616. 🪙

Pamplona, agosto de 2021: una vecina encuentra casi 500 € en un cajero y los lleva a la policía. Nadie los reclama en dos años y, en septiembre de 2023, se los dan: ya son suyos.

Qué hacer si te encuentras dinero:

1. Si hay un nombre, se devuelve a su dueño. Si es en un cajero, avisa también al banco.
2. Si no lo hay, llévalo al ayuntamiento o a la policía y pide el resguardo.
3. Si en dos años no aparece nadie, es tuyo. Cuentan desde que el ayuntamiento lo anuncia por segunda vez, y puede haber gastos de custodia.

¿Y si aparece el dueño? Te debe una recompensa, pero no es «el 10 %», como se suele decir. Es el 10 % de las primeras 2.000 pesetas (12,02 €) y el 5 % del resto:

· por 50 €, 3,10 €
· por 500 €, 25,60 €
· por 1.000 €, 50,60 €

Quedártelo sabiendo que es de otro puede ser apropiación indebida. La pena es de multa.

En Cataluña manda su propia ley: seis meses de espera y un 10 % de recompensa, menos en las cantidades muy altas.

¿Quién de tu casa lo sigue pasando todo a pesetas?

Contenido educativo, no es asesoramiento legal.

Fuentes: Código Civil, arts. 615 y 616; Código Penal, art. 254; Código Civil de Cataluña, art. 542-22; Noticias de Navarra y Onda Vasca (7-9-2023). Consultado el 26-12-2026.

#pesetas #dineroencontrado #pamplona #finanzaspersonales #sabiasque`;

const GUION = [
  [0, 'Una mujer §se encuentra casi *{{500 euros|quinientos euros}}* §en un *cajero*. §Y los *entrega*.'],
  [1, '*Pamplona*. §Pasan *dos años*, §no los reclama *nadie*… §y la *policía* §se los da: §*son suyos*.'],
  [2, 'No es un premio: §es el *Código Civil*. §Lo que encuentras, §*lo entregas*. §Y si en *dos años* §no sale el dueño, §*para ti*.'],
  [3, '¿Y si *sale*? §Te debe una *recompensa*. §Pero agárrate, §que la ley todavía la calcula §en *pesetas*. §De *{{500 euros|quinientos euros}}*, §te tocan *{{25,60|veinticinco con sesenta}}*.'],
  [4, '¿Y *quedártelos* §sin decir nada? §Eso *puede ser delito*.'],
  [5, 'Mándaselo a quien §todavía lo pasa *todo* §a *pesetas*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .04em; } #sub { text-shadow: 0 2px 14px rgba(0,0,0,.95), 0 0 5px rgba(0,0,0,.9); }
  #sub > div { margin: 0 -90px; padding: 30px 90px; background: radial-gradient(closest-side, rgba(7,11,22,.6) 0%, rgba(7,11,22,.42) 58%, rgba(7,11,22,0) 100%); } #sub .w.luego { opacity: .7; }
  .vin { background: radial-gradient(140% 90% at 50% 48%, transparent 64%, rgba(3,5,12,.26) 100%), linear-gradient(rgba(7,11,22,.62) 0%, rgba(7,11,22,.46) 18%, transparent 31%, transparent 85%, rgba(7,11,22,.42) 100%); }
  .nota { position: absolute; left: 50%; top: 1500px; font: 700 32px/1.36 ${MONO}; color: #e3e9f5; background: rgba(7,11,22,.88); border-radius: 12px; padding: 10px 20px; opacity: 0; text-align: center; white-space: nowrap; }
  .bo { position: absolute; left: 50%; top: 600px; padding: 14px 38px 20px; border-radius: 46px; background: #fffdf6; border: 7px solid #1b1430; color: #1b1430; font-size: 74px; line-height: 1.08; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; text-align: center; box-shadow: 0 12px 40px rgba(0,0,0,.35); }
  .bo:before { content: ''; position: absolute; left: var(--c, 50%); bottom: -47px; border: 23px solid transparent; border-top-color: #1b1430; } .bo:after { content: ''; position: absolute; left: calc(var(--c, 50%) + 8px); bottom: -28px; border: 15px solid transparent; border-top-color: #fffdf6; }
  .bo.ar:before { bottom: auto; top: -47px; border-top-color: transparent; border-bottom-color: #1b1430; } .bo.ar:after { bottom: auto; top: -28px; border-top-color: transparent; border-bottom-color: #fffdf6; }
  .bo.pta { background: #ffe39a; } .bo.pta:after { border-top-color: #ffe39a; } .bo.pta.ar:after { border-top-color: transparent; border-bottom-color: #ffe39a; }
  .bo.eur { background: #d6ecff; } .bo.eur:after { border-top-color: #d6ecff; }
  .bo b { color: #a8174a; } .bo i { position: absolute; left: var(--d, 80%); bottom: -47px; border: 23px solid transparent; border-top-color: #1b1430; } .bo i:after { content: ''; position: absolute; left: -15px; top: -23px; border: 15px solid transparent; border-top-color: #ffe39a; }
`;
const nota = (txt, st) => `<div class="nota" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`, bo = (cls, txt, st) => `<div class="bo ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;

const ESCENAS = [
  // 0 · La peseta: ¡QUIETA ESA MANO! · ¿Y ESO EN PESETAS?
  { html: () => bo('pta ar', '¡QUIETA<br>ESA MANO!', 'left:43%;top:1236px;font-size:92px;--c:40%') + bo('pta ar', '¿Y ESO<br>EN <b>PESETAS</b>?', 'left:43%;top:1236px;font-size:92px;--c:40%'), anim: function (s, e, el) { const q = T0(e), b = el.querySelectorAll('.bo'); ver(b[0], s, q.b1, q.b2 - 0.03); ver(b[1], s, q.b2 + 0.02, q.tE + 0.1); } },
  // 1 · ¡83.193 PESETAS!
  { html: () => bo('pta', '¡<b>83.193</b> PESETAS!', 'left:47%;top:520px;font-size:86px;--c:26%'), anim: function (s, e, el) { const q = T1(e); ver(el.querySelector('.bo'), s, q.tB, q.tS - 0.02); } },
  // 2 · Notas del camino
  { html: () => nota('En el ayuntamiento o la policía', 'top:1530px;font-size:36px') + nota('En Cataluña, 6 meses', 'top:1530px;font-size:36px'), anim: function (s, e, el) { const q = T2(e), n = el.querySelectorAll('.nota'); ver(n[0], s, q.t2 + 0.2, q.t3 - 0.02); ver(n[1], s, q.t3 + 0.2, q.t4 + 0.3); } },
  // 3 · El dueño · el coro · la pregunta del euro
  { html: () => bo('ar', '¡MIS 500 €!', 'left:50%;top:500px;font-size:112px;--c:46%') + bo('eur', '¿Y ESO CUÁNTO ES?', 'left:47%;top:470px;font-size:80px;--c:13%') + bo('pta', '¿Y ESO EN <b>PESETAS</b>?<i></i>', 'left:50%;top:470px;font-size:84px;--c:42%;--d:84%') + bo('eur', '¿Y TÚ CUÁNDO<br>TE JUBILAS?', 'left:35%;top:452px;font-size:76px;--c:30%') + bo('pta', 'CUANDO CAMBIEN<br>LA LEY.', 'left:59%;top:650px;font-size:80px;--c:70%'), anim: function (s, e, el) { const q = T3(e), b = el.querySelectorAll('.bo'); ver(b[0], s, q.d1, q.tO - 0.03); ver(b[1], s, q.c1, q.c2 - 0.02); ver(b[2], s, q.c2, q.tZ - 0.04); ver(b[3], s, q.j1); ver(b[4], s, q.j2); } },
  // 4 · La multa (y las colas del euro)
  { html: () => bo('eur', '¿Y TÚ CUÁNDO<br>TE JUBILAS?', 'left:35%;top:452px;font-size:76px;--c:30%') + bo('pta', 'CUANDO CAMBIEN<br>LA LEY.', 'left:59%;top:650px;font-size:80px;--c:70%') + nota('Código Penal, art. 254: multa', 'top:1494px;font-size:38px'), anim: function (s, e, el) { el.style.opacity = 1; const q = T4(e), b = el.querySelectorAll('.bo'); [0, 1].forEach(i => { if (!b[i]) return; b[i].style.opacity = s < X4 - 0.02 ? 1 : 0; b[i].style.transform = 'translateX(-50%)'; }); ver(el.querySelector('.nota'), s, q.d2 + 0.3, q.tC - 0.04); } },
  // 5 · El señor del tique
  { html: () => bo('', '¡ESTO SON DOS MIL<br><b>PESETAS</b>!', 'left:52%;top:462px;font-size:84px;--c:74%'), anim: function (s, e, el) { const q = T5(e); ver(el.querySelector('.bo'), s, q.tT + 0.14, q.tZ + 0.02); } }
];

// ——— instantes de cada escena: los usan la animación (en la página) y los sonidos (aquí) ———
const TIEMPOS = `
const X4 = 0.86, X5 = 2.05;   // colas: «CUANDO CAMBIEN LA LEY.» y el cartel para la captura (la voz espera)
const fvoz = (e) => e.seg[0].ini + e.seg[0].dur;
const T0 = (e) => { const R = e.seg[0].res; return { q1: 0.3, q2: 0.56, tG: 0.94, tL: 1.2, tA: 1.62, b1: 1.74, b2: 2.44, tE: R[2].ini - 0.1 }; };
const T1 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { tP: 0.2, tO: 0.36, tB: 0.46, tS: M[0] + 0.24, tF: M[2] - 0.08, tH: M[3] - 0.1, tK: R[4].ini - 0.03, tY: R[4].ini + 0.28, y1: M[0] + 0.95, y2: M[0] + 1.85 }; };
const T2 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { c0: 0.12, c1: 0.62, tL: R[0].ini - 0.06, tU: R[0].ini + 0.5, t1: M[1] + 0.02, t2: M[2] - 0.06, t3: R[2].ini - 0.08, t4: R[3].ini - 0.08 }; };
const T3 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { d0: 0.5, d1: 0.44, tO: M[0] - 0.05, c1: M[0] + 0.12, c2: R[1].ini + 0.26, tZ: M[1] - 0.04, n1: M[2] - 0.12, n2: M[3] - 0.3, s1: R[2].ini + 0.16, tS: M[4] - 0.1, n3: M[4] + 0.12, tR: R[4].ini - 0.22, tD: R[4].ini + 0.5, j1: R[4].ini + 0.66, j2: fvoz(e) + 0.02 }; };
const T4 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { t0: X4, tA: M[0] - 0.12, tM: M[0] + 0.3, tE: M[0] + 0.62, d1: M[1] - 0.05, d2: R[1].ini - 0.05, tC: fvoz(e) + 0.1 }; };
const T5 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, f = fvoz(e); return { D, tT: M[0] - 0.06, tK: R[1].ini - 0.02, tZ: f + 0.12, tW: f + 0.52, tL: f + 0.82, tH: f + 1.0 }; };
`;
const TI = new Function(TIEMPOS + 'return { X4, X5, T0, T1, T2, T3, T4, T5, fvoz };')();

// ——— ayudas de la página ———
const POSES = `
const LIENZO = document.getElementById('c3d'), borra = (h, v) => { const a = Math.round(h || 0), b = Math.round(v || 0), f = document.getElementById('bar-f'); if (a < 2 && b < 2) { if (LIENZO.style.filter) LIENZO.style.filter = ''; return; } f.setAttribute('stdDeviation', a + ' ' + b); LIENZO.style.filter = 'url(#bar)'; };
const pico = (s, t0, d) => Math.max(0, 1 - Math.abs(s - t0) / d), une = Object.assign, mix = (a, b, u) => { const m = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k], y = b[k]; m[k] = Array.isArray(x) && Array.isArray(y) ? mezcla(x, y, u) : typeof x === 'number' || typeof y === 'number' ? lerp(x == null ? (W3.K.DEF[k] || 0) : x, y == null ? (W3.K.DEF[k] || 0) : y, u) : x === undefined ? y : y === undefined ? x : u < 0.5 ? x : y; } return m; };
const PUL3 = (c, e) => W3.X.pulido(c, { roughness: 0.3, envMapIntensity: 0.4, emissive: e, emissiveIntensity: 0.62 }), AMAR = [PUL3(0xffb300, 0xd98400)], ROJV = [PUL3(0xff4a3a, 0xd81a10)], VERDV = [PUL3(0x22c964, 0x0f9a48)], TINTA = new W3.X.T.MeshBasicMaterial({ color: 0x1a1430 });
const MUDAS = new Set(), muda = (k, m) => { if (MUDAS.has(k)) return; MUDAS.add(k); W3.S.traverse(o => { if (o.isMesh && (o.material === m || o.material === TINTA)) o.castShadow = false; }); };
const golpeT = (k, txt, s, t0, o, w, n) => { if (s < t0 - 0.13) return; W3.X.cae(k, txt, s, t0, o); const N = n || 12; for (let i = 0; i < N; i++) { const a = i / N * 6.2832; W3.X.cae(k + 'o' + i, txt, s, t0, Object.assign({}, o, { px: o.px + w * Math.cos(a), py: o.py + w * Math.sin(a), d: o.d + 0.035, mat: TINTA })); } muda(k + txt, o.mat); };
// caras de la peseta
const FINA = { abre: 0.92, cejaA: 0.5, bc: 0.03, rubor: 0.8 }, MANDA = { abre: 1.12, cejaA: 0.9, cejaT: 0.5, bw: 0.085, bu: 0.03, bd: 0.05, bc: -0.01, bt: 0.4, tiembla: 1 }, MIRA = { gaf: 1, ojoG: 1.16, abre: 1.1, cejaA: 1.3, cejaD: 0.02, bw: 0.045, bu: 0.012, bd: 0.02, bc: 0.0 }, CONTENTA = { abre: 0.95, risa: 0.7, cejaA: 1, bw: 0.12, bu: 0.012, bd: 0.05, bc: 0.05, rubor: 1 }, GUASA = { abre: 0.6, my: 0.05, cejaA: 0.7, cejaD: 0.03, bw: 0.08, bu: 0.006, bd: 0.006, bc: 0.035 };
const BAST = { baston: 1, mi: [0.5, 0.78, 0.3], di: [-0.3, 0.3, 1], pi: [-1, 0, 0], fi: 0.8 };
const habla = (s, t0, t1, P) => (s > t0 && s < t1 ? une({}, P, { bu: 0.012 + 0.02 * Math.abs(Math.sin((s - t0) * 17)), bd: 0.015 + 0.05 * Math.abs(Math.sin((s - t0) * 17 + 0.4)) }) : P);
const CAM0 = [[0, 1.08, 4.95], [0, 0.98, 0]], MANO0 = { S: [1.75, -0.2, 2.5], H: [0.78, 0.5, 1.35] };
const ATM = { mx: 0.55, my: -0.45, abre: 1.0, cejaA: 0.7, cejaD: 0.02, bw: 0.32, bu: 0.05, bd: 0.09, bc: 0.05, lengua: 1 };
`;

// 0 · Gancho: 0,00 el cajero saca la lengua, un abanico de billetes, y una mano se acerca · 0,3 500 €. ¿TE LOS QUEDAS? · 0,94 la mano tira de ellos · 1,2 ¡PLOF!, el CÓDIGO CIVIL corta el paso · 1,6 se abre como una puerta: «¡QUIETA ESA MANO!» · 2,4 se pone las gafas: «¿Y ESO EN PESETAS?» · y los entrega
const E0 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { q1, q2, tG, tL, tA, b1, b2, tE } = T0(e), D = e.fin - e.ini - 0.3; A.calle(); const z = s - tL, ti = 1 - Math.pow(1 - tramo(s, tG + 0.05, tG + 0.26), 2.4), da = suave(tramo(s, tE, tE + 0.3)), hel = s > tA && s < tE ? 1 : 0;
  // la mano: se acerca de puntillas, agarra, tira… y se queda helada; al final los entrega
  const Ha = [0.36, 0.86, 0.98], Hb = [0.64, 0.74, 2.25], Hc = [0.46, 0.64, 2.7]; let H = s < tG ? mezcla(MANO0.H, Ha, Math.pow(tramo(s, 0, tG), 1.3)) : mezcla(mezcla(Ha, Hb, ti), Hc, da); H = [H[0] + hel * 0.012 * Math.sin(s * 52) + (s < tG ? 0.03 * Math.sin(s * 14) : 0), H[1] + (s < tG ? 0.03 * Math.abs(Math.sin(s * 11)) : 0), H[2]];
  C.manos(1, mezcla(MANO0.S, [1.55, -0.25, 3.0], ti), H, { di: mezcla([-1, 0.3, -0.2], [-0.25, 1, 0], ti), pi: mezcla([0, 1, 0.3], [-0.6, 0, 1], ti), fi: s < tG ? 0.14 + 0.1 * Math.sin(s * 13) : 0.72 - 0.4 * da });
  const suel = s > tG + 0.04; A.cajero(une({ t }, ATM, suel ? { lengua: 0, abre: 1.3, pup: 0.6, mx: 0.75, my: -0.2, cejaA: 1.6, cejaT: -0.5, bw: 0.24, bu: 0.1, bd: 0.12, aplasta: 1 + 0.05 * Math.sin((s - tG) * 26) * Math.exp(-(s - tG) * 5) } : { mx: lerp(0.8, 0.35, tramo(s, 0, tG)), my: -0.5, aplasta: 1 + 0.012 * Math.sin(s * 15), cejaD: 0.02 + 0.03 * tramo(s, 0.4, 0.8) }));
  if (suel) A.abanico({ x: lerp(0, H[0] - 0.05, ti), y: lerp(1.0, H[1] + 0.12, ti), z: lerp(0.46, H[2] + 0.02, ti), rz: lerp(0, -PI * 0.97, ti), esc: lerp(1, 0.66, ti), abre: lerp(1, 0.72, ti), t: hel ? s * 5 : t });
  // el libro, desde el cielo
  if (s > tL - 0.17) { const ca = tramo(s, tL - 0.17, tL); A.libro({ x: 0, y: 4.4 * (1 - ca * ca) + (z > 0 ? 0.12 * Math.abs(Math.sin(z * 15)) * Math.exp(-z * 8) : 0), z: 1.2, esc: 0.86, abre: rebote(tramo(s, tA, tA + 0.22)), rz: z > 0 ? 0.035 * Math.sin(z * 26) * Math.exp(-z * 6) : 0.14 * (1 - ca), polvo: z < 0.03 ? 1 : 0 }); if (z > 0) { [-0.7, 0, 0.7].forEach((x, i) => { F.humo(s, tL + 0.01 * i, [x, 0.05, 1.75], 0.85, 14); F.humo(s, tL + 0.03 * i, [x * 0.9, 1.85, 1.3], 0.6, 12, [0, 0.4], 0.9); }); } }
  // y su inquilina
  if (s > tA + 0.02) { const sa = rebote(tramo(s, tA + 0.03, tA + 0.27)), g = suave(tramo(s, b2 - 0.06, b2 + 0.14)), gol = Math.exp(-(s - tA - 0.2) * 7) * Math.sin((s - tA - 0.2) * 26) * (s > tA + 0.2 ? 1 : 0), P1 = une({}, MANDA, { mx: 0.75, my: -0.1 }), P2 = une({}, MIRA, { mx: 0.95, my: -0.15, cab: [0.1, 0.34, -0.1], incl: 0.06, lado: -0.05 }), P3 = une({}, CONTENTA, { gaf: 1, mx: 0.8, my: -0.3, cab: [0.12 + 0.1 * Math.sin(s * 15), 0.2, 0] }); let P = habla(s, b1, b1 + 0.55, P1); if (g > 0) P = mix(P1, habla(s, b2 + 0.06, b2 + 0.62, P2), g); if (da > 0) P = mix(P2, P3, da);
    const ap = 1 - g; A.peseta(une({ t, x: lerp(0, -0.17, sa), y: lerp(0.14, 0, tramo(s, tA + 0.08, tA + 0.2)), z: lerp(1.15, 1.95, sa), esc: 0.8, aplasta: 1 + 0.09 * gol }, BAST, { mi: mezcla([0.5, 0.78, 0.3], [0.5, 0.9, 0.42], ap), bR: 1.42 * ap + 0.05 * gol, bX: 0, md: s < b2 ? [-0.52, 0.62, 0.25] : mezcla([-0.52, 0.62, 0.25], [-0.36, 1.36, 0.42], g * (1 - da)), dd: s < b2 ? [0.6, 0.2, 0.6] : [0.5, 0.9, 0], pd: s < b2 ? [0.2, 1, 0] : [0.4, 0, -1], fd: 0.55 }, P)); }
  camara(W, via(s, [[0, ...CAM0], [q1, [0, 1.08, 4.85], [0, 0.98, 0], 'r'], [q1 + 0.26, [0, 1.1, 5.95], [0, 0.9, 0], 'g'], [tL - 0.04, [0, 1.1, 5.7], [0, 0.88, 0], 'r'], [tL + 0.14, [0, 1.2, 6.15], [0, 0.98, 0], 'g'], [tA, [0, 1.2, 5.95], [0, 0.98, 0], 'r'], [tA + 0.28, [0.14, 1.25, 5.85], [0.14, 0.98, 0], 'g'], [b2, [0.16, 1.25, 5.65], [0.16, 0.98, 0], 'r'], [D + 0.3, [0.18, 1.25, 5.3], [0.18, 0.96, 0], 'r']]), sacude(s, [[tG + 0.06, 0.03], [tL, 0.15], [tA + 0.2, 0.03]]));
  if (s < tL - 0.03) { golpeT('e1', '500  €.', s, q1, { px: 540, py: 1330, d: 1.5, alto: 176, max: 880, rz: 0.012, mat: AMAR[0] }, 12, 12); golpeT('e2', '¿TE  LOS  QUEDAS?', s, q2, { px: 540, py: 1494, d: 1.48, alto: 120, max: 930, rz: 0.012, mat: AMAR[0] }, 11, 12); }
};

// 1 · Pamplona: del cajón de los sellos asoma la peseta, «¡83.193 PESETAS!» · el sobre espera de AGOSTO DE 2021 a SEPTIEMBRE DE 2023, con su telaraña y su bigote de polvo · ¡PUM!: SON SUYOS
const E1 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { tP, tO, tB, tS, tF, tH, tK, tY, y1, y2 } = T1(e), D = e.fin - e.ini - 0.3; borra(95 * pico(s, tS, 0.05), 0);
  if (s < tS) {   // ——— el mostrador
    A.oficina({ est: 0.1 }); const u = rebote(tramo(s, tO, tO + 0.22)), v = 1 - Math.pow(1 - tramo(s, -0.05, 0.26), 2.5), g = s > tO ? Math.exp(-(s - tO) * 5) * Math.sin((s - tO) * 24) : 0; A.cajita({ x: -0.44, y: 0, z: 0.2, esc: 0.95, abre: u, rz: 0.03 * g });
    if (u > 0.01) A.peseta(une({ t, x: -0.44, y: lerp(-1.3, -0.2, u), z: 0.2, esc: 0.74, sinPies: 1, aplasta: 1 + 0.08 * g }, habla(s, tB, tB + 0.72, une({}, MANDA, { mx: 0.9, my: -0.45, cejaT: 0 })), { mi: [0.56, 1.16, 0.62], di: [1, 0.25, 0.3], pi: [0, 0, 1], fi: [0.8, 0.05, 1, 1], md: [-0.44, 0.98, 0.5], dd: [0.3, -0.4, 1], pd: [0, -1, 0], fd: 0.5 })); if (s > tO) { F.humo(s, tO, [-0.7, 0.62, 0.45], 0.4, 9); F.humo(s, tO, [-0.2, 0.62, 0.45], 0.4, 9); }
    const H = [lerp(1.7, 0.52, v), lerp(0.75, 0.56, v) + 0.02 * Math.sin(s * 9), lerp(1.5, 0.72, v)]; C.manos(1, [1.75, 0.3, 1.9], H, { di: [-1, 0.1, -0.2], pi: [0, -0.4, 1], fi: 0.7 }); A.abanico({ x: H[0] - 0.13, y: H[1] + 0.04, z: H[2] + 0.02, rz: 0.12, esc: 0.72, abre: 0.9, t });
    camara(W, via(s, [[0, [0.02, 1.5, 4.9], [0.02, 0.8, 0]], [tO, [0.02, 1.48, 4.65], [0.02, 0.8, 0], 'r'], [tS, [0.0, 1.42, 4.2], [0.0, 0.82, 0], 'r']]), sacude(s, [[tP, 0.03], [tO + 0.1, 0.03]])); golpeT('pa', 'PAMPLONA', s, tP, { px: 540, py: 1462, d: 1.5, alto: 138, max: 900, rz: 0.012, mat: AMAR[0] }, 11, 12); return;
  }
  // ——— la espera: dos años en la ventana
  const p = tramo(s, tS + 0.08, tF), fe = suave(tramo(s, tF, tF + 0.24)), z = s - tK, su = suave(tramo(s, tY, tY + 0.2)), im = z > 0 ? Math.exp(-z * 7) * Math.cos(z * 28) : 0, sac = s > tY ? Math.exp(-(s - tY) * 3.4) * Math.sin((s - tY) * 34) : 0; A.oficina({ est: 0.3 + 8 * p, fecha: fe });
  const P = s < tF ? une({}, { abre: lerp(1.0, 0.28, suave(Math.min(1, p * 1.3))), my: lerp(0.3, -0.3, p), mx: 0.3 * Math.sin(p * 9), cejaA: lerp(0.9, 0.1, p), cejaT: -0.4 * p, bw: 0.07, bu: p > 0.62 && p < 0.86 ? 0.05 * Math.sin(PI * tramo(p, 0.62, 0.86)) : 0.006, bd: p > 0.62 && p < 0.86 ? 0.07 * Math.sin(PI * tramo(p, 0.62, 0.86)) : 0.006, bc: -0.02 }) : z < 0 ? { abre: 1.12, mx: 0.85, my: 0.4, cejaA: 1.3, bw: 0.05, bu: 0.012, bd: 0.02, bc: 0 } : z < 0.24 ? { prieto: 1, cejaA: 0.2, bw: 0.08, bu: 0.01, bd: 0.012, bc: -0.02 } : une({}, CONTENTA, { bw: 0.13, bd: 0.055, cejaA: 1.2 });
  A.sobre(une({ x: 0, y: 1.05 + 0.1 * Math.abs(sac), z: -1.4 + 0.12 * su, lado: 0.1 * sac + (s < tF ? 0.012 * Math.sin(s * 3) : 0), aplasta: 1 - 0.14 * im, esc: 1 + 0.1 * su, tela: s < tY ? Math.min(1, tramo(p, 0.2, 0.8)) : 1 - tramo(s, tY, tY + 0.12), bigote: s < tY ? tramo(p, 0.45, 0.95) : 1 - tramo(s, tY, tY + 0.12), sello: z > 0 ? 1 : 0 }, P)); if (s > tY) { [-0.4, 0, 0.4].forEach((x, i) => F.humo(s, tY + 0.03 * i, [x, 1.34, -1.2], 0.45, 12)); F.chispas(s, tY + 0.05, [0, 1.1, -1.0], 0.7, 18); }
  // el sello de la policía: una manga azul marino, sin insignias
  if (s > tH - 0.05 && s < tK + 0.5) { const a = suave(tramo(s, tH, tK - 0.16)), b = Math.pow(tramo(s, tK - 0.13, tK), 2), c = suave(tramo(s, tK + 0.07, tK + 0.36)), Pt = mezcla(mezcla(mezcla([1.5, 0.9, 0.3], [0.12, 1.1, -0.42], a), [0.02, 0.8, -1.22], b), [1.6, 1.3, 0.2], c); A.tampon({ x: Pt[0], y: Pt[1], z: Pt[2], rx: PI / 2, rz: 0, esc: 0.95 }); A.brazoP(0, [1.7, -0.1, 1.5], [Pt[0] + 0.03, Pt[1] - 0.03, Pt[2] + 0.5], { di: [-0.7, 0.3, -0.5], pi: [-0.3, 0, -1], fi: 0.75 }); } F.golpe(0, s, tK, [0, 0.8, -1.05], 0.42);
  camara(W, via(s, [[tS, [0.12, 1.66, 3.3], [0, 1.42, -1.5]], [tF, [-0.06, 1.56, 2.2], [0, 1.3, -1.5], 'r'], [tK, [0, 1.54, 2.05], [0, 1.27, -1.5], 'r'], [tK + 0.16, [0, 1.58, 2.5], [0, 1.24, -1.5], 'g'], [D + 0.3, [0, 1.54, 2.15], [0, 1.2, -1.5], 'r']]), sacude(s, [[tF + 0.2, 0.012], [tK, 0.06]])); if (s < tH - 0.02) { if (s < y2 - 0.13) golpeT('y1', '1  AÑO', s, y1, { px: 540, py: 1522, d: 1.5, alto: 114, max: 900, rz: 0.012, mat: AMAR[0] }, 11, 12); else golpeT('y2', '2  AÑOS', s, y2, { px: 540, py: 1522, d: 1.5, alto: 114, max: 900, rz: 0.012, mat: AMAR[0] }, 11, 12); } golpeT('su', 'SON  SUYOS', s, tK + 0.05, { px: 540, py: 1494, d: 1.5, alto: 158, max: 900, rz: 0.012, mat: VERDV[0] }, 12, 12);
};

// 2 · No es un premio (la copa sale volando) · ¡PLOF!, el Código Civil, que se despliega como un juego de mesa: LO ENCUENTRAS → LO ENTREGAS → 2 AÑOS → PARA TI
const E2 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { c0, c1, tL, tU, t1, t2, t3, t4 } = T2(e), D = e.fin - e.ini - 0.3; borra(0, 85 * pico(s, tL - 0.1, 0.05)); A.oficina({ est: 0.3, sinFecha: 1 });
  if (s < tL - 0.1) {   // ——— la copa
    const ca = Math.pow(tramo(s, c0 - 0.16, c0), 2), z = s - c0, u = Math.max(0, s - c1), im = z > 0 ? Math.exp(-z * 7) * Math.abs(Math.sin(z * 17)) : 0; A.copa({ x: 0.3 - 5.2 * u, y: 3.4 * (1 - ca) + 0.16 * im + 2.6 * u - 2.4 * u * u, z: 0.5, rz: 7 * u, esc: 1.35 }); if (z > 0) { F.confeti(s, c0, [0.3, 1.2, 0.5], 0.5, 40, 1.2); F.humo(s, c0, [0.3, 0.05, 0.9], 0.5, 9); }
    const ti = tramo(s, c1 - 0.2, c1), y = suave(tramo(s, c1, c1 + 0.12)); A.peseta(une({ t, x: -0.62, y: 0, z: 0.35, esc: 0.72, lado: -0.05 * ti + 0.2 * y, ry: 0.25 }, BAST, s < c1 ? { mx: 0.9, my: -0.1, gaf: 0, abre: 0.7, cejaA: 0.7, cejaD: 0.03, bw: 0.06, bu: 0.006, bd: 0.006, bc: -0.012 } : habla(s, c1, c1 + 0.4, une({}, MANDA, { mx: -0.6, my: 0.5 })), { mi: mezcla([0.5, 0.78, 0.3], [0.62, 0.98, 0.5], ti * (1 - y)), bR: 1.5 * ti * (1 - y) - 0.9 * y }));
    camara(W, via(s, [[0, [0, 1.5, 4.7], [0, 0.98, 0]], [c1, [0, 1.46, 4.35], [0, 0.98, 0], 'r'], [tL, [-0.1, 1.46, 4.3], [-0.1, 1.05, 0], 'r']]), sacude(s, [[c0, 0.04], [c1, 0.03]])); return;
  }
  // ——— el tablero
  const ca = Math.pow(tramo(s, tL - 0.17, tL), 2), z = s - tL, u = rebote(tramo(s, tU, tU + 0.3)), ZB = lerp(1.3, 0.7, suave(tramo(s, tU, tU + 0.3))), im = z > 0 ? Math.exp(-z * 8) * Math.abs(Math.sin(z * 18)) : 0, T_ = [t1, t2, t3, t4], i = T_.filter(q => s >= q).length - 1, KB = 0.92; A.juego({ x: 0, y: 0.03 + 3.2 * (1 - ca) + 0.1 * im, z: ZB, esc: KB, abre: u, prende: i < 0 ? null : i }); if (z > 0) [-1.1, 0, 1.1].forEach((x, k) => F.humo(s, tL + 0.01 * k, [x, 0.06, 0.6], 0.7, 12)); if (s > tU + 0.2) F.humo(s, tU + 0.2, [0, 0.06, 2.0], 0.8, 14);
  // la ficha salta de casilla en casilla a golpe de bastón
  const cas = (k) => { const c = A.JUE.C[k]; return [(c[0] - 0.62 * Math.sign(c[0])) * KB, 0.07, c[1] * KB + ZB + 0.16]; }; if (s > t1 - 0.2) { let Pf; if (i < 0) { const v = tramo(s, t1 - 0.2, t1), c = cas(0); Pf = [c[0], c[1] + 2.4 * (1 - v * v), c[2]]; } else { const n = T_[i + 1], c = cas(i); if (n && s > n - 0.3) { const v = tramo(s, n - 0.3, n), d = cas(i + 1); Pf = [lerp(c[0], d[0], suave(v)), lerp(c[1], d[1], v) + 1.0 * Math.sin(PI * v), lerp(c[2], d[2], suave(v))]; } else Pf = [c[0], c[1] + (i === 3 ? 0.22 * Math.abs(Math.sin((s - t4) * 11)) * Math.exp(-(s - t4) * 1.2) : 0.12 * Math.exp(-(s - T_[i]) * 8) * Math.abs(Math.sin((s - T_[i]) * 20))), c[2]]; } A.ficha({ x: Pf[0], y: Pf[1], z: Pf[2], esc: 0.95, ry: 0.4 * Math.sin(s * 3) }); T_.forEach((q, k) => { if (s > q) { const c = cas(k); F.humo(s, q, [c[0], 0.1, c[2] + 0.2], 0.4, 9); } }); }
  if (s > t4) { const c = cas(3); F.confeti(s, t4, [c[0], 0.3, c[2]], 0.75, 60, 1.6); X.lluvia(s, t4 + 0.02, { n: 26, dur: 0.3, de: [c[0], 0.3, c[2]], abre: [0.1, 0.1, 0.1], v: [0, 4.2, 0.4], dv: [1.4, 1.2, 1.1], suelo: 0.06, esc: 0.7 }); }
  if (s > tU + 0.12) { const en = rebote(tramo(s, tU + 0.12, tU + 0.36)), prox = T_.find(q => s < q - 0.02), g = prox ? Math.sin(PI * tramo(s, prox - 0.42, prox - 0.24)) : 0, bus = s > t3 + 0.45 && s < t4 - 0.4 ? 1 : 0, C1 = A.JUE.C[Math.max(0, i)], mir = [Math.max(-1, Math.min(1, (C1[0] + 0.72) * 0.7)), -0.7]; A.peseta(une({ t, x: -0.7, y: 0.05 + 1.6 * (1 - en) * 0, z: ZB - 1.02, esc: 0.6 * Math.max(0.05, en) }, BAST, i === 3 ? une({}, CONTENTA, { mx: 0.9, my: -0.3 }) : bus ? { mx: 0.95 * Math.sin((s - t3) * 6), my: 0, abre: 1.05, cejaA: 1.1, bw: 0.05, bu: 0.006, bd: 0.006, bc: -0.01, cab: [0, 0.5 * Math.sin((s - t3) * 6), 0] } : une({}, GUASA, { mx: mir[0], my: mir[1], abre: 0.85 }), { mi: [0.5, 0.78 + 0.26 * g, 0.36], bX: -0.12, md: bus ? [-0.3, 1.52, 0.36] : [-0.5, 0.6, 0.25], dd: bus ? [1, 0.2, 0] : [0.6, 0.2, 0.6], pd: bus ? [0, -1, 0.3] : [0.2, 1, 0], fd: bus ? 0.1 : 0.5 })); }
  camara(W, via(s, [[tL - 0.1, [0, 4.1, 5.2], [0, 0.2, 0.72]], [tU, [0, 4.0, 5.0], [0, 0.2, 0.74], 'r'], [tU + 0.3, [-0.02, 4.6, 5.4], [-0.02, 0.24, 0.62], 's'], [t2, [0.06, 4.6, 5.25], [0.02, 0.26, 0.62], 'r'], [t3, [-0.06, 4.55, 5.2], [-0.02, 0.28, 0.6], 's'], [t4 - 0.1, [-0.02, 4.5, 5.15], [0.0, 0.3, 0.58], 'r'], [t4 + 0.12, [0.1, 4.2, 4.95], [0.05, 0.36, 0.5], 'g'], [D + 0.3, [0.1, 4.15, 4.8], [0.05, 0.38, 0.48], 'r']]), sacude(s, [[tL, 0.1], [t1, 0.02], [t2, 0.025], [t3, 0.025], [t4, 0.04]]));
};

// 3 · ¿Y si sale el dueño? Unos zapatos que derrapan: «¡MIS 500 €!» · la moneda de euro, con prisas: «¿Y ESO CUÁNTO ES?» · la peseta y el del mostrador, a coro: «¿Y ESO EN PESETAS?» · la pizarra: 10 % de las primeras 2.000 PESETAS + 5 % del resto, ARTÍCULO 616, EN VIGOR · 25,60 € · «¿Y TÚ CUÁNDO TE JUBILAS?» «CUANDO CAMBIEN LA LEY.»
const E3 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { d0, d1, tO, c1, c2, tZ, n1, n2, s1, tS, n3, tR, tD, j1, j2 } = T3(e), D = e.fin - e.ini - 0.3 + X4; borra(95 * Math.max(pico(s, tO, 0.05), 0), 0);
  if (s < tO) {   // ——— el dueño, a la carrera
    A.calle({ sx: -3.4 }); const u = tramo(s, -0.2, d0), x = lerp(-5.4, -3.35, 1 - Math.pow(1 - u, 1.6)), z = s - d0, fr = z > 0 ? Math.exp(-z * 6) : 0; A.zapatos({ x: x + 0.16 * (1 - fr) * (z > 0 ? 1 : 0), z: 1.3, ry: 1.2, corre: z < 0 ? s + 0.2 : -1, rz: z > 0 ? 0.16 * fr * Math.cos(z * 14) : -0.12 }); if (z > -0.1) [0, 0.05, 0.1, 0.16].forEach((q, i) => F.humo(s, d0 - 0.08 + q, [-3.1 + 0.14 * i, 0.04, 1.6], 0.5, 10, [0.6, 0.1])); if (z > 0) for (let i = 0; i < 3; i++) K.mete(RAYO, -3.9 - 0.3 * i, 0.22 + 0.22 * i, 1.4, { sz: 0.6, ry: PI / 2, esc: fr });
    camara(W, via(s, [[0, [-3.35, 0.72, 4.5], [-3.4, 0.86, 0]], [d0, [-3.25, 0.72, 4.3], [-3.3, 0.86, 0], 'r'], [tO, [-3.2, 0.74, 4.1], [-3.22, 0.88, 0], 'r']]), sacude(s, [[d0, 0.05]])); return;
  }
  A.oficina({ est: 0.3, sinFecha: 1 }); const sube = Math.pow(tramo(s, j1 - 0.26, j1 + 0.02), 1.6), piz = s > tZ - 0.2 && sube < 0.99, zp = s - tZ, imp_ = zp > 0 ? Math.exp(-zp * 6) * Math.abs(Math.sin(zp * 15)) : 0, chi = suave(tramo(s, j1 - 0.14, j1 + 0.06));
  // el del mostrador: solo una manga que no deja de sellar papeles
  if (s < tZ - 0.2) { const g = Math.abs(Math.sin((s - tO) * 7.2)); A.tampon({ x: 0.72, y: 0.02 + 0.3 * g, z: 0.95, esc: 0.6, rz: 0.06 }); A.brazoP(0, [1.6, 0.9, 1.9], [0.8, 0.35 + 0.3 * g, 1.08], { di: [-0.7, 0.1, -0.4], pi: [0, -1, 0], fi: 0.75, codo: [0.4, 0.6, 0.4] }); if (g < 0.12) F.humo(s, s - 0.01, [0.72, 0.03, 1.15], 0.1, 3); }
  if (piz) { const ca = Math.pow(tramo(s, tZ - 0.18, tZ), 2); A.pizarra({ x: 0, y: 1.56 + 3.6 * (1 - ca) + 0.09 * imp_ + 3.4 * sube, z: -0.6, rz: zp > 0 ? 0.02 * Math.sin(zp * 24) * Math.exp(-zp * 5) : 0.08 * (1 - ca), n: [tramo(s, n1, n1 + 0.95), tramo(s, n2, n2 + 0.42), tramo(s, n3, n3 + 0.62)], sub: 3 * tramo(s, s1, s1 + 0.46), sello: s > tS ? tramo(s, tS, tS + 0.1) : 0 }); if (zp > 0) [-1, 1].forEach(k => F.humo(s, tZ, [k * 1.1, 0.55, -0.2], 0.6, 12)); [n1, n2, n3].forEach((q, i) => { const d = [0.95, 0.42, 0.62][i], u = tramo(s, q, q + d); if (u > 0 && u < 1) F.humo(s, s - 0.02, [-1.12 + 2.24 * u, 1.6 + [0.6, 0.16, -0.4][i], -0.5], 0.09, 4); }); }
  // la moneda de euro, que no para quieta
  const Pe = s < c2 ? habla(s, c1, c1 + 0.5, { mx: 0.5, my: 0.3, cejaA: 1, bw: 0.075 }) : chi > 0 ? (s < j2 ? habla(s, j1, j1 + 0.7, { mx: 0.9, my: 0.25, cejaA: 0.9, abre: 0.8, bw: 0.075, bc: 0.03 }) : { mx: 0.9, my: 0.25, abre: 1.2, pup: 0.7, cejaA: 1.4, bw: 0.05, bu: 0.02, bd: 0.03 }) : s < tZ ? { mx: 0.85, my: 0.2, abre: 0.55, cejaA: 0.3 } : s < n1 - 0.05 ? { mx: 0.35, my: 0.6, abre: 1.3, pup: 0.6, cejaA: 1.6, cejaT: -0.4, bw: 0.06, bu: 0.03, bd: 0.05, y: 0.3 * Math.sin(PI * tramo(s, tZ, tZ + 0.26)), mi: [0.3, 1.12, 0.3], di: [-0.6, 0.6, 0], pi: [0, -1, 0], md: [-0.3, 1.12, 0.3], dd: [0.6, 0.6, 0], pd: [0, -1, 0], fi: 0.2, fd: 0.2, trote: 0 } : { mx: 0.35, my: 0.75, abre: s < tR ? 1.05 : 1.2, cejaA: 1, bw: s > n2 && s < tR ? 0.05 : 0.075, bu: s > n2 && s < tR ? 0.02 : 0.006, bd: s > n2 && s < tR ? 0.03 : 0.006 }; const pz = tramo(s, tZ - 0.2, tZ), xe = lerp(lerp(-0.62, -0.8, pz), -0.56, chi); A.euro(une({ x: xe, y: 0, z: lerp(0.45, 0.9, pz), esc: lerp(lerp(0.86, 0.66, pz), 0.8, chi), t, trote: s > j2 ? 0 : 1, ry: 0.2 }, Pe));
  // la peseta: a coro, y luego con el bastón por puntero
  const punt = piz && s < tR - 0.1 ? 1 : 0, ln = s < n2 ? 0.6 : s < n3 ? 0.16 : -0.4, Pp = s < tZ - 0.1 ? (s < c2 - 0.1 ? une({}, FINA, { mx: -0.8, my: -0.1 }) : habla(s, c2, c2 + 0.62, une({}, MIRA, { mx: -0.6, my: 0, cejaA: 1.4, tiembla: 0.6 }))) : s < tR ? habla(s, n1, n3 + 0.5, une({}, GUASA, { mx: -0.5, my: 0.6, abre: 0.95, gaf: 1, cejaA: 0.9 })) : chi > 0 ? (s < j2 ? une({}, GUASA, { mx: -0.7, my: 0.1, abre: 0.5, gaf: 0.6 }) : habla(s, j2, j2 + 0.75, une({}, GUASA, { mx: 0.35, my: 0.1, abre: 0.46, gaf: 0, cejaA: 0.9 }))) : une({}, CONTENTA, { gaf: 1, mx: -0.3, my: -0.2 }); const xp = lerp(lerp(0.06, 0.76, pz), 0.42, chi);
  A.peseta(une({ t, x: xp, y: 0, z: lerp(0.15, 0.85, pz), esc: lerp(lerp(0.72, 0.54, pz), 0.62, chi), aplasta: 1 + 0.06 * Math.exp(-Math.max(0, s - c2) * 6) * Math.sin((s - c2) * 26) * (s > c2 && s < tZ ? 1 : 0) }, BAST, Pp, punt ? { baston: 0, md: [-0.62, 1.42 + 0.3 * ln, 0.12], dd: [-0.7, 0.6 + 0.4 * ln, -0.3], pd: [0, 0, 1], fd: [0.8, 0.05, 1, 1] } : {}));
  camara(W, via(s, [[tO, [0.02, 1.5, 5.0], [0.02, 0.98, 0]], [c2, [0.02, 1.46, 4.8], [0.02, 0.98, 0], 'r'], [tZ - 0.1, [0.02, 1.44, 4.65], [0.02, 1.0, 0], 'r'], [tZ + 0.12, [0, 1.6, 6.1], [0, 1.16, 0], 'g'], [n1 - 0.1, [0, 1.6, 5.95], [0, 1.18, 0], 'r'], [n1 + 0.3, [-0.18, 1.78, 5.0], [-0.06, 1.42, 0], 's'], [n1 + 0.95, [0.1, 1.76, 4.9], [0.03, 1.42, 0], 'r'], [n2 + 0.02, [-0.1, 1.66, 4.85], [-0.02, 1.32, 0], 's'], [s1 - 0.04, [0.08, 1.62, 4.8], [0.02, 1.3, 0], 'r'], [s1 + 0.5, [0.0, 1.6, 4.72], [0, 1.3, 0], 'r'], [tS + 0.16, [0, 1.6, 5.75], [0, 1.18, 0], 'g'], [tR - 0.1, [0, 1.6, 5.5], [0, 1.18, 0], 'r'], [tR + 0.12, [0, 1.56, 5.8], [0, 1.1, 0], 'g'], [j1 - 0.26, [0, 1.5, 5.6], [0, 1.06, 0], 'r'], [j1 + 0.06, [0, 1.24, 4.8], [0, 0.93, 0], 's'], [D + 0.3, [0, 1.2, 4.6], [0, 0.94, 0], 'r']]), sacude(s, [[c2, 0.02], [tZ, 0.08], [n2 + 0.42, 0.03], [tS + 0.1, 0.05], [tR, 0.06]]));
  if (s > tR - 0.13) golpeT('r1', '25,60  €', s, tR, { px: 540, py: 1452, d: 1.5, alto: 196, max: 900, rz: 0.012, mat: AMAR[0] }, 13, 12);
};

// 4 · Una mano intenta colarlos en el bolsillo… y el bolsillo tiene dientes · QUEDÁRTELOS PUEDE SER DELITO · y el cartel para la captura
const CARTEL = function (t, s, tC, F, C, A) { C.plato('ciruela'); const u = rebote(tramo(s, tC, tC + 0.28)), v = rebote(tramo(s, tC + 0.24, tC + 0.5)); A.tarjeta({ x: 0, y: lerp(-1.6, 1.05, u), z: 0, rz: 0.004 * Math.sin(s * 2), esc: 0.93 }); if (v > 0.02) A.peseta(une({ t, x: 0.0, y: lerp(-0.2, 1.04, v), z: -0.5, esc: 0.8, sinPies: 1 }, CONTENTA, { gaf: 0, my: -0.7, mx: 0.35 * Math.sin(s * 1.7), abre: 1.0 * W3.K.parpadea(s, 0.4), md: [-0.62, 1.33, lerp(0.2, 0.62, tramo(v, 0.86, 1))], dd: [0, -0.5, 1], pd: [0, -1, -0.4], fd: 0.35, mi: [0.62, 1.33, lerp(0.2, 0.62, tramo(v, 0.86, 1))], di: [0, -0.5, 1], pi: [0, -1, -0.4], fi: 0.35, Lb: 0.9 })); }, CAMC = (s, tC, t1) => via(s, [[tC, [0, 1.3, 4.72], [0, 1.2, 0]], [t1, [0, 1.3, 4.5], [0, 1.2, 0], 'r']]);
const E4 = function (t, s, e, W, X, F, K, Q, C, A) {
  if (s < X4) { E3(t, ESC[4].ini - ESC[3].ini + s, ESC[3], W, X, F, K, Q, C, A); return; }
  const { t0, tA, tM, tE, d1, d2, tC } = T4(e), D = e.fin - e.ini - 0.3 + X5; borra(95 * Math.max(pico(s, t0, 0.05), pico(s, tC, 0.05)), 0);
  if (s >= tC) { camara(W, CAMC(s, tC, D + 0.8)); CARTEL(t, s, tC, F, C, A); return; }
  X.luz({ hemi: 0.82, sol: 1.15, solC: 0xfff4e6, contra: 0.4, fondo: 0x2f4a80, suelo: 0x2f4a80, cal: [0.55, -0.8, 2.4, 2.0, 0xffe6c0] }); W.niebla(14, 40); X.sombra(2.4, 0, 1.3, 0);
  const y = 1.42, z = s - tM, ze = s - tE, ab = s < tA ? 0 : s < tM ? rebote(tramo(s, tA, tA + 0.14)) : s < tE ? 0.12 + 0.12 * Math.abs(Math.sin(z * 26)) : 0.12 + 0.95 * Math.exp(-ze * 3.2), P = s < tA ? { mx: -0.7, my: 0.55, abre: 0.72, cejaA: 0.9, cejaT: -0.2 } : s < tM ? { mx: 0.35, my: -0.55, abre: 1.22, cejaA: 1.1 } : ze < 0 ? { mx: 0.2, my: -0.7, abre: 0.8, cejaT: 0.9, cejaA: -0.2, enf: 0.5 } : { mx: 0.0, my: 0.05, abre: 0.74, cejaT: 0.85, cejaA: 0, enf: 0.45, mx: 0.3 * Math.sin(ze * 5) }; A.bolsillo(une({ y, ab, z: 0 }, P));
  // la mano, con los billetes: baja, se la zampa, y la escupe
  const H0 = [1.3, 1.7, 1.5], H1 = [0.62, 1.98, 0.9], H2 = [0.2, 1.68, 0.46], H3 = [1.5, 1.9, 2.1]; const H = s < tA ? mezcla(H0, H1, suave(tramo(s, t0, tA))) : s < tM ? mezcla(H1, H2, Math.pow(tramo(s, tA + 0.06, tM), 1.4)) : ze < 0 ? [H2[0] + 0.05 * Math.sin(z * 46), H2[1] + 0.04 * Math.abs(Math.sin(z * 38)), H2[2]] : mezcla(H2, H3, 1 - Math.pow(1 - tramo(ze, 0, 0.3), 2)); if (ze < 0.5) C.manos(0, [1.75, 0.7, 2.3], H, { di: ze < 0 ? [-0.85, -0.1, -0.4] : [-0.4, 1, 0], pi: ze < 0 ? [0.2, -0.4, 1] : [0, 0, 1], fi: ze < 0 ? 0.72 : 0.0, codo: [0.8, 0.5, 0.2], Lb: 1.35 }); if (s < tM + 0.02) A.abanico({ x: H[0] - 0.1, y: H[1] - 0.12, z: H[2] + 0.02, rz: -0.12, esc: 0.62, abre: lerp(0.8, 0.25, tramo(s, tA, tM)), t });
  if (s > tM && s < tM + 0.4) F.golpe(0, s, tM, [0.1, y + 0.14, 0.5], 0.4); if (ze > 0) { for (let i = 0; i < 8; i++) { const a = ze - 0.02 * i; if (a < 0 || a > 1.6) continue; const r = (k) => K.rd(i, k + 3) - 0.5, v = 1 - Math.exp(-3.2 * a); A.billete(i, { x: 2.3 * r(1) * v, y: y - 0.1 + (1.5 + 1.2 * r(2)) * v - 1.5 * a * a, z: 0.4 + (1.6 + 1.3 * r(3)) * v, rx: 1.2 * r(4) + 4 * a * r(5), ry: 1.4 * r(6), rz: 2.4 * r(7) + 3 * a * r(8), esc: 0.8, t }); } F.humo(s, tE, [0, y, 0.6], 0.7, 14); }
  camara(W, via(s, [[t0, [0.05, 1.7, 4.8], [0.05, 1.5, 0]], [tA, [0.05, 1.68, 4.5], [0.05, 1.5, 0], 'r'], [tM, [0.04, 1.62, 4.1], [0.04, 1.54, 0], 'r'], [tE, [0, 1.6, 4.0], [0, 1.54, 0], 'r'], [tE + 0.16, [0, 1.5, 4.7], [0, 1.34, 0], 'g'], [tC, [0, 1.5, 4.45], [0, 1.36, 0], 'r']]), sacude(s, [[tM, 0.09], [tE, 0.06], [d1, 0.03], [d2, 0.05]]));
  if (s > d1 - 0.13) { golpeT('d1', 'QUEDÁRTELOS', s, d1, { px: 540, py: 1268, d: 1.5, alto: 130, max: 900, rz: 0.012, mat: AMAR[0] }, 11, 12); golpeT('d2', 'PUEDE  SER  DELITO', s, d2, { px: 540, py: 1410, d: 1.48, alto: 126, max: 940, rz: 0.012, mat: ROJV[0] }, 11, 12); }
};

// 5 · Un señor mira su tique (12,02 €): «¡ESTO SON DOS MIL PESETAS!» · la peseta le lanza un beso, se mete en su libro y cierra · el cajero vuelve a sacar la lengua y la mano se acerca: es el fotograma 0
const E5 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { D, tT, tK, tZ, tW, tL, tH } = T5(e);
  if (s < tT) { const q = T4(ESC[4]), s4 = ESC[5].ini - ESC[4].ini + s, D4 = ESC[4].fin - ESC[4].ini - 0.3 + X5; camara(W, CAMC(s4, q.tC, D4 + 0.8)); CARTEL(t, s4, q.tC, F, C, A); borra(95 * pico(s, tT, 0.05), 0); return; }
  borra(110 * Math.max(pico(s, tT, 0.05), pico(s, tW + 0.08, 0.09)), 0); const cj = s > tW + 0.02; A.calle({ sx: cj ? 0 : 2.3 });
  // el señor y su tique
  const h1 = tT + 0.14, su = suave(tramo(s, h1 + 0.05, h1 + 0.25)); if (!cj) { const br = Math.exp(-Math.max(0, s - h1) * 4) * Math.sin((s - h1) * 26) * (s > h1 ? 1 : 0), Pt = [2.74 + 0.01 * Math.sin(s * 31) * su, 0.98 + 0.02 * br, 2.02]; A.senor({ x: 2.74, y: 0, z: 1.5, ry: -0.1, abre: lerp(0.8, 1.25, su), my: lerp(-0.75, 0.1, su), mx: lerp(0, -0.2, su), cejaA: lerp(0, 1.3, su), cejaT: -0.3 * su, bw: 0.24, bu: s > h1 && s < h1 + 0.95 ? 0.05 + 0.06 * Math.abs(Math.sin((s - h1) * 16)) : 0.02, bd: s > h1 && s < h1 + 0.95 ? 0.06 + 0.13 * Math.abs(Math.sin((s - h1) * 16 + 0.3)) : 0.03, bc: 0, bl: 0.3, cab: [lerp(0.16, -0.06, su), 0, 0.05 * Math.sin(s * 9) * su], aplasta: 1 + 0.03 * br, mi: [0.27, 0.93, 0.5], md: [-0.27, 0.93, 0.5], di: [-0.35, 0.7, 0.4], dd: [0.35, 0.7, 0.4], pi: [-0.6, 0, -1], pd: [0.6, 0, -1], fi: 0.55, fd: 0.55 }); A.tique({ x: Pt[0], y: Pt[1] - 0.16, z: Pt[2] + 0.02, rx: -0.2, ry: -0.1, esc: 1.12 }); }
  // la peseta, a la puerta de su casa: beso y portazo
  const cie = suave(tramo(s, tZ + 0.1, tZ + 0.3)), en = suave(tramo(s, tZ - 0.12, tZ + 0.12)), be = s > tK - 0.34 && s < tK + 0.42 ? 1 : 0, lz = suave(tramo(s, tK - 0.02, tK + 0.2)); if (s < tW + 0.12) { A.libro({ x: 1.5, y: 0, z: 0.95, esc: 0.8, abre: 1 - cie, polvo: 0, rz: s > tZ + 0.3 ? 0.03 * Math.sin((s - tZ - 0.3) * 30) * Math.exp(-(s - tZ - 0.3) * 8) : 0 }); if (cie < 0.98) A.peseta(une({ t, x: lerp(1.68, 1.52, en), y: lerp(0, 0.13, en), z: lerp(1.6, 0.98, en), esc: lerp(0.66, 0.68, en), ry: lerp(0.22, 0, en) }, s < tK - 0.34 ? une({}, CONTENTA, { mx: 0.95, my: 0.1, abre: lerp(0.6, 1.1, su), cejaA: 1.3, tiembla: su * (1 - tramo(s, h1 + 0.3, h1 + 0.6)) }) : be ? { feliz: s < tK ? 1 : 0, guina: 0, mx: 0.8, abre: 0.8, bw: 0.034, bu: 0.026, bd: 0.03, bc: 0, cejaA: 1, rubor: 1 } : une({}, CONTENTA, { mx: 0.6 * (1 - en) }), be ? { mi: mezcla([0.2, 1.3, 0.42], [0.62, 1.42, 0.5], lz), di: mezcla([-0.3, 1, 0], [0.7, 0.5, 0.3], lz), pi: mezcla([0, 0, -1], [0, 1, 0.3], lz), fi: 0.05 } : { mi: [0.52, 0.9 + 0.12 * Math.abs(Math.sin(s * 9)), 0.3], di: [0.2, 1, 0.2], pi: [0, 0, 1], fi: 0.1 })); F.corazones(s, tK, tK + 0.5, [2.12, 1.2, 1.85], 0.5, 9); if (s > tZ + 0.28) F.humo(s, tZ + 0.29, [2.1, 0.9, 1.4], 0.5, 12); }
  // el cajero, otra vez
  if (s > tW - 0.1) { const le = rebote(tramo(s, tL, tL + 0.2)), pr = s > tL ? Math.exp(-(s - tL) * 6) * Math.sin((s - tL) * 40) : 0; A.cajero(une({ t }, ATM, s < tL ? { lengua: 0, mx: 0.95 * Math.sin((s - tW) * 13), my: 0, abre: 0.9, bw: 0.16, bu: 0.008, bd: 0.008, bc: 0.03, cejaA: 0.5 } : { lengua: Math.max(0.05, le), mx: 0.8, my: -0.5, aplasta: 1 + 0.05 * pr })); if (s > tH - 0.1) { const v = 1 - Math.pow(1 - tramo(s, tH - 0.1, D), 1.8); C.manos(1, MANO0.S, mezcla([1.9, 0.1, 1.7], MANO0.H, v), { di: [-1, 0.3, -0.2], pi: [0, 1, 0.3], fi: 0.14 }); } }
  camara(W, via(s, [[tT, [2.2, 1.4, 6.3], [2.2, 1.16, 0]], [h1 + 0.1, [2.24, 1.4, 6.05], [2.24, 1.18, 0], 'g'], [tK - 0.1, [2.22, 1.38, 5.85], [2.22, 1.18, 0], 'r'], [tW, [2.04, 1.34, 5.7], [2.04, 1.1, 0], 'r'], [tW + 0.2, [0, 1.1, 5.3], [0, 0.98, 0], 'g'], [D, ...CAM0, 'r']]), sacude(s, [[h1, 0.03], [tZ + 0.3, 0.05], [tL, 0.03]]));
};
const TRES = function (t, k, s, e, W) { const X = W.X; X.apagar(); W.F.empieza(); W.K.empieza(); borra(0, 0); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, W.F, W.K, W.Q, W.C, W.PES); W.K.acaba(); W.F.acaba(); X.cierra(); };

// ——— sonidos: con los mismos instantes que la animación ———
const golpes = (L) => {
  const E = L.escenas, g = [];
  const pon = (k, t, n, vol, fin) => { const x = { t: E[k].ini + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol }; if (fin != null) x.fin = E[k].ini + fin; if (x.fin == null || x.fin > x.t + 0.03) g.push(x); };
  { const { q1, q2, tG, tL, tA, b1, b2, tE } = TI.T0(E[0]);   // el cajero, los billetes, ¡PLOF!, la puerta con su campanilla, bastonazo y gafas
    pon(0, 0.02, 'pts-pitidos', 0.06); pon(0, q1, 'dec-golpe', 0.17); pon(0, q2, 'dec-golpe', 0.17); pon(0, tG + 0.02, 'pts-billetes', 0.13); pon(0, tL - 0.17, 'whoosh', 0.09); pon(0, tL - 0.005, 'pts-plof', 0.29); pon(0, tA, 'pts-puerta', 0.075); pon(0, b1, 'pts-baston', 0.1); pon(0, b2, 'pop', 0.07); pon(0, b2 + 0.04, 'pen-gafas', 0.05); pon(0, tE, 'pts-billetes', 0.07); }
  { const { tP, tO, tB, tS, tF, tH, tK, tY, y1, y2 } = TI.T1(E[1]);   // la caja de los sellos · dos años de reloj · ¡PUM! y a sacudirse el polvo
    pon(1, 0, 'whoosh', 0.12); pon(1, tP, 'dec-golpe', 0.15); pon(1, tO, 'pts-cajita', 0.09); pon(1, tB, 'pop', 0.06); pon(1, tS - 0.09, 'whoosh', 0.055); pon(1, tS + 0.5, 'pts-tiempo', 0.05, tF); pon(1, y1, 'dec-golpe', 0.1); pon(1, y2, 'dec-golpe', 0.12); pon(1, tF + 0.1, 'pts-placa', 0.08); pon(1, tH + 0.1, 'whoosh', 0.05); pon(1, tK, 'aer-sello', 0.26); pon(1, tY, 'pts-sacude', 0.07); }
  { const { c0, c1, tL, tU, t1, t2, t3, t4 } = TI.T2(E[2]);   // la copa, a paseo · ¡PLOF! · el tablero y cuatro saltos, cada uno más alto
    pon(2, 0, 'whoosh', 0.1); pon(2, c0, 'pts-copa', 0.08); pon(2, c1, 'pts-apaseo', 0.1); pon(2, c1 - 0.02, 'pts-baston', 0.1); pon(2, tL - 0.16, 'whoosh', 0.12); pon(2, tL, 'pts-plof', 0.2); pon(2, tU, 'pts-tablero', 0.13); [t1, t2, t3, t4].forEach((q, i) => pon(2, q - 0.24, 'pts-salto' + i, 0.12)); pon(2, t4 + 0.06, 'pts-parati', 0.075); pon(2, t4 + 0.3, 'aer-monedas', 0.045, t4 + 1.0); }
  { const { d0, d1, tO, c1, c2, tZ, n1, n2, s1, tS, n3, tR, j1, j2 } = TI.T3(E[3]);   // zapatos y derrape · el del mostrador, a lo suyo · la pizarra, la tiza, tres rayas y el sello · 25,60 € · y la última palabra
    pon(3, 0, 'pts-carrera', 0.13); void d0; pon(3, d1, 'pop', 0.05); pon(3, tO - 0.05, 'whoosh', 0.13); [1, 2, 3].forEach(k => { const q = tO + k * Math.PI / 7.2; if (q < tZ - 0.1) pon(3, q, 'pts-tampon', 0.07); }); pon(3, c1, 'pop', 0.06); pon(3, c2, 'pop', 0.09); pon(3, c2 + 0.05, 'pop', 0.06); pon(3, tZ - 0.17, 'whoosh', 0.1); pon(3, tZ, 'pts-pizarra', 0.24); pon(3, n1, 'pts-tiza0', 0.055); pon(3, n2, 'pts-tiza1', 0.06); pon(3, s1, 'pts-rayas', 0.055); pon(3, tS + 0.09, 'aer-sello', 0.15); pon(3, n3, 'pts-tiza2', 0.05); pon(3, tR, 'dec-golpe', 0.3); pon(3, tR + 0.03, 'fir-oro', 0.05); pon(3, j1 - 0.2, 'whoosh', 0.05); pon(3, j1, 'pop', 0.06); pon(3, j2, 'pts-baston', 0.13); pon(3, j2 + 0.02, 'pop', 0.09); }
  { const { t0, tA, tM, tE, d1, d2, tC } = TI.T4(E[4]);   // el bolsillo: boca, ¡ÑAM! y ¡puaj! · los dos rótulos · el cartel
    pon(4, t0 - 0.06, 'whoosh', 0.14); pon(4, tA, 'pts-boca', 0.07); pon(4, tM, 'pts-nam', 0.24); pon(4, tE, 'pts-escupe', 0.14); pon(4, d1, 'dec-golpe', 0.13); pon(4, d2, 'dec-golpe', 0.17); pon(4, tC - 0.06, 'whoosh', 0.15); pon(4, tC + 0.12, 'dec-golpe', 0.24); pon(4, tC + 0.36, 'pop', 0.07); }
  { const { D, tT, tK, tZ, tW, tL, tH } = TI.T5(E[5]);   // el señor · beso y portazo · el cajero saca la lengua, y una mano de puntillas
    pon(5, tT - 0.06, 'whoosh', 0.13); pon(5, tT + 0.14, 'pop', 0.08); pon(5, tK + 0.02, 'abu-beso', 0.07); pon(5, tZ + 0.27, 'pts-portazo', 0.17); pon(5, tW - 0.02, 'whoosh', 0.14); pon(5, tL, 'pts-lengua', 0.15); pon(5, tH + 0.1, 'pts-puntillas', 0.06, D); }
  return g.sort((x, y) => x.t - y.t);
};

const FILTRO = '<svg width="0" height="0" style="position:absolute"><filter id="bar" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur id="bar-f" stdDeviation="0 0"/></filter></svg>';
const pildoras = {
  'es-500-pesetas': pildora3d({
    slug: 'es-500-pesetas', cuenta: 'es', voz: VOZ_ELEVEN, T: { es: { titulo: 'Te encuentras 500 €. ¿Te los quedas?', guion: GUION } },
    fijo: () => FILTRO + '<div class="hud i fmt">¿QUIÉN TIENE RAZÓN?</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'var SIN_TABLERO = true;\n' + [PAQ, FAM, CAR, CAB, TAC, PES].map(m => m.SCRIPT).join('\n') + '\n' + TIEMPOS + '\n' + POSES + "\nconst RAYO = W3.K.nube(20, new W3.X.T.BoxGeometry(0.02, 0.02, 1.2), new W3.X.T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, toneMapped: false, depthWrite: false, fog: false }), false);\nconst CARTEL = " + CARTEL.toString() + ', CAMC = ' + CAMC.toString() + ',\n' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, sub: { max: 3, largo: 18 }, cola: 1.8, corte2d: 'seco', pausas: { 4: { frase: 0, dur: 0.25 + TI.X4 }, 5: { frase: 0, dur: 0.25 + TI.X5 } }, sonidos: { escena: null }, texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
