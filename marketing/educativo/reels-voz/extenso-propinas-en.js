// Long format (30–45 s) · @finanziapp (US), in 3D (reels-voz/tres.js), series «Money, explained».
// en-tip-screen · «This $6 coffee just became $7.80.» (the tip screen that asks for 20/25/30% at a counter, «tipflation»)
// Final, verified script: guiones/2026-12-en-tip-screen.md (visual hook, scenes, cuadra(), sources, post, cover).
// To publish Saturday Dec 12, 2026, 11:00 New York (16:00 UTC).
// Stance: the video never tells anyone how much to tip. Controversial topic, no attacks on workers or businesses, no politics.
//
// Sources (checked 8 Dec 2026):
// - Pew Research Center, «Tipping Culture in America: Public Sees a Changed Landscape», Nov 9, 2023 (latest Pew tipping survey:
//   none from 2025–2026 found on Dec 8, 2026). American Trends Panel, 11,945 U.S. adults, Aug 7–27, 2023.
//   «Around seven-in-ten U.S. adults (72%) say tipping is expected in more places today than it was five years ago.»
//   «Only a quarter of Americans who buy coffee or other beverages at a coffee shop say they always or often tip in this
//   situation.» «More Americans oppose (40%) than favor (24%) businesses suggesting tip amounts to their customers – for
//   example, on the bill or on a checkout screen.» «About a quarter of Americans say social pressure to leave a tip is a major
//   factor in deciding whether and how much to tip.» Only 34% / 33% say it's extremely or very easy to know whether / how much.
//   https://www.pewresearch.org/2023/11/09/tipping-culture-in-america-public-sees-a-changed-landscape/
//   https://www.pewresearch.org/2023/11/09/services-americans-do-and-dont-tip-for-and-how-much/
//   https://www.pewresearch.org/2023/11/09/how-americans-see-recent-developments-in-tipping/
// - Payment processor data (restaurant POS platform, «Average Restaurant Tip Percentages & Tipping Trends in the U.S. (2026)»,
//   Sept 15, 2026): «15.8% at quick-service restaurants (QSRs) as of Q2 2026»; «Quick-service tips have been flat at 15.8% for
//   seven consecutive quarters»; full-service 19.1%. Only restaurants on that platform «where a tip was added to the order via a
//   card or digital payment»; cash tips not included. https://pos.toasttab.com/blog/data/restaurant-tipping-trends
//   (cited as «payment processor data», no brand on screen or in the post).
// - Haggag, K. & Paci, G. (2014), «Default Tips», American Economic Journal: Applied Economics 6(3): 1–19, doi 10.1257/app.6.3.1.
//   13+ million NYC taxi rides; for fares above $15 one terminal switched its buttons from $2/$3/$4 to 20/25/30%: «this local
//   treatment effect is an increase in tip amounts of approximately $0.27–$0.30, which is more than a 10 percent increase in the
//   average tip at that margin»; and the higher suggestions raised the chance of no credit card tip by 1.7 percentage points
//   («over 50 percent more likely to receive a zero-valued tip»). The two terminals also computed the % on different bases
//   (fare + surcharge vs. the entire amount incl. tax and tolls).
// - Card terminal help page «Set up and customize tipping» (a major U.S. payment processor): «Set tip calculation — Select if
//   you want your tips to be added After taxes or Before taxes»; «Allow custom amounts — Turn on/off».
//   https://squareup.com/help/us/en/article/8631-set-up-and-customize-tipping  (no brand on screen or in the post).
// No brands, no store names, no politics (no wage laws, no parties).
const { pildora3d } = require('./tres');
const { VOZ_NARRADOR } = require('./_comun');
const { cuadra } = require('../reels/_comun');

// ——— checks (guiones/2026-12-en-tip-screen.md, «Cuentas comprobadas con cuadra()») ———
const R2 = x => Math.round(x * 100) / 100;
const CAFE = 6, DIAS = 250;
cuadra('gancho: $6 + 30 % = $7.80', R2(CAFE * 1.30), 7.8);
cuadra('botón 20 %: $7.20', R2(CAFE * 1.20), 7.2);
cuadra('botón 25 %: $7.50', R2(CAFE * 1.25), 7.5);
cuadra('20 % de $6 = $1.20', R2(CAFE * 0.20), 1.2);
cuadra('25 % de $6 = $1.50', R2(CAFE * 0.25), 1.5);
cuadra('30 % de $6 = $1.80', R2(CAFE * 0.30), 1.8);
cuadra('$1.20 × 250 días laborables = $300', R2(CAFE * 0.20 * DIAS), 300);
cuadra('250 días laborables ≈ 50 semanas × 5', 50 * 5, DIAS);
cuadra('Pew: 72 de 100', Math.round(0.72 * 100), 72);
cuadra('Pew: «a quarter» = 1 de cada 4', 1 / 4, 0.25);
cuadra('media en mostrador 15,8 % < botón más bajo 20 %', 15.8 < 20, true);
cuadra('distancia al botón más bajo: 4,2 puntos', R2(20 - 15.8), 4.2);
// Example with tax (labelled EXAMPLE, 8% sales tax): 20% before tax $1.20, after tax $1.30 (1.296).
const IMP = 0.08;
cuadra('ejemplo: $6 + 8 % = $6.48', R2(CAFE * (1 + IMP)), 6.48);
cuadra('ejemplo: 20 % de $6.48 = $1.30', R2(CAFE * (1 + IMP) * 0.2), 1.3);
cuadra('ejemplo: 10 ¢ más por el impuesto', R2(R2(CAFE * (1 + IMP) * 0.2) - CAFE * 0.2), 0.1);
// Taxi buttons on screen: $2/$3/$4 below $15 → 20/25/30% above (as in the paper).
const TAXI_ANTES = ['$2', '$3', '$4'], TAXI_DESPUES = ['20%', '25%', '30%'];
cuadra('taxis: tres botones antes y después', TAXI_ANTES.length + TAXI_DESPUES.length, 6);

// ——— what is on screen besides those checks ———
const ENCENDIDOS = (() => { let s = 7; const r = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  const idx = Array.from({ length: 100 }, (_, i) => i); for (let i = 99; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } return idx.slice(0, 72); })();
cuadra('pantalla: 72 de 100 pantallas encendidas', ENCENDIDOS.length, 72);
cuadra('pantalla: 250 vasos (25 × 10)', 25 * 10, DIAS);

