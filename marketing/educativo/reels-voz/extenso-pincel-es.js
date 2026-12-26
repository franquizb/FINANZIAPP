// Formato extenso (≈35 s) · @finanziapp.es (España), en 3D (tres.js + _paquete3d.js + _familia3d.js + _cara3d.js + _cabalgata3d.js + _taco3d.js + _pincel3d.js). Sale el sábado 16-ene-2027, 12:15 de Madrid. No caduca: puede ir como homenaje.
// es-ecce-homo · «La llamaron la peor restauración del mundo. Y ha dejado más de seiscientos mil euros.» El pincel que solo quería hacer un retoque. Guion, fuentes y portada: guiones/2027-01-es-ecce-homo.md.
// ES UNA PERSONA DE VERDAD Y MUY QUERIDA. El tono es de cariño, no de meme: el chiste es siempre del pincel. A ella no se la dibuja (solo unas manos mayores con bata, seguras y dignas) ni se dice su nombre en la voz ni en la pantalla (en el texto, sí, como homenaje). La pintura no se
// enseña nunca, ni la original ni la otra, ni pixelada: somos ella, y se ve el marco por detrás. Nada de lo retocado se le parece (ni ojos redondos ni melena). La única etiqueta es «la peor restauración del mundo», entre comillas y como «la llamaron». Nada de sus hijos en ningún sitio.
// El dinero AYUDA a pagar la residencia a quien no llega (no «la paga»), y ella renunció a UNA PARTE (no «lo donó todo»). Voz ya grabada (VOZ_ELEVEN): no cambiar ni una coma de las frases.
//
// Fuentes (leídas el 25 y el 26-dic-2026; copias en el taller):
// - La cifra: Público, con Europa Press (29-12-2025): «se espera superar en 2026 los 300.000 visitantes, lo que ha supuesto unos ingresos de más de 600.000 euros», según el alcalde. https://www.publico.es/sociedad/muere-cecilia-gimenez-autora-restauracion-ecce-homo.html
// - En qué se gasta: elDiario.es (29-6-2022): «más de 40.000 euros al año en venta de entradas, a tres euros», y «ayudas para personas mayores sin recursos». https://www.eldiario.es/1_8b5018 · EFE (29-12-2025): «se completa la cuota de la residencia de varias personas».
// - «Esa residencia fue su última casa»: EFE, 29-12-2025: murió en «la Residencia de Tercera Edad Hospital Sancti Spiritus de Borja», según el alcalde. (En 2022, según elDiario.es, vivía en otra residencia del pueblo: por eso no se dice «sus últimos años».)
// - El reparto: Cooperativa, con EFE (22-8-2013): lo que dé la explotación de la imagen, «en un 51 por ciento para la entidad y en un 49 por ciento» para ella. elDiario.es: «ha renunciado a la mitad de los beneficios que le corresponden por la propiedad intelectual».
// - La norma: Ley de Propiedad Intelectual, arts. 1 y 56.1 (https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930).
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), CAR = require('./_cara3d'), CAB = require('./_cabalgata3d'), TAC = require('./_taco3d'), PIN = require('./_pincel3d');

cuadra('sale el sábado 16/1/2027', new Date(Date.UTC(2027, 0, 16)).getUTCDay(), 6);
cuadra('las dos partes suman 100', 51 + 49, 100);
cuadra('81 años en el verano de 2012 (nació en 1931)', 2012 - 1931, 81);

const TEXTO = `Se rio medio mundo. Mira para qué sirvió. 🎨

En 2012, una vecina de Borja (Zaragoza) quiso arreglar el Ecce Homo desconchado del santuario de su pueblo. Siempre dijo que no estaba terminado: lo dejó secar, se fue de vacaciones y, al volver, ya lo conocía todo el planeta.

Desde entonces han ido a verlo unas 300.000 personas, a 3 € la entrada. Según el alcalde, han dejado más de 600.000 €.

¿A DÓNDE VA ESE DINERO?
🛏️ A completar la cuota de la residencia Hospital Sancti Spiritus a mayores que no llegan.
⛪ A cuidar el santuario y a pagar a sus dos guías.

«Un fenómeno social que se ha convertido en un fin social», dice el alcalde.

SI CREAS UNA IMAGEN, TE INTERESA
✏️ Los derechos son tuyos por el simple hecho de crearla.
🖼️ ¿Vendes un cuadro o una foto? Quien lo compra puede colgarlo, pero no hacer camisetas sin tu permiso.

La pintura original era de Elías García Martínez, y las dos familias acabaron haciendo las paces.

Se llamaba Cecilia Giménez (1931-2025). «Una bondad inmensa», dijo de ella su alcalde. Gracias. 💛

¿Quién es el manitas de tu casa? 👇

Contenido educativo; no es asesoramiento legal.
Fuentes: Público y EFE (29-12-2025); elDiario.es (29-6-2022); Cooperativa, con EFE (22-8-2013); The Daily Telegraph; Ley de Propiedad Intelectual, arts. 1 y 56.

#borja #zaragoza #historiareal #dinero #derechos`;

const GUION = [
  [0, 'La llamaron §*la peor restauración del mundo*. §Y ha dejado §más de *{{600.000 euros|seiscientos mil euros}}*.'],
  [1, '*Borja*, Zaragoza. §Una *vecina* de *{{81 años|ochenta y un años}}* §quiere *arreglar* un Cristo desconchado. §Se *ríe* medio planeta… §y luego *va a verlo*. §A *{{3 euros|tres euros}}* la entrada.'],
  [2, '¿Y el *dinero*? §*Ayuda* a mayores §que no llegan §a pagar *la residencia*.'],
  [3, 'Y eso que *casi la mitad* §le tocaba *a ella*: §si *creas una imagen*, §tienes *derechos*, §aunque la pared *sea de otro*. §Y una parte §la dejó *para ellos*.'],
  [4, 'Y esa *residencia* §fue *su última casa*.'],
  [5, 'Mándaselo al *manitas* de tu casa. §Al de §“*esto lo arreglo yo*”.']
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
  // 0 · De dónde sale la cifra
  { html: () => nota('Lo que han dejado las visitas, según el alcalde', 'top:1540px;font-size:32px'), anim: function (s, e, el) { ver(el.querySelector('.nota'), s, T0(e).tB + 0.5); } },
  { html: () => nota('Lo que han dejado las visitas, según el alcalde', 'top:1540px;font-size:32px'), anim: function (s, e, el) { el.style.opacity = 1; const n = el.querySelector('.nota'); if (n) { n.style.opacity = s < X1 - 0.03 ? 1 : 0; n.style.transform = 'translateX(-50%)'; } } },
  { html: () => '' },
  // 3 · La ley
  { html: () => nota('Convenio de 2013: 51 %, la fundación · 49 %, ella', 'top:1540px;font-size:31px') + nota('Ley de Propiedad Intelectual, arts. 1 y 56', 'top:1540px;font-size:34px'), anim: function (s, e, el) { const q = T3(e), n = el.querySelectorAll('.nota'); ver(n[0], s, q.tK + 0.3, q.tB - 0.02); ver(n[1], s, q.t1 + 0.2, q.tC - 0.02); } },
  { html: () => '' },
  // 5 · ESTO LO ARREGLO YO
  { html: () => bo('', 'ESTO LO<br>ARREGLO <b>YO</b>', 'left:58%;top:446px;font-size:96px;--c:76%'), anim: function (s, e, el) { const q = T5(e); ver(el.querySelector('.bo'), s, q.tY, q.tR + 0.06); } }
];

