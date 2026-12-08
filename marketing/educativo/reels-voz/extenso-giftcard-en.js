// Long format (30–45 s) · @finanziapp (US), in 3D (reels-voz/tres.js), series «Money, explained».
// en-gift-card-rules · «This $50 gift card is about to join $27 billion Americans haven't spent.»
// Final, verified script: guiones/2026-12-en-gift-card-rules.md (visual hook, scenes, cuadra(), sources, post, cover).
// To publish Wednesday Dec 9, 2026, 11:00 New York (16:00 UTC).
//
// Sources (checked 8 Dec 2026):
// - Bankrate, press release «Over 2 in 5 U.S. Adults Have at Least One Unused Gift Card, Totaling About $27 Billion», Sept 23,
//   2024, and article «Survey: 43% of Americans Have At Least One Unused Gift Card». Survey by YouGov for Bankrate, online,
//   Aug 19–21, 2024, 2,373 U.S. adults (1,010 with unused gift cards, vouchers or store credit), non-probability sample with quotas
//   and weighting. 43% have at least one unused gift card, gift voucher or store credit, «totaling about $27 billion in outstanding
//   value nationwide»; average among them $244 (median $100); 34% lost money to a gift card misstep, 20% by letting one expire.
//   This is Bankrate's latest edition: no 2025 or 2026 edition was found on Dec 8, 2026.
//   https://www.bankrate.com/f/102997/x/c53caa68d4/gift-card-survey-press-release.pdf · https://www.bankrate.com/credit-cards/news/gift-cards-survey/
// - eCFR, 12 CFR 1005.20 (Regulation E, «Requirements for gift cards and gift certificates»), up to date as of Dec 4, 2026:
//   (e)(2) funds may not expire before «Five years after the date the gift certificate was initially issued, or the date on which
//   funds were last loaded to a store gift card or general-use prepaid card»; (d) a dormancy, inactivity or service fee only if
//   there was no activity «in the one-year period ending on the date on which the fee is imposed», the fee is stated clearly on the
//   card, and «Not more than one … fee is imposed in any given calendar month»; (b) excludes loyalty, award or promotional cards,
//   paper-only certificates, cards not marketed to the public, etc. Implements the Credit CARD Act of 2009 (Pub. L. 111-24, §401).
//   https://www.ecfr.gov/current/title-12/chapter-X/part-1005/subpart-A/section-1005.20
// - NRF, «Affordability Shapes Winter Holiday Shopping, According to NRF Holiday Survey», Oct 20, 2026 (Prosper Insights &
//   Analytics, 8,094 adults, Oct 1–7, ±1.1 pts): «Gift cards remain at the top of consumers' wish lists, with 47%…» (post only).
// No store names or brands on the cards; no politics.
const { pildora3d } = require('./tres');
const { VOZ_NARRADOR } = require('./_comun');
const { cuadra } = require('../reels/_comun');

// ——— checks (guiones/2026-12-en-gift-card-rules.md, «Cuentas a comprobar con cuadra()») ———
const R0 = Math.round, R1 = x => Math.round(x * 10) / 10;
// Bankrate's $27 billion is its own estimate; with ~258–262 million U.S. adults it is what 43% × $244 gives.
cuadra('27.000 M ≈ 43 % × adultos × 244 (258 M)', R0(0.43 * 258e6 * 244 / 1e9), 27);
cuadra('27.000 M ≈ 43 % × adultos × 244 (262 M)', R0(0.43 * 262e6 * 244 / 1e9), 27);
cuadra('1 de cada 5 = 20 %', 1 / 5, 0.2);
cuadra('43 de 100', R0(0.43 * 100), 43);
cuadra('5 años = 60 meses', 5 * 12, 60);
cuadra('comisión: 12 meses sin uso', 12, 12);
cuadra('$50 frente a $27.000 M: una entre 540 millones', R0(27e9 / 50 / 1e6), 540);
cuadra('subida media 187 → 244', R1((244 / 187 - 1) * 100), 30.5);

// ——— what is on screen besides those checks ———
const ABIERTOS = (() => { let s = 11; const r = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  const idx = Array.from({ length: 100 }, (_, i) => i); for (let i = 99; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } return idx.slice(0, 43).sort((a, b) => a - b); })();
cuadra('pantalla: 43 cajones abiertos de 100', ABIERTOS.length, 43);
cuadra('pantalla: 12 meses en el anillo', Array.from({ length: 12 }).length, 12);
// Example in the action scene (labelled «EXAMPLE»): four cards from the drawer.
const EJEMPLO = [25, 50, 20, 100];
cuadra('pantalla: ejemplo de la acción', EJEMPLO.reduce((a, b) => a + b, 0), 195);

