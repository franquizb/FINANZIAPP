// Formato extenso (≈37 s) · @finanziapp.es (España), en 3D (tres.js + _paquete3d.js + _familia3d.js + _cara3d.js + _cabalgata3d.js + _grupo3d.js). No caduca. Mejor un lunes a las 8:15 de Madrid o un viernes a las 15:00. La fecha la pone el supervisor.
// es-grupo-del-trabajo · «Se salió de los grupos del trabajo. La volvieron a meter. Multa: setenta mil euros.» Un número de móvil con patas intenta salir del grupo, y un brazo larguísimo lo devuelve. Cada vez el aviso es más grande. Guion, fuentes y portada: guiones/2027-01-es-grupo-del-trabajo.md.
// ES UN CASO REAL Y NO SE NOMBRA A NADIE: ni la empresa (ni que era una tienda de lujo), ni la marca de la aplicación. Nada verde, ningún teléfono con cara, ningún logotipo y NINGÚN NÚMERO LEGIBLE: del móvil solo se ve el seis (así empiezan millones) y ocho «?».
// LO QUE NO SE DICE: que estuviera de vacaciones; que la echaran por salirse; que no quisiera usar el móvil para nada; que esté prohibido meterte en un grupo del trabajo, así, sin más; que ella cobrara los 70.000 euros (la multa no es para ella).
// Voz ya grabada (VOZ_ELEVEN): no cambiar ni una coma de las frases.
//
// Fuentes (leídas el 26 y el 27-dic-2026; copias en el taller):
// - La resolución entera (17 páginas): Agencia Española de Protección de Datos, PS/00192/2024 (expediente EXP202310848). https://www.aepd.es/documento/ps-00192-2024.pdf
//   «se salió de varios grupos […], previo aviso verbal y por correo electrónico» · «ya no seguiré utilizando mi móvil personal para cuestiones laborales» · «con fecha 5 de junio, solo días después» · «acordando inadmitir a trámite de la reclamación» · «resolvió estimar el recurso de reposición»
//   «una cantidad total 70.000,00 euros» · «ha procedido al pago de la sanción en la cuantía de 42.000,00 euros haciendo uso de las dos reducciones previstas» · «ha de poder acreditar que la empleada prestó su consentimiento o que se contaba con otra base legitimadora del tratamiento».
// - Genbeta y ECIJA (segunda y tercera fuente). El matiz: Noticias Jurídicas, 27-1-2023 (otro caso archivado, porque el grupo era necesario y se había informado).
// - La norma: Reglamento (UE) 2016/679, arts. 6.1 y 2.2 c) (https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807).
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), CAR = require('./_cara3d'), CAB = require('./_cabalgata3d'), GRU = require('./_grupo3d');

cuadra('la multa, con sus dos rebajas del 20 % (se suman)', 70000 * (1 - 0.2 - 0.2), 42000);
cuadra('cifras de un móvil español: un seis y ocho más', 1 + 8, 9);

const TEXTO = `Para el grupo del trabajo. El bueno. 🤫

La historia es real. Una trabajadora se salió de los grupos del trabajo y avisó por correo: su móvil personal ya no era para cosas del trabajo. Unos días después la volvieron a meter en uno.

Reclamó a la Agencia Española de Protección de Datos y le dijeron que no. Insistió, y le dieron la razón: 70.000 € de multa. La empresa reconoció su responsabilidad, pagó pronto y se quedó en 42.000 €.

📲 ¿PUEDEN METER TU NÚMERO PERSONAL EN UN GRUPO DE LA EMPRESA?
1. ¿Diste permiso? Entonces puede ser legal.
2. ¿Hay otra razón legal? También puede valer: por ejemplo, si el grupo hace falta de verdad para trabajar y te han informado. Un caso así ya se archivó.
3. Si no, no.
Con un móvil de empresa la cosa cambia.

✍️ CÓMO DECIRLO SIN LÍO
Un correo de dos líneas: «A partir de hoy no uso mi móvil personal para temas de trabajo». Y guárdalo: aquí, ese aviso contó.

💶 La multa no es una indemnización: ese dinero no es para ella.
👵 ¿Y el grupo de la familia? Ahí no hay multa que valga. Solo morros.

¿Cuántos grupos del trabajo tienes en el móvil? 👇

Contenido educativo; no es asesoramiento legal.
Fuentes: Agencia Española de Protección de Datos, resolución PS/00192/2024; Genbeta; ECIJA; Noticias Jurídicas (27-1-2023); Reglamento (UE) 2016/679, arts. 2.2 y 6.1.

#trabajo #protecciondedatos #derechoslaborales #empresa #dinero`;