// ——— instantes de cada escena: los usan la animación (en la página) y los sonidos (aquí). Los golpes van en los silencios de verdad de la voz (medidos) ———
const TIEMPOS = `
const X1 = 0.4, X4 = 0.7, X5 = 2.75;   // colas: el gato cruza · medio segundo de aire antes de «y esa residencia» · otro medio después, y las uñas de colores
const fvoz = (e) => e.seg[0].ini + e.seg[0].dur;
const T0 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { tS: 0.36, tK: M[1] - 0.36, tB: M[1] + 0.09, tP: M[2] - 0.04, tG: M[2] + 0.42 }; };
const T1 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { t0: X1, a1: R[0].ini - 0.12, a2: M[0] - 0.8, tI: M[0] - 0.22, a3: R[1].ini + 0.02, a4: R[2].ini + 0.02, tC: R[3].ini - 0.26, d1: M[1] + 1.04, d2: M[1] + 1.42, tS: M[2] - 0.2, p1: M[2] - 0.1, p2: M[2] + 0.34, p3: M[2] + 0.72, tV: M[2] + 1.18, tM: M[3] - 0.06, tE: M[4] - 0.21 }; };
const T2 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { q0: 0.08, tA: M[0] - 0.1, m1: M[0] + 0.02, m2: M[1] - 0.12, m3: M[1] + 0.4, r2: M[1] - 0.02, tB: M[2] + 0.02 }; };
const T3 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { t0: 0.1, tK: R[0].ini + 0.1, tH: M[0] + 0.2, tB: M[1] - 0.24, w0: M[1] - 0.02, t1: M[2] - 0.04, t2: M[3] - 0.18, tC: M[4] - 0.24, u0: M[4] + 0.16, u1: R[5].ini + 0.36 }; };
const T4 = (e) => ({ tV: 0.16, tM: X4 + 0.3, tP: fvoz(e) - 0.1 });
const T5 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, f = fvoz(e); return { D, h0: 0.42, h1: 0.6, tU: 1.6, u0: 1.76, du: 0.2, tL: X5 + 0.04, tD: X5 + 0.72, tY: M[1] + 0.06, tR: f + 0.02, tF: f + 0.72 }; };
`;
const TI = new Function(TIEMPOS + 'return { X1, X4, X5, T0, T1, T2, T3, T4, T5, fvoz };')();

// ——— ayudas de la página ———
const POSES = `
const LIENZO = document.getElementById('c3d'), borra = (h, v) => { const a = Math.round(h || 0), b = Math.round(v || 0), f = document.getElementById('bar-f'); if (a < 2 && b < 2) { if (LIENZO.style.filter) LIENZO.style.filter = ''; return; } f.setAttribute('stdDeviation', a + ' ' + b); LIENZO.style.filter = 'url(#bar)'; };
const pico = (s, t0, d) => Math.max(0, 1 - Math.abs(s - t0) / d), une = Object.assign, mix = (a, b, u) => { const m = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k], y = b[k]; m[k] = Array.isArray(x) && Array.isArray(y) ? mezcla(x, y, u) : typeof x === 'number' || typeof y === 'number' ? lerp(x == null ? (W3.K.DEF[k] || 0) : x, y == null ? (W3.K.DEF[k] || 0) : y, u) : x === undefined ? y : y === undefined ? x : u < 0.5 ? x : y; } return m; };
const PUL3 = (c, e) => W3.X.pulido(c, { roughness: 0.3, envMapIntensity: 0.4, emissive: e, emissiveIntensity: 0.62 }), AMAR = [PUL3(0xffb300, 0xd98400)], ROJV = [PUL3(0xff4a3a, 0xd81a10)], VERDV = [PUL3(0x22c964, 0x0f9a48)], BLAN = [PUL3(0xffffff, 0xb8b8c8)], ROSA = [PUL3(0xff6a90, 0xe03060)], AZUV = [PUL3(0x2fb8d8, 0x0f8ab0)], AMAV = [W3.X.pulido(0xffc21e, { roughness: 0.3, envMapIntensity: 0.4, emissive: 0xffa200, emissiveIntensity: 0.95 })], TINTA = new W3.X.T.MeshBasicMaterial({ color: 0x1a1430 });
const MUDAS = new Set(), muda = (k, m) => { if (MUDAS.has(k)) return; MUDAS.add(k); W3.S.traverse(o => { if (o.isMesh && (o.material === m || o.material === TINTA)) o.castShadow = false; }); };
const golpeT = (k, txt, s, t0, o, w, n) => { if (s < t0 - 0.13) return; W3.X.cae(k, txt, s, t0, o); const N = n || 12; for (let i = 0; i < N; i++) { const a = i / N * 6.2832; W3.X.cae(k + 'o' + i, txt, s, t0, Object.assign({}, o, { px: o.px + w * Math.cos(a), py: o.py + w * Math.sin(a), d: o.d + 0.035, mat: TINTA })); } muda(k + txt, o.mat); };
const ondea = (z, k, f) => (z > 0 ? Math.exp(-z * k) * Math.sin(z * f) : 0);
// caras del pincel
const UY = { abre: 1.18, pup: 0.95, my: 0.05, cejaA: 1.5, cejaT: -0.9, bw: 0.055, bu: 0.004, bd: 0.006, bc: -0.02, bo: 0.006, rubor: 1 }, BIEN = { abre: 1.05, my: 0.1, cejaA: 0.8, bw: 0.07, bu: 0.006, bd: 0.03, bc: 0.034, bl: 0.4, rubor: 0.9 }, APLI = { abre: 0.82, my: 0.35, cejaA: 0.4, cejaT: 0.25, bw: 0.045, bu: 0.004, bd: 0.012, bc: 0.02, rubor: 0.8 }, ASOM = { abre: 1.3, pup: 0.75, my: -0.4, cejaA: 1.9, cejaT: -0.3, bw: 0.045, bu: 0.02, bd: 0.045, bc: 0, rubor: 1 }, VERG = { abre: 1.0, my: -0.5, cejaA: 1.2, cejaT: -1, bw: 0.05, bu: 0.004, bd: 0.004, bc: -0.024, rubor: 1 };
const CAM0 = [[0, 1.02, 2.62], [0, 0.99, 0]], GOTA = (a) => (a < -0.1 ? { gota: lerp(0.35, 1, tramo(a, -0.8, -0.15)), cae: 0 } : a < 0.26 ? { gota: 1, cae: tramo(a, -0.1, 0.26) } : { gota: lerp(0, 0.85, suave(tramo(a, 0.26, 1.6))), cae: 0 });
`;

