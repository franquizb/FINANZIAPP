// Long format (30–45 s) · @finanziapp (US), in 3D (reels-voz/tres.js), series «Money, explained».
// en-christmas-tree-cost · «This $120 Christmas tree is cheaper than the $80 one. Count the years.»
// Script, sources and checks: guiones/2026-12-en-christmas-tree-cost.md. To publish Thursday Dec 10, 2026, 11:00 New York.
// Cost-per-use formula (the one that won in Spain with the T-shirt vs the sneakers, es-reto-07), with Christmas trees.
//
// Sources (checked Dec 8, 2026). Each association speaks for its own side of the market:
// - National Christmas Tree Association (NCTA, real-tree growers), annual consumer survey (≈2,000 people, every January):
//   real-tree buyers «reported paying a median price of $80 for their tree in 2022» and «$75 for their tree in 2023» (its latest
//   published figure). https://realchristmastrees.org/2023/11/02/what-ncta-wants-everyone-to-know-about-the-farm-grown-christmas-tree-supply-for-2023/
//   https://realchristmastrees.org/2024/11/02/what-ncta-wants-everyone-to-know-about-the-farm-grown-christmas-tree-supply-for-2024/
//   ABC News, Nov 24, 2026: real trees «starting at about $90»; Real Christmas Tree Board: >90% of growers not raising wholesale prices.
//   → «$80» is an EXAMPLE price (labelled on screen), in the range of those figures. No association publishes a recent average
//   price for artificial trees; «$120», «$400» are EXAMPLES too (labelled).
// - American Christmas Tree Association (ACTA, artificial-tree makers): «Studies have shown that most artificial Christmas trees
//   are used for an average of 10 years» and «typically reused for an average of 10 years» (industry claim, said as such).
//   https://christmastreeassociation.org/2018-acta-life-cycle-assessment · https://christmastreeassociation.org/resource-hub/artificial-trees-the-smart-choice
//   ACTA, Nov 12, 2026 (Ipsos, Oct 23–25, 2026, n = 1,017): «13% of Americans who display an artificial Christmas tree reuse it
//   for five years, and another 27% keep it six to ten years»; 83% of households with a tree display an artificial one.
// - «Comparative LCA of the Environmental Impacts of Real Christmas and Artificial Christmas Trees», WAP Sustainability Consulting,
//   public version 2018, critical review March 2018: «The American Christmas Tree Association (ACTA) commissioned this comparative
//   LCA study»; «the breakeven point between the two trees is 4.7 years». https://christmastreeassociation.org/s/2018-ACTA.pdf
//   (Same study: on greenhouse gases alone it is 3–4 years if the real tree is incinerated or composted, and never if it is landfilled.)
// No brands or stores; no politics (tariffs are not mentioned).
const { pildora3d } = require('./tres');
const { VOZ_NARRADOR } = require('./_comun');
const { cuadra } = require('../reels/_comun');

// ——— checks (guiones/2026-12-en-christmas-tree-cost.md, «Cuentas a comprobar con cuadra()») ———
const REAL = 80, FAKE = 120, CARO = 400, ANOS = 10;           // examples (dollars)
const R2 = x => Math.round(x * 100) / 100;
cuadra('real: año 1, 2, 3 acumulado', [1, 2, 3].map(n => REAL * n).join('/'), '80/160/240');
cuadra('año 1: el natural es más barato', REAL < FAKE, true);
cuadra('año 2: el artificial ya va por delante (acumulado)', REAL * 2 > FAKE, true);
cuadra('punto de equilibrio $120/$80 = 1,5 temporadas → en la 2.ª', FAKE / REAL, 1.5);
cuadra('primer año en que el artificial sale más barato', Math.ceil(FAKE / REAL + 1e-9), 2);
cuadra('coste por temporada del artificial en 10 años', FAKE / ANOS, 12);
cuadra('por temporada, año 2 del artificial', FAKE / 2, 60);
cuadra('10 años de natural', REAL * ANOS, 800);
cuadra('10 años: diferencia', REAL * ANOS - FAKE, 680);
cuadra('por temporada: diferencia', REAL - FAKE / ANOS, 68);
cuadra('árbol de $400: temporadas para igualar', CARO / REAL, 5);
cuadra('árbol de $400: 5 naturales = $400', REAL * 5, 400);
cuadra('árbol de $400 en el año 4 aún pierde', REAL * 4 < CARO, true);
cuadra('árbol de $400 en 10 años: por temporada', CARO / ANOS, 40);
cuadra('LCA 4,7 años → «about five years»', Math.round(4.7), 5);
cuadra('ACTA 2026: 5 años + 6–10 años', 13 + 27, 40);

