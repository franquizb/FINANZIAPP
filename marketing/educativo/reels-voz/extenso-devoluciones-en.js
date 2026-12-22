// Long format (30–42 s) · @finanziapp (US), in 3D (reels-voz/tres.js), series «Money, explained».
// en-holiday-returns · «No federal law makes a store take back this gift, yet Americans return nearly $850 billion a year.»
// Final, verified script: guiones/2026-12-en-holiday-returns.md (sources, visual hook, scenes, cuadra(), post, cover).
// To publish Monday Dec 14, 2026, 11:00 New York (16:00 UTC). Voice: ElevenLabs «Jon» (VOZ_ELEVEN.en).
//
// Sources (all checked Dec 11, 2026):
// - NRF & Happy Returns (a UPS company), «2025 Retail Returns Landscape», Oct 15, 2025 (PDF read). It is NRF's latest returns
//   report: NRF's sitemap on Dec 11, 2026 lists no 2026 edition and its winter-holiday FAQ says «NRF will release new holiday
//   returns insights in mid-December 2026». https://nrf.com/research/2025-retail-returns-landscape
//   https://nrf.com/media-center/press-releases/consumers-expected-to-return-nearly-850-billion-in-merchandise-in-2025
//   · «Retailers estimate 15.8% of total annual sales will be returned in 2025 and total returns for the retail industry are
//     projected to reach $849.9 billion in 2025» (2024: 16.9%, $890 billion).
//   · «17% of holiday sales will be returned in 2025, according to merchant reports»; «82% of shoppers will return unwanted
//     holiday gifts within one month of receipt».
//   · Chart «How retailers are managing higher return volumes during holidays» (2024 → 2025): extend return windows 36% → 37%,
//     shorten return windows 36% → 35%, holiday sale items final sale 42% → 35%.
//   · Method: fielded Aug–Sep 2025; 2,006 consumers who returned at least one online purchase in the past 12 months and 358
//     professionals involved in ecommerce at large (revenue $500M+) U.S. merchants.
// - No federal law: Washington State Attorney General, «Tips for hassle-free gift returns» (Dec 24, 2007): «there is no state or
//   federal law that requires merchants to return your money or exchange an item» unless it is defective or misrepresented.
//   https://atg.wa.gov/all-consuming-blog/tips-hassle-free-gift-returns · An FTC spokesperson to Fox Business (Dec 20, 2011,
//   updated Jan 12, 2016): «There is no federal law that affects merchants' return policies.» · The only federal bill found, H.R. 4803
//   «Easy Returns Act» (prepaid return labels), was introduced on July 29, 2025 and never advanced (govinfo, Dec 11, 2026).
// - California Civil Code §1723 (current as of Jan 1, 2026): a retail seller whose policy does not give full cash or credit refunds
//   or equal exchanges «for at least seven days following purchase» must conspicuously display it; if it doesn't, it is liable for
//   the purchase amount when the buyer returns the goods «on or before the 30th day after their purchase». Excludes food, plants,
//   flowers, perishables, goods marked «as is», «no returns accepted» or «all sales final», used or damaged goods, custom goods…
//   California Attorney General, «Refund Policies»: «When a store clearly displays a limited or no-refund policy, however, refunds and
//   exchanges are not required by law»; if it doesn't, «you can return the purchased item with proof of purchase for a full refund
//   within 30 days». https://www.oag.ca.gov/consumers/general/refund_policies
// - New York General Business Law §218-a (version of Aug 8, 2025): every retail store and online retailer must conspicuously post
//   its refund policy; if it doesn't, the buyer gets a cash refund or credit, at the buyer's option, «for a period of up to thirty days
//   from the date of purchase», if the item is unused and undamaged and the purchase is verified.
//   https://www.nysenate.gov/legislation/laws/GBS/218-A · NY Department of State, «Refunds, Rebates, and Rainchecks»: «A store is
//   legally required to post their refund policy» (and, with no posted policy, 30 days). https://dos.ny.gov/refunds-rebates-and-rainchecks
// - FTC, «What to know about holiday gift returns» (Dec 28, 2023): «No receipt? Expect a store credit, often for the lowest sales
//   price.» (post only) https://consumer.ftc.gov/consumer-alerts/2023/12/what-know-about-holiday-gift-returns
// No store names or brands; no politics.
const { pildora3d } = require('./tres');
const { VOZ_ELEVEN } = require('./_comun');
const { cuadra } = require('../reels/_comun');
const { limpiar } = require('../voz.cjs');

// ——— checks (guiones/2026-12-en-holiday-returns.md, «Cuentas») ———
const R1 = x => Math.round(x * 10) / 10, R2 = x => Math.round(x * 100) / 100;
const DEVUELTO = 849.9e9;                                  // total U.S. retail returns projected for 2025 (NRF & Happy Returns)
cuadra('«nearly $850 billion»: 849,9 redondea a 850 y es menor', [Math.round(DEVUELTO / 1e9), DEVUELTO < 850e9].join(), '850,true');
cuadra('contador final: $849.9 BILLION', '$' + R1(DEVUELTO / 1e9) + ' BILLION', '$849.9 BILLION');
cuadra('ventas implícitas 2025: 849,9 mil M / 15,8 % ≈ 5,38 billones', R2(849.9 / 0.158 / 1000), 5.38);
cuadra('ventas implícitas 2024: 890 mil M / 16,9 % ≈ 5,27 billones', R2(890 / 0.169 / 1000), 5.27);
cuadra('17 % de las ventas de fiestas ≈ 1 de cada 6 (16,7 %)', R1(100 / 6), 16.7);
cuadra('plazos 2025: 37 % los alargan, 35 % los acortan (2 puntos de diferencia)', 37 - 35, 2);
cuadra('venta final en fiestas: 42 % (2024) → 35 % (2025)', 42 - 35, 7);
// On screen: the calendar of scene 4 flips DAY 1 … DAY 30; the two rows of scene 3 are drawings (5 → 8 and 5 → 2 day tiles).
const DIAS = Array.from({ length: 30 }, (_, i) => i + 1);
cuadra('pantalla: 30 hojas, de DAY 1 a DAY 30', DIAS.length + '|' + DIAS[0] + '|' + DIAS[29], '30|1|30');
const FILAS = { larga: [5, 8], corta: [5, 2] };
cuadra('pantalla: la fila turquesa crece y la roja encoge', FILAS.larga[1] > FILAS.larga[0] && FILAS.corta[1] < FILAS.corta[0], true);

