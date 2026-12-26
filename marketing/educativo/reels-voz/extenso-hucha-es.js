// Formato extenso (≈32 s) · @finanziapp.es (España), en 3D (tres.js + _paquete3d.js + _familia3d.js + _cara3d.js + _cabalgata3d.js + _taco3d.js + _hucha3d.js). Sale el jueves 14-ene-2027, 12:15 de Madrid (mejor, el jueves 28, día de nóminas).
// es-330-nominas · «La empresa le pagó trescientas treinta nóminas. De golpe. Por error.» La hucha que come una moneda al mes y se da un atracón. Guion, fuentes y portada: guiones/2027-01-es-330-nominas.md.
// ES UN CASO REAL Y NO SE SEÑALA A NADIE: al trabajador no se le dibuja (solo una mano), y no se dice su nombre, ni el de la empresa, ni el de la jueza. Fue absuelto: nada de «robó» ni «se salió con la suya»; y tampoco «se quedó con el dinero para siempre», porque se lo pueden
// reclamar por lo civil. Ninguna cifra exacta en euros ni ningún plazo para reclamar. Lo de las once y la dimisión lleva su nota: «Según la denuncia de la empresa». Voz ya grabada (VOZ_ELEVEN): no cambiar ni una coma de las frases.
//
// Fuentes (leídas el 25 y el 26-dic-2026; copias en el taller):
// - Diario Financiero (Chile), 2022 y 9-2025: el 30-5-2022 el trabajador avisó del error; «recién a las 11:00 hubo respuesta: que se levantó tarde y que iría al banco»; el 2 de junio, «a través de un abogado», entregó la renuncia; «sueldo superior en 330 veces al pactado»; absuelto.
//   https://www.df.cl/df-mas/coffee-break/empresa-le-paga-por-error-sueldo-de-165-millones-a-trabajador-este · https://www.df.cl/empresas/industria/tribunal-absuelve-a-trabajador-que-recibio-por-error-sueldo-de-165
// - El fallo, citado en el recurso: «no son constitutivos de reproche penal […] sino ante un pago de lo no debido, siendo en sede civil donde el imputado debe ser compelido a su devolución». https://www.df.cl/empresas/actualidad/empresa-que-pago-millonario-sueldo-por-error-reclama-tras-absolucion-a
// - CNN Chile: la Corte de Apelaciones confirmó la absolución; «se dio por cerrado definitivamente el proceso».
// - Código Civil, art. 1895: «surge la obligación de restituirla». https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763
// - Código Penal, art. 254 (https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444), y el preámbulo de la Ley Orgánica 1/2015, que incluye «el caso de la apropiación de cosas recibidas por error» (BOE-A-2015-3439).
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), CAR = require('./_cara3d'), CAB = require('./_cabalgata3d'), TAC = require('./_taco3d'), HUC = require('./_hucha3d');

cuadra('sale el jueves 14/1/2027', new Date(Date.UTC(2027, 0, 14)).getUTCDay(), 4);
cuadra('o el jueves 28/1/2027', new Date(Date.UTC(2027, 0, 28)).getUTCDay(), 4);
cuadra('nóminas: 165.398.851 ÷ 500.000', Math.floor(165398851 / 500000), 330);
cuadra('330 nóminas en años', 330 / 12, 27.5);
cuadra('del 30 de mayo al 2 de junio', (Date.UTC(2022, 5, 2) - Date.UTC(2022, 4, 30)) / 864e5, 3);

const TEXTO = `Mándaselo a quien hace las nóminas. Con cariño. 💌

La historia es real. Chile, mayo de 2022: a un trabajador le llega el sueldo de 330 meses de golpe. 165 millones de pesos chilenos, más de 160.000 euros: 27 años y medio de sueldo.

Avisa él mismo y queda en devolverlo a la mañana siguiente. Según la denuncia de la empresa, a las once contesta que se ha levantado tarde… y a los tres días del aviso llega su dimisión, con un abogado.

En 2025 lo absuelven, y el proceso penal ya está cerrado. Pero el fallo no dice «quédatelo»: dice que es un pago que no tocaba y que la devolución se pide por lo civil.

🇪🇸 ¿Y SI TE PASA EN ESPAÑA?
Lo que cobras por error se devuelve. Y quedártelo a sabiendas puede ser delito.

1. Avisa por escrito.
2. No lo gastes.
3. Devuélvelo a la cuenta que te confirme la empresa por un canal que reconozcas. Ojo: hay timos que te escriben pidiendo que «devuelvas» un dinero.
4. ¿Fueron varios meses y ya no lo tienes? Pide devolverlo a plazos, y por escrito.

¿Tú habrías avisado? 👇

Contenido educativo; no es asesoramiento legal.
Fuentes: Diario Financiero (Chile) y CNN Chile; Código Civil, arts. 1895 y 1896; Código Penal, art. 254; Ley Orgánica 1/2015.

#nomina #trabajo #dinero #derecholaboral #finanzaspersonales`;

