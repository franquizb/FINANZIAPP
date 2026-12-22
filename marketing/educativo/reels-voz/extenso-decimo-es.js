// Formato extenso (≈38 s) · @finanziapp.es (España), en 3D (reels-voz/tres.js), serie «Hacemos la cuenta».
// es-decimo-compartido · «Compartes un décimo entre cuatro y toca el Gordo. Sin nada por escrito, darles su parte puede ser una donación.»
// Tercero de la Lotería de Navidad tras es-loteria-navidad y es-participacion-loteria. Guion, fuentes, cuentas, texto y portada:
// guiones/2026-12-es-decimo-compartido.md. Se publica el domingo 13/12/2026 y vale hasta el sorteo del 22/12/2026 (y su cobro).
// Voz: VOZ_ELEVEN (ElevenLabs, David Martin, castellano peninsular), sin tocar sus ajustes.
//
// Fuentes de cada dato (consultadas el 11-dic-2026):
// - Agencia Tributaria, «Premios del sorteo de la lotería de Navidad», nota del 11/12/2026 (mismo texto que la del 15/12/2025):
//   gravamen por cada décimo, exentos 40.000 €, 20 % del exceso (ejemplo: 100.000 € → 12.000 de retención, 88.000 netos); la SELAE
//   identifica a los ganadores «independientemente de que el premio haya sido obtenido por uno solo o bien conjuntamente»; en premios
//   compartidos los 40.000 € exentos se reparten «en proporción a su porcentaje de participación» y quien cobra como beneficiario
//   único o gestor de cobro «deberá estar en condiciones de acreditar ante la Administración Tributaria que el premio ha sido repartido
//   a los titulares de participaciones, siendo por tanto necesaria la identificación de cada ganador así como de su porcentaje».
//   https://sede.agenciatributaria.gob.es/Sede/todas-noticias/2026/diciembre/11/premios-sorteo-loteria-navidad.html
// - Ley 35/2006 del IRPF, disposición adicional 33.ª (BOE, texto consolidado, act. 25/11/2026): por cada décimo (apdo. 1); exentos
//   40.000 € y, en titularidad compartida, «se prorrateará entre los cotitulares en función de la cuota que les corresponda» (apdos. 2
//   y 3); tipo del 20 % (apdos. 4 y 6). https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#datrigesimatercera
// - Dirección General de Tributos, consulta vinculante V1519-24 (20/06/2024): los 40.000 € exentos son «única respecto al décimo
//   premiado y se prorratea entre los cotitulares» (décimo al 50 % de 50.000 €: 1.000 € de retención a cada uno).
//   https://petete.tributos.hacienda.gob.es/consultas/?num_consulta=V1519-24
// - Dirección General de Tributos, consulta vinculante V0237-17 (31/01/2017), premio cobrado por quien tenía el billete «sin identificar
//   como ganador» al otro, que luego le paga su parte: «parece que resultaría coherente gravar la operación a través del Impuesto sobre
//   Sucesiones y Donaciones como una donación si el consultante no es capaz de demostrar que poseía una participación en el billete»;
//   «será una cuestión de prueba». https://petete.tributos.hacienda.gob.es/consultas/?num_consulta=V0237-17
// - Ley 29/1987 del ISD (BOE, consolidada, act. 15/01/2026): art. 3.1.b (las donaciones son hecho imponible) y art. 5.b (paga «el
//   donatario o el favorecido por ellas»); art. 21.1: la tarifa es la que apruebe la comunidad autónoma. https://www.boe.es/buscar/act.php?id=BOE-A-1987-28141
// - Ley 22/2009 (BOE, consolidada, act. 18/11/2026): art. 32.2.c (en donaciones de dinero rige la comunidad donde reside el donatario) y
//   art. 48 (las comunidades regulan reducciones, tarifa, deducciones y bonificaciones). https://www.boe.es/buscar/act.php?id=BOE-A-2009-20375
//   → No se da ningún tipo del ISD: cambia mucho de una comunidad a otra («cuánto, según su comunidad»).
// - Banco de España, Portal del Cliente Bancario, «¿Te ha tocado? Cinco claves…», 23/12/2025: «El décimo es un cheque al portador»;
//   «dejad constancia previa (foto o fotocopia del décimo con nombres, DNI y porcentaje, fecha y firmas; mensajes o correos claros
//   también ayudan). Así el banco podrá repartir directamente el premio y evitar donaciones encubiertas»; premios grandes solo en
//   entidades autorizadas; caducan a los 3 meses. https://clientebancario.bde.es/pcb/es/blog/te-ha-tocado-cinco-claves-para-disfrutar-del-premio-sin-sustos.html
// - Sorteo de Navidad 2026 (las fuentes de extenso-loteria-es.js): décimo de 20 € y Gordo de 400.000 € al décimo (El Español, 01/07/2026,
//   releído hoy: «El premio al décimo del Gordo es de 400.000 euros»). El dosier de prensa de la SELAE da 403 desde aquí.
// - Los cuatro a partes iguales (25 %) son un ejemplo, no una estadística; los nombres y el número del décimo son inventados.
const { pildora3d } = require('./tres');
const { VOZ_ELEVEN } = require('./_comun');
const { cuadra } = require('../reels/_comun');

// ——— cuentas ———
const GORDO = 400000, N = 4, EXENTO = 40000, TIPO = 0.2;
const PARTE = GORDO / N, EXP = EXENTO / N, IMP = (PARTE - EXP) * TIPO, NETO = PARTE - IMP;
cuadra('Gordo al décimo entre 4: 100.000 cada uno', PARTE, 100000);
cuadra('«10.000 cada uno» (40.000 exentos por décimo, prorrateados)', EXP, 10000);
cuadra('impuesto de cada uno: 20 % de 90.000', IMP, 18000);
cuadra('base de cada uno: 90.000', PARTE - EXP, 90000);
cuadra('«a cada uno le quedan 82.000»', NETO, 82000);
cuadra('los cuatro pagan lo mismo que si cobra uno: 72.000', N * IMP, (GORDO - EXENTO) * TIPO);
cuadra('si cobra uno: neto 328.000 (texto)', GORDO - (GORDO - EXENTO) * TIPO, 328000);
cuadra('cobrado por uno y repartido a partes iguales: 82.000', (GORDO - (GORDO - EXENTO) * TIPO) / N, NETO);
cuadra('lo que reciben los otros tres (texto: 246.000)', (N - 1) * NETO, 246000);
cuadra('partes iguales: 25 %', 1 / N, 0.25);
cuadra('mito «40.000 por persona» (texto): 12.000 de impuesto', (PARTE - EXENTO) * TIPO, 12000);
cuadra('mito «40.000 por persona» (texto): 88.000', PARTE - (PARTE - EXENTO) * TIPO, 88000);
// Ejemplos de las fuentes
cuadra('AEAT: 100.000 → retención de 12.000', (100000 - 40000) * 0.2, 12000);
cuadra('AEAT: … y se perciben 88.000', 100000 - (100000 - 40000) * 0.2, 88000);
cuadra('DGT V1519-24: 50.000 al 50 % → 1.000 de retención cada uno', (50000 / 2 - 40000 / 2) * 0.2, 1000);
// Lo que sale en pantalla
cuadra('pantalla: cada tira es 1/4 del décimo (0,3 de 1,2 m)', 0.3 / 1.2, 1 / N);
cuadra('pantalla: franja exenta = 10 % de cada columna', EXP / PARTE, 0.1);
cuadra('pantalla: franja del mito = 40 % de la columna', EXENTO / PARTE, 0.4);
cuadra('pantalla: lámina roja = 18 % de la columna', IMP / PARTE, 0.18);
cuadra('pantalla: lo que queda = 82 % de la columna', NETO / PARTE, 0.82);
cuadra('pantalla: billetes de 82.000 a los otros tres', N - 1, 3);
// Fechas
cuadra('sorteo: martes 22/12/2026', new Date(Date.UTC(2026, 11, 22)).getUTCDay(), 2);
cuadra('publicación: domingo 13/12/2026 (fecha de la hoja firmada)', new Date(Date.UTC(2026, 11, 13)).getUTCDay(), 0);

const TEXTO = `Compartes un décimo de Navidad y toca el Gordo. Si no podéis demostrar que era de todos, darles su parte puede tributar como donación. 🎄

Lo que no cabía en el vídeo:
• El décimo es al portador: lo cobra quien lo presenta. Si en el banco solo se identifica a uno y no podéis probar que era de todos, para Hacienda el premio es suyo, y lo que dé después a los demás puede considerarse una donación (consulta vinculante V0237-17). Ese impuesto lo paga quien recibe, según las normas de su comunidad, que cambian mucho de una a otra.
• El 20 % de la lotería es el mismo: en el Gordo de un décimo (400.000 €) son 72.000 €, lo cobre uno o lo cobren cuatro. El riesgo es pagar además por donaciones.
• Los 40.000 € exentos son por décimo y se reparten según la parte de cada uno. Entre cuatro al 25 %: 100.000 € cada uno, 10.000 exentos, 18.000 de impuesto y 82.000 € netos.

Para hoy: si compartes décimo, haced una fotocopia (o una foto) con el nombre, el DNI y el porcentaje de cada uno, la fecha y la firma de todos, antes del 22. Los mensajes claros de antes del sorteo también ayudan. Guardadla en privado, que lleva vuestros DNI. Y al cobrar, que el banco identifique a todos los ganadores con su porcentaje.

¿Con quién compartes décimo este año? Mándaselo 👇

Contenido educativo, no es asesoramiento financiero.

Fuentes: Agencia Tributaria, «Premios del sorteo de la lotería de Navidad» (11/12/2026); Ley 35/2006 del IRPF, disposición adicional 33.ª; Dirección General de Tributos, consultas vinculantes V0237-17 y V1519-24; Ley 29/1987 del ISD, arts. 3, 5 y 21; Ley 22/2009, arts. 32 y 48; Banco de España, Portal del Cliente Bancario (23/12/2025); Sorteo de Navidad 2026 (Gordo de 400.000 € al décimo). El reparto entre cuatro es un ejemplo. Cálculos propios, 11/12/2026.

#loteriadenavidad #hacienda #finanzaspersonales #educacionfinanciera`;