const TEXTO = `No federal law makes a store take back a gift that isn't defective. Returns are store policy.

And returns are huge: Americans were expected to send back $849.9 billion in purchases in 2025 (15.8% of retail sales), and stores expected 17% of holiday sales to come back, according to a retail trade group report (NRF and Happy Returns, Oct 2025, its latest edition).

Holiday rules vary too. In that survey of large U.S. retailers, 37% said they extend return windows for the holidays, 35% shorten them, and 35% make holiday sale items final sale.

What most people don't know: some states make stores post their policy.
• California: if a store's policy is stricter than a full refund, credit or exchange within 7 days, it must be posted. If it isn't, you can return the item with proof of purchase within 30 days of purchase (Civil Code §1723; food, "as is" and final-sale items, among others, are excluded).
• New York: every store and online retailer must post its refund policy. If it doesn't, you get up to 30 days from purchase for a cash refund or credit, if the item is unused and undamaged and you have proof of purchase (General Business Law §218-a).

Today: before you buy, snap a photo of the return policy, and keep the gift receipt with the gift. No receipt? Many stores give only store credit, often at the lowest sale price.

Educational only, not financial advice.

Sources: NRF & Happy Returns, "2025 Retail Returns Landscape" (Oct 15, 2025) · California Civil Code §1723 and California Attorney General, "Refund Policies" · New York General Business Law §218-a and NY Department of State · Washington State Attorney General and FTC consumer guidance on returns. Checked Dec 11, 2026.

#returns #holidayshopping #consumerrights #personalfinance #moneytips`;
cuadra('texto: ≤ 1.900 caracteres', [...TEXTO].length <= 1900, true);
cuadra('texto: 5 hashtags', (TEXTO.match(/#\w+/g) || []).length, 5);

const GUION = [
  [0, 'No §{pop}federal law makes a store take back *this gift*, §{caja}yet Americans return nearly {{*$850 billion*|850 billion dollars}} a year.'],
  [1, 'Unless it\'s *defective*, §returns are *store policy*, §{ding}and each store writes *its own*.'],
  [2, 'So can a store just *say no*? §If that\'s its policy, §*yes*.'],
  [3, 'Holiday return windows *vary*, too: §*37%* of big retailers *stretch* them, §{ding}*35%* *shorten* them.'],
  [4, 'But in *California* and *New York*, §if a store doesn\'t post its *return limits*, §{tic}you get *30 days* from purchase.'],
  [5, 'Today, snap a photo of the *return policy* before you buy, §and keep the *gift receipt*. §{pop}Federal law gives you *zero days*.']
];
const PALABRAS = GUION.map(([, f]) => limpiar(f)).join(' ').split(/\s+/).length;
cuadra('guion: 90–120 palabras (≈30–42 s)', PALABRAS >= 90 && PALABRAS <= 120, true);

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .14em; }
  .vin { background: radial-gradient(130% 80% at 50% 46%, transparent 52%, rgba(3,5,12,.62) 100%),
      linear-gradient(rgba(7,11,22,.92) 0%, rgba(7,11,22,.76) 13%, rgba(7,11,22,.68) 24.5%, rgba(7,11,22,.22) 29.5%, transparent 33%, transparent 76%, rgba(7,11,22,.8) 100%); }
  .rt { position: absolute; left: 50%; top: 1335px; padding: 10px 28px 14px; border-radius: 20px; background: rgba(9,14,27,.9); border: 3px solid #e2e8f0;
    color: #fff; font-size: 58px; line-height: 1.12; font-weight: 900; letter-spacing: -.015em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums;
    box-shadow: 0 10px 40px rgba(0,0,0,.45); text-align: center; }
  .rt.p { font-size: 50px; } .rt.g { font-size: 80px; line-height: 1.04; padding: 10px 34px 16px; } .rt.g2 { font-size: 66px; }
  .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #f87171; } .rt.turq { border-color: #5eead4; }
  .rt .a { color: #f5b94a; } .rt .r { color: #f87171; } .rt .t { color: #5eead4; }
  .rt small { display: block; font: 700 26px/1.5 ${MONO}; letter-spacing: .1em; color: #cbd5e1; }
  .nota { position: absolute; left: 70px; top: 1462px; max-width: 830px; font: 600 22px/1.28 ${MONO}; color: #b6c2d4; background: rgba(7,11,22,.84);
    border-radius: 10px; padding: 4px 12px; opacity: 0; }
`;

// 3D world of this video: store counters (up to 4) with a front plate whose text changes («NO REFUND / REQUIRED BY LAW», store
// policies, an empty dashed frame), the white gift with its red ribbon (red «NO» stamp, gift receipt under the ribbon), a pile of
// 50 returned gifts, a calendar pad (DAY 1 … DAY 30), rows of day tiles, a «RETURN POLICY» stand sign, a phone, the gift receipt
// and halos. Everything is switched off at the start of each frame (X3.apagar()). The turquoise mannequin is W.heroe (tres.js).
const SCRIPT = `
const PI = Math.PI, TQ = '#5eead4', AMB = '#f5b94a', ROJ = '#f87171';
const suave = (x) => x * x * (3 - 2 * x);
const mezcla = (P, Q, u) => P.map((v, j) => v + (Q[j] - v) * u);
const q = (s, a, d) => sale(tramo(s, a, a + (d || 0.45)));
function ver(n, s, a, b) { if (!n) return; let p = a < -0.5 ? 1 : rebote(tramo(s, a - 0.1, a + 0.25)); if (b != null) p *= 1 - tramo(s, b - 0.12, b); aparece3(n, p); }
// Camera by keyframes (Hermite), from extenso-devolucion-es.js. rutas(): several lists; a list that starts elsewhere is a cut.
function ruta(K, x) {
  if (x <= K[0][0]) return K[0][1];
  if (x >= K[K.length - 1][0]) return K[K.length - 1][1];
  let j = 0; while (x > K[j + 1][0]) j++;
  const t0 = K[j][0], P0 = K[j][1], t1 = K[j + 1][0], P1 = K[j + 1][1], dt = t1 - t0, u = (x - t0) / dt;
  const vel = (n) => n === 0 ? K[1][1].map((v, c) => (v - K[0][1][c]) / (K[1][0] - K[0][0])) : n === K.length - 1 ? P0.map(() => 0)
    : K[n + 1][1].map((v, c) => (v - K[n - 1][1][c]) / (K[n + 1][0] - K[n - 1][0]));
  const V0 = vel(j), V1 = vel(j + 1), u2 = u * u, u3 = u2 * u;
  return P0.map((v, c) => (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * dt * V0[c] + (-2 * u3 + 3 * u2) * P1[c] + (u3 - u2) * dt * V1[c]);
}
function rutas(KK, x) { let K = KK[0]; for (const k of KK) if (x >= k[0][0]) K = k; return ruta(K, x); }
function camR(W, C, roll) { const r = roll || 0; W.cam.up.set(Math.sin(r), Math.cos(r), 0); W.camara(C[0], C[1], C[2], C[3], C[4], C[5]); }
// Arms of the mannequin holding something in front (qa 0..1 how much, qp 0..1 from raised to forward), and where its hands are.
function brazos(a, qa, qp) {
  const ax = -2.75 * (1 - qp) - 0.95 * qp, az = -0.1 * (1 - qp) - 0.2 * qp, cx = -0.15 * (1 - qp) - 1.15 * qp;
  [[a.izq, -1], [a.der, 1]].forEach(([b, sg]) => {
    b.hombro.rotation.x = lerp(b.hombro.rotation.x, ax, qa); b.hombro.rotation.z = lerp(b.hombro.rotation.z, sg * az, qa); b.codo.rotation.x = lerp(b.codo.rotation.x, cx, qa);
  });
}
function manos(hx, hz, g, qp, esc, y) { const ly = (2.2 * (1 - qp) + 1.5 * qp) * (esc || 1.06) / 1.06, lz = (0.3 * (1 - qp) + 0.62 * qp) * (esc || 1.06) / 1.06; return [hx + Math.sin(g) * lz, ly + (y || 0), hz + Math.cos(g) * lz]; }
const ajusta = (x, txt, ancho, max) => { x.font = '900 ' + max + 'px Inter, sans-serif'; const w = x.measureText(txt).width; return Math.floor(max * Math.min(1, ancho / w)); };

const X3 = (() => {
  const W = W3, T = W.T, S = W.S, objs = [], sueltos = [];
  const grupo = () => { const g = new T.Group(); g.visible = false; S.add(g); objs.push(g); return g; };
  const mat = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.55, metalness: 0.08 }, o || {}));
  const pieza = (g, geo, m, x, y, z) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; g.add(o); return o; };
  const lienzo = (w, h, pintar) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); if (pintar) pintar(x, w, h);
    const tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding; tx.anisotropy = 4; return { c, x, tx, clave: null }; };
  const haloTx = lienzo(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }).tx;
  const caraTx = (tx) => new T.MeshBasicMaterial({ map: tx, toneMapped: false });

  // ——— front plates: texture per key «style|line 1|line 2» (styles: roja, blanca, ambar, vacia) ———
  const PLACAS = {};
  function texPlaca(clave) {
    if (PLACAS[clave]) return PLACAS[clave];
    const [estilo, l1, l2] = clave.split('|');
    const fondo = { roja: '#dc2626', blanca: '#f1f5f9', ambar: '#f5b94a', vacia: '#0b1222' }[estilo] || '#f1f5f9';
    const tinta = estilo === 'roja' ? '#ffffff' : estilo === 'vacia' ? AMB : '#0f172a';
    return (PLACAS[clave] = lienzo(800, 310, (x, w, h) => {
      x.fillStyle = fondo; x.beginPath(); x.roundRect(4, 4, w - 8, h - 8, 28); x.fill();
      if (estilo === 'vacia') { x.setLineDash([38, 24]); x.strokeStyle = AMB; x.lineWidth = 12; x.beginPath(); x.roundRect(24, 24, w - 48, h - 48, 22); x.stroke(); x.setLineDash([]); }
      else { x.strokeStyle = estilo === 'roja' ? 'rgba(255,255,255,.92)' : 'rgba(15,23,42,.5)'; x.lineWidth = 9; x.beginPath(); x.roundRect(20, 20, w - 40, h - 40, 20); x.stroke(); }
      x.fillStyle = tinta; x.textAlign = 'center'; x.textBaseline = 'middle';
      if (l2) { x.font = '900 ' + ajusta(x, l1, 690, 132) + 'px Inter, sans-serif'; x.fillText(l1, w / 2, h * 0.37); x.font = '900 ' + ajusta(x, l2, 690, 92) + 'px Inter, sans-serif'; x.fillText(l2, w / 2, h * 0.72); }
      else { x.font = '900 ' + ajusta(x, l1, 690, 170) + 'px Inter, sans-serif'; x.fillText(l1, w / 2, h / 2 + 8); }
    }).tx);
  }

  // ——— store counters (1.9 × 1.05 × 0.7 m; origin on the floor, centre) with a generic register and the front plate ———
  const MW = 1.9, MH = 1.05, MD = 0.7;
  const mCuerpo = mat(0x334155, { roughness: 0.6 }), mTapa = mat(0xe2e8f0, { roughness: 0.35 });
  const frenteTx = lienzo(760, 420, (x, w, h) => { x.fillStyle = '#3b4a61'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#2b384c'; for (let k = 0; k < 6; k++) x.fillRect(0, 40 + k * 66, w, 8); x.strokeStyle = '#64748b'; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); }).tx;
  const geoCuerpo = new T.BoxGeometry(MW, MH, MD), geoTapa = new T.BoxGeometry(MW + 0.14, 0.07, MD + 0.12), geoReg = new T.BoxGeometry(0.46, 0.26, 0.36), geoPant = new T.BoxGeometry(0.34, 0.2, 0.03);
  const geoPie = new T.BoxGeometry(1.2, 0.05, 0.26), geoPlaca = new T.BoxGeometry(1.6, 0.62, 0.05), mPl = mat(0x1e293b), mDorso = mat(0xcbd5e1, { roughness: 0.5 }), mReg = mat(0x1f2937, { roughness: 0.4 }), mPant = mat(0x0f172a, { emissive: 0x134e4a, emissiveIntensity: 0.6 });
  const MOS = Array.from({ length: 4 }, () => {
    const g = grupo();
    pieza(g, geoCuerpo, [mCuerpo, mCuerpo, mCuerpo, mCuerpo, caraTx(frenteTx), mCuerpo], 0, MH / 2, 0);
    pieza(g, geoTapa, mTapa, 0, MH + 0.035, 0);
    const reg = pieza(g, geoReg, mReg, -0.5, MH + 0.2, -0.05);
    const pant = pieza(g, geoPant, mPant, -0.5, MH + 0.45, -0.14); pant.rotation.x = -0.3;
    const pg = new T.Group(); g.add(pg);
    const frente = new T.MeshBasicMaterial({ toneMapped: false });
    const placa = new T.Mesh(geoPlaca, [mPl, mPl, mPl, mPl, frente, mDorso]); placa.castShadow = true; pg.add(placa);
    const pie = new T.Mesh(geoPie, mReg); pie.position.set(0, -0.335, -0.02); pie.castShadow = true; pg.add(pie);   // base of the standing sign
    return { g, pg, frente, reg, pant, pie_: pie };
  });
  // mostrador(i, { x, z, ry, dx, reg (false hides the register), placa: { txt, y, rx, rz, dz, esc, pie, giro (0 = back … 1 = front) } | null })
  // pie: true → the plate stands on the counter top on its base (the «law» sign of the hook) instead of hanging on the front.
  function mostrador(i, o) {
    const M = MOS[i]; M.g.visible = true; M.g.position.set(o.x + (o.dx || 0), 0, o.z); M.g.rotation.set(0, o.ry || 0, 0);
    M.reg.visible = M.pant.visible = o.reg !== false;
    const p = o.placa; M.pg.visible = !!p;
    if (p) { M.pie_.visible = !!p.pie;
      const tx = texPlaca(p.txt); if (M.frente.map !== tx) { M.frente.map = tx; M.frente.needsUpdate = true; }
      M.pg.position.set(0, p.y == null ? 0.56 : p.y, MD / 2 + 0.035 + (p.dz || 0));
      M.pg.rotation.set(p.rx || 0, PI * (1 - (p.giro == null ? 1 : p.giro)), p.rz || 0); M.pg.scale.setScalar(p.esc || 1);   // giro: turns on its vertical axis
    }
  }

  // ——— the gift: white box (0.5 × 0.42 × 0.5 m, origin at its centre), red ribbon and bow, red «NO» stamp, receipt under the ribbon ———
  const RW = 0.5, RH = 0.42, RD = 0.5;
  const regG = grupo();
  const ladoTx = lienzo(256, 216, (x, w, h) => { x.fillStyle = '#f8fafc'; x.fillRect(0, 0, w, h); x.fillStyle = '#e2e8f0';
    for (let k = 0; k < 7; k++) for (let j = 0; j < 6; j++) { x.beginPath(); x.arc(14 + k * 40 + (j % 2) * 20, 16 + j * 38, 5, 0, 2 * PI); x.fill(); }
    x.fillStyle = '#dc2626'; x.fillRect(w / 2 - 24, 0, 48, h); }).tx;
  const tapaTx = lienzo(256, 256, (x, w, h) => { x.fillStyle = '#f8fafc'; x.fillRect(0, 0, w, h); x.fillStyle = '#dc2626'; x.fillRect(w / 2 - 24, 0, 48, h); x.fillRect(0, h / 2 - 24, w, 48); }).tx;
  const mLadoR = new T.MeshStandardMaterial({ map: ladoTx, roughness: 0.45 }), mTapaR = new T.MeshStandardMaterial({ map: tapaTx, roughness: 0.45 });
  pieza(regG, new T.BoxGeometry(RW, RH, RD), [mLadoR, mLadoR, mTapaR, mLadoR, mLadoR, mLadoR], 0, 0, 0);
  const mLazo = mat(0xdc2626, { roughness: 0.35, emissive: 0x450a0a, emissiveIntensity: 0.5 });
  [-1, 1].forEach(sg => { const l = pieza(regG, new T.TorusGeometry(0.075, 0.026, 8, 18), mLazo, sg * 0.072, RH / 2 + 0.058, 0); l.rotation.z = sg * 0.55; l.scale.set(1, 0.75, 1); });
  pieza(regG, new T.SphereGeometry(0.042, 12, 10), mLazo, 0, RH / 2 + 0.032, 0);
  const noTx = lienzo(256, 150, (x, w, h) => { x.strokeStyle = '#ef4444'; x.lineWidth = 14; x.beginPath(); x.roundRect(10, 10, w - 20, h - 20, 18); x.stroke();
    x.fillStyle = '#ef4444'; x.font = '900 108px Inter, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('NO', w / 2, h / 2 + 6); }).tx;
  const noM = new T.Mesh(new T.PlaneGeometry(0.34, 0.2), new T.MeshBasicMaterial({ map: noTx, transparent: true, toneMapped: false, depthWrite: false })); noM.position.set(0.08, -0.02, RD / 2 + 0.004); noM.rotation.z = -0.22; regG.add(noM);
  const recTx = lienzo(128, 320, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.fillStyle = '#0f766e'; x.fillRect(0, 0, w, 44);
    x.fillStyle = '#ffffff'; x.font = '800 22px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('GIFT', w / 2, 20); x.fillText('RECEIPT', w / 2, 40);
    x.fillStyle = '#94a3b8'; for (let k = 0; k < 7; k++) x.fillRect(14, 64 + k * 24, k % 3 === 2 ? 60 : 100, 9);
    x.fillStyle = '#0f172a'; for (let k = 0; k < 22; k++) x.fillRect(14 + k * 4.6, 250, k % 3 ? 2 : 3.4, 48); }).tx;
  const geoRec = new T.PlaneGeometry(0.16, 0.4); geoRec.translate(0, 0.2, 0);
  const mRec = new T.MeshBasicMaterial({ map: recTx, side: T.DoubleSide, toneMapped: false });
  const recEnRegalo = new T.Mesh(geoRec, mRec); recEnRegalo.position.set(0.1, RH / 2 + 0.005, -0.05); recEnRegalo.rotation.set(-0.35, 0.3, -0.25); regG.add(recEnRegalo);
  // regalo({ x, y, z, rx, ry, rz, esc, no (0..1 stamp), recibo (0..1 receipt sticking out) })
  function regalo(o) {
    regG.visible = true; regG.position.set(o.x, o.y, o.z); regG.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); regG.scale.setScalar(Math.max(0.001, o.esc || 1));
    noM.visible = (o.no || 0) > 0.01; noM.scale.setScalar(Math.max(0.001, o.no || 0));
    recEnRegalo.visible = (o.recibo || 0) > 0.01; recEnRegalo.scale.set(1, Math.max(0.001, o.recibo || 0), 1);
  }
  // Loose gift receipt (printing out of the register, flying): recibo({ x, y, z, rx, ry, rz, largo 0..1, esc })
  const recSuelto = new T.Mesh(geoRec, mRec); recSuelto.castShadow = true; recSuelto.visible = false; S.add(recSuelto); sueltos.push(recSuelto);
  function recibo(o) { recSuelto.visible = true; recSuelto.position.set(o.x, o.y, o.z); recSuelto.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); recSuelto.scale.set(o.esc || 1, Math.max(0.001, (o.largo == null ? 1 : o.largo) * (o.esc || 1)), 1); }

  // ——— pile of 50 returned gifts (assorted wrapping, no brands), in layers; pila(tau, { x, z, t0, dur }) ———
  const PAL = [['#16a34a', '#facc15'], ['#2563eb', '#e2e8f0'], ['#b91c1c', '#facc15'], ['#7c3aed', '#fde68a'], ['#f59e0b', '#b91c1c'], ['#0d9488', '#f8fafc'], ['#db2777', '#f8fafc'], ['#e2e8f0', '#dc2626']];
  const MATS = PAL.map(([f, c]) => {
    const l = lienzo(128, 128, (x, w, h) => { x.fillStyle = f; x.fillRect(0, 0, w, h); x.fillStyle = c; x.fillRect(w / 2 - 13, 0, 26, h); }).tx;
    const t = lienzo(128, 128, (x, w, h) => { x.fillStyle = f; x.fillRect(0, 0, w, h); x.fillStyle = c; x.fillRect(w / 2 - 13, 0, 26, h); x.fillRect(0, h / 2 - 13, w, 26); }).tx;
    const ml = new T.MeshStandardMaterial({ map: l, roughness: 0.5 }), mt = new T.MeshStandardMaterial({ map: t, roughness: 0.5 });
    return [ml, ml, mt, ml, ml, ml];
  });
  const PILA = [];
  (() => {
    let s = 3; const r = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
    [[4, 4], [4, 3], [3, 3], [3, 2], [2, 2], [2, 1], [1, 1]].forEach(([nx, nz], c) => {
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
        const h = 0.3 + r() * 0.13;
        PILA.push({ x: (i - (nx - 1) / 2) * 0.5 + (r() - 0.5) * 0.1, z: (j - (nz - 1) / 2) * 0.5 + (r() - 0.5) * 0.1, y: c * 0.4 + h / 2, w: 0.36 + r() * 0.15, h, d: 0.34 + r() * 0.15,
          ry: (r() - 0.5) * 1.3, rx: (r() - 0.5) * (c ? 0.16 : 0.04), rz: (r() - 0.5) * (c ? 0.16 : 0.04), m: PILA.length % PAL.length });
      }
    });
    PILA.forEach((p, i) => { p.t = Math.min(1, i / (PILA.length - 1) + (r() - 0.5) * 0.03); });
  })();
  const geoU = new T.BoxGeometry(1, 1, 1);
  const pilaM = PILA.map((p) => { const m = new T.Mesh(geoU, MATS[p.m]); m.castShadow = true; m.receiveShadow = true; m.visible = false; S.add(m); sueltos.push(m); return m; });
  // Box i lands at t0 + p.t × dur (scene time); it falls during the 1.1 s before (free fall from ~6 m) and bounces a little.
  function pila(tau, o) {
    PILA.forEach((p, i) => {
      const m = pilaM[i], d = tau - (o.t0 + p.t * o.dur); if (d < -1.1) { m.visible = false; return; }
      m.visible = true; m.scale.set(p.w, p.h, p.d);
      let y = p.y, rx = p.rx, ry = p.ry, rz = p.rz;
      if (d < 0) { y += 4.9 * d * d; rx += d * 2.6; rz += d * 1.7; ry += d * 1.4; }
      else y += 0.1 * Math.exp(-d * 7) * Math.abs(Math.sin(d * 16));
      m.position.set(o.x + p.x, y, o.z + p.z); m.rotation.set(rx, ry, rz);
    });
  }
  const ALTO_PILA = Math.max(...PILA.map(p => p.y + p.h / 2));

  // ——— calendar pad (from extenso-devolucion-es.js): DAY 1 … DAY 30, pages drawn on two canvases when the number changes ———
  const calG = grupo();
  pieza(calG, new T.BoxGeometry(1.18, 0.2, 0.32), mat(0x1f2937, { roughness: 0.5 }), 0, 0.1, -0.06);
  [-0.3, 0.3].forEach(x => { const r = pieza(calG, new T.TorusGeometry(0.075, 0.018, 8, 22), mat(0xaab4c3, { metalness: 0.6, roughness: 0.3 }), x, 0.0, 0.02); r.rotation.y = PI / 2; });
  pieza(calG, new T.BoxGeometry(1.0, 1.15, 0.07), mat(0xd5dbe3), 0, -0.575, -0.045);
  const geoHoja = new T.PlaneGeometry(1.0, 1.15); geoHoja.translate(0, -0.575, 0);
  const pagF = lienzo(320, 368), pagV = lienzo(320, 368);
  const hojaFija = new T.Mesh(geoHoja, new T.MeshBasicMaterial({ map: pagF.tx, toneMapped: false })); hojaFija.position.z = -0.008; calG.add(hojaFija);
  const piv = new T.Group(); piv.position.z = 0.004; calG.add(piv);
  const hojaVuela = new T.Mesh(geoHoja, new T.MeshBasicMaterial({ map: pagV.tx, toneMapped: false })); piv.add(hojaVuela);
  const dorsoH = new T.Mesh(geoHoja, mat(0xcfd6df)); dorsoH.rotation.y = PI; piv.add(dorsoH);
  const calHalo = new T.Sprite(new T.SpriteMaterial({ map: haloTx, color: 0x5eead4, blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
  calHalo.position.set(0, -0.55, -0.25); calHalo.scale.setScalar(2.4); calG.add(calHalo);
  function pinta(L, n) {
    if (L.clave === n) return; L.clave = n;
    const x = L.x, w = 320, h = 368, fin = n === 30;
    x.fillStyle = '#f8fafc'; x.fillRect(0, 0, w, h); x.fillStyle = fin ? '#14b8a6' : '#334155'; x.fillRect(0, 0, w, 74);
    x.fillStyle = fin ? '#04201c' : '#ffffff'; x.font = '800 40px DejaVu Sans Mono, monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('DAY', w / 2, 40);
    x.fillStyle = fin ? '#0f766e' : '#0f172a'; x.font = '900 ' + (n > 9 ? 190 : 210) + 'px Inter, sans-serif'; x.fillText(String(n), w / 2, 214);
    if (fin) { x.fillStyle = '#14b8a6'; x.beginPath(); x.roundRect(30, 300, w - 60, 54, 18); x.fill(); x.fillStyle = '#04201c'; x.font = '900 34px Inter, sans-serif'; x.fillText('TO RETURN IT', w / 2, 329); }
    L.tx.needsUpdate = true;
  }
  // calendario({ x, y, z, ry, esc, abajo, hoja, a (1 = up, 0 = down), halo })
  function calendario(o) {
    calG.visible = true; calG.position.set(o.x, o.y, o.z); calG.rotation.set(0, o.ry || 0, 0); calG.scale.setScalar(Math.max(0.001, o.esc || 1));
    pinta(pagF, o.abajo); const v = o.hoja != null; hojaVuela.visible = dorsoH.visible = v;
    if (v) { pinta(pagV, o.hoja); piv.rotation.x = -PI * o.a; }
    calHalo.material.opacity = o.halo || 0;
  }

  // ——— day tiles (rows of «return window» days): baldosa({ x, y, z, rx, ry, rz, esc, rojo }) ———
  const tileTx = (c) => lienzo(128, 128, (x, w, h) => { x.fillStyle = '#f8fafc'; x.beginPath(); x.roundRect(2, 2, w - 4, h - 4, 14); x.fill(); x.fillStyle = c; x.beginPath(); x.roundRect(2, 2, w - 4, 36, [14, 14, 0, 0]); x.fill();
    x.fillStyle = '#cbd5e1'; x.fillRect(22, 62, 84, 11); x.fillRect(22, 88, 58, 11); }).tx;
  const mTileT = caraTx(tileTx('#14b8a6')), mTileR = caraTx(tileTx('#ef4444')), mTileL = mat(0xe2e8f0);
  const geoTile = new T.BoxGeometry(0.28, 0.28, 0.05), tiles = []; let nt = 0;
  function baldosa(o) {
    if (nt >= tiles.length) { const m = new T.Mesh(geoTile, [mTileL, mTileL, mTileL, mTileL, mTileT, mTileL]); m.castShadow = true; S.add(m); sueltos.push(m); tiles.push(m); }
    const m = tiles[nt++]; m.visible = true; m.material[4] = o.rojo ? mTileR : mTileT;
    m.position.set(o.x, o.y, o.z); m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); m.scale.setScalar(Math.max(0.001, o.esc == null ? 1 : o.esc));
  }

  // ——— «RETURN POLICY» stand sign on the counter top (0.62 × 0.8 m, origin at its bottom) ———
  const carG = grupo();
  const carTx = lienzo(310, 400, (x, w, h) => { x.fillStyle = '#f8fafc'; x.beginPath(); x.roundRect(0, 0, w, h, 16); x.fill(); x.fillStyle = '#0f766e'; x.beginPath(); x.roundRect(0, 0, w, 92, [16, 16, 0, 0]); x.fill();
    x.fillStyle = '#ffffff'; x.font = '900 40px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('RETURN', w / 2, 42); x.fillText('POLICY', w / 2, 82);
    x.fillStyle = '#94a3b8'; for (let k = 0; k < 8; k++) x.fillRect(26, 122 + k * 32, k % 3 === 2 ? 150 : 250, 13);
    x.fillStyle = '#f5b94a'; x.fillRect(20, 214, 270, 36); x.fillStyle = '#1a1205'; x.fillRect(32, 226, 200, 13); }).tx;
  const carM = pieza(carG, new T.PlaneGeometry(0.62, 0.8), caraTx(carTx), 0, 0.4, 0); carM.material.side = T.DoubleSide;
  pieza(carG, new T.BoxGeometry(0.5, 0.03, 0.16), mat(0x475569), 0, 0.015, -0.06);
  function cartelito(o) { carG.visible = true; carG.position.set(o.x, o.y, o.z); carG.rotation.set(o.rx || -0.12, o.ry || 0, 0); carG.scale.setScalar(Math.max(0.001, o.esc || 1)); }

  // ——— phone with the camera open on the policy sign; shutter flash ———
  const movG = grupo();
  pieza(movG, new T.BoxGeometry(0.36, 0.7, 0.035), mat(0x0f172a, { roughness: 0.35, metalness: 0.3 }), 0, 0, 0);
  const pan = lienzo(360, 700); const panM = new T.Mesh(new T.PlaneGeometry(0.33, 0.64), new T.MeshBasicMaterial({ map: pan.tx, toneMapped: false })); panM.position.z = 0.0185; movG.add(panM);
  function pintaPantalla(f, hecha) {
    const cl = Math.round(f * 10) + (hecha ? 100 : 0); if (cl === pan.clave) return; pan.clave = cl;
    const x = pan.x, w = 360, h = 700;
    x.fillStyle = '#05080f'; x.fillRect(0, 0, w, h);
    x.save(); x.translate(w / 2, 300); x.rotate(-0.04); x.fillStyle = '#f8fafc'; x.fillRect(-120, -160, 240, 310); x.fillStyle = '#0f766e'; x.fillRect(-120, -160, 240, 70);
    x.fillStyle = '#ffffff'; x.font = '900 30px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('RETURN', 0, -128); x.fillText('POLICY', 0, -98);
    x.fillStyle = '#94a3b8'; for (let k = 0; k < 6; k++) x.fillRect(-100, -66 + k * 30, k % 3 === 2 ? 120 : 200, 11); x.fillStyle = '#f5b94a'; x.fillRect(-106, 4, 212, 28); x.restore();
    x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 5; [[40, 120], [320, 120], [40, 500], [320, 500]].forEach(([a, b], i) => { x.beginPath(); x.moveTo(a, b + (i < 2 ? 40 : -40)); x.lineTo(a, b); x.lineTo(a + (i % 2 ? -40 : 40), b); x.stroke(); });
    x.fillStyle = '#ffffff'; x.beginPath(); x.arc(w / 2, 610, 40, 0, 2 * PI); x.fill(); x.strokeStyle = '#05080f'; x.lineWidth = 6; x.beginPath(); x.arc(w / 2, 610, 31, 0, 2 * PI); x.stroke();
    if (hecha) { x.fillStyle = '#14b8a6'; x.beginPath(); x.roundRect(26, 540, 92, 120, 10); x.fill(); x.fillStyle = '#04201c'; x.font = '900 46px Inter, sans-serif'; x.fillText('✓', 72, 614); }
    if (f > 0) { x.fillStyle = 'rgba(255,255,255,' + f + ')'; x.fillRect(0, 0, w, h); }
    pan.tx.needsUpdate = true;
  }
  function movil(o) { movG.visible = true; movG.position.set(o.x, o.y, o.z); movG.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); movG.scale.setScalar(Math.max(0.001, o.esc || 1)); pintaPantalla(o.flash || 0, o.hecha); }

  // ——— halos ———
  const halos = Array.from({ length: 6 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: haloTx, color: 0xffd166, blending: T.AdditiveBlending, depthWrite: false, transparent: true })); s.visible = false; S.add(s); sueltos.push(s); return s; });
  function halo(i, o) { const s = halos[i]; s.visible = (o.op || 0) > 0.01; s.position.set(o.x, o.y, o.z); s.scale.setScalar(o.esc || 1); s.material.opacity = Math.min(1, o.op || 0); s.material.color.set(o.color || 0xffd166); }

  function apagar() { objs.forEach(g => { g.visible = false; }); sueltos.forEach(m => { m.visible = false; }); nt = 0; }
  return { mostrador, regalo, recibo, pila, calendario, baldosa, cartelito, movil, halo, apagar, MW, MH, MD, RW, RH, RD, ALTO_PILA };
})();
W3.X = X3;

