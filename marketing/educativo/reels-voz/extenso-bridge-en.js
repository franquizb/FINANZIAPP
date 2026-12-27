// Formato extenso (≈36 s) · @finanziapp (EE. UU.), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js + _vivos3d.js + _gemelos3d.js + _cara3d.js + _puente3d.js). Sale el domingo 10-ene-2027, 11:00 de Nueva York.
// en-bridge-for-sale · «This guy sold the Brooklyn Bridge. Fifty thousand dollars.» HISTORIA REAL. Guion, fuentes, cuentas y portada: guiones/2027-01-en-bridge-for-sale.md.
// Voz: VOZ_ELEVEN (Jon), sin tocar sus ajustes; tomas grabadas el 25-dic-2026. El puente que se despierta de mal humor («NOT FOR SALE.»), la mano del guante blanco, el cheque de 150 $ y la casita del porche: _puente3d.js.
//
// Fuentes (leídas el 25-dic-2026):
// - The New York Times, 8-7-1928, p. 21 (transcrito por Barry Popik): «he sold the Brooklyn bridge in 1901, for which he was convicted of grand larceny and served two and a half years in Sing Sing». Y 18-12-1928, p. 33: «FORGER GETS LIFE TERM».
// - Asbury Park Press, 29-6-1928, p. 1 (citado por Peter Jensen Brown, 2020): «he "sold" the Brooklyn bridge for $50,000 […], and two weeks later sold it again for $25,000». Los diarios de Brooklyn dicen que lo vendió UNA vez: por eso «one newspaper swore».
// - Dean Jobb, CrimeReads, 15-4-2024: «The bogus check he tried to cash in 1928 was for a measly $150.»
// - FBI, aviso I-061626-PSA (16-6-2026): «Criminals create fake identifications» · «Check if your County Recorder, Register of Deeds […] offer notification services and send an automated email or text when a legal document is recorded using your name.» https://www.ic3.gov/PSA/2026/PSA260616
// - Florida Statutes, s. 28.47 (gratis en todos los condados) · NYC Department of Finance: «There are no fees to register or to receive a notification».
// - La perpetua no fue por el puente: fue por el cheque y por ser su cuarta condena. Nada de reírse de quienes «compraron» el puente. «In a lot of places», no en todas.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), VIV = require('./_vivos3d'), GEM = require('./_gemelos3d'), CAR = require('./_cara3d'), BRI = require('./_puente3d');

// ——— cuentas ———
cuadra('«half off»: 25.000 $ es la mitad de 50.000 $', 50000 / 2, 25000);
cuadra('domingo 10/1/2027', new Date(Date.UTC(2027, 0, 10)).getUTCDay(), 0);

const TEXTO = `This guy sold the Brooklyn Bridge. Today they'd sell your house. 🌉

True story. George C. Parker (the papers also called him William McCloundy) “sold” the bridge in 1901 and did two and a half years in Sing Sing for it. One New Jersey paper said he got $50,000 and, two weeks later, sold it again for $25,000. The Brooklyn papers counted one sale.

“Twice a week for thirty years”? That part's a legend.

What sank him was a bad check for $150, in 1928. With his record, New York law back then made life in prison automatic. He died there.

Nobody buys bridges anymore. The FBI warns that criminals use fake IDs and forged papers to sell homes and land that aren't theirs, and some owners had no idea until it was done. In New York City, 37 suspicious filings went to the sheriff in one year. 17 were in Brooklyn.

What you can do today:
1️⃣ Search your county's name + “property fraud alert.”
2️⃣ Sign up with your name and address.
3️⃣ Get an alert you don't recognize? Call the recorder's office that same day.

An alert doesn't stop the fraud. It tells you early. It's free in every Florida county (by law) and in New York City. Anywhere else, ask your county before you pay anyone for it.

Already happened? ic3.gov

Send this to whoever owns the house you grew up in. 🏡

Sources: The New York Times (July 8 and Dec 18, 1928); Asbury Park Press (June 29, 1928), via Peter Jensen Brown; Dean Jobb, CrimeReads (2024); FBI, PSA I-061626; Florida Statutes § 28.47; NYC Department of Finance.

Educational only, not financial or legal advice.

#truestory #homeowners #deedfraud #brooklynbridge #finanziapp`;

