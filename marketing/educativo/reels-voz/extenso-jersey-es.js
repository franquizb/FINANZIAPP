// Formato extenso (≈35 s) · @finanziapp.es (España), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js + _jersey3d.js). Sale el domingo 27-dic-2026, 12:15 de Madrid.
// es-jersey-feo · «Te regalan un jersey horrible y lo vendes por internet. ¿Se entera Hacienda?» Guion, fuentes, cuentas y portada: guiones/2026-12-es-jersey-feo.md.
// Voz: VOZ_ELEVEN (David Martin), sin tocar sus ajustes. Protagonista: el reno del jersey (_jersey3d.js); secundarios: el cuñado con el jersey gemelo, el móvil chivato,
// el buzón dormilón, la hucha, las zapatillas (todos en _jersey3d.js) y el inspector de _familia3d.js.
//
// Fuentes (consultadas el 22 y el 23-dic-2026):
// - Qué ventas comunica la aplicación: Agencia Tributaria, preguntas frecuentes del modelo 238 (DAC7). Quedan fuera los vendedores con «menos de treinta actividades
//   pertinentes» y un total que «no haya superado los 2.000 euros» en el año, por operador de plataforma. O sea: avisan con 30 ventas O con más de 2.000 €.
//   https://sede.agenciatributaria.gob.es/Sede/todas-gestiones/impuestos-tasas/declaraciones-informativas/modelo-238-decl_____informacion-parte-operadores-plataformas/preguntas-frecuentes/dac-7-informacion-vendedores.html
// - Vender usado: ganancia = lo cobrado menos lo que costó; la pérdida por el uso no se resta: Informa 147807, recogido por el Consejo de Gestores, https://www.consejogestores.org/?p=12292
// - Si te lo regalaron, cuenta lo que valía al recibirlo (art. 36); no se computan pérdidas «debidas al consumo» (art. 33.5.b); 19 % hasta 6.000 € de base del ahorro
//   (arts. 66 y 76: 9,5 % + 9,5 %): Ley 35/2006, https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764
// - Los precios (40 €, 15 €, 100 € y 300 €) son un ejemplo. Sin marcas: «aplicaciones de segunda mano».
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), JER = require('./_jersey3d');

// Cuentas del ejemplo
const VALIA = 40, VENDIDO = 15, COSTARON = 100, VENDIDAS = 300, TIPO = 0.095 + 0.095;
cuadra('jersey: vendido por menos de lo que valía, sin ganancia', Math.max(0, VENDIDO - VALIA), 0);
cuadra('zapatillas: ganancia', VENDIDAS - COSTARON, 200);
cuadra('tipo hasta 6.000 € de base del ahorro (estatal + autonómico)', Math.round(TIPO * 1000) / 1000, 0.19);
cuadra('zapatillas: 19 % de 200 €', Math.round((VENDIDAS - COSTARON) * TIPO * 100) / 100, 38);

const TEXTO = `Te han regalado un jersey horrible y ya está en venta. ¿Se entera Hacienda? Puede. ¿Pagas? Casi nunca. 👇

📲 Las aplicaciones de segunda mano pasan tus datos a Hacienda si en un año haces 30 ventas o cobras más de 2.000 €. Se cuenta en cada aplicación, y tienen que avisarte antes.

👉 Que Hacienda lo sepa no significa que tengas que pagar:

🧶 Lo vendes por menos de lo que valía: no hay ganancia y no pagas nada. Eso sí, lo que pierdes con ropa usada tampoco se resta.
🎁 Si fue un regalo, cuenta lo que valía el día que te lo dieron. ¿Valía 40 € y lo vendes por 15 €? Ganancia: 0 €.
👟 Lo vendes por más de lo que te costó: la ganancia va a la renta. Ejemplo: te costaron 100 €, las vendes por 300 €. Ganas 200 € y pagas el 19 %: 38 €. Ese 19 % es para los primeros 6.000 € de ganancias del ahorro en el año; por encima, sube.

⚠️ Si compras para revender y lo haces de forma habitual, ya no es vaciar el armario: es una actividad económica, con otras reglas.

📁 Guarda las capturas de lo que vendes y de lo que te costó.

📲 Mándaselo a quien esta semana está vendiendo los regalos que no le gustaron. Al cuñado, no.

ℹ️ Contenido educativo, no es asesoramiento financiero. Los precios son un ejemplo.
Fuentes: Agencia Tributaria, preguntas frecuentes del modelo 238 (DAC7) y Ley 35/2006 del IRPF, arts. 33, 36, 66 y 76 (BOE).

#segundamano #navidad #hacienda #renta #ahorro`;
cuadra('texto: ≤ 1.900 caracteres', [...TEXTO].length <= 1900, true);

