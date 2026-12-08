// Extenso polémico (≈40 s) · @finanziapp.es (España), en 3D (reels-voz/tres.js), «Hacemos la cuenta».
// es-alquilar-tirar-dinero · «"Alquilar es tirar el dinero": 10.800 € al año a la papelera. Pero quien compra ese mismo piso tira 9.590.»
// Guion final y verificado: guiones/2026-12-es-alquilar-tirar-dinero.md (fuentes, gancho, escenas, cuentas, texto y portada).
// Publicación prevista: sábado 12/12/2026, hacia las 12:00 de Madrid.
//
// Fuentes (consultadas el 8-dic-2026):
// - INE, Estadística de Hipotecas (HPT), septiembre de 2026 (provisional), API Tempus: tabla 24457 «Viviendas. Tipo de interés
//   medio. Total Nacional» = 3,05 % (fijo 3,06; variable 3,04); tabla 24458 «Viviendas. Plazo medio» = 25 años; tabla 13896:
//   46.469 hipotecas sobre viviendas por 8.287.835 miles de € → importe medio 178.352 €.
//   https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/24457?nult=2 · nota de prensa https://www.ine.es/dyngs/Prensa/H0926.htm
// - Banco de España, Síntesis de indicadores 1.5 «Indicadores del mercado inmobiliario» (3-dic-2026):
//   valor tasado medio de la vivienda libre (MIVAU), II-2026 = 2.355 €/m² (85 m² × 2.355 = 200.175 € → ejemplo de 200.000 €);
//   bono del Estado a 10 años, nov-2026 = 3,8 %; tipo de los nuevos préstamos para vivienda, oct-2026 = 3,1 %;
//   rentabilidad bruta por alquiler (BdE), III-2026 = 2,8 % (estimada desde una encuesta de 2006 con el IPC de alquileres:
//   va por detrás de los contratos nuevos; por eso el alquiler del vídeo es un EJEMPLO, 900 €/mes = 5,4 % del precio).
//   https://www.bde.es/webbe/es/estadisticas/compartido/datos/pdf/si_1_5.pdf · nota: …/compartido/docs/s15-nm.pdf
// - Regla del 5 % (orientativa): Ben Felix (PWL Capital), «Renting vs. Buying a Home: The 5% Rule», 2020: coste
//   irrecuperable ≈ 1 % impuesto sobre la propiedad + 1 % mantenimiento + 3 % coste del capital. Se presenta como regla orientativa.
// - EJEMPLOS (rotulados): préstamo 160.000 € (80 %), 25 años, 3,05 %; IBI 400 €/año; comunidad 70 €/mes; seguro 250 €/año;
//   mantenimiento 0,5 % del precio (1.000 €/año); gastos de compra 10 % (ITP de segunda mano + notaría, registro, gestoría y
//   tasación; el ITP lo fija cada comunidad); entrada y gastos (60.000 €) al 3,8 % del bono a 10 años.
const { pildora3d } = require('./tres');
const { VOZ_NARRADOR } = require('./_comun');
// Misma voz de narrador (Charon, peninsular) con tempo 1,08, como es-devolucion-tienda-internet y es-regalo-cambio.
const VOZ = { ...VOZ_NARRADOR, es: { ...VOZ_NARRADOR.es, tempo: 1.08 } };
const { cuadra } = require('../reels/_comun');

// ——— cuentas (las del guion) ———
const eur = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const PRECIO = 200000, ENTRADA = 0.2 * PRECIO, PRESTAMO = PRECIO - ENTRADA, TIPO = 0.0305, ANOS = 25;
const r = TIPO / 12, n = ANOS * 12, CUOTA = PRESTAMO * r / (1 - Math.pow(1 + r, -n));
let saldo = PRESTAMO, INTERES1 = 0, CAPITAL1 = 0;
for (let i = 0; i < 12; i++) { const it = saldo * r; INTERES1 += it; CAPITAL1 += CUOTA - it; saldo -= CUOTA - it; }
const IBI = 400, COMUNIDAD = 70 * 12, SEGURO = 250, MANTEN = 0.005 * PRECIO, GASTOS = 0.10 * PRECIO, BONO = 0.038;
const OPORT = (ENTRADA + GASTOS) * BONO, ALQ_MES = 900, ALQ = ALQ_MES * 12;
const PERDIDO = Math.round(INTERES1) + IBI + COMUNIDAD + SEGURO + MANTEN + OPORT;
cuadra('ejemplo: 85 m² al valor tasado medio (2.355 €/m², MIVAU II-2026) ≈ 200.000 €', Math.round(85 * 2355 / 1000), 200);
cuadra('préstamo = 80 % de 200.000', PRESTAMO, 160000);
cuadra('cuota mensual (160.000 €, 3,05 %, 25 años) = 763 €', Math.round(CUOTA), 763);
cuadra('intereses del primer año = 4.820 €', Math.round(INTERES1), 4820);
cuadra('capital amortizado el primer año = 4.335 €', Math.round(CAPITAL1), 4335);
cuadra('media mensual año 1: 402 intereses + 361 capital = 763', [Math.round(INTERES1 / 12), Math.round(CAPITAL1 / 12), Math.round(INTERES1 / 12) + Math.round(CAPITAL1 / 12)].join(), '402,361,763');
cuadra('entrada + gastos de compra = 60.000 €', ENTRADA + GASTOS, 60000);
cuadra('lo que no rinden 60.000 € al 3,8 % = 2.280 €', Math.round(OPORT), 2280);
cuadra('mantenimiento 0,5 % de 200.000 = 1.000', MANTEN, 1000);
cuadra('comunidad 70 €/mes = 840 €/año', COMUNIDAD, 840);
cuadra('coste perdido comprando, año 1, sin gastos de compra = 9.590 €', PERDIDO, 9590);
cuadra('alquiler de ejemplo 900 €/mes = 10.800 €/año', ALQ, 10800);
cuadra('alquiler de ejemplo = 5,4 % del precio', ALQ / PRECIO * 100, 5.4);
cuadra('regla del 5 %: 5 % de 200.000 = 10.000 €/año', 0.05 * PRECIO, 10000);
cuadra('gastos de compra 10 % = 20.000 €', GASTOS, 20000);
cuadra('gastos repartidos en 10 años: 9.590 + 2.000 = 11.590', PERDIDO + GASTOS / 10, 11590);
cuadra('coste perdido comprando = 4,8 % del precio', Math.round(PERDIDO / PRECIO * 1000) / 10, 4.8);
cuadra('entrada 20 % = 20 bloques (el tejado de W.casa)', ENTRADA / PRECIO * 100, 20);
// Recibos que caen en la papelera del que compra (escena 0 y 2) y el contador que suben.
const RECIBOS_B = [['INTERESES', INTERES1], ['IBI', IBI], ['COMUNIDAD', COMUNIDAD], ['SEGURO', SEGURO], ['MANTENIMIENTO', MANTEN], ['SIN RENDIR', OPORT]]
  .map(([c, v]) => [c, eur(v) + ' €']);