const TEXTO = `This $50 gift card is about to join $27 billion Americans haven't spent.

43% of U.S. adults have at least one unused gift card, voucher or store credit, worth $244 on average, and 1 in 5 say they've lost money by letting a card expire (Bankrate survey by YouGov, 2,373 adults, Aug 2024, its latest edition). Gift cards still top holiday wish lists: 47% want one this year (NRF, Oct 2026).

What most people don't know: under the Credit CARD Act and Regulation E (12 CFR 1005.20), the money on a store or bank gift card can't expire sooner than 5 years from the day it was issued or last loaded. A dormancy or inactivity fee is only allowed after 12 months with no use, at most one a month, and only if it's disclosed on the card. Some states protect you even more. Promotional and reward cards ("free $10 with purchase") don't get these rules.

Today: check your drawer and wallet, add up your gift cards, and use them or give them away. Spent on things you'd buy anyway, they free up cash you can move to savings. Giving one this year? Read the back for the expiration date and fees.

Sources: Bankrate/YouGov gift card survey (Sept 23, 2024) · eCFR 12 CFR 1005.20 (as of Dec 4, 2026) · NRF holiday survey (Oct 20, 2026).
Educational only, not financial advice.

#giftcards #holidayshopping #personalfinance #moneytips #savingmoney`;
cuadra('texto: ≤ 1.900 caracteres', TEXTO.length <= 1900, true);
cuadra('texto: 5 hashtags', (TEXTO.match(/#\w+/g) || []).length, 5);

const GUION = [
  [0, 'This *$50* gift card is about to join §{caja}*$27 billion* Americans haven\'t spent.'],
  [1, 'In one survey, §*43%* of adults had an unused card, §{ding}worth *$244* on average.'],
  [2, 'One in five lost money to an *expired* card. §So how long do you really have?'],
  [3, 'By federal law, §store gift card money can\'t expire for *five years* §from the day it was loaded.'],
  [4, 'Fees for not using it? §Only after *a full year*, §one a month at most, §and printed on the card.'],
  [5, 'Today, check your drawer and wallet, §add up your cards, §and use them or give them away. §That frees cash to *save*.'],
  [6, 'Giving one? §Read the back for dates and fees. §{pop}The average stash is *$244*.']
];

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .14em; }
  .vin { background: radial-gradient(130% 80% at 50% 46%, transparent 52%, rgba(3,5,12,.62) 100%),
      linear-gradient(rgba(7,11,22,.92) 0%, rgba(7,11,22,.76) 13%, rgba(7,11,22,.68) 24.5%, rgba(7,11,22,.22) 29.5%, transparent 33%, transparent 76%, rgba(7,11,22,.8) 100%); }
  .rt { position: absolute; left: 50%; top: 1335px; padding: 10px 28px 14px; border-radius: 20px; background: rgba(9,14,27,.9); border: 3px solid #e2e8f0;
    color: #fff; font-size: 58px; line-height: 1.12; font-weight: 900; letter-spacing: -.015em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums;
    box-shadow: 0 10px 40px rgba(0,0,0,.45); text-align: center; }
  .rt.p { font-size: 46px; } .rt.p2 { font-size: 40px; } .rt.g { font-size: 76px; } .rt.g2 { font-size: 64px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #f87171; } .rt.turq { border-color: #5eead4; }
  .rt .a { color: #f5b94a; } .rt .r { color: #f87171; } .rt .t { color: #5eead4; }
  .rt small { display: block; font: 700 26px/1.5 ${MONO}; letter-spacing: .08em; color: #cbd5e1; }
  .nota { position: absolute; left: 70px; top: 1436px; max-width: 820px; font: 600 22px/1.25 ${MONO}; color: #b6c2d4; background: rgba(7,11,22,.84);
    border-radius: 10px; padding: 4px 12px; opacity: 0; }
  .chip { position: absolute; top: 505px; background: rgba(9,14,27,.9); border: 3px solid #cbd5e1; border-radius: 20px; padding: 6px 22px 10px;
    font-variant-numeric: tabular-nums; white-space: nowrap; }
  .chip small { display: block; font: 700 22px/1.35 ${MONO}; letter-spacing: .14em; color: #94a3b8; }
  .chip b { display: block; font-size: 56px; line-height: 1.02; font-weight: 900; color: #fff; letter-spacing: -.01em; }
  .chip.izq { left: 66px; } .chip.der { right: 66px; text-align: right; }
  .chip.amb { border-color: #f5b94a; } .chip.amb b { color: #f5b94a; } .chip.turq { border-color: #5eead4; } .chip.turq b { color: #5eead4; }
`;

// 3D world of this video: a kitchen base cabinet with its drawer pulled out and full of forgotten gift cards, the glowing $50
// card, a wall of 100 drawers, cards (front and back), a 12-month ring, boxes/strips/halos. Everything is switched off at the
// start of each frame (X3.apagar()). The turquoise mannequin (W.heroe) and the savings box (W.caja) come from tres.js.
const SCRIPT = `
const PI = Math.PI, AMBH = 0xf5b94a;
const suave = (x) => x * x * (3 - 2 * x);
function ver(n, s, a, b) { if (!n) return; let p = a < -0.5 ? 1 : rebote(tramo(s, a - 0.1, a + 0.25)); if (b != null) p *= 1 - tramo(s, b - 0.12, b); aparece3(n, p); }
const plano = (s, P) => { let j = 0; while (j + 1 < P.length && s >= P[j + 1][0]) j++; return P[j][1](s - P[j][0], s); };
const orb = (cx, cz, r, h, a0, va, ly, u) => [cx + r * Math.sin(a0 + va * u), h, cz + r * Math.cos(a0 + va * u), cx, ly, cz];
const dol = (A, B, dur, u) => A.map((v, j) => v + (B[j] - v) * Math.min(1.15, u / dur));
const ABIERTOS = ${JSON.stringify(ABIERTOS)};
const EJEMPLO = ${JSON.stringify(EJEMPLO)};
let semillaG = 5; const azarG = () => { semillaG = (semillaG * 1664525 + 1013904223) % 4294967296; return semillaG / 4294967296; };

const X3 = (() => {
  const W = W3, T = W.T, S = W.S, objs = [], sueltos = [];
  const grupo = () => { const g = new T.Group(); g.visible = false; S.add(g); objs.push(g); return g; };
  const mat = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6, metalness: 0.05 }, o || {}));
  const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding; tx.anisotropy = 4; return { c, x: c.getContext('2d'), tx }; };
  const haloTx = (() => { const l = lienzo(256, 256), g = l.x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); l.x.fillStyle = g; l.x.fillRect(0, 0, 256, 256); l.tx.needsUpdate = true; return l.tx; })();
  const malla = (geo, m, x, y, z, padre) => { const o = new T.Mesh(geo, m); o.position.set(x || 0, y || 0, z || 0); o.castShadow = true; o.receiveShadow = true; padre.add(o); return o; };

  // ——— card textures: 8 generic designs (no brands), the gold $50, the grey EXPIRED card and two backs ———
  const COLS = [['#2563eb', '#1e3a8a'], ['#db2777', '#831843'], ['#16a34a', '#14532d'], ['#7c3aed', '#3b0764'], ['#ea580c', '#7c2d12'], ['#0891b2', '#164e63'], ['#dc2626', '#7f1d1d'], ['#64748b', '#1e293b']];
  const IMP = ['$25', '$10', '$50', '$20', '$100', '$15', '$25', '$30'];
  function frente(c1, c2, imp, o) {
    const l = lienzo(512, 320), x = l.x, g = x.createLinearGradient(0, 0, 512, 320); g.addColorStop(0, c1); g.addColorStop(1, c2);
    x.fillStyle = g; x.fillRect(0, 0, 512, 320);
    x.globalAlpha = 0.18; x.fillStyle = '#fff'; for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(420 - i * 30, 60 + i * 12, 120 - i * 14, 0, 2 * PI); x.fill(); } x.globalAlpha = 1;
    // ribbon and bow
    x.fillStyle = o && o.cinta || 'rgba(255,255,255,.85)'; x.fillRect(118, 0, 26, 320); x.fillRect(0, 118, 512, 26);
    x.beginPath(); x.ellipse(104, 120, 40, 22, -0.5, 0, 2 * PI); x.ellipse(158, 120, 40, 22, 0.5, 0, 2 * PI); x.fill();
    x.fillStyle = '#fff'; x.font = '800 34px Inter, sans-serif'; x.textAlign = 'left'; x.fillText('GIFT CARD', 196, 62);
    x.font = '900 ' + (imp.length > 3 ? 120 : 140) + 'px Inter, sans-serif'; x.textAlign = 'right'; x.fillText(imp, 486, 290);
    if (o && o.sello) { x.save(); x.translate(256, 170); x.rotate(-0.3); x.strokeStyle = '#ef4444'; x.lineWidth = 12; x.strokeRect(-200, -52, 400, 104); x.fillStyle = '#ef4444'; x.font = '900 84px Inter, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('EXPIRED', 0, 4); x.restore(); }
    l.tx.needsUpdate = true; return l.tx;
  }
  function dorso(pregunta) {
    const l = lienzo(512, 320), x = l.x; x.translate(512, 320); x.scale(-1, -1); x.fillStyle = '#f1f5f9'; x.fillRect(0, 0, 512, 320); x.fillStyle = '#0f172a'; x.fillRect(0, 26, 512, 48);
    x.textAlign = 'left'; x.fillStyle = '#0f172a';
    if (pregunta) { x.font = '800 32px Inter, sans-serif'; x.fillText('VALID THRU', 34, 150); x.font = '900 110px Inter, sans-serif'; x.fillStyle = '#dc2626'; x.fillText('??/??', 34, 268); }
    else {
      x.fillStyle = '#fde68a'; x.fillRect(18, 90, 300, 44); x.fillStyle = '#0f172a'; x.font = '900 34px Inter, sans-serif'; x.fillText('EXPIRATION', 30, 124); x.fillStyle = '#94a3b8'; for (let i = 0; i < 2; i++) x.fillRect(30, 140 + i * 22, 330 - i * 70, 11);
      x.fillStyle = '#fde68a'; x.fillRect(18, 200, 140, 44); x.fillStyle = '#0f172a'; x.font = '900 34px Inter, sans-serif'; x.fillText('FEES', 30, 234); x.fillStyle = '#94a3b8'; for (let i = 0; i < 3; i++) x.fillRect(30, 250 + i * 22, 400 - i * 90, 11);
    }
    l.tx.needsUpdate = true; return l.tx;
  }
  const lado = mat(0xe5e7eb, { roughness: 0.4 });
  const mCara = (tx, e) => new T.MeshStandardMaterial({ map: tx, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: e == null ? 0.1 : e, roughness: 0.45, metalness: 0.1 });
  const DORSO = mCara(dorso(false)), DORSO_Q = mCara(dorso(true));
  const FRENTES = COLS.map((c, i) => mCara(frente(c[0], c[1], IMP[i])));
  const ORO = mCara(frente('#fbbf24', '#92400e', '$50', { cinta: 'rgba(255,255,255,.95)' }), 0.18);
  const GRIS_EXP = mCara(frente('#94a3b8', '#334155', '$25', { sello: true }), 0.12);
  const matsCarta = (fr, dr) => [lado, lado, fr, dr || DORSO, lado, lado];
  const geoCarta = new T.BoxGeometry(1, 1, 1);
  // design: 0..7 the generic ones, 'oro', 'exp'; back: 'q' for the ??/?? back
  const juegos = {};
  const juego = (d, b) => { const k = d + '|' + (b || ''); return juegos[k] || (juegos[k] = matsCarta(d === 'oro' ? ORO : d === 'exp' ? GRIS_EXP : FRENTES[d % 8], b === 'q' ? DORSO_Q : DORSO)); };
  const cartas = [];
  // carta(o): { x, y, z, rx, ry, rz, esc, d, b }   (rx = PI/2 → upright facing +z)
  function carta(o) {
    let m = cartas.find(c => !c.usada);
    if (!m) { const mesh = new T.Mesh(geoCarta, juego(0)); mesh.castShadow = true; mesh.receiveShadow = true; S.add(mesh); m = { mesh }; cartas.push(m); sueltos.push(mesh); }
    m.usada = true; const c = m.mesh; c.visible = true; c.material = juego(o.d == null ? 0 : o.d, o.b);
    const e = Math.max(0.001, o.esc == null ? 1 : o.esc); c.scale.set(0.86 * e, 0.014 * e, 0.54 * e);
    c.position.set(o.x, o.y, o.z); c.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ');
    return c;
  }

  // ——— kitchen base cabinet with its drawer pulled out; the drawer is full of cards (fixed pile) ———
  const mueble = grupo(), MAD = mat(0x3b2f2a, { roughness: 0.75 }), MAD2 = mat(0x4a3b33, { roughness: 0.7 });
  malla(new T.BoxGeometry(2.9, 0.92, 1.4), MAD, 0, 0.46, -0.7, mueble);
  malla(new T.BoxGeometry(3.1, 0.07, 1.55), mat(0x475569, { roughness: 0.5, metalness: 0.1 }), 0, 0.955, -0.7, mueble);
  malla(new T.BoxGeometry(2.6, 0.36, 0.03), MAD2, 0, 0.32, 0.02, mueble);
  malla(new T.BoxGeometry(0.5, 0.04, 0.04), mat(0x94a3b8, { metalness: 0.7, roughness: 0.3 }), 0, 0.36, 0.06, mueble);
  const cajonG = new T.Group(); mueble.add(cajonG);
  const IN = { w: 2.3, d: 1.25, y0: 0.6 };
  malla(new T.BoxGeometry(IN.w + 0.1, 0.04, IN.d), MAD2, 0, IN.y0, IN.d / 2, cajonG);
  [-1, 1].forEach(sx => malla(new T.BoxGeometry(0.05, 0.24, IN.d), MAD2, sx * (IN.w / 2 + 0.03), IN.y0 + 0.12, IN.d / 2, cajonG));
  malla(new T.BoxGeometry(IN.w + 0.1, 0.24, 0.05), MAD2, 0, IN.y0 + 0.12, 0.02, cajonG);
  malla(new T.BoxGeometry(2.6, 0.3, 0.05), MAD2, 0, IN.y0 + 0.13, IN.d + 0.02, cajonG);
  malla(new T.BoxGeometry(0.5, 0.04, 0.05), mat(0x94a3b8, { metalness: 0.7, roughness: 0.3 }), 0, IN.y0 + 0.16, IN.d + 0.08, cajonG);
  // fixed pile: 46 cards lying in the drawer
  const MONTON = [];
  for (let i = 0; i < 46; i++) { const capa = Math.floor(i / 16); MONTON.push({ x: (azarG() - 0.5) * (IN.w - 0.8), z: 0.35 + azarG() * (IN.d - 0.7), y: IN.y0 + 0.03 + capa * 0.03 + azarG() * 0.02, ry: (azarG() - 0.5) * 2.4, rx: (azarG() - 0.5) * 0.25, rz: (azarG() - 0.5) * 0.25, d: i % 8 }); }
  // mueble(o): { x, z, ry, salto (0..1 the pile jumps), lleno (0..1 how many of the pile) } → returns the pile top y
  function cocina(o) {
    o = o || {}; mueble.visible = true; mueble.position.set(o.x || 0, 0, o.z || 0); mueble.rotation.y = o.ry || 0;
    const n = Math.round(MONTON.length * (o.lleno == null ? 1 : o.lleno)), sal = o.salto || 0;
    for (let i = 0; i < n; i++) { const p = MONTON[i], j = sal * (0.06 + 0.1 * ((i * 7) % 5) / 5);
      const v = new T.Vector3(p.x, p.y + j, p.z).applyEuler(mueble.rotation).add(mueble.position);
      carta({ x: v.x, y: v.y, z: v.z, rx: p.rx + sal * 0.4 * Math.sin(i), ry: p.ry + (o.ry || 0), rz: p.rz, d: p.d }); }
  }
  // point inside the drawer (local x, local z) in world coordinates, at the top of the pile
  function enCajon(lx, lz, dy) { const v = new T.Vector3(lx, IN.y0 + 0.14 + (dy || 0), lz).applyEuler(mueble.rotation).add(mueble.position); return v; }

  // ——— wall of 100 drawers (10 × 10): pared(fn) with fn(i) → { abre 0..1, luz 0..1 } ———
  const paredG = grupo(), FR = mat(0x2a2f3c, { roughness: 0.7 }), FRL = mat(0xf5b94a, { emissive: 0xf5b94a, emissiveIntensity: 0.45, roughness: 0.5 });
  malla(new T.BoxGeometry(4.95, 3.3, 0.5), mat(0x161c2b, { roughness: 0.8 }), 0, 1.85, -0.3, paredG);
  const cajones = [];
  for (let i = 0; i < 100; i++) { const c = i % 10, f = Math.floor(i / 10), x = (c - 4.5) * 0.47, y = 3.3 - f * 0.31;
    const fr = malla(new T.BoxGeometry(0.43, 0.27, 0.06), FR, x, y, 0, paredG); const tirador = malla(new T.BoxGeometry(0.12, 0.025, 0.03), mat(0x94a3b8, { metalness: 0.6 }), 0, -0.04, 0.045, fr);
    cajones.push({ fr, x, y }); }
  function pared(fn) { paredG.visible = true; cajones.forEach((c, i) => { const r = fn(i) || {}; const a = r.abre || 0; c.fr.position.z = 0.03 + 0.34 * a; c.fr.material = (r.luz || 0) > 0.3 ? FRL : FR;
    if (a > 0.05) carta({ x: c.x + 0.02 * Math.sin(i), y: c.y + 0.06 + 0.06 * a, z: c.fr.position.z - 0.17, rx: PI / 2 - 0.35, ry: 0.15 * Math.sin(i * 3), esc: 0.4, d: i % 8 }); }); }

  // ——— generic boxes (lit) and glowing strips (unlit), halos ———
  const geoU = new T.BoxGeometry(1, 1, 1), cajas = [], brillos = [];
  let nc = 0, nb = 0;
  function bloque(o) {
    if (nc >= cajas.length) { const m = new T.Mesh(geoU, mat(0xffffff, { transparent: true })); m.castShadow = true; m.receiveShadow = true; S.add(m); cajas.push(m); sueltos.push(m); }
    const m = cajas[nc++], mt = m.material, op = o.op == null ? 1 : o.op; m.visible = op > 0.01;
    mt.color.set(o.color || '#e2e8f0'); mt.emissive.set(o.color || '#e2e8f0').multiplyScalar(o.brillo == null ? 0.15 : o.brillo); mt.opacity = op; mt.depthWrite = op > 0.99;
    m.position.set(o.x, o.y, o.z); m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); m.scale.set(Math.max(0.001, o.w), Math.max(0.001, o.h), Math.max(0.001, o.d));
    return m;
  }
  function brillo(o) {
    if (nb >= brillos.length) { const m = new T.Mesh(geoU, new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, toneMapped: false })); S.add(m); brillos.push(m); sueltos.push(m); }
    const m = brillos[nb++], op = o.op == null ? 1 : o.op; m.visible = op > 0.01; m.material.color.set(o.color || '#ffffff'); m.material.opacity = op; m.material.depthWrite = op > 0.99;
    m.position.set(o.x, o.y, o.z); m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); m.scale.set(Math.max(0.001, o.w), Math.max(0.001, o.h), Math.max(0.001, o.d));
    return m;
  }
  const halos = Array.from({ length: 5 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: haloTx, color: 0xffffff, blending: T.AdditiveBlending, depthWrite: false, transparent: true })); s.visible = false; S.add(s); sueltos.push(s); return s; });
  let nh = 0;
  function halo(o) { if (nh >= halos.length) return; const s = halos[nh++]; s.visible = (o.op || 0) > 0.01; s.position.set(o.x, o.y, o.z); s.scale.setScalar(o.esc || 1); s.material.opacity = o.op || 0; s.material.color.set(o.color || '#ffffff'); }
  const luzOro = new T.PointLight(0xfbbf24, 0, 6, 1.6); S.add(luzOro);
  function oroLuz(x, y, z, i) { luzOro.position.set(x, y, z); luzOro.intensity = i; }

  function apagar() { objs.forEach(g => { g.visible = false; }); sueltos.forEach(m => { m.visible = false; }); cartas.forEach(c => { c.usada = false; }); nc = 0; nb = 0; nh = 0; luzOro.intensity = 0; }
  return { carta, cocina, enCajon, pared, bloque, brillo, halo, oroLuz, apagar };
})();
W3.X = X3;

