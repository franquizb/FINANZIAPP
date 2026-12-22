// Extended Reel for @finanziapp (English, US, dollars): the gift ticket that had already won $10 million, the coworkers who sued,
// and the IRS. It is the US version of our viral es-decimo-compartido: sharing a lottery ticket without settling it first, in the
// week when half the country gets scratch-offs in a stocking. Script, sources and checks: guiones/2026-12-en-lottery-ticket-tip.md
//
// SOURCES (all opened on Dec 22, 2026). People and the restaurant are never named, on screen or in the post.
// - Alabama Supreme Court, 770 So. 2d 63 (Ala. 2000), decided Feb 18, 2000: https://static.case.law/so2d/770/html/0063-01.html
//   Four coworkers said they had all «orally contracted» to share. Trial court: an oral contract, 20% each. Supreme Court: «sufficient
//   evidence to support a finding that the parties did orally agree», but the deal was «founded ... on a gambling consideration» and
//   «therefore, void» (Ala. Code § 8-1-150). Two justices dissented.
// - Alabama Supreme Court, 844 So. 2d 1207 (Ala. 2002), n. 1: each of the two winners «was awarded $10 million»; it sums up the first
//   ruling in one line («sufficient evidence ... orally agreed ... However ... void and unenforceable»).
//   https://static.case.law/so2d/844/html/1207-01.html
// - U.S. Tax Court, T.C. Memo. 2012-60 (docket 20029-08, filed Mar 6, 2012), dawson.ustaxcourt.gov: the ticket was «a gift, not a tip»;
//   drawn Sat Mar 6, 1999, handed over Sun Mar 7, «unbeknownst» to the customer already a winner; $10,015,000 over 30 years; 51% of the
//   corporation that claimed it went to her family (17% + 17% + 17%), set up after the drawing; no enforceable earlier deal → a gift,
//   made Mar 12, 1999. IRS notice: $771,570. Final decision (Aug 15, 2012): «a deficiency in gift tax due ... of $158,833.00».
//   n. 13 (quoting T.C. Memo. 1997-4): if they «agree prior to the drawing to share any winnings, each person is taxable only upon his
//   agreed share», provided the holder does split it that way, «even though the agreement be void and unenforceable».
// - IRS Form 5754 (Rev. Nov 2024) and Instructions for Forms W-2G and 5754 (01/2026): one form lists everyone who shares the ticket and
//   the payer issues each one a W-2G. https://www.irs.gov/pub/irs-pdf/f5754.pdf · https://www.irs.gov/instructions/iw2g
// - IRS Instructions for Form 709 (2026): more than $19,000 to one person in 2026 → file Form 709, «whether or not any tax is ultimately
//   due»; basic exclusion $15,000,000. https://www.irs.gov/instructions/i709 · 2027: $20,000 (IRS gift tax FAQ, updated Dec 2026).
// - NCPG, «Gift Responsibly» 2026: lottery tickets are not for kids. https://www.ncpgambling.org/responsible-gambling/gift-responsibly-campaign/
const { pildora3d } = require('./tres');
const { VOZ_ELEVEN } = require('./_comun');
const { cuadra } = require('../reels/_comun');
const { limpiar } = require('../voz.cjs');

// ——— checks: every figure said or shown ———
const PREMIO = 10000000, PARTES = 5, DEMANDANTES = 4, FAMILIA = [17, 17, 17], ELLA = 49, IMPUESTO = 158833, RECLAMADO = 771570, LIMITE_26 = 19000, LIMITE_27 = 20000, FAJO = 1000;
cuadra('coworkers + her = 5 shares of 20%', (DEMANDANTES + 1) * 20, 100);
cuadra('the four coworkers claimed 80%', DEMANDANTES * 20, 80);
cuadra('family 51%', FAMILIA.reduce((a, b) => a + b, 0), 51);
cuadra('her 49% + family 51%', ELLA + 51, 100);
cuadra('value of 51% of the ticket for the IRS', Math.round(0.51 * 4730172), 2412388);
cuadra('discounted gift value (Tax Court)', Math.round((0.51 * 0.8 * 4730172 * 0.33 + 0.51 * 0.2 * 4730172) * 100) / 100, 1119347.9);
cuadra('«over $158,000»', IMPUESTO > 158000 && IMPUESTO < 159000, true);
cuadra('19 bundles of $1,000 = the 2026 limit', 19 * FAJO, LIMITE_26);
cuadra('the 20th bundle goes over it', 20 * FAJO > LIMITE_26, true);
cuadra('example sheet: 4 × 25%', 4 * 25, 100);

