// Formato extenso (≈36 s) · @finanziapp (EE. UU.), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js + _vivos3d.js + _gemelos3d.js + _cara3d.js + _perro3d.js). Sale el sábado 2-ene-2027, 11:00 de Nueva York.
// en-gold-dog · «A couple's walking their dog. They spot an old can in the dirt.» HISTORIA REAL. Guion, fuentes, cuentas y portada: guiones/2027-01-en-gold-dog.md.
// Voz: VOZ_ELEVEN (Jon), sin tocar sus ajustes. El perro, las latas, la pareja, el piano y los decorados: _perro3d.js.
//
// Fuentes (copias leídas el 25-dic-2026):
// - National Geographic, 27-2-2014: «found a real pot of gold while walking their dog», 1,411 monedas de 1847 a 1894, «worth an estimated $10 million»; «Spotting the side of a rusted can barely
//   emerging from a hillside, they dug it out with a stick». Wikipedia («Saddle Ridge Hoard»): febrero de 2013, ocho latas, 1,427 monedas, valor facial $27,980, en el terreno de la pareja.
// - Reglamento del Tesoro, 26 CFR § 1.61-14(a): «Treasure trove, to the extent of its value in United States currency, constitutes gross income for the taxable year in which it is reduced to undisputed
//   possession.» https://www.law.cornell.edu/cfr/text/26/1.61-14 · IRS, Publicación 525, «Found property». https://www.irs.gov/publications/p525
// - El piano: 296 F. Supp. 3 (N.D. Ohio, 17-2-1969), https://static.case.law/f-supp/296/html/0003-01.html, y 428 F.2d 812 (6th Cir., 14-7-1970), «We affirm», https://static.case.law/f2d/428/html/0812-01.html:
//   comprado en 1957 por unos $15; en 1964, al limpiarlo, $4,467 «in old currency»; «retained the piano instead of discarding it as previously planned»; pagaron $836.51 y reclamaron.
// - Los $10 millones son la valoración de las ocho latas juntas (por eso la voz dice «Then seven more» antes de la cifra). No sabemos cuánto pagó la pareja: no se dice.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), VIV = require('./_vivos3d'), GEM = require('./_gemelos3d'), CAR = require('./_cara3d'), PER = require('./_perro3d');

// ——— cuentas ———
cuadra('una lata y siete más', 1 + 7, 8);
cuadra('valor facial: $27,460 en monedas de 20, $500 en monedas de 10 y $20 en monedas de 5', 27460 + 500 + 20, 27980);
cuadra('monedas: 1.373 de 20, 50 de 10 y 4 de 5', 27460 / 20 + 500 / 10 + 20 / 5, 1427);
cuadra('más de mil cuatrocientas', 1427 > 1400 && 1411 > 1400, true);
cuadra('sábado 2/1/2027', new Date(Date.UTC(2027, 0, 2)).getUTCDay(), 6);

const TEXTO = `They were walking their dog. They found $10 million in gold. 🐕

True story. Northern California, February 2013: a couple spots the edge of a rusty can on their own land and digs it out with a stick. Then they keep digging. Eight cans, 1,427 gold coins from 1847 to 1894 (some reports say 1,411). Face value: $27,980. Worth an estimated $10 million.

The part almost nobody knows: the IRS calls it "treasure trove," and it's income.
• It's taxed at fair market value, the first year it's your "undisputed possession."
• Someone fought it. In 1957 a couple paid about $15 for a used piano. In 1964, cleaning it before getting rid of it, they found $4,467 inside. They paid $836.51 in tax, sued for a refund and lost in 1969. They appealed and lost again in 1970.
• What did the gold couple end up paying? We don't know. We only know the rule.

If it ever happens to you:
1. Is it someone else's? Try to return it first. Every state has its own law on lost property.
2. Keep it safe, write down the date and the place, and get an appraisal.
3. Yours to keep? Report it that year as "other income."

Who walks the dog in your house? Send them this 👇
And tell me: what's the best thing you've ever found?

Educational only, not financial or tax advice.

Sources: National Geographic (Feb 27, 2014); Wikipedia, "Saddle Ridge Hoard"; 26 CFR 1.61-14(a); IRS Publication 525, "Found property"; 296 F. Supp. 3 (N.D. Ohio 1969), affirmed 428 F.2d 812 (6th Cir. 1970). Checked Dec 25, 2026.

#truestory #dogs #gold #taxes`;
cuadra('texto: ≤ 1.900 caracteres', [...TEXTO].length <= 1900, true);

