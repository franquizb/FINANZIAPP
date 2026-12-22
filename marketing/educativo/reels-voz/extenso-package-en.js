// Extended Reel (≈36 s) for @finanziapp (English, US, dollars), in 3D (reels-voz/tres.js + _paquete3d.js). Goes out on Thursday, Dec 24, 2026, 11:00 New York.
// en-package-delivered · “The app says delivered. Your porch says nope.” Script, sources and checks: guiones/2026-12-en-package-delivered.md
// Same world as the Spanish extenso-paquete-es.js (porch, mat, package, phone); the law is a different one. Voice: VOZ_ELEVEN (Jon), default settings.
//
// SOURCES (all opened on Dec 22, 2026)
// - Fair Credit Billing Act, 15 U.S.C. § 1666: https://www.law.cornell.edu/uscode/text/15/1666 · (b)(3) «goods or services not accepted ... or not delivered to the
//   obligor or his designee in accordance with the agreement» is a billing error; (a) written notice the creditor receives «within sixty days after having transmitted»
//   the statement; written acknowledgment within 30 days; resolved within «two complete billing cycles ... (in no event later than ninety days)», correcting the
//   account or explaining «after having conducted an investigation». For goods not delivered it cannot call the charge correct «unless he determines that such goods
//   were actually delivered, mailed, or otherwise sent»: so you do not always win, and the video says «has to investigate», nothing else.
// - Regulation Z, 12 CFR 1026.13: https://www.consumerfinance.gov/rules-policy/regulations/1026/13/ · (b)(1) no later than 60 days after the first periodic statement that
//   reflects the error; (b) electronic notices count if the issuer says it takes them; (d)(1) «The consumer need not pay ... any portion of any required payment that the
//   consumer believes is related to the disputed amount»; comment 13(a)(3)-3: telling the store first is not required (the video gives it as advice).
// - FTC: «What To Do if You're Billed for Things You Never Got, or You Get Unordered Products» (Aug 2022): disputes «in writing within 60 days»; phone or online is fine, but
//   «follow up with a letter»; debit cards: «You may not be able to get a refund for non-delivery». «Using Credit Cards and Disputing Charges» (May 2022).
// - The $60 order, the statement and the letter are made-up examples.
const { pildora3d } = require('./tres');
const { SCRIPT } = require('./_paquete3d');
const { VOZ_ELEVEN } = require('./_comun');
const { cuadra } = require('../reels/_comun');
const { limpiar } = require('../voz.cjs');
const ES = require('./extenso-paquete-es');

// ——— checks ———
const FILAS = [['Groceries', 82.10], ['ONLINE ORDER', 60], ['Gas', 38.40], ['Coffee', 4.50]];
cuadra('sample statement adds up: $185.00', +FILAS.reduce((a, f) => a + f[1], 0).toFixed(2), 185);
cuadra('Christmas Eve 2026 is a Thursday', new Date(Date.UTC(2026, 11, 24)).getUTCDay(), 4);

const TEXTO = `The app says “delivered.” Your porch says nope. If you paid by credit card, a federal law has your back. 📦

How it works (Fair Credit Billing Act):
• A charge for something that never arrived as agreed is a “billing error.”
• Dispute it in writing. Your notice has to reach the card issuer within 60 days of the first statement with that charge. Phone or online is faster, but the FTC says to follow up with a letter to be fully covered. Use the billing inquiries address, not the payment one.
• The issuer has 30 days to acknowledge it and two billing cycles (90 days max) to resolve it.
• Meanwhile, you don't have to pay the disputed amount. Keep paying the rest of your bill.

It's not automatic: if the issuer investigates and finds the item was delivered or sent as agreed, it can say no. Keep the order, the tracking and a photo of your porch.

Paid with debit? This law doesn't cover you, and the FTC warns you may not get a refund for non-delivery. Call your bank right away anyway: some offer their own protection.

You don't have to ask the store first, but it's often the fastest fix. Copy this:
“My order shows as delivered, but I never got it. Please send proof of delivery, and a replacement or a refund.”

Who do you know that's still waiting on a gift? Send them this today 👇

Educational only, not financial advice. The $60 order is an example.

Sources: 15 U.S.C. § 1666 · Regulation Z, 12 CFR 1026.13 (CFPB) · FTC, “What To Do if You're Billed for Things You Never Got” (2022) and “Using Credit Cards and Disputing Charges” (2022). Checked Dec 22, 2026.

#creditcards #consumerrights #christmasgifts`;
cuadra('text: ≤ 1,900 characters', [...TEXTO].length <= 1900, true);

