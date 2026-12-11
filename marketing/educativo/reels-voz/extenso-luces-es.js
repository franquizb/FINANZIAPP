// Formato extenso (30–42 s) · @finanziapp.es (España), en 3D (reels-voz/tres.js), serie «Hacemos la cuenta».
// es-luces-navidad-factura · «Cien luces LED en el árbol, toda la Navidad: 42 céntimos de luz. Si son de las antiguas, 3,54 €.»
// Guion, fuentes y comprobaciones: guiones/2026-12-es-luces-navidad-factura.md. Publicación prevista: lunes 14/12/2026 a mediodía.
// Voz: ElevenLabs (VOZ_ELEVEN, David Martin), sin tocar sus ajustes.
//
// Fuentes de cada dato (consultadas el 11-dic-2026):
// - Precio: Red Eléctrica, REData, «Precios mercado peninsular en tiempo real», serie «PVPC» (id 1001 de ESIOS: término de
//   energía del PVPC 2.0TD con peajes y cargos, sin impuestos), hora a hora del 1 al 30 de noviembre de 2026 (720 horas, todas
//   con +01:00; última actualización 29/11/2026 20:46). https://apidatos.ree.es/es/datos/mercados/precios-mercados-tiempo-real?start_date=2026-11-01T00:00&end_date=2026-11-30T23:59&time_trunc=hour
//   · media de las 180 horas de 18 a 24 h: 53.801,78 / 180 = 298,90 €/MWh (0,30 €/kWh sin impuestos);
//   · media de las 720 horas: 151.819,53 / 720 = 210,86 €/MWh (0,21 €/kWh). (Del 1 al 11 de diciembre: 306,76 y 241,76.)
// - Impuestos: impuesto especial sobre la electricidad del 5,11269632 % (Ley 38/1992, art. 99.1, BOE, texto consolidado
//   actualizado el 30/09/2026; la Agencia Tributaria confirma ese tipo para noviembre y diciembre de 2026 porque no se cumplió la
//   condición del IPC para la rebaja del RDL 25/2026: https://sede.agenciatributaria.gob.es/Sede/impuestos-especiales-medioambientales/impuesto-especial-sobre-electricidad/medidas-tributarias-combatir-crisis-energetica-electricidad.html,
//   página del 25/11/2026) e IVA general del 21 % (la rebaja al 10 % del RDL 25/2026 dependía de la misma condición del IPC
//   de la electricidad). Factor: 1,0511269632 × 1,21 = 1,2719. → 0,38 €/kWh de 18 a 24 h y 0,27 €/kWh de media del mes.
// - Potencia de una tira de 100 luces: U.S. Department of Energy, «Energy Savings Estimates of Light Emitting Diodes in Niche
//   Lighting Applications» (Navigant Consulting, octubre de 2008), tabla 2-10, «Miniature & Icicle Lights»: 42 W la tira
//   incandescente y 5,0 W la LED. https://www1.eere.energy.gov/buildings/publications/pdfs/ssl/nichefinalreport_october2008.pdf
//   Contraste en España: OCU, «Luces de Navidad: consumo y seguridad» (02/12/2022): una guirnalda de 100 bombillas
//   incandescentes «puede consumir hasta 48 Wh». No he encontrado una cifra del IDAE por tira: los vatios se presentan como
//   EJEMPLO (rótulo «Ejemplo») y la acción es mirar la etiqueta de las propias luces.
// - Uso del ejemplo: 6 h al día, de 18 a 24 h, del 1 de diciembre de 2026 al 6 de enero de 2027 (37 días).
// Sin marcas ni política (no se habla de quién decide el precio de la luz ni de rebajas de impuestos).
const { pildora3d } = require('./tres');
const { VOZ_ELEVEN } = require('./_comun');
const { cuadra } = require('../reels/_comun');

// ——— cuentas (guiones/2026-12-es-luces-navidad-factura.md, «Cuentas») ———
const R2 = (x) => Math.round(x * 100) / 100;
const PVPC_TARDE = 53801.78 / 180, PVPC_MES = 151819.53 / 720;   // €/MWh, sin impuestos (REData, noviembre de 2026)
const IEE = 0.0511269632, IVA = 0.21, IMP = (1 + IEE) * (1 + IVA);
const P_TARDE = PVPC_TARDE / 1000 * IMP, P_MES = PVPC_MES / 1000 * IMP;   // €/kWh con impuestos
const W_LED = 5, W_INC = 42;                                              // vatios por tira de 100 luces (DOE 2008, ejemplo)
const DIAS = (Date.UTC(2027, 0, 6) - Date.UTC(2026, 11, 1)) / 864e5 + 1, H_DIA = 6, HORAS = DIAS * H_DIA, HORAS24 = DIAS * 24;
const kwh = (w, h) => w * h / 1000, eur = (w, h, p) => kwh(w, h) * p;
cuadra('del 1-dic-2026 al 6-ene-2027, los dos incluidos', DIAS, 37);
cuadra('horas del ejemplo: 6 al día', HORAS, 222);
cuadra('horas día y noche', HORAS24, 888);
cuadra('PVPC de 18 a 24 h sin impuestos (nota: 0,30)', R2(PVPC_TARDE / 1000), 0.3);
cuadra('PVPC media del mes sin impuestos (texto: 0,21)', R2(PVPC_MES / 1000), 0.21);
cuadra('factor de impuestos (texto: 1,27)', R2(IMP), 1.27);
cuadra('«38 céntimos el kWh» de 18 a 24 h con impuestos', R2(P_TARDE), 0.38);
cuadra('media del mes con impuestos (texto: 0,27)', R2(P_MES), 0.27);
cuadra('LED: 1,11 kWh en toda la Navidad', R2(kwh(W_LED, HORAS)), 1.11);
cuadra('«42 céntimos» con LED', R2(eur(W_LED, HORAS, P_TARDE)), 0.42);
cuadra('antiguas: 9,32 kWh', R2(kwh(W_INC, HORAS)), 9.32);
cuadra('«3,54 €» con las antiguas', R2(eur(W_INC, HORAS, P_TARDE)), 3.54);
cuadra('con el precio redondeado (0,38) salen las mismas cifras', [R2(1.11 * 0.38), R2(9.324 * 0.38)].join('/'), '0.42/3.54');
cuadra('«más de ocho veces» (42 / 5)', W_INC / W_LED, 8.4);
cuadra('«una sola tira antigua gasta más que ocho LED juntas»', W_INC > 8 * W_LED, true);
cuadra('…pero no más que nueve', W_INC < 9 * W_LED, true);
cuadra('«día y noche, la antigua llega a 10 euros»', Math.round(eur(W_INC, HORAS24, P_MES)), 10);
cuadra('día y noche: 10,00 € con dos decimales', R2(eur(W_INC, HORAS24, P_MES)), 10);
cuadra('día y noche, la LED (texto: 1,19 €)', R2(eur(W_LED, HORAS24, P_MES)), 1.19);
cuadra('árbol de 3 tiras (texto): 1,27 € / 10,63 €', [R2(3 * eur(W_LED, HORAS, P_TARDE)), R2(3 * eur(W_INC, HORAS, P_TARDE))].join(' / '), '1.27 / 10.63');
cuadra('por día (texto): 1 céntimo con LED, 10 con las antiguas', [R2(eur(W_LED, 6, P_TARDE)), R2(eur(W_INC, 6, P_TARDE))].join('/'), '0.01/0.1');
cuadra('«si pone 5, son céntimos; si pone 42, son euros»', eur(W_LED, HORAS, P_TARDE) < 1 && eur(W_INC, HORAS, P_TARDE) >= 1, true);
// Lo que sale en pantalla además de las frases
const LARGO_LED = 0.3, LARGO_INC = R2(LARGO_LED * W_INC / W_LED), LARGO_DIA = R2(LARGO_INC * eur(W_INC, HORAS24, P_MES) / eur(W_INC, HORAS, P_TARDE));
cuadra('pantalla: el ticket de las antiguas mide 8,4 veces el de LED', R2(LARGO_INC / LARGO_LED), 8.4);
cuadra('pantalla: ticket de día y noche ≈ 2,8 veces el de las antiguas', R2(LARGO_DIA / LARGO_INC), 2.82);
cuadra('pantalla: columna LED = 8 × 5 W', 8 * W_LED, 40);
cuadra('pantalla: calendario 31 + 6 casillas, el 1-dic es martes y el 1-ene viernes', [31 + 6, new Date(Date.UTC(2026, 11, 1)).getUTCDay(), new Date(Date.UTC(2027, 0, 1)).getUTCDay()].join(), '37,2,5');