// La voz lee la segunda grafía de {{pantalla|voz}}: los números en letra y el DNI deletreado.
const GUION = [
  [0, 'Compartes un décimo entre cuatro §y toca el Gordo. §Sin nada por escrito, §darles su parte §{pop}puede ser *una donación*.'],
  [1, 'Para Hacienda, §el premio es de *quien lo cobra*, §y el impuesto de donaciones §{ding}lo pagarían *los demás*, §según su comunidad.'],
  [2, '¿Y cómo demostráis §que era *de los cuatro*?'],
  [3, 'Antes del sorteo, §una fotocopia del décimo §con nombre, §{{DNI|de ene i}} §y parte de cada uno, §{pop}*firmada por todos*. §Y al cobrar, §identificaos *los cuatro*.'],
  [4, 'Y ojo: §los {{40.000|cuarenta mil}} exentos §son *por décimo*, §no por persona: §{{10.000|diez mil}} cada uno. §Del Gordo, §{caja}a cada uno le quedan *{{82.000|ochenta y dos mil}}*.'],
  [5, 'Si compartes décimo, §haz hoy *la fotocopia firmada*. §Sin papel, §{pop}*el premio es de uno*.']
];

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .14em; }
  .rt { position: absolute; left: 50%; top: 1290px; padding: 10px 30px 15px; border-radius: 20px; background: rgba(9,14,27,.9); border: 3px solid #e2e8f0;
    color: #fff; font-size: 64px; line-height: 1.1; font-weight: 900; letter-spacing: -.015em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums;
    box-shadow: 0 10px 40px rgba(0,0,0,.45); }
  .rt.p { font-size: 52px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #f87171; } .rt.turq { border-color: #5eead4; }
  .rt .a { color: #f5b94a; } .rt .r { color: #f87171; } .rt .t { color: #5eead4; }
  .rt.sello { border: 6px solid #ef4444; background: rgba(48,7,7,.92); color: #fff; border-radius: 14px; padding: 12px 30px 16px; letter-spacing: .01em;
    box-shadow: 0 0 0 4px rgba(48,7,7,.92), 0 0 0 8px rgba(239,68,68,.55), 0 14px 44px rgba(0,0,0,.5); }
  .nota { position: absolute; left: 70px; top: 1452px; max-width: 820px; font: 600 24px/1.32 ${MONO}; color: #b6c2d4; background: rgba(7,11,22,.8);
    border-radius: 10px; padding: 6px 14px; opacity: 0; }
  .cal { position: absolute; right: 66px; top: 505px; width: 172px; text-align: center; background: #f8fafc; border-radius: 18px; overflow: hidden; opacity: 0;
    box-shadow: 0 10px 34px rgba(0,0,0,.5); }
  .cal small { display: block; background: #ef4444; color: #fff; font: 800 24px/1.6 ${MONO}; letter-spacing: .08em; }
  .cal b { display: block; color: #0f172a; font-size: 86px; line-height: 1.05; font-weight: 900; }
  .cal i { display: block; color: #475569; font: 800 26px/1.2 ${MONO}; font-style: normal; letter-spacing: .12em; padding-bottom: 10px; }
  .cal.hoy small { background: #14b8a6; } .cal.hoy b { font-size: 66px; padding: 12px 0 14px; }
`;

// Mundo 3D propio (se añade al de tres.js): el décimo en cuatro tiras con los bordes rotos, el sello rojo y su marca en el suelo,
// los billetes de 82.000 €, la hoja firmada, las cuatro columnas del Gordo y los halos. Todo se apaga al principio de cada fotograma.
const SCRIPT = `
function ver(n, s, a, b) { if (!n) return; let p = a < -0.5 ? 1 : rebote(tramo(s, a - 0.1, a + 0.25)); if (b != null) p *= 1 - tramo(s, b - 0.12, b); aparece3(n, p); }
const PI = Math.PI, AMBH = 0xf5b94a, ROJOH = 0xef4444, TURQH = 0x2dd4bf, BLANCOH = 0xe6ebf2, OROH = 0xffcf5a, GRISO = 0x64748b;
const mezcla = (P, Q, u) => P.map((v, j) => v + (Q[j] - v) * u);
const suave = (x) => x * x * (3 - 2 * x);
const angulo = (a, b, g) => a + ((((b - a + PI) % (2 * PI)) + 2 * PI) % (2 * PI) - PI) * g;
function rotuloLado(W, clave, texto, x, y, z, lado, op, css, alto) { alto = alto || 0.4; const w = W.anchoRotulo(texto) * alto / 0.352; W.rotulo(clave, texto, x + lado * w / 2, y, z, op, css, alto); }
// Décimo de 1,2 × 0,6 m en cuatro tiras verticales: la j (de izquierda a derecha) es la del maniquí j.
const DEC = { W: 1.2, H: 0.6, N: 4 }; DEC.SW = DEC.W / DEC.N;
// Los cuatro (maniquíes 0–3 de la multitud), en arco y mirando a FOCO (hacia la cámara).
const CUATRO = [[-1.05, -0.4], [-0.38, -0.92], [0.38, -0.92], [1.05, -0.4]], FOCO = [0, 1.4];
const GIRO4 = CUATRO.map(([x, z]) => Math.atan2(FOCO[0] - x, FOCO[1] - z));
const COBRA = 1;   // el que cobra el décimo entero

const X3 = (() => {
  const W = W3, T = W.T, S = W.S, objs = [];
  const grupo = () => { const g = new T.Group(); g.visible = false; S.add(g); objs.push(g); return g; };
  const mat = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.55, metalness: 0.08 }, o || {}));
  const pieza = (g, geo, m, x, y, z) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; g.add(o); return o; };
  const lienzo = (w, h, pintar) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); if (pintar) pintar(x, w, h);
    const tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding; tx.anisotropy = 4; return { c, x, tx, clave: null }; };
  const ajusta = (x, txt, peso, fs, max, fam) => { x.font = peso + ' ' + fs + 'px ' + fam; const mw = x.measureText(txt).width; if (mw > max) { fs = Math.floor(fs * max / mw); x.font = peso + ' ' + fs + 'px ' + fam; } return fs; };
  const haloTx = lienzo(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }).tx;
  const LUCES = S.children.filter(o => o.isHemisphereLight || o.isDirectionalLight).map(l => [l, l.intensity]);
  const SUELO_REJ = S.children.find(o => o.type === 'GridHelper');
  const foco = new T.SpotLight(0xffd7a0, 0, 24, 0.34, 0.6, 1.1); foco.position.set(0, 9, 1.5); S.add(foco); S.add(foco.target);
  function apagon(f, fi, fx, fz) { LUCES.forEach(([l, i0]) => { l.intensity = i0 * f; }); foco.intensity = fi || 0; foco.target.position.set(fx || 0, 0, fz || 0); foco.position.set(fx || 0, 9, (fz || 0) + 1.5); if (SUELO_REJ) SUELO_REJ.visible = f > 0.5; }

  // ——— el décimo (diseño genérico: no imita el de ningún sorteo real) ———
  const FW = 1024, FH = 512, SWP = FW / 4, PAD = 14;
  function pintaDecimo(x, w, h) {
    x.fillStyle = '#f7f1e3'; x.fillRect(0, 0, w, h);
    x.strokeStyle = '#cdbb92'; x.lineWidth = 6; x.strokeRect(18, 106, w - 36, h - 124);
    x.fillStyle = '#14233f'; x.fillRect(0, 0, w, 92);
    x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '800 52px Inter, sans-serif'; x.fillText('LOTERÍA DE NAVIDAD', w / 2, 49);
    x.fillStyle = '#5b6474'; x.font = '700 30px DejaVu Sans Mono, monospace'; x.fillText('SORTEO DEL 22-12-2026', w / 2, 146);
    x.fillStyle = '#14233f'; x.font = '900 214px Inter, sans-serif'; x.fillText('27519', w / 2, 300);
    x.fillStyle = '#e0ad45'; x.beginPath(); x.roundRect(46, 398, 196, 84, 42); x.fill();
    x.fillStyle = '#1a1205'; x.font = '900 58px Inter, sans-serif'; x.fillText('20 €', 144, 442);
    x.fillStyle = '#5b6474'; x.font = '700 27px DejaVu Sans Mono, monospace'; x.textAlign = 'right'; x.fillText('SERIE 101 · FRACCIÓN 7', w - 46, 442);
  }
  const decFull = document.createElement('canvas'); decFull.width = FW; decFull.height = FH; pintaDecimo(decFull.getContext('2d'), FW, FH);
  // Cortes en zigzag (los comparten las dos tiras vecinas, así encajan cuando el décimo está entero)
  const ZZ = [1, 2, 3].map((b) => { let s = 1000 + b * 77; const az = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
    const p = []; for (let y = 0; y <= FH; y += 32) p.push([b * SWP + (az() - 0.5) * 22, y]); return p; });
  function contorno(x, j, espejo) {
    const dx = j * SWP - PAD, an = SWP + 2 * PAD;
    const izq = j === 0 ? [[0, 0], [0, FH]] : ZZ[j - 1], der = j === 3 ? [[FW, 0], [FW, FH]] : ZZ[j];
    const pol = [...izq, ...der.slice().reverse()];
    x.beginPath(); pol.forEach(([px, py], k) => { const X = espejo ? an - (px - dx) : px - dx; if (k) x.lineTo(X, py); else x.moveTo(X, py); }); x.closePath();
  }
  function lienzoTira(j, dorso) {
    return lienzo(SWP + 2 * PAD, FH, (x, w, h) => {
      if (dorso) { x.fillStyle = '#ece3cd'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(120,100,60,.16)'; x.lineWidth = 3; for (let y = -w; y < h; y += 22) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y + w); x.stroke(); } }
      else x.drawImage(decFull, -(j * SWP - PAD), 0);
      x.globalCompositeOperation = 'destination-in'; contorno(x, j, dorso); x.fillStyle = '#000'; x.fill(); x.globalCompositeOperation = 'source-over';
    }).tx;
  }
  const ANCHO_T = (SWP + 2 * PAD) / FW * DEC.W, geoT = new T.PlaneGeometry(ANCHO_T, DEC.H);
  const tiras = [0, 1, 2, 3].map((j) => {
    const g = new T.Group(); g.rotation.order = 'YXZ'; g.visible = false; S.add(g);
    const f = new T.Mesh(geoT, new T.MeshBasicMaterial({ map: lienzoTira(j, false), alphaTest: 0.5, toneMapped: false }));
    const b = new T.Mesh(geoT, new T.MeshBasicMaterial({ map: lienzoTira(j, true), alphaTest: 0.5, toneMapped: false }));
    b.rotation.y = PI; b.position.z = -0.003; f.castShadow = true; b.castShadow = true; g.add(f); g.add(b);
    return { g, f, b };
  });
  // o = { x, y, z (centro de la tira), rx, ry, rz (orden YXZ), esc, color (tinte: blanco = normal) }
  function tira(j, o) {
    const t = tiras[j]; t.g.visible = true; t.g.position.set(o.x, o.y, o.z); t.g.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); t.g.scale.setScalar(Math.max(0.001, o.esc || 1));
    const c = W.color(o.color == null ? 0xffffff : o.color); t.f.material.color.copy(c); t.b.material.color.copy(c);
  }
  const _e = new T.Euler(0, 0, 0, 'YXZ'), _v = new T.Vector3();
  function local(o, lx, ly, lz) { _e.set(o.rx || 0, o.ry || 0, o.rz || 0); _v.set(lx, ly, lz).multiplyScalar(o.esc || 1).applyEuler(_e); return [o.x + _v.x, o.y + _v.y, o.z + _v.z]; }
  // Centro de la tira j de un décimo entero colocado en o (gap: separación entre tiras, en metros)
  function centroTira(o, j) { return local(o, (j - 1.5) * (DEC.SW + (o.gap || 0)), 0, 0); }
  function decimo(o) { for (let j = 0; j < 4; j++) { const p = centroTira(o, j); tira(j, Object.assign({}, o, { x: p[0], y: p[1], z: p[2], color: o.colores ? o.colores[j] : o.color })); } }

  // ——— sello de caucho rojo (grande) y su marca en el suelo ———
  const selG = grupo();
  const mRojo = mat(ROJOH, { emissive: ROJOH, emissiveIntensity: 0.4, roughness: 0.4 });
  pieza(selG, new T.BoxGeometry(1.5, 0.1, 0.6), mat(0x4a0b0b, { roughness: 0.85 }), 0, 0.05, 0);
  pieza(selG, new T.BoxGeometry(1.58, 0.26, 0.68), mRojo, 0, 0.23, 0);
  pieza(selG, new T.CylinderGeometry(0.1, 0.13, 0.62, 20), mRojo, 0, 0.67, 0);
  pieza(selG, new T.SphereGeometry(0.22, 24, 16), mRojo, 0, 1.06, 0);
  function sello(o) { selG.visible = true; selG.position.set(o.x, o.y, o.z); selG.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); selG.scale.set(o.esc || 1, (o.esc || 1) * (o.aplasta || 1), o.esc || 1); }
  const marcaL = lienzo(1024, 420, (x, w, h) => {
    x.clearRect(0, 0, w, h); x.strokeStyle = '#ef4444'; x.lineWidth = 22; x.beginPath(); x.roundRect(20, 20, w - 40, h - 40, 34); x.stroke();
    x.lineWidth = 8; x.beginPath(); x.roundRect(54, 54, w - 108, h - 108, 22); x.stroke();
    x.fillStyle = '#ef4444'; x.textAlign = 'center'; x.textBaseline = 'middle'; ajusta(x, 'DONACIÓN', '900', 190, w - 170, 'Inter, sans-serif'); x.fillText('DONACIÓN', w / 2, h / 2 + 10);
    let s = 99; const az = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
    x.globalCompositeOperation = 'destination-out'; for (let k = 0; k < 700; k++) { x.globalAlpha = 0.2 + 0.55 * az(); x.beginPath(); x.arc(az() * w, az() * h, 1 + 4 * az(), 0, 2 * PI); x.fill(); }
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  });
  const marca = new T.Mesh(new T.PlaneGeometry(2.2, 2.2 * 420 / 1024), new T.MeshBasicMaterial({ map: marcaL.tx, transparent: true, depthWrite: false, toneMapped: false }));
  marca.rotation.order = 'YXZ'; marca.visible = false; S.add(marca);
  function marcaSuelo(o) { const op = o.op == null ? 1 : o.op; marca.visible = op > 0.01; marca.position.set(o.x, 0.02, o.z); marca.rotation.set(-PI / 2, 0, o.rz || 0); marca.scale.setScalar(Math.max(0.001, o.esc || 1)); marca.material.opacity = op; }

  // ——— billetes de 82.000 € (lo que el que cobra da a los demás) y su versión con el sello «DONACIÓN» ———
  const TXB = {};
  function txBillete(tipo) {
    if (TXB[tipo]) return TXB[tipo];
    return (TXB[tipo] = lienzo(512, 320, (x, w, h) => {
      x.fillStyle = 'rgba(245,185,74,.97)'; x.beginPath(); x.roundRect(4, 4, w - 8, h - 8, 24); x.fill();
      x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 7; x.beginPath(); x.roundRect(18, 18, w - 36, h - 36, 14); x.stroke();
      x.fillStyle = '#1a1205'; x.textAlign = 'center'; x.textBaseline = 'middle'; ajusta(x, '82.000 €', '900', 112, w - 70, 'Inter, sans-serif'); x.fillText('82.000 €', w / 2, tipo === 'don' ? 112 : h / 2 + 6);
      if (tipo === 'don') { x.save(); x.translate(w / 2, 236); x.rotate(-0.1); x.strokeStyle = '#dc2626'; x.lineWidth = 9; x.beginPath(); x.roundRect(-200, -46, 400, 92, 14); x.stroke();
        x.fillStyle = '#dc2626'; ajusta(x, 'DONACIÓN', '900', 70, 360, 'Inter, sans-serif'); x.fillText('DONACIÓN', 0, 4); x.restore(); }
    }).tx);
  }
  const geoBil = new T.PlaneGeometry(0.8, 0.5);
  const billetes = [0, 1, 2].map(() => { const m = new T.Mesh(geoBil, new T.MeshBasicMaterial({ transparent: true, side: T.DoubleSide, toneMapped: false })); m.visible = false; m.rotation.order = 'YXZ'; m.castShadow = true; S.add(m); return m; });
  function billete(i, o) { const m = billetes[i]; m.visible = true; const tx = txBillete(o.tipo || '82'); if (m.material.map !== tx) { m.material.map = tx; m.material.needsUpdate = true; }
    m.position.set(o.x, o.y, o.z); m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); m.scale.setScalar(Math.max(0.001, o.esc || 1)); }

  // ——— la hoja firmada: fotocopia del décimo + nombre, DNI y parte de cada uno + firmas (se redibuja solo si cambia) ———
  const HOJA = { W: 1.0, H: 1.414 }, hojaL = lienzo(768, 1086);
  const NOMBRES = ['Ana', 'Luis', 'Marta', 'Javi'], LETRAS = ['K', 'W', 'P', 'S'];
  function garabato(x, cx, cy, k) {
    x.save(); x.strokeStyle = '#1d4ed8'; x.lineWidth = 4; x.lineCap = 'round'; x.beginPath(); x.moveTo(cx - 60, cy + 8);
    for (let i = 0; i <= 12; i++) { const u = i / 12; x.lineTo(cx - 60 + 120 * u, cy + 8 - 26 * Math.sin(u * PI * (2.2 + k * 0.35) + k) * (1 - 0.4 * u)); }
    x.moveTo(cx - 50, cy + 18); x.lineTo(cx + 55, cy + 12); x.stroke(); x.restore();
  }
  function pintaHoja(e) {
    const clave = [e.filas, e.dni, e.partes, e.firmas].join('|'); if (clave === hojaL.clave) return; hojaL.clave = clave;
    const x = hojaL.x, w = 768, h = 1086;
    x.fillStyle = '#fbfbf7'; x.fillRect(0, 0, w, h);
    x.save(); x.filter = 'grayscale(1) contrast(1.2) brightness(1.03)'; x.drawImage(decFull, 54, 50, 660, 330); x.restore();
    x.strokeStyle = '#9ca3af'; x.lineWidth = 3; x.strokeRect(54, 50, 660, 330);
    x.fillStyle = '#111827'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.font = 'italic 700 38px Inter, sans-serif'; x.fillText('Lo jugamos a partes iguales:', 54, 432);
    const C = [54, 262, 560], y0 = 500, fh = 86;
    x.font = '700 25px DejaVu Sans Mono, monospace'; x.fillStyle = '#6b7280'; ['NOMBRE', 'DNI', 'PARTE'].forEach((c, k) => x.fillText(c, C[k], y0));
    x.strokeStyle = '#d1d5db'; x.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      const y = y0 + 58 + i * fh; x.beginPath(); x.moveTo(54, y + 34); x.lineTo(714, y + 34); x.stroke();
      if (i < e.filas) { x.fillStyle = '#111827'; x.font = 'italic 700 44px Inter, sans-serif'; x.fillText(NOMBRES[i], C[0], y); }
      if (i < e.dni) { x.fillStyle = '#374151'; x.font = '700 34px DejaVu Sans Mono, monospace'; x.fillText('••••••••-' + LETRAS[i], C[1], y); }
      if (i < e.partes) { x.fillStyle = '#b45309'; x.font = '900 46px Inter, sans-serif'; x.fillText('25 %', C[2], y); }
    }
    x.fillStyle = '#6b7280'; x.font = '700 25px DejaVu Sans Mono, monospace'; x.fillText('FIRMAS', 54, 908);
    for (let k = 0; k < e.firmas; k++) garabato(x, 120 + k * 166, 968, k);
    x.fillStyle = '#374151'; x.font = 'italic 600 30px Inter, sans-serif'; x.textAlign = 'right'; x.fillText('13-12-2026', 714, 1040);
    hojaL.tx.needsUpdate = true;
  }
  const mBordeH = new T.MeshBasicMaterial({ color: 0xd8d8d2, toneMapped: false });
  const hoja = new T.Mesh(new T.BoxGeometry(HOJA.W, HOJA.H, 0.008), [mBordeH, mBordeH, mBordeH, mBordeH, new T.MeshBasicMaterial({ map: hojaL.tx, toneMapped: false }), new T.MeshBasicMaterial({ color: 0xf1f1ec, toneMapped: false })]);
  hoja.rotation.order = 'YXZ'; hoja.castShadow = true; hoja.visible = false; S.add(hoja);
  // o = { x, y, z, rx, ry, rz, esc, filas, dni, partes, firmas, brillo }
  function hojaFirmada(o) { pintaHoja(o); hoja.visible = true; hoja.position.set(o.x, o.y, o.z); hoja.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); hoja.scale.setScalar(Math.max(0.001, o.esc || 1));
    hoja.material[4].color.setScalar(o.brillo == null ? 1 : o.brillo); }
  // Barra de luz de la fotocopiadora (pasa por delante de la hoja)
  const barra = new T.Mesh(new T.PlaneGeometry(1.15, 0.07), new T.MeshBasicMaterial({ color: 0xbfffee, transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false }));
  barra.rotation.order = 'YXZ'; barra.visible = false; S.add(barra);
  function barraLuz(o) { barra.visible = (o.op || 0) > 0.01; barra.position.set(o.x, o.y, o.z); barra.rotation.set(o.rx || 0, o.ry || 0, 0); barra.scale.setScalar(o.esc || 1); barra.material.opacity = o.op || 0; }

  // ——— cuatro columnas del Gordo de un décimo (400.000 €): una por persona (100.000 € = 2 m) ———
  // Cada una: franja exenta (10 %), tramo medio y lámina del 20 % del exceso (18 %); «mito»: franja del 40 % (40.000 por persona).
  const colG = grupo(), HC = 2.0, CW = 0.42, CD = 0.34, YEX = HC * 0.1, LAM = (HC - YEX) * 0.2, YMITO = HC * 0.4;
  const cols = Array.from({ length: 4 }, () => {
    const g = new T.Group(); colG.add(g);
    const mB = mat(0xe8edf4, { roughness: 0.45 }), mM = mat(0xe8edf4, { roughness: 0.45 }), mL = mat(0xe8edf4, { roughness: 0.45 });
    const mF = new T.MeshStandardMaterial({ color: AMBH, emissive: AMBH, emissiveIntensity: 0.6, transparent: true, opacity: 0.5, depthWrite: false });
    const b = pieza(g, new T.BoxGeometry(CW, 1, CD), mB, 0, 0, 0), md = pieza(g, new T.BoxGeometry(CW, 1, CD), mM, 0, 0, 0), l = pieza(g, new T.BoxGeometry(CW, 1, CD), mL, 0, 0, 0);
    const f = pieza(g, new T.BoxGeometry(CW + 0.07, 1, CD + 0.07), mF, 0, 0, 0); f.castShadow = false;
    return { g, b, md, l, f, mB, mM, mL, mF };
  });
  const GRIS_C = new T.Color(0xe8edf4);
  // o = { crece, abre, ex, mito, mitoRoja, mitoBaja, roja, separa, turq }
  function columnas(o) {
    colG.visible = true; colG.position.set(o.x || 0, 0, o.z || 0); colG.rotation.y = o.rot || 0;
    const h = Math.max(0.001, o.crece == null ? 1 : o.crece) * HC, yb = Math.min(h, YEX), ym = Math.max(0, Math.min(h, HC - LAM) - YEX), yl = Math.max(0, h - (HC - LAM));
    const ab = o.abre || 0, ex = o.ex || 0, tq = o.turq || 0, roj = o.roja || 0, sep = o.separa || 0, mi = o.mito || 0;
    cols.forEach((c, i) => {
      c.g.position.set((i - 1.5) * (CW + 0.004 + 0.24 * ab), 0, 0);
      c.b.scale.y = Math.max(yb, 0.001); c.b.position.y = yb / 2;
      c.md.visible = ym > 0.001; c.md.scale.y = Math.max(ym, 0.001); c.md.position.y = YEX + ym / 2;
      c.l.visible = yl > 0.001 && sep < 0.99; c.l.scale.y = Math.max(yl, 0.001); c.l.position.set(0.35 * sep + 1.3 * sep * sep, HC - LAM + yl / 2 + 0.12 * Math.sin(PI * sep), -0.9 * sep); c.l.rotation.set(0.4 * sep, 0, -0.9 * sep);
      c.mB.color.copy(GRIS_C).lerp(W.color(AMBH), ex).lerp(W.color(TURQH), tq); c.mB.emissive.set(0x000000).lerp(W.color(AMBH), 0.5 * ex).lerp(W.color(TURQH), 0.45 * tq);
      c.mM.color.copy(GRIS_C).lerp(W.color(TURQH), tq); c.mM.emissive.set(0x000000).lerp(W.color(TURQH), 0.45 * tq);
      c.mL.color.copy(GRIS_C).lerp(W.color(ROJOH), roj); c.mL.emissive.set(0x000000).lerp(W.color(ROJOH), 0.55 * roj);
      // franja del mito: de 40 % baja al 10 % (o se queda) y pasa de ámbar a rojo
      const hm = lerp(YMITO, YEX, o.mitoBaja || 0);
      c.f.visible = mi > 0.01; c.f.scale.y = hm + 0.04; c.f.position.y = hm / 2; c.mF.opacity = 0.45 * mi;
      c.mF.color.set(AMBH).lerp(W.color(ROJOH), o.mitoRoja || 0); c.mF.emissive.copy(c.mF.color);
    });
    return { HC, YEX, LAM, YMITO, CW, paso: CW + 0.004 + 0.24 * ab };
  }

  // ——— halos (destellos y brillo del premio) ———
  const halos = Array.from({ length: 6 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: haloTx, color: 0xfff1d0, blending: T.AdditiveBlending, depthWrite: false, transparent: true })); s.visible = false; S.add(s); return s; });
  function halo(i, o) { const s = halos[i]; s.visible = (o.op || 0) > 0.01; s.position.set(o.x, o.y, o.z); s.scale.setScalar(o.esc || 1); s.material.opacity = o.op || 0; s.material.color.copy(W.color(o.color == null ? 0xfff1d0 : o.color)); }

  function apagar() { objs.forEach(g => { g.visible = false; }); tiras.forEach(t => { t.g.visible = false; }); [billetes, halos].forEach(a => a.forEach(m => { m.visible = false; })); marca.visible = false; hoja.visible = false; barra.visible = false; apagon(1, 0); }
  return { tira, decimo, centroTira, local, sello, marcaSuelo, billete, hojaFirmada, barraLuz, columnas, halo, apagon, apagar, HOJA };
})();
W3.X = X3;

