// Formato extenso (≈37 s) · @finanziapp (EE. UU.), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js + _vivos3d.js + _gemelos3d.js + _cara3d.js + _reposapies3d.js). Sale el viernes 8-ene-2027, 11:00 de Nueva York.
// en-grandpas-footstool · «A guy buys a used couch. The footstool feels way too hard. Inside? Forty-three thousand dollars.» HISTORIA REAL. Guion, fuentes, cuentas y portada: guiones/2027-01-en-grandpas-footstool.md.
// Voz: VOZ_ELEVEN (Jon), sin tocar sus ajustes; tomas grabadas el 25-dic-2026. El reposapiés que lo prometió («I PROMISED.»), el tejado resfriado, el abuelo (solo las manos), la nieta de sus mismas cejas y los fajos con notitas: _reposapies3d.js.
//
// Fuentes (leídas el 25-dic-2026):
// - Associated Press, 17-1-2020: «someone stashes $43,170 inside and apparently forgets about it» · «his daughter-in-law unzipped the cushion and shouted» · el abuelo, «who died in July», «was a frugal man who always paid in cash» · «The newly discovered money was separated with paper clips and topped with handwritten notes.»
// - NBC News, 17-1-2020: «he even contacted a lawyer who told him that he had the legal right to hold onto it» · «The foot cushion always seemed kind of hard».
// - CNN/WNEM, 17-1-2020: «give back every penny found in the cushion» · «he needs a new roof badly». CBS Detroit, 23-1-2020: «The family offered to fix his roof, but thanks to [the charity] it's already in the works.»
// - Dinero perdido, hay que avisar: Michigan (MCL 434.22), Florida (s. 705.102), Nueva York (Personal Property Law § 252), California (Civil Code § 2080.1).
// - Ni nombres, ni la ONG, ni el pueblo. Devolverlo no era obligatorio en este caso. La familia SE OFRECIÓ a arreglar el tejado; la ONG ya lo tenía en marcha.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), VIV = require('./_vivos3d'), GEM = require('./_gemelos3d'), CAR = require('./_cara3d'), PIE = require('./_reposapies3d');

// ——— cuentas ———
cuadra('«forty-three thousand»: $43,170', Math.floor(43170 / 1000), 43);
cuadra('viernes 8/1/2027', new Date(Date.UTC(2027, 0, 8)).getUTCDay(), 5);

const TEXTO = `He put his feet up. It felt like a rock. Inside the footstool: $43,170 in cash. 🛋️

True story, Michigan. A guy bought a used couch, a footstool and a few other things at a charity store. The footstool was weirdly hard. His daughter-in-law unzipped the cushion, and there it was: stacks of bills held with paper clips, with handwritten notes on top.

A lawyer told him he could keep it. He really needed a new roof. He gave back every dollar anyway.

The couch had belonged to somebody's grandpa, a frugal man who always paid in cash. He had passed away the summer before, and nobody in the family knew the money was there. They offered to fix the roof. The charity was already working on it.

"Now I know, and it makes me feel good," he said.

Cleaning out a house this month? Before you donate anything, check:
• Cushions with zippers
• Under and behind drawers
• Inside books
• Coat pockets and purses
• The backs of picture frames

And if you find cash? The lawyer's answer was about something he had bought. Money you find on the street is different: California, Florida, Michigan and New York, among others, say you have to report it. Check your state. If you do end up keeping found money, the IRS counts it as income.

Who's cleaning out a house right now? Send them this 👇
What's the strangest thing you've found in old furniture?

General information, not legal advice. Educational only, not financial advice.

Sources: AP, NBC News and CNN/WNEM (Jan. 17, 2020); CBS Detroit (Jan. 23, 2020); MCL 434.22; Fla. Stat. 705.102; NY Personal Property Law 252; Cal. Civil Code 2080.1; IRS Pub. 525. Checked Dec 25, 2026.

#truestory #grandpa #declutter #money`;
cuadra('texto: ≤ 1.900 caracteres', [...TEXTO].length <= 1900, true);

