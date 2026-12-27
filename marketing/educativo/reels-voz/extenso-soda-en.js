
// Formato extenso (≈39 s) · @finanziapp (EE. UU.), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js + _vivos3d.js + _gemelos3d.js + _cara3d.js + _refresco3d.js). Sale el miércoles 13-ene-2027, 11:00 de Nueva York.
// en-soda-town · «A tiny Florida town. $375 million. All in one soda stock.» HISTORIA REAL, CON SU TRAMPA. Guion, fuentes, cuentas y portada: guiones/2027-01-en-soda-town.md.
// Voz: VOZ_ELEVEN (Jon), sin tocar sus ajustes; tomas grabadas el 26-dic-2026. La lata (diseño propio: morada y crema, letra de palo), el pueblo que mira y el almacén de las cien latas: _refresco3d.js.
//
// Fuentes (leídas el 25 y el 26-dic-2026):
// - Tallahassee Magazine, 20-7-2012: «The shares were priced at $40 and [the banker] loaded up on the stock, also urging local widows and farmers to invest» · «Dozens of the small town's families struck it rich by purchasing […] stock — and hanging on to it for decades» · Bloomberg, 1996: «7.5 million shares of the stock, valued at $375 million» · «They put it in their wills […] You can sell anything else, but not the […] stock».
// - H. Bessembinder, Journal of Financial Economics 129(3), 2018: «The majority of common stocks […] since 1926 have lifetime buy-and-hold returns less than one-month Treasuries» · «the best-performing 4% of listed companies explain the net gain for the entire US stock market since 1926, as other stocks collectively matched Treasury bills». Datos de 1926 a 2016: por eso la nota lleva las fechas y «above Treasury bills».
// - La gráfica del autor (Universidad Estatal de Arizona) reparte así: 58 % no ganan a las letras del Tesoro, 38 % les ganan por poco y 4 % ponen toda la ganancia. En el muro: 58 latas se apagan, 38 se quedan a media luz y 4, encendidas.
// - No es un consejo de comprar nada. Ni la marca, ni el pueblo, ni una pista: nada de rojo, ni silueta, ni cursiva. No se dice «todo el pueblo», ni «67 millonarios», ni lo que valdría hoy una acción.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), VIV = require('./_vivos3d'), GEM = require('./_gemelos3d'), CAR = require('./_cara3d'), SOD = require('./_refresco3d');

// ——— cuentas ———
cuadra('$375 millones entre 7,5 millones de acciones', 375e6 / 7.5e6, 50);
cuadra('el muro: 58 apagadas + 38 a media luz + 4 encendidas', 58 + 38 + 4, 100);
cuadra('miércoles 13/1/2027', new Date(Date.UTC(2027, 0, 13)).getUTCDay(), 3);

const TEXTO = `A tiny Florida town. $375 million. All in one soda stock. 🥤 Now, the part nobody posts.

TRUE STORY. In 1919, a soda company sold shares to the public at $40 each. The banker in a small town loaded up, and told local widows and farmers to do the same.

They hung on for decades. They even put it in their wills: sell anything else, just not the soda. In 1996 they still owned 7.5 million shares, worth $375 million. Dozens of families got rich. (Not the whole town.)

📦 THE PART NOBODY POSTS
A finance professor looked at U.S. stocks since 1926:
→ Most did worse over their lifetime than one-month Treasury bills.
→ Just 4% of the companies explain the whole market’s gain above Treasury bills.

Don’t say it’s just luck: they also held on for over seventy years. But they had to pick the right one first. The towns that picked wrong don’t get a video.

🥚 ALL YOUR MONEY IN ONE STOCK?
→ Work out what share of your savings it really is.
→ Is it your employer’s stock? Then your paycheck and your savings ride on the same company.
→ Ask yourself: if it went to zero, what would I lose?

The government’s advice at Investor.gov: “Don’t put all your eggs in one basket.” (Spreading it out doesn’t guarantee you won’t lose money, either.)

Which soda? 👇
Send this to whoever has everything in one stock.

Sources: Tallahassee Magazine (2012) and Bloomberg (1996); H. Bessembinder, Journal of Financial Economics (2018), data 1926–2016; Investor.gov (SEC).
Educational only, not financial advice.

#truestory #investing #stocks #personalfinance`;

