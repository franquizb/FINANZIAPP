// Formato extenso (≈41 s) · @finanziapp.es (España), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js). Sale el viernes 25-dic-2026, la mañana después de Nochebuena.
// es-sobre-abuela · «Tu abuela te da 50 euros en un sobre. Para la ley, eso es una donación.» Guion, fuentes, cuentas y portada: guiones/2026-12-es-sobre-abuela.md.
// Voz: VOZ_ELEVEN (David Martin), sin tocar sus ajustes. Personajes y objetos: _familia3d.js (abuela, inspector, madre, niño, sobre, billete, zapatilla, mapa…).
//
// Fuentes (consultadas el 22-dic-2026):
// - Ley 29/1987 (Impuesto sobre Sucesiones y Donaciones), art. 3.1.b: tributa «la adquisición de bienes y derechos por donación o cualquier otro negocio jurídico a
//   título gratuito, intervivos»; no hay mínimo exento estatal. Art. 5.b: paga quien recibe. https://www.boe.es/buscar/act.php?id=BOE-A-1987-28141
// - Por 50 € «nadie va detrás»: Maldita.es, 19-dic-2023, con la asociación de asesores fiscales AEDAF («no se persiguen las donaciones no declaradas»),
//   https://maldita.es/malditateexplica/20231219/declarar-dinero-paga-abuela-donaciones/ · Newtral, 16-dic-2025, https://www.newtral.es/ingresar-hijo-donacion-impuesto/20251216/
// - Madrid: hasta 1.000 € (sumando 3 años del mismo donante) bonificación del 100 % y sin autoliquidación: DL 1/2010, art. 25.2.a (redacción de la Ley 2/2025),
//   https://www.boe.es/buscar/act.php?id=BOCM-m-2010-90068 · Por eso el guion dice «en casi toda España». País Vasco y Navarra tienen su propio impuesto: no se han mirado y el
//   vídeo no dice «solo Madrid».
// - Plazo general: 30 días hábiles desde el siguiente a la donación: RD 1629/1991, art. 67.1.b, https://www.boe.es/buscar/act.php?id=BOE-A-1991-27678 (hay comunidades con plazo propio).
// - Multa: Ley General Tributaria, art. 191: desde el 50 % de lo que no se ingresó (antes de reducciones), https://www.boe.es/buscar/act.php?id=BOE-A-2003-23186
// - Nueve comunidades sin límite de importe para los Grupos I y II (hijos, nietos, cónyuge, padres, abuelos): Cantabria e Illes Balears 100 %, Canarias 99,9 %, Andalucía, La Rioja, Murcia,
//   Madrid, Castilla y León y Comunitat Valenciana 99 %: Ministerio de Hacienda, «Tributación Autonómica. Medidas 2026», cap. I, pág. 16,
//   https://www.hacienda.gob.es/SGFAL/FinanciacionTerritorial/Autonomica/Capitulo-I-Tributacion-Autonomica-2026.pdf
// - Notario «a veces»: Canarias (DL 1/2009, art. 26 sexies) y Madrid por encima de 10.000 € (DL 1/2010, art. 25.2).
// - Los 30.000 € de la transferencia son un ejemplo; el billete del «Banco de la Abuela», inventado.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d');

// ——— cuentas ———
const NUEVE = { Cantabria: 100, 'Illes Balears': 100, Canarias: 99.9, 'Andalucía': 99, 'La Rioja': 99, Murcia: 99, Madrid: 99, 'Castilla y León': 99, 'Comunitat Valenciana': 99 };
cuadra('comunidades con el 99 % o más, sin límite de importe', Object.values(NUEVE).filter(x => x >= 99).length, 9);
cuadra('la mañana después de Nochebuena: viernes 25/12/2026', new Date(Date.UTC(2026, 11, 25)).getUTCDay(), 5);

const TEXTO = `Tu abuela te da 50 € en un sobre y, para la ley, eso es una donación. 🧧

¿Van a ir a por ti por 50 €? No. Pero la ley no marca un mínimo: sobre el papel, se declara desde el primer euro. Lo serio empieza con la entrada de un piso, un coche o una transferencia grande.

Si te toca un sobre gordo:
• Paga quien recibe, no quien da. Si es dinero, cuenta la comunidad donde tú has vivido más días en los últimos 5 años.
• Plazo general: 30 días hábiles. Mira el de tu comunidad.
• Se presenta el modelo 651, o el de tu comunidad, aunque te salga casi cero.
• Entre abuelos, padres, hijos y nietos te perdonan el 99 % o más en Andalucía, Illes Balears, Canarias, Cantabria, Castilla y León, La Rioja, Madrid, Murcia y Comunitat Valenciana. Otras tienen rebajas con límites.
• A veces piden escritura ante notario: en Canarias, por ejemplo, o en Madrid si pasa de 10.000 €.
• En Madrid, hasta 1.000 € de la misma persona en 3 años: ni pagas ni presentas nada.

El Bizum y la transferencia dejan rastro. Y que sea en efectivo no cambia la obligación. Si no lo declaras y te pillan: el impuesto, intereses y una multa que parte del 50 % de lo que no pagaste.

¿Quién va a recibir un sobre gordo estas fiestas? Mándaselo 👇
Y confiesa: ¿cuánto cayó anoche en el tuyo?

Contenido educativo, no es asesoramiento financiero ni fiscal. Los 30.000 € del vídeo son un ejemplo.

Fuentes: Ley 29/1987, arts. 3 y 5; RD 1629/1991, art. 67; Ley General Tributaria, art. 191; Ministerio de Hacienda, «Tributación Autonómica 2026», cap. I; DL 1/2010 de Madrid, art. 25; DL 1/2009 de Canarias, art. 26 sexies; Maldita.es (19/12/2023) y Newtral (16/12/2025). Consultadas el 22/12/2026.

#donaciones #navidad #impuestos #finanzaspersonales`;
cuadra('texto: ≤ 1.900 caracteres', [...TEXTO].length <= 1900, true);

