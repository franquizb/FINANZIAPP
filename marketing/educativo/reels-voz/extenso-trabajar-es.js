// Formato extenso (≈33 s) · @finanziapp.es (España), en 3D (reels-voz/tres.js + _paquete3d.js + _cena3d.js). Sale el jueves 24-dic-2026.
// es-trabajar-navidad · «¿Te toca trabajar en Navidad? Pues te deben algo.» Guion, fuentes, cuentas y portada: guiones/2026-12-es-trabajar-navidad.md.
// Voz: VOZ_ELEVEN (David Martin), sin tocar sus ajustes. Hermano en inglés: extenso-working-en.js (mismo mundo, ley de EE. UU.).
//
// Fuentes (comprobadas el 22-dic-2026):
// - Real Decreto 2001/1983, art. 47 (vigente en materia de fiestas laborales): si no se puede disfrutar el festivo, la empresa paga, «además de los salarios
//   correspondientes a la semana, el importe de las horas trabajadas en el día festivo […] incrementadas en un 75 por 100, como mínimo, salvo descanso
//   compensatorio». https://www.boe.es/buscar/act.php?id=BOE-A-1983-20906
// - Tribunal Supremo, Sala de lo Social, sentencia 425/2026, de 20 de abril (rec. 91/2025, ECLI:ES:TS:2026:1930): las horas en festivo no compensadas con
//   descanso se pagan como la hora ordinaria más el 75 %, además del salario; primero se busca acuerdo para librar otro día. Deja fuera a quien está
//   contratado específicamente para fines de semana. Por eso el guion dice «otro día libre» primero y el dinero después.
// - Estatuto de los Trabajadores, art. 37.2 (Navidad y Año Nuevo, fiestas nacionales, retribuidas y no recuperables) y art. 59 (un año para reclamar).
//   https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430
// - El 24 y el 31 de diciembre no son fiesta nacional. El 6 de enero de 2027 es festivo en todas las comunidades (Resolución de 8-oct-2026 de la Dirección
//   General de Trabajo, BOE de 13-oct-2026).
// - Los 10 € la hora son un ejemplo; la nómina, inventada.
const { pildora3d } = require('./tres');
const { SCRIPT: SCRIPT_P } = require('./_paquete3d');
const { SCRIPT: SCRIPT_C } = require('./_cena3d');
const { VOZ_ELEVEN } = require('./_comun');
const { cuadra } = require('../reels/_comun');
const { limpiar } = require('../voz.cjs');

// ——— cuentas ———
const HORA = 10, HORAS = 8, RECARGO = 0.75, dia = (a, m, d) => new Date(Date.UTC(a, m - 1, d)).getUTCDay();
cuadra('ocho horas a 10 €: 80 €', HORA * HORAS, 80);
cuadra('el 75 % de 80 €: 60 €', HORA * HORAS * RECARGO, 60);
cuadra('hora más 75 %: 80 + 60 = 80 × 1,75 = 140 €', HORA * HORAS * (1 + RECARGO), 140);
cuadra('Nochebuena de 2026: jueves', dia(2026, 12, 24), 4);
cuadra('Navidad de 2026: viernes', dia(2026, 12, 25), 5);
cuadra('Año Nuevo de 2027: viernes', dia(2027, 1, 1), 5);
cuadra('Reyes de 2027: miércoles', dia(2027, 1, 6), 3);

const TEXTO = `¿Te toca trabajar el 25? Te deben otro día libre o esas horas con un 75 % más, aparte de tu sueldo. 🎄

Si trabajas para una empresa:
• Navidad es festivo pagado. Si lo trabajas, lo primero es acordar otro día libre a cambio.
• Si no te lo dan, te pagan esas horas con un 75 % más, como mínimo. Ejemplo: 8 horas a 10 € son 140 € brutos, además de tu sueldo del mes.
• Año Nuevo (1 de enero) y Reyes (6 de enero) también son festivos. Nochebuena y Nochevieja no, salvo que tu convenio diga otra cosa.

Antes de pedirlo, mira esto:
• Tu convenio puede mejorarlo. Busca la palabra «festivos».
• Si te contrataron solo para fines de semana y festivos, es distinto.
• No vale para autónomos, y los funcionarios tienen sus propias normas.
• Tienes un año para reclamarlo.

Guarda este mensaje y envíaselo a tu empresa después del 25:
«Hola: el 25 de diciembre trabajé X horas. ¿Qué día libro a cambio? Si no puede ser, necesito que me paguéis esas horas con el 75 % de recargo, como dice el artículo 47 del Real Decreto 2001/1983. Gracias.»

¿Quién va a faltar este año en tu mesa por trabajar? Mándaselo hoy 👇

Contenido educativo, no es asesoramiento financiero ni jurídico. Los 10 € la hora son un ejemplo.

Fuentes: Real Decreto 2001/1983, art. 47; Tribunal Supremo, Sala de lo Social, sentencia 425/2026, de 20 de abril; Estatuto de los Trabajadores, arts. 37.2 y 59; fiestas laborales de 2027 (BOE del 13/10/2026). Consultadas el 22/12/2026.

#derechoslaborales #trabajo #navidad #nomina`;
cuadra('texto: ≤ 1.900 caracteres', [...TEXTO].length <= 1900, true);

