// Píldora (≈38 s) · @finanziapp.es (España), en 3D (reels-voz/tres.js), «Tus derechos».
// es-regalo-cambio · «Ese regalo que no te gusta: la tienda no está obligada a cambiártelo. Solo si lo ofrece.»
// Continuación de es-devolucion-tienda-internet (1.408 vistas, 53 % de retención): mismo mostrador y misma placa «NO OBLIGADOS».
// Guion final y verificado: guiones/2026-12-es-regalo-cambio.md (fuentes, gancho, escenas, cuentas, texto y portada).
// Publicación prevista: miércoles 9/12/2026, hacia las 12:30 de Madrid (11:30 UTC).
//
// Fuentes de cada dato (todas consultadas el 8-dic-2026):
// - Real Decreto Legislativo 1/2007 (TRLGDCU), texto consolidado del BOE (última actualización publicada el 25/11/2026):
//   https://www.boe.es/buscar/act.php?id=BOE-A-2007-20555
//   · art. 61.2: lo ofrecido en la oferta, promoción o publicidad «serán exigibles por los consumidores y usuarios, aún cuando no
//     figuren expresamente en el contrato celebrado o en el documento o comprobante recibido».
//   · art. 68.2: hay desistimiento «en los supuestos previstos legal o reglamentariamente y cuando así se le reconozca en la oferta,
//     promoción publicidad o en el propio contrato» (en tienda, solo si la tienda lo reconoce).
//   · art. 102.1: a distancia, «catorce días naturales sin indicar el motivo». El derecho es del «consumidor» que contrató.
//   · art. 104.b): desde que el consumidor «o un tercero por él indicado, distinto del transportista, adquiera la posesión material».
//   · art. 120.1: faltas de conformidad que se manifiesten «en un plazo de tres años desde la entrega en el caso de bienes»
//     (redacción del RDL 7/2021, con efectos de 1 de enero de 2022); segunda mano: se puede pactar menos, mínimo un año.
// - Código Civil, art. 5: el día de partida no cuenta. https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763#a5
// - Tienda física: «los establecimientos físicos no tienen obligación de admitir devoluciones. Si lo hacen, deben informar […] en
//   carteles visibles en la tienda, en el tique o en la factura»; reembolso «en efectivo, en el mismo medio […] o con un vale de
//   tienda». Centro Europeo del Consumidor en España (Ministerio de Derechos Sociales, Consumo y Agenda 2030), folleto «Derecho
//   de desistimiento», julio de 2026, p. 12: https://portal-cec.consumo.gob.es/sites/default/files/documentos/FOLLETO_DERECHO_DESISTIMIENTO_JULIO_2026.pdf
// - Consumo Responde (Junta de Andalucía), «Los tiques-regalo para cambios y devoluciones no tienen una fecha límite para su uso»:
//   «la devolución o sustitución de un artículo solo es obligatoria cuando presenta una falta de conformidad, defecto o tara»;
//   las condiciones «deben estar visibles y comunicarse de manera clara antes de efectuar la compra»; garantía general de tres años.
//   https://www.consumoresponde.es/actualidad/noticias/tiques-regalo-cambios-devoluciones-no-tienen-fecha-limite-uso
// Las fechas del vídeo son un EJEMPLO (nota «Ejemplo»): llega el jue 10/12/2026, último día el jue 24/12/2026; Reyes, mié 6/1/2027.
const { pildora3d } = require('./tres');
const { VOZ_NARRADOR } = require('./_comun');
// Misma voz que es-devolucion-tienda-internet (Charon peninsular, tempo 1,08: a 1,2 salía a 3,84 palabras/s).
const VOZ = { ...VOZ_NARRADOR, es: { ...VOZ_NARRADOR.es, tempo: 1.08 } };
const { cuadra } = require('../reels/_comun');

// ——— cuentas (las del guion) ———
const DIA_MS = 86400000, f = (s) => Date.UTC(...s.split('-').map((n, i) => i === 1 ? n - 1 : +n));
const iso = (ms) => new Date(ms).toISOString().slice(0, 10), wd = (s) => new Date(f(s)).getUTCDay();
cuadra('10-dic-2026 es jueves (llega)', wd('2026-12-10'), 4);
cuadra('día 1 = el siguiente a la entrega (CC 5.1)', iso(f('2026-12-10') + DIA_MS), '2026-12-11');
cuadra('día 14 = 24-dic-2026', iso(f('2026-12-10') + 14 * DIA_MS), '2026-12-24');
cuadra('24-dic-2026 es jueves', wd('2026-12-24'), 4);
cuadra('6-ene-2027 (Reyes) es miércoles', wd('2027-01-06'), 3);
cuadra('Reyes cae 13 días después del último día', (f('2027-01-06') - f('2026-12-24')) / DIA_MS, 13);
cuadra('Reyes sería el día 27 contando desde la entrega', (f('2027-01-06') - f('2026-12-10')) / DIA_MS, 27);
cuadra('garantía: 3 años desde la entrega (ej. 10-12-2026 → 10-12-2029, de fecha a fecha)', iso(Date.UTC(2026 + 3, 11, 10)), '2029-12-10');
// Hojas del calendario: d = 0…14 → 10…24-dic-2026; d = 50 → 6-ene-2027 (Reyes).
const MESES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'], SEM = ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'];
const hojaDia = (d) => {
  const x = new Date(d === 50 ? f('2027-01-06') : f('2026-12-10') + d * DIA_MS);
  const eti = d === 50 ? 'REYES' : d === 0 ? 'LLEGA' : d === 14 ? 'ÚLTIMO DÍA' : 'DÍA ' + d;
  return { cab: SEM[x.getUTCDay()] + ' · ' + MESES[x.getUTCMonth()], num: x.getUTCDate(), eti, tipo: d === 50 ? 'roja' : d === 0 ? 'turq' : d === 14 ? 'amb' : 'gris', finde: x.getUTCDay() === 0 || x.getUTCDay() === 6 };
};
const HOJAS = {}; [...Array(15).keys(), 50].forEach(d => { HOJAS[d] = hojaDia(d); });
cuadra('pantalla: hoja 0 = JUE · DIC 10 LLEGA', HOJAS[0].cab + ' ' + HOJAS[0].num + ' ' + HOJAS[0].eti, 'JUE · DIC 10 LLEGA');
cuadra('pantalla: hoja 1 = DÍA 1 (11 DIC)', HOJAS[1].num + ' ' + HOJAS[1].eti, '11 DÍA 1');
cuadra('pantalla: hoja 14 = JUE · DIC 24 ÚLTIMO DÍA', HOJAS[14].cab + ' ' + HOJAS[14].num + ' ' + HOJAS[14].eti, 'JUE · DIC 24 ÚLTIMO DÍA');
cuadra('pantalla: hoja 50 = MIÉ · ENE 6 REYES', HOJAS[50].cab + ' ' + HOJAS[50].num + ' ' + HOJAS[50].eti, 'MIÉ · ENE 6 REYES');

const TEXTO = `Ese regalo que no te gusta: la tienda no está obligada a cambiártelo. Solo si lo ofrece. 🎁

• En España, en una tienda física no hay un derecho legal a cambiar o devolver algo que no tiene ningún defecto. Si la tienda lo admite, tiene que informar de sus condiciones (en carteles, en el tique o en la factura) y cumplirlas: lo que anuncia se le puede exigir aunque no venga en el tique.
• Esas condiciones las pone la tienda: el plazo, si te da otro producto, un vale o el dinero, y qué artículos no admite (por ejemplo, ropa interior o de baño).
• Si se compró por internet o por teléfono a una empresa, hay 14 días naturales para desistir sin dar explicaciones. El derecho es de quien hizo la compra, y los días cuentan desde que se recibe el pedido, no desde el día en que se regala.
• Si tiene un defecto, no depende de lo que ofrezca la tienda: es la garantía legal, 3 años desde la entrega en productos nuevos. Guarda el tique o la factura.

Para hoy: antes de comprar un regalo, pregunta por la política de cambios (plazo, y si dan el dinero o un vale) y pide ticket regalo.

Guárdalo 🔖 y mándaselo a quien aún tiene regalos por comprar.

Contenido educativo, no es asesoramiento financiero.

Fuentes: Real Decreto Legislativo 1/2007 (Ley General para la Defensa de los Consumidores y Usuarios), arts. 61, 68, 102, 104 y 120, BOE, texto consolidado; Código Civil, art. 5; Centro Europeo del Consumidor en España (Ministerio de Derechos Sociales, Consumo y Agenda 2030), folleto «Derecho de desistimiento», julio de 2026; Consumo Responde (Junta de Andalucía). Fechas del vídeo: ejemplo. Consultado el 8/12/2026.

#navidad #regalos #derechosdelconsumidor #consumo #finanzaspersonales`;
cuadra('texto de la publicación ≤ 1.900 caracteres', TEXTO.length <= 1900, true);

