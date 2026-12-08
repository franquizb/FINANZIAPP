// Formato extenso (≈40 s) · @finanziapp.es (España), en 3D (reels-voz/tres.js), serie «Hacemos la cuenta».
// es-participacion-loteria · «Pagas 5 euros por una participación de la lotería de Navidad. Pero solo juegas 4.»
// Continuación de es-loteria-navidad (extenso-loteria-es.js: «un décimo de 20 € vale 14 de media»).
// Guion, fuentes, cuentas, texto y portada: guiones/2026-12-es-participacion-loteria.md. Validez: hasta el sorteo del 22/12/2026.
//
// Fuentes de cada dato (consultadas el 8-dic-2026):
// - Orden de 21 de octubre de 1969 (Ministerio de Hacienda), «normas para el fraccionamiento con sobreprecio de billetes de la
//   Lotería Nacional», BOE n.º 254, 23/10/1969, pp. 16544–16545 (PDF del BOE leído entero). Apdo. 2.º: el sobreprecio de las
//   participaciones «en ningún caso podrá ser superior al 20 por 100 del valor de las mismas»; apdo. 3.º: lo autoriza el Servicio
//   Nacional de Loterías (hoy SELAE) a «Entidades o Asociaciones» que lo piden; apdo. 4.º: billetes depositados en un banco,
//   participaciones con matriz, sello de la entidad y numeración correlativa; apdo. 6.º: el Estado no responde de esas
//   participaciones. Desarrolla el art. 274 de la Instrucción General de Loterías (Decreto 2429/1966: «recargo no superior al
//   20 por 100 del importe de las mismas»). Los dos últimos párrafos de un artículo se cambiaron por la Orden de 2/10/1984 (BOE 11/10/1984),
//   que no he podido leer. https://boe.es/boe/dias/1969/10/23/pdfs/A16543-16544.pdf y …/A16545-16545.pdf
// - OCU, «Lotería: comprar y compartir sin problemas», 04/12/2026: lo jugado y el recargo o donativo «deben aparecer diferenciados
//   en la participación» porque «solo la cantidad jugada da derecho al premio»; emisor (nombre, sello o firma), numeración y fecha
//   del sorteo; el premio se cobra a través de quien la emitió; guardar el original. https://www.ocu.org/consumo-familia/derechos-consumidor/consejos/compartir-loteria-navidad
// - Comunidad de Madrid (Consumo), «Lotería de Navidad: todo lo que hay que saber» (act. 03/11/2026): el precio pagado y el jugado
//   pueden ser distintos; el donativo debe figurar en el documento; no se puede reclamar a la administración de loterías; conservar
//   el documento. https://www.comunidad.madrid/consumo/loteria-navidad-todo-lo-hay-saber
// - Ley 35/2006 del IRPF, disposición adicional 33.ª (BOE, texto consolidado, act. 25/11/2026): gravamen por décimo, fracción o
//   cupón (apdo. 1); exentos 40.000 € y, si el premio es de titularidad compartida, la cuantía exenta «se prorrateará entre los
//   cotitulares en función de la cuota» (apdo. 2); tipo del 20 % (apdos. 4 y 6). https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#datrigesimatercera
// - Agencia Tributaria, nota del 15/12/2025 (act. 12/02/2026): en premios compartidos (peñas…) los 40.000 € exentos se reparten en
//   proporción a la participación y quien cobra debe poder acreditar el reparto. https://sede.agenciatributaria.gob.es/Sede/todas-noticias/2025/diciembre/15/premios-sorteo-loteria-navidad.html
// - Sorteo de Navidad 2026 (las fuentes de extenso-loteria-es.js): 70 % de la emisión a premios (Europa Press citando a la SELAE,
//   09/07/2026), décimo de 20 €, Gordo de 400.000 € al décimo, reintegro de 20 €.
// - «5 € que juegan 4» es un ejemplo habitual (Demócrata, «Si pagas cinco euros por una participación…», dic. 2025), no una
//   estadística: en el vídeo se dice «una participación de 5 euros» como caso concreto.
// - NO comprobado: si el 20 % de la orden se calcula sobre lo jugado (4 € admitirían 0,80 de recargo) o sobre el precio (1 de 5);
//   el texto de 1969 dice «del valor de las mismas». Por eso el vídeo no dice que 1 € de 5 esté dentro del tope.
const { pildora3d } = require('./tres');
const { cuadra } = require('../reels/_comun');

// ——— cuentas ———
const r2 = (v) => Math.round(v * 100) / 100;
const PRECIO = 5, JUEGA = 4, DECIMO = 20;
cuadra('recargo o donativo: «el otro euro»', PRECIO - JUEGA, 1);
cuadra('recargo sobre el precio (texto: 20 %)', (PRECIO - JUEGA) / PRECIO, 0.2);
cuadra('recargo sobre lo jugado (texto: 25 %)', (PRECIO - JUEGA) / JUEGA, 0.25);
cuadra('tope del 20 % sobre lo jugado (texto: 0,80)', r2(JUEGA * 0.2), 0.8);
cuadra('70 % a premios (sorteo 2026: 2.870 de 4.100 M€)', r2(2870 / 4100), 0.7);
const VM = r2(JUEGA * 0.7);
cuadra('«de media vuelven 2,80»', VM, 2.8);
cuadra('coste medio de la ilusión por participación (texto: 2,20)', r2(PRECIO - VM), 2.2);
cuadra('vuelve de cada euro pagado (texto: 56 céntimos)', r2(VM / PRECIO), 0.56);
// Tras impuestos: el décimo de 20 € deja 13,09 de media (extenso-loteria-es.js); lo jugado es 4/20 de un décimo.
cuadra('parte de un décimo', JUEGA / DECIMO, 0.2);
cuadra('tras impuestos (texto: unos 2,62)', r2(13.09 * JUEGA / DECIMO), 2.62);
// Premios de la participación (todos los premios del décimo × 4/20)
const PARTE = JUEGA / DECIMO;
cuadra('reintegro: «te devuelven 4, no 5»', DECIMO * PARTE, 4);
cuadra('pedrea de 100 € al décimo (texto: 20 €)', 100 * PARTE, 20);
const GORDO = 400000 * PARTE, EXENTO = 40000 * PARTE, IMP = r2((GORDO - EXENTO) * 0.2);
cuadra('Gordo: «80.000 euros»', GORDO, 80000);
cuadra('exento: «a ti te corresponden 8.000»', EXENTO, 8000);
cuadra('impuesto: «Hacienda se queda 14.400»', IMP, 14400);
cuadra('Gordo neto (texto: 65.600)', GORDO - IMP, 65600);
cuadra('Gordo: 20.000 € por euro jugado', 400000 / DECIMO, 20000);
cuadra('mismo impuesto que el décimo × 1/5', 72000 * PARTE, IMP);
// Varias participaciones (texto): 6 de 5 €
cuadra('6 participaciones: pagas 30', 6 * PRECIO, 30);
cuadra('6 participaciones: vuelven 16,80 de media', r2(6 * VM), 16.8);
cuadra('6 participaciones: cuestan 13,20 de media', r2(6 * (PRECIO - VM)), 13.2);
// Lo que sale en pantalla
cuadra('pantalla: el trozo rojo es 1/5 de la papeleta (0,32 de 1,6)', r2(0.32 / 1.6), 0.2);
cuadra('pantalla: fichas ámbar 2 + 0,8 = 2,80', 2 + 0.8, VM);
cuadra('pantalla: fichas rojas 0,2 + 1 = 1,20', r2(0.2 + 1), r2(JUEGA - VM));
cuadra('pantalla: 5 columnas de 80.000 = un décimo', 5 * GORDO, 400000);
cuadra('pantalla: franja exenta = 10 % de la columna', EXENTO / GORDO, 0.1);
cuadra('pantalla: lámina roja = 18 % de la columna', IMP / GORDO, 0.18);

