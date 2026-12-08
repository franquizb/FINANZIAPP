// Long format (30–45 s) · @finanziapp (US), in 3D (reels-voz/tres.js), series «Money, explained».
// en-twelve-days-cost · «A partridge in a pear tree: $430. All twelve days of gifts: $52,983.»
// Final, verified script: guiones/2026-12-en-twelve-days-cost.md (visual hook, scenes, cuadra(), sources, post, cover).
// To publish Friday Dec 11, 2026, 11:00 New York.
//
// Sources (checked 8 Dec 2026). The bank is named only as the source (post text), never promoted; on screen: «a bank's annual index».
// - PNC, press release «PNC's 2026 Christmas Price Index: Holiday Inflation Cools, but the Band Gets a Raise», PITTSBURGH,
//   Dec. 1, 2026 /PRNewswire/ (43rd year). Traditional table 2025 → 2026: partridge-and-pear-tree line 420.18 → 430.18 (partridge
//   20.18 flat, pear tree 400 → 410, +2.5%), turtle doves 750 → 750, French hens 346.50 → 360 (+3.9%), calling birds 599.96 flat,
//   gold rings 1,649.90 flat, geese 930 flat, swans 13,125 → 13,387.50 (+2.0%), maids 151.60 (restated) → 156.16 (+3.0%), ladies
//   dancing 8,856.88 → 9,193.44 (+3.8%), lords 16,836.14 → 17,000 (+1.0%), pipers 3,797.48 → 4,076.10 (+7.3%), drummers
//   4,106.08 → 4,450 (+8.4%, the largest). Total 51,569.72 → 52,983.24 (+2.7%); True Cost of Christmas (every repetition in the
//   song, 364 gifts) 219,010.98 → 223,602.76 (+2.1%); core (without swans) 38,444.72 → 39,595.74 (+3.0%). «Together, performer
//   costs rose 3.3%, while the cost of physical goods increased a more modest 1.6%.» BLS CPI 3.7% (September, energy +20.4%).
//   Methodology: maids now priced with USDA farm wage growth instead of the federal minimum wage; 2025 restated (originally
//   published total 51,476.12; the 93.60 gap is the maids). Read on the release as carried by Webull/Finviz (PR Newswire text):
//   https://www.webull.com/news/16018285593568256 · https://finviz.com/news/428335/pncs-2026-christmas-price-index-holiday-inflation-cools-but-the-band-gets-a-raise
// - PNC Insights, «The Cost of Christmas Rises in PNC's 2026 Index», Dec 1, 2026 (same totals and percentages; CIO quote: «Goods
//   are having a silent night, while labor-intensive services are still making plenty of noise»).
//   https://www.pnc.com/insights/wealth-management/markets-economy/the-cost-of-christmas-rises-in-pncs-2026-index.html
// - PNC Christmas Price Index page (2026 prices for the 12 gifts, the same as the release): https://www.pnc.com/en/about-pnc/topics/pnc-christmas-price-index.html
// No brands or stores on screen; no politics.
const { pildora3d } = require('./tres');
const { VOZ_NARRADOR } = require('./_comun');
const { cuadra } = require('../reels/_comun');

// ——— all the checks in the script (guiones/2026-12-en-twelve-days-cost.md, «Cuentas») ———
const R1 = x => Math.round(x * 10) / 10, R0 = Math.round;
// cents, in the song's order (day 1 … day 12)
const C26 = [43018, 75000, 36000, 59996, 164990, 93000, 1338750, 15616, 919344, 1700000, 407610, 445000];
const C25 = [42018, 75000, 34650, 59996, 164990, 93000, 1312500, 15160, 885688, 1683614, 379748, 410608];
const suma = a => a.reduce((x, y) => x + y, 0);
const PERF = [7, 8, 9, 10, 11], COSAS = [0, 1, 2, 3, 4, 5, 6];
const de = (a, ix) => suma(ix.map(i => a[i]));
const veces = a => a.reduce((x, v, i) => x + v * (12 - i), 0);   // gift of day d is given on days d…12 → 13 − d times
cuadra('total 2026 = suma de los 12', suma(C26), 5298324);
cuadra('total 2025 (reexpresado) = suma de los 12', suma(C25), 5156972);
cuadra('subida total %', R1((suma(C26) / suma(C25) - 1) * 100), 2.7);
cuadra('coste verdadero 2026', veces(C26), 22360276);
cuadra('coste verdadero 2025', veces(C25), 21901098);
cuadra('coste verdadero %', R1((veces(C26) / veces(C25) - 1) * 100), 2.1);
cuadra('364 regalos', Array.from({ length: 12 }, (_, i) => (i + 1) * (12 - i)).reduce((x, y) => x + y, 0), 364);
cuadra('artistas %', R1((de(C26, PERF) / de(C25, PERF) - 1) * 100), 3.3);
cuadra('cosas %', R1((de(C26, COSAS) / de(C25, COSAS) - 1) * 100), 1.6);
cuadra('artistas 2026 $', de(C26, PERF), 3487570);
cuadra('artistas = dos tercios de la cuenta', R0(de(C26, PERF) / suma(C26) * 100), 66);
cuadra('artistas / cosas', R1(de(C26, PERF) / de(C26, COSAS)), 1.9);
cuadra('artistas: parte de la subida', R0((de(C26, PERF) - de(C25, PERF)) / (suma(C26) - suma(C25)) * 100), 80);
cuadra('núcleo sin cisnes', suma(C26) - C26[6], 3959574);
cuadra('núcleo %', R1(((suma(C26) - C26[6]) / (suma(C25) - C25[6]) - 1) * 100), 3.0);
const pct = i => R1((C26[i] / C25[i] - 1) * 100);
cuadra('% de cada regalo', C26.map((_, i) => pct(i)).join('/'), '2.4/0/3.9/0/0/0/2/3/3.8/1/7.3/8.4');
cuadra('tambores, el que más sube', Math.max(...C26.map((_, i) => pct(i))), 8.4);
cuadra('voz: $430 (430,18)', R0(C26[0] / 100), 430);
cuadra('voz: $52,983 (52.983,24)', Math.floor(suma(C26) / 100), 52983);
cuadra('voz: $223,603 (223.602,76)', R0(veces(C26) / 100), 223603);
cuadra('2025 publicado original + diferencia de las criadas', 5147612 + (15160 - 5800), 5156972);