const SUMAS_B = []; RECIBOS_B.reduce((a, _, i) => { const v = a + [INTERES1, IBI, COMUNIDAD, SEGURO, MANTEN, OPORT].map(Math.round)[i]; SUMAS_B.push(eur(v) + ' €'); return v; }, 0);
cuadra('pantalla: recibos de la papelera del que compra', RECIBOS_B.map(x => x.join(' ')).join(' | '), 'INTERESES 4.820 € | IBI 400 € | COMUNIDAD 840 € | SEGURO 250 € | MANTENIMIENTO 1.000 € | SIN RENDIR 2.280 €');
cuadra('pantalla: contador de la papelera del que compra', SUMAS_B.join(' '), '4.820 € 5.220 € 6.060 € 6.310 € 7.310 € 9.590 €');

const TEXTO = `«Alquilar es tirar el dinero». Vale. Pero comprar también tiene dinero que no vuelve. 🏠🗑️

Ejemplo en España, primer año, piso de 200.000 € (unos 85 m² al valor tasado medio de la vivienda libre: 2.355 €/m²):
• Alquilando a 900 €/mes: 10.800 € que no vuelven.
• Comprando con el 20 % de entrada e hipoteca de 160.000 € a 25 años al 3,05 % (tipo medio de las hipotecas nuevas sobre viviendas en septiembre): 4.820 € de intereses + IBI 400 + comunidad 840 + seguro 250 + mantenimiento 1.000 + 2.280 € que dejan de rendir los 60.000 € de entrada y gastos (al 3,8 % del bono a 10 años) = 9.590 €.
• Aparte, unos 20.000 € de impuestos y notaría al comprar (ejemplo: 10 %; el ITP depende de tu comunidad). Repartidos en 10 años, son 2.000 € más al año.

La cuota (763 €) no se compara con el alquiler: 361 € de media son capital, y eso es ahorro.

Regla orientativa del 5 %: si un año de alquiler pasa del 5 % del precio, comprar suele compensar. Es una aproximación: tu ciudad, tu tipo y los años que te quedes lo cambian.

Para hoy: suma tu coste perdido real (el alquiler, o intereses + gastos + lo que no rinde la entrada) y compara eso, no cuota con alquiler.

Contenido educativo, no es asesoramiento financiero. IBI, comunidad, seguro, mantenimiento, gastos de compra y alquiler son ejemplos.

Fuentes: INE, Estadística de Hipotecas, septiembre de 2026. Banco de España, Síntesis de indicadores del mercado inmobiliario (3/12/2026): valor tasado (Ministerio de Vivienda y Agenda Urbana, 2.º trimestre de 2026) y bono a 10 años (noviembre de 2026). Regla del 5 %: Ben Felix, 2020. Consultado el 8/12/2026.

#vivienda #alquiler #hipoteca #finanzaspersonales #comprarcasa`;
cuadra('texto de la publicación ≤ 1.900 caracteres', TEXTO.length <= 1900, true);

