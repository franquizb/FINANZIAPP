// Formato extenso (≈39 s) · @finanziapp.es (España), en 3D (tres.js + _paquete3d.js + _familia3d.js + _cara3d.js + _reyes3d.js). VÍDEO DE SERVICIO DEL DÍA DEL SORTEO DEL NIÑO: miércoles 6-ene-2027.
// es-no-tires-nino · «No tires tu décimo del Niño. Si acaba en 0, en 1 o en 3, te devuelven los veinte euros.» Se publica en cuanto hay números oficiales, confirmados en dos fuentes.
// TODO sale de la constante SORTEO: guion, voz, subtítulos, cifras en 3D, tabla para la captura, texto y portada. Guion, fuentes y cuentas: guiones/2027-01-es-no-tires-nino.md.
// Qué hacer el día 6, paso a paso: DIA-6.md (carpeta nino6 del taller). Voz: VOZ_ELEVEN (David Martin), sin tocar sus ajustes.
//
// Fuentes (consultadas el 25-dic-2026), por décimo de 20 €:
// - Programa de premios de 2027: 37.922 premios por serie, 770 M€ (el 70 % de 55 series). Cambian las aproximaciones: 1.000 € (primero), 500 € (segundo) y, por primera vez, 310 € (tercero).
//   elDiario.es, 23-12-2026: https://www.eldiario.es/loteria-de-navidad/loteria-nino-2027-fecha-premios-principales-diferencias-sorteo-navidad-pm_1_13754560.amp.html
//   RTVC, lista completa de 2027: https://rtvc.es/loteria-del-nino/premios/ · Demócrata, tabla por décimo de 2027 («Prizes are cumulative») · OKdiario, «La gran novedad de 2027».
// - Reglas (centenas, terminaciones, reintegros, 00000 y 99999): Resolución de 23-12-2009, BOE-A-2009-21099: https://www.boe.es/boe/dias/2009/12/29/pdfs/BOE-A-2009-21099.pdf
// - Una terminación que sale dos veces paga dos veces: en el Niño de 2020 salió dos veces el 967 y Loterías lo confirmó («en ese caso tiene dos premios»).
//   https://diariodeavisos.elespanol.com/canariasenred/confusion-en-las-redes-tras-salir-dos-veces-la-terminacion-967-en-el-sorteo-del-nino/
// - Caducan a los tres meses: 6 de abril (El Debate, 6-1-2026, sobre el Niño de 2026: «hasta el 6 de abril de 2026»). En 2027, martes.
const { VOZ_ELEVEN, VOZ_NARRADOR } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), CAR = require('./_cara3d'), REY = require('./_reyes3d');

// Plan B, si ElevenLabs se queda sin créditos: VOZ_NINO=google (fase-b.sh --voz-google) dice las SIETE frases con la voz de Google de los Reels de antes del 11-dic
// (VOZ_NARRADOR: Charon, español de España). Las siete, para que no se mezclen dos voces. Tempo 1,15 en vez de 1,2: así va a 3,3 palabras/s, como David Martin.
const GOOGLE = process.env.VOZ_NINO === 'google', VOZ_GOOGLE = { es: { ...VOZ_NARRADOR.es, tempo: 1.15 } };

// ▼▼▼ LOS NÚMEROS DEL SORTEO: se rellenan el 6-ene con fase-b.sh (a ceros = sin rellenar) ▼▼▼
const SORTEO = {
  primero: '00000', segundo: '00000', tercero: '00000',
  cuatro: ['0000', '0000'],
  tres: ['000', '000', '000', '000', '000', '000', '000', '000', '000', '000', '000', '000', '000', '000'],
  dos: ['00', '00', '00', '00', '00'],
  reintegros: ['0', '0', '0']
};
// ▲▲▲ Si las de tres o las de cuatro cifras no están confirmadas en dos fuentes, se dejan vacías ([]) y el vídeo no las enseña. ▲▲▲

// Para probar sin tocar la constante: SORTEO_PRUEBA=<nombre de esta lista> o un JSON con los mismos campos. El vídeo lleva entonces un aviso rojo.
const PRUEBAS = {
  ejemplo: { primero: '61947', segundo: '20573', tercero: '84106', cuatro: ['3058', '7721'], tres: ['026', '118', '159', '233', '304', '390', '441', '562', '615', '678', '709', '824', '885', '961'], dos: ['13', '29', '58', '64', '90'], reintegros: ['7', '2', '5'] },
  2026: { primero: '06703', segundo: '45875', tercero: '32615', cuatro: ['3682', '1829'], tres: ['367', '643', '156', '325', '511', '058', '457', '510', '861', '640', '400', '887', '392', '248'], dos: ['27', '54', '37', '44', '94'], reintegros: ['0', '1', '3'] },
  raro1: { primero: '00307', segundo: '99999', tercero: '00000', cuatro: ['0007', '1234'], tres: ['967', '967', '000', '001', '100', '234', '345', '456', '567', '678', '789', '890', '901', '012'], dos: ['07', '80', '15', '15', '00'], reintegros: ['7', '7', '2'] },
  raro2: { primero: '00000', segundo: '00001', tercero: '99999', cuatro: ['0000', '9999'], tres: ['000', '111', '222', '333', '444', '555', '666', '777', '888', '999', '010', '020', '030', '040'], dos: ['01', '11', '88', '90', '08'], reintegros: ['0', '8', '1'] },
  raro3: { primero: '99999', segundo: '11111', tercero: '12399', cuatro: [], tres: [], dos: ['99', '99', '99', '08', '18'], reintegros: ['9', '9', '9'] },
  raro4: { primero: '40080', segundo: '40081', tercero: '40082', cuatro: ['5080', '5080'], tres: ['080', '180', '280', '380', '480', '580', '680', '780', '880', '980', '081', '181', '281', '381'], dos: ['80', '80', '71', '71', '33'], reintegros: ['8', '0', '0'] }
};
const PR = process.env.SORTEO_PRUEBA || '', esPrueba = !!PR, N = !PR ? SORTEO : PRUEBAS[PR] || JSON.parse(PR);
const CEROS = ![N.primero, N.segundo, N.tercero, ...N.cuatro, ...N.tres, ...N.dos, ...N.reintegros].some(x => /[1-9]/.test(x)), RELLENO = !esPrueba && !CEROS;

// ——— ¿están bien copiados? errores: se para todo · avisos: puede ser verdad, pero hay que mirarlo dos veces ———
function revisa(S) {
  const E = [], A = [], cif = (n) => new RegExp('^\\d{' + n + '}$'), rep = (L) => [...new Set(L.filter((x, i) => L.indexOf(x) !== i))];
  [['primero', 'primer premio'], ['segundo', 'segundo premio'], ['tercero', 'tercer premio']].forEach(([k, n]) => { if (!cif(5).test(S[k] || '')) E.push(`${n}: «${S[k]}» no tiene cinco cifras (¿falta un cero delante?)`); });
  [['dos', 2, [5]], ['tres', 3, [14, 0]], ['cuatro', 4, [2, 0]], ['reintegros', 1, [3]]].forEach(([k, n, c]) => { if (!Array.isArray(S[k])) { E.push(`falta la lista «${k}»`); return; } if (!c.includes(S[k].length)) E.push(`${k}: hay ${S[k].length} números y tienen que ser ${c.join(' o ')}`); S[k].forEach(x => { if (!cif(n).test(x)) E.push(`${k}: «${x}» no tiene ${n} cifra${n > 1 ? 's' : ''} (¿falta un cero delante?)`); }); });
  if (E.length) return { E, A };
  if (!S.reintegros.includes(S.primero[4])) E.push(`los reintegros (${S.reintegros.join(', ')}) no llevan el ${S.primero[4]}, que es la última cifra del primer premio (${S.primero}): uno de los dos está mal copiado`);
  if (new Set([S.primero, S.segundo, S.tercero]).size < 3) E.push('dos de los tres primeros premios son iguales');
  ['dos', 'tres', 'cuatro'].forEach(k => rep(S[k]).forEach(x => A.push(`${k}: el ${x} sale dos veces. Puede pasar (en 2020 pasó con el 967), pero míralo en las dos fuentes`)));
  rep(S.reintegros).forEach(x => A.push(`reintegros: el ${x} está repetido. Puede pasar, pero míralo en las dos fuentes`)); if (!S.tres.length) A.push('sin las terminaciones de tres cifras: el vídeo no las enseña'); if (!S.cuatro.length) A.push('sin las de cuatro cifras: el vídeo no las enseña');
  return { E, A };
}
const REV = CEROS ? { E: [], A: [] } : revisa(N);
if (REV.E.length) throw new Error('es-no-tires-nino, SORTEO mal copiado:\n  ✗ ' + REV.E.join('\n  ✗ '));

// ——— premios por décimo de 20 € (programa de 2027) ———
const P = { grandes: [200000, 75000, 25000], cuatro: 350, tres: 100, dos: 40, aprox: [1000, 500, 310], centena: 100, tresUltimas: 100, dosUltimas: 100, reintegro: 20 };
const PROGRAMA = [[1, 2000000], [1, 750000], [1, 250000], [20, 3500], [1400, 1000], [5000, 400], [2, 10000], [2, 5000], [2, 3100], [99 * 3, 1000], [99 * 2, 1000], [999, 1000], [9999, 200], [20000, 200]];
cuadra('programa de 2027: 37.922 premios por serie', PROGRAMA.reduce((a, [n]) => a + n, 0), 37922); cuadra('programa de 2027: 14 M€ por serie, el 70 %', PROGRAMA.reduce((a, [n, v]) => a + n * v, 0), 14000000); cuadra('55 series: 770 M€', 14000000 * 55, 770000000);
cuadra('por décimo: la décima parte', [P.grandes[0] * 10, P.cuatro * 10, P.tres * 10, P.dos * 10, P.aprox[0] * 10, P.aprox[1] * 10, P.aprox[2] * 10, P.reintegro * 10].join(), '2000000,3500,1000,400,10000,5000,3100,200');
cuadra('el sorteo: miércoles 6/1/2027', new Date(Date.UTC(2027, 0, 6)).getUTCDay(), 3); cuadra('último día: martes 6/4/2027', new Date(Date.UTC(2027, 3, 6)).getUTCDay(), 2);
const mod = (n) => String(((n % 100000) + 100000) % 100000).padStart(5, '0');
// todo lo que cobra un décimo: [[concepto, €]…]
function premio(n, S = N) {
  const L = [], G = [S.primero, S.segundo, S.tercero], nom = ['primer premio', 'segundo premio', 'tercer premio'];
  G.forEach((g, i) => { if (n === g) L.push([nom[i], P.grandes[i]]); if (n === mod(+g - 1) || n === mod(+g + 1)) L.push(['anterior o posterior del ' + nom[i], P.aprox[i]]); if (n !== g && n.slice(0, 3) === g.slice(0, 3)) L.push(['centena del ' + nom[i], P.centena]); if (i < 2 && n !== g && n.slice(2) === g.slice(2)) L.push(['tres últimas del ' + nom[i], P.tresUltimas]); });
  if (n !== S.primero && n.slice(3) === S.primero.slice(3)) L.push(['dos últimas del primer premio', P.dosUltimas]); if (n !== S.primero && n[4] === S.primero[4]) L.push(['reintegro', P.reintegro]);
  const extra = S.reintegros.slice(); extra.splice(extra.indexOf(S.primero[4]), 1); extra.forEach(d => { if (n[4] === d) L.push(['reintegro', P.reintegro]); }); S.dos.forEach(d => { if (n.slice(3) === d) L.push(['terminación ' + d, P.dos]); }); S.tres.forEach(d => { if (n.slice(2) === d) L.push(['terminación ' + d, P.tres]); }); S.cuatro.forEach(d => { if (n.slice(1) === d) L.push(['terminación ' + d, P.cuatro]); }); return L;
}
const suma = (L) => L.reduce((a, [, v]) => a + v, 0);
{ const A = PRUEBAS['2026'], B = PRUEBAS.raro2, s = (n, S) => suma(premio(n, S)); cuadra('2026: el 11110 solo recupera los 20 €', s('11110', A), 20); cuadra('2026: el 88803, dos últimas y reintegro', s('88803', A), 120); cuadra('2026: el 88827, solo 40 €', s('88827', A), 40); cuadra('2026: el 11703, tres últimas, dos últimas y reintegro', s('11703', A), 220); cuadra('2026: el 06704, posterior y centena', s('06704', A), 1100); cuadra('2026: el 22222, nada', s('22222', A), 0);
  cuadra('después del 99999 va el 00000', mod(+'99999' + 1), '00000'); cuadra('antes del 00000 va el 99999', mod(+'00000' - 1), '99999'); cuadra('raro2: el 99999 es el tercero y el anterior del 00000', premio('99999', B).map(x => x[0]).slice(0, 2).join(' + '), 'anterior o posterior del primer premio + tercer premio'); }