const GUION = [
  [0, 'A couple’s walking their dog. §They spot an *old can* in the dirt. §Then *seven more*. §Inside? §*{{$10 million|Ten million dollars}}* in *gold*.'],
  [1, '*True story*. California, {{2013|twenty thirteen}}: §over *{{1,400|fourteen hundred}} coins*, §on their *own land*.'],
  [2, '*Finders keepers*? §Sure. §But to the *IRS*, §found treasure is §*income*. §Taxable the *year you find it*.'],
  [3, 'Ask the couple who bought a *used piano* for §*fifteen bucks*. §They were about to *toss it*, §when they found §*{{$4,467|four thousand, four hundred sixty-seven dollars}}* inside.'],
  [4, 'They §*paid the tax*, §*sued* to get it back… §and *lost*. §*Twice*.'],
  [5, 'So that §*twenty* in a *thrift-store coat*? §Technically, §that *counts too*.'],
  [6, 'Send this to whoever §*walks the dog*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 90 y 120 palabras', PALABRAS >= 90 && PALABRAS <= 120, true);

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .rt { position: absolute; left: 50%; top: 1392px; padding: 11px 34px 16px; border-radius: 22px; background: rgba(9,14,27,.93); border: 4px solid #ffd23f; color: #fff; font-size: 74px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; box-shadow: 0 12px 44px rgba(0,0,0,.45); font-variant-numeric: tabular-nums; }
  .rt.p { font-size: 56px; } .rt.r { border-color: #ff3b4e; } .rt i { font-style: normal; color: #ffd23f; } .rt i.r { color: #ff6b78; }
  .nota { position: absolute; left: 50%; white-space: nowrap; top: 1544px; font: 600 25px/1.34 ${MONO}; color: #e2e8f4; background: rgba(7,11,22,.86); border-radius: 10px; padding: 7px 14px; opacity: 0; }
  .flash { position: absolute; inset: 0; background: radial-gradient(circle at 50% 56%, rgba(255,250,228,.98) 0%, rgba(255,214,120,.55) 34%, rgba(255,190,80,0) 74%); opacity: 0; mix-blend-mode: screen; }
  .flash.r { background: radial-gradient(circle at 50% 50%, rgba(255,120,100,.95) 0%, rgba(255,50,40,.45) 40%, rgba(255,40,40,0) 78%); }
  .flash.b { background: #fff; mix-blend-mode: normal; }
  .pol { position: absolute; left: 100px; top: 512px; width: 880px; height: 1010px; border: 40px solid #fffdf6; border-bottom-width: 168px; border-radius: 10px; box-sizing: border-box; box-shadow: 0 0 0 3000px #0c6f78, inset 0 0 26px rgba(0,0,0,.45); transform-origin: 50% 46%; }
  .pol b, .pol span { position: absolute; left: 0; right: 0; text-align: center; color: #1c2438; font-style: italic; white-space: nowrap; }
  .pol em { position: absolute; left: -92px; top: -78px; padding: 8px 30px 14px; border: 11px solid #d00f22; border-radius: 20px; background: rgba(255,250,240,.95); color: #d00f22; font-style: normal; font-size: 76px; line-height: 1; font-weight: 900; letter-spacing: -.01em; opacity: 0; }
  .pol b { bottom: -92px; font-size: 66px; line-height: 1; font-weight: 800; letter-spacing: -.02em; } .pol span { bottom: -140px; font-size: 36px; line-height: 1; font-weight: 600; color: #6a4a2a; }
`;
const rt = (cls, txt, st) => `<div class="rt ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`, nota = (txt, st) => `<div class="nota" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;
const ESCENAS = [
  // 0 · Gancho
  { html: () => nota('Estimated value of all 8 cans', 'top:1500px') + '<div class="flash"></div>',
    anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.nota'), s, M[3] + 0.35); el.querySelector('.flash').style.opacity = 0.85 * imp(s, 0.34, 9) + 0.8 * imp(s, M[3] + 0.02, 8); } },
  // 1 · La foto, el contador y el terreno
  { html: () => `<div class="pol"><b>California, 2013</b><span>8 cans. 1 good boy.</span><em>TRUE STORY</em></div>` + rt('', '8 CANS · <i id="n1">0</i> COINS', 'top:1420px') + '<div class="flash b"></div>',
    anim: function (s, e, el) { const M = e.seg[0].marcas, TP = M[0] - 0.12, p = el.querySelector('.pol'), en = sale(tramo(s, 0.1, 0.42)), sa = tramo(s, TP - 0.26, TP), k = s < TP - 0.26 ? lerp(2.3, 1, en) + 0.03 * tramo(s, 0.42, TP) : lerp(1.03, 2.5, sa * sa); p.style.visibility = s < TP ? 'visible' : 'hidden'; p.style.transform = 'rotate(' + (-3.2 * (s < TP - 0.26 ? en : 1 - sa)) + 'deg) scale(' + k + ')';
      { const m = el.querySelector('em'), g = tramo(s, 0.46, 0.58); m.style.opacity = Math.min(1, g * 3); m.style.transform = 'rotate(-9deg) scale(' + (1 + 1.1 * (1 - g) * (1 - g)) + ')'; }
      ver(el.querySelector('.rt'), s, TP + 0.12, M[1] - 0.08); const n = Math.round(1427 * sale(tramo(s, TP + 0.15, M[1] - 0.42))); el.querySelector('#n1').textContent = n.toLocaleString('en-US'); el.querySelector('.flash').style.opacity = s < 0.06 ? 1 : 0.95 * Math.max(imp(s, 0.06, 9), s >= 1.6 ? imp(s, 1.62, 9) : 0); el.querySelector('.pol span').textContent = s < 1.62 ? '8 cans. 1 good boy.' : 'take 2. still a good boy.'; } },
  // 2 · La norma
  { html: () => rt('', 'TAXABLE THE <i>YEAR YOU FIND IT</i>', 'top:1432px;font-size:56px') + nota('IRS Publication 525 · 26 CFR 1.61-14(a)', 'top:1546px') + '<div class="flash"></div>',
    anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.rt'), s, M[4] + 0.02); ver(el.querySelector('.nota'), s, M[3] + 0.15); el.querySelector('.flash').style.opacity = 0.4 * imp(s, M[3] - 0.1, 9); } },
  // 3 · El piano
  { html: () => nota('Real court case · piano bought in 1957, cash found in 1964', 'top:1546px') + '<div class="flash"></div>',
    anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.nota'), s, M[3] + 0.5); el.querySelector('.flash').style.opacity = 0.7 * imp(s, M[3], 8); } },
  // 4 · El juicio
  { html: () => rt('', 'TAX PAID: <i>$836.51</i>', 'top:1420px') + nota('Trial court, 1969 · Appeals court, 1970', 'top:1580px') + '<div class="flash r"></div>',
    anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.rt'), s, 0.2, M[1] - 0.08); ver(el.querySelector('.nota'), s, M[3] - 0.24); el.querySelector('.flash').style.opacity = 0.45 * imp(s, M[2] - 0.03, 9) + 0.6 * imp(s, M[3] - 0.11, 8); } },
  // 5 · El veinte
  { html: () => rt('', 'FOUND MONEY = <i>INCOME</i>', 'top:1440px'), anim: function (s, e, el) { ver(el.querySelector('.rt'), s, e.seg[0].marcas[1] + 0.06); } },
  // 6 · Mándaselo a quien pasea al perro
  { html: () => rt('', 'SEND IT TO THE <i>DOG WALKER</i>', 'top:1470px;font-size:62px'), anim: function (s, e, el) { const g = e.seg[0]; ver(el.querySelector('.rt'), s, 0.2, g.ini + g.dur + 0.02); } }
];

// ——— piezas comunes de las escenas: el fotograma 0 (y el último), sitios de las latas y golpes ———
const COMUN = `
const J = (...a) => Object.assign({}, ...a), ond = (s, f, a) => a * Math.sin(s * f);
// el perro asomado, la nariz pegada a la cámara y la lata entre sus patas
const OLFA = { cu: [0, 0.555, -0.16], inc: 1.78, cab: [0.42, 0, 0], cue: [0, 0.02, 0.06], pi: [0.4, 0, 0.72, 0, 0], pd: [-0.4, 0, 0.72, 0, 0], ti: [0.22, 0, -0.5, 0, 0], td: [-0.22, 0, -0.5, 0, 0], cola: 1, nar: 1.42, my: -0.55, biz: 0.45, ore: 0.22, cejaA: 0.35, bw: 0.3, bc: 0.1 };
const PILLA = { x: 0, y: 0.02, z: 1.0, esc: 0.7, abre: 1.25, ojoG: 1.3, pup: 0.45, my: 0.55, cejaA: 1.1, cejaT: -0.5, bw: 0.058, bu: 0.014, bd: 0.022, bt: 0.75, bb: 0.65, bo: 0.004 };
const CAM0 = [[0, 0.44, 2.2], [0, 0.408, 0.9]];
function arranque(s, P, ext) {   // s = 0 es el fotograma 0; antes (s < 0) sirve para el cierre
  const h = Math.max(0, Math.sin(s * 21)); P.campo({}); P.hoyo(0, { x: 0, y: 0.0, z: 1.0, esc: 0.84 });
  P.lata(0, J(PILLA, { x: ond(s, 71, 0.004), rz: ond(s, 63, 0.012), mx: 0, tapa: 0.04 + 0.05 * Math.abs(Math.sin(s * 34)) }, ext && ext.lata));
  P.perro(J(OLFA, { narX: ond(s, 21, 0.8), nar: 1.42 + 0.07 * h, cab: [0.42 + 0.03 * h, 0, ond(s, 10.5, 0.02)], meneo: Math.sin(s * 15), oreF: s * 9 }, ext && ext.perro));
}
// las siete latas que asoman por la colina: [x, z, tamaño]
const SITIOS = [[-0.95, -1.1, 1.45], [0.98, -0.9, 1.45], [0.05, -2.2, 1.6], [-1.35, -3.2, 1.75], [1.3, -3.0, 1.75], [-0.35, -4.6, 1.95], [1.0, -5.6, 2.1]];
const frita = (s, t0, d) => { const u = tramo(s, t0, t0 + d), a = s - t0 - d; return -PI / 2 * 0.97 * u * u + (a > 0 ? 0.12 * Math.exp(-a * 8) * Math.abs(Math.sin(a * 20)) : 0); };
const vuelo = (A, B, u, h) => [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u + 4 * h * u * (1 - u), A[2] + (B[2] - A[2]) * u];
`;

// 0 · Gancho: 0,00 la nariz pegada a la cámara y la lata pillada · 0,34 salta la tapa: oro y $10,000,000; él, ni caso · 1,18 y 1,38 la pareja cae frita y el palo sale volando: globo con el palo ·
// 1,92 la lata disimula · 3,04 «Then seven more»: siete latas · 4,80 las ocho revientan y el perro cruza feliz con su palo.
const E0 = function (t, s, e, W, X, F, P, G) {
  const K = W.K, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, TB = 0.34, T1 = 0.94, TF1 = 1.02, TF2 = 1.2, TL = 1.42, T2 = 2.04, T3 = M[1] - 0.02, T4 = M[2] - 0.03, TG = M[3] + 0.02, GE = P.GE;
  X.sombra(3, 0, 1, 0.4);
  if (s < T1) {
    const b = s - TB, on = b > 0, f = tramo(s, TB + 0.1, TB + 0.34);
    camara(W, via(s, [[0, CAM0[0], CAM0[1]], [TB, [0, 0.435, 2.1], [0, 0.405, 0.9], 'r'], [TB + 0.13, [0, 0.62, 2.72], [0, 0.6, 0.9], 'g'], [T1, [0.05, 0.64, 2.86], [0, 0.62, 0.9], 'r']]), sacude(s, [[TB, 0.07], [TB + 0.1, 0.05]]));
    arranque(s, P, { lata: on ? { tapa: 0.1 + 6 * b, tapaY: 3.6 * b - 1.4 * b * b, tapaX: -1.7 * b, tapaG: 9 * b, prieto: b < 0.3 ? 1 : 0, aplasta: 1 + 0.18 * Math.sin(b * 24) * Math.exp(-b * 5), bw: 0.06, bu: 0.03, bd: 0.05, bt: 0.2, bb: 0, bl: 0.4, my: -0.2, mx: 0 } : null,
      perro: on ? { cab: [lerp(0.42, 0.26, f), 0.3 * f, 0], ore: lerp(0.22, 1.75, Math.min(1, b * 9)) - 0.75 * tramo(s, TB + 0.45, T1), oreF: s * 46, prieto: b > 0.02 && b < 0.14 ? 1 : 0, biz: 0.45 * (1 - f), mx: 0.95 * f, my: lerp(-0.55, -0.15, f), abre: lerp(1, 0.62, f), cejaA: lerp(0.35, -0.1, f), bw: 0.24, bc: lerp(0.1, 0.0, f), narX: 0, nar: 1.36 } : null });
    if (on) { P.geiser(s, TB, TB + 0.6, { P: [0, 0.34, 0.98], lados: 1, v: 3.0, vz: -0.45, n: 84, esc: 0.46, dura: 1.1 }); X.halo({ x: 0, y: 0.4, z: 1.06, esc: 1.5, op: 0.75 * Math.exp(-b * 2.4), color: 0xffd76a }); F.chispas(s, TB, [0, 0.45, 1.05], 0.75, 22); }
  } else if (s < T2) {
    const a = s - T1, u = tramo(s, TF1 + 0.02, TL), giro = tramo(s, TF1, TL + 0.05);
    camara(W, via(s, [[T1, [0.1, 1.14, 4.6], [0.02, 1.08, 0]], [TF1, [0.08, 1.14, 4.45], [0.02, 1.08, 0], 'r'], [T2, [0.04, 1.04, 3.85], [0.1, 0.98, 0.2], 'r']]), sacude(s, [[TF1 + 0.26, 0.05], [TF2 + 0.26, 0.05], [TL, 0.04]])); P.campo({});
    const c = P.gente('el', J(GE.pasmo, { x: -0.56, z: -0.62, rx: frita(s, TF1, 0.26), aplasta: s < TF1 ? 1.03 : 1, mi: [0.4, 1.12, 0.3], ci: [1, -0.4, 0], di: [0.1, 0.5, 1], fi: 0.8, md: [-0.4, 1.2, 0.2], cd: [-1, -0.4, 0], dd: [-0.3, 1, 0], pd: [0, 0, 1] }, s > TF1 ? GE.frito : null)); P.gente('ella', J(GE.pasmo, GE.cara, { x: 0.56, z: -0.62, rx: frita(s, TF2, 0.26), cab: [-0.05, s < TF1 + 0.1 ? 0 : -0.35, 0], mx: s < TF1 + 0.1 ? 0 : -0.8 }, s > TF2 + 0.05 ? GE.frito : null));
    F.humo(s, TF1 + 0.25, [-0.56, 0.12, -1.6], 1.0, 14); F.humo(s, TF2 + 0.25, [0.56, 0.12, -1.6], 1.0, 14); F.humo(s, TF1 + 0.25, [-0.56, 0.05, -0.5], 0.55, 8); F.humo(s, TF2 + 0.25, [0.56, 0.05, -0.5], 0.55, 8);
    P.hoyo(0, { x: -0.42, y: 0, z: 0.75, esc: 0.8 }); P.lata(0, { x: -0.42, y: -0.06, z: 0.75, esc: 0.78, sinTapa: 1, mx: 0.2, my: 0.4, abre: 1.1, ojoG: 1.15, pup: 0.7, cejaA: 0.8, cejaT: -0.5, bw: 0.045, bo: 0.006, bc: -0.012 });
    // el palo sale de su mano y se clava junto al perro
    const A = s < TF1 ? c.punto('mi') : [-0.16, 1.14, -0.32], B = [0.72, 0.3, 0.78], q = s < TF1 ? A : vuelo(A, B, u, 0.62); P.palo(0, { x: q[0], y: q[1], z: q[2], rz: s < TF1 ? 1.2 : lerp(1.2, PI / 2 + 0.12 + 2 * PI, u) + 0.12 * Math.sin((s - TL) * 34) * imp(s, TL, 6), ry: 0.25, esc: 0.72 }); P.tierra(s, TL, TL + 0.06, { P: [0.72, 0.04, 0.8], V: [0, 1.6, 0.3], aV: [0.8, 0.6, 0.5], n: 260 });
    P.perro(J(P.CUATRO, P.gui(s, J(P.POSEP, P.CUATRO, { x: 0.12, z: 0.55, esc: 1.02, abre: 0.62, mx: 0.9, my: -0.1, cejaA: -0.1, bw: 0.24, bc: 0, ore: 0.35, cab: [0.02, 0.2, 0] }), [[TF1, 0.08, { abre: 1.2, cejaA: 0.9, ore: 1.1, bw: 0.16, bc: 0.04 }, 'g'], [TF1 + 0.08, 0.2, { cab: [-0.42, -0.15, 0], mx: -0.2, my: 0.7 }], [TF1 + 0.28, TL - TF1 - 0.28, { cab: [0.12, 0.62, 0], mx: 0.75, my: -0.1 }], [TL + 0.02, 0.12, { bw: 0.36, bd: 0.24, bc: 0.18, bl: 0.5, len: 0.7, ore: 0.5, cejaA: 0.8 }, 'g']]), { meneo: Math.sin(s * (s > TL ? 30 : 9)), lenF: Math.sin(s * 18), oreF: s * 12 }));
    const g = rebote(tramo(s, TL + 0.05, TL + 0.22)); if (g > 0) P.globo({ x: 0.46, y: 1.3, z: 0.75, esc: 0.74 * g });
  } else if (s < T3) {
    const a = s - T2, TC = 0.11, on = a > TC; camara(W, via(s, [[T2, [0.14, 0.46, 2.5], [0.0, 0.5, 0.9]], [T3, [-0.08, 0.44, 2.28], [0, 0.475, 0.9], 'r']]), sacude(s, [[T2 + TC, 0.02]])); P.campo({}); P.hoyo(0, { x: 0, y: -0.02, z: 1.0, esc: 0.92 });
    const na = suave(tramo(a, 0.26, 0.5)), ol = Math.max(0, Math.sin(a * 24));
    P.lata(0, P.gui(a, J(P.POSEL, { x: 0, y: -0.02, z: 1.0, esc: 0.8, abre: 1.2, ojoG: 1.2, pup: 0.6, mx: -0.2, my: 0.3, cejaA: 0.9, cejaT: -0.4, bw: 0.04, bu: 0.02, bd: 0.03 }), [[TC, 0.06, { aplasta: 0.84, prieto: 1 }, 'g'], [TC + 0.08, 0.14, { aplasta: 1, prieto: 0 }], [TC + 0.12, 0.12, { mx: 0.85, bw: 0.03, bu: 0.007, bd: 0.007, bc: 0, by: 0.004, abre: 0.9, my: 0.55, cejaT: -0.2 }], [0.5, 0.12, { mx: -0.95, my: 0.1, abre: 1.25, ojoG: 1.25, cejaT: -0.6 }], [0.72, 0.14, { bw: 0.062, bu: 0.012, bd: 0.016, bt: 0.75, bb: 0.7, bc: 0.016, mx: 0, my: 0.35, abre: 1.05, rz: 0.05 }, 'g']])); 
    // tres caras asomadas: la pareja mira la lata; el perro, de reojo, el palo
    const u1 = rebote(tramo(a, 0.2, 0.42)), u2 = rebote(tramo(a, 0.28, 0.5)), u3 = rebote(tramo(a, 0.4, 0.62));
    P.gente('el', J(GE.pasmo, { x: 0.56, z: -0.12, y: lerp(-1.9, -0.86, u1), ry: -0.25, lado: 0.12, mx: -0.55, my: -0.75, cab: [0.12, -0.1, 0.1], bw: 0.15, bd: 0.2, mi: [0.3, 0.7, 0.2], md: [-0.3, 0.7, 0.2] })); P.gente('ella', J(GE.pasmo, { x: -0.57, z: -0.12, y: lerp(-1.9, -0.78, u2), ry: 0.25, lado: -0.12, mx: 0.55, my: -0.75, cab: [0.12, 0.1, -0.1], bw: 0.14, bd: 0.18, mi: [0.3, 0.7, 0.2], md: [-0.3, 0.7, 0.2] }));
    P.perro({ x: 0, z: -0.42, y: lerp(-1.35, -0.18, u3), esc: 0.86, mx: 1, my: -0.1, abre: 0.7, cab: [0.06, 0.12, 0], bw: 0.3, bc: 0.1, len: 0.6, lenF: Math.sin(a * 16), ore: 0.3, cejaA: 0.3 });
    if (a > 0.3) [0, 1].forEach(i => { const q = (a * 1.6 + i * 0.5) % 1; K.gota(K.AGU, 0.13 + 0.07 * q + 0.03 * i, 0.34 - 0.1 * q + 0.04 * i, 1.14, { esc: 0.9 * Math.min(1, q * 6) * (1 - q * 0.6), rz: -0.5 }); }); F.chispas(s, T2 + TC, [0, 0.4, 1.0], 0.35, 10);
  } else if (s < T4) {
    camara(W, via(s, [[T3, [0, 1.3, 5.1], [0, 1.2, -1.2]], [T4, [0.06, 1.36, 4.55], [0, 1.27, -1.2], 'r']]), sacude(s, SITIOS.map((q, i) => [T3 + 0.1 + 0.1 * i, 0.018]))); P.campo({});
    SITIOS.forEach(([x, z, k], i) => { const Ti = T3 + 0.08 + 0.1 * i, u = rebote(tramo(s, Ti, Ti + 0.16)), y = P.altura(x, z); if (s < Ti - 0.02) return; P.hoyo(i + 1, { x, y: y - 0.02, z, esc: k * Math.min(1, tramo(s, Ti - 0.02, Ti + 0.08)) }); P.lata(i + 1, { x, y: y - 0.6 * k * (1 - u) - 0.04, z, esc: k, aplasta: 1 + 0.2 * Math.sin((s - Ti) * 26) * imp(s, Ti, 7), abre: 1.2, ojoG: 1.2, pup: 0.55, mx: 0.8 * Math.sin(s * 9 + i * 2), cejaA: 1, cejaT: -0.4, bw: 0.034, bu: 0.02, bd: 0.03, tapa: 0.12 * imp(s, Ti + 0.1, 5) }); P.tierra(s, Ti - 0.02, Ti + 0.05, { P: [x, y, z + 0.1], V: [0, 2.4, 0.5], aV: [1.0, 0.8, 0.6], n: 190, sem: i, esc: 1.5, suelo: y - 0.1 }); });
    // el perro, a lo suyo: arranca el palo del suelo
    const tr = Math.sin((s - T3) * 24), sal = tramo(s, T4 - 0.2, T4 - 0.08); P.perro(J(P.CUATRO, { x: -0.22, z: 1.15, ry: 1.25, esc: 0.8, inc: 1.5, cu: [0, 0.47, -0.04 - 0.05 * tr], cab: [0.3 - 0.35 * sal, 0, 0], prieto: sal > 0.5 ? 0 : 1, feliz: sal > 0.5 ? 1 : 0, bw: 0.3, bu: 0.03, bd: 0.05, bt: 0.9, bb: 0.7, cejaT: 0.5, meneo: 0.4 * tr, ore: 0.5 + 0.3 * tr })); P.palo(0, { x: 0.38, y: 0.3 + 0.24 * sal, z: 1.27, rz: PI / 2 + 0.16 + 0.1 * tr - 1.2 * sal, ry: 0.3, esc: 0.7 });
  } else {
    const a = s - T4, tie = tramo(s, T4 + 0.02, TG), g = s - TG, on = g > 0, U = [[-0.05, 0.5, 1.05]].concat(SITIOS.map(([x, z, k]) => [x, z, k]));
    camara(W, via(s, [[T4, [0.12, 0.98, 4.3], [0, 0.98, -1]], [TG - 0.03, [0.02, 0.98, 3.85], [0, 0.98, -1], 'r'], [TG + 0.12, [0, 1.12, 4.75], [0, 1.2, -1], 'g'], [D, [-0.06, 1.16, 5.05], [0, 1.22, -1], 'r']]), sacude(s, [[TG, 0.1], [TG + 0.12, 0.06]])); P.campo({});
    U.forEach(([x, z, k], i) => { const y = i ? P.altura(x, z) : 0, w = Math.sin(s * 60 + i * 2) * tie; if (!i && a < 0) return; P.hoyo(i, { x, y: y - 0.02, z, esc: k }); P.lata(i, on ? { x, y: y - 0.04, z, esc: k, tapa: 0.3 + 7 * g, tapaY: 5 * g - 2 * g * g, tapaG: 8 * g * (i % 2 ? 1 : -1), aplasta: 1 + 0.16 * Math.sin(g * 22 + i) * Math.exp(-g * 3), feliz: 1, bw: 0.06, bd: 0.05, bt: 0.4, bl: 0.4, bc: 0.02, cejaA: 0.8 } : { x: x + 0.012 * w, y: y - 0.04, z, esc: k * (1 + 0.05 * tie), rz: 0.05 * w, tapa: 0.02 + 0.13 * tie * (0.6 + 0.4 * Math.sin(s * 47 + i)), prieto: tie > 0.55 ? 1 : 0, abre: 1.2, pup: 0.5, bw: 0.05, bu: 0.012, bd: 0.014, bt: 0.8, bb: 0.7, bo: 0.004, cejaT: -0.6 }); if (!on) X.halo({ x, y: y + 0.42 * k, z: z + 0.1, esc: 0.9 * k, op: 0.6 * tie, color: 0xffd25a }); else P.geiser(s, TG, TG + 1.2, { P: [x, y + 0.4 * k, z], v: i ? 2.9 + 0.2 * k : 2.5, vz: -0.35, n: 26, esc: i ? 0.42 * k : 0.5, sem: i, ab: 0.55, dura: 1.15, suelo: y }); });
    const sal = on ? Math.abs(Math.sin(g * 7.5)) : 0; if (on) { P.gente('el', J(GE.risa, GE.arriba(s * 20), { x: -0.6, z: -0.35, y: 0.26 * sal, ti: [0.13, 0.1 * sal, -0.12 * sal, 0.6 * sal], td: [-0.13, 0.1 * sal, -0.12 * sal, 0.6 * sal] })); P.gente('ella', J(GE.risa, GE.arriba(s * 20 + 2), { x: 0.64, z: -0.3, y: 0.26 * Math.abs(Math.sin(g * 7.5 + 1.2)) })); } else { P.gente('el', J(GE.pasmo, { x: -0.6, z: -0.35, incl: 0.4, cab: [0.25, 0.2, 0], my: -0.6, mx: 0.3, bw: 0.15, bd: 0.2 })); P.gente('ella', J(GE.pasmo, { x: 0.62, z: -0.3, incl: 0.4, cab: [0.25, -0.2, 0], my: -0.6, mx: -0.3, bw: 0.14, bd: 0.18 })); }
    // y el perro cruza por delante con su palo
    if (on) { const x = lerp(1.5, -0.62, tramo(s, TG + 0.02, D)); P.perro(J(P.CUATRO, P.trote(s * 15, 0.17, 0.12), { x, z: 1.1, esc: 0.8, ry: -1.15, feliz: 1, cab: [-0.12 + 0.05 * Math.sin(s * 30), 0.2, 0], bw: 0.34, bc: 0.18, cejaA: 0.7, ore: 0.55 + 0.35 * Math.sin(s * 15), oreF: s * 15, meneo: Math.sin(s * 22) })); P.enBoca(P.PAL[0], { esc: 0.7, z: 0.02 }); }
  }
  // la cifra: cae con la primera tapa y vuelve con las ocho
  if (s < T1) { if (s > TB) { const u = sale(tramo(s, TB, TB + 0.1)), k = 1 + 0.13 * Math.sin(tramo(s, TB + 0.08, TB + 0.3) * PI) + 0.012 * Math.sin(s * 9); X.cifra('oro', '$10,000,000', { px: 540, py: 592, d: 0.95, alto: 170 * k, max: 985 * Math.min(k, 1.06), rx: -0.14, desde: [0, 0.42, 1.1, 0.02], u }); } } else if (s < TL + 0.02) X.cifra('oro', '$10,000,000', { px: 540, py: 556, d: 2.4, alto: 140 * (1 - tramo(s, TL - 0.1, TL + 0.02)), max: 860, rx: -0.14, ry: 0.06 * Math.sin(s * 5) }); if (s > TG - 0.14) X.cae('oro', '$10,000,000', s, TG + 0.08, { px: 540, py: 600, d: 2.2, alto: 178, max: 1000, rx: -0.14, late: 0.022 * Math.sin(s * 8) });
};

// 1 · 0,00 la foto: la pareja con sus latas y el perro con su palo · «over fourteen hundred coins»: vacían las latas en la nevera y el contador corre; él se escabulle con el palo ·
// «on their own land»: el cartel, y el perro que lo confirma.
const E1 = function (t, s, e, W, X, F, P, G) {
  const K = W.K, M = e.seg[0].marcas, D = e.fin - e.ini - 0.3, TP = M[0] - 0.12, TN = M[1] - 0.04, GE = P.GE; X.sombra(3, 0, 1, 0.3); P.campo({});
  if (s < TP) {
    const a = s, fl = tramo(a, 0, 0.12); camara(W, via(s, [[0, [0, 1.1, 4.0], [0, 1.08, 0]], [TP, [0.05, 1.1, 3.85], [0, 1.08, 0], 'r']]));
    const lat = (i, x, y, z, rz) => P.lata(i, { x, y, z, rz, esc: 0.86, abre: 1.2, ojoG: 1.22, pup: 0.5, mx: 0.5 * Math.sin(s * 3 + i * 2), cejaA: 1, cejaT: -0.6, bw: 0.056, bu: 0.012, bd: 0.02, bt: 0.75, bb: 0.65, bo: 0.004 + 0.002 * Math.sin(s * 40) });
    // toma 1: todos posan · toma 2 (segundo fogonazo): el perro gira la cabeza y el palo se lleva a los dos por delante
    const T2 = 1.62, d2 = s > T2, u2 = rebote(tramo(s, T2, T2 + 0.2)), q2 = d2 ? u2 : 0; P.gente('el', J(d2 ? GE.frito : GE.risa, { x: -0.4 - 0.05 * q2, z: -0.05, ry: 0.12, lado: -0.04 - 0.3 * q2, incl: -0.1 * q2, cab: [-0.25 * q2, 0.05, -0.08 - 0.3 * q2], mi: [0.12, 0.96 + 0.1 * q2, 0.34], md: [-0.3 - 0.12 * q2, 0.92 + 0.5 * q2, 0.32], ci: [1, -0.6, -0.2], cd: [-1, -0.6, -0.2], di: [-0.5, 0.5, 0.4], dd: d2 ? [-0.4, 1, 0.2] : [0.7, 0.3, 0.4], pi: [-1, 0, 0], pd: d2 ? [0, 0, 1] : [1, 0, 0], fi: 0.2, fd: d2 ? 0 : 0.2 }, d2 ? { abre: 0, bw: 0.17, bu: 0.1, bd: 0.18, bl: 0.7 } : { abre: F.parpadea(t, 0.6) }));
    P.gente('ella', J(d2 ? GE.pasmo : GE.risa, { x: 0.42 + 0.05 * q2, z: -0.05, ry: -0.12, lado: 0.04 + 0.2 * q2, incl: -0.12 * q2, cab: [-0.1 * q2, -0.05, 0.08 + 0.14 * q2], mx: -0.7 * q2, mi: [0.32 + 0.1 * q2, 0.9 + 0.5 * q2, 0.32], md: [-0.1, 0.94, 0.34], ci: [1, -0.6, -0.2], cd: [-1, -0.6, -0.2], di: d2 ? [0.4, 1, 0.2] : [-0.7, 0.3, 0.4], dd: [0.5, 0.5, 0.4], pi: d2 ? [0, 0, 1] : [-1, 0, 0], pd: [1, 0, 0], fi: d2 ? 0 : 0.2, fd: 0.2 }, d2 ? null : { abre: F.parpadea(t, 1.3) }));
    lat(0, -0.48 + 0.12 * q2, 0.76 + 0.22 * Math.sin(Math.min(1, Math.max(0, s - T2) * 2.2) * PI), 0.3, 0.1 + 0.5 * q2); lat(1, 0.5 - 0.02 * q2, 0.72 - 0.05 * q2, 0.3, -0.1 - 0.3 * q2); [[-0.98, 0.35, 2], [0.98, 0.3, 3]].forEach(([x, z, i]) => { P.hoyo(i, { x, z, esc: 0.9 }); lat(i, x, -0.02, z, 0); });
    P.perro(J({ x: 0, z: 0.72, esc: 0.8, bw: 0.34, bc: 0.2, feliz: 1, cejaA: 0.7, meneo: Math.sin(s * 20), cab: [-0.1, 0, 0.06 * Math.sin(s * 5)], ore: 0.3 }, d2 ? { feliz: 0, abre: 1.1, mx: 0.9, my: 0.2, cejaA: 1.2, cab: [-0.06, 0.55 * u2, -0.16 * u2], ore: 0.3 + 0.7 * (1 - Math.min(1, u2)) } : null)); P.enBoca(P.PAL[0], { esc: d2 ? 1.0 : 0.8, z: 0.02 }); if (d2) F.chispas(s, T2 + 0.03, [-0.34, 1.3, 0.5], 0.6, 14);
  } else if (s < TN) {
    const a = s - TP, L = TN - TP, sac = Math.sin(a * 26); camara(W, via(s, [[TP, [0.1, 1.22, 4.5], [0, 0.88, 0]], [TN, [-0.06, 1.24, 4.2], [0, 0.88, 0], 'r']]));
    P.nevera({ x: 0, z: 0.35, esc: 0.95, tapa: 1, vuelta: 3.05, oro: 0.25 + 0.75 * tramo(a, 0.1, L) });
    const lat = (i, x, k) => { const y = 1.02 + 0.05 * sac * k, rz = -k * (2.3 + 0.12 * sac); P.lata(i, { x: x + k * 0.02, y, z: 0.42, rz, esc: 0.92, sinTapa: 1, biz: 0.9, abre: 1.1, ojoG: 1.2, pup: 0.6, bw: 0.05, bu: 0.02, bd: 0.05, bl: 0.8, cejaT: -0.5, cejaA: 0.8, mx: 0.4 * sac }); P.geiser(s, TP + 0.05 + 0.04 * i, TN + 0.2, { P: [x + k * 0.33, y - 0.27, 0.46], v: -0.3, ab: 0.12, vz: 0, n: 42, esc: 0.5, sem: i, dura: 0.42, g: 7, suelo: 0.42 }); };
    lat(0, -0.42, 1); lat(1, 0.42, -1);
    const pe = (n, x, k) => P.gente(n, J(GE.risa, { x, z: 0.05, ry: k * 0.25, cab: [0.2, k * 0.2, 0], my: -0.7, mx: k * 0.5, aplasta: 1 + 0.025 * sac, ['m' + (k > 0 ? 'i' : 'd')]: [k * 0.36, 1.12 + 0.05 * sac, 0.42], ['m' + (k > 0 ? 'd' : 'i')]: [-k * 0.12, 1.24 + 0.05 * sac, 0.42], ['d' + (k > 0 ? 'i' : 'd')]: [k * 0.4, 0.5, 0.6], ['d' + (k > 0 ? 'd' : 'i')]: [k * 0.6, 0.4, 0.5], fi: 0.3, fd: 0.3 })); pe('el', -0.8, 1); pe('ella', 0.8, -1);
    // de puntillas, por detrás, con el palo
    const x = lerp(0.95, -0.85, tramo(a, 0, L)), pu = s * 12; P.perro(J(P.CUATRO, P.trote(pu, 0.13, 0.16), { x, z: -4.4, y: P.altura(x, -4.4) - 0.04 + 0.04 * Math.abs(Math.sin(pu)), ry: -1.2, esc: 1.08, mx: -0.6, my: 0.2, abre: 0.75, cab: [-0.1, 0.65, 0], bw: 0.3, bc: 0.2, cejaA: 0.9, ore: 0.25, meneo: 0.3 * Math.sin(s * 9) })); P.enBoca(P.PAL[0], { esc: 0.88, z: 0.02 });
  } else {
    const a = s - TN, al = rebote(tramo(a, 0.16, 0.34)); camara(W, via(s, [[TN, [0.16, 1.0, 4.05], [0.1, 0.92, 0]], [D, [0.08, 0.96, 3.75], [0.1, 0.9, 0], 'r']]), sacude(s, [[TN + 0.05, 0.04]]));
    P.poste('land', { x: 0.44, y: 0.1 - 0.3 * (1 - rebote(tramo(a, 0, 0.16))), z: -0.12, ry: -0.18, rz: 0.03 * Math.sin(a * 40) * imp(a, 0.05, 8), esc: 1.12 });
    P.perro(J(P.CUATRO, { x: -0.02, z: 0.42, ry: -1.12, esc: 0.86, lado: 0.1 * al, cu: [0, 0.5, 0.02], ti: [lerp(0.15, 0.3, al), lerp(0, 0.46, al), lerp(-0.3, -0.42, al), lerp(0, 0.7, al), 0], feliz: al > 0.6 ? 1 : 0, cab: [-0.22 * al, 0.55, 0], bw: 0.32, bc: 0.2, cejaA: 0.9, ore: 0.3, oreF: s * 6, meneo: 0.3 * Math.sin(s * 8) })); P.enBoca(P.PAL[0], { esc: 0.72, z: 0.02 });
    for (let i = 0; i < 3; i++) { const q = (a - 0.42 - i * 0.16) / 0.5; if (q > 0 && q < 1) X.pon(P.nota(i), { x: -0.72 + 0.2 * i + 0.05 * Math.sin(q * 9), y: 1.12 + 0.35 * q, z: 0.6, rz: 0.2 * Math.sin(q * 7), esc: 0.8 * Math.min(1, q * 5) * (1 - tramo(q, 0.75, 1)) }); }
  }
};

// 2 · «Finders keepers? Sure.»: la pareja toma el sol sobre el oro · «But to the IRS»: de debajo sale un brazo de traje con un sello · «income»: INCOME · «Taxable the year you find it»: el perro
// le da la pata… y el guante se lleva el palo.
const E2 = function (t, s, e, W, X, F, P, G) {
  const K = W.K, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, TA = M[1] - 0.05, TH = R[1].ini + 0.02, TS = M[3] - 0.1, TC = M[4] - 0.08, TQ = TC + 0.5, GE = P.GE; X.sombra(3.4, 0, 1, 0.3); P.campo({});
  const PULG = [0, 1, 1, 1];
  const tumba = (n, x, k, o) => { const bot = o.bot || 0; P.gente(n, J(GE.medio, { x, y: P.altO(x, 0.92) + 0.03 + bot, z: 0.92, rx: -1.06 + (o.inc || 0), gafas: 1, ti: [0.13, 0.02, 0.06, -0.4], td: [-0.13, 0.02, 0.06, -0.4], cab: [0.3 + (o.cab || 0), 0, 0], mi: k > 0 ? [0.34, 1.5, -0.08] : [0.42, 1.0, 0.3], md: k > 0 ? [-0.42, 1.0, 0.3] : [-0.34, 1.5, -0.08], ci: [1, 0.3, 0], cd: [-1, 0.3, 0], di: k > 0 ? [-1, 0.2, -0.2] : [0.1, 1, 0.2], dd: k > 0 ? [-0.1, 1, 0.2] : [1, 0.2, -0.2], pi: [-1, 0, 0], pd: [1, 0, 0], fi: k > 0 ? 0.3 : [1, 1, 1, 1], fd: k > 0 ? [1, 1, 1, 1] : 0.3 }, o.p)); };
  if (s < TC) {
    const B = s >= TA, tem = (tramo(s, TA, TH) - tramo(s, TH, TH + 0.2)), bo = s > TS ? 0.42 * Math.max(0, Math.sin(Math.min(PI, (s - TS) * 9))) : 0.03 * tem * Math.abs(Math.sin(s * 40)), su = rebote(tramo(s, M[0] - 0.04, M[0] + 0.16)), pas = s > TH;
    camara(W, B ? via(s, [[TA, [0, 1.28, 4.7], [0, 0.95, 0.2]], [TH, [0, 1.22, 4.5], [0, 0.95, 0.2], 'r'], [TS - 0.12, [0, 1.32, 4.75], [0, 0.97, 0.2]], [TS + 0.02, [0, 1.16, 4.3], [0, 0.9, 0.2], 'l'], [TC, [0, 1.2, 4.5], [0, 0.92, 0.2], 'r']]) : via(s, [[0, [0.5, 1.5, 4.9], [0, 0.95, 0.2]], [TA, [-0.12, 1.36, 4.35], [0, 0.95, 0.2], 'r']]), sacude(s, [[TH, 0.05], [TS, 0.12], [TS + 0.1, 0.06]]).map((v, i) => v + 0.006 * tem * Math.sin(s * (70 + 13 * i))));
    P.monton({ alto: 1 + 0.02 * tem * Math.sin(s * 50) - 0.1 * imp(s, TS, 9) }); P.poste('keep', { x: 0.02, y: 0.74 + 0.4 * bo, z: -0.35, rz: -0.04 + 0.05 * Math.sin(s * 44) * (tem + imp(s, TS, 5)), esc: 1.02 });
    [['el', -0.7, 1], ['ella', 0.7, -1]].forEach(([n, x, k]) => tumba(n, x, k, { bot: bo * (n === 'el' ? 1 : 0.86), inc: pas ? 0.28 : 0, cab: pas ? 0.15 : 0.02 * Math.sin(s * 3), p: pas ? J(GE.pasmo, { gafas: 1, cab: [0.5, 0, 0], my: -0.6, bw: 0.15, bd: 0.2 }) : k > 0 ? { md: [-0.44, lerp(0.8, 1.12, su), lerp(0.2, 0.42, su)], fd: su > 0.4 ? PULG : 0.3 } : { mi: [0.44, lerp(0.8, 1.12, su), lerp(0.2, 0.42, su)], fi: su > 0.4 ? PULG : 0.3 } }));
    // el perro, al pie, con su palo
    if (!B) { P.perro({ x: 0.36, z: 1.62, y: 0.08, ry: -0.45, esc: 0.6, feliz: 1, bw: 0.34, bc: 0.18, cab: [0.05 + 0.05 * Math.sin(s * 14), 0.1, 0.05 * Math.sin(s * 7)], meneo: Math.sin(s * 18), cejaA: 0.6 }); P.enBoca(P.PAL[0], { esc: 0.6, z: 0.02 }); }
    if (B && tem > 0) for (let i = 0; i < 26; i++) { const q = (s * 3.2 + K.rd(i, 1)) % 1, a = 6.28 * K.rd(i, 2), r = 0.2 + 0.5 * K.rd(i, 3); X.moneda(r * Math.cos(a), P.altO(r * Math.cos(a), 1.0) + 0.06 + 0.4 * tem * q * (1 - q) * 4, 1.0 + 0.4 * r * Math.sin(a), s * 9 + i, i, s * 7, 0.5); }
    // el brazo: sale como una mano de película de miedo, busca y estampa
    if (s > TH - 0.02) {
      const sa = rebote(tramo(s, TH, TH + 0.2)), ap = tramo(s, TS - 0.13, TS), vu = tramo(s, TS + 0.12, TS + 0.42), os = 0.14 * Math.sin((s - TH) * 6) * (1 - ap), hx = lerp(0.12 + os, 0.1, ap), hy = lerp(lerp(0.3, 1.62, sa) - 1.02 * ap * ap, 1.5, vu), hz = lerp(1.25, 1.42, ap), sx = hx - 0.1, sy = hy - 0.36, rx = lerp(0.1, 0.62, ap);
      P.manga({ S: [0.42, -0.2, 0.55], H: [hx + 0.2, hy, hz - 0.08], dedos: [-0.6, -0.55, 0.45], palma: [-0.35, -0.8, 0.2], puno: [0.2, 0.55, 0.6, 0.6], sello: [sx, sy, hz + 0.12, rx, 0, 0, 0.86] });
      F.chispas(s, TH, [0.15, 0.9, 1.4], 0.9, 16); P.geiser(s, TH, TH + 0.12, { P: [0.2, 0.7, 1.0], v: 2.4, n: 190, ab: 1.2, vz: 0.5, esc: 0.5, dura: 0.9, sem: 3 });
    }
    if (s >= TS) { P.marca('INCOME', { x: 0, y: 0.44, z: 1.42, rx: -0.42, rz: -0.045, esc: 0.8 * (1 + 0.16 * imp(s, TS, 12)), siempre: true }); P.geiser(s, TS, TS + 0.1, { P: [0, 0.5, 1.2], v: 2.8, n: 330, ab: 1.7, vz: 0.3, esc: 0.5, dura: 0.9, sem: 8 }); X.onda(0, s, TS, 0, 0.35, 1.5, 1.4, 0xff5a4a); }
  } else {
    const a = s - TC, sh = s < TQ ? Math.sin(a * 21) * tramo(a, 0.06, 0.16) : 0, ro = tramo(s, TQ, TQ + 0.12), va = tramo(s, TQ + 0.42, TQ + 0.72), v2 = va * va, coge = s > TQ + 0.1;
    camara(W, via(s, [[TC, [0.1, 1.2, 4.35], [0.02, 1.02, 0.4]], [TQ, [0.02, 1.14, 4.05], [0.02, 1.0, 0.4], 'r'], [D, [-0.04, 1.1, 3.85], [0, 0.98, 0.4], 'r']]), sacude(s, [[TQ + 0.12, 0.05]]));
    P.monton({ z: -0.55 }); P.poste('keep', { x: -0.86, y: 0.5, z: -1.2, rz: 0.3, esc: 0.7 }); P.marca('INCOME', { x: 0.0, y: 1.2, z: 0.1, rx: -0.24, rz: -0.045, esc: 0.98, siempre: true });
    const H = [lerp(lerp(0.4, 0.1, ro), 0.34, tramo(s, TQ + 0.12, TQ + 0.3)) + 0.1 * v2, lerp(lerp(0.34 + 0.09 * sh, 0.62, ro), 0.86, tramo(s, TQ + 0.12, TQ + 0.3)) - 1.25 * v2, 1.36 - 0.2 * v2];
    P.perro(P.gui(s, J(P.POSEP, { x: -0.44, z: 1.05, ry: 0.72, esc: 0.76, pi: [0.24, 0.42 + 0.13 * sh, 0.62, -0.5, 0], bw: 0.34, bc: 0.18, feliz: 1, cejaA: 0.7, cab: [0, -0.2, 0.05 * sh], meneo: Math.sin(s * 20), ore: 0.3 + 0.12 * sh }), [[TQ + 0.08, 0.08, { feliz: 0, abre: 1.25, ojoG: 1.2, pup: 0.5, bw: 0.18, bu: 0.05, bd: 0.2, bc: 0, bl: 0.3, cejaA: 1.4, cejaT: -0.5, ore: 1.5, pi: [0.18, 0, 0.32, 0, 0], mx: 0.5, my: 0.3, meneo: 0 }, 'g'], [TQ + 0.44, 0.24, { cejaT: -0.9, bw: 0.18, bu: 0.01, bd: 0.02, bc: -0.1, ore: 0.12, mx: 0.6, my: -0.7, cab: [0.25, 0.2, 0.05] }]]));
    if (!coge) P.enBoca(P.PAL[0], { esc: 0.66, z: 0.02 }); else P.palo(0, { x: H[0] - 0.2, y: H[1] + 0.03, z: H[2] + 0.1, rz: 0.12 + 0.12 * Math.sin((s - TQ) * 20) * (1 - va), ry: 0.1, esc: 0.7 });
    P.manga({ k: 0.72, S: [1.0, 0.0, 0.7], H, dedos: coge || ro > 0.3 ? [-1, 0.15, 0.3] : [-1, 0.0, 0.2], palma: coge || ro > 0.3 ? [0.1, -0.2, 1] : [0, 1, 0.3], puno: ro > 0.8 ? 1 : 0.35 }); if (coge) F.chispas(s, TQ + 0.1, [H[0], H[1], H[2] + 0.2], 0.5, 12);
  }
};

// 3 · 1957-1964: el piano de $15 sonríe con sus teclas · «about to toss it»: al contenedor en un carro, llorando · «when they found»: estornuda y salen $4,467 en billetes viejos · y el perro, que también
// pasaba por allí, se lleva una pata: es de madera.
const E3 = function (t, s, e, W, X, F, P, G) {
  const K = W.K, V = W.V, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, T1 = M[1] - 0.08, T2 = M[2] - 0.06, TA = M[3] - 0.02, TD = D - 1.72, GE = P.GE; X.sombra(3.2, 0, 1, 0.2);
  if (s < T1) {
    P.salon64({}); const te = M[0] - 0.05, tp = R[0].ini, toca = tramo(s, tp - 0.05, tp + 0.1) * (1 - tramo(s, te - 0.12, te)), et = rebote(tramo(s, te, te + 0.16)), v = s > te;
    camara(W, via(s, [[0, [0.45, 1.4, 5.0], [0, 1.05, 0]], [te, [0.12, 1.26, 4.3], [0, 1.04, 0], 'r'], [T1, [-0.1, 1.2, 3.95], [0, 1.0, 0], 'r']]), sacude(s, [[0.02, 0.05], [te + 0.03, 0.06]]));
    P.piano(P.gui(s, J(P.POSEPI, { aplasta: 1 + 0.07 * Math.sin(s * 24) * imp(s, 0, 5), bc: 0.08 + 0.03 * toca * Math.sin(s * 26), bo: 0.016 * toca, ab: 0.16 * toca * Math.abs(Math.sin(s * 26)), feliz: toca > 0.5 ? 1 : 0, rz: 0.03 * toca * Math.sin(s * 13), abre: F.parpadea(t, 0.4), cejaA: 0.5, cande: 0.12 * toca * Math.sin(s * 26), flor: { x: -0.42 }, eti: v ? { esc: 1.05 * Math.max(0.3, et), rz: -0.09 + 0.2 * (1 - et) } : null }), [[te + 0.06, 0.12, { my: -0.9, cejaA: 1.1, bc: 0.03, abre: 1.1 }, 'g'], [te + 0.5, 0.2, { my: 0, mx: 0.1, bc: 0.09, cejaA: 0.7, cejaT: -0.45 }]]));
    const gx = 0.02 * Math.sin(s * 5); P.gente('el64', J(GE.risa, { x: -0.5, y: 0.14, z: -0.62, ry: 0.12, incl: 0.05, lado: gx, mi: [0.38, 0.98, 0.3], di: [0.7, 0.4, 0.4], pi: [0, 0.6, 1], fi: v ? [0, 1, 1, 1] : 0, mx: 0.25, my: -0.35, abre: F.parpadea(t, 1.1) })); P.gente('ella64', J(GE.risa, { x: 0.52, y: 0.14, z: -0.62, ry: -0.12, lado: -gx, md: [-0.36, 0.96, 0.3], dd: [-0.7, 0.4, 0.4], pd: [0, 0.6, 1], fd: 0, mx: -0.25, my: -0.35, abre: F.parpadea(t, 1.9) }));
    if (toca > 0) for (let i = 0; i < 3; i++) { const q = ((s - tp) * 1.5 + i * 0.33) % 1; X.pon(P.nota(i), { x: -0.45 + 0.45 * i + 0.06 * Math.sin(q * 9), y: 1.42 + 0.5 * q, z: 0.4, rz: 0.25 * Math.sin(q * 7), esc: Math.min(1, q * 5) * (1 - tramo(q, 0.7, 1)) * toca }); } F.chispas(s, te + 0.02, [0, 0.4, 0.5], 0.7, 14);
  } else if (s < T2) {
    P.salon64({ tv: false }); const a = s - T1, x = lerp(-0.95, -0.58, tramo(a, 0, T2 - T1)), ti = Math.sin(a * 20), pas = Math.sin(a * 13);
    camara(W, via(s, [[T1, [-0.1, 1.25, 5.1], [0.12, 0.98, 0]], [T2, [0.12, 1.2, 4.75], [0.16, 0.98, 0], 'r']]), [0, 0.006 * Math.sin(a * 40)]); P.contenedor({ x: 0.92, z: -1.0, ry: -0.2, esc: 0.92, tapa: 0.55 * Math.max(0, Math.sin(a * 11)) }); P.carro({ x, z: 0, rueda: x * 13 });
    P.piano({ x, y: 0.2, rz: 0.012 * ti, bc: -0.075 + 0.008 * ti, bo: 0.007 * ti, cejaT: -0.9, cejaA: 0.6, enf: -0.7, abre: 0.95, mx: 0.75, my: 0.1, brazos: 1, mi: [0.4, 0.42, 0.62], di: [-0.7, 0.6, 0.3], pi: [-0.3, 0, -1], fi: 0.3, md: [-0.4, 0.42, 0.62], dd: [0.7, 0.6, 0.3], pd: [0.3, 0, -1], fd: 0.3, eti: { x: 0.62, y: 1.36, z: 0.32, rz: -0.35 + 0.1 * ti, esc: 0.62 }, flor: { rz: 0.1 * ti } });
    [-1, 1].forEach(k => K.chorro(K.AGU, s, T1 - 0.4, T2, { P: [x + k * 0.33, 1.2, 0.24], V: [k * 0.85, 1.0, 0.3], aV: [0.2, 0.25, 0.15], n: 15, dura: 0.65, esc: 1.5, g: 5, sem: k + 3 }));
    P.gente('el64', J(GE.medio, { x: x - 0.95, z: -0.12, ry: 1.25, incl: 0.34, cab: [-0.25, -0.35, 0], bw: 0.2, bu: 0.02, bd: 0.04, bt: 0.8, bc: 0, cejaT: 0.5, mi: [0.18, 1.02, 0.62], md: [-0.18, 1.02, 0.62], di: [0, 1, 0.3], dd: [0, 1, 0.3], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0, ti: [0.13, 0.08 * Math.max(0, pas), 0.2 * pas, 0], td: [-0.13, 0.08 * Math.max(0, -pas), -0.2 * pas, 0] }));
    P.gente('ella64', J(GE.pena, { x: 0.16, z: -1.05, ry: -0.3, bw: 0.12, mi: [0.4, 1.5 + 0.05 * ti, 0.2], ci: [1, 0, 0], di: [0.3 * ti, 1, 0], pi: [0, 0, 1], fi: 0, mx: -0.6 }));
  } else {
    P.salon64({}); const b = s - TA, on = b > 0, as = tramo(s, T2, TA - 0.05), ti = Math.sin(s * 44) * as, sac = Math.max(0, Math.sin((s - T2) * 15)) * as, tL = TD + 0.62, sin = s > tL, cae = rebote(tramo(s, tL, tL + 0.22));
    camara(W, via(s, [[T2, [0, 1.2, 4.0], [0, 1.02, 0]], [TA - 0.02, [0, 1.16, 3.5], [0, 1.0, 0], 'l'], [TA + 0.12, [0, 1.22, 5.1], [0, 1.1, 0], 'g'], [TD, [0.1, 1.22, 4.8], [0, 1.08, 0], 'r'], [D, [0.02, 1.14, 4.85], [0.02, 1.04, 0], 'r']]), sacude(s, [[TA, 0.12], [TA + 0.1, 0.07], [tL + 0.1, 0.05]]));
    const po = P.gui(s, J(P.POSEPI, on ? { ab: 1, prieto: 1, tap: 1, bc: 0.02, aplasta: 0.86, cejaA: 1.2, cejaT: 0.4, camp: 1 } : { ab: 0.12 + 0.5 * sac, abre: 0.55 - 0.3 * as, my: 0.5, cejaA: 0.6 + 1.0 * as, cejaT: -0.6, bc: 0.0, bo: 0.006 * ti, aplasta: 1 + 0.1 * as }), on ? [[TA + 0.02, 0.16, { aplasta: 1.06 }, 'g'], [TA + 0.3, 0.2, { aplasta: 1, tap: 0.55, ab: 0.35 }], [TA + 0.5, 0.12, { prieto: 0, abre: 1.25, ojoG: 1.15, pup: 0.6, cejaT: -0.2 }, 'g'], [TA + 1.0, 0.25, { ab: 0.1, bc: 0.1, abre: 1, ojoG: 1, pup: 1, cejaA: 0.8 }], [TD + 0.3, 0.15, { mx: 0.6, my: -0.9 }], [tL + 0.05, 0.1, { abre: 1.25, ojoG: 1.2, pup: 0.5, cejaA: 1.4, ab: 0.4, bc: 0 }, 'g']] : []);
    P.piano(J(po, { rz: 0.008 * ti - 0.085 * cae, pata: sin ? 0 : 1, flor: on ? (b < 0.9 ? { x: 0.5 * b, y: 3.0 * b - 3.6 * b * b, rz: -9 * b } : 0) : { rz: 0.06 * ti } }));
    [['el64', -0.95, 1], ['ella64', 0.96, -1]].forEach(([n, x, k], i) => { const u = tramo(s, TA + 0.02, TA + 0.16), f = tramo(s, TA + 0.75, TA + 0.95), sl = f * Math.abs(Math.sin((s - TA) * 8 + i)); P.gente(n, J(f > 0.5 ? J(GE.risa, GE.arriba(s * 16 + i * 2)) : on ? J(GE.pasmo, GE.cara) : GE.medio, { x: x - k * 0.16 * u * (1 - f), z: -0.12 - 0.25 * u * (1 - f), y: 0.16 * sl, ry: k * 0.3 * (1 - 0.5 * f), incl: -0.42 * u * (1 - f), mx: f > 0.5 ? 0 : k * 0.6 })); });
    if (on) { V.vuela(P.VIE, s, TA, { n: 70, raf: 0.42, P: [0, 0.72, 0.42], aP: [0.4, 0.08, 0.05], V: [0, 1.7, 3.0], aV: [3.4, 1.7, 1.2], dura: 2.9, esc: 1.05, suelo: 0, g: 4.4 }); V.vuela(P.VIE, s, TA + 0.02, { n: 60, raf: 0.5, P: [0, 1.4, -0.1], aP: [0.4, 0.05, 0.1], V: [0, 5.2, 0.7], aV: [2.6, 1.5, 0.9], dura: 3.0, esc: 1.0, suelo: 0, g: 4.4, sem: 5 }); X.onda(0, s, TA, 0, 0.8, 0.5, 1.9, 0xfff0c0); }
    // el perro: olisquea la pata de madera y se la lleva
    if (s > TD) { const v = tramo(s, TD, TD + 0.42), h = tramo(s, tL + 0.06, D + 0.05), x = sin ? lerp(0.98, -0.72, h * h * 0.5 + h * 0.5) : lerp(2.2, 1.08, sale(v)), tir = sin ? 0 : 0.03 * Math.sin(s * 50) * tramo(s, TD + 0.44, TD + 0.5); P.perro(J(P.CUATRO, P.trote(s * 17, sin || v < 1 ? 0.16 : 0, 0.1), { x: x + tir, z: 0.82, ry: -1.35, esc: 0.72, cab: [sin ? -0.14 : 0.34, sin ? 0.35 : 0.1, 0], feliz: sin ? 1 : 0, mx: -0.3, my: -0.4, bw: 0.34, bc: 0.18, cejaA: 0.8, ore: 0.45 + 0.3 * Math.sin(s * 17), meneo: Math.sin(s * 24) })); if (sin) P.enBoca(P.PATA, { esc: 0.82, z: 0.03 }); F.chispas(s, tL, [0.58, 0.35, 0.5], 0.6, 12); }
    if (s > TA - 0.1) X.cae('piano', '$4,467', s, TA + 0.09, { px: 540, py: 612, d: 2.0, alto: 232, max: 940, rx: -0.14, late: 0.02 * Math.sin(s * 8) });
  }
};

// 4 · «They paid the tax»: el piano escupe billetes en el guante · «sued to get it back»: al estrado · «lost»: el mazo le cae en las teclas · «Twice»: otro mayor, y el perro se cuelga del mango: es un palo.
const E4 = function (t, s, e, W, X, F, P, G) {
  const K = W.K, V = W.V, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, T1 = M[1] - 0.06, TL = M[2] - 0.03, T2 = TL - 0.24, TW = M[3] - 0.11, T3 = TW - 0.22, GE = P.GE; X.sombra(3.2, 0, 1.2, 0.2);
  if (s < T1) {
    P.salon64({}); const n = 4, t0 = 0.16, pa = (T1 - 0.2 - t0) / n, j = Math.min(n - 1, Math.max(0, Math.floor((s - t0) / pa))), u = tramo(s, t0 + j * pa, t0 + j * pa + pa * 0.75), es = Math.sin(u * PI);
    camara(W, via(s, [[0, [0.24, 1.14, 4.0], [0.06, 0.98, 0]], [T1, [0.12, 1.08, 3.6], [0.04, 0.96, 0], 'r']]), sacude(s, Array.from({ length: n }, (_, i) => [t0 + i * pa + pa * 0.7, 0.02])));
    P.piano({ x: -0.25, rz: -0.07, pata: 0, ab: 0.35 * es, bc: -0.05, aplasta: 1 - 0.05 * es, cejaT: -0.9, cejaA: 0.7, enf: -0.7, abre: 0.85, mx: 0.85, my: -0.35, flor: 0 });
    P.manga({ k: 0.95, S: [1.5, -0.1, 0.9], H: [0.78, 0.5 - 0.03 * es, 0.98], dedos: [-1, 0.12, 0.1], palma: [0, 1, 0.25], puno: 0.12 }); const hay = (i) => s > t0 + i * pa + pa * 0.72; for (let i = 0; i < n; i++) { const w = tramo(s, t0 + i * pa, t0 + i * pa + pa * 0.75); if (w <= 0) continue; const A = [-0.1, 0.7, 0.4], B = [0.4 - 0.02 * i, 0.68 + 0.02 * i, 1.0], q = vuelo(A, B, w, 0.2); V.suelta(P.VIE, { x: q[0], y: q[1], z: q[2], rx: -PI / 2 * w + 0.3 * (1 - w), ry: 0.4 * i * w, rz: 0.12 * (i % 2 ? 1 : -1), esc: 1.15 }); }
    if (hay(n - 1)) F.chispas(s, t0 + n * pa - pa * 0.28, [0.4, 0.8, 1.05], 0.4, 10);
  } else {
    P.juzgado({}); const B2 = s >= T2, B3 = s >= T3, g1 = s - TL, g2 = s - TW, ph = B3 ? g2 : g1, gol = ph > 0, x = -0.05;
    camara(W, B3 ? via(s, [[T3, [0.15, 1.62, 5.6], [0.06, 1.24, 0]], [TW, [0.05, 1.56, 5.1], [0.06, 1.2, 0], 'l'], [D, [-0.02, 1.5, 4.85], [0.06, 1.16, 0], 'r']]) : B2 ? via(s, [[T2, [-0.2, 1.45, 4.3], [0, 1.24, 0]], [TL, [-0.1, 1.42, 4.0], [0, 1.2, 0], 'l'], [T3, [0, 1.42, 4.1], [0, 1.22, 0], 'r']]) : via(s, [[T1, [0.45, 1.62, 5.2], [0, 1.4, 0]], [T2, [0.2, 1.5, 4.55], [0, 1.3, 0], 'r']]), sacude(s, [[TL, 0.12], [TW, 0.2], [TW + 0.1, 0.1]]));
    P.cajaT({ x }); const lim = (v) => Math.max(0, Math.min(1, v)), jur = suave(tramo(s, T1 + 0.05, T1 + 0.28));
    const base = J(P.POSEPI, { x, y: 0.42, z: 0.08, pata: 0, flor: 0, brazos: 1, abre: 1.05, cejaA: 0.8, cejaT: -0.35, bc: 0.05, md: [-0.8, 0.62, 0.48], mi: [lerp(0.95, 0.86, jur), lerp(0.6, 1.5, jur), 0.3], di: [0, 1, 0], pi: [0, 0, 1], fi: 0 });
    if (!B2) P.piano(J(base, { bc: 0.05 + 0.02 * Math.sin(s * 9), ab: 0.14 * Math.abs(Math.sin(s * 15)), mx: 0.2 * Math.sin(s * 4) }));
    else if (!B3) P.piano(P.gui(s, J(base, { my: 0.8, bc: -0.01, bo: 0.006, pup: 0.6, abre: 1.2, cejaA: 1.3 }), [[TL - 0.01, 0.05, { prieto: 1, aplasta: 0.72, tec: 0.02, ab: 0.35, cejaT: 0.4, mi: [1.05, 1.0, 0.4], md: [-1.05, 1.0, 0.4] }, 'g'], [TL, 0.62, { tec: 0.5 }, 'l'], [TL + 0.08, 0.2, { aplasta: 1.06 }], [TL + 0.3, 0.15, { aplasta: 1, prieto: 0, abre: 0.8, biz: 0.9, bc: -0.06 }]]));
    else P.piano(P.gui(s, J(base, { my: 0.9, bc: -0.05, bo: 0.008, pup: 0.45, abre: 1.25, ojoG: 1.2, cejaA: 1.5, cejaT: -0.8, mi: [0.5, 1.5, 0.5], md: [-0.5, 1.5, 0.5], dd: [0, 1, 0], pd: [0, 0, 1], fd: 0 }), [[TW - 0.01, 0.05, { prieto: 1, aplasta: 0.5, tec: 0.02, ab: 0.6, mi: [1.2, 0.8, 0.4], md: [-1.2, 0.8, 0.4] }, 'g'], [TW, 0.65, { tec: 0.62 }, 'l'], [TW + 0.1, 0.3, { aplasta: 0.8 }, 'b']]));
    // los mazos
    const cai = (T, d) => (s < T ? 1 - Math.pow(tramo(s, T - d, T), 2.4) : 0.16 * Math.abs(Math.sin((s - T) * 13)) * Math.exp(-(s - T) * 7));
    if (!B2) P.mazo(0, { x: 0.62, y: 1.8, z: -1.4, a: 0.02, esc: 0.62 }); else if (!B3) { P.mazo(0, { x: x + 1.36, y: 1.5, z: 0.62, a: cai(TL, 0.18), esc: 1.36 }); if (gol) { F.pow(0, s, TL, [x, 1.25, 0.75], 1.0, 0.34); F.chispas(s, TL, [x, 1.2, 0.9], 1.4, 26); F.humo(s, TL, [x, 1.0, 0.8], 0.9, 12); } } else {
      const a = cai(TW, 0.2), k = 1.95, mx = x + k; P.mazo(1, { x: mx, y: 1.46, z: 0.66, a, esc: k }); if (gol) { F.pow(1, s, TW, [x, 1.2, 0.9], 1.3, 0.26); F.chispas(s, TW, [x, 1.2, 1.1], 2.0, 34); F.humo(s, TW, [x, 0.8, 0.9], 0.9, 12); }
      // el perro salta y se cuelga del mango
      const sa = tramo(s, TW + 0.06, TW + 0.3); if (sa > 0) { const q = vuelo([1.5, -0.6, 1.3], [0.6, 0.42, 0.95], sa, 0.4), ba = 0.12 * Math.sin((s - TW) * 14) * sa; P.perro({ x: q[0], y: q[1], z: q[2], ry: -0.5, lado: ba, esc: 0.66, cab: [-0.55, 0, 0], cu: [0, 0.44, 0], inc: 0.05, pi: [0.24, 0.78, 0.2, -1.3, 0], pd: [-0.24, 0.78, 0.2, -1.3, 0], ti: [0.2, -0.12 + 0.08 * Math.sin(s * 26), 0.12, 0.5, 0], td: [-0.2, -0.12 - 0.08 * Math.sin(s * 26), 0.12, 0.5, 0], feliz: 1, bw: 0.36, bu: 0.04, bd: 0.06, bt: 0.7, bc: 0.14, cejaA: 0.9, meneo: Math.sin(s * 30), ore: 0.9 }); }
    }
    if (B2 && !B3 && s > TL - 0.13) X.cae('lost', 'LOST', s, TL + 0.02, { px: 540, py: 600, d: 2.0, alto: 215, max: 820, rx: -0.12, rz: 0.05, mat: X.ROJO3 }); if (B3 && s > TW - 0.13) { X.cae('lost', 'LOST', s, TW + 0.02, { px: 540, py: 560, d: 1.6, alto: 190, max: 820, rx: -0.12, rz: 0.04, mat: X.ROJO3 }); X.cae('again', 'AGAIN', s, TW + 0.12, { px: 540, py: 760, d: 1.6, alto: 190, max: 900, rx: -0.12, rz: -0.03, mat: X.ROJO3 }); }
  }
};

// 5 · el abrigo, muy digno: del bolsillo le asoma un veinte · «Technically»: del otro, un inspector diminuto; se le cae el monóculo · «counts too»: INCOME también · el abrigo se desploma: el perro se lleva la percha.
const E5 = function (t, s, e, W, X, F, P, G) {
  const K = W.K, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, TV = M[0] - 0.12, TI = M[1] - 0.1, TS = R[2].ini - 0.08, TC = Math.max(TS + 0.26, D - 0.66), Y0 = 0.32; X.sombra(3, 0, 1.2, 0.2); P.tienda({});
  const mir = s > TV + 0.2, ca = s - TC, cae = ca > 0 ? Math.min(1.62, 15 * ca * ca) : 0;
  camara(W, via(s, [[0, [0.35, 1.5, 4.7], [0, 1.24, 0]], [TV, [0.16, 1.42, 4.15], [0, 1.2, 0], 'r'], [TI - 0.12, [-0.04, 1.34, 3.7], [0, 1.16, 0], 'r'], [TI + 0.06, [0.06, 1.3, 3.5], [0.02, 1.13, 0], 'g'], [TC, [-0.04, 1.26, 3.4], [0, 1.12, 0], 'r'], [TC + 0.2, [0, 1.36, 3.7], [0, 1.16, 0], 'g'], [D, [0, 1.36, 3.5], [0, 1.18, 0], 'r']]), sacude(s, [[TI, 0.04], [TS, 0.06], [TC + 0.34, 0.06]]));
  const mu = Math.max(0, s - TI - 0.12), sus = s > TI;
  P.abrigo(P.gui(s, { x: 0, y: Y0 - cae, lado: 0.03 * Math.sin(s * 2.2), aplasta: 1 - 0.35 * tramo(ca, 0.28, 0.4), abre: 0.55, my: 0.2, mx: 0.3, cejaA: 0.6, cejaI: 0.7, bw: 0.1, bc: -0.018, mono: sus && mu > 0 ? (mu < 0.7 ? { y: -3.4 * mu * mu, x: 0.12 * mu, z: 0.3 * mu, rz: -5 * mu } : 0) : 1, manga: 0.0 }, [[TV + 0.16, 0.12, { mx: -0.75, my: -0.85, abre: 0.85 }, 'g'], [TV + 0.7, 0.14, { mx: 0, my: 0.1, abre: 0.7, bc: 0.02, cejaA: 0.9 }], [TV + 1.0, 0.12, { mx: 0.7, my: 0.5, abre: 0.6 }], [TI + 0.06, 0.08, { abre: 1.25, mx: 0.7, my: -0.85, cejaA: 1.4, cejaI: 0, cejaT: -0.5, bw: 0.07, bu: 0.03, bd: 0.05, bc: 0 }, 'g'], [TS + 0.04, 0.1, { mx: -0.7, my: -0.85, bw: 0.1, bu: 0.012, bd: 0.02, bt: 0.9, bb: 0.7 }], [TC, 0.08, { abre: 1.3, my: -1, mx: 0, bu: 0.05, bd: 0.1, bt: 0, bb: 0 }, 'g']]));
  // el veinte
  const sal = rebote(tramo(s, TV, TV + 0.18)), des = tramo(s, TS + 0.22, TS + 0.5); P.veinte(P.gui(s, J(P.POSEPI, { sale: sal * (1 - 0.92 * des), vz: 0.08 * Math.sin(s * 8) * (sus ? 0 : 1), bw: 0.075, bd: 0.045, bc: 0.022, bt: 0.45, bl: 0.4, cejaA: 0.8, guina: 0, feliz: 0 }), [[TV + 0.42, 0.08, { guina: 1 }], [TV + 0.78, 0.08, { guina: 0 }], [TI + 0.1, 0.07, { abre: 1.3, ojoG: 1.25, pup: 0.45, bw: 0.04, bu: 0.02, bd: 0.035, bc: 0, bt: 0, mx: 0.9, cejaA: 1.4, cejaT: -0.6 }, 'g'], [TS, 0.05, { prieto: 1, bw: 0.06, bu: 0.012, bd: 0.02, bt: 0.9, bb: 0.7 }, 'g']])); if (s < TC) F.chispas(s, TV + 0.02, P.bolsillo(0, 0, 0.3, 0.1), 0.35, 10);
  // el inspector diminuto
  const si = rebote(tramo(s, TI, TI + 0.18)); if (si > 0 && s < TC + 0.3) { const b = P.bolsillo(1, 0.0, 0.0, 0.02); F.conLupa({ x: b[0], y: b[1] - 0.44 + 0.31 * si, z: b[2] - 0.035, esc: 0.31, ry: -0.35, mx: -0.7, enf: 0.6, cejaT: 0.7, cejaA: 0.2, lado: 0.04 * Math.sin(s * 9), md: [-0.42, 0.98, 0.3], dd: [-1, 0.25, 0.3], pd: [0, 0, 1], fd: 0.8 }, {}, { esc: 1.15 }); F.chispas(s, TI + 0.02, [b[0], b[1] + 0.3, b[2] + 0.1], 0.35, 10); }
  if (s > TS - 0.12 && s < TC + 0.3) { const b = P.bolsillo(0, 0, 0.2, 0.1), u = tramo(s, TS - 0.12, TS); P.marca('INCOME', { x: b[0], y: b[1] - 0.45 * des * 0, z: b[2] + 0.06, ry: -0.3, rz: 0.16, esc: s < TS ? 0.3 + 1.0 * (1 - u) : 0.3 * (1 + 0.25 * imp(s, TS, 14)), op: s < TS ? u : 1, siempre: true }); F.chispas(s, TS, [b[0], b[1], b[2] + 0.12], 0.5, 14); }
  // detrás estaba él, con la percha
  if (ca > 0.02) { const u = rebote(tramo(ca, 0.1, 0.3)); P.perro({ x: 0, y: 0.32, z: -0.62, esc: 1.12, cu: [0, 0.5, 0], inc: 0.02, feliz: 1, bw: 0.36, bc: 0.2, cejaA: 0.8, cab: [0.02, 0, 0.07 * Math.sin(s * 14)], ore: 0.3 + 0.5 * (1 - u), meneo: Math.sin(s * 26), pi: [0.22, 0.42, 0.28, -0.4, 0], pd: [-0.22, 0.42, 0.28, -0.4, 0] }); P.enBoca(P.PERC, { esc: 1.0, z: 0.03, rx: 1.35 }); F.chispas(s, TC + 0.16, [0, 1.4, 0.0], 0.8, 14); } else X.pon(P.PERC, { x: 0.02 * Math.sin(s * 2.2), y: 1.47 + Y0, z: 0 });
  if (ca > 0) F.humo(s, TC + 0.3, [0, 0.1, 0.2], 0.7, 9);
};

// 6 · la montaña del perro: palos, la pata del piano, el mazo y la percha, con el mismo cartel FINDERS KEEPERS · le lanzan SU palo y lo caza · escarba para enterrarlo… ¡clonc! · el fotograma 0.
const E6 = function (t, s, e, W, X, F, P, G) {
  const K = W.K, M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini, TP = M[0] + 0.02, T1 = e.seg[0].ini + e.seg[0].dur + 0.02, TK = T1 + 0.8, T2 = TK + 0.4, GE = P.GE; X.sombra(3.2, 0, 1, 0.3);
  if (s < T1) {
    P.campo({}); const caz = s > TP, u = tramo(s, TP - 0.46, TP); camara(W, via(s, [[0, [0.45, 1.5, 4.9], [0.05, 1.0, 0]], [TP, [0.12, 1.36, 4.45], [0.03, 1.0, 0], 'r'], [T1, [-0.06, 1.3, 4.1], [0.02, 1.0, 0], 'r']]), sacude(s, [[TP, 0.05]]));
    P.lenera({ z: -0.1 }); P.poste('keep', { x: 0.68, y: 0.6, z: -0.5, rz: -0.07, esc: 0.86 }); P.mazo(1, { x: 1.18, y: 0.66, z: 0.62, a: 0, esc: 0.62, ry: 0.4 }); X.pon(P.PATA, { x: -0.86, y: 0.55, z: 0.72, rz: 0.42, ry: 0.35, esc: 0.9 }); X.pon(P.PERC, { x: 0.42, y: 0.44, z: 1.0, rx: -0.75, rz: -0.25, esc: 0.86 });
    P.perro(P.gui(s, J(P.POSEP, { x: -0.18, y: 0.66, z: 0.5, inc: -0.72, cu: [0, 0.3, 0], esc: 0.98, gafas: 1, bw: 0.38, bc: 0.2, bd: 0.12, bl: 0.5, len: 0.6, lenF: Math.sin(s * 14), cab: [-0.08, 0.05 * Math.sin(s * 5), 0.07 * Math.sin(s * 7)], cejaA: 0.6, ti: [0.24, 0.12 + 0.04 * Math.sin(s * 12), 0.5, -1, 0], td: [-0.24, 0.12 - 0.04 * Math.sin(s * 12), 0.5, -1, 0], pi: [0.36, 0.5, -0.1, -0.5, 0], pd: [-0.36, 0.5, -0.1, -0.5, 0], meneo: Math.sin(s * 20), ore: 0.3, oreF: s * 8 }), [[TP - 0.34, 0.22, { cab: [-0.4, 0.3, 0], bd: 0.3, len: 0 }], [TP, 0.08, { cab: [0.02, 0, 0], bd: 0, bw: 0.36, gafY: 0.0, ore: 1.3 }, 'g'], [TP + 0.12, 0.2, { ore: 0.45 }]]));
    if (caz) { P.enBoca(P.PAL[0], { esc: 0.78, z: 0.02 }); F.corazones(s, TP + 0.02, T1 + 0.2, [-0.18, 1.72, 0.6], 0.85, 14); F.chispas(s, TP, [-0.18, 1.35, 1.0], 0.7, 16); } else if (u > 0) { const q = vuelo([-1.0, 1.6, -0.6], [-0.18, 1.32, 0.98], u, 0.8); P.palo(0, { x: q[0], y: q[1], z: q[2], rz: 9 * (1 - u), esc: 0.78 }); }
    P.gente('el', J(caz ? GE.risa : GE.medio, { x: -0.92, y: 0.16, z: -0.95, ry: 0.3, md: [-0.42, caz ? 1.5 : lerp(1.6, 1.0, u), 0.3], dd: [-0.2, 1, 0.2], pd: [0, 0, 1], fd: 0 }));
  } else if (s < T2) {
    P.campo({}); const a = s - T1, cl = s - TK, para = cl > 0, f = a * 34, c1 = Math.sin(f), c2 = -Math.sin(f), hun = 0.12 * tramo(a, 0, TK - T1); camara(W, via(s, [[T1, [0.7, 0.95, 3.7], [0.05, 0.6, 0.5]], [TK, [0.4, 0.8, 3.2], [0.05, 0.52, 0.5], 'r'], [T2, [0.3, 0.76, 2.95], [0.05, 0.5, 0.5], 'g']]), sacude(s, [[TK, 0.09]]).map(v => v + (para ? 0 : 0.008 * Math.sin(s * 70))));
    P.hoyo(0, { x: 0.05, y: -0.03, z: 0.95, esc: 0.8 + 0.3 * tramo(a, 0, 0.6) }); P.palo(0, { x: -0.72, y: 0.06, z: 1.0, ry: 0.5, rz: 0.03, esc: 0.78 });
    const cav = (q, k) => (para ? [k * 0.13, 0.06, 0.52, 0.3, 0] : [k * 0.14, 0.12 + 0.2 * Math.max(0, q), 0.5 + 0.17 * Math.cos(f + (k > 0 ? 0 : PI)), 0.8 * q, 0]); P.perro(P.gui(s, J(P.POSEP, P.CUATRO, { x: 0.02, y: -hun, z: 0.3, ry: 0.32, esc: 0.98, inc: 1.72, cu: [0, 0.5 + (para ? 0 : 0.02 * c1), -0.05], cab: [0.55, 0, para ? 0 : 0.06 * c1], cue: [0, -0.1, 0.04], pi: cav(c1, 1), pd: cav(c2, -1), prieto: 0, enf: 0.5, abre: 0.9, my: -0.6, bw: 0.32, bc: 0.16, len: 0.55, lenF: c1, cejaT: 0.5, ore: 0.5 + 0.45 * Math.abs(c1), oreF: f, meneo: Math.sin(a * 26), cola: 1 }), [[TK, 0.06, { abre: 1.3, ojoG: 1.2, pup: 0.5, enf: 0, cejaT: -0.3, cejaA: 1.4, ore: 2.2, bw: 0.14, bc: 0, len: 0, meneo: 0, cab: [0.4, 0, 0] }, 'g']]));
    [-1, 1].forEach(k => P.tierra(s, T1 - 0.3, TK, { P: [0.04 + 0.2 * k, 0.1, 0.35], V: [1.5 * k, 3.6, -0.9], aV: [0.9, 1.0, 0.7], n: 62, dura: 1.0, esc: 1.5, sem: k + 2 })); P.tierra(s, T1 - 0.3, TK, { P: [0.04, 0.06, 1.1], V: [0, 1.3, 0.5], aV: [1.1, 0.5, 0.4], n: 30, dura: 0.5, esc: 0.8, sem: 6 }); F.chispas(s, TK, [0.05, 0.22, 1.25], 1.0, 20); if (s > TK - 0.13) X.cae('clonk', 'CLONK!', s, TK + 0.01, { px: 540, py: 640, d: 1.7, alto: 190, max: 900, rx: -0.1, rz: 0.06 });
  } else {
    const a = s - T2, q = s - D, ab = rebote(tramo(a, 0.1, 0.24)), ll = suave(tramo(a, 0, 0.42)), C = [mezcla([0, 0.5, 2.7], CAM0[0], ll), mezcla([0, 0.42, 0.9], CAM0[1], ll)]; camara(W, C);
    arranque(q, P, { lata: a < 0.7 ? J(P.gui(a, PILLA, [[0, 0.001, { abre: 0, bw: 0.05, bu: 0, bd: 0, bt: 0, bb: 0, cejaA: 0, y: -0.02 }], [0.1, 0.1, { abre: PILLA.abre, ojoG: PILLA.ojoG, pup: PILLA.pup, my: PILLA.my, cejaA: PILLA.cejaA, bw: PILLA.bw, bu: PILLA.bu, bd: PILLA.bd, bt: PILLA.bt, bb: PILLA.bb, y: PILLA.y }, 'g']]), { rz: ond(q, 63, 0.012) * ab, x: ond(q, 71, 0.004) * ab, tapa: (0.04 + 0.05 * Math.abs(Math.sin(q * 34))) * ab }) : null, perro: a < 0.5 ? { cab: [lerp(0.28, 0.42 + 0.03 * Math.max(0, Math.sin(q * 21)), ll), 0, ond(q, 10.5, 0.02)] } : null });
  }
};

// ——— efectos de sonido ———
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, D: e.fin - e.ini - 0.3, M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res), v: e.seg[0].ini + e.seg[0].dur })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { const { M } = a[0], TB = 0.34, T3 = M[1] - 0.02, T4 = M[2] - 0.03, TG = M[3] + 0.02; pon(0, 0, 'gol-olfateo', 0.26, TB); pon(0, TB - 0.01, 'gol-geiser', 0.36); pon(0, 1.02, 'gol-cae1', 0.24); pon(0, 1.2, 'gol-cae2', 0.24); pon(0, 1.42, 'gol-clava', 0.44); pon(0, 1.47, 'pop', 0.3); pon(0, 2.13, 'pat-lata', 0.3); pon(0, 2.46, 'ott-glup', 0.12); pon(0, T3 + 0.06, 'gol-pops', 0.18); pon(0, T4 + 0.02, 'gol-tiembla', 0.2, TG); pon(0, TG - 0.05, 'gol-geiser8', 0.36); pon(0, TG + 0.2, 'gol-trote', 0.2); }
  { const { M } = a[1], TP = M[0] - 0.12, TN = M[1] - 0.04; pon(1, 0.0, 'paq-foto', 0.6); pon(1, 0.55, 'abu-sello', 0.3); pon(1, 1.6, 'paq-foto', 0.5); pon(1, 1.66, 'gas-pega', 0.4); pon(1, TP - 0.2, 'dec-aire', 0.24); pon(1, TP + 0.06, 'dec-monedas-muchas', 0.19, TN); pon(1, TN - 0.36, 'ding', 0.2); pon(1, TN + 0.04, 'cena-madera', 0.28); pon(1, TN + 0.34, 'caj-silbido', 0.1); }
  { const { M, R } = a[2], TA = M[1] - 0.05, TH = R[1].ini + 0.02, TS = M[3] - 0.1, TQ = M[4] + 0.42; pon(2, 0.02, 'dec-monedas', 0.22); pon(2, M[0] - 0.05, 'abu-plin', 0.26); pon(2, TA - 0.1, 'gol-bajo', 0.42); pon(2, TH - 0.02, 'gol-brazo', 0.42); pon(2, TS - 0.02, 'ayu-sellazo', 0.56); pon(2, TS + 0.05, 'dec-monedas', 0.2); pon(2, M[4] + 0.0, 'gas-palmaditas', 0.24, TQ); pon(2, TQ + 0.02, 'gol-quita', 0.2); pon(2, TQ + 0.7, 'gol-gime', 0.2); }
  { const { M, R, D } = a[3], te = M[0] - 0.05, T1 = M[1] - 0.08, T2 = M[2] - 0.06, TA = M[3] - 0.02, TD = D - 1.72; pon(3, R[0].ini - 0.02, 'gol-tecla', 0.11); pon(3, te - 0.02, 'gas-pega', 0.3); pon(3, T1, 'gol-carro', 0.2, T2); pon(3, T1 + 0.2, 'ino-llora', 0.12, T2); pon(3, TA - 0.44, 'gol-achis', 0.38); pon(3, TA + 0.16, 'abu-papeles', 0.18, TD + 0.5); pon(3, TD + 0.02, 'gol-olfateo', 0.14); pon(3, TD + 0.46, 'gol-pata', 0.34); pon(3, TD + 0.74, 'gol-tecla2', 0.12); pon(3, TD + 0.8, 'gol-trote', 0.2); }
  { const { M } = a[4], T1 = M[1] - 0.06, TL = M[2] - 0.03, TW = M[3] - 0.11, pa = (T1 - 0.36) / 4; [0, 1, 2, 3].forEach(i => pon(4, 0.16 + pa * i + pa * 0.66, 'paq-papel', 0.22)); pon(4, T1 - 0.02, 'cena-madera', 0.18); pon(4, TL - 0.02, 'gol-plonc', 0.5); pon(4, TW - 0.02, 'gol-plonc2', 0.62); pon(4, TW + 0.4, 'gol-guau', 0.2); }
  { const { M, R, D } = a[5], TV = M[0] - 0.12, TI = M[1] - 0.1, TS = R[2].ini - 0.08, TC = Math.max(TS + 0.26, D - 0.66); pon(5, TV - 0.02, 'pop', 0.34); pon(5, TV + 0.42, 'abu-guino', 0.2); pon(5, TI - 0.03, 'pat-lupa', 0.15); pon(5, TI + 0.32, 'nin-monoculo', 0.13); pon(5, TS - 0.02, 'abu-sello', 0.36); pon(5, TC, 'jer-ropa', 0.28, TC + 0.4); pon(5, TC + 0.3, 'gol-guau', 0.28); }
  { const { M, v, D } = a[6], TP = M[0] + 0.02, T1 = v + 0.02, TK = T1 + 0.8, T2 = TK + 0.4; pon(6, 0.05, 'gol-jadeo', 0.15, TP - 0.4); pon(6, TP - 0.4, 'dec-aire', 0.16); pon(6, TP - 0.02, 'gas-pega', 0.24); pon(6, v - 0.1, 'abu-arpa', 0.2, T1 + 0.3); pon(6, T1 - 0.02, 'gol-escarba', 0.56, TK); pon(6, TK - 0.01, 'pat-clonc', 0.8); pon(6, T2 + 0.1, 'abu-plin', 0.34); pon(6, D - 0.86, 'gol-olfateo', 0.44); }
  return g;
};

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar(); W.F.empieza(); W.V.empieza(); W.G.empieza(); W.DOG.empieza(t); [E0, E1, E2, E3, E4, E5, E6][k](t, s, e, W, X, W.F, W.DOG, W.G, W.V); W.DOG.acaba(); W.G.acaba(); W.V.acaba(); W.F.acaba(); X.cierra();
};

const pildoras = { 'en-gold-dog': pildora3d({ slug: 'en-gold-dog', cuenta: 'en', voz: VOZ_ELEVEN,
  T: { en: { titulo: 'They found $10 million walking the dog', guion: GUION } },
  fijo: () => '<div class="hud i fmt">TRUE STORY</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
  cssExtra: CSS, scriptExtra: 'const SIN_TABLERO = 1, PI3 = Math.PI;\n' + PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + VIV.SCRIPT + '\n' + GEM.SCRIPT + '\n' + CAR.SCRIPT + '\n' + PER.SCRIPT + '\n' + COMUN + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5], ['E6', E6]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
  escenas: ESCENAS, tres: TRES, golpes, cola: 2.3, corte2d: 'seco', texto: { en: TEXTO } }) };
module.exports = { pildoras, GUION, PALABRAS };
