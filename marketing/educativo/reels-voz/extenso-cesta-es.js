// Píldora (≈36 s) · @finanziapp.es (España), en 3D (reels-voz/tres.js), «Algo que te cobran sin que lo sepas».
// es-cesta-navidad-irpf · «Esa cesta de Navidad de la empresa es sueldo para Hacienda. Si vale 100 euros, con un 15 %, son 15 de IRPF.»
// Guion final y verificado: guiones/2026-12-es-cesta-navidad-irpf.md (fuentes, gancho, escenas, cuentas, texto y portada).
// Publicación prevista: viernes 11/12/2026, hacia las 12:30 de Madrid (11:30 UTC).
//
// Fuentes de cada dato (todas consultadas el 8-dic-2026):
// - Ley 35/2006 del IRPF, BOE, texto consolidado (última actualización publicada el 25/11/2026):
//   https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764
//   · art. 42.1: rentas en especie = «la utilización, consumo u obtención, para fines particulares, de bienes, derechos o servicios de
//     forma gratuita o por precio inferior al normal de mercado, aun cuando no supongan un gasto real para quien las conceda».
//     La cesta no está en las excepciones (42.2) ni en las exenciones (42.3).
//   · art. 43.1: «Con carácter general, las rentas en especie se valorarán por su valor normal en el mercado» (el «coste para el
//     pagador, incluidos los tributos» es solo para manutención, hospedaje, viajes, seguros, estudios y vivienda ajena, 43.1.1.º d).
//   · art. 43.2: «A dicho valor se adicionará el ingreso a cuenta, salvo que su importe hubiera sido repercutido al perceptor».
// - Reglamento del IRPF (Real Decreto 439/2007), BOE, texto consolidado: https://www.boe.es/buscar/act.php?id=BOE-A-2007-6820
//   · art. 102.1: ingreso a cuenta = valor (art. 43.1 de la Ley) × el tipo de retención que corresponda (art. 80).
//   · art. 108.3 y 108.4: certificado de retenciones e ingresos a cuenta; comunicar el ingreso a cuenta al pagar la renta.
// - Agencia Tributaria, Manual de ayuda de la Renta 2025, 7.1.8 «Retribuciones en especie»: ingreso íntegro = «Valoración» +
//   «Ingreso a cuenta», «salvo que el importe de este último haya sido repercutido al perceptor» (ejemplo: 4.000 + 920 = 4.920).
//   https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-ayuda-presentacion/irpf-2025/7-cumplimentacion-irpf/7_1-rendimientos-trabajo-personal/7_1_8-cumplimentacion.html
// - Ley General de la Seguridad Social (RDL 8/2015), art. 147.1: la base de cotización es la remuneración total «tanto en metálico
//   como en especie»; la cesta no está entre las exclusiones del 147.2. https://www.boe.es/buscar/act.php?id=BOE-A-2015-11724#a147
//   (Solo en el texto de la publicación: cuánto sube la cuota depende de cada caso, p. ej. de los topes de cotización.)
// - DGT, consultas vinculantes V2982-17 (20/11/2017) y V1292-18 (17/05/2018): la cesta de Navidad es retribución en especie del
//   trabajo con ingreso a cuenta. OJO: la base de datos de la DGT (petete.tributos.hacienda.gob.es) daba error 502 el 8/12/2026;
//   número, fecha y criterio comprobados solo en fuentes secundarias (ver guion).
// El 15 % es un tipo de retención de EJEMPLO (nota en pantalla). Cuentas: 100 × 15 % = 15; 100 + 15 = 115.
const { pildora3d } = require('./tres');
const { VOZ_NARRADOR } = require('./_comun');
// Misma voz que es-regalo-cambio (Charon peninsular, tempo 1,08).
const VOZ = { ...VOZ_NARRADOR, es: { ...VOZ_NARRADOR.es, tempo: 1.08 } };
const { cuadra } = require('../reels/_comun');

// ——— cuentas (las del guion) ———
const CESTA = 100, TIPO = 0.15;
const IAC = Math.round(CESTA * TIPO * 100) / 100;          // ingreso a cuenta (RIRPF art. 102.1)
const INTEGRO_NO_REP = CESTA + IAC;                         // LIRPF art. 43.2 (no repercutido)
const INTEGRO_REP = CESTA;                                  // repercutido: no se suma
cuadra('ingreso a cuenta: 100 € × 15 % = 15 €', IAC, 15);
cuadra('no repercutido: en la renta cuenta 100 + 15 = 115 €', INTEGRO_NO_REP, 115);
cuadra('repercutido: en la renta cuenta 100 €', INTEGRO_REP, 100);
cuadra('repercutido: la nómina baja 15 €', IAC, 15);
// Texto de la publicación: con un tipo del 15 % en la renta, sobre 115 salen 17,25; menos los 15 ya ingresados, 2,25 más.
const CUOTA_115 = Math.round(INTEGRO_NO_REP * TIPO * 100) / 100;
cuadra('115 × 15 % = 17,25', CUOTA_115, 17.25);
cuadra('17,25 − 15 = 2,25', Math.round((CUOTA_115 - IAC) * 100) / 100, 2.25);
// Lo que pone en pantalla
const ETI = { '100': '100 €', '115': '115 €' }, TICKET = '15 €', PCT = '15 %';
cuadra('pantalla: etiqueta 100 €', ETI['100'], CESTA + ' €');
cuadra('pantalla: etiqueta 115 €', ETI['115'], INTEGRO_NO_REP + ' €');
cuadra('pantalla: ticket 15 €', TICKET, IAC + ' €');
cuadra('pantalla: 15 %', PCT, TIPO * 100 + ' %');

const TEXTO = `Esa cesta de Navidad de la empresa es sueldo para Hacienda. Si vale 100 €, con un 15 %, son 15 € de IRPF. 🎄

• En España, la cesta que te da la empresa es retribución en especie: cuenta como rendimiento del trabajo en el IRPF aunque sea un detalle. Se valora por su valor normal de mercado (Ley del IRPF, arts. 42 y 43).
• La empresa tiene que hacer un ingreso a cuenta: el valor de la cesta por tu tipo de retención. Con 100 € y un 15 % de ejemplo, 15 €.
• Si te lo descuenta, lo notas en la nómina. Si no te lo descuenta, Hacienda suma esos 15 € como más sueldo: en la renta la cesta cuenta como 115 €, y los 15 € se restan como ya pagados.
• Además entra en la base de cotización a la Seguridad Social, como todo lo que cobras en especie; cuánto cambia la cuota depende de cada caso.

Para hoy: cuando te llegue, mira si la nómina de diciembre la trae como retribución en especie y guárdala. En el certificado de retenciones y en la renta debería aparecer igual.

Guárdalo 🔖 y mándaselo a quien está esperando su cesta.

Contenido educativo, no es asesoramiento financiero.

Fuentes: Ley 35/2006 del IRPF, arts. 42 y 43; Reglamento del IRPF (RD 439/2007), arts. 102 y 108; Agencia Tributaria, Manual de la Renta 2025, «Retribuciones en especie»; Ley General de la Seguridad Social, art. 147; Dirección General de Tributos, consultas V2982-17 y V1292-18. Cifras del vídeo: ejemplo. Consultado el 8/12/2026.

#navidad #irpf #nomina #hacienda #finanzaspersonales`;
cuadra('texto de la publicación ≤ 1.900 caracteres', TEXTO.length <= 1900, true);