// ——— scene 0, the hook (and the last shot): the gift flies back to the counter and crashes into «NO REFUND / REQUIRED BY LAW»;
// behind the counter, returned gifts keep raining onto a growing pile. tau = scene time; tb = the crash (mark before «federal»).
const PLACA_LEY = 'roja|NO REFUND|REQUIRED BY LAW', Y_LEY = 1.45, DZ_LEY = -0.385;   // standing on the counter top (centre y, z ≈ 0)
const CAJA_A = [0.8, 2.05, 2.4], CAJA_H = [0.42, 1.45, 0.3];
function regaloVuelo(tau, tb) {
  const ti = tau - tb, X = W3.X;
  if (ti < 0) { const u = tramo(tau, tb - 1.0, tb), p = mezcla(CAJA_A, CAJA_H, u); p[1] += 0.2 * Math.sin(u * PI);
    return { x: p[0], y: p[1], z: p[2], rx: -0.7 * (1 - u) + 0.1, ry: 0.35 + 2.2 * (1 - u), rz: -0.45 * (1 - u) }; }
  const vx = 0.85, vy = 1.5, vz = 1.35, g = 9.8, y0 = CAJA_H[1], yS = X.RD / 2;
  const tl = (vy + Math.sqrt(vy * vy + 2 * g * (y0 - yS))) / g;
  if (ti < tl) return { x: CAJA_H[0] + vx * ti, y: y0 + vy * ti - 0.5 * g * ti * ti, z: CAJA_H[2] + vz * ti, rx: -PI / 2 * (ti / tl), ry: 0.35 + 1.3 * ti, rz: 0.4 * Math.sin(ti * 9) * (1 - ti / tl) };
  const r = sale(Math.min(1, (ti - tl) * 2.5)), sl = 0.22 * r;
  return { x: CAJA_H[0] + vx * tl + sl * 0.6, y: yS + 0.05 * Math.exp(-(ti - tl) * 10) * Math.abs(Math.sin((ti - tl) * 25)), z: CAJA_H[2] + vz * tl + sl, rx: -PI / 2, ry: 0.35 + 1.3 * tl + 0.3 * r, rz: 0 };
}
function placaGolpe(tau, tb) {
  const d = tau - tb, P = { txt: PLACA_LEY, y: Y_LEY, dz: DZ_LEY, pie: true }; if (d < 0) return P;
  return Object.assign(P, { y: Y_LEY - 0.03 * Math.exp(-d * 9) * Math.sin(d * 30), rz: 0.1 * Math.exp(-d * 5) * Math.sin(d * 22), rx: -0.22 * Math.exp(-d * 8) * Math.sin(d * 26) });
}
const PILA_Z = -1.85;
function gancho(W, X, tau, mk, res, Dv) {
  const tb = Math.min(0.58, Math.max(0.3, mk(0, 0.42))), m1 = mk(1, 3.3), tN = res[1] ? res[1].ini : m1 + 1.3;
  const dx = tau > tb && tau < tb + 0.6 ? 0.05 * Math.exp(-(tau - tb) * 9) * Math.sin((tau - tb) * 60) : 0;
  X.mostrador(0, { x: 0, z: 0, dx, reg: false, placa: placaGolpe(tau, tb) });
  X.regalo(Object.assign(regaloVuelo(tau, tb), { esc: 0.85 }));
  if (tau > tb && tau < tb + 0.5) { const u = tramo(tau, tb, tb + 0.5); X.halo(0, { x: CAJA_H[0], y: CAJA_H[1], z: CAJA_H[2] - 0.1, esc: 0.6 + 3.2 * sale(u), op: 0.95 * (1 - u), color: 0xef4444 }); }
  // The pile: a quarter is already there at frame 0; the last gifts land with «$850 billion».
  X.pila(tau, { x: 0, z: PILA_Z, t0: -1.7, dur: Math.max(4.5, tN + 0.5 + 1.7) });
  if (tau > tN && tau < tN + 0.7) { const u = tramo(tau, tN, tN + 0.7); X.halo(1, { x: 0, y: X.ALTO_PILA * 0.6, z: PILA_Z + 0.4, esc: 1.5 + 5 * sale(u), op: 0.7 * (1 - u), color: 0xf5b94a }); }
  // Camera: close on the plate as the gift flies in, push-in on the crash, orbit, crane up and back over the pile; cut at «yet».
  const K1 = [
    [0.0, [0.35, 1.9, 4.6, 0.0, 1.25, 0.0]],
    [tb + 0.05, [0.3, 1.75, 3.95, 0.08, 1.3, 0.1]],
    [1.25, [-0.6, 2.1, 4.0, 0.0, 1.3, -0.4]]
  ];
  const K2 = [
    [1.25, [-0.6, 2.1, 4.0, 0.0, 1.3, -0.4]],
    [2.3, [-1.0, 3.1, 4.9, 0.0, 1.45, -1.1]],
    [Math.max(m1 - 0.02, 2.6), [0.2, 3.4, 5.3, 0.0, 1.5, -1.3]]
  ];
  const K3 = [
    [m1, [1.3, 2.9, 5.3, -0.05, 1.55, -1.3]],
    [Math.max(Dv, m1 + 1.5), [1.0, 2.7, 4.6, -0.05, 1.55, -1.3]]
  ];
  const C = rutas([K1, K2, K3], tau).slice();
  let sh = 0; if (tau > tb && tau < tb + 0.4) sh = 0.06 * Math.exp(-(tau - tb) * 10);
  C[0] += sh * Math.sin(tau * 83); C[1] += sh * Math.cos(tau * 71);
  camR(W, C, 0.1 * (1 - suave(tramo(tau, -0.3, 0.6))));
}