const GUION = [
  [0, '«Alquilar es tirar el dinero»: §10.800 euros al año, a la papelera. §{pop}Pero quien compra ese mismo piso *tira 9.590*.'],
  [1, 'Ejemplo en España: §piso de 200.000 euros §e hipoteca al *3,05 %*, el tipo medio de las nuevas. §El primer año pagas *4.820 euros de intereses*.'],
  [2, 'Súmale el IBI, §la comunidad, §el seguro, §el mantenimiento §y lo que dejan de rendir *los 60.000 euros* de la entrada y los gastos.'],
  [3, '¿Y la cuota? §763 euros al mes, menos que el alquiler. §{caja}Pero *361 son capital*: §eso no lo tiras, lo ahorras.'],
  [4, 'Una regla orientativa: §si un año de alquiler pasa del *5 % del precio*, §comprar suele compensar. §{tic}Aquí, *10.800 frente a 10.000*.'],
  [5, 'Lo que casi nadie suma: §comprar cuesta *unos 20.000 euros* en impuestos y notaría. §{caja}Si vendes en pocos años, §*no vuelven*.'],
  [6, 'Así que hoy suma tu coste perdido real, §no la cuota. §¿Alquilar es tirar el dinero? §{pop}*Haz la cuenta*.']
];

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .14em; }
  .rt { position: absolute; left: 50%; top: 1300px; padding: 10px 30px 15px; border-radius: 20px; background: rgba(9,14,27,.9); border: 3px solid #e2e8f0;
    color: #fff; font-size: 62px; line-height: 1.1; font-weight: 900; letter-spacing: -.015em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums;
    text-align: center; box-shadow: 0 10px 40px rgba(0,0,0,.45); }
  .rt.g { font-size: 104px; line-height: 1.02; padding: 12px 40px 20px; } .rt.p { font-size: 52px; }
  .rt small { display: block; font: 800 28px/1.3 ${MONO}; letter-spacing: .16em; color: #cbd5e1; margin-bottom: 2px; }
  .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #f87171; } .rt.turq { border-color: #5eead4; }
  .rt .a { color: #f5b94a; } .rt .r { color: #f87171; } .rt .t { color: #5eead4; }
  .nota { position: absolute; left: 70px; top: 1500px; max-width: 820px; font: 600 24px/1.32 ${MONO}; color: #b6c2d4; background: rgba(7,11,22,.8);
    border-radius: 10px; padding: 6px 14px; opacity: 0; }
`;

// Mundo 3D propio: dos papeleras de rejilla (A = alquilar, B = comprar), recibos de papel con su importe, monedas y halos.
// Todo se apaga al principio de cada fotograma (X3.apagar()). El piso es W.casa (100 bloques = 100 % del precio).
const SCRIPT = `
function ver(n, s, a, b) { if (!n) return; let p = a < -0.5 ? 1 : rebote(tramo(s, a - 0.1, a + 0.25)); if (b != null) p *= 1 - tramo(s, b - 0.12, b); aparece3(n, p); }
const PI = Math.PI;
const mezcla = (P, Q, u) => P.map((v, j) => v + (Q[j] - v) * u);
const suave = (x) => x * x * (3 - 2 * x);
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

const X3 = (() => {
  const W = W3, T = W.T, S = W.S, objs = [];
  const grupo = () => { const g = new T.Group(); g.visible = false; S.add(g); objs.push(g); return g; };
  const mat = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.55, metalness: 0.08 }, o || {}));
  const lienzo = (w, h, pintar) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); if (pintar) pintar(x, w, h);
    const tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding; tx.anisotropy = 4; return tx; };
  const haloTx = lienzo(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); });

  // ——— papelera de rejilla (radio 0,46 arriba, 0,36 abajo, 0,9 de alto; origen en el suelo) ———
  const PH = 0.9, PR = 0.46;
  const rejTx = lienzo(512, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = '#94a3b8';
    for (let k = 0; k < 32; k++) x.fillRect(k * 16, 0, 5, h); for (let k = 0; k < 8; k++) x.fillRect(0, k * 32 + 10, w, 4); x.fillRect(0, 0, w, 12); x.fillRect(0, h - 12, w, 12); });
  rejTx.wrapS = T.RepeatWrapping;
  const papeleras = [0, 1].map(() => {
    const g = grupo();
    const pared = new T.Mesh(new T.CylinderGeometry(PR, PR * 0.78, PH, 40, 1, true), new T.MeshStandardMaterial({ map: rejTx, transparent: true, alphaTest: 0.4, side: T.DoubleSide, color: 0xcbd5e1, roughness: 0.35, metalness: 0.6 }));
    pared.position.y = PH / 2; pared.castShadow = true; g.add(pared);
    const forro = new T.Mesh(new T.CylinderGeometry(PR * 0.97, PR * 0.76, PH * 0.98, 40, 1, true), mat(0x1e293b, { side: T.BackSide, roughness: 0.8 }));
    forro.position.y = PH / 2; g.add(forro);
    const aro = new T.Mesh(new T.TorusGeometry(PR, 0.03, 10, 48), mat(0xe2e8f0, { metalness: 0.7, roughness: 0.25 })); aro.rotation.x = PI / 2; aro.position.y = PH; g.add(aro);
    const fondo = new T.Mesh(new T.CircleGeometry(PR * 0.78, 32), mat(0x1e293b)); fondo.rotation.x = -PI / 2; fondo.position.y = 0.01; g.add(fondo);
    const brillo = new T.Sprite(new T.SpriteMaterial({ map: haloTx, color: 0xef4444, blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
    brillo.position.y = PH * 0.8; brillo.scale.setScalar(2.2); g.add(brillo);
    return { g, brillo };
  });
  // o = { x, z, ry, dx (temblor), esc, brillo (0..1), color }
  function papelera(i, o) { const p = papeleras[i]; p.g.visible = true; p.g.position.set(o.x + (o.dx || 0), 0, o.z || 0); p.g.rotation.set(0, o.ry || 0, o.rz || 0); p.g.scale.setScalar(o.esc || 1);
    p.brillo.material.opacity = o.brillo || 0; p.brillo.material.color.set(o.color || 0xef4444); }

  // ——— recibos de papel (0,46 × 0,62 m): banda de color, concepto e importe grande ———
  const COLR = { roja: ['#ef4444', '#991b1b'], turq: ['#14b8a6', '#0f766e'], amb: ['#f59e0b', '#92400e'] };
  const TXR = {};
  function texRecibo(con, imp, col, pie) {
    pie = pie || 'AL AÑO'; const k = con + '|' + imp + '|' + col + '|' + pie; if (TXR[k]) return TXR[k];
    const c = COLR[col] || COLR.roja;
    return TXR[k] = lienzo(460, 620, (x, w, h) => {
      x.clearRect(0, 0, w, h); x.fillStyle = '#f8fafc'; x.beginPath(); x.moveTo(0, 0); x.lineTo(w, 0); x.lineTo(w, h - 22);
      for (let j = 0; j <= 12; j++) x.lineTo(w - j * w / 12, h - (j % 2 ? 0 : 22)); x.closePath(); x.fill();
      x.fillStyle = c[0]; x.fillRect(0, 0, w, 96); x.fillStyle = '#ffffff'; x.font = '800 44px DejaVu Sans Mono, monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('RECIBO', w / 2, 52);
      x.fillStyle = '#0f172a'; let f = 60; x.font = '900 ' + f + 'px Inter, sans-serif'; while (x.measureText(con).width > w - 40 && f > 30) { f -= 2; x.font = '900 ' + f + 'px Inter, sans-serif'; } x.fillText(con, w / 2, 170);
      x.fillStyle = '#cbd5e1'; for (let j = 0; j < 3; j++) x.fillRect(46, 232 + j * 26, w - 92 - j * 60, 10);
      x.fillStyle = c[1]; f = 132; x.font = '900 ' + f + 'px Inter, sans-serif'; while (x.measureText(imp).width > w - 30 && f > 50) { f -= 4; x.font = '900 ' + f + 'px Inter, sans-serif'; } x.fillText(imp, w / 2, 420);
      x.fillStyle = '#64748b'; x.font = '700 30px DejaVu Sans Mono, monospace'; x.fillText(pie, w / 2, 520);
    });
  }
  const geoR = new T.PlaneGeometry(0.46, 0.62);
  const recibos = Array.from({ length: 14 }, () => { const m = new T.Mesh(geoR, new T.MeshBasicMaterial({ side: T.DoubleSide, transparent: true, alphaTest: 0.5, toneMapped: false })); m.visible = false; m.castShadow = true; S.add(m); return m; });
  // o = { x, y, z, rx, ry, rz, esc, con, imp, col }
  function recibo(i, o) { const m = recibos[i]; m.visible = true; m.position.set(o.x, o.y, o.z); m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); m.scale.setScalar(Math.max(0.001, o.esc || 1));
    const tx = texRecibo(o.con, o.imp, o.col || 'roja', o.pie); if (m.material.map !== tx) { m.material.map = tx; m.material.needsUpdate = true; } }

  // ——— monedas (hasta 10) ———
  const monTx = lienzo(256, 256, (x) => { x.fillStyle = '#f5b94a'; x.beginPath(); x.arc(128, 128, 126, 0, 2 * PI); x.fill(); x.strokeStyle = '#1a1205'; x.lineWidth = 8; x.beginPath(); x.arc(128, 128, 108, 0, 2 * PI); x.stroke();
    x.fillStyle = '#1a1205'; x.font = '900 130px Inter, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('€', 128, 136); });
  const mMon = mat(0xd99a2b, { metalness: 0.45, roughness: 0.3, emissive: 0x5a3a08, emissiveIntensity: 0.6 }), caraM = new T.MeshBasicMaterial({ map: monTx, toneMapped: false });
  const monedas = Array.from({ length: 10 }, () => { const g = new T.Group(); g.visible = false; S.add(g);
    const c = new T.Mesh(new T.CylinderGeometry(0.2, 0.2, 0.07, 36), mMon); c.castShadow = true; g.add(c);
    [1, -1].forEach(sg => { const fz = new T.Mesh(new T.CircleGeometry(0.195, 36), caraM); fz.rotation.x = -sg * PI / 2; fz.position.y = sg * 0.0355; g.add(fz); });
    return g; });
  function moneda(i, o) { const g = monedas[i]; g.visible = true; g.position.set(o.x, o.y, o.z); g.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); g.scale.setScalar(Math.max(0.001, o.esc || 1)); }

  // ——— halos ———
  const halos = Array.from({ length: 6 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: haloTx, color: 0xffd166, blending: T.AdditiveBlending, depthWrite: false, transparent: true })); s.visible = false; S.add(s); return s; });
  function halo(i, o) { const s = halos[i]; s.visible = (o.op || 0) > 0.01; s.position.set(o.x, o.y, o.z); s.scale.setScalar(o.esc || 1); s.material.opacity = Math.min(1, o.op || 0); s.material.color.set(o.color || 0xffd166); }

  function apagar() { objs.forEach(g => { g.visible = false; }); [recibos, monedas, halos].forEach(a => a.forEach(m => { m.visible = false; })); }
  return { papelera, recibo, moneda, halo, apagar, PH, PR };
})();
W3.X = X3;