const GUION = [
  [0, 'Tu abuela te da *{{50|cincuenta}} euros* §en un sobre. §Para la ley, §eso es *una donación*.'],
  [1, 'Y en casi toda España §*no hay mínimo*: §sobre el papel, §habría que declararla. §En Madrid, §hasta *{{1.000|mil}} euros*, §te libras.'],
  [2, '§Tranquilo: §por {{50|cincuenta}} euros, §*nadie va detrás* §de tu abuela.'],
  [3, 'Lo serio empieza §cuando el sobre *es gordo*: §la entrada de un *piso*, §un *coche*, §una *transferencia* grande.'],
  [4, 'Ahí, §si te pillan, §pagas *el impuesto* §y *una multa*. §Y declararlo §puede costar *casi nada*: §en *nueve comunidades*, §entre abuelos, §padres §e hijos, §te perdonan *el {{99 %|noventa y nueve por ciento}} o más*.'],
  [5, 'Eso sí: §*en plazo*, §y a veces §*ante notario*.'],
  [6, 'Mándaselo §a quien vaya a recibir *un sobre gordo*. §Y a tu abuela, §dale *un beso*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 110 y 135 palabras', PALABRAS >= 110 && PALABRAS <= 135, true);

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .rt { position: absolute; left: 50%; top: 1392px; padding: 11px 32px 16px; border-radius: 22px; background: rgba(9,14,27,.93); border: 4px solid #e2e8f0;
    color: #fff; font-size: 72px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums; box-shadow: 0 12px 44px rgba(0,0,0,.5); }
  .rt.p { font-size: 60px; } .rt.g { font-size: 90px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #ef4444; background: rgba(52,7,10,.95); } .rt.turq { border-color: #5eead4; }
  .rt .a { color: #ffcf5a; } .rt .r { color: #ff8379; } .rt .t { color: #5eead4; }
  .nota { position: absolute; left: 70px; top: 1500px; max-width: 830px; font: 600 24px/1.34 ${MONO}; color: #c3cede; background: rgba(7,11,22,.84); border-radius: 10px; padding: 7px 14px; opacity: 0; }
  .flash { position: absolute; inset: 0; background: radial-gradient(circle at 50% 62%, rgba(255,246,214,.95) 0%, rgba(255,214,130,.55) 32%, rgba(255,190,90,0) 72%); opacity: 0; mix-blend-mode: screen; }
  .flash.f2 { background: radial-gradient(circle at 50% 62%, rgba(255,120,100,.95) 0%, rgba(255,60,48,.5) 36%, rgba(255,40,40,0) 76%); }
  .flash.f3 { background: radial-gradient(circle at 50% 48%, rgba(255,150,170,.95) 0%, rgba(255,80,120,.5) 36%, rgba(255,60,110,0) 76%); }
  .marco { position: absolute; inset: 0; overflow: hidden; }
  .rayos { position: absolute; left: -540px; top: -120px; width: 2160px; height: 2160px; opacity: 0; background: repeating-conic-gradient(from 0deg, rgba(255,240,200,.0) 0deg 3deg, rgba(255,240,200,.85) 4.5deg 6deg, rgba(255,240,200,0) 7.5deg 11deg); -webkit-mask: radial-gradient(circle, transparent 0 21%, #000 46%); mask: radial-gradient(circle, transparent 0 21%, #000 46%); }
`;
const nota = (txt) => `<div class="nota">${txt}</div>`, rt = (cls, txt, st) => `<div class="rt ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;

const ESCENAS = [
  { html: () => rt('amb', '¿SIN <span class="a">MÍNIMO</span>?', 'top:1466px') + `<div class="flash"></div><div class="flash f2"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res; ver(el.querySelector('.rt'), s, 1.95, M[1] + 0.02); el.querySelector('.flash').style.opacity = 0.22 * imp(s, 0.26, 12); el.querySelector('.f2').style.opacity = 0.2 * imp(s, 0.55, 9) + 0.2 * imp(s, R[1].ini + 0.02, 8); } },
  { html: () => rt('roja', 'MÍNIMO: <span class="r">NO HAY</span>', 'top:1452px') + rt('amb', 'EN TEORÍA, <span class="a">SE DECLARA</span>', 'top:1420px') + rt('turq', 'MADRID: <span class="t">SIN PAPELES</span>', 'top:1400px'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'); ver(r[0], s, M[0] + 0.62, M[1] - 0.04); ver(r[1], s, M[2] + 0.02, M[3] - 0.08); ver(r[2], s, M[5]); } },
  { html: () => `<div class="marco"><div class="rayos"></div></div>`, anim: function (s, e, el) { const tG = e.seg[0].marcas[1] - 0.08; const n = el.querySelector('.rayos'); n.style.opacity = s > tG && s < tG + 0.82 ? 0.36 : 0; n.style.transform = 'rotate(' + (Math.floor(s * 14) * 23) + 'deg) scale(' + (1 + 0.05 * Math.sin(s * 40)) + ')'; } },
  // 3 · El sobre gordo
  { html: () => rt('amb', 'UN SOBRE <span class="a">GORDO</span>', 'top:1452px') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res; ver(el.querySelector('.rt'), s, R[0].ini + 0.05, M[1] - 0.04); el.querySelector('.flash').style.opacity = 0.55 * imp(s, M[1] - 0.02, 7); } },
  // 4 · Si te pillan / declarado / nueve comunidades
  { html: () => rt('turq', 'DECLARADO: <span class="t">CASI NADA</span>', 'top:1420px') + rt('turq p', '<span class="t">ABUELOS</span> · <span class="t">PADRES</span> · <span class="t">HIJOS</span>', 'top:1432px') + nota('Multa: desde el 50 % de lo que no se pagó<br>(Ley General Tributaria, art. 191)') + nota('Hacienda, «Tributación Autonómica 2026», pág. 16'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'), n = el.querySelectorAll('.nota'); ver(r[0], s, R[2].ini, M[5] - 0.08); ver(r[1], s, M[6] + 0.05, M[9] - 0.08); ver(n[0], s, R[0].ini, R[2].ini - 0.14); ver(n[1], s, M[9] + 0.1); } },
  // 5 · Plazo y notario
  { html: () => rt('amb', 'A VECES, <span class="a">NOTARIO</span>', 'top:1388px') + nota('Plazo general: 30 días hábiles. Mira el de tu comunidad') + nota('P. ej.: Canarias; Madrid, si pasa de 10.000 €'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, n = el.querySelectorAll('.nota'); ver(el.querySelector('.rt'), s, R[1].ini + 0.14); ver(n[0], s, 0.15, M[1] + 0.02); ver(n[1], s, R[1].ini + 0.3); } },
  // 6 · Envío y beso
  { html: () => rt('turq g', '<span class="t">MÁNDASELO</span>', 'top:1440px') + `<div class="flash f3"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res; ver(el.querySelector('.rt'), s, 0.2, M[1] - 0.16); el.querySelector('.flash').style.opacity = 0.4 * imp(s, R[1].ini + 0.1, 6); } }
];

// ——— poses de la abuela que se repiten ———
const POSES = `
const TURQV = W3.X.pulido(0x078474, { roughness: 0.22, metalness: 0.15, envMapIntensity: 0.6, emissive: 0x05705f, emissiveIntensity: 0.55 });
const OFRECE = { incl: 0.16, cab: [-0.04, 0, 0.05], bw: 0.35, bu: 0.0, bd: 0.17, bc: 0.17, bt: 0.42, bl: 0.35, risa: 1, abre: 0.95, cejaA: 0.55, mi: [0.21, 0.83, 0.66], md: [-0.21, 0.83, 0.66], ci: [0.8, -0.7, -0.2], cd: [-0.8, -0.7, -0.2], di: [-0.15, 0.25, 1], dd: [0.15, 0.25, 1], pi: [-1, 0, 0.1], pd: [1, 0, 0.1], fi: 0.3, fd: 0.3 };
const SUSTO = { incl: -0.05, cab: [-0.06, 0, 0], bw: 0.2, bu: 0.22, bd: 0.27, bc: 0, bt: 0.0, bl: 0.35, risa: 0, abre: 1.25, ojoG: 1.2, pup: 0.5, cejaA: 1.4, cejaT: -0.4, mi: [0.325, 1.16, 0.13], md: [-0.325, 1.16, 0.13], ci: [1, -0.4, 0], cd: [-1, -0.4, 0], di: [-0.35, 1, 0.05], dd: [0.35, 1, 0.05], pi: [-1, 0, 0], pd: [1, 0, 0], fi: 0.05, fd: 0.05 };
`;

// 0 · Gancho: 0,00 la abuela te alarga el sobre · 0,26 salta el lazo y sale disparado el billete · 0,55 le cae el sello DONACIÓN · 1,2 manos a la cabeza ·
// «la ley»: el libro gordo cae delante y ella se asoma por encima · «una donación»: DONACIÓN macizo sobre el libro.
const E0 = function (t, s, e, W, X, F) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, TB = 0.26, TS = 0.55, TC = 1.18, TL = M[1] + 0.2, TD = R[1].ini + 0.03;
  const sh = sacude(s, [[TB, 0.03], [TS, 0.1], [TC + 0.08, 0.03], [TL, 0.12], [TD, 0.13]]);
  camara(W, via(s, [[0, [0.05, 1.26, 2.5], [0, 1.02, 0]], [TB, [0.05, 1.27, 2.42], [0, 1.03, 0], 'r'], [TS, [0.02, 1.3, 2.34], [0, 1.03, 0], 'g'], [TC, [-0.06, 1.3, 2.28], [0, 1.03, 0], 'r'], [TC + 0.16, [0, 1.3, 2.12], [0, 1.07, 0], 'g'], [TL - 0.1, [0.08, 1.3, 2.05], [0, 1.08, 0], 'r'], [TL + 0.12, [0.0, 1.3, 2.62], [0, 1.02, 0], 'g'], [D + 0.3, [-0.14, 1.3, 2.4], [0, 1.02, 0], 'r']]), sh);
  F.luzSalon({ col: s < TL ? [1.5 + 3 * imp(s, TS, 7), 0, 1.0, 1.4, 0xff5a3a] : [2.4 * imp(s, TD, 4) + 0.6, 0, 0.9, 1.5, 0xff4a3a] }); X.sombra(2.6, 0, 0.8, 0); F.salon(t, { lampara: false }); X.navidad(t, 0);
  // abuela
  const tem = (a) => 0.012 * Math.sin(s * 71) * a, asoma = s > TL - 0.02, p = asoma
    ? F.guion(s, Object.assign({}, SUSTO, { y: -0.62, bw: 0.12, bu: 0.05, bd: 0.05, mi: [0.27, 0.99, 0.5], md: [-0.27, 0.99, 0.5], di: [0, 0.1, 1], dd: [0, 0.1, 1], pi: [0, -1, 0], pd: [0, -1, 0], fi: 0.75, fd: 0.75 }), [[TL + 0.2, 0.3, { y: -0.1 }, 'b'], [TL + 0.3, 0.25, { mx: -0.7, my: -0.5, pup: 0.7 }], [TL + 0.62, 0.2, { mx: 0.7 }], [TD, 0.08, { abre: 1.3, pup: 0.35, mx: 0, my: -0.7, cejaA: 1.7, y: -0.04, cab: [0.1, 0, 0] }, 'g'], [TD + 0.5, 0.3, { my: 0.05, pup: 0.6, cejaT: -0.9, cejaA: 1.0, cab: [0.02, 0, 0.1] }]])
    : F.guion(s, OFRECE, [[TB - 0.08, 0.14, { incl: 0.06, my: 0.35, cejaA: 1.1, bw: 0.24, bd: 0.2, bu: 0.06, bt: 0.2, abre: 1.1 }, 'g'], [TS - 0.02, 0.09, { abre: 0.1, cab: [0.12, 0, 0], cuello: -0.03, bw: 0.3, bu: 0.03, bd: 0.04, bt: 0.9, cejaA: -0.2, mi: [0.3, 0.78, 0.42], md: [-0.3, 0.78, 0.42] }, 'g'], [TS + 0.14, 0.16, { abre: 1.15, my: -0.75, pup: 0.7, bw: 0.1, bu: 0.06, bd: 0.07, bt: 0, cejaA: 0.9, cab: [0.16, 0, 0], cuello: 0 }], [TC - 0.1, 0.16, Object.assign({ my: 0.05, y: 0.05 }, SUSTO), 'g'], [TC + 0.1, 0.16, { y: 0 }], [TC + 0.75, 0.3, { my: -0.6, cejaA: 1.1, bw: 0.17, bu: 0.15, bd: 0.18, cab: [0.1, 0, 0.08] }]]);
  const te = s > TC ? 1 : 0; p.x = tem(te * 0.6 + imp(s, TS, 8) * 2); p.gy = 0.16 * imp(s, TC, 7) * Math.abs(Math.sin((s - TC) * 22)) - 0.02 * te; p.mono = [0.05 * Math.sin(s * 50) * te, 0.16 * Math.sin(s * 63) * (te + imp(s, TS, 7)), 0.1 * imp(s, TC, 6)]; if (s < TB) p.abre *= 1; F.abuela(p);
  // sobre: en sus manos hasta el susto; el lazo salta hacia la cámara
  const u = tramo(s, TB - 0.03, TB + 0.08), cae0 = tramo(s, TC - 0.12, TC + 0.5), es = [0, 0.86 + 0.012 * Math.sin(s * 9), 0.76]; if (s < TC + 0.5) F.sobre({ x: es[0] + 0.25 * cae0, y: es[1] - 0.12 * tramo(s, TB, TS) + 0.5 * cae0 - 2.6 * cae0 * cae0, z: es[2] - 0.08 * u, rx: -0.12 - 0.3 * u + 3 * cae0, ry: 0.05 * Math.sin(s * 7), rz: 0.03 * Math.sin(s * 11) + 2 * cae0, esc: 1.22, abre: u, lazo: s < TB - 0.03 ? 1 + 0.08 * Math.sin(s * 40) : 0, inf: 0.12 * tramo(s, 0, TB - 0.04) * (1 - u) + 0.03 });
  if (s > TB - 0.03 && s < TB + 0.5) { const a = s - TB + 0.03; X.pon(F.SOB.lazS, { x: -1.5 * a, y: 0.84 + 2.2 * a - 3 * a * a, z: 0.85 + 2.0 * a, rx: 9 * a, rz: 7 * a, esc: 0.85 }); }
  // billete
  const b = tramo(s, TB, TB + 0.17), sal = rebote(b), g = tramo(s, TS - 0.16, TS), v = tramo(s, TS + 0.12, TS + 0.36), fuera = tramo(s, TL - 0.12, TL + 0.1);
  if (b > 0 && s < TL + 0.12) { const men = suave(tramo(s, TC - 0.05, TC + 0.2)), y0 = lerp(0.95, 0.915, sal) + 0.13 * Math.sin(b * PI) + 0.15 * men, inc = -0.12 - 0.62 * suave(g) * (1 - rebote(v)), es2 = lerp(0.35, 1.36, sal) * (1 - 0.3 * men); F.billete({ x: 0.02 * Math.sin(s * 3), y: y0 - 0.06 * imp(s, TS, 10) + 0.008 * Math.sin(s * 5) - 1.6 * fuera * fuera, z: lerp(0.72, 0.98, sal) - 0.05 * imp(s, TS, 9), rx: inc, ry: 0.06 * Math.sin(s * 4) * v + (1 - sal) * 1.2, rz: -0.02 + 0.03 * Math.sin(s * 3.3) + 0.02 * Math.sin(s * 80) * imp(s, TS, 8), esc: es2, curva: 0.28 - 0.6 * imp(s, TS, 9) + 0.1 * Math.sin(s * 4), onda: 0.35 + 1.6 * imp(s, TB, 6), fase: s * 9, marca: s > TS ? 1 : 0 });
    // sello de caucho: entra por arriba, golpea y se va
    if (s > TS - 0.17 && s < TS + 0.42) { const h = s < TS ? 1.5 * (1 - g * g) : 3.4 * Math.pow(Math.max(0, s - TS - 0.07), 1.35) * 2.2, n = [0.0, Math.sin(-inc), Math.cos(inc)]; X.pon(F.sello, { x: 0.03 + 0.5 * h, y: y0 - 0.075 + n[1] * (0.03 + h), z: 0.945 + n[2] * (0.012 + h * 0.4), rx: inc, rz: -0.1 - 0.3 * h, esc: 1.32 }); } }
  F.golpe(0, s, TS, [0.02, 0.84, 0.9], 0.46); F.chispas(s, TB, [0, 0.95, 0.95], 0.8, 22); X.halo({ x: 0, y: 0.9, z: 0.6, esc: 1.6, op: 0.3 * imp(s, TB, 8), color: OROH });
  // libro de la LEY
  if (s > TL - 0.16) { const q = tramo(s, TL - 0.16, TL), w = tramo(s, TL, TL + 0.24); X.pon(F.ley, { x: 0, y: 0.545 + 1.9 * (1 - q * q) + 0.06 * Math.sin(w * PI) * (1 - w), z: 0.72, rx: -0.03 + 0.1 * (1 - q), ry: 0.04 * Math.sin(s * 2) + 0.14 * imp(s, TL, 7) * Math.sin((s - TL) * 34), rz: 0.05 * imp(s, TL, 6) * Math.sin((s - TL) * 40), esc: 1.12 }); F.humo(s, TL, [-0.4, 0.7, 0.8], 0.5, 16); F.humo(s, TL, [0.4, 0.7, 0.8], 0.5, 16); F.billete({ x: 0.17, y: 1.1 + 1.9 * (1 - q * q) + 0.06 * Math.sin(w * PI) * (1 - w), z: 0.73, rz: 1.45 + 0.05 * Math.sin(s * 3), esc: 0.6, curva: 0.2, onda: 0.4, fase: s * 5, marca: 1 }); }
  if (s > TD - 0.13) { const q = tramo(s, TD - 0.13, TD), w = tramo(s, TD, TD + 0.2), z = s < TD ? 1 + 2.2 * (1 - q * q) : 1 - 0.1 * Math.sin(w * PI) * (1 - w); X.encara(F.don, { px: 540, py: 1500, d: 1.6, ancho: 880 * z, an: 1.5, rz: -0.07 + 0.012 * Math.sin(s * 3), rx: -0.4 * (1 - q), ry: 0.05 * Math.sin(s * 2.4) }); const P = X.enPantalla(540, 1500, 1.7); F.golpe(1, s, TD, P, 0.5); }
};

// 1 · El mapa es un juego de mesa: en cada comunidad salta una abuela de cartón con su sobre · «no hay mínimo»: el mínimo se desploma hasta 0 € ·
// «declararla»: llueven formularios sobre todas · «en Madrid»: su casilla sube en turquesa con la abuela de verdad encima, 1.000 € y los papeles salen volando.
const E1 = function (t, s, e, W, X, F) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, t1 = M[0] - 0.05, tC = t1 + 0.62, t2 = M[1] - 0.05, t3 = M[3] - 0.08, tM = R[1].ini + 0.05, tL = M[5] + 0.02;
  const TB = { x: 0, y: 0.02, z: 0.45 }, sube = rebote(tramo(s, t3 + 0.05, t3 + 0.32)), hM = 2.3 * sube, tq = suave(tramo(s, t3, t3 + 0.25));
  F.luzSalon({ hemi: lerp(0.56, 0.4, tq), sol: lerp(1.0, 0.72, tq), cal: [lerp(1.0, 0.75, tq), 0.5, 2.1, 1.9, 0xffc48a], col: s > t3 ? [0.22 * tq, -0.5, 0.9, 1.0, 0x2dd4bf] : [2.0 * imp(s, tC, 4), 0, 1.2, 1.6, 0xff5a4a] }); X.sombra(2.6, 0, 0.3, 0.4); F.salon(t, { lampara: false });
  // cámara: barrido por el tablero → picado al 0 € → lluvia → zambullida a Madrid
  camara(W, via(s, [[0, [-0.75, 1.55, 2.75], [-0.2, 0.16, 0.42]], [t1 - 0.02, [-0.2, 1.75, 2.95], [0.02, 0.12, 0.42], 'r'], [t1 + 0.16, [0.05, 1.85, 3.15], [0.06, 0.2, 0.45], 'g'], [t2 - 0.05, [0.12, 1.8, 3.0], [0.06, 0.2, 0.45], 'r'], [t2 + 0.2, [0.3, 1.5, 2.75], [0.08, 0.22, 0.42]], [t3 - 0.02, [0.62, 1.32, 2.5], [0.1, 0.2, 0.4], 'r'], [t3 + 0.26, [0.3, 1.16, 2.2], [0.07, 0.74, 0.2], 'g'], [tM, [0.16, 1.14, 2.12], [0.06, 0.75, 0.2], 'r'], [D + 0.3, [-0.14, 1.14, 2.02], [0.06, 0.76, 0.2], 'r']]), sacude(s, [[0.05, 0.03], [tC, 0.07], [t2 + 0.5, 0.03], [t3 + 0.1, 0.04], [tM, 0.05]]));
  const i0 = (k) => F.tablero.K.indexOf(k), papel = []; F.tablero.K.forEach((k, i) => { if (k === 'mad') return; const q = t2 + 0.08 + 0.07 * ((i * 7) % 15); if (s > q) papel.push({ k, u: tramo(s, q, q + 0.42), i }); });
  for (let i = 0; i < 10; i++) { const q = t3 + 0.35 + 0.16 * i, u = tramo(s, q, q + 0.34); if (s > q && s < q + 1.0) papel.push({ k: 'mad', u: 0.45 + 0.27 * u, i: i + 20, dx: 0.12 * Math.sin(i * 2.4), dz: -0.04, fuera: suave(tramo(s, q + 0.3, q + 0.85)) }); }
  F.tablero.pone({ ...TB, sale: (k, i) => (k === 'mad' && s > t3 + 0.02 ? 0.0001 : rebote(tramo(s, 0.02 + 0.045 * ((i * 5) % 16), 0.02 + 0.045 * ((i * 5) % 16) + 0.2))), bota: (k, i) => { const q = t2 + 0.08 + 0.07 * ((i * 7) % 15) + 0.4; return 0.05 * Math.abs(Math.sin(s * 7 + i)) * (s < t1 ? 1 : 0.25) + 0.12 * imp(s, tC, 5) * Math.abs(Math.sin((s - tC) * 13)) + (k !== 'mad' ? 0.06 * imp(s, q, 7) * Math.abs(Math.sin((s - q) * 16)) : 0); }, gira: (k, i) => 0.09 * Math.sin(s * 8 + i * 1.7) + (k !== 'mad' ? 0.35 * imp(s, t2 + 0.48 + 0.07 * ((i * 7) % 15), 5) * Math.sin((s - t2) * 26 + i) : 0), cam: 0.1, tumba: -0.12, cae: (k, i) => { const q = t3 + 0.12 + 0.03 * ((i * 5) % 16), u = tramo(s, q, q + 0.26); return k === 'mad' ? 0 : 1.36 * (u * u) - 0.16 * Math.sin(tramo(s, q + 0.26, q + 0.46) * PI) * (u >= 1 ? 1 : 0); },
    col: (k) => k === 'mad' ? [s > t3 ? 0x2dd4bf : 0xe2c08c, 0.5 * tq] : [s > tC ? 0xd96a5a : [0xe2c08c, 0xd6ad74, 0xedd0a0][i0(k) % 3 < 0 ? 0 : i0(k) % 3], s > tC ? 0.12 + 0.5 * imp(s, tC, 4) : 0], alza: (k) => (k === 'mad' ? hM : 0), papeles: papel });
  // el mínimo se desploma: 500 → 50 → 5 → 0 €
  if (s > t1 - 0.02 && s < t2 + 0.12) { const q = 1 - tramo(s, t2 - 0.02, t2 + 0.12), P = ['500 €', '50 €', '5 €'], u = (s - t1) / 0.2, i = Math.floor(u); if (i < 3) { const v = u - i; X.cifra('min' + i, P[i], { px: 540, py: lerp(1130, 1330, v * v), d: 1.7, alto: 250 * (i ? 1 : rebote(tramo(s, t1 - 0.02, t1 + 0.12))) * (1 - 0.35 * v * v), max: 880, rx: 0.6 * v * v, mat: X.ORO }); } X.cae('cero', '0 €', s, tC, { px: 540, py: 1270 + 500 * (1 - q), d: 1.6, alto: 370 * q, max: 900, rz: -0.05, mat: X.ROJO3 }); F.golpe(0, s, tC, X.enPantalla(540, 1270, 1.8), 0.42); }
  // Madrid: la abuela de verdad, bailando
  if (s > t3 + 0.02) { const P = F.tablero.sitio('mad', hM), b = s * 11, br = suave(tramo(s, tM - 0.1, tM + 0.1)), ar = rebote(tramo(s, tL - 0.04, tL + 0.16)); F.abuela({ x: P[0], y: P[1] + 0.03 * Math.abs(Math.sin(b)) * (0.5 + br), z: P[2], esc: 0.36, ry: 0.1 + 0.25 * Math.sin(b * 0.5), lado: 0.1 * Math.sin(b), cab: [0, 0, -0.12 * Math.sin(b)], bw: 0.34, bd: 0.15, bt: 0.45, bl: 0.3, bc: 0.17, risa: 1, abre: s > tL && s < tL + 0.8 ? 0.04 : 0.95, cejaA: 0.6, mono: [0, 0.12 * Math.sin(b), 0], mi: mezcla([0.42, 0.75, 0.3], [0.42, 1.42 + 0.06 * Math.sin(b), 0.15], Math.max(br * 0.6, ar)), md: mezcla([-0.42, 0.75, 0.3], [-0.42, 1.42 - 0.06 * Math.sin(b), 0.15], Math.max(br * 0.6, ar)), di: [0.2, 1, 0.1], dd: [-0.2, 1, 0.1], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.05, fd: 0.05, ti: [0.12, 0.06 * Math.max(0, Math.sin(b)), 0.06, 0], td: [-0.12, 0.06 * Math.max(0, -Math.sin(b)), 0.06, 0] });
    X.onda(0, s, t3 + 0.12, P[0], P[1] + 0.02, P[2], 0.5, 0x7ff0dc); X.halo({ x: P[0], y: P[1] + 0.3, z: P[2] - 0.3, esc: 1.5, op: 0.35 * tq + 0.4 * imp(s, tM, 5), color: TURQH }); F.confeti(s, tL, [P[0], P[1] + 0.2, P[2]], 0.42, 90, 1.6); }
  X.cae('mil', '1.000 €', s, tM, { px: 540, py: 1225, d: 1.3, alto: 250, max: 900, rz: -0.03, mat: TURQV });
};

// 2 · El gag: el inspector olisquea el sobre → la abuela se quita LA ZAPATILLA (destello) → cara de pánico → ¡ZAS! → sale por patas → zapatilla voladora →
// el sombrero del inspector acaba en el moño de ella, que recoge la zapatilla al vuelo, la sopla como un revólver y guiña un ojo (el final cae en el hueco sin voz de la 3).
const E2 = function (t, s, e, W, X, F) {
  const M = ESC[2].seg[0].marcas, tG = M[1] - 0.08, tZ = tG + 0.3, tI = tG + 0.82, tH = M[2] + 0.03, tR = tH + 0.2, tD = tH + 0.52, tT = tH + 0.92, tP = tT + 0.26, tL = tP + 0.58, tB = tL + 0.2, tS = tL + 0.44, tW = tS + 0.44;
  const A = s < tG, B = !A && s < tI, C = !A && !B && s < tH - 0.1, D_ = !A && !B && !C && s < tL - 0.12, H = s >= tL - 0.12;
  F.luzSalon(B ? { hemi: 0.3, sol: 0.55, contra: 1.5, cal: [0.9, 0.6, 0.6, 1.7, 0xffc48a] } : C ? { cal: [1.6, -0.6, 0.9, 1.6, 0xff6a4a] } : {}); F.salon(t, { tiembla: 0.02 * imp(s, tH, 5) + 0.012 * imp(s, tP, 5) });
  const BASE = { mi: [0.3, 0.8, 0.42], ci: [1, -0.5, -0.3], di: [-0.5, 0.2, 1], fi: 0.75 };
  if (A) {   // ——— olisquea
    camara(W, via(s, [[0, [0.16, 0.92, 3.55], [0.12, 1.02, 0]], [tG, [0.14, 0.9, 3.05], [0.1, 1.04, 0], 'r']])); X.sombra(3, 0, 0.8, 0);
    const olf = Math.pow(Math.max(0, Math.sin(s * 21)), 2), va = 0.05 * Math.sin(s * 7);
    F.abuela(F.guion(s, Object.assign({ x: -0.42, z: 0, ry: 0.22, abre: 0.62, bc: -0.03, bw: 0.17, mx: 0.05, mi: [0.44, 0.86, 0.4], md: [0.1, 0.84, 0.5], ci: [1, -0.6, -0.2], cd: [-0.7, -0.8, 0], di: [-0.3, 0.3, 1], dd: [0.6, 0.3, 0.8], fi: 0.4, fd: 0.4, pi: [-1, 0, 0], pd: [1, 0, 0] }), [[0.3, 0.12, { mx: 0.95, cejaT: 0.3 }], [0.55, 0.14, { cejaT: 1.0, cejaA: -0.35, enf: 0.7, bc: -0.12, cab: [0.03, 0.18, 0] }]]));
    F.sobre({ x: 0.0, y: 0.93, z: 0.44, ry: 0.35, rx: -0.12, rz: 0.03 * Math.sin(s * 5), esc: 0.95 });
    F.conLupa({ x: 0.86, z: -0.05, esc: 0.92, ry: -0.86, incl: 0.8 + 0.04 * va, cab: [-0.42 + 0.07 * olf, 0.1 + va, 0.06], gorroX: -0.4, gorro: 0.05 * olf, gB: 1.75, gA: 0.95, abre: 0.98, my: -0.55, mx: 0.1, cejaA: 0.35, cejaT: -0.3, bw: 0.12, bc: 0.06, olf: 1.6 * olf, bigY: olf, big: 0.1 * Math.sin(s * 21), md: [-0.18, 0.92, -0.32], cd: [-1, 0.2, -0.6], fd: 0.8 }, {}, { esc: 1.0, d: 0.16, dir: [-0.33, 0.8, 0.5] });
  } else if (B) {   // ——— la zapatilla
    const z = tramo(s, tZ, tZ + 0.16), al = rebote(z), br = imp(s, tG + 0.1, 7) + 1.1 * imp(s, tZ + 0.14, 5);
    camara(W, via(s, [[tG, [0.1, 0.96, 2.2], [0.1, 1.12, 0]], [tG + 0.16, [0.08, 0.98, 1.96], [0.1, 1.13, 0], 'g'], [tZ, [0.06, 0.98, 1.9], [0.08, 1.14, 0], 'r'], [tZ + 0.2, [0.0, 0.86, 2.16], [0.0, 1.13, 0], 'g'], [tI, [0.0, 0.85, 2.0], [0.0, 1.14, 0], 'r']])); X.sombra(2.4, 0, 0.9, 0);
    F.abuela(Object.assign({}, BASE, { x: lerp(0.08, 0.15, al), abre: 0.62, enf: 1, cejaT: 1.25, cejaA: -0.55, bw: 0.19, bc: -0.13, cab: [0.12, 0.0, 0.02 * Math.sin(s * 60)], brillo: Math.min(0.95, br), mono: [0, 0.02 * Math.sin(s * 70), 0.12 * tramo(s, tG, tG + 0.12)], md: mezcla([-0.3, 0.2, 0.6], [-0.32, 0.68, 0.72], al), cd: [-1, -0.7, 0], dd: [0, 1, 0.25], pd: [0, 0, 1], fd: 0.9 }), { sin: 'd' });
    F.sobre({ x: 0.33, y: 0.86, z: 0.55, ry: -0.3, rz: -0.12, esc: 0.8 });
    if (z > 0) { const P = F.punto(F.ABU, 'md'); F.zapaEn(P, -1.5 + 0.03 * Math.sin(s * 26), PI + 0.22, 0.1, 1.5); const g = imp(s, tZ + 0.14, 5) * (s > tZ + 0.14 ? 1 : 0); X.halo({ x: P[0] - 0.06, y: P[1] + 0.36, z: P[2] + 0.14, esc: 0.3 + 0.8 * g, op: g, color: 0xfff6d8 }); X.halo({ x: P[0], y: P[1] + 0.2, z: P[2] - 0.3, esc: 1.2, op: 0.4 * z, color: OROH }); F.chispas(s, tZ + 0.12, [P[0], P[1] + 0.2, P[2] + 0.05], 0.55, 14); }
  } else if (C) {   // ——— el pánico
    const u = tramo(s, tI + 0.04, tI + 0.14), k = rebote(u), v = 0.014 * Math.sin(s * 95);
    camara(W, via(s, [[tI, [0.02, 1.55, 1.8], [0.0, 1.58, 0]], [tI + 0.12, [0, 1.55, 1.58], [0, 1.61, 0], 'g'], [tH, [0, 1.55, 1.48], [0, 1.61, 0], 'r']]), sacude(s, [[tI + 0.05, 0.03]])); X.sombra(2.6, 0, 1.2, 0);
    F.inspector({ x: v, y: -0.1, ojoG: 1 + 0.62 * k, pup: 1 - 0.68 * k, abre: 1.2, cejaA: 0.2 + 0.9 * k, cejaT: -0.9, bw: 0.12 + 0.13 * k, bu: 0.05 + 0.02 * k, bd: 0.05 + 0.24 * k, bc: 0, bt: 0.28, bl: 0.3, gorro: 0.42 * k + 0.05 * Math.sin(s * 70) * u, gorroZ: 0.1 * Math.sin(s * 40) * u, bigY: 1.4 * k, big: 0.09 * Math.sin(s * 90) * u, my: 0.25, mi: [0.27, 1.36, 0.3], md: [-0.27, 1.36, 0.3], ci: [1, -0.8, 0], cd: [-1, -0.8, 0], di: [0.2, 1, 0.1], dd: [-0.2, 1, 0.1], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.02, fd: 0.02 });
  } else if (D_) {   // ——— ¡ZAS!, piernas de rueda y zapatilla voladora
    const g = tramo(s, tH - 0.1, tH), hu = tramo(s, tD, tD + 0.42), corre = tramo(s, tR - 0.04, tR + 0.06), sal = imp(s, tH, 7) * (s > tH ? 1 : 0), px = 0.62 + 0.1 * tramo(s, tH, tH + 0.1) - 0.12 * Math.sin(tramo(s, tR, tD) * PI) + 4.2 * hu * hu, py = 0.26 * Math.sin(tramo(s, tH, tR + 0.04) * PI);
    camara(W, via(s, [[tH - 0.1, [0.16, 1.1, 4.5], [0.16, 1.1, 0]], [tH, [0.18, 1.08, 4.2], [0.18, 1.1, 0], 'g'], [tD, [0.3, 1.1, 4.4], [0.32, 1.12, 0], 'r'], [tT, [0.42, 1.16, 4.3], [0.36, 1.12, 0]], [tL, [0.3, 1.16, 4.0], [0.28, 1.14, 0], 'r']]), sacude(s, [[tH, 0.11], [tP, 0.07]])); X.sombra(3.4, 0.2, 0.8, 0);
    if (hu < 1) F.inspector({ x: px, y: py, z: 0.05, esc: 0.92, ry: 1.18, incl: -0.32 * sal + 0.34 * corre, ojoG: 1.5, pup: 0.4, abre: 1.2, cejaA: 1.1, cejaT: -0.9, bw: 0.22, bu: 0.06, bd: 0.2, bt: 0.3, gorro: 0.5 * sal + 0.12 * corre * Math.abs(Math.sin(s * 34)), gorroX: -0.3 * sal, mi: mezcla([0.4, 1.75, 0.2], [0.26, 1.2 + 0.18 * Math.sin(s * 40), 0.52], corre), md: mezcla([-0.4, 1.75, 0.2], [-0.26, 1.2 - 0.18 * Math.sin(s * 40), 0.52], corre), ci: [1, -0.3, 0], cd: [-1, -0.3, 0], di: [0.2, 1, 0.3], dd: [-0.2, 1, 0.3], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.1, fd: 0.1, ti: [0.2, 0.3, 0.2, -0.6], td: [-0.2, 0.22, -0.2, 0.7] }, { corre, fase: s * 46 });
    for (let i = 0; i < 6; i++) F.humo(s, tR + i * 0.055, [px - 0.12 - 0.3 * hu, 0.06, 0.12, 1], 0.42, 8, [-1.1, 0.35], 0.5); if (hu > 0) for (let i = 0; i < 4; i++) F.humo(s, tD + i * 0.06, [0.7 + 0.35 * i, 0.08, 0.1, 1], 0.5, 9, [-0.5, 0.3], 0.55);
    const pasos = tramo(s, tD, tT - 0.12), ax = lerp(-0.42, 0.02, suave(pasos)), sw = s < tT - 0.14 ? rebote(g) : 0, arma = suave(tramo(s, tT - 0.24, tT - 0.06)), tira = sale(tramo(s, tT - 0.04, tT + 0.1)), enM = s < tT, Z = Math.sin(s * 42) * (pasos > 0 && pasos < 1 ? 1 : 0);
    let md = mezcla([-0.34, 1.5, -0.12], [0.02, 0.98, 0.66], sw); md = mezcla(md, [-0.4, 1.46, 0.12], suave(tramo(s, tH + 0.2, tD))); md = mezcla(md, [-0.46, 1.4, -0.25], arma); md = mezcla(md, [0.16, 0.92, 0.7], tira);
    F.abuela(Object.assign({}, BASE, { x: ax, y: 0.05 * Math.abs(Z), z: 0.1, ry: lerp(0.85, 0.62, pasos), incl: 0.1 + 0.24 * sw * imp(s, tH, 3) - 0.12 * arma + 0.3 * tira, lado: 0.05 * Z, abre: 0.72, enf: 1, cejaT: 1.2, cejaA: -0.4, bw: 0.27, bu: 0.03, bd: 0.16, bc: -0.06, bt: 0.55, md, cd: [-1, -0.2, -0.3], dd: enM ? mezcla([-0.1, 1, 0.1], [0.3, 0.1, 1], Math.max(sw * imp(s, tH + 0.1, 8), 0)) : [0.1, 0.2, 1], pd: [1, 0, 0], fd: enM ? 1 : 0.1, ti: [0.12, 0.09 * Math.max(0, Z), 0.06 + 0.12 * Z, 0], td: [-0.12, 0.09 * Math.max(0, -Z), 0.06 - 0.12 * Z, 0], mono: [0, 0.12 * Z, 0] }), { sin: 'd' });
    const S = F.punto(F.ABU, 'mi'); F.sobre({ x: S[0] + 0.02, y: S[1] + 0.03, z: S[2] + 0.07, ry: 0.5, rz: 0.15, esc: 0.62 });
    if (enM) { const P = F.punto(F.ABU, 'md'), gol = Math.max(sw * (1 - tramo(s, tH + 0.2, tD)), 0); F.zapaEn(P, lerp(-1.75, -0.1, gol) - 0.5 * arma, lerp(1.3, 1.15, gol), 0, 1.4); }
    else if (s < tP) { const u = tramo(s, tT, tP), P0 = [0.45, 1.2, 0.5]; F.zapaEn([lerp(P0[0], 1.3, u), P0[1] + 0.15 * Math.sin(u * PI) + 0.1 * u, lerp(P0[2], 0.2, u)], s * 38, 1.2, 0, 1.4, 0); }
    const PZ = [0.4, 0.86, 0.46]; F.golpe(0, s, tH, PZ, 0.42); if (s > tH && s < tH + 0.66) { const g2 = rebote(tramo(s, tH, tH + 0.14)) * (1 - tramo(s, tH + 0.54, tH + 0.66)); X.cifra('zas', '¡ZAS!', { px: 560 + 14 * imp(s, tH, 7) * Math.sin(s * 90), py: 1400 - 60 * tramo(s, tH, tH + 0.6), d: 2.6, alto: 300 * g2, max: 960 * g2, rz: 0.1, ry: -0.15 + 0.3 * tramo(s, tH, tH + 0.6), mat: X.ORO }); }
    if (s >= tP) { F.golpe(1, s, tP, X.enPantalla(1040, 700, 3.4), 0.5); const u = tramo(s, tP + 0.04, tL), q = [lerp(1.35, 0.1, u), 1.3 + 0.62 * Math.sin(u * PI) + 0.45 * u, lerp(0.3, 0.12, u)]; X.pon(F.INS.suelto, { x: q[0], y: q[1], z: q[2], rx: 0.4, rz: 9 * (1 - u) }); }
  } else {   // ——— remate: sombrero al moño, zapatilla al vuelo, soplido y guiño
    const po = tramo(s, tL - 0.12, tL), w = tramo(s, tL, tL + 0.22), cog = tramo(s, tB - 0.22, tB), sopla = tramo(s, tS - 0.12, tS), gui = tramo(s, tW - 0.08, tW);
    camara(W, via(s, [[tL - 0.12, [0.0, 1.22, 2.62], [0.0, 1.2, 0]], [tB, [0, 1.2, 2.5], [0, 1.19, 0], 'r'], [tS, [0.02, 1.2, 2.34], [0.0, 1.19, 0]], [tW + 0.6, [0.03, 1.2, 2.16], [0.0, 1.2, 0], 'r']]), sacude(s, [[tL, 0.03], [tB, 0.03]])); X.sombra(2.6, 0, 0.9, 0);
    const p = F.guion(s, Object.assign({}, BASE, { mi: [0.3, 0.72, 0.4], abre: 1.0, my: 0.9, bw: 0.1, bu: 0.04, bd: 0.05, bc: 0, cejaA: 0.9, aplasta: 1, md: [-0.5, 0.95, 0.35], cd: [-1, -0.6, 0], dd: [-0.3, 1, 0.3], pd: [0.6, 0, 1], fd: 0.05 }), [[tB - 0.16, 0.12, { mx: -0.9, my: 0.2, md: [-0.44, 1.08, 0.46], fd: 0.2 }], [tB, 0.08, { fd: 1, bw: 0.24, bu: 0, bd: 0, bc: 0.12, cejaA: 0.3, abre: 0.8 }], [tB + 0.06, 0.18, { md: [-0.35, 0.8, 0.56], dd: [0.15, 1, 0.1], mx: -0.45, my: -0.1, cab: [0.1, -0.32, -0.04] }], [tS - 0.12, 0.12, { bw: 0.075, bu: 0.045, bd: 0.045, bc: 0, lab: 1.6, abre: 0.35, cejaA: 0.7 }], [tS + 0.26, 0.14, { bw: 0.33, bc: 0.17, bd: 0.13, bt: 0.8, lab: 1, abre: 0.95, risa: 1, cab: [0.0, 0.06, 0.1], mx: 0, my: 0, cejaA: 0.5, md: [-0.4, 0.86, 0.5] }], [tW - 0.08, 0.09, { guina: 1, cab: [0.02, 0.08, 0.17], bw: 0.36 }]]);
    p.aplasta = 1 - 0.09 * Math.sin(w * PI) * (1 - w); p.y = 0; F.abuela(p, { sin: 'd' });
    F.ABU.hg.updateMatrixWorld(true); const hs = F.ABU.hg.localToWorld(new W.T.Vector3(0, 1.22, -0.12)), ca = 1 - po, so = F.INS.suelto; X.pon(so, { x: hs.x + 0.1 * ca, y: hs.y + 0.7 * ca * ca + 0.05 * Math.sin(w * PI) * (1 - w), z: hs.z, rx: p.cab[0] - 0.05, rz: p.cab[2] + 0.16 + 2.4 * ca + 0.12 * Math.sin(w * 12) * (1 - w), ry: p.cab[1], esc: 1.12 });
    const S = F.punto(F.ABU, 'mi'); F.sobre({ x: S[0] - 0.05, y: S[1] + 0.05, z: S[2] + 0.08, ry: -0.2, rz: -0.12, esc: 0.72 });
    const P = F.punto(F.ABU, 'md'); if (s < tB) { const u = cog; if (u > 0) F.zapaEn([lerp(-1.3, P[0], u), lerp(1.5, P[1], u) + 0.25 * Math.sin(u * PI), lerp(0.9, P[2], u)], -1.4 - (1 - u) * 14, PI + 0.5, 0, 1.45); } else F.zapaEn(P, -1.42, PI + 0.55 - 0.35 * sopla, -0.05, 1.45);
    F.chispas(s, tB, P, 0.4, 10); const pu = [P[0] + 0.03, P[1] + 0.42, P[2] + 0.02]; if (s > tS) F.humo(s, tS, pu, 0.3, 12, [-0.35, 0.35], 0.6); if (gui > 0) { const o = F.ABU.hg.localToWorld(new W.T.Vector3(0.3, -0.42, 1.12)); F.chispas(s, tW, [o.x, o.y, o.z], 0.3, 7); X.halo({ x: o.x, y: o.y, z: o.z, esc: 0.24 + 0.2 * imp(s, tW, 6), op: 0.7 * imp(s, tW, 6), color: 0xfff6d8 }); }
  }
};

// 3 · (hueco: acaba el gag) → el sobre se hincha a tirones entre las manos de la abuela → revienta: llaves de un piso, un coche y una transferencia.
const E3 = function (t, s, e, W, X, F) {
  const g = e.pausa ? e.pausa.voz - 0.14 : 0; if (s < g) return E2(t, s + (e.ini - ESC[2].ini), e, W, X, F);
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, tG = R[0].ini, tB = M[1] - 0.02, tP = R[1].ini, tC = R[2].ini, tT = R[3].ini + 0.06;
  F.luzSalon({ col: [1.2 + 2.5 * imp(s, tB, 4), 0, 1.5, 1.6, 0xffc870] }); X.sombra(3.2, 0, 0.8, 0.2); F.salon(t, { lampara: false, tiembla: 0.02 * imp(s, tB, 4) });
  if (s < tB) {   // ——— se hincha
    const J = [g + 0.12, M[0], tG - 0.12, tG + 0.12], u = J.reduce((a, q) => a + rebote(tramo(s, q, q + 0.2)), 0) / J.length, inf = Math.min(1.05, u), tem = 0.022 * tramo(s, tG + 0.2, tB) * Math.sin(s * 95), es = lerp(1.0, 2.35, inf);
    camara(W, via(s, [[g, [0.1, 1.2, 2.7], [0, 0.98, 0]], [tG, [0.06, 1.16, 3.0], [0, 0.98, 0], 'r'], [tB, [0.0, 1.14, 2.75], [0, 0.98, 0], 'r']]), sacude(s, [[tG, 0.05]]));
    const ab = 0.17 * es * (1 - 0.12 * inf); F.abuela({ x: tem, y: 0.1 * inf + 0.4 * tem, z: -0.05, incl: 0.05 - 0.12 * inf, cab: [-0.08 + 0.06 * inf, 0, 0.04 + 2 * tem], abre: 0.9 + 0.35 * inf, ojoG: 1 + 0.2 * inf, pup: 1 - 0.35 * inf, my: -0.35, cejaA: 0.3 + inf, cejaT: -0.3 * inf, bw: lerp(0.24, 0.16, inf), bc: 0.1 * (1 - inf), bu: 0.12 * inf, bd: 0.02 + 0.2 * inf, bl: 0.35, mi: [ab + 0.02, 0.86 + 0.04 * inf, 0.5 + 0.06 * inf], md: [-ab - 0.02, 0.86 + 0.04 * inf, 0.5 + 0.06 * inf], ci: [1, -0.5, -0.2], cd: [-1, -0.5, -0.2], di: [-0.35, 0.2, 1], dd: [0.35, 0.2, 1], pi: [-1, 0, 0.1], pd: [1, 0, 0.1], fi: 0.15, fd: 0.15, mono: [0, 6 * tem, 0.1 * inf] });
    F.sobre({ x: tem * 1.6, y: 0.82 - 0.04 * inf, z: 0.62 + 0.1 * inf, rz: tem * 1.5, ry: 0.04 * Math.sin(s * 6), esc: es * (1 + 0.05 * Math.max(...J.map(q => imp(s, q, 9)))), inf });
  } else {   // ——— revienta
    const p = tramo(s, tB, tB + 0.2), feliz = suave(tramo(s, tB + 0.35, tB + 0.7)); camara(W, via(s, [[tB, [0.0, 1.14, 3.0], [0, 1.0, 0]], [tB + 0.16, [0.0, 1.2, 4.1], [0, 0.96, 0], 'g'], [tC - 0.06, [0.12, 1.2, 3.9], [0.02, 0.96, 0], 'r'], [tC + 0.25, [0.3, 1.2, 4.05], [0.06, 0.94, 0]], [D + 0.3, [0.16, 1.18, 3.75], [0.04, 0.96, 0], 'r']]), sacude(s, [[tB, 0.16], [tP, 0.07], [tC, 0.06], [tT, 0.09]]));
    F.golpe(1, s, tB, [0, 0.95, 0.6], 1.05); F.billetes(s, tB, [0, 0.8, 0.4], 1.0, 34, 3.6); F.confeti(s, tB, [0, 0.8, 0.4], 1.1, 130, 3.2); F.humo(s, tB, [0, 0.8, 0.5], 1.5, 26, null, 0.7);
    F.abuela(F.guion(s, { x: 0.06, y: 0, z: -0.25, abre: 1.25, ojoG: 1.2, pup: 0.45, cejaA: 1.4, bw: 0.18, bu: 0.18, bd: 0.24, bl: 0.35, gr: 0.24, mi: [0.5, 1.2, 0.3], md: [-0.5, 1.2, 0.3], di: [0.3, 1, 0.2], dd: [-0.3, 1, 0.2], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0, mono: [0, 0.3 * Math.sin(s * 30) * imp(s, tB, 3), 0], incl: -0.14 }, [[tB + 0.3, 0.25, { incl: 0, bw: 0.34, bu: 0.02, bd: 0.18, bc: 0.16, bt: 0.4, risa: 1, ojoG: 1, pup: 1, abre: 0.95, cejaA: 0.7, mi: [0.44, 1.3, 0.25], md: [-0.44, 1.3, 0.25] }], [tC - 0.05, 0.14, { mx: 0.8, my: -0.3, cab: [0.05, 0.3, 0.05] }], [tT - 0.05, 0.14, { mx: -0.6, my: -0.4, cab: [0.1, -0.22, -0.06], abre: 1.15, cejaA: 1.1 }]]));
    // llaves de un piso
    if (s > tP - 0.2) { const q = tramo(s, tP - 0.2, tP), w = s - tP, z = suave(tramo(s, tT - 0.3, tT)); X.pon(F.llave, { x: lerp(-0.02, -0.4, suave(tramo(s, tC - 0.12, tC + 0.12))), y: lerp(0.98, 1.42, suave(tramo(s, tC - 0.12, tC + 0.12))) + 2.0 * (1 - q * q) + 0.02 * Math.sin(s * 5), z: 0.75, ry: 0.4 * Math.sin(s * 3) + 6 * (1 - q), rz: -0.45 + 0.5 * imp(s, tP, 4) * Math.sin(w * 17), esc: lerp(1.55, 0.95, suave(tramo(s, tC - 0.12, tC + 0.12))) }); F.golpe(0, s, tP, [0, 1.05, 0.6], 0.5); }
    // un coche con su lazo
    if (s > tC - 0.3) { const q = sale(tramo(s, tC - 0.3, tC + 0.12)), fr = imp(s, tC + 0.1, 6) * (s > tC + 0.1 ? 1 : 0); F.coche({ x: lerp(2.4, 0.5, q), y: 0, z: 0.75, ry: -2.45 + 0.35 * (1 - q), esc: 0.98, rueda: -8 * q, cabecea: 0.09 * fr * Math.sin((s - tC) * 30) }); for (let i = 0; i < 4; i++) F.humo(s, tC - 0.18 + i * 0.06, [lerp(2.2, 0.9, i / 3), 0.06, 0.75, 1], 0.4, 8, [0.5, 0.2], 0.5); }
    // una transferencia
    if (s > tT - 0.16) { const q = tramo(s, tT - 0.16, tT), w = tramo(s, tT, tT + 0.22), P = X.enPantalla(292, 1262, 2.25); F.tel({ x: P[0], y: P[1] + 1.6 * (1 - q * q) + 0.05 * Math.sin(w * PI) * (1 - w), z: P[2], ry: 0.22 + 0.04 * Math.sin(s * 3), rz: 0.07 + 0.05 * imp(s, tT, 6) * Math.sin((s - tT) * 40), rx: -0.05, esc: 0.66, clave: 'trf', pinta: (x, w_, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0b5f58'); gr.addColorStop(1, '#0a2f3d'); x.fillStyle = gr; x.fillRect(0, 0, w_, h); x.fillStyle = '#5eead4'; x.beginPath(); x.arc(w_ / 2, 330, 120, 0, 7); x.fill(); x.strokeStyle = '#083b38'; x.lineWidth = 34; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(w_ / 2 - 54, 334); x.lineTo(w_ / 2 - 12, 378); x.lineTo(w_ / 2 + 60, 290); x.stroke(); X.centra(x); x.fillStyle = '#ffffff'; X.letra(x, 'TRANSFERENCIA', '900', 100, 540, X.IND); x.fillText('TRANSFERENCIA', w_ / 2, 560); x.fillStyle = '#ffcf5a'; X.letra(x, '30.000 €', '900', 150, 530, X.IND); x.fillText('30.000 €', w_ / 2, 730); x.fillStyle = '#c9f7ef'; X.letra(x, 'De: tu abuela', '700', 62, 520, X.IND); x.fillText('De: tu abuela', w_ / 2, 880); } }); F.golpe(2, s, tT, P, 0.42); }
  }
};

// 4 · «si te pillan»: de puntillas con el saco-sobre hasta que se enciende el foco · impuesto + multa hunden la balanza · declarado pesa una miga ·
// las nueve comunidades se encienden · abuelos, padres e hijos · «−99 %» aplasta el impuesto.
const E4 = function (t, s, e, W, X, F) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, tF = M[0] + 0.02, tB = M[1] - 0.06, tI = R[0].ini, tU = R[1].ini, tD = M[3] - 0.04, tN = R[2].ini + 0.02, tC = M[5] - 0.06, tA = M[6] - 0.06, tV = M[9] - 0.06, t9 = R[4].ini + 0.05;
  if (s < tB) {   // ——— pillada
    const on = s > tF ? 1 : 0, fl = on * (s < tF + 0.1 ? 0.5 + 0.5 * Math.sin((s - tF) * 120) : 1), an = Math.min(s, tF), pa = Math.sin(an * 12), x0 = lerp(-0.16, 0.1, an / tF) - 0.32 * rebote(tramo(s, tF + 0.04, tF + 0.24));
    camara(W, via(s, [[0, [0.05, 1.12, 3.9], [-0.05, 0.92, 0]], [tF, [0.05, 1.12, 3.65], [-0.02, 0.92, 0], 'r'], [tF + 0.14, [0.06, 1.14, 3.2], [0.06, 0.98, 0], 'g'], [tB, [0.06, 1.14, 2.95], [0.07, 1.02, 0], 'r']]), sacude(s, [[tF, 0.06]]));
    X.luz({ hemi: 0.2 + 0.2 * fl, sol: 0.16 + 0.34 * fl, solC: on ? 0xfff1e0 : 0x8fb0ff, contra: 1.0, fondo: 0x05070f, suelo: 0x0c1020, cal: [0.3 * fl, 0.4, 1.6, 2.2, 0xffe2b0], foco: [2.6 * fl, 0.0, 0.1, 0xfff0cc] }); X.sombra(3, 0, 0.8, 0); F.salon(t, { lampara: false });
    const G = rebote(tramo(s, tF + 0.02, tF + 0.16)); F.abuela(Object.assign({ x: x0, y: 0.04 * Math.abs(pa) * (1 - on) + 0.09 * Math.sin(tramo(s, tF, tF + 0.2) * PI), z: 0, incl: 0.2 * (1 - G), lado: 0.05 * pa * (1 - on), ti: [0.12, 0.1 * Math.max(0, pa) * (1 - on), 0.1 + 0.12 * pa, 0.3 * (1 - on)], td: [-0.12, 0.1 * Math.max(0, -pa) * (1 - on), 0.1 - 0.12 * pa, 0.3 * (1 - on)], ci: [1, -0.6, 0], cd: [-1, -0.4, -0.3], fi: 0.85, fd: 0.85 },
      on ? { ry: lerp(0.95, 0.2, G), abre: 1.25, ojoG: 1.25, pup: 0.4, mx: s > tF + 0.4 ? 0.9 : 0, cejaA: 1.5, cejaT: -0.5, bw: 0.26, bu: 0.0, bd: 0.12, bc: -0.02, bt: 0.95, cab: [0, 0.12 * tramo(s, tF + 0.38, tF + 0.46), 0.025 * Math.sin(s * 80)], mi: [0.3, 0.98, 0.25], md: [-0.3, 1.0, 0.05], di: [-0.3, 1, 0], dd: [0.4, 1, -0.4] } : { ry: 0.95, abre: 0.75, mx: 0.9 * Math.sign(Math.sin(s * 9)), enf: 0.2, cejaT: 0.4, cejaA: 0.2, bw: 0.1, bu: 0.02, bd: 0.02, bc: 0.03, cab: [0.06, 0.2 * Math.sin(s * 9), 0], mi: [0.3, 0.98, 0.25], md: [-0.26, 1.0, 0.1], di: [-0.3, 1, 0], dd: [0.4, 1, -0.4] }));
    F.sobre({ x: x0 - 0.42 + 0.1 * G, y: 1.0 + 0.02 * pa + 0.06 * Math.sin(tramo(s, tF, tF + 0.25) * PI), z: -0.24, ry: 0.35, rz: 0.36 + 0.04 * pa, esc: 2.2, inf: 0.9, lazo: 1 });
    if (s > tF + 0.1) { const q = rebote(tramo(s, tF + 0.1, tF + 0.3)); F.conLupa({ x: 1.5 - 1.0 * q, z: 0.3, esc: 0.84, ry: -0.42, incl: 0.1, lado: 0.1, cab: [0.02, 0.1, 0.06], gB: 1.8, gA: 0.95, abre: 0.95, cejaT: 0.7, cejaA: 0.3, bw: 0.17, bc: 0.13, md: [-0.2, 0.62, 0.42], fd: 0.2, gorroX: -0.3 }, { tirita: true, sinSombrero: true }, { esc: 1.0, d: 0.16, dir: [-0.33, 0.8, 0.5] }); }
  } else if (s < tD) {   // ——— la abuela hace de balanza: impuesto y multa le hunden un brazo
    const p1 = tramo(s, tI - 0.18, tI), p2 = tramo(s, tU - 0.18, tU), h1 = rebote(tramo(s, tI, tI + 0.28)), h2 = rebote(tramo(s, tU, tU + 0.3)), tem = (0.006 * h1 + 0.012 * h2) * Math.sin(s * 70);
    camara(W, via(s, [[tB, [0.12, 1.16, 4.35], [0, 0.9, 0]], [tI, [0.04, 1.14, 4.2], [-0.06, 0.88, 0], 'r'], [tU - 0.05, [-0.06, 1.12, 4.12], [-0.12, 0.86, 0], 'r'], [tU + 0.12, [-0.12, 1.08, 4.2], [-0.17, 0.84, 0], 'g'], [tD, [-0.2, 1.06, 3.95], [-0.19, 0.84, 0], 'r']]), sacude(s, [[tI, 0.1], [tU, 0.16]]));
    F.luzSalon({ col: [1.6 * imp(s, tI, 3) + 2.2 * imp(s, tU, 3), -0.6, 1.3, 1.3, 0xff4a3a] }); X.sombra(3, 0, 0.8, 0); F.salon(t, { lampara: false });
    const ps = { x: 0, z: -0.05, y: 0.05 * imp(s, tI, 9) * 0, lado: 0.03 + 0.12 * h1 + 0.13 * h2 + tem, cab: [0.02, 0.0, -0.1 * h1 - 0.16 * h2 + tem], cuello: 0.02 + 0.04 * h2, md: [-0.62, 1.02 - 0.2 * h1 - 0.27 * h2 + tem, 0.34], mi: [0.62, 1.02 + 0.14 * h1 + 0.2 * h2, 0.34], cd: [-1, -0.2, -0.2], ci: [1, -0.3, -0.2], dd: [-0.6, -0.5, 0.6], di: [0.6, 0.3, 0.6], pd: [0, -1, 0.2], pi: [0, -1, 0.2], fd: 0.95, fi: 0.95, ojoG: 1, pup: 1 };
    F.abuela(Object.assign(ps, s < tI ? { mx: -0.7, my: 0.5 * (1 - p1), abre: 1.15, cejaA: 0.9, cejaT: -0.3, bw: 0.1, bu: 0.05, bd: 0.05, bc: 0 } : s < tU ? { mx: -0.8, my: -0.3, abre: 1.2, enf: -0.2, cejaA: 0.9, cejaT: -0.7, bw: 0.24, bu: 0.02, bd: 0.1, bc: -0.08, bt: 0.95, ojoG: 1.1, pup: 0.7 } : { mx: -0.4, my: -0.1, abre: lerp(1.3, 0.55, suave(tramo(s, tU + 0.3, tU + 0.5))), enf: -0.7, cejaA: 1.0, cejaT: -1.0, bw: 0.3, bu: 0.03, bd: 0.15, bc: -0.12, bt: 0.95, ojoG: 1.2, pup: 0.55 }));
    const A = F.punto(F.ABU, 'md'), B = F.punto(F.ABU, 'mi'), osA = 0.16 * imp(s, tI, 3.2) * Math.sin((s - tI) * 15) + 0.2 * imp(s, tU, 3) * Math.sin((s - tU) * 14), a0 = F.plato(0, { x: A[0] - 0.02, y: A[1] - 0.05, z: A[2] + 0.06, rz: 0.4 * osA, esc: 0.86 }), b0 = F.plato(1, { x: B[0] + 0.02, y: B[1] - 0.05, z: B[2] + 0.06, rz: -osA, esc: 0.86 });
    if (p1 > 0) F.pesa('imp', { x: a0[0], y: a0[1] + 1.9 * (1 - p1 * p1), z: a0[2], esc: 0.72, ry: 0.1 }); if (p2 > 0) F.pesa('mul', { x: a0[0] + 0.01, y: a0[1] + 0.31 + 1.9 * (1 - p2 * p2), z: a0[2], esc: 0.72, ry: -0.05 });
    F.golpe(0, s, tI, [a0[0], a0[1] + 0.1, a0[2] - 0.1], 0.5); F.golpe(1, s, tU, [a0[0], a0[1] + 0.4, a0[2] - 0.1], 0.6); F.humo(s, tU, [a0[0], a0[1] - 0.05, a0[2] + 0.1], 0.6, 16);
    const sal = 0.42 * Math.sin(tramo(s, tI + 0.02, tI + 0.36) * PI) + 0.55 * Math.sin(tramo(s, tU + 0.02, tU + 0.44) * PI); F.sobre({ x: b0[0], y: b0[1] + 0.12 + sal, z: b0[2], ry: -0.1 + 2.6 * sal, rz: 0.12 * Math.sin(s * 9) * sal - osA, esc: 1.0, inf: 0.8 });
    if (s > tU) [[-0.3, 0.4], [0.3, 0.9], [0.36, 0.2]].forEach(([x, f], i) => { const u = ((s - tU) * 1.7 + f) % 1; X.pon(F.gota(i), { x: x * (1 + 0.6 * u), y: 1.42 + 0.22 * u - 0.5 * u * u, z: 0.2, rz: -x * 2.4, esc: 0.9 * Math.sin(u * PI) + 0.01 }); });
  } else if (s < tC) {   // ——— declarado: en el plato cae un impuesto de juguete
    const p3 = tramo(s, tN - 0.2, tN), w = tramo(s, tN, tN + 0.3), ali = suave(tramo(s, tN + 0.12, tN + 0.34)), v = rebote(tramo(s, tD - 0.02, tD + 0.24)), ag = 0.02 * imp(s, tN, 6) * Math.sin((s - tN) * 22);
    camara(W, via(s, [[tD, [0.36, 1.2, 3.05], [0.24, 1.02, 0]], [tN - 0.1, [0.34, 1.16, 2.8], [0.27, 1.02, 0], 'r'], [tN + 0.14, [0.34, 1.12, 2.58], [0.29, 0.99, 0], 'g'], [tC, [0.3, 1.1, 2.44], [0.28, 0.99, 0], 'r']]), sacude(s, [[tD, 0.03]]));
    F.luzSalon({ col: [0.25 * v, 0.9, 0.9, 1.0, 0x2dd4bf] }); X.sombra(3, 0, 0.8, 0); F.salon(t, { lampara: false });
    F.abuela({ x: -0.1, z: -0.05, ry: 0.22, lado: -0.05, cab: [0.05 - 0.08 * ali, 0.2 * (1 - ali), 0.06 + 0.1 * ali], mx: lerp(0.85, 0, ali), my: lerp(p3 > 0 && p3 < 1 ? 0.2 : -0.45, 0, ali), abre: lerp(1.1, 0.0 + 0.95 * tramo(s, tN + 0.5, tN + 0.58), Math.min(1, ali * 1.4)), cejaA: lerp(0.8, 0.5, ali), bw: lerp(0.12, 0.33, ali), bu: lerp(0.03, 0, ali), bd: lerp(0.04, 0.15, ali), bc: lerp(0.02, 0.17, ali), bt: 0.42 * ali, risa: ali, mi: [0.52, 1.24 + ag, 0.36], ci: [1, -0.6, -0.2], di: [0.5, 0.5, 0.5], pi: [0, -1, 0.2], fi: 0.95, md: mezcla([-0.36, 0.7, 0.36], [-0.22, 1.02, 0.4], ali), cd: [-1, -0.5, 0], dd: mezcla([-0.3, 0.2, 1], [0.5, 0.8, 0.2], ali), pd: mezcla([0, -1, 0], [0, 0, -1], ali), fd: 0.15 });
    const B = F.punto(F.ABU, 'mi'), b0 = F.plato(1, { x: B[0] + 0.02, y: B[1] - 0.05, z: B[2] + 0.06, rz: 0.03 * Math.sin(s * 5) + 2 * ag, esc: 0.86 });
    F.sobre({ x: b0[0] - 0.06, y: b0[1] + 0.13, z: b0[2] - 0.1, ry: 0.1, rz: 0.08, esc: 1.0, inf: 0.8 });
    F.papel('dec', { x: b0[0] - 0.08, y: b0[1] + 0.2 + 0.3 * (1 - v), z: b0[2] + 0.06, rz: -0.07, ry: -0.05, rx: -0.12, esc: 0.36 * v }, (x, w_, h) => { x.fillStyle = '#fffaf0'; x.fillRect(0, 0, w_, h); x.fillStyle = '#0f766e'; x.fillRect(0, 0, w_, 330); X.centra(x); x.fillStyle = '#ffffff'; X.letra(x, 'DECLARADO', '900', 200, w_ - 70, X.IND); x.fillText('DECLARADO', w_ / 2, 176); for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? '#d6dbe4' : '#aeb7c6'; x.fillRect(90, 430 + i * 90, i === 3 ? 420 : w_ - 180, 34); } x.strokeStyle = '#12a594'; x.lineWidth = 92; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(310, 1040); x.lineTo(450, 1190); x.lineTo(730, 860); x.stroke(); });
    if (p3 > 0) { const P = [b0[0] + 0.1, b0[1] + 0.02 + 0.8 * (1 - p3 * p3) + 0.06 * Math.sin(w * PI) * (1 - w), b0[2] + 0.2]; F.pesa('imp ', { x: P[0], y: P[1], z: P[2], esc: 0.27, ry: -0.08 }); F.chispas(s, tN, [P[0], P[1] + 0.05, P[2]], 0.35, 10); X.halo({ x: P[0], y: P[1] + 0.05, z: P[2] - 0.12, esc: 0.55, op: 0.35 + 0.4 * imp(s, tN, 4), color: TURQH }); }
  } else if (s < tA || s >= tV) {   // ——— mapa de las nueve
    const N9 = [['cnt', 'CANTABRIA', '100 %', -0.75, 0.75], ['bal', 'BALEARES', '100 %', -0.32, 0.95], ['can', 'CANARIAS', '99,9 %', 0.98, 0.9], ['and', 'ANDALUCÍA', '99 %', 0, 0.05], ['rio', 'LA RIOJA', '99 %', 0.75, 0.15], ['mur', 'MURCIA', '99 %', 0.75, -0.35], ['mad', 'MADRID', '99 %', 0.05, 0.05], ['cyl', 'C. Y LEÓN', '99 %', -0.75, 0.0], ['val', 'C. VALENC.', '99 %', 0.75, 0.35]], idx = {}; N9.forEach((q, i) => { idx[q[0]] = i; });
    const seg = s >= tV, tq = (i) => (seg ? 1 : tramo(s, tC + 0.1 + 0.085 * i, tC + 0.24 + 0.085 * i)), v0 = seg ? tV : tC;
    camara(W, via(s, seg ? [[tV, [0.0, 1.35, 5.1], [0.0, 1.2, 0]], [t9, [0.05, 1.34, 4.85], [0.0, 1.2, 0], 'r'], [D + 0.3, [-0.08, 1.34, 4.6], [0.0, 1.2, 0], 'r']] : [[tC, [-0.3, 1.5, 5.4], [0, 1.25, 0]], [tC + 0.2, [-0.16, 1.4, 5.1], [0, 1.2, 0], 'g'], [tA, [0.1, 1.38, 4.8], [0, 1.2, 0], 'r']]), sacude(s, seg ? [[t9, 0.16]] : [[tC + 0.05, 0.03]]));
    X.luz({ hemi: 0.7, sol: 1.05, contra: 0.6, fondo: 0x08121f, suelo: 0x0e1c2c, cal: [1.2, 0.4, 2.0, 2.2, 0xffd9a0], col: [seg ? 2.6 * imp(s, t9, 3) + 0.5 : 0.5, 0, 0.7, 1.6, 0x2dd4bf] }); X.sombra(3, 0, 1.0, 0); X.navidad(t, 0.8);
    F.mapa({ x: -0.06, y: 1.41, z: -0.1, rx: -0.12, ry: 0.05 * Math.sin(s * 1.4), esc: 0.205, col: (k) => { const i = idx[k]; return i == null ? [0x2f4a72, 0.06] : (() => { const u = tq(i), c1 = [0x2f, 0x4a, 0x72], c2 = [0x22, 0xb8, 0xa4]; return [((lerp(c1[0], c2[0], u) & 255) << 16) | ((lerp(c1[1], c2[1], u) & 255) << 8) | (lerp(c1[2], c2[2], u) & 255), 0.06 + 0.2 * u + 0.5 * (seg ? 0 : imp(s, tC + 0.2 + 0.085 * i, 5) * u)]; })(); }, alza: (k) => (idx[k] == null ? 0 : 0.35 * rebote(tq(idx[k])) + (seg ? 0.25 * imp(s, t9, 5) * Math.abs(Math.sin((s - t9) * 16)) : 0)) });
    N9.forEach(([k, n, p, dx, dy], i) => F.rotulo(k, n, p, { k: 1.12 * rebote(tq(i)), dx, dy, z: 1.0 }));
    if (!seg) { const q = rebote(tramo(s, tC, tC + 0.2)), b = s * 10; F.abuela({ x: 0.52, y: 0.03 * Math.abs(Math.sin(b)) - 0.6 * (1 - q), z: 1.1, esc: 0.58, ry: -0.2, cab: [-0.3, -0.12, 0.06 * Math.sin(b)], my: 0.85, mx: -0.4, abre: 1.2, ojoG: 1.1, cejaA: 1.2, bw: 0.24, bu: 0.05, bd: 0.17, bc: 0.12, bt: 0.4, bl: 0.35, risa: 1, mi: [0.4, 1.3 + 0.04 * Math.sin(b), 0.25], md: [-0.4, 1.3 - 0.04 * Math.sin(b), 0.25], di: [0.3, 1, 0], dd: [-0.3, 1, 0], pi: [0, 0.4, 1], pd: [0, 0.4, 1], fi: 0, fd: 0 }); }
    if (seg) { const q = tramo(s, t9 - 0.13, t9), ap = s < t9 ? 1 : lerp(0.12, 0.16, rebote(tramo(s, t9, t9 + 0.3))), P = X.enPantalla(540, 1545, 3.0); const pe = F.pesa('imp', { x: P[0], y: P[1], z: P[2], esc: 1.0 * rebote(tramo(s, tV + 0.1, tV + 0.34)) }); pe.scale.set(pe.scale.x * (s < t9 ? 1 : 1.25), Math.max(0.001, pe.scale.y * ap), pe.scale.z * (s < t9 ? 1 : 1.2)); X.cae('n99', '−99 %', s, t9, { px: 540, py: 1385, d: 2.5, alto: 270, max: 900, rz: -0.03, mat: X.TURQ3 }); F.golpe(0, s, t9, X.enPantalla(540, 1420, 2.8), 0.62); F.confeti(s, t9, [0, 0.7, 0.8], 0.8, 90, 1.8); } else X.sueltos;
  } else {   // ——— abuelos, padres e hijos
    const t0 = tA, k1 = rebote(tramo(s, tA - 0.1, tA + 0.14)), k2 = rebote(tramo(s, M[7] - 0.04, M[7] + 0.16)), k3 = rebote(tramo(s, M[8] - 0.02, M[8] + 0.18)), bo = (f) => 0.03 * Math.abs(Math.sin(s * 9 + f));
    camara(W, via(s, [[t0, [-0.25, 1.15, 3.6], [-0.15, 0.98, 0]], [tV, [0.12, 1.12, 3.3], [0.02, 0.98, 0], 'r']]), sacude(s, [[M[6] + 0.04, 0.03], [M[7], 0.03], [M[8], 0.03]])); F.luzSalon({}); X.sombra(3, 0, 0.8, 0); F.salon(t, { lampara: false });
    const RI = { bw: 0.32, bu: 0.0, bd: 0.15, bc: 0.17, bt: 0.42, bl: 0.35, risa: 1, cejaA: 0.5, abre: 0.95 };
    F.abuela(Object.assign({}, RI, { x: -0.5, y: 0.5 * Math.sin(Math.min(1, k1) * PI) * (k1 < 1 ? 0.3 : 0) + bo(0), z: 0.1, ry: 0.22, esc: 0.98 * Math.max(0.01, k1), mi: [0.44, 0.92, 0.36], md: [-0.44, 1.28, 0.2], di: [0.7, 0.5, 0.3], dd: [-0.2, 1, 0.1], pd: [0, 0, 1], fi: 0.2, fd: 0.05, cab: [0, 0.1, 0.08 * Math.sin(s * 7)] }));
    F.persona('madre', Object.assign({}, RI, { x: 0.08, y: bo(1), z: -0.22, esc: 1.02 * Math.max(0.01, k2), mi: [0.42, 0.98, 0.3], md: [-0.44, 1.02, 0.22], di: [0.5, -0.6, 0.4], dd: [-0.6, -0.4, 0.3], fi: 0.1, fd: 0.1, cab: [0.05, 0, -0.07 * Math.sin(s * 7)] }));
    F.persona('nino', Object.assign({}, RI, { x: 0.5, y: 0.1 * Math.abs(Math.sin(s * 11)), z: 0.3, ry: -0.18, esc: Math.max(0.01, k3), bw: 0.34, bd: 0.22, mi: [0.34, 0.98, 0.12], md: [-0.34, 0.98, 0.12], ci: [1, -0.3, 0], cd: [-1, -0.3, 0], di: [0.2, 1, 0], dd: [-0.2, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0, cab: [-0.1, 0, 0.1 * Math.sin(s * 9)] }));
    [[k1, M[6], -0.5, 1.0], [k2, M[7], 0.08, 1.2], [k3, M[8], 0.5, 0.8]].forEach(([k, q, x, y]) => F.chispas(s, q, [x, y, -0.35], 1.1, 16)); F.corazones(s, M[7], tV, [0.0, 1.55, -0.3], 0.7, 12);
  }
};

// 5 · El calendario pasa hojas hasta el día 30 (hábiles) · el sello del notario estampa el lacre en la escritura.
const E5 = function (t, s, e, W, X, F) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, tP = R[0].ini, tN = M[1] + 0.08, tS = R[1].ini + 0.12; F.luzSalon({ col: [1.2 * imp(s, tS, 4), 0.2, 1.2, 1.5, 0xff5a4a] }); X.sombra(2.6, 0, 0.9, 0.2); F.salon(t, { lampara: false });
  if (s < tN) { camara(W, via(s, [[0, [0.2, 1.2, 3.3], [0.04, 1.05, 0]], [tN, [-0.1, 1.18, 3.02], [0, 1.05, 0], 'r']]), sacude(s, [[0.1, 0.03], [tP + 0.05, 0.06]])); const q = rebote(tramo(s, -0.1, 0.14)), n0 = 1 + 29 * sale(tramo(s, 0.06, tP + 0.05)), n = Math.min(30, Math.floor(n0)), fr = n0 - n, C = (d) => ['PLAZO', String(d), 'DÍAS HÁBILES', '#c9101d', '#0f766e', '#ffffff'];
    X.calendario({ x: 0, y: 1.27 + 0.9 * (1 - q), z: 0.35, ry: 0.12 * Math.sin(s * 3) + 0.1, rz: 0.04 * imp(s, tP, 5) * Math.sin(s * 40), esc: 0.76, abajo: C(Math.min(30, n + (n < 30 ? 1 : 0))), hoja: n < 30 ? C(n) : null, a: fr });
    F.abuela({ x: 0, y: 0.31 + 0.02 * Math.abs(Math.sin(s * 14)) * (n < 30 ? 1 : 0), z: -0.12, incl: 0.1, cab: [0.12, 0.1 * Math.sin(s * 5), n < 30 ? 0.05 * Math.sin(s * 26) : 0.04], mx: n < 30 ? 0.5 * Math.sin(s * 24) : 0, my: s > tP + 0.12 ? 0 : -0.75, abre: s > tP + 0.12 ? 1.2 : 1.05, ojoG: s > tP + 0.12 ? 1.12 : 1, pup: s > tP + 0.12 ? 0.7 : 1, cejaA: s > tP + 0.12 ? 1.2 : 0.7, bw: 0.13, bu: 0.05, bd: s > tP + 0.12 ? 0.11 : 0.05, mi: [0.47, 0.72, 0.42], md: [-0.47, 0.72, 0.42], di: [-0.5, 0.3, 1], dd: [0.5, 0.3, 1], fi: 0.6, fd: 0.6 });
  } else { const h = tramo(s, tS - 0.2, tS), v = tramo(s, tS + 0.1, tS + 0.4), z = 0.9 * (1 - h * h) + 1.1 * Math.pow(v, 1.4); camara(W, via(s, [[tN, [0.3, 1.24, 2.75], [0.04, 0.98, 0.3]], [tS, [0.16, 1.2, 2.5], [0.02, 0.97, 0.3], 'r'], [D + 0.3, [-0.14, 1.18, 2.25], [0.0, 0.96, 0.3], 'r']]), sacude(s, [[tS, 0.11]]));
    const P = [0.0, 0.86 - 0.02 * imp(s, tS, 9), 0.4], q = rebote(tramo(s, tN - 0.08, tN + 0.14)); F.papel('esc', { x: P[0], y: P[1] + 0.5 * (1 - q), z: P[2], rx: -0.14 - 0.1 * imp(s, tS, 7), ry: 0.06, esc: 0.8 }, (x, w, h_) => { x.fillStyle = '#fff6e0'; x.fillRect(0, 0, w, h_); x.strokeStyle = '#b8863a'; x.lineWidth = 12; x.strokeRect(46, 46, w - 92, h_ - 92); x.lineWidth = 4; x.strokeRect(70, 70, w - 140, h_ - 140); X.centra(x); x.fillStyle = '#5a2a12'; X.letra(x, 'ESCRITURA', '900', 150, w - 220, X.IND); x.fillText('ESCRITURA', w / 2, 230); X.letra(x, 'DE DONACIÓN', '800', 96, w - 260, X.IND); x.fillText('DE DONACIÓN', w / 2, 350); for (let i = 0; i < 6; i++) { x.fillStyle = 'rgba(90,60,30,.35)'; x.fillRect(150, 470 + i * 82, i === 5 ? 380 : w - 300, 24); } });
    const L = [0.13, 0.7, 0.46]; if (s > tS) { X.pon(F.lacre, { x: L[0], y: L[1], z: L[2], rx: -0.14, ry: 0.06, esc: 1.05 * (1 + 0.12 * imp(s, tS, 8)) }); } if (s > tS - 0.2 && v < 1) X.pon(F.tampon, { x: L[0] + 0.62 * z, y: L[1] + 0.5 * z, z: L[2] + 0.05 + 0.3 * z, rx: -0.14 - 0.55 * Math.min(1, z * 1.6), ry: 0.85 * Math.min(1, z * 1.8), esc: 1.05 }); F.golpe(0, s, tS, [L[0], L[1], L[2] - 0.02], 0.34); const im = imp(s, tS, 5), tr = suave(tramo(s, tS + 0.42, tS + 0.62)); F.abuela({ x: 0.0, y: 0.22 + 0.05 * im, z: -0.1, incl: 0.1, my: -0.85 * (1 - tr), abre: s > tS && s < tS + 0.14 ? 0.05 : lerp(1.1, 0.95, tr), cejaA: s > tS ? 1.3 - 0.7 * tr : 0.7, cejaT: -0.2, cab: [0.1 - 0.12 * tr, 0, 0.03 + 0.08 * tr], bw: lerp(0.13, 0.3, tr), bu: 0.05 * (1 - tr), bd: lerp(0.08, 0.12, tr), bc: 0.15 * tr, bt: 0.4 * tr, risa: tr, mi: [0.33, 0.74, 0.48], md: [-0.33, 0.74, 0.48], di: [-0.5, 0.2, 1], dd: [0.5, 0.2, 1], fi: 0.7, fd: 0.7 }); }
};

// 6 · El avión de papel llega al nieto y le cae encima el sobre gordo · la abuela se acerca, beso en el cristal y vuelve a tender el sobre (empalma con el segundo 0).
const E6 = function (t, s, e, W, X, F) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, tA = M[0] + 0.02, tS = R[0].ini + 0.04, tB = M[1] - 0.1, tK = R[1].ini + 0.1, tZ = tK + 0.62, tO = D - 0.62; F.luzSalon(); F.salon(t, { lampara: false });
  if (s < tB) {
    const u = tramo(s, tS - 0.24, tS), w = tramo(s, tS, tS + 0.3), ap = s > tS, v = tramo(s, 0.05, tA + 0.12); camara(W, via(s, [[0, [-0.2, 0.86, 3.0], [0, 0.82, 0]], [tS - 0.1, [0.0, 0.84, 2.7], [0, 0.84, 0], 'r'], [tS + 0.1, [0.02, 0.86, 2.95], [0, 0.74, 0], 'g'], [tB, [0.14, 0.86, 2.75], [0, 0.72, 0], 'r']]), sacude(s, [[tA + 0.1, 0.03], [tS, 0.13]])); X.sombra(2.4, 0, 0.5, 0.2);
    F.persona('nino', F.guion(s, { bw: 0.24, bc: 0.12, mx: -0.8, my: 0.3, cab: [0, -0.2, 0], mi: [0.32, 0.42, 0.2] }, [[tA - 0.05, 0.16, { mx: 0, my: -0.3, bw: 0.32, bd: 0.2, bt: 0.4, risa: 1, cejaA: 0.8, mi: [0.19, 0.74, 0.36], md: [-0.19, 0.74, 0.36], di: [-0.2, 0.5, 0.8], dd: [0.2, 0.5, 0.8], cab: [0.06, 0, 0.06] }], [tA + 0.42, 0.14, { my: 0.95, cab: [-0.34, 0, 0], abre: 1.2, bw: 0.18, bu: 0.1, bd: 0.18, bt: 0, risa: 0, mi: [0.34, 1.0, 0.1], md: [-0.34, 1.0, 0.1], ci: [1, -0.3, 0], cd: [-1, -0.3, 0], di: [0.2, 1, 0], dd: [-0.2, 1, 0], pi: [0, 1, 0.3], pd: [0, 1, 0.3], fi: 0, fd: 0 }], [tS - 0.02, 0.06, { aplasta: 0.5, y: 0 }, 'g'], [tS + 0.1, 0.3, { aplasta: 0.62, mi: [0.62, 0.62, 0.35], md: [-0.62, 0.62, 0.35], my: 0.1, abre: 0.9, cab: [0, 0, 0.1], bw: 0.36, bu: 0.0, bd: 0.2, bc: 0.16, bt: 0.45, risa: 1 }]]));
    if (s < tS) { const A = [-1.3, 1.5, 1.5], B = [0.0, 0.8, 0.46], f = (x) => { const p = mezcla(A, B, x); p[1] += 0.28 * Math.sin(x * PI * 1.6); return p; }, p = f(v), p2 = f(Math.min(1, v + 0.03)), dx = p2[0] - p[0], dz = p2[2] - p[2], dy = p2[1] - p[1]; X.pon(X.avion, { x: p[0], y: p[1], z: p[2], ry: v < 1 ? Math.atan2(dx, dz) : 2.6, rx: v < 1 ? -Math.atan2(dy, Math.hypot(dx, dz)) : -0.2, rz: 0.4 * Math.sin(v * 6), esc: lerp(0.6, 0.42, v) }); X.halo({ x: p[0], y: p[1], z: p[2] - 0.08, esc: 0.8, op: 0.35, color: TURQH }); }
    if (u > 0) { const y = ap ? 0.87 : 0.87 + 2.4 * (1 - u * u); F.sobre({ x: 0, y: y + 0.05 * Math.sin(w * PI) * (1 - w), z: 0.05, rx: -0.16, rz: 0.05 * Math.sin(s * 7) * (ap ? 1 : 0) + 0.05, esc: 3.0 * (1 + 0.05 * imp(s, tS, 8) * Math.sin((s - tS) * 30)), inf: 0.95 }); F.humo(s, tS, [0, 0.05, 0.1, 1], 1.15, 18, null, 0.6); F.golpe(0, s, tS, [0, 0.5, -0.3], 0.95); F.billetes(s, tS, [0, 1.0, 0.1], 0.6, 14, 1.2); }
  } else {
    const ac = suave(tramo(s, tB + 0.35, tK - 0.04)), ma = s >= tK, al = suave(tramo(s, tK + 0.12, tZ + 0.1)), of = suave(tramo(s, tO, D - 0.1)); X.sombra(2.6, 0, 0.8, 0);
    const cam0 = [[0.05, 1.26, 2.5], [0, 1.02, 0]], camB = [[0.02, 1.13, 1.55], [0.01, 1.12, 0]], cu = ac * (1 - al), C = [mezcla(cam0[0], camB[0], cu), mezcla(cam0[1], camB[1], cu)]; camara(W, C, sacude(s, [[tK, 0.035]]));
    const K = F.guion(s, { bw: 0.3, bc: 0.17, abre: 0.95, cejaA: 0.4, risa: 0.6, cab: [0.02, 0.1, 0.12], mi: [0.3, 0.9, 0.42], md: [-0.3, 0.9, 0.42], di: [0.1, 0.9, 0.5], dd: [-0.1, 0.9, 0.5], pi: [0, 0.3, 1], pd: [0, 0.3, 1], fi: 0.1, fd: 0.1 }, [[M[2] - 0.12, 0.2, { bw: 0.1, bu: 0.075, bd: 0.075, bc: 0, lab: 2.1, abre: 0.0, cejaA: 0.8, cab: [-0.1, 0, 0], incl: 0.2, mi: [0.3, 0.7, 0.2], md: [-0.3, 0.7, 0.2] }], [tK - 0.16, 0.16, { incl: 0.36, cab: [-0.26, 0, 0], z: 0.18 }, 'l'], [tK + 0.06, 0.24, { incl: 0.05, z: 0, bw: 0.34, bu: 0, bd: 0.15, bc: 0.18, bt: 0.5, lab: 1, abre: 0.02, risa: 1, cab: [0, 0, 0.14] }], [tZ + 0.15, 0.2, { abre: 0.95, cab: [0, 0, -0.06] }]]);
    const q = F.guion(D, OFRECE, []), fin = {}; for (const k in q) fin[k] = K[k] != null && typeof K[k] === 'number' && typeof q[k] === 'number' ? lerp(K[k], q[k], of) : Array.isArray(K[k]) && Array.isArray(q[k]) ? mezcla(K[k], q[k], of) : (of > 0.5 ? q[k] : K[k]); F.abuela(fin);
    if (of > 0) F.sobre({ x: 0, y: lerp(0.3, 0.86, rebote(of)), z: lerp(0.4, 0.76, of), rx: -0.12, ry: 0.05 * Math.sin((s - D) * 7), rz: 0.03 * Math.sin((s - D) * 11), esc: 1.22, inf: 0.03 });
    if (ma) { const a = 1 - suave(tramo(s, tO - 0.2, tO + 0.15)), z = 1 + 0.35 * imp(s, tK, 14); if (a > 0.01) { X.encara(F.labios.g, { px: 540, py: 1215 + 30 * (1 - a), d: 1.0, ancho: 600 * z, an: 1, rz: -0.14 }); F.labios.m.material.opacity = 0.96 * a; } F.corazones(s, tK, tK + 1.0, [0, 1.0, 0.75], 0.75, 22); }
  }
};
const TRES = function (t, k, s, e, W) { const X = W.X; X.apagar(); W.F.empieza(); [E0, E1, E2, E3, E4, E5, E6][k](t, s, e, W, X, W.F); W.F.acaba(); X.cierra(); };

// ——— efectos (sfx-abu-*: sintetizados para este Reel; sfx-dec-*, sfx-paq-*: de la casa) ———
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, f: e.fin, p: e.pausa, M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res) })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { const { M, R } = a[0]; pon(0, 0.0, 'abu-guino', 0.22); pon(0, 0.24, 'dec-aire', 0.4); pon(0, 0.55, 'abu-sello', 0.85); pon(0, 1.16, 'dec-parada', 0.3); pon(0, M[1] + 0.2, 'paq-caja', 0.6); pon(0, R[1].ini + 0.02, 'dec-golpe', 0.6); pon(0, R[1].ini + 0.03, 'dec-apagon', 0.26); }
  { const { M, R } = a[1], t1 = M[0] - 0.05, tC = t1 + 0.62, t2 = M[1] - 0.05, t3 = M[3] - 0.08; pon(1, 0.0, 'abu-pops', 0.34); pon(1, t1, 'abu-desploma', 0.3); pon(1, tC, 'dec-golpe', 0.55); pon(1, t2 + 0.04, 'abu-papeles', 0.36); pon(1, t3, 'dec-sube', 0.3); pon(1, R[1].ini + 0.04, 'dec-golpe', 0.5); pon(1, M[5], 'abu-arpa', 0.3); }
  { const { M } = a[2], tG = M[1] - 0.08, tH = M[2] + 0.03; pon(2, 0.03, 'abu-olfa', 0.5); pon(2, tG, 'abu-heroe', 0.42); pon(2, 1.6, 'abu-gira', 0.4, tH); pon(2, tH, 'abu-zasca', 0.85); pon(2, 2.26, 'abu-carrera', 0.5); pon(2, 2.96, 'abu-gira', 0.45, 3.24); pon(2, 3.22, 'abu-cacharros', 0.6); pon(2, 3.8, 'abu-muelle', 0.5); pon(2, 4.02, 'dec-clac', 0.4); pon(2, 4.24, 'abu-sopla', 0.45); pon(2, 4.68, 'abu-guino', 0.45); }
  { const { M, R, p } = a[3], ge = p.voz - 0.14, tG = R[0].ini, tB = M[1] - 0.02; pon(3, ge + 0.12, 'abu-infla1', 0.36); pon(3, M[0], 'abu-infla2', 0.38); pon(3, tG - 0.12, 'abu-infla3', 0.42); pon(3, tG + 0.14, 'abu-tensa', 0.26, tB); pon(3, tB, 'abu-revienta', 0.8); pon(3, R[1].ini - 0.02, 'abu-llaves', 0.55); pon(3, R[1].ini, 'dec-golpe', 0.3); pon(3, R[2].ini - 0.24, 'abu-freno', 0.5); pon(3, R[3].ini + 0.06, 'abu-abono', 0.45); }
  { const { M, R } = a[4]; pon(4, 0.0, 'abu-puntillas', 0.55, M[0]); pon(4, M[0] + 0.02, 'abu-chan', 0.55); pon(4, R[0].ini, 'abu-pesa', 0.62); pon(4, R[1].ini, 'abu-pesa', 0.82); pon(4, M[3] - 0.06, 'dec-aire', 0.26); pon(4, R[2].ini + 0.02, 'abu-plin', 0.55); pon(4, M[5] + 0.04, 'abu-nueve', 0.36); pon(4, M[6] - 0.02, 'pop', 0.4); pon(4, M[7] - 0.02, 'pop', 0.4); pon(4, M[8] - 0.01, 'pop', 0.4); pon(4, M[9] - 0.06, 'dec-aire', 0.26); pon(4, R[4].ini + 0.05, 'abu-aplasta', 0.72); }
  { const { M, R } = a[5]; pon(5, 0.04, 'abu-hojas', 0.42, R[0].ini + 0.05); pon(5, R[0].ini + 0.03, 'dec-clac', 0.5); pon(5, M[1] + 0.04, 'paq-papel', 0.34); pon(5, R[1].ini + 0.12, 'abu-lacre', 0.75); }
  { const { M, R } = a[6], T = a[6].f - a[6].i, tK = R[1].ini + 0.1; pon(6, 0.05, 'abu-avion', 0.4); pon(6, M[0] + 0.12, 'dec-brillo', 0.24); pon(6, R[0].ini - 0.2, 'abu-pof', 0.75); pon(6, tK - 0.17, 'abu-beso', 0.75); pon(6, tK + 0.12, 'abu-arpa', 0.36); pon(6, T - 0.6, 'dec-aire', 0.26); }
  return g;
};

const pildoras = {
  'es-sobre-abuela': pildora3d({
    slug: 'es-sobre-abuela', cuenta: 'es', voz: VOZ_ELEVEN, T: { es: { titulo: 'El sobre de tu abuela es una donación: qué pasa si no lo declaras', guion: GUION } },
    fijo: () => '<div class="hud i fmt">DINERO, EXPLICADO</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + POSES + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5], ['E6', E6]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, pausas: { 3: { dur: 1.75 } }, golpes, cola: 1.9, corte2d: 'seco', texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