// 0 · Gancho: 0,00 el pincel, en primerísimo plano, con cara de «uy»; detrás, los fogonazos · 0,36 el sello: “LA PEOR RESTAURACIÓN DEL MUNDO” · se resquebraja y, en el silencio, revienta en monedas: +600.000 € · él se asoma, incrédulo, y el gato de colores cruza por encima de la cifra, muy digno
const E0 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { tS, tK, tB, tP, tG } = T0(e), D = e.fin - e.ini - 0.3 + X1, z = s - tS, zb = s - tB, im = ondea(z, 6, 26), ib = ondea(zb, 5, 22); A.camaras({ t: s });
  const vi = zb > 0 ? Math.exp(-zb * 3.2) : 0, P = s < tS - 0.04 ? une({}, UY, { mx: 0.55 * Math.sin(s * 5 + 0.4) }) : s < tB - 0.05 ? une({}, VERG, { mx: s < 1.12 ? 0.1 : s < 1.31 ? -0.85 : s < 1.52 ? 0.85 : 0, my: s < 1.12 ? -0.75 : s < 1.5 ? 0.15 : -0.5, tiembla: s > tK ? 1.4 : 0.3 }) : zb < 0.3 ? { prieto: 1, cejaA: 1.4, cejaT: -0.6, bw: 0.07, bu: 0.01, bd: 0.02, bc: -0.01, rubor: 1 } : s < tG - 0.1 ? une({}, ASOM, { mx: 0.3 * Math.sin(s * 3) }) : une({}, ASOM, { mx: lerp(0.8, -0.85, tramo(s, tG, D)), my: -0.55, abre: 1.15, pup: 0.95, bw: 0.06, bu: 0.012, bd: 0.03, bc: 0.02 });
  const esc_ = s > tB ? 0 : suave(tramo(s, 0.5, 0.74)) - 0.72 * suave(tramo(s, 1.12, 1.3)) + 0.78 * suave(tramo(s, 1.52, 1.7)) - 0.5 * suave(tramo(s, 1.98, 2.14)), coge = s > tS && s < tB, sx = 0.325, sy = 0.957 - 0.012 * im;
  A.pincel(une({ t: s, x: 0.03 * esc_ * Math.sin(s * 9), y: 0.3 - 0.21 * esc_ - 0.14 * suave(tramo(s, tB, tB + 0.3)), z: 0.4, aplasta: 1 - 0.07 * im + 0.07 * ib, lado: 0.03 * Math.sin(s * 2.6), incl: -0.16 * vi, sopla: 0.35 * vi, pelo: 1 + 0.9 * vi, mi: [0.44, 0.52, 0.3], md: [-0.44, 0.52, 0.3], di: [-0.4, 0.8, 0.2], dd: [0.4, 0.8, 0.2], pi: [-0.5, 0, 0.8], pd: [0.5, 0, 0.8], fi: 0.5, fd: 0.5 }, coge ? { mundo: 1, mi: [sx, sy + 0.012, 1.17], md: [-sx, sy + 0.012, 1.17], di: [-0.12, -0.35, 0.9], dd: [0.12, -0.35, 0.9], pi: [0, -0.9, -0.35], pd: [0, -0.9, -0.35], fi: 0.5, fd: 0.5, ci: [1, -0.5, 0], cd: [-1, -0.5, 0] } : {}, s < tB ? GOTA(s) : { gota: 0 }, P));
  // el sello
  if (s > tS - 0.17 && zb < 1.0) { const ca = Math.pow(tramo(s, tS - 0.17, tS), 2), gr = s < tK ? 0 : s < tB ? 0.02 + 0.17 * tramo(s, tK, tB) : 0.2 + 0.8 * tramo(zb, 0, 0.75); A.sello({ x: 0, y: lerp(0.9, 0.79, ca) - 0.012 * im, z: lerp(2.35, 1.2, ca), rz: lerp(0.3, 0.035, ca) + (s > tK && s < tB ? 0.004 * Math.sin(s * 70) : 0), rx: -0.4 * (1 - ca), esc: 0.292, roto: gr }); if (z > 0) [-0.3, 0.3].forEach(x => F.humo(s, tS, [x, 0.66, 1.25], 0.16, 7)); }
  if (zb > 0) { X.lluvia(s, tB, { n: 60, dur: 0.24, de: [0, 0.8, 1.0], abre: [0.3, 0.1, 0.1], v: [0, 2.3, -0.2], dv: [1.5, 1.4, 0.6], suelo: -0.4, sem: 2, esc: 0.42, g: 6 }); X.lluvia(s, tB + 0.3, { n: 34, dur: 1.6, de: [0, 2.6, -0.3], abre: [1.3, 0.4, 0.4], v: [0, -1.0, 0], dv: [0.2, 0.5, 0.2], suelo: -0.4, sem: 5, esc: 0.5, g: 5 }); F.chispas(s, tB, [0, 0.8, 1.2], 0.4, 18); }
  // el gato, por encima de la cifra
  if (s > tG) A.gato({ t: s, x: lerp(0.56, -0.62, tramo(s, tG, D + 0.1)), y: 0.768, z: 1.08, ry: PI, esc: 0.215, color: 1, anda: 1, cola: 1, abre: 0.5, cabG: 0.35, my: 0.1 });
  camara(W, via(s, [[0, ...CAM0], [tS - 0.03, [0, 1.02, 2.5], [0, 0.99, 0], 'r'], [tS + 0.12, [0, 1.03, 2.72], [0, 0.98, 0], 'g'], [tB - 0.03, [0.02, 1.02, 2.56], [0, 0.98, 0], 'r'], [tB + 0.14, [0, 1.05, 2.86], [0, 1.0, 0], 'g'], [D + 0.3, [0, 1.04, 2.62], [0, 0.99, 0], 'r']]), sacude(s, [[tS, 0.05], [tB, 0.09]]));
  if (s > tB - 0.13) golpeT('c0', '+600.000  €', s, tB, { px: 540, py: 1400, d: 1.5, alto: 190, max: 980, rz: 0.012, mat: AMAR[0] }, 13, 12);
};