const TEXTO = `This $6 coffee just became $7.80, and you haven't even tasted it yet.

72% of U.S. adults say tipping is expected in more places than five years ago, yet only 1 in 4 coffee-shop customers say they always or often tip there. And 40% oppose businesses suggesting tip amounts on the screen, versus 24% in favor (Pew Research Center, 11,945 adults, Aug 2023, its latest tipping survey).

The math, as an example: 20% on a $6 coffee is $1.20. Every workday, about 250 a year, that's $300.

What the screen doesn't show: in payment processor data, counter-service orders that do get a card tip average 15.8% (Q2 2026, flat for seven quarters; cash not counted). And presets move you: in 13 million New York taxi rides, switching the buttons from $2/$3/$4 to 20/25/30% raised tips by more than 10%, and also made more riders leave no card tip at all (American Economic Journal, 2014). Some terminals also let the business calculate the % before or after sales tax.

No one here will tell you what to tip. Decide your rule before you reach the screen: one for table service, one for the counter. If the buttons don't fit your rule, look for "custom."

Where do you draw the line?

Sources: Pew Research Center, "Tipping Culture in America" (Nov 9, 2023) · payment processor tipping data (Sept 15, 2026) · Haggag & Paci, "Default Tips," AEJ: Applied Economics (2014) · card terminal tipping settings help page.
Educational only, not financial advice.

#tipping #tipflation #personalfinance #moneytips #budgeting`;
cuadra('texto: ≤ 1.900 caracteres', TEXTO.length <= 1900, true);
cuadra('texto: 5 hashtags', (TEXTO.match(/#\w+/g) || []).length, 5);

const GUION = [
  [0, 'This *$6* coffee just became §{caja}*$7.80*. §The screen asked for *30 percent*.'],                                    // GANCHO
  [1, '*72%* of Americans say tipping is expected in more places now. §But only *1 in 4* coffee buyers usually tip.'],        // RESPUESTA
  [2, 'So who decides, §you or the screen? §At 20%, a workday coffee adds up to §{ding}*$300* a year.'],                     // PREGUNTA + CUENTA
  [3, 'Counter tips that do get left average §*15.8%* in one processor\'s card data, §below the *lowest* button.'],           // DATO
  [4, 'And the buttons work on you. §In *13 million* taxi rides, §higher presets raised tips *over 10%*. §Some screens even take the percent of your total *with tax*.'], // LO QUE CASI NADIE SABE
  [5, 'So pick your rule *before* the screen, §one for a table, §one for the counter, §and tap *custom* if you need to.'],    // ACCIÓN
  [6, 'Your coffee, your call. §{pop}Where do you draw the line?']                                                            // CIERRE
];

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .14em; }
  .vin { background: radial-gradient(130% 80% at 50% 46%, transparent 52%, rgba(3,5,12,.62) 100%),
      linear-gradient(rgba(7,11,22,.92) 0%, rgba(7,11,22,.76) 13%, rgba(7,11,22,.68) 24.5%, rgba(7,11,22,.22) 29.5%, transparent 33%, transparent 76%, rgba(7,11,22,.8) 100%); }
  .rt { position: absolute; left: 50%; top: 1335px; padding: 10px 28px 14px; border-radius: 20px; background: rgba(9,14,27,.9); border: 3px solid #e2e8f0;
    color: #fff; font-size: 58px; line-height: 1.12; font-weight: 900; letter-spacing: -.015em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums;
    box-shadow: 0 10px 40px rgba(0,0,0,.45); text-align: center; }
  .rt.p { font-size: 46px; } .rt.p2 { font-size: 40px; } .rt.g { font-size: 76px; } .rt.g2 { font-size: 66px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #f87171; } .rt.turq { border-color: #5eead4; }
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
  .regla { position: absolute; left: 50%; top: 1210px; transform: translateX(-50%); width: 640px; background: rgba(9,14,27,.92); border: 3px solid #5eead4;
    border-radius: 24px; padding: 14px 30px 20px; opacity: 0; }
  .regla small { display: block; font: 700 24px/1.4 ${MONO}; letter-spacing: .16em; color: #5eead4; margin-bottom: 4px; }
  .regla div { display: flex; justify-content: space-between; align-items: baseline; font-size: 48px; font-weight: 850; color: #fff; line-height: 1.25; }
  .regla div i { font-style: normal; color: #5eead4; border-bottom: 4px solid #5eead4; min-width: 150px; text-align: center; }
`;

// 3D world of this video: a café counter, a takeaway coffee cup with its $6 sleeve, and a card terminal on a swivel stand whose
// screen is a canvas redrawn only when its content changes (tip buttons, taxi buttons, the receipt with tax). Plus instanced
// sets: 100 small tip screens (72 lit), 250 cups (a year of workdays), taxis. Everything is switched off at the start of each
// frame (X3.apagar()). The turquoise mannequin (W.heroe) comes from tres.js.
const SCRIPT = `
const PI = Math.PI;
const suave = (x) => x * x * (3 - 2 * x);
function ver(n, s, a, b) { if (!n) return; let p = a < -0.5 ? 1 : rebote(tramo(s, a - 0.1, a + 0.25)); if (b != null) p *= 1 - tramo(s, b - 0.12, b); aparece3(n, p); }
const plano = (s, P) => { let j = 0; while (j + 1 < P.length && s >= P[j + 1][0]) j++; return P[j][1](s - P[j][0], s); };
const orb = (cx, cz, r, h, a0, va, ly, u) => [cx + r * Math.sin(a0 + va * u), h, cz + r * Math.cos(a0 + va * u), cx, ly, cz];
const dol = (A, B, dur, u) => A.map((v, j) => v + (B[j] - v) * Math.min(1.15, u / dur));
const ENCENDIDOS = ${JSON.stringify(ENCENDIDOS)};

const X3 = (() => {
  const W = W3, T = W.T, S = W.S, objs = [], sueltos = [];
  const grupo = () => { const g = new T.Group(); g.visible = false; S.add(g); objs.push(g); return g; };
  const mat = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6, metalness: 0.05 }, o || {}));
  const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding; tx.anisotropy = 4; return { c, x: c.getContext('2d'), tx }; };
  const haloTx = (() => { const l = lienzo(256, 256), g = l.x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); l.x.fillStyle = g; l.x.fillRect(0, 0, 256, 256); l.tx.needsUpdate = true; return l.tx; })();
  const malla = (geo, m, x, y, z, padre) => { const o = new T.Mesh(geo, m); o.position.set(x || 0, y || 0, z || 0); o.castShadow = true; o.receiveShadow = true; padre.add(o); return o; };

  // ——— café counter: top at y = 0.95, front face at z = 0.45 ———
  const barra = grupo();
  malla(new T.BoxGeometry(3.4, 0.91, 0.9), mat(0x3b2f2a, { roughness: 0.75 }), 0, 0.455, 0, barra);
  malla(new T.BoxGeometry(3.5, 0.05, 1.0), mat(0x8a6a4f, { roughness: 0.45 }), 0, 0.935, 0, barra);
  for (let i = 0; i < 7; i++) malla(new T.BoxGeometry(0.03, 0.8, 0.02), mat(0x4a3b33), -1.5 + 0.5 * i, 0.45, 0.455, barra);
  function mostrador(o) { o = o || {}; barra.visible = true; barra.position.set(o.x || 0, 0, o.z || 0); barra.rotation.y = o.ry || 0; }

  // ——— takeaway coffee cup with a kraft sleeve that reads «$6» ———
  const vasoTx = (() => { const l = lienzo(1024, 256), x = l.x; x.fillStyle = '#b07c4f'; x.fillRect(0, 0, 1024, 256);
    x.fillStyle = 'rgba(0,0,0,.12)'; for (let i = 0; i < 1024; i += 18) x.fillRect(i, 0, 6, 256);
    x.fillStyle = '#fff7ed'; x.font = '900 170px Inter, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    [256, 768].forEach(cx => x.fillText('$6', cx, 136)); l.tx.needsUpdate = true; return l.tx; })();
  const vasoG = grupo();
  const blanco = mat(0xf8fafc, { roughness: 0.35 });
  malla(new T.CylinderGeometry(0.095, 0.07, 0.27, 40), blanco, 0, 0.135, 0, vasoG);
  const manga = malla(new T.CylinderGeometry(0.099, 0.083, 0.13, 40, 1, true), new T.MeshStandardMaterial({ map: vasoTx, roughness: 0.8, side: T.DoubleSide, emissive: 0xffffff, emissiveMap: vasoTx, emissiveIntensity: 0.12 }), 0, 0.15, 0, vasoG);
  manga.rotation.y = -PI / 2;
  malla(new T.CylinderGeometry(0.1, 0.1, 0.025, 40), mat(0x1f2937, { roughness: 0.4 }), 0, 0.282, 0, vasoG);
  malla(new T.CylinderGeometry(0.075, 0.095, 0.03, 40), mat(0x1f2937, { roughness: 0.4 }), 0, 0.305, 0, vasoG);
  function vaso(o) { vasoG.visible = true; vasoG.position.set(o.x, o.y == null ? 0.96 : o.y, o.z); vasoG.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); vasoG.scale.setScalar(o.esc || 1); }

  // ——— card terminal on a swivel stand; the screen (portrait, 0.42 × 0.6) is a canvas ———
  const pc = lienzo(600, 860), px = pc.x;
  const termG = grupo(), cabeza = new T.Group(); termG.add(cabeza);
  const gris = mat(0x111827, { roughness: 0.35, metalness: 0.3 });
  malla(new T.CylinderGeometry(0.13, 0.15, 0.03, 32), gris, 0, 0.015, 0, termG);
  malla(new T.CylinderGeometry(0.025, 0.03, 0.28, 16), gris, 0, 0.16, 0, termG);
  cabeza.position.set(0, 0.6, 0);
  const pantallaM = new T.MeshBasicMaterial({ map: pc.tx, toneMapped: false });
  const cuerpo = malla(new T.BoxGeometry(0.48, 0.68, 0.04), [gris, gris, gris, gris, gris, gris], 0, 0, 0, cabeza);
  const cara = new T.Mesh(new T.PlaneGeometry(0.42, 0.6), pantallaM); cara.position.z = 0.021; cabeza.add(cara);
  cabeza.rotation.x = -0.18;
  const luzT = new T.PointLight(0xffffff, 0, 3, 1.6); S.add(luzT);
  let claveP = '';
  // pantalla(o): o.modo 'tip' | 'texto'; o.total (string); o.bot: [{ t, sub }] ; o.sel (index | -1); o.crece (0..1 grows the
  // buttons); o.custom (0..1 highlights CUSTOM); o.cab (title line); o.recibo: [[label, value]…]; o.linea (0..1 sweep line)
  function dibuja(o) {
    const clave = JSON.stringify(o); if (clave === claveP) return; claveP = clave;
    const w = 600, h = 860, x = px;
    x.fillStyle = '#0b1222'; x.fillRect(0, 0, w, h);
    x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    if (o.recibo) {
      x.fillStyle = '#94a3b8'; x.font = '800 40px Inter, sans-serif'; x.fillText(o.cab || 'RECEIPT', w / 2, 90);
      o.recibo.forEach((r, i) => { const y = 200 + i * 112, hi = r[2];
        if (hi) { x.fillStyle = hi === 'a' ? 'rgba(245,185,74,.22)' : 'rgba(94,234,212,.2)'; x.fillRect(24, y - 70, w - 48, 98); }
        x.textAlign = 'left'; x.fillStyle = hi === 'a' ? '#f5b94a' : hi === 't' ? '#5eead4' : '#e2e8f0'; x.font = '800 48px Inter, sans-serif'; x.fillText(r[0], 44, y);
        x.textAlign = 'right'; x.font = '900 56px Inter, sans-serif'; x.fillText(r[1], w - 44, y); });
      x.textAlign = 'center';
    } else {
      x.fillStyle = '#94a3b8'; x.font = '800 38px Inter, sans-serif'; x.fillText(o.cab || 'TOTAL', w / 2, 70);
      x.fillStyle = o.totalCol || '#ffffff'; x.font = '900 150px Inter, sans-serif'; x.fillText(o.total || '', w / 2, 210);
      x.fillStyle = '#cbd5e1'; x.font = '700 40px Inter, sans-serif'; x.fillText(o.pide || 'Add a tip?', w / 2, 280);
      const n = o.bot.length, c = o.crece || 0;
      o.bot.forEach((b, i) => {
        const bh = 112 + 26 * c * (i + 1) / n, bw = 470 + 70 * c * (i + 1) / n, y0 = 312 + i * 148 - (bh - 112) / 2, x0 = (w - bw) / 2, sel = o.sel === i;
        x.fillStyle = sel ? '#f5b94a' : '#1e293b'; x.strokeStyle = sel ? '#fde68a' : '#475569'; x.lineWidth = 6;
        x.beginPath(); x.roundRect(x0, y0, bw, bh, 26); x.fill(); x.stroke();
        x.fillStyle = sel ? '#1a1206' : '#ffffff'; x.font = '900 ' + Math.round(70 + 22 * c * (i + 1) / n) + 'px Inter, sans-serif';
        x.textAlign = b.sub ? 'left' : 'center'; x.fillText(b.t, b.sub ? x0 + 40 : w / 2, y0 + bh / 2 + 26);
        if (b.sub) { x.textAlign = 'right'; x.font = '800 48px Inter, sans-serif'; x.fillStyle = sel ? '#1a1206' : '#94a3b8'; x.fillText(b.sub, x0 + bw - 40, y0 + bh / 2 + 18); }
        x.textAlign = 'center';
      });
      const cu = o.custom || 0, yc = 312 + n * 148 + 10;
      x.fillStyle = cu > 0.3 ? '#5eead4' : '#111827'; x.strokeStyle = cu > 0.3 ? '#99f6e4' : '#334155'; x.lineWidth = 5;
      x.beginPath(); x.roundRect(60, yc, 230, 84, 20); x.fill(); x.stroke();
      x.fillStyle = cu > 0.3 ? '#05201c' : '#cbd5e1'; x.font = '800 40px Inter, sans-serif'; x.fillText('Custom', 175, yc + 56);
      x.fillStyle = '#111827'; x.strokeStyle = '#334155'; x.beginPath(); x.roundRect(310, yc, 230, 84, 20); x.fill(); x.stroke();
      x.fillStyle = '#cbd5e1'; x.fillText('No tip', 425, yc + 56);
    }
    if (o.linea) { const y = 312 + 148 - 18; x.fillStyle = '#5eead4'; x.shadowColor = '#5eead4'; x.shadowBlur = 30; x.fillRect(0, y, w * o.linea, 12); x.shadowBlur = 0; }
    pc.tx.needsUpdate = true;
  }
  // terminal(o): { x, z, ry (swivel), esc, y (base height), p: screen params, luz }
  function terminal(o) {
    termG.visible = true; termG.position.set(o.x || 0, o.y == null ? 0.96 : o.y, o.z || 0); termG.rotation.y = o.ry || 0; termG.scale.setScalar(o.esc || 1);
    dibuja(o.p);
    const v = new T.Vector3(0, 0.6, 0.35).multiplyScalar(o.esc || 1).applyEuler(termG.rotation).add(termG.position);
    luzT.position.copy(v); luzT.intensity = o.luz == null ? 0.5 : o.luz; luzT.distance = 3 * (o.esc || 1);
  }
  // screen centre in world coordinates (for halos and labels)
  function centro(o, dy) { return new T.Vector3(0, 0.6 + (dy || 0), 0.03).multiplyScalar(o.esc || 1).applyEuler(new T.Euler(0, o.ry || 0, 0)).add(new T.Vector3(o.x || 0, o.y == null ? 0.96 : o.y, o.z || 0)); }

  // ——— 100 small tip screens on a wall (10 × 10), instanced; lit ones turn amber ———
  const mini = lienzo(128, 176); (() => { const x = mini.x; x.fillStyle = '#ffffff'; x.fillRect(0, 0, 128, 176); x.fillStyle = '#0b1222'; x.fillRect(10, 10, 108, 156); x.fillStyle = '#ffffff'; x.font = '900 64px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('%', 64, 92); x.fillRect(22, 116, 84, 16); x.fillRect(22, 140, 84, 12); mini.tx.needsUpdate = true; })();
  const pantM = new T.InstancedMesh(new T.BoxGeometry(0.3, 0.42, 0.04), new T.MeshBasicMaterial({ map: mini.tx, toneMapped: false }), 100);
  S.add(pantM); sueltos.push(pantM); pantM.visible = false;
  const tmp = new T.Object3D(), col = new T.Color();
  function paredPantallas(fn) { pantM.visible = true;
    for (let i = 0; i < 100; i++) { const c = i % 10, f = Math.floor(i / 10), r = fn(i) || {};
      tmp.position.set((c - 4.5) * 0.4, 3.6 - f * 0.52 + (r.dy || 0), r.dz || 0); tmp.rotation.set(0, 0, 0); tmp.scale.setScalar(r.esc == null ? 1 : r.esc); tmp.updateMatrix(); pantM.setMatrixAt(i, tmp.matrix);
      col.set(r.color || '#475569'); pantM.setColorAt(i, col); }
    pantM.instanceMatrix.needsUpdate = true; pantM.instanceColor.needsUpdate = true; }

  // ——— 250 cups (a year of workdays), instanced ———
  const tazaM = new T.InstancedMesh(new T.CylinderGeometry(0.075, 0.055, 0.2, 14), new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5, emissive: 0x000000 }), 250);
  tazaM.castShadow = true; S.add(tazaM); sueltos.push(tazaM); tazaM.visible = false;
  function tazas(fn) { tazaM.visible = true;
    for (let i = 0; i < 250; i++) { const c = i % 25, f = Math.floor(i / 25), r = fn(i) || {};
      tmp.position.set(r.x != null ? r.x : (c - 12) * 0.22, (r.y != null ? r.y : 0.1) + (r.dy || 0), r.z != null ? r.z : (f - 4.5) * 0.24); tmp.rotation.set(0, 0, 0); tmp.scale.setScalar(Math.max(0.001, r.esc == null ? 1 : r.esc)); tmp.updateMatrix(); tazaM.setMatrixAt(i, tmp.matrix);
      col.set(r.color || '#64748b'); tazaM.setColorAt(i, col); }
    tazaM.instanceMatrix.needsUpdate = true; tazaM.instanceColor.needsUpdate = true; }

  // ——— taxis (yellow boxes with a roof light) on lanes, instanced ———
  const NT = 90, taxiM = new T.InstancedMesh(new T.BoxGeometry(0.5, 0.22, 1.05), mat(0xfacc15, { roughness: 0.45, emissive: 0xfacc15, emissiveIntensity: 0.12 }), NT);
  const techoM = new T.InstancedMesh(new T.BoxGeometry(0.4, 0.14, 0.5), mat(0xfde047, { roughness: 0.4 }), NT);
  [taxiM, techoM].forEach(m => { m.castShadow = true; S.add(m); sueltos.push(m); m.visible = false; });
  function taxis(s) { taxiM.visible = techoM.visible = true;
    for (let i = 0; i < NT; i++) { const carril = i % 9, k = Math.floor(i / 9), dir = carril % 2 ? 1 : -1, vel = 1.6 + 0.25 * (carril % 3);
      const z = ((k * 2.6 + carril * 0.9 + dir * vel * s) % 26 + 26) % 26 - 13, x = (carril - 4) * 0.95;
      tmp.position.set(x, 0.2, z); tmp.rotation.set(0, dir > 0 ? 0 : PI, 0); tmp.scale.setScalar(1); tmp.updateMatrix(); taxiM.setMatrixAt(i, tmp.matrix);
      tmp.position.set(x, 0.38, z - 0.05 * dir); tmp.updateMatrix(); techoM.setMatrixAt(i, tmp.matrix); }
    taxiM.instanceMatrix.needsUpdate = true; techoM.instanceMatrix.needsUpdate = true; }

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

  function apagar() { objs.forEach(g => { g.visible = false; }); sueltos.forEach(m => { m.visible = false; }); nc = 0; nb = 0; nh = 0; luzT.intensity = 0; }
  return { mostrador, vaso, terminal, centro, paredPantallas, tazas, taxis, bloque, brillo, halo, apagar };
})();
W3.X = X3;

// Tip buttons on the coffee screen: % and the dollar amount on $6.
const BOT_CAFE = [{ t: '20%', sub: '$1.20' }, { t: '25%', sub: '$1.50' }, { t: '30%', sub: '$1.80' }];
const usd2 = (v) => '$' + v.toFixed(2);
`;

// 2D layer: chips at the top (y ≈ 505), 2–4 word labels in the lower-middle third (y ≈ 1.335), a small note at the bottom left.
const nota = (txt) => `<div class="nota">${txt}</div>`;
const rt = (cls, html, top) => `<div class="rt ${cls}" data-t="translateX(-50%)"${top ? ` style="top:${top}px"` : ''}>${html}</div>`;
const ESCENAS = [
  // 0 · Hook: the terminal swivels to you, the 20/25/30% buttons grow, 30% lights up and the $6 total jumps to $7.80.
  { html: () => `<div class="chip izq"><small>COFFEE</small><b>$6.00</b></div>
      <div class="chip der amb"><small>AT THE SCREEN</small><b class="c">$6.00</b></div>
      ${rt('amb g2', '$6 COFFEE → <span class="a">$7.80</span>')}`,
    anim: function (s, e, el) {
      const r = el.querySelectorAll('.rt'), ch = el.querySelectorAll('.chip'), u = sale(tramo(s, 0.3, 0.62));
      ch[1].querySelector('.c').textContent = '$' + (6 + 1.8 * u).toFixed(2);
      const fin_ = s >= 0.62 ? Math.exp(-(s - 0.62) * 5) : 0; ch[1].style.transform = 'scale(' + (1 + 0.2 * fin_) + ')'; ch[1].style.transformOrigin = '100% 0';
      ch[1].style.boxShadow = '0 0 ' + Math.round(60 * fin_) + 'px rgba(245,185,74,' + (0.9 * fin_).toFixed(2) + ')';
      ver(r[0], s, 0.45);
    } },
  // 1 · A wall of 100 tip screens: 72 light up amber («72%»). Then four cups on the counter: only one gets a tip (1 IN 4).
  { html: () => `${rt('amb', '<span class="a">72%</span>: TIPS EXPECTED IN MORE PLACES')}${rt('turq g2', 'COFFEE: <span class="t">1 IN 4</span> TIP')}
      ${nota('Pew Research Center, 11,945 U.S. adults, Aug 2023 (latest)<br>vs. 5 years ago · coffee shop buyers: always/often tip')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 3.4, r = el.querySelectorAll('.rt');
      r[0].style.fontSize = '44px';
      ver(r[0], s, 0.35, m0 - 0.05); ver(r[1], s, m0 + 0.35); ver(el.querySelector('.nota'), s, 0.3); } },
  // 2 · The mannequin faces a giant tip screen («you or the screen?»); then 250 cups light up: $1.20 a day → $300 a year.
  { html: () => `<div class="chip izq"><small>EXAMPLE · 20% OF $6</small><b>$1.20/day</b></div>
      <div class="chip der amb"><small>× 250 WORKDAYS</small><b class="c">$0</b></div>
      ${rt('turq', 'YOU <span class="t">OR</span> THE SCREEN?')}${rt('amb g', '<span class="a">$300</span> A YEAR')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 0.8, m1 = M[1] != null ? M[1] : 2.0, m2 = M[2] != null ? M[2] : 4.0, r = el.querySelectorAll('.rt'), ch = el.querySelectorAll('.chip');
      const n = Math.min(250, Math.max(0, Math.floor((s - m1 - 0.1) / 0.0075)));
      ch[1].querySelector('.c').textContent = '$' + (n * 1.2).toFixed(0);
      ver(r[0], s, m0 + 0.1, m1 - 0.05); ver(ch[0], s, m1); ver(ch[1], s, m1); ver(r[1], s, m2 + 0.05); } },
  // 3 · Bars: the average counter tip (15.8%, turquoise) next to the three buttons (20/25/30%, amber).
  { html: () => `${rt('turq g2', 'AVG COUNTER TIP <span class="t">15.8%</span>')}${rt('amb p', 'BELOW THE <span class="a">LOWEST BUTTON</span>')}
      ${nota('Payment processor data, Q2 2026: quick-service orders<br>with a card tip added (cash not counted) · flat 7 quarters')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.6, m1 = M[1] != null ? M[1] : 3.6, r = el.querySelectorAll('.rt');
      ver(r[0], s, m0 + 0.1, m1 - 0.05); ver(r[1], s, m1 + 0.1); ver(el.querySelector('.nota'), s, 0.3); } },
  // 4 · Taxis from above (13 million rides); the taxi screen flips $2/$3/$4 → 20/25/30% and tips grow +10%; then the receipt with tax.
  { html: () => `<div class="chip izq amb"><small>NYC TAXI RIDES</small><b>13 MILLION</b></div>
      ${rt('amb g2', 'BIGGER BUTTONS: <span class="a">TIPS +10%</span>')}${rt('roja p', '% OF THE TOTAL <span class="r">WITH TAX</span>')}
      <div class="nota n1">Haggag & Paci, AEJ: Applied Econ. 2014 · NYC 2009<br>fares near $15 · more riders also left no card tip</div>
      <div class="nota n2">EXAMPLE · 8% sales tax · some terminals let the business<br>choose before or after tax</div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.4, m1 = M[1] != null ? M[1] : 3.2, m2 = M[2] != null ? M[2] : 5.2, r = el.querySelectorAll('.rt');
      ver(el.querySelector('.chip'), s, m0, m2 - 0.05); ver(r[0], s, m1 + 0.5, m2 - 0.05); ver(r[1], s, m2 + 0.6);
      ver(el.querySelector('.n1'), s, m0 + 0.2, m2 - 0.05); ver(el.querySelector('.n2'), s, m2 + 0.3); } },
  // 5 · Action: the mannequin at the counter, a rule card with blanks (TABLE ___ · COUNTER ___), then CUSTOM lights up.
  { html: () => `<div class="regla" data-t="translateX(-50%)"><small>MY RULE · DECIDED BEFORE</small><div>TABLE <i>___</i></div><div>COUNTER <i>___</i></div></div>
      ${rt('turq g2', 'TAP <span class="t">CUSTOM</span>')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m2 = M[2] != null ? M[2] : 3.4, r = el.querySelectorAll('.rt');
      ver(el.querySelector('.regla'), s, 0.2, m2 + 0.1); ver(r[0], s, m2 + 0.15); } },
  // 6 · Close: the screen faces you again and a turquoise line sweeps across the buttons. Hard cut on the question.
  { html: () => `${rt('turq g2', 'WHERE DO <span class="t">YOU</span> DRAW THE LINE?', 1300)}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.2, r = el.querySelectorAll('.rt');
      r[0].style.fontSize = '54px'; ver(r[0], s, m0 + 0.05); } }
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
    // ——— the hook: the terminal is already swivelling toward you on frame 0; buttons grow; 30% lights; $6.00 → $7.80 ———
    X.mostrador({});
    const gira = 1 - sale(tramo(s, 0, 0.42)), ry = -0.85 * gira;
    const crece = sale(tramo(s, 0.05, 0.5)), sel = s > 0.3 ? 2 : -1, u = sale(tramo(s, 0.3, 0.62));
    const tot = 6 + 1.8 * u;
    const TP = { x: 0.12, z: -0.12, ry };
    X.terminal({ ...TP, p: { total: usd2(tot), totalCol: u > 0.02 ? '#f5b94a' : '#ffffff', bot: BOT_CAFE, sel, crece: Math.round(crece * 20) / 20 }, luz: 0.6 });
    const golpe = s > 0.62 ? Math.exp(-(s - 0.62) * 6) : 0;
    X.vaso({ x: -0.3, z: 0.2, ry: 0.3 + 0.15 * s, y: 0.96 + 0.03 * golpe * Math.abs(Math.sin((s - 0.62) * 25)) });
    W.rotulo('p6', '$6', -0.3, 1.42, 0.22, q(0.1, 0.25) * (1 - q(1.25, 0.2)), BLANCO, 0.11);
    const c = X.centro(TP);
    if (s > 0.6 && s < 1.05) X.halo({ x: c.x, y: c.y, z: c.z + 0.05, esc: 1.4, op: 0.55 * Math.sin(PI * tramo(s, 0.6, 1.05)), color: '#fde68a' });
    const m0 = Math.max(mk(0, 1.3), 1.0), m1 = mk(1, 2.4);
    if (s > m0 && s < m0 + 0.45) X.halo({ x: c.x, y: c.y + 0.1, z: c.z + 0.1, esc: 1.8, op: 0.35 * Math.sin(PI * tramo(s, m0, m0 + 0.45)), color: '#fde68a' });
    // camera: push-in on the swivelling screen → over-the-shoulder high angle → low sweep past the cup to the screen
    const C = plano(s, [
      [0, (u_) => dol([0.62, 1.72, 1.95, 0.06, 1.5, -0.08], [0.32, 1.68, 1.6, 0.06, 1.52, -0.08], 1.35, u_)],
      [1.35, (u_) => [-0.8 + 0.25 * u_, 1.78 - 0.04 * u_, 1.6 + 0.1 * u_, 0.05, 1.6, -0.1]],
      [Math.max(m1 + 0.2, 2.9), (u_) => dol([1.0, 1.35, 1.5, -0.05, 1.6, -0.05], [0.75, 1.4, 1.75, -0.02, 1.62, -0.05], 2.2, u_)]
    ]);
    const sh = 0.025 * golpe;
    cam([C[0] + sh * Math.sin(s * 83), C[1] + sh * Math.cos(s * 71), C[2], C[3], C[4], C[5]]);
  } else if (k === 1) {
    // ——— 100 tip screens on a wall, 72 light up amber; on «But only» four cups on the counter, one gets a tip ———
    const m0 = mk(0, 3.4);
    if (s < m0 - 0.05) {
      const ord = new Map(ENCENDIDOS.map((v, j) => [v, j]));
      X.paredPantallas((i) => { if (!ord.has(i)) return { color: '#334155' }; const t0 = 0.4 + 0.022 * ord.get(i), p = bote(t0, 0.3); return { color: p > 0.4 ? AMB : '#334155', dz: 0.12 * p, esc: 1 + 0.12 * p }; });
      if (s > 0.4 && s < 2.2) X.halo({ x: 0, y: 1.9, z: 0.6, esc: 7, op: 0.2 * Math.sin(PI * tramo(s, 0.4, 2.2)), color: '#fde68a' });
      cam(plano(s, [
        [0, (u) => dol([2.6, 1.0, 6.2, 0, 1.6, 0], [1.6, 1.3, 5.6, 0, 1.6, 0], 1.3, u)],
        [1.3, (u) => orb(0, 0, 5.6 - 0.5 * u, 1.7, 0.3, -0.25, 1.4, u)]
      ]));
    } else {
      X.mostrador({});
      const ts = s - m0;
      X.vaso({ x: 0.15, z: 0.1, ry: 0.4 });
      // the other three cups: grey, no tip (instanced cups, scaled to the hero cup's size)
      X.tazas((i) => i < 3 ? { x: [-0.45, -0.15, 0.45][i], y: 0.96 + 0.135, z: 0.1, esc: 1.3, color: '#64748b' } : { esc: 0 });
      // the coin drops into the third cup (the one that tips)
      const u = tramo(ts, 0.35, 0.8);
      if (u > 0 && u < 1) X.bloque({ x: 0.15, y: 1.55 - 0.45 * u * u, z: 0.1, w: 0.09, h: 0.015, d: 0.09, color: TQ, brillo: 0.5, ry: ts * 6 });
      W.rotulo('tip1', 'TIP', 0.15, 1.42, 0.1, q(m0 + 0.8, 0.3), TQ, 0.12);
      if (ts > 0.8 && ts < 1.25) X.halo({ x: 0.15, y: 1.2, z: 0.15, esc: 1.2, op: 0.6 * Math.sin(PI * tramo(ts, 0.8, 1.25)), color: TQ });
      cam(dol([-0.9, 1.55, 2.6, 0.0, 1.2, 0.1], [-0.4, 1.5, 2.3, 0.05, 1.2, 0.1], 2.4, ts));
    }
  } else if (k === 2) {
    // ——— the mannequin faces a giant tip screen; then 250 cups light up one by one (a year of workdays) ———
    const m0 = mk(0, 0.8), m1 = mk(1, 2.0), m2 = mk(2, 4.0);
    if (s < m1 - 0.05) {
      W.heroe({ x: -1.1, z: 0.6, gira: 0.9, luz: 0.8, senala: q(m0, 0.35) });
      const TP = { x: 0.9, z: -0.4, ry: -0.35, esc: 3.2, y: 0 };
      X.terminal({ ...TP, p: { total: '$7.80', totalCol: '#f5b94a', bot: BOT_CAFE, sel: 2, crece: 1 }, luz: 1.4 });
      cam(plano(s, [
        [0, (u) => dol([-2.6, 1.4, 4.7, 0.1, 1.55, 0], [-2.0, 1.5, 4.3, 0.15, 1.6, 0], 1.6, u)]
      ]));
    } else {
      const ts = s - m1;
      X.tazas((i) => { const t0 = 0.1 + 0.0075 * i, p = bote(m1 + t0, 0.25); return { color: p > 0.4 ? AMB : '#475569', dy: 0.06 * p * (1 - tramo(ts, t0 + 0.25, t0 + 0.5)), esc: 1 }; });
      if (s > m2 && s < m2 + 0.5) X.halo({ x: 0, y: 0.6, z: 0, esc: 7, op: 0.4 * Math.sin(PI * tramo(s, m2, m2 + 0.5)), color: '#fde68a' });
      W.rotulo('d300', '$300', 0, 0.6, 0.8, Math.min(1, 1.4 * bote(m2 + 0.02, 0.3)), AMB, 0.42);
      cam(orb(0, 0, 4.6 - 0.6 * tramo(ts, 0, D - m1), 3.2 - 0.6 * tramo(ts, 0, D - m1), -0.45, 0.3, 0.1, ts));
    }
  } else if (k === 3) {
    // ——— four bars: average counter tip 15.8% (turquoise) vs the three buttons 20/25/30% (amber) ———
    const m0 = mk(0, 1.6), m1 = mk(1, 3.6);
    const BAR = [[15.8, TQ, 'AVG 15.8%'], [20, AMB, '20%'], [25, AMB, '25%'], [30, AMB, '30%']], EH = 0.075;
    BAR.forEach((b, i) => {
      const t0 = i === 0 ? m0 - 0.1 : 0.2 + 0.25 * (i - 1), p = q(t0, 0.5), h = b[0] * EH * p, x = -1.2 + 0.85 * i;
      X.bloque({ x, y: h / 2, z: 0, w: 0.6, h, d: 0.6, color: b[1], brillo: i === 0 ? 0.35 : 0.2 });
      W.rotulo('bar' + i, b[2], x, h + 0.3, 0.1, p, b[1], i === 0 ? 0.2 : 0.17);
    });
    // the dashed «lowest button» line at 20%
    const lp = q(m1, 0.4);
    X.brillo({ x: -1.2 + 1.3 * lp, y: 20 * EH, z: 0.32, w: 2.8 * lp, h: 0.025, d: 0.02, color: AMB, op: lp });
    if (s > m0 && s < m0 + 0.45) X.halo({ x: -1.2, y: 0.9, z: 0.3, esc: 2.6, op: 0.5 * Math.sin(PI * tramo(s, m0, m0 + 0.45)), color: TQ });
    cam(plano(s, [
      [0, (u) => dol([0.8, 1.5, 9.4, 0.05, 1.15, 0], [0.4, 1.6, 8.9, 0.05, 1.15, 0], 1.4, u)],
      [Math.min(m0 - 0.1, 1.6), (u) => orb(0.05, 0, 8.8 - 0.4 * u, 1.35, -0.15, 0.15, 1.15, u)],
      [m1, (u) => dol([-1.3, 1.9, 8.4, 0.1, 1.2, 0], [-1.0, 2.0, 8.7, 0.15, 1.2, 0], 2.0, u)]
    ]));
  } else if (k === 4) {
    // ——— taxis from above (13 million rides); the taxi screen flips $2/$3/$4 → 20/25/30%; tips +10%; then the receipt with tax ———
    const m0 = mk(0, 1.4), m1 = mk(1, 3.2), m2 = mk(2, 5.2);
    if (s < m1 - 0.05) {
      X.taxis(s);
      cam(plano(s, [
        [0, (u) => dol([0, 5.5, 7.5, 0, 0, 0], [0, 7.5, 6.0, 0, 0, -1], 1.6, u)],
        [Math.max(1.2, m0 - 0.1), (u) => [3.2 - 0.6 * u, 6.2 - 0.6 * u, 3.6 - 1.2 * u, 0, 0, -2]]
      ]));
    } else if (s < m2 - 0.05) {
      const ts = s - m1, fl = tramo(ts, 0.35, 0.55);
      const TP = { x: 0.3, z: -0.1, ry: -0.25 };
      X.mostrador({});
      X.terminal({ ...TP, p: fl < 0.5 ? { cab: 'TAXI FARE', total: '$14.90', bot: TAXI_ANTES_P.map(t_ => ({ t: t_ })), sel: -1, crece: 0 } : { cab: 'TAXI FARE', total: '$15.10', bot: TAXI_DESPUES_P.map(t_ => ({ t: t_ })), sel: -1, crece: 1 }, luz: 0.7 });
      const c = X.centro(TP);
      if (ts > 0.45 && ts < 0.9) X.halo({ x: c.x, y: c.y, z: c.z + 0.05, esc: 1.4, op: 0.55 * Math.sin(PI * tramo(ts, 0.45, 0.9)), color: '#fde68a' });
      // two tip stacks: before (grey) and after (+10%, amber)
      const p = q(m1 + 0.6, 0.5), H0 = 0.32;
      X.bloque({ x: -0.55, y: 0.96 + H0 * p / 2, z: 0.15, w: 0.2, h: H0 * p, d: 0.2, color: '#94a3b8', brillo: 0.1 });
      X.bloque({ x: -0.25, y: 0.96 + 1.1 * H0 * p / 2, z: 0.15, w: 0.2, h: 1.1 * H0 * p, d: 0.2, color: AMB, brillo: 0.3 });
      W.rotulo('t10', '+10%', -0.25, 0.96 + 1.1 * H0 + 0.12, 0.17, q(m1 + 1.0, 0.3), AMB, 0.1);
      cam(dol([-0.75, 1.8, 2.5, -0.1, 1.45, 0], [-0.5, 1.75, 2.25, -0.05, 1.45, 0], 2.4, ts));
    } else {
      const ts = s - m2;
      const TP = { x: 0, z: -0.1, ry: 0.15 };
      X.mostrador({});
      const hl = ts > 1.0;
      X.terminal({ ...TP, p: { recibo: [['Coffee', '$6.00'], ['Tax (8%)', '$0.48'], ['Total', '$6.48', hl ? 'a' : ''], ['20% of total', '$1.30', hl ? 'a' : ''], ['20% of $6', '$1.20', hl ? 't' : '']], cab: 'EXAMPLE' }, luz: 0.7 });
      X.vaso({ x: -0.42, z: 0.2, ry: 0.2 });
      cam(dol([0.65, 1.68, 1.65, 0, 1.56, -0.1], [0.35, 1.64, 1.45, 0, 1.56, -0.1], 3.0, ts));
    }
  } else if (k === 5) {
    // ——— action: the turquoise mannequin at the counter; the screen; on «custom» the CUSTOM button lights up ———
    const m0 = mk(0, 1.3), m1 = mk(1, 2.2), m2 = mk(2, 3.4);
    X.mostrador({});
    W.heroe({ x: -0.8, z: 0.85, gira: PI - 0.5 + 0.08 * Math.sin(s), luz: 0.9, senala: q(m2 - 0.1, 0.35) });
    const TP = { x: 0.35, z: -0.05, ry: -0.35 };
    const cu = q(m2 + 0.05, 0.2);
    X.terminal({ ...TP, p: { total: '$6.00', bot: BOT_CAFE, sel: -1, crece: 0, custom: cu > 0.5 ? 1 : 0 }, luz: 0.6 });
    X.vaso({ x: 0.0, z: 0.25, ry: 0.3 });
    const c = X.centro(TP, -0.25);
    if (s > m2 + 0.05 && s < m2 + 0.5) X.halo({ x: c.x - 0.08, y: c.y - 0.05, z: c.z + 0.05, esc: 0.9, op: 0.7 * Math.sin(PI * tramo(s, m2 + 0.05, m2 + 0.5)), color: TQ });
    cam(plano(s, [
      [0, (u) => dol([-0.6, 1.6, 5.2, -0.35, 1.15, 0.3], [-0.3, 1.6, 4.9, -0.3, 1.15, 0.3], 2.0, u)],
      [Math.max(m1 - 0.1, 1.4), (u) => orb(-0.3, 0.3, 4.0 - 0.15 * u, 1.65, 0.5, -0.25, 1.15, u)],
      [m2 - 0.1, (u) => dol([1.1, 1.7, 1.6, 0.3, 1.5, -0.05], [0.85, 1.66, 1.45, 0.32, 1.5, -0.05], 2.0, u)]
    ]));
  } else {
    // ——— close: the screen faces you; on {pop} a turquoise line sweeps across the buttons. Hard cut. ———
    const m0 = mk(0, 1.2);
    X.mostrador({});
    const TP = { x: 0.05, z: -0.1, ry: -0.5 * (1 - sale(tramo(s, 0, 0.6))) };
    const li = sale(tramo(s, m0, m0 + 0.45));
    X.terminal({ ...TP, p: { total: '$6.00', bot: BOT_CAFE, sel: -1, crece: 0.5, linea: Math.round(li * 20) / 20 }, luz: 0.6 });
    X.vaso({ x: -0.38, z: 0.22, ry: 0.4 });
    const c = X.centro(TP);
    if (s > m0 && s < m0 + 0.5) X.halo({ x: c.x, y: c.y, z: c.z + 0.05, esc: 1.6, op: 0.5 * Math.sin(PI * tramo(s, m0, m0 + 0.5)), color: TQ });
    cam(dol([-0.8, 1.8, 2.0, 0.0, 1.52, -0.05], [-0.25, 1.68, 1.62, 0.03, 1.55, -0.05], 3.0, s));
  }
  W.multitud(t, { directo });
};

const pildoras = {
  'en-tip-screen': pildora3d({
    slug: 'en-tip-screen', cuenta: 'en',
    T: { en: { titulo: 'The tip screen asked for 30% on a $6 coffee', guion: GUION } },
    voz: { ...VOZ_NARRADOR, en: { ...VOZ_NARRADOR.en, tempo: 1.17, pausaMax: 0.26 } },
    sub: { max: 4, largo: 20, sinSuelta: true },
    fijo: () => `<div class="hud i fmt">MONEY, EXPLAINED</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>`,
    cssExtra: CSS, scriptExtra: SCRIPT + `\nconst TAXI_ANTES_P = ${JSON.stringify(TAXI_ANTES)}, TAXI_DESPUES_P = ${JSON.stringify(TAXI_DESPUES)};\n`,
    escenas: ESCENAS, tres: TRES,
    cola: 0.8, corte2d: 'seco',
    texto: { en: TEXTO }
  })
};

module.exports = { pildoras };