const TEXTO = `Cien luces LED en el árbol, encendidas toda la Navidad: 42 céntimos en la factura de la luz. 🎄

Lo que no cabía en el vídeo:
• La cuenta: una tira de 100 luces LED gasta unos 5 W y una de 100 bombillas incandescentes, unos 42 W. Seis horas al día del 1 de diciembre al 6 de enero son 222 horas: 1,11 kWh con LED y 9,32 kWh con las antiguas.
• El precio: 0,38 €/kWh es la media del PVPC (la tarifa regulada) de 18 a 24 h en noviembre de 2026, con IVA e impuesto eléctrico. Son de las horas más caras: la media de todas las horas fue de 0,27 €/kWh. Si tienes precio fijo, usa el de tu factura.
• Un árbol con tres tiras: 1,27 € con LED y 10,63 € con incandescentes. Encendida día y noche hasta Reyes, una tira antigua llega a 10 € y una LED, a 1,19 €.

Para hoy: mira los vatios en la etiqueta de cada tira (suele estar en el enchufe o en el transformador) y haz la cuenta: vatios × horas ÷ 1.000 × precio del kWh. Y ponles un temporizador de enchufe para que se apaguen solas a la hora de dormir.

¿Las tuyas son LED o de las de toda la vida? 👇

Contenido educativo, no es asesoramiento financiero.

Fuentes: Red Eléctrica (REData), PVPC 2.0TD hora a hora de noviembre de 2026; Agencia Tributaria, impuesto especial sobre la electricidad (5,11 %) en noviembre y diciembre de 2026, e IVA general del 21 %; Departamento de Energía de EE. UU., «Energy Savings Estimates of LED in Niche Lighting Applications» (2008), potencia media de una tira de 100 luces: 42 W incandescente y 5 W LED; OCU, «Luces de Navidad: consumo y seguridad» (2022). Potencias de ejemplo: las de tus luces, en su etiqueta. Cálculos propios, consultados el 11/12/2026.

#navidad #lucesdenavidad #facturadelaluz #ahorro #finanzaspersonales`;
cuadra('texto: ≤ 1.900 caracteres', [...TEXTO].length <= 1900, true);
cuadra('texto: 5 hashtags', (TEXTO.match(/#[\p{L}\p{N}_]+/gu) || []).length, 5);
cuadra('texto: aviso educativo', TEXTO.includes('Contenido educativo, no es asesoramiento financiero'), true);

// Guion cerrado (107 palabras dichas). No cambiar ni una coma después de generar la voz: cada cambio es una toma nueva.
const GUION = [
  [0, 'Cien luces {{LED|led}} en el árbol, toda la Navidad: §{pop}*42 céntimos* de luz.'],                                     // GANCHO
  [1, 'Si son de las antiguas, §{caja}*{{3,54 €|tres euros con cincuenta y cuatro}}*.'],                                       // GIRO DEL GANCHO
  [2, 'Son seis horas al día, §de seis a doce de la noche, §hasta Reyes, §{ding}con la luz al precio de noviembre.'],          // RESPUESTA
  [3, '¿Y por qué tanta diferencia? §Por los vatios: §la tira {{LED|led}} gasta *5*; §{ding}la antigua, *42*.'],               // PREGUNTA
  [4, 'Así que una sola tira antigua §gasta *más que ocho {{LED|led}} juntas*.'],                                               // DATO (último tercio)
  [5, 'Y si la dejas encendida día y noche, §{caja}la antigua llega a *10 euros*.'],                                            // DATO 2
  [6, 'Hoy, §mira los vatios en la etiqueta §y ponle *un temporizador*. §{pop}Si pone 5, son céntimos; §si pone 42, *son euros*.'] // ACCIÓN + CIERRE
];

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .14em; }
  .vin { background: radial-gradient(130% 80% at 50% 46%, transparent 52%, rgba(3,5,12,.62) 100%),
      linear-gradient(rgba(7,11,22,.92) 0%, rgba(7,11,22,.76) 13%, rgba(7,11,22,.6) 24.5%, rgba(7,11,22,.18) 29.5%, transparent 33%, transparent 74%, rgba(7,11,22,.82) 100%); }
  .rt { position: absolute; left: 50%; top: 1318px; padding: 10px 28px 14px; border-radius: 20px; background: rgba(9,14,27,.9); border: 3px solid #e2e8f0;
    color: #fff; font-size: 60px; line-height: 1.12; font-weight: 900; letter-spacing: -.015em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums;
    box-shadow: 0 10px 40px rgba(0,0,0,.45); text-align: center; }
  .rt.p { font-size: 50px; } .rt.p2 { font-size: 44px; } .rt.g { font-size: 76px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #f87171; } .rt.turq { border-color: #5eead4; }
  .rt .a { color: #f5b94a; } .rt .r { color: #f87171; } .rt .t { color: #5eead4; }
  .rt small { display: block; font: 700 26px/1.5 ${MONO}; letter-spacing: .08em; color: #cbd5e1; }
  .nota { position: absolute; left: 70px; top: 1442px; max-width: 840px; font: 600 22px/1.28 ${MONO}; color: #b6c2d4; background: rgba(7,11,22,.84);
    border-radius: 10px; padding: 4px 12px; opacity: 0; }
  .chip { position: absolute; top: 505px; background: rgba(9,14,27,.9); border: 3px solid #cbd5e1; border-radius: 20px; padding: 6px 22px 10px;
    font-variant-numeric: tabular-nums; white-space: nowrap; opacity: 0; }
  .chip small { display: block; font: 700 22px/1.35 ${MONO}; letter-spacing: .14em; color: #94a3b8; }
  .chip b { display: block; font-size: 60px; line-height: 1.02; font-weight: 900; color: #fff; letter-spacing: -.01em; }
  .chip.izq { left: 66px; } .chip.der { right: 66px; text-align: right; }
  .chip.roja { border-color: #f87171; } .chip.roja b { color: #f87171; } .chip.turq { border-color: #5eead4; } .chip.turq b { color: #5eead4; }
  .chip.amb { border-color: #f5b94a; } .chip.amb b { color: #f5b94a; }
`;

// Mundo 3D de este vídeo: árboles de Navidad con su tira de luces (LED frías o incandescentes cálidas, que se encienden en ola),
// impresora de tickets con el ticket de la luz (su largo es proporcional a lo que cuesta), calendario de 37 casillas,
// etiquetas de vatios, columnas de vatios, sol y luna, y el temporizador de enchufe. Todo se apaga al principio de cada
// fotograma (X3.apagar()).
const SCRIPT = `
const PI = Math.PI;
const suave = (x) => x * x * (3 - 2 * x);
function ver(n, s, a, b) { if (!n) return; let p = a < -0.5 ? 1 : rebote(tramo(s, a - 0.1, a + 0.25)); if (b != null) p *= 1 - tramo(s, b - 0.12, b); aparece3(n, p); }
const plano = (s, P) => { let j = 0; while (j + 1 < P.length && s >= P[j + 1][0]) j++; return P[j][1](s - P[j][0], s); };
const orb = (cx, cz, r, h, a0, va, ly, u) => [cx + r * Math.sin(a0 + va * u), h, cz + r * Math.cos(a0 + va * u), cx, ly, cz];
const dol = (A, B, dur, u) => A.map((v, j) => v + (B[j] - v) * Math.min(1.15, u / dur));
const euros = (v) => v.toFixed(2).replace('.', ',') + ' €';
const LARGO = ${JSON.stringify({ led: LARGO_LED, inc: LARGO_INC, dia: LARGO_DIA })};

const X3 = (() => {
  const W = W3, T = W.T, S = W.S, objs = [], sueltos = [], luces = [];
  const lienzo = (w, h, pintar) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); if (pintar) pintar(x, w, h);
    const tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding; tx.anisotropy = 4; return { c, x, tx }; };
  const haloTx = lienzo(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }).tx;
  const mat = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6, metalness: 0.05 }, o || {}));
  const basico = (tx, o) => new T.MeshBasicMaterial(Object.assign({ map: tx, toneMapped: false }, o || {}));
  const malla = (geo, m, x, y, z, padre) => { const o = new T.Mesh(geo, m); o.position.set(x || 0, y || 0, z || 0); o.castShadow = true; o.receiveShadow = true; padre.add(o); return o; };
  const grupo = () => { const g = new T.Group(); g.visible = false; S.add(g); objs.push(g); return g; };
  const pon = (g, o) => { g.visible = true; g.position.set(o.x || 0, o.y || 0, o.z || 0); g.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); const e = Math.max(0.001, o.esc == null ? 1 : o.esc); g.scale.set(e * (1 + (o.ap || 0) * 0.12), e * (1 - (o.ap || 0) * 0.2), e * (1 + (o.ap || 0) * 0.12)); };

  // ——— árboles (0 = el grande, 1–9 = pequeños): tres conos, tronco, maceta roja, estrella y su tira de luces en espiral ———
  const CONOS = [[0.78, 0.95, 0.62], [0.62, 0.85, 1.12], [0.44, 0.75, 1.58]];
  const radioEn = (y) => { let r = 0; CONOS.forEach(([R, h, yc]) => { const top = yc + h / 2; if (y >= top - h && y <= top) r = Math.max(r, R * (top - y) / h); }); return r; };
  const geoConos = CONOS.map(([r, h]) => new T.ConeGeometry(r, h, 10));
  const mVerde = mat(0x1d4a2b, { roughness: 0.9 }), mTronco = mat(0x5b3a22, { roughness: 0.9 }), mMaceta = mat(0xb91c1c, { roughness: 0.55 });
  const mEstrella = mat(0xfde68a, { emissive: 0xfde68a, emissiveIntensity: 0.7 });
  const geoB = new T.SphereGeometry(0.034, 8, 6);
  const mLed = new T.MeshBasicMaterial({ color: 0xd2fff8, toneMapped: false }), mInc = new T.MeshBasicMaterial({ color: 0xffb03b, toneMapped: false });
  const mOff = mat(0x334155, { roughness: 0.45 });
  const arboles = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => {
    const g = grupo(), n = k === 0 ? 60 : 22, vueltas = k === 0 ? 5 : 3.2, bombillas = [], halos = [];
    malla(new T.CylinderGeometry(0.1, 0.12, 0.42, 10), mTronco, 0, 0.21, 0, g);
    malla(new T.CylinderGeometry(0.24, 0.19, 0.3, 14), mMaceta, 0, 0.15, 0, g);
    geoConos.forEach((geo, j) => malla(geo, mVerde, 0, CONOS[j][2] + 0.2, 0, g));
    const est = malla(new T.OctahedronGeometry(0.12), mEstrella, 0, 2.27, 0, g);
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n, y = 0.3 + u * 1.55, a = u * vueltas * 2 * PI + k, r = radioEn(y) + 0.03;
      const b = new T.Mesh(geoB, mOff); b.position.set(r * Math.sin(a), y + 0.2, r * Math.cos(a)); g.add(b); bombillas.push(b);
      if (k === 0 ? i % 4 === 1 : i % 7 === 3) { const h = new T.Sprite(new T.SpriteMaterial({ map: haloTx, color: 0xffffff, blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
        h.position.copy(b.position); h.scale.setScalar(k === 0 ? 0.42 : 0.5); g.add(h); halos.push([h, i]); }
    }
    const luz = new T.PointLight(0xffffff, 0, k === 0 ? 5.5 : 3, 1.6); luz.position.set(0, 1.3, 0.7); g.add(luz); luces.push(luz);
    return { g, bombillas, halos, luz, est, n };
  });
  // o = { x, z, y, ry, rz, ap, esc, tipo: 'led' | 'inc', on: 0..1 (ola de abajo arriba), brillo (halo extra), est (estrella 0..1) }
  function arbol(k, o) {
    const A = arboles[k]; if (!A) return; pon(A.g, o);
    const inc = o.tipo === 'inc', on = o.on == null ? 1 : o.on, lit = Math.round(on * A.n * 1.08 - 0.04 * A.n);
    A.bombillas.forEach((b, i) => { const vivo = i < lit; b.material = vivo ? (inc ? mInc : mLed) : mOff; b.scale.set(inc ? 1.15 : 0.9, inc ? 1.55 : 0.9, inc ? 1.15 : 0.9); });
    const parp = (i) => 0.82 + 0.18 * Math.sin(i * 1.7 + (o.t || 0) * (inc ? 5 : 9));
    A.halos.forEach(([h, i]) => { const vivo = i < lit; h.material.opacity = vivo ? (inc ? 0.75 : 0.5) * parp(i) * (1 + (o.brillo || 0)) : 0; h.material.color.set(inc ? 0xffa53a : 0x9ff7ea); h.scale.setScalar((k === 0 ? 0.42 : 0.5) * (inc ? 1.5 : 1)); });
    A.luz.color.set(inc ? 0xffa34a : 0x7ff0e0); A.luz.intensity = (inc ? 3.4 : 2.0) * Math.min(1, on * 1.2) * (1 + 0.6 * (o.brillo || 0));
    A.est.visible = o.est !== 0;
  }

  // ——— impresora de tickets en su pedestal (frente a +Z) y el ticket de la luz que sale hacia arriba ———
  // El ticket es una cabeza (0,36 × 0,3 m: borde rasgado, cabecera e importe) y una cola de líneas impresas que crece.
  const TW = 0.36, CAB = 0.3, RANURA = 0.86;
  const pintarCabeza = (x, w, h, txt, color, linea) => {
    x.clearRect(0, 0, w, h);
    x.fillStyle = '#f8fafc'; x.beginPath(); x.moveTo(0, h); x.lineTo(0, 18); for (let i = 0; i <= 16; i++) x.lineTo(i * w / 16, i % 2 ? 0 : 18); x.lineTo(w, h); x.closePath(); x.fill();
    x.fillStyle = '#475569'; x.font = '700 34px DejaVu Sans Mono, monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('LUZ · NAVIDAD', w / 2, 70);
    x.fillStyle = color; x.font = '900 ' + (txt.length > 6 ? 118 : 132) + 'px Inter, sans-serif'; x.fillText(txt, w / 2, 190);
    x.fillStyle = '#334155'; x.font = '700 30px DejaVu Sans Mono, monospace'; x.fillText(linea, w / 2, 300);
    x.fillStyle = '#cbd5e1'; for (let i = 0; i < 24; i++) x.fillRect(30 + i * 18, 352, 10, 4);
  };
  const cabeza = (txt, color, linea) => lienzo(480, 400, (x, w, h) => pintarCabeza(x, w, h, txt, color, linea)).tx;
  const CABEZAS = { led: cabeza('0,42 €', '#0f766e', '100 LED · 5 W'), inc: cabeza('3,54 €', '#dc2626', '100 ANTIGUAS · 42 W') };
  const colaTx = lienzo(480, 400, (x, w, h) => { x.fillStyle = '#f1f5f9'; x.fillRect(0, 0, w, h); x.fillStyle = '#94a3b8';
    for (let j = 0; j < 5; j++) { const y = 30 + j * 80; x.fillRect(40, y, 150 + (j * 53) % 120, 12); x.fillRect(w - 150, y, 110, 12); } }).tx;
  colaTx.wrapS = colaTx.wrapT = T.RepeatWrapping;
  const impresoras = [0, 1].map(() => {
    const g = grupo();
    malla(new T.BoxGeometry(0.56, RANURA - 0.2, 0.44), mat(0x334155, { roughness: 0.6 }), 0, (RANURA - 0.2) / 2, 0, g);
    malla(new T.BoxGeometry(0.5, 0.2, 0.38), mat(0x1e293b, { roughness: 0.4 }), 0, RANURA - 0.1, 0, g);
    malla(new T.BoxGeometry(0.42, 0.02, 0.05), mat(0x020617), 0, RANURA + 0.005, 0.02, g);
    const piloto = malla(new T.SphereGeometry(0.02, 8, 6), new T.MeshBasicMaterial({ color: 0x22c55e, toneMapped: false }), 0.19, RANURA - 0.06, 0.195, g);
    const cab = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: CABEZAS.led, toneMapped: false, transparent: true, side: T.DoubleSide })); g.add(cab);
    const ctx = colaTx.clone(); ctx.needsUpdate = true;
    const cola = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: ctx, toneMapped: false, side: T.DoubleSide })); g.add(cola);
    const vivo = lienzo(480, 400);   // cabeza con un importe que corre (o.importe)
    return { g, cab, cola, ctx, piloto, vivo, claveVivo: '' };
  });
  // o = { x, z, ry, esc, tipo: 'led' | 'inc', L: metros de ticket fuera (la cabeza va arriba), sacude,
  //       importe + linea (opcional): la cabeza enseña ese importe en rojo y se redibuja solo cuando cambia }
  function impresora(k, o) {
    const I = impresoras[k]; pon(I.g, o);
    let tx = CABEZAS[o.tipo || 'led'];
    if (o.importe) { const clave = o.importe + '|' + o.linea; if (clave !== I.claveVivo) { pintarCabeza(I.vivo.x, 480, 400, o.importe, '#dc2626', o.linea || ''); I.vivo.tx.needsUpdate = true; I.claveVivo = clave; } tx = I.vivo.tx; }
    const L = Math.max(0, o.L || 0);
    if (I.cab.material.map !== tx) { I.cab.material.map = tx; I.cab.material.needsUpdate = true; }
    const vc = Math.min(L, CAB), z = 0.02;
    I.cab.visible = vc > 0.005;
    if (I.cab.visible) { I.cab.scale.set(TW, vc, 1); I.cab.position.set(0, RANURA + L - vc / 2, z); tx.repeat.set(1, vc / CAB); tx.offset.set(0, 1 - vc / CAB); }
    const lc = L - CAB; I.cola.visible = lc > 0.005;
    if (I.cola.visible) { I.cola.scale.set(TW, lc, 1); I.cola.position.set(0, RANURA + lc / 2, z); I.ctx.repeat.set(1, lc / CAB); I.ctx.offset.set(0, -L / CAB); }
    I.cab.rotation.x = I.cola.rotation.x = -0.04 * (o.sacude || 0);
    I.piloto.material.color.set((o.imprimiendo ? 0x22c55e : 0x166534));
  }

  // ——— bloques, tiras luminosas y halos sueltos (se reutilizan en cada fotograma) ———
  const geoU = new T.BoxGeometry(1, 1, 1), cajas = [], brillos = [];
  let nc = 0, nb = 0;
  function bloque(o) {
    if (nc >= cajas.length) { const m = new T.Mesh(geoU, mat(0xffffff, { transparent: true })); m.castShadow = true; m.receiveShadow = true; S.add(m); cajas.push(m); sueltos.push(m); }
    const m = cajas[nc++], mt = m.material, op = o.op == null ? 1 : o.op; m.visible = op > 0.01;
    mt.color.set(o.color || '#e2e8f0'); mt.emissive.set(o.color || '#e2e8f0').multiplyScalar(o.brillo == null ? 0.15 : o.brillo); mt.opacity = op; mt.depthWrite = op > 0.99;
    m.position.set(o.x, o.y, o.z); m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); m.scale.set(Math.max(0.001, o.w), Math.max(0.001, o.h), Math.max(0.001, o.d));
  }
  function brillo(o) {
    if (nb >= brillos.length) { const m = new T.Mesh(geoU, new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, toneMapped: false })); S.add(m); brillos.push(m); sueltos.push(m); }
    const m = brillos[nb++], op = o.op == null ? 1 : o.op; m.visible = op > 0.01; m.material.color.set(o.color || '#ffffff'); m.material.opacity = op; m.material.depthWrite = op > 0.99;
    m.position.set(o.x, o.y, o.z); m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); m.scale.set(Math.max(0.001, o.w), Math.max(0.001, o.h), Math.max(0.001, o.d));
  }
  const halos = Array.from({ length: 6 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: haloTx, color: 0xffffff, blending: T.AdditiveBlending, depthWrite: false, transparent: true })); s.visible = false; S.add(s); sueltos.push(s); return s; });
  let nh = 0;
  function halo(o) { if (nh >= halos.length) return; const s = halos[nh++]; s.visible = (o.op || 0) > 0.01; s.position.set(o.x, o.y, o.z); s.scale.setScalar(o.esc || 1); s.material.opacity = o.op || 0; s.material.color.set(o.color || '#ffffff'); }

  // ——— etiqueta de producto con los vatios (0,9 × 0,62 m, en su pie), borde de color ———
  const etiquetaTx = (arriba, grande, color) => lienzo(600, 420, (x, w, h) => { x.fillStyle = '#f8fafc'; x.beginPath(); x.roundRect(4, 4, w - 8, h - 8, 34); x.fill();
    x.strokeStyle = color; x.lineWidth = 22; x.beginPath(); x.roundRect(15, 15, w - 30, h - 30, 26); x.stroke();
    x.fillStyle = '#334155'; x.font = '800 50px Inter, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(arriba, w / 2, 96);
    x.fillStyle = color; x.font = '900 190px Inter, sans-serif'; x.fillText(grande, w / 2, 262); }).tx;
  const ETQ = { led: etiquetaTx('100 LED', '5 W', '#0d9488'), inc: etiquetaTx('100 ANTIGUAS', '42 W', '#dc2626') };
  const etqs = ['led', 'inc'].map(t => { const g = grupo(), lado = mat(0xe2e8f0);
    malla(new T.BoxGeometry(0.9, 0.62, 0.04), [lado, lado, lado, lado, basico(ETQ[t]), lado], 0, 0.62, 0, g);
    malla(new T.CylinderGeometry(0.025, 0.025, 0.32, 8), mat(0x94a3b8), 0, 0.16, 0, g);
    malla(new T.BoxGeometry(0.34, 0.04, 0.22), mat(0x475569), 0, 0.02, 0, g);
    return g; });
  function etiquetaW(t, o) { pon(etqs[t === 'led' ? 0 : 1], o); }

  // ——— sol y luna (para «día y noche»): giran en un arco detrás de la escena; devuelve cuánto es de día (0..1) ———
  const solM = new T.Mesh(new T.SphereGeometry(0.42, 20, 14), new T.MeshBasicMaterial({ color: 0xffd166, toneMapped: false })); solM.visible = false; S.add(solM); sueltos.push(solM);
  const lunaM = new T.Mesh(new T.SphereGeometry(0.3, 20, 14), new T.MeshBasicMaterial({ color: 0xe2e8f0, toneMapped: false })); lunaM.visible = false; S.add(lunaM); sueltos.push(lunaM);
  const solHalo = new T.Sprite(new T.SpriteMaterial({ map: haloTx, color: 0xffc35a, blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.6 })); solHalo.scale.setScalar(2.6); solHalo.visible = false; S.add(solHalo); sueltos.push(solHalo);
  function cielo(a, cx, cy, cz, r) {
    [[solM, 0], [lunaM, PI]].forEach(([m, d]) => { const b = a + d; m.visible = Math.sin(b) > -0.2; m.position.set(cx + r * Math.cos(b), cy + r * Math.sin(b) * 0.75, cz); });
    solHalo.visible = solM.visible; solHalo.position.copy(solM.position);
    return Math.max(0, Math.sin(a));
  }

  // ——— calendario: 37 casillas con su número, del martes 1-dic-2026 al miércoles 6-ene-2027 (semanas de lunes a domingo) ———
  const numTx = (n, on, ene) => lienzo(128, 128, (x, w, h) => { x.fillStyle = on ? (ene ? '#f5b94a' : '#2dd4bf') : '#1e293b'; x.fillRect(0, 0, w, h);
    x.fillStyle = on ? '#06121a' : '#7c8aa0'; x.font = '900 66px Inter, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(n), w / 2, h / 2 + 4); }).tx;
  const ladoCal = mat(0x334155, { roughness: 0.5 });
  const casillas = Array.from({ length: 37 }, (_, d) => { const n = d < 31 ? d + 1 : d - 30, ene = d >= 31;
    const on = basico(numTx(n, true, ene)), off = basico(numTx(n, false, ene));
    const m = new T.Mesh(geoU, [ladoCal, ladoCal, off, ladoCal, ladoCal, ladoCal]); m.castShadow = true; m.receiveShadow = true; m.visible = false; S.add(m); sueltos.push(m);
    return { m, on, off }; });
  const cabCal = new T.Mesh(new T.PlaneGeometry(2.1, 0.3), basico(lienzo(1050, 150, (x, w, h) => { x.fillStyle = '#94a3b8'; x.font = '800 64px Inter, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    'LMXJVSD'.split('').forEach((c, i) => x.fillText(c, (i + 0.5) * w / 7, h / 2)); }).tx, { transparent: true }));
  cabCal.rotation.x = -PI / 2; cabCal.visible = false; S.add(cabCal); sueltos.push(cabCal);
  // o = { x0, z0 (centro de la rejilla), paso, enc (0..37 casillas encendidas, admite decimales: la última sube) }
  function calendario(o) {
    const paso = o.paso || 0.3, x0 = (o.x0 || 0) - 3 * paso, z0 = (o.z0 || 0) - 2.5 * paso;
    casillas.forEach((c, d) => { const col = (d + 1) % 7, fila = Math.floor((d + 1) / 7), e = Math.max(0, Math.min(1, (o.enc || 0) - d));
      c.m.visible = true; c.m.material[2] = e > 0.5 ? c.on : c.off; const h = 0.05 + 0.09 * e;
      c.m.position.set(x0 + col * paso, h / 2, z0 + fila * paso); c.m.scale.set(paso * 0.86, h, paso * 0.86); });
    cabCal.visible = true; cabCal.position.set(o.x0 || 0, 0.01, z0 - 0.7 * paso); cabCal.scale.setScalar(paso / 0.3);
  }

  // ——— temporizador de enchufe: caja blanca, rueda de 24 h con el tramo de 18 a 24 en turquesa, clavija y cable ———
  const ruedaTx = lienzo(512, 512, (x, w, h) => { const c = w / 2; x.fillStyle = '#f8fafc'; x.beginPath(); x.arc(c, c, 250, 0, 2 * PI); x.fill();
    for (let i = 0; i < 48; i++) { const a0 = (i / 48) * 2 * PI - PI / 2, a1 = ((i + 0.82) / 48) * 2 * PI - PI / 2, on = i >= 36;
      x.fillStyle = on ? '#14b8a6' : '#cbd5e1'; x.beginPath(); x.arc(c, c, 246, a0, a1); x.arc(c, c, 196, a1, a0, true); x.closePath(); x.fill(); }
    x.fillStyle = '#0f172a'; x.font = '800 44px Inter, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    [0, 6, 12, 18].forEach((hh) => { const a = hh / 24 * 2 * PI - PI / 2; x.fillText(String(hh), c + 150 * Math.cos(a), c + 150 * Math.sin(a)); });
    x.fillStyle = '#0f766e'; x.font = '900 40px Inter, sans-serif'; x.fillText('18–24', c, c + 20); }).tx;
  const temG = grupo();
  malla(new T.BoxGeometry(0.42, 0.42, 0.2), mat(0xf1f5f9, { roughness: 0.4 }), 0, 0, 0, temG);
  const rueda = new T.Mesh(new T.CylinderGeometry(0.17, 0.17, 0.03, 40), [mat(0xe2e8f0), basico(ruedaTx), mat(0xe2e8f0)]); rueda.rotation.x = PI / 2; rueda.position.z = 0.115; temG.add(rueda);
  const flecha = malla(new T.BoxGeometry(0.02, 0.07, 0.02), new T.MeshBasicMaterial({ color: 0xef4444, toneMapped: false }), 0, 0.2, 0.13, temG);
  const pilotoT = malla(new T.SphereGeometry(0.022, 8, 6), new T.MeshBasicMaterial({ color: 0x22c55e, toneMapped: false }), 0.16, -0.17, 0.105, temG);
  [-0.05, 0.05].forEach(x => malla(new T.CylinderGeometry(0.012, 0.012, 0.12, 8), mat(0x94a3b8, { metalness: 0.6 }), x, 0, -0.16, temG).rotation.x = PI / 2);
  // o = { x, y, z, ry, esc, hora (0..24, la rueda gira para dejarla arriba), on (piloto) }
  // Sin girar, la tapa del cilindro deja arriba las 18 h (la textura entra girada 90°); al subir la hora, la rueda gira y la deja bajo la flecha.
  function temporizador(o) { pon(temG, o); rueda.rotation.y = (((o.hora == null ? 18 : o.hora) - 18) / 24) * 2 * PI; pilotoT.material.color.set(o.on === false ? 0x475569 : 0x22c55e); }

  // Luz del mundo (ambiente y sol de tres.js): f < 1 la baja para que las luces del árbol destaquen; se repone en cada fotograma.
  const LUZ_MUNDO = S.children.filter(o => o.isHemisphereLight || o.isDirectionalLight).map(l => [l, l.intensity]);
  function ambiente(f) { LUZ_MUNDO.forEach(([l, i0]) => { l.intensity = i0 * f; }); }

  function apagar() { objs.forEach(g => { g.visible = false; }); sueltos.forEach(m => { m.visible = false; }); luces.forEach(l => { l.intensity = 0; }); nc = 0; nb = 0; nh = 0; ambiente(0.62); }
  return { arbol, impresora, bloque, brillo, halo, etiquetaW, cielo, calendario, temporizador, ambiente, apagar, radioEn };
})();
W3.X = X3;

// Algo que cae y aterriza en T0: altura, inclinación y aplastamiento (null antes de aparecer).
function caida(T0, s, alto, dur) {
  dur = dur || 0.42; if (s < T0 - dur) return null;
  if (s < T0) { const u = (s - T0 + dur) / dur; return { y: (alto || 3) * (1 - u * u), rz: 0.3 * (1 - u), ap: -0.12 * u }; }
  const d = s - T0; return { y: 0.06 * Math.exp(-d * 9) * Math.abs(Math.sin(d * 22)), rz: 0, ap: 0.7 * Math.exp(-d * 11) * Math.cos(d * 22) };
}
`;

const nota = (txt, top) => `<div class="nota"${top ? ` style="top:${top}px"` : ''}>${txt}</div>`;
const rt = (cls, html, top) => `<div class="rt ${cls}" data-t="translateX(-50%)"${top ? ` style="top:${top}px"` : ''}>${html}</div>`;
const ESCENAS = [
  // 0 · Gancho: el árbol ya se está encendiendo (luces LED frías, en ola) y la impresora saca un ticket corto «0,42 €».
  { html: () => `${rt('turq', 'TODA LA NAVIDAD: <span class="t">0,42 €</span>')}
      ${nota('Ejemplo: 1 tira de 100 LED (5 W), 6 h al día del 1-dic al 6-ene, a 0,38 €/kWh')}`,
    anim: function (s, e, el) { ver(el.querySelector('.rt'), s, -1); el.querySelector('.nota').style.opacity = tramo(s, 0.9, 1.3); } },
  // 1 · Las antiguas: el mismo árbol con bombillas cálidas; su ticket sale 8,4 veces más largo, al lado del de LED.
  { html: () => `<div class="chip izq turq"><small>LED</small><b>0,42 €</b></div><div class="chip der roja"><small>ANTIGUAS</small><b class="c">0,00 €</b></div>
      ${rt('roja', 'ANTIGUAS: <span class="r">3,54 €</span>')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.4, ch = el.querySelectorAll('.chip');
      const p = tramo(s, 0.1, m0 - 0.05); ch[1].querySelector('.c').textContent = euros(3.54 * suave(p));
      ver(ch[0], s, 0.05); ver(ch[1], s, 0.1); ver(el.querySelector('.rt'), s, m0 + 0.02); } },
  // 2 · Las condiciones: 37 casillas de calendario que se encienden (1-dic → 6-ene), 18:00 → 24:00 y el precio.
  { html: () => `<div class="chip izq amb"><small>CADA DÍA</small><b>18 → 24 h</b></div><div class="chip der amb"><small>PRECIO (NOV.)</small><b>0,38 €/kWh</b></div>
      ${rt('amb', '1 DIC → 6 ENE: <span class="a">37 DÍAS</span>')}${rt('amb p', '<span class="a">222 HORAS</span> A 0,38 €/kWh')}
      ${nota('PVPC (Red Eléctrica), media de 18 a 24 h en noviembre de 2026: 0,30 €/kWh; con IVA e impuesto eléctrico, 0,38 €/kWh')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, mk = (j, d) => (M[j] != null ? M[j] : d), ch = el.querySelectorAll('.chip'), r = el.querySelectorAll('.rt');
      ver(ch[0], s, mk(0, 0.8)); ver(ch[1], s, mk(2, 3.2)); ver(r[0], s, mk(1, 2.2) + 0.05, mk(2, 3.2)); ver(r[1], s, mk(2, 3.2) + 0.05); ver(el.querySelector('.nota'), s, mk(2, 3.2) + 0.2); } },
  // 3 · Por los vatios: dos etiquetas de producto, «5 W» (turquesa) y «42 W» (roja).
  { html: () => `${rt('turq', 'LED: <span class="t">5 W</span>')}${rt('roja', 'ANTIGUA: <span class="r">42 W</span>')}
      ${nota('Ejemplo: potencia media de una tira de 100 luces (Departamento de Energía de EE. UU., 2008). La de las tuyas está en su etiqueta.')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, mk = (j, d) => (M[j] != null ? M[j] : d), r = el.querySelectorAll('.rt');
      ver(r[0], s, mk(1, 2.4) + 0.05, mk(2, 3.4)); ver(r[1], s, mk(2, 3.4) + 0.05); ver(el.querySelector('.nota'), s, mk(0, 1.4)); } },
  // 4 · El dato: ocho árboles con LED y una columna de 8 × 5 W = 40 W frente a un árbol antiguo y su columna de 42 W.
  { html: () => `<div class="chip izq turq"><small>8 TIRAS LED</small><b class="c">0 W</b></div><div class="chip der roja"><small>1 ANTIGUA</small><b>42 W</b></div>
      ${rt('roja p', '<span class="r">1 ANTIGUA</span> &gt; <span class="t">8 LED</span>')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.2, ch = el.querySelectorAll('.chip');
      const n = Math.max(0, Math.min(8, Math.floor((s - 0.25) / ((m0 + 0.55 - 0.25) / 8)) + 1)); ch[0].querySelector('.c').textContent = 5 * n + ' W';
      ver(ch[0], s, 0.1); ver(ch[1], s, 0.15); ver(el.querySelector('.rt'), s, m0 + 0.1); } },
  // 5 · Día y noche: sale el sol y la luna; el ticket de la antigua sigue saliendo de 3,54 € a 10 €.
  { html: () => `<div class="chip izq roja"><small>DÍA Y NOCHE</small><b>24 h × 37</b></div><div class="chip der roja"><small>ANTIGUA</small><b class="c">3,54 €</b></div>
      ${rt('roja', 'DÍA Y NOCHE: <span class="r">10 €</span>')}
      ${nota('888 h a 0,27 €/kWh: media de todas las horas del PVPC en noviembre de 2026, con impuestos. Con LED: 1,19 €.')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.6, ch = el.querySelectorAll('.chip');
      ch[1].querySelector('.c').textContent = euros(3.54 + (10 - 3.54) * suave(tramo(s, 0.25, m0 + 0.35)));   // al ritmo del ticket (escena 5 de TRES)
      ver(ch[0], s, 0.1); ver(ch[1], s, 0.15); ver(el.querySelector('.rt'), s, m0 + 0.05); ver(el.querySelector('.nota'), s, m0 + 0.3); } },
  // 6 · Acción y cierre: la etiqueta «5 W», el temporizador gira hasta las 24 h y apaga el árbol; «5 W: céntimos · 42 W: euros».
  { html: () => `${rt('amb', 'MIRA LOS <span class="a">VATIOS</span>')}${rt('turq', 'PON UN <span class="t">TEMPORIZADOR</span>')}
      ${rt('turq p', '<span class="t">5 W</span>: CÉNTIMOS · <span class="r">42 W</span>: EUROS')}${rt('turq', 'TODA LA NAVIDAD: <span class="t">0,42 €</span>')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, mk = (j, d) => (M[j] != null ? M[j] : d), r = el.querySelectorAll('.rt'), cola = (e.fin - e.ini) - 0.75;
      ver(r[0], s, mk(0, 0.3) + 0.05, mk(1, 1.6)); ver(r[1], s, mk(1, 1.6) + 0.05, mk(2, 3.0)); ver(r[2], s, mk(2, 3.0) + 0.05, cola);
      r[3].style.opacity = s >= cola ? 1 : 0; r[3].style.transform = 'translateX(-50%)'; } }
];

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar();
  const D = e.fin - e.ini, M = e.seg.flatMap(g => g.marcas);
  const mk = (j, def) => (M[j] != null ? M[j] : def);
  const q = (a, d) => sale(tramo(s, a, a + (d || 0.45)));
  const bote = (a, d) => rebote(tramo(s, a, a + (d || 0.35)));
  const TQ = '#5eead4', ROJ = '#f87171', AMB = '#f5b94a';
  const cam = (C, sh) => { sh = sh || 0; W.camara(C[0] + sh * Math.sin(t * 83), C[1] + sh * Math.cos(t * 71), C[2], C[3], C[4], C[5]); };
  W.cam.up.set(0, 1, 0);
  let directo = () => ({ x: -60, z: -60, esc: 0 });
  // El gancho (también la cola del final, para que el vídeo enlace consigo mismo).
  // El árbol detrás y la impresora delante (más cerca de la cámara, para que el importe del ticket se lea).
  const gancho = (s, m0) => {
    const on = tramo(s, -0.25, 0.42);                                 // en el fotograma 0 ya hay luces encendidas
    X.arbol(0, { x: -0.35, z: -0.7, tipo: 'led', on, t: s, brillo: 0.6 * Math.exp(-Math.max(0, s - m0) * 4) * (s > m0 ? 1 : 0) });
    const L = LARGO.led * suave(tramo(s, -0.08, 0.45));               // en el fotograma 0 el ticket ya asoma
    X.impresora(0, { x: 0.45, z: 1.25, ry: -0.2, tipo: 'led', L, imprimiendo: s < 0.55, sacude: Math.exp(-Math.max(0, s - 0.5) * 8) * (s > 0.5 ? 1 : 0) });
    if (s > 0.45 && s < 0.9) X.halo({ x: 0.45, y: 1.0, z: 1.3, esc: 1.5, op: 0.7 * Math.sin(PI * tramo(s, 0.45, 0.9)), color: TQ });
    if (s > m0 && s < m0 + 0.45) X.halo({ x: 0.45, y: 1.02, z: 1.3, esc: 1.8, op: 0.8 * Math.sin(PI * tramo(s, m0, m0 + 0.45)), color: TQ });
    if (s > 1.55 && s < 2.15) X.halo({ x: -0.35, y: 2.27, z: -0.7, esc: 1.5, op: 0.85 * Math.sin(PI * tramo(s, 1.55, 2.15)), color: '#fde68a' });   // «toda la Navidad»: destello en la estrella
    const golpe = Math.exp(-Math.max(0, s - 0.5) * 9) * (s > 0.5 ? 1 : 0);
    cam(plano(s, [
      [0, (u) => dol([1.05, 1.45, 4.2, 0.1, 1.25, 0.1], [0.8, 1.38, 3.75, 0.12, 1.22, 0.2], 1.4, u)],         // ya encendiéndose: empuje
      [1.45, (u) => dol([1.2, 0.72, 2.65, -0.15, 1.5, -0.6], [0.9, 0.8, 2.5, -0.2, 1.55, -0.6], 1.1, u)],     // contrapicado: el ticket delante, el árbol detrás
      [Math.max(2.5, m0 - 0.15), (u) => dol([1.0, 1.25, 3.05, 0.4, 1.02, 1.25], [0.85, 1.2, 2.75, 0.4, 1.02, 1.25], 1.6, u)]   // el importe
    ]), 0.03 * golpe);
  };
  if (k === 0) gancho(s, mk(0, 2.6));
  else if (k === 6 && s > D - 0.75) gancho(s - D, 9);   // cola: el árbol se vuelve a encender como en el fotograma 0 (bucle)
  else if (k === 1) {
    // ——— las antiguas: el árbol con bombillas cálidas; dos tickets: LED corto y el de las antiguas, que sube y sube ———
    const m0 = mk(0, 1.4);
    X.arbol(0, { x: -0.6, z: -0.3, tipo: 'inc', on: tramo(s, -0.2, 0.25), t: s, brillo: 0.5 * Math.exp(-Math.max(0, s - m0) * 4) * (s > m0 ? 1 : 0) });
    X.impresora(0, { x: 0.35, z: 0.75, ry: -0.2, tipo: 'led', L: LARGO.led });
    const L = LARGO.inc * suave(tramo(s, 0.05, m0 + 0.05));
    X.impresora(1, { x: 1.05, z: 0.55, ry: -0.3, tipo: 'inc', L, imprimiendo: s < m0, sacude: s > m0 ? Math.exp(-(s - m0) * 8) : 0 });
    if (s > m0 && s < m0 + 0.5) X.halo({ x: 1.05, y: 0.86 + L - 0.15, z: 0.6, esc: 2.2, op: 0.75 * Math.sin(PI * tramo(s, m0, m0 + 0.5)), color: ROJ });
    const top = 0.86 + L;
    cam(plano(s, [
      [0, (u) => dol([2.6, 1.3, 3.2, 0.5, 1.1 + 0.5 * u, 0.4], [2.4, 1.6, 3.4, 0.5, 1.1 + 0.6 * u, 0.4], 1.2, u)],
      [Math.max(0.9, m0 - 0.6), (u) => { const ly = Math.min(top - 0.2, 2.6); return [2.9 - 0.2 * u, ly + 0.2, 4.4 + 0.3 * u, 0.55, ly - 0.25, 0.4]; }],
      [m0 + 0.2, (u) => orb(0.4, 0.3, 5.0, 2.2 + 0.2 * u, 0.5, -0.25, 1.75, u)]
    ]), s > m0 ? 0.04 * Math.exp(-(s - m0) * 6) : 0);
  } else if (k === 2) {
    // ——— calendario: 37 casillas (dic. en turquesa, ene. en ámbar) que se encienden; el árbol LED detrás ———
    // Del 1-dic-2026 (martes) al 6-ene-2027 los días van seguidos: con la semana empezando en lunes, el día d (0…36) cae en la
    // columna (d + 1) % 7 y la fila floor((d + 1) / 7); el 1-ene (d = 31) es viernes y el 6-ene (d = 36), miércoles.
    const m1 = mk(1, 2.2), m2 = mk(2, 3.4);
    X.arbol(0, { x: 0, z: -1.75, tipo: 'led', on: 1, t: s, brillo: s > m2 ? 0.5 * Math.exp(-(s - m2) * 4) : 0 });
    X.calendario({ x0: 0, z0: 0.15, paso: 0.3, enc: 37 * suave(tramo(s, 0.1, Math.max(0.8, m1 - 0.1))) });
    if (s > m2 && s < m2 + 0.45) X.halo({ x: 0, y: 1.3, z: -1.75, esc: 4, op: 0.6 * Math.sin(PI * tramo(s, m2, m2 + 0.45)), color: TQ });
    cam(plano(s, [
      [0, (u) => dol([0.15, 4.3, 3.15, 0, 0.0, 0.2], [0.05, 4.4, 2.95, 0, 0.0, 0.15], 2.2, u)],            // picado: el calendario entero
      [Math.max(1.6, m1), (u) => orb(0, 0.0, 3.9, 2.5 - 0.3 * u, -0.3, 0.28, 0.4, u)],                     // órbita: calendario y árbol
      [Math.max(3.0, m2 - 0.1), (u) => dol([1.2, 1.55, 3.3, 0, 1.0, -0.8], [0.95, 1.65, 2.95, 0, 1.05, -0.9], 1.6, u)]
    ]));
  } else if (k === 3) {
    // ——— vatios: etiqueta «5 W» junto al árbol LED y «42 W» junto al antiguo; en el ding, la de 42 W salta ———
    const m1 = mk(1, 2.4), m2 = mk(2, 3.4);
    X.arbol(1, { x: -0.75, z: -1.0, esc: 0.72, tipo: 'led', on: 1, t: s });
    X.arbol(2, { x: 0.75, z: -1.0, esc: 0.72, tipo: 'inc', on: 1, t: s });
    const b2 = s > m2 ? Math.exp(-(s - m2) * 6) * Math.sin((s - m2) * 18) : 0;
    X.etiquetaW('led', { x: -0.55, z: 0.3, ry: 0.12, rz: 0.04 * Math.sin(s * 2.2), esc: 0.8 + 0.12 * (s > m1 ? Math.exp(-(s - m1) * 7) : 0) });
    X.etiquetaW('inc', { x: 0.55, z: 0.3, ry: -0.12, rz: 0.04 * Math.sin(s * 2.0 + 1) + 0.12 * b2, esc: 0.8 + (s > m2 ? 0.15 * Math.exp(-(s - m2) * 5) : 0) });
    if (s > m2 && s < m2 + 0.5) X.halo({ x: 0.55, y: 0.55, z: 0.45, esc: 2.2, op: 0.7 * Math.sin(PI * tramo(s, m2, m2 + 0.5)), color: ROJ });
    cam(plano(s, [
      [0, (u) => orb(0, -0.1, 4.3, 1.35, -0.12, 0.22, 0.75, u)],                                                                    // las dos etiquetas
      [Math.max(1.4, m1 - 0.15), (u) => dol([-1.0, 0.95, 2.1, -0.5, 0.55, 0.3], [-0.85, 0.92, 1.9, -0.5, 0.55, 0.3], 1.2, u)],   // «5 W»
      [m2 - 0.12, (u) => dol([1.05, 0.98, 2.0, 0.55, 0.56, 0.3], [0.9, 0.95, 1.75, 0.55, 0.57, 0.3], 1.6, u)]                    // «42 W»
    ]), s > m2 ? 0.03 * Math.exp(-(s - m2) * 7) : 0);
  } else if (k === 4) {
    // ——— 8 árboles LED pequeños que caen uno a uno y apilan 8 bloques de 5 W; enfrente, un árbol antiguo y su columna de 42 W ———
    // Los ocho árboles LED caen en abanico detrás de su columna (cada uno suma un bloque de 5 W); el antiguo, detrás de la roja.
    const m0 = mk(0, 1.2), paso = (m0 + 0.55 - 0.25) / 8, ALT = 0.036;   // 0,036 m por vatio
    const SITIO = [[-1.55, -1.5], [-1.1, -1.25], [-0.65, -1.5], [-0.2, -1.25], [-1.75, -0.85], [-1.3, -0.6], [-0.85, -0.85], [-0.4, -0.6]];
    for (let i = 0; i < 8; i++) {
      const t0 = 0.25 + paso * i, c = caida(t0, s, 2.6, 0.32); if (!c) continue;
      X.arbol(1 + i, { x: SITIO[i][0], z: SITIO[i][1], y: c.y, rz: c.rz, ap: c.ap, esc: 0.4, tipo: 'led', on: 1, t: s + i, est: 0 });
      const lleg = q(t0 + 0.05, 0.25);
      X.bloque({ x: -0.42, y: ALT * 5 * (i + 0.5), z: 0.35, w: 0.5, h: ALT * 5 * 0.92 * lleg, d: 0.5, color: '#2dd4bf', brillo: 0.35 });
    }
    X.arbol(9, { x: 1.25, z: -0.55, esc: 0.62, tipo: 'inc', on: 1, t: s, brillo: s > m0 ? 0.6 * Math.exp(-(s - m0) * 4) : 0 });
    const hR = ALT * 42 * q(0.1, 0.5);
    X.bloque({ x: 0.42, y: hR / 2, z: 0.35, w: 0.5, h: hR, d: 0.5, color: '#ef4444', brillo: 0.35 });
    X.brillo({ x: 0, y: ALT * 42 + 0.008, z: 0.62, w: 1.5, h: 0.014, d: 0.014, color: '#f87171', op: q(m0, 0.3) });   // la marca de 42 W
    if (s > m0 && s < m0 + 0.5) X.halo({ x: 0.42, y: ALT * 42, z: 0.45, esc: 2.0, op: 0.7 * Math.sin(PI * tramo(s, m0, m0 + 0.5)), color: ROJ });
    cam(plano(s, [
      [0, (u) => dol([-0.3, 1.6, 4.9, 0.1, 0.85, -0.4], [-0.15, 1.65, 4.65, 0.12, 0.85, -0.4], 1.2, u)],       // caen los árboles LED
      [Math.max(0.9, m0 - 0.4), (u) => orb(0.0, 0.35, 4.4, 1.4 + 0.2 * u, 0.12, -0.24, 0.9, u)],              // las dos columnas
      [m0 + 0.6, (u) => dol([0.15, 1.75, 3.95, 0.0, 1.2, 0.3], [0.1, 1.8, 3.7, 0.0, 1.25, 0.3], 1.6, u)]       // la marca de 42 W
    ]), s > m0 ? 0.03 * Math.exp(-(s - m0) * 7) : 0);
  } else if (k === 5) {
    // ——— día y noche: sol y luna giran detrás del árbol antiguo; su ticket sigue saliendo hasta 10 € ———
    // El importe de la cabeza corre a la vez que el contador de arriba (de 3,54 a 10 €); día y noche: la luz del mundo sube y baja.
    const m0 = mk(0, 1.6), p = suave(tramo(s, 0.25, m0 + 0.35));
    const dia = X.cielo(0.5 + s * 3.4, -0.4, 0.6, -2.4, 2.5);
    X.ambiente(0.32 + 0.75 * dia);
    X.arbol(0, { x: -0.6, z: -0.4, tipo: 'inc', on: 1, t: s, brillo: s > m0 ? 0.5 * Math.exp(-(s - m0) * 4) : 0 });
    const L = LARGO.inc + (LARGO.dia - LARGO.inc) * p;
    X.impresora(1, { x: 0.75, z: 0.6, ry: -0.3, importe: euros(3.54 + (10 - 3.54) * p), linea: 'DÍA Y NOCHE · 42 W', L, imprimiendo: s < m0 + 0.35, sacude: s > m0 + 0.35 ? Math.exp(-(s - m0 - 0.35) * 8) : 0 });
    const top = 0.86 + L;   // la cabeza del ticket (con el importe) va arriba del todo
    if (s > m0 && s < m0 + 0.5) X.halo({ x: 0.75, y: top - 0.15, z: 0.65, esc: 2.4, op: 0.75 * Math.sin(PI * tramo(s, m0, m0 + 0.5)), color: ROJ });
    cam(plano(s, [
      [0, (u) => dol([2.5, 1.45, 5.0, 0.0, 1.35, -0.6], [2.3, 1.55, 5.1, 0.0, 1.45, -0.6], 1.4, u)],                    // árbol, sol y luna
      [Math.max(0.7, m0 - 0.8), (u) => [2.2, top + 0.15, 3.4, 0.7, top - 0.45, 0.55]],                                   // grúa: sigue la cabeza del ticket
      [m0 + 0.45, (u) => [2.0 + 0.25 * u, top + 0.1 + 0.15 * u, 2.6 + 0.3 * u, 0.72, top - 0.45, 0.55]]                  // el importe final, de cerca
    ]), s > m0 ? 0.04 * Math.exp(-(s - m0) * 6) : 0);
  } else if (k === 6) {
    // ——— acción: la etiqueta «5 W», el temporizador gira de 18 a 24 h; en el pop, clic: el árbol se apaga ———
    const m1 = mk(1, 1.6), m2 = mk(2, 3.0), hora = 18 + 6 * suave(tramo(s, m1 - 0.2, m2)), apag = s > m2;
    X.arbol(0, { x: -0.55, z: -0.9, tipo: 'led', on: apag ? 1 - tramo(s, m2, m2 + 0.25) : 1, t: s });
    X.etiquetaW('led', { x: 0.85, z: -0.35, ry: -0.35, esc: 0.8 });
    X.temporizador({ x: 0.3, y: 0.42, z: 0.55, ry: -0.18, esc: 1.25, hora, on: !apag });
    X.bloque({ x: 0.3, y: 0.15, z: 0.5, w: 0.5, h: 0.3, d: 0.3, color: '#334155', brillo: 0.05 });       // la regleta donde va enchufado
    X.brillo({ x: -0.15, y: 0.02, z: -0.1, w: 1.0, h: 0.015, d: 0.02, ry: 0.75, color: '#94a3b8', op: 0.9 });   // cable del árbol a la regleta
    if (s > m2 && s < m2 + 0.45) X.halo({ x: 0.3, y: 0.45, z: 0.75, esc: 1.6, op: 0.7 * Math.sin(PI * tramo(s, m2, m2 + 0.45)), color: TQ });
    cam(plano(s, [
      [0, (u) => dol([1.9, 1.15, 2.5, 0.8, 0.62, -0.3], [1.7, 1.1, 2.2, 0.8, 0.62, -0.3], 1.2, u)],        // la etiqueta «5 W»
      [Math.max(0.9, m1 - 0.15), (u) => dol([0.75, 0.62, 1.75, 0.3, 0.45, 0.55], [0.62, 0.58, 1.55, 0.3, 0.45, 0.55], 1.6, u)],   // la rueda del temporizador
      [m2 - 0.05, (u) => orb(-0.1, -0.1, 3.7 + 0.3 * u, 1.55, 0.35, 0.2, 0.95, u)]                          // clic: se apaga el árbol
    ]));
  }
  W.multitud(t, { directo });
};

const pildoras = {
  'es-luces-navidad-factura': pildora3d({
    slug: 'es-luces-navidad-factura', cuenta: 'es',
    T: { es: { titulo: 'Cien luces LED en el árbol, toda la Navidad: 42 céntimos de luz', guion: GUION } },
    voz: VOZ_ELEVEN,
    sub: { max: 4, largo: 20, sinSuelta: true },
    fijo: () => `<div class="hud i fmt">HACEMOS LA CUENTA</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>`,
    cssExtra: CSS, scriptExtra: SCRIPT,
    escenas: ESCENAS, tres: TRES,
    cola: 0.8, corte2d: 'seco',
    texto: { es: TEXTO }
  })
};

module.exports = { pildoras };