// ——— what is on screen besides the script's checks ———
const LOTES = [
  { k: 'tree', x: 0, z: 2.3 }, { k: 'doves', x: -1.75, z: 2.3 }, { k: 'hens', x: 1.75, z: 2.3 },
  { k: 'calling', x: -1.75, z: 0.85 }, { k: 'rings', x: 0, z: 0.85 }, { k: 'geese', x: 1.75, z: 0.85 },
  { k: 'swans', x: -1.75, z: -0.6 }, { k: 'maids', x: 0, z: -0.6 }, { k: 'ladies', x: 1.75, z: -0.6 },
  { k: 'lords', x: -1.75, z: -2.05 }, { k: 'pipers', x: 0, z: -2.05 }, { k: 'drummers', x: 1.75, z: -2.05 }
].map((o, i) => ({ ...o, c: C26[i], dia: i + 1, gente: PERF.includes(i) }));
const ATERRIZA = [0.3, 0.42, 0.54, 0.66, 0.78, 0.9, 1.04, 1.18, 1.32, 1.46, 1.6, 1.76];
const CAE = 0.45;
cuadra('pantalla: 2 regalos ya cayendo en el fotograma 0', ATERRIZA.filter(t => t - CAE < 0).length, 2);
cuadra('pantalla: el árbol aterriza antes de 0,7 s', ATERRIZA[0] < 0.7, true);
cuadra('pantalla: contador final', suma(LOTES.map(l => l.c)), 5298324);
const precio = c => '$' + (c / 100).toLocaleString('en-US', { minimumFractionDigits: c % 100 ? 2 : 0, maximumFractionDigits: 2 });
const ETIQ = LOTES.map(l => precio(l.c));
cuadra('pantalla: etiquetas', ETIQ.join(' '), '$430.18 $750 $360 $599.96 $1,649.90 $930 $13,387.50 $156.16 $9,193.44 $17,000 $4,076.10 $4,450');
cuadra('pantalla: «×n» de cada regalo', LOTES.map(l => 13 - l.dia).join(), '12,11,10,9,8,7,6,5,4,3,2,1');
cuadra('pantalla: barra roja 66 %', Math.round(de(C26, PERF) / suma(C26) * 100) / 100, 0.66);
cuadra('pantalla: $34,876 de $52,983', [R0(de(C26, PERF) / 100), Math.floor(suma(C26) / 100)].join(), '34876,52983');

