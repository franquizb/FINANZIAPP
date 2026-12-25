// Formato extenso (≈38 s) · @finanziapp.es (España), en 3D (tres.js + _paquete3d.js + _familia3d.js + _cara3d.js + _patinete3d.js). Sale el sábado 2-ene-2027, a tiempo de los Reyes.
// es-patinete-enero · «El 22 de enero, tu patinete puede acabar en el desguace. Aunque tenga seguro.» Guion, fuentes y portada: guiones/2027-01-es-patinete-enero.md.
// Voz: VOZ_ELEVEN (David Martin), sin tocar sus ajustes. El patinete, la prensa, el guardia de juguete, los Reyes, el camello y los decorados: _patinete3d.js.
//
// Fuentes (consultadas el 23-dic-2026):
// - La Moncloa / DGT, 10-12-2026: «El próximo 22 de enero de 2027 finalizará el periodo transitorio que permite circular a los VMP comercializados antes del 22 de enero de 2024 que no estén certificados»;
//   los VMP sin certificar «no podrán circular y podrán ser requisados por las policías locales para su desguace», «aunque estén inscritos en el Registro Nacional de Vehículos y dispongan de seguro»;
//   la placa «es única y permanente», con «el número de certificación y el número de serie»; la baja es gratuita, en la sede de la DGT, tras entregarlo en un punto limpio, un centro autorizado o una tienda.
//   https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/interior/paginas/2026/101226-moratoria-vmp-dgt.aspx
// - DGT, «En patinete»: desde el 22-1-2024 los nuevos deben estar certificados; 15 años, una persona, casco, 25 km/h, inscripción y seguro; lista oficial de modelos.
//   https://www.dgt.es/muevete-con-seguridad/viaja-seguro/en-patinete/
// Se dice «puede acabar» y «te lo puede quitar»: no es automático. Sin cifra de multa: la DGT no la fija en esa nota.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), CAR = require('./_cara3d'), PAT = require('./_patinete3d');

cuadra('sale el sábado 2/1/2027', new Date(Date.UTC(2027, 0, 2)).getUTCDay(), 6);
cuadra('el plazo dura tres años justos', new Date(Date.UTC(2027, 0, 22)).getUTCFullYear() - 2024, 3);

const TEXTO = `¿Tienes patinete, o lo tiene alguien de tu casa? Mira si lleva esta placa antes del 22 de enero. 🛴

Ese día se acaba el plazo para los que no están certificados. No podrán circular, aunque estén inscritos en Tráfico y tengan seguro. Y la policía local los puede retirar para el desguace.

Cómo saberlo en diez segundos:
1. Dale la vuelta y busca la placa. Viene de fábrica, va fija y lleva dos números: el de certificado y el de serie.
2. Busca tu modelo en la lista oficial de la DGT.
3. Comprueba que está inscrito y con seguro.
Hacen falta las tres cosas.

¿No tiene placa?
• Si es de antes del 22 de enero de 2024: llévalo a un punto limpio, a un centro autorizado o a la tienda donde compres otro, y dalo de baja en la sede de la DGT. Es gratis.
• Si lo compraste nuevo después de esa fecha: reclama en la tienda. Ya no se podía vender así.

¿Lo traen los Reyes?
• Mira la placa antes de envolverlo. Si lo compraste por internet, tienes 14 días desde que te llega para devolverlo.
• Para ir por la calle: 15 años cumplidos, casco, una sola persona y 25 km/h como máximo.

Mándaselo a quien va en patinete a todas partes. Y a quien piense regalar uno.

Contenido educativo, no es asesoramiento financiero.

Fuentes: Ministerio del Interior y DGT, nota del 10-12-2026. DGT, «En patinete». Consultadas el 23-12-2026.

#patinete #dgt #reyesmagos #movilidad #finanzaspersonales`;