// 1 · BORJA, ZARAGOZA · unas manos mayores con bata acercan el pincel a la pared desconchada, y la pared somos nosotros: SOLO UN RETOQUE · plas, el jarrón; plas, la maceta; plas, el gato, y medio planeta riéndose en ventanitas · él se tira de cabeza al vaso · pero llegan los autobuses, y la cola da la vuelta al monte · la taquilla: 3 €
const E1 = function (t, s, e, W, X, F, K, Q, C, A) {
  if (s < X1) { E0(t, ESC[1].ini - ESC[0].ini + s, ESC[0], W, X, F, K, Q, C, A); return; }
  const { t0, a1, a2, tI, a3, a4, tC, d1, d2, tS, p1, p2, p3, tV, tM, tE } = T1(e), D = e.fin - e.ini - 0.3; borra(90 * Math.max(pico(s, t0, 0.05), pico(s, tI, 0.05), pico(s, tS, 0.05), pico(s, tM, 0.05), pico(s, tE, 0.05)), 0);
  if (s < tI) { A.monte({ t, cola: 0, bus: [] }); camara(W, via(s, [[t0, [2.2, 1.6, 12.4], [0.3, 1.5, 0]], [tI, [0.25, 3.4, 7.4], [0.04, 2.5, 0], 's']]), [0, 0, 0]); golpeT('l1', 'BORJA,', s, a1, { px: 540, py: 1296, d: 1.5, alto: 126, max: 900, rz: 0.012, mat: AMAR[0] }, 11, 12); golpeT('l2', 'ZARAGOZA', s, a2, { px: 540, py: 1474, d: 1.48, alto: 132, max: 900, rz: 0.012, mat: AMAR[0] }, 11, 12); return; }
  if (s < tS) {   // ——— desde la pared
    const en = suave(tramo(s, tI, tI + 0.8)), da = Math.max(Math.sin(PI * tramo(s, d1 - 0.18, d1 + 0.18)), Math.sin(PI * tramo(s, d2 - 0.18, d2 + 0.2))), la = s > d1 + 0.18 ? 1 : -1, cr = rebote(tramo(s, tC, tC + 0.22)), B = [lerp(0.3, 0.02, en) + 0.12 * la * da, lerp(-0.5, 0.3, en) + 0.12 * da, lerp(-0.5, 0.42, en) + 0.42 * da], in_ = 0.12 + 0.34 * da, sw = 0.03 * Math.sin(s * 5) * en; A.iglesia({ marco: [0, 1.19, 1.62] });
    A.pincel(une({ t, x: B[0], y: B[1], z: B[2], incl: in_, lado: sw - 0.12 * la * da, gota: 0.7, md: cr > 0.02 ? [-0.355, 0.4, 0.42] : [-0.48, 0.44, 0.25], dd: cr > 0.02 ? [0.55, 0.7, 0.3] : [-0.2, -0.9, 0.3], pd: [0.7, 0, 0.5], fd: 0.7, mi: cr > 0.02 ? [0.355, 0.4, 0.42] : [0.5, 0.42, 0.25], di: cr > 0.02 ? [-0.55, 0.7, 0.3] : [0.2, -0.9, 0.3], pi: [-0.7, 0, 0.5], fi: 0.7 }, s < tC ? BIEN : une({}, APLI, { lengua: 0, feliz: da > 0.7 ? 1 : 0, mx: 0.4 * Math.sin(s * 3) }))); const G = [B[0] + 0.13, B[1] + 0.27, B[2] + 0.1 + 0.14 * in_]; A.manosM(0, [0.95, B[1] - 0.1, B[2] - 0.5], G, { di: [-0.62, 0.62, 0.25], pi: [-0.55, 0, -0.7], fi: 0.72, codo: [0.5, -0.6, 0] });
    if (cr > 0.02) A.cartelito(0, { x: B[0], y: B[1] + lerp(0.1, 0.51, cr), z: B[2] + 0.4 + 0.1 * in_, rz: -0.03 + 0.03 * Math.sin(s * 5) - 0.12 * la * da, rx: 0.5 * in_, esc: 0.6 * cr }); [[d1, -0.15, 1.4, 1], [d2, 0.16, 1.47, 0]].forEach(([q, x, y, c], i) => { if (s > q) { const u = rebote(tramo(s, q, q + 0.14)); A.mancha(c, { x, y, z: 1.7, rz: i, esc: 0.17 * u }); A.plas(s, q, [x, y, 1.6], 0.16, 12, 0.4); } }); A.yeso(s, [0, 1.75, 1.5, 0.6], lerp(0.8, 0.3, cr));
    camara(W, via(s, [[tI, [0, 1.2, 2.86], [0, 1.18, 0]], [tS, [0, 1.2, 2.66], [0, 1.18, 0], 'r']]), sacude(s, [[d1, 0.015], [d2, 0.015]])); if (s < tC - 0.02) { golpeT('v1', 'UNA  VECINA,', s, a3, { px: 540, py: 1310, d: 0.9, alto: 112, max: 900, rz: 0.012, mat: BLAN[0] }, 10, 12); golpeT('v2', '81  AÑOS', s, a4, { px: 540, py: 1466, d: 0.88, alto: 138, max: 900, rz: 0.012, mat: AMAR[0] }, 11, 12); } return;
  }
  if (s < tM) {   // ——— plas, plas, plas
    A.sacristia(); const XS = [-0.76, -0.06, 0.66], T_ = [p1, p2, p3], i = T_.filter(q => s >= q - 0.14).length - 1, n = [0, 1, 4, 14, 56], nv = s < p1 ? 0 : s < p2 ? lerp(0, 1.99, tramo(s, p1, p1 + 0.14)) : s < p3 ? lerp(2, 8, tramo(s, p2, p2 + 0.2)) : lerp(8, 57, tramo(s, p3, p3 + 0.5)); void n; A.ventanitas({ x: 0, y: 2.02, z: -0.86, f: 1.4, n: nv, t: s, esc: 1.02 });
    [0, 1].forEach(k => { const on = s > T_[k], q = ondea(s - T_[k], 6, 26); A.cacharro(k, { x: XS[k], y: 0.905, z: 0.0, esc: 1.05, color: on ? 1 : 0, crece: on ? rebote(tramo(s, T_[k], T_[k] + 0.2)) : 1, aplasta: 1 + 0.12 * q, abre: on ? 1.25 : 0.7, cejaA: on ? 1.8 : 0.2, my: on ? 0.8 : 0, bw: on ? 0.02 : 0.03, bu: on ? 0.006 : 0.002, bd: on ? 0.016 : 0.002, bc: on ? -0.004 : 0.008 }); }); { const on = s > p3, q = ondea(s - p3, 6, 26); A.gato({ t: s, x: XS[2], y: 0.905 + (on ? 0.14 * Math.sin(PI * tramo(s, p3, p3 + 0.26)) : 0), z: -0.02, ry: -0.5, esc: 0.74, color: on ? 1 : 0, cresta: on ? rebote(tramo(s, p3, p3 + 0.24)) : 0, aplasta: 1 + 0.12 * q, abre: on ? 0.95 : 0.3, my: on ? 0.7 : -0.1, cola: on ? 1.25 : 0.7, cabG: 0.2 }); } T_.forEach((q, k) => A.plas(s, q, [XS[k], 1.5, 0.15], 0.75, 26));
    // él: de uno a otro; y luego, de cabeza al vaso
    const VX = 0.3, vz = 0.36, nx = T_[i + 1], HX = (k) => XS[Math.max(0, k)] + 0.3, x0 = i < 0 ? HX(0) + 0.12 : HX(i), sal = nx ? tramo(s, nx - 0.26, nx - 0.04) : 0, x1 = nx ? lerp(x0, HX(i + 1), suave(sal)) : x0, da = i >= 0 ? Math.sin(PI * tramo(s, T_[i] - 0.14, T_[i] + 0.16)) : 0, sa = tramo(s, tV - 0.3, tV), cae = suave(sa); A.vaso({ x: VX, y: 0.905, z: vz, esc: 0.72, agua: s > tV ? 0xd890d0 : null }); if (s > tV) { F.humo(s, tV, [VX, 1.36, vz], 0.2, 8); A.plas(s, tV, [VX, 1.35, vz], 0.5, 18); }
    if (s < tV - 0.3) A.pincel(une({ t: s, x: x1, y: 0.905 + 0.26 * Math.sin(PI * sal), z: 0.3 - 0.08 * da, esc: 0.44, lado: 0.75 * da, gota: 0.4, sinBrazos: 0 }, da > 0.3 ? APLI : une({}, i < 1 ? BIEN : UY, { mx: i < 1 ? 0.3 : 0.6 * Math.sin(s * 11) }))); else { const w = s > tV ? ondea(s - tV, 3, 20) : 0; A.pincel(une({ t: s, x: lerp(HX(2), VX, cae), y: s < tV ? lerp(0.905, 1.42, Math.sin(PI * Math.min(1, sa * 0.62))) : 1.5, z: lerp(0.3, vz, cae), esc: 0.42, rz: PI * cae + 0.1 * w, gota: 0, mi: [0.4, 0.5, 0.2], md: [-0.4, 0.5, 0.2], sinBrazos: s > tV ? 1 : 0 }, { prieto: 1, cejaT: -0.8, rubor: 1, bc: -0.02, bw: 0.05 })); }
    camara(W, via(s, [[tS, [0, 1.66, 4.35], [0, 1.42, 0]], [p3, [0, 1.62, 4.0], [0, 1.44, 0], 'r'], [p3 + 0.4, [0, 1.7, 4.7], [0, 1.52, 0], 'g'], [tM, [0, 1.68, 4.45], [0, 1.5, 0], 'r']]), sacude(s, [[p1, 0.03], [p2, 0.03], [p3, 0.04], [tV, 0.03]])); return;
  }
  if (s < tE) {   // ——— y van a verlo
    const u = tramo(s, tM, tE), v = suave(Math.min(1, u * 1.15)); A.monte({ t: s, cola: lerp(0.12, 1, v), bus: [0, 1, 2].map(i => lerp(8.5 + i * 1.6, -1.5 + i * 1.65, 1 - Math.pow(1 - Math.min(1, u * 1.25 - 0.08 * i), 2.2))), rueda: u < 0.8 ? 1 : 0 }); camara(W, via(s, [[tM, [1.2, 1.3, 9.2], [0.3, 1.2, 0]], [tE, [-0.2, 3.3, 11.4], [0, 2.2, 0], 's']]), [0, 0, 0]); golpeT('m1', 'Y  VA  A  VERLO', s, tM + 0.1, { px: 540, py: 1352, d: 1.5, alto: 124, max: 920, rz: 0.012, mat: BLAN[0] }, 11, 12); return;
  }
  // ——— la taquilla
  TAQUI(t, s, A, X, s - tE, 0); camara(W, via(s, [[tE, [0, 1.5, 10.5], [0, 1.4, 6.2]], [tE + 0.2, [0, 1.45, 10.05], [0, 1.36, 6.2], 'g'], [D + 0.3, [0, 1.45, 9.75], [0, 1.36, 6.2], 'r']]), sacude(s, [[tE + 0.08, 0.05]])); golpeT('t1', '3  €', s, tE + 0.06, { px: 290, py: 1462, d: 1.5, alto: 190, max: 420, rz: 0.012, mat: AMAR[0] }, 13, 12); golpeT('t2', 'LA  ENTRADA', s, tE + 0.34, { px: 772, py: 1476, d: 1.48, alto: 104, max: 440, rz: 0.012, mat: BLAN[0] }, 10, 12);
};
// la taquilla y las entradas que le salen por la boca (ab: 0..1 la abre del todo)
const TAQUI = function (t, s, A, X, a, ab) {
  A.monte({ t: s, cola: 1, bus: [] }); const m = 0.5 + 0.5 * Math.sin(s * 15); A.taquilla({ x: 0, y: 0, z: 6.2, abre: 1.0, my: 0.1 - 0.3 * ab, mx: 0.35 * Math.sin(s * 2.2), feliz: ab > 0.5 ? 1 : 0, cejaA: 0.8 + ab, bw: 0.14 + 0.06 * ab, bu: 0.012 + 0.03 * ab, bd: 0.03 + 0.03 * m + 0.12 * ab, bc: 0.035, aplasta: 1 + 0.014 * Math.sin(s * 15) + 0.04 * ab * Math.sin(s * 24) }); const N = ab > 0 ? 60 : 9; for (let i = 0; i < N; i++) { const p = ab > 0 ? 0.013 : 0.2, q = a - i * p; if (q < 0) continue; const r = (k) => W3.K.rd(i, k + 3) - 0.5, v = ab > 0 ? 3.6 : 1.6, d = Math.min(q, 1.4); A.entrada(ab > 0 ? 0.6 * r(1) + 1.95 * r(1) * d : (i % 2 ? 1 : -1) * (0.12 + (0.62 + 0.5 * r(1)) * Math.min(1, d * 1.6)), 0.94 + (v + 1.6 * r(2)) * d - (ab ? 0.5 : 1.8) * d * d, 6.62 + (1.0 + 0.8 * r(3)) * d, 1.2 * r(4) + 5 * d * r(5), 1.4 * r(6) * d, 3 * r(7) + 3 * d * r(8), Math.min(1, d * 9) * 0.92); }
};

