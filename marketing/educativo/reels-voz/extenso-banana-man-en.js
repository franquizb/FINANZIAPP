// Formato extenso (≈36 s) · @finanziapp (EE. UU.), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js + _vivos3d.js + _gemelos3d.js + _cara3d.js + _platano3d.js). Sin fecha: la decide el coordinador (mejor, en la sesión de noche: cambian los turnos de doce horas).
// en-banana-man · «This banana sold for six point two million dollars. Then the buyer ate it.» HISTORIA REAL. Guion, fuentes, cuentas y portada: guiones/2027-01-en-banana-man.md.
// Voz: VOZ_ELEVEN (Jon), sin tocar sus ajustes; tomas grabadas el 26-dic-2026. El plátano, el puesto de fruta, la calle con lluvia y la sala de descanso: _platano3d.js.
//
// Fuentes (leídas el 26 y el 27-dic-2026):
// - Newser, noviembre de 2024 (resume a The New York Times): «earns $12 an hour during 12-hour shifts at a fruit stand outside the Manhattan auction house» · «he has never been inside» · «he began to cry when he was told the sale price» · la casa de subastas confirmó que el plátano salió de ese puesto «on the day of the sale».
// - NextShark, 2-12-2024: «moved to tears after learning of the sale from a reporter» · International Business Times, 3-12-2024: «12 hours a day, four days a week, in every weather» · «$576 a week».
// - NPR, 29-11-2024: «The buyer of the $6.2 million banana art piece eats it» · «the 74-year-old» · ABC7, 29-11-2024: «the banana gets refreshed once or twice a week» · «was purchased outside» · «took the banana off the art project and ate it».
// - CBS, 21-11-2024: remate de «$5.2 million» más «about $1 million in auction house fees»; lo que se compra es «a certificate of authenticity».
// - La colecta (página abierta el 26-dic-2026): «$19,405 raised of $5K» · «639 donations».
// - IRS, sobre las colectas: «In most cases, property received as a gift is not includible in the gross income of the person receiving the gift» · solo si es generosidad de verdad y «without the contributors receiving or expecting to receive anything in return» · «keep complete and accurate records […] for at least three years».
// - RESPETO: al hombre no se le ve la cara, y no se dice su nombre, su origen, su casa ni su salud. Tampoco el comprador, el artista ni la casa de subastas; ni por cuánto vendió el plátano (las fuentes no coinciden), ni que recibiera la colecta (no he encontrado quién lo confirme: «raised»). El que se come no es el de esa mañana: se cambia cada pocos días, y por eso los guantes blancos pegan otro.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), VIV = require('./_vivos3d'), GEM = require('./_gemelos3d'), CAR = require('./_cara3d'), PLA = require('./_platano3d');

// ——— cuentas ———
cuadra('un turno: 12 h × 12 $', 12 * 12, 144);
cuadra('cuatro turnos a la semana', 144 * 4, 576);
cuadra('años para juntar 6,2 millones, a 576 $ por semana', Math.round(6200000 / 576 / 52), 207);
cuadra('remate + comisiones, en millones', Math.round((5.2 + 1) * 10) / 10, 6.2);

const TEXTO = `$6.2 million for a banana. $12 an hour for the man who sold it. 🍌

TRUE STORY. New York, November 2024. A banana and a strip of gray tape go up for auction. The hammer falls at $5.2 million. Fees add about $1 million more.

The banana on the wall that night came from a fruit stand right outside. The man working there was 74. Twelve-hour shifts, in every weather, for $12 an hour. He’d never been inside the auction house.

When a reporter told him the price, he cried. “I have never had this kind of money; I have never seen this kind of money.”

So strangers chipped in: 639 donations, $19,405 raised.

🧮 THE MATH
→ 12 hours × $12 = $144 a shift
→ At his four shifts a week, $6.2 million would take 207 years

💡 GOOD TO KNOW
→ Raising money for someone? In most cases, the IRS doesn’t count a gift as income for the person who gets it. It has to be a real gift: out of generosity, with nothing in return. Not all crowdfunding is, so keep records for at least three years.
→ Bidding at an auction? Ask about the “buyer’s premium” first. Here it was about $1 million.
→ The banana gets swapped once or twice a week. What you buy is a certificate that lets you tape one up.

What job never gets the spotlight it deserves? 👇
Send this to someone on a twelve-hour shift.

Sources: Newser (on The New York Times’ story), NextShark, NPR, ABC7, CBS and IBTimes, Nov.–Dec. 2024; GoFundMe page, checked Dec. 2026; IRS.
Educational only, not financial or tax advice.

#truestory #nightshift #nurselife #work #money`;