const TEXTO = `This gift ticket had already won $10 million. Then came the lawsuit, and the IRS.

In 1999 a customer gave an Alabama waitress a lottery ticket. It had been drawn the night before, and neither of them knew it was a $10 million winner (paid over 30 years).

What the court records say:
• Four coworkers sued, saying everyone had agreed to share. They won at trial: 20% each. In 2000 Alabama's top court reversed: enough evidence of a deal, but void as a gambling contract. Courts in other states have upheld some deals on tickets bought together, so it depends on yours.
• She gave her family 51% after the drawing, with nothing in writing and no set shares before it. The U.S. Tax Court called it a gift. The IRS wanted $771,570 in gift tax. Final number: $158,833.

Splitting a ticket with family, friends or the office?
1. Before the drawing (or the scratch), write down who's in and each share. Everyone signs and dates it, with a photo of the ticket.
2. If it wins, split it exactly that way. For a reportable win, IRS Form 5754 lists everyone, so each of you gets your own W-2G and pays tax on your part.
3. Sharing it later can be a gift. In 2026, over $19,000 to anyone but your spouse ($20,000 in 2027) means filing Form 709. Usually that's a form, not a tax bill: the lifetime exclusion is $15 million.

Who would you split a winner with? Send them this before Christmas morning.

Educational only, not financial advice. Lottery tickets are for adults.

Sources: Alabama Supreme Court, 770 So. 2d 63 (2000) and 844 So. 2d 1207 (2002) · U.S. Tax Court, T.C. Memo. 2012-60 and decision of Aug 15, 2012 · IRS Forms 5754 and 709, instructions 2026. Checked Dec 22, 2026.

#lottery #scratchoffs #taxes #personalfinance #moneytips`;
cuadra('post: ≤ 1,900 characters', [...TEXTO].length <= 1900, true);
cuadra('post: 5 hashtags', (TEXTO.match(/#\w+/g) || []).length, 5);

const GUION = [
  [0, 'An §{pop}Alabama §{caja}waitress got a *lottery ticket* as a *gift*. §{ding}It had already won {{*$10 million*|ten million dollars}}.'],                      // HOOK
  [1, 'Four coworkers *sued*: §{pop}they said everyone had *agreed to share*.'],                                                                               // STORY
  [2, 'Alabama\'s top court *accepted that*, §but ruled the deal §{pop}*void*: §{tic}*gambling*.'],                                                            // TWIST
  [3, 'Then came the §{pop}*IRS*. §She\'d shared it with her family *after the drawing*. §{caja}That\'s a *gift*: over {{*$158,000*|a hundred fifty-eight thousand dollars}} in tax.'],
  [4, '*Splitting a ticket*? §Write down the shares *before the drawing*, §{ding}so everyone\'s taxed on *their own part*. §{tic}Share *after*? §Over {{*$19,000*|nineteen thousand dollars}} each means a *gift tax form*.'],   // WHAT TO DO
  [5, 'Ticket in your *stocking* this week? §Send this to whoever you\'d *split it with*. §{tic}*Whose money is it?* §{pop}Decide *before you scratch*.']            // ACTION + CLOSE
];
const PALABRAS = GUION.map(([, f]) => limpiar(f)).join(' ').split(/\s+/).length;
cuadra('script: 90–120 spoken words', PALABRAS >= 90 && PALABRAS <= 120, true);

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .14em; }
  .vin { background: radial-gradient(130% 80% at 50% 48%, transparent 54%, rgba(3,5,12,.6) 100%),
      linear-gradient(rgba(7,11,22,.92) 0%, rgba(7,11,22,.74) 13%, rgba(7,11,22,.6) 22.5%, rgba(7,11,22,.16) 26.5%, transparent 30%, transparent 78%, rgba(7,11,22,.78) 100%); }
  .rt { position: absolute; left: 50%; top: 1296px; padding: 11px 30px 16px; border-radius: 20px; background: rgba(9,14,27,.92); border: 3px solid #e2e8f0;
    color: #fff; font-size: 64px; line-height: 1.1; font-weight: 900; letter-spacing: -.015em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums;
    box-shadow: 0 10px 40px rgba(0,0,0,.5); text-align: center; }
  .rt.g { font-size: 78px; } .rt.p { font-size: 54px; } .rt.p2 { font-size: 48px; }
  .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #f87171; } .rt.turq { border-color: #5eead4; }
  .rt .a { color: #f5b94a; } .rt .r { color: #f87171; } .rt .t { color: #5eead4; }
  .nota { position: absolute; left: 66px; top: 1448px; max-width: 850px; font: 600 23px/1.3 ${MONO}; color: #b6c2d4; background: rgba(7,11,22,.84);
    border-radius: 10px; padding: 5px 13px; opacity: 0; }
  .cal { position: absolute; top: 482px; width: 190px; text-align: center; background: #f8fafc; border-radius: 18px; overflow: hidden; opacity: 0; box-shadow: 0 10px 34px rgba(0,0,0,.55); }
  .cal small { display: block; background: #475569; color: #fff; font: 800 27px/1.6 ${MONO}; letter-spacing: .1em; }
  .cal b { display: block; color: #0f172a; font-size: 88px; line-height: 1.02; font-weight: 900; }
  .cal i { display: block; color: #334155; font: 900 28px/1.2 ${MONO}; font-style: normal; letter-spacing: .06em; padding-bottom: 11px; }
  .cal.roja small { background: #ef4444; } .cal.roja i { color: #dc2626; }
  .cal.turq small { background: #14b8a6; } .cal.turq i { color: #0f766e; }
`;

// ——— helpers that run in the page (serialised with toString) ———
function suave(x) { return x * x * (3 - 2 * x); }
function mezcla(P, Q, u) { return P.map((v, j) => v + (Q[j] - v) * u); }
function ver(n, s, a, b) { if (!n) return; let p = a < -0.5 ? 1 : rebote(tramo(s, a - 0.1, a + 0.22)); if (b != null) p *= 1 - tramo(s, b - 0.1, b); aparece3(n, p); }
function plano(s, P) { let j = 0; while (j + 1 < P.length && s >= P[j + 1][0]) j++; return P[j][1](s - P[j][0]); }
function dol(A, B, dur, u) { return A.map((v, j) => v + (B[j] - v) * Math.min(1.2, u / dur)); }
function golpe(s, a, k) { return s >= a ? Math.exp(-(s - a) * (k || 6)) : 0; }
function onda(s, a, d) { return s > a && s < a + d ? Math.sin(Math.PI * tramo(s, a, a + d)) : 0; }
// Arms holding something in front. qa: 0 = as andar() left them, 1 = the pose; qp: 0 = raised overhead, 1 = at the chest.
function brazos(a, qa, qp) {
  const ax = -2.75 * (1 - qp) - 0.95 * qp, az = -0.1 * (1 - qp) - 0.2 * qp, cx = -0.15 * (1 - qp) - 1.15 * qp;
  [[a.izq, -1], [a.der, 1]].forEach(([b, sg]) => { b.hombro.rotation.x = lerp(b.hombro.rotation.x, ax, qa); b.hombro.rotation.z = lerp(b.hombro.rotation.z, sg * az, qa); b.codo.rotation.x = lerp(b.codo.rotation.x, cx, qa); });
}
function manos(hx, hz, g, qp, esc) { const ly = (2.2 * (1 - qp) + 1.5 * qp) * (esc || 1), lz = (0.3 * (1 - qp) + 0.62 * qp) * (esc || 1); return [hx + Math.sin(g) * lz, ly, hz + Math.cos(g) * lz]; }

// ——— the 3D world of this video: an American diner (counter, chrome, checkered floor, neon sign, mug, pie), a generic lottery ticket
// with a gift bow that tears into five strips, gold coins, a gavel, dice, the IRS envelope and its bill, a pie cut 49/17/17/17, a signed
// sheet, tax slips, bundles of $1,000, Form 709, and a Christmas mantel with a stocking, a scratch-off and a coin. No real brands, games
// or logos. Everything is switched off at the start of each frame (X.apagar()).
function mundo() {
  const W = W3, T = W.T, S = W.S, PI = Math.PI, objs = [], sueltos = [];
  const grupo = () => { const g = new T.Group(); g.visible = false; S.add(g); objs.push(g); return g; };
  const lienzo = (w, h, pintar) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); if (pintar) pintar(x, w, h);
    const tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding; tx.anisotropy = 4; return { c, x, tx, clave: null }; };
  const azar = (s) => () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  const ajusta = (x, txt, max, fs, peso, fam) => { const f = (n) => (peso || '900') + ' ' + n + 'px ' + (fam || 'Inter, sans-serif'); x.font = f(fs); const w = x.measureText(txt).width; if (w > max) { fs = Math.floor(fs * max / w); x.font = f(fs); } return fs; };
  const pieza = (g, geo, m, x, y, z, rx, ry, rz) => { const o = new T.Mesh(geo, m); o.position.set(x || 0, y || 0, z || 0); o.rotation.set(rx || 0, ry || 0, rz || 0); o.castShadow = true; o.receiveShadow = true; g.add(o); return o; };
  const pon = (g, o, esc) => { g.visible = true; g.position.set(o.x || 0, o.y || 0, o.z || 0); g.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); g.scale.setScalar(Math.max(0.001, (o.esc == null ? 1 : o.esc) * (esc || 1))); return g; };

  // Reflections: a soft photo studio drawn on an equirectangular canvas (chrome, glaze, gold, varnish).
  const envTx = lienzo(512, 256, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); [[0, '#4a5b7a'], [0.44, '#1b2740'], [0.5, '#53658a'], [0.56, '#0d1424'], [1, '#05080f']].forEach(([p, c]) => g.addColorStop(p, c)); x.fillStyle = g; x.fillRect(0, 0, w, h);
    [[36, 22, 104, 46, '#ffffff'], [232, 14, 138, 44, '#ffffff'], [402, 38, 42, 74, '#ffd9a0'], [172, 56, 30, 66, '#a7f3e4'], [472, 26, 30, 84, '#ffffff']].forEach(([a, b, c, d, col]) => { x.fillStyle = col; x.fillRect(a, b, c, d); });
  }).tx; envTx.mapping = T.EquirectangularReflectionMapping;
  const mat = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6, metalness: 0.04 }, o || {}));
  const pulido = (c, o) => mat(c, Object.assign({ envMap: envTx, envMapIntensity: 0.7, roughness: 0.25 }, o || {}));
  const mCromo = pulido(0xdfe6ee, { metalness: 1, roughness: 0.15, envMapIntensity: 1.3 });
  const mOro = pulido(0xffc53a, { metalness: 0.7, roughness: 0.26, envMapIntensity: 1.5, emissive: 0xc47a00, emissiveIntensity: 0.6 });
  const mLoza = pulido(0xf6f8fb, { roughness: 0.16, envMapIntensity: 0.5 });
  const plana = (tx, o) => new T.MeshBasicMaterial(Object.assign({ map: tx, toneMapped: false }, o || {}));
  const suma = (tx, o) => new T.MeshBasicMaterial(Object.assign({ map: tx, transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false }, o || {}));

  // ——— lights: the global ones dim (apagon), three coloured point lights and a spotlight; tight shadows for close-ups ———
  const LUCES = S.children.filter(o => o.isHemisphereLight || o.isDirectionalLight).map(l => [l, l.intensity]);
  const REJ = S.children.find(o => o.type === 'GridHelper'), sol = LUCES.map(l => l[0]).find(l => l.castShadow), SOL0 = sol.position.clone(); S.add(sol.target);
  const focos = [0, 1, 2].map(() => { const l = new T.PointLight(0xffffff, 0, 8, 1.5); S.add(l); return l; });
  const spot = new T.SpotLight(0xffe2b8, 0, 26, 0.36, 0.65, 1.1); S.add(spot); S.add(spot.target);
  function apagon(f) { LUCES.forEach(([l, i0]) => { l.intensity = i0 * f; }); }
  function luz(i, x, y, z, color, int, dist) { const l = focos[i]; l.position.set(x, y, z); l.color.set(color); l.intensity = int; l.distance = dist || 8; }
  function foco(x, y, z, int, color) { spot.position.set(x, y + 9, z + 2.5); spot.target.position.set(x, y, z); spot.target.updateMatrixWorld(); spot.intensity = int; spot.color.set(color || 0xffe2b8); }
  function sombra(r, x, y, z) { const c = sol.shadow.camera; if (c.right !== r) { Object.assign(c, { left: -r, right: r, top: r, bottom: -r }); c.updateProjectionMatrix(); }
    sol.position.set(SOL0.x + x, SOL0.y + y, SOL0.z + z); sol.target.position.set(x, y, z); sol.target.updateMatrixWorld(); }

  // ——— glows: halos, sun rays, shock ring ———
  const haloTx = lienzo(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }).tx;
  const halos = Array.from({ length: 10 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: haloTx, blending: T.AdditiveBlending, depthWrite: false, transparent: true })); s.visible = false; S.add(s); sueltos.push(s); return s; });
  let nh = 0;
  function halo(o) { if (nh >= halos.length || !(o.op > 0.01)) return; const s = halos[nh++]; s.visible = true; s.position.set(o.x, o.y, o.z); s.scale.setScalar(o.esc || 1); s.material.opacity = Math.min(1, o.op); s.material.color.set(o.color || 0xffd98a); }
  const rayTx = lienzo(512, 512, (x, w) => { x.translate(w / 2, w / 2); for (let i = 0; i < 18; i++) { x.rotate(2 * PI / 18); const g = x.createLinearGradient(0, 0, 0, -w / 2); g.addColorStop(0, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.lineTo(-w * 0.05, -w / 2); x.lineTo(w * 0.05, -w / 2); x.fill(); } }).tx;
  const rayM = new T.Mesh(new T.PlaneGeometry(1, 1), suma(rayTx)); rayM.visible = false; S.add(rayM); sueltos.push(rayM);
  function rayos(o) { if (!(o.op > 0.01)) return; rayM.visible = true; rayM.position.set(o.x, o.y, o.z); rayM.quaternion.copy(W.cam.quaternion); rayM.rotateZ(o.giro || 0); rayM.scale.setScalar(o.esc); rayM.material.opacity = Math.min(1, o.op); rayM.material.color.set(o.color || 0xffc64d); }
  const anM = new T.Mesh(new T.RingGeometry(0.465, 0.5, 72), suma(null, { side: T.DoubleSide })); anM.visible = false; S.add(anM); sueltos.push(anM);
  function anillo(o) { if (!(o.op > 0.01)) return; anM.visible = true; anM.position.set(o.x, o.y, o.z); anM.rotation.set(o.rx == null ? -PI / 2 : o.rx, 0, 0); anM.scale.setScalar(o.esc); anM.material.opacity = Math.min(1, o.op); anM.material.color.set(o.color || 0xffd98a); }

  // ——— the diner: counter (top at y = 1, front at z = 0.36), checkered floor, wall with a checkered band, stools ———
  const dinG = grupo(), pisoG = grupo();
  const frenteTx = lienzo(2048, 384, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#149184'); g.addColorStop(1, '#0a4a48'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) { x.fillStyle = 'rgba(255,255,255,.16)'; x.fillRect(i * 52, 0, 7, h); x.fillStyle = 'rgba(0,0,0,.24)'; x.fillRect(i * 52 + 7, 0, 9, h); }
    [30, 60, 300, 330].forEach(y => { x.fillStyle = '#e6edf4'; x.fillRect(0, y, w, 12); x.fillStyle = 'rgba(0,0,0,.3)'; x.fillRect(0, y + 12, w, 4); }); }).tx;
  const mFr = pulido(0xffffff, { map: frenteTx, roughness: 0.35, envMapIntensity: 0.35 }), mTeal = mat(0x0c5a55);
  pieza(dinG, new T.BoxGeometry(5.2, 0.93, 0.7), [mTeal, mTeal, mTeal, mTeal, mFr, mTeal], 0, 0.465, 0);
  const tapaTx = lienzo(2048, 340, (x, w, h) => { x.fillStyle = '#0d5c5a'; x.fillRect(0, 0, w, h); const r = azar(12); for (let k = 0; k < 2600; k++) { x.fillStyle = ['rgba(255,255,255,.34)', 'rgba(94,234,212,.4)', 'rgba(3,30,34,.5)', 'rgba(255,196,120,.3)'][k % 4]; x.beginPath(); x.arc(r() * w, r() * h, 0.8 + 1.8 * r(), 0, 2 * PI); x.fill(); } }).tx;
  pieza(dinG, new T.BoxGeometry(5.3, 0.05, 0.86), pulido(0xffffff, { map: tapaTx, roughness: 0.2, envMapIntensity: 0.4 }), 0, 0.975, 0);
  pieza(dinG, new T.BoxGeometry(5.31, 0.03, 0.885), mCromo, 0, 0.94, 0);
  const paredTx = lienzo(2048, 1024, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0b2230'); g.addColorStop(1, '#123a44'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    const c = 40, y0 = 700; for (let i = 0; i < w / c; i++) for (let j = 0; j < 3; j++) { x.fillStyle = (i + j) % 2 ? '#e8edf3' : '#111827'; x.fillRect(i * c, y0 + j * c, c, c); }
    x.fillStyle = '#cbd5e1'; x.fillRect(0, y0 - 14, w, 12); x.fillRect(0, y0 + 3 * c + 2, w, 12); x.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 26; i++) x.fillRect(i * 80, 0, 3, y0 - 20); }).tx;
  pieza(dinG, new T.PlaneGeometry(8, 4), mat(0xffffff, { map: paredTx, roughness: 0.55 }), 0, 1.75, -1.95).castShadow = false;
  const pisoTx = lienzo(1024, 1024, (x, w) => { const c = w / 16; for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { x.fillStyle = (i + j) % 2 ? '#dfe6ee' : '#131c30'; x.fillRect(i * c, j * c, c, c); } }).tx;
  pieza(pisoG, new T.PlaneGeometry(9, 9), pulido(0xffffff, { map: pisoTx, roughness: 0.3, envMapIntensity: 0.3 }), 0, 0.008, 2.4, -PI / 2).castShadow = false;
  const mCuero = pulido(0xdc2626, { roughness: 0.3, envMapIntensity: 0.5 });
  const taburetes = [-1.25, 0, 1.25].map(x => { const g = new T.Group(); g.position.set(x, 0, 0.82); dinG.add(g);
    pieza(g, new T.CylinderGeometry(0.2, 0.19, 0.09, 28), mCuero, 0, 0.7, 0); pieza(g, new T.CylinderGeometry(0.205, 0.205, 0.03, 28), mCromo, 0, 0.65, 0); pieza(g, new T.CylinderGeometry(0.03, 0.04, 0.62, 16), mCromo, 0, 0.33, 0); pieza(g, new T.CylinderGeometry(0.19, 0.21, 0.03, 28), mCromo, 0, 0.02, 0); return g; });
  function diner(o) { o = o || {}; dinG.visible = true; pisoG.visible = o.piso !== false; taburetes.forEach(g => { g.visible = !!o.taburetes; }); }

  // ——— neon sign: tubes («DINER») or solid digits ———
  const neL = lienzo(1700, 440), neM = new T.Mesh(new T.PlaneGeometry(1, 440 / 1700), suma(neL.tx)); neM.visible = false; S.add(neM); sueltos.push(neM);
  const ciL = lienzo(1700, 440), ciM = new T.Mesh(new T.PlaneGeometry(1, 440 / 1700), plana(ciL.tx, { transparent: true, depthWrite: false })); ciM.visible = false; S.add(ciM); sueltos.push(ciM);
  function neon(o) {   // { txt, color, x, y, z, ancho, op, cifra (solid digits), ref (text that sets the size) }
    if (!(o.op > 0.01)) return; const cl = [o.txt, o.color].join('|'), L = o.cifra ? ciL : neL, Me = o.cifra ? ciM : neM;
    if (cl !== L.clave) { L.clave = cl; const x = L.x, w = 1700, h = 440; x.clearRect(0, 0, w, h); x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
      if (o.cifra) { ajusta(x, o.ref || o.txt, w - 150, 300); x.shadowColor = '#ff8a00'; x.shadowBlur = 80; x.strokeStyle = '#3a1500'; x.lineWidth = 40; x.strokeText(o.txt, w / 2, h / 2 + 8); x.strokeText(o.txt, w / 2, h / 2 + 8); x.shadowBlur = 0; x.strokeStyle = '#ff9d1a'; x.lineWidth = 16; x.strokeText(o.txt, w / 2, h / 2 + 8);
        const g = x.createLinearGradient(0, 90, 0, 350); g.addColorStop(0, '#fff7c9'); g.addColorStop(0.5, '#ffd93b'); g.addColorStop(1, '#ffb200'); x.fillStyle = g; x.fillText(o.txt, w / 2, h / 2 + 8); }
      else { ajusta(x, o.txt, w - 420, 270, '800'); x.shadowColor = o.color; x.strokeStyle = o.color; x.lineWidth = 22; x.shadowBlur = 60; x.strokeText(o.txt, w / 2, h / 2 + 8); x.shadowBlur = 20; x.strokeText(o.txt, w / 2, h / 2 + 8); x.shadowBlur = 0; x.strokeStyle = '#fff1f5'; x.lineWidth = 7; x.strokeText(o.txt, w / 2, h / 2 + 8);
        x.shadowColor = '#2dd4bf'; x.strokeStyle = '#2dd4bf'; x.lineWidth = 16; x.shadowBlur = 45; x.beginPath(); x.roundRect(70, 60, w - 140, h - 120, 90); x.stroke(); x.stroke(); x.shadowBlur = 0; x.strokeStyle = '#eafffb'; x.lineWidth = 5; x.stroke(); }
      L.tx.needsUpdate = true; }
    Me.visible = true; Me.position.set(o.x || 0, o.y, o.z == null ? -1.9 : o.z); Me.scale.setScalar(o.ancho || 1.4); Me.material.opacity = Math.min(1, o.op);
  }

  // ——— on the counter: diner mug on its saucer (with coffee and steam), plate with a slice of cherry pie, ketchup, mustard, napkins ———
  const V2 = (a) => a.map(p => new T.Vector2(p[0], p[1]));
  const tazG = grupo(), mugG = new T.Group(); tazG.add(mugG);
  pieza(tazG, new T.LatheGeometry(V2([[0, 0], [0.05, 0], [0.056, 0.006], [0.108, 0.02], [0.114, 0.025], [0.106, 0.026], [0.056, 0.013], [0, 0.011]]), 40), mLoza, 0, 0, 0);
  pieza(mugG, new T.LatheGeometry(V2([[0, 0], [0.05, 0], [0.058, 0.006], [0.063, 0.05], [0.067, 0.115], [0.074, 0.132], [0.071, 0.137], [0.063, 0.132], [0.056, 0.03], [0, 0.026]]), 44), mLoza, 0, 0.012, 0);
  pieza(mugG, new T.CylinderGeometry(0.0675, 0.0662, 0.012, 44, 1, true), mat(0x0f9f8f, { roughness: 0.3 }), 0, 0.112, 0);
  pieza(mugG, new T.TorusGeometry(0.036, 0.0105, 12, 24, PI), mLoza, -0.061, 0.075, 0, 0, 0, PI / 2);
  const cafM = pieza(mugG, new T.CircleGeometry(0.0635, 36), pulido(0x3a1a08, { roughness: 0.12, envMapIntensity: 0.8 }), 0, 0.124, 0, -PI / 2); cafM.castShadow = false;
  const gotas = Array.from({ length: 12 }, () => { const m = new T.Mesh(new T.SphereGeometry(0.0075, 8, 6), mat(0x4a2109, { roughness: 0.2 })); m.visible = false; S.add(m); sueltos.push(m); return m; });
  const vapS = Array.from({ length: 5 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: haloTx, color: 0xdbeafe, transparent: true, depthWrite: false, opacity: 0 })); s.visible = false; S.add(s); sueltos.push(s); return s; });
  // taza({ x, y, z, ry, esc, bote (0..1 hop), s (clock for the steam), dg (seconds since the splash) })
  function taza(o) { pon(tazG, { x: o.x, y: o.y == null ? 1 : o.y, z: o.z, ry: o.ry, esc: o.esc }); const b = o.bote || 0; mugG.position.y = 0.04 * b; mugG.rotation.z = 0.2 * b; tazG.rotation.z = -0.06 * b;
    const y0 = (o.y == null ? 1 : o.y) + 0.14;
    vapS.forEach((v, i) => { const u = ((o.s || 0) * 0.55 + i / 5) % 1; v.visible = true; v.position.set(o.x + 0.02 * Math.sin(i * 2 + u * 5), y0 + 0.2 * u, o.z); v.scale.set(0.05 + 0.09 * u, 0.09 + 0.12 * u, 1); v.material.opacity = 0.2 * Math.sin(PI * u); });
    if (o.dg > 0 && o.dg < 0.7) gotas.forEach((m, i) => { const a = i * 2.4, v = 0.7 + 0.5 * ((i * 7) % 5) / 5, d = o.dg; m.visible = true; m.position.set(o.x + Math.cos(a) * 0.05 + Math.cos(a) * 0.35 * d, Math.max(1.004, y0 + v * d - 3.4 * d * d), o.z + Math.sin(a) * 0.05 + Math.sin(a) * 0.35 * d); }); }
  const plaG = grupo();
  pieza(plaG, new T.LatheGeometry(V2([[0, 0], [0.07, 0], [0.08, 0.006], [0.148, 0.022], [0.155, 0.027], [0.147, 0.028], [0.08, 0.013], [0, 0.011]]), 44), mLoza, 0, 0, 0);
  const cuna = new T.Shape(); cuna.moveTo(0, 0); cuna.absarc(0, 0, 0.125, -0.42, 0.42, false); cuna.lineTo(0, 0);
  const mMasa = mat(0xd98f45, { roughness: 0.7 }), mCereza = pulido(0xa8152c, { roughness: 0.22, envMapIntensity: 0.6 });
  pieza(plaG, new T.ExtrudeGeometry(cuna, { depth: 0.04, bevelEnabled: false, curveSegments: 14 }), [mMasa, mCereza], -0.06, 0.013, 0.0, -PI / 2, 0, 0);
  pieza(plaG, new T.TorusGeometry(0.125, 0.012, 8, 20, 0.84), mMasa, -0.06, 0.052, 0, -PI / 2, 0, -0.42);
  [[0.03, 0.0], [0.05, 0.018], [0.045, -0.02]].forEach(([a, b], i) => pieza(plaG, new T.SphereGeometry(0.018, 14, 10), mat(0xffffff, { roughness: 0.8 }), -0.06 + a, 0.066 + (i ? 0 : 0.012), b));
  function plato(o) { pon(plaG, Object.assign({ y: 1 }, o)); }
  const boteG = grupo();
  [[0, 0xdc2626], [0.085, 0xf6b90a]].forEach(([x, c]) => { const m = pulido(c, { roughness: 0.3, envMapIntensity: 0.4 }); pieza(boteG, new T.CylinderGeometry(0.031, 0.034, 0.13, 24), m, x, 0.065, 0); pieza(boteG, new T.CylinderGeometry(0.02, 0.031, 0.02, 24), m, x, 0.14, 0); pieza(boteG, new T.ConeGeometry(0.014, 0.055, 18), m, x, 0.175, 0); });
  pieza(boteG, new T.BoxGeometry(0.13, 0.15, 0.1), mCromo, 0.22, 0.075, 0.0); pieza(boteG, new T.BoxGeometry(0.1, 0.05, 0.006), mat(0xffffff), 0.22, 0.08, 0.05);
  function botes(o) { pon(boteG, Object.assign({ y: 1 }, o)); }

  // ——— lottery ticket (1.25 × 0.72 m; generic: numbered balls, a colour band and a bar code; no real game), with a gift bow ———
  const BW = 1250, BH = 720, BOL = [4, 17, 23, 38, 45, 9];
  function pintaBoleto(x, w, h, nl) {
    x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, w, h); x.fillStyle = '#fff8e6'; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(245,124,42,.17)'; x.lineWidth = 3; for (let k = 3; k < 19; k++) { x.beginPath(); for (let i = 0; i <= w; i += 12) { const y = 40 * k + 24 * Math.sin(i / 72 + k * 0.75); if (i) x.lineTo(i, y); else x.moveTo(i, y); } x.stroke(); }
    const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#be123c'); g.addColorStop(0.5, '#f43f5e'); g.addColorStop(1, '#f59e0b'); x.fillStyle = g; x.fillRect(0, 0, w, 196);
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#ffffff'; x.font = '900 122px Inter, sans-serif'; x.fillText('LOTTERY TICKET', w / 2 + 78, 104);
    BOL.forEach((n, i) => { const cx = 137 + i * 195, cy = 368, on = i < nl, roja = i === 5;
      x.save(); if (on) { x.shadowColor = '#ff9d00'; x.shadowBlur = 46; } x.fillStyle = on ? '#ffcb2e' : roja ? '#e11d48' : '#ffffff'; x.beginPath(); x.arc(cx, cy, 86, 0, 2 * PI); x.fill(); if (on) x.fill(); x.restore();
      x.strokeStyle = on ? '#b45309' : '#14233f'; x.lineWidth = 8; x.beginPath(); x.arc(cx, cy, 86, 0, 2 * PI); x.stroke();
      x.fillStyle = roja && !on ? '#ffffff' : '#14233f'; x.font = '900 98px Inter, sans-serif'; x.fillText(String(n).padStart(2, '0'), cx, cy + 6); });
    const r = azar(5); let bx = 74; while (bx < 560) { const a = 4 + Math.floor(r() * 13); x.fillStyle = '#14233f'; x.fillRect(bx, 528, a, 126); bx += a + 5 + Math.floor(r() * 11); }
    x.textAlign = 'right'; x.font = '900 82px Inter, sans-serif'; x.fillStyle = '#14233f'; x.fillText('1 PLAY', w - 78, 566); x.font = '700 34px DejaVu Sans Mono, monospace'; x.fillStyle = '#64748b'; x.fillText('SIGN THE BACK', w - 78, 634);
    x.globalCompositeOperation = 'destination-out'; for (let y = 30; y < h; y += 60) [0, w].forEach(px => { x.beginPath(); x.arc(px, y, 17, 0, 2 * PI); x.fill(); }); x.globalCompositeOperation = 'source-over';
  }
  const bolL = lienzo(BW, BH), bolG = grupo(); bolG.rotation.order = 'YXZ';
  const mBol = new T.MeshBasicMaterial({ map: bolL.tx, alphaTest: 0.5, toneMapped: false }), geoBol = new T.PlaneGeometry(1.25, 0.72);
  pieza(bolG, geoBol, mBol, 0, 0, 0).receiveShadow = false;
  const dorTx = lienzo(312, 180, (x, w, h) => { x.fillStyle = '#efe3c6'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(120,90,40,.2)'; x.lineWidth = 3; for (let y = 20; y < h; y += 22) { x.beginPath(); x.moveTo(20, y); x.lineTo(w - 20, y); x.stroke(); } }).tx;
  pieza(bolG, geoBol, plana(dorTx), 0, 0, -0.004, 0, PI, 0);
  const mLazo = pulido(0xe11d2e, { roughness: 0.32, emissive: 0x6b0a12, emissiveIntensity: 0.7, envMapIntensity: 0.7 }), lazG = new T.Group(); bolG.add(lazG); lazG.position.set(-0.585, 0.335, 0.03); lazG.rotation.z = 0.5; lazG.scale.setScalar(0.98);
  [-1, 1].forEach(sg => { pieza(lazG, new T.TorusGeometry(0.085, 0.03, 10, 24), mLazo, sg * 0.088, 0.024, 0.02, 0, sg * 0.45, sg * 0.4).scale.set(1, 0.72, 1); pieza(lazG, new T.BoxGeometry(0.055, 0.2, 0.012), mLazo, sg * 0.055, -0.115, 0.004, 0, 0, sg * 0.38); });
  pieza(lazG, new T.SphereGeometry(0.047, 16, 12), mLazo, 0, 0.012, 0.045);
  // boleto({ x, y, z, rx, ry, rz, esc, luces (0..6 balls lit), lazo, tinte })
  function boleto(o) { const nl = o.luces || 0; if (bolL.clave !== nl) { bolL.clave = nl; pintaBoleto(bolL.x, BW, BH, nl); bolL.tx.needsUpdate = true; }
    pon(bolG, o); lazG.visible = o.lazo !== false; mBol.color.set(o.tinte || 0xffffff); }
  // The same ticket in five strips of 20% with torn edges.
  const FW = BW, FH = BH, SWP = FW / 5, PAD = 16, llena = document.createElement('canvas'); llena.width = FW; llena.height = FH; pintaBoleto(llena.getContext('2d'), FW, FH, 6);
  const ZZ = [1, 2, 3, 4].map((b) => { const r = azar(900 + b * 77), p = []; for (let y = 0; y <= FH; y += 36) p.push([b * SWP + (r() - 0.5) * 24, y]); return p; });
  function lienzoTira(j, dorso) { return lienzo(SWP + 2 * PAD, FH, (x, w, h) => { const dx = j * SWP - PAD;
    if (dorso) { x.fillStyle = '#efe3c6'; x.fillRect(0, 0, w, h); } else x.drawImage(llena, -dx, 0);
    const iz = j === 0 ? [[0, 0], [0, FH]] : ZZ[j - 1], de = j === 4 ? [[FW, 0], [FW, FH]] : ZZ[j];
    x.globalCompositeOperation = 'destination-in'; x.beginPath(); [...iz, ...de.slice().reverse()].forEach(([px, py], k) => { const X = dorso ? w - (px - dx) : px - dx; if (k) x.lineTo(X, py); else x.moveTo(X, py); }); x.closePath(); x.fillStyle = '#000'; x.fill(); x.globalCompositeOperation = 'source-over'; }).tx; }
  const TW = 0.25, geoT = new T.PlaneGeometry((SWP + 2 * PAD) / FW * 1.25, 0.72);
  const tiras = [0, 1, 2, 3, 4].map((j) => { const g = grupo(); g.rotation.order = 'YXZ'; const f = pieza(g, geoT, plana(lienzoTira(j, false), { alphaTest: 0.5 }), 0, 0, 0), b = pieza(g, geoT, plana(lienzoTira(j, true), { alphaTest: 0.5 }), 0, 0, -0.004, 0, PI, 0); return { g, f, b }; });
  function tira(j, o) { pon(tiras[j].g, o); tiras[j].f.material.color.set(o.tinte || 0xffffff); tiras[j].b.material.color.set(o.tinte || 0xffffff); }

  // ——— gold coins: a fountain (fuente) or a rain (lluvia) ———
  const NM = 130, monI = new T.InstancedMesh(new T.CylinderGeometry(1, 1, 0.17, 22), mOro, NM); monI.castShadow = true; monI.visible = false; monI.frustumCulled = false; S.add(monI); sueltos.push(monI);
  const RM = (() => { const r = azar(41); return Array.from({ length: NM }, () => [r(), r(), r(), r(), r()]); })(), tmp = new T.Object3D();
  function fuente(d, o) { if (d <= 0) return; monI.visible = true; const g = 7;
    for (let i = 0; i < NM; i++) { const R = RM[i], dt = d - R[3] * (o.dur || 0.25); let e = 0;
      if (dt > 0 && i < (o.n || NM)) { e = o.r; const sg = R[0] < 0.5 ? -1 : 1, vx = o.lados ? sg * o.abre * (0.15 + 1.7 * Math.abs(R[0] - 0.5)) : (R[0] - 0.5) * 2 * o.abre, x0 = o.x + (o.lados ? sg * o.lados : 0), vz = (R[1] - 0.5) * o.abre + (o.vz || 0), vy = o.v * (0.5 + 0.65 * R[2]), y0 = o.y, su = o.suelo + o.r * 0.15, tl = (vy + Math.sqrt(vy * vy + 2 * g * (y0 - su))) / g, tt = Math.min(dt, tl), re = dt - tl;
        tmp.position.set(x0 + vx * (tt + (re > 0 ? 0.25 * (1 - Math.exp(-3 * re)) : 0)), re > 0 ? su + 0.3 * o.r * Math.exp(-6 * re) * Math.abs(Math.sin(18 * re)) : y0 + vy * tt - 0.5 * g * tt * tt, o.z + vz * (tt + (re > 0 ? 0.25 * (1 - Math.exp(-3 * re)) : 0)));
        if (re > 0) tmp.rotation.set(0.12 * Math.exp(-5 * re) * Math.sin(20 * re), R[4] * 6, 0); else tmp.rotation.set(R[4] * 6 + dt * (9 + 8 * R[0]), R[1] * 6, dt * 7 * R[2]); }
      tmp.scale.setScalar(Math.max(0.00001, e)); tmp.updateMatrix(); monI.setMatrixAt(i, tmp.matrix); }
    monI.instanceMatrix.needsUpdate = true; }
  function lluvia(d, o) { if (d <= 0) return; monI.visible = true;
    for (let i = 0; i < NM; i++) { const R = RM[i], y = o.alto - (o.v * (0.8 + 0.5 * R[2]) * d + R[3] * o.alto * 1.2 - o.alto * 0.9 * (o.antes || 0)), fuera = i >= (o.n || NM) || y > o.alto + 0.3 || y < o.bajo;
      tmp.position.set(o.x + (R[0] - 0.5) * o.ancho, y, o.z + (R[1] - 0.5) * o.fondo); tmp.rotation.set(R[4] * 6 + d * (5 + 6 * R[0]), R[1] * 6, d * 5 * R[2]); tmp.scale.setScalar(fuera ? 0.00001 : o.r); tmp.updateMatrix(); monI.setMatrixAt(i, tmp.matrix); }
    monI.instanceMatrix.needsUpdate = true; }

  // ——— aprons for the diner staff (mannequins 0–4 of the crowd) ———
  const mMandil = mat(0xf4f7fb, { roughness: 0.75, side: T.DoubleSide }), mCinta = mat(0xe11d48, { roughness: 0.6, side: T.DoubleSide });
  const mandiles = [0, 1, 2, 3, 4].map((i) => { const c = W.gente[i].cuerpo, g = new T.Group(); g.visible = false; c.add(g);
    pieza(g, new T.CylinderGeometry(0.182, 0.19, 0.3, 20, 1, true, -0.6, 1.2), mMandil, 0, 1.27, 0); pieza(g, new T.CylinderGeometry(0.2, 0.27, 0.42, 24, 1, true, -1.05, 2.1), mMandil, 0, 0.88, 0);
    pieza(g, new T.CylinderGeometry(0.196, 0.196, 0.055, 28, 1, true), mCinta, 0, 1.09, 0); pieza(g, new T.CylinderGeometry(0.115, 0.135, 0.075, 20, 1, true), mCinta, 0, 1.91, 0.0).scale.set(1.1, 1, 1.1); return g; });

  // ——— gavel (pivot at the end of the handle; the head's axis is vertical at the strike) and its block ———
  const mMad = pulido(0x8a4318, { roughness: 0.3, envMapIntensity: 0.6 }), mMad2 = pulido(0x5f2c0e, { roughness: 0.32, envMapIntensity: 0.5 }), mazG = grupo(), tacG = grupo(), LM = 1.75;
  pieza(mazG, new T.CylinderGeometry(0.235, 0.235, 0.5, 40), mMad, -LM, 0, 0); [-1, 1].forEach(sg => { pieza(mazG, new T.CylinderGeometry(sg > 0 ? 0.28 : 0.26, sg > 0 ? 0.26 : 0.28, 0.15, 40), mMad2, -LM, sg * 0.31, 0); pieza(mazG, new T.TorusGeometry(0.245, 0.022, 10, 44), mOro, -LM, sg * 0.21, 0, PI / 2); });
  pieza(mazG, new T.CylinderGeometry(0.052, 0.072, LM, 20), mMad, -LM / 2, 0, 0, 0, 0, PI / 2); pieza(mazG, new T.SphereGeometry(0.095, 20, 14), mMad2, 0.02, 0, 0);
  pieza(tacG, new T.CylinderGeometry(0.42, 0.47, 0.13, 44), mMad2, 0, 0.065, 0); pieza(tacG, new T.CylinderGeometry(0.36, 0.39, 0.05, 44), mMad, 0, 0.155, 0);
  // mazo({ x, z (centre of the block), a (0 = strike … 1 raised), ry (turns the handle towards the camera), esc })
  function mazo(o) { const k = o.esc || 1, ry = o.ry || 0; pon(tacG, { x: o.x, z: o.z, esc: k }); pon(mazG, { x: o.x + LM * k * Math.cos(ry), y: (0.18 + 0.385) * k, z: o.z - LM * k * Math.sin(ry), ry, rz: -(o.a || 0), esc: k }); }

  // ——— a courthouse front (generic): steps, six columns, pediment with a pair of gold scales ———
  const triG = grupo(), mPie = mat(0xd3deec, { roughness: 0.75 }), fro = new T.Shape();
  [[6.0, 1.7], [5.5, 1.4], [5.0, 1.1]].forEach(([w, d], i) => pieza(triG, new T.BoxGeometry(w, 0.14, d), mPie, 0, 0.07 + 0.14 * i, 0.1));
  for (let i = 0; i < 6; i++) { const x = -2.0 + 0.8 * i; pieza(triG, new T.CylinderGeometry(0.16, 0.19, 2.25, 24), mPie, x, 1.6, 0.25); pieza(triG, new T.BoxGeometry(0.46, 0.1, 0.46), mPie, x, 0.47, 0.25); pieza(triG, new T.BoxGeometry(0.46, 0.12, 0.46), mPie, x, 2.75, 0.25); }
  pieza(triG, new T.BoxGeometry(4.9, 0.3, 0.8), mPie, 0, 2.96, 0.12); pieza(triG, new T.PlaneGeometry(4.8, 2.6), mat(0x101b30), 0, 1.6, -0.25);
  fro.moveTo(-2.6, 0); fro.lineTo(2.6, 0); fro.lineTo(0, 0.9); fro.lineTo(-2.6, 0); pieza(triG, new T.ExtrudeGeometry(fro, { depth: 0.75, bevelEnabled: false }), mPie, 0, 3.11, -0.2);
  pieza(triG, new T.CylinderGeometry(0.016, 0.016, 0.5, 10), mOro, 0, 3.42, 0.58); pieza(triG, new T.CylinderGeometry(0.014, 0.014, 0.62, 10), mOro, 0, 3.6, 0.58, 0, 0, PI / 2); [-1, 1].forEach(sg => pieza(triG, new T.SphereGeometry(0.1, 18, 8, 0, 2 * PI, PI / 2, PI / 2), mOro, sg * 0.3, 3.5, 0.58));
  function tribunal(o) { pon(triG, o); }
  // Out-of-focus Christmas lights at the back of the dark sets.
  const bokTx = lienzo(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 62); g.addColorStop(0, 'rgba(255,255,255,.45)'); g.addColorStop(0.8, 'rgba(255,255,255,.55)'); g.addColorStop(0.93, 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }).tx;
  const RB = (() => { const r = azar(77); return Array.from({ length: 34 }, () => [r(), r(), r(), r(), r()]); })();
  const bokS = RB.map((R, i) => { const b = new T.Sprite(new T.SpriteMaterial({ map: bokTx, blending: T.AdditiveBlending, depthWrite: false, transparent: true, fog: false, color: [0xffb84d, 0xff6b5e, 0x2dd4bf, 0xffd98a][i % 4] })); b.visible = false; S.add(b); sueltos.push(b); return b; });
  function bokeh(o) { bokS.forEach((b, i) => { const R = RB[i]; b.visible = true; b.position.set((R[0] - 0.5) * 7 + 0.12 * Math.sin(o.s * 0.6 + i), 0.7 + R[1] * 4.6, -4.4 - 1.6 * R[2]); b.scale.setScalar(0.2 + 0.5 * R[3] * R[3]); b.material.opacity = (o.op || 0.34) * (0.6 + 0.4 * Math.sin(o.s * (1 + 2 * R[4]) + i * 2)); }); }

  // ——— two red dice ———
  const PUN = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [0, 2], [2, 0], [2, 2]], 5: [[0, 0], [0, 2], [1, 1], [2, 0], [2, 2]], 6: [[0, 0], [0, 1], [0, 2], [2, 0], [2, 1], [2, 2]] };
  const mDado = [3, 4, 5, 2, 6, 1].map(n => pulido(0xffffff, { roughness: 0.18, envMapIntensity: 0.5, map: lienzo(256, 256, (x) => { x.fillStyle = '#d4142a'; x.fillRect(0, 0, 256, 256); x.strokeStyle = 'rgba(80,0,10,.55)'; x.lineWidth = 12; x.strokeRect(0, 0, 256, 256); x.fillStyle = '#ffffff'; PUN[n].forEach(([a, b]) => { x.beginPath(); x.arc(58 + a * 70, 58 + b * 70, 25, 0, 2 * PI); x.fill(); }); }).tx }));
  const dados = [0, 1].map(() => { const g = grupo(); pieza(g, new T.BoxGeometry(1, 1, 1), mDado, 0, 0, 0); return g; });
  function dado(i, o) { pon(dados[i], o); }

  // ——— papers (thin boxes with a drawn front): lawsuit, IRS envelope, Form 709, each person's own slip ———
  const lineas = (x, a, b, w, n, paso, c) => { x.fillStyle = c || '#cbd5e1'; for (let k = 0; k < n; k++) x.fillRect(a, b + k * paso, k % 3 === 2 ? w * 0.6 : w, paso * 0.36); };
  const PAP = {
    demanda: [0.6, 0.76, 480, 608, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.fillStyle = '#dc2626'; x.fillRect(0, 0, w, 150); x.fillStyle = '#ffffff'; ajusta(x, 'LAWSUIT', w - 50, 110); x.fillText('LAWSUIT', w / 2, 82); lineas(x, 46, 200, w - 92, 9, 42); }],
    irs: [1.0, 0.58, 1000, 580, (x, w, h) => { x.fillStyle = '#f7f8fa'; x.fillRect(0, 0, w, h); x.strokeStyle = '#cbd5e1'; x.lineWidth = 10; x.beginPath(); x.moveTo(0, 0); x.lineTo(w / 2, 90); x.lineTo(w, 0); x.stroke();
      x.fillStyle = '#12284c'; x.textAlign = 'left'; x.font = '900 270px Inter, sans-serif'; x.fillText('IRS', 56, 262); x.fillStyle = '#dc2626'; x.fillRect(620, 150, 320, 100); x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.font = '900 66px Inter, sans-serif'; x.fillText('NOTICE', 780, 204);
      x.fillStyle = '#e2e8f0'; x.beginPath(); x.roundRect(62, 408, 500, 124, 18); x.fill(); lineas(x, 92, 434, 420, 3, 32, '#94a3b8'); }],
    f709: [0.92, 1.16, 736, 928, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.fillStyle = '#12284c'; x.fillRect(0, 0, w, 24); x.fillStyle = '#475569'; x.font = '800 60px Inter, sans-serif'; x.fillText('FORM', w / 2, 92); x.fillStyle = '#0f172a'; x.font = '900 300px Inter, sans-serif'; x.fillText('709', w / 2, 268);
      x.fillStyle = '#dc2626'; x.fillRect(48, 432, w - 96, 108); x.fillStyle = '#ffffff'; ajusta(x, 'GIFT TAX RETURN', w - 140, 78); x.fillText('GIFT TAX RETURN', w / 2, 490); for (let k = 0; k < 5; k++) { x.strokeStyle = '#94a3b8'; x.lineWidth = 4; x.strokeRect(48, 584 + k * 62, w - 96, 62); x.fillStyle = '#e2e8f0'; x.fillRect(66, 604 + k * 62, 300 - (k % 2) * 80, 20); } }],
    parte: [0.6, 0.44, 600, 440, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.fillStyle = '#0f766e'; x.fillRect(0, 0, w, 112); x.fillStyle = '#ffffff'; ajusta(x, 'MY SHARE', w - 80, 84); x.fillText('MY SHARE', w / 2, 60); x.fillStyle = '#0f172a'; x.font = '900 200px Inter, sans-serif'; x.fillText('25%', w / 2, 250); x.fillStyle = '#0f766e'; x.font = '900 56px Inter, sans-serif'; x.fillText('MY TAX', w / 2, 388); }]
  };
  const papT = {}, papM = Array.from({ length: 6 }, () => { const g = grupo(); g.rotation.order = 'YXZ'; return { g, tipo: null, hijos: {} }; });
  const mCanto = mat(0xd9dee6);
  function papel(i, tipo, o) { const P = papM[i], [pw, ph, cw, ch, fn] = PAP[tipo];
    if (!papT[tipo]) papT[tipo] = plana(lienzo(cw, ch, (x, w, h) => { x.textAlign = 'center'; x.textBaseline = 'middle'; fn(x, w, h); }).tx);
    if (!P.hijos[tipo]) P.hijos[tipo] = pieza(P.g, new T.BoxGeometry(pw, ph, 0.012), [mCanto, mCanto, mCanto, mCanto, papT[tipo], mCanto], 0, 0, 0);
    for (const q in P.hijos) P.hijos[q].visible = q === tipo; pon(P.g, o); }

  // ——— the bill: «GIFT TAX» with the amount rolling (redrawn only when it changes) ———
  const carL = lienzo(900, 1080), carG = grupo(); carG.rotation.order = 'YXZ'; pieza(carG, new T.BoxGeometry(1.25, 1.5, 0.014), [mCanto, mCanto, mCanto, mCanto, plana(carL.tx), mCanto], 0, 0, 0);
  function carta(o) { const tz = Math.round((o.trazo || 0) * 24), cl = o.txt + '|' + tz; if (cl !== carL.clave) { carL.clave = cl; const x = carL.x, w = 900; x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, 1080); x.fillStyle = '#12284c'; x.fillRect(0, 0, w, 200); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#ffffff'; x.font = '900 138px Inter, sans-serif'; x.fillText('GIFT TAX', w / 2, 108);
      lineas(x, 70, 260, w - 140, 5, 50); x.fillStyle = '#fee2e2'; x.fillRect(40, 560, w - 80, 250); x.strokeStyle = '#dc2626'; x.lineWidth = 12; x.strokeRect(40, 560, w - 80, 250); x.fillStyle = '#b91c1c'; x.font = '900 158px Inter, sans-serif'; x.fillText(o.txt, w / 2, 694); lineas(x, 70, 868, w - 140, 4, 46);
      if (tz) { x.strokeStyle = '#e11d2e'; x.lineWidth = 22; x.lineCap = 'round'; x.beginPath(); for (let k = 0; k <= 72 * tz / 24; k++) { const a = -2.3 + 6.9 * k / 72, px = w / 2 + (408 + 14 * k / 72) * Math.cos(a), py = 686 + (150 + 22 * k / 72) * Math.sin(a); if (k) x.lineTo(px, py); else x.moveTo(px, py); } x.stroke(); }
      carL.tx.needsUpdate = true; }
    pon(carG, o); }

  // ——— red rubber-stamp marks (VOID, GIFT) and the stamp itself ———
  const marcas = {};
  function marca(txt, o) { let m = marcas[txt]; if (!m) { const l = lienzo(1024, 440, (x, w, h) => { x.strokeStyle = '#ef4444'; x.lineWidth = 26; x.beginPath(); x.roundRect(22, 22, w - 44, h - 44, 40); x.stroke(); x.lineWidth = 9; x.beginPath(); x.roundRect(60, 60, w - 120, h - 120, 24); x.stroke();
      x.fillStyle = '#ef4444'; x.textAlign = 'center'; x.textBaseline = 'middle'; ajusta(x, txt, w - 190, 300); x.fillText(txt, w / 2, h / 2 + 14); const r = azar(99); x.globalCompositeOperation = 'destination-out'; for (let k = 0; k < 600; k++) { x.globalAlpha = 0.15 + 0.45 * r(); x.beginPath(); x.arc(r() * w, r() * h, 1 + 4 * r(), 0, 2 * PI); x.fill(); } x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; });
      m = marcas[txt] = new T.Mesh(new T.PlaneGeometry(1, 440 / 1024), plana(l.tx, { transparent: true, depthWrite: false, depthTest: false })); m.renderOrder = 5; m.rotation.order = 'YXZ'; S.add(m); sueltos.push(m); }
    m.material.depthTest = !!o.suelo;
    const op = o.op == null ? 1 : o.op; m.visible = op > 0.01; if (m.visible) { pon(m, o); m.material.opacity = op; } }

  // ——— gold pie: 49% (hers) + 17% + 17% + 17% (family); trozo(j, …) moves each piece; together they form a disc of radius 0.72 ———
  const ANG = (() => { const a = []; let ini = PI - 0.49 * PI; [49, 17, 17, 17].forEach(p => { a.push([ini, ini + 2 * PI * p / 100]); ini += 2 * PI * p / 100; }); return a; })();
  const trozos = ANG.map(([a, b], j) => { const g = grupo(), sh = new T.Shape(), m = pulido(0xffc23d, { metalness: 0.75, roughness: 0.28, envMapIntensity: 1.1, emissive: 0xb87400, emissiveIntensity: 0.4 }); sh.moveTo(0, 0); sh.absarc(0, 0, 0.72, a + 0.012, b - 0.012, false); sh.lineTo(0, 0);
    pieza(g, new T.ExtrudeGeometry(sh, { depth: 0.13, bevelEnabled: true, bevelSize: 0.014, bevelThickness: 0.014, bevelSegments: 2, curveSegments: 30 }), m, 0, 0, -0.065);
    const c = (a + b) / 2, rr = j ? 0.47 : 0.36, tx = lienzo(256, 128, (x) => { x.fillStyle = '#3b2000'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '900 104px Inter, sans-serif'; x.fillText(j ? '17%' : '49%', 128, 70); }).tx;
    const e = pieza(g, new T.PlaneGeometry(j ? 0.34 : 0.56, j ? 0.17 : 0.28), plana(tx, { transparent: true, depthWrite: false }), rr * Math.cos(c), rr * Math.sin(c), 0.085); e.castShadow = false; return { g, m, c }; });
  function trozo(j, o) { const z = trozos[j]; pon(z.g, o); z.m.color.set(o.color || 0xffc23d); z.m.emissive.set(o.color ? o.color : 0xb87400); z.m.emissiveIntensity = o.brillo == null ? 0.4 : o.brillo; }

  // ——— signed sheet: «WE'RE SPLITTING THIS TICKET», names, shares, signatures (redrawn only when it changes) ———
  const hojL = lienzo(840, 960), hojG = grupo(), NOM = ['Emma', 'Mike', 'Dana', 'Chris']; hojG.rotation.order = 'YXZ'; pieza(hojG, new T.BoxGeometry(1.12, 1.28, 0.01), [mCanto, mCanto, mCanto, mCanto, plana(hojL.tx), mCanto], 0, 0, 0);
  function hoja(o) { const cl = [o.filas, o.partes, o.firmas].join('|'); if (cl !== hojL.clave) { hojL.clave = cl; const x = hojL.x, w = 840, h = 960; x.fillStyle = '#fffef8'; x.fillRect(0, 0, w, h); x.textBaseline = 'middle'; x.textAlign = 'center';
      x.drawImage(llena, 170, 26, 500, 288); x.fillStyle = '#0f766e'; x.fillRect(0, 334, w, 88); x.fillStyle = '#ffffff'; ajusta(x, "WE'RE SPLITTING THIS", w - 90, 66); x.fillText("WE'RE SPLITTING THIS", w / 2, 381);
      for (let i = 0; i < 4; i++) { const y = 480 + i * 104; x.strokeStyle = '#cbd5e1'; x.lineWidth = 3; x.beginPath(); x.moveTo(50, y + 48); x.lineTo(w - 50, y + 48); x.stroke(); x.textAlign = 'left';
        if (i < o.filas) { x.fillStyle = '#0f172a'; x.font = 'italic 800 68px Inter, sans-serif'; x.fillText(NOM[i], 60, y + 4); }
        if (i < o.partes) { x.fillStyle = '#b45309'; x.font = '900 72px Inter, sans-serif'; x.fillText('25%', 330, y + 4); }
        if (i < o.firmas) { x.strokeStyle = '#1d4ed8'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); for (let k = 0; k <= 26; k++) { const u = k / 26, px = 540 + 220 * u, py = y + 6 - 30 * Math.sin(u * PI * (3 + i * 0.6) + i) * (1 - 0.5 * u); if (k) x.lineTo(px, py); else x.moveTo(px, py); } x.stroke(); } }
      x.textAlign = 'center'; x.fillStyle = '#475569'; x.font = '800 36px DejaVu Sans Mono, monospace'; x.fillText('SIGNED AND DATED', w / 2, 902); hojL.tx.needsUpdate = true; }
    pon(hojG, o); }

  // ——— bundles of $1,000 (stylised, not real bills): 19 reach the limit; the 20th turns red ———
  const fajTx = lienzo(512, 224, (x, w, h) => { x.fillStyle = '#6fae7d'; x.fillRect(0, 0, w, h); x.strokeStyle = '#dff3e3'; x.lineWidth = 8; x.strokeRect(16, 16, w - 32, h - 32); x.fillStyle = '#fff7df'; x.fillRect(w / 2 - 70, 0, 140, h); x.fillStyle = '#166534'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '900 104px Inter, sans-serif'; x.fillText('$', w / 2, h / 2 + 4); }).tx;
  const canTx = lienzo(512, 96, (x, w, h) => { x.fillStyle = '#a9d2b2'; x.fillRect(0, 0, w, h); x.fillStyle = '#4c8a5b'; for (let k = 0; k < 9; k++) x.fillRect(0, k * 11, w, 4); x.fillStyle = '#fff7df'; x.fillRect(w / 2 - 84, 0, 168, h); x.fillStyle = '#166534'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '900 60px Inter, sans-serif'; x.fillText('$1K', w / 2, h / 2 + 4); }).tx;
  const mF = (tx, r) => new T.MeshStandardMaterial({ map: tx, roughness: 0.6, emissive: r ? 0xef4444 : 0x1f6b36, emissiveIntensity: r ? 0.9 : 0.25, color: r ? 0xff8a80 : 0xffffff }), FT = [mF(canTx), mF(fajTx)], FR = [mF(canTx, 1), mF(fajTx, 1)], FH2 = 0.075;
  const fajos = Array.from({ length: 20 }, (_, i) => { const M = i === 19 ? FR : FT, g = grupo(); pieza(g, new T.BoxGeometry(0.56, FH2, 0.25), [M[0], M[0], M[1], M[1], M[0], M[0]], 0, 0, 0); return g; });
  function fajo(i, o) { pon(fajos[i], o); }

  // ——— Christmas mantel: brick wall, wooden shelf, garland with lights, fire glow; the stocking and the scratch-off ———
  const navG = grupo();
  const ladTx = lienzo(1024, 1024, (x, w, h) => { x.fillStyle = '#3a1f1c'; x.fillRect(0, 0, w, h); const r = azar(17); for (let j = 0; j < 20; j++) for (let i = -1; i < 9; i++) { const l = 34 + r() * 14; x.fillStyle = 'hsl(' + (8 + r() * 8) + ',46%,' + l * 0.72 + '%)'; x.fillRect(i * 128 + (j % 2) * 64 + 4, j * 51.2 + 4, 120, 43); } }).tx;
  pieza(navG, new T.PlaneGeometry(5, 5), mat(0xffffff, { map: ladTx, roughness: 0.9 }), 0, 2.2, -0.42).castShadow = false;
  pieza(navG, new T.BoxGeometry(3.4, 0.15, 0.62), pulido(0x7a4520, { roughness: 0.45, envMapIntensity: 0.3 }), 0, 2.04, -0.12); pieza(navG, new T.BoxGeometry(3.2, 0.09, 0.5), pulido(0x5f3315, { roughness: 0.5, envMapIntensity: 0.3 }), 0, 1.92, -0.14);
  const NG = 460, guiI = new T.InstancedMesh(new T.ConeGeometry(0.03, 0.13, 5), mat(0x1f7a3f, { roughness: 0.8, emissive: 0x06240f, emissiveIntensity: 0.6 }), NG); guiI.castShadow = true; navG.add(guiI);
  const curva = (u) => [-1.7 + 3.4 * u, 2.13 - 0.05 * Math.abs(Math.sin(u * PI * 4)), 0.17]; (() => { const r = azar(23); for (let i = 0; i < NG; i++) { const p = curva(i / NG); tmp.position.set(p[0] + (r() - 0.5) * 0.06, p[1] + (r() - 0.5) * 0.1, p[2] + (r() - 0.5) * 0.12); tmp.rotation.set(r() * 6, r() * 6, r() * 6); tmp.scale.setScalar(0.8 + 0.6 * r()); tmp.updateMatrix(); guiI.setMatrixAt(i, tmp.matrix); } })();
  const COLN = [0xffd166, 0xff5964, 0x5eead4, 0x6ea8ff], nLuz = 34, luzM = COLN.map(c => new T.MeshBasicMaterial({ color: c, toneMapped: false })), bomb = Array.from({ length: nLuz }, (_, i) => { const p = curva((i + 0.5) / nLuz), m = new T.Mesh(new T.SphereGeometry(0.024, 10, 8), luzM[i % 4]); m.position.set(p[0], p[1] + 0.03 * Math.sin(i * 2.3), p[2] + 0.075); navG.add(m); return m; });
  const calG = grupo(), csh = new T.Shape();   // sock outline: straight leg, rounded heel at the back, foot pointing right
  csh.moveTo(-0.19, 0.5); csh.lineTo(0.17, 0.5); csh.lineTo(0.17, -0.06); csh.bezierCurveTo(0.17, -0.16, 0.26, -0.18, 0.38, -0.2); csh.bezierCurveTo(0.56, -0.23, 0.56, -0.47, 0.36, -0.48); csh.lineTo(-0.02, -0.48); csh.bezierCurveTo(-0.2, -0.48, -0.24, -0.34, -0.2, -0.2); csh.lineTo(-0.19, 0.5);
  pieza(calG, new T.ExtrudeGeometry(csh, { depth: 0.07, bevelEnabled: true, bevelSize: 0.045, bevelThickness: 0.05, bevelSegments: 5, curveSegments: 18 }), mat(0xc4122a, { roughness: 0.9, emissive: 0x3a0410, emissiveIntensity: 0.4 }), 0, -0.52, -0.035);
  const punt = new T.Shape(); punt.absellipse(0.4, -0.345, 0.15, 0.155, 0, 2 * PI, false, 0); pieza(calG, new T.ExtrudeGeometry(punt, { depth: 0.09, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.045, bevelSegments: 4, curveSegments: 20 }), mat(0x167a45, { roughness: 0.85 }), 0, -0.52, -0.045);
  const pelo = new T.InstancedMesh(new T.SphereGeometry(0.062, 10, 8), mat(0xffffff, { roughness: 1, emissive: 0x334155, emissiveIntensity: 0.35 }), 90); pelo.castShadow = true; calG.add(pelo); (() => { const r = azar(31); for (let i = 0; i < 90; i++) { const a = r() * 2 * PI; tmp.position.set(-0.01 + 0.235 * Math.cos(a), -0.06 + (r() - 0.5) * 0.15, 0.1 * Math.sin(a)); tmp.rotation.set(0, 0, 0); tmp.scale.setScalar(0.75 + 0.5 * r()); tmp.updateMatrix(); pelo.setMatrixAt(i, tmp.matrix); } })();
  pieza(calG, new T.TorusGeometry(0.05, 0.012, 8, 20), mat(0xffffff, { roughness: 0.9 }), -0.18, 0.06, 0);
  function navidad(o) { navG.visible = true; bomb.forEach((m, i) => m.scale.setScalar(0.75 + 0.55 * Math.max(0, Math.sin(o.s * 5 + i * 1.7)))); }
  function calcetin(o) { pon(calG, o); }

  const RAS = { esc: null }; const rasL = lienzo(720, 1040), rasG = grupo(); rasG.rotation.order = 'YXZ'; pieza(rasG, new T.BoxGeometry(0.54, 0.78, 0.007), [mCanto, mCanto, mCanto, mCanto, plana(rasL.tx), mCanto], 0, 0, 0);
  // rasca({ …, modo: 'SCRATCH' (silver box) | 'WHOSE MONEY?' (the question printed on it) })
  function rasca(o) { if (rasL.clave !== o.modo) { rasL.clave = o.modo; const x = rasL.x, w = 720, h = 1040, g = x.createRadialGradient(w / 2, 330, 40, w / 2, 330, 760); g.addColorStop(0, '#22b36b'); g.addColorStop(1, '#075232'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.save(); x.translate(w / 2, 330); for (let i = 0; i < 22; i++) { x.rotate(2 * PI / 22); x.fillStyle = 'rgba(255,215,94,.16)'; x.beginPath(); x.moveTo(0, 0); x.lineTo(-44, -1000); x.lineTo(44, -1000); x.fill(); } x.restore();
      x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#ffe28a'; x.font = '900 128px Inter, sans-serif'; x.fillText('SCRATCH', w / 2, 118); x.fillText('TICKET', w / 2, 244);
      const pl = x.createLinearGradient(50, 380, w - 50, 800); [[0, '#8f99a8'], [0.3, '#e8edf3'], [0.5, '#aab4c2'], [0.75, '#f3f6fa'], [1, '#97a1b0']].forEach(([p, c]) => pl.addColorStop(p, c)); x.fillStyle = pl; x.beginPath(); x.roundRect(48, 350, w - 96, 470, 34); x.fill(); x.strokeStyle = '#ffe28a'; x.lineWidth = 12; x.stroke();
      const r = azar(3); for (let k = 0; k < 1500; k++) { x.fillStyle = 'rgba(' + (r() > 0.5 ? '255,255,255' : '60,70,90') + ',.16)'; x.fillRect(60 + r() * (w - 124), 362 + r() * 444, 5, 5); }
      x.fillStyle = '#1e293b'; if (o.modo === 'SCRATCH') { x.font = '900 330px Inter, sans-serif'; x.fillText('?', w / 2, 600); } else { x.font = '900 150px Inter, sans-serif'; x.fillText('WHOSE', w / 2, 500); x.font = '900 136px Inter, sans-serif'; x.fillText('MONEY?', w / 2, 662); }
      for (let i = 0; i < 5; i++) { x.fillStyle = '#ffe28a'; x.beginPath(); x.arc(110 + i * 125, 922, 46, 0, 2 * PI); x.fill(); x.fillStyle = '#075232'; x.font = '900 62px Inter, sans-serif'; x.fillText('$', 110 + i * 125, 925); }
      rasL.tx.needsUpdate = true; }
    pon(rasG, o); }
  // The coin used to scratch (generic: a star)
  const pesG = grupo(), pesTx = lienzo(256, 256, (x) => { x.fillStyle = '#ffd05c'; x.fillRect(0, 0, 256, 256); x.strokeStyle = '#b87400'; x.lineWidth = 10; x.beginPath(); x.arc(128, 128, 104, 0, 2 * PI); x.stroke(); x.fillStyle = '#b87400'; x.beginPath(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, r = i % 2 ? 32 : 78; x.lineTo(128 + r * Math.cos(a), 128 + r * Math.sin(a)); } x.fill(); }).tx;
  const mPes = pulido(0xffffff, { map: pesTx, metalness: 0.65, roughness: 0.25, envMapIntensity: 1.0, emissive: 0x7a4a00, emissiveIntensity: 0.35 }); pieza(pesG, new T.CylinderGeometry(0.13, 0.13, 0.02, 56), [mOro, mPes, mPes], 0, 0, 0, PI / 2); pieza(pesG, new T.TorusGeometry(0.128, 0.011, 10, 56), mOro, 0, 0, 0);
  function peseta(o) { pon(pesG, o); }

  function apagar() { objs.forEach(g => { g.visible = false; }); sueltos.forEach(m => { m.visible = false; }); mandiles.forEach(m => { m.visible = false; }); focos.forEach(l => { l.intensity = 0; }); spot.intensity = 0; apagon(1); sombra(24, 0, 0, 0); if (REJ) REJ.visible = true; nh = 0; W.cam.up.set(0, 1, 0); }
  W.X = { tribunal, bokeh, diner, neon, taza, plato, botes, boleto, tira, fuente, lluvia, mandiles, mazo, dado, papel, carta, marca, trozo, ANG, hoja, fajo, FH: FH2, navidad, calcetin, rasca, peseta, halo, rayos, anillo, apagon, luz, foco, sombra, rejilla: (v) => { if (REJ) REJ.visible = v; }, apagar, TW };
}
// The five of the diner (0–4 of the crowd; 2 = her) in an arc facing the camera, and strip j in the hands of person j.
function sitio5(j) { return [[-1.0, 0.5], [-0.53, 0.14], [0, 0], [0.53, 0.14], [1.0, 0.5]][j]; }
function giro5(j) { const p = sitio5(j); return Math.atan2(-p[0], 4.2 - p[1]); }
function enManos(j, dz, qp) { const p = sitio5(j), g = giro5(j), m = manos(p[0], p[1] + dz, g, qp, 1); return { x: m[0] + Math.sin(g) * 0.05, y: m[1] + 0.14 * qp + 0.3 * (1 - qp), z: m[2] + Math.cos(g) * 0.05, rx: lerp(-0.1, -0.3, qp), ry: g, rz: 0, esc: 1.12 }; }
function poseEntre(A, B, u) { const r = {}; ['x', 'y', 'z', 'rx', 'ry', 'rz', 'esc'].forEach(c => { r[c] = lerp(A[c] || 0, B[c] || 0, u); }); return r; }
const SCRIPT = [suave, mezcla, ver, plano, dol, golpe, onda, brazos, manos, mundo, sitio5, giro5, enManos, poseEntre].map(f => f.toString()).join('\n') +
  `\nmundo();\nconst PREMIO = ${PREMIO}, IMPUESTO = ${IMPUESTO};\n`;

// ——— 2D layer: 2–4 word labels in the lower third, small notes with the source, calendar pages ———
const rt = (cls, html, top) => `<div class="rt ${cls}" data-t="translateX(-50%)"${top ? ` style="top:${top}px"` : ''}>${html}</div>`;
const nota = (txt, cls = '') => `<div class="nota ${cls}">${txt}</div>`;
const cal = (cls, a, b, c, lado) => `<div class="cal ${cls}" style="${lado}"><small>${a}</small><b>${b}</b><i>${c}</i></div>`;
const ESCENAS = [
  // 0 · Hook: ticket with a gift bow slams on a diner counter, the neon sign jumps to $10,000,000; the gift; it had already won.
  { html: () => `${rt('amb g', 'A <span class="a">$10 MILLION</span> GIFT')}${rt('turq', 'FROM A <span class="t">CUSTOMER</span>')}${rt('amb', 'ALREADY <span class="a">A WINNER</span>')}
      ${nota('Drawn Mar 6, 1999 · handed to her Mar 7<br>$10M paid over 30 years (U.S. Tax Court records)')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m1 = M[1] != null ? Math.min(0.68, M[1]) : 0.62, m2 = M[2] != null ? M[2] : 3.3, r = el.querySelectorAll('.rt');
      ver(r[0], s, m1 + 0.02, 1.5); ver(r[1], s, 1.62, m2 - 0.05); ver(r[2], s, m2 + 0.25); ver(el.querySelector('.nota'), s, m2 + 0.4); } },
  // 1 · Four coworkers sue; the claim: five equal strips.
  { html: () => `${rt('roja', '4 COWORKERS <span class="r">SUED</span>')}${rt('amb', 'THE CLAIM: <span class="a">20% EACH</span>')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.3, r = el.querySelectorAll('.rt'); ver(r[0], s, 0.3, m0); ver(r[1], s, m0 + 0.45); } },
  // 2 · The court: yes, they agreed; but void: gambling.
  { html: () => `${rt('turq p', 'ENOUGH <span class="t">PROOF OF A DEAL</span>')}${rt('roja g', 'BUT IT\'S <span class="r">VOID</span>')}${rt('roja g', 'WHY? <span class="r">GAMBLING</span>')}
      ${nota('Alabama Supreme Court, 770 So. 2d 63 (2000), reversing<br>the trial court. Other states can see it differently')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m1 = M[1] != null ? M[1] : 2.6, m2 = M[2] != null ? M[2] : 3.2, r = el.querySelectorAll('.rt'); ver(r[0], s, 0.35, m1 - 0.02); ver(r[1], s, m1 + 0.05, m2 - 0.02); ver(r[2], s, m2 + 0.12); ver(el.querySelector('.nota'), s, 0.5); } },
  // 3 · The IRS: 51% to her family after the drawing = a gift; the final tax.
  { html: () => `${rt('roja', 'THEN, <span class="r">THE IRS</span>')}${rt('amb', '<span class="a">51%</span> TO FAMILY')}${rt('roja', 'SHARED AFTER = <span class="r">A GIFT</span>')}
      ${cal('', 'MAR', '6', 'DRAWING', 'left:66px')}${cal('roja', 'MAR', '12', 'SHARED', 'right:66px')}
      ${nota('U.S. Tax Court, T.C. Memo. 2012-60 + final decision,<br>2012. The IRS had asked for $771,570')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, m0 = M[0] != null ? M[0] : 0.8, m1 = M[1] != null ? M[1] : 1.5, m2 = M[2] != null ? M[2] : 3.4, r = el.querySelectorAll('.rt'), c = el.querySelectorAll('.cal'), td = R[1] ? R[1].ini : m1 + 1;
      ver(r[0], s, m0 + 0.05, m1 - 0.02); ver(r[1], s, m1 + 0.55, m2 - 0.02); ver(r[2], s, (R[2] ? R[2].ini : m2 + 0.4) + 0.1); ver(c[0], s, m1 + 0.12, m2 - 0.02); ver(c[1], s, td + 0.05, m2 - 0.02); ver(el.querySelector('.nota'), s, m2 + 0.2); } },
  // 4 · What to do: shares in writing before the drawing → each one's own tax; after → over $19,000 each, Form 709.
  { html: () => `${rt('amb', 'SPLITTING <span class="a">A TICKET?</span>')}${rt('turq p2', 'IN WRITING, <span class="t">BEFORE THE DRAWING</span>')}${rt('turq p', 'EACH PAYS <span class="t">THEIR OWN TAX</span>')}${rt('roja g', 'SHARE <span class="r">AFTER?</span>')}${rt('roja p', 'OVER <span class="r">$19,000 EACH</span>: FORM 709')}
      ${nota('IRS Form 5754 lists everyone\'s share;<br>each winner gets their own W-2G', 'n1')}${nota('To one person in 2026 ($20,000 in 2027). Usually a form,<br>not a tax bill: $15M lifetime exclusion (IRS)', 'n2')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.2, m1 = M[1] != null ? M[1] : 3.6, m2 = M[2] != null ? M[2] : 5.6, m3 = M[3] != null ? M[3] : 6.6, r = el.querySelectorAll('.rt');
      ver(r[0], s, 0.12, m0 - 0.02); ver(r[1], s, m0 + 0.3, m1 - 0.02); ver(r[2], s, m1 + 0.3, m2 - 0.02); ver(r[3], s, m2 + 0.05, m3 - 0.02); ver(r[4], s, m3 + 0.55); ver(el.querySelector('.n1'), s, m1 + 0.2, m2 - 0.02); ver(el.querySelector('.n2'), s, m3 + 0.3); } },
  // 5 · The stocking, the person you'd split it with, and the coin that stops before scratching.
  { html: () => `${rt('amb p', 'TICKETS IN <span class="a">STOCKINGS</span>')}${rt('turq p', 'WHO WOULD <span class="t">YOU SPLIT WITH?</span>')}${rt('turq p', 'DECIDE <span class="t">BEFORE YOU SCRATCH</span>', 1420)}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 2.0, m1 = M[1] != null ? M[1] : 4.2, m2 = M[2] != null ? M[2] : 5.4, r = el.querySelectorAll('.rt');
      ver(r[0], s, 0.35, m0 - 0.02); ver(r[1], s, m0 + 0.3, m1 - 0.02); ver(r[2], s, m2 + 0.05); } }
];

const TRES = function (t, k, s, e, W) {
  const X = W.X, PI = Math.PI; X.apagar();
  const D = e.fin - e.ini, M = e.seg.flatMap(g => g.marcas), R = e.seg.flatMap(g => g.res);
  const mk = (j, def) => (M[j] != null ? M[j] : def), rs = (j, def) => (R[j] ? R[j].ini : def);
  const q = (a, d) => sale(tramo(s, a, a + (d || 0.45))), bote = (a, d) => rebote(tramo(s, a, a + (d || 0.35)));
  const TQ = 0x2dd4bf, AMB = 0xf5b94a, ROJ = 0xef4444, ORO = 0xffb92e, GRI = 0x8391aa, ROSA = '#ff3d7f';
  const G = {};   // mannequins on stage: i → { x, z, rot, amp, fase, color, cq, brillo, qa, qp, mandil }
  let C, sac = 0;   // camera and shake (metres)
  const usd = (v) => '$' + Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  if (k === 0) {
    const TI = Math.min(0.34, Math.max(0.2, mk(0, 0.28))), TN = Math.min(0.68, Math.max(TI + 0.26, mk(1, 0.62))), m2 = mk(2, 3.3), t10 = rs(2, m2 + 1.2), CB = 1.5;
    if (s < CB) {
      // ——— the hook: the ticket is already falling on frame 0, slams on the counter at TI, and the DINER sign becomes $10,000,000 at TN ———
      X.diner({ piso: false }); X.sombra(1.3, 0, 1, 0); X.rejilla(false);
      const dg = s - TI, gi = golpe(s, TI, 9), gn = golpe(s, TN, 3.2), on = tramo(s, TI, TN), d = Math.max(0, TI - s) / TI;
      X.apagon(0.6);
      const b = s > TI ? Math.exp(-dg * 7) * Math.abs(Math.sin(dg * 17)) : 0;
      X.boleto({ x: 0.045 + 0.01 * d, y: 1.112 + 0.15 * d + 0.03 * d * d + 0.03 * b, z: 0.1 + 0.17 * d, rx: -0.3 + 0.5 * d - 0.12 * b, ry: -0.05 - 0.5 * d, rz: 0.03 + 0.4 * d + 0.05 * b * Math.sin(dg * 30), esc: 0.31 });
      X.taza({ x: -0.205, z: -0.02, ry: 0.35, esc: 1.12, bote: s > TI ? Math.exp(-dg * 6) * Math.abs(Math.sin(dg * 15)) : 0, s, dg });
      X.plato({ x: 0.27, z: -0.2, ry: 2.5 }); X.botes({ x: -0.06, z: -0.33 });
      const parpadeo = s < TI ? 1 : 0.25, A = [0.2, 1.46, 1.22, 0.03, 1.12, 0], B = [0.05, 1.4, 1.1, 0.02, 1.11, 0], B2 = [-0.16, 1.42, 1.24, 0.0, 1.13, -0.05];
      C = s < TI ? mezcla(A, B, suave(tramo(s, 0, TI))) : mezcla(B, B2, suave(tramo(s, TI, CB)));
      const cx = C[3] + (C[3] - C[0]) * (1.9 + C[5]) / (C[2] - C[5]);   // the number stays centred on screen while the camera moves
      if (s < TI + 0.05) X.neon({ txt: 'DINER', color: ROSA, x: 0, y: 1.2, ancho: 1.25, op: parpadeo });
      else X.neon({ txt: usd(PREMIO * Math.pow(on, 2.2)), ref: '$10,000,000', cifra: 1, x: cx, y: 1.215 + 0.01 * gn, ancho: 1.36 * (1 + 0.07 * gn), op: 1 });
      X.luz(0, 0, 1.45, -1.2, s < TI + 0.05 ? 0xff3d7f : 0xffb52e, s < TI ? 1.5 : 1.0 + 1.0 * on + 1.8 * gn, 5);
      X.luz(1, 0.1, 1.5, 0.9, 0xffd08a, 0.35 + 0.8 * gn, 3);
      if (s > TI && s < TI + 0.4) { const u = tramo(s, TI, TI + 0.4); X.anillo({ x: 0.045, y: 1.006, z: 0.1, esc: 0.3 + 0.75 * sale(u), op: 0.8 * (1 - u), color: 0xffd9a0 }); }
      X.halo({ x: 0.045, y: 1.12, z: -0.05, esc: 0.9 + 0.9 * (1 - gi), op: 0.8 * gi, color: 0xffe2a8 });
      X.halo({ x: cx, y: 1.2, z: -1.94, esc: 2.4, op: 0.2 * on + 0.35 * gn, color: 0xff9a1f });
      if (s > TN) { X.rayos({ x: cx, y: 1.2, z: -1.93, esc: 3.6, giro: 0.4 * s, op: 0.12 + 0.3 * gn, color: 0xff9a2e }); X.fuente(s - TN, { x: 0.05, y: 1.03, z: -0.12, r: 0.021, v: 1.7, abre: 0.62, lados: 0.17, vz: 0.16, suelo: 1.0, dur: 0.45, n: 104 }); }
            sac = 0.02 * gi + 0.014 * golpe(s, TN, 7);
    } else if (s < m2 - 0.05) {
      // ——— the gift: a customer hands it over the counter ———
      const ts = s - CB, u = suave(tramo(ts, 0.35, 0.95)), CX = -0.52, CZ = 0.78, CR = PI - 0.62;
      X.diner({ taburetes: true }); X.apagon(0.72); X.sombra(3.2, 0, 1, 0); X.rejilla(false);
      X.neon({ txt: 'DINER', color: ROSA, x: 0.1, y: 2.16, ancho: 1.8, op: 0.95 }); X.luz(0, 0, 2.0, -1.3, 0xff3d7f, 1.5, 5); X.luz(1, 0.2, 1.9, 0.7, 0xffd08a, 1.1 + 1.6 * u, 4);
      G[2] = { x: 0.36, z: -0.82, rot: -0.2, qa: 1, qp: 1, color: ORO, cq: 0.25 + 0.75 * u, brillo: 0.25, mandil: 1 };
      G[9] = { x: CX, z: CZ, rot: CR, qa: 1 - 0.75 * tramo(ts, 0.95, 1.3), qp: 1, color: 0x9fb0c8, cq: 1, brillo: 0.12 };
      const a = manos(CX, CZ, CR, 1, 1), b = manos(0.36, -0.82, -0.2, 1, 1), p = mezcla([a[0] + 0.1, a[1] + 0.05, a[2] - 0.1], [b[0], b[1] + 0.06, b[2] + 0.06], u);
      X.boleto({ x: p[0], y: p[1] + 0.12 * Math.sin(PI * u), z: p[2], rx: -0.15, ry: -0.3 + 0.1 * u, rz: 0.12 * (1 - u) - 0.04, esc: 0.6 });
      X.halo({ x: p[0], y: p[1], z: p[2] - 0.12, esc: 1.3 + 0.8 * u, op: 0.18 + 0.3 * u, color: 0xffd98a });
      X.taza({ x: 0.75, z: 0.12, s }); X.plato({ x: -0.95, z: 0.05, ry: 2.2 }); X.botes({ x: 1.0, z: -0.2 });
      C = dol([0.5, 1.86, 3.95, 0.02, 1.34, -0.2], [0.18, 1.72, 3.35, 0.06, 1.36, -0.25], 1.9, ts);
    } else {
      // ——— it had already won: the six balls light up one by one; coins rain on «$10 million» ———
      const ts = s - m2, n = Math.min(6, Math.max(0, Math.floor((ts - 0.05) / 0.13) + 1)), go = golpe(s, t10, 2.6), to = tramo(s, t10 - 0.05, t10 + 0.12);
      X.diner({ piso: false }); X.apagon(0.5 + 0.25 * to); X.sombra(2, 0, 1.2, -0.3); X.rejilla(false);
      G[2] = { x: 0.02, z: -0.85, rot: 0, qa: 1, qp: 1, color: ORO, cq: 1, brillo: 0.25 + 0.25 * to, mandil: 1 };
      const y = 1.34 + 0.012 * Math.sin(s * 3);
      X.boleto({ x: 0.0, y, z: -0.12, rx: -0.12, ry: 0.12 * Math.cos(ts * 1.3), rz: -0.03, esc: 0.62 * (1 + 0.05 * go), luces: n });
      X.rayos({ x: 0, y: 1.36, z: -0.75, esc: 2.6 + 0.8 * to, giro: 0.5 * s, op: 0.12 + 0.05 * n + 0.35 * go });
      X.halo({ x: 0, y: 1.35, z: -0.4, esc: 1.7 + go, op: 0.1 + 0.05 * n + 0.5 * go, color: 0xffb52e });
      X.luz(0, 0, 1.7, 0.5, 0xffb52e, 0.4 + 0.25 * n + 2 * to, 4); X.luz(1, 0, 1.5, -1.4, 0xff3d7f, 0.6, 4);
      if (ts > 0.1) X.lluvia(Math.max(0, s - t10 + 0.35), { x: 0, z: -0.25, ancho: 1.7, fondo: 1.5, alto: 2.35, bajo: 0.95, v: 1.7, r: 0.034, n: 130 });
      C = plano(ts, [[0, (u) => dol([0.5, 1.6, 1.95, 0.0, 1.38, -0.2], [0.16, 1.5, 1.72, 0.0, 1.39, -0.2], 1.3, u)], [Math.max(1.0, t10 - m2 - 0.02), (u) => dol([-0.36, 1.4, 2.35, 0.0, 1.43, -0.2], [-0.14, 1.44, 2.05, 0.0, 1.42, -0.2], 1.0, u)]]);
      sac = 0.012 * golpe(s, t10, 6);
    }
  } else if (k === 1) {
    // ——— four coworkers run in with a lawsuit each; then the claim: the ticket tears into five equal strips ———
    const m0 = mk(0, 1.3), TR = m0 + 0.12, TL = m0 + 0.5;
    X.diner({}); X.apagon(0.8); X.sombra(5, 0, 0.8, 2); X.rejilla(false); X.neon({ txt: 'DINER', color: ROSA, x: 0, y: s < m0 ? 2.95 : 3.05, ancho: 2.5, op: s < m0 ? 0.55 : 0.4 }); X.luz(0, 0, 2.5, -1.2, 0xff3d7f, 1.6, 6);
    const Z = 1.7;
    for (let j = 0; j < 5; j++) { const p = sitio5(j), ella = j === 2, sg = Math.sign(p[0]), lleg = 0.42 + 0.06 * (j % 3), u = s < m0 ? sale(tramo(s, -0.12, lleg)) : 1, anda = s < m0 && !ella ? 1 - tramo(s, lleg - 0.1, lleg + 0.05) : 0;
      G[j] = { x: ella ? 0 : p[0] + sg * 1.9 * (1 - u), z: p[1] + Z, rot: ella ? 0 : lerp(-sg * PI / 2, giro5(j), u), amp: anda, fase: s * 13, qa: 1, qp: ella ? (s < m0 ? 0 : suave(tramo(s, TR, TL))) : (s < m0 ? 0.62 : 1), color: ella ? ORO : 0xf28b82, cq: ella ? 1 : 0.55, color2: ella ? null : AMB, c2q: q(TL - 0.1, 0.25), brillo: 0.25, mandil: 1 }; }
    if (s < m0) {
      X.boleto({ x: 0, y: 2.36, z: Z + 0.3, rx: 0.05, ry: 0.1 * Math.sin(s * 5), rz: 0.05 * Math.sin(s * 9), esc: 0.66, luces: 6, lazo: false }); X.halo({ x: 0, y: 2.36, z: Z + 0.1, esc: 2.2, op: 0.45, color: 0xffb52e }); X.rayos({ x: 0, y: 2.36, z: Z, esc: 2.6, giro: s * 0.6, op: 0.22 });
      [0, 1, 3, 4].forEach((j, i) => { const g = G[j], h = manos(g.x, g.z, g.rot, 0.62, 1), p = bote(0.2 + 0.08 * i, 0.28); X.papel(i, 'demanda', { x: h[0], y: h[1] + 0.05, z: h[2] + 0.06, rx: -0.12, ry: g.rot * 0.5, rz: 0.07 * Math.sin(s * 8 + i * 2), esc: 0.66 * p }); });
      C = dol([0.55, 1.35, 8.6, 0, 1.6, Z], [0.12, 1.6, 7.7, 0, 1.6, Z], 1.2, s); sac = 0.03 * onda(s, 0.35, 0.25);
    } else {
      const E = { x: 0, y: 2.34, z: Z + 0.32, rx: 0, ry: 0, rz: 0, esc: 0.95 };
      for (let j = 0; j < 5; j++) { const u = sale(tramo(s, TR + 0.03 * Math.abs(j - 2), TL + 0.03 * Math.abs(j - 2))), ab = sale(tramo(s, m0 - 0.05, TR)), A = { x: E.x + (j - 2) * (X.TW * E.esc + 0.09 * ab), y: E.y + 0.03 * ab, z: E.z, rx: 0, ry: 0, rz: -0.1 * (j - 2) * ab, esc: E.esc }, p = poseEntre(A, enManos(j, Z, 1), u); p.y += 0.25 * Math.sin(PI * u);
        X.tira(j, p); const h = q(TL, 0.3); X.halo({ x: p.x, y: p.y, z: p.z - 0.14, esc: 1.1, op: 0.3 * h, color: 0xffb52e });
        const l = bote(TL + 0.06 * j, 0.3), pp = sitio5(j); W.rotulo('v' + j, '20%', pp[0] * 1.02, 2.2, pp[1] + Z, Math.min(1, l * 1.4), '#f5b94a', 0.23 * Math.max(0.01, l)); }
      X.halo({ x: 0, y: 2.34, z: Z + 0.2, esc: 2.6, op: 0.8 * golpe(s, TR, 7), color: 0xffe2a8 });
      const a = 0.24 - 0.14 * (s - m0); C = [7.0 * Math.sin(a), 2.3, Z + 7.0 * Math.cos(a) - 0.3 * (s - m0), 0, 1.42, Z]; sac = 0.04 * golpe(s, TR, 9);
    }
  } else if (k === 2) {
    // ——— the court: the five light up (there was a deal); the gavel falls on «void»; two dice on «gambling» ———
    const m0 = mk(0, 1.9), m1 = mk(1, 2.7), m2 = mk(2, 3.3), Z = -0.9, KX = 0.3, KZ = 1.5;
    X.apagon(0.5); X.sombra(5, 0, 0.8, 1); X.foco(0, 0.8, Z + 0.4, 2.6 * (1 - 0.5 * tramo(s, m1, m1 + 0.2)), s < m1 ? 0xbffcf0 : 0xffb4a8);
    const si = q(0.25, 0.5), no = tramo(s, m1, m1 + 0.12), vu = suave(tramo(s, m1 + 0.05, m1 + 0.5));
    const alza = s < m1 ? 0.62 + 0.38 * suave(tramo(s, 0, m0)) + 0.04 * Math.sin(s * 4) - (s > m1 - 0.13 ? Math.pow(tramo(s, m1 - 0.13, m1), 1.6) * 1.04 : 0) : 0.05 * Math.exp(-(s - m1) * 9) * Math.abs(Math.sin((s - m1) * 22));
    if (s < m2 - 0.04) {
      for (let j = 0; j < 5; j++) { const p = sitio5(j), ella = j === 2; G[j] = { x: p[0], z: p[1] + Z, rot: giro5(j), qa: ella ? 1 : 1 - vu, qp: 1 - (ella ? vu : 0), color: s < m1 ? TQ : ella ? ORO : 0x5b6780, cq: s < m1 ? si : 1, brillo: s < m1 ? 0.4 * si : ella ? 0.35 : 0.05, mandil: 1 };
        const fin = { x: (j - 2) * X.TW * 0.95, y: 2.42, z: Z + 0.34, rx: 0, ry: 0, rz: 0, esc: 0.95 }, a = enManos(j, Z, 1), pz = poseEntre(a, fin, vu); X.tira(j, Object.assign(pz, { y: pz.y + 0.2 * Math.sin(PI * vu), tinte: s < m1 ? 0xffffff : 0xffe9b0 })); }
      X.halo({ x: 0, y: 2.42, z: Z + 0.1, esc: 2.4, op: 0.5 * vu, color: 0xffb52e });
      X.mazo({ x: KX, z: KZ, a: Math.max(0, alza), ry: -0.95, esc: 1.0 }); X.tribunal({ x: 0, z: -3.5 }); X.luz(0, 0, 0.7, -2.1, s < m1 ? 0xbfe8ff : 0xff5a4a, 1.5 + 1.5 * golpe(s, m1, 4), 7);
      const gg = golpe(s, m1, 6); X.halo({ x: KX, y: 0.3, z: KZ, esc: 1 + 3.4 * (1 - gg), op: 0.95 * gg, color: 0xff6a5a }); if (s > m1) X.anillo({ x: KX, y: 0.03, z: KZ, esc: 1 + 6 * q(m1, 0.5), op: 0.8 * (1 - tramo(s, m1, m1 + 0.5)), color: 0xff8a7a });
      if (s > m1) X.marca('VOID', { x: 0, y: 1.22, z: Z + 1.5, rz: 0.13, esc: 2.35 * (1 + 0.8 * Math.pow(1 - tramo(s, m1, m1 + 0.14), 2)), op: Math.min(1, tramo(s, m1 - 0.01, m1 + 0.06) * 1.2) });
      C = s < m1 ? dol([1.15, 1.0, 6.9, 0.1, 1.26, 0], [0.45, 1.35, 6.3, 0.08, 1.24, 0], Math.max(1, m1), s) : dol([0.2, 1.5, 6.2, 0.05, 1.22, 0], [-0.1, 1.6, 5.8, 0.05, 1.22, 0], 0.8, s - m1);
      sac = 0.12 * golpe(s, m1, 8);
    } else {
      const u = tramo(s, m2 - 0.04, m2 + 0.5), v = tramo(s, m2, m2 + 0.62), f = 1 - sale(u), f2 = 1 - sale(v);
      X.mazo({ x: 0.5, z: -0.6, a: 0, esc: 1.0 }); X.foco(0, 0, 0.6, 3, 0xffb4a8); X.luz(0, -0.6, 1.4, 1.6, 0xff6a5a, 1.4, 5);
      X.marca('VOID', { x: 0.0, y: 0.03, z: 1.62, rx: -PI / 2, rz: 0.1, esc: 1.55, op: 0.95, suelo: 1 });
      X.dado(0, { x: -0.36 - 1.7 * f, y: 0.24 + 0.62 * Math.abs(Math.sin(u * PI * 1.5)) * f, z: 0.78 + 0.3 * f, rx: 7 * f, ry: 0.5 + 2 * f, rz: 9 * f, esc: 0.48 });
      X.dado(1, { x: 0.36 - 2.4 * f2, y: 0.24 + 0.75 * Math.abs(Math.sin(v * PI * 1.5)) * f2, z: 1.02 + 0.5 * f2, rx: -8 * f2, ry: -0.42 + 3 * f2, rz: PI / 2 + 8 * f2, esc: 0.48 });
      X.halo({ x: 0, y: 0.35, z: 0.7, esc: 2.4, op: 0.5 * golpe(s, m2 + 0.35, 4), color: 0xff6a5a });
      C = dol([0.95, 1.95, 4.35, 0.04, -0.07, 0.75], [0.5, 1.7, 3.95, 0.04, -0.05, 0.75], 1.0, s - m2); sac = 0.03 * golpe(s, m2 + 0.33, 9);
    }
  } else if (k === 3) {
    const m0 = mk(0, 0.8), m1 = mk(1, 1.5), m2 = mk(2, 3.5), td = rs(1, m1 + 1), tg = rs(2, m2 + 0.4), tn = rs(3, m2 + 1.1);
    if (s < m1 - 0.05) {
      // ——— the IRS envelope slams on the same counter ———
      const TI = m0, d = Math.max(0, TI - s) / 0.42, dg = s - TI, gi = golpe(s, TI, 8), b = s > TI ? Math.exp(-dg * 7) * Math.abs(Math.sin(dg * 17)) : 0;
      X.diner({ piso: false }); X.sombra(1.3, 0, 1, 0); X.apagon(0.5 + 0.35 * tramo(s, TI, TI + 0.1)); X.rejilla(false);
      X.neon({ txt: 'DINER', color: ROSA, x: 0, y: 1.22, ancho: 1.25, op: s < TI ? 0.8 : 0.16 }); X.luz(0, 0, 1.5, -1.2, 0xff3d7f, s < TI ? 1.1 : 0.3, 5); X.luz(1, 0, 1.6, 0.9, s < TI ? 0x9db7ff : 0xff5a4a, 0.8 + 5 * gi, 3.5);
      X.boleto({ x: 0.2, y: 1.115, z: -0.16, rx: -0.3, ry: -0.35, rz: -0.03, esc: 0.27, luces: 6, lazo: false }); X.taza({ x: -0.23, z: -0.08, ry: 0.35, esc: 1.12, bote: b, s, dg });
      if (d < 3) X.papel(0, 'irs', { x: 0.0, y: 1.128 + 0.34 * d + 0.04 * d * d + 0.025 * b, z: 0.12 + 0.12 * d, rx: -0.3 + 0.5 * d, ry: 0.06 + 0.4 * d, rz: -0.03 - 0.4 * d, esc: 0.44 });
      if (s > TI && s < TI + 0.4) { const u = tramo(s, TI, TI + 0.4); X.anillo({ x: 0, y: 1.006, z: 0.12, esc: 0.4 + 0.8 * sale(u), op: 0.8 * (1 - u), color: 0xff8a7a }); }
      X.halo({ x: 0, y: 1.12, z: -0.02, esc: 1.2 + 0.6 * (1 - gi), op: 0.7 * gi, color: 0xff6a5a });
      C = s < TI ? dol([-0.25, 1.5, 1.35, 0, 1.13, 0], [-0.1, 1.45, 1.22, 0, 1.12, 0], TI + 0.01, s) : dol([-0.04, 1.42, 1.12, 0, 1.11, 0], [0.08, 1.4, 1.02, 0, 1.115, 0], 0.7, s - TI); sac = 0.022 * gi;
    } else if (s < m2 - 0.05) {
      // ——— after the drawing, 51% leaves for her family in three pieces of 17% ———
      const ts = s - m1, ab = suave(tramo(ts, 0.35, 0.95)), ES = 0.62, FAM = [[10, -0.22, 0.05], [11, 0.42, 0.05], [12, 0.78, -0.85], [13, 1.08, 0.1], [14, 1.5, -0.8]];
      X.apagon(0.75); X.sombra(5, 0, 0.8, 0.5); X.foco(0, 0.8, 0.3, 1.4, 0xffe2b8);
      G[2] = { x: -1.0, z: 0.5, rot: 0.42, qa: 1, qp: 0.12, color: ORO, cq: 1, brillo: 0.3 };
      FAM.forEach(([i, x, z], n) => { const l = q(m1 + 0.72 + 0.09 * n, 0.3); G[i] = { x, z, rot: Math.atan2(-0.3 - x, 4 - z), qa: l, qp: 0.12, color: s > td ? 0xf28b82 : AMB, cq: l, brillo: 0.3 }; });
      // The whole pie hangs in the middle; it splits, 49% stays over her and three 17% pieces fly over each family unit (1 + 2 + 2 people).
      const O = [0.0, 2.3, 0.7], DES = [[-0.98, 2.27, 0.55], [-0.22, 2.3, 0.2], [0.45, 2.36, 0.2], [1.1, 2.3, 0.25]];
      [0, 1, 2, 3].forEach((j) => { const u = suave(tramo(ts, 0.35 + 0.07 * j, 0.95 + 0.09 * j)), c = (X.ANG[j][0] + X.ANG[j][1]) / 2, rc = j ? 0.45 : 0.3, F = DES[j], P = [F[0] - rc * Math.cos(c) * ES, F[1] - rc * Math.sin(c) * ES, F[2]];
        X.trozo(j, { x: lerp(O[0], P[0], u), y: lerp(O[1], P[1], u) + 0.22 * Math.sin(PI * u) + 0.012 * Math.sin(s * 4 + j), z: lerp(O[2], P[2], u), rx: 0.04, ry: 0.1 - 0.1 * u, rz: 0, esc: ES * (1 + 0.25 * (1 - u)), color: j && s > td ? ROJ : null, brillo: j && s > td ? 0.25 + 0.6 * golpe(s, td, 3) : 0.4 });
        if (j) X.halo({ x: F[0], y: F[1], z: F[2] - 0.15, esc: 1.1, op: s > td ? 0.2 + 0.5 * golpe(s, td, 3) : 0.25 * u, color: s > td ? 0xff6a5a : 0xffb52e }); });
      X.halo({ x: 0, y: 2.36, z: 0.4, esc: 2.4, op: 0.2 * (1 - ab) + 0.6 * golpe(ts, 0.35, 5), color: 0xffb52e });
      X.bokeh({ s });
      C = plano(ts, [[0, (u) => dol([-0.75, 2.1, 7.3, 0.03, 1.98, 0.2], [-0.2, 2.25, 6.9, 0.05, 1.98, 0.1], 1.0, u)], [Math.max(1.05, td - m1 - 0.05), (u) => dol([0.95, 2.5, 6.9, 0.08, 1.98, 0.1], [0.45, 2.4, 6.5, 0.06, 1.98, 0.1], 1.4, u)]]); sac = 0.03 * golpe(ts, 0.36, 9) + 0.03 * golpe(s, td, 9);
    } else {
      // ——— the bill: GIFT stamp on «gift», the amount rolls and stops at $158,833 on «$158,000» ———
      const ts = s - m2, u = sale(tramo(s, m2, tn)), v = IMPUESTO * (s >= tn ? 1 : u), gs = golpe(s, tg, 7), gn = golpe(s, tn, 4);
      X.apagon(0.6); X.bokeh({ s, op: 0.26 }); X.sombra(3, 0, 1, 0); X.foco(0, 1, 0, 1.8, 0xffd9c8); X.luz(0, 0.4, 1.6, 1.8, 0xff5a4a, 0.6 + 3 * gs + 2 * gn, 6);
      const sube = bote(m2 - 0.05, 0.35); X.carta({ x: 0, y: 1.16 - 0.8 * (1 - sube), z: 0, rx: -0.1, ry: 0.16 * Math.cos(ts * 1.1), rz: 0.015 * Math.sin(ts * 9) * gs, esc: 0.98, txt: usd(v), trazo: q(tn + 1.02, 0.5) });
      if (s > tg - 0.02) X.marca('GIFT', { x: 0.12, y: 1.4, z: 0.12, rz: 0.16, ry: 0.16 * Math.cos(ts * 1.1), esc: 0.88 * (1 + 1.1 * Math.pow(1 - tramo(s, tg - 0.02, tg + 0.12), 2)), op: tramo(s, tg - 0.02, tg + 0.05) });
      X.halo({ x: 0.1, y: 1.4, z: 0.1, esc: 1.4 + 1.6 * (1 - gs), op: 0.75 * gs, color: 0xff6a5a }); X.halo({ x: 0, y: 1.05, z: 0.1, esc: 2.2, op: 0.6 * gn, color: 0xff6a5a });
      C = plano(s, [[0, () => dol([-0.8, 1.6, 4.0, 0.0, 1.2, 0], [-0.2, 1.36, 3.6, 0.02, 1.2, 0], 1.0, ts)], [tn - 0.04, (w) => dol([0.45, 1.34, 3.3, 0.0, 1.22, 0], [0.2, 1.3, 3.05, 0.0, 1.22, 0], 1.0, w)], [tn + 0.95, (w) => dol([-0.95, 0.86, 2.95, 0.0, 1.16, 0], [-0.45, 0.98, 2.72, 0.0, 1.17, 0], 1.2, w)]]); sac = 0.07 * gs + 0.04 * gn;
    }
  } else if (k === 4) {
    const m0 = mk(0, 1.2), m1 = mk(1, 3.6), m2 = mk(2, 5.6), m3 = mk(3, 6.6);
    if (s < m0 - 0.04) {
      // ——— two people pull at the same ticket ———
      const tira_ = Math.sin(s * 15) * 0.05;
      X.apagon(0.8); X.bokeh({ s }); X.sombra(3, 0, 1, 0); X.foco(0, 1, 0.3, 1.2, 0xffe2b8);
      G[10] = { x: -0.8, z: 0.1, rot: PI / 2 - 0.42, qa: 1, qp: 1, color: AMB, cq: 0.9, brillo: 0.25 }; G[11] = { x: 0.8, z: 0.1, rot: -PI / 2 + 0.42, qa: 1, qp: 1, color: TQ, cq: 0.9, brillo: 0.25 };
      X.boleto({ x: tira_, y: 1.56 + 0.02 * Math.sin(s * 11), z: 0.5, rx: -0.1, ry: 0.06 * Math.sin(s * 15), rz: 0.09 * Math.sin(s * 15 + 0.6), esc: 0.8, luces: 6, lazo: false });
      X.halo({ x: 0, y: 1.56, z: 0.3, esc: 2.2, op: 0.35, color: 0xffb52e });
      C = dol([0.4, 1.5, 4.5, 0, 1.44, 0.2], [0.0, 1.55, 3.95, 0, 1.46, 0.2], 1.1, s); sac = 0.012;
    } else if (s < m1 - 0.04) {
      // ——— the sheet fills in: names, shares, signatures ———
      const ts = s - m0, F = Math.max(1.4, m1 - m0 - 0.3), n = (a, b) => Math.min(4, Math.max(0, Math.floor(4 * tramo(ts, a * F, b * F) + 0.02))), en = sale(tramo(ts, -0.05, 0.28));
      X.apagon(0.8); X.bokeh({ s }); X.sombra(3, 0, 1.2, 0); X.luz(0, -0.8, 2.0, 1.6, 0x5eead4, 1.0, 6);
      const lleno = n(0.62, 1.0) >= 4, br = lleno ? golpe(ts, F, 3) : 0;
      X.hoja({ x: 0.0, y: 1.32 - 1.1 * (1 - en), z: 0, rx: -0.06, ry: -0.3 + 0.24 * tramo(ts, 0, F), rz: -0.03 + 0.2 * (1 - en), esc: 1.0, filas: n(0.08, 0.36), partes: n(0.34, 0.64), firmas: n(0.62, 1.0) });
      X.halo({ x: 0, y: 1.3, z: -0.4, esc: 3.4, op: 0.22 + 0.5 * br, color: 0x5eead4 });
      C = plano(ts, [[0, (u) => dol([0.85, 1.75, 3.7, 0.0, 1.3, 0], [0.35, 1.5, 3.3, 0.0, 1.3, 0], 1.1, u)], [0.6 * F, (u) => dol([-0.5, 1.32, 3.3, 0.0, 1.29, 0], [-0.12, 1.3, 3.04, 0.0, 1.29, 0], 0.9, u)]]);
    } else if (s < m2 - 0.04) {
      // ——— each one gets their own slip ———
      const ts = s - m1, tp = rs(2, m1 + 1.1), PX = [-1.02, -0.36, 0.36, 1.02], PZ = [0.35, -0.1, -0.1, 0.35];
      X.apagon(0.75); X.bokeh({ s }); X.sombra(4, 0, 0.8, 0.5); X.foco(0, 0.8, 0.2, 1.4, 0xbffcf0);
      PX.forEach((x, i) => { const g = Math.atan2(-x, 4.4 - PZ[i]), u = sale(tramo(ts, 0.08 + 0.13 * i, 0.5 + 0.13 * i)), h = manos(x, PZ[i], g, 1, 1); G[10 + i] = { x, z: PZ[i], rot: g, qa: 1, qp: 0.35 + 0.65 * u, color: TQ, cq: u, brillo: 0.4 * u };
        if (u > 0.02) X.papel(i, 'parte', { x: lerp(0, h[0], u), y: lerp(1.75, h[1] + 0.06, u) + 0.32 * Math.sin(PI * u), z: lerp(0.62, h[2] + 0.07, u), rx: -0.22, ry: g * u, rz: (i % 2 ? 1 : -1) * 1.2 * (1 - u), esc: 0.74 * Math.min(1, 0.3 + u) }); X.halo({ x, y: 1.36, z: PZ[i] + 0.3, esc: 1.2, op: 0.5 * golpe(s, tp + 0.13 * i, 4), color: 0x5eead4 }); X.halo({ x, y: 1.3, z: PZ[i] - 0.1, esc: 1.6, op: 0.5 * golpe(ts, 0.5 + 0.13 * i, 4), color: 0x5eead4 }); });
      X.hoja({ x: 0, y: 1.75, z: 0.5, rx: 0.05, ry: 1.1 * tramo(ts, 0.1, 0.5), esc: 0.95 * (1 - suave(tramo(ts, 0.1, 0.5))), filas: 4, partes: 4, firmas: 4 });
      C = plano(s, [[0, () => { const a = -0.24 + 0.2 * ts; return [5.9 * Math.sin(a), 1.8, 0.2 + 5.9 * Math.cos(a), 0, 1.36, 0.1]; }], [tp - 0.04, (u) => dol([0.75, 1.52, 3.75, 0.03, 1.3, 0.1], [0.3, 1.46, 3.4, 0.03, 1.31, 0.1], 0.9, u)]]);
    } else {
      // ——— share after? 19 bundles of $1,000 reach the limit; the 20th goes red and Form 709 lands ———
      const ts = s - m2, t19 = rs(4, m3 + 0.5), t709 = rs(5, m3 + 1.6), n = 19 * tramo(s, m2 + 0.05, Math.max(m3 + 0.1, t19 - 0.25)), PX = 0.5, PZ = 0.55, gx = golpe(s, t19 + 0.12, 5), gf = golpe(s, t709 + 0.05, 7), H = X.FH;
      X.apagon(0.72); X.bokeh({ s, op: 0.26 }); X.sombra(4, 0, 0.8, 0.5); X.foco(0.1, 0.8, 0.3, 1.5, 0xffd9c8); X.luz(0, 0.5, 1.9, 1.6, 0xff5a4a, 0.4 + 3 * gx + 3 * gf, 6);
      G[2] = { x: -0.92, z: -0.05, rot: 0.75, qa: 0.8, qp: 0.75 + 0.2 * Math.sin(s * 9) * (s < t19 ? 1 : 0), color: ORO, cq: 1, brillo: 0.3 }; G[11] = { x: 1.08, z: -0.25, rot: -0.65, qa: s > t19 ? 0 : 0.6, qp: 1, brazos: 0, color: s > t19 + 0.1 ? ROJ : 0x9fb0c8, cq: s > t19 + 0.1 ? 0.8 : 1, brillo: 0.2 };
      for (let i = 0; i < 20; i++) { const li = i < 19 ? m2 + 0.05 + (Math.max(m3 + 0.1, t19 - 0.25) - m2 - 0.05) * (i + 1) / 19 : t19 + 0.12, d = li - s; if (d > 0.3) continue; const u = 1 - Math.max(0, d) / 0.3, y = H * (i + 0.5) + 0.004; X.fajo(i, { x: lerp(-0.55, PX + 0.02 * Math.sin(i * 7), u), y: lerp(1.45, y, u * u) + 0.55 * Math.sin(PI * u) * (1 - u * 0.4), z: lerp(0.3, PZ, u), ry: 0.12 * Math.sin(i * 5) + 1.5 * (1 - u), rz: 1.2 * (1 - u) }); }
      const li = q(m3 - 0.1, 0.3); W.rotulo('lim', '$19,000', PX - 0.62, 19 * H + 0.02, PZ + 0.16, li, s > t19 + 0.1 ? '#f87171' : '#f5b94a', 0.2);
      X.halo({ x: PX, y: 20 * H, z: PZ + 0.1, esc: 1 + 1.6 * (1 - gx), op: 0.9 * gx, color: 0xff6a5a });
      if (s > t709 - 0.25) { const u = tramo(s, t709 - 0.2, t709 + 0.05), b = s > t709 + 0.05 ? Math.exp(-(s - t709 - 0.05) * 7) * Math.abs(Math.sin((s - t709 - 0.05) * 18)) : 0; X.papel(5, 'f709', { x: -0.16, y: 0.72 + 1.7 * (1 - u * u) + 0.05 * b, z: 1.42, rx: -0.14, ry: 0.12, rz: -0.05 + 0.4 * (1 - u), esc: 1.0 }); X.halo({ x: -0.16, y: 0.8, z: 1.3, esc: 2.4, op: 0.7 * gf, color: 0xff6a5a }); }
      C = plano(s, [[0, () => dol([-1.25, 1.75, 4.9, 0.05, 1.0, 0.2], [-0.75, 1.7, 4.7, 0.08, 1.02, 0.2], 1.0, ts)], [m3 - 0.02, (u) => dol([1.35, 1.95, 3.6, 0.18, 1.16, 0.35], [0.95, 1.85, 3.35, 0.18, 1.2, 0.35], 1.2, u)], [t709 - 0.12, (u) => dol([0.35, 1.3, 4.55, 0.0, 0.98, 0.7], [0.1, 1.25, 4.2, 0.0, 0.98, 0.7], 1.6, u)]]); sac = 0.03 * gx + 0.07 * gf;
    }
  } else {
    const m0 = mk(0, 2.0), m1 = mk(1, 4.2), m2 = mk(2, 5.4);
    if (s < m0 - 0.04) {
      // ——— the stocking on the mantel: the scratch ticket pops out ———
      const sw = 0.1 * Math.sin(s * 5.2) * Math.exp(-s * 0.5), up = bote(0.35, 0.4);
      X.navidad({ s }); X.apagon(0.55); X.sombra(2.4, 0, 1.6, 0); X.rejilla(false); X.luz(0, 0.1, 0.7, 1.3, 0xff8a2a, 1.0 + 0.3 * Math.sin(s * 13) + 0.2 * Math.sin(s * 23), 5); X.luz(1, 0.3, 2.4, 1.4, 0xffd9a0, 0.8, 4);
      X.calcetin({ x: -0.1, y: 1.74, z: 0.42, rz: sw, ry: -0.12, esc: 0.98 });
      X.rasca({ x: -0.1 + 0.08 * up, y: 1.4 + 0.52 * up, z: 0.41, rx: -0.04, ry: 0.1 * Math.sin(s * 4), rz: -0.13 * up + sw * 0.6, esc: 0.8, modo: 'SCRATCH' });
      X.halo({ x: 0.0, y: 1.98, z: 0.25, esc: 1.7, op: 0.55 * golpe(s, 0.5, 2.5) + 0.12, color: 0xffd98a });
      C = dol([0.6, 1.95, 3.45, 0.02, 1.68, 0.2], [0.1, 1.78, 3.05, 0.02, 1.7, 0.2], 2.0, s); sac = 0.012 * golpe(s, 0.45, 8);
    } else if (s < m1 - 0.04) {
      // ——— you and the person you'd split it with: the ticket goes from one to the other ———
      const ts = s - m0, u = suave(tramo(ts, 0.5, 1.15)), A = [-0.62, 0.95], B = [0.62, 0.95], ga = 0.62, gb = -0.62, ha = manos(A[0], A[1], ga, 1, 1), hb = manos(B[0], B[1], gb, 1, 1);
      X.navidad({ s }); X.apagon(0.6); X.sombra(3.2, 0, 1, 0.8); X.rejilla(false); X.luz(0, 0, 0.7, 0.6, 0xff8a2a, 1.9 + 0.4 * Math.sin(s * 13), 5); X.luz(1, 0, 2.0, 2.4, 0x9ff5e6, 1.0, 6);
      X.calcetin({ x: -1.15, y: 1.82, z: 0.24, rz: 0.03 * Math.sin(s * 3), esc: 0.8 }); X.calcetin({ x: 1.12, y: 1.82, z: 0.24, rz: 0.03 * Math.sin(s * 3 + 1), esc: 0.8 });
      G[10] = { x: A[0], z: A[1], rot: ga, qa: 1, qp: 1, color: TQ, cq: 1, brillo: 0.4 }; G[11] = { x: B[0], z: B[1], rot: gb, qa: 1, qp: 1, color: AMB, cq: q(m0 + 0.9, 0.35), brillo: 0.35 };
      X.rasca({ x: lerp(ha[0] - 0.02, hb[0] - 0.12, u), y: lerp(ha[1], hb[1], u) + 0.16 + 0.14 * Math.sin(PI * u), z: lerp(ha[2], hb[2], u) + 0.08, rx: -0.12, ry: lerp(0.25, -0.2, u), rz: 0.1 * Math.sin(PI * u), esc: 0.92, modo: 'SCRATCH' });
      X.halo({ x: lerp(ha[0], hb[0], u), y: 1.7, z: 1.3, esc: 1.9, op: 0.2 + 0.4 * onda(ts, 0.5, 0.9), color: 0x5eead4 });
      C = dol([-0.75, 1.72, 4.7, 0.0, 1.38, 0.9], [0.4, 1.66, 4.35, 0.02, 1.4, 0.9], 2.2, ts);
    } else {
      // ——— «Whose money is it?» printed on the silver box; the coin comes down to scratch and stops dead ———
      const ts = s - m1, llega = sale(tramo(s, m1 + 0.15, m2)), gs = golpe(s, m2, 5), Tz = 0.62;
      X.navidad({ s }); X.apagon(0.78); X.sombra(1.4, 0, 1.9, Tz); X.rejilla(false); X.luz(0, 0, 1.1, 1.3, 0xff8a2a, 1.0 + 0.3 * Math.sin(s * 13), 4); X.luz(1, 0.2, 2.2, 1.6, 0xffe6bd, 0.9 + 1.6 * gs, 4);
      X.rasca({ x: 0, y: 1.86, z: Tz, rx: -0.12, ry: 0.1 * Math.cos(ts * 1.2), rz: -0.03, esc: 1.0, modo: 'WHOSE MONEY?' });
      const tem = s > m2 ? 0.012 * Math.exp(-(s - m2) * 5) * Math.sin((s - m2) * 40) : 0;
      X.peseta({ x: lerp(0.5, 0.215, llega) + tem, y: lerp(2.2, 1.645, llega) + 0.008 * Math.sin(s * 6), z: Tz + lerp(0.4, 0.13, llega), rx: -0.25, ry: lerp(1.8, -0.3, llega) + 2 * PI * suave(tramo(s, m2 + 0.7, m2 + 1.45)), rz: 0.3, esc: 0.8 });
      if (s > m2) { X.anillo({ x: 0.215, y: 1.645, z: Tz + 0.12, rx: 0, esc: 0.25 + 0.5 * q(m2, 0.5), op: 0.9 * (1 - tramo(s, m2, m2 + 0.5)), color: 0x5eead4 }); X.halo({ x: 0.1, y: 1.8, z: Tz + 0.05, esc: 1.3, op: 0.65 * gs + 0.14, color: 0x5eead4 }); }
      C = plano(s, [[0, () => dol([0.7, 2.12, 3.15, 0.02, 1.85, Tz], [0.36, 2.0, 2.72, 0.02, 1.85, Tz], 1.2, ts)], [m2 - 0.02, (u) => dol([-0.55, 1.7, 2.62, 0.02, 1.85, Tz], [-0.14, 1.78, 2.48, 0.03, 1.85, Tz], 1.8, u)]]); sac = 0.02 * gs;
    }
  }

  W.multitud(t, { directo: (i) => (G[i] ? Object.assign({ esc: 1 / W.gente[i].esc }, G[i]) : { x: -60, z: -60, esc: 0 }) });
  for (const i in G) { const o = G[i]; if (o.qa) brazos(W.gente[i], o.qa, o.qp == null ? 1 : o.qp); if (o.mandil) X.mandiles[i].visible = true; }
  if (sac > 0.0005) { C = C.slice(); C[0] += sac * Math.sin(s * 83); C[1] += sac * Math.cos(s * 71); }
  W.camara(C[0], C[1], C[2], C[3], C[4], C[5]);
  if (k === 0 && s < 0.7) W.cam.rotateZ(0.09 * (1 - suave(tramo(s, 0, 0.6))));
};

const pildoras = {
  'en-lottery-ticket-tip': pildora3d({
    slug: 'en-lottery-ticket-tip', cuenta: 'en', voz: VOZ_ELEVEN,
    T: { en: { titulo: 'A gift ticket had already won $10 million. Whose money is it?', guion: GUION } },
    sub: { max: 4, largo: 20, sinSuelta: true },
    fijo: () => `<div class="hud i fmt">MONEY, EXPLAINED</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>`,
    cssExtra: CSS, scriptExtra: SCRIPT, escenas: ESCENAS, tres: TRES,
    cola: 0.8, corte2d: 'seco',
    texto: { en: TEXTO }
  })
};
module.exports = { pildoras };
