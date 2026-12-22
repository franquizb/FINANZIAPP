// Formato extenso (≈33 s) · @finanziapp.es (España), en 3D (reels-voz/tres.js), serie «Hacemos la cuenta».
// es-gordo-hacienda · «El Gordo son 400.000 euros. A tu cuenta llegan 328.000.»
// Continuación de es-decimo-compartido (aquel avisaba antes del sorteo; este es para después: «ha tocado, ¿y ahora qué?»).
// Guion, fuentes, cuentas, texto y portada: guiones/2026-12-es-gordo-hacienda.md. Sale el 22/12/2026 por la noche y vale sin saber qué
// número ha salido (el décimo nunca enseña número) y mientras se cobran los premios (hasta el 22/03/2027).
// Voz: VOZ_ELEVEN (ElevenLabs, David Martin, castellano peninsular), sin tocar sus ajustes.
//
// Fuentes de cada dato. Verificadas el 11-dic-2026 para es-decimo-compartido (detalle en la cabecera de extenso-decimo-es.js):
// - Agencia Tributaria, nota del 11/12/2026 (releída el 22-dic): 40.000 € exentos por décimo, 20 % del resto retenido al cobrar; se identifica
//   a cada ganador y su porcentaje; quien cobra solo «deberá estar en condiciones de acreditar» el reparto; quien ha soportado la retención
//   no presenta ninguna otra autoliquidación. https://sede.agenciatributaria.gob.es/Sede/todas-noticias/2026/diciembre/11/premios-sorteo-loteria-navidad.html
// - Ley 35/2006 del IRPF, disposición adicional 33.ª · DGT V1519-24 (exento único por décimo, prorrateado) · DGT V0237-17 (sin poder demostrar la
//   participación, el reparto se grava como donación: «será una cuestión de prueba») · Ley 29/1987 del ISD, arts. 3.1.b y 5.b.
// Nuevo, consultado el 22-dic-2026:
// - OCU, nota de prensa del 4/12/2026: «En premios grandes compartidos, comprador y participantes deben acudir al banco para identificarse. De lo
//   contrario, el reparto podría considerarse una donación»; «el derecho a cobrar caduca a los tres meses: el 22 de marzo de 2027»; «el premio
//   no tributa en el IRPF, pero sí los rendimientos posteriores». https://www.ocu.org/organizacion/prensa/notas-de-prensa/2026/loterianavidad041226
// - Comunidad de Madrid (Consumo), act. 11/12/2026: identificar a todos y su porcentaje; «no existe una obligación general de otorgar siempre un
//   poder notarial por el mero hecho de compartir un premio»; si se comparte por WhatsApp, «guarde los mensajes»; premios de 2.000 € o más, en
//   entidad financiera colaboradora. https://www.comunidad.madrid/consumo/loteria-navidad-todo-lo-hay-saber
// - COPE, 21/12/2026: los titulares se identifican «acudiendo juntos o mediante un representante con poder notarial» (por eso «si vais todos, no»);
//   límite, 22/03/2027. https://www.cope.es/emisoras/illes-balears/baleares/mallorca/noticias/loteria-navidad-2026-baleares-gastamos-consejos-policia-nacional-no-quedarte-decimo-amigo-20261221_3497351.html
// - Banco de España, 23/12/2025: constancia previa (foto o fotocopia con nombres, DNI y porcentaje); «mensajes o correos claros también ayudan»;
//   de 2.000 € en adelante, solo en entidades autorizadas; tres meses desde el día siguiente al sorteo; ni obligatorio ni recomendable hacer público
//   que te ha tocado. https://clientebancario.bde.es/pcb/es/blog/te-ha-tocado-cinco-claves-para-disfrutar-del-premio-sin-sustos.html
// - Guardia Civil (Cuenca, 7/12/2026): «no publicar imágenes del décimo en redes sociales para evitar duplicados o reclamaciones fraudulentas».
//   https://informacioncuenca.com/la-guardia-civil-de-cuenca-advierte-del-auge-de-fraudes-en-la-loteria-de-navidad-y-detalla-como-blindar-los-decimos-compartidos
// - Premios de 2026 por serie: RTVC, 2026 (Gordo 4 M€, segundo 1,25 M€, tercero 500.000, cuartos 200.000, quintos 60.000; un décimo = 1/10 de la serie).
//   https://rtvc.es/sorteo-navidad-2026-repartira-98-millones-mas-ano-anterior/
// - Las dos personas a medias (50 %), los nombres y los mensajes del móvil son un ejemplo inventado, no una estadística.
const { pildora3d } = require('./tres');
const { VOZ_ELEVEN } = require('./_comun');
const { cuadra } = require('../reels/_comun');

// ——— cuentas ———
const GORDO = 400000, EXENTO = 40000, TIPO = 0.2;
const imp = (p) => Math.max(0, p - EXENTO) * TIPO, neto = (p) => p - imp(p);
cuadra('Gordo al décimo: 4 M€ por serie entre 10', 4e6 / 10, GORDO);
cuadra('«Del resto»: 360.000', GORDO - EXENTO, 360000);
cuadra('«para Hacienda: 72.000»', imp(GORDO), 72000);
cuadra('«a tu cuenta llegan 328.000»', neto(GORDO), 328000);
cuadra('trozo que se lleva Hacienda: 18 % del Gordo', imp(GORDO) / GORDO, 0.18);
// Texto de la publicación
cuadra('segundo: 125.000 → 108.000', neto(125000), 108000);
cuadra('tercero: 50.000 → 48.000', neto(50000), 48000);
cuadra('cuarto, quinto y pedrea: enteros', neto(20000) + neto(6000) + neto(100), 26100);
cuadra('segundo, tercero, cuarto y quinto por décimo (serie ÷ 10)', [1.25e6, 5e5, 2e5, 6e4].map(x => x / 10).join(), '125000,50000,20000,6000');
cuadra('a medias: 164.000 netos cada uno', neto(GORDO) / 2, 164000);
cuadra('a medias, por partes (20.000 exentos cada uno): 164.000', 200000 - (200000 - 20000) * TIPO, 164000);
// Lo que sale en pantalla: 1 moneda = 1.000 €
cuadra('pantalla: 400 monedas = el Gordo', 400 * 1000, GORDO);
cuadra('pantalla: 72 monedas arrancadas = 72.000', 72 * 1000, imp(GORDO));
cuadra('pantalla: 72 de 400 = 18 %', 72 / 400, 0.18);
cuadra('pantalla: quedan 328 monedas', (400 - 72) * 1000, neto(GORDO));
cuadra('pantalla: pared de 20 × 20', 20 * 20, 400);
cuadra('pantalla: 2 filas exentas = 40 monedas = 40.000', 2 * 20 * 1000, EXENTO);
cuadra('pantalla: 1 de cada 5 en 18 filas = 72', 18 * 20 / 5, 72);
cuadra('pantalla: la mitad de 328 monedas = 164', 328 / 2, 164);
// Fechas
cuadra('sorteo: martes 22/12/2026', new Date(Date.UTC(2026, 11, 22)).getUTCDay(), 2);
cuadra('mensajes del móvil: lunes 21/12/2026', new Date(Date.UTC(2026, 11, 21)).getUTCDay(), 1);
cuadra('límite de cobro: lunes 22/03/2027', new Date(Date.UTC(2027, 2, 22)).getUTCDay(), 1);
cuadra('tres meses desde el 23/12/2026 acaban el 22/03/2027', new Date(Date.UTC(2026, 11 + 3, 23) - 864e5).toISOString().slice(0, 10), '2027-03-22');

const TEXTO = `El Gordo de hoy, el 11076, son 400.000 € al décimo, pero a tu cuenta llegan 328.000: Hacienda retiene 72.000 al cobrarlo. 🎄

Lo que no cabía en el vídeo:
• Otros premios, por décimo: el segundo (125.000 €) se queda en 108.000; el tercero (50.000), en 48.000; los cuartos (20.000), los quintos (6.000) y la pedrea se cobran enteros.
• El premio no se declara en la renta. Lo que te rinda después (intereses, dividendos…), sí.
• Menos de 2.000 €, en cualquier administración de lotería; de 2.000 € en adelante, en las entidades financieras autorizadas. Caduca a los tres meses: el 22 de marzo de 2027.

Si lo compartes:
• Id todos, con el DNI, y que quede apuntada la parte de cada uno. A medias: 200.000 € cada uno, 20.000 exentos, 36.000 de impuesto y 164.000 € netos.
• Si cobra uno solo y no podéis demostrar que era de los dos, darte tu parte puede tributar como donación, además del 20 % (consulta V0237-17).
• No hay obligación general de ir al notario. Si alguien no puede ir, el banco puede pedir un poder notarial a quien lo represente.
• Guardad la foto del décimo y los mensajes de antes del sorteo: son vuestra prueba. En privado: la Guardia Civil recomienda no publicar imágenes del décimo en redes.

¿Con quién lo juegas? Mándaselo antes de que vaya a cobrar 👇

Contenido educativo, no es asesoramiento financiero.

Fuentes: Agencia Tributaria (11/12/2026); Ley 35/2006 del IRPF, disposición adicional 33.ª; DGT, consultas V0237-17 y V1519-24; OCU (4/12/2026); Banco de España, Portal del Cliente Bancario (23/12/2025); Comunidad de Madrid, Consumo (11/12/2026); Guardia Civil (7/12/2026). El reparto a medias es un ejemplo. Cálculos propios, 22/12/2026.

#loteriadenavidad #hacienda #finanzaspersonales #educacionfinanciera`;