// ——— scene 1 · «Unless it's defective, §returns are store policy, §{ding}and each store writes its own» ———
// Three counters in a row, their policy signs standing on top (no register), so that none hides the next one on screen.
const POLITICAS = ['blanca|30-DAY|RETURNS', 'ambar|STORE CREDIT|ONLY', 'roja|FINAL|SALE'];
const FILA = [[0.2, 0], [-0.3, -3.0], [0.25, -6.0]];
function esc1(W, X, s, mk, res, Dv) {
  const m0 = mk(0, 1.3), m1 = mk(1, 2.8);
  if (s < m0 - 0.02) {
    // The hero holds the gift; a slow orbit around it. «Unless it's defective»: the gift turns, intact.
    const hx = -0.1, hz = 0.6, g = 0.3; W.heroe({ x: hx, z: hz, gira: g, luz: 0.55 }); brazos(W.H, 1, 1);
    const mp = manos(hx, hz, g, 1, 1.06, 0);
    X.regalo({ x: mp[0], y: mp[1] - 0.03, z: mp[2] + 0.05, ry: g + 0.4 * Math.sin(s * 2.2), rx: 0.08 * Math.sin(s * 3) });
    X.mostrador(0, { x: 0.3, z: -2.4, reg: false, placa: { txt: PLACA_LEY, y: Y_LEY, dz: DZ_LEY, pie: true } });
    camR(W, ruta([[0, [-1.9, 1.7, 4.4, hx, 1.15, hz]], [Math.max(m0, 0.9), [0.9, 1.75, 4.6, hx, 1.15, hz]]], s));
    return;
  }
  // A row of three counters receding from the camera; at {ding} their signs turn round, nearest first, to three different policies.
  FILA.forEach(([x, z], j) => {
    const f = suave(tramo(s, m1 + 0.05 + 0.22 * j, m1 + 0.5 + 0.22 * j));
    X.mostrador(j, { x, z, reg: false, placa: { txt: POLITICAS[j], giro: f, y: Y_LEY + 0.06 * Math.sin(f * PI), dz: DZ_LEY, pie: true } });
    const u = tramo(s, m1 + 0.45 + 0.22 * j, m1 + 0.9 + 0.22 * j);
    if (u > 0 && u < 1) X.halo(j, { x, y: Y_LEY, z: z + 0.15, esc: 0.8 + 2.6 * sale(u), op: 0.75 * (1 - u), color: j === 2 ? 0xef4444 : j === 1 ? 0xf5b94a : 0x5eead4 });
  });
  const u = tramo(s, m0, Math.max(Dv, m0 + 2));
  camR(W, [0.2 - 0.05 * u, 3.4 - 0.1 * u, 4.5 - 0.3 * u, 0.0, 1.2, -2.0 - 0.15 * u]);
}