// ——— coreografía común ———
// Papeleras: A (alquilar) a la izquierda, B (comprar) a la derecha.
const PA = [-0.8, 0], PB = [0.8, 0];
// Un recibo que cae en una papelera: vuela de P0 a la boca (t0 → t1, con aleteo) y se posa en el montón (altura según su puesto k).
function caida(s, t0, t1, P0, pap, k, giro, arco) {
  arco = arco == null ? 0.25 : arco;
  const boca = [pap[0], 0.95 + 0.25, pap[1]], fondo = [pap[0] + 0.06 * Math.sin(k * 2.1), 0.2 + 0.045 * k, pap[1] + 0.05 * Math.cos(k * 1.7)];
  if (s < t1) { const u = tramo(s, t0, t1), p = mezcla(P0, boca, u * u * 0.4 + u * 0.6); p[1] += arco * Math.sin(u * PI);
    return { x: p[0] + 0.08 * Math.sin(s * 9 + k), y: p[1], z: p[2], rx: -0.35 + 0.6 * Math.sin(s * 7 + k), ry: (giro || 0) + 0.5 * Math.sin(s * 5 + k), rz: 0.4 * Math.sin(s * 6.5 + k), u }; }
  const u = sale(tramo(s, t1, t1 + 0.18)), p = mezcla(boca, fondo, u);
  return { x: p[0], y: p[1], z: p[2], rx: -0.35 + (-PI / 2 + 0.35 + 0.25 * Math.sin(k)) * u, ry: (giro || 0) + 0.6 * k, rz: 0.3 * (1 - u), u: 1 };
}
// Temblor de la papelera cuando cae algo (lista de instantes).
const temblor = (s, ts) => { let d = 0; for (const t of ts) if (s > t && s < t + 0.5) d += 0.04 * Math.exp(-(s - t) * 9) * Math.sin((s - t) * 55); return d; };
const flash = (s, ts, dur) => { let f = 0; for (const t of ts) if (s > t && s < t + (dur || 0.45)) f = Math.max(f, 1 - (s - t) / (dur || 0.45)); return f; };

// Papelera B con sus recibos: los que han caído antes de s se quedan en el montón. tl[j] = instante en que el recibo j llega a la boca.
function montonB(X, s, tl, desde, n0) {
  for (let j = 0; j < D.RB.length; j++) {
    const t1 = tl[j]; if (t1 == null || s < t1 - 0.55) continue;
    const P0 = desde ? desde(j) : [PB[0] + 0.5 - 0.25 * (j % 3), 2.9, PB[1] + 0.35];
    const c = caida(s, t1 - 0.55, t1, P0, PB, j + (n0 || 0), 0.15);
    X.recibo(1 + j, Object.assign(c, { con: D.RB[j][0], imp: D.RB[j][1], col: j === 5 ? 'amb' : 'roja', esc: 1 - 0.15 * c.u }));
  }
}
function contador(W, s, tl, pap, y, alto) {
  let j = -1; tl.forEach((t, i) => { if (t != null && s >= t) j = i; });
  if (j < 0) return -1;
  const pop = 1 + 0.15 * Math.max(0, 1 - (s - tl[j]) / 0.3);
  W.rotulo('cnt', D.SB[j], pap[0], y || 1.42, pap[1] + 0.1, 1, j === 5 ? '#f5b94a' : '#f87171', (alto || 0.24) * pop);
  return j;
}

// ——— escena 0 · el gancho. tau = tiempo de la escena (negativo en la cola, que repite el fotograma 0) ———
const G0 = { TA: 0.45, TB: [1.62, 1.88, 2.12, 2.36, 2.6, 2.86] };
function gancho(W, X, tau, mP, Dv) {
  const TA = G0.TA, TB = G0.TB;
  X.papelera(0, { x: PA[0], z: PA[1], ry: 0.2, dx: temblor(tau, [TA]), brillo: 0.15 + 0.85 * flash(tau, [TA], 0.6) });
  X.papelera(1, { x: PB[0], z: PB[1], ry: -0.2, dx: temblor(tau, TB), brillo: 0.15 + 0.7 * flash(tau, TB, 0.35) });
  // Recibo del alquiler: ya cae en el fotograma 0, grande y girando; entra en la papelera A a TA.
  const c = caida(tau, -0.5, TA, [PA[0] + 0.3, 1.62, PA[1] + 0.45], PA, 0, 0.25, 0.05);
  X.recibo(0, Object.assign(c, { con: 'ALQUILER', imp: D.ALQ, col: 'roja', esc: 1.45 - 0.5 * c.u }));
  if (tau > TA && tau < TA + 0.55) { const u = tramo(tau, TA, TA + 0.55); X.halo(0, { x: PA[0], y: 1.0, z: PA[1] + 0.2, esc: 0.6 + 3 * sale(u), op: 0.95 * (1 - u), color: 0xf87171 }); }
  // Recibos del que compra, uno tras otro.
  montonB(X, tau, TB);
  const j = contador(W, tau, TB, PB);
  W.rotulo('nA', 'ALQUILAR', PA[0], 1.12, PA[1] + 0.15, tramo(tau, TA, TA + 0.2), '#94a3b8', 0.2);
  W.rotulo('nB', 'COMPRAR', PB[0], 1.12, PB[1] + 0.15, tramo(tau, 1.45, 1.65), '#94a3b8', 0.2);
  if (tau > TA + 0.1) W.rotulo('cA', D.ALQ, PA[0], 1.42, PA[1] + 0.1, tramo(tau, TA + 0.05, TA + 0.25), '#f87171', 0.24 * (1 + 0.15 * Math.max(0, 1 - (tau - TA - 0.1) / 0.3)));
  if (tau > mP && tau < mP + 0.6) { const u = tramo(tau, mP, mP + 0.6); X.halo(1, { x: PB[0], y: 1.4, z: PB[1] + 0.3, esc: 0.8 + 3 * sale(u), op: 0.85 * (1 - u), color: 0xf87171 }); }
  // Cámara: encima del recibo que cae → baja con él a la papelera A → latigazo a la B (sigue la lluvia de recibos) → atrás a las dos.
  const K1 = [[-0.8, [PA[0] + 0.6, 1.6, 4.0, PA[0] + 0.15, 1.45, 0]], [0.0, [PA[0] + 0.4, 1.45, 3.9, PA[0] + 0.1, 1.31, 0]],
    [TA, [PA[0] + 0.25, 1.35, 3.7, PA[0] + 0.05, 1.15, 0]], [1.3, [PA[0] - 0.25, 1.45, 4.0, PA[0] + 0.05, 1.15, 0]]];
  const K2 = [[1.3, [PA[0] - 0.25, 1.45, 4.0, PA[0] + 0.05, 1.15, 0]], [1.55, [PB[0] - 0.35, 1.5, 4.0, PB[0], 1.25, 0]], [2.9, [PB[0] + 0.3, 1.45, 3.9, PB[0], 1.2, 0]],
    [Math.max(mP - 0.1, 3.0), [PB[0] + 0.15, 1.45, 3.95, PB[0], 1.2, 0]]];
  const K3 = [[Math.max(mP - 0.1, 3.0), [PB[0] + 0.15, 1.45, 3.95, PB[0], 1.2, 0]], [Math.max(mP + 0.35, 3.45), [0.15, 1.5, 5.4, 0, 1.15, 0]], [Math.max(Dv, mP + 1.2), [-0.3, 1.55, 5.7, 0, 1.15, 0]]];
  const C = rutas([K1, K2, K3], tau).slice();
  let sh = 0; if (tau > TA && tau < TA + 0.4) sh = 0.05 * Math.exp(-(tau - TA) * 10); C[0] += sh * Math.sin(tau * 83); C[1] += sh * Math.cos(tau * 71);
  camR(W, C, 0.1 * (1 - suave(tramo(tau, -0.5, 0.5))) - 0.07 * Math.sin(tramo(tau, 1.3, 1.6) * PI));
}

