// Extended Reel (≈32 s) for @finanziapp (English, US, dollars), in 3D (reels-voz/tres.js + _paquete3d.js + _cena3d.js). Goes out on Friday, Dec 25, 2026, 9:00 New York.
// en-working-christmas · “Working on Christmas? By federal law, your boss owes you zero extra.” Script, sources and checks: guiones/2026-12-en-working-christmas.md
// Same world as the Spanish extenso-trabajar-es.js (Christmas dinner, alarm clock, empty chair); the law is a different one. Voice: VOZ_ELEVEN (Jon).
//
// SOURCES (checked on Dec 22, 2026)
// - 29 CFR § 778.102: “The Act does not generally require […] that an employee be paid overtime compensation for hours in excess of eight per day, or for work on
//   Saturdays, Sundays, holidays or regular days of rest.” And: “Nothing in the Act, however, will relieve an employer of any obligation he may have assumed by
//   contract or of any obligation imposed by other Federal or State law”. https://www.ecfr.gov/current/title-29/section-778.102
//   That is why the script says “by federal law” and “in a private job”, and then sends you to your contract, your company's policy and your state.
// - Fair Labor Standards Act, section 7(a): more than 40 hours worked in the week = at least 1.5 times the regular rate, for employees who are not exempt.
// - Rhode Island, R.I. Gen. Laws §§ 25-3-1 and 25-3-3: at least 1.5 times on Christmas, with exceptions (restaurants, hotels, health care…). In the caption as an
//   example of a state rule; the video does not name any state.
// - Jobs on federal service contracts are the exception: 29 CFR § 4.174(c)(2) gives a full-time employee who works on a named holiday “in addition to the amount
//   he ordinarily would be entitled to for that day's work, the cash equivalent of a full-day's pay up to 8 hours or […] another day off with pay”, unless the
//   wage determination says otherwise. It is on screen (small note) and in the caption. https://www.law.cornell.edu/cfr/text/29/4.174
// - The 32 hours before Christmas are an example; the handbook and the contract on screen are made up (the note says so).
const { pildora3d } = require('./tres');
const { SCRIPT: SCRIPT_P } = require('./_paquete3d');
const { SCRIPT: SCRIPT_C } = require('./_cena3d');
const { VOZ_ELEVEN } = require('./_comun');
const { cuadra } = require('../reels/_comun');
const { limpiar } = require('../voz.cjs');
const ES = require('./extenso-trabajar-es');

// ——— checks ———
cuadra('Christmas 2026 is a Friday', new Date(Date.UTC(2026, 11, 25)).getUTCDay(), 5);
cuadra('Monday to Thursday, 8 hours a day: 32', 4 * 8, 32);
cuadra('plus 8 hours on Christmas: 40', 4 * 8 + 8, 40);

const TEXTO = `Working on Christmas? Under federal law, a private employer generally doesn't owe you a cent extra for the holiday itself. 🎄 You may still be owed more. Check these 4 places:

1. Your contract or union agreement. If it promises holiday pay, they owe it to you.
2. Your company's written policy. Look for “holiday pay” in the handbook.
3. Your state's rules. Rhode Island, for example, requires at least 1.5x on Christmas for many jobs, with exceptions like restaurants, hotels and health care.
4. Your hours this week. If you're eligible for overtime (“nonexempt”) and you work more than 40, every hour past 40 is time and a half. Your Christmas shift counts. Paid time off you didn't work usually doesn't.

Save this message and send it after your shift:
“Hi, I worked December 25. Can you tell me what our holiday pay policy is, and where it's written?”

Who's missing from your table today because they're working? Send them this 💛

For private-sector jobs. Federal employees have their own rules, and jobs on federal contracts can come with holiday pay. Educational only, not financial or legal advice.

Sources: 29 CFR 778.102; Fair Labor Standards Act, section 7(a); R.I. Gen. Laws 25-3-1 and 25-3-3; 29 CFR 4.174 (federal service contracts). Checked December 22, 2026.

#holidaypay #overtime #christmas #workersrights`;
cuadra('caption: 1,900 characters or less', [...TEXTO].length <= 1900, true);

const GUION = [
  [0, 'Working on *Christmas*? §By *federal law*, §your boss §owes you §*{{$0|zero}} §extra*.'],                                             // HOOK
  [1, '*Time and a half* for holidays? §That\'s *a myth*. §No *federal law* requires it §in a *private job*.'],
  [2, '*Holiday pay* comes from §*your contract*, §your *company\'s policy*, §or *your state*.'],
  [3, 'So §before your shift, §*check your handbook*. §If it\'s in your contract, §*they owe it to you*.'],
  [4, 'And those hours §*still count*. §Go *over {{40|forty}}* this week, §and that is §*time and a half*.'],
  [5, '§*Send this* to whoever\'s §*missing from your table* §today.']
];
const PALABRAS = GUION.map(([, f]) => limpiar(f)).join(' ').split(/\s+/).length;
cuadra('script: 75–110 words', PALABRAS >= 75 && PALABRAS <= 110, true);