// ——— scene 2 · «So can a store just say no? §If that's its policy, §yes» ———
function esc2(W, X, s, mk, res, Dv) {
  const m0 = mk(0, 1.8), m1 = mk(1, 3.2);
  const fl = s > m1 ? Math.exp(-(s - m1) * 4) : 0;
  X.mostrador(0, { x: 0, z: 0, dx: s > m1 && s < m1 + 0.5 ? 0.03 * Math.exp(-(s - m1) * 9) * Math.sin((s - m1) * 60) : 0, placa: { txt: 'roja|FINAL|SALE', esc: 1 + 0.06 * Math.sin(tramo(s, m0, m0 + 0.35) * PI) } });
  if (s > m0 && s < m0 + 0.6) { const u = tramo(s, m0, m0 + 0.6); X.halo(0, { x: 0, y: 0.56, z: 0.5, esc: 1 + 3 * sale(u), op: 0.8 * (1 - u), color: 0xef4444 }); }
  // The hero walks up holding the gift (back to camera); at «If» it puts the gift on the counter; at «yes» the «NO» stamp hits it and
  // the gift slides back into its hands.
  const g = -2.75, hz = lerp(2.35, 1.35, sale(tramo(s, 0, Math.min(1.5, m0 - 0.1)))), hx = 0.6;
  const anda = 1 - tramo(s, Math.min(1.3, m0 - 0.3), Math.min(1.6, m0));
  W.heroe({ x: hx, z: hz, gira: g, luz: 0.5, amp: anda, fase: s * 7 });
  const qa = s < m0 ? 1 : s < m1 + 0.3 ? 1 - suave(tramo(s, m0, m0 + 0.35)) : suave(tramo(s, m1 + 0.3, m1 + 0.7)); brazos(W.H, qa, 1);
  const mp = manos(hx, hz, g, 1, 1.06, 0), MANO = [mp[0], mp[1] - 0.03, mp[2] - 0.02], TOPE = [0.18, X.MH + 0.07 + X.RH / 2, 0.08];
  let c;
  if (s < m0) c = MANO;
  else if (s < m1) { const u = sale(tramo(s, m0, m0 + 0.4)); c = mezcla(MANO, TOPE, u); c[1] += 0.25 * Math.sin(u * PI); }
  else { const u = sale(tramo(s, m1 + 0.15, m1 + 0.7)); c = mezcla(TOPE, MANO, u); c[1] += 0.15 * Math.sin(u * PI); }
  X.regalo({ x: c[0], y: c[1], z: c[2], ry: 0.15 + (s > m1 ? 0.5 * sale(tramo(s, m1, m1 + 0.6)) : 0), no: s > m1 ? rebote(tramo(s, m1 - 0.05, m1 + 0.25)) : 0 });
  if (s > m1 - 0.05) {
    const p = rebote(tramo(s, m1 - 0.05, m1 + 0.25));
    W.rotulo('no', 'NO', -0.35, 1.85 + 0.04 * Math.sin(s * 5), 0.6, Math.min(1, p * 1.5), ROJ, 0.32 * p);
    X.halo(1, { x: -0.35, y: 1.8, z: 0.6, esc: 1 + 3 * fl, op: 0.8 * fl, color: 0xef4444 });
  }
  const K = [[0, [-1.3, 2.75, 5.1, 0.15, 1.05, 0.1]], [m0, [-1.1, 2.6, 4.6, 0.15, 1.05, 0.1]], [m1, [-0.8, 2.3, 4.0, 0.15, 1.1, 0.15]], [Math.max(Dv, m1 + 0.8), [-0.95, 2.4, 4.3, 0.15, 1.1, 0.1]]];
  const C = ruta(K, s).slice(); if (fl > 0.05) { C[0] += 0.04 * fl * Math.sin(s * 80); C[1] += 0.04 * fl * Math.cos(s * 70); }
  camR(W, C);
}