// ——— escena 1 · «Ejemplo en España: §piso de 200.000 euros §e hipoteca al 3,05 %… §El primer año pagas 4.820 euros de intereses» ———
const CASA = { x: -0.45, z: -0.6, esc: 0.3 };
function bloquesCasa(s, tEnt, extra) {
  return (i) => {
    const caida_ = 1 - sale(tramo(s, 0.02 * (100 - i) * 0.25, 0.02 * (100 - i) * 0.25 + 0.35));
    if (i < 20 && s > tEnt) return { color: 0x2dd4bf, q: suave(tramo(s, tEnt + 0.01 * i, tEnt + 0.01 * i + 0.2)), dy: caida_ * 3 };
    if (extra) { const d = extra(i); if (d) return Object.assign({ dy: caida_ * 3 }, d); }
    return { dy: caida_ * 3 };
  };
}
function esc1(W, X, s, Dv, mk) {
  const m0 = mk(0, 1.1), m1 = mk(1, 2.5), m2 = mk(2, 4.4);
  W.casa({ x: CASA.x, z: CASA.z, esc: CASA.esc, rot: 0.15, bloque: bloquesCasa(s, m1 - 0.1) });
  const hy = 12 * 0.5 * CASA.esc;
  W.rotulo('ent', 'ENTRADA 20 %', CASA.x - 0.05, hy - 0.34, CASA.z + 0.6, qq(s, m1 - 0.05, 0.25) * (1 - tramo(s, m2 - 0.2, m2)), '#5eead4', 0.2);
  X.papelera(1, { x: 1.05, z: 0.2, ry: -0.2, dx: temblor(s, [m2 + 0.55]), brillo: 0.15 + 0.85 * flash(s, [m2 + 0.55], 0.5) });
  // En m2 el recibo de intereses sale volando de la casa a la papelera B.
  if (s > m2 - 0.05) { const c = caida(s, m2 - 0.05, m2 + 0.55, [CASA.x + 0.2, hy - 0.6, CASA.z + 0.6], [1.05, 0.2], 0, 0.1);
    X.recibo(1, Object.assign(c, { con: D.RB[0][0], imp: D.RB[0][1], col: 'roja', esc: 1.2 - 0.3 * c.u })); }
  if (s > m2 + 0.6) W.rotulo('cnt', D.SB[0], 1.05, 1.42, 0.3, qq(s, m2 + 0.6, 0.2), '#f87171', 0.3);
  const K = [[0, [0.9, 1.6, 5.6, 0.2, 1.0, CASA.z]], [m0, [0.5, 1.5, 5.8, 0.2, 1.0, CASA.z]],
    [m1 + 0.2, [0.0, 1.5, 5.7, 0.2, 1.0, CASA.z]], [m2, [0.4, 1.55, 5.6, 0.3, 0.95, -0.2]], [Math.max(Dv, m2 + 1.2), [0.8, 1.6, 5.3, 0.35, 0.95, 0]]];
  camR(W, ruta(K, s));
}
const qq = (s, a, d) => sale(tramo(s, a, a + (d || 0.45)));

// ——— escena 2 · «Súmale el IBI, §la comunidad, §el seguro, §el mantenimiento §y lo que dejan de rendir los 60.000 euros…» ———
function esc2(W, X, s, Dv, mk) {
  const m = [0.45, mk(0, 1.3), mk(1, 2.0), mk(2, 2.7), mk(3, 3.5)];
  const tl = [-5, m[0] + 0.35, m[1] + 0.35, m[2] + 0.35, m[3] + 0.35, Math.min(m[4] + 1.6, Dv - 0.5)];
  X.papelera(1, { x: PB[0], z: PB[1], ry: -0.2, dx: temblor(s, tl.slice(1)), brillo: 0.15 + 0.75 * flash(s, tl.slice(1), 0.35) });
  montonB(X, s, tl, (j) => [PB[0] + (j % 2 ? 0.7 : -0.55), 2.7, PB[1] + 0.45]);
  contador(W, s, tl, PB);
  // Monedas de la entrada y los gastos (60.000 €): pila a la izquierda desde m4; el recibo «SIN RENDIR» sale de ella.
  const MX = PB[0] - 1.0, MZ = PB[1] + 0.2;
  for (let i = 0; i < 10; i++) { const t0 = m[4] + 0.05 * i; if (s < t0 - 0.3) continue;
    const u = tramo(s, t0 - 0.3, t0), y = 0.04 + 0.075 * i;
    X.moneda(i, { x: MX, y: y + 2 * (1 - u * u), z: MZ, rx: 1.5 * (1 - u), ry: i * 0.5 }); }
  if (s > m[4] + 0.5) W.rotulo('60k', D.ENTGAS, MX, 1.15, MZ + 0.1, qq(s, m[4] + 0.5, 0.25), '#f5b94a', 0.26);
  const K = [[0, [PB[0] + 0.7, 1.6, 3.6, PB[0], 1.0, 0]], [m[2], [PB[0] + 0.1, 1.65, 3.5, PB[0], 1.0, 0]], [m[4], [PB[0] - 0.2, 1.6, 4.2, PB[0] - 0.45, 0.95, 0]],
    [Math.max(Dv, m[4] + 1.5), [PB[0] - 0.6, 1.7, 4.4, PB[0] - 0.45, 0.95, 0]]];
  camR(W, ruta(K, s));
}