const TEXTO = `All 12 gifts from "The Twelve Days of Christmas" cost $52,983.24 this year.

That's a bank's annual Christmas Price Index (43rd edition, out Dec 1), up 2.7% from a restated $51,569.72, below September's 3.7% CPI. Count every gift each time the song repeats it, 364 in all, and the "true cost" is $223,602.76.

What moved it: people, not things. Drummers +8.4%, pipers +7.3%, ladies dancing +3.8%. The gold rings stayed flat at $1,649.90. Overall, performers rose 3.3% and physical goods 1.6%, and the five performer gifts ($34,875.70) are about two-thirds of the bill. The index's takeaway: labor-heavy services are rising faster than goods.

The same thing can happen in a holiday budget: the dinner out, the show, the haircut, the delivery fees. They rarely make the gift list, but they add up.

Today: set one total cap for all your gifts before you shop, and put services and experiences inside it.

Note: this year the maids are priced with farm wage growth instead of the federal minimum wage, so last year's total was restated.
Source: PNC Christmas Price Index 2026 (news release, Dec 1, 2026).
Educational only, not financial advice.

#christmas #holidaybudget #inflation #personalfinance`;
cuadra('texto: ≤ 1.900 caracteres', TEXTO.length <= 1900, true);
cuadra('texto: 4 hashtags', (TEXTO.match(/#\w+/g) || []).length, 4);

const GUION = [
  [0, 'A partridge in a pear tree: *$430*. §{pop}All twelve days of gifts: *$52,983*.'],
  [1, 'That\'s a bank\'s yearly index, up *2.7%*. §Count every gift each time the song repeats it, §{ding}and it\'s *364 gifts*: *$223,603*.'],
  [2, 'So what got pricier: §the birds, §or the people?'],
  [3, 'The people. §Drummers are up *8.4%*, §pipers *7.3%*. §{tic}The gold rings? *Flat*.'],
  [4, 'The performers rose *3.3%*, §the goods only *1.6%*, §{caja}and the people are *two-thirds* of the bill. §The index\'s point: services are rising faster than things.'],
  [5, 'So set one total cap for all your gifts before you shop. §Even true love needed one: §{pop}*$52,983*.']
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
  .rt .a { color: #f5b94a; } .rt .r { color: #f87171; } .rt .t { color: #5eead4; } .rt .gr { color: #94a3b8; }
  .rt small { display: block; font: 700 26px/1.5 ${MONO}; letter-spacing: .08em; color: #cbd5e1; }
  .nota { position: absolute; left: 70px; top: 1436px; max-width: 820px; font: 600 22px/1.25 ${MONO}; color: #b6c2d4; background: rgba(7,11,22,.84);
    border-radius: 10px; padding: 4px 12px; opacity: 0; }
  .chip { position: absolute; top: 505px; background: rgba(9,14,27,.9); border: 3px solid #cbd5e1; border-radius: 20px; padding: 6px 22px 10px;
    font-variant-numeric: tabular-nums; white-space: nowrap; }
  .chip small { display: block; font: 700 22px/1.35 ${MONO}; letter-spacing: .14em; color: #94a3b8; }
  .chip b { display: block; font-size: 62px; line-height: 1.02; font-weight: 900; color: #fff; letter-spacing: -.01em; }
  .chip.izq { left: 66px; } .chip.der { right: 66px; text-align: right; }
  .chip.roja { border-color: #f87171; } .chip.roja b { color: #f87171; } .chip.gris b { color: #cbd5e1; } .chip.amb { border-color: #f5b94a; } .chip.amb b { color: #f5b94a; }
  .chip b .g { color: #94a3b8; }
`;

// 3D world of this video: 12 round stands in a 3 × 4 grid (one per day of the song), the pear tree with its partridge, birds
// (doves, hens, calling birds, geese, swans), five gold rings, drums, pipes and pails for the performers (the performers are the
// mannequins of tres.js, three per stand), glowing columns and bars. Everything is switched off at the start of each frame.
const SCRIPT = `
const PI = Math.PI, TQH = 0x2dd4bf;
const suave = (x) => x * x * (3 - 2 * x);
function ver(n, s, a, b) { if (!n) return; let p = a < -0.5 ? 1 : rebote(tramo(s, a - 0.1, a + 0.25)); if (b != null) p *= 1 - tramo(s, b - 0.12, b); aparece3(n, p); }
// Several shots per scene with hard cuts; every shot keeps moving (orbit or dolly).
const plano = (s, P) => { let j = 0; while (j + 1 < P.length && s >= P[j + 1][0]) j++; return P[j][1](s - P[j][0], s); };
const orb = (cx, cz, r, h, a0, va, ly, u) => [cx + r * Math.sin(a0 + va * u), h, cz + r * Math.cos(a0 + va * u), cx, ly, cz];
const dol = (A, B, dur, u) => A.map((v, j) => v + (B[j] - v) * Math.min(1, u / dur));

const LOTES = ${JSON.stringify(LOTES)}, ATERRIZA = ${JSON.stringify(ATERRIZA)}, CAE = ${CAE}, ETIQ = ${JSON.stringify(ETIQ)};
const TFIN = ATERRIZA[ATERRIZA.length - 1];
const TOTAL = ${suma(C26)}, VERDAD = ${veces(C26)};
const precioC = (c) => '$' + (c / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
// Counter of the hook: every gift adds its price while it falls (never stops between gifts).
const totalG = (s) => Math.round(LOTES.reduce((a, l, i) => a + l.c * Math.min(1, Math.max(0, (s - ATERRIZA[i] + CAE) / CAE)), 0));
// A gift of the hook at instant s: falling (dy, tilt), landed (small bounce) or not out yet (null).
function caida(i, s) {
  const T0 = ATERRIZA[i];
  if (s < T0 - CAE) return null;
  if (s < T0) { const u = (s - T0 + CAE) / CAE; return { dy: (i === 0 ? 2.0 : 3.4) * (1 - u * u), rx: 0.6 * (1 - u) * (i % 2 ? 1 : -1), rz: 0.4 * (1 - u), cae: true }; }
  const d = s - T0; return { dy: 0.14 * Math.exp(-d * 9) * Math.abs(Math.sin(d * 24)), rx: 0, rz: 0 };
}

const X3 = (() => {
  const W = W3, T = W.T, S = W.S, objs = [], sueltos = [];
  const grupo = () => { const g = new T.Group(); g.visible = false; S.add(g); objs.push(g); return g; };
  const mat = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6, metalness: 0.05 }, o || {}));
  const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding; return { c, x: c.getContext('2d'), tx }; };
  const haloTx = (() => { const l = lienzo(256, 256), g = l.x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); l.x.fillStyle = g; l.x.fillRect(0, 0, 256, 256); l.tx.needsUpdate = true; return l.tx; })();
  const malla = (geo, m, x, y, z, padre) => { const o = new T.Mesh(geo, m); o.position.set(x || 0, y || 0, z || 0); o.castShadow = true; o.receiveShadow = true; padre.add(o); return o; };
  const esf = new T.SphereGeometry(1, 18, 12);

  // ——— the 12 stands: a dark disc with a glowing rim (its colour tells goods from people later) ———
  const geoPed = new T.CylinderGeometry(0.72, 0.78, 0.1, 40), geoAro = new T.TorusGeometry(0.75, 0.028, 8, 56), mPed = mat(0x1a2336, { roughness: 0.75 });
  const PED = LOTES.map((l) => { const g = grupo(); malla(geoPed, mPed, 0, 0.05, 0, g);
    const aro = new T.Mesh(geoAro, new T.MeshBasicMaterial({ color: 0x475569, transparent: true, toneMapped: false })); aro.rotation.x = PI / 2; aro.position.y = 0.1; g.add(aro);
    g.position.set(l.x, 0, l.z); return { g, aro }; });
  function pedestal(i, color, op) { const p = PED[i]; p.g.visible = true; p.aro.material.color.set(color || '#475569'); p.aro.material.opacity = op == null ? 0.7 : op; }

  // ——— birds: body, tail, optional neck, head, beak, legs (o: x, z, col, esc, ry, cuello, pico, cresta) ———
  const mPata = mat(0xf59e0b);
  function ave(padre, o) {
    const a = new T.Group(); a.position.set(o.x, 0.1, o.z); a.rotation.y = o.ry || 0; a.scale.setScalar(o.esc || 1); padre.add(a);
    const m = mat(o.col, { roughness: 0.55 }), cu = o.cuello || 0, hx = 0.14 + (cu ? 0.06 : 0), hy = 0.25 + cu;
    malla(esf, m, 0, 0.16, 0, a).scale.set(0.16, 0.11, 0.1);
    const cola = malla(new T.ConeGeometry(0.06, 0.15, 8), m, -0.18, 0.2, 0, a); cola.rotation.z = PI / 2 + 0.45;
    if (cu) { const n = malla(new T.CylinderGeometry(0.028, 0.04, cu + 0.04, 8), m, 0.13, 0.2 + cu / 2, 0, a); n.rotation.z = -0.3; }
    malla(esf, m, hx, hy, 0, a).scale.setScalar(0.066);
    const p = malla(new T.ConeGeometry(0.024, 0.08, 8), mat(o.pico || 0xf59e0b), hx + 0.08, hy - 0.01, 0, a); p.rotation.z = -PI / 2;
    if (o.cresta) malla(new T.BoxGeometry(0.07, 0.05, 0.016), mat(0xdc2626), hx, hy + 0.065, 0, a);
    [-1, 1].forEach(sz => malla(new T.CylinderGeometry(0.009, 0.009, 0.08, 5), mPata, 0, 0.04, sz * 0.04, a));
    return a;
  }
  const corro = (n, r) => Array.from({ length: n }, (_, j) => { const a = j * 2 * PI / n + 0.4; return { x: n === 1 ? 0 : r * Math.sin(a), z: n === 1 ? 0 : r * Math.cos(a), ry: -a + PI / 2 + 0.6 * Math.sin(j * 3) }; });
  const CONT = {}, AVES = {};
  // 1 · the pear tree with gold pears and the partridge on top
  (() => { const g = grupo(); CONT.tree = g;
    malla(new T.CylinderGeometry(0.06, 0.09, 0.42, 10), mat(0x6b4226), 0, 0.31, 0, g);
    [[0.52, 0.5, 0.62], [0.42, 0.45, 0.86], [0.3, 0.38, 1.08]].forEach(([r, h, y]) => malla(new T.ConeGeometry(r, h, 18), mat(0x2f7d4a, { roughness: 0.7 }), 0, y, 0, g));
    const mPera = mat(0xe8c547, { roughness: 0.35, emissive: 0x3a2c05 });
    [[0.32, 0.55, 0.2], [-0.3, 0.6, 0.18], [0.16, 0.84, -0.22], [-0.18, 0.88, 0.24], [0.26, 0.62, -0.25], [0.05, 1.05, 0.2]].forEach(([x, y, z]) => malla(esf, mPera, x, y, z, g).scale.set(0.06, 0.08, 0.06));
    const pd = ave(g, { x: 0, z: 0, col: 0x8a5a33, esc: 0.9, ry: -0.5 }); pd.position.y = 1.2; AVES.tree = [pd]; })();
  const bandada = (k, n, r, o) => { const g = grupo(); CONT[k] = g; AVES[k] = corro(n, r).map(p => ave(g, Object.assign({}, o, p))); };
  bandada('doves', 2, 0.3, { col: 0xd5dbe5, esc: 1.25 });
  bandada('hens', 3, 0.36, { col: 0xa0562b, esc: 1.25, cresta: true, pico: 0xfbbf24 });
  bandada('calling', 4, 0.4, { col: 0x5d6f95, esc: 1.05 });
  bandada('geese', 6, 0.44, { col: 0xf1f5f9, esc: 1.1, cuello: 0.1, pico: 0xf97316 });
  bandada('swans', 7, 0.46, { col: 0xffffff, esc: 1.05, cuello: 0.22, pico: 0xf97316 });
  // 5 · five gold rings, upright on a little stand
  const ANILLOS = [];
  (() => { const g = grupo(); CONT.rings = g; const mOro = mat(0xf5c542, { metalness: 0.9, roughness: 0.22, emissive: 0x3d2c00 });
    malla(new T.BoxGeometry(1.0, 0.08, 0.24), mat(0x0f172a, { roughness: 0.5 }), 0, 0.14, 0, g);
    for (let j = 0; j < 5; j++) { const r = malla(new T.TorusGeometry(0.11, 0.032, 12, 32), mOro, -0.4 + j * 0.2, 0.33, 0, g); ANILLOS.push(r); } })();
  function lote(i, o) {
    const k = LOTES[i].k, g = CONT[k]; if (!g) return; o = o || {};
    g.visible = true; g.position.set(LOTES[i].x, o.dy || 0, LOTES[i].z); g.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
    g.scale.setScalar(Math.max(0.001, o.esc == null ? 1 : o.esc));
    if (AVES[k]) AVES[k].forEach((a, j) => { a.position.y = (k === 'tree' ? 1.2 : 0.1) + (o.salto || 0) * Math.abs(Math.sin((o.t || 0) * 9 + j * 1.7)); });
    if (k === 'rings') ANILLOS.forEach((r, j) => { r.rotation.y = (o.giro || 0) * (1 + 0.15 * j); });
  }
  // performers' props (pools): drums, pipes, pails
  const mTambor = mat(0xb91c1c, { roughness: 0.4 }), mParche = mat(0xf1f5f9, { roughness: 0.5 });
  const tambores = Array.from({ length: 3 }, () => { const g = grupo(); malla(new T.CylinderGeometry(0.15, 0.15, 0.17, 20), mTambor, 0, 0, 0, g); malla(new T.CylinderGeometry(0.152, 0.152, 0.02, 20), mParche, 0, 0.095, 0, g); return g; });
  const flautas = Array.from({ length: 3 }, () => { const g = grupo(); const m = malla(new T.CylinderGeometry(0.018, 0.026, 0.36, 8), mat(0xd6b370, { metalness: 0.4, roughness: 0.35 }), 0, 0, 0, g); m.rotation.x = -1.15; return g; });
  const cubos = Array.from({ length: 3 }, () => { const g = grupo(); malla(new T.CylinderGeometry(0.09, 0.07, 0.13, 14), mat(0x94a3b8, { metalness: 0.6, roughness: 0.3 }), 0, 0.065, 0, g); return g; });
  function utensilio(tipo, j, x, y, z) { const g = (tipo === 'tambor' ? tambores : tipo === 'flauta' ? flautas : cubos)[j]; g.visible = true; g.position.set(x, y, z); }

  // ——— generic boxes (lit) and glowing strips (unlit), halos: pools reused every frame ———
  const geoU = new T.BoxGeometry(1, 1, 1), cajas = [], brillos = [];
  let nc = 0, nb = 0;
  function bloque(o) {
    if (nc >= cajas.length) { const m = new T.Mesh(geoU, mat(0xffffff, { transparent: true })); m.castShadow = true; m.receiveShadow = true; S.add(m); cajas.push(m); sueltos.push(m); }
    const m = cajas[nc++], mt = m.material, op = o.op == null ? 1 : o.op; m.visible = op > 0.01;
    mt.color.set(o.color || '#e2e8f0'); mt.emissive.set(o.color || '#e2e8f0').multiplyScalar(o.brillo == null ? 0.15 : o.brillo); mt.opacity = op; mt.depthWrite = op > 0.99;
    m.position.set(o.x, o.y, o.z); m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); m.scale.set(Math.max(0.001, o.w), Math.max(0.001, o.h), Math.max(0.001, o.d));
  }
  function brillo(o) {
    if (nb >= brillos.length) { const m = new T.Mesh(geoU, new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, toneMapped: false })); S.add(m); brillos.push(m); sueltos.push(m); }
    const m = brillos[nb++], op = o.op == null ? 1 : o.op; m.visible = op > 0.01; m.material.color.set(o.color || '#ffffff'); m.material.opacity = op; m.material.depthWrite = op > 0.99;
    m.position.set(o.x, o.y, o.z); m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); m.scale.set(Math.max(0.001, o.w), Math.max(0.001, o.h), Math.max(0.001, o.d));
  }
  const halos = Array.from({ length: 4 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: haloTx, color: 0xffffff, blending: T.AdditiveBlending, depthWrite: false, transparent: true })); s.visible = false; S.add(s); sueltos.push(s); return s; });
  let nh = 0;
  function halo(o) { if (nh >= halos.length) return; const s = halos[nh++]; s.visible = (o.op || 0) > 0.01; s.position.set(o.x, o.y, o.z); s.scale.setScalar(o.esc || 1); s.material.opacity = o.op || 0; s.material.color.set(o.color || '#ffffff'); }

  function apagar() { objs.forEach(g => { g.visible = false; }); sueltos.forEach(m => { m.visible = false; }); nc = 0; nb = 0; nh = 0; }
  return { pedestal, lote, utensilio, bloque, brillo, halo, apagar };
})();
W3.X = X3;
`;

// 2D layer: chips at the top (y ≈ 505), 2–4 word labels in the lower-middle third (y ≈ 1.335), a small note at the bottom left.
const nota = (txt) => `<div class="nota">${txt}</div>`;
const rt = (cls, html, top) => `<div class="rt ${cls}" data-t="translateX(-50%)"${top ? ` style="top:${top}px"` : ''}>${html}</div>`;
const ESCENAS = [
  // 0 · Hook: the pear tree is already falling on frame 0 and lands at 0.30 s with «$430.18» («DAY 1: $430.18»); the other 11
  //     gifts rain onto their stands one after another while the TOTAL counter runs to $52,983.24 (1.76 s). On {pop}: «ALL 12
  //     GIFTS: $52,983».
  { html: () => `<div class="chip izq"><small>12 DAYS OF GIFTS</small><b>2026</b></div>
      <div class="chip der roja"><small>TOTAL</small><b class="c">$0.00</b></div>
      ${rt('amb', 'DAY 1: <span class="a">$430.18</span>')}${rt('roja g2', 'ALL 12 GIFTS: <span class="r">$52,983</span>')}
      ${nota('A bank\'s annual Christmas Price Index, Dec 1, 2026<br>one of each gift in the song, 2026 prices')}`,
    anim: function (s, e, el) {
      const M = e.seg[0].marcas, m0 = Math.max(M[0] != null ? M[0] : 2.6, 2.0), r = el.querySelectorAll('.rt'), ch = el.querySelectorAll('.chip');
      ch[1].querySelector('.c').textContent = precioC(totalG(s));
      let salto = LOTES.reduce((a, l, i) => Math.max(a, s >= ATERRIZA[i] ? Math.exp(-(s - ATERRIZA[i]) * 10) * (l.c > 500000 ? 1 : 0.45) : 0), 0);
      const fin_ = s >= TFIN ? Math.exp(-(s - TFIN) * 5) : 0; salto = Math.max(salto, fin_);
      ch[1].style.transform = 'scale(' + (1 + 0.16 * salto + 0.2 * fin_ * Math.abs(Math.cos((s - TFIN) * 14))) + ')'; ch[1].style.transformOrigin = '100% 0';
      ch[1].style.boxShadow = '0 0 ' + Math.round(60 * salto) + 'px rgba(248,113,113,' + (0.9 * salto).toFixed(2) + ')';
      ver(r[0], s, ATERRIZA[0] + 0.02, m0 - 0.1); ver(r[1], s, m0 + 0.05);
      el.querySelector('.nota').style.opacity = 1;
    } },
  // 1 · The answer: «2025 $51,570 → 2026 $52,983» and «UP 2.7%»; then a glass column rises on every stand with «×12 … ×1»
  //     (how many times the song repeats that gift); on {ding} the counter rolls to $223,602.76: «364 GIFTS: $223,603».
  { html: () => `<div class="chip izq"><small>2025 → 2026</small><b><span class="g">$51,570</span> → $52,983</b></div>
      <div class="chip der amb"><small>EVERY REPEAT</small><b class="c">$52,983.24</b></div>
      ${rt('roja', 'UP <span class="r">2.7%</span>')}${rt('amb p', 'DAY 1 GIFT <span class="a">×12</span> … DAY 12 GIFT <span class="a">×1</span>')}${rt('amb g2', '364 GIFTS: <span class="a">$223,603</span>')}
      ${nota('2025 restated (maids now priced with farm wage growth)<br>"true cost": every gift each time the song repeats it')}`,
    anim: function (s, e, el) { const M = e.seg.flatMap(g => g.marcas), m0 = M[0] != null ? M[0] : 2.4, m1 = M[1] != null ? M[1] : 4.6, r = el.querySelectorAll('.rt'), ch = el.querySelectorAll('.chip');
      ver(ch[0], s, 0.1, m0); ver(ch[1], s, m0 + 0.1);
      const u = sale(tramo(s, m1, m1 + 0.9)); ch[1].querySelector('.c').textContent = precioC(TOTAL + (VERDAD - TOTAL) * u);
      ver(r[0], s, 0.35, m0); ver(r[1], s, m0 + 0.15, m1 - 0.05); ver(r[2], s, m1 + 0.1); el.querySelector('.nota').style.opacity = tramo(s, m0, m0 + 0.3); } },
  // 2 · The question: the turquoise mannequin walks in front of the stands; on «the birds» the bird stands light up white, on
  //     «or the people?» the performers' stands light up amber.
  { html: () => `${rt('p', 'THE BIRDS <span class="gr">OR</span> <span class="a">THE PEOPLE?</span>')}`,
    anim: function (s, e, el) { ver(el.querySelector('.rt'), s, 0.3); } },
  // 3 · The fact: performers' rims turn red; close on the drummers «+8.4%», then the pipers «+7.3%», then {tic} the gold rings
  //     stop spinning: «FLAT».
  { html: () => `${rt('roja', 'DRUMMERS <span class="r">+8.4%</span>')}${rt('roja', 'PIPERS <span class="r">+7.3%</span>')}${rt('', 'GOLD RINGS: <span class="gr">FLAT</span><small>$1,649.90 → $1,649.90</small>')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 0.8, m1 = M[1] != null ? M[1] : 2.4, m2 = M[2] != null ? M[2] : 3.6, r = el.querySelectorAll('.rt');
      ver(r[0], s, m0 + 0.05, m1 - 0.05); ver(r[1], s, m1 + 0.05, m2 - 0.05); ver(r[2], s, m2 + 0.05); } },
  // 4 · The twist: «PEOPLE +3.3%» (red chip) vs «GOODS +1.6%» (grey chip); on {caja} a bar along the front edge splits 66% red /
  //     34% grey: «PEOPLE = 2/3 OF THE BILL»; then «SERVICES RISE FASTER THAN THINGS».
  { html: () => `<div class="chip izq roja"><small>PEOPLE</small><b>+3.3%</b></div><div class="chip der gris"><small>GOODS</small><b>+1.6%</b></div>
      ${rt('roja p', 'PEOPLE = <span class="r">2/3</span> OF THE BILL<small>$34,876 OF $52,983</small>')}${rt('amb p2', 'SERVICES RISE <span class="a">FASTER</span> THAN THINGS')}
      ${nota('Performers: maids, ladies, lords, pipers, drummers<br>2025 → 2026: performers +3.3%, physical goods +1.6%')}`,
    anim: function (s, e, el) { const M = e.seg.flatMap(g => g.marcas), m0 = M[0] != null ? M[0] : 1.3, m1 = M[1] != null ? M[1] : 2.8, m2 = M[2] != null ? M[2] : 5.2, r = el.querySelectorAll('.rt'), ch = el.querySelectorAll('.chip');
      ver(ch[0], s, 0.2); ver(ch[1], s, m0 + 0.05); ver(r[0], s, m1 + 0.1, m2 - 0.05); ver(r[1], s, m2 + 0.1); el.querySelector('.nota').style.opacity = tramo(s, 0.3, 0.6); } },
  // 5 · Close: a turquoise «GIFT CAP» ceiling comes down over the stands while the mannequin walks to the front; «ONE GIFT CAP ·
  //     BEFORE YOU SHOP»; on {pop} the total «$52,983» in red. Hard cut on that number.
  { html: () => `${rt('turq p', 'ONE GIFT CAP · <span class="t">BEFORE YOU SHOP</span>')}${rt('roja g', '<span class="r">$52,983</span>')}`,
    anim: function (s, e, el) { const M = e.seg.flatMap(g => g.marcas), m1 = M[1] != null ? M[1] : 4.2, r = el.querySelectorAll('.rt');
      ver(r[0], s, 0.5, m1 - 0.05); ver(r[1], s, m1 + 0.03); } }
];

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar();
  const D = e.fin - e.ini, M = e.seg.flatMap(g => g.marcas);
  const mk = (j, def) => (M[j] != null ? M[j] : def);
  const q = (a, d) => sale(tramo(s, a, a + (d || 0.45)));
  const bote = (a, d) => rebote(tramo(s, a, a + (d || 0.35)));
  const cam = (C) => W.camara(C[0], C[1], C[2], C[3], C[4], C[5]);
  const ROJ = '#f87171', TQ = '#5eead4', AMB = '#f5b94a', BLANCO = '#e2e8f0', GRISA = '#475569';
  // state of each stand this frame: { dy, rx, rz } (null = not out yet) and the colour of its rim
  const est = LOTES.map(() => ({ dy: 0 })), aro = LOTES.map(() => GRISA);
  let opAro = 0.7, baile = 0;   // baile: the performers move (drums, dance, leaps) from the hook on
  let cubre = null;             // optional: { y } glowing cap
  let heroe = null;

  if (k === 0) {
    // ——— the hook ———
    const m0 = Math.max(mk(0, 2.6), 2.0);
    LOTES.forEach((l, i) => { const c = caida(i, s); est[i] = c; if (c && !c.cae) aro[i] = s - ATERRIZA[i] < 0.35 ? '#fde68a' : '#64748b'; });
    baile = 1;
    // price tags pop when each gift lands
    LOTES.forEach((l, i) => { const c = est[i]; if (!c || c.cae) return;
      const b = Math.min(1, bote(ATERRIZA[i], 0.3)), op = Math.min(1, 1.4 * b);
      W.rotulo('p' + i, ETIQ[i], l.x, 1.55 + (i === 0 ? 0.15 : 0) + c.dy, l.z + 0.2, op, l.c > 500000 ? ROJ : BLANCO, 0.27 * (1 + 0.4 * (1 - b))); });
    LOTES.forEach((l, i) => { if (s > ATERRIZA[i] && s < ATERRIZA[i] + 0.35) X.halo({ x: l.x, y: 0.6, z: l.z, esc: 2.6, op: 0.55 * Math.sin(PI * tramo(s, ATERRIZA[i], ATERRIZA[i] + 0.35)), color: '#fde68a' }); });
    if (s > TFIN && s < TFIN + 0.5) X.halo({ x: 0, y: 1, z: 0, esc: 9, op: 0.35 * Math.sin(PI * tramo(s, TFIN, TFIN + 0.5)), color: '#fecaca' });
    // camera: close on the falling tree, pull back and up as the gifts rain, wide orbit, push in on {pop}. Never still.
    const C = plano(s, [
      [0, (u) => dol([0.9, 2.2, 6.5, 0, 1.5, 2.3], [0.5, 3.6, 8.2, 0, 0.7, 1.1], 1.0, u)],
      [1.0, (u) => orb(0, 0.1, 9.6 + 0.6 * u, 6.6 + 0.5 * u, 0.42, -0.32, 0.2, u)],
      [2.0, (u) => orb(0, 0.1, 4.2, 10.2 - 0.3 * u, 2.6, 0.25, 0, u)],
      [m0, (u) => orb(0, 0.1, 8.4 - 0.5 * u, 4.6, -0.5, 0.25, 0.5, u)]
    ]);
    const tv = ATERRIZA[0], golpe = s > tv ? Math.exp(-(s - tv) * 7) : 0, sh = 0.06 * golpe;
    cam([C[0] + sh * Math.sin(s * 83), C[1] + sh * Math.cos(s * 71), C[2], C[3], C[4], C[5]]);
  } else if (k === 1) {
    // ——— the answer: glass columns «×12 … ×1» rise on the stands; on {ding} they turn amber and glow ———
    const m0 = mk(0, 2.4), m1 = mk(1, 4.6); baile = 1;
    const dg = q(m1, 0.4);
    LOTES.forEach((l, i) => {
      const n = 13 - l.dia, t0 = m0 + 0.08 * i, u = sale(tramo(s, t0, t0 + 0.5)), H = 0.17 * n * u;
      if (u > 0.01) {
        X.brillo({ x: l.x, y: 0.12 + H / 2, z: l.z, w: 0.95, h: H, d: 0.95, color: dg > 0.5 ? '#f5b94a' : '#cbd5e1', op: 0.22 + 0.16 * dg });
        W.rotulo('v' + i, '×' + n, l.x, 0.35 + H + 0.25, l.z, Math.min(1, 1.4 * bote(t0 + 0.2, 0.3)), dg > 0.5 ? AMB : BLANCO, 0.26);
      }
      aro[i] = dg > 0.5 ? AMB : '#64748b';
    });
    if (s > m1 && s < m1 + 0.5) X.halo({ x: 0, y: 1.2, z: 0, esc: 10, op: 0.4 * Math.sin(PI * tramo(s, m1, m1 + 0.5)), color: '#fde68a' });
    cam(plano(s, [
      [0, (u) => orb(0, 0.1, 8.8, 5.4 - 0.4 * u, -0.85, 0.3, 0.4, u)],
      [m0, (u) => dol([3.4, 2.2, 6.6, 0, 1.0, 0.2], [1.8, 3.0, 8.4, 0, 1.0, 0.2], 2.2, u)],
      [m1, (u) => orb(0, 0.1, 9.4 - 0.4 * u, 7.0, 0.5, -0.3, 0.6, u)]
    ]));
  } else if (k === 2) {
    // ——— the question: the mannequin walks along the front; birds light up white, then the people amber ———
    const m0 = mk(0, 1.0), m1 = mk(1, 1.8); baile = 1;
    const aves = [1, 2, 3, 5, 6, 0], b = q(m0, 0.3), p = q(m1, 0.3);
    LOTES.forEach((l, i) => { aro[i] = l.gente ? (p > 0.3 ? AMB : '#64748b') : (b > 0.3 ? '#f8fafc' : '#64748b'); });
    if (b > 0.01) aves.forEach(i => { const l = LOTES[i]; X.halo({ x: l.x, y: 0.5, z: l.z, esc: 2.0, op: 0.25 * b * (1 - 0.6 * p), color: '#ffffff' }); });
    const u = tramo(s, 0, D * 0.9), hx = lerp(-2.8, -0.9, sale(u));
    heroe = { x: hx, z: 3.7, gira: PI / 2 - 0.2 + 1.2 * q(m1, 0.5), amp: u < 1 ? 1 : 0, fase: s * 8.5, luz: 0.85 };
    cam(plano(s, [
      [0, (u) => dol([-3.0, 2.0, 8.4, -0.6, 0.9, 1.4], [-1.6, 2.3, 8.8, 0.2, 0.8, 0.6], 1.2, u)],
      [m1 - 0.05, (u) => dol([2.6, 2.2, 3.4, 0.9, 0.7, -1.3], [1.6, 2.6, 4.2, 0.9, 0.7, -1.3], 2.0, u)]
    ]));
  } else if (k === 3) {
    // ——— the fact: red rims on the performers; close on the drummers, the pipers, then the rings ———
    const m0 = mk(0, 0.8), m1 = mk(1, 2.4), m2 = mk(2, 3.6); baile = 1;
    LOTES.forEach((l, i) => { aro[i] = l.gente ? ROJ : '#64748b'; });
    const D_ = LOTES[11], P_ = LOTES[10], R_ = LOTES[4];
    W.rotulo('d84', '+8.4%', D_.x, 1.2, D_.z, q(m0, 0.25) * (1 - q(m1, 0.2)), ROJ, 0.34 * (1 + 0.3 * (1 - bote(m0, 0.3))));
    W.rotulo('p73', '+7.3%', P_.x, 1.2, P_.z, q(m1, 0.25) * (1 - q(m2, 0.2)), ROJ, 0.34 * (1 + 0.3 * (1 - bote(m1, 0.3))));
    W.rotulo('r00', '0.0%', R_.x, 0.95, R_.z, q(m2 + 0.05, 0.25), '#94a3b8', 0.3);
    if (s > m0 && s < m0 + 0.4) X.halo({ x: D_.x, y: 0.7, z: D_.z, esc: 3, op: 0.5 * Math.sin(PI * tramo(s, m0, m0 + 0.4)), color: '#fecaca' });
    if (s > m1 && s < m1 + 0.4) X.halo({ x: P_.x, y: 0.7, z: P_.z, esc: 3, op: 0.5 * Math.sin(PI * tramo(s, m1, m1 + 0.4)), color: '#fecaca' });
    est.giro = s < m2 ? s * 3 : m2 * 3 + 0.6 * (1 - Math.exp(-(s - m2) * 4));
    cam(plano(s, [
      [0, (u) => orb(0, -0.6, 7.6, 5.2, 0.3, -0.25, 0.4, u)],
      [m0 - 0.1, (u) => orb(D_.x, D_.z, 3.1 - 0.3 * u, 2.2, 0.45, -0.35, 0.6, u)],
      [m1 - 0.05, (u) => orb(P_.x, P_.z, 3.0 - 0.3 * u, 2.1, -0.35, 0.3, 0.6, u)],
      [m2 - 0.05, (u) => orb(R_.x, R_.z, 2.0 - 0.25 * u, 1.3, 0.2, -0.25, 0.35, u)]
    ]));
  } else if (k === 4) {
    // ——— the twist: people red, goods grey; on {caja} the 66/34 bar along the front edge ———
    const m0 = mk(0, 1.3), m1 = mk(1, 2.8), m2 = mk(2, 5.2); baile = 1;
    const g0 = q(m0, 0.3);
    LOTES.forEach((l, i) => { aro[i] = l.gente ? ROJ : (g0 > 0.3 ? '#94a3b8' : '#64748b'); });
    opAro = 0.9;
    PERF_I.forEach(i => { const l = LOTES[i]; X.halo({ x: l.x, y: 0.6, z: l.z, esc: 2.4, op: 0.3 + 0.1 * Math.sin(s * 5 + i), color: '#fca5a5' }); });
    const g = sale(tramo(s, m1, m1 + 0.7)), L = 5.0, x0 = -L / 2, f = PARTE;
    if (g > 0.01) {
      X.brillo({ x: x0 + L * f * g / 2, y: 0.06, z: 3.45, w: L * f * g, h: 0.1, d: 0.3, color: '#ef4444' });
      X.brillo({ x: x0 + L * f + 0.04 + L * (1 - f) * g / 2, y: 0.06, z: 3.45, w: L * (1 - f) * g, h: 0.1, d: 0.3, color: '#64748b' });
      W.rotulo('b66', '66%', x0 + L * f / 2, 0.55, 3.45, g, ROJ, 0.3); W.rotulo('b34', '34%', x0 + L * f + L * (1 - f) / 2, 0.55, 3.45, g, '#94a3b8', 0.26);
    }
    cam(plano(s, [
      [0, (u) => orb(0, 0, 4.0, 10.0 - 0.3 * u, -0.4, 0.3, 0, u)],
      [m1 - 0.1, (u) => dol([-1.8, 2.4, 8.6, 0, 0.6, 1.4], [-0.6, 2.9, 9.0, 0, 0.6, 1.2], 2.4, u)],
      [m2, (u) => orb(0.9, -1.3, 4.2 - 0.3 * u, 2.4, 0.55, -0.3, 0.7, u)]
    ]));
  } else {
    // ——— close: the turquoise cap comes down over the stands; the mannequin walks to the front; {pop} on the total ———
    const m0 = mk(0, 3.0), m1 = mk(1, 4.2); baile = 1;
    LOTES.forEach((l, i) => { aro[i] = TQ; }); opAro = 0.5;
    const c = sale(tramo(s, 0.2, 1.5));
    cubre = { y: lerp(4.2, 2.05, c) };
    const u = tramo(s, 0.1, 2.2);
    heroe = { x: lerp(2.8, 0.4, sale(u)), z: 4.1, gira: angGiro(u), amp: u < 1 ? 1 : 0, fase: s * 8.5, luz: 1, brazos: 0.6 * q(m1, 0.3) };
    if (s > m1 && s < m1 + 0.45) X.halo({ x: 0, y: 2.1, z: 0, esc: 8, op: 0.45 * Math.sin(PI * tramo(s, m1, m1 + 0.45)), color: '#fecaca' });
    cam(plano(s, [
      [0, (u) => orb(0, 0.3, 8.8, 3.6 + 0.6 * u, 0.55, -0.22, 1.2, u)],
      [m0, (u) => dol([-2.4, 1.6, 7.6, 0, 1.4, 0.6], [-1.4, 1.9, 7.0, 0, 1.4, 0.6], 1.6, u)],
      [m1, (u) => orb(0, 0.3, 7.4 - 0.4 * u, 3.4, -0.3, 0.2, 1.4, u)]
    ]));
  }

  // ——— everything that is the same in every scene: stands, goods, performers ———
  LOTES.forEach((l, i) => {
    X.pedestal(i, aro[i], opAro);
    const c = est[i]; if (!c) return;
    if (!l.gente) X.lote(i, { dy: c.dy, rx: c.rx, rz: c.rz, salto: baile * 0.02, t: s, giro: est.giro != null ? est.giro : s * 3 });
  });
  if (cubre) {
    X.brillo({ x: 0, y: cubre.y, z: 0.15, w: 5.4, h: 0.04, d: 6.2, color: '#2dd4bf', op: 0.32 });
    [[-2.7, 0], [2.7, 0]].forEach(([x]) => X.brillo({ x, y: cubre.y, z: 0.15, w: 0.06, h: 0.06, d: 6.2, color: '#5eead4', op: 0.95 }));
    [[-3.0], [3.3]].forEach(([z]) => X.brillo({ x: 0, y: cubre.y, z: z + 0.15 + (z > 0 ? -0.2 : 0.2), w: 5.4, h: 0.06, d: 0.06, color: '#5eead4', op: 0.95 }));
    W.rotulo('cap', 'GIFT CAP', 0, cubre.y + 0.3, 3.0, 1, TQ, 0.3);
  }
  if (heroe) W.heroe(heroe);
  // performers: three mannequins per stand (gente 0…14); drums, pipes and pails follow them
  const directo = (i) => {
    if (i >= 15) return { x: -60, z: -60, esc: 0 };
    const li = PERF_I[Math.floor(i / 3)], j = i % 3, l = LOTES[li], c = est[li];
    if (!c) return { x: -60, z: -60, esc: 0 };
    const x = l.x + (j - 1) * 0.42, z = l.z + (j === 1 ? -0.2 : 0.12), col = aro[li] === ROJ ? '#f87171' : aro[li] === AMB ? '#f5b94a' : null;
    const base = { x, z, esc: 0.56, color: col, cq: col ? 0.75 : 0, brillo: 0.35 };
    if (l.k === 'ladies') return Object.assign(base, { rot: baile * (s * 4 + j * 2.1), brazos: 0.75, amp: 0.4, fase: s * 9 });
    if (l.k === 'lords') return Object.assign(base, { brazos: 0.5, amp: 0.8, fase: s * 7 + j });
    if (l.k === 'drummers') return Object.assign(base, { amp: 0.25 * baile, fase: s * 22 + j * 1.3 });
    if (l.k === 'pipers') return Object.assign(base, { amp: 0.1, fase: s * 6 + j });
    return Object.assign(base, { amp: 0.15, fase: s * 4 + j });
  };
  W.multitud(t, { directo });
  for (let i = 0; i < 15; i++) {
    const li = PERF_I[Math.floor(i / 3)], j = i % 3, l = LOTES[li], c = est[li], g = W.gente[i].g;
    if (!c) continue;
    let y = c.dy;
    if (l.k === 'lords') y += baile * 0.38 * Math.max(0, Math.sin(s * 6.5 + j * 2.1));
    g.position.y = y; g.rotation.x = c.rx || 0;
    const x = g.position.x, z = g.position.z, h = 0.56;
    if (l.k === 'drummers') X.utensilio('tambor', j, x, y + 0.5 * h + 0.06, z + 0.2);
    if (l.k === 'pipers') X.utensilio('flauta', j, x, y + 1.53 * h, z + 0.25);
    if (l.k === 'maids') X.utensilio('cubo', j, x + 0.14, y + 0.1, z + 0.12);
  }
};
// small helpers used by TRES (defined in the page through scriptExtra)
const EXTRA = `
const PERF_I = ${JSON.stringify(PERF)}, PARTE = ${Math.round(de(C26, PERF) / suma(C26) * 1000) / 1000};
const angGiro = (u) => u < 1 ? -Math.PI / 2 : -Math.PI / 2 + Math.min(1, (u - 1) * 3) * (Math.PI / 2);
`;

const pildoras = {
  'en-twelve-days-cost': pildora3d({
    slug: 'en-twelve-days-cost', cuenta: 'en',
    T: { en: { titulo: 'All 12 days of Christmas gifts cost $52,983 this year', guion: GUION } },
    // Narrator voice of the extenso EN reels (never VOZ_SECA). 1.17 / 0.26 measured 2.50 words/s (ritmo.py), under the 2.6–3.2
    // target; 1.24 re-times the same reviewed takes (atempo in voz.cjs, no new TTS).
    voz: { ...VOZ_NARRADOR, en: { ...VOZ_NARRADOR.en, tempo: 1.24, pausaMax: 0.26 } },
    sub: { max: 4, largo: 20, sinSuelta: true },
    fijo: () => `<div class="hud i fmt">MONEY, EXPLAINED</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>`,
    cssExtra: CSS, scriptExtra: SCRIPT + EXTRA,
    escenas: ESCENAS, tres: TRES,
    cola: 0.8, corte2d: 'seco',
    texto: { en: TEXTO }
  })
};

module.exports = { pildoras };
