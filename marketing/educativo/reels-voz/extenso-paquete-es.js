// Formato extenso (≈38 s) · @finanziapp.es (España), en 3D (reels-voz/tres.js + _paquete3d.js). Sale el miércoles 23-dic-2026, víspera de Nochebuena.
// es-paquete-entregado · «Pone entregado. Y en tu puerta no hay nada.» Guion, fuentes, cuentas y portada: guiones/2026-12-es-paquete-entregado.md.
// Voz: VOZ_ELEVEN (David Martin), sin tocar sus ajustes. Hermano en inglés: extenso-package-en.js (mismo mundo, ley de EE. UU.).
//
// Fuentes (consultadas el 22-dic-2026). LGDCU = Real Decreto Legislativo 1/2007, texto consolidado: https://www.boe.es/buscar/act.php?id=BOE-A-2007-20555
// - Art. 66 ter: el riesgo de pérdida pasa al consumidor «cuando él o un tercero por él indicado, distinto del transportista, haya adquirido su posesión
//   material»; salvo que el transporte lo encargue él o elija un transportista que la tienda no proponía.
// - Art. 66 bis: entrega en 30 días naturales como máximo, salvo pacto (1); si no cumple, se le da un plazo adicional adecuado y, si sigue sin cumplir, se puede
//   resolver (2); al momento si la fecha era esencial y se acordó antes de comprar (3.b); «recaerá en el empresario la carga de la prueba» (5).
//   Por eso el guion dice «te manda otro o te devuelve el dinero», no que el dinero vuelva solo.
// - Arts. 102 a 108: desistimiento de 14 días naturales desde que se recibe, sin motivo; el art. 103 trae las excepciones; el 107.3 deja retener el reembolso
//   hasta recibir el producto o la prueba de que se ha devuelto. Se puede desistir antes de recibirlo: considerando 40 de la Directiva 2011/83/UE («el
//   consumidor debe poder ejercer el derecho de desistimiento antes de entrar en posesión material de los bienes»), https://www.boe.es/buscar/doc.php?id=DOUE-L-2011-82312
// - Art. 76: tras el desistimiento, 14 días naturales para devolver el dinero; pasado el plazo, «tendrá derecho a reclamarla duplicada». Solo por
//   desistimiento (y art. 110, producto no disponible): no vale para el simple retraso, y el vídeo no lo dice.
// - OCU, 27/05/2026: si figura como entregado y no llegó, pedir la prueba de entrega; responde el vendedor. https://www.ocu.org/consumo-familia/compras-online/consejos/problemas-entrega-paquete
// - Los 60 € son un ejemplo; el chat y el albarán, inventados.
const { pildora3d } = require('./tres');
const { SCRIPT } = require('./_paquete3d');
const { VOZ_ELEVEN } = require('./_comun');
const { cuadra } = require('../reels/_comun');
const { limpiar } = require('../voz.cjs');

// ——— cuentas ———
const EJEMPLO = 60;
cuadra('el doble del ejemplo: 60 × 2 = 120', EJEMPLO * 2, 120);
cuadra('Nochebuena: jueves 24/12/2026', new Date(Date.UTC(2026, 11, 24)).getUTCDay(), 4);
cuadra('si cancelas el 23/12, los 14 días acaban el 06/01/2027', new Date(Date.UTC(2026, 11, 23 + 14)).toISOString().slice(0, 10), '2027-01-06');

const TEXTO = `Pone «entregado» y en tu puerta no hay nada: ese dinero no lo pierdes tú. Responde la tienda, no el repartidor. 📦

Qué dice la ley si compras a una tienda (no a un particular):
• El paquete es responsabilidad suya hasta que lo tienes tú, o alguien que tú hayas elegido. Portal, felpudo o un vecino que no elegiste: no cuenta. Un punto de recogida que elegiste tú, sí.
• La entrega la tiene que demostrar ella. Pídele la prueba.
• Si no llega, dale un plazo corto y razonable para mandarte otro. Si tampoco cumple, puedes anular la compra y recuperar el dinero. Si antes de comprar quedó claro que lo necesitabas para una fecha, puedes anularla ya.

¿Compraste por internet y ya no te sirve? Puedes cancelar sin dar motivos, incluso antes de recibirlo y hasta 14 días después. Hazlo por escrito. Tienen 14 días para devolverte el dinero; si se pasan, puedes reclamar el doble. Si ya lo tienes o te llega después, pueden esperar a que lo devuelvas. No vale para lo personalizado, lo que caduca pronto o lo precintado por higiene que ya abriste.

Mensaje para copiar:
«Mi pedido figura como entregado, pero no lo he recibido. Enviadme la prueba de entrega y otro paquete, o devolvedme el dinero.»

Si no contestan: hoja de reclamaciones y la oficina de consumo de tu ayuntamiento o comunidad.

¿Quién conoces que siga esperando un paquete? Mándaselo hoy 👇

Contenido educativo, no es asesoramiento financiero ni jurídico. Si el transporte lo contrataste tú, el riesgo es tuyo desde que sale. Los 60 € del vídeo son un ejemplo.

Fuentes: Ley de Consumidores (RDLeg 1/2007), arts. 66 bis, 66 ter, 76 y 102 a 108; Directiva 2011/83/UE, considerando 40; OCU (27/05/2026). Consultadas el 22/12/2026.

#consumidores #comprasonline #navidad #finanzaspersonales`;
cuadra('texto: ≤ 1.900 caracteres', [...TEXTO].length <= 1900, true);

