// Formato extenso (≈35 s) · @finanziapp.es (España), en 3D (tres.js + _paquete3d.js + _familia3d.js + _cara3d.js + _cabalgata3d.js + _silla3d.js). Sale el viernes 8-ene-2027.
// es-silla-vacia · HISTORIA REAL: «Seis años sin ir a trabajar. Cobrando. Y nadie se dio cuenta.» Guion, fuentes y portada: guiones/2027-01-es-silla-vacia.md.
// El hombre NO SALE NUNCA (ni dibujado, ni de espaldas, ni en foto): es un hueco. Ni su nombre, ni el de la empresa, ni partidos. Voz ya grabada (VOZ_ELEVEN): no cambiar ni una coma de las frases.
//
// Fuentes (leídas el 25-dic-2026; copias en el taller):
// - CBS News con Associated Press (12-2-2016), que tuvo la sentencia: «didn't appear at its office for up to six years» · «shortly before he was due to receive a plaque recognizing him for 20 years of service» ·
//   la empresa «thought the worker had transferred back to city hall» · «one year of the worker's net pay, the maximum allowed» · «nearly 27,000 euros». https://www.cbsnews.com/news/spain-civil-servant-cadiz-skipped-work-years-repay-salary-fine
// - The Irish Times (12-2-2016): ocupó el puesto en 2004 y el expediente es de 2010. https://www.irishtimes.com/news/world/europe/spanish-civil-servant-fined-for-missing-work-for-six-years-1.2532603
// - RT en español (12-2-2016), que cita a El Mundo: «sostiene que acudió periódicamente», a «un puesto sin tareas reales»; fallo del 20 de enero de 2016. https://actualidad.rt.com/sociedad/199429-espanol-cobrando-trabajar-14
// - Xataka (19-7-2024): 26.920,93 €; «Pensábamos que el gerente de [la empresa del agua] lo supervisaba, pero no era así». https://www.xataka.com/magnet/funcionario-paso-seis-anos-ir-a-trabajar-ganando-37-000-euros-al-ano-se-enteraron-cuando-le-iban-a-dar-premio
// - Estatuto de los Trabajadores, art. 4.2.a: derecho «a la ocupación efectiva» (https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430); empleados públicos, EBEP, art. 14.b (https://www.boe.es/buscar/act.php?id=BOE-A-2015-11719).
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), CAR = require('./_cara3d'), CAB = require('./_cabalgata3d'), SIL = require('./_silla3d');

cuadra('sale el viernes 8/1/2027', new Date(Date.UTC(2027, 0, 8)).getUTCDay(), 5);
cuadra('de 2004 a 2010 son seis años', 2010 - 2004, 6);
cuadra('26.920,93 € son casi 27.000', Math.ceil(26920.93 / 1000) * 1000, 27000);

const TEXTO = `Seis años sin ir a trabajar. Y se enteraron porque le iban a dar una placa. ☕

Pasó en Cádiz, entre 2004 y 2010. Lo mandaron del ayuntamiento a la empresa del agua. El ayuntamiento creía que allí lo supervisaban. Y la empresa del agua creía que había vuelto al ayuntamiento. Nadie preguntó.

Hasta que tocaba darle la placa por veinte años de servicio.

En enero de 2016, el juzgado confirmó la multa: un año de sueldo neto, lo máximo que se podía poner. Casi 27.000 €.

Su versión: que sí iba, aunque no en horario, que lo habían apartado y que no tenía ninguna tarea. Recurrió y perdió. Fue una sanción de empleo, no un delito, y cuando salió la sentencia ya estaba jubilado.

Esto no va de funcionarios. Va de dos despachos que no se llamaron por teléfono.

¿Y si a ti te tienen sin nada que hacer? Eso tampoco vale. La ley te da derecho a la «ocupación efectiva», que es que te den trabajo de verdad (Estatuto de los Trabajadores, art. 4.2.a; para empleados públicos, EBEP, art. 14.b). Pídelo por escrito, guarda la respuesta y consúltalo con tu sindicato o con un abogado.

Mándaselo a quien ha bajado a por un café… y no ha vuelto.

Contenido educativo, no es asesoramiento legal.

Fuentes: CBS News con Associated Press y The Irish Times (12-2-2016), Xataka (2024) y BOE. Consultado el 25-12-2026.

#trabajo #oficina #historiasreales #derechoslaborales #sabiasque`;