const TEXTO = `Pagas 5 € por una participación de Navidad. Juegas 4. Y de media vuelven 2,80. 🎄

Lo que no cabía en el vídeo:
• Solo lo jugado cobra premio. Con 4 € jugados, la participación cobra la quinta parte de lo que cobre un décimo de 20 €: 4 € de reintegro, 20 € de pedrea, 80.000 € si toca el Gordo.
• El recargo lo regula una orden de Hacienda de 1969: lo autoriza Loterías a entidades que lo piden y no puede pasar del «20 por 100 del valor» de las participaciones. El texto no aclara si ese 20 % se cuenta sobre lo que juegas (con 4 € serían 0,80) o sobre lo que pagas; 1 € es el 25 % de 4.
• Los 40.000 € exentos son por décimo y se reparten según la parte de cada uno. Con 4 € de un décimo de 20, tus exentos son 8.000: si toca el Gordo, de 80.000 tributan 72.000 al 20 % y te quedan 65.600 €.
• Tras impuestos, la media baja a unos 2,62 € por participación. Si llevas 6 de 5 €, pagas 30 y vuelven unos 16,80: la ilusión cuesta unos 13 €.

Para hoy: mira en tu participación cuánto juega y cuánto es recargo o donativo (deben ir separados), el número, la fecha del sorteo y quién la emite (nombre, sello o firma). Hazle una foto por las dos caras y guarda el original: el premio lo paga quien la emitió, no la administración de loterías.

¿Cuánto juega de verdad la tuya? 👇

Contenido educativo, no es asesoramiento financiero.

Fuentes: Orden de 21/10/1969 sobre participaciones con sobreprecio (BOE 23/10/1969); Ley 35/2006 del IRPF, disposición adicional 33.ª; Agencia Tributaria (nota del 15/12/2025 sobre premios compartidos); OCU (04/12/2026); Comunidad de Madrid, Consumo; Sorteo de Navidad 2026 (70 % a premios, datos de la SELAE en prensa). El ejemplo de 5 € que juegan 4 es un caso habitual, no una media. Cálculos propios, 08/12/2026.

#loteriadenavidad #finanzaspersonales #educacionfinanciera #dinero`;

