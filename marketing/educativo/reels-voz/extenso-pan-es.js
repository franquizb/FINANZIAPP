// Formato extenso (≈34 s) · @finanziapp.es (España), en 3D (tres.js + _paquete3d.js + _familia3d.js + _cara3d.js + _cabalgata3d.js + _taco3d.js + _pan3d.js). Sale el viernes 15-ene-2027, 12:15 de Madrid: unas horas antes de la cena.
// es-pan-7-euros · «Fue a juicio por siete euros de pan. Y ganó.» La cesta del pan, en el banquillo, y la pregunta que no contesta nadie: «¿QUIÉN HA PEDIDO PAN?». Guion, fuentes y portada: guiones/2027-01-es-pan-7-euros.md.
// ES UN CASO REAL Y EL RESTAURANTE NO SE PUEDE RECONOCER: ni nombre, ni ciudad, ni fachada, ni rótulo; tampoco se nombra al abogado ni al juez. No se dice que el pan sea gratis por ley ni que no se pueda cobrar nunca (se cobra si avisan del precio y lo has pedido), ni que
// el restaurante mintiera (no se presentó y perdió), ni que fueran los siete a juicio (demandó uno), ni que se pueda ocupar una mesa pidiendo solo agua. Voz ya grabada (VOZ_ELEVEN): no cambiar ni una coma de las frases.
//
// Fuentes (leídas el 25 y el 26-dic-2026; copias en el taller):
// - El caso: Público (15-12-2022), «en el vale aparecían siete euros –uno por cada comensal– en concepto de pan, producto que no sólo no había demandado, sino que tampoco habían consumido»; tampoco estaba en la carta; «ha de reembolsar al demandante los siete euros que le cobró, además de asumir los intereses legales».
//   https://www.publico.es/sociedad/sentencia-obliga-restaurante-almeriense-devolver-siete-euros-cobro-pan-clientes.html · Directo al Paladar (16-12-2022): https://www.directoalpaladar.com/actualidad-1/a-juicio-siete-euros-pan-condenan-a-restaurante-almeria-cobrar-pan-no-consumido
// - Si no lo has pedido: Real Decreto Legislativo 1/2007, art. 66 quáter (https://www.boe.es/buscar/act.php?id=BOE-A-2007-20555). Si avisan del precio, se puede cobrar: Ministerio de Consumo (https://www.dsca.gob.es/es/consumo/preguntas-frecuentes/puede-restaurante-cobrarme-suplemento-terraza-pan-cubierto-servicio).
// - Castilla y León: Decreto 12/2016, art. 30.6: «No podrá facturarse, en ningún caso, importe alguno por servicio que no haya sido solicitado por el cliente a pesar de que éste lo haya consumido» (BOCYL n.º 78, 25-4-2016). VOLVER A MIRARLO LA VÍSPERA: si hubiera cambiado, se corta «En Castilla y León, ni aunque te lo comas», que va entre dos puntos.
// - El agua del grifo: Ley 7/2022, art. 18.3 (https://www.boe.es/buscar/act.php?id=BOE-A-2022-5809).
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), CAR = require('./_cara3d'), CAB = require('./_cabalgata3d'), TAC = require('./_taco3d'), PAN = require('./_pan3d');

cuadra('sale el viernes 15/1/2027', new Date(Date.UTC(2027, 0, 15)).getUTCDay(), 5);
cuadra('siete panes a un euro', 7 * 1, 7);
cuadra('siete euros sobre 236, en %', Math.round(7 / 236 * 100), 3);

const TEXTO = `Para el grupo de la cena de esta noche. 🥖

La historia es real. Siete personas comen fuera y en la cuenta aparecen siete euros de pan, uno por cabeza. No lo habían pedido, no lo habían tocado y no estaba en la carta. Uno de los siete era abogado, reclamó… y un juzgado le dio la razón: devolver los siete euros, más los intereses.

¿CUÁNDO SE PAGA EL PAN?
✅ Si avisan del precio (en la carta o en un cartel) y lo quieres, se paga.
❌ Si no lo has pedido, no te lo pueden cobrar.
📍 En Castilla y León, ni aunque te lo comas: lo dice su decreto de restaurantes.

QUÉ HACER
1. ¿No lo quieres? Dilo cuando llegue: «esto no lo hemos pedido».
2. ¿Te lo cobran sin avisar? Pide que lo quiten.
3. ¿Se niegan? Hoja de reclamaciones, foto de la carta y el tique.

💧 El agua del grifo es gratis en toda España y acompaña a lo que tomes. La botella se paga.

Muchos bares lo hacen bien: esto no va contra ellos.

¿Tú protestas o lo dejas pasar? 👇

Contenido educativo; no es asesoramiento legal.
Fuentes: Público y Directo al Paladar (dic. 2022); Ley General de Consumidores, art. 66 quáter; Ministerio de Consumo; Decreto 12/2016 de Castilla y León, art. 30; Ley 7/2022, art. 18.3.

#pan #restaurantes #consumidores #dinero #ahorro`;

