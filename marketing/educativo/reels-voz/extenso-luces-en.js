// Long format (30–42 s) · @finanziapp (US), in 3D (reels-voz/tres.js), series «Money, explained».
// en-christmas-lights-cost · «$27 to light this house all season, or $3. Same fifteen strings, just different bulbs.»
// Script, sources and checks: guiones/2026-12-en-christmas-lights-cost.md. To publish Sunday Dec 13, 2026, 11:00 New York.
// Voice: ElevenLabs «Jon» (VOZ_ELEVEN, calibrated ≈3.0 words/s; its settings are not touched here).
//
// Sources (checked Dec 11, 2026):
// - U.S. Energy Information Administration (EIA), Electric Power Monthly, Table 5.3 «Average Price of Electricity to Ultimate
//   Customers», residential, September 2026 = 18.17 cents/kWh (preliminary; latest month published: data for September 2026,
//   released Nov 24, 2026; next release Dec 23, 2026). https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_03
//   (2026 year to date 18.19; 12 months to Sept 18.05; Sept 2025 18.05.)
// - U.S. Department of Energy (Building Technologies Program, EERE), «Energy Savings Estimates of Light Emitting Diodes in Niche
//   Lighting Applications», Navigant Consulting, Sept 2008 (rev. Oct 2008), Table 2-10 «Conventional and LED Holiday Light Lamp
//   Average Wattage» (wattage per light string): miniature & icicle (100 lamps) 42 W incandescent vs 5.0 W LED; C-9 (25 lamps)
//   175 W incandescent vs 2.5 W LED; C-7 100 W vs 2.5 W. https://www1.eere.energy.gov/buildings/publications/pdfs/ssl/nichefinalreport_october2008.pdf
//   Same report: «users who wanted to control the energy consumption would… use timers to regulate on-time».
// - DOE Energy Saver, «LED Lighting» (archived Dec 2016): a six-foot tree, 12 h a day for 40 days: incandescent C-9 $10.00 vs LED
//   C-9 $0.27, «electricity at $0.119 per kWh» (= 175 W × 480 h × $0.119, the same 175 W). DOE blog «How Do Holiday Lights Work?»
//   (Dec 16, 2015): «$0.27 … with LEDs compared to $10 for incandescent lights». ENERGY STAR (decorative light strings): certified
//   strings use «approximately 92% less energy than conventional incandescent light strings».
// - The house (15 strings of 100 mini lights), 6 hours a night and 40 nights (Thanksgiving, Nov 26, 2026, to Jan 4, 2027) are an
//   EXAMPLE, labelled on screen. Inflatables are NOT mentioned: only utility blogs give a wattage (150–200 W), no primary source.
// No brands or stores; no politics.
const { pildora3d } = require('./tres');
const { VOZ_ELEVEN } = require('./_comun');
const { cuadra } = require('../reels/_comun');

// ——— checks (guiones/2026-12-en-christmas-lights-cost.md, «Cuentas») ———
const PRECIO = 18.17;                         // cents per kWh (EIA, residential, Sept 2026)
const HORAS = 6, NOCHES = 40, TIRAS = 15;     // example
const W_MINI = 42, W_LED = 5, W_C9 = 175;     // DOE 2008, watts per string
const H = HORAS * NOCHES;
const coste = (w, h = H) => w * h / 1000 * PRECIO / 100;   // dollars per season
const R2 = x => Math.round(x * 100) / 100, R1 = x => Math.round(x * 10) / 10;
cuadra('horas por temporada', H, 240);
cuadra('kWh por tira: incandescente / LED / C9', [W_MINI, W_LED, W_C9].map(w => w * H / 1000).join('/'), '10.08/1.2/42');
cuadra('$ por tira incandescente', R2(coste(W_MINI)), 1.83);
cuadra('$ por tira LED', R2(coste(W_LED)), 0.22);
cuadra('$ tira C9 antigua', R2(coste(W_C9)), 7.63);
cuadra('15 tiras incandescentes', R2(TIRAS * coste(W_MINI)), 27.47);
cuadra('15 tiras LED', R2(TIRAS * coste(W_LED)), 3.27);
cuadra('voz: «$27» y «$3» (sin los céntimos)', [Math.floor(TIRAS * coste(W_MINI)), Math.floor(TIRAS * coste(W_LED))].join('/'), '27/3');
cuadra('vatios: 15 incandescentes / 15 LED', [TIRAS * W_MINI, TIRAS * W_LED].join('/'), '630/75');
cuadra('una C9 = 35 tiras LED (vatios)', W_C9 / W_LED, 35);
cuadra('una C9 > las 15 LED juntas (vatios)', W_C9 > TIRAS * W_LED, true);
cuadra('una C9 > las 15 LED juntas ($)', coste(W_C9) > TIRAS * coste(W_LED), true);
cuadra('una C9 / las 15 LED', R1(coste(W_C9) / (TIRAS * coste(W_LED))), 2.3);
cuadra('ahorro por tira mini', R2(coste(W_MINI) - coste(W_LED)), 1.61);
cuadra('LED gasta un 88 % menos (42 → 5 W)', Math.round((1 - W_LED / W_MINI) * 100), 88);
cuadra('toda la noche (12 h): el doble, 15 incandescentes', R2(TIRAS * coste(W_MINI, 12 * NOCHES)), 54.95);
cuadra('toda la noche (12 h): 15 LED', R2(TIRAS * coste(W_LED, 12 * NOCHES)), 6.54);
cuadra('Energy Saver: $10 = 175 W × 12 h × 40 días × $0,119', R2(175 * 12 * 40 / 1000 * 0.119), 10);
let noches = 0; for (let t = Date.UTC(2026, 10, 26); t <= Date.UTC(2027, 0, 4); t += 864e5) noches++;
cuadra('Acción de Gracias (26-nov-2026) → 4-ene-2027: 40 noches', noches, NOCHES);
cuadra('Acción de Gracias 2026 es jueves 26', new Date(Date.UTC(2026, 10, 26)).getUTCDay(), 4);

// ——— what is on screen ———
// Hook: the 15 strings switch on one after another (6 are already on in frame 0) and the bill counter climbs $1.83 a string.
const ON = Array.from({ length: TIRAS }, (_, i) => R2(-0.438 + 0.062 * i)), ONDA = 0.12;
const tramoN = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const contadorN = (s) => Math.min(ON.reduce((a, t0) => a + tramoN(s, t0, t0 + ONDA), 0) * coste(W_MINI), TIRAS * coste(W_MINI));
cuadra('pantalla: 6 tiras ya encendidas del todo en el fotograma 0', ON.filter(t => t + ONDA <= 0).length, 6);
cuadra('pantalla: las 15 encendidas antes de 0,7 s', R2(ON[TIRAS - 1] + ONDA), 0.55);
cuadra('pantalla: contador en el fotograma 0', R2(contadorN(0)), 12.06);
cuadra('pantalla: contador al encenderse la última', R2(contadorN(0.55)), 27.47);
const FLIP_MAX = 2.4;   // the switch to LED (and the counter rolling down to $3.27) happens at the {pop}, never after 2.4 s
const BULBOS_TIRA = [13, 13, 17, 17, 12, 12, 18, 16, 16, 12, 12, 12, 14, 12, 11];
cuadra('pantalla: 15 tiras en la casa', BULBOS_TIRA.length, TIRAS);
const GRID = { col: 7, fil: 5 };
cuadra('pantalla: la cuadrícula del giro tiene 35 tiras LED', GRID.col * GRID.fil, W_C9 / W_LED);
const DATOS = { m: R2(coste(W_MINI)), mx: coste(W_MINI), l: R2(coste(W_LED)), c9: R2(coste(W_C9)), t15: R2(TIRAS * coste(W_MINI)), l15: R2(TIRAS * coste(W_LED)) };