const GUION = [
  [0, 'La *empresa* le pagó §*{{330 nóminas|trescientas treinta nóminas}}*. §De *golpe*. §Por *error*.'],
  [1, '*Chile*, §{{2022|dos mil veintidós}}. §Él mismo *avisa*, §y queda en *devolverlo* §a la *mañana siguiente*.'],
  [2, 'Pero contesta §que se ha *dormido*. §Y lo siguiente que llega §es su *dimisión*… §con un *abogado*.'],
  [3, 'Lo *denuncian*, §y una jueza §lo *absuelve*. §Pero *ojo*: §absuelto §*no es “quédatelo”*. §Que se lo reclamen §*por lo civil*.'],
  [4, '¿Y en *España*? §Si te pagan de más, §*se devuelve*. §Y si *lo sabes* §y te lo *quedas*, §*puede ser delito*.'],
  [5, 'Mándaselo a quien hace *las nóminas*. §Por si *un día* §se anima.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .06em; } #sub { text-shadow: 0 2px 14px rgba(0,0,0,.95), 0 0 5px rgba(0,0,0,.9); }
  #sub > div { margin: 0 -90px; padding: 30px 90px; background: radial-gradient(closest-side, rgba(7,11,22,.6) 0%, rgba(7,11,22,.42) 58%, rgba(7,11,22,0) 100%); } #sub .w.luego { opacity: .7; }
  .vin { background: radial-gradient(140% 90% at 50% 48%, transparent 64%, rgba(3,5,12,.26) 100%), linear-gradient(rgba(7,11,22,.62) 0%, rgba(7,11,22,.46) 18%, transparent 31%, transparent 85%, rgba(7,11,22,.42) 100%); }
  .nota { position: absolute; left: 50%; top: 1500px; font: 700 32px/1.36 ${MONO}; color: #e3e9f5; background: rgba(7,11,22,.88); border-radius: 12px; padding: 10px 20px; opacity: 0; text-align: center; white-space: nowrap; }
  .bo { position: absolute; left: 50%; top: 600px; padding: 14px 38px 20px; border-radius: 46px; background: #fffdf6; border: 7px solid #1b1430; color: #1b1430; font-size: 74px; line-height: 1.08; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; text-align: center; box-shadow: 0 12px 40px rgba(0,0,0,.35); }
  .bo:before { content: ''; position: absolute; left: var(--c, 50%); bottom: -47px; border: 23px solid transparent; border-top-color: #1b1430; } .bo:after { content: ''; position: absolute; left: calc(var(--c, 50%) + 8px); bottom: -28px; border: 15px solid transparent; border-top-color: #fffdf6; }
  .bo b { color: #c9152c; }
`;
const nota = (txt, st) => `<div class="nota" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`, bo = (cls, txt, st) => `<div class="bo ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;

const ESCENAS = [
  { html: () => '' },
  // 1 · El aviso
  { html: () => bo('', 'OIGA, QUE ME HAN<br>PAGADO <b>DE MÁS</b>', 'left:50%;top:446px;font-size:84px;--c:76%') + nota('Según la denuncia de la empresa', 'top:1536px;font-size:34px'), anim: function (s, e, el) { const q = T1(e); ver(el.querySelector('.bo'), s, q.m1 + 0.1, q.tN - 0.02); ver(el.querySelector('.nota'), s, q.m1); } },
  // 2 · Se ha dormido
  { html: () => bo('', 'ME HE DORMIDO', 'left:50%;top:452px;font-size:106px;--c:52%') + nota('Según la denuncia de la empresa', 'top:1536px;font-size:34px'), anim: function (s, e, el) { const q = T2(e); ver(el.querySelector('.bo'), s, q.d1, q.tP - 0.02); ver(el.querySelector('.nota'), s, -1); } },
  { html: () => '' }, { html: () => '' }, { html: () => '' }
];

// ——— instantes de cada escena: los usan la animación (en la página) y los sonidos (aquí). Los golpes van en los huecos entre palabras ———
const TIEMPOS = `
const X1 = 0.95, X4 = 0.6, X5 = 1.95;   // colas: se esconde tras la lamparita · «por lo civil» · la hucha se desinfla (la voz espera)
const fvoz = (e) => e.seg[0].ini + e.seg[0].dur;
const T0 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { t1: 0.16, tC: 0.46, tT: 0.5, i0: 0.6, i1: 2.2, tB: M[1] - 0.18, tH: R[2].ini + 0.26, tE: R[3].ini + 0.32, tL: R[3].ini + 0.47, tG: R[3].ini + 0.66 }; };
const T1 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { t0: X1, c1: R[0].ini - 0.1, c2: M[0] - 0.1, m1: M[1] - 0.76, au: M[1] - 0.4, tN: M[2] - 0.28, tP: M[2] - 0.06, sg: M[2] + 0.66, sc: R[3].ini - 0.02 }; };
const T2 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { h1: 0.06, d1: M[0] - 0.06, tP: M[1] - 0.06, k0: M[1] + 0.04, k1: M[1] + 0.6, tD: M[1] + 0.54, tS: R[1].ini - 0.12, tA: M[3] - 0.3, tG: M[3] - 0.1 }; };
const T3 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { j0: M[0] - 0.14, p1: M[2] - 0.17, p2: M[3] - 0.15, cv: M[3] + 0.1, dd: M[4] + 0.1, tC: R[4].ini - 0.06, fc: fvoz(e) + 0.05 }; };
const T4 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { t0: X4, q0: X4 + 0.03, tN: M[0] - 0.26, z0: M[0] - 0.04, r1: M[1] - 0.2, r2: M[2] - 0.17, r3: M[4] - 0.16, hi: fvoz(e) + 0.1, de: fvoz(e) + 0.42 }; };
const T5 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini; return { D, t0: X5, tL: X5 + 0.16, m0: R[0].ini - 0.35, du: M[0] - 0.1, hu: fvoz(e) + 0.1, cz: fvoz(e) + 0.56 }; };
`;
const TI = new Function(TIEMPOS + 'return { X1, X4, X5, T0, T1, T2, T3, T4, T5, fvoz };')();

// ——— ayudas de la página ———
const POSES = `
const LIENZO = document.getElementById('c3d'), borra = (h, v) => { const a = Math.round(h || 0), b = Math.round(v || 0), f = document.getElementById('bar-f'); if (a < 2 && b < 2) { if (LIENZO.style.filter) LIENZO.style.filter = ''; return; } f.setAttribute('stdDeviation', a + ' ' + b); LIENZO.style.filter = 'url(#bar)'; };
const pico = (s, t0, d) => Math.max(0, 1 - Math.abs(s - t0) / d), une = Object.assign, mix = (a, b, u) => { const m = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k], y = b[k]; m[k] = Array.isArray(x) && Array.isArray(y) ? mezcla(x, y, u) : typeof x === 'number' || typeof y === 'number' ? lerp(x == null ? (W3.K.DEF[k] || 0) : x, y == null ? (W3.K.DEF[k] || 0) : y, u) : x === undefined ? y : y === undefined ? x : u < 0.5 ? x : y; } return m; };
const PUL3 = (c, e) => W3.X.pulido(c, { roughness: 0.3, envMapIntensity: 0.4, emissive: e, emissiveIntensity: 0.62 }), AMAR = [PUL3(0xffb300, 0xd98400)], ROJV = [PUL3(0xff4a3a, 0xd81a10)], VERDV = [PUL3(0x22c964, 0x0f9a48)], BLAN = [PUL3(0xffffff, 0xb8b8c8)], TINTA = new W3.X.T.MeshBasicMaterial({ color: 0x1a1430 });
const MUDAS = new Set(), muda = (k, m) => { if (MUDAS.has(k)) return; MUDAS.add(k); W3.S.traverse(o => { if (o.isMesh && (o.material === m || o.material === TINTA)) o.castShadow = false; }); };
const golpeT = (k, txt, s, t0, o, w, n) => { if (s < t0 - 0.13) return; W3.X.cae(k, txt, s, t0, o); const N = n || 12; for (let i = 0; i < N; i++) { const a = i / N * 6.2832; W3.X.cae(k + 'o' + i, txt, s, t0, Object.assign({}, o, { px: o.px + w * Math.cos(a), py: o.py + w * Math.sin(a), d: o.d + 0.035, mat: TINTA })); } muda(k + txt, o.mat); };
// caras de la hucha
const BUENA = { abre: 1.05, my: 0.75, cejaA: 0.9, bw: 0.075, bu: 0.008, bd: 0.022, bc: 0.035, rubor: 0.9 }, GLUP = { abre: 0.7, risa: 1, feliz: 0, cejaA: 0.6, bw: 0.06, bu: 0.004, bd: 0.004, bc: 0.045, rubor: 1 }, SUSTO = { abre: 1.3, pup: 0.55, my: 0.9, cejaA: 1.6, cejaT: -0.5, bw: 0.07, bu: 0.045, bd: 0.075, bc: 0 }, LLENA = { abre: 1.2, pup: 0.7, my: 0.2, cejaA: 1.4, cejaT: -0.6, bw: 0.05, bu: 0.02, bd: 0.028, bc: -0.005, rubor: 1 }, DISIM = { abre: 0.82, my: 0.35, cejaA: 1.2, cejaT: -0.35, bw: 0.045, bu: 0.012, bd: 0.012, bc: 0, rubor: 1 };
const CAM0 = [[0, 0.86, 3.05], [0, 0.6, 0]], CAMI = (u, k) => [[0, lerp(0.86, 2.3, u), lerp(3.05, 6.9 + (k || 0), u)], [0, lerp(0.6, 1.5, u), 0]];
const CAE = (A, a) => { if (a > -0.8) A.moneda(0, 1.0 - 1.45 * a, 0.02, 1.95 + 5 * a, 0.4, 0.35 + 2 * a, 0.84); };   // a: segundos que faltan (en negativo) para que se la trague
const CUBI = { mi: [0.5, 0.5, 0.3], md: [-0.5, 0.5, 0.3], di: [0, 1, 0.1], dd: [0, 1, 0.1], pi: [-0.6, 0, 0.8], pd: [0.6, 0, 0.8], fi: 0.9, fd: 0.9 };
const cubiertos = (A, y, s, k) => { A.cubierto(1, { x: 0.5, y: 0.6 + y + 0.012 * Math.sin(s * 9), z: 0.38, rz: -0.05, esc: k || 1 }); A.cubierto(0, { x: -0.5, y: 0.6 + y + 0.012 * Math.sin(s * 9 + 2), z: 0.38, rz: 0.05, esc: k || 1 }); };
`;

// 0 · Gancho: 0,00 día de cobro: la hucha, con su babero, y una moneda que cae · 0,46 se abre el cielo: LE PAGARON 330 NÓMINAS · se infla hasta llenar la pantalla · 2,3 27 AÑOS Y MEDIO DE SUELDO · hipo · ¡POR ERROR! · se esconde detrás de una lamparita: «AQUÍ NO HAY NADA»
const E0 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { t1, tC, tT, i0, i1, tB, tH, tE, tL, tG } = T0(e), D = e.fin - e.ini - 0.3 + X1; const uu = tramo(s, i0, i1), infla = Math.pow(uu, 1.15) * (1 + 0.05 * Math.sin(uu * PI) * Math.sin(s * 19)), z = s - t1, gl = z > 0 ? Math.exp(-z * 9) * Math.sin(z * 34) : 0, h = s - tH, hi = h > 0 ? Math.exp(-h * 6) * Math.sin(h * 24) : 0, esc_ = suave(tramo(s, tL, tL + 0.24)); A.sala({ alto: 1.8 * infla, somb: lerp(2.0, 5, infla), sy: lerp(0.6, 1.9, infla) });
  // la moneda del mes, y luego la catarata: todas van a la ranura
  const sue = A.HUC.y0(infla) + A.RAD(infla) * 0.94; if (s < t1) CAE(A, s - t1); for (let k = 0; k < 9; k++) { const tk = tC - 0.06 + 0.21 * k, uk = Math.pow(tramo(tk, i0, i1), 1.15), ul = Math.pow(tramo(tk + 0.3, i0, i1), 1.15), ck = CAMI(uk), top = ck[1][1] + 0.4245 * ck[0][2] + 0.15; if (s > tk) { A.lluvia(s, tk, { n: 32, dur: 0.24, de: [0, top, 0.1], abre: [0.3 + 0.75 * uk, 0.25, 0.3], v: [0, -3.6 - 3 * uk, 0], dv: [0.25, 0.8, 0.2], suelo: A.HUC.y0(ul) + A.RAD(ul) * 0.9, traga: 1, sem: k, esc: lerp(0.8, 1.05, uk) }); A.lluvia(s, tk + 0.05, { n: 13, dur: 0.24, de: [0, top, 0.9], abre: [lerp(0.8, 2.3, uk), 0.3, 1.3], v: [0, -3.4 - 3 * uk, 0], dv: [0.5, 1, 0.4], suelo: 0, sem: 20 + k, esc: lerp(0.8, 1.05, uk) }); } }
  const mir = tH + 0.24, P = s < t1 ? BUENA : s < tC - 0.02 ? mix(BUENA, GLUP, suave(tramo(s, t1, t1 + 0.08))) : s < tC + 0.2 ? SUSTO : s < tB + 0.1 ? une({}, LLENA, { my: 0.9 * (1 - uu) + 0.1, bw: 0.06, bu: 0.03 + 0.012 * Math.sin(s * 40), bd: 0.05 + 0.012 * Math.sin(s * 40) }) : h < 0 ? une({}, LLENA, { bw: 0.04, bu: 0.004, bd: 0.004, abre: 1.0 }) : h < 0.22 ? une({}, SUSTO, { my: 0.1, bu: 0.03, bd: 0.05 }) : une({}, DISIM, { mx: s < tL ? 0.95 * Math.sin((s - mir) * 9) : 0.8 * Math.sin((s - tL) * 3.4 + 0.8), my: s < tL ? 0 : 0.45 });
  const baj = 0.2 * esc_; A.hucha(une({ t, y: 0.03 * (1 - infla) - baj + 0.14 * Math.max(0, hi), infla, aplasta: 1 - 0.1 * gl + 0.06 * hi + (s > i0 && s < i1 ? 0.02 * Math.sin(s * 31) : 0), tiembla: s > i0 && s < tB ? 1.5 : 0, babero: 1, orejas: s > tC && s < tH ? 0.5 : 0, hocico: 0.1 * Math.max(0, hi) }, P, s < i0 + 0.1 ? CUBI : s > tG - 0.1 ? { mundo: 1, mi: [0.8, 1.98, 2.14], di: [-0.1, 1, 0.1], pi: [-0.6, 0, 0.8], fi: 0.9, Lb: 0.5 } : {}));
  if (s < i0 + 0.1) cubiertos(A, 0.02 * gl, s); else if (s < i0 + 0.7) { const v = s - i0 - 0.1; [0, 1].forEach(i => { const g = i ? 1 : -1; A.cubierto(i, { x: g * (0.5 + 2.6 * v), y: 0.62 + 2.6 * v - 5 * v * v, z: 0.4 + v, rz: -g * 11 * v }); }); } A.plato({ y: 0, x: s > i0 ? -1.6 * Math.pow(tramo(s, i0, i0 + 0.5), 2) * 2 : 0, z: s > i0 ? 1.4 * tramo(s, i0, i0 + 0.5) : 0 });
  if (z > 0) F.chispas(s, t1, [0, 0.98, 0.1], 0.35, 10); if (h > 0) { const v = h; A.moneda(0.3 * v, sue + 2.6 * v - 5 * v * v, 0.4 + 1.2 * v, 9 * v, 0.4, 5 * v, 1.2); F.humo(s, tH, [0, sue, 0.3], 0.5, 9); }
  // la lamparita, que no tapa nada, y el cartel
  if (s > tL - 0.05) { const v = rebote(tramo(s, tL, tL + 0.24)), yb = lerp(0.4, 1.61, v); A.mesita({ x: 0.03, y: yb, z: 5.1, esc: 0.5 }); A.lampara({ x: 0.03, y: yb, z: 5.1, esc: 0.62, rz: 0.05 * Math.sin((s - tL) * 24) * Math.exp(-(s - tL) * 5) }); } const c = rebote(tramo(s, tG, tG + 0.2)); if (c > 0.02) A.cartel({ x: 0.7, y: lerp(1.7, 2.97, c), z: 2.2, rz: -0.05 + 0.05 * Math.sin((s - tG) * 17) * Math.exp(-(s - tG) * 3), esc: 1.0 });
  const ci = CAMI(infla), cf = [[0, 2.45, 8.4], [0.02, 1.95, 0]]; camara(W, s < tH ? [[ci[0][0], ci[0][1], ci[0][2] - (s < i0 ? 0.16 * tramo(s, 0, i0) : 0.16 * (1 - infla))], ci[1]] : via(s, [[tH, ...CAMI(1)], [tL - 0.1, [0, 2.3, 6.65], [0, 1.5, 0], 'r'], [tL + 0.22, ...cf, 'g'], [D + 0.3, [0, 2.4, 8.0], [0.02, 1.96, 0], 'r']]), sacude(s, [[t1, 0.02], [tC + 0.2, 0.03], [tB, 0.07], [tH, 0.05], [tE, 0.05]]));
  if (s < tB - 0.02) { golpeT('a2', '330', s, tT, { px: 540, py: 1322, d: 1.5, alto: 214, max: 900, rz: 0.012, mat: AMAR[0] }, 14, 12); golpeT('a3', 'NÓMINAS', s, tT + 0.1, { px: 540, py: 1494, d: 1.48, alto: 126, max: 900, rz: 0.012, mat: AMAR[0] }, 11, 12); }
  else if (s < tE - 0.02) { golpeT('b1', '27  AÑOS  Y  MEDIO', s, tB, { px: 540, py: 1338, d: 1.5, alto: 140, max: 950, rz: 0.012, mat: AMAR[0] }, 11, 12); golpeT('b2', 'DE  SUELDO', s, tB + 0.08, { px: 540, py: 1486, d: 1.48, alto: 140, max: 900, rz: 0.012, mat: AMAR[0] }, 11, 12); } else golpeT('c1', '¡POR  ERROR!', s, tE, { px: 540, py: 1470, d: 1.5, alto: 142, max: 920, rz: -0.03, mat: ROJV[0] }, 12, 12);
};

// 1 · CHILE, 2022: una mano detrás del mostrador («OIGA, QUE ME HAN PAGADO DE MÁS») y al teléfono se le cae el auricular · ¡plas!, la nota en la frente: MAÑANA A PRIMERA HORA, AL BANCO · la hucha, enorme, se esconde detrás de un paraguas cerrado
const E1 = function (t, s, e, W, X, F, K, Q, C, A) {
  if (s < X1) { E0(t, ESC[1].ini - ESC[0].ini + s, ESC[0], W, X, F, K, Q, C, A); return; }
  const { t0, c1, c2, m1, au, tN, tP, sg, sc } = T1(e), D = e.fin - e.ini - 0.3; borra(95 * Math.max(pico(s, t0, 0.05), pico(s, tN, 0.05)), 0);
  if (s < tN) {   // ——— el mostrador
    A.sala({ sinCuadro: 1, alto: 1, somb: 2.2, sy: 1.6 }); A.mostrador({ y: 1.0, z: 0.7 }); const u = tramo(s, au, au + 0.36), v = rebote(tramo(s, m1, m1 + 0.24)), z = s - m1, g = 0.2 * Math.sin(z * 13), oye = s > au - 0.06, bz = s - au - 0.3, bo_ = bz > 0 ? Math.exp(-bz * 7) * Math.abs(Math.sin(bz * 19)) : 0;
    const bc = [c1, c2].reduce((a, q) => a + (s > q ? Math.exp(-(s - q) * 7) * Math.sin((s - q) * 27) : 0), 0); A.telefono({ x: -0.42, y: 1.05 + 0.1 * Math.max(0, bc), z: 0.72, esc: 0.92, ry: 0.14 + 0.05 * bc, auric: u, aplasta: 1 + (oye ? 0.07 * Math.exp(-(s - au) * 5) * Math.sin((s - au) * 26) : 0.012 * Math.sin(s * 9) - 0.1 * bc), mx: s < c2 ? -0.1 : s < m1 ? 0.7 : 0.85, my: s < m1 ? -0.75 : 0.55, abre: oye ? 1.3 : s < m1 ? 0.92 : 1.0, pup: oye ? 0.55 : 1, cejaA: oye ? 1.8 : 0.3 }); void bo_;
    if (s > m1 - 0.02) C.manos(1, [0.7, 0.2, 0.0], [0.6 + 0.3 * g, lerp(0.55, 1.72, v), 0.3], { di: [g * 1.4, 1, 0.05], pi: [0, 0, 1], fi: 0.04, Lb: 1.3 });
    if (bz > 0 && bz < 0.5) F.humo(s, au + 0.3, [0.15, 1.08, 1.2], 0.3, 8); for (let i = 0; i < 3; i++) if (oye) K.mete(RAYO, -0.42 + 0.42 * (i - 1), 2.02 + 0.1 * (1 - Math.abs(i - 1)), 0.7, { rz: -0.5 * (i - 1), esc: Math.exp(-(s - au) * 3) });
    camara(W, via(s, [[t0, [0.06, 1.95, 5.3], [0.06, 1.58, 0]], [m1, [0.06, 1.95, 5.0], [0.06, 1.6, 0], 'r'], [tN, [0.06, 1.92, 4.75], [0.06, 1.6, 0], 'r']]), sacude(s, [[c1, 0.02], [c2, 0.02], [au + 0.3, 0.03]]));
    golpeT('c1', 'CHILE,', s, c1, { px: 300, py: 1452, d: 1.5, alto: 118, max: 480, rz: 0.012, mat: AMAR[0] }, 11, 12); golpeT('c2', '2022', s, c2, { px: 762, py: 1452, d: 1.5, alto: 118, max: 420, rz: 0.012, mat: AMAR[0] }, 11, 12); return;
  }
  // ——— la nota, en la frente; y ella, detrás de un paraguas
  A.sala({ sinCuadro: 1, alto: 1.6, somb: 4.4, sy: 1.7 }); const z = s - tP, im = z > 0 ? Math.exp(-z * 5) * Math.sin(z * 24) : 0, hid = suave(tramo(s, sg, sg + 0.24)), c = rebote(tramo(s, sc, sc + 0.2)), baj = 0.14 * hid;
  A.hucha(une({ t, infla: 0.8, x: 0.06 * hid, y: -baj, aplasta: 1 - 0.06 * im, babero: 1 }, z < 0 ? une({}, LLENA, { bw: 0.04, bu: 0.004, bd: 0.004, my: 0.4, mx: 0.5 }) : s < sg - 0.05 ? { abre: 1.15, pup: 0.8, my: 1, mx: 0.1, bizco: 1, cejaA: 1.5, bw: 0.045, bu: 0.012, bd: 0.02, bc: 0 } : une({}, DISIM, { mx: 0.95 * Math.sin((s - sg) * 5 + 0.6), my: 0.1 }), { mundo: 1, fi: 0.3 }, s > sc - 0.1 ? { md: [-0.62, 0.86, 2.36], dd: [0.05, 1, 0.1], pd: [0.4, 0, 0.9], fd: 0.9, Lb: 0.5 } : { fd: 0.3 }));
  const vN = Math.pow(tramo(s, tN - 0.02, tP), 1.6), N = z < 0 ? mezcla([1.7, 2.9, 3.4], [0.02, 2.68, 1.42], vN) : [0.02, 2.68 - baj, 1.42]; A.notita({ x: N[0], y: N[1], z: N[2], rx: -0.22 - 0.25 * Math.max(0, im), rz: 0.04 + 0.03 * im, esc: 0.98 });
  { const v = suave(tramo(s, tP + 0.05, tP + 0.34)), H = mezcla([N[0] + 0.58, N[1] - 0.12 + baj, N[2] + 0.24], [2.2, 2.8, 4.0], v); if (v < 0.98) C.manos(1, [2.4, 1.7, 4.6], H, { di: [-0.9, 0.35, -0.2], pi: [0, 0, -1], fi: 0.08, Lb: 2.4 }); } if (z > 0) { [-0.7, 0.7].forEach(x => F.humo(s, tP, [x, 2.6, 1.3], 0.4, 8)); }
  if (s > sg - 0.12) { const ca = Math.pow(tramo(s, sg - 0.12, sg + 0.03), 2), zp = s - sg - 0.03, ip = zp > 0 ? Math.exp(-zp * 6) * Math.sin(zp * 26) : 0; A.paraguas({ x: 0.1, y: 3.4 * (1 - ca), z: 2.05, rz: -0.05 + 0.1 * ip, esc: 0.96 }); if (zp > 0) F.humo(s, sg + 0.03, [0.1, 0.05, 2.3], 0.45, 9); }
  if (c > 0.02) A.cartel({ x: -0.6, y: lerp(0.2, 1.34, c), z: 2.5, rz: 0.05 + 0.05 * Math.sin((s - sc) * 17) * Math.exp(-(s - sc) * 3), esc: 0.8 });
  camara(W, via(s, [[tN, [0, 2.2, 7.3], [0, 1.72, 0]], [tP, [0, 2.2, 7.1], [0, 1.74, 0], 'r'], [tP + 0.16, [0, 2.2, 7.5], [0, 1.72, 0], 'g'], [sg, [0, 2.2, 7.3], [0, 1.72, 0], 'r'], [sg + 0.24, [0, 2.15, 7.5], [0, 1.62, 0], 'g'], [D + 0.3, [0, 2.1, 7.1], [0, 1.62, 0], 'r']]), sacude(s, [[tP, 0.06], [sg + 0.03, 0.03]]));
};

// 2 · LAS 11:00: el despertador ronca con antifaz («ME HE DORMIDO») · pasan tres hojas del calendario · se abre la puerta y entra el maletín con patas: DIMISIÓN… y, en el silencio, se pone las gafas y la corbata: CON UN ABOGADO
const E2 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { h1, d1, tP, k0, k1, tD, tS, tA, tG } = T2(e), D = e.fin - e.ini - 0.3; borra(95 * Math.max(pico(s, 0, 0.05), pico(s, tP, 0.05)), 0);
  if (s < tP) {   // ——— las once
    A.sala({ tono: 'noche', sinCuadro: 1, alto: 0.4 }); const ro = Math.sin(s * 5.4 - 0.6), ab = Math.max(0, ro); A.despertador({ t, y: 0, esc: 0.88, aplasta: 1 + 0.035 * ro, bw: 0.1, bu: 0.012 + 0.05 * ab, bd: 0.014 + 0.08 * ab, bc: 0, lado: 0.03 * Math.sin(s * 2.7), rubor: 0.7 });
    for (let i = 0; i < 3; i++) { const w = (s * 0.8 + i / 3 + 0.1) % 1; A.zeta(i, { x: 0.36 + 0.5 * w + 0.05 * Math.sin(w * 9), y: 0.82 + 0.75 * w, z: 0.7, rz: -0.25 * Math.sin(w * 7), esc: 0.35 + 0.6 * w, op: Math.min(1, 6 * w) * (1 - Math.pow(w, 5)) }); }
    camara(W, via(s, [[0, [0, 1.2, 4.7], [0, 0.98, 0]], [tP, [0, 1.16, 4.2], [0, 0.96, 0], 'r']]), sacude(s, [[h1, 0.03]])); golpeT('h1', 'LAS  11:00', s, h1, { px: 540, py: 1440, d: 1.5, alto: 142, max: 900, rz: 0.012, mat: AMAR[0] }, 12, 12); return;
  }
  // ——— tres hojas del calendario… y a la puerta
  A.sala({ sinCuadro: 1, alto: 0.8, somb: 2.6, sy: 1.0 }); A.calendario({ x: -1.62, y: 1.5, z: -0.6, esc: 1.2, n: 3 * tramo(s, k0, k1) }); A.puerta({ x: 0.72, y: 0, z: -1.5, abre: rebote(tramo(s, tD, tD + 0.26)) });
  const an = tramo(s, tD + 0.04, tS), en = suave(an), z = s - tS, ef = suave(tramo(s, tS, tS + 0.16)), ga = Math.pow(tramo(s, tA, tG), 2), la = suave(tramo(s, tA + 0.02, tG + 0.06)), gz = s - tG, ig = gz > 0 ? Math.exp(-gz * 7) * Math.sin(gz * 28) : 0, xm = lerp(0.78, 0.62, en), zm = lerp(-2.0, 0.55, en), co = rebote(tramo(s, tG + 0.02, tG + 0.24));
  if (an > 0.001) { A.maletin(une({ t, x: xm, y: 0, z: zm, anda: an < 1 ? 1 : 0, gafas: ga, corbata: co, aplasta: 1 - 0.06 * ig, mundo: 1, mi: mezcla([xm + 0.5, 0.44 + 0.06 * ef, zm + 0.5 + 0.12 * ef], [xm + 0.5, 0.86, zm + 0.42], la), md: [xm - 0.5 - 0.2 * la, 0.44 + 0.06 * ef - 0.1 * la, zm + 0.5 + 0.12 * ef], di: mezcla([-0.5, 0.1, 0.9], [-0.2, 1, 0.2], la), dd: [0.5, 0.1, 0.9], pi: mezcla([-0.9, 0, -0.3], [-1, 0, 0.3], la), pd: [0.9, 0, -0.3], fi: lerp(0.6, 0.35, la) }, s < tA ? { abre: 0.8, cejaT: 0.7, cejaA: 0.1, bw: 0.09, bc: -0.02, mx: -0.1, my: 0 } : gz < 0 ? { abre: 1.1, my: 0.95, cejaA: 1.2, bw: 0.05, bc: 0 } : { abre: 0.86, cejaA: 0.9, cejaD: 0.03, bw: 0.13, bc: 0.035, my: 0.05, risa: 0.3 }));
    A.sobreD({ x: xm - 0.33 * la, y: 0.36 + 0.06 * ef - 0.13 * la + 0.05 * an * (1 - an) * Math.sin(s * 24), z: zm + 0.62 + 0.14 * ef, rz: 0.02 * Math.sin(s * 5) + 0.07 * la, esc: 0.86 + 0.1 * ef - 0.32 * la }); if (z > 0) F.humo(s, tS, [xm, 0.05, zm + 0.5], 0.5, 9); if (gz > 0) F.chispas(s, tG, [xm, 1.0, zm + 0.5], 0.5, 12); }
  camara(W, via(s, [[tP, [-1.62, 1.55, 3.5], [-1.62, 1.28, -0.6]], [k1, [-1.6, 1.55, 3.25], [-1.6, 1.28, -0.6], 'r'], [tD + 0.24, [0.62, 1.4, 4.6], [0.66, 0.82, -0.2], 'g'], [tS - 0.02, [0.62, 1.3, 4.5], [0.64, 0.6, 0], 'r'], [tS + 0.16, [0.62, 1.2, 4.2], [0.62, 0.46, 0], 'g'], [tA, [0.62, 1.18, 4.05], [0.62, 0.46, 0], 'r'], [tG + 0.14, [0.58, 1.2, 4.3], [0.58, 0.4, 0], 'g'], [D + 0.3, [0.58, 1.18, 4.05], [0.58, 0.42, 0], 'r']]), sacude(s, [[k0 + 0.18, 0.02], [k0 + 0.36, 0.02], [k1, 0.02], [tD, 0.03], [tS, 0.05], [tG, 0.06]]));
  if (s < tS - 0.16) golpeT('k1', 'A  LOS  3  DÍAS', s, tP + 0.08, { px: 540, py: 1456, d: 1.5, alto: 132, max: 930, rz: 0.012, mat: AMAR[0] }, 11, 12); if (s > tG - 0.13) golpeT('g1', 'CON  UN  ABOGADO', s, tG, { px: 540, py: 1458, d: 1.5, alto: 128, max: 940, rz: 0.012, mat: AMAR[0] }, 11, 12);
};

// 3 · El juzgado: la hucha, gigante, detrás del maletín, que le tapa solo el morro · ¡PUM!: ABSUELTO, y confeti · ¡PUM!: PERO NO ES TUYO (el confeti vuelve a su mano y el cartel se esconde) · la jueza, con el dedo · ¡PUM!: POR LO CIVIL
const E3 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { j0, p1, p2, cv, dd, tC, fc } = T3(e), D = e.fin - e.ini - 0.3 + X4, cer = s > dd && s < tC - 0.3; borra(80 * Math.max(pico(s, 0, 0.05), pico(s, dd, 0.05), pico(s, tC - 0.3, 0.05)), 0); Q.juzgado(); Q.mesa({ y: 0.35, z: -0.1, sinLampara: 1 }); 
  // la jueza y su mazo
  const pega = (p) => (s < p - 0.3 ? 0 : s < p ? 0.95 * suave(tramo(s, p - 0.3, p - 0.1)) * (1 - Math.pow(tramo(s, p - 0.1, p), 2)) : 0.12 * Math.exp(-(s - p) * 9) * Math.abs(Math.sin((s - p) * 24))), gi = Math.max(pega(p1), pega(p2), pega(fc)), w = 0.4 * Math.sin((s - dd) * 12);
  C.jueza(une({ x: -0.24, y: 0.35, z: -0.6, mundo: 1, mi: [-0.03, 1.385, 0.2], di: [0.2, 0.2, 1], pi: [0, -1, 0], fi: 0.95, md: [-0.58, 1.27, 0.05], dd: [0.2, -0.1, 1], pd: [0, -1, 0], fd: 0.3 }, s < p1 ? { abre: 0.9 * K.parpadea(s, 0.4), mx: 0.5, my: -0.1, bw: 0.12, bc: 0.01 } : s < p2 - 0.1 ? { mx: 0.5, my: 0, bw: 0.18, bc: 0.07, cejaA: 0.6 } : { mx: cer ? 0.35 : 0.6, my: -0.05, abre: 0.78, cejaT: 0.55, enf: 0.25, bw: 0.12, bu: cer ? 0.014 + 0.02 * Math.abs(Math.sin(s * 14)) : 0.006, bd: cer ? 0.02 + 0.04 * Math.abs(Math.sin(s * 14 + 0.4)) : 0.006, bc: -0.03, cab: [0, 0.16 + (cer ? 0.12 * Math.sin((s - dd) * 12 + 0.6) : 0), 0] }, cer ? { mi: [0.06 + 0.06 * w, 1.52, 0.42], di: [w, 1, 0.1], pi: [0, 0, 1], fi: [0.8, 0.02, 1, 1] } : {})); Q.mazo({ x: -0.83, y: 1.215, z: 0.16, giro: gi });
  // la hucha: gigante; el maletín le tapa el morro
  const HX = 0.95, HZ = 1.0, z1 = s - p1, z2 = s - p2, ale = s > p1 + 0.06 && s < p2, pi1 = z1 > 0 ? Math.exp(-z1 * 5) * Math.sin(z1 * 26) : 0, pi2 = z2 > 0 ? Math.exp(-z2 * 6) * Math.sin(z2 * 26) : 0, sal = ale ? 0.13 * Math.abs(Math.sin(z1 * 9)) : 0, Mo = [1.3, 1.36 + 0.24 * suave(tramo(s, p1 - 0.05, p1 + 0.08)) + sal, 2.24], cie = suave(tramo(s, cv + 0.36, cv + 0.46)), b1 = suave(tramo(s, p2 + 0.14, p2 + 0.32)), b2 = suave(tramo(s, p2 + 0.28, p2 + 0.52)), en1 = 1 - Math.pow(1 - tramo(s, -0.05, 0.34), 2.6), em = tramo(s, 0.28, 0.56), ec = rebote(tramo(s, j0, j0 + 0.2)), CA = mezcla(mezcla([HX - 1.1, 1.2 + sal - 0.06 * pi2, HZ + 0.98], [HX - 1.28, 1.0, HZ + 0.4], b1), [HX - 0.1, 0.95, HZ - 1.2], b2), dxe = 2.2 * (1 - en1), HXx = HX + dxe; Mo[0] += dxe; CA[0] += dxe;
  const P = s < p1 ? une({}, DISIM, { mx: 0.9 * Math.sin(s * 5), my: 0.15 }) : ale ? { feliz: 1, cejaA: 1.4, bw: 0.09, bu: 0.012, bd: 0.05, bc: 0.05, rubor: 1 } : s < cv + 0.4 ? une({}, SUSTO, { my: 0.6, mx: 0.35, bu: 0.018, bd: 0.03 }) : s < tC ? { abre: 0.8, mx: -0.75, my: 0.05, cejaA: 1.1, cejaT: -0.7, bw: 0.045, bu: 0.004, bd: 0.004, bc: -0.012, rubor: 1 } : { abre: 0.66, mx: -0.55, my: -0.5, cejaA: 1, cejaT: -0.9, bw: 0.06, bu: 0.004, bd: 0.004, bc: -0.03, rubor: 1 };
  if (!cer) A.hucha(une({ t, infla: 0.44, x: HXx, z: HZ, ry: -0.16, rz: 0.12 * (1 - en1), y: sal, aplasta: 1 + 0.06 * pi1 - 0.05 * pi2, babero: 1, mundo: 1, mi: Mo, di: [0.1, 1, 0.2], pi: [-0.2, 0, 1], fi: s < p1 ? 0.8 : s < cv ? 0.02 : 0.02 + 0.9 * cie, Lb: 0.5, md: b2 > 0.5 ? [HX - 0.98, 0.72, HZ - 0.1] : [CA[0] - 0.05, CA[1] - 0.36, CA[2] - 0.14], dd: [0, 1, 0.2], pd: [0.4, 0, 0.9], fd: 0.9 }, P)); if (ec > 0.02 && b2 < 0.99 && !cer) A.cartel({ x: CA[0], y: CA[1] - 1.5 * (1 - ec), z: CA[2], rz: 0.05 + 0.02 * Math.sin(s * 4) + 0.3 * b1, ry: 0.8 * b2, esc: 0.64 });
  if (!cer) A.maletin(une({ t, x: HX - 0.12 + 1.3 * (1 - em), y: 0.46 * em + 1.3 * em * (1 - em) * 1.6, z: HZ + 1.12, esc: 0.58, anda: em < 1 ? 1 : 0, aplasta: 1 + 0.05 * pi1 + (s > 0.56 ? 0.12 * Math.exp(-(s - 0.56) * 8) * Math.sin((s - 0.56) * 26) : 0), bw: 0.13, bc: 0.02, mi: [0.72, 0.62, 0.2], md: [-0.72, 0.62, 0.2] }, s < p1 ? { abre: 0.84, mx: -0.5, my: 0.3, cejaT: 0.4 } : ale ? { feliz: 1, bw: 0.18, bc: 0.06, bd: 0.05, cejaA: 1, mi: [0.82, 1.1, 0.25], di: [0.2, 1, 0], pi: [0, 0, 1], fi: 0.9 } : { abre: 1.1, mx: -0.6, my: 0.5, cejaA: 1.3, bw: 0.07, bc: -0.01 })); C.banquillo({ x: HX - 0.12, y: 0.04, z: HZ + 1.12, esc: 1.05 });
  // el confeti sale… y vuelve a su mano
  const T_ = s < p2 ? s - p1 - 0.02 : s < cv ? p2 - p1 - 0.02 : (p2 - p1 - 0.02) * (1 - Math.pow(tramo(s, cv, cv + 0.4), 0.8)); if (s > p1 + 0.02 && !cer) A.confe(T_, [Mo[0], Mo[1] + 0.16, Mo[2]], { abre: 1.5, alto: 1.0, dx: -0.95, esc: 1.15 });
  F.golpe(0, s, p1, [-0.75, 1.3, 0.4], 0.32); F.golpe(1, s, p2, [-0.75, 1.3, 0.4], 0.32); if (s > fc) F.golpe(2, s, fc, [-0.75, 1.3, 0.4], 0.32);
  const LG = [[0, [0.3, 1.6, 6.6], [0.3, 1.02, 0]], [p1 - 0.06, [0.32, 1.58, 6.2], [0.32, 1.0, 0], 'r'], [p1 + 0.14, [0.34, 1.64, 6.6], [0.34, 1.0, 0], 'g'], [p2 - 0.06, [0.34, 1.62, 6.4], [0.34, 1.0, 0], 'r'], [p2 + 0.12, [0.34, 1.6, 6.0], [0.34, 0.95, 0], 'g'], [dd, [0.35, 1.58, 5.8], [0.35, 0.95, 0], 'r']];
  camara(W, cer ? via(s, [[dd, [-0.46, 1.7, 2.35], [-0.2, 1.36, -0.4]], [tC - 0.3, [-0.42, 1.68, 2.1], [-0.2, 1.38, -0.4], 'r']]) : s < dd ? via(s, LG) : via(s, [[tC - 0.3, [0.36, 1.58, 5.8], [0.36, 0.98, 0]], [tC - 0.04, [0.36, 1.58, 5.7], [0.36, 0.98, 0], 'r'], [tC + 0.14, [0.34, 1.62, 6.1], [0.34, 0.96, 0], 'g'], [D + 0.3, [0.34, 1.6, 5.8], [0.34, 0.96, 0], 'r']]), sacude(s, [[0.56, 0.03], [p1, 0.11], [p2, 0.12], [tC, 0.03], [fc, 0.12]]));
  if (s < p2 - 0.02) golpeT('p1', 'ABSUELTO', s, p1, { px: 540, py: 1440, d: 1.5, alto: 172, max: 920, rz: 0.012, mat: VERDV[0] }, 12, 12); else { golpeT('p2', 'PERO  NO  ES  TUYO', s, p2, { px: 540, py: 1340, d: 1.5, alto: 124, max: 940, rz: 0.012, mat: AMAR[0] }, 11, 12); golpeT('p3', 'POR  LO  CIVIL', s, tC, { px: 540, py: 1486 + 26 * Math.exp(-Math.max(0, s - fc) * 9) * Math.sin(Math.max(0, s - fc) * 40), d: 1.48, alto: 140, max: 900, rz: 0.012, mat: ROJV[0] }, 12, 12); }
};

// 4 · ¿Y EN ESPAÑA? · la nómina con demasiados ceros, que tiemblan · dos tablones, uno detrás de otro: SE DEVUELVE · SI LO SABES Y TE LO QUEDAS, PUEDE SER DELITO · hipo… y la hucha sale volando como un globo
const E4 = function (t, s, e, W, X, F, K, Q, C, A) {
  if (s < X4) { E3(t, ESC[4].ini - ESC[3].ini + s, ESC[3], W, X, F, K, Q, C, A); return; }
  const { t0, q0, tN, z0, r1, r2, r3, hi, de } = T4(e), D = e.fin - e.ini - 0.3 + X5; borra(95 * pico(s, t0, 0.05), 0); const h = s - hi, hp = h > 0 ? Math.exp(-h * 7) * Math.sin(h * 26) : 0, u = tramo(s, de, de + 1.45), vue = s > de;
  A.sala({ alto: 1.8, somb: 5, sy: 1.9 });
  // la hucha
  const V = via(s, [[de, [0, 0, 0], [0, 0, 0]], [de + 0.26, [-0.72, 1.25, 0.6], [0.7, 0, 0], 's'], [de + 0.52, [0.72, 1.55, 0.9], [-0.9, 0, 0], 's'], [de + 0.76, [-0.62, 1.9, 1.3], [1.1, 0, 0], 's'], [de + 1.0, [0.6, 1.62, 1.6], [-1.3, 0, 0], 's'], [de + 1.24, [-0.34, 2.05, 1.9], [1.6, 0, 0], 's'], [de + 1.5, [0.4, 3.9, 2.2], [-0.6, 0, 0], 's']]), inf = vue ? 0.8 * Math.pow(1 - tramo(s, de, de + 1.2), 1.6) : 0.8;
  const P = s < tN - 0.05 ? { abre: 1.0, mx: 0.85 * Math.sin((s - t0) * 5 - 0.6), my: 0.15, cejaA: 1.1, bw: 0.05, bu: 0.006, bd: 0.006, bc: 0.02 } : s < r1 ? une({}, SUSTO, { my: -0.4, bu: 0.012, bd: 0.02 }) : s < r2 ? { abre: 1.2, pup: 0.7, my: -0.75, cejaA: 1.4, cejaT: -0.4, bw: 0.04, bu: 0.01, bd: 0.01 } : s < r3 ? { abre: 1.15, pup: 0.7, my: -0.8, mx: 0.75 * Math.sin((s - r2) * 4.4 - 1.2), cejaA: 1.4, cejaT: -0.6 } : h < 0 ? { abre: 1.35, pup: 0.42, my: -0.35, cejaA: 1.8, cejaT: -0.9, tiembla: 1.6, rubor: 0.4 } : !vue ? { abre: 1.3, pup: 0.6, my: 0.2, cejaA: 1.7, bw: 0.05, bu: 0.03, bd: 0.05 } : { abre: 1.3, pup: 0.5, bizco: 0.6, my: 0, mx: 0.4 * Math.sin(s * 17), cejaA: 1.6, cejaT: -0.6, bw: 0.045, bu: 0.035, bd: 0.045 };
  if (u < 0.999) A.hucha(une({ t, infla: inf, x: V[0][0], y: V[0][1] + 0.16 * Math.max(0, hp), z: V[0][2], rz: V[1][0], ry: vue ? 0.5 * Math.sin((s - de) * 9) : 0, aplasta: vue ? 1 + 0.1 * Math.sin(s * 40) : 1 + 0.07 * hp, babero: 1, hocico: 0.1 * Math.max(0, hp), sinPies: 0 }, P)); if (h > 0) F.humo(s, hi, [0, 3.7, 0.3], 0.6, 9); if (vue) for (let i = 0; i < 7; i++) { const q = de + 0.03 + i * 0.19; if (s > q) { const G = via(q, [[de, [0, 0.8, 0.8], [0, 0, 0]], [de + 0.26, [-0.72, 1.6, 0.8], [0, 0, 0], 's'], [de + 0.52, [0.72, 1.8, 1.0], [0, 0, 0], 's'], [de + 0.76, [-0.62, 2.1, 1.3], [0, 0, 0], 's'], [de + 1.0, [0.6, 1.9, 1.6], [0, 0, 0], 's'], [de + 1.24, [-0.34, 2.3, 1.9], [0, 0, 0], 's']])[0]; F.humo(s, q, G, 0.55, 9); } }
  if (s > r3 && !vue) SUDA(s, tramo(s, r3, r3 + 0.12), A.RAD(0.8), A.HUC.y0(0.8));
  // la nómina, con sus ceros de más
  if (s > tN - 0.16 && s < r1 + 0.2) { const ca = Math.pow(tramo(s, tN - 0.16, tN), 2), z = s - tN, im = z > 0 ? Math.exp(-z * 7) * Math.sin(z * 24) : 0, sa = tramo(s, r1 - 0.06, r1 + 0.16); A.nomina({ x: 0, y: 1.74 + 4 * (1 - ca) - 3.4 * sa * sa, z: 2.7, rz: 0.03 * im + 0.5 * sa, esc: 0.88, ceros: 6 * tramo(s, z0, z0 + 0.5), tiembla: tramo(s, z0 + 0.2, z0 + 0.5), t }); if (z > 0) [-0.8, 0.8].forEach(x => F.humo(s, tN, [x, 1.0, 2.6], 0.4, 9)); }
  // los tablones: SE DEVUELVE · SI LO SABES Y TE LO QUEDAS, · y, con la voz, PUEDE SER DELITO
  camara(W, via(s, [[t0, [0, 2.1, 7.4], [0, 1.5, 0]], [tN - 0.04, [0, 2.1, 7.0], [0, 1.48, 0], 'r'], [r1 - 0.05, [0, 2.0, 7.1], [0, 1.5, 0], 'r'], [r1 + 0.12, [0, 1.76, 7.95], [0, 0.64, 0], 'g'], [r2 - 0.05, [0, 1.76, 7.8], [0, 0.64, 0], 'r'], [r2 + 0.12, [0, 1.72, 7.95], [0, 0.62, 0], 'g'], [r3 - 0.03, [0, 1.71, 7.8], [0, 0.62, 0], 'r'], [r3 + 0.12, [0, 1.7, 7.7], [0, 0.6, 0], 'g'], [hi, [0, 1.7, 7.62], [0, 0.6, 0], 'r'], [D + 0.3, [0, 1.7, 7.8], [0, 0.62, 0], 'r']]), sacude(s, [[tN, 0.05], [r1, 0.09], [r2, 0.07], [r3, 0.09], [hi, 0.03], [de + 0.05, 0.04]]));
  [[0, r1, 1.06, 3.6], [1, r2, 0.35, 3.58]].forEach(([i, q, y, zz]) => { if (s < q - 0.17) return; const ca = Math.pow(tramo(s, q - 0.17, q), 2), z = s - q, im = z > 0 ? Math.exp(-z * 6) * Math.sin(z * 22) : 0, g3 = i && s > r3 ? Math.exp(-(s - r3) * 7) * Math.sin((s - r3) * 26) : 0; A.tablon(i, { x: 0, y: y + 3.6 * (1 - ca) + 0.04 * im - 0.03 * g3, z: zz, rz: 0.012 * im, esc: 0.93 }); if (z > 0) [-1, 1].forEach(x => F.humo(s, q, [x * 0.98, y - 0.1, 3.4], 0.34, 9)); });
  if (s > r3 - 0.14) { const ca = Math.pow(tramo(s, r3 - 0.14, r3), 2), z = s - r3, im = z > 0 ? Math.exp(-z * 6) * Math.sin(z * 24) : 0; A.tablon(2, { x: 0, y: 0.35 - 0.03 * im, z: 3.68 + 1.6 * (1 - ca), rx: 0.4 * (1 - ca), rz: -0.012 + 0.02 * im, esc: 0.93 * (1 + 0.05 * Math.max(0, im)) }); }
  if (s < tN - 0.03) golpeT('q0', '¿Y  EN  ESPAÑA?', s, q0, { px: 540, py: 1420, d: 1.5, alto: 142, max: 930, rz: 0.012, mat: AMAR[0] }, 12, 12);
};

// 5 · El bucle: aterriza en su plato, pequeñita · la mesa de quien hace las nóminas, vista desde su silla: un dedo se queda en el aire encima del cero y ella le hace ojitos · el dedo tiembla… y pulsa · cae una moneda: es el fotograma 0
const E5 = function (t, s, e, W, X, F, K, Q, C, A) {
  if (s < X5) { E4(t, ESC[5].ini - ESC[4].ini + s, ESC[4], W, X, F, K, Q, C, A); return; }
  const { D, t0, tL, m0, du, hu, cz } = T5(e), fin = s > cz; borra(105 * Math.max(pico(s, t0, 0.05), pico(s, cz, 0.06)), 0); A.sala({ alto: 0, somb: 2.0, sy: 0.6 });
  if (fin) {   // ——— otra vez, día de cobro
    const a = s - D; A.plato({}); CAE(A, a - 0.16); const r = suave(tramo(s, cz + 0.12, cz + 0.4)), q = { mi: mezcla([0.3, 0.3, 0.5], CUBI.mi, r), md: mezcla([-0.3, 0.3, 0.5], CUBI.md, r) }; A.hucha(une({ t, y: 0.03, infla: 0, babero: 1 }, mix(une({}, BUENA, { my: 0.1, mx: 0, abre: 0.9 }), BUENA, r), CUBI, q)); [1, 0].forEach(i => { const g = i ? 1 : -1, v = tramo(s, D - 0.2, D); A.cubierto(i, { x: lerp(g * 0.3, g * 0.5, r), y: lerp(0.4, 0.6, r) + 0.012 * lerp(Math.sin(s * 9 + (i ? 0 : 2)), i ? 0 : Math.sin(2), v), z: lerp(0.58, 0.38, r), rz: -g * 0.05 }); });
    camara(W, via(s, [[cz, [0, 0.92, 3.6], [0, 0.58, 0]], [D, ...CAM0, 'r']]), [0, 0, 0]); return;
  }
  const z = s - tL, im = z > 0 ? Math.exp(-z * 6) * Math.sin(z * 24) : 0, HZ = -0.4, HY = 0.13; A.carpeta({ x: 0, z: HZ, ry: 0.05 }); A.plato({ x: 0, z: HZ, y: HY + 0.03 * Math.max(0, im) }); const pr = tramo(s, hu - 0.05, hu + 0.03) * (1 - tramo(s, hu + 0.18, hu + 0.32)); A.teclado({ x: 0.02, z: 1.12, ry: 0, esc: 0.8, hunde: pr, txt: s > hu + 0.02 ? '15.000' : '1.500' });
  // el dedo: entra por la derecha y se queda en el aire
  const Z0 = A.TEC.en(A.TEC.cero), en = suave(tramo(s, m0, m0 + 0.42)), tb = s > du && s < hu - 0.08 ? 1 : 0, alt = lerp(lerp(0.2, 0.12, tramo(s, m0 + 0.42, du)), 0.0, pr); if (en > 0.001) { const H = mezcla([1.5, 0.9, 1.9], [Z0[0] + 0.33, Z0[1] + 0.12 + alt, Z0[2] + 0.06], en); C.manos(0, [1.55, 0.7, 2.3], [H[0] + tb * 0.01 * Math.sin(s * 61), H[1] + tb * 0.014 * Math.sin(s * 47), H[2]], { di: [-0.8, -0.6, 0.02], pi: [-0.5, -0.8, 0.3], fi: [0.75, 0.0, 1, 1], codo: [0.4, 0.8, 0.2], Lb: 1.0 }); }
  // ella: ojitos
  const oj = s > m0 + 0.25, pes = s > du ? 0.5 + 0.5 * Math.cos((s - du) * 13) : 1; A.hucha(une({ t, x: 0, y: HY + 0.03 + (z < 0 ? 2.3 * -z / 0.2 : 0.1 * Math.max(0, im)), z: HZ, infla: 0, babero: 1, rz: z < 0 ? -1.6 * z : 0, lado: oj ? 0.11 * Math.sin((s - m0) * 2.6) : 0, aplasta: 1 - 0.16 * im }, !oj ? (z < 0.35 ? { abre: 1.2, bizco: 0.7, cejaA: 1.4, bw: 0.05, bu: 0.02, bd: 0.03 } : { abre: 1, mx: -0.2, my: -0.6, cejaA: 0.9, bw: 0.06 }) : pr > 0.3 || s > hu ? { feliz: 1, cejaA: 1.5, bw: 0.085, bu: 0.014, bd: 0.05, bc: 0.045, rubor: 1, orejas: 0.3 * Math.sin((s - hu) * 20) } : { abre: 1.14 * (s > du ? 0.35 + 0.65 * pes : 1), ojoG: 1.16, pup: 1.3, mx: 0.05, my: 0.25, cejaA: 1.3, cejaT: -0.6, bw: 0.055, bu: 0.004, bd: 0.012, bc: 0.034, rubor: 1 }, oj ? { mi: [0.07, 0.2, 0.6], md: [-0.07, 0.2, 0.6], di: [-0.35, 1, 0.1], dd: [0.35, 1, 0.1], pi: [-1, 0, 0.2], pd: [1, 0, 0.2], fi: 0.3, fd: 0.3, Lb: 0.42 } : {})); if (z > 0) [-0.5, 0.5].forEach(x => F.humo(s, tL, [x, HY + 0.06, HZ + 0.3], 0.35, 9)); if (s > du - 0.1) F.corazones(s, du, du + 0.95, [0, HY + 1.0, HZ + 0.4], 0.45, 9);
  camara(W, via(s, [[t0, [0, 1.6, 3.7], [0, 0.5, 0]], [tL + 0.2, [0, 1.62, 3.75], [0, 0.48, 0], 'r'], [m0 + 0.2, [0, 1.95, 4.35], [0, 0.26, 0], 's'], [du, [0, 1.92, 4.2], [0, 0.27, 0], 'r'], [hu, [0, 1.86, 4.0], [0, 0.29, 0], 'r'], [cz, [0, 1.82, 3.9], [0, 0.3, 0], 'r']]), sacude(s, [[tL, 0.05], [hu, 0.03]]));
};
const TRES = function (t, k, s, e, W) { const X = W.X; X.apagar(); W.F.empieza(); W.K.empieza(); W.HUC.cero(); borra(0, 0); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, W.F, W.K, W.Q, W.C, W.HUC); W.K.acaba(); W.F.acaba(); X.cierra(); };

// ——— sonidos: con los mismos instantes que la animación ———
const golpes = (L) => {
  const E = L.escenas, g = [];
  const pon = (k, t, n, vol, fin) => { const x = { t: E[k].ini + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol }; if (fin != null) x.fin = E[k].ini + fin; if (x.fin == null || x.fin > x.t + 0.03) g.push(x); };
  { const { t1, tC, tT, i0, i1, tB, tH, tE, tL, tG } = TI.T0(E[0]);   // glup antes de la primera palabra · la catarata, solo agudos y muy bajita · los golpes gordos, en los huecos: tras «nóminas», tras «golpe» y tras «error»
    pon(0, t1 - 0.06, 'huc-glup', 0.12); pon(0, tC + 0.08, 'huc-catarata', 0.05); pon(0, tT, 'pop', 0.05); void i0; void i1; pon(0, tB, 'dec-golpe', 0.3); pon(0, tH + 0.06, 'huc-hipo', 0.2); pon(0, tE, 'dec-golpe', 0.22); pon(0, tL + 0.1, 'huc-lampara', 0.15); pon(0, tG + 0.08, 'huc-cartel', 0.2); }
  { const { t0, c1, c2, m1, au, tN, tP, sg, sc } = TI.T1(E[1]);   // Chile, 2022 · al teléfono se le cae el auricular · ¡plas! · el paraguas
    pon(1, t0 - 0.06, 'whoosh', 0.13); pon(1, c1, 'dec-golpe', 0.14); pon(1, c2, 'dec-golpe', 0.14); pon(1, m1 + 0.08, 'pop', 0.04); pon(1, au + 0.3, 'huc-auricular', 0.13); pon(1, tN - 0.02, 'whoosh', 0.08); pon(1, tP, 'huc-plas', 0.22); pon(1, sg + 0.03, 'huc-paraguas', 0.05); pon(1, sc + 0.06, 'pop', 0.03); }
  { const { h1, d1, tP, k0, k1, tD, tS, tA, tG } = TI.T2(E[2]);   // las once y un ronquido · tres hojas · la puerta y unos pasos · el sobre · y, en el silencio, gafas y corbata
    pon(2, 0, 'whoosh', 0.1); pon(2, h1, 'dec-golpe', 0.2); pon(2, h1 + 0.12, 'huc-ronca', 0.035, tP); pon(2, d1, 'pop', 0.04); pon(2, tP - 0.1, 'whoosh', 0.04, tP + 0.05); [1, 2, 3].forEach(i => pon(2, k0 + (k1 - k0) * i / 3 - 0.12, `huc-hoja${i - 1}`, 0.035)); pon(2, tD, 'huc-entra', 0.04); pon(2, tS - 0.05, 'huc-sobre', 0.06); void tA; pon(2, tG, 'huc-abogado', 0.24); }
  { const { j0, p1, p2, cv, dd, tC, fc } = TI.T3(E[3]);   // el maletín al banquillo, el cartel · ¡PUM! y confeti · ¡PUM! y el confeti vuelve · ¡PUM!
    pon(3, 0, 'whoosh', 0.1); pon(3, 0.56, 'huc-paraguas', 0.04); pon(3, j0 + 0.06, 'huc-cartel', 0.12); pon(3, p1, 'huc-mazo0', 0.3); pon(3, p1 + 0.05, 'huc-confeti', 0.06); pon(3, p2, 'huc-mazo1', 0.3); pon(3, cv - 0.1, 'huc-confeti-r', 0.03); void dd; pon(3, tC, 'pop', 0.04); pon(3, fc, 'huc-mazo2', 0.3); }
  { const { t0, q0, tN, z0, r1, r2, r3, hi, de } = TI.T4(E[4]);   // la nómina y sus ceros · los tablones, en los huecos · hipo y pedorreta
    pon(4, t0 - 0.05, 'whoosh', 0.1); pon(4, q0, 'dec-golpe', 0.16); pon(4, tN, 'huc-nomina', 0.2); pon(4, z0 + 0.06, 'huc-ceros', 0.035); pon(4, r1, 'huc-tablon0', 0.3); pon(4, r2, 'huc-tablon1', 0.26); pon(4, r3, 'huc-delito', 0.28); pon(4, hi, 'huc-hipo', 0.26); pon(4, de, 'huc-desinfla', 0.24); }
  { const { D, t0, tL, m0, du, hu, cz } = TI.T5(E[5]);   // al plato · el dedo tiembla · la tecla · y otra vez los cubiertos arriba
    void m0; pon(5, t0 - 0.04, 'whoosh', 0.09); pon(5, tL - 0.02, 'huc-aterriza', 0.15, tL + 0.13); pon(5, du, 'huc-tiembla', 0.025); pon(5, hu, 'huc-tecla', 0.24); pon(5, cz - 0.05, 'whoosh', 0.13); pon(5, cz + 0.3, 'huc-cubiertos', 0.12, D); }
  return g.sort((x, y) => x.t - y.t);
};

const FILTRO = '<svg width="0" height="0" style="position:absolute"><filter id="bar" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur id="bar-f" stdDeviation="0 0"/></filter></svg>';
const pildoras = {
  'es-330-nominas': pildora3d({
    slug: 'es-330-nominas', cuenta: 'es', voz: VOZ_ELEVEN, T: { es: { titulo: 'Le pagaron 330 nóminas por error', guion: GUION } },
    fijo: () => FILTRO + '<div class="hud i fmt">CASO REAL</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'var SIN_TABLERO = true;\n' + [PAQ, FAM, CAR, CAB, TAC, HUC].map(m => m.SCRIPT).join('\n') + '\n' + TIEMPOS + '\n' + POSES + "\nconst RAYO = W3.K.nube(20, new W3.X.T.BoxGeometry(0.03, 0.17, 0.03), new W3.X.T.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, fog: false }), false);\nconst SUDA = (s, k, R, y) => { for (let i = 0; i < 12; i++) { const q = s / 0.7 + i / 12, j = Math.floor(q) * 7 + i, a = q % 1, l = i % 2 ? 1 : -1, r = (n) => W3.K.rd(j, n); W3.K.gota(W3.K.AGU, l * (R * (0.5 + 0.22 * r(1)) + 0.7 * a), y + R * (0.36 + 0.3 * r(2)) + 0.8 * a - 1.7 * a * a, R * 0.7, { rz: -l * (0.9 - 1.5 * a), esc: 4.2 * k * Math.sin(Math.PI * Math.min(1, a * 1.15)) }); } };\nconst " + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, sub: { max: 3, largo: 18 }, cola: 1.7, corte2d: 'seco', pausas: { 1: { frase: 0, dur: 0.25 + TI.X1 }, 4: { frase: 0, dur: 0.25 + TI.X4 }, 5: { frase: 0, dur: 0.25 + TI.X5 } }, sonidos: { escena: null }, texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