const GUION = [
  [0, '*{{6 años|Seis años}}* sin *ir a trabajar*. §*Cobrando*. §Y nadie §se dio *cuenta*.'],
  [1, 'Pasó en *Cádiz*. §El *ayuntamiento* creía §que estaba en la *empresa del agua*. §Y la *empresa del agua*, §que estaba en el *ayuntamiento*.'],
  [2, '¿Cómo lo *descubrieron*? §Le iban a dar una *placa*. §Por *{{20 años|veinte años}}* de *servicio*.'],
  [3, 'El juzgado §confirmó la *multa máxima*: §un *año de sueldo*. §Casi *{{27.000 euros|veintisiete mil euros}}*.'],
  [4, 'Él dijo que §*sí iba*, §pero que no le daban *nada que hacer*. §Y ojo, que eso §*tampoco vale*: §tienes *derecho* §a que te den *trabajo de verdad*.'],
  [5, '*Mándaselo* a quien §ha bajado a por un *café*… §y *no ha vuelto*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .1em; } #sub { text-shadow: 0 2px 14px rgba(0,0,0,.95), 0 0 5px rgba(0,0,0,.9); }
  #sub > div { margin: 0 -90px; padding: 30px 90px; background: radial-gradient(closest-side, rgba(7,11,22,.6) 0%, rgba(7,11,22,.42) 58%, rgba(7,11,22,0) 100%); } #sub .w.luego { opacity: .7; }
  .vin { background: radial-gradient(140% 90% at 50% 48%, transparent 64%, rgba(3,5,12,.26) 100%), linear-gradient(rgba(7,11,22,.66) 0%, rgba(7,11,22,.5) 19%, transparent 32%, transparent 85%, rgba(7,11,22,.42) 100%); }
  .rt { position: absolute; left: 50%; top: 1392px; padding: 11px 32px 16px; border-radius: 22px; background: rgba(9,14,27,.93); border: 4px solid #e2e8f0;
    color: #fff; font-size: 72px; line-height: 1.12; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums; box-shadow: 0 12px 44px rgba(0,0,0,.5); text-align: center; }
  .rt.p { font-size: 56px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #ef4444; background: rgba(52,7,10,.95); } .rt.verde { border-color: #4ade80; }
  .rt .am { color: #ffcf5a; } .rt .ro { color: #ff8379; } .rt .ve { color: #6ef0a0; }
  .nota { position: absolute; left: 50%; top: 1500px; font: 700 32px/1.32 ${MONO}; color: #e3e9f5; background: rgba(7,11,22,.88); border-radius: 12px; padding: 8px 18px; opacity: 0; text-align: center; white-space: nowrap; }
  .bo { position: absolute; left: 50%; top: 1420px; padding: 14px 38px 20px; border-radius: 46px; background: #fffdf6; border: 7px solid #20243a; color: #20243a; font-size: 74px; line-height: 1.08; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; text-align: center; box-shadow: 0 12px 40px rgba(0,0,0,.35); }
  .bo:before { content: ''; position: absolute; left: var(--c, 50%); top: -47px; border: 23px solid transparent; border-bottom-color: #20243a; } .bo:after { content: ''; position: absolute; left: calc(var(--c, 50%) + 8px); top: -28px; border: 15px solid transparent; border-bottom-color: #fffdf6; }
  .bo.ab:before { top: auto; bottom: -47px; border-bottom-color: transparent; border-top-color: #20243a; } .bo.ab:after { top: auto; bottom: -28px; border-bottom-color: transparent; border-top-color: #fffdf6; } .bo .ro { color: #c9152c; }
  .flash { position: absolute; inset: 0; background: #fff; opacity: 0; }
`;
const nota = (txt, st) => `<div class="nota" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`, rt = (cls, txt, st) => `<div class="rt ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`, bo = (cls, txt, st) => `<div class="bo ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;

const ESCENAS = [
  // 0 · La silla vacía, ¿Y ESTE?, el cartelito y la araña que lo lee
  { html: () => `<div class="flash"></div>` },
  // 1 · Dos edificios al teléfono de latas
  { html: () => rt('amb', 'CÁDIZ, <span class="am">2004-2010</span>', 'top:1436px') + bo('', 'ESTÁ <span class="ro">CONTIGO</span>', 'top:1432px;--c:44%') + bo('', 'NO, <span class="ro">CONTIGO</span>', 'top:1466px;--c:50%'),
    anim: function (s, e, el) { const q = T1(e), r = el.querySelector('.rt'), b = el.querySelectorAll('.bo'); ver(r, s, X0 + 0.12, q.tY - 0.06); ver(b[0], s, q.tY + 0.62, q.tE - 0.05); ver(b[1], s, q.tE + 0.3, q.tW - 0.04); } },
  // 2 · La placa, la puerta y el cartel del revés
  { html: () => '' },
  // 3 · El mazo y la cifra
  { html: () => rt('amb p', 'UN AÑO DE SUELDO, <span class="am">LO MÁXIMO</span>', 'top:1448px') + nota('Sentencia de enero de 2016', 'top:1548px'),
    anim: function (s, e, el) { const q = T3(e); ver(el.querySelector('.rt'), s, q.tN + 0.05); ver(el.querySelector('.nota'), s, q.tN + 0.4); } },
  // 4 · La bandeja de tareas
  { html: () => rt('roja', '<span class="ro">TAMPOCO</span> VALE', 'top:1480px') + rt('verde p', 'TIENES DERECHO A QUE<br><span class="ve">TE DEN TRABAJO</span>', 'top:1388px') + nota('Estatuto de los Trabajadores, art. 4.2.a', 'top:1544px'),
    anim: function (s, e, el) { const q = T4(e), r = el.querySelectorAll('.rt'); ver(r[0], s, q.tV, q.tH - 0.02); ver(r[1], s, q.tP + 0.1); ver(el.querySelector('.nota'), s, q.tP + 0.4); } },
  // 5 · La placa se la queda ella; ¿me he perdido algo?; y vuelta a empezar
  { html: () => rt('amb', 'MÁNDASELO A TU<br><span class="am">COMPAÑERO DE MESA</span>', 'top:1380px;font-size:62px') + bo('ab', '¿ME HE PERDIDO ALGO?', 'left:55%;top:516px;font-size:66px;--c:74%'),
    anim: function (s, e, el) { const q = T5(e); ver(el.querySelector('.rt'), s, 0.25, q.tM - 0.1); ver(el.querySelector('.bo'), s, q.tM + 0.3, q.tG - 0.04); } }
];

// ——— instantes de cada escena: los usan la animación (en la página) y los sonidos (aquí) ———
const TIEMPOS = `
const TQ = 0.28, X0 = 0.8, X1 = 0.65, X2 = 0.85, ANG = 0.62;   // rótulo del gancho · colas de las escenas 0, 1 y 2 dentro de la siguiente (la voz espera) · giro de la silla en el fotograma 0
const T0 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { tM: 1.14, tN: M[0] + 0.02, tC: M[0] + 0.3, tA: M[1] + 0.06, tL: R[R.length - 1].ini + 0.1 }; };
const T1 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { tY: M[0] - 0.08, tE: M[2] - 0.06, tW: R[R.length - 1].ini - 0.12 }; };
const T2 = (e) => { const M = e.seg[0].marcas; return { tP: M[0] - 0.08, tD: M[1] - 0.06, tF: M[1] + 0.68, tS: M[1] + 1.25 }; };
const T3 = (e) => { const M = e.seg[0].marcas; return { tG: M[0] - 0.05, tN: M[1] - 0.04, tC: M[2] + 0.02 }; };
const T4 = (e) => { const M = e.seg[0].marcas, R = e.seg[0].res; return { tB: M[1] - 0.06, tO: M[2] - 0.06, tV: M[3], tH: M[4] - 0.12, tP: M[4] + 0.42, R }; };
const T5 = (e) => { const M = e.seg[0].marcas, D = e.fin - e.ini, f = e.seg[0].ini + e.seg[0].dur; return { D, tV: M[1], tM: f + 0.1, tG: D - 1.25 }; };
`;
const TI = new Function(TIEMPOS + 'return { TQ, X0, X1, X2, ANG, T0, T1, T2, T3, T4, T5 };')();

// ——— ayudas de la página ———
const POSES = `
const LIENZO = document.getElementById('c3d'), borra = (h, v) => { const a = Math.round(h || 0), b = Math.round(v || 0), f = document.getElementById('bar-f'); if (a < 2 && b < 2) { if (LIENZO.style.filter) LIENZO.style.filter = ''; return; } f.setAttribute('stdDeviation', a + ' ' + b); LIENZO.style.filter = 'url(#bar)'; };
const pico = (s, t0, d) => Math.max(0, 1 - Math.abs(s - t0) / d), une = Object.assign, mix = (a, b, u) => { const m = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k], y = b[k]; m[k] = Array.isArray(x) && Array.isArray(y) ? mezcla(x, y, u) : typeof x === 'number' || typeof y === 'number' ? lerp(x == null ? (W3.K.DEF[k] || 0) : x, y == null ? (W3.K.DEF[k] || 0) : y, u) : u < 0.5 ? x : y; } return m; };
const AMAR = [W3.X.pulido(0xffb300, { roughness: 0.3, envMapIntensity: 0.4, emissive: 0xd98400, emissiveIntensity: 0.62 })], TINTA = new W3.X.T.MeshBasicMaterial({ color: 0x1a1430 });
const MUDAS = new Set(), muda = (m) => { if (!MUDAS.has(m)) W3.S.traverse(o => { if (o.isMesh && o.material === m) { o.castShadow = false; MUDAS.add(m); } }); };
const golpeT = (k, txt, s, t0, o, w, n) => { if (s < t0 - 0.13) return; W3.X.cae(k, txt, s, t0, o); const N = n || 12; for (let i = 0; i < N; i++) { const a = i / N * 6.2832; W3.X.cae(k + 'o' + i, txt, s, t0, Object.assign({}, o, { px: o.px + w * Math.cos(a), py: o.py + w * Math.sin(a), d: o.d + 0.035, mat: TINTA })); } muda(TINTA); };
// caras de la silla (metros del respaldo)
const APURO = { abre: 1.1, cejaA: 0.8, cejaT: -0.55, bw: 0.085, bc: -0.014, bo: 0.004 }, SUSTO = { abre: 1.3, ojoG: 1.14, pup: 0.55, cejaA: 1.3, cejaT: -0.4, bw: 0.05, bu: 0.018, bd: 0.03, bc: 0 }, FALSA = { abre: 0.95, cejaA: 0.9, cejaT: -0.5, bw: 0.125, bu: 0.012, bd: 0.022, bc: 0.03, bt: 0.95 }, SILBA = { abre: 0.85, my: 0.75, cejaA: 0.8, bw: 0.026, bu: 0.013, bd: 0.013, bc: 0 }, CONTENTA = { feliz: 1, cejaA: 0.8, bw: 0.13, bu: 0.008, bd: 0.07, bt: 0.35, bl: 0.45, bc: 0.03 };
// el despacho de siempre: calendario, montones de nóminas y la silla en su sitio
const CAM0 = [[0, 1.32, 2.65], [0, 0.86, -0.1]], ZS = -0.3, MUG = [0.36, 0.42];
const FONDO = (t, L, o) => { o = o || {}; L.despacho(une({ web: 1 }, o)); L.motas(t); if (!o.sinCal) L.calendario({ x: -0.66, y: 1.34, z: -1.52, i: o.anio == null ? 6 : o.anio }); };
// el arranque: s0 = 0 es el fotograma 0; s0 < 0, el final del vídeo. La silla frena su giro y se queda de cara.
const giroIni = (s0) => ANG * Math.pow(1 - tramo(s0, 0, 0.36), 2) - 0.05 * Math.sin(PI * tramo(s0, 0.3, 0.55));
const NOMI = (s, L, x, n) => { const y = L.nominas(n, [x, L.YD, 0.4]); L.sobre(0, { x: x, y: y + 0.005, z: 0.4, ry: 0.12 }); return y; };
`;

// 0 · Gancho: 0,00 la silla gira sola hasta quedarse de cara · 0,28 6 AÑOS SIN IR A TRABAJAR · 1,14 ¿Y ESTE?, respingo · 1,72 otra nómina · 2,0 HA BAJADO A POR CAFÉ · 2,56 la araña se pone las gafas, lee y nos mira
const E0 = function (t, s, e, W, X, F, K, Q, L) {
  const { tM, tN, tC, tA, tL } = T0(e), fin = e.fin - e.ini - 0.3 + X0, vi = Math.exp(-Math.max(0, s - TQ) * 9) * (s > TQ ? 1 : 0) * Math.sin(s * 70), cer = suave(tramo(s, tA - 0.02, tA + 0.4));
  FONDO(t, L); L.hojas(s + 0.5, 0, 0.16, [-0.66, 1.32, -1.5]); camara(W, via(s, [[0, CAM0[0], CAM0[1]], [tM, [0.0, 1.3, 2.52], [0, 0.87, -0.1], 'r'], [tA, [0.02, 1.28, 2.44], [0.01, 0.88, 0], 'r'], [tA + 0.42, [0.07, 1.17, 2.0], [0.06, 0.94, 0.3], 'g'], [tL, [0.08, 1.165, 1.93], [0.07, 0.942, 0.31], 'r'], [tL + 0.2, [0.23, 1.1, 1.44], [0.225, 0.925, 0.36], 'g'], [fin, [0.255, 1.09, 1.32], [0.25, 0.925, 0.37], 'r']]), sacude(s, [[TQ, 0.045], [TQ + 0.14, 0.05]]));
  const re = s > tM ? Math.exp(-(s - tM) * 6) : 0, lad = -0.13 * suave(tramo(s, tM, tM + 0.22)) * (1 - cer * 0.4), sac = rebote(tramo(s, tC, tC + 0.26)), web = 1 - suave(tramo(s, tM + 0.1, tM + 0.3)), P = s < tM ? une({}, APURO, { mx: 0.05 - 1.05 * giroIni(s), my: 0.05, abre: s > TQ && s < TQ + 0.4 ? 1.25 : 1.05 * K.parpadea(s, 1.9) }) : s < tC ? une({}, SUSTO, { mx: 0.75, my: 0.15 }) : une({}, FALSA, { mx: cer > 0.5 ? 0.75 : 0.8 * Math.sin((s - tC) * 8), my: cer > 0.5 ? -0.35 : 0.1, abre: 1.0 * K.parpadea(s, 0.7), ojoG: 1.04 });
  L.silla(une(P, { x: lad, z: ZS, gir: giroIni(s), web, webC: 1, t, salta: 0.06 * Math.abs(vi) + 0.09 * Math.sin(PI * tramo(s, tM, tM + 0.2)), aplasta: 1 + 0.08 * re * Math.sin((s - tM) * 30), rueda: s * 6, mundo: 1, mi: sac > 0.02 ? [lad + 0.14, lerp(0.3, 0.64, sac), 0.29] : [lad + 0.43, 0.775, ZS + 0.17], di: sac > 0.02 ? [-0.6, 0.8, 0.1] : [0, -0.16, 1], pi: sac > 0.02 ? [0, 0, -1] : [0, -1, 0], fi: sac > 0.02 ? 0.75 : 0.4, md: s > tM && s < tM + 0.34 ? mezcla([lad - 0.43, 0.9, ZS + 0.2], [lad - 0.2, 0.7, ZS - 0.3], suave(tramo(s, tM + 0.06, tM + 0.28))) : [lad - 0.43, 0.775, ZS + 0.17] }));
  if (sac > 0.02) L.cartel({ x: lad + 0.09, y: lerp(0.3, 0.69, sac), z: 0.33, rz: 0.03 + 0.12 * (1 - sac) + 0.012 * Math.sin(s * 21) });
  // otra nómina más, sobre el montón
  const y0 = NOMI(s, L, -0.49, 32); if (s > tN - 0.24) { const u = tramo(s, tN - 0.24, tN); L.sobre(1, { x: -0.49, y: y0 + 0.012 + 0.9 * (1 - u) * (1 - u) * (s < tN ? 1 : 0), z: 0.4, ry: -0.2, rx: 0.5 * (1 - u) }); F.chispas(s, tN, [-0.46, y0 + 0.03, 0.5], 0.3, 8); }
  // «¿Y ESTE?»
  if (s > tM - 0.02 && s < tA + 0.1) { const u = rebote(tramo(s, tM - 0.02, tM + 0.22)) * (1 - suave(tramo(s, tA - 0.16, tA + 0.08))), gp = s > tM + 0.3 ? 0.012 * Math.abs(Math.sin((s - tM) * 13)) : 0, x = lerp(1.2, 0.36, u); L.quien({ x, y: 1.2 + gp, z: 0.14, ry: -0.16, rz: -0.05 }); L.manos(0, [x + 0.9, 0.62, 0.3], [x + 0.17, 1.03 + gp, 0.08], { di: [-0.6, 1, 0], pi: [0, 0, 1], fi: [0.2, 0.2, 0.2, 0.2] }); }
  // taza y araña
  const sus = s > TQ && s < TQ + 0.75 ? 1 : 0, baja = tramo(s, tM - 0.02, tM + 0.16) * (1 - suave(tramo(s, tA + 0.04, tA + 0.3))), gaf = rebote(tramo(s, tA + 0.42, tA + 0.62)), mira = suave(tramo(s, tL, tL + 0.12)), q = (s - tA - 0.6) * 1.9, lee = q > 0 ? (q % 1) : 0, sal = 0.05 * Math.abs(vi);
  L.taza({ x: MUG[0], y: L.YD + sal, z: MUG[1], web: 1, esc: 1.25, rz: 0.12 * vi }); if (baja < 0.98) L.arana(une(sus ? { abre: 1.3, pup: 0.5, bw: 0.009, bu: 0.004, bd: 0.006 } : mira > 0.5 ? { abre: s > tL + 0.62 && s < tL + 0.72 ? 0.05 : 0.62, bw: 0.013, bc: -0.002 } : s > tA ? { abre: 1.0, mx: -1 + 0.95 * lee, my: q > 1 ? -0.25 : 0.1, bw: 0.008 } : { abre: 0.85, mx: -0.3, bw: 0.012, bc: 0.004 }, { x: MUG[0] + 0.004, y: L.YD + 0.16 - 0.11 * baja + sal * 1.4, z: MUG[1] + 0.02, t, esc: 1.42, gaf, agarra: sus, ry: s > tA ? -0.35 * (1 - mira) : 0, cabZ: mira > 0.5 ? 0.1 : 0 }));
  if (s > tC + 0.1) [0, 1, 2].forEach(i => { const u = ((s - tC) * 1.3 + i * 0.37) % 1, P = L.SIL.en([(i % 2 ? 1 : -1) * 0.3, 0.2 - 0.34 * u, 0.1]); K.gota(K.AGU, P[0], P[1], P[2], { esc: 1.0 * Math.min(1, u * 6) * (1 - u * u) }); });
  if (s < tM + 0.4) { const d = 5600 * Math.pow(Math.max(0, s - tM + 0.02), 2); golpeT('q1', '6 AÑOS', s, TQ, { px: 540, py: 1318 + d, d: 1.55, alto: 214, max: 900, rz: 0.02, mat: AMAR[0] }, 13, 14); golpeT('q2', 'SIN IR A TRABAJAR', s, TQ + 0.14, { px: 540, py: 1484 + d * 1.15, d: 1.55, alto: 122, max: 985, rz: 0.02, mat: AMAR[0] }, 11, 12); }
};

// ——— los dos edificios al teléfono de latas ———
const DUO = function (t, s, X, F, K, Q, L, o) {
  L.costa({}); const la = o.la || [0.5, 0.6, 0.66], lb = o.lb || [-0.5, 0.52, 0.66];
  Q.ayunta(une({ abre: 0.95 * K.parpadea(s, 0.2) }, o.a, { x: -1.14, z: -0.5, ry: 0.2, hora: 0.6 + 0.35 * s, mi: [la[0] + 0.05, la[1] - 0.13, la[2]], di: [-0.35, 1, 0.1], pi: [-1, 0, 0.3], fi: 0.6 })); L.empresa(une({ abre: 0.95 * K.parpadea(s, 1.1) }, o.b, { x: 1.14, z: -0.5, ry: -0.2 + (o.niega || 0), md: [lb[0] - 0.05, lb[1] - 0.13, lb[2]], dd: [0.35, 1, 0.1], pd: [1, 0, 0.3], fd: 0.6 }));
  const A = Q.AYU.en(la), B = L.EMP.en(lb), G = L.EMP.en('grifo'), u = (s * 0.9) % 1; L.lata(0, { x: A[0], y: A[1], z: A[2], rz: PI, ry: 0.2 }); L.lata(1, { x: B[0], y: B[1], z: B[2], ry: -0.2 }); L.cuerda([A[0] + 0.09, A[1], A[2]], [B[0] - 0.09, B[1], B[2]], { cae: 0.05, onda: o.onda || 0, t, dir: o.dir || 1 }); K.gota(K.AGU, G[0], G[1] - 0.02 - (u > 0.5 ? 1.6 * (u - 0.5) * (u - 0.5) * 2 : 0), G[2], { esc: 2.3 * Math.min(1, u * 2.4) });
};
const HABLA = (s, f) => ({ bw: 0.19, bu: 0.012, bd: 0.03 + 0.09 * Math.abs(Math.sin(s * f)), bt: 0.35, bl: 0.45, bc: 0.02 });

// 1 · «Está contigo» · «No, contigo» · los dos nos miran; la silla silba y a la taza le sale un champiñón
const E1 = function (t, s, e, W, X, F, K, Q, L) {
  if (s < X0) return E0(t, ESC[1].ini - ESC[0].ini + s, ESC[0], W, X, F, K, Q, L);
  const { tY, tE, tW } = T1(e), D = e.fin - e.ini - 0.3 + X1, tC = tW + 0.62; borra(120 * Math.max(pico(s, tE, 0.06), 0.6 * pico(s, tY, 0.05)), 0);
  camara(W, s < tW ? via(s, [[X0, [0.05, 1.75, 8.3], [0, 1.42, -0.4]], [tY - 0.02, [0, 1.7, 7.9], [0, 1.4, -0.4], 'r'], [tY + 0.2, [-0.82, 1.42, 3.85], [-0.96, 1.26, -0.4], 'g'], [tE - 0.05, [-0.76, 1.4, 3.6], [-0.95, 1.24, -0.4], 'r'], [tE + 0.12, [0.82, 1.36, 3.85], [0.96, 1.14, -0.4], 'g'], [tW, [0.76, 1.34, 3.65], [0.95, 1.12, -0.4], 'r']]) : via(s, [[tW, [0, 1.75, 8.35], [0, 1.4, -0.4]], [tC - 0.03, [0, 1.73, 8.1], [0, 1.38, -0.4], 'r'], [tC + 0.24, [0.05, 0.86, 2.98], [0.02, 0.69, 1.3], 'g'], [D, [0.06, 0.84, 2.84], [0.03, 0.69, 1.3], 'r']]));
  const ya = suave(tramo(s, tW + 0.2, tW + 0.32)), ta = s > tY && s < tE, te = s > tE && s < tW, FLI = { abre: 1.12, pup: 0.75, mx: 0, my: -0.1, cejaA: 1.1, bw: 0.12, bc: -0.01 };
  DUO(t, s, X, F, K, Q, L, { onda: ta || te ? 0.022 : 0.004, dir: ta ? 1 : -1, niega: te ? 0.09 * Math.sin((s - tE) * 16) * Math.exp(-(s - tE) * 1.1) : 0, a: ya > 0.5 ? FLI : ta ? une(HABLA(s, 17), { mx: 0.6, cejaA: 0.5 }) : une({ mx: 0.65, bw: 0.16, bc: 0.03, cejaA: 0.4 }, te ? { cejaA: 1, cejaT: -0.3, bc: -0.02 } : {}), b: ya > 0.5 ? FLI : te ? une(HABLA(s, 19), { mx: -0.6, cejaA: 0.2, cejaT: 0.55, enf: 0.25, mi: [1.02, 1.12, 0.5], di: [0.35 * Math.sin(s * 15), 1, 0.1], pi: [0, 0, 1], fi: [0.8, 0, 1, 1] }) : { mx: -0.65, bw: 0.16, bc: 0.02, cejaA: 0.5 } });
  // la silla, en medio y silbando
  const pl = rebote(tramo(s, tC + 0.34, tC + 0.56)), ve = suave(tramo(s, tC + 0.4, tC + 0.5)) * (1 - suave(tramo(s, tC + 0.82, tC + 0.94))), ZQ = 1.35, h = [0.4, 0.9, 0.42]; if (s > tY + 0.1 && s < tW - 0.01) return; L.silla(une({}, s > tC + 0.86 ? FALSA : SILBA, ve > 0.5 ? { my: -0.2, mx: 0.9, abre: 1.2, cejaA: 1.2 } : s > tC + 0.86 ? { mx: 0 } : { mx: 0.5 * Math.sin(s * 2.4) }, { x: -0.04, z: ZQ, esc: 0.6, gir: 0.2 * Math.sin(s * 2.1), t, webC: 1, lado: 0.05 * Math.sin(s * 5), rueda: s, mi: h, di: [0.2, 1, 0.3], pi: [-0.3, 0, 1], fi: 0.55 })); const m = L.SIL.en('mi'); L.taza({ x: m[0] + 0.005, y: m[1] - 0.03, z: m[2] + 0.045, web: 1 - pl, c1: pl, esc: 0.92, ry: 0.1 }); F.chispas(s, tC + 0.36, [m[0], m[1] + 0.15, m[2] + 0.1], 0.3, 10);
  if (s < tC + 0.8) [0, 1].forEach(i => { const u = (s * 0.8 + i * 0.5) % 1, B = L.SIL.en([0.02, -0.17, 0.12]); Q.suelta(i ? '♪' : '♫', '#c9152c', { x: B[0] + 0.12 + 0.14 * u, y: B[1] + 0.08 + 0.3 * u, z: B[2] + 0.1, esc: 0.26 * Math.sin(PI * Math.min(1, u * 1.1)) + 0.001, rz: 0.3 * Math.sin(u * 9 + i) }); });
};

// 2 · La placa viaja muy orgullosa · se abre la puerta: no hay nadie · se le desinfla el matasuegras · y el cartel, del revés
const E2 = function (t, s, e, W, X, F, K, Q, L) {
  if (s < X1) return E1(t, ESC[2].ini - ESC[1].ini + s, ESC[1], W, X, F, K, Q, L);
  const { tP, tD, tF, tS } = T2(e), D = e.fin - e.ini - 0.3 + X2, ORG = { abre: 0.55, cejaA: 1.1, bw: 0.062, bc: 0.026, my: 0.2 };
  const pas = () => { L.pasillo({}); [[-0.5, 2.55], [-2.2, 2.65], [-3.9, 2.7]].forEach(([z, y], i) => L.guirnalda(i, [-1.32, y, z], [1.32, y, z], 0.24, t)); };
  if (s < tD) {   // ——— el pasillo
    const z = lerp(-4.4, -0.15, 1 - Math.pow(1 - tramo(s, X1, tP + 0.1), 1.8)), so = Math.max(rebote(tramo(s, tP + 0.42, tP + 0.56)) * (1 - tramo(s, tP + 0.7, tP + 0.8)), rebote(tramo(s, tP + 0.86, tP + 1.0)) * (1 - 0.0 * s)), br = 0.012 * Math.abs(Math.sin(s * 14)) * (z < -0.2 ? 1 : 0); pas(); camara(W, via(s, [[X1, [0.34, 1.5, 3.0], [0.02, 1.12, -0.8]], [tP, [0.26, 1.42, 2.62], [0, 1.04, -0.15], 'r'], [tP + 0.2, [0.14, 1.16, 1.42], [0, 0.965, -0.1], 'g'], [tD, [0.08, 1.13, 1.28], [0, 0.965, -0.1], 'r']]));
    L.carrito({ x: 0, y: br, z, rueda: -z / 0.075 }); L.placa(une({}, ORG, so > 0.2 ? { bw: 0.02, bc: 0, abre: 0.9, cejaA: 1.3, rubor: 1 } : {}, { x: 0, y: 0.65 + br, z, lado: 0.05 * Math.sin(s * 5), aplasta: 1 + 0.03 * Math.sin(s * 10) + 0.05 * so, mi: [0.44, -0.15, 0.12], md: [-0.44, -0.15, 0.12], fi: 0.9, fd: 0.9, t })); L.globo(0, { x: -0.46, y: 1.52 + br, z: z - 0.1, rz: 0.08 * Math.sin(s * 3) }); L.globo(1, { x: 0.46, y: 1.56 + br, z: z - 0.1, rz: 0.08 * Math.sin(s * 3 + 1) });
    if (s > tP + 0.2) { const b = L.PLC.en('boca'); L.matasuegras({ x: b[0], y: b[1] - 0.012, z: b[2] + 0.02, rx: -0.16, ry: 0.8, u: so, esc: 0.9 }); } F.chispas(s, tP + 0.2, [0.22, 1.12, 0], 0.4, 12); F.confeti(s, X1 + 0.1, [-0.5, 1.4, -0.6], 1.0, 60, 2.6); F.confeti(s, tP + 0.42, [0.0, 1.1, 0.3], 0.9, 50, 2.2); return;
  }
  if (s >= tF && s < tS) {   // ——— la cara de la placa
    const u = tramo(s, tF + 0.02, tF + 0.42), z = -0.15; pas(); camara(W, via(s, [[tF, [-0.12, 1.14, 1.36], [0, 0.96, -0.1]], [tS, [-0.08, 1.13, 1.22], [0, 0.96, -0.1], 'r']])); L.carrito({ x: 0, z }); L.placa(une({}, u < 0.55 ? { abre: 1.15, pup: 0.7, cejaA: 1.2, bw: 0.02, bc: 0 } : { abre: 0.7, cejaA: 0.2, cejaT: -0.3, bw: 0.045, bc: -0.014, bo: 0.003 }, { x: 0, y: 0.65, z, lado: 0.09 * u, aplasta: 1 - 0.05 * u, mi: [0.4, -0.26, 0.12], md: [-0.4, -0.26, 0.12], t, rubor: 0.7 * (1 - u) })); const b = L.PLC.en('boca'); L.matasuegras({ x: b[0], y: b[1] - 0.012, z: b[2] + 0.02, rx: -0.16 + 0.5 * u, ry: 0.8, u: 1 - 0.7 * u, cae: Math.min(1, u * 1.8), esc: 0.9 }); L.globo(0, { x: -0.46, y: 1.52 - 0.12 * u, z: z - 0.1 }); L.globo(1, { x: 0.46, y: 1.56 - 0.12 * u, z: z - 0.1 }); return;
  }
  // ——— el despacho, visto desde la puerta
  const cer = s >= tS, ab = 1.78 * rebote(tramo(s, tD + 0.04, tD + 0.34)), dar = suave(tramo(s, tS + 0.66, tS + 0.86)), tem = (1 - dar) * 0.05 * Math.sin(s * 46); FONDO(t, L); NOMI(s, L, cer ? -0.54 : -0.49, 38); if (!cer) L.marco({ abre: ab });
  camara(W, cer ? via(s, [[tS, [0.1, 1.24, 2.3], [0.06, 0.92, 0]], [D, [0.08, 1.2, 2.02], [0.06, 0.92, 0], 'r']]) : via(s, [[tD, [0.02, 1.46, 4.5], [0.02, 1.0, 0]], [tD + 0.3, [0.02, 1.42, 4.05], [0.02, 0.97, 0], 'r'], [tF, [0.02, 1.36, 3.0], [0.02, 0.95, 0], 'r']]), sacude(s, [[tD + 0.2, 0.03]]));
  const sac = cer ? 1 : 0; L.silla(une({}, cer ? (dar > 0.5 ? FALSA : une({}, FALSA, { cejaA: 1.2, abre: 1.15 })) : SUSTO, { x: cer ? -0.11 : -0.06, z: ZS, web: cer ? 0.5 : 1, webC: 1, t, mx: cer ? (s > tS + 0.4 && s < tS + 0.8 ? 0 : 0.5 * Math.sin(s * 9)) : 0, my: cer && s > tS + 0.42 && s < tS + 0.8 ? -0.9 : 0.05, salta: !cer ? 0.08 * Math.sin(PI * tramo(s, tD + 0.16, tD + 0.36)) : 0, mundo: 1, mi: sac ? [0.02, 0.62, 0.29] : [0.37, 0.775, ZS + 0.17], di: sac ? [-0.6, 0.8, 0.1] : [0, -0.16, 1], pi: sac ? [0, 0, -1] : [0, -1, 0], fi: sac ? 0.75 : 0.4, md: [-0.49, 0.775, ZS + 0.17] }));
  if (sac) L.cartel({ x: -0.055, y: 0.695 + 0.12 * Math.sin(PI * dar), z: 0.33 + 0.1 * Math.sin(PI * dar), rz: tem, rev: PI * (1 - dar) }); if (sac && dar < 0.6) [0, 1, 2, 3].forEach(i => { const u = (s * 1.7 + i * 0.27) % 1, P = L.SIL.en([(i % 2 ? 1 : -1) * 0.31, 0.24 - 0.36 * u, 0.1]); K.gota(K.AGU, P[0], P[1], P[2], { esc: 1.15 * Math.min(1, u * 6) * (1 - u * u) }); });
  L.taza({ x: MUG[0] + 0.02, y: L.YD, z: MUG[1], c1: 1, c2: 1, gor: 1, esc: 1.25, t }); if (cer) L.arana({ x: MUG[0] - 0.09, y: L.YD + 0.045, z: MUG[1] + 0.09, t, esc: 1.2, gaf: 1, mx: -0.6, cabZ: -1.1 * (1 - dar), abre: 0.9, bw: 0.01 });
};

// 3 · ¡PUM! El mazo, el polvo con forma de «usuario sin foto» y la cifra
const E3 = function (t, s, e, W, X, F, K, Q, L) {
  if (s < X2) return E2(t, ESC[3].ini - ESC[2].ini + s, ESC[2], W, X, F, K, Q, L);
  const { tG, tN, tC } = T3(e), D = e.fin - e.ini - 0.3, gol = s >= tG, z = s - tG, CX = 0.44, CY = 0.8, gi = gol ? 0.32 * Math.exp(-z * 5) * Math.abs(Math.sin(z * 16)) : 0.56 * (1 - Math.pow(tramo(s, tG - 0.14, tG), 2)) + 0.03 * Math.sin(s * 9); Q.juzgado(); Q.mesa({ y: 0.35, z: -0.1, sinLampara: 1 });
  camara(W, via(s, [[X2, [0.02, 1.66, 4.7], [0.0, 1.2, 0]], [tG - 0.05, [0.0, 1.62, 4.35], [0.0, 1.18, 0], 'r'], [tN, [0.04, 1.6, 4.1], [0.03, 1.13, 0], 'r'], [tC + 0.14, [0.05, 1.56, 3.95], [0.04, 0.99, 0], 'g'], [D + 0.3, [0.05, 1.54, 3.75], [0.05, 0.95, 0], 'r']]), sacude(s, [[tG, 0.1], [tC, 0.07], [tC + 0.13, 0.05]]));
  const po = gol && z < 2.2, HM = [-0.06, 1.385, 0.2]; Q.mazo({ x: -0.86, y: 1.215, z: 0.16, giro: gi }); Q.juez(une({}, gol ? (po && z > 0.35 ? { abre: 1.2, cejaA: 1, gaf: 0.2, bw: 0.18, bc: -0.05, bu: 0.03, bd: 0.06 } : { abre: 0.6, enf: 0.5, cejaT: 0.7, gaf: 0.9, bw: 0.22, bc: -0.06 }) : { abre: 0.75, enf: 0.3, cejaT: 0.5, gaf: 1, bw: 0.2, bc: -0.05, my: -0.3 }, { x: -0.38, y: 0.35, z: -0.6, mx: po ? 0.75 : 0.45, my: po ? 0.0 : -0.35, mundo: 1, mi: HM, di: [0.2, 0.2, 1], pi: [0, -1, 0], fi: 0.95, md: [-0.72, 1.27, 0.05], dd: [0.2, -0.1, 1], pd: [0, -1, 0], fd: 0.3, cab: [0.05, 0.1, 0] })); F.golpe(0, s, tG, [-0.86, 1.25, 0.32], 0.34); F.humo(s, tG, [-0.86, 1.22, 0.3], 0.5, 12);
  // la silla en el banquillo, con el ficus en brazos
  const to = s > tG + 1.55 && s < tG + 1.95, em = Math.exp(-Math.max(0, z) * 5) * (gol ? 1 : 0), cae = s >= tC; L.silla(une({}, !gol ? APURO : cae ? { abre: 1.3, ojoG: 1.16, pup: 0.45, cejaA: 1.4, cejaT: -0.6, bw: 0.09, bu: 0.02, bd: 0.12, bl: 0.5, bt: 0.2, bc: 0 } : po ? une({}, SUSTO, { my: 0.9, mx: 0, abre: 1.15 }) : APURO, to ? { prieto: 1, bw: 0.06, bu: 0.02, bd: 0.05, bl: 0.6 } : {}, { x: CX, z: 1.0, esc: CY, t, webC: 1 - tramo(s, tG, tG + 0.1), rueda: s, salta: 0.1 * em * Math.abs(Math.sin(z * 14)), aplasta: 1 - 0.16 * em * Math.cos(z * 24), incl: to ? 0.16 : 0, gir: -0.12, mi: [0.43, 0.775, 0.17], md: [-0.5, 0.82, 0.36], dd: [-0.1, 1, 0.3], pd: [0.3, 0, 1], fd: 0.55 }));
  L.polvoPersona(s, tG + 0.02, [CX + 0.02, 1.2, 0.95], 1.02, 1.35); const m = L.SIL.en('md'); L.taza({ x: m[0], y: m[1] - 0.05, z: m[2] + 0.05, fic: 1, t, tiembla: em, esc: 1.12 });
  if (gol) { const u = Math.min(1, z / 1.5), ya = u >= 1, H = L.SIL.en([-0.02, 0.4, 0.05]), A = [m[0] + 0.05, m[1] + 0.62, m[2] + 0.1]; L.hojita({ x: lerp(A[0], H[0], u) + 0.09 * Math.sin(u * 13) * (1 - u), y: lerp(A[1], H[1], u) + 0.02, z: lerp(A[2], H[2], u), rx: ya ? 1.4 : 1.2 + Math.sin(u * 11), rz: ya ? 0.5 : 1.2 * Math.sin(u * 13), ry: 2 * u, esc: 1.3 }); }
  // la nómina y, encima, la cifra
  if (s > tN - 0.05) { const u = rebote(tramo(s, tN - 0.05, tN + 0.26)), a = cae ? Math.exp(-(s - tC) * 7) : 0; L.nomina({ x: -0.29, y: lerp(2.4, 0.98, u), z: 1.6, rz: 0.07 - 0.06 * a, ry: 0.1, rx: -0.05 - 0.3 * a, esc: 0.8 * (1 - 0.06 * a) }); }
  if (s > tC - 0.13) { golpeT('n1', 'CASI', s, tC, { px: 300, py: 1140, d: 1.6, alto: 122, max: 420, rz: 0.04, mat: AMAR[0] }, 11, 12); golpeT('n2', '27.000 €', s, tC + 0.13, { px: 540, py: 1318, d: 1.55, alto: 214, max: 985, rz: 0.02, mat: AMAR[0] }, 13, 14); }
};

// 4 · La bandeja con hambre: TAREAS: 0 y una mosca · tampoco vale · ¡plaf!, trabajo de verdad
const E4 = function (t, s, e, W, X, F, K, Q, L) {
  const { tB, tO, tV, tH, tP } = T4(e), D = e.fin - e.ini - 0.3, BX = -0.05, BZ = 0.5, ya = s >= tP, z = s - tP; FONDO(t, L, { sinCal: 1, luz: ya ? { hemi: 0.95 } : {} });
  camara(W, via(s, [[0, [0.05, 1.32, 2.42], [0.02, 0.96, 0]], [tB, [0.02, 1.3, 2.3], [0, 0.96, 0], 'r'], [tB + 0.24, [-0.02, 1.12, 1.72], [-0.02, 0.94, 0.4], 'g'], [tO, [-0.03, 1.1, 1.6], [-0.03, 0.95, 0.4], 'r'], [tO + 0.22, [0.0, 1.26, 2.1], [0.0, 1.02, 0.1], 'g'], [tH, [0.0, 1.24, 1.98], [0.0, 1.02, 0.1], 'r'], [tP + 0.1, [-0.03, 1.2, 2.3], [-0.03, 0.985, 0.35], 'g'], [D + 0.3, [-0.03, 1.18, 2.14], [-0.03, 0.98, 0.35], 'r']]), sacude(s, [[tP, 0.07]]));
  const enc = s < tB ? suave(tramo(s, 0.12, 0.34)) : 0, baj = -0.95 * suave(tramo(s, tB, tB + 0.2)) * (1 - rebote(tramo(s, tO, tO + 0.26))), ojo_ = s >= tO && s < tH, w = 0.18 * Math.sin((s - tV) * 17) * (s > tV ? 1 : 0);   // se encoge de hombros · dedo en alto
  L.silla(une({}, s < tB ? { abre: 0.8, cejaA: 1.1, cejaT: -0.35, bw: 0.09, bc: -0.018, mx: 0 } : ya ? CONTENTA : ojo_ ? { abre: 0.9, enf: 0.35, cejaT: 0.6, cejaA: 0.2, bw: 0.07, bu: 0.008, bd: 0.02 + 0.05 * Math.abs(Math.sin(s * 15)), bt: 0.4, bl: 0.3, mx: 0 } : { mx: 0.1, my: -0.8, abre: 0.9, cejaT: -0.5, cejaA: 0.5, bw: 0.08, bc: -0.012 }, { x: 0.05, z: ZS, t, webC: 1, y: 0.03 * enc + baj, lado: 0.1 * enc + (ojo_ ? 0.04 * Math.sin(s * 8) : 0), incl: ojo_ ? 0.1 : 0, mundo: 1, mi: enc > 0 ? mezcla([0.48, 0.775, ZS + 0.17], [0.58, 1.12, ZS + 0.32], enc) : ojo_ ? [0.42 + w * 0.3, 1.2 + baj, ZS + 0.42] : ya ? [0.5, 1.28 + 0.05 * Math.sin(s * 13), ZS + 0.2] : [0.48, 0.775, ZS + 0.17], di: enc > 0 ? [0.8, 0.45, 0.4] : ojo_ ? [w * 2.2, 1, 0.1] : ya ? [0.2, 1, 0.1] : [0, -0.16, 1], pi: enc > 0 ? [0, 1, 0.5] : ojo_ || ya ? [0, 0, 1] : [0, -1, 0], fi: ojo_ ? [0.9, 0, 1, 1] : enc > 0 || ya ? 0 : 0.4, md: enc > 0 ? mezcla([-0.38, 0.775, ZS + 0.17], [-0.48, 1.12, ZS + 0.32], enc) : ya ? [-0.4, 1.28 + 0.05 * Math.sin(s * 13 + 1), ZS + 0.2] : [-0.38, 0.775, ZS + 0.17], dd: enc > 0 ? [-0.8, 0.45, 0.4] : ya ? [-0.2, 1, 0.1] : [0, -0.16, 1], pd: enc > 0 ? [0, 1, 0.5] : ya ? [0, 0, 1] : [0, -1, 0], fd: enc > 0 || ya ? 0 : 0.4 }));
  // mosca
  const po = suave(tramo(s, tO - 0.75, tO - 0.5)) * (1 - tramo(s, tP - 0.02, tP + 0.02)), V = [BX + 0.3 * Math.sin(s * 3.3), L.YD + 0.5 + 0.09 * Math.sin(s * 5.7), 0.62 + 0.12 * Math.cos(s * 3.3)], N = [BX, L.YD + 0.215, BZ + 0.235], PM = ya ? [BX + 0.2 + 1.6 * z, L.YD + 0.5 + 0.9 * z, 0.7] : mezcla(V, N, po); if (!ya || z < 0.6) L.mosca({ x: PM[0], y: PM[1], z: PM[2], ry: po > 0.5 ? 0 : 1.57 + 3.3 * s, rx: po > 0.5 ? -0.9 : 0, t, quieta: po > 0.98 ? 1 : 0, esc: 1.35 });
  // bandeja
  const mira = { mx: Math.max(-1, Math.min(1, (PM[0] - BX) / 0.25)), my: Math.max(-1, Math.min(1, (PM[1] - L.YD - 0.27) / 0.26)) }, ab = ya ? 1 - 0.34 * Math.exp(-z * 7) * Math.cos(z * 22) : 1 + 0.02 * Math.sin(s * 5), fe = ya && z > 0.32; L.bandeja(une({}, fe ? { feliz: 1, cejaA: -1.7, bw: 0.11, bu: 0.006, bd: 0.055, bt: 0.35, bl: 0.45, bc: 0.02, rubor: 1 } : ya ? { abre: 1.3, ojoG: 1.2, pup: 0.6, cejaA: 1.4, bw: 0.05, bu: 0.02, bd: 0.04 } : po > 0.6 ? { biz: 1, my: -0.55, abre: 0.85, cejaT: -0.5, cejaA: 0.4, bw: 0.06, bc: -0.018 } : s < tH ? une({}, mira, { abre: 0.9, cejaT: -0.6, cejaA: 0.5, bw: 0.07, bc: -0.022 }) : { my: 1, mx: -0.3, abre: 1.2, cejaA: 1.1, bw: 0.05, bu: 0.012, bd: 0.02 }, { x: BX, y: L.YD, z: BZ, n: ya ? 1 : 0, aplasta: ab, lado: fe ? 0.05 * Math.sin(s * 9) : 0 }));
  if (s > tH - 0.02) { const u = 1 - Math.pow(tramo(s, tP - 0.17, tP), 2), en = suave(tramo(s, tH - 0.02, tH + 0.24)), x = lerp(-0.95, BX, en), y = ya ? L.YD + 0.33 * ab + 0.125 : L.YD + 0.37 + 0.2 * u; L.encargo({ x, y, z: BZ - 0.04, rx: -0.16, rz: 0.03 }); const sa = ya ? tramo(z, 0.14, 0.42) : 0; if (sa < 1) L.manos(1, [x - 1.0 - 0.6 * sa, y + 0.12, 0.72], [x - 0.24 - 0.8 * sa, y + 0.05 + 0.1 * sa, BZ + 0.03], { di: [1, 0.1, 0], pi: [0, 0, -1], fi: ya ? 0.1 : [0.2, 0.45, 0.45, 0.45] }); }
  F.humo(s, tP, [BX, L.YD + 0.28, BZ + 0.1], 0.45, 14); if (ya) { X.halo({ x: BX, y: L.YD + 0.35, z: BZ - 0.2, esc: 2.1, op: 0.5 * Math.min(1, z * 3), color: 0xffe9a0 }); F.confeti(s, tP + 0.3, [BX - 0.3, 1.2, 0.3], 0.8, 50, 2.4); F.confeti(s, tP + 0.34, [BX + 0.3, 1.2, 0.3], 0.8, 50, 2.4); } NOMI(s, L, -0.56, 34); L.taza({ x: -0.4, y: L.YD, z: 0.02, fic: 1, t, esc: 1.15, tiembla: ya ? Math.exp(-z * 5) : 0 });
};

// 5 · La placa es para ella · «¿me he perdido algo?» · gira de golpe, se llena de telarañas y otra vez el fotograma 0
const E5 = function (t, s, e, W, X, F, K, Q, L) {
  const { D, tV, tM, tG } = T5(e), v = tramo(s, tG, D), gira = s >= tG, tel = suave(tramo(s, tG + 0.45, D - 0.1)), s0 = s - D; borra(gira ? 15 * Math.sin(PI * Math.min(1, v * 2.2)) * (v < 0.45 ? 1 : 0) : 0, 0); FONDO(t, L, { web: gira ? Math.max(0.3, tel) : 0.3, sinCal: gira ? 0 : 1 }); if (s0 > -0.5) L.hojas(s0 + 0.5, 0, 0.16, [-0.66, 1.32, -1.5]);
  camara(W, via(s, [[0, [0.02, 1.34, 2.6], [0, 0.94, 0]], [tM, [0.03, 1.3, 2.3], [0.02, 0.96, 0], 'r'], [tM + 0.3, [0.05, 1.32, 2.6], [0.03, 0.94, 0], 'g'], [tG, [0.05, 1.31, 2.5], [0.03, 0.93, 0], 'r'], [D, CAM0[0], CAM0[1], 'r']]), sacude(s, [[0.2, 0.04], [tG, 0.05]]));
  const B = 6 * PI - ANG - 4.14, gir = gira ? ANG + 4.14 * (1 - v) + B * Math.pow(1 - v, 2.2) : 0, mir = s > tM + 0.16, cam = s > tM + 0.78, su = s > tV && s < tM ? suave(tramo(s, tV, tV + 0.5)) : 0;   // orgullosa · mira al del café · nos mira
  const ca = gira ? (v > 0.7 ? APURO : SUSTO) : cam ? { abre: 0.62, mx: 0, my: 0, cejaA: 0.1, bw: 0.09, bc: -0.004 } : mir ? une({}, SUSTO, { mx: 1, my: 0.1, abre: 1.12, bd: 0.02 }) : su > 0 ? { abre: 0.9, mx: 0.7, my: 0.2, cejaA: 0.9, cejaT: -0.7, bw: 0.09, bc: -0.012 } : une({}, CONTENTA, { bd: 0.05 }), X_ = gira ? 0.15 * (1 - suave(tramo(v, 0, 0.5))) : 0.15;
  L.silla(une({}, ca, { x: X_, z: ZS, gir, t, web: tel, webC: gira ? tel : 0, rueda: s * 8, lado: gira ? 0 : -0.05 + 0.02 * Math.sin(s * 6), aplasta: 1 + (gira ? 0 : 0.02 * Math.sin(s * 9)), mundo: gira ? 0 : 1 }, gira ? {} : { mi: [X_ + 0.43, 0.775, ZS + 0.17], md: [-0.22, 1.2, 0.2], dd: [-1, 0.2, 0.2], pd: [0, -0.7, -0.7], fd: 0.3, Lb: 0.58 }));
  if (!gira) {
    const u = rebote(tramo(s, 0.0, 0.26)); L.placa(une({}, mir ? (cam ? { abre: 0.65, bw: 0.04, bc: 0 } : { mx: 1, abre: 1.15, cejaA: 1, bw: 0.03, bu: 0.01, bd: 0.014 }) : { feliz: 1, cejaA: 1, bw: 0.07, bu: 0.006, bd: 0.03, bt: 0.4, bl: 0.4, bc: 0.016 }, { x: -0.235, y: L.YD + 0.9 * (1 - u) * (1 - u), z: 0.32, ry: 0.1, txt: 1, esc: 0.76, lado: 0.02 * Math.sin(s * 6 + 1), mi: [0.4, -0.2, 0.12], md: [-0.42, -0.12, 0.1], fi: 0.9, fd: 0.9 })); F.confeti(s, 0.2, [-0.5, 1.3, 0.2], 1.0, 80, 2.8); F.confeti(s, 0.26, [0.5, 1.3, 0.2], 1.0, 80, 2.8); F.humo(s, 0.18, [-0.235, L.YD + 0.02, 0.4], 0.35, 10);
    if (s > 0.55 && s < tM) { const q = (s - 0.55) * 0.7, k = q % 1, P = L.SIL.en([0.2, 0.02 - 0.32 * k * k, 0.13]); L.aceite(P, 1.7 * Math.min(1, k * 5) * (1 - k * k * k)); }
    if (s > tM - 0.02) { const h = rebote(tramo(s, tM - 0.02, tM + 0.24)), x = lerp(1.2, 0.33, h), y = 0.99 + 0.012 * Math.sin(s * 5); L.manos(2, [x + 1.0, 0.8, 0.5], [x + 0.115, y + 0.0, 0.36], { di: [-1, 0.12, -0.1], pi: [0, 0, 1], fi: [0.1, 0.25, 0.25, 0.25] }); L.vaso({ x, y: y - 0.13, z: 0.46, esc: 1.95, rz: 0.03 * Math.sin(s * 4) }); L.vapor(t, [x, y + 0.17, 0.46], 1.75); }
  }
  NOMI(s, L, -0.49, gira ? 32 : 0); L.taza({ x: gira ? MUG[0] : -0.44, y: L.YD, z: gira ? MUG[1] : 0.04, web: gira ? 1 : 0, fic: gira ? 0 : 1, t, esc: gira ? 1.25 : 1.12 }); if (gira) L.arana({ x: MUG[0] + 0.004, y: L.YD + 0.16, z: MUG[1] + 0.02, t, esc: 1.42, abre: 0.85, mx: -0.3, bw: 0.012, bc: 0.004 }); void Q;
};
const TRES = function (t, k, s, e, W) { const X = W.X; X.apagar(); W.F.empieza(); W.K.empieza(); borra(0, 0); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, W.F, W.K, W.Q, W.L); W.K.acaba(); W.F.acaba(); X.cierra(); };

// ——— sonidos: con los mismos instantes que la animación ———
const golpes = (L) => {
  const E = L.escenas, g = [], { TQ, X0, X1, X2 } = TI, fv = (k) => E[k].seg[0].ini + E[k].seg[0].dur, R = E.map(e => e.seg[0].res);
  const pon = (k, t, n, vol, fin) => { const x = { t: E[k].ini + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol }; if (fin != null) x.fin = E[k].ini + fin; if (x.fin == null || x.fin > x.t + 0.03) g.push(x); };
  { const { tM, tN, tC, tA, tL } = TI.T0(E[0]);   // chirrido, rótulo, ¿y este?, otra nómina, el cartelito, las gafas y un grillo
    pon(0, 0, 'sil-chirria', 0.07); pon(0, TQ - 0.01, 'dec-golpe', 0.52); pon(0, TQ + 0.13, 'dec-golpe', 0.62); pon(0, tM - 0.06, 'whoosh', 0.14); pon(0, tM + 0.04, 'jer-boing', 0.09); pon(0, tN - 0.02, 'pat-carta', 0.12); pon(0, tC, 'cena-resorte', 0.08); pon(0, tC + 0.12, 'gas-cartel', 0.07); pon(0, tA + 0.42, 'gas-gafas', 0.12); pon(0, fv(0) + 0.06, 'gas-grillo', 0.2, E[1].ini + X0 - 0.02); void tL; }
  { const { tY, tE, tW } = TI.T1(E[1]), tC = tW + 0.62;   // mar, cordel, silbidito y ¡plop!
    pon(1, X0 - 0.05, 'whoosh', 0.16); pon(1, X0, 'sil-mar', 0.12); pon(1, tY - 0.06, 'whoosh', 0.16); pon(1, tE - 0.1, 'whoosh', 0.2); pon(1, tE - 0.16, 'sil-cuerda', 0.12); pon(1, tW - 0.06, 'whoosh', 0.14); pon(1, fv(1) + 0.02, 'caj-silbido', 0.1, tC + 0.34); pon(1, tC + 0.36, 'pop', 0.34); pon(1, tC + 0.4, 'abu-plin', 0.12); }
  { const { tP, tD, tF, tS } = TI.T2(E[2]);   // carrito, matasuegras, puerta, se desinfla, tiembla y le da la vuelta
    pon(2, X1 - 0.02, 'sil-ruedas', 0.12, tP + 0.1); pon(2, X1, 'abu-pops', 0.07); pon(2, tP + 0.42, 'gas-matasuegras', 0.05, tP + 0.72); pon(2, tP + 0.86, 'gas-matasuegras', 0.05, tD); pon(2, tD - 0.02, 'fir-puerta', 0.09); pon(2, tD + 0.16, 'dec-golpe', 0.3); pon(2, tF + 0.02, 'jer-desinfla', 0.06, tS); pon(2, tS - 0.04, 'jer-boing', 0.1); pon(2, tS + 0.14, 'sil-tiembla', 0.14, tS + 0.66); pon(2, tS + 0.64, 'whoosh', 0.2); pon(2, tS + 0.82, 'gas-cartel', 0.18); }
  { const { tG, tN, tC } = TI.T3(E[3]);   // ¡PUM!, polvo, tos, nómina y la cifra
    pon(3, X2 - 0.04, 'whoosh', 0.16); pon(3, tG - 0.16, 'whoosh', 0.14); pon(3, tG - 0.005, 'cena-mazo', 0.6); pon(3, tG, 'dec-golpe', 0.5); pon(3, tG + 0.03, 'sil-polvo', 0.1); pon(3, tG + 1.46, 'sil-tos', 0.12); pon(3, tN - 0.04, 'paq-papel', 0.1); pon(3, tC - 0.01, 'dec-golpe', 0.5); pon(3, tC + 0.12, 'dec-golpe', 0.6); pon(3, fv(3) - 0.1, 'caja', 0.16); }
  { const { tB, tO, tV, tH, tP } = TI.T4(E[4]);   // hombros, mosca, tripas, dedo en alto, tampoco vale, ¡plaf! y se le ilumina la cara
    pon(4, 0, 'whoosh', 0.12); pon(4, 0.14, 'cena-resorte', 0.06); pon(4, 0.3, 'sil-mosca', 0.045, tO - 0.52); pon(4, tB, 'whoosh', 0.12); pon(4, tO - 0.34, 'sil-tripas', 0.1); pon(4, tO, 'cena-resorte', 0.1); pon(4, tO + 0.02, 'pop', 0.16); pon(4, tV - 0.01, 'dec-golpe', 0.4); pon(4, tH - 0.04, 'whoosh', 0.12); pon(4, tP - 0.01, 'dec-golpe', 0.6); pon(4, tP, 'pat-carta', 0.12); pon(4, tP + 0.3, 'bal-angel', 0.05); pon(4, fv(4) - 0.12, 'ott-tachan', 0.12); }
  { const { D, tM, tG } = TI.T5(E[5]);   // la placa, confeti, lágrima de aceite, sorbito, grillo y el giro
    pon(5, 0.17, 'dec-golpe', 0.16); pon(5, 0.5, 'abu-pops', 0.05); pon(5, 0.6, 'nin-vitores', 0.035, 2.2); pon(5, 1.62, 'sil-gota', 0.1); pon(5, tM - 0.04, 'whoosh', 0.18); pon(5, tM + 0.16, 'gas-sorbo', 0.34); pon(5, tM + 0.8, 'gas-grillo', 0.22, tG - 0.04); pon(5, tG - 0.03, 'jer-boing', 0.16); pon(5, tG, 'sil-gira', 0.5, D); }
  void R; return g.sort((x, y) => x.t - y.t);
};

const FILTRO = '<svg width="0" height="0" style="position:absolute"><filter id="bar" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur id="bar-f" stdDeviation="0 0"/></filter></svg>';
const pildoras = {
  'es-silla-vacia': pildora3d({
    slug: 'es-silla-vacia', cuenta: 'es', voz: VOZ_ELEVEN, T: { es: { titulo: 'Seis años sin ir a trabajar, y nadie se dio cuenta', guion: GUION } },
    fijo: () => FILTRO + '<div class="hud i fmt">CASO REAL</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'var SIN_TABLERO = true;\n' + [PAQ, FAM, CAR, CAB, SIL].map(m => m.SCRIPT).join('\n') + '\n' + TIEMPOS + '\n' + POSES + '\nconst ' + [['E0', E0], ['DUO', DUO], ['HABLA', HABLA], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, sub: { max: 3, largo: 18 }, cola: 2.8, corte2d: 'seco', pausas: { 1: { frase: 0, dur: 0.25 + TI.X0 }, 2: { frase: 0, dur: 0.25 + TI.X1 }, 3: { frase: 0, dur: 0.25 + TI.X2 } }, sonidos: { escena: null }, texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