const GUION = [
  [0, 'This *banana* §sold for *{{$6.2 million|six point two million dollars}}*. §Then the buyer *ate it*.'],
  [1, 'It came from §a *fruit stand* §right *outside* the auction house.'],
  [2, 'The man §who sold it §was *{{74|seventy-four}}*. §*{{12-hour|Twelve-hour}} shifts*. §*{{$12 an hour|Twelve dollars an hour}}*.'],
  [3, 'He’d *never* §been *inside*.'],
  [4, 'When a reporter §told him the price, §he *cried*.'],
  [5, 'So *strangers* §chipped in. §Over *{{600|six hundred}} donations*. §*{{$19,000|Nineteen thousand dollars}}*.'],
  [6, 'And in *most cases*, §the IRS §*doesn’t count a gift* §as income.'],
  [7, 'Send this §to someone §on a *{{12-hour|twelve-hour}} shift*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 75 y 120 palabras', PALABRAS >= 75 && PALABRAS <= 120, true);
cuadra('texto: 1.900 caracteres como mucho', TEXTO.length <= 1900, true);
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .rt { position: absolute; left: 50%; top: 1400px; padding: 4px 36px 11px; border-radius: 22px; background: #14141c; border: 8px solid #ffd45e; color: #ffe9a8; font-size: 84px; line-height: 1.08; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; box-shadow: 0 12px 44px rgba(0,0,0,.45); }
  .rt.led { background: #08130e; color: #6bffb0; border-color: #3a4a44; font-size: 116px; letter-spacing: 0; text-shadow: 0 0 26px rgba(90,255,170,.55); }
  .rt.v { background: #d8202c; color: #fff; border-color: #fff; font-size: 128px; letter-spacing: .02em; }
  .boc { position: absolute; left: 50%; top: 486px; background: #fff; border: 9px solid #2a1a10; border-radius: 48px; padding: 6px 40px 16px; color: #2a1a10; font-size: 112px; line-height: 1.02; font-weight: 900; letter-spacing: -.03em; white-space: nowrap; text-align: center; opacity: 0; box-shadow: 0 10px 34px rgba(0,0,0,.35); --x: 50%; }
  .boc::after { content: ''; position: absolute; left: var(--x); bottom: -30px; width: 42px; height: 42px; background: inherit; border-right: 9px solid #2a1a10; border-bottom: 9px solid #2a1a10; transform: translateX(-50%) skewX(12deg) rotate(45deg); border-radius: 0 0 10px 0; }
  .nam { position: absolute; left: 50%; font-size: 176px; line-height: 1; font-weight: 900; letter-spacing: -.03em; color: #ffd23a; -webkit-text-stroke: 26px #2a1a10; paint-order: stroke fill; white-space: nowrap; opacity: 0; }
  .mus { position: absolute; left: 50%; top: 1330px; width: 860px; box-sizing: border-box; background: #fffdf6; padding: 26px 40px 34px; color: #14141c; font-size: 76px; line-height: 1.05; font-weight: 900; letter-spacing: -.025em; opacity: 0; box-shadow: 0 16px 50px rgba(0,0,0,.55); white-space: nowrap; } .mus span { display: block; font-size: 58px; font-weight: 600; letter-spacing: -.01em; color: #4a4a58; margin-top: 8px; }
  .con { position: absolute; left: 50%; top: 1396px; opacity: 0; white-space: nowrap; background: rgba(12,14,30,.9); border: 5px solid #ffd45e; border-radius: 26px; padding: 12px 36px 18px; color: #fff; font-size: 62px; line-height: 1.14; font-weight: 900; letter-spacing: -.02em; text-align: center; } .con b { color: #ffd45e; } .con .d2 { opacity: 0; }
  .fic { position: absolute; left: 50%; top: 484px; width: 972px; transform: translateX(-50%); background: #fffaf0; border: 9px solid #d8303e; border-radius: 38px; padding: 22px 38px 24px; color: #16223f; opacity: 0; box-shadow: 0 16px 54px rgba(0,0,0,.45); box-sizing: border-box; }
  .fic h4 { margin: 0; text-align: center; font-size: 94px; line-height: 1.0; font-weight: 900; letter-spacing: -.03em; color: #c8202e; } .fic p { margin: 16px 0 0; padding-top: 14px; border-top: 4px solid rgba(200,32,46,.18); font-size: 52px; line-height: 1.16; font-weight: 700; letter-spacing: -.015em; text-align: center; } .fic p b { font-weight: 900; color: #c8202e; } .fic small { display: block; text-align: center; font-size: 34px; font-weight: 700; color: #6a7490; margin-top: 10px; }
`;
const T5C = 'translateX(-50%)', caj = (cls, txt, st, dt) => `<div class="${cls}" data-t="${dt == null ? T5C : dt}"${st ? ` style="${st}"` : ''}>${txt}</div>`;
const ESCENAS = [
  // 0 · Gancho
  { html: () => caj('rt v sd', 'SOLD', 'top:1384px') + caj('nam n1', 'CHOMP.', 'left:400px;top:560px') + caj('nam n2', 'CHOMP.', 'left:760px;top:1010px;font-size:120px'), anim: function (s, e, el) { const q = (c) => el.querySelector(c); el.style.opacity = 1; pop(q('.sd'), s, TMZ + 0.13, TCO + 0.02, -4); pop(q('.n1'), s, TNA, TGU - 0.12, -8); pop(q('.n2'), s, TNB, 99, 7); } },
  // 1 · Marcha atrás
  { html: () => caj('rt rw', '◀◀ EARLIER THAT DAY', 'top:1400px;font-size:74px') + caj('boc a', 'I’M ART.', 'left:500px;--x:50%') + caj('boc l', 'YOU’RE LUNCH.', 'left:540px;--x:72%'), anim: function (s, e, el) { const q = (c) => el.querySelector(c), TL = 1.36, TI = TL + 0.24, TY = TI + 0.7; el.style.opacity = 1; pop(q('.rw'), s, 0.0, TL + 0.12, 0); pop(q('.a'), s, TI, TY - 0.06, -2); pop(q('.l'), s, TY, 99, 1.5); } },
  // 2 · El turno
  { html: () => caj('rt led h', '$12 / HOUR', 'top:1384px'), anim: function (s, e, el) { el.style.opacity = 1; pop(el.querySelector('.h'), s, e.seg[0].marcas[3] - 0.02, 99, 0); } },
  // 3 · Nunca ha entrado
  { html: () => caj('boc a', 'I’m… art?', 'left:330px;top:530px;font-size:92px;--x:42%'), anim: function (s, e, el) { el.style.opacity = 1; pop(el.querySelector('.a'), s, 0.94, 99, -2); } },
  // 4 · El precio
  { html: () => '', anim: function (s, e, el) { el.style.opacity = 1; } },
  // 5 · El silencio, y los desconocidos
  { html: () => caj('mus', 'TWELVE-HOUR SHIFT<span>Fruit, hands, patience.</span>') + caj('boc t', 'THAT’S ART.', 'left:430px;top:520px;font-size:118px;--x:24%') + '<div class="con" data-t="translateX(-50%)"><div class="d1"><b class="n">639</b> DONATIONS</div><div class="d2"><b class="p">$19,405</b> RAISED</div></div>', anim: function (s, e, el) { const g = e.seg[0], m = g.marcas, V = g.ini, q = (c) => el.querySelector(c), c = q('.con'), u = sale(tramo(s, T5.le, T5.le + 0.3)), mu = q('.mus'); el.style.opacity = 1; mu.style.opacity = tramo(s, T5.le, T5.le + 0.16) * (1 - tramo(s, T5.fin - 0.04, T5.fin)); mu.style.transform = 'translateX(-50%) translateY(' + (36 * (1 - u)).toFixed(1) + 'px)'; pop(q('.t'), s, T5.fin + 0.22, V + 0.24, -2); const k = sale(tramo(s, m[1] - 0.12, m[1] + 0.9)), d = sale(tramo(s, m[2] - 0.3, m[2] + 0.62)); c.style.opacity = tramo(s, m[1] - 0.16, m[1] - 0.02); c.style.transform = 'translateX(-50%)'; q('.n').textContent = String(Math.max(1, Math.round(639 * k))); q('.d2').style.opacity = tramo(s, m[2] - 0.14, m[2]); q('.p').textContent = '$' + Math.round(19405 * d).toLocaleString('en-US'); } },
  // 6 · La ficha
  { html: () => '<div class="fic"><h4>A GIFT IS USUALLY<br>NOT INCOME.</h4><p>Crowdfunding: gifts made<br>out of generosity, with nothing<br>in return. <b>Keep records.</b></p><small>Source: IRS</small></div>', anim: function (s, e, el) { const f = el.querySelector('.fic'), u = sale(tramo(s, 0.04, 0.26)); el.style.opacity = 1; f.style.opacity = tramo(s, 0.04, 0.12); f.style.transform = 'translateX(-50%) translateY(' + (-60 * (1 - u)).toFixed(1) + 'px)'; } },
  // 7 · Las cuatro de la madrugada
  { html: () => caj('rt h', '4:00 AM', 'top:1400px;font-size:96px'), anim: function (s, e, el) { el.style.opacity = 1; pop(el.querySelector('.h'), s, 0.04, 1.42, 0); } }
];

// ——— piezas comunes de las escenas (página): la pared del fotograma 0 (la misma del gancho, de la marcha atrás y del último segundo), el puesto y los bocadillos ———
const COMUN = `
const J = (...a) => Object.assign({}, ...a), vuelo = (A, C, u, h) => [A[0] + (C[0] - A[0]) * u, A[1] + (C[1] - A[1]) * u + 4 * h * u * (1 - u), A[2] + (C[2] - A[2]) * u];
function pop(el, s, a, b, rz) { if (s < a || s > b) { el.style.opacity = 0; return; } const u = rebote(tramo(s, a, a + 0.16)), f = 1 - tramo(s, b - 0.06, b); el.style.opacity = Math.min(1, tramo(s, a, a + 0.04)) * f; el.style.transform = (el.dataset.t || '') + ' rotate(' + (rz || 0) + 'deg) scale(' + (0.55 + 0.45 * u).toFixed(3) + ')'; }
function bam(T, s) { return s > T ? Math.exp(-(s - T) * 8) * Math.cos((s - T) * 34) : 0; }
// q = 0 es el fotograma 0: sala a oscuras, foco, plátano, cartela y un mazo que ya baja. TMZ: el mazazo y la cifra · TCO: una mano se lo lleva · TNA: ñam · TGU: los guantes blancos pegan otro igual · TNB: el segundo bocado, con la voz («ate it»)
const PB = { x: -0.08, y: 1.36, z: 0.18, rz: 0.1, esc: 0.8 }, CI = { x: -0.1, y: 1.24, z: 0.004, rz: 0.55, largo: 0.92 }, CB = { x: 0.24, y: 1.54, z: 0.02, an: 0.46, al: 0.2 }, TMZ = 0.23, TCO = 1.14, TNA = 1.62, TGU = 2.5, TNB = 3.66, CAM0 = [[0.02, 1.2, 3.42], [0.02, 1.11, 0]];
function focoP(C, k, o) { C.foco(Object.assign({ x: 0.5, y: 3.4, z: 3.6, tx: 0.0, ty: 1.3, tz: 0, ang: 0.15, int: 2.3 * k }, o || {})); C.haz(0, [0.5, 3.4, 3.6], [0, 1.3, 0.02], 0.02, 0.56, 0.028 * k); }
function pared0(C, K, X, F, W, q, o) { o = o || {}; const T_ = q + 40, luz = o.luz == null ? lerp(0.03, 0.42, suave(tramo(q, TMZ - 0.02, TMZ + 0.12))) : o.luz; C.sala({ luz, t: T_, giro: 0.5 + 0.7 * q, lluvia: 1 }); X.sombra(2, 0, 1, 0); focoP(C, o.foco == null ? 1 : o.foco);
  const ba = bam(TMZ, q), nuevo = q > TGU, fuera = q > TCO + 0.2 && !nuevo;
  // la cartela, colgada de un clavo
  C.cartela('art', 'I’M ART.', '', J(CB, { y: CB.y + 0.5 * Math.pow(1 - tramo(q, -0.62, -0.4), 2) * (o.cae ? 1 : 0), rz: -0.03 + 0.1 * ba - (q > TCO + 0.1 ? 0.2 * (1 - Math.exp(-(q - TCO - 0.1) * 9) * Math.cos((q - TCO - 0.1) * 22)) * (1 - suave(tramo(q, TGU + 0.42, TGU + 0.56))) : 0) }));
  // la cifra: maciza, cae a la vez que el mazo
  if (q > 0.02) { const u = tramo(q, 0.02, TMZ), an = 1.4; C.numero({ txt: '$6,200,000', an, alto: 1.32, x: 0.02, y: 0.632, z: 0.32, f: (i) => ({ y: 1.7 * (1 - u * u) + (q > TMZ ? 0.09 * Math.abs(Math.sin((q - TMZ) * 15 + i * 0.5)) * Math.exp(-(q - TMZ) * 9) : 0), rz: 0.16 * (1 - u) * (i % 2 ? 1 : -1) }) }); }
  { const u = q < TMZ ? tramo(q, -0.12, TMZ) : 1 - 0.36 * suave(tramo(q, TMZ + 0.05, TMZ + 0.26)), sal = suave(tramo(q, TMZ + 0.3, TMZ + 0.62)); if (sal < 1 && q > -0.13 && !o.sinMazo) C.mazo({ x: 0.68 + 0.9 * sal, y: lerp(1.72, 0.9, u * u) + 0.5 * sal, z: 0.62, rz: lerp(-0.9, 0.0, u * u) + 0.02 * ba, esc: 0.72 }); }
  // el público: siluetas y móviles; se quedan de piedra con el bocado
  if (q > TMZ) C.publico({ t: q < TNA ? T_ * 2.2 : 0, y: -0.09, sal: (i) => -0.5 * (1 - suave(tramo(q, TMZ + 0.02 * i, TMZ + 0.24 + 0.02 * i))) + (q > TNA ? 0.04 * bam(TNA, q) : 0), movil: (i) => suave(tramo(q, TMZ + 0.12 + 0.03 * i, TMZ + 0.4 + 0.03 * i)) });
  // el plátano (el primero, y el que viene después)
  const v = tramo(q, TCO + 0.2, TCO + 0.42), Pv = vuelo([PB.x, PB.y, PB.z], [0.98, 0.62, 1.5], v * v, 0.1), w = tramo(q, TGU, TGU + 0.26), Pn = [lerp(-1.1, PB.x, sale(w)), lerp(1.1, PB.y, sale(w)), lerp(0.8, PB.z, suave(tramo(w, 0.55, 1)))], g2 = Math.max(0, Math.min(1, (q - TNB + 0.12) / 0.2)), vivo_ = nuevo ? tramo(q, TGU + 0.44, TGU + 0.6) : 1;
  if (!fuera || v < 1) { const pose = q < TCO - 0.04 ? { abre: 0.62 * K.parpadea(q + 0.35, 0), mx: 0.12 * Math.sin(q * 1.9), my: 0.02, cejaT: 0.25, cejaA: 0.55, alzI: 0.8 + 0.6 * tramo(q, 0.3, 0.4) * (1 - tramo(q, 0.95, 1.1)) * (0.6 + 0.4 * Math.cos((q - 0.4) * 21)), bw: 0.055, bc: 0.014, rz: PB.rz - 0.07 * tramo(q, 0.3, 0.44) - 0.13 * suave(tramo(q, 0.52, 0.68)) + 0.24 * suave(tramo(q, 0.76, 0.94)), x: PB.x - 0.03 * suave(tramo(q, 0.52, 0.68)) + 0.05 * suave(tramo(q, 0.76, 0.94)), y: PB.y + 0.06 * Math.abs(ba) + 0.035 * Math.abs(Math.sin(tramo(q, 0.52, 0.94) * 2 * PI3)), curva: 1 + 0.35 * Math.sin(tramo(q, 0.52, 0.94) * 2 * PI3) } : !nuevo ? { abre: lerp(0.7, 1.35, tramo(q, TCO, TCO + 0.12)), pup: 0.7, mx: 0.9, my: -0.1, cejaT: -0.9, cejaA: 1.3, alzI: 0, bw: 0.04, bd: 0.05, bc: 0 } : { abre: lerp(0, lerp(0.62, 1.4, g2), vivo_), pup: lerp(1, 0.55, g2), mx: lerp(0.05, 1, g2), my: lerp(0, -0.35, g2), cejaT: lerp(0.25, -0.9, g2), cejaA: lerp(0.55, 1.4, g2), alzI: lerp(1.1, 0, g2), bw: lerp(0.055, 0.03, g2), bc: lerp(0.014, -0.004, g2), bd: 0.024 * g2, curva: 1 - 0.55 * g2, rz: PB.rz + 0.1 * g2 }; C.platano(0, J(PB, { t: T_ }, nuevo ? { x: Pn[0], y: Pn[1], z: Pn[2] } : v > 0 ? { x: Pv[0], y: Pv[1], z: Pv[2] } : {}, pose, !nuevo && v > 0 ? { rz: PB.rz - 1.1 * v } : {}, o.pla || {})); }
  C.cinta(0, J(CI, fuera || (nuevo && w < 1) ? { alto: 0.02, pega: lerp(0.98, 0.62, tramo(q, TCO + 0.2, TCO + 0.32)) } : nuevo ? { pega: lerp(0.62, 1, suave(tramo(q, TGU + 0.26, TGU + 0.44))), alto: 0.355 } : {}, o.cinta || {}));
  // la mano del traje: se lo lleva, vuelve con medio y le da otro bocado
  if (q > TCO - 0.12 && q < TCO + 0.5) { const e = suave(tramo(q, TCO - 0.12, TCO + 0.1)), M = v > 0 ? [Pv[0] + 0.2, Pv[1] - 0.12, Pv[2] + 0.16] : [lerp(1.3, PB.x + 0.2, e), lerp(0.7, PB.y - 0.12, e), lerp(1.1, PB.z + 0.18, e)]; C.brazo('tra', { s: [M[0] + 1.0, M[1] - 0.75, M[2] + 0.7], m: M, d: [-1, 0.25, -0.1], p: [0, 0, -1], f: lerp(0.1, 0.5, tramo(q, TCO + 0.06, TCO + 0.2)) }); }
  if (q > TNA) { const e = sale(tramo(q, TNA, TNA + 0.16)), sa = suave(tramo(q, TNB - 0.26, TNB - 0.04)) - suave(tramo(q, TNB + 0.06, TNB + 0.26)), M = [lerp(1.35, 0.62, e) + 0.36 * sa, 0.92 + 0.1 * e + 0.05 * Math.sin(q * 2) * (q < TNA + 0.5 ? 0 : 1) + 0.12 * sa, 0.72 + 0.5 * sa]; C.mordido({ x: M[0] - 0.13, y: M[1] + 0.22, z: M[2] + 0.02, rz: 0.12, esc: 0.72, mas: q > TNB ? 1 : 0, ry: 0.3 }); C.brazo('tra', { s: [M[0] + 0.9, M[1] - 1.0, M[2] + 0.5], m: M, d: [-0.8, 0.5, -0.1], p: [-0.5, 0, -1], f: 0.62 }); }
  // los guantes blancos: otro plátano igual, y aquí no ha pasado nada
  if (q > TGU - 0.06 && q < TGU + 0.9) { const s_ = suave(tramo(q, TGU + 0.6, TGU + 0.86)), pa = 0.05 * (Math.sin(tramo(q, TGU + 0.3, TGU + 0.42) * PI3) + Math.sin(tramo(q, TGU + 0.44, TGU + 0.56) * PI3)), A = [Pn[0] - 0.26 - 0.9 * s_, Pn[1] - 0.24 - 0.3 * s_, Pn[2] + 0.2 + 0.1 * pa], en = suave(tramo(q, TGU + 0.1, TGU + 0.3)), B = [lerp(1.2, 0.26, en) + 1.0 * s_, lerp(1.7, 1.5, en) + 0.2 * s_, 0.36 - pa + 0.3 * s_]; C.brazo('gI', { s: [A[0] - 1.0, A[1] - 0.8, A[2] + 0.7], m: A, d: [0.9, 0.35, -0.2], p: [0, 0, -1], f: 0.35 - 0.2 * s_ }); C.brazo('gD', { s: [B[0] + 1.0, B[1] + 0.3, B[2] + 0.9], m: B, d: [-0.95, -0.35, -0.2], p: [0, 0, -1], f: 0.2 }); }
}
// el puesto, de día o de noche: PH = los cuatro hermanos y el nuestro, en la caja
const HX = (i) => -0.94 + 0.118 * i, HER = (i) => ({ x: HX(i), y: 1.055 + 0.012 * (i % 2), z: 0.25 + 0.012 * (i % 3), rz: 0.1 - 0.02 * i, esc: 0.25, rx: -0.16 });
// las manos del hombre, con su plátano (escenas 4 y 5) · TGO: cuándo cae la gota · T5: los tiempos del silencio (se apaga el foco, cruza la calle, sube a las manos, se ve la cartela, el plano se abre, y vuelve a la sala)
const TGO = 0.16;
const manos4 = function (C, K, s, t, o) { o = o || {}; const q = 1 - (o.quieto || 0), fr = 0.055 * Math.sin(s * 13) * q; C.hombre({ z: -0.5, y: 0.14, tapa: 1, incl: 0.1 + 0.07 * (o.baja || 0), cab: [0.46 + 0.36 * (o.baja || 0), 0, 0], cuello: -0.03 * (o.baja || 0), mi: [0.065, 0.82, 0.62], md: [-0.075, 0.94 + fr, 0.66], di: [-0.55, 0.7, 0.1], dd: [0.5, 0.75, 0.05], pi: [0, 0, -1], pd: [0, 0, -1], ci: [1, -0.6, 0], cd: [-1, -0.6, 0], fi: 0.5, fd: lerp(0.35, 0.5, o.quieto || 0) }); return fr; };
const T5 = { sa: 0.76, of: 0.86, ca: 1.2, ma: 2.5, le: 2.96, ab: 3.44, fin: 4.34 };
`;
// 0 · Gancho. Sala a oscuras, un foco, un plátano pegado con cinta y su cartela: I'M ART. El mazo ya baja: en 0,23 cae la cifra, maciza, $6,200,000, y se encienden la sala y los móviles · una mano se lo lleva y ¡ñam! · el público, de piedra; por la puerta giratoria, llueve sobre un puesto de fruta · dos guantes blancos pegan otro igual (se cambia una o dos veces por semana) · «ate it»: segundo bocado, y el nuevo se entera
const E0 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, D = e.fin - e.ini - 0.3; pared0(C, K, X, F, W, s);
  camara(W, via(s, [[0, CAM0[0], CAM0[1]], [TMZ, [0.02, 1.21, 3.52], [0.02, 1.11, 0], 'r'], [0.72, [-0.07, 1.2, 3.42], [0.0, 1.12, 0], 's'], [TCO, [0.1, 1.2, 3.4], [0.03, 1.13, 0], 's'], [TNA + 0.08, [0.1, 1.2, 3.46], [0.08, 1.12, 0], 'g'], [TNA + 0.34, [0.34, 1.3, 4.3], [0.52, 1.2, 0], 'g'], [TGU - 0.06, [0.38, 1.3, 4.36], [0.58, 1.2, 0], 'r'], [TGU + 0.26, [0.04, 1.24, 3.1], [0.02, 1.2, 0], 'g'], [TNB - 0.34, [0.06, 1.28, 2.8], [0.06, 1.22, 0], 'r'], [TNB - 0.02, [0.2, 1.3, 2.4], [0.2, 1.24, 0], 'g'], [D + 0.3, [0.18, 1.32, 2.16], [0.18, 1.26, 0], 'r']]), sacude(s, [[TMZ, 0.13], [TMZ + 0.13, 0.05], [TNA, 0.05], [TNB, 0.03]]));
  F.chispas(s, TMZ, [0.66, 0.72, 0.7], 1.0, 18);
};
// 1 · Marcha atrás. Todo lo anterior, al revés y a toda velocidad: el bocado se deshace, los guantes cambian el plátano, la cifra sube, el mazo sube; el plátano sale por la puerta giratoria, cruza la calle volando mientras la noche vuelve a ser día y cae en su caja, entre sus hermanos · I'M ART. — YOU'RE LUNCH.
const E1 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, TA = 0.46, TS = 0.66, TL = 1.36;
  if (s < TS) {
    const u = tramo(s, 0, TA), q = lerp(TNB + 0.3, -0.1, u), go = suave(tramo(s, TA, TS)); pared0(C, K, X, F, W, q, go > 0 ? { sinMazo: 1, pla: { x: lerp(PB.x, C.DX, go), y: 1.36 - 0.2 * go, z: 0.18 + 0.7 * Math.sin(go * PI3) - 0.3 * go, rz: 0.1 - 5 * go, abre: 1.3 }, cinta: { pega: 1 - 0.8 * go, alto: 0.02 } } : null);
    camara(W, via(s, [[0, [0.18, 1.32, 2.2], [0.18, 1.26, 0]], [0.14, [0.02, 1.22, 3.5], [0.02, 1.12, 0], 'r'], [TA, [0.02, 1.2, 3.42], [0.02, 1.12, 0], 'r'], [TS, [1.3, 1.24, 1.9], [1.46, 1.16, -0.4], 'r']])); return;
  }
  if (s < TL - 0.02) {
    const u = tramo(s, TS, TL), n = lerp(1, 0.4, suave(tramo(u, 0.05, 0.85))); C.cielo(n); C.luzDia(n, { cal: [0, 0, 0, 0] }); C.calle(); X.sombra(3.6, 0, 1, 0.6); C.puesto({ y: 0.12, z: -2.5, ry: PI3, bomb: tramo(n, 0.7, 1) }); C.hombre({ y: 0.12, z: -1.62, ry: PI3, mi: [0.22, 0.86, 0.4], md: [-0.22, 0.86, 0.4] }); const P = vuelo([0.1, 1.5, 5.2], [0.62, 1.05, -2.3], u, 0.42); P[0] += 0.62 * Math.sin(u * PI3); C.platano(0, { x: P[0], y: P[1], z: P[2], rz: -9 * u, esc: lerp(0.42, 0.3, u), abre: 1.4, pup: 0.7, cejaA: 1.3, cejaT: -0.8, bd: 0.05, bw: 0.04 }); const M = [P[0] - 0.18, P[1] - 0.1, P[2] + 0.12]; if (n > 0.9) C.lluvia(-s * 1.5, 160, { z: 1.4, fo: 7 });
    camara(W, via(s, [[TS, [0.3, 1.9, 6.9], [0.1, 0.9, -0.4]], [TL, [0.5, 1.55, 1.2], [0.36, 1.05, -2.4], 'r']])); return;
  }
  const h = s - TL, bo = bam(TL, s), TI = TL + 0.24, TY = TI + 0.7; C.cielo(0.4); C.luzDia(0.4); C.acera(); X.sombra(1.5, -0.6, 0.8, 0); C.puesto({ bomb: 0, bascula: 1 }); C.hombre({ z: -0.5, y: 0.14, tapa: 1, incl: 0.1, cab: [0.5, 0, 0], mi: [0.34, 0.86, 0.5], md: [-0.1, 0.82, 0.52] });
  camara(W, via(s, [[TL, [-0.6, 1.3, 1.6], [-0.65, 1.06, 0.2]], [TL + 0.2, [-0.62, 1.24, 1.42], [-0.65, 1.07, 0.2], 'g'], [TY, [-0.63, 1.22, 1.32], [-0.65, 1.07, 0.2], 'r'], [D + 0.3, [-0.65, 1.2, 1.24], [-0.65, 1.07, 0.2], 'r']]), sacude(s, [[TL, 0.05]]));
  [0, 1, 3, 4].forEach((i, j) => { const o = HER(i), k = s > TY - 0.1; C.platano(j + 1, J(o, { t: t + j, y: o.y + 0.012 * Math.max(0, bo), abre: 0.5 * K.parpadea(s + j * 0.7, 0), mx: k ? 0 : (i < 2 ? 0.8 : -0.8) * tramo(s, TI + 0.1, TI + 0.25), my: 0, cejaA: -0.1, cejaT: 0.05, alzI: 0, bw: 0.03, bc: -0.004, bd: k ? 0.02 * Math.abs(Math.sin((s - TY) * 13)) * (1 - tramo(s, TY + 0.5, TY + 0.6)) : 0 })); });
  const o = HER(2), tr = tramo(s, TY + 0.1, TY + 0.24); C.platano(0, J(o, { t, y: o.y + 0.02 + 0.1 * Math.abs(Math.sin(h * 11)) * Math.exp(-h * 7), aplasta: 1 - 0.12 * Math.max(0, bo), esc: 0.27, abre: lerp(0.62, 1.2, tr), mx: lerp(0, 0.6 * Math.sin(s * 6), tr), cejaT: lerp(0.3, -0.7, tr), cejaA: lerp(0.6, 1.2, tr), alzI: lerp(1.1, 0, tr), bw: lerp(0.055, 0.03, tr), bc: lerp(0.016, -0.006, tr), bd: s > TI && s < TI + 0.45 ? 0.022 * Math.abs(Math.sin((s - TI) * 14)) : 0.004, rz: 0.06 }));
};
// 2 · El turno. Plano fijo: el sol sale por un lado y se pone por el otro, la pizarra cuenta HOUR 1… HOUR 12 y él no se mueve del sitio; solo las manos: colocar, pesar, frotarse, colocar. El toldo le tapa la cara · en la caja, $12/HOUR · se pone a llover
const E2 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, T0 = 0.16, T1 = m[3] - 0.1, u = tramo(s, T0, T1), H = u * 12, hora = Math.min(12, 1 + Math.floor(H)), n = lerp(0.03, 1, Math.pow(u, 1.12)), TR = m[3] + 0.04, no = tramo(n, 0.75, 0.95);
  C.cielo(n); const th = C.luzDia(n); C.acera(); X.sombra(2.1, 0, 0.9, 0); if (n < 0.93) C.solA(th, 0, 0.9, 0);
  camara(W, via(s, [[0, [-0.34, 1.5, 2.7], [-0.36, 1.12, 0]], [0.34, [0, 1.72, 4.3], [0, 1.16, 0], 'g'], [T1, [0, 1.71, 4.16], [0, 1.16, 0], 'r'], [TR + 0.3, [0.3, 1.74, 3.0], [0.34, 1.36, 0], 'g'], [D + 0.3, [0.32, 1.72, 2.88], [0.36, 1.35, 0], 'r']]));
  // las manos: de caja en caja; hacia las cuatro y las cinco, se las frota
  const LD = [[-0.6, 0.86, 0.62], [-0.16, 0.86, 0.62], [-0.52, 0.86, 0.54], [-0.1, 0.88, 0.56]], LI = [[0.32, 0.86, 0.6], [0.56, 1.06, 0.66], [0.7, 0.86, 0.58], [0.3, 0.86, 0.54]], paso = (L, h) => { const i = Math.floor(h), f = suave(tramo(h - i, 0.05, 0.62)), a = L[i % 4], b = L[(i + 1) % 4]; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f) + 0.12 * Math.sin(f * PI3), lerp(a[2], b[2], f)]; }, fr = suave(tramo(H, 3.4, 3.8)) * (1 - suave(tramo(H, 5.4, 5.8))), roce = Math.sin(s * 34) * 0.035;
  const hh = s < T1 ? H : 12 + (s - T1) * 2.2, md = mezcla(paso(LD, hh), [-0.075, 1.0 + roce, 0.5], fr), mi = mezcla(paso(LI, hh + 0.5), [0.075, 1.0 - roce, 0.5], fr), ph = (hh + 0.5) % 4, lleva = ph < 0.62 || ph > 3.98, pan = ph > 0.55 && ph < 1.4;
  C.puesto({ t, hora: 'HOUR ' + hora, peso: suave(tramo(ph, 0.55, 0.75)) * (1 - suave(tramo(ph, 1.2, 1.4))) * 0.7, bomb: no });
  C.hombre({ z: -0.5, y: 0.14, tapa: 1, incl: 0.1 + 0.03 * Math.sin(hh * 1.3), cab: [0.52, 0.22 * Math.sin(hh * 0.9), 0], giro: 0.12 * Math.sin(hh * 0.9), mi, md, di: fr > 0.5 ? [-0.2, 1, 0.1] : [0, -0.35, 1], dd: fr > 0.5 ? [0.2, 1, 0.1] : [0, -0.35, 1], pi: fr > 0.5 ? [-1, 0, 0] : [0, -1, 0], pd: fr > 0.5 ? [1, 0, 0] : [0, -1, 0], fi: fr > 0.5 ? 0.1 : 0.45, fd: fr > 0.5 ? 0.1 : 0.45 });
  if (fr < 0.2 && lleva) C.fruta(0, { x: mi[0], y: mi[1] + 0.14 - 0.03, z: mi[2] - 0.5 + 0.15, k: 'man' }); if (fr < 0.2 && pan) C.fruta(0, { x: 0.56, y: 1.215, z: 0.2, k: 'man' });
  [0, 1, 2, 3, 4].forEach((i) => { const o = HER(i); if (i !== 2 || s < 0.3) C.platano(i === 2 ? 0 : i < 2 ? i + 1 : i, J(o, { t, abre: 0.5 * K.parpadea(s * 2.4 + i, 0), mx: Math.sin(hh * 0.9 + i * 0.3) * 0.7, cejaA: -0.1, cejaT: 0.05, alzI: 0, bw: 0.03, bc: -0.004, bd: 0 })); });
  if (s > TR + 0.16) C.lluvia(t, 150, { z: 1.7, fo: 1.7, an: 3.4 });
};
// 3 · Nunca ha entrado. Desde dentro, la sala cálida: por la puerta giratoria, que da vueltas sola y vacía, se ve la calle, la lluvia y su espalda. El plátano deja de posar: I'm… art?
const E3 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, u = suave(tramo(s, 0.1, 0.7)), z = suave(tramo(s, 0.9, 1.3)); C.sala({ luz: 0.55, t, giro: 0.35 + 0.85 * s, lluvia: 1, fuera: 1.05 }); X.sombra(2, 0.6, 1, 0); focoP(C, 0.9);
  camara(W, via(s, [[0, [0.52, 1.36, 4.72], [0.66, 1.22, 0]], [D + 0.3, [0.62, 1.34, 4.3], [0.68, 1.24, 0], 'r']])); C.cartela('art', 'I’M ART.', '', J(CB, { rz: -0.03 })); C.cinta(0, CI);
  C.platano(0, J(PB, { t, ry: 0.62 * u, abre: lerp(0.62, 0.98, u) * K.parpadea(s + 0.4, 0), mx: lerp(0, 0.85, u), my: -0.1 * u, cejaT: lerp(0.25, -0.75, u), cejaA: lerp(0.55, 0.9, u), alzI: lerp(1.1, 0, u), bw: lerp(0.055, 0.034, u), bc: lerp(0.014, -0.004, u), bd: z > 0 && z < 1 ? 0.018 * Math.abs(Math.sin(s * 15)) : 0.004, rz: PB.rz - 0.08 * u }));
};
// 4 · Alguien con una libreta le dice el precio. Las manos, que frotaban un plátano con la manga, se paran. Y una gota cae en la piel del plátano y le baja por la mejilla: no se sabe si es lluvia. A él no se le ve la cara
const E4 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, m = e.seg[0].marcas, D = e.fin - e.ini - 0.3, TP = m[0] - 0.1, qu = suave(tramo(s, 1.28, 1.5)), ac = suave(tramo(s, m[1] - 0.16, m[1] + 0.1)), up = suave(tramo(s, m[1] - 0.1, m[1] + 0.2)); C.cielo(1); C.luzDia(1, { hemi: 0.34, sol: 0.5, cal: [2.0, -0.2, 1.45, 0.75, 0xffb45a] }); C.acera(); X.sombra(1.5, 0, 0.9, 0); C.puesto({ t, bomb: 1, bascula: 0 }); const fr = manos4(C, K, s, t, { quieto: qu, baja: ac });
  camara(W, via(s, [[0, [-0.2, 1.38, 2.2], [-0.12, 1.13, 0]], [m[1] - 0.2, [-0.16, 1.36, 2.02], [-0.11, 1.14, 0], 'r'], [m[1] + 0.12, [0.02, 1.22, 1.12], [-0.01, 1.13, 0.1], 'g'], [D + 0.3, [0.01, 1.22, 1.0], [-0.01, 1.13, 0.1], 'r']])); C.lluvia(t, 110, { z: 1.0, fo: 0.7, an: 2.6 });
  C.platano(1, { x: 0.0, y: 1.1, z: 0.17, rz: 0.08, esc: 0.3, t, abre: lerp(0.5, 1.05, up) * K.parpadea(s + 0.2, 0), mx: lerp(0.1, 0, up), my: lerp(-0.1, 0.85, up), cejaA: lerp(-0.1, 1.0, up), cejaT: lerp(0.05, -0.9, up), alzI: 0, bw: 0.03, bc: lerp(-0.004, -0.007, up), bd: 0.004 * up });
  if (s < m[1] + 0.05) { const en = suave(tramo(s, 0.02, 0.34)) - ac, M = [-0.36 - 0.7 * (1 - en), 0.9 + 0.02 * Math.sin(s * 3), 0.5]; C.libreta({ x: M[0] + 0.03, y: M[1] + 0.35, z: M[2] - 0.02, ry: 0.22, rz: 0.05, rx: -0.08, u: suave(tramo(s, TP, TP + 0.22)) }); C.brazo('rep', { s: [M[0] - 0.7, M[1] - 0.75, M[2] + 0.35], m: M, d: [0.12, 1, -0.02], p: [0, 0, -1], f: 0.42, L: 1.1 }); }
};
// 5 · SILENCIO. En la sala se apaga el foco. Se enciende en la acera, cruza despacio el paso de cebra, sube por las cajas y se para en sus manos. Quien pasaba con prisa se detiene; otra persona; otra. Cierran los paraguas y se quedan quietos, como en un museo · TWELVE-HOUR SHIFT · Fruit, hands, patience. · al otro lado de la calle: THAT'S ART. — Y entonces, los desconocidos: un sobre, unas monedas, un café caliente, una flor · 639 DONATIONS · $19,405 RAISED
const E5 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, g = e.seg[0], m = g.marcas, V = g.ini, D = e.fin - e.ini - 0.3, PU = () => { C.cielo(1); C.acera(); };
  if (s < T5.sa) {
    // una gota en la piel del plátano: no se sabe si es lluvia
    const c = tramo(s, TGO - 0.16, TGO), b = tramo(s, TGO + 0.06, TGO + 0.86); PU(); C.luzDia(1, { hemi: 0.34, sol: 0.5, cal: [2.0, -0.2, 1.45, 0.75, 0xffb45a] }); X.sombra(1.5, 0, 0.9, 0); C.puesto({ t, bomb: 1, bascula: 0 }); manos4(C, K, s, t, { quieto: 1, baja: 1 }); C.lluvia(t, 110, { z: 1.0, fo: 0.7, an: 2.6 });
    camara(W, via(s, [[0, [0.01, 1.22, 0.99], [-0.01, 1.13, 0.1]], [T5.sa, [0.0, 1.21, 0.86], [-0.005, 1.14, 0.1], 'r']])); C.platano(1, { x: 0.0, y: 1.1 - 0.004 * bam(TGO, s), z: 0.17, rz: 0.08, esc: 0.3, t, abre: 1.05 * (s > TGO && s < TGO + 0.12 ? 0.35 : 1), mx: 0, my: 0.85, cejaA: 1.0, cejaT: -0.9, alzI: 0, bw: 0.03, bc: -0.007, bd: 0.004 }); if (s > TGO - 0.11) C.gota(0, { x: -0.014 - 0.006 * b, y: lerp(1.245, 1.135, c * c) - 0.07 * b, z: 0.226 + 0.003 * b, esc: 0.72, larga: c < 1 ? 1.7 : 1 }); return;
  }
  if (s < T5.ca || (s >= T5.fin && s < V + 0.24)) {
    // en la sala, a oscuras: primero se le apaga el foco; al final señala con la puntita
    const fin = s >= T5.fin, on = fin ? 0 : 1 - tramo(s, T5.of, T5.of + 0.05), h = s - T5.fin, p = fin ? suave(tramo(h, 0.08, 0.36)) : 0; C.sala({ luz: fin ? 0.07 : lerp(0.06, 0.2, on), t, giro: 1.6 + 0.5 * s, lluvia: 1, fuera: 1, pie: fin ? 0 : tramo(s, T5.of + 0.1, T5.of + 0.16), rayo: fin ? 1 : 0 }); X.sombra(2, 0.6, 1, 0); focoP(C, 0.95 * on); C.cartela('art', 'I’M ART.', '', J(CB, { rz: -0.03 })); C.cinta(0, CI); if (fin) C.foco({ x: 2.6, y: 1.9, z: 2.6, tx: 0, ty: 1.3, tz: 0, ang: 0.2, int: 0.36, c: 0xffe6c0 });
    camara(W, via(s, fin ? [[T5.fin, [0.56, 1.34, 4.5], [0.66, 1.23, 0]], [V + 0.24, [0.54, 1.34, 4.24], [0.65, 1.24, 0], 'r']] : [[T5.sa, [0.62, 1.34, 4.3], [0.68, 1.24, 0]], [T5.ca, [0.66, 1.33, 4.24], [0.7, 1.23, 0], 'r']])); 
    C.platano(0, J(PB, { t, ry: 0.62, abre: fin ? 1.0 * K.parpadea(h + 0.5, 0) : 1.0, mx: 0.85, my: -0.08, cejaT: -0.75, cejaA: 0.8, alzI: 0, bw: fin ? lerp(0.034, 0.05, p) : 0.034, bc: fin ? lerp(-0.004, 0.02, p) : -0.004, bd: fin && h > 0.3 ? 0.016 * Math.abs(Math.sin(h * 13)) * (1 - tramo(h, 0.7, 0.8)) : 0.004, punta: 0.95 * p, rz: PB.rz - 0.08 })); return;
  }
  if (s < T5.ma) {
    // la calle: el charco de luz cruza el paso de cebra; quien iba con prisa se queda mirando
    const u = suave(tramo(s, T5.ca + 0.06, T5.ma - 0.08)), z = lerp(3.3, -1.5, u), y = z < -1.1 ? 0.12 : 0, st = suave(tramo(s, T5.ca + 0.4, T5.ca + 0.66)), zp = lerp(1.3, 0.62, tramo(s, T5.ca, T5.ca + 0.52)), pa = Math.sin(s * 13) * (1 - st); C.cielo(1); C.luzDia(1, { hemi: 0.15, sol: 0.24, contra: 0.7, cal: [0.5, 0.1, 1.5, -2.1, 0xffb45a] }); C.calle(); X.sombra(3.4, 0, 1, 1); C.puesto({ y: 0.12, z: -2.5, ry: PI3, bomb: 1 }); C.hombre({ y: 0.12, z: -1.62, ry: PI3, mi: [0.2, 0.86, 0.42], md: [-0.2, 0.86, 0.42] });
    C.foco({ x: 0.7, y: 5.4, z: 6.8, tx: 0, ty: y, tz: z, ang: 0.1, int: 5.4, pen: 0.16 }); C.haz(0, [0.7, 5.4, 6.8], [0, y, z], 0.03, 0.1 * Math.hypot(0.7, 5.4, 6.8 - z), 0.06); C.lluvia(t, 230, { z: 1.4, fo: 7 });
    C.abrigo({ x: 1.02, z: zp, ry: PI3 + lerp(0, 0.5, st), abre: 1, mi: [0.2, 1.06, 0.26], di: [0, 1, 0], fi: 0.8, md: [-0.24, 0.66, 0.1 * pa], ti: [0.1, 0.05 * Math.max(0, pa), 0.18 * pa, 0], td: [-0.1, 0.05 * Math.max(0, -pa), -0.18 * pa, 0], cab: [0.06, lerp(0, 0.3, st), 0] }); C.paraguas(0, { x: 0.86, y: 1.88, z: zp - 0.16, rx: -0.08, abre: 1 });
    camara(W, via(s, [[T5.ca, [0.3, 2.15, 6.7], [0.06, 0.7, 0.4]], [T5.ma, [0.26, 1.98, 5.5], [0.03, 0.96, -0.6], 'r']])); return;
  }
  PU(); C.puesto({ t, bomb: 1, bascula: s < T5.fin ? 1 : 0 }); X.sombra(2.2, 0, 0.9, 0);
  if (s < T5.fin) {
    // las manos: la luz sube por las cajas y se para. Y la gente, de espaldas, como en un museo
    const u = suave(tramo(s, T5.ma, T5.ma + 0.6)), ab = suave(tramo(s, T5.ab, T5.ab + 0.55)), ty = lerp(0.1, 1.03, u), tz = lerp(1.1, 0.12, u); C.luzDia(1, { hemi: 0.17, sol: 0.24, contra: 0.7, cal: [0.9, -0.3, 1.45, 0.7, 0xffb45a] }); C.foco({ x: 1.0, y: 4.6, z: 4.6, tx: 0, ty, tz, ang: 0.07, int: 2.7, pen: 0.2 }); C.haz(0, [1.0, 4.6, 4.6], [0, ty, tz], 0.03, 0.4, 0.05 + 0.07 * suave(tramo(s, T5.ab, T5.fin - 0.2))); C.lluvia(t, 170, { z: 2.6, fo: 3 }); manos4(C, K, s, t, { quieto: 1, baja: 1 });
    C.platano(1, { x: 0.0, y: 1.1, z: 0.17, rz: 0.08, esc: 0.3, t, abre: 1.0 * K.parpadea(s, 0), mx: 0, my: 0.8, cejaA: 0.9, cejaT: -0.8, alzI: 0, bw: 0.034, bc: 0.004, bd: 0 }); camara(W, via(s, [[T5.ma, [0.0, 1.24, 2.36], [0.0, 0.94, 0]], [T5.le, [0.0, 1.32, 2.14], [0.0, 1.04, 0], 'r'], [T5.ab, [0.0, 1.32, 2.14], [0.0, 1.04, 0], 'r'], [T5.fin - 0.16, [0.0, 1.72, 5.9], [0.0, 1.02, 0], 'g'], [T5.fin, [0.0, 1.72, 5.8], [0.0, 1.02, 0], 'r']]));
    if (s > T5.ab - 0.1) [['obrero', -0.74, 1.1, 0.0, 1], ['abrigo', 0.74, 1.06, 0.06, 0], ['enfermera', 1.08, 1.36, 0.12, 2], ['camarera', -1.08, 1.38, 0.18, 3]].forEach(([n, x, z, d, k]) => { const en = suave(tramo(s, T5.ab - 0.1 + d, T5.ab + 0.34 + d)), ci = 1 - suave(tramo(s, T5.ab + 0.3 + d, T5.ab + 0.66 + d)), xx = x + Math.sign(x) * 0.9 * (1 - en), p = { x: xx, z, ry: PI3 + 0.42 * x, mi: [0.2, lerp(0.76, 1.02, ci), 0.24], di: [0, 1, 0.1], fi: 0.8, cab: [0.06, 0, 0] }; if (n === 'abrigo') C.abrigo(p); else G.currante(n, p); C.paraguas(k, { x: xx + (k === 1 ? -0.2 : -0.2), y: lerp(1.42, 1.84, ci), z: z - 0.24, abre: ci }); });
    return;
  }
  // los desconocidos, de uno en uno
  const rr = tramo(s, m[1] - 0.2, D - 0.3), pe = suave(tramo(s, m[2] + 0.3, m[2] + 0.8)); C.luzDia(1, { hemi: 0.34, sol: 0.42, cal: [1.3, -0.1, 1.6, 1.0, 0xffb866] }); C.foco({ x: 1.0, y: 4.6, z: 4.6, tx: 0, ty: 0.95, tz: 0.3, ang: 0.12, int: 1.1, pen: 0.4 });
  C.hombre({ z: -0.5, y: 0.14, tapa: 1, incl: 0.1 + 0.05 * pe, cab: [0.5 + 0.3 * pe, 0, 0], mi: mezcla([0.13, 0.8, 0.62], [0.02, 1.0, 0.38], pe), md: [-0.16, 0.8, 0.62], di: mezcla([-0.2, -0.3, 1], [-1, 0.35, 0.1], pe), dd: [0.2, -0.3, 1], pi: pe > 0.5 ? [0, 0, -1] : [0, -1, 0], pd: [0, -1, 0], fi: 0.2, fd: 0.2 });
  camara(W, via(s, [[V + 0.24, [0.0, 1.6, 2.72], [0.0, 1.0, 0.3]], [D + 0.3, [0.0, 1.66, 2.5], [0.0, 1.02, 0.3], 'r']])); C.cajaR({ x: 0, y: 0.72, z: 0.74 });
  const R = [['d1', -1, m[0] + 0.14, [-0.2, 0.86, 0.7]], ['d2', 1, m[0] + 0.78, [0.2, 0.84, 0.66]], ['d3', -1, m[1] + 0.3, [-0.02, 0.84, 0.82]], ['d4', 1, m[1] + 0.72, [0.24, 0.9, 0.82]]];
  R.forEach(([k, l, T, P], i) => { const en = suave(tramo(s, T - 0.34, T)) - suave(tramo(s, T + 0.12, T + 0.42)), q = s < T ? [P[0] + l * 0.9 * (1 - en), P[1] + 0.3 * (1 - en), P[2] + 0.5 * (1 - en)] : P; if (en > 0.01) { const M = [P[0] + l * (0.13 + 0.9 * (1 - en)), P[1] + 0.12 + 0.3 * (1 - en), P[2] + 0.1 + 0.5 * (1 - en)]; C.brazo(k, { s: [M[0] + l * 0.75, M[1] - 0.2, M[2] + 0.95], m: M, d: [-l * 0.7, -0.35, -0.6], p: [0, -1, -0.2], f: 0.45, L: 1.2 }); } if (s > T - 0.34) { if (i === 0) C.sobre(0, { x: q[0], y: q[1] + 0.03, z: q[2], rx: -0.9, rz: 0.12 }); if (i === 1) C.monedas({ x: q[0], y: q[1] - 0.06, z: q[2], esc: 1.15 }); if (i === 2) C.cafe({ x: q[0], y: q[1] - 0.08, z: q[2], t: s, esc: 1.0 }); if (i === 3) C.flor(0, { x: q[0], y: q[1] + 0.06, z: q[2], rz: -0.4, rx: -0.3, esc: 1.05 }); } });
  for (let i = 1; i < 12; i++) { const T = m[1] + 0.95 + 0.12 * i, c = tramo(s, T - 0.22, T), P = [-0.32 + 0.64 * ((i * 0.37) % 1), 0.8 + 0.012 * i, 0.62 + 0.24 * ((i * 0.61) % 1)]; if (c > 0) C.sobre(i, { x: P[0], y: lerp(1.9, P[1], c * c), z: P[2], rx: -1.35, rz: 1.2 * ((i * 0.29) % 1) - 0.6 }); }
};
// 6 · La ficha. Un sobre con lazo llega, temblando, a la mesa de los impuestos. El funcionario lo mira por encima de las gafas y le planta un sello: un corazón. Pasa
const E6 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, g_ = e.seg[0], m = g_.marcas, D = e.fin - e.ini - 0.3, TS = g_.ini + 1.04, ll = suave(tramo(s, 0, 0.4)), ok = suave(tramo(s, TS + 0.16, TS + 0.36)), sa = suave(tramo(s, m[2] + 0.12, D + 0.3)), ba = bam(TS, s), mi = suave(tramo(s, 0.5, 0.8)); C.ventanilla({ t }); X.sombra(1.8, 0, 1, 0);
  camara(W, via(s, [[0, [0, 1.5, 3.05], [0, 1.44, 0]], [TS - 0.1, [0, 1.48, 2.86], [0, 1.43, 0], 'r'], [D + 0.3, [0.0, 1.48, 2.76], [0.0, 1.42, 0], 'r']]), sacude(s, [[TS, 0.06]]));
  const x = lerp(-1.2, -0.33, ll) + 0.02 * Math.sin(s * 44) * (1 - ok) * ll * (s < TS ? 1 : 0); C.regalo({ x, y: 0.74 + 0.1 * Math.abs(Math.sin((s - TS) * 9)) * ok * (1 - 0.5 * sa), z: 0.16, ry: 0.16, rz: 0.02 * Math.sin(s * 40) * (1 - ok), aplasta: 1 - 0.2 * Math.max(0, ba), anda: ll < 1 ? s * 22 : 0, sello: s > TS ? 1 + 0.4 * Math.max(0, ba) : 0, abre: lerp(1.12, 1.0, ok) * K.parpadea(s + 0.4, 0), feliz: ok > 0.5 && (s < TS + 1.0 || s > m[2]) ? 1 : 0, mx: lerp(0.8, 0.5, ok), my: s > TS - 0.24 && s < TS ? 0.9 : 0.25, cejaT: lerp(-0.9, 0.1, ok), cejaA: lerp(0.9, 0.7, ok), bw: lerp(0.045, 0.085, ok), bc: lerp(-0.012, 0.045, ok), bd: lerp(0.004, 0.02, ok), rubor: ok, esc: 1.0 });
  const g = suave(tramo(s, TS - 0.44, TS - 0.16)), ba_ = tramo(s, TS - 0.12, TS), up = suave(tramo(s, TS + 0.08, TS + 0.36)), P = [lerp(0.16, -0.5, g) + 0.62 * up, lerp(0.98, 1.24, g) - 0.2 * ba_ * ba_ - 0.06 * up, lerp(0.16, 0.44, g) - 0.14 * ba_ * ba_ + 0.02 * up], pose = { x: 0.4, y: -0.36, z: -0.18, ry: -0.24, incl: 0.1 * g * (1 - up), giro: -0.3 * g * (1 - up), abre: lerp(0.95, 0.6, mi * (1 - ok)) * K.parpadea(s, 0.4), mx: -0.8, my: -0.1 + 0.1 * ok, cejaA: lerp(0.2, 1.0, mi), cejaT: lerp(0, 0.2, mi) - 0.3 * ok, cab: [0.12 * mi * (1 - ok), -0.3, 0.06 * ok], bw: lerp(0.12, 0.2, ok), bc: lerp(0, 0.12, ok), bd: 0.02 * ok, feliz: ok > 0.6 ? 1 : 0, mi: [0.3, 1.0, 0.3], md: [-0.3, 1.02, 0.3] };
  { const q = C.funcio(pose), L = q.dentro([P[0] + 0.05, P[1] + 0.0, P[2] + 0.13]); C.funcio(J(pose, { md: L, dd: [-0.5, 0.5, 0.4], pd: [-0.6, -0.4, -0.7], fd: 0.62, cd: [-0.4, -0.2, 1] })); C.tampon({ x: P[0], y: P[1], z: P[2], rx: lerp(0.2, 1.35, g) - 0.5 * up, rz: lerp(0, 0.1, g), esc: 0.62 }); }
  F.chispas(s, TS, [-0.5, 1.02, 0.3], 0.7, 12);
};
// 7 · Las cuatro de la madrugada, en la sala de descanso de un hospital. PLEASE LABEL YOUR FOOD. La enfermera abre su táper: un plátano. Le vibra el móvil; mira el vídeo; sonríe. Lo pega en la pared con cinta y, como pide el cartel, le pone su etiqueta: I'M ART. Se apaga la luz, queda la del pasillo… y es el fotograma 0
const E7 = function (t, s, e, W, X, F, C, G) {
  const K = W.K, g = e.seg[0], V = g.ini + g.dur, F7 = e.fin - e.ini, q = s - F7, TF = 0.92, TB = 1.5, TI7 = TB + 0.46, TW = V + 0.62, TP = TW + 0.42, TE = TP + 0.86, TL = TE + 0.86;
  if (q > -0.42) { camara(W, via(q, [[-0.42, [0.02, 1.2, 3.4], [0.02, 1.12, 0]], [0, CAM0[0], CAM0[1], 'r']])); pared0(C, K, X, F, W, q, { luz: 0.03, pla: { abre: 0.62 } }); return; }
  const off = tramo(s, TL, TL + 0.05); X.sombra(2, 0, 1, 0);
  if (s >= TB && s < TI7) { const u = tramo(s, TB, TI7); C.descanso({ t, luz: 0.7 }); camara(W, [[0.1, 1.3, 2.4 - 0.12 * u], [0.1, 1.28, 0.3]]); C.tele({ x: 0.1, y: 1.3 + 0.01 * Math.sin(s * 7), z: 1.3, rx: -0.06, ry: -0.05, rz: 0.03, esc: 1.55 }); C.brazo('enI', { s: [0.8, 0.3, 1.9], m: [0.33, 0.9, 1.24], d: [-0.35, 1, 0.12], p: [-0.5, 0, 0.9], f: [0.1, 0.7, 0.7, 0.7] }); return; }
  if (s < TW) {
    // la enfermera: táper, móvil, sonrisa
    const op = suave(tramo(s, 0.1, 0.42)), mv = suave(tramo(s, TF, TF + 0.3)), ri = suave(tramo(s, V - 0.12, V + 0.2)), vib = s > TF - 0.24 && s < TF + 0.06 ? Math.sin(s * 160) : 0, tos = Math.max(0, Math.sin(tramo(s, 0.16, 0.5) * PI3)) + 0.7 * Math.max(0, Math.sin(tramo(s, 0.56, 0.8) * PI3)); C.descanso({ t, luz: 0.94, tos });
    camara(W, via(s, [[0, [0.12, 1.52, 4.1], [0.0, 1.42, 0]], [TB, [0.06, 1.5, 3.66], [-0.03, 1.4, 0], 'r'], [TI7, [-0.12, 1.5, 2.6], [-0.22, 1.42, 0.3], 's'], [TW, [-0.13, 1.49, 2.36], [-0.22, 1.42, 0.3], 'r']]));
    const M = mezcla([0.12, 0.82, 0.36], [0.17, 0.92, 0.4], mv), mir = suave(tramo(s, TW - 0.24, TW - 0.06)); G.currante('enfermera', { x: -0.42, y: 0, z: 0.56, ry: 0.5, esc: 1, incl: 0.05, mi: M, di: [-0.1, 1, 0.1], pi: [-0.3, 0, -1], fi: 0.55, ci: [1, -0.7, 0], md: mezcla([0.02, 0.76, 0.42], [-0.12, 0.9, 0.3], mv), dd: [0.4, 0.7, 0.3], pd: [0, 0, 1], fd: 0.4, cab: [0.24 - 0.06 * ri, lerp(0.25, 0.3, mv) + 0.3 * mir, 0.05 * ri], abre: lerp(0.66, 0.9, ri) * K.parpadea(s + 0.1, 0), mx: lerp(0.45, 0.2, mv) + 0.5 * mir, my: -0.5, cejaA: lerp(0, 0.7, ri), cejaT: -0.3, bw: lerp(0.1, 0.22, ri), bc: lerp(-0.02, 0.15, ri), bd: 0.05 * ri, bt: 0.6 * ri });
    C.taper({ x: 0.12, y: 0.63, z: 0.27, abre: op }); if (op > 0.3) C.platano(0, { x: 0.17, y: 0.83 + 0.03 * op, z: 0.26, rz: 1.18, esc: 0.36, t, abre: 0.0, bw: 0.04 }); C.rollo({ x: 0.45, y: 0.68, z: 0.34 });
    const L = mezcla([0.42, 0.65, 0.5], [-0.42 + 0.17 * Math.cos(0.5) + 0.44 * Math.sin(0.5) + 0.03, 1.12, 0.56 - 0.17 * Math.sin(0.5) + 0.44 * Math.cos(0.5) + 0.04], mv); C.tele({ x: L[0] + 0.004 * vib, y: L[1] + 0.02 * mv, z: L[2], rx: lerp(-PI3 / 2, -0.5, mv), ry: lerp(0, 2.6, mv), rz: 0.1 * mv, brillo: s > TF - 0.24 ? 1 : 0.1, esc: 0.8 }); return;
  }
  // la pared, como al principio; las manos de ella, en vez de los guantes blancos
  const w = tramo(s, TW, TW + 0.24), P = [lerp(-0.7, PB.x, sale(w)), lerp(0.7, PB.y, sale(w)), lerp(0.7, PB.z, suave(tramo(w, 0.5, 1)))], pe = suave(tramo(s, TW + 0.3, TW + 0.5)), sa = suave(tramo(s, TP + 0.3, TP + 0.56)), pa = 0.05 * Math.sin(tramo(s, TP, TP + 0.12) * PI3), ab = tramo(s, TE + 0.1, TE + 0.3), TC = TP + 0.5, ce = tramo(s, TC, TC + 0.18), cs = suave(tramo(s, TC + 0.26, TC + 0.5)); C.descanso({ t, luz: lerp(0.94, 0.0, off) }); if (off > 0) focoP(C, off);
  camara(W, via(s, [[TW, [0.06, 1.46, 3.7], [0.04, 1.36, 0]], [TE, [0.05, 1.42, 3.5], [0.04, 1.34, 0], 'r'], [TL, [0.03, 1.32, 3.3], [0.03, 1.24, 0], 'r'], [F7 - 0.42, [0.02, 1.2, 3.4], [0.02, 1.12, 0], 's']]));
  C.platano(0, J(PB, { t, x: P[0], y: P[1], z: P[2], abre: 0.62 * ab * K.parpadea(s, 0.3), mx: 0.05, cejaT: 0.25, cejaA: 0.55, alzI: lerp(0, 1.1, ab), bw: 0.055, bc: 0.014 })); C.cinta(0, J(CI, w < 1 ? { alto: 0.02, pega: 0.001, esc: 0.001 } : { pega: Math.max(0.02, pe) }));
  if (s > TC - 0.2) C.cartela('art', 'I’M ART.', '', J(CB, { x: lerp(1.1, CB.x, sale(ce)), y: lerp(1.3, CB.y, sale(ce)), z: lerp(0.5, CB.z, ce), rz: lerp(-0.4, -0.03, sale(ce)) }));
  if (sa < 1) { const A = [P[0] - 0.26 - 0.9 * sa, P[1] - 0.24 - 0.4 * sa, P[2] + 0.2 + 0.1 * pa], en = suave(tramo(s, TW + 0.16, TW + 0.34)), rx = lerp(-0.42, 0.24, pe), B = [lerp(1.2, rx, en), lerp(1.0, 1.24 + 0.61 * (rx + 0.1) + 0.02, en), 0.4 - pa]; C.brazo('enI', { s: [A[0] - 0.9, A[1] - 0.9, A[2] + 0.7], m: A, d: [0.9, 0.35, -0.2], p: [0, 0, -1], f: 0.35 }); if (s < TC - 0.2) C.brazo('enD', { s: [B[0] + 1.0, B[1] - 0.7, B[2] + 0.9], m: B, d: [-0.9, 0.3, -0.2], p: [0, 0, -1], f: 0.25 }); }
  if (s > TC - 0.2 && cs < 1) { const X0 = lerp(1.1, CB.x, sale(ce)) + 0.42 + 0.9 * cs, Y0 = lerp(1.3, CB.y, sale(ce)) - 0.16 - 0.5 * cs; C.brazo('enD', { s: [X0 + 0.9, Y0 - 0.8, 1.2], m: [X0, Y0, lerp(0.7, 0.2, ce) + 0.3 * cs], d: [-0.9, 0.3, -0.2], p: [0, 0, -1], f: 0.3 }); }
};

// ——— efectos de sonido; todos salen de las marcas (las mismas cuentas que en las escenas). El hilo: el tema de quien se cree arte (sol-do, «I'm art»), al clave y muy tieso; se corta en seco con el bocado y vuelve a empezar como si nada. En el silencio no hay música: una gota, el relé del foco, la lluvia, unos pasos que se paran, cuatro paraguas. Cuando llegan los desconocidos, el mismo tema, al piano y de verdad ———
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, D: e.fin - e.ini - 0.3, F: e.fin - e.ini, M: e.seg.flatMap(g => g.marcas), ini: e.seg[0].ini, v: e.seg[0].ini + e.seg[0].dur })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { const { D } = a[0], TMZ = 0.23, TCO = 1.14, TNA = 1.62, TGU = 2.5, TNB = 3.66; pon(0, 0, 'ban-sala', 0.05, D); pon(0, 0, 'ban-swish', 0.2); pon(0, TMZ - 0.004, 'ban-mazo', 0.62); pon(0, 0.34, 'ban-oh', 0.09); pon(0, 0.54, 'ban-mus-a', 0.05); pon(0, TCO + 0.2, 'ban-despega', 0.05); pon(0, TNA, 'ban-nam', 0.15); pon(0, 1.72, 'ban-llu-b', 0.05, TGU); pon(0, TGU + 0.02, 'ban-mus-b', 0.05); pon(0, TGU + 0.34, 'ban-pat', 0.09); pon(0, TGU + 0.51, 'ban-pat', 0.16); pon(0, TNB, 'ban-nam2', 0.09); pon(0, 3.97, 'ban-glup', 0.22); }
  { const { D } = a[1], TL = 1.36, TY = TL + 0.94; pon(1, 0, 'ban-reb', 0.24); pon(1, 0.5, 'ban-vuelo', 0.032); pon(1, 0.6, 'ban-mus-c', 0.043, TY); pon(1, TL - 0.005, 'ban-caja', 0.08); pon(1, 2.8, 'ban-wom', 0.28); }
  { const { M: m, D } = a[2]; pon(2, 0, 'ban-mus-d', 0.052, D + 0.28); for (let i = 0; i < 12; i++) { const T = 0.16 + (m[3] - 0.26) * i / 12; pon(2, T, 'ban-tic', T > 1.7 && T < 1.95 ? 0.1 : 0.03); } pon(2, 2.92, 'ban-din', 0.16); pon(2, m[3] + 0.18, 'ban-llu-a', 0.05); }
  { const { D } = a[3]; pon(3, 0, 'ban-llu-b', 0.05, D); pon(3, 0, 'ban-puerta', 0.085); pon(3, 0.96, 'ban-duda', 0.045); }
  { const { M: m, D } = a[4]; pon(4, 0, 'ban-llu-c', 0.058, D); pon(4, 0.02, 'ban-frota', 0.04); pon(4, 0, 'ban-hondo', 0.045); pon(4, m[0] - 0.1, 'ban-hoja', 0.045); }
  { const { M: m, ini: V, D } = a[5], T5 = { of: 0.86, ca: 1.2, ab: 3.44 }; pon(5, 0, 'ban-llu-e', 0.07); pon(5, 0.15, 'ban-gota', 0.26); pon(5, T5.of - 0.004, 'ban-clac', 0.34); pon(5, T5.of + 0.11, 'ban-clac2', 0.13); pon(5, T5.ca, 'ban-zumba', 0.018); pon(5, T5.ca + 0.02, 'ban-pasos', 0.085); [0.34, 0.46, 0.6].forEach((d, i) => pon(5, T5.ab + d, 'ban-paraguas', 0.09 - 0.015 * i)); pon(5, D - 4.45, 'ban-mus-f1', 0.056); pon(5, m[0] + 0.14, 'ban-paf', 0.04); pon(5, m[0] + 0.77, 'ban-moneditas', 0.2); pon(5, m[1] - 0.1, 'ban-cuenta', 0.02); pon(5, m[1] + 0.3, 'ban-vaso', 0.05); for (let i = 1; i < 12; i += 2) pon(5, m[1] + 0.95 + 0.12 * i, 'ban-paf', 0.02); pon(5, V + 2.8, 'ban-din', 0.09); }
  { const { ini, D } = a[6]; pon(6, 0, 'ban-mus-f2', 0.056, D + 0.1); pon(6, 0.02, 'ban-pasitos', 0.06); pon(6, ini + 1.036, 'ban-sello', 0.4); }
  { const { v: V, F } = a[7], TW = V + 0.62, TP = TW + 0.42, TE = TP + 0.86, TL = TE + 0.86, TC = TP + 0.5; pon(7, 0, 'ban-mus-g', 0.045, TW); pon(7, 0.16, 'ban-tose', 0.045); pon(7, 0.68, 'ban-vibra', 0.045); pon(7, TW + 0.28, 'ban-rasga', 0.34); pon(7, TP + 0.03, 'ban-pat', 0.24); pon(7, TC + 0.13, 'ban-etiq', 0.34); pon(7, TE + 0.1, 'ban-ejem', 0.2); pon(7, TE + 0.5, 'ban-mus-h', 0.26, F - 0.02); pon(7, TL - 0.004, 'ban-interr', 0.42); pon(7, TW - 0.4, 'ban-sala', 0.06, F); }
  return g;
};


const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar(); W.F.empieza(); W.V.empieza(); W.G.empieza(); W.PLA.empieza(t); [E0, E1, E2, E3, E4, E5, E6, E7][k](t, s, e, W, X, W.F, W.PLA, W.G, W.V); W.PLA.acaba(); W.G.acaba(); W.V.acaba(); W.F.acaba(); X.cierra();
};

const pildoras = { 'en-banana-man': pildora3d({ slug: 'en-banana-man', cuenta: 'en', voz: VOZ_ELEVEN,
  T: { en: { titulo: 'The $6.2 million banana, and the man who sold it', guion: GUION } },
  fijo: () => '<div class="hud i fmt">TRUE STORY</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
  cssExtra: CSS, scriptExtra: 'const SIN_TABLERO = 1, PI3 = Math.PI;\n' + PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + VIV.SCRIPT + '\n' + GEM.SCRIPT + '\n' + CAR.SCRIPT + '\n' + PLA.SCRIPT + '\n' + COMUN + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ["E5", E5], ["E6", E6], ["E7", E7]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
  escenas: ESCENAS, tres: TRES, golpes, cola: 4.4, corte2d: 'seco', sonidos: { escena: null }, musica: false, inicio: 0.5, pausas: { 0: { dur: 0.5 }, 3: { dur: 0.6 }, 5: { dur: 5.12 }, 6: { dur: 0.4 } }, texto: { en: TEXTO } }) };
module.exports = { pildoras, GUION, PALABRAS };