// ——— scene 3 · «Holiday return windows vary, too: §37% of big retailers stretch them, §{ding}35% shorten them» ———
// Two counters in a line; on each counter top, a row of day tiles: the far one grows (turquoise), the near one shrinks (red).
const PASO_T = 0.34;
function fila(X, n, cx, y, z, rojo, entra, sale_) {
  // n tiles (float: the last one slides in or falls off), centred on cx
  const total = Math.ceil(n), x0 = cx - (Math.max(n, 1) - 1) * PASO_T / 2;
  for (let i = 0; i < total; i++) {
    const parte = Math.min(1, n - i);
    if (parte <= 0) continue;
    if (sale_) X.baldosa({ x: x0 + i * PASO_T, y: y - (1 - parte) * 0.9, z: z + (1 - parte) * 0.3, rz: (1 - parte) * 1.2, rojo, esc: 0.4 + 0.6 * parte });
    else X.baldosa({ x: x0 + i * PASO_T + (1 - parte) * 0.6, y, z, rojo, esc: parte });
  }
}
function esc3(W, X, s, mk, res, Dv) {
  const m0 = mk(0, 1.8), m1 = mk(1, 3.5);
  const LEJOS = [-0.15, -2.7], CERCA = [0.2, 0.0], YT = X.MH + 0.07 + 0.16;
  X.mostrador(0, { x: CERCA[0], z: CERCA[1], reg: false, placa: { txt: 'blanca|HOLIDAY|RETURNS' } });
  X.mostrador(1, { x: LEJOS[0], z: LEJOS[1], reg: false, placa: { txt: 'blanca|HOLIDAY|RETURNS' } });
  // far row: 5 → 8 tiles from m0 (one every 0.22 s); near row: 5 → 2 from m1
  const nL = 5 + 3 * tramo(s, m0 + 0.1, m0 + 0.75), nC = 5 - 3 * tramo(s, m1 + 0.1, m1 + 0.75);
  fila(X, nL, LEJOS[0], YT, LEJOS[1] + 0.05, false, true, false);
  fila(X, nC, CERCA[0], YT, CERCA[1] + 0.05, true, false, true);
  W.rotulo('p37', '37%', LEJOS[0], YT + 0.42, LEJOS[1] + 0.1, q(s, m0, 0.3), TQ, 0.32);
  W.rotulo('p35', '35%', CERCA[0], YT + 0.42, CERCA[1] + 0.1, q(s, m1, 0.3), ROJ, 0.3);
  if (s > m0 + 0.75 && s < m0 + 1.3) { const u = tramo(s, m0 + 0.75, m0 + 1.3); X.halo(0, { x: LEJOS[0] + 1.0, y: YT, z: LEJOS[1] + 0.2, esc: 1 + 3 * sale(u), op: 0.8 * (1 - u), color: 0x5eead4 }); }
  if (s > m1 + 0.75 && s < m1 + 1.3) { const u = tramo(s, m1 + 0.75, m1 + 1.3); X.halo(1, { x: CERCA[0], y: YT, z: CERCA[1] + 0.2, esc: 1 + 3 * sale(u), op: 0.8 * (1 - u), color: 0xef4444 }); }
  const K = [[0, [1.1, 3.5, 5.3, 0.0, 0.95, -1.4]], [m0, [0.6, 3.3, 4.4, -0.05, 1.0, -1.6]], [m1 - 0.1, [0.5, 3.2, 4.1, -0.05, 1.05, -1.8]],
    [m1 + 0.35, [0.75, 2.75, 4.1, 0.15, 1.0, -0.7]], [Math.max(Dv, m1 + 1.3), [0.95, 2.9, 4.5, 0.1, 1.0, -0.9]]];
  camR(W, ruta(K, s));
}

