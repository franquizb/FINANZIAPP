// Formato extenso (≈44 s) · @finanziapp.es (España), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js + _ayuda3d.js). Sale el viernes 1-ene-2027 a las 13:15 de Madrid.
// es-ayuda-hijo · «¿Tienes hijos? Siete de cada diez familias con derecho a este dinero no lo piden.» Guion, fuentes, cuentas y portada: guiones/2026-12-es-ayuda-hijo.md.
// Voz: VOZ_ELEVEN (David Martin), sin tocar sus ajustes. Mundo propio: _ayuda3d.js (el aeropuerto donde te espera tu dinero; el protagonista es un fajo con gorra de chófer).
//
// Fuentes (consultadas el 23-dic-2026):
// - Qué es: complemento de ayuda para la infancia. Ley 19/2021, art. 11.6 y anexos I y II: ingresos del ejercicio anterior «inferiores al 300 % de los umbrales del anexo I» y patrimonio
//   neto «inferior al 150 % de los límites fijados en el anexo II», cumpliendo el test de activos del anexo III. https://www.boe.es/buscar/act.php?id=BOE-A-2021-21007
// - Límites de 2027: la renta garantizada es la pensión no contributiva, 10.045,00 € al año en 2027: Real Decreto-ley 46/2026, art. 2.5 (BOE del 16-dic-2026),
//   https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-26373 · × escala del anexo I × 3 (cálculo nuestro, abajo). En 2026 era 8.803,20 €.
// - Son ingresos limpios (art. 20.3: se restan el IRPF y las cotizaciones) y del año anterior (art. 20.2: si se pide en 2027, cuenta 2026). Patrimonio sin la vivienda habitual (art. 20).
// - Importes de 2026: 115 € (menos de 3 años), 80,50 € (de 3 a 5) y 57,50 € (de 6 a 17), según la edad el 1 de enero: Seguridad Social. Los de 2027 no se han publicado: el vídeo pone «importes de 2026».
// - Se pide con la solicitud del ingreso mínimo vital, también si solo se quiere el complemento: https://revista.seg-social.es/2022/01/13/guia-sobre-el-nuevo-complemento-a-la-infancia-del-imv
//   Simulador y trámite sin certificado digital: imv.seg-social.es
// - Cuenta desde el primer día del mes siguiente a la solicitud: Ley 19/2021, art. 14.1.
// - El 71 % de las familias con derecho no lo pide: AIReF, quinta Opinión sobre el ingreso mínimo vital, 23-jul-2026 (tiempo mediano de respuesta en 2025: 99 días).
// - No se suma a la deducción por maternidad (100 €/mes, hijos menores de 3 años) por el mismo hijo: Ley del IRPF, art. 81.3.
// - País Vasco y Navarra lo gestionan ellos: Ley 19/2021, disposición adicional quinta.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), AYU = require('./_ayuda3d');

// ——— cuentas ———
const PNC27 = 10045, PNC26 = 8803.2, ESCALA = { '1+1': 1.3, '1+2': 1.6, '2+1': 1.6, '2+2': 1.9, '2+3': 2.2 }, tope = (base, k) => Math.round(base * ESCALA[k] * 3 * 100) / 100;
cuadra('tope 2027, 1 adulto + 1 hijo', tope(PNC27, '1+1'), 39175.5);
cuadra('tope 2027, 1 adulto + 2 hijos', tope(PNC27, '1+2'), 48216);
cuadra('tope 2027, pareja + 1 hijo', tope(PNC27, '2+1'), 48216);
cuadra('tope 2027, pareja + 2 hijos', tope(PNC27, '2+2'), 57256.5);
cuadra('tope 2027, pareja + 3 o más', tope(PNC27, '2+3'), 66297);
cuadra('tope 2026, pareja + 1 hijo (ha subido)', Math.round(tope(PNC26, '2+1')), 42255);
cuadra('patrimonio 2027 de una casa de 3 (sin la vivienda habitual)', Math.round(PNC27 * 3 * 1.8 * 1.5 * 100) / 100, 81364.5);
cuadra('patrimonio 2027 de una casa de 4', Math.round(PNC27 * 3 * 2.2 * 1.5 * 100) / 100, 99445.5);
cuadra('dos hijos de 7 y 10 años, al año', 57.5 * 2 * 12, 1380);
cuadra('sale el viernes 1/1/2027', new Date(Date.UTC(2027, 0, 1)).getUTCDay(), 5);

const TEXTO = `¿Tienes hijos? Puede que haya hasta 115 € al mes por cada uno esperándote. Y 7 de cada 10 familias con derecho no lo piden. 👶

Se llama complemento de ayuda para la infancia, y no hace falta estar sin ingresos. Topes desde el 1 de enero de 2027 (ingresos limpios al año de toda la casa):
• 1 adulto + 1 hijo: 39.175 €
• 1 adulto + 2 hijos: 48.216 €
• Pareja + 1 hijo: 48.216 €
• Pareja + 2 hijos: 57.256 €
• Pareja + 3 o más: 66.297 €

Cuánto es al mes por hijo (importes de 2026; los de 2027 aún no han salido):
• Menos de 3 años: 115 €
• De 3 a 5: 80,50 €
• De 6 a 17: 57,50 €

Antes de pedirla:
• Si la pides en 2027, miran lo que ganasteis en 2026.
• Cuentan los ahorros, los fondos, los planes de pensiones y las segundas viviendas; tu casa, no. Tope para 3 personas: 81.364 €; para 4: 99.445 €.
• Va en la solicitud del ingreso mínimo vital. Aunque te lo nieguen, pueden darte esta.
• Cuenta desde el mes siguiente a pedirla. La respuesta suele tardar unos 3 meses.
• No se suma a los 100 € de madre trabajadora por el mismo niño: si tiene menos de 3 años, compara.
• Se revisa cada año: si os pasáis, se devuelve lo cobrado de más.
• Hace falta un año de residencia legal y que toda la casa presente la renta.
• En País Vasco y Navarra la lleva la comunidad.

Simulador, sin certificado digital: imv.seg-social.es

¿Quién tiene críos y cree que no le toca? Mándaselo 👇

Contenido educativo, no es asesoramiento financiero.

Fuentes: Ley 19/2021, arts. 11, 14 y 20; Real Decreto-ley 46/2026, art. 2; Ley del IRPF, art. 81; Seguridad Social; AIReF (23/7/2026). Consultadas el 23/12/2026.

#ayudas #hijos #familia #finanzaspersonales`;
cuadra('texto: ≤ 1.900 caracteres', [...TEXTO].length <= 1900, true);