const GUION = [
  [0, 'The app says *delivered*. §Your porch says *nope*.'],
  [1, 'Paid by *credit card*? §A federal law *has your back*.'],
  [2, "Never got it? §Legally, that's a *billing error*. §You have *60 days* from the first statement with that charge §to dispute it *in writing*."],
  [3, "The bank has to *investigate*. §And while it does, §you *don't have to pay* that charge."],
  [4, "Here's the catch: §paid with *debit*? §That law *doesn't cover you*."],
  [5, "So screenshot the tracking, §ask *the store* first, §then *dispute it*. §And send this to whoever's *still waiting on a gift*."]
];
const PALABRAS = GUION.map(([, f]) => limpiar(f)).join(' ').split(/\s+/).length;
cuadra('script: 75–95 words', PALABRAS >= 75 && PALABRAS <= 95, true);

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .rt { position: absolute; left: 50%; top: 1330px; padding: 11px 32px 16px; border-radius: 22px; background: rgba(9,14,27,.93); border: 4px solid #e2e8f0;
    color: #fff; font-size: 72px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums; box-shadow: 0 12px 44px rgba(0,0,0,.5); }
  .rt.p { font-size: 60px; } .rt.g { font-size: 86px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #ef4444; background: rgba(52,7,10,.95); } .rt.turq { border-color: #5eead4; }
  .rt .a { color: #ffcf5a; } .rt .r { color: #ff8379; } .rt .t { color: #5eead4; } .rt .n { display: inline-block; min-width: 76px; text-align: center; margin: 0 16px 0 -8px; padding: 0 12px; border-radius: 16px; background: #5eead4; color: #04201c; }
  .nota { position: absolute; left: 70px; top: 1470px; max-width: 830px; font: 600 24px/1.34 ${MONO}; color: #c3cede; background: rgba(7,11,22,.84); border-radius: 10px; padding: 7px 14px; opacity: 0; }
  .flash { position: absolute; inset: 0; background: radial-gradient(circle at 50% 54%, rgba(255,246,214,.95) 0%, rgba(255,214,130,.55) 32%, rgba(255,190,90,0) 72%); opacity: 0; mix-blend-mode: screen; }
  .flash.f2 { background: radial-gradient(circle at 50% 58%, rgba(255,120,100,.95) 0%, rgba(255,60,48,.5) 36%, rgba(255,40,40,0) 76%); } .flash.f3 { background: radial-gradient(circle at 50% 52%, rgba(235,250,255,1) 0%, rgba(170,225,255,.6) 40%, rgba(120,200,255,0) 80%); }
`;
const nota = (txt, st) => `<div class="nota"${st ? ` style="${st}"` : ''}>${txt}</div>`, rt = (cls, txt, st) => `<div class="rt ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;

const ESCENAS = [
  { html: () => `<div class="flash"></div><div class="flash f2"></div>`,
    anim: function (s, e, el) { const R = e.seg[0].res; el.querySelector('.flash').style.opacity = 0.34 * imp(s, 0.5, 13); el.querySelector('.f2').style.opacity = 0.3 * imp(s, R[1].ini + 0.02, 9); } },
  { html: () => rt('roja', 'CHARGED <span class="r">$60</span>', 'top:1400px') + rt('turq', 'THE LAW <span class="t">HAS YOUR BACK</span>', 'top:1400px;font-size:60px') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'); ver(r[0], s, Math.max(0.5, R[0].ini) + 0.12, M[0] + 0.14); ver(r[1], s, R[1].ini - 0.05); el.querySelector('.flash').style.opacity = 0.42 * imp(s, M[0] + 0.3, 8); } },
  { html: () => rt('roja', 'NEVER <span class="r">GOT IT</span>?', 'top:1400px') + rt('amb', 'FROM THE <span class="a">1ST STATEMENT</span>', 'top:1352px;font-size:60px') + rt('turq', 'PUT IT <span class="t">IN WRITING</span>', 'top:1400px') + nota('15 U.S.C. § 1666(b)(3): goods “not delivered ... in<br>accordance with the agreement” = billing error') + nota('The issuer must get it within 60 days of sending the<br>first statement with that charge') + `<div class="flash f2"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'), n = el.querySelectorAll('.nota'); ver(r[0], s, 0.1, R[0].ini - 0.05); ver(n[0], s, R[0].ini + 0.2, M[1] - 0.06); ver(r[1], s, R[1].fin + 0.06, M[2] - 0.08); ver(r[2], s, R[2].ini - 0.02); ver(n[1], s, R[1].fin + 0.2, M[2] - 0.08); el.querySelector('.flash').style.opacity = 0.34 * imp(s, R[0].ini + 0.04, 9); } },
  { html: () => rt('amb', 'MUST <span class="a">LOOK INTO IT</span>', 'top:1400px') + rt('turq', 'PAYMENT <span class="t">ON HOLD</span>', 'top:1344px') + nota('12 CFR 1026.13(d)(1): only the disputed amount, while<br>they investigate. Keep paying the rest of your bill') + `<div class="flash f3"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'); ver(r[0], s, R[0].ini - 0.02, M[0] - 0.06); ver(r[1], s, R[1].ini + 0.1); ver(el.querySelector('.nota'), s, R[1].ini + 0.3); el.querySelector('.flash').style.opacity = 0.5 * imp(s, R[1].ini + 0.04, 8); } },
  { html: () => rt('amb', 'PAID WITH <span class="a">DEBIT</span>?', 'top:1400px') + rt('roja', 'DEBIT: <span class="r">NOT COVERED</span>', 'top:1400px') + `<div class="flash f2"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'); ver(r[0], s, M[0], R[1].ini - 0.04); sellazo(r[1], s, R[1].ini + 0.02, null, -2); el.querySelector('.flash').style.opacity = 0.34 * imp(s, R[1].ini + 0.02, 9); } },
  { html: () => rt('turq', '<span class="n">1</span>SCREENSHOT <span class="t">IT</span>', 'top:1400px') + rt('turq', '<span class="n">2</span>ASK <span class="t">THE STORE</span>', 'top:1400px') + rt('turq', '<span class="n">3</span>DISPUTE <span class="t">IT</span>', 'top:1400px') + rt('turq p', 'STILL WAITING <span class="t">ON A GIFT</span>', 'top:1400px') + `<div class="flash f3"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'); ver(r[0], s, 0.12, M[0] - 0.02); ver(r[1], s, M[0] + 0.04, M[1] - 0.02); ver(r[2], s, M[1] + 0.04, M[2] - 0.05); ver(r[3], s, R[2].ini, e.fin - e.ini - 0.95); el.querySelector('.flash').style.opacity = 0.75 * imp(s, 0.52, 9); } }
];

// ————————————————————————————————————————————————————————————————————————————————————————————————————————————————
// Objetos propios de este Reel (página): tarjetas, escudo de la ley, extracto, carta y bolígrafo, sobre, banco, hielo, sellos y aspa.
// ————————————————————————————————————————————————————————————————————————————————————————————————————————————————
const MUNDO_EN = function () {
  const X = W3.X, { T, PI, ORO, ROJO3, lienzo, letra, caja, centra, placa, pieza, grupo, mat, pulido, plana, metal, IN, IND, MO } = X;
  const ACERO = metal(0xc6cfdb, { roughness: 0.38, metalness: 0.7, envMapIntensity: 1.3 }), marmol = mat(0xc4b9a4, { roughness: 0.7 });
  // tarjetas (1,586 × 1): de crédito y de débito, sin marca
  const cara = (tit, c, oro) => lienzo(1268, 800, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, h); c.forEach((k, i) => g.addColorStop(i / (c.length - 1), k)); x.fillStyle = g; x.beginPath(); x.roundRect(0, 0, w, h, 60); x.fill(); x.save(); x.clip(); x.globalAlpha = 0.16; x.strokeStyle = '#fff'; x.lineWidth = 3; for (let i = 0; i < 26; i++) { x.beginPath(); x.arc(w * 1.02, h * 1.1, 120 + i * 44, 0, 7); x.stroke(); } x.restore();
    x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; letra(x, tit, '900', 190, 900, IND); x.fillText(tit, 70, 138); const q = x.createLinearGradient(80, 290, 260, 430); q.addColorStop(0, '#fff0b8'); q.addColorStop(1, '#d99a2b'); x.fillStyle = q; x.beginPath(); x.roundRect(80, 286, 186, 142, 26); x.fill(); x.strokeStyle = '#8a5a12'; x.lineWidth = 5; [[80, 334, 266, 334], [80, 380, 266, 380], [142, 286, 142, 428], [204, 286, 204, 428]].forEach(l => { x.beginPath(); x.moveTo(l[0], l[1]); x.lineTo(l[2], l[3]); x.stroke(); });
    x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 12; x.lineCap = 'round'; [34, 62, 90].forEach(r => { x.beginPath(); x.arc(310, 357, r, -0.75, 0.75); x.stroke(); }); x.fillStyle = '#fff'; letra(x, '•••• •••• •••• 2412', '700', 92, 1060, MO); x.fillText('•••• •••• •••• 2412', 80, 556); letra(x, 'YOUR NAME', '800', 62, 600); x.fillText('YOUR NAME', 80, 690); letra(x, '12/29', '800', 62); x.fillText('12/29', 980, 690); }).tx;
  const tarj = [['CREDIT', ['#0f2f6b', '#1766a8', '#12a594'], 0x1d4f8f], ['DEBIT', ['#3a4150', '#5b6476', '#8a93a5'], 0x4a5263]].map(([tit, c, b]) => { const g = grupo(); pieza(g, placa(1.586, 1.0, 0.075, 0.03, 0.007), pulido(b, { roughness: 0.3, metalness: 0.4, envMapIntensity: 0.9 })); const m = pulido(0xffffff, { map: cara(tit, c), roughness: 0.32, envMapIntensity: 0.42, transparent: true, emissive: 0xffffff, emissiveIntensity: 0.12 }); m.emissiveMap = m.map; const p = new T.Mesh(new T.PlaneGeometry(1.586, 1.0), m); p.position.z = 0.024; p.receiveShadow = true; g.add(p); const d = new T.Mesh(new T.PlaneGeometry(1.586, 0.2), new T.MeshBasicMaterial({ color: 0x0b0f18 })); d.position.set(0, 0.26, -0.024); d.rotation.y = PI; g.add(d); return { g, m }; });
  function tarjeta(k, o) { const c = tarj[k]; X.pon(c.g, o); const v = o.gris == null ? 1 : 1 - 0.55 * o.gris; c.m.color.setRGB(v, v, v); c.m.emissiveIntensity = 0.12 * v; return c.g; }
  // escudo de la ley
  const forma = (k) => { const s = new T.Shape(), p = (a) => a.map(v => v * k); s.moveTo(...p([0, 0.98])); s.bezierCurveTo(...p([0.28, 0.82, 0.55, 0.78, 0.84, 0.8])); s.bezierCurveTo(...p([0.88, 0.2, 0.86, -0.55, 0, -1.08])); s.bezierCurveTo(...p([-0.86, -0.55, -0.88, 0.2, -0.84, 0.8])); s.bezierCurveTo(...p([-0.55, 0.78, -0.28, 0.82, 0, 0.98])); return s; };
  const escG = grupo(); { const e = new T.ExtrudeGeometry(forma(1), { depth: 0.16, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 5, curveSegments: 24 }); e.translate(0, 0, -0.08); pieza(escG, e, ORO); const f = new T.ShapeGeometry(forma(0.88), 24), P = f.attributes.position, uv = []; for (let i = 0; i < P.count; i++) uv.push((P.getX(i) + 0.8) / 1.6, (P.getY(i) + 1.0) / 1.9); f.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    const tx = lienzo(1000, 1188, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#12a594'); g.addColorStop(0.5, '#0f766e'); g.addColorStop(1, '#083f49'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.1)'; x.fillRect(0, 0, w / 2, h); centra(x); x.fillStyle = '#ffd36b'; letra(x, 'FEDERAL LAW', '900', 104, 640, IND); x.fillText('FEDERAL LAW', w / 2, 236); x.fillStyle = '#fff'; [['FAIR', 190], ['CREDIT', 190], ['BILLING ACT', 190]].forEach(([s, fs], i) => { letra(x, s, '900', fs, [640, 760, 700][i], IND); x.fillText(s, w / 2, 396 + i * 172); });
      x.fillStyle = '#ffd36b'; x.beginPath(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, r = i % 2 ? 36 : 84; x.lineTo(w / 2 + r * Math.cos(a), 914 + r * Math.sin(a)); } x.fill(); }).tx; const p = new T.Mesh(f, plana(tx)); p.position.z = 0.134; escG.add(p); }
  const escudo = (o) => X.pon(escG, o);
  // extracto de la tarjeta
  const extG = grupo(), extL = lienzo(920, 1240), mPap = mat(0xe9e4d6); pieza(extG, new T.BoxGeometry(1.3, 1.752, 0.014), [mPap, mPap, mPap, mPap, plana(extL.tx), mPap]);
  function extracto(o) { X.pon(extG, o); const k = Math.round((o.late || 0) * 6) / 6, cl = 'e' + k; if (cl === extL.clave) return extG; extL.clave = cl; const x = extL.x, w = 920; x.fillStyle = '#fdfcf7'; x.fillRect(0, 0, w, 1240); x.fillStyle = '#14233f'; x.fillRect(0, 0, w, 210); centra(x); x.fillStyle = '#fff'; letra(x, 'CARD STATEMENT', '900', 100, 820, IND); x.fillText('CARD STATEMENT', w / 2, 90); x.fillStyle = '#93a5c4'; letra(x, 'DECEMBER 2026', '800', 50); x.fillText('DECEMBER 2026', w / 2, 168);
    const F = FILAS_EN; let y = 300; F.forEach(([a, b], i) => { const m = i === 1, hh = m ? 196 : 118; if (m) { caja(x, 34, y - 84, w - 68, 178, 26, 'rgba(239,68,68,' + (0.12 + 0.22 * k) + ')', '#dc2626', 10 + 5 * k); } x.textAlign = 'left'; x.fillStyle = m ? '#b91c1c' : '#475569'; letra(x, a, m ? '900' : '700', m ? 82 : 60, m ? 470 : 560, m ? IND : IN); x.fillText(a, 70, y + (m ? 6 : 0)); x.textAlign = 'right'; const t = '$' + b.toFixed(2); letra(x, t, '900', m ? 92 : 60, 296, m ? IND : IN); x.fillText(t, w - 66, y + (m ? 6 : 0)); y += i === 0 ? 170 : hh; });
    x.fillStyle = '#cbd5e1'; x.fillRect(60, y - 36, w - 120, 6); x.textAlign = 'left'; x.fillStyle = '#0f172a'; letra(x, 'BALANCE', '900', 76, 420, IND); x.fillText('BALANCE', 70, y + 46); x.textAlign = 'right'; const t = '$' + F.reduce((a, f) => a + f[1], 0).toFixed(2); letra(x, t, '900', 88, 420, IND); x.fillText(t, w - 66, y + 46); x.textAlign = 'left'; x.fillStyle = '#94a3b8'; [0, 1, 2].forEach(i => x.fillRect(70, y + 150 + i * 46, [700, 760, 480][i], 14)); extL.tx.needsUpdate = true; return extG; }
  // carta que se escribe sola y bolígrafo
  const carG = grupo(), carL = lienzo(920, 1160); pieza(carG, new T.BoxGeometry(1.3, 1.639, 0.014), [mPap, mPap, mPap, mPap, plana(carL.tx), mPap]);
  const boli = grupo(); { const a = pieza(boli, new T.CylinderGeometry(0.045, 0.045, 0.8, 18), pulido(0x0f766e, { roughness: 0.2, envMapIntensity: 0.9 }), 0, 0.56, 0); a.castShadow = true; pieza(boli, new T.CylinderGeometry(0.045, 0.012, 0.15, 18), ORO, 0, 0.085, 0); pieza(boli, new T.CylinderGeometry(0.047, 0.047, 0.05, 18), ORO, 0, 0.5, 0); pieza(boli, new T.BoxGeometry(0.02, 0.3, 0.02), ORO, 0, 0.78, 0.055); }
  const LIN = [['I dispute this charge:', 66, 330], ['$60.00 · online order', 66, 440], ['It never arrived.', 96, 600]];
  const FIRMA = Array.from({ length: 60 }, (_, i) => { const u = i / 59; return [110 + 520 * u, 860 - 62 * Math.sin(u * 19) * (1 - 0.55 * u) - 30 * Math.sin(u * 7)]; });
  function escribe(o) { X.pon(carG, o); const n = Math.round(o.u * 72), cl = 'c' + n, tot = LIN.reduce((a, l) => a + l[0].length, 0), x = carL.x, w = 920; let q = Math.max(0, Math.min(1, o.u / 0.74)) * tot, P = [90, 330]; const f = Math.max(0, Math.min(1, (o.u - 0.76) / 0.24));
    if (cl !== carL.clave) { x.fillStyle = '#fffdf6'; x.fillRect(0, 0, w, 1160); x.fillStyle = '#0f766e'; x.fillRect(0, 0, w, 190); centra(x); x.fillStyle = '#fff'; letra(x, 'TO: BILLING INQUIRIES', '900', 90, 820, IND); x.fillText('TO: BILLING INQUIRIES', w / 2, 100); x.strokeStyle = '#d6dde8'; x.lineWidth = 4; [380, 490, 670, 930].forEach(y => { x.beginPath(); x.moveTo(80, y); x.lineTo(w - 80, y); x.stroke(); }); }
    LIN.forEach(([s, fs, y]) => { const c = Math.max(0, Math.min(s.length, Math.floor(q))); q -= s.length; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillStyle = '#14306b'; letra(x, s, fs > 80 ? '900' : '700', fs, 760); const t = s.slice(0, c); if (cl !== carL.clave) x.fillText(t, 90, y); if (c > 0) P = [90 + x.measureText(t).width, y + 20]; });
    if (f > 0) { const m = Math.max(1, Math.floor(f * 59)); if (cl !== carL.clave) { x.strokeStyle = '#14306b'; x.lineWidth = 12; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); FIRMA.slice(0, m + 1).forEach(([a, b], i) => { if (i) x.lineTo(a, b); else x.moveTo(a, b); }); x.stroke(); } P = FIRMA[m]; }
    if (cl !== carL.clave) { carL.clave = cl; carL.tx.needsUpdate = true; } carG.updateMatrixWorld(true); const v = new T.Vector3((P[0] / w - 0.5) * 1.3, (0.5 - P[1] / 1160) * 1.639, 0.02); carG.localToWorld(v); return v; }
  // sobre
  const sobG = grupo(); { pieza(sobG, placa(1.5, 1.0, 0.05, 0.05, 0.01), mat(0xf4ead2, { roughness: 0.7 })); const p = new T.Mesh(new T.PlaneGeometry(1.5, 1.0), plana(lienzo(1200, 800, (x, w, h) => { x.fillStyle = '#fbf3df'; x.beginPath(); x.roundRect(0, 0, w, h, 40); x.fill(); x.strokeStyle = '#cdbb93'; x.lineWidth = 9; x.beginPath(); x.moveTo(12, 24); x.lineTo(w / 2, 420); x.lineTo(w - 12, 24); x.stroke(); x.fillStyle = '#e8202f'; for (let i = 0; i < 16; i++) { x.save(); x.beginPath(); x.rect(0, h - 44, w, 44); x.clip(); x.fillStyle = i % 2 ? '#e8202f' : '#1766a8'; x.beginPath(); x.moveTo(i * 80, h); x.lineTo(i * 80 + 40, h - 44); x.lineTo(i * 80 + 86, h - 44); x.lineTo(i * 80 + 46, h); x.fill(); x.restore(); } centra(x); x.fillStyle = '#b91c1c'; letra(x, 'DISPUTE', '900', 210, 1000, IND); x.fillText('DISPUTE', w / 2, 540); x.fillStyle = '#334155'; letra(x, 'TO: BILLING INQUIRIES', '800', 66, 1000); x.fillText('TO: BILLING INQUIRIES', w / 2, 684); }).tx, { transparent: true })); p.position.z = 0.037; sobG.add(p); }
  // banco
  const banG = grupo(), venta = plana(lienzo(256, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#ffe7ad'); g.addColorStop(1, '#ff9f3f'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#7a4a18'; x.fillRect(w / 2 - 7, 0, 14, h); [0.33, 0.66].forEach(k => x.fillRect(0, h * k, w, 12)); }).tx);
  { [[4.6, 0.16, 2.0, 0.08], [4.3, 0.16, 1.7, 0.24], [4.0, 0.16, 1.4, 0.4]].forEach(([w, h, d, y]) => pieza(banG, new T.BoxGeometry(w, h, d), marmol, 0, y, 0.1)); pieza(banG, new T.BoxGeometry(3.6, 2.1, 0.9), mat(0x5f6f8f, { roughness: 0.7 }), 0, 1.52, -0.35); [-1.5, -0.9, -0.3, 0.3, 0.9, 1.5].forEach(x => { pieza(banG, new T.CylinderGeometry(0.125, 0.145, 1.86, 20), marmol, x, 1.45, 0.45); pieza(banG, new T.BoxGeometry(0.36, 0.09, 0.36), marmol, x, 2.4, 0.45); pieza(banG, new T.BoxGeometry(0.36, 0.09, 0.36), marmol, x, 0.52, 0.45); }); [-1.2, -0.6, 0, 0.6, 1.2].forEach((x, i) => { const v = new T.Mesh(new T.PlaneGeometry(0.34, i === 2 ? 1.6 : 1.2), venta); v.position.set(x, i === 2 ? 1.3 : 1.45, 0.105); banG.add(v); });
    pieza(banG, new T.BoxGeometry(3.95, 0.46, 1.2), marmol, 0, 2.66, 0.0); const r = new T.Mesh(new T.PlaneGeometry(2.6, 0.42), plana(lienzo(1300, 210, (x, w, h) => { centra(x); x.fillStyle = '#1b2740'; letra(x, 'THE BANK', '900', 190, 1200, IND); x.fillText('THE BANK', w / 2, h / 2 + 10); }).tx, { transparent: true })); r.position.set(0, 2.66, 0.606); banG.add(r); const t = new T.Shape(); t.moveTo(-2.1, 0); t.lineTo(2.1, 0); t.lineTo(0, 0.86); t.closePath(); const e = new T.ExtrudeGeometry(t, { depth: 1.2, bevelEnabled: false }); e.translate(0, 0, -0.6); pieza(banG, e, marmol, 0, 2.89, 0); const c = pieza(banG, new T.CylinderGeometry(0.23, 0.23, 0.05, 30), ORO, 0, 3.2, 0.62); c.rotation.x = PI / 2; pieza(banG, new T.BoxGeometry(4.3, 0.09, 1.3), mat(0xf3f7ff, { roughness: 0.9 }), 0, 2.905, 0.02).scale.set(1, 0.6, 1); }
  const pedG = grupo(); { pieza(pedG, new T.CylinderGeometry(0.62, 0.66, 0.08, 40), ORO, 0, -0.05, 0); pieza(pedG, new T.CylinderGeometry(0.56, 0.56, 1.2, 40), marmol, 0, -0.68, 0); }
  function banco(o) { X.pon(banG, o); const l = 0.08 + 0.92 * (o.luz == null ? 1 : o.luz); venta.color.setRGB(l, l, l); return banG; }
  // bloque de hielo
  const hieG = grupo(); { const h = new T.Mesh(new T.BoxGeometry(2.6, 1.2, 0.8), new T.MeshStandardMaterial({ color: 0x9fe0ff, transparent: true, opacity: 0.34, roughness: 0.06, metalness: 0.1, envMap: ORO.envMap, envMapIntensity: 1.6, depthWrite: false, emissive: 0x2f87b8, emissiveIntensity: 0.35 })); h.renderOrder = 3; hieG.add(h); const m = new T.MeshBasicMaterial({ color: 0xe9f8ff, transparent: true, opacity: 0.85, toneMapped: false }), L = []; [-1, 1].forEach(a => [-1, 1].forEach(b => { L.push([2.62, 0.022, 0.022, 0, a * 0.6, b * 0.4], [0.022, 1.22, 0.022, a * 1.3, 0, b * 0.4], [0.022, 0.022, 0.82, a * 1.3, b * 0.6, 0]); })); L.forEach(([w, a, d, x, y, z]) => { const o = new T.Mesh(new T.BoxGeometry(w, a, d), m); o.position.set(x, y, z); o.renderOrder = 4; hieG.add(o); });
    [[-0.9, 0.38, 0.5, -0.5], [-0.72, 0.3, 0.32, -0.5], [0.85, -0.3, 0.55, -0.5]].forEach(([x, y, l, g]) => { const o = new T.Mesh(new T.PlaneGeometry(l, 0.035), m); o.position.set(x, y, 0.41); o.rotation.z = g; o.renderOrder = 4; hieG.add(o); }); const n = mat(0xffffff, { roughness: 0.9, emissive: 0x9fb8dd, emissiveIntensity: 0.3 }); [[-0.85, 0.5], [-0.3, 0.62], [0.35, 0.55], [0.95, 0.45]].forEach(([x, r]) => { const o = pieza(hieG, new T.SphereGeometry(r, 18, 10), n, x, 0.6, 0); o.scale.set(1, 0.22, 0.75); }); [-1.1, -0.75, 0.55, 1.0].forEach((x, i) => { const o = pieza(hieG, new T.ConeGeometry(0.05, 0.2 + 0.09 * (i % 3), 8), new T.MeshStandardMaterial({ color: 0xd8f3ff, transparent: true, opacity: 0.8, roughness: 0.1 }), x, -0.7 - 0.04 * (i % 3), 0.3); o.rotation.x = PI; }); }
  // la captura de pantalla: miniatura con marco blanco
  const capG = grupo(); { const mv = X.movil({ p: { tipo: 'aviso', r: 0 } }), pc = mv.children[1].material.map.image, tx = lienzo(720, 1484, (x, w, h) => { x.drawImage(pc, 0, 0); caja(x, 20, 960, w - 40, 210, 60, '#12a045', '#ffffff', 14); centra(x); x.fillStyle = '#fff'; letra(x, 'DELIVERED ✓', '900', 120, 610, IND); x.fillText('DELIVERED ✓', w / 2, 1070); }).tx; mv.visible = false; pieza(capG, placa(1.02, 2.02, 0.12, 0.03, 0.008), mat(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.35 })); const p = new T.Mesh(new T.PlaneGeometry(0.94, 1.937), plana(tx, { transparent: true })); p.position.z = 0.026; capG.add(p); }
  // sellos y aspa
  const sello = (txt, w, h) => { const g = grupo(), p = new T.Mesh(new T.PlaneGeometry(w, h), plana(lienzo(1400, Math.round(1400 * h / w), (x, a, b) => { caja(x, 10, 10, a - 20, b - 20, 46, 'rgba(60,6,10,.94)', '#ff4a3a', 20); caja(x, 40, 40, a - 80, b - 80, 28, null, '#ff4a3a', 8); centra(x); x.fillStyle = '#fff'; letra(x, txt, '900', 260, a - 150, IND); x.fillText(txt, a / 2, b / 2 + 14); }).tx, { transparent: true, depthTest: false })); p.renderOrder = 6; g.add(p); return g; };
  const sErr = sello('BILLING ERROR', 1.9, 0.52), aspa = grupo(); [1, -1].forEach(k => { const m = pieza(aspa, placa(1.7, 0.34, 0.1, 0.16, 0.03), ROJO3, 0, 0, k * 0.01); m.rotation.z = k * PI / 4; });
  return { captura: capG, pedestal: pedG, tarjeta, tarj, escudo, extracto, escribe, carta: carG, boli, sobre: sobG, banco, hielo: hieG, sErr, aspa };
};

// ————————————————————————————————————————————————————————————————————————————————————————————————————————————————
// Coreografías: Ek(t, s, e, W, X, Y)
// ————————————————————————————————————————————————————————————————————————————————————————————————————————————————
// 1 · Cae la tarjeta con el cargo de 60 $ en rojo; en «a federal law» el escudo se planta detrás y el cargo se vuelve de oro.
const E1 = function (t, s, e, W, X, Y) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, tC = 0.2, tQ = Math.max(0.5, R[0].ini), tL = M[0] + 0.3, tB = R[1].ini, sh = sacude(s, [[tC, 0.08], [tQ, 0.14], [tL, 0.22], [tB, 0.07]]), ley = tramo(s, tL - 0.02, tL + 0.12);
  camara(W, via(s, [[0, [0.7, 1.35, 4.5], [0, 1.25, 0.4]], [tL - 0.12, [-0.25, 1.4, 4.0], [0, 1.25, 0.4], 'r'], [tL + 0.16, [0.05, 1.6, 5.6], [0, 1.62, 0], 'g'], [D + 0.3, [0.45, 1.6, 5.05], [0, 1.6, 0], 'r']]), sh);
  X.luz({ hemi: lerp(0.55, 0.85, ley), sol: lerp(0.75, 1.25, ley), contra: 1.0, fondo: 0x0a1020, suelo: 0x18223c, cal: [2.2 * ley, 0, 3, 2.2], col: [lerp(0.7, 1.2, ley), 0, 1.6, lerp(2.8, 2, ley), ley > 0.5 ? 0x2dd4bf : 0xff3b30], foco: [4 * (1 - ley), 0, 0.5] }); X.sombra(4, 0, 1, 0); X.navidad(t, 0.9); X.nieve(t, 0, 0, 0, 7, 4.4, 6, 0.7);
  const c = tramo(s, tC - 0.3, tC), b = tramo(s, tC, tC + 0.25), sal = 0.22 * Math.sin(tramo(s, tL, tL + 0.3) * PI);
  if (c > 0) { Y.tarjeta(0, { x: 0, y: lerp(1.12, 1.0, ley) + 1.45 * (1 - c * c) + 0.12 * Math.sin(b * PI) * (1 - b) + sal, z: 0.75, rx: -0.12, ry: 6.6 * (1 - sale(tramo(s, tC - 0.3, tC + 0.35))) + 0.2 * Math.sin(s * 1.9), rz: 0.05 * Math.sin(s * 2.3), esc: 0.86 }); X.halo({ x: 0, y: 1.1, z: 0.2, esc: 3.4, op: 0.25 + 0.4 * imp(s, tC, 6), color: ley > 0.5 ? TURQH : 0xff6a5a }); X.onda(0, s, tC, 0, 0.04, 0.75, 1.7, 0x9fc6ff); }
  if (s < tL) X.cae('c60', '−$60', s, tQ, { px: 530, py: 640, d: 2.7, alto: 225, mat: X.ROJO3, rz: 0.03 + 0.03 * Math.sin(s * 31) });
  const u = tramo(s, tL - 0.16, tL), w = tramo(s, tL, tL + 0.26); if (u > 0) { Y.escudo({ x: 0, y: 1.98 + 4.4 * (1 - u * u) + 0.14 * Math.sin(w * PI) * (1 - w), z: -0.2, ry: 0.5 * (1 - u) + 0.1 * Math.sin(s * 1.7), rx: -0.04, esc: 0.95 * (1 + 0.05 * Math.sin(tramo(s, tB, tB + 0.3) * PI)) }); X.halo({ x: 0, y: 1.95, z: -0.7, esc: 6.5, op: 0.4 * ley + 0.6 * imp(s, tL, 4) + 0.4 * imp(s, tB, 5), color: 0x7ff5e2 }); X.onda(1, s, tL, 0, 0.04, 0, 2.6, 0x5eead4); X.polvo(s, tL, 0, 0.1, 0.1, 1.3); }
};

// 2 · El cargo en el extracto: BILLING ERROR → 60 días de calendario → la carta se escribe y se firma.
const E2 = function (t, s, e, W, X, Y) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, tS = R[0].ini + 0.05, c1 = M[1] - 0.08, t60 = R[1].ini + 0.16, c2 = M[2] - 0.08, tW = R[2].ini;
  X.navidad(t, 0.9); X.nieve(t, 0, 0, 0, 6, 4, 5, 0.7);
  if (s < c1) {
    const tP = 0.12, sh = sacude(s, [[tP, 0.06], [tS, 0.2]]), c = tramo(s, tP - 0.35, tP), la = 0.5 + 0.5 * Math.sin(s * 14); camara(W, via(s, [[0, [0.7, 1.5, 4.1], [0, 1.4, 0]], [M[0], [0.1, 1.55, 3.3], [0, 1.52, 0], 'r'], [tS, [-0.1, 1.56, 3.05], [0, 1.53, 0], 'r'], [tS + 0.2, [0.05, 1.5, 3.9], [0, 1.42, 0], 'g'], [c1, [-0.25, 1.5, 3.6], [0, 1.42, 0], 'r']]), sh);
    X.luz({ hemi: 0.8, sol: 1.15, contra: 1.0, fondo: 0x0a1020, suelo: 0x18223c, cal: [1.6, 0, 2.6, 2.2], col: [2.2 * imp(s, tS, 3), 0, 1.6, 1.4, 0xff3b30] }); X.sombra(3.5, 0, 0.9, 0);
    Y.extracto({ x: 0, y: 1.42 - 2.6 * (1 - sale(c)), z: 0, rx: -0.04, ry: 0.16 * Math.sin(s * 1.8) + 0.8 * (1 - c), rz: 0.03 * Math.sin(s * 2.4), esc: 1.0, late: la }); X.halo({ x: 0, y: 1.4, z: -0.6, esc: 5, op: 0.3 + 0.5 * imp(s, tS, 5), color: s < tS ? 0xffe2b0 : 0xff4a3a });
    if (s < tS) { const q = suave(tramo(s, 0.2, M[0] + 0.1)), a = X.enPantalla(lerp(1180, 720, q) + 24 * Math.sin(s * 5), lerp(1300, 905, q) + 12 * Math.cos(s * 6), 2.3); X.lupa.visible = true; X.lupa.position.set(a[0], a[1], a[2]); X.lupa.quaternion.copy(W.cam.quaternion); X.lupa.scale.setScalar(0.6); }
    if (s > tS - 0.12) { const u = tramo(s, tS - 0.12, tS), w = tramo(s, tS, tS + 0.18), z = s < tS ? 1 + 2.4 * (1 - u * u) : 1 - 0.1 * Math.sin(w * PI) * (1 - w); X.encara(Y.sErr, { px: 540, py: 905, d: 2.5, ancho: 940 * z, an: 1.9, rz: -0.09 + 0.012 * Math.sin(s * 3), ry: 0.05 * Math.sin(s * 2) }); }
  } else if (s < c2) {
    const fin = c2 - 0.35, sh = sacude(s, [[t60, 0.14], [fin, 0.07]]), P = [1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60], n = Math.min(12, Math.max(0, 12 * tramo(s, c1, fin))), k = Math.min(12, Math.floor(n)), a = k < 12 ? tramo(n - k, 0.2, 1) : 0, DI = (d) => ['DAY', String(d), null, d >= 60 ? '#b91c1c' : '#0f766e']; camara(W, via(s, [[c1, [-0.7, 1.5, 4.2], [0, 1.45, 0]], [c2, [0.45, 1.55, 3.9], [0, 1.45, 0], 'r']]), sh); X.luz({ hemi: 0.8, sol: 1.2, contra: 1.0, fondo: 0x0a1020, suelo: 0x18223c, cal: [2, 0, 2.5, 2] }); X.sombra(3.5, 0, 0.9, 0);
    X.calendario({ x: 0, y: 2.36, z: 0, ry: -0.12 + 0.24 * tramo(s, c1, c2), rz: 0.02 * Math.sin(s * 30) * (1 - tramo(s, fin, fin + 0.1)), esc: 1.05, abajo: DI(P[Math.min(12, k + (a > 0 ? 1 : 0))]), hoja: a > 0 ? DI(P[k]) : null, a }); X.halo({ x: 0, y: 1.7, z: -0.9, esc: 5, op: 0.38 + 0.5 * imp(s, t60, 4), color: OROH });
    X.cae('d60', '60 DAYS', s, t60, { px: 540, py: 1190, d: 2.3, alto: 215, max: 930, rz: -0.03 }); X.lluvia(s, t60, { n: 0 });
  } else {
    const tF = Math.min(D - 0.05, tW + 0.5), sh = sacude(s, [[tW, 0.06], [tF, 0.05]]), u = tramo(s, c2 - 0.05, tF); camara(W, via(s, [[c2, [0.6, 1.55, 4.0], [0, 1.4, 0]], [D + 0.3, [-0.35, 1.5, 3.45], [0, 1.4, 0], 'r']]), sh); X.luz({ hemi: 0.8, sol: 1.2, contra: 1.0, fondo: 0x0a1020, suelo: 0x18223c, cal: [1.8, 0, 2.6, 2.2], col: [1.2 * tramo(s, tW, tW + 0.1), 0, 1.4, 1.6, 0x2dd4bf] }); X.sombra(3.5, 0, 0.9, 0);
    const v = Y.escribe({ x: 0, y: 1.42, z: 0, rx: -0.05, ry: 0.1 * Math.sin(s * 1.6), rz: 0.02 * Math.sin(s * 2), esc: 1.02 * rebote(tramo(s, c2 - 0.1, c2 + 0.14)), u }); { const w = suave(tramo(s, tF + 0.06, tF + 0.4)); if (w < 1) X.pon(Y.boli, { x: v.x + 1.4 * w, y: v.y + 0.25 * w, z: v.z + 0.02 + 0.03 * Math.abs(Math.sin(s * 40)) * (u < 1 ? 1 : 0) + 0.5 * w, rx: -0.95, rz: -1.95 + 0.1 * Math.sin(s * 46) * (u < 1 ? 1 : 0) + 0.5 * w, esc: 1.1 }); } X.halo({ x: 0, y: 1.4, z: -0.6, esc: 5, op: 0.35 + 0.4 * imp(s, tW, 5), color: TURQH });
  }
};

// 3 · El banco enciende las luces y saca la lupa → el cargo se queda congelado mientras investiga.
const E3 = function (t, s, e, W, X, Y) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, tI = R[0].ini + 0.05, c1 = M[0] - 0.06, tH = R[1].ini + 0.05; X.navidad(t, 0.9);
  if (s < c1) {
    const tE = 0.24, sh = sacude(s, [[tE, 0.07], [tI, 0.14]]), l = tramo(s, tE, tE + 0.05) * (s < tE + 0.2 ? 0.6 + 0.4 * Math.sin(s * 90) : 1); camara(W, via(s, [[0, [-1.1, 1.2, 6.6], [0, 1.85, -1.5]], [tI - 0.1, [-0.2, 1.3, 5.9], [0, 1.85, -1.5], 'r'], [tI + 0.16, [0.1, 1.45, 5.2], [0, 1.72, -1.5], 'g'], [c1, [0.45, 1.45, 4.8], [0, 1.72, -1.5], 'r']]), sh);
    X.luz({ hemi: lerp(0.45, 0.62, l), sol: lerp(0.5, 0.85, l), contra: 0.9, fondo: 0x0a1020, suelo: 0x18223c, cal: [0.8 * l, 0, 2.4, 1.6], col: [1.4 * imp(s, tI, 3), 0, 1.6, 2.4, 0xffcf5a] }); X.sombra(5, 0, 1, -1.5); X.nieve(t, 0, 0, 0, 7, 4.6, 7, 0.75); Y.banco({ x: 0, z: -2.6, luz: l, ry: 0.06 * Math.sin(s) }); X.pon(Y.pedestal, { x: 0, y: 0.8, z: 0.6 }); X.halo({ x: 0, y: 1.6, z: -1.7, esc: 5.5, op: 0.12 * l + 0.4 * imp(s, tE, 5), color: 0xffb45a });
    X.paquete(0, { x: 0, y: 0.8 + 0.07 * Math.abs(Math.sin(s * 6)) * (s < tI ? 1 : 0), z: 0.6, ry: -0.25 + 0.3 * Math.sin(s * 1.7), esc: 0.8 }); const q = tramo(s, tI - 0.18, tI), bu = s < tI ? 1 : 0, a = X.enPantalla(lerp(540 + 360 * Math.sin(s * 3.2), 530 + 26 * Math.sin(s * 4), q), lerp(760, 1165, q) + 12 * Math.cos(s * 5), lerp(2.6, 2.4, q)); X.lupa.visible = true; X.lupa.position.set(a[0], a[1], a[2]); X.lupa.quaternion.copy(W.cam.quaternion); X.lupa.scale.setScalar(lerp(0.7, 0.98, q) + 0.1 * Math.sin(tramo(s, tI, tI + 0.2) * PI)); X.lupa.rotateZ(0.1 * Math.sin(s * 3)); X.halo({ x: a[0], y: a[1], z: a[2] - 0.3, esc: 1.8, op: 0.16 + 0.5 * imp(s, tI, 5), color: OROH });
  } else {
    const sh = sacude(s, [[c1 + 0.14, 0.08], [tH, 0.18]]), h = tramo(s, tH, tH + 0.08); camara(W, via(s, [[c1, [0.5, 1.5, 4.2], [0, 1.4, 0]], [tH - 0.05, [0.1, 1.5, 3.8], [0, 1.4, 0], 'r'], [tH + 0.14, [-0.1, 1.55, 4.5], [0, 1.4, 0], 'g'], [D + 0.3, [-0.55, 1.55, 4.1], [0, 1.4, 0], 'r']]), sh); X.luz({ hemi: lerp(0.6, 0.95, h), sol: 1.1, contra: 1.1, fondo: h > 0.5 ? 0x0a1a2c : 0x140a14, suelo: h > 0.5 ? 0x1c3350 : 0x241626, col: [h > 0.5 ? 2 : 0.9, 0, 1.4, h > 0.5 ? 1.8 : 3, h > 0.5 ? 0x7fd4ff : 0xff3b30] }); X.nieve(t, 0, 0, 0, 5, 4, 5, h > 0.5 ? 1 : 0.5);
    Y.banco({ x: 0, z: -7.5, luz: 0.75, ry: 0.05 * Math.sin(s) }); X.pon(X.lupa, { x: 1.15 * Math.sin(s * 2.6), y: 2.0 + 0.35 * Math.cos(s * 3.4), z: -5.6, esc: 2.1 }); const y = lerp(780, 900, suave(tramo(s, c1, tH))); X.cae('p60', '$60', s, c1 + 0.14, { px: 540 + (h > 0 ? 0 : 7 * Math.sin(s * 57)), py: y + (h > 0 ? 0 : 6 * Math.cos(s * 49)), d: 2.8, alto: 300, mat: X.ROJO3, rz: h > 0 ? 0.03 : 0.04 * Math.sin(s * 23) });
    if (s > tH - 0.05) { const k = rebote(tramo(s, tH - 0.05, tH + 0.16)); X.encara(Y.hielo, { px: 540, py: 900, d: 2.8, ancho: 900 * k, an: 2.6, ry: 0.16 * Math.sin((s - c1 - 0.14) * 2.1), rz: 0.03 }); X.polvo(s, tH, 0, 1.0, 1.2, 1.1); X.onda(0, s, tH, 0, 0.04, 0, 2.2, 0xbfeaff); } const c = X.enPantalla(540, 900, 3.6); X.halo({ x: c[0], y: c[1], z: c[2], esc: 4.6, op: 0.32 + 0.6 * imp(s, tH, 4), color: h > 0.5 ? 0x8fdcff : 0xff4a3a });
  }
};

// 4 · Arriba, el crédito con su escudo; abajo cae el débito, sin nada delante: aspa y «not covered».
const E4 = function (t, s, e, W, X, Y) {
  const M = e.seg[0].marcas, R = e.seg[0].res, D = e.fin - e.ini - 0.3, tD = R[0].ini + 0.04, tX = R[1].ini + 0.05, sh = sacude(s, [[0.12, 0.08], [tD, 0.16], [tX, 0.22]]), no = tramo(s, tX, tX + 0.1), q = suave(tramo(s, M[0] - 0.1, tD - 0.05));
  camara(W, via(s, [[0, [0.5, 1.8, 4.0], [0, 1.72, 0]], [M[0] - 0.05, [0.1, 1.8, 3.7], [0, 1.74, 0], 'r'], [tD, [-0.1, 1.5, 4.9], [0, 1.46, 0]], [tX - 0.05, [0.2, 1.48, 4.65], [0, 1.44, 0], 'r'], [tX + 0.14, [0.35, 1.42, 4.8], [0, 1.4, 0], 'g'], [D + 0.3, [-0.1, 1.42, 4.55], [0, 1.4, 0], 'r']]), sh);
  X.luz({ hemi: 0.8, sol: 1.15, contra: 1.0, fondo: 0x0a1020, suelo: 0x18223c, cal: [1.4, 0, 2.6, 2], col: [0.9, 0, no > 0 ? 0.9 : 2.2, no > 0 ? 3 : 2, no > 0 ? 0xff3b30 : 0x2dd4bf] }); X.sombra(4, 0, 1.2, 0); X.navidad(t, 0.8); X.nieve(t, 0, 0, 0, 7, 4.6, 6, 0.75);
  const en = tramo(s, -0.12, 0.12), dy = 1.1 * (1 - en * en) + 0.07 * Math.sin(tramo(s, 0.12, 0.34) * PI); Y.escudo({ x: 0, y: 2.0 + dy + 0.02 * Math.sin(s * 2.4), z: -0.3, ry: 0.1 * Math.sin(s * 1.6), esc: 0.6 }); Y.tarjeta(0, { x: 0, y: 1.42 + dy * 1.25 + 0.02 * Math.sin(s * 2.4), z: 0.12, rx: -0.08, ry: 0.14 * Math.sin(s * 1.6 + 0.4), esc: 0.52 }); X.halo({ x: 0, y: 1.95, z: -0.8, esc: 3.6, op: 0.42, color: 0x7ff5e2 });
  const c = tramo(s, tD - 0.26, tD), b = tramo(s, tD, tD + 0.24), g = s - tX; if (c > 0) { Y.tarjeta(1, { x: 0, y: 0.88 + 3.4 * (1 - c * c) + 0.1 * Math.sin(b * PI) * (1 - b), z: 0.55, rx: -0.12, ry: 3.1 * (1 - c) + 0.12 * Math.sin(s * 2.2) * (1 - no), rz: 0.05 * Math.sin(s * 2) + 0.09 * no + 0.06 * imp(s, tX, 6) * Math.sin(g * 44), esc: 0.88, gris: 0.75 * no }); X.onda(0, s, tD, 0, 0.03, 0.55, 1.8, 0x9fb0cc); X.halo({ x: 0, y: 0.8, z: 0.1, esc: 3.2, op: 0.2 + 0.5 * imp(s, tD, 5) + 0.6 * imp(s, tX, 4), color: no > 0 ? 0xff4a3a : 0xcbd5e1 }); }
  if (s > tX - 0.12) { const u = tramo(s, tX - 0.12, tX), z = s < tX ? 1 + 2.6 * (1 - u * u) : 1 - 0.1 * Math.sin(tramo(s, tX, tX + 0.18) * PI); X.pon(Y.aspa, { x: 0.3, y: 0.9, z: 0.82 + 1.4 * (1 - u * u), rz: 0.05 * Math.sin(s * 3), ry: 0.12 * Math.sin(s * 2), esc: 0.5 * z }); }
};

// 5 · Tres pasos: captura, tienda, disputa → el avión de papel y la puerta (la misma escena final del Reel español, con el bucle).
const E5A = function (t, s, e, W, X, Y) {
  const M = e.seg[0].marcas, m0 = M[0], m1 = M[1], c1 = M[2] - 0.06, tF = 0.5; X.navidad(t, 0.9); X.nieve(t, 0, 0, 0, 6, 4, 5, 0.7); X.sombra(3.5, 0, 0.9, 0);
  const pas = s < m0 - 0.05 ? 0 : s < m1 - 0.05 ? 1 : 2, sh = sacude(s, [[0.1, 0.05], [tF, 0.1], [m0 + 0.1, 0.05], [m1 + 0.12, 0.16]]); camara(W, via(s, [[0, [0.6, 1.5, 3.75], [0, 1.42, 0]], [m0 - 0.05, [0.15, 1.48, 3.45], [0, 1.42, 0], 'r'], [m1 - 0.05, [-0.4, 1.48, 3.35], [0, 1.42, 0], 'r'], [m1 + 0.2, [0.1, 1.5, 3.9], [0, 1.42, 0], 'g'], [c1, [0.35, 1.5, 3.6], [0, 1.42, 0], 'r']]), sh);
  X.luz({ hemi: 0.82, sol: 1.15, contra: 1.0, fondo: 0x0a1020, suelo: 0x18223c, col: [1.3, 0, 1.4, 1.5, pas ? 0x2dd4bf : 0x22e06a], cal: [1.2, 0, 2.6, 2.2] });
  const gi = suave(tramo(s, m0 - 0.22, m0 + 0.12)), n = tramo(s, m0 + 0.02, m0 + 0.16) + tramo(s, m0 + 0.32, m0 + 0.46) + tramo(s, m0 + 0.72, m0 + 0.9), at = suave(tramo(s, m1 - 0.1, m1 + 0.15)), y = rebote(tramo(s, -0.2, 0.16));
  X.movil({ x: 0, y: 1.4 - 2.2 * (1 - y), z: -0.9 * at, ry: 2 * PI * gi + 0.14 * Math.sin(s * 2.2), rz: -0.02, esc: 0.84 * (1 + 0.05 * Math.sin(tramo(s, tF, tF + 0.2) * PI)), p: gi < 0.5 ? { tipo: 'aviso', r: 0 } : { tipo: 'chat', n: Math.round(n * 12) / 12, quien: 'The store', hoy: 'TODAY', a: ['Says delivered.', 'I never got it.'], b: ['Send another one', 'or my money back.'] } }); X.halo({ x: 0, y: 1.4, z: -0.7, esc: 5, op: 0.35 + 0.4 * imp(s, tF, 5) + 0.3 * imp(s, m1 + 0.1, 5), color: pas ? TURQH : 0x5ff0a0 });
  if (s < m0 - 0.05) { const a = rebote(tramo(s, 0.05, 0.24)), f = tramo(s, m0 - 0.25, m0 - 0.05); X.encara(X.aviso, { px: 540 + 1300 * f * f, py: 1130 + 6 * Math.sin(s * 5), d: 2.3, ancho: 900 * a, an: 1, rz: -0.03 + 0.02 * Math.sin(s * 4), ry: 0.06 * Math.sin(s * 3) });
    if (s > tF) { const u = sale(tramo(s, tF + 0.06, tF + 0.42)), g = suave(tramo(s, m0 - 0.32, m0 - 0.02)); X.encara(Y.captura, { px: lerp(540, 270, u) - 420 * g, py: lerp(950, 1010, u) + 5 * Math.sin(s * 6), d: 2.1, ancho: lerp(640, 330, u), an: 1.02, rz: 0.13 * u + 0.02 * Math.sin(s * 5), ry: 0.25 * u + 0.08 * Math.sin(s * 3) }); } }
  if (s > m1 - 0.12) { const tG = m1 + 0.12, u = tramo(s, tG - 0.22, tG), w = tramo(s, tG, tG + 0.2), v = tramo(s, c1 - 0.22, c1); X.encara(Y.sobre, { px: 540 + 900 * v * v, py: 930 - 900 * v * v, d: 2.5, ancho: 930 * (s < tG ? 1 + 2.2 * (1 - u * u) : 1 - 0.08 * Math.sin(w * PI)) * (1 - 0.5 * v), an: 1.5, rz: -0.06 + 0.02 * Math.sin(s * 3) - 0.6 * (1 - u) + 0.5 * v, ry: 0.1 * Math.sin(s * 2.4) + 0.8 * (1 - u) }); X.onda(0, s, tG, 0, 0.04, 0, 2, 0x5eead4); }
};

const TRES = function (t, k, s, e, W) { const X = W.X, Y = W.Y; X.apagar(); if (k === 0) E0(t, s, e, W, X); else if (k < 5) [E1, E2, E3, E4][k - 1](t, s, e, W, X, Y); else if (s < e.seg[0].marcas[2] - 0.06) E5A(t, s, e, W, X, Y); else E5P(t, s, e, W, X); X.cierra(); };

// ——— sonidos propios (los pone reel-rapido.cjs) ———
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, f: e.fin, M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res) })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  pon(0, 0.15, 'paq-tiron', 0.62); pon(0, 0.48, 'dec-golpe', 0.5); pon(0, 0.5, 'paq-aviso', 0.42); pon(0, a[0].M[0] + 0.12, 'dec-aire', 0.32); pon(0, a[0].R[1].ini, 'dec-golpe', 0.62); pon(0, a[0].R[1].ini + 0.01, 'dec-apagon', 0.3);
  { const { M, R } = a[1], tQ = Math.max(0.5, R[0].ini); pon(1, 0.19, 'dec-clac', 0.5); pon(1, tQ - 0.01, 'dec-golpe', 0.5); pon(1, M[0] + 0.06, 'dec-aire', 0.32); pon(1, M[0] + 0.28, 'dec-parada', 0.6); pon(1, M[0] + 0.29, 'dec-golpe', 0.55); pon(1, R[1].ini, 'dec-brillo', 0.32); }
  { const { M, R } = a[2]; pon(2, 0.02, 'paq-papel', 0.42); pon(2, R[0].ini + 0.04, 'dec-golpe', 0.66); pon(2, M[1] - 0.06, 'dec-rodillo', 0.32, M[2] - 0.4); pon(2, R[1].ini + 0.15, 'dec-golpe', 0.5); pon(2, M[2] - 0.08, 'paq-papel', 0.42); pon(2, M[2] + 0.1, 'paq-lapiz', 0.4, R[2].ini + 0.55); pon(2, R[2].ini + 0.02, 'dec-brillo', 0.28); }
  { const { M, R } = a[3]; pon(3, 0.23, 'dec-apagon', 0.4); pon(3, R[0].ini + 0.04, 'dec-golpe', 0.46); pon(3, M[0] + 0.07, 'dec-golpe', 0.5); pon(3, R[1].ini + 0.04, 'paq-hielo', 0.6); pon(3, R[1].ini + 0.04, 'dec-golpe', 0.4); }
  { const { M, R } = a[4]; pon(4, 0.11, 'dec-clac', 0.34); pon(4, M[0] - 0.02, 'dec-aire', 0.3); pon(4, R[0].ini + 0.03, 'dec-clac', 0.5); pon(4, R[0].ini + 0.04, 'dec-golpe', 0.4); pon(4, R[1].ini + 0.04, 'dec-golpe', 0.68); pon(4, R[1].ini + 0.05, 'zumbido', 0.24); }
  { const { M, R } = a[5], T0 = a[5].f - a[5].i, tA = R[2].ini + 0.42, tP = Math.max(tA + 0.75, Math.min(tA + 1.2, T0 - 1.25)); pon(5, 0.48, 'paq-foto', 0.55); pon(5, M[0] - 0.12, 'dec-aire', 0.32); pon(5, M[0] + 0.08, 'pop', 0.36); pon(5, M[0] + 0.38, 'pop', 0.36); pon(5, M[0] + 0.8, 'pop', 0.36); pon(5, M[1] + 0.11, 'dec-golpe', 0.5); pon(5, M[1] + 0.05, 'paq-papel', 0.4); pon(5, M[2] - 0.05, 'dec-aire', 0.4); pon(5, tA, 'dec-brillo', 0.32); pon(5, tP - 0.01, 'paq-caja', 0.62); pon(5, tP + 0.02, 'ding', 0.24); }
  return g;
};