// ——— scene 4 · «But in California and New York, §if a store doesn't post its return limits, §{tic}you get 30 days to return it» ———
function esc4(W, X, s, mk, res, Dv) {
  const m0 = mk(0, 2.0), m1 = mk(1, 4.4);
  const pulso = s > m0 && s < m1 ? 0.5 + 0.5 * Math.sin((s - m0) * 9) : 0;
  X.mostrador(0, { x: 0, z: 0, placa: { txt: 'vacia|?', esc: 1 + 0.04 * pulso } });
  if (s > m0 && s < m1) X.halo(0, { x: 0, y: 0.56, z: 0.5, esc: 2.6 + 0.6 * pulso, op: 0.35 + 0.3 * pulso, color: 0xf5b94a });
  // The hero waits with the gift in front of the counter, right of the empty frame; it lights up when the 30th page lands.
  const per = Math.min(0.045, Math.max(0.03, (Dv - m1 - 0.9) / 29)), tF = m1 + 0.25 + 29 * per;
  const hx = 0.62, hz = 1.35, g = -2.75 + 0.06 * Math.sin(s * 1.3);
  W.heroe({ x: hx, z: hz, gira: g, luz: s > tF ? 0.3 + 0.7 * suave(tramo(s, tF, tF + 0.4)) : 0.3 }); brazos(W.H, 1, 1);
  const mp = manos(hx, hz, g, 1, 1.06, 0); X.regalo({ x: mp[0], y: mp[1] - 0.03, z: mp[2], ry: g });
  // The calendar drops in at {tic} above the counter and flips DAY 1 … DAY 30.
  if (s > m1 - 0.25) {
    const cae = sale(tramo(s, m1 - 0.25, m1 + 0.15)), k = s < m1 + 0.25 ? -1 : Math.floor((s - m1 - 0.25) / per);
    const abajo = Math.min(30, Math.max(1, k + 2)), hoja = k >= 0 && k < 29 ? k + 1 : null, a = k >= 0 && k < 29 ? (s - m1 - 0.25) / per - k : 0;
    X.calendario({ x: -0.15, y: 2.75 + 2.2 * (1 - cae), z: 0.1, ry: 0.08, esc: 1.05, abajo: s < m1 + 0.25 ? 1 : abajo, hoja: s < m1 + 0.25 ? null : hoja, a, halo: s > tF ? 0.9 * tramo(s, tF, tF + 0.15) : 0 });
    if (s > tF && s < tF + 0.6) { const u = tramo(s, tF, tF + 0.6); X.halo(1, { x: -0.15, y: 2.2, z: 0.4, esc: 1 + 4 * sale(u), op: 0.8 * (1 - u), color: 0x5eead4 }); }
  }
  const K = [[0, [-1.0, 2.2, 5.2, 0.25, 1.0, 0.5]], [m0, [-0.45, 1.15, 2.6, 0.0, 0.62, 0.2]], [m1 - 0.05, [-0.25, 1.05, 2.3, 0.0, 0.6, 0.25]],
    [m1 + 0.35, [0.35, 2.05, 3.6, -0.15, 2.0, 0.1]], [Math.max(Dv, m1 + 2.4), [0.75, 1.95, 4.5, -0.05, 1.7, 0.1]]];
  camR(W, ruta(K, s));
}