// 2 · ¿Y el dinero? La taquilla abre la boca y las entradas salen volando · al posarse son una manta sobre unas rodillas, un plato de sopa, una luz… · y, fuera, se van encendiendo las ventanas: AYUDA A PAGAR LA RESIDENCIA
const E2 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { q0, tA, m1, m2, m3, r2, tB } = T2(e), D = e.fin - e.ini - 0.3; borra(80 * Math.max(pico(s, tA, 0.05), pico(s, tB, 0.05)), 0);
  if (s < tA) { TAQUI(t, s, A, X, s - q0, Math.max(0.001, tramo(s, q0, q0 + 0.14))); camara(W, via(s, [[0, [0, 1.45, 9.75], [0, 1.36, 6.2]], [q0 + 0.1, [0, 1.45, 9.9], [0, 1.38, 6.2], 'g'], [tA, [0, 1.6, 10.2], [0, 1.85, 6.2], 's']]), sacude(s, [[q0, 0.02]])); return; }
  if (s < tB) {   // ——— la sala
    const lu = suave(tramo(s, m3, m3 + 0.24)), so = rebote(tramo(s, m2, m2 + 0.2)), ma = tramo(s, m1 + 0.02, m1 + 0.5); A.sala({ manta: ma, sopa: s < m2 ? 0 : so, luz: lu, de: [0.45, 1.55, 0.35] });
    // las entradas: unas hacen la manta, otras la sopa, otras la luz
    for (let i = 0; i < 34; i++) { const r = (k) => K.rd(i, k + 4) - 0.5, g = i < 22 ? 0 : i < 28 ? 1 : 2, tl = [m1 + 0.06 + 0.012 * i, m2 - 0.02 + 0.01 * (i - 25), m3 + 0.01 * (i - 31)][g], P0 = [-0.7 + 1.3 * r(1), 2.5 + 0.9 * r(2), 1.3 + 0.8 * r(3)], P1 = g === 0 ? [0.5 + 0.6 * r(4), 1.3 + 0.3 * r(5), 0.3 + 0.5 * r(6)] : g === 1 ? [-0.5, 0.72, 0.24] : [-1.02, 1.62, -0.92], u = tramo(s, tA - 0.35 + 0.1 * r(7) + 0.35 * g, tl), a = suave(u), P = mezcla(P0, P1, a), w = Math.sin(PI * a); if (u < 1) A.entrada(P[0] + 0.3 * w * Math.sin(i * 2 + s * 3), P[1] + 0.25 * w, P[2] + 0.25 * w, 1.3 * r(8) + 4 * u * r(9), 1.6 * r(10), 5 * r(11) * (1 - u), 0.72 * (1 - 0.6 * Math.pow(u, 6))); }
    if (s > m2) { F.humo(s, m2, [-0.5, 0.72, 0.3], 0.13, 7); F.humo(s, m2 + 0.3, [-0.5, 0.86, 0.24], 0.09, 5); } if (s > m3) F.chispas(s, m3, [-1.02, 1.72, -0.8], 0.22, 10);
    const J = tramo(s, m2, m2 + 0.2), PX = -0.88; A.manosM(2, [1.5, 1.25, 0.5], mezcla([1.2, 1.5, 0.6], [0.66, 0.895, 0.1], suave(tramo(s, m1 + 0.3, m1 + 0.75))), { di: [-1, -0.12, 0.05], pi: [0, -1, 0], fi: 0.3, codo: [0.2, -0.3, 0.6], Lb: 1.0 }); A.vaso({ x: PX, y: 0.62, z: 0.3, esc: 0.62, agua: 0xc8a0e0 }); A.pincel(une({ t: s, x: PX, y: 0.79 + 0.03 * Math.abs(Math.sin(s * 9)) * J, z: 0.3, esc: 0.4, ry: 0.35, sinBrazos: 1, gota: 0.3 }, mix(une({}, ASOM, { mx: 0.6, my: s < m1 ? 0.9 : 0.1 }), une({}, BIEN, { mx: s < m3 ? 0.7 : -0.1, my: s < m3 ? 0 : 0.8, bw: 0.085, bd: 0.05 }), J)));
    camara(W, via(s, [[tA, [-0.1, 1.55, 4.75], [-0.1, 0.8, 0]], [tB, [-0.12, 1.5, 4.35], [-0.12, 0.76, 0], 'r']]), sacude(s, [[tA + 0.06, 0.03]]));
  } else {   // ——— las ventanas
    const n = 5 * tramo(s, tB + 0.06, tB + 0.86); A.fachada({ n }); A.FAC.TO.forEach((q, i) => { const a = tB + 0.06 + 0.16 * (i + 0.4); if (s > a) F.chispas(s, a, [q.x, q.y, 0.45], 0.16, 7); }); A.gato({ t: s, x: -0.41, y: 1.455, z: 0.36, esc: 0.36, ry: -0.5, color: 1, cola: 1, abre: 0.7, my: 0.4 });
    A.pincel(une({ t: s, x: -1.2, y: 0, z: 1.0, esc: 0.62, ry: 0.42, lado: -0.05, incl: -0.12, gota: 0.3, mi: [0.3, 0.62, 0.36], md: [-0.3, 0.62, 0.36], di: [-0.7, 0.7, 0.1], dd: [0.7, 0.7, 0.1], pi: [-0.6, 0, 0.6], pd: [0.6, 0, 0.6], fi: 0.3, fd: 0.3 }, ASOM, { my: 0.9, mx: 0.5, bc: 0.03, bw: 0.06 })); camara(W, via(s, [[tB, [0, 1.25, 8.5], [0, 1.02, 0]], [D + 0.3, [0, 1.25, 7.85], [0, 1.0, 0], 'r']]), [0, 0, 0]);
  }
  golpeT('r1', 'AYUDA  A  PAGAR', s, tA + 0.03, { px: 540, py: 1330, d: 1.5, alto: 118, max: 900, rz: 0.012, mat: BLAN[0] }, 10, 12); golpeT('r2', 'LA  RESIDENCIA', s, r2, { px: 540, py: 1470, d: 1.48, alto: 138, max: 920, rz: 0.012, mat: AMAR[0] }, 11, 12);
};