const GUION = [
  [0, 'A guy buys a *used couch*. §The footstool feels §*way too hard*. §Inside? §*{{$43,000|Forty-three thousand dollars}}*.'],
  [1, 'A lawyer tells him §he can *keep it*. §And he needs §a *new roof*. §*Bad*.'],
  [2, 'He gives back §*every dollar*.'],
  [3, 'It was somebody’s *grandpa’s*. §He’d passed away, §and the family *donated his couch*. §They had *no idea*.'],
  [4, 'They offered to §*fix the guy’s roof*. §The charity was §*already on it*.'],
  [5, 'So before you *donate* Grandpa’s furniture, §*unzip the cushions*. §And if you ever find *lost cash*, §don’t *sit on it*. §In a lot of states, §you have to *report it*.'],
  [6, 'Send this to whoever’s §*cleaning out* a house.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 80 y 120 palabras', PALABRAS >= 80 && PALABRAS <= 120, true);

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .rt { position: absolute; left: 50%; top: 1500px; padding: 11px 34px 16px; border-radius: 22px; background: rgba(9,14,27,.94); border: 4px solid #4fd89a; color: #fff; font-size: 66px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; box-shadow: 0 12px 44px rgba(0,0,0,.45); }
  .rt i { font-style: normal; color: #6fe6ae; }
  .nota { position: absolute; left: 50%; white-space: nowrap; top: 1610px; font: 600 29px/1.34 ${MONO}; color: #e2e8f4; background: rgba(7,11,22,.88); border-radius: 10px; padding: 7px 14px; opacity: 0; }
  .boc { position: absolute; left: 50%; top: 500px; background: #fff; border: 9px solid #141b2c; border-radius: 46px; padding: 8px 34px 16px; color: #141b2c; font-size: 78px; line-height: 1.04; font-weight: 900; letter-spacing: -.025em; white-space: nowrap; text-align: center; opacity: 0; box-shadow: 0 10px 34px rgba(0,0,0,.35); --x: 50%; }
  .boc::after { content: ''; position: absolute; left: var(--x); bottom: -30px; width: 42px; height: 42px; background: inherit; border-right: 9px solid #141b2c; border-bottom: 9px solid #141b2c; transform: translateX(-50%) skewX(12deg) rotate(45deg); border-radius: 0 0 10px 0; }
  .tab { position: absolute; left: 46px; right: 46px; top: 484px; background: linear-gradient(180deg, #143a30, #0c241e); border: 7px solid #4fd89a; border-radius: 40px; padding: 20px 38px 22px; color: #fff; box-shadow: 0 24px 80px rgba(0,0,0,.55); opacity: 0; }
  .tab h2 { margin: 0 0 12px; font-size: 75px; line-height: .98; font-weight: 900; letter-spacing: -.03em; color: #6fe6ae; text-align: center; white-space: nowrap; } .tab h2 span { color: #fff; }
  .fi { display: flex; align-items: center; gap: 22px; padding: 7px 0; border-top: 3px solid rgba(255,255,255,.14); opacity: 0; }
  .fi u { text-decoration: none; flex: 0 0 64px; height: 64px; border-radius: 50%; background: #4fd89a; color: #0c241e; font-size: 44px; font-weight: 900; display: flex; align-items: center; justify-content: center; }
  .fi b { font-size: 54px; line-height: 1.1; font-weight: 800; letter-spacing: -.02em; white-space: nowrap; } .fi b em { font-style: normal; color: #ffe08a; font-weight: 900; }
  .tab p { margin: 12px -8px 0; padding: 12px 14px 14px; border-radius: 18px; background: rgba(255,255,255,.08); text-align: center; font-size: 37px; line-height: 1.2; font-weight: 700; color: #dff5ea; letter-spacing: -.01em; opacity: 0; } .tab p em { font-style: normal; color: #ffe08a; font-weight: 900; }
`;
const T5 = 'translateX(-50%)', caj = (cls, txt, st, dt) => `<div class="${cls}" data-t="${dt == null ? T5 : dt}"${st ? ` style="${st}"` : ''}>${txt}</div>`;
const ESCENAS = [
  // 0 · Gancho
  { html: () => caj('rt', '<i>$43,170</i> IN CASH'), anim: function (s, e, el) { const m = e.seg[0].marcas; ver(el.querySelector('.rt'), s, m[3] + 0.3); } },
  // 1 · La tentación
  { html: () => caj('boc b1', 'ACHOO!', 'left:560px;top:520px;font-size:110px;--x:20%', ''), anim: function (s, e, el) { const m = e.seg[0].marcas; pop(el.querySelector('.b1'), s, m[3] - 0.06, 9, 8); } },
  // 2 · La decisión (nada encima)
  { html: () => '', anim: function () {} },
  // 3 · El abuelo
  { html: () => caj('boc b1', 'shh.', 'left:640px;top:560px;--x:15%', '') + caj('boc b2', 'MMMF!!', 'left:600px;top:520px;--x:22%', ''), anim: function (s, e, el) { const m = e.seg[0].marcas; pop(el.querySelector('.b1'), s, 0.94, 1.5, 6); pop(el.querySelector('.b2'), s, 2.72, 3.9, 7 + 3 * Math.sin(s * 40)); } },
  // 4 · La entrega y el tejado (nada encima)
  { html: () => '', anim: function () {} },
  // 5 · Pantalla para captura
  { html: () => '<div class="tab" data-t=""><h2>BEFORE YOU DONATE IT,<br><span>CHECK:</span></h2>' + ['<em>Cushions</em> with zippers', 'Under and behind <em>drawers</em>', 'Inside <em>books</em>', '<em>Coat pockets</em> and purses', 'The backs of <em>frames</em>'].map((t, i) => `<div class="fi f${i}"><u>${i + 1}</u><b>${t}</b></div>`).join('') + '<p>Found lost cash? CA, FL, MI and NY,<br>among others, say <em>report it</em>.</p></div>',
    anim: function (s, e, el) { const g = e.seg[0], m = g.marcas, tb = el.querySelector('.tab'), u = sale(tramo(s, 0, 0.2)); tb.style.opacity = 1; tb.style.transform = 'translateY(' + (-70 * (1 - u)).toFixed(1) + 'px) scale(' + (0.95 + 0.05 * u).toFixed(3) + ')'; [0, 1, 2, 3, 4].forEach(i => { const f = el.querySelector('.f' + i), x = 0.4 + 0.24 * i, k = sale(tramo(s, x, x + 0.18)); f.style.opacity = k; f.style.transform = 'translateX(' + (-60 * (1 - k)).toFixed(1) + 'px)'; }); const p = el.querySelector('p'), v = tramo(s, m[1] - 0.05, m[1] + 0.2), z = tramo(s, m[4] - 0.05, m[4] + 0.1); p.style.opacity = v; p.style.transform = 'scale(' + (0.96 + 0.04 * rebote(v)).toFixed(3) + ')'; p.style.background = 'rgba(255,' + Math.round(255 - 31 * z) + ',' + Math.round(255 - 117 * z) + ',' + (0.08 + 0.14 * z).toFixed(3) + ')'; } },
  // 6 · Envío y bucle
  { html: () => '', anim: function () {} }
];

// ——— piezas comunes de las escenas (página): el salón del fotograma 0 (y del último), bocadillos y vueltas ———
const COMUN = `
const J = (...a) => Object.assign({}, ...a), PULG = [0, 1, 1, 1], SENA = [0.75, 0, 1, 1], lim2 = (v, a, b) => Math.max(a, Math.min(b, v));
const vuelo = (A, C, u, h) => [A[0] + (C[0] - A[0]) * u, A[1] + (C[1] - A[1]) * u + 4 * h * u * (1 - u), A[2] + (C[2] - A[2]) * u], mezcla2 = (P, Q, u) => P.map((v, i) => mezcla(v, Q[i], u));
function pop(el, s, a, b, rz) { if (s < a || s > b) { el.style.opacity = 0; return; } const u = rebote(tramo(s, a, a + 0.16)), f = 1 - tramo(s, b - 0.07, b); el.style.opacity = Math.min(1, tramo(s, a, a + 0.04)) * f; el.style.transform = (el.dataset.t || '') + ' rotate(' + (rz || 0) + 'deg) scale(' + (0.55 + 0.45 * u).toFixed(3) + ')'; }
const CAM0 = [[0, 0.36, 2.55], [0, 0.6, 0.2]], TPO = 0.33, YT = 0.665, PZ = 0.5, PE = 0.78, SUDA = { abre: 1.3, ojoG: 1.22, pup: 0.5, my: 1, cejaA: 1.2, cejaT: -0.5 }, TIOS = { y: -0.16, z: -0.8, ti: [0.16, 0.42, 0.5, 0], td: [-0.16, 0.42, 0.5, 0] };
// el que se sienta y los pies que bajan: q = 0 es el fotograma 0 · tocan en q = 0,33
function piesQ(C, q, o) { o = o || {}; const y = q < TPO ? YT + 1.12 * Math.pow(TPO - q, 1.12) : YT + (o.y || 0); C.pies({ x: 0, y: y, z: PZ, esc: 0.8, abre: o.abre || 0, menea: o.menea || 0 }); }
function salon0(C, K, q) { C.sala({ casa: 2 }); C.tio(J(TIOS, { cab: [0.1, 0, 0], abre: 0.5, my: -0.4, bw: 0.2, bc: 0.08, cejaA: 0.4 })); C.pie(J(SUDA, { z: PZ, esc: PE, mof: 1, lado: 0.008 * Math.sin(q * 55), aplasta: 1 + 0.012 * Math.sin(q * 31), mi: [0.62, 0.2, 0.3], md: [-0.62, 0.2, 0.3] })); piesQ(C, q); }
`;

// 0 · Gancho: dos pies enormes bajan hacia él · 0,33 ¡POF!: le salen disparados por la boca los billetes: $43,170 · 1,16 el dueño de los pies, tieso, con uno pegado en la frente · 1,56 los aspira todos y se cierra · I PROMISED. · «way too hard»: rodillo y bomba · «Inside?»: se le escapa uno y lo sorbe · y alguien tira de la cremallera.
const E0 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, TA = 1.56, TC = 2.04, TI = 2.16, TR = m[1] - 0.02, TB = TR + 0.5, TS = m[2] - 0.02, TZ = m[3] - 0.12, TD = m[3] + 0.26, b = s - TPO; 
  if (s < TD) {
    C.sala({ casa: 2 }); X.sombra(1.9, 0, 0.5, 0.2); const ro = s > TR && s < TB, bo = s > TB && s < TS, asp = tramo(s, TA, TC), out = b > 0 && s < TC, gol = b > 0 ? Math.exp(-b * 9) * Math.cos(b * 30) : 0;
    camara(W, via(s, [[0, CAM0[0], CAM0[1]], [TPO, [0, 0.36, 2.35], [0, 0.56, 0.2], 'r'], [TPO + 0.18, [0, 0.52, 3.05], [0, 0.72, 0.1], 'g'], [1.12, [0, 0.55, 2.85], [0, 0.74, 0], 'r'], [1.34, [0.03, 0.98, 1.9], [0, 0.98, -0.6]], [TA - 0.04, [0.02, 0.98, 1.78], [0, 0.99, -0.6], 'r'], [TA + 0.18, [0, 0.5, 2.5], [0, 0.6, 0.3], 'g'], [TI + 0.1, [0.05, 0.52, 2.3], [0.05, 0.62, 0.4], 'r'], [TR, [0.05, 0.54, 2.2], [0.05, 0.62, 0.4], 'r'], [TR + 0.14, [0, 0.72, 2.7], [0, 0.72, 0.3], 'g'], [TB, [0, 0.7, 2.6], [0, 0.74, 0.3], 'r'], [TB + 0.14, [0, 0.66, 3.3], [0, 0.98, 0.2]], [TS - 0.02, [0, 0.62, 3.1], [0, 0.9, 0.2], 'r'], [TS + 0.12, [0.1, 0.42, 1.72], [0.06, 0.4, 0.6], 'g'], [TZ + 0.22, [0.02, 0.4, 1.76], [0.0, 0.34, 0.6], 'r'], [TD, [0, 0.31, 1.08], [0, 0.29, 0.6]]]), sacude(s, [[TPO, 0.1], [TPO + 0.1, 0.06], [TC + 0.04, 0.03], [TB + 0.2, 0.06]]));
    // él: se queda de piedra; luego, el de la bomba
    if (s < TR) C.tio(J(TIOS, { cab: [0.06, 0, 0], abre: b < 0 ? 0.5 : 1.3, ojoG: b < 0 ? 1 : 1.32, pup: b < 0 ? 1 : 0.4, my: b < 0 ? -0.4 : 0, cejaA: b < 0 ? 0.4 : 1.4, bw: b < 0 ? 0.2 : 0.06, bc: b < 0 ? 0.08 : 0, bu: b < 0 ? 0 : 0.03, bd: b < 0 ? 0 : 0.05 })); if (b > 0.5 && s < TA + 0.22) { const w = tramo(s, TA + 0.04, TA + 0.22), P = vuelo([0, 1.33, -0.55], [0, 0.3, 0.95], w * w, 0.1); C.billete(P[0], P[1], P[2], 0.12 - 1.2 * w, 0, 0.12 + 3 * w, 0.8); }
    const abr = b > 0 ? 0.22 * rebote(tramo(b, 0.02, 0.2)) + 0.16 * suave(tramo(s, 1.12, 1.3)) : 0; if (s < TR - 0.1) piesQ(C, s, { abre: abr, y: b > 0 ? 0.05 * gol + 0.0 : 0, menea: b > 0 ? 0.1 * Math.exp(-b * 5) * Math.sin(b * 30) : 0 });
    // el reposapiés
    const cre = b < 0 ? 0 : s < TA ? rebote(tramo(b, 0, 0.12)) : s < TC ? 1 : s < TC + 0.12 ? 1 - tramo(s, TC, TC + 0.12) : s > TS && s < TS + 0.26 ? 0.1 : s > TZ ? suave(tramo(s, TZ, TZ + 0.26)) : 0, sil = s > TI && s < TR, sor = s > TS && s < TZ, hu = ro ? 0.12 * Math.abs(Math.sin((s - TR) * 13)) : bo ? 0.5 * Math.exp(-Math.pow((s - TB - 0.2) * 9, 2)) : 0;
    const Q = C.pie(J(b < 0 ? SUDA : out ? { prieto: s < 0.62 ? 1 : 0, abre: 1.3, ojoG: 1.3, pup: 0.35, my: s < TA ? 0 : 0.2, cejaA: 1.4, cejaT: -0.5 } : sil ? { abre: 0.7, mx: 0.7, my: 0.95, cejaA: 0.9 } : ro || bo ? { prieto: 1, cejaT: 0.3, cejaA: 0.3, morado: 0.75 * tramo(s, TR, TB) * (1 - tramo(s, TB + 0.5, TS)) } : { abre: 1.15, mx: sor ? 0.5 : 0, my: sor ? -0.7 : 0, cejaA: 0.6, cejaT: -0.5, biz: sor ? 0.4 : 0 }, { z: PZ, esc: PE, mof: b < 0 ? 1 : out ? lerp(0.15, 1, asp) : 1, cre, tira: s > TC && s < TC + 0.12 ? 1 - tramo(s, TC, TC + 0.12) : null, alto: out ? 0.27 : 0.2, aplasta: (b > 0 ? 1 - 0.3 * gol : 1 + 0.012 * Math.sin(s * 31)) * (1 - hu) * (s > TA && s < TC ? 1 + 0.06 * Math.sin(s * 60) : 1), lado: ro ? 0.05 * Math.sin((s - TR) * 13) : 0.008 * Math.sin(s * 55), bw: s > TZ ? 0.3 : 0.25, tiem: sor ? 1 : 0, mi: sil ? mezcla([0.62, 0.2, 0.3], [0.62, 0.62, 0.34], rebote(tramo(s, TI, TI + 0.16))) : [0.62, 0.2, 0.3], di: sil ? [0, 1, 0] : [0, -1, 0.2], pi: [0, 0, 1], fi: sil ? 0.9 : 0.4, md: [-0.62, 0.2, 0.3] }));
    if (sil) { const h = Q.punto('mi'); C.cartel('I PROMISED.', { x: h[0] - 0.36, y: h[1] - 0.1, z: h[2] + 0.02, rz: 0.16 + 0.03 * Math.sin(s * 9), esc: 0.6 * rebote(tramo(s, TI, TI + 0.18)) }); }
    // los billetes: salen y vuelven (el mismo vuelo, con el reloj al revés)
    if (out) { const tq = s < TA ? b : lerp(TA - TPO, 0, Math.pow(asp, 0.7)); for (let i = 0; i < 120; i++) { const r = (k) => 2 * K.rd(i, k) - 1, a = tq - 0.0016 * i; if (a <= 0) continue; const f = 1 - Math.exp(-3.4 * a), x = 1.7 * r(1) * f, y = 0.3 + (0.5 + 1.5 * K.rd(i, 2)) * f - 0.24 * Math.max(0, a - 0.3) * (1 + K.rd(i, 6)), z = 0.86 + (1.15 * K.rd(i, 3) - 0.55) * f; if (y < 0.01 || (Math.abs(x) < 0.34 && y > 0.84 && z > 0.3 && s > 1.1 && s < TA)) continue; (i % 5 ? C.billete : C.fajo)(x, y, z, a * 5 * r(4) + i, a * 6 * r(5) + i * 2, a * 5 * r(7), 0.72); } F.humo(s, TPO, [0, 0.3, 1.0], 0.9, 12); }
    if (b > -0.02 && s < 1.2) { const co = 1 - tramo(s, 1.06, 1.18); X.cae('dinero', '$43,170', s, TPO + 0.1, { px: 540, py: 640, d: 1.75, alto: 262 * co, max: 960 * Math.max(0.05, co), rx: -0.08, rz: -0.03, mat: C.VERDE }); }
    // «way too hard»: el rodillo · y la bomba
    if (ro) { const u = (s - TR) / 0.5; C.rodillo({ x: 0.0, y: YT + 0.1 - 0.3 * hu, z: PZ + 0.2 * Math.sin(u * 13), rx: u * 22, esc: 1.05 }); C.mano({ s: [1.4, 1.5, PZ + 0.1], m: [0.62, YT + 0.12 - 0.3 * hu, PZ + 0.2 * Math.sin(u * 13)], d: [-0.6, 0, 0.3], p: [0, -1, 0], f: 0.8 }); }
    if (bo) { const u = tramo(s, TB, TB + 0.2), v = s - TB - 0.2, y = v < 0 ? lerp(2.4, YT - 0.02, u * u) : YT - 0.02 + 5.2 * v - 1.5 * v * v; C.tio({ x: 0.0, y: y - 0.45, z: PZ, rx: v > 0 ? -v * 6 : 0, ti: [0.2, 0.62, 0.5, 0], td: [-0.2, 0.62, 0.5, 0], mi: [0.22, 0.75, 0.56], md: [-0.22, 0.75, 0.56], di: [-1, 0, 0], dd: [1, 0, 0], abre: v > 0 ? 1.3 : 0.6, ojoG: v > 0 ? 1.3 : 1, prieto: v < 0 ? 1 : 0, bw: v > 0 ? 0.12 : 0.24, bu: 0.03, bd: v > 0 ? 0.2 : 0.02, bc: v > 0 ? 0 : 0.1 }); }
    // se le escapa uno… y lo sorbe
    if (sor) { const o = Q.punto([0.06, 0.25, 0.5]), u = s < TS + 0.1 ? sale(tramo(s, TS, TS + 0.1)) : 1 - tramo(s, TS + 0.13, TZ - 0.01), on = 0.16 * Math.sin(s * 52); C.billete(o[0] + 0.05 * on, o[1] + 0.09 - 0.2 * u, o[2] + 0.012, -0.08, 0, 1.45 + on, 0.8 * (u > 0.02 ? 1 : 0.01)); }
    if (s > TZ - 0.06) { const P = Q.punto([-0.3 + 0.6 * cre, 0.24, 0.5]), en = suave(tramo(s, TZ - 0.06, TZ + 0.02)); C.mano({ s: [P[0] - 0.1, P[1] - 1.1, P[2] + 0.18], m: [P[0], P[1] - 0.07 - 0.5 * (1 - en), P[2] + 0.02], d: [0.1, 1, -0.1], p: [0, 0, -1], f: [0.2, 0.3, 0.9, 1], c: [-1, 0, 0.2] }); }
  } else {
    // dentro del cojín: fajos en fila, con sus clips y sus notitas
    const a = s - TD, L = D - TD; X.sombra(1.5, 0, 0.2, 0); X.luz({ hemi: 0.52, sol: 1.05, solC: 0xffe6b8, contra: 0.6, fondo: 0x2a0a14, suelo: 0x5a1428, cal: [0.55, 0, 0.9, 1.0, 0xffd890] }); W.niebla(6, 14); camara(W, via(a, [[0, [0, 0.42, 1.55], [0, 0.05, 0.1]], [0.3, [-0.06, 0.62, 1.12], [-0.02, 0.04, 0.05], 'g'], [L, [0.12, 0.56, 0.88], [0.05, 0.05, 0.02], 'r']])); for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) { const x = (i - 3) * 0.335, z = 0.42 - j * 0.2, k = (i * 3 + j * 5) % 3; for (let h = 0; h <= k; h++) C.fajo(x + 0.02 * (K.rd(i * 9 + j, h) - 0.5), 0.04 + 0.078 * h, z, 0, 0.12 * (K.rd(i * 7 + j, h + 3) - 0.5), 0, 1); if (j === 1 && i > 1 && i < 5) { const y = 0.04 + 0.078 * k + 0.041; C.notita(i - 2, { x, y, z, ry: 0.12 * (i - 3) }); C.clip(i - 2, { x: x - 0.07, y: y + 0.006, z: z - 0.05 }); } } for (let i = 0; i < 6; i++) { const q = (s * 0.8 + i * 0.17) % 1; X.halo({ x: 1.1 * (K.rd(i, 1) - 0.5), y: 0.22, z: 0.7 * (K.rd(i, 2) - 0.3), esc: 0.16 * Math.sin(q * PI3), op: 0.7 * Math.sin(q * PI3), color: 0xfff0c0 }); }
  }
};

// 1 · La abogada le planta el sello: LEGALLY YOURS. Él niega con la cabeza: I PROMISED!! · una gota cae en el sello. Otra · fuera, el tejado, resfriado, junta las manos y pone ojitos… y estornuda tejas.
const E1 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, TS = m[0] - 0.06, TN = TS + 0.26, TG = m[1] - 0.02, TT = m[2] - 0.16, TA = m[3] - 0.06;
  if (s < TT) {
    const b = s - TS, gol = b > 0 ? Math.exp(-b * 10) * Math.cos(b * 34) : 0, no = s > TN && s < TG + 0.1 ? 1 : 0, ba = s < TS ? 1 - Math.pow(tramo(s, TS - 0.16, TS), 2) : 0.75 * suave(tramo(b, 0.05, 0.3)); C.sala({ casa: 2 }); X.sombra(2.2, 0, 0.8, 0.2);
    camara(W, via(s, [[0, [0, 0.78, 3.5], [0, 0.82, 0.1]], [TS, [0, 0.74, 3.2], [0, 0.78, 0.1], 'r'], [TS + 0.14, [0.02, 0.7, 2.75], [0.02, 0.7, 0.2], 'g'], [TG - 0.05, [0.02, 0.68, 2.6], [0.02, 0.68, 0.2], 'r'], [TT, [0.02, 0.86, 2.0], [0.02, 0.72, 0.4]]]), sacude(s, [[TS, 0.07]]));
    const Q = C.pie({ z: PZ, esc: 0.66, mof: 1, sello: b > 0 ? 1 : 0, aplasta: 1 - 0.24 * gol, giro: no ? 0.32 * Math.sin((s - TN) * 22) * (1 - tramo(s, TG - 0.1, TG + 0.1)) : 0, abre: b < 0 ? 1.2 : b < 0.2 ? 1 : 0.85, prieto: b > 0 && b < 0.16 ? 1 : 0, my: s > TG ? 0.9 : b < 0 ? 0.9 : 0, mx: b < 0 ? 0.4 : 0, cejaT: no ? 0.6 : -0.3, cejaA: no ? 0.2 : 0.9, mi: no ? [0.64, 0.66, 0.3] : [0.62, 0.2, 0.3], di: no ? [0, 1, 0] : [0, -1, 0.2], pi: [0, 0, 1], fi: no ? 0.9 : 0.4, md: [-0.62, 0.2, 0.3] }); if (no) { const h = Q.punto('mi'); C.cartel('I PROMISED!!', { x: h[0] - 0.36, y: h[1] - 0.06, z: h[2] + 0.03, rz: 0.12 + 0.04 * Math.sin(s * 22), esc: 0.56 * rebote(tramo(s, TN, TN + 0.14)) }); }
    C.sello({ x: 0.02, y: 0.62 + 0.62 * ba, z: PZ + 0.32, rx: -0.5 + 0.2 * ba, rz: 0.05, esc: 0.72 }); const S = [0.1, 0.62 + 0.62 * ba + 0.3, PZ + 0.22], E = 0.86, N = [0.62, 0, 0.1]; C.abogada({ x: N[0], y: 0, z: N[2], esc: E, ry: -0.4, cab: [0.12, -0.3, 0], mx: b > 0.3 ? -0.2 : -0.6, my: -0.4, feliz: b > 0.3 && b < 0.9 ? 1 : 0, bw: 0.18, bc: 0.06, bd: b > 0 ? 0.05 : 0.004, cejaA: 0.6, md: [(S[0] - N[0]) / E, (S[1] - N[1]) / E, (S[2] - N[2]) / E], dd: [-0.6, -0.5, 0.4], pd: [0, -1, 0.2], fd: 0.85, mi: [0.3, 0.72, 0.1] });
    C.tio({ x: -0.62, z: 0.02, esc: E, ry: 0.35, cab: [0.1, 0.25, 0], mx: 0.6, my: -0.5, bw: 0.24, bc: 0.12, bd: b > 0 ? 0.12 : 0.02, bt: 0.4, cejaA: 1, mi: b > 0 ? [0.24, 1.44 + 0.03 * Math.sin(s * 20), 0.3] : [-0.06, 1.0, 0.36], md: b > 0 ? [-0.24, 1.44 + 0.03 * Math.cos(s * 20), 0.3] : [-0.2, 1.0, 0.34], di: [0, 1, 0], dd: [0, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.9, fd: 0.9 }); if (b > 0) { F.humo(s, TS, [-0.3, 0.62, 0.9], 0.35, 7); F.humo(s, TS, [0.34, 0.62, 0.9], 0.35, 7); }
    [TG, TG + 0.2].forEach((T, i) => { const a = s - T, P = Q.punto([0.08 - 0.2 * i, 0.82, 0.4]); if (a > -0.24 && a < 0) K.mete(K.AGU, P[0], P[1] + 24 * a * a * 1.2, P[2] + 0.04, { esc: 0.026 }); if (a > 0 && a < 0.3) for (let j = 0; j < 6; j++) K.mete(K.AGU, P[0] + 0.5 * (j - 2.5) * a * 0.5, P[1] + 1.0 * a - 5 * a * a, P[2] + 0.05, { esc: 0.011 }); });
  } else {
    // el tejado
    const a = s - TT, ah = tramo(s, TA - 0.42, TA - 0.04), b = s - TA, ac = b > 0 ? Math.exp(-b * 5) : 0; X.sombra(4.2, 0, 1.4, -0.4); C.calle({}); camara(W, via(s, [[TT, [0.2, 1.7, 5.4], [0, 1.7, -0.6]], [TA - 0.05, [0.06, 1.75, 4.7], [0, 1.78, -0.6], 'r'], [TA + 0.12, [0, 1.8, 5.6], [0, 1.7, -0.6], 'g'], [D, [0, 1.75, 5.3], [0, 1.66, -0.6], 'r']]), sacude(s, [[TA, 0.12], [TA + 0.1, 0.06]])); const ju = suave(tramo(a, 0.04, 0.22)) * (1 - ah);
    C.tejado({ z: -1.0, cejaT: b > 0 ? 0.2 : -0.9, cejaA: b > 0 ? 0.2 : 0.9, abre: b > 0 ? 0.6 : lerp(1.15, 0.15, ah), ojoG: 1.12, pup: 1.35, prieto: b > -0.06 && b < 0.34 ? 1 : 0, incl: -0.16 * ah + 0.3 * ac * Math.cos(b * 14), aplasta: 1 + 0.05 * ah - 0.1 * ac * Math.cos(b * 20), bw: b < 0 ? 0.16 + 0.08 * ah : 0.24, bu: b < 0 ? 0.06 * ah : 0.08 * ac, bd: b < 0 ? 0.24 * ah : 0.3 * ac + 0.01, bc: b < 0 ? -0.05 : -0.08, bo: b < 0 && ah < 0.1 ? 0.014 : 0, rubor: 0.7, mi: mezcla([1.35, 1.5, 0.7], [0.1, 1.5, 1.05], ju), md: mezcla([-1.35, 1.5, 0.7], [-0.1, 1.5, 1.05], ju), di: [0, 1, 0.1], dd: [0, 1, 0.1], pi: ju > 0.4 ? [-1, 0, 0] : [0, 0, 1], pd: ju > 0.4 ? [1, 0, 0] : [0, 0, 1], fi: 0.05, fd: 0.05 }); C.lluvia(t, { z: 1.4, an: 5 });
    if (b > 0) for (let i = 0; i < 44; i++) { const r = (k) => 2 * K.rd(i, k) - 1, u = b - 0.002 * i; if (u < 0) continue; C.teja(1.2 * r(1) * (0.4 + 2.2 * u), 2.0 + 0.5 * r(2) + (2.6 * K.rd(i, 3)) * u - 3.4 * u * u, -0.4 + (3 + 4 * K.rd(i, 4)) * u, u * 9 * r(5) + i, u * 8 * r(6), u * 7 * r(7), 1.1); } if (b > 0 && b < 0.5) for (let i = 0; i < 30; i++) { const r = (k) => 2 * K.rd(i, k + 9) - 1; K.mete(K.AGU, 1.4 * r(1) * b * 1.6, 1.75 + 1.2 * r(2) * b, 0.1 + 6 * K.rd(i, 12) * b, { esc: 0.03 }); }
  }
};

// 2 · «He gives back every dollar.» Sale bajo la lluvia con él en brazos, encorvado para que no se moje. El reposapiés lo mira desde abajo: no se lo cree. Detrás, el tejado se rinde, se pone un cubo de sombrero… y le dice adiós con la mano.
const E2 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, u = s / D, pa = s * 6.6, z = lerp(0.4, 1.9, u), bo = 0.045 * Math.abs(Math.sin(pa)), L = 0.03 * Math.sin(pa), vo = suave(tramo(s, 0.86, 1.1)); C.calle({}); X.sombra(3.6, 0, 1, 1); camara(W, via(s, [[0, [-0.45, 1.05, 4.4], [-0.02, 1.16, 0]], [D, [-0.12, 1.06, 4.75], [0.0, 1.2, 0], 'r']]));
  C.tejado({ x: 0.05, z: -2.9, cubo: s > 0.3 ? 1 : 0, cejaT: -0.6, cejaA: 0.6, abre: 0.8, pup: 1.2, mx: -0.05, my: -0.4, bw: 0.22, bc: lerp(-0.06, 0.08, vo), mi: s < 0.3 ? [0.6, 3.0, 0.2] : [1.4, 1.7, 0.6], md: s < 0.3 ? [-0.6, 3.0, 0.2] : [-1.55, 1.6 + 0.7 * vo, 0.6], dd: [0.35 * Math.sin(s * 13) * vo, 1, 0], fd: 0 });
  // él, encorvado sobre el reposapiés
  C.tio({ x: 0.02 + L, y: bo, z, incl: 0.3, lado: L, cab: [0.16, 0, 0.04 * Math.sin(pa)], abre: 0.7, my: -0.45, cejaT: 0.1, cejaA: 0.4, bw: 0.2, bc: lerp(0.02, 0.09, vo), mi: [0.33, 0.84, 0.56], md: [-0.33, 0.84, 0.56], ci: [1, -0.2, -0.1], cd: [-1, -0.2, -0.1], di: [-0.7, 0.1, 0.7], dd: [0.7, 0.1, 0.7], pi: [-0.6, 0, -0.6], pd: [0.6, 0, -0.6], fi: 0.35, fd: 0.35, ti: [0.13, 0.09 * Math.max(0, Math.sin(pa)), 0.2 * Math.cos(pa), 0], td: [-0.13, 0.09 * Math.max(0, -Math.sin(pa)), -0.2 * Math.cos(pa), 0] });
  C.pie({ x: 0.02 + L, y: 0.62 + bo, z: z + 0.44, esc: 0.6, incl: -0.12, lado: L * 1.2, mof: 1, abre: 1.12 * F.parpadea(s + 1.3, 0), ojoG: 1.14, pup: lerp(0.9, 1.4, vo), mx: 0, my: lerp(0.35, 1, suave(tramo(s, 0.5, 0.8))), cejaA: 1.1, cejaT: -0.8, tiem: 0.7 * vo, manos: 0 });
  C.lluvia(t, { z: 2.4, an: 4.0, n: 200 });
  for (let i = 0; i < 26; i++) { const q = s * 6 + K.rd(i, 1) * 6, T = Math.floor(q), a = q % 1; K.mete(K.AGU, 0.02 + L + 0.8 * (K.rd(i + T * 31, 2) - 0.5), 1.62 + bo + 0.1 * Math.sin(a * PI3), z + 0.2 + 0.4 * (K.rd(i + T * 17, 3) - 0.5), { esc: 0.012 * (1 - a) }); }
};

// 3 · Años atrás, luz cálida: el abuelo le mete los fajos, le cierra la cremallera y se lleva un dedo a los labios. Él se cuadra · el mismo encuadre, en frío: el sillón vacío, la chaqueta y las gafas. Y él, con la boca cerrada · la furgoneta se lo lleva: MMMF!! · la familia dice adiós, sonriendo.
const E3 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, TC = 0.62, TS = 0.92, TV = m[0] - 0.08, TF = m[1] - 0.04, TI = m[2] - 0.08, CA = [[0, 1.0, 3.75], [0, 0.72, 0]], CB = [[0, 0.98, 3.4], [0, 0.71, 0]];
  if (s < TF) {
    const fr = s > TV ? 1 : 0, u = tramo(s, 0, TV), v = tramo(s, TV, TF); C.den({ frio: fr }); X.sombra(2.0, 0, 0.8, 0.2); camara(W, fr ? mezcla2(CB, [[0, 0.9, 2.95], [0, 0.64, 0]], v) : mezcla2(CA, CB, u));
    if (!fr) {
      const so = suave(tramo(s, TS - 0.12, TS + 0.06)), gu = s > TS + 0.24 && s < TS + 0.46 ? 1 : 0, me = tramo(s, 0.02, 0.5); C.abuelo({ y: -0.14, z: -0.44, ti: [0.2, 0.12, 0.6, 0], td: [-0.2, 0.12, 0.6, 0], incl: lerp(0.42, 0.24, so), cab: [lerp(0.2, 0.02, so), 0, 0.05 * so], abre: 1, guina: gu, mx: 0, my: lerp(-0.7, -0.35, so), cejaA: lerp(0.3, 1.1, so), bw: so > 0.5 ? 0.12 : 0.26, bc: so > 0.5 ? 0.02 : 0.12, bu: 0, bd: so > 0.5 ? 0.02 : 0.01, mi: mezcla([0.16, 0.72 - 0.06 * Math.sin(me * PI3 * 2), 0.98], [0.05, 1.23, 0.42], so), ci: [1, -0.5, 0.2], di: so > 0.4 ? [0, 1, 0] : [-0.3, -0.3, 1], pi: so > 0.4 ? [-1, 0, 0] : [-1, -0.2, 0], fi: so > 0.4 ? SENA : 0.5, md: mezcla([-0.16, 0.72, 0.98], [-0.3, 0.86, 0.5], so), cd: [-1, -0.5, 0.2], dd: so > 0.4 ? [0, -0.3, 1] : [0.3, -0.3, 1], pd: [1, -0.2, 0], fd: 0.4 });
      const cr = s < TC ? 1 : 1 - tramo(s, TC, TC + 0.2), sa = rebote(tramo(s, TS + 0.2, TS + 0.36)); C.pie({ z: 0.78, esc: 0.56, mof: lerp(0.2, 1, tramo(s, 0.1, TC + 0.1)), cre: 0.8 * cr, tira: s > TC ? cr : null, alto: 0.24, abre: 1.1, ojoG: 1.1, pup: 1.15, my: s < TC ? -0.5 : 0.5, cejaA: 0.7, aplasta: 1 + 0.07 * sa * (1 - sa) * 4 + 0.03 * sa, mi: mezcla([0.62, 0.2, 0.3], [0.36, 0.74, 0.42], sa), di: sa > 0.4 ? [-0.8, 0.5, 0] : [0, -1, 0.2], pi: sa > 0.4 ? [0, -0.6, 0.6] : [-1, 0, 0], fi: sa > 0.4 ? 0 : 0.4, md: [-0.6, 0.2, 0.26] });
      for (let i = 0; i < 4; i++) { const a = tramo(s, 0.02 + 0.13 * i, 0.2 + 0.13 * i); if (a > 0 && a < 1) { const P = vuelo([i % 2 ? 0.12 : -0.12, 0.6, 0.86], [0, 0.17, 1.02], a, 0.06); C.fajo(P[0], P[1], P[2], 0.4, 0, 0.1, 0.5); } } if (s > 0.02) [0, 1].forEach(i => C.notita(i, { x: -0.5 + 0.98 * i, y: 0.03, z: 0.98, ry: 0.4 - 0.7 * i, esc: 0.7 }));
    } else { const te = s > TV + 0.36 ? 1 : 0.4; C.pie({ z: 0.78, esc: 0.56, mof: 1, tiem: te, abre: 0.86 * F.parpadea(s + 1.9, 0), ojoG: 1.12, pup: 1.2, mx: 0, my: s < TV + 0.3 ? 0.75 : 0.1, cejaA: 0.8, cejaT: -0.9, mi: [0.58, 0.18, 0.26], md: [-0.58, 0.18, 0.26] }); const a = tramo(s, TV + 0.34, TF), P = C.PIE.punto([0.19, 0.45 - 0.2 * a, 0.5]); K.mete(K.AGU, P[0], P[1], P[2], { esc: 0.016 * Math.min(1, a * 5) }); }
  } else if (s < TI) {
    const a = s - TF, z = -0.2 - 2.0 * a * a * 0.6, go = Math.abs(Math.sin(a * 21)); C.calle({ dia: 1 }); X.sombra(3.4, 0, 1.2, -0.6); camara(W, via(a, [[0, [0.15, 1.35, 2.9], [0, 1.24, -0.3]], [0.5, [0.05, 1.35, 2.75], [0, 1.26, -0.3], 'r'], [TI - TF, [0, 1.42, 3.0], [0, 1.24, -1.2], 'r']]), [0.012 * Math.sin(a * 60) * (a < 0.9 ? 1 : 0.4), 0]); C.furgo({ x: 0.03 * Math.sin(a * 30), y: 0.02 * Math.abs(Math.sin(a * 24)), z }); C.pie({ x: 0.0, y: 1.02, z: z - 0.36, esc: 0.74, mof: 1, tiem: 1, abre: 1.3, ojoG: 1.25, pup: 0.5, cejaA: 1.3, cejaT: -0.7, lado: 0.06 * Math.sin(a * 21), mi: [0.42, 0.56 + 0.08 * go, 0.5], md: [-0.42, 0.56 + 0.08 * (1 - go), 0.5], di: [0, 1, 0], dd: [0, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 }); if (a < 1.2) F.humo(s, TF + 0.1 + 0.3 * Math.floor(a / 0.3), [0.75, 0.25, z + 0.3], 0.4, 6);
  } else {
    // desde la furgoneta: la familia, encantada; él, de espaldas, golpea el cristal
    const a = s - TI, go = Math.abs(Math.sin(a * 21)), sal = (k) => [0.36, 1.62, 0.2 + 0.0 * k], w = Math.sin(s * 13); C.calle({ dia: 1 }); X.sombra(3.4, 0, 1.2, 0); camara(W, via(a, [[0, [0, 1.25, 4.0], [0, 1.16, 0]], [D - TI, [0, 1.42, 5.6], [0, 1.12, 0], 'r']])); C.papa({ x: -0.42, z: -0.1, bw: 0.28, bc: 0.14, bd: 0.12, bt: 0.4, cejaA: 0.8, feliz: a > 0.4 && a < 0.8 ? 1 : 0, mi: [0.28, 0.98, 0.2], md: [-0.42 + 0.1 * w, 1.72, 0.2], dd: [0.3 * w, 1, 0], pd: [0, 0, 1], fd: 0 }); C.nieta({ x: 0.42, z: 0, bw: 0.3, bc: 0.15, bd: 0.14, bt: 0.4, cejaA: 0.9, mi: [0.4 - 0.1 * w, 1.6, 0.2], di: [-0.3 * w, 1, 0], pi: [0, 0, 1], fi: 0, md: [-0.26, 0.92, 0.2] }); const cz = lerp(4.0, 5.6, tramo(s, TI, D)); C.pie({ x: 0, y: lerp(0.32, 0.46, tramo(s, TI, D)), z: cz - 1.5, esc: 0.5, ry: PI3, lado: 0.07 * Math.sin(a * 21), mof: 1, mi: [0.56, 0.7 + 0.12 * go, 0.1], md: [-0.56, 0.7 + 0.12 * (1 - go), 0.1], di: [0, 1, 0], dd: [0, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 });
  }
};

// 4 · LA ENTREGA (3,7 s sin voz). Llega la nieta: tiene sus cejas (y el retrato, detrás). A él se le deshinchan los mofletes, se abre él mismo la cremallera y lo suelta todo: DELIVERED. Una notita cae en la mano de ella. Lo abraza · y el tejado: la familia llega con una escalera, y arriba ya hay voluntarios.
const E4 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, g = e.seg[0], m = g.marcas, D = e.fin - e.ini - 0.3, T1 = 0.98, T2 = 2.42, TX = g.ini - 0.06, TU = m[1] - 0.12;
  if (s < TX) {
    C.umbral(); X.sombra(2.0, 0, 0.8, 0.2); const P0 = { x: 0.12, z: 0.62, esc: 0.62 }, N = { x: -0.36, y: -0.36, z: -0.02, ti: [0.15, 0.36, 0.3, 0], td: [-0.15, 0.36, -0.3, 0] }, ab = suave(tramo(s, 3.02, 3.34));
    camara(W, s < T1 ? via(s, [[0, [-0.5, 0.8, 2.55], [-0.14, 1.03, 0]], [T1, [-0.46, 0.8, 2.12], [-0.13, 1.05, 0], 'r']]) : s < T2 ? via(s, [[T1, [0.12, 0.52, 2.35], [0.15, 0.4, 0.6]], [T2, [0.12, 0.46, 1.95], [0.15, 0.36, 0.6], 'r']]) : via(s, [[T2, [0.04, 0.98, 3.7], [0.02, 0.56, 0.2]], [3.0, [0.02, 0.94, 3.45], [0.0, 0.56, 0.2], 'r'], [TX, [0.0, 0.9, 3.1], [0.0, 0.6, 0.2], 'r']]));
    // ella
    const ce = suave(tramo(s, 0.34, 0.62)), no = s > T2 && s < 3.05; C.nieta(J(N, { ry: 0.32 * (s < T1 ? 0.3 : 1), incl: 0.14 + 0.16 * ab, lado: -0.3 * ab, cab: [s < T1 ? 0.06 : no ? 0.34 : 0.14 - 0.1 * ab, s < T1 ? 0.1 : 0.2 - 0.3 * ab, -0.24 * ab], abre: ab > 0.5 ? 0.5 : 1.05, feliz: ab > 0.6 ? 1 : 0, mx: s < T1 ? 0.35 : 0.3, my: s < T1 ? -0.35 : no ? -0.9 : -0.4, cejaA: 0.3 + 0.9 * ce, cejaT: -0.35 * ce, bw: 0.16 + 0.1 * ce, bc: 0.05 + 0.09 * ce, bu: 0.004, bd: 0.004 + 0.02 * ce, mi: ab > 0 ? mezcla([0.34, 0.86, 0.5], [0.72, 0.86, 0.62], ab) : s > T2 ? [0.34, 0.86, 0.5] : [0.3, 0.8, 0.42], ci: [0.6, -0.6, 0.3], di: ab > 0.3 ? [0.7, -0.2, 0.5] : [0, 0.1, 1], pi: ab > 0.3 ? [-0.3, -0.6, -0.6] : [0, 1, 0], fi: ab > 0.3 ? 0.3 : 0.15, md: ab > 0 ? mezcla([-0.16, 0.86, 0.52], [0.3, 0.92, 0.88], ab) : [-0.16, 0.84, 0.5], cd: [-0.8, -0.6, 0.2], dd: ab > 0.3 ? [0.8, 0, 0.3] : [0, 0.1, 1], pd: ab > 0.3 ? [0, -0.5, -1] : [0, 1, 0], fd: ab > 0.3 ? 0.3 : 0.15 }));
    // él: la mira, mira el retrato… y suelta el aire
    const rec = tramo(s, T1 + 0.1, T1 + 0.4), des = suave(tramo(s, 1.42, 2.06)), ma = suave(tramo(s, 1.82, 2.04)), cr = suave(tramo(s, 2.06, 2.42)), so = tramo(s, T2, T2 + 0.3), fe = ab > 0.4 ? 1 : 0, dl = rebote(tramo(s, 2.72, 2.92)), PT = [-0.24 + 0.5 * cr, 0.27, 0.56], Q = C.pie(J(P0, { ry: -0.12, mof: lerp(1, 0.06, des), cre: 0.94 * cr * (s > T2 ? lerp(1, 0.72, so) : 1), tira: cr, alto: 0.2, bc: 0.07 * tramo(s, T2, T2 + 0.3), tiem: s < 1.42 ? 0.7 : 0.7 * (1 - des), abre: s < T1 ? 1.2 : fe ? 1 : lerp(1.25, 0.95, des), feliz: fe, ojoG: 1.14, pup: lerp(0.7, 1.45, rec), mx: s > 1.24 && s < 1.44 ? 0.25 : -0.42, my: s > 1.24 && s < 1.44 ? 1 : 0.62, cejaA: 1.1, cejaT: lerp(-0.3, -0.85, rec) + 0.5 * so, rubor: 0.6, aplasta: 1 + 0.05 * rec * (1 - des) - 0.09 * des + 0.05 * cr, lado: -0.05 * ab, mi: dl > 0 ? mezcla([0.6, 0.2, 0.3], [0.44, 0.92, 0.16], dl) : [0.6, 0.2, 0.3], di: dl > 0.3 ? [0, 1, 0] : [0, -1, 0.2], pi: [0, 0, 1], fi: dl > 0.3 ? 0.9 : 0.4, md: s < T2 ? mezcla([-0.6, 0.2, 0.3], PT, ma) : mezcla(PT, [-0.6, 0.24, 0.3], so), cd: [-0.8, -0.6, 0.3], dd: ma > 0.4 && so < 0.6 ? [0.8, 0.3, -0.2] : [0, -1, 0.2], pd: ma > 0.4 && so < 0.6 ? [0, 0, -1] : [1, 0, 0], fd: ma > 0.4 && so < 0.6 ? [0.2, 0.3, 0.9, 1] : 0.4 }));
    if (rec > 0.3 && s < 2.9) [[-0.2, 0], [0.2, 0.5]].forEach(([x, f]) => { const a = lim2((s - 1.36 - 0.2 * f) / 0.8, 0, 1), h = Q.punto([x * 1.25, 0.44 - 0.24 * a * a, 0.47]); if (a > 0 && a < 1) K.mete(K.AGU, h[0], h[1], h[2], { esc: 0.017 * Math.min(1, a * 6) }); });
    if (cr > 0.05) { const h = Q.punto([0, 0.26, 0.52]); X.halo({ x: h[0], y: h[1], z: h[2] + 0.02, esc: 0.75 * cr, op: 0.42 * cr * (1 - 0.7 * so), color: 0xffe0a0 }); }
    if (dl > 0.02) { const h = Q.punto('mi'); C.cartel('DELIVERED.', { x: h[0] - 0.07, y: h[1] - 0.05, z: h[2] + 0.02, rz: 0.07 + 0.03 * Math.sin(s * 7), esc: 0.5 * dl }); }
    // los fajos, en orden, y la notita
    if (s > T2 - 0.1) for (let i = 0; i < 15; i++) { const T = T2 - 0.06 + 0.036 * i, a = tramo(s, T, T + 0.3); if (a <= 0) continue; const c = i % 5, f = Math.floor(i / 5), B = Q.punto([0, 0.24, 0.5]), F0 = [-0.26 + c * 0.21, 0.035 + 0.056 * f, 1.06], P = vuelo([B[0], B[1] - 0.05, B[2] + 0.06], F0, a, 0.03); C.fajo(P[0], P[1], P[2], (1 - a) * 5, (1 - a) * 4 + 0.05 * (K.rd(i, 1) - 0.5), 0, 0.66); }
    const nt = tramo(s, T2 + 0.06, 3.0); if (nt > 0) { const M = [N.x + 0.12, 0.555, N.z + 0.56], A = [0.12, 0.45, 1.02], sa = Math.sin(nt * 11) * (1 - nt); if (ab < 0.3) C.notita(0, { x: lerp(A[0], M[0], suave(nt)) + 0.12 * sa, y: lerp(A[1], M[1], nt) + 0.42 * Math.sin(Math.min(1, nt * 1.1) * PI3), z: lerp(A[2], M[2], suave(nt)), rx: lerp(1.0, 0.55, nt) + 0.6 * sa, rz: 0.5 * sa, ry: 0.1, esc: 1.15 }); }
    if (s < T1) F.parpadea(t, 0);
  } else {
    // el tejado, a medias: ya estaban en ello
    const a = s - TX, up = suave(tramo(s, TU - 0.24, TU + 0.12)), ll = suave(tramo(a, 0, 0.8)), pa = a * 9, an = a < 0.8 ? 1 : 0, mt = s > TU + 0.3; C.calle({ dia: 1 }); X.sombra(4.4, 0, 1.6, -0.3); camara(W, mezcla2(via(a, [[0, [-0.2, 1.3, 6.4], [-0.1, 1.42, 0]], [TU - TX, [0, 1.3, 5.9], [0, 1.45, 0], 'r']]), via(s, [[TU - 0.24, [0, 1.6, 7.6], [0, 1.94, -0.6]], [D, [0.04, 1.6, 6.9], [0, 1.96, -0.6], 'r']]), up), sacude(s, [[TU + 0.14, 0.03]]));
    C.tejado({ x: 0, z: -1.0, nuevo: 1, nariz: 0, bufanda: 0, abre: mt ? 1.1 : 0.9, risa: 0.4, mx: 0, my: up > 0.5 ? 0.3 : -0.4, cejaA: 0.9, cejaT: -0.1, bw: 0.4, bu: 0.05, bd: mt ? 0.26 : 0.1, bt: 0.92, bc: 0.13, rubor: 0.7, lado: 0.02 * Math.sin(s * 7), mi: [1.5, 2.2 + 0.1 * Math.sin(s * 12), 0.6], md: [-1.5, 2.2 + 0.1 * Math.cos(s * 12), 0.6], fi: 0, fd: 0 });
    const go = (f) => Math.abs(Math.sin((s + f) * 11)), sb = 1.5 * (1 - rebote(tramo(s, TU - 0.1, TU + 0.12))), V1 = { x: -0.62, y: 1.72 - sb, z: -1.35 }, V2 = { x: 0.34, y: 1.78 - 1.5 * (1 - rebote(tramo(s, TU, TU + 0.22))), z: -1.35 }, H1 = mt ? [0.4, 1.7 + 0.05 * go(0), 0.2] : [0.3, 0.98 + 0.4 * go(0), 0.42], H2 = mt ? [-0.4, 1.66 + 0.05 * go(0.2), 0.2] : [-0.3, 0.98 + 0.4 * go(0.2), 0.42]; const Q1 = G.currante('obrero', J(F.POSE, V1, { bw: 0.3, bc: 0.14, bd: 0.12, bt: 0.4, my: mt ? 0 : -0.6, mi: H1, di: [0, 1, 0.2], pi: [-1, 0, 0], fi: 0.9, md: mt ? [-0.4, 1.66 + 0.08 * Math.sin(s * 14), 0.2] : [-0.24, 0.92, 0.4], dd: [0, 1, 0], pd: [0, 0, 1], fd: mt ? 0 : 0.5 })), Q2 = G.currante('camarera', J(F.POSE, V2, { bw: 0.3, bc: 0.14, bd: 0.12, bt: 0.4, my: mt ? 0 : -0.6, md: H2, dd: [0, 1, 0.2], pd: [1, 0, 0], fd: 0.9, mi: mt ? [0.4, 1.62 + 0.08 * Math.cos(s * 14), 0.2] : [0.24, 0.9, 0.4], di: [0, 1, 0], pi: [0, 0, 1], fi: mt ? 0 : 0.5 }));
    [[Q1, 'mi', 0, 0], [Q2, 'md', 1, 0.2]].forEach(([q, k, i, f]) => { if (s < TU + 0.02 + 0.12 * i) return; const h = q && q.punto ? q.punto(k) : [i ? 0.0 : -0.3, 2.8, -1.1]; C.martillo(i, { x: h[0], y: h[1] - 0.12, z: h[2] + 0.02, rx: mt ? 0 : 0.9 - 1.2 * go(f), esc: 0.9 }); });
    // la familia, con su escalera; él y el reposapiés, en el césped
    const X0 = lerp(-2.0, 0, ll), sor = s > TU - 0.3; C.papa({ x: X0 - 1.12, z: 0.9, ry: an ? 0.9 : 0.2, cab: [sor ? -0.3 : 0, 0, 0], abre: sor ? 1.25 : 1, my: sor ? 0.9 : 0, cejaA: sor ? 1.3 : 0.4, bw: sor ? 0.1 : 0.22, bd: sor ? 0.12 : 0.01, bc: sor ? 0 : 0.1, mi: [0.26, 0.92, 0.36], md: [-0.26, 0.92, 0.36], di: [0, 0.3, 1], dd: [0, 0.3, 1], pi: [0, 1, 0], pd: [0, 1, 0], fi: 0.8, fd: 0.8, ti: [0.13, 0.07 * an * Math.max(0, Math.sin(pa)), 0.16 * an * Math.cos(pa), 0], td: [-0.13, 0.07 * an * Math.max(0, -Math.sin(pa)), -0.16 * an * Math.cos(pa), 0] }); C.nieta({ x: X0 - 0.52, z: 1.0, ry: an ? 0.9 : 0, cab: [sor ? -0.3 : 0, 0, 0], abre: sor ? 1.25 : 1, my: sor ? 0.9 : 0, cejaA: sor ? 1.3 : 0.6, bw: sor ? 0.1 : 0.24, bd: sor ? 0.12 : 0.03, bc: sor ? 0 : 0.12, mi: [0.24, 0.9, 0.34], md: [-0.24, 0.9, 0.34], di: [0, 0.3, 1], dd: [0, 0.3, 1], pi: [0, 1, 0], pd: [0, 1, 0], fi: 0.8, fd: 0.8, ti: [0.12, 0.07 * an * Math.max(0, -Math.sin(pa)), -0.16 * an * Math.cos(pa), 0], td: [-0.12, 0.07 * an * Math.max(0, Math.sin(pa)), 0.16 * an * Math.cos(pa), 0] }); C.escalera({ x: X0 + 0.2, y: 0.9, z: 1.32, rz: 1.5708, esc: 0.66 });
    C.tio({ x: 1.12, z: 0.6, ry: -0.3, bw: 0.26, bc: 0.13, bd: 0.04, cejaA: 0.7, my: sor ? 0.7 : 0, mx: -0.4, mi: [0.3, 0.98, 0.2], md: [-0.4, 1.62 + 0.05 * Math.sin(s * 11), 0.22], dd: [0.25 * Math.sin(s * 11), 1, 0], pd: [0, 0, 1], fd: 0 });
  }
};

// 5 · Pantalla para captura (la tabla va en 2D). Debajo, él: abre la cremallera de un cojín (un mando, un calcetín, una moneda) · le cae un fajo: va a sentarse encima… y se queda en el aire · señala la tabla.
const E5 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, g = e.seg[0], m = g.marcas, D = e.fin - e.ini - 0.3, TU = m[0] - 0.06, TL = m[1] + 0.56, TS = m[2] - 0.52, TN = m[2] + 0.04, TR = m[3] + 0.0, en = rebote(tramo(s, 0.04, 0.28)); X.sombra(2.6, 0, 0.8, 0.2); C.tablon(); camara(W, [[0.03 * Math.sin(s * 0.8), 1.5, 4.0], [0, 1.36, 0]], sacude(s, [[TL + 0.02, 0.02]]));
  const u = suave(tramo(s, TU, TU + 0.3)), co = s < TL - 0.3, sa = tramo(s, TS, TS + 0.3), ai = s > TS && s < TN + 0.5, ap = suave(tramo(s, TN + 0.5, TN + 0.72)), xP = s < TS ? -0.26 : lerp(-0.26, 0.3, suave(sa)) - 0.72 * ap, yP = -1.0 * (1 - en) + (s < TL ? 0.03 * Math.abs(Math.sin(s * 7)) : ai ? 0.3 * Math.sin(Math.min(1, sa) * PI3 / 2) + 0.012 * Math.sin(s * 40) * (s > TN ? 1 : 0) : 0.3 * (1 - ap) * (s > TS ? 1 : 0)), q3 = s > TR ? 1 : 0;
  const Q = C.pie({ x: xP, y: yP, z: 0.3, esc: 0.72, mof: 0.08, cre: 0.6, alto: 0.15, bc: 0.06, tira: 0.98, abre: ai && s > TN ? 1.3 : 1.0 * F.parpadea(t, 0.4), ojoG: ai && s > TN ? 1.2 : 1.05, pup: ai && s > TN ? 0.5 : 1, mx: co ? 0.6 : ai ? (s > TN ? 0 : Math.sin(s * 14) * 0.9) : q3 ? 0.2 : 0.4, my: co ? -0.3 : ai ? 0 : q3 ? 0.8 : -0.3, cejaA: 0.8, cejaT: ai && s > TN ? -0.5 : 0, lado: 0.03 * Math.sin(s * 5), mi: co ? [0.78, 0.5 + 0.02 * Math.sin(s * 9), 0.3] : q3 ? [0.56, 0.86, 0.2] : [0.62, 0.24, 0.3], di: co ? [0.8, 0.3, 0] : q3 ? [0, 1, 0] : [0, -1, 0.2], pi: co ? [0, -1, 0.2] : [0, 0, 1], fi: co ? 0.6 : q3 ? SENA : 0.4, md: [-0.6, 0.24, 0.3] });
  if (co || s < TL) { const sl = 1 - tramo(s, TL - 0.3, TL); C.cojin({ x: 0.52, y: 0.12 - 1.2 * (1 - en) - 0.9 * (1 - sl), z: 0.42, u, rz: 0.05 * Math.sin(s * 9), esc: 0.86 }); [[0, 0.0, 0.42], [1, 0.12, -0.36], [2, 0.24, 0.1]].forEach(([i, d, dx]) => { const a = s - TU - 0.24 - d; if (a < 0 || sl < 1) return; const v = Math.min(a, 0.62), y = 0.5 + 2.2 * v - 3.4 * v * v; C.trasto(i, { x: 0.52 + dx * v * 1.5, y: Math.max(0.09, y), z: 0.5 + 0.3 * v, rz: a < 0.62 ? a * 8 * (i % 2 ? 1 : -1) : 1.2 * (i % 2 ? 1 : -1), rx: i === 2 ? (a < 0.62 ? a * 12 : -1.5) : 0, esc: 0.9 }); }); }
  if (s > TL - 0.2) { const v = tramo(s, TL - 0.2, TL), h = q3 ? 0 : 0; for (let i = 0; i < 3; i++) C.fajo(0.32 + 0.02 * i, lerp(1.6, 0.05, v * v) + 0.088 * i, 0.34, 0, 0.1 * i, 0, 1.15); F.humo(s, TL, [0.32, 0.05, 0.5], 0.4, 7); }
};

// 6 · Vaciando la casa: GRANDPA'S HOUSE. Suelta la última caja y se deja caer en el sofá. Busca dónde poner los pies… El reposapiés, con los mofletes a reventar, mira a cámara. Los pies bajan: el fotograma 0.
const E6 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, D = e.fin - e.ini, TC = D - 1.02, TB = 0.86, TS = 1.42, TM = 2.42, q = s - D;
  if (s < TC) {
    const pa = s * 8, an = s < TB ? 1 : 0, u = suave(tramo(s, 0, TB)), se = tramo(s, TS - 0.24, TS), b = s - TS, gol = b > 0 ? Math.exp(-b * 7) * Math.cos(b * 22) : 0, ve = s > TM; C.sala({ casa: 1 }); X.sombra(2.6, 0, 0.8, 0); camara(W, via(s, [[0, [0.1, 1.1, 3.9], [0, 0.86, -0.1]], [TS, [0.04, 0.98, 3.5], [0, 0.8, -0.1], 'r'], [TM - 0.2, [0.0, 0.9, 3.2], [0, 0.72, 0.0], 'r'], [TM + 0.12, [0, 0.56, 2.15], [0, 0.46, 0.4]], [TC, [0, 0.52, 2.0], [0, 0.44, 0.4], 'r']]), sacude(s, [[TB + 0.02, 0.03], [TS, 0.03]]));
    const x = lerp(1.7, 0.45, u), P = se > 0 ? mezcla([0.45, 0, 0.1], [0, -0.16, -0.8], suave(se)) : [x, 0, 0.1]; C.tio(J(se >= 1 ? TIOS : {}, { x: P[0], y: P[1] + (b > 0 ? 0.08 * gol : se > 0 ? 0.3 * Math.sin(se * PI3) : 0.03 * an * Math.abs(Math.sin(pa))), z: P[2], ry: an ? -0.9 : 0, incl: an ? -0.08 : 0, cab: [b > 0 && b < 0.9 ? -0.3 : ve ? 0.24 : 0, 0, 0], abre: b > 0 && b < 0.9 ? 0.2 : ve ? 1 : 0.6, my: ve ? -0.9 : 0, cejaA: ve ? 0.8 : 0, cejaT: b < 0.9 ? -0.4 : 0, bw: 0.18, bu: b > 0 && b < 0.7 ? 0.02 : 0, bd: b > 0 && b < 0.7 ? 0.09 : 0, bc: ve ? 0.08 : -0.02, mi: an ? [0.24, 0.98, 0.42] : b > 0 ? [0.5, 0.86, 0.2] : [0.36, 0.7, 0.1], md: an ? [-0.24, 0.98, 0.42] : b > 0 ? [-0.5, 0.86, 0.2] : [-0.36, 0.7, 0.1], di: an ? [-0.4, 0, 1] : [0, -0.4, 1], dd: an ? [0.4, 0, 1] : [0, -0.4, 1], pi: an ? [-1, 0, 0] : [0, -1, 0], pd: an ? [1, 0, 0] : [0, -1, 0], fi: 0.3, fd: 0.3 }, se >= 1 ? {} : { ti: [0.13, 0.08 * an * Math.max(0, Math.sin(pa)), 0.18 * an * Math.cos(pa), 0], td: [-0.13, 0.08 * an * Math.max(0, -Math.sin(pa)), -0.18 * an * Math.cos(pa), 0] }));
    if (s < TB + 0.5) { const v = tramo(s, TB, TB + 0.16), H = [x - 0.34, 0.86, 0.36]; C.cajaS({ x: lerp(H[0], 0.98, v), y: lerp(H[1], 0.02, v * v), z: lerp(H[2], 0.5, v), ry: lerp(-0.9, -0.3, v) }); F.humo(s, TB + 0.15, [0.98, 0.04, 0.8], 0.4, 7); } else C.cajaS({ x: 0.98, y: 0.02, z: 0.5, ry: -0.3 });
    C.pie({ z: PZ, esc: lerp(0.62, PE, suave(tramo(s, TM - 0.2, TM + 0.12))), mof: 1, abre: ve ? 1.3 : 1.05 * F.parpadea(t, 1.1), ojoG: ve ? 1.2 : 1.05, pup: ve ? 0.5 : 0.9, mx: s < TB ? 0.6 : ve ? 0 : b > 0 ? 0 : 0.3, my: s < TS || ve ? 0 : 0.6, cejaA: ve ? 1.2 : 0.7, cejaT: ve ? -0.6 : -0.2, lado: ve ? 0.01 * Math.sin(s * 50) : 0, mi: [0.62, 0.2, 0.3], md: [-0.62, 0.2, 0.3] });
  } else { X.sombra(1.9, 0, 0.5, 0.2); camara(W, mezcla2([[0, 0.44, 2.0], [0, 0.5, 0.3]], CAM0, suave(tramo(q, -1.02, -0.3)))); salon0(C, K, q); }
};

// ——— efectos de sonido; todos salen de las marcas (las mismas cuentas que en las escenas). El hilo: una melodía de caja de música que suena con el abuelo, se queda sin la última nota cuando falta, y la encuentra al abrirse la cremallera ———
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, D: e.fin - e.ini - 0.3, F: e.fin - e.ini, M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res), ini: e.seg[0].ini, v: e.seg[0].ini + e.seg[0].dur })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { const { M: m } = a[0], TR = m[1] - 0.02, TB = TR + 0.5, TS = m[2] - 0.02, TZ = m[3] - 0.12, TD = m[3] + 0.26; pon(0, 0.0, 'pie-baja', 0.12); pon(0, 0.32, 'pie-pof', 0.46); pon(0, 0.42, 'pie-titulo', 0.3); pon(0, 1.17, 'pie-plap', 0.13); pon(0, 1.54, 'pie-aspira', 0.15); pon(0, 2.03, 'pie-cierra', 0.24); pon(0, 2.2, 'pie-silbido', 0.04); pon(0, TR, 'pie-rodillo', 0.08); pon(0, TB, 'pie-bomba', 0.14); pon(0, TS, 'pie-pip', 0.12); pon(0, TS + 0.12, 'pie-sorbe', 0.08); pon(0, TZ - 0.01, 'pie-abre', 0.25); pon(0, TD + 0.02, 'pie-brillo', 0.1); }
  { const { M: m, D } = a[1], TS = m[0] - 0.06, TN = TS + 0.26, TG = m[1] - 0.02, TT = m[2] - 0.16, TA = m[3] - 0.06; pon(1, 0, 'whoosh', 0.14); pon(1, TS - 0.01, 'pie-sello', 0.46); pon(1, TN + 0.02, 'pie-no', 0.05); pon(1, TG, 'pie-gota1', 0.19); pon(1, TG + 0.2, 'pie-gota2', 0.14); pon(1, TT - 0.04, 'pie-lluvia', 0.1, D + 0.02); pon(1, TA - 0.42, 'pie-ah', 0.18); pon(1, TA - 0.01, 'pie-achis', 0.21); }
  { const { D } = a[2]; pon(2, 0, 'pie-lluvia', 0.14, D); pon(2, 0.28, 'pie-cubo', 0.2); pon(2, 0.16, 'pie-pasos-agua', 0.16, D); }
  { const { M: m } = a[3], TS = 0.92, TV = m[0] - 0.08, TF = m[1] - 0.04, TI = m[2] - 0.08; pon(3, 0.02, 'pie-melodia', 0.08, TV + 0.1); pon(3, 0.62, 'pie-cierra', 0.13); pon(3, TS, 'pie-shh', 0.12); pon(3, TS + 0.3, 'pie-taconazo', 0.2); pon(3, TV - 0.01, 'pie-apaga', 0.24); pon(3, TV + 0.12, 'pie-melodia-sola', 0.11, TF + 0.2); pon(3, TF - 0.03, 'pie-furgo', 0.24); pon(3, TF + 0.24, 'pie-mmmf', 0.11); pon(3, TI + 0.05, 'pie-mmmf', 0.06); }
  { const { M: m, ini } = a[4], T2 = 2.42, TX = ini - 0.06, TU = m[1] - 0.12; pon(4, 1.22, 'pie-melodia-fin', 0.3); pon(4, 1.42, 'pie-suelta', 0.26); pon(4, 2.05, 'pie-abre-lenta', 0.3); pon(4, T2 + 0.02, 'pie-suspiro', 0.26); pon(4, T2 - 0.06, 'pie-fajos', 0.22); pon(4, 2.72, 'pop', 0.14); pon(4, 2.86, 'pie-notita', 0.16); pon(4, 3.04, 'pie-abrazo', 0.2); pon(4, TX - 0.04, 'whoosh', 0.12); pon(4, TX + 0.06, 'pie-escalera', 0.16); pon(4, TU - 0.12, 'pie-martillos', 0.15); pon(4, m[2] - 0.04, 'pie-tachan', 0.16); }
  { const { M: m } = a[5], TU = m[0] - 0.06, TL = m[1] + 0.56, TS = m[2] - 0.52, TN = m[2] + 0.04; pon(5, 0, 'pie-tabla', 0.2); [0, 1, 2, 3, 4].forEach(i => pon(5, 0.4 + 0.24 * i, 'pop', 0.07)); pon(5, TU, 'pie-abre', 0.15); pon(5, TU + 0.24, 'pie-trastos', 0.13); pon(5, TL - 0.02, 'pie-fajo', 0.26); pon(5, TS, 'pie-salta', 0.12); pon(5, TN, 'pie-frena', 0.1); pon(5, m[4] - 0.04, 'pie-ding', 0.1); }
  { const { D, F } = a[6]; pon(6, 0.02, 'pie-pasos', 0.24, 0.84); pon(6, 1.0, 'pie-caja-suelta', 0.3); pon(6, 1.41, 'pie-sofa', 0.28); pon(6, 2.42, 'pie-uhoh', 0.26); pon(6, F - 1.04, 'whoosh', 0.16); }
  return g;
};

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar(); W.F.empieza(); W.V.empieza(); W.G.empieza(); W.PIE.empieza(t); [E0, E1, E2, E3, E4, E5, E6][k](t, s, e, W, X, W.F, W.PIE, W.G, W.V); W.PIE.acaba(); W.G.acaba(); W.V.acaba(); W.F.acaba(); X.cierra();
};

const pildoras = { 'en-grandpas-footstool': pildora3d({ slug: 'en-grandpas-footstool', cuenta: 'en', voz: VOZ_ELEVEN,
  T: { en: { titulo: '$43,170 in Grandpa’s footstool', guion: GUION } },
  fijo: () => '<div class="hud i fmt">TRUE STORY</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
  cssExtra: CSS, scriptExtra: 'const SIN_TABLERO = 1, PI3 = Math.PI;\n' + PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + VIV.SCRIPT + '\n' + GEM.SCRIPT + '\n' + CAR.SCRIPT + '\n' + PIE.SCRIPT + '\n' + COMUN + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ["E5", E5], ["E6", E6]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
  escenas: ESCENAS, tres: TRES, golpes, cola: 2.2, corte2d: 'seco', sonidos: { escena: null }, pausas: { 2: { dur: 0.8 }, 4: { dur: 3.7 } }, texto: { en: TEXTO } }) };
module.exports = { pildoras, GUION, PALABRAS };