const TEXTO = `$27 to light this house all season, or $3. Same 15 strings, just different bulbs.

The math: watts × hours ÷ 1,000 × your price per kWh. A typical old 100-bulb incandescent mini string draws about 42 W; an LED one about 5 W (U.S. Department of Energy). At the U.S. average residential price, 18.17¢ per kWh (EIA, September 2026, the latest month published), six hours a night for 40 nights:
• Old mini string: $1.83 a season. LED: $0.22.
• 15 strings: $27.47 vs $3.27.
• One string of the old big C9 bulbs (about 175 W): $7.63. More than all 15 LED strings combined.

Leave them on all night (12 hours) and every number doubles.

Today: find the little tag near the plug of each string (it lists the watts), retire the power-hungry ones first, and put the display on a timer. Whatever you save, move it to savings so it keeps working for you.

Example house; wattages vary by product, and your rate varies by state and plan: check the ¢ per kWh on your bill.
Sources: U.S. EIA, Electric Power Monthly, Table 5.3 (Sept 2026 data, released Nov 24, 2026) · U.S. Department of Energy, Energy Savings Estimates of LEDs in Niche Lighting Applications (2008), Table 2-10 · DOE Energy Saver.
Educational only, not financial advice.

#christmaslights #personalfinance #budgeting #savemoney`;
cuadra('texto: ≤ 1.900 caracteres', TEXTO.length <= 1900, true);
cuadra('texto: 4 hashtags', (TEXTO.match(/#\w+/g) || []).length, 4);
cuadra('texto: primera línea = gancho', TEXTO.split('\n')[0].startsWith('$27 to light this house'), true);

const GUION = [
  [0, '*$27* to light this house all season, §{pop}or *$3*. §Same fifteen strings, §just different bulbs.'],          // GANCHO
  [1, 'An old string of mini lights uses about *42 watts*. §{tic}An LED string, about *5*.'],                            // RESPUESTA
  [2, 'Six hours a night for 40 nights, §at about *18 cents* a kilowatt-hour, §{ding}that\'s *{{$1.83|a dollar eighty-three}}* a string, §against *22 cents*.'], // LA CUENTA
  [3, 'So which lights really run up the bill?'],                                                                          // PREGUNTA
  [4, 'The old big bulbs. §One string uses *175 watts*, §as much as *35* LED strings. §{caja}More than all fifteen LED strings combined.'],        // EL DATO (último tercio)
  [5, 'Check the watt label by the plug, §and put them on a timer. §One string of old big bulbs, all season: §{pop}*{{$7.63|seven dollars and sixty-three cents}}*.'] // ACCIÓN + CIERRE sobre la cifra
];
cuadra('guion: 6 frases', GUION.length, 6);

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .14em; }
  .vin { background: radial-gradient(130% 80% at 50% 46%, transparent 52%, rgba(3,5,12,.62) 100%),
      linear-gradient(rgba(7,11,22,.92) 0%, rgba(7,11,22,.76) 13%, rgba(7,11,22,.68) 24.5%, rgba(7,11,22,.22) 29.5%, transparent 33%, transparent 76%, rgba(7,11,22,.8) 100%); }
  .rt { position: absolute; left: 50%; top: 1390px; padding: 10px 28px 14px; border-radius: 20px; background: rgba(9,14,27,.9); border: 3px solid #e2e8f0;
    color: #fff; font-size: 58px; line-height: 1.12; font-weight: 900; letter-spacing: -.015em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums;
    box-shadow: 0 10px 40px rgba(0,0,0,.45); text-align: center; }
  .rt.p { font-size: 46px; } .rt.p2 { font-size: 40px; } .rt.g { font-size: 76px; } .rt.g2 { font-size: 64px; } .rt.big { font-size: 150px; line-height: 1; padding: 14px 44px 18px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #f87171; } .rt.turq { border-color: #5eead4; }
  .rt .a { color: #f5b94a; } .rt .r { color: #f87171; } .rt .t { color: #5eead4; }
  .rt small { display: block; font: 700 26px/1.5 ${MONO}; letter-spacing: .08em; color: #cbd5e1; }
  .nota { position: absolute; left: 70px; top: 1494px; max-width: 840px; font: 600 22px/1.25 ${MONO}; color: #b6c2d4; background: rgba(7,11,22,.84);
    border-radius: 10px; padding: 4px 12px; opacity: 0; }
  .nota.baja { top: 1520px; }
  .chip { position: absolute; top: 505px; background: rgba(9,14,27,.9); border: 3px solid #cbd5e1; border-radius: 20px; padding: 6px 22px 10px;
    font-variant-numeric: tabular-nums; white-space: nowrap; }
  .chip small { display: block; font: 700 22px/1.35 ${MONO}; letter-spacing: .14em; color: #94a3b8; }
  .chip b { display: block; font-size: 62px; line-height: 1.02; font-weight: 900; color: #fff; letter-spacing: -.01em; }
  .chip.izq { left: 66px; } .chip.der { right: 66px; text-align: right; }
  .chip.roja { border-color: #f87171; } .chip.roja b { color: #f87171; } .chip.turq { border-color: #5eead4; } .chip.turq b { color: #5eead4; }
  .chip.amb { border-color: #f5b94a; } .chip.amb b { color: #f5b94a; }
  .cont { position: absolute; left: 50%; top: 498px; transform: translateX(-50%); min-width: 560px; text-align: center; background: rgba(9,14,27,.92);
    border: 4px solid #f87171; border-radius: 26px; padding: 8px 30px 12px; font-variant-numeric: tabular-nums; white-space: nowrap;
    box-shadow: 0 10px 40px rgba(0,0,0,.5); }
  .cont small { display: block; font: 700 24px/1.4 ${MONO}; letter-spacing: .14em; color: #cbd5e1; }
  .cont small i { font-style: normal; color: #f87171; }
  .cont b { display: block; font-size: 112px; line-height: 1.02; font-weight: 900; color: #f87171; letter-spacing: -.02em; }
  .cont.led { border-color: #5eead4; } .cont.led b, .cont.led small i { color: #5eead4; }
`;

// 3D world of this video, at night: a house with a front gable, 15 strings of mini lights (roofline, eaves, corners, door, windows,
// three bushes, a yard tree and the path), bulbs drawn as instanced spheres plus additive glows that always face the camera, an
// old C9 string (big multicolour bulbs), a grid of 35 small LED strings, power columns and bars, a calendar of 40 nights, and a
// plug with its watt tag going into a plug-in timer. Everything is switched off at the start of each frame (X3.apagar()).
const SCRIPT = `
const PI = Math.PI;
function ver(n, s, a, b) { if (!n) return; let p = a < -0.5 ? 1 : rebote(tramo(s, a - 0.1, a + 0.25)); if (b != null) p *= 1 - tramo(s, b - 0.12, b); aparece3(n, p); }
const plano = (s, P) => { let j = 0; while (j + 1 < P.length && s >= P[j + 1][0]) j++; return P[j][1](s - P[j][0], s); };
const orb = (cx, cz, r, h, a0, va, ly, u) => [cx + r * Math.sin(a0 + va * u), h, cz + r * Math.cos(a0 + va * u), cx, ly, cz];
const dol = (A, B, dur, u) => A.map((v, j) => v + (B[j] - v) * Math.min(1.15, sale(Math.min(1, u / dur)) + Math.max(0, u / dur - 1) * 0.15));
const ON = ${JSON.stringify(ON)}, ONDA = ${ONDA}, FLIP_MAX = ${FLIP_MAX}, BT = ${JSON.stringify(BULBOS_TIRA)}, GRID = ${JSON.stringify(GRID)}, DAT = ${JSON.stringify(DATOS)};
const flipDe = (e) => { const M = e.seg[0].marcas; return Math.min(M[0] != null ? M[0] : FLIP_MAX, FLIP_MAX); };
// how much of string i is lit at time s (0..1) and the hook counter in dollars
const encendida = (i, s) => tramo(s, ON[i], ON[i] + ONDA);
const contador = (s, flip) => { let v = 0; for (let i = 0; i < ON.length; i++) v += encendida(i, s) * DAT.mx; v = Math.min(v, DAT.t15); return s < flip ? v : DAT.t15 - (DAT.t15 - DAT.l15) * sale(tramo(s, flip, flip + 0.4)); };

// ——— geometry of the strings (world coordinates; the house stands at the origin, its front at z = 1.2) ———
function linea(pts, n) {
  const seg = []; let tot = 0;
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); seg.push([a, b, l]); tot += l; }
  const out = [];
  for (let j = 0; j < n; j++) { let d = tot * (n === 1 ? 0.5 : j / (n - 1));
    for (let q = 0; q < seg.length; q++) { const [a, b, l] = seg[q]; if (d <= l + 1e-9 || q === seg.length - 1) { const u = l ? Math.min(1, d / l) : 0; out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]); break; } d -= l; } }
  return out;
}
// spiral on a bush (squashed sphere: centre cx, cz, radius R, height scale sy) from its side up to near the top
function arbusto(cx, cz, fase, n) { const R = 0.44, sy = 0.78, out = [];
  for (let j = 0; j < n; j++) { const u = j / (n - 1), ph = (1.35 - 1.05 * u), a = fase + u * 2.6 * PI;
    out.push([cx + (R + 0.03) * Math.sin(ph) * Math.sin(a), 0.05 + (R * sy + 0.03) * Math.cos(ph), cz + (R + 0.03) * Math.sin(ph) * Math.cos(a)]); }
  return out; }
// spiral around the yard tree's cone (base radius r0 at y0, r1 at y1)
function conoEsp(cx, cz, y0, y1, r0, r1, vueltas, n, fase) { const out = [];
  for (let j = 0; j < n; j++) { const u = j / (n - 1), a = fase + u * vueltas * 2 * PI, r = r0 + (r1 - r0) * u + 0.05; out.push([cx + r * Math.sin(a), y0 + (y1 - y0) * u, cz + r * Math.cos(a)]); }
  return out; }
const TIRAS = [
  linea([[-1.47, 1.88, 1.4], [0, 3.02, 1.4]], BT[0]),                 // 1 roofline, left
  linea([[0, 3.02, 1.4], [1.47, 1.88, 1.4]], BT[1]),                  // 2 roofline, right
  linea([[-1.49, 1.84, 1.3], [-1.49, 1.84, -1.3]], BT[2]),            // 3 eave, left
  linea([[1.49, 1.84, 1.3], [1.49, 1.84, -1.3]], BT[3]),              // 4 eave, right
  linea([[-1.34, 0.1, 1.25], [-1.34, 1.76, 1.25]], BT[4]),            // 5 corner, left
  linea([[1.34, 0.1, 1.25], [1.34, 1.76, 1.25]], BT[5]),              // 6 corner, right
  linea([[-0.38, 0.05, 1.26], [-0.38, 1.14, 1.26], [0.38, 1.14, 1.26], [0.38, 0.05, 1.26]], BT[6]),   // 7 door
  linea([[-1.1, 0.92, 1.26], [-1.1, 1.5, 1.26], [-0.46, 1.5, 1.26], [-0.46, 0.92, 1.26], [-1.1, 0.92, 1.26]], BT[7]),   // 8 window, left
  linea([[0.46, 0.92, 1.26], [0.46, 1.5, 1.26], [1.1, 1.5, 1.26], [1.1, 0.92, 1.26], [0.46, 0.92, 1.26]], BT[8]),       // 9 window, right
  arbusto(-0.95, 1.7, 0.3, BT[9]), arbusto(0.95, 1.7, 1.2, BT[10]), arbusto(-2.0, 1.05, 2.1, BT[11]),                 // 10–12 bushes
  conoEsp(2.3, 1.85, 0.25, 1.2, 0.74, 0.42, 1.5, BT[12], 0), conoEsp(2.3, 1.85, 1.2, 2.1, 0.42, 0.06, 1.4, BT[13], 2.2), // 13–14 yard tree
  linea([[-0.62, 0.07, 1.8], [-0.62, 0.07, 4.3]], BT[14])                                                             // 15 path
];
// where each string's number tag goes (its middle bulb, a little forward and up)
const CENTRO_T = TIRAS.map(p => { const m = p[Math.floor(p.length / 2)]; return [m[0], m[1] + 0.22, m[2] + 0.12]; });
// the old C9 string: a sagging line across the porch, 25 big bulbs
const C9 = Array.from({ length: 25 }, (_, j) => { const u = j / 24, x = -1.3 + 2.6 * u; return [x, 1.78 - 0.34 * Math.sin(PI * u), 1.5]; });
const C9COL = ['#ff4d4d', '#34d399', '#60a5fa', '#fbbf24', '#fb923c'], C9NUC = ['#ff8f8f', '#9af5c9', '#a5cdfd', '#fde68a', '#fdba74'];

const X3 = (() => {
  const W = W3, T = W.T, S = W.S, objs = [], sueltos = [];
  // night: the world's lights much dimmer (only this video uses this page)
  S.children.filter(o => o.isHemisphereLight).forEach(l => { l.intensity = 0.42; });
  S.children.filter(o => o.isDirectionalLight).forEach(l => { l.intensity *= 0.32; });
  const grupo = () => { const g = new T.Group(); g.visible = false; S.add(g); objs.push(g); return g; };
  const mat = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6, metalness: 0.05 }, o || {}));
  const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding; tx.anisotropy = 4; return { c, x: c.getContext('2d'), tx }; };
  const haloTx = (() => { const l = lienzo(256, 256), g = l.x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.18, 'rgba(255,255,255,.55)'); g.addColorStop(0.45, 'rgba(255,255,255,.14)'); g.addColorStop(1, 'rgba(255,255,255,0)'); l.x.fillStyle = g; l.x.fillRect(0, 0, 256, 256); l.tx.needsUpdate = true; return l.tx; })();
  const malla = (geo, m, x, y, z, padre) => { const o = new T.Mesh(geo, m); o.position.set(x || 0, y || 0, z || 0); o.castShadow = true; o.receiveShadow = true; padre.add(o); return o; };

  // ——— the house: front gable, siding, roof, door with a wreath, two lit windows, chimney, step and path ———
  const casaG = grupo();
  const mPared = mat(0x46587a, { roughness: 0.85 }), mTejado = mat(0x1b2232, { roughness: 0.75 }), mBlanco = mat(0xe2e8f0, { roughness: 0.6 });
  malla(new T.BoxGeometry(2.6, 1.9, 2.4), mPared, 0, 0.95, 0, casaG);
  const tri = new T.Shape(); tri.moveTo(-1.3, 0); tri.lineTo(1.3, 0); tri.lineTo(0, 1.02); tri.lineTo(-1.3, 0);
  const gab = new T.ExtrudeGeometry(tri, { depth: 2.4, bevelEnabled: false }); gab.translate(0, 1.9, -1.2); malla(gab, mPared, 0, 0, 0, casaG);
  const LP = Math.hypot(1.5, 1.17), AP = Math.atan2(1.17, 1.5), panel = new T.BoxGeometry(LP + 0.06, 0.09, 2.75);
  malla(panel, mTejado, -0.75, 1.86 + 0.585 + 0.05, 0, casaG).rotation.z = AP;
  malla(panel, mTejado, 0.75, 1.86 + 0.585 + 0.05, 0, casaG).rotation.z = -AP;
  malla(new T.BoxGeometry(0.34, 0.9, 0.34), mat(0x4b5563, { roughness: 0.8 }), 0.72, 2.75, -0.5, casaG);
  malla(new T.BoxGeometry(0.56, 1.06, 0.06), mat(0x7f1d1d, { roughness: 0.6 }), 0, 0.53, 1.21, casaG);
  const corona = malla(new T.TorusGeometry(0.13, 0.04, 8, 20), mat(0x166534, { roughness: 0.8 }), 0, 0.8, 1.26, casaG);
  malla(new T.SphereGeometry(0.03, 8, 6), mat(0xdc2626, { emissive: 0xdc2626, emissiveIntensity: 0.4 }), 0, 0.67, 1.29, casaG);
  const mVent = new T.MeshStandardMaterial({ color: 0xffc35c, emissive: 0xffa53d, emissiveIntensity: 0.55, roughness: 0.4 });
  [-0.78, 0.78].forEach(x => { malla(new T.BoxGeometry(0.58, 0.5, 0.04), mVent, x, 1.21, 1.21, casaG);
    malla(new T.BoxGeometry(0.66, 0.06, 0.07), mBlanco, x, 0.94, 1.22, casaG); malla(new T.BoxGeometry(0.04, 0.5, 0.06), mBlanco, x, 1.21, 1.23, casaG); });
  malla(new T.BoxGeometry(1.0, 0.12, 0.42), mat(0x64748b, { roughness: 0.9 }), 0, 0.06, 1.42, casaG);
  malla(new T.BoxGeometry(0.85, 0.02, 2.7), mat(0x475569, { roughness: 0.95 }), 0, 0.012, 2.95, casaG);
  const mArb = mat(0x14532d, { roughness: 0.9 });
  [[-0.95, 1.7], [0.95, 1.7], [-2.0, 1.05]].forEach(([x, z]) => { const b = malla(new T.SphereGeometry(0.44, 18, 12), mArb, x, 0.05, z, casaG); b.scale.y = 0.78; });
  const mPino = mat(0x1f5130, { roughness: 0.88 });
  [[0.74, 0.9, 0.7], [0.58, 0.8, 1.22], [0.4, 0.7, 1.68]].forEach(([r, h, y]) => malla(new T.ConeGeometry(r, h, 10), mPino, 2.3, y, 1.85, casaG));
  malla(new T.CylinderGeometry(0.08, 0.1, 0.3, 8), mat(0x5b3a22), 2.3, 0.15, 1.85, casaG);
  const luzCasa = new T.PointLight(0xffb066, 0, 7.5, 1.6); luzCasa.position.set(0, 2.0, 2.6); S.add(luzCasa);
  const CAL = new T.Color(0xffb066), FRIO = new T.Color(0xb9f6ec);
  // casa({ x, z, ry, luz: 0..1, frio: 0..1 }): luz lights the walls (the strings' glow), frio shifts it from warm to cool
  function casa(o) { casaG.visible = true; casaG.position.set(o.x || 0, 0, o.z || 0); casaG.rotation.y = o.ry || 0;
    luzCasa.intensity = 3.2 * (o.luz == null ? 1 : o.luz); luzCasa.color.copy(CAL).lerp(FRIO, o.frio || 0); luzCasa.position.set((o.x || 0), 2.0, (o.z || 0) + 2.6); }

  // ——— bulbs: instanced spheres (unlit) + additive glows facing the camera; filled per frame, written in cerrar() ———
  const NB = 820, tmp = new T.Object3D(), col = new T.Color();
  const bulboM = new T.InstancedMesh(new T.SphereGeometry(1, 8, 6), new T.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), NB);
  const brilloM = new T.InstancedMesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: haloTx, color: 0xffffff, transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false }), NB);
  [bulboM, brilloM].forEach(m => { m.frustumCulled = false; for (let i = 0; i < NB; i++) m.setColorAt(i, col.set('#ffffff')); S.add(m); sueltos.push(m); m.visible = false; });
  brilloM.renderOrder = 5;
  const pend = [];
  // bulbo(x, y, z, { c: core colour, g: glow colour, r: radius, tam: glow size, op: 0..1 })
  function bulbo(x, y, z, o) { if (pend.length < NB) pend.push([x, y, z, o]); }
  function cerrar() {
    const q = W.cam.quaternion; let i = 0;
    for (const [x, y, z, o] of pend) {
      const op = o.op == null ? 1 : o.op; if (op <= 0.01) continue;
      tmp.position.set(x, y, z); tmp.quaternion.identity(); tmp.scale.setScalar(Math.max(0.0005, (o.r || 0.03) * (0.4 + 0.6 * op))); tmp.updateMatrix(); bulboM.setMatrixAt(i, tmp.matrix);
      bulboM.setColorAt(i, col.set(o.c || '#ffffff'));
      tmp.quaternion.copy(q); tmp.scale.setScalar(Math.max(0.0005, (o.tam || 0.3) * op)); tmp.updateMatrix(); brilloM.setMatrixAt(i, tmp.matrix);
      brilloM.setColorAt(i, col.set(o.g || o.c || '#ffffff').multiplyScalar(op * (o.bri == null ? 1 : o.bri)));
      i++;
    }
    pend.length = 0;
    [bulboM, brilloM].forEach(m => { m.count = i; m.visible = i > 0; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; });
  }
  // the looks: old incandescent (warm, big soft glow) and LED (crisp, cool, small glow)
  const VIEJA = { c: '#ffe7b8', g: '#ff9f43', r: 0.034, tam: 0.42, bri: 0.9 };
  const NUEVA = { c: '#f2fffd', g: '#2dd4bf', r: 0.026, tam: 0.2, bri: 0.85 };
  function tira(i, s, look, extra) { const p = TIRAS[i], n = p.length;
    p.forEach((v, j) => { const tj = (extra && extra.t0 != null ? extra.t0 : -9) + (j / Math.max(1, n - 1)) * ONDA; const on = extra && extra.t0 != null ? tramo(s, tj, tj + 0.05) : 1; if (on <= 0) return;
      const tw = 0.85 + 0.15 * Math.sin(s * 7 + i * 1.7 + j * 2.3);
      bulbo(v[0], v[1], v[2], { c: look.c, g: look.g, r: look.r * (extra && extra.esc || 1), tam: look.tam * (extra && extra.esc || 1) * (look === VIEJA ? tw : 1), op: on * (extra && extra.op != null ? extra.op : 1), bri: look.bri }); }); }

  // ——— boxes (lit), glowing strips (unlit) and halos: pools reused every frame ———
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
  const halos = Array.from({ length: 5 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: haloTx, color: 0xffffff, blending: T.AdditiveBlending, depthWrite: false, transparent: true })); s.visible = false; S.add(s); sueltos.push(s); return s; });
  let nh = 0;
  function halo(o) { if (nh >= halos.length) return; const s = halos[nh++]; s.visible = (o.op || 0) > 0.01; s.position.set(o.x, o.y, o.z); s.scale.setScalar(o.esc || 1); s.material.opacity = o.op || 0; s.material.color.set(o.color || '#ffffff'); }

  // ——— the plug, its watt tag and a plug-in timer on an outside wall (scene 5) ———
  const enchG = grupo();
  malla(new T.BoxGeometry(2.4, 2.2, 0.1), mat(0x3b4a68, { roughness: 0.9 }), 0, 1.1, -0.05, enchG);                 // siding
  for (let i = 0; i < 9; i++) malla(new T.BoxGeometry(2.4, 0.02, 0.02), mat(0x31405c), 0, 0.12 + i * 0.24, 0.01, enchG);
  malla(new T.BoxGeometry(0.34, 0.5, 0.05), mat(0xd6d3d1, { roughness: 0.5 }), 0.35, 1.05, 0.03, enchG);           // outlet cover
  const relojG = new T.Group(); relojG.position.set(0.35, 1.05, 0.1); enchG.add(relojG);                            // the timer
  malla(new T.BoxGeometry(0.3, 0.42, 0.16), mat(0xf1f5f9, { roughness: 0.45 }), 0, 0, 0, relojG);
  const dial = lienzo(256, 256); (() => { const x = dial.x; x.fillStyle = '#f8fafc'; x.beginPath(); x.arc(128, 128, 124, 0, 2 * PI); x.fill();
    for (let h = 0; h < 24; h++) { const a = h / 24 * 2 * PI, on = h >= 17 && h < 23; x.save(); x.translate(128, 128); x.rotate(a); x.fillStyle = on ? '#14b8a6' : '#94a3b8'; x.fillRect(-7, -118, 14, on ? 34 : 22); x.restore(); }
    x.fillStyle = '#0f172a'; x.font = '900 46px Inter, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('6 H', 128, 132); dial.tx.needsUpdate = true; })();
  const dialM = malla(new T.CylinderGeometry(0.115, 0.115, 0.03, 40), [mat(0xe2e8f0), new T.MeshBasicMaterial({ map: dial.tx, toneMapped: false }), mat(0xe2e8f0)], 0, 0.07, 0.09, relojG);
  dialM.rotation.x = PI / 2;
  malla(new T.BoxGeometry(0.14, 0.1, 0.02), mat(0x334155), 0, -0.12, 0.085, relojG);                                // its socket
  const clavijaG = new T.Group(); enchG.add(clavijaG);                                                                // the plug + cord + tag
  const mCable = mat(0x166534, { roughness: 0.5 });
  malla(new T.BoxGeometry(0.13, 0.09, 0.18), mCable, 0, 0, 0, clavijaG);
  [-0.03, 0.03].forEach(x => malla(new T.BoxGeometry(0.012, 0.035, 0.07), mat(0xd4d4d8, { metalness: 0.8, roughness: 0.3 }), x, 0, -0.12, clavijaG));
  const cab1 = malla(new T.CylinderGeometry(0.013, 0.013, 0.14, 8), mCable, 0, 0, 0.16, clavijaG); cab1.rotation.x = PI / 2;   // out of the back
  malla(new T.CylinderGeometry(0.013, 0.013, 1.3, 8), mCable, 0, -0.65, 0.23, clavijaG);                                         // then down
  const etq = lienzo(512, 300); (() => { const x = etq.x; x.fillStyle = '#ffffff'; x.fillRect(0, 0, 512, 300); x.strokeStyle = '#cbd5e1'; x.lineWidth = 8; x.strokeRect(4, 4, 504, 292);
    x.fillStyle = '#334155'; x.font = '800 40px DejaVu Sans Mono, monospace'; x.textAlign = 'center'; x.fillText('120V  60Hz  1.46A', 256, 74);
    x.fillStyle = '#dc2626'; x.font = '900 128px Inter, sans-serif'; x.fillText('175W', 256, 212);
    x.fillStyle = '#64748b'; x.font = '700 30px DejaVu Sans Mono, monospace'; x.fillText('25 LIGHTS · EXAMPLE TAG', 256, 270); etq.tx.needsUpdate = true; })();
  malla(new T.PlaneGeometry(0.42, 0.25), new T.MeshBasicMaterial({ map: etq.tx, side: T.DoubleSide, toneMapped: false }), 0.0, -0.3, 0.245, clavijaG);
  const luzE = new T.PointLight(0xffffff, 0, 3, 1.6); S.add(luzE);
  // enchufe({ x, z, enchufa: 0..1 (the plug travels into the timer's socket), giro: dial angle })
  function enchufe(o) { enchG.visible = true; enchG.position.set(o.x || 0, 0, o.z || 0);
    const u = sale(o.enchufa || 0); clavijaG.position.set(0.35 - 0.3 * (1 - u), 0.93 + 0.07 * (1 - u), 0.27 + 0.48 * (1 - u));
    dialM.rotation.y = PI / 2 + (o.giro || 0);
    luzE.position.set((o.x || 0) + 0.2, 1.3, (o.z || 0) + 1.2); luzE.intensity = 1.4; }

  // ——— two giant mini bulbs, side by side: incandescent (warm glass, glowing filament) and LED (faceted cool lens) ———
  const bombG = grupo(), bV = new T.Group(), bL = new T.Group(); bombG.add(bV); bombG.add(bL); bV.position.x = -0.28; bL.position.x = 0.28;
  const mZocalo = mat(0x166534, { roughness: 0.5 });
  [bV, bL].forEach(g => { malla(new T.CylinderGeometry(0.075, 0.07, 0.15, 20), mZocalo, 0, 0.0, 0, g); malla(new T.CylinderGeometry(0.012, 0.012, 0.3, 6), mZocalo, 0, -0.22, 0, g); });
  malla(new T.CapsuleGeometry(0.085, 0.2, 10, 20), new T.MeshStandardMaterial({ color: 0xffe2b0, emissive: 0xffa54d, emissiveIntensity: 1.1, roughness: 0.15, transparent: true, opacity: 0.92 }), 0, 0.22, 0, bV);
  malla(new T.CylinderGeometry(0.006, 0.006, 0.12, 6), new T.MeshBasicMaterial({ color: 0xfff4d6, toneMapped: false }), 0, 0.2, 0, bV).rotation.z = PI / 2;
  malla(new T.ConeGeometry(0.085, 0.26, 8), new T.MeshStandardMaterial({ color: 0xccfbf1, emissive: 0x14b8a6, emissiveIntensity: 0.9, roughness: 0.2, flatShading: true }), 0, 0.2, 0, bL);
  // bombillas({ x, y, z, esc, giro }): the pair, turning; each with its own glow (warm and big / cool and small)
  function bombillas(o) { bombG.visible = true; bombG.position.set(o.x || 0, o.y || 0, o.z || 0); bombG.scale.setScalar(o.esc || 1); bV.rotation.y = o.giro || 0; bL.rotation.y = -(o.giro || 0);
    const e = o.esc || 1; bulbo((o.x || 0) - 0.28 * e, (o.y || 0) + 0.22 * e, o.z || 0, { c: '#fff4d6', g: '#ff9f43', r: 0.001, tam: 1.1 * e, op: 1, bri: 0.85 });
    bulbo((o.x || 0) + 0.28 * e, (o.y || 0) + 0.22 * e, o.z || 0, { c: '#f2fffd', g: '#2dd4bf', r: 0.001, tam: 0.55 * e, op: 1, bri: 0.8 }); }

  function apagar() { objs.forEach(g => { g.visible = false; }); sueltos.forEach(m => { m.visible = false; }); nc = 0; nb = 0; nh = 0; pend.length = 0; luzCasa.intensity = 0; luzE.intensity = 0; }
  return { casa, bulbo, tira, cerrar, VIEJA, NUEVA, bloque, brillo, halo, enchufe, bombillas, apagar };
})();
W3.X = X3;
`;

const nota = (txt, cls) => `<div class="nota${cls ? ' ' + cls : ''}">${txt}</div>`;
const rt = (cls, html, top) => `<div class="rt ${cls}" data-t="translateX(-50%)"${top ? ` style="top:${top}px"` : ''}>${html}</div>`;
const ESCENAS = [
  // 0 · Hook: the house lights up string by string (old bulbs, warm) and the bill counter races to $27.47; at the {pop} the same
  //     strings turn LED and the counter rolls down to $3.27; «same fifteen strings»: number tags 1–15; «just different bulbs».
  { html: () => `<div class="cont" data-t="translateX(-50%)"><small><i class="et">OLD BULBS</i> · 6 H × 40 NIGHTS</small><b class="c">$12.06</b></div>
      ${rt('roja g', '<span class="r">$27</span> OR <span class="t">$3</span>?')}${rt('turq', 'SAME HOUSE, <span class="t">LED</span> BULBS')}
      ${rt('turq', '<span class="t">15</span> STRINGS OF MINI LIGHTS')}${rt('turq', 'JUST DIFFERENT <span class="t">BULBS</span>')}
      ${nota('EXAMPLE house · 15 strings × 100 mini lights · 6 h × 40 nights<br>U.S. avg 18.17¢/kWh (EIA, Sept 2026) · watts: U.S. Dept. of Energy')}`,
    anim: function (s, e, el) {
      const M = e.seg[0].marcas, flip = flipDe(e), m1 = M[1] != null ? M[1] : 3.6, m2 = M[2] != null ? M[2] : 4.7;
      const c = el.querySelector('.cont'), v = contador(s, flip), led = s >= flip + 0.2;
      c.querySelector('.c').textContent = '$' + v.toFixed(2); c.classList.toggle('led', led); c.querySelector('.et').textContent = led ? 'LED BULBS' : 'OLD BULBS';
      const g1 = s < 0.75 ? Math.max(0, Math.exp(-(s - 0.57) * 7) * (s > 0.57 ? 1 : 0)) : 0, g2 = s > flip + 0.4 ? Math.exp(-(s - flip - 0.4) * 6) : 0, gg = Math.max(g1, g2);
      c.style.transform = 'translateX(-50%) scale(' + (1 + 0.12 * gg) + ')'; c.style.transformOrigin = '50% 0';
      c.style.boxShadow = '0 0 ' + Math.round(70 * gg) + 'px ' + (led ? 'rgba(94,234,212,' : 'rgba(248,113,113,') + (0.9 * gg).toFixed(2) + ')';
      const r = el.querySelectorAll('.rt');
      ver(r[0], s, -1, flip + 0.45); ver(r[1], s, flip + 0.5, m1 - 0.05); ver(r[2], s, m1 + 0.05, m2 - 0.05); ver(r[3], s, m2 + 0.05);
      el.querySelector('.nota').style.opacity = 1;
    } },
  // 1 · The answer: an old string hangs in front of a red power column that shoots up to 42 W; on {tic} the LED string's column: 5 W.
  { html: () => `<div class="chip izq roja"><small>OLD STRING · 100 MINIS</small><b>42 W</b></div><div class="chip der turq"><small>LED STRING · 100 MINIS</small><b>5 W</b></div>
      ${rt('turq p', 'LED: ABOUT <span class="t">88% LESS</span> POWER')}
      ${nota('U.S. Department of Energy, LED niche-applications report<br>(2008), Table 2-10: average wattage per light string')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 2.6, ch = el.querySelectorAll('.chip');
      ver(ch[0], s, 0.35); ver(ch[1], s, m0 + 0.1); ver(el.querySelector('.rt'), s, m0 + 0.9); ver(el.querySelector('.nota'), s, 0.4); } },
  // 2 · The math: a calendar of 40 nights lights up night by night; the U.S. price; on {ding} the per-string bill: $1.83 vs 22¢.
  { html: () => `<div class="chip izq amb"><small>6 H × NIGHTS</small><b class="c">0</b></div><div class="chip der"><small>U.S. AVG · EIA</small><b>18.17¢<span style="font-size:34px">/kWh</span></b></div>
      ${rt('roja', '<span class="r">$1.83</span> vs <span class="t">22¢</span><small>PER STRING · ALL SEASON</small>')}
      ${nota('EIA Electric Power Monthly, residential, Sept 2026<br>(latest month published, Nov 24, 2026) · your rate varies')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 2.3, m1 = M[1] != null ? M[1] : 4.4, ch = el.querySelectorAll('.chip');
      const n = Math.min(40, Math.max(1, Math.floor((s + 0.6) / ((m0 - 0.1 + 0.6) / 39)) + 1));
      ch[0].querySelector('.c').textContent = n + (n === 1 ? ' NIGHT' : ' NIGHTS');
      ver(ch[0], s, 0.1); ver(ch[1], s, m0 + 0.05); ver(el.querySelector('.rt'), s, m1 + 0.05); ver(el.querySelector('.nota'), s, m0 + 0.2); } },
  // 3 · The question: the LED house; the turquoise mannequin walks up the path and looks up.
  { html: () => `${rt('amb p', 'WHICH LIGHTS COST <span class="a">THE MOST</span>?')}`,
    anim: function (s, e, el) { ver(el.querySelector('.rt'), s, 0.25); } },
  // 4 · The fact: an old C9 string sags across the porch (big warm bulbs): 175 W; 35 small LED strings light up on the lawn;
  //     on {caja} two columns: one old string $7.63 vs all 15 LED strings $3.27.
  { html: () => `<div class="chip izq roja"><small>1 OLD C9 STRING · 25 BULBS</small><b>175 W</b></div><div class="chip der turq"><small>LED STRINGS · 5 W EACH</small><b class="c">×0</b></div>
      ${rt('amb p', '1 OLD STRING = <span class="t">35</span> LED STRINGS')}${rt('roja p', '<span class="r">$7.63</span> &gt; ALL 15 LED <span class="t">$3.27</span>')}
      ${nota('U.S. Dept. of Energy (2008): incandescent C-9 string 175 W,<br>LED mini string 5 W · 6 h × 40 nights at 18.17¢/kWh')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.2, m1 = M[1] != null ? M[1] : 2.9, m2 = M[2] != null ? M[2] : 4.6, r = el.querySelectorAll('.rt'), ch = el.querySelectorAll('.chip');
      const n = Math.min(35, Math.max(0, Math.floor((s - m1 - 0.05) / 0.03) + 1));
      ch[1].querySelector('.c').textContent = '×' + (s < m1 ? 0 : n);
      ver(ch[0], s, m0 + 0.05); ver(ch[1], s, m1 + 0.05); ver(r[0], s, m1 + 1.0, m2 - 0.05); ver(r[1], s, m2 + 0.45); ver(el.querySelector('.nota'), s, m0 + 0.3); } },
  // 5 · Action + close: the plug's watt tag (175 W); the plug goes into a timer set to 6 h; on {pop} «$7.63». Hard cut.
  { html: () => `${rt('turq p', 'CHECK THE TAG · USE A <span class="t">TIMER</span>', 540)}${rt('roja p', '1 OLD C9 STRING · <span class="r">ALL SEASON</span>', 1290)}${rt('roja g big', '<span class="r">$7.63</span><small>1 OLD STRING · ALL SEASON</small>', 1290)}
      ${nota('EXAMPLE tag · 6 h × 40 nights at the U.S. average 18.17¢/kWh', 'baja')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, m0 = M[0] != null ? M[0] : 1.7, m1 = M[1] != null ? M[1] : 3.0, m2 = M[2] != null ? M[2] : 4.6, r = el.querySelectorAll('.rt');
      ver(r[0], s, m0 + 0.2, m1 - 0.05); ver(r[1], s, m1 + 0.1, m2 - 0.02); ver(r[2], s, m2 + 0.02); ver(el.querySelector('.nota'), s, 0.4); } }
];

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar();
  const D = e.fin - e.ini, M = e.seg.flatMap(g => g.marcas);
  const mk = (j, def) => (M[j] != null ? M[j] : def);
  const q = (a, d) => sale(tramo(s, a, a + (d || 0.45)));
  const bote = (a, d) => rebote(tramo(s, a, a + (d || 0.35)));
  const ROJ = '#f87171', TQ = '#5eead4', AMB = '#f5b94a', BLANCO = '#e2e8f0';
  const etq = (key, txt, x, y, z, t0, css, alto) => { const b = Math.min(1, bote(t0, 0.3)); if (s >= t0) W.rotulo(key, txt, x, y + 0.25 * (1 - b), z, Math.min(1, 1.5 * b), css, alto * (1 + 0.5 * (1 - b))); };
  const directo = () => ({ x: -60, z: -60, esc: 0 });
  let C;

  if (k === 0) {
    // ——— the hook ———
    const flip = flipDe(e), m1 = mk(1, 3.6), m2 = mk(2, 4.7), led = s >= flip, fl = tramo(s, flip, flip + 0.3);
    const lit = ON.reduce((a, _, i) => a + encendida(i, s), 0) / ON.length;
    X.casa({ luz: led ? 0.3 + 0.35 * (1 - fl) : 0.25 + 0.75 * lit, frio: led ? sale(fl) : 0 });
    for (let i = 0; i < 15; i++) {
      if (!led) X.tira(i, s, X.VIEJA, { t0: ON[i] });
      else X.tira(i, s, X.NUEVA, { esc: 1 + 0.6 * Math.sin(PI * fl) * (1 - fl) });
    }
    if (s > flip && s < flip + 0.5) X.halo({ x: 0.2, y: 1.7, z: 1.6, esc: 9, op: 0.8 * Math.sin(PI * tramo(s, flip, flip + 0.5)), color: '#e6fffb' });
    // «same fifteen strings»: a number on every string
    for (let i = 0; i < 15; i++) { const t0 = m1 + 0.06 * i, p = CENTRO_T[i]; if (s >= t0 && s < m2 + 0.2) W.rotulo('n' + i, String(i + 1), p[0], p[1] + 0.12 * (1 - Math.min(1, bote(t0, 0.25))), p[2], Math.min(1, 1.6 * bote(t0, 0.25)) * (1 - tramo(s, m2, m2 + 0.2)), TQ, 0.22); }
    // «just different bulbs»: a giant old bulb (warm) next to a giant LED bulb (cool), in front of the house
    if (s >= m2 - 0.05) { const b = Math.min(1, bote(m2, 0.3));
      X.bombillas({ x: 0, y: 2.0, z: 3.2, esc: 0.6 + 0.4 * b, giro: 0.8 * s });
      etq('bv', 'OLD', -0.28, 1.84, 3.3, m2 + 0.1, ROJ, 0.15); etq('bl', 'LED', 0.28, 1.84, 3.3, m2 + 0.2, TQ, 0.15); }
    const golpe = Math.max(s < 0.75 ? Math.exp(-Math.abs(s - 0.57) * 9) : 0, s > flip ? Math.exp(-(s - flip) * 7) : 0);
    C = plano(s, [
      [0, (u) => orb(0.25, 0.4, 9.4 - 0.55 * u, 1.1 + 0.25 * u, -0.62, 0.5, 1.92, u)],                      // it lights up: orbit to the right, pushing in
      [flip, (u) => orb(0.25, 0.4, 7.7 - 0.3 * u, 0.95 + 0.3 * u, -0.38, -0.25, 1.92, u)],                    // the switch to LED: cut to a low view from the left
      [m1 - 0.05, (u) => dol([-2.6, 4.9, 7.0, 0.15, 1.75, 0.8], [-2.0, 5.3, 6.6, 0.15, 1.75, 0.8], 1.4, u)],   // high from the left: the 15 numbers
      [m2 - 0.05, (u) => orb(0, 3.2, 2.7 - 0.25 * u, 2.3, 0.4, -0.5, 2.15, u)]                                 // two giant bulbs: old vs LED
    ]);
    const sh = 0.045 * golpe; C = [C[0] + sh * Math.sin(s * 83), C[1] + sh * Math.cos(s * 71), C[2], C[3], C[4], C[5]];
  } else if (k === 1) {
    // ——— 42 W vs 5 W: two strings hang in front of their power columns (1 m = 20 W) ———
    const m0 = mk(0, 2.6);
    const xs = [-0.62, 0.62], alto = [42 / 25, 5 / 25], cuando = [0.3, m0 + 0.05], cols = ['#ef4444', '#14b8a6'];
    xs.forEach((x, i) => {
      const h = alto[i] * sale(tramo(s, cuando[i], cuando[i] + 0.55));
      if (h > 0.002) { X.brillo({ x, y: h / 2, z: -0.45, w: 0.5, h, d: 0.06, color: cols[i], op: 0.42 }); X.brillo({ x, y: h, z: -0.44, w: 0.54, h: 0.035, d: 0.08, color: i ? '#99f6e4' : '#fecaca' }); }
      // the hanging string: 20 bulbs in a gentle zigzag from y = 1.9 down to 0.3; the LED one switches on at the {tic}
      for (let j = 0; j < 20; j++) { const u = j / 19, y = 1.9 - 1.6 * u, xx = x + 0.12 * Math.sin(u * 5 * PI) + 0.02 * Math.sin(s * 2 + j), onL = tramo(s, m0 - 0.02 + 0.006 * j, m0 + 0.06 + 0.006 * j);
        if (i && onL <= 0) continue;
        X.bulbo(xx, y, 0.15, i ? Object.assign({}, X.NUEVA, { op: onL }) : Object.assign({}, X.VIEJA, { tam: X.VIEJA.tam * (0.9 + 0.1 * Math.sin(s * 9 + j)) })); }
    });
    X.bloque({ x: 0, y: 1.96, z: 0.15, w: 1.9, h: 0.04, d: 0.04, color: '#475569', brillo: 0.05 });   // the rod they hang from
    if (s > m0 && s < m0 + 0.5) X.halo({ x: 0.62, y: 1.1, z: 0.2, esc: 4.5, op: 0.7 * Math.sin(PI * tramo(s, m0, m0 + 0.5)), color: '#5eead4' });
    C = plano(s, [
      [0, (u) => orb(-0.5, -0.1, 4.2 - 0.25 * u, 0.75 + 0.12 * u, -0.55, 0.36, 1.1, u)],                      // the old string and its column: arc
      [m0 - 0.05, (u) => orb(0.0, -0.1, 5.5 - 0.2 * u, 1.3 - 0.15 * u, -0.55, 0.34, 1.0, u)]                  // the LED one, then both: from the other side
    ]);
  } else if (k === 2) {
    // ——— 40 nights: a calendar grid (8 × 5) lights up night by night; then two strings with their season bill ———
    const m0 = mk(0, 2.3), m1 = mk(1, 4.4), paso = (m0 - 0.1 + 0.6) / 39;
    for (let i = 0; i < 40; i++) { const c = i % 8, f = Math.floor(i / 8), x = -1.575 + c * 0.45, z = -0.9 + f * 0.45, t0 = -0.6 + i * paso, on = tramo(s, t0, t0 + 0.12);
      X.bloque({ x, y: 0.07 + 0.05 * Math.sin(PI * on), z, w: 0.38, h: 0.14, d: 0.38, color: on > 0.5 ? '#b45309' : '#1e293b', brillo: 0.05 + 0.3 * on });
      if (on > 0.5) X.bulbo(x, 0.2, z, { c: '#fff3d6', g: '#f59e0b', r: 0.035, tam: 0.42, op: on, bri: 0.75 }); }
    // on {ding}: an old string and an LED string above the calendar, with the season's bill
    const sq = q(m1, 0.35);
    if (sq > 0.01) [[-0.6, X.VIEJA, '$1.83', ROJ], [0.6, X.NUEVA, '22¢', TQ]].forEach(([x, look, txt, css], i) => {
      for (let j = 0; j < 12; j++) { const u = j / 11; X.bulbo(x - 0.42 + 0.84 * u, 1.35 - 0.16 * Math.sin(PI * u), 0.3, Object.assign({}, look, { op: sq })); }
      etq('bill' + i, txt, x, 1.72, 0.3, m1 + 0.05 + 0.15 * i, css, 0.34); });
    C = plano(s, [
      [0, (u) => orb(0, -0.1, 5.6 - 0.3 * u, 5.2 - 0.35 * u, 0.55, -0.32, 0.1, u)],                         // high over the calendar: arc
      [m0 - 0.05, (u) => orb(0, -0.1, 4.3 - 0.2 * u, 1.05 + 0.25 * u, -0.95, 0.3, 0.05, u)],                // the price comes in: low along the grid
      [m1 - 0.1, (u) => orb(0, 0.2, 5.3 - 0.25 * u, 0.9 + 0.1 * u, 0.38, -0.3, 1.33, u)]                     // the two strings and their bills: arc
    ]);
  } else if (k === 3) {
    // ——— the question: the LED house; the mannequin walks up the path and looks up at the roof ———
    X.casa({ luz: 0.5, frio: 1 });
    for (let i = 0; i < 15; i++) X.tira(i, s, X.NUEVA);
    const u = tramo(s, 0, D * 0.75), hx = lerp(-0.2, 0.05, sale(u)), hz = lerp(5.6, 3.3, sale(u));
    W.heroe({ x: hx, z: hz, gira: PI, amp: u < 1 ? 1 : 0, fase: s * 8.5, luz: 0.75 });
    W.rotulo('qq', '?', 0, 3.4, 1.2, q(0.35, 0.3), AMB, 0.45);
    C = plano(s, [
      [0, (u2) => orb(0, 1.9, 7.4 - 0.6 * u2, 1.1 + 0.15 * u2, 0.3, -0.3, 2.0, u2)]
    ]);
  } else if (k === 4) {
    // ——— the fact: an old C9 string across the porch; 175 W; 35 LED strings on the lawn; then the two bills ———
    const m0 = mk(0, 1.2), m1 = mk(1, 2.9), m2 = mk(2, 4.6), c9q = q(0.08, 0.5);
    X.casa({ luz: 0.3 + 0.3 * c9q * (1 - 0.4 * q(m2, 0.5)), frio: 0.85 - 0.75 * c9q });
    for (let i = 0; i < 15; i++) X.tira(i, s, X.NUEVA, { op: 1 - 0.35 * q(m1, 0.4) });
    C9.forEach((p, j) => { const t0 = 0.05 + j * 0.022, on = tramo(s, t0, t0 + 0.08); if (on <= 0) return; const cc = C9COL[j % C9COL.length];
      X.bulbo(p[0], p[1] - 0.06, p[2], { c: C9NUC[j % C9NUC.length], g: cc, r: 0.062 * (0.8 + 0.2 * on), tam: 0.42 * (0.92 + 0.08 * Math.sin(s * 8 + j)), op: on, bri: 0.85 }); });
    // 35 LED strings in a 7 × 5 grid on the lawn, one after another
    const gq = 1 - q(m2 - 0.1, 0.35);
    if (s > m1 && gq > 0.01) for (let i = 0; i < GRID.col * GRID.fil; i++) { const c = i % GRID.col, f = Math.floor(i / GRID.col), t0 = m1 + 0.05 + i * 0.03, on = tramo(s, t0, t0 + 0.06); if (on <= 0) continue;
      const x0 = -1.65 + c * 0.55, z0 = 2.35 + f * 0.42;
      for (let j = 0; j < 6; j++) X.bulbo(x0 + j * 0.075, 0.08, z0 + 0.03 * Math.sin(j * 1.7), { c: '#f2fffd', g: '#2dd4bf', r: 0.022, tam: 0.16, op: on * gq, bri: 0.8 }); }
    // {caja}: two columns on the lawn (1 m = $2): one old string $7.63 vs all 15 LED strings $3.27
    if (s > m2) { const EU = 4, hR = (DAT.c9 / EU) * sale(tramo(s, m2, m2 + 0.5)), hT = (DAT.l15 / EU) * sale(tramo(s, m2 + 0.15, m2 + 0.6));
      X.bloque({ x: -0.55, y: hR / 2, z: 2.7, w: 0.55, h: hR, d: 0.55, color: '#ef4444', brillo: 0.5 }); X.bloque({ x: 0.55, y: hT / 2, z: 2.7, w: 0.55, h: hT, d: 0.55, color: '#14b8a6', brillo: 0.5 });
      etq('c9b', '$7.63', -0.55, DAT.c9 / EU + 0.28, 2.7, m2 + 0.45, ROJ, 0.36); etq('l15b', '$3.27', 0.55, DAT.l15 / EU + 0.28, 2.7, m2 + 0.6, TQ, 0.36); }
    if (s > m0 && s < m0 + 0.45) X.halo({ x: 0, y: 1.6, z: 1.6, esc: 5.5, op: 0.6 * Math.sin(PI * tramo(s, m0, m0 + 0.45)), color: '#ffb066' });
    C = plano(s, [
      [0, (u) => orb(0, 1.4, 5.1 - 0.3 * u, 1.1 + 0.1 * u, 0.7, -0.34, 1.55, u)],                              // the old string across the porch: arc
      [m1 - 0.05, (u) => orb(0, 2.3, 7.6 - 0.3 * u, 4.6 + 0.2 * u, 0.4, -0.3, 0.9, u)],                          // high: the porch string and the 35 on the lawn
      [m2 - 0.05, (u) => orb(0, 2.5, 6.2 - 0.25 * u, 1.45 + 0.1 * u, 0.3, -0.24, 1.45, u)]                       // the two columns, the house behind: arc
    ]);
  } else {
    // ——— action + close: the watt tag, the plug goes into the timer (6 h), then «$7.63». Hard cut. ———
    const m0 = mk(0, 1.7), m1 = mk(1, 3.0), m2 = mk(2, 4.6);
    const enc = tramo(s, m0 + 0.1, m0 + 0.7);
    X.enchufe({ enchufa: enc, giro: 2.2 * (1 - sale(tramo(s, m0 + 0.75, m1 + 0.2))) });
    // the old string the plug feeds: big bulbs along the bottom of the wall, they glow while plugged
    C9.slice(0, 12).forEach((p, j) => X.bulbo(-1.15 + j * 0.2, 0.32 + 0.06 * Math.sin(j * 1.3), 0.35, { c: C9NUC[j % C9NUC.length], g: C9COL[j % C9COL.length], r: 0.05, tam: 0.5, op: 0.35 + 0.65 * (s < m0 ? 1 : enc), bri: 0.9 }));
    if (s > m2 && s < m2 + 0.45) X.halo({ x: 0.0, y: 0.75, z: 0.6, esc: 3.6, op: 0.6 * Math.sin(PI * tramo(s, m2, m2 + 0.45)), color: '#f87171' });
    C = plano(s, [
      [0, (u) => orb(0.05, 0.99, 1.05 - 0.12 * u, 0.79, 0.38, -0.3, 0.72, u)],                                // close on the watt tag: arc
      [m0 - 0.05, (u) => orb(0.33, 0.25, 1.65 - 0.15 * u, 1.12, 0.55, -0.3, 0.98, u)],                         // the plug goes into the timer
      [m1 - 0.05, (u) => orb(0.2, 0.3, 3.35 - 0.22 * u, 1.0 + 0.04 * u, -0.3, 0.15, 0.85, u)]                   // wider: the old string, $7.63
    ]);
  }
  W.camara(C[0], C[1], C[2], C[3], C[4], C[5]);
  X.cerrar();
  W.multitud(t, { directo });
};

const pildoras = {
  'en-christmas-lights-cost': pildora3d({
    slug: 'en-christmas-lights-cost', cuenta: 'en',
    T: { en: { titulo: '$27 to light this house all season, or $3', guion: GUION } },
    voz: VOZ_ELEVEN,
    sub: { max: 4, largo: 20, sinSuelta: true },
    fijo: () => `<div class="hud i fmt">MONEY, EXPLAINED</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>`,
    cssExtra: CSS, scriptExtra: SCRIPT,
    escenas: ESCENAS, tres: TRES,
    cola: 0.8, corte2d: 'seco',
    texto: { en: TEXTO }
  })
};

module.exports = { pildoras };