// ——— la voz: cifras en letra («07» → «cero siete», «00» → «doble cero») ———
const UNI = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'], HASTA29 = ['diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'], DECENAS = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
const enLetra = (t) => t.length === 1 ? UNI[+t] : t === '00' ? 'doble cero' : t[0] === '0' ? 'cero ' + UNI[+t[1]] : +t < 30 ? HASTA29[+t - 10] : DECENAS[+t[0]] + (t[1] === '0' ? '' : ' y ' + UNI[+t[1]]);
[['07', 'cero siete'], ['00', 'doble cero'], ['32', 'treinta y dos'], ['10', 'diez'], ['21', 'veintiuno'], ['30', 'treinta'], ['99', 'noventa y nueve'], ['0', 'cero'], ['8', 'ocho']].forEach(([a, b]) => cuadra('en letra: ' + a, enLetra(a), b));
const V = (t) => `{{${t}|${enLetra(t)}}}`, o_ = (t) => (/^o/.test(enLetra(t)) ? 'u' : 'o'), EUR = { 20: 'veinte', 40: 'cuarenta', 80: 'ochenta', 120: 'ciento veinte', 160: 'ciento sesenta', 200: 'doscientos' }, VECES = { 2: 'dos', 3: 'tres', 4: 'cuatro', 5: 'cinco' }, E_ = (n) => `*{{${n}|${EUR[n]}}}*`;
// Frase 0: las cifras del reintegro, de menor a mayor y sin repetir
const RE = [...new Set(N.reintegros)].sort(), FR0 = `No tires tu *décimo del Niño*. §Si acaba ${RE.map((d, i) => (i ? (i === RE.length - 1 ? ' o ' : ', ') : '') + `en §*${V(d)}*`).join('')}, §te devuelven los §*{{20|veinte}} euros*.`;
// Frase 1: las cinco de dos cifras; si una sale dos veces, paga dos veces
const CUENTA = {}; N.dos.forEach(d => { CUENTA[d] = (CUENTA[d] || 0) + 1; }); const DOS = [], PAGOS = []; let nm = 0;
const FR1 = [1, 2, 3, 4, 5].map(k => [k, Object.keys(CUENTA).filter(d => CUENTA[d] === k).sort()]).filter(([, L]) => L.length).map(([k, L], g) => { const t = L.map((d, i) => { DOS.push({ t: d, m: nm++, v: P.dos * k }); return (i ? (i === L.length - 1 ? ` ${o_(d)} ` : ', ') : '') + `§*${V(d)}*`; }).join(''); PAGOS.push({ m: nm++, v: P.dos * k }); return (g ? 'Y en ' : 'Si acaba en ') + t + ', §' + (g ? '' : 'son ') + E_(P.dos * k) + (k > 1 ? `: ${L.length > 1 ? 'han' : 'ha'} salido ${VECES[k]} veces` : '') + '.'; }).join(' ');
// Frase 2: la terminación del primer premio; si además es una de las cinco, son cien MÁS
const PP = N.primero.slice(3), MAS = N.dos.includes(PP), FR2 = `Y si acaba en §*${V(PP)}*, como el §*primer premio*, §*{{100|cien}}${MAS ? ' más' : ''}*.`;

const GUION = [
  [0, FR0],
  [1, FR1],
  [2, FR2],
  [3, '§Hay más: §*catorce terminaciones* de tres cifras §pagan *cien euros*, §y *dos de cuatro* cifras, §*trescientos cincuenta*. §Míralas en la *lista oficial*.'],
  [4, '§¿Coinciden varias? §*Se suman*.'],
  [5, 'Tienes hasta el §*seis de abril* para cobrarlo.'],
  [6, 'Mándaselo a §*quien juega contigo*. §Y mira §*dos veces* la bolsa §del *papel de regalo*.']
];
// Frases con números: su voz se graba el día 6. Las demás ya están grabadas (no cambies ni una coma). Con la voz de Google (plan B) se graban las siete.
const DEPENDEN = GOOGLE ? GUION.map((_, i) => i) : [0, 1, 2];

// ——— el ejemplo de «se suman»: la terminación del primer premio lleva siempre el reintegro. Si esa cifra está repetida entre los reintegros, se busca otro ejemplo sin dudas ———
const vez = (d) => N.reintegros.filter(x => x === d).length;
const SUMA = (() => { if (vez(PP[1]) === 1) { const L = [100, ...(MAS ? [P.dos * CUENTA[PP]] : []), 20]; return { t: PP, L, total: L.reduce((a, b) => a + b, 0) }; } const q = DOS.find(d => vez(d.t[1]) === 1 && d.t !== PP); if (q) return { t: q.t, L: [q.v, 20], total: q.v + 20 }; return null; })();
if (SUMA && !CEROS) { const n = (() => { for (let i = 0; i < 1000; i++) { const x = mod((311 + i * 7) % 1000 * 100 + +SUMA.t); if (premio(x).every(([c]) => /^(dos últimas|reintegro|terminación \d\d$)/.test(c))) return x; } return null; })(); cuadra('el ejemplo de la suma: ' + SUMA.t, n && suma(premio(n)), SUMA.total); }
// ——— décimos de ejemplo: acaban en una cifra del reintegro y no llevan ningún otro premio ———
const busca = (d, k) => { for (let i = 0; i < 100000; i++) { const n = mod(48210 + k * 13310 + i * 7910).slice(0, 4) + d; if (CEROS || premio(n).every(([c]) => c === 'reintegro')) return n; } throw new Error('sin décimo de ejemplo'); };
const EJ = RE.map((d, i) => busca(d, i)); if (!CEROS) EJ.forEach(n => cuadra('décimo de ejemplo ' + n + ': solo reintegro', premio(n).length > 0 && premio(n).every(([c]) => c === 'reintegro'), true));
const DATOS = { re: RE, ej: EJ, dos: DOS, pagos: PAGOS, pp: PP, mas: MAS, primero: N.primero, tres: N.tres.length ? N.tres.slice().sort() : Array(14).fill('· · ·'), cuatro: N.cuatro.length ? N.cuatro.slice().sort() : ['· · · ·', '· · · ·'], suma: SUMA };
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length, CARACTERES = DEPENDEN.map(i => limpiar(GUION[i][1]).length);

// ——— texto de la publicación ———
const L_ = (xs) => xs.length === 1 ? xs[0] : xs.slice(0, -1).join(', ') + ' ' + (/^(8|11$)/.test(xs[xs.length - 1]) && xs[xs.length - 1].length < 3 ? 'u' : 'o') + ' ' + xs[xs.length - 1], CENT = [...new Set([N.primero, N.segundo, N.tercero].map(x => x.slice(0, 3)))].sort(), TRES_ = [...new Set([N.primero, N.segundo].map(x => x.slice(2)))].sort();
const TEXTO = `No tires tu décimo del Niño${CEROS ? '' : ` si acaba en ${L_(RE)}`}: te devuelven los 20 €. 👑

Míralo con el décimo en la mano (Niño, 6-1-2027, euros por décimo):
• Acaba en ${L_(RE)}: 20 €.
${PAGOS.map((p, g) => `• Acaba en ${L_(DOS.filter(d => d.v === p.v).map(d => d.t))}: ${p.v} €.`).join('\n')}
• Acaba en ${PP}, como el primer premio: 100 €${MAS ? ' más' : ''}.
${N.tres.length ? `• Acaba en ${L_([...new Set(N.tres)].sort())}: 100 €.\n` : ''}${N.cuatro.length ? `• Acaba en ${L_([...new Set(N.cuatro)].sort())}: 350 €.\n` : ''}• Empieza por ${L_(CENT)}, o acaba en ${L_(TRES_)}: 100 €.
• Primer premio, ${N.primero}: 200.000 €. Segundo, ${N.segundo}: 75.000 €. Tercero, ${N.tercero}: 25.000 €.
• El de antes y el de después: 1.000 €, 500 € y 310 €.

Si coinciden varias, se suman.${SUMA ? ` Acabar en ${SUMA.t} son ${SUMA.total} €: ${SUMA.L.join(' + ')}.` : ''}

Tienes hasta el 6 de abril. Los premios de hasta 40.000 € no pagan impuestos.

Comprueba siempre tu número en la lista oficial de Loterías antes de romper nada.

Mándaselo a quien juega contigo. Y mira dos veces la bolsa del papel de regalo.

Contenido educativo, no es asesoramiento financiero.

Fuentes: resultados del sorteo del 6-1-2027 (cotejados en dos medios), programa de premios de 2027 (elDiario.es y RTVC) y BOE-A-2009-21099.

#loteriadelniño #elniño #decimo #reyesmagos #loteria`;
if (!CEROS) cuadra('texto: ≤ 1.900 caracteres', [...TEXTO].length <= 1900, true);
const PORTADA = { titulo: `¿Acaba en ${L_(RE)}? No lo tires`, destacado: `${L_(RE)}?` };