const GUION = [
  [0, 'Pone *entregado*. §Y en tu puerta §no hay *nada*.'],
  [1, 'Ese dinero §*no lo pierdes tú*. §Responde *la tienda*, §no el repartidor: §te manda otro §o te *devuelve el dinero*.'],
  [2, 'Por ley, el paquete §es *cosa suya* §hasta que lo tengas *en la mano*. §¿Lo dejó en el portal? §¿O con un vecino que tú no elegiste? §*No cuenta*.'],
  [3, 'Y demostrar la entrega §le toca *a la tienda*, §no a ti.'],
  [4, '¿Lo compraste por internet §y ya no llega a tiempo? §*Cancela*: §tienen *{{14|catorce}} días* §para devolverte el dinero. §Si no, puedes reclamar *el doble*.'],
  [5, 'Escribe hoy §*a la tienda*, §con la captura. §Y manda este vídeo a quien *esté esperando un paquete*.']
];
const PALABRAS = GUION.map(([, f]) => limpiar(f)).join(' ').split(/\s+/).length;
cuadra('guion: 90–115 palabras', PALABRAS >= 90 && PALABRAS <= 115, true);

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .rt { position: absolute; left: 50%; top: 1330px; padding: 11px 32px 16px; border-radius: 22px; background: rgba(9,14,27,.93); border: 4px solid #e2e8f0;
    color: #fff; font-size: 72px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums; box-shadow: 0 12px 44px rgba(0,0,0,.5); }
  .rt.p { font-size: 60px; } .rt.g { font-size: 86px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #ef4444; background: rgba(52,7,10,.95); } .rt.turq { border-color: #5eead4; }
  .rt .a { color: #ffcf5a; } .rt .r { color: #ff8379; } .rt .t { color: #5eead4; }
  .nota { position: absolute; left: 70px; top: 1470px; max-width: 830px; font: 600 24px/1.34 ${MONO}; color: #c3cede; background: rgba(7,11,22,.84); border-radius: 10px; padding: 7px 14px; opacity: 0; }
  .flash { position: absolute; inset: 0; background: radial-gradient(circle at 50% 54%, rgba(255,246,214,.95) 0%, rgba(255,214,130,.55) 32%, rgba(255,190,90,0) 72%); opacity: 0; mix-blend-mode: screen; }
  .flash.f2 { background: radial-gradient(circle at 50% 58%, rgba(255,120,100,.95) 0%, rgba(255,60,48,.5) 36%, rgba(255,40,40,0) 76%); }
`;
const nota = (txt) => `<div class="nota">${txt}</div>`, rt = (cls, txt, st) => `<div class="rt ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;

const ESCENAS = [
  // 0 · Gancho
  { html: () => `<div class="flash"></div><div class="flash f2"></div>`,
    anim: function (s, e, el) { const R = e.seg[0].res; el.querySelector('.flash').style.opacity = 0.34 * imp(s, 0.5, 13); el.querySelector('.f2').style.opacity = 0.3 * imp(s, R[1].ini + 0.02, 9); } },
  // 1 · Quién responde
  { html: () => rt('turq', 'NO LO PIERDES <span class="t">TÚ</span>') + rt('amb', 'RESPONDE <span class="a">LA TIENDA</span>') + rt('roja', 'EL REPARTIDOR, <span class="r">NO</span>') + rt('turq', '<span class="t">OTRO PAQUETE</span>…') + rt('amb', '…O <span class="a">TU DINERO</span>') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'); ver(r[0], s, M[0], M[1] - 0.06); ver(r[1], s, R[1].ini, M[2] - 0.04); sellazo(r[2], s, M[2] + 0.02, M[3] - 0.04); ver(r[3], s, M[3] + 0.05, M[4]); ver(r[4], s, R[2].ini); el.querySelector('.flash').style.opacity = 0.3 * imp(s, R[1].ini, 9) + 0.25 * imp(s, R[2].ini + 0.05, 9); } },
  // 2 · Hasta que lo tengas en la mano; portal y vecino no cuentan
  { html: () => rt('amb', 'ES COSA DE <span class="a">LA TIENDA</span>') + rt('turq', 'HASTA <span class="t">TU MANO</span>', 'top:1390px') + rt('amb', '¿EN EL <span class="a">PORTAL</span>?', 'top:1190px') + rt('amb', '¿CON UN <span class="a">VECINO</span>?') + rt('roja', 'TÚ NO LO <span class="r">ELEGISTE</span>') + nota('RDLeg 1/2007, art. 66 ter: hasta que lo tienes tú<br>o alguien que tú hayas indicado') + `<div class="flash f2"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'); ver(r[0], s, R[0].ini, M[1] - 0.04); ver(r[1], s, R[1].ini, M[2] - 0.06); ver(r[2], s, M[2] + 0.1, M[3] - 0.08); ver(r[3], s, M[3] + 0.1, M[3] + 0.98); sellazo(r[4], s, M[3] + 1.0, M[4] - 0.1); ver(el.querySelector('.nota'), s, 0.35, M[1]); el.querySelector('.flash').style.opacity = 0.32 * imp(s, R[2].ini + 0.02, 9); } },
  // 3 · La prueba, la tienda
  { html: () => rt('roja', '¿QUIÉN <span class="r">LO FIRMÓ</span>?', 'top:1408px') + rt('amb', 'QUE LO PRUEBE <span class="a">ELLA</span>') + rt('turq', '<span class="t">TÚ, NO</span>') + nota('RDLeg 1/2007, art. 66 bis.5: la carga de la prueba<br>de la entrega es del empresario') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'); ver(r[0], s, 0.12, M[0] - 0.05); ver(r[1], s, R[0].ini + 0.05, M[1] - 0.04); ver(r[2], s, M[1]); ver(el.querySelector('.nota'), s, R[0].ini + 0.3); el.querySelector('.flash').style.opacity = 0.3 * imp(s, R[0].ini + 0.2, 9); } },
  // 4 · Cancelar: 14 días o el doble
  { html: () => rt('roja', 'NO LLEGA <span class="r">A TIEMPO</span>', 'top:1392px') + rt('turq', 'PARA <span class="t">DEVOLVÉRTELO</span>') + rt('amb', 'SI NO, <span class="a">EL DOBLE</span>') + nota('Ejemplo: compra de 60 €. El doble, solo si cancelas<br>y en 14 días no te lo han devuelto (art. 76)') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'); sellazo(r[0], s, M[0] + 0.3, M[1] - 0.05); ver(r[1], s, M[3], M[4] - 0.04); ver(r[2], s, M[4] + 0.05); ver(el.querySelector('.nota'), s, M[4] + 0.25); el.querySelector('.flash').style.opacity = 0.42 * imp(s, R[2].ini - 0.02, 9); } },
  // 5 · Acción y envío
  { html: () => rt('turq g', 'ESCRIBE <span class="t">HOY</span>', 'top:1392px') + rt('turq p', 'A QUIEN ESPERA <span class="t">UN PAQUETE</span>', 'top:1400px'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'); ver(r[0], s, 0.1, M[1]); ver(r[1], s, R[1].ini, e.fin - e.ini - 0.95); } }
];

// ————————————————————————————————————————————————————————————————————————————————————————————————————————————————
// Coreografías (página): Ek(t, s, e, W, X); s = segundos de la escena.
// ————————————————————————————————————————————————————————————————————————————————————————————————————————————————
// 0 · 0,00 s el bastón tira del lazo · 0,20 s se lleva el paquete de un tirón (queda su huella en la nieve del felpudo) · 0,50 s cae el móvil, «ENTREGADO ✓» en
// verde · «Y en tu puerta»: la cámara baja al felpudo vacío y el aviso da la vuelta en rojo · «nada»: NADA macizo encima del felpudo.
const E0 = function (t, s, e, W, X) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, TY = 0.2, TF = 0.5, m0 = M[0] + 0.1, rn = R[1].ini + 0.02, FZ = X.FZ;
  const sh = sacude(s, [[TY, 0.07], [TF, 0.13], [rn, 0.15]]);
  camara(W, via(s, [[0, [0.52, 0.86, 3.62], [0.04, 0.74, 0.2]], [TY, [0.47, 0.84, 3.46], [0.04, 0.76, 0.2], 'r'], [TF - 0.05, [0.3, 0.98, 3.5], [0.02, 0.78, 0.2], 'g'], [m0, [0.1, 0.92, 3.24], [0, 0.72, 0.2], 'r'], [m0 + 0.4, [-0.42, 1.72, 2.95], [0, 0.62, 0.3]], [D + 0.3, [-0.16, 1.5, 2.62], [0, 0.6, 0.32], 'r']]), sh);
  const cae1 = tramo(s, TF - 0.24, TF), rojo = suave(tramo(s, m0, m0 + 0.22));
  X.luz({ hemi: 0.74, sol: 0.95, contra: 0.4, fondo: 0x0a1020, suelo: 0x1a2236, cal: [lerp(2.0, 1.2, rojo), 0, 2.2, lerp(1.7, 0.7, rojo)], col: rojo > 0.5 ? [1.5, 0.6, 1.9, 0.1, 0xff3b30] : [1.3 * cae1 + 1.4 * imp(s, TF, 6), 0, 0.9, 1.7, 0x22e06a] }); X.sombra(3.2, 0, 0.6, 0.3);
  X.casa({ t }); X.nieve(t, 0, 0, 1.7, 3.4, 3.0, 2.8, 0.8);
  // paquete y bastón
  const u = Math.max(0, s - TY), sube = s < TY ? 0.012 * Math.sin(s * 70) * tramo(s, 0, TY) + 0.02 * tramo(s, 0.03, TY) : 1.6 * u + 34 * u * u, gz = s < TY ? 0.02 * Math.sin(s * 55) : -0.5 * Math.min(1, u * 5) * Math.sin(u * 9);
  if (sube < 5) { X.paquete(0, { x: 0.25 * u, y: 0.034 + sube, z: FZ, ry: -0.2 + 3 * u, rz: gz, aplasta: s < TY ? 1 - 0.05 * Math.sin(tramo(s, 0.08, TY) * PI) : 1 + 0.12 * Math.min(1, u * 8) }); X.baston({ x: 0.25 * u, y: 0.034 + sube + X.BH + 0.03 + (s < TY ? 0.02 * tramo(s, 0, 0.16) : 0), z: FZ + 0.03, rz: gz * 0.4 }); }
  X.polvo(s, TY, 0, 0.05, FZ, 1); X.onda(0, s, TY, 0, 0.05, FZ, 1.5, 0xdfe9ff); X.halo({ x: 0, y: 0.5, z: FZ, esc: 2.6, op: 0.55 * imp(s, TY, 8), color: 0xeaf2ff });
  // móvil y aviso
  if (cae1 > 0) {
    const b = tramo(s, TF, TF + 0.22), salto = suave(tramo(s, m0, m0 + 0.4)), y0 = 0.035 + 1.045 * 0.56;
    const P0 = [0, y0 + 3.4 * (1 - cae1 * cae1) + 0.05 * Math.sin(b * PI) * (1 - b), FZ + 0.28], P1 = [-0.47, 0.075 + 1.045 * 0.42, -0.06];
    const p = mezcla(P0, P1, salto); p[1] += 0.3 * Math.sin(salto * PI);
    X.movil({ x: p[0], y: p[1], z: p[2], rx: -0.03 * (1 - salto), ry: lerp(0.05, 0.34, salto) + 0.5 * (1 - cae1) + 0.03 * Math.sin(s * 4) * (1 - salto), rz: 0.06 * imp(s, TF, 7) * Math.sin((s - TF) * 40) + 0.05 * salto + 0.05 * imp(s, m0 + 0.4, 7) * Math.sin((s - m0) * 38) * (s > m0 + 0.4 ? 1 : 0), esc: lerp(0.56, 0.42, salto), p: { tipo: 'aviso', r: Math.round(rojo * 4) / 4 } });
    X.halo({ x: p[0], y: p[1], z: p[2] - 0.2, esc: 2.4, op: 0.26 * cae1 + 0.4 * imp(s, TF, 6), color: rojo > 0.5 ? 0xff3b30 : 0x22e06a });
    X.onda(1, s, TF, 0, 0.05, FZ + 0.25, 1.6, 0xb8ffd2); X.polvo(s, TF, 0, 0.05, FZ + 0.25, 0.6);
    if (s > TF - 0.04) { const a = rebote(tramo(s, TF - 0.04, TF + 0.16)), g = suave(tramo(s, m0 + 0.02, m0 + 0.34)); X.encara(X.aviso, { px: 540, py: lerp(1236, 606, salto) + 6 * Math.sin(s * 5), d: 2.15, ancho: lerp(930, 860, salto) * a * (1 + 0.06 * Math.sin(tramo(s, m0 + 0.3, m0 + 0.5) * PI)), an: 1, rx: PI * g, ry: 0.07 * Math.sin(s * 3.1), rz: -0.03 + 0.02 * Math.sin(s * 4) }); }
  }
  // hueco: contorno del paquete que falta y NADA
  if (s > m0 + 0.14) X.fantasma({ x: 0, y: 0.036, z: FZ, ry: -0.2, op: (0.55 + 0.45 * Math.sin(s * 17)) * tramo(s, m0 + 0.14, m0 + 0.26) * (s > rn ? 0.55 : 1) });
  X.cae('nada', 'NADA', s, rn, { px: 548, py: 1040, d: 2.0, alto: 262, max: 930, rz: -0.04, mat: X.ROJO3 }); X.polvo(s, rn, 0, 0.05, FZ, 0.8); X.onda(2, s, rn, 0, 0.05, FZ, 1.7, 0xff6a5a);
};

// 1 · Foco sobre ti (tus 60 €, a salvo) → se enciende la tienda → el repartidor queda fuera → otro paquete… o tu dinero.
const E1 = function (t, s, e, W, X) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, m0 = M[0], tT = R[1].ini, m2 = M[2], m3 = M[3], tD = R[2].ini + 0.04, tP = m3 + 0.42;
  const YO = [-0.86, 0.35], RE = [0.84, 0.3], sh = sacude(s, [[m0, 0.08], [tT, 0.15], [m2, 0.1], [tP, 0.08], [tD, 0.14]]), on = tramo(s, tT - 0.02, tT + 0.05), fuera = tramo(s, m2 + 0.36, m2 + 1.04);
  camara(W, via(s, [[0, [-0.35, 1.6, 4.5], [-0.84, 1.5, 0.3]], [M[1] - 0.05, [-0.66, 1.58, 4.05], [-0.86, 1.52, 0.3], 'r'], [tT, [0.05, 1.75, 5.9], [0.0, 1.98, -3.2]], [m2 - 0.06, [0.14, 1.75, 5.5], [0.02, 1.98, -3.2], 'r'], [m2 + 0.2, [0.55, 1.55, 4.7], [0.52, 1.42, 0.2]], [m3 - 0.04, [0.72, 1.55, 4.75], [0.84, 1.42, 0.2], 'r'], [m3 + 0.34, [-0.1, 1.7, 5.4], [-0.32, 1.42, -0.6]], [M[4], [-0.2, 1.7, 5.15], [-0.36, 1.42, -0.6], 'r'], [tD, [0.0, 1.85, 6.2], [0, 1.6, -1]], [D + 0.3, [0.22, 1.85, 5.8], [0, 1.6, -1], 'r']]), sh);
  X.luz({ hemi: lerp(0.4, 0.8, on), sol: lerp(0.35, 1.1, on), contra: 0.8, fondo: 0x0a1020, suelo: 0x18223c, cal: [2.6 * on, 0, 2.2, -1.4], foco: s < tT ? [3.6, YO[0], YO[1]] : s < m3 ? [4 * tramo(s, m2, m2 + 0.05), RE[0] + 3 * fuera, RE[1], 0xff8a7a] : [1.8, YO[0], YO[1]] }); X.sombra(5, 0, 0.8, -0.6);
  X.navidad(t, 0.8); X.nieve(t, 0, 0, 0, 7, 4.4, 7, 0.75); X.tienda({ x: 0, z: -3.3, luz: on * (s < tT + 0.16 ? 0.55 + 0.45 * Math.sin((s - tT) * 90) : 1) });
  X.halo({ x: 0, y: 3.0, z: -3.0, esc: 6.5, op: 0.22 * on + 0.6 * imp(s, tT, 5), color: OROH });
  // tú: primero con los 60 € en rojo entre las manos; en «no lo pierdes tú» son de oro y levantas los brazos
  const rec = suave(tramo(s, m3 + 0.1, tP)), fel = suave(tramo(s, tD, tD + 0.3)), alza = suave(tramo(s, m0 - 0.04, m0 + 0.2)) * (1 - suave(tramo(s, M[1], M[1] + 0.3)));
  W.heroe({ x: YO[0], z: YO[1], gira: 0.25, luz: 0.3 + 0.6 * tramo(s, m0 - 0.05, m0 + 0.1), brazos: Math.max(0.92 * alza, 0.92 * fel) }); if (s < m0 + 0.2) abraza(W.H, 1 - alza); else if (rec > 0 && fel < 1) abraza(W.H, rec * (1 - fel));
  if (s < tT - 0.1) { const q = tramo(s, tT - 0.4, tT - 0.1); if (s < m0) X.cifra('r60', '60 €', { px: 540 + 9 * Math.sin(s * 61), py: 1010 + 8 * Math.cos(s * 53), d: 2.9, alto: 230 * rebote(tramo(s, -0.2, 0.12)), rz: 0.05 * Math.sin(s * 40), mat: X.ROJO3 }); else X.cae('o60', '60 €', s, m0 + 0.02, { px: 540, py: 1010 - 1300 * q * q, d: 2.9, alto: 270, rz: -0.03 }); const c = X.enPantalla(540, 1010, 3.4); X.halo({ x: c[0], y: c[1], z: c[2], esc: 3, op: (0.8 * imp(s, m0, 4) + 0.12) * (1 - q), color: s < m0 ? 0xff5a4a : OROH }); }
  X.onda(0, s, m0, YO[0], 0.03, YO[1], 1.7, 0x5eead4);
  // el repartidor: el foco rojo lo señala y se va por donde vino
  const px = RE[0] + 3.4 * fuera * fuera, luzR = tramo(s, m2, m2 + 0.05), gr = suave(tramo(s, m2 + 0.14, m2 + 0.36)), visR = s > tT - 0.3 && fuera < 1;
  W.multitud(t, { directo: (i) => i === 0 && visR ? { x: px, z: RE[1], rot: lerp(-0.3, 1.45, gr), amp: gr, fase: s * 15, color: ROJOH, cq: 0.8 * luzR, brillo: 0.35 } : FUERA }); if (visR) { X.gorra.visible = true; X.pon(X.carretilla, { x: px + lerp(0.5, 0.62, gr), z: RE[1] + 0.05, ry: lerp(-0.35, 1.2, gr), rz: 0 }); }
  // otro paquete: sale de la tienda y cae en tus manos
  if (s > m3 - 0.02) { const v = tramo(s, m3, tP), B = regazo(YO[0], YO[1], 0.25, 1.06), A = [1.0, 0.6, -2.7], p = mezcla(A, B, v), baja = suave(tramo(s, tD - 0.15, tD + 0.2)); p[1] += 1.5 * 4 * v * (1 - v) * 0.6; if (baja > 0) { p[0] += 0.75 * baja; p[1] = lerp(p[1], 0.02, baja * baja); p[2] += 0.2 * baja; }
    X.paquete(0, { x: p[0], y: p[1], z: p[2], ry: 0.25 + 6.28 * (1 - v), rx: 0.5 * Math.sin(v * PI), esc: lerp(0.42, 0.62, v), aplasta: 1 - 0.18 * Math.sin(tramo(s, tP, tP + 0.2) * PI) }); X.halo({ x: p[0], y: p[1] + 0.25, z: p[2] - 0.3, esc: 1.9, op: 0.2 + 0.6 * imp(s, tP, 6), color: TURQH }); X.polvo(s, tP, B[0], B[1], B[2], 0.4); }
  // o tu dinero: chorro de monedas y los 60 € de oro
  X.chorro(s, M[4] - 0.05, D + 0.3, [1.0, 1.1, -2.9], [YO[0] + 0.1, 2.0, YO[1] + 0.35], 1.0, 110, 0.85); X.lluvia(s, tD, { n: 90, dur: 0.9, de: [0, 4.6, 0.3], abre: [1.4, 0.5, 0.8], v: [0, -1.5, 0], dv: [0.4, 0.8, 0.4], sem: 3 });
  X.cae('d60', '60 €', s, tD, { px: 560, py: 1130, d: 2.3, alto: 300, max: 900, rz: -0.03 });
};

// 2 · El paquete va encadenado a la tienda hasta que llega a tu mano (la cadena salta). Portal y vecino, dos plantas del mismo edificio: NO CUENTA, dos sellazos.
const E2 = function (t, s, e, W, X) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, m1 = M[1], tM = R[1].ini + 0.1, c1 = M[2] - 0.08, m3 = M[3] - 0.05, tN = R[2].ini + 0.03, tN2 = tN + 0.24, P2 = X.P2;
  if (s < c1) {
    const YO = [1.22, -0.05], g = -0.5, sh = sacude(s, [[R[0].ini, 0.07], [tM, 0.15]]), en = sale(tramo(s, -0.1, 0.3));
    camara(W, via(s, [[0, [-0.1, 0.98, 3.8], [-0.2, 1.12, -1]], [m1 - 0.1, [0.1, 0.99, 3.45], [-0.12, 1.12, -1], 'r'], [tM, [0.66, 1.5, 4.35], [0.52, 1.42, 0]], [c1, [0.78, 1.5, 4.0], [0.62, 1.42, 0], 'r']]), sh);
    X.luz({ hemi: 0.8, sol: 1.1, contra: 0.9, fondo: 0x0a1020, suelo: 0x18223c, cal: [2.6, -1.0, 2.0, 0.9], col: [2 * tramo(s, tM, tM + 0.1), YO[0], 1.8, 1.4, 0x2dd4bf] }); X.sombra(4, 0, 0.7, 0); X.navidad(t, 0.8); X.nieve(t, 0, 0, 0, 6, 4, 6, 0.75);
    X.tienda({ x: -1.15, z: -6.2, rot: 0.1, luz: 1 }); X.halo({ x: -1.15, y: 1.4, z: -5.4, esc: 8, op: 0.2 + 0.4 * imp(s, R[0].ini, 4), color: OROH });
    W.heroe({ x: YO[0], z: YO[1], gira: g, luz: 0.3 + 0.6 * tramo(s, tM - 0.05, tM + 0.1) }); abraza(W.H, suave(tramo(s, m1, tM - 0.05)));
    const B = regazo(YO[0], YO[1], g, 1.06), A = [0.12 - 2.2 * (1 - en), 0.47, 0.25], v = tramo(s, m1, tM), w = suave(v), p = mezcla(A, B, w), k = lerp(0.9, 0.62, w), tira = R[0].ini, td = imp(s, tira, 5) * Math.sin((s - tira) * 30);
    p[1] += 0.45 * Math.sin(v * PI) + 0.035 * Math.sin(s * 5) * (1 - v); p[0] += (0.04 * Math.sin(s * 4) - 0.12 * td) * (1 - v);
    X.candado({ t: s, rota: s < tM ? -1 : s - tM }); X.paquete(3, { x: p[0], y: p[1], z: p[2], ry: lerp(-0.3, g, w) + 0.07 * Math.sin(s * 3.3) * (1 - v), rz: 0.05 * Math.sin(s * 4.1) * (1 - v) + 0.14 * Math.sin(v * PI * 2), esc: k, aplasta: 1 - 0.16 * Math.sin(tramo(s, tM, tM + 0.2) * PI) });
    X.cadena([-1.75, 0.9, -5.9], s < tM ? [p[0] - 0.44 * k, p[1] + 0.36 * k, p[2] + 0.1] : [B[0] - 0.3, B[1] + 0.22, B[2]], { comba: 0.25 * (1 - w), lado: lerp(0.22, 0.02, w) + 0.1 * td, esc: 1.25, rota: s < tM ? -1 : s - tM });
    X.halo({ x: p[0], y: p[1] + 0.3, z: p[2] - 0.45, esc: 2.4, op: 0.18 + 0.35 * imp(s, R[0].ini, 4) + 0.7 * imp(s, tM, 5), color: s < tM ? OROH : TURQH });
  } else {
    const tC = M[2] + 0.2, sh = sacude(s, [[tC, 0.1], [m3 + 0.24, 0.05], [m3 + 1.05, 0.08], [tN, 0.2], [tN2, 0.2]]), ab = suave(tramo(s, m3 + 0.05, m3 + 0.4)), ancho = s > tN - 0.12;
    camara(W, via(s, [[c1, [0.05, 1.25, 4.7], [-0.34, 1.12, 0]], [m3 - 0.02, [-0.45, 1.2, 4.2], [-0.36, 1.1, 0], 'r'], [m3 + 0.3, [0.3, P2 + 1.25, 4.3], [0, P2 + 1.14, 0]], [m3 + 1.0, [0.02, P2 + 1.25, 4.05], [0, P2 + 1.14, 0], 'r'], [m3 + 1.16, [-0.1, P2 + 1.3, 3.5], [0, P2 + 1.22, 0], 'g'], [M[4] - 0.14, [-0.2, P2 + 1.3, 3.35], [0, P2 + 1.22, 0], 'r'], [tN - 0.02, [0.5, 3.0, 11.2], [0, 3.2, 0], 'g'], [D + 0.3, [-0.3, 3.0, 10.3], [0, 3.2, 0], 'r']]), sh);
    X.luz({ hemi: 0.8, sol: 1.05, contra: 0.3, fondo: 0x0a1020, suelo: 0x18223c, cal: [2.0, 0.4, ancho ? P2 : lerp(1.6, P2 + 1.6, ab), ancho ? 3.4 : 1.7, 0xffd9a0], col: ancho ? [4 * imp(s, tN, 3), 0, P2, 3.2, 0xff3b30] : s > m3 + 1.02 ? [1.1, 0.5, P2 + 1.7, 1.5, 0xff3b30] : null }); X.sombra(ancho ? 5 : 3.4, 0, ancho ? 2.6 : lerp(0.8, P2 + 0.8, ab), 0); X.navidad(t, 0.9); if (ancho) X.nieve(t, 0, 0, 2.4, 9, 7, 4, 0.9);
    X.portal({ abre: ab });
    const c = tramo(s, tC - 0.26, tC), b = tramo(s, tC, tC + 0.24); if (c > 0) { X.paquete(0, { x: -0.04, y: 0.01 + 2.5 * (1 - c * c) + 0.12 * Math.sin(b * PI) * (1 - b), z: 0.55, ry: -0.3, rz: 0.16 * (1 - c), esc: 0.86, aplasta: 1 - 0.14 * Math.sin(tramo(s, tC, tC + 0.12) * PI) }); X.polvo(s, tC, -0.04, 0.03, 0.55, 0.5); }
    const vx = 0.02, vz = 0.02, gi = -0.1 + 0.08 * Math.sin(s * 2.4), B = regazo(vx, vz, gi, 1), bo = 0.025 * Math.sin(s * 6); W.multitud(t, { directo: (i) => i === 1 ? { x: vx, z: vz, rot: gi, color: AMBH, cq: 0.9, brillo: 0.22, amp: 0 } : FUERA }); W.gente[1].g.position.y = P2; abraza(W.gente[1], 1); X.paquete(1, { x: B[0], y: P2 + B[1] + bo, z: B[2], ry: gi - 0.15, esc: 0.6 }); X.halo({ x: vx, y: P2 + 1.4, z: -0.3, esc: 3, op: 0.28 * ab, color: 0xffb45a });
    [[0, tN, 500, 830, -0.1], [1, tN2, 590, 1345, 0.07]].forEach(([k, a, px, py, rz]) => { if (s < a - 0.12) return; const u = tramo(s, a - 0.12, a), w = tramo(s, a, a + 0.18), z = s < a ? 1 + 2.2 * (1 - u * u) : 1 - 0.1 * Math.sin(w * PI) * (1 - w); X.encara(X.sello[k], { px, py, d: 3.0 - 0.1 * k, ancho: 760 * z, an: 1.5, rz: rz + 0.015 * Math.sin(s * 3 + k), ry: 0.05 * Math.sin(s * 2 + k) }); });
    if (ancho) { X.halo({ x: 0, y: P2 + 1.2, z: 1.6, esc: 7, op: 0.6 * imp(s, tN, 6), color: 0xff4a3a }); X.halo({ x: 0, y: 1.2, z: 1.6, esc: 7, op: s > tN2 ? 0.6 * imp(s, tN2, 6) : 0, color: 0xff4a3a }); }
  }
};

// 3 · El albarán con la firma vacía bajo la lupa; «a la tienda»: sale volando y se estampa en su escaparate. Tú, tan tranquilo.
const E3 = function (t, s, e, W, X) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, tV = R[0].ini - 0.16, tG = R[0].ini + 0.2, m1 = M[1], sh = sacude(s, [[tG, 0.17], [m1 + 0.05, 0.05]]), v = tramo(s, tV, tG), w = v * v * (3 - 2 * v), la = 0.5 + 0.5 * Math.sin(s * 15);
  camara(W, via(s, [[0, [0.5, 1.72, 4.5], [0.0, 1.42, 1.0]], [tV, [-0.12, 1.66, 4.15], [0, 1.42, 1.0], 'r'], [tG + 0.06, [0.25, 1.8, 5.2], [0, 1.7, -3], 'g'], [D + 0.3, [-0.25, 1.75, 4.7], [-0.05, 1.7, -3], 'r']]), sh);
  X.luz({ hemi: lerp(0.55, 0.85, v), sol: lerp(0.7, 1.2, v), contra: 0.9, fondo: 0x0a1020, suelo: 0x18223c, cal: [3 * v, 0, 2.2, -1.6], foco: [3.5 * (1 - v), 0, 1.0] }); X.sombra(4.5, 0, 1, -0.8); X.navidad(t, 0.8); X.nieve(t, 0, 0, 0, 7, 4.4, 7, 0.7);
  X.tienda({ x: 0, z: -3.3, luz: 0.15 + 0.85 * tramo(s, tG - 0.05, tG + 0.05) });
  const P = mezcla([0.02, 1.5, 1.35], [-0.66, 1.12, -3.12], w), en = sale(tramo(s, -0.15, 0.25)); P[1] += 0.9 * Math.sin(v * PI) + 0.02 * Math.sin(s * 3) * (1 - v);
  X.albaran({ x: P[0], y: P[1], z: P[2], rx: -0.04 - 2 * PI * w, ry: lerp(lerp(0.9, 0.12, en) - 0.3 * tramo(s, 0.2, tV), 0, w), rz: 0.03 * (1 - w) + 0.05 * w + 0.05 * imp(s, tG, 6) * Math.sin((s - tG) * 40), esc: lerp(0.73, 1.0, w), late: la, tx: ['PRUEBA DE ENTREGA', 'PEDIDO', '1 paquete', 'ENTREGADO A', '¿A quién?', 'FIRMA', '¿?'] });
  X.halo({ x: P[0], y: P[1], z: P[2] - 0.3, esc: 3.4, op: 0.3 + 0.8 * imp(s, tG, 6), color: s < tG ? 0xffe2b0 : OROH });
  if (v < 0.5) { const q = suave(tramo(s, 0.05, tV - 0.1)), a = X.enPantalla(lerp(900, 560, q) + 26 * Math.sin(s * 5), lerp(760, 1165, q) + 14 * Math.cos(s * 6) + 1700 * v * v, 2.45); X.lupa.visible = true; X.lupa.position.set(a[0], a[1], a[2]); X.lupa.quaternion.copy(W.cam.quaternion); X.lupa.scale.setScalar(0.62); X.lupa.rotateZ(0.12 * Math.sin(s * 3)); }
  const ap = rebote(tramo(s, m1 - 0.1, m1 + 0.2)); if (ap > 0) { W.heroe({ x: 0.62, z: 0.6, y: -2.2 * (1 - ap), gira: -0.25, luz: 0.9, brazos: suave(tramo(s, m1 + 0.05, m1 + 0.35)) * (0.9 + 0.08 * Math.sin(s * 14)) }); }
  X.onda(0, s, m1 + 0.05, 0.62, 0.03, 0.6, 1.5, 0x5eead4);
};

// 4 · 23, 24… 25 y no ha llegado → clic en CANCELAR → el calendario corre 14 días y vuelve el dinero → día 15 sin pagar: 60 € se vuelven 120 €.
const E4 = function (t, s, e, W, X) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, m0 = M[0], c1 = M[1] - 0.14, tC = R[0].ini + 0.16, c2 = M[2] - 0.1, t14 = R[1].ini + 0.12, m3 = M[3], c3 = M[4] - 0.08, t2 = R[2].ini - 0.02;
  const NAV = [['DIC 2026', '23', 'MIÉRCOLES', '#b91c1c', '#cbd5e1', '#0f172a'], ['DIC 2026', '24', 'NOCHEBUENA', '#b91c1c', '#0f766e', '#ffffff'], ['DIC 2026', '25', 'NAVIDAD', '#b91c1c', '#0f766e', '#ffffff']], DI = (n) => n > 14 ? ['DÍA', '15', 'SIN PAGAR', '#b91c1c', '#ef4444', '#ffffff'] : ['DÍA', String(n), null, '#0f766e'];
  X.navidad(t, 0.9); X.nieve(t, 0, 0, 0, 6, 4, 5, 0.7);
  if (s < c1) {
    const t1 = 0.25 + (m0 - 0.25) * 0.42, tR = m0 + 0.32, sh = sacude(s, [[0.12, 0.05], [t1 + 0.14, 0.06], [tR, 0.14]]), a1 = tramo(s, t1 - 0.14, t1 + 0.26), a2 = tramo(s, tR - 0.2, tR + 0.26), k = a2 > 0 ? 2 : a1 > 0 ? 1 : 0, a = a2 > 0 ? a2 : a1;
    camara(W, via(s, [[0, [0.8, 1.5, 4.6], [0, 1.42, 0]], [t1, [0.35, 1.5, 4.15], [0, 1.4, 0], 'r'], [tR, [-0.2, 1.5, 4.0], [0, 1.4, 0], 'r'], [c1, [-0.7, 1.5, 3.75], [0, 1.36, 0], 'r']]), sh); X.luz({ hemi: 0.8, sol: 1.2, contra: 1.0, fondo: 0x0a1020, suelo: 0x18223c, cal: [2, 0, 2.5, 2] }); X.sombra(3.5, 0, 0.8, 0);
    X.calendario({ x: 0, y: 2.1 + 2.4 * Math.pow(1 - tramo(s, -0.2, 0.12), 2), z: 0, ry: 0.12 * Math.sin(s * 2), rz: 0.03 * Math.sin(s * 3.1) + 0.05 * imp(s, tR, 5) * Math.sin(s * 40), esc: 1.2, abajo: NAV[k], hoja: a > 0 && a < 1 ? NAV[k - 1] : null, a: suave(a) });
    X.halo({ x: 0, y: 1.3, z: -0.8, esc: 5, op: 0.3 + 0.6 * imp(s, tR, 5) + 0.3 * imp(s, t1 + 0.1, 5), color: s > tR ? 0xff4a3a : OROH });
  } else if (s < c2) {
    const sh = sacude(s, [[tC, 0.12]]), h = tramo(s, tC - 0.05, tC) * (1 - 0.35 * tramo(s, tC + 0.05, tC + 0.25)), ok = s > tC + 0.03; camara(W, via(s, [[c1, [0.3, 1.5, 4.6], [0, 1.4, 0]], [c2, [-0.15, 1.5, 4.2], [0, 1.4, 0], 'r']]), sh); X.luz({ hemi: 0.8, sol: 1.1, contra: 1.0, fondo: 0x0a1020, suelo: 0x18223c, col: [1.6 * imp(s, tC, 3) + 0.4, 0, 1.4, 1.6, ok ? 0x2dd4bf : 0xff3b30] });
    X.encara(X.boton({ txt: ok ? 'CANCELADO' : 'CANCELAR', ok, hunde: h }), { px: 540, py: 900, d: 3.6, ancho: 960 * rebote(tramo(s, c1 - 0.05, c1 + 0.16)), an: 2.12, rx: -0.12, ry: 0.12 * Math.sin(s * 2) });
    const v = suave(tramo(s, c1 + 0.02, tC - 0.02)), cl = Math.sin(tramo(s, tC - 0.06, tC + 0.12) * PI); X.encara(X.cursor, { px: lerp(1180, 640, v), py: lerp(1720, 965, v) - 6 * cl, d: 2.9 + 0.12 * cl, ancho: 215 * (1 - 0.12 * cl), an: 0.73, rx: 0.1, ry: -0.2, rz: 0.12 });
    const c = X.enPantalla(540, 900, 4.2); X.halo({ x: c[0], y: c[1], z: c[2], esc: 5, op: 0.25 + 0.9 * imp(s, tC, 5), color: ok ? TURQH : 0xff4a3a });
  } else if (s < c3 + 0.62) {
    const t15 = c3 + 0.2, sh = sacude(s, [[t14, 0.13], [t15, 0.14]]), g = tramo(s, c2, c3), paso = (m3 + 0.08 - c2) / 13.4, q15 = tramo(s, c3 - 0.04, t15 + 0.1), n = Math.min(13, Math.max(0, (s - c2) / paso)), k = Math.min(13, Math.floor(n)), a = k < 13 ? n - k : q15 < 1 ? q15 : 0, d = q15 >= 1 ? 15 : k + (a > 0 ? 2 : 1), sube = suave(tramo(s, c3 + 0.42, c3 + 0.62)), mal = s > t15 - 0.06;
    camara(W, via(s, [[c2, [-0.7, 1.5, 4.1], [0, 1.45, 0]], [m3, [0.25, 1.55, 4.3], [0, 1.4, 0], 'r'], [c3, [0.5, 1.6, 4.6], [0, 1.4, 0], 'r'], [t15, [0.1, 1.55, 3.7], [0, 1.52, 0], 'g'], [c3 + 0.62, [0.0, 1.55, 3.6], [0, 1.52, 0], 'r']]), sh); X.luz({ hemi: 0.8, sol: 1.2, contra: 1.0, fondo: 0x0a1020, suelo: 0x18223c, cal: [mal ? 1 : 2.2, 0, 2.5, 2], col: [mal ? 2.4 : 0, 0, 1.6, 1.8, 0xff3b30] }); X.sombra(3.5, 0, 0.8, 0);
    X.calendario({ x: 0, y: 2.35 + 2.4 * sube, z: 0, ry: -0.1 + 0.2 * g, rz: 0.02 * Math.sin(s * 30) * (1 - tramo(s, m3, m3 + 0.1)) + 0.06 * imp(s, t15, 6) * Math.sin(s * 42), esc: 1.05, abajo: DI(d), hoja: a > 0 ? DI(d - 1) : null, a });
    X.halo({ x: 0, y: 1.7, z: -0.8, esc: 5, op: 0.35 + 0.5 * imp(s, t14, 4) + 0.5 * imp(s, t15, 4), color: mal ? 0xff4a3a : 0x2dd4bf });
    if (s < m3 + 0.1) X.cae('d14', '14 DÍAS', s, t14, { px: 540, py: 1180 + 900 * Math.pow(tramo(s, m3 - 0.12, m3 + 0.1), 2), d: 2.3, alto: 205, max: 900, rz: -0.03 });
    if (s > m3 - 0.08 && s < c3 + 0.3) { X.cae('v60', '60 €', s, m3 + 0.1, { px: 540 + 1500 * Math.pow(tramo(s, c3 - 0.02, c3 + 0.3), 2), py: 1130, d: 2.3, alto: 270, rz: 0.03 }); } if (s < c3 + 0.1) X.lluvia(s, m3, { n: 70, dur: 0.9, de: [0, 4.4, 0.6], abre: [1.2, 0.5, 0.5], v: [0, -2, 0], sem: 5 });
  } else {
    const c4 = c3 + 0.62, sh = sacude(s, [[c4 + 0.1, 0.06], [R[2].ini - 0.44, 0.06], [t2, 0.2]]), j = suave(tramo(s, t2 - 0.26, t2 - 0.02)), oro = tramo(s, t2, t2 + 0.1); camara(W, via(s, [[c4, [0.5, 1.4, 4.4], [0, 1.4, 0]], [t2 - 0.1, [0.15, 1.45, 4.0], [0, 1.4, 0], 'r'], [t2 + 0.12, [-0.1, 1.7, 5.0], [0, 1.4, 0], 'g'], [D + 0.3, [-0.35, 1.65, 4.6], [0, 1.4, 0], 'r']]), sh); X.luz({ hemi: lerp(0.45, 0.85, oro), sol: lerp(0.6, 1.3, oro), contra: 0.9, fondo: 0x0a1020, suelo: 0x18223c, cal: [2 + 1.6 * oro, 0, 2.6, 2], foco: [5 * (1 - oro), 0, 0.4] });
    if (s < t2) { X.cae('a60', '60 €', s, c4 + 0.1, { px: 540, py: lerp(800, 940, j), d: 2.6, alto: 262 }); const q = R[2].ini - 0.44; if (s > q - 0.13) X.cae('b60', '60 €', s, q, { px: 540, py: lerp(1120, 940, j), d: 2.5, alto: 262 }); }
    X.cae('d120', '120 €', s, t2, { px: 540, py: 960, d: 2.2, alto: 340, max: 940, rz: -0.03 }); const c = X.enPantalla(540, 960, 3.4); X.halo({ x: c[0], y: c[1], z: c[2], esc: 5, op: 0.95 * imp(s, t2, 3) + 0.3 * oro + 0.2, color: OROH });
    X.lluvia(s, t2 - 0.03, { n: 190, dur: 1.5, de: [0, 5.4, -0.2], abre: [1.8, 0.8, 0.9], v: [0, -2.4, 0], dv: [0.4, 0.8, 0.4], sem: 17 });
  }
};

// 5 · El mensaje a la tienda con la captura → avión de papel hasta quien espera en su puerta → llega un paquete (y vuelve el bastón: bucle).
const E5 = function (t, s, e, W, X) {
  const M = e.seg[0].marcas, R = e.seg[0].res, T0 = e.fin - e.ini, m0 = M[0], m1 = M[1], c1 = M[2] - 0.06, rq = R[1].ini, FZ = X.FZ;
  if (s < c1) {
    const n = tramo(s, 0.2, 0.36) + tramo(s, m0 + 0.12, m0 + 0.3) + tramo(s, m1 + 0.06, m1 + 0.24), sh = sacude(s, [[0.05, 0.05], [0.3, 0.03], [m0 + 0.2, 0.04], [m1 + 0.14, 0.09]]);
    camara(W, via(s, [[0, [0.5, 1.45, 3.6], [0, 1.4, 0]], [c1, [-0.3, 1.45, 3.2], [0, 1.4, 0], 'r']]), sh); X.luz({ hemi: 0.8, sol: 1.2, contra: 1.0, fondo: 0x0a1020, suelo: 0x18223c, col: [1.6, 0, 1.4, 1.4, 0x2dd4bf] }); X.sombra(3.5, 0, 0.8, 0); X.navidad(t, 0.9); X.nieve(t, 0, 0, 0, 6, 4, 5, 0.7);
    if (s < 0.42) { const q = suave(tramo(s, 0.02, 0.4)); X.cifra('d120', '120 €', { px: 540, py: lerp(960, 760, q), d: lerp(2.2, 3.05, q), alto: 340 * (1 - q) + 6, max: 940, rz: -0.03 - 0.4 * q }); }
    const y = rebote(tramo(s, -0.12, 0.3)); X.movil({ x: 0, y: 1.33 - 2.2 * (1 - y), z: 0, ry: 0.16 * Math.sin(s * 2.2), rz: -0.02, esc: 0.9, p: { tipo: 'chat', n: Math.round(n * 12) / 12, quien: 'La tienda', hoy: 'HOY', a: ['Pone entregado', 'y no ha llegado.'], b: ['Enviadme otro', 'o mi dinero.'] } }); X.halo({ x: 0, y: 1.4, z: -0.5, esc: 5, op: 0.4 + 0.3 * imp(s, m0, 4), color: TURQH });
  } else {
    const tA = rq + 0.42, tP = Math.max(tA + 0.75, Math.min(tA + 1.2, T0 - 1.25)), TB = T0 - 0.42, sh = sacude(s, [[tA, 0.05], [tP, 0.12]]), u = tramo(s, c1, tA), FX = -0.92, FZ2 = 0.55;
    camara(W, via(s, [[c1, [1.15, 1.75, 5.2], [0.05, 1.3, 0]], [tA, [0.3, 1.5, 4.3], [-0.28, 1.2, 0.2]], [tP - 0.1, [0.3, 1.35, 4.2], [-0.2, 1.1, 0.2], 'r'], [T0 - 0.34, [0.52, 0.86, 3.64], [0.04, 0.74, 0.2]], [T0, [0.52, 0.86, 3.62], [0.04, 0.74, 0.2], 'r']]), sh);
    X.luz({ hemi: 0.74, sol: 0.95, contra: 0.4, fondo: 0x0a1020, suelo: 0x1a2236, cal: [2.0, 0, 2.2, 1.7], col: [1.4 * tramo(s, tA, tA + 0.15) * (1 - tramo(s, T0 - 0.6, T0 - 0.2)), FX, 1.6, 1.6, 0x2dd4bf] }); X.sombra(3.4, 0, 0.6, 0.3); X.casa({ t }); X.nieve(t, 0, 0, 1.7, 3.6, 3.2, 3.0, 0.8);
    // quien espera
    const q = tramo(s, tA, tA + 0.2), sal = 1 + 0.0 * s, al = suave(tramo(s, tA - 0.35, tA)); W.multitud(t, { directo: (i) => i === 2 ? { x: FX - 1.5 * suave(tramo(s, tP + 0.25, T0 - 0.3)), z: FZ2, rot: lerp(0.35 + 0.45 * Math.sin((s - c1) * 3.4) * (1 - u), 0.75, u), color: TURQH, cq: 0.95 * q, brillo: 0.35, amp: 0, esc: 0.88 } : FUERA }); brazos(W.gente[2], al, lerp(1, 0.25, suave(tramo(s, tP - 0.05, tP + 0.15))));
    const h = manos(FX, FZ2, 0.75, 1, 0.88); if (s < tP) { const v = tramo(s, c1 + 0.02, tA), A = [1.02, 1.92, 3.5], B = [h[0] + 0.05, h[1] + 0.06, h[2]], f = (x) => { const p = mezcla(A, B, x); p[1] += 0.35 * Math.sin(x * PI * 2) + 0.25 * Math.sin(x * PI); p[2] -= 0.7 * Math.sin(x * PI); return p; }, vv = 1 - Math.pow(1 - v, 1.8), p = f(vv), p2 = f(vv + 0.02), dx = p2[0] - p[0], dy = p2[1] - p[1], dz = p2[2] - p[2], an = v < 1 ? Math.atan2(dx, dz) : -2.3; X.pon(X.avion, { x: p[0], y: p[1], z: p[2], ry: an, rx: v < 1 ? -Math.atan2(dy, Math.hypot(dx, dz)) : 0, rz: v < 1 ? 0.5 * Math.sin(v * PI * 2) : 0.1, esc: lerp(1.0, 0.62, v) }); X.halo({ x: p[0], y: p[1], z: p[2] - 0.1, esc: 1.5, op: 0.35 + 0.6 * imp(s, tA, 5), color: TURQH }); }
    // llega un paquete y, al final, el bastón
    const c = tramo(s, tP - 0.26, tP), b = tramo(s, tP, tP + 0.24); if (c > 0) { X.paquete(0, { x: 0, y: 0.034 + 3.2 * (1 - c * c) + 0.12 * Math.sin(b * PI) * (1 - b), z: FZ, ry: -0.2 + 1.2 * (1 - c), aplasta: 1 - 0.14 * Math.sin(tramo(s, tP, tP + 0.12) * PI) }); X.polvo(s, tP, 0, 0.05, FZ, 0.9); X.onda(0, s, tP, 0, 0.05, FZ, 1.6, 0xb8fff2); X.halo({ x: 0, y: 0.5, z: FZ - 0.2, esc: 2.8, op: 0.7 * imp(s, tP, 5), color: OROH }); }
    if (s > TB) { const v = sale(tramo(s, TB, T0 - 0.06)); X.baston({ x: 0, y: 0.034 + X.BH + 0.03 + 2.6 * (1 - v), z: FZ + 0.03, rz: 0.12 * (1 - v) * Math.sin(s * 9) }); }
  }
};

const TRES = function (t, k, s, e, W) { const X = W.X; X.apagar(); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X); X.cierra(); };

// ——— efectos de sonido propios (los pone reel-rapido.cjs) ———
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, f: e.fin, M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res) })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  pon(0, 0.15, 'paq-tiron', 0.62); pon(0, 0.48, 'dec-golpe', 0.5); pon(0, 0.5, 'paq-aviso', 0.42); pon(0, a[0].M[0] + 0.12, 'dec-aire', 0.32); pon(0, a[0].R[1].ini, 'dec-golpe', 0.62); pon(0, a[0].R[1].ini + 0.01, 'dec-apagon', 0.3);
  { const { M, R } = a[1]; pon(1, M[0], 'dec-brillo', 0.32); pon(1, R[1].ini - 0.02, 'dec-parada', 0.55); pon(1, R[1].ini, 'dec-golpe', 0.42); pon(1, M[2] + 0.02, 'dec-golpe', 0.4); pon(1, M[2] + 0.16, 'dec-aire', 0.3); pon(1, M[3], 'dec-aire', 0.3); pon(1, M[3] + 0.42, 'paq-caja', 0.5); pon(1, M[4] - 0.05, 'dec-monedas-muchas', 0.3); pon(1, R[2].ini + 0.03, 'dec-golpe', 0.5); }
  { const { M, R } = a[2]; pon(2, 0.05, 'paq-cadena', 0.3); pon(2, R[0].ini, 'paq-cadena', 0.42); pon(2, M[1], 'dec-aire', 0.25); pon(2, R[1].ini + 0.09, 'paq-rompe', 0.55); pon(2, M[2] + 0.19, 'paq-caja', 0.6); pon(2, M[3] - 0.02, 'dec-aire', 0.34); pon(2, M[3] + 1.02, 'dec-golpe', 0.36); pon(2, R[2].ini + 0.02, 'dec-golpe', 0.66); pon(2, R[2].ini + 0.26, 'dec-golpe', 0.66); }
  { const { M, R } = a[3]; pon(3, 0.02, 'paq-papel', 0.4); pon(3, R[0].ini - 0.14, 'dec-aire', 0.4); pon(3, R[0].ini + 0.19, 'dec-golpe', 0.58); pon(3, M[1], 'dec-brillo', 0.28); }
  { const { M, R } = a[4]; pon(4, 0.1, 'dec-clac', 0.35); pon(4, 0.25 + (M[0] - 0.25) * 0.42 - 0.08, 'paq-papel', 0.45); pon(4, M[0] + 0.14, 'paq-papel', 0.42); pon(4, M[0] + 0.31, 'dec-golpe', 0.42); pon(4, R[0].ini + 0.15, 'dec-clac', 0.62); pon(4, R[0].ini + 0.18, 'dec-brillo', 0.3); pon(4, M[2] - 0.1, 'dec-rodillo', 0.34, M[3] + 0.06); pon(4, R[1].ini + 0.11, 'dec-golpe', 0.5); pon(4, M[3] + 0.08, 'dec-monedas', 0.36); pon(4, M[4] - 0.06, 'paq-papel', 0.42); pon(4, M[4] + 0.11, 'dec-golpe', 0.46); pon(4, M[4] + 0.63, 'dec-golpe', 0.3); pon(4, R[2].ini - 0.45, 'dec-golpe', 0.3); pon(4, R[2].ini - 0.62, 'dec-sube', 0.26); pon(4, R[2].ini - 0.03, 'dec-golpe', 0.68); pon(4, R[2].ini - 0.03, 'dec-monedas-muchas', 0.4); }
  { const { M, R } = a[5], T0 = a[5].f - a[5].i, tA = R[1].ini + 0.42, tP = Math.max(tA + 0.75, Math.min(tA + 1.2, T0 - 1.25)); pon(5, 0.24, 'pop', 0.36); pon(5, M[0] + 0.16, 'pop', 0.36); pon(5, M[1] + 0.1, 'paq-aviso', 0.4); pon(5, M[2] - 0.05, 'dec-aire', 0.4); pon(5, tA, 'dec-brillo', 0.32); pon(5, tP - 0.01, 'paq-caja', 0.62); pon(5, tP + 0.02, 'ding', 0.24); }
  return g;
};

const pildoras = {
  'es-paquete-entregado': pildora3d({
    slug: 'es-paquete-entregado', cuenta: 'es', voz: VOZ_ELEVEN,
    T: { es: { titulo: 'Pone entregado y en tu puerta no hay nada: responde la tienda', guion: GUION } },
    fijo: () => '<div class="hud i fmt">TUS DERECHOS</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: SCRIPT + '\n' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5]].map(([n, f]) => `const ${n} = ${f.toString()};`).join('\n'),
    escenas: ESCENAS, tres: TRES, golpes, cola: 1.9, corte2d: 'seco',
    texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS, E0, E5 };   // E0 y E5 los reutiliza extenso-package-en.js