const GUION = [
  [0, 'Ese regalo que no te gusta: §la tienda *no está obligada* a cambiártelo. §{pop}Solo si *lo ofrece*.'],
  [1, 'En España, en una tienda física, §cambiar algo que *no tiene defecto* no es un derecho: §{ding}depende de *la política de la tienda*.'],
  [2, 'Eso sí: lo que anuncia *le obliga*. §Lo que ponga el cartel §o el *ticket regalo*: §{caja}cambio, *vale o dinero*.'],
  [3, '¿Y si lo compraron por internet? §Ahí sí hay *14 días* para devolverlo, §{ding}pero el derecho es de *quien lo compró*.'],
  [4, 'Y cuentan *desde que llega*, §no desde Reyes. §{tic}Si llegó el 10 de diciembre, §el último día es *el 24*.'],
  [5, 'Si tiene un defecto, *es garantía*: §tres años. §Hoy, antes de comprar, §pregunta por los cambios §{pop}y pide *ticket regalo*. §Sin defecto, *decide la tienda*.']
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

// Mundo 3D propio: mostrador con la placa «NO OBLIGADOS», caja de regalo con tapa y lazo, jersey navideño feo, cruz roja,
// ticket regalo, cartel de condiciones, vale, monedas, caja de cartón, sello («14 DÍAS» / «3 AÑOS»), taco de calendario y halos.
// Todo se apaga al principio de cada fotograma (X3.apagar()).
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
// Punto local (lx, ly, lz) de un objeto girado g en (hx, hz) → mundo.
function local(hx, hz, g, lx, ly, lz) { return [hx + lx * Math.cos(g) + lz * Math.sin(g), ly, hz - lx * Math.sin(g) + lz * Math.cos(g)]; }
function pasa(s, seq, t0, per) {
  const n = seq.length - 1; if (s < t0) return { abajo: seq[0], hoja: null, a: 0, j: 0 };
  const k = (s - t0) / per, j = Math.floor(k);
  if (j >= n) return { abajo: seq[n], hoja: null, a: 0, j: n };
  return { abajo: seq[j + 1], hoja: seq[j], a: k - j, j };
}
const rango = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const qq = (s, a, d) => sale(tramo(s, a, a + (d || 0.45)));

const X3 = (() => {
  const W = W3, T = W.T, S = W.S, objs = [];
  const grupo = () => { const g = new T.Group(); g.visible = false; S.add(g); objs.push(g); return g; };
  const mat = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.55, metalness: 0.08 }, o || {}));
  const pieza = (g, geo, m, x, y, z) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; g.add(o); return o; };
  const lienzo = (w, h, pintar) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); if (pintar) pintar(x, w, h);
    const tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding; tx.anisotropy = 4; return { c, x, tx, clave: null }; };
  const haloTx = lienzo(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }).tx;
  const basico = (tx, o) => new T.MeshBasicMaterial(Object.assign({ map: tx, toneMapped: false, transparent: true }, o || {}));
  const caraTx = (tx) => new T.MeshBasicMaterial({ map: tx, toneMapped: false });
  const pon = (g, o) => { g.visible = true; g.position.set(o.x, o.y, o.z); g.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); g.scale.setScalar(Math.max(0.001, o.esc == null ? 1 : o.esc)); };

  // ——— mostrador (1,9 × 1,05 × 0,7 m; origen en el suelo, centro) con la placa roja «NO OBLIGADOS» (de extenso-devolucion-es.js) ———
  const MW = 1.9, MH = 1.05, MD = 0.7, TOP = MH + 0.07;
  const mosG = grupo();
  const mCuerpo = mat(0x334155, { roughness: 0.6 }), frenteTx = lienzo(760, 420, (x, w, h) => { x.fillStyle = '#3b4a61'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#2b384c'; for (let k = 0; k < 6; k++) x.fillRect(0, 40 + k * 66, w, 8); x.strokeStyle = '#64748b'; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); }).tx;
  pieza(mosG, new T.BoxGeometry(MW, MH, MD), [mCuerpo, mCuerpo, mCuerpo, mCuerpo, caraTx(frenteTx), mCuerpo], 0, MH / 2, 0);
  pieza(mosG, new T.BoxGeometry(MW + 0.14, 0.07, MD + 0.12), mat(0xe2e8f0, { roughness: 0.35 }), 0, MH + 0.035, 0);
  pieza(mosG, new T.BoxGeometry(0.46, 0.26, 0.36), mat(0x1f2937, { roughness: 0.4 }), -0.62, MH + 0.2, -0.12);
  const mPant = mat(0x0f172a, { emissive: 0x7f1d1d, emissiveIntensity: 0.6 });
  const pantR = pieza(mosG, new T.BoxGeometry(0.34, 0.2, 0.03), mPant, -0.62, MH + 0.45, -0.21); pantR.rotation.x = -0.3;
  const placaTx = lienzo(800, 216, (x, w, h) => { x.fillStyle = '#dc2626'; x.beginPath(); x.roundRect(4, 4, w - 8, h - 8, 26); x.fill();
    x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 9; x.beginPath(); x.roundRect(20, 20, w - 40, h - 40, 18); x.stroke();
    x.fillStyle = '#ffffff'; x.font = '900 104px Inter, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('NO OBLIGADOS', w / 2, h / 2 + 6); }).tx;
  const placaG = new T.Group(); mosG.add(placaG);
  const mPl = mat(0x991b1b);
  const placa = new T.Mesh(new T.BoxGeometry(1.6, 0.43, 0.05), [mPl, mPl, mPl, mPl, caraTx(placaTx), mPl]); placa.castShadow = true; placaG.add(placa);
  // o = { x, z, ry, dx (temblor), placa: { y, rz, rx, dz, esc } | null, pant (0..1: la pantalla de la caja registradora se enciende en rojo) }
  function mostrador(o) {
    mosG.visible = true; mosG.position.set(o.x + (o.dx || 0), 0, o.z); mosG.rotation.set(0, o.ry || 0, 0);
    mPant.emissiveIntensity = 0.6 + 2.2 * (o.pant || 0);
    const p = o.placa; placaG.visible = !!p;
    if (p) { placaG.position.set(0, p.y == null ? 0.56 : p.y, MD / 2 + 0.035 + (p.dz || 0)); placaG.rotation.set(p.rx || 0, 0, p.rz || 0); placaG.scale.setScalar(p.esc || 1); }
  }

  // ——— caja de regalo (0,56 × 0,42 × 0,5 m; origen en el centro) envuelta en rojo, cinta dorada y tapa con lazo ———
  const RW = 0.56, RH = 0.42, RD = 0.5;
  const regG = grupo();
  const papelTx = lienzo(256, 256, (x, w, h) => { x.fillStyle = '#c81e3a'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.22)';
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { x.beginPath(); x.arc(20 + i * 44 + (j % 2) * 22, 20 + j * 44, 6, 0, 2 * PI); x.fill(); } }).tx;
  const mPapel = new T.MeshStandardMaterial({ map: papelTx, roughness: 0.5, metalness: 0.05 });
  const mCinta = mat(0xf2c14e, { metalness: 0.5, roughness: 0.3, emissive: 0x6b4a0a, emissiveIntensity: 0.4 });
  pieza(regG, new T.BoxGeometry(RW, RH, RD), mPapel, 0, 0, 0);
  pieza(regG, new T.BoxGeometry(0.09, RH + 0.01, RD + 0.01), mCinta, 0, 0, 0);
  pieza(regG, new T.BoxGeometry(RW + 0.01, RH + 0.01, 0.09), mCinta, 0, 0, 0);
  const tapaG = new T.Group(); regG.add(tapaG);
  pieza(tapaG, new T.BoxGeometry(RW + 0.05, 0.1, RD + 0.05), mPapel, 0, 0, 0);
  pieza(tapaG, new T.BoxGeometry(0.095, 0.105, RD + 0.06), mCinta, 0, 0, 0);
  pieza(tapaG, new T.BoxGeometry(RW + 0.06, 0.105, 0.095), mCinta, 0, 0, 0);
  [-1, 1].forEach(sg => { const l = pieza(tapaG, new T.TorusGeometry(0.085, 0.025, 8, 18), mCinta, sg * 0.08, 0.12, 0); l.rotation.set(0, PI / 2, sg * 0.55); });
  pieza(tapaG, new T.SphereGeometry(0.04, 10, 8), mCinta, 0, 0.07, 0);
  const TAPA_Y = RH / 2 + 0.04;
  // o = { x, y, z, rx, ry, rz, esc, tapa: { dx, dy, dz, rx, rz } (desplazamiento desde su sitio) | false (sin tapa) }
  function regalo(o) {
    pon(regG, o); const t = o.tapa; tapaG.visible = t !== false;
    if (t !== false) { const q = t || {}; tapaG.position.set(q.dx || 0, TAPA_Y + (q.dy || 0), q.dz || 0); tapaG.rotation.set(q.rx || 0, 0, q.rz || 0); }
  }

  // ——— jersey navideño feo (0,6 × 0,62 m; origen en el centro del cuerpo): verde chillón, zigzag y un reno de nariz roja ———
  const jerTx = lienzo(480, 500, (x, w, h) => {
    x.fillStyle = '#1f7a3a'; x.fillRect(0, 0, w, h);
    const zig = (y, c1, c2) => { x.fillStyle = c1; x.fillRect(0, y, w, 46); x.fillStyle = c2; x.beginPath(); x.moveTo(0, y + 46);
      for (let i = 0; i <= 12; i++) x.lineTo(i * 40, y + (i % 2 ? 8 : 38)); x.lineTo(w, y + 46); x.closePath(); x.fill(); };
    zig(20, '#d62839', '#f8fafc'); zig(h - 70, '#d62839', '#f8fafc');
    x.fillStyle = '#f8fafc'; for (let i = 0; i < 7; i++) { x.beginPath(); x.arc(30 + i * 70, 100, 7, 0, 2 * PI); x.fill(); }
    // Reno: cara marrón, cuernos amarillos, ojos bizcos y nariz roja enorme.
    x.strokeStyle = '#facc15'; x.lineWidth = 16; x.lineCap = 'round';
    [[-1], [1]].forEach(([sg]) => { x.beginPath(); x.moveTo(240 + sg * 50, 200); x.lineTo(240 + sg * 110, 130); x.lineTo(240 + sg * 160, 140); x.moveTo(240 + sg * 100, 145); x.lineTo(240 + sg * 105, 100); x.stroke(); });
    x.fillStyle = '#8b5a2b'; x.beginPath(); x.ellipse(240, 270, 86, 100, 0, 0, 2 * PI); x.fill();
    x.fillStyle = '#ffffff'; x.beginPath(); x.arc(208, 240, 22, 0, 2 * PI); x.arc(272, 240, 22, 0, 2 * PI); x.fill();
    x.fillStyle = '#0f172a'; x.beginPath(); x.arc(218, 246, 10, 0, 2 * PI); x.arc(262, 246, 10, 0, 2 * PI); x.fill();
    x.fillStyle = '#ef1d1d'; x.beginPath(); x.arc(240, 318, 40, 0, 2 * PI); x.fill(); x.fillStyle = 'rgba(255,255,255,.6)'; x.beginPath(); x.arc(226, 304, 11, 0, 2 * PI); x.fill();
  }).tx;
  const jerG = grupo();
  const mJer = mat(0x1f7a3a, { roughness: 0.9 });
  pieza(jerG, new T.BoxGeometry(0.6, 0.62, 0.1), [mJer, mJer, mJer, mJer, caraTx(jerTx), mJer], 0, 0, 0);
  [-1, 1].forEach(sg => { const m = pieza(jerG, new T.BoxGeometry(0.17, 0.52, 0.09), mJer, sg * 0.4, 0.02, 0); m.rotation.z = sg * 0.62;
    const pu = pieza(jerG, new T.BoxGeometry(0.17, 0.08, 0.095), mat(0xd62839, { roughness: 0.9 }), sg * 0.53, -0.19, 0); pu.rotation.z = sg * 0.62; });
  const cue = pieza(jerG, new T.TorusGeometry(0.1, 0.035, 8, 20), mat(0xd62839, { roughness: 0.9 }), 0, 0.3, 0); cue.rotation.x = PI / 2;
  function jersey(o) { pon(jerG, o); }

  // ——— cruz roja (dos barras) ———
  const cruzG = grupo();
  const mCruz = new T.MeshBasicMaterial({ color: 0xef4444, toneMapped: false });
  const barras = [0.7, -0.7].map(a => { const m = new T.Mesh(new T.BoxGeometry(0.9, 0.09, 0.02), mCruz); m.rotation.z = a; cruzG.add(m); return m; });
  function cruz(o) { pon(cruzG, o); const q = o.q == null ? 1 : o.q; barras.forEach(m => { m.scale.x = Math.max(0.001, q); }); }

  // ——— ticket regalo (0,62 × 0,3 m, las dos caras) ———
  const ticTx = lienzo(620, 300, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2dd4bf'; x.lineWidth = 16; x.strokeRect(8, 8, w - 16, h - 16);
    x.fillStyle = '#0f172a'; x.font = '900 70px Inter, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('TICKET REGALO', w / 2, 80);
    x.fillStyle = '#0f172a'; for (let k = 0; k < 34; k++) x.fillRect(110 + k * 12, 140, k % 3 ? 5 : 9, 90);
    x.fillStyle = '#0f766e'; x.font = '800 30px DejaVu Sans Mono, monospace'; x.fillText('SIN PRECIO', w / 2, 262); }).tx;
  const ticM = new T.Mesh(new T.PlaneGeometry(0.62, 0.3), basico(ticTx, { side: T.DoubleSide, transparent: false })); ticM.castShadow = true; ticM.visible = false; S.add(ticM);
  function ticket(o) { pon(ticM, o); }

  // ——— cartel de condiciones de la tienda (0,9 × 0,62 m con pie), borde ámbar ———
  const carTx = lienzo(600, 420, (x, w, h) => { x.fillStyle = '#fffbeb'; x.fillRect(0, 0, w, h); x.strokeStyle = '#f5b94a'; x.lineWidth = 22; x.strokeRect(11, 11, w - 22, h - 22);
    x.fillStyle = '#0f172a'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '900 72px Inter, sans-serif'; x.fillText('CAMBIOS', w / 2, 92);
    x.fillStyle = '#b45309'; x.font = '900 112px Inter, sans-serif'; x.fillText('30 DÍAS', w / 2, 212);
    x.fillStyle = '#334155'; x.font = '800 46px Inter, sans-serif'; x.fillText('CON TICKET · VALE', w / 2, 330); }).tx;
  const carG = grupo();
  pieza(carG, new T.BoxGeometry(0.9, 0.62, 0.03), [mat(0xe5e7eb), mat(0xe5e7eb), mat(0xe5e7eb), mat(0xe5e7eb), caraTx(carTx), mat(0xe5e7eb)], 0, 0.36, 0);
  pieza(carG, new T.BoxGeometry(0.3, 0.05, 0.18), mat(0x475569), 0, 0.025, 0);
  const carHalo = new T.Sprite(new T.SpriteMaterial({ map: haloTx, color: 0xffc35a, blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
  carHalo.position.set(0, 0.36, -0.15); carHalo.scale.setScalar(2.0); carG.add(carHalo);
  function cartel(o) { pon(carG, o); carHalo.material.opacity = o.halo || 0; }

  // ——— vale (tarjeta ámbar) ———
  const valTx = lienzo(400, 250, (x, w, h) => { x.fillStyle = '#f5b94a'; x.beginPath(); x.roundRect(4, 4, w - 8, h - 8, 26); x.fill();
    x.strokeStyle = '#1a1205'; x.lineWidth = 6; x.setLineDash([16, 10]); x.beginPath(); x.roundRect(22, 22, w - 44, h - 44, 16); x.stroke();
    x.fillStyle = '#1a1205'; x.font = '900 104px Inter, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('VALE', w / 2, h / 2 + 6); }).tx;
  const valM = new T.Mesh(new T.PlaneGeometry(0.48, 0.3), basico(valTx, { side: T.DoubleSide, transparent: false })); valM.visible = false; S.add(valM);
  function vale(o) { pon(valM, o); }

  // ——— monedas turquesa con «€» (hasta 4) ———
  const monTx = lienzo(256, 256, (x) => { x.fillStyle = '#2dd4bf'; x.beginPath(); x.arc(128, 128, 126, 0, 2 * PI); x.fill(); x.strokeStyle = '#04201c'; x.lineWidth = 8; x.beginPath(); x.arc(128, 128, 108, 0, 2 * PI); x.stroke();
    x.fillStyle = '#04201c'; x.font = '900 130px Inter, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('€', 128, 136); }).tx;
  const mMon = mat(0x14b8a6, { metalness: 0.45, roughness: 0.3, emissive: 0x0f766e, emissiveIntensity: 0.5 }), caraM = basico(monTx, { transparent: false });
  const monedas = Array.from({ length: 4 }, () => { const g = new T.Group(); g.visible = false; S.add(g);
    const c = new T.Mesh(new T.CylinderGeometry(0.16, 0.16, 0.06, 32), mMon); c.castShadow = true; g.add(c);
    [1, -1].forEach(sg => { const fz = new T.Mesh(new T.CircleGeometry(0.155, 32), caraM); fz.rotation.x = -sg * PI / 2; fz.position.y = sg * 0.0305; g.add(fz); });
    return g; });
  function moneda(i, o) { pon(monedas[i], o); }

  // ——— caja de cartón del pedido (0,7 × 0,5 × 0,5 m; origen en el centro) ———
  const CW = 0.7, CH = 0.5, CD = 0.5;
  const cajG = grupo();
  const mCart = mat(0xb98a55, { roughness: 0.85 });
  const cajTx = lienzo(560, 400, (x, w, h) => { x.fillStyle = '#c4935c'; x.fillRect(0, 0, w, h); x.fillStyle = '#d9b383'; x.fillRect(w / 2 - 40, 0, 80, h);
    x.fillStyle = '#f8fafc'; x.fillRect(40, 236, 200, 130); x.fillStyle = '#0f172a'; for (let k = 0; k < 16; k++) x.fillRect(56 + k * 11, 300, k % 3 ? 5 : 8, 52);
    x.font = '800 30px DejaVu Sans Mono, monospace'; x.fillText('PEDIDO', 60, 280); }).tx;
  const topTx = lienzo(560, 400, (x, w, h) => { x.fillStyle = '#c4935c'; x.fillRect(0, 0, w, h); x.fillStyle = '#d9b383'; x.fillRect(0, h / 2 - 34, w, 68); }).tx;
  pieza(cajG, new T.BoxGeometry(CW, CH, CD), [mCart, mCart, caraTx(topTx), mCart, caraTx(cajTx), caraTx(cajTx)], 0, 0, 0);
  function caja(o) { pon(cajG, o); }

  // ——— sello circular (turquesa): '14' → «14 DÍAS»; 'g' → «3 AÑOS» de garantía ———
  const selloTx = (grande, peq) => lienzo(256, 256, (x) => { x.fillStyle = '#2dd4bf'; x.beginPath(); x.arc(128, 128, 126, 0, 2 * PI); x.fill(); x.strokeStyle = '#04201c'; x.lineWidth = 7; x.beginPath(); x.arc(128, 128, 112, 0, 2 * PI); x.stroke();
    x.fillStyle = '#04201c'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '900 ' + (grande.length > 2 ? 84 : 110) + 'px Inter, sans-serif'; x.fillText(grande, 128, 112); x.font = '900 ' + (peq.length > 5 ? 30 : 40) + 'px Inter, sans-serif'; x.fillText(peq, 128, 186); }).tx;
  const SELLOS = { '14': basico(selloTx('14', 'DÍAS'), { transparent: false }), g: basico(selloTx('3', 'AÑOS'), { transparent: false }) };
  const selG = grupo();
  const selC = pieza(selG, new T.CylinderGeometry(0.22, 0.22, 0.05, 40), mat(0x14b8a6, { metalness: 0.3, roughness: 0.35, emissive: 0x0f766e, emissiveIntensity: 0.6 }), 0, 0, 0); selC.rotation.x = PI / 2;
  const selF = new T.Mesh(new T.CircleGeometry(0.215, 40), SELLOS['14']); selF.position.z = 0.026; selG.add(selF);
  // o = { x, y, z, rz, ry, esc, sz (aplastado), tipo: '14' | 'g' }
  function sello(o) { pon(selG, o); selG.scale.z *= Math.max(0.05, o.sz || 1); const m = SELLOS[o.tipo || '14']; if (selF.material !== m) selF.material = m; }

  // ——— taco de calendario (de extenso-devolucion-es.js) con las hojas de este vídeo (D.HOJAS) y una cruz roja ———
  const calG = grupo();
  pieza(calG, new T.BoxGeometry(1.18, 0.2, 0.32), mat(0x1f2937, { roughness: 0.5 }), 0, 0.1, -0.06);
  [-0.3, 0.3].forEach(x => { const r = pieza(calG, new T.TorusGeometry(0.075, 0.018, 8, 22), mat(0xaab4c3, { metalness: 0.6, roughness: 0.3 }), x, 0.0, 0.02); r.rotation.y = PI / 2; });
  pieza(calG, new T.BoxGeometry(1.0, 1.15, 0.07), mat(0xd5dbe3), 0, -0.575, -0.045);
  const geoHoja = new T.PlaneGeometry(1.0, 1.15); geoHoja.translate(0, -0.575, 0);
  const hojaFija = new T.Mesh(geoHoja, new T.MeshBasicMaterial({ toneMapped: false })); hojaFija.position.z = -0.008; calG.add(hojaFija);
  const piv = new T.Group(); piv.position.z = 0.004; calG.add(piv);
  const hojaVuela = new T.Mesh(geoHoja, new T.MeshBasicMaterial({ toneMapped: false })); piv.add(hojaVuela);
  const dorso = new T.Mesh(geoHoja, mat(0xcfd6df)); dorso.rotation.y = PI; piv.add(dorso);
  const calHalo = new T.Sprite(new T.SpriteMaterial({ map: haloTx, color: 0xffc35a, blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
  calHalo.position.set(0, -0.55, -0.25); calHalo.scale.setScalar(2.4); calG.add(calHalo);
  const calCruz = [0.32, -0.32].map(a => { const m = new T.Mesh(new T.BoxGeometry(0.78, 0.06, 0.01), mCruz); m.position.set(0, -0.985, 0.02); m.rotation.z = a; calG.add(m); return m; });
  const TXH = {};
  const COL = { turq: ['#2dd4bf', '#04201c'], amb: ['#f5b94a', '#1a1205'], roja: ['#ef4444', '#ffffff'] };
  function texHoja(m, d) {
    let tx = TXH[d];
    if (!tx) tx = TXH[d] = lienzo(512, 590, (x, w, h) => {
      const H = D.HOJAS[d]; x.fillStyle = '#f8fafc'; x.fillRect(0, 0, w, h);
      x.fillStyle = H.finde ? '#991b1b' : d === 50 ? '#7f1d1d' : '#dc2626'; x.fillRect(0, 0, w, 118);
      x.fillStyle = '#ffffff'; x.font = '800 60px DejaVu Sans Mono, monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(H.cab, w / 2, 62);
      x.fillStyle = '#0f172a'; x.font = '900 268px Inter, sans-serif'; x.fillText(String(H.num), w / 2, 300);
      if (H.eti) { const c = COL[H.tipo]; if (c) { x.fillStyle = c[0]; x.beginPath(); x.roundRect(36, 446, 440, 116, 26); x.fill(); }
        x.fillStyle = c ? c[1] : '#64748b'; x.font = '900 ' + (H.eti.length > 8 ? 70 : 88) + 'px Inter, sans-serif'; x.fillText(H.eti, w / 2, 506); }
    }).tx;
    if (m.material.map !== tx) { m.material.map = tx; m.material.needsUpdate = true; }
  }
  function calendario(o) {
    calG.visible = true; calG.position.set(o.x, o.y, o.z); calG.rotation.set(0, o.ry || 0, 0); calG.scale.setScalar(o.esc || 1);
    texHoja(hojaFija, o.abajo);
    const v = o.hoja != null; hojaVuela.visible = dorso.visible = v;
    if (v) { texHoja(hojaVuela, o.hoja); piv.rotation.x = -PI * o.a; }
    calHalo.material.opacity = o.halo || 0; calHalo.material.color.set(o.haloColor || 0xffc35a);
    const q = o.cruz || 0; calCruz.forEach(m => { m.visible = q > 0.01; m.scale.x = Math.max(0.001, q); });
  }

  // ——— halos (destellos) ———
  const halos = Array.from({ length: 6 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: haloTx, color: 0xffd166, blending: T.AdditiveBlending, depthWrite: false, transparent: true })); s.visible = false; S.add(s); return s; });
  function halo(i, o) { const s = halos[i]; s.visible = (o.op || 0) > 0.01; s.position.set(o.x, o.y, o.z); s.scale.setScalar(o.esc || 1); s.material.opacity = Math.min(1, o.op || 0); s.material.color.set(o.color || 0xffd166); }

  function apagar() { objs.forEach(g => { g.visible = false; }); [monedas, halos].forEach(a => a.forEach(m => { m.visible = false; })); ticM.visible = false; valM.visible = false; X3.gente = null; }
  return { mostrador, regalo, jersey, cruz, ticket, cartel, vale, moneda, caja, sello, calendario, halo, apagar, MW, MH, MD, TOP, RW, RH, RD, CW, CH, CD, gente: null };
})();
W3.X = X3;
const TOP = X3.TOP;

// Una placa que rebota otra vez (golpe en t0).
function placaGolpe(s, t0) { if (s < t0) return {}; const d = s - t0; return { y: 0.56 - 0.03 * Math.exp(-d * 9) * Math.sin(d * 30), rz: 0.12 * Math.exp(-d * 5) * Math.sin(d * 22), rx: -0.2 * Math.exp(-d * 8) * Math.sin(d * 26) }; }
const tiembla = (s, t0) => s > t0 && s < t0 + 0.6 ? 0.05 * Math.exp(-(s - t0) * 9) * Math.sin((s - t0) * 60) : 0;
// Destello que nace en t0 y se apaga en d segundos.
function destello(X, i, s, t0, d, x, y, z, color, esc, op) { if (s > t0 && s < t0 + d) { const u = tramo(s, t0, t0 + d); X.halo(i, { x, y, z, esc: (esc || 0.6) + 2.8 * sale(u), op: (op || 0.9) * (1 - u), color }); } }

// ——— el gancho (escena 0) y la cola del bucle. tau = tiempo de la escena 0 (negativo en la cola) ———
// Mostrador en (MX, MZ). El regalo cae y choca en TL (se abre y salta el jersey), la placa cae en TP, la cruz en TX y el ticket en m1.
const G0 = { MX: 0, MZ: -0.4, GX: 0.22, TL: 0.3, TP: 0.62, TX: 1.75 };
const REG_Y = TOP + X3.RH / 2, REG_Z = G0.MZ + 0.02;
function regaloVuelo(tau) {
  if (tau < G0.TL) { const u = tramo(tau, -0.3, G0.TL); return { x: G0.GX + 0.3 * (1 - u), y: REG_Y + 1.3 * (1 - u * u), z: REG_Z + 0.2 * (1 - u), rx: 0.9 * (1 - u), ry: 0.35 + 2.4 * (1 - u), rz: -0.35 * (1 - u) }; }
  const d = tau - G0.TL, b = 0.2 * Math.exp(-d * 6) * Math.abs(Math.sin(d * 13));
  const d2 = tau - G0.TP, b2 = d2 > 0 ? 0.05 * Math.exp(-d2 * 8) * Math.abs(Math.sin(d2 * 20)) : 0;
  return { x: G0.GX, y: REG_Y + b + b2, z: REG_Z, rx: 0.12 * Math.exp(-d * 5) * Math.sin(d * 16), ry: 0.35, rz: -0.08 * Math.exp(-d * 5) * Math.sin(d * 12) };
}
function tapaVuelo(tau) {
  if (tau < G0.TL) return {};
  const d = tau - G0.TL, dy = 2.4 * d - 4.9 * d * d;
  if (dy < -1.6) return false;
  return { dx: -0.95 * d, dy, dz: 0.35 * d, rz: 4.2 * d, rx: -1.5 * d };
}
function jerseyGancho(tau) {
  if (tau < G0.TL + 0.02) return null;
  const u = tramo(tau, G0.TL + 0.02, G0.TL + 0.34), r = rebote(u);
  return { x: G0.GX, y: REG_Y + 0.12 + 0.6 * r, z: REG_Z + 0.04, ry: 0.25 + 0.35 * Math.sin(Math.max(0, tau - G0.TX) * 1.6), rz: 0.1 * Math.sin(tau * 3.2), esc: 0.3 + 0.7 * r };
}
function ticketVuelo(s, t0, P, A) {
  A = A || [P[0] + 1.5, P[1] + 1.4, P[2] + 1.2];
  const u = tramo(s, t0, t0 + 0.5), e_ = sale(u), p = mezcla(A, P, e_);
  return { x: p[0], y: p[1], z: p[2], rx: -0.35 - 0.6 * (1 - e_), ry: -0.25 + 9 * (1 - e_), rz: 0.15 + 2 * (1 - e_), esc: 1 + 0.35 * (1 - u) };
}
function gancho(W, X, tau, m1, Dv) {
  const MX = G0.MX, MZ = G0.MZ;
  const dx = tiembla(tau, G0.TL) + tiembla(tau, G0.TP);
  let placa = null;
  if (tau >= G0.TP - 0.2) { if (tau < G0.TP) { const u = tramo(tau, G0.TP - 0.2, G0.TP); placa = { y: 0.56 + 1.9 * (1 - u * u), rz: 0.4 * (1 - u), dz: 0.25 * (1 - u) }; } else placa = placaGolpe(tau, G0.TP); }
  X.mostrador({ x: MX, z: MZ, dx, placa, pant: tau > G0.TP ? Math.exp(-(tau - G0.TP) * 2) : 0 });
  X.regalo(Object.assign(regaloVuelo(tau), { tapa: tapaVuelo(tau) }));
  const j = jerseyGancho(tau); if (j) X.jersey(j);
  destello(X, 0, tau, G0.TL, 0.5, G0.GX, REG_Y + 0.3, REG_Z + 0.3, 0xffd166, 0.5, 0.95);
  destello(X, 1, tau, G0.TP, 0.45, MX + 0.05, 0.56, MZ + 0.55, 0xef4444, 0.6, 0.85);
  if (j && tau > G0.TX - 0.1) { const q = sale(tramo(tau, G0.TX - 0.1, G0.TX + 0.1)); X.cruz({ x: j.x, y: j.y, z: j.z + 0.12, ry: j.ry, esc: 1 + 0.5 * (1 - q), q }); }
  destello(X, 2, tau, G0.TX, 0.45, G0.GX, REG_Y + 0.72, REG_Z + 0.3, 0xef4444, 0.6, 0.8);
  const PT = [G0.GX + 0.62, TOP + 0.2, MZ + 0.3];
  if (tau > m1 - 0.02) { X.ticket(ticketVuelo(tau, m1 - 0.02, PT)); destello(X, 3, tau, m1 + 0.45, 0.55, PT[0], PT[1], PT[2] + 0.1, 0x5eead4, 0.6, 0.9); }
  // Cámara: sigue al regalo que cae → baja a la placa → órbita a la izquierda → empuje al jersey (cruz) → latigazo al ticket → atrás.
  const K1 = [
    [-0.8, [0.9, 2.6, 3.7, 0.25, 2.1, MZ]],
    [0.0, [0.85, 2.25, 3.45, 0.22, 1.8, MZ]],
    [G0.TL, [0.65, 2.0, 3.2, 0.2, 1.55, MZ]],
    [G0.TP + 0.08, [0.25, 1.15, 3.2, 0.05, 0.62, MZ + 0.2]],
    [1.25, [-0.95, 1.75, 2.85, 0.15, 1.35, MZ]],
    [G0.TX, [-0.35, 1.95, 2.15, 0.22, 1.82, MZ]],
    [Math.max(m1 - 0.12, G0.TX + 0.6), [1.05, 1.6, 2.5, 0.25, 1.65, MZ]]
  ];
  const K2 = [
    [Math.max(m1 - 0.12, G0.TX + 0.6), [1.05, 1.6, 2.5, 0.25, 1.65, MZ]],
    [m1 + 0.5, [1.35, 1.7, 2.35, 0.65, 1.42, MZ + 0.1]],
    [Math.max(Dv, m1 + 1.4), [0.75, 2.2, 3.7, 0.3, 1.5, MZ]]
  ];
  const C = rutas([K1, K2], tau).slice();
  let sh = 0; if (tau > G0.TL && tau < G0.TL + 0.35) sh = 0.05 * Math.exp(-(tau - G0.TL) * 10); if (tau > G0.TP && tau < G0.TP + 0.35) sh = 0.06 * Math.exp(-(tau - G0.TP) * 10);
  C[0] += sh * Math.sin(tau * 83); C[1] += sh * Math.cos(tau * 71);
  camR(W, C, 0.1 * (1 - suave(tramo(tau, -0.4, 0.4))));
}

// ——— escena 1 · «En España, en una tienda física, §cambiar algo que no tiene defecto no es un derecho: §{ding}depende de la política de la tienda» ———
const G1 = { HX: -1.45, HZ: 0.5, MX: 0.75, MZ: -0.75 };
function esc1(W, X, s, Dv, mk) {
  const m0 = mk(0, 1.9), m1 = mk(1, 4.2);
  const g = 0.8, ent = sale(tramo(s, 0, 0.8)), hx = G1.HX - 0.7 * (1 - ent), hz = G1.HZ + 0.3 * (1 - ent);
  W.heroe({ x: hx, z: hz, gira: g, amp: 1 - tramo(s, 0.55, 0.85), fase: s * 8, luz: 0.15 });
  brazos(W.H, suave(tramo(s, 0.3, 0.8)), 1);
  const mp = manos(hx, hz, g, 1, 1.06, 0);
  X.jersey({ x: mp[0], y: mp[1] - 0.06 + (s > m1 ? 0.04 * Math.exp(-(s - m1) * 6) * Math.sin((s - m1) * 30) : 0), z: mp[2] + 0.03, ry: g, rz: 0.05 * Math.sin(s * 2.4) });
  destello(X, 0, s, m0, 0.9, mp[0], mp[1] - 0.06, mp[2] + 0.2, 0x5eead4, 0.8, 0.75);
  X.mostrador({ x: G1.MX, z: G1.MZ, ry: -0.35, dx: tiembla(s, m1), placa: placaGolpe(s, m1), pant: s > m1 ? Math.exp(-(s - m1) * 1.5) : 0 });
  destello(X, 1, s, m1, 0.6, G1.MX + 0.15, 0.6, G1.MZ + 0.55, 0xef4444, 0.8, 0.9);
  const K = [[0, [-0.6, 1.8, 4.6, -1.3, 1.3, 0.3]], [m0, [-0.5, 1.75, 3.9, -1.3, 1.35, 0.45]], [m1 - 0.12, [0.1, 1.9, 4.2, -0.8, 1.25, 0.2]],
    [m1 + 0.35, [1.9, 1.6, 3.8, 0.6, 0.9, -0.4]], [Math.max(Dv, m1 + 1.2), [2.3, 2.0, 4.6, 0.3, 1.0, -0.45]]];
  camR(W, ruta(K, s));
}

// ——— escena 2 · «Eso sí: lo que anuncia le obliga. §Lo que ponga el cartel §o el ticket regalo: §{caja}cambio, vale o dinero» ———
function esc2(W, X, s, Dv, mk) {
  const m0 = mk(0, 1.9), m1 = mk(1, 2.9), m2 = mk(2, 4.2), MZ = G0.MZ;
  X.mostrador({ x: 0, z: MZ, placa: null });
  const pc = rebote(tramo(s, 0.1, 0.45));
  X.cartel({ x: -0.5, y: TOP, z: MZ - 0.05, ry: 0.12, esc: Math.max(0.001, pc), halo: 0.35 * pc + (s > m0 ? 0.6 * Math.exp(-(s - m0) * 1.5) : 0) });
  destello(X, 0, s, 0.3, 0.55, -0.5, TOP + 0.4, MZ + 0.2, 0xffc35a, 0.6, 0.8);
  const PT = [0.45, TOP + 0.2, MZ + 0.18];
  if (s > m1 - 0.02) { X.ticket(ticketVuelo(s, m1 - 0.02, PT)); destello(X, 1, s, m1 + 0.45, 0.55, PT[0], PT[1], PT[2] + 0.1, 0x5eead4, 0.6, 0.9); }
  // En m2, tres cosas saltan sobre el mostrador: otro regalo (cambio), un vale y monedas (dinero).
  if (s > m2) {
    const p = (k) => rebote(tramo(s, m2 + 0.1 * k, m2 + 0.1 * k + 0.4)), fl = (k) => 0.05 * Math.sin(s * 3 + k);
    const Y = TOP + 0.95;
    X.regalo({ x: -0.62, y: Y + fl(0), z: MZ + 0.3, ry: 0.4 + 0.5 * s, esc: 0.55 * p(0), tapa: {} });
    X.vale({ x: 0, y: Y + fl(1), z: MZ + 0.32, ry: 0.25 * Math.sin(s * 1.7), rz: 0.08, esc: Math.max(0.001, p(1)) });
    for (let i = 0; i < 3; i++) X.moneda(i, { x: 0.62, y: Y - 0.12 + 0.075 * i + fl(2), z: MZ + 0.3, rx: PI / 2 - 0.35, ry: 0.3, esc: Math.max(0.001, p(2)) });
    [['CAMBIO', -0.62, 0], ['VALE', 0, 1], ['DINERO', 0.62, 2]].forEach(([t, x, k]) => W.rotulo('cv' + k, t, x, Y + 0.38, MZ + 0.35, Math.min(1, p(k)), '#f5b94a', 0.19));
    destello(X, 2, s, m2, 0.6, 0, Y, MZ + 0.4, 0xffc35a, 1, 0.8);
  }
  const K = [[0, [1.2, 2.0, 4.4, -0.1, 1.45, MZ]], [m0 - 0.05, [0.3, 1.8, 3.4, -0.45, 1.45, MZ]], [m1 + 0.1, [-0.1, 1.75, 3.3, -0.1, 1.4, MZ]],
    [m1 + 0.6, [0.9, 1.7, 3.3, 0.3, 1.35, MZ]], [m2 + 0.25, [0.1, 2.0, 4.4, 0.0, 1.7, MZ]], [Math.max(Dv, m2 + 1.3), [-0.5, 2.1, 4.7, 0.0, 1.65, MZ]]];
  camR(W, ruta(K, s));
}

// ——— escena 3 · «¿Y si lo compraron por internet? §Ahí sí hay 14 días para devolverlo, §{ding}pero el derecho es de quien lo compró» ———
// Quien recibe: el héroe (gris) con la caja del pedido. Quien compró: un maniquí de la multitud que se enciende en turquesa.
const G3 = { RX: 0.75, RZ: 0.55, BX: -1.15, BZ: 0.25, PX: 2.2, PZ: -2.4 };
function esc3(W, X, s, Dv, mk) {
  const m0 = mk(0, 1.7), m1 = mk(1, 3.6);
  const gR = -0.45, gB = 0.75;
  W.heroe({ x: G3.RX, z: G3.RZ, gira: gR, luz: 0 });
  brazos(W.H, suave(tramo(s, 0.15, 0.45)), 1);
  const mp = manos(G3.RX, G3.RZ, gR, 1, 1.06, 0), HAND = [mp[0], mp[1] - 0.2, mp[2] + 0.1];
  // La caja vuela desde la puerta (internet) a las manos (0 → 0,6 s).
  let c;
  if (s < 0.6) { const u = tramo(s, -0.1, 0.6), p = mezcla([G3.PX, 1.3, G3.PZ + 0.3], HAND, sale(u)); p[1] += 0.9 * Math.sin(u * PI); c = { x: p[0], y: p[1], z: p[2], rx: -1.5 * (1 - u), ry: gR + 2 * (1 - u), esc: 0.7 + 0.3 * u }; }
  else { const d = s - 0.6; c = { x: HAND[0], y: HAND[1] - 0.08 * Math.exp(-d * 8) * Math.abs(Math.sin(d * 18)), z: HAND[2], ry: gR }; }
  X.caja(c);
  W.puerta({ x: G3.PX, z: G3.PZ, rot: -0.4, luz: 0.8, color: 0x2dd4bf, cq: 1 });
  const lit = suave(tramo(s, m1 + 0.25, m1 + 0.6));
  X.gente = { x: G3.BX, z: G3.BZ, rot: gB, amp: 0, color: 0x2dd4bf, cq: lit, brillo: 0.45 };
  // Sello «14 DÍAS»: se estampa en la caja en m0; en m1 vuela a quien lo compró.
  const SB = local(c.x, c.z, gR, 0.1, c.y, X.CD / 2 + 0.03), SA = [G3.BX, 2.35, G3.BZ + 0.05];
  if (s > m0 - 0.32) {
    let o;
    if (s < m0) { const u = tramo(s, m0 - 0.32, m0); o = { x: SB[0] + 0.8 * (1 - u), y: SB[1] + 1.2 * (1 - u * u), z: SB[2] + 0.8 * (1 - u), ry: gR, rz: 4 * (1 - u), esc: 1.3 - 0.3 * u }; }
    else if (s < m1) { const d = s - m0; o = { x: SB[0], y: SB[1], z: SB[2], ry: gR, rz: 0.15 * Math.exp(-d * 6) * Math.sin(d * 20), sz: 1 - 0.45 * Math.exp(-d * 14), esc: 1 + 0.25 * Math.exp(-d * 9) }; }
    else { const u = tramo(s, m1, m1 + 0.55), p = mezcla(SB, SA, suave(u)); p[1] += 0.6 * Math.sin(u * PI); o = { x: p[0], y: p[1] + (u >= 1 ? 0.04 * Math.sin(s * 3) : 0), z: p[2], ry: lerp(gR, 0.3, u), rz: 6 * u, esc: 1 + 0.15 * u }; }
    X.sello(Object.assign(o, { tipo: '14' }));
  }
  destello(X, 0, s, m0, 0.5, SB[0], SB[1], SB[2] + 0.2, 0x5eead4, 0.6, 0.95);
  destello(X, 1, s, m1 + 0.55, 0.6, SA[0], SA[1], SA[2] + 0.2, 0x5eead4, 0.8, 0.95);
  W.rotulo('comp', 'LO COMPRÓ', G3.BX, 1.95, G3.BZ + 0.3, qq(s, m1 + 0.45, 0.3), '#5eead4', 0.24);
  W.rotulo('reci', 'LO RECIBE', G3.RX + 0.05, 2.2, G3.RZ + 0.2, qq(s, m1 + 0.6, 0.3), '#94a3b8', 0.22);
  const K = [[0, [2.4, 2.0, 5.0, 1.0, 1.35, -0.6]], [0.75, [1.7, 1.7, 4.0, 0.6, 1.3, 0.3]], [m0 + 0.05, [1.4, 1.6, 3.5, 0.6, 1.25, 0.5]],
    [m1 - 0.05, [1.2, 1.7, 3.8, 0.4, 1.35, 0.5]], [m1 + 0.6, [-0.35, 2.0, 5.9, -0.35, 1.5, 0.35]], [Math.max(Dv, m1 + 1.4), [-0.6, 2.1, 6.3, -0.3, 1.5, 0.3]]];
  camR(W, ruta(K, s));
}

// ——— escena 4 · «Y cuentan desde que llega, §no desde Reyes. §{tic}Si llegó el 10 de diciembre, §el último día es el 24» ———
const G4 = { CX: -0.7, CY: 2.65, CZ: 0, HX: 0.95, HZ: 0.85 };
function esc4(W, X, s, Dv, mk) {
  const m0 = mk(0, 1.5), m1 = mk(1, 2.7), m2 = mk(2, 4.3);
  // Hojas: 10 DIC (LLEGA) → en m0, REYES (con cruz) → en m1 vuelve el 10 → en m2, del 10 al 24 (ÚLTIMO DÍA).
  const per = Math.min(0.085, Math.max(0.05, (Dv - m2 - 0.9) / 14)), tF = m2 + 0.1 + 14 * per;
  const c = s < m0 ? { abajo: 0, hoja: null, a: 0, j: 0 } : s < m1 ? pasa(s, [0, 50], m0 + 0.02, 0.2) : s < m2 ? pasa(s, [50, 0], m1 + 0.02, 0.2) : pasa(s, rango(0, 14), m2 + 0.1, per);
  const cruzQ = s > m0 + 0.22 && s < m1 ? sale(tramo(s, m0 + 0.25, m0 + 0.45)) : 0;
  const halo = s < m0 ? 0.6 * tramo(s, 0.1, 0.3) : s > tF ? 0.9 * tramo(s, tF, tF + 0.12) : s > m1 + 0.2 && s < m2 ? 0.6 : 0;
  X.calendario({ x: G4.CX, y: G4.CY, z: G4.CZ, esc: 1.15, ry: 0.12, abajo: c.abajo, hoja: c.hoja, a: c.a, halo, haloColor: s > tF ? 0xffc35a : 0x5eead4, cruz: cruzQ });
  if (s > m2 + 0.1 && s < tF + 0.5) W.rotulo('dia', 'DÍA ' + Math.min(14, c.j + (s >= tF ? 0 : 1)), G4.CX - 0.95, G4.CY - 0.45, G4.CZ + 0.2, 1, '#f5b94a', 0.27);
  destello(X, 0, s, m0 + 0.25, 0.45, G4.CX, G4.CY - 0.9, G4.CZ + 0.3, 0xef4444, 0.7, 0.85);
  destello(X, 1, s, tF, 0.6, G4.CX, G4.CY - 0.7, G4.CZ + 0.3, 0xffc35a, 1, 0.8);
  // Quien lo recibe, con la caja; la caja le cae en las manos al principio (llega).
  const g = -0.55; W.heroe({ x: G4.HX, z: G4.HZ, gira: g, luz: 0.2 });
  brazos(W.H, 1, 1);
  const mp = manos(G4.HX, G4.HZ, g, 1, 1.06, 0), HAND = [mp[0], mp[1] + 0.1, mp[2] + 0.05];
  if (s < 0.45) { const u = tramo(s, 0, 0.45); X.caja({ x: HAND[0], y: HAND[1] + 2.6 * (1 - u * u), z: HAND[2], rx: 1.2 * (1 - u), ry: g + 1.5 * (1 - u) }); }
  else { const d = s - 0.45; X.caja({ x: HAND[0], y: HAND[1] - 0.09 * Math.exp(-d * 8) * Math.abs(Math.sin(d * 18)), z: HAND[2], ry: g }); }
  destello(X, 2, s, 0.45, 0.45, HAND[0], HAND[1], HAND[2] + 0.2, 0x5eead4, 0.5, 0.85);
  const K = [[0, [0.35, 2.05, 4.3, 0.0, 1.85, 0.1]], [m0, [G4.CX + 0.35, 2.05, 3.35, G4.CX + 0.1, 1.95, 0]], [m1, [G4.CX - 0.15, 2.0, 3.5, G4.CX + 0.15, 1.9, 0]],
    [m2 + 0.2, [G4.CX + 0.6, 2.0, 3.6, G4.CX + 0.2, 1.85, 0]], [Math.max(Dv, m2 + 1.5), [0.8, 2.35, 5.6, 0.0, 1.6, -0.2]]];
  camR(W, ruta(K, s));
}

// ——— escena 5 · «Si tiene un defecto, es garantía: §tres años. §Hoy, antes de comprar, §pregunta por los cambios §{pop}y pide ticket regalo. §Sin defecto, decide la tienda» ———
const G5 = { HX: -1.25, HZ: 0.75 };
function esc5(W, X, s, Dv, mk) {
  const m0 = mk(0, 1.7), m1 = mk(1, 2.8), m2 = mk(2, 4.0), m3 = mk(3, 5.1), m4 = mk(4, 6.4), MZ = G0.MZ;
  X.mostrador({ x: 0, z: MZ, dx: tiembla(s, m4), placa: s < m4 - 0.2 ? null : s < m4 ? (u => ({ y: 0.56 + 1.9 * (1 - u * u), rz: 0.4 * (1 - u), dz: 0.25 * (1 - u) }))(tramo(s, m4 - 0.2, m4)) : placaGolpe(s, m4), pant: s > m4 ? Math.exp(-(s - m4) * 1.5) : 0 });
  // Regalo abierto con el jersey; chispas rojas (el defecto) hasta m0; en m0 el sello «3 AÑOS» se estampa delante.
  X.regalo({ x: 0.45, y: REG_Y, z: MZ + 0.02, ry: 0.3, tapa: false });
  const jy = REG_Y + 0.72; X.jersey({ x: 0.45, y: jy, z: MZ + 0.06, ry: 0.3, rz: 0.06 * Math.sin(s * 3) + (s < m0 ? 0.05 * Math.sin(s * 40) * (1 - tramo(s, m0 - 0.3, m0)) : 0) });
  if (s < m0 + 0.1) { const k = Math.floor(s * 6); X.halo(0, { x: 0.45 + 0.12 * Math.sin(k * 2.1), y: jy + 0.1 * Math.cos(k * 1.7), z: MZ + 0.3, esc: 0.6 + 0.4 * ((k * 7) % 3) / 2, op: (0.55 + 0.35 * Math.abs(Math.sin(s * 9))) * (1 - tramo(s, m0 - 0.1, m0 + 0.1)), color: 0xef4444 }); }
  const SP = [0.45, jy - 0.05, MZ + 0.28];
  if (s > m0 - 0.32) {
    let o; if (s < m0) { const u = tramo(s, m0 - 0.32, m0); o = { x: SP[0] + 0.8 * (1 - u), y: SP[1] + 1.2 * (1 - u * u), z: SP[2] + 0.8 * (1 - u), rz: 4 * (1 - u), esc: 1.6 - 0.4 * u }; }
    else { const d = s - m0; o = { x: SP[0], y: SP[1], z: SP[2], ry: 0.3, rz: 0.15 * Math.exp(-d * 6) * Math.sin(d * 20), sz: 1 - 0.45 * Math.exp(-d * 14), esc: 1.2 + 0.3 * Math.exp(-d * 9) }; }
    X.sello(Object.assign(o, { tipo: 'g' }));
  }
  destello(X, 1, s, m0, 0.6, SP[0], SP[1], SP[2] + 0.2, 0x5eead4, 0.8, 0.95);
  // Desde m1: quien va a comprar se acerca al mostrador; el cartel de condiciones aparece; en m2 lo señala; en m3 le dan el ticket.
  if (s > m1 - 0.2) {
    const ent = sale(tramo(s, m1 - 0.2, m1 + 0.5)), hx = G5.HX - 0.8 * (1 - ent), hz = G5.HZ + 0.2 * (1 - ent), g = 2.55;
    const lit = s > m3 ? suave(tramo(s, m3 + 0.3, m3 + 0.6)) : 0;
    W.heroe({ x: hx, z: hz, gira: g, amp: 1 - tramo(s, m1 + 0.3, m1 + 0.5), fase: s * 8, luz: 0.15 + 0.85 * lit, senala: s > m2 ? sale(tramo(s, m2, m2 + 0.3)) * (s > m3 + 0.6 ? 1 - 0.3 * tramo(s, m3 + 0.6, m3 + 1) : 1) : 0 });
    const pc = rebote(tramo(s, m1, m1 + 0.35));
    X.cartel({ x: -0.55, y: TOP, z: MZ - 0.05, ry: 0.35, esc: Math.max(0.001, pc), halo: s > m2 ? 0.8 * Math.exp(-(s - m2) * 1.2) + 0.2 : 0.25 });
    W.rotulo('preg', '¿CAMBIOS?', hx + 0.45, 2.15, hz + 0.1, qq(s, m2 + 0.1, 0.3) * (1 - tramo(s, m3 - 0.1, m3 + 0.1)), '#f5b94a', 0.24);
    const MANO = local(hx, hz, g, -0.27, 1.52, 0.66);
    if (s > m3 - 0.02) { const t = ticketVuelo(s, m3 - 0.02, [MANO[0], MANO[1] + 0.05, MANO[2]], [MANO[0] + 1.3, MANO[1] + 0.5, MANO[2] - 1.0]); X.ticket(Object.assign(t, { ry: t.ry + 0.55, rx: -0.1 * (1 - tramo(s, m3, m3 + 0.5)) })); }
    destello(X, 2, s, m3 + 0.45, 0.55, MANO[0], MANO[1], MANO[2], 0x5eead4, 0.6, 0.9);
  }
  destello(X, 3, s, m4, 0.6, 0.05, 0.6, MZ + 0.55, 0xef4444, 0.8, 0.9);
  const K = [[0, [1.15, 2.05, 2.55, 0.45, 1.8, MZ]], [m0, [0.75, 1.9, 2.2, 0.45, 1.75, MZ]], [m1 - 0.1, [0.95, 1.95, 2.45, 0.4, 1.7, MZ]],
    [m1 + 0.4, [1.1, 2.0, 4.2, -0.75, 1.35, 0.0]], [m2 + 0.2, [0.9, 1.9, 3.8, -0.8, 1.45, 0.1]], [m3 + 0.35, [0.7, 1.85, 3.4, -0.85, 1.5, 0.25]],
    [m4 + 0.3, [0.9, 1.4, 3.9, -0.1, 0.72, -0.2]], [Math.max(Dv - 0.8, m4 + 1.0), [0.8, 1.6, 4.2, 0.0, 0.82, -0.3]]];
  camR(W, ruta(K, s));
}
`;

// Capa 2D: rótulos de 2–4 palabras en el tercio bajo (y ≈ 1.330 px); una nota pequeña abajo a la izquierda.
const nota = (txt) => `<div class="nota">${txt}</div>`;
const rt = (cls, txt, top) => `<div class="rt ${cls}" data-t="translateX(-50%)"${top ? ` style="top:${top}px"` : ''}>${txt}</div>`;
const R_GUSTA = rt('roja', '¿NO TE <span class="r">GUSTA</span>?', 1360);
const ESCENAS = [
  // 0 · Gancho: «¿NO TE GUSTA?» ya puesto → «NO OBLIGADOS» al caer la placa → «SI LO OFRECEN» con el ticket regalo.
  { html: () => R_GUSTA + rt('g roja', '<small>¿TE LO CAMBIAN?</small><span class="r">NO OBLIGADOS</span>', 1300) +
      rt('g turq', '<small>TICKET REGALO</small><span class="t">SI LO OFRECEN</span>', 1300),
    anim: function (s, e, el) { const M = e.seg[0].marcas, m1 = M[1] != null ? M[1] : 3.2, r = el.querySelectorAll('.rt');
      ver(r[0], s, -1, 0.62); ver(r[1], s, 0.62, m1); ver(r[2], s, m1 + 0.05); } },
  // 1 · EN UNA TIENDA FÍSICA → SIN DEFECTO: NO ES UN DERECHO → DEPENDE DE LA TIENDA.
  { html: () => rt('turq', 'EN <span class="t">TIENDA FÍSICA</span>') + rt('roja p', 'SIN DEFECTO:<br><span class="r">NO ES UN DERECHO</span>') + rt('amb p', 'DEPENDE DE<br><span class="a">LA TIENDA</span>') +
      nota('Si lo admite, debe informar en carteles, en el tique o<br>en la factura (Centro Europeo del Consumidor).'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.9, m1 = M[1] != null ? M[1] : 4.2, r = el.querySelectorAll('.rt');
      ver(r[0], s, 0.05, m0); ver(r[1], s, m0 + 0.05, m1); ver(r[2], s, m1 + 0.05); ver(el.querySelector('.nota'), s, m1 + 0.3); } },
  // 2 · LO QUE ANUNCIA LE OBLIGA → CARTEL O TICKET REGALO → CAMBIO, VALE O DINERO.
  { html: () => rt('amb p', 'LO QUE ANUNCIA,<br><span class="a">LE OBLIGA</span>') + rt('amb p', 'CARTEL O<br><span class="t">TICKET REGALO</span>') + rt('amb', 'CAMBIO, <span class="a">VALE O DINERO</span>') +
      nota('Cartel de ejemplo. Lo ofrecido se puede exigir aunque no<br>esté en el tique (Ley de Consumidores, art. 61).'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.9, m2 = M[2] != null ? M[2] : 4.2, r = el.querySelectorAll('.rt');
      ver(r[0], s, 0.05, m0); ver(r[1], s, m0 + 0.05, m2); ver(r[2], s, m2 + 0.05); ver(el.querySelector('.nota'), s, 0.4); } },
  // 3 · ¿POR INTERNET? → 14 DÍAS → DE QUIEN LO COMPRÓ.
  { html: () => rt('', '¿POR <span class="t">INTERNET</span>?') + rt('g turq', '<small>PARA DEVOLVERLO</small><span class="t">14 DÍAS</span>', 1300) + rt('turq p', 'EL DERECHO ES DE<br><span class="t">QUIEN LO COMPRÓ</span>') +
      nota('Compra a una empresa por internet o por teléfono.<br>Hay excepciones: personalizados, perecederos… (art. 103).'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.7, m1 = M[1] != null ? M[1] : 3.6, r = el.querySelectorAll('.rt');
      ver(r[0], s, 0.05, m0); ver(r[1], s, m0 + 0.05, m1); ver(r[2], s, m1 + 0.05); ver(el.querySelector('.nota'), s, m0 + 0.3); } },
  // 4 · DESDE QUE LLEGA → NO DESDE REYES → LLEGA EL 10 DIC → ÚLTIMO DÍA: 24 DIC.
  { html: () => rt('turq', 'DESDE QUE <span class="t">LLEGA</span>', 1400) + rt('roja', '<span class="r">NO</span> DESDE REYES', 1400) + rt('turq', 'LLEGA EL <span class="t">10 DIC</span>', 1400) +
      rt('g amb', '<small>ÚLTIMO DÍA</small><span class="a">24 DIC</span>', 1300) + nota('Ejemplo. El día de la entrega no cuenta (Código Civil, art. 5).<br>Si la tienda da más plazo, vale el suyo.'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.5, m1 = M[1] != null ? M[1] : 2.7, m2 = M[2] != null ? M[2] : 4.3, r = el.querySelectorAll('.rt');
      ver(r[0], s, 0.05, m0); ver(r[1], s, m0 + 0.05, m1); ver(r[2], s, m1 + 0.05, m2); ver(r[3], s, m2 + 0.3); ver(el.querySelector('.nota'), s, m1 + 0.3); } },
  // 5 · CON DEFECTO: GARANTÍA → 3 AÑOS → ANTES DE COMPRAR → PREGUNTA POR LOS CAMBIOS → PIDE TICKET REGALO → SIN DEFECTO, DECIDE LA TIENDA. Cola: el rótulo del fotograma 0.
  { html: () => rt('turq', 'CON DEFECTO: <span class="t">GARANTÍA</span>') + rt('g turq', '<small>GARANTÍA LEGAL</small><span class="t">3 AÑOS</span>', 1300) + rt('', 'ANTES DE <span class="t">COMPRAR</span>') +
      rt('amb', 'PREGUNTA POR <span class="a">LOS CAMBIOS</span>') + rt('turq', 'PIDE <span class="t">TICKET REGALO</span>') + rt('roja p', 'SIN DEFECTO,<br><span class="r">DECIDE LA TIENDA</span>') + R_GUSTA +
      nota('Productos nuevos: 3 años desde la entrega (Ley de<br>Consumidores, art. 120). Guarda el tique o la factura.'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, d = (j, v) => M[j] != null ? M[j] : v, m0 = d(0, 1.7), m1 = d(1, 2.8), m2 = d(2, 4.0), m3 = d(3, 5.1), m4 = d(4, 6.4), r = el.querySelectorAll('.rt');
      const cola = e.fin - e.ini - 0.8; ver(r[0], s, 0.05, m0); ver(r[1], s, m0 + 0.05, m1); ver(r[2], s, m1 + 0.05, m2); ver(r[3], s, m2 + 0.05, m3); ver(r[4], s, m3 + 0.05, m4); ver(r[5], s, m4 + 0.05, cola);
      ver(el.querySelector('.nota'), s, m0 + 0.3, m1);
      r[6].style.opacity = s >= cola ? 1 : 0; r[6].style.transform = 'translateX(-50%)'; } }
];

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar();
  const ultima = k === ESC.length - 1, Dv = (e.fin - e.ini) - (ultima ? 0 : 0.3);
  const M = e.seg.flatMap(g => g.marcas);
  const mk = (j, def) => (M[j] != null ? M[j] : def);
  W.cam.up.set(0, 1, 0);
  if (k === 0) gancho(W, X, s, mk(1, 3.2), Dv);
  else if (ultima && s >= Dv - 0.8) gancho(W, X, s - Dv, 9, 4);   // cola: el encuadre del fotograma 0 (bucle)
  else [null, esc1, esc2, esc3, esc4, esc5][k](W, X, s, Dv, mk);
  const uno = X.gente;
  W.multitud(t, { directo: (i) => (i === 0 && uno ? uno : { x: -60, z: -60, esc: 0 }) });
};

const pildoras = {
  'es-regalo-cambio': pildora3d({
    slug: 'es-regalo-cambio', cuenta: 'es',
    T: { es: { titulo: 'Ese regalo que no te gusta: la tienda no está obligada a cambiártelo', guion: GUION } },
    fijo: () => `<div class="hud i fmt">TUS DERECHOS</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>`,
    cssExtra: CSS, scriptExtra: SCRIPT,
    datos: () => ({ HOJAS }),
    escenas: ESCENAS, tres: TRES,
    voz: VOZ, cola: 0.8, corte2d: 'seco',
    texto: { es: TEXTO }
  })
};

module.exports = { pildoras };