// ——— estilos y capa 2D ———
const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .1em; } .hud.i.fmt.prueba { background: #b91c1c; color: #fff; border-color: #fff; font-size: 34px; top: 146px; } #sub { text-shadow: 0 2px 14px rgba(0,0,0,.95), 0 0 6px rgba(0,0,0,.9); }
  #sub .w.act { background: rgba(6,30,40,.78); } #sub .w.luego { opacity: .62; }
  .vin { background: radial-gradient(140% 90% at 50% 48%, transparent 62%, rgba(40,6,30,.30) 100%), linear-gradient(rgba(38,8,40,.80) 0%, rgba(38,8,40,.60) 18%, rgba(38,8,40,.18) 27%, transparent 33%, transparent 84%, rgba(38,8,40,.42) 100%); }
  .rt { position: absolute; left: 50%; top: 1392px; padding: 11px 32px 16px; border-radius: 22px; background: rgba(9,14,27,.94); border: 4px solid #e2e8f0;
    color: #fff; font-size: 72px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums; box-shadow: 0 12px 44px rgba(0,0,0,.5); text-align: center; }
  .rt.p { font-size: 58px; } .rt.g { font-size: 88px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #ef4444; background: rgba(52,7,10,.95); } .rt.verde { border-color: #4ade80; }
  .rt .am { color: #ffcf5a; } .rt .ro { color: #ff8379; } .rt .ve { color: #6ef0a0; }
  .nota { position: absolute; left: 50%; top: 1500px; font: 700 33px/1.3 ${MONO}; color: #e3e9f5; background: rgba(7,11,22,.86); border-radius: 12px; padding: 8px 18px; opacity: 0; text-align: center; white-space: nowrap; }
  .flash { position: absolute; inset: 0; background: #fff; opacity: 0; }
  #tabla { position: absolute; left: 62px; width: 900px; top: 588px; opacity: 0; visibility: hidden; border-radius: 44px; background: #fffdf6; box-shadow: 0 0 0 12px #ff3f5f, 0 0 0 20px #ffffff, 0 30px 80px rgba(40,0,30,.55); padding: 30px 34px 26px; color: #14233f; font-family: Inter, sans-serif; }
  #tabla h2 { margin: 0 0 4px; font: 900 66px/1 'Inter Display', Inter, sans-serif; letter-spacing: -.035em; white-space: nowrap; } #tabla h2 b { color: #0a8f8c; }
  #tabla .s { font: 700 27px/1.2 Inter, sans-serif; color: #5d6b86; white-space: nowrap; }
  #tabla .f { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-top: 13px; padding: 9px 22px 12px; border-radius: 22px; background: #eaf7f6; transform-origin: 50% 50%; }
  #tabla .f:nth-child(even) { background: #fff1d6; }
  #tabla .q { font: 800 27px/1.1 Inter, sans-serif; color: #4b5a78; }
  #tabla .n { font: 900 64px/1.06 'Inter Display', Inter, sans-serif; letter-spacing: -.015em; font-variant-numeric: tabular-nums; white-space: nowrap; } #tabla .n i, #tabla .m i { font-style: normal; color: #9fb0c8; font-weight: 700; margin: 0 .12em; }
  #tabla .m { font: 900 47px/1.12 'Inter Display', Inter, sans-serif; font-variant-numeric: tabular-nums; letter-spacing: -.015em; white-space: nowrap; }
  #tabla .e { font: 900 72px/1 'Inter Display', Inter, sans-serif; letter-spacing: -.035em; color: #d4183f; white-space: nowrap; }
  #tabla .g { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; margin-top: 13px; } #tabla .g div { border-radius: 22px; background: #14233f; color: #fff; text-align: center; padding: 10px 4px 12px; } #tabla .g small { display: block; font: 800 25px/1.1 Inter, sans-serif; color: #ffcf5a; } #tabla .g b { display: block; font: 900 57px/1.08 'Inter Display', Inter, sans-serif; letter-spacing: -.01em; font-variant-numeric: tabular-nums; } #tabla .g span { font: 800 31px/1.1 Inter, sans-serif; color: #c9d6ee; }
  #tabla .p { margin-top: 15px; padding: 14px 10px 18px; border-radius: 24px; background: #0a8f8c; color: #fff; font: 900 58px/1 'Inter Display', Inter, sans-serif; letter-spacing: -.03em; text-align: center; white-space: nowrap; }
  #tabla .c { margin-top: 12px; font: 700 27px/1.25 Inter, sans-serif; color: #44516c; text-align: center; }
  .cap { position: absolute; right: -26px; top: -52px; padding: 10px 24px 13px; border-radius: 20px; background: #14233f; color: #fff; font: 900 36px/1 Inter, sans-serif; transform: rotate(4deg); box-shadow: 0 8px 24px rgba(0,0,0,.4); }
`;
const rt = (cls, txt, st) => `<div class="rt ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`, nota = (txt, st) => `<div class="nota" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;
const pto = (L) => L.join('<i>·</i>'), T3 = [...new Set(N.tres)].sort(), T4 = [...new Set(N.cuatro)].sort();
const FILAS = `<div class="f"><div><div class="q">Acaba en</div><div class="n">${pto(RE)}</div></div><div class="e">20 €</div></div>`
  + PAGOS.map(p => `<div class="f"><div><div class="q">Acaba en</div><div class="n" style="font-size:${PAGOS.length > 1 ? 56 : 64}px">${pto(DOS.filter(d => d.v === p.v).map(d => d.t))}</div></div><div class="e">${p.v} €</div></div>`).join('')
  + `<div class="f"><div><div class="q">Acaba en</div><div class="m"><span style="color:#d4183f">${PP}</span>${T3.length ? '<i>·</i>' + [pto(T3.slice(0, 4)), pto(T3.slice(4, 9)), pto(T3.slice(9))].filter(Boolean).join('<br>') : ' (como el primer premio)'}</div></div><div class="e">100 €</div></div>`
  + (T4.length ? `<div class="f"><div><div class="q">Acaba en</div><div class="n">${pto(T4)}</div></div><div class="e">350 €</div></div>` : '');
const TABLA2D = `<div id="tabla"><div class="cap">📸 HAZ CAPTURA</div><h2>¿Tiene premio tu <b>décimo</b>?</h2><div class="s">El Niño, 6-1-2027 · euros por décimo de 20 €</div>${FILAS}
  <div class="g">${[['1.º', N.primero, '200.000 €'], ['2.º', N.segundo, '75.000 €'], ['3.º', N.tercero, '25.000 €']].map(([a, b, c]) => `<div><small>${a} PREMIO</small><b>${b}</b><span>${c}</span></div>`).join('')}</div>
  <div class="p">Cobra hasta el 6 de abril</div><div class="c">Los premios se suman. ${T3.length && T4.length ? 'Míralo también' : 'Faltan las de 3 y 4 cifras: míralas'} en la lista oficial.</div></div>`;

const ROTSUMA = rt('amb p', SUMA ? `ACABA EN <span class="am">${SUMA.t}</span>: ${SUMA.L.map(x => x + ' €').join(' + ')}` : 'LOS PREMIOS <span class="am">SE SUMAN</span>', `top:1190px;font-size:${SUMA && SUMA.L.length > 2 ? 48 : 56}px`);
const ESCENAS = [
  { html: () => rt('amb', '¿ACABA ASÍ? <span class="am">20 €</span>', 'top:1452px') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.rt'), s, 1.3, Math.min(Math.max(M[0] - 0.06, 1.92), M[1] - 0.3) + 0.01); el.querySelector('.flash').style.opacity = 0.34 * imp(s, 0.46, 13) * (s >= 0.46 ? 1 : 0); } },
  { html: () => `<div class="flash"></div>`, anim: function (s, e, el) { const M = e.seg[0].marcas; let f = 0; NUM.dos.forEach(d => { if (s >= M[d.m]) f = Math.max(f, 0.35 * imp(s, M[d.m], 12)); }); el.querySelector('.flash').style.opacity = f; } },
  { html: () => rt('amb p', 'PRIMER PREMIO: <span class="am">' + N.primero + '</span>', 'top:1440px') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.rt'), s, M[1]); el.querySelector('.flash').style.opacity = 0.4 * imp(s, M[0], 11) * (s >= M[0] ? 1 : 0); } },
  { html: () => rt('verde p', 'TODAS, EN LA <span class="ve">LISTA OFICIAL</span>', 'top:1500px;font-size:54px'), anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.rt'), s, M[5] + 0.05); } },
  { html: () => ROTSUMA + `<div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.rt'), s, M[1] + 0.08); el.querySelector('.flash').style.opacity = 0.4 * imp(s, M[1], 11) * (s >= M[1] ? 1 : 0); } },
  // el rótulo de la suma sigue 0,75 s; la capa no se funde (si no, parpadea)
  { html: () => ROTSUMA, anim: function (s, e, el) { el.style.opacity = 1; ver(el.querySelector('.rt'), s, -1, TH); } },
  { html: () => rt('amb p', 'MÁNDASELO A <span class="am">QUIEN JUEGA CONTIGO</span>', 'top:1470px;font-size:47px') + rt('roja', '1.ª VEZ: <span class="ro">¡UN CALCETÍN!</span>', 'top:1452px;font-size:58px') + rt('verde', '2.ª VEZ: <span class="ve">¡TU DÉCIMO!</span>', 'top:1452px;font-size:62px') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const q = FINAL(e), r = el.querySelectorAll('.rt'); ver(r[0], s, q.tV + 0.25, q.tB - 0.04); ver(r[1], s, q.t1 + 0.04, q.t2 - 0.1); ver(r[2], s, q.t3 + 0.04, q.tG - 0.04); el.querySelector('.flash').style.opacity = 0.4 * imp(s, q.t3, 11) * (s >= q.t3 ? 1 : 0); } }
];

// ——— ayudas de la página ———
const POSES = `
const NUM = ${JSON.stringify(DATOS)};
const LIENZO = document.getElementById('c3d'), borra = (h, v) => { const a = Math.round(h || 0), b = Math.round(v || 0), f = document.getElementById('bar-f'); if (a < 2 && b < 2) { if (LIENZO.style.filter) LIENZO.style.filter = ''; return; } f.setAttribute('stdDeviation', a + ' ' + b); LIENZO.style.filter = 'url(#bar)'; };
const pico = (s, t0, d) => Math.max(0, 1 - Math.abs(s - t0) / d), cl01 = (x) => Math.max(0, Math.min(1, x)), muelle = (a, k, w) => a < 0 ? 0 : 1 - Math.exp(-a * (k || 9)) * Math.cos(a * (w || 24));
// caras del décimo
const CHILLA = { abre: 1.3, ojoG: 1.2, pup: 0.4, cejaA: 1.4, bw: 0.15, bu: 0.03, bd: 0.14, bt: 0.2, bl: 0.5, bc: 0, camp: 0.9, rubor: 0.8 }, PAVOR = { abre: 1.28, ojoG: 1.16, pup: 0.48, cejaA: 1.1, bw: 0.19, bu: 0.03, bd: 0.075, bt: 0.5, bb: 0.42, bc: -0.012, bo: 0.012, rubor: 0.7 };
const PILLO = { abre: 0.82, enf: 0.2, cejaT: 0.35, cejaA: 0.4, bw: 0.2, bu: 0.002, bd: 0.055, bc: 0.08, bt: 0.75, bx: 0.01, rubor: 0.9 }, FELIZ = { feliz: 1, cejaA: 0.9, bw: 0.21, bu: 0.01, bd: 0.13, bc: 0.06, bt: 0.42, bl: 0.5, rubor: 1 }, OH = { abre: 1.2, ojoG: 1.12, pup: 0.7, cejaA: 1.1, bw: 0.06, bu: 0.03, bd: 0.05, bc: 0, bt: 0, rubor: 0.6 }, PUAJ = { prieto: 1, cejaA: 0.2, bw: 0.14, bu: 0.004, bd: 0.05, bc: -0.05, bl: 0.95, bt: 0, rubor: 0.3 };
const CONTENTO = { abre: 1.05, cejaA: 0.6, bw: 0.2, bu: 0.006, bd: 0.1, bc: 0.07, bt: 0.5, bl: 0.4, rubor: 1 };
// caras de la bolsa
const HAMBRE = { cejaT: 0.95, cejaA: 0.1, enf: 0.55, ojos: 0.95, my: -0.45, lengua: 0.5 }, ATRAGA = { cejaT: -0.5, cejaA: 1.3, enf: 0, ojos: 1.28, ojoG: 1.16, pup: 0.45, my: -0.7, biz: 0.9, lengua: 0.95 };
const CAMG = [[0, 1.24, 4.25], [0, 1.04, 0]];
const ROJOV = W3.X.pulido(0xe0102c, { roughness: 0.32, envMapIntensity: 0.35, emissive: 0xc00420, emissiveIntensity: 0.6 }), AMAV = W3.X.pulido(0xffc21f, { roughness: 0.28, envMapIntensity: 0.5, emissive: 0xd07a00, emissiveIntensity: 0.55 });
const caeF = (k, txt, s, t0, o) => { if (s < t0 - 0.13) return; const u = tramo(s, t0 - 0.13, t0), w = tramo(s, t0, t0 + 0.2), q = s < t0 ? 0 : Math.exp(-(s - t0) * 9), z = s < t0 ? 1 + 2.4 * (1 - u * u) : 1 - 0.13 * Math.sin(w * PI) * (1 - w), g = W3.Y.rot3(k + txt, [[txt, o.mat, 1]], { px: 540, py: 900, d: 3, ancho: 10 }), an = g.userData.an; W3.Y.rot3(k + txt, null, { px: o.px + 12 * q * Math.sin(s * 90), py: o.py + 12 * q * Math.cos(s * 77), d: o.d, ancho: Math.min(o.alto * an, o.max || 9999) * z, rx: -0.5 * (1 - u), ry: 0.14 * Math.sin((s - t0) * 2.1), rz: o.rz || 0 }); };
// el gancho: el décimo, agarrado al labio de la bolsa (s < 0: justo antes del principio; el vídeo acaba y empieza aquí)
const COLG = (s, o) => Object.assign({}, CHILLA, { num: NUM.ej[0], x: 0.02 * Math.sin(s * 13), y: 0.12 + 0.012 * Math.sin(s * 31), z: 0.36, rx: 0.2 + 0.03 * Math.sin(s * 17), esc: 0.66, my: 0.05, mx: 0.12 * Math.sin(s * 9), bo: 0.006 * Math.sin(s * 57), ola: 0.8, olaF: s * 17, curva: -0.12, lado: 0.045 * Math.sin(s * 8.5),
  ti: [0.3, 0.2 + 0.09 * Math.sin(s * 19), -0.72, 1.5], td: [-0.3, 0.2 - 0.09 * Math.sin(s * 19), -0.72, 1.5], cor: [0, 0.03 * Math.abs(Math.sin(s * 15)), -0.03, -0.1, 0, 0.06 * Math.sin(s * 23)], mundo: { mi: [0.56, 0.3, 0.27], md: [-0.56, 0.3, 0.27] }, ci: [1, 0.3, 0.2], cd: [-1, 0.3, 0.2], di: [-0.25, -0.75, -0.5], dd: [0.25, -0.75, -0.5], pi: [0, -0.4, -1], pd: [0, -0.4, -1], fi: 0.75, fd: 0.75 }, o);
const GANCHO = function (t, s, W, X, F, K, Y, C, sh, o) {
  o = o || {}; Y.luzSala(); X.sombra(3.4, 0, 1, 0); camara(W, C, sh); Y.sala({ ventana: [-2.05, 3.0, 0.8], arbol: [2.15, -2.3, 0.95] }); const k = o.k == null ? 1 : o.k;
  Y.bolsa(Object.assign({ x: 0, y: 0.85, z: 0, t: s, abre: 0.97 + 0.03 * Math.sin(s * 21) }, HAMBRE, o.bol)); Y.remolino(s + 20, { P: [0, 0.85, 0], n: 52, k }); Y.monton([-1.5, 0, 0.5], { an: 0.5, fo: 0.5, al: 0.45, n: 16, hojas: 5, cintas: 2, esc: 0.2, sem: 1 }); Y.monton([1.5, 0, 0.5], { an: 0.5, fo: 0.5, al: 0.45, n: 16, hojas: 5, cintas: 2, esc: 0.2, sem: 2 });
  if (!o.sinDec) Y.dec(0, COLG(s, o.pose));
};
// la tabla para la captura: vive en la capa fija para que no parpadee al pasar de la escena 5 a la 6
const tablaV = (k, s, e) => { const T = document.getElementById('tabla'); let p = 0, f = 9; if (k === 5) { p = rebote(tramo(s, TH, TH + 0.24)); f = s - TH; } else if (k === 6) { const q = FINAL(e); p = 1 - tramo(s, q.tV - 0.16, q.tV - 0.02); } T.style.visibility = p > 0.001 ? 'visible' : 'hidden'; T.style.opacity = Math.min(1, p * 1.6); T.style.transform = 'translateY(' + (k === 6 ? -140 * (1 - p) : 80 * (1 - p)) + 'px) scale(' + (0.86 + 0.14 * p) + ')'; if (p > 0) [...T.querySelectorAll('.f, .g, .p')].forEach((n, i) => { const u = rebote(tramo(f, 0.06 + i * 0.05, 0.24 + i * 0.05)); n.style.opacity = Math.min(1, u * 1.5); n.style.transform = 'scale(' + (0.8 + 0.2 * u) + ')'; }); };
// instantes de la última escena: tV vuelve la voz (tirón) · tB la bolsa · t1 sale el calcetín · t2 mete la mano otra vez · t3 sale el décimo · tG la bolsa vuelve a tragar (empalma)
const FINAL = (e) => { const M = e.seg[0].marcas, D = e.fin - e.ini, tV = e.seg[0].ini, tB = M[1] - 0.3, t1 = Math.max(M[2] + 0.35, tB + 0.8); return { D, tV, tB, t1, t2: t1 + 0.62, t3: Math.max(M[3] + 0.74, t1 + 1.4), tG: D - 0.95 }; };
// la suma sigue a la vista al empezar la escena 5 (0,75 s más); después, la tabla
const TH = 0.75;
`;

// 0 · Gancho: 0,00 la bolsa traga y el décimo se agarra al labio · 0,46 ¡NO LO TIRES!, atravesado en la boca · 1,18 los tres décimos se dan la vuelta: sus tres últimas cifras, de oro, en la espalda · «si acaba en»: los tres zapatos
const E0 = function (t, s, e, W, X, F, K, Y) {
  const M = e.seg[0].marcas, nR = NUM.re.length, D = e.fin - e.ini - 0.3, TN = 0.46, tG = 1.18, tC = Math.min(Math.max(M[0] - 0.06, 1.92), M[1] - 0.3), tD = M[nR + 1], tV = M[nR + 2]; borra(0, 0);
  if (s < tG) {   // ——— la bolsa y el rótulo
    const a = s - TN, ya = a >= 0, muerde = ya ? 0.13 * Math.exp(-Math.pow((a - 0.42) / 0.07, 2)) + 0.13 * Math.exp(-Math.pow((a - 0.62) / 0.06, 2)) : 0, ab = ya ? 0.86 + 0.2 * Math.exp(-a * 7) * Math.cos(a * 20) - muerde : 0.98 - 0.3 * suave(tramo(s, 0.14, TN - 0.04)) + 0.02 * Math.sin(s * 40);
    const C = via(s, [[0, ...CAMG], [TN, [0, 1.2, 4.0], [0, 1.02, 0], 'r'], [TN + 0.1, [0.05, 1.22, 4.5], [0, 1.04, 0], 'g'], [tG, [-0.05, 1.2, 4.2], [0, 1.0, 0], 'r']]);
    GANCHO(t, s, W, X, F, K, Y, C, sacude(s, [[TN, 0.16], [TN + 0.42, 0.04], [TN + 0.62, 0.04]]), { k: ya ? 1 - tramo(a, 0, 0.35) : 1, bol: ya ? Object.assign({}, ATRAGA, { abre: ab, biz: 0.9 * tramo(a, 0, 0.1), ojos: 1.28 - 0.5 * muerde * 6, lengua: 0.7 + 0.3 * Math.exp(-a * 5) }) : { abre: ab },
      pose: ya ? Object.assign({}, a < 0.3 ? CHILLA : CONTENTO, { y: 0.12 + 0.4 * sale(tramo(a, 0, 0.12)) + 0.05 * Math.sin(a * 24) * Math.exp(-a * 5), my: a < 0.34 ? -0.75 : 0.1, mx: 0, ola: 0.8 * Math.exp(-a * 6), curva: -0.12 * (1 - tramo(a, 0, 0.2)), cor: [0, 0.4 * Math.sin(Math.PI * tramo(a, 0, 0.42)), 0, -0.4 * Math.sin(Math.PI * tramo(a, 0, 0.42)), 0, 0.2 * Math.sin(a * 11) * Math.exp(-a * 3)] }) : { } });
    if (s > TN - 0.13) { const u = tramo(s, TN - 0.13, TN), k = ya ? 1 - 0.13 * Math.sin(tramo(a, 0, 0.2) * PI) * (1 - tramo(a, 0, 0.2)) : 1 + 2.4 * (1 - u * u); Y.rot3('no', [['¡NO LO', ROJOV, 0.86], ['TIRES!', ROJOV, 1.16]], { px: 540 + 10 * Math.exp(-Math.max(0, a) * 9) * Math.sin(s * 90) * (ya ? 1 : 0), py: 1318 - 260 * (1 - u), d: 2.7, ancho: 850 * k, rx: -0.5 * (1 - u), ry: 0.1 * Math.sin(a * 2.3), rz: -0.035 + 0.02 * Math.sin(a * 18) * Math.exp(-Math.max(0, a) * 5) }); }
    [-1, 1].forEach(k => F.humo(s, TN, [0.62 * k, 0.45, 0.8, 1], 0.6, 13)); F.chispas(s, TN, [0, 0.75, 1.0], 1.2, 24);
  } else if (s < tC) {   // ——— la torre de décimos, de espaldas
    const a = s - tG, G = (d) => suave(tramo(a, 0.05 + d, 0.27 + d)), y2 = nR > 1, U = [0.08, 0, 0.05]; Y.luzSala(); X.sombra(3.4, 0, 1.2, 0); camara(W, via(s, [[tG, [0, 1.35, 5.1], [0, 1.24, 0]], [tG + 0.12, [0, 1.3, 4.45], [0, 1.2, 0], 'g'], [tC, [0, 1.28, 4.1], [0, 1.17, 0], 'r']]), sacude(s, [[tG + 0.3, 0.05]])); Y.sala({ ventana: [-2.05, 3.0, 0.8], arbol: [2.15, -2.3, 0.95] }); Y.monton([0, 0, -1.5], { an: 2.1, fo: 0.5, al: 0.8, n: 46, hojas: 12, cintas: 5, esc: 0.24, sem: 3 });
    const gu = (d) => { const u = G(d); return { ry: PI * u + (u >= 1 ? 0.09 * Math.sin((s - tG) * 7) : 0), aplasta: 1 + 0.1 * Math.sin(PI * tramo(a, 0.27 + d, 0.42 + d)), dorE: rebote(tramo(a, 0.16 + d, 0.4 + d)) }; }, base = Object.assign({}, PILLO, { x: 0, y: 0, z: 0, esc: 0.98, alto: 0.17, num: NUM.ej[nR - 1], dorso: NUM.re[nR - 1], mi: [0.86, 0.98 - 0.02 * Math.sin(s * 9), 0.02], md: [-0.86, 0.98 - 0.02 * Math.sin(s * 9), 0.02], di: [0, 0.2, 1], dd: [0, 0.2, 1], pi: [0, 1, 0], pd: [0, 1, 0], ci: [1, -0.5, 0], cd: [-1, -0.5, 0], fi: 0, fd: 0 }, gu(U[0])); Y.dec(0, base);
    if (y2) (nR > 2 ? [[1, -0.5, 0], [2, 0.5, 1]] : [[1, 0, 0]]).forEach(([q, x, r], i) => { const g = gu(U[1 + i]); Y.dec(q, Object.assign({}, FELIZ, { x, y: 1.32 + 0.015 * Math.sin(s * 9), z: 0.0, esc: 0.76, alto: 0.12, num: NUM.ej[r], dorso: NUM.re[r], ti: [0.2, 0, 0.05, 0], td: [-0.2, 0, 0.05, 0], mi: [0.75, 1.15 + 0.06 * Math.sin(s * 15), 0.05], md: [-0.75, 1.15 - 0.06 * Math.sin(s * 15), 0.05], di: [0.2, 1, 0], dd: [-0.2, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0 }, g, { ry: -g.ry })); });
    [[0, 0.62, 0.1], ...(nR > 2 ? [[-0.5, 1.8, 0], [0.5, 1.8, 0.05]] : nR > 1 ? [[0, 1.8, 0]] : [])].forEach(([x, y, d]) => { F.chispas(s, tG + 0.3 + d, [x, y, 0.35], 0.9, 14); X.halo({ x, y, z: -0.5, esc: 2.3, op: 0.8 * imp(s, tG + 0.3 + d, 4) * (s > tG + 0.3 + d ? 1 : 0), color: 0xffe08a }); });
  } else {   // ——— los zapatos en la ventana
    const nZ = nR, XX = nZ > 2 ? [-0.98, 0, 0.98] : nZ > 1 ? [-0.62, 0.62] : [0], iR = nZ > 2 ? 1 : nZ - 1, a = s - tC, ZE = nZ > 2 ? 0.95 : 1.25, tE = tV - 0.02; Y.luzSala({ sol: 1.45, cal: [1.2, 0.6, 2.6, 2.4, 0xffd9a0], fondo: 0xffc08a }); X.sombra(3.4, 0, 1, 0); borra(26 * pico(s, tC, 0.09), 0);
    camara(W, via(s, [[tC, [0.35, 1.1, 5.5], [0.05, 1.0, 0]], [M[1], [-0.12, 1.3, 6.2], [-0.04, 1.22, 0]], [tD, [0.14, 1.34, 6.5], [0.02, 1.24, 0]], [tE, [0, 1.3, 6.25], [0, 1.22, 0]], [tE + 0.1, [0, 1.34, 6.75], [0, 1.24, 0], 'g'], [D + 0.3, [0, 1.32, 6.4], [0, 1.22, 0], 'r']]), sacude(s, [[tE, 0.12], ...NUM.re.map((_, i) => [M[1 + i], 0.05])])); Y.sala({ repisa: true, ventana: [0, 2.2, 1.45, -1.35], haz: 0 });
    const asp = suave(tramo(s, tD, tE - 0.03)) * (s < tE ? 1 : 0), est = s >= tE ? 1 : 0, ae = s - tE;
    NUM.re.forEach((c, i) => { const r = s - M[1 + i], ya = r >= 0, H = Y.elZap(i).H * ZE, u = ya ? muelle(r, 8, 21) : 0, tiem = !ya ? 0.05 * Math.sin(s * 46 + i * 2) * tramo(s, M[1 + i] - 0.5, M[1 + i]) : 0, sq = 1 - (ya ? 0.2 * Math.exp(-r * 9) * Math.cos(r * 22) : 0) + 0.12 * asp - (est ? 0.24 * Math.exp(-ae * 7) * Math.cos(ae * 20) : 0);
      const cara = est ? (ae < 0.5 ? { prieto: 1, bw: 0.13, bu: 0.05, bd: 0.08, bl: 0.5, cejaA: 0.2, rubor: 0.6 } : { abre: 1.05, my: 0.2, bw: 0.13, bu: 0.004, bd: 0.05, bc: 0.05, bt: 0.5, cejaA: 0.7, rubor: 0.8 }) : asp > 0.05 ? { abre: 0.55, my: 0.5, bw: 0.045, bu: 0.02, bd: 0.03, cejaA: 1.1, cejaT: -0.4, rubor: 0.7 } : ya ? { abre: 1.1, my: 0.75, bw: 0.12, bu: 0.004, bd: 0.05, bc: 0.045, bt: 0.45, cejaA: 0.8, rubor: 0.7 } : { abre: 1.0, mx: 0.35 * Math.sin(s * 4 + i), my: 0.2, bw: 0.07, bu: 0.002, bd: 0.004, bc: 0.02, cejaA: 0.3 };
      Y.zapato(i, Object.assign({ x: XX[i], y: 0, z: 0.25 + (est ? 0.1 * Math.exp(-ae * 6) : 0), esc: ZE, ry: tiem * 2 + 0.1 * (XX[i] < 0 ? 1 : XX[i] > 0 ? -1 : 0), aplasta: sq, incl: -0.16 * asp + (est ? 0.24 * Math.exp(-ae * 6) : 0), lado: tiem }, cara));
      const y0 = H - 0.75, y1 = H + 0.52 + (est ? 0.12 * Math.sin(ae * 16) * Math.exp(-ae * 4) : 0) + 0.025 * Math.sin(s * 3 + i); if (ya) { Y.num('z' + i, c, Y.ORO, { x: XX[i], y: y0 + (y1 - y0) * u, z: -0.05 * ZE, esc: 0.95 * Math.min(1, 0.35 + r * 9), ry: 0.22 * Math.sin(r * 5) * Math.exp(-r * 1.2) }, { filo: 42 }); X.halo({ x: XX[i], y: H + 0.55, z: -0.5, esc: 2.6, op: 0.9 * Math.exp(-r * 3.5), color: 0xffe08a }); F.chispas(s, M[1 + i], [XX[i], H + 0.5, 0.4], 1.0, 16); }
      if (i === iR) { const o = { x: XX[i], z: -0.12, esc: 0.44, num: NUM.ej[i], ti: [0.24, 0.12, 0.42, -1.2], td: [-0.24, 0.12, 0.42, -1.2], alto: 0.16 }; if (!ya) Y.dec(0, Object.assign(o, { abre: 1.1, mx: 0.8 * Math.sin(s * 3.2), my: 0.1, bw: 0.12, bc: 0.05, bd: 0.02, cejaA: 0.9 }, { y: H - 0.33 + 0.03 * Math.sin(s * 9), mi: [0.55, 0.55, 0.25], md: [-0.55, 0.55, 0.25], di: [0, -0.2, 1], dd: [0, -0.2, 1] }));
        else { const yT = y0 + (y1 - y0) * u + 0.43; Y.dec(0, Object.assign(o, r < 0.35 ? CHILLA : est ? FELIZ : CONTENTO, { y: yT + 0.32 * Math.sin(PI * tramo(r, 0.03, 0.4)), rz: 0.2 * Math.sin(r * 9) * Math.exp(-r * 2.2), mi: [0.8, est || r < 0.5 ? 1.25 : 0.5, 0.1], md: [-0.8, est || r < 0.5 ? 1.25 : 0.5, 0.1], di: [0.2, 1, 0], dd: [-0.2, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0, mx: est ? 0 : 0.5 * Math.sin(s * 4), my: -0.4, ola: 0.4, olaF: s * 9 })); } }
      if (est) for (let j = 0; j < 5; j++) { const r1 = (q) => K.rd(i * 9 + j, q), b = ae - 0.03 * j; if (b < 0) continue; const vx = 2.2 * (r1(1) - 0.5) - XX[i] * 0.35, vy = 3.0 + 2.6 * r1(2), vz = 2.0 + 1.6 * r1(3), y = 0.35 + vy * b - 2.9 * b * b; if (y < -0.6) continue; Y.billete(XX[i] + vx * b, y, 1.05 + vz * b * 0.55, { esc: 0.62 * Math.min(1, b * 9 + 0.2), rx: 1.6 * Math.sin(b * 4 + j), ry: 0.8 * Math.sin(b * 5 + i), rz: b * 3 * (r1(4) - 0.5) + r1(5) - 0.5 }); } if (est) F.humo(s, tE, [XX[i], 0.3, 1.0], 0.45, 9); });
    caeF('e20', '20 €', s, tE + 0.12, { px: 540, py: 1512, d: 3.0, alto: 225, max: 900, mat: Y.ORO, rz: 0.02 });
  }
};

// 1 · Cinco regalos: el décimo cae sobre cada tapa, ¡pum!, y salta al siguiente
const E1 = function (t, s, e, W, X, F, K, Y) {
  const M = e.seg[0].marcas, D = e.fin - e.ini - 0.3, L = NUM.dos, n = L.length, BX = [[-1.12, -0.85], [0, -1.05], [1.12, -0.85], [-0.8, 0.5], [0.8, 0.5]], AL = [1.75, 1.95, 1.75, 0.82, 0.82], tm = L.map(d => M[d.m]), P1 = NUM.pagos.map(p => ({ t: M[p.m], v: p.v })), tW = P1[P1.length - 1].t - 0.12; borra(0, 0);
  Y.luzSala({ fondo: 0x58c6d6 }); X.sombra(4.2, 0, 1, 0); const C = [[0, [-0.9, 1.5, 4.4], [-1.05, 1.25, -0.8]]]; L.forEach((d, i) => { const [x, z] = BX[i], y = AL[i] + 0.5, fr = i > 2; C.push([Math.max(0.05, tm[i] - (i ? 0.12 : 0.02)), [x * 0.92, y - 0.02, z + 3.5], [x, y - 0.26, z], 'g']); const sig = i < n - 1 ? tm[i + 1] - 0.24 : tW - 0.04; if (sig > tm[i] + 0.12) C.push([sig, [x * 0.86, y + 0.05, z + (fr ? 3.1 : 3.05)], [x, y - 0.24, z], 'r']); }); C.push([tW + 0.14, [0, 1.95, 7.1], [0, 1.42, -0.2], 'g']); C.push([D + 0.3, [0, 1.85, 6.5], [0, 1.4, -0.2], 'r']);
  let bl = 0; L.forEach((d, i) => { if (i) bl = Math.max(bl, 26 * pico(s, tm[i] - 0.18, 0.09)); }); borra(bl, 0); camara(W, via(s, C), sacude(s, [...tm.map(x => [x, 0.08]), ...P1.map(p => [p.t + 0.02, 0.12])])); Y.sala({ pared: 0x47c3d3, ventana: null, arbol: [2.1, -2.35, 1.05] }); Y.monton([-2.0, 0, -0.4], { an: 0.6, fo: 0.8, al: 0.6, n: 18, hojas: 5, cintas: 3, esc: 0.24, sem: 5 }); Y.monton([2.0, 0, 0.1], { an: 0.6, fo: 0.8, al: 0.6, n: 18, hojas: 5, cintas: 3, esc: 0.24, sem: 6 });
  for (let i = 0; i < 5; i++) { const [x, z] = BX[i], d = L[i], r = d ? s - tm[i] : -9, ya = r >= 0, fin = s >= tW; const q = ya ? muelle(r, 6.5, 19) : 0; Y.regalo(i, { x, y: 0, z, ry: [0.12, 0, -0.12, 0.16, -0.16][i], esc: 1, txt: d ? d.t : '', m: q, alto: AL[i], bal: ya ? 0.2 * Math.sin(r * 9) * Math.exp(-r * 1.6) + 0.03 * Math.sin(s * 3 + i) : 0, aplasta: ya ? 1 - 0.22 * Math.exp(-r * 9) * Math.cos(r * 24) : 1 + 0.03 * Math.sin(s * 30 + i * 2) * tramo(s, tm[i] - 0.4 || 9, tm[i] || 10), tapa: ya ? [(i % 2 ? 1 : -1) * 1.7 * r, 0.74 + 5.4 * r - 5.2 * r * r, -0.5 * r, -5 * r, 3 * r, (i % 2 ? 5 : -5) * r] : null, sinTapa: ya && r > 1.0, escS: fin ? 1 + 0.06 * Math.max(0, Math.sin((s - tW) * 11 + i)) : 1 });
    if (ya) { F.confeti(s, tm[i], [x, 0.9, z], 1.15, 24, 1.3); F.chispas(s, tm[i], [x, AL[i] + 0.5, z + 0.35], 1.2, 18); F.humo(s, tm[i], [x, 0.8, z + 0.3], 0.6, 8); } }
  // el décimo, de tapa en tapa
  const sitio = (i) => [BX[i][0], 0.93, BX[i][1] + 0.05], salto = (A, B, u, h) => [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u + 4 * h * u * (1 - u), A[2] + (B[2] - A[2]) * u]; let P, pose, giro = 0, ap = 1, eD = 0.5; const t0 = tm[0] - 0.05;
  if (s < t0) { const u = tramo(s, 0, t0); P = salto([-1.75, 2.25, 0.3], sitio(0), u, 0.5); giro = -5 * (1 - u); pose = CHILLA; } else { let i = 0; while (i < n - 1 && s >= tm[i + 1] - 0.05) i++; const A = sitio(i); if (i < n - 1) { const u = tramo(s, tm[i] + 0.02, tm[i + 1] - 0.05); P = salto(A, sitio(i + 1), u, 1.5); giro = (i % 2 ? 1 : -1) * 6.283 * suave(u); pose = u < 0.75 ? CHILLA : PAVOR; ap = 1 - 0.3 * Math.exp(-Math.max(0, s - tm[i] + 0.05) * 14); } else { const u = tramo(s, tm[i] + 0.02, tW + 0.3), B = [0, 0.7, 1.6]; P = salto(A, B, u, 1.75); P[2] = A[2] - 0.35 + (B[2] - A[2] + 0.35) * u * u * u; eD = 0.5 - 0.15 * u; giro = 6.283 * suave(u); pose = u < 0.9 ? CHILLA : FELIZ; if (u >= 1) { const a = s - tW - 0.3; ap = 1 - 0.28 * Math.exp(-a * 9) * Math.cos(a * 24); P[1] += 0.16 * Math.abs(Math.sin(a * 8)) * (a > 0.25 ? 1 : 0); } } }
  Y.dec(0, Object.assign({}, pose, { num: NUM.ej[0], x: P[0], y: P[1], z: P[2], rz: giro, esc: eD, aplasta: ap, mi: [0.72, 1.05 + 0.12 * Math.sin(s * 21), 0.05], md: [-0.72, 1.05 - 0.12 * Math.sin(s * 21), 0.05], di: [0.3, 1, 0], dd: [-0.3, 1, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0, ola: 0.6, olaF: s * 14, cor: [0, 0.05 * Math.abs(Math.sin(s * 9)), 0, 0, 0, 0.1 * Math.sin(s * 13)] }));
  P1.forEach((p, i) => { const fin = i < P1.length - 1 ? M[NUM.pagos[i].m + 1] - 0.16 : 99; if (s < fin) caeF('p' + i, p.v + ' €', s, p.t + 0.04, { px: 540, py: i === P1.length - 1 ? 1405 : 1400, d: 3.0, alto: 270, max: 900, mat: Y.ORO, rz: -0.03 }); }); F.confeti(s, tW + 0.16, [0, 1.4, 1.2], 1.6, 60, 1.8);
};

// 2 · El roscón se parte y sale la sorpresa: la terminación del primer premio
const E2 = function (t, s, e, W, X, F, K, Y) {
  const M = e.seg[0].marcas, D = e.fin - e.ini - 0.3, tP = M[0], tC = M[2]; borra(20 * pico(s, 0, 0.07), 0); const a = s - tP, ya = a >= 0, tira = suave(tramo(s, 0.15, tP)), ab = ya ? 0.62 * sale(tramo(a, 0, 0.16)) + 0.05 * Math.sin(a * 22) * Math.exp(-a * 5) : 0.05 * tira + 0.012 * Math.sin(s * 50) * tira;
  Y.luzSala({ hemi: 0.95, sol: 1.3, fondo: 0x8f6be0, suelo: 0xffffff, cal: [1.0, 0, 3, 2.5, 0xffd9a0] }); X.sombra(3.2, 0, 0.5, 0); camara(W, via(s, [[0, [0.55, 2.7, 5.5], [0, 0.74, 0]], [tP - 0.05, [0.1, 2.5, 5.1], [0, 0.7, 0], 'r'], [tP + 0.1, [0, 2.8, 6.0], [0, 0.9, 0], 'g'], [tC, [-0.15, 2.6, 5.7], [0, 0.92, 0], 'r'], [tC + 0.1, [-0.15, 2.65, 6.0], [0, 0.92, 0], 'g'], [D + 0.3, [-0.1, 2.55, 5.7], [0, 0.9, 0], 'r']]), sacude(s, [[tP, 0.12], [tC, 0.12]])); Y.sala({ pared: 0x9a78ee, ventana: null, suelo: false, alfombra: false }); Y.mesaR({ y: 0 });
  Y.roscon(0, { x: -ab, y: 0.12, z: 0, rz: 0.12 * Math.min(1, ab * 2), ry: 0, esc: 0.84 }); Y.roscon(1, { x: ab, y: 0.12, z: 0, rz: -0.12 * Math.min(1, ab * 2), ry: 0, esc: 0.84 });
  [0, 1].forEach(i => { const k = i ? 1 : -1, x = k * (0.86 + ab), suel = ya ? suave(tramo(a, 0.35, 0.6)) : 0; Y.mano(i, { S: [k * (2.9 + suel), 0.9, 3.4], H: [x + k * (0.12 + 1.6 * suel), 0.9 + 0.3 * suel, 0.62 + 0.5 * suel], codo: [k, 0.8, 0.2], dedos: [-k * 0.55, -0.45, -0.7], palma: [-k * 0.3, -1, 0.2], puno: 0.5, L: 3.7, k: 1.55 }); });
  // la sorpresa: las dos cifras, de oro, con su corona de juguete
  if (ya) { const u = muelle(a, 6, 17), y = 0.2 + 1.12 * u + 0.55 * Math.sin(PI * tramo(a, 0, 0.4)); Y.num('pp', NUM.pp, Y.ORO, { x: 0, y, z: 0.15, esc: 1.0 * Math.min(1, 0.3 + a * 8), ry: 6.283 * (1 - sale(tramo(a, 0, 0.5))) + 0.12 * Math.sin(s * 3), rx: -0.1 }, { filo: 40 }); X.halo({ x: 0, y: 1.3, z: -0.9, esc: 4.2, op: 0.42 * Math.exp(-a * 1.6) + 0.2, color: 0xfff0b0 }); F.humo(s, tP, [0, 0.7, 0.4], 1.1, 26, [0, 0.8], 0.8); F.chispas(s, tP, [0, 1.3, 0.7], 1.5, 26); F.confeti(s, tP, [0, 0.8, 0.2], 1.2, 40, 1.8); F.confeti(s, tC, [0, 1.6, 0.4], 1.5, 60, 1.8); }
  // el décimo asoma por detrás: tapa su corona, que también es un roscón
  const mira = ya ? 0 : 1, sal = 0.14 * Math.abs(Math.sin(s * 8)) * (s > tC ? 1 : 0); Y.dec(0, Object.assign({}, s > tC ? FELIZ : ya ? (a < 0.5 ? CHILLA : CONTENTO) : PAVOR, { num: NUM.ej[0], x: -0.98 - 0.24 * (ya ? sale(tramo(a, 0, 0.3)) : 0) + 0.02 * mira * Math.sin(s * 38), y: 0.34 + sal, z: -1.7, esc: 0.92, ry: 0.22, lado: 0.06 * Math.sin(s * 5), my: ya ? 0.1 : -0.6, mx: 0.45, mi: ya ? [0.8, 0.9 + 0.1 * Math.sin(s * 14), 0.2] : [0.36, 1.14, 0.3], md: ya ? [-0.8, 0.9, 0.2] : [-0.36, 1.14, 0.3], di: ya ? [0.2, 1, 0] : [-0.8, 0.5, 0], dd: ya ? [-0.2, 1, 0] : [0.8, 0.5, 0], pi: ya ? [0, 0, 1] : [0, -0.5, -1], pd: ya ? [0, 0, 1] : [0, -0.5, -1], fi: 0.1, fd: 0.1 }));
  caeF('c100', (NUM.mas ? '+' : '') + '100 €', s, tC + 0.03, { px: 540, py: 1262, d: 3.0, alto: 250, max: 930, mat: Y.ORO, rz: 0.03 });
};

// 3 · La bolsa se ha tragado las bolas: hipo… y las suelta todas, cada una a su sitio
const E3 = function (t, s, e, W, X, F, K, Y) {
  const M = e.seg[0].marcas, D = e.fin - e.ini - 0.3, t1 = M[1] - 0.05, tP = M[2], t2 = M[3] - 0.05, tV = M[4], tL = M[5]; borra(22 * pico(s, 0, 0.07), 0); const a = s - t1, ya = a >= 0, paso = Math.min(0.095, (tP - t1 - 0.25) / 14), hipo = Math.max(imp(s, 0.18, 12) * (s > 0.18 ? 1 : 0), imp(s, t1 - 0.34, 12) * (s > t1 - 0.34 ? 1 : 0));
  Y.luzSala({ fondo: 0xffa24d }); X.sombra(3.6, 0, 1, 0); const C = via(s, [[0, [0.5, 1.35, 3.9], [0.04, 1.12, 0]], [t1 - 0.05, [0.1, 1.3, 3.5], [0, 1.12, 0], 'r'], [t1 + 0.14, [0, 1.42, 4.75], [0, 1.24, 0], 'g'], [t2 - 0.08, [-0.1, 1.42, 4.5], [0, 1.24, 0], 'r'], [t2 + 0.1, [0, 1.42, 4.75], [0, 1.24, 0], 'g'], [D + 0.3, [0.05, 1.42, 4.45], [0, 1.24, 0], 'r']]); camara(W, C, sacude(s, [[t1, 0.09], [t2 + 0.12, 0.1], [t2 + 0.32, 0.1], [tV, 0.08]]));
  Y.sala({ pared: 0xff9d57, ventana: null, arbol: [2.3, -2.4, 1] }); Y.monton([-1.6, 0, -0.3], { an: 0.6, fo: 0.6, al: 0.5, n: 16, hojas: 5, cintas: 2, esc: 0.22, sem: 7 }); Y.monton([1.6, 0, -0.3], { an: 0.6, fo: 0.6, al: 0.5, n: 16, hojas: 5, cintas: 2, esc: 0.22, sem: 8 });
  const sop = ya ? Math.max(1 - tramo(s, t1 + 14 * paso, t1 + 14 * paso + 0.3), pico(s, t2 + 0.05, 0.3)) : 0; Y.bolsa(Object.assign({}, ATRAGA, { x: 0, y: 0.85, z: ya ? -0.5 : 0.1, t: s, abre: ya ? 0.16 + 0.62 * sop : 0.03 + 0.05 * hipo, infla: ya ? 0.25 * sop : 0.95 + 0.25 * hipo + 0.04 * Math.sin(s * 23), hx: ya ? 0.95 : 0.62, biz: ya ? 0.4 + 0.5 * sop : 1, my: ya ? 0.5 : 0.1, lengua: ya ? 0.5 : 0, aplasta: 1 + 0.1 * hipo, ojos: ya ? 1.25 : 1.3, ojoG: 1.12 + 0.12 * hipo }));
  // catorce bolas de tres cifras: 5 + 5 + 4
  const Z = 1.0, d0 = C[0][2] - Z, B0 = [0, 0.95, -0.1]; NUM.tres.forEach((c, i) => { const ti = t1 + i * paso, r = s - ti; if (r < 0) return; const f = Math.floor(i / 5), col = i % 5, nf = f < 2 ? 5 : 4, px = 540 + (col - (nf - 1) / 2) * 200, py = 588 + f * 202, Q = X.enPantalla(px, py, 3.55), u = sale(tramo(r, 0, 0.34)), h = 0.5 * Math.sin(PI * tramo(r, 0, 0.34)); const bo = r > 0.34 ? 0.05 * Math.exp(-(r - 0.34) * 8) * Math.sin((r - 0.34) * 30) : 0, la = s > tP ? 0.05 * Math.max(0, Math.sin((s - tP) * 6 - i * 0.45)) * (1 - tramo(s, tP + 1.2, tP + 1.5)) : 0;
    Y.bola('t' + i, c, i, { x: B0[0] + (Q[0] - B0[0]) * u, y: B0[1] + (Q[1] - B0[1]) * u + h + bo, z: B0[2] + (Q[2] - B0[2]) * u, esc: 0.158 * (0.4 + 0.6 * u) * (1 + la), ry: 9 * (1 - u) + 0.1 * Math.sin(s * 2 + i), rx: 6 * (1 - u), rz: 0.08 * Math.sin(i * 7) }); });
  caeF('b100', '100 €', s, tP + 0.02, { px: 540, py: 1168, d: 3.0, alto: 128, max: 600, mat: Y.ORO });
  // dos de cuatro cifras
  NUM.cuatro.forEach((c, i) => { const ti = t2 + i * 0.2, r = s - ti; if (r < 0) return; const Q = X.enPantalla(i ? 760 : 320, 1318, 3.45), u = sale(tramo(r, 0, 0.3)), h = 0.7 * Math.sin(PI * tramo(r, 0, 0.3)); Y.bola('c' + i, c, -1, { x: B0[0] + (Q[0] - B0[0]) * u, y: B0[1] + (Q[1] - B0[1]) * u + h + (r > 0.3 ? 0.04 * Math.exp(-(r - 0.3) * 8) * Math.sin((r - 0.3) * 28) : 0), z: B0[2] + (Q[2] - B0[2]) * u, esc: 0.205 * (0.4 + 0.6 * u) * (1 + (s > tV ? 0.04 * Math.sin((s - tV) * 9) : 0)), ry: 9 * (1 - u) + 0.1 * Math.sin(s * 2.2 + i), rz: 0.05 * (i ? -1 : 1) }); F.humo(s, ti + 0.28, [Q[0], Q[1] - 0.1, Q[2]], 0.5, 9); });
  if (s < tL - 0.05) caeF('b350', '350 €', s, tV + 0.02, { px: 540, py: 1500, d: 2.9, alto: 170, max: 800, mat: ROJOV }); else { }
  F.humo(s, t1, [0, 0.95, 0.4], 1.0, 20); [0.25, 0.5, 0.75, 1].forEach((u, i) => { const x = t1 + 14 * paso * u; F.humo(s, x, [0.25 * (i % 2 ? 1 : -1), 0.95, 0.3], 0.5, 7); });
  // el décimo: esquiva y luego se sube a mirar con cara de «¿está la mía?»
  const G = K.guion(s, { x: -0.36, y: 0.0, z: 1.0, esc: 0.46, ry: 0.3 }, [[0, 0.01, Object.assign({}, PILLO, { mx: 0.6, my: 0.4 })], [t1 - 0.05, 0.14, Object.assign({}, CHILLA, { x: -0.62 })], [t1 + 0.2, 0.3, { x: -1.5, y: 0.1 }]]); if (!ya || s < t1 + 0.55) Y.dec(0, Object.assign(G, { num: NUM.ej[0], lado: ya ? 0.6 * tramo(a, 0, 0.2) : 0.05 * Math.sin(s * 6), mi: ya ? [0.5, 1.1, 0.3] : [0.72 + 0.12 * Math.abs(Math.sin(s * 9)), 0.75, 0.0], md: ya ? [-0.5, 1.1, 0.3] : [-0.8, 0.2, 0.2], di: ya ? [-0.6, 0.6, 0] : [0.7, 0.3, -0.7], fi: ya ? 0 : 0.55 }));
};

// 4 · Dos coronas que se suman en su cabeza
const E4 = function (t, s, e, W, X, F, K, Y) {
  const M = e.seg[0].marcas, D = e.fin - e.ini - 0.3, L = NUM.suma ? NUM.suma.L : [100, 20], n = L.length, tS = M[1], t0 = M[0] + 0.12, pas = Math.min(0.34, (tS - t0 - 0.12) / n), tc = L.map((_, i) => t0 + i * pas); borra(20 * pico(s, 0, 0.06), 0);
  Y.luzSala({ hemi: 1.0, sol: 1.2, fondo: 0xff4f7d, cal: [0.8, 0, 3, 3, 0xffe0b0] }); X.sombra(3, 0, 1, 0); camara(W, via(s, [[0, [0.25, 0.95, 3.7], [0, 0.72, 0]], [tS, [0, 0.95, 4.35], [0, 0.76, 0], 'r'], [tS + 0.1, [0, 0.95, 4.75], [0, 0.7, 0], 'g'], [D + 0.3, [0, 0.95, 4.5], [0, 0.72, 0], 'r']]), sacude(s, [...tc.map(x => [x, 0.07]), [tS, 0.14]])); Y.rayos('su', '#ff3f6f', '#ff6a8f', { x: 0, y: 1.3, z: -4, rz: s * 0.5 });
  let ap = 1; tc.forEach(x => { if (s >= x) ap -= 0.2 * Math.exp(-(s - x) * 9) * Math.cos((s - x) * 24); }); const E = 0.72, yC = (0.3 + 0.98 + 0.27) * E * ap; Y.dec(0, Object.assign({}, s < tc[0] ? OH : s < tS ? PAVOR : FELIZ, { num: NUM.suma ? NUM.ej[0].slice(0, 3) + NUM.suma.t : NUM.ej[0], luz: 0, x: 0, y: 0, z: 0, esc: E, aplasta: ap, my: s < tS ? 0.9 : 0.1, mi: s >= tS ? [0.9, 1.15 + 0.07 * Math.sin(s * 18), 0.1] : [0.8, 0.45, 0.25], md: s >= tS ? [-0.9, 1.15 - 0.07 * Math.sin(s * 18), 0.1] : [-0.8, 0.45, 0.25], di: s >= tS ? [0.3, 1, 0] : [0.6, 0.6, 0.4], dd: s >= tS ? [-0.3, 1, 0] : [-0.6, 0.6, 0.4], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0, fd: 0, ola: 0.3, olaF: s * 9 }));
  const HX_ = [0xffc24a, 0x7fe3ff, 0xff9ad0]; L.forEach((v, i) => { const u = tramo(s, tc[i] - 0.22, tc[i]); if (u <= 0) return; const r = s - tc[i], y1 = yC + i * 0.33; Y.corona('s' + i, v + ' €', HX_[i], { x: 0.02 * (i % 2 ? 1 : -1), y: y1 + 2.4 * (1 - u * u), z: 0, esc: 0.8 - 0.05 * i, rz: r > 0 ? 0.09 * (i % 2 ? 1 : -1) * Math.exp(-r * 4) * Math.cos(r * 16) + 0.03 * Math.sin(s * 5 + i) : 0.2, ry: 0.15 * Math.sin(s * 3 + i) }); F.chispas(s, tc[i], [0, y1 + 0.2, 0.5], 1.0, 16); });
  if (NUM.suma) caeF('sum', NUM.suma.total + ' €', s, tS + 0.03, { px: 540, py: 1428, d: 2.1, alto: 255, max: 950, mat: Y.ORO, rz: -0.03 }); else caeF('sum', '+', s, tS + 0.03, { px: 540, py: 1428, d: 2.1, alto: 255, mat: Y.ORO }); F.confeti(s, tS, [0, 1.6, 0.6], 1.6, 70, 1.6);
};

// 5 · La tabla para la captura; el décimo la sujeta por detrás
const TABLA = function (t, s, W, X, F, K, Y, o) {
  Y.luzSala({ fondo: 0x47c3d3 }); X.sombra(3, 0, 1, 0); camara(W, [[0.12 * Math.sin(s * 0.9), 1.3, 4.2], [0, 1.25, 0]], [0, 0]); Y.sala({ pared: 0x35b9ca, ventana: null, arbol: [2.0, -2.2, 1], alfombra: false }); Y.monton([0, 0, -1.4], { an: 2.2, fo: 0.4, al: 0.7, n: 40, hojas: 10, cintas: 5, esc: 0.24, sem: 11 });
  const P = X.enPantalla(540, 700, 3.4), sal = o && o.sal || 0; Y.dec(0, Object.assign({}, o && o.pose || CONTENTO, { num: NUM.ej[0], x: P[0], y: P[1] - 0.5 * 0.62 + 0.012 * Math.sin(s * 5) + sal, z: P[2], esc: 0.62, my: -0.45 + 0.3 * Math.sin(s * 1.7), mx: 0.45 * Math.sin(s * 1.3), abre: 1.05 * K.parpadea(s, 0.4), lado: 0.04 * Math.sin(s * 2.1), mi: [0.98, 0.52, 0.12], md: [-0.98, 0.52, 0.12], di: [0, 1, 0.2], dd: [0, 1, 0.2], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.2, fd: 0.2 }));
};
const E5 = function (t, s, e, W, X, F, K, Y) { if (s < TH) { const a = ESC[4]; E4(t, s + e.ini - a.ini, Object.assign({}, a, { fin: a.fin + TH }), W, X, F, K, Y); return; } borra(18 * pico(s, TH, 0.06), 0); TABLA(t, s, W, X, F, K, Y, { sal: 0.12 * Math.sin(PI * tramo(s, TH + 0.1, TH + 0.5)) }); };

// 6 · El tirón entre los que lo comparten · la bolsa mastica · primera vez: un calcetín · segunda vez: ¡el décimo! · y vuelta a empezar
const une = (a, b, u) => { const m = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k], y = b[k]; if (k === 'mundo') { m[k] = x && y ? { mi: mezcla(x.mi, y.mi, u), md: mezcla(x.md, y.md, u) } : u < 0.5 ? x : y; continue; } m[k] = Array.isArray(y) || Array.isArray(x) ? (x && y ? mezcla(x, y, u) : u < 0.5 ? x || y : y || x) : typeof (y == null ? x : y) === 'number' ? lerp(x == null ? (W3.K.DEF[k] || 0) : x, y == null ? (W3.K.DEF[k] || 0) : y, u) : u < 0.5 ? x : y; } return m; };
const E6 = function (t, s, e, W, X, F, K, Y) {
  const { D, tV, tB, t1, t2, t3, tG } = FINAL(e), M = e.seg[0].marcas; borra(0, 0);
  if (s < tV - 0.05) { TABLA(t, s + 3, W, X, F, K, Y, {}); return; }
  if (s < tB) {   // ——— ¡es mío!
    const a = s - tV + 0.05, dur = tB - tV + 0.05, mira = s >= M[0] ? suave(tramo(s, M[0], M[0] + 0.2)) : 0, tira = Math.sin(s * 11), rom = tramo(s, tB - 0.22, tB); borra(22 * pico(s, tV - 0.05, 0.07) + 24 * tramo(s, tB - 0.07, tB), 0); void dur;
    Y.luzSala(); X.sombra(2.6, 0, 1, 0); camara(W, via(s, [[tV - 0.05, [0.3, 1.5, 5.9], [0, 1.02, 0]], [tB, [-0.1, 1.42, 5.35], [0, 1.0, 0], 'r']]), sacude(s, [[tV, 0.05]])); Y.sala({ ventana: [-1.95, 3.1, 0.85], arbol: [2.1, -2.2, 1] }); Y.monton([0, 0, 1.0], { an: 1.8, fo: 0.3, al: 0.25, n: 26, hojas: 10, cintas: 4, esc: 0.17, sem: 12 });
    const yM = 1.12, Q = [0.05 * tira, yM, 0.42], ES = 0.5, sx = 1.28 + 0.12 * Math.sin(s * 11 + 0.6), hx = 0.585 * sx * ES + 0.16, PM = { x: -0.86 - 0.06 * tira, y: 0, z: 0, ry: 0.55 * (1 - mira), esc: 1.12, lado: -0.0 }, PN = { x: 0.92 - 0.06 * tira, y: 0, z: 0.05, ry: -0.55 * (1 - mira), esc: 1.42 }, loc = (p, P) => { const c = Math.cos(-p.ry), z = Math.sin(-p.ry), dx = P[0] - p.x, dy = P[1] - p.y, dz = P[2] - p.z; return [(dx * c + dz * z) / p.esc, dy / p.esc, (-dx * z + dz * c) / p.esc]; };
    const HM = [Q[0] - hx, yM - 0.06, 0.42], HN = [Q[0] + hx, yM - 0.06, 0.42], FU = { abre: 0.95, enf: 0.5, cejaT: 0.9, bw: 0.2, bu: 0.02, bd: 0.06, bt: 0.9, bc: -0.04 }, RI = { abre: 1.15, cejaA: 0.9, bw: 0.24, bu: 0, bd: 0.1, bc: 0.12, bt: 0.5 }, ca = (A, B) => { const m = {}; for (const k of new Set([...Object.keys(A), ...Object.keys(B)])) m[k] = lerp(A[k] || 0, B[k] || 0, mira); return m; };
    F.persona('mama', Object.assign({}, ca(FU, RI), PM, { lado: 0.1 + 0.05 * tira, mx: 0.8 * (1 - mira), my: -0.25 * (1 - mira), cab: [0, 0.1 * (1 - mira), -0.05 * tira], mi: loc(PM, HM), md: loc(PM, [HM[0] - 0.02, HM[1] - 0.12, HM[2] - 0.06]), di: [0.9, 0.1, 0.4], dd: [0.9, 0.1, 0.4], pi: [0, -0.2, 1], pd: [0, 0.2, 1], fi: 0.8, fd: 0.8, ti: [0.2, 0, 0.12, 0], td: [-0.16, 0, 0, 0] }));
    F.persona('nino', Object.assign({}, ca(FU, RI), PN, { lado: -0.12 + 0.05 * tira, mx: -0.8 * (1 - mira), my: 0.15 * (1 - mira), cab: [0, -0.1 * (1 - mira), -0.05 * tira], md: loc(PN, HN), mi: loc(PN, [HN[0] + 0.02, HN[1] - 0.12, HN[2] - 0.06]), dd: [-0.9, 0.1, 0.4], di: [-0.9, 0.1, 0.4], pi: [0, 0.2, 1], pd: [0, -0.2, 1], fi: 0.8, fd: 0.8 }));
    Y.dec(0, Object.assign({}, rom > 0 ? CHILLA : PAVOR, { num: NUM.ej[0], x: Q[0], y: yM - 0.62 * ES + 2.6 * rom * rom, z: 0.42, rz: 0.05 * tira + 3 * rom * rom, esc: ES, sx: rom > 0 ? 1 : sx, mx: 0.8 * Math.sin(s * 11), mundo: rom > 0 ? null : { mi: [Q[0] + hx, yM - 0.04, 0.44], md: [Q[0] - hx, yM - 0.04, 0.44] }, di: [0.9, 0.2, 0.2], dd: [-0.9, 0.2, 0.2], fi: 0.4, fd: 0.4, ti: [0.24, 0.02 + 0.06 * Math.sin(s * 17), 0.1, 0.5], td: [-0.24, 0.02 - 0.06 * Math.sin(s * 17), 0.1, 0.5], cor: [0, 0.03, 0, 0, 0, 0.12 * tira] })); if (rom > 0) F.chispas(s, tB - 0.22, [0, yM, 0.6], 1, 16); return;
  }
  // ——— la bolsa: mastica, un calcetín, el décimo… y vuelve a tragar
  const s0 = s - D, u = suave(tramo(s, tG, tG + 0.55)), a = s - tB, C = via(s, [[tB, [0.25, 1.4, 3.75], [0, 1.2, 0]], [t1, [0.05, 1.45, 4.0], [0, 1.28, 0], 'r'], [t2, [-0.12, 1.45, 4.1], [0, 1.28, 0], 'r'], [t3 - 0.04, [0, 1.35, 3.8], [0, 1.15, 0]], [t3 + 0.1, [0, 1.5, 4.7], [0, 1.4, 0], 'g'], [tG, [0, 1.46, 4.5], [0, 1.32, 0], 'r'], [D, ...CAMG]]); borra(24 * pico(s, tB, 0.08), 0);
  const den1 = tramo(s, tB + 0.12, tB + 0.34) * (1 - tramo(s, t1 - 0.06, t1)), den2 = tramo(s, t2 + 0.02, t2 + 0.22) * (1 - tramo(s, t3 - 0.06, t3)), den = Math.max(den1, den2), rev = den * Math.sin(s * 38), fuera1 = s >= t1 && s < t2 ? 1 : 0, sal = s >= t3 ? 1 : 0, as = s - t3, masca = 0.5 + 0.5 * Math.sin(s * 15);
  // la mano: cae, rebusca, saca; en t2 tira el calcetín y vuelve a entrar
  const DEN = [0.08 * rev + 0.1, 0.92 + 0.05 * Math.cos(s * 31) * den, 0.12], ARR = [0.25, 3.0, 0.9], CAL_ = [0.1, 1.9, 0.95], ALT = [0.3, 2.42, 0.85]; let H, V_ = [-0.1, -1, -0.2];
  if (s < t1) H = mezcla(ARR, DEN, suave(tramo(s, tB, tB + 0.34))); else if (s < t2) H = mezcla(DEN, CAL_, muelle(s - t1, 8, 18)); else if (s < t3) H = mezcla(CAL_, DEN, suave(tramo(s, t2, t2 + 0.24))); else H = mezcla(DEN, ALT, muelle(as, 7, 16)); if (s > tG) H = mezcla(H, [0.9, 3.4, 1.0], suave(tramo(s, tG + 0.12, tG + 0.5)));
  const trag = tramo(s, tG, tG + 0.3), bo = s >= tG ? une(Object.assign({}, ATRAGA, { abre: 0.5, infla: 0 }), Object.assign({}, HAMBRE, { abre: 0.97 + 0.03 * Math.sin(s0 * 21), infla: 0, ojoG: 1, pup: 1, biz: 0 }), suave(trag)) : sal ? Object.assign({}, ATRAGA, { abre: 0.45 + 0.4 * Math.exp(-as * 5), infla: 0 }) : fuera1 ? Object.assign({}, ATRAGA, { biz: 0.3, abre: 0.34 + 0.3 * Math.exp(-(s - t1) * 6), my: 0.7, infla: 0.3 }) : den > 0.3 ? Object.assign({}, ATRAGA, { abre: 0.42 + 0.06 * Math.sin(s * 25), infla: 0.7 + 0.2 * rev, my: 0.4, lengua: 0.3 }) : { feliz: 1, cejaA: 0.7, abre: 0.05 + 0.12 * masca, infla: 0.8 + 0.2 * masca, lengua: 0.1, hx: 0.8 };
  const colg = s >= t3 ? une(Object.assign({}, as < 0.3 ? CHILLA : FELIZ, { num: NUM.ej[0], x: H[0] - 0.36, y: H[1] - 1.24, z: H[2] - 0.12, esc: 0.82, rx: 0, lado: 0.32 * Math.sin(as * 7) * Math.exp(-as * 0.9), ti: [0.3, 0.05 + 0.1 * Math.sin(s * 14), 0.12, 0.5], td: [-0.3, 0.05 - 0.1 * Math.sin(s * 14), 0.12, 0.5], cor: [0, 0.06 * Math.abs(Math.sin(s * 11)), 0, 0, 0, 0.2 * Math.sin(s * 9)], ola: 0.5 * Math.exp(-as), olaF: s * 12, mundo: { mi: [H[0] - 0.05, H[1] - 0.12, H[2] + 0.02], md: [H[0] - 1.15, H[1] - 0.75 + 0.2 * Math.sin(s * 15), H[2]] }, di: [0.2, 1, 0], dd: [-0.6, 0.8, 0], pi: [0, 0, 1], pd: [0, 0, 1], fi: 0.6, fd: 0, ci: [1, -0.4, 0.2], cd: [-1, -0.4, 0.2] }), COLG(s0), u) : null;
  GANCHO(t, s0, W, X, F, K, Y, C, sacude(s, [[t1, 0.07], [t3, 0.12], [tG + 0.05, 0.05]]), { k: trag, bol: bo, sinDec: true }); if (colg) { ['num'].forEach(k => { colg[k] = NUM.ej[0]; }); Y.dec(0, colg); }
  if (s < tG + 0.5) Y.mano(0, { S: [1.5, 4.2, 1.9], H, codo: [1, 0.2, 0.5], dedos: s > tG + 0.1 ? [-0.3, -1, 0.1] : V_, palma: [-0.6, 0, 1], puno: s > tG + 0.1 ? 0.05 : den > 0.5 ? 0.2 + 0.3 * masca : fuera1 || sal ? 0.95 : 0.3, L: 3.4, k: 1.75 });
  if (s >= t1 - 0.02 && s < t2 + 0.5) { const v = tramo(s, t2 - 0.02, t2 + 0.5), r = s - t1; Y.calcetin({ x: H[0] * (1 - tramo(s, t2, t2 + 0.1)) + CAL_[0] * tramo(s, t2, t2 + 0.1) - 0.02 + 2.6 * v, y: (v > 0 ? CAL_[1] : H[1]) - 0.47 + 1.1 * v - 2.2 * v * v, z: 1.05, rz: 0.35 * Math.sin(r * 9) * Math.exp(-r * 1.8) - 5 * v, ry: 0.2, esc: 0.6 }); F.humo(s, t1 + 0.02, [CAL_[0], CAL_[1] - 0.6, 1.0], 0.7, 12); }
  if (sal) { F.confeti(s, t3, [0, 1.1, 0.4], 1.4, 80, 2.0); F.humo(s, t3, [0, 0.95, 0.4], 1.0, 22); F.chispas(s, t3, [0, 1.5, 0.9], 1.4, 24); }
};

const TRES = function (t, k, s, e, W) { const X = W.X; X.apagar(); W.F.empieza(); W.K.empieza(); W.Y.empieza(); [E0, E1, E2, E3, E4, E5, E6][k](t, s, e, W, X, W.F, W.K, W.Y); W.Y.acaba(); W.K.acaba(); W.F.acaba(); X.cierra(); tablaV(k, s, e); };
// Sonidos, en los mismos instantes que la animación (segundos desde el principio de cada escena)
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, D: e.fin - e.ini - 0.3, F: e.fin - e.ini, M: e.seg.flatMap(g => g.marcas), V: e.seg[0].ini })), g = [], n = DATOS.re.length;
  const pon = (k, t, f, vol, fin) => { const x = { t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${f}.wav`), vol }; if (fin != null) x.fin = a[k].i + fin; if (x.fin == null || x.fin > x.t + 0.03) g.push(x); };
  { const { M } = a[0], tG = 1.18, tC = Math.min(Math.max(M[0] - 0.06, 1.92), M[1] - 0.3), tE = M[n + 2] - 0.02;   // traga, ¡NO LO TIRES!, dos mordiscos, la torre, los zapatos, ¡achís!
    pon(0, 0, 'rey-traga', 0.25, 0.45); pon(0, 0.46, 'dec-golpe', 0.8); pon(0, 0.46, 'nin-carton', 0.28); pon(0, 0.5, 'gas-susto', 0.13); [0.88, 1.08].forEach(x => pon(0, x, 'dec-clac', 0.23)); pon(0, tG - 0.08, 'whoosh', 0.2); pon(0, tG + 0.05, 'abu-gira', 0.14); DATOS.re.forEach((_, i) => pon(0, tG + 0.27 + 0.06 * i, 'fir-plin' + (i + 1), 0.13)); pon(0, tC - 0.1, 'whoosh', 0.22);
    DATOS.re.forEach((_, i) => { pon(0, M[1 + i] - 0.03, 'cena-resorte', 0.1); pon(0, M[1 + i], 'rey-nota' + (4 + 2 * i), 0.14); }); pon(0, M[n + 1], 'abu-olfa', 0.13, tE - 0.02); pon(0, tE - 0.12, 'caj-achis', 0.36); pon(0, tE + 0.1, 'dec-golpe', 0.55); pon(0, tE + 0.18, 'caja', 0.16); pon(0, tE + 0.06, 'abu-hojas', 0.15); }
  { const { M } = a[1], tw = M[DATOS.pagos[DATOS.pagos.length - 1].m];   // cinco ¡pum! que suben y el premio
    pon(1, -0.05, 'whoosh', 0.24); DATOS.dos.forEach((d, i) => { pon(1, M[d.m] - 0.02, 'rey-pum' + Math.min(4, i), 0.28); if (i) pon(1, M[d.m] - 0.24, 'whoosh', 0.1); }); DATOS.pagos.forEach(p => { pon(1, M[p.m] + 0.03, 'dec-golpe', 0.6); pon(1, M[p.m] + 0.1, 'caja', 0.16); }); pon(1, tw - 0.1, 'whoosh', 0.18); }
  { const { M } = a[2];   // el roscón cruje, ¡plop!, brillo y premio
    pon(2, -0.05, 'whoosh', 0.22); pon(2, Math.max(0.05, M[0] - 0.47), 'rey-roscon', 0.32); pon(2, M[0], 'pat-brillo', 0.15, M[2]); pon(2, M[2] + 0.02, 'dec-golpe', 0.65); pon(2, M[2] + 0.1, 'caja', 0.16); }
  { const { M } = a[3], t1 = M[1] - 0.05, tP = M[2], t2 = M[3] - 0.05, paso = Math.min(0.095, (tP - t1 - 0.25) / 14);   // hipo, eructo, catorce notas, dos bolas gordas
    pon(3, -0.05, 'whoosh', 0.22); pon(3, 0.16, 'rey-hipo', 0.12); pon(3, t1 - 0.36, 'rey-hipo', 0.12); pon(3, t1 - 0.04, 'caj-eructo', 0.17); for (let i = 0; i < 14; i++) pon(3, t1 + i * paso + 0.24, 'rey-nota' + i, 0.085); pon(3, tP + 0.02, 'dec-golpe', 0.36); [0, 0.2].forEach(d => { pon(3, t2 + d - 0.02, 'caj-escupe', 0.2); pon(3, t2 + d + 0.28, 'dec-bola', 0.42); }); pon(3, M[4] + 0.02, 'dec-golpe', 0.6); pon(3, M[4] + 0.1, 'caja', 0.18); pon(3, M[5], 'abu-plin', 0.2); }
  { const { M } = a[4], nS = DATOS.suma ? DATOS.suma.L.length : 2, t0 = M[0] + 0.12, pas = Math.min(0.34, (M[1] - t0 - 0.12) / nS);   // coronas y suma
    pon(4, -0.05, 'whoosh', 0.2); for (let i = 0; i < nS; i++) { pon(4, t0 + i * pas - 0.01, 'dec-clac', 0.2); pon(4, t0 + i * pas, 'rey-nota' + (6 + 3 * i), 0.09); } pon(4, M[1] + 0.02, 'dec-golpe', 0.6); pon(4, M[1] + 0.12, 'ayu-tachan', 0.11); }
  { const { D } = a[5]; pon(5, 0.7, 'pat-carta', 0.3); for (let i = 0; i < 6; i++) pon(5, 0.81 + i * 0.05, 'pop', 0.1); pon(5, D + 0.12, 'paq-foto', 0.5); }
  { const e = L.escenas[6], M = a[6].M, F = a[6].F, tV = a[6].V, tB = M[1] - 0.3, t1 = Math.max(M[2] + 0.35, tB + 0.8), t2 = t1 + 0.62, t3 = Math.max(M[3] + 0.74, t1 + 1.4), tG = F - 0.95; void e;   // tirón, chasquido, mastica, calcetín, ¡tu décimo!, y vuelve a tragar
    pon(6, tV - 0.12, 'whoosh', 0.22); pon(6, tV, 'gas-estira', 0.1, tB - 0.24); pon(6, tB - 0.24, 'gas-gomazo', 0.22); pon(6, tB - 0.05, 'caj-mastica', 0.2, tB + 0.3); pon(6, tB + 0.32, 'jer-ropa', 0.14, t1 - 0.02); pon(6, t1 - 0.02, 'fir-tapon', 0.24); pon(6, t1 + 0.08, 'ayu-wah', 0.065, t2 + 0.3); pon(6, t2 + 0.2, 'jer-ropa', 0.08, t3 - 0.02); pon(6, t3 - 0.02, 'fir-tapon', 0.3); pon(6, t3 + 0.12, 'ayu-tachan', 0.3); pon(6, t3 + 0.1, 'nin-vitores', 0.26, tG + 0.1); pon(6, tG - 0.1, 'rey-traga2', 0.44, F); pon(6, tG + 0.12, 'gas-susto', 0.2); }
  return g.sort((x, y) => x.t - y.t);
};

const FILTRO = '<svg width="0" height="0" style="position:absolute"><filter id="bar" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur id="bar-f" stdDeviation="0 0"/></filter></svg>';
const AVISO = CEROS || esPrueba;
const pildoras = {
  'es-no-tires-nino': pildora3d({
    slug: 'es-no-tires-nino', cuenta: 'es', voz: GOOGLE ? VOZ_GOOGLE : VOZ_ELEVEN, T: { es: { titulo: 'No tires tu décimo del Niño: qué terminaciones cobran', guion: GUION } },
    fijo: () => FILTRO + TABLA2D + `<div class="hud i fmt${AVISO ? ' prueba' : ''}">${AVISO ? 'PRUEBA: NÚMEROS INVENTADOS' : 'SORTEO DEL 6-ENE'}</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>`,
    cssExtra: CSS, scriptExtra: 'var SIN_TABLERO = true;\n' + PAQ.SCRIPT + '\n' + FAM.SCRIPT + '\n' + CAR.SCRIPT + '\n' + REY.SCRIPT + '\n' + POSES + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['TABLA', TABLA], ['E5', E5], ['une', une], ['E6', E6]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, pausas: { 5: { dur: 1.0 }, 6: { dur: 2.55 } }, cola: 2.7, corte2d: 'seco', sonidos: { escena: null }, texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, DEPENDEN, DATOS, N, REV, RELLENO, CEROS, esPrueba, GOOGLE, PORTADA, PALABRAS, CARACTERES, premio, suma, revisa, PRUEBAS };