const GUION = [
  [0, 'El {{22|veintidós}} de *enero*, §tu patinete §puede acabar §en el *desguace*. §Aunque tenga *seguro*.'],
  [1, 'Ese día §se acaba el *plazo*. §Si no está *certificado*, §no puede *circular*, §y la policía §te lo puede *quitar*.'],
  [2, 'Da igual que esté §*inscrito* en Tráfico. §Lo que cuenta §es una *placa* de fábrica, §con el número §de *certificado*.'],
  [3, '¿Lo compraste §antes de *{{2024|dos mil veinticuatro}}*? §Dale la *vuelta* §y búscala. §*Hoy*.'],
  [4, '¿Y si lo traen §los *Reyes*? §Misma *placa*, §o que lo *devuelvan*. §Y para ir §por la calle §hay que tener §*{{15 años|quince años}}*.'],
  [5, 'Si el tuyo §no *pasa*: §llévalo §a un *punto limpio* §y dalo de *baja*. §Es *gratis*.'],
  [6, 'Mándaselo §a quien va *en patinete* §a todas partes.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .1em; } #sub { text-shadow: 0 2px 14px rgba(0,0,0,.95), 0 0 5px rgba(0,0,0,.85); }
  .vin { background: radial-gradient(140% 90% at 50% 48%, transparent 60%, rgba(3,5,12,.34) 100%), linear-gradient(rgba(7,11,22,.7) 0%, rgba(7,11,22,.5) 17%, transparent 31%, transparent 82%, rgba(7,11,22,.5) 100%); }
  .rt { position: absolute; left: 50%; top: 1392px; padding: 11px 32px 16px; border-radius: 22px; background: rgba(9,14,27,.93); border: 4px solid #e2e8f0;
    color: #fff; font-size: 72px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums; box-shadow: 0 12px 44px rgba(0,0,0,.5); text-align: center; }
  .rt.p { font-size: 58px; } .rt.g { font-size: 88px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #ef4444; background: rgba(52,7,10,.95); } .rt.verde { border-color: #4ade80; }
  .rt .a { color: #ffcf5a; } .rt .r { color: #ff8379; } .rt .v { color: #6ef0a0; }
  .nota { position: absolute; left: 50%; top: 1500px; font: 700 33px/1.3 ${MONO}; color: #e3e9f5; background: rgba(7,11,22,.86); border-radius: 12px; padding: 8px 18px; opacity: 0; text-align: center; white-space: nowrap; }
  .flash { position: absolute; inset: 0; background: #fff; opacity: 0; }
  .flash.f2 { background: radial-gradient(circle at 50% 60%, rgba(255,120,100,.95) 0%, rgba(255,60,48,.5) 36%, rgba(255,40,40,0) 76%); }
`;
const nota = (txt, st) => `<div class="nota" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`, rt = (cls, txt, st) => `<div class="rt ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;

const ESCENAS = [
  // 0 · La prensa, el sello y el bocado
  { html: () => `<div class="flash f2"></div>`, anim: function (s, e, el) { el.querySelector('.f2').style.opacity = 0.35 * imp(s, 0.42, 8); } },
  // 1 · El semáforo del 22 y el guardia
  { html: () => rt('roja p', 'SIN CERTIFICAR: <span class="r">NO CIRCULA</span>', 'top:1400px') + rt('roja p', 'TE LO <span class="r">PUEDEN QUITAR</span>', 'top:1400px') + `<div class="flash f2"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, r = el.querySelectorAll('.rt'); ver(r[0], s, M[2], M[3] - 0.1); ver(r[1], s, M[4]); el.querySelector('.f2').style.opacity = 0.4 * imp(s, M[0] + 0.1, 6) * (s >= M[0] + 0.1 ? 1 : 0); } },
  // 2 · Papeles, no. Placa, sí
  { html: () => rt('verde', 'LO QUE CUENTA: <span class="v">LA PLACA</span>', 'top:1420px;font-size:62px') + rt('verde p', 'VIENE <span class="v">DE FÁBRICA</span>', 'top:1404px') + nota('Datos de ejemplo', 'top:1512px') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, r = el.querySelectorAll('.rt'), b = e.seg[0].res[1].ini; ver(r[0], s, M[2], M[3] - 0.1); ver(r[1], s, M[3] + 0.15); ver(el.querySelector('.nota'), s, M[3] + 0.3); el.querySelector('.flash').style.opacity = 0.8 * imp(s, b, 6) * (s >= b ? 1 : 0); } },
  // 3 · La panza
  { html: () => rt('amb p', '¿DE ANTES DE <span class="a">2024</span>?', 'top:1400px'), anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.rt'), s, M[0], M[1] - 0.1); } },
  // 4 · Los Reyes
  { html: () => rt('amb p', '¿LLEVA <span class="a">PLACA</span>?', 'top:1420px') + rt('amb p', 'SI NO, <span class="a">SE DEVUELVE</span>', 'top:1420px') + nota('Para circular, no para tenerlo', 'top:1512px'),
    anim: function (s, e, el) { const M = e.seg[0].marcas, r = el.querySelectorAll('.rt'); ver(r[0], s, M[1], M[2] - 0.08); ver(r[1], s, M[2] + 0.1, M[3] - 0.1); ver(el.querySelector('.nota'), s, M[5] + 0.05); } },
  // 5 · El punto limpio
  { html: () => rt('verde p', 'LA BAJA, EN LA <span class="v">SEDE DE LA DGT</span>', 'top:1478px;font-size:50px'), anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.rt'), s, e.seg[0].res[2].ini + 0.05); } },
  // 6 · Captura, la placa que estaba debajo del chicle, baile y empalme
  { html: () => rt('verde g', '¡LA <span class="v">TENÍA</span>!', 'top:1050px') + rt('amb p', 'MÁNDASELO A <span class="a">QUIEN VA EN PATINETE</span>', 'top:1488px;font-size:44px') + rt('roja g', '¿Y EL <span class="r">TUYO</span>?', 'top:1392px') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const q = FINAL(e), r = el.querySelectorAll('.rt'); ver(r[0], s, q.tP + 0.1, q.tB - 0.02); ver(r[1], s, q.tB + 0.05, q.tF - 0.02); ver(r[2], s, q.tF + 0.1, q.tG - 0.02); el.querySelector('.flash').style.opacity = 0.9 * imp(s, q.tP, 6) * (s >= q.tP ? 1 : 0); } }
];

// ——— ayudas de la página ———
const POSES = `
const ROJOV = [W3.X.pulido(0xd30f22, { roughness: 0.35, envMapIntensity: 0.35, emissive: 0xb00418, emissiveIntensity: 0.6 }), W3.X.mat(0x4a040b, { roughness: 0.6 })], VERDV = [W3.X.pulido(0x0fa24b, { roughness: 0.3, envMapIntensity: 0.4, emissive: 0x0a8a3c, emissiveIntensity: 0.55 }), W3.X.mat(0x04341a, { roughness: 0.6 })], AMBV = [W3.X.pulido(0xffa61f, { roughness: 0.3, envMapIntensity: 0.45, emissive: 0xd07400, emissiveIntensity: 0.6 }), W3.X.mat(0x5a2c00, { roughness: 0.6 })];
const BLAN = new W3.X.T.MeshBasicMaterial({ color: 0xfff8ea, toneMapped: false });
const MUDAS = new Set(), muda = (m) => { if (!MUDAS.has(m)) W3.S.traverse(o => { if (o.isMesh && o.material === m) { o.castShadow = false; MUDAS.add(m); } }); };
// texto macizo con contorno de pegatina: cae de golpe en t0
const golpeT = (k, txt, s, t0, o, w) => { if (s < t0 - 0.13) return; W3.X.cae(k, txt, s, t0, o); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832; W3.X.cae(k + 'o' + i, txt, s, t0, Object.assign({}, o, { px: o.px + w * Math.cos(a), py: o.py + w * Math.sin(a), d: o.d + 0.035, mat: BLAN })); } muda(BLAN); };
// barrido: desenfoque del lienzo 3D en un latigazo de cámara
const LIENZO = document.getElementById('c3d'), borra = (h, v) => { const a = Math.round(h || 0), b = Math.round(v || 0), f = document.getElementById('bar-f'); if (a < 2 && b < 2) { if (LIENZO.style.filter) LIENZO.style.filter = ''; return; } f.setAttribute('stdDeviation', a + ' ' + b); LIENZO.style.filter = 'url(#bar)'; };
const pico = (s, t0, d) => Math.max(0, 1 - Math.abs(s - t0) / d);
const une = (a, b, u) => { const m = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k], y = b[k]; m[k] = Array.isArray(y) || Array.isArray(x) ? (x && y ? mezcla(x, y, u) : u < 0.5 ? x || y : y || x) : typeof (y == null ? x : y) === 'number' ? lerp(x == null ? (W3.K.DEF[k] || 0) : x, y == null ? (W3.K.DEF[k] || 0) : y, u) : u < 0.5 ? x : y; } return m; };
// caras del patinete
const PAVOR = { abre: 1.28, ojoG: 1.2, pup: 0.42, cejaA: 1.2, bw: 0.12, bu: 0.022, bd: 0.055, bt: 0.48, bb: 0.46, bo: 0.01, bc: -0.012, rubor: 0.6 }, CHILLA = { abre: 1.3, ojoG: 1.24, pup: 0.36, cejaA: 1.5, bw: 0.105, bu: 0.022, bd: 0.115, bt: 0.16, bb: 0, bl: 0.5, bc: 0, camp: 0.9, rubor: 0.6 };
const ORGULLO = { abre: 0.86, my: 0.05, cejaA: 0.5, bw: 0.13, bu: 0.004, bd: 0.05, bc: 0.055, bt: 0.5, bl: 0.3, rubor: 0.8 }, PENA = { abre: 0.82, my: -0.15, pup: 1.25, cejaA: 1.1, bw: 0.085, bu: 0.004, bd: 0.006, bc: -0.05, rubor: 0.5 }, FELIZ = { feliz: 1, cejaA: 0.9, bw: 0.14, bu: 0.012, bd: 0.1, bc: 0.05, bt: 0.3, bl: 0.5, rubor: 1 }, OH = { abre: 1.2, ojoG: 1.12, pup: 0.6, cejaA: 1.1, bw: 0.045, bu: 0.018, bd: 0.04, bc: 0 };
const HAMBRE = { abre: 0.9, my: 0.7, enf: 0.5, pup: 0.8 };
// colgado del imán, con el seguro en una mano (s < 0: justo antes del principio; el vídeo acaba y empieza aquí)
const COLG = (s, o) => Object.assign({}, PAVOR, { x: 0, y: 0.306, ry: -0.2 + 0.03 * Math.sin(s * 5), giro: 0.2, mx: 0.06 * Math.sin(s * 19), my: -0.35, bo: 0.01 + 0.004 * Math.sin(s * 61), cejaA: 0.3, qy: 0.16 + 0.012 * Math.sin(s * 47), ql: 0.1 * Math.sin(s * 9 + 0.6), qx: 0.03 * Math.sin(s * 9), qp: 0.1 + 0.06 * Math.sin(s * 7), tab: -0.75 + 0.06 * Math.sin(s * 6), dob: [0.05 * Math.sin(s * 9), 0.08], lado: 0.03 * Math.sin(s * 5.3), ban: 0.3 * Math.sin(s * 8), t: s, brazoL: 0.66, dd: [1, 0.05, 0], pd: [0, 0, 1], cd: [-1, -0.6, 0.1], di: [-0.5, 1, 0.1], pi: [-0.75, 0, -0.6], ci: [1, -0.6, 0.1] }, o);
const COLGADO = function (t, s, W, X, F, K, P, C, sh, o) {
  o = o || {}; P.luz('desguace', { col: [0.9, 0, 0.5, 1.2, 0xff5a40] }); X.sombra(2.8, 0, 0.8, 0); P.sitio('desguace'); camara(W, C, sh); const q = COLG(s, o.pose), yT = q.y + 1.494;
  P.iman({ x: 0, y: yT + 0.1, z: 0, rz: 0.02 * Math.sin(s * 5) }); P.rayo(s + 20, 0, 99, [0, yT + 0.1, 0.02], 0.3); P.prensa(Object.assign({ x: 0, y: -0.18, z: -0.05, esc: 0.8, ab: 0.5 + 0.03 * Math.sin(s * 13) }, HAMBRE, o.pre || {})); const pa = Object.assign({ x: -0.42, y: q.y + 0.52, z: 0.44, esc: 0.84, rz: 0.06 + 0.03 * Math.sin(s * 23), rx: -0.08 }, o.papel || {});
  if (o.dos) agarraP(P, P.VIEJO, q, pa); else P.agarra(P.VIEJO, q, { md: [pa.x - 0.32 * pa.esc, pa.y - 0.04, pa.z - 0.12], mi: [0.45, q.y + 0.8 + 0.01 * Math.sin(s * 47), 0.26] }); P.papel('seguro', pa); P.cubo(1, { x: -1.35, y: 0, z: -1.3, ry: 0.5, abre: 1.1, mx: 0.5, my: 0.4 }); P.cubo(2, { x: 1.4, y: 0, z: -1.5, ry: -0.5, mx: -0.5, my: 0.4 }); P.cubo(0, { x: 1.25, y: 0.54, z: -1.55, ry: -0.7, mx: -0.5, my: 0.2 });
};
// las dos manos en los lados de un papel de 0,62 de ancho, por detrás para no tapar las letras
const agarraP = (P, Q, q, pa) => { const h = 0.35 * pa.esc, c = Math.cos(pa.rz || 0), z = Math.sin(pa.rz || 0), ny = 0.12 * Math.sin(pa.rx || 0), nz = -0.12 * Math.cos(pa.rx || 0); return P.agarra(Q, Object.assign({}, q, { di: [-1, 0.05, 0], dd: [1, 0.05, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0, ci: [1, -0.6, 0], cd: [-1, -0.6, 0] }), { mi: [pa.x + h * c, pa.y - 0.02 + h * z + ny, pa.z + nz], md: [pa.x - h * c, pa.y - 0.02 - h * z + ny, pa.z + nz] }); };
const CAM0 = [0, 1.12, 3.6], MIRA0 = [0, 1.05, 0];
// instantes de la última escena: tP salta el chicle · tB baile · tF frenazo · tG el imán (empalma)
const FINAL = (e) => { const M = e.seg[0].marcas, D = e.fin - e.ini, tA = M[1] + 0.12; return { D, tA, tP: tA + 0.62, tB: tA + 1.38, tF: D - 1.12, tG: D - 0.42 }; };
`;

// 0 · Gancho: 0,00 cuelga del imán sobre la prensa abrazado a su seguro · 0,42 CLAC y «22 DE ENERO» · 1,50 sello NO VALE · 2,05 el desguace le saluda · «aunque tenga seguro»: la prensa se come el papel
const E0 = function (t, s, e, W, X, F, K, P) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, TN = 0.42, tS = 1.5, tB = 2.08, tC = M[3] - 0.06, tE = R[R.length - 1].ini + 0.12; borra(0, 0);
  if (s < 1.34) {   // ——— CLAC
    const a = s - TN, ya = a >= 0, ab = ya ? 0.02 + 0.05 * Math.abs(Math.sin(a * 30)) * Math.exp(-a * 7) : 0.5 + 0.1 * tramo(s, 0.2, 0.34) - 0.58 * tramo(s, 0.35, TN), en = ya ? Math.exp(-a * 2.2) : 0;
    COLGADO(t, s, W, X, F, K, P, via(s, [[0, CAM0, MIRA0], [TN, [0, 1.1, 3.35], [0, 1.06, 0], 'r'], [TN + 0.1, [0.05, 1.08, 4.4], [0.02, 0.96, 0], 'g'], [1.34, [-0.05, 1.05, 4.05], [0.02, 0.97, 0], 'r']]), sacude(s, [[TN, 0.17]]), { pre: ya ? { ab, abre: 0.5 + 0.5 * tramo(a, 0.3, 0.45), my: 0.8, mx: 0.2 * Math.sin(s * 9), enf: 0.9 } : { ab },
      pose: ya ? Object.assign({}, CHILLA, { cejaA: 0.4, my: a < 0.5 ? -0.8 : -0.1, qy: 0.16 + 0.3 * sale(tramo(a, -0.03, 0.09)) * (0.55 + 0.45 * en) + 0.03 * Math.sin(a * 26) * en, ql: 0.55 * Math.sin(a * 11) * en, qp: 0.3 * Math.cos(a * 9) * en, qx: 0.1 * Math.sin(a * 11) * en, aplasta: 1 - 0.12 * imp(s, TN, 8) }) : { qy: 0.16 + 0.02 * Math.sin(s * 40) } });
    [-1, 1].forEach(k => F.humo(s, TN, [0.55 * k, 0.1, 0.35, 1], 0.7, 14)); F.chispas(s, TN, [0, 0.42, 0.4], 1.1, 22); F.golpe(0, s, TN, [0, 0.36, 0.45], 0.42); golpeT('a1', '22 DE ENERO', s, TN + 0.06, { px: 540, py: 1455, d: 2.2, alto: 170, max: 940, rz: 0.03, mat: ROJOV }, 13);
  } else if (s < tB) {   // ——— el sello
    const a = s - tS, ya = a >= 0, hu = imp(s, tS, 8) * (ya ? 1 : 0), Cp = [0, 0.94, 0.52], sb = ya ? suave(tramo(a, 0.1, 0.34)) : 1 - tramo(s, 1.35, tS), rx = -0.55;
    COLGADO(t, s, W, X, F, K, P, via(s, [[1.34, [0.05, 1.5, 2.75], [0, 1.16, 0.2]], [tS, [0.02, 1.48, 2.65], [0, 1.15, 0.2], 'r'], [tB, [-0.03, 1.42, 2.3], [0, 1.14, 0.25], 'r']]), sacude(s, [[tS, 0.13]]), { dos: 1, papel: { x: Cp[0], y: Cp[1] - 0.06 * hu, z: Cp[2], esc: 1.2, rx, rz: 0.02 * Math.sin(s * 23), sello: ya ? sale(tramo(a, 0, 0.06)) : 0 }, pose: Object.assign({}, ya ? CHILLA : PAVOR, { cejaA: 0.6, my: ya && a > 0.25 ? -0.8 : 0.5 * (1 - tramo(s, 1.4, tS)) - 0.4, aplasta: 1 - 0.12 * hu, qy: 0.3 }) });
    if (sb < 1) P.sellador({ x: Cp[0] + 0.5 * sb, y: Cp[1] + 0.03 + 1.25 * sb, z: Cp[2] + 0.045 + 0.35 * sb, esc: 1.12, rx: rx - 0.75 * Math.min(1, sb * 2.2), rz: -0.13 - 0.3 * sb }); F.chispas(s, tS, [0, 0.96, 0.66], 0.8, 22);
  } else if (s < tC) {   // ——— el desguace le saluda
    const a = s - tB, f = s * 8, ba = 0.5 * suave(tramo(s, tB, tC)); P.luz('desguace', {}); X.sombra(3.2, 0, 0.8, 0); P.sitio('desguace'); camara(W, via(s, [[tB, [0.5, 1.5, 5.0], [0, 1.16, 0]], [tC, [-0.1, 1.3, 4.35], [0, 1.02, 0], 'r']]), sacude(s, [[tB + 0.02, 0.05]])); void a;
    const y = 1.05 - ba, q = COLG(s, Object.assign({}, PAVOR, { cejaA: 0.3, y, z: -0.1, my: -0.5, mx: 0.6 * Math.sin(s * 5), qy: 0.1 })), yT = y + 1.494; P.iman({ x: 0, y: yT + 0.1, z: -0.1, rz: 0.03 * Math.sin(s * 5) }); P.rayo(s + 20, 0, 99, [0, yT + 0.1, -0.08], 0.3); const pa = { x: -0.42, y: y + 0.52, z: 0.34, esc: 0.84, sello: 1, rz: 0.06 + 0.04 * Math.sin(s * 9) }; P.agarra(P.VIEJO, q, { md: [pa.x - 0.27, pa.y - 0.04, pa.z - 0.12], mi: [0.45, y + 0.8, 0.2] }); P.papel('seguro', pa);
    const C = [[3, -0.62, 0, 0.75, 0.35, 1.0], [2, 0.66, 0, 0.7, -0.3, 1.0], [1, -0.98, 0, -0.25, 0.5, 1], [0, 1.02, 0, -0.35, -0.5, 1], [4, -0.72, 0.56, 0.4, 0.3, 0.92]]; C.forEach(([k, x, yy, z, ry, es], i) => { const sa = 0.07 * Math.abs(Math.sin(f + i * 1.3)); P.cubo(k, { x, y: yy + sa * (yy ? 1.9 : 1), z, ry, esc: es, abre: K.parpadea(s, i * 0.7) * 1.1, my: 0.6, mx: x < 0 ? 0.4 : -0.4, ojoG: 1.08 }); });
    P.guante(0, [0.8, 0.5, 0.75], [0.84 - 0.1 * Math.sin(s * 14), 0.92, 0.9], [-0.5 * Math.sin(s * 14), 1, 0.1], [0, 0, 1], 0); P.guante(1, [-0.42, 0.5, 0.85], [-0.3 + 0.1 * Math.sin(s * 14 + 1), 0.86, 1.0], [0.5 * Math.sin(s * 14 + 1), 1, 0.1], [0, 0, 1], 0); if (s > tB + 0.25) P.suelta('¡HOLA!', '#e2362b', { x: 0.36, y: 1.16 + 0.05 * Math.sin(s * 9), z: 1.2, esc: 0.56 * rebote(tramo(s, tB + 0.25, tB + 0.45)), rz: 0.14 });
  } else {   // ——— «aunque tenga seguro»: la prensa se come el papel
    const ya = s >= tE, a = s - tE, of = suave(tramo(s, tC + 0.12, tE - 0.12)), mas = ya ? 0.03 + 0.2 * Math.max(0, Math.sin((a - 0.16) * 17)) * tramo(a, 0.16, 0.2) * (1 - tramo(a, 0.62, 0.72)) : lerp(0.2, 0.52, suave(tramo(s, tC, tE - 0.2))) - 0.49 * tramo(s, tE - 0.06, tE), py = lerp(0.98, 0.74, of), t2 = tramo(a, 0.22, 0.34);
    P.luz('desguace', { col: [0.9, 0, 0.5, 1.2, 0xff5a40] }); X.sombra(2.6, 0, 0.8, 0); P.sitio('desguace'); camara(W, via(s, [[tC, [0.3, 1.2, 3.3], [0, 1.04, 0]], [tE, [0.1, 1.08, 2.95], [0, 0.97, 0], 'r'], [D, [0, 1.06, 2.7], [0, 0.99, 0], 'r']]), sacude(s, [[tE, 0.13]]));
    const q = COLG(s, Object.assign({}, ya ? (a < 0.24 ? CHILLA : { abre: 1.15, ojoG: 1.1, pup: 0.55, cejaA: 1.2, bw: 0.06, bu: 0.004, bd: 0.008, bc: -0.03, bo: 0.004 * Math.sin(s * 40) }) : ORGULLO, { y: 0.36, qy: 0.3 + (ya ? 0.12 * imp(s, tE, 5) : 0), cejaA: ya ? 0.5 : 0.1, my: ya ? (a < 0.5 ? -0.75 : lerp(-0.75, 0.05, suave(tramo(a, 0.5, 0.62)))) : lerp(0.1, -0.6, of), ry: -0.3, giro: 0.28, aplasta: 1 - 0.1 * imp(s, tE, 7) })), yT = q.y + 1.494; P.iman({ x: 0, y: yT + 0.1, z: 0, rz: 0.02 * Math.sin(s * 5) }); P.rayo(s + 20, 0, 99, [0, yT + 0.1, 0.02], 0.3);
    P.prensa({ x: 0, y: -0.06, z: 0.02, esc: 0.86, ab: mas, my: ya ? 0.2 : 0.7, abre: ya ? (a > 0.62 ? 1 : 0.55) : 1.15, feliz: ya && a > 0.14 && a < 0.62 ? 1 : 0, enf: ya ? 0 : 0.2, pup: ya ? 1 : 1.2 }); if (!ya) { const pa = { x: 0, y: py, z: 0.46, esc: 1.0, rz: 0.05 * Math.sin(s * 7), sello: 1 }; agarraP(P, P.VIEJO, q, pa); P.papel('seguro', pa); }
    else { const m = [lerp(0.2, 0.12, t2), lerp(0.8, 1.02, t2), 0.52]; P.agarra(P.VIEJO, Object.assign(q, { di: [-0.6, 0.8, 0.2], dd: [0.6, 0.8, 0.2], fi: 0.8, fd: 0.8 }), { mi: m, md: [-0.32, 0.86, 0.4] }); X.pon(TROZO, { x: m[0] - 0.05, y: m[1] + 0.13, z: m[2] + 0.04, rz: 0.3 + 0.1 * Math.sin(s * 9), esc: 1 }); }
    F.golpe(1, s, tE, [0, 0.6, 0.42], 0.34); for (let i = 0; i < 26; i++) { const b = a - 0.02 * (i % 6); if (b < 0 || b > 0.9) continue; const k = (j) => K.rd(i, j) - 0.5; X.pon(MIGA[i], { x: 0.3 * k(1) + 1.5 * k(2) * b, y: Math.max(0.02, 0.62 + (1.5 + k(3)) * b - 3 * b * b), z: 0.45 + 0.6 * K.rd(i, 4) * b, rx: b * 9, rz: b * 7 + i, esc: 0.8 + k(5) }); }
  }
};

// 1 · El semáforo del 22 de enero · el guardia de cuerda silba · se lo lleva debajo del brazo
const E1 = function (t, s, e, W, X, F, K, P) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, tr = M[0] + 0.1, tA = M[1] + 0.02, tB = M[3] - 0.06, tP = M[2]; void R; borra(100 * pico(s, tB, 0.05), 0);
  if (s < tA) {   // ——— 20, 21… 22
    const lz = s < tr * 0.36 ? 0 : s < tr ? 1 : 2, a = s - tr, ya = a >= 0, v = ya ? 0.5 + 0.5 * Math.cos(a * 18) : 0; P.luz('calle', { col: lz === 2 ? [2.2 * (0.5 + 0.5 * v), -0.2, 1.8, 1.4, 0xff2a36] : lz === 1 ? [1.0, -0.2, 2.2, 1.4, 0xffb020] : [1.0, -0.2, 2.6, 1.4, 0x22c55e] }); X.sombra(3, 0, 0.8, 0); P.sitio('calle');
    camara(W, via(s, [[0, [0.35, 2.3, 2.5], [-0.12, 2.62, 0]], [tr - 0.12, [0.25, 1.9, 3.0], [-0.02, 2.0, 0], 'r'], [tr + 0.06, [0.05, 1.42, 4.0], [0.0, 1.3, 0], 'g'], [tA, [0.0, 1.36, 3.7], [0.0, 1.28, 0], 'r']]), sacude(s, [[tr, 0.12]])); P.semaforo({ x: -0.4, y: -0.42, z: -0.25, luz: lz, esc: 1 });
    P.viejo(Object.assign({}, ya ? CHILLA : ORGULLO, { x: 0.42, y: ya ? 0.12 * Math.sin(PI * tramo(a, 0.02, 0.2)) : 0, z: 0.3, ry: -0.5, giro: 0.1, tab: -0.5, my: ya ? 0.35 : 0.8, mx: -0.5, incl: ya ? -0.12 : -0.22, ban: 0.4 * Math.sin(s * 5), t: s, alt: 1.14, aplasta: 1 + 0.12 * imp(s, tr + 0.02, 6) - 0.03 * Math.abs(Math.sin(s * 9)) * (ya ? 0 : 1), mi: ya ? [0.56, 1.5, 0.16] : [0.52, 0.62, 0.16], md: ya ? [-0.4, 0.84, 0.28] : [-0.52, 0.62, 0.16], di: ya ? [0.2, 1, 0] : null, dd: ya ? [0.35, 1, 0.1] : null, pd: ya ? [0.8, 0, -0.6] : null }));
  } else if (s < tB) {   // ——— el guardia: ¡PIIII!
    const a = s - tA, sal = rebote(tramo(s, tA + 0.02, tA + 0.24)), so = Math.max(tramo(s, tA + 0.26, tA + 0.38) * (1 - tramo(s, tP - 0.16, tP - 0.02)), tramo(s, tP + 0.36, tP + 0.46) * (1 - tramo(s, tP + 0.82, tP + 0.96))), pi = so > 0.05 ? 1 : 0, vi = so * (0.8 + 0.2 * Math.sin(s * 60)), st = rebote(tramo(s, tP - 0.1, tP + 0.12)); P.luz('calle'); X.sombra(3, 0, 0.8, 0); P.sitio('calle'); camara(W, via(s, [[tA, [-0.3, 1.04, 4.1], [0.02, 0.92, 0]], [tP - 0.05, [-0.1, 1.0, 3.85], [0.03, 0.92, 0], 'r'], [tP + 0.12, [-0.08, 1.02, 3.6], [0, 0.96, 0.1], 'g'], [tB, [0.04, 1.0, 3.35], [0, 0.96, 0.1], 'r']]), sacude(s, [[tA + 0.04, 0.05], [tA + 0.3, 0.05], [tP + 0.02, 0.09]]));
    P.guardia({ x: -0.48, y: lerp(-1.5, 0, sal), z: 0.1, ry: 0.42 - 0.4 * st, esc: 1.12, lado: 0.03 * Math.sin(s * 40) * pi, cuerda: s * 7, silba: 1, infla: vi, rubor: vi, abre: pi ? 0.62 : 1.1, enf: 0.9, cejaA: -0.2, cejaT: 0.9, mx: 0.5 * (1 - st), bw: 0.03, bu: 0.012, bd: 0.012, bc: 0, gorroY: 0.04 * vi, md: [-0.36, 0.36, 0.14], mi: mezcla([0.3, 0.36, 0.2], [0.24, 0.62, 0.52], st), di: [0.1, 1, 0.1], pi: [0, 0, 1], fi: 0.9 }); const h = P.GUARDIA.punto('mi'); P.stop({ x: h[0], y: h[1] + 0.06, z: h[2] + 0.02, esc: 1.25 * lerp(0.7, 1, st), rz: 0.05 * Math.sin(s * 17) });
    const re = sale(so); P.viejo(Object.assign({}, pi ? { prieto: 1, cejaA: 0.2, bw: 0.12, bu: 0.02, bd: 0.05, bt: 0.5, bb: 0.5, bo: 0.008 } : OH, { x: 0.34 + 0.05 * re, z: -0.05, ry: -0.62, giro: 0.1, tab: -0.3, rod: s * 2, incl: -0.05, lado: -0.2 * re + 0.03 * Math.sin(s * 55) * re, hx: 0.12 * re, dob: [0.08 * re, 0], ban: 0.9 * re, t: s * 2, mi: [0.5, 0.62, 0.16], md: mezcla([-0.5, 0.62, 0.16], [-0.42, 1.12, 0.42], re), dd: re > 0.3 ? [0.3, 1, 0.2] : null, pd: [0, 0, 1] })); void a;
    if (pi) { const b = P.GUARDIA.punto('boca'); for (let i = 0; i < 3; i++) { const q = ((s * 4 + i / 3) % 1); P.suelta('PIII', '#1d2f7a', { x: b[0] + 0.12 + 0.62 * q, y: b[1] + 0.16 + 0.34 * q * (i - 0.6), z: b[2] + 0.2, esc: 0.16 + 0.34 * q, rz: 0.25 * Math.sin(i * 3), op: Math.sin(PI * Math.min(1, q * 1.2)) }); } }
  } else {   // ——— se lo lleva como una barra de pan
    const a = s - tB, pas = s * 11, ya = suave(tramo(s, tB, D)), xg = lerp(-0.4, 0.16, ya), bot = 0.05 * Math.abs(Math.sin(pas)); P.luz('calle'); X.sombra(3, 0, 0.8, 0); P.sitio('calle'); camara(W, via(s, [[tB, [-0.25, 1.02, 3.75], [-0.16, 0.88, 0]], [D, [0.2, 0.98, 3.4], [0.16, 0.86, 0], 'r']]), sacude(s, [[tB + 0.02, 0.05]])); void a;
    P.guardia({ x: xg, y: bot, z: -0.12, ry: 0.75, rz: 0.1 * Math.sin(pas), esc: 1.12, cuerda: s * 9, silba: 0, abre: 0.7, mx: -0.1, cejaA: 0.4, cejaT: 0.2, bw: 0.05, bc: 0.03, bu: 0.004, bd: 0.006, rubor: 0.4, mi: [0.3, 0.42, 0.24], di: [-0.3, 0.3, 1], md: [-0.3, 0.46 + 0.05 * Math.sin(pas), 0.3], dd: [0.6, -0.2, 0.6], fi: 0.7, fd: 0.7 });
    P.viejo(Object.assign({}, PENA, { x: xg - 0.74, y: 0.4 + bot, z: 0.3, rz: -PI / 2 + 0.1 * Math.sin(pas + 0.4), esc: 0.86, giro: 0.1, tab: 0.25, qy: 0.1, my: 0.1, mx: -0.35, lado: 0.12 * Math.sin(pas), abre: K.parpadea(s, 0.3), ban: 0.5 * Math.sin(pas), t: s, rod: s * 6, md: [-0.42 - 0.09 * Math.sin(s * 15), 1.6, 0.26], dd: [-1, 0.45 + 0.5 * Math.sin(s * 15), 0.1], cd: [0.6, 1, 0.2], pd: [0, 0, 1], mi: [0.42, 0.86, 0.2] })); const g = P.VIEJO.punto([0.06, -0.02, 0.2]); K.chorro(K.AGU, s, tB, 99, { P: g, V: [0.2, 0.4, 0.3], aV: [0.2, 0.2, 0.2], n: 7, g: 4, dura: 0.5, esc: 1.1 });
  }
};

// 2 · Saca papeles como un mago y a todos les dicen que no · llega el nuevo con su placa · la placa, de cerca
const E2 = function (t, s, e, W, X, F, K, P) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, tA = M[1] - 0.06, tB = M[3] - 0.06, tl = R[1].ini; borra(120 * pico(s, tA, 0.05), 0);
  if (s < tA) {   // ——— seguro, inscrito… y el carné de la biblioteca
    const ti = [0.02, Math.max(0.42, R[0].ini - 0.04), Math.max(0.95, R[0].ini + 0.42)], tk = [0.28, 0.28, 0.42], K3 = ['pega', 'inscrito', 'carne'], n = ti.reduce((q, x, i) => (s >= x ? i : q), 0), a = s - ti[n]; P.luz('calle'); X.sombra(3, 0, 0.8, 0); P.sitio('calle'); camara(W, via(s, [[0, [0.12, 1.06, 3.4], [0, 0.98, 0]], [tA, [-0.06, 1.02, 3.0], [0, 0.96, 0], 'r']]), sacude(s, ti.map((x, i) => [x + tk[i], 0.05])));
    const de = Math.sin(s * 19); P.guardia({ x: 0.52, z: -0.05, ry: -0.35, esc: 1.12, cuerda: s * 6, silba: 0, cabX: 0, giro: 0.22 * Math.sin(s * 12), abre: 0.45, cejaA: -0.1, cejaT: 0.7, mx: -0.5, my: -0.1, bw: 0.045, bu: 0.004, bd: 0.006, bc: -0.03, mi: [0.3, 0.3, 0.12], md: [-0.26 + 0.07 * de, 0.68, 0.36], dd: [0.45 * de, 1, 0.1], pd: [0, 0, 1], fd: 0.15 });
    const k0 = ['seguro', 'inscrito', 'carne']; void K3; for (let i = 0; i <= n; i++) { const b = s - ti[i], u = sale(tramo(b, 0, 0.16)), fu = i < n ? tramo(s, ti[i + 1] - 0.02, ti[i + 1] + 0.3) : 0; if (fu >= 1) continue; const se = sale(tramo(b, tk[i] - 0.01, tk[i] + 0.05)); P.papel(k0[i], { px: lerp(lerp(330, 500, u), 40, fu), py: lerp(lerp(1000, 1235, u), 300, fu), d: 2.1 + 0.06 * (2 - i) + 0.2 * fu, ancho: lerp(lerp(160, 760, u), 420, fu), an: 0.62, rz: lerp(lerp(0.8, [0.05, -0.04, 0.06][i], u), -2.4, fu), rx: 0.5 * (1 - u), sello: se, lema: [1, 1, 2][i] }); }
    P.viejo(Object.assign({}, ORGULLO, { x: -0.42, z: 0, ry: 0.34, giro: 0.05, tab: 0.35, mx: a < 0.2 ? 0.6 : 0.4, my: -0.1, abre: a < 0.22 ? 1.1 : 0.86, cejaA: a < 0.22 ? 1 : 0.3, lado: 0.07 * Math.sin(s * 9), aplasta: 1 + 0.07 * imp(s, ti[n], 7), ban: 0.4 * Math.sin(s * 7), t: s, mi: mezcla([0.5, 1.2, 0.4], [0.46, 0.72, 0.4], sale(tramo(a, 0, 0.16))), di: [0.3, 0.7, 0.5], pi: [0, 0, 1], md: [-0.54, 0.98 + 0.1 * Math.sin(s * 13), 0.22], dd: [-0.4, 1, 0], pd: [0, 0, 1] }));
  } else if (s < tB) {   // ——— llega el nuevo
    const u = sale(tramo(s, tA, tA + 0.42)), ya = s >= tl, br = ya ? 0.6 + 0.4 * Math.sin(s * 21) : 0, ab = rebote(tramo(s, tl + 0.12, tl + 0.42)); P.luz('calle', { col: [2.2 * br, 0.1, 1.1, 1.6, 0xffd25a] }); X.sombra(3, 0, 0.8, 0); P.sitio('calle'); camara(W, via(s, [[tA, [0.4, 1.04, 4.1], [0.12, 0.94, 0]], [tl, [0.06, 1.0, 3.7], [0.05, 0.93, 0], 'r'], [tB, [0, 0.98, 3.25], [0.04, 0.92, 0], 'r']]), sacude(s, [[tl, 0.05]]));
    P.valla({ x: 0.95, y: 0, z: -0.9, ab, esc: 1.05 }); P.nuevo({ x: lerp(1.9, 0.12, u), z: 0.35, ry: -0.12 - 0.5 * (1 - u), giro: 0.06, tab: -0.4, rod: 14 * u, lado: 0.12 * (1 - u) + 0.05 * Math.sin(s * 6), incl: -0.04, abre: ya ? 0.62 : 0.8, guina: s > tl + 0.5 ? 1 : 0, mx: -0.1, cejaA: 0.8, cejaT: 0.3, bw: 0.1, bu: 0.004, bd: 0.012, bc: 0.06, bx: 0.02, rubor: 0.7, placa: 1.45, t: s, mi: ya ? [0.6, 0.38, 0.28] : [0.52, 0.62, 0.16], di: ya ? [-0.8, 0.55, 0.1] : null, pi: [0, 0, 1], fi: ya ? 0.1 : 0, md: ya ? [-0.52, 1.0, 0.2] : [-0.52, 0.62, 0.16], dd: ya ? [-0.3, 1, 0] : null, pd: [0, 0, 1] });
    if (ya) { const c = P.NUEVO.punto([0, -0.42, 0.12]); X.halo(c[0], c[1], c[2] + 0.02, 0.9 + 0.2 * br, 0xffe08a, 0.45 + 0.25 * br); F.chispas(s, tl, c, 1.0, 24); F.chispas(s, tl + 0.4, [c[0] + 0.1, c[1], c[2]], 0.7, 14); }
    P.viejo(Object.assign({}, ya ? OH : ORGULLO, { x: -0.6, z: -0.35, ry: 0.5, giro: 0.1, tab: 0.4, mx: 0.8, my: ya ? -0.5 : 0, t: s, ban: 0.2, md: [-0.5, 0.6, 0.16], mi: ya ? [0.3, 0.98, 0.34] : [0.52, 0.62, 0.16], di: ya ? [-0.8, 0.5, 0.1] : null, pi: [0, 0, -1] })); P.guardia({ x: 0.86, z: -0.35, ry: -0.5, esc: 1.05, cuerda: s * 6, abre: ya ? 1.2 : 0.6, ojoG: ya ? 1.15 : 1, mx: -0.6, my: ya ? -0.3 : 0, cejaA: ya ? 1 : 0, cejaT: ya ? 0 : 0.6, bw: ya ? 0.04 : 0.045, bu: ya ? 0.012 : 0.004, bd: ya ? 0.03 : 0.006, bc: 0, md: ya ? [-0.2, 0.98, 0.18] : [-0.26, 0.3, 0.12], dd: ya ? [1, 0.25, 0] : null, pd: [0, -0.3, 1] });
  } else {   // ——— la placa, de cerca, y él leyéndola
    const a = s - tB, u = rebote(tramo(a, 0, 0.24)), le = Math.sin(s * 5); P.luz('calle', { cal: [2.2, 0.8, 1.6, 2.2, 0xffe2b0], hemi: 0.9 }); X.sombra(3, 0, 0.8, 0); P.sitio('calle'); camara(W, via(s, [[tB, [0.1, 1.2, 3.3], [0, 1.04, 0]], [D, [-0.06, 1.18, 2.95], [0, 1.05, 0], 'r']]), sacude(s, [[tB + 0.03, 0.06]]));
    P.plaquita({ x: 0, y: lerp(0.2, 0.86, u), z: 0.4, esc: 0.76, ry: 0.1 * Math.sin(s * 3), rx: -0.05 }); const br = tramo(s, M[4] - 0.05, M[4] + 0.35); if (br > 0 && br < 1) X.halo(lerp(-0.5, 0.5, br), 1.02, 0.5, 0.5, 0xffffff, 0.8 * Math.sin(PI * br));
    P.agarra(P.VIEJO, Object.assign({}, OH, { x: 0, y: lerp(-0.5, 0.42, u), z: -0.02, ry: 0, giro: 0, abre: 1.25, ojoG: 1.3, pup: 0.8, my: -0.85, mx: 0.75 * le, cejaA: 1.2, t: s, ban: 0.3 * le, lado: 0.06 * le, di: [-0.2, 0.2, 1], dd: [0.2, 0.2, 1], pi: [0, -1, 0.2], pd: [0, -1, 0.2], fi: 0.6, fd: 0.6 }), { mi: [0.5, lerp(0.4, 1.17, u), 0.36], md: [-0.5, lerp(0.4, 1.17, u), 0.36] });
  }
};

// 3 · «2021» en el pecho · le dan la vuelta · la lupa… y un chicle con cara · HOY
const E3 = function (t, s, e, W, X, F, K, P) {
  const M = e.seg[0].marcas, D = e.fin - e.ini - 0.3, tA = M[1] - 0.05, tL = M[2] + 0.16, tH = M[3]; borra(0, 150 * pico(s, tA + 0.12, 0.12));
  if (s < tA + 0.12) {   // ——— el pecho dice 2021
    const u = suave(tramo(s, M[0] - 0.1, M[0] + 0.3)), gi = tramo(s, tA, tA + 0.12); P.luz('calle'); X.sombra(3, 0, 0.8, 0); P.sitio('calle'); camara(W, via(s, [[0, [0.16, 1.1, 3.2], [0, 0.98, 0]], [M[0], [0.08, 1.02, 2.8], [0, 0.94, 0], 'r'], [M[0] + 0.3, [0.02, 0.86, 2.15], [0, 0.84, 0], 'g'], [tA, [0, 0.86, 2.02], [0, 0.84, 0], 'r']]), sacude(s, [[0.02, 0.03], [M[0] + 0.12, 0.05]]));
    P.viejo(Object.assign({}, une(OH, { abre: 0.9, bw: 0.11, bu: 0.004, bd: 0.03, bc: 0.05, bt: 0.5, cejaA: 0.7, rubor: 1 }, u), { x: 0, ry: -0.12, giro: 0.08, tab: 0.5, rz: 3.0 * gi * gi, y: 0.5 * gi, mx: 0.1, my: lerp(0.1, -0.35, u), lado: 0.06 * Math.sin(s * 6), t: s, ban: 0.3 * Math.sin(s * 6), md: [-0.54, 0.62, 0.16], mi: mezcla([0.56, 0.9, 0.3], [0.44, 0.54, 0.3], u), di: mezcla([0.2, 1, 0.2], [-1, 0.4, 0.05], u), pi: [0, 0.2, 1], fi: 0.35 * u, aplasta: 1 + 0.06 * imp(s, M[0] + 0.12, 7) }));
  } else {   // ——— la panza
    const a = s - tA - 0.12, lu = suave(tramo(s, tA + 0.1, tL)), vi = s >= tL, b = s - tL, ho = s >= tH; P.luz('calle', { hemi: 0.95, cal: [1.4, 0.6, 1.9, 2.4, 0xffe2b0] }); X.sombra(3, 0, 0.8, 0); P.sitio('calle'); camara(W, via(s, [[tA + 0.12, [0.0, 1.7, 3.9], [0, 1.45, 0]], [tL, [0.02, 1.32, 3.1], [0, 1.2, 0], 'r'], [D, [0, 1.26, 2.7], [0, 1.16, 0], 'r']]), sacude(s, [[tA + 0.14, 0.06], [tL, 0.05], [tH, 0.12]])); void a;
    P.panza({ x: 0, y: 1.62, z: 0, rz: PI / 2 + 0.03 * Math.sin(s * 4), esc: 0.94 }); const c = vi ? { abre: b < 0.14 ? 1.3 : ho ? 1.2 : 1, ojoG: 1.15, pup: 0.6, cejaA: 1, bw: ho ? 0.03 : 0.05, bu: ho ? 0.012 : 0.004, bd: ho ? 0.026 : 0.02, bc: ho ? 0 : 0.03, bt: ho ? 0 : 0.4, rubor: 1, mx: 0, my: 0.1 } : { abre: 0.0, bw: 0.05, bc: 0.02, cejaA: 0 }; P.chicle(Object.assign({ x: 0, y: 1.42, z: 0.05, rz: 0.05 * Math.sin(s * 9), esc: vi ? 1.0 + 0.16 * rebote(tramo(b, 0, 0.2)) : 0.98 + 0.03 * Math.sin(s * 6) }, c));
    const lx = lerp(0.75, 0.03, lu), ly = lerp(2.75, 1.42, lu) + 0.05 * Math.sin(s * 7) * (vi ? 0.4 : 1); P.lupa({ x: lx, y: ly, z: 0.42, esc: 1.08, rz: 0.06 * Math.sin(s * 5) });
    P.agarra(P.VIEJO, Object.assign({}, vi ? { abre: 1.2, ojoG: 1.15, pup: 0.6, cejaA: 1.2, bw: 0.07, bu: 0.01, bd: 0.03, bc: -0.02 } : ORGULLO, { x: 0, y: -0.74, z: 0.12, ry: 0, giro: 0, incl: -0.3, my: 0.95, mx: 0.35 * (lx > 0.2 ? 1 : 0), t: s, ban: 0.2, di: [-0.3, 1, 0.1], dd: [0.3, 1, 0.1], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.5, fd: 0.5 }), { mi: [0.52, 1.0, 0.24], md: [-0.52, 1.0, 0.24] }); if (vi && b < 0.7) P.suelta('¡EY!', '#c2246e', { x: -0.36, y: 1.68 + 0.08 * b, z: 0.6, esc: 0.4 * rebote(tramo(b, 0, 0.18)), rz: -0.2 });
    golpeT('h1', 'HOY', s, tH, { px: 540, py: 1330, d: 1.7, alto: 330, max: 860, rz: 0.03, mat: ROJOV }, 16); F.golpe(0, s, tH, X.enPantalla(540, 1330, 1.85), 0.42);
  }
};

// 4 · El regalo con forma de patinete y los tres Reyes con linterna · el camello se lo lleva · el peque del bigote
const E4 = function (t, s, e, W, X, F, K, P) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, tA = M[2] - 0.04, tB = M[3] - 0.06, tz = M[5] - 0.02, tq = M[6]; borra(0, 0); if (s >= tB) borra(110 * pico(s, tB, 0.05), 0);
  if (s < tB) {
    const cm = tramo(s, tA, tA + 0.22), ll = suave(tramo(s, tA + 0.3, tB)), mi = suave(tramo(s, M[1] - 0.1, M[1] + 0.12)), sal = [0.06, 0.3, 0.54].map(x => rebote(tramo(s, x, x + 0.22))); P.luz('sala', {}); X.sombra(3, 0, 0.8, 0); P.sitio('sala'); camara(W, via(s, [[0, [-0.25, 1.2, 4.1], [0, 0.98, 0]], [M[1], [0.05, 1.1, 3.8], [0, 0.96, 0], 'r'], [tA, [0.02, 1.04, 3.5], [0, 0.92, 0], 'r'], [tA + 0.25, [0.05, 1.1, 3.9], [0.05, 0.96, 0], 'g'], [tB, [0.12, 1.1, 3.75], [0.08, 0.96, 0], 'r']]), sacude(s, [0.1, 0.34, 0.58].map(x => [x, 0.03]).concat([[tA + 0.2, 0.06]])));
    if (s < 0.44) { const u = tramo(s, 0.14, 0.44); golpeT('h1', 'HOY', s, -1, { px: 540 - 60 * u, py: 1330 + 1050 * u * u, d: 1.7, alto: 330, max: 860, rz: 0.03 + 0.5 * u * u, mat: ROJOV }, 16); }   // se cae el «HOY» de la escena anterior (después de colocar la cámara)
    P.arbol({ x: -1.15, y: 0, z: -1.5, esc: 1.25, t }); const xg = 0.62 * 0 + 1.9 * ll * ll, gy = 0.1 * Math.abs(Math.sin(s * 16)) * (ll > 0.02 ? 1 : 0); P.regalo({ x: 0.06 + xg, y: gy + 0.03 * Math.abs(Math.sin(s * 8)) * (1 - ll), z: 0.4, ry: -0.16, rz: -0.12 * ll, esc: 0.8 }); const G = [[-0.62, -0.1], [0.06, -0.34], [0.72, -0.1]], ob = [[-0.3, 0.42, 0.62], [0.12, 0.3, 0.64], [0.4, 0.36, 0.62]];
    G.forEach(([x, z], k) => { const u = sal[k], eh = cm > 0.6 ? 1 : 0, a = s - tA; P.rey(k, { x, y: lerp(-1.2, 0.36, u) - 0.05 * mi * (1 - eh), z, ry: -0.35 * Math.sign(Math.round(x)), esc: 1.0, incl: 0.2 * mi * (1 - eh), cabX: 0.12 * mi * (1 - eh), lado: 0.05 * Math.sin(s * 5 + k * 2), abre: eh ? 1.25 : 1.05 * K.parpadea(s, k * 0.8), ojoG: eh ? 1.2 : 1.05, pup: eh ? 0.6 : 1, mx: eh ? 0.8 : (0.06 - x) * 0.8, my: eh ? 0 : -0.35 - 0.5 * mi, cejaA: eh ? 1.2 : 0.5 + 0.5 * mi, cejaT: eh ? -0.5 : 0.3 * mi, bw: eh ? 0.06 : 0.055, bu: eh ? 0.02 : 0.006, bd: eh ? 0.06 : 0.02, bc: eh ? 0 : 0.02, bl: eh ? 0.5 : 0, rubor: 0.5, mi: eh ? [0.34, 0.92 + 0.06 * Math.sin(a * 22 + k), 0.2] : [0.2, 0.5, 0.34], md: eh ? [-0.34, 0.92 - 0.06 * Math.sin(a * 22 + k), 0.2] : [-0.24, 0.32, 0.18], di: eh ? [0.3, 1, 0] : [0, 0.2, 1], pi: [0, 0, 1], dd: eh ? [-0.3, 1, 0] : null, pd: [0, 0, 1], fi: eh ? 0 : 0.85 }); if (u > 0.5 && !eh) { const h = P.REYES[k].punto('mi'), B = mezcla([-0.3 + 0.35 * k, 0.55, 0.55], ob[k], mi); P.linterna(k, [h[0], h[1] + 0.02, h[2] + 0.03], B); } });
    if (s > tA - 0.1) { const bx = lerp(1.35, -0.1, sale(cm)) + xg, by = 0.86 * 0.8 + gy; P.camello({ x: 0.06 + bx, y: by, z: 0.62, esc: 1.05, cabZ: 0.12 * Math.sin(s * 22) * (cm >= 1 ? 1 : 0), abre: 0.55, mx: -0.3, my: 0, mast: Math.max(0, Math.sin(s * 22)), cuello: [1.1, -0.65] }); if (cm > 0.9) F.chispas(s, tA + 0.2, [0.06 - 0.45, by, 0.7], 0.6, 14); }
  } else {   // ——— quince años
    const a = s - tB, z = suave(tramo(s, tz, tq - 0.04)), ca = s >= tq + 0.08, b = s - tq - 0.08, pu = 0.09 * (1 - (ca ? sale(tramo(b, 0.0, 0.12)) : 0)); P.luz('calle'); X.sombra(3, 0, 0.8, 0); P.sitio('calle'); camara(W, via(s, [[tB, [0.3, 0.72, 2.7], [0.04, 0.66, 0]], [tz, [0.1, 0.74, 2.6], [0.03, 0.7, 0], 'r'], [tq, [0.05, 0.96, 3.2], [0.02, 0.98, 0], 'r'], [D, [0, 0.94, 2.95], [0.02, 0.98, 0], 'r']]), sacude(s, [[tB + 0.02, 0.04], [tq, 0.1]])); void a;
    P.cinta({ x: 0.52, y: 0, z: -0.12, ry: -0.1, sube: Math.max(0.04, z), esc: 0.98 }); P.peque(Object.assign({}, { x: -0.06, y: pu + 0.02 * Math.sin(s * 30) * (ca ? 0 : 1), z: 0.1, ry: 0.05, esc: 1.15, lado: 0.03 * Math.sin(s * 11), bigote: ca ? tramo(b, 0.05, 0.6) : 0, brazoL: 0.36, mi: ca ? [0.3, 0.3 + 0.03 * Math.sin(b * 40), 0.12] : [0.33, 0.43 + 0.02 * Math.sin(s * 9), 0.22], di: ca ? null : [-0.8, 0.55, 0.1], pi: [0, 0, 1], fi: ca ? 0 : 0.5, md: [-0.27, 0.22, 0.1] }, ca ? { abre: 1.2, ojoG: 1.2, pup: 0.6, mx: b > 0.5 ? 0.6 : 0, my: b < 0.5 ? -0.5 : 0.3, cejaA: 1.2, cejaT: -0.7, bw: 0.05, bu: 0.01, bd: 0.028, bc: 0, rubor: 1 } : { abre: 0.62, mx: 0.35 * Math.sin(s * 3), my: 0.2, cejaA: 0.5, cejaT: 0.5, bw: 0.06, bu: 0.004, bd: 0.006, bc: 0.02, rubor: 0.4 }));
    P.guardia({ x: -0.82, y: 0, z: -0.25, ry: 0.55, esc: 1.0, cuerda: s * 5, incl: 0.16, abre: ca ? 1.2 : 0.6, mx: 0.5, my: -0.5, cejaA: ca ? 1.2 : 0.2, cejaT: ca ? -0.2 : 0.7, bw: 0.045, bu: 0.004, bd: 0.006, bc: ca ? 0.03 : -0.02, mi: [0.3, 0.52, 0.3], di: [0.6, 0.6, 0.3], fi: 0.6, md: [-0.3, 0.3, 0.1] }); golpeT('q1', '15 AÑOS', s, tq + 0.02, { px: 540, py: 1400, d: 1.9, alto: 200, max: 820, rz: 0.03, mat: VERDV }, 14);
  }
};

// 5 · Despedida de telenovela · salto al punto limpio · sale una lata y un timbre · 0 €
const E5 = function (t, s, e, W, X, F, K, P) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, tA = M[1] - 0.06, tB = R[2].ini - 0.05, tG = R[3] ? R[3].ini : M[4] + 0.1; borra(0, 0); const flores = () => { for (let i = 0; i < 26; i++) { const a = K.rd(i, 1), b = K.rd(i, 2); P.flor(i, (i % 2 ? 1 : -1) * (0.55 + 1.5 * a), -0.9 + 1.7 * b, 0.22 + 0.16 * K.rd(i, 3), t); } };
  if (s < tA) {   // ——— el adiós
    const h = 0.05 * Math.sin(s * 9), tl = 0.5 + 0.5 * Math.sin(s * 23); P.luz('prado', { cal: [1.4, 0.8, 1.8, 2.0, 0xffd0a0] }); X.sombra(2.6, 0, 0.8, 0); P.sitio('prado'); flores(); camara(W, via(s, [[0, [0.2, 1.26, 2.8], [0.03, 1.12, 0]], [tA, [0.02, 1.2, 2.15], [0.03, 1.12, 0], 'r']]), sacude(s, [[0.03, 0.05]]));
    P.viejo(Object.assign({}, PENA, { ry: -0.1, giro: 0.05, tab: 0.5, lado: 0.12 + h, my: 0.25, ojoG: 1.12, pup: 1.35, abre: 0.94, bo: 0.006 * Math.sin(s * 40), bw: 0.09, by: 0.004 * tl, cejaA: 0.7, t: s, ban: 0.1, md: [-0.5, 0.6, 0.16], mi: [0.4, 1.26 + h, 0.36], di: [0, 1, 0.1], pi: [0, 0, 1], fi: 0.7 })); const m = P.VIEJO.punto('mi'); P.panuelo({ x: m[0] + 0.02, y: m[1] + 0.05, z: m[2] + 0.02, t: s, rz: 0.5, esc: 0.95 });
    const L = P.VIEJO.punto([0.07, -0.02, 0.21]), L2 = P.VIEJO.punto([-0.08, -0.02, 0.21]); [L, L2].forEach((p, i) => K.chorro(K.AGU, s, 0, 9, { P: p, V: [i ? -0.12 : 0.12, 0.1, 0.25], aV: [0.08, 0.1, 0.1], n: 11, g: 3.4, dura: 0.6, esc: 1.35, sem: i }));
  } else {   // ——— el punto limpio
    const a = s - tA, su = tramo(s, tA + 0.06, tA + 0.6), den = su >= 1, ci = tramo(s, tA + 0.6, tA + 0.72), ag = den && s < tB ? 1 : 0, ab = s >= tB ? rebote(tramo(s, tB, tB + 0.2)) : suave(tramo(s, tA, tA + 0.16)) * (1 - ci), f = s * 34; P.luz('prado', {}); X.sombra(3, 0, 0.8, 0); P.sitio('prado'); flores();
    camara(W, via(s, [[tA, [-0.25, 1.3, 5.0], [-0.06, 1.08, 0]], [tA + 0.74, [0, 1.06, 4.3], [0, 0.86, 0], 'r'], [tB, [0.04, 1.0, 3.9], [0, 0.84, 0], 'r'], [tB + 0.3, [0.02, 1.24, 3.75], [0.02, 1.14, 0], 'g'], [D, [0, 1.26, 3.2], [0.03, 1.2, 0.2], 'r']]), sacude(s, [[tA + 0.02, 0.04], [tA + 0.72, 0.08], [tB, 0.07], [tG, 0.06]]));
    P.contenedor(Object.assign({ x: 0.05, y: 0, z: 0, lado: ag * 0.035 * Math.sin(f), aplasta: 1 - 0.1 * imp(s, tA + 0.72, 6) + ag * 0.02 * Math.sin(f * 1.3), tapa: ab, rubor: 0.8 }, ag ? { feliz: 1, bw: 0.13 + 0.02 * Math.sin(f / 2), bu: 0.01, bd: 0.03 + 0.03 * Math.abs(Math.sin(f / 2)), bc: 0.02, cejaA: 0.6 } : { abre: 1.1 * K.parpadea(s, 0.4), my: 0.6, cejaA: 0.9, bw: 0.17, bu: 0.006, bd: 0.07, bc: 0.06, by: 0.07 * tramo(s, tB, tB + 0.3), bt: 0.4, bl: 0.4 }));
    if (su < 1) { const u = su, x = lerp(-0.95, 0.1, u), y = 1.35 * 4 * u * (1 - u) * 0.62 + 0.95 * u * u - 0.5 * tramo(u, 0.8, 1); P.viejo(Object.assign({}, PENA, { x, y: Math.max(0, y), z: 0.06, ry: 0.2, tab: 0.6, rz: -0.35 * Math.sin(PI * u), esc: lerp(0.86, 0.62, tramo(u, 0.55, 1)), bw: 0.1, bd: 0.03, bt: 0.3, bc: -0.03, abre: 1.1, qy: 0.2 * Math.sin(PI * u), t: s, mi: [0.5, 1.5, 0.2], di: [0, 1, 0], fi: 0.7, md: [-0.5, 1.2, 0.2], dd: [-0.4, 1, 0] })); const m = P.VIEJO.punto('mi'); P.panuelo({ x: m[0], y: m[1], z: m[2] + 0.02, t: s, rz: 0.6, esc: 0.8 }); }
    if (ag) [-1, 1].forEach(k => F.humo(s, tA + 0.74 + 0.2 * (k > 0 ? 1 : 0), [0.1 + 0.72 * k, 1.0, 0.2, 0], 0.5, 8));
    if (s >= tB) { const b = s - tB, u = tramo(b, 0.0, 0.42), bo = u >= 1 ? 0.06 * Math.abs(Math.sin((b - 0.42) * 12)) * Math.exp(-(b - 0.42) * 4) : 0, ye = (u0, h) => lerp(0.8, 1.24, u0) + h * 4 * u0 * (1 - u0); P.lata({ x: lerp(0.1, -0.2, u), y: ye(u, 0.5) + bo - 0.06, z: lerp(0, 0.34, u), rz: (1 - u) * 6, ry: 0.1, esc: 1.5, abre: u < 1 ? 1.2 : 1.1 * K.parpadea(b, 1.9), pup: 0.9, mx: 0.5 * Math.sin(b * 5), my: 0.1, cejaA: 0.9, bw: 0.045, bu: 0.004, bd: 0.03, bc: 0.02, bt: 0.4 }); const ri = s > tB + 0.42 ? Math.sin(s * 60) * 0.12 * (0.5 + 0.5 * Math.sin(s * 9)) : 0; P.timbre({ x: lerp(0.1, 0.32, u), y: ye(u, 0.7) + bo - 0.06, z: lerp(0, 0.36, u), rz: -(1 - u) * 7, lado: ri, esc: 1.35 }); F.confeti(s, tB, [0.1, 1.15, 0.1], 0.9, 60, 1.8); if (u >= 1) for (let i = 0; i < 2; i++) { const q = ((s * 2.2 + i / 2) % 1); P.suelta('RIN', '#e08a00', { x: 0.32 + 0.1 * i, y: 1.62 + 0.22 * q, z: 0.5, esc: 0.2 + 0.2 * q, rz: 0.3 * (i ? -1 : 1), op: Math.sin(PI * q) }); } }
    golpeT('z1', '0 €', s, tG, { px: 540, py: 1290, d: 1.75, alto: 270, max: 800, rz: 0.03, mat: VERDV }, 15); F.golpe(0, s, tG, X.enPantalla(540, 1290, 1.9), 0.34);
  }
};

// 6 · Cartel para la captura · el chicle tapaba la placa · baile · frenazo, mira arriba y el imán (empalma con el fotograma 0)
const E6 = function (t, s, e, W, X, F, K, P) {
  const { D, tA, tP, tB, tF, tG } = FINAL(e); borra(100 * pico(s, tA, 0.05), 0);
  if (s < tA) {   // ——— el cartel (quieto lo justo para capturarlo)
    const en = rebote(tramo(s, 0, 0.26)), le = Math.sin(s * 3), f = s * 5, sube = (x) => rebote(tramo(s, x, x + 0.26)); P.luz('calle', { hemi: 0.95 }); X.sombra(3, 0, 1, 0); P.sitio('calle'); camara(W, via(s, [[0, [0, 1.0, 4.62], [0, 1.14, 0]], [0.26, [0, 1.12, 4.5], [0, 1.215, 0], 'g'], [tA, [0, 1.12, 4.38], [0, 1.215, 0], 'r']]), sacude(s, [[0.05, 0.06]])); P.captura({ x: 0, y: lerp(-1.4, 1.0, en), z: 0.2, esc: 0.78 });
    P.agarra(P.VIEJO, { x: -0.42, y: lerp(-0.9, 0.8, sube(0.16)), z: -0.24, ry: 0, brazoL: 0.5, ci: [1, 1, -0.3], cd: [-1, 1, -0.3], abre: 1.15 * K.parpadea(s, 0.5), ojoG: 1.12, pup: 0.85, mx: 0.35 * le, my: s < 2.3 ? -0.8 : 0.05, cejaA: 0.9, bw: 0.1, bc: 0.04, t: s, ban: 0.3 * le, lado: 0.04 * Math.sin(f), di: [0, 0.3, 1], dd: [0, 0.3, 1], pi: [0, -1, 0.3], pd: [0, -1, 0.3], fi: 0.5, fd: 0.5 }, { mi: [-0.04, lerp(-0.4, 1.9, sube(0.16)), lerp(-0.2, 0.27, tramo(s, 0.36, 0.5))], md: [-0.8, lerp(-0.4, 1.9, sube(0.16)), lerp(-0.2, 0.27, tramo(s, 0.36, 0.5))] });
    P.guardia({ x: 0.45, y: lerp(-0.8, 1.12, sube(0.28)), z: -0.16, ry: 0, esc: 1.12, cuerda: s * 5, abre: 1.0 * K.parpadea(s, 1.7), mx: -0.3 * le, my: s < 2.3 ? -0.8 : 0, cejaA: 0.6, cejaT: -0.2, bw: 0.045, bc: 0.02, cabZ: 0.05 * Math.sin(f + 1), mi: [0.3, 0.5, -0.05], md: [-0.3, 0.5, -0.05] });
  } else if (s < tB) {   // ——— ¡la tenía!
    const u = suave(tramo(s, tA + 0.08, tP)), ya = s >= tP, b = s - tP, vu = tramo(b, 0, 0.42); P.luz('calle', { hemi: 0.95, col: ya ? [1.8, 0, 1.6, 1.4, 0xffd25a] : null }); X.sombra(3, 0, 0.8, 0); P.sitio('calle'); camara(W, via(s, [[tA, [0.05, 1.3, 3.1], [0, 1.24, 0]], [tP, [0, 1.3, 2.7], [0.02, 1.26, 0], 'r'], [tB, [0, 1.28, 2.4], [0, 1.24, 0], 'r']]), sacude(s, [[tP, 0.1]]));
    P.panza({ x: 0, y: 1.62, z: 0, rz: PI / 2 + 0.02 * Math.sin(s * 9), esc: 0.94 }); P.plaquita({ x: 0, y: 1.42, z: 0.06, esc: ya ? 0.4 + 0.1 * rebote(tramo(b, 0, 0.2)) : 0.4, rz: 0.02 });
    const cx = ya ? 0.12 + 1.1 * vu : 0, cy = 1.42 + (ya ? 0.5 + 0.9 * vu - 1.6 * vu * vu : 0), cz = 0.09 + (ya ? 0.45 + 0.4 * vu : 0); P.chicle({ x: cx, y: cy, z: cz, rz: ya ? -4 * vu : 0.03 * Math.sin(s * 40) * u, esc: 1.1, tira: ya ? 0 : u, abre: 1.25, ojoG: 1.2, pup: 0.5, cejaA: 1.2, cejaT: -0.6, bw: 0.05, bu: 0.012, bd: 0.04, bl: 0.4 }); if (!ya) { const h = [0.11 * u + 0.05, 1.42 + 0.46 * u + 0.12, 0.14 + 0.4 * u]; P.guante(0, [0.9, 2.3, 1.0], h, [-0.4, -1, -0.5], [-0.5, 0.2, 0.6], 0.75, [1, 0.6, 0.2]); }
    if (ya) { X.halo(0, 1.42, 0.12, 1.3 + 0.2 * Math.sin(s * 20), 0xffe08a, 0.4 * (1 - 0.4 * tramo(b, 0.2, 0.6))); F.chispas(s, tP, [0, 1.42, 0.3], 1.2, 28); } F.confeti(s, tP, [0, 1.3, 0.3], 0.8, 50, 1.2);
    P.agarra(P.VIEJO, Object.assign({}, ya ? FELIZ : { abre: 1.25, ojoG: 1.2, pup: 0.5, cejaA: 1.3, bw: 0.09, bo: 0.008, bu: 0.012, bd: 0.03, bt: 0.45, bb: 0.45 }, { x: 0, y: -0.74 + (ya ? 0.05 * Math.abs(Math.sin(b * 14)) : 0), z: 0.12, incl: -0.3, my: 0.95, t: s, ban: 0.4 * Math.sin(s * 12), di: [-0.3, 1, 0.1], dd: [0.3, 1, 0.1], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.5, fd: 0.5 }), { mi: [0.52, 1.0, 0.24], md: [-0.52, 1.0, 0.24] });
  } else if (s < tG) {   // ——— baile, frenazo y mirada hacia arriba
    const fr = s >= tF, a = s - tF, sf = Math.min(s, tF), f = (sf - tB) * 2 * PI * 2.2, h = Math.abs(Math.sin(f)), di = Math.sin(f), up = suave(tramo(a, 0.18, 0.34)), so = tramo(a, 0.2, tG - tF); P.luz('disco', fr ? { hemi: 0.6 - 0.22 * so, sol: 0.95 - 0.5 * so } : { col: [1.6, 0.8 * di, 1.2, 1.4, [0xff3d86, 0x23d3ff, 0xffd23f][Math.floor((s - tB) * 4.4) % 3]] }); X.sombra(3, 0, 0.8, 0); P.sitio('disco'); P.pista(sf);
    camara(W, via(s, [[tB, [0.3, 0.9, 3.5], [0, 0.98, 0]], [tF, [-0.25, 0.94, 3.2], [0, 0.98, 0], 's'], [tF + 0.12, [0, 1.0, 2.6], [0, 1.08, 0], 'g'], [tG, [0, 1.0, 2.75], [0, 1.16, 0], 'r']]), sacude(s, [[tB, 0.05], [tF + 0.02, 0.06]]));
    const ba = Object.assign({}, FELIZ, { x: 0.05 * di, y: 0.1 * h, z: 0.25, ry: -0.2 * di, rz: 0.1 * di, lado: -0.2 * di, tab: 0.8 * di, qy: 0.1 * h, hx: 0.12 * di, dob: [-0.14 * di, 0], aplasta: 1 + 0.08 * Math.cos(2 * f), ban: di, t: s, mi: di > 0 ? [0.56, 1.62, 0.2] : [0.5, 0.7, 0.3], md: di > 0 ? [-0.5, 0.7, 0.3] : [-0.56, 1.62, 0.2], di: di > 0 ? [0.1, 1, 0] : [0.4, -0.6, 0.6], dd: di > 0 ? [-0.4, -0.6, 0.6] : [-0.1, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: di > 0 ? 0.3 : 0.8, fd: di > 0 ? 0.8 : 0.3 });
    P.viejo(fr ? Object.assign({}, a < 0.2 ? { abre: 1.1, pup: 0.7, cejaA: 0.8, bw: 0.12, bu: 0.004, bd: 0.03, bc: 0.045, bt: 0.5 } : { abre: 1.3, ojoG: 1.22, pup: lerp(0.8, 0.4, up), cejaA: 1.4, bw: 0.05, bu: 0.01, bd: 0.03, bc: -0.01 }, { x: 0, y: 0, z: 0.25, ry: 0, giro: 0, incl: -0.42 * up, my: 0.95 * up, tab: 0.3, t: s, ban: 0.1, mi: mezcla([0.56, 1.5, 0.2], [0.5, 0.86, 0.3], up), md: [-0.5, 0.74, 0.3], di: [0.2, 1, 0.1], dd: [-0.2, 0.8, 0.4], pi: [0, 0, 1], pd: [0, 0, 1], aplasta: 1 - 0.1 * imp(s, tF, 7) }) : ba);
    const q = (k) => Math.abs(Math.sin(f + k)); P.nuevo(Object.assign({}, FELIZ, { x: -0.78, y: 0.12 * (fr ? 0 : q(1)), z: -0.55, ry: 0.3, lado: 0.2 * Math.sin(f + 1), tab: 0.5 * di, esc: 0.92, t: s, mi: [0.5, 1.4, 0.2], md: [-0.5, 1.4, 0.2], di: [0.2, 1, 0], dd: [-0.2, 1, 0] }, fr ? { feliz: 0, abre: 1.2, my: 0.8 * up, bw: 0.05, bd: 0.03 } : {})); P.guardia(Object.assign({ x: 0.8, y: 0.12 * (fr ? 0 : q(0.5)), z: -0.5, ry: -0.3, esc: 1.05, cuerda: sf * 14, lado: 0.15 * Math.sin(f + 0.5), gorroY: 0.12 * (fr ? 0 : q(0.5)), rubor: 0.8, mi: [0.34, 0.9, 0.12], md: [-0.34, 0.9, 0.12], di: [0.2, 1, 0], dd: [-0.2, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1] }, fr ? { abre: 1.2, my: 0.8 * up, cejaA: 1.2, bw: 0.04, bu: 0.01, bd: 0.03 } : { feliz: 1, cejaA: 0.6, bw: 0.07, bu: 0.006, bd: 0.05, bc: 0.03, bt: 0.4 }));
    if (fr) { const ba2 = suave(tramo(a, 0.24, tG - tF)); P.iman({ x: 0, y: lerp(3.0, 1.62, ba2 * ba2), z: 0.18, rz: 0.03 * Math.sin(s * 9) }); P.rayo(s, tF + 0.5, 99, [0, lerp(3.0, 1.62, ba2 * ba2) - 0.02, 0.18], 0.32); }
  } else {   // ——— ¡clonc!: empalma con el fotograma 0
    const s0 = s - D, u = suave(tramo(s, tG, D)); COLGADO(t, s0, W, X, F, K, P, via(s, [[tG, [0.05, 1.3, 4.2], [0, 1.2, 0]], [D, CAM0, MIRA0, 'r']]), sacude(s, [[tG + 0.02, 0.09]]), { pose: { y: 0.306 + 0.3 * (1 - u) } });
  }
};

// ——— utilería de la página ———
const EXTRA = `
// el trozo de papel que le queda en la mano y las migas
const TROZO = (() => { const X = W3.X, T = X.T, g = X.grupo(), f = new T.Shape(); f.moveTo(-0.09, -0.07); f.lineTo(0.05, -0.1); f.lineTo(0.02, -0.03); f.lineTo(0.1, 0.0); f.lineTo(0.05, 0.05); f.lineTo(0.09, 0.09); f.lineTo(-0.09, 0.09); X.pieza(g, new T.ShapeGeometry(f), W3.P.luce(0xfffdf6, 0.3, { side: T.DoubleSide })); X.pieza(g, new T.PlaneGeometry(0.16, 0.035), W3.P.luce(0x1f6fe5, 0.3, { side: T.DoubleSide }), 0, 0.07, 0.004); return g; })();
const MIGA = Array.from({ length: 26 }, (_, i) => { const X = W3.X, T = X.T, g = X.grupo(); X.pieza(g, new T.PlaneGeometry(0.05, 0.035), W3.P.luce(i % 4 ? 0xfffdf6 : 0x1f6fe5, 0.3, { side: T.DoubleSide })); return g; });
`;

const TRES = function (t, k, s, e, W) { const X = W.X; X.apagar(); W.F.empieza(); W.K.empieza(); [E0, E1, E2, E3, E4, E5, E6][k](t, s, e, W, X, W.F, W.K, W.P); W.K.acaba(); W.F.acaba(); X.cierra(); };

// Sonidos, en los mismos instantes que la animación (segundos desde el principio de cada escena)
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, D: e.fin - e.ini - 0.3, F: e.fin - e.ini, M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res) })), g = [];
  const pon = (k, t, n, vol, fin) => { const x = { t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol }; if (fin != null) x.fin = a[k].i + fin; if (x.fin == null || x.fin > x.t + 0.03) g.push(x); };
  { const { M, R } = a[0], tC = M[3] - 0.06, tE = R[R.length - 1].ini + 0.12;   // imán, CLAC, sello, saludo, bocado
    pon(0, 0, 'pat-iman', 0.3, 0.44); pon(0, 0.41, 'pat-clac', 0.48); pon(0, 0.48, 'pat-ay', 0.12); pon(0, 1.26, 'whoosh', 0.26); pon(0, 1.49, 'pat-sello', 0.6); pon(0, 2.03, 'whoosh', 0.22); pon(0, 2.3, 'pat-hola', 0.15); pon(0, tC, 'pat-iman', 0.1, tE - 0.05); pon(0, tE - 0.02, 'pat-nam', 0.42); }
  { const { M, D } = a[1], tr = M[0] + 0.1, tA = M[1] + 0.02, tB = M[3] - 0.06, tP = M[2];   // semáforo, silbato, guardia de cuerda
    pon(1, 0.03, 'pat-tic', 0.5); pon(1, tr * 0.36, 'pat-tic', 0.5); pon(1, tr, 'pat-rojo', 0.22, tA); pon(1, tA, 'jer-boing', 0.18); pon(1, tA + 0.28, 'pat-silbato', 0.12, tP - 0.06); pon(1, tP - 0.06, 'cena-resorte', 0.2); pon(1, tP + 0.38, 'pat-silbato', 0.1, tP + 0.9); pon(1, tB - 0.05, 'whoosh', 0.26); pon(1, tB, 'pat-cuerda', 0.3, D); pon(1, tB + 0.35, 'ino-llora', 0.14); }
  { const { M, R } = a[2], tA = M[1] - 0.06, tB = M[3] - 0.06, tl = R[1].ini, ti = [0.02, Math.max(0.42, R[0].ini - 0.04), Math.max(0.95, R[0].ini + 0.42)];   // papeles, placa, barrera
    ti.forEach((x, i) => { pon(2, x, 'pat-carta', 0.27); pon(2, x + [0.28, 0.28, 0.42][i], 'pat-no', 0.32); }); pon(2, tA - 0.06, 'whoosh', 0.22); pon(2, tA, 'pat-llega', 0.23); pon(2, tl, 'pat-brillo', 0.19, tB + 0.25); pon(2, tl + 0.12, 'pat-barrera', 0.22); pon(2, tB - 0.12, 'pat-chapa', 0.3); pon(2, M[4], 'abu-plin', 0.17); }
  { const { M } = a[3], tA = M[1] - 0.05, tL = M[2] + 0.16, tH = M[3];   // el pecho, la vuelta, la lupa, HOY
    pon(3, 0, 'whoosh', 0.25); pon(3, M[0] + 0.1, 'abu-plin', 0.2); pon(3, tA - 0.02, 'pat-vuelta', 0.4); pon(3, tA + 0.12, 'pat-lupa', 0.15); pon(3, tL - 0.02, 'pat-ey', 0.18); pon(3, tH, 'dec-golpe', 0.72); }
  { const { M } = a[4], tA = M[2] - 0.04, tB = M[3] - 0.06, tz = M[5] - 0.02, tq = M[6];   // coronas, camello, puntillas, cinta, bigote
    pon(4, 0.04, 'pat-coronas', 0.25); pon(4, M[1] - 0.08, 'pat-tic', 0.32); pon(4, tA - 0.02, 'pat-camello', 0.28); pon(4, tB - 0.05, 'whoosh', 0.25); pon(4, tB + 0.08, 'abu-puntillas', 0.2); pon(4, tz, 'pat-cinta', 0.18); pon(4, tq + 0.02, 'dec-golpe', 0.5); pon(4, tq + 0.12, 'pat-bigote', 0.14); }
  { const { M, R } = a[5], tA = M[1] - 0.06, tB = R[2].ini - 0.05, tG = R[3] ? R[3].ini : M[4] + 0.1;   // violín, salto, tapa, traqueteo, lata y timbre, 0 €
    pon(5, 0.02, 'pat-violin', 0.22, tA + 0.12); pon(5, tA, 'cena-resorte', 0.22); pon(5, tA + 0.02, 'whoosh', 0.22); pon(5, tA + 0.68, 'pat-tapa', 0.45); pon(5, tA + 0.76, 'pat-traqueteo', 0.18, M[3] - 0.02); pon(5, tB, 'ayu-tachan', 0.21); pon(5, tB + 0.4, 'pat-lata', 0.25); pon(5, tB + 0.46, 'pat-ring', 0.19); pon(5, tG, 'dec-golpe', 0.55); pon(5, tG + 0.03, 'caja', 0.23); }
  { const { M, F } = a[6], tA = M[1] + 0.12, tP = tA + 0.62, tB = tA + 1.38, tF = F - 1.12, tG = F - 0.42;   // cartel, chicle, ¡la tenía!, baile, frenazo, ¡clonc!
    pon(6, 0.02, 'gas-cartel', 0.5); pon(6, 0.24, 'cena-resorte', 0.24); pon(6, tA - 0.06, 'whoosh', 0.25); pon(6, tA + 0.05, 'gas-estira', 0.23, tP); pon(6, tP - 0.02, 'pat-ey', 0.42); pon(6, tP + 0.02, 'pat-brillo', 0.42, tB + 0.05); pon(6, tB, 'pat-disco', 0.5, tF); pon(6, tF, 'pat-rasca', 0.5); pon(6, tF + 0.14, 'pat-baja', 0.46, tG + 0.02); pon(6, tG, 'pat-clonc', 0.62, F); }
  return g.sort((x, y) => x.t - y.t);
};

const FILTRO = '<svg width="0" height="0" style="position:absolute"><filter id="bar" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur id="bar-f" stdDeviation="0 0"/></filter></svg>';
const pildoras = {
  'es-patinete-enero': pildora3d({
    slug: 'es-patinete-enero', cuenta: 'es', voz: VOZ_ELEVEN, T: { es: { titulo: 'Tu patinete, al desguace el 22 de enero aunque tenga seguro: busca la placa', guion: GUION } },
    fijo: () => FILTRO + '<div class="hud i fmt">HASTA EL 22 DE ENERO</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: 'var SIN_TABLERO = true;\n' + PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + CAR.SCRIPT + '\n' + PAT.SCRIPT + '\n' + POSES + '\n' + EXTRA + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5], ['E6', E6]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, pausas: { 6: { dur: 1.9 } }, cola: 3.3, corte2d: 'seco', sonidos: { escena: null }, texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
