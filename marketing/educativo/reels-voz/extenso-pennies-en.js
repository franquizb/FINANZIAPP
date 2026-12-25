// Formato extenso (≈32 s) · @finanziapp (EE. UU.), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js + _vivos3d.js + _gemelos3d.js + _cara3d.js + _carretilla3d.js). Sale el miércoles 6-ene-2027, 11:00 de Nueva York.
// en-oily-pennies · «His last paycheck came in pennies. Ninety-one thousand of them. Covered in oil.» HISTORIA REAL. Guion, fuentes, cuentas y portada: guiones/2027-01-en-oily-pennies.md.
// Voz: VOZ_ELEVEN (Jon), sin tocar sus ajustes; tomas grabadas el 25-dic-2026. La carretilla del «LAST TRIP.», el teléfono con corbata, los centavos con aceite, el libro de cuentas y las otras 43 carretillas: _carretilla3d.js.
//
// Fuentes (leídas el 25-dic-2026):
// - Demanda del Departamento de Trabajo de EE. UU. (Distrito Norte de Georgia, 3:21-cv-00220, 30-12-2021): el 26-1-2021 el extrabajador llamó a la Wage and Hour Division porque no le habían pagado el último sueldo; el 12-3-2021 le dejaron
//   «approximately 91,500 pennies on [his] driveway» y encima «a copy of [his] paycheck with an expletive written on the outside». https://storage.courtlistener.com/recap/gov.uscourts.gand.298463/gov.uscourts.gand.298463.1.0.pdf
// - FOX 5 Atlanta, 16-6-2023 (copia el comunicado oficial): «The court ordered the auto shop operator to pay $39,934, representing back wages owed and an equal amount in liquidated damages, to nine workers.»
// - Associated Press, 1-4-2021: «oil- or grease-covered pennies dumped at the end of his driveway», «which he stored in a wheelbarrow in his garage».
// - Departamento de Trabajo: último sueldo https://www.dol.gov/general/topic/wages/lastpaycheck · represalias (Fact Sheet 77A) https://www.dol.gov/agencies/whd/fact-sheets/77a-flsa-prohibiting-retaliation · teléfono 1-866-487-9243
// - Ni nombres, ni el taller, ni el pueblo. Fue un pleito civil con sentencia pactada: ni «delito» ni «cárcel». Al jefe no se le ve la cara.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), VIV = require('./_vivos3d'), GEM = require('./_gemelos3d'), CAR = require('./_cara3d'), CRT = require('./_carretilla3d');

// ——— cuentas ———
cuadra('91,500 centavos son $915', 91500 / 100, 915);
cuadra('«almost forty thousand»: $39,934', 39934 < 40000 && 39934 > 39500, true);
cuadra('«about four million pennies»: 3.993.400', Math.round(39934 * 100 / 1e5) / 10, 4);
cuadra('la mitad, sueldos; la otra mitad, indemnización', 39934 / 2, 19967);
cuadra('hacen falta 44 carretillas como la suya', Math.ceil(39934 / 915), 44);
cuadra('miércoles 6/1/2027', new Date(Date.UTC(2027, 0, 6)).getUTCDay(), 3);


const TEXTO = `His last paycheck came in pennies. 91,500 of them, covered in oil. 🛞

True story. An auto shop in Georgia. A worker quit in November 2020. By January his last paycheck, $915, still hadn't come, so he called the U.S. Department of Labor. In March 2021 the pennies landed on his driveway: about 500 pounds of them, with his pay stub on top.

Then the Labor Department looked at the books. Nine workers hadn't been getting proper overtime pay.

In June 2023 a court ordered the shop to pay $39,934: half in back wages, half in damages. He had asked for $915. He got $8,690. The rest went to his coworkers.

And the pennies? He kept them in a wheelbarrow in his garage and spent an hour or two a night trying to clean them. He got through about $5 worth. Then a coin-counting company picked them all up, gave him an even $1,000 and donated to two animal shelters.

If your last check doesn't show up:
• Federal law doesn't set a deadline for it, but many states do. Check yours.
• Regular payday came and went? Call the Wage and Hour Division, 1-866-487-9243, or your state labor office. It's confidential.
• Keep your hours, pay stubs and texts.
• Punishing you for filing a wage complaint is illegal, even if you've already left.

Who just put in their two weeks? Send them this 👇
What's the worst last day you've had at a job?

General information, not legal advice. Educational only, not financial advice.

Sources: U.S. Department of Labor complaint, N.D. Ga., No. 3:21-cv-00220; FOX 5 Atlanta (June 16, 2023); McClatchy (June 19, 2023); AP (April 1, 2021); dol.gov. Checked Dec 25, 2026.

#truestory #work #paycheck #laborrights`;
cuadra('texto: ≤ 1.900 caracteres', [...TEXTO].length <= 1900, true);