// ——— what is on screen ———
// Hook: year n lands a new real tree with its «$80» tag; the fake one's per-season cost is $120 ÷ n (rounded on screen).
const AT = [0.3, 0.95, 1.45, 1.85, 2.2, 2.5, 2.75, 2.97, 3.17, 3.35];   // landing time of the real tree of year n (n = 1…10)
const POR = AT.map((_, i) => Math.round(FAKE / (i + 1)));
cuadra('pantalla: 10 años en el gancho', AT.length, ANOS);
cuadra('pantalla: por temporada del artificial', POR.join('/'), '120/60/40/30/24/20/17/15/13/12');
cuadra('pantalla: se cruzan en el año 2', POR.findIndex(v => v < REAL) + 1, 2);
cuadra('pantalla: la cuenta del año 2 llega antes de 1 s', AT[1] < 1, true);
const CAE = 0.45;
cuadra('pantalla: el primer árbol ya cae en el fotograma 0', AT[0] - CAE < 0, true);

const TEXTO = `This $120 Christmas tree is cheaper than the $80 one. Count the years.

A real tree is a new bill every December. An artificial one is paid once, so what matters is the price divided by the seasons you use it. With these example prices, the artificial tree is ahead by year two, and after 10 years it works out to $12 a season against $80 (that's $800 vs $120).

How long do they last? The American Christmas Tree Association, which represents artificial-tree makers, says about 10 years on average. Its own October 2026 survey found 13% of owners keep one five years and 27% keep it six to ten.

The catch: a $400 tree needs five Christmases just to match five $80 trees. And the life-cycle study that same association commissioned (WAP Sustainability, 2018) puts the environmental break-even at 4.7 years. Keep it less than that and the real tree wins on footprint too.

Today: before any big purchase, divide the price by the years you'll actually use it. If the switch saves you around $68 a season, move it to savings so it keeps working for you.

Example prices. The National Christmas Tree Association (real-tree growers) reports a median of $80 paid in 2022 and $75 in 2023; prices vary by size and region.
Sources: National Christmas Tree Association consumer surveys · American Christmas Tree Association and Ipsos (Oct 2026) · WAP Sustainability LCA for ACTA (2018).
Educational only, not financial advice.

#christmastree #personalfinance #budgeting #moneytips`;
cuadra('texto: ≤ 1.900 caracteres', TEXTO.length <= 1900, true);
cuadra('texto: 4 hashtags', (TEXTO.match(/#\w+/g) || []).length, 4);

const GUION = [
  [0, 'This *$120* Christmas tree is cheaper than the *$80* one. §{pop}Count the years.'],
  [1, 'The real one, you buy every December: §$80, §$160, §{tic}$240. §The fake one, you pay once. §{ding}By year two, it\'s ahead.'],
  [2, 'So how long does a fake tree really last?'],
  [3, 'Its industry group says *ten years*, on average. §That\'s *$12 a season*, §against *$80*.'],
  [4, 'The catch: §a *$400* tree needs *five Christmases* to break even. §{caja}And the industry\'s own study says it needs about *five years* to beat a real tree\'s footprint.'],
  [5, 'Before you buy, divide the price by the years you\'ll use it. §{pop}Ten years at $120: *$12* a season.']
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
  .chip b { display: block; font-size: 62px; line-height: 1.02; font-weight: 900; color: #fff; letter-spacing: -.01em; }
  .chip.izq { left: 66px; } .chip.der { right: 66px; text-align: right; }
  .chip.roja { border-color: #f87171; } .chip.roja b { color: #f87171; } .chip.turq { border-color: #5eead4; } .chip.turq b { color: #5eead4; }
  .chip.amb { border-color: #f5b94a; } .chip.amb b { color: #f5b94a; }
`;

// 3D world of this video: real trees (dark green, trunk), the artificial tree (pale silver-green on a white stand), year blocks,
// glowing strips and halos. Everything is switched off at the start of each frame (X3.apagar()).
const SCRIPT = `
const PI = Math.PI;
const suave = (x) => x * x * (3 - 2 * x);
function ver(n, s, a, b) { if (!n) return; let p = a < -0.5 ? 1 : rebote(tramo(s, a - 0.1, a + 0.25)); if (b != null) p *= 1 - tramo(s, b - 0.12, b); aparece3(n, p); }
const plano = (s, P) => { let j = 0; while (j + 1 < P.length && s >= P[j + 1][0]) j++; return P[j][1](s - P[j][0], s); };
const orb = (cx, cz, r, h, a0, va, ly, u) => [cx + r * Math.sin(a0 + va * u), h, cz + r * Math.cos(a0 + va * u), cx, ly, cz];
const dol = (A, B, dur, u) => A.map((v, j) => v + (B[j] - v) * Math.min(1.15, u / dur));
const AT = ${JSON.stringify(AT)}, POR = ${JSON.stringify(POR)}, CAE = ${CAE};
// Where the real tree of year n stands in the hook (a diagonal that goes back to the left).
const FILA = (i) => [-1.15 - 0.62 * i, -0.95 * i];

const X3 = (() => {
  const W = W3, T = W.T, S = W.S, objs = [], sueltos = [];
  const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding; return { c, x: c.getContext('2d'), tx }; };
  const haloTx = (() => { const l = lienzo(256, 256), g = l.x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); l.x.fillStyle = g; l.x.fillRect(0, 0, 256, 256); l.tx.needsUpdate = true; return l.tx; })();
  const mat = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6, metalness: 0.05 }, o || {}));
  const malla = (geo, m, x, y, z, padre) => { const o = new T.Mesh(geo, m); o.position.set(x || 0, y || 0, z || 0); o.castShadow = true; o.receiveShadow = true; padre.add(o); return o; };
  const CONOS = [[0.78, 0.95, 0.62], [0.62, 0.85, 1.12], [0.44, 0.75, 1.58]].map(([r, h, y]) => [new T.ConeGeometry(r, h, 9), y]);
  const CONOS_A = [[0.78, 0.95, 0.62], [0.62, 0.85, 1.12], [0.44, 0.75, 1.58]].map(([r, h, y]) => [new T.ConeGeometry(r, h, 18), y]);
  // real trees: a pool of 12 (shared materials; tinte() dims or reddens them all)
  const mVerde = mat(0x2f6b3a, { roughness: 0.85 }), mTronco = mat(0x5b3a22, { roughness: 0.9 });
  const BASEV = new T.Color(0x2f6b3a), OSC = new T.Color(0x16241c), ROJO = new T.Color(0xdc2626);
  const reales = Array.from({ length: 12 }, () => {
    const g = new T.Group(); g.visible = false; S.add(g); objs.push(g);
    malla(new T.CylinderGeometry(0.1, 0.12, 0.4, 10), mTronco, 0, 0.2, 0, g);
    CONOS.forEach(([geo, y]) => malla(geo, mVerde, 0, y, 0, g));
    return g;
  });
  let nr = 0;
  function real(o) { if (nr >= reales.length) return; const g = reales[nr++]; g.visible = true; g.position.set(o.x, o.y || 0, o.z); g.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
    const e = Math.max(0.001, o.esc == null ? 1 : o.esc); g.scale.set(e * (1 + (o.ap || 0) * 0.12), e * (1 - (o.ap || 0) * 0.2), e * (1 + (o.ap || 0) * 0.12)); }
  function tinteReal(osc, rojo) { mVerde.color.copy(BASEV).lerp(OSC, osc || 0).lerp(ROJO, 0.55 * (rojo || 0)); mVerde.emissive.copy(ROJO).multiplyScalar(0.25 * (rojo || 0)); }
  // the artificial tree: pale silver-green, glossy, on a white X stand, with small ornaments
  const mFalso = mat(0xa9cfc4, { roughness: 0.32, metalness: 0.35 }), BASEF = new T.Color(0xa9cfc4);
  const falsoG = new T.Group(); falsoG.visible = false; S.add(falsoG); objs.push(falsoG);
  const pie = mat(0xe2e8f0, { roughness: 0.4 });
  malla(new T.CylinderGeometry(0.05, 0.05, 0.4, 10), pie, 0, 0.2, 0, falsoG);
  [0, PI / 2].forEach(r => { const b = malla(new T.BoxGeometry(0.75, 0.05, 0.08), pie, 0, 0.03, 0, falsoG); b.rotation.y = r + PI / 4; });
  CONOS_A.forEach(([geo, y]) => malla(geo, mFalso, 0, y, 0, falsoG));
  const bolas = [], mBola = mat(0xf5b94a, { roughness: 0.25, metalness: 0.6, emissive: 0xf5b94a, emissiveIntensity: 0.25 });
  [[0.5, 0.45, 0.3], [-0.45, 0.5, 0.35], [0.1, 0.62, 0.62], [0.35, 1.0, 0.3], [-0.3, 1.05, 0.38], [0.05, 1.45, 0.35], [-0.6, 0.48, -0.1]].forEach(([x, y, z]) => bolas.push(malla(new T.SphereGeometry(0.06, 12, 8), mBola, x, y, z, falsoG)));
  const estrella = malla(new T.OctahedronGeometry(0.13), mat(0xfde68a, { emissive: 0xfde68a, emissiveIntensity: 0.6 }), 0, 2.03, 0, falsoG);
  function falso(o) { falsoG.visible = true; falsoG.position.set(o.x, o.y || 0, o.z); falsoG.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
    const e = Math.max(0.001, o.esc == null ? 1 : o.esc); falsoG.scale.set(e * (1 + (o.ap || 0) * 0.12), e * (1 - (o.ap || 0) * 0.2), e * (1 + (o.ap || 0) * 0.12));
    const c = W.color(o.color || '#5eead4'), q = o.q || 0; mFalso.color.copy(BASEF).lerp(c, 0.6 * q); mFalso.emissive.copy(c).multiplyScalar(0.35 * q); }
  // boxes (lit), glowing strips (unlit), halos: pools reused every frame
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
  function apagar() { objs.forEach(g => { g.visible = false; }); sueltos.forEach(m => { m.visible = false; }); nr = 0; nc = 0; nb = 0; nh = 0; tinteReal(0, 0); }
  return { real, tinteReal, falso, bloque, brillo, halo, apagar };
})();
W3.X = X3;

// A tree that falls and lands at T0: height over the floor, tilt and squash (null before it shows up).
function caida(T0, s, alto) {
  if (s < T0 - CAE) return null;
  if (s < T0) { const u = (s - T0 + CAE) / CAE; return { y: (alto || 4.2) * (1 - u * u), rz: 0.35 * (1 - u), ap: -0.15 * u }; }
  const d = s - T0; return { y: 0.08 * Math.exp(-d * 9) * Math.abs(Math.sin(d * 22)), rz: 0, ap: 0.8 * Math.exp(-d * 11) * Math.cos(d * 22) };
}
const anoDe = (s) => AT.filter(t => s >= t).length;   // 0…10
`;

const nota = (txt) => `<div class="nota">${txt}</div>`;
const rt = (cls, html, top) => `<div class="rt ${cls}" data-t="translateX(-50%)"${top ? ` style="top:${top}px"` : ''}>${html}</div>`;
const ESCENAS = [
  // 0 · Hook: both trees fall with their tags; every year a new real tree lands with «$80» while the fake one's per-season cost
  //     divides: $120 → $60 (year 2, below $80) → … → $12 (year 10).
  { html: () => `<div class="chip izq roja"><small>REAL · PER SEASON</small><b>$80</b></div>
      <div class="chip der turq"><small class="y">FAKE · YEAR 1</small><b class="c">$120</b></div>
      ${rt('turq', '<span class="t">$120</span> TREE &lt; <span class="r">$80</span> TREE?')}${rt('turq p', 'YEAR 2: <span class="t">$60</span> &lt; <span class="r">$80</span>')}${rt('turq', '10 YEARS: <span class="t">$12</span> vs <span class="r">$80</span>')}
      ${nota('Example prices · per season = price ÷ years used')}`,
    anim: function (s, e, el) {
      const r = el.querySelectorAll('.rt'), ch = el.querySelectorAll('.chip'), n = Math.max(1, anoDe(s));
      ch[1].querySelector('.c').textContent = '$' + POR[n - 1]; ch[1].querySelector('.y').textContent = 'FAKE · YEAR ' + n;
      const ult = AT.filter(t => s >= t).pop(), golpe = ult != null ? Math.exp(-(s - ult) * 9) : 0;
      ch[1].style.transform = 'scale(' + (1 + 0.14 * golpe) + ')'; ch[1].style.transformOrigin = '100% 0';
      ch[0].style.transform = 'scale(' + (1 + 0.1 * golpe) + ')'; ch[0].style.transformOrigin = '0 0';
      ver(r[0], s, -1, AT[1] + 0.05); ver(r[1], s, AT[1] + 0.08, AT[9] - 0.05); ver(r[2], s, AT[9] + 0.05);
      el.querySelector('.nota').style.opacity = 1;
    } },
  // 1 · The totals: real trees land one per mark ($80, $160, $240, red strip grows); the fake tree's $120 strip; on {ding} year 2.
  { html: () => `<div class="chip izq roja"><small>REAL · TOTAL</small><b class="c">$0</b></div><div class="chip der turq"><small>FAKE · TOTAL</small><b>$120</b></div>
      ${rt('turq p', 'YEAR 2: <span class="r">$160</span> &gt; <span class="t">$120</span>')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, mk = (j, d) => (M[j] != null ? M[j] : d);
      const n = s >= mk(2, 3.6) ? 3 : s >= mk(1, 2.9) ? 2 : s >= Math.min(mk(0, 2.2), 0.45) + 0.05 ? 1 : 0, ch = el.querySelectorAll('.chip');
      ch[0].querySelector('.c').textContent = '$' + 80 * n; ver(ch[0], s, 0.05); ver(ch[1], s, mk(3, 4.4)); ver(el.querySelector('.rt'), s, mk(4, 5.8) + 0.05); } },
  // 2 · The question: the fake tree alone, turning; the turquoise mannequin walks up to it.
  { html: () => `${rt('amb p', 'HOW MANY <span class="a">YEARS</span> WILL IT LAST?')}`,
    anim: function (s, e, el) { ver(el.querySelector('.rt'), s, 0.3); } },
  // 3 · Ten years: ten year-blocks light up; the $120 tag splits into ten «$12»; the real tree comes in with «$80».
  { html: () => `<div class="chip izq turq"><small>INDUSTRY CLAIM</small><b>~10 YEARS</b></div>
      ${rt('turq', '<span class="t">$12</span> A SEASON vs <span class="r">$80</span>')}
      ${nota('American Christmas Tree Association (artificial-tree<br>makers): «used for an average of 10 years»')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m1 = M[1] != null ? M[1] : 3.6;
      ver(el.querySelector('.chip'), s, 0.15); ver(el.querySelector('.rt'), s, m1 + 0.05); ver(el.querySelector('.nota'), s, 0.4); } },
  // 4 · The catch: a big $400 tree; five real trees land ($80 … $400) and match it; on {caja} the industry's study: ~5 years.
  { html: () => `<div class="chip izq roja"><small>REAL · TOTAL</small><b class="c">$0</b></div><div class="chip der amb"><small>EXAMPLE</small><b>$400</b></div>
      ${rt('amb p', '<span class="a">5 CHRISTMASES</span> TO BREAK EVEN')}${rt('amb p2', 'INDUSTRY STUDY: <span class="a">~5 YEARS</span><small>TO BEAT A REAL TREE\'S FOOTPRINT</small>')}
      ${nota('LCA commissioned by the American Christmas Tree<br>Association · WAP Sustainability, 2018 · break-even 4.7 yrs')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 0.8, m1 = M[1] != null ? M[1] : 4.2, r = el.querySelectorAll('.rt'), ch = el.querySelectorAll('.chip');
      const n = Math.min(5, Math.max(0, Math.floor((s - (m0 + 0.5)) / ((m1 - 0.5 - m0 - 0.5) / 5)) + 1));
      ch[0].querySelector('.c').textContent = '$' + 80 * (s < m0 + 0.5 ? 0 : n);
      ver(ch[0], s, m0 + 0.4); ver(ch[1], s, m0 + 0.05); ver(r[0], s, m1 - 0.35, m1 + 0.1); ver(r[1], s, m1 + 0.15); ver(el.querySelector('.nota'), s, m1 + 0.3); } },
  // 5 · Close: the fake tree's «$120 ÷ 10» becomes «$12» on {pop}; the real tree behind keeps «$80». Hard cut.
  { html: () => `${rt('turq', '<span class="t">$120</span> ÷ 10 YEARS')}${rt('turq g', '<span class="t">$12</span> A SEASON')}
      ${nota('Example prices')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 3.2, r = el.querySelectorAll('.rt');
      ver(r[0], s, 0.5, m0 - 0.05); ver(r[1], s, m0 + 0.05); ver(el.querySelector('.nota'), s, 0.5); } }
];

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar();
  const D = e.fin - e.ini, M = e.seg.flatMap(g => g.marcas);
  const mk = (j, def) => (M[j] != null ? M[j] : def);
  const q = (a, d) => sale(tramo(s, a, a + (d || 0.45)));
  const bote = (a, d) => rebote(tramo(s, a, a + (d || 0.35)));
  const F = 1.45, LY = k === 0 ? 0 : k === 5 ? 0.75 : k === 4 ? 0.85 : 0.6, cam = (C) => W.camara(C[3] + (C[0] - C[3]) * F, LY + C[4] + (C[1] - C[4]) * F, C[5] + (C[2] - C[5]) * F, C[3], C[4] + LY, C[5]);   // every shot 45% further back (tags inside the safe area)
  const ROJ = '#f87171', TQ = '#5eead4', AMB = '#f5b94a', BLANCO = '#e2e8f0';
  const etq = (key, txt, x, y, z, t0, css, alto) => { const b = Math.min(1, bote(t0, 0.3)); if (s >= t0) W.rotulo(key, txt, x, y + 0.25 * (1 - b), z, Math.min(1, 1.5 * b), css, alto * (1 + 0.5 * (1 - b))); };
  let directo = () => ({ x: -60, z: -60, esc: 0 });

  if (k === 0) {
    // ——— the hook ———
    const m0 = mk(0, 3.4), FX = 1.25, FZ = 0.6, FT = 0.5;
    AT.forEach((t0, i) => {
      const c = caida(t0, s, 2.6); if (!c) return; const [x, z] = FILA(i);
      X.real({ x, z, y: c.y, rz: c.rz, ap: c.ap, ry: i * 0.7 });
      // its «$80» tag pops when it lands; the older tags fade so only the newest few stay
      const vivo = 1 - tramo(s, t0 + 0.9, t0 + 1.3);
      if (s >= t0 && vivo > 0.01) W.rotulo('r80' + i, '$80', x, 2.5 + 0.3 * (1 - Math.min(1, bote(t0, 0.3))), z, Math.min(1, 1.5 * bote(t0, 0.3)) * vivo, ROJ, 0.34 * (1 + 0.6 * (1 - Math.min(1, bote(t0, 0.3)))));
    });
    const cf = caida(FT, s, 2.8);
    if (cf) X.falso({ x: FX, z: FZ, y: cf.y, rz: -cf.rz, ap: cf.ap, ry: 0.3 * s, color: TQ, q: q(AT[1], 0.3) * 0.8 });
    // the fake tree's tag: $120 → $60 → … → $12, shrinking a little each year; flash when it drops under $80
    const n = Math.max(1, anoDe(s)), ult = AT[n - 1], b = s >= ult ? Math.min(1, bote(ult, 0.3)) : 1;
    if (s >= FT) W.rotulo('f' + n, '$' + POR[n - 1], FX, 2.65 + 0.2 * (1 - b), FZ, Math.min(1, 1.5 * bote(FT, 0.3)), TQ, (0.44 - 0.012 * n) * (1 + 0.35 * (1 - b)));
    if (s > AT[1] && s < AT[1] + 0.45) X.halo({ x: FX, y: 1.4, z: FZ, esc: 4.2, op: 0.65 * Math.sin(PI * tramo(s, AT[1], AT[1] + 0.45)), color: TQ });
    if (s > FT && s < FT + 0.35) X.halo({ x: FX, y: 0.3, z: FZ, esc: 3, op: 0.5 * Math.sin(PI * tramo(s, FT, FT + 0.35)), color: '#e2e8f0' });
    // after the pop: the real trees dim and redden a little
    X.tinteReal(0.4 * q(m0, 0.5), 0);
    const golpe = AT.reduce((a, t0) => Math.max(a, s > t0 ? Math.exp(-(s - t0) * 9) : 0), 0);
    const C = plano(s, [
      [0, (u) => dol([3.4, 2.5, 6.4, -0.1, 1.7, 0.2], [1.9, 2.2, 5.4, -0.2, 1.65, 0.1], 1.3, u)],         // the two trees falling, dolly in
      [1.3, (u) => orb(-0.2, -1.2, 5.6, 2.5 + 0.4 * u, 0.55, -0.3, 1.6, u)],                                // orbit: the row of real trees grows
      [2.6, (u) => dol([5.0, 5.4, 6.2, -1.9, 1.3, -2.6], [4.4, 6.2, 5.2, -1.8, 1.2, -2.5], 1.6, u)],       // crane up: ten trees vs one
      [Math.max(3.7, m0), (u) => orb(FX, FZ, 3.3 - 0.3 * u, 2.3, 0.25, 0.35, 2.0, u)]                      // close-up on the fake tree's $12
    ]);
    const sh = 0.05 * golpe;
    cam([C[0] + sh * Math.sin(s * 83), C[1] + sh * Math.cos(s * 71), C[2], C[3], C[4], C[5]]);
  } else if (k === 1) {
    // ——— totals: three real trees land on the marks; red strip grows 80/160/240; turquoise strip 120 ———
    // the first tree lands right after the cut (no empty shot)
    const T0 = [Math.min(mk(0, 2.2), 0.45), mk(1, 2.9), mk(2, 3.6)], m3 = mk(3, 4.4), m4 = mk(4, 5.8);
    const XS = [-2.1, -1.2, -0.3];
    T0.forEach((t0, i) => { const c = caida(t0 + 0.05, s, 3.8); if (c) X.real({ x: XS[i], z: -0.4, y: c.y, rz: c.rz, ap: c.ap, ry: i }); });
    const nR = T0.filter(t0 => s >= t0 + 0.05).length;
    if (nR) W.rotulo('tot' + nR, '$' + 80 * nR, XS[nR - 1], 2.5, -0.4, Math.min(1, 1.5 * bote(T0[nR - 1] + 0.05, 0.3)), ROJ, 0.4);
    X.falso({ x: 1.7, z: -0.2, ry: 0.25 * s, color: TQ, q: 0.5 * q(m3, 0.4) + 0.4 * q(m4, 0.3) });
    etq('f120', '$120', 1.7, 2.6, -0.2, m3, TQ, 0.42);
    // strips on the floor: 1 m = $100
    const L = (v) => v / 100, cre = sale(tramo(s, (T0[Math.max(0, nR - 1)] || 0), (T0[Math.max(0, nR - 1)] || 0) + 0.35)), vR = nR ? 80 * (nR - 1) + 80 * cre : 0;
    if (vR > 0) X.brillo({ x: -2.6 + L(vR) / 2, y: 0.04, z: 1.0, w: L(vR), h: 0.06, d: 0.22, color: '#ef4444' });
    const vF = 120 * sale(tramo(s, m3, m3 + 0.5));
    if (vF > 0) X.brillo({ x: -2.6 + L(vF) / 2, y: 0.04, z: 1.45, w: L(vF), h: 0.06, d: 0.22, color: TQ });
    if (s > m4 && s < m4 + 0.45) X.halo({ x: 1.7, y: 1.3, z: -0.2, esc: 4.5, op: 0.6 * Math.sin(PI * tramo(s, m4, m4 + 0.45)), color: TQ });
    X.tinteReal(0.35 * q(m4, 0.4), 0);
    cam(plano(s, [
      [0, (u) => dol([-0.4, 1.4, 4.6, -1.0, 1.2, -0.4], [-1.2, 1.6, 4.2, -1.2, 1.2, -0.4], 2.4, u)],            // low, on the empty spot
      [T0[1] - 0.1, (u) => orb(-0.3, 0.2, 5.6, 2.6, -0.35, 0.22, 0.9, u)],                                        // the row and the strips
      [m3 - 0.05, (u) => dol([3.9, 1.8, 3.8, 1.0, 1.0, 0.3], [3.3, 2.0, 4.4, 0.9, 1.0, 0.3], 2.0, u)],            // the fake tree comes into frame
      [m4 - 0.05, (u) => orb(-0.2, 0.4, 4.9 - 0.3 * u, 4.0, 0.15, 0.3, 0.4, u)]                                    // high: both strips, red past turquoise
    ]));
  } else if (k === 2) {
    // ——— the question: the fake tree turns; the turquoise mannequin walks up; year blocks flicker «?» ———
    X.falso({ x: 0, z: 0, ry: 0.6 * s, color: TQ, q: 0.25 });
    const u = tramo(s, 0, D * 0.8), hx = lerp(-2.6, -1.0, sale(u)), hz = lerp(2.4, 0.9, sale(u));
    W.heroe({ x: hx, z: hz, gira: Math.atan2(-hx, -hz) * (u < 1 ? 1 : 1), amp: u < 1 ? 1 : 0, fase: s * 8.5, luz: 0.7 });
    W.rotulo('qq', '? YEARS', 0, 2.7, 0, q(0.4, 0.3), AMB, 0.4);
    cam(plano(s, [
      [0, (u2) => orb(0, 0, 4.2, 1.6, -0.9, 0.4, 1.3, u2)],
      [D * 0.5, (u2) => dol([1.8, 2.6, 3.0, -0.4, 1.2, 0.3], [1.2, 2.2, 2.6, -0.4, 1.2, 0.3], D * 0.5, u2)]
    ]));
  } else if (k === 3) {
    // ——— ten years: the fake tree at the back, ten year blocks light up; its $120 splits into ten «$12»; the real tree with $80 ———
    const m0 = mk(0, 2.4), m1 = mk(1, 3.6);
    X.falso({ x: 0.9, z: -1.4, ry: 0.2 * s, color: TQ, q: 0.4 });
    const enc = (i) => tramo(s, 0.2 + i * (m0 - 0.4) / 10, 0.35 + i * (m0 - 0.4) / 10);
    for (let i = 0; i < 10; i++) {
      const x = -2.25 + i * 0.5, e_ = enc(i);
      X.bloque({ x, y: 0.15, z: 0.9, w: 0.4, h: 0.3, d: 0.4, color: e_ > 0.5 ? '#2dd4bf' : '#334155', brillo: 0.1 + 0.4 * e_ });
      W.rotulo('yr' + i, String(i + 1), x, 0.5, 1.15, e_ * (1 - q(m0, 0.3)), BLANCO, 0.2);
      // after m0: «$12» on every block
      const t0 = m0 + 0.04 * i, b = Math.min(1, bote(t0, 0.3));
      if (s >= t0) W.rotulo('d12' + i, '$12', x + (0.9 - x) * (1 - b), 0.62 + 2.0 * (1 - b), 0.9 + (-1.4 - 0.9) * (1 - b), Math.min(1, 1.5 * b), TQ, 0.2);
    }
    if (s < m0 + 0.1) W.rotulo('b120', '$120', 0.9, 2.6, -1.4, q(0.1, 0.3) * (1 - tramo(s, m0 - 0.05, m0 + 0.1)), TQ, 0.42);
    if (s > m0 && s < m0 + 0.4) X.halo({ x: 0.9, y: 2.0, z: -1.4, esc: 3.4, op: 0.6 * Math.sin(PI * tramo(s, m0, m0 + 0.4)), color: TQ });
    const cr = caida(m1 + 0.05, s, 3.8);
    if (cr) { X.real({ x: -1.6, z: -1.6, y: cr.y, rz: cr.rz, ap: cr.ap }); etq('r80b', '$80', -1.6, 2.5, -1.6, m1 + 0.05, ROJ, 0.4); }
    cam(plano(s, [
      [0, (u) => dol([2.8, 1.0, 3.6, -0.6, 0.4, 0.9], [1.4, 1.1, 3.4, -0.9, 0.4, 0.9], 2.4, u)],          // low along the year blocks
      [m0 - 0.05, (u) => orb(0.1, -0.2, 3.9, 1.9 + 0.3 * u, 0.2, -0.25, 1.0, u)],                         // the tag splits into ten
      [m1 - 0.05, (u) => dol([-0.2, 3.0, 5.6, -0.3, 1.0, -0.6], [0.2, 3.3, 5.0, -0.3, 1.0, -0.6], 2.0, u)]  // both trees and ten $12
    ]));
  } else if (k === 4) {
    // ——— the catch: big $400 tree (amber); five real trees land, the red total climbs to $400; on {caja} the study's ~5 years ———
    const m0 = mk(0, 0.8), m1 = mk(1, 4.2), paso = (m1 - 0.5 - m0 - 0.5) / 5;
    X.falso({ x: 1.4, z: -0.6, esc: 1.25, ry: 0.15 * s, color: AMB, q: 0.15 + 0.6 * q(m0, 0.4) });
    if (s < m0 + 1.1) etq('f400', '$400', 1.4, 3.15, -0.6, m0 + 0.05, AMB, 0.46);   // then the chip «EXAMPLE $400» carries it
    for (let i = 0; i < 5; i++) {
      const t0 = m0 + 0.5 + paso * i, c = caida(t0, s, 3.6); if (!c) continue;
      const x = -2.5 + i * 0.75, z = 0.3 - 0.35 * i;
      X.real({ x, z, y: c.y, rz: c.rz, ap: c.ap, ry: i * 1.3 });
      W.rotulo('c' + i, '$' + 80 * (i + 1), x, 2.45 + 0.25 * (1 - Math.min(1, bote(t0, 0.3))), z, Math.min(1, 1.5 * bote(t0, 0.3)) * (1 - tramo(s, t0 + paso * 0.9, t0 + paso * 1.1) * (i < 4 ? 1 : 0)), ROJ, 0.36);
    }
    const t5 = m0 + 0.5 + paso * 4;
    if (s > t5 && s < t5 + 0.45) X.halo({ x: 1.4, y: 1.6, z: -0.6, esc: 5, op: 0.6 * Math.sin(PI * tramo(s, t5, t5 + 0.45)), color: '#fde68a' });
    // {caja}: the five years as five amber blocks under the big tree (the study's break-even)
    const fq = q(m1, 0.5);
    if (fq > 0.01) for (let i = 0; i < 5; i++) X.bloque({ x: 0.4 + i * 0.5, y: 0.12, z: 1.0, w: 0.4, h: 0.24 * sale(tramo(s, m1 + 0.08 * i, m1 + 0.08 * i + 0.3)), d: 0.4, color: '#f5b94a', brillo: 0.4 });
    X.tinteReal(0.5 * fq, 0);
    cam(plano(s, [
      [0, (u) => dol([3.4, 1.2, 3.0, 1.4, 1.9, -0.6], [2.8, 1.0, 2.6, 1.4, 2.0, -0.6], 1.2, u)],           // low on the big tree
      [m0 + 0.45, (u) => orb(-0.6, -0.4, 6.0, 2.5, -0.55, 0.28, 1.2, u)],                                   // the real trees pile up
      [m1 - 0.05, (u) => dol([2.7, 1.5, 4.6, 1.2, 1.0, 0.2], [1.7, 1.8, 4.2, 1.2, 1.0, 0.2], 3.0, u)],     // the study: blocks and tree
      [m1 + 3.0, (u) => orb(1.0, 0, 5.0, 3.2, 0.3, 0.25, 0.8, u)]
    ]));
  } else {
    // ——— close: the fake tree in front, real tree behind with $80; on {pop} «$12» with a turquoise flash. Hard cut. ———
    const m0 = mk(0, 3.2);
    X.real({ x: -2.0, z: -1.8, ry: 0.4 }); X.tinteReal(0.3, 0);
    W.rotulo('rc80', '$80', -2.0, 2.5, -1.8, q(0.2, 0.3) * (1 - q(m0 - 0.1, 0.2)), ROJ, 0.34);
    X.falso({ x: 0.6, z: 0.2, ry: 0.25 * s, color: TQ, q: 0.3 + 0.6 * q(m0, 0.35), esc: 1 + 0.06 * Math.sin(PI * tramo(s, m0, m0 + 0.35)) });
    if (s < m0) W.rotulo('c120', '$120', 0.6, 2.65, 0.2, q(0.1, 0.3), TQ, 0.42);
    else etq('c12', '$12', 0.6, 2.65, 0.2, m0, TQ, 0.6);
    if (s > m0 && s < m0 + 0.45) X.halo({ x: 0.6, y: 1.6, z: 0.2, esc: 4.6, op: 0.65 * Math.sin(PI * tramo(s, m0, m0 + 0.45)), color: TQ });
    cam(plano(s, [
      [0, (u) => orb(-0.3, -0.6, 5.2, 2.2, -0.7, 0.3, 1.2, u)],
      [Math.min(1.8, m0 - 0.6), (u) => dol([2.4, 0.9, 3.6, 0.3, 1.5, -0.2], [1.9, 1.0, 3.1, 0.3, 1.5, -0.2], 2.0, u)],
      [m0 - 0.05, (u) => orb(0.6, 0.2, 3.4 - 0.25 * u, 2.0, 0.2, 0.3, 1.7, u)]
    ]));
  }
  W.multitud(t, { directo });
};

const pildoras = {
  'en-christmas-tree-cost': pildora3d({
    slug: 'en-christmas-tree-cost', cuenta: 'en',
    T: { en: { titulo: 'This $120 Christmas tree is cheaper than the $80 one', guion: GUION } },
    // Narrator voice (never VOZ_SECA), as in en-thanksgiving-dinner.
    voz: { ...VOZ_NARRADOR, en: { ...VOZ_NARRADOR.en, tempo: 1.17, pausaMax: 0.26 } },
    sub: { max: 4, largo: 20, sinSuelta: true },
    fijo: () => `<div class="hud i fmt">MONEY, EXPLAINED</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>`,
    cssExtra: CSS, scriptExtra: SCRIPT,
    escenas: ESCENAS, tres: TRES,
    cola: 0.8, corte2d: 'seco',
    texto: { en: TEXTO }
  })
};

module.exports = { pildoras };