const nota = (txt, st) => `<div class="nota"${st ? ` style="${st}"` : ''}>${txt}</div>`, rt = (cls, txt, st) => `<div class="rt ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;

const ESCENAS = [
  // 0 · Hook
  { html: () => rt('roja g', 'WORKING <span class="r">CHRISTMAS?</span>', 'top:1330px;font-size:84px') + rt('amb g', 'BY <span class="a">FEDERAL LAW</span>', 'top:1330px;font-size:84px') + `<div class="flash"></div><div class="flash f2"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'), tZ = R[2].ini + 0.02; sellazo(r[0], s, 0.56, M[0] + 0.02, -2.5); sellazo(r[1], s, R[1].ini + 0.02, M[2] + 0.04, 2); el.querySelector('.f2').style.opacity = 0.2 * imp(s, 0.34, 13) + 0.5 * imp(s, tZ, 6) + 0.2 * imp(s, M[4] + 0.04, 8); } },
  // 1 · ×1.5 is a myth; the law
  { html: () => rt('amb g', 'TIME AND A <span class="a">HALF?</span>', 'top:1380px;font-size:80px') + rt('turq g', '<span class="t">PRIVATE</span> JOBS', 'top:1330px') + nota('29 CFR § 778.102 (Fair Labor Standards Act).<br>Jobs on federal contracts can have other rules.') + `<div class="flash f2"></div><div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'), tM = R[1].ini + 0.02; ver(r[0], s, R[0].ini + 0.02, tM - 0.06); sellazo(r[1], s, R[3].ini + 0.02, null, -2.5); ver(el.querySelector('.nota'), s, M[1] + 0.35); el.querySelector('.f2').style.opacity = 0.42 * imp(s, tM, 7); el.querySelector('.flash:not(.f2)').style.opacity = 0.2 * imp(s, R[3].ini + 0.02, 8); } },
  // 2 · Contract, policy, state
  { html: () => `<div class="flash"></div>`,
    anim: function (s, e, el) { const R = e.seg[0].res; el.querySelector('.flash').style.opacity = 0.24 * imp(s, R[0].ini + 0.02, 9) + 0.34 * (imp(s, R[1].ini + 0.02, 8) + imp(s, R[2].ini + 0.02, 8) + imp(s, R[3].ini + 0.02, 8)); } },
  // 3 · The handbook, the contract
  { html: () => rt('turq g', 'BEFORE <span class="t">YOUR SHIFT</span>', 'top:1390px;font-size:80px') + nota('Example. Yours may say something else.') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res; sellazo(el.querySelector('.rt'), s, M[0] + 0.12, R[0].ini - 0.14, -2); ver(el.querySelector('.nota'), s, R[0].ini + 0.5, R[1].ini - 0.08); el.querySelector('.flash').style.opacity = 0.42 * imp(s, R[1].ini + 0.02, 8); } },
  // 4 · Over 40
  { html: () => rt('turq', 'CHRISTMAS SHIFT: <span class="t">+8 h</span>', 'top:1396px') + rt('amb g', 'OVER <span class="a">40 HOURS</span>', 'top:1368px') + rt('amb g', 'TIME AND A <span class="a">HALF</span>', 'top:1368px;font-size:84px') + nota('If you\'re eligible for overtime (nonexempt).<br>Fair Labor Standards Act, section 7(a)', 'top:1520px') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'), tS = R[0].ini + 0.02, tO = R[1].ini + 0.06, c1 = M[2] - 0.08, tT = R[2].ini + 0.02; ver(r[0], s, tS + 0.06, M[1] + 0.02); sellazo(r[1], s, tO, c1 - 0.02, -2.5); sellazo(r[2], s, tT + 0.04, null, -2.5); ver(el.querySelector('.nota'), s, tO + 0.4); el.querySelector('.flash').style.opacity = 0.26 * imp(s, tO, 7) + 0.44 * imp(s, tT, 7); } },
  // 5 · Send this
  { html: () => rt('turq g', '<span class="t">SEND THIS</span>', 'top:1360px') + rt('turq p', 'TO WHOEVER\'S <span class="t">MISSING</span>', 'top:1380px') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'), T0 = e.fin - e.ini, tC = Math.min(M[2] + 0.42, T0 - 2.1); ver(r[0], s, M[0] + 0.05, R[1].ini - 0.04); ver(r[1], s, R[1].ini, T0 - 0.55); el.querySelector('.flash').style.opacity = 0.3 * imp(s, tC, 7); } }
];

// ————————————————————————————————————————————————————————————————————————————————————————————————————————————————
// Choreographies (page): Ek(t, s, e, W, X, C); s = seconds of the scene. FAMILIA, BRINDA and the last scene come from the Spanish Reel.
// ————————————————————————————————————————————————————————————————————————————————————————————————————————————————
// 0 · 0.34 s the alarm clock drops and you shoot out of your chair · 1.02 s your hat lands on the empty chair · a giant «$0» comes down on ropes and splits the table on “zero”
const E0 = function (t, s, e, W, X, C) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, TG = 0.34, TS = 0.36, TH = 1.02, YG = 1.245, tZ = R[2].ini + 0.02, tE = M[4] + 0.04, tB = M[1] - 0.06;
  const sh = sacude(s, [[TG, 0.17], [TH, 0.05], [tB + 0.34, 0.05], [tZ, 0.3], [tE, 0.14]]), foc = suave(tramo(s, 0.76, 1.04)) * (1 - 0.55 * suave(tramo(s, tB, tB + 0.3))), rot = s < tZ ? 0 : rebote(tramo(s, tZ, tZ + 0.26));
  camara(W, via(s, [[0, [0.1, 1.8, 4.95], [0.0, 1.42, -0.8]], [TG, [0.03, 1.76, 4.5], [0, 1.44, -0.8], 'r'], [TG + 0.1, [0.03, 1.88, 4.75], [0, 1.5, -0.8], 'g'], [0.76, [0.0, 1.92, 4.5], [0, 1.5, -0.8], 'r'], [1.08, [-0.06, 2.0, 3.5], [0, 1.2, -0.9]], [tB, [-0.14, 1.96, 2.95], [0, 1.17, -0.9], 'r'], [tB + 0.36, [-0.05, 1.5, 5.75], [0, 1.95, -0.2]], [tZ - 0.1, [0.02, 1.52, 5.4], [0, 1.9, -0.2], 'r'], [tZ + 0.08, [0.0, 1.75, 5.0], [0, 1.28, -0.2], 'g'], [D + 0.3, [0.2, 1.72, 4.5], [0, 1.24, -0.2], 'r']]), sh);
  const zas = imp(s, tZ, 4), pos = s > tZ ? 1 : 0; X.luz({ hemi: lerp(0.62, 0.3, foc), sol: lerp(1.0, 0.3, foc), solC: 0xffe9cc, contra: 0.35, fondo: 0x120a10, suelo: 0x2a1712, cal: [lerp(1.5, 0.7, foc) * (1 - 0.5 * pos), 0, 1.3, 0.55, 0xffa552], col: s < tB ? [1.2 * imp(s, TG, 5), 0, 1.6, 0.8, 0xff3b30] : [0.9 * suave(tramo(s, tB, tZ)) + 3.2 * zas, 0, 1.7, 1.6, 0xff3b30], foco: [6.5 * foc * (1 - pos), 0, -1.05, 0xffe6b8] }); X.sombra(3, 0, 0.8, -0.2);
  C.comedor(t, { luces: lerp(1, 0.4, foc), late: 0.05 * imp(s, TG, 6), ilum: lerp(1, 0.34, foc) * (1 - 0.3 * pos), sopla: 0.12 * imp(s, tZ, 3) * Math.sin((s - tZ) * 17) }); C.mesaPuesta(t, { salta: s < TG ? -1 : s < tZ ? s - TG : (s - tZ) * 0.8, rota: rot, llama: 1 - tramo(s, tZ, tZ + 0.06), pavo: s < tZ }); C.uniforme('cena');
  const s1 = tramo(s, TG, TG + 0.08) * (1 - suave(tramo(s, 0.9, 1.14))), s2 = 0.75 * suave(tramo(s, tB + 0.14, tB + 0.34)) + 0.25 * tramo(s, tZ, tZ + 0.06), sus = Math.max(s1, s2), br = 1 - suave(tramo(s, TG, TG + 0.25));
  FAMILIA(t, s, C, { brindis: br, susto: sus, pena: suave(tramo(s, 0.94, 1.16)) * (1 - s2), mirar: s < TG + 0.05 ? [0, 1.55, 0] : s < 0.75 ? [0, 2.6, -0.8] : s > tB + 0.1 ? [0, lerp(3.0, 1.3, tramo(s, tZ - 0.1, tZ)), 0.3] : [0, 1.1, -1.0], mk: s < TG ? 0.6 : s < 0.75 || s > tB + 0.1 ? 0.95 : 0.6, mk2: s < 0.75 || s > tB + 0.1 ? 1 : 0.6 });
  const v = Math.max(0, s - TS), y = 1.2 * v + 21 * v * v; C.silla(0, { x: 0, z: -1.05, rz: 0.07 * imp(s, TS, 5) * Math.sin((s - TS) * 34) + 0.03 * imp(s, TH, 6) * Math.sin((s - TH) * 30), rx: 0.05 * imp(s, TH, 7) * Math.sin((s - TH) * 30), esc: 1.0 });
  if (s < TS) BRINDA(t, W, C); else if (y < 3.4) { const q = tramo(s, TS, TS + 0.1); C.pose(W.H, { x: 0, y, z: -1.0, rot: 0, esc: 1, sentado: 1, piel: C.YOP.piel, inclina: 0.06 - 0.1 * q, bd: mezcla([-2.3, -0.1, -0.2], [-2.7, 0.7, -0.2], q), bi: mezcla([-0.9, 0.3, -1.5], [-2.7, 0.7, -0.2], q), pi: mezcla([-1.5, 1.5], [-0.5, 0.3], q), pd: mezcla([-1.5, 1.5], [-0.9, 1.3], q) }); C.gesto(C.YO.cara, { susto: q }); C.mira(C.YO, [0, 1.5, 1.5], 0.6); }
  C.YO.gor.visible = s < TS + 0.03; C.rayas(s, TS + 0.02, 0.42, 0, -0.9, 0.7, 3.6); X.polvo(s, TS + 0.02, 0, 0.6, -0.95, 0.8);
  if (s > TS + 0.03) { const u = tramo(s, TS + 0.03, TH), a = Math.max(0, s - TH), g = 1 - u, q = s > TH ? Math.exp(-a * 5) * Math.sin(a * 22) : 0; X.pon(C.gorro, { x: lerp(0, 0.15, u) + 0.1 * Math.sin(u * PI * 2), y: s < TH ? 1.62 + 3.84 * u * g + (YG - 1.62) * u * u : YG + 0.06 * Math.exp(-a * 7) * Math.abs(Math.sin(a * 17)), z: lerp(-0.98, -1.25, u), ry: 4 * PI * u, rz: 0.5 * g * Math.sin(u * 14) - 0.24 * u + 0.16 * q, rx: -0.35 * g * Math.sin(u * 9), esc: 1.24 }); }
  X.halo({ x: 0, y: 1.05, z: -1.5, esc: 2.3, op: (0.3 * foc + 0.4 * imp(s, TH, 5)) * (1 - pos), color: 0xffd48a }); C.haz({ x: 0, z: -1.1, op: 0.62 * foc * (1 - pos) });
  { const c = tramo(s, TG - 0.2, TG), q = Math.max(0, s - 0.74); if (s > TG - 0.22 && q < 0.8) C.despertador({ t, x: 0.02 + 2.0 * q, y: C.MY + 0.02 + 3.6 * (1 - c * c) + (s > TG ? 0.12 * Math.exp(-(s - TG) * 6) * Math.abs(Math.sin((s - TG) * 16)) : 0) + 3.0 * q - 9 * q * q, z: 0.42 + 2.2 * q, ry: -0.12 + 1.5 * q, rz: 0.35 * (1 - c) - 5 * q, esc: 1.02, suena: s > TG ? 1 : 0, h: 7, aplasta: 1 - 0.2 * Math.sin(tramo(s, TG, TG + 0.12) * PI) }); }
  X.onda(0, s, TG, 0, C.MY + 0.03, 0.4, 0.75, 0xffd98a); X.halo({ x: 0, y: 1.3, z: 0.1, esc: 3.0, op: 0.36 * imp(s, TG, 7), color: 0xff9a50 });
  // the «$0»: lowered on two ropes, sways, the ropes snap and it lands on the table
  if (s > tB - 0.05) { const b = suave(tramo(s, tB - 0.05, tB + 0.34)), c = tramo(s, tZ - 0.15, tZ), H = 1.22, y0 = C.MY + H / 2 - 0.13, a = Math.max(0, s - tZ); C.cuerda.visible = s < tZ - 0.02; C.cuerda.position.y = 2.6 * tramo(s, tZ - 0.15, tZ - 0.02); X.pon(C.cero, { x: 0, y: s < tZ ? lerp(lerp(5.2, 2.3, b) + 0.03 * Math.sin(s * 9), y0, c * c) : y0 + 0.1 * Math.exp(-a * 9) * Math.abs(Math.sin(a * 20)), z: 0.34, rx: s < tZ ? 0.1 * (1 - c) : -0.05, rz: s < tZ ? 0.07 * Math.sin((s - tB) * 7) * (1 - c) : -0.045 - 0.05 * Math.exp(-a * 7) * Math.sin(a * 26), ry: 0.06 * Math.sin(s * 3), esc: H }); X.halo({ x: 0, y: 1.4, z: -0.2, esc: 4.2, op: 0.75 * imp(s, tZ, 5), color: 0xff4a30 }); }
  if (s > tZ) { const a = s - tZ; X.pon(C.pavo, { x: 0.45 * a + 0.35, y: 0.95 + 4.4 * a - 6.2 * a * a, z: 0.5 + 2.6 * a, rx: 7 * a, rz: -5 * a, esc: 1.12 }); X.polvo(s, tZ, 0, 0.72, 0.4, 1.7); C.astillas(s, tZ, 0, 0.74, 0.55, 1.35); X.onda(1, s, tZ, 0, 0.03, 0.5, 2.6, 0xff8a70); C.rayas(s, tZ, 0.36, 0, 0.3, 1.2, 3.6); }
  X.cae('extra', 'EXTRA', s, tE, { px: 540, py: 1370, d: 2.2, alto: 250, max: 860, rz: -0.03, mat: C.BLA });
};

// 1 · At your post in three jobs, jumping for the gold ×1.5 medal → MYTH: it shatters → the federal rule, highlighted.
const E1 = function (t, s, e, W, X, C) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, tM = R[1].ini + 0.02, c1 = M[1] + 0.02, tL = R[2].ini, tP = R[3].ini + 0.02;
  if (s < c1) {
    const pa = (tM - 0.2) / 3, k = Math.min(2, Math.floor(s / pa)), q = s - k * pa, u = sale(tramo(q, 0, 0.2)), giro = k - (1 - u) * (k ? 1 : 0.5), pe = suave(tramo(s, tM + 0.06, tM + 0.24)), sal = Math.abs(Math.sin(PI * (s + 0.1) / 0.44)) * (1 - pe), sh = sacude(s, [[0.1, 0.05], [pa + 0.1, 0.05], [2 * pa + 0.1, 0.05], [tM, 0.24]]), my = 2.56 + 0.07 * sal, a = s - tM;
    camara(W, via(s, [[0, [0.4, 1.8, 4.9], [0.02, 2.2, 0]], [tM - 0.04, [-0.2, 1.74, 4.4], [0, 2.22, 0], 'r'], [tM + 0.1, [0, 1.8, 4.9], [0, 2.16, 0], 'g'], [c1, [0.12, 1.76, 4.6], [0, 2.1, 0], 'r']]), sh);
    X.luz({ hemi: 0.68 - 0.2 * pe, sol: 1.0 - 0.3 * pe, solC: k === 1 ? 0xf2fbff : 0xffead0, contra: 0.5, fondo: 0x0d0f18, suelo: 0x1c1a22, cal: [1.5, 0.2, 2.2, 1.3, 0xffc070], col: [2.6 * imp(s, tM, 3), 0, 2.2, 1.6, 0xff3b30] }); X.sombra(3.2, 0, 1.0, 0); C.plato({ t, z: -0.75, giro, mostrador: false, rotulo: false }); C.uniforme(['bar', 'hospital', 'tienda'][k]); C.YO.gor.visible = true;
    C.pose(W.H, { x: 0, z: 0.05, rot: 2 * PI * (1 - u) * (k || s > 0.3 ? 1 : 0.5), esc: 1, sentado: 0, y: 0.17 * sal, piel: C.YOP.piel, bd: mezcla([-2.85, 0.2, -0.25], [-0.7, 0.85, -1.1], pe), bi: mezcla([-2.85, 0.2, -0.25], [-0.7, 0.85, -1.1], pe) }); C.gesto(C.YO.cara, { rie: a < 0 ? 0.9 : 0, susto: a > 0 ? 1 - pe : 0, pena: pe }); C.mira(C.YO, a < 0.25 ? [0, 3.0, 1.0] : [0.1, 0.4, 1.6], 0.9);
    X.halo({ x: 0, y: my, z: 0.1, esc: 3.2, op: a < 0 ? 0.42 + 0.1 * Math.sin(s * 9) : 0.8 * imp(s, tM, 5), color: a < 0 ? OROH : 0xff5a40 }); C.medalla({ x: 0, y: my, z: 0.42, ry: a < 0 ? 0.42 * Math.sin(s * 3.1 + 2.6) : 0, rz: a < 0 ? 0.05 * Math.sin(s * 4) : 0, esc: 0.86 * (a < 0 ? sale(tramo(s, -0.1, 0.16)) : 1), grieta: tramo(s, tM - 0.06, tM), rota: a, suelo: 0.02 });
    if (a > 0) { X.polvo(s, tM, 0, my, 0.4, 1.0); X.onda(0, s, tM, 0, my, 0.4, 1.2, 0xff8a70); } X.cae('myth', 'MYTH', s, tM, { px: 540, py: 730, d: 2.1, alto: 360, max: 950, rz: -0.1, mat: X.ROJO3 });
  } else {
    const ab = suave(tramo(s, c1 - 0.02, c1 + 0.28)), sh = sacude(s, [[c1 + 0.04, 0.1], [tP, 0.14]]); X.navidad(t, 0.6); camara(W, via(s, [[c1, [0.1, 1.68, 4.3], [0.25, 1.46, 0]], [tL + 0.16, [0.46, 1.52, 3.15], [0.45, 1.41, 0]], [tP - 0.05, [0.56, 1.48, 2.75], [0.49, 1.36, 0], 'r'], [tP + 0.12, [0.5, 1.5, 3.1], [0.47, 1.34, 0], 'g'], [D + 0.3, [0.4, 1.48, 2.75], [0.48, 1.35, 0], 'r']]), sh); X.luz({ hemi: 0.75, sol: 1.1, solC: 0xfff0dc, contra: 0.9, fondo: 0x120d14, suelo: 0x2a1a14, cal: [1.6, 0.4, 2.2, 1.8, 0xffc07a] }); X.sombra(2.6, 0, 1.2, 0); X.pon(C.biblioteca, {}); C.velo({ px: 540, py: 900, d: 5.4, an: 2300, al: 2000, op: 0.42 });
    C.libroAbierto({ x: 0, y: 1.36 + 0.7 * (1 - rebote(tramo(s, c1 - 0.14, c1 + 0.1))), z: 0, rx: -0.12, ry: -0.06, tipo: 'federal', abre: ab, marca: tramo(s, tL - 0.04, Math.min(tL + 1.1, tP - 0.1)) }); X.halo({ x: 0.2, y: 1.3, z: -0.5, esc: 4, op: 0.4, color: OROH }); X.polvo(s, c1 + 0.04, 0, 0.66, 0.25, 0.8);
  }
};

// 2 · Three gifts: what your holiday pay really comes from. Each one opens on its word: contract, company policy, state law.
const E2 = function (t, s, e, W, X, C) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, T = [1, 2, 3].map(i => R[i].ini + 0.02), XP = [-1.02, 0, 1.02], Z = 0.6, a0 = [0.06, 0.2, 0.34], sh = sacude(s, [...a0.map(a => [a, 0.07]), [R[0].ini + 0.02, 0.12], ...T.map(a => [a, 0.13])]);
  const pl = (i, dx, d) => [[XP[i] + dx, 1.42, Z + d], [XP[i], 1.2, Z]]; camara(W, via(s, [[0, [0.4, 1.7, 7.5], [0, 1.52, Z]], [M[0] - 0.12, [-0.1, 1.62, 7.05], [0, 1.5, Z], 'r'], [T[0] - 0.02, ...pl(0, 0.12, 3.35)], [T[0] + 0.12, ...pl(0, 0.06, 3.7), 'g'], [M[1] - 0.12, ...pl(0, -0.12, 3.35), 'r'], [T[1] - 0.02, ...pl(1, 0.12, 3.35)], [T[1] + 0.12, ...pl(1, 0.06, 3.7), 'g'], [M[2] - 0.12, ...pl(1, -0.12, 3.35), 'r'], [T[2] - 0.02, ...pl(2, 0.12, 3.35)], [T[2] + 0.12, ...pl(2, 0.06, 3.7), 'g'], [D + 0.3, ...pl(2, -0.2, 3.3), 'r']]), sh);
  X.luz({ hemi: 0.68, sol: 1.05, solC: 0xffe9cc, contra: 0.5, fondo: 0x120a10, suelo: 0x2a1712, cal: [1.3 + 1.4 * Math.max(...T.map(a => imp(s, a, 3))), 0, 1.8, 2.0, 0xffb868] }); X.sombra(3.6, 0, 1.0, 0.4); C.comedor(t, { hoja: false });
  XP.forEach((x, i) => { const c = tramo(s, a0[i] - 0.2, a0[i]), b = tramo(s, a0[i], a0[i] + 0.22), v = s - T[i], te = tramo(s, T[i] - 0.3, T[i]) * (v < 0 ? 1 : 0); if (c > 0) C.regalo(i, { x: x + 0.012 * te * Math.sin(s * 70), y: 0.01 + 3.2 * (1 - c * c) + 0.1 * Math.sin(b * PI) * (1 - b), z: Z, ry: 0.06 * (1 - i), rz: 0.04 * te * Math.sin(s * 52), esc: 0.96, txt: ['YOUR|CONTRACT', 'COMPANY|POLICY', 'YOUR|STATE'][i], vuela: v, lado: i ? 1 : -1, aplasta: 1 - 0.2 * Math.sin(tramo(s, a0[i], a0[i] + 0.14) * PI) + (v < 0 ? -0.14 * Math.sin(tramo(s, T[i] - 0.18, T[i]) * PI) : 0.12 * imp(s, T[i], 8)) }); X.polvo(s, a0[i], x, 0.03, Z + 0.1, 0.6);
    if (v > 0) { const r = rebote(tramo(v, 0, 0.32)), y = lerp(0.5, 1.5, r) + 0.02 * Math.sin(s * 3 + i), g = 6.28 * (1 - sale(tramo(v, 0, 0.42))); X.halo({ x, y: 1.45, z: Z - 0.3, esc: 2.5, op: 0.4 + 0.5 * imp(s, T[i], 4), color: [TURQH, OROH, 0x7aa2ff][i] }); X.lluvia(s, T[i], { n: 62, dur: 0.8, de: [x, 0.5, Z - 0.22], abre: [0.3, 0, 0.1], v: [0, 5.6, -0.5], dv: [1.5, 1.0, 0.45], suelo: 0, sem: 31 + i, esc: 0.9 });
      if (i === 0) C.contrato({ x, y, z: Z + 0.24, ry: g + 0.1, rz: 0.03 * Math.sin(s * 3.4), esc: 0.76 * r, marca: tramo(v, 0.3, 0.7) }); if (i === 1) C.libroAbierto({ x: x - 0.36 * r, y, z: Z + 0.24, ry: 0.12 * Math.sin(s * 2), esc: 0.72 * r, tipo: 'manual', abre: 0 }); if (i === 2) X.pon(C.tribunal, { x, y: y - 0.42, z: Z + 0.24, ry: g + 0.12 * Math.sin(s * 2), esc: 0.215 * r }); } });
  { const q = tramo(s, M[0] - 0.16, M[0] + 0.02); if (q < 1) { X.cae('hol', 'HOLIDAY', s, R[0].ini + 0.02, { px: 540, py: 640 - 1100 * q * q, d: 2.4, alto: 230, max: 900, rz: -0.02 }); X.cae('pay', 'PAY', s, R[0].ini + 0.2, { px: 540, py: 880 - 1300 * q * q, d: 2.35, alto: 230, max: 900, rz: -0.02 }); } }
};

// 3 · Before your shift: the handbook lands on the counter → under the magnifying glass → your contract, highlighted → THEY OWE YOU.
const E3 = function (t, s, e, W, X, C) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, tB = M[0] + 0.12, c1 = R[0].ini - 0.12, c2 = M[2] - 0.06, tO = R[1].ini + 0.02, tY = R[1].ini + 0.34;
  C.uniforme('hospital'); C.YO.gor.visible = true;
  if (s < c1) {
    const sh = sacude(s, [[0.12, 0.06], [tB, 0.14]]), w = Math.sin(t * 5), sus = imp(s, tB, 4); camara(W, via(s, [[0, [0.5, 1.75, 4.2], [0.02, 1.66, 0.2]], [tB - 0.04, [0.18, 1.66, 3.95], [0, 1.63, 0.2], 'r'], [tB + 0.1, [0.1, 1.7, 4.15], [0, 1.63, 0.2], 'g'], [c1, [-0.2, 1.6, 3.65], [-0.08, 1.6, 0.3], 'r']]), sh); X.luz({ hemi: 0.8, sol: 1.0, solC: 0xf2fbff, contra: 0.5, fondo: 0x0d0f18, suelo: 0x1c1a22, cal: [0.8, 0.2, 2.0, 1.4, 0xffd0a0] }); X.sombra(2.8, 0, 1.1, 0.2); C.plato({ t, z: -0.75, giro: 1 });
    C.pose(W.H, { x: 0.02, z: 0, rot: 0, esc: 1, sentado: 0, y: 0.08 * Math.sin(tramo(s, tB, tB + 0.22) * PI), piel: C.YOP.piel, bd: s < tB ? [-2.4, 0.5, -0.6 + 0.3 * w] : mezcla([-2.4, 0.5, -0.6], [-1.0, 0.35, -1.3], tramo(s, tB, tB + 0.2)), bi: [-0.9, 0.3, -1.2] }); C.gesto(C.YO.cara, { rie: s < tB ? 0.8 : 0, susto: sus > 0.2 ? sus : 0 }); C.mira(C.YO, s < tB ? [0, 1.55, 3] : [-0.5, 1.2, 1.4], 0.8);
    C.despertador({ t, x: 0.47, y: 1.02, z: 0.72, ry: -0.25, esc: 0.56 * rebote(tramo(s, -0.05, 0.2)), suena: 0, h: 6.75 + 0.1 * s, aplasta: 1 }); { const c = tramo(s, tB - 0.2, tB), a = Math.max(0, s - tB); C.libroAbierto({ x: -0.72, y: 1.04 + 0.46 + 2.8 * (1 - c * c) + 0.05 * Math.exp(-a * 8) * Math.abs(Math.sin(a * 20)), z: 0.74, ry: 0.22, rx: -0.06, rz: 0.03 * Math.exp(-a * 6) * Math.sin(a * 24), esc: 0.62, tipo: 'manual', abre: 0 }); X.polvo(s, tB, -0.44, 1.04, 0.85, 0.7); }
  } else {
    const oro = tramo(s, tO - 0.08, tO + 0.06), u = tramo(s, c2 - 0.02, c2 + 0.2), en = rebote(u), sh = sacude(s, [[c1 + 0.12, 0.05], [c2 + 0.14, 0.1], [tO, 0.2], [tY, 0.16]]); camara(W, via(s, [[c1, [0.3, 1.62, 4.2], [0.2, 1.64, 0.6]], [c1 + 0.3, [0.46, 1.56, 3.5], [0.46, 1.62, 0.6]], [c2 - 0.02, [0.54, 1.54, 3.25], [0.48, 1.58, 0.6], 'r'], [c2 + 0.16, [0.12, 1.56, 3.9], [0, 1.55, 0.6]], [tO - 0.06, [-0.14, 1.54, 3.5], [0, 1.54, 0.6], 'r'], [tO + 0.1, [0, 1.7, 4.6], [0, 1.98, 0], 'g'], [D + 0.3, [0.26, 1.66, 4.15], [0, 1.95, 0], 'r']]), sh);
    X.luz({ hemi: 0.72 - 0.3 * oro, sol: 1.0 - 0.55 * oro, solC: 0xf2fbff, contra: 0.5, fondo: 0x0d0f18, suelo: 0x1c1a22, cal: [1.0 + 1.6 * imp(s, tO, 3), 0.2, 2.0, 1.9, 0xffc880] }); X.sombra(2.8, 0, 1.2, 0.4); C.plato({ t, z: -0.75, giro: 1, mostrador: false, rotulo: false });
    if (s < c2 + 0.16) { C.velo({ px: 540, py: 900, d: 3.6, an: 2900, al: 2900, op: 0.78, color: 0x0a1a38 }); const ab = suave(tramo(s, c1 - 0.04, c1 + 0.24)); C.libroAbierto({ x: -1.6 * u * u, y: 1.52, z: 0.6, rx: -0.05, ry: -0.05, tipo: 'manual', abre: ab }); const k = suave(tramo(s, c1 + 0.16, c1 + 0.72)), j = suave(tramo(s, c1 + 0.86, c1 + 1.14)); if (s > c1 + 0.08) C.lupaEn({ x: lerp(lerp(0.12, 0.74, k), 0.42, j), y: lerp(0.49, -0.02, j) + 0.02 * Math.sin(s * 5), zoom: 1.7, esc: 0.66, dz: 0.2, rz: 0.06 * Math.sin(s * 3) }); }
    if (s > c2 - 0.02) { C.velo({ px: 540, py: 900, d: s < tO ? 3.6 : 4.95, an: 2900, al: 2900, op: s < tO ? 0.78 : 0.5, color: 0x0a1a38 }); const f = suave(tramo(s, tO - 0.08, tO + 0.14)), sal = Math.abs(Math.sin((s - tO) * 7.4)) * oro;
      if (s > tO - 0.1) { C.pose(W.H, { x: 0.05, z: 0, rot: 0.1 * Math.sin(s * 6), esc: 1, sentado: 0, y: 0.2 * sal, piel: C.YOP.piel, bi: [-2.7, 0.45 + 0.12 * Math.sin(s * 14), -0.3], bd: [-1.12, 0.6, -0.6] }); C.gesto(C.YO.cara, { feliz: 1 }); C.mira(C.YO, [0, 1.6, 3], 0.6); }
      const h = s > tO - 0.1 ? C.mano(W.H, -1, 0.42) : { x: 0, y: 1.5, z: 0.62 }; C.contrato({ x: lerp(2.2 * (1 - en), h.x - 0.1, f), y: lerp(1.535, h.y + 0.12, f), z: lerp(0.62, h.z + 0.06, f), ry: -0.7 * (1 - en) + 0.06 * Math.sin(s * 2.4) + 0.2 * f, rz: 0.02 * Math.sin(s * 3) - 0.12 * (1 - en) + 0.12 * f, esc: lerp(0.98, 0.5, f), marca: tramo(s, c2 + 0.3, c2 + 0.95) }); }
    X.cae('ty', 'THEY OWE', s, tO, { px: 540, py: 610, d: 2.2, alto: 210, max: 960, rz: -0.03 }); X.cae('yo', 'YOU', s, tY, { px: 540, py: 850, d: 2.15, alto: 270, max: 900, rz: -0.03 }); X.lluvia(s, tO - 0.02, { n: 160, dur: 1.3, de: [0, 4.4, -0.35], abre: [1.5, 0.8, 0.45], v: [0, -2.2, 0], dv: [0.4, 0.8, 0.4], suelo: 0, sem: 13 });
  }
};

// 4 · The hours of the week: 32 + 8 on Christmas = 40; past 40 the gold zone lights up → and this time you catch the medal.
const E4 = function (t, s, e, W, X, C) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, tS = R[0].ini + 0.02, tO = R[1].ini + 0.06, c1 = M[2] - 0.08, tT = R[2].ini + 0.02;
  if (s < c1) {
    const n = 32 * sale(tramo(s, 0.02, 0.6)) + 8 * sale(tramo(s, tS, tS + 0.3)) + 4 * suave(tramo(s, tO - 0.12, tO + 0.3)), h = 32 * sale(tramo(s, 0.02, 0.6)) + 8 * rebote(tramo(s, tS, tS + 0.34)) + 4 * suave(tramo(s, tO - 0.12, tO + 0.3)) + (s > tO ? 0.25 * Math.sin(s * 40) * imp(s, tO, 3) : 0), luz = suave(tramo(s, tO - 0.04, tO + 0.16)), sh = sacude(s, [[0.1, 0.05], [tS, 0.16], [tO, 0.2]]), Q = X.enPantalla;
    camara(W, via(s, [[0, [0.4, 1.7, 4.6], [0, 1.5, 0]], [tS - 0.05, [0.1, 1.62, 4.1], [0, 1.5, 0], 'r'], [tS + 0.1, [0.05, 1.62, 4.4], [0, 1.5, 0], 'g'], [tO - 0.05, [-0.2, 1.6, 4.0], [0, 1.52, 0], 'r'], [tO + 0.1, [0, 1.62, 4.3], [0, 1.52, 0], 'g'], [c1, [0.2, 1.6, 3.8], [0.06, 1.54, 0], 'r']]), sh);
    X.luz({ hemi: 0.66, sol: 0.95, solC: 0xffe9cc, contra: 0.6, fondo: 0x120a10, suelo: 0x2a1712, cal: [1.0 + 1.4 * luz, 0.4, 2.0, 1.8, 0xffb040], col: [1.6 * imp(s, tS, 3), 0, 1.5, 2, 0x2dd4bf] }); X.sombra(2.8, 0, 1.2, 0); C.comedor(t, { hoja: false }); C.velo({ px: 540, py: 900, d: 5.2, an: 2600, al: 2400, op: 0.62, color: 0x0a1a38 });
    const e0 = rebote(tramo(s, -0.1, 0.2)); C.medidor({ x: 0, y: 1.6, z: 0, ry: 0.1 * Math.sin(s * 1.8 + 0.6), rz: 0.05 * imp(s, tS, 6) * Math.sin((s - tS) * 40) + 0.04 * imp(s, tO, 5) * Math.sin((s - tO) * 46), esc: 0.86 * e0 * (1 + 0.05 * imp(s, tO, 6)), h, n, luz: luz * (0.8 + 0.2 * Math.sin(s * 14)) }); X.halo({ x: 0, y: 1.56, z: -0.4, esc: 3.6, op: 0.3 + 0.5 * luz, color: s > tO - 0.04 ? OROH : TURQH });
    // the December 25 page drops in and the needle takes its 8 hours
    { const c = tramo(s, tS - 0.42, tS), q = tramo(s, tS + 0.02, tS + 0.26); if (c > 0 && q < 1) C.hoja(1, { x: lerp(0.9, 0.05, c), y: lerp(3.6, 1.62, c * c), z: 0.62 - 0.3 * q, ry: 0.5 * (1 - c), rz: 0.5 * (1 - c) + 1.4 * q, esc: 0.92 * (1 - q * q) }); X.polvo(s, tS, 0, 1.6, 0.4, 0.9); } X.onda(0, s, tS, 0, 1.56, 0.4, 1.4, 0x5eead4); C.confeti(s, tS, { x: 0, y: 1.6, z: 0.5, k: 0.9, dur: 1.4 }); if (s > tO) X.lluvia(s, tO, { n: 46, dur: 0.9, de: [0.62, 1.75, 0.2], abre: [0.1, 0.15, 0.08], v: [1.0, 3.4, 0.35], dv: [0.7, 1.0, 0.3], suelo: 0, sem: 5, esc: 0.85 });
  } else {
    const c = tramo(s, c1 - 0.12, tT), a = Math.max(0, s - tT), fe = suave(tramo(s, tT, tT + 0.16)), sal = Math.abs(Math.sin(a * 6.4)) * tramo(s, tT + 0.12, tT + 0.4), ba = -0.12 * Math.sin(tramo(s, tT, tT + 0.2) * PI), sh = sacude(s, [[c1 + 0.08, 0.05], [tT, 0.22]]), my = 2.42 + 0.15 * sal + ba + 1.5 * (1 - c * c * c);
    camara(W, via(s, [[c1, [-0.4, 1.8, 5.0], [0, 2.2, 0]], [tT - 0.04, [-0.1, 1.74, 4.5], [0, 2.18, 0], 'r'], [tT + 0.1, [0, 1.8, 4.95], [0, 2.1, 0], 'g'], [D + 0.3, [0.32, 1.74, 4.4], [0, 2.08, 0], 'r']]), sh); X.luz({ hemi: 0.7, sol: 1.05, solC: 0xffead0, contra: 0.5, fondo: 0x0d0f18, suelo: 0x2a1a14, cal: [1.6 + 2.0 * imp(s, tT, 2.5), 0.2, 2.2, 1.4, 0xffb850] }); X.sombra(3.2, 0, 1.0, 0); C.plato({ t, z: -0.75, giro: 2, mostrador: false, rotulo: false }); C.uniforme('tienda'); C.YO.gor.visible = true;
    C.pose(W.H, { x: 0, z: 0.05, rot: 0.1 * Math.sin(s * 5) * fe, esc: 1, sentado: 0, y: 0.15 * sal + ba, piel: C.YOP.piel, bd: [-2.75, 0.3, -0.32], bi: [-2.75, 0.3, -0.32] }); C.gesto(C.YO.cara, { feliz: fe, rie: 0.9 }); C.mira(C.YO, fe < 0.5 ? [0, 3.0, 1.0] : [0, 1.7, 3], 0.8);
    C.medalla({ x: 0, y: my, z: 0.36, ry: 6.28 * (1 - sale(tramo(s, tT - 0.4, tT + 0.1))) + 0.2 * Math.sin(s * 3), rz: 0.05 * Math.sin(s * 5), esc: 0.9 * (1 + 0.12 * imp(s, tT, 7)) }); X.halo({ x: 0, y: my, z: 0.05, esc: 3.6, op: 0.45 + 0.5 * imp(s, tT, 4), color: OROH }); C.haz({ x: 0, z: 0.1, op: 0.5 * fe }); C.confeti(s, tT, { x: 0, y: 2.0, z: 0.5, k: 1.3 }); X.lluvia(s, tT - 0.02, { n: 190, dur: 1.2, de: [0, 4.6, 0.5], abre: [1.4, 0.8, 0.8], v: [0, -2.4, 0], dv: [0.4, 0.8, 0.4], suelo: 0, sem: 23 });
  }
};

const E5 = function (t, s, e, W, X, C) { const g = e.seg[0]; E6(t, s, Object.assign({}, e, { seg: [Object.assign({}, g, { res: [g.res[1]] })] }), W, X, C); };
const TRES = function (t, k, s, e, W) { const X = W.X, C = W.C; X.apagar(); C.uniforme('cena'); C.YO.gor.visible = true; [E0, E1, E2, E3, E4, E5][k](t, s, e, W, X, C); X.cierra(); };

// ——— sound effects (same marks as the animation) ———
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, f: e.fin, D: e.fin - e.ini - 0.3, M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res) })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { const { M, R } = a[0], tZ = R[2].ini + 0.02, tB = M[1] - 0.06; pon(0, 0.01, 'cena-copas', 0.4); pon(0, 0.34, 'cena-platos', 0.78); pon(0, 0.36, 'cena-timbre', 0.36); pon(0, 0.38, 'cena-resorte', 0.5); pon(0, 0.56, 'dec-golpe', 0.3); pon(0, 0.82, 'dec-apagon', 0.3); pon(0, 1.02, 'cena-gorro', 0.7); pon(0, R[1].ini + 0.02, 'dec-golpe', 0.34); pon(0, tB, 'paq-cadena', 0.3, tZ - 0.12); pon(0, tZ - 0.16, 'dec-aire', 0.36); pon(0, tZ, 'cena-madera', 0.9); pon(0, tZ + 0.01, 'dec-golpe', 0.7); pon(0, tZ + 0.02, 'cena-platos', 0.6); pon(0, M[4] + 0.04, 'dec-golpe', 0.6); }
  { const { M, R } = a[1], tM = R[1].ini + 0.02, pa = (tM - 0.2) / 3; [0, 1, 2].forEach(k => { pon(1, k * pa + 0.02, 'dec-aire', 0.3); pon(1, k * pa + 0.12, 'pop', 0.28); }); pon(1, R[0].ini, 'dec-brillo', 0.3); pon(1, tM, 'cena-medalla', 0.85); pon(1, tM + 0.01, 'dec-golpe', 0.68); pon(1, M[1] + 0.06, 'paq-caja', 0.46); pon(1, M[1] + 0.12, 'paq-papel', 0.4); pon(1, R[2].ini, 'paq-lapiz', 0.26, R[3].ini - 0.08); pon(1, R[3].ini + 0.02, 'dec-golpe', 0.54); }
  { const { M, R } = a[2]; [0.06, 0.2, 0.34].forEach(q => pon(2, q, 'paq-caja', 0.5)); pon(2, R[0].ini + 0.02, 'dec-golpe', 0.52); pon(2, R[0].ini + 0.2, 'dec-golpe', 0.5); [1, 2, 3].forEach(i => { pon(2, M[i - 1] - 0.14, 'dec-aire', 0.32); pon(2, R[i].ini + 0.02, 'cena-regalo', 0.5); pon(2, R[i].ini + 0.05, 'dec-monedas', 0.4); }); }
  { const { M, R } = a[3], tB = M[0] + 0.12, c1 = R[0].ini - 0.12, c2 = M[2] - 0.06; pon(3, 0.04, 'dec-aire', 0.26); pon(3, 0.3, 'tic', 0.3); pon(3, tB, 'paq-caja', 0.7); pon(3, tB + 0.01, 'dec-golpe', 0.36); pon(3, c1 + 0.02, 'paq-papel', 0.46); pon(3, c1 + 0.2, 'dec-brillo', 0.22); pon(3, c2, 'dec-aire', 0.36); pon(3, c2 + 0.14, 'dec-clac', 0.42); pon(3, c2 + 0.3, 'paq-lapiz', 0.26, c2 + 0.95); pon(3, R[1].ini + 0.02, 'dec-golpe', 0.68); pon(3, R[1].ini + 0.04, 'dec-monedas-muchas', 0.42); pon(3, R[1].ini + 0.34, 'dec-golpe', 0.62); }
  { const { M, R } = a[4], tS = R[0].ini + 0.02, tO = R[1].ini + 0.06, c1 = M[2] - 0.08, tT = R[2].ini + 0.02; pon(4, 0.02, 'dec-sube', 0.3, 0.62); pon(4, tS - 0.36, 'dec-aire', 0.3); pon(4, tS, 'dec-golpe', 0.56); pon(4, tS + 0.06, 'dec-clac', 0.4); pon(4, tO, 'ding', 0.32); pon(4, tO + 0.01, 'dec-golpe', 0.56); pon(4, tO + 0.02, 'dec-monedas', 0.36); pon(4, c1, 'dec-aire', 0.32); pon(4, tT, 'dec-golpe', 0.66); pon(4, tT + 0.01, 'dec-brillo', 0.36); pon(4, tT + 0.03, 'dec-monedas-muchas', 0.44); }
  { const { M, R } = a[5], T0 = a[5].f - a[5].i, tP = R[1].ini + 0.3, tC = Math.min(M[2] + 0.42, T0 - 2.1); pon(5, 0.05, 'dec-aire', 0.34); pon(5, tP, 'dec-brillo', 0.3); pon(5, tC - 0.22, 'dec-aire', 0.34); pon(5, tC, 'cena-platos', 0.5); pon(5, tC + 0.3, 'cena-gorro', 0.55); pon(5, tC + 0.32, 'cena-regalo', 0.26); pon(5, tC + 1.0, 'pop', 0.3); pon(5, T0 - 0.42, 'cena-copas', 0.42); }
  return g;
};

const pildoras = {
  'en-working-christmas': pildora3d({
    slug: 'en-working-christmas', cuenta: 'en',
    voz: { ...VOZ_ELEVEN, en: { ...VOZ_ELEVEN.en, tempo: 0.92, pausaMax: 0.5 } },
    T: { en: { titulo: 'Working on Christmas? Your boss may owe you zero extra. Check these 4 places', guion: GUION } },
    fijo: () => '<div class="hud i fmt">YOUR RIGHTS</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: ES.CSS, scriptExtra: SCRIPT_P + '\n' + SCRIPT_C + '\n' + [['FAMILIA', ES.FAMILIA], ['BRINDA', ES.BRINDA], ['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5], ['E6', ES.E6]].map(([n, f]) => `const ${n} = ${f.toString()};`).join('\n'),
    escenas: ESCENAS, tres: TRES, golpes, sub: { max: 4, largo: 20, sinSuelta: true }, cola: 2.6, pausas: { 1: { dur: 0.6 }, 2: { dur: 0.55 }, 3: { dur: 0.6 }, 4: { dur: 0.55 }, 5: { dur: 0.6 } }, corte2d: 'seco',
    texto: { en: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