const GUION = [
  [0, 'This guy *sold the Brooklyn Bridge*. §*{{$50,000|Fifty thousand dollars}}*.'],
  [1, 'One newspaper §swore §he did it *twice*. §The second time, §*half off*.'],
  [2, 'He did §{{2½ years|two and a half years}} for it. §What finally sank him §was a *bad check*. §*{{$150|A hundred and fifty bucks}}*. §He got *life*.'],
  [3, 'Nobody’s buying *bridges* anymore. §Now §they sell *your house*. §Fake *ID*, §fake *deed*, §and you’re the *last to know*.'],
  [4, 'So ask your county §about *deed alerts*: §if somebody §files papers §on your place, §you get an *email*. §In a lot of places, §it’s *free*.'],
  [5, 'Send this §to whoever owns §the house §you *grew up in*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 80 y 120 palabras', PALABRAS >= 80 && PALABRAS <= 120, true);
const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .ano { position: absolute; left: 50%; top: 1400px; transform: translateX(-50%); padding: 4px 38px 10px; border-radius: 22px; background: rgba(8,12,26,.86); border: 4px solid rgba(255,236,190,.85); color: #ffecbe; font-size: 104px; line-height: 1.1; font-weight: 900; letter-spacing: .02em; font-variant-numeric: tabular-nums; white-space: nowrap; opacity: 0; }
  .boc { position: absolute; left: 50%; top: 500px; background: #fff; border: 9px solid #141b2c; border-radius: 46px; padding: 8px 34px 16px; color: #141b2c; font-size: 78px; line-height: 1.04; font-weight: 900; letter-spacing: -.025em; white-space: nowrap; text-align: center; opacity: 0; box-shadow: 0 10px 34px rgba(0,0,0,.35); --x: 50%; }
  .boc::after { content: ''; position: absolute; left: var(--x); bottom: -30px; width: 42px; height: 42px; background: inherit; border-right: 9px solid #141b2c; border-bottom: 9px solid #141b2c; transform: translateX(-50%) skewX(12deg) rotate(45deg); border-radius: 0 0 10px 0; }
  .tab { position: absolute; left: 44px; right: 44px; top: 478px; background: linear-gradient(180deg, #0f7a4a, #0a5a38); border: 9px solid #ffffff; border-radius: 42px; padding: 18px 34px 24px; color: #fff; box-shadow: 0 24px 80px rgba(0,0,0,.5); opacity: 0; }
  .tab h2 { margin: 0 0 6px; font-size: 106px; line-height: 1; font-weight: 900; letter-spacing: -.03em; text-align: center; white-space: nowrap; }
  .fi { display: flex; align-items: center; gap: 22px; padding: 9px 0; border-top: 4px solid rgba(255,255,255,.28); opacity: 0; }
  .fi u { text-decoration: none; flex: 0 0 74px; height: 74px; border-radius: 50%; background: #ffffff; color: #0a5a38; font-size: 52px; font-weight: 900; display: flex; align-items: center; justify-content: center; }
  .fi b { font-size: 50px; line-height: 1.1; font-weight: 800; letter-spacing: -.02em; } .fi b em { font-style: normal; color: #ffe45e; font-weight: 900; }
  .tab p { margin: 6px -6px 0; padding: 10px 14px 12px; border-radius: 20px; background: rgba(0,0,0,.24); text-align: center; font-size: 36px; line-height: 1.2; font-weight: 700; letter-spacing: -.01em; opacity: 0; } .tab p em { font-style: normal; color: #ffe45e; font-weight: 900; }
`;
const T5 = 'translateX(-50%)', caj = (cls, txt, st, dt) => `<div class="${cls}" data-t="${dt == null ? T5 : dt}"${st ? ` style="${st}"` : ''}>${txt}</div>`;
const ESCENAS = [
  // 0 · Gancho (nada encima: todo está en el mundo)
  { html: () => '', anim: function () {} },
  // 1 · Las rebajas
  { html: () => '', anim: function () {} },
  // 2 · El cheque
  { html: () => '', anim: function () {} },
  // 3 · Hoy: los años que vuela la etiqueta y el grito tapado
  { html: () => '<div class="ano">1928</div>' + caj('boc b1', 'NOT FOR SALE!', 'left:96px;top:1010px;font-size:84px;--x:46%', ''), anim: function (s, e, el) { const m = e.seg[0].marcas, a = el.querySelector('.ano'), u = suave(tramo(s, 1.72, 2.72)); a.textContent = Math.round(1928 + 99 * u); a.style.opacity = tramo(s, 1.56, 1.66) * (1 - tramo(s, 3.3, 3.5)); pop(el.querySelector('.b1'), s, m[4] + 0.44, 99, -3 + 2.2 * Math.sin(s * 44)); } },
  // 4 · Pantalla para captura
  { html: () => caj('boc b1', 'NOT FOR SALE!', 'left:96px;top:1010px;font-size:84px;--x:46%', '') + '<div class="tab"><h2>DEED ALERTS</h2>' + ['Search your county +<br><em>“property fraud alert”</em>', 'Sign up with your<br><em>name and address</em>', 'Someone records a deed?<br><em>You get an email.</em>'].map((t, i) => `<div class="fi f${i}"><u>${i + 1}</u><b>${t}</b></div>`).join('') + '<p><em>Free</em> in every Florida county (by law) and in New York City. <em>Ask yours.</em> Already happened? <em>ic3.gov</em></p></div>' + caj('boc b2', '📩', 'left:70px;top:1196px;font-size:92px;padding:2px 26px 8px;--x:56%', ''),
    anim: function (s, e, el) { el.style.opacity = 1; const g = e.seg[0], m = g.marcas, TA = g.ini - 0.28, b = el.querySelector('.b1'); if (s < TA) { b.style.opacity = 1; b.style.transform = 'rotate(' + (-3 + 2.2 * Math.sin(s * 44)).toFixed(2) + 'deg)'; } else b.style.opacity = 0; const tb = el.querySelector('.tab'), u = sale(tramo(s, TA, TA + 0.22)); tb.style.opacity = s < TA ? 0 : 1; tb.style.transform = 'translateY(' + (-90 * (1 - u)).toFixed(1) + 'px) scale(' + (0.95 + 0.05 * u).toFixed(3) + ')'; [0, 1, 2].forEach(i => { const f = el.querySelector('.f' + i), x = TA + 0.24 + 0.24 * i, k = sale(tramo(s, x, x + 0.18)), z = i === 2 ? tramo(s, m[4] - 0.05, m[4] + 0.12) : 0; f.style.opacity = k; f.style.transform = 'translateX(' + (-60 * (1 - k)).toFixed(1) + 'px) scale(' + (1 + 0.025 * rebote(z)).toFixed(3) + ')'; }); pop(el.querySelector('.b2'), s, m[4] + 0.02, m[6] - 0.1, -4 + 5 * Math.exp(-Math.max(0, s - m[4]) * 5) * Math.sin(s * 40)); const p = el.querySelector('p'), v = tramo(s, TA + 1.0, TA + 1.25), z = tramo(s, m[5] - 0.05, m[5] + 0.15); p.style.opacity = v; p.style.transform = 'scale(' + (0.96 + 0.04 * rebote(v)).toFixed(3) + ')'; p.style.background = 'rgba(' + Math.round(10 * z) + ',' + Math.round(40 * z) + ',0,' + (0.24 + 0.22 * z).toFixed(3) + ')'; } },
  // 5 · Envío y bucle
  { html: () => caj('boc b1', 'No new deeds 👍', 'left:250px;top:560px;font-size:74px;--x:46%', ''), anim: function (s, e, el) { const m = e.seg[0].marcas; pop(el.querySelector('.b1'), s, 0.68, m[1] - 0.06, 2); } }
];

// ——— piezas comunes de las escenas (página): el fotograma 0 (y el último), vuelos y bocadillos ———
const COMUN = `
const J = (...a) => Object.assign({}, ...a), lim2 = (v, a, b) => Math.max(a, Math.min(b, v));
const vuelo = (A, C, u, h) => [A[0] + (C[0] - A[0]) * u, A[1] + (C[1] - A[1]) * u + 4 * h * u * (1 - u), A[2] + (C[2] - A[2]) * u], mezcla2 = (P, Q, u) => P.map((v, i) => mezcla(v, Q[i], u));
function pop(el, s, a, b, rz) { if (s < a || s > b) { el.style.opacity = 0; return; } const u = rebote(tramo(s, a, a + 0.16)), f = 1 - tramo(s, b - 0.07, b); el.style.opacity = Math.min(1, tramo(s, a, a + 0.04)) * f; el.style.transform = (el.dataset.t || '') + ' rotate(' + (rz || 0) + 'deg) scale(' + (0.55 + 0.45 * u).toFixed(3) + ')'; }
// el fotograma 0: el puente duerme y una mano con guante blanco le está colgando el precio. q = 0 es el fotograma 0
const CAM0 = [[0, 1.68, 6.9], [0, 1.66, 0]], GAN = [0.68, 2.88, 0.6], HOY = [0.68, 2.02, 0.8], DORM = { abre: 0.02, cejaT: 0.05, cejaA: 0, bw: 0.13, bu: 0.02, bd: 0.05, bc: 0 };
const ronca = (q) => 0.5 + 0.42 * Math.sin(q * 3.1 - 0.4), dormido = (q) => J(DORM, { t: q, burb: ronca(q), bd: 0.03 + 0.05 * ronca(q), aplasta: 1 + 0.008 * Math.sin(q * 3.1) });
function zetas(C, q) { for (let i = 0; i < 3; i++) { const u = (((q * 0.42 + i / 3) % 1) + 1) % 1; C.zeta(i, { x: -0.55 - 0.75 * u + 0.08 * Math.sin(u * 9), y: 1.0 + 1.5 * u, z: 1.0, rz: 0.2 * Math.sin(u * 7), esc: 0.35 + 0.75 * u * Math.min(1, (1 - u) * 6) }); } }
function precio(C, q, o) { o = o || {}; const u = suave(tramo(q, -0.95, -0.1)), gi = rebote(tramo(q, 0.0, 0.33)), H = q < 0 ? vuelo([3.2, 3.6, 1.8], GAN, u, 0.1) : GAN, ba = q < 0 ? 0.25 * Math.sin(q * 9) : 0.16 * Math.exp(-q * 2.4) * Math.sin(q * 11); C.etiq(J({ x: H[0] + HOY[0] - GAN[0] - 0.1 * ba, y: H[1] + HOY[1] - GAN[1], z: H[2] + HOY[2] - GAN[2], ry: lerp(-0.66 + 0.12 * Math.sin(q * 5), -0.06, gi) + (q > 0.33 ? 0.06 * Math.sin(q * 2.3) : 0), rz: 0.4 * ba, gan: H }, o)); const sa = suave(tramo(q, 0.12, 0.5)); if (sa < 1) C.mano({ s: [H[0] + 2.1 + 0.6 * sa, H[1] + 1.5 + 0.6 * sa, H[2] + 1.4], m: [H[0] + 0.13 + 2.0 * sa, H[1] + 0.05 + 1.4 * sa, H[2] + 0.12 + 0.5 * sa], d: [-0.8, -0.35, -0.1], p: [0, 0, -1], f: sa > 0.05 ? 0.25 : [0.4, 0.7, 0.9, 1], c: [0.3, 1, 0] }); }
function duerme0(C, K, X, F, W, q) { C.bahia({ t: q }); X.sombra(3.3, 0, 1.3, 0); if (q < 0) camara(W, via(q, [[-2.1, [0.5, 1.9, 9.4], [0.25, 1.86, 0]], [0, CAM0[0], CAM0[1], 'g']])); C.puente(dormido(q)); zetas(C, q); precio(C, q); }
// «NOT. FOR. SALE.»: tres señales, tres golpes (a = segundos desde que empieza la escena 2)
function tres(C, K, X, F, W, a) { C.bahia({ dia: 1, t: a + 4 }); X.sombra(3.3, 0, 1.3, 0); const T = [0.04, 0.24, 0.46]; camara(W, via(a, [[0, [0.06, 1.66, 6.1], [0.08, 1.64, 0]], [0.5, [0, 1.6, 6.0], [0, 1.52, 0], 'r'], [0.9, [0, 1.58, 5.7], [0, 1.5, 0], 'r']]), sacude(a, T.map((x, i) => [x + 0.08, 0.07 + 0.03 * i]))); const g = T.reduce((q, x) => q + (a > x + 0.08 ? Math.exp(-(a - x - 0.08) * 14) : 0), 0);
  C.puente({ t: a, abre: 0.9, cejaA: 0.1 - 0.2 * g, cejaT: 1.05, bw: 0.25, bu: 0.02 + 0.05 * g, bd: 0.05 + 0.13 * g, bt: 0.5, bb: 0.3, bc: -0.09, half: 1, sold: 1, eriza: 0.3 * g, aplasta: 1 - 0.03 * g }); C.etiq({ x: HOY[0], y: HOY[1], z: HOY[2], ry: 0.05 * Math.sin(a * 4), rz: 0.05 * Math.sin(a * 5) + 0.06 * g, txt: '$25,000', gan: GAN });
  T.forEach((x, i) => { const u = tramo(a, x, x + 0.09); if (u > 0) C.senal3(i, { x: -0.75 + 0.75 * i, y: lerp(3.4, 0.3, u * u) + 0.05 * Math.exp(-Math.max(0, a - x - 0.09) * 12) * Math.sin((a - x) * 60), z: 1.15, rz: [0.05, -0.03, 0.04][i], esc: 0.84 }); }); for (let i = 0; i < 4; i++) C.globo(i, { x: [-1.35, -0.95, 1.42, 1.02][i], y: 2.6 + 0.4 * (i % 2) + 1.2 * a, z: 0.75, rz: 0.1 * Math.sin(a * 3 + i) }); }
// la dueña riega de espaldas y la casita, con la boca tapada, no puede avisarla (final de la 3 y principio de la 4)
function reguera(C, K, X, F, W, a, L) { C.calle({ dia: 1 }); X.sombra(2.6, 0, 1.0, 0.4); camara(W, via(a, [[0, [0.28, 1.24, 5.9], [0.24, 1.2, 0]], [L + 0.9, [0.24, 1.2, 5.2], [0.22, 1.14, 0], 'r']])); const gr = suave(tramo(a, 0.5, 0.66)), te = gr * (0.5 + 0.5 * Math.sin(a * 70)), ag = 0.02 * Math.sin(a * 5);
  C.casita({ t: a, abre: 1.3, ojoG: 1.06, pup: 0.6, mx: 0.75, my: -0.55, cejaA: 1.2, cejaT: -0.95, bw: 0.2, bd: 0.03, bc: 0, lado: 0.012 * Math.sin(a * 46) * (0.4 + gr), aplasta: 1 + 0.025 * te, rubor: 0.7, humo: 1 }); C.etiq({ x: 0.01 * Math.sin(a * 60) * gr, y: 0.86 + 0.012 * te, z: 0.82 + 0.05 * te, txt: 'SOLD', esc: 0.86, rz: -0.07 + 0.03 * Math.sin(a * 50) * gr });
  const Q = C.duena({ x: 0.84, z: 1.6, ry: 2.78, esc: 0.8, lado: 0.04 * Math.sin(a * 3.2), cab: [0.12, 0, 0.09 * Math.sin(a * 3.2)], mi: [0.36, 0.86 + ag, 0.42], di: [0, 0, 1], pi: [-1, 0, 0], fi: 0.9, md: [-0.32, 0.8, 0.1], dd: [0, -1, 0.2], fd: 0.4 }), h = Q.punto('mi'); C.regadera({ x: h[0] + 0.1, y: h[1] - 0.02, z: h[2] - 0.05, ry: 0.5, rz: -0.5 + ag * 2, esc: 0.95 }); C.flores({ x: 1.12, z: 0.86, ry: 0.1, esc: 0.9 }); for (let i = 0; i < 16; i++) { const u = (a * 2.3 + i / 16) % 1; K.gota(K.AGU, h[0] + 0.36 + 0.12 * u + 0.05 * (K.rd(i, 1) - 0.5), h[1] - 0.12 - 0.62 * u * u, h[2] - 0.2 - 0.12 * u + 0.08 * (K.rd(i, 2) - 0.5), { esc: 0.6, rz: 0.3 }); } }
`;
// 0 · Gancho: el puente duerme y una mano con guante blanco le cuelga el precio: $50,000 · 0,90 abre UN ojo · 1,30 ¡PAM! SOLD en la frente · se mira en el río y se lo lee del revés, se le erizan los cables: NOT FOR SALE. · 2,60 ¡plas! HALF OFF!
const E0 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, D = e.fin - e.ini - 0.3, TE = 0.88, TS = 1.3, TR = 1.7, TV = 2.1, TN = 2.2, TH = 2.6, rio = suave(tramo(s, TR, TR + 0.14)) * (1 - suave(tramo(s, TV, TV + 0.12)));
  camara(W, mezcla2(via(s, [[0, CAM0[0], CAM0[1]], [TE - 0.06, [0, 1.68, 6.72], [0, 1.66, 0], 'r'], [TE + 0.1, [-0.42, 1.62, 4.7], [-0.36, 1.56, 0], 'g'], [TS - 0.1, [-0.42, 1.62, 4.55], [-0.36, 1.56, 0], 'r'], [TS + 0.04, [0, 1.74, 6.5], [0, 1.72, 0], 'g'], [TR, [0, 1.74, 6.3], [0, 1.72, 0], 'r'], [TV, [0, 1.62, 6.9], [0, 1.6, 0], 'r'], [D + 0.3, [0, 1.64, 6.5], [0, 1.62, 0], 'r']]), [[0, 2.5, 5.0], [0, 0.5, 1.1]], rio), sacude(s, [[0.34, 0.05], [TS, 0.17], [TN + 0.04, 0.06], [TH, 0.12]]));
  if (s < TE) { duerme0(C, K, X, F, W, s); return; }
  C.bahia({ t: s }); X.sombra(3.3, 0, 1.3, 0); precio(C, s);
  const gE = Math.exp(-(s - TE) * 9) * Math.cos((s - TE) * 34), gS = s > TS ? Math.exp(-(s - TS) * 9) * Math.cos((s - TS) * 36) : 0, gH = s > TH ? Math.exp(-(s - TH) * 9) * Math.cos((s - TH) * 36) : 0, uno = s < TS - 0.02, ab = sale(tramo(s, TE, TE + 0.12)), er = rebote(tramo(s, TR + 0.16, TR + 0.34)), en = suave(tramo(s, TV, TV + 0.14)), ca = rebote(tramo(s, TN - 0.05, TN + 0.13));
  C.puente(J(uno ? { abre: lerp(0.02, 1.2, ab), guina: -1, ojoG: 1 + 0.1 * Math.max(0, gE), mx: suave(tramo(s, TE + 0.12, TE + 0.24)) * 0.95, my: -0.05, cejaA: 0.8 * ab, cejaT: 0.3 * ab, bw: 0.12, bd: 0.01, bc: -0.02 } : s < TR + 0.02 ? { prieto: s < TS + 0.1 ? 1 : 0, abre: 1.25, ojoG: 1.1, pup: 0.6, my: 1, cejaA: 1.2, cejaT: -0.2, bw: 0.12, bu: 0.05, bd: 0.09, bc: 0 } : { abre: lerp(1.2, 0.86, en), ojoG: lerp(1.08, 1, en), pup: 0.8, my: s < TV + 0.02 ? -1 : s > TH && s < TH + 0.22 ? 0.9 : 0.0, prieto: s > TH && s < TH + 0.1 ? 1 : 0, cejaA: lerp(1, 0.1, en), cejaT: lerp(-0.1, 1.0, en), bw: lerp(0.1, 0.27, en), bu: 0.02 + 0.03 * en * (s < TH ? Math.exp(-(s - TN) * 3) : 0.2), bd: 0.03 + 0.07 * en * (s < TH ? 1 : 0.2), bt: 0.55, bb: 0.35, bc: lerp(0, -0.1, en) }, { t: s, sold: s > TS ? 1 : 0, half: s > TH ? rebote(tramo(s, TH - 0.01, TH + 0.12)) : 0, eriza: er * (1 - 0.72 * suave(tramo(s, TN + 0.1, TH))) + 0.5 * Math.max(0, gH), aplasta: 1 - 0.06 * gS - 0.04 * gH, lado: 0.03 * gH, cart: ca > 0.01 ? 'NOT FOR SALE.' : null, cu: Math.min(1, ca), ce: 0.6 + 0.4 * ca, crz: 0.03 * Math.sin(s * 9), burb: 0 }));
  F.chispas(s, TE, [0.3, 0.8, 1.0], 0.9, 12);
  // el reflejo, boca abajo
  C.reflejo(rio, s, { z: 1.5, esc: 1.15 });
  // el sello, con su guante: viene desde la cámara y se va
  { const u = tramo(s, TS - 0.17, TS), v = tramo(s, TS + 0.03, TS + 0.2), z = lerp(3.9, 0.64, u * u) + 2.6 * v * v; if (u > 0 && v < 1) { const x = 0.9 * v * v, y = 2.42 + 1.2 * v * v; C.tampon({ x, y, z, ry: 0.3 * v }); C.mano({ s: [1.7 + x, y + 0.6, z + 2.0], m: [x + 0.02, y, z + 0.62], d: [-0.3, 0.2, -1], p: [-1, 0, 0], f: 0.9, c: [1, 0.3, 0] }, 1); } F.humo(s, TS, [0, 2.42, 0.8], 1.0, 10); }
  // la pegatina: un manotazo
  { const u = tramo(s, TH - 0.14, TH), v = tramo(s, TH + 0.06, TH + 0.28), a = s < TH ? 1 - u * u : v * v; if (u > 0 && v < 1) C.mano({ s: [2.9, 3.6, 2.6], m: [0.35 + 2.1 * a, 2.42 + 0.9 * a, 0.86 + 0.9 * a], d: [-0.9, 0.3, 0], p: [0, 0, -1], f: 0.02, c: [0.2, 1, 0.4] }, 1); F.chispas(s, TH, [0.1, 2.4, 1.0], 1.6, 18); }
};

// 1 · LAS REBAJAS. Un periódico de 1928 gira y se planta: HE SOLD THE BRIDGE TWICE! · y el puente, de rebajas: globos, cupones, «2 FOR 1». Una cabina de peaje con patas se instala tan contenta; él la manda al río de un papirotazo · la etiqueta da la vuelta: $25,000.
const E1 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, TP = m[1] + 0.2, TB = TP + 0.16, TF = m[2] + 0.52, TA = TF + 0.52, TM = m[3] + 0.03;
  C.bahia({ dia: 1, t: s }); X.sombra(3.3, 0, 1.3, 0); camara(W, via(s, [[0, [0, 1.66, 7.1], [0, 1.64, 0]], [TP, [0, 1.66, 7.0], [0, 1.64, 0], 'r'], [TP + 0.5, [-0.44, 1.64, 6.5], [-0.42, 1.6, 0], 'g'], [TF + 0.05, [-0.46, 1.58, 6.2], [-0.42, 1.5, 0], 'r'], [TA, [-0.1, 1.75, 6.9], [-0.04, 1.42, 0.3], 'g'], [TM + 0.1, [0.1, 1.68, 6.2], [0.12, 1.66, 0], 'g'], [D + 0.3, [0.06, 1.66, 6.1], [0.08, 1.64, 0], 'r']]), sacude(s, [[0.4, 0.04], [TB, 0.05], [TF, 0.07], [TM + 0.12, 0.04]]));
  const ab = suave(tramo(s, m[2] + 0.02, m[2] + 0.2)), pe = suave(tramo(s, TF - 0.26, TF - 0.06)), go = tramo(s, TF - 0.06, TF), vu = suave(tramo(s, TF + 0.1, TF + 0.4)), gF = s > TF ? Math.exp(-(s - TF) * 8) : 0, PB = [-1.36, 0.985, 0.34];
  const MD = s < TF - 0.26 ? [-1.3, 0.35, 0.8] : s < TF - 0.06 ? mezcla([-1.3, 0.35, 0.8], [-1.95, 1.75, 0.75], pe) : s < TF ? mezcla([-1.95, 1.75, 0.75], [-1.5, 1.32, 0.62], go) : mezcla([-1.15, 1.2, 0.95], [-1.3, 0.35, 0.8], vu);
  C.puente({ t: s, abre: s > TM ? 0.95 : lerp(0.52, 0.72, ab), mx: s > TF + 0.1 && s < TM - 0.1 ? -0.3 : s > TM ? 0.85 : -0.95 * ab, my: s > TF + 0.1 && s < TM - 0.1 ? -0.9 : s > TM ? -0.1 : -0.25 * ab, cejaA: s > TM ? 0.6 : 0.1, cejaT: s > TM ? 0.9 : lerp(0.5, 0.75, ab), bw: 0.22, bu: 0.012, bd: s > TM ? 0.05 : 0.012, bc: -0.07, half: 1, sold: 1, manos: s > TF - 0.28 && s < TF + 0.42 ? 1 : 0, mi: [1.3, 0.2, 0.7], md: MD, dd: s < TF - 0.06 ? [0.3, 1, 0] : s < TF ? [0.4, -0.2, 0.9] : [0.7, -0.3, 0.6], pd: [0.3, -0.2, 1], fd: s < TF - 0.02 ? [0.9, 0.9, 0.9, 0.9] : 0.05, largo: 1.6, aplasta: 1 - 0.03 * gF, lado: -0.02 * gF });
  // la etiqueta: gira y sale a mitad de precio
  const gi = suave(tramo(s, TM - 0.05, TM + 0.26)); C.etiq({ x: HOY[0], y: HOY[1], z: HOY[2], ry: -0.06 + 6.2832 * gi + 0.05 * Math.sin(s * 2.3), rz: 0.05 * Math.sin(s * 3), txt: gi > 0.5 ? '$25,000' : '$50,000', gan: GAN }); { const u = tramo(s, TM - 0.24, TM - 0.05), v = tramo(s, TM + 0.02, TM + 0.24), a = s < TM ? 1 - u * u : v * v; if (u > 0 && v < 1) C.mano({ s: [3.0, 2.6, 2.6], m: [1.3 + 1.6 * a, 1.5 + 0.5 * a, 1.0 + 0.6 * a], d: [-0.9, 0.2, 0], p: [0, 0.3, -1], f: 0.3, c: [0.2, 1, 0.3] }); }
  // globos, cupones y la banda
  if (s > TP - 0.2) { for (let i = 0; i < 6; i++) { const a = s - TP + 0.2 + 0.12 * i, x = [-1.35, -0.95, 1.42, 1.02, -1.55, 1.6][i]; C.globo(i, { x: x + 0.05 * Math.sin(a * 3 + i), y: 0.6 + [1.5, 2.0, 1.6, 2.1, 1.0, 1.1][i] * sale(Math.min(1, a / 0.8)) + 0.16 * a, z: 0.75 + 0.1 * (i % 3), rz: 0.1 * Math.sin(a * 3 + i * 2), esc: 1.0 }); } for (let i = 0; i < 20; i++) { const v = 0.9 + 0.7 * K.rd(i, 5), y = 4.0 - ((s - TP + 3 * K.rd(i, 2)) * v) % 4.2, x = -1.7 + 3.4 * K.rd(i, 1) + 0.12 * Math.sin(s * 4 + i); if (y < 0 || (Math.abs(x) < 1.15 && y > 0.7 && y < 2.75)) continue; C.cupon(x, y, 1.0 + 0.5 * K.rd(i, 3), s * 3 * (K.rd(i, 6) - 0.3) + i, s * 4 * (K.rd(i, 7) - 0.5) + i * 2, i, 0.85); } }
  { const u = rebote(tramo(s, TB - 0.12, TB + 0.06)); if (u > 0.01) C.banda({ x: -0.02, y: 0.26 + 0.6 * (1 - u), z: 1.0, rz: -0.07 + 0.02 * Math.sin(s * 6), esc: 0.7 + 0.3 * u }); }
  // la cabina de peaje, con patas
  if (s > TP) { const an = tramo(s, TP + 0.02, m[2] - 0.12), a = s - TF; if (a < 0) C.peaje({ x: lerp(-3.1, PB[0], suave(an)), y: PB[1] + 0.05 * Math.abs(Math.sin(s * 26)) * (an < 1 ? 1 : 0), z: PB[2], ry: 0.2, corre: an < 1 ? s * 26 : null, barra: 1.35 * (1 - rebote(tramo(s, m[2] - 0.1, m[2] + 0.12))), abre: 1.15, mx: an < 1 ? 0.6 : s > TF - 0.25 ? 0.9 : 0.1, my: s > TF - 0.25 ? 0.7 : 0, feliz: an >= 1 && s < TF - 0.27 ? 1 : 0, esc: 1.05 }); else if (a < TA - TF) { const u = a / (TA - TF), P = vuelo(PB, [-0.85, -0.05, 2.9], u, 1.15); C.peaje({ x: P[0] - 0.7 * Math.sin(u * PI3) * 0.4, y: P[1], z: P[2], rz: a * 14, rx: a * 7, corre: s * 40, barra: a * 9, abre: 1.3, pup: 0.5, esc: 1.05 }); } C.splash(s, TA, [-0.85, 0.02, 2.9], 1.1); }
  // el periódico
  if (s < TP + 0.22) { const u = Math.min(1, s / 0.4), k = Math.pow(u, 1.5), go2 = tramo(s, TP, TP + 0.22), z = s > 0.4 ? Math.exp(-(s - 0.4) * 9) * Math.cos((s - 0.4) * 34) : 0; X.encara(C.diario({}), { px: 540 - 200 * go2 * go2, py: 1010 + 1700 * go2 * go2, d: 2.6, ancho: lerp(60, 850, k) * (1 + 0.05 * z) + 26 * Math.max(0, s - 0.4), an: 1.5, rz: -0.045 + 15.7 * Math.pow(1 - u, 1.4) + 0.7 * go2, rx: 0.5 * go2 }); if (s > 0.36) F.humo; }
};

// 2 · EL CHEQUE. (0,8 s sin voz: NOT. FOR. SALE.) · Sing Sing, 1901: el guante marca con tiza dos años y medio · y lo que lo hundió: un cheque chiquitito de $150, con cara de culpable, que tropieza en la escalinata y rueda hasta los pies del juez. Mazo: LIFE.
const E2 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, g = e.seg[0], m = g.marcas, D = e.fin - e.ini - 0.3, TA = g.ini - 0.28, TB = m[1] - 0.1, TC = m[2] + 0.06, TL = g.res && g.res[1] ? g.res[1].t : m[4] + 0.66, TM = m[4] + 0.6;
  if (s < TA) { tres(C, K, X, F, W, s); return; }
  if (s < TB) {
    // la cárcel: dos rayas y media
    const a = s - TA, an = 2.5 * tramo(s, m[0] - 0.02, m[0] + 0.95), i = Math.min(2, Math.floor(an)), u = Math.min(1, (an - i) * (i === 2 ? 2 : 1)), P = [-0.84 + 0.24 * i - 0.05 * u * (i === 2 ? 0.5 : 1), 0.98 - 0.52 * u * (i === 2 ? 0.5 : 1), 0.12], es = an <= 0 ? [-0.7, 1.15, 0.3] : an >= 2.5 ? mezcla([-0.4, 0.72, 0.12], [-0.3, 1.3, 0.35], suave(tramo(s, m[0] + 0.95, m[0] + 1.2))) : P; C.carcel({ anos: an }); X.sombra(2.6, 0, 1.4, 0); camara(W, via(s, [[TA, [0.05, 1.5, 4.3], [-0.05, 1.46, 0]], [TB, [-0.1, 1.46, 3.7], [-0.12, 1.4, 0], 'r']]));
    C.mano({ s: [-0.24, 1.86, -0.2], m: [es[0] + 0.06, es[1] + 0.07, es[2] + 0.06], d: [-0.6, -0.75, 0.1], p: [0, 0, -1], f: [0.3, 0.6, 0.9, 1], c: [-0.15, 0.25, 1], L: 1.95 }, 2); C.bombin({ x: 0.16, y: 1.92 + 0.012 * Math.sin(s * 5), z: -0.34, rz: -0.06, esc: 0.8 }); if (an > 0 && an < 2.5) X.halo({ x: es[0], y: es[1], z: 0.14, esc: 0.16, op: 0.4, color: 0xffffff });
  } else {
    // la escalinata: tropieza y rueda
    const a = s - TB, TR = TC - 0.12, ND = 6, dt = 0.155, TF = TR + 0.14 + ND * dt, k = Math.floor(Math.max(0, (s - TR - 0.14) / dt)), u = Math.min(1, Math.max(0, (s - TR - 0.14) / dt - k)), ro = s > TR + 0.14 && s < TF, esq = (i) => [-0.2 + 0.02 * i, Math.max(0, 1.32 - 0.22 * i), i >= ND ? 0.75 : -2.2 + 0.42 * i], fin = s >= TF, gM = s > TM ? Math.exp(-(s - TM) * 9) * Math.cos((s - TM) * 34) : 0; C.juzgado({ sinToga: s < TR }); X.sombra(2.4, 0, s < TR ? 1.4 : 0.6, s < TR ? -1.6 : 0.2);
    camara(W, via(s, [[TB, [0.05, 2.0, 0.55], [-0.15, 1.72, -2.3]], [TR, [0.0, 1.98, 0.15], [-0.18, 1.7, -2.3], 'r'], [TF - 0.12, [0.0, 0.95, 3.7], [-0.1, 0.62, 0.4], 'r'], [TF + 0.3, [0.02, 0.74, 3.0], [-0.02, 0.58, 0.7], 'g'], [TM - 0.05, [0.02, 0.72, 2.8], [-0.04, 0.56, 0.7], 'r'], [TM + 0.12, [0, 0.76, 2.75], [-0.1, 0.52, 0.7], 'g'], [D + 0.3, [0, 0.74, 2.55], [-0.1, 0.5, 0.7], 'r']]), sacude(s, [[TF, 0.05], [TM, 0.16]]));
    let P = esq(0), rx = 0, rz = 0, ap = 1, po = {}; if (s < TR) { const v = a / (TR - TB); P = [-0.2 + 0.05 * Math.sin(a * 3), 1.32, lerp(-2.42, -2.2, suave(v))]; po = { mx: 0.9 * Math.sin(a * 6.5), my: -0.1, ti: [0.12, 0, 0.03, 0], mi: [0.4, -0.16, 0.12], md: [-0.4, -0.16, 0.12] }; } else if (s < TR + 0.14) { const v = tramo(s, TR, TR + 0.14); P = [-0.2, 1.32 + 0.12 * Math.sin(v * PI3 * 0.6), lerp(-2.2, -2.0, v)]; rx = 0.75 * v; po = { abre: 1.3, ojoG: 1.15, pup: 0.5, bw: 0.05, bu: 0.03, bd: 0.05, bc: 0, mi: [0.55, 0.3, 0.1], md: [-0.55, 0.3, 0.1], di: [0.4, 1, 0], dd: [-0.4, 1, 0], ti: [0.12, 0.06, -0.16, 0.8] }; } else if (ro) { P = vuelo(esq(k), esq(Math.min(ND, k + 1)), u, 0.09); rx = 0.75 + (k + u) * (2 * PI3 * 2 - 0.75) / ND; P[1] += 0.1; po = { prieto: k % 2, abre: 1.3, bw: 0.05, bu: 0.03, bd: 0.05, bc: 0, mi: [0.6, 0.2, 0.1], md: [-0.6, 0.2, 0.1], di: [1, 0.4, 0], dd: [-1, 0.4, 0] }; } else { const v = s - TF, z = Math.exp(-v * 8) * Math.cos(v * 30), mira = s > TF + 0.4; P = [esq(ND)[0], 0, esq(ND)[2]]; ap = s > TM ? 1 - 0.5 * Math.max(0, gM) : 1 - 0.25 * z; rz = 0.1 * z; po = s > TM ? { prieto: s < TM + 0.12 ? 1 : 0, life: s > TM + 0.02 ? 1.0 : 0, abre: 0.7, my: -0.4 } : { abre: 1.15, mx: mira ? 0.8 : 0, my: mira ? 1 : -0.2, bw: 0.075, bd: 0.012, bt: 0.8, bc: mira ? 0.02 : -0.012, cejaA: 0.9, mi: [0.42, -0.2, 0.14], md: [-0.42, -0.2, 0.14], di: [-0.5, -0.6, 0.3], dd: [0.5, -0.6, 0.3] }; }
    C.cheque(J({ x: P[0], y: P[1], z: P[2], esc: fin ? 0.98 : 0.82, incl: ro || s >= TR && !fin ? rx : 0, lado: rz, aplasta: ap }, po)); if (ro && k > 0) F.humo(s, TR + 0.14 + k * dt, [P[0], esq(k)[1] + 0.02, esq(k)[2] + 0.1, 1], 0.4, 6); F.humo(s, TF, [-0.1, 0.03, 0.9, 1], 0.45, 8);
    // el mazo
    if (s > TM - 0.42) { const v = tramo(s, TM - 0.2, TM), b = s - TM, ma = b < 0 ? 0.95 - 0.95 * v * v * v + 0.25 * (1 - tramo(s, TM - 0.42, TM - 0.2)) : 0.04 + 1.5 * suave(tramo(b, 0.1, 0.34)); if (ma < 1.45) C.mazo({ x: -0.08 + 0.5 * ma, y: 0.66 + 0.75 * ma, z: 1.05, rz: -0.8 * ma, esc: 0.92 }); F.chispas(s, TM, [-0.08, 0.4, 1.2], 1.1, 16); F.humo(s, TM, [-0.1, 0.03, 1.0, 1], 0.5, 9); }
  }
};

// 3 · HOY. (1,5 s sin voz) De noche, en la cárcel, el guante cuelga una etiqueta en el muro: FOR SALE · se levanta viento, se suelta y vuela de 1928 a 2027: el puente intenta cogerla y no llega · una calle tranquila, una casita con el porche encendido… y la sombra de un bombín. ¡PAM!: SOLD, justo en la boca · carné falso, escritura con la tinta fresca · y la dueña, de espaldas, regando.
const E3 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, g = e.seg[0], m = g.marcas, D = e.fin - e.ini - 0.3, T1 = 1.52, T2 = 2.98, TS = m[1] + 0.56, T3 = m[2] - 0.1, T4 = m[4] - 0.08;
  if (s < T1) {
    // la cárcel, de noche
    const u = suave(tramo(s, 0.06, 0.6)), v = suave(tramo(s, 0.74, 1.05)), N = C.CARC.clavo, ho = u < 1 ? vuelo([0.1, 1.86, 0.12], [N[0], N[1] + 0.02, N[2] + 0.05], u, 0.05) : [N[0], N[1] + 0.02, N[2] + 0.05], vi = tramo(s, 0.95, T1), fu = tramo(s, T1 - 0.16, T1), ai = vi * (0.5 * Math.sin(s * 23) + 0.3 * Math.sin(s * 37)); C.carcel({ luz: { hemi: 0.34, sol: 0.6 } }); X.sombra(2.4, 0, 1.3, 0); camara(W, via(s, [[0, [0.12, 1.5, 4.0], [0.12, 1.42, 0]], [T1, [0.16, 1.34, 3.4], [0.2, 1.26, 0], 'r']]));
    C.etiq({ x: ho[0] + 0.02 * ai + 1.2 * fu * fu, y: ho[1] - 0.26 + 0.1 * vi + 0.9 * fu * fu, z: ho[2] + 0.05 + 0.12 * Math.abs(ai) + 2.2 * fu * fu, txt: 'FOR SALE', esc: 0.6, rz: 0.12 * Math.sin(s * 6) * (1 - 0.6 * vi) + 0.35 * ai - 0.6 * fu, rx: -0.5 * Math.abs(ai) - 0.4 * fu, ry: 0.4 * ai, gan: fu > 0 ? null : ho });
    if (v < 1) C.mano({ s: [0.08, 1.98, -0.9], m: mezcla([ho[0] - 0.02, ho[1] + 0.05, ho[2] + 0.08], [0.1, 1.95, -0.3], v), d: [0.5, -0.7, 0.3], p: [0, 0, -1], f: u < 1 ? [0.4, 0.8, 0.9, 1] : 0.2, c: [0.6, 1, 1.0] }, 2); C.bombin({ x: -0.12, y: 1.9 + 0.012 * Math.sin(s * 5) - 0.16 * v * 0, z: -0.34, rz: 0.08, esc: 0.8 });
  } else if (s < T2) {
    // vuela cien años: el puente la ve pasar, alarga el brazo… y no llega
    const a = s - T1, L = T2 - T1, u = a / L, P = [lerp(-2.9, 2.9, Math.pow(u, 0.92)), 0.95 + 1.5 * u + 0.25 * Math.sin(a * 5), 2.3], de = suave(tramo(a, 0.22, 0.5)), al = suave(tramo(a, 0.52, 0.92)), fi = suave(tramo(a, 1.08, 1.36)); C.bahia({ t: s }); X.sombra(3.3, 0, 1.3, 0); camara(W, via(a, [[0, [0, 1.72, 7.2], [0, 1.7, 0]], [L, [0.3, 1.72, 6.5], [0.25, 1.7, 0], 'r']]));
    C.puente({ t: s, abre: lerp(0.02, 1.15, de), mx: lerp(-0.95, 0.95, tramo(u, 0.2, 0.85)), my: 0.1, cejaA: 0.9 * de, cejaT: lerp(0.05, -0.65, de), bw: lerp(0.13, 0.1, de), bu: 0.02 + 0.02 * de, bd: 0.05, bc: -0.02, manos: al > 0.02 ? 1 : 0, md: [-1.3, 0.3, 0.7], mi: mezcla(mezcla([1.2, 0.4, 0.8], [1.35, 2.25, 1.15], al), [1.3, 1.5, 1.0], fi), di: fi > 0.5 ? [0.3, -0.6, 0.4] : [0.6, 1, 0.2], pi: [-0.4, 0, 1], fi: fi > 0.4 ? 0.55 : 0.05, largo: 1.7, giro: 0.05 * al });
    C.etiq({ x: P[0], y: P[1], z: P[2], txt: 'FOR SALE', dor: 'FOR SALE', esc: 0.86, ry: a * 3.6, rz: 0.35 * Math.sin(a * 4.5) - 0.2, rx: 0.2 * Math.sin(a * 6) });
  } else if (s < T3) {
    // la calle, de noche. La etiqueta llega despacio… y detrás de ella, la sombra
    const a = s - T2, L = TS - T2, u = lim2(a / L, 0, 1), b = s - TS, g1 = b > 0 ? Math.exp(-b * 9) * Math.cos(b * 34) : 0, so = suave(tramo(a, 0.2, L - 0.06)), mi = suave(tramo(a, 0.16, 0.5)), go = tramo(s, TS - 0.13, TS), ap = b > 0.04 ? 1 : 0; C.calle({ luz: ap ? { cal: [0.12, 0, 0.75, 1.0, 0xffc880] } : {} }); X.sombra(2.4, 0, 1.0, 0);
    camara(W, via(s, [[T2, [0.1, 1.42, 6.9], [0.06, 1.38, 0]], [TS - 0.05, [0, 1.34, 5.75], [0, 1.28, 0], 'r'], [TS + 0.08, [0, 1.06, 4.3], [0, 1.0, 0], 'g'], [T3, [0, 1.04, 4.05], [0, 0.98, 0], 'r']]), sacude(s, [[TS, 0.2]]));
    const Q0 = [-1.9, 2.9, 2.6], Q1 = [-0.42, 2.02, 1.9], Q2 = [0, 0.86, 0.97], P = go > 0 ? mezcla(Q1, Q2, go * go) : mezcla(Q0, Q1, suave(tramo(a, 0, L - 0.16)));
    C.casita({ t: s, abre: b > 0 ? 1.3 : lerp(0.62, 1.25, mi), prieto: b > 0 && b < 0.1 ? 1 : 0, ojoG: b > 0 ? 1.1 : lerp(1, 1.05, mi), pup: b > 0 ? 0.5 : lerp(1.1, 0.62, mi), mx: b > 0 ? 0 : lerp(-0.2, -0.75, mi) * (1 - so) + 0.1 * so, my: b > 0 ? -0.5 : lerp(0, 0.7, mi), cejaA: b > 0 ? 1.2 : 0.8 * mi, cejaT: b > 0 ? -0.9 : -0.7 * mi, bw: b > 0 ? 0.2 : lerp(0.4, 0.13, mi), bu: 0.02 + 0.02 * mi, bd: lerp(0.03, 0.05, mi), bc: b > 0 ? 0 : lerp(0.1, -0.03, mi), luz: ap ? 0 : 1, humo: b < 0 ? 1 : 0, aplasta: 1 - 0.09 * g1, lado: b < 0 ? 0.004 * Math.sin(s * 60) * mi : 0.006 * Math.sin(s * 55), rubor: 0.4 * (1 - mi) });
    C.etiq({ x: P[0] + 0.05 * Math.sin(a * 5) * (1 - go), y: P[1] + 0.05 * Math.sin(a * 7) * (1 - go), z: P[2], txt: b > -0.02 ? 'SOLD' : 'FOR SALE', dor: 'FOR SALE', esc: lerp(0.8, 0.86, go), ry: b > -0.02 ? 0 : -0.7 + 0.9 * u + 0.25 * Math.sin(a * 6), rz: b > 0 ? -0.07 + 0.05 * g1 : 0.12 * Math.sin(a * 5), rx: b > 0 ? 0 : -0.2 * (1 - go) });
    if (b < 0.35) C.silueta({ x: lerp(1.5, 0.34, so), y: lerp(-2.5, -0.42, so), z: 0.7, esc: 1.55, an: 1.25, op: 0.74 * Math.min(1, so * 2) * (1 - tramo(b, 0.05, 0.35)) }); if (b >= 0) { F.chispas(s, TS, [0, 0.55, 1.1], 1.4, 18); F.humo(s, TS, [0, 0.05, 1.0, 1], 0.6, 10); }
  } else if (s < T4) {
    // el taller: carné falso, escritura con la tinta fresca
    const TD = m[3] - 0.06, u1 = sale(tramo(s, T3 - 0.08, T3 + 0.28)), co = suave(tramo(s, TD - 0.08, TD + 0.1)), u2 = sale(tramo(s, TD - 0.1, TD + 0.24)), ve = tramo(s, TD + 0.34, T4); C.taller(); X.sombra(2.0, 0, 0.6, 0.4); camara(W, via(s, [[T3, [0.04, 1.0, 3.35], [-0.03, 0.62, 0.5]], [TD - 0.1, [-0.02, 1.02, 3.1], [-0.04, 0.62, 0.6], 'r'], [TD + 0.14, [0.04, 1.2, 3.55], [0.05, 0.84, 0.5], 'g'], [T4, [0.04, 1.2, 3.35], [0.05, 0.84, 0.5], 'r']]), sacude(s, [[T3 + 0.3, 0.02], [TD + 0.26, 0.03]]));
    C.impresora({ u1, u2, iy: 2.0 * co * co, x: 0.006 * Math.sin(s * 90) * (u1 < 1 || (u2 > 0 && u2 < 1) ? 1 : 0), dy: 0.02 * Math.sin(ve * 40) * (ve > 0 ? 1 : 0) }); const I = [0.36 - 0.05, 0.36 + 2.0 * co * co, 1.02], en = suave(tramo(s, T3 + 0.36, T3 + 0.56)); if (en > 0 && co < 1) C.mano({ s: [1.7, -0.3 + 1.6 * co, 2.4], m: [lerp(1.4, I[0] + 0.12, en), lerp(-0.1, I[1] - 0.12, en), I[2] + 0.08], d: [-0.8, 0.6, -0.1], p: [0, 0, -1], f: [0.3, 0.6, 0.9, 1], c: [1, 0, 0.3] }, 2); const e2 = suave(tramo(s, TD + 0.3, TD + 0.5)); if (e2 > 0) C.mano({ s: [1.9, 1.7, 2.2], m: [lerp(1.6, 0.6, e2), lerp(1.6, 1.32 + 0.02 * Math.sin(ve * 40), e2), 1.02], d: [-0.8, -0.5, 0], p: [0, 0, -1], f: [0.3, 0.6, 0.9, 1], c: [0.5, 1, 0] }, 2);
  } else reguera(C, K, X, F, W, s - T4, D + 0.3 - T4);
};

// 4 · PANTALLA PARA CAPTURA. (0,8 s sin voz: la casita, con la boca tapada: NOT FOR SALE!) · el puente sostiene la tabla: DEED ALERTS. Completa desde 1,9 s hasta el final.
const E4 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, g = e.seg[0], m = g.marcas, TA = g.ini - 0.28; if (s < TA) { const g3 = ESC[3].seg[0].marcas, F3 = ESC[3].fin - ESC[3].ini; reguera(C, K, X, F, W, F3 - (g3[4] - 0.08) + s, F3 - (g3[4] - 0.08)); return; }
  const a = s - TA, T1 = m[1] - 0.1, TP = m[3] + 0.42, TD = m[4] + 0.02, TV = m[5] + 0.02, em = suave(tramo(s, m[4] - 0.05, m[4] + 0.2)), gr = suave(tramo(s, m[6] - 0.05, m[6] + 0.3)), vig = s > T1 + 0.35 && s < TV + 0.9; C.bahia({ dia: 1, t: s }); X.sombra(3.3, 0, 1.3, 0); camara(W, via(a, [[0, [0, 2.62, 7.4], [0, 2.6, 0]], [0.35, [0, 2.68, 7.1], [0, 2.66, 0], 'g'], [7.2, [0.0, 2.64, 6.75], [0.0, 2.62, 0], 'r']]), sacude(s, [[TD, 0.02]]));
  // el guante cruza por debajo de los ojos del puente con una escritura, la pega en la casita… y suena el aviso: pillado
  const CX = -1.2, ida = suave(tramo(s, T1, TP)), re = suave(tramo(s, TP + 0.1, TD - 0.02)), fu = suave(tramo(s, TV, TV + 0.62)), te = s > TD && s < TV ? 0.012 * Math.sin(s * 70) : 0, GX = s < TP ? lerp(2.5, CX + 0.24, ida) : lerp(lerp(CX + 0.24, -0.3, re), 2.7, fu), GY = 1.24 + 0.04 * Math.sin(ida * 19) * (1 - ida) + 0.24 * suave(tramo(s, TP - 0.5, TP)) * (1 - re) + te;
  C.puente({ t: s, abre: K.parpadea(s, 0.7) * (s > TD && s < TV ? 0.8 : 1.0), mx: vig ? lim2((GX - 0.0) / 1.25, -0.95, 0.95) : 0, my: vig ? -0.35 : 0.05, cejaA: 0.4 + 0.3 * em * (1 - gr), cejaT: lerp(vig ? 0.75 : 0.3, -0.2, gr), bw: lerp(0.17, 0.27, gr), bu: 0.012, bd: lerp(0.02, 0.05, gr), bt: 0.6 * gr, bc: lerp(-0.05, 0.09, gr), guina: s > m[6] + 0.35 && s < m[6] + 0.75 ? -1 : 0, manos: 1, mi: [1.12, 1.72 + 0.6 * (1 - sale(tramo(a, 0, 0.25))), 1.0], md: [-1.12, 1.72 + 0.6 * (1 - sale(tramo(a, 0, 0.25))), 1.0], di: [-0.2, 1, 0], dd: [0.2, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.5, fd: 0.5, largo: 1.5, rubor: 0.25 + 0.4 * gr });
  const peg = s >= TP; C.casita({ x: CX + 0.02, y: 0.98, z: 0.42, esc: 0.33, t: s, abre: s > TD ? 1.25 : peg ? 1.2 : K.parpadea(s, 0.2) * 0.95, mx: s > T1 + 0.5 && s < TV + 0.6 ? 0.85 : 0, my: 0.05, ojoG: s > TD && s < TV ? 1.12 : 1, cejaA: s > TD ? 1 : 0.4, cejaT: s > T1 + 0.5 && s < TD ? -0.6 : 0, bw: lerp(peg && s < TV ? 0.14 : 0.36, 0.44, gr), bu: peg && s < TV ? 0.06 : 0.02, bd: peg && s < TV ? 0.09 : 0.03, bc: lerp(peg && s < TV ? 0 : 0.06, 0.12, gr), humo: 0, aplasta: 1 + 0.05 * Math.exp(-Math.max(0, s - TD) * 7) * (s > TD ? Math.cos((s - TD) * 34) : 0) });
  if (s > T1 && fu < 1) C.mano({ s: [Math.max(2.7, GX + 1.5), 0.55, 2.1], m: [GX, GY, 1.1], d: [-1, 0.3, 0], p: [0, 0, -1], f: s < TP ? [0.3, 0.6, 0.9, 1] : s < TD ? 0.35 : 0.05, c: [0, -1, 0.2], L: 3.9 }, 2);
  if (s > T1) C.escritura(s < TP ? { x: GX - 0.12, y: GY + 0.24 - 0.0, z: 1.12, rz: 0.08 * Math.sin(s * 9), esc: lerp(0.82, 0.62, suave(tramo(s, TP - 0.3, TP))) } : { x: CX + 0.1, y: 1.76, z: 0.62, rz: 0.07, esc: 0.6 }); if (s > TD && s < TV + 0.2) [0, 0.5].forEach((f, i) => { const u = ((s - TD) * 1.5 + f) % 1; K.gota(K.AGU, GX + 0.12 + 0.1 * i, GY + 0.16 + 0.1 * u - 0.3 * u * u, 1.2, { esc: 0.9 * Math.min(1, u * 6) }); });
};

// 5 · ENVÍO Y BUCLE. Los padres en el porche: ding, «No new deeds 👍» · el marco de la puerta, con las rayitas de lápiz de tu altura · y, a lo lejos, el puente se duerme otra vez… y una mano con guante blanco le cuelga el precio: fotograma 0.
const E5 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, F5 = e.fin - e.ini, q = s - F5, T1 = m[1] - 0.06, T2 = F5 - 2.02, TD = 0.66;
  if (s < T1) {
    const di = suave(tramo(s, TD, TD + 0.22)), bo = Math.exp(-Math.max(0, s - TD) * 9) * (s > TD ? 1 : 0); C.calle({ dia: 1, luz: { hemi: 0.86, sol: 1.5, solC: 0xffe0b0, cal: [0.7, -0.6, 1.4, 3.0, 0xffd090] } }); X.sombra(2.2, 0, 0.9, 0.4); camara(W, via(s, [[0, [0.05, 1.22, 5.3], [0, 1.12, 0]], [T1, [-0.04, 1.1, 4.5], [-0.02, 1.02, 0], 'r']]));
    C.casita({ t: s, feliz: di > 0.5 ? 1 : 0, abre: 0.95, my: -0.4, cejaA: 0.5 + 0.3 * di, bw: 0.4, bc: 0.1, bd: 0.03 + 0.05 * di, bt: 0.5, aplasta: 1 + 0.03 * bo * Math.sin(s * 40) }); const PM = { y: -0.08, ti: [0.1, 0.08, 0.34, 0], td: [-0.1, 0.08, 0.34, 0], esc: 0.62, z: 0.86 };
    const P = C.padre(J(PM, { x: 0.36, ry: -0.22, cab: [0.22 - 0.12 * di, -0.1, 0.04], my: -0.7, mx: -0.3, abre: 0.95, bw: 0.18 + 0.05 * di, bc: 0.1 + 0.04 * di, bd: 0.01 + 0.03 * di, cejaA: 0.4 + 0.5 * di, risa: 0.6 * di, mi: [0.3, 0.86, 0.3], di: [-0.2, 0.4, 1], pi: [-1, 0, 0], fi: 0.5, md: [-0.08, 0.98 + 0.03 * bo, 0.44], dd: [0.1, 1, 0], pd: [0, 0, -1], fd: [0.5, 0.6, 0.8, 0.9] })), h = P.punto('md'); C.movilito({ x: h[0] + 0.02, y: h[1] - 0.06, z: h[2] + 0.035, ry: 0.1, rz: 0.06 + 0.08 * bo * Math.sin(s * 60), esc: 0.72 }); C.madre(J(PM, { x: -0.36, ry: 0.3, cab: [0.16, 0.42, 0.1 * di], mx: 0.6, my: -0.4, abre: 0.95, bw: 0.2, bc: 0.13, bd: 0.02 + 0.03 * di, cejaA: 0.5 + 0.4 * di, risa: 0.6 * di, mi: [0.34, 1.02, 0.28], di: [1, 0.3, 0.2], pi: [0, 0, 1], fi: 0.15, md: [-0.26, 0.86, 0.3], dd: [0, 0.2, 1], pd: [1, 0, 0], fd: 0.4 })); C.flores({ x: 1.0, z: 0.75, esc: 0.8 });
  } else if (s < T2) {
    const u = tramo(s, T1 + 0.02, T2 - 0.34), k = Math.min(5, Math.floor(u * 6)), v = Math.min(1, u * 6 - k), Y = [0.62, 0.9, 1.16, 1.42, 1.72, 1.98][k]; C.marco({ u }); X.sombra(2.0, 0, 1.3, 0); camara(W, via(s, [[T1, [0.02, 1.0, 2.2], [-0.07, 1.0, 0]], [T2, [-0.12, 1.5, 2.35], [-0.09, 1.46, 0], 'r']])); if (u < 1) C.lapiz({ x: -0.42 + 0.3 * v, y: Y + 0.02, z: 0.09, rz: -0.6, rx: 0.25 });
  } else duerme0(C, K, X, F, W, q);
};


// ——— efectos de sonido; todos salen de las marcas (las mismas cuentas que en las escenas). El hilo: un ragtime propio de los años veinte, del sello al mazo; de noche, la misma melodía torcida en una caja de música y un latido que calla justo antes del golpe; la dueña la tararea sin enterarse. La voz del puente son tres bocinazos: NOT · FOR · SALE ———
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, D: e.fin - e.ini - 0.3, F: e.fin - e.ini, M: e.seg.flatMap(g => g.marcas), ini: e.seg[0].ini, v: e.seg[0].ini + e.seg[0].dur })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { pon(0, 0, 'bri-sopla', 0.05); pon(0, 0.02, 'bri-sirena', 0.12); pon(0, 0.33, 'bri-clac', 0.2); pon(0, 0.87, 'bri-plop', 0.1); pon(0, 0.88, 'bri-cable', 0.034); pon(0, 1.29, 'bri-sello', 0.5); pon(0, 1.3, 'bri-mus-a', 0.082, a[2].i + a[2].M[4] + 0.6 - a[0].i); pon(0, 1.7, 'bri-agua', 0.07); pon(0, 1.88, 'bri-eriza', 0.1); pon(0, 2.18, 'bri-bocina', 0.115); pon(0, 2.6, 'bri-plas', 0.24); }
  { const { M: m } = a[1], TP = m[1] + 0.2, TB = TP + 0.16, TF = m[2] + 0.52, TA = TF + 0.52, TM = m[3] + 0.03; pon(1, 0, 'bri-gira', 0.1); pon(1, 0.39, 'bri-planta', 0.24); pon(1, TP, 'bri-quita', 0.1); pon(1, TB - 0.02, 'bri-matasuegras', 0.06); pon(1, TP + 0.1, 'bri-patitas', 0.1); pon(1, m[2] - 0.06, 'bri-barrera', 0.07); pon(1, TF - 0.01, 'bri-latigazo', 0.21); pon(1, TF + 0.04, 'bri-sale', 0.05); pon(1, TA, 'bri-splash', 0.14); pon(1, TM + 0.1, 'bri-caja', 0.1); }
  { const { M: m, ini } = a[2], TA = ini - 0.28, TR = m[2] - 0.06, TF = TR + 0.14 + 6 * 0.155, TM = m[4] + 0.6; [0.04, 0.24, 0.46].forEach((t, i) => pon(2, t + 0.08, 'bri-bocina' + (i + 1), 0.22)); pon(2, m[0] - 0.02, 'bri-tiza', 0.09); pon(2, m[0] + 0.37, 'bri-tiza', 0.09); pon(2, m[0] + 0.76, 'bri-tiza-media', 0.09); pon(2, m[1] + 0.02, 'bri-uy', 0.06); pon(2, TR - 0.02, 'bri-resbala', 0.034); pon(2, TR + 0.14, 'bri-rueda', 0.19); pon(2, TF + 0.42, 'bri-traga', 0.1); pon(2, TM - 0.01, 'bri-mazo', 0.55); }
  { const { M: m } = a[3], T1 = 1.52, T2 = 2.98, TS = m[1] + 0.56, T3 = m[2] - 0.1, TD = m[3] - 0.06, T4 = m[4] - 0.08; pon(3, 0.1, 'bri-viento', 0.085); pon(3, 0.02, 'bri-mus-b', 0.17, TS - 0.06); pon(3, 0.58, 'bri-clac', 0.1); pon(3, 0.94, 'bri-aleteo', 0.14); pon(3, T1 - 0.1, 'bri-suelta', 0.14); pon(3, 1.72, 'bri-anos', 0.13); pon(3, T2 - 0.02, 'bri-grillos', 0.09, T2 + 0.66); pon(3, TS - 0.01, 'bri-golpe', 0.56); pon(3, TS + 0.03, 'bri-apaga', 0.16); pon(3, T3 + 0.02, 'bri-imprime', 0.08); pon(3, T3 + 0.44, 'bri-quita', 0.07); pon(3, TD - 0.02, 'bri-imprime', 0.08); pon(3, TD + 0.36, 'bri-gotas', 0.09); pon(3, T4 + 0.12, 'bri-tararea', 0.046); pon(3, T4, 'bri-riega', 0.05); pon(3, m[4] + 0.46, 'bri-grita', 0.042); }
  { const { M: m, ini } = a[4], TA = ini - 0.28; pon(4, 0.06, 'bri-grita', 0.1); pon(4, TA, 'bri-tabla', 0.2); pon(4, TA + 0.1, 'bri-mus-c', 0.085); [0, 1, 2].forEach(i => pon(4, TA + 0.24 + 0.24 * i, 'pop', 0.07)); pon(4, m[1] - 0.02, 'bri-quita', 0.05); pon(4, m[3] + 0.41, 'bri-planta', 0.1); pon(4, m[4] + 0.02, 'bri-correo', 0.07); pon(4, m[4] + 0.42, 'bri-traga', 0.055); pon(4, m[5] + 0.06, 'whoosh', 0.05); pon(4, m[6] + 0.36, 'bri-guino', 0.07); }
  { const { M: m, F } = a[5], T1 = m[1] - 0.06, T2 = F - 2.02; pon(5, 0.64, 'bri-movil', 0.08); pon(5, T1 + 0.02, 'bri-rayitas', 0.077); pon(5, T2 + 0.1, 'bri-sirena', 0.11); pon(5, F - 1.39, 'bri-ronca', 0.12); pon(5, F - 0.38, 'bri-sopla2', 0.05); pon(5, F - 0.2, 'bri-aleteo', 0.12, F); }
  return g;
};

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar(); W.F.empieza(); W.V.empieza(); W.G.empieza(); W.BRI.empieza(t); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, W.F, W.BRI, W.G, W.V); W.BRI.acaba(); W.G.acaba(); W.V.acaba(); W.F.acaba(); X.cierra();
};

const pildoras = { 'en-bridge-for-sale': pildora3d({ slug: 'en-bridge-for-sale', cuenta: 'en', voz: VOZ_ELEVEN,
  T: { en: { titulo: 'He sold the Brooklyn Bridge', guion: GUION } },
  fijo: () => '<div class="hud i fmt">TRUE STORY</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
  cssExtra: CSS, scriptExtra: 'const SIN_TABLERO = 1, PI3 = Math.PI;\n' + PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + VIV.SCRIPT + '\n' + GEM.SCRIPT + '\n' + CAR.SCRIPT + '\n' + BRI.SCRIPT + '\n' + COMUN + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ["E5", E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
  escenas: ESCENAS, tres: TRES, golpes, cola: 2.3, corte2d: 'seco', sonidos: { escena: null }, musica: false, pausas: { 2: { dur: 1.1 }, 3: { dur: 1.85 }, 4: { dur: 1.1 } }, texto: { en: TEXTO } }) };
module.exports = { pildoras, GUION, PALABRAS };