// La voz lee la segunda grafía de {{pantalla|voz}}: los números en letra y el DNI deletreado.
const GUION = [
  [0, 'El §{whoosh}Gordo §{caja}son {{400.000|cuatrocientos mil}} euros. §A tu cuenta §{ding}llegan *{{328.000|trescientos veintiocho mil}}*.'],
  [1, 'Los primeros {{40.000|cuarenta mil}} §{pop}*no pagan*. §Del resto, §{tic}el {{20 %|veinte por ciento}} §{caja}es para Hacienda: *{{72.000|setenta y dos mil}}*.'],
  [2, '¿Lo compartes? §Que no vaya §{pop}*uno solo* a cobrar.'],
  [3, 'Si el banco §{tic}solo apunta *a uno*, §{caja}para Hacienda el premio *es suyo*, §y darte tu parte puede §{pop}ser *una donación*.'],
  [4, '¿Hace falta notario? §Si vais todos, §{ding}*no*: §{tic}el {{DNI|de ene i}}, §{tic}la parte de cada uno §{pop}y la foto o los mensajes *de antes del sorteo*.'],
  [5, 'Se cobra §{tic}hasta el *{{22|veintidós}} de marzo*. §{whoosh}Y *ni una §{pop}foto* del décimo en redes. §{whoosh}Mándaselo §*a quien juega contigo*.']
];

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .14em; }
  .rt { position: absolute; left: 50%; top: 1300px; padding: 10px 30px 15px; border-radius: 20px; background: rgba(9,14,27,.9); border: 3px solid #e2e8f0;
    color: #fff; font-size: 66px; line-height: 1.1; font-weight: 900; letter-spacing: -.015em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums;
    box-shadow: 0 10px 40px rgba(0,0,0,.45); }
  .rt.p { font-size: 54px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #f87171; } .rt.turq { border-color: #5eead4; }
  .rt .a { color: #ffc95c; } .rt .r { color: #f87171; } .rt .t { color: #5eead4; }
  .rt.sello { border: 6px solid #ef4444; background: rgba(48,7,7,.94); color: #fff; border-radius: 14px; padding: 12px 30px 16px; letter-spacing: .005em; font-size: 74px;
    box-shadow: 0 0 0 4px rgba(48,7,7,.94), 0 0 0 8px rgba(239,68,68,.55), 0 14px 44px rgba(0,0,0,.5); }
  .cnt { position: absolute; left: 0; right: 0; top: 486px; text-align: center; }
  .cnt small { display: block; font-size: 50px; line-height: 1; font-weight: 900; letter-spacing: .1em; color: #ffc95c; text-shadow: 0 3px 18px rgba(0,0,0,.9); }
  .cnt b { display: block; font-size: 168px; line-height: 1.02; font-weight: 900; letter-spacing: -.045em; color: #ffe3a1; font-variant-numeric: tabular-nums; white-space: nowrap;
    text-shadow: 0 0 46px rgba(255,190,70,.55), 0 6px 30px rgba(0,0,0,.95); }
  .cnt small s { text-decoration: none; position: relative; font-size: 64px; letter-spacing: 0; color: #ffc95c; } .cnt small s::after { content: ''; position: absolute; left: -10px; right: -10px; top: 46%; height: 10px; border-radius: 5px; background: #ef4444; transform: rotate(-4deg); }
  .rt.huella { font-size: 92px; padding: 14px 40px 20px; } .velo { position: absolute; left: 0; right: 0; top: 0; height: 640px; background: linear-gradient(to bottom, rgba(8,6,8,.96) 0%, rgba(8,6,8,.94) 74%, rgba(8,6,8,0) 100%); }
  .cnt.neto small { color: #5eead4; } .cnt.neto b { color: #fff; text-shadow: 0 0 46px rgba(94,234,212,.5), 0 6px 30px rgba(0,0,0,.95); }
  .cnt.cae b { color: #ff8f86; }
  .nota { position: absolute; left: 70px; top: 1462px; max-width: 830px; font: 600 24px/1.32 ${MONO}; color: #b6c2d4; background: rgba(7,11,22,.8);
    border-radius: 10px; padding: 6px 14px; opacity: 0; }
`;

// ————————————————————————————————————————————————————————————————————————————————————————————————————————————————
// Mundo 3D propio (se añade al de tres.js): 400 monedas de oro (1 moneda = 1.000 €), el décimo sin número, el móvil, los DNI, el acta del
// notario, la hoja de cobro del banco, el sello «DONACIÓN», el calendario, la señal de prohibido y el avión de papel. Todo se apaga al
// principio de cada fotograma (X.apagar()) y las monedas se pintan al final, de cerca a lejos (X.fin()).
// ————————————————————————————————————————————————————————————————————————————————————————————————————————————————
function mundo() {
  const W = W3, T = W.T, S = W.S, PI = Math.PI, objs = [];
  const AMBH = 0xf5b94a, ROJOH = 0xef4444, TURQH = 0x2dd4bf;
  const grupo = () => { const g = new T.Group(); g.visible = false; g.rotation.order = 'YXZ'; S.add(g); objs.push(g); return g; };
  const mat = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.55, metalness: 0.08 }, o || {}));
  const basico = (tx, o) => new T.MeshBasicMaterial(Object.assign({ map: tx, toneMapped: false }, o || {}));
  const pieza = (g, geo, m, x, y, z) => { const o = new T.Mesh(geo, m); o.position.set(x || 0, y || 0, z || 0); o.castShadow = true; o.receiveShadow = true; g.add(o); return o; };
  const lienzo = (w, h, pintar) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); if (pintar) pintar(x, w, h);
    const tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding; tx.anisotropy = 4; return { c, x, tx, clave: null }; };
  const letra = (x, txt, peso, fs, max, fam) => { fam = fam || 'Inter, sans-serif'; x.font = peso + ' ' + fs + 'px ' + fam; const mw = x.measureText(txt).width; if (max && mw > max) { fs = Math.floor(fs * max / mw); x.font = peso + ' ' + fs + 'px ' + fam; } return fs; };
  const caja = (x, a, b, w, h, r, fill, stroke, lw) => { x.beginPath(); x.roundRect(a, b, w, h, r); if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw || 4; x.stroke(); } };
  const pon = (g, o) => { g.visible = true; g.position.set(o.x || 0, o.y || 0, o.z || 0); g.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); g.scale.setScalar(Math.max(0.001, o.esc == null ? 1 : o.esc)); };

  // ——— luces: ambiente frío (0) o de oro (1), apagón con foco y una luz cálida de oro ———
  const LUCES = S.children.filter(o => o.isHemisphereLight || o.isDirectionalLight).map(l => [l, l.intensity, l.color.clone()]);
  const REJ = S.children.find(o => o.type === 'GridHelper'), SUE = S.children.find(o => o.isMesh && o.geometry.parameters && o.geometry.parameters.width === 240);
  const FRIO = { fondo: S.background.clone(), suelo: SUE.material.color.clone() }, CAL = { fondo: new T.Color(0x0b0706), suelo: new T.Color(0x2b1a0b), luz: [0xd8b48a, 0xffdcae, 0xff9a3a].map(c => new T.Color(c)), k: [0.9, 0.62, 1.3] };
  const foco = new T.SpotLight(0xffd7a0, 0, 24, 0.36, 0.6, 1.1); foco.position.set(0, 9, 1.5); S.add(foco); S.add(foco.target);
  function ambiente(k, f) { f = f == null ? 1 : f; S.background.copy(FRIO.fondo).lerp(CAL.fondo, k); S.fog.color.copy(S.background); SUE.material.color.copy(FRIO.suelo).lerp(CAL.suelo, k);
    LUCES.forEach(([l, i0, c0], i) => { l.color.copy(c0).lerp(CAL.luz[i], k); l.intensity = i0 * (1 + (CAL.k[i] - 1) * k) * f; }); if (REJ) REJ.visible = f > 0.5 && k < 0.5; }
  function luzFoco(i, x, z) { foco.intensity = i; foco.target.position.set(x, 0, z); foco.position.set(x, 9, z + 1.5); }
  const oroL = new T.PointLight(0xffb84a, 0, 14, 1.5); S.add(oroL);
  function luzOro(i, x, y, z, hex) { oroL.intensity = i; oroL.position.set(x, y, z); oroL.color.copy(W.color(hex == null ? 0xffb84a : hex)); }

  // ——— halos ———
  const haloTx = lienzo(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }).tx;
  const halos = Array.from({ length: 8 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: haloTx, color: 0xfff1d0, blending: T.AdditiveBlending, depthWrite: false, transparent: true })); s.visible = false; S.add(s); return s; });
  function halo(i, o) { const s = halos[i]; s.visible = (o.op || 0) > 0.01; s.position.set(o.x, o.y, o.z); const al = o.esc || 1; s.scale.set(al * (o.ancho || 1), o.libre || o.y < 0.6 ? al : Math.min(al, 2.15 * o.y), 1);   // el resplandor se apaga antes de tocar el suelo (sin línea de corte)
     s.material.opacity = Math.min(1, o.op || 0); s.material.color.copy(W.color(o.color == null ? 0xffcf5a : o.color)); }

  // ——— 400 monedas de oro (instancias) ———
  const NM = 400, RM = 0.27, HM = 0.075;
  const perfil = [[0, 0.36], [0.78, 0.36], [0.78, 0.36], [0.83, 0.5], [0.95, 0.5], [1, 0.38], [1, -0.38], [0.95, -0.5], [0.83, -0.5], [0.78, -0.36], [0.78, -0.36], [0, -0.36]].reverse().map(([r, y]) => new T.Vector2(r * RM, y * HM));
  const geoM = new T.LatheGeometry(perfil, 30);
  { const P = geoM.attributes.position, U = geoM.attributes.uv; for (let i = 0; i < P.count; i++) { const sg = P.getY(i) >= 0 ? 1 : -1; U.setXY(i, 0.5 + sg * P.getX(i) / (2.02 * RM), 0.5 - P.getZ(i) / (2.02 * RM)); } }
  const caraM = lienzo(256, 256, (x) => {
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, 256, 256);
    for (let k = 0; k < 90; k++) { const a = k / 90 * 2 * PI; x.strokeStyle = k % 2 ? '#8f8f8f' : '#ffffff'; x.lineWidth = 9; x.beginPath(); x.moveTo(128 + 121 * Math.cos(a), 128 + 121 * Math.sin(a)); x.lineTo(128 + 130 * Math.cos(a), 128 + 130 * Math.sin(a)); x.stroke(); }
    x.fillStyle = '#d2d2d2'; x.beginPath(); x.arc(128, 128, 99, 0, 2 * PI); x.fill();
    x.strokeStyle = '#7d7d7d'; x.lineWidth = 5; x.beginPath(); x.arc(128, 128, 99, 0, 2 * PI); x.stroke();
    x.font = '900 158px Inter, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = '#ffffff'; x.fillText('€', 121, 131); x.fillStyle = '#4e4e4e'; x.fillText('€', 129, 139); x.fillStyle = '#9a9a9a'; x.fillText('€', 125, 135);
  });
  // Estudio pintado (equirrectangular): cajas de luz cálidas arriba y a los lados; el metal lo refleja y brilla al moverse.
  const estudio = lienzo(512, 256, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#6b5536'); g.addColorStop(0.45, '#2c2117'); g.addColorStop(0.55, '#120d09'); g.addColorStop(1, '#241607'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    const luz = (a, b, an, al, c) => { x.fillStyle = c; x.filter = 'blur(5px)'; x.fillRect(a, b, an, al); x.filter = 'none'; };
    luz(30, 26, 70, 60, '#fff6df'); luz(150, 10, 60, 70, '#ffffff'); luz(262, 30, 86, 56, '#fff2cf'); luz(398, 14, 74, 74, '#ffffff'); luz(214, 60, 26, 60, '#ffd98a'); luz(478, 70, 30, 50, '#ffd98a'); luz(110, 96, 30, 26, '#d8f7ff'); luz(330, 100, 40, 20, '#ffe7b0');
  });
  estudio.tx.mapping = T.EquirectangularReflectionMapping;
  const mM = new T.MeshStandardMaterial({ color: 0xffffff, map: caraM.tx, metalness: 1, roughness: 0.27, envMap: estudio.tx, envMapIntensity: 1.5 });
  mM.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n#ifdef USE_COLOR\n totalEmissiveRadiance += vColor.rgb * texture2D(map, vUv).r * mix(0.5, 0.12, smoothstep(0.1, 0.42, vColor.r * vColor.g));\n#endif'); };
  const inst = new T.InstancedMesh(geoM, mM, NM); inst.castShadow = true; inst.receiveShadow = true; inst.frustumCulled = false; inst.count = 0;
  for (let i = 0; i < NM; i++) inst.setColorAt(i, new T.Color(0xffb938)); S.add(inst);
  const cola = []; let nMon = 0; for (let i = 0; i < NM; i++) cola.push({ p: new T.Vector3(), q: new T.Quaternion(), e: 1, c: new T.Color(), d: 0 });
  const ORO = 0xffb938;
  // Una moneda más en este fotograma: posición, orientación (Quaternion), escala y color (mezcla de a → b con u).
  function mon(x, y, z, q, e, a, b, u) { if (nMon >= NM) return; const m = cola[nMon++]; m.p.set(x, y, z); m.q.copy(q); m.e = e; m.c.copy(W.color(a == null ? ORO : a)); if (b != null && u > 0) m.c.lerp(W.color(b), Math.min(1, u)); }
  const _M = new T.Matrix4(), _S = new T.Vector3();
  function fin() {
    const L = cola.slice(0, nMon); L.forEach(m => { m.d = m.p.distanceToSquared(W.cam.position); }); L.sort((a, b) => a.d - b.d);
    L.forEach((m, i) => { _S.setScalar(Math.max(0.001, m.e)); _M.compose(m.p, m.q, _S); inst.setMatrixAt(i, _M); inst.setColorAt(i, m.c); });
    inst.count = nMon; inst.visible = nMon > 0; inst.instanceMatrix.needsUpdate = true; inst.instanceColor.needsUpdate = true;
  }

  // Montón de n monedas (capas en espiral de girasol, las de fuera se inclinan con la ladera). k: escala.
  function monton(n, k) {
    k = k || 1; const f = Math.pow(n / 400, 1 / 3), R0 = 1.78 * f, H = 2.3 * f, capas = Math.max(5, Math.round(17 * f));
    let sm = 11; const az = () => { sm = (sm * 1664525 + 1013904223) % 4294967296; return sm / 4294967296; };
    const R = (y) => R0 * Math.pow(Math.max(0, 1 - y / H), 0.72), yc = (j) => (j + 0.3) * H / capas;
    const w = Array.from({ length: capas }, (_, j) => Math.pow(R(yc(j)), 2)), sw = w.reduce((a, b) => a + b, 0), nn = w.map(v => Math.max(1, Math.round(n * v / sw)));
    let d = n - nn.reduce((a, b) => a + b, 0); for (let j = 0; d !== 0; j = (j + 1) % capas) { const s_ = Math.sign(d); if (nn[j] + s_ > 0) { nn[j] += s_; d -= s_; } }
    const out = [], q1 = new T.Quaternion(), q2 = new T.Quaternion(), ej = new T.Vector3(), Y = new T.Vector3(0, 1, 0);
    nn.forEach((m, j) => { const Rj = R(yc(j)); for (let i = 0; i < m; i++) {
      const u = Math.sqrt((i + 0.5) / m), r = Rj * u, th = i * 2.399963 + j * 1.71 + 0.25 * az(), al = (0.3 + 0.68 * Math.min(1, yc(j) / 0.7)) * Math.pow(u, 3) + 0.3 * (az() - 0.5);
      ej.set(Math.cos(th), 0, -Math.sin(th)); q1.setFromAxisAngle(ej, al); ej.set(az() - 0.5, 0, az() - 0.5).normalize(); q2.setFromAxisAngle(ej, 0.3 * (az() - 0.5));
      const q = q1.clone().multiply(q2); q2.setFromAxisAngle(Y, th + (az() - 0.5) * 1.5); q.multiply(q2);
      out.push({ x: k * r * Math.sin(th), y: k * Math.max(0.045 + 0.27 * Math.abs(Math.sin(al)), yc(j) + (az() - 0.5) * 0.07), z: k * r * Math.cos(th), q, th: Math.atan2(Math.sin(th), Math.cos(th)), r: k * r, az: az(), k });
    } });
    // rango: 0 = la de más arriba, 1 = la de más abajo (para que salgan de arriba abajo)
    out.map((o, i) => [o.y, i]).sort((a, b) => b[0] - a[0]).forEach(([, i], pos) => { out[i].rango = pos / (n - 1); });
    return out;
  }
  const M400 = monton(400, 1);
  // El trozo de Hacienda: las 72 monedas (18 %) de un sector de 64,8° del flanco derecho (el mordisco se nota en la silueta).
  const THC = 0.92;
  const difA = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
  M400.map((o, i) => [difA(o.th, THC), i]).sort((a, b) => a[0] - b[0]).slice(0, 72).forEach(([, i]) => { M400[i].tajo = true; });
  M400.forEach(o => { o.herida = o.tajo ? 0 : Math.max(0, 1 - (difA(o.th, THC) - 0.18 * PI) / 0.42) * (o.r < 1.75 ? 1 : 0); });
  const trozo = M400.filter(o => o.tajo), CT = ['x', 'y', 'z'].map(c => trozo.reduce((a, o) => a + o[c], 0) / trozo.length);
  // Lluvia: las 34 de más arriba que no son del trozo caen todavía en el fotograma 0 y se posan antes de 0,42 s.
  M400.filter(o => !o.tajo && o.rango < 0.3).slice(-46).forEach((o, i, a) => { o.cae = -0.12 + 0.56 * ((i * 7) % a.length) / a.length; });
  const M328 = monton(328, 1), M164 = monton(164, 1), ORD328 = M328.map((o, i) => [o.rango, i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);

  // Pared de 20 × 20 (de cara a la cámara): filas 0–1, exentas; en las otras 18, una de cada cinco columnas es de Hacienda.
  const PASO = 0.205, PARED = Array.from({ length: 400 }, (_, i) => { const col = i % 20, fila = Math.floor(i / 20); return { x: (col - 9.5) * PASO, y: 0.45 + fila * PASO, col, fila, exenta: fila < 2, hac: fila >= 2 && col % 5 === 2 }; });
  // La moneda i de la pared sale de la i-ésima más baja del montón
  const ORDEN = M400.map((o, i) => [o.y, i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const QW = new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), PI / 2);

  // Planos del corte (dos láminas de luz en los bordes del trozo)
  const corteTx = lienzo(128, 256, (x, w, h) => { x.filter = 'blur(12px)'; const g = x.createLinearGradient(0, h, 0, 0); g.addColorStop(0, 'rgba(255,255,255,.2)'); g.addColorStop(0.25, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,.25)'); x.fillStyle = g; x.beginPath(); x.ellipse(w / 2, h * 0.55, w * 0.3, h * 0.38, 0, 0, 2 * PI); x.fill(); }).tx;
  const cortes = [-1, 1].map(sg => { const p = new T.Mesh(new T.PlaneGeometry(1.95, 2.9), new T.MeshBasicMaterial({ map: corteTx, color: 0xff5a4a, transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, toneMapped: false }));
    const a = THC + sg * 0.18 * PI; p.position.set(0.95 * Math.sin(a), 1.4, 0.95 * Math.cos(a)); p.rotation.y = a - PI / 2; p.visible = false; S.add(p); return p; });
  function corte(op) { cortes.forEach(p => { p.visible = op > 0.01; p.material.opacity = op; }); }

  // ——— el décimo (diseño genérico y sin número: el vídeo vale salga el que salga) ———
  function pintaDecimo(x, w, h, tapado) {
    x.fillStyle = '#f7f1e3'; x.fillRect(0, 0, w, h); x.strokeStyle = '#cdbb92'; x.lineWidth = w * 0.006; x.strokeRect(w * 0.018, h * 0.207, w * 0.964, h * 0.757);
    x.fillStyle = '#7f1d1d'; x.fillRect(0, 0, w, h * 0.18); x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.textBaseline = 'middle'; letra(x, 'LOTERÍA DE NAVIDAD', '800', w * 0.051); x.fillText('LOTERÍA DE NAVIDAD', w / 2, h * 0.096);
    x.fillStyle = '#5b6474'; letra(x, 'SORTEO DEL 22-12-2026', '700', w * 0.03, 0, 'DejaVu Sans Mono, monospace'); x.fillText('SORTEO DEL 22-12-2026', w / 2, h * 0.285);
    if (tapado) { let s_ = 5; const az = () => { s_ = (s_ * 1664525 + 1013904223) % 4294967296; return s_ / 4294967296; }; const c = w * 0.042;   // número tapado (mosaico)
      for (let a = 0; a < 15; a++) for (let b = 0; b < 5; b++) { const v = Math.round(60 + 150 * az()); x.fillStyle = 'rgb(' + v + ',' + v + ',' + (v + 12) + ')'; x.fillRect(w * 0.185 + a * c, h * 0.375 + b * c * 0.98, c + 1, c + 1); } }
    else { x.fillStyle = '#b45309'; letra(x, 'EL GORDO', '900', w * 0.19, w * 0.86); x.fillText('EL GORDO', w / 2, h * 0.565); }
    caja(x, w * 0.045, h * 0.777, w * 0.19, h * 0.164, h * 0.082, '#e0ad45'); x.fillStyle = '#1a1205'; letra(x, '20 €', '900', w * 0.056); x.fillText('20 €', w * 0.14, h * 0.863);
    x.fillStyle = '#5b6474'; letra(x, 'UN DÉCIMO', '700', w * 0.027, 0, 'DejaVu Sans Mono, monospace'); x.textAlign = 'right'; x.fillText('UN DÉCIMO', w * 0.955, h * 0.863); x.textAlign = 'center';
  }
  const decL = lienzo(1024, 512, (x, w, h) => pintaDecimo(x, w, h, false)), decT = document.createElement('canvas'); decT.width = 1024; decT.height = 512; pintaDecimo(decT.getContext('2d'), 1024, 512, true);
  const decG = grupo(), mCanto = new T.MeshBasicMaterial({ color: 0xd9ccaa, toneMapped: false });
  pieza(decG, new T.BoxGeometry(1.2, 0.6, 0.012), [mCanto, mCanto, mCanto, mCanto, basico(decL.tx), new T.MeshBasicMaterial({ color: 0xece3cd, toneMapped: false })]);
  const decimo = (o) => pon(decG, o);

  // ——— sello de caucho rojo (el de es-decimo-compartido: guiño) ———
  const selG = grupo(), mRojo = mat(ROJOH, { emissive: ROJOH, emissiveIntensity: 0.4, roughness: 0.4 });
  pieza(selG, new T.BoxGeometry(1.5, 0.1, 0.6), mat(0x4a0b0b, { roughness: 0.85 }), 0, 0.05, 0); pieza(selG, new T.BoxGeometry(1.58, 0.26, 0.68), mRojo, 0, 0.23, 0);
  pieza(selG, new T.CylinderGeometry(0.1, 0.13, 0.62, 20), mRojo, 0, 0.67, 0); pieza(selG, new T.SphereGeometry(0.22, 24, 16), mRojo, 0, 1.06, 0);
  function sello(o) { pon(selG, o); selG.scale.y *= o.aplasta || 1; }
  // ——— móvil genérico (1 × 2,06 m a escala 1) con pantalla dibujada: 'ingreso', 'chat' y 'post' ———
  const movG = grupo();
  { const w = 0.5, h = 1.03, r = 0.13, f = new T.Shape(); f.moveTo(-w + r, -h); f.lineTo(w - r, -h); f.absarc(w - r, -h + r, r, -PI / 2, 0, false); f.lineTo(w, h - r); f.absarc(w - r, h - r, r, 0, PI / 2, false); f.lineTo(-w + r, h); f.absarc(-w + r, h - r, r, PI / 2, PI, false); f.lineTo(-w, -h + r); f.absarc(-w + r, -h + r, r, PI, 1.5 * PI, false);
    const geo = new T.ExtrudeGeometry(f, { depth: 0.06, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 3, curveSegments: 10 }); geo.translate(0, 0, -0.03); pieza(movG, geo, mat(0x1b2436, { roughness: 0.3, metalness: 0.55, envMap: estudio.tx, envMapIntensity: 0.8 })); }
  const monL = lienzo(128, 128, (x) => { const g = x.createRadialGradient(46, 40, 6, 64, 64, 64); g.addColorStop(0, '#fff3c4'); g.addColorStop(0.45, '#ffc94f'); g.addColorStop(1, '#a86a0c'); x.fillStyle = g; x.beginPath(); x.arc(64, 64, 61, 0, 2 * PI); x.fill(); x.strokeStyle = '#8a5508'; x.lineWidth = 5; x.beginPath(); x.arc(64, 64, 46, 0, 2 * PI); x.stroke(); x.fillStyle = '#7c4a06'; x.textAlign = 'center'; x.textBaseline = 'middle'; letra(x, '€', '900', 66); x.fillText('€', 63, 67); }).c;
  const pan = lienzo(720, 1484), panM = new T.Mesh(new T.PlaneGeometry(0.94, 0.94 * 1484 / 720), basico(pan.tx, { transparent: true })); panM.position.z = 0.047; movG.add(panM);
  const eur = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €';
  const corazon = (x, cx, cy, r, c) => { x.fillStyle = c; x.beginPath(); x.moveTo(cx, cy + r * 0.95); x.bezierCurveTo(cx - r * 1.7, cy - r * 0.2, cx - r * 0.85, cy - r * 1.25, cx, cy - r * 0.42); x.bezierCurveTo(cx + r * 0.85, cy - r * 1.25, cx + r * 1.7, cy - r * 0.2, cx, cy + r * 0.95); x.fill(); };
  function pantalla(o) {
    const cl = JSON.stringify(o); if (cl === pan.clave) return; pan.clave = cl; const x = pan.x, w = 720, h = 1484;
    x.globalAlpha = 1; x.clearRect(0, 0, w, h); x.save(); x.beginPath(); x.roundRect(0, 0, w, h, 84); x.clip(); x.textBaseline = 'middle';
    if (o.tipo === 'ingreso') {
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0f766e'); g.addColorStop(0.6, '#0b3b3f'); g.addColorStop(1, '#07202a'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.textAlign = 'center'; x.fillStyle = '#ccfbf1'; letra(x, 'TU CUENTA', '900', 92, 600); x.fillText('TU CUENTA', w / 2, 176);
      const N = Math.round(o.n * 70); for (let i = 0; i < N; i++) { const fila = Math.floor(i / 7), c = i % 7; x.drawImage(monL, -56 + c * 108 + (fila % 2 ? 54 : 0), h - 126 - fila * 96, 120, 120); }
      if (o.ok > 0) { x.save(); x.translate(w / 2, 790); x.scale(o.ok, o.ok); caja(x, -316, -150, 632, 300, 48, '#ffffff'); x.fillStyle = '#0d9488'; x.beginPath(); x.arc(0, -46, 68, 0, 2 * PI); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 20; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(-32, -45); x.lineTo(-8, -20); x.lineTo(35, -72); x.stroke(); x.fillStyle = '#0f766e'; letra(x, 'INGRESADO', '900', 92, 560); x.fillText('INGRESADO', 0, 86); x.restore(); }
    } else if (o.tipo === 'chat') {
      x.fillStyle = '#0d1626'; x.fillRect(0, 0, w, h); x.fillStyle = '#1a2740'; x.fillRect(0, 0, w, 178); x.fillStyle = '#2dd4bf'; x.beginPath(); x.arc(112, 108, 48, 0, 2 * PI); x.fill(); x.textAlign = 'center'; x.fillStyle = '#04201c'; letra(x, 'L', '900', 58); x.fillText('L', 112, 112);
      x.textAlign = 'left'; x.fillStyle = '#fff'; letra(x, 'Luis', '800', 60); x.fillText('Luis', 190, 108);
      const f = o.fecha || 0; caja(x, 170, 216, 380, 84, 30, f ? '#f5b94a' : '#22314f'); x.textAlign = 'center'; x.fillStyle = f ? '#1a1205' : '#cbd5e1'; letra(x, 'LUN, 21 DIC', '900', 52); x.fillText('LUN, 21 DIC', 360, 260);
      const burb = (k, y, hh, mio, fn) => { const p = Math.max(0, Math.min(1, o.n - k)); if (p <= 0.02) return; x.save(); const ax = mio ? w - 34 : 34; x.translate(ax, y); x.scale(p, p); x.translate(-ax, -y); caja(x, mio ? 100 : 34, y, w - 134, hh, 40, mio ? '#0f766e' : '#26344f'); fn(mio ? 100 : 34, y); x.restore(); };
      burb(0, 332, 470, true, (a, y) => { x.save(); x.beginPath(); x.roundRect(a + 20, y + 20, 546, 273, 26); x.clip(); x.drawImage(decT, a + 20, y + 20, 546, 273); x.restore(); x.textAlign = 'left'; x.fillStyle = '#fff'; letra(x, 'Este, a medias:', '700', 58); x.fillText('Este, a medias:', a + 32, y + 344); letra(x, '50 % tú, 50 % yo', '900', 62, 530); x.fillText('50 % tú, 50 % yo', a + 32, y + 416); });
      burb(1, 836, 220, false, (a, y) => { x.textAlign = 'left'; x.fillStyle = '#fff'; letra(x, '¡Hecho! Te mando', '700', 58); x.fillText('¡Hecho! Te mando', a + 32, y + 72); letra(x, 'mis 10 €', '900', 62); x.fillText('mis 10 €', a + 32, y + 148); });
      caja(x, 34, h - 160, w - 68, 104, 52, '#1a2740');
    } else {   // post
      const gris = o.gris || 0; x.fillStyle = '#0b1222'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#f5b94a'; x.beginPath(); x.arc(100, 150, 50, 0, 2 * PI); x.fill(); x.textAlign = 'left'; x.fillStyle = '#fff'; letra(x, 'Tu perfil', '800', 56); x.fillText('Tu perfil', 176, 134); x.fillStyle = '#94a3b8'; letra(x, 'ahora mismo', '600', 38); x.fillText('ahora mismo', 176, 184);
      const g = x.createLinearGradient(0, 240, w, 960); g.addColorStop(0, '#b91c1c'); g.addColorStop(1, '#f59e0b'); x.fillStyle = g; x.fillRect(0, 240, w, 760);
      let s_ = 21; const az = () => { s_ = (s_ * 1664525 + 1013904223) % 4294967296; return s_ / 4294967296; }; for (let k = 0; k < 70; k++) { x.save(); x.translate(az() * w, 240 + az() * 760); x.rotate(az() * 6); x.fillStyle = ['#ffe3a1', '#5eead4', '#ffffff', '#fda4af'][k % 4]; x.fillRect(-9, -5, 18, 10); x.restore(); }
      x.textAlign = 'center'; x.fillStyle = '#fff'; letra(x, '¡NOS HA TOCADO!', '900', 92, 650); x.fillText('¡NOS HA TOCADO!', w / 2, 340); x.save(); x.translate(w / 2, 660); x.rotate(-0.09); x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 30; x.drawImage(decT, -320, -160, 640, 320); x.restore();
      corazon(x, 92, 1082, 40, '#f43f5e'); x.textAlign = 'left'; x.fillStyle = '#fff'; letra(x, String(o.n || 0) + ' me gusta', '900', 56); x.fillText(eur(o.n || 0).replace(' €', '') + ' me gusta', 160, 1084);
      x.fillStyle = 'rgba(148,163,184,.3)'; [1170, 1240, 1310].forEach((y, k) => { x.beginPath(); x.roundRect(48, y, w - 96 - k * 120, 36, 18); x.fill(); });
      if (gris > 0) { x.fillStyle = 'rgba(8,11,20,' + 0.5 * gris + ')'; x.fillRect(0, 0, w, h); }
    }
    x.restore(); pan.tx.needsUpdate = true;
  }
  function movil(o) { pon(movG, o); pantalla(o.p); }

  // ——— DNI (tarjeta genérica con los datos tapados) ———
  function tarjeta(nombre, letraF, color) {
    return lienzo(760, 480, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#e0f2fe'); g.addColorStop(0.55, '#fdf2f8'); g.addColorStop(1, '#dbeafe'); caja(x, 0, 0, w, h, 40, g);
      x.strokeStyle = 'rgba(59,130,246,.18)'; x.lineWidth = 3; for (let k = 0; k < 12; k++) { x.beginPath(); for (let a = 0; a <= w; a += 20) x.lineTo(a, 110 + k * 30 + 14 * Math.sin(a / 70 + k * 0.6)); x.stroke(); }
      caja(x, 0, 0, w, 104, [40, 40, 0, 0], '#1e3a5f'); x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.textAlign = 'left'; letra(x, 'DNI', '900', 84); x.fillText('DNI', 36, 56);
      caja(x, 36, 138, 214, 284, 18, '#cbd5e1'); x.fillStyle = color; x.beginPath(); x.arc(143, 238, 58, 0, 2 * PI); x.fill(); x.save(); x.beginPath(); x.roundRect(36, 138, 214, 284, 18); x.clip(); x.beginPath(); x.ellipse(143, 404, 98, 92, 0, 0, 2 * PI); x.fill(); x.restore();
      x.fillStyle = '#0f172a'; letra(x, nombre, '900', 92, 440); x.fillText(nombre, 290, 200); x.fillStyle = '#475569'; letra(x, '••••••••-' + letraF, '800', 58, 440, 'DejaVu Sans Mono, monospace'); x.fillText('••••••••-' + letraF, 290, 304);
      x.fillStyle = 'rgba(71,85,105,.4)'; [372, 410].forEach((y, k) => { x.beginPath(); x.roundRect(290, y, 380 - 110 * k, 18, 9); x.fill(); }); }).tx;
  }
  const dnis = [tarjeta('LUIS', 'K', '#d97706'), tarjeta('ANA', 'W', '#0d9488')].map(tx => { const g = grupo(); const p = new T.Mesh(new T.PlaneGeometry(0.86, 0.543), basico(tx, { transparent: true, side: T.DoubleSide })); p.castShadow = true; g.add(p); return g; });
  const dni = (i, o) => pon(dnis[i], o);

  // ——— acta del notario (pergamino con sello de lacre) ———
  const actG = grupo(), actL = lienzo(640, 860, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#fbf3dc'); g.addColorStop(1, '#eadbb4'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.strokeStyle = '#a8874a'; x.lineWidth = 10; x.strokeRect(24, 24, w - 48, h - 48); x.lineWidth = 3; x.strokeRect(42, 42, w - 84, h - 84);
    x.fillStyle = '#3b2a12'; x.textAlign = 'center'; x.textBaseline = 'middle'; letra(x, 'NOTARIO', '900', 118, 520); x.fillText('NOTARIO', w / 2, 142); x.fillStyle = '#7c6231'; letra(x, 'ACTA', '800', 56); x.fillText('ACTA', w / 2, 230);
    x.fillStyle = 'rgba(59,42,18,.5)'; for (let k = 0; k < 8; k++) { x.beginPath(); x.roundRect(86, 296 + k * 40, k === 7 ? 250 : w - 172, 13, 6); x.fill(); } });
  pieza(actG, new T.BoxGeometry(1.1, 1.478, 0.014), [mCanto, mCanto, mCanto, mCanto, basico(actL.tx), mCanto]);
  { const lac = pieza(actG, new T.CylinderGeometry(0.17, 0.19, 0.06, 22), mat(0xb91c1c, { roughness: 0.32, metalness: 0.1, emissive: 0x7f1d1d, emissiveIntensity: 0.5 }), 0.26, -0.47, 0.035); lac.rotation.x = PI / 2; const an = pieza(actG, new T.TorusGeometry(0.115, 0.016, 8, 26), mat(0xdc2626, { roughness: 0.3 }), 0.26, -0.47, 0.068); an.castShadow = false;
    [-0.05, 0.05].forEach((dx, k) => { const c = pieza(actG, new T.PlaneGeometry(0.075, 0.3), mat(0x991b1b, { side: T.DoubleSide }), 0.26 + dx, -0.68, 0.02); c.rotation.z = k ? 0.16 : -0.16; }); }
  const acta = (o) => pon(actG, o);

  // ——— hoja de cobro del banco: «GANADORES: 1» ———
  const hojG = grupo(), hojL = lienzo(760, 980);
  pieza(hojG, new T.BoxGeometry(1.2, 1.55, 0.05), mat(0x4a3420, { roughness: 0.7 }), 0, 0, -0.035); { const cl = pieza(hojG, new T.BoxGeometry(0.42, 0.13, 0.09), mat(0xb8c2d0, { metalness: 0.7, roughness: 0.3, envMap: estudio.tx }), 0, 0.76, 0.02); cl.castShadow = true; }
  const hojP = new T.Mesh(new T.PlaneGeometry(1.1, 1.1 * 980 / 760), basico(hojL.tx)); hojP.position.set(0, -0.02, 0.004); hojG.add(hojP);
  function pintaCobro(e) {
    const cl = e.letras + '|' + Math.round(e.circ * 20) + '|' + e.uno; if (cl === hojL.clave) return; hojL.clave = cl; const x = hojL.x, w = 760, h = 980;
    x.fillStyle = '#fbfbf7'; x.fillRect(0, 0, w, h); x.fillStyle = '#0f172a'; x.fillRect(0, 0, w, 150); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; letra(x, 'COBRO DEL PREMIO', '900', 72, 660); x.fillText('COBRO DEL PREMIO', w / 2, 88);
    x.textAlign = 'left'; x.fillStyle = '#64748b'; letra(x, 'QUIÉN COBRA', '800', 44); x.fillText('QUIÉN COBRA', 54, 226); x.textAlign = 'right'; x.fillText('PARTE', w - 54, 226);
    [330, 470, 610].forEach((y, k) => { x.strokeStyle = '#cbd5e1'; x.lineWidth = 4; x.beginPath(); x.moveTo(54, y + 52); x.lineTo(w - 54, y + 52); x.stroke(); x.textAlign = 'left'; x.fillStyle = k ? '#cbd5e1' : '#0f172a'; letra(x, (k + 1) + '.', '900', 74); x.fillText((k + 1) + '.', 54, y); });
    x.fillStyle = '#1d4ed8'; x.font = 'italic 800 86px Inter, sans-serif'; x.fillText('Luis'.slice(0, e.letras), 150, 328); if (e.letras >= 5) { x.textAlign = 'right'; x.fillStyle = '#b45309'; letra(x, '100 %', '900', 82); x.fillText('100 %', w - 54, 328); }
    if (e.uno) { caja(x, 54, 744, w - 108, 176, 26, '#fee2e2', '#dc2626', 8); x.textAlign = 'center'; x.fillStyle = '#b91c1c'; letra(x, '1 GANADOR', '900', 108, 580); x.fillText('1 GANADOR', w / 2, 836); }
    if (e.circ > 0) { x.strokeStyle = '#dc2626'; x.lineWidth = 13; x.lineCap = 'round'; x.beginPath(); x.ellipse(w / 2, 328, 356, 74, -0.03, -2.6, -2.6 + 2 * PI * e.circ); x.stroke(); }
    hojL.tx.needsUpdate = true;
  }
  function cobro(o) { pon(hojG, o); pintaCobro(o.e); }

  // ——— calendario de taco (de extenso-devolucion-es.js): DIC → ENE → FEB → 22 de marzo ———
  const calG = grupo(); pieza(calG, new T.BoxGeometry(1.18, 0.2, 0.32), mat(0x1f2937, { roughness: 0.5 }), 0, 0.1, -0.06);
  [-0.3, 0.3].forEach(x => { const r = pieza(calG, new T.TorusGeometry(0.075, 0.018, 8, 22), mat(0xaab4c3, { metalness: 0.6, roughness: 0.3 }), x, 0.0, 0.02); r.rotation.y = PI / 2; });
  pieza(calG, new T.BoxGeometry(1.0, 1.15, 0.07), mat(0xd5dbe3), 0, -0.575, -0.045);
  const geoHoja = new T.PlaneGeometry(1.0, 1.15); geoHoja.translate(0, -0.575, 0);
  const hFija = new T.Mesh(geoHoja, new T.MeshBasicMaterial({ toneMapped: false })); hFija.position.z = -0.008; calG.add(hFija); const piv = new T.Group(); piv.position.z = 0.004; calG.add(piv);
  const hVuela = new T.Mesh(geoHoja, new T.MeshBasicMaterial({ toneMapped: false })); piv.add(hVuela); const hDorso = new T.Mesh(geoHoja, new T.MeshBasicMaterial({ color: 0xb4bdc9, toneMapped: false })); hDorso.rotation.y = PI; piv.add(hDorso);
  const HOJAS = [['DIC 2026', '22', 'SORTEO', '#b91c1c', '#f5b94a', '#1a1205'], ['ENE 2027', '22', '', '#475569'], ['FEB 2027', '22', '', '#475569'], ['MAR 2027', '22', 'ÚLTIMO DÍA', '#0f766e', '#2dd4bf', '#04201c']].map(([cab, num, eti, c1, c2, c3]) => lienzo(512, 590, (x, w, h) => {
    x.fillStyle = '#f8fafc'; x.fillRect(0, 0, w, h); x.fillStyle = c1; x.fillRect(0, 0, w, 126); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; letra(x, cab, '900', 78, 450); x.fillText(cab, w / 2, 68);
    x.fillStyle = '#0f172a'; letra(x, num, '900', 290); x.fillText(num, w / 2, eti ? 296 : 350); if (eti) { caja(x, 30, 446, 452, 116, 26, c2); x.fillStyle = c3; letra(x, eti, '900', 80, 410); x.fillText(eti, w / 2, 508); } }).tx);
  function calendario(o) { pon(calG, o); if (hFija.material.map !== HOJAS[o.abajo]) { hFija.material.map = HOJAS[o.abajo]; hFija.material.needsUpdate = true; } const v = o.hoja != null; hVuela.visible = hDorso.visible = v; if (v) { if (hVuela.material.map !== HOJAS[o.hoja]) { hVuela.material.map = HOJAS[o.hoja]; hVuela.material.needsUpdate = true; } piv.rotation.x = -PI * o.a; } }

  // ——— señal de prohibido y avión de papel ———
  const proG = grupo(); pieza(proG, new T.TorusGeometry(0.62, 0.085, 14, 44), mRojo); { const b = pieza(proG, new T.BoxGeometry(1.2, 0.16, 0.1), mRojo); b.rotation.z = -PI / 4; }
  const prohibido = (o) => pon(proG, o);
  const aviG = grupo(); { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, 0, 0.55, -0.36, 0.05, -0.35, -0.05, 0, -0.35, 0, 0, 0.55, 0.05, 0, -0.35, 0.36, 0.05, -0.35, 0, 0, 0.55, -0.05, 0, -0.35, 0, -0.17, -0.3, 0, 0, 0.55, 0, -0.17, -0.3, 0.05, 0, -0.35], 3)); g.computeVertexNormals();
    pieza(aviG, g, mat(0xe6fffb, { side: T.DoubleSide, emissive: TURQH, emissiveIntensity: 0.55, roughness: 0.5 })); }
  const avion = (o) => pon(aviG, o);

  function apagar() { objs.forEach(g => { g.visible = false; }); halos.forEach(m => { m.visible = false; }); corte(0); ambiente(0); luzFoco(0, 0, 0); luzOro(0, 0, 3, 3); nMon = 0; }
  return { T, PI, AMBH, ROJOH, TURQH, ORO, mon, fin, M400, M328, M164, ORD328, PARED, ORDEN, QW, CT, THC, corte, halo, luzOro, luzFoco, ambiente, apagar, decimo, sello, movil, dni, acta, cobro, calendario, prohibido, avion };
}

// ——— ayudas de coreografía (página) ———
const AYUDAS = `
const PI = Math.PI, FUERA = { x: -60, z: -60, esc: 0 };
function ver(n, s, a, b) { if (!n) return; let p = a < -0.5 ? 1 : rebote(tramo(s, a - 0.1, a + 0.25)); if (b != null) p *= 1 - tramo(s, b - 0.12, b); aparece3(n, p); }
function golpea(n, s, a, b, giro) { if (!n) return; const g = tramo(s, a, a + 0.16), f = b == null ? 1 : 1 - tramo(s, b - 0.12, b); n.style.opacity = s >= a ? Math.min(1, g * 3) * f : 0; n.style.transform = 'translateX(-50%) rotate(' + (giro == null ? -3 : giro) + 'deg) scale(' + (1 + 0.75 * Math.pow(1 - g, 2)) + ')'; }
const mezcla = (P, Q, u) => P.map((v, j) => v + (Q[j] - v) * u);
const suave = (x) => x * x * (3 - 2 * x);
const bucleA = (a, b, g) => a + ((((b - a + PI) % (2 * PI)) + 2 * PI) % (2 * PI) - PI) * g;
const azarI = (i) => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
// Brazos y manos de un maniquí. qa: 0 = como andar(), 1 = pose; qp: 0 = arriba, 1 = al pecho
function brazos(a, qa, qp) { const ax = -2.75 * (1 - qp) - 0.95 * qp, az = -0.1 * (1 - qp) - 0.2 * qp, cx = -0.15 * (1 - qp) - 1.15 * qp;
  [[a.izq, -1], [a.der, 1]].forEach(([b, sg]) => { b.hombro.rotation.x = lerp(b.hombro.rotation.x, ax, qa); b.hombro.rotation.z = lerp(b.hombro.rotation.z, sg * az, qa); b.codo.rotation.x = lerp(b.codo.rotation.x, cx, qa); }); }
function manos(hx, hz, g, qp) { const ly = 2.2 * (1 - qp) + 1.5 * qp, lz = 0.3 * (1 - qp) + 0.62 * qp; return [hx + Math.sin(g) * lz, ly, hz + Math.cos(g) * lz]; }
// Las dos personas: 0 = Luis (quien va a cobrar, ámbar) y 1 = tú (turquesa). Cada una: { x, z, rot, amp, fase, color, cq, color2, c2q, qa, qp }
function pareja(W, t, A, B) { W.multitud(t, { directo: (i) => i === 0 && A ? A : i === 1 && B ? B : FUERA }); [A, B].forEach((p, i) => { if (p && p.qa) brazos(W.gente[i], p.qa, p.qp == null ? 1 : p.qp); }); }
const _qa = new THREE.Quaternion(), _qb = new THREE.Quaternion(), _qc = new THREE.Quaternion(), _va = new THREE.Vector3(), _vb = new THREE.Vector3();
`;

// ——— el gancho (escena 0 y cola del bucle). tau = tiempo de la escena 0 (negativo en la cola) ———
// 0,00 s llueven las últimas monedas sobre el montón («EL GORDO, 400.000 €») · TI = 0,48 s dos láminas de luz cortan un sector del 18 % (72 de 400
// monedas), que se pone rojo y sale arrancado, la cámara sale despedida hacia atrás («HACIENDA: −72.000 €») y el contador cae a 328.000 en 0,2 s ·
// en «A tu cuenta» el trozo se va volando, sube el móvil y las 328 monedas que quedan entran en él en espiral y lo llenan.
function gancho(t, tau, W, X, g) {
  const TI = g.TI, m2 = g.m2, FIN = g.fin;
  X.ambiente(1);
  let P, L;
  const a0 = -0.10 + 0.05 * tau, r0 = 6.6 - 0.6 * tramo(tau, -0.6, TI);
  const A = [r0 * Math.sin(a0), 2.25, r0 * Math.cos(a0)], LA = [0.05, 1.74, 0];
  const v = sale(tramo(tau, TI, TI + 0.32)), w0 = tramo(tau, TI + 0.1, m2), w = 0.4 * suave(w0) + 0.6 * w0 * w0, a1 = -0.03 + 0.4 * w, r1 = 9.5 - 1.1 * w;
  const B = [r1 * Math.sin(a1) + 0.3, 3.15 - 0.25 * w, r1 * Math.cos(a1)], LB = [0.46, 1.86, 0];
  P = mezcla(A, B, v); L = mezcla(LA, LB, v);
  if (tau > m2 - 0.1) { const u = suave(tramo(tau, m2 - 0.1, m2 + 0.6)), z = tramo(tau, m2 + 0.6, FIN), zf = tramo(tau, FIN - 0.85, FIN), a2 = 0.24 - 0.42 * z, r2 = 6.9 - 0.55 * z - 0.7 * zf * zf; P = mezcla(P, [r2 * Math.sin(a2), 1.95, r2 * Math.cos(a2)], u); L = mezcla(L, [0, 2.2 - 0.03 * z, 0], u); }
  const sh = tau > TI ? 0.24 * Math.exp(-(tau - TI) * 8) : 0;
  W.camara(P[0] + sh * Math.sin(tau * 83), P[1] + sh * Math.cos(tau * 71), P[2], L[0], L[1], L[2]);
  X.luzOro(2.6, -2.2 + 1.6 * tau, 3.6, 3.6);
  X.halo(0, { x: 0, y: 1.3, z: -1.4, esc: 8.5, op: 0.42, color: 0xff9f2e });

  // monedas
  const u = sale(tramo(tau, TI, TI + 0.22)), dr = Math.max(0, tau - TI - 0.18), roja = tramo(tau, TI - 0.05, TI + 0.05), va = tau > m2 - 0.15 ? tramo(tau, m2 - 0.15, m2 + 0.35) : 0;
  const D = [1.12 * u + 0.1 * dr + 5.5 * va * va, 0.62 * u + 0.08 * Math.sin(dr * 3.2) + 1.6 * va, 0.3 * u + 2.6 * va * va], exp = 1 + 0.03 * u;
  _qb.setFromEuler(new THREE.Euler(0.12 * u, -0.3 * u - 0.32 * dr, -0.3 * u - 0.1 * Math.sin(dr * 2.4) - 0.8 * va));
  const PX = [0, 1.5, 0], tE = m2 + 0.12, dE = Math.max(0.5, FIN - 0.75 - 0.6 - tE);
  X.M400.forEach((o, i) => {
    let x = o.x, y = o.y, z = o.z, esc = 1; _qa.copy(o.q);
    if (o.tajo) {
      if (va >= 1) return;
      if (u > 0) {
        _va.set(x - X.CT[0], y - X.CT[1], z - X.CT[2]).multiplyScalar(exp).applyQuaternion(_qb); const j = o.az > 0.7 ? (o.az - 0.7) * 3.2 * (u + 0.5 * dr) : 0;   // las sueltas, como astillas
        x = X.CT[0] + D[0] + _va.x + j * (0.25 + 0.5 * Math.sin(o.th * 3)); y = X.CT[1] + D[1] + _va.y + j * 0.45 - 0.5 * j * dr; z = X.CT[2] + D[2] + _va.z + j * 0.5; _qa.premultiply(_qb);
        if (j > 0) { _qc.setFromAxisAngle(_vb.set(o.az, 0.4, 0.6 - o.az).normalize(), 3 * j + 2 * dr); _qa.premultiply(_qc); }
        const tv = 1.15 + Math.max(0.2, m2 - 1.6) * (0.75 * o.rango + 0.25 * azarI(i)), vb = tramo(tau, tv, tv + 0.62);   // Hacienda se las lleva: pasan rozando la cámara
        if (vb > 0) { if (vb >= 1) return; const f = vb * vb; x += 2.6 * f + 0.4 * Math.sin(vb * PI); y += 1.5 * f + 0.7 * Math.sin(vb * PI) * azarI(i + 5); z += 6.4 * f; _qc.setFromAxisAngle(_vb.set(1, 0.5 - o.az, 0.3).normalize(), 9 * f); _qa.premultiply(_qc); }
      }
      X.mon(x, y, z, _qa, 1, X.ORO, 0xff3a2e, roja); return;
    }
    if (o.cae != null && tau < o.cae) { const d = o.cae - tau; y += 5.2 * d * d + 3.0 * d; x += 0.5 * d * (o.az - 0.5); _qc.setFromAxisAngle(_vb.set(o.az, 0.3, 1 - o.az).normalize(), 11 * d); _qa.premultiply(_qc); }
    if (tau > TI) { const c = Math.exp(-(tau - TI) * 5) * Math.sin(tramo(tau, TI, TI + 0.35) * PI); y += 0.16 * c * (0.3 + o.az); }   // el resto acusa el tirón
    if (tau > m2 - 0.6) { const tb = tramo(tau, m2 - 0.6, m2 - 0.05) * (1 - tramo(tau, m2 + 0.1, m2 + 0.5)); y += tb * (0.05 * Math.abs(Math.sin(tau * 34 + o.az * 40)) + 0.26 * tb * Math.exp(-(x * x + z * z) / 0.7)); }   // tiembla y se hincha: el móvil empuja desde abajo
    if (tau > m2) {   // en espiral hacia el móvil, de arriba abajo
      const t0 = tE + dE * o.rango, q = tramo(tau, t0, t0 + 0.6); if (q >= 1) return;
      if (q > 0) { const e = suave(q), an = Math.atan2(z - PX[2], x - PX[0]) + 3.4 * e, R = Math.hypot(x - PX[0], z - PX[2]) * (1 - e) + 0.95 * Math.sin(q * PI) * (1 - 0.5 * q); x = PX[0] + R * Math.cos(an); z = PX[2] + R * Math.sin(an); y = lerp(y, PX[1], sale(q)) + 0.3 * Math.sin(q * PI); esc = 1 - 0.8 * e * e; _qc.setFromAxisAngle(_vb.set(0.4, 1, 0.2).normalize(), 6 * e); _qa.premultiply(_qc); }
    }
    X.mon(x, y, z, _qa, esc, X.ORO, 0xff2a1f, tau > TI ? o.herida * (0.35 + 0.5 * Math.exp(-(tau - TI) * 3)) * (1 - tramo(tau, m2 - 0.1, m2 + 0.3)) : 0);   // las del borde del hueco, al rojo
  });
  // el corte, el fogonazo y el hueco encendido en rojo
  X.corte(0.95 * Math.sin(tramo(tau, TI - 0.09, TI + 0.15) * PI));
  if (tau > TI - 0.05) {
    const hu = 1 - tramo(tau, m2, m2 + 0.4), hx = 0.7 * Math.sin(X.THC), hz = 0.7 * Math.cos(X.THC);
    X.halo(1, { libre: 1, x: hx, y: 0.7, z: hz, esc: 2.9, op: (0.5 + 0.5 * Math.exp(-(tau - TI) * 5)) * hu, color: 0xff2a1f });
    X.halo(3, { libre: 1, x: hx + 0.3, y: 1.2, z: hz + 0.5, esc: 6.5, op: 0.95 * Math.exp(-Math.abs(tau - TI - 0.02) * 16), color: 0xfff0d0 });
  }
  // el móvil se llena
  if (tau > m2 - 0.05) {
    const s_ = rebote(tramo(tau, m2, m2 + 0.42)), nivel = suave(tramo(tau, tE + 0.45, tE + dE + 0.6)), ok = tramo(tau, FIN - 0.72, FIN - 0.5), vi = tau > FIN - 0.66 ? Math.exp(-(tau - FIN + 0.66) * 1.8) : 0;   // vibra al recibir el ingreso
    X.movil({ x: 0.03 * vi * Math.sin(tau * 71), y: lerp(-1.6, 1.43, s_), z: 0.05, rz: 0.035 * vi * Math.sin(tau * 59), ry: 0.4 * (1 - s_) - 0.12 * Math.sin((tau - m2) * 1.5), esc: 1.27 * (1 + 0.05 * Math.sin(ok * PI)), p: { tipo: 'ingreso', n: Math.round(nivel * 70) / 70, ok: Math.round(rebote(ok) * 20) / 20 } });
    X.halo(2, { x: 0, y: 1.5, z: -0.6, esc: 6, op: 0.55 * s_ + 0.35 * Math.sin(ok * PI), color: 0x2dd4bf });
  }
}

const E0 = function (t, s, e, W, X) {
  const M = e.seg[0].marcas;
  gancho(t, s, W, X, { TI: 0.48, m2: M[2], fin: e.fin - e.ini - 0.3 });
  W.multitud(t, { directo: () => FUERA });
};

// 1 · Las 400 monedas forman una pared de 20 × 20: 2 filas que no pagan (40.000) y, en el resto, una de cada cinco es de Hacienda (72), que se juntan
// delante en un bloque rojo de 9 × 8.
const E1 = function (t, s, e, W, X) {
  const M = e.seg[0].marcas, D = e.fin - e.ini, r = e.seg[0].res, m0 = M[0], m1 = M[1], m2 = M[2], m3 = M[3], t72 = r[1] ? r[1].ini : m3 + 0.9;
  X.ambiente(1); X.luzOro(1.1, -3.4 + 6.8 * tramo(s, 0, D), 3.2, 5.5);
  X.halo(0, { x: 0, y: 2.6, z: -1.4, esc: 9, op: 0.34, color: 0xff9f2e });
  const sube = 0.62 * suave(tramo(s, m1 - 0.05, m1 + 0.35)), ondaE = (c) => sale(tramo(s, m0 - 0.05 + 0.014 * c, m0 + 0.24 + 0.014 * c)), brillo = tramo(s, 0.4, m0), golpe = s > t72 ? Math.exp(-(s - t72) * 6) : 0;
  let h = -1;
  X.PARED.forEach((p, i) => {
    const o = X.M400[X.ORDEN[i]], t0 = -0.34 + 0.55 * p.fila / 19 + 0.12 * azarI(i), v = tramo(s, t0, t0 + 0.6), ev = suave(v);
    let x = lerp(o.x * 0.95, p.x, ev), y = lerp(o.y * 0.9, p.y, ev), z = lerp(o.z * 0.9, 0, ev) + 1.1 * Math.sin(v * PI) * (0.4 + azarI(i + 7)), esc = lerp(0.8, 0.352, ev), cb = null, cu = 0;
    _qa.copy(o.q).slerp(X.QW, ev); if (v < 1) { _qc.setFromAxisAngle(_vb.set(0, 1, 0), 6.28 * (1 - ev)); _qa.premultiply(_qc); }
    if (p.exenta) { const q = ondaE(p.col); cb = 0x21f0d6; cu = q; z += 0.3 * q; esc *= 1 + 0.16 * q + 0.1 * Math.sin(q * PI); if (q > 0 && q < 1) { _qc.setFromAxisAngle(_vb.set(0, 1, 0), PI * 2 * q); _qa.premultiply(_qc); } }
    else {
      y += sube + 0.06 * Math.sin(tramo(s, m1 + 0.015 * p.fila, m1 + 0.3 + 0.015 * p.fila) * PI);
      // una ola que recorre la pared (brilla de izquierda a derecha)
      const ola = Math.sin(PI * tramo(s, m1 + 0.1 + 0.05 * p.col, m1 + 0.5 + 0.05 * p.col)) + 0.8 * Math.sin(PI * tramo(s, t72 + 0.03 * Math.hypot(p.col - 9.5, p.fila - 10), t72 + 0.35 + 0.03 * Math.hypot(p.col - 9.5, p.fila - 10)));
      if (p.hac) {
        h++; const k = Math.floor(p.col / 5), g0 = m2 - 0.04 + 0.07 * k + 0.011 * (19 - p.fila), q = tramo(s, g0, g0 + 0.28), cB = h % 9, fB = Math.floor(h / 9), va = tramo(s, m3 - 0.02 + 0.011 * (71 - h) * 0.5, m3 + 0.5 + 0.011 * (71 - h) * 0.5), eva = suave(va);
        cb = 0xff3a2e; cu = tramo(q, 0.35, 0.65); z += 0.3 * sale(q); esc *= 1 + 0.22 * Math.sin(q * PI) + 0.08 * q; if (q > 0 && q < 1) { _qc.setFromAxisAngle(_vb.set(0, 1, 0), PI * 2 * q); _qa.premultiply(_qc); }
        if (va > 0) { const on = va >= 1 ? 0.07 * Math.sin((s - m3) * 5 - cB * 0.6 - fB * 0.35) : 0, bx = (cB - 4) * 0.25 * (1 + 0.16 * golpe), by = 3.12 + (fB - 3.5) * 0.25 * (1 + 0.16 * golpe), bz = 2.5 + on + 0.5 * golpe;
          x = lerp(x, bx, eva) + 0.6 * Math.sin(va * PI) * (k - 1.5); y = lerp(y, by, eva); z = lerp(z, bz, eva) + 0.7 * Math.sin(va * PI); esc = lerp(esc, 0.44, eva); if (va < 1) { _qc.setFromAxisAngle(_vb.set(1, 0.6, 0.2).normalize(), 2 * PI * (1 - eva)); _qa.premultiply(_qc); } }
      } else { z += 0.16 * ola; esc *= 1 + 0.1 * ola; }
    }
    X.mon(x, y, z, _qa, esc, X.ORO, cb, cu);
  });
  if (s > m0 - 0.1) X.halo(1, { x: 0, y: 0.55, z: 0.1, esc: 1.5, ancho: 3.6, op: 0.6 * tramo(s, m0, m0 + 0.3), color: 0x2dd4bf });
  if (s > m3) X.halo(2, { x: 0, y: 3.12, z: 2.2, esc: 4.6, op: 0.4 * tramo(s, m3 + 0.2, m3 + 0.6) + 0.5 * golpe, color: 0xff3b30 });
  W.multitud(t, { directo: () => FUERA });
  // cámara: con las monedas en vuelo → a las dos filas que no pagan → se abre a la pared entera → se acerca al bloque rojo
  let P, L; const u0 = suave(tramo(s, 0, m0 - 0.1)); P = mezcla([-2.6, 1.7, 7.0], [-1.5, 1.6, 7.6], u0); L = mezcla([0.1, 1.75, 0], [0, 1.5, 0], u0);
  const u1 = suave(tramo(s, m0 - 0.15, m0 + 0.3)), v1 = tramo(s, m0 + 0.3, m1); P = mezcla(P, [-0.5 + 0.5 * v1, 1.15, 6.5], u1); L = mezcla(L, [0, 1.2, 0], u1);
  const u2 = suave(tramo(s, m1 - 0.05, m1 + 0.5)), v2 = tramo(s, m1 + 0.5, m3); P = mezcla(P, [0.9 - 0.3 * v2, 2.95, 10.7 - 0.25 * v2], u2); L = mezcla(L, [0, 2.94, 0], u2);
  const u3 = suave(tramo(s, m3 + 0.05, m3 + 0.8)), v3 = tramo(s, m3 + 0.8, D); P = mezcla(P, [-0.9 + 0.7 * v3, 2.95, 10.4 - 0.5 * v3], u3);
  const sh = 0.12 * golpe; W.camara(P[0] + sh * Math.sin(s * 80), P[1] + sh * Math.cos(s * 67), P[2], L[0], L[1], L[2]);
};

// 2 · Los dos con el décimo; Luis se va solo con él, en alto, hacia el banco; en «uno solo» la puerta se pone roja y le corta el paso.
const E2 = function (t, s, e, W, X) {
  const M = e.seg[0].marcas, D = e.fin - e.ini, m0 = M[0], m1 = M[1];
  X.ambiente(0.25);
  const alza = suave(tramo(s, m0 - 0.2, m0 + 0.3)), va = suave(tramo(s, m0 - 0.12, m1 + 0.3)), giro = suave(tramo(s, m0 - 0.05, m0 + 0.25)), rot = bucleA(0.12, -PI, giro), roja = tramo(s, m1, m1 + 0.12);
  const ax = lerp(-0.46, -0.3, va), az = lerp(0, -4.2, va), corre = va > 0 && va < 1 ? 1 : 0, bx = lerp(0.46, 0.52, va), bz = 0;
  pareja(W, t, { x: ax, z: az, rot, amp: corre, fase: va * 26, color: X.AMBH, cq: 0.85, color2: X.ROJOH, c2q: roja, brillo: 0.35, qa: 1, qp: 1 - alza },
    { x: bx, z: bz, rot: bucleA(-0.12, PI - 0.2, suave(tramo(s, m0, m0 + 0.35))), color: X.TURQH, cq: 0.9, brillo: 0.4, qa: 1, qp: 1 - 0.55 * suave(tramo(s, m1 - 0.2, m1 + 0.2)) });
  const junto = 1 - alza;
  const dx = lerp(ax, 0, junto), dy = lerp(1.5 + 0.03 * Math.sin(s * 5), 2.36 + 0.05 * Math.sin(s * 16) * corre, alza), dz = az + lerp(lerp(0.74, 0.46, alza * alza), 0.1, giro);   // siempre por delante de las manos
  X.decimo({ x: dx, y: dy, z: dz, rx: lerp(-0.06, -0.12, junto), ry: 0.1 * Math.sin(s * 3), rz: 0.05 * Math.sin(s * 4), esc: lerp(0.95, 0.92, junto) });
  X.halo(0, { x: dx, y: dy, z: dz - 0.5, esc: 2.9, op: 0.5, color: 0xffcf5a });
  W.puerta({ x: -0.3, z: -6.2, luz: 0.95, color: X.TURQH, cq: 1 - roja });
  W.rotulo('bco', 'BANCO', -0.3, 3.2, -6.05, 1, roja > 0.5 ? '#f87171' : '#5eead4', 0.62);
  if (s > m1 - 0.02) { const g = tramo(s, m1, m1 + 0.16); X.prohibido({ x: -0.3, y: 1.45, z: -5.2, esc: lerp(3, 1.3, sale(g)) }); X.halo(1, { x: -0.3, y: 1.5, z: -5.0, esc: 5.5, op: 0.8 * Math.exp(-(s - m1) * 4) + 0.25, color: 0xff3b30 }); }
  const u = suave(tramo(s, m0 - 0.2, m0 + 0.7)), v = tramo(s, m0 + 0.7, D), q0 = tramo(s, 0, m0);
  const P = mezcla([0.55 - 0.6 * q0, 1.7, 3.75 - 0.3 * q0], [-0.12 - 0.1 * v, 2.3 - 0.1 * v, 3.5 - 0.95 * v], u), L = mezcla([0.02, 1.56, 0], [-0.22, 1.72, -5], u);
  const sh = s > m1 ? 0.14 * Math.exp(-(s - m1) * 9) : 0; W.camara(P[0] + sh * Math.sin(s * 83), P[1] + sh * Math.cos(s * 71), P[2], L[0], L[1], L[2]);
};

// 3 · La hoja del banco con un solo ganador; las 328 monedas caen al lado de Luis; la mitad (164) vuela a tu lado y el sello golpea: «DONACIÓN».
const E3 = function (t, s, e, W, X) {
  const M = e.seg[0].marcas, D = e.fin - e.ini, m0 = M[0], m1 = M[1], m2 = M[2], m3 = M[3], r = e.seg[0].res;
  const K = 0.66, AX = -0.92, AZ = -0.55, BX = 0.95, BZ = -0.35, TS = m3 + 0.02, HC = m1 - 0.06, oro = s < HC ? 0 : 1, tP = m2 - 0.22;
  X.ambiente(0.25 + 0.75 * oro); X.luzOro(2.2 * oro, -1.6 + 2.6 * tramo(s, m1, D), 3.2, 3.0);
  const llega = tramo(s, m1, m1 + 0.6), pasa = tramo(s, tP + 0.2, tP + 0.9), rojo = tramo(s, TS, TS + 0.15);
  pareja(W, t, { x: AX + 0.12, z: AZ + 1.0, rot: 0.25, color: X.AMBH, cq: 0.85, brillo: 0.3 + 0.2 * tramo(s, m1, m1 + 0.3), qa: suave(tramo(s, m1, m1 + 0.35)) * (1 - suave(tramo(s, tP, tP + 0.3))), qp: 0 },
    { x: BX - 0.02, z: BZ + 1.0, rot: -0.3, color: X.TURQH, cq: 0.9, color2: X.ROJOH, c2q: 0.9 * rojo, brillo: 0.35, qa: suave(tramo(s, tP + 0.2, tP + 0.6)), qp: 1 });
  W.rotulo('tu', 'TÚ', BX - 0.02, 2.2, BZ + 1.0, oro, rojo > 0.5 ? '#f87171' : '#5eead4', 0.34);
  // hoja del banco (primer plano)
  if (s < HC) { const fu = 0, en = sale(tramo(s, -0.12, 0.3)), t1 = r[0] ? r[0].ini : m0 + 0.6;
    X.cobro({ x: 0.02, y: 1.6 + 2.6 * fu * fu, z: 2.2, rx: -0.05 - 0.6 * fu, ry: lerp(1.0, -0.14, en) + 0.2 * tramo(s, 0.3, m1), rz: 0.05 - 0.05 * en, esc: 0.63 * (1 + 0.06 * Math.sin(tramo(s, t1, t1 + 0.25) * PI)), e: { letras: Math.min(5, Math.floor(tramo(s, m0 - 0.1, m0 + 0.35) * 5.01)), uno: s > t1, circ: suave(tramo(s, m0 + 0.25, m0 + 0.65)) } });
    X.halo(3, { x: 0, y: 1.6, z: 1.7, esc: 3.6, op: 0.5 * (1 - fu), color: s > t1 ? 0xff5a4a : 0x9fc4ff }); }
  // monedas: 328 al montón de Luis; desde m2, las 164 de arriba pasan a tu lado y las otras se asientan
  if (s >= HC) {
    X.ORD328.forEach((i, k) => {
      const o = X.M328[i], tuya = k < 164, dest = X.M164[k % 164], c0 = m1 - 0.14 + 0.5 * (1 - o.rango), d = Math.max(0, c0 + 0.34 - s); if (s < c0 - 0.1) return;
      let x = AX + o.x * K, y = o.y * K, z = AZ + o.z * K; _qa.copy(o.q); if (d > 0) { y += 14 * d * d + 2.2 * d; _qc.setFromAxisAngle(_vb.set(o.az, 0.2, 1 - o.az).normalize(), 12 * d); _qa.premultiply(_qc); }
      if (tuya) { const t0 = tP + 0.03 + 0.62 * k / 164, v = tramo(s, t0, t0 + 0.52), ev = suave(v); if (v > 0) { x = lerp(x, BX + dest.x * K, ev); y = lerp(y, dest.y * K, ev) + 1.3 * Math.sin(v * PI); z = lerp(z, BZ + dest.z * K, ev) + 0.35 * Math.sin(v * PI); _qa.slerp(dest.q, ev); if (v < 1) { _qc.setFromAxisAngle(_vb.set(0.2, 0.3, 1).normalize(), -9 * (1 - ev)); _qa.premultiply(_qc); } } }
      else { const ev = suave(tramo(s, tP + 0.25, tP + 0.9)); x = lerp(x, AX + dest.x * K, ev); y = lerp(y, dest.y * K, ev); z = lerp(z, AZ + dest.z * K, ev); _qa.slerp(dest.q, ev); }
      const sa = s > TS ? Math.sin(tramo(s, TS, TS + 0.42) * PI) * (0.25 + 0.75 * o.az) * (tuya ? 0.55 : 0.2) : 0;   // el sellazo las hace saltar
      if (sa > 0.01) { _qc.setFromAxisAngle(_vb.set(1 - o.az, 0.2, o.az).normalize(), 5 * sa); _qa.premultiply(_qc); }
      X.mon(x, y + sa, z, _qa, K, X.ORO, 0xff3a2e, tuya ? rojo : 0);
    });
    X.halo(0, { x: AX, y: 1.0, z: AZ - 0.8, esc: 4.4, op: 0.5 * llega * (1 - 0.6 * pasa), color: 0xff9f2e });
    if (pasa > 0) X.halo(1, { x: BX, y: 0.8, z: BZ - 0.7, esc: 3.6, op: 0.55 * pasa, color: rojo > 0.5 ? 0xff3b30 : 0x2dd4bf });
  }
  // el sello de caucho (guiño a es-decimo-compartido): su huella es el rótulo «¿DONACIÓN?»
  if (s > TS - 0.24 && s < TS + 0.95) { const SZ = 1.5; let y, ap = 1; if (s < TS) { const u = tramo(s, TS - 0.24, TS); y = 6.5 * (1 - u * u); } else { const q = tramo(s, TS + 0.2, TS + 0.95); y = 0.02 + 8 * q * q; ap = 1 - 0.2 * Math.sin(tramo(s, TS, TS + 0.12) * PI); } X.sello({ x: 0.06, y, z: SZ, ry: -0.12, esc: 0.98, aplasta: ap }); }
  if (s >= TS) X.halo(2, { x: 0.06, y: 0.2, z: 1.5, esc: 4.2, op: 0.9 * Math.exp(-(s - TS) * 4), color: 0xff4a3a });
  // cámara: hoja → tirón atrás al grupo → sigue a las monedas → sacudida
  let P, L; const c = tramo(s, 0, m1); P = [0.45 - 0.7 * c, 1.72, 4.98 - 0.25 * c]; L = [0, 1.54, 1.6];
  const v1 = tramo(s, HC, m2); if (s >= HC) { P = [-1.25 + 0.7 * v1, 2.1 + 0.1 * v1, 7.7 - 0.65 * v1]; L = [0, 1.3, 0]; }
  const u2 = suave(tramo(s, tP, tP + 0.7)), v2 = tramo(s, tP + 0.7, m3); P = mezcla(P, [0.85 - 0.45 * v2, 2.45, 7.35], u2); L = mezcla(L, [0.05, 1.26, 0.1], u2);
  const u3 = suave(tramo(s, m3 + 0.15, D)); P = mezcla(P, [0.45, 2.7, 6.75], u3); L = mezcla(L, [0.12, 1.12, 0.3], u3);
  const sh = s > TS ? 0.2 * Math.exp(-(s - TS) * 7) : 0; W.camara(P[0] + sh * Math.sin(s * 83), P[1] + sh * Math.cos(s * 71), P[2], L[0], L[1], L[2]);
};

// 4 · El acta del notario bajo el foco; en «si vais todos, no» se va volando y aparecen los dos ante el banco: DNI, 50 % y el móvil con los mensajes.
const E4 = function (t, s, e, W, X) {
  const M = e.seg[0].marcas, D = e.fin - e.ini, m0 = M[0], m1 = M[1], m2 = M[2], m3 = M[3], m4 = M[4], r = e.seg[0].res, tF = r[1] ? r[1].ini : m4 + 1.1;
  const luz = suave(tramo(s, m0 - 0.1, m0 + 0.25)); X.ambiente(0.25, lerp(0.14, 1, luz)); X.luzFoco(7 * (1 - luz), 0, 0.6);
  const fu = tramo(s, m1 - 0.1, m1 + 0.32);
  if (fu < 1) { const en = sale(tramo(s, -0.15, 0.35)), q0 = tramo(s, m0, m0 + 0.4); X.acta({ x: -0.0 + 3.0 * fu * fu, y: 1.66 + 0.03 * Math.sin(s * 2.6) + 0.9 * fu, z: 1.5 + 0.8 * fu, rx: -0.05, ry: lerp(-1.3, 0.2, en) - 0.3 * tramo(s, 0.35, m1) + 1.4 * fu, rz: 0.03 - 1.1 * fu, esc: 0.7 }); X.halo(3, { x: 0, y: 1.66, z: 0.9, esc: 3.4, op: 0.4 * (1 - luz) + 0.12, color: 0xffcf8a }); }
  const an = suave(tramo(s, m0 - 0.1, m0 + 0.6)), YP = [-0.55, 0.55], tq = tramo(s, m1, m1 + 0.2);
  if (s > m0 - 0.15) {
    pareja(W, t, { x: YP[0] - 0.9 * (1 - an), z: 0.05 - 1.6 * (1 - an), rot: 0.1, amp: an < 1 ? 1 : 0, fase: an * 9, color: X.AMBH, cq: 0.85 * (1 - tq), color2: X.TURQH, c2q: 0.9 * tq, brillo: 0.35, qa: suave(tramo(s, m2 - 0.15, m2 + 0.15)), qp: 1 },
      { x: YP[1] + 0.9 * (1 - an), z: 0.05 - 1.6 * (1 - an), rot: -0.1, amp: an < 1 ? 1 : 0, fase: an * 9 + 1, color: X.TURQH, cq: 0.9, brillo: 0.4, qa: suave(tramo(s, m2 - 0.15, m2 + 0.15)), qp: 1 });
    W.puerta({ x: 0, z: -2.6, luz: 0.9 * luz, color: X.TURQH, cq: 1 }); W.rotulo('bco4', 'BANCO', 0, 2.62, -2.45, luz * (1 - tramo(s, m3 - 0.1, m3 + 0.05)), '#5eead4', 0.5);
    if (tq > 0) X.halo(1, { x: 0, y: 1.2, z: -0.6, esc: 5.5, op: 0.5 * Math.exp(-(s - m1) * 2.5) + 0.18, color: 0x2dd4bf });
  } else W.multitud(t, { directo: () => FUERA });
  [0, 1].forEach(i => {
    const p = rebote(tramo(s, m2 - 0.04 + 0.1 * i, m2 + 0.26 + 0.1 * i)); if (p > 0.01) X.dni(i, { x: YP[i] * 0.93, y: 1.36 + 0.02 * Math.sin(s * 3 + i), z: 0.86, rx: -0.12, ry: (i ? -0.12 : 0.12) + 2.6 * (1 - Math.min(1, p)), esc: 1.0 * p });
    const q = rebote(tramo(s, m3 - 0.04 + 0.12 * i, m3 + 0.24 + 0.12 * i)); if (q > 0.01) W.rotulo('p50' + i, '50 %', YP[i], 2.18 + 0.1 * (1 - q), 0.1, Math.min(1, q) * (1 - tramo(s, m4 - 0.05, m4 + 0.12)), '#ffc95c', 0.4 * Math.max(0.01, q));
  });
  // el móvil con los mensajes de antes del sorteo
  if (s > m4 - 0.1) { const p = rebote(tramo(s, m4 - 0.05, m4 + 0.32)), n = tramo(s, m4 + 0.05, m4 + 0.3) + tramo(s, m4 + 0.6, m4 + 0.8), g = tramo(s, tF, tF + 0.3);
    X.movil({ x: 0, y: lerp(-1.0, 1.375, p), z: 2.0, rx: -0.03, ry: 0.5 * (1 - p) - 0.16 + 0.26 * tramo(s, m4, D), esc: 0.66 * (1 + 0.04 * Math.sin(g * PI)), p: { tipo: 'chat', n: Math.round(n * 12) / 12, fecha: s > tF - 0.03 ? 1 : 0 } });
    X.halo(0, { x: 0, y: 1.5, z: 1.5, esc: 3.6, op: 0.5 * tramo(s, m4, m4 + 0.3) + 0.35 * Math.sin(g * PI), color: s > tF ? 0xf5b94a : 0x2dd4bf }); }
  let P, L; const c = tramo(s, 0, m0); P = [-0.6 + 0.6 * c, 1.72, 4.9 - 0.35 * c]; L = [0, 1.55, 1.2];
  const u1 = suave(tramo(s, m0 - 0.05, m0 + 0.55)), v1 = tramo(s, m0 + 0.55, m4); P = mezcla(P, [0.95 - 1.5 * v1, 1.95 - 0.1 * v1, 6.0 - 0.4 * v1], u1); L = mezcla(L, [0, 1.52, 0], u1);
  const u2 = suave(tramo(s, m4 - 0.05, m4 + 0.45)), v2 = tramo(s, m4 + 0.45, D); P = mezcla(P, [0.55 - 0.8 * v2, 1.58, 5.15 - 0.35 * v2], u2); L = mezcla(L, [0, 1.42, 1.6], u2);
  W.camara(P[0], P[1], P[2], L[0], L[1], L[2]);
};

// 5 · El calendario corre hasta el 22 de marzo; la foto del décimo en redes, prohibida; el avión de papel sale hacia quien juega contigo. Cola: fotograma 0.
const E5 = function (t, s, e, W, X) {
  const M = e.seg[0].marcas, D = e.fin - e.ini, m0 = M[0], m1 = M[1], m2 = M[2], m3 = M[3], m4 = M[4], COLA = D - 0.55;
  if (s >= COLA) { gancho(t, s - D, W, X, { TI: 0.5, m2: 9, fin: 12 }); W.multitud(t, { directo: () => FUERA }); return; }
  let P, L, sh = 0; W.multitud(t, { directo: () => FUERA });
  const CT = m1 - 0.13;
  if (s < CT) {
    // hojas: 0 = DIC … 3 = MAR; las tres pasan antes de «22 de marzo»
    X.ambiente(0.6);
    const T0 = 0.24, PER = (Math.max(0.8, m0 + 0.2) - T0) / 3, k = Math.min(3, Math.max(0, Math.floor((s - T0) / PER))), f = tramo(s, T0 + PER * k, T0 + PER * (k + 1)), va = s > T0 && k < 3, llegada = T0 + 3 * PER, g = tramo(s, llegada, llegada + 0.3);
    X.calendario({ x: 0, y: 2.26 + 0.04 * Math.sin(s * 2.4), z: 0, ry: 0.4 - 0.55 * tramo(s, 0, m1), esc: 1.18 * (1 + 0.1 * Math.sin(g * PI)), abajo: va ? k + 1 : k >= 3 ? 3 : 0, hoja: va ? k : null, a: va ? suave(f) : 0 });
    X.halo(0, { x: 0, y: 1.6, z: -0.6, esc: 5.8, op: 0.35 + 0.35 * tramo(s, llegada, llegada + 0.1) + 0.4 * Math.sin(g * PI), color: s > llegada ? 0x2dd4bf : 0xff9f2e });
    const c = tramo(s, 0, m1); P = [-0.9 + 1.2 * c, 1.7, 5.0 - 0.45 * c]; L = [0, 1.52, 0]; sh = s > llegada ? 0.08 * Math.exp(-(s - llegada) * 9) : 0;
  } else if (s < m3 - 0.02) {
    X.ambiente(0.5);
    const en = rebote(tramo(s, CT - 0.12, CT + 0.2)), TP = m2 + 0.02, g = tramo(s, TP, TP + 0.14), tl = Math.sin(tramo(s, TP, TP + 0.5) * PI * 4) * Math.exp(-(s - TP) * 7) * (s > TP ? 1 : 0);
    X.movil({ x: 0, y: lerp(0.2, 1.4, en), z: 0, rx: -0.05 - 0.12 * tl, ry: lerp(1.1, -0.14, en) + 0.24 * tramo(s, CT, m3), rz: 0.03 + 0.05 * tl, esc: 1.08, p: { tipo: 'post', n: Math.round(1284 * suave(tramo(s, CT + 0.05, TP)) / 12) * 12, gris: Math.round(g * 5) / 5 } });
    if (s > TP - 0.02) { X.prohibido({ x: 0, y: 1.52, z: 0.32, ry: 0.12 * tl, rz: 0.12 * tl, esc: lerp(3.2, 1.0, sale(g)) * (1 + 0.03 * Math.sin((s - TP) * 7)) }); X.halo(1, { x: 0, y: 1.5, z: 0.5, esc: 5.5, op: 0.9 * Math.exp(-(s - TP) * 5), color: 0xff3b30 }); }
    X.halo(0, { x: 0, y: 1.5, z: -0.6, esc: 6, op: 0.5, color: s > TP ? 0xff3b30 : 0xff9f2e });
    const c = tramo(s, CT, m3); P = [0.8 - 1.3 * c, 1.72, 5.05 - 0.4 * c]; L = [0, 1.52, 0]; sh = s > TP ? 0.15 * Math.exp(-(s - TP) * 9) : 0;
  } else {
    // los dos con su mitad (164 monedas cada uno); el avión va de ti a quien juega contigo
    X.ambiente(1);
    const K = 0.62, XA = -0.98, XB = 0.98, ZP = -0.75, v = tramo(s, m3 + 0.02, m4 + 0.5), ev = suave(v), lle = tramo(s, m4 + 0.42, m4 + 0.62);
    [XA, XB].forEach((cx, i) => X.M164.forEach(o => { const j = i === 0 ? 0.3 * Math.sin(tramo(s, m4 + 0.45 + 0.12 * o.az, m4 + 0.8 + 0.12 * o.az) * PI) * o.az : 0; X.mon(cx + o.x * K, o.y * K + j, ZP + o.z * K, o.q, K); }));
    X.luzOro(1.5, -2 + 4 * tramo(s, m3, COLA), 3.2, 3.4); X.halo(0, { x: 0, y: 1.0, z: -1.6, esc: 7, op: 0.45, color: 0xff9f2e });
    pareja(W, t, { x: XA + 0.12, z: 0.35, rot: bucleA(0.2, 0.75, suave(tramo(s, m3, m3 + 0.4))), color: X.AMBH, cq: 0.85, brillo: 0.32, qa: suave(tramo(s, m4 + 0.05, m4 + 0.4)), qp: 1 - 0.9 * lle },
      { x: XB - 0.12, z: 0.35, rot: bucleA(-0.2, -0.75, suave(tramo(s, m3, m3 + 0.4))), color: X.TURQH, cq: 0.9, brillo: 0.4, qa: suave(tramo(s, m3 - 0.05, m3 + 0.15)), qp: 1 - 0.6 * suave(tramo(s, m3 + 0.05, m3 + 0.3)) });
    const x = lerp(XB - 0.4, XA + 0.5, ev), y = 1.72 + 0.62 * Math.sin(v * PI), z = 1.0 + 0.7 * Math.sin(v * PI); X.avion({ x, y, z, ry: -PI / 2 + 0.55, rx: 0.5 - 0.8 * (1 - v), rz: 0.5 + 0.25 * Math.sin(v * 8), esc: 1.25 * (1 - 0.4 * lle) });
    X.halo(2, { x, y, z: z - 0.2, esc: 1.9, op: 0.65 * (1 - 0.6 * lle), color: 0x2dd4bf }); [0.07, 0.14, 0.21].forEach((d, i) => { const w = Math.max(0, v - d), ew = suave(w); if (v > d && v < 1) X.halo(4 + i, { x: lerp(XB - 0.4, XA + 0.5, ew), y: 1.72 + 0.62 * Math.sin(w * PI), z: 1.0 + 0.7 * Math.sin(w * PI) - 0.2, esc: 0.9 - 0.22 * i, op: 0.5 - 0.13 * i, color: 0x5eead4 }); });
    if (lle > 0) X.halo(3, { x: XA + 0.3, y: 1.6, z: -0.2, esc: 3.6, op: 0.55 * Math.sin(lle * PI) + 0.4, color: 0x2dd4bf });
    const c = suave(tramo(s, m3, COLA)); P = [0.9 - 1.5 * c, 2.1 + 0.15 * c, 6.7 - 0.35 * c]; L = [0, 1.42, 0];
  }
  W.camara(P[0] + sh * Math.sin(s * 83), P[1] + sh * Math.cos(s * 71), P[2], L[0], L[1], L[2]);
};

const SCRIPT = `
${AYUDAS}
const X3 = (${mundo.toString()})();
W3.X = X3;
${gancho.toString()}
const COREO = [${[E0, E1, E2, E3, E4, E5].map(f => f.toString()).join(',\n')}];
`;

const TRES = function (t, k, s, e, W) { const X = W.X; X.apagar(); COREO[k](t, s, e, W, X); X.fin(); };

// Capa 2D: contador grande arriba (gancho), rótulos de 2–4 palabras en el tercio de abajo y nota pequeña con la fuente.
const nota = (txt, extra = '') => `<div class="nota" ${extra}>${txt}</div>`;
const rt = (cls, txt, extra = '') => `<div class="rt ${cls}" data-t="translateX(-50%)" ${extra}>${txt}</div>`;
const AVION = `<svg viewBox="0 0 24 24" width="66" height="66" style="vertical-align:-13px;margin-left:16px" fill="none" stroke="#5eead4" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round"><path d="M21.5 2.5 2.5 9.3l7.6 4.6 4.6 7.6z"/><path d="M21.5 2.5 10.1 13.9"/></svg>`;
const ESCENAS = [
  { html: () => `<div class="cnt"><small>EL GORDO</small><b>400.000 €</b></div>
      <div class="rt sello">HACIENDA: <span class="r">−72.000 €</span></div>
      ${nota('4 millones por serie = 400.000 € por décimo<br>Ley 35/2006 (IRPF), disp. adic. 33.ª')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, r = e.seg[0].res, TI = 0.48, m2 = M[2], mL = r[0] ? r[0].ini : M[3] + 0.4, c = el.querySelector('.cnt'), b = c.querySelector('b');
      const u = tramo(s, TI, TI + 0.2), txt = dinero(400000 - 72000 * sale(u)); if (b.textContent !== txt) b.textContent = txt;
      const neto = s > TI + 0.2; c.classList.toggle('neto', neto); c.classList.toggle('cae', u > 0 && !neto); const sm = c.querySelector('small'), ts = s > m2 - 0.05 ? 'A TU CUENTA' : neto ? '<s>400.000 €</s>' : 'EL GORDO'; if (sm.dataset.v !== ts) { sm.dataset.v = ts; sm.innerHTML = ts; }
      c.style.transform = 'translate(' + (s > TI ? 11 * Math.exp(-(s - TI) * 7) * Math.sin(s * 95) : 0) + 'px,0) scale(' + (1 + 0.1 * Math.sin(tramo(s, TI, TI + 0.3) * Math.PI) + 0.07 * Math.sin(tramo(s, mL, mL + 0.35) * Math.PI)) + ')';
      golpea(el.querySelector('.rt'), s, TI + 0.05, m2 + 0.12, -3); ver(el.querySelector('.nota'), s, TI + 0.5, m2 + 0.1); } },
  { html: () => `<div class="velo"></div>${rt('turq', '<span class="t">40.000 €</span> NO PAGAN')}${rt('roja', 'DEL RESTO, <span class="r">EL 20 %</span>')}
      <div class="rt sello">HACIENDA: <span class="r">72.000 €</span></div>${nota('1 moneda = 1.000 €. Exento único por décimo: 40.000 €<br>Ley 35/2006 (IRPF), disp. adic. 33.ª: 20 % del resto', 'style="top:1540px"')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, r = e.seg[0].res, m0 = M[0], m1 = M[1], m2 = M[2], m3 = M[3], t72 = r[1] ? r[1].ini : m3 + 0.9, q = el.querySelectorAll('.rt');
      el.querySelector('.velo').style.opacity = 1 - 0.75 * tramo(s, m1, m1 + 0.4); ver(q[0], s, m0, m1 + 0.05); ver(q[1], s, m2 + 0.05, t72); golpea(q[2], s, t72 - 0.02, null, -3); ver(el.querySelector('.nota'), s, 0.3); } },
  { html: () => `${rt('amb', '¿LO <span class="a">COMPARTES</span>?')}<div class="rt sello">UNO SOLO, <span class="r">NO</span></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, q = el.querySelectorAll('.rt'); ver(q[0], s, 0.05, M[0]); golpea(q[1], s, M[1] + 0.02, null, -3); } },
  { html: () => `${rt('amb', 'EL PREMIO, <span class="a">TODO SUYO</span>')}${rt('turq', 'TU MITAD: <span class="t">164.000 €</span>')}<div class="rt sello huella"><span class="r">¿DONACIÓN?</span></div>
      ${nota('DGT, consulta V0237-17: donación si no se demuestra<br>que el décimo era compartido. Ejemplo a medias (50 %)')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, q = el.querySelectorAll('.rt'), TS = M[3] + 0.02; ver(q[0], s, M[1] + 0.2, M[2] - 0.18); ver(q[1], s, M[2] - 0.1, TS + 0.02); golpea(q[2], s, TS + 0.04, null, -4); ver(el.querySelector('.nota'), s, M[1] + 0.2); } },
  { html: () => `${rt('amb', '¿HACE FALTA <span class="a">NOTARIO</span>?')}${rt('turq', 'SI VAIS TODOS, <span class="t">NO</span>')}${rt('turq', 'TODOS, <span class="t">CON DNI</span>')}${rt('amb', 'LA PARTE <span class="a">DE CADA UNO</span>')}${rt('amb p', 'MENSAJES <span class="a">DE ANTES DEL SORTEO</span>')}
      ${nota('Comunidad de Madrid (Consumo), Banco de España y OCU.<br>Si va un representante, el banco puede pedirle un poder')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, q = el.querySelectorAll('.rt'); ver(q[0], s, 0.1, M[0]); ver(q[1], s, M[1], M[2] + 0.02); ver(q[2], s, M[2] + 0.1, M[3] + 0.02); ver(q[3], s, M[3] + 0.1, M[4] + 0.02); ver(q[4], s, M[4] + 0.2); ver(el.querySelector('.nota'), s, M[1]); } },
  { html: () => `${rt('turq', 'HASTA EL <span class="t">22 DE MARZO</span>')}<div class="rt sello">NI UNA FOTO <span class="r">EN REDES</span></div>${rt('turq', '<span class="t">MÁNDASELO</span>' + AVION)}
      <div class="cnt"><small>EL GORDO</small><b>400.000 €</b></div>${nota('Plazo para cobrar: tres meses (OCU, 4-12-2026)')}${nota('Guardia Civil: no publicar imágenes del décimo en redes')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, D = e.fin - e.ini, COLA = D - 0.55, q = el.querySelectorAll('.rt'), n = el.querySelectorAll('.nota'); ver(q[0], s, M[0] + 0.25, M[1] - 0.13); golpea(q[1], s, M[2] + 0.06, M[3] - 0.02, -3); ver(q[2], s, M[3] + 0.12, COLA); ver(n[0], s, M[0] + 0.25, M[1] - 0.13); ver(n[1], s, M[2] + 0.2, M[3] - 0.02);
      const c = el.querySelector('.cnt'); c.style.opacity = s >= COLA ? 1 : 0; } }
];

const pildoras = {
  'es-gordo-hacienda': pildora3d({
    slug: 'es-gordo-hacienda', cuenta: 'es', voz: VOZ_ELEVEN,
    T: { es: { titulo: 'El Gordo son 400.000 €: a tu cuenta llegan 328.000, y si lo compartes, que no vaya uno solo a cobrar', guion: GUION } },
    fijo: () => `<div class="hud i fmt">HACEMOS LA CUENTA</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>`,
    cssExtra: CSS, scriptExtra: SCRIPT,
    escenas: ESCENAS, tres: TRES,
    cola: 0.8, corte2d: 'seco',
    texto: { es: TEXTO }
  })
};

module.exports = { pildoras };