const GUION = [
  [0, 'His *last paycheck* came in §*pennies*. §*{{91,000|Ninety-one thousand}}* of them. §Covered in *oil*.'],
  [1, 'His boss §*dumped them* on his driveway. §All because the guy §*called the Labor Department* §about the §*{{$900|nine hundred bucks}}* he was owed.'],
  [2, '*Big mistake*. §The feds §*opened the books*. §*Nine people* hadn’t been getting §their *overtime*.'],
  [3, 'A court §ordered the boss to pay §almost *{{$40,000|forty thousand dollars}}*. §That’s about §*{{4 million|four million}} pennies*.'],
  [4, 'So if payday comes and goes §with *no last check*, §*call the Labor Department*. §*Getting back at you* for it §is *illegal*.'],
  [5, 'Send this to whoever §just *put in* their §*two weeks*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 85 y 120 palabras', PALABRAS >= 85 && PALABRAS <= 120, true);

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .rt { position: absolute; left: 50%; top: 1500px; padding: 11px 34px 16px; border-radius: 22px; background: rgba(9,14,27,.94); border: 4px solid #ffb35c; color: #fff; font-size: 66px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; box-shadow: 0 12px 44px rgba(0,0,0,.45); font-variant-numeric: tabular-nums; }
  .rt i { font-style: normal; color: #ffb35c; }
  .nota { position: absolute; left: 50%; white-space: nowrap; top: 1610px; font: 600 27px/1.34 ${MONO}; color: #e2e8f4; background: rgba(7,11,22,.88); border-radius: 10px; padding: 7px 14px; opacity: 0; }
  .boc { position: absolute; left: 50%; top: 500px; background: #fff; border: 9px solid #141b2c; border-radius: 46px; padding: 12px 42px 20px; color: #141b2c; font-size: 72px; line-height: 1.04; font-weight: 900; letter-spacing: -.025em; white-space: nowrap; text-align: center; opacity: 0; box-shadow: 0 10px 34px rgba(0,0,0,.35); --x: 50%; }
  .boc::after { content: ''; position: absolute; left: var(--x); bottom: -33px; width: 48px; height: 48px; background: inherit; border-right: 9px solid #141b2c; border-bottom: 9px solid #141b2c; transform: translateX(-50%) skewX(12deg) rotate(45deg); border-radius: 0 0 10px 0; }
  .flash { position: absolute; inset: 0; background: radial-gradient(circle at 50% 56%, rgba(255,240,220,.98) 0%, rgba(255,190,120,.5) 34%, rgba(255,160,80,0) 74%); opacity: 0; mix-blend-mode: screen; }
  .man { position: absolute; opacity: 0; transform-origin: 50% 30%; filter: drop-shadow(0 6px 10px rgba(0,0,0,.35)); }
  .tab { position: absolute; left: 48px; right: 48px; top: 484px; background: linear-gradient(180deg, #17203a, #0e1528); border: 7px solid #ffb35c; border-radius: 40px; padding: 26px 40px 30px; color: #fff; box-shadow: 0 24px 80px rgba(0,0,0,.55); opacity: 0; }
  .tab h2 { margin: 0 0 16px; font-size: 92px; line-height: 1; font-weight: 900; letter-spacing: -.03em; color: #ffb35c; text-align: center; white-space: nowrap; }
  .fi { display: flex; align-items: center; gap: 24px; padding: 13px 0; border-top: 3px solid rgba(255,255,255,.14); opacity: 0; }
  .fi u { text-decoration: none; flex: 0 0 74px; height: 74px; border-radius: 50%; background: #ffb35c; color: #141b2c; font-size: 50px; font-weight: 900; display: flex; align-items: center; justify-content: center; }
  .fi b { font-size: 53px; line-height: 1.12; font-weight: 800; letter-spacing: -.02em; } .fi b em { font-style: normal; color: #ffd98a; font-weight: 900; } .fi b s { text-decoration: none; display: block; font-size: 38px; font-weight: 600; color: #b8c4dc; letter-spacing: 0; margin-top: 3px; } .fi b em.n { font-size: 92px; line-height: 1.02; letter-spacing: -.02em; }
  .sel { position: absolute; left: 50%; top: 1158px; color: #ff4a4a; border: 11px solid #ff4a4a; border-radius: 24px; background: rgba(20,8,12,.94); padding: 6px 34px 14px; font-size: 76px; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; box-shadow: 0 16px 50px rgba(0,0,0,.5); }
`;
const T5 = 'translateX(-50%)', caj = (cls, txt, st, dt) => `<div class="${cls}" data-t="${dt == null ? T5 : dt}"${st ? ` style="${st}"` : ''}>${txt}</div>`;
const mancha = (n, x, y, w, k) => { const P = [[[50, 8], [66, 2], [80, 14], [94, 22], [97, 40], [90, 54], [98, 66], [84, 76], [70, 74], [58, 84], [40, 80], [28, 86], [14, 74], [4, 60], [10, 44], [2, 30], [18, 20], [32, 22]], [[44, 4], [62, 8], [78, 4], [90, 20], [84, 36], [98, 48], [88, 64], [74, 66], [66, 80], [46, 76], [34, 84], [20, 72], [6, 66], [10, 48], [2, 34], [16, 22], [26, 10]]][k % 2], n_ = P.length, d = P.map(([a, b], i) => { const [c, e] = P[(i + 1) % n_]; return (i ? '' : 'M' + (P[n_ - 1][0] + a) / 2 + ' ' + (P[n_ - 1][1] + b) / 2) + 'Q' + a + ' ' + b + ' ' + (a + c) / 2 + ' ' + (b + e) / 2; }).join('') + 'Z', g = [[30, 70, 5, 46], [56, 74, 6.5, 72], [76, 66, 4, 34]].map(([a, b, r, l]) => `<path d="M${a - r} ${b}L${a - r * 0.72} ${b + l}A${r * 0.98} ${r * 1.15} 0 1 0 ${a + r * 0.72} ${b + l}L${a + r} ${b}Z"/>`).join(''); return `<svg class="man ${n}" data-t="" style="left:${x}px;top:${y}px;width:${w}px" viewBox="-4 -4 108 168"><g fill="#07080e">${g}<path d="${d}"/></g><g fill="none" stroke="rgba(190,205,255,.75)" stroke-linecap="round"><path d="M18 34Q24 22 40 20" stroke-width="3.4"/><path d="M56 ${74 + 40}V${74 + 62}" stroke-width="1.8"/></g><circle cx="14" cy="42" r="1.8" fill="rgba(190,205,255,.75)"/></svg>`; };
const ESCENAS = [
  // 0 · Gancho
  { html: () => '<div class="flash"></div>' + mancha('m1', -90, 760, 380, 0) + mancha('m2', 800, 1010, 360, 1) + mancha('m3', 838, 560, 170, 0) + mancha('m4', 150, 1330, 190, 1),
    anim: function (s, e, el) { const m = e.seg[0].marcas, T0 = e.seg[0].res[e.seg[0].res.length - 1].ini - 0.06; el.querySelector('.flash').style.opacity = 0.5 * imp(s, 0.32, 9); ['.m1', '.m2', '.m3', '.m4'].forEach((q, i) => { const o = el.querySelector(q), a = s - T0 - 0.045 * i; o.style.opacity = a > 0 ? 1 : 0; if (a > 0) o.style.transform = 'translateY(' + (26 * a * (1 + 0.6 * i)).toFixed(1) + 'px) scale(' + (0.3 + 0.7 * rebote(Math.min(1, a / 0.14))).toFixed(3) + ')'; }); } },
  // 1 · La llamada
  { html: () => caj('nota f', 'January 2021', 'top:1500px;font-size:38px') + caj('rt', 'ALL HE ASKED FOR: <i>$915</i>', 'top:1500px'),
    anim: function (s, e, el) { const m = e.seg[0].marcas; ver(el.querySelector('.f'), s, m[1] - 0.04, m[2] + 0.5); ver(el.querySelector('.rt'), s, m[4] - 0.06, m[4] + 1.0); } },
  // 2 · Las cuentas
  { html: () => caj('nota', 'Source: U.S. Department of Labor', 'top:1618px') + caj('rt', '9 WORKERS. <i>NO OVERTIME.</i>', 'top:1500px'),
    anim: function (s, e, el) { const m = e.seg[0].marcas; ver(el.querySelector('.nota'), s, m[1] + 0.1); ver(el.querySelector('.rt'), s, m[3] - 0.04); } },
  // 3 · La factura
  { html: () => caj('rt', '≈ 4,000,000 <i>PENNIES</i>', 'top:1500px') + caj('nota', 'Half back wages, half damages, for 9 workers', 'top:1618px') + '<div class="flash"></div>',
    anim: function (s, e, el) { const m = e.seg[0].marcas; ver(el.querySelector('.rt'), s, m[3] - 0.04); ver(el.querySelector('.nota'), s, m[1] + 0.35); el.querySelector('.flash').style.opacity = 0.35 * imp(s, e.seg[0].res[0].ini - 0.05, 9); } },
  // 4 · YOUR TURN y la pantalla para captura
  { html: () => caj('boc b1', 'BEEP!', 'left:40px;top:905px;font-size:84px;--x:70%', '') + caj('boc b2', 'BEEP BEEP!', 'left:618px;top:1010px;font-size:58px;--x:30%', '')
      + '<div class="tab" data-t=""><h2>NO LAST CHECK?</h2><div class="fi f1"><u>1</u><b>Regular payday passed? Call<br><em class="n">1-866-487-9243</em><s>U.S. Wage and Hour Division. Confidential.</s></b></div><div class="fi f2"><u>2</u><b>Or your <em>state labor office</em>.<s>Some states have a deadline.</s></b></div><div class="fi f3"><u>3</u><b>Keep your <em>hours, pay stubs and texts</em>.</b></div></div>' + caj('sel', 'RETALIATION IS ILLEGAL', '') + mancha('m1', 902, 1236, 130, 0),
    anim: function (s, e, el) { const g = e.seg[0], m = g.marcas, T1 = g.ini - 0.06, tb = el.querySelector('.tab'), u = sale(tramo(s, T1, T1 + 0.24)); pop(el.querySelector('.b1'), s, 0.52, T1 - 0.05, -7); pop(el.querySelector('.b2'), s, 0.78, T1 - 0.05, 6); tb.style.opacity = s < T1 ? 0 : 1; tb.style.transform = 'translateY(' + (-90 * (1 - u)).toFixed(1) + 'px) scale(' + (0.94 + 0.06 * u).toFixed(3) + ')'; [['.f1', m[0] - 0.55], ['.f2', m[0] + 0.1], ['.f3', m[0] + 0.55]].forEach(([q, x]) => { const f = el.querySelector(q), k = sale(tramo(s, x, x + 0.22)); f.style.opacity = k; f.style.transform = 'translateX(' + (-60 * (1 - k)).toFixed(1) + 'px)'; }); const n = el.querySelector('.n'), pu = tramo(s, m[1] - 0.05, m[1] + 0.1) * (1 - tramo(s, m[1] + 1.1, m[1] + 1.4)); n.style.color = pu > 0.02 ? 'rgb(255,' + Math.round(217 - 40 * pu * Math.abs(Math.sin(s * 8))) + ',90)' : ''; const TS = m[3] - 0.05; pop(el.querySelector('.sel'), s, TS, 99, -4); const o = el.querySelector('.m1'), a = s - TS - 0.08; o.style.opacity = a > 0 ? 1 : 0; if (a > 0) o.style.transform = 'translateY(' + (20 * a).toFixed(1) + 'px) scale(' + rebote(Math.min(1, a / 0.14)).toFixed(3) + ')'; } },
  // 5 · Envío y bucle
  { html: () => caj('rt', 'YOU <i>KNOW WHO</i>', 'top:1500px'), anim: function (s, e, el) { const g = e.seg[0], m = g.marcas; ver(el.querySelector('.rt'), s, m[1] - 0.3, g.ini + g.dur - 0.06); } }
];

// ——— piezas comunes de las escenas (página): el fotograma 0 (y el último), bocadillos, vueltas ———
const COMUN = `
const J = (...a) => Object.assign({}, ...a), PULG = [0, 1, 1, 1], lim2 = (v, a, b) => Math.max(a, Math.min(b, v));
const vuelo = (A, C, u, h) => [A[0] + (C[0] - A[0]) * u, A[1] + (C[1] - A[1]) * u + 4 * h * u * (1 - u), A[2] + (C[2] - A[2]) * u], mezcla2 = (P, Q, u) => P.map((v, i) => mezcla(v, Q[i], u));
function pop(el, s, a, b, rz) { if (s < a || s > b) { el.style.opacity = 0; return; } const u = rebote(tramo(s, a, a + 0.16)), f = 1 - tramo(s, b - 0.07, b); el.style.opacity = Math.min(1, tramo(s, a, a + 0.04)) * f; el.style.transform = (el.dataset.t || '') + ' rotate(' + (rz || 0) + 'deg) scale(' + (0.55 + 0.45 * u).toFixed(3) + ')'; }
// la carretilla mira hacia arriba, con tres centavos en la nariz y la caja del camión encima: s = 0 es el fotograma 0
const CAM0 = [[0, 1.0, 3.72], [0, 0.93, 0.4]], VOLQ = (s) => [0.42 + 0.35 * tramo(s, 0, 0.3), { x: 0, y: 2.02, z: 0.1, esc: 0.92 }];
const ARR = { z: 0.4, abre: 1.32, ojoG: 1.22, pup: 0.45, mx: 0, my: 0.95, cejaA: 1.25, cejaT: -0.35, bw: 0.085, bu: 0.03, bd: 0.07, bc: 0, rubor: 0.3, mi: [0.74, 0.92, 0.42], md: [-0.74, 0.92, 0.42], ci: [1, -0.3, 0], cd: [-1, -0.3, 0], di: [-0.1, 1, 0.3], dd: [0.1, 1, 0.3], pi: [0, 0.7, 0.8], pd: [0, 0.7, 0.8], fi: 0, fd: 0 };
function mira(s, ext) { return J(ARR, { lado: 0.012 * Math.sin(s * 40), aplasta: 1 + 0.012 * Math.sin(s * 30) }, ext); }
function tresC(C, Q, n, s) { const p = Q.punto('nariz'); for (let i = 0; i < n; i++) C.cent(p[0] + [0, 0.012, -0.01][i], p[1] + 0.012 + 0.02 * i, p[2] + 0.05, 0.12 * Math.sin(i * 2 + s * 9), i * 1.7, 0.1 * Math.cos(i * 3), 1.05); }
`;

// 0 · Gancho: 0,00 la carretilla mira hacia arriba, con tres centavos en la nariz · 0,30 ¡avalancha!: 91,500 PENNIES · 1,20 silencio; un centavo resbala y le da al cristal · 1,60 asoma con el recibo en la cara: [BLEEP] ·
// 2,40 se lo quita, muy digna: LAST TRIP. · «oil»: se sacude como un perro y salpica la cámara.
const E0 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, TB = 0.28, TC = 1.2, TA = 1.56, TQ = 2.38, TL = 2.6, TO = R[R.length - 1].ini - 0.1, b = s - TB; X.sombra(3.4, 0, 1, 0.2); C.entrada({});
  const [vu, vo] = VOLQ(s), ab = suave(tramo(s, TB, TB + 0.5)), sac = tramo(s, TO - 0.12, TO) * (1 - tramo(s, TO + 0.3, TO + 0.42));
  camara(W, via(s, [[0, CAM0[0], CAM0[1]], [TB, [0, 0.99, 3.62], [0, 0.93, 0.4], 'r'], [TB + 0.2, [0.05, 1.35, 5.0], [0, 1.2, 0.2], 'g'], [TC, [-0.06, 1.3, 4.75], [0, 1.16, 0.2], 'r'], [TA, [0, 1.2, 4.5], [0, 1.08, 0.2]], [TA + 0.24, [0, 1.12, 4.3], [0, 1.0, 0.3], 'g'], [TL + 0.2, [0.05, 1.16, 4.1], [0, 1.03, 0.4]], [D, [-0.05, 1.1, 3.6], [0, 0.98, 0.4], 'r']]), sacude(s, [[TB + 0.04, 0.09], [TB + 0.2, 0.07], [TC + 0.2, 0.03], [TA, 0.04], [TO + 0.02, 0.05]]));
  if (s < 0.95) C.volquete(vu + 0.25 * tramo(s, TB, 0.9), J(vo, { y: vo.y + 2.2 * suave(tramo(s, 0.55, 0.95)) }));
  // el montón: crece de golpe, y cuando ella sale se abre un poco
  const gr = b > 0 ? rebote(tramo(b, 0.05, 0.42)) : 0, sale_ = rebote(tramo(s, TA, TA + 0.3)); if (gr > 0.01) C.monte('negro', { x: 0, z: lerp(0.1, -0.55, sale_), alto: gr * lerp(1.0, 0.94, sale_) });
  // la carretilla
  if (s < TB + 0.16) { const Q = C.carro(mira(s, { aplasta: b > 0 ? 1 - 1.6 * b : 1 + 0.012 * Math.sin(s * 30), prieto: b > 0.03 ? 1 : 0 })); if (b < 0.05) tresC(C, Q, 3, s); }
  else if (s > TA - 0.02) {
    const qu = tramo(s, TQ, TQ + 0.24), le = rebote(tramo(s, TL, TL + 0.2)), sh = sac * Math.sin(s * 74), P = C.carro(J({ x: 0, y: lerp(-0.75, 0, sale_), z: lerp(0.0, 0.6, sale_), carga: 1, aceite: 1, recibo: qu < 1 ? 1 : 0, recU: qu, aplasta: 1 + 0.1 * Math.sin(tramo(s, TA, TA + 0.4) * 2 * PI), lado: 0.1 * sh + 0.02 * Math.sin(s * 3), abre: sac > 0.3 ? 0.2 : qu < 0.3 ? 1 : 0.62 * F.parpadea(t, 0.6), prieto: sac > 0.4 ? 1 : 0, mx: s > TQ + 0.3 && s < TL + 0.5 ? 0.5 : 0.05, my: 0.05, cejaT: -0.3, cejaA: qu > 0.5 ? 0.15 : 0.6, bw: 0.14, bc: s > TL ? 0.012 : -0.03, bo: sac > 0.3 ? 0.012 : 0, mi: le > 0.02 ? mezcla([0.8, 0.5, 0.3], [0.46, 1.05, 0.5], le) : [0.8, 0.5, 0.3], ci: [1, -0.3, 0], di: le > 0.3 ? [0, 1, 0] : [0, -1, 0.3], pi: [0, 0, 1], fi: le > 0.3 ? 0.9 : 0.3, md: s > TQ - 0.16 && s < TQ + 0.3 ? mezcla([-0.8, 0.5, 0.3], [lerp(-0.3, 0.75, qu), 1.1 + 0.4 * qu, 0.75], suave(tramo(s, TQ - 0.16, TQ))) : [-0.82, 0.34, 0.2], cd: [-1, 0, 0], dd: s > TQ - 0.1 && s < TQ + 0.3 ? [0.6, 0.6, 0] : [0, -1, 0.3], fd: s > TQ - 0.1 && s < TQ + 0.3 ? 0.6 : 0.3 }));
    if (le > 0.02) { const h = P.punto('mi'); C.cartel('LAST TRIP.', { x: h[0] - 0.03, y: h[1] - 0.06, z: h[2] + 0.02, rz: 0.34 + 0.03 * Math.sin(s * 6) + 0.12 * sh, esc: 0.82 * le }); }
    if (sac > 0.02) for (let i = 0; i < 34; i++) { const a = (s - TO - 0.008 * i); if (a < 0 || a > 0.5) continue; const q = (k) => 2 * K.rd(i, k) - 1; C.gota(1.0 * q(1) * a * 2.4, 0.9 + (1.4 + K.rd(i, 2)) * a - 3.6 * a * a, 0.9 + 3.2 * K.rd(i, 3) * a, { esc: 1.6 + 1.6 * K.rd(i, 4) }); }
    for (let i = 0; i < 40; i++) { const a = s - TA - 0.004 * i; if (a < 0 || a > 0.75) continue; const q = (k) => 2 * K.rd(i, k) - 1; C.cent(1.5 * q(1) * a * 1.5, 0.7 + (2.2 + 1.2 * K.rd(i, 2)) * a - 4.6 * a * a, 0.5 + 1.5 * K.rd(i, 3) * a, a * 11 + i, i, a * 8, 1.2); }
  }
  // ya caen algunos en el fotograma 0
  if (s < TB + 0.1) for (let i = 0; i < 9; i++) { const a = s + 0.02 + 0.03 * i, y = 1.92 - 0.75 * a - 4.0 * a * a, r = (k) => 2 * K.rd(i, k + 20) - 1; if (y > 0.95) C.cent(0.55 * r(1), y, 0.55 + 0.25 * r(2), a * 12 + i, i, a * 8, 1.1); }
  // la lluvia de centavos
  if (b > 0 && b < 1.0) { for (let i = 0; i < 620; i++) { const c = 0.0008 * i, a = b - c; if (a < 0 || a > 0.42) continue; const q = (k) => 2 * K.rd(i, k) - 1, x = 1.1 * q(1), z = 0.35 + 0.75 * q(2), y0 = 2.35 + 0.4 * K.rd(i, 5), fin = 1.45 * Math.max(0, 1 - (x * x + z * z) / 3) * gr, y = y0 - 0.6 * a - 9 * a * a; if (y < fin) continue; C.cent(x + 0.6 * q(4) * a, y, z + 1.0 * K.rd(i, 6) * a, a * 13 + i, i * 1.3, a * 9 * q(3), 1.15); } for (let i = 0; i < 60; i++) { const a = b - 0.12 - 0.004 * i; if (a < 0 || a > 0.6) continue; const q = (k) => 2 * K.rd(i, k + 9) - 1; C.cent(q(1) * (0.8 + 2.4 * a), 0.4 + 2.6 * K.rd(i, 2) * a * 1.6 - 5 * a * a, 1.2 + 2.6 * K.rd(i, 3) * a, a * 12 + i, i, a * 7, 1.25); } F.humo(s, TB + 0.06, [-0.9, 0.2, 0.9], 1.0, 8); F.humo(s, TB + 0.06, [0.9, 0.2, 0.9], 1.0, 8); }
  if (b > 0.12 && s < TA - 0.02) { const co = 1 - tramo(s, TA - 0.16, TA - 0.03); X.cae('noventa', '91,500', s, TB + 0.24, { px: 540, py: 612, d: 2.5, alto: 236 * co, max: 900 * Math.max(0.05, co), rx: -0.1, rz: -0.02, mat: C.TITULO }); X.cae('centavos', 'PENNIES', s, TB + 0.36, { px: 540, py: 826, d: 2.5, alto: 128 * co, max: 760 * Math.max(0.05, co), rx: -0.1, rz: 0.015, mat: C.TITULO }); [[-0.62, 0], [-0.3, 0.3], [0.08, 0.6], [0.36, 0.15], [0.66, 0.45]].forEach(([x, f]) => { const q = ((s - TB) * 1.1 + f) % 1; if (s > TB + 0.5 && co > 0.9) C.gota(x, 1.66 - 0.55 * q * q, 2.3, { esc: 1.5 * Math.min(1, q * 5) }); }); }
  // el centavo que resbala y le da a la cámara
  if (s > TC - 0.02 && s < TC + 0.62) { const a = s - TC, u = tramo(a, 0, 0.2), ca = tramo(a, 0.36, 0.6); const P = u < 1 ? mezcla([0.25, 1.35, 0.5], [0.0, 1.12, 3.95], u * u) : [0.02 * Math.sin(a * 60) * (1 - ca), 1.12 - 1.3 * ca * ca, 3.95 + 0.1 * ca]; C.cent(P[0], P[1], P[2], PI / 2 + (u < 1 ? u * 14 : 0) + 0.8 * ca, 0.3, 0.2, u < 1 ? 1.3 : 1.35, true); }
};

// 1 · La bota del jefe pisa la palanca y vuelca los centavos en la entrada · la casa de muñecas: el trabajador llama, arriba contesta el teléfono con corbata y apunta $915 · abajo, en el sótano, a una sombra se le enciende una bombilla negra.
const E1 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, T1 = m[1] - 0.1, T2 = m[2] - 0.02, T3 = m[3] + 0.16, T4 = m[4] + 0.92, GE = C.GE;
  if (s < T1) {
    const TP = m[0] - 0.08, b = s - TP, gr = b > 0 ? rebote(tramo(b, 0.12, 0.6)) : 0; X.sombra(4.2, 0, 1, 0); C.entrada({}); camara(W, via(s, [[0, [0.5, 1.2, 5.3], [0.05, 1.3, 0]], [TP, [0.35, 1.1, 4.9], [0.0, 1.22, 0], 'r'], [TP + 0.25, [0.2, 1.3, 5.5], [0.1, 1.24, 0], 'g'], [T1, [0.0, 1.2, 5.0], [0.12, 1.16, 0], 'r']]), sacude(s, [[TP, 0.06], [TP + 0.25, 0.07]]));
    C.sombraJ({ x: -0.55, y: 1.75, z: -2.98, esc: 1.25, op: 0.62, rz: 0.03 * Math.sin(s * 3) + (b > 0 ? 0.05 * Math.exp(-b * 4) : 0) }); C.volquete(0.15 + 0.85 * suave(tramo(b, 0.02, 0.4)), { x: 0.55, y: 2.55, z: -0.75, esc: 0.82 });
    // la bota, en primer plano, pisa la palanca roja
    const y = b < 0 ? lerp(0.55, 0.16, Math.pow(Math.max(0, 1 + b / 0.2), 2) * (b > -0.2 ? 1 : 0)) : 0.16; C.bota({ x: -0.5, y, z: 1.2, ry: 0.55, rx: b < 0 ? -0.12 : 0, esc: 0.84 }); C.palanca(b > 0 ? 1 : 0, { x: -0.18, y: 0, z: 1.6 });
    if (gr > 0.01) C.monte('negro', { x: 0.62, z: -0.35, alto: gr * 0.8, esc: 0.72 }); if (b > 0.1 && b < 1.2) for (let i = 0; i < 520; i++) { const c = 0.1 + 0.0014 * i, a = b - c; if (a < 0 || a > 0.5) continue; const q = (k) => 2 * K.rd(i, k) - 1, x = 0.6 + 0.62 * q(1), z = -0.55 + 0.5 * q(2) + 0.5 * a, yy = 2.45 - 0.4 * a - 7.5 * a * a, f = 1.1 * gr * Math.max(0, 1 - ((x - 0.62) * (x - 0.62) + (z + 0.35) * (z + 0.35)) / 1.6); if (yy > f) C.cent(x, yy, z, a * 12 + i, i * 1.3, a * 8 * q(3), 1.05); }
    C.carro({ x: 0.86, z: 1.2, esc: 0.58, ry: -0.35, abre: 1.25, ojoG: 1.2, pup: 0.5, mx: b > 0 ? -0.6 : -0.9, my: b > 0 ? 0.5 : 0.1, cejaA: 1.1, bw: 0.09, bu: 0.03, bd: 0.08, y: b > 0.3 ? 0.1 * Math.abs(Math.sin(b * 12)) * Math.exp(-b * 2) : 0, mi: [0.7, 0.9, 0.4], md: [-0.7, 0.9, 0.4], di: [0, 1, 0], dd: [0, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 });
  } else {
    X.sombra(3.6, 0, s < T2 + 0.3 ? 3.2 : s < T4 ? 5.4 : 1.2, 0); C.pisos(); const V2 = [[0.12, 3.25, 3.65], [0.05, 3.18, -0.3]], V3 = [[0.1, 5.6, 3.5], [0.1, 5.5, -0.3]], V1 = [[0.1, 1.3, 3.8], [0.08, 1.3, -0.3]];
    camara(W, via(s, [[T1, [0.25, 3.5, 6.6], [0.05, 3.4, -0.3]], [T1 + 0.34, V2[0], V2[1], 'g'], [T2, [0.08, 3.22, 3.4], [0.04, 3.16, -0.3], 'r'], [T2 + 0.26, V3[0], V3[1]], [T3, [0.08, 5.56, 3.3], [0.08, 5.48, -0.3], 'r'], [T3 + 0.2, [-0.12, 5.6, 2.75], [-0.12, 5.52, -0.2], 'g'], [T4, [-0.12, 5.58, 2.55], [-0.12, 5.5, -0.2], 'r'], [T4 + 0.24, V1[0], V1[1]], [D, [0.06, 1.3, 3.45], [0.06, 1.3, -0.3], 'r']]), sacude(s, [[T2 + 0.27, 0.02], [T4 + 0.25, 0.03]]));
    // el trabajador, con su auricular
    const ll = tramo(s, T1 + 0.3, T1 + 0.5), P = C.chico(J(GE.habla(s), { x: -0.42, y: 2.2, z: -0.05, ry: 0.12, cejaA: 0.6, cejaT: -0.3, mx: 0.2, my: 0.3, cab: [-0.05, 0.1, 0.05 * Math.sin(s * 6)], mi: [0.27, 1.42, 0.2], ci: [1, -0.4, 0], di: [-0.15, 1, 0], pi: [-1, 0, 0.2], fi: 0.8, md: [-0.42, 1.0 + 0.06 * Math.sin(s * 9), 0.34], cd: [-1, -0.2, 0], dd: [-0.3, 0.3, 1], pd: [0, 1, 0], fd: 0 })), h = P.punto('mi'); C.mini({ x: h[0] - 0.01, y: h[1] + 0.02, z: h[2] + 0.03, rz: 0.2, ry: -0.7, esc: 0.95 }); C.carro({ x: 0.72, y: 2.2, z: -0.25, esc: 0.72, mx: -0.7, my: 0.2, abre: 0.6 * F.parpadea(t, 0.2), carga: 0 });
    // el teléfono: suena, contesta, apunta
    const su = s < T2 + 0.1 ? 1 : 0, co = rebote(tramo(s, T2 + 0.1, T2 + 0.32)), ap = tramo(s, T3 - 0.05, T3 + 0.12); C.fono({ x: 0.12, y: 5.08 + 0.03 * Math.abs(Math.sin(s * 44)) * su, z: -0.3, esc: 0.84, lado: 0.05 * Math.sin(s * 60) * su, auri: co, mi: mezcla([0.6, 0.9, 0.35], [0.64, 0.86, 0.38], co), ci: [1, 0, 0], di: [-0.25, 1, 0.15], pi: [-0.3, 0, 1], fi: 0.9, libreta: s > T3 - 0.1 ? '$915' : null, md: s > T3 - 0.1 ? mezcla([-0.7, 0.3, 0.4], [-0.62, 0.42, 0.62], rebote(tramo(s, T3 - 0.1, T3 + 0.1))) : [-0.7, 0.35, 0.4], cd: [-1, -0.2, 0], dd: s > T3 - 0.1 ? [0.1, 1, 0.1] : [0, -1, 0.3], pd: [0, 0, 1], fd: 0.8, abre: 1.05, ojoG: 1.08, mx: s > T3 ? -0.5 : 0.1, my: s > T3 ? -0.35 : 0, cejaA: 0.5 + 0.5 * ap, bw: 0.09, bu: co > 0.5 && s < T3 ? 0.015 : 0, bd: co > 0.5 && s < T3 ? 0.03 + 0.03 * Math.abs(Math.sin(s * 17)) : 0.004, bc: 0.03, dial: s * 3 * su });
    // el sótano: la sombra, el barril y la idea negra
    if (s > T4 - 0.1) { const TI = T4 + 0.3, u = rebote(tramo(s, TI, TI + 0.18)); C.sombraJ({ x: -0.4, y: 0.74 + 0.05 * rebote(tramo(s, TI, TI + 0.12)), z: -1.27, esc: 0.56, op: 0.9 }); C.barril({ x: 0.58, y: 0.01, z: -0.3, esc: 0.9 }); C.bombilla(u, { x: -0.42, y: 1.74, z: -0.85, esc: 0.7, t: s }); }
  }
};

// 2 · «Big mistake.»: el teléfono se baja las gafas · abre el libro de cuentas: polvo y una polilla; la columna OVERTIME, vacía · salen nueve recortables con la mano levantada · los nueve, a la carretilla: LAST TRIP…
const E2 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, T1 = m[0] - 0.08, TA = m[1] - 0.02, T2 = m[2] - 0.08, T3 = m[3] + 0.16, luz = { hemi: 0.78, sol: 1.35, solC: 0xfff0da, contra: 0.6, fondo: 0x1f6a5c, suelo: 0x9a5a30, cal: [0.9, -1.2, 2.2, 1.8, 0xffe0a8] };
  if (s < T1) {
    const TL = 0.34, u = rebote(tramo(s, TL, TL + 0.16)), b = s - TL; X.sombra(2.4, 0, 0.8, 0); X.luz(luz); C.fondo({ y: 1.2, z: -1.6 }); camara(W, via(s, [[0, [0.1, 0.86, 2.75], [0, 0.72, 0]], [TL, [0.05, 0.84, 2.35], [0, 0.74, 0], 'r'], [T1, [0, 0.84, 1.95], [0, 0.76, 0], 'r']]), sacude(s, [[TL + 0.08, 0.03]])); C.fono({ y: 0, lentes: u, incl: 0.05 * u, abre: u > 0.5 ? 0.78 : 1.1, enf: 0.6 * u, cejaT: 0.9 * u, cejaA: 0.7 - 0.6 * u, ojoG: 1.05, pup: 0.85, bw: 0.1, bc: -0.028 * u + 0.01, mi: s > TL + 0.18 ? [0.42, 0.36, 0.62] : [lerp(0.7, 0.44, tramo(s, 0.1, TL)), lerp(0.4, 0.86, tramo(s, 0.1, TL)), 0.5], ci: [1, -0.2, 0], di: [-0.7, 0.7, 0.1], pi: [0, 0, -1], fi: PULG, md: [-0.3, 0.4, 0.64], cd: [-1, -0.2, 0], dd: [0.8, 0.3, 0], pd: [0, 0, -1], fd: 0.6 }); if (b > 0.08) { const q = tramo(b, 0.08, 0.4); X.halo({ x: lerp(-0.26, 0.26, q), y: 0.82, z: 0.52, esc: 0.5 * Math.sin(q * PI), op: 0.9 * Math.sin(q * PI), color: 0xffffff }); }
  } else if (s < T3) {
    // el libro, visto desde arriba; el teléfono se asoma por detrás
    const b = s - TA, u = b > 0 ? rebote(tramo(b, 0, 0.42)) : 0.02 * Math.sin(s * 40), pb = s >= T2; X.sombra(2.8, 0, 0.8, 0); X.luz(luz); C.fondo({ y: 1.4, z: -2.2 }); camara(W, via(s, [[T1, [0.15, 2.3, 2.6], [0, 0.45, -0.1]], [TA, [0.08, 2.35, 2.5], [0, 0.45, -0.1], 'r'], [TA + 0.3, [0, 2.7, 3.7], [0, 0.6, -0.15], 'g'], [T2, [-0.06, 2.55, 3.5], [0, 0.62, -0.15], 'r'], [T2 + 0.5, [0, 1.9, 3.95], [0, 0.88, -0.2]], [T3, [0.08, 1.72, 3.65], [0, 0.9, -0.2], 'r']]), sacude(s, [[TA + 0.14, 0.05]]));
    C.libro(lim2(u, 0, 1.03), { x: 0, y: 0.32, z: 0.42, rx: -PI / 2 + 0.42, esc: 1.0 }); if (b > 0) { F.humo(s, TA + 0.05, [0, 0.5, 0.3], 1.2, 14); }
    const P = pb ? 1 : 0; C.fono({ x: 0, y: 0.15 - 0.5 * suave(tramo(s, T2 - 0.1, T2 + 0.2)), z: -0.95, esc: 0.95, lentes: 1, enf: b > 0.2 ? 0 : 0.5, cejaT: b > 0.2 ? -0.2 : 0.6, cejaA: b > 0.2 ? 1.1 : 0.1, abre: b > 0.2 ? 1.2 : 0.9, ojoG: b > 0.2 ? 1.15 : 1, my: -0.75, bw: b > 0.2 ? 0.07 : 0.09, bu: b > 0.2 ? 0.03 : 0, bd: b > 0.2 ? 0.05 : 0.004, mi: [0.62, 0.62, 0.65], md: [-0.62, 0.62, 0.65], di: [-0.3, -0.4, 1], dd: [0.3, -0.4, 1], fi: 0.4, fd: 0.4 });
    if (b > 0.12 && b < 1.4) { const q = b - 0.12; C.polilla(t, { x: 0.3 + 0.35 * Math.sin(q * 7) + 0.3 * q, y: 0.7 + 1.0 * q, z: 0.6 + 0.3 * Math.cos(q * 5), rz: 0.4 * Math.sin(q * 9), ry: 0.3 * Math.sin(q * 6), esc: 1.7 }); }
    // los nueve, como un desplegable
    for (let i = 0; i < 9; i++) { const f = i < 4 ? 1 : 0, c = f ? i : i - 4, T = m[2] - 0.02 + 0.1 * [3, 1, 2, 4, 5, 0, 6, 7, 8].indexOf(i), v = tramo(s, T, T + 0.2); if (v <= 0) continue; const w = rebote(v), x = f ? (c - 1.5) * 0.52 : (c - 2) * 0.5; C.recorte(i, { x, y: f ? 0.72 : 0.5, z: f ? -0.42 : -0.05, rx: -1.5 * (1 - w) - 0.06, rz: 0.05 * Math.sin(s * 7 + i * 2), esc: 0.98 * Math.max(0.05, Math.min(1, v * 3)), mx: 0.3 * Math.sin(s * 3 + i), my: 0.1 }); }
  } else {
    // los nueve en la carretilla
    const a = s - T3, w = rebote(tramo(a, 0, 0.2)), q = Math.exp(-a * 5) * Math.sin(a * 30); X.sombra(2.8, 0, 1, 0.2); C.entrada({}); camara(W, via(a, [[0, [0.12, 1.3, 4.0], [0, 1.02, 0.2]], [D - T3, [-0.04, 1.2, 3.6], [0, 0.98, 0.2], 'r']]), sacude(a, [[0.04, 0.05]]));
    const Q = C.carro({ z: 0.35, aplasta: 0.93 + 0.1 * q, aceite: 0.45, abre: 0.5, my: 0.3, mx: 0.25, cejaT: -0.8, cejaA: 0.3, bw: 0.15, bc: -0.03, mi: [0.34, 1.02, 0.7], ci: [1, -0.3, 0], di: [0, 1, 0], pi: [0, 0, 1], fi: 0.9, md: [-0.84, 0.32, 0.25] }), h = Q.punto('mi'); for (let i = 0; i < 9; i++) { const f = i < 4 ? 1 : 0, c = f ? i : i - 4; C.recorte(i, { x: f ? (c - 1.5) * 0.28 : (c - 2) * 0.235, y: (f ? 0.98 : 0.78) + 0.03 * Math.abs(Math.sin(s * 9 + i)), z: f ? 0.02 : 0.3, rz: 0.1 * (f ? c - 1.5 : c - 2) * -0.5 + 0.03 * Math.sin(s * 8 + i), esc: 0.86, my: 0.2, mx: 0.2 * Math.sin(s * 4 + i) }); } C.cartel('LAST TRIP…', { x: h[0] - 0.02, y: h[1] - 0.06, z: h[2] + 0.12, rz: 0.04 * Math.sin(s * 5) + 0.4, esc: 0.74 });
  }
};

// 3 · …LAST TRIP? · cae el mazo del juez · $39,934, macizo, encima de la carretilla · la cifra se rompe en centavos y la calle se inunda: ≈ 4,000,000 PENNIES.
const E3 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, TM = m[0] - 0.05, TN = R[0].ini - 0.06, TR = m[2] - 0.02, b = s - TM, q = s - TR, mar = q > 0 ? rebote(tramo(q, 0.05, 0.7)) : 0; X.sombra(4.4, 0, 1, 0); C.entrada({ casa: true });
  camara(W, via(s, [[0, [0.12, 1.35, 4.5], [0, 1.2, 0.2]], [TM, [0.06, 1.3, 4.2], [0, 1.16, 0.2], 'r'], [TM + 0.18, [0, 1.42, 4.8], [0, 1.24, 0.2], 'g'], [TN, [-0.05, 1.34, 4.5], [0, 1.2, 0.2], 'r'], [TN + 0.2, [0, 1.42, 4.9], [0, 1.24, 0.2], 'g'], [TR, [0.06, 1.36, 4.5], [0, 1.2, 0.2], 'r'], [TR + 0.4, [0, 1.7, 5.2], [0, 1.1, 0.2], 'g'], [D, [-0.05, 1.6, 4.7], [0, 1.04, 0.2], 'r']]), sacude(s, [[TM, 0.1], [TM + 0.1, 0.05], [TN + 0.02, 0.09], [TR + 0.04, 0.08], [TR + 0.25, 0.05]]));
  // el mazo baja, pega y se va
  if (s < TM + 0.75) { const y = b < 0 ? lerp(1.9, 0, Math.pow(tramo(s, TM - 0.24, TM), 2)) : 0.3 * Math.sin(tramo(b, 0, 0.18) * PI) + 2.4 * suave(tramo(b, 0.34, 0.7)); C.mazo({ x: 0.6 + 0.25 * y, y: 0.5 + y, z: 0.85, rz: 0.12 + 0.5 * y, esc: 1.05 }); F.humo(s, TM, [0.6, 0.1, 1.2], 0.9, 12); F.chispas(s, TM, [0.6, 0.3, 1.3], 0.6, 14); }
  // la carretilla: pregunta, se encoge bajo la cifra, y flota
  const salt = b > 0 ? 0.22 * Math.sin(tramo(b, 0, 0.3) * PI) : 0, ap = s > TN ? 1 - 0.28 * Math.exp(-(s - TN) * 7) * Math.cos((s - TN) * 22) : 1, ct = s > TM + 0.16 && s < TN - 0.02 ? rebote(tramo(s, TM + 0.16, TM + 0.34)) : 0, fl = mar > 0.05 ? 0.06 * Math.sin(s * 5) : 0, mira_ = s < TM; const Q = C.carro({ x: -0.3 * (1 - suave(tramo(s, TN - 0.1, TN + 0.2))), y: salt + 0.12 * mar + fl, z: 0.35, rz: mar * 0.07 * Math.sin(s * 3.4), aplasta: ap, aceite: 0.4, carga: mar > 0.4 ? 1 : 0, limpia: 1, abre: mira_ ? 1.2 : q > 0.2 ? 0.5 : 1.1, ojoG: 1.12, pup: 0.6, mx: mira_ ? 0.7 : q > 0 ? 0 : 0.2, my: mira_ ? 0.6 : s > TN && q < 0 ? 0.8 : -0.1, cejaA: q > 0.2 ? 0.2 : 1.0, cejaT: -0.7, bw: 0.12, bu: q > 0.2 ? 0 : 0.02, bd: q > 0.2 ? 0 : 0.05, bc: -0.03, mi: ct > 0.02 ? [0.5, 1.1, 0.5] : q > 0.2 ? [0.7, 0.66, 0.6] : [0.7, 0.9, 0.35], ci: [1, -0.3, 0], di: q > 0.2 ? [-0.6, 0.1, 0.6] : [0, 1, 0], pi: q > 0.2 ? [0, 1, 0] : [0, 0, 1], fi: ct > 0.02 ? 0.9 : 0, md: q > 0.2 ? [-0.7, 0.66, 0.6] : [-0.7, 0.9, 0.35], cd: [-1, -0.3, 0], dd: q > 0.2 ? [0.6, 0.1, 0.6] : [0, 1, 0], pd: q > 0.2 ? [0, 1, 0] : [0, 0, 1], fd: 0 });
  if (ct > 0.02) { const h = Q.punto('mi'); C.cartel('…LAST TRIP?', { x: h[0] - 0.1, y: h[1] - 0.06, z: h[2] + 0.1, rz: 0.12 + 0.05 * Math.sin(s * 7), esc: 0.86 * ct }); }
  // la cifra: cae sobre ella, y se deshace en centavos
  if (s > TN - 0.15 && q < 0.16) { const te = q > -0.35 ? 0.02 * Math.sin(s * 90) * tramo(q, -0.35, 0) : 0; X.cae('factura', '$39,934', s, TN + 0.02, { px: 540 + 600 * te, py: 640, d: 2.4, alto: 250 * (1 + 0.35 * tramo(q, 0, 0.14)), max: 940, rx: -0.1, rz: te, mat: X.ROJO3 }); F.chispas(s, TN + 0.03, [0, 1.6, 1.4], 0.9, 20); }
  if (q > 0) { C.monte('mar', { x: 0, y: -0.42 + 0.4 * mar + 0.012 * Math.sin(s * 4), z: 0.2 }); for (let i = 0; i < 520; i++) { const c = 0.0006 * i, a = q - c; if (a < 0 || a > 1.15) continue; const r = (k) => 2 * K.rd(i, k) - 1, x = 0.95 * r(1), z = 1.1 + 0.3 * r(2), y = 1.75 + 0.22 * r(5) + (1.6 * K.rd(i, 6)) * a - 5.2 * a * a; if (y < -0.1 + 0.2 * mar) continue; C.cent(x + 1.7 * r(3) * a, y, z + 1.1 * r(4) * a, a * 11 + i, i * 1.7, a * 8 * r(7), 1.3 * Math.min(1, a * 14 + 0.3), true); } }
};

// 4 · (sin voz) se da la vuelta: detrás hay otras 43 carretillas, y todas tocan el claxon. YOUR TURN. · y el teléfono con corbata presenta la pantalla para la captura.
const E4 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, g = e.seg[0], m = g.marcas, D = e.fin - e.ini - 0.3, TV = 0.36, TB = g.ini - 0.06;
  if (s < TB) {
    const b = s - TV, an = b > 0 ? 1 : 0; X.sombra(6, 0, 1, -2); C.entrada({ casa: false, luz: { hemi: 0.62, sol: 1.1, cal: [1.6, 0, 2.6, 2.4, 0xffc47a] } }); C.monte('mar', { x: 0, y: -0.1, z: -0.4 }); camara(W, via(s, [[0, [0, 1.15, 3.6], [0, 0.98, 0.6]], [TV, [0.05, 1.15, 3.5], [0, 1.0, 0.6], 'r'], [TV + 0.4, [0, 2.3, 6.1], [0, 1.16, -0.8], 'g'], [TB, [-0.1, 2.1, 5.6], [0, 1.14, -0.8], 'r']]), sacude(s, [[TV + 0.18, 0.05], [TV + 0.55, 0.03]]));
    if (b > -0.05) C.flota(t, { x: 0, z: -1.15, salta: tramo(b, 0.1, 0.3), my: 0.15 }); const gi = suave(tramo(s, 0.02, 0.2)) * (1 - suave(tramo(s, TV + 0.06, TV + 0.26))), le = rebote(tramo(b, 0.24, 0.44)), Q = C.carro({ x: 0, y: 0.05 + 0.1 * Math.abs(Math.sin(b * 12)) * tramo(b, 0.3, 0.5), z: 0.6, ry: 2.5 * gi, carga: 1, limpia: 1, aceite: 0.25, abre: b > 0.2 ? 0.95 : 1.2, risa: b > 0.2 ? 0.6 : 0, ojoG: 1.12, pup: 0.9, mx: 0, my: 0, enf: b > 0.2 ? 0.25 : 0, cejaT: b > 0.2 ? 0.45 : -0.3, cejaA: 0.7, bw: 0.18, bu: 0.01, bd: b > 0.2 ? 0.07 : 0.02, bt: 0.6, bc: 0.07, mi: le > 0.02 ? [0.34, 1.32, 0.5] : [0.8, 0.5, 0.3], ci: [1, -0.3, 0], di: [0, 1, 0], pi: [0, 0, 1], fi: 0.9, md: [-0.6, 0.72, 0.5], cd: [-1, 0, 0], dd: [0.6, 0.5, 0], pd: [0, 0, -1], fd: 0.9 }); if (le > 0.02) { const h = Q.punto('mi'); C.cartel('YOUR TURN.', { x: h[0] - 0.2, y: h[1] - 0.06, z: h[2] + 0.04, rz: 0.12 + 0.05 * Math.sin(s * 14), esc: 1.5 * le }); }
    // a la izquierda, la bota del jefe, que retrocede temblando
    if (b > 0.25) { const u = tramo(b, 0.35, 1.0); C.bota({ x: -0.86 - 0.5 * u, y: 0.03 * Math.abs(Math.sin(s * 40)), z: 1.9, ry: 1.1, rz: 0.03 * Math.sin(s * 50), esc: 0.5 }); }
  } else {
    // presenta la pantalla (la tabla va en 2D)
    const a = s - TB, TS = m[3] - 0.05, en = rebote(tramo(a, 0.02, 0.26)), hn = s < m[0] - 0.55 ? 0 : s < m[0] + 0.1 ? 1 : s < m[0] + 0.55 ? 2 : s < m[1] - 0.05 ? 3 : s < m[1] + 1.1 ? 1 : 4, se = s > TS ? Math.exp(-(s - TS) * 6) * Math.sin((s - TS) * 34) : 0, PZ = [0.5, 0.36, 0.42, 0.5, 0.75][hn]; X.sombra(2.8, 0, 0.8, 0.2); X.luz({ hemi: 0.8, sol: 1.35, solC: 0xfff0da, contra: 0.7, fondo: 0x1c4a6a, suelo: 0x245a7a, cal: [0.8, -0.8, 2.0, 2.0, 0xffd9a0] }); W.niebla(18, 60); camara(W, [[0.04 * Math.sin(s * 0.9), 1.72, 4.5], [0, 1.5, 0]], sacude(s, [[TS, 0.05]]));
    const P = C.fono({ x: -0.42, y: -0.02 - 1.2 * (1 - en), z: 0.35, esc: 0.76, alto: 0.2, lentes: 1, ry: 0.16, lado: 0.03 * Math.sin(s * 4) + 0.06 * se, aplasta: 1 + 0.06 * se, puntero: hn < 4 ? 1 : 0, ptz: PZ - 1.0 + 0.03 * Math.sin(s * 9), ptx: -0.1, mi: hn < 4 ? [0.72, 0.86 + [0, 0.12, 0.05, -0.03, 0][hn], 0.3] : [0.62, 0.98, 0.3], ci: [1, -0.2, 0], di: hn < 4 ? [-0.1, 1, 0.1] : [0, 1, 0], pi: [0, 0, 1], fi: hn < 4 ? 0.9 : PULG, md: [-0.66, 0.34, 0.42], cd: [-1, 0, 0], dd: [0.8, 0.1, 0.3], pd: [0, 0, -1], fd: 0.9, abre: F.parpadea(t, 0.4), mx: 0.35, my: hn < 4 ? 0.55 : 0.1, cejaA: 0.6, cejaT: hn === 4 ? 0.7 : 0, bw: 0.1, bu: 0.008, bd: 0.02 + 0.035 * Math.abs(Math.sin(s * 13)) * (s < g.ini + g.dur ? 1 : 0), bc: 0.02, bt: 0.3 });
    C.carro({ x: 0.72, y: -1.2 * (1 - en), z: 0.2, esc: 0.66, ry: -0.25, gafas: 0, limpia: 1, carga: 0.5, abre: 0.85, mx: -0.5, my: 0.7, cejaA: 0.5, cejaT: 0, bw: 0.15, bc: 0.045, lado: 0.03 * Math.sin(s * 4 + 1), y: -1.2 * (1 - en) + 0.12 * Math.abs(se), md: [-0.72, 0.4, 0.3], mi: [0.8, 0.4, 0.3] });
  }
};

// 5 · Una hoja cae en la mesa, MY TWO WEEKS, y todas las cabezas se giran · la carretilla, tumbada con gafas de sol: LAST TRIP. · clinc… clinc, clinc: mira hacia arriba. El fotograma 0.
const E5 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, g = e.seg[0], m = g.marcas, D = e.fin - e.ini, v = g.ini + g.dur, T1 = v - 0.02, TP = m[1] - 0.56, GE = C.GE;
  if (s < T1) {
    const b = s - TP; X.sombra(3.4, 0, 1, -0.4); C.oficina(tramo(s, TP - 0.26, TP)); camara(W, via(s, [[0, [0.15, 1.75, 5.0], [0, 1.42, -0.4]], [TP, [0.05, 1.68, 4.5], [0, 1.36, -0.4], 'r'], [T1, [-0.05, 1.6, 3.9], [0, 1.26, -0.2], 'r']]), sacude(s, [[TP, 0.04]]));
    const as = (T) => rebote(tramo(s, T, T + 0.2)), ca = (o, T, k) => J(F.POSE, b > 0 ? GE.pasmo : GE.mira, o, { y: -1.0 * (1 - as(T)) + (b > 0 ? 0.08 * Math.abs(Math.sin(b * 11 + k)) * Math.exp(-b * 2.5) : 0), mx: b > 0 ? -k * 0.5 : k * 0.7, my: b > 0 ? -0.7 : 0.1, cab: [b > 0 ? 0.18 : 0, -k * 0.3 * (b > 0 ? 1 : -0.6), 0] }); G.currante('enfermera', ca({ x: -1.02, z: -1.3 }, 0.18, -1)); G.currante('obrero', ca({ x: 1.02, z: -1.3 }, 0.5, 1)); C.chico(ca({ x: 0, z: -1.7 }, 0.34, 0.001)); if (b > 0) F.humo(s, TP, [0, 0.75, 1.1], 0.8, 8);
  } else {
    // la carretilla echa la siesta
    const q = s - D, a = s - T1, T2 = T1 + 0.62, T3 = T1 + 0.98, T4 = T1 + 1.18, w = suave(tramo(s, T3 + 0.06, D - 0.12)), re = 1 - w, A = mira(Math.min(0, q)); X.sombra(3.4, 0, 1, 0.2); C.entrada({}); camara(W, mezcla2([[0.25, 1.25, 4.4], [0.0, 0.92, 0.4]], CAM0, suave(tramo(s, T1 + 0.3, D - 0.06))), sacude(s, [[T2, 0.012]]));
    const S = { z: 0.4, rx: 0, incl: -0.34, lado: 0.06 + 0.015 * Math.sin(s * 2.4), gafas: 1, abre: 0, bw: 0.1, bu: 0.012, bd: 0.02 + 0.02 * Math.sin(s * 3.4), bc: 0.045, cejaA: 0.1, cejaT: 0, pup: 0.8, ojoG: 1, mx: 0, my: 0, rubor: 0.5, mi: [0.42, 1.12, -0.32], md: [-0.42, 1.12, -0.32], ci: [1, 0.3, 0.2], cd: [-1, 0.3, 0.2], di: [-0.6, 0.3, -0.3], dd: [0.6, 0.3, -0.3], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.2, fd: 0.2, aplasta: 1 + 0.02 * Math.sin(s * 2.8) }, P = {}; for (const k in A) { const x = S[k], y = A[k]; P[k] = typeof y === 'number' ? lerp(x == null ? 0 : x, y, w) : Array.isArray(y) && Array.isArray(x) ? y.map((z, i) => lerp(x[i], z, w)) : y; } P.incl = lerp(S.incl, 0, w); P.gafas = w < 0.999 && s < T4 + 0.24 ? 1 : 0; P.gafasY = 1.6 * tramo(s, T3, T4 + 0.24); if (s > T2 && s < T3) P.abre = 0.35; const Q = C.carro(P);
    // el cartel, clavado en el suelo a su lado: se va cayendo
    const ca = tramo(s, T4, T4 + 0.34); if (ca < 1) C.cartel('LAST TRIP.', { x: -0.28 - 0.9 * ca, y: 0.12 - 0.3 * ca * ca, z: 1.05, rz: 0.1 + 1.5 * ca * ca, esc: 0.72 });
    // clinc · clinc, clinc: uno, dos, tres centavos en la nariz
    const n = [T2, T3, T4].filter(x => s >= x).length; tresC(C, Q, n, q); [T2, T3, T4].forEach((T, i) => { const u = s - T; if (u < 0 && u > -0.24) { const p = Q.punto('nariz'), z = (u + 0.24) / 0.24; C.cent(p[0], p[1] + 0.03 + 1.6 * (1 - z * z), p[2] + 0.05, z * 9, i, z * 5, 1.05); } }); const [vu, vo] = VOLQ(0), ba = suave(tramo(s, T3 - 0.05, D - 0.1)); if (ba > 0.01) C.volquete(vu, J(vo, { y: vo.y + 1.3 * (1 - ba) }));
  }
};

// ——— efectos de sonido: los golpes, justo antes de la palabra o en los huecos; todos salen de las marcas ———
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, D: e.fin - e.ini - 0.3, F: e.fin - e.ini, M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res), ini: e.seg[0].ini, v: e.seg[0].ini + e.seg[0].dur })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { const { R } = a[0], TB = 0.28, TC = 1.2, TA = 1.56, TQ = 2.38, TL = 2.6, TO = R[R.length - 1].ini - 0.1; pon(0, 0.02, 'pen-clincs', 0.2, TB + 0.05); pon(0, TB, 'pen-avalancha', 0.24); pon(0, TB + 0.24, 'pen-titulo', 0.36); pon(0, TC, 'pen-cristal', 0.28); pon(0, TA, 'pen-sale', 0.12); pon(0, TA + 0.14, 'pen-bleep', 0.1); pon(0, TQ, 'pen-papel', 0.17); pon(0, TL + 0.02, 'pen-chirrido', 0.11); pon(0, TO - 0.1, 'pen-sacude', 0.15); }
  { const { M: m } = a[1], TP = m[0] - 0.08, T1 = m[1] - 0.1, T2 = m[2] - 0.02, T3 = m[3] + 0.16, T4 = m[4] + 0.92; pon(1, TP - 0.01, 'pen-palanca', 0.4); pon(1, TP + 0.1, 'pen-vuelca', 0.18, T1 + 0.1); pon(1, T1 + 0.36, 'pen-ring', 0.1, T2 + 0.12); pon(1, T2 + 0.1, 'pen-descuelga', 0.26); pon(1, T3 - 0.02, 'pen-apunta', 0.2); pon(1, T4 - 0.02, 'whoosh', 0.2); pon(1, T4 + 0.29, 'pen-idea', 0.24); }
  { const { M: m, D } = a[2], TL = 0.34, TA = m[1] - 0.02, T3 = m[3] + 0.16; pon(2, TL - 0.02, 'pen-gafas', 0.3); pon(2, TA - 0.02, 'pen-libro', 0.42); pon(2, TA + 0.2, 'pen-polilla', 0.16); pon(2, m[2] - 0.03, 'pen-nueve', 0.13); pon(2, T3 - 0.02, 'pen-suben', 0.28); }
  { const { M: m, R } = a[3], TM = m[0] - 0.05, TN = R[0].ini - 0.06, TR = m[2] - 0.02; pon(3, TM - 0.01, 'pen-mazo', 0.44); pon(3, TM + 0.2, 'pen-chirrido', 0.09); pon(3, TN + 0.01, 'pen-cifra', 0.3); pon(3, TR, 'pen-mar', 0.23); }
  { const { M: m, ini } = a[4], TV = 0.36, TB = ini - 0.06, TS = m[3] - 0.05; pon(4, 0.04, 'pen-chirrido', 0.3); pon(4, TV + 0.14, 'pen-claxones', 0.4, TB); pon(4, TB - 0.04, 'pen-tabla', 0.3); [m[0] - 0.55, m[0] + 0.1, m[0] + 0.55, m[1] - 0.05].forEach(x => pon(4, x + 0.02, 'pen-puntero', 0.08)); pon(4, TS - 0.01, 'pen-sello', 0.17); }
  { const { M: m, v, F } = a[5], T1 = v - 0.02, TP = m[1] - 0.56, T2 = T1 + 0.62, T3 = T1 + 0.98, T4 = T1 + 1.18; [0.18, 0.34, 0.5].forEach(x => pon(5, x, 'pop', 0.14)); pon(5, TP - 0.2, 'pen-hoja', 0.36); pon(5, TP + 0.08, 'pen-oh', 0.12); pon(5, T1 + 0.05, 'pen-siesta', 0.26, T2 + 0.1); [T2, T3, T4].forEach(x => pon(5, x, 'pen-clincs', 0.4, x + 0.12)); pon(5, T3 + 0.1, 'pen-atras', 0.16, F); }
  return g;
};

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar(); W.F.empieza(); W.V.empieza(); W.G.empieza(); W.CRT.empieza(t); [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, W.F, W.CRT, W.G, W.V); W.CRT.acaba(); W.G.acaba(); W.V.acaba(); W.F.acaba(); X.cierra();
};

const pildoras = { 'en-oily-pennies': pildora3d({ slug: 'en-oily-pennies', cuenta: 'en', voz: VOZ_ELEVEN,
  T: { en: { titulo: 'His last paycheck: 91,500 oily pennies', guion: GUION } },
  fijo: () => '<div class="hud i fmt">TRUE STORY</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
  cssExtra: CSS, scriptExtra: 'const SIN_TABLERO = 1, PI3 = Math.PI;\n' + PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + VIV.SCRIPT + '\n' + GEM.SCRIPT + '\n' + CAR.SCRIPT + '\n' + CRT.SCRIPT + '\n' + COMUN + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
  escenas: ESCENAS, tres: TRES, golpes, cola: 2.0, corte2d: 'seco', pausas: { 4: { dur: 1.5 } }, texto: { en: TEXTO } }) };
module.exports = { pildoras, GUION, PALABRAS };