// ——— escena 3 · «¿Y la cuota? §763 euros al mes, menos que el alquiler. §{caja}Pero 361 son capital: §eso no lo tiras, lo ahorras» ———
function esc3(W, X, s, Dv, mk) {
  const m0 = mk(0, 0.9), m1 = mk(1, 2.6), m2 = mk(2, 3.6);
  const tc = m1 + 0.05;   // el recibo de la cuota se parte en dos
  const extra = (i) => (i === 20 || i === 21) && s > m2 + 0.25 ? { color: 0x2dd4bf, q: suave(tramo(s, m2 + 0.25 + 0.1 * (i - 20), m2 + 0.45 + 0.1 * (i - 20))), brillo: 0.6 } : null;
  W.casa({ x: CASA.x, z: CASA.z, esc: CASA.esc, rot: 0.15, bloque: (i) => i < 20 ? { color: 0x2dd4bf, q: 1 } : (extra(i) || {}) });
  X.papelera(1, { x: PB[0] + 0.15, z: PB[1] + 0.2, ry: -0.2, dx: temblor(s, [tc + 0.7]), brillo: 0.15 + 0.85 * flash(s, [tc + 0.7], 0.5) });
  const C0 = [0.15, 1.3, 0.9];
  if (s < tc) { const p = rebote(tramo(s, 0, 0.35)); X.recibo(0, { x: C0[0], y: C0[1] + 0.03 * Math.sin(s * 3), z: C0[2], ry: 0.1 * Math.sin(s * 2), esc: 1.5 * p, con: 'CUOTA', imp: D.CUOTA, col: 'amb', pie: 'AL MES' }); }
  else {
    const c1 = caida(s, tc, tc + 0.7, [C0[0] + 0.1, C0[1], C0[2]], [PB[0] + 0.15, PB[1] + 0.2], 1, -0.1);
    X.recibo(1, Object.assign(c1, { con: 'INTERESES', imp: D.INT_MES, col: 'roja', pie: 'AL MES', esc: 1.2 - 0.3 * c1.u }));
    if (s < m2 + 0.35) { const u = tramo(s, tc, tc + 0.25); X.recibo(2, { x: C0[0] - 0.25 * u, y: C0[1] + 0.1 * u, z: C0[2], rz: 0.15 * u, esc: 1.2, con: 'CAPITAL', imp: D.CAP_MES, col: 'turq', pie: 'AL MES' }); }
    else { const u = tramo(s, m2 + 0.35, m2 + 0.85), p = mezcla([C0[0] - 0.25, C0[1] + 0.1, C0[2]], [CASA.x, 1.4, CASA.z + 0.5], suave(u)); p[1] += 0.5 * Math.sin(u * PI);
      if (u < 1) X.recibo(2, { x: p[0], y: p[1], z: p[2], rz: 0.15 + 2 * u, esc: 1.2 * (1 - 0.7 * u), con: 'CAPITAL', imp: D.CAP_MES, col: 'turq', pie: 'AL MES' }); }
  }
  if (s > tc && s < tc + 0.45) { const u = tramo(s, tc, tc + 0.45); X.halo(0, { x: C0[0], y: C0[1], z: C0[2] + 0.1, esc: 0.6 + 2.6 * sale(u), op: 0.9 * (1 - u), color: 0xffc35a }); }
  if (s > m2 + 0.85 && s < m2 + 1.4) { const u = tramo(s, m2 + 0.85, m2 + 1.4); X.halo(1, { x: CASA.x, y: 2.0, z: CASA.z + 0.5, esc: 1 + 3 * sale(u), op: 0.85 * (1 - u), color: 0x5eead4 }); }
  const K = [[0, [0.6, 1.4, 3.8, 0.15, 1.15, 0.5]], [m0, [0.35, 1.35, 3.5, 0.15, 1.15, 0.6]], [tc, [0.1, 1.35, 3.4, 0.15, 1.1, 0.6]],
    [m2 + 0.3, [0.35, 1.55, 4.9, 0.1, 1.1, 0]], [Math.max(Dv, m2 + 1.5), [-0.3, 1.6, 4.8, -0.2, 1.1, -0.3]]];
  camR(W, ruta(K, s));
}

// ——— escena 4 · «Una regla orientativa: §si un año de alquiler pasa del 5 % del precio, §comprar suele compensar. §{tic}Aquí, 10.800 frente a 10.000» ———
// En la casa, 5 bloques (5 % del precio) se encienden en ámbar y salen hacia delante; al lado, el recibo del alquiler.
const CINCO = [45, 46, 47, 48, 49];
function esc4(W, X, s, Dv, mk) {
  const m0 = mk(0, 1.1) + 0.25, m1 = mk(0, 1.1) + 1.0, m2 = mk(1, 3.2), m3 = mk(2, 4.6);
  W.casa({ x: -0.6, z: -0.4, esc: CASA.esc, rot: 0.1, bloque: (i) => CINCO.includes(i) && s > m1 + 0.4 ? { color: 0xf5b94a, q: suave(tramo(s, m1 + 0.4, m1 + 0.7)), brillo: 0.7, dz: 0.9 * sale(tramo(s, m1 + 0.5 + 0.05 * (i - 45), m1 + 0.9 + 0.05 * (i - 45))) } : {} });
  if (s > m1 + 0.7) W.rotulo('5p', '5 % = ' + D.CINCO, -0.35, 0.6, 0.6, qq(s, m1 + 0.7, 0.25), '#f5b94a', 0.26);
  // Recibo del alquiler (10.800 €) a la derecha: entra en m0 y en m3 se pone delante y destella.
  const p = rebote(tramo(s, m0, m0 + 0.35)), fr = m3 > 0 && s > m3 ? sale(tramo(s, m3, m3 + 0.4)) : 0;
  if (s > m0 - 0.1) X.recibo(0, { x: 0.72 - 0.2 * fr, y: 1.35 + 0.03 * Math.sin(s * 3), z: 0.2 + 0.4 * fr, ry: -0.25 + 0.15 * fr, esc: 1.25 * p * (1 + 0.15 * fr), con: 'ALQUILER', imp: D.ALQ, col: 'roja' });
  if (s > m3 && s < m3 + 0.5) { const u = tramo(s, m3, m3 + 0.5); X.halo(0, { x: 0.55, y: 1.35, z: 0.7, esc: 0.6 + 2.6 * sale(u), op: 0.85 * (1 - u), color: 0xffc35a }); }
  const K = [[0, [-0.1, 1.5, 4.8, 0.1, 1.0, -0.2]], [m1, [0.3, 1.45, 4.5, 0.1, 1.0, -0.1]], [m2, [-0.2, 1.35, 4.3, 0.1, 0.95, 0]], [Math.max(Dv, m3 + 1.0), [0.5, 1.45, 4.1, 0.25, 1.0, 0.1]]];
  camR(W, ruta(K, s));
}

// ——— escena 5 · «Lo que casi nadie suma: §comprar cuesta unos 20.000 euros en impuestos y notaría. §{caja}Si vendes en pocos años, §no vuelven» ———
function esc5(W, X, s, Dv, mk) {
  const m0 = mk(0, 1.1), m1 = mk(1, 3.4), m2 = mk(2, 4.6);
  const tg = m0 + 0.75;   // el recibo gordo llega a la boca de la papelera
  X.papelera(1, { x: 0.1, z: 0, ry: -0.1, dx: 2.5 * temblor(s, [tg]), brillo: 0.15 + 0.85 * flash(s, [tg], 0.8) + (s > m1 ? 0.4 * suave(tramo(s, m1, m1 + 0.4)) : 0) });
  // Montón previo (6 recibos ya dentro) y el recibo de 20.000 € que cae grande desde arriba.
  for (let j = 0; j < 6; j++) { const c = caida(99, 0, 1, [0, 0, 0], [0.1, 0], j, 0.15); X.recibo(1 + j, Object.assign(c, { con: D.RB[j][0], imp: D.RB[j][1], col: j === 5 ? 'amb' : 'roja', esc: 0.85 })); }
  const big = caida(s, m0 - 0.2, tg, [0.3, 3.4, 0.5], [0.1, 0], 6, 0);
  X.recibo(0, Object.assign(big, { con: 'IMPUESTOS Y NOTARÍA', imp: D.GASTOS, col: 'roja', pie: 'AL COMPRAR', esc: 1.9 - 0.95 * big.u }));
  if (s > tg && s < tg + 0.7) { const u = tramo(s, tg, tg + 0.7); X.halo(0, { x: 0.1, y: 1.0, z: 0.2, esc: 1 + 4 * sale(u), op: 0.95 * (1 - u), color: 0xf87171 }); }
  // Al caer, saltan unos papeles del montón (rebosa).
  for (let j = 0; j < 3; j++) { if (s < tg || s > tg + 1.1) continue; const d = s - tg, vx = [-0.9, 0.8, 0.2][j], vy = [2.6, 2.9, 3.2][j];
    X.recibo(8 + j, { x: 0.1 + vx * d, y: 0.9 + vy * d - 4.9 * d * d, z: 0.1 + 0.3 * d, rx: 4 * d + j, rz: 3 * d, esc: 0.6, con: D.RB[j + 1][0], imp: D.RB[j + 1][1], col: 'roja' }); }
  if (s > tg + 0.1) W.rotulo('gc', D.GASTOS, 0.1, 1.42, 0.1, qq(s, tg + 0.1, 0.2), '#f87171', 0.26);
  const K = [[0, [0.8, 2.3, 3.3, 0.2, 1.7, 0]], [m0, [0.6, 2.0, 3.1, 0.2, 1.4, 0]], [tg, [0.35, 1.6, 3.0, 0.1, 1.0, 0]], [m1, [-0.5, 1.6, 3.2, 0.1, 0.95, 0]], [Math.max(Dv, m2 + 1.0), [-0.9, 1.8, 3.7, 0.1, 0.95, 0]]];
  const C = ruta(K, s).slice(); if (s > tg && s < tg + 0.4) { const sh = 0.07 * Math.exp(-(s - tg) * 9); C[0] += sh * Math.sin(s * 83); C[1] += sh * Math.cos(s * 71); }
  camR(W, C);
}