const GUION = [
  [0, 'Pagas 5 euros por una participación de la lotería de Navidad. §Pero solo §{pop}*juegas 4*.'],
  [1, 'El otro euro es recargo o donativo. §Y de esos 4, §el sorteo reparte en premios *el 70 %*: §{ding}de media vuelven *2,80 euros*.'],
  [2, '¿Y cobrar ese euro de más, §*es legal*?'],
  [3, 'Puede serlo: §una orden de 1969 lo permite a *entidades autorizadas*, §con un tope del 20 %. §Pero solo *lo jugado cobra premio*: §si toca el reintegro, §{caja}te devuelven *4, no 5*.'],
  [4, 'Y si toca el Gordo, §a tu papeleta le tocan *80.000 euros*. §Pero los 40.000 exentos son *por décimo*: §a ti te corresponden *8.000*, §{ding}y Hacienda se queda *14.400*.'],
  [5, 'Ese premio lo paga quien emitió la papeleta: §hoy mira cuánto juega de verdad §y hazle *una foto por las dos caras*. §Pagas 5, §juegas 4, §{pop}y de media *vuelven 2,80*.']
];

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .14em; }
  .rt { position: absolute; left: 50%; top: 1290px; padding: 10px 30px 15px; border-radius: 20px; background: rgba(9,14,27,.9); border: 3px solid #e2e8f0;
    color: #fff; font-size: 64px; line-height: 1.1; font-weight: 900; letter-spacing: -.015em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums;
    box-shadow: 0 10px 40px rgba(0,0,0,.45); }
  .rt.p { font-size: 52px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #f87171; } .rt.turq { border-color: #5eead4; }
  .rt .a { color: #f5b94a; } .rt .r { color: #f87171; } .rt .t { color: #5eead4; }
  .nota { position: absolute; left: 70px; top: 1452px; max-width: 820px; font: 600 24px/1.32 ${MONO}; color: #b6c2d4; background: rgba(7,11,22,.8);
    border-radius: 10px; padding: 6px 14px; opacity: 0; }
  .visor { position: absolute; left: 90px; top: 600px; width: 900px; height: 620px; opacity: 0; }
  .visor i { position: absolute; width: 90px; height: 90px; border: 0 solid #fff; }
  .visor i:nth-child(1) { left: 0; top: 0; border-width: 8px 0 0 8px; border-radius: 18px 0 0 0; }
  .visor i:nth-child(2) { right: 0; top: 0; border-width: 8px 8px 0 0; border-radius: 0 18px 0 0; }
  .visor i:nth-child(3) { left: 0; bottom: 0; border-width: 0 0 8px 8px; border-radius: 0 0 0 18px; }
  .visor i:nth-child(4) { right: 0; bottom: 0; border-width: 0 8px 8px 0; border-radius: 0 0 18px 0; }
  .visor b { position: absolute; left: 50%; top: -70px; transform: translateX(-50%); font: 800 30px/1 ${MONO}; letter-spacing: .12em; color: #fff;
    background: rgba(239,68,68,.92); padding: 10px 16px; border-radius: 10px; white-space: nowrap; }
  .flash { position: absolute; inset: 0; background: #fff; opacity: 0; }
`;

// Mundo 3D propio: la papeleta (cuerpo + trozo del recargo), el sello, fichas, desagüe, contador del suelo, las cinco columnas
// del Gordo y un billete de 4 €. Todo se apaga al principio de cada fotograma (X3.apagar()).
const SCRIPT = `
function ver(n, s, a, b) { if (!n) return; let p = a < -0.5 ? 1 : rebote(tramo(s, a - 0.1, a + 0.25)); if (b != null) p *= 1 - tramo(s, b - 0.12, b); aparece3(n, p); }
const PI = Math.PI, AMBH = 0xf5b94a, ROJOH = 0xef4444, BLANCOH = 0xe6ebf2;
const mezcla = (P, Q, u) => P.map((v, j) => v + (Q[j] - v) * u);
const suave = (x) => x * x * (3 - 2 * x);
const angulo = (a, b, g) => a + ((((b - a + PI) % (2 * PI)) + 2 * PI) % (2 * PI) - PI) * g;
function rotuloLado(W, clave, texto, x, y, z, lado, op, css, alto) { alto = alto || 0.4; const w = W.anchoRotulo(texto) * alto / 0.352; W.rotulo(clave, texto, x + lado * w / 2, y, z, op, css, alto); }
// Papeleta: 1,6 × 0,8 m; el cuerpo (lo que juegas, 4/5) y el trozo rojo del recargo (1/5) a la derecha.
const PAP = { PW: 1.6, PH: 0.8, PM: 1.28, PS: 0.32, PD: 0.025 };
PAP.OFF = (PAP.PM + PAP.PS) / 2;   // del centro del cuerpo al centro del trozo

const X3 = (() => {
  const W = W3, T = W.T, S = W.S, objs = [];
  const grupo = () => { const g = new T.Group(); g.visible = false; S.add(g); objs.push(g); return g; };
  const mat = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.55, metalness: 0.08 }, o || {}));
  const pieza = (g, geo, m, x, y, z) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; g.add(o); return o; };
  const lienzo = (w, h, pintar) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); if (pintar) pintar(x, w, h);
    const tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding; tx.anisotropy = 4; return { c, x, tx, clave: null }; };
  const haloTx = lienzo(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }).tx;
  const LUCES = S.children.filter(o => o.isHemisphereLight || o.isDirectionalLight).map(l => [l, l.intensity]);
  const SUELO_REJ = S.children.find(o => o.type === 'GridHelper');
  const foco = new T.SpotLight(0xffd7a0, 0, 24, 0.32, 0.6, 1.1); foco.position.set(0, 9, 1.5); S.add(foco); S.add(foco.target);
  function apagon(f, fi, fx, fz) { LUCES.forEach(([l, i0]) => { l.intensity = i0 * f; }); foco.intensity = fi || 0; foco.target.position.set(fx || 0, 0, fz || 0); foco.position.set(fx || 0, 9, (fz || 0) + 1.5); if (SUELO_REJ) SUELO_REJ.visible = f > 0.5; }

  // ——— la papeleta (diseño genérico: no imita ningún talonario real) ———
  const CREMA = '#fbf3df', TINTA = '#0f172a', TXP = {};
  const ajusta = (x, txt, peso, fs, max, fam) => { x.font = peso + ' ' + fs + 'px ' + fam; const mw = x.measureText(txt).width; if (mw > max) { fs = Math.floor(fs * max / mw); x.font = peso + ' ' + fs + 'px ' + fam; } return fs; };
  function txCuerpo(tipo) {
    if (TXP[tipo]) return TXP[tipo];
    TXP[tipo] = lienzo(1024, 640, (x, w, h) => {
      x.fillStyle = CREMA; x.fillRect(0, 0, w, h); x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillStyle = '#13213f'; x.fillRect(0, 0, w, 96);
      x.fillStyle = '#ffffff'; ajusta(x, tipo === 'dorso' ? 'DATOS DE LA PARTICIPACIÓN' : 'PARTICIPACIÓN · LOTERÍA DE NAVIDAD', '800', 44, w - 90, 'Inter, sans-serif');
      x.fillText(tipo === 'dorso' ? 'DATOS DE LA PARTICIPACIÓN' : 'PARTICIPACIÓN · LOTERÍA DE NAVIDAD', w / 2, 50);
      x.fillStyle = '#b8ab8a'; for (let y = 104; y < h; y += 30) x.fillRect(tipo === 'dorso' ? 4 : w - 14, y, 10, 15);   // perforado del lado del recargo
      if (tipo === 'dorso') {
        x.textAlign = 'left'; x.fillStyle = TINTA;
        [['Número', '03826'], ['Sorteo', '22-12-2026'], ['Juega', '4,00 €'], ['Recargo / donativo', '1,00 €'], ['Papeleta n.º', '0147'], ['Entidad y sello', '____________']].forEach(([a, b], j) => {
          const y = 158 + j * 76; x.font = '600 40px Inter, sans-serif'; x.fillStyle = '#475569'; x.fillText(a, 60, y);
          x.font = '800 44px DejaVu Sans Mono, monospace'; x.fillStyle = j === 2 ? '#b45309' : j === 3 ? '#b91c1c' : TINTA; x.fillText(b, 560, y);
        });
        return;
      }
      x.strokeStyle = '#d8c9a3'; x.lineWidth = 6; x.strokeRect(18, 112, w - 50, h - 130);
      const grande = { p5: '5 €', p5s: '5 €', p4: '4 €', p280: '2,80 €' }[tipo], et = { p5: 'PRECIO', p5s: 'PRECIO', p4: 'JUEGAS', p280: 'VUELVEN DE MEDIA' }[tipo];
      const amb = tipo === 'p4' || tipo === 'p280';
      x.font = '800 40px DejaVu Sans Mono, monospace'; const we = x.measureText(et).width + 56;
      x.fillStyle = amb ? '#f5b94a' : '#cbd5e1'; x.beginPath(); x.roundRect(w / 2 - 10 - we / 2, 128, we, 62, 31); x.fill();
      x.fillStyle = amb ? '#1a1205' : '#1e293b'; x.fillText(et, w / 2 - 10, 161);
      x.fillStyle = amb ? '#92400e' : TINTA; ajusta(x, grande, '900', 300, w - 160, 'Inter, sans-serif'); x.fillText(grande, w / 2 - 10, 375);
      x.fillStyle = '#475569'; x.font = '700 36px DejaVu Sans Mono, monospace'; x.fillText('Nº 03826 · SORTEO 22-12-2026', w / 2 - 10, 584);
      if (tipo === 'p5s') {
        x.save(); x.translate(812, 380); x.rotate(-0.32); x.strokeStyle = 'rgba(185,28,28,.88)'; x.fillStyle = 'rgba(185,28,28,.88)';
        x.lineWidth = 12; x.beginPath(); x.arc(0, 0, 128, 0, 2 * PI); x.stroke(); x.lineWidth = 5; x.beginPath(); x.arc(0, 0, 104, 0, 2 * PI); x.stroke();
        x.font = '900 38px Inter, sans-serif'; x.fillText('AUTORIZADA', 0, -6); x.font = '700 24px DejaVu Sans Mono, monospace'; x.fillText('ENTIDAD', 0, 40); x.restore();
      }
    }).tx;
    return TXP[tipo];
  }
  const txTrozo = lienzo(256, 640, (x, w, h) => {
    x.fillStyle = '#ef4444'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.55)'; for (let y = 8; y < h; y += 30) x.fillRect(4, y, 10, 15);
    x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '900 104px Inter, sans-serif'; x.fillText('1 €', w / 2 + 6, 150);
    x.save(); x.translate(w / 2 + 6, 430); x.rotate(-PI / 2); x.font = '900 62px Inter, sans-serif'; x.fillText('RECARGO', 0, 0); x.restore();
  }).tx;
  const mLadoP = new T.MeshBasicMaterial({ color: 0xe4d8b8, toneMapped: false });
  function hazPieza(geo, tx) { const f = new T.MeshBasicMaterial({ map: tx, toneMapped: false }), b = new T.MeshBasicMaterial({ map: tx, toneMapped: false });
    const m = new T.Mesh(geo, [mLadoP, mLadoP, mLadoP, mLadoP, f, b]); m.castShadow = true; m.visible = false; m.rotation.order = 'YXZ'; S.add(m); return m; }
  const geoC = new T.BoxGeometry(PAP.PM, PAP.PH, PAP.PD), geoT = new T.BoxGeometry(PAP.PS, PAP.PH, PAP.PD);
  const cuerpos = [0, 1].map(() => hazPieza(geoC, txCuerpo('p5'))), trozos = [0, 1].map(() => hazPieza(geoT, txTrozo));
  const ponTx = (m, tx) => { if (m.map !== tx) { m.map = tx; m.needsUpdate = true; } };
  const _e = new T.Euler(0, 0, 0, 'YXZ'), _v = new T.Vector3();
  // Punto de la papeleta (coordenadas locales del cuerpo) en el mundo.
  function local(o, lx, ly, lz) { _e.set(o.rx || 0, o.ry || 0, o.rz || 0); _v.set(lx, ly, lz).multiplyScalar(o.esc || 1).applyEuler(_e); return [o.x + _v.x, o.y + _v.y, o.z + _v.z]; }
  // o = { x, y, z (centro del cuerpo), rx, ry, rz, esc, cara, brillo }
  function cuerpo(i, o) {
    const m = cuerpos[i]; m.visible = true; m.position.set(o.x, o.y, o.z); m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); m.scale.setScalar(Math.max(0.001, o.esc || 1));
    ponTx(m.material[4], txCuerpo(o.cara || 'p5')); ponTx(m.material[5], txCuerpo('dorso'));
    const b = o.brillo == null ? 1 : o.brillo; m.material[4].color.setScalar(b); m.material[5].color.setScalar(b);
  }
  function trozo(i, o) {
    const m = trozos[i]; m.visible = true; m.position.set(o.x, o.y, o.z); m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); m.scale.setScalar(Math.max(0.001, o.esc || 1));
    const b = o.brillo == null ? 1 : o.brillo; m.material[4].color.setScalar(b); m.material[5].color.setScalar(b);
  }
  // Papeleta entera (el trozo pegado a la derecha del cuerpo, separado gap metros): o como cuerpo() + gap, brilloT
  function papeleta(i, o) { cuerpo(i, o); const p = local(o, PAP.OFF + (o.gap || 0), 0, 0); trozo(i, { x: p[0], y: p[1], z: p[2], rx: o.rx, ry: o.ry, rz: o.rz, esc: o.esc, brillo: o.brilloT }); }

  // ——— sello de caucho (mango y base ámbar), apunta hacia −Z de su grupo ———
  const selG = grupo();
  const mSel = mat(AMBH, { emissive: AMBH, emissiveIntensity: 0.35, roughness: 0.4 });
  pieza(selG, new T.CylinderGeometry(0.17, 0.17, 0.07, 32), mat(0x7f1d1d, { roughness: 0.8 }), 0, 0, 0.035).rotation.x = PI / 2;
  pieza(selG, new T.CylinderGeometry(0.15, 0.15, 0.08, 32), mSel, 0, 0, 0.11).rotation.x = PI / 2;
  pieza(selG, new T.CylinderGeometry(0.045, 0.06, 0.32, 16), mSel, 0, 0, 0.31).rotation.x = PI / 2;
  pieza(selG, new T.SphereGeometry(0.1, 18, 12), mSel, 0, 0, 0.5);
  function sello(o) { selG.visible = true; selG.position.set(o.x, o.y, o.z); selG.rotation.set(o.rx || 0, o.ry || 0, 0); }

  // ——— fichas (1 ficha = 1 €) ———
  const geoFi = new T.CylinderGeometry(0.26, 0.26, 0.085, 36);
  const fichas = Array.from({ length: 12 }, () => { const m = new T.Mesh(geoFi, mat(BLANCOH, { roughness: 0.38, transparent: true })); m.castShadow = true; m.receiveShadow = true; m.visible = false; S.add(m); return m; });
  function ficha(i, o) {
    const m = fichas[i], op = o.op == null ? 1 : o.op; m.visible = op > 0.01; if (!m.visible) return;
    m.position.set(o.x, o.y, o.z); m.rotation.set(o.rx || 0, 0, o.rz || 0); const e = o.esc || 1; m.scale.set(e, e * (o.alto || 1), e);
    const c = m.material.color.copy(W.color(o.color == null ? BLANCOH : o.color)); if (o.color2 != null) c.lerp(W.color(o.color2), o.cq || 0);
    m.material.emissive.copy(c).multiplyScalar(o.brillo == null ? 0.12 : o.brillo); m.material.opacity = op; m.material.depthWrite = op > 0.99;
  }

  // ——— desagüe del suelo ———
  const desG = grupo();
  pieza(desG, new T.CircleGeometry(0.6, 40), new T.MeshBasicMaterial({ color: 0x010205 }), 0, 0.012, 0).rotation.x = -PI / 2;
  pieza(desG, new T.TorusGeometry(0.6, 0.05, 10, 48), mat(ROJOH, { emissive: ROJOH, emissiveIntensity: 0.65 }), 0, 0.02, 0).rotation.x = PI / 2;
  function desague(o) { desG.visible = true; desG.position.set(o.x, 0, o.z); desG.scale.setScalar(Math.max(0.001, o.esc == null ? 1 : o.esc)); }

  // ——— contador del suelo «4 € → 2,80 €» (cuenta hacia abajo) ———
  const conG = grupo(), cont = lienzo(1024, 448);
  const conM = new T.Mesh(new T.PlaneGeometry(3.0, 1.3125), new T.MeshBasicMaterial({ map: cont.tx, transparent: true, depthWrite: false, toneMapped: false }));
  conM.rotation.x = -PI / 2; conG.add(conM);
  function contador(o) {
    conG.visible = true; conG.position.set(o.x, 0.025, o.z); conG.rotation.y = o.rot || 0; conG.scale.setScalar(Math.max(0.001, o.esc == null ? 1 : o.esc));
    const v = Math.max(2.8, Math.min(4, o.v)), ta = Math.round((o.tach || 0) * 20) / 20, txt = v.toFixed(2).replace('.', ','), cl = txt + '|' + ta;
    if (cl === cont.clave) return; cont.clave = cl;
    const x = cont.x, w = 1024, h = 448;
    x.clearRect(0, 0, w, h); x.fillStyle = 'rgba(9,14,27,.9)'; x.beginPath(); x.roundRect(8, 8, w - 16, h - 16, 48); x.fill(); x.strokeStyle = '#f5b94a'; x.lineWidth = 12; x.stroke();
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '900 210px Inter, sans-serif'; x.fillStyle = '#cbd5e1'; x.fillText('4', 170, 222);
    if (ta > 0) { x.strokeStyle = '#f87171'; x.lineWidth = 22; x.lineCap = 'round'; x.beginPath(); x.moveTo(90, 300); x.lineTo(90 + 160 * ta, 300 - 150 * ta); x.stroke(); }
    x.fillStyle = '#94a3b8'; x.font = '900 140px Inter, sans-serif'; x.fillText('→', 345, 216);
    x.fillStyle = '#f5b94a'; x.font = '900 210px Inter, sans-serif'; x.fillText(txt, 700, 222);
    x.font = '800 44px DejaVu Sans Mono, monospace'; x.fillText('€ · DE MEDIA', 700, 392);
    cont.tx.needsUpdate = true;
  }

  // ——— cinco columnas: el Gordo de un décimo (400.000 €) partido en 5 participaciones de 4 € (80.000 cada una) ———
  // Cada columna: franja exenta (10 %), tramo medio y lámina del 20 % del exceso (18 % de la columna).
  const colG = grupo(), HC = 2.0, SW = 0.3, DC = 0.32, YEX = HC * 0.1, LAM = (HC - YEX) * 0.2;
  const cols = Array.from({ length: 5 }, () => {
    const g = new T.Group(); colG.add(g);
    const mB = mat(0xe8edf4, { roughness: 0.45 }), mM = mat(0xe8edf4, { roughness: 0.45 }), mL = mat(0xe8edf4, { roughness: 0.45 });
    const b = pieza(g, new T.BoxGeometry(SW, 1, DC), mB, 0, 0, 0), md = pieza(g, new T.BoxGeometry(SW, 1, DC), mM, 0, 0, 0), l = pieza(g, new T.BoxGeometry(SW, 1, DC), mL, 0, 0, 0);
    return { g, b, md, l, mB, mM, mL };
  });
  const GRIS_C = new T.Color(0xe8edf4), OSC_C = new T.Color(0x334155);
  // o = { crece, abre, tuya (0..1: la del centro avanza), atenua (0..1: las otras se apagan), exTodas, exTuya, roja, separa }
  function columnas(o) {
    colG.visible = true; colG.position.set(o.x || 0, 0, o.z || 0);
    const h = Math.max(0.001, o.crece == null ? 1 : o.crece) * HC, yb = Math.min(h, YEX), ym = Math.max(0, Math.min(h, HC - LAM) - YEX), yl = Math.max(0, h - (HC - LAM));
    cols.forEach((c, i) => {
      const tuya = i === 2, ab = o.abre || 0;
      c.g.position.set((i - 2) * (SW + 0.002 + 0.3 * ab), 0, tuya ? 1.0 * (o.tuya || 0) : 0);
      c.b.scale.y = Math.max(yb, 0.001); c.b.position.y = yb / 2;
      c.md.visible = ym > 0.001; c.md.scale.y = Math.max(ym, 0.001); c.md.position.y = YEX + ym / 2;
      const sep = tuya ? (o.separa || 0) : 0;
      c.l.visible = yl > 0.001; c.l.scale.y = Math.max(yl, 0.001); c.l.position.set(sep * 0.55, HC - LAM + yl / 2 + sep * 0.25, sep * 0.3); c.l.rotation.z = -sep * 0.25;
      const at = tuya ? 0 : (o.atenua || 0), ex = tuya ? Math.max(o.exTodas || 0, o.exTuya || 0) : (o.exTodas || 0) * (1 - at), roj = tuya ? (o.roja || 0) : 0;
      c.mM.color.copy(GRIS_C).lerp(OSC_C, 0.75 * at); c.mM.emissive.set(0x000000);
      c.mB.color.copy(GRIS_C).lerp(OSC_C, 0.75 * at).lerp(W.color(AMBH), ex); c.mB.emissive.set(0x000000).lerp(W.color(AMBH), 0.5 * ex);
      c.mL.color.copy(GRIS_C).lerp(OSC_C, 0.75 * at).lerp(W.color(ROJOH), roj); c.mL.emissive.set(0x000000).lerp(W.color(ROJOH), 0.55 * roj);
    });
    return { HC, YEX, LAM, SW };
  }

  // ——— billete genérico de 4 € (el reintegro) ———
  const bilTx = lienzo(512, 256, (x, w, h) => { x.fillStyle = 'rgba(245,185,74,.95)'; x.beginPath(); x.roundRect(4, 4, w - 8, h - 8, 22); x.fill();
    x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 7; x.beginPath(); x.roundRect(18, 18, w - 36, h - 36, 14); x.stroke();
    x.fillStyle = '#1a1205'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '900 150px Inter, sans-serif'; x.fillText('4 €', w / 2, h / 2 + 6); }).tx;
  const bil = new T.Mesh(new T.PlaneGeometry(1, 0.5), new T.MeshBasicMaterial({ map: bilTx, transparent: true, side: T.DoubleSide, toneMapped: false }));
  bil.visible = false; bil.rotation.order = 'YXZ'; S.add(bil);
  function billete(o) { bil.visible = true; bil.position.set(o.x, o.y, o.z); bil.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); bil.scale.setScalar(Math.max(0.001, o.esc || 1)); }

  // ——— halos (destello del golpe, brillo de lo jugado) ———
  const halos = Array.from({ length: 3 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: haloTx, color: 0xfff1d0, blending: T.AdditiveBlending, depthWrite: false, transparent: true })); s.visible = false; S.add(s); return s; });
  function halo(i, o) { const s = halos[i]; s.visible = (o.op || 0) > 0.01; s.position.set(o.x, o.y, o.z); s.scale.setScalar(o.esc || 1); s.material.opacity = o.op || 0; s.material.color.copy(W.color(o.color == null ? 0xfff1d0 : o.color)); }

  function apagar() { objs.forEach(g => { g.visible = false; }); [cuerpos, trozos, fichas, halos].forEach(a => a.forEach(m => { m.visible = false; })); bil.visible = false; apagon(1, 0); }
  return { cuerpo, trozo, papeleta, local, sello, ficha, desague, contador, columnas, billete, halo, apagon, apagar };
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