// ——— brazos y manos de un maniquí (como en extenso-loteria-es.js). qa: 0 = como andar(), 1 = pose; qp: 0 = arriba, 1 = al pecho ———
function brazos(a, qa, qp) {
  const ax = -2.75 * (1 - qp) - 0.95 * qp, az = -0.1 * (1 - qp) - 0.2 * qp, cx = -0.15 * (1 - qp) - 1.15 * qp;
  [[a.izq, -1], [a.der, 1]].forEach(([b, sg]) => {
    b.hombro.rotation.x = lerp(b.hombro.rotation.x, ax, qa); b.hombro.rotation.z = lerp(b.hombro.rotation.z, sg * az, qa); b.codo.rotation.x = lerp(b.codo.rotation.x, cx, qa);
  });
}
function manos(hx, hz, g, qp, esc, y) { const ly = (2.2 * (1 - qp) + 1.5 * qp) * (esc || 1.06) / 1.06, lz = (0.3 * (1 - qp) + 0.62 * qp) * (esc || 1.06) / 1.06; return [hx + Math.sin(g) * lz, ly + (y || 0), hz + Math.cos(g) * lz]; }
// Tira j en las manos del maniquí i (qp = postura de los brazos)
function tiraEnManos(W, i, qp, pos) { const a = W.gente[i], x = pos ? pos[0] : CUATRO[i][0], z = pos ? pos[1] : CUATRO[i][1], g = pos ? pos[2] : GIRO4[i], m = manos(x, z, g, qp, a.esc, 0);
  return { x: m[0] + Math.sin(g) * 0.04, y: m[1] + 0.1 * qp + 0.2 * (1 - qp), z: m[2] + Math.cos(g) * 0.04, rx: lerp(-0.12, -0.38, qp), ry: g, rz: 0 }; }