const GUION = [
  [0, '¿Te toca §*trabajar en Navidad*? §Pues *te deben §algo*.'],                                                                        // GANCHO
  [1, 'El *{{25|veinticinco}}* §es *festivo*. §Si lo trabajas, §te corresponde §*otro día libre*.'],
  [2, '¿No te lo dan? §Entonces *te lo pagan*: §esas horas, §con un *{{75 %|setenta y cinco por ciento}} más*. §Y *aparte de tu sueldo*.'],
  [3, 'A *{{10 €|diez euros}} la hora*, §{{8|ocho}} horas §son *{{140 €|ciento cuarenta euros}}*.'],
  [4, 'Lo dice *la ley*, §y *el Supremo* §lo confirmó *en abril*.'],
  [5, 'Ojo: *Nochebuena* §no es festivo. §*Año Nuevo* §y *Reyes*, §*sí*.'],
  [6, '§Mándaselo a quien este año §*falte en tu mesa* §por trabajar.']
];
const PALABRAS = GUION.map(([, f]) => limpiar(f)).join(' ').split(/\s+/).length;
cuadra('guion: 80–115 palabras', PALABRAS >= 80 && PALABRAS <= 115, true);

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .rt { position: absolute; left: 50%; top: 1330px; padding: 11px 32px 16px; border-radius: 22px; background: rgba(9,14,27,.93); border: 4px solid #e2e8f0;
    color: #fff; font-size: 72px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums; box-shadow: 0 12px 44px rgba(0,0,0,.5); }
  .rt.p { font-size: 60px; } .rt.g { font-size: 92px; padding: 13px 32px 19px; border-width: 6px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #ef4444; background: rgba(52,7,10,.95); } .rt.turq { border-color: #5eead4; }
  .rt .a { color: #ffcf5a; } .rt .r { color: #ff8379; } .rt .t { color: #5eead4; }
  .nota { position: absolute; left: 70px; top: 1470px; max-width: 830px; font: 600 24px/1.34 ${MONO}; color: #c3cede; background: rgba(7,11,22,.84); border-radius: 10px; padding: 7px 14px; opacity: 0; }
  .flash { position: absolute; inset: 0; background: radial-gradient(circle at 50% 54%, rgba(255,246,214,.95) 0%, rgba(255,214,130,.55) 32%, rgba(255,190,90,0) 72%); opacity: 0; mix-blend-mode: screen; }
  .flash.f2 { background: radial-gradient(circle at 50% 58%, rgba(255,120,100,.95) 0%, rgba(255,60,48,.5) 36%, rgba(255,40,40,0) 76%); }
`;
const nota = (txt) => `<div class="nota">${txt}</div>`, rt = (cls, txt, st) => `<div class="rt ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;

const ESCENAS = [
  // 0 · Gancho
  { html: () => rt('roja g', 'TE TOCA <span class="r">TRABAJAR</span>', 'top:1330px') + `<div class="flash"></div><div class="flash f2"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'); sellazo(r[0], s, 0.56, R[1].ini - 0.06, -2.5); el.querySelector('.f2').style.opacity = 0.2 * imp(s, 0.34, 13); el.querySelector('.flash').style.opacity = 0.45 * imp(s, M[2] + 0.02, 7); } },
  // 1 · Festivo; en tu puesto; otro día libre
  { html: () => `<div class="flash"></div>`,
    anim: function (s, e, el) { const R = e.seg[0].res; el.querySelector('.flash').style.opacity = 0.3 * imp(s, R[1].ini + 0.02, 9) + 0.25 * imp(s, R[2].ini + 0.04, 9); } },
  // 2 · Si no, te lo pagan: +75 %, aparte de tu sueldo
  { html: () => rt('amb', '<span class="a">APARTE</span> DE TU SUELDO', 'top:1346px') + nota('RD 2001/1983, art. 47: «además de los salarios<br>correspondientes a la semana»') + `<div class="flash f2"></div><div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res; ver(el.querySelector('.rt'), s, R[2].ini); ver(el.querySelector('.nota'), s, R[2].ini + 0.35); el.querySelector('.f2').style.opacity = 0.28 * imp(s, 0.25 + (M[0] - 0.25) * 0.5, 9); el.querySelector('.flash:not(.f2)').style.opacity = 0.3 * imp(s, R[0].ini + 0.02, 9) + 0.34 * imp(s, R[1].ini + 0.03, 8); } },
  // 3 · La cuenta
  { html: () => rt('', '<span class="a">1 HORA</span>', 'top:1330px') + rt('', '8 HORAS × 10 €', 'top:1400px') + rt('turq', '+75 % <span class="t">POR SER FESTIVO</span>', 'top:1400px;font-size:62px') + rt('amb g', 'POR <span class="a">8 HORAS</span> EL 25', 'top:1296px') + nota('8 h × 10 € = 80 € · 80 € × 1,75 = 140 € brutos<br>(ejemplo; si no te dan otro día libre)') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'), t1 = R[0].ini + 0.04, m0 = Math.max(t1 + 0.5, M[0] - 0.42), t8 = m0 + 0.32, tT = R[1].ini + 0.02, t6 = Math.min(tT - 0.42, Math.max(t8 + 0.34, M[0] + 0.24)); ver(r[0], s, t1 + 0.16, m0 - 0.02); ver(r[1], s, t8, t6 - 0.02); ver(r[2], s, t6 + 0.04, tT - 0.06); ver(r[3], s, tT + 0.18); ver(el.querySelector('.nota'), s, tT + 0.32); el.querySelector('.flash').style.opacity = 0.42 * imp(s, R[1].ini + 0.02, 8); } },
  // 4 · La ley y el Supremo
  { html: () => rt('amb g', '<span class="a">ABRIL</span> DE 2026', 'top:930px') + nota('Tribunal Supremo, Sala de lo Social:<br>sentencia 425/2026, de 20 de abril') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res; sellazo(el.querySelector('.rt'), s, R[2].ini - 0.02, null, -3); ver(el.querySelector('.nota'), s, R[1].ini + 0.4); el.querySelector('.flash').style.opacity = 0.32 * imp(s, R[1].ini + 0.12, 8); } },
  // 5 · Qué días sí y cuáles no
  { html: () => `<div class="flash f2"></div><div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas; el.querySelector('.f2').style.opacity = 0.28 * imp(s, M[0] + 0.04, 9); el.querySelector('.flash:not(.f2)').style.opacity = 0.26 * imp(s, M[3] + 0.04, 9); } },
  // 6 · Mándaselo
  { html: () => rt('turq g', '<span class="t">MÁNDASELO</span>', 'top:1360px') + rt('turq p', 'A QUIEN FALTE <span class="t">EN TU MESA</span>', 'top:1380px') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'), T0 = e.fin - e.ini, tC = Math.min(M[2] + 0.42, T0 - 2.1); ver(r[0], s, M[0] + 0.05, R[0].ini - 0.04); ver(r[1], s, R[0].ini, T0 - 0.55); el.querySelector('.flash').style.opacity = 0.3 * imp(s, tC, 7); } }
];

// ————————————————————————————————————————————————————————————————————————————————————————————————————————————————
// Coreografías (página): Ek(t, s, e, W, X, C); s = segundos de la escena.
// ————————————————————————————————————————————————————————————————————————————————————————————————————————————————
// La familia en la mesa. o = { brindis (0..1), susto, pena, abrazo, alegre, mirar: [x, y, z], mk (0..1) }
const FAMILIA = function (t, s, C, o) {
  const br = o.brindis || 0, sus = o.susto || 0, pe = o.pena || 0, ab = o.abrazo || 0, al = o.alegre || 0;
  C.gen.forEach((p, i) => { const F = C.FAM[i], w = Math.sin(t * 5.2 + i * 1.7), L = i % 2 ? -1 : 1, q = i < 2 ? ab : 0, ba = [-0.62, 0.05, -1.15], up = [-2.28 + 0.05 * w, -0.16 + 0.04 * Math.sin(t * 4 + i), -0.22], sr = [-1.5, 0.75, -1.5], ale = [-2.7, 0.35 + 0.12 * Math.sin(t * 13 + i), -0.3], abz = [-1.42, -0.22, -0.75];
    const mano = L > 0 ? 'bi' : 'bd', otra = L > 0 ? 'bd' : 'bi', g = (A) => mezcla(mezcla(A, ale, i < 2 ? 0 : al), abz, q), vaso = 1 - Math.max(q, i < 2 ? 0 : al) * 1;
    C.pose(p.a, { x: F.x * (1 - 0.2 * q), z: F.z, rot: lerp(F.rot, i ? -1.15 : 1.15, q), esc: F.esc, y: 0.05 * sus * Math.abs(Math.sin(t * 20 + i)) + 0.05 * al * Math.abs(Math.sin(t * 9 + i)), inclina: 0.06 * br - 0.16 * sus + 0.05 * pe + 0.12 * q, piel: C.PIEL[i], [mano]: g(mezcla(mezcla(ba, up, br), [-1.35, 0.1, -1.5], sus * 0.7)), [otra]: g(mezcla(ba, sr, sus)) });
    p.gor.rotation.z = 0.05 + 0.03 * w; C.mira(p, o.mirar || [0, 1.5, 0.1], (o.mk == null ? 0.55 : o.mk) * (i < 2 && o.mk2 != null ? o.mk2 : 1)); C.gesto(p.cara, { feliz: (br > 0.5 || al > 0.4 || q > 0.4) && sus < 0.1 ? 1 : 0, susto: sus, pena: pe, cierra: Math.max(0, 1 - Math.abs(((t * 0.9 + i * 0.37) % 1.9) - 0.9) * 14) });
    if (vaso > 0.9) C.copa(i, p.a, L, { rz: 0.12 * w * br + (sus ? 0.25 * Math.sin(t * 31 + i) * sus : 0) }); C.silla(i + 1, { x: F.x - 0.02 * Math.sin(F.rot), z: F.z - 0.02 * Math.cos(F.rot), ry: F.rot, esc: 0.98 }); });
};
// La protagonista brindando en su silla (primer y último fotograma)
const BRINDA = function (t, W, C, o) { const w = Math.sin(t * 5.2 + 2); C.pose(W.H, Object.assign({ x: 0, y: 0, z: -1.0, rot: 0, esc: 1, sentado: 1, piel: C.YOP.piel, inclina: 0.06, bd: [-2.36 + 0.05 * w, -0.1, -0.2], bi: [-0.9, 0.3, -1.5] }, o || {})); C.gesto(C.YO.cara, { feliz: 1 }); C.mira(C.YO, [0, 1.5, 1.5], 0.6); C.copa(4, W.H, -1, { rz: 0.1 * w }); };

// 0 · 0,00 s brindan · 0,34 s cae el despertador y la del centro sale disparada · 1,2 s su gorro cae en la silla vacía y todos la miran · oro: TE DEBEN ALGO
const E0 = function (t, s, e, W, X, C) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, TG = 0.34, TS = 0.36, TH = 1.02, YG = 1.245, tD = R[1].ini + 0.02, tA = M[2] + 0.02;
  const sh = sacude(s, [[TG, 0.17], [TH, 0.05], [tD, 0.1], [tA, 0.15]]), foc = suave(tramo(s, 0.76, 1.04)), oro = tramo(s, tD - 0.1, tD + 0.05);
  camara(W, via(s, [[0, [0.1, 1.8, 4.95], [0.0, 1.42, -0.8]], [TG, [0.03, 1.76, 4.5], [0, 1.44, -0.8], 'r'], [TG + 0.1, [0.03, 1.88, 4.75], [0, 1.5, -0.8], 'g'], [0.76, [0.0, 1.92, 4.5], [0, 1.5, -0.8], 'r'], [1.08, [-0.06, 2.0, 3.5], [0, 1.2, -0.9]], [tD - 0.1, [-0.12, 1.98, 3.15], [0, 1.18, -0.9], 'r'], [tD + 0.1, [0.0, 1.95, 4.1], [0, 1.24, -0.9], 'g'], [D + 0.3, [0.14, 1.92, 3.7], [0, 1.24, -0.9], 'r']]), sh);
  X.luz({ hemi: lerp(0.62, 0.26, foc), sol: lerp(1.0, 0.26, foc), solC: 0xffe9cc, contra: 0.35, fondo: 0x120a10, suelo: 0x2a1712, cal: [lerp(1.5, 0.7, foc) * (1 - 0.5 * oro), 0, 1.3, 0.55, 0xffa552], col: [1.2 * imp(s, TG, 5), 0, 1.6, 0.8, 0xff3b30], foco: [6.5 * foc * (1 - 0.8 * oro), 0, -1.05, 0xffe6b8] }); X.sombra(3, 0, 0.8, -0.4);
  C.comedor(t, { luces: lerp(1, 0.4, foc), late: 0.05 * imp(s, TG, 6), ilum: lerp(1, 0.3, foc) * (1 - 0.55 * oro) }); C.mesaPuesta(t, { salta: s < TG ? -1 : s - TG }); C.uniforme('cena');
  const sus = tramo(s, TG, TG + 0.08) * (1 - suave(tramo(s, 0.9, 1.14))), br = 1 - suave(tramo(s, TG, TG + 0.25)), ale = suave(tramo(s, tA, tA + 0.2));
  FAMILIA(t, s, C, { brindis: br, susto: sus, pena: suave(tramo(s, 0.94, 1.16)) * (1 - ale), alegre: ale, mirar: s < TG + 0.05 ? [0, 1.55, 0] : s < 0.75 ? [0, 2.6, -0.8] : ale > 0 ? [0, 2.4, 0.6] : [0, 1.1, -1.0], mk: s < TG ? 0.6 : s < 0.75 || ale > 0 ? 0.95 : 0.6, mk2: s < 0.75 || ale > 0 ? 1 : 0.6 });
  const v = Math.max(0, s - TS), y = 1.2 * v + 21 * v * v; C.silla(0, { x: 0, z: -1.05, rz: 0.07 * imp(s, TS, 5) * Math.sin((s - TS) * 34) + 0.03 * imp(s, TH, 6) * Math.sin((s - TH) * 30), rx: 0.05 * imp(s, TH, 7) * Math.sin((s - TH) * 30), esc: 1.0 });
  if (s < TS) BRINDA(t, W, C); else if (y < 3.4) { const q = tramo(s, TS, TS + 0.1); C.pose(W.H, { x: 0, y, z: -1.0, rot: 0, esc: 1, sentado: 1, piel: C.YOP.piel, inclina: 0.06 - 0.1 * q, bd: mezcla([-2.3, -0.1, -0.2], [-2.7, 0.7, -0.2], q), bi: mezcla([-0.9, 0.3, -1.5], [-2.7, 0.7, -0.2], q), pi: mezcla([-1.5, 1.5], [-0.5, 0.3], q), pd: mezcla([-1.5, 1.5], [-0.9, 1.3], q) }); C.gesto(C.YO.cara, { susto: q }); C.mira(C.YO, [0, 1.5, 1.5], 0.6); }
  C.YO.gor.visible = s < TS + 0.03; C.rayas(s, TS + 0.02, 0.42, 0, -0.9, 0.7, 3.6); X.polvo(s, TS + 0.02, 0, 0.6, -0.95, 0.8);
  // el gorro gira en el aire y se cuelga de la silla vacía
  if (s > TS + 0.03) { const u = tramo(s, TS + 0.03, TH), a = Math.max(0, s - TH), g = 1 - u, q = s > TH ? Math.exp(-a * 5) * Math.sin(a * 22) : 0; X.pon(C.gorro, { x: lerp(0, 0.15, u) + 0.1 * Math.sin(u * PI * 2), y: s < TH ? 1.62 + 3.84 * u * g + (YG - 1.62) * u * u : YG + 0.06 * Math.exp(-a * 7) * Math.abs(Math.sin(a * 17)), z: lerp(-0.98, -1.25, u), ry: 4 * PI * u, rz: 0.5 * g * Math.sin(u * 14) - 0.24 * u + 0.16 * q, rx: -0.35 * g * Math.sin(u * 9), esc: 1.24 }); }
  X.halo({ x: 0, y: 1.05, z: -1.5, esc: 2.3, op: (0.3 * foc + 0.4 * imp(s, TH, 5)) * (1 - 0.6 * oro), color: 0xffd48a }); C.haz({ x: 0, z: -1.1, op: 0.62 * foc * (1 - 0.7 * oro) });
  // despertador: cae, suena y salta fuera de la mesa
  { const c = tramo(s, TG - 0.2, TG), q = Math.max(0, s - 0.74); if (s > TG - 0.22 && q < 0.8) C.despertador({ t, x: 0.02 + 2.0 * q, y: C.MY + 0.02 + 3.6 * (1 - c * c) + (s > TG ? 0.12 * Math.exp(-(s - TG) * 6) * Math.abs(Math.sin((s - TG) * 16)) : 0) + 3.0 * q - 9 * q * q, z: 0.42 + 2.2 * q, ry: -0.12 + 1.5 * q, rz: 0.35 * (1 - c) - 5 * q, esc: 1.02, suena: s > TG ? 1 : 0, h: 7, aplasta: 1 - 0.2 * Math.sin(tramo(s, TG, TG + 0.12) * PI) }); }
  X.onda(0, s, TG, 0, C.MY + 0.03, 0.4, 0.75, 0xffd98a); X.halo({ x: 0, y: 1.3, z: 0.1, esc: 3.0, op: 0.36 * imp(s, TG, 7), color: 0xff9a50 });
  C.velo({ px: 540, py: 985, d: 2.75, an: 1700, al: 1100, op: 0.4 * oro });
  X.cae('te', 'TE DEBEN', s, tD, { px: 540, py: 845, d: 2.3, alto: 215, max: 960, rz: -0.03 }); X.cae('algo', 'ALGO', s, tA, { px: 540, py: 1115, d: 2.2, alto: 330, max: 900, rz: -0.03 });
  X.lluvia(s, tA - 0.02, { n: 130, dur: 1.0, de: [0, 4.0, -0.2], abre: [1.2, 0.5, 0.9], v: [0, -2, 0], dv: [0.4, 0.8, 0.4], suelo: 0.76, sem: 3 });
};

// 1 · El 25, FESTIVO → tú, en tu puesto (bar, hospital, tienda: el plató gira) → caen dos regalos y el primero se abre: otro día libre.
const E1 = function (t, s, e, W, X, C) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, r0 = R[0].ini, tF = R[1].ini + 0.02, c1 = M[1] - 0.16, c2 = Math.min(M[2] + 0.3, R[2].ini - 0.34), tL = R[2].ini + 0.06;
  if (s < c1) {
    const sh = sacude(s, [[r0, 0.05], [tF, 0.16]]); camara(W, via(s, [[0, [0.55, 2.35, 3.5], [0.08, 1.95, -2.2]], [r0, [0.3, 2.1, 2.9], [0, 1.95, -2.2], 'r'], [tF - 0.06, [0.1, 2.0, 2.7], [0, 1.92, -2.2], 'r'], [tF + 0.08, [0, 1.85, 3.1], [0, 1.78, -2.2], 'g'], [c1, [-0.25, 1.8, 2.75], [0, 1.78, -2.2], 'r']]), sh);
    X.luz({ hemi: 0.7, sol: 1.15, solC: 0xffe9cc, contra: 0.4, fondo: 0x120a10, suelo: 0x2a1712, cal: [1.2 + 1.6 * imp(s, tF, 5), 0, 1.9, 0.6, 0xffb060] }); X.sombra(3.4, 0, 1.2, -1.4); C.comedor(t, { late: 0.09 * imp(s, r0, 6), sopla: 0.05 * imp(s, 0.05, 4) * Math.sin(s * 20) });
    { const v = Math.max(0, s - 0.06); if (v < 0.75) C.hoja(0, { x: -1.5 * v - 1.6 * v * v, y: 1.92 + 1.5 * v - 4.4 * v * v, z: -1.72 + 3.2 * v, rx: -1.1 * v - 1.2 * v * v, ry: 0.9 * v, rz: 0.5 * v + 1.3 * v * v, esc: 2.06 }); }
    X.cae('fes', 'FESTIVO', s, tF, { px: 540, py: 1285, d: 2.2, alto: 260, max: 985, rz: -0.035, mat: X.ROJO3 }); C.confeti(s, tF, { x: 0, y: 1.3, z: -0.4, k: 1.25 });
  } else if (s < c2) {
    const pa = (c2 - c1) / 3, k = Math.min(2, Math.floor((s - c1) / pa)), q = s - c1 - k * pa, u = sale(tramo(q, 0, 0.2)), giro = k - (1 - u) * (k ? 1 : 0.6), sh = sacude(s, [[c1 + 0.1, 0.05], [c1 + pa + 0.1, 0.05], [c1 + 2 * pa + 0.1, 0.05]]), w = Math.sin(t * 6);
    camara(W, via(s, [[c1, [0.45, 1.7, 3.55], [0.02, 1.62, 0]], [c2, [-0.36, 1.68, 3.3], [-0.02, 1.6, 0], 'r']]), sh); X.luz({ hemi: k === 1 ? 0.8 : 0.72, sol: 1.0, solC: k === 1 ? 0xf2fbff : 0xffead0, contra: 0.5, fondo: 0x0d0f18, suelo: 0x1c1a22, cal: [k === 1 ? 0.5 : 1.5, 0.2, 2.0, 1.3, 0xffb468] }); X.sombra(3.2, 0, 1.0, 0);
    C.plato({ t, z: -0.75, giro }); C.uniforme(['bar', 'hospital', 'tienda'][k]); C.YO.gor.visible = true;
    const P = [{ bd: [-0.75, 0.42, -1.75], bi: [-0.35, 0.3, -0.92] }, { bd: [-2.5, 0.5, -0.5 + 0.25 * w], bi: [-0.55, 0.05, -1.35] }, { bd: [-0.95, -0.02, -0.62], bi: [-0.95, -0.02, -0.62] }][k]; C.pose(W.H, Object.assign({ x: 0, z: 0, rot: 2 * PI * (1 - u) + 0.12 * Math.sin(t * 3), esc: 1, sentado: 0, y: 0.05 * Math.sin(u * PI), piel: C.YOP.piel }, P)); C.gesto(C.YO.cara, { rie: 0.8 }); C.mira(C.YO, [0, 1.55, 3], 0.6);
    if (k === 0) { const h = C.mano(W.H, -1, 0.4); X.pon(C.bandejaM, { x: h.x, y: h.y + 0.02, z: h.z, ry: t, esc: 1.15 }); } if (k === 2) { const h = C.mano(W.H, 0.5, 0.36), g = C.mano(W.H, -1, 0.36); C.regalo(2, { x: (h.x + g.x) / 2, y: h.y - 0.1, z: (h.z + g.z) / 2 + 0.05, ry: 0.2, esc: 0.42 }); }
  } else {
    const g1 = c2 + 0.08, g2 = c2 + 0.22, sh = sacude(s, [[g1, 0.09], [g2, 0.09], [tL, 0.11]]), u = sale(tramo(s, c2 - 0.02, c2 + 0.24)), op = tramo(s, tL, tL + 0.3), fel = suave(tramo(s, tL, tL + 0.25)), cae1 = (a) => { const c = tramo(s, a - 0.2, a), b = tramo(s, a, a + 0.22); return 2.8 * (1 - c * c) + 0.1 * Math.sin(b * PI) * (1 - b); };
    camara(W, via(s, [[c2, [-0.3, 1.5, 5.1], [0, 1.02, 0]], [tL, [0.05, 1.42, 4.75], [0, 1.02, 0], 'r'], [tL + 0.12, [0.0, 1.45, 5.05], [0, 1.08, 0], 'g'], [D + 0.3, [-0.06, 1.42, 4.78], [0, 1.08, 0], 'r']]), sh); X.luz({ hemi: 0.72, sol: 1.05, solC: 0xffead0, contra: 0.5, fondo: 0x0d0f18, suelo: 0x2a1a14, cal: [1.6, 0.2, 2.0, 1.4, 0xffb468], col: [1.7 * imp(s, tL, 2.5), -0.5, 1.2, 1.5, 0x2dd4bf] }); X.sombra(3.2, 0, 0.8, 0.3);
    C.plato({ t, z: -0.75, giro: 2 + u, mostrador: s < c2 + 0.08 }); C.uniforme('bar'); C.YO.gor.visible = true;
    C.pose(W.H, { x: 0.26 * suave(tramo(s, tL - 0.1, tL + 0.2)), z: 0.02, rot: 2 * PI * (1 - u) - 0.25 * fel, esc: 1, sentado: 0, y: 0.1 * Math.abs(Math.sin((s - tL) * 9)) * fel, piel: C.YOP.piel, bd: mezcla([-0.5, 0.75, -0.8], [-2.7, 0.35, -0.3], fel), bi: mezcla([-0.5, 0.75, -0.8], [-2.7, 0.35, -0.3], fel) }); C.gesto(C.YO.cara, { feliz: fel > 0.4 ? 1 : 0, rie: 0.8 }); C.mira(C.YO, fel > 0 ? [-0.7, 1.4, 1.4] : [s < g2 ? -0.5 : 0.5, 0.4, 1.4], 0.8);
    if (s > g1 - 0.2) C.regalo(0, { x: -0.46, y: 0.01 + cae1(g1), z: 0.95, ry: 0.12, esc: 0.76, txt: 'OTRO|DÍA LIBRE', vuela: s - tL, lado: -1, aplasta: 1 - 0.18 * Math.sin(tramo(s, g1, g1 + 0.14) * PI) + (s > tL - 0.16 && s < tL ? -0.14 * Math.sin(tramo(s, tL - 0.16, tL) * PI) : 0) }); if (s > g2 - 0.2) C.regalo(1, { x: 0.46, y: 0.01 + cae1(g2), z: 0.95, ry: -0.12, esc: 0.76, txt: '+75 %', aplasta: 1 - 0.18 * Math.sin(tramo(s, g2, g2 + 0.14) * PI) });
    X.polvo(s, g1, -0.5, 0.03, 1.0, 0.6); if (s > g2) X.polvo(s, g2, 0.5, 0.03, 1.0, 0.6);
    if (s > tL) { const r = rebote(tramo(s, tL, tL + 0.34)); X.pon(C.diaLibre, { x: -0.4, y: lerp(0.45, 1.38, r), z: 1.05, ry: 0.1 + 6.28 * (1 - sale(op)) + 0.08 * Math.sin(s * 3), rz: 0.04 * Math.sin(s * 4), esc: lerp(0.2, 0.86, r) }); X.halo({ x: -0.44, y: 1.4, z: 0.7, esc: 2.6, op: 0.35 + 0.6 * imp(s, tL, 4), color: TURQH }); C.confeti(s, tL, { x: -0.5, y: 0.7, z: 1.0, k: 0.9 }); }
  }
};

// 2 · ¿No te lo dan? El día libre se va; se abre el otro regalo: chorro de monedas; tus 8 horas, +75 % → la nómina entera y, al lado, el montón.
const E2 = function (t, s, e, W, X, C) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, tN = 0.25 + (M[0] - 0.25) * 0.5, tA = R[0].ini + 0.02, tH = M[1], tP = R[1].ini + 0.03, c1 = M[3] - 0.08, GX = 0.46, GZ = 0.95;
  if (s < c1) {
    const sh = sacude(s, [[tN, 0.13], [tA, 0.13], [tP, 0.17]]), fel = suave(tramo(s, tA, tA + 0.25)), v = Math.max(0, s - tN - 0.12), cen = suave(tramo(s, M[0] - 0.05, tA - 0.02)), p75 = tramo(s, tP - 0.1, tP + 0.05);
    camara(W, via(s, [[0, [-0.06, 1.42, 4.78], [0, 1.08, 0]], [tN, [-0.08, 1.42, 4.6], [-0.02, 1.1, 0], 'r'], [tN + 0.1, [-0.05, 1.42, 4.8], [0, 1.1, 0], 'g'], [M[0] - 0.05, [0.0, 1.42, 4.6], [0.04, 1.08, 0], 'r'], [tA - 0.03, [0.3, 1.42, 4.0], [0.08, 1.1, 0.3]], [tA + 0.12, [0.15, 1.5, 4.9], [0.02, 1.2, 0], 'g'], [tH, [0.0, 1.5, 4.7], [0, 1.2, 0], 'r'], [tP - 0.05, [-0.15, 1.5, 4.5], [0, 1.2, 0], 'r'], [tP + 0.1, [0, 1.5, 4.9], [0, 1.2, 0], 'g'], [c1, [0.2, 1.5, 4.5], [0, 1.2, 0], 'r']]), sh);
    X.luz({ hemi: 0.72 - 0.38 * p75, sol: 1.05 - 0.7 * p75, solC: 0xffead0, contra: 0.5, fondo: 0x0d0f18, suelo: 0x2a1a14, cal: [(1.6 + 1.4 * fel) * (1 - 0.62 * p75), 0.2, 1.8, 1.6, 0xffb040], col: [2.2 * imp(s, tN, 3), -0.4, 1.4, 1.6, 0xff3b30] }); X.sombra(3.2, 0, 0.8, 0.3); C.plato({ t, z: -0.75, giro: 3, mostrador: false }); C.uniforme('bar'); C.YO.gor.visible = true;
    const tri = tramo(s, tN, tN + 0.15) * (1 - tramo(s, tA - 0.05, tA + 0.05)); C.pose(W.H, { x: lerp(0.26, 0, cen), z: 0.02, rot: -0.2 * (1 - fel), esc: 1, sentado: 0, y: 0.12 * Math.abs(Math.sin((s - tA) * 8)) * fel, piel: C.YOP.piel, bd: mezcla([-0.7, 0.85, -1.1], [-2.7, 0.4 + 0.1 * Math.sin(s * 14), -0.3], s < tN ? 1 : fel), bi: mezcla([-0.7, 0.85, -1.1], [-2.7, 0.4 + 0.1 * Math.sin(s * 14 + 1), -0.3], s < tN ? 1 : fel) }); C.gesto(C.YO.cara, { feliz: s < tN || fel > 0.4 ? 1 : 0, pena: tri }); C.mira(C.YO, s < M[0] ? [-0.7, 1.4, 1.4] : fel > 0 ? [0, 2.0, 2.4] : [GX, 0.4, 1.4], 0.8);
    // el día libre se va
    if (v < 0.9) { X.pon(C.diaLibre, { x: -0.4 - 0.9 * v, y: 1.38 + 1.1 * v - 6.5 * v * v, z: 1.05 + 0.4 * v, ry: 0.1, rx: -2 * v, rz: 0.04 * Math.sin(s * 4) + 3.4 * v + 0.12 * imp(s, tN, 6) * Math.sin(s * 60), esc: 0.86 }); C.regalo(0, { x: -0.46 - 3.2 * v * v, y: 0.01, z: 0.95, ry: 0.12 + 1.2 * v, rz: 0.5 * v, esc: 0.76, txt: 'OTRO|DÍA LIBRE', vuela: 3 }); if (s > tN - 0.13 && v < 0.5) X.cae('xx', '×', s, tN, { px: 330 - 500 * v * v, py: 760 + 1500 * v * v, d: 2.7, alto: 640, mat: X.ROJO3, rz: 0.05 - v }); }
    // el otro regalo: tiembla, se abre y suelta monedas
    const te = tramo(s, M[0], tA) * (s < tA ? 1 : 0), gx = lerp(GX, 0, cen); C.regalo(1, { x: gx + 0.02 * te * Math.sin(s * 70), y: 0.01 + 0.03 * te * Math.abs(Math.sin(s * 34)), z: GZ, ry: -0.12 * (1 - cen), rz: 0.05 * te * Math.sin(s * 52), esc: 0.76 + 0.12 * cen, txt: '+75 %', vuela: s - tA, lado: 1, aplasta: 1 - 0.16 * Math.sin(tramo(s, tA - 0.2, tA) * PI) + 0.12 * imp(s, tA, 8) });
    X.lluvia(s, tA, { n: 190, dur: c1 - tA + 0.4, de: [0, 0.6, GZ], abre: [0.16, 0, 0.16], v: [0, 6.4, 0.2], dv: [1.5, 1.3, 1.0], suelo: 0, sem: 9, esc: 1.0 }); X.halo({ x: 0, y: 0.8, z: GZ - 0.3, esc: 3.2, op: 0.3 * fel + 0.7 * imp(s, tA, 4), color: OROH });
    // tus ocho horas salen del regalo y se ponen en fila
    for (let i = 0; i < 8; i++) { const a = tH - 0.06 + i * 0.045, u = tramo(s, a, a + 0.34); if (u <= 0) continue; const w = sale(u), Q = X.enPantalla(180 + 240 * (i % 4), 575 + 215 * Math.floor(i / 4) + 8 * Math.sin(s * 4 + i), 2.9), A = [0, 0.7, GZ], p = mezcla(A, Q, w); p[1] += 0.5 * Math.sin(u * PI); C.ficha(i, { x: p[0], y: p[1], z: p[2], ry: 6.28 * (1 - w) + 0.2 * Math.sin(s * 3 + i), rx: -0.05, esc: lerp(0.2, 0.62, w) * (1 + 0.16 * imp(s, tP, 7)), h: 8 + i + s }); }
    C.velo({ px: 540, py: 1060, d: 2.65, an: 1500, al: 640, op: 0.4 * p75 }); X.cae('p75', '+75 %', s, tP, { px: 540, py: 1060, d: 2.25, alto: 330, max: 970, rz: -0.03 });
  } else {
    const tQ = R[2].ini - 0.02, sh = sacude(s, [[c1 + 0.12, 0.07], [tQ, 0.08], [tQ + 0.5, 0.05]]); camara(W, via(s, [[c1, [-0.4, 1.8, 3.95], [-0.12, 1.52, 0.6]], [tQ, [-0.12, 1.77, 3.9], [0, 1.5, 0.6], 'r'], [D + 0.3, [0.14, 1.74, 3.72], [0.01, 1.49, 0.6], 'r']]), sh);
    X.luz({ hemi: 0.7, sol: 1.05, solC: 0xffead0, contra: 0.5, fondo: 0x0d0f18, suelo: 0x2a1a14, cal: [1.3 + 1.2 * tramo(s, tQ, tQ + 0.5), 0.5, 2.0, 1.4, 0xffb040] }); X.sombra(2.6, 0, 1.2, 0.4); C.plato({ t, z: -0.75, giro: 3, rotulo: false });
    const n = rebote(tramo(s, c1 - 0.04, c1 + 0.22)); X.pon(C.nomina, { x: -0.39, y: 1.04 + 0.46 + 1.6 * (1 - n), z: 0.62, rx: -0.06, ry: 0.16, rz: 0.012 * Math.sin(s * 3), esc: 0.62 }); X.halo({ x: -0.38, y: 1.5, z: 0.35, esc: 1.5, op: 0.3 + 0.4 * imp(s, c1 + 0.15, 4), color: TURQH });
    C.torres(s, tQ - 0.05, 0.95, { x: 0.38, y: 1.036, z: 0.66, esc: 0.86, cols: [[-0.19, -0.02, 13], [0.13, -0.08, 18], [-0.03, 0.2, 9], [0.28, 0.17, 7], [0.42, -0.09, 11]] }); X.halo({ x: 0.42, y: 1.35, z: 0.3, esc: 1.7, op: 0.35 * tramo(s, tQ, tQ + 0.6) + 0.3 * imp(s, tQ + 0.9, 4), color: OROH });
    X.cae('mas', '+', s, tQ - 0.06, { px: 562, py: 860, d: 2.2, alto: 190, mat: C.TUR }); X.lluvia(s, tQ + 0.2, { n: 40, dur: 1.2, de: [0.42, 3.4, 0.6], abre: [0.3, 0.3, 0.15], v: [0, -2, 0], dv: [0.2, 0.6, 0.1], suelo: 1.036, sem: 21, esc: 0.8 });
  }
};

// 3 · La cuenta: una hora, 10 € → ocho horas, 80 € → +60 € → 140 €.
const E3 = function (t, s, e, W, X, C) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, t1 = R[0].ini + 0.04, m0 = Math.max(t1 + 0.5, M[0] - 0.42), t8 = m0 + 0.32, tT = R[1].ini + 0.02, t6 = Math.min(tT - 0.42, Math.max(t8 + 0.34, M[0] + 0.24)), fu = tramo(s, tT - 0.16, tT - 0.01), su = suave(tramo(s, tT - 0.08, tT + 0.14)), sh = sacude(s, [[t1, 0.1], [t8, 0.08], [t6, 0.1], [tT, 0.2]]);
  camara(W, via(s, [[0, [0.5, 1.7, 3.9], [0.05, 1.45, 0]], [m0, [0.1, 1.62, 3.6], [0, 1.42, 0], 'r'], [tT - 0.05, [-0.25, 1.6, 3.4], [0, 1.42, 0], 'r'], [tT + 0.1, [0, 1.65, 4.1], [0, 1.45, 0], 'g'], [D + 0.3, [0.35, 1.62, 3.6], [0, 1.45, 0], 'r']]), sh);
  X.luz({ hemi: 0.42, sol: 0.5, solC: 0xffe2c0, contra: 0.6, fondo: 0x0d0f18, suelo: 0x2a1a14, cal: [1.2 + 2.2 * imp(s, tT, 2), 0, 1.6, 1.8, 0xffb040], col: [1.4 * imp(s, t6, 3), 0, 1.4, 1.8, 0x2dd4bf] }); X.sombra(3, 0, 1, 0); C.plato({ t, z: -0.95, giro: 2, rotulo: false }); C.velo({ px: 540, py: 900, d: 3.4, an: 2900, al: 2900, op: 0.8, color: 0x0a1a38 });
  if (s < m0 + 0.1) { const u = rebote(tramo(s, -0.1, 0.24)), q = tramo(s, m0 - 0.08, m0 + 0.1), p = X.enPantalla(540, 690 - 700 * q * q, 2.9); C.ficha(0, { x: p[0], y: p[1], z: p[2], ry: 6.28 * (1 - sale(tramo(s, -0.1, 0.4))) + 0.16 * Math.sin(s * 3), rx: -0.04, esc: 1.35 * u, h: 8 + 1.0 * suave(tramo(s, 0.15, t1 + 0.3)) }); X.halo({ x: p[0], y: p[1], z: p[2] - 0.3, esc: 1.8, op: 0.35, color: OROH }); X.cae('d10', '10 €', s, t1, { px: 540, py: 1110 + 1500 * q * q, d: 2.3, alto: 320, max: 900, rz: -0.03 }); }
  else { for (let i = 0; i < 8; i++) { const a = m0 + 0.02 + i * 0.042, c = tramo(s, a - 0.12, a + 0.02), b = tramo(s, a + 0.02, a + 0.2); if (c <= 0) continue; const p = X.enPantalla(lerp(180 + 240 * (i % 4), 540, fu * fu), lerp(580 + 215 * Math.floor(i / 4), 960, fu * fu) - 900 * (1 - c * c) - 26 * Math.sin(b * PI) * (1 - b), 2.9); if (fu < 1) C.ficha(i, { x: p[0], y: p[1], z: p[2], ry: 0.18 * Math.sin(s * 3 + i), rx: -0.05, esc: 0.62 * (1 - 0.7 * fu), h: 8 + i + 1.0 * tramo(s, a, a + 0.5) }); }
    X.cae('d80', '80 €', s, t8, { px: lerp(540, 268, su), py: lerp(1010, 640, su), d: 2.3, alto: lerp(235, 152, su), max: 900 }); X.cae('d60', '+60 €', s, t6, { px: lerp(540, 768, su), py: lerp(1262, 640, su), d: 2.2, alto: lerp(225, 150, su), max: 900, mat: C.TUR }); }
  X.cae('d140', '140 €', s, tT, { px: 540, py: 990, d: 2.1, alto: 430, max: 1000, rz: -0.03 }); const c = X.enPantalla(540, 990, 3.2); X.halo({ x: c[0], y: c[1], z: c[2], esc: 4.6, op: 0.6 * imp(s, tT, 4) + 0.2 * tramo(s, tT, tT + 0.1), color: OROH }); X.lluvia(s, tT - 0.02, { n: 200, dur: 1.4, de: [0, 4.6, 0.6], abre: [1.5, 0.8, 0.8], v: [0, -2.4, 0], dv: [0.4, 0.8, 0.4], suelo: 0, sem: 17 });
};

// 4 · La ley (artículo 47, con rotulador) → el mazo golpea delante del Tribunal Supremo.
const E4 = function (t, s, e, W, X, C) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, tL = R[0].ini, c1 = M[0] - 0.02, tG = R[1].ini + 0.12, tB = R[2].ini + 0.02; X.navidad(t, 0.8);
  if (s < c1) {
    const ab = suave(tramo(s, 0.02, 0.34)), sh = sacude(s, [[0.1, 0.12], [0.34, 0.05]]); camara(W, via(s, [[0, [0.1, 1.7, 4.9], [0.3, 1.4, 0]], [0.3, [0.2, 1.6, 4.5], [0.15, 1.36, 0], 'r'], [tL + 0.1, [0.5, 1.5, 3.1], [0.46, 1.3, 0]], [c1, [0.54, 1.46, 2.75], [0.5, 1.27, 0], 'r']]), sh); X.luz({ hemi: 0.75, sol: 1.1, solC: 0xfff0dc, contra: 0.9, fondo: 0x120d14, suelo: 0x2a1a14, cal: [1.6, 0.4, 2.2, 1.8, 0xffc07a] }); X.sombra(2.6, 0, 1.2, 0); X.pon(C.biblioteca, {}); C.velo({ px: 540, py: 900, d: 5.4, an: 2300, al: 2000, op: 0.42 });
    C.libroAbierto({ x: 0, y: 1.36 + 0.9 * (1 - rebote(tramo(s, -0.12, 0.2))), z: 0, rx: -0.12, ry: -0.06, tipo: 'ley', abre: ab, marca: tramo(s, tL - 0.02, tL + 0.62) }); X.halo({ x: 0.2, y: 1.3, z: -0.5, esc: 4, op: 0.4, color: OROH }); X.polvo(s, 0.12, 0, 0.66, 0.25, 0.8);
  } else {
    const sube = s < tG ? 0.95 * (1 - Math.pow(tramo(s, tG - 0.2, tG), 2)) * suave(tramo(s, c1 - 0.2, c1 + 0.12)) : 0.16 * Math.sin(tramo(s, tG, tG + 0.16) * PI) + (s > tB - 0.5 ? 0.8 * suave(tramo(s, tB - 0.45, tB - 0.14)) * (1 - Math.pow(tramo(s, tB - 0.14, tB), 2)) : 0), sh = sacude(s, [[tG, 0.24], [tB, 0.16]]);
    camara(W, via(s, [[c1, [0.5, 0.95, 4.4], [0.06, 1.42, -1.2]], [tG, [0.2, 0.9, 4.0], [0, 1.44, -1.2], 'r'], [tG + 0.1, [0.15, 0.95, 4.35], [0, 1.48, -1.2], 'g'], [D + 0.3, [-0.25, 0.95, 4.0], [0, 1.45, -1.2], 'r']]), sh); X.luz({ hemi: 0.7, sol: 1.2, solC: 0xffe6c8, contra: 0.9, fondo: 0x101426, suelo: 0x2a2434, cal: [1.8 + 2 * imp(s, tG, 4), 0.2, 1.5, 1.6, 0xffb468] }); X.sombra(4, 0, 1.2, -1);
    X.nieve(t, 0, 0, -0.5, 7, 4.6, 5, 0.8); X.pon(C.tribunal, { x: 0, z: -3.6, esc: 0.82 }); X.halo({ x: 0, y: 1.8, z: -3.2, esc: 5.5, op: 0.32 + 0.3 * imp(s, tG, 4), color: 0xffb45a }); C.mazo({ x: -0.3, z: 0.75, a: Math.max(0, sube), ry: -0.42, esc: 0.86 });
    X.polvo(s, tG, -0.3, 0.16, 0.75, 0.9); X.onda(0, s, tG, -0.3, 0.05, 0.75, 1.6, 0xffe0a0); if (s > tB) X.onda(1, s, tB, -0.3, 0.05, 0.75, 1.6, 0xffe0a0); X.halo({ x: -0.3, y: 0.35, z: 0.9, esc: 2.4, op: 0.8 * imp(s, tG, 6), color: OROH });
  }
};

// 5 · El 24, NO; el 25, el 1 y el 6, SÍ: hojas de calendario tendidas con luces.
const E5 = function (t, s, e, W, X, C) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, t24 = 0.15, tN = M[0] + 0.04, c1 = M[1] - 0.14, t1 = M[1] + 0.06, t6 = R[2].ini + 0.04, tS = M[3] + 0.04, sh = sacude(s, [[t24, 0.08], [tN, 0.19], [t1, 0.06], [t6, 0.06], [tS, 0.2]]), an = suave(tramo(s, c1 - 0.08, c1 + 0.26));
  const P = [[-0.51, 1.83], [0.51, 1.83], [-0.51, 0.7], [0.51, 0.7]], G24 = [0, 1.36, 1.15];
  camara(W, via(s, [[0, [0.35, 1.7, 4.9], [0, 1.46, 0]], [t24, [0.24, 1.6, 4.45], [0, 1.42, 0], 'r'], [tN, [0.05, 1.5, 4.0], [0, 1.4, 0], 'r'], [c1 - 0.05, [-0.1, 1.5, 3.8], [0, 1.4, 0], 'r'], [c1 + 0.24, [0.15, 1.5, 5.3], [0, 1.37, 0]], [tS, [0, 1.48, 4.95], [0, 1.37, 0], 'r'], [tS + 0.1, [0, 1.48, 5.25], [0, 1.37, 0], 'g'], [D + 0.3, [-0.25, 1.46, 4.9], [0, 1.37, 0], 'r']]), sh);
  X.luz({ hemi: 0.72, sol: 1.15, solC: 0xfff0dc, contra: 0.8, fondo: 0x120a10, suelo: 0x2a1712, cal: [1.2, 0, 1.6, 2.2, 0xffc07a], col: s < c1 ? [1.6 * imp(s, tN, 2), 0, 1.4, 2, 0xff3b30] : [2.4 * imp(s, tS, 2), 0, 1.4, 2.2, 0x2dd4bf] }); X.sombra(3.2, 0, 1.2, 0); C.comedor(t, { hoja: false });
  const col = (a, i) => { const c = tramo(s, a - 0.2, a), b = Math.max(0, s - a); return { y: 2.6 * (1 - c * c), rz: 0.1 * Math.exp(-b * 4) * Math.sin(b * 16) + 0.012 * Math.sin(s * 2.3 + i), on: c > 0 }; };
  { const q = col(t24, 0), sy = tramo(s, tN - 0.12, tN), w = tramo(s, tN, tN + 0.2); if (q.on) C.hoja(0, { x: lerp(G24[0], P[0][0], an), y: lerp(G24[1], P[0][1], an) + q.y, z: lerp(G24[2], 0, an), rz: q.rz, ry: 0.1 * Math.sin(s * 1.7), esc: lerp(1.02, 0.95, an), sello: sy > 0 ? (s < tN ? 1.5 - 0.98 * sy : lerp(0.52, 0.4, an) - 0.06 * Math.sin(w * PI) * (1 - w)) : null, sx: 0.16 * an, sy: lerp(-0.12, 0.38, an), sr: 0.16 }); }
  [[1, c1 + 0.16], [2, t1 + 0.04], [3, t6]].forEach(([i, a]) => { const q = col(a, i), t0 = i < 3 ? a + 0.26 : Math.min(a + 0.3, tS), sy = tramo(s, t0 - 0.12, t0), w = tramo(s, t0, t0 + 0.2); if (q.on) C.hoja(i, { x: P[i][0], y: P[i][1] + q.y, z: 0, rz: q.rz, ry: 0.08 * Math.sin(s * 1.7 + i), esc: 0.95, sello: sy > 0 ? (s < t0 ? 1.4 - 0.98 * sy : 0.42 - 0.06 * Math.sin(w * PI) * (1 - w) + 0.12 * imp(s, tS + (i - 1) * 0.05, 7)) : null, sx: 0.24, sy: 0.38, sr: 0.12 }); if (s > t0) X.halo({ x: P[i][0], y: P[i][1], z: 0.5, esc: 1.9, op: 0.55 * imp(s, t0, 5), color: TURQH }); });
  if (s < c1) X.halo({ x: 0, y: 1.4, z: 0.6, esc: 3.4, op: 0.25 + 0.55 * imp(s, tN, 5), color: s > tN ? 0xff4a3a : OROH }); C.confeti(s, tS, { x: 0, y: 1.2, z: 0.6, k: 1.2 });
};

// 6 · El avión de papel llega a la silla vacía → vuelves (con el abrigo y nieve), te abrazan y brindan: empalma con el principio.
const E6 = function (t, s, e, W, X, C) {
  const M = e.seg[0].marcas, R = e.seg[0].res, T0 = e.fin - e.ini, tP = R[0].ini + 0.3, tC = Math.min(M[2] + 0.42, T0 - 2.1), tH = tC + 0.3, tJ = tC + 1.02, tB = Math.max(tJ + 0.05, T0 - 0.75), sh = sacude(s, [[tP, 0.04], [tC, 0.16]]), foc = 1 - suave(tramo(s, tC - 0.02, tC + 0.12));
  camara(W, via(s, [[0, [-0.3, 1.95, 4.5], [0, 1.24, -0.9]], [tP - 0.2, [0.1, 1.98, 3.9], [0, 1.2, -0.9], 'r'], [tC - 0.06, [0.12, 1.96, 3.2], [0, 1.2, -0.9], 'r'], [tC + 0.12, [0.0, 1.8, 4.0], [0, 1.36, -0.9], 'g'], [tJ, [-0.1, 1.74, 3.6], [0, 1.36, -0.9], 'r'], [T0 - 0.1, [0.1, 1.8, 4.98], [0.0, 1.42, -0.8]], [T0, [0.1, 1.8, 4.95], [0.0, 1.42, -0.8], 'r']]), sh);
  X.luz({ hemi: lerp(0.62, 0.3, foc), sol: lerp(1.0, 0.3, foc), solC: 0xffe9cc, contra: 0.35, fondo: 0x120a10, suelo: 0x2a1712, cal: [lerp(1.5, 0.75, foc), 0, 1.3, 0.55, 0xffa552], foco: [6.5 * foc, 0, -1.05, 0xffe6b8] }); X.sombra(3, 0, 0.8, -0.4);
  C.comedor(t, { luces: lerp(1, 0.45, foc), ilum: lerp(1, 0.32, foc) }); C.mesaPuesta(t, { salta: s < tC ? -1 : (s - tC) * 1.4 + 0.12 }); C.haz({ x: 0, z: -1.1, op: 0.62 * foc }); X.halo({ x: 0, y: 1.05, z: -1.5, esc: 2.3, op: 0.3 * foc, color: 0xffd48a });
  const sus = tramo(s, tC - 0.03, tC + 0.04) * (1 - suave(tramo(s, tC + 0.16, tC + 0.34))), ab = suave(tramo(s, tC + 0.2, tC + 0.46)) * (1 - suave(tramo(s, tB - 0.12, tB + 0.2))), br = suave(tramo(s, tB, tB + 0.36));
  const v = tramo(s, 0.02, tP), vv = v < 1 ? v * v * (3 - 2 * v) * 0.55 + v * 0.45 : 1, ruta = (x) => { const A = [-0.95, 0.95, 2.5], B = [-0.13, 1.3, -0.8], p = mezcla(A, B, x); p[0] += 0.86 * Math.sin(x * PI) * (1 - 0.25 * x); p[1] += 0.36 * Math.sin(x * PI) + 0.1 * Math.sin(x * PI * 3); return p; }, pa = ruta(vv);
  FAMILIA(t, s, C, { brindis: br, susto: sus, pena: (1 - tramo(s, tP + 0.1, tP + 0.3)) * foc, abrazo: ab, alegre: suave(tramo(s, tC + 0.2, tC + 0.4)) * (1 - suave(tramo(s, tB - 0.1, tB + 0.16))), mirar: s < tC - 0.05 ? (v < 1 ? pa : [0, 1.2, -1.0]) : br > 0.1 ? [0, 1.55, 0] : [0, 1.45, -0.9], mk: br > 0.1 ? lerp(0.95, 0.6, br) : s < tC - 0.05 && v >= 1 ? 0.6 : 0.95, mk2: s < tC - 0.05 && v >= 1 ? 0.6 : 1 });
  C.silla(0, { x: 0, z: -1.05, rz: 0.05 * imp(s, tC, 5) * Math.sin((s - tC) * 34), esc: 1.0 });
  // el avión
  if (s < tC) { const p2 = ruta(Math.min(1, vv + 0.02)), p1 = ruta(Math.max(0, vv - 0.01)), q = suave(tramo(s, tP - 0.42, tP)), fl = s > tP ? 0.018 * Math.sin((s - tP) * 5) : 0; C.vuela({ x: pa[0], y: pa[1] + fl, z: pa[2], d: [p2[0] - p1[0], p2[1] - p1[1], p2[2] - p1[2]], alabeo: -0.75 * Math.sin(v * PI), reposo: q, esc: lerp(0.62, 0.7, v) * (1 + 0.22 * imp(s, tP, 7)) }); X.halo({ x: pa[0], y: pa[1], z: pa[2] - 0.12, esc: 1.3, op: 0.35 + 0.6 * imp(s, tP, 4), color: TURQH }); if (s > tP) X.onda(1, s, tP, pa[0], pa[1] - 0.2, pa[2] + 0.1, 0.5, 0x5eead4); }
  // el gorro: en la silla y, al volver, a la cabeza
  const u = tramo(s, tC - 0.04, tH); if (u < 1) X.pon(C.gorro, { x: lerp(0.15, 0, u), y: lerp(1.245, 1.6, u) + 0.75 * 4 * u * (1 - u), z: lerp(-1.25, -1.01, u), ry: 6.28 * u, rz: -0.24 * (1 - u), esc: lerp(1.24, 1, u) }); C.YO.gor.visible = u >= 1;
  // vuelves: caes en tu silla con el abrigo; abrazo; brindis
  if (s > tC - 0.24) { const c = tramo(s, tC - 0.24, tC), y = 3.0 * (1 - c * c) + 0.08 * Math.sin(tramo(s, tC, tC + 0.2) * PI), q = tramo(s, tC, tC + 0.14), abr = suave(tramo(s, tC + 0.2, tC + 0.45)); C.uniforme(s < tJ ? 'abrigo' : 'cena');
    if (br > 0.02) { const w = Math.sin(t * 5.2 + 2); C.pose(W.H, { x: 0, y: 0, z: -1.0, rot: 0, esc: 1, sentado: 1, piel: C.YOP.piel, inclina: 0.06, bd: mezcla([-1.5, 0.75, -1.2], [-2.36 + 0.05 * w, -0.1, -0.2], br), bi: mezcla([-1.5, 0.75, -1.2], [-0.9, 0.3, -1.5], br) }); C.copa(4, W.H, -1, { rz: 0.1 * w, esc: 1.18 * br }); }
    else C.pose(W.H, { x: 0, y, z: -1.0, rot: 0.12 * Math.sin(s * 6) * abr, esc: 1, sentado: 1, piel: C.YOP.piel, inclina: 0.02, bd: mezcla([-2.8, 0.65, -0.2], [-1.5, 0.75, -1.2], abr), bi: mezcla([-2.8, 0.65, -0.2], [-1.5, 0.75, -1.2], abr), pi: mezcla([-0.5, 0.3], [-1.5, 1.5], q), pd: mezcla([-0.9, 1.3], [-1.5, 1.5], q) });
    C.gesto(C.YO.cara, { feliz: 1 }); C.mira(C.YO, [0, 1.5, 1.5], 0.6); }
  X.polvo(s, tC, 0, 0.75, -0.95, 1.1); X.halo({ x: 0, y: 1.3, z: -0.7, esc: 3.4, op: 0.42 * imp(s, tC, 6), color: 0xffe2a8 }); X.halo({ x: 0, y: 1.3, z: -0.62, esc: 1.7, op: s > tJ - 0.08 ? 1 - Math.min(1, Math.abs(s - tJ) * 9) : 0, color: 0xfff1d0 }); C.confeti(s, tC + 0.02, { x: 0, y: 1.2, z: -0.5, k: 1.3, dur: T0 - tC - 0.2 });
};
const TRES = function (t, k, s, e, W) { const X = W.X, C = W.C; X.apagar(); C.uniforme('cena'); C.YO.gor.visible = true; [E0, E1, E2, E3, E4, E5, E6][k](t, s, e, W, X, C); X.cierra(); };

// ——— efectos de sonido (instantes tomados de las mismas marcas que la animación) ———
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, f: e.fin, D: e.fin - e.ini - 0.3, M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res) })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { const { M, R } = a[0]; pon(0, 0.01, 'cena-copas', 0.4); pon(0, 0.34, 'cena-platos', 0.78); pon(0, 0.36, 'cena-timbre', 0.36); pon(0, 0.38, 'cena-resorte', 0.5); pon(0, 0.56, 'dec-golpe', 0.3); pon(0, 0.82, 'dec-apagon', 0.3); pon(0, 1.02, 'cena-gorro', 0.7); pon(0, R[1].ini + 0.02, 'dec-golpe', 0.56); pon(0, M[2] + 0.02, 'dec-golpe', 0.68); pon(0, M[2] + 0.04, 'dec-monedas-muchas', 0.36); }
  { const { M, R } = a[1], c1 = M[1] - 0.16, c2 = Math.min(M[2] + 0.3, R[2].ini - 0.34), p = (c2 - c1) / 3; pon(1, 0.04, 'paq-papel', 0.55); pon(1, R[0].ini, 'pop', 0.34); pon(1, R[1].ini + 0.02, 'dec-golpe', 0.6); pon(1, R[1].ini + 0.04, 'dec-brillo', 0.3); [0, 1, 2].forEach(k => { pon(1, c1 + k * p, 'dec-aire', 0.32); pon(1, c1 + k * p + 0.12, 'pop', 0.3); }); pon(1, c2 + 0.08, 'paq-caja', 0.56); pon(1, c2 + 0.22, 'paq-caja', 0.6); pon(1, R[2].ini + 0.06, 'cena-regalo', 0.5); }
  { const { M, R } = a[2], tN = 0.25 + (M[0] - 0.25) * 0.5, tA = R[0].ini + 0.02; pon(2, tN, 'dec-golpe', 0.58); pon(2, tN + 0.14, 'dec-aire', 0.34); pon(2, M[0], 'dec-rodillo', 0.3, tA); pon(2, tA, 'cena-regalo', 0.5); pon(2, tA + 0.02, 'dec-monedas-muchas', 0.44); pon(2, M[1] - 0.02, 'cena-ocho', 0.44); pon(2, R[1].ini + 0.03, 'dec-golpe', 0.7); pon(2, M[3] - 0.08, 'dec-aire', 0.3); pon(2, M[3] + 0.08, 'dec-clac', 0.42); pon(2, R[2].ini - 0.02, 'dec-monedas', 0.42); }
  { const { M, R } = a[3], t1 = R[0].ini + 0.04, m0 = Math.max(t1 + 0.5, M[0] - 0.42), t8 = m0 + 0.32, tT = R[1].ini + 0.02, t6 = Math.min(tT - 0.42, Math.max(t8 + 0.34, M[0] + 0.24)); pon(3, 0.02, 'dec-aire', 0.24); pon(3, t1, 'dec-golpe', 0.52); pon(3, m0 + 0.02, 'cena-ocho', 0.44); pon(3, t8, 'dec-golpe', 0.46); pon(3, t6, 'dec-golpe', 0.52); pon(3, t6 + 0.01, 'dec-brillo', 0.3); pon(3, R[1].ini + 0.02, 'dec-golpe', 0.72); pon(3, R[1].ini + 0.04, 'dec-monedas-muchas', 0.42); }
  { const { M, R } = a[4], tL = R[0].ini; pon(4, 0.08, 'paq-caja', 0.5); pon(4, 0.14, 'paq-papel', 0.42); pon(4, tL, 'paq-lapiz', 0.26, Math.min(tL + 0.62, M[0] - 0.04)); pon(4, M[0] - 0.02, 'dec-aire', 0.3); pon(4, R[1].ini + 0.12, 'cena-mazo', 0.95); pon(4, R[1].ini + 0.12, 'dec-golpe', 0.4); pon(4, R[2].ini + 0.02, 'cena-mazo', 0.8); }
  { const { M, R } = a[5], c1 = M[1] - 0.14, tS = M[3] + 0.04, t6 = R[2].ini + 0.04; pon(5, 0.12, 'paq-papel', 0.46); pon(5, 0.15, 'pop', 0.34); pon(5, M[0] + 0.04, 'dec-golpe', 0.66); pon(5, c1, 'dec-aire', 0.32); pon(5, c1 + 0.42, 'dec-clac', 0.4); pon(5, M[1] + 0.36, 'dec-clac', 0.4); pon(5, Math.min(t6 + 0.3, tS), 'dec-clac', 0.4); pon(5, tS, 'ding', 0.26); pon(5, tS + 0.02, 'dec-brillo', 0.3); }
  { const { M, R } = a[6], T0 = a[6].f - a[6].i, tP = R[0].ini + 0.3, tC = Math.min(M[2] + 0.42, T0 - 2.1); pon(6, 0.05, 'dec-aire', 0.34); pon(6, tP, 'dec-brillo', 0.3); pon(6, tC - 0.22, 'dec-aire', 0.34); pon(6, tC, 'cena-platos', 0.5); pon(6, tC + 0.3, 'cena-gorro', 0.55); pon(6, tC + 0.32, 'cena-regalo', 0.26); pon(6, tC + 1.0, 'pop', 0.3); pon(6, T0 - 0.42, 'cena-copas', 0.42); }
  return g;
};

const pildoras = {
  'es-trabajar-navidad': pildora3d({
    slug: 'es-trabajar-navidad', cuenta: 'es', voz: VOZ_ELEVEN,
    T: { es: { titulo: '¿Te toca trabajar en Navidad? Te deben un día libre o esas horas con un 75 % más', guion: GUION } },
    fijo: () => '<div class="hud i fmt">TUS DERECHOS</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: SCRIPT_P + '\n' + SCRIPT_C + '\n' + [['FAMILIA', FAMILIA], ['BRINDA', BRINDA], ['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5], ['E6', E6]].map(([n, f]) => `const ${n} = ${f.toString()};`).join('\n'),
    escenas: ESCENAS, tres: TRES, golpes, sub: { max: 4, largo: 20, sinSuelta: true }, cola: 2.3, pausas: { 2: { dur: 0.3 }, 3: { dur: 0.32 }, 4: { dur: 0.48 }, 5: { dur: 0.36 }, 6: { dur: 0.32 } }, corte2d: 'seco',
    texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS, TEXTO, CSS, FAMILIA, BRINDA, E0, E1, E2, E6 };