// ——— el gancho: la papeleta de 5 € cae, se parte en el golpe (0,42 s) y el trozo rojo de 1 € sale volando; queda «JUEGAS 4 €».
// tau = tiempo de la escena 0 (negativo en la cola del bucle: la papeleta viene de más arriba).
const G0 = { TI: 0.42, YL: PAP.PD / 2, MC: [0, 0, 0.3], V: [2.0, 3.0, 0.9], GR: 6.0, TR0: 1.6, TR1: 2.35, YR: 1.25 };
G0.TV = 2 * G0.V[1] / (2 * G0.GR);   // tiempo de vuelo del trozo (sale y vuelve a la altura del suelo)
// Pose del cuerpo de la papeleta (centro, giro).
function poseCuerpo(tau, mPop) {
  const MC = G0.MC;
  if (tau < G0.TI) { const d = G0.TI - tau, u = Math.min(1, d / G0.TI);
    return { x: MC[0] + 0.22 * d, y: G0.YL + 11 * d * d, z: MC[2] - 0.25 * d, rx: -PI / 2 + 1.22 * u, ry: 0.18 * Math.sin(3.1 * tau + 0.4), rz: 0.1 * Math.sin(2.3 * tau) * u }; }
  if (tau < G0.TR0) { const b = tramo(tau, G0.TI, G0.TI + 0.24); return { x: MC[0], y: G0.YL + 0.14 * Math.sin(b * PI), z: MC[2], rx: -PI / 2 + 0.12 * Math.sin(b * PI), ry: 0, rz: -0.06 * Math.sin(b * PI) }; }
  const u = suave(tramo(tau, G0.TR0, G0.TR1)), pop = 1 + 0.12 * Math.sin(tramo(tau, mPop, mPop + 0.35) * PI);
  return { x: MC[0], y: lerp(G0.YL, G0.YR, u) + 0.04 * Math.sin(tau * 2.4) * u, z: MC[2], rx: lerp(-PI / 2, -0.06, u), ry: 2 * PI * u, rz: 0, esc: pop };
}
// Trozo del recargo después del golpe: sale de su sitio con velocidad V, da dos vueltas y cae a la derecha.
function poseTrozo(tau) {
  const p0 = [G0.MC[0] + PAP.OFF, G0.YL, G0.MC[2]], d = tau - G0.TI, dv = Math.min(d, G0.TV), u = dv / G0.TV;
  const x = p0[0] + G0.V[0] * dv + 0.25 * Math.max(0, Math.min(0.5, d - G0.TV)), z = p0[2] + G0.V[2] * dv + 0.1 * Math.max(0, Math.min(0.5, d - G0.TV));
  const y = d < G0.TV ? p0[1] + G0.V[1] * dv - G0.GR * dv * dv : G0.YL;
  return { x, y, z, rx: -PI / 2 + 4 * PI * sale(u), ry: 0.9 * u, rz: 0.5 * Math.sin(u * PI) };
}
G0.SUELO = poseTrozo(G0.TI + G0.TV + 0.6);   // dónde se queda el trozo
function gancho(W, X, tau, mPop) {
  const cam = (P, L) => W.camara(P[0], P[1], P[2], L[0], L[1], L[2]);
  const pc = poseCuerpo(tau, mPop), roto = tau >= G0.TI;
  if (!roto) X.papeleta(0, Object.assign({ cara: 'p5' }, pc));
  else {
    X.cuerpo(0, Object.assign({ cara: tau < G0.TI + 0.06 ? 'p5' : 'p4' }, pc));
    const pt = poseTrozo(tau); X.trozo(0, pt);
    if (tau > G0.TI + G0.TV - 0.1) W.rotulo('rec0', '1 € RECARGO', pt.x - 0.2, 0.5, pt.z, sale(tramo(tau, G0.TI + G0.TV - 0.1, G0.TI + G0.TV + 0.2)) * (1 - tramo(tau, G0.TR0 + 0.2, G0.TR0 + 0.5)), '#f87171', 0.3);
  }
  const fl = roto ? Math.exp(-(tau - G0.TI) * 7) : 0;
  X.halo(0, { x: G0.MC[0] + 0.5, y: 0.1, z: G0.MC[2], esc: 3.4, op: 0.95 * fl });
  // cámara
  let P, L;
  const O0 = [0.15, 0.95, 3.9], O1 = [0.3, 2.6, 2.3];
  if (tau < G0.TI) { const u = tramo(tau, 0, G0.TI); L = [pc.x, pc.y, pc.z]; const o = mezcla(O0, O1, u * u); P = [L[0] + o[0], L[1] + o[1], L[2] + o[2]]; }
  else if (tau < G0.TR0 + 0.05) {
    const u = sale(tramo(tau, G0.TI, G0.TI + G0.TV + 0.3)), pt = poseTrozo(tau), mc = [G0.MC[0], 0, G0.MC[2]];
    L = mezcla(mc, [pt.x, 0, pt.z], 0.55 * u); L[1] = 0.15 + 0.2 * u; const o = mezcla(O1, [-0.5, 2.7, 4.4], u); P = [L[0] + o[0], L[1] + o[1], L[2] + o[2]];
    const sh = 0.1 * Math.exp(-(tau - G0.TI) * 9); P = [P[0] + sh * Math.sin(tau * 83), P[1] + sh * Math.cos(tau * 71), P[2]];
  } else {
    const u = suave(tramo(tau, G0.TR0, G0.TR1 + 0.1)), v = tramo(tau, G0.TR1 + 0.1, 4.6);
    const LA = [G0.MC[0] + 0.55 * G0.SUELO.x, 0.35, G0.MC[2] + 0.55 * (G0.SUELO.z - G0.MC[2])];
    const PA = [LA[0] - 0.5, LA[1] + 2.7, LA[2] + 4.4], PB = [0.35 - 0.3 * v, 1.5, 4.1 - 0.55 * v], LB = [0.05, G0.YR - 0.05, G0.MC[2]];
    P = mezcla(PA, PB, u); L = mezcla(LA, LB, u);
  }
  cam(P, L);
}
`;

const nota = (txt, cls = '') => `<div class="nota ${cls}">${txt}</div>`;
const ESCENAS = [
  // 0 · Gancho: «PAGAS 5 €» ya puesto; con el golpe (0,42 s) la papeleta se parte y a los 0,6 s sale «JUEGAS 4 €».
  { html: () => `<div class="rt" data-t="translateX(-50%)" style="top:1395px">PAGAS 5 €</div>
      <div class="rt amb" data-t="translateX(-50%)" style="top:1395px">JUEGAS <span class="a">4 €</span></div>`,
    anim: function (s, e, el) { const r = el.querySelectorAll('.rt'); ver(r[0], s, -1, 0.58); ver(r[1], s, 0.55); } },
  // 1 · El recargo aparte; 4 fichas salen de la papeleta; en «70 %» 2,8 se encienden y 1,2 se van por el desagüe; contador 4 → 2,80.
  { html: () => `<div class="rt roja p" data-t="translateX(-50%)">1 € <span class="r">NO JUEGA</span></div>
      <div class="rt amb" data-t="translateX(-50%)"><span class="a">70 %</span> A PREMIOS</div>
      <div class="rt amb" data-t="translateX(-50%)">DE MEDIA: <span class="a">2,80 €</span></div>
      ${nota('Sorteo de Navidad 2026 · SELAE: el 70 % de lo que<br>se vende va a premios')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 2.0, m2 = M[2] != null ? M[2] : 4.6, g = e.seg[0], r = el.querySelectorAll('.rt');
      const t70 = g.res[0] ? g.res[0].ini : m0 + 1.6; ver(r[0], s, 0.3, m0); ver(r[1], s, t70, m2); ver(r[2], s, m2 + 0.1); ver(el.querySelector('.nota'), s, t70); } },
  // 2 · La pregunta: el trozo rojo gira bajo un foco.
  { html: () => `<div class="rt roja" data-t="translateX(-50%)">¿ES <span class="r">LEGAL</span>?</div>`,
    anim: function (s, e, el) { const g = e.seg[0], t = g.res[0] ? g.res[0].ini : 1.0; ver(el.querySelector('.rt'), s, Math.min(t, 0.9)); } },
  // 3 · Sello «AUTORIZADA», tope del 20 %, el trozo se apaga (no juega) y el reintegro: 4 €, no 5.
  { html: () => `<div class="rt amb p" data-t="translateX(-50%)">CON <span class="a">AUTORIZACIÓN</span></div>
      <div class="rt amb" data-t="translateX(-50%)">TOPE: <span class="a">20 %</span></div>
      <div class="rt amb p" data-t="translateX(-50%)">SOLO <span class="a">LO JUGADO</span> COBRA</div>
      <div class="rt amb" data-t="translateX(-50%)">REINTEGRO: <span class="a">4 €</span>, NO 5</div>
      ${nota('Orden de 21/10/1969 (BOE 23/10/1969): sobreprecio<br>autorizado, «en ningún caso» superior al 20 %')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 0.8, m1 = M[1] != null ? M[1] : 2.8, m2 = M[2] != null ? M[2] : 4.2, m4 = M[4] != null ? M[4] : 7.0;
      const g = e.seg[0], ta = g.res[0] ? g.res[0].ini : m0 + 1.2, r = el.querySelectorAll('.rt');
      ver(r[0], s, ta, m1); ver(r[1], s, m1 + 0.2, m2); ver(r[2], s, m2 + 0.2, m4); ver(r[3], s, m4 + 0.1); ver(el.querySelector('.nota'), s, m0 + 0.2, m2); } },
  // 4 · El Gordo de un décimo (400.000) partido en 5: tu columna de 80.000, su franja exenta de 8.000 y la lámina roja de 14.400.
  { html: () => `<div class="rt amb" data-t="translateX(-50%)">TU PARTE: <span class="a">80.000 €</span></div>
      <div class="rt amb p" data-t="translateX(-50%)">40.000 EXENTOS <span class="a">POR DÉCIMO</span></div>
      <div class="rt amb" data-t="translateX(-50%)">TUS EXENTOS: <span class="a">8.000 €</span></div>
      <div class="rt roja" data-t="translateX(-50%)">HACIENDA: <span class="r">−14.400 €</span></div>
      ${nota('Ley 35/2006 (IRPF), disp. adicional 33.ª: exentos 40.000 €<br>por décimo, prorrateados; 20 % de lo que exceda')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.0, m1 = M[1] != null ? M[1] : 3.0, m2 = M[2] != null ? M[2] : 5.2, m3 = M[3] != null ? M[3] : 6.8;
      const g = e.seg[0], t80 = g.res[0] ? g.res[0].ini : m0 + 0.9, r = el.querySelectorAll('.rt');
      ver(r[0], s, t80, m1); ver(r[1], s, m1 + 0.3, m2); ver(r[2], s, m2 + 0.3, m3); ver(r[3], s, m3 + 0.2); ver(el.querySelector('.nota'), s, m1 + 0.3); } },
  // 5 · Cierre: el maniquí (turquesa) con su papeleta; visor de cámara y dos fotos (anverso y reverso); «Pagas 5, juegas 4,
  //     vuelven 2,80» con la papeleta que se parte otra vez. Cola: el encuadre del fotograma 0 (bucle) con «PAGAS 5 €».
  { html: () => `<div class="visor"><i></i><i></i><i></i><i></i><b>● FOTO · LAS DOS CARAS</b></div><div class="flash"></div>
      <div class="rt turq p" data-t="translateX(-50%)">LO PAGA <span class="t">QUIEN LA EMITE</span></div>
      <div class="rt amb" data-t="translateX(-50%)">DE MEDIA: <span class="a">2,80 €</span></div>
      <div class="rt" data-t="translateX(-50%)" style="top:1395px">PAGAS 5 €</div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 2.4, m1 = M[1] != null ? M[1] : 4.0, m2 = M[2] != null ? M[2] : 6.2, m4 = M[4] != null ? M[4] : 7.6;
      const D = e.fin - e.ini, cola = D - 0.55, g = e.seg[0], tf = g.res[0] ? g.res[0].ini : m1 + 0.4, r = el.querySelectorAll('.rt');
      ver(r[0], s, 0.3, m0); ver(r[1], s, m4 + 0.15, cola);
      const vi = el.querySelector('.visor'); vi.style.opacity = s >= m1 - 0.1 && s < m2 - 0.05 ? 1 : 0;
      const f1 = tf, f2 = Math.max(tf + 0.9, m2 - 0.45), fl = Math.max(s >= f1 ? Math.exp(-(s - f1) * 9) : 0, s >= f2 ? Math.exp(-(s - f2) * 9) : 0);
      el.querySelector('.flash').style.opacity = 0.85 * fl;
      r[2].style.opacity = s >= cola ? 1 : 0; r[2].style.transform = 'translateX(-50%)'; } }
];

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar();
  const D = e.fin - e.ini, M = e.seg.flatMap(g => g.marcas), res = e.seg.flatMap(g => g.res);
  const mk = (j, def) => (M[j] != null ? M[j] : def);
  const q = (a, d) => sale(tramo(s, a, a + (d || 0.45)));
  const cam = (P, L) => W.camara(P[0], P[1], P[2], L[0], L[1], L[2]);
  const fuera = { x: -60, z: -60, esc: 0 };
  const AMB = '#f5b94a', ROJO = '#f87171', BLANCO = '#e2e8f0';
  const MC = G0.MC, SU = G0.SUELO, YR = G0.YR;

  if (k === 0) {
    gancho(W, X, s, mk(1, 3.2));
  } else if (k === 1) {
    // El trozo rojo se levanta del suelo y gira («recargo o donativo»); en m0 la cámara va a la papeleta: caen 4 fichas;
    // en «70 %» 2,8 se encienden y 1,2 (rojas) se van por el desagüe; en m2, el contador 4 → 2,80.
    const m0 = mk(0, 2.0), m2 = mk(2, 4.6), t70 = res[0] ? res[0].ini : m0 + 1.6;
    X.cuerpo(0, { x: MC[0], y: YR + 0.04 * Math.sin(t * 2.4), z: MC[2], rx: -0.06, cara: 'p4' });
    const lev = sale(tramo(s, 0.05, 0.7)), tr = [SU.x, lerp(SU.y, 0.62, lev), SU.z];
    X.trozo(0, { x: tr[0], y: tr[1], z: tr[2], rx: lerp(SU.rx, 0, lev), ry: lerp(SU.ry, 0, lev) + 1.2 * Math.sin(s * 1.7) * lev, esc: 1 + 0.35 * lev });
    W.rotulo('rec1', 'RECARGO O DONATIVO', tr[0], 1.2, tr[2], q(0.35, 0.3) * (1 - tramo(s, m0 - 0.1, m0 + 0.2)), ROJO, 0.17);
    // fichas: 0 y 1 enteras, 2 (0,8) y 3 (0,2) forman la tercera, 4 la cuarta. Pila en FS, desagüe en DS.
    const FS = [1.05, 0, 1.05], DS = [1.95, 0, 2.15], E = 1.5, hU = 0.085 * E * 1.06;
    const piezas = [[0, 1], [1, 1], [2, 0.8], [2.8, 0.2], [3, 1]];
    piezas.forEach(([y0, al], i) => {
      const ud = i < 3 ? i : i === 3 ? 2 : 3, tc = m0 + 0.15 + 0.17 * ud, u = tramo(s, tc, tc + 0.42);
      if (u <= 0) return;
      const yS = y0 * hU + al * hU / 2, ini = [MC[0] + 0.25, YR - 0.42, MC[2] + 0.1], ev = sale(u);
      let x = lerp(ini[0], FS[0], ev), y = lerp(ini[1], yS, u * u) + 0.6 * Math.sin(u * PI), z = lerp(ini[2], FS[2], ev), rx = 3 * (1 - u), op = 1;
      const roja = i >= 3, cq = q(t70 + 0.02 * i, 0.3);
      if (roja) { const v = tramo(s, t70 + 0.45 + 0.12 * (i - 3), t70 + 1.05 + 0.12 * (i - 3)); if (v > 0) { const w = suave(v); x = lerp(FS[0], DS[0], w); z = lerp(FS[2], DS[2], w); y = lerp(yS, -0.3, v * v) + 0.5 * Math.sin(v * PI); rx = 2.5 * v; op = 1 - tramo(v, 0.85, 1); } }
      X.ficha(i, { x, y, z, rx, esc: E, alto: al, color: BLANCOH, color2: roja ? ROJOH : AMBH, cq, brillo: 0.12 + 0.35 * cq, op });
    });
    X.desague({ x: DS[0], z: DS[2], esc: q(t70 + 0.2, 0.3) * (1 - tramo(s, t70 + 1.6, t70 + 1.9)) });
    if (s > m2 - 0.05) { const u = tramo(s, m2 + 0.05, m2 + 0.6); X.contador({ x: 0.55, z: 2.55, v: 4 - 1.2 * (1 - (1 - u) * (1 - u)), tach: sale(tramo(s, m2 + 0.1, m2 + 0.35)), esc: 0.7 * rebote(tramo(s, m2 - 0.05, m2 + 0.2)) }); }
    let P, L;
    if (s < m0) { const u = sale(tramo(s, 0, m0)); P = [SU.x - 0.9 + 0.5 * u, 1.25 + 0.15 * u, SU.z + 3.6 - 0.4 * u]; L = [SU.x, 0.75, SU.z]; }
    else if (s < m2) { const u = suave(tramo(s, m0, m0 + 0.7)), v = tramo(s, m0 + 0.7, m2); P = mezcla([SU.x - 0.4, 1.4, SU.z + 3.2], [0.5 + 0.3 * v, 2.0, 6.6 - 0.3 * v], u); L = mezcla([SU.x, 0.75, SU.z], [0.35, 0.8, 1.0], u); }
    else { const u = suave(tramo(s, m2, D)); P = mezcla([0.8, 2.0, 6.3], [0.7, 3.5, 6.4], u); L = mezcla([0.35, 0.8, 1.0], [0.6, 0.45, 1.7], u); }
    cam(P, L);
  } else if (k === 2) {
    // Apagón: el trozo rojo, grande y de pie, gira bajo un foco; el maniquí gris lo mira desde la sombra.
    X.apagon(0.14, 7, 0, 0);
    X.trozo(0, { x: 0, y: 1.05 + 0.05 * Math.sin(s * 3), z: 0, rx: 0, ry: s * 2.2, esc: 1.9 });
    X.halo(1, { x: 0, y: 1.05, z: -0.3, esc: 3.2, op: 0.35, color: 0xf87171 });
    W.heroe({ x: -1.15, z: -0.55, gira: 1.0 });
    const u = suave(tramo(s, 0, D)), a = -0.75 + 1.1 * u, r = 3.3 - 0.4 * u;
    cam([r * Math.sin(a), 1.45 + 0.2 * u, r * Math.cos(a)], [-0.15, 1.05, 0]);
  } else if (k === 3) {
    // La papeleta entera de pie; el sello «AUTORIZADA» la golpea; en m2 el trozo se separa y se apaga (no juega) y el cuerpo brilla;
    // en m3 un billete de 4 € vuela a las manos del maniquí.
    const m0 = mk(0, 0.8), m1 = mk(1, 2.8), m2 = mk(2, 4.2), m3 = mk(3, 5.6), m4 = mk(4, 7.0), ta = res[0] ? res[0].ini : m0 + 1.2;
    const tS = Math.max(0.6, ta - 0.05), golpe = tramo(s, tS - 0.28, tS), vuelta = tramo(s, tS + 0.14, tS + 0.45);
    const PC = { x: 0, y: 1.35 + 0.03 * Math.sin(t * 2.2), z: 0, rx: -0.04, ry: 0, rz: 0 }, sh = s > tS ? 0.035 * Math.exp(-(s - tS) * 10) * Math.sin(s * 70) : 0;
    PC.x += sh;
    const gap = 0.32 * q(m2, 0.4), apaga = q(m2, 0.4);
    X.papeleta(0, Object.assign({}, PC, { cara: s >= tS ? 'p5s' : 'p5', gap, brilloT: 1 - 0.62 * apaga }));
    X.halo(1, { x: PC.x, y: PC.y, z: -0.25, esc: 3.2, op: 0.55 * apaga * (1 - 0.4 * tramo(s, m3, m3 + 0.5)), color: 0xf5b94a });
    // sello: del lado de la cámara y de arriba hasta la marca (x ≈ 0,20; y ≈ 1,275), y se va
    const SM = X.local(PC, 0.36, -0.075, PAP.PD / 2 + 0.002), lejos = [SM[0] + 0.5, SM[1] + 1.3, SM[2] + 1.4];
    if (s > tS - 0.5 && vuelta < 1) { const pos = s < tS ? mezcla(lejos, SM, sale(tramo(s, tS - 0.5, tS))) : mezcla(SM, lejos, suave(vuelta)); X.sello({ x: pos[0], y: pos[1], z: pos[2], rx: 0.25 * (1 - golpe) }); }
    // el maniquí y el reintegro
    const HX = -1.45, HZ = 1.1, gh = 0.95;
    const entra = sale(tramo(s, m2 + 0.2, m3)), hx = lerp(-3.4, HX, entra);
    W.heroe({ x: hx, z: HZ, gira: entra < 1 ? PI / 2 : gh, amp: 1 - tramo(s, m3 - 0.25, m3), fase: s * 7.5, visible: s > m2 + 0.15 }); brazos(W.H, q(m3, 0.3), 1);
    if (s > m3 + 0.15) { const u = tramo(s, m3 + 0.15, m3 + 0.85), mp = manos(HX, HZ, gh, 1, 1.06, 0), ini = [PC.x - 0.1, PC.y - 0.1, 0.1], ev = suave(u);
      const p = mezcla(ini, mp, ev); p[1] += 0.45 * Math.sin(u * PI); const pop = 1 + 0.18 * Math.sin(tramo(s, m4, m4 + 0.35) * PI);
      X.billete({ x: p[0], y: p[1], z: p[2], rx: lerp(0, -0.5, ev), ry: lerp(0, gh, ev) + 2 * PI * ev, esc: 0.55 * pop }); }
    let P, L;
    if (s < m2) { const u = suave(tramo(s, 0, m2)), a = 0.35 - 0.55 * u; P = [0.15 + 4.2 * Math.sin(a), 1.55 - 0.1 * u, 4.2 * Math.cos(a)]; L = [0.05, 1.32, 0]; }
    else { const u = suave(tramo(s, m2, m3 + 0.4)), v = tramo(s, m3 + 0.4, D); P = mezcla([0.15 + 4.2 * Math.sin(-0.2), 1.45, 4.2 * Math.cos(-0.2)], [-0.2 + 0.25 * v, 1.9, 6.7 - 0.4 * v], u); L = mezcla([0.05, 1.32, 0], [-0.2, 1.25, 0.4], u); }
    cam(P, L);
  } else if (k === 4) {
    // Las cinco columnas del Gordo de un décimo: crecen; en m0 se abren y la del centro (tu papeleta) avanza y las otras se apagan;
    // en m1 se encienden las franjas exentas de todas (40.000 por décimo); en «8.000» queda solo la tuya; en m3 la lámina roja.
    const m0 = mk(0, 1.0), m1 = mk(1, 3.0), m2 = mk(2, 5.2), m3 = mk(3, 6.8), t8 = res[2] ? res[2].ini : m2 + 0.6;
    const cr = sale(tramo(s, 0, 0.8)), abre = suave(tramo(s, m0, m0 + 0.6)), tuya = suave(tramo(s, m0 + 0.25, m0 + 0.95));
    const c = X.columnas({ crece: cr, abre, tuya, atenua: q(m0 + 0.3, 0.5) * (1 - 0.7 * q(m1, 0.3)) + 0.7 * q(t8, 0.3) * q(m1, 0.3), exTodas: q(m1 + 0.1, 0.3), exTuya: q(t8, 0.3),
      roja: q(m3 - 0.05, 0.3), separa: suave(tramo(s, m3 + 0.2, m3 + 1.0)) });
    W.rotulo('d400', 'UN DÉCIMO: 400.000 €', 0, c.HC * cr + 0.32, 0, q(0.25, 0.3) * (1 - tramo(s, m0 + 0.3, m0 + 0.6)), BLANCO, 0.3);
    W.rotulo('p80', '80.000 €', 0, c.HC + 0.3, 1.0 * tuya, q(m0 + 0.5, 0.3) * (1 - tramo(s, m1 + 0.1, m1 + 0.4)), AMB, 0.3);
    rotuloLado(W, 'ex40', '40.000 € EXENTOS', -0.95 - 0.6 * abre, c.YEX / 2, 0.25, -1, q(m1 + 0.15, 0.3) * (1 - tramo(s, t8 - 0.1, t8 + 0.15)), AMB, 0.24);
    rotuloLado(W, 'ex8', '8.000 €', 0.28, c.YEX / 2, 1.0 * tuya + 0.2, 1, q(t8 + 0.05, 0.3), AMB, 0.26);
    W.rotulo('m144', '−14.400 €', 0.75 * suave(tramo(s, m3 + 0.2, m3 + 1.0)) + 0.1, c.HC - c.LAM / 2 + 0.25, 1.0 * tuya + 0.35, q(m3 + 0.25, 0.3), ROJO, 0.28);
    let P, L;
    if (s < m0 + 0.3) { const u = sale(tramo(s, 0, m0 + 0.3)); P = [-0.7 + 1.0 * u, 1.3 + 0.25 * u, 6.6 - 0.3 * u]; L = [0, 1.15, 0]; }
    else if (s < m3) { const u = suave(tramo(s, m0 + 0.3, m1 + 0.6)), v = tramo(s, m1 + 0.6, m3); P = mezcla([0.3, 1.55, 6.3], [-0.5 + 0.3 * v, 1.35, 5.6 - 0.3 * v], u); L = mezcla([0, 1.15, 0], [0.05, 1.0, 0.6], u); }
    else { const u = suave(tramo(s, m3, m3 + 1.0)), v = tramo(s, m3 + 1.0, D); P = mezcla([-0.2, 1.35, 5.3], [1.0 + 0.2 * v, 2.2, 4.6], u); L = mezcla([0.05, 1.0, 0.6], [0.15, 1.55, 0.9], u); }
    cam(P, L);
  } else {
    // Cierre. Hasta m2: el maniquí (se enciende turquesa) sostiene su papeleta; visor y dos fotos: la papeleta da la vuelta entre
    // la primera (anverso) y la segunda (reverso). Desde m2: la papeleta de 5 € flota grande, en m3 se le va el trozo (juegas 4) y en
    // m4 marca 2,80. Cola: el encuadre del fotograma 0 (bucle).
    const m0 = mk(0, 2.4), m1 = mk(1, 4.0), m2 = mk(2, 6.2), m3 = mk(3, 6.9), m4 = mk(4, 7.6), cola = D - 0.55;
    if (s >= cola) { gancho(W, X, s - D, 3.2); W.multitud(t, { directo: () => fuera }); return; }
    const tf = res[0] ? res[0].ini : m1 + 0.4, f2 = Math.max(tf + 0.9, m2 - 0.45);
    if (s < m2) {
      const HX = 0.15, HZ = 0.2, gh = 0.12, an = sale(tramo(s, 0, 0.9));
      W.heroe({ x: lerp(1.6, HX, an), z: HZ, gira: angulo(-PI / 2, gh, suave(tramo(s, 0.5, 1.1))), amp: 1 - tramo(s, 0.6, 0.9), fase: s * 7.5, luz: q(0.4, 0.6) }); brazos(W.H, 1, 1);
      const mp = manos(lerp(1.6, HX, an), HZ, angulo(-PI / 2, gh, suave(tramo(s, 0.5, 1.1))), 1, 1.06, 0);
      const vuelta = suave(tramo(s, tf + 0.25, f2 - 0.15)), esc = 0.62 * (1 + 0.1 * Math.sin(tramo(s, m0, m0 + 0.35) * PI));
      const g = angulo(-PI / 2, gh, suave(tramo(s, 0.5, 1.1)));
      // la papeleta en las manos: el cuerpo centrado en las manos, girada hacia la cámara (y del revés en la segunda foto)
      const o = { x: mp[0], y: mp[1] - 0.22, z: mp[2] + 0.05, rx: -0.35 * (1 - vuelta) + 0.35 * vuelta, ry: g + PI * vuelta, esc, cara: 'p5' };
      const c0 = X.local(o, -PAP.OFF / 2, 0, 0); X.papeleta(0, Object.assign(o, { x: c0[0], y: c0[1], z: c0[2] }));
      let P, L;
      if (s < m1 - 0.1) { const u = suave(tramo(s, 0, m1)), a = 0.9 - 0.95 * u, r = 3.6 - 0.4 * u; P = [HX + r * Math.sin(a), 1.75, HZ + r * Math.cos(a)]; L = [HX, 1.35, HZ]; }
      else { const u = sale(tramo(s, m1 - 0.1, m1 + 0.4)); P = mezcla([HX + 3.2 * Math.sin(-0.05), 1.75, HZ + 3.2 * Math.cos(-0.05)], [mp[0] + 0.05, mp[1] + 0.3, mp[2] + 2.3], u); L = mezcla([HX, 1.35, HZ], [mp[0], mp[1], mp[2]], u); }
      cam(P, L);
    } else {
      // papeleta grande de pie; el trozo se va en m3; el cuerpo pasa a «2,80 €» en m4
      const ent = sale(tramo(s, m2, m2 + 0.4)), pop = 1 + 0.14 * Math.sin(tramo(s, m4, m4 + 0.4) * PI);
      const o = { x: MC[0], y: YR + 0.6 * (1 - ent) + 0.03 * Math.sin(t * 2.4), z: MC[2], rx: -0.06 + 0.5 * (1 - ent), ry: 1.4 * (1 - ent), rz: 0, esc: pop };
      if (s < m3) X.papeleta(0, Object.assign({ cara: 'p5' }, o));
      else {
        X.cuerpo(0, Object.assign({ cara: s >= m4 ? 'p280' : 'p4' }, o));
        const d = s - m3, p0 = X.local(o, PAP.OFF, 0, 0);
        X.trozo(0, { x: p0[0] + 1.6 * d, y: p0[1] + 1.6 * d - 3 * d * d, z: p0[2] + 0.8 * d, rx: 5 * d, ry: 2 * d, rz: 3 * d });
        X.halo(0, { x: o.x, y: o.y, z: o.z - 0.2, esc: 3.6, op: 0.6 * q(m4, 0.3), color: 0xf5b94a });
      }
      const u = tramo(s, m2, cola); cam([0.3 - 0.35 * u, 1.55, 4.3 - 0.5 * u], [0.05, YR - 0.03, MC[2]]);
    }
  }
  W.multitud(t, { directo: () => fuera });
};

const pildoras = {
  'es-participacion-loteria': pildora3d({
    slug: 'es-participacion-loteria', cuenta: 'es',
    T: { es: { titulo: 'Pagas 5 € por una participación de Navidad: juegas 4 y de media vuelven 2,80', guion: GUION } },
    fijo: () => `<div class="hud i fmt">HACEMOS LA CUENTA</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>`,
    cssExtra: CSS, scriptExtra: SCRIPT,
    escenas: ESCENAS, tres: TRES,
    // Como es-loteria-navidad: cola corta (el bucle vuelve pronto al gancho) y la capa 2D se va con el corte seco del 3D.
    cola: 0.8, corte2d: 'seco',
    texto: { es: TEXTO }
  })
};

module.exports = { pildoras };