const GUION = [
  [0, '¿Tienes hijos? §*{{7|Siete}} de cada {{10|diez}}* familias con derecho a este dinero §no lo piden.'],
  [1, 'Son hasta *{{115|ciento quince}} euros* al mes §por hijo. §De {{6|seis}} a {{17|diecisiete}} años, *{{57,50|cincuenta y siete con cincuenta}}*.'],
  [2, 'Y trabajando *los dos*, §también.'],
  [2, 'Desde el {{1|uno}} de enero, §una pareja con un hijo §puede ganar hasta *{{48.000|cuarenta y ocho mil}} euros* limpios al año. §Con dos, *{{57.000|cincuenta y siete mil}}*.'],
  [3, '¿Por qué no lo piden? §Porque está *escondido* en el formulario §del ingreso mínimo vital. §Te pueden *negar* ese, §y darte *esta ayuda*.'],
  [4, 'Ojo: §miran *tus ahorros*, §no *tu casa*.'],
  [5, 'Y §no se suma a los *{{100|cien}} euros* de madre trabajadora §por el *mismo niño*.'],
  [6, 'Cuenta desde *el mes siguiente* §a pedirla: §lo de antes *se pierde*.'],
  [7, 'Haz *el simulador* de la Seguridad Social.'],
  [8, 'Y *mándaselo* a quien tenga críos §y crea que no le toca.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 110 y 145 palabras', PALABRAS >= 110 && PALABRAS <= 145, true);
cuadra('voz: menos de 760 caracteres', GUION.map(([, t]) => limpiar(t)).join('').length < 760, true);

//@@ESCENAS@@
const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; background: #0a1322; }
  .rt { position: absolute; left: 50%; top: 1392px; padding: 11px 32px 16px; border-radius: 22px; background: rgba(9,14,27,.93); border: 4px solid #e2e8f0;
    color: #fff; font-size: 72px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums; box-shadow: 0 12px 44px rgba(0,0,0,.5); }
  .rt.p { font-size: 56px; } .rt.g { font-size: 90px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #ef4444; background: rgba(52,7,10,.95); } .rt.turq { border-color: #5eead4; }
  .rt .a { color: #ffcf5a; } .rt .r { color: #ff8379; } .rt .t { color: #5eead4; }
  .nota { position: absolute; left: 70px; top: 1500px; max-width: 830px; font: 600 24px/1.34 ${MONO}; color: #c3cede; background: rgba(7,11,22,.84); border-radius: 10px; padding: 7px 14px; opacity: 0; }
  .flash { position: absolute; inset: 0; background: radial-gradient(circle at 50% 50%, rgba(255,250,230,.95) 0%, rgba(255,222,150,.55) 34%, rgba(255,200,110,0) 74%); opacity: 0; mix-blend-mode: screen; }
  .flash.f2 { background: radial-gradient(circle at 50% 62%, rgba(255,120,100,.95) 0%, rgba(255,60,48,.5) 36%, rgba(255,40,40,0) 76%); }
  .velo { position: absolute; left: 0; right: 0; top: 214px; height: 300px; background: linear-gradient(rgba(6,11,24,0), rgba(6,11,24,.66) 26%, rgba(6,11,24,.66) 66%, rgba(6,11,24,0)); }
  .noche { position: absolute; inset: 0; background: radial-gradient(ellipse 46% 34% at 50% 57%, rgba(3,6,16,0) 0%, rgba(3,6,16,.5) 62%, rgba(3,6,16,.86) 100%); opacity: 0; }
  .pnl { position: absolute; left: 62px; right: 62px; top: 492px; background: #0a1020; border: 7px solid #22304f; border-radius: 34px; padding: 26px 34px 0; box-shadow: 0 24px 80px rgba(0,0,0,.6); overflow: hidden; transform-origin: 50% 0; }
  .pnl .cab { display: flex; justify-content: space-between; align-items: center; color: #ffc93d; font-weight: 900; font-size: 104px; line-height: 1; letter-spacing: -.03em; } .pnl .cab span { font-size: 40px; letter-spacing: .02em; color: #0a1020; background: #ffc93d; border-radius: 14px; padding: 12px 20px; }
  .pnl .sub7 { color: #dbe4f3; font-size: 43px; font-weight: 650; margin: 14px 0 16px; letter-spacing: -.01em; }
  .pnl .fil { display: flex; justify-content: space-between; align-items: center; background: linear-gradient(#26314d 0 49.5%, #0a1020 49.5% 51%, #1c253d 51%); border-radius: 14px; margin-bottom: 11px; padding: 0 24px; height: 104px; color: #fff; font-size: 50px; font-weight: 750; letter-spacing: -.015em; } .pnl .fil i { font-style: normal; color: #ffc93d; padding: 0 4px; } .pnl .fil b { font-size: 66px; font-weight: 900; color: #5effd6; font-variant-numeric: tabular-nums; letter-spacing: -.02em; }
  .pnl .pie7 { margin: 16px -34px 0; background: #0d7a6c; color: #fff; font-size: 46px; font-weight: 700; text-align: center; padding: 20px 0 24px; } .pnl .pie7 b { font-weight: 900; }
  .flash.f3 { background: radial-gradient(circle at 50% 50%, rgba(120,255,226,.95) 0%, rgba(45,212,191,.5) 36%, rgba(20,184,166,0) 76%); }
`;
const TAG = 'top:1412px', ALTO = 'top:436px';
const nota = (txt, st) => `<div class="nota"${st ? ` style="${st}"` : ''}>${txt}</div>`, rt = (cls, txt, st) => `<div class="rt ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;

const ESCENAS = [
  // 0 · Gancho
  { html: () => '<div class="noche"></div><div class="velo"></div>' + rt('roja g', 'NO LO <span class="r">PIDEN</span>', 'top:1372px') + rt('amb g', 'DE CADA <span class="a">10</span>', 'top:1376px;left:63%;font-size:104px') + nota('AIReF, julio de 2026: el 71 % no lo pide', 'top:1540px') + '<div class="flash"></div><div class="flash f2"></div>',
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'); ver(r[0], s, M[1] + 0.04); ver(r[1], s, M[0] + 0.24, 2.2); ver(el.querySelector('.nota'), s, M[0] + 0.3); el.querySelector('.velo').style.opacity = tramo(s, R[0].fin - 0.1, R[0].fin + 0.1); el.querySelector('.noche').style.opacity = [3.06, 3.26, 3.46].reduce((a, q) => a + (s > q ? 0.33 : 0), 0); el.querySelector('.flash').style.opacity = 0.5 * imp(s, 0.34, 6); el.querySelector('.f2').style.opacity = 0.35 * imp(s, 2.56, 8); } },
  // 1 · Cinta de equipajes
  { html: () => rt('amb p', 'MENOS DE <span class="a">3 AÑOS</span>', TAG) + rt('amb p', 'DE <span class="a">3 A 5</span> AÑOS', TAG) + rt('amb p', 'DE <span class="a">6 A 17</span> AÑOS', TAG) + rt('turq p', '<span class="t">AL AÑO</span>, CON DOS', TAG) + nota('€ al mes por hijo · importes de 2026', 'top:1538px') + nota('57,50 € × 2 hijos de 6 a 17 años × 12 meses', 'top:1538px'),
    anim: function (s, e, el) { const G = e.seg[0], r = el.querySelectorAll('.rt'), N1 = G.res[0].ini, T2 = G.marcas[0] - 0.1, T3 = G.marcas[1] - 0.12, T4 = G.res[1].ini + 0.98; ver(r[0], s, N1 + 0.2, T2); ver(r[1], s, T2 + 0.44, T3); ver(r[2], s, T3 + 0.3, T4); ver(r[3], s, T4 + 0.14); const n = el.querySelectorAll('.nota'); ver(n[0], s, N1 + 0.3, T4); ver(n[1], s, T4 + 0.16); } },
  // 2 · Ascensor
  { html: () => rt('turq', 'DESDE EL <span class="t">1 DE ENERO</span>', ALTO) + rt('amb', 'PAREJA + <span class="a">1 HIJO</span>', ALTO) + rt('amb', 'PAREJA + <span class="a">2 HIJOS</span>', ALTO) + '<div class="flash f3"></div>',
    anim: function (s, e, el) { const G = e.seg[1], r = el.querySelectorAll('.rt'), P = G.res[0].ini + 0.06, Q = G.res[1].ini + 0.05; ver(r[0], s, G.ini + 0.05, G.marcas[0] - 0.04); ver(r[1], s, G.marcas[1] - 0.06, P + 0.98); ver(r[2], s, G.marcas[2] + 0.1); el.querySelector('.flash').style.opacity = 0.4 * imp(s, P, 6) + 0.45 * imp(s, Q, 5); } },
  // 3 · Formulario
  { html: () => '<div class="velo" style="opacity:.8"></div><div class="flash f2"></div><div class="flash f3"></div>', anim: function (s, e, el) { const R = e.seg.flatMap(q => q.res); el.querySelector('.f2').style.opacity = 0.5 * imp(s, R[1].fin - 0.02, 6); el.querySelector('.f3').style.opacity = 0.5 * imp(s, R[2].ini + 0.02, 5); } },
  // 4 · Control
  { html: () => nota('Cuentan también fondos y segundas viviendas', 'top:1512px') + nota('Tu vivienda habitual no cuenta', 'top:1512px') + '<div class="flash"></div>', anim: function (s, e, el) { const M = e.seg.flatMap(q => q.marcas), R = e.seg.flatMap(q => q.res), n = el.querySelectorAll('.nota'); ver(n[0], s, R[0].ini + 0.2, M[1] - 0.08); ver(n[1], s, R[1].ini + 0.1); el.querySelector('.flash').style.opacity = 0.4 * imp(s, R[0].ini + 0.02, 7); } },
  // 5 · No se suman
  { html: () => rt('roja g', '115 € <span class="r">O</span> 100 €', 'top:1384px') + nota('100 €: deducción por maternidad, hijos menores de 3 años', 'top:1520px;font-size:23px') + '<div class="flash f2"></div>', anim: function (s, e, el) { const M = e.seg.flatMap(q => q.marcas), R = e.seg.flatMap(q => q.res); ver(el.querySelector('.rt'), s, R[0].ini - 0.05, M[1] - 0.06); ver(el.querySelector('.nota'), s, R[0].ini + 0.15); el.querySelector('.flash').style.opacity = 0.42 * imp(s, M[0] + 0.1, 7); } },
  // 6 · Panel de meses
  { html: () => '<div class="flash f2"></div>', anim: function (s, e, el) { const R = e.seg.flatMap(q => q.res); el.querySelector('.flash').style.opacity = 0.35 * imp(s, R[1].ini, 6); } },
  // 7 · Captura
  { html: () => `<div class="pnl"><div class="cab"><b>¿ENTRO?</b><span>TOPES 2027</span></div><div class="sub7">Ingresos limpios al año de toda la casa</div>${[['1 adulto', '1 hijo', '39.175 €'], ['1 adulto', '2 hijos', '48.216 €'], ['Pareja', '1 hijo', '48.216 €'], ['Pareja', '2 hijos', '57.256 €'], ['Pareja', '3 o más', '66.297 €']].map(([a, b, c]) => `<div class="fil"><span>${a} <i>+</i> ${b}</span><b>${c}</b></div>`).join('')}<div class="pie7">Solicitud: <b>imv.seg-social.es</b></div></div>`,
    anim: function (s, e, el) { const p = el.querySelector('.pnl'), k = rebote(tramo(s, -0.02, 0.22)); p.style.transform = `translateY(${(1 - k) * 90}px) scale(${0.94 + 0.06 * k})`; p.style.opacity = Math.min(1, 0.2 + k * 1.2); el.querySelectorAll('.fil').forEach((f, i) => { const u = tramo(s, 0.1 + 0.07 * i, 0.26 + 0.07 * i); f.style.transform = `scaleY(${Math.max(0.02, sale(u))})`; f.style.opacity = u > 0 ? 1 : 0; }); } },
  // 8 · Mándaselo
  { html: () => '<div class="velo"></div><div class="flash"></div>', anim: function (s, e, el) { const M = e.seg.flatMap(q => q.marcas), T2 = e.fin - e.ini - 1.28; el.querySelector('.velo').style.opacity = s < T2 ? 0.95 : 0; el.querySelector('.flash').style.opacity = 0.3 * imp(s, M[0] - 0.2, 5); } }
];

// ——— colores y poses que se repiten ———
const POSES = `
const TURQV = W3.X.pulido(0x078474, { roughness: 0.22, metalness: 0.15, envMapIntensity: 0.6, emissive: 0x05705f, emissiveIntensity: 0.55 });
const ROJOV = W3.X.pulido(0xd80d1c, { roughness: 0.24, metalness: 0.12, envMapIntensity: 0.5, emissive: 0x9a0410, emissiveIntensity: 0.6 });
const CONTENTO = { bw: 0.46, bu: 0.04, bd: 0.34, bc: 0.16, bt: 0.36, bl: 0.4, risa: 1, cejaA: 0.8, abre: 1.05 };
const ESPERA = Object.assign({}, CONTENTO, { cart: [0, 1.7, 0.14, -0.08, 0, 0.02, 1], agi: 1, agd: 1 });
const PENA = { enf: -0.7, cejaT: -1, cejaA: 0.2, bw: 0.28, bu: 0, bd: 0, bc: -0.15, bt: 0, risa: 0, abre: 0.86, my: -0.45 };
const DOLOR = { prieto: 1, bw: 0.4, bu: 0.13, bd: 0.27, bc: -0.08, bt: 0.8, bl: 0, cejaT: 0.9, cejaA: 0.1 };
const SUSTO = { bw: 0.2, bu: 0.2, bd: 0.27, bc: 0, bt: 0, bl: 0.35, risa: 0, abre: 1.25, ojoG: 1.22, pup: 0.5, cejaA: 1.4, cejaT: -0.4 };
const RIE = { bw: 0.33, bd: 0.14, bc: 0.17, bt: 0.42, bl: 0.3, risa: 1, cejaA: 0.4 };
const saltito = (s, t0, d, h) => { const u = (s - t0) / d; return u > 0 && u < 1 ? h * 4 * u * (1 - u) : 0; };
const blabla = (s, t0, t1, v) => (s > t0 && s < t1 ? Math.abs(Math.sin((s - t0) * PI * (v || 5))) : 0);
`;

// 0 · Gancho (0–3 s, se entiende sin sonido): 0,00 el fajo levanta «¿TIENES HIJOS?» · 0,30 las puertas de llegadas se abren de golpe · 0,45–2,2 pasan las familias sin mirarlo y el tablero las va
// tachando: 7 DE CADA 10 · 2,56 el carrito le pasa por encima del pie · «no lo piden»: solo, se apagan las luces y se le cae la gorra.
const E0 = function (t, s, e, W, X, F, A) {
  const M = e.seg[0].marcas, TP = 0.3, TB = 1.0, TC = 2.2, TG = 2.56, TD = 3.0, T7 = M[0] + 0.12, plano = s < TB ? 0 : s < TC ? 1 : s < TD ? 2 : 3;
  const sh = sacude(s, [[TP + 0.1, 0.035], [T7, 0.06], [TG, 0.13], [M[1] + 0.06, 0.07]]);
  const VIA = [
    [[0, [0.02, 1.2, 3.34], [0, 1.3, 0]], [TP, [0.02, 1.22, 3.2], [0, 1.3, 0], 'r'], [TP + 0.14, [0.02, 1.24, 3.0], [0, 1.29, 0], 'g'], [TB, [0.0, 1.26, 2.86], [0, 1.29, 0], 'r']],
    [[TB, [-1.7, 2.75, 5.9], [0.15, 1.62, -1.0]], [TC, [-0.9, 2.3, 5.1], [0.05, 1.56, -0.9], 'r']],
    [[TC, [-0.72, 0.62, 3.5], [0.2, 0.8, 0]], [TG, [-0.62, 0.52, 3.15], [0.2, 0.74, 0], 'r'], [TG + 0.1, [-0.5, 0.5, 2.75], [0.14, 0.72, 0], 'g'], [TD, [-0.36, 0.56, 2.6], [0.06, 0.78, 0], 'r']],
    [[TD, [0.05, 1.2, 2.9], [0.04, 0.86, 0]], [e.fin - e.ini - 0.1, [0.0, 2.3, 4.7], [0.04, 0.86, 0], 'r']]
  ][plano];
  camara(W, via(s, VIA), sh);
  const ap = suave(tramo(s, TP, TP + 0.15)) + 0.06 * imp(s, TP + 0.15, 9) * Math.sin((s - TP) * 40), cierra = suave(tramo(s, TD + 0.02, TD + 0.3)), ofs = [TD + 0.06, TD + 0.26, TD + 0.46], apaga = plano === 3 ? ofs.reduce((a, q) => a + (s > q ? 0.32 : 0), 0) : 0;
  const pasos = Array.from({ length: 7 }, (_, n) => 0.42 + 0.235 * n), nT = pasos.reduce((a, q) => a + tramo(s, q + 0.42, q + 0.54), 0);
  A.sala({ a: plano === 3 ? 1 - cierra : ap, n: plano >= 2 ? 7 : nT, apaga, luz: plano === 3 ? 1 - 0.85 * cierra : 1 });
  if (plano < 3) A.luzSala({ col: [1.6 + 3.4 * imp(s, TP + 0.08, 3), 0, 1.6, -2.4, 0xffd27a] }); else A.luzSala({ hemi: 0.72 - 0.6 * apaga, sol: 1.05 - 1.0 * apaga, contra: 0.7 - 0.45 * apaga, cal: [1.5 - 1.2 * apaga, 0.5, 1.7, 2.2, 0xffdfb0], col: [1.6 * (1 - apaga), 0, 1.6, -2.6, 0xffd27a], foco: [3.4 * apaga, 0, 0.1, 0xfff0d0], fondo: 0x0b1730 });
  X.sombra(plano === 1 ? 4 : 2.6, 0, 0.8, plano === 1 ? -0.4 : 0);

  // familias que salen: cada una por su lado, a paso de avión perdido
  if (plano < 2) {
    const GR = [['papa', 'hijo', 0], ['mama', 'nina', 4], ['oficina', 'obrera', 8], ['chica', 'peque', 1], ['chico', 'abuelo', 5]], COL = { papa: [0x274b8f, 0x8a3a5f], hijo: [0x2f9e5a, 0xe0862a], mama: [0xe39b1f, 0x5a7fd0], nina: [0xd6202f, 0x7a4fa8] };
    pasos.forEach((t0, n) => {
      const dur = 1.17, u = (s - t0) / dur; if (u <= 0 || u >= 1) return; const [a, b, m] = GR[n % 5], L = n % 2 ? 1 : -1, cerca = n === 0, z = -3.5 + (cerca ? 9.6 : 8.6) * u, x0 = L * (0.42 + 0.62 * suave(tramo(z, -3.2, -1.0))), x = cerca ? lerp(x0, -0.02, suave(tramo(z, -0.6, 1.9))) : x0, d = z + 3.5 + n, w = n > 4 ? 1 : 0, ry = L * 0.12;
      A.anda(a, d * 1.0, { x: x + L * 0.17, z, ry, abr: (COL[a] || [])[w], cab: [0.02, -L * 0.25, 0], bw: 0.24, bc: 0.12, abre: 0.8, mx: -L * 0.4, paso: 0.36 });
      A.anda(b, d * 1.25, { x: x - L * 0.27, z: z + 0.32, ry, abr: (COL[b] || [])[w], cab: b === 'nina' ? [0.05, -L * 0.95 * tramo(z, -2.2, -1.0), 0] : [b === 'hijo' ? 0.3 : 0, 0, 0], my: b === 'hijo' ? -0.6 : 0, bw: 0.22, bc: 0.14, paso: 0.24, vuela: 0.5 + 0.3 * Math.sin(d * 7) });
      A.maleta(m, { x: x + L * 0.55, z: z - 0.42, ry: ry + 0.05, rx: -0.42, y: 0.0, esc: 1.05 });
    });
  }

  // el fajo
  const hab = blabla(s, 0.06, 0.92, 4.7), giro = Math.sin((s - TB) * 9.2);
  let p;
  if (plano === 0) p = A.guion(s, Object.assign({}, ESPERA, { bd: 0.12 + 0.26 * hab, bw: 0.42 + 0.06 * hab }), [[0, 0.12, { aplasta: 1.04 }, 'b'], [TP + 0.06, 0.12, { aplasta: 0.93, mx: 0.75, my: 0.2, cejaA: 1.3, abre: 1.2, incl: 0.1 }, 'g'], [TP + 0.22, 0.2, { aplasta: 1.03, mx: -0.6, incl: 0 }], [TP + 0.46, 0.14, { mx: 0.85 }]]);
  else if (plano === 1) p = Object.assign({}, ESPERA, { ry: 0.85 * giro, incl: 0.1, bd: 0.2 + 0.14 * Math.abs(giro), cejaA: 1, mx: 0.5 * giro });
  else if (plano === 2) p = s < TG ? Object.assign({}, ESPERA, { ry: -0.22, mx: -0.7, bw: 0.3, bd: 0.08, bt: 0.8, cejaT: -0.5, cejaA: 1.1, cart: [0, 1.52, 0.2, -0.2, 0, -0.05, 1] }) : Object.assign({}, ESPERA, DOLOR, { ry: -0.1, cart: [0.1, 1.62 + 0.3 * imp(s, TG, 5), 0.2, -0.3, 0, -0.3 - 0.14 * Math.sin((s - TG) * 26) * imp(s, TG, 4), 1], agi: 1, agd: 0, md: [-0.42, 0.55, 0.42], fan: 0.75 * Math.min(1, (s - TG) / 0.07), gor: [0.04, 0.34 * Math.sin(Math.min(1, (s - TG) / 0.4) * PI), 0, -0.3 * imp(s, TG, 4), 0, 0.25 * imp(s, TG, 4), 1], aplasta: 1 + 0.12 * Math.sin((s - TG) * 24) * imp(s, TG, 5) });
  else { const g = s - (TD + 0.3), b = g < 0 ? 0 : Math.min(1, g / 0.34), bo = g > 0.34 ? 0.1 * Math.abs(Math.sin((g - 0.34) * 10)) * Math.exp(-(g - 0.34) * 5) : 0; p = Object.assign({}, PENA, { incl: 0.05 + 0.05 * suave(tramo(s, TD, TD + 0.5)), aplasta: 1 - 0.05 * suave(tramo(s, TD + 0.2, TD + 0.8)), my: -0.2 - 0.4 * b, mx: 0.5 * b, abre: 0.95 - 0.16 * b, cart: [lerp(0.3, 0.6, suave(tramo(s, TD, TD + 0.4))), lerp(0.7, 0.34, suave(tramo(s, TD, TD + 0.45))), 0.24, -0.12, -0.15, lerp(0.1, -0.12, suave(tramo(s, TD, TD + 0.5))), 0.82], agi: 0, agd: 0, mi: [0.5, 0.62, 0.16], di: [0.1, -1, 0.1], fi: 0.7, md: [-0.42, 0.3, 0.14], gor: g < 0 ? [0, 0, 0, 0, 0, 0.05, 1] : [-0.05 - 0.55 * b, 0.12 * Math.sin(b * PI) - 1.12 * b * b + bo, 0.1 + 0.32 * b, 0.25 * b, -0.6 * b, 0.28 * b, 1] }); }
  if (plano === 0) { p.y = saltito(s, -0.1, 0.26, 0.07) + saltito(s, 0.48, 0.24, 0.05); p.cart = [0, lerp(1.6, 1.72, rebote(tramo(s, 0, 0.16))), 0.14, -0.08, 0, 0.03 * Math.sin(s * 15), 1]; p.gor = [0, 0.16 * imp(s, TP + 0.1, 5) * Math.abs(Math.sin((s - TP) * 9)), 0, -0.2 * imp(s, TP + 0.1, 5), 0, 0, 1]; }
  if (plano === 1) { p.y = 0.05 * Math.abs(Math.sin(s * 12)); p.cart = [0.16 * giro, 1.66, 0.3, 0.1, 0, -0.16 * giro, 1]; }
  if (plano === 2) { p.ti = [0.27, 0, 0.16, 0, s > TG ? 1.9 : 1, s > TG ? 0.26 : 1]; }
  if (plano === 3) { p.ti = [0.19, 0, 0.08, 0, 1.5, 0.5]; }
  A.fajo(p);

  // el carrito: entra por la derecha y le pasa por encima del pie
  if (plano === 2) { const v = tramo(s, TC - 0.06, TD + 0.06), z = lerp(-2.5, 3.1, v), x = 0.56 + 0.1 * (1 - v), ry = 0.02, gi = z * 13, al = 0.07 * imp(s, TG, 9), c = Math.cos(ry), sn = Math.sin(ry), en = (a, b) => [x + a * c + b * sn, z - a * sn + b * c];
    A.carrito({ x, z, ry, gira: gi, vuelca: 0.12 * imp(s, TG, 7) * Math.sin((s - TG) * 18), y: al }); const q = en(0, -0.92); A.anda('papa', z * 1.2, { x: q[0], z: q[1], ry, mi: [0.24, 1.03, 0.47], md: [-0.24, 1.03, 0.47], fi: 0.9, fd: 0.9, cab: [-0.05, 0.5, 0], bw: 0.2, bc: 0.1, abre: 0.7 }); const h = en(0, 0.06); A.gente('hijo', { x: h[0], y: 0.4 + al + 0.12 * imp(s, TG, 7), z: h[1], ry, cab: [0.35, 0, 0.1 * Math.sin(s * 14)], my: -0.7, abre: 0.7, bw: 0.2, bc: 0.16, mi: [0.12, 0.72, 0.3], md: [-0.12, 0.72, 0.3], pi: [0, 0, -1], pd: [0, 0, -1], fi: 0.5, fd: 0.5, ti: [0.1, 0.36, 0.44, 0], td: [-0.1, 0.36, 0.44, 0] }); }
  F.golpe(0, s, TG, [0.28, 0.1, 0.2], 0.24); F.chispas(s, TG + 0.03, [0.28, 0.2, 0.3], 0.7, 20); F.humo(s, TP + 0.05, [0, 0.2, -2.6, 1], 1.6, 16, [0, 0.4], 0.7);

  // la cifra
  if (plano === 1) { X.cae('g7', '7', s, T7, { px: 235, py: 1385, d: 2.2, alto: 400, mat: ROJOV, ry: 0.14 }); }
};
// 1 · La cinta de equipajes: cada crío sale sentado en su maleta y a cada uno le cae su cifra. Remate: dos hijos de 7 y 10 años son 1.380 € al año (57,50 × 2 × 12).
const E1 = function (t, s, e, W, X, F, A) {
  const G = e.seg[0], M = G.marcas, R = G.res, N1 = R[0].ini + 0.03, T2 = M[0] - 0.1, N2 = T2 + 0.36, T3 = M[1] - 0.12, N3 = R[1].ini + 0.03, T4 = R[1].ini + 0.98, N4 = T4 + 0.13, plano = s < T2 ? 0 : s < T3 ? 1 : s < T4 ? 2 : 3, fin = e.fin - e.ini;
  camara(W, via(s, [
    [[0, [0.4, 1.6, 3.9], [0.1, 1.0, -0.6]], [N1, [0.26, 1.38, 3.2], [0.16, 0.9, 0], 'g'], [T2, [0.1, 1.3, 2.95], [0.15, 0.9, 0], 'r']],
    [[T2, [-1.0, 0.9, 2.95], [0.1, 0.96, 0]], [T3, [-0.72, 0.96, 2.66], [0.1, 0.98, 0], 'r']],
    [[T3, [0.75, 1.8, 3.8], [0.1, 0.98, -0.6]], [N3, [0.42, 1.46, 3.15], [0.16, 0.99, 0]], [T4, [0.28, 1.4, 2.95], [0.16, 1.0, 0], 'r']],
    [[T4, [-0.3, 1.26, 3.6], [0.08, 0.98, 0]], [fin, [0.12, 1.36, 3.15], [0.1, 1.0, 0], 'r']]
  ][plano]), sacude(s, [[N1, 0.055], [N2, 0.05], [N3, 0.06], [N4, 0.06]]));
  A.luzSala({ col: [1.4, -0.3, 1.5, -2.2, 0xffd27a] }); X.sombra(2.4, 0, 0.8, 0);
  const bote = (k) => ({ y: saltito(s, k, 0.3, 0.17), a: 1 - 0.18 * imp(s, k + 0.3, 9) + 0.06 * imp(s, k, 12) }), PED = { x: 0.62, y: 0.26, z: -0.05, ry: -0.42, esc: 0.9 }, ARR = { mi: [0.56, 1.12, 0.12], md: [-0.56, 1.12, 0.12], di: [0.2, 1, 0], dd: [-0.2, 1, 0], fi: 0, fd: 0 };
  A.maletaT(5, { x: 0.64, y: 0.02, z: -0.05, esc: 1.2 });
  if (plano === 0) {
    const z = lerp(-3.0, -0.1, sale(tramo(s, 0, 0.62))) + 0.09 * Math.max(0, s - 0.62), b = bote(N1), g = s > N1 + 0.1; A.cinta({ avance: z, t: s, cosas: [[-0.22, z, 0.62]] }); A.maletaT(4, { x: -0.22, y: 0.43 + 0.5 * b.y, z });
    const pal = 0.09 * Math.sin((s - N1) * 17); A.gente('bebe', { x: -0.22, y: 0.6 + b.y, z: z - 0.02, ry: 0.15, aplasta: b.a, ti: [0.09, 0.03, 0.2, -0.9], td: [-0.09, 0.03, 0.2, -0.9], cab: [-0.05, 0, g ? 0.12 * Math.sin(s * 9) : 0], abre: g ? 1.15 : 1, cejaA: g ? 1.1 : 0.3, mi: g ? [0.13 + pal, 0.4, 0.24] : [0.2, 0.2, 0.12], md: g ? [-0.13 - pal, 0.4, 0.24] : [-0.2, 0.2, 0.12], fi: 0, fd: 0, bw: 0.2, bc: 0.12 });
    A.fajo(A.guion(s, Object.assign({}, RIE, PED, { mx: -0.8, bw: 0.3 }), [[0.1, 0.2, { cejaA: 1.1, incl: 0.12, aplasta: 0.97 }], [N1, 0.1, { aplasta: 0.86, abre: 1.25, bd: 0.3, bu: 0.06 }, 'g'], [N1 + 0.16, 0.24, Object.assign({ aplasta: 1.05, feliz: 1, incl: -0.08, y: 0.4 }, ARR), 's'], [N1 + 0.4, 0.16, { y: 0.26, aplasta: 0.94 }], [N1 + 0.56, 0.2, { aplasta: 1, mx: -0.6 }]]));
    X.cae('n1', '115 €', s, N1, { px: 500, py: 1255, d: 1.75, alto: 262, max: 900, mat: X.ORO, ry: 0.1 });
  } else if (plano === 1) {
    const z = lerp(-1.7, 0.02, sale(tramo(s, T2, T2 + 0.4))) + 0.1 * (s - T2), b = bote(N2), g = tramo(s, N2 - 0.06, N2 + 0.08) * (1 - tramo(s, N2 + 0.42, N2 + 0.55)); A.cinta({ avance: z + 1, t: s, cosas: [[-0.22, z, 0.62]] }); A.maletaT(6, { x: -0.22, y: 0.43 + 0.5 * b.y, z });
    A.gente('peque', { x: -0.22, y: 0.42 + 0.6 * b.y, z: z - 0.02, ry: -0.2, aplasta: b.a, ti: [0.1, 0.12, 0.34, 0], td: [-0.1, 0.12, 0.34, 0], cab: [-0.16 * g, 0.2 * g, 0.1 * Math.sin(s * 16) * g], bw: 0.24 + 0.1 * g, bu: 0.12 * g, bd: 0.1 + 0.24 * g, bt: 0.45, bc: 0.14 * (1 - g), bl: 0.3, cejaT: 0.9 * g, cejaA: 0.4, abre: 1.1, mi: [0.3, 0.42 + 0.34 * g, 0.16 + 0.16 * g], md: [-0.3, 0.42 + 0.34 * g, 0.16 + 0.16 * g], di: [0, 0.8, 0.6], dd: [0, 0.8, 0.6], pi: [0, -0.4, 1], pd: [0, -0.4, 1], fi: 0.45, fd: 0.45 });
    A.fajo(A.guion(s, Object.assign({}, RIE, PED, ARR, { ry: -0.7, mx: -0.5 }), [[N2 - 0.02, 0.1, Object.assign({}, SUSTO, { aplasta: 1.12, incl: -0.2, y: 0.38, mi: [0.5, 0.7, 0.3], md: [-0.5, 0.7, 0.3] }), 'g'], [N2 + 0.16, 0.14, { y: 0.26, aplasta: 0.9 }], [N2 + 0.36, 0.16, Object.assign({}, RIE, { aplasta: 1, incl: 0, ojoG: 1, pup: 1, cejaT: 0, bu: 0, abre: 0.95 })]]));
    X.cae('n2', '80,50 €', s, N2, { px: 520, py: 1265, d: 1.6, alto: 230, max: 900, mat: X.ORO, ry: -0.12 });
  } else if (plano === 2) {
    const z = lerp(-2.55, -0.12, suave(tramo(s, T3 - 0.12, T3 + 0.9))) + 0.07 * Math.max(0, s - T3 - 0.9), b = bote(N3), w = s > N3 + 0.05, rit = Math.sin((s - T3) * 13); A.cinta({ avance: z + 2, t: s, cosas: [[-0.22, z, 0.7]] }); A.maletaT(1, { x: -0.22, y: 0.43 + 0.5 * b.y, z });
    A.gente('hijo', { x: -0.22, y: 0.28 + b.y, z: z - 0.02, ry: 0.12, aplasta: b.a, ti: [0.12, 0.12 + (w ? 0 : 0.03 * rit), 0.42, 0], td: [-0.12, 0.12 - (w ? 0 : 0.03 * rit), 0.42, 0], cab: w ? [-0.05, 0.1, 0] : [0.1 + 0.05 * rit, 0, 0.13 * Math.sin((s - T3) * 6.5)], abre: w ? 1.15 : 0.0, cejaA: w ? 1.2 : 0.5, bw: w ? 0.32 : 0.2, bd: w ? 0.18 : 0, bt: 0.45, bl: 0.2, bc: 0.15, risa: w ? 0.6 : 0, mi: w ? [0.36, 0.62, 0.26] : [0.2, 0.56, 0.3], md: w ? [-0.36, 0.62, 0.26] : [-0.2, 0.56, 0.3], di: [0, 0.6, 0.7], dd: [0, 0.6, 0.7], pi: [0, 0.8, 0.5], pd: [0, 0.8, 0.5], fi: w ? 0 : 0.7, fd: w ? 0 : 0.7 });
    const h = Math.sin((s - T3) * 15), ola = tramo(s, T3 + 0.7, T3 + 0.95) * (1 - tramo(s, N3 - 0.05, N3)); A.fajo(A.guion(s, Object.assign({}, RIE, PED, { mx: -0.8, bw: 0.26 }), [[T3 + 0.7, 0.2, { incl: 0.18, lado: 0.12, bd: 0.24, cejaA: 1, md: [-0.72, 0.86, 0.34], dd: [-0.1, 1, 0.1], pd: [-0.4, 0, 1], fd: 0 }], [N3, 0.1, { aplasta: 0.86, abre: 1.25, incl: 0, lado: 0 }, 'g'], [N3 + 0.16, 0.24, Object.assign({ aplasta: 1.04, feliz: 1, y: 0.38 }, ARR)], [N3 + 0.4, 0.14, { y: 0.26, aplasta: 0.95 }], [N3 + 0.56, 0.2, { aplasta: 1 }]])); const q = 0; if (ola > 0) { const p = A.guion(s, Object.assign({}, RIE, PED, { mx: -0.85, bw: 0.3, bd: 0.24, cejaA: 1, incl: 0.18, lado: 0.12 }), []); p.md = [-0.72 + 0.16 * h * ola, 0.9, 0.36]; p.dd = [-0.4 * h, 1, 0.1]; p.pd = [-0.4, 0, 1]; p.fd = 0; A.fajo(p); }
    X.cae('n3', '57,50 €', s, N3, { px: 500, py: 1255, d: 1.7, alto: 240, max: 900, mat: X.ORO, ry: 0.1 });
  } else {
    const v = s - T4, z = -0.25 + 0.16 * v, b = bote(N4), al = 0.05 * Math.abs(Math.sin(v * 9)); A.cinta({ avance: z + 3, t: s, cosas: [] }); A.maletaT(9, { x: -0.3, y: 0.43 + 0.4 * b.y, z: z + 0.42 }); A.maletaT(8, { x: -0.16, y: 0.43 + 0.4 * b.y, z: z - 0.42, esc: 1.12 });
    A.gente('nina', { x: -0.3, y: 0.37 + b.y, z: z + 0.4, ry: 0.12, aplasta: b.a, ti: [0.1, 0.12, 0.36, 0], td: [-0.1, 0.12, 0.36, 0], bw: 0.32, bd: 0.15, bc: 0.17, bt: 0.42, bl: 0.35, risa: 1, cejaA: 0.7, vuela: 0.3 + 0.9 * imp(s, N4, 4), mi: [0.34, 0.95, 0.12], md: [-0.34, 0.95, 0.12], di: [0.2, 1, 0], dd: [-0.2, 1, 0], fi: 0, fd: 0 });
    A.gente('hijo', { x: -0.14, y: 0.34 + b.y, z: z - 0.44, ry: 0.1, aplasta: b.a, ti: [0.12, 0.12, 0.42, 0], td: [-0.12, 0.12, 0.42, 0], bw: 0.32, bd: 0.15, bc: 0.17, bt: 0.42, bl: 0.35, risa: 1, cejaA: 0.7, mi: [0.44, 1.12, 0.1], md: [-0.44, 1.12, 0.1], di: [0.2, 1, 0], dd: [-0.2, 1, 0], fi: 0, fd: 0 });
    A.fajo(A.guion(s, Object.assign({}, RIE, PED, ARR, { feliz: 1, mx: -0.5, y: 0.26 + al }), [[N4, 0.1, { aplasta: 0.88, feliz: 0, abre: 1.2, bd: 0.28 }, 'g'], [N4 + 0.18, 0.2, { aplasta: 1.04, mi: [0.2, 0.62, 0.5], md: [-0.66, 0.5, 0.36], di: [-0.7, -0.4, 0.5], dd: [-0.6, -0.6, 0.4], fi: 0.5, fd: 0.5, y: 0.26 }]]));
    X.cae('n4', '1.380 €', s, N4, { px: 540, py: 1235, d: 1.8, alto: 270, max: 960, mat: TURQV, ry: 0.06 });
  }
  F.chispas(s, [N1, N2, N3, N4][plano] + 0.02, X.enPantalla(520, 1240, 1.9), 0.6, 22);
};

// 2 · El ascensor de cristal: todos esperan el tope abajo («solo sin ingresos»), y sube, y sube… hasta 48.216 € (un hijo) y 57.256 € (dos). La cinta roja de en medio es el tope de 2026 (42.255 €).
const E2 = function (t, s, e, W, X, F, A) {
  const G0 = e.seg[0], G = e.seg[1], T1 = G0.marcas[0] - 0.02, T2 = G.marcas[0] - 0.04, T3 = G.marcas[1] - 0.1, P = G.res[0].ini + 0.06, T4 = P + 0.98, T5 = G.marcas[2] - 0.14, Q = G.res[1].ini + 0.05, fin = e.fin - e.ini, plano = s < T1 + 0.12 ? 0 : s < T2 ? 1 : s < T3 ? 2 : s < T4 ? 3 : s < T5 ? 4 : 5;
  const v3 = tramo(s, T3, P), eu = s < T1 ? 0 : s < T3 ? 30500 * Math.pow((s - T1) / (T3 - T1), 1.3) : s < P ? 30500 + 17716 * (1 - Math.pow(1 - v3, 1.9)) : s < Q - 0.4 ? 48216 : 48216 + 9040 * suave(tramo(s, Q - 0.4, Q)), tB = T3 + 0.436 * (P - T3), sube = (s > T1 && s < P) || (s > Q - 0.4 && s < Q);
  camara(W, via(s, [
    [[0, [0.35, 1.3, 4.95], [0, 1.1, 0]], [T1, [0.12, 1.22, 4.4], [0, 1.04, 0], 'r'], [T1 + 0.12, [0.1, 1.2, 4.3], [0, 1.0, 0], 'g']],
    [[T1 + 0.12, [-0.9, 0.5, 4.75], [0.0, 1.14, 0.55]], [T2, [0.85, 0.74, 4.6], [0.03, 1.1, 0.55], 'r']],
    [[T2, [0.34, 1.12, 2.55], [0.1, 1.16, 0]], [T3, [0.02, 1.2, 2.3], [0.1, 1.2, 0], 'r']],
    [[T3, [0.3, 1.5, 4.7], [0, 1.06, 0]], [P, [0.1, 1.3, 4.35], [0, 1.02, 0]], [T4, [-0.16, 1.22, 4.2], [0, 1.0, 0], 'r']],
    [[T4, [0.2, 1.42, 2.5], [0.07, 1.27, -0.2]], [T5, [0.04, 1.4, 2.12], [0.07, 1.27, -0.2], 'r']],
    [[T5, [0.35, 1.32, 4.75], [0.04, 1.06, 0]], [Q, [0.12, 1.26, 4.4], [0.04, 1.03, 0]], [fin, [-0.12, 1.2, 4.2], [0.04, 1.0, 0], 'r']]
  ][plano]), sacude(s, [[T1 + 0.05, 0.06], [tB, 0.07], [P, 0.05], [Q, 0.06]].concat(sube ? [[s - 0.02, 0.006]] : [])));
  const v = sube ? 1 : 0, tem = v * 0.006 * Math.sin(s * 90), ty = -0.05 * imp(s, P, 6) * Math.sin((s - P) * 22) - 0.05 * imp(s, Q, 6) * Math.sin((s - Q) * 22);
  A.luzSala({ sol: 1.15, cal: [1.8, 0, 1.9, 1.4, 0xffe2b0], col: [0, 0, 0, 0, 0xffffff], fondo: 0x14294f }); X.sombra(2.4, 0, 0.9, 0);
  const lle = s > P && s < Q - 0.4 || s > Q; A.ascensor({ euros: eu, texto: String(Math.round(eu)).replace(/\B(?=(\d{3})+$)/g, '.') + ' €', color: lle ? '#4dffcc' : '#ffcf5a', brinco: 0.1 * imp(s, P, 7) + 0.12 * imp(s, Q, 7), palanca: lerp(1, -1, rebote(tramo(s, T1 - 0.12, T1 + 0.06))), tx: tem, ty, r0: s - T1 - 0.02, r26: s - tB });
  // empujón: se aplastan al arrancar y dan un bote al parar
  const ac = (k) => 1 - 0.2 * imp(s, k + 0.02, 5) * (s > k ? 1 : 0), ap = ac(T1) * ac(Q - 0.42) + 0.1 * imp(s, P, 8) + 0.1 * imp(s, Q, 8), jy = saltito(s, P, 0.34, 0.16) + saltito(s, Q, 0.34, 0.2) + saltito(s, Q + 0.55, 0.3, 0.1), al = s > P && s < T4 || s > Q, vien = sube && s < P, mira = s < T1 ? 0 : 1;
  const AY = { bw: 0.2, bu: 0.1, bd: 0.24, bl: 0.3, bc: 0, bt: 0.4, abre: 1.25, ojoG: 1.1, cejaA: 1.2 }, BI = { bw: 0.33, bd: 0.17, bc: 0.16, bt: 0.45, bl: 0.3, risa: 1, cejaA: 0.7 }, DU = { bw: 0.2, bc: -0.11, cejaT: -0.7, cejaA: 0.3, my: -0.15 }, TE = { bw: 0.24, bd: 0.05, bt: 1, bc: 0, abre: 1.15, cejaA: 0.9, my: 0.35 };
  const cara = s < T1 ? DU : s < T1 + 0.9 ? AY : s < T3 ? Object.assign({}, BI, { my: 0.3 }) : s < tB ? TE : s < P ? AY : BI, dos = plano === 4, u4 = tramo(s, T4 + 0.28, T4 + 0.5), YO = (k) => ({ mi: [lerp(0.3, 0.05, k), lerp(0.75, 1.0, k), lerp(0.2, 0.27, k)], md: [-0.26, 0.72, 0.1], di: [-1, 0.1, 0], pi: [0, 0, -1], fi: 0.75 });
  const par = (dx, L) => dos ? Object.assign({}, { bw: 0.13, bu: 0.09, bd: 0.13, bc: 0, bt: 0.3, abre: 1.28, ojoG: 1.08, cejaA: 1.3, cab: [0, L * 0.75 * (1 - u4), -L * 0.05], mx: L * 0.5 * (1 - u4) }, YO(u4)) : Object.assign({ cab: [mira * (vien ? -0.12 : 0), s < T1 ? L * 0.35 * Math.sin(s * 5) : 0, 0.03 * Math.sin(s * 7 + dx)] }, cara, al ? { mi: [0.36, 1.62, 0.06], md: [-0.36, 1.62, 0.06], di: [0.1, 1, 0], dd: [-0.1, 1, 0], fi: 0.1, fd: 0.1 } : {});
  A.gente('obrera', Object.assign({ x: -0.24 + tem, y: ty + jy, z: -0.24, aplasta: ap }, par(0, 1))); A.gente('oficina', Object.assign({ x: 0.38 + tem, y: ty + jy * 0.8, z: -0.28, aplasta: ap }, par(2, -1)));
  if (!al && !dos) { const q = [0.38 + 0.31, 0.66 * ap + ty, -0.2]; X.pon(A.maletin, { x: q[0], y: q[1], z: q[2], rz: 0.06 * Math.sin(s * 9) + 0.3 * imp(s, T1, 4) }); }
  const ni = plano === 5 ? tramo(s, T5 + 0.05, T5 + 0.42) : 0, kx = lerp(0.12, -0.05, suave(ni)); A.gente('peque', Object.assign({ x: kx + tem, y: ty + jy * 1.2, z: 0.3, aplasta: ap, cab: [vien ? -0.2 : 0, 0, 0.08 * Math.sin(s * 8)] }, s < T1 ? { bw: 0.2, bc: 0.1, my: 0.3 } : cara, al || plano === 2 ? { mi: [0.32, 0.86, 0.1], md: [-0.32, 0.86, 0.1], di: [0.2, 1, 0], dd: [-0.2, 1, 0], fi: 0, fd: 0 } : {}));
  if (plano === 5) { const x = lerp(1.9, 0.5, ni); A.gente('nina', Object.assign({ x: x + tem, y: ty + 0.55 * 4 * ni * (1 - ni) + (ni >= 1 ? jy : 0), z: 0.34, ry: -0.5 * (1 - ni), lado: 0.3 * (1 - ni), aplasta: ni >= 1 ? ap * (1 - 0.16 * imp(s, T5 + 0.42, 9)) : 1.08, vuela: 1.1 * (1 - ni) + 0.9 * imp(s, Q, 3) + (s > Q - 0.4 && s < Q ? -0.7 : 0) }, ni < 1 || s > Q ? BI : AY, { mi: [0.34, 0.98, 0.1], md: [-0.34, 0.98, 0.1], di: [0.2, 1, 0], dd: [-0.2, 1, 0], fi: 0, fd: 0 })); }
  // el fajo, de ascensorista
  const E = 0.74, Z = 0.24, ALZA = 0.15, pl = A.ASC.palanca(), Hp = [(pl.x + 0.62) / E, (pl.y - ty - ALZA) / E, (pl.z - Z) / E], fp = A.guion(s, Object.assign({}, A.BASE, { bw: 0.36, bc: 0.18, bd: 0.05, cejaA: 0.5, mx: 0.5 }), [[0.35, 0.12, { guina: 1, bw: 0.42, lado: 0.06 }], [0.62, 0.12, { guina: 0 }], [T1 - 0.1, 0.12, { incl: 0.1, aplasta: 0.9, bd: 0.2, bt: 0.8, mx: -0.3 }, 'g'], [T1 + 0.1, 0.2, { aplasta: 1, incl: 0, feliz: 1, bd: 0.16, bt: 0.4, bl: 0.3 }], [T2, 0.2, { feliz: 0, mx: 0.5, my: 0.4 }], [P, 0.12, { feliz: 1, my: 0 }], [T5, 0.2, { feliz: 0, mx: 0.8, abre: 1.2, cejaA: 1.2 }], [Q, 0.14, { feliz: 1 }]]);
  Object.assign(fp, { x: -0.62 + tem, y: ty + ALZA + jy * 0.8, z: Z, ry: 0.2, esc: E, aplasta: fp.aplasta * ap, md: s < P ? Hp : [-0.5, 1.12, 0.1], dd: s < P ? [0, 0.2, 1] : [-0.2, 1, 0], fd: s < P ? 0.9 : 0, mi: al ? [0.5, 1.12, 0.1] : [0.5, 0.42, 0.14], di: al ? [0.2, 1, 0] : [0, 0, 0], fi: al ? 0 : 0.3, gor: [0, 0.3 * imp(s, P, 5) * Math.abs(Math.sin((s - P) * 8)) + 0.36 * imp(s, Q, 5) * Math.abs(Math.sin((s - Q) * 8)), 0, 0, 0, 0.2 * imp(s, Q, 4), 1] }); if (!dos) A.fajo(fp);
  F.golpe(0, s, T1 + 0.02, [0, 1.1, 0.95], 0.5); F.golpe(1, s, tB, [0, 1.1, 0.95], 0.5); if (plano === 3) F.confeti(s, P, [0, 1.3, 0.5], 0.7, 70, 1.4); if (plano === 5) F.confeti(s, Q, [0, 1.3, 0.5], 0.8, 90, 1.8);
};

// 3 · Por qué no lo piden: está dentro de una caja fuerte, en la letra pequeña del formulario del ingreso mínimo vital. Sello rojo arriba… y el fajo sale igual por abajo.
const E3 = function (t, s, e, W, X, F, A) {
  const M = e.seg.flatMap(q => q.marcas), R = e.seg.flatMap(q => q.res), T1 = M[0] - 0.08, TA = R[0].ini, T2 = M[1] - 0.04, T3 = M[2] - 0.06, TS = R[1].fin - 0.02, T4 = M[M.length - 1] + 0.02, TJ = R[2].ini + 0.02, fin = e.fin - e.ini, plano = s < T1 ? 0 : s < T2 ? 1 : s < T3 ? 2 : s < T4 ? 3 : 4, HU = A.FORM.HU, y0 = HU.y - HU.h / 2 + 0.012;
  camara(W, via(s, [
    [[0, [0.66, 0.9, 5.7], [-0.22, 1.2, -1]], [T1, [0.3, 1.25, 5.3], [-0.14, 1.16, -1], 'r']],
    [[T1, [0.5, 1.5, 4.2], [0.5, 1.1, -1]], [TA - 0.04, [0.66, 0.76, 1.5], [0.6, 0.62, -1], 'g'], [T2, [0.5, 0.74, 1.12], [0.6, 0.61, -1], 'r']],
    [[T2, [0.45, 0.9, 2.2], [0.5, 0.86, -1]], [T2 + 0.5, [0.14, 2.9, 4.5], [0, 2.92, -1]], [T3, [-0.14, 2.86, 4.8], [0, 2.9, -1], 'r']],
    [[T3, [0.5, 1.8, 6.1], [-0.13, 2.12, -1]], [T4, [0.2, 1.85, 5.85], [-0.12, 2.13, -1], 'r']],
    [[T4, [0.55, 1.1, 3.6], [0.34, 1.1, -0.8]], [TJ, [0.2, 1.46, 4.5], [0.02, 1.62, 0], 'g'], [fin, [-0.12, 1.55, 4.15], [0, 1.63, 0], 'r']]
  ][plano]), sacude(s, [[TA, 0.03], [TS, 0.13], [T4 + 0.08, 0.05], [TJ, 0.05]]));
  const dentro = plano < 4, toc = plano === 0 ? 0.05 * Math.max(0, Math.sin(s * 34)) * (Math.sin(s * 5.5) > 0 ? 1 : 0) : 0, ab = plano === 0 ? 0 : plano === 1 ? rebote(tramo(s, TA - 0.05, TA + 0.3)) : plano === 3 ? 1 - 0.82 * imp(s, TS + 0.05, 2.2) * (s > TS ? 1 : 0) : 1, tamp = plano === 3 ? (s < TS ? 3.6 * (1 - Math.pow(tramo(s, TS - 0.3, TS), 2.2)) : 4.2 * Math.pow(tramo(s, TS + 0.2, TS + 0.62), 1.5)) : null;
  A.formulario({ abre: ab, tiembla: toc, rueda: plano === 1 ? -9 * suave(tramo(s, T1, TA)) : 0, sello: plano > 3 || (plano === 3 && s >= TS) ? 0.95 : 0, tamp: tamp != null && tamp < 3.55 ? tamp : null, lado: tamp ? 0.28 * tamp : 0, telas: plano < 2 ? 1 : 0 });
  A.luzSala({ hemi: 0.75, sol: 0.95, contra: 0.5, cal: plano === 1 || plano === 2 ? [1.5 * ab + 0.3, HU.x, 0.72, -0.62, 0xffdf9a] : [1.3, 0.4, 1.8, 2.4, 0xffe6c0], col: [0, 0, 0, 0, 0xffffff], fondo: 0x101f3c }); X.sombra(3, 0, 1.2, -0.4);
  if (plano === 1 && ab > 0.02) X.halo({ x: HU.x, y: HU.y, z: -0.7, esc: 1.5, op: 0.5 * imp(s, TA, 2.5), color: 0xffe2a0 });
  // la familia, delante del papelón
  if (plano === 0 || plano === 3) {
    const mie = plano === 3 && s > TS ? 1 : 0, sus = saltito(s, TS, 0.3, 0.16), ras = 0.05 * Math.sin(s * 19), F3 = mie ? { bw: 0.16, bu: 0.12, bd: 0.2, bc: 0, abre: 1.25, cejaA: 1.3, cejaT: -0.5 } : { bw: 0.14, bc: -0.08, cejaT: -0.5, cejaA: 0.5 };
    A.gente('mama', Object.assign({ x: -0.86, y: sus, z: 0.42, ry: mie ? 0.5 : 2.5, incl: -0.04, cab: mie ? [-0.1, 0, 0] : [-0.3, 0.2, 0.1], md: mie ? [-0.36, 1.2, 0.24] : [-0.18 + ras, 1.72, -0.02], mi: mie ? [0.36, 1.2, 0.24] : [0.28, 0.72, 0.1], fd: 0.4, di: [0, mie, 0.2], dd: [0, mie, 0.2] }, F3));
    A.gente('papa', Object.assign({ x: -0.3, y: sus * 0.8, z: 0.3, ry: mie ? -0.4 : 3.5, cab: mie ? [-0.1, 0, 0] : [-0.32, -0.15, -0.1], mi: mie ? [0.38, 1.25, 0.24] : [0.16, 1.12, 0.3], md: mie ? [-0.38, 1.25, 0.24] : [-0.3, 0.76, 0.1], di: [0, mie || 0.6, 0.2], dd: [0, mie, 0.2] }, F3));
    A.gente('nina', Object.assign({ x: 0.16, y: sus * 1.2, z: 0.5, ry: mie ? -0.5 : 2.2, cab: [0, 0.35 * (1 - mie), 0], vuela: 0.15 + 0.9 * imp(s, TS, 3), md: mie ? [-0.3, 0.8, 0.2] : [-0.2, 0.62, 0.42], dd: mie ? [0, 1, 0] : [0, 0, 1], fd: mie ? 0 : 0.8 }, mie ? F3 : { bw: 0.2, bc: 0.13, cejaA: 0.9, abre: 1.15 }));
    if (plano === 0) [[-0.86, 1.98, 0.42, 0.18, 0.3], [-0.3, 2.06, 0.3, 0.34, -0.25]].forEach(([x, y, z, t0, r], i) => { const q = rebote(tramo(s, t0, t0 + 0.22)); if (q > 0.01) A.signo('q' + i, '?', X.ORO, { x, y: y + 0.03 * Math.sin(s * 6 + i), z, ry: 0.15 + 0.3 * Math.sin(s * 4 + i), rz: r * 0.5, esc: 0.42 * q }); });
  }
  // el fajo: encajado en la caja fuerte; se asoma, avisa, se esconde del sello y sale disparado
  if (dentro && ab > 0.02) {
    const o = s - TA, b = { x: HU.x + 0.02, y: y0, z: -1.24, esc: 0.42, gor: [0.02, -0.02, 0, 0, 0, 0.12, 1] }; let p;
    if (plano === 1) { p = A.guion(s, Object.assign({}, A.BASE, b, PENA, { aplasta: 0.84, abre: 0.3, lado: 0.1 }), [[TA + 0.12, 0.12, { abre: 0.0, prieto: 1 }], [TA + 0.34, 0.14, Object.assign({}, SUSTO, { prieto: 0, aplasta: 1.02, z: -1.16, lado: 0 })], [TA + 0.62, 0.2, Object.assign({}, RIE, { ojoG: 1, pup: 1, cejaT: 0, bu: 0, enf: 0, abre: 1.05, z: -1.12, mi: [0.62, 1.12, 0.3], di: [0, 1, 0.1], fi: 0 })]]); if (o > 0.7) { p.mi = [0.6 + 0.12 * Math.sin(s * 17), 1.12, 0.32]; p.di = [0.4 * Math.sin(s * 17), 1, 0.1]; p.pi = [0, 0, 1]; } }
    else if (plano === 2) p = Object.assign({}, A.BASE, b, RIE, { z: -0.98, incl: 0.16, my: 0.7, mx: -0.3, mi: [0.3, 1.5, 0.35], di: [-0.1, 1, 0], fi: 0.75, pi: [0, 0, 1], md: [-0.62, 0.3, 0.36] });
    else p = s < TS ? Object.assign({}, A.BASE, b, SUSTO, { z: -1.02, my: 0.8, mi: [0.6, 0.5, 0.4], md: [-0.6, 0.5, 0.4] }) : Object.assign({}, A.BASE, b, DOLOR, { z: -1.2, aplasta: 0.82 + 0.04 * Math.sin(s * 40), mi: [0.3, 1.2, 0.2], md: [-0.3, 1.2, 0.2], fi: 0.9, fd: 0.9, gor: [0.02, -0.16, 0.05, 0.3, 0, 0.1, 1] });
    A.fajo(p); if (plano === 1) F.humo(s, TA + 0.03, [HU.x, HU.y - 0.12, -0.86, 1], 0.55, 16, [0, 0.3], 0.8);
  }
  if (plano === 4) {
    const v = tramo(s, T4 + 0.02, TJ - 0.02), a = s - TJ, c = rebote(tramo(s, TJ - 0.05, TJ + 0.16)), z = lerp(-1.1, 0.75, v), bo = saltito(s, TJ + 0.02, 0.3, 0.16) + saltito(s, TJ + 0.5, 0.26, 0.08);
    A.fajo(Object.assign({}, A.BASE, CONTENTO, { x: lerp(HU.x, 0, suave(v)), y: lerp(y0, 0, v) + 1.5 * v * (1 - v) + bo, z, esc: lerp(0.42, 1, v), rrx: v < 1 ? -6.283 * (1 - v) : 0, aplasta: v < 1 ? 1.1 : 1 - 0.16 * imp(s, TJ, 9), feliz: a > 0.75 && a < 1.15 ? 1 : 0, cart: c > 0.02 ? [0, 1.7, 0.16, -0.06, 0, 0.03 * Math.sin(s * 11), 1.04 * c] : null, ctx: 'si', agi: c > 0.02 ? 1 : 0, agd: c > 0.02 ? 1 : 0, mi: [0.5, 1.2, 0.1], md: [-0.5, 1.2, 0.1], di: [0, 1, 0], dd: [0, 1, 0] }));
    F.humo(s, T4 + 0.02, [HU.x, HU.y, -0.85, 1], 0.9, 16, [0, 0.2], 0.6); F.confeti(s, TJ, [0, 1.2, 0.7], 0.9, 110, 2.2);
  }
  F.golpe(0, s, TS, [0, 2.36, -0.8], 0.75); F.humo(s, TS, [0, 1.9, -0.85], 1.7, 18, [0, -0.2], 0.6);
};

// 4 · Control de seguridad. «Ojo»: el fajo mira con lupa. A la hucha le pita el arco (los ahorros cuentan); la casa pasa con las manos en alto (tu casa no cuenta).
const E4 = function (t, s, e, W, X, F, A) {
  const M = e.seg.flatMap(q => q.marcas), R = e.seg.flatMap(q => q.res), T1 = M[0] - 0.1, TA = R[0].ini + 0.02, T2 = M[1] - 0.08, TB = R[1].ini + 0.06, fin = e.fin - e.ini, plano = s < T1 ? 0 : s < T2 ? 1 : 2;
  camara(W, via(s, [
    [[0, [0.16, 1.02, 2.05], [0.03, 0.96, 0]], [T1, [0.02, 0.98, 1.62], [0.05, 0.95, 0], 'r']],
    [[T1, [0.75, 1.18, 5.2], [0.05, 1.56, -0.3]], [TA, [0.3, 1.24, 4.75], [0.03, 1.57, -0.3], 'g'], [T2, [0.05, 1.26, 4.55], [0.0, 1.58, -0.3], 'r']],
    [[T2, [-0.7, 1.05, 5.1], [0.03, 1.57, -0.3]], [fin, [-0.1, 1.2, 4.65], [0.05, 1.58, -0.3], 'r']]
  ][plano]), sacude(s, [[TA, 0.07], [TB, 0.03]]));
  const pita = plano === 1 && s > TA ? 0.55 + 0.45 * Math.sin((s - TA) * 24) : 0, ve = plano === 2 ? tramo(s, TB - 0.05, TB + 0.08) : 0;
  A.arco({ pantalla: plano === 1 && s > TA ? 'ahorros' : plano === 2 && s > TB - 0.04 ? 'casa' : 'control', luz: plano === 1 && s > TA ? 0xffa51f : ve > 0 ? 0x2fe6a8 : 0x3f7fd0, brillo: pita || (ve ? 0.7 + 0.3 * imp(s, TB, 3) : 0.35), bandejas: s * 0.5, salta: 0.05 * imp(s, TA, 7) * Math.abs(Math.sin((s - TA) * 26)) * (plano === 1 ? 1 : 0), ancho: 1.62 });
  A.luzSala({ hemi: 0.72, sol: 1, cal: [1.3, 0.5, 1.7, 2.2, 0xffe6c0], col: plano === 1 && s > TA ? [3.2 * pita, 0, 1.5, 0.4, 0xffa51f] : ve ? [2.4 * ve, 0, 1.6, 0.5, 0x2fe6a8] : [0.6, 0, 1.6, 0.4, 0x7fb0ff] }); X.sombra(2.6, 0, 0.9, 0);
  if (plano === 0) {   // el ojo de la lupa
    const u = tramo(s, 0.02, 0.24), k = rebote(u), g = 0.05 * Math.sin(s * 9); A.fajo(Object.assign({}, A.BASE, { y: 0, bw: 0.13, bc: -0.03, bx: -0.12, cejaA: 0.5, cejaT: 0.5, gB: 1 + 0.85 * k, gA: 0.8, abre: 1.12, mx: 0.5 * Math.sin(s * 7), my: -0.1, incl: 0.1, lado: -0.06 + 0.4 * g, mi: [0.4, 0.5, 0.52], di: [-0.5, 0.75, 0.2], pi: [0, 0, -1], fi: 0.85, md: [-0.5, 0.42, 0.2] }));
    X.pon(X.lupa, { x: lerp(0.5, 0.125, k) + 0.3 * g, y: lerp(0.5, 0.885, k), z: 0.46, rx: 0.02, esc: 0.56 });
  } else if (plano === 1) {
    const z = lerp(-1.9, 0.05, sale(tramo(s, T1, TA + 0.05))), p = s > TA, j = saltito(s, TA, 0.32, 0.24) + saltito(s, TA + 0.36, 0.22, 0.08);
    A.hucha(Object.assign({ z: z - 0.12 * tramo(s, TA, TA + 0.3), y: j, paso: p ? 0 : z + 5, ry: 0.12 * Math.sin(s * 3), aplasta: 1 + 0.1 * imp(s, TA, 7) - 0.12 * imp(s, TA + 0.32, 9), mon: p ? 0 : 1 }, p ? { bw: 0.2, bu: 0.14, bd: 0.2, bc: 0, bl: 0.3, abre: 1.25, ojoG: 1.22, pup: 0.5, cejaA: 1.3, cejaT: -0.5, lado: 0.05 * Math.sin(s * 40) } : { bw: 0.22, bc: 0.13, mx: 0.8 * Math.sin(s * 8), cejaA: 0.2 }));
    X.chorro(s, TA, TA + 0.5, [0, 1.08, 0], [-0.75, 0.2, 0.9], 0.5, 9, 0.9); X.chorro(s, TA + 0.02, TA + 0.52, [0, 1.08, 0], [0.7, 0.2, 1.0], 0.5, 9, 0.9);
    A.fajo(A.guion(s, Object.assign({}, A.BASE, { x: 0.72, z: 0.62, ry: -0.55, esc: 0.74, mx: -0.5, bw: 0.2 }), [[TA, 0.12, { aplasta: 1.08, bw: 0.26, bd: 0.2, cejaT: 0.8, cejaA: 0.2, md: [-0.62, 0.95, 0.5], dd: [-0.6, 0.3, 0.7], fd: 0.75, incl: 0.1 }, 'g'], [TA + 0.3, 0.2, { aplasta: 1 }]]));
  } else {
    const v = s - T2, z = lerp(-1.5, 0.35, tramo(s, T2 - 0.1, fin)), w = v * 13, c = Math.sin(w); A.casa({ z, x: 0.04 * c, y: 0.07 * Math.abs(Math.cos(w)), lado: 0.09 * c, ry: 0.06 * c, aplasta: 1 + 0.03 * Math.cos(2 * w), mi: [0.6, 1.34 + 0.03 * c, 0.12], md: [-0.6, 1.34 - 0.03 * c, 0.12], di: [0.1, 1, 0], dd: [-0.1, 1, 0], fi: 0, fd: 0, ti: [0.22, 0.14 * Math.max(0, c), 0.06 + 0.12 * c, 0.3 * Math.max(0, c)], td: [-0.22, 0.14 * Math.max(0, -c), 0.06 - 0.12 * c, 0.3 * Math.max(0, -c)], bw: s > TB ? 0.4 : 0.2, bd: s > TB ? 0.15 : 0, bt: 0.45, bl: 0.3, bc: s > TB ? 0.17 : 0.04, risa: s > TB ? 1 : 0, cejaA: 0.8, mx: s > TB ? 0 : 0.8 * Math.sin(s * 9), feliz: s > TB + 0.35 ? 1 : 0 });
    A.fajo(Object.assign({}, A.BASE, RIE, { x: 0.74, z: 0.32, ry: -0.6, esc: 0.72, mx: -0.6, md: [-0.6, 1.1, 0.3], dd: [-0.3, 1, 0.2], pd: [0, 0, 1], fd: s > TB ? 0.05 : 0.5, y: saltito(s, TB, 0.3, 0.08) })); F.chispas(s, TB, [0, 1.9, 0.2], 0.9, 20);
  }
};

// 5 · No se suman por el mismo niño: el fajo (115 €) y el de madre trabajadora (100 €) quieren pasar a la vez por el arco y se quedan encajados. El bebé los espera al otro lado.
const E5 = function (t, s, e, W, X, F, A) {
  const M = e.seg.flatMap(q => q.marcas), R = e.seg.flatMap(q => q.res), TC = M[0] + 0.1, T2 = M[1] - 0.06, TN = R[1].ini, fin = e.fin - e.ini, plano = s < T2 ? 0 : 1, ch = s > TC;
  camara(W, via(s, [
    [[0, [-0.5, 1.0, 5.6], [0, 1.42, -0.5]], [TC, [-0.1, 1.2, 4.75], [0, 1.58, -0.3], 'g'], [T2, [0.22, 1.28, 4.4], [0, 1.64, -0.3], 'r']],
    [[T2, [0.5, 1.3, 3.75], [0.02, 0.72, 0]], [fin, [0.08, 1.38, 3.3], [0.0, 0.68, 0], 'r']]
  ][plano]), sacude(s, [[TC, 0.12], [TC + 0.5, 0.03], [TC + 0.95, 0.03]]));
  const f = ch ? 0.5 + 0.5 * Math.sin((s - TC) * 20) : 0, emp = ch ? Math.sin((s - TC) * 13) : 0;
  A.arco({ pantalla: ch ? 'uno' : 'control', luz: ch ? 0xff4a3a : 0x3f7fd0, brillo: ch ? 0.45 + 0.55 * f : 0.35, ancho: 1.2 + (ch ? 0.03 * emp : 0), dobla: 0.05 * imp(s, TC, 5) + (ch ? 0.012 * emp : 0), salta: 0.07 * imp(s, TC, 6) * Math.abs(Math.sin((s - TC) * 24)), bandejas: 1 + s * 0.5 });
  A.luzSala({ hemi: 0.74, sol: 1, cal: [1.4, 0.4, 1.6, 2.4, 0xffe6c0], col: ch ? [1.6 * f, 0, 1.7, 0.6, 0xff5a48] : [0.6, 0, 1.6, 0.4, 0x7fb0ff] }); X.sombra(2.6, 0, 0.9, 0.2);
  const v = tramo(s, 0, TC), z = lerp(-2.7, -0.3, v * v * 0.4 + v * 0.6), c = Math.sin(v * 22), pat = (k) => ch ? { ti: [0.2, 0.1 * Math.max(0, Math.sin(s * 21 + k)), 0.12 + 0.14 * Math.sin(s * 21 + k), 0], td: [-0.2, 0.1 * Math.max(0, -Math.sin(s * 21 + k)), 0.12 - 0.14 * Math.sin(s * 21 + k), 0] } : { ti: [0.17, 0.16 * Math.max(0, c), 0.2 * Math.cos(v * 22), 0], td: [-0.17, 0.16 * Math.max(0, -c), -0.2 * Math.cos(v * 22), 0] };
  const mira = plano === 1 ? 1 : 0, pide = (sg) => ({ mi: [0.34 + 0.03 * emp, 0.62 + 0.05 * Math.sin(s * 15), 0.92], md: [-0.34 + 0.03 * emp, 0.62 - 0.05 * Math.sin(s * 15), 0.92], di: [0, 0.25, 1], dd: [0, 0.25, 1], pi: [-0.6, 0.4, 0.3], pd: [0.6, 0.4, 0.3], fi: 0.12 + 0.2 * f, fd: 0.12 + 0.2 * f });
  const J = (sg, base) => Object.assign({}, A.BASE, base, pat(sg), ch ? Object.assign({ x: sg * -0.315, z: -0.24, ry: sg * 0.2, lado: sg * -0.07 + 0.035 * emp, giro: sg * 0.1, y: 0.02 * Math.abs(emp), aplasta: 1.06 + 0.04 * emp + 0.16 * imp(s, TC, 8), bw: 0.3 + 0.08 * imp(s, TC, 5), bd: 0.14, bu: 0.05, bt: 0.9, bc: -0.03, cejaT: 0.8, cejaA: 0.1, prieto: s < TC + 0.45 ? 1 : 0, mx: mira ? -sg * 0.25 : -sg * 0.95 * (Math.sin(s * 2.7 + sg) > -0.4 ? 1 : 0), my: mira ? -0.5 : 0 }, mira ? pide(sg) : { mi: [0.36, 0.95 + 0.06 * emp, 0.5], md: [-0.36, 0.95 - 0.06 * emp, 0.5], di: [0, 0.8, 0.6], dd: [0, 0.8, 0.6] }) : { x: sg * lerp(-0.62, -0.36, v), z, ry: sg * 0.08, incl: 0.2, lado: 0.07 * c, y: 0.06 * Math.abs(c), bw: 0.36, bd: 0.18, bc: 0.17, bt: 0.42, risa: 1, cejaA: 0.6, mx: -sg * 0.5, mi: [0.5, 0.6 - 0.2 * c, 0.3 + 0.2 * c], md: [-0.5, 0.6 + 0.2 * c, 0.3 - 0.2 * c] });
  const p1 = J(1, {}); p1.gor = [0, 0.4 * imp(s, TC, 4) * Math.abs(Math.sin((s - TC) * 7)), 0, 0, 0, 0.14 + 0.2 * imp(s, TC, 3), 1]; A.fajo(p1); A.rival(J(-1, {}));
  F.golpe(0, s, TC, [0, 0.95, 0.35], 0.42); F.humo(s, TC, [0, 0.4, 0.1, 1], 1.0, 14, [0, 0.2], 0.6);
  if (plano === 1) { const r = tramo(s, TN + 0.05, TN + 0.25), b = saltito(s, TN, 0.28, 0.08); A.maletaT(4, { x: 0.02, y: 0.02, z: 1.12 }); A.gente('bebe', { x: 0.02, y: 0.19 + b, z: 1.12, ry: 0.15 * Math.sin(s * 4), ti: [0.09, 0.03, 0.2, -0.9], td: [-0.09, 0.03, 0.2, -0.9], cab: [-0.06, 0.75 * Math.sin((s - T2) * 5.2) * (1 - r), 0.1 * r], cejaA: 1.1, abre: 1.1, mi: [0.22 + 0.04 * r, 0.24 + 0.12 * r, 0.14], md: [-0.22 - 0.04 * r, 0.24 + 0.12 * r, 0.14], di: [0.8, 0.6, 0.2], dd: [-0.8, 0.6, 0.2], pi: [0, 1, 0.3], pd: [0, 1, 0.3], fi: 0, fd: 0, bw: 0.2, bc: 0.1 }); }
};

// 6 · Cuenta desde el mes siguiente: el panel de letras. Y por cada mes que pasa sin pedirlo se le vuelan hojas al fajo, hasta quedarse en una.
const E6 = function (t, s, e, W, X, F, A) {
  const M = e.seg.flatMap(q => q.marcas), R = e.seg.flatMap(q => q.res), T1 = M[1] - 0.36, m1 = T1 + 0.06, m2 = M[1] - 0.02, m3 = M[1] + 0.25, mf = R[1].ini + 0.02, fin = e.fin - e.ini, plano = s < T1 ? 0 : 1, F0 = R[0].ini + 0.02;
  camara(W, via(s, [
    [[0, [-0.7, 1.4, 5.0], [0.02, 1.86, -0.6]], [F0, [-0.3, 1.55, 4.5], [0.0, 1.86, -0.6], 'g'], [T1, [0.06, 1.62, 4.25], [0.0, 1.86, -0.6], 'r']],
    [[T1, [0.95, 1.1, 4.5], [0.05, 1.84, -0.5]], [mf, [0.4, 1.12, 4.6], [0.02, 1.84, -0.5], 'r'], [fin, [-0.05, 1.12, 4.2], [0, 1.8, -0.5], 'r']]
  ][plano]), sacude(s, [[F0 + 0.2, 0.02], [m1, 0.03], [m2, 0.03], [m3, 0.03], [mf + 0.1, 0.06]]));
  A.sala({ a: 0, n: 7, apaga: plano ? 0.25 : 0, luz: 0.7 }); A.luzSala({ sol: plano ? 0.85 : 1.05, cal: [1.4, 0.3, 1.8, 2.3, 0xffe6c0], col: [1.1, 0, 2.3, 0.3, 0xbfd4ff] }); X.sombra(2.6, 0, 0.9, 0);
  A.panel({ s, y: 2.22, z: -0.8, esc: 0.82, r1: s < mf ? 'LO PIDES EN' : 'LO DE ANTES', e1: [[-9, 'ENERO'], [m1, 'FEBRERO', 1], [m2, 'MARZO', 1], [m3, 'ABRIL', 1], [mf, 'SE', 3]], r2: s < mf ? 'CUENTA DESDE' : ' ', e2: [[-9, ''], [F0, 'FEBRERO', 4], [m1 + 0.03, 'MARZO', 1], [m2 + 0.03, 'ABRIL', 1], [m3 + 0.03, 'MAYO', 1], [mf, 'PIERDE', 3]], c1: s < mf ? '#ffffff' : '#ff8d80', c2: s < mf ? '#4dffcc' : '#ff8d80' });
  const idas = [m1, m2, m3].flatMap((q, k) => Array.from({ length: [4, 4, 3][k] }, (_, i) => q + 0.03 + 0.055 * i)), n = 12 - idas.filter(q => s >= q).length, vi = plano ? 0.35 + 0.65 * Math.max(imp(s, m1, 2.5) * (s > m1 ? 1 : 0), imp(s, m2, 2.5) * (s > m2 ? 1 : 0), imp(s, m3, 1.2) * (s > m3 ? 1 : 0)) : 0;
  let p; if (plano === 0) p = A.guion(s, Object.assign({}, A.BASE, RIE, { mx: 0, my: 0.6, bd: 0.05 }), [[F0 - 0.05, 0.14, { incl: -0.08, mi: [0.56, 1.42, 0.1], di: [-0.1, 1, 0], fi: 0.75, bd: 0.18, aplasta: 1.06, cejaA: 1 }, 'g'], [F0 + 0.3, 0.2, { aplasta: 1, my: 0.1, mx: -0.2 }], [R[0].fin, 0.2, { feliz: 1 }]]);
  else { const u = s > m3 + 0.35 ? 1 : 0, tr = Math.sin(s * 34); p = A.guion(s, Object.assign({}, A.BASE, SUSTO, { mx: 0.6, incl: 0.02 }), [[m1, 0.1, { incl: -0.16, lado: 0.1, mi: [0.62, 0.95, 0.1], md: [-0.56, 0.9, 0.3], di: [0.5, 0.8, 0], fi: 0.1, fd: 0.1 }, 'g'], [m2, 0.12, { lado: -0.1, mx: -0.7, mi: [0.4, 1.15, 0.3], md: [-0.66, 1.05, 0.1] }, 'g'], [m3, 0.12, { lado: 0.12, mx: 0.6, mi: [0.66, 1.1, 0.1] }, 'g'], [m3 + 0.4, 0.2, Object.assign({}, PENA, { ojoG: 1, pup: 1, lado: 0, incl: 0.06, mx: 0, mi: [0.24, 0.52, 0.26], md: [-0.24, 0.52, 0.26], di: [-0.7, 0.4, 0.2], dd: [0.7, 0.4, 0.2], fi: 0.6, fd: 0.6 })]]); p.lado += 0.03 * tr * vi; p.y = 0.02 * Math.abs(tr) * vi; p.fan = 0.25 * vi; p.gor = [0, 0.05 * vi * (1 + tr), 0, -0.12 * vi, 0, 0.12 * vi * tr, 1]; if (u) { p.lag = tramo(s, m3 + 0.5, fin + 0.6); p.ry = 0.18 * Math.sin((s - m3) * 5); } }
  p.hojas = n; p.z = 0.25; A.fajo(p);
  if (plano) idas.forEach((q, i) => { const a = (s - q) / 1.15; if (a <= 0 || a >= 1) return; const r = (k) => X.azarDe(i + 60, k) - 0.5, L = i % 2 ? 1 : -1, g = sale(a); A.hoja(i, { x: L * (0.15 + 1.5 * g) + 0.5 * r(1) * a, y: 0.7 + 1.5 * a + 0.35 * Math.sin(a * 5 + i) + 0.7 * r(2) * a, z: 0.35 + 2.6 * a * a * (0.6 + r(3)), rx: a * (5 + 5 * r(4)), ry: a * (6 + 6 * r(5)) * L, rz: a * 5 * L, esc: 0.92 }); });
  if (plano) { F.humo(s, m1, [-0.9, 0.5, 0.2, 1], 0.9, 10, [1.6, 0.4], 0.5); F.humo(s, m3, [-0.9, 0.5, 0.2, 1], 0.9, 10, [1.6, 0.4], 0.5); }
};

// 7 · Pantalla para la captura (la tabla va en HTML, como el panel de llegadas); el fajo asoma por debajo y señala arriba.
const E7 = function (t, s, e, W, X, F, A) {
  const fin = e.fin - e.ini; camara(W, via(s, [[0, [0.25, 1.5, 4.7], [0, 1.8, 0]], [fin, [-0.25, 1.42, 4.45], [0, 1.82, 0], 'r']])); A.sala({ a: 0, n: 7, apaga: 0.5, luz: 0.6 }); A.luzSala({ sol: 0.8, cal: [1.8, 0.3, 1.3, 2.4, 0xffe6c0], fondo: 0x0c1730 }); X.sombra(2.6, 0, 0.8, 0);
  const b = saltito(s, 0.1, 0.3, 0.12), o = Math.sin(s * 5); A.fajo(Object.assign({}, A.BASE, RIE, { y: -0.12 + b, z: 0.6, my: 0.75, mx: 0.35 * Math.sin(s * 1.7), incl: -0.06, lado: 0.04 * o, mi: [0.62, 1.3 + 0.03 * o, 0.2], md: [-0.62, 1.3 - 0.03 * o, 0.2], di: [-0.1, 1, 0], dd: [0.1, 1, 0], fi: 0.75, fd: 0.75, feliz: s > 1.9 && s < 2.5 ? 1 : 0 }));
};

// 8 · Mándaselo: la niña del abrigo rojo (la que se giró al principio) vuelve tirando de su madre y lo abraza. Al final levanta otra vez el cartel: empalma con el fotograma 0.
const E8 = function (t, s, e, W, X, F, A) {
  const M = e.seg.flatMap(q => q.marcas), R = e.seg.flatMap(q => q.res), TM = R[0].ini, TH = M[0] - 0.22, T1 = TH + 0.14, fin = e.fin - e.ini, T2 = fin - 1.28, plano = s < T1 ? 0 : s < T2 ? 1 : 2, vu = s - T2;
  camara(W, via(s, [
    [[0, [0.25, 1.35, 4.7], [0.02, 1.32, -0.3]], [TM + 0.1, [0.12, 1.32, 4.3], [0.02, 1.3, -0.2], 'g'], [T1, [-0.1, 1.24, 3.7], [0.05, 1.16, 0], 'r']],
    [[T1, [0.6, 1.02, 2.7], [0.12, 0.9, 0.05]], [T2, [0.28, 1.06, 2.3], [0.1, 0.92, 0.05], 'r']],
    [[T2, [0.0, 1.3, 3.9], [0, 1.27, 0]], [fin, [0.02, 1.2, 3.36], [0, 1.3, 0]]]
  ][plano]), sacude(s, [[TH, 0.05]]));
  const ap = plano === 0 ? suave(tramo(s, 0.28, 0.6)) : plano === 1 ? 1 : 1 - suave(tramo(s, T2 + 0.1, T2 + 0.6)), l = plano === 0 ? tramo(s, 0.2, 0.7) : 1;
  A.sala({ a: ap, n: plano === 2 ? 0 : 7, apaga: 0.5 * (1 - l), luz: 0.4 + 0.6 * l }); A.luzSala({ hemi: 0.45 + 0.27 * l, sol: 0.6 + 0.45 * l, contra: 0.5 + 0.4 * l, cal: [1.5, 0.5, 1.6, 2.2, 0xffd9a0], col: [1.2 + 2 * ap, 0, 1.6, -2.5, 0xffd27a], foco: [1.6 * (1 - l), 0, 0.1, 0xfff0d0] }); X.sombra(2.6, 0, 0.8, 0);
  if (plano === 0) {
    const u = tramo(s, 0.42, TH), z = lerp(-3.1, 0.12, u), x = lerp(-0.25, 0.42, suave(u)), d = 6 * u, su = rebote(tramo(s, 0.06, TM)); A.anda('nina', d, { x, z, ry: lerp(0.25, -0.35, u), paso: 0.3, bw: 0.34, bd: 0.16, bc: 0.17, bt: 0.42, bl: 0.3, risa: 1, cejaA: 0.9, vuela: 0.5 + 0.4 * Math.sin(d * 6), md: [-0.42, 0.78, 0.3], mi: [0.36, 0.86, 0.26], di: [0.2, 0.8, 0.5], dd: [-0.3, 0.6, 0.6], fi: 0, fd: 0 });
    const zm = lerp(-3.9, -1.5, u); A.anda('mama', 3.2 * u, { x: lerp(-0.4, 0.55, u), z: zm, ry: 0.1, bw: 0.28, bc: 0.15, bd: 0.08, cejaA: 0.8, abre: 1.1, mi: [0.4, 1.0, 0.36], di: [0, 0.3, 1], fi: 0.1 });
    A.fajo(A.guion(s, Object.assign({}, A.BASE, PENA, { cart: [0, 0.62, 0.36, -0.12, 0, 0.06, 0.96], ctx: 'manda', agi: 1, agd: 1, aplasta: 0.95, incl: 0.08, z: 0.1 }), [[0.04, 0.24, Object.assign({}, CONTENTO, { enf: 0, cejaT: 0, my: 0.05, cart: [0, 1.68, 0.16, -0.06, 0, 0.02, 1.08], aplasta: 1.05, incl: 0 }), 'g'], [0.34, 0.2, { aplasta: 1 }], [TH - 0.02, 0.12, Object.assign({}, SUSTO, { lado: 0.16, x: -0.1, aplasta: 0.92, risa: 0 }), 'g']]));
  } else if (plano === 1) {
    const v = s - T1, q = Math.sin(v * 5), ll = tramo(v, 0.35, 1.5); A.fajo(A.guion(s, Object.assign({}, A.BASE, SUSTO, { x: -0.12, z: 0.1, ry: 0.35, lado: 0.12, rubor: 0.3, mi: [0.5, 0.62, 0.34], md: [-0.5, 0.5, 0.2] }), [[T1 + 0.2, 0.2, { feliz: 1, ojoG: 1, pup: 1, abre: 1, cejaT: -0.5, cejaA: 0.9, bw: 0.34, bu: 0, bd: 0.15, bc: 0.18, bt: 0.42, bl: 0.3, rubor: 1, lado: -0.12, mi: [0.62, 0.66, 0.36], di: [0.5, -0.1, 0.6], pi: [-0.3, 0.2, -1], fi: 0.6 }]]));
    const ab = tramo(v, 0, 0.16); A.gente('nina', { x: 0.44, z: 0.2, ry: -1.05, incl: 0.12, lado: 0.02 * q, aplasta: 1 + 0.02 * q, cab: [0.05, 0.75, 0.2], abre: 0, cejaA: 0.7, bw: 0.3, bc: 0.17, bd: 0.08, bt: 0.5, risa: 1, vuela: 0.25 + 0.6 * imp(s, T1, 3), mi: [0.12, 0.6, 0.62 * ab + 0.1], md: [-0.42, 0.62, 0.5 * ab + 0.05], di: [-0.8, 0.1, 0.5], dd: [0.6, 0.1, 0.7], pi: [0, 0, -1], pd: [0.6, 0, -0.6], fi: 0.45, fd: 0.45, ti: [0.09, 0, 0.0, 0], td: [-0.09, 0.06, -0.14, 0.7] });
    A.gente('mama', { x: 0.62, z: -0.72, ry: -0.3, incl: 0.16, cab: [0.16, -0.2, 0.12], bw: 0.32, bc: 0.17, bd: 0.1, bt: 0.5, risa: 1, cejaA: 0.8, cejaT: -0.3, mx: -0.4, my: -0.4, mi: [0.1, 1.12, 0.26], md: [-0.1, 1.08, 0.27], di: [-0.8, 0.5, 0], dd: [0.8, 0.5, 0], pi: [0, 0, -1], pd: [0, 0, -1], fi: 0.3, fd: 0.3 });
    F.corazones(s, T1 + 0.2, T2, [0.1, 1.15, 0.3], 0.75, 14);
  } else {
    const c = rebote(tramo(s, T2 + 0.06, T2 + 0.4)), h = blabla(s, fin - 0.5, fin + 1, 4.7); A.fajo(Object.assign({}, ESPERA, { ctx: 'hijos', cart: [0, lerp(0.7, 1.6, c), lerp(0.36, 0.14, c), -0.08, 0, lerp(0.12, 0, c), 1], bw: lerp(0.34, 0.42, c), bd: 0.12, feliz: vu < 0.3 ? 1 : 0, guina: tramo(vu, 0.5, 0.58) * (1 - tramo(vu, 0.78, 0.86)), y: saltito(s, T2 + 0.1, 0.32, 0.1), gor: [0, 0, 0, 0, 0, 0, 1] }));
  }
};

const TRES = function (t, k, s, e, W) { const X = W.X, sub = document.getElementById('sub'); X.apagar(); W.F.empieza(); W.A.empieza(); [E0, E1, E2, E3, E4, E5, E6, E7, E8][k](t, s, e, W, X, W.F, W.A); W.A.acaba(); W.F.acaba(); X.cierra(); if (sub) sub.style.visibility = k === 0 && s < e.seg[0].res[0].fin - 0.02 ? 'hidden' : 'visible'; };

// ——— efectos (sfx-ayu-*: sintetizados para este Reel; el resto, de la casa). Ninguno cae sobre la última sílaba de una palabra importante ———
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, f: e.fin, p: e.pausa, M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res) })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { const { M } = a[0]; pon(0, 0.0, 'ayu-dindon', 0.24); pon(0, 0.0, 'dec-aire', 0.3); pon(0, 0.29, 'ayu-puertas', 0.6); pon(0, 0.42, 'ayu-gentio', 0.5); pon(0, M[0] + 0.12, 'dec-golpe', 0.42); for (let n = 0; n < 7; n++) pon(0, 0.9 + 0.235 * n, 'ayu-rele', 0.2); pon(0, 2.55, 'ayu-pisa', 0.6); pon(0, 2.66, 'ayu-ay', 0.42); pon(0, 3.05, 'ayu-luces', 0.42); }
  { const { M, R } = a[1], N1 = R[0].ini + 0.03, T2 = M[0] - 0.1, N2 = T2 + 0.36, T3 = M[1] - 0.12, N3 = R[1].ini + 0.03, N4 = R[1].ini + 1.11; pon(1, 0.0, 'ayu-cinta', 0.3, T2); pon(1, N1, 'dec-golpe', 0.45); pon(1, N1 + 0.03, 'paq-caja', 0.34); pon(1, N1 + 0.3, 'ayu-bebe', 0.36); pon(1, N2, 'dec-golpe', 0.4); pon(1, N2 - 0.03, 'ayu-rugido', 0.4); pon(1, T3, 'ayu-cinta', 0.22); pon(1, N3, 'dec-golpe', 0.45); pon(1, N3 + 0.03, 'paq-caja', 0.3); pon(1, N4, 'dec-golpe', 0.4); pon(1, N4 + 0.02, 'ayu-tachan', 0.24); }
  { const { M, R } = a[2], T1 = M[0] - 0.02, T3 = M[2] - 0.1, P = R[1].ini + 0.06, T5 = M[3] - 0.14, Q = R[2].ini + 0.05; pon(2, 0.02, 'dec-clac', 0.3); pon(2, T1 + 0.0, 'ayu-rasga', 0.42); pon(2, T1 + 0.12, 'ayu-ascensor', 0.27, P); pon(2, T3 + 0.436 * (P - T3) - 0.06, 'ayu-rasga', 0.45); pon(2, P, 'ayu-campana', 0.36); pon(2, P + 1.0, 'abu-guino', 0.22); pon(2, T5 + 0.4, 'abu-muelle', 0.32); pon(2, Q - 0.42, 'ayu-ascensor2', 0.36); pon(2, Q, 'ayu-campana', 0.38); pon(2, Q + 0.04, 'ayu-tachan', 0.2); }
  { const { M, R } = a[3], TJ = R[2].ini + 0.02; pon(3, 0.04, 'ayu-toctoc', 0.42); pon(3, 0.18, 'pop', 0.3); pon(3, 0.34, 'pop', 0.3); pon(3, M[0] - 0.08, 'whoosh', 0.34); pon(3, R[0].ini - 0.36, 'ayu-cajafuerte', 0.46); pon(3, M[1] - 0.02, 'dec-sube', 0.24); pon(3, R[1].fin - 0.02, 'ayu-sellazo', 0.8); pon(3, M[3], 'ayu-sale', 0.46); pon(3, TJ, 'ayu-tachan', 0.3); pon(3, TJ + 0.05, 'abu-pops', 0.2); }
  { const { M, R } = a[4]; pon(4, 0.02, 'abu-guino', 0.3); pon(4, R[0].ini + 0.02, 'ayu-pita', 0.3); pon(4, R[0].ini + 0.12, 'dec-monedas', 0.26); pon(4, M[1] - 0.08, 'ayu-correteo', 0.3, 3.0); pon(4, R[1].ini + 0.06, 'ayu-pasa', 0.42); }
  { const { M, R } = a[5]; pon(5, 0.0, 'ayu-correteo', 0.36, M[0] + 0.1); pon(5, M[0] + 0.1, 'ayu-atasco', 0.46); pon(5, R[1].ini + 0.1, 'ayu-bebe', 0.4); }
  { const { M, R } = a[6], m1 = M[1] - 0.3, m2 = M[1] - 0.02, m3 = M[1] + 0.25, mf = R[1].ini + 0.02; pon(6, R[0].ini + 0.02, 'ayu-letras', 0.46); [m1, m2, m3].forEach(m => { pon(6, m, 'ayu-letras2', 0.36); pon(6, m + 0.02, 'ayu-vuelan', 0.34); }); pon(6, mf, 'ayu-letras2', 0.42); pon(6, mf + 0.6, 'ayu-wah', 0.3); }
  { pon(7, 0.04, 'ayu-letras', 0.4); pon(7, 2.35, 'paq-foto', 0.3); }
  { const { M } = a[8], T = a[8].f - a[8].i; pon(8, 0.27, 'ayu-puertas', 0.3); pon(8, 0.45, 'ayu-correteo', 0.36, M[0] - 0.2); pon(8, M[0] - 0.22, 'ayu-abrazo', 0.5); pon(8, T - 1.22, 'dec-aire', 0.28); pon(8, T - 0.78, 'abu-guino', 0.28); }
  return g;
};

const pildoras = {
  'es-ayuda-hijo': pildora3d({
    slug: 'es-ayuda-hijo', cuenta: 'es', voz: VOZ_ELEVEN, T: { es: { titulo: 'La ayuda por hijo que no piden 7 de cada 10 familias', guion: GUION } },
    fijo: () => '<div class="hud i fmt">DESDE EL 1 DE ENERO</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'const SIN_TABLERO = true;\n' + PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + AYU.SCRIPT + '\n' + POSES + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5], ['E6', E6], ['E7', E7], ['E8', E8]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, pausas: { 7: { dur: 1.3 } }, golpes, cola: 1.7, corte2d: 'seco', texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