// La primera escena y la de la puerta son las del Reel español; solo cambian la palabra maciza y la frase que manda.
const cambia = (f, de, a) => { const s = f.toString(); if (!s.includes(de)) throw new Error('extenso-package-en.js: extenso-paquete-es.js ha cambiado, no encuentro ' + de); return s.replace(de, a); };
const E0T = cambia(ES.E0, "X.cae('nada', 'NADA'", "X.cae('nope', 'NOPE'"), E5T = cambia(ES.E5, 'rq = R[1].ini', 'rq = R[2].ini');

const pildoras = {
  'en-package-delivered': pildora3d({
    slug: 'en-package-delivered', cuenta: 'en',
    // Same takes, slowed down with atempo (no new synthesis): at speed 1.12 this script came out at ≈3.6 words/s, over the 2.6–3.2 target.
    voz: { ...VOZ_ELEVEN, en: { ...VOZ_ELEVEN.en, tempo: 0.92, pausaMax: 0.5 } },
    T: { en: { titulo: 'It says delivered and your porch is empty: what your credit card can do', guion: GUION } },
    fijo: () => '<div class="hud i fmt">YOUR RIGHTS</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: SCRIPT + `\nconst FILAS_EN = ${JSON.stringify(FILAS)};\nW3.Y = (${MUNDO_EN.toString()})();\nconst E0 = ${E0T};\nconst E5P = ${E5T};\n` + [['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5A', E5A]].map(([n, f]) => `const ${n} = ${f.toString()};`).join('\n'),
    escenas: ESCENAS, tres: TRES, golpes, cola: 1.9, corte2d: 'seco',
    texto: { en: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