const GUION = [
  [0, 'Esa cesta de Navidad de la empresa §es *sueldo* §para Hacienda. §{pop}Si vale 100 euros, con un 15 %, *son 15 de IRPF*.'],
  [1, 'En España es *retribución en especie*: §tributa en el IRPF §{ding}por lo que vale *en el mercado*, §aunque sea un detalle.'],
  [2, '¿Y quién paga esos 15? §La empresa los ingresa *a cuenta* en Hacienda §{caja}y, si te los descuenta, *salen de tu nómina*.'],
  [3, 'Lo que casi nadie sabe: §si *no* te los descuenta, §esos 15 euros *también son sueldo*. §{tic}En tu renta, la cesta cuenta *115*.'],
  [4, 'Cuando te llegue, §mira si tu nómina de diciembre §la trae *como especie* §{pop}y guárdala para la renta. §Porque la cesta *también es sueldo*.']
];

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .14em; }
  .rt { position: absolute; left: 50%; top: 1330px; padding: 10px 30px 15px; border-radius: 20px; background: rgba(9,14,27,.9); border: 3px solid #e2e8f0;
    color: #fff; font-size: 62px; line-height: 1.1; font-weight: 900; letter-spacing: -.015em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums;
    text-align: center; box-shadow: 0 10px 40px rgba(0,0,0,.45); }
  .rt.g { font-size: 112px; line-height: 1.02; padding: 12px 40px 20px; } .rt.p { font-size: 52px; }
  .rt small { display: block; font: 800 28px/1.3 ${MONO}; letter-spacing: .16em; color: #cbd5e1; margin-bottom: 2px; }
  .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #f87171; } .rt.turq { border-color: #5eead4; }
  .rt .a { color: #f5b94a; } .rt .r { color: #f87171; } .rt .t { color: #5eead4; }
  .nota { position: absolute; left: 70px; top: 1490px; max-width: 820px; font: 600 24px/1.32 ${MONO}; color: #b6c2d4; background: rgba(7,11,22,.8);
    border-radius: 10px; padding: 6px 14px; opacity: 0; }
`;

// Mundo 3D propio: mesa, cesta de mimbre llena (turrón, botella, paleta de jamón, lazo), etiqueta de precio (100 € / 115 €),
// ticket de Hacienda que sale de la cesta, monedas, nómina de diciembre y halos. Todo se apaga al principio de cada fotograma.
const SCRIPT = `
function ver(n, s, a, b) { if (!n) return; let p = a < -0.5 ? 1 : rebote(tramo(s, a - 0.1, a + 0.25)); if (b != null) p *= 1 - tramo(s, b - 0.12, b); aparece3(n, p); }
const PI = Math.PI;
const mezcla = (P, Q, u) => P.map((v, j) => v + (Q[j] - v) * u);
const suave = (x) => x * x * (3 - 2 * x);
// Cámara por fotogramas clave (Hermite, de extenso-devolucion-es.js).
function ruta(K, x) {
  if (x <= K[0][0]) return K[0][1];
  if (x >= K[K.length - 1][0]) return K[K.length - 1][1];
  let j = 0; while (x > K[j + 1][0]) j++;
  const t0 = K[j][0], P0 = K[j][1], t1 = K[j + 1][0], P1 = K[j + 1][1], dt = t1 - t0, u = (x - t0) / dt;
  const vel = (n) => n === 0 ? K[1][1].map((v, c) => (v - K[0][1][c]) / (K[1][0] - K[0][0])) : n === K.length - 1 ? P0.map(() => 0)
    : K[n + 1][1].map((v, c) => (v - K[n - 1][1][c]) / (K[n + 1][0] - K[n - 1][0]));
  const V0 = vel(j), V1 = vel(j + 1), u2 = u * u, u3 = u2 * u;
  return P0.map((v, c) => (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * dt * V0[c] + (-2 * u3 + 3 * u2) * P1[c] + (u3 - u2) * dt * V1[c]);
}
function rutas(KK, x) { let K = KK[0]; for (const k of KK) if (x >= k[0][0]) K = k; return ruta(K, x); }
function camR(W, C, roll) { const r = roll || 0; W.cam.up.set(Math.sin(r), Math.cos(r), 0); W.camara(C[0], C[1], C[2], C[3], C[4], C[5]); }
function brazos(a, qa, qp) {
  const ax = -2.75 * (1 - qp) - 0.95 * qp, az = -0.1 * (1 - qp) - 0.2 * qp, cx = -0.15 * (1 - qp) - 1.15 * qp;
  [[a.izq, -1], [a.der, 1]].forEach(([b, sg]) => {
    b.hombro.rotation.x = lerp(b.hombro.rotation.x, ax, qa); b.hombro.rotation.z = lerp(b.hombro.rotation.z, sg * az, qa); b.codo.rotation.x = lerp(b.codo.rotation.x, cx, qa);
  });
}
function manos(hx, hz, g, qp, esc, y) { const ly = (2.2 * (1 - qp) + 1.5 * qp) * (esc || 1.06) / 1.06, lz = (0.3 * (1 - qp) + 0.62 * qp) * (esc || 1.06) / 1.06; return [hx + Math.sin(g) * lz, ly + (y || 0), hz + Math.cos(g) * lz]; }
function local(hx, hz, g, lx, ly, lz) { return [hx + lx * Math.cos(g) + lz * Math.sin(g), ly, hz - lx * Math.sin(g) + lz * Math.cos(g)]; }
const qq = (s, a, d) => sale(tramo(s, a, a + (d || 0.45)));

const X3 = (() => {
  const W = W3, T = W.T, S = W.S, objs = [];
  const grupo = () => { const g = new T.Group(); g.visible = false; S.add(g); objs.push(g); return g; };
  const mat = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.55, metalness: 0.08 }, o || {}));
  const pieza = (g, geo, m, x, y, z) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; g.add(o); return o; };
  const lienzo = (w, h, pintar) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); if (pintar) pintar(x, w, h);
    const tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding; tx.anisotropy = 4; return { c, x, tx }; };
  const haloTx = lienzo(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }).tx;
  const basico = (tx, o) => new T.MeshBasicMaterial(Object.assign({ map: tx, toneMapped: false, transparent: true }, o || {}));
  const caraTx = (tx) => new T.MeshBasicMaterial({ map: tx, toneMapped: false });
  const pon = (g, o) => { g.visible = true; g.position.set(o.x, o.y, o.z); g.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); g.scale.setScalar(Math.max(0.001, o.esc == null ? 1 : o.esc)); };

  // ——— mesa (1,9 × 0,95 × 0,8 m; origen en el suelo) ———
  const MW = 1.9, MH = 0.95, MD = 0.8, TOP = MH + 0.05;
  const mesG = grupo();
  const mMadera = mat(0x7c4a2a, { roughness: 0.7 }), mTablero = mat(0x9a6238, { roughness: 0.55 });
  pieza(mesG, new T.BoxGeometry(MW + 0.1, 0.05, MD + 0.1), mTablero, 0, MH + 0.025, 0);
  pieza(mesG, new T.BoxGeometry(MW, MH, MD), mMadera, 0, MH / 2, 0);
  // Mantel rojo de Navidad por delante.
  const mantelTx = lienzo(512, 160, (x, w, h) => { x.fillStyle = '#b91c1c'; x.fillRect(0, 0, w, h); x.fillStyle = '#f8fafc';
    for (let i = 0; i < 16; i++) { x.beginPath(); x.moveTo(i * 34, h - 40); x.lineTo(i * 34 + 17, h - 12); x.lineTo(i * 34 + 34, h - 40); x.fill(); } x.fillStyle = '#15803d'; x.fillRect(0, 0, w, 14); }).tx;
  const mantel = pieza(mesG, new T.PlaneGeometry(MW + 0.12, 0.38), caraTx(mantelTx), 0, MH - 0.15, MD / 2 + 0.056);
  function mesa(o) { mesG.visible = true; mesG.position.set(o.x + (o.dx || 0), 0, o.z); mesG.rotation.set(0, o.ry || 0, 0); }

  // ——— cesta de mimbre (0,62 × 0,34 × 0,44 m; origen en el centro del cuerpo) con turrón, botella, paleta de jamón y lazo ———
  const CW = 0.62, CH = 0.34, CD = 0.44;
  const mimbreTx = lienzo(256, 160, (x, w, h) => { x.fillStyle = '#a16207'; x.fillRect(0, 0, w, h);
    for (let j = 0; j < 8; j++) for (let i = 0; i < 12; i++) { x.fillStyle = (i + j) % 2 ? '#ca8a04' : '#854d0e'; x.beginPath(); x.ellipse(i * 22 + (j % 2) * 11, j * 20 + 10, 10, 7, 0, 0, 2 * PI); x.fill(); }
    x.fillStyle = '#713f12'; x.fillRect(0, 0, w, 10); x.fillRect(0, h - 10, w, 10); }).tx;
  mimbreTx.wrapS = mimbreTx.wrapT = T.RepeatWrapping;
  const mMimbre = new T.MeshStandardMaterial({ map: mimbreTx, roughness: 0.85, metalness: 0.02 });
  const cesG = grupo();
  pieza(cesG, new T.BoxGeometry(CW, CH, CD), mMimbre, 0, 0, 0);
  const mBorde = mat(0x713f12, { roughness: 0.8 });
  [[CW + 0.04, 0.05, 0.04, 0, CH / 2, CD / 2], [CW + 0.04, 0.05, 0.04, 0, CH / 2, -CD / 2], [0.04, 0.05, CD + 0.04, CW / 2, CH / 2, 0], [0.04, 0.05, CD + 0.04, -CW / 2, CH / 2, 0]]
    .forEach(([w, h, d, x, y, z]) => pieza(cesG, new T.BoxGeometry(w, h, d), mBorde, x, y, z));
  const asa = pieza(cesG, new T.TorusGeometry(0.3, 0.022, 8, 28, PI), mBorde, 0, CH / 2, 0);
  // Relleno: papel paja y los productos (grupo propio para que salten al caer).
  const cont = new T.Group(); cesG.add(cont);
  pieza(cont, new T.BoxGeometry(CW - 0.04, 0.03, CD - 0.04), mat(0xfde68a, { roughness: 0.95 }), 0, CH / 2 - 0.01, 0);
  // Botella (sin marca): verde oscuro con etiqueta crema y cápsula dorada.
  const bot = new T.Group(); cont.add(bot); bot.position.set(-0.17, CH / 2 + 0.1, -0.08); bot.rotation.z = 0.18;
  pieza(bot, new T.CylinderGeometry(0.055, 0.055, 0.3, 20), mat(0x14532d, { roughness: 0.2, metalness: 0.3 }), 0, 0, 0);
  pieza(bot, new T.CylinderGeometry(0.022, 0.05, 0.08, 16), mat(0x14532d, { roughness: 0.2, metalness: 0.3 }), 0, 0.19, 0);
  pieza(bot, new T.CylinderGeometry(0.024, 0.024, 0.08, 14), mat(0xd4a017, { metalness: 0.6, roughness: 0.3 }), 0, 0.26, 0);
  pieza(bot, new T.CylinderGeometry(0.057, 0.057, 0.1, 20, 1, true), mat(0xfef3c7, { roughness: 0.6 }), 0, -0.02, 0);
  // Paleta de jamón: pieza alargada granate con su grasa y la pezuña.
  const jam = new T.Group(); cont.add(jam); jam.position.set(0.1, CH / 2 + 0.08, -0.04); jam.rotation.set(0, 0.35, -0.55);
  const jamon = pieza(jam, new T.SphereGeometry(0.1, 20, 14), mat(0x7f1d1d, { roughness: 0.5 }), 0, 0, 0); jamon.scale.set(1.0, 2.2, 0.85);
  const grasa = pieza(jam, new T.SphereGeometry(0.102, 20, 14, 0, PI * 2, 0, 0.9), mat(0xfde4cf, { roughness: 0.6 }), 0, 0, 0); grasa.scale.set(1.0, 2.2, 0.86); grasa.rotation.x = PI / 2;
  pieza(jam, new T.CylinderGeometry(0.03, 0.04, 0.16, 12), mat(0xb45309, { roughness: 0.6 }), 0, 0.27, 0);
  pieza(jam, new T.SphereGeometry(0.04, 12, 10), mat(0x1c1917, { roughness: 0.4 }), 0, 0.36, 0.01);
  // Turrón: dos tabletas con envoltorio dorado y la palabra TURRÓN.
  const turTx = lienzo(320, 110, (x, w, h) => { x.fillStyle = '#d4a017'; x.fillRect(0, 0, w, h); x.fillStyle = '#7f1d1d'; x.fillRect(0, 0, w, 16); x.fillRect(0, h - 16, w, 16);
    x.fillStyle = '#3b1d06'; x.font = '900 58px Inter, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('TURRÓN', w / 2, h / 2 + 3); }).tx;
  const mTur = mat(0xd4a017, { metalness: 0.4, roughness: 0.35 });
  [[0.04, CH / 2 + 0.07, 0.13, -0.25], [-0.07, CH / 2 + 0.05, 0.16, 0.2]].forEach(([x, y, z, rz]) => {
    const t = pieza(cont, new T.BoxGeometry(0.26, 0.09, 0.045), [mTur, mTur, mTur, mTur, caraTx(turTx), mTur], x, y, z); t.rotation.set(-0.35, 0, rz); });
  // Lazo rojo en el asa.
  const mLazo = mat(0xdc2626, { roughness: 0.4, emissive: 0x450a0a, emissiveIntensity: 0.4 });
  [-1, 1].forEach(sg => { const l = pieza(cesG, new T.TorusGeometry(0.05, 0.017, 8, 18), mLazo, -0.21 + sg * 0.05, CH / 2 + 0.21, 0.02); l.rotation.set(0, 0, sg * 0.5); });
  pieza(cesG, new T.SphereGeometry(0.026, 10, 8), mLazo, -0.21, CH / 2 + 0.21, 0.02);
  // Etiqueta de precio en el frente: '100' → «100 € · = SUELDO»; '115' → «115 € · SUELDO» (ámbar). Con su cordel.
  const etiTx = (num, amb) => lienzo(360, 240, (x, w, h) => {
    x.fillStyle = amb ? '#f5b94a' : '#ffffff'; x.beginPath(); x.moveTo(60, 8); x.lineTo(w - 8, 8); x.lineTo(w - 8, h - 8); x.lineTo(60, h - 8); x.lineTo(8, h / 2); x.closePath(); x.fill();
    x.strokeStyle = amb ? '#7c2d12' : '#0f172a'; x.lineWidth = 8; x.stroke();
    x.fillStyle = '#0f172a'; x.beginPath(); x.arc(44, h / 2, 13, 0, 2 * PI); x.fill();
    x.fillStyle = '#0f172a'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '900 104px Inter, sans-serif'; x.fillText(num, 205, 100);
    x.fillStyle = amb ? '#7c2d12' : '#b45309'; x.font = '900 44px Inter, sans-serif'; x.fillText('= SUELDO', 205, 188); });
  const ETIS = { '100': basico(etiTx(D.ETI['100'], false).tx, { transparent: false, side: T.DoubleSide }), '115': basico(etiTx(D.ETI['115'], true).tx, { transparent: false, side: T.DoubleSide }) };
  const etiG = new T.Group(); cesG.add(etiG);
  const etiM = new T.Mesh(new T.PlaneGeometry(0.33, 0.22), ETIS['100']); etiM.castShadow = true; etiG.add(etiM);
  const etiHalo = new T.Sprite(new T.SpriteMaterial({ map: haloTx, color: 0xffc35a, blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
  etiHalo.position.z = -0.05; etiHalo.scale.setScalar(0.9); etiG.add(etiHalo);
  const ETI_P = [0.1, -0.01, CD / 2 + 0.022];
  // Ticket de Hacienda que sale de la cesta (0,3 × 0,56 m), detrás del jamón.
  const ticTx = lienzo(300, 560, (x, w, h) => { x.fillStyle = '#fafaf9'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#dc2626'; x.fillRect(0, 0, w, 96); x.fillStyle = '#ffffff'; x.font = '900 50px Inter, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('HACIENDA', w / 2, 52);
    x.fillStyle = '#334155'; x.font = '800 34px DejaVu Sans Mono, monospace'; x.fillText('IRPF  ' + D.PCT, w / 2, 150);
    x.strokeStyle = '#94a3b8'; x.setLineDash([10, 8]); x.lineWidth = 4; x.beginPath(); x.moveTo(20, 190); x.lineTo(w - 20, 190); x.stroke(); x.setLineDash([]);
    x.fillStyle = '#b91c1c'; x.font = '900 112px Inter, sans-serif'; x.fillText(D.TICKET, w / 2, 280);
    x.fillStyle = '#64748b'; for (let k = 0; k < 4; k++) x.fillRect(40, 370 + k * 34, w - 80 - (k % 2) * 60, 12);
    x.fillStyle = '#0f172a'; for (let k = 0; k < 22; k++) x.fillRect(46 + k * 10, 500, k % 3 ? 4 : 7, 44); }).tx;
  const ticM = new T.Mesh(new T.PlaneGeometry(0.3, 0.56), basico(ticTx, { side: T.DoubleSide, transparent: false })); ticM.castShadow = true; cesG.add(ticM);
  const ticHalo = new T.Sprite(new T.SpriteMaterial({ map: haloTx, color: 0xef4444, blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
  ticHalo.scale.setScalar(1.1); cesG.add(ticHalo);
  // o = { x, y, z, rx, ry, rz, esc, cont: dy (salto del contenido), eti: { q (0..1), tipo, rz, halo } | null, tic: { sube (0..1), rz, halo } | null }
  function cesta(o) {
    pon(cesG, o);
    cont.position.y = o.cont || 0; cont.rotation.z = (o.cont || 0) * 0.6;
    const e = o.eti; etiG.visible = !!e && e.q > 0.01;
    if (e) { const q = e.q; etiG.position.set(ETI_P[0] + 0.5 * (1 - q), ETI_P[1] + 0.35 * (1 - q), ETI_P[2] + 0.6 * (1 - q)); etiG.rotation.set(0, 0, (e.rz || 0) + 1.2 * (1 - q));
      etiG.scale.setScalar(Math.max(0.001, (e.esc || 1) * (0.6 + 0.4 * q))); const m = ETIS[e.tipo || '100']; if (etiM.material !== m) etiM.material = m; etiHalo.material.opacity = e.halo || 0; }
    const t = o.tic; ticM.visible = !!t && t.sube > 0.001;
    if (t) { ticM.position.set(0.0, -0.2 + 0.62 * t.sube, -0.13); ticM.rotation.set(0, 0, t.rz || 0); ticHalo.position.set(-0.04, ticM.position.y + 0.1, -0.05); ticHalo.material.opacity = t.halo || 0; }
    else ticHalo.material.opacity = 0;
  }

  // ——— monedas turquesa o rojas con «€» (hasta 6) ———
  const monTx = (c1, c2) => lienzo(256, 256, (x) => { x.fillStyle = c1; x.beginPath(); x.arc(128, 128, 126, 0, 2 * PI); x.fill(); x.strokeStyle = c2; x.lineWidth = 8; x.beginPath(); x.arc(128, 128, 108, 0, 2 * PI); x.stroke();
    x.fillStyle = c2; x.font = '900 130px Inter, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('€', 128, 136); }).tx;
  const MON = { turq: [mat(0x14b8a6, { metalness: 0.45, roughness: 0.3, emissive: 0x0f766e, emissiveIntensity: 0.5 }), basico(monTx('#2dd4bf', '#04201c'), { transparent: false })],
    roja: [mat(0xdc2626, { metalness: 0.45, roughness: 0.3, emissive: 0x7f1d1d, emissiveIntensity: 0.5 }), basico(monTx('#f87171', '#450a0a'), { transparent: false })],
    amb: [mat(0xf59e0b, { metalness: 0.45, roughness: 0.3, emissive: 0x92400e, emissiveIntensity: 0.5 }), basico(monTx('#f5b94a', '#1a1205'), { transparent: false })] };
  const monedas = Array.from({ length: 6 }, () => { const g = new T.Group(); g.visible = false; S.add(g);
    const c = new T.Mesh(new T.CylinderGeometry(0.16, 0.16, 0.06, 32), MON.turq[0]); c.castShadow = true; g.add(c);
    const fz = [1, -1].map(sg => { const f = new T.Mesh(new T.CircleGeometry(0.155, 32), MON.turq[1]); f.rotation.x = -sg * PI / 2; f.position.y = sg * 0.0305; g.add(f); return f; });
    return { g, c, fz }; });
  function moneda(i, o) { const m = monedas[i]; pon(m.g, o); const k = MON[o.color || 'turq']; if (m.c.material !== k[0]) { m.c.material = k[0]; m.fz.forEach(f => { f.material = k[1]; }); } }

  // ——— nómina de diciembre (0,8 × 0,56 m): tres filas; '1' resalta la de la especie en ámbar ———
  const nomTx = (res) => lienzo(800, 560, (x, w, h) => { x.fillStyle = '#f8fafc'; x.fillRect(0, 0, w, h); x.strokeStyle = '#cbd5e1'; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10);
    x.fillStyle = '#0f172a'; x.fillRect(0, 0, w, 110); x.fillStyle = '#ffffff'; x.font = '900 60px Inter, sans-serif'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('NÓMINA · DICIEMBRE', 40, 58);
    const fila = (y, a, b, on) => { if (on) { x.fillStyle = '#f5b94a'; x.beginPath(); x.roundRect(20, y - 58, w - 40, 116, 18); x.fill(); }
      x.fillStyle = on ? '#1a1205' : '#475569'; x.font = '800 48px Inter, sans-serif'; x.textAlign = 'left'; x.fillText(a, 50, y); x.textAlign = 'right'; x.font = '900 52px Inter, sans-serif'; x.fillText(b, w - 50, y); };
    fila(200, 'Salario', '· · ·', false); fila(330, 'En especie: cesta', D.ETI['100'], res); fila(460, 'Ingreso a cuenta', D.TICKET, false); }).tx;
  const NOMS = [caraTx(nomTx(false)), caraTx(nomTx(true))];
  const nomG = grupo();
  const nomM = pieza(nomG, new T.BoxGeometry(0.8, 0.56, 0.012), [mat(0xe2e8f0), mat(0xe2e8f0), mat(0xe2e8f0), mat(0xe2e8f0), NOMS[0], mat(0xe2e8f0)], 0, 0, 0);
  function nomina(o) { pon(nomG, o); const m = NOMS[o.res ? 1 : 0]; if (nomM.material[4] !== m) { nomM.material[4] = m; } }

  // ——— halos (destellos) ———
  const halos = Array.from({ length: 6 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: haloTx, color: 0xffd166, blending: T.AdditiveBlending, depthWrite: false, transparent: true })); s.visible = false; S.add(s); return s; });
  function halo(i, o) { const s = halos[i]; s.visible = (o.op || 0) > 0.01; s.position.set(o.x, o.y, o.z); s.scale.setScalar(o.esc || 1); s.material.opacity = Math.min(1, o.op || 0); s.material.color.set(o.color || 0xffd166); }

  function apagar() { objs.forEach(g => { g.visible = false; }); monedas.forEach(m => { m.g.visible = false; }); halos.forEach(h => { h.visible = false; }); X3.gente = null; }
  return { mesa, cesta, moneda, nomina, halo, apagar, MW, MH, MD, TOP, CW, CH, CD, gente: null };
})();
W3.X = X3;
const TOP = X3.TOP, CY = TOP + X3.CH / 2;

const tiembla = (s, t0) => s > t0 && s < t0 + 0.6 ? 0.05 * Math.exp(-(s - t0) * 9) * Math.sin((s - t0) * 60) : 0;
function destello(X, i, s, t0, d, x, y, z, color, esc, op) { if (s > t0 && s < t0 + d) { const u = tramo(s, t0, t0 + d); X.halo(i, { x, y, z, esc: (esc || 0.6) + 2.8 * sale(u), op: (op || 0.9) * (1 - u), color }); } }
// Etiqueta que se pega (q de 0 a 1 en 0,25 s desde t0) y luego se balancea.
function etiPega(s, t0, tipo, halo) { if (s < t0) return null; const d = s - t0, q = rebote(tramo(s, t0, t0 + 0.25)); return { q, tipo, rz: 0.25 * Math.exp(-d * 4) * Math.sin(d * 14), halo: halo || 0 }; }
// Ticket que sube desde dentro de la cesta (t0) con un rebote.
function ticSube(s, t0, halo) { if (s < t0) return null; const d = s - t0; return { sube: rebote(tramo(s, t0, t0 + 0.35)), rz: 0.12 * Math.exp(-d * 4) * Math.sin(d * 11), halo: halo == null ? 0.9 * Math.exp(-d * 2.5) : halo }; }
// Trayectoria en arco de A a B entre t0 y t0+d (altura h).
function arco(s, t0, d, A, B, h) { const u = tramo(s, t0, t0 + d), p = mezcla(A, B, suave(u)); p[1] += (h || 0.6) * Math.sin(u * PI); return p; }

// ——— el gancho (escena 0) y la cola del bucle. tau = tiempo de la escena 0 (negativo en la cola) ———
// La cesta cae y choca en TL; la etiqueta «100 € = SUELDO» se pega en TE; el ticket de Hacienda sale en m1 (y como tarde en 1,6 s).
const G0 = { MZ: -0.4, GX: 0.0, TL: 0.3, TE: 0.55 };
const CZ = G0.MZ + 0.02;
function cestaVuelo(tau) {
  if (tau < G0.TL) { const u = tramo(tau, -0.4, G0.TL); return { x: G0.GX + 0.35 * (1 - u), y: CY + 1.4 * (1 - u * u), z: CZ + 0.25 * (1 - u), rx: 0.5 * (1 - u), ry: 0.25 + 1.6 * (1 - u), rz: -0.4 * (1 - u), cont: 0.04 * (1 - u) }; }
  const d = tau - G0.TL, b = 0.16 * Math.exp(-d * 6) * Math.abs(Math.sin(d * 13));
  return { x: G0.GX, y: CY + b, z: CZ, rx: 0.1 * Math.exp(-d * 5) * Math.sin(d * 16), ry: 0.25, rz: -0.07 * Math.exp(-d * 5) * Math.sin(d * 12), cont: 0.14 * Math.exp(-d * 5) * Math.abs(Math.sin(d * 11)) };
}
function gancho(W, X, tau, m1, m2, Dv) {
  const MZ = G0.MZ, TK = Math.min(m1, 1.6);
  X.mesa({ x: 0, z: MZ, dx: tiembla(tau, G0.TL) });
  const c = cestaVuelo(tau);
  const eh = tau > m2 ? 0.8 * Math.exp(-(tau - m2) * 1.8) : 0;
  X.cesta(Object.assign(c, { eti: etiPega(tau, G0.TE, '100', eh), tic: ticSube(tau, TK, tau > m2 + 1.0 ? 0.5 + 0.3 * Math.sin((tau - m2) * 5) : null) }));
  destello(X, 0, tau, G0.TL, 0.5, G0.GX, CY + 0.25, CZ + 0.3, 0xffd166, 0.5, 0.95);
  destello(X, 1, tau, G0.TE, 0.45, G0.GX + 0.1, CY, CZ + 0.35, 0xffc35a, 0.4, 0.9);
  destello(X, 2, tau, TK + 0.2, 0.5, G0.GX - 0.04, CY + 0.6, CZ + 0.1, 0xef4444, 0.6, 0.9);
  // Cámara: cae con la cesta → empuje a la etiqueta → sube al ticket → órbita → atrás.
  const K1 = [
    [-0.8, [0.75, TOP + 1.9, MZ + 3.0, 0.15, TOP + 1.3, MZ]],
    [0.0, [0.7, TOP + 1.5, MZ + 2.7, 0.12, TOP + 0.95, MZ]],
    [G0.TL, [0.55, TOP + 0.75, MZ + 2.4, 0.05, TOP + 0.2, MZ]],
    [G0.TE + 0.15, [0.4, TOP + 0.45, MZ + 1.9, 0.08, TOP + 0.05, MZ]],
    [TK - 0.05, [-0.3, TOP + 0.7, MZ + 2.2, 0.0, TOP + 0.3, MZ]],
    [TK + 0.45, [-0.55, TOP + 0.9, MZ + 2.4, -0.02, TOP + 0.42, MZ]],
    [Math.max(m2, TK + 1.2), [0.65, TOP + 0.8, MZ + 2.3, 0.0, TOP + 0.35, MZ]],
    [Math.max(Dv, m2 + 1.6), [0.2, TOP + 0.95, MZ + 2.6, 0.0, TOP + 0.35, MZ]]
  ];
  const C = ruta(K1, tau).slice();
  let sh = 0; if (tau > G0.TL && tau < G0.TL + 0.35) sh = 0.05 * Math.exp(-(tau - G0.TL) * 10); if (tau > TK && tau < TK + 0.3) sh = 0.035 * Math.exp(-(tau - TK) * 10);
  C[0] += sh * Math.sin(tau * 83); C[1] += sh * Math.cos(tau * 71);
  camR(W, C, 0.1 * (1 - suave(tramo(tau, -0.4, 0.4))));
}

// ——— escena 1 · «En España es retribución en especie: §tributa en el IRPF §{ding}por lo que vale en el mercado, §aunque sea un detalle» ———
const G1 = { HX: -0.55, HZ: 0.5 };
function esc1(W, X, s, Dv, mk) {
  const m0 = mk(0, 1.9), m1 = mk(1, 2.9), m2 = mk(2, 4.3);
  const g = 0.35, ent = sale(tramo(s, 0, 0.8)), hx = G1.HX - 1.0 * (1 - ent), hz = G1.HZ + 0.3 * (1 - ent);
  const alza = s > m2 ? 0.12 * sale(tramo(s, m2, m2 + 0.4)) : 0;
  W.heroe({ x: hx, z: hz, gira: g, amp: 1 - tramo(s, 0.55, 0.85), fase: s * 8, luz: 0.1 });
  brazos(W.H, 1, 1);
  const mp = manos(hx, hz, g, 1, 1.06, 0);
  const c = { x: mp[0], y: mp[1] - 0.16 + alza, z: mp[2] + 0.12, ry: g, rz: 0.04 * Math.sin(s * 2.6) };
  const eh = s > m1 ? 0.9 * Math.exp(-(s - m1) * 1.2) + 0.15 : 0;
  X.cesta(Object.assign(c, { eti: { q: 1, tipo: '100', rz: 0.06 * Math.sin(s * 3), halo: eh, esc: s > m1 ? 1 + 0.25 * Math.exp(-(s - m1) * 4) : 1 }, tic: ticSube(s, m0, s > m0 + 0.8 ? 0.25 : null) }));
  const P = [c.x, c.y, c.z];
  destello(X, 0, s, m0 + 0.15, 0.5, P[0], P[1] + 0.6, P[2], 0xef4444, 0.6, 0.85);
  destello(X, 1, s, m1, 0.6, P[0] + 0.12, P[1], P[2] + 0.35, 0xffc35a, 0.6, 0.9);
  W.rotulo('irpf', 'IRPF', P[0] - 0.55, P[1] + 0.5, P[2], qq(s, m0 + 0.2, 0.3), '#f87171', 0.26);
  W.rotulo('merc', 'VALOR DE MERCADO', P[0] + 0.15, P[1] - 0.42, P[2] + 0.3, qq(s, m1 + 0.1, 0.3), '#f5b94a', 0.2);
  const K = [[0, [-2.4, 1.9, 4.4, -1.0, 1.2, 0.6]], [0.8, [-0.6, 1.75, 3.7, -0.4, 1.2, 0.9]], [m0, [0.2, 1.85, 3.5, -0.35, 1.3, 1.0]],
    [m1 - 0.05, [0.4, 1.6, 3.2, -0.3, 1.2, 1.0]], [m1 + 0.4, [-0.1, 1.45, 2.95, -0.35, 1.15, 1.05]], [m2, [-0.9, 1.7, 3.4, -0.38, 1.25, 1.0]], [Math.max(Dv, m2 + 1.2), [-1.3, 2.0, 3.9, -0.4, 1.3, 0.9]]];
  camR(W, ruta(K, s));
}

// ——— escena 2 · «¿Y quién paga esos 15? §La empresa los ingresa a cuenta en Hacienda §{caja}y, si te los descuenta, salen de tu nómina» ———
// EMPRESA: maniquí de la multitud (gris). TÚ: el héroe con la cesta. HACIENDA: la puerta roja al fondo.
const G2 = { EX: -1.05, EZ: 0.55, TX: 1.0, TZ: 0.6, PX: 0, PZ: -2.4 };
function esc2(W, X, s, Dv, mk) {
  const m0 = mk(0, 1.5), m1 = mk(1, 3.4);
  const gT = -0.5, gE = 0.5;
  W.heroe({ x: G2.TX, z: G2.TZ, gira: gT, luz: 0.1 - 0.1 * tramo(s, m1, m1 + 0.4) });
  brazos(W.H, 1, 1);
  const mp = manos(G2.TX, G2.TZ, gT, 1, 1.06, 0);
  X.cesta({ x: mp[0], y: mp[1] - 0.16, z: mp[2] + 0.1, ry: gT, eti: { q: 1, tipo: '100' }, tic: { sube: 1, halo: 0.2 } });
  X.gente = { x: G2.EX, z: G2.EZ, rot: gE, amp: 0, color: 0xf5b94a, cq: 0, brillo: 0.3 };
  W.puerta({ x: G2.PX, z: G2.PZ, rot: 0, luz: 0.85 });
  const PU = [G2.PX, 1.4, G2.PZ + 0.1], E = [G2.EX + 0.25, 1.45, G2.EZ + 0.35], TU = [mp[0] - 0.05, mp[1] + 0.45, mp[2]];
  // Tres monedas rojas (los 15 €): flotan con «¿?» sobre la cesta → m0: de la empresa a Hacienda → m1: tres más salen de TÚ hacia la empresa.
  for (let i = 0; i < 3; i++) {
    let p;
    if (s < m0) { const q = rebote(tramo(s, 0.15 + 0.08 * i, 0.5 + 0.08 * i)); p = [TU[0] - 0.25 + 0.25 * i, TU[1] + 0.05 * Math.sin(s * 3 + i), TU[2]]; X.moneda(i, { x: p[0], y: p[1], z: p[2], rx: PI / 2 - 0.3, esc: 0.55 * q, color: 'roja' }); }
    else { p = s < m0 + 0.15 + 0.1 * i ? E : arco(s, m0 + 0.15 + 0.1 * i, 0.7, E, [PU[0] - 0.2 + 0.2 * i, PU[1], PU[2]], 0.7);
      const dentro = s > m0 + 0.95 + 0.1 * i; if (!dentro) X.moneda(i, { x: p[0], y: p[1], z: p[2], rx: PI / 2 - 0.3, rz: s * 6, esc: 0.55, color: 'roja' }); }
    if (s > m1) { const q = arco(s, m1 + 0.1 * i, 0.65, [TU[0] - 0.2 + 0.2 * i, TU[1] - 0.2, TU[2]], E, 0.55); if (s < m1 + 0.75 + 0.1 * i) X.moneda(3 + i, { x: q[0], y: q[1], z: q[2], rx: PI / 2 - 0.3, rz: -s * 6, esc: 0.55, color: 'roja' }); }
  }
  destello(X, 0, s, m0 + 0.85, 0.6, PU[0], PU[1], PU[2] + 0.3, 0xef4444, 0.8, 0.9);
  destello(X, 1, s, m1, 0.5, TU[0], TU[1] - 0.2, TU[2] + 0.2, 0xef4444, 0.6, 0.9);
  destello(X, 2, s, m1 + 0.7, 0.5, E[0], E[1], E[2] + 0.2, 0xf5b94a, 0.6, 0.8);
  W.rotulo('quien', '¿QUIÉN PAGA?', TU[0] - 0.05, TU[1] + 0.42, TU[2], qq(s, 0.2, 0.3) * (1 - tramo(s, m0 - 0.1, m0 + 0.1)), '#f87171', 0.22);
  W.rotulo('emp', 'EMPRESA', G2.EX, 2.12, G2.EZ + 0.1, qq(s, 0.3, 0.3), '#f5b94a', 0.22);
  W.rotulo('tu', 'TÚ', G2.TX + 0.05, 2.12, G2.TZ + 0.1, qq(s, 0.4, 0.3), '#5eead4', 0.22);
  W.rotulo('hac', 'HACIENDA', G2.PX, 3.05, G2.PZ + 0.1, qq(s, m0 - 0.1, 0.3), '#f87171', 0.3);
  const K = [[0, [1.6, 1.85, 3.2, 0.75, 1.55, 0.3]], [m0 - 0.1, [1.25, 2.0, 3.9, 0.5, 1.55, 0.1]], [m0 + 0.6, [0.2, 2.2, 5.7, 0.0, 1.45, -0.7]],
    [m1 - 0.05, [-0.4, 2.1, 5.6, 0.05, 1.45, -0.5]], [m1 + 0.5, [0.7, 1.9, 5.0, 0.1, 1.45, 0.0]], [Math.max(Dv, m1 + 1.5), [0.2, 2.0, 5.4, 0.0, 1.45, -0.2]]];
  camR(W, ruta(K, s));
}

// ——— escena 3 · «Lo que casi nadie sabe: §si no te los descuenta, §esos 15 euros también son sueldo. §{tic}En tu renta, la cesta cuenta 115» ———
function esc3(W, X, s, Dv, mk) {
  const m0 = mk(0, 1.4), m1 = mk(1, 2.7), m2 = mk(2, 4.6), MZ = G0.MZ;
  X.mesa({ x: 0, z: MZ, dx: tiembla(s, m2) });
  const tipo = s >= m2 ? '115' : '100', eh = s > m2 ? 0.85 * Math.exp(-(s - m2) * 1.3) + 0.3 : 0;
  X.cesta({ x: 0, y: CY, z: CZ, ry: 0.25, eti: { q: 1, tipo, rz: (s > m2 ? 0.25 * Math.exp(-(s - m2) * 4) * Math.sin((s - m2) * 14) : 0.04 * Math.sin(s * 2)), halo: eh, esc: s > m2 ? 1 + 0.35 * Math.exp(-(s - m2) * 3) : 1 }, tic: { sube: 1, halo: 0.15 } });
  // EMPRESA a la derecha; en m0 levanta la mano (las monedas aparecen tachadas sobre TÚ: no hay descuento); en m1 van a la etiqueta.
  X.gente = { x: 1.45, z: 0.35, rot: -0.8, amp: 0, color: 0xf5b94a, cq: 0, brillo: 0.3 };
  const ET = [0.1 * Math.cos(0.25) + 0.24 * Math.sin(0.25), CY - 0.01, CZ + 0.24];
  for (let i = 0; i < 3; i++) {
    const A = [1.2 - 0.2 * i, 1.7, 0.45], B = [ET[0], ET[1] + 0.05, ET[2] + 0.05];
    if (s > m0 && s < m1) { const q = rebote(tramo(s, m0 + 0.08 * i, m0 + 0.35 + 0.08 * i)); X.moneda(i, { x: A[0], y: A[1] + 0.04 * Math.sin(s * 3 + i), z: A[2], rx: PI / 2 - 0.3, esc: 0.5 * q, color: 'amb' }); }
    else if (s >= m1 && s < m1 + 0.7 + 0.1 * i) { const p = arco(s, m1 + 0.1 * i, 0.6, A, B, 0.45); X.moneda(i, { x: p[0], y: p[1], z: p[2], rx: PI / 2 - 0.3, rz: s * 7, esc: 0.5 * (1 - 0.6 * tramo(s, m1 + 0.4 + 0.1 * i, m1 + 0.6 + 0.1 * i)), color: 'amb' }); }
  }
  W.rotulo('mas', '+ 15 €', 1.0, 2.05, 0.45, qq(s, m0 + 0.2, 0.3) * (1 - tramo(s, m1 + 0.4, m1 + 0.6)), '#f5b94a', 0.24);
  destello(X, 0, s, m1 + 0.6, 0.5, ET[0], ET[1], ET[2] + 0.2, 0xffc35a, 0.5, 0.9);
  destello(X, 1, s, m2, 0.7, ET[0], ET[1], ET[2] + 0.25, 0xffc35a, 0.7, 0.95);
  const K = [[0, [-1.2, TOP + 1.0, MZ + 2.6, 0.1, TOP + 0.5, MZ]], [m0, [-0.4, TOP + 0.9, MZ + 2.9, 0.45, TOP + 0.6, MZ + 0.3]], [m1, [0.2, TOP + 0.85, MZ + 2.7, 0.45, TOP + 0.5, MZ + 0.3]],
    [m1 + 0.7, [0.45, TOP + 0.5, MZ + 1.75, 0.12, TOP + 0.22, MZ]], [m2 + 0.1, [0.25, TOP + 0.4, MZ + 1.45, 0.1, TOP + 0.2, MZ]], [Math.max(Dv, m2 + 1.3), [-0.35, TOP + 0.55, MZ + 1.7, 0.08, TOP + 0.25, MZ]]];
  const C = ruta(K, s).slice(); if (s > m2 && s < m2 + 0.3) { const sh = 0.03 * Math.exp(-(s - m2) * 10); C[0] += sh * Math.sin(s * 83); C[1] += sh * Math.cos(s * 71); }
  camR(W, C);
}

// ——— escena 4 · «Cuando te llegue, §mira si tu nómina de diciembre §la trae como especie §{pop}y guárdala para la renta. §Porque la cesta también es sueldo» ———
const G4 = { HX: 0.85, HZ: 0.6, BX: -0.95, BZ: 0.4 };
function esc4(W, X, s, Dv, mk) {
  const m0 = mk(0, 1.0), m1 = mk(1, 2.6), m2 = mk(2, 3.6), m3 = mk(3, 5.0);
  const g = -0.45;
  const lit = suave(tramo(s, m2 + 0.4, m2 + 0.8));
  W.heroe({ x: G4.HX, z: G4.HZ, gira: g, luz: 0.1 + 0.9 * lit });
  brazos(W.H, 1, 1);
  const mp = manos(G4.HX, G4.HZ, g, 1, 1.06, 0), HAND = [mp[0], mp[1] - 0.16, mp[2] + 0.1];
  // La cesta le cae en las manos (0 → 0,45 s).
  let c; if (s < 0.45) { const u = tramo(s, 0, 0.45); c = { x: HAND[0], y: HAND[1] + 2.2 * (1 - u * u), z: HAND[2], rx: 0.8 * (1 - u), ry: g + 1.2 * (1 - u) }; }
  else { const d = s - 0.45; c = { x: HAND[0], y: HAND[1] - 0.08 * Math.exp(-d * 8) * Math.abs(Math.sin(d * 18)), z: HAND[2], ry: g, cont: 0.1 * Math.exp(-d * 6) * Math.abs(Math.sin(d * 12)) }; }
  X.cesta(Object.assign(c, { eti: { q: 1, tipo: '100', halo: s > m3 ? 0.8 * Math.exp(-(s - m3) * 1.5) : 0, esc: s > m3 ? 1 + 0.3 * Math.exp(-(s - m3) * 4) : 1 } }));
  destello(X, 0, s, 0.45, 0.45, HAND[0], HAND[1], HAND[2] + 0.2, 0xffd166, 0.5, 0.85);
  // Nómina: entra en m0 delante; en m1 se resalta la fila de la especie; en m2 vuela a la caja «RENTA».
  const NP = [-0.15, 1.55, 1.15], BOX = [G4.BX, 0.55, G4.BZ];
  if (s > m0 - 0.05 && s < m2 + 0.7) {
    let o;
    if (s < m2) { const q = sale(tramo(s, m0 - 0.05, m0 + 0.35)); o = { x: NP[0] - 1.2 * (1 - q), y: NP[1] + 0.02 * Math.sin(s * 2), z: NP[2], ry: 0.15 + 0.8 * (1 - q), rz: 0.3 * (1 - q), esc: 0.6 + 0.4 * q }; }
    else { const p = arco(s, m2, 0.6, NP, BOX, 0.5), u = tramo(s, m2, m2 + 0.6); o = { x: p[0], y: p[1], z: p[2], rx: -1.3 * u, ry: 0.15, esc: 1 - 0.5 * u }; }
    X.nomina(Object.assign(o, { res: s > m1 }));
  }
  destello(X, 1, s, m1, 0.6, NP[0], NP[1] - 0.04, NP[2] + 0.15, 0xffc35a, 0.7, 0.9);
  if (s > m2 - 0.3) W.caja({ x: G4.BX, z: G4.BZ, rot: 0.3, luz: 0.4 + 0.6 * (s > m2 + 0.6 ? Math.exp(-(s - m2 - 0.6) * 2) : 0) });
  W.rotulo('renta', 'RENTA', G4.BX, 1.2, G4.BZ + 0.2, qq(s, m2 - 0.2, 0.3), '#5eead4', 0.26);
  destello(X, 2, s, m2 + 0.6, 0.6, G4.BX, 0.7, G4.BZ + 0.3, 0x5eead4, 0.8, 0.9);
  const K = [[0, [0.7, 2.2, 3.6, 0.5, 1.6, 0.2]], [m0 - 0.05, [0.3, 1.8, 3.4, 0.1, 1.45, 0.4]], [m1 - 0.1, [-0.1, 1.65, 2.75, -0.12, 1.52, 0.9]],
    [m1 + 0.4, [-0.25, 1.62, 2.55, -0.15, 1.5, 0.95]], [m2 + 0.5, [0.0, 1.9, 4.3, -0.2, 1.1, 0.1]], [m3 - 0.1, [0.3, 1.9, 4.0, 0.0, 1.2, 0.2]],
    [m3 + 0.5, [1.25, 1.6, 2.6, 0.75, 1.35, 0.7]], [Math.max(Dv - 0.8, m3 + 1.3), [1.6, 1.75, 2.9, 0.8, 1.38, 0.6]]];
  camR(W, ruta(K, s));
}
`;

// Capa 2D: rótulos de 2–4 palabras en el tercio bajo (y ≈ 1.330 px); una nota pequeña abajo a la izquierda.
const nota = (txt) => `<div class="nota">${txt}</div>`;
const rt = (cls, txt, top) => `<div class="rt ${cls}" data-t="translateX(-50%)"${top ? ` style="top:${top}px"` : ''}>${txt}</div>`;
const R_CESTA = rt('g amb', '<small>TU CESTA DE NAVIDAD</small><span class="a">= SUELDO</span>', 1300);
const ESCENAS = [
  // 0 · Gancho: «TU CESTA = SUELDO» ya puesto → «100 € = SUELDO» al pegarse la etiqueta → «HACIENDA: 15 €» con el ticket.
  { html: () => R_CESTA + rt('g amb', '<small>PARA HACIENDA</small><span class="a">100 € = SUELDO</span>', 1300) +
      rt('g roja', '<small>HACIENDA</small><span class="r">15 € DE IRPF</span>', 1300) + nota('Ejemplo: cesta de 100 € y un 15 % de retención.'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, m1 = M[1] != null ? M[1] : 1.6, m2 = M[2] != null ? M[2] : 2.6, TK = Math.min(m1, 1.6), r = el.querySelectorAll('.rt');
      ver(r[0], s, -1, 0.55); ver(r[1], s, 0.55, TK); ver(r[2], s, TK + 0.05); ver(el.querySelector('.nota'), s, m2 + 0.2); } },
  // 1 · EN ESPECIE → TRIBUTA EN EL IRPF → POR SU VALOR DE MERCADO → AUNQUE SEA UN DETALLE.
  { html: () => rt('amb', 'RETRIBUCIÓN <span class="a">EN ESPECIE</span>') + rt('roja', 'TRIBUTA EN EL <span class="r">IRPF</span>') + rt('amb p', 'POR SU VALOR<br><span class="a">DE MERCADO</span>') +
      rt('', 'AUNQUE SEA <span class="a">UN DETALLE</span>') + nota('Ley del IRPF, arts. 42 y 43: rentas en especie,<br>valoradas por su valor normal de mercado.'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.9, m1 = M[1] != null ? M[1] : 2.9, m2 = M[2] != null ? M[2] : 4.3, r = el.querySelectorAll('.rt');
      ver(r[0], s, 0.05, m0); ver(r[1], s, m0 + 0.05, m1); ver(r[2], s, m1 + 0.05, m2); ver(r[3], s, m2 + 0.05); ver(el.querySelector('.nota'), s, m1 + 0.3); } },
  // 2 · ¿QUIÉN PAGA LOS 15 €? → INGRESO A CUENTA → SI TE LO DESCUENTA: TU NÓMINA.
  { html: () => rt('roja', '¿QUIÉN PAGA <span class="r">LOS 15 €</span>?') + rt('amb p', 'LA EMPRESA HACE UN<br><span class="a">INGRESO A CUENTA</span>') + rt('roja p', 'SI TE LO DESCUENTA:<br><span class="r">SALE DE TU NÓMINA</span>') +
      nota('Reglamento del IRPF, art. 102: ingreso a cuenta =<br>valor de la cesta × tu tipo de retención.'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.5, m1 = M[1] != null ? M[1] : 3.4, r = el.querySelectorAll('.rt');
      ver(r[0], s, 0.05, m0); ver(r[1], s, m0 + 0.05, m1); ver(r[2], s, m1 + 0.05); ver(el.querySelector('.nota'), s, m0 + 0.4); } },
  // 3 · LO QUE CASI NADIE SABE → ¿Y SI NO TE LO DESCUENTA? → 15 € TAMBIÉN SON SUELDO → EN TU RENTA: 115 €.
  { html: () => rt('amb', 'LO QUE <span class="a">CASI NADIE SABE</span>') + rt('roja', '¿Y SI <span class="r">NO</span> TE LO DESCUENTA?') + rt('amb p', 'ESOS 15 €<br><span class="a">TAMBIÉN SON SUELDO</span>') +
      rt('g amb', '<small>EN TU RENTA, LA CESTA</small><span class="a">115 €</span>', 1300) + nota('Ley del IRPF, art. 43.2: se suma el ingreso a cuenta<br>no repercutido. En la renta, los 15 € se restan como ya pagados.'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.4, m1 = M[1] != null ? M[1] : 2.7, m2 = M[2] != null ? M[2] : 4.6, r = el.querySelectorAll('.rt');
      ver(r[0], s, 0.05, m0); ver(r[1], s, m0 + 0.05, m1); ver(r[2], s, m1 + 0.05, m2); ver(r[3], s, m2 + 0.05); ver(el.querySelector('.nota'), s, m2 + 0.4); } },
  // 4 · CUANDO TE LLEGUE → MIRA LA NÓMINA DE DICIEMBRE → ¿APARECE EN ESPECIE? → GUÁRDALA PARA LA RENTA → LA CESTA TAMBIÉN ES SUELDO. Cola: el rótulo del fotograma 0.
  { html: () => rt('', 'CUANDO <span class="t">TE LLEGUE</span>') + rt('turq p', 'MIRA TU NÓMINA<br><span class="t">DE DICIEMBRE</span>') + rt('amb', '¿APARECE <span class="a">EN ESPECIE</span>?') +
      rt('turq', 'GUÁRDALA PARA <span class="t">LA RENTA</span>') + rt('amb p', 'LA CESTA<br><span class="a">TAMBIÉN ES SUELDO</span>') + R_CESTA +
      nota('Nómina de ejemplo. La empresa tiene que comunicarte el ingreso<br>a cuenta y darte el certificado (Reglamento del IRPF, art. 108).'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, d = (j, v) => M[j] != null ? M[j] : v, m0 = d(0, 1.0), m1 = d(1, 2.6), m2 = d(2, 3.6), m3 = d(3, 5.0), r = el.querySelectorAll('.rt');
      const cola = e.fin - e.ini - 0.8; ver(r[0], s, 0.05, m0); ver(r[1], s, m0 + 0.05, m1); ver(r[2], s, m1 + 0.05, m2); ver(r[3], s, m2 + 0.05, m3); ver(r[4], s, m3 + 0.05, cola);
      ver(el.querySelector('.nota'), s, m0 + 0.3, m2);
      r[5].style.opacity = s >= cola ? 1 : 0; r[5].style.transform = 'translateX(-50%)'; } }
];

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar();
  const ultima = k === ESC.length - 1, Dv = (e.fin - e.ini) - (ultima ? 0 : 0.3);
  const M = e.seg.flatMap(g => g.marcas);
  const mk = (j, def) => (M[j] != null ? M[j] : def);
  W.cam.up.set(0, 1, 0);
  if (k === 0) gancho(W, X, s, mk(1, 1.6), mk(2, 2.6), Dv);
  else if (ultima && s >= Dv - 0.8) gancho(W, X, s - Dv, 9, 9, 4);   // cola: el encuadre del fotograma 0 (bucle)
  else [null, esc1, esc2, esc3, esc4][k](W, X, s, Dv, mk);
  const uno = X.gente;
  W.multitud(t, { directo: (i) => (i === 0 && uno ? uno : { x: -60, z: -60, esc: 0 }) });
};

const pildoras = {
  'es-cesta-navidad-irpf': pildora3d({
    slug: 'es-cesta-navidad-irpf', cuenta: 'es',
    T: { es: { titulo: 'Esa cesta de Navidad de la empresa es sueldo para Hacienda', guion: GUION } },
    fijo: () => `<div class="hud i fmt">TU NÓMINA</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>`,
    cssExtra: CSS, scriptExtra: SCRIPT,
    datos: () => ({ ETI, TICKET, PCT }),
    escenas: ESCENAS, tres: TRES,
    voz: VOZ, cola: 0.8, corte2d: 'seco',
    texto: { es: TEXTO }
  })
};

module.exports = { pildoras };