const mezclaPose = (A, B, u) => ({ x: lerp(A.x, B.x, u), y: lerp(A.y, B.y, u), z: lerp(A.z, B.z, u), rx: lerp(A.rx, B.rx, u), ry: angulo(A.ry, B.ry, u), rz: lerp(A.rz || 0, B.rz || 0, u) });

// ——— el gancho (escena 0 y cola del bucle). tau = tiempo de la escena 0 (negativo en la cola) ———
// 0,00 s el décimo cae girando hacia ocho manos · 0,30 s se rompe en cuatro tiras · 0,62 s cada tira llega a unas manos ·
// 0,64 s el sello rojo golpea el suelo («DONACIÓN») · 0,8–1,25 s bajan los brazos con su tira · la cámara se abre y gira.
const G0 = { TR: 0.30, TL: 0.62, TI: 0.64 };
const D0 = [0, 2.0, 0.22], MARCA = [0, 0.2];
function poseDec(tau) {
  const d = Math.max(0, G0.TR - tau);
  return { x: D0[0] + 0.05 * Math.sin(tau * 2.1), y: D0[1] + 1.5 * d * d + 0.45 * d, z: D0[2] + 0.15 * d, rx: -0.1 + 0.16 * Math.sin(tau * 3.1 + 0.5), ry: 0.3 * Math.sin(tau * 2.4 + 0.3), rz: 0.08 * Math.sin(tau * 3.7) };
}
function camGancho(tau, m0, m1) {
  const pd = poseDec(Math.min(tau, G0.TR)), Lc = [pd.x * 0.5, pd.y - 0.12, pd.z - 0.35], dd = 3.95 - 0.3 * tramo(tau, -0.6, 0.42);
  const Pc = [Lc[0] + 0.14 * dd / 3.35, Lc[1] + 0.2, Lc[2] + dd];
  const PW = [0, 3.5, 5.9], LW = [0, 0.78, -0.1];
  let P, L;
  if (tau < 0.42) { P = Pc; L = Lc; }
  else if (tau < 1.0) { const u = sale(tramo(tau, 0.42, 1.0)); P = mezcla(Pc, PW, u); L = mezcla(Lc, LW, u); }
  else if (tau < m1) { const u = tramo(tau, 1.0, Math.max(1.5, m1)), a = 0.32 * suave(u); P = [5.9 * Math.sin(a), 3.5 - 0.2 * u, 5.9 * Math.cos(a)]; L = [0.1 * u, 0.78, -0.1]; }
  else { const u = suave(tramo(tau, m1, m1 + 1.2)), v = tramo(tau, m1 + 1.2, m1 + 4), a0 = 0.32, P0 = [5.9 * Math.sin(a0), 3.3, 5.9 * Math.cos(a0)], P1 = [0.7 - 0.3 * v, 3.0 - 0.2 * v, 4.4 - 0.25 * v];
    P = mezcla(P0, P1, u); L = mezcla([0.1, 0.78, -0.1], [0.05, 0.55, -0.1], u); }
  // sacudidas: el corte (pequeña) y el golpe del sello (grande)
  const sh = (tau > G0.TR ? 0.05 * Math.exp(-(tau - G0.TR) * 12) : 0) + (tau > G0.TI ? 0.16 * Math.exp(-(tau - G0.TI) * 9) : 0);
  return { P: [P[0] + sh * Math.sin(tau * 83), P[1] + sh * Math.cos(tau * 71), P[2]], L };
}
// Los cuatro con su tira: brazos arriba hasta TB0, al pecho en TB1. qpFin fuerza la postura (escenas siguientes).
function cuatroConTiras(W, X, t, tau, o) {
  o = o || {};
  const qp = o.qp != null ? o.qp : 0.5 + 0.5 * suave(tramo(tau, 0.75, 1.15));
  const colores = o.colores || [], tintes = o.tintes || [];
  W.multitud(t, { directo: (i) => i < 4 ? Object.assign({ x: CUATRO[i][0], z: CUATRO[i][1], rot: GIRO4[i] }, colores[i] || {}) : { x: -60, z: -60, esc: 0 } });
  for (let i = 0; i < 4; i++) brazos(W.gente[i], o.qa ? o.qa[i] : 1, o.qps ? o.qps[i] : qp);
  if (o.sinTiras) return;
  const pd = poseDec(tau);
  for (let j = 0; j < 4; j++) {
    if (o.oculta && o.oculta[j]) continue;
    let pose;
    if (tau < G0.TR) { const p = X.centroTira(pd, j); pose = Object.assign({}, pd, { x: p[0], y: p[1], z: p[2] }); }
    else {
      const fin = tiraEnManos(W, j, o.qps ? o.qps[j] : qp), lado = j - 1.5;
      if (tau < G0.TL) {
        // 0,30–0,44 s: se abren en abanico (huecos y giro hacia fuera); 0,40–0,62 s: vuelan a las manos tendidas
        const pR = poseDec(tau), ab = sale(tramo(tau, G0.TR, G0.TR + 0.14)), c = X.centroTira(Object.assign({}, pR, { gap: 0.13 * ab }), j);
        const abanico = Object.assign({}, pR, { x: c[0] + 0.06 * lado * ab, y: c[1] + 0.05 * ab, z: c[2], rz: pR.rz - 0.16 * lado * ab, ry: pR.ry + 0.12 * lado * ab });
        const u = tramo(tau, G0.TR + 0.1, G0.TL), e = sale(u), fin0 = tiraEnManos(W, j, 0.5);
        pose = mezclaPose(abanico, fin0, e); pose.y += 0.18 * Math.sin(u * PI); pose.rz += -0.35 * lado * Math.sin(u * PI); pose.esc = lerp(1, 1.2, e);
      } else pose = Object.assign(fin, { esc: 1.2 });
    }
    X.tira(j, Object.assign(pose, { color: tintes[j] }));
  }
}
function gancho(W, X, t, tau, m0, m1, mPop, m2) {
  const cm = camGancho(tau, m0, m1); W.camara(cm.P[0], cm.P[1], cm.P[2], cm.L[0], cm.L[1], cm.L[2]);
  // el décimo y los cuatro (en «toca el Gordo» las tiras brillan)
  const oro = tau > m0 ? sale(tramo(tau, m0, m0 + 0.35)) * (1 - 0.6 * tramo(tau, m0 + 1.0, m0 + 2.0)) : 0;
  const roja = m2 != null && tau > m2 ? sale(tramo(tau, m2, m2 + 0.3)) : 0;
  cuatroConTiras(W, X, t, tau, { tintes: [0, 1, 2, 3].map((j) => roja > 0.5 && j !== COBRA ? 0xffb0a8 : oro > 0.02 ? 0xffe2a0 : 0xffffff) });
  for (let j = 0; j < 4; j++) { const p = tiraEnManos(W, j, 1), rj = j !== COBRA ? roja : 0, op = Math.max(0.75 * oro * (1 - rj), 0.7 * rj);
    if (op > 0.02) X.halo(j, { x: p.x, y: p.y, z: p.z - 0.15, esc: 1.5, op, color: rj > 0.5 ? 0xf87171 : OROH }); }
  // destello del corte
  if (tau >= G0.TR && tau < G0.TR + 0.5) X.halo(4, { x: D0[0], y: D0[1], z: D0[2] - 0.2, esc: 2.4, op: 0.55 * Math.exp(-(tau - G0.TR) * 9), color: 0xffe2a0 });
  // el sello: cae, golpea en TI, se aplasta y vuelve a subir
  const H0 = 7.5;
  if (tau > G0.TI - 0.26 && tau < 1.7) {
    let y, ap = 1;
    if (tau < G0.TI) { const u = tramo(tau, G0.TI - 0.26, G0.TI); y = H0 * (1 - u * u); }
    else { const r = tramo(tau, G0.TI + 0.12, 1.7); y = 0.02 + 9 * r * r; ap = 1 - 0.18 * Math.sin(tramo(tau, G0.TI, G0.TI + 0.12) * PI); }
    X.sello({ x: MARCA[0], y, z: MARCA[1], ry: -0.12, esc: 1, aplasta: ap });
  }
  if (tau >= G0.TI) {
    const pulso = mPop != null && tau > mPop ? 0.12 * Math.sin(tramo(tau, mPop, mPop + 0.4) * PI) : 0;
    X.marcaSuelo({ x: MARCA[0], z: MARCA[1], rz: 0.12, esc: 1 + 0.22 * (1 - sale(tramo(tau, G0.TI, G0.TI + 0.22))) + pulso });
    X.halo(5, { x: MARCA[0], y: 0.15, z: MARCA[1], esc: 3.6, op: 0.75 * Math.exp(-(tau - G0.TI) * 5) + 0.5 * (pulso > 0 ? pulso / 0.12 : 0), color: 0xf87171 });
  }
}
`;

// Capa 2D: rótulos de 2–4 palabras en el tercio de abajo (y ≈ 1.290–1.395 px) y una nota pequeña abajo a la izquierda.
const nota = (txt, cls = '') => `<div class="nota ${cls}">${txt}</div>`;
const ESCENAS = [
  // 0 · Gancho: «UN DÉCIMO ENTRE 4» ya puesto; con el golpe del sello (0,64 s) cae encima «SIN PAPEL: DONACIÓN» (sello rojo).
  { html: () => `<div class="rt" data-t="translateX(-50%)" style="top:1395px">UN DÉCIMO <span class="a">ENTRE 4</span></div>
      <div class="rt sello" style="top:1380px">SIN PAPEL: <span class="r">¿DONACIÓN?</span></div>`,
    anim: function (s, e, el) { const r = el.querySelectorAll('.rt'); ver(r[0], s, -1, 0.66);
      const g = tramo(s, 0.62, 0.8), st = r[1]; st.style.opacity = s >= 0.62 ? Math.min(1, g * 3) : 0;
      st.style.transform = 'translateX(-50%) rotate(-4deg) scale(' + (1 + 0.7 * Math.pow(1 - g, 2)) + ')'; } },
  // 1 · El que cobra se queda el décimo entero; los billetes de 82.000 llegan a los otros tres con el sello «DONACIÓN».
  { html: () => `<div class="rt amb p" data-t="translateX(-50%)">TODO, PARA <span class="a">QUIEN COBRA</span></div>
      <div class="rt roja p" data-t="translateX(-50%)">PAGA <span class="r">QUIEN RECIBE</span></div>
      <div class="rt amb" data-t="translateX(-50%)">SEGÚN <span class="a">SU COMUNIDAD</span></div>
      ${nota('Ley 29/1987 (ISD), art. 5: paga quien recibe la donación.<br>Ley 22/2009, arts. 32 y 48: rige su comunidad autónoma')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.0, m1 = M[1] != null ? M[1] : 2.6, m2 = M[2] != null ? M[2] : 3.9, m3 = M[3] != null ? M[3] : 5.0;
      const r = el.querySelectorAll('.rt'); ver(r[0], s, m0 + 0.2, m2); ver(r[1], s, m2 + 0.1, m3); ver(r[2], s, m3 + 0.15); ver(el.querySelector('.nota'), s, m2); } },
  // 2 · La pregunta: apagón, el décimo bajo el foco y sus cuatro partes que se encienden.
  { html: () => `<div class="rt amb" data-t="translateX(-50%)">¿CÓMO SE <span class="a">DEMUESTRA</span>?</div>`,
    anim: function (s, e, el) { ver(el.querySelector('.rt'), s, 0.25); } },
  // 3 · La hoja: «ANTES DEL 22», fotocopia, nombre, DNI, parte y firmas; al cobrar, los cuatro identificados.
  { html: () => `<div class="cal"><small>ANTES DEL</small><b>22</b><i>DIC</i></div>
      <div class="rt amb p" data-t="translateX(-50%)">FIRMADA <span class="a">POR LOS 4</span></div>
      <div class="rt turq" data-t="translateX(-50%)">LOS 4, <span class="t">IDENTIFICADOS</span></div>
      ${nota('Banco de España: constancia previa con nombres, DNI,<br>porcentaje, fecha y firmas. AEAT: identificar a cada ganador')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 0.9, m4 = M[4] != null ? M[4] : 4.1, m5 = M[5] != null ? M[5] : 5.5, m6 = M[6] != null ? M[6] : 6.3;
      const m1 = M[1] != null ? M[1] : 2.2, r = el.querySelectorAll('.rt'); ver(el.querySelector('.cal'), s, 0.15, m1 + 0.1); ver(r[0], s, m4 + 0.1, m5 - 0.05); ver(r[1], s, m6 + 0.15); ver(el.querySelector('.nota'), s, m0, m5 - 0.05); } },
  // 4 · Las cuatro columnas del Gordo: 40.000 exentos por décimo, no por persona; 10.000 cada uno; 18.000 de impuesto; quedan 82.000.
  { html: () => `<div class="rt amb p" data-t="translateX(-50%)">40.000 EXENTOS <span class="a">POR DÉCIMO</span></div>
      <div class="rt roja" data-t="translateX(-50%)"><span class="r">NO</span> POR PERSONA</div>
      <div class="rt amb" data-t="translateX(-50%)"><span class="a">10.000 €</span> CADA UNO</div>
      <div class="rt roja p" data-t="translateX(-50%)">20 %: <span class="r">−18.000 €</span> CADA UNO</div>
      <div class="rt turq" data-t="translateX(-50%)"><span class="t">82.000 €</span> CADA UNO</div>
      ${nota('Ley 35/2006 (IRPF), disp. adic. 33.ª y DGT V1519-24:<br>40.000 € exentos por décimo, prorrateados; 20 % del resto')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 0.5, m1 = M[1] != null ? M[1] : 1.8, m2 = M[2] != null ? M[2] : 2.7, m3 = M[3] != null ? M[3] : 3.6, m4 = M[4] != null ? M[4] : 4.7;
      const g = e.seg[0], t82 = g.res[1] ? g.res[1].ini : m4 + 1.6, r = el.querySelectorAll('.rt');
      ver(r[0], s, m0 + 0.2, m2); ver(r[1], s, m2 + 0.1, m3); ver(r[2], s, m3 + 0.1, m4); ver(r[3], s, m4 + 0.35, t82); ver(r[4], s, t82 + 0.1); ver(el.querySelector('.nota'), s, m0 + 0.2); } },
  // 5 · Cierre: «HOY», la hoja firmada en manos del maniquí turquesa; «Sin papel, el premio es de uno». Cola: el fotograma 0.
  { html: () => `<div class="cal hoy"><small>PARA</small><b>HOY</b></div>
      <div class="rt turq p" data-t="translateX(-50%)">HOY: <span class="t">FOTOCOPIA FIRMADA</span></div>
      <div class="rt roja p" data-t="translateX(-50%)">SIN PAPEL, <span class="r">ES DE UNO</span></div>
      <div class="rt" data-t="translateX(-50%)" style="top:1395px">UN DÉCIMO <span class="a">ENTRE 4</span></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.0, m1 = M[1] != null ? M[1] : 2.6;
      const D = e.fin - e.ini, cola = D - 0.55, r = el.querySelectorAll('.rt');
      ver(el.querySelector('.cal'), s, m0 - 0.05, m1 - 0.05); ver(r[0], s, m0 + 0.3, m1 - 0.05); ver(r[1], s, m1 + 0.1, cola);
      r[2].style.opacity = s >= cola ? 1 : 0; r[2].style.transform = 'translateX(-50%)'; } }
];

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar();
  const D = e.fin - e.ini, M = e.seg.flatMap(g => g.marcas), res = e.seg.flatMap(g => g.res);
  const mk = (j, def) => (M[j] != null ? M[j] : def);
  const q = (a, d) => sale(tramo(s, a, a + (d || 0.45)));
  const cam = (P, L) => W.camara(P[0], P[1], P[2], L[0], L[1], L[2]);
  const AMB = '#f5b94a', ROJO = '#f87171', BLANCO = '#e2e8f0', TURQ = '#5eead4';
  const fuera = { x: -60, z: -60, esc: 0 };

  if (k === 0) {
    gancho(W, X, t, s, mk(0, 1.6), mk(1, 2.9), mk(3, 4.5), mk(2, 3.7));
    return;
  }
  if (k === 1) {
    // Hasta m0, los cuatro con su tira. En m0 las tres tiras vuelan al que cobra (se enciende en ámbar; los demás se apagan).
    // En m1 salen de él tres billetes de 82.000 hacia los demás; al llegar llevan el sello «DONACIÓN» y quien lo recibe se vuelve rojo.
    // En m3, «¿ %?» encima de cada uno (el tipo depende de su comunidad: no se da ninguno).
    const m0 = mk(0, 1.0), m1 = mk(1, 2.6), m2 = mk(2, 3.9), m3 = mk(3, 5.0);
    const junta = q(m0, 0.7), otros = [0, 2, 3];
    const colores = [0, 1, 2, 3].map((i) => {
      if (i === COBRA) return { color: AMBH, cq: 0.85 * q(m0 + 0.4, 0.4), brillo: 0.35 };
      const j = otros.indexOf(i), llega = q(m1 + 0.75 + 0.15 * j, 0.25);
      return { color: GRISO, cq: 0.75 * q(m0 + 0.3, 0.4) * (1 - llega), color2: ROJOH, c2q: 0.85 * llega, brillo: 0.35 };
    });
    W.multitud(t, { directo: (i) => i < 4 ? Object.assign({ x: CUATRO[i][0], z: CUATRO[i][1], rot: GIRO4[i] }, colores[i]) : fuera });
    // brazos: el que cobra sujeta el décimo; los otros bajan los brazos y los suben para coger su billete
    const qpC = 1 - suave(tramo(s, m0 + 0.1, m0 + 0.7));   // el que cobra levanta los brazos con el décimo entero
    for (let i = 0; i < 4; i++) {
      if (i === COBRA) { brazos(W.gente[i], 1, qpC); continue; }
      const j = otros.indexOf(i), coge = q(m1 + 0.5 + 0.15 * j, 0.3);
      brazos(W.gente[i], Math.max(1 - q(m0 + 0.1, 0.5), coge), 1);
    }
    // tiras: de las manos de cada uno a las del que cobra (décimo entero, en alto)
    const mC = tiraEnManos(W, COBRA, qpC), dC = { x: mC.x, y: mC.y + 0.04, z: mC.z, rx: mC.rx, ry: mC.ry, rz: 0, esc: 1.0 };
    for (let j = 0; j < 4; j++) {
      const ini = tiraEnManos(W, j, 1), c = X.centroTira(dC, j), fin = Object.assign({}, dC, { x: c[0], y: c[1], z: c[2] });
      const u = j === COBRA ? junta : tramo(s, m0 + 0.06 * j, m0 + 0.06 * j + 0.65), ev = sale(u);
      const p = mezclaPose(ini, fin, ev); if (j !== COBRA) { p.y += 0.45 * Math.sin(u * PI); p.ry += 2 * PI * ev * (j < COBRA ? 1 : -1); }
      X.tira(j, Object.assign(p, { esc: lerp(1.2, 1.0, ev), color: q(m0 + 0.6, 0.3) > 0.5 ? 0xffe6b0 : 0xffffff }));
    }
    if (junta > 0.9) X.halo(0, { x: dC.x, y: dC.y, z: dC.z - 0.2, esc: 2.0, op: 0.6 * q(m0 + 0.6, 0.3) * (1 - 0.5 * q(m1, 0.4)), color: OROH });
    // billetes de 82.000 hacia los otros tres
    otros.forEach((i, j) => {
      const t0 = m1 + 0.12 * j; if (s < t0) return;
      const u = tramo(s, t0, t0 + 0.8), ev = suave(u), dest = tiraEnManos(W, i, 1);
      const p = mezcla([dC.x, dC.y + 0.1, dC.z + 0.1], [dest.x, dest.y + 0.05, dest.z + 0.05], ev); p[1] += 0.7 * Math.sin(u * PI);
      const llega = s >= t0 + 0.8, pop = 1 + 0.25 * Math.sin(tramo(s, t0 + 0.8, t0 + 1.15) * PI);
      X.billete(j, { tipo: llega ? 'don' : '82', x: p[0], y: p[1], z: p[2], rx: lerp(-0.2, -0.4, ev), ry: lerp(GIRO4[COBRA], GIRO4[i], ev) + 2 * PI * ev, esc: 0.62 * pop });
      if (llega) X.halo(1 + j, { x: dest.x, y: dest.y + 0.05, z: dest.z - 0.1, esc: 1.5, op: 0.55 * Math.exp(-(s - t0 - 0.8) * 3), color: 0xf87171 });
      // «¿ %?»: cuánto pagan depende de su comunidad
      if (s > m3 + 0.15 * j) W.rotulo('pct' + j, '¿ % ?', CUATRO[i][0], 2.08, CUATRO[i][1], q(m3 + 0.15 * j, 0.3), AMB, 0.28);
    });
    // cámara: de frente al grupo, se acerca al que cobra y sigue a los billetes
    let P, L;
    if (s < m1) { const u = suave(tramo(s, 0, m1)); P = mezcla([0.9, 2.9, 5.5], [-0.1, 2.7, 5.0], u); L = mezcla([0, 1.15, -0.4], [-0.2, 1.55, -0.6], u); }
    else if (s < m3) { const u = suave(tramo(s, m1, m1 + 1.1)), v = tramo(s, m1 + 1.1, m3); P = mezcla([-0.1, 2.7, 5.0], [1.2 - 0.3 * v, 2.9, 5.7], u); L = mezcla([-0.2, 1.55, -0.6], [0.05, 1.45, -0.5], u); }
    else { const u = sale(tramo(s, m3, D)); P = mezcla([0.9, 2.9, 5.7], [0.1, 3.1, 6.3], u); L = mezcla([0.05, 1.45, -0.5], [0, 1.4, -0.5], u); }
    cam(P, L);
    return;
  }
  if (k === 2) {
    // Apagón: el décimo entero bajo el foco, girando; los cuatro en la sombra. En «de los cuatro» se separan sus partes y se encienden.
    const tc = res[0] ? res[0].ini : mk(0, 1.0);
    X.apagon(0.13, 7.5, 0, 0);
    const gap = 0.07 * q(tc - 0.1, 0.35), pd = { x: 0, y: 1.55 + 0.04 * Math.sin(s * 2.6), z: 0, rx: -0.05, ry: -0.5 + 0.55 * s / Math.max(D, 1), rz: 0, esc: 1.2, gap };
    X.decimo(Object.assign({}, pd, { colores: [0, 1, 2, 3].map(j => q(tc + 0.12 * j, 0.2) > 0.5 ? 0xffd27a : 0xffffff) }));
    for (let j = 0; j < 4; j++) { const c = X.centroTira(pd, j); X.halo(j, { x: c[0], y: c[1], z: c[2] - 0.25, esc: 1.4, op: 0.6 * q(tc + 0.12 * j, 0.25), color: AMBH }); }
    const anillo = [[-1.35, -0.5], [-0.5, -1.35], [0.5, -1.35], [1.35, -0.5]];
    W.multitud(t, { directo: (i) => i < 4 ? { x: anillo[i][0], z: anillo[i][1], rot: Math.atan2(-anillo[i][0], -anillo[i][1]), color: AMBH, cq: 0.6 * q(tc + 0.12 * i, 0.25), brillo: 0.4 } : fuera });
    const u = suave(tramo(s, 0, D)), a = 0.5 - 0.75 * u, r = 4.3 - 0.4 * u;
    cam([r * Math.sin(a), 1.75 - 0.15 * u, r * Math.cos(a)], [0, 1.4, 0]);
    return;
  }
  if (k === 3) {
    const m0 = mk(0, 0.9), m1 = mk(1, 2.2), m2 = mk(2, 2.7), m3 = mk(3, 3.1), m4 = mk(4, 4.1), m5 = mk(5, 5.5), m6 = mk(6, 6.3);
    if (s < m5) {
      // La hoja: el décimo entra girando; en m0 la luz de la fotocopiadora lo copia y sale la hoja; se rellena fila a fila; firmas en m4.
      const HP = { x: 0, y: 1.45, z: 0 };
      const sale0 = q(m0 + 0.2, 0.5);
      if (s < m0 + 0.5) {
        const ent = sale(tramo(s, 0, 0.7)), pd = { x: lerp(0.55, 0, ent), y: HP.y + 0.35 + 0.35 * (1 - ent), z: 0.2, rx: -0.15, ry: 1.1 * (1 - ent) + 0.05 * Math.sin(s * 2), rz: 0.3 * (1 - ent), esc: 0.85 };
        X.decimo(pd);
        if (s > m0 - 0.1) X.barraLuz({ x: 0, y: pd.y + 0.45 - 0.9 * tramo(s, m0 - 0.1, m0 + 0.35), z: 0.24, op: 0.95 * Math.sin(tramo(s, m0 - 0.1, m0 + 0.4) * PI), esc: 1.2 });
      }
      const fl = (a, n) => Math.min(4, Math.floor(tramo(s, a, a + 0.5) * 4 + (s >= a ? 1 : 0)));
      if (s > m0 + 0.2) {
        const firmas = s >= m4 ? Math.min(4, 1 + Math.floor((s - m4) / 0.14)) : 0;
        X.hojaFirmada({ x: HP.x, y: HP.y - 0.25 * (1 - sale0), z: HP.z, rx: -0.08, ry: 0.1 * Math.sin(s * 0.8), rz: 0.04 * (1 - sale0), esc: 0.8 * (0.55 + 0.45 * sale0),
          filas: fl(m1, 4), dni: fl(m2, 4), partes: fl(m3, 4), firmas });
        if (s >= m4) X.halo(0, { x: 0.05, y: HP.y - 0.42, z: 0.2, esc: 1.6, op: 0.4 * Math.sin(tramo(s, m4, m4 + 0.8) * PI), color: 0x93c5fd });
      }
      // cámara: la hoja entera → se acerca a la tabla mientras se rellena → se abre con las firmas
      let P, L;
      if (s < m1) { const u = suave(tramo(s, 0, m1)); P = mezcla([0.45, 1.6, 3.4], [0.2, 1.45, 3.0], u); L = mezcla([0, 1.42, 0], [0, 1.33, 0], u); }
      else if (s < m4) { const u = suave(tramo(s, m1, m1 + 0.6)), v = tramo(s, m1 + 0.6, m4); P = mezcla([0.2, 1.45, 3.0], [0.06 - 0.06 * v, 1.3, 1.95 - 0.08 * v], u); L = mezcla([0, 1.33, 0], [0.02, 1.17, 0], u); }
      else { const u = suave(tramo(s, m4, m4 + 0.6)), v = tramo(s, m4 + 0.6, m5); P = mezcla([0, 1.3, 1.87], [-0.3 - 0.1 * v, 1.45, 3.1 + 0.1 * v], u); L = mezcla([0.02, 1.17, 0], [0, 1.29, 0], u); }
      cam(P, L);
      W.multitud(t, { directo: () => fuera });
      return;
    }
    // Al cobrar: los cuatro en fila ante la puerta turquesa (la ventanilla) se encienden uno a uno con su 25 %.
    const fila = [-1.35, -0.45, 0.45, 1.35];
    W.puerta({ x: 0, z: -1.6, luz: 0.85, color: TURQH, cq: 1 });
    W.multitud(t, { directo: (i) => i < 4 ? { x: fila[i], z: 0.15 + (i % 2) * 0.12, rot: 0.06 * (i - 1.5), color: TURQH, cq: q(m6 + 0.18 * i, 0.25), brillo: 0.4 } : fuera });
    for (let i = 0; i < 4; i++) { if (s > m6 + 0.18 * i) W.rotulo('p25' + i, '25 %', fila[i], 2.2, 0.15 + (i % 2) * 0.12, q(m6 + 0.18 * i, 0.25), TURQ, 0.3); }
    const u = tramo(s, m5, D); cam([-0.6 + 1.0 * u, 2.8, 7.9 - 0.3 * u], [0.1 * u, 1.05, -0.2]);
    return;
  }
  if (k === 4) {
    // Las cuatro columnas (100.000 € cada una) juntas son el Gordo de un décimo. m0: la franja exenta (10 %) de todo el décimo;
    // m2 («no por persona»): se separan y aparece la franja del mito (40 % en cada una) que se pone roja y baja al 10 %;
    // m3: 10.000 cada uno; m4: la lámina roja del 20 % del exceso sale de cada una; en «82.000» lo que queda se vuelve turquesa.
    const m0 = mk(0, 0.5), m1 = mk(1, 1.8), m2 = mk(2, 2.7), m3 = mk(3, 3.6), m4 = mk(4, 4.7), t82 = res[1] ? res[1].ini : m4 + 1.6;
    const c = X.columnas({ crece: sale(tramo(s, 0, 0.6)), abre: suave(tramo(s, m2, m2 + 0.5)), ex: q(m0 + 0.1, 0.35), mito: q(m2 + 0.1, 0.25) * (1 - tramo(s, m3 - 0.1, m3 + 0.25)),
      mitoRoja: q(m2 + 0.45, 0.3), mitoBaja: suave(tramo(s, m2 + 0.6, m3)), roja: q(m4 + 0.1, 0.3), separa: tramo(s, m4 + 0.9, m4 + 1.6), turq: q(t82 - 0.05, 0.35) });
    W.rotulo('d400', 'UN DÉCIMO: 400.000 €', 0, 1.2, 0.45, q(0.15, 0.3) * (1 - tramo(s, m2 - 0.1, m2 + 0.2)), BLANCO, 0.26);
    W.rotulo('ex40', '40.000 € EXENTOS', 0, c.YEX / 2 + 0.03, 0.45, q(m0 + 0.15, 0.3) * (1 - tramo(s, m2 - 0.1, m2 + 0.2)), AMB, 0.2);
    if (s > m2 + 0.1 && s < m3 + 0.3) W.rotulo('mito', '¿40.000 CADA UNO?', 0, c.YMITO + 0.35, 0.3, q(m2 + 0.1, 0.25) * (1 - tramo(s, m3 - 0.1, m3 + 0.2)), ROJO, 0.24);
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * c.paso;
      if (s > m3 - 0.05 && s < t82) W.rotulo('d10' + i, '10.000', x, c.YEX + 0.16, c.CW / 2 + 0.25, q(m3 + 0.08 * i, 0.25) * (1 - tramo(s, t82 - 0.2, t82)), AMB, 0.17);
      if (s > m4 + 0.15 && s < m4 + 1.0) W.rotulo('r18' + i, '−18.000', x, c.HC - c.LAM / 2, c.CW / 2 + 0.25, q(m4 + 0.15 + 0.05 * i, 0.25) * (1 - tramo(s, m4 + 0.75, m4 + 0.95)), ROJO, 0.15);
      if (s > t82) W.rotulo('n82' + i, '82.000 €', x, (c.HC - c.LAM) + 0.2, 0.3, q(t82 + 0.06 * i, 0.25), TURQ, 0.17);
    }
    let P, L;
    if (s < m2) { const u = sale(tramo(s, 0, m2)); P = [-1.0 + 0.8 * u, 2.2 + 0.1 * u, 6.6 - 0.3 * u]; L = [0, 0.7, 0]; }
    else if (s < m4) { const u = suave(tramo(s, m2, m2 + 0.7)), v = tramo(s, m2 + 0.7, m4); P = mezcla([-0.2, 2.3, 6.3], [0.5 - 0.3 * v, 2.3, 6.5 - 0.2 * v], u); L = [0, 0.68, 0]; }
    else { const u = suave(tramo(s, m4, m4 + 0.9)), v = tramo(s, m4 + 0.9, D); P = mezcla([0.2, 2.3, 6.3], [-0.3 + 0.45 * v, 2.4, 6.1 - 0.3 * v], u); L = mezcla([0, 0.68, 0], [0, 0.74, 0], u); }
    cam(P, L);
    W.multitud(t, { directo: () => fuera });
    return;
  }
  // 5 · Cierre. Hasta m1: el maniquí turquesa con la hoja firmada (la luz de la fotocopiadora pasa en «haz hoy»).
  // Desde m1: los cuatro con su tira; en «el premio es de uno» las tres tiras vuelan al que cobra y los demás se apagan.
  // Cola: el encuadre del fotograma 0 (bucle).
  const m0 = mk(0, 1.0), m1 = mk(1, 2.6), m2 = mk(2, 3.2), cola = D - 0.55;
  if (s >= cola) { gancho(W, X, t, s - D, 1.6, 2.9, null); return; }
  if (s < m1) {
    const HX = 0.0, HZ = 0.0, gh = 0.18, an = sale(tramo(s, 0, 0.8));
    W.heroe({ x: lerp(-1.2, HX, an), z: HZ, gira: angulo(PI / 2, gh, suave(tramo(s, 0.4, 0.9))), amp: 1 - tramo(s, 0.5, 0.8), fase: s * 7.5, luz: q(0.2, 0.5) }); brazos(W.H, 1, 1);
    const mp = manos(lerp(-1.2, HX, an), HZ, angulo(PI / 2, gh, suave(tramo(s, 0.4, 0.9))), 1, 1.06, 0), g = angulo(PI / 2, gh, suave(tramo(s, 0.4, 0.9)));
    const pop = 1 + 0.12 * Math.sin(tramo(s, m0, m0 + 0.4) * PI);
    const o = { x: mp[0], y: mp[1] - 0.02, z: mp[2] + 0.02, rx: -0.42, ry: g, rz: 0, esc: 0.38 * pop, filas: 4, dni: 4, partes: 4, firmas: 4 };
    X.hojaFirmada(o);
    const by = o.y + 0.28 - 0.56 * tramo(s, m0, m0 + 0.6);
    X.barraLuz({ x: o.x, y: by, z: o.z + 0.06, rx: -0.42, ry: g, op: 0.95 * Math.sin(tramo(s, m0, m0 + 0.6) * PI), esc: 0.45 });
    X.halo(0, { x: o.x, y: o.y, z: o.z - 0.1, esc: 1.6, op: 0.5 * q(m0 + 0.3, 0.3), color: TURQH });
    W.multitud(t, { directo: () => fuera });
    const u = suave(tramo(s, 0, m1)), a = 0.55 - 0.7 * u, r = 3.1 - 0.3 * u;
    cam([HX + r * Math.sin(a), 1.7 - 0.1 * u, HZ + r * Math.cos(a)], [HX + 0.05, 1.35, HZ + 0.1]);
    return;
  }
  // los cuatro con su tira (como al final del gancho); en m2 vuelven al que cobra
  const junta = (j) => (j === COBRA ? 0 : tramo(s, m2 + 0.06 * j, m2 + 0.06 * j + 0.6));
  const colores = [0, 1, 2, 3].map((i) => (i === COBRA ? { color: AMBH, cq: 0.85 * q(m2 + 0.4, 0.4), brillo: 0.35 } : { color: GRISO, cq: 0.8 * q(m2 + 0.3, 0.4), brillo: 0.1 }));
  W.multitud(t, { directo: (i) => i < 4 ? Object.assign({ x: CUATRO[i][0], z: CUATRO[i][1], rot: GIRO4[i] }, colores[i]) : fuera });
  const qpC = 1 - suave(tramo(s, m2 + 0.1, m2 + 0.7));
  for (let i = 0; i < 4; i++) brazos(W.gente[i], i === COBRA ? 1 : 1 - q(m2 + 0.4, 0.5), i === COBRA ? qpC : 1);
  const mC = tiraEnManos(W, COBRA, qpC), dC = { x: mC.x, y: mC.y + 0.04, z: mC.z, rx: mC.rx, ry: mC.ry, rz: 0, esc: 1.0 };
  for (let j = 0; j < 4; j++) {
    const ini = tiraEnManos(W, j, 1), c = X.centroTira(dC, j), fin = Object.assign({}, dC, { x: c[0], y: c[1], z: c[2] }), u = j === COBRA ? q(m2, 0.6) : junta(j), ev = sale(u);
    const p = mezclaPose(ini, fin, ev); if (j !== COBRA) { p.y += 0.45 * Math.sin(u * PI); p.ry += 2 * PI * ev * (j < COBRA ? 1 : -1); }
    X.tira(j, Object.assign(p, { esc: lerp(1.2, 1.0, ev) }));
  }
  if (s > m2 + 0.6) X.halo(0, { x: dC.x, y: dC.y, z: dC.z - 0.2, esc: 2.0, op: 0.6 * q(m2 + 0.6, 0.3), color: OROH });
  const u = suave(tramo(s, m1, cola)); cam(mezcla([-0.8, 3.0, 6.0], [0.3, 2.8, 5.2], u), mezcla([0, 1.2, -0.4], [-0.2, 1.5, -0.6], u));
};

const pildoras = {
  'es-decimo-compartido': pildora3d({
    slug: 'es-decimo-compartido', cuenta: 'es', voz: VOZ_ELEVEN,
    T: { es: { titulo: 'Compartes un décimo y toca el Gordo: sin nada por escrito, darles su parte puede ser una donación', guion: GUION } },
    fijo: () => `<div class="hud i fmt">HACEMOS LA CUENTA</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>`,
    cssExtra: CSS, scriptExtra: SCRIPT,
    escenas: ESCENAS, tres: TRES,
    // Como es-loteria-navidad y es-participacion-loteria: cola corta (el bucle vuelve pronto al gancho) y corte seco de la capa 2D.
    cola: 0.8, corte2d: 'seco',
    texto: { es: TEXTO }
  })
};

module.exports = { pildoras };