// ——— escena 6 · «Así que hoy suma tu coste perdido real, §no la cuota. §¿Alquilar es tirar el dinero? §{pop}Haz la cuenta» ———
function esc6(W, X, s, Dv, mk) {
  const m0 = mk(0, 1.8), m1 = mk(1, 2.6), m2 = mk(2, 4.2);
  X.papelera(0, { x: PA[0], z: PA[1], ry: 0.2, brillo: 0.3 + 0.6 * flash(s, [m2], 0.7) });
  X.papelera(1, { x: PB[0], z: PB[1], ry: -0.2, brillo: 0.3 + 0.6 * flash(s, [m2], 0.7) });
  X.recibo(0, Object.assign(caida(99, 0, 1, [0, 0, 0], PA, 0, 0.25), { con: 'ALQUILER', imp: D.ALQ, col: 'roja' }));
  for (let j = 0; j < 6; j++) X.recibo(1 + j, Object.assign(caida(99, 0, 1, [0, 0, 0], PB, j, 0.15), { con: D.RB[j][0], imp: D.RB[j][1], col: j === 5 ? 'amb' : 'roja', esc: 0.85 }));
  W.rotulo('nA', 'ALQUILAR', PA[0], 1.12, PA[1] + 0.15, 1, '#94a3b8', 0.2); W.rotulo('nB', 'COMPRAR', PB[0], 1.12, PB[1] + 0.15, 1, '#94a3b8', 0.2);
  W.rotulo('cA', D.ALQ, PA[0], 1.45, PA[1] + 0.1, 1, '#f87171', 0.22);
  W.rotulo('cB', D.SB[5], PB[0], 1.45, PB[1] + 0.1, 1, '#f87171', 0.22); W.rotulo('cB2', '+ ' + D.GASTOS + ' AL COMPRAR', PB[0], 1.75, PB[1] + 0.1, 1, '#f87171', 0.16);
  // En «no la cuota», el recibo de la cuota cae entre las dos y se tacha (no cuenta).
  if (s > m0 - 0.2) { const u = sale(tramo(s, m0 - 0.2, m0 + 0.2)), sal = tramo(s, m1 + 0.2, m1 + 0.6);
    X.recibo(7, { x: 0, y: 2.6 - 1.0 * u, z: 0.5, rz: 0.2 * (1 - u), esc: 1.1 * (1 - sal), con: 'CUOTA', imp: D.CUOTA, col: 'amb', pie: 'AL MES' });
    if (s > m0 + 0.15 && sal < 1) W.rotulo('nocu', 'NO', 0, 1.6 + 0.02 * Math.sin(s * 6), 0.75, qq(s, m0 + 0.15, 0.2) * (1 - sal), '#f87171', 0.32); }
  if (s > m2 && s < m2 + 0.7) { const u = tramo(s, m2, m2 + 0.7); X.halo(0, { x: 0, y: 1.3, z: 0.3, esc: 1 + 4 * sale(u), op: 0.8 * (1 - u), color: 0x5eead4 }); }
  const K = [[0, [-0.6, 1.7, 5.6, 0, 1.05, 0]], [m1, [0.4, 1.65, 5.5, 0, 1.1, 0]], [m2, [0.1, 1.6, 5.7, 0, 1.05, 0]], [Math.max(Dv, m2 + 1.4), [-0.3, 1.7, 6.0, 0, 1.05, 0]]];
  camR(W, ruta(K, s));
}
`;

// Capa 2D: rótulos de 2–4 palabras en el tercio central-bajo; una nota pequeña abajo.
const nota = (txt) => `<div class="nota">${txt}</div>`;
const rt = (cls, txt, top) => `<div class="rt ${cls}" data-t="translateX(-50%)"${top ? ` style="top:${top}px"` : ''}>${txt}</div>`;
const R_GANCHO = rt('g roja', '<small>ALQUILAR</small>¿TIRAR EL <span class="r">DINERO</span>?', 1290);
const ESCENAS = [
  // 0 · ¿TIRAR EL DINERO? (ya en el fotograma 0) → COMPRAR TAMBIÉN → los dos importes.
  { html: () => R_GANCHO + rt('g roja', '<small>Y COMPRAR</small><span class="r">TAMBIÉN</span>', 1290) +
      rt('p', '<small>AL AÑO · EJEMPLO</small>ALQUILAR <span class="r">10.800 €</span><br>COMPRAR <span class="r">9.590 €</span>', 1300) +
      nota('Ejemplo: piso de 200.000 €, primer año, sin contar<br>los gastos de compra. Cuentas en el texto.'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, mP = Math.max(M[1] != null ? M[1] : 3.4, 3.0), r = el.querySelectorAll('.rt');
      ver(r[0], s, -1, 1.5); ver(r[1], s, 1.55, mP); ver(r[2], s, mP + 0.05); ver(el.querySelector('.nota'), s, mP + 0.3); } },
  // 1 · EJEMPLO EN ESPAÑA → PISO 200.000 € → HIPOTECA 3,05 % → INTERESES 4.820 €.
  { html: () => rt('', 'EJEMPLO EN <span class="t">ESPAÑA</span>') + rt('', 'PISO DE <span class="t">200.000 €</span>') + rt('amb', 'HIPOTECA AL <span class="a">3,05 %</span>') +
      rt('roja', '<small>PRIMER AÑO</small>INTERESES <span class="r">4.820 €</span>') +
      nota('Tipo medio de las hipotecas nuevas sobre viviendas, sep. 2026 (INE).<br>Préstamo de 160.000 € (80 %) a 25 años.'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.1, m1 = M[1] != null ? M[1] : 2.5, m2 = M[2] != null ? M[2] : 4.4, r = el.querySelectorAll('.rt');
      ver(r[0], s, 0.05, m0); ver(r[1], s, m0 + 0.05, m1); ver(r[2], s, m1 + 0.05, m2); ver(r[3], s, m2 + 0.1); ver(el.querySelector('.nota'), s, m1 + 0.2); } },
  // 2 · + IBI → + COMUNIDAD → + SEGURO → + MANTENIMIENTO → + LO QUE NO RINDEN 60.000 €.
  { html: () => rt('roja', '+ <span class="r">IBI</span>') + rt('roja', '+ <span class="r">COMUNIDAD</span>') + rt('roja', '+ <span class="r">SEGURO</span>') +
      rt('roja', '+ <span class="r">MANTENIMIENTO</span>') + rt('amb p', 'LO QUE NO RINDEN<br><span class="a">60.000 €</span> DE ENTRADA Y GASTOS') +
      nota('Ejemplo: IBI 400 €, comunidad 70 €/mes, seguro 250 €, mantenimiento<br>0,5 %. 60.000 € al 3,8 % del bono a 10 años (BdE, nov. 2026).'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, m = [0.45, ...[1.3, 2.0, 2.7, 3.5].map((d, j) => M[j] != null ? M[j] : d)], r = el.querySelectorAll('.rt');
      ver(r[0], s, 0.05, m[0]); ver(r[1], s, m[0] + 0.05, m[1]); ver(r[2], s, m[1] + 0.05, m[2]); ver(r[3], s, m[2] + 0.05, m[3]); ver(r[4], s, m[3] + 0.1); ver(el.querySelector('.nota'), s, 0.3); } },
  // 3 · ¿Y LA CUOTA? → 763 € < 900 € DE ALQUILER → 361 € = CAPITAL → AHORRO, NO GASTO.
  { html: () => rt('amb', '¿Y LA <span class="a">CUOTA</span>?') + rt('amb p', 'CUOTA <span class="a">763 €</span> · ALQUILER 900 €') + rt('turq g', '<small>DE ESOS 763 €</small><span class="t">361 €</span> CAPITAL') +
      rt('turq', '<span class="t">AHORRO</span>, NO GASTO') + nota('Media del primer año: 402 € de intereses + 361 € de capital.'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 0.9, m1 = M[1] != null ? M[1] : 2.6, m2 = M[2] != null ? M[2] : 3.6, r = el.querySelectorAll('.rt');
      ver(r[0], s, 0.05, m0); ver(r[1], s, m0 + 0.05, m1); ver(r[2], s, m1 + 0.05, m2 + 0.2); ver(r[3], s, m2 + 0.25); ver(el.querySelector('.nota'), s, m1 + 0.3); } },
  // 4 · REGLA ORIENTATIVA → ALQUILER > 5 % DEL PRECIO → COMPRAR SUELE COMPENSAR → 10.800 > 10.000.
  { html: () => rt('amb', 'REGLA <span class="a">ORIENTATIVA</span>') + rt('amb p', 'UN AÑO DE ALQUILER<br>&gt; <span class="a">5 % DEL PRECIO</span>') + rt('turq', 'COMPRAR <span class="t">SUELE COMPENSAR</span>') +
      rt('p', '<small>AQUÍ</small><span class="r">10.800 €</span> &gt; <span class="a">10.000 €</span>') +
      nota('Regla del 5 % (idea de Ben Felix): impuesto, mantenimiento y coste<br>del dinero. Aproximación, no ley: tu ciudad y tu tipo la mueven.'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.1, m2 = M[1] != null ? M[1] : 3.2, m3 = M[2] != null ? M[2] : 4.6, r = el.querySelectorAll('.rt');
      ver(r[0], s, 0.05, m0); ver(r[1], s, m0 + 0.05, m2); ver(r[2], s, m2 + 0.05, m3); ver(r[3], s, m3 + 0.05); ver(el.querySelector('.nota'), s, m0 + 0.3); } },
  // 5 · LO QUE NADIE SUMA → 20.000 € AL COMPRAR → SI VENDES PRONTO → NO VUELVEN.
  { html: () => rt('roja', 'LO QUE <span class="r">NADIE SUMA</span>') + rt('roja g', '<small>AL COMPRAR</small><span class="r">20.000 €</span>') + rt('', '¿VENDES <span class="a">PRONTO</span>?') +
      rt('roja g', '<span class="r">NO VUELVEN</span>') +
      nota('Ejemplo: 10 % del precio (ITP de segunda mano, notaría, registro,<br>gestoría, tasación). El ITP depende de la comunidad. En 10 años: +2.000 €/año.'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.1, m1 = M[1] != null ? M[1] : 3.4, m2 = M[2] != null ? M[2] : 4.6, r = el.querySelectorAll('.rt');
      ver(r[0], s, 0.05, m0); ver(r[1], s, m0 + 0.75, m1); ver(r[2], s, m1 + 0.05, m2); ver(r[3], s, m2 + 0.05); ver(el.querySelector('.nota'), s, m0 + 0.9); } },
  // 6 · SUMA TU COSTE PERDIDO → NO LA CUOTA → ¿TIRAR EL DINERO? → HAZ LA CUENTA. Cola: el rótulo del fotograma 0.
  { html: () => rt('turq', 'SUMA TU <span class="t">COSTE PERDIDO</span>') + rt('roja', '<span class="r">NO</span> LA CUOTA') + rt('', '¿TIRAR EL DINERO?') +
      rt('turq g', '<span class="t">HAZ LA CUENTA</span>') + R_GANCHO,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.8, m1 = M[1] != null ? M[1] : 2.6, m2 = M[2] != null ? M[2] : 4.2, r = el.querySelectorAll('.rt');
      const cola = e.fin - e.ini - 0.8; ver(r[0], s, 0.1, m0); ver(r[1], s, m0 + 0.05, m1); ver(r[2], s, m1 + 0.05, m2); ver(r[3], s, m2 + 0.05, cola);
      r[4].style.opacity = s >= cola ? 1 : 0; r[4].style.transform = 'translateX(-50%)'; } }
];

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar();
  const ultima = k === ESC.length - 1, Dv = (e.fin - e.ini) - (ultima ? 0 : 0.3);
  const M = e.seg.flatMap(g => g.marcas);
  const mk = (j, def) => (M[j] != null ? M[j] : def);
  W.cam.up.set(0, 1, 0);
  if (k === 0) gancho(W, X, s, Math.max(mk(1, 3.4), 3.0), Dv);
  else if (ultima && s >= Dv - 0.8) gancho(W, X, s - Dv, 9, 4);   // cola: el encuadre del fotograma 0 (bucle)
  else [null, esc1, esc2, esc3, esc4, esc5, esc6][k](W, X, s, Dv, mk);
  W.multitud(t, { directo: () => ({ x: -60, z: -60, esc: 0 }) });
};

const pildoras = {
  'es-alquilar-tirar-dinero': pildora3d({
    slug: 'es-alquilar-tirar-dinero', cuenta: 'es',
    T: { es: { titulo: '¿Alquilar es tirar el dinero? Comprar también tira', guion: GUION } },
    fijo: () => `<div class="hud i fmt">HACEMOS LA CUENTA</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>`,
    cssExtra: CSS, scriptExtra: SCRIPT,
    datos: () => ({
      ALQ: eur(ALQ) + ' €', PRECIO: eur(PRECIO) + ' €', CUOTA: eur(CUOTA) + ' €', INT_MES: eur(INTERES1 / 12) + ' €', CAP_MES: eur(CAPITAL1 / 12) + ' €',
      CINCO: eur(0.05 * PRECIO) + ' €', GASTOS: eur(GASTOS) + ' €', ENTGAS: eur(ENTRADA + GASTOS) + ' €', RB: RECIBOS_B, SB: SUMAS_B
    }),
    escenas: ESCENAS, tres: TRES,
    voz: VOZ, cola: 0.8, corte2d: 'seco',
    texto: { es: TEXTO }
  })
};

module.exports = { pildoras };