// The cards that rain into the drawer in the hook (lx, lz inside the drawer, when they land) — the gold one lands at ORO_T.
const ORO_T = 0.55, CAE = 0.5;
const LLUVIA = Array.from({ length: 14 }, (_, i) => ({ t: 0.18 + 0.13 * i + (i % 3) * 0.04, lx: -0.9 + ((i * 0.61) % 1.8), lz: 0.35 + ((i * 0.37) % 0.6), d: (i * 3) % 8, ry: i * 1.3 }));
`;

// 2D layer: chips at the top (y ≈ 505), 2–4 word labels in the lower-middle third (y ≈ 1.335), a small note at the bottom left.
const nota = (txt) => `<div class="nota">${txt}</div>`;
const rt = (cls, html, top) => `<div class="rt ${cls}" data-t="translateX(-50%)"${top ? ` style="top:${top}px"` : ''}>${html}</div>`;
const ESCENAS = [
  // 0 · Hook: the gold $50 card is already falling into a drawer full of forgotten cards; the counter runs to $27 BILLION.
  { html: () => `<div class="chip izq amb"><small>THIS CARD</small><b>$50</b></div>
      <div class="chip der amb"><small>UNUSED · U.S.</small><b class="c">$0</b></div>
      ${rt('amb g2', '<span class="a">$27 BILLION</span> UNUSED')}
      ${nota('Bankrate/YouGov survey, Aug 2024 (latest)<br>unused gift cards, vouchers & store credit · estimate')}`,
    anim: function (s, e, el) {
      const r = el.querySelectorAll('.rt'), ch = el.querySelectorAll('.chip'), u = sale(tramo(s, 0, 1.35));
      const v = 27e9 * u; ch[1].querySelector('.c').textContent = u >= 1 ? '$27B' : '$' + Math.round(v).toLocaleString('en-US');
      const fin_ = s >= 1.35 ? Math.exp(-(s - 1.35) * 5) : 0; ch[1].style.transform = 'scale(' + (1 + 0.2 * fin_) + ')'; ch[1].style.transformOrigin = '100% 0';
      ch[1].style.boxShadow = '0 0 ' + Math.round(60 * fin_) + 'px rgba(245,185,74,' + (0.9 * fin_).toFixed(2) + ')';
      ver(r[0], s, 0.5); el.querySelector('.nota').style.opacity = 1;
    } },
  // 1 · 43 of 100 drawers in a wall slide open (amber); on {ding} one opens close and shows its stack: «$244 AVG».
  { html: () => `${rt('amb', '<span class="a">43%</span> HAVE ONE')}${rt('amb g2', 'AVG <span class="a">$244</span>')}
      ${nota('Bankrate/YouGov, 2,373 U.S. adults, Aug 19–21, 2024<br>average among those with unused cards')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.0, m1 = M[1] != null ? M[1] : 3.3, r = el.querySelectorAll('.rt');
      ver(r[0], s, m0 + 0.3, m1 - 0.05); ver(r[1], s, m1 + 0.1); ver(el.querySelector('.nota'), s, 0.3); } },
  // 2 · Five cards stand in a row; one turns grey «EXPIRED» and falls. Then the gold card flips: «VALID THRU ??/??».
  { html: () => `${rt('roja p', '<span class="r">1 IN 5</span> LOST MONEY TO IT')}${rt('turq', 'HOW <span class="t">LONG?</span>')}
      ${nota('Bankrate/YouGov, Aug 2024: 20% of U.S. adults<br>lost money by letting a gift card expire')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 2.9, r = el.querySelectorAll('.rt');
      ver(r[0], s, 0.7, m0 - 0.05); ver(r[1], s, m0 + 0.3); ver(el.querySelector('.nota'), s, 0.5, m0); } },
  // 3 · The gold card upright; a turquoise timeline of 5 year blocks lights up from it: «5 YEARS, AT LEAST».
  { html: () => `${rt('turq g2', 'MONEY: <span class="t">5+ YEARS</span>')}${rt('amb p', 'FROM THE <span class="a">LAST LOAD</span>')}
      ${nota('Credit CARD Act 2009 · 12 CFR 1005.20(e): funds expire<br>no sooner than 5 yrs from issue or last load')}`,
    anim: function (s, e, el) { const R5 = e.seg[0].res && e.seg[0].res[0], m1 = R5 ? R5.ini : 2.8, M = e.seg[0].marcas, m2 = M[1] != null ? M[1] : 4.0, r = el.querySelectorAll('.rt');
      ver(r[0], s, m1 + 0.1, m2 - 0.05); ver(r[1], s, m2 + 0.1); ver(el.querySelector('.nota'), s, 0.3); } },
  // 4 · Card on a plinth inside a 12-month ring: the months light up, then one red fee a month, then the back with «FEES».
  { html: () => `${rt('amb', 'NO FEE FOR <span class="a">12 MONTHS</span>')}${rt('roja p', 'MAX <span class="r">1 FEE</span> A MONTH')}${rt('amb p', 'MUST BE <span class="a">ON THE CARD</span>')}
      ${nota('12 CFR 1005.20(d) · Some states protect you more<br>Promo & reward cards are not covered')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.4, m1 = M[1] != null ? M[1] : 2.9, m2 = M[2] != null ? M[2] : 4.2, r = el.querySelectorAll('.rt');
      ver(r[0], s, m0 + 0.2, m1 - 0.05); ver(r[1], s, m1 + 0.05, m2 - 0.05); ver(r[2], s, m2 + 0.1); ver(el.querySelector('.nota'), s, 0.4); } },
  // 5 · Action: the drawer again, the mannequin; four cards fly out and add up (EXAMPLE $195); then cash to the savings box.
  { html: () => `<div class="chip izq turq"><small>EXAMPLE · YOUR CARDS</small><b class="c">$0</b></div>
      ${rt('turq', 'USE IT <span class="t">OR GIFT IT</span>')}${rt('turq', 'CASH <span class="t">→ SAVINGS</span>')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.8, m1 = M[1] != null ? M[1] : 3.0, m2 = M[2] != null ? M[2] : 5.0, r = el.querySelectorAll('.rt'), ch = el.querySelector('.chip');
      let tot = 0; EJEMPLO_P.forEach((v, i) => { if (s >= m0 + 0.15 + 0.22 * i + 0.4) tot += v; }); ch.querySelector('.c').textContent = '$' + tot;
      ver(ch, s, m0); ver(r[0], s, m1 + 0.1, m2 - 0.05); ver(r[1], s, m2 + 0.1); } },
  // 6 · Close: the gold card flips to its back (EXPIRATION · FEES glow amber); on {pop} the drawer from above: «$244». Hard cut.
  { html: () => `${rt('amb p', 'CHECK THE <span class="a">BACK</span>')}${rt('turq g', 'AVG STASH <span class="t">$244</span>')}
      ${nota('Bankrate/YouGov, Aug 2024 · average among U.S. adults<br>with unused gift cards, vouchers or store credit')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 0.8, m1 = M[1] != null ? M[1] : 2.4, r = el.querySelectorAll('.rt');
      ver(r[0], s, m0 + 0.1, m1 - 0.05); ver(r[1], s, m1 + 0.05); ver(el.querySelector('.nota'), s, m1 + 0.2); } }
];

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar();
  const D = e.fin - e.ini, M = e.seg.flatMap(g => g.marcas);
  const mk = (j, def) => (M[j] != null ? M[j] : def);
  const q = (a, d) => sale(tramo(s, a, a + (d || 0.45)));
  const bote = (a, d) => rebote(tramo(s, a, a + (d || 0.35)));
  const cam = (C) => W.camara(C[0], C[1], C[2], C[3], C[4], C[5]);
  const TQ = '#5eead4', AMB = '#f5b94a', ROJ = '#f87171', BLANCO = '#e2e8f0';
  let directo = () => ({ x: -60, z: -60, esc: 0 });

  if (k === 0) {
    // ——— the hook: the gold card falls into the drawer (already in the air on frame 0), cards keep raining in ———
    const golpe = s > ORO_T ? Math.exp(-(s - ORO_T) * 7) : 0;
    X.cocina({ salto: golpe * Math.abs(Math.sin((s - ORO_T) * 22)) });
    LLUVIA.forEach((c, i) => {
      const u = tramo(s, c.t - CAE, c.t); if (s < c.t - CAE) return;
      const p = X.enCajon(c.lx, c.lz, 0.02 + 0.004 * i);
      const dy = s < c.t ? 2.2 * (1 - u * u) : 0.06 * Math.exp(-(s - c.t) * 12) * Math.abs(Math.sin((s - c.t) * 25));
      X.carta({ x: p.x + (s < c.t ? 0.3 * (1 - u) * Math.sin(i) : 0), y: p.y + dy, z: p.z, rx: s < c.t ? 1.4 * (1 - u) * (i % 2 ? 1 : -1) : 0.05, ry: c.ry + (s < c.t ? 3 * (1 - u) : 0), rz: s < c.t ? 0.8 * (1 - u) : 0, d: c.d });
    });
    // gold card: from y +0.95 above the pile at s=0 (u0 = 0.35 of its fall), spinning; lands at ORO_T with a flash
    const P = X.enCajon(0.1, 0.62, 0.08), u = tramo(s, ORO_T - 0.85, ORO_T), cae = s < ORO_T;
    const dy = cae ? 1.1 * (1 - u * u) : 0.12 * Math.exp(-(s - ORO_T) * 9) * Math.abs(Math.sin((s - ORO_T) * 20));
    const brilla = 0.6 + 0.4 * Math.sin(s * 9);
    X.carta({ x: P.x, y: P.y + dy, z: P.z, rx: cae ? 0.9 * (1 - u) : 0, ry: cae ? -0.4 + 4.2 * (1 - u) : -0.4, rz: cae ? 0.6 * (1 - u) : 0, esc: 1.25, d: 'oro' });
    X.oroLuz(P.x, P.y + dy + 0.5, P.z + 0.3, 1.0 * brilla);
    if (s > ORO_T && s < ORO_T + 0.45) X.halo({ x: P.x, y: P.y + 0.1, z: P.z, esc: 2.2, op: 0.35 * Math.sin(PI * tramo(s, ORO_T, ORO_T + 0.45)), color: '#fde68a' });
    // on {caja} «$27 billion»: the big amber stamp floats over the drawer
    const m0 = Math.max(mk(0, 1.8), 1.5);
    if (s > m0 && s < m0 + 0.45) X.halo({ x: 0, y: 1.6, z: 0.6, esc: 4, op: 0.3 * Math.sin(PI * tramo(s, m0, m0 + 0.45)), color: '#fde68a' });
    // camera: close dolly following the falling card → crane up over the overflowing drawer → low sweep across the drawer
    const C = plano(s, [
      [0, (u) => dol([1.0, 2.45, 3.0, 0.05, 0.75, 0.65], [0.55, 2.2, 2.55, 0.1, 0.7, 0.65], 1.3, u)],
      [1.3, (u) => [0.9 * Math.sin(0.3 + 0.35 * u), 3.3 + 0.35 * u, 0.6 + 1.6 * Math.cos(0.3 + 0.35 * u), 0, 0.85, 0.6]],
      [Math.max(m0 + 1.3, 3.1), (u) => dol([-1.9, 2.0, 2.7, 0.1, 0.65, 0.6], [-1.3, 1.85, 2.3, 0.3, 0.65, 0.6], 2.4, u)]
    ]);
    const sh = 0.05 * golpe;
    cam([C[0] + sh * Math.sin(s * 83), C[1] + sh * Math.cos(s * 71), C[2], C[3], C[4], C[5]]);
  } else if (k === 1) {
    // ——— 43 of 100 drawers open (amber) on «43%»; on {ding} close-up of one open drawer with its stack ———
    const m0 = mk(0, 1.0), m1 = mk(1, 3.3);
    const ab = new Set(ABIERTOS);
    if (s < m1 - 0.1) {
      X.pared((i) => { if (!ab.has(i)) return { abre: 0 }; const t0 = m0 + 0.02 * ABIERTOS.indexOf(i); const p = rebote(tramo(s, t0, t0 + 0.3)); return { abre: p, luz: p }; });
      if (s > m0 && s < m0 + 1.2) X.halo({ x: 0, y: 1.9, z: 0.6, esc: 7, op: 0.25 * Math.sin(PI * tramo(s, m0, m0 + 1.2)), color: '#fde68a' });
      cam(plano(s, [
        [0, (u) => dol([2.4, 1.3, 7.6, 0, 1.9, 0], [1.6, 1.5, 7.0, 0, 1.9, 0], 1.2, u)],
        [m0, (u) => orb(0, 0, 7.2 - 0.6 * u, 1.9, -0.25, 0.18, 1.9, u)]
      ]));
    } else {
      // the cabinet drawer close: a fan of cards rises from the pile
      X.cocina({});
      const pa = q(m1 - 0.05, 0.5);
      for (let i = 0; i < 6; i++) { const p = X.enCajon(-0.35 + 0.14 * i, 0.7, 0.05 + 0.32 * pa); X.carta({ x: p.x, y: p.y + 0.04 * i * pa, z: p.z - 0.05 * i, rx: PI / 2 * 0.75 * pa, ry: 0.0, rz: (i - 2.5) * 0.14 * pa, d: (i * 5) % 8 }); }
      W.rotulo('a244', '$244', 0, 1.45, 0.65, Math.min(1, 1.4 * bote(m1 + 0.05, 0.3)), AMB, 0.22);
      if (s > m1 && s < m1 + 0.45) X.halo({ x: 0, y: 1.0, z: 0.7, esc: 2.5, op: 0.3 * Math.sin(PI * tramo(s, m1, m1 + 0.45)), color: '#fde68a' });
      cam(orb(0, 0.65, 2.5 - 0.3 * tramo(s, m1, D), 1.6, -0.5, 0.35, 0.95, s - m1));
    }
  } else if (k === 2) {
    // ——— five cards upright in a row: the middle one turns grey «EXPIRED» and tips over; on «So how long» the gold one flips ———
    const m0 = mk(0, 2.9);
    if (s < m0 - 0.05) {
      for (let i = 0; i < 5; i++) {
        const x = (i - 2) * 0.95, exp = i === 2, cae = exp ? suave(tramo(s, 1.0, 1.6)) : 0, gr = exp && s > 0.7;
        X.carta({ x, y: 0.33 + 0.02 * Math.sin(s * 2 + i) - 0.3 * cae, z: -0.2 * cae, rx: PI / 2 - 1.45 * cae, ry: 0.12 * Math.sin(i), esc: 1.2, d: gr ? 'exp' : [0, 4, 2, 1, 5][i] });
      }
      X.brillo({ x: 0, y: 0.01, z: 0.1, w: 4.8, h: 0.01, d: 0.05, color: '#334155' });
      if (s > 0.7 && s < 1.2) X.halo({ x: 0, y: 0.4, z: 0.2, esc: 2.8, op: 0.6 * Math.sin(PI * tramo(s, 0.7, 1.2)), color: '#fca5a5' });
      cam(plano(s, [
        [0, (u) => dol([2.9, 0.75, 3.4, 0, 0.35, 0], [1.9, 0.6, 3.0, 0, 0.35, 0], 1.1, u)],
        [1.1, (u) => orb(0, 0, 2.6 - 0.2 * u, 1.3, -0.35, -0.3, 0.2, u)]
      ]));
    } else {
      const fl = suave(tramo(s, m0 + 0.05, m0 + 0.6));
      X.carta({ x: 0, y: 0.75, z: 0, rx: PI / 2, ry: PI * fl, esc: 1.3, d: 'oro', b: 'q' });
      X.oroLuz(0, 1.2, 0.9, 0.7);
      X.halo({ x: 0, y: 0.75, z: -0.15, esc: 2.2, op: 0.2, color: '#fde68a' });
      cam(orb(0, 0, 3.1 - 0.3 * tramo(s, m0, D), 0.95, 0.3, -0.25, 0.72, s - m0));
    }
  } else if (k === 3) {
    // ——— the gold card upright at the start of a turquoise timeline of 5 year blocks ———
    const R5 = e.seg[0].res && e.seg[0].res[0], m0 = mk(0, 1.0), m1 = R5 ? R5.ini : 2.8, m2 = mk(1, 4.0);
    const CX = -2.2;
    X.carta({ x: CX, y: 0.55, z: 0, rx: PI / 2, ry: 0.35, esc: 1.4, d: 'oro' });
    X.oroLuz(CX, 1.0, 0.8, 0.7);
    W.rotulo('ld', 'LOADED', CX, 0.08, 0.55, q(0.2, 0.3) * (1 - q(m1, 0.3)), BLANCO, 0.14);
    for (let i = 0; i < 5; i++) {
      const t0 = m0 + 0.35 * i, p = q(t0, 0.35), on = s > m1 - 0.1 ? 1 : 0.35, x = CX + 0.9 + 0.95 * i;
      X.bloque({ x, y: 0.12 * p, z: 0, w: 0.85, h: 0.24 * p, d: 0.6, color: TQ, brillo: 0.15 + 0.45 * on, op: Math.min(1, 2 * p) });
      W.rotulo('y' + i, 'YEAR ' + (i + 1), x, 0.42, 0.2, p * (1 - q(m1 + 0.6, 0.3)), TQ, 0.15);
    }
    X.brillo({ x: CX + 0.45 + 2.4 * q(m0, 2.0), y: 0.02, z: 0.45, w: 4.8 * q(m0, 2.0), h: 0.02, d: 0.04, color: TQ });
    W.rotulo('5y', '5 YEARS', CX + 2.8, 0.85, 0.1, Math.min(1, 1.4 * bote(m1, 0.35)), TQ, 0.2);
    if (s > m1 && s < m1 + 0.45) X.halo({ x: CX + 2.8, y: 0.4, z: 0.2, esc: 5, op: 0.45 * Math.sin(PI * tramo(s, m1, m1 + 0.45)), color: TQ });
    cam(plano(s, [
      [0, (u) => dol([CX + 1.3, 1.0, 2.6, CX + 0.2, 0.5, 0], [CX + 1.7, 1.1, 2.9, CX + 0.7, 0.5, 0], 1.2, u)],
      [Math.min(m0 + 0.8, 2.2), (u) => dol([CX - 0.6, 1.5, 3.6, CX + 1.6, 0.4, 0], [CX + 0.6, 1.6, 4.1, CX + 2.4, 0.4, 0], 2.0, u)],
      [Math.max(m2 - 0.2, m1 + 0.9), (u) => orb(CX, 0, 2.6 - 0.15 * u, 1.05, 0.5, -0.35, 0.5, u)]
    ]));
  } else if (k === 4) {
    // ——— 12-month ring around the card on its plinth; a red fee drops once a month; then the back with «FEES» ———
    const m0 = mk(0, 1.4), m1 = mk(1, 2.9), m2 = mk(2, 4.2);
    X.bloque({ x: 0, y: 0.3, z: 0, w: 1.3, h: 0.6, d: 0.9, color: '#1e293b', brillo: 0.05 });
    const fl = suave(tramo(s, m2 + 0.05, m2 + 0.55));
    X.carta({ x: 0, y: 0.62 + 0.35 * Math.sin(PI * fl), z: 0, rx: 0, rz: PI * fl, ry: 0.25 + 0.1 * Math.sin(s), esc: 1.25, d: 'oro' });
    X.oroLuz(0, 1.3, 0.6, 0.6);
    const R = 1.35;
    for (let i = 0; i < 12; i++) {
      const a = -PI / 2 + (i / 12) * 2 * PI, on = q(m0 - 0.2 + 0.1 * i, 0.15);
      X.bloque({ x: R * Math.cos(a), y: 0.06, z: R * Math.sin(a), w: 0.5, h: 0.1, d: 0.28, ry: -a, color: on > 0.5 ? AMB : '#334155', brillo: 0.1 + 0.4 * on });
    }
    // one red fee a month: a coin that drops at m1 and one more a beat later (month 13 and 14)
    for (let j = 0; j < 2; j++) { const t0 = m1 + 0.05 + 0.55 * j, u = tramo(s, t0, t0 + 0.35); if (u <= 0) continue;
      X.bloque({ x: 1.0 + 0.35 * j, y: 0.95 * (1 - u * u) + 0.08, z: 0.65, w: 0.22, h: 0.06, d: 0.22, color: '#ef4444', brillo: 0.4, ry: s * 2 }); }
    W.rotulo('fee', '-$', 1.15, 0.45, 0.7, q(m1 + 0.1, 0.3) * (1 - q(m2, 0.3)), ROJ, 0.14);
    if (s > m2 + 0.4 && s < m2 + 0.9) X.halo({ x: 0, y: 0.8, z: 0, esc: 3, op: 0.5 * Math.sin(PI * tramo(s, m2 + 0.4, m2 + 0.9)), color: '#fde68a' });
    cam(plano(s, [
      [0, (u) => orb(0, 0, 3.4 - 0.3 * u, 2.2, 0.6, 0.35, 0.4, u)],
      [Math.min(m1, 3.0), (u) => orb(0, 0, 2.6, 1.3, 1.1, 0.3, 0.5, u)],
      [m2, (u) => [0.3 + 0.25 * u, 2.25 - 0.1 * u, 1.55 - 0.1 * u, 0, 0.62, 0]]
    ]));
  } else if (k === 5) {
    // ——— action: the drawer, the turquoise mannequin; four cards fly up onto the counter top and add up; cash → savings box ———
    const m0 = mk(0, 1.8), m1 = mk(1, 3.0), m2 = mk(2, 5.0);
    X.cocina({ lleno: 1 - 0.1 * q(m0, 0.8) });
    W.heroe({ x: 2.0, z: 0.7, gira: -1.35, luz: 0.85, senala: q(0.3, 0.4) });
    const DIS = [0, 2, 3, 4];
    EJEMPLO_P.forEach((v, i) => {
      const t0 = m0 + 0.15 + 0.22 * i, u = sale(tramo(s, t0, t0 + 0.4)); if (s < t0) return;
      const a = X.enCajon(-0.6 + 0.4 * i, 0.6, 0), bx = -1.05 + 0.7 * i, by = 1.0, bz = -0.55;
      const usa = q(m1 + 0.1 + 0.12 * i, 0.4);
      X.carta({ x: lerp(a.x, bx, u), y: lerp(a.y, by, u) + 0.6 * Math.sin(PI * u) + 0.25 * usa, z: lerp(a.z, bz, u), rx: PI / 2 * 0.85 * u, ry: 0, rz: 0, esc: 0.7 * (1 - 0.6 * q(m2 - 0.2, 0.4)), d: DIS[i] });
      W.rotulo('v' + i, '$' + v, bx, by + 0.5, bz, u * (1 - q(m2 - 0.2, 0.3)), TQ, 0.15);
    });
    // cash to savings: green bills from the cards to the turquoise box
    const SX = -2.2, SZ = 1.0;
    W.caja({ x: SX, z: SZ, rot: -0.4, luz: 0.4 + 0.6 * q(m2 + 0.6, 0.3), op: q(m2 - 0.4, 0.4), item: { y: 0.1 + 0.35 * q(m2 + 0.3, 0.8), op: q(m2 + 0.3, 0.3), color: '#22c55e' } });
    for (let i = 0; i < 6; i++) { const t0 = m2 + 0.05 + 0.1 * i, u = tramo(s, t0, t0 + 0.5); if (u <= 0 || u >= 1) continue;
      X.bloque({ x: lerp(-0.5 + 0.2 * i, SX, u), y: 1.2 + 0.8 * Math.sin(PI * u) - 0.6 * u, z: lerp(-0.5, SZ, u), w: 0.3, h: 0.02, d: 0.15, color: '#22c55e', brillo: 0.35, ry: i + s * 3 }); }
    W.rotulo('sv', 'SAVINGS', SX + 0.4, 1.3, SZ, q(m2 + 0.2, 0.3), TQ, 0.24);
    if (s > m2 + 0.6 && s < m2 + 1.05) X.halo({ x: SX, y: 0.6, z: SZ, esc: 3.4, op: 0.55 * Math.sin(PI * tramo(s, m2 + 0.6, m2 + 1.05)), color: TQ });
    cam(plano(s, [
      [0, (u) => dol([-2.2, 1.9, 4.6, 0.7, 0.95, 0.3], [-1.6, 1.8, 4.9, 0.9, 0.95, 0.3], 2.0, u)],
      [Math.max(m0 - 0.1, 1.2), (u) => orb(0, -0.2, 3.3 - 0.2 * u, 1.9, 0.15, 0.25, 0.95, u)],
      [m2 - 0.15, (u) => dol([-3.4, 2.0, 4.6, -1.2, 0.75, 0.5], [-3.0, 1.9, 4.1, -1.9, 0.7, 0.8], 2.4, u)]
    ]));
  } else {
    // ——— close: the gold card flips to its back (EXPIRATION · FEES glow amber); on {pop} the drawer from above, «$244». Cut. ———
    const m0 = mk(0, 0.8), m1 = mk(1, 2.4);
    if (s < m1 - 0.02) {
      const fl = suave(tramo(s, m0 - 0.2, m0 + 0.35));
      X.carta({ x: 0, y: 0.8, z: 0, rx: PI / 2, ry: PI * fl + 0.1 * Math.sin(s * 1.5), esc: 1.3, d: 'oro' });
      X.oroLuz(0, 1.3, 1.0, 0.6);
      cam(dol([-0.9, 1.05, 2.9, 0, 0.8, 0], [-0.5, 0.95, 2.5, 0, 0.8, 0], 2.5, s));
    } else {
      X.cocina({ salto: 0.5 * Math.exp(-(s - m1) * 8) });
      const p = X.enCajon(0.1, 0.62, 0.08);
      X.carta({ x: p.x, y: p.y, z: p.z, ry: -0.4, esc: 1.25, d: 'oro' });
      X.oroLuz(p.x, p.y + 0.5, p.z + 0.3, 0.8);
      W.rotulo('f244', '$244', 0, 1.3, 0.6, Math.min(1, 1.4 * bote(m1 + 0.02, 0.3)), TQ, 0.28);
      if (s > m1 && s < m1 + 0.45) X.halo({ x: 0, y: 1.2, z: 0.6, esc: 5, op: 0.6 * Math.sin(PI * tramo(s, m1, m1 + 0.45)), color: TQ });
      cam([0.8 * Math.sin(0.5 + 0.3 * (s - m1)), 3.6 - 0.2 * (s - m1), 0.6 + 2.0 * Math.cos(0.5 + 0.3 * (s - m1)), 0, 0.8, 0.6]);
    }
  }
  W.multitud(t, { directo });
};

const pildoras = {
  'en-gift-card-rules': pildora3d({
    slug: 'en-gift-card-rules', cuenta: 'en',
    T: { en: { titulo: 'Americans are sitting on $27 billion in unused gift cards', guion: GUION } },
    voz: { ...VOZ_NARRADOR, en: { ...VOZ_NARRADOR.en, tempo: 1.17, pausaMax: 0.26 } },
    sub: { max: 4, largo: 20, sinSuelta: true },
    fijo: () => `<div class="hud i fmt">MONEY, EXPLAINED</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>`,
    cssExtra: CSS, scriptExtra: SCRIPT + `\nconst EJEMPLO_P = EJEMPLO;\n`,
    escenas: ESCENAS, tres: TRES,
    cola: 0.8, corte2d: 'seco',
    texto: { en: TEXTO }
  })
};

module.exports = { pildoras };