const GUION = [
  [0, 'Se salió de *los grupos del trabajo*. §La *volvieron a meter*. §Multa: §*{{70.000 euros|setenta mil euros}}*.'],
  [1, 'Había avisado *por correo*: §su *móvil personal* §ya no era para *el trabajo*. §Días después, §*otra vez dentro*.'],
  [2, 'Reclamó a *Protección de Datos*… §y le dijeron §*que no*. §*Insistió*. §Y *acabó en multa*.'],
  [3, 'La empresa §*reconoció* su responsabilidad §y pagó §*{{42.000|cuarenta y dos mil}}*.'],
  [4, 'Tu *número personal* §no entra en un grupo de la empresa *porque sí*: §hace falta §*tu permiso*, §u otra *razón legal*.'],
  [5, 'Mándalo al *grupo del trabajo*. §No, a ese no. §Al otro: §el que montasteis *sin el jefe*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .06em; } #sub { text-shadow: 0 2px 14px rgba(0,0,0,.95), 0 0 5px rgba(0,0,0,.9); }
  #sub > div { margin: 0 -90px; padding: 30px 90px; background: radial-gradient(closest-side, rgba(7,11,22,.6) 0%, rgba(7,11,22,.42) 58%, rgba(7,11,22,0) 100%); } #sub .w.luego { opacity: .7; }
  .vin { background: radial-gradient(140% 90% at 50% 48%, transparent 64%, rgba(3,5,12,.26) 100%), linear-gradient(rgba(7,11,22,.62) 0%, rgba(7,11,22,.46) 18%, transparent 31%, transparent 85%, rgba(7,11,22,.42) 100%); }
  .nota { position: absolute; left: 50%; top: 1500px; font: 700 32px/1.36 ${MONO}; color: #e3e9f5; background: rgba(7,11,22,.88); border-radius: 12px; padding: 10px 20px; opacity: 0; text-align: center; white-space: nowrap; }
  .bo { position: absolute; left: 50%; top: 600px; padding: 14px 38px 20px; border-radius: 46px; background: #fffdf6; border: 7px solid #1b1430; color: #1b1430; font-size: 88px; line-height: 1.04; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; text-align: center; box-shadow: 0 12px 40px rgba(0,0,0,.35); }
  .bo:before { content: ''; position: absolute; left: var(--c, 50%); bottom: -47px; border: 23px solid transparent; border-top-color: #1b1430; } .bo:after { content: ''; position: absolute; left: calc(var(--c, 50%) + 8px); bottom: -28px; border: 15px solid transparent; border-top-color: #fffdf6; }
  .bo.arr:before { bottom: auto; top: -47px; border-top-color: transparent; border-bottom-color: #1b1430; } .bo.arr:after { bottom: auto; top: -28px; border-top-color: transparent; border-bottom-color: #fffdf6; }
  .bo b { color: #d8401e; }
  .tira { position: absolute; left: 50%; top: 1300px; padding: .3em .7em .34em; border-radius: .42em; background: #dfe2ec; color: #3b4160; font-weight: 900; letter-spacing: -.01em; line-height: 1.06; white-space: nowrap; text-align: center; opacity: 0; box-shadow: 0 10px 40px rgba(10,8,40,.45), inset 0 0 0 .05em #b9bfd2; }
  .tira.toda { left: 0; width: 1080px; box-sizing: border-box; border-radius: 0; padding: .2em 0 .26em; }
`;
const nota = (txt, st) => `<div class="nota" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`, bo = (cls, txt, st) => `<div class="bo ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`, tira = (cls, txt, st) => `<div class="tira ${cls}" style="${st}">${txt}</div>`;
const AÑA = 'TE HAN AÑADIDO AL GRUPO', T1_ = tira('t1', AÑA, 'top:1336px;font-size:52px'), T2_ = tira('t2', AÑA, 'top:1190px;font-size:72px'), T3_ = tira('t3 toda', 'TE HAN AÑADIDO<br>AL GRUPO', 'top:1190px;font-size:116px'), T4_ = tira('t4', 'EL BRAZO HA SALIDO DEL GRUPO', 'top:1404px;font-size:60px');

const ESCENAS = [
  { html: () => T1_ + T2_ + bo('', '¿OTRA <b>VEZ</b>?', 'left:62%;top:446px;font-size:104px;--c:30%'), anim: function (s, e, el) { const q = T0(e); tirazo(el.querySelector('.t1'), s, q.tS1, q.tZ2 - 0.02); tirazo(el.querySelector('.t2'), s, q.tS2, q.tN + 0.05); ver(el.querySelector('.bo'), s, q.tO + 0.05); } },
  { html: () => bo('', '¿OTRA <b>VEZ</b>?', 'left:62%;top:446px;font-size:104px;--c:30%') + T3_, anim: function (s, e, el) { const q = T1(e), b = el.querySelector('.bo'); el.style.opacity = 1; if (b) { b.style.opacity = s < q.t0 - 0.06 ? 1 : 0; b.style.transform = 'translateX(-50%)'; } tirazo(el.querySelector('.t3'), s, q.tS, q.tP - 0.02, 1); } },
  { html: () => bo('', '¡SON DATOS<br><b>PERSONALES</b>!', 'left:50%;top:446px;font-size:92px;--c:50%'), anim: function (s, e, el) { const q = T2(e), d = ESC[2].ini - ESC[1].ini, p = T1(ESC[1]).tP - d; el.style.opacity = 1; ver(el.querySelector('.bo'), s, p + 0.1, q.t0 - 0.02); } },
  { html: () => nota('−20 % por reconocerlo · −20 % por pagar pronto', 'top:1548px;font-size:33px'), anim: function (s, e, el) { const q = T3(e); el.style.opacity = 1; ver(el.querySelector('.nota'), s, q.tK2 + 0.2); } },
  { html: () => nota('−20 % por reconocerlo · −20 % por pagar pronto', 'top:1548px;font-size:33px') + bo('arr', '¿TIENES <b>SUELTO</b>?', 'left:40%;top:1196px;font-size:80px;--c:88%'), anim: function (s, e, el) { const q = T4(e), n = el.querySelectorAll('.nota'), d = ESC[4].ini - ESC[3].ini, tB = T3(ESC[3]).tB - d; el.style.opacity = 1; if (n[0]) { n[0].style.opacity = s < q.t0 - 0.05 ? 1 : 0; n[0].style.transform = 'translateX(-50%)'; } ver(el.querySelector('.bo'), s, tB + 0.12, q.t0 - 0.03); } },
  { html: () => T4_ + bo('', '¿SE <b>PUEDE</b>?', 'left:36%;top:262px;font-size:96px;--c:90%'), anim: function (s, e, el) { const q = T5(e); el.style.opacity = 1; tirazo(el.querySelector('.t4'), s, q.tS, q.t0 - 0.02); ver(el.querySelector('.bo'), s, q.tQ, q.tG); } }
];

// ——— instantes de cada escena: los usan la animación (en la página) y los sonidos (aquí). Los golpes van en los silencios de verdad de la voz (medidos) ———
const TIEMPOS = `
const X1 = 0.3, X2 = 0.75, X3 = 0.45, X4 = 0.8, X5 = 2.05;   // colas: la multa · «¡son datos personales!» · SÍ · el Brazo busca suelto · el Brazo sale del grupo
const fvoz = (e) => e.seg[0].ini + e.seg[0].dur;
const T0 = (e) => { const M = e.seg[0].marcas; return { l1: 0.17, l2: 0.27, tZ: M[0] - 0.21, tS1: M[0] - 0.12, tV: M[0] + 0.24, tZ2: M[1] - 0.24, tS2: M[1] - 0.15, tO: M[1] + 0.1, tN: M[2] + 0.0 }; };
const T1 = (e) => { const M = e.seg[0].marcas, f = fvoz(e); return { t0: X1, tF: M[0] - 0.22, tC: M[0] + 0.16, tL: M[1] + 0.1, tT: M[2] - 0.2, tM: M[2] + 0.1, tZ: M[3] - 0.17, tS: M[3] - 0.07, tP: f + 0.02 }; };
const T2 = (e) => { const M = e.seg[0].marcas, f = fvoz(e); return { t0: X2, tE: X2 + 0.5, tJ: M[0] - 0.22, tN: M[2] - 0.41, tI: M[2] - 0.03, tG: M[3] - 0.29, tV: M[3] + 0.4, tS: f - 0.07 }; };
const T3 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res, f = fvoz(e); return { t0: X3, tR: M[0], tK1: M[0] + 0.66, tK2: M[1] - 0.04, tC: M[2] + 0.02, tB: f + 0.06 }; };
const T4 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res, f = fvoz(e); return { t0: X4, tG: X4 + 0.2, tR: M[0] + 0.09, tN: R[1] ? R[1].ini : M[1] - 0.8, tB: M[1] - 0.82, m1: M[2], m2: M[3] + 0.36, m3: f + 0.0, tX: f + 0.52 }; };
const T5 = (e) => { const M = e.seg[0].marcas, D = e.fin - e.ini, f = fvoz(e), d = e.ini - ESC[4].ini, x = T4(ESC[4]).tX - d; return { D, t0: X5, tX: x, tS: x + 0.86, tN: M[0] - 0.2, tA: M[1] - 0.22, tD: M[2] - 0.15, f, tY: f + 0.36, tQ: f + 0.9, tG: f + 1.7, tM: f + 2.14 }; };
`;
const TI = new Function('ESC', TIEMPOS + 'return { X1, X2, X3, X4, X5, T0, T1, T2, T3, T4, T5, fvoz };');

// ——— ayudas de la página ———
const POSES = `
const LIENZO = document.getElementById('c3d'), borra = (h, v) => { const a = Math.round(h || 0), b = Math.round(v || 0), f = document.getElementById('bar-f'); if (a < 2 && b < 2) { if (LIENZO.style.filter) LIENZO.style.filter = ''; return; } f.setAttribute('stdDeviation', a + ' ' + b); LIENZO.style.filter = 'url(#bar)'; };
const tirazo = (n, s, a, b, toda) => { if (!n) return; const g = tramo(s, a, a + 0.12), f = 1 - tramo(s, b - 0.05, b), v = s > a + 0.12 ? 0.05 * Math.exp(-(s - a - 0.12) * 12) * Math.sin((s - a) * 50) : 0; n.style.opacity = s >= a ? Math.min(1, g * 3) * f : 0; n.style.transform = (toda ? '' : 'translateX(-50%) ') + 'scale(' + (1 + 1.1 * Math.pow(1 - g, 2) + v).toFixed(4) + ')'; };
const pico = (s, t0, d) => Math.max(0, 1 - Math.abs(s - t0) / d), une = Object.assign, PI2 = Math.PI * 2;
const PUL3 = (c, e) => W3.X.pulido(c, { roughness: 0.3, envMapIntensity: 0.4, emissive: e, emissiveIntensity: 0.62 }), AMAR = [PUL3(0xffb300, 0xd98400)], ROJV = [PUL3(0xff4a3a, 0xd81a10)], BLAN = [PUL3(0xffffff, 0xb8b8c8)], AMAV = [W3.X.pulido(0xffc21e, { roughness: 0.3, envMapIntensity: 0.4, emissive: 0xffa200, emissiveIntensity: 0.95 })], BLAV = [W3.X.pulido(0xffffff, { roughness: 0.3, envMapIntensity: 0.4, emissive: 0xd8d8e8, emissiveIntensity: 0.9 })], TINTA = new W3.X.T.MeshBasicMaterial({ color: 0x1a1430 });
const MUDAS = new Set(), muda = (k, m) => { if (MUDAS.has(k)) return; MUDAS.add(k); W3.S.traverse(o => { if (o.isMesh && (o.material === m || o.material === TINTA)) o.castShadow = false; }); };
const golpeT = (k, txt, s, t0, o, w, n) => { if (s < t0 - 0.13) return; W3.X.cae(k, txt, s, t0, o); const N = n || 12; for (let i = 0; i < N; i++) { const a = i / N * 6.2832; W3.X.cae(k + 'o' + i, txt, s, t0, Object.assign({}, o, { px: o.px + w * Math.cos(a), py: o.py + w * Math.sin(a), d: o.d + 0.035, mat: TINTA })); } muda(k + txt, o.mat); };
const ondea = (z, k, f) => (z > 0 ? Math.exp(-z * k) * Math.sin(z * f) : 0), rd_ = (i, k) => W3.K.rd(i, k);
// caras del seis: dignidad, susto, enfado y alegría
const DIG = { abre: 0.86, cejaA: 0.6, bw: 0.075, bc: 0.008, mx: -0.4, my: 0.1 }, SUS = { abre: 1.25, pup: 0.62, cejaA: 1.8, cejaT: -0.5, bw: 0.05, bu: 0.022, bd: 0.04, bc: 0, rubor: 0.5 }, HAR = { abre: 0.62, cejaA: -0.2, cejaT: 0.35, bw: 0.07, bc: -0.022, rubor: 0.6 }, FEL = { abre: 1, cejaA: 1.2, bw: 0.115, bu: 0.01, bd: 0.055, bc: 0.052, bl: 0.5, rubor: 0.9 }, DEC = { abre: 0.8, cejaA: 0.2, cejaT: 0.6, bw: 0.06, bc: -0.004, rubor: 0.5 };
// el camino hasta la puerta SALIR, medido en metros desde ella; el seis va delante y los patitos detrás
const RUT = (() => { const T = W3.X.T, c = new T.CatmullRomCurve3([[-0.86, -1.34], [-0.84, -0.85], [-0.66, -0.3], [-0.25, 0], [0.24, -0.02], [0.51, -0.22], [0.78, -0.42], [1.05, -0.62], [1.32, -0.82], [1.59, -1.02], [2.13, -1.42], [2.9, -1.99], [4.2, -2.95], [6, -4.3]].map(p => new T.Vector3(p[0], 0, p[1])), false, 'centripetal'), L = c.getLength(), o = new T.Vector3(); c.arcLengthDivisions = 600; let l6 = 0; for (let i = 0; i <= 600; i++) { c.getPointAt(i / 600, o); if (o.x > -0.25 && o.z > -0.06 && !l6) l6 = L * i / 600; } return { l6, en: (l) => { c.getPointAt(Math.max(0, Math.min(1, l / L)), o); return [o.x, o.y, o.z]; } }; })();
const VEL = 1.0, LUG = (i, s) => RUT.l6 + (i ? 0.47 + 0.336 * (i - 1) : 0) - VEL * s;
const CAM0 = [[0, 1.3, 5.2], [0, 0.83, 0]], CAJ = [-0.32, 1.5, -1.5, -0.5];
// los nueve en fila, camino de la puerta (s puede ser negativo: vienen de antes). q: { cara, sin } para retocar
const FILA = (A, s, q) => { q = q || {}; const l0 = Math.max(0.0, LUG(0, s)), P = RUT.en(l0), pa = s * 13, fr = 1 - Math.min(1, Math.max(0, (l0 - 0.02) / 0.5)), ry = lerp(-0.55, -2.2, fr * fr), z = l0 > 0.02 ? 1 : 0; A.seis(une({ x: P[0], y: 0, z: P[2], ry, paso: pa, zanc: 0.9 * z, md: [-0.44, 0.24 + 0.02 * Math.sin(pa * 2), 0.14], mi: [0.4, 0.3 + 0.08 * Math.sin(pa), 0.18 * Math.sin(pa)] }, DIG, q.p || {})); const m = A.SEI.en([-0.45, 0.2, 0.16]); A.maleta(0, { x: m[0], y: m[1] + 0.02, z: m[2], ry: ry - 0.1, rz: 0.08 * Math.sin(pa) }); for (let i = 0; i < 8; i++) { const Q = RUT.en(LUG(i + 1, s)), f = pa * 1.25 + i * 1.3; A.patito(i, { x: Q[0], y: 0, z: Q[2], ry: -0.55, paso: f, zanc: 1, mx: -0.5 }); A.maleta(i + 1, { x: Q[0] - 0.13, y: 0.27 + 0.012 * Math.sin(f * 2), z: Q[2] + 0.13, ry: -0.5, rz: 0.12 * Math.sin(f) }); } };
const SALON = (A, t, o) => { o = o || {}; A.sala(o); A.puerta(une({ x: -0.88, y: 0, z: -1.86, esc: 0.93 }, o.pu || {})); A.aviso99({ x: 0.92, y: 2.12, z: -1.8, rz: 0.06 * Math.sin(t * 3), esc: 1 + 0.05 * Math.max(0, Math.sin(t * 9)) }); A.llueve(t, { n: 12, caja: CAJ }); A.monton(9, [1.5, 0, -1.4], 0.6); };
`;

// el montón: los nueve, de vuelta en su sitio, cada uno como ha caído. k: 0 la primera vez · 1 con flores en la cabeza
const MONTON = function (A, s, z, k, cara) {
  A.seis(une({ x: 0, y: 0, z: 0.3, ry: 0.06, despeina: 1, aplasta: 1 + 0.13 * ondea(z, 7, 26), lado: 0.05 * Math.sin(s * 2.4), mi: [0.44, 0.24, 0.16], md: [-0.44, 0.24, 0.16] }, cara)); if (k) { const p = A.SEI.en([-0.06, 1.13, 0.1]); A.flor(0, { x: p[0], y: p[1], z: p[2], rx: -0.5, rz: s, esc: 2 }); }
  [[-0.6, 0.12, 0.35, 0.2], [0.6, 0.1, -0.3, -0.24], [-0.92, -0.3, 0.5, -0.12], [0.95, -0.32, -0.5, 0.3], [-0.5, -0.55, 0.2, 0.1], [0.46, -0.6, -0.2, -0.16], [-1.15, -0.9, 0.4, 0.2], [1.12, -0.95, -0.4, -0.1]].forEach(([x, zz, ry, rz], i) => { const b = 0.06 * Math.abs(Math.sin(Math.max(0, z - 0.04 * i) * 14)) * Math.exp(-Math.max(0, z) * 6); A.patito(i, { x, y: b, z: zz, ry, lado: rz * 0.5, bolsa: { rz: rz * 0.8, y: -0.01, x: 0.01 }, mx: Math.sin(s * 5 + i), my: 0.3, aplasta: 1 + 0.12 * ondea(z - 0.03 * i, 8, 24) }); if (k && i < 3) { const p = A.PAT[i].en([0.04, 0.66, 0.06]); A.flor(i + 1, { x: p[0], y: p[1], z: p[2], rx: -0.6, esc: 1.5 }); } });
};
// el tirón: el Brazo se los lleva a todos por los aires, hacia arriba y a la derecha. P: sitios de partida · u: 0..1
const TIRON = function (P, u) { const v = u * u * (0.4 + 0.6 * u), H = [lerp(P[0][0] + 0.1, 1.5, v), lerp(0.7, 3.5, v), lerp(P[0][2] + 0.2, 0.5, v)]; return { H, en: (i) => { const w = Math.min(1, Math.max(0, u * 1.7 - 0.06 * i)), q = suave(w), k = i ? 1 : 0; return { x: lerp(P[i][0], H[0] + (k ? 0.17 * (i - 4.5) * 0.6 : 0), q), y: lerp(P[i][1], H[1] - (k ? 1.1 + 0.1 * (i % 3) : 1.45), q), z: lerp(P[i][2], H[2] + (k ? 0.12 * ((i % 3) - 1) : 0.1), q), rz: (i % 2 ? 1 : -1) * 0.9 * q * (0.4 + rd_(i, 5)) }; } }; };

// 0 · Gancho: 0,00 los nueve, en fila y con maletas, hacia la puerta SALIR, y globos cayendo del techo · 70.000 € POR UN GRUPO DEL MÓVIL · ¡ZAS!, el Brazo: TE HAN AÑADIDO AL GRUPO · por la ventana, con sábanas · ¡ZAS!, el doble de grande · «¿OTRA VEZ?» · MULTA: 70.000 €
const E0 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { l1, l2, tZ, tS1, tV, tZ2, tS2, tO, tN } = T0(e), D = e.fin - e.ini - 0.3 + X1; borra(120 * Math.max(pico(s, tZ + 0.12, 0.11), pico(s, tV, 0.05), pico(s, tO, 0.05)), 110 * pico(s, tZ2 + 0.13, 0.11));
  if (s < tV) {
    const z = s - tZ, ab = suave(tramo(s, tZ - 0.34, tZ - 0.08)); SALON(A, s, { pu: { puerta: 0.3 * ab, pomo: -0.8 * ab } }); const u = Math.min(1, Math.max(0, z / 0.36)), P0_ = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => RUT.en(LUG(i, Math.min(s, tZ)))), TT = TIRON(P0_, u);
    if (z < 0) FILA(A, s, { p: s > tZ - 0.42 ? { mi: mezcla([0.4, 0.3, 0.1], [0.34, 0.5, 0.42], ab), di: [0, 0.6, 0.8], my: 0.2 } : {} }); else { const q = TT.en(0); A.seis(une({ x: q.x, y: q.y, z: q.z, rz: q.rz, ry: -0.9 + 0.9 * u, despeina: u, mi: [0.4, 1.2, 0.1], md: [-0.4, 1.2, 0.1], di: [0.2, 1, 0], dd: [-0.2, 1, 0] }, SUS)); A.maleta(0, { x: TT.H[0] - 0.1, y: TT.H[1] - 0.12, z: TT.H[2] + 0.2, rz: 0.5 * u }); for (let i = 0; i < 8; i++) { const p = TT.en(i + 1); A.patito(i, { x: p.x, y: p.y, z: p.z, rz: p.rz, ry: -0.5, paso: s * 30 + i, zanc: 1.2, abre: 1.2 }); A.maleta(i + 1, { x: p.x - 0.12, y: p.y + 0.5, z: p.z + 0.1, rz: p.rz }); } }
    if (s > tZ - 0.16) { const b = Math.pow(tramo(s, tZ - 0.14, tZ), 2), H = z < 0 ? mezcla([0.7, 4.6, -0.2], [P0_[0][0] - 0.05, 0.72, P0_[0][2] + 0.34], b) : [TT.H[0] - 0.1, TT.H[1] + 0.02, TT.H[2] + 0.2]; A.elBrazo({ S: [1.7, 5.2, -0.7], H, codo: [1, 0.3, 0.1], di: [-0.35, -1, 0.1], pi: [-0.3, 0.1, 1], fi: z < -0.02 ? 0.1 : 0.92, Lb: 5.6, t: s, mece: 1.6 }); if (z > 0) F.humo(s, tZ, [P0_[0][0], 0.5, P0_[0][2] + 0.4], 0.4, 12); }
    camara(W, via(s, [[0, ...CAM0], [tZ - 0.02, [-0.04, 1.27, 4.85], [-0.04, 0.84, 0], 'r'], [tZ + 0.3, [0.1, 1.4, 5.1], [0.08, 0.95, 0], 'g'], [tV, [0.1, 1.4, 5.0], [0.08, 0.95, 0], 'r']]), sacude(s, [[l1, 0.03], [l2, 0.04], [tZ, 0.11]]));
    if (s < tZ + 0.02) { golpeT('a1', '70.000  €', s, l1, { px: 540, py: 1386, d: 1.42, alto: 156, max: 900, rz: 0.012, mat: AMAV[0] }, 13, 12); golpeT('a2', 'POR  UN  GRUPO  DEL  MÓVIL', s, l2, { px: 540, py: 1518, d: 1.4, alto: 82, max: 1000, rz: 0.012, mat: BLAV[0] }, 9, 12); }
    return;
  }
  if (s < tO) {   // ——— por la ventana
    const z = s - tZ2, up = z > 0 ? 5.4 * Math.pow(Math.min(1.3, z / 0.36), 2) : 0, ba = 0.72 * (s - tV), Y = (y) => y - ba + up; A.fachada(); A.sabanas({ A: [0, 3.24 + up, 0.1], L: 3.1, mece: z > 0 ? 0 : 0.7, t: s }); A.llueve(s, { n: 7, caja: [-0.75, 0.75, -0.25, -0.15], y1: 4.3, v: 1.6, esc: 0.8 });
    A.seis(une({ x: 0.1, y: Y(0.72), z: 0.36, ry: 0.25, lado: 0.1 * Math.sin(s * 9), mi: [0.04, 0.98, -0.12], di: [0, 1, 0], pi: [0, 0, 1], fi: 0.9, md: [-0.44, 0.2, 0.14], paso: s * 14, zanc: z > 0 ? 1.6 : 0.6, despeina: z > 0 ? 0.6 : 0.1 }, z > -0.06 ? SUS : { abre: 0.8, mx: -0.3, my: -0.7, cejaA: 0.8, bw: 0.06, bc: -0.01 })); { const m = A.SEI.en([-0.45, 0.2, 0.16]); A.maleta(0, { x: m[0], y: m[1], z: m[2], rz: 0.2 * Math.sin(s * 8) }); }
    for (let i = 0; i < 8; i++) { const k = i % 2 ? 1 : -1; A.patito(i, { x: k * 0.14, y: Y(1.82 + i * 0.25), z: 0.27, ry: -k * 0.5, esc: 0.64, lado: 0.12 * Math.sin(s * 9 + i), paso: s * 15 + i, zanc: 0.8, mx: -k * 0.4, my: -0.6, abre: z > -0.06 ? 1.25 : 1 }); if (i > 3) A.maleta(i + 1, { x: k * 0.27, y: Y(2.0 + i * 0.25), z: 0.34, esc: 0.7, rz: 0.2 * k }); }
    if (z > -0.2) { const b = suave(tramo(s, tZ2 - 0.18, tZ2 - 0.02)); A.elBrazo({ S: [0.35, 4.4 + up, -0.9], H: [0.06, lerp(4.0, 2.96, b) + up, lerp(-0.2, 0.3, b)], codo: [1, 0, 0.4], di: [-0.2, -1, 0], pi: [-0.2, 0, 1], fi: b > 0.9 ? 0.95 : 0.1, Lb: 2.3, uc: 0.7, t: s, mece: 1.4 }); }
    camara(W, via(s, [[tV, [0, 2.1, 5.7], [0, 1.95, 0]], [tZ2 - 0.02, [0, 1.9, 5.3], [0, 1.8, 0], 'r'], [tZ2 + 0.3, [0, 2.1, 5.6], [0, 2.15, 0], 'g'], [tO, [0, 2.1, 5.5], [0, 2.15, 0], 'r']]), sacude(s, [[tZ2, 0.12]])); return;
  }
  // ——— de vuelta
  const z = s - tO, zn = s - tN; SALON(A, s, {}); MONTON(A, s, z, 0, zn < 0.02 ? une({}, HAR, { mx: 0, my: 0, bw: 0.05, bu: 0.016, bd: 0.02 + 0.014 * Math.sin(s * 24), bc: 0, cejaT: 0.2 }) : une({}, SUS, { my: zn < 0.5 ? -0.75 : 0, mx: zn < 0.5 ? 0 : 0.4 * Math.sin(s * 5) }));
  camara(W, via(s, [[tO, [0, 1.15, 4.2], [0, 0.7, 0.2]], [tN - 0.02, [0, 1.12, 3.85], [0, 0.68, 0.2], 'r'], [tN + 0.13, [0, 1.14, 4.05], [0, 0.64, 0.2], 'g'], [D + 0.1, [0, 1.08, 3.55], [0, 0.62, 0.2], 'r']]), sacude(s, [[tO, 0.05], [tN, 0.09]]));
  golpeT('n1', 'MULTA', s, tN - 0.0, { px: 540, py: 1322, d: 1.42, alto: 104, max: 800, rz: 0.012, mat: BLAN[0] }, 10, 12); golpeT('n2', '70.000  €', s, tN + 0.06, { px: 540, py: 1470, d: 1.4, alto: 172, max: 960, rz: 0.012, mat: ROJV[0] }, 13, 12);
};

// 1 · Avisó por correo: una carta que se hace avión y aterriza en la mesa del jefe, que le planta encima la taza · días después, los nueve disfrazados de macetas, de puntillas… casi · ¡ZAS! TE HAN AÑADIDO AL GRUPO, de lado a lado · a un patito se le cae la bolsa: «¡SON DATOS PERSONALES!»
const E1 = function (t, s, e, W, X, F, K, Q, C, A) {
  if (s < X1) { E0(t, ESC[1].ini - ESC[0].ini + s, ESC[0], W, X, F, K, Q, C, A); return; }
  const { t0, tF, tC, tL, tT, tM, tZ, tS, tP } = T1(e), D = e.fin - e.ini - 0.3 + X2; borra(100 * Math.max(pico(s, t0, 0.05), pico(s, tC, 0.05), pico(s, tM, 0.05), pico(s, tZ + 0.12, 0.11), pico(s, tP, 0.05)), 0);
  if (s < tC) {   // ——— la carta
    const z = s - tF, pl = suave(tramo(s, tF - 0.02, tF + 0.12)), vu = tramo(s, tF + 0.1, tC + 0.06), y0 = lerp(1.5, 1.79, rebote(tramo(s, t0 - 0.06, t0 + 0.2))); A.sala(); A.llueve(s, { n: 8, caja: [-1.5, 1.5, -1.7, -1.1] }); if (z < 0.12) A.carta({ x: 0, y: y0, z: 0.26, rz: 0.025 * Math.sin(s * 3), pliega: pl, esc: 1.3 }); else A.avion({ x: lerp(-0.1, 1.7, vu), y: 1.72 + 0.7 * vu, z: 0.35 + 0.3 * vu, ry: 1.35, rx: -0.3, rz: 0.2 }); const la = suave(tramo(s, tF + 0.04, tF + 0.2));
    A.seis(une({ x: 0, y: 0, z: 0, lado: 0.04 * Math.sin(s * 3) - 0.14 * la, aplasta: 1 + 0.05 * Math.sin(s * 5) }, z < 0 ? une({}, DIG, { mx: 0, my: 0.1, bc: 0.02 }) : une({}, FEL, { mx: 0.9, my: 0.5 }), { mi: mezcla([0.5, y0 - 0.46, 0.26], [0.72, 1.3, 0.3], la), md: mezcla([-0.5, y0 - 0.46, 0.26], [-0.46, 0.4, 0.2], la), mundo: 1, di: [-0.1, 1, 0], dd: mezcla([0.1, 1, 0], [-0.2, -1, 0], la), pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.5, fd: 0.5 }));
    camara(W, via(s, [[t0, [0, 1.5, 4.3], [0, 1.36, 0.15]], [tF, [0, 1.48, 4.0], [0, 1.35, 0.15], 'r'], [tC, [0.2, 1.5, 4.0], [0.16, 1.38, 0.15], 'r']])); return;
  }
  if (s < tM) {   // ——— la mesa del jefe: ni caso
    const zl = s - tL, zt = s - tT, u = tramo(s, tC - 0.02, tL), pt = Math.pow(tramo(s, tT - 0.18, tT), 2), des = zl > 0 ? 0.12 * (1 - Math.exp(-zl * 9)) : 0; A.sala(); A.llueve(s, { n: 8, caja: [-1.5, 1.5, -1.7, -1.2] }); A.mesaJ(); const ap = zt > 0 ? 0.35 : 1, g_ = A.avion({ x: lerp(-1.7, -0.56, u) + des, y: lerp(1.95, 0.87, u * u) + 0.03 * ondea(zl, 9, 30), z: 0.3, ry: 1.1, rx: lerp(0.35, 0, u), rz: 0.1 * Math.sin(s * 14) * (1 - u) }); g_.scale.y = ap; if (zl > 0) F.humo(s, tL, [-0.2, 0.78, 0.5], 0.14, 6);
    const MU = zt < 0 ? mezcla([0.16 + 0.02 * Math.sin(s * 5), 1.13 + 0.02 * Math.sin(s * 7), 0.2], [-0.34, 0.835, 0.33], suave(tramo(s, tT - 0.34, tT - 0.12)) * 0.6 + 0.4 * pt) : [-0.34, 0.835 - 0.02 * (1 - Math.exp(-zt * 20)), 0.33]; A.taza({ x: MU[0], y: MU[1], z: MU[2], ry: -0.56, rz: zt < 0 ? 0.12 * Math.sin(s * 5) * (1 - pt) : 0 }); A.elBrazo({ S: [1.5, 4.4, -1.0], H: [MU[0] + 0.38, MU[1] + 0.17, MU[2] - 0.02], codo: [1, 0, 0.1], di: [-0.95, -0.2, 0.12], pi: [0, 0.1, 1], fi: [0.35, 0.72, 0.72, 0.72], Lb: 4.4, t: s, mece: 0.7, uc: 0.86 }); if (zt > 0) { F.humo(s, tT, [-0.34, 0.8, 0.5], 0.2, 8); }
    camara(W, via(s, [[tC, [0.0, 2.35, 3.9], [0.02, 1.12, 0]], [tT - 0.02, [0.02, 2.2, 3.4], [0.02, 1.02, 0], 'r'], [tT + 0.12, [0.0, 2.25, 3.6], [0.0, 1.0, 0], 'g'], [tM, [0.0, 2.22, 3.45], [0.0, 1.0, 0], 'r']]), sacude(s, [[tT, 0.05]])); return;
  }
  if (s < tP) {
    const z = s - tZ, zc = s - tZ - 0.36, l = (i, q) => 0.12 + 0.62 * Math.max(0, tZ - 0.1 - q) + (i ? 0.44 + 0.318 * (i - 1) : 0), P0_ = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => RUT.en(l(i, Math.min(s, tZ)))); SALON(A, s, {});
    if (zc > 0) { MONTON(A, s, zc, 1, une({}, HAR, { mx: 0, my: 0.1, abre: 0.5 })); camara(W, via(s, [[tZ + 0.36, [0, 1.15, 4.3], [0, 0.66, 0.2]], [tP, [0, 1.12, 3.95], [0, 0.64, 0.2], 'r']]), sacude(s, [[tZ + 0.4, 0.05]])); return; }
    const u = Math.max(0, z / 0.36), TT = TIRON(P0_, u), al = z < 0 && s > tZ - 0.5 ? 1 : 0; for (let i = 0; i < 9; i++) { const f = s * 8 + i * 1.7, q = z < 0 ? { x: P0_[i][0], y: 0.02 * Math.max(0, Math.sin(f)), z: P0_[i][2], rz: 0 } : TT.en(i); A.maceta(i, { x: q.x, y: q.y, z: q.z, rz: q.rz, ry: i ? -0.45 : -0.75, paso: f, zanc: z < 0 ? 0.8 : 1.4, mx: al ? 0.8 * Math.sin(s * 16 + i) : -0.7, my: 0.2, abre: z > 0 ? 1.3 : 1 }); }
    if (s > tZ - 0.16) { const b = Math.pow(tramo(s, tZ - 0.14, tZ), 2), H = z < 0 ? mezcla([0.7, 4.6, -0.2], [P0_[0][0] - 0.02, 1.12, P0_[0][2] + 0.2], b) : [TT.H[0], TT.H[1] + 0.1, TT.H[2] + 0.1]; A.elBrazo({ S: [1.7, 5.2, -0.7], H, codo: [1, 0.3, 0.1], di: [-0.35, -1, 0.1], pi: [-0.3, 0.1, 1], fi: z < -0.02 ? 0.1 : 0.92, Lb: 5.6, t: s, mece: 1.6 }); if (z > 0) A.confeti(s, tZ, [P0_[1][0], 0.6, P0_[1][2] + 0.4], 40); }
    camara(W, via(s, [[tM, [0.02, 1.05, 3.75], [0.0, 0.64, -0.1]], [tZ - 0.02, [-0.14, 1.0, 3.3], [-0.14, 0.62, -0.3], 'r'], [tZ + 0.36, [0.1, 1.2, 4.3], [0.08, 0.72, 0], 'g']]), sacude(s, [[tZ, 0.12]])); return;
  }
  // ——— ¡son datos personales!
  const z = s - tP, ca = Math.min(1, z / 0.24), ta = rebote(tramo(s, tP + 0.05, tP + 0.24)), tb = 0.01 * Math.sin(s * 60); A.sala(); A.patito(3, { x: 0 + tb, y: 0, z: 0.45, bolsa: { x: 0.42 * ca, y: 0.1 * Math.sin(PI * ca) - 0.3 * ca * ca, z: 0.12 * ca, rz: -1.7 * ca, rx: 0.3 * ca }, tapa: ta, lado: 0.06 * Math.sin(s * 22) * Math.exp(-z * 3) }); [[-0.42, 0.25, 0.5, 0], [0.5, 0.05, -0.6, 1], [-0.68, -0.35, 0.4, 2], [0.78, -0.4, -0.4, 4]].forEach(([x, zz, ry, i]) => A.patito(i, { x, y: 0.03 * Math.abs(Math.sin(s * 12 + i)), z: zz, ry, mx: Math.sign(-x) * 0.9, my: -0.3, abre: 1.25 }));
  A.seis(une({ x: 0, y: 0, z: -0.42, lado: 0.03 * Math.sin(s * 9), mi: [0.46, 0.5, 0.5], md: [-0.46, 0.5, 0.5], di: [-0.5, 0.6, 0.5], dd: [0.5, 0.6, 0.5], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.05, fd: 0.05 }, SUS, { my: -0.6, bw: 0.07, bd: 0.05 })); camara(W, via(s, [[tP, [0, 1.12, 3.4], [0, 0.88, 0]], [D + 0.1, [0, 1.06, 3.0], [0, 0.86, 0], 'r']]), sacude(s, [[tP + 0.24, 0.02]]));
};

// 2 · La ventanilla: PROTECCIÓN DE DATOS · ¡PUM!, NO · el seis respira y se pone otra vez al final de la cola · el sello se pone las gafas, relee, se da la vuelta… · ¡PUM!, SÍ
const E2 = function (t, s, e, W, X, F, K, Q, C, A) {
  if (s < X2) { E1(t, ESC[2].ini - ESC[1].ini + s, ESC[1], W, X, F, K, Q, C, A); return; }
  const { t0, tE, tJ, tN, tI, tG, tV, tS } = T2(e), D = e.fin - e.ini - 0.3 + X3; borra(100 * Math.max(pico(s, t0, 0.05), pico(s, tJ, 0.05), pico(s, tI, 0.05), pico(s, tG, 0.05)), 0); A.ventanilla();
  if (s >= tI && s < tG) {   // ——— insistió
    const u = suave(tramo(s, tI - 0.02, tI + 0.3)), re = Math.sin(PI2 / 2 * tramo(s, tI + 0.2, tG)); A.poste({ x: 1.72, y: 0, z: 0.35, ry: 0.12 }); A.seis(une({ x: lerp(3.0, 2.28, u), y: 0, z: 0.5, ry: -0.35, paso: s * 13, zanc: 1 - u, aplasta: 1 + 0.1 * re, lado: 0.03 * Math.sin(s * 3) }, DEC, { mx: -0.5, my: 0.1, cejaA: 0.4 + 0.8 * re })); for (let i = 0; i < 8; i++) A.patito(i, { x: lerp(3.4, 2.72, u) + i * 0.27, y: 0, z: 0.42 - 0.1 * i, ry: -0.4, paso: s * 15 + i, zanc: 1 - u, mx: -0.5 });
    camara(W, via(s, [[tI, [2.3, 1.4, 4.9], [2.3, 1.12, 0.2]], [tG, [2.25, 1.34, 4.3], [2.25, 1.06, 0.2], 'r']])); return;
  }
  const seg = s >= tG, tt = seg ? tS : tN, z = s - tt, ent = suave(tramo(s, tE - 0.3, tE)), sa = suave(tramo(s, tt - 0.3, tt - 0.08)), ba = Math.pow(tramo(s, tt - 0.09, tt), 2), vu = suave(tramo(s, tt + 0.16, tt + 0.4)), k = seg ? (s > tS ? 2 : 1) : s > tN ? 1 : 0, IDL = [0.46, A.YR, 0.14], ARR = [-0.12, A.YR + 0.46, 0.7], TOC = [-0.3, A.YR + 0.4, 0.16], P = z < 0 ? mezcla(mezcla(IDL, ARR, sa), TOC, ba) : mezcla(TOC, IDL, vu), rx = z < 0 ? lerp(0.5 * sa, 1.36, ba) : lerp(1.36, 0, vu), ga = seg ? rebote(tramo(s, tG + 0.04, tG + 0.26)) : 0, lee = seg && s > tG + 0.24 && s < tV - 0.05, gi = seg ? suave(tramo(s, tV - 0.02, tV + 0.24)) : 0;
  A.reclama({ x: lerp(-1.6, -0.3, seg ? 1 : ent), y: A.YR + (1 - (seg ? 1 : ent)) * -0.4, z: 0.12, rx: -0.2, k, esc: 1 + 0.03 * ondea(z, 8, 30) }); if (z > 0) F.golpe(0, s, tt, [-0.3, A.YR + 0.5, 0.32], 0.14);
  const bot = !seg && z < -0.4 ? 0.09 * (pico(s, tE + 0.5, 0.1) + pico(s, tE + 0.74, 0.1) + pico(s, tE + 1.42, 0.1)) : 0; A.selloV(une({ x: P[0], y: P[1] + bot + 0.05 * Math.sin(PI2 / 2 * gi), z: P[2], rx, esc: 0.98, gafas: ga, gira: gi, aplasta: 1 + 0.1 * ondea(z - 0.4, 7, 24) }, !seg ? { abre: 0.45, mx: -0.7, my: -0.3, bc: -0.012, cejaA: 0 } : lee ? { abre: 1.05, mx: -0.75 + 0.35 * Math.sin((s - tG) * 15), my: -0.35 - 0.3 * tramo(s, tG + 0.24, tV), cejaA: 0.9 + 0.7 * tramo(s, tV - 0.4, tV), bw: 0.03, bd: 0.012 } : { abre: 1.15, mx: s > tS ? -0.5 : 0, my: s > tS ? 0 : -0.2, cejaA: 1.5, bw: 0.045, bc: 0.012, pup: 0.8 }));
  const imp_ = !seg && z < -0.4 ? 0.05 * (pico(s, tE + 0.5, 0.12) + pico(s, tE + 0.78, 0.12) + pico(s, tE + 1.5, 0.12)) : 0; void imp_; const ale = seg && z > 0.04 ? 1 : 0, sal = ale ? 0.1 * Math.abs(Math.sin(z * 11)) : 0; A.seis(une({ x: -0.72, y: sal, z: 0.8, ry: 0.42, lado: 0.03 * Math.sin(s * 3) }, ale ? une({}, FEL, { mx: 0.1, my: 0.1 }) : !seg && z > 0.03 ? une({}, SUS, { mx: 0.4, my: 0.3, bc: -0.014 }) : une({}, DIG, { mx: 0.55, my: 0.75, cejaA: seg ? 1.2 : 0.6 }), ale ? { mi: [0.46, 0.95, 0.1], md: [-0.46, 0.95, 0.1], di: [0.2, 1, 0], dd: [-0.2, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.9, fd: 0.9 } : {})); for (let i = 0; i < 8; i++) A.patito(i, { x: -0.24 + i * 0.205, y: ale ? 0.08 * Math.abs(Math.sin(z * 12 + i)) : 0.05 * Math.max(0, Math.sin(s * 5 - i * 0.8)) * (seg ? 0 : 1), z: 0.98 - 0.03 * i, ry: 0.05, mx: -0.3, my: 0.7, abre: ale ? 1.25 : 1, lado: 0.03 * Math.sin(s * 4 + i) });
  camara(W, via(s, [[t0, [0.1, 1.75, 5.5], [0, 1.66, 0]], [tJ - 0.001, [0.02, 1.72, 4.95], [0, 1.6, 0], 'r'], [tJ, [0.03, 1.66, 3.2], [0.02, 1.46, 0.1], 'r'], [tN - 0.03, [0.03, 1.65, 3.02], [0.02, 1.45, 0.1], 'r'], [tN + 0.12, [0.02, 1.68, 3.3], [0.02, 1.46, 0.1], 'g'], [tI, [0.02, 1.68, 3.24], [0.02, 1.46, 0.1], 'r'], [tG - 0.001, [0.02, 1.68, 3.24], [0.02, 1.46, 0.1], 'r'], [tG, [0.03, 1.66, 3.2], [0.02, 1.46, 0.1], 'r'], [tS - 0.03, [0.03, 1.64, 2.92], [0.02, 1.45, 0.1], 'r'], [tS + 0.1, [0.02, 1.68, 3.05], [0.02, 1.44, 0.1], 'g'], [tS + 0.42, [0, 1.75, 5.2], [0, 1.6, 0], 's'], [D + 0.1, [0, 1.74, 5.0], [0, 1.6, 0], 'r']]), sacude(s, [[tN, 0.1], [tS, 0.11]]));
};

// 3 · La multa: un papel que se desenrolla desde el techo, 70.000 € · el Brazo levanta la mano · ¡chac!, −20 % · ¡chac!, −20 % · 42.000 € · y se sacude la manga, a ver si cae algo suelto
const E3 = function (t, s, e, W, X, F, K, Q, C, A) {
  if (s < X3) { E2(t, ESC[3].ini - ESC[2].ini + s, ESC[2], W, X, F, K, Q, C, A); return; }
  const { t0, tR, tK1, tK2, tC, tB } = T3(e), D = e.fin - e.ini - 0.3 + X4; borra(100 * pico(s, t0, 0.05), 0); A.sala(); A.llueve(s, { n: 7, caja: [-1.6, 1.6, -1.7, -1.3] }); const la = tramo(s, t0 - 0.02, t0 + 0.5), z1 = s - tK1, z2 = s - tK2, MX = -0.16; A.multa({ x: MX, y: 0, z: -0.35, n: z2 > 0.12 ? 1 : 0, largo: 1 - Math.pow(1 - la, 2.4), caen: [z1, z2], ry: 0.05 });
  { const f = (tk) => Math.max(0, 1 - Math.abs(s - tk) / 0.09), en1 = suave(tramo(s, tK1 - 0.34, tK1 - 0.08)), sal = suave(tramo(s, tK2 + 0.12, tK2 + 0.36)), y = lerp(A.YC1, A.YC2, suave(tramo(s, tK1 + 0.1, tK2 - 0.08))), x = lerp(-1.9, MX - 0.5, en1) - 1.4 * sal + 0.3 * Math.max(f(tK1), f(tK2)); if (en1 > 0 && sal < 1) A.tijeras({ x, y, z: -0.16, ry: PI2 / 2, abre: 1 - Math.max(f(tK1), f(tK2)), esc: 1.1, rz: -0.04 }); if (z1 > 0) F.chispas(s, tK1, [MX + 0.1, A.YC1, 0.1], 0.3, 10); if (z2 > 0) F.chispas(s, tK2, [MX + 0.1, A.YC2, 0.1], 0.36, 12); }
  // el Brazo: «fui yo» con la mano en alto; luego busca suelto
  const su = suave(tramo(s, t0 + 0.12, tR + 0.12)), bu = suave(tramo(s, tB - 0.1, tB + 0.16)), sh = s > tB + 0.1 ? 1 : 0, tem = 0.05 * Math.sin(s * 40) * sh; const H = mezcla(mezcla([1.5, 0.5, 0.5], [0.74, 1.62 + 0.012 * Math.sin(s * 5), 0.45], su), [0.5 + tem, 1.72 + 0.4 * tem, 0.75], bu); A.elBrazo({ S: [2.3, 4.4, -0.8], H, codo: mezcla([0.3, -1, 0], [1, 0.4, 0], bu), di: mezcla([-0.05, 1, 0.1], [-0.1 + 2 * tem, -1, 0.15], bu), pi: [0, 0, 1], fi: lerp(0.04, 0.2, bu), Lb: lerp(5.6, 4.4, bu), t: s, mece: 0.8 + 1.2 * sh, uc: 0.84 });
  if (s > tB + 0.12) [0, 1, 2, 3].forEach(i => { const q = s - tB - 0.14 - 0.12 * i; if (q < 0) return; const x0 = 0.46 + 0.1 * (rd_(i, 2) - 0.5), y = 1.46 - 3.4 * q * q, su_ = 0.04; A.suelto(i, { x: x0 + (rd_(i, 3) - 0.6) * 0.7 * q, y: Math.max(su_, y), z: 0.95 + 0.2 * q, rx: y > su_ ? q * 9 : -PI2 / 4, rz: q * 5, esc: 1.35 }); });
  camara(W, via(s, [[t0, [0, 1.72, 4.5], [0, 1.66, 0]], [tK1 - 0.03, [0, 1.7, 4.2], [0, 1.69, 0], 'r'], [tK2 - 0.03, [0, 1.7, 4.1], [0, 1.7, 0], 'r'], [tK2 + 0.12, [0, 1.72, 4.3], [0, 1.68, 0], 'g'], [D + 0.1, [0, 1.72, 4.05], [0, 1.7, 0], 'r']]), sacude(s, [[t0 + 0.5, 0.04], [tK1, 0.03], [tK2, 0.06]]));
  golpeT('m1', '42.000  €', s, tC, { px: 540, py: 1452, d: 1.42, alto: 168, max: 940, rz: 0.012, mat: AMAR[0] }, 13, 12);
};

// 4 · La puerta, de portero: el Brazo empuja al seis y ella tiende el cordón: porque sí, no · el tablero para la captura · y el Brazo, después de la multa, recoge
const E4 = function (t, s, e, W, X, F, K, Q, C, A) {
  if (s < X4) { E3(t, ESC[4].ini - ESC[3].ini + s, ESC[3], W, X, F, K, Q, C, A); return; }
  const { t0, tG, tR, tN, tB, m1, m2, m3, tX } = T4(e); borra(100 * Math.max(pico(s, t0, 0.05), pico(s, tB, 0.05)), 0);
  if (s >= tX) { E5s(t, s, W, X, F, K, Q, C, A, tX); return; }
  if (s < tB) {
    const go = rebote(tramo(s, tG - 0.1, tG + 0.16)), ti = suave(tramo(s, tR - 0.04, tR + 0.24)), em = 0.13 * Math.max(0, Math.sin((s - tR) * 8.5)) * (s > tR ? 1 : 0), sac = s > tR ? 0.06 * Math.sin(s * 13) : 0; A.sala(); A.llueve(s, { n: 6, caja: [-1.6, 1.6, -1.8, -1.6] }); A.puerta({ x: 0.3, y: 0, z: -0.9, cara: rebote(tramo(s, t0, t0 + 0.16)), gorra: go, sinNeon: 0, mx: -0.6 + sac * 3, my: -0.5, abre: s > tR ? 0.7 : 0.95, cejaT: s > tR ? 0.6 : 0.1, cejaA: s > tR ? 0 : 0.8, bw: 0.09, bc: -0.024, bx: sac * 0.3 }); A.cordon({ x: 0.3, y: 0, z: -0.25, tiende: ti, mece: 0.3 * ondea(s - tR - 0.24, 4, 20) - em });
    const SX = -0.42 + em * 0.8; A.seis(une({ x: SX, y: 0, z: 0.25, ry: 0.55, lado: -0.1 - em * 0.7, paso: s * 12, zanc: s > tR ? 0.5 : 0.1, mi: [0.44, 0.5, 0.35], md: [-0.44, 0.3, 0.2], di: [0.3, 0.8, 0.4], pi: [0.6, 0, 0.6], fi: 0.05 }, s < tR ? une({}, DIG, { mx: 0.5, my: 0.6 }) : une({}, SUS, { mx: 0.3, my: 0.2, bc: -0.012 }))); [[-0.95, 0.05, 0], [-1.2, -0.3, 1], [-0.75, -0.45, 2]].forEach(([x, zz, i]) => A.patito(i, { x: x + em * 0.4, y: 0, z: zz, ry: 0.6, mx: 0.5, my: 0.3, lado: 0.05 * Math.sin(s * 9 + i) })); A.elBrazo({ S: [-1.9, 4.8, -0.6], H: [SX - 0.62 - 0.05 * (1 - em * 7), 0.98, 0.42], codo: [-1, -0.4, 0], di: [1, 0.12, 0], pi: [0.1, -0.2, -1], fi: 0.12, Lb: 5.0, t: s, mece: 0.8, uc: 0.86 });
    camara(W, via(s, [[t0, [0, 1.52, 4.6], [0, 1.36, -0.4]], [tR, [0.02, 1.5, 4.2], [0.02, 1.4, -0.4], 'r'], [tB, [0.04, 1.48, 3.8], [0.04, 1.45, -0.4], 'r']]), sacude(s, [[tG, 0.02], [tR, 0.02]])); return;
  }
  // ——— el tablero: tres segundos largos, quieto y limpio
  const ca = Math.pow(tramo(s, tB - 0.12, tB), 2), zb = s - tB, mar = s >= m3 ? 3 : s >= m2 ? 2 : s >= m1 ? 1 : 0; A.sala(); A.puerta({ x: 0, y: 0, z: -1.0, cara: 1, gorra: 1, sinNeon: 1, mx: 0.3 * Math.sin(s * 1.6), my: mar ? -0.8 : 0, abre: 0.85, cejaT: 0.2, cejaA: 0.7 + 0.5 * pico(s, m1, 0.2) + 0.5 * pico(s, m2, 0.2), bw: 0.09, bc: 0.01 }); A.tablero({ x: 0, y: lerp(2.6, 0.745, ca) + 0.02 * ondea(zb, 8, 26), z: -0.68, rz: 0.012 * ondea(zb, 5, 16), ren: s < tB + 0.1 ? 1 : s < tB + 0.2 ? 2 : 3, marca: mar, esc: 0.96 }); camara(W, via(s, [[tB, [0, 1.0, 2.1], [0, 0.85, -1.0]], [tX, [0, 0.99, 2.02], [0, 0.85, -1.0], 'r']]), sacude(s, [[tB, 0.05], [m3, 0.02]]));
};
// la salida del Brazo: deja la corbata en la mesa, coge su maleta y sube de puntillas
const E5s = function (t, s, W, X, F, K, Q, C, A, tX) {
  const z = s - tX; borra(100 * pico(z, 0, 0.05), 0); A.sala(); A.llueve(s, { n: 5, caja: [-1.6, 1.6, -1.7, -1.3] }); A.mesaJ(); A.taza({ x: -0.74, y: 0.95, z: 0.0, ry: 0.2 }); const de = suave(tramo(z, 0.02, 0.3)), co = suave(tramo(z, 0.4, 0.62)), sb = tramo(z, 0.78, 2.0), esc_ = sb * 6, y1 = 1.9 * (Math.floor(esc_) + suave(Math.min(1, (esc_ - Math.floor(esc_)) * 1.6))) / 6;
  A.corbata({ x: -0.06, y: lerp(1.5, 0.79, de), z: 0.34, rx: lerp(0, -PI2 / 4 + 0.03, de), rz: lerp(0, 0.5, de) }); const Hh = z < 0.34 ? [0.02, lerp(1.62, 0.98, de), 0.4] : mezcla([0.02, 0.98, 0.4], [0.62, 1.32, 0.45], co), H = [Hh[0] - 0.02 * Math.sin(z * 20) * (sb > 0 ? 1 : 0), Hh[1] + y1, Hh[2]]; A.elBrazo({ S: [1.0, 5.2, -0.5], H, codo: [1, 0.2, 0], di: mezcla([-0.5, -0.8, 0.2], [0, -1, 0.1], co), pi: [0, 0.2, 1], fi: z > 0.6 ? 0.95 : z < 0.3 ? 0.7 : 0.15, Lb: 4.5 - 0.6 * y1, corbata: 0, t: s }); A.maleta(9, z > 0.6 ? { x: H[0], y: H[1] - 0.1, z: H[2] + 0.02, rz: 0.08 * Math.sin(z * 9), esc: 1.1 } : { x: 0.62, y: 1.21, z: 0.45, esc: 1.1 });
  camara(W, via(z, [[0, [0, 2.0, 4.3], [0, 1.2, 0]], [2.2, [0, 2.0, 4.0], [0, 1.26, 0], 'r']]));
};

// 5 · El Brazo ha salido del grupo · «mándalo al grupo del trabajo… no, a ese no» · ¡GRUPO 2 · SIN JEFE!: bolsas fuera, confeti y baile · del techo, despacito, la punta de una corbata: «¿SE PUEDE?» · se miran, cogen las maletas y echan a andar hacia la puerta: es el fotograma 0
const E5 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { D, t0, tN, tA, tD, f, tY, tQ, tG, tM } = T5(e); if (s < X5) { E4(t, ESC[5].ini - ESC[4].ini + s, ESC[4], W, X, F, K, Q, C, A); return; }
  if (s >= tM) { const a = s - D; E0(a, a, ESC[0], W, X, F, K, Q, C, A); camara(W, CAM0, [0, 0]); borra(100 * pico(s, tM, 0.05), 0); return; }
  borra(100 * pico(s, t0, 0.05), 0); const zd = s - tD, fi = zd > 0 && s < tY + 0.2 ? 1 : 0, zy = s - tY - 0.25, qu = zy > 0, no = s > tN && s < tA + 0.05, cae = tramo(s, tA, tA + 0.42), q = qu ? tY + 0.25 : s, bt = zd > 0 ? (q - tD) * 7.4 : 0, bo_ = zd > 0 ? Math.abs(Math.sin(bt)) : 0; A.sala({ fiesta: zd > 0 ? 1 : 0 }); A.puerta({ x: -0.88, y: 0, z: -1.86, esc: 0.93 }); if (zd <= 0) { A.aviso99({ x: 0.92, y: 1.95, z: -1.8 }); A.llueve(s, { n: 9, caja: [-0.3, 1.5, -1.7, -1.1] }); }
  if (cae < 1) A.letrero1({ x: 0.0 + 0.3 * cae, y: 2.05 - 3.2 * cae * cae, z: -0.7, rz: 0.02 * Math.sin(s * 3) - 1.5 * cae, tacha: s > tN + 0.14 ? rebote(tramo(s, tN + 0.14, tN + 0.32)) : 0 }); if (zd > -0.12) A.pancarta({ x: 0, y: lerp(3.4, 1.98, rebote(tramo(s, tD - 0.12, tD + 0.14))), z: -0.75, t: q }); if (zd > 0) { A.banderines(); A.bola({ x: 0.0, y: 2.95, z: -1.3, t: q }); A.luces(q, Math.min(1, zd * 4)); A.confeti(Math.min(s, tY + 0.9), tD, [0, 1.3, 0.1], 150); }
  const mir = s > tG - 0.16, bol = s > tG + 0.06, da = zd > 0 && !qu; A.seis(une({ x: 0.02, y: da ? 0.07 * bo_ : 0, z: 0.15, ry: da ? 0.35 * Math.sin(bt * 0.5) : 0, lado: da ? 0.14 * Math.sin(bt) : 0, aplasta: da ? 1 + 0.07 * Math.cos(bt * 2) : 1, despeina: 0 }, zd < 0 ? (no ? une({}, SUS, { mx: 0, my: 0.1, bw: 0.05, bc: 0.004 }) : une({}, FEL, { mx: 0.5, my: 0.6, bd: 0.02, bw: 0.08 })) : !qu ? une({}, FEL, { feliz: Math.sin(bt * 0.5) > 0.3 ? 1 : 0 }) : mir ? une({}, HAR, { mx: -0.8 * Math.sign(Math.sin((s - tG) * 9 + 1)), my: 0, abre: 0.6 }) : une({}, SUS, { my: 1, mx: 0.4 }), da ? { mi: [0.46, 0.8 + 0.16 * Math.sin(bt), 0.12], md: [-0.46, 0.8 - 0.16 * Math.sin(bt), 0.12], di: [0.2, 1, 0], dd: [-0.2, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.05, fd: 0.05 } : zd < 0 ? { mi: [0.52, 0.86, 0.24], di: [0, 1, 0.2], pi: [0.4, 0, 1], fi: 0.7 } : {}));
  if (zd < 0.02) { const m = A.SEI.en([0.54, 1.0, 0.26]); A.avion({ x: m[0], y: m[1], z: m[2], ry: 0.9, rx: -0.35, esc: 0.72 }); }
  const PS = [[-0.6, 0.3], [0.62, 0.3], [-0.9, -0.1], [0.92, -0.1], [-0.52, -0.42], [0.55, -0.42], [-1.05, -0.7], [1.06, -0.7]]; PS.forEach(([x, zz], i) => { const k = i % 2 ? 1 : -1, b = bt + i * 0.8, vu = Math.max(0, zd - 0.03 * i), sj = no ? 0.55 * Math.sin((s - tN) * 26 + i * 0.4) : 0; A.patito(i, { x: x - (no ? 0.06 * k : 0), y: da ? 0.09 * Math.abs(Math.sin(b)) : no ? 0.03 * Math.abs(Math.sin((s - tN) * 13)) : 0, z: zz, ry: -k * 0.35 + sj + (da ? 0.5 * Math.sin(b * 0.5) : 0), lado: da ? 0.2 * Math.sin(b) : 0, bolsa: bol ? { y: 0.5 * (1 - rebote(tramo(s, tG + 0.06 + 0.02 * i, tG + 0.24 + 0.02 * i))) } : zd > 0 ? (vu < 0.5 ? { x: k * 0.9 * vu, y: 2.6 * vu - 1.2 * vu * vu, rz: k * 7 * vu } : 0) : 1, gorro: zd > 0 && !bol ? rebote(tramo(s, tD + 0.06, tD + 0.24)) : 0, ala: da ? 1.2 + 0.6 * Math.sin(b * 2) : 0.25, mx: mir ? -k * 0.9 : 0.3, my: qu && !mir ? 1 : 0.2, incl: qu && !mir ? -0.22 : 0 }); if (bol) A.maleta(i + 1, { x: x - k * 0.17, y: 0.28, z: zz + 0.12 }); }); if (bol) A.maleta(0, { x: -0.44, y: 0.36, z: 0.32 });
  if (s > tY) A.corbata({ x: 0.46, y: lerp(4.9, 3.72, suave(tramo(s, tY, tY + 0.8))) + 0.02 * Math.sin(s * 3), z: 0.3, rz: 0.05 * Math.sin(s * 2.4), esc: 1.75 });
  camara(W, via(s, [[t0, [0, 1.5, 4.7], [0, 1.24, 0]], [tN, [0, 1.46, 4.4], [0, 1.22, 0], 'r'], [tD - 0.03, [0, 1.46, 4.3], [0, 1.24, 0], 'r'], [tD + 0.12, [0, 1.52, 4.8], [0, 1.28, 0], 'g'], [tY, [0, 1.5, 4.5], [0, 1.26, 0], 'r'], [tM, [0, 1.5, 4.4], [0, 1.28, 0], 'r']]), sacude(s, [[tD, 0.06]]));
};
const TRES = function (t, k, s, e, W) { const X = W.X; X.apagar(); W.F.empieza(); W.K.empieza(); W.GRU.cero(); borra(0, 0); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, W.F, W.K, W.Q, null, W.GRU); W.K.acaba(); W.F.acaba(); X.cierra(); };

// ——— sonidos: con los mismos instantes que la animación. La música (la marcha de los patitos) se calla antes de cada ¡zas!; la del grupo 2, en cuanto asoma la corbata ———
const golpes = (L) => {
  const E = L.escenas, I = TI(E), g = [];
  const pon = (k, t, n, vol, fin) => { const x = { t: E[k].ini + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol }; if (fin != null) x.fin = E[k].ini + fin; if (x.fin == null || x.fin > x.t + 0.03) g.push(x); };
  const marcha = (k, t, fin, v) => pon(k, t, 'gru-marcha', v || 0.17, fin), f = (k) => I.fvoz(E[k]);
  { const { l1, l2, tZ, tS1, tV, tZ2, tS2, tO, tN } = I.T0(E[0]);   // ¡zas!, en el silencio tras «trabajo» · el segundo, tras «meter» · la multa, tras «multa»
    marcha(0, 0, tZ - 0.03, 0.2); pon(0, 0, 'gru-pasos', 0.05, tZ); pon(0, l1, 'pop', 0.03); pon(0, l2, 'pop', 0.03); pon(0, tZ, 'gru-zas0', 0.36, tZ + 0.25); pon(0, tS1, 'gru-tira0', 0.13); pon(0, tV - 0.05, 'whoosh', 0.05); pon(0, tZ2, 'gru-zas1', 0.38, tZ2 + 0.24); pon(0, tS2, 'gru-tira1', 0.15); pon(0, tO - 0.04, 'whoosh', 0.04); pon(0, tN - 0.01, 'gru-multa', 0.36, tN + 0.2); pon(0, f(0) + 0.03, 'gru-globo0', 0.1); pon(0, f(0) + 0.22, 'gru-globo1', 0.1); }
  { const { t0, tF, tC, tL, tT, tM, tZ, tS, tP } = I.T1(E[1]);   // la carta se dobla y vuela · se posa · ¡clonc!, la taza · de puntillas · ¡zas!, el más grande · y se le cae la bolsa
    pon(1, t0 - 0.05, 'whoosh', 0.08); marcha(1, t0, tF - 0.02); pon(1, tF - 0.01, 'gru-pliega', 0.2); pon(1, tF + 0.16, 'gru-vuela', 0.05); pon(1, tC - 0.05, 'whoosh', 0.04); pon(1, tL, 'gru-posa', 0.16, tL + 0.15); pon(1, tT, 'gru-taza', 0.38, tT + 0.24); pon(1, tM - 0.05, 'whoosh', 0.04); pon(1, tM + 0.02, 'gru-puntillas', 0.06, tZ - 0.02); pon(1, tZ, 'gru-zas2', 0.4, tZ + 0.2); pon(1, tS + 0.1, 'gru-tira2', 0.05); pon(1, tS, 'gru-tira2', 0.16, tS + 0.1); pon(1, tP - 0.02, 'gru-bolsa', 0.32); }
  { const { t0, tE, tN, tI, tG, tV, tS } = I.T2(E[2]);   // el timbre y el sello que se impacienta, bajitos · ¡pum!, NO · respira · las gafas, en el silencio tras «insistió» · ¡pum!, SÍ, tras «multa»
    pon(2, t0 - 0.05, 'whoosh', 0.08); marcha(2, t0, tN - 0.05); pon(2, tE, 'gru-timbre', 0.04); [0.5, 0.74, 1.42].forEach(q => pon(2, tE + q + 0.08, 'gru-toc', 0.03)); pon(2, tN, 'gru-no', 0.42, tN + 0.25); pon(2, tI - 0.04, 'whoosh', 0.04); pon(2, tI + 0.18, 'gru-aire', 0.05); pon(2, tG - 0.03, 'whoosh', 0.05); pon(2, tG + 0.04, 'gru-gafas', 0.24); pon(2, tV, 'gru-giro', 0.05); pon(2, tS, 'gru-si', 0.42); }
  { const { t0, tK1, tK2, tC, tB } = I.T3(E[3]);   // el papel · ¡chac!, bajito · ¡chac!, tras «responsabilidad» · y a ver si cae algo
    pon(3, t0 - 0.05, 'whoosh', 0.08); pon(3, t0, 'gru-rollo', 0.1); marcha(3, t0 + 0.3, tK2 - 0.03); pon(3, tK1, 'gru-chac', 0.07); pon(3, tK2, 'gru-chac', 0.34, tK2 + 0.22); pon(3, tC, 'pop', 0.04); pon(3, tB + 0.06, 'gru-sacude', 0.22); pon(3, tB + 0.4, 'gru-caen', 0.3); }
  { const { t0, tG, tR, tB, m1, m2, m3 } = I.T4(E[4]);   // la gorra · el cordón, tras «personal» · el tablero, tras «empresa» · las dos preguntas, bajitas · y si no, no
    pon(4, t0 - 0.05, 'whoosh', 0.08); marcha(4, t0, tB - 0.03); pon(4, tG, 'gru-gorra', 0.06); pon(4, tR, 'gru-cordon', 0.17, tR + 0.19); pon(4, tB, 'gru-tablero', 0.34, tB + 0.19); pon(4, m1, 'gru-fila0', 0.05); pon(4, m2, 'gru-fila1', 0.05); pon(4, m3 + 0.02, 'gru-sinono', 0.34); }
  { const { D, t0, tX, tS, tN, tA, tD, tY, tQ, tG, tM } = I.T5(E[5]);   // el Brazo recoge y sube de puntillas · no, no, no · se cae el letrero, tras «no» · ¡tachán!, tras «al otro» · se para la música: «¿se puede?» · y otra vez en marcha
    pon(5, tX - 0.05, 'whoosh', 0.07); pon(5, tX + 0.04, 'gru-corbata', 0.2); pon(5, tX + 0.52, 'gru-maleta', 0.24); pon(5, tX + 0.8, 'gru-sube', 0.2, t0); pon(5, tS, 'gru-salido', 0.26, t0); pon(5, t0 - 0.05, 'whoosh', 0.08); marcha(5, t0, tN - 0.02); pon(5, tN, 'gru-cuac', 0.22, tN + 0.17); pon(5, tN + 0.17, 'gru-cuac', 0.03, tA - 0.34); pon(5, tA, 'gru-letrero', 0.3, tA + 0.24); pon(5, tD, 'gru-tachan', 0.3, tD + 0.17); pon(5, tD + 0.17, 'gru-disco', 0.12, tY + 0.24); pon(5, tY + 0.2, 'gru-para', 0.26); pon(5, tY + 0.35, 'gru-asoma', 0.14); pon(5, tQ, 'gru-puede', 0.3); pon(5, tG - 0.12, 'gru-miran', 0.26); pon(5, tG + 0.1, 'gru-bolsas', 0.14); pon(5, tM - 0.05, 'whoosh', 0.06); pon(5, tM, 'gru-pasos', 0.14, D); marcha(5, tM + 0.02, D - 0.03, 0.2); }
  return g.sort((x, y) => x.t - y.t);
};

const FILTRO = '<svg width="0" height="0" style="position:absolute"><filter id="bar" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur id="bar-f" stdDeviation="0 0"/></filter></svg>', XS = TI([]);
const pildoras = {
  'es-grupo-del-trabajo': pildora3d({
    slug: 'es-grupo-del-trabajo', cuenta: 'es', voz: VOZ_ELEVEN, T: { es: { titulo: 'Se salió del grupo del trabajo: 70.000 € de multa', guion: GUION } },
    fijo: () => FILTRO + '<div class="hud i fmt">CASO REAL</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'var SIN_TABLERO = true;\n' + [PAQ, FAM, CAR, CAB, GRU].map(m => m.SCRIPT).join('\n') + '\n' + TIEMPOS + '\n' + POSES + '\nconst ' + [['MONTON', MONTON], ['TIRON', TIRON], ['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5s', E5s], ['E5', E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, sub: { max: 3, largo: 18 }, cola: 3.3, musica: false, corte2d: 'seco', pausas: { 1: { frase: 0, dur: 0.25 + XS.X1 }, 2: { frase: 0, dur: 0.25 + XS.X2 }, 3: { frase: 0, dur: 0.25 + XS.X3 }, 4: { frase: 0, dur: 0.25 + XS.X4 }, 5: { frase: 0, dur: 0.25 + XS.X5 } }, sonidos: { escena: null }, texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