const GUION = [
  [0, 'Fue a *juicio* §por *{{7 euros|siete euros}}* §de *pan*. §Y *ganó*.'],
  [1, '*Siete personas* §comen fuera, §y en la *cuenta* §salen *{{7 euros|siete euros}}* de pan. §*Ni* lo pidieron, §*ni* lo tocaron, §*ni* estaba en la carta.'],
  [2, 'Lo que §*no sabía* el restaurante §es que *uno* de los siete §era *abogado*.'],
  [3, 'Así que *apunta*: §el pan *se cobra* §si *avisan del precio*. §Y si *no lo has pedido*, §*no te lo pueden colar*. §En *Castilla y León*, §*ni aunque te lo comas*.'],
  [4, '¿Y el *agua del grifo*? §*Gratis*. §*Por ley* §y en *toda España*.'],
  [5, 'Mándaselo a quien §siempre dice: §“*déjalo*, §si es *un euro*”.']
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
  .bo.agua { background: #d6f0ff; } .bo.agua:after { border-top-color: #d6f0ff; }
  .bo b { color: #c9152c; }
`;
const nota = (txt, st) => `<div class="nota" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`, bo = (cls, txt, st) => `<div class="bo ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;
const PREG = '¿QUIÉN HA<br>PEDIDO <b>PAN</b>?';

const ESCENAS = [
  // 0 · El juez pregunta
  { html: () => bo('', PREG, 'left:71%;top:446px;font-size:70px;--c:8%'), anim: function (s, e, el) { ver(el.querySelector('.bo'), s, T0(e).tQ); } },
  // 1 · (se alarga la pregunta) · ¡HOLA! · y en la mesa, tampoco contesta nadie
  { html: () => bo('', PREG, 'left:71%;top:446px;font-size:70px;--c:8%') + bo('', '¡HOLA!', 'left:66%;top:820px;font-size:92px;--c:16%') + bo('', '¿QUIÉN HA PEDIDO <b>PAN</b>?', 'left:50%;top:446px;font-size:76px;--c:10%'), anim: function (s, e, el) { el.style.opacity = 1; const q = T1(e), b = el.querySelectorAll('.bo'); if (b[0]) { b[0].style.opacity = s < X1 - 0.03 ? 1 : 0; b[0].style.transform = 'translateX(-50%)'; } if (b[1]) ver(b[1], s, q.tH, q.tT + 0.1); if (b[2]) ver(b[2], s, q.tP, q.tC - 0.02); } },
  { html: () => '' },
  // 3 · La nota del decreto
  { html: () => nota('Castilla y León: Decreto 12/2016, art. 30', 'top:1540px;font-size:34px'), anim: function (s, e, el) { ver(el.querySelector('.nota'), s, T3(e).tN + 0.18); } },
  // 4 · (se alarga la nota) · la jarra pregunta · la ley del agua
  { html: () => nota('Castilla y León: Decreto 12/2016, art. 30', 'top:1540px;font-size:34px') + bo('agua', '¿QUIÉN QUIERE<br>AGUA <b>GRATIS</b>?', 'left:50%;top:446px;font-size:84px;--c:48%') + nota('Ley 7/2022, art. 18.3', 'top:1536px;font-size:34px'), anim: function (s, e, el) { el.style.opacity = 1; const q = T4(e), n = el.querySelectorAll('.nota'), b = el.querySelector('.bo'); if (n[0]) { n[0].style.opacity = s < X4 - 0.03 ? 1 : 0; n[0].style.transform = 'translateX(-50%)'; } if (b) ver(b, s, q.tQ, q.tA - 0.02); if (n[1]) ver(n[1], s, q.tA + 0.24); } },
  // 5 · DÉJALO, SI ES UN EURO
  { html: () => nota('Ley 7/2022, art. 18.3', 'top:1536px;font-size:34px') + bo('', 'DÉJALO,<br>SI ES <b>UN EURO</b>', 'left:42%;top:446px;font-size:90px;--c:22%'), anim: function (s, e, el) { el.style.opacity = 1; const q = T5(e), n = el.querySelector('.nota'), b = el.querySelector('.bo'); if (n) { n.style.opacity = s < X5 - 0.03 ? 1 : 0; n.style.transform = 'translateX(-50%)'; } if (b) ver(b, s, q.tD, q.tW + 0.1); } }
];

// ——— instantes de cada escena: los usan la animación (en la página) y los sonidos (aquí). Los golpes van en los huecos entre palabras ———
const TIEMPOS = `
const X1 = 1.3, X3 = 2.6, X4 = 0.4, X5 = 0.5;   // colas: «¿quién ha pedido pan?» y el grillo · el silencio del abogado, la cuenta que huye y la sentencia · la pizarra, para la captura · las manos arriba
const fvoz = (e) => e.seg[0].ini + e.seg[0].dur;
const T0 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { tA: 0.3, tB: 0.5, tM: M[2] - 0.2, tG: R[3].ini - 0.04, tQ: fvoz(e) + 0.06, tC: fvoz(e) + 0.64, tJ: fvoz(e) + 0.98 }; };
const T1 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { t0: X1, tH: X1 + 0.42, tP: M[0] - 0.04, tT: M[0] + 0.36, tC: M[1] - 0.16, tL: M[1] + 0.3, tD: R[2].ini - 0.2, tB: R[2].ini - 0.04, n1: M[3] - 0.2, n2: M[4] - 0.26, n3: M[5] - 0.26 }; };
const T2 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res, f = fvoz(e); return { tS: M[1] - 0.12, tV: R[1].ini + 0.36, tT: M[2] + 0.06, tG: R[2].ini - 0.03, tR: f + 0.08, c1: f + 0.94, tg: f + 1.2, c2: f + 1.54, tF: f + 1.96, c3: f + 2.28, tM: f + 2.46 }; };
const T3 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { tB: R[0].ini - 0.1, w0: R[0].ini + 0.1, w1: M[1] - 0.04, w2: M[2] + 0.08, w3: M[3] - 0.32, tE: M[0] + 0.24, tO: M[2] - 0.14, tH: M[3] - 0.1, tX: M[3] + 0.12, tP: M[4] - 0.14, tL: R[4].ini - 0.02, tN: M[5] - 0.2, tC: M[5] + 0.3 }; };
const T4 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { t0: X4, p1: X4 + 0.16, p2: X4 + 0.42, p3: X4 + 0.68, tQ: X4 + 0.72, tA: M[0] - 0.2, tJ: M[1] + 0.1, tK: M[2] + 0.2, tZ: fvoz(e) - 0.1 }; };
const T5 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, f = fvoz(e); return { D, t0: X5, tM: X5 + 0.3, tD: M[1] - 0.06, tE: f + 0.06, tG: f + 0.3, tW: f + 0.4, tF: f + 0.92, tZ: f + 1.22 }; };
`;
const TI = new Function(TIEMPOS + 'return { X1, X3, X4, X5, T0, T1, T2, T3, T4, T5, fvoz };')();

// ——— ayudas de la página ———
const POSES = `
const LIENZO = document.getElementById('c3d'), borra = (h, v) => { const a = Math.round(h || 0), b = Math.round(v || 0), f = document.getElementById('bar-f'); if (a < 2 && b < 2) { if (LIENZO.style.filter) LIENZO.style.filter = ''; return; } f.setAttribute('stdDeviation', a + ' ' + b); LIENZO.style.filter = 'url(#bar)'; };
const pico = (s, t0, d) => Math.max(0, 1 - Math.abs(s - t0) / d), une = Object.assign, mix = (a, b, u) => { const m = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k], y = b[k]; m[k] = Array.isArray(x) && Array.isArray(y) ? mezcla(x, y, u) : typeof x === 'number' || typeof y === 'number' ? lerp(x == null ? (W3.K.DEF[k] || 0) : x, y == null ? (W3.K.DEF[k] || 0) : y, u) : x === undefined ? y : y === undefined ? x : u < 0.5 ? x : y; } return m; };
const PUL3 = (c, e) => W3.X.pulido(c, { roughness: 0.3, envMapIntensity: 0.4, emissive: e, emissiveIntensity: 0.62 }), AMAR = [PUL3(0xffb300, 0xd98400)], ROJV = [PUL3(0xff4a3a, 0xd81a10)], VERDV = [PUL3(0x22c964, 0x0f9a48)], BLAN = [PUL3(0xffffff, 0xb8b8c8)], NARA = [PUL3(0xff8a1e, 0xe05a00)], AZUV = [PUL3(0x38b6ff, 0x0f86e0)], AMAV = [W3.X.pulido(0xffc21e, { roughness: 0.3, envMapIntensity: 0.4, emissive: 0xffa200, emissiveIntensity: 0.95 })], TINTA = new W3.X.T.MeshBasicMaterial({ color: 0x1a1430 });
const MUDAS = new Set(), muda = (k, m) => { if (MUDAS.has(k)) return; MUDAS.add(k); W3.S.traverse(o => { if (o.isMesh && (o.material === m || o.material === TINTA)) o.castShadow = false; }); };
const golpeT = (k, txt, s, t0, o, w, n) => { if (s < t0 - 0.13) return; W3.X.cae(k, txt, s, t0, o); const N = n || 12; for (let i = 0; i < N; i++) { const a = i / N * 6.2832; W3.X.cae(k + 'o' + i, txt, s, t0, Object.assign({}, o, { px: o.px + w * Math.cos(a), py: o.py + w * Math.sin(a), d: o.d + 0.035, mat: TINTA })); } muda(k + txt, o.mat); };
const ondea = (z, k, f) => (z > 0 ? Math.exp(-z * k) * Math.sin(z * f) : 0), pega = (s, p) => (s < p - 0.55 ? 0 : s < p ? 0.95 * suave(tramo(s, p - 0.55, p - 0.14)) * (1 - Math.pow(tramo(s, p - 0.1, p), 2)) : 0.12 * Math.exp(-(s - p) * 9) * Math.abs(Math.sin((s - p) * 24)));
const habla = (s, t0, t1, P, k) => (s > t0 && s < t1 ? une({}, P, { bu: (k || 1) * (0.012 + 0.018 * Math.abs(Math.sin((s - t0) * 17))), bd: (k || 1) * (0.014 + 0.045 * Math.abs(Math.sin((s - t0) * 17 + 0.4))) }) : P);
// caras de la cesta
const REA = { abre: 1.15, pup: 0.8, my: 0.55, cejaT: -0.7, cejaA: 1.1, bw: 0.045, bu: 0.004, bd: 0.01, bc: -0.012, rubor: 0.9, tiembla: 1 }, SUST = { abre: 1.35, pup: 0.5, my: 0.2, cejaT: -0.6, cejaA: 2, bw: 0.045, bu: 0.028, bd: 0.045, bc: 0, rubor: 0.8 }, HOLA = { abre: 1.05, my: 0.1, cejaA: 1.1, bw: 0.1, bu: 0.012, bd: 0.05, bc: 0.05, bl: 0.4, rubor: 1 }, DISI = { abre: 0.8, my: 0.55, cejaA: 1.4, cejaT: -0.3, bw: 0.03, bu: 0.012, bd: 0.014, bc: 0, rubor: 1 }, PENA = { abre: 1.0, pup: 1.2, my: -0.1, cejaT: -1, cejaA: 0.9, bw: 0.06, bu: 0.004, bd: 0.004, bc: -0.03, rubor: 1 };
const JUN = { mi: [0.5, 0.02, 0.46], md: [-0.5, 0.02, 0.46], di: [-0.35, 0.1, 0.9], dd: [0.35, 0.1, 0.9], pi: [0, -1, 0], pd: [0, -1, 0], fi: 0.55, fd: 0.55 };
// el juzgado a oscuras: el juez en lo alto, el mazo a su derecha y, abajo, el banquillo con su foco
const CORTE = (t, s, Q, A, o) => { A.sala({ luz: o.luz }); A.estrado({ z: -0.35 }); A.banco({ z: 1.0 }); Q.juez(une({ x: -0.44, y: -0.02, z: -1.0, esc: 1.35, mundo: 1, gaf: 1, mi: [-0.03, 1.64, -0.2], di: [0.5, 0.05, 0.7], pi: [0, -1, 0], fi: 0.9, Li: 0.5, md: [-0.92, 1.52, -0.16], dd: [0.6, 0, 0.8], pd: [0, -1, 0], fd: 0.25, cab: [0.16, 0, 0], bw: 0.2 }, o.j)); Q.mazo({ x: 0.78, y: 1.455, z: -0.2, ry: PI, giro: o.g || 0 }); A.foco(0, { x: 0, y: 0.69, z: 0.95, r: 0.95, alto: 4, op: o.f == null ? 1 : o.f }); };
const CAM0 = [[0, 1.2, 4.85], [0, 0.87, 0]];
// la mesa para siete
const SIETE = (t, A, o) => { A.bar(o.bar || {}); A.mesa7(); A.SIT.forEach(([x, z, r], i) => { if (o.solo && !o.solo.includes(i)) return; A.comensal(i, une({ x, y: -0.1, z, ry: r + 0.04 * Math.sin(t * 1.7 + i * 2), aplasta: 1 + 0.008 * Math.sin(t * 5 + i * 2), mi: [0.24, 0.94, 0.44], md: [-0.24, 0.94, 0.44], di: [-0.35, 0, 1], dd: [0.35, 0, 1], pi: [0, -1, 0], pd: [0, -1, 0], fi: 0.3, fd: 0.3 }, o.p ? o.p(i) : {})); }); if (o.a !== 0) A.abogado(une({ x: 0, y: -0.1, z: -2.35, t, mi: [0.26, 0.94, 0.44], md: [-0.26, 0.94, 0.44], di: [-0.3, 0, 1], dd: [0.3, 0, 1], pi: [0, -1, 0], pd: [0, -1, 0], fi: 0.4, fd: 0.4 }, o.a || {})); };
const charla = (t, i) => { const q = 0.5 + 0.5 * Math.sin(t * 7 + i * 2.3), r = Math.sin(t * 1.9 + i * 1.7); return { mx: 0.7 * r, my: 0.05, cejaA: 0.5 + 0.5 * q, risa: 0.5, bw: 0.24, bu: 0.02 + 0.03 * q, bd: 0.03 + 0.14 * q, bc: 0.1, bt: 0.3, bl: 0.4, cab: [0.05 * Math.sin(t * 6 + i), 0.18 * r, 0.05 * Math.sin(t * 3 + i)] }; };
const techo = (t, i) => ({ mx: 0.5 * Math.sin(t * 2 + i), my: 1, abre: 1.05, cejaA: 1.1, bw: 0.08, bu: 0.035, bd: 0.04, bc: 0, incl: -0.08, cab: [-0.56, (i % 2 ? 1 : -1) * 0.12, (i % 2 ? 1 : -1) * 0.12], md: [-0.1, 0.97, 0.36], mi: [0.12, 1.0, 0.34], di: [-1, 0.1, 0], dd: [1, 0.1, 0] });
`;

// 0 · Gancho: 0,00 la cesta del pan, en el banquillo, con su foco, su micrófono y sudando migas; detrás, el juez · 0,3 A JUICIO POR 7 € DE PAN · ¡PUM!, el mazo: se le cae una ceja · Y GANÓ · «¿QUIÉN HA PEDIDO PAN?» · canta un grillo
const E0 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { tA, tB, tM, tG, tQ, tC, tJ } = T0(e), D = e.fin - e.ini - 0.3 + X1, z = s - tM, im = ondea(z, 5, 24), ba = suave(tramo(s, tJ, tJ + 0.22)), gi = s < tM - 0.1 ? 1.0 * suave(tramo(s, 0.72, 1.5)) + 0.03 * Math.sin(s * 31) * tramo(s, 1.2, 1.5) : pega(s, tM), enc = suave(tramo(s, 0.75, 1.5)) * (s < tM ? 1 : 0);
  CORTE(t, s, Q, A, { g: gi, j: s < tM ? { mx: 0.45, my: -0.65, cejaT: 0.5 + 0.3 * enc, enf: 0.3 * enc, bw: 0.15, bc: -0.02, abre: 0.9 - 0.12 * enc, incl: 0.1 * enc } : s < tQ ? { mx: 0.4, my: -0.6, abre: 0.72, cejaA: 0.4, bw: 0.17, bc: -0.03, cab: [0.16 - 0.1 * im, 0, 0] } : s < tJ ? habla(s, tQ, tQ + 0.74, { mx: 0.3, my: -0.5, abre: 1.05, cejaA: 1.3, cejaT: -0.2, bw: 0.17, cab: [0.26, 0.1, 0] }, 2.2) : { mx: -0.4, my: -1, abre: 0.9, cejaA: 1.2, bw: 0.07, bu: 0.02, bd: 0.03, cab: [0.16 + 0.5 * ba, -0.35 * ba, -0.1 * ba], md: [-0.92, 1.52 - 0.1 * ba, -0.16], incl: 0.12 * ba } });
  const mir = s > tC ? Math.sin((s - tC) * 7.4 + 3.4) : 0, sal = z > 0 ? Math.max(0, Math.sin(Math.min(1, z / 0.34) * PI)) : 0, P = s < tM - 0.34 ? une({}, REA, { mx: s < 0.75 ? 0.5 * Math.sin(s * 4.1 + 0.3) : lerp(0.5 * Math.sin(0.75 * 4.1 + 0.3), 0.75, enc), my: 0.55 + 0.3 * enc, pup: 0.8 - 0.25 * enc, tiembla: 1 + 1.2 * enc }) : z < 0 ? une({}, REA, { prieto: 1, tiembla: 2 }) : s < tQ - 0.05 ? SUST : s < tC ? une({}, DISI, { my: 0.8, mx: -0.5 }) : une({}, DISI, { mx: 0.95 * mir, my: 0.1, tiembla: 0.4 });
  A.cesta(une({ t, y: 0.664 + 0.2 * sal, z: 0.95, aplasta: 1 + 0.12 * im - 0.1 * enc, lado: s < tM ? 0.035 * Math.sin(s * 8.2) * (1 - enc) - 0.05 * enc : 0, salta: sal, cae: tramo(s, tM + 0.06, tM + 0.5) * (s < tM + 0.5 ? 1 : 1.3) }, P, s < tQ ? JUN : s > tC ? { mi: [0.6, 0.2, 0.3], md: [-0.6, 0.2, 0.3], di: [0.4, 0.8, 0.2], dd: [-0.4, 0.8, 0.2], pi: [0, 0.6, 0.6], pd: [0, 0.6, 0.6], fi: 0.05, fd: 0.05 } : JUN)); A.sudaMigas(t, [0, 0.62, 0.95], s < tM ? 1.25 : 0.6); A.migas(s, tM, [0, 1.1, 0.95], 1.0, 40, 0.664); F.golpe(0, s, tM, [0.78, 1.72, 0.1], 0.36);
  A.grillo({ x: 0.6, y: 0.664, z: 1.4, t: s > tC ? s : 0, toca: s > tC ? 1 : 0, esc: 1.5 * rebote(tramo(s, tC - 0.24, tC - 0.02)) + 0.001, ry: -0.25 }); if (s > tC) [0, 1].forEach(i => { const w = (s - tC) * 1.25 - 0.42 * i; if (w > 0 && w < 1) Q.suelta(i ? 'cri…' : 'CRI…', i ? '#3a8a24' : '#2f7a1c', { x: 0.4 - 0.26 * i + 0.05 * w, y: 1.17 + 0.2 * w - 0.02 * i, z: 1.6, esc: 0.5 * Math.min(1, w * 6), op: Math.min(1, 4 * (1 - w)), rz: 0.12 - 0.2 * i }); });
  camara(W, via(s, [[0, ...CAM0], [0.7, [-0.04, 1.2, 4.6], [-0.02, 0.88, 0], 'r'], [tM - 0.05, [0.06, 1.16, 4.12], [0.03, 0.9, 0], 'r'], [tM + 0.14, [0, 1.24, 5.15], [0, 0.89, 0], 'g'], [tQ - 0.05, [0, 1.22, 4.95], [0, 0.9, 0], 'r'], [tQ + 0.2, [0, 1.26, 4.9], [0, 0.96, 0], 'g'], [tC - 0.1, [0, 1.24, 4.8], [0, 0.96, 0], 'r'], [tC + 0.14, [0.1, 1.16, 4.35], [0.1, 0.88, 0], 'g'], [D + 0.3, [0.12, 1.14, 4.05], [0.12, 0.87, 0], 'r']]), sacude(s, [[tA, 0.02], [tB, 0.02], [tM, 0.13]]));
  if (s < tG - 0.1) { golpeT('a1', 'A  JUICIO', s, tA, { px: 540, py: 1330, d: 1.5, alto: 138, max: 900, rz: 0.012, mat: BLAN[0] }, 11, 12); golpeT('a2', 'POR  7  €  DE  PAN', s, tB, { px: 540, py: 1482, d: 1.48, alto: 138, max: 930, rz: 0.012, mat: AMAR[0] }, 11, 12); } else if (s < tC - 0.06) golpeT('a3', 'Y  GANÓ', s, tG, { px: 540, py: 1440, d: 1.5, alto: 184, max: 900, rz: 0.012, mat: VERDV[0] }, 13, 12);
};

// 1 · La mesa para siete: la cesta se cuela por debajo del mantel, «¡HOLA!», y nadie ha pedido pan · la cuenta, larguísima, tapa una línea con el dedo: PAN · 7 × 1 € · NI PEDIDO, NI TOCADO, NI EN LA CARTA
const E1 = function (t, s, e, W, X, F, K, Q, C, A) {
  if (s < X1) { E0(t, ESC[1].ini - ESC[0].ini + s, ESC[0], W, X, F, K, Q, C, A); return; }
  const { t0, tH, tP, tT, tC, tL, tD, tB, n1, n2, n3 } = T1(e), D = e.fin - e.ini - 0.3; borra(95 * Math.max(pico(s, t0, 0.05), pico(s, tC, 0.05), pico(s, n1 - 0.1, 0.05), pico(s, n2 - 0.1, 0.05), pico(s, n3 - 0.1, 0.05)), 0);
  if (s < tC) {   // ——— «¡HOLA!»
    const u = tramo(s, t0 + 0.14, tH), v = tramo(s, tH - 0.02, tH + 0.22), im = ondea(s - tH - 0.22, 6, 24), te = s > tT; SIETE(t, A, { p: (i) => (te ? techo(t, i) : i === 0 && s > tP - 0.06 ? une(habla(s, tP, tP + 0.62, { mx: 0.5, my: -0.3, abre: 1.1, cejaA: 1.2, bw: 0.2 }, 2.4), { mi: [0.02, 1.06, 0.6], di: [0.1, -0.1, 1], pi: [0, -1, 0], fi: [0.7, 0, 1, 1], Li: 0.5, cab: [0.1, 0.1, 0] }) : charla(t, i)), a: te ? { my: 1, cab: [-0.3, 0.1, 0], bw: 0.07, bu: 0.03, bd: 0.04 } : { my: -0.7, bw: 0.12, bc: 0.03, cab: [0.12 + 0.05 * Math.sin(t * 6), 0, 0] } });
    if (te) [0, 1, 2].forEach(i => { const w = ((s - tT) * 1.3 + i * 0.34) % 1; Q.suelta(i % 2 ? '♪' : '♫', ['#1b2036', '#c9152c', '#1f6f6b'][i], { x: [-0.95, 0.95, 0.2][i] + 0.12 * w, y: 1.75 + 0.3 * w, z: [0.9, 0.7, -1.6][i], esc: 0.36 * Math.sin(PI * w) + 0.001, rz: 0.4 * Math.sin(w * 7) }); });
    A.cesta(une({ t, x: 0, y: s < tH ? lerp(0.02, 0.86, Math.pow(tramo(u, 0.42, 1), 0.8)) : lerp(0.86, A.YT, v) + 0.24 * Math.sin(PI * v), z: s < tH ? lerp(1.3, 2.12, suave(tramo(u, 0, 0.5))) : lerp(2.12, 1.22, suave(v)), esc: 0.72, aplasta: 1 + 0.12 * im, salta: 0.4 * Math.sin(PI * v) }, te ? une({}, DISI, { mx: 0.9 * Math.sin((s - tT) * 9), my: 0.2 }) : HOLA, te ? {} : { mi: [0.66, 0.62 + 0.05 * Math.sin(s * 22), 0.25], di: [0.3 * Math.sin(s * 22), 1, 0.1], pi: [0, 0, 1], fi: 0 }));
    camara(W, via(s, [[t0, [0, 2.95, 5.75], [0, 0.72, -0.4]], [tH + 0.2, [0, 2.9, 5.5], [0, 0.74, -0.35], 'r'], [tT - 0.04, [0, 2.86, 5.35], [0, 0.76, -0.35], 'r'], [tT + 0.2, [0, 2.8, 5.5], [0, 0.86, -0.35], 'g'], [tC, [0, 2.76, 5.3], [0, 0.88, -0.35], 'r']]), sacude(s, [[tH + 0.22, 0.03]])); return;
  }
  if (s < n1 - 0.1) {   // ——— la cuenta y su dedo
    A.bar({}); A.mesa7(); const u = suave(tramo(s, tC + 0.02, tC + 0.4)), z = s - tB, ap = suave(tramo(s, tD, tB)), im = ondea(s - tC - 0.4, 6, 22), YL = A.YT + A.CTA.YP, te = tramo(s, tD - 0.22, tD), P = s < tL ? HOLA : s < tD ? { abre: 0.8, mx: 0.7 * Math.sin(s * 9), my: 0.1, cejaA: 1.3, bw: 0.05, bu: 0.012, bd: 0.014, bc: 0 } : { abre: 1.3, pup: 0.55, my: -0.6, mx: 0.2, cejaA: 1.8, cejaT: -0.6, bw: 0.06, bu: 0.02, bd: 0.05, bc: 0 };
    A.cuenta(une({ t, x: 0.012 * Math.sin(s * 47) * ap, y: A.YT, z: 0.3, rueda: 1 - u, largo: 0.95 * u, borde: 1.35, aplasta: 1 + 0.05 * im + 0.025 * Math.sin(Math.max(0, z) * 13) * ap, lado: 0.05 * im + 0.03 * Math.sin(Math.max(0, z) * 6.5) * ap }, z > 0.3 ? une({}, P, { mx: 0.9 * Math.sin(z * 9), my: -0.2 }) : P, { mi: mezcla(mezcla([0.5, 0.6, 0.2], [0.13, A.CTA.YP + 0.005, 0.16], suave(tramo(s, tC + 0.34, tL + 0.04))), [0.6, 0.62, 0.3], ap), di: mezcla([-1, 0, 0], [0.4, 1, 0.1], ap), pi: mezcla([0, 0, -1], [0, 0, 1], ap), fi: ap > 0.5 ? 0.02 : [0.8, 0.0, 0.0, 0.1], ci: [1, -0.1, 0.5], Lb: 0.62, md: [-0.5, 0.52, 0.16], dd: [0.5, -0.6, 0.2], pd: [1, 0, 0] }));
    // un tenedor le aparta el dedo
    if (te > 0 && s < tB + 0.7) { const w = suave(te), q = suave(tramo(s, tB + 0.3, tB + 0.6)); A.tenedor({ x: lerp(lerp(-0.7, -0.12, w), 0.34, ap) + 0.9 * q, y: YL - 0.02 + 0.3 * (1 - w) + 0.3 * q, z: 0.54, rz: -1.35, esc: 1.15 }); }
    if (z > 0) F.chispas(s, tB, [0.2, YL, 0.5], 0.4, 14); camara(W, via(s, [[tC, [0, 1.95, 3.5], [0, 1.42, 0.3]], [tL, [0, 1.9, 3.3], [0, 1.4, 0.3], 'r'], [tL + 0.3, [0, 1.7, 2.95], [0, 1.37, 0.3], 's'], [tD, [0, 1.7, 2.85], [0, 1.4, 0.3], 'r'], [tB + 0.12, [0, 1.6, 2.6], [0, 1.41, 0.3], 'g'], [n1, [0, 1.58, 2.5], [0, 1.41, 0.3], 'r']]), sacude(s, [[tC + 0.4, 0.03], [tB, 0.05]])); return;
  }
  // ——— ni, ni, ni
  if (s < n2 - 0.1) { SIETE(t, A, { p: (i) => ({ mx: 0.1, my: 0.05, abre: 1.05, cejaA: 0.9, cejaT: -0.2, bw: 0.14, bc: -0.05, cab: [0, 0.42 * Math.sin((s - n1) * 17 + i * 0.5), 0], md: [-0.16, 1.12, 0.42], dd: [0.35 * Math.sin((s - n1) * 17 + i), 1, 0], pd: [0, 0, 1], fd: [0.7, 0, 1, 1] }), a: { cab: [0, 0.42 * Math.sin((s - n1) * 17), 0], bw: 0.14, bc: -0.05, cejaA: 0.8 } }); A.cesta(une({ t, y: A.YT, z: 0.36, esc: 0.7 }, une({}, PENA, { my: 0.3, mx: 0.8 * Math.sin((s - n1) * 6) }))); camara(W, via(s, [[n1 - 0.1, [0, 2.75, 5.0], [0, 0.72, -0.35]], [n2 - 0.1, [0, 2.65, 4.65], [0, 0.74, -0.35], 'r']]), sacude(s, [[n1, 0.05]])); }
  else if (s < n3 - 0.1) { A.bar({}); A.mesa7(); const w = tramo(s, n2 - 0.05, n2 + 0.3), q = suave(tramo(s, n2 + 0.42, n2 + 0.66)); A.cesta(une({ t, y: A.YT, z: 0.9, esc: 0.95, lado: 0.05 * Math.sin(s * 7) }, une({}, PENA, { my: 0.75, mx: 0.35 }), JUN)); A.tenedor({ x: lerp(0.95, 0.4, suave(w)) + 0.8 * q, y: A.YT + 0.62 + 0.015 * Math.sin(s * 40) * (1 - q), z: 1.08, rz: -1.25, esc: 1.0 }); [0, 1, 2].forEach(i => F.chispas(s, n2 + 0.1 + 0.14 * i, [-0.25 + 0.26 * i, A.YT + 0.66, 1.1], 0.3, 6)); camara(W, via(s, [[n2 - 0.1, [0.02, 1.7, 3.95], [0.02, 0.86, 0.9]], [n3 - 0.1, [0.02, 1.66, 3.65], [0.02, 0.87, 0.9], 'r']]), sacude(s, [[n2, 0.05]])); }
  else { A.bar({}); A.mesa7(); const a = rebote(tramo(s, n3 - 0.1, n3 + 0.2)), z = s - n3 - 0.5; A.carta({ x: 0, y: 1.36, z: 0.8, esc: 0.66, abre: a, rz: 0.02 * Math.sin(s * 3) }); A.cesta(une({ t, x: 0.02, y: 1.66 + 0.03 * Math.sin(s * 3), z: 0.42, esc: 0.8, lado: 0.06 * Math.sin(s * 4) }, une({}, DISI, { mx: 0.85 * Math.sin(s * 5), my: 0.1 }))); void z; camara(W, via(s, [[n3 - 0.1, [0, 1.75, 4.0], [0, 1.27, 0.8]], [n3 + 0.4, [0, 1.72, 3.85], [0, 1.27, 0.8], 'r'], [D + 0.3, [0.05, 1.68, 3.65], [0.05, 1.26, 0.8], 'r']]), sacude(s, [[n3, 0.06]])); }
  golpeT('n1', 'NI  PEDIDO', s, n1, { px: 540, py: 1272, d: 1.5, alto: 104, max: 900, rz: 0.012, mat: AMAR[0] }, 10, 12); if (s > n2 - 0.13) golpeT('n2', 'NI  TOCADO', s, n2, { px: 540, py: 1392, d: 1.49, alto: 104, max: 900, rz: 0.012, mat: NARA[0] }, 10, 12); if (s > n3 - 0.13) golpeT('n3', 'NI  EN  LA  CARTA', s, n3, { px: 540, py: 1512, d: 1.48, alto: 116, max: 940, rz: 0.012, mat: ROJV[0] }, 11, 12);
};

// 2 · La cesta y la cuenta chocan los cinco: lo que no saben es quién está al fondo · el número siete deja los cubiertos, se limpia la boca… y le sale una toga que ondea como una capa: ERA ABOGADO · silencio · la cesta traga saliva · la cuenta se enrolla e intenta huir: ¡TAC!, un tenedor · ¡PUM!: DEVUELVAN 7 € + INTERESES
const E2 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { tS, tV, tT, tG, tR, c1, tg, c2, tF, c3, tM } = T2(e), D = e.fin - e.ini - 0.3 + X3; borra(90 * Math.max(pico(s, 0, 0.05), pico(s, tS, 0.05), pico(s, c1, 0.05), pico(s, c2, 0.05), pico(s, c3, 0.05)), 0);
  if (s < tS) {   // ——— los dos compinches, y él al fondo
    const h = suave(tramo(s, 0.3, 0.58)), z = s - 0.6, im = ondea(z, 6, 26), baj = suave(tramo(s, 0.95, 1.2)), PC = [-0.03, 1.6, 1.2]; SIETE(t, A, { solo: [2, 3, 4, 5], p: (i) => charla(t, i), a: { my: -0.7, bw: 0.1, bc: 0.03, cab: [0.12, 0, 0], md: [-0.1, 1.0 + 0.16 * Math.abs(Math.sin(s * 3)), 0.44] } });
    A.cuenta(une({ t, x: -0.44, y: A.YT, z: 1.02, esc: 0.6, ry: 0.32, lado: -0.06 + 0.05 * im, mundo: 1, mi: mezcla(mezcla([-0.16, 1.0, 1.25], PC, h), [-0.12, 1.14, 1.3], baj), di: mezcla([0.2, 0.4, 0.4], [0, 1, 0], h * (1 - baj)), pi: [1, 0, 0.2], fi: 0.02, Lb: 0.5 }, { mx: 0.8, my: -0.1, guina: s > 0.98 ? 1 : 0, abre: 0.9, cejaA: 1, bw: 0.1, bu: 0.01, bd: 0.035, bc: 0.06 }));
    A.cesta(une({ t, x: 0.38, y: A.YT, z: 1.12, esc: 0.72, ry: -0.3, lado: 0.05 - 0.05 * im, aplasta: 1 + 0.06 * im, mundo: 1, md: mezcla(mezcla([0.0, 0.96, 1.35], [PC[0] + 0.04, PC[1], PC[2]], h), [0.02, 1.1, 1.4], baj), dd: mezcla([-0.2, 0.4, 0.4], [0, 1, 0], h * (1 - baj)), pd: [-1, 0, 0.2], fd: 0.02 }, une({}, HOLA, { mx: -0.85, my: 0.25, feliz: z > 0 && z < 0.5 ? 1 : 0 }))); if (z > 0) F.chispas(s, 0.6, PC, 0.35, 12);
    camara(W, via(s, [[0, [0, 1.82, 4.15], [0, 1.24, 0]], [1.0, [0, 1.8, 3.9], [0, 1.25, 0], 'r'], [tS, [0, 1.76, 3.45], [0, 1.24, -0.4], 'r']]), sacude(s, [[0.6, 0.03]])); return;
  }
  if (s < c1) {   // ——— el número siete
    const b = suave(tramo(s, tS + 0.02, tS + 0.42)), l = suave(tramo(s, tS + 0.44, tS + 0.66)), w = l * (1 - suave(tramo(s, tT - 0.12, tT + 0.02))), su = rebote(tramo(s, tT, tT + 0.34)), ca = rebote(tramo(s, tG, tG + 0.5)), gi = suave(tramo(s, tV, tV + 0.24)), os = suave(tramo(s, tG, tG + 0.3)), ma = suave(tramo(s, tG + 0.06, tG + 0.34)), y0 = lerp(-0.1, 0.4, su);
    SIETE(t, A, { bar: { luz: 1 - 0.86 * os, mece: os, t: s, calZ: -0.8, sinLamparas: os > 0.5 ? 1 : 0 }, solo: [4, 5], p: (i) => { const k = i === 4 ? -1 : 1; return une({ x: k * 0.84, z: -1.62, ry: lerp(-k * 0.9, -k * 2.45, gi) }, gi < 0.5 ? charla(t, i) : { abre: 1.25, pup: 0.7, bw: 0.1, bu: 0.04, bd: 0.08, cejaA: 1.4, my: 0.3 }); },
      a: une({ y: y0, capa: ca, serv: s < tT + 0.04 ? 1 : 0, brillo: tramo(s, tG + 0.5, tG + 0.86), aplasta: 1 + 0.05 * ondea(s - tT - 0.2, 6, 24) }, s < tT ? { my: lerp(-0.75, 0.1, l), abre: lerp(0.8, 0.62, l), cejaA: 0.3 + 0.4 * w, bw: w > 0.3 ? 0.08 : 0.12, bc: 0.02, cab: [0.12 * (1 - l), 0, 0.05 * w * Math.sin(s * 13)], md: mezcla([-0.24, lerp(1.06, 0.95, b), 0.46], [-0.05 + 0.07 * Math.sin(s * 15), 1.2, 0.33], w), dd: mezcla([0.1, 0.1, 1], [0.6, 0.8, 0], w), pd: mezcla([0, -1, 0], [0, 0, -1], w), fd: 0.75, mi: [0.24, lerp(1.06, 0.95, b), 0.46], di: [-0.1, 0.1, 1], pi: [0, -1, 0], fi: b > 0.9 ? 0.2 : 0.75 } : { my: 0.05, abre: 0.74, cejaT: 0.85 * ma, cejaA: 0.35, bw: 0.17, bc: 0.05, bo: 0, cab: [-0.06 * ma, 0.0, 0.03 * ma], mi: mezcla([0.24, 0.95, 0.46], [0.27, 0.66, 0.12], ma), md: mezcla([-0.24, 0.95, 0.46], [-0.27, 0.66, 0.12], ma), di: [-0.5, -0.3, 0.8], dd: [0.5, -0.3, 0.8], pi: [-1, 0, 0], pd: [1, 0, 0], fi: 0.85, fd: 0.85, ci: [1, 0.1, -0.2], cd: [-1, 0.1, -0.2], Li: 0.66, Ld: 0.66 }) });
    if (s < tT + 0.02) { const yk = A.YT + 0.17 * (1 - b) + 0.03; A.cuchillo({ x: 0.2, y: yk, z: -1.86, rx: PI / 2 - 0.2 * (1 - b), rz: 0.1, esc: 0.6 }); A.tenedor({ x: -0.2, y: yk, z: -1.84, rx: PI / 2 - 0.2 * (1 - b), rz: -0.1, esc: 0.52 }); } else if (s < tT + 0.9) { const v = s - tT; A.trapo({ x: 0.1 + 0.9 * v, y: 1.05 + 2.4 * v - 1.6 * v * v, z: -1.95 + 0.8 * v, rx: 5 * v, ry: 3 * v, rz: 6 * v }); }
    if (os > 0.02) A.foco(0, { x: 0, y: 0, z: -2.35, r: 0.95, alto: 4.4, op: 1.9 * os }); if (w > 0.4 && s < tT) A.trapo({ x: -0.02 + 0.07 * Math.sin(s * 15), y: 1.1, z: -1.94, rx: -0.3, esc: 0.42 });
    if (s > tG) for (let i = 0; i < 3; i++) F.humo(s, tG + 0.04 * i, [-0.5 + 0.5 * i, 0.82, -2.2], 0.5, 9);
    camara(W, via(s, [[tS, [0, 1.52, 1.55], [0, 1.12, -2.35]], [tT - 0.02, [0, 1.46, 1.05], [0, 1.14, -2.35], 'r'], [tG + 0.34, [0, 1.12, 0.95], [0.05, 1.42, -2.35], 'g'], [tR, [0, 1.1, 0.85], [0.05, 1.42, -2.35], 'r'], [tR + 0.14, [0, 1.06, 1.1], [0.05, 1.38, -2.35], 'g'], [c1, [0, 1.04, 0.8], [0.05, 1.4, -2.35], 'r']]), sacude(s, [[tG, 0.03], [tR, 0.09]])); golpeT('ab', 'ERA  ABOGADO', s, tR, { px: 540, py: 1450, d: 1.0, alto: 150, max: 940, rz: 0.012, mat: AMAV[0] }, 12, 12); return;
  }
  if (s < c2) {   // ——— glup
    const z = s - tg, im = ondea(z, 7, 22); A.bar({ luz: 0.7 }); A.mesa7(); A.cesta(une({ t, y: A.YT, z: 0.9, esc: 0.98, aplasta: 1 - 0.13 * Math.max(0, im) + 0.04 * Math.sin(Math.min(1, Math.max(0, z / 0.2)) * PI), tiembla: 1.4 }, SUST, { my: 0.05, pup: 0.34, bw: z > 0 && z < 0.2 ? 0.02 : 0.05, bu: z > 0 ? 0.004 : 0.02, bd: z > 0 ? 0.004 : 0.03, bc: z > 0 ? -0.02 : 0, cae: 0 }, JUN)); A.sudaMigas(t, [0, A.YT, 0.9], 1); camara(W, via(s, [[c1, [0, 1.6, 3.5], [0, 1.07, 0.9]], [c2, [0, 1.56, 3.05], [0, 1.07, 0.9], 'r']]), [0, 0, 0]); return;
  }
  if (s < c3) {   // ——— la cuenta, de puntillas… ¡TAC!
    const r = suave(tramo(s, c2 + 0.02, c2 + 0.14)), v = tramo(s, c2 + 0.12, tF - 0.02), z = s - tF, vi = ondea(z, 5, 60), pa = z > 0; A.bar({ luz: 0.8 }); A.mesa7(); A.cuenta(une({ t: s, x: lerp(-0.5, 0.06, v) - 0.05 * suave(tramo(z, 0, 0.12)), y: A.YT, z: 1.0, esc: 0.86, rueda: r, patas: 1, anda: pa ? 0 : v > 0 ? 1 : 0, ry: pa ? 0 : 0.35, aplasta: 1 + 0.12 * ondea(z, 6, 24) }, pa ? { abre: 1.35, pup: 0.4, mx: 0.7, cejaA: 2, cejaT: -0.5, bw: 0.06, bu: 0.03, bd: 0.05, bc: 0, mi: [0.44, 1.3, 0.12], md: [-0.44, 1.3, 0.12], di: [0.1, 1, 0], dd: [-0.1, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 } : { abre: 0.9, mx: 0.9, my: 0, cejaA: 1, bw: 0.05, bu: 0.012, bd: 0.014, bc: 0, mi: [0.46, 0.82, 0.2], md: [-0.44, 0.82, 0.2], di: [0.3, 0.3, 0.9], dd: [-0.3, 0.3, 0.9], fi: 0.3, fd: 0.3 }));
    const ca = Math.pow(tramo(s, tF - 0.12, tF), 2); if (s > tF - 0.12) { A.tenedor({ x: 0.54, y: A.YT - 0.05 + 2.2 * (1 - ca), z: 1.05, rz: -0.16 + 0.07 * vi, esc: 1.75 }); if (z > 0) F.humo(s, tF, [0.54, A.YT + 0.02, 1.15], 0.4, 9); } camara(W, via(s, [[c2, [-0.1, 1.62, 3.7], [-0.1, 1.12, 0.9]], [tF - 0.02, [0.05, 1.6, 3.55], [0.05, 1.12, 0.9], 'r'], [tF + 0.12, [0.1, 1.6, 3.75], [0.1, 1.12, 0.9], 'g'], [c3, [0.1, 1.58, 3.6], [0.1, 1.12, 0.9], 'r']]), sacude(s, [[tF, 0.08]])); return;
  }
  // ——— la sentencia
  const z = s - tM, im = ondea(z, 5, 24); CORTE(t, s, Q, A, { g: pega(s, tM), j: { mx: 0.4, my: -0.6, abre: 0.74, cejaT: 0.35, bw: 0.18, bc: -0.03, cab: [0.18 - 0.1 * im, 0, 0] } }); A.cesta(une({ t, y: 0.664 + 0.1 * Math.max(0, im), z: 0.95, aplasta: 1 + 0.1 * im }, z < 0 ? une({}, REA, { prieto: 1, tiembla: 2 }) : une({}, PENA, { my: 0.1, mx: 0.3 * Math.sin(s * 3) }), JUN)); A.migas(s, tM, [0, 1.1, 0.95], 0.8, 26, 0.664); F.golpe(0, s, tM, [0.78, 1.72, 0.1], 0.36);
  camara(W, via(s, [[c3, [0, 1.2, 4.9], [0, 0.87, 0]], [tM - 0.03, [0, 1.2, 4.75], [0, 0.88, 0], 'r'], [tM + 0.14, [0, 1.24, 5.1], [0, 0.88, 0], 'g'], [D + 1.0, [0, 1.2, 4.6], [0, 0.87, 0], 'r']]), sacude(s, [[tM, 0.12]])); golpeT('s1', 'DEVUELVAN', s, tM, { px: 540, py: 1336, d: 1.5, alto: 132, max: 900, rz: 0.012, mat: BLAN[0] }, 11, 12); golpeT('s2', '7  €  +  INTERESES', s, tM + 0.08, { px: 540, py: 1484, d: 1.48, alto: 132, max: 940, rz: 0.012, mat: AMAR[0] }, 11, 12);
};

// 3 · La pizarra del menú, para la captura: EL PAN · ¿AVISAN DEL PRECIO? · ¿LO HAS PEDIDO? · SI NO, NO SE PAGA. En la barra, la cesta lo representa: con su precio a la vista, bien; de puntillas, no cuela · el mapa: en Castilla y León, NI AUNQUE TE LO COMAS (y asoma uno con la boca llena de migas)
const E3 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { tB, w0, w1, w2, w3, tE, tO, tX, tH, tP, tL, tN, tC } = T3(e), D = e.fin - e.ini - 0.3 + X4; if (s < tB) { E2(t, ESC[3].ini - ESC[2].ini + s, ESC[2], W, X, F, K, Q, C, A); if (s > tB - 0.06) borra(90 * pico(s, tB, 0.05), 0); return; }
  borra(90 * pico(s, tB, 0.05), 0); const im = ondea(s - tB - 0.12, 5, 20), L = [[w0, 0.4], [w1, 0.62], [w2, 0.5], [w3, 0.46]], n = L.map(([q, d]) => tramo(s, q, q + d)), YP = 1.55, EP = 0.86, YB = 0.36, ZB = 0.86; A.bar({ sz: 0.4, calZ: 2.4 }); A.barra({ x: 0, y: YB, z: ZB }); A.pizarra({ x: 0, y: YP + 0.05 * im, z: 0, rz: 0.02 * im, esc: EP, n });
  // la tiza escribe sola
  const i = L.findIndex(([q, d]) => s > q - 0.1 && s < q + d + 0.05); if (i >= 0) { const u = tramo(s, L[i][0], L[i][0] + L[i][1]), P = [(-0.98 + 1.96 * u) * EP, YP + (A.PIZ.Y[i] + 0.06 * Math.sin(s * 44)) * EP, 0.1]; A.tiza({ x: P[0] + 0.03, y: P[1] + 0.06, z: P[2] + 0.02, rz: -0.6, rx: 0.4 }); F.humo(s, s - 0.02, [P[0], P[1] - 0.04, 0.12], 0.08, 4); }
  // la cesta, en la barra: primero con su cartelito del precio (bien); luego, de puntillas… y una mano le corta el paso
  if (s < tO) { const u = rebote(tramo(s, tB + 0.1, tB + 0.36)), v = rebote(tramo(s, tE, tE + 0.24)), g = tramo(s, tO - 0.24, tO), q = ondea(s - tE - 0.2, 6, 24); A.cesta(une({ t, x: 0, y: YB - 0.75 * (1 - u) - 0.9 * g * g + 0.3 * Math.sin(PI * g), z: ZB + 0.02, esc: 0.7, aplasta: 1 + 0.06 * q }, s < tE - 0.05 ? { abre: 1.05, my: 0.9, mx: 0.5 * Math.sin(s * 3), cejaA: 1.2, bw: 0.05, bu: 0.004, bd: 0.012, bc: 0.02, rubor: 0.8 } : une({}, HOLA, { feliz: v > 0.9 && s < tE + 0.7 ? 1 : 0 }), v > 0.02 ? { mi: [0.6, 0.42, 0.34], di: [0.05, 1, 0], pi: [-0.4, 0, 0.9], fi: 0.9 } : {})); if (v > 0.02) A.etiqueta({ x: 0.43, y: YB + 0.66 * v - 0.9 * g * g, z: ZB + 0.3, rz: -0.1 + 0.05 * q, esc: 0.92 * v, ok: rebote(tramo(s, tE + 0.42, tE + 0.62)) }); }
  else if (s < tX + 0.7) { const u = tramo(s, tO + 0.12, tH), pa = Math.abs(Math.sin(u * PI * 4)), v = suave(tramo(s, tX, tX + 0.5)), q = ondea(s - tH, 6, 26), xc = lerp(-1.5, 0.02, u) - 1.75 * v; A.cesta(une({ t, x: xc, y: YB + 0.05 * pa * (1 - v), z: ZB + 0.02, esc: 0.7, ry: s < tH ? 0.4 : 0.1, lado: s < tH ? 0.07 * Math.cos(u * PI * 4) : 0.12 * v, aplasta: 1 + 0.08 * q }, s < tH ? { abre: 0.62, mx: 0.9 * Math.sin(s * 9), my: 0, cejaA: 0.9, cejaT: 0.3, bw: 0.05, bu: 0.004, bd: 0.004, bc: 0.03 } : une({}, SUST, { mx: 0.8 }), s < tH ? { mi: [0.5, 0.2, 0.42], md: [-0.4, 0.24, 0.42], di: [0, 0.3, 1], dd: [0, 0.3, 1], pi: [0, -1, 0], pd: [0, -1, 0], fi: 0.3, fd: 0.3 } : {})); if (v > 0) A.migas(s, tX, [0, YB + 0.4, ZB], 0.7, 22, YB); const hm = suave(tramo(s, tH - 0.24, tH)), sl = suave(tramo(s, tX + 0.34, tX + 0.66)), Hm = [lerp(1.7, 0.6, hm) - 1.5 * v * (1 - sl) + 1.0 * sl * 1.2, YB + 0.3, ZB + 0.24]; if (hm > 0.01 && sl < 0.98) C.manos(0, [Math.max(1.75, Hm[0] + 1.05), YB + 0.5, ZB + 0.9], Hm, { di: [-0.25, 1, 0], pi: [-1, 0, 0.35], fi: 0, codo: [0.3, 0.6, 0.5], Lb: 1.15 }); if (s > tH) F.golpe(1, s, tH, [0.44, YB + 0.46, ZB + 0.4], 0.24); }
  // el mapa
  if (s > tP - 0.02) { const u = rebote(tramo(s, tP, tP + 0.24)), l = suave(tramo(s, tL, tL + 0.18)), g = ondea(s - tL, 4, 18); F.mapa({ x: -0.5, y: YB + 0.36 - 0.6 * (1 - u), z: ZB + 0.12, rx: -0.12, ry: 0.06 * Math.sin(s * 1.6), esc: 0.068 * Math.max(0.05, u), col: (k) => (k === 'cyl' ? [l > 0.5 ? 0xffc21e : 0x2f8f86, 0.16 + 0.6 * l + 0.4 * Math.max(0, g)] : [0x1f6f86, 0.12]), alza: (k) => (k === 'cyl' ? 0.7 * l + 0.3 * Math.max(0, g) : 0) }); if (s > tL) { const c = F.enMapa('cyl', 0, 0, 0.8); F.chispas(s, tL, c, 0.3, 12); } }
  // y el de la boca llena, detrás de la barra
  const as = rebote(tramo(s, tC, tC + 0.26)); if (as > 0.01) { const m = 0.5 + 0.5 * Math.sin(s * 19), x = 0.5, y = lerp(-1.9, YB - 1.12, as), z = ZB - 0.6; A.comensal(3, { x, y, z, ry: -0.12, mx: 0.1, my: 0.05 + 0.1 * m, abre: 1.0, cejaA: 1.1, bw: 0.12 + 0.06 * m, bu: 0.02, bd: 0.03 + 0.06 * m, bc: 0.02, cab: [0.04 * m, 0, 0.05 * Math.sin(s * 5)], aplasta: 1 + 0.015 * m }); for (let k = 0; k < 30; k++) { const a = K.rd(k, 1) * 6.28, r = 0.03 + 0.1 * K.rd(k, 2); A.miga(x - 0.03 + r * Math.cos(a) * 1.4, y + 1.265 + r * Math.sin(a) * 0.7 - 0.012 * m, z + 0.255 - 0.6 * r, 0.7 + 0.5 * K.rd(k, 3), k); } }
  camara(W, via(s, [[tB, [0, 1.42, 5.3], [0, 1.18, 0]], [tB + 0.16, [0, 1.38, 4.8], [0, 1.17, 0], 'g'], [tE, [0, 1.38, 4.7], [0, 1.17, 0], 'r'], [tH - 0.02, [0, 1.38, 4.62], [0, 1.17, 0], 'r'], [tH + 0.12, [0.02, 1.4, 4.76], [0.02, 1.16, 0], 'g'], [tN - 0.03, [0, 1.38, 4.62], [0, 1.17, 0], 'r'], [tN + 0.12, [0, 1.4, 4.74], [0, 1.16, 0], 'g'], [D + 0.3, [0, 1.38, 4.62], [0, 1.17, 0], 'r']]), sacude(s, [[tB + 0.1, 0.04], [tE + 0.42, 0.012], [tH, 0.04], [tL, 0.015], [tN, 0.05]]));
  if (s > tN - 0.13) golpeT('c1', 'NI  AUNQUE  TE  LO  COMAS', s, tN, { px: 540, py: 1470, d: 1.5, alto: 104, max: 960, rz: 0.01, mat: AMAR[0] }, 9, 12);
};

// 4 · La estrella: baja la escalera, con su foco, y pregunta: «¿QUIÉN QUIERE AGUA GRATIS?» · y ahora levantan la mano todos: los seis, el abogado, el juez, el camarero… y la cesta: DEL GRIFO, GRATIS
const E4 = function (t, s, e, W, X, F, K, Q, C, A) {
  if (s < X4) { E3(t, ESC[4].ini - ESC[3].ini + s, ESC[3], W, X, F, K, Q, C, A); return; }
  const { t0, p1, p2, p3, tQ, tA, tJ, tK, tZ } = T4(e), D = e.fin - e.ini - 0.3 + X5; borra(90 * Math.max(pico(s, t0, 0.05), pico(s, tA, 0.05)), 0);
  if (s < tA) {   // ——— el teatro
    A.teatro({ t }); const T_ = [t0 - 0.2, p1, p2, p3], k0 = 1, i = T_.filter(q => s >= q).length - 1, n = T_[i + 1], v = n ? tramo(s, n - 0.2, n) : 0, a = A.TEA.PX(k0 + i), b = A.TEA.PX(Math.min(5, k0 + i + 1)), x0 = (j) => 0.1 * (j % 2 ? 1 : -1), P = [lerp(x0(i), x0(i + 1), suave(v)), lerp(a[1], b[1], v * v) + 0.24 * Math.sin(PI * v), lerp(a[2], b[2], suave(v))], z = s - T_[i], im = ondea(z, 7, 24);
    A.jarra(une({ t, x: P[0], y: P[1], z: P[2], esc: 0.96, aplasta: 1 + 0.08 * im, lado: 0.07 * Math.sin((s - t0) * 9) }, s < tQ ? { feliz: 0, abre: 0.72, mx: 0.3 * Math.sin(s * 5), my: 0.2, cejaA: 0.9, bw: 0.075, bc: 0.05, mi: [0.58, 0.62 + 0.1 * Math.sin(s * 9), 0.12], md: [-0.58, 0.62 - 0.1 * Math.sin(s * 9), 0.12] } : habla(s, tQ, tQ + 0.6, { abre: 1.05, my: 0.05, cejaA: 1.3, bw: 0.09, bc: 0.05, mi: [0.62, 0.84, 0.2], md: [-0.62, 0.84, 0.2], di: [0.5, 0.8, 0.2], dd: [-0.5, 0.8, 0.2], pi: [0, 0.3, 1], pd: [0, 0.3, 1] }))); A.foco(0, { x: 0, y: 0, z: -0.7, r: 1.2, alto: 4.6 });
    camara(W, via(s, [[t0, [0.1, 2.2, 3.4], [0, 1.6, -1.6]], [p1 + 0.1, [0.06, 2.05, 3.3], [0, 1.52, -1.4], 's'], [tQ, [0, 1.85, 3.25], [0, 1.34, -0.9], 's'], [tA, [0, 1.8, 3.0], [0, 1.32, -0.9], 'r']]), sacude(s, [[p1, 0.02], [p2, 0.02], [p3, 0.025]])); return;
  }
  // ——— y ahora, manos arriba
  const sube = (q) => rebote(tramo(s, q, q + 0.24)), agita = (i) => 0.07 * Math.sin(s * 11 + i * 1.4), al = (q, i) => { const u = sube(q); return { mi: mezcla([0.24, 0.94, 0.44], [0.3 + agita(i), 1.66, 0.12], u), di: mezcla([-0.35, 0, 1], [agita(i) * 2, 1, 0], u), pi: mezcla([0, -1, 0], [0, 0, 1], u), fi: lerp(0.3, 0, u), abre: 1.05, cejaA: 1.2, risa: 0.4, bw: 0.22, bu: 0.03, bd: 0.12 + 0.04 * Math.sin(s * 13 + i), bc: 0.12, bt: 0.3, bl: 0.4, my: 0.2, mx: 0, cab: [-0.08, 0.05 * Math.sin(s * 6 + i), 0.05 * Math.sin(s * 5 + i)] }; };
  SIETE(t, A, { p: (i) => al(tA + 0.05 + 0.055 * i, i), a: al(tA + 0.4, 6) }); const uj = rebote(tramo(s, tJ, tJ + 0.26)), uk = rebote(tramo(s, tK, tK + 0.26)); if (uj > 0.01) Q.juez(une({ x: -1.42, y: lerp(-1.6, 0.16, uj), z: -2.5, ry: 0.25, gaf: 0.8, base: 0 }, al(tJ + 0.06, 8), { mi: [0.36 + agita(3), 1.62, 0.12] })); if (uk > 0.01) A.camarero(une({ x: 1.42, y: lerp(-1.6, 0.16, uk), z: -2.5, ry: -0.25 }, al(tK + 0.06, 9)));
  A.jarra({ t, x: 0, y: A.YT, z: -0.1, esc: 0.62, abre: 1, mx: 0.6 * Math.sin(s * 4), my: 0.2, cejaA: 1.2, bw: 0.09, bu: 0.012, bd: 0.045, bc: 0.05, lado: 0.06 * Math.sin(s * 7), mi: [0.55, 0.62, 0.15], md: [-0.55, 0.62, 0.15], di: [0.6, 0.7, 0.1], dd: [-0.6, 0.7, 0.1] }); const uz = suave(tramo(s, tZ, tZ + 0.34)), cu = s > tZ - 0.5; A.cesta(une({ t, y: A.YT, z: 1.22, esc: 0.72 }, cu ? mix(une({}, DISI, { mx: 0.9 * Math.sin((s - tZ) * 7), my: 0.4 }), une({}, HOLA, { my: 0.1, mx: 0 }), uz) : une({}, PENA, { my: 0.7, mx: 0.2 * Math.sin(s * 3), cejaT: -0.5 }), uz > 0.01 ? { mi: mezcla([0.6, 0.15, 0.3], [0.62, 0.92, 0.16], uz), di: [0.1, 1, 0], pi: [0, 0, 1], fi: 0 } : {}));
  camara(W, via(s, [[tA, [0, 3.0, 5.9], [0, 0.78, -0.4]], [tA + 0.2, [0, 2.92, 5.65], [0, 0.84, -0.4], 'g'], [tZ - 0.1, [0, 2.84, 5.35], [0, 0.86, -0.4], 'r'], [tZ + 0.2, [0, 2.6, 4.75], [0, 0.86, 0], 's'], [D + 0.3, [0, 2.5, 4.45], [0, 0.86, 0.1], 'r']]), sacude(s, [[tA, 0.06]]));
  golpeT('g1', 'DEL  GRIFO,', s, tA, { px: 310, py: 1462, d: 1.5, alto: 112, max: 500, rz: 0.012, mat: AZUV[0] }, 10, 12); golpeT('g2', 'GRATIS', s, tA + 0.08, { px: 806, py: 1458, d: 1.48, alto: 122, max: 430, rz: 0.012, mat: AMAR[0] }, 11, 12);
};

// 5 · Otra mesa, otra cuenta: una mano deja un euro, «DÉJALO, SI ES UN EURO» · la cesta guiña un ojo y se lo guarda en la servilleta… y se le enciende un foco encima: el banquillo. Es el fotograma 0
const E5 = function (t, s, e, W, X, F, K, Q, C, A) {
  if (s < X5) { E4(t, ESC[5].ini - ESC[4].ini + s, ESC[4], W, X, F, K, Q, C, A); return; }
  const { D, t0, tM, tD, tE, tG, tW, tF, tZ } = T5(e); if (s >= tZ) { const a = s - D; E0(a, a, ESC[0], W, X, F, K, Q, C, A); borra(105 * pico(s, tZ, 0.06), 0); camara(W, via(s, [[tZ, [0, 1.24, 5.2], [0, 0.89, 0]], [D, ...CAM0, 'r']]), [0, 0, 0]); return; }
  borra(105 * Math.max(pico(s, t0, 0.05), pico(s, tZ, 0.06)), 0); const os = s > tF ? 1 : 0, z = s - tF, BX = 0.3, BZ = -0.12; A.bar({ luz: 1 - 0.86 * os, sinLamparas: 1 }); A.redonda7({}); A.platillo({ x: -0.36, y: A.YT, z: 0.36, esc: 1.12, ry: 0.15 });
  // la mano y su euro
  const vai = Math.sin((s - tM) * 4.6) * tramo(s, tM + 0.4, tM + 0.7) * (1 - tramo(s, tE - 0.35, tE - 0.15)), PZ = [-0.4, A.YT + 0.07, 0.5], en = suave(tramo(s, tM, tM + 0.42)), sa = suave(tramo(s, tE + 0.06, tE + 0.34)), Hn = mezcla(mezcla([-1.3, 1.9, 1.5], [-0.42 + 0.13 * vai, 1.26 + 0.05 * Math.abs(vai), 0.62], en), [-1.4, 1.8, 1.6], sa); if (en > 0 && sa < 0.98) C.manos(1, [-1.5, 1.5, 2.2], [Hn[0], Hn[1] + 0.02 * Math.sin(s * 8), Hn[2]], { di: [0.75, -0.5, -0.3], pi: [0.1, -0.7, -0.6], fi: s < tE - 0.1 ? [0.45, 0.42, 0.6, 0.7] : 0.1, codo: [-0.4, 0.3, 0.4], Lb: 1.05 });
  const ca = Math.pow(tramo(s, tE - 0.13, tE), 2), q = suave(tramo(s, tW + 0.02, tW + 0.16)), g = suave(tramo(s, tW + 0.18, tW + 0.46)), Pm = [Hn[0] + 0.2, Hn[1] - 0.12, Hn[2] - 0.06], Gu = [BX - 0.12, A.YT + 0.62, BZ + 0.16]; if (en > 0.02 && g < 0.98) { const E_ = s < tE - 0.13 ? Pm : s < tW + 0.16 ? mezcla([-0.24, 1.12, 0.55], PZ, s < tE ? ca : 1) : mezcla(PZ, Gu, g); A.euro({ x: E_[0], y: E_[1] + 0.22 * Math.sin(PI * g) + (s > tE ? 0.02 * Math.max(0, ondea(s - tE, 8, 30)) : 0), z: E_[2], rx: s < tE ? 1.1 * (1 - ca) + 0.1 : lerp(0.1, 1.4, g), rz: 0.1, esc: 1.05 * (1 - 0.3 * g) }); }
  // ella
  const MM = q > 0 ? mezcla(mezcla([-0.62, 0.5, 0.4], [(PZ[0] - BX) / 0.86 + 0.05, 0.16, (PZ[2] - BZ) / 0.86 - 0.04], q), [-0.16, 0.66, 0.26], g) : [-0.6, 0.2, 0.3], P = os ? une({}, SUST, { my: 0.7, mx: 0 }) : s < tE ? { abre: 1.1, mx: -0.75 + 0.2 * vai, my: 0.12, cejaA: 1.2 + 0.4 * vai, bw: 0.07, bu: 0.006, bd: 0.012 + 0.02 * Math.max(0, vai), bc: 0.035, bl: 0.6, rubor: 1 } : s < tW ? { abre: 1, guina: 1, mx: 0, my: 0, cejaA: 1.2, bw: 0.09, bu: 0.01, bd: 0.03, bc: 0.05, rubor: 1 } : { abre: 0.9, mx: 0.4, my: 0.5, cejaA: 1.2, bw: 0.04, bu: 0.012, bd: 0.014, bc: 0, rubor: 1 }; A.cesta(une({ t, x: BX, y: A.YT, z: BZ, esc: 0.86, ry: -0.18, aplasta: 1 + 0.1 * ondea(z, 6, 24) + 0.06 * ondea(s - tW - 0.46, 7, 24), lado: s < tE ? 0.07 * vai : 0 }, P, os ? { mi: [0.56, 0.62, 0.2], md: [-0.56, 0.62, 0.2], di: [0.1, 1, 0], dd: [-0.1, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 } : { md: MM, dd: g > 0.2 ? [0.3, -0.6, -0.3] : [-0.6, -0.5, 0.4], pd: [0.3, -0.6, 0], fd: q > 0.8 ? 0.7 : 0.2 }));
  if (os) A.foco(1, { x: BX, y: A.YT, z: BZ, r: 0.72, alto: 3.6, op: 1.4 }); camara(W, via(s, [[t0, [-0.02, 2.0, 3.95], [-0.03, 1.14, 0.1]], [tD, [-0.03, 1.95, 3.75], [-0.03, 1.15, 0.1], 'r'], [tE, [-0.03, 1.9, 3.6], [-0.03, 1.14, 0.1], 'r'], [tW + 0.3, [0.06, 1.75, 3.25], [0.06, 1.12, 0.05], 's'], [tF, [0.1, 1.7, 3.15], [0.1, 1.12, 0], 'r'], [tF + 0.12, [0.26, 1.68, 3.2], [0.26, 1.1, 0], 'g'], [tZ, [0.29, 1.64, 3.0], [0.29, 1.1, 0], 'r']]), sacude(s, [[tE, 0.02], [tF, 0.05]]));
};
const TRES = function (t, k, s, e, W) { const X = W.X; X.apagar(); W.F.empieza(); W.K.empieza(); W.PAN.cero(); borra(0, 0); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, W.F, W.K, W.Q, W.C, W.PAN); W.K.acaba(); W.F.acaba(); X.cierra(); };

// ——— sonidos: con los mismos instantes que la animación ———
const golpes = (L) => {
  const E = L.escenas, g = [];
  const pon = (k, t, n, vol, fin) => { const x = { t: E[k].ini + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol }; if (fin != null) x.fin = E[k].ini + fin; if (x.fin == null || x.fin > x.t + 0.03) g.push(x); };
  { const { tA, tB, tM, tG, tQ, tC } = TI.T0(E[0]);   // los rótulos, casi mudos · ¡PUM!, en el hueco tras «pan» · la pregunta y el grillo, ya sin voz
    pon(0, tA, 'pop', 0.045); pon(0, tB, 'pop', 0.03); pon(0, tM, 'pan-mazo0', 0.32); pon(0, tM + 0.52, 'pan-pico', 0.03); pon(0, tG, 'pop', 0.03); pon(0, tQ + 0.02, 'pop', 0.12); pon(0, tC + 0.02, 'pan-grillo', 0.24); }
  { const { t0, tH, tP, tC, tD, tB, n1, n2, n3 } = TI.T1(E[1]);   // sale de debajo del mantel · la cuenta corre · un tenedor · y tres golpes, cada uno en su hueco
    pon(1, t0 - 0.06, 'whoosh', 0.13); pon(1, t0 + 0.06, 'pan-mantel', 0.06); pon(1, tH, 'pop', 0.03); pon(1, tH + 0.22, 'pan-mesa', 0.05); pon(1, tP, 'pop', 0.03); pon(1, tC - 0.06, 'whoosh', 0.09); pon(1, tC + 0.02, 'pan-desenrolla', 0.06); pon(1, tD - 0.02, 'pan-clin', 0.05); void tB; pon(1, n1 - 0.14, 'whoosh', 0.05); pon(1, n1, 'pan-ni0', 0.26); pon(1, n2, 'pan-ni1', 0.28); pon(1, n3, 'pan-ni2', 0.3); pon(1, n3 + 0.06, 'pan-carta', 0.05); }
  { const { tS, tT, tG, tR, c1, tg, c2, tF, c3, tM } = TI.T2(E[2]);   // chocan los cinco · los cubiertos, muy despacio · la toga al viento · ¡CHAN! y silencio · glup · huye · ¡TAC! · ¡PUM!
    pon(2, 0, 'whoosh', 0.1); pon(2, 0.6, 'pan-cinco', 0.05); pon(2, tS - 0.04, 'whoosh', 0.04); pon(2, tS + 0.06, 'pan-posa', 0.04); void tT; pon(2, tG, 'pan-toga', 0.05); pon(2, tR, 'pan-chan', 0.34); pon(2, tR + 0.3, 'pan-toga', 0.08, c1); pon(2, c1 - 0.05, 'whoosh', 0.06); pon(2, tg, 'pan-glup', 0.28); pon(2, c2 - 0.02, 'pan-huye', 0.18); pon(2, tF, 'pan-tac', 0.3); pon(2, c3 - 0.05, 'whoosh', 0.09); pon(2, tM, 'pan-mazo1', 0.32); }
  { const { tB, w0, w1, w2, w3, tE, tO, tH, tP, tL, tN, tC } = TI.T3(E[3]);   // la tiza, muy baja · el visto bueno · la mano que corta el paso · el mapa · y uno que mastica
    pon(3, tB - 0.05, 'whoosh', 0.06); [w0, w1, w2, w3].forEach((q, i) => pon(3, q, `pan-tiza${i}`, 0.025)); pon(3, tE, 'pan-visto', 0.045); pon(3, tO, 'pop', 0.04); pon(3, tH, 'pan-alto', 0.2); pon(3, tP, 'pan-mapa', 0.05); void tL; pon(3, tN, 'dec-golpe', 0.26); pon(3, tC, 'pop', 0.03); pon(3, TI.fvoz(E[3]) + 0.04, 'pan-mastica', 0.13); }
  { const { t0, p1, tQ, tA, tJ, tK, tZ } = TI.T4(E[4]);   // tres pasos de cristal · ¡GRATIS!, y la ola de manos · y la cesta, la última
    pon(4, t0 - 0.05, 'whoosh', 0.1); pon(4, p1, 'pan-pasos', 0.05); pon(4, tQ, 'pop', 0.03); pon(4, tA, 'dec-golpe', 0.27); pon(4, tA + 0.06, 'pan-manos', 0.06); pon(4, tJ + 0.06, 'pop', 0.025); pon(4, tK + 0.06, 'pop', 0.025); pon(4, tZ + 0.14, 'pan-yo', 0.2); }
  { const { D, t0, tD, tE, tW, tF, tZ } = TI.T5(E[5]);   // el euro en el platillo · se lo guarda · ¡CLAC!, el foco
    pon(5, t0 - 0.04, 'whoosh', 0.09); pon(5, tD, 'pop', 0.03); pon(5, tE, 'pan-euro', 0.26); pon(5, tW + 0.12, 'pan-guarda', 0.17); pon(5, tF, 'pan-clac', 0.32); pon(5, tZ - 0.05, 'whoosh', 0.12, D); }
  return g.sort((x, y) => x.t - y.t);
};

const FILTRO = '<svg width="0" height="0" style="position:absolute"><filter id="bar" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur id="bar-f" stdDeviation="0 0"/></filter></svg>';
const pildoras = {
  'es-pan-7-euros': pildora3d({
    slug: 'es-pan-7-euros', cuenta: 'es', voz: VOZ_ELEVEN, T: { es: { titulo: 'A juicio por 7 € de pan. Y ganó', guion: GUION } },
    fijo: () => FILTRO + '<div class="hud i fmt">¿QUIÉN TIENE RAZÓN?</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'var SIN_TABLERO = true;\n' + [PAQ, FAM, CAR, CAB, TAC, PAN].map(m => m.SCRIPT).join('\n') + '\n' + TIEMPOS + '\n' + POSES + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, sub: { max: 3, largo: 18 }, cola: 1.8, corte2d: 'seco', pausas: { 1: { frase: 0, dur: 0.25 + TI.X1 }, 3: { frase: 0, dur: 0.25 + TI.X3 }, 4: { frase: 0, dur: 0.25 + TI.X4 }, 5: { frase: 0, dur: 0.25 + TI.X5 } }, sonidos: { escena: null }, texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