// § = momento de un cambio en la imagen · *…* = resaltado.
const GUION = [
  [0, 'Te §regalan un *jersey horrible* §y lo *vendes* por internet. §¿Se entera *Hacienda*?'],
  [1, '§Las aplicaciones de segunda mano §le pasan tus datos §si haces *treinta ventas* al año, §o si cobras *más de {{2.000|dos mil}} euros*.'],
  [2, 'Pero §que se entere §no significa que *tengas que pagar*.'],
  [3, '§Pagas §*si ganas*: §si lo vendes *por más* de lo que valía. §Y con este jersey, §*eso no pasa*.'],
  [4, '¿Y unas §*zapatillas de colección* §que vendes *más caras* de lo que te costaron? §Eso sí *va a la renta*: §desde el *{{19 %|diecinueve por ciento}}*.'],
  [5, 'Mándaselo §a quien *vacía el armario* en enero. §Y al *cuñado*, §ni una palabra.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 85 y 110 palabras', PALABRAS >= 85 && PALABRAS <= 110, true);

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .nota { position: absolute; left: 70px; top: 1500px; max-width: 830px; font: 600 25px/1.34 ${MONO}; color: #dbe4f2; background: rgba(7,11,22,.84); border-radius: 10px; padding: 7px 14px; opacity: 0; }`;
const nota = (txt, st) => `<div class="nota"${st ? ` style="${st}"` : ''}>${txt}</div>`;
const ESCENAS = [
  { html: () => '', anim: function () {} },
  { html: () => nota('En un año, en una misma aplicación', 'top:1560px'), anim: function (s, e, el) { ver(el.querySelector('.nota'), s, e.seg[0].marcas[3] + 0.2, e.fin - e.ini); } },
  { html: () => '', anim: function () {} },
  { html: () => nota('Si fue un regalo, cuenta lo que valía al recibirlo', 'top:1566px'), anim: function (s, e, el) { ver(el.querySelector('.nota'), s, e.seg[0].res[1].fin, e.seg[0].res[2].ini - 0.1); } },
  { html: () => nota('Ejemplo · 19 % hasta 6.000 € de ganancia al año', 'top:1580px'), anim: function (s, e, el) { ver(el.querySelector('.nota'), s, e.seg[0].res[3].ini, e.fin - e.ini); } },
  { html: () => '', anim: function () {} }
];

// ——— poses del reno y del cuñado ———
const POSES = `
const VENDE = { y: 0.35, bw: 0.5, bd: 0.16, bt: 0.55, bc: 0.22, risa: 1, cejaA: 0.7, mi: [0.33, 0.11, 0.36], md: [-0.33, 0.11, 0.36], ci: [1, 0.1, -0.2], cd: [-1, 0.1, -0.2], di: [-0.35, 1, 0.1], dd: [0.35, 1, 0.1], pi: [-0.3, 0, 1], pd: [0.3, 0, 1], fi: 0.2, fd: 0.2, inf: 0, luz: 0, or: 0, lado: 0, guina: 0 };
const PASMO = { abre: 1.28, pup: 0.4, ojoG: 1.12, bw: 0.22, bu: 0.09, bd: 0.17, bt: 0, bc: -0.02, bl: 0.4, risa: 0, cejaA: 1.4, cejaT: -0.5, guina: 0 };
const DIENTES = { abre: 1.15, pup: 0.6, ojoG: 1.06, bw: 0.42, bu: 0.04, bd: 0.13, bt: 1, bl: 0, bc: 0.05, risa: 0.4, cejaA: 1.2, cejaT: -0.7, guina: 0 };
const OFEND = { y: -0.33, abre: 1.25, ojoG: 1.12, pup: 0.6, bw: 0.2, bu: 0.1, bd: 0.22, bc: -0.05, cejaA: 0.8, cejaT: 0.9, mx: 0.9, my: -0.35, mi: [0.27, 1.5, 0.12], md: [-0.27, 1.5, 0.12], ci: [1, 0.2, 0], cd: [-1, 0.2, 0], di: [-0.2, 1, 0], dd: [0.2, 1, 0], pi: [-1, 0, 0], pd: [1, 0, 0], fi: 0.1, fd: 0.1 };
const cuelga = (a, hx) => ({ x: (hx || 0) + 1.005 * Math.sin(a), y: 1.355 - 1.005 * Math.cos(a), rz: a });
const CAM0 = [[0, 0.8, 2.02], [0, 0.785, 0]], VAI0 = (s) => 0.12 * Math.sin(6.2 * s + 0.5) * Math.exp(-0.55 * s);
const ALAR = (s) => 0.5 + 0.5 * Math.sin(s * 17);
`;

// ——— ESCENAS: E0(t, s, e, W, X, F, J) ———
// 0 · El reno se vende solo con su etiqueta; le cae encima «¿HACIENDA?»; una lupa enorme le mira la nariz (se le enciende); aparece el cuñado con el jersey gemelo; se alza el inspector.
const E0 = function (t, s, e, W, X, F, J) {
  const M = e.seg[0].marcas, D = e.fin - e.ini, TH = 0.42, TL = 0.74, TP = 1.3, TK = Math.max(1.95, M[1] - 0.02), TI = M[2] - 0.08;
  const sh = sacude(s, [[TH, 0.05], [TK, 0.03], [TI + 0.06, 0.05]]);
  camara(W, via(s, [[0, CAM0[0], CAM0[1]], [TH, [0.02, 0.8, 1.92], [0, 0.785, 0], 'r'], [TH + 0.16, [0.0, 0.8, 2.0], [0, 0.78, 0], 'g'], [TL, [0.02, 0.8, 1.98], [0.01, 0.78, 0]], [TL + 0.24, [0.13, 0.81, 1.94], [0.12, 0.79, 0], 'g'], [TP - 0.06, [0.14, 0.82, 1.84], [0.12, 0.79, 0], 'r'], [TP + 0.1, [0.15, 0.86, 1.52], [0.13, 0.81, 0], 'g'], [TK - 0.1, [0.17, 0.86, 1.4], [0.13, 0.82, 0], 'r'], [TK + 0.12, [-0.28, 0.95, 2.5], [-0.28, 0.9, 0], 'g'], [TI - 0.06, [-0.32, 0.95, 2.34], [-0.28, 0.92, 0], 'r'], [TI + 0.18, [-0.32, 1.08, 2.98], [-0.32, 1.0, 0], 'g'], [D + 0.3, [-0.22, 1.1, 2.72], [-0.3, 1.02, 0], 'r']]), sh);
  const al = s > TI ? ALAR(s - TI) : 0, lz = s < TL ? 0 : s < TK ? tramo(s, TL, TL + 0.12) * (0.72 + 0.28 * Math.sin(s * 23)) : s < TI ? 0.25 + 0.2 * Math.sin(s * 9) : 0.35 + 0.65 * al;
  J.luzCuarto(s > TI ? { hemi: 0.55, sol: 0.8, cal: [1 + 3.2 * al, 0.1, 1.3, 1.3, 0xff2a1a] } : { cal: [1.5 + 2.4 * imp(s, TH, 6), 0.7, 1.7, 1.9, 0xffd0a0] }); X.sombra(2.2, 0, 0.9, 0); J.cuarto(t); J.burro({ y: 1.355, z: -0.05, t: s, bal: 0.05 + 0.3 * imp(s, TH, 3) + 0.3 * imp(s, TK, 3) });
  // reno
  const p = F.guion(s, VENDE, [[0.06, 0.1, { guina: 1, cab: [0, 0, 0.1] }], [0.26, 0.1, { guina: 0, cab: [0, 0, 0] }], [TH - 0.02, 0.08, Object.assign({ my: -0.7, or: -0.4 }, PASMO), 'g'], [TL - 0.04, 0.13, { mx: 0.95, my: 0.0, bw: 0.13, bu: 0.03, bd: 0.05, bl: 0, abre: 1.12, pup: 0.62, cejaA: 1.1 }], [TP + 0.16, 0.12, { mx: -0.75, my: -0.75, bw: 0.065, bu: 0.035, bd: 0.045, cab: [-0.08, 0, 0.1], cejaA: 0.7, cejaT: -0.2 }], [TP + 0.46, 0.1, { mx: 0.95, my: 0.05, cab: [0, 0, 0], pup: 0.5, cejaA: 1.2, cejaT: -0.6 }], [TK, 0.1, Object.assign({ mx: -0.95, my: -0.25, or: 0.5 }, DIENTES), 'g'], [TK + 0.3, 0.2, { mi: [0.4, 0.2, -0.16], md: [-0.44, 0.1, 0.3], di: [0, -1, 0], pi: [0, 0, -1], ci: [1, 0, 0.2] }, 'g'], [TI, 0.1, Object.assign({ mx: 0, my: -0.1, or: -0.5 }, PASMO, { bw: 0.26, bd: 0.2 }), 'g']]);
  const an = VAI0(s) + 0.07 * imp(s, TK, 2.5) * Math.sin((s - TK) * 9); Object.assign(p, cuelga(an + 0.1 * suave(tramo(s, TI, TI + 0.2)), 0)); p.luz = lz; p.fase = s * 7; p.onda = 0.5 + 1.5 * imp(s, TH, 4); p.aplasta = 1 - 0.3 * imp(s, TH, 5) * Math.cos((s - TH) * 15) - 0.05 * tramo(s, TH, TH + 0.1) * (1 - tramo(s, TP, TP + 0.1)) + 0.12 * imp(s, TI, 7) * Math.cos((s - TI) * 20); p.cu = 0.4 * imp(s, TH, 4) + 0.3 * imp(s, TI, 4); p.inf = 0.25 * imp(s, TI, 3); p.rz += 0.012 * Math.sin(s * 63) * tramo(s, TL, TP) + 0.01 * Math.sin(s * 57) * (s > TI ? 1 : 0);
  J.reno(p); J.nariz('reno', lz, 1);
  // etiqueta: delante, y cuando llega el cuñado la esconde detrás
  const h = suave(tramo(s, TK + 0.24, TK + 0.52)); J.venta({ x: p.x + 0.62 * Math.sin(h * PI) + 0.12 * h, y: p.y + 0.125 - 0.02 * h + 0.012 * Math.sin(s * 8), z: 0.46 * Math.cos(h * PI) - 0.02, rx: -0.05, ry: h * 2.6, rz: p.rz + 0.04 * Math.sin(s * 9 + 1) + 0.12 * imp(s, TH, 5) * Math.sin((s - TH) * 30), esc: 0.8 });
  // ¿HACIENDA? cae sobre los cuernos y luego resbala
  if (s < TP + 0.3) { const f = tramo(s, TP - 0.04, TP + 0.3); J.selloCae('¿HACIENDA?', s, TH, { px: 540 - 700 * f, py: 612 + 60 * imp(s, TH, 7) - 260 * f * (1 - f) + 900 * f * f, d: 1.42, ancho: 930, rz: -0.045 + 1.1 * f, rx: 0.05 }); } F.golpe(0, s, TH, X.enPantalla(540, 560, 1.66), 0.23);
  // sudor
  [[TL + 0.12, 0.2, 0.74], [TP + 0.1, 0.24, 0.7], [TP + 0.42, 0.19, 0.76]].forEach(([a, x, y], i) => { const u = (s - a) / 0.55; if (u > 0 && u < 1) X.pon(F.gota(i), { x: p.x + x + 0.02 * u, y: p.y + y - 0.05 - 0.4 * u * u, z: 0.3, esc: 0.75 * Math.min(1, u * 6) }); });
  // lupa gigante con el ojo del inspector: entra, examina y se va
  if (s > TL - 0.02 && s < TK + 0.14) { const q = rebote(tramo(s, TL, TL + 0.3)), z = suave(tramo(s, TP, TP + 0.18)), f = tramo(s, TK - 0.06, TK + 0.14); J.lupa({ x: lerp(1.1, 0.325, q) - 0.045 * z + 0.9 * f * f, y: 0.8 + 0.045 * z + 0.012 * Math.sin(s * 5) + 0.3 * (1 - q), z: 0.57, ry: -0.3, rz: 0.3 + 0.04 * Math.sin(s * 4) + 0.5 * (1 - q), esc: 0.322 - 0.085 * z, mx: -0.75 + 0.3 * Math.sin(s * 11) * (1 - z), my: 0.15, abre: 1.0 - 0.38 * z + 0.3 * tramo(s, TP + 0.44, TP + 0.5), pup: 0.9, ceja: 0.4 - z, cejaT: -0.25 * z }); }
  // el cuñado
  if (s > TK - 0.14) { const q = rebote(tramo(s, TK - 0.12, TK + 0.2)), a = s - TK, c = F.guion(s, OFEND, [[TK + 0.62, 0.2, { mi: [0.44, 1.02, 0.42], ci: [0.4, -1, 0], di: [0.9, 0.35, 0.2], pi: [0, -1, 0], fi: 0.75, bw: 0.24, bd: 0.12, bc: -0.1, cejaT: 1.1, cejaA: 0.2, my: -0.2 }, 'g'], [TI + 0.04, 0.12, { mx: 0.5, my: -0.8, abre: 1.3, pup: 0.4, cejaT: -0.5, cejaA: 1.4, bw: 0.13, bu: 0.06, bd: 0.12, bc: 0, mi: [0.27, 1.45, 0.16], ci: [1, 0.2, 0], di: [-0.2, 1, 0], pi: [-1, 0, 0], fi: 0.1 }, 'g']]); c.x = lerp(-1.5, -0.68, q) - 0.13 * suave(tramo(s, TI, TI + 0.2)); c.z = 0.08; c.y -= 0.07 * suave(tramo(s, TI, TI + 0.2)); c.ry = 0.42; c.lado = -0.12 * (1 - q) + 0.05 * Math.sin(a * 14) * Math.exp(-a * 2.4); c.y += 0.03 * Math.abs(Math.sin(a * 11)) * (s < TI ? 1 : 0); J.cunado(c, { gemelo: s < TI ? { mx: 0.9, my: -0.1, abre: 1.1, cejaT: 1, cejaA: 0.2, bw: 0.3, bc: -0.12, risa: 0 } : Object.assign({ my: -0.8 }, PASMO) }); if (s > TI) J.nariz('gemelo', al, 0.7); }
  // se alza el inspector con su lupa
  if (s > TI - 0.05) { const q = rebote(tramo(s, TI - 0.05, TI + 0.28)), y = lerp(-1.35, -0.12, q), x = -0.33; F.inspector({ x, y, z: -0.42, mx: 0.1 + 0.7 * Math.sin(s * 3), my: 0.35, abre: 0.9, cejaA: 0.9, cejaT: 0.2, bw: 0.1, bc: 0.05, lado: 0.03 * Math.sin(s * 5), mi: [0.2, 1.22, 0.36], ci: [1, -0.4, 0], di: [0, 1, 0.1], pi: [-0.4, 0, 1], fi: 0.95, md: [-0.4, 1.0, 0.25] }); J.lupa({ x: x + 0.13, y: y + 1.66, z: 0.02, rz: 0.06 + 0.03 * Math.sin(s * 6), esc: 0.36, mx: 0.5 * Math.sin(s * 3.4), my: 0.35, abre: 1.05, ceja: 0.6 }); }
};

// 1 · El móvil chivato hace «¡psst!» y lanza TUS DATOS al buzón dormido (el reno se tira a por el avión y se estampa); el contador llega a 30 y salta la sirena; la hucha se hincha con el reno encima.
const E1 = function (t, s, e, W, X, F, J) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, t1 = M[1] - 0.08, t2 = M[2] - 0.1, t3 = M[3] - 0.1, T30 = R[0].ini + 0.3, TM = R[1].ini + 0.12;
  X.sombra(2.2, 0, 0.9, 0); J.cuarto(t);
  if (s < t2) {
    const TV = t1 + 0.04, TB = t1 + 0.7 * (t2 - t1), b = s >= t1, sh = sacude(s, [[TB, 0.05]]);
    camara(W, b ? via(s, [[t1, [-0.14, 0.9, 2.66], [-0.02, 0.76, 0]], [TB, [0.06, 0.88, 2.5], [0.07, 0.76, 0], 'r'], [t2 + 0.2, [0.12, 0.88, 2.32], [0.09, 0.76, 0], 'r']]) : via(s, [[0, [-0.2, 0.8, 2.72], [0.0, 0.62, 0]], [0.5, [-0.08, 0.82, 2.58], [0.02, 0.62, 0], 'r'], [t1, [0.14, 0.84, 2.36], [0.04, 0.6, 0], 'r']]), sh); J.luzCuarto();
    const ps = s > 0.62, m = F.guion(s, { x: -0.31, z: 0.05, ry: 0.12, mx: -1, my: 0, cejaT: 0.4, bw: 0.1, bc: 0.05, guina: 0 }, [[0.24, 0.1, { mx: 1, lado: -0.05 }], [0.5, 0.14, { mx: 0.75, lado: -0.2, guina: 0, mi: [0.19, 0.42, 0.2], di: [-0.55, 1, 0.2], pi: [-0.6, 0, 1], fi: 0.12, cejaT: 0.5, cejaA: 0.3, bw: 0.06, bu: 0.02, bd: 0.04, bc: 0.02, bx: 0.035 }, 'g'], [t1 - 0.14, 0.1, { lado: 0.18, mi: [0.05, 0.95, -0.2], di: [-0.4, 1, 0], pi: [0, 0, 1], fi: 0.9, bw: 0.1, bu: 0, bd: 0.05, bt: 0.8, bc: 0.05, bx: 0, cejaT: 0.7 }, 'g'], [TV, 0.1, { lado: -0.24, mi: [0.56, 0.72, 0.3], di: [1, 0.2, 0.2], pi: [0, -1, 0], fi: 0, bw: 0.12, bd: 0.07 }, 'g'], [TB - 0.1, 0.2, { lado: 0.02, guina: 1, bd: 0.06, bw: 0.13, bc: 0.06, cejaA: 0.7 }]]); if (ps && !b) { m.bd = 0.02 + 0.035 * Math.abs(Math.sin(s * 24)); } m.y = 0.012 * Math.abs(Math.sin(s * 8)); J.movil(m);
    const tr = tramo(s, TB - 0.05, TB + 0.12); J.buzon({ x: 0.36, z: -0.1, ry: -0.22, ran: 0.12 + 0.1 * Math.sin(s * 4.5) + (s > TB - 0.12 ? 0.9 * Math.sin(tr * PI) : 0), carta: s > TB + 0.02 ? 0.55 : 0, aletea: 0.12 * Math.sin(s * 9), aplasta: 1 + 0.025 * Math.sin(s * 4.5) - 0.16 * imp(s, TB, 6) * Math.cos((s - TB) * 18), lado: 0.12 * imp(s, TB, 5) * Math.sin((s - TB) * 24), gorro: Math.sin(s * 4.5) });
    if (!b) { const z = rebote(tramo(s, 0.6, 0.82)); if (z > 0) J.bocadillo('¡PSST!', { px: 778, py: 640 + 6 * Math.sin(s * 20), d: 1.1, ancho: 420 * z, rz: 0.06 + 0.03 * Math.sin(s * 14) }); const u = sale(tramo(s, 0.12, 0.4)); J.reno(Object.assign({}, VENDE, PASMO, { x: -0.14 + 0.012 * Math.sin(s * 40) * tramo(s, 0.6, 0.7), y: lerp(-0.6, 0.02, rebote(u)), z: 0.55, esc: 0.52, ry: 0.05, mx: s < 0.62 ? -0.1 : -0.1 + 0.9 * tramo(s, 0.8, 1.0) - 0.8 * tramo(s, 1.5, 1.65), my: -0.95 + 0.4 * tramo(s, 0.8, 1.0) - 0.4 * tramo(s, 1.5, 1.65), mi: [0.5, 0.55, 0.25], md: [-0.5, 0.55, 0.25], di: [0.4, 1, 0], dd: [-0.4, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.1, fd: 0.1, or: -0.5, luz: 0.5 + 0.4 * Math.sin(s * 18), fase: s * 6 })); J.nariz('reno', 0.6, 0.5); }
    else {
      const u = tramo(s, TV, TB), P = [lerp(-0.24, 0.3, u), 0.8 + 0.26 * Math.sin(u * PI * 0.95) - 0.14 * u * u, lerp(0.66, 0.22, u * u)]; if (s < TB) X.pon(J.avion, { x: P[0], y: P[1], z: P[2], rx: 0.1, ry: PI / 2 + 0.12, rz: 1.25 + 0.12 * Math.sin(s * 17), esc: 0.58 * (0.5 + 0.5 * tramo(u, 0, 0.12)) * (1 - 0.8 * tramo(u, 0.84, 1)) });
      const v = tramo(s, t1 + 0.1, TB), k = imp(s, TB + 0.02, 5), q = tramo(s, TB + 0.08, TB + 0.45), pr = Object.assign({}, VENDE, PASMO, { x: lerp(-0.44, 0.13, v), y: -0.36 + 0.5 * Math.sin(Math.min(1, v * 1.15) * PI * 0.62) - 0.1 * q * q, z: 0.5, esc: 0.6, rz: -0.42 * v + 0.2 * q, mi: [0.3, 1.2, 0.16], md: [-0.12, 1.24, 0.16], di: [0.35, 1, 0], dd: [0.25, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0, mx: 0.35, my: -1, bw: 0.3, bu: 0.1, bd: 0.26, bt: 0.3, bl: 0.6, luz: 1, fase: s * 16, onda: 2 }); if (s > TB) { pr.aplasta = 1 + 0.3 * k * Math.cos((s - TB) * 14); pr.abre = 0.45 + 0.6 * tramo(s, TB + 0.05, TB + 0.25); pr.mx = 0.8 * Math.cos(s * 26); pr.my = 0.8 * Math.sin(s * 26); pr.mi = mezcla(pr.mi, [0.5, 0.35, 0.2], q); pr.md = mezcla(pr.md, [-0.5, 0.35, 0.2], q); } J.reno(pr); J.nariz('reno', 0.8, 0.6); F.golpe(0, s, TB, [0.27, 0.62, 0.42], 0.2);
    }
  } else if (s < t3) {
    const u = tramo(s, t2 + 0.06, T30), n = Math.min(30, Math.floor(30 * Math.pow(u, 1.5) + 0.0001)), fr = (30 * Math.pow(u, 1.5)) % 1, lis = s >= T30, al = lis ? ALAR(s - T30) : 0;
    camara(W, via(s, [[t2, [0.18, 0.5, 2.95], [0, 0.83, 0]], [T30, [-0.06, 0.52, 2.62], [0, 0.84, 0], 'r'], [T30 + 0.14, [0, 0.5, 2.32], [0, 0.83, 0], 'g'], [t3 + 0.2, [0.05, 0.5, 2.2], [0, 0.83, 0], 'r']]), sacude(s, [[T30, 0.07]]));
    J.luzCuarto(lis ? { hemi: 0.5, sol: 0.75, cal: [1 + 3.5 * al, 0, 1.7, 0.9, 0xff2010] } : {});
    J.contador({ esc: 0.88, y: 0.885 + 0.04 * imp(s, T30, 6) * Math.sin((s - T30) * 30), z: -0.28, n, sir: lis ? 1 : 0, t: s, tic: lis ? imp(s, T30, 7) : (1 - fr) * 0.8, lado: 0.02 * Math.sin(s * 9) }); if (lis) X.halo({ x: 0, y: 1.7, z: -0.2, esc: 1.5, op: 0.3 + 0.4 * al, color: 0xff1a10 });
    const sw = Math.sin(s * 21), p = lis ? Object.assign({}, VENDE, PASMO, { mi: [0.4, 0.66, 0.22], md: [-0.4, 0.66, 0.22], ci: [1, 0.1, 0.2], cd: [-1, 0.1, 0.2], di: [-0.6, 0.6, 0.1], dd: [0.6, 0.6, 0.1], pi: [-0.6, -0.6, 0], pd: [0.6, -0.6, 0], fi: 0.1, fd: 0.1, mx: 0, my: -0.1, luz: 0.4 + 0.6 * al, or: -0.6 }) : Object.assign({}, VENDE, { mi: [0.52, 0.42 + 0.3 * sw, 0.3], md: [-0.52, 0.42 - 0.3 * sw, 0.3], di: [0.6, 0.8, 0.2], dd: [-0.6, 0.8, 0.2], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.1, fd: 0.1, mx: 0.5 * sw, bw: 0.48, bd: 0.22, bt: 0.45, bl: 0.4 }); p.y = -0.02 + (lis ? 0 : 0.07 * Math.abs(sw)); p.z = 0.32; p.esc = 0.84; p.lado = lis ? 0.02 * Math.sin(s * 50) : 0.1 * sw; p.fase = s * 9; p.aplasta = 1 + 0.16 * imp(s, T30, 6) * Math.cos((s - T30) * 20); J.reno(p); J.nariz('reno', p.luz || 0, 0.9);
    for (let i = 0; i < 17; i++) { const a = s - (t2 - 0.12 + i * 0.088), k = i % 2 ? 1 : -1; if (a < 0 || a > 0.75 || t2 - 0.12 + i * 0.088 > T30) continue; J.prenda([0, 2, 1][i % 3], k * (0.45 + (0.9 + 0.5 * X.azarDe(i, 3)) * a), 0.6 + (2.6 + X.azarDe(i, 4)) * a - 4.6 * a * a, 0.5 + 0.5 * a, a * 6, a * 5 + i, k * a * 5, 0.5 * Math.min(1, a * 9)); }
  } else {
    const inf = 0.15 + 0.5 * suave(tramo(s, t3, TM)) + 0.42 * rebote(tramo(s, TM, TM + 0.3)), al = s > TM ? ALAR(s - TM) : 0, fl = suave(tramo(s, TM + 0.2, D + 0.3));
    camara(W, via(s, [[t3, [-0.3, 0.85, 2.5], [0, 0.82, 0]], [TM, [0.12, 0.92, 2.72], [0, 0.9, 0], 'r'], [TM + 0.16, [0.02, 0.95, 2.5], [0, 0.93, 0], 'g'], [D + 0.3, [-0.08, 1.0, 2.35], [0, 0.98, 0], 'r']]), sacude(s, [[TM, 0.06]])); J.luzCuarto(s > TM ? { hemi: 0.6, sol: 0.85, cal: [1 + 3 * al, 0, 1.2, 1.1, 0xff2a14] } : {});
    const by = 0.16 * fl + 0.02 * Math.sin(s * 9) * fl, trg = 0.05 * Math.abs(Math.sin(s * 15)) * (s < TM ? 1 : 0); J.hucha(Object.assign(s < TM ? { bw: 0.2, bu: 0.13 + 0.05 * Math.sin(s * 30), bd: 0.17 + 0.07 * Math.sin(s * 30), bc: 0, mx: -0.45, my: -0.55, cejaA: 0.9 } : { bw: 0.13, bu: 0.05, bd: 0.07, bc: 0, abre: 1.3, pup: 0.35, ojoG: 1.2, cejaA: 1.4, cejaT: -0.7, enf: -0.5 }, { y: by, inf, aplasta: 1 - trg + 0.1 * imp(s, TM, 7) * Math.cos((s - TM) * 22), lado: 0.05 * Math.sin(s * 7), am: 0.6 * fl, pa: s * 12, esc: 1.12 }));
    const top = by + 1.12 * (0.42 + 0.1 * inf + 0.3 * (1 + 0.42 * inf) * 0.96) * (1 - trg), p = Object.assign({}, VENDE, s < TM ? { mx: -0.5, my: 0.5, bw: 0.4, bd: 0.2, bt: 0.5, bl: 0.4 } : Object.assign({ my: 0.4 }, PASMO), { y: top - 0.05, z: 0.02, esc: 0.72, mi: [0.46, 0.06, 0.24], md: [-0.46, 0.06, 0.24], di: [0.1, -1, 0.3], dd: [-0.1, -1, 0.3], pi: [-0.4, -0.3, -1], pd: [0.4, -0.3, -1], fi: 0.15, fd: 0.15, lado: 0.09 * Math.sin(s * 7 + 0.6), luz: s < TM ? 0 : 0.35 + 0.65 * al, fase: s * 8, li: 0.03, ld: 0.03, or: s > TM ? -0.5 : 0.1 * Math.sin(s * 20) }); J.reno(p); J.nariz('reno', p.luz, 0.8);
    X.chorro(s, t3 - 0.35, TM - 0.12, [-0.9, 1.0, 0.75], [-0.02, 0.42 + 0.05 * inf, 0.4], 0.45, 26, 0.62);
    J.selloCae('+2.000 €', s, TM, { px: 540, py: 905, d: 1.42, ancho: 800, rz: -0.05 }); F.golpe(1, s, TM, X.enPantalla(540, 905, 1.6), 0.24);
  }
};

// 2 · El reno se disfraza de lámpara (la nariz es la bombilla) y aguanta la respiración; el buzón abre un ojo, mira, bosteza y se duerme; el reno se desinfla de alivio.
const E2 = function (t, s, e, W, X, F, J) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, TO = M[0] + 0.02, TB = M[1] - 0.05, TS = R[0].ini - 0.02, TA = R[0].ini + 0.08;
  camara(W, via(s, [[0, [0.12, 0.86, 2.9], [0, 0.72, 0]], [TO, [0.05, 0.88, 2.74], [0, 0.74, 0], 'r'], [TO + 0.14, [-0.02, 0.9, 2.5], [-0.01, 0.76, 0], 'g'], [TB, [0.04, 0.9, 2.42], [-0.02, 0.76, 0], 'r'], [TB + 0.2, [-0.06, 0.92, 2.3], [-0.05, 0.78, 0], 'g'], [TS, [0.0, 0.9, 2.42], [-0.02, 0.74, 0], 'r'], [TA, [0.04, 0.86, 2.42], [0.0, 0.7, 0], 'r'], [TA + 0.3, [0.2, 0.8, 2.0], [0.23, 0.58, 0], 'g'], [D + 0.3, [0.3, 0.76, 1.84], [0.25, 0.55, 0], 'r']]), sacude(s, [[TO, 0.03]]));
  const on = tramo(s, TO + 0.08, TO + 0.12) * (1 - tramo(s, TA - 0.02, TA + 0.2)); J.luzCuarto({ hemi: 0.6, sol: 0.8, cal: [1.2 + 1.8 * on, 0.45, 0.9, 0.9, on > 0.05 ? 0xffa050 : 0xffd0a0] }); X.sombra(2.2, 0, 0.9, 0); J.cuarto(t);
  const oj = F.guion(s, { abreD: 0, mx: 0, my: 0, ran: 0.12, cejaA: 0, lado: 0 }, [[TO, 0.09, { abreD: 1.15, mx: -0.7, my: 0.1, cejaA: 0.9, lado: -0.03, ran: 0.05 }, 'g'], [TO + 0.26, 0.1, { mx: 0.95 }], [TO + 0.44, 0.12, { abreD: 0.72, cejaA: 0.1, lado: -0.1 }], [TB, 0.18, { ran: 1, abreD: 0.4, mx: 0.2, cejaA: 1.1, lado: 0.08 }], [TS, 0.2, { abreD: 0, ran: 0.12, cejaA: 0, lado: 0 }]]); J.buzon(Object.assign(oj, { x: -0.33, z: -0.05, ry: 0.24, carta: 0.55 + 0.35 * tramo(s, TB, TB + 0.2) * (1 - tramo(s, TS, TS + 0.2)), aletea: 0.16 * Math.sin(s * 9), aplasta: 1 + 0.03 * Math.sin(s * 4.5) + 0.12 * tramo(s, TB, TB + 0.25) * (1 - tramo(s, TS, TS + 0.2)) - 0.1 * imp(s, TS + 0.1, 6), gorro: Math.sin(s * 4.5) + 1.5 * imp(s, TO, 4) }));
  if (s < TO || s > TS) for (let i = 0; i < 3; i++) { const u = ((s < TO ? s + 1 : s - TS) * 0.62 + i / 3) % 1; X.cifra('zeta' + i, 'Z', { px: 190 + 150 * u + 30 * Math.sin(u * 9 + i), py: 760 - 330 * u, d: 1.4, alto: (46 + 70 * u) * Math.sin(Math.min(1, u * 1.15) * PI), ry: 0.3 * Math.sin(s * 3 + i), rz: 0.2 * Math.sin(s * 2 + i), mat: X.TURQ3 }); }
  // el reno-lámpara
  const p = F.guion(s, Object.assign({}, VENDE, { inf: 0.75, abre: 1.2, pup: 0.55, ojoG: 1.1, bw: 0.09, bc: 0, bd: 0, bt: 0, risa: 0, cejaA: 1.0, cejaT: -0.5, mx: -0.9, my: 0, mi: [0.52, 0.12, 0.06], md: [-0.52, 0.12, 0.06], di: [0.3, -1, 0], dd: [-0.3, -1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.05, fd: 0.05, or: 0.2, hom: 0 }), [[TO, 0.07, { inf: 1, abre: 1.3, pup: 0.35, mx: 0, cejaA: 1.3 }, 'g'], [TO + 0.3, 0.1, { mx: -0.35 }], [TO + 0.42, 0.08, { mx: 0.05 }], [TB + 0.1, 0.16, { mx: -0.85, pup: 0.6 }], [TA, 0.3, { inf: -0.85, hom: -0.12, abre: 0.06, enf: -0.8, pup: 1.1, ojoG: 1, mx: 0, my: 0.1, bw: 0.13, bu: 0.06, bd: 0.08, cejaA: 1.0, cejaT: -0.9, or: 0.95, mi: [0.5, 0.05, 0.2], md: [-0.5, 0.05, 0.2], cab: [0.1, 0, 0.12] }, 'g'], [TA + 0.5, 0.2, { abre: 0.72, bw: 0.32, bu: 0, bd: 0.05, bt: 0.8, bc: 0.2, cejaA: 0.9 }]]);
  p.x = 0.33; p.z = 0.06; p.y = 0.12 - 0.12 * suave(tramo(s, TA, TA + 0.3)); p.ry = -0.12; p.luz = on * (0.9 + 0.1 * Math.sin(s * 40)); p.sinPercha = 1; p.lado = 0.012 * Math.sin(s * 34) * (s > TO && s < TB ? 1 : 0.3) + 0.03 * Math.sin(s * 3); p.aplasta = 1 - 0.14 * tramo(s, TA, TA + 0.3) - 0.05 * imp(s, TA + 0.3, 5) * Math.cos((s - TA - 0.3) * 16); p.fase = s * 6; p.luces = 0.4; p.esc = 0.78 + 0.1 * suave(tramo(s, TA, TA + 0.3)); J.reno(p); J.nariz('reno', p.luz, 1.2);
  const f = tramo(s, TA + 0.02, TA + 0.5); if (f < 1) J.pantalla({ x: 0.33 + 0.6 * f, y: 0.12 + 0.52 + 0.03 * p.inf + 1.1 * f - 1.0 * f * f, z: 0.05, rz: p.lado - 1.9 * f, rx: 0.03, esc: 0.78, luz: on });
  F.humo(s, TA + 0.1, [0.2, 0.2, 0.52], 0.24, 14, [-0.55, 0.1], 0.7);
};

// 3 · El reno sueña con monedas («si ganas»); baja colgando la pesa «VALÍA 40 €», cae en el balancín y lo lanza por los aires; aterriza ofendido; «GANANCIA 0 €»: baila.
const E3 = function (t, s, e, W, X, F, J) {
  const letra = X.letra, IND = X.IND, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, T2 = M[2] - 0.08, TW = M[3] - 0.56, TA = TW + 0.92, TG = R[2].ini + 0.06, v = tramo(s, TW + 0.02, TA), vu = v > 0 && v < 1, alt = 0.72 * 4 * v * (1 - v);
  camara(W, s < T2 ? via(s, [[0, [0.5, 0.62, 1.85], [0.36, 0.55, 0.3]], [T2, [0.28, 0.6, 1.7], [0.33, 0.57, 0.3], 'r']]) : via(s, [[T2, [0.22, 0.74, 2.95], [0.08, 0.66, 0]], [TW, [0.08, 0.74, 2.74], [0.08, 0.64, 0], 'r'], [TW + 0.3, [0.2, 1.05, 2.8], [0.2, 1.1, 0], 'g'], [TA - 0.06, [0.16, 0.95, 2.68], [0.14, 0.86, 0]], [TG, [0.12, 0.82, 2.45], [0.11, 0.66, 0], 'r'], [TG + 0.14, [0.04, 0.82, 2.6], [0.07, 0.64, 0], 'g'], [D + 0.3, [-0.1, 0.86, 2.42], [0.08, 0.65, 0], 'r']]), sacude(s, [[TW, 0.09], [TA, 0.04], [TG, 0.05]]));
  J.luzCuarto(s > TG ? { cal: [1.6 + 1.6 * imp(s, TG, 3), 0, 1.5, 1.6, 0x7fffe6] } : s < T2 ? { cal: [2.0, 0.6, 1.2, 1.6, 0xffc860] } : {}); X.sombra(2.4, 0, 1.0, 0); J.cuarto(t);
  const inc = s < TW ? -0.3 + 0.02 * Math.sin(s * 7) : 0.3 * rebote(tramo(s, TW, TW + 0.3)) - 0.3 * (1 - tramo(s, TW, TW + 0.08)) - 0.12 * imp(s, TA, 5) * Math.cos((s - TA) * 14), b = J.balancin({ x: 0, y: 0.02, z: 0, ry: -0.75, esc: 0.92, inc });
  // la pesa: cuelga de un gancho, se balancea y cae
  if (s > T2) { const q = tramo(s, TW - 0.17, TW), ba = 0.16 * Math.sin(s * 4.2) * (1 - tramo(s, TW - 0.3, TW - 0.17)), h = 0.44 + 0.9 * (1 - rebote(tramo(s, T2, T2 + 0.5))), wx = b.izq[0] + 0.02 + ba * 0.6, wy = b.izq[1] + (s < TW ? h * (1 - q * q) : 0); J.peso('VALÍA|40 €', { x: wx, y: wy, z: b.izq[2], rz: s < TW ? ba : inc * 0.8, esc: 0.86 }); if (s < TW - 0.02) X.pon(J.cuerda, { x: wx - 0.48 * Math.sin(ba), y: b.izq[1] + h + 0.48 * Math.cos(ba) + 1.6 * q, z: b.izq[2], rz: ba * 0.6 }); }
  F.golpe(0, s, TW, [b.izq[0] + 0.1, 0.42, 0.2], 0.3); F.humo(s, TW, [b.izq[0], 0.1, 0.1], 0.5, 18);
  const p = F.guion(s, Object.assign({}, VENDE, { mx: 0.2, my: -0.8, bw: 0.46, bd: 0.24, bt: 0.4, bl: 0.4, enf: 0 }), [[M[1], 0.12, { mx: -0.4, abre: 1.2 }], [M[1] + 0.32, 0.1, { mx: 0.5 }], [T2, 0.08, { mx: 0, my: 0, bw: 0.36, bd: 0.04, bt: 0.9, abre: 1 }], [T2 + 0.4, 0.14, { mx: -0.85, my: -0.75, cejaA: 1.2, cejaT: -0.6, abre: 1.25, pup: 0.5, bw: 0.13, bu: 0.03, bd: 0.05, bt: 0, bl: 0, bc: 0, risa: 0 }], [TW, 0.07, Object.assign({ mi: [0.5, 1.02, 0.1], md: [-0.5, 1.02, 0.1], di: [0.2, 1, 0], dd: [-0.2, 1, 0], or: -0.9, mx: 0, my: 0 }, PASMO, { bw: 0.34, bu: 0.12, bd: 0.26, bt: 0.3, bl: 0.6 }), 'g'], [TA, 0.08, { mi: [0.5, 0.2, 0.2], md: [-0.5, 0.2, 0.2], di: [0.2, -1, 0.2], dd: [-0.2, -1, 0.2], abre: 0.72, enf: 0.8, pup: 1, ojoG: 1, bw: 0.24, bu: 0, bd: 0, bt: 0, bl: 0, bc: -0.09, cejaA: 0, cejaT: 0.9, or: 0.6, mx: -0.8, my: 0.2 }, 'g'], [TA + 0.42, 0.12, { mx: 0, my: 0 }], [TG - 0.02, 0.1, { abre: 1.1, enf: 0, cejaA: 1, cejaT: -0.3, bw: 0.5, bu: 0.03, bd: 0.24, bt: 0.4, bl: 0.5, bc: 0.18, risa: 0.7, or: -0.3 }, 'g'], [TG + 0.5, 0.12, { guina: 1 }], [TG + 0.85, 0.12, { guina: 0 }]]);
  const fi = s > TG ? tramo(s, TG, TG + 0.12) : 0, w = Math.sin(s * 13); p.rz = (vu ? -2 * PI * suave(v) : 0) + inc * (vu ? 0 : 0.55); p.x = b.der[0] + (vu ? 0.31 * Math.sin(p.rz) - 0.06 * Math.sin(v * PI) : 0); p.y = b.der[1] - 0.02 + alt + (vu ? 0.31 * (1 - Math.cos(p.rz)) : 0) + fi * 0.08 * Math.abs(w); p.z = b.der[2]; p.esc = 0.68; p.fase = s * 8; p.onda = vu ? 2.5 : 0.5; p.aplasta = (vu ? 1 + 0.2 * Math.cos(v * PI) : 1 - 0.3 * imp(s, TA, 6) * Math.cos((s - TA) * 16)) + fi * 0.06 * Math.sin(s * 26);
  if (s < T2) { const a = 0.5 + 0.5 * Math.sin(s * 9); p.mi = [0.46, 0.55 + 0.06 * a, 0.32]; p.md = [-0.46, 0.55 + 0.06 * (1 - a), 0.32]; p.di = [0.3, 0.9, 0.3]; p.dd = [-0.3, 0.9, 0.3]; p.pi = [-0.2, 1, 0.3]; p.pd = [0.2, 1, 0.3]; p.fi = p.fd = 0.15; p.lado = 0.06 * Math.sin(s * 9); }
  if (fi) { p.mi = [0.5, 0.72 + 0.2 * w, 0.25]; p.md = [-0.5, 0.72 - 0.2 * w, 0.25]; p.di = [0.3, 1, 0]; p.dd = [-0.3, 1, 0]; p.pi = [0, 0, 1]; p.pd = [0, 0, 1]; p.lado = 0.14 * w; p.fi = p.fd = 0.1; } J.reno(p);
  // lluvia de monedas de ensueño
  if (s < T2 + 0.25) for (let i = 0; i < 16; i++) { const r = (k) => X.azarDe(i + 90, k), u = (s * (0.75 + 0.3 * r(1)) + r(2)) % 1, y = 1.45 - 1.35 * u; X.moneda(b.der[0] + (i % 3 ? -0.5 + 1.0 * r(3) : (i % 2 ? 0.34 : -0.36) + 0.1 * r(3)), y, b.der[2] - 0.35 + (i % 3 ? 0.05 : 0.7) + 0.15 * r(4), s * 5 + i, s * 6 + i * 2, i, 0.62 * (1 - tramo(s, T2, T2 + 0.2))); }
  // la etiqueta «VENDIDO 15 €»: en las manos; sale volando y vuelve
  J.etiqueta('vendido', { pinta: (x, cx, m, h) => { x.fillStyle = '#1a1205'; letra(x, 'VENDIDO', '900', 230, m, IND); x.fillText('VENDIDO', cx, h * 0.28); x.fillStyle = '#c9101d'; letra(x, '15 €', '900', 400, m, IND); x.fillText('15 €', cx, h * 0.68); } }, { x: b.der[0] + (vu ? -0.46 * Math.sin(v * PI) : 0.0), y: b.der[1] + (vu ? alt * 0.9 : 0) + 0.045 + 0.012 * Math.sin(s * 9) + fi * 0.03 * Math.abs(w), z: p.z + 0.34, rz: vu ? 9 * v : inc * 0.5 + 0.04 * Math.sin(s * 8) * (1 + 2 * fi), ry: vu ? 6.28 * v : 0, rx: -0.03, esc: 0.62 });
  J.selloCae('GANANCIA|0 €', s, TG, { px: 520, py: 1408, d: 1.42, ancho: 600, rz: -0.045 }, 'turq'); F.golpe(1, s, TG, X.enPantalla(520, 1408, 1.62), 0.22); F.confeti(s, TG, [0, 0.9, 0.5], 0.75, 70);
};

// 4 · Zapatillas de colección en su urna, vanidosas; el reno las mira desde abajo; la etiqueta pasa de 100 € a 300 €; se alza el inspector, quieren huir y les cae el cartel del 19 %.
const E4 = function (t, s, e, W, X, F, J) {
  const letra = X.letra, IND = X.IND, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, TR = M[0] + 0.12, TP = R[1].ini, TI = M[2] - 0.05, TS = R[3].ini + 0.06;
  camara(W, via(s, [[0, [0.42, 1.04, 1.6], [0.05, 0.85, 0]], [TR - 0.1, [0.14, 1.0, 1.42], [0.03, 0.84, 0], 'r'], [TR + 0.16, [0.06, 0.78, 2.6], [0, 0.61, 0], 'g'], [TP, [-0.08, 0.78, 2.45], [0, 0.61, 0], 'r'], [TI - 0.05, [0.06, 0.8, 2.3], [0, 0.61, 0], 'r'], [TI + 0.16, [0.08, 0.82, 2.72], [0, 0.63, 0], 'g'], [TS - 0.05, [-0.04, 0.8, 2.6], [0, 0.61, 0], 'r'], [TS + 0.12, [0, 0.76, 2.5], [0, 0.57, 0], 'g'], [D + 0.3, [0.1, 0.78, 2.38], [0, 0.56, 0], 'r']]), sacude(s, [[TI, 0.05], [TS, 0.09]]));
  J.luzCuarto(s < TI ? { hemi: 0.46, sol: 0.62, cal: [1.7, 0.2, 1.5, 1.5, 0xffe0a0] } : { hemi: 0.6, cal: [1.4 + 2 * imp(s, TI, 4), 0, 1.4, 1.5, 0xffb080] }); X.sombra(2.4, 0, 1.0, 0); J.cuarto(t); const al = s > TI ? ALAR(s - TI) : 0, pil = s >= TS;
  const ta = sale(tramo(s, TI, TI + 0.34)), pr = s < M[1] ? 0 : tramo(s, TP - 0.1, TP + 0.7);
  J.vitrina({ x: 0, z: 0, tapa: ta, luz: 0.8 * (1 - tramo(s, TI, TI + 0.2)) });
  const z = F.guion(s, { mx: 0, my: 0, abre: 0.62, pup: 1, enf: 0 }, [[0.3, 0.1, { abre: 1 }], [TR, 0.12, { my: 0.8, abre: 0.6 }], [TP, 0.12, { mx: 0, my: -0.9, abre: 1.15 }], [TP + 0.75, 0.12, { my: 0.6, abre: 0.7 }], [TI, 0.07, { abre: 1.25, pup: 0.4, mx: 0, my: -0.8 }, 'g'], [TI + 0.3, 0.1, { mx: 0.7, my: 0.1 }], [TI + 0.62, 0.1, { mx: -0.7 }], [TS, 0.06, { abre: 1.25, pup: 0.35, mx: 0, my: -0.3 }, 'g']]), co = s > TI + 0.12 && !pil;
  J.zapas(Object.assign(z, { x: 0.02 + (co ? 0.13 * Math.sin((s - TI) * 7) : 0), y: J.ALTO, z: 0.02, ry: s < TI ? 0.42 * Math.sin(s * 1.5 + 0.4) : co ? 0.6 * Math.cos((s - TI) * 7) : 0, esc: 0.6, am: co ? 0.85 : 0, f: s * 30, sep: 0.21, boca: s < TI ? { bw: 0.08, bc: 0.045, bu: 0, bd: s > TP ? 0.035 : 0 } : { bw: 0.085, bu: 0.03, bd: 0.055, bc: -0.01 } })); if (pil) { const k = 0.56 + 0.12 * imp(s, TS, 6) * Math.cos((s - TS) * 24); J.ZPS.g.scale.y *= k; J.ZPS.g.scale.x *= 1.12; }
  // el reno, desde abajo: embobado; luego se parte de risa
  const p = F.guion(s, Object.assign({}, VENDE, { mx: 0, my: -1, abre: 1.22, pup: 1.35, ojoG: 1.08, bw: 0.2, bu: 0.04, bd: 0.12, bt: 0, bl: 0.4, bc: 0.05, cejaA: 1.3, cejaT: -0.5, risa: 0.3, cab: [-0.14, 0, 0], mi: [0.44, 0.92, -0.06], md: [-0.44, 0.92, -0.06], di: [-0.2, 0.3, -1], dd: [0.2, 0.3, -1], pi: [0, -1, 0], pd: [0, -1, 0], fi: 0.35, fd: 0.35 }), [[TP, 0.1, { pup: 0.7, bd: 0.2, abre: 1.3, or: -0.5 }], [TI, 0.1, Object.assign({ mx: 0.1, my: -1 }, PASMO), 'g'], [TI + 0.5, 0.14, { mx: 0, my: 0, cab: [0, 0, 0], bw: 0.42, bt: 0.8, bd: 0.12, bu: 0.02, bc: 0.14, cejaT: 0.2, cejaA: 0.8, abre: 0.9, pup: 0.9, or: 0, mi: [0.5, 0.5, 0.2], md: [-0.5, 0.5, 0.2], di: [0, 1, 0], dd: [0, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1] }], [TS + 0.06, 0.1, { abre: 0.05, enf: -0.5, risa: 1, bw: 0.56, bu: 0.07, bd: 0.4, bt: 0.3, bl: 0.7, bc: 0.16, by: 0.07, cab: [-0.16, 0, 0], cejaA: 1, mi: [0.36, 0.95, 0.12], di: [-0.2, 1, -0.1], pi: [0, 0, -1], fi: 0.75, md: [-0.52, 0.14, 0.22], dd: [0.2, -1, 0.2], pd: [1, 0, 0], fd: 0.8 }, 'g']]);
  const ri = pil ? tramo(s, TS + 0.05, TS + 0.2) : 0; p.x = 0.0 + 0.008 * Math.sin(s * 5) - 0.05 * ri; p.y = 0.05 + 0.05 * ri * Math.abs(Math.sin(s * 15)) + 0.012 * Math.abs(Math.sin(s * 6)); p.z = 0.66; p.esc = 0.5; p.lado = 0.05 * Math.sin(s * 3) + 0.09 * ri * Math.sin(s * 15); p.fase = s * 7; p.luz = s > TI && !pil ? 0.35 + 0.65 * al : 0; p.aplasta = 1 + 0.1 * imp(s, TI, 6) * Math.cos((s - TI) * 20); if (s > TR - 0.12) { J.reno(p); J.nariz('reno', p.luz, 0.6); }
  // etiqueta del precio: gira y sube 100 → 200 → 300
  const k = Math.min(2, Math.floor(pr * 2.999)), gi = pr * 2.999, fra = gi - Math.floor(gi), PRE = ['100 €', '200 €', '300 €'], eti = (i) => ({ fondo: i === 2 ? '#ffd02b' : '#fff4d8', cordel: false, pinta: (x, cx, m, h) => { const a = i === 2 ? 'VENDIDAS' : i ? '' : 'COSTARON'; x.fillStyle = '#1a1205'; if (a) { letra(x, a, '900', 220, m, IND); x.fillText(a, cx, h * 0.27); } x.fillStyle = i === 2 ? '#c9101d' : '#1a1205'; letra(x, PRE[i], '900', 400, m, IND); x.fillText(PRE[i], cx, a ? h * 0.67 : h * 0.52); } }), sal = rebote(tramo(s, M[1] - 0.05, M[1] + 0.2)), fu = tramo(s, TI, TI + 0.22);
  if (sal > 0 && fu < 1) J.etiqueta('pre' + k, eti(k), { x: 0.02, y: 0.985 + 0.8 * fu * fu, z: 0.45, ry: (pr > 0 && pr < 1 ? (fra - 0.5) * PI * (k === 2 ? 1 - fra : 1) : 0) + 0.12 * Math.sin(s * 3), rz: 0.04 * Math.sin(s * 5) + 0.1 * imp(s, TP + 0.6, 5) * Math.sin(s * 30), esc: 0.68 * sal * (1 + 0.25 * imp(s, TP + 0.55, 5)) });
  // inspector y cartel
  if (s > TI - 0.04) { const q = rebote(tramo(s, TI - 0.04, TI + 0.26)), y = lerp(-1.7, -0.65, q), g = imp(s, TS, 4); F.inspector({ x: 0.04, y, z: -0.6, mx: 0, my: pil ? 0.1 : 0.8, abre: 1, cejaT: pil ? 0 : 0.6, cejaA: pil ? 0.7 : 0, bw: 0.13, bc: pil ? 0.09 : 0.02, incl: 0.06 + 0.1 * g, mi: [0.46, pil ? 1.02 : 1.5, 0.3], di: [-0.2, pil ? -0.2 : 1, 0.6], pi: [0, -1, 0.2], fi: 0.3, md: [-0.46, pil ? 1.02 : 1.5, 0.3], dd: [0.2, pil ? -0.2 : 1, 0.6], pd: [0, -1, 0.2], fd: 0.3, lado: 0.03 * Math.sin(s * 5) }); }
  J.selloCae('19 % DE 200 €|= 38 €', s, TS, { px: 540, py: 768, d: 1.62, ancho: 760, rz: -0.035 }); F.golpe(1, s, TS, X.enPantalla(540, 905, 1.95), 0.26);
};

// 5 · El armario revienta de ropa y el reno sale surfeando; se abre la puerta: el cuñado con el jersey; el reno pide silencio; una camiseta tapa la cámara y volvemos al principio.
const E5 = function (t, s, e, W, X, F, J) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, TB = R[0].ini + 0.02, TC = M[1] - 0.14, TS = M[2] - 0.05, TT = D - 0.24;
  if (s >= TT) { camara(W, CAM0); J.luzCuarto(); X.sombra(2.2, 0, 0.9, 0); J.cuarto(t); J.burro({ y: 1.355, z: -0.05, t: s, bal: 0.05 }); const p = Object.assign({}, VENDE, cuelga(VAI0(s - D), 0), { fase: (s - D) * 7, onda: 0.5 }); J.reno(p); J.venta({ x: p.x, y: p.y + 0.125, z: 0.44, rx: -0.05, rz: p.rz + 0.04 * Math.sin((s - D) * 9 + 1), esc: 0.8 }); }
  else if (s < TC) {
    const h = s < TB ? 0.4 + 0.6 * tramo(s, 0, TB) : 0, ab = rebote(tramo(s, TB, TB + 0.22)), su = tramo(s, TB + 0.02, TC);
    camara(W, via(s, [[0, [0.35, 1.05, 3.1], [0, 0.95, -0.4]], [TB, [0.05, 1.05, 2.6], [0, 0.98, -0.4], 'r'], [TB + 0.16, [0, 1.05, 3.0], [0, 0.98, -0.2], 'g'], [TC + 0.2, [-0.15, 1.05, 2.75], [0, 0.98, 0], 'r']]), sacude(s, [[TB, 0.1]])); J.luzCuarto(); X.sombra(2.4, 0, 1.0, 0); J.cuarto(t);
    J.armario({ x: 0, z: -0.85, abre: ab, hincha: h, t: s }); J.ropa(s, { t0: TB, t1: TC + 0.1, n: 90, A: [0, 0.85, -0.7], v: [0, 1.5, 1.9], ab: [4.2, 1.8], hueco: 0.95, zMax: 1.6, esc: 0.6, dura: 1.2 }); F.golpe(0, s, TB, [0, 1.25, -0.5], 0.5);
    if (s < TB) { const p = Object.assign({}, VENDE, { x: 0.02, y: 0.02, z: 0.35, esc: 0.8, mi: [0.45, 0.62, -0.1], md: [-0.45, 0.62, -0.1], di: [0, 1, 0], dd: [0, 1, 0], pi: [0, 0, -1], pd: [0, 0, -1], fi: 0, fd: 0, bw: 0.3, bd: 0.12, bt: 1, bc: -0.02, cejaA: 0.3, cejaT: 0.9, abre: 0.8, risa: 0, mx: 0.3 * Math.sin(s * 9), my: 0, lado: 0.05 * Math.sin(s * 23), luz: 0, fase: s * 9, onda: 1 }); p.z -= 0.25; p.aplasta = 1 + 0.05 * Math.sin(s * 23); J.reno(p); F.gota(0) && X.pon(F.gota(0), { x: 0.24, y: 0.72 - 0.3 * ((s * 2) % 1), z: 0.42, esc: 0.7 }); }
    else { const w = Math.sin(s * 10), z = 0.1 + 0.75 * sale(su); for (let i = 0; i < 22; i++) { const r = (k) => X.azarDe(i + 60, k), f = i % 2; J.prenda([0, 1, 0, 2][i % 4], -0.75 + 1.5 * (i / 21) + 0.1 * (r(1) - 0.5), (f ? 0.12 : 0.27) + 0.07 * Math.sin(s * 11 + i * 0.9) - 0.12 * Math.abs(i / 10.5 - 1), z + (f ? 0.32 : 0.16), -0.5 + 0.3 * Math.sin(s * 9 + i), 0.5 * (r(2) - 0.5), 6 * r(3) + 0.3 * Math.sin(s * 8 + i), 0.55 + 0.15 * r(4)); } const p = Object.assign({}, VENDE, { x: 0.05 * w, y: 0.42 + 0.06 * Math.sin(s * 12), z, esc: 0.82, rz: -0.12 + 0.12 * w, incl: -0.1, mi: [0.66, 0.6 + 0.1 * w, 0.12], md: [-0.66, 0.6 - 0.1 * w, 0.12], di: [1, 0.3, 0], dd: [-1, 0.3, 0], pi: [0, -1, 0], pd: [0, -1, 0], fi: 0.05, fd: 0.05, bw: 0.52, bu: 0.05, bd: 0.32, bt: 0.35, bl: 0.6, bc: 0.14, abre: 1.15, cejaA: 1.1, or: -0.6, fase: s * 14, onda: 2 }); p.aplasta = 1 + 0.2 * imp(s, TB, 5) * Math.cos((s - TB) * 16); J.reno(p); }
  } else {
    const ab = rebote(tramo(s, TC + 0.02, TC + 0.24)), al = ALAR(s * 0.8);
    camara(W, via(s, [[TC, [0.25, 1.0, 2.75], [0.05, 0.96, 0]], [TS, [0.12, 1.02, 2.55], [0.04, 0.98, 0], 'r'], [TS + 0.16, [-0.02, 0.98, 2.15], [-0.04, 0.9, 0], 'g'], [D, [-0.1, 0.98, 1.88], [-0.07, 0.9, 0], 'r']]), sacude(s, [[TC + 0.12, 0.05]])); J.luzCuarto({ hemi: 0.6, sol: 0.8, foco: [2.2, 0.3, 0.2, 0xffd9a0] }); X.sombra(2.4, 0, 1.0, 0); J.cuarto(t, { cajas: true }); J.puerta({ x: 0.3, z: -1.0, abre: ab });
    for (let i = 0; i < 26; i++) { const r = (k) => X.azarDe(i + 40, k); J.prenda([0, 1, 2, 0][i % 4], -0.9 + 1.8 * r(1), 0.05 + 0.02 * (i % 5), -0.6 + 1.3 * r(2), PI / 2 + 0.3 * (r(3) - 0.5), 0.3 * (r(4) - 0.5), 6 * r(5), 0.6); }
    for (let i = 0; i < 20; i++) { const r = (k) => X.azarDe(i + 200, k), f = i % 2; J.prenda([0, 1, 0, 2][i % 4], -0.18 - 0.62 + 1.24 * (i / 19), (f ? 0.13 : 0.26) - 0.16 * Math.abs(i / 9.5 - 1) + 0.03 * r(1), 0.3 + (f ? 0.34 : 0.2), -0.45 + 0.5 * (r(2) - 0.5), 0.5 * (r(3) - 0.5), 6 * r(4), 0.52 + 0.15 * r(5)); }
    const c = F.guion(s, { x: 0.32, z: -0.62, esc: 0.92, ry: -0.05, abre: 0.72, pup: 0.9, cejaT: 1, cejaA: -0.1, bw: 0.17, bc: -0.1, mx: -0.45, my: 0.35, mi: [0.31, 0.86, 0.12], md: [-0.31, 0.86, 0.12], ci: [1, 0, -0.3], cd: [-1, 0, -0.3], di: [-1, -0.2, 0.2], dd: [1, -0.2, 0.2], fi: 0.9, fd: 0.9 }, [[TS + 0.5, 0.15, { cejaI: 1, guina: 0.5, cab: [0.05, -0.1, 0.12] }], [TS + 1.05, 0.2, { cab: [0, 0, 0], guina: 0 }]]); c.y = 0.01 * Math.sin(s * 4); c.lado = 0.015 * Math.sin(s * 2.4) + 0.04 * imp(s, TC + 0.2, 4) * Math.sin(s * 25); c.fiT = 1; if (s > TC) J.cunado(c, { gemelo: { mx: -0.5, my: 0.3, abre: 0.8, cejaT: 1, bc: -0.1, bw: 0.28, risa: 0 } });
    // el reno: pillado, disimula y pide silencio a cámara
    const sh = tramo(s, TS, TS + 0.14), p = F.guion(s, Object.assign({}, VENDE, PASMO, { mx: 0.9, my: -0.8, mi: [0.48, 0.22, 0.26], md: [-0.5, 0.45, 0.2], di: [0.4, 1, 0], dd: [-0.4, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.05, fd: 0.05, or: -0.5 }), [[TS, 0.12, { mx: 0, my: 0, abre: 0.95, pup: 0.8, ojoG: 1.02, bw: 0.075, bu: 0.03, bd: 0.035, bl: 0, bc: 0, cejaA: 0.5, cejaT: 0.5, mi: [0.06, 0.07, 0.47], ci: [1, -0.5, 0], di: [-0.25, 1, 0.1], pi: [-1, 0, 0.2], fi: 1, md: [-0.5, 0.16, 0.14], dd: [-0.2, -1, 0.2], fd: 0.4, or: 0.2 }, 'g'], [TS + 0.62, 0.1, { mx: 0.85, my: -0.5 }], [TS + 0.95, 0.1, { mx: 0, my: 0 }], [TS + 1.15, 0.14, { bw: 0.36, bd: 0.02, bt: 0.9, bu: 0, bc: 0.14, guina: 1, cejaA: 0.9, cejaT: 0 }]]);
    p.x = -0.18; p.y = 0.34 + 0.05 * imp(s, TC + 0.1, 5) * Math.abs(Math.sin((s - TC) * 20)); p.z = 0.3; p.esc = 0.84; p.ry = 0.06; p.luz = s < TS ? 0.4 + 0.6 * al : 0.5 * imp(s, TS + 0.62, 3); p.fase = s * 7; p.lado = 0.03 * Math.sin(s * 4) - 0.06 * sh; p.aplasta = 1 + 0.12 * imp(s, TC + 0.1, 6) * Math.cos((s - TC) * 20); J.reno(p); J.nariz('reno', p.luz, 0.9);
    if (sh > 0.6) { const q = 0.84; X.pon(J.dedo, { x: p.x + q * 0.03, y: p.y + q * 0.17 * p.aplasta, z: p.z + q * 0.575, rz: 0.1 + 0.05 * Math.sin(s * 9), rx: 0.1, esc: q * 1.2 }); }
    // un calcetín le cae en un cuerno
    { const a = tramo(s, TC + 0.3, TC + 0.62), y = p.y + 0.84 * 1.0; J.prenda(2, p.x - 0.27, lerp(2.2, y, a * a), p.z + 0.06, 0.1, 0.3, 0.5 + 0.15 * Math.sin(s * 5) + 2 * (1 - a), 0.62); }
  }
  // la camiseta que tapa la cámara
  if (s > TT - 0.26) { const u = (s - TT + 0.26) / 0.5; X.encara(J.trapo, { px: 540 + 120 * Math.sin(u * 3), py: lerp(-2300, 4300, u), d: 0.62, ancho: 2950, an: 0.94, rz: 0.12 * Math.sin(u * 5) }); }
};
const TRES = function (t, k, s, e, W) { const X = W.X, J = W.J; X.apagar(); W.F.empieza(); J.empieza(); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, W.F, J); W.F.acaba(); J.acaba(); X.cierra(); };

// Efectos: jer-* (propios, sintetizados), abu-*, dec-*, caja (los de siempre). Segundos absolutos; ningún golpe fuerte sobre la última sílaba de una cifra.
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, f: e.fin, M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res) })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: Math.max(0, a[k].i + t), archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { const { M } = a[0], TK = Math.max(1.95, M[1] - 0.02), TI = M[2] - 0.08; pon(0, 0.0, 'jer-percha', 0.3); pon(0, 0.08, 'abu-guino', 0.22); pon(0, 0.41, 'abu-sello', 0.85); pon(0, 0.43, 'cena-resorte', 0.24); pon(0, 0.72, 'dec-aire', 0.32); pon(0, 0.86, 'jer-nariz', 0.3); pon(0, 1.44, 'jer-silba', 0.26); pon(0, TK - 0.08, 'jer-ahh', 0.5); pon(0, TK + 0.24, 'dec-aire', 0.24); pon(0, TI - 0.02, 'jer-chan', 0.5); pon(0, TI + 0.5, 'jer-alarma', 0.16); }
  { const { M, R } = a[1], t1 = M[1] - 0.08, t2 = M[2] - 0.1, t3 = M[3] - 0.1, TB = t1 + 0.7 * (t2 - t1), T30 = R[0].ini + 0.3, TM = R[1].ini + 0.12; pon(1, 0.0, 'abu-puntillas', 0.35, 0.55); pon(1, 0.6, 'jer-psst', 0.5); pon(1, t1, 'abu-avion', 0.36, TB); pon(1, TB, 'jer-glup', 0.55); pon(1, TB + 0.03, 'dec-golpe', 0.36); pon(1, t2 + 0.06, 'jer-contador', 0.4); pon(1, T30, 'jer-sirena', 0.34); pon(1, t3 - 0.02, 'dec-monedas-muchas', 0.26, TM); pon(1, t3 + 0.1, 'jer-oinc', 0.3); pon(1, TM - 0.4, 'abu-infla2', 0.26); pon(1, TM, 'abu-sello', 0.5); pon(1, TM + 0.06, 'jer-chillido', 0.36); }
  { const { M, R } = a[2], TO = M[0] + 0.02, TB = M[1] - 0.05, TS = R[0].ini - 0.02, TA = R[0].ini + 0.08; pon(2, 0.02, 'jer-ronca', 0.42, TO); pon(2, TO, 'ding', 0.3); pon(2, TO + 0.07, 'jer-interruptor', 0.36); pon(2, TB, 'jer-bosteza', 0.26, TS + 0.25); pon(2, TA + 0.04, 'jer-desinfla', 0.42); }
  { const { M, R } = a[3], T2 = M[2] - 0.08, TW = M[3] - 0.56, TA = TW + 0.92, TG = R[2].ini + 0.06; pon(3, 0.0, 'dec-monedas', 0.3, T2 + 0.1); pon(3, T2, 'dec-parada', 0.24); pon(3, T2 + 0.3, 'abu-tensa', 0.2, TW - 0.15); pon(3, TW, 'abu-pesa', 0.75); pon(3, TW + 0.03, 'jer-vuelo', 0.3); pon(3, TA, 'jer-boing', 0.42); pon(3, TG, 'abu-sello', 0.55); pon(3, TG + 0.12, 'abu-arpa', 0.3); }
  { const { M, R } = a[4], TP = R[1].ini, TI = M[2] - 0.05, TS = R[3].ini + 0.06; pon(4, 0.0, 'abu-heroe', 0.4, M[1]); pon(4, M[1] - 0.04, 'pop', 0.4); pon(4, TP - 0.05, 'dec-rodillo', 0.3, TP + 0.55); pon(4, TP + 0.56, 'caja', 0.36); pon(4, TI, 'jer-chan', 0.36); pon(4, TI + 0.2, 'abu-carrera', 0.34, TS); pon(4, TS + 0.02, 'abu-aplasta', 0.62); pon(4, TS + 0.42, 'jer-risa', 0.4); }
  { const { M, R } = a[5], D = a[5].f - a[5].i, TB = R[0].ini + 0.02, TC = M[1] - 0.14, TS = M[2] - 0.05, TT = D - 0.24; pon(5, 0.0, 'jer-traquetea', 0.42, TB); pon(5, TB, 'abu-revienta', 0.6); pon(5, TB + 0.05, 'jer-ropa', 0.36, TC + 0.05); pon(5, TC, 'hip-portazo', 0.5); pon(5, TC + 0.3, 'abu-chan', 0.24); pon(5, TS + 0.02, 'jer-nariz', 0.2); pon(5, Math.max(TS + 0.2, R[1].fin + 0.95), 'jer-shh', 0.42); pon(5, TT - 0.26, 'jer-trapo', 0.4); }
  return g;
};

const pildoras = {
  'es-jersey-feo': pildora3d({
    slug: 'es-jersey-feo', cuenta: 'es', voz: VOZ_ELEVEN, T: { es: { titulo: 'Vendes el jersey que te regalaron: ¿se entera Hacienda?', guion: GUION } },
    fijo: () => '<div class="hud i fmt">DINERO, EXPLICADO</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + JER.SCRIPT + '\n' + POSES + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, pausas: { 1: { dur: 0.8 }, 2: { dur: 0.9 }, 4: { dur: 0.45 }, 5: { dur: 0.5 } }, golpes, cola: 1.35, corte2d: 'seco', texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