// ——— scene 5 · «Today, snap a photo of the return policy before you buy, §and keep the gift receipt. §{pop}Federal law gives you zero days» ———
function esc5(W, X, s, mk, res, Dv) {
  const m0 = mk(0, 3.4), m1 = mk(1, 5.3), tF = res[0] ? res[0].ini + 0.15 : 1.6;
  if (s >= m1) {
    // Last shot: the hook again. The gift (receipt under the ribbon) bounces off «NO REFUND / REQUIRED BY LAW». Cut on «0 DAYS».
    const tb = m1 + 0.28, r = regaloVuelo(s, tb);
    X.mostrador(0, { x: 0, z: 0, reg: false, dx: s > tb && s < tb + 0.6 ? 0.05 * Math.exp(-(s - tb) * 9) * Math.sin((s - tb) * 60) : 0, placa: placaGolpe(s, tb) });
    X.regalo(Object.assign(r, { recibo: 1, esc: 0.85 }));
    X.pila(9, { x: 0, z: PILA_Z, t0: 0, dur: 1 });
    if (s > tb && s < tb + 0.5) { const u = tramo(s, tb, tb + 0.5); X.halo(0, { x: CAJA_H[0], y: CAJA_H[1], z: CAJA_H[2] - 0.1, esc: 0.6 + 3.2 * sale(u), op: 0.95 * (1 - u), color: 0xef4444 }); }
    const u = s - m1;
    camR(W, [0.35 - 0.03 * u, 1.9 - 0.03 * u, 4.6 - 0.2 * u, 0.0, 1.25, 0.0]);
    return;
  }
  X.mostrador(0, { x: 0, z: 0, placa: { txt: 'blanca|RETURN|POLICY' } });
  X.cartelito({ x: 0.35, y: X.MH + 0.07, z: 0.02, ry: 0.05 });
  const hx = 0.25, hz = 1.75, g = PI - 0.12;
  W.heroe({ x: hx, z: hz, gira: g, luz: 0.55 });
  if (s < m0 - 0.2) {
    // Over the shoulder: the phone frames the sign; shutter flash on «return policy».
    const qp = 0.3; brazos(W.H, 1, qp);
    const mp = manos(hx, hz, g, qp, 1.06, 0), fl = s > tF ? Math.exp(-(s - tF) * 7) : 0;
    X.movil({ x: mp[0], y: mp[1] + 0.06, z: mp[2], ry: g + PI, rx: 0.12, flash: fl, hecha: s > tF + 0.25 });
    if (s > tF && s < tF + 0.4) X.halo(0, { x: 0.35, y: X.MH + 0.5, z: 0.1, esc: 2.5, op: 0.9 * (1 - tramo(s, tF, tF + 0.4)), color: 0xffffff });
    camR(W, ruta([[0, [1.5, 2.6, 3.3, 0.3, 1.72, 0.65]], [Math.max(m0 - 0.2, 1), [1.35, 2.55, 3.1, 0.3, 1.75, 0.7]]], s));
    return;
  }
  // «and keep the gift receipt»: the receipt prints out of the register and flies under the ribbon of the gift in the hero's hands.
  brazos(W.H, 1, 1);
  const mp = manos(hx, hz, g, 1, 1.06, 0), C = [mp[0], mp[1] - 0.03, mp[2] - 0.02];
  const tIn = m0 + 0.75, tOut = Math.min(m0 + 1.3, m1 - 0.25);
  X.regalo({ x: C[0], y: C[1], z: C[2], ry: g + 0.2 * Math.sin(s * 2), recibo: s > tOut ? sale(tramo(s, tOut, tOut + 0.25)) : 0 });
  const BOCA = [-0.5, X.MH + 0.33, 0.06];
  if (s < tOut) {
    if (s < tIn) X.recibo({ x: BOCA[0], y: BOCA[1], z: BOCA[2], rx: -0.25, largo: sale(tramo(s, m0 - 0.1, tIn)) });
    else { const u = tramo(s, tIn, tOut), p = mezcla(BOCA, [C[0] + 0.1, C[1] + 0.2, C[2]], suave(u)); p[1] += 0.45 * Math.sin(u * PI); X.recibo({ x: p[0], y: p[1], z: p[2], rx: -0.25 - 1.5 * u, ry: 2 * u, rz: 0.5 * u }); }
  }
  if (s > tOut && s < tOut + 0.5) { const u = tramo(s, tOut, tOut + 0.5); X.halo(1, { x: C[0], y: C[1] + 0.3, z: C[2], esc: 0.6 + 2.6 * sale(u), op: 0.85 * (1 - u), color: 0x5eead4 }); }
  camR(W, ruta([[m0 - 0.2, [-1.9, 2.4, 4.9, -0.1, 1.2, 0.5]], [Math.max(m1, m0 + 1.5), [-1.6, 2.25, 4.4, -0.1, 1.2, 0.55]]], s));
}
`;

// 2D layer: 2–4 word labels in the lower-middle third (y ≈ 1.335), the big counter / figure labels a bit higher, a small note.
const nota = (txt) => `<div class="nota">${txt}</div>`;
const rt = (cls, html, top) => `<div class="rt ${cls}" data-t="translateX(-50%)"${top ? ` style="top:${top}px"` : ''}>${html}</div>`;
const ESCENAS = [
  // 0 · Hook: the counter already runs at frame 0 and stops on $849.9 BILLION at 0.75 s; it pulses with «$850 billion».
  { html: () => `${rt('g amb', '<small>RETURNED IN A YEAR · U.S.</small><span class="a c">$0</span>', 1290)}
      ${nota('Returns projected for 2025: 15.8% of sales, 17% at holidays.<br>Retail trade group report (NRF, Oct 2025, latest edition)')}`,
    anim: function (s, e, el) {
      const r = el.querySelector('.rt'), c = r.querySelector('.c'), u = sale(tramo(s, -0.35, 0.75));
      c.textContent = u >= 1 ? '$849.9 BILLION' : '$' + Math.round(849.9e9 * u).toLocaleString('en-US');
      const res = e.seg[0].res, tN = res[1] ? res[1].ini : 4.6;
      const g1 = s >= 0.75 ? Math.exp(-(s - 0.75) * 5) : 0, g2 = s >= tN ? Math.exp(-(s - tN) * 4) : 0, g = Math.max(g1, g2);
      r.style.opacity = 1; r.style.transform = 'translateX(-50%) scale(' + (1 + 0.14 * g) + ')';
      r.style.boxShadow = '0 0 ' + Math.round(70 * g) + 'px rgba(245,185,74,' + (0.9 * g).toFixed(2) + ')';
      el.querySelector('.nota').style.opacity = 1;
    } },
  // 1 · UNLESS IT'S DEFECTIVE → RETURNS = STORE POLICY → EACH STORE, ITS OWN RULES.
  { html: () => `${rt('amb', 'UNLESS IT\'S <span class="a">DEFECTIVE</span>')}${rt('turq', 'RETURNS = <span class="t">STORE POLICY</span>')}${rt('turq p', 'EACH STORE, <span class="t">ITS OWN RULES</span>')}
      ${nota('Defective or misrepresented items are a different case<br>(warranties, state law). Example policies, no real stores.')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.3, m1 = M[1] != null ? M[1] : 2.8, r = el.querySelectorAll('.rt');
      ver(r[0], s, 0.05, m0); ver(r[1], s, m0 + 0.05, m1); ver(r[2], s, m1 + 0.05); ver(el.querySelector('.nota'), s, m1 + 0.3); } },
  // 2 · CAN THEY SAY NO? → IF IT'S THEIR POLICY: YES.
  { html: () => `${rt('amb', 'CAN THEY <span class="a">SAY NO</span>?')}${rt('g roja', '<small>IF IT\'S THEIR POLICY</small><span class="r">YES</span>', 1300)}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m1 = M[1] != null ? M[1] : 3.2, r = el.querySelectorAll('.rt');
      ver(r[0], s, 0.05, m1); ver(r[1], s, m1 + 0.02); } },
  // 3 · HOLIDAY RETURN WINDOWS VARY → 37% STRETCH THEM → 35% SHORTEN THEM.
  { html: () => `${rt('amb p', 'HOLIDAY RETURN <span class="a">WINDOWS VARY</span>')}${rt('turq g2', '<span class="t">37%</span> STRETCH THEM')}${rt('roja g2', '<span class="r">35%</span> SHORTEN THEM')}
      ${nota('Survey of 358 large U.S. retailers ($500M+ revenue),<br>Aug–Sep 2025 · NRF & Happy Returns (latest)')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.8, m1 = M[1] != null ? M[1] : 3.5, r = el.querySelectorAll('.rt');
      ver(r[0], s, 0.05, m0); ver(r[1], s, m0 + 0.05, m1); ver(r[2], s, m1 + 0.05); ver(el.querySelector('.nota'), s, m0 + 0.2); } },
  // 4 · IN CALIFORNIA & NEW YORK → POLICY NOT POSTED? → YOU GET 30 DAYS.
  { html: () => `${rt('turq p', 'IN <span class="t">CALIFORNIA</span> &amp; <span class="t">NEW YORK</span>')}${rt('amb', 'POLICY <span class="a">NOT POSTED</span>?')}${rt('g turq', '<small>YOU GET</small><span class="t">30 DAYS</span>', 1290)}
      ${nota('From the purchase date, with proof of purchase.<br>CA Civ. Code §1723 · NY Gen. Bus. Law §218-a · exceptions')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 2.0, m1 = M[1] != null ? M[1] : 4.4, r = el.querySelectorAll('.rt');
      ver(r[0], s, 0.05, m0); ver(r[1], s, m0 + 0.05, m1); ver(r[2], s, m1 + 0.1); ver(el.querySelector('.nota'), s, m1 + 0.3); } },
  // 5 · SNAP THE RETURN POLICY → KEEP THE GIFT RECEIPT → FEDERAL LAW GIVES YOU 0 DAYS (last frame).
  { html: () => `${rt('turq', 'SNAP THE <span class="t">RETURN POLICY</span>')}${rt('turq', 'KEEP THE <span class="t">GIFT RECEIPT</span>')}${rt('g roja', '<small>FEDERAL LAW GIVES YOU</small><span class="r">0 DAYS</span>', 1290)}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 3.4, m1 = M[1] != null ? M[1] : 5.3, r = el.querySelectorAll('.rt');
      ver(r[0], s, 0.1, m0); ver(r[1], s, m0 + 0.05, m1); ver(r[2], s, m1 + 0.02); } }
];

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar();
  const ultima = k === ESC.length - 1, Dv = (e.fin - e.ini) - (ultima ? 0 : 0.3);
  const M = e.seg.flatMap(g => g.marcas), res = e.seg.flatMap(g => g.res);
  const mk = (j, def) => (M[j] != null ? M[j] : def);
  W.cam.up.set(0, 1, 0);
  [gancho, esc1, esc2, esc3, esc4, esc5][k](W, X, s, mk, res, Dv);
  W.multitud(t, { directo: () => ({ x: -60, z: -60, esc: 0 }) });
};

const REEL = pildora3d({
  slug: 'en-holiday-returns', cuenta: 'en',
  T: { en: { titulo: 'No federal law makes a store take back your gift', guion: GUION } },
  voz: VOZ_ELEVEN,
  sub: { max: 4, largo: 20, sinSuelta: true },
  fijo: () => `<div class="hud i fmt">MONEY, EXPLAINED</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>`,
  cssExtra: CSS, scriptExtra: SCRIPT,
  escenas: ESCENAS, tres: TRES,
  cola: 0.8, corte2d: 'seco',
  texto: { en: TEXTO }
});

const pildoras = { 'en-holiday-returns': REEL };

module.exports = { pildoras };