// 3 · El reparto: LO QUE DÉ LA IMAGEN, en tarta de papel: 51 % y 49 % · si creas una imagen (una estrella, que la pinta él en una pared), LA IMAGEN, TUYA · LA PARED, DE OTRO · y las manos mayores empujan un trozo de lo suyo al otro lado de la mesa, donde lo reciben otras
const E3 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { t0, tK, tH, tB, w0, t1, t2, tC, u0, u1 } = T3(e), D = e.fin - e.ini - 0.3 + T4(ESC[4]).tV; borra(90 * Math.max(pico(s, tB, 0.05), pico(s, tC, 0.05)), 0);
  if (s < tB || s >= tC) {   // ——— la mesa
    const de = s >= tC, ab = de ? 1 : rebote(tramo(s, tK, tK + 0.2)), q = de ? tramo(s, u0, u1) : 0, sq = suave(q); A.mesaP(); A.tarta({ y: 0.23, z: 0.1, abre: ab, dona: q, esc: de ? 1 : lerp(0.9, 1, rebote(tramo(s, 0, 0.22))) });
    if (!de) { const en = suave(tramo(s, tH - 0.34, tH)), tc = 0.05 * Math.max(0, Math.sin((s - tH) * 13)) * (s > tH ? 1 : 0); A.manosM(0, [1.5, 1.0, 2.5], mezcla([1.5, 1.1, 2.0], [0.74, 0.62 + tc, 0.74], en), { di: [-0.42, -0.35, -0.8], pi: [0, -1, 0.1], fi: [0.15, 0.55, 0.7, 0.5], codo: [0.8, 0.2, 0], Lb: 1.5 }); }
    else { const y = 0.012, H0 = A.TAR.toca(0.2, -0.12), H1 = A.TAR.toca(0.52, -0.12), en = suave(tramo(s, tC - 0.1, u0 - 0.04)), a = (H, x) => mezcla([x, 0.9, 1.7], [H[0], H[1] + 0.075 + y, H[2] + 0.1], en), re = suave(tramo(s, u1 - 0.5, u1 - 0.02)), ap = suave(tramo(s, u1 + 0.02, u1 + 0.34)); A.manosM(0, [1.05, 0.95, 2.5], a(H1, 0.8), { di: [-0.12, -0.1, -1], pi: [0, -1, 0], fi: 0.12, codo: [0.8, 0.3, 0], Lb: 1.6 }); A.manosM(1, [-0.05, 0.95, 2.5], a(H0, 0.1), { di: [0.1, -0.1, -1], pi: [0, -1, 0], fi: 0.12, codo: [-0.8, 0.3, 0], Lb: 1.6 });
      const R_ = mezcla(mezcla([1.3, 0.9, -2.2], [0.98, 0.4, -1.12], re), [H1[0] + 0.04, H1[1] + 0.165, H1[2] - 0.03], ap); A.manosM(2, [1.35, 0.9, -2.9], R_, { di: mezcla([-0.7, -0.2, 0.6], [-0.6, -0.1, 0.75], ap), pi: [0, -1, 0], fi: lerp(0.15, 0.4, ap), codo: [0.6, 0.4, 0], Lb: 1.5 }); }
    A.pincel(une({ t: s, x: de ? -0.46 : -0.02, y: 0, z: de ? -1.0 : -1.12, esc: de ? 0.62 : 0.56, ry: de ? 0.25 : 0, gota: 0.4, incl: 0.1, mi: [0.5, 0.35, 0.3], md: [-0.5, 0.35, 0.3] }, !de ? (s < tH ? une({}, ASOM, { my: -0.9, mx: -0.3, abre: 1.1, bd: 0.02, bu: 0.008 }) : une({}, BIEN, { my: -0.8, mx: 0.6 })) : mix(une({}, BIEN, { my: -0.7, mx: 0.7 }), { abre: 0.9, my: -0.35, mx: 0.8, cejaA: 1.3, cejaT: -0.9, bw: 0.06, bc: 0.03, bu: 0.004, bd: 0.006, rubor: 1 }, sq)));
    if (!de) camara(W, via(s, [[0, [0, 3.0, 3.35], [0, 0.06, -0.02]], [tK, [0, 3.0, 3.25], [0, 0.06, -0.02], 'r'], [tK + 0.18, [0, 3.05, 3.4], [0, 0.06, -0.02], 'g'], [tB, [0.05, 2.9, 3.15], [0.05, 0.08, -0.02], 'r']]), sacude(s, [[tK, 0.025]])); else camara(W, via(s, [[tC, [0.0, 3.2, 2.8], [0.0, 0.12, -0.24]], [D + 0.3, [-0.03, 3.0, 2.2], [-0.03, 0.16, -0.5], 'r']]), [0, 0, 0]);
    if (!de) { golpeT('p1', 'LO  QUE  DÉ', s, t0, { px: 540, py: 1316, d: 1.5, alto: 112, max: 900, rz: 0.012, mat: BLAN[0] }, 10, 12); golpeT('p2', 'LA  IMAGEN', s, t0 + 0.16, { px: 540, py: 1466, d: 1.48, alto: 128, max: 900, rz: 0.012, mat: AMAR[0] }, 11, 12); } return;
  }
  // ——— la pared y la imagen
  A.patio(); const pi_ = tramo(s, w0, w0 + 0.62), sale_ = suave(tramo(s, t1 - 0.02, t1 + 0.26)), ho = suave(tramo(s, w0 + 0.66, w0 + 0.92)), SX = 0.27, SY = 1.02, an = PI / 2 + 6.283 * 1.25 * pi_, B0 = [-0.56, 0, 0.75], tip = [SX + 0.4 * Math.cos(an), SY + 0.4 * Math.sin(an)], th = 0.95 - 0.2 * Math.cos(an), Bp = [tip[0] - 1.06 * Math.sin(th), tip[1] - 1.06 * Math.cos(th), 0.42], ll = suave(tramo(s, tB + 0.02, w0)), B = mezcla(mezcla([-0.95, 0, 0.8], Bp, ll), B0, ho), ES_ = [0.12, 0.62 + 0.02 * Math.sin(s * 5), 1.12];
  A.muro({ x: 0.15, z: 0, pinta: s < w0 ? 0 : 0.35 + 0.65 * pi_, est: s > t1 - 0.02 ? [lerp(0.12, ES_[0] - 0.15, sale_), lerp(1.02, ES_[1], sale_) + 0.3 * Math.sin(PI * sale_), lerp(0.16, ES_[2], sale_), -0.2 * sale_ + 0.05 * Math.sin(s * 4) * sale_, lerp(1, 0.78, sale_), 0, 0.12 * sale_] : null }); if (s > w0 && pi_ < 1) [0, 1, 2, 3, 4].forEach(i => A.plas(s, w0 + 0.12 * i, [SX + 0.4 * Math.cos(PI / 2 + 6.283 * 1.25 * 0.12 * i / 0.62), SY + 0.4 * Math.sin(PI / 2 + 6.283 * 1.25 * 0.12 * i / 0.62), 0.3], 0.3, 7)); if (s > t1) F.chispas(s, t1, [SX, SY, 0.4], 0.4, 14);
  const pal = suave(tramo(s, t2 - 0.3, t2)), tap = s > t2 ? 0.07 * Math.abs(Math.sin((s - t2) * 8.5)) * (1 - tramo(s, t2 + 0.7, t2 + 0.8)) : 0; if (pal > 0) C.manos(1, [2.3, 0.75, 1.5], mezcla([2.0, 1.2, 1.1], [0.93, 1.2, 0.235 + tap], pal), { di: [-0.62, 0.8, 0], pi: [0, 0, -1], fi: 0, codo: [0.3, -0.5, 0.5], Lb: 1.5 }); const mira = s > t2 - 0.1;
  A.pincel(une({ t: s, x: B[0], y: B[1] + 0.12 * Math.sin(PI * ho), z: B[2], esc: 0.78, rz: -th * ll * (1 - ho), ry: 0.12 * ho, gota: pi_ > 0 && pi_ < 1 ? 0 : 0.35, mundo: ho > 0.9 && sale_ > 0.2 ? 1 : 0 }, ho > 0.9 && sale_ > 0.2 ? { mi: [ES_[0] - 0.02, ES_[1] - 0.3, ES_[2] - 0.02], md: [ES_[0] - 0.42, ES_[1] - 0.14, ES_[2] + 0.02], di: [0.6, 0.5, 0.3], dd: [0.7, 0.4, 0.3], pi: [-0.3, 0.6, 0.4], pd: [0.4, 0.4, 0.4], fi: 0.3, fd: 0.3 } : { mi: [0.42, 0.5, 0.3], md: [-0.42, 0.5, 0.3] }, ho < 0.5 ? une({}, APLI, { lengua: 1 }) : mira ? une({}, ASOM, { mx: 0.9, my: 0.8, abre: 1.15, pup: 0.9 }) : une({}, BIEN, { feliz: s > t1 + 0.1 ? 1 : 0, mx: 0.5, my: 0.2, bw: 0.09, bd: 0.055 })));
  camara(W, via(s, [[tB, [0.06, 1.3, 4.9], [0.03, 0.72, 0]], [t1 - 0.04, [0.02, 1.28, 4.65], [0.02, 0.74, 0], 'r'], [t1 + 0.16, [0, 1.3, 4.95], [0.02, 0.69, 0], 'g'], [t2 - 0.04, [0.02, 1.3, 4.8], [0.02, 0.7, 0], 'r'], [t2 + 0.16, [0.07, 1.32, 4.95], [0.06, 0.7, 0], 'g'], [tC, [0.08, 1.3, 4.7], [0.06, 0.71, 0], 'r']]), sacude(s, [[t1, 0.03], [t2, 0.03]]));
  golpeT('q1', 'LA  IMAGEN,  TUYA', s, t1, { px: 540, py: 1330, d: 1.5, alto: 124, max: 930, rz: 0.012, mat: AMAR[0] }, 11, 12); golpeT('q2', 'LA  PARED,  DE  OTRO', s, t2, { px: 540, py: 1466, d: 1.48, alto: 124, max: 930, rz: 0.012, mat: BLAN[0] }, 11, 12);
};

// 4 · La ventana: atardece; dos butacas juntas mirando fuera, su bata en una de ellas y, en el alféizar, el pincel en un vaso, como si fuera una flor. Nada se mueve durante medio segundo. Sin rótulo
const VENT = (A, t, o) => { A.ventana(); A.vaso({ x: 0, y: 0.7, z: -0.05, esc: 0.62, agua: 0xe8b0c0 }); A.pincel(une({ t, x: 0, y: 0.81, z: -0.05, esc: 0.42, sinBrazos: 1, ry: PI, gota: 0.3, pelo: 0.8 }, o || {})); };
const E4 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { tV, tM, tP } = T4(e); if (s < tV) { E3(t, ESC[4].ini - ESC[3].ini + s, ESC[3], W, X, F, K, Q, C, A); return; }
  VENT(A, 0.4 + 0.12 * Math.sin(suave(tramo(s, tM, tP)) * PI)); camara(W, via(s, [[tM, [0, 1.5, 5.5], [0, 1.18, 0]], [tP, [0, 1.46, 4.9], [0, 1.2, 0], 's']]), [0, 0, 0]);
};