const GUION = [
  [0, 'A *tiny Florida town*. §*{{$375 million|Three hundred seventy-five million dollars}}*. §All in *one soda stock*.'],
  [1, 'In {{1919|nineteen nineteen}}, §this soda *goes public*. §The banker tells §*farmers and widows*: §*buy it*. §They do. §And they *hang on*.'],
  [2, 'They even put it in their *wills*: §sell *anything* you want, §*just not the soda*. §*Dozens of families* §got *rich*.'],
  [3, 'Now, §*the part nobody posts*. §Since {{1926|nineteen twenty-six}}, §*most stocks* §did *worse than Treasury bills*. §Just *{{4%|four percent}}* §made *all the gains*.'],
  [4, 'This town §picked *one of those*. §*Most stocks aren’t*.'],
  [5, '*Which soda?* §Put it in the comments.'],
  [6, 'Send this §to whoever has §*everything in one stock*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 80 y 120 palabras', PALABRAS >= 80 && PALABRAS <= 120, true);
cuadra('texto: 1.900 caracteres como mucho', TEXTO.length <= 1900, true);
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .rt { position: absolute; left: 50%; top: 1375px; padding: 4px 36px 11px; border-radius: 22px; background: #ffd45e; border: 9px solid #2a1460; color: #2a1460; font-size: 92px; line-height: 1.08; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; box-shadow: 0 12px 44px rgba(0,0,0,.45); }
  .rt.c { background: #2a1460; color: #ffe9a8; border-color: #ffd45e; }
  .boc { position: absolute; left: 50%; top: 480px; background: #fff; border: 9px solid #1c1230; border-radius: 50px; padding: 6px 38px 16px; color: #1c1230; font-size: 96px; line-height: 1.04; font-weight: 900; letter-spacing: -.03em; white-space: nowrap; text-align: center; opacity: 0; box-shadow: 0 10px 34px rgba(0,0,0,.35); --x: 50%; }
  .boc::after { content: ''; position: absolute; left: var(--x); bottom: -30px; width: 42px; height: 42px; background: inherit; border-right: 9px solid #1c1230; border-bottom: 9px solid #1c1230; transform: translateX(-50%) skewX(12deg) rotate(45deg); border-radius: 0 0 10px 0; }
  .boc.t { font-style: italic; font-weight: 800; font-size: 88px; letter-spacing: -.02em; }
  .nota { position: absolute; left: 50%; width: 940px; transform: translateX(-50%); text-align: center; font-size: 43px; line-height: 1.2; font-weight: 800; letter-spacing: -.01em; color: #fff; background: rgba(14,10,30,.9); border: 4px solid #ffd45e; border-radius: 26px; padding: 13px 24px 17px; opacity: 0; box-shadow: 0 12px 44px rgba(0,0,0,.45); } .nota em { font-style: normal; color: #ffd45e; font-weight: 900; }
`;
const T5 = 'translateX(-50%)', caj = (cls, txt, st, dt) => `<div class="${cls}" data-t="${dt == null ? T5 : dt}"${st ? ` style="${st}"` : ''}>${txt}</div>`;
const NADA = { html: () => '', anim: function () {} };
const ESCENAS = [
  // 0 · Gancho
  { html: () => caj('boc', 'DON’T YOU DARE.') + caj('rt c a1', 'in 1996', 'top:770px;font-size:60px;border-width:6px') + caj('rt c a2', 'in 1996', 'top:770px;font-size:60px;border-width:6px'), anim: function (s, e, el) { const m = e.seg[0].marcas, q = (c) => el.querySelector(c); pop(q('.boc'), s, 1.96, m[0] + 0.4, -2); pop(q('.a1'), s, 0.6, 1.7, -1.5); pop(q('.a2'), s, m[0] + 0.66, m[1] - 0.04, -1.5); } },
  // 1 · 1919
  { html: () => caj('rt c an', '1919', 'top:1180px;font-size:170px;padding:0 50px 14px') + caj('boc', 'BUY IT.', '--x:44%') + caj('rt pr', '$40 A SHARE', 'top:1520px'), anim: function (s, e, el) { const m = e.seg[0].marcas, q = (c) => el.querySelector(c); pop(q('.an'), s, 0.1, 1.34, -2); pop(q('.boc'), s, m[3] - 0.04, 4.92, -2); pop(q('.pr'), s, 4.98, m[5] - 0.16, -2); } },
  // 2 · El testamento
  { html: () => caj('rt', 'DOZENS OF FAMILIES', 'top:1390px;font-size:84px'), anim: function (s, e, el) { const m = e.seg[0].marcas; pop(el.querySelector('.rt'), s, m[2] + 0.02, 99, -1.5); } },
  // 3 · Lo que nadie publica
  { html: () => caj('boc b1', 'DON’T YOU DARE.') + caj('boc b2', 'DON’T.', 'left:300px') + caj('boc b3', 'YOU.', 'left:620px;top:520px') + caj('boc b4', 'DARE!', 'left:540px;top:470px;font-size:150px') + caj('rt c g1', 'MADE ALL THE GAINS*', 'top:1180px;font-size:78px') + '<div class="nota n1" style="top:1330px"><em>*Above Treasury bills.</em> U.S. stocks<br>1926–2016 · J. of Financial Economics</div>', anim: function (s, e, el) { const m = e.seg[0].marcas, q = (c) => el.querySelector(c); pop(q('.b1'), s, 0.4, 0.73, -2); pop(q('.b2'), s, 1.05, 1.29, -5); pop(q('.b3'), s, 1.29, 1.53, 4); pop(q('.b4'), s, 1.53, 1.79, -3); pop(q('.g1'), s, m[5] - 0.04, 99, -1.5); const n = q('.n1'), u = sale(tramo(s, m[4] + 0.3, m[4] + 0.52)); n.style.opacity = u; n.style.transform = 'translateX(-50%) translateY(' + (50 * (1 - u)).toFixed(1) + 'px)'; } },
  // 4 · Una de las cuatro
  { html: () => caj('boc t', '…I got lucky.') + '<div class="nota" style="top:1500px">Stocks can fall. <em>One stock can go to zero.</em></div>', anim: function (s, e, el) { const m = e.seg[0].marcas, D = e.fin - e.ini - 0.3; pop(el.querySelector('.boc'), s, m[1] + 0.86, 99, -2); const n = el.querySelector('.nota'), u = sale(tramo(s, m[1] + 0.1, m[1] + 0.32)); n.style.opacity = u; n.style.transform = 'translateX(-50%) translateY(' + (50 * (1 - u)).toFixed(1) + 'px)'; } },
  // 5 · La pregunta
  { html: () => caj('boc t', '…I got lucky.') + '<div class="nota" style="top:1500px">Stocks can fall. <em>One stock can go to zero.</em></div>' + caj('rt', 'WHICH SODA?', 'top:1452px;font-size:104px'), anim: function (s, e, el) { const g = e.seg[0], T1 = g.ini - 0.12, b = el.querySelector('.boc'), n = el.querySelector('.nota'); el.style.opacity = 1; b.style.opacity = s < T1 ? 1 : 0; b.style.transform = b.dataset.t + ' rotate(-2deg)'; n.style.opacity = s < T1 ? 1 : 0; pop(el.querySelector('.rt'), s, g.ini + 0.02, 99, -2); } },
  // 6 · Envío y bucle
  NADA
];

// ——— piezas comunes de las escenas (página): el fotograma 0 (y el último), el muro de las cien latas, vuelos y bocadillos ———
const COMUN = `
const J = (...a) => Object.assign({}, ...a), lim2 = (v, a, b) => Math.max(a, Math.min(b, v));
const vuelo = (A, C, u, h) => [A[0] + (C[0] - A[0]) * u, A[1] + (C[1] - A[1]) * u + 4 * h * u * (1 - u), A[2] + (C[2] - A[2]) * u], mezcla2 = (P, Q, u) => P.map((v, i) => mezcla(v, Q[i], u));
function pop(el, s, a, b, rz) { if (s < a || s > b) { el.style.opacity = 0; return; } const u = rebote(tramo(s, a, a + 0.16)), f = 1 - tramo(s, b - 0.07, b); el.style.opacity = Math.min(1, tramo(s, a, a + 0.04)) * f; el.style.transform = (el.dataset.t || '') + ' rotate(' + (rz || 0) + 'deg) scale(' + (0.55 + 0.45 * u).toFixed(3) + ')'; }
// el fotograma 0: la lata, en la mecedora de la plaza, temblando y con la espuma por el cuello. q = 0 es el fotograma 0; el taponazo, en q = 0,3
const CAM0 = [[0, 1.9, 4.62], [0, 1.24, 0]], TPO = 0.3, LS = { x: 0, y: 0.44, z: 0, sent: 1, esc: 0.92 };
function plaza0(C, K, X, F, W, q, o) { const t = q + 30, u = tramo(q, -2.2, 0), te = 0.35 + 0.65 * u + (q > 0 ? 0.6 * tramo(q, 0, TPO) : 0), ba = 0.05 * Math.sin(q * 5.2) * (1 - tramo(q, -0.2, TPO)); C.pueblo({ t, f: (i) => ({ mira: [-0.8 * Math.sign(C.SIT[i][0]), 0.7] }) }); X.sombra(2.7, 0, 0.9, 0.2); C.mecedora({ x: 0, y: 0, z: -0.06, bal: ba });
  C.lata(J(LS, { t, incl: ba, tiembla: te, espuma: 0.45 + 0.55 * suave(u) + (q > 0 ? 0.12 * tramo(q, 0, TPO) : 0), abre: 1.25 + 0.1 * u, ojoG: 1 + 0.08 * u, pup: 1 - 0.3 * u, mx: 0.1 * Math.sin(q * 9), my: 0.1, cejaA: 1.1, cejaT: -0.6, bw: 0.06, bu: 0.014, bd: 0.03 + 0.012 * Math.sin(q * 40), bc: -0.012, aplasta: 1 + (q > TPO - 0.12 ? 0.07 * tramo(q, TPO - 0.12, TPO) : 0), mi: [0.45, 0.42, 0.26], md: [-0.45, 0.42, 0.26], di: [0.1, -0.7, 0.6], dd: [-0.1, -0.7, 0.6], fi: 0.95, fd: 0.95 }, o || {})); }
// el muro: las que rinden menos que las letras del Tesoro (58) se apagan una a una; 38 se quedan a media luz; 4, encendidas
const ORD = (() => { const L = []; for (let i = 0; i < 100; i++) if (![11, 17, 24, 38].includes(i)) L.push(i); return L.map((v, i) => [v, (Math.sin(v * 91.7 + 3.1) * 43758.5) % 1]).sort((a, b) => a[1] - b[1]).map(a => a[0]); })(), T58 = Array.from({ length: 58 }, (_, i) => 1 - Math.pow(1 - i / 57, 2.1)), QUE = (() => { const m = {}; ORD.forEach((v, i) => { m[v] = i; }); return m; })();
function bam(T, s) { return s > T ? Math.exp(-(s - T) * 8) * Math.cos((s - T) * 34) : 0; }
// «…I GOT LUCKY.»: a = segundos desde que se vuelve hacia nosotros (escena 4 y principio de la 5)
function suerte(C, K, X, F, W, a, t, d) { C.almacen({ luz: 0.24, cal: [1.5, 0.3, 2.6, 2.2, 0xffe0a0] }); X.sombra(2.2, 0, 0.8, 0.4); camara(W, via(a, [[0, [0.0, 0.98, 4.4], [0, 0.8, 0]], [d, [0.0, 0.94, 3.6], [0, 0.74, 0], 'r']])); C.cien({ x: 0.1, y: -2.7, z: -6.0, on: (i) => (C.GAN.includes(i) ? 1 : QUE[i] < 58 ? 0 : 0.2), oro: 1 }); C.GAN.forEach(i => X.halo({ x: 0.1 + (i % 10 - 4.5) * 0.62, y: -2.7 + (9 - Math.floor(i / 10)) * 0.68 + 0.26, z: -5.6, esc: 1.3, op: 0.55, color: 0xffd070 })); C.foco(0, { x: 0, y: 1.9, z: -0.7, an: 2.4, al: 4.4, op: 0.5 });
  const q = suave(tramo(a, 0.75, 1.35)), mi = suave(tramo(a, 0.2, 0.5)); C.lata({ t, x: 0, y: 0, z: 0, abre: 0.72 * K.parpadea(t, 0.3), my: -0.75 * mi * (1 - suave(tramo(a, 1.3, 1.6))), mx: 0, cejaA: 0.6, cejaT: -1, bw: 0.055, bc: lerp(-0.02, 0.016, suave(tramo(a, 1.4, 1.7))), bd: 0.006, rubor: 0.5, banda: 1 - 0.99 * q, incl: 0.05 * mi, mi: mezcla([0.56, 0.3, 0.2], mezcla([0.44, 0.56, 0.44], [0.54, 0.3, 0.3], q), mi), md: mezcla([-0.56, 0.3, 0.2], [-0.2, 0.58, 0.5], q), di: mi > 0.5 ? [-0.6, 0.3, -0.2] : [0.1, -1, 0.1], pi: [0, 0, -1], fi: q > 0.9 ? 0.4 : 0.75, dd: q > 0.4 ? [0.8, 0.35, 0] : [-0.1, -1, 0.1], pd: [0, 0, -1], fd: 0.3 }); }
`;
// 0 · Gancho. La plaza de un pueblo diminuto (las casas miran). La lata, en la mecedora, temblando con la espuma por el cuello · 0,30 ¡POP! (antes de la primera palabra): géiser de billetes, $375,000,000 · nieva dinero; una casa abre el paraguas · una mano se acerca de puntillas: SELL? · ¡ZAS!, en el hueco de la voz: DON'T YOU DARE. · se vuelve a poner la anilla, muy digna.
const E0 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, TP = TPO, TU = 1.02, TS = 1.94, TT = 2.62, TN = m[0] + 0.5, TZ = m[1] - 0.06, b = s - TP, z = s - TS, g = bam(TP, s), gz = bam(TS, s);
  camara(W, via(s, [[0, CAM0[0], CAM0[1]], [TP, [0, 1.86, 4.5], [0, 1.22, 0], 'r'], [TP + 0.14, [0, 2.0, 5.3], [0, 1.52, 0], 'g'], [TU, [0.06, 1.98, 5.05], [0.04, 1.44, 0], 'r'], [TS - 0.04, [0.18, 1.8, 4.5], [0.18, 1.2, 0], 's'], [TS + 0.16, [0.14, 1.74, 4.2], [0.16, 1.2, 0], 'g'], [TS + 0.55, [0.02, 1.72, 4.1], [0.02, 1.2, 0], 's'], [TN - 0.1, [0, 1.74, 4.3], [0, 1.24, 0], 'r'], [TN + 0.14, [0, 1.96, 5.1], [0, 1.42, 0], 'g'], [TZ, [0, 1.94, 4.9], [0, 1.4, 0], 'r'], [TZ + 0.3, [0.02, 1.36, 3.0], [0.0, 1.0, 0], 's'], [D + 0.3, [0.0, 1.3, 2.6], [0, 0.98, 0], 'r']]), sacude(s, [[TP, 0.14], [TP + 0.13, 0.06], [TS, 0.07]]));
  if (b < 0) { plaza0(C, K, X, F, W, s); return; }
  const es = Math.exp(-b * 5), mie = suave(tramo(s, 1.2, 1.5)), sl = z < 0 ? 0 : 1 - suave(tramo(z, 0.18, 0.5)), an = s > TT ? 1 : 0, dig = suave(tramo(s, TT - 0.3, TT)), pu = suave(tramo(s, TZ, TZ + 0.24)); C.pueblo({ t: s + 30, f: (i) => { const h = 0.12 * Math.abs(Math.sin(b * 9 + i)) * Math.exp(-b * 1.6); return { y: h, est: 1 + 0.1 * Math.sin(b * 18 + i) * Math.exp(-b * 2), mira: b < 1 ? [0, 1] : [-0.8 * Math.sign(C.SIT[i][0]), 0.6], boca: b < 1.2 ? 1 : 0, paraguas: i === 1 ? rebote(tramo(s, TU, TU + 0.2)) : i === 6 ? rebote(tramo(s, TU + 0.22, TU + 0.4)) : 0 }; } }); X.sombra(2.7, 0, 0.9, 0.2); C.mecedora({ x: 0, y: 0, z: -0.06, bal: -0.16 * g + 0.03 * Math.sin(s * 3) });
  const gr = z < 0 ? 0 : z < 0.07 ? tramo(z, -0.06, 0.05) : 1, ALZ = [0.62, 1.02, 0.36], GOL = [0.78, 0.72, 0.62];
  C.lata(J(LS, { t: s + 30, incl: -0.16 * g + 0.03 * Math.sin(s * 3), abierta: an ? 0 : 1, anilla: an, espuma: 0.5 * es, aplasta: 1 - 0.1 * g + 0.04 * gz, abre: z > 0 ? (pu > 0.5 ? 0.62 : 0.6) : b < 0.8 ? 1.3 : 0.95, mx: z > 0 ? (pu > 0.5 ? 0 : 0.7 * sl) : mie * 0.95, my: b < 0.8 ? 0.8 : mie ? -0.05 : 0.2, cejaA: z > 0 ? 0.5 : 1, cejaT: z > 0 ? 0.8 * sl + 0.15 : mie * 0.3, bw: z > 0 ? 0.065 : b < 0.9 ? 0.1 : 0.06, bu: 0.012, bd: z > 0 ? 0.01 : b < 0.9 ? 0.1 : 0.012, bc: z > 0 ? (pu > 0.5 ? 0.03 : -0.014) : 0.03, guina: s > TZ + 0.7 && s < TZ + 1.15 ? 1 : 0,
    mi: z < -0.12 ? (b < 0.9 ? [0.62, 1.0, 0.2] : mezcla([0.62, 0.5, 0.3], ALZ, suave(tramo(s, TS - 0.3, TS - 0.12)))) : z < 0.3 ? mezcla(ALZ, GOL, suave(tramo(z, -0.09, 0.02))) : mezcla(GOL, [0.5, 0.34, 0.26], suave(tramo(z, 0.3, 0.55))), di: z < -0.12 && b < 0.9 ? [0.3, 1, 0] : z < 0.3 && b > 0.9 ? [0.7, z < 0 ? 0.8 : -0.1, 0.3] : [0, -0.8, 0.5], pi: z < 0.3 ? [0, z < 0 ? 0 : -0.8, 1] : [-1, 0, 0], fi: z < 0.3 ? 0.04 : 0.5, md: b < 0.9 ? [-0.62, 1.0, 0.2] : dig > 0.01 && s < TT + 0.4 ? mezcla([-0.5, 0.4, 0.26], [-0.12, 1.42, 0.2], dig * (1 - suave(tramo(s, TT + 0.1, TT + 0.4)))) : [-0.5, 0.36, 0.26], dd: b < 0.9 ? [-0.3, 1, 0] : dig > 0.4 && s < TT + 0.2 ? [0.5, -0.5, 0] : [0, -0.8, 0.5], pd: b < 0.9 ? [0, 0, 1] : [1, 0, 0], fd: b < 0.9 ? 0.04 : 0.6 }));
  C.geiser(b, [0, 1.62, 0.1], { n: 230, dura: 1.15 }); F.humo(s, TP, [0, 1.75, 0.2, 1], 0.9, 12); F.chispas(s, TP, [0, 1.8, 0.4], 2.2, 24); if (b < 0.7) { const P = [0.35 * b, 1.7 + 5.4 * b - 4 * b * b, 0.2 + 5.4 * b]; C.anilla({ x: P[0], y: P[1], z: P[2], rx: b * 22, ry: b * 15, esc: 1.1 }); } else if (s > TT - 0.3 && s < TT) { const P = mezcla([-0.5, 1.0, 0.4], [0, 1.6, 0.1], dig); C.anilla({ x: P[0], y: P[1] + 0.1 * (1 - dig), z: P[2], rx: -PI3 / 2 * dig, esc: 0.92 }); }
  // la cifra: sale con el géiser; vuelve cuando la voz la dice
  { const u1 = rebote(tramo(b, 0.02, 0.24)), f1 = suave(tramo(s, 1.62, 1.86)); if (f1 < 1) X.cifra('mil', '$375,000,000', { px: 540, py: 690 - 90 * (1 - u1) - 620 * f1, d: 3.0, alto: 170 * Math.max(0.05, u1), max: 985 * Math.max(0.05, u1), rx: -0.05, rz: -0.02, mat: C.ORO }); if (s > TN - 0.12 && s < TZ + 0.3) X.cae('mil2', '$375,000,000', s, TN, { px: 540, py: 690 - 700 * Math.pow(tramo(s, TZ, TZ + 0.26), 2), d: 3.0, alto: 170, max: 985, rx: -0.05, rz: -0.02, mat: C.ORO }); }
  // la mano de puntillas: SELL?
  { const en = suave(tramo(s, 1.2, 1.78)), pa = 0.05 * Math.abs(Math.sin(s * 15)) * (z < 0 ? 1 : 0), fu = z > 0.02 ? Math.pow(tramo(z, 0.02, 0.56), 0.75) : 0, H = [lerp(1.75, 0.9, en) + 1.3 * fu, 0.96 + pa + 1.6 * fu * (1 - fu) + 0.1 * fu, 0.72 + 0.4 * fu]; if (s > 1.18 && fu < 1) { C.manoV(0, { s: [H[0] + 1.35, H[1] - 0.8, H[2] + 0.9], m: H, d: [-0.8, 0.5, 0], p: [0, 0, -1], f: 0.7, c: [0.3, -1, 0.3] }); C.papel('SELL?', { x: H[0] - 0.12 - 0.2 * fu, y: H[1] + 0.26 + 0.9 * fu, z: H[2] - 0.05, rz: 0.12 + 0.06 * Math.sin(s * 15) + 5 * fu, ry: 4 * fu, esc: 0.82 }); C.boli({ x: H[0] - 0.02 + 0.7 * fu, y: H[1] - 0.04 + 1.2 * fu, z: H[2] + 0.16, rz: 0.7 + 9 * fu }); } if (z >= 0) F.chispas(s, TS, [0.8, 1.1, 0.95], 1.4, 18); }
};

// 1 · 1919. La puesta de largo: se abre el telón y sale ella, NOW PUBLIC! · el banquero se sube a una caja de naranjas: BUY IT. · «They do.»: la viuda vacía el bote de las galletas, que pone cara de pena: $40 A SHARE · «And they hang on»: se le agarran todos, y el pueblo pasa del sepia al color sin que nadie la suelte.
const E1 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, TO = 1.36, TB = m[1] - 0.24, TC = 4.94, TH = m[5] - 0.14, LEJ = [0, 1, 2, 3, 8, 9]; X.sombra(2.8, 0, 1.0, 0.3);
  if (s < TB) {
    const u = rebote(tramo(s, TO, TO + 0.34)), sa = suave(tramo(s, TO + 0.08, TO + 0.5)), g = bam(TO + 0.5, s); C.pueblo({ t: s, viejo: 1, sin: LEJ }); camara(W, via(s, [[0, [0, 1.9, 5.5], [0, 1.78, 0]], [TO, [0, 1.84, 5.2], [0, 1.72, 0], 'r'], [TO + 0.5, [0, 1.7, 4.75], [0, 1.58, 0], 's'], [TB, [0, 1.66, 4.5], [0, 1.54, 0], 'r']]), sacude(s, [[0.06, 0.03]])); C.tablado({ x: 0, y: 0, z: 0, u: Math.min(1, u), bam: 0.05 * Math.sin(s * 3) + 0.06 * bam(0.05, s) }); if (sa > 0.02) C.lata({ t, x: 0, y: 0.22, z: lerp(-0.12, 0.36, sa), esc: 0.92, aplasta: 1 - 0.06 * g, ry: 0.5 * (1 - sa), abre: 0.66, mx: 0.2 * Math.sin(s * 4), cejaA: 0.8, bw: 0.09, bc: 0.045, bd: 0.012, mi: [0.62, 0.92 + 0.03 * Math.sin(s * 9), 0.24], di: [0.3 * Math.sin(s * 9), 1, 0], pi: [0, 0, 1], fi: 0.1, md: [-0.42, 0.42, 0.34], dd: [0.6, 0.2, 0.3], pd: [0, 0, -1], fd: 0.6 }); F.chispas(s, TO + 0.1, [0, 1.3, 0.8], 2.0, 22); return;
  }
  if (s < TC) {
    const a = s - TB, sub = suave(tramo(a, 0.02, 0.2)), g = bam(TB + 0.2, s), di = s > m[3] - 0.06, gr = 0.5 + 0.5 * Math.sin(s * 17); C.pueblo({ t: s, viejo: 1, sin: LEJ }); camara(W, via(a, [[0, [0, 1.8, 5.4], [0, 1.5, 0]], [m[3] - TB, [0, 1.76, 5.0], [0, 1.52, 0], 'r'], [m[3] - TB + 0.14, [0, 1.84, 4.5], [0, 1.68, 0], 'g'], [TC - TB, [0, 1.84, 4.3], [0, 1.7, 0], 'r']]), sacude(s, [[TB + 0.2, 0.03]])); C.cajon({ x: 0, y: 0, z: -0.15 }); C.banquero({ x: 0, y: 0.355 * sub + 0.2 * Math.sin(sub * PI3), z: -0.15, aplasta: 1 - 0.04 * g, incl: 0.05, abre: 1, mx: 0.3 * Math.sin(s * 3), cejaA: 0.8, bw: 0.13 + 0.03 * gr, bu: 0.014, bd: 0.05 + 0.06 * gr, bc: 0.03, bt: 0.6, mi: di ? [0.36, 1.86, 0.3] : [0.48, 1.12 + 0.12 * Math.sin(s * 8), 0.42], di: di ? [0, 1, 0] : [0.5, 0.6, 0.4], pi: [0, 0, 1], fi: di ? [0.9, 0, 0.9, 0.9] : 0.1, md: [-0.48, 1.12 - 0.12 * Math.sin(s * 8), 0.42], dd: [-0.5, 0.6, 0.4], pd: [0, 0, 1], fd: 0.1 });
    C.lata({ t, x: 0.62, y: 0, z: -0.3, esc: 0.72, ry: -0.2, abre: 0.6, bc: 0.04, mi: [0.44, 0.44, 0.3], di: [-0.6, 0.2, 0.3], fi: 0.6, md: [-0.44, 0.44, 0.3], dd: [0.6, 0.2, 0.3], fd: 0.6 }); C.viuda({ x: -0.86, y: 0, z: 0.62, ry: 0.95, abre: 1.05, my: 0.5, cejaA: 0.8, bw: 0.06, bd: di ? 0.04 : 0.01, bu: 0.01 }); C.granjero(1, { x: -1.28, y: 0, z: -0.12, ry: 0.8, my: 0.5, abre: 1.05, cejaA: 0.7, bw: 0.08, bc: 0.03 }); C.granjero(0, { x: 1.06, y: 0, z: 0.7, ry: -1.25, my: 0.5, abre: 1.05, cejaA: 0.8, bw: 0.1, bd: di ? 0.06 : 0.01, bu: 0.01 }); return;
  }
  if (s < TH) {
    // la viuda y el bote de las galletas
    const a = s - TC, L = TH - TC, ta = rebote(tramo(a, 0, 0.12)), tem = 0.03 * Math.sin(a * 50) * (1 - tramo(a, 0.4, 0.6)); C.pueblo({ t: s, viejo: 1, sin: LEJ }); camara(W, via(a, [[0, [-0.2, 1.24, 3.7], [-0.16, 1.04, 0]], [L, [-0.18, 1.2, 3.3], [-0.14, 1.02, 0], 'r']])); C.cajon({ x: -0.3, y: 0.0, z: 0.5, esc: 1.05 }); C.galletas({ x: -0.32 + tem, y: 0.375, z: 0.55, esc: 1.05, tapa: ta, lado: 0, rz: tem, abre: 1.05, my: 0.8, mx: 0.5, cejaT: -1, bw: 0.05, bc: -0.03, bd: 0.012 }); C.viuda({ x: -0.8, y: 0.06, z: -0.2, ry: 0.7, incl: 0.12, my: -0.6, mx: 0.2, abre: 0.8, cejaA: 0.4, bw: 0.05, bc: 0.014, mi: [0.16, 1.06 + 0.05 * Math.sin(a * 20), 0.6], di: [0, -0.7, 0.7], pi: [-1, 0, 0], fi: 0.6 }); C.lata({ t, x: 0.52, y: 0, z: 0.0, esc: 0.9, ry: -0.4, abre: 0.8, mx: -0.6, my: -0.2, bw: 0.1, bc: 0.05, bd: 0.03, mi: [0.5, 0.36, 0.24], md: [-0.4, 0.62, 0.62], dd: [-0.4, 0.2, 0.9], pd: [0, 1, 0.2], fd: 0.12 });
    for (let i = 0; i < 10; i++) { const u = (a - 0.05 * i) / 0.42; if (u > 0 && u < 1) { const P = vuelo([-0.3, 0.95, 0.6], [0.36, 0.66, 0.62], u, 0.34); X.moneda(P[0], P[1], P[2], a * 16 + i, i, a * 10, 0.36); } } return;
  }
  // no la sueltan: del sepia al color
  const a = s - TH, hoy = a > 0.46, ap = 0.02 * Math.sin(a * 22) * Math.exp(-a * 2); C.pueblo({ t: s, viejo: hoy ? 0 : 1, sin: [0, 1] }); camara(W, via(a, [[0, [0, 1.36, 4.3], [0, 0.98, 0]], [0.46, [0, 1.34, 4.0], [0, 0.98, 0], 'r'], [D + 0.3 - TH, [0, 1.3, 3.6], [0, 0.96, 0], 'r']])); C.lata({ t, x: 0, y: 0, z: 0.1, esc: 1.02, aplasta: 1.03 + ap, abre: 0.62, cejaA: 0.8, bw: 0.07, bc: 0.04, bd: 0.006, mx: 0.3 * Math.sin(a * 5), manos: 1, mi: [0.5, 1.28, 0.3], di: [-0.5, 0.8, 0], pi: [0, 0, -1], fi: 0.7, md: [-0.5, 0.42, 0.34], dd: [0.6, 0.1, 0.2], pd: [0, 0, -1], fd: 0.6 }); const ab = { feliz: 1, bw: 0.09, bc: 0.05, bd: 0.012, cejaA: 0.5 };
  C.viuda(J(ab, { x: -0.64, y: 0, z: 0.12, ry: 1.2, lado: -0.1, incl: 0.1, mi: [-0.1, 0.86, 0.62], di: [-0.6, 0, 0.5], pi: [-1, 0, 0], md: [-0.3, 0.6, 0.6], dd: [0.7, 0, 0.6], pd: [0, 0, -1], fi: 0.3, fd: 0.3 })); C.granjero(0, J(ab, { x: 0.7, y: 0, z: 0.0, ry: -1.15, lado: 0.1, incl: 0.08, mi: [0.26, 0.86, 0.6], di: [-0.6, 0, 0.6], md: [0.06, 0.62, 0.62], dd: [0.6, 0, 0.5], pi: [0, 0, -1], pd: [1, 0, 0], fi: 0.3, fd: 0.3 })); C.granjero(1, J(ab, { x: -1.06, y: 0, z: -0.24, ry: 1.0, lado: -0.08, incl: 0.1, mi: [0.1, 0.9, 0.6], di: [-0.4, 0, 0.8], md: [-0.16, 0.7, 0.6], dd: [0.4, 0, 0.8], pi: [-1, 0, 0], pd: [1, 0, 0], fi: 0.3, fd: 0.3 }));
};

// 2 · EL TESTAMENTO. La pluma escribe: SELL ANYTHING* · la vaca, OK; el piano, OK; el sombrero del abuelo, OK · la lata asoma por detrás con el dedo en alto: *NOT THE SODA · en la calle, a los buzones les caen chisteras: DOZENS OF FAMILIES.
const E2 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, TK = [m[0] - 0.12, m[0] + 0.26, m[0] + 0.6], TS = m[1] - 0.04, TB = m[2] - 0.2, HB = TB + 0.02;
  if (s < TB) {
    const es = suave(tramo(s, 0.3, 1.5)), so = rebote(tramo(s, TS, TS + 0.18)), g = TK.reduce((a, T) => a + bam(T, s), 0); C.notaria(); X.sombra(2.2, 0, 0.9, 0.2); camara(W, via(s, [[0, [0, 1.44, 4.4], [0, 1.08, 0]], [TK[0] - 0.05, [0, 1.36, 4.1], [0, 1.02, 0], 'r'], [TS, [0, 1.3, 3.95], [0, 1.0, 0], 'r'], [TS + 0.18, [0.04, 1.6, 4.6], [0.04, 1.4, 0], 'g'], [TB, [0.04, 1.6, 4.4], [0.04, 1.4, 0], 'r']]), sacude(s, [[TK[0], 0.03], [TK[1], 0.03], [TK[2], 0.04]]));
    C.testamento({ x: 0, y: 0.02 + 0.01 * g, z: -0.32, esc: 0.98, escribe: es, nota: suave(tramo(s, TS + 0.04, TS + 0.16)) }); if (s < 1.62) { const l2 = es > 0.5 ? (es - 0.5) * 2 : es * 2; C.pluma({ x: -0.62 + 1.24 * es + 0.02 * Math.sin(s * 40), y: 0.98 + 0.12 * Math.sin(s * 26), z: -0.18, rz: -0.55 + 0.08 * Math.sin(s * 40), esc: 1.1 }); }
    const en = [0, 1, 2].map(i => rebote(tramo(s, 0.5 + 0.22 * i, 0.72 + 0.22 * i))), sal = (i) => 0.05 * Math.max(0, Math.sin(tramo(s, TK[i], TK[i] + 0.26) * PI3)), ba = suave(tramo(s, TS - 0.02, TS + 0.2)); C.vaca({ x: -0.5, y: 0.0 + sal(0) - 0.6 * (1 - en[0]), z: 0.56 + 0.1 * ba, esc: 0.8 }); C.piano({ x: 0.04, y: sal(1) - 0.8 * (1 - en[1]), z: 0.52 + 0.1 * ba, esc: 0.8 }); C.bombin({ x: 0.5, y: sal(2) - 0.5 * (1 - en[2]), z: 0.56 + 0.1 * ba, esc: 0.84, rz: 0.06 });
    [[-0.37, 0.15], [0.22, 0.14], [0.63, 0.13]].forEach(([x, y], i) => { const u = tramo(s, TK[i] - 0.08, TK[i]); if (u <= 0) return; C.selloOK(i, { x, y: y + 0.0, z: 0.86, rz: [0.16, -0.12, 0.1][i], esc: 0.66 * (s < TK[i] ? 2.6 - 1.6 * u * u : 1 - 0.1 * bam(TK[i], s)) }); });
    if (so > 0.01) C.lata({ t, x: 0.16, y: -0.5 + 1.42 * so, z: -0.86, esc: 0.98, rz: -0.08 * so, abre: 0.62, mx: -0.1, cejaA: 0.8, cejaT: 0.6, bw: 0.06, bc: -0.01, bd: 0.012, mi: [0.62, 1.22 + 0.02 * Math.sin(s * 20), 0.4], di: [0.25 * Math.sin(s * 17), 1, 0], pi: [0, 0, 1], fi: [0.9, 0, 0.95, 0.95], md: [-0.46, 0.86, 0.52], dd: [0, -0.6, 0.7], pd: [1, 0, 0], fd: 0.8 }); return;
  }
  // los buzones
  const a = s - TB; C.pueblo({ t: s, sin: [0, 1], f: (i) => ({ mira: [0, 0.4], y: 0.05 * Math.abs(Math.sin(s * 8 + i)) }) }); X.sombra(2.8, 0, 1.0, 0.3); camara(W, via(a, [[0, [-0.5, 1.5, 4.2], [-0.42, 1.16, 0]], [0.7, [-0.1, 1.5, 4.3], [-0.06, 1.18, 0], 'r'], [D + 0.3 - TB, [0.24, 1.52, 4.6], [0.16, 1.2, 0], 'r']]), sacude(a, [[0.05, 0.02], [0.17, 0.02], [0.29, 0.02], [0.41, 0.02], [0.53, 0.02]])); [0, 1, 2, 3, 4, 5].forEach(i => { const T = 0.06 + 0.12 * i, u = Math.pow(tramo(a, T - 0.14, T), 2), g = bam(T, a); C.buzon(i, { x: -1.02 + i * 0.41, y: 0, z: 1.3 - i * 0.46, ry: 0.12, sombrero: u, est: 1 - 0.09 * g }); });
  for (let i = 0; i < 16; i++) { const u = (a - 0.5 - 0.06 * i) / 0.8; if (u > 0 && u < 1) { const q = Math.floor(6 * K.rd(i, 1)); X.moneda(-1.02 + q * 0.41 + 0.3 * (K.rd(i, 2) - 0.5) * u, 1.05 + 1.1 * u - 1.6 * u * u, 1.62 - q * 0.46, a * 13 + i, i, a * 9, 0.4); } }
};

// 3 · LO QUE NADIE PUBLICA. (2,4 s sin voz) Pasan las décadas y ella no cambia: el del tractor, manotazo; los tres nietos del barco, DON'T. YOU. DARE! · todo eso estaba en un móvil lleno de corazones: RICH ON ONE STOCK! · «Now…»: se apaga · se abren las puertas de un almacén: CIEN latas como ella, sonriendo · clic… clic-clic… se apagan 58 · ¡BUM!: quedan CUATRO: 4 IN 100, más grande que los 375 millones.
const E3 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, T1 = 0.42, TB = 0.74, Z = [1.06, 1.3, 1.54], TM = 1.8, TN = 2.99, TP = 3.16, TL = m[1] - 0.22, TO = m[2] - 0.02, TF = m[4] - 0.3, TG = m[4] - 0.18;
  if (s < TM) {
    const b = s < TB, zs = b ? [T1] : Z, ult = zs.filter(T => s > T - 0.1).pop(), z = ult == null ? -9 : s - ult, g = zs.reduce((a, T) => a + bam(T, s), 0), al = suave(tramo(s, zs[0] - 0.24, zs[0] - 0.08)), gp = z > -0.1 && z < 0.07 ? suave(tramo(z, -0.09, 0.01)) : z >= 0.07 ? 1 - suave(tramo(z, 0.07, 0.15)) : 0; C.salonD(b ? 0 : 1); X.sombra(2.4, 0, 1.0, 0.3); camara(W, via(s, b ? [[0, [0.18, 1.34, 4.4], [0.18, 1.08, 0]], [TB, [0.18, 1.3, 4.05], [0.16, 1.06, 0], 'r']] : [[TB, [0.2, 1.4, 4.7], [0.2, 1.04, 0]], [TM, [0.18, 1.34, 4.2], [0.16, 1.02, 0], 'r']]), sacude(s, b ? [[T1, 0.06]] : [[Z[0], 0.05], [Z[1], 0.06], [Z[2], 0.1]]));
    const LX = b ? -0.36 : -0.42; C.peana({ x: LX, y: 0, z: 0 }); C.lata({ t, x: LX, y: 0.46, z: 0, esc: 0.86, aplasta: 1 + 0.03 * g, giro: 0.24, abre: 0.58, mx: 0.8, my: b ? 0.1 : -0.4, cejaA: 0.5, cejaT: 0.8, bw: 0.06, bc: -0.014, bd: 0.01, mi: mezcla([0.6, 1.0, 0.3], b ? [0.84, 0.72, 0.44] : [0.92, 0.42 + 0.04 * Math.sin(s * 9), 0.62], gp), di: gp > 0.5 ? [0.8, -0.2, 0.3] : [0.4, 1, 0], pi: gp > 0.5 ? [0, -1, 0.3] : [0, 0, 1], fi: 0.04, md: [-0.42, 0.42, 0.34], dd: [0.6, 0.1, 0.3], pd: [0, 0, -1], fd: 0.6 });
    if (b) { const re = z > 0 ? Math.min(1, z / 0.12) : 0; C.heredero({ x: 0.76 + 0.12 * re, y: 0, z: 0.0, esc: 0.94, ry: -0.8, incl: 0.1 - 0.22 * re, abre: z > 0 ? 1.35 : 1, cejaA: z > 0 ? 1.2 : 0.4, bw: z > 0 ? 0.07 : 0.12, bd: z > 0 ? 0.09 : 0.012, bu: z > 0 ? 0.02 : 0.006, bc: z > 0 ? 0 : 0.05, md: mezcla([-0.3, 0.98, 0.62], [-0.5, 1.5, 0.3], re), dd: z > 0 ? [-0.3, 1, 0] : [0, 0.1, 1], pd: [0, 0, 1], fd: z > 0 ? 0 : 0.3, mi: [0.3, 0.72, 0.5], di: [0, 0.6, 0.8], pi: [0, 0, -1], fi: 0.8 }); C.retrato('tractor', { x: 0.82 + 0.08 * re, y: 0.78 + 0.1 * re, z: 0.72, rz: -0.08 - 0.3 * re, ry: -0.1 }); F.chispas(s, T1, [0.34, 1.12, 0.7], 1.3, 14); }
    else { [0, 1, 2].forEach(i => { const re = s > Z[i] ? Math.min(1, (s - Z[i]) / 0.12) : 0; C.nieto(i, { esc: 0.88, x: 0.2 + i * 0.4 + 0.08 * re, y: 0.05 * re * Math.abs(Math.sin((s - Z[i]) * 14)) * Math.exp(-(s - Z[i]) * 3), z: 0.86 - i * 0.44, ry: -0.7, incl: 0.1 - 0.24 * re, bw: re ? 0.06 : 0.1, bd: re ? 0.08 : 0.012, bu: re ? 0.02 : 0.005, bc: re ? 0 : 0.05, cejaA: re ? 1.2 : 0.4, md: mezcla([-0.24, 0.78, 0.46], [-0.4, 1.12, 0.2], re), dd: re ? [-0.3, 1, 0] : [0, 0.4, 1], pd: [0, 0.6, 0.6], fd: re ? 0 : 0.2 }); F.chispas(s, Z[i], [0.1 + 0.36 * i, 0.98, 0.9 - 0.3 * i], 1.1, 10); }); C.retrato('barco', { x: 0.62, y: 1.62 + 0.03 * Math.sin(s * 6), z: -0.3, rz: 0.06, esc: 1.1 }); }
    return;
  }
  if (s < TP) {
    // todo eso estaba en un móvil
    const a = s - TM, L = TP - TM, off = s > TN, fr = s > m[0] - 0.42 ? 1 : 0; C.almacen({ luz: 0.12 }); X.sombra(2.4, 0, 1.0, 0.3); camara(W, via(a, [[0, [0, 1.14, 2.5], [0, 1.1, 0]], [0.4, [0, 1.16, 3.7], [0, 1.08, 0], 'g'], [L, [0, 1.16, 4.0], [0, 1.06, 0], 'r']])); const ca = off ? Math.pow(tramo(s, TN + 0.06, TP), 2) : 0; C.movil({ x: 0, y: 1.1 - 0.5 * ca, z: 0.3, rx: -1.3 * ca, rz: 0.02 * Math.sin(a * 5) * (1 - fr), pant: 'viral', luz: off ? 0.03 : fr ? 0.72 : 1.05 }); for (let i = 0; i < 13; i++) { const T = 0.08 + 0.06 * i, u = a - T; if (u < 0) continue; const uf = Math.min(u, Math.max(0, m[0] - 0.42 - TM - T)), c = Math.max(0, u - uf), y = 0.5 + 1.25 * uf + 0.1 * Math.sin(uf * 6 + i) - 3.4 * c * c, x = (i % 2 ? 1 : -1) * (0.36 + 0.3 * K.rd(i, 1)) + 0.08 * Math.sin(uf * 7 + i); if (y < 0) continue; C.corazon(i, { x, y, z: 0.62 + 0.2 * K.rd(i, 2), esc: 0.62 * rebote(Math.min(1, u / 0.16)), rz: 0.2 * Math.sin(uf * 6 + i) + c * 3 }); } return;
  }
  // el almacén
  const ab = suave(tramo(s, TP + 0.04, TL)), enc = (i) => { const c = i % 10 - 4.5, r = Math.floor(i / 10) - 4.5; return TL - 0.1 + 0.05 * Math.hypot(c, r); }, AP = (i) => TO + (m[3] + 0.98 - TO) * T58[i], fin = s > TG; const on = (i) => { if (s < enc(i)) return 0.02; if (C.GAN.includes(i)) return 1; const k = QUE[i]; if (k < 58) return s > AP(k) ? 0 : 1; return fin ? 0.2 : 1; }; let vi = 0; for (let i = 0; i < 100; i++) vi += on(i); vi /= 100;
  C.almacen({ luz: 0.1 + 0.8 * vi, cal: [0.3 + 0.9 * vi, 0, 3.4, 3.4, 0xffe0a0] }); X.sombra(4.5, 0, 2.0, 1.5); camara(W, via(s, [[TP, [0, 1.9, 8.6], [0, 1.8, 0]], [TL, [0, 2.3, 9.4], [0, 2.3, 0], 's'], [TL + 0.5, [0, 3.7, 13.4], [0, 3.3, 0], 's'], [TO, [0, 3.7, 12.9], [0, 3.3, 0], 'r'], [TG, [0, 3.6, 12.4], [0, 3.2, 0], 'r'], [TG + 0.16, [0, 3.7, 13.3], [0, 3.3, 0], 'g'], [D + 0.3, [0, 3.6, 12.4], [0, 3.24, 0], 'r']]), sacude(s, [[TL - 0.04, 0.05], [TG, 0.2], [TG + 0.12, 0.08]]));
  C.cien({ x: 0, y: 0.06, z: -0.6, oro: fin ? 1 : 0, on, bota: (i) => (s > enc(i) && s < enc(i) + 1.5 && on(i) > 0.5 ? 0.07 * Math.abs(Math.sin((s - enc(i)) * 11 + i)) * Math.exp(-(s - enc(i)) * 1.6) : 0), gira: (i) => (on(i) > 0.5 && s < TO ? 0.3 * Math.sin(s * 7 + i) : 0) }); if (ab < 1) C.puertas(ab, 1.4); const tr = suave(tramo(s, TO + 0.4, TG)); C.lata({ t, x: 0, y: 0, z: 2.6, ry: PI3 + 0.3 * Math.sin(s * 2) * (s < TO ? 1 : 0.4), esc: 1.0, lado: 0.0, incl: 0.0, aplasta: 1 - 0.05 * tr, mi: s < TO ? [0.62, 1.0 + 0.05 * Math.sin(s * 10), 0.1] : mezcla([0.62, 1.0, 0.1], [0.5, 0.28, 0.1], suave(tramo(s, TO, TO + 0.5))), di: s < TO + 0.2 ? [0.3 * Math.sin(s * 10), 1, 0] : [0.1, -1, 0], pi: [0, 0, -1], fi: 0.1, md: [-0.5, 0.28, 0.1] });
  if (fin) { C.GAN.forEach((i, n) => { const p = 0.12 * Math.sin(s * 3 + n); X.halo({ x: (i % 10 - 4.5) * 0.62, y: 0.06 + (9 - Math.floor(i / 10)) * 0.68 + 0.26, z: -0.1, esc: 1.7 + p, op: 0.85, color: 0xffd070 }); }); const u = s - TG, c = u < 0.0 ? 1 : 0, q = bam(TG, s); C.frase('cua', '4 IN 100', { x: 0, y: 2.92, z: 4.6, esc: 0.71 * (1 + 0.14 * q), rx: -0.04, rz: -0.02 }); F.humo(s, TG, [0, 3.3, 4.2, 1], 2.4, 14); }
};

// 4 · «This town picked one of those»: su propia lata, la morada, brilla en el muro; el pueblecito se asoma a mirarla · «Most stocks aren't»: se vuelve hacia nosotros, entre las dormidas · se quita la banda de miss: …I GOT LUCKY.
const E4 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, TV = m[1] - 0.18; if (s >= TV) { suerte(C, K, X, F, W, s - TV, t, D - TV + 1.08); return; }
  const on = (i) => (C.GAN.includes(i) ? 1 : QUE[i] < 58 ? 0 : 0.2), P = [(C.SUYA % 10 - 4.5) * 0.62, 0.06 + (9 - Math.floor(C.SUYA / 10)) * 0.68 + 0.26], pu = rebote(tramo(s, 0.3, 0.52)); C.almacen({ luz: 0.2 }); X.sombra(3, P[0], 2.4, 0); camara(W, via(s, [[0, [P[0] - 0.7, P[1] + 0.3, 5.4], [P[0] - 0.4, P[1] + 0.0, 0]], [TV, [P[0] - 0.2, P[1] + 0.14, 3.5], [P[0] - 0.12, P[1] - 0.1, 0], 's']])); C.cien({ x: 0, y: 0.06, z: -0.6, oro: 1, on, bota: (i) => (i === C.SUYA ? 0.06 * Math.abs(Math.sin(s * 9)) : 0) }); C.GAN.forEach(i => X.halo({ x: (i % 10 - 4.5) * 0.62, y: 0.06 + (9 - Math.floor(i / 10)) * 0.68 + 0.26, z: -0.15, esc: i === C.SUYA ? 1.7 : 1.3, op: i === C.SUYA ? 0.5 : 0.7, color: 0xffd070 }));
  // el pueblo, asomado a su balda
  [2, 5, 4, 7, 9].forEach((i, n) => { const u = rebote(tramo(s, 0.28 + 0.07 * n, 0.5 + 0.07 * n)), x = P[0] - 0.86 + n * 0.42; C.casa(i, { x, y: P[1] - 1.42 + 0.44 * u + 0.03 * Math.abs(Math.sin(s * 9 + n)), z: 0.7, esc: 0.86, mira: [(P[0] - x) * 1.6, 1], boca: 1 }); });
};

// 5 · LA PREGUNTA. …I GOT LUCKY. (0,95 s más de silencio) · vuelve el color: se tapa la etiqueta con las dos manos, mira a los lados y silba. Burbujas con interrogación: WHICH SODA?
const E5 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, g = e.seg[0], m = g.marcas, D = e.fin - e.ini - 0.3, T1 = g.ini - 0.12, A4 = ESC[5].ini - ESC[4].ini - (ESC[4].seg[0].marcas[1] - 0.18); if (s < T1) { suerte(C, K, X, F, W, A4 + s, t, A4 + T1); return; }
  const a = s - T1, L = D + 0.3 - T1, u = rebote(tramo(a, 0.02, 0.2)), mi = Math.sin(a * 6.5), si = 0.5 + 0.5 * Math.sin(a * 11); C.pueblo({ t: s, sin: [0, 1], f: (i) => ({ mira: [0.9 * mi, 0.2] }) }); X.sombra(2.6, 0, 0.9, 0.2); camara(W, via(a, [[0, [0, 1.3, 4.1], [0, 0.98, 0]], [L, [0, 1.26, 3.6], [0, 0.97, 0], 'r']])); C.lata({ t, x: 0, y: 0, z: 0.2, esc: 1.04, banda: 0, lado: 0.05 * Math.sin(a * 5), abre: 1.05, mx: 0.95 * Math.sign(mi) * Math.min(1, Math.abs(mi) * 2.4), my: 0.1, cejaA: 1, cejaT: -0.2, bw: 0.026, bu: 0.016 + 0.006 * si, bd: 0.02 + 0.01 * si, bc: 0, mi: mezcla([0.56, 0.3, 0.2], [0.2, 0.29, 0.6], u), di: [-0.98, 0.1, 0], pi: [0, 0, -1], fi: 0.12, ci: [1, 0.1, 0.4], md: mezcla([-0.56, 0.3, 0.2], [-0.19, 0.33, 0.62], u), dd: [0.98, 0.1, 0], pd: [0, 0, -1], fd: 0.12, cd: [-1, 0.1, 0.4] });
  [[-0.66, 0.98, 0.0], [0.66, 1.1, 0.16], [-0.56, 1.44, 0.34], [0.52, 1.5, 0.5], [0.0, 1.62, 0.24]].forEach(([x, y, f], i) => { const T = 0.1 + 0.17 * i, q = a - T; if (q <= 0) return; const v = rebote(Math.min(1, q / 0.2)); C.burbuja(i, { x: x + 0.05 * Math.sin(a * 3 + i), y: y - 0.26 * (1 - Math.min(1, q / 0.9)) + 0.05 * Math.sin(a * 2.4 + i * 2), z: 0.75 - 0.1 * i, esc: (0.3 + 0.06 * (i % 3)) * v }); });
};

// 6 · ENVÍO Y BUCLE. El de «ALL IN!», en la mecedora, abrazado a UNA lata; en el móvil: 100 % · 1 STOCK. Ella mira a cámara pidiendo ayuda. Él, de la emoción, la agita. Y la agita · la deja en la mecedora: tiembla, y la espuma sube por el cuello. Fotograma 0.
const E6 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, F6 = e.fin - e.ini, q = s - F6, TA = F6 - 1.55;
  if (s < TA) {
    const ag = suave(tramo(s, 0.5, 1.5)), fr = 30 + 6 * ag, z = Math.sin(s * fr) * (0.02 + 0.075 * ag), ba = 0.05 * Math.sin(s * 4); C.pueblo({ t: s, f: (i) => ({ mira: [-0.8 * Math.sign(C.SIT[i][0]), 0.6] }), sin: [0, 1] }); X.sombra(2.7, 0, 0.9, 0.2); camara(W, via(s, [[0, [0.14, 1.6, 4.1], [0.1, 1.1, 0]], [TA, [0.12, 1.5, 3.6], [0.1, 1.08, 0], 'r']])); C.mecedora({ x: 0, y: 0, z: -0.12, bal: ba });
    C.forofo({ x: 0, y: -0.24, z: -0.14, incl: 0.04 + ba, abre: 0.4, feliz: 1, cab: [0.12, 0.05, 0.14 + 0.05 * Math.sin(s * 7)], bw: 0.13, bc: 0.07, bd: 0.03, bt: 0.8, cejaA: 0.9, ti: [0.2, 0.26, 0.62, 0], td: [-0.2, 0.26, 0.62, 0], mi: [0.27, 0.8 + z, 0.5], di: [-0.8, 0.3, 0.1], pi: [0, 0, -1], fi: 0.3, ci: [1, -0.4, 0.4], md: [-0.27, 0.72 + z, 0.5], dd: [0.8, 0.3, 0.1], pd: [0, 0, -1], fd: 0.3, cd: [-1, -0.4, 0.4] });
    C.lata({ t, x: 0.0, y: 0.33 + z, z: 0.32, esc: 0.55, rz: 0.1 + 0.05 * Math.sin(s * fr * 0.9) * ag, tiembla: ag, espuma: 0.5 * suave(tramo(s, 1.2, TA)), abre: 1.3, mx: 0.05, my: 0.1, ojoG: 1.06, pup: 0.75, cejaA: 1.1, cejaT: -1, bw: 0.07, bu: 0.012, bd: 0.012 + 0.03 * ag, bc: -0.03, manos: 0, banda: 1 }); C.movil({ x: 0.57, y: 1.02, z: 0.5, ry: -0.24, rz: -0.07 + 0.02 * Math.sin(s * 5), esc: 0.44, pant: 'cien' }); return;
  }
  camara(W, via(q, [[TA - F6, [0.05, 1.8, 4.3], [0.03, 1.22, 0]], [0, CAM0[0], CAM0[1], 'r']])); plaza0(C, K, X, F, W, q); { const u = suave(tramo(q, TA - F6 + 0.02, TA - F6 + 0.5)); if (u < 1) [0, 1].forEach(i => { const k = i ? -1 : 1, H = mezcla([k * 0.5, 1.05, 0.4], [k * 1.9, 1.5, 1.6], u); C.manoV(i, { s: [H[0] + k * 1.3, H[1] - 0.5, H[2] + 0.9], m: H, d: [-k * 0.6, 0.7, 0], p: [0, 0, -1], f: 0.1, c: [0, -1, 0.3] }); }); }
};


// ——— efectos de sonido; todos salen de las marcas (las mismas cuentas que en las escenas). El hilo: una sintonía de refresco propia (silbido, ukelele y contrabajo): en 1919 suena en un gramófono; con las décadas va cada vez más deprisa, hasta que alguien para la cinta («Now…»). En el almacén no hay música: un zumbido, los clics y el ¡bum! de «4 IN 100». «…I got lucky» es la sintonía, sola, en caja de música. Los golpes gordos caen en los huecos de la voz; el taponazo, antes de la primera palabra ———
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, D: e.fin - e.ini - 0.3, F: e.fin - e.ini, M: e.seg.flatMap(g => g.marcas), ini: e.seg[0].ini, v: e.seg[0].ini + e.seg[0].dur })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { const { M: m } = a[0]; pon(0, 0, 'sod-burbujea', 0.12); pon(0, 0.285, 'sod-pop', 0.6); pon(0, 0.31, 'sod-geiser', 0.13); pon(0, 0.4, 'sod-mus-a', 0.076, a[0].D); pon(0, 1.02, 'sod-paraguas', 0.05); pon(0, 1.24, 'sod-paraguas', 0.05); pon(0, 1.22, 'sod-puntillas', 0.028); pon(0, 1.935, 'sod-zas', 0.5); pon(0, 2.61, 'sod-clic', 0.05); pon(0, m[0] + 0.49, 'sod-cae', 0.24); pon(0, m[1] - 0.06, 'sod-acerca', 0.11); }
  { const { M: m } = a[1], TB = m[1] - 0.24; pon(1, 0.02, 'sod-mus-b', 0.055, a[1].D); pon(1, 1.33, 'sod-telon', 0.15); pon(1, TB + 0.19, 'sod-cajon', 0.3); pon(1, 4.93, 'sod-galletas', 0.14); pon(1, 5.0, 'sod-calderilla', 0.03); pon(1, m[5] - 0.14, 'sod-abrazo', 0.2); pon(1, m[5] + 0.32, 'sod-color', 0.03); }
  { const { M: m } = a[2], TK = [m[0] - 0.12, m[0] + 0.26, m[0] + 0.6], TB = m[2] - 0.2; pon(2, 0.02, 'sod-mus-c', 0.074, a[2].D); pon(2, 0.3, 'sod-pluma', 0.045); pon(2, TK[0] - 0.005, 'sod-sello', 0.36); pon(2, TK[1], 'sod-sello', 0.085); pon(2, TK[2], 'sod-sello', 0.085); pon(2, m[1] - 0.02, 'sod-asoma', 0.028); [0, 1, 2, 3, 4, 5].forEach(i => pon(2, TB + 0.055 + 0.12 * i, 'sod-chistera' + i, i < 2 ? 0.16 : 0.03)); pon(2, m[2] + 0.4, 'sod-calderilla', 0.024); }
  { const { M: m } = a[3], TP = 3.16, TL = m[1] - 0.22, TO = m[2] - 0.02, TG = m[4] - 0.18; pon(3, 0, 'sod-mus-d', 0.17); pon(3, 0.415, 'sod-zas', 0.5); [1.055, 1.295, 1.535].forEach((t, i) => pon(3, t, i < 2 ? 'sod-zas' + (i + 1) : 'sod-zas4', i < 2 ? 0.44 : 0.52)); pon(3, 1.86, 'sod-corazones', 0.1); pon(3, 2.98, 'sod-apaga', 0.16); pon(3, TP + 0.02, 'sod-puertas', 0.2); pon(3, TL - 0.02, 'sod-luces', 0.38); pon(3, TL + 0.24, 'sod-holas', 0.026); pon(3, TL + 0.1, 'sod-dron', 0.16); pon(3, TO, 'sod-clics', 0.045); pon(3, TG - 0.005, 'sod-bum', 0.62); pon(3, m[5] + 0.86, 'sod-latido', 0.22); }
  { const { M: m, D } = a[4]; pon(4, 0.95, 'sod-latido', 0.2); pon(4, m[1] - 0.2, 'sod-vuelta', 0.13); pon(4, m[1] + 0.78, 'sod-banda', 0.12); pon(4, m[1] + 0.8, 'sod-mus-e', 0.2, a[5].i + a[5].ini - 0.14 - a[4].i); }
  { const { M: m, ini, D } = a[5]; pon(5, ini - 0.13, 'sod-pop', 0.2); pon(5, ini - 0.1, 'sod-mus-f', 0.074, a[6].i + a[6].F - 1.55 - a[5].i); [0, 1, 2, 3, 4].forEach(i => pon(5, ini - 0.02 + 0.17 * i, 'sod-burbuja' + i, 0.03)); pon(5, m[0] + 1.0, 'sod-silba', 0.09); }
  { const { F: f } = a[6]; pon(6, 0.5, 'sod-agita', 0.07, f - 1.57); pon(6, f - 1.56, 'sod-deja', 0.26); pon(6, f - 1.5, 'sod-mecedora', 0.14); pon(6, f - 1.6, 'sod-sube-gas', 0.16); }
  return g;
};

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar(); W.F.empieza(); W.V.empieza(); W.G.empieza(); W.SOD.empieza(t); [E0, E1, E2, E3, E4, E5, E6][k](t, s, e, W, X, W.F, W.SOD, W.G, W.V); W.SOD.acaba(); W.G.acaba(); W.V.acaba(); W.F.acaba(); X.cierra();
};

const pildoras = { 'en-soda-town': pildora3d({ slug: 'en-soda-town', cuenta: 'en', voz: VOZ_ELEVEN,
  T: { en: { titulo: 'One soda stock. One tiny town. $375 million', guion: GUION } },
  fijo: () => '<div class="hud i fmt">TRUE STORY</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
  cssExtra: CSS, scriptExtra: 'const SIN_TABLERO = 1, PI3 = Math.PI;\n' + PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + VIV.SCRIPT + '\n' + GEM.SCRIPT + '\n' + CAR.SCRIPT + '\n' + SOD.SCRIPT + '\n' + COMUN + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ["E5", E5], ["E6", E6]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
  escenas: ESCENAS, tres: TRES, golpes, cola: 1.98, corte2d: 'seco', sonidos: { escena: null }, musica: false, inicio: 0.52, pausas: { 0: { dur: 0.52 }, 3: { dur: 2.65 }, 5: { dur: 1.2 } }, texto: { en: TEXTO } }) };
module.exports = { pildoras, GUION, PALABRAS };