// 5 · La vuelta: una mano arrugada le pide ella el cartel, «¿ME HACES UN RETOQUE?», y él le pinta las uñas de colores · y en otra casa, una lavadora con el agua por los tobillos y un destornillador: «ESTO LO ARREGLO YO» · el pincel no puede evitarlo: SOLO UN RETOQUE, se le cae la gota… y saltan los fogonazos. Es el fotograma 0
const E5 = function (t, s, e, W, X, F, K, Q, C, A) {
  const { D, h0, h1, tU, u0, du, tL, tD, tY, tR, tF } = T5(e); if (s < h0) { E4(t, ESC[5].ini - ESC[4].ini + s, ESC[4], W, X, F, K, Q, C, A); return; }
  const fl = (P) => { const u = tramo(s, tF, tF + 0.05) * (1 - suave(tramo(s, tF + 0.07, tF + 0.34))); if (u > 0.01) { const q = X.enPantalla(P[0], P[1], 0.5); X.halo({ x: q[0], y: q[1], z: q[2], esc: 1.5 * (0.6 + 0.4 * u), op: 0.95 * u, color: 0xffffff }); } };
  if (s >= tF + 0.05) { const a = s - D; E0(a, a, ESC[0], W, X, F, K, Q, C, A); camara(W, via(s, [[tF + 0.05, [0, 1.03, 3.0], [0, 0.99, 0]], [D, ...CAM0, 'r']]), [0, 0, 0]); fl([700, 700]); return; }
  if (s < tU) {   // ——— se lo pide alguien
    const gi = suave(tramo(s, h0 + 0.02, h1 + 0.1)), en = suave(tramo(s, h0, h1)), ok = tramo(s, h1 + 0.34, h1 + 0.5), SXg = [0.31, lerp(1.0, 1.585, en), 0.34], b = 0.012 * Math.sin(s * 7); VENT(A, s, une({ ry: lerp(PI, 0.25, gi), sinBrazos: 1, y: 0.81 + 0.05 * Math.sin(PI * tramo(s, h1 + 0.34, h1 + 0.56)), pelo: 1 }, mix(une({}, ASOM, { mx: 0.8, my: 0.5 }), une({}, BIEN, { mx: 0.6, my: 0.3, bw: 0.1, bd: 0.06, bl: 0.5, rubor: 1 }), ok))); A.cartelito(1, { x: SXg[0], y: SXg[1] + b, z: SXg[2], rz: -0.04 + 0.025 * Math.sin(s * 5), esc: 0.5 }); A.manosM(2, [1.15, 0.45, 1.15], [SXg[0] + 0.05, SXg[1] - 0.36 + b, SXg[2] + 0.02], { di: [-0.75, 0.55, 0.1], pi: [-0.4, 0, -0.8], fi: 0.78, codo: [0.4, -0.7, 0] });
    camara(W, via(s, [[h0, [0.16, 1.4, 2.36], [0.16, 1.22, 0]], [tU, [0.17, 1.38, 2.2], [0.17, 1.24, 0], 'r']]), [0, 0, 0]); return;
  }
  if (s < tL) {   // ——— las uñas
    const n = Math.floor((s - u0) / du + 0.35), OR = [2, 1, 0, 3], UN = [0, 1, 2, 3].map(i => (s > u0 + OR.indexOf(i) * du ? [0xff4f7a, 0xffc21e, 0x18b8a8, 0x5a6cf0][i] : null)), fin_ = tramo(s, u0 + 3.6 * du, u0 + 4.1 * du), ale = fin_ * 0.16 * (0.5 + 0.5 * Math.sin(s * 22)); A.ventana(); const M = A.manosM(2, [0.95, 0.35, 0.75], [0.2, 1.06, 0.3], { di: [-0.16, 1, 0.02], pi: [0.05, 0, -1], fi: [ale, 0.02 + 0.5 * ale, ale * 0.8, 0.12], codo: [0.6, -0.6, 0], unas: UN }), k = Math.max(0, Math.min(3, n)), P = M.dedo(OR[k]), P0 = k > 0 ? M.dedo(OR[k - 1]) : [P[0] - 0.32, P[1] + 0.06, P[2]], u = suave(tramo(s, u0 + (k - 0.65) * du, u0 + k * du)), Q_ = mezcla(P0, P, u), th = lerp(1.2, 0.3, fin_), L_ = 0.285, X_ = Q_[0] - L_ * Math.sin(th) + 0.02 * fin_, Y_ = Q_[1] - L_ * Math.cos(th) - 0.13 * fin_ + 0.05 * Math.sin(PI * u) - 0.02 * Math.sin(PI * tramo(s, u0 + k * du - 0.03, u0 + k * du + 0.09));
    A.pincel(une({ t: s, x: X_, y: Y_, z: Q_[2] + 0.05, esc: 0.2, rz: -th, gota: 0, mi: [0.42, 0.55, 0.25], md: [-0.42, 0.55, 0.25] }, fin_ > 0.1 ? une({}, BIEN, { feliz: 1, bw: 0.1, bd: 0.06, bl: 0.5 }) : une({}, APLI, { mx: 0.4, my: 0.8, lengua: 1 }))); [0, 1, 2, 3].forEach(i => { if (s > u0 + i * du) F.chispas(s, u0 + i * du, M.dedo(OR[i]), 0.07, 7); });
    camara(W, via(s, [[tU, [0.08, 1.24, 1.5], [0.08, 1.16, 0]], [tL, [0.09, 1.24, 1.36], [0.09, 1.17, 0], 'r']]), [0, 0, 0]); return;
  }
  // ——— el manitas
  borra(90 * pico(s, tL, 0.05), 0); const en = rebote(tramo(s, tD - 0.02, tD + 0.24)), or = s > tY && s < tR + 0.2, gir = (s - tD) * 9, sb = rebote(tramo(s, tR, tR + 0.24)), Hn = [lerp(1.6, 0.64, en), lerp(0.7, 1.02, en) + 0.02 * Math.sin(s * 9) + (or ? 0.03 * Math.sin(s * 17) : 0), 0.9]; A.lavadora({ t: s, nivel: 0.3, chorro: 1, abre: s < tD ? 1.25 : 1.4, pup: s < tD ? 0.8 : 0.55, mx: s < tD ? 0.5 * Math.sin(s * 5) : s < tR + 0.1 ? 0.85 : -0.8, my: s < tD ? -0.7 : s < tR ? 0 : -0.3, cejaA: 1.4, cejaT: -0.9 });
  C.manos(1, [2.0, 0.7, 2.0], Hn, { di: [-0.55, 0.75, -0.1], pi: [-0.5, -0.1, -0.75], fi: 0.86, codo: [0.5, -0.6, 0.2], Lb: 1.2 }); A.destornillador({ x: Hn[0] - 0.1, y: Hn[1] + 0.17, z: Hn[2] - 0.05, rz: PI + 0.28 + 0.06 * Math.sin(gir), ry: gir, esc: 1.15 });
  if (sb > 0.01) { const PX = -0.33, PY = lerp(-1.0, 0.2, sb), z = s - tR; A.pincel(une({ t: s, x: PX, y: PY + A.LAV.yW(PX, 1.3, s, 0) * 0.6, z: 1.5, esc: 0.72, ry: 0.12, lado: 0.03 * Math.sin(s * 6), gota: lerp(0.4, 1, tramo(z, 0.1, 0.4)), cae: tramo(s, tF - 0.2, tF + 0.1), mi: [0.47, 0.98, 0.26], di: [0, 1, 0.1], pi: [-0.4, 0, 0.8], fi: 0.9, md: [-0.42, 0.5, 0.3], dd: [0.5, 0.6, 0.3], fd: 0.4 }, z < 0.32 ? une({}, BIEN, { mx: 0.9, my: 0.4 }) : une({}, BIEN, { mx: 0, my: 0, cejaT: -0.5, cejaA: 1.3 }))); A.cartelito(0, { x: PX + 0.35, y: PY + 1.16, z: 1.7, rz: -0.05 + 0.03 * Math.sin(s * 7), esc: 0.8 }); if (z < 0.5) A.plas(s, tR + 0.08, [PX, 0.32, 1.5], 0.35, 14); }
  camara(W, via(s, [[tL, [0, 1.45, 4.75], [0, 0.72, 0]], [tD, [0, 1.42, 4.45], [0, 0.74, 0], 'r'], [tD + 0.2, [0.06, 1.42, 4.6], [0.05, 0.74, 0], 'g'], [tR, [0.05, 1.4, 4.35], [0.04, 0.75, 0], 'r'], [tR + 0.24, [-0.02, 1.36, 4.5], [-0.02, 0.76, 0], 'g'], [tF + 0.05, [-0.1, 1.3, 4.15], [-0.08, 0.8, 0], 'r']]), sacude(s, [[tD, 0.03], [tY, 0.02]])); fl([330, 760]);
};
const TRES = function (t, k, s, e, W) { const X = W.X; X.apagar(); W.F.empieza(); W.K.empieza(); W.PIN.cero(); W.PIN.ceroE(); borra(0, 0); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, W.F, W.K, W.Q, W.C, W.PIN); W.K.acaba(); W.F.acaba(); X.cierra(); };

// ——— sonidos: con los mismos instantes que la animación ———
const golpes = (L) => {
  const E = L.escenas, g = [];
  const pon = (k, t, n, vol, fin) => { const x = { t: E[k].ini + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol }; if (fin != null) x.fin = E[k].ini + fin; if (x.fin == null || x.fin > x.t + 0.03) g.push(x); };
  { const { tS, tK, tB, tP, tG } = TI.T0(E[0]);   // cámaras, muy bajitas · cae la gota · el sello, de goma y apagado, que la voz va encima · y el golpe gordo, en el silencio tras «del mundo»
    pon(0, 0.0, 'pin-foto0', 0.045); pon(0, 0.24, 'pin-plic', 0.05); pon(0, tS, 'pin-sello', 0.05); [0.94, 1.5].forEach((q, i) => pon(0, q, `pin-foto${1 - i}`, 0.022)); pon(0, tK, 'pin-grieta', 0.022); pon(0, tB, 'pin-rompe', 0.4, tB + 0.22); void tP; pon(0, tG, 'pin-gato', 0.028); pon(0, 4.54, 'pin-prr', 0.13); }
  { const { t0, a1, a2, tI, tC, d1, d2, tS, p1, p2, p3, tV, tM, tE } = TI.T1(E[1]);   // la campana de la ermita · yeso · dos pinceladas · ¡plas!, en el silencio, y otros dos muy bajos · de cabeza al vaso, en los puntos suspensivos · ¡clin!, la taquilla, antes de «a tres euros»
    pon(1, t0 - 0.06, 'whoosh', 0.1); pon(1, a1, 'pop', 0.035); pon(1, a2, 'pop', 0.035); pon(1, tI - 0.05, 'whoosh', 0.05); pon(1, tI, 'pin-campana', 0.07); pon(1, tI + 0.3, 'pin-yeso', 0.02); pon(1, tC, 'pop', 0.03); pon(1, d1 - 0.06, 'pin-brocha', 0.035); pon(1, d2 - 0.06, 'pin-brocha', 0.035); pon(1, tS - 0.04, 'whoosh', 0.06); pon(1, p1, 'pin-plas0', 0.24); pon(1, p2, 'pin-plas1', 0.045); pon(1, p3, 'pin-plas2', 0.045); pon(1, p2 + 0.1, 'pin-risas', 0.03); pon(1, tV, 'pin-zambulle', 0.24, tV + 0.24); pon(1, tM, 'whoosh', 0.035); pon(1, tM + 0.4, 'pin-bus', 0.03); pon(1, tE, 'pin-caja', 0.24, tE + 0.24); pon(1, tE + 0.36, 'pop', 0.02); }
  { const { q0, tA, m1, m2, r2, m3, tB } = TI.T2(E[2]);   // las entradas, a borbotones, antes de la voz · un golpe de fieltro en el silencio tras «dinero» · manta, sopa, luz · y cinco ventanas que suben
    pon(2, q0 - 0.03, 'pin-entradas', 0.16, 0.42); pon(2, tA - 0.05, 'whoosh', 0.06); pon(2, tA + 0.01, 'pin-calido', 0.17); pon(2, m1 + 0.16, 'pin-manta', 0.03); pon(2, m2, 'pin-sopa', 0.035); pon(2, r2, 'pop', 0.02); pon(2, m3, 'pin-luz', 0.045); pon(2, tB - 0.05, 'whoosh', 0.03); [0, 1, 2, 3, 4].forEach(i => pon(2, tB + 0.06 + 0.16 * (i + 0.4), `pin-v${i}`, i < 4 ? 0.028 : 0.05)); }
  { const { t0, tK, tH, tB, w0, t1, t2, tC, u0, u1 } = TI.T3(E[3]);   // la tarta · pinta la estrella · ¡ping!, se despega, en el silencio · la palma en el ladrillo, en el silencio · el trozo cruza la mesa y, al final, una mano sobre otra
    pon(3, t0 - 0.04, 'pop', 0.06); pon(3, t0 + 0.16, 'pop', 0.03); pon(3, tK - 0.08, 'pin-corta', 0.035); pon(3, tH, 'pin-palmitas', 0.03); pon(3, tB - 0.05, 'whoosh', 0.09); pon(3, w0, 'pin-pinta', 0.03); pon(3, t1, 'pin-despega', 0.26); pon(3, t2, 'pin-palma', 0.27); pon(3, t2 + 0.37, 'pin-palma', 0.03); pon(3, tC - 0.04, 'whoosh', 0.09); pon(3, u0, 'pin-desliza', 0.03); pon(3, u1 + 0.26, 'pin-caricia', 0.09); }
  { const { tV } = TI.T4(E[4]);   // la ventana: cuatro notas de piano en el silencio y nada más
    pon(4, tV + 0.02, 'pin-piano0', 0.15); }
  { const { h0, h1, tU, u0, du, tL, tD, tY, tR, tF, D } = TI.T5(E[5]);   // el final del piano · toc, toc, y el cartel · cuatro uñas, cuatro notas · la lavadora · «esto lo arreglo yo», en el silencio · no puede evitarlo, la gota… y el fogonazo
    pon(5, -0.02, 'pin-piano1', 0.13, h0 + 0.9); pon(5, h0 + 0.02, 'pin-toc', 0.14); pon(5, h1, 'pop', 0.13); pon(5, h1 + 0.34, 'pin-contento', 0.2); pon(5, tU - 0.05, 'whoosh', 0.09); [0, 1, 2, 3].forEach(i => pon(5, u0 + i * du, `pin-una${i}`, 0.2)); pon(5, u0 + 3.7 * du, 'pin-presume', 0.13, tL + 0.1); pon(5, tL - 0.04, 'whoosh', 0.09); pon(5, tL + 0.02, 'pin-agua', 0.032, tF); pon(5, tD, 'pin-destor', 0.04); pon(5, tY, 'dec-golpe', 0.26); pon(5, tR, 'pin-sale', 0.2); pon(5, tR + 0.18, 'pop', 0.1); pon(5, tF - 0.09, 'pin-plic', 0.2); pon(5, tF, 'pin-flash', 0.32); pon(5, D - 0.42, 'pin-foto1', 0.07); }
  return g.sort((x, y) => x.t - y.t);
};

const FILTRO = '<svg width="0" height="0" style="position:absolute"><filter id="bar" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur id="bar-f" stdDeviation="0 0"/></filter></svg>';
const pildoras = {
  'es-ecce-homo': pildora3d({
    slug: 'es-ecce-homo', cuenta: 'es', voz: VOZ_ELEVEN, T: { es: { titulo: 'La peor restauración del mundo dejó +600.000 €', guion: GUION } },
    fijo: () => FILTRO + '<div class="hud i fmt">CASO REAL</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'var SIN_TABLERO = true;\n' + [PAQ, FAM, CAR, CAB, TAC, PIN].map(m => m.SCRIPT).join('\n') + '\n' + TIEMPOS + '\n' + POSES + '\nconst VENT = ' + VENT.toString() + ',\n' + [['TAQUI', TAQUI], ['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, sub: { max: 3, largo: 18 }, cola: 1.45, corte2d: 'seco', pausas: { 1: { frase: 0, dur: 0.25 + TI.X1 }, 4: { frase: 0, dur: 0.25 + TI.X4 }, 5: { frase: 0, dur: 0.25 + TI.X5 } }, sonidos: { escena: null }, texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
