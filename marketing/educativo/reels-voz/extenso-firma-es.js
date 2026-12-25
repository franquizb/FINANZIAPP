// Formato extenso (≈37 s) · @finanziapp.es (España), en 3D (reels-voz/tres.js + _paquete3d.js + _familia3d.js + _boli3d.js). Sale el martes 29-dic-2026.
// es-firma-decimo · «Este boli vale cincuenta mil euros. Y a un hombre le costó una condena de cárcel.» Guion, fuentes, cuentas y portada: guiones/2026-12-es-firma-decimo.md.
// Voz: VOZ_ELEVEN (David Martin), sin tocar sus ajustes. El boli, los dos amigos, el décimo que se firma, las esposas, el saco, el mazo y los decorados: _boli3d.js.
//
// Fuentes del caso (publicadas el 29 y el 30-dic-2022; releídas el 23-dic-2026):
// - Diario de Avisos (EFE): https://diariodeavisos.elespanol.com/2022/12/supremo-loteria-en-tenerife/ · RTVC: https://rtvc.es/obliga-a-un-ganador-de-loteria-a-compartir-el-premio-con-un-amigo/
//   · Economist & Jurist: https://www.economistjurist.es/?p=143269
//   «entre el 7 y el 11 de diciembre de 2013 dos amigos compraron a medias un décimo»; premio de 125.000 €; cobró 100.500 € tras 24.500 € de impuesto y «se negó rotundamente a compartir»;
//   «un año y medio de cárcel y la obligación de devolver 50.250 euros» (más intereses), por apropiación indebida: Audiencia Provincial de Santa Cruz de Tenerife, confirmado por el Supremo.
//   La prueba: la declaración de la víctima, «corroborada por prueba objetiva y, principalmente, por constar en el reverso del décimo una firma»; además, dos testigos.
// - NO consta si el condenado llegó a entrar en prisión: el vídeo dice «condena de cárcel» y nunca lo enseña entre rejas. Quién pidió el boli quedó sin aclarar: «un boli prestado».
// - Sin nombres de personas ni de sitios (gasolinera, banco, municipio): no hacen falta y podrían señalar a alguien. Los personajes son inventados y no se parecen a nadie real.
// - Código Civil, art. 1278 (el pacto obliga «cualquiera que sea la forma»): https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763
// - Banco de España, cliente bancario («dejad constancia previa»): https://clientebancario.bde.es/pcb/es/blog/te-ha-tocado-cinco-claves-para-disfrutar-del-premio-sin-sustos.html
// - Serie y fracción (absolución por no haber pactado compartir el premio especial): https://noticias.juridicas.com/actualidad/noticias/14702-el-supremo-absuelve-a-una-jugadora-en-grupo-de-loteria-que-no-compartio-el-premio-especial-a-la-fraccion/
// - El décimo 12345, la serie, la fracción y los nombres del chat son un ejemplo inventado.
const { VOZ_ELEVEN } = require('./_comun');
const { pildora3d } = require('./tres');
const { limpiar } = require('../voz.cjs');
const { cuadra } = require('../reels/_comun');
const PAQ = require('./_paquete3d'), FAM = require('./_familia3d'), BOL = require('./_boli3d');

// ——— cuentas ———
const PREMIO = 125000, EXENTO = 2500, IMPUESTO = (PREMIO - EXENTO) * 0.20;   // 2013: exentos los primeros 2.500 €; el resto, al 20 %
cuadra('impuesto del premio: 20 % de lo que pasa de 2.500 €', IMPUESTO, 24500);
cuadra('lo que cobró: 125.000 − 24.500', PREMIO - IMPUESTO, 100500);
cuadra('la mitad que tiene que devolver', (PREMIO - IMPUESTO) / 2, 50250);
cuadra('las cuatro partes del chat', 25 * 4, 100);
cuadra('sale un martes: 29/12/2026', new Date(Date.UTC(2026, 11, 29)).getUTCDay(), 2);
cuadra('el sorteo del Niño: miércoles 6/1/2027', new Date(Date.UTC(2027, 0, 6)).getUTCDay(), 3);

const TEXTO = `Este boli vale 50.250 €. Y a un hombre le costó año y medio de condena. 🖊️

Dos amigos compraron a medias un décimo de Navidad en Tenerife, en 2013. Tocó: 125.000 €. El que lo guardaba cobró 100.500 € después de impuestos y se negó a repartir. En 2022 el Supremo lo confirmó: apropiación indebida, año y medio de cárcel y devolver la mitad, con intereses.

¿Qué lo hundió? Sobre todo, que el otro había firmado por detrás del décimo. Y dos testigos.

Si compartes décimo del Niño (sorteo: 6 de enero), copia esto en el grupo:
«Décimo del Niño, número …, serie …, fracción … Jugamos: … (… %), … (… %). Lo guarda … ¿De acuerdo?»

• Con foto del décimo, y que contesten todos antes del sorteo.
• Pon serie y fracción, no solo el número. En otro caso, el Supremo absolvió a una mujer que no repartió el premio especial a la fracción: el grupo solo había pactado compartir el número.
• ¿Vale un mensaje? Ayuda como prueba.
• ¿Hace falta notario? No. En España un pacto de palabra también obliga. El problema es demostrarlo.

Mándaselo a quien guarda el vuestro 👇

Contenido educativo, no es asesoramiento financiero ni legal. Los personajes y el chat son inventados; el caso, no.

Fuentes: Diario de Avisos/EFE y RTVC (29/12/2022), Economist & Jurist (30/12/2022), Noticias Jurídicas, Código Civil (art. 1278) y Banco de España (Cliente Bancario). Consultadas el 23/12/2026.

#loteria #elniño #decimo #navidad`;
cuadra('texto: ≤ 1.900 caracteres', [...TEXTO].length <= 1900, true);

const GUION = [
  [0, 'Este boli vale §*cincuenta mil euros*. §Y a un hombre §le costó *una condena* §de *cárcel*.'],
  [1, 'Dos amigos compran un décimo §*a medias*. §Uno §*se lo guarda*. §El otro §*firma por detrás*, §con un *boli prestado*.'],
  [2, 'Tocan §*{{125.000|ciento veinticinco mil}} euros*. §El que lo guarda §*los cobra*... §y *se niega* §a *repartir*.'],
  [3, 'Pasó §en *Tenerife* §y llegó §al *Supremo*: §año y *medio de §cárcel*, §y a devolver §*la mitad*.'],   // M: en · y · al · año · cárcel · y a · la mitad   R: Tenerife · Supremo · medio de cárcel · la mitad
  [4, 'La prueba principal: §*aquella firma*.'],
  [5, '¿Compartes §décimo del *Niño*? §Foto al *grupo*, §quién juega §y qué parte tiene §*cada uno*. §Y que todos contesten: §*«de acuerdo»*.'],   // M: décimo · Foto · quién · y qué · cada uno · Y que · de acuerdo · Antes
  [5, '§*Antes* del sorteo.'],
  [6, '*Mándaselo* §a quien guarda §*el vuestro*.']
];
const PALABRAS = GUION.map(([, t]) => limpiar(t)).join(' ').split(/\s+/).filter(Boolean).length;
cuadra('guion: entre 90 y 112 palabras', PALABRAS >= 90 && PALABRAS <= 112, true);

const CSS = `
  .hud.i.fmt { letter-spacing: .12em; }
  .rt { position: absolute; left: 50%; top: 1392px; padding: 11px 32px 16px; border-radius: 22px; background: rgba(9,14,27,.93); border: 4px solid #e2e8f0;
    color: #fff; font-size: 72px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums; box-shadow: 0 12px 44px rgba(0,0,0,.5); }
  .rt.p { font-size: 54px; } .rt.g { font-size: 92px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #ef4444; background: rgba(52,7,10,.95); } .rt.turq { border-color: #5eead4; }
  .rt small { font-size: .66em; } .rt .am { color: #ffcf5a; } .rt .r { color: #ff8379; } .rt .t { color: #5eead4; }
  .boc { position: absolute; left: 0; top: 0; padding: 14px 34px 20px; border-radius: 44px; background: #fff; color: #14110d; font-size: 76px; line-height: 1.04; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; box-shadow: 0 14px 40px rgba(0,0,0,.45); }
  .boc::after { content: ''; position: absolute; left: 74px; bottom: -40px; border: 22px solid transparent; border-top: 30px solid #fff; border-left: 14px solid #fff; }
  .flash { position: absolute; inset: 0; background: radial-gradient(circle at 50% 62%, rgba(255,246,214,.95) 0%, rgba(255,214,130,.55) 32%, rgba(255,190,90,0) 72%); opacity: 0; mix-blend-mode: screen; }
  .flash.f2 { background: radial-gradient(circle at 50% 48%, rgba(235,245,255,.95) 0%, rgba(150,190,255,.5) 34%, rgba(80,120,255,0) 74%); }
  .velo { position: absolute; left: 0; right: 0; top: 0; height: 640px; background: linear-gradient(180deg, rgba(9,7,20,.86) 0, rgba(9,7,20,.8) 70%, rgba(9,7,20,0) 100%); opacity: 0; }
  .flash.f3 { background: #fff; mix-blend-mode: normal; }
  /* chat del grupo: diseño propio (violeta y crema), sin copiar ninguna aplicación. La foto es un hueco (x 190-960, y 596-858): por él se ve la escena 3D congelada */
  .chat { position: absolute; inset: 0; opacity: 0; color: #1d1433; font-weight: 700; transform-origin: 575px 727px; }
  .chat .telon { position: absolute; inset: 0; overflow: hidden; background: #3b1c80; clip-path: polygon(evenodd, 0 0, 1080px 0, 1080px 1920px, 0 1920px, 0 0, 190px 596px, 960px 596px, 960px 858px, 190px 858px, 190px 596px); }
  .chat .telon i { position: absolute; left: -760px; top: -340px; width: 2600px; height: 2600px; background: repeating-conic-gradient(from 0deg, #4a249a 0deg 10deg, #6236c2 10deg 20deg); } .chat .telon u { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(20,6,60,.72) 0, rgba(20,6,60,.1) 30%, rgba(20,6,60,.1) 74%, rgba(12,4,40,.8) 100%); }
  .chat .pan { position: absolute; left: 84px; top: 480px; width: 912px; height: 1010px; } .chat .marco { position: absolute; inset: 0; border-radius: 46px; overflow: hidden; }
  .chat .cab { position: absolute; left: 0; right: 0; top: 0; height: 92px; background: #5a2fae; color: #fff; }
  .chat .cab b { position: absolute; left: 124px; top: 12px; font-size: 45px; line-height: 1; font-weight: 900; letter-spacing: -.01em; } .chat .cab i { position: absolute; left: 126px; top: 58px; font-size: 26px; line-height: 1; font-style: normal; font-weight: 600; color: #dccbff; }
  .chat .cab .av { position: absolute; left: 32px; top: 10px; width: 72px; height: 72px; border-radius: 50%; background: #ffcf5a; }
  .chat .fon { position: absolute; background: #f1eaff; } .chat .hueco { position: absolute; left: 106px; top: 116px; width: 770px; height: 262px; background: #7a4fd0; opacity: 0; }
  .chat .txt { position: absolute; left: 96px; width: 790px; top: 378px; height: 358px; box-sizing: border-box; background: #ffffff; border-radius: 0 0 34px 34px; padding: 12px 30px 0; }
  .chat .txt b { display: block; font-size: 52px; line-height: 1.12; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; } .chat .txt b.n { font-size: 46px; font-weight: 800; color: #4b3a73; margin-top: 1px; }
  .chat .par { display: grid; grid-template-columns: 1fr 1fr; gap: 9px 12px; margin: 11px 0 9px; } .chat .par span { display: flex; justify-content: space-between; align-items: center; height: 62px; padding: 0 22px; border-radius: 16px; background: #e6daff; font-size: 45px; font-weight: 800; } .chat .par em { font-style: normal; font-weight: 900; color: #5a2fae; font-variant-numeric: tabular-nums; }
  .chat .bor { position: absolute; left: 96px; width: 790px; top: 106px; height: 274px; box-sizing: border-box; border: 10px solid #fff; border-bottom: 0; border-radius: 34px 34px 0 0; }
  .chat .res { position: absolute; left: 26px; height: 76px; display: flex; align-items: center; gap: 14px; opacity: 0; transform-origin: 0 50%; } .chat .res .c { width: 68px; height: 68px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #fff; font-size: 40px; font-weight: 900; }
  .chat .res .g { height: 74px; border-radius: 26px; background: #fff; display: flex; align-items: center; gap: 16px; padding: 0 28px 2px 24px; font-size: 46px; font-weight: 800; white-space: nowrap; } .chat .res .g u { text-decoration: none; font-weight: 900; }
`;
const rt = (cls, txt, st) => `<div class="rt ${cls}" data-t="translateX(-50%)"${st ? ` style="${st}"` : ''}>${txt}</div>`;
// La burbuja con la foto es un hueco: por él se ve la escena 3D. El fondo del chat se pinta alrededor del hueco.
const CHAT = () => {
  const L = 912, A = 1010, h = { x: 106, y: 116, w: 770, a: 262 }, f = (x, y, w, a) => `<div class="fon" style="left:${x}px;top:${y}px;width:${w}px;height:${a}px"></div>`;
  const res = (i, top, col, n, txt) => `<div class="res r${i}" style="top:${top}px"><span class="c" style="background:${col}">${n[0]}</span><span class="g"><u style="color:${col}">${n}</u>${txt}</span></div>`;
  return `<div class="chat"><div class="telon"><i></i><u></u></div><div class="pan"><div class="marco">${f(0, 0, L, h.y)}${f(0, h.y - 1, h.x, h.a + 2)}${f(h.x + h.w, h.y - 1, L - h.x - h.w, h.a + 2)}${f(0, h.y + h.a, L, A - h.y - h.a)}<div class="hueco"></div>
    <div class="cab"><div class="av"><svg viewBox="0 0 72 72" width="72" height="72"><path d="M17 50 L13 25 L26 36 L36 19 L46 36 L59 25 L55 50 Z" fill="#5a2fae"/></svg></div><b>Décimo del Niño</b><i>Ana, Luis, Marta y yo</i></div>
    <div class="bor"></div><div class="txt"><b>Décimo del Niño · nº 12345</b><b class="n">Serie 3.ª · fracción 7.ª</b><div class="par"><span>Ana <em>25 %</em></span><span>Luis <em>25 %</em></span><span>Marta <em>25 %</em></span><span>Yo <em>25 %</em></span></div><b>Lo guardo yo. ¿De acuerdo?</b></div>
    ${res(0, 750, '#c2410c', 'Ana', 'De acuerdo')}${res(1, 834, '#0f766e', 'Luis', 'Vale, de acuerdo')}${res(2, 918, '#be185d', 'Marta', 'De acuerdo 👍')}</div></div></div>`;
};

const ESCENAS = [
  // 0 · El boli de 50.250 €
  { html: () => rt('roja', 'CONDENA DE <span class="r">CÁRCEL</span>', 'top:1392px;font-size:80px') + `<div class="flash"></div><div class="flash f2"></div>`,
    anim: function (s, e, el) { const { R } = MR(e); sellazo(el.querySelector('.rt'), s, R[1].ini + 0.1, null, -3); el.querySelector('.flash').style.opacity = 0.34 * imp(s, TI, 9); el.querySelector('.f2').style.opacity = 0.42 * imp(s, TESP, 9); } },
  // 1 · El décimo a medias
  { html: () => rt('p', 'DICIEMBRE DE <span class="am">2013</span>', 'top:1420px') + rt('turq g', 'A <span class="t">MEDIAS</span>', 'top:1396px') + `<div class="velo"></div>`,
    anim: function (s, e, el) { const { M, R } = MR(e), r = el.querySelectorAll('.rt'); el.querySelector('.velo').style.opacity = s >= M[5] - 0.12 ? 1 : 0; ver(r[0], s, 0.12, R[0].ini - 0.02); ver(r[1], s, R[0].ini + 0.06, M[1] - 0.12); } },
  // 2 · Toca, cobra y no reparte
  { html: () => rt('amb', 'COBRA <span class="am">100.500 €</span><br><small>DESPUÉS DE IMPUESTOS</small>', 'left:640px;top:1404px;font-size:66px;line-height:1;text-align:center') + `<div class="boc">¿Y mi mitad?</div><div class="flash"></div><div class="velo"></div>`,
    anim: function (s, e, el) { const { M, R } = MR(e), b = el.querySelector('.boc'); el.style.opacity = 1; el.querySelector('.velo').style.opacity = s < TFIR ? 1 : 0; ver(el.querySelector('.rt'), s, R[1].ini - 0.05, M[3] - 0.1); el.querySelector('.flash').style.opacity = 0.5 * imp(s, R[0].ini - 0.02, 5); const fu = R[3].ini + TEX + 0.12, u = rebote(tramo(s, M[3] + 0.02, M[3] + 0.24)) * (1 - tramo(s, fu, fu + 0.12)); b.style.opacity = s >= M[3] + 0.02 && s < fu + 0.12 ? 1 : 0; b.style.transform = 'translate(60px, 516px) scale(' + Math.max(0.01, u) + ') rotate(-4deg)'; b.style.transformOrigin = '20% 120%'; } },
  // 3 · El Supremo
  { html: () => rt('roja', 'CONDENA DE <span class="r">CÁRCEL</span>', 'top:1440px') + `<div class="flash"></div>`,
    anim: function (s, e, el) { const { M, R } = MR(e), r = el.querySelectorAll('.rt'); ver(r[0], s, M[4], M[5] - 0.1); el.querySelector('.flash').style.opacity = 0.3 * imp(s, R[1].fin + 0.02, 9) + 0.4 * imp(s, M[6] + 0.08, 8); } },
  // 4 · La firma
  { html: () => `<div class="flash"></div>`,
    anim: function (s, e, el) { const { R } = MR(e); el.querySelector('.flash').style.opacity = 0.34 * imp(s, R[0].ini + 0.04, 5); } },
  // 5 · El chat, para hacer captura
  { html: () => CHAT() + rt('p', '📸 HAZ <span class="am">CAPTURA</span>', 'top:1504px') + `<div class="flash f3"></div>`,
    anim: function (s, e, el) { const { M } = MR(e), tF = M[1] - 0.02; el.querySelector('.f3').style.opacity = 0.96 * imp(s, tF, 8); pintaChat(el, s, M); ver(el.querySelector('.rt'), s, PLIN(M)[2] + 0.3); } },
  // 6 · Mándaselo: el chat aguanta en pantalla y sale volando; el boli señala. (el.style.opacity = 1: el motor funde la entrada de cada escena y el chat parpadearía)
  { html: () => CHAT(),
    anim: function (s, e, el) { el.style.opacity = 1; const { M } = MR(e), M5 = MR(ESC[5]).M, tZ = M[0] - 0.1, u = tramo(s, tZ, tZ + 0.26), v = u * u; pintaChat(el, s + (e.ini - ESC[5].ini), M5); const c = el.querySelector('.chat'), p = el.querySelector('.pan'); c.style.opacity = u < 1 ? 1 : 0; el.querySelector('.telon').style.opacity = u > 0 ? 0 : 1; el.querySelector('.hueco').style.opacity = u > 0 ? 1 : 0; p.style.transform = 'translate(' + 520 * v + 'px,' + -1250 * v + 'px) rotate(' + 26 * v + 'deg) scale(' + (1 - 0.72 * v) + ')'; } }
];

// ═════════ escenas (se ejecutan en el navegador) ═════════
const AYUDA = `
const TI = 0.13, TESP = 1.62, TEX = 0.26, TFIR = 0.4, TRAB = 0.46, TMIT = 0.38;   // el boli se clava · se cierran las esposas · salta el capuchón (tras «repartir») · lo que la firma, la rabia y la mitad invaden de la escena siguiente
const MR = (e) => ({ M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res), D: e.fin - e.ini });
const PLIN = (M) => [M[6] - 0.3, M[6] - 0.02, M[6] + 0.26];   // las tres respuestas
// estado del chat en el segundo s de la escena 5
function pintaChat(el, s, M) {
  const tF = M[1] - 0.02, c = el.querySelector('.chat'), u = sale(tramo(s, tF, tF + 0.3)); c.style.opacity = s >= tF + 0.03 ? 1 : 0; c.style.transform = u < 1 ? 'scale(' + (1.08 - 0.08 * u) + ')' : 'none'; el.querySelector('.telon i').style.transform = 'rotate(' + (s * 5) + 'deg)';
  const q = (M[4] + 0.18 - M[3]) / 3; el.querySelectorAll('.par span').forEach((n, i) => { const t0 = M[2] - 0.04 + 0.13 * i, t1 = M[3] - 0.02 + q * i, p = tramo(s, t0, t0 + 0.2), k = tramo(s, t1, t1 + 0.24), f = 1 + 0.06 * Math.sin(p * PI) + 0.07 * Math.sin(k * PI); n.style.opacity = s >= t0 ? 1 : 0; n.style.transform = f > 1.001 ? 'scale(' + f + ')' : 'none'; n.style.background = k > 0 && k < 1 ? '#cdb4ff' : '#e6daff'; n.querySelector('em').style.opacity = k > 0 ? 1 : 0; });
  el.querySelectorAll('.res').forEach((n, i) => { const t0 = PLIN(M)[i], k = tramo(s, t0, t0 + 0.24); n.style.opacity = k > 0 ? 1 : 0; n.style.transform = k < 1 ? 'scale(' + Math.max(0.01, rebote(k)) + ')' : 'none'; });
}
const vib = (s, t0, f, k) => (s < t0 ? 0 : Math.exp(-(s - t0) * k) * Math.sin((s - t0) * f)), cosa = (s, t0, f, k) => (s < t0 ? 0 : Math.exp(-(s - t0) * k) * Math.cos((s - t0) * f)), entre = (s, a, b) => s >= a && s < b, pico = (s, a, b) => (s <= a || s >= b ? 0 : Math.sin(PI * (s - a) / (b - a)));
const LUZ_MESA = (X, o) => { X.luz(Object.assign({ hemi: 0.72, sol: 1.35, contra: 0.9, cal: [2.3, -1.6, 2.6, 2.4, 0xffc070], col: [1.2, 2.2, 1.6, 1.4, 0x39c6ff], fondo: 0x1a1028 }, o || {})); X.sombra(3, 0, 0.6, 0); };
const LUZ_TIENDA = (X, o) => { X.luz(Object.assign({ hemi: 0.76, sol: 1.25, contra: 0.75, cal: [1.8, 0, 2.6, 1.6, 0xffc890], fondo: 0x1a1028 }, o || {})); X.sombra(2.4, 0, 1.2, 0); };
const LUZ_NOCHE = (X, o) => { X.luz(Object.assign({ hemi: 0.74, sol: 0.95, solC: 0xd6e2ff, contra: 1.0, cal: [2.6, 0.2, 2.0, 2.4, 0xffb868], fondo: 0x0a1330, suelo: 0x27345c }, o || {})); X.sombra(3.4, 0, 0.8, 0); };
const LUZ_SALA = (X, o) => { X.luz(Object.assign({ hemi: 0.78, sol: 1.2, contra: 0.7, cal: [1.8, 0, 2.6, 2, 0xffc890], fondo: 0x1a0810 }, o || {})); X.sombra(2.6, 0, 1.2, 0); };
// el boli cae de punta y se clava. a = segundos desde el fotograma 0 (negativo al final del vídeo: así empalma el bucle)
function caeBoli(a) {
  const b = a - TI, susto = { abre: 1.2, pup: 0.6, ojoG: 1.1, my: -0.5, cejaA: 1.1, cejaT: -0.35, bw: 0.17, bu: 0.2, bd: 0.36, bc: 0, bl: 0.45, fi: 0, fd: 0 };
  if (b < 0) return Object.assign(susto, { y: -0.04 + 4.2 * -b, aplasta: 1.09, lado: -0.1, mi: [0.44, 0.98 + 0.05 * Math.sin(a * 60), 0.08], md: [-0.44, 0.98 + 0.05 * Math.cos(a * 60), 0.08], pi: [0, 0, 1], pd: [0, 0, 1], eti: { larga: true, rz: 0.2 + 0.05 * Math.sin(a * 50), y: -0.19, rx: -0.35 } });
  const ab = b < 0.2 ? 0.04 : 0.04 + 1.16 * rebote(tramo(b, 0.2, 0.36)), mira = suave(tramo(b, 0.4, 0.55)) * (1 - suave(tramo(b, 0.86, 0.98))), gal = suave(tramo(b, 0.84, 1.06));
  return { y: -0.04, aplasta: 1 - 0.27 * cosa(b, 0, 27, 9), lado: 0.19 * vib(b, 0, 33, 3.6) - 0.05 * gal, giro: 0.1 * vib(b, 0, 21, 4), abre: ab, enf: b < 0.2 ? -0.4 : 0, pup: lerp(0.55, 0.95, tramo(b, 0.5, 0.9)), ojoG: 1 + 0.16 * pico(b, 0.2, 0.7), my: -0.95 * mira, cejaA: b < 0.2 ? -0.5 : 0.95 - 0.35 * gal, cejaI: 0.7 * gal, bw: b < 0.2 ? 0.27 : lerp(0.13, 0.27, gal), bo: b < 0.2 ? 0.14 : 0, bu: b < 0.2 ? 0 : 0.1 * (1 - gal), bd: b < 0.2 ? 0 : lerp(0.17, 0.1, gal), bl: 0.3 * (1 - gal), bt: 0.6 * gal, bc: b < 0.2 ? -0.05 : 0.17 * gal, risa: 0.4 * gal,
    mi: mezcla([0.5, 0.62 + 0.16 * vib(b, 0, 30, 4), 0.16], [0.5, 0.36, 0.3], suave(tramo(b, 0.72, 0.96))), md: mezcla([-0.5, 0.62 + 0.16 * vib(b, 0.02, 28, 4), 0.16], [-0.5, 0.36, 0.3], suave(tramo(b, 0.72, 0.96))), fi: 0.3 * gal, fd: 0.3 * gal, eti: { larga: true, rz: 0.26 * cosa(b, 0, 11.5, 3.6), y: -0.155 - 0.1 * imp(b, 0, 5), rx: 0.12 * vib(b, 0, 14, 3), esc: 1 + 0.12 * pico(b, 0.34, 0.6) } };
}
`;

// 0 · GANCHO: cae de punta con el precio al cuello; se cierran unas esposas; y el que las lleva
const E0 = function (t, s, e, W, X, F) {
  const B = W.B, { M, R } = MR(e), tB = M[1] - 0.1;
  if (s < tB) {
    LUZ_MESA(X); B.mesa({}); const p = caeBoli(s), b = s - TESP, sus = b > 0 ? 1 - tramo(b, 0.5, 0.7) : 0;
    if (b > -0.05) Object.assign(p, { y: -0.04 + 0.16 * pico(b, 0, 0.26), abre: 1.22, pup: 0.5, ojoG: 1.14, my: -0.15, cejaA: 1.1, cejaI: 0, cejaT: -0.5, bw: 0.24, bu: 0.06, bd: 0.1, bt: 1, bc: -0.08, bo: 0.05, risa: 0, mi: [0.5, 0.86 + 0.03 * vib(b, 0, 40, 2), 0.1], md: [-0.5, 0.86 + 0.03 * vib(b, 0.03, 40, 2), 0.1], fi: 0, fd: 0, lado: 0.06 * vib(b, 0, 40, 4) });
    B.boli(p); if (s < TI) B.rayas(0, 1.2, 2.9, -0.35, 0.9, 0.85, Math.floor(s * 30) * 7); else { B.grieta({ esc: 0.9 + 0.1 * tramo(s, TI, TI + 0.05) }); B.astillas(s, TI, 0, 0.02, 0, 1); X.polvo(s, TI, 0, 0, 0.1, 0.9); X.onda(0, s, TI, 0, 0.02, 0, 1.3); }
    const q = tramo(s, 1.22, 1.52), u = sale(q), ab = s < TESP - 0.05 ? 1 : 1 - tramo(s, TESP - 0.05, TESP), z = 1.5, te = 0.03 * vib(s, TESP, 60, 6);
    if (s > 1.22) B.esposas({ A: { x: lerp(-0.95, -0.275, u) + te, y: 1.1 - te, z, esc: 0.72, rz: lerp(-1.4, 0.24, u), ry: 0.12, abre: ab }, B: { x: lerp(0.95, 0.275, u) - te, y: 1.1 + te, z, esc: 0.72, rz: lerp(1.4, -0.24, u), ry: -0.12, abre: ab }, comba: 0.13 });
    if (b >= 0) { F.chispas(s, TESP, [-0.2, 0.95, z + 0.1], 0.36, 14); F.chispas(s, TESP + 0.01, [0.2, 0.95, z + 0.1], 0.36, 14); }
    camara(W, via(s, [[0, [0, 1.12, 3.62], [0, 1.0, 0]], [TI, [0, 1.06, 3.5], [0, 0.94, 0], 'r'], [1.2, [0, 1.03, 3.34], [0, 0.95, 0]], [TESP, [0, 1.03, 3.3], [0, 0.95, 0]], [TESP + 0.06, [0, 1.03, 3.42], [0, 0.95, 0], 'g'], [tB, [0, 1.02, 3.2], [0, 0.95, 0]]]), sacude(s, [[TI, 0.11], [TESP, 0.09]]));
    return;
  }
  // el que las lleva: sirena roja y azul, y el boli señalándolo
  const u = s - tB, fr = 2 * PI * 1.6 * u, rj = Math.max(0, Math.sin(fr + 0.6)), az = Math.max(0, -Math.sin(fr + 0.6)), tC = M[3] - 0.12, c = s - tC; LUZ_TIENDA(X, { hemi: 0.5, sol: 0.75, contra: 0.5, cal: [6.5 * rj, -1.1, 1.8, 1.7, 0xff1e2d], col: [7 * az, 1.1, 1.8, 1.7, 0x1f5bff] }); B.tienda(t, { bote: false, arbol: false });
  const ll = tramo(u, 0.1, 0.5), tem = 0.012 * Math.sin(s * 46);
  B.amigo('listo', { x: -0.1, z: -0.2, ry: 0.04, sinPies: true, mundo: true, mi: [0.05 + tem, 1.31 + 0.05 * Math.sin(s * 5), 0.36], md: [-0.25 + tem, 1.31 + 0.05 * Math.sin(s * 5 + 0.4), 0.36], ci: [0.7, -0.8, -0.2], cd: [-0.7, -0.8, -0.2], di: [0.05, 1, 0.25], dd: [-0.05, 1, 0.25], pi: [0, -0.3, -1], pd: [0, -0.3, -1], fi: 0.85, fd: 0.85, abre: 1.12, pup: 0.55, cejaA: 0.9, cejaT: -0.9, bw: 0.24 + 0.03 * Math.sin(s * 23), bu: 0.05, bd: 0.13, bt: 0.75, bc: -0.13, bz: 0, mx: c > 0 ? 0.8 : 0.5 * Math.sin(u * 4), my: -0.35, cab: [0.05, 0.12 * Math.sin(u * 5), 0.05 * Math.sin(u * 7)] });
  B.esposado('listo', { esc: 0.52, comba: 0.05 });
  B.boli({ x: 0.26, y: 0.965, z: 0.5, esc: 0.36, ry: c < 0 ? -0.35 : lerp(-0.35, -0.02, sale(tramo(c, 0, 0.16))), lado: c < 0 ? 0.12 : 0, abre: c < 0 ? 0.7 : 1.05, mx: c < 0 ? -0.9 : 0, my: c < 0 ? 0.4 : 0.1, cejaT: c < 0 ? 0.7 : -0.3, cejaA: c < 0 ? 0 : 0.8, bw: 0.2, bu: 0.05, bd: c < 0 ? 0.12 : 0.02, bc: c < 0 ? -0.08 : -0.12, md: c < 0 ? [-0.62, 0.66 + 0.05 * Math.sin(s * 16), 0.2] : mezcla([-0.62, 0.66, 0.2], [-0.5, 0.62, 0.25], tramo(c, 0, 0.15)), dd: c < 0 ? [-1, 0.25, 0] : [-0.8, 0.5, 0.2], pd: [0, 1, 0.3], fd: c < 0 ? 0.25 : 0, mi: c < 0 ? [0.3, 0.42, 0.2] : mezcla([0.3, 0.42, 0.2], [0.5, 0.62, 0.25], tramo(c, 0, 0.15)), di: c < 0 ? null : [0.8, 0.5, 0.2], pi: [0, 1, 0.3], fi: c < 0 ? 0.8 : 0 });
  const g = F.gota(0); [[-0.2, 1.86], [0.12, 1.9]].forEach(([x, y], i) => { const v = (s * 1.4 + i * 0.5) % 1, k = F.gota(i); X.pon(k, { x: x - 0.12 * v * (i ? -1 : 1), y: y + 0.12 * v - 0.4 * v * v, z: 0.12, esc: 0.9 * (1 - v) }); });
  camara(W, via(s, [[tB, [-0.06, 1.62, 2.42], [0.02, 1.53, 0]], [tC, [0.0, 1.6, 2.16], [0.02, 1.51, 0]], [tC + 0.2, [0.07, 1.54, 2.0], [0.07, 1.46, 0], 'g'], [e.fin - e.ini, [0.08, 1.53, 1.88], [0.08, 1.45, 0], 'r']]), sacude(s, [[tB, 0.03], [R[1].ini + 0.2, 0.04]]));
};

// 1 · DOS AMIGOS: a medias · se lo guarda · firma por detrás · con un boli prestado
const E1 = function (t, s, e, W, X, F) {
  const B = W.B, { M, R, D: DD } = MR(e), D = DD - 0.3 + TFIR, c1 = M[1] - 0.1, c2 = M[3] - 0.1, c3 = M[5] - 0.12, tH = R[0].ini + 0.02, DE = B.decimo(0);
  if (s < c1) {
    LUZ_TIENDA(X); B.tienda(t, { bote: [-0.41, 0.965, 0.8] }); const k = suave(tramo(s, tH - 0.24, tH - 0.09)), h = tramo(s, tH - 0.09, tH), pp = Math.sin(s * 7), alz = 0.012 * pp;
    DE.pon({ x: 0.03, y: 1.13 + alz, z: 0.44, esc: 0.6, rz: 0.03 * Math.sin(s * 5), curva: 0.25, mitad: tramo(s, tH, tH + 0.12) });
    const mano = (sg) => mezcla(mezcla([sg * 0.13, 1.33, 0.32], [sg * 0.24, 1.5, 0.3], k), [sg * 0.022, 1.52, 0.3], h * h), tr = s > tH ? 0.02 * vib(s, tH, 40, 8) : 0, G = tH + 0.02, fe = s > tH ? 1 : 0;
    B.amigo('bueno', { x: -0.34, z: -0.12, ry: 0.22, sinPies: true, mundo: true, y: 0.1 + 0.03 * Math.abs(Math.sin(s * 6)) * fe, md: DE.punto(-0.6, -0.27, 0.02), dd: [0.28, 0.85, 0.3], pd: [0, 0.2, -1], fd: 0.7, mi: mano(-1).map((v, i) => v + (i === 0 ? tr : 0)), di: [0.15, 1, 0], pi: [1, 0, 0.1], fi: 0.05, abre: fe ? 0.75 : 1, risa: 0.4 + 0.6 * fe, cejaA: 0.6, bw: 0.32, bu: 0.02, bd: 0.1 + 0.1 * fe, bt: 0.5, bl: 0.4 * fe, bc: 0.19, mx: 0.35, cab: [0, 0.1, 0.05 * pp] });
    B.amigo('listo', { x: 0.4, z: -0.2, ry: -0.24, sinPies: true, mundo: true, mi: DE.punto(0.6, -0.27, 0.02), di: [-0.28, 0.85, 0.3], pi: [0, 0.2, -1], fi: 0.7, md: mano(1).map((v, i) => v + (i === 0 ? -tr : 0)), dd: [-0.15, 1, 0], pd: [-1, 0, 0.1], fd: 0.05, abre: 0.72, risa: 0.3, cejaA: 0.5, cejaT: 0.1, bw: 0.27, bd: 0.06, bt: 0.8, bc: 0.15, mx: -0.35, cab: [0, -0.08, -0.04 * pp] });
    F.golpe(0, s, tH, [0, 1.56, 0.42], 0.24);
    B.boli({ x: -0.41, y: 1.07, z: 0.8, esc: 0.3, ry: 0.3, mx: s < tH ? 0.5 : 0.9, my: 0.5, abre: 0.85, bw: 0.22, bc: 0.14, cejaA: 0.5, mi: [0.3, 0.12, 0.2], md: [-0.3, 0.12, 0.2], di: [0, -1, 0.4], dd: [0, -1, 0.4], fi: 0.6, fd: 0.6, lado: 0.04 * pp });
    camara(W, via(s, [[0, [0.06, 1.62, 3.1], [-0.01, 1.42, 0]], [c1, [-0.02, 1.56, 2.74], [-0.01, 1.4, 0]]]), sacude(s, [[tH, 0.03]]));
  } else if (s < c2) {
    // se lo guarda en el bolsillo, dos palmaditas y guiño
    LUZ_TIENDA(X); B.tienda(t, { bote: [-0.26, 0.965, 0.42], arbol: false }); const u = s - c1, b0 = c2 - c1, tG = M[2] - c1 + 0.02, p1 = tG + 0.26, p2 = tG + 0.46, baja = suave(tramo(u, tG - 0.05, tG + 0.2)), pal = (x) => pico(u, x - 0.09, x + 0.07), qt = suave(tramo(u, tG + 0.08, tG + 0.2)), gu = tramo(u, p2 + 0.12, p2 + 0.18), L = B.quien('listo'), base = { x: 0.06, z: -0.12, ry: -0.06, sinPies: true };
    const pose = Object.assign({}, base, { abre: 0.7, guina: gu, cejaA: 0.4, cejaI: 0.5 * gu, cejaT: 0.3, bw: 0.28, bd: 0.05 + 0.03 * gu, bt: 0.9, bc: 0.18, bz: 0.05, mx: u < tG ? 0.4 : 0, my: u < tG ? -0.6 : 0, risa: 0.3, cab: [u < tG ? 0.12 : 0, 0.05, -0.05 * gu], lado: 0.02 * Math.sin(u * 9) });
    B.amigo('listo', pose); const arr = L.en([0.112, 1.2, 0.175]), den = L.en([0.112, 1.115, 0.16]), P = mezcla(mezcla([-0.12, 1.28, 0.34], [arr[0], arr[1] + 0.12, arr[2] + 0.03], suave(tramo(u, 0, tG - 0.05))), den, baja), toca = L.en([0.13, 1.12, 0.215]);
    DE.pon({ x: P[0], y: P[1], z: P[2], esc: lerp(0.42, 0.26, suave(tramo(u, 0.0, tG - 0.03))), ry: lerp(0.0, 0.5, tramo(u, 0, tG)), rz: lerp(-0.12, PI / 2, suave(tramo(u, 0.05, tG - 0.06))) });
    const H = baja < 0.6 ? [P[0] - 0.02, P[1] + 0.05 - 0.1 * baja, P[2] + 0.05] : mezcla([den[0] - 0.02, den[1] + 0.06, den[2] + 0.08], [toca[0] - 0.02, toca[1] - 0.02, toca[2] + 0.1 - 0.085 * Math.max(pal(p1), pal(p2))], qt);
    B.amigo('listo', Object.assign(pose, { mundo: true, md: H, dd: baja < 0.6 ? [0.4, 0.7, 0.1] : [0.75, 0.55, 0.1], pd: baja < 0.6 ? [0, 0, 1] : [0, 0, -1], fd: baja < 0.6 ? 0.55 : 0.06, cd: [-0.7, -0.6, 0.2], mi: [0.38, 0.98, 0.25], aplasta: 1 - 0.02 * Math.max(pal(p1), pal(p2)) })); [p1, p2].forEach((x, i) => { F.humo(u, x, [toca[0], toca[1], toca[2] + 0.06], 0.16, 7, null, 0.35); });
    if (gu > 0) { const b = L.en('boca'); F.chispas(u, p2 + 0.18, [b[0] + 0.05, b[1] + 0.01, b[2] + 0.08], 0.16, 7); X.halo({ x: b[0] + 0.05, y: b[1] + 0.01, z: b[2] + 0.1, esc: 0.3 * pico(u, p2 + 0.14, p2 + 0.5), op: 1 }); }
    B.boli({ x: -0.26, y: 1.145, z: 0.42, esc: 0.33, ry: 0.28, mx: 0.9, my: 0.65, abre: u < p1 ? 1.05 : lerp(1.05, 0.42, tramo(u, p1, p1 + 0.12)), cejaT: 0.7 * tramo(u, p1, p1 + 0.12), cejaI: 0.9 * tramo(u, p2, p2 + 0.1), bw: 0.16, bc: -0.08, bz: 0.12, mi: [0.3, 0.12, 0.2], md: [-0.3, 0.12, 0.2], di: [0, -1, 0.4], dd: [0, -1, 0.4], fi: 0.6, fd: 0.6 });
    camara(W, via(u, [[0, [-0.08, 1.66, 2.16], [-0.02, 1.57, 0]], [tG, [-0.05, 1.64, 2.0], [-0.01, 1.57, 0]], [b0, [-0.04, 1.64, 1.9], [0, 1.57, 0]]]), sacude(u, [[p1, 0.012], [p2, 0.016]]));
  } else if (s < c3) {
    // el otro se lo saca del bolsillo, lo planta boca abajo y coge el boli del bote
    LUZ_TIENDA(X); const u = s - c2, d = c3 - c2, a1 = 0.16 * d, a2 = 0.3 * d, a3 = 0.52 * d, b1 = 0.56 * d, b2 = 0.7 * d; B.tienda(t, { bote: [-0.42, 0.965, 0.66] }); const L = B.quien('listo'), pL = { x: 0.42, z: -0.2, ry: -0.2, sinPies: true, abre: lerp(0.65, 1.15, tramo(u, a2, a2 + 0.08)), pup: lerp(1, 0.6, tramo(u, a2, a2 + 0.08)), mx: -0.4, my: -0.6, cejaA: lerp(0.2, 1, tramo(u, a2, a2 + 0.08)), bw: 0.14, bu: 0.04 * tramo(u, a2, a2 + 0.08), bd: 0.14 * tramo(u, a2, a2 + 0.08), bc: 0, cab: [0.12, -0.05, 0], mi: [0.4, 1.12, 0.36], md: [-0.34, 1.1, 0.4] };
    B.amigo('listo', pL); const den = L.en([0.112, 1.13, 0.17]), sac = tramo(u, a1, a2), cae_ = tramo(u, a2, a3), me = [0.04, 0.978, 0.52], P = u < a1 ? den : u < a2 ? mezcla(den, [den[0] - 0.06, den[1] + 0.26, den[2] + 0.2], sale(sac)) : mezcla([den[0] - 0.06, den[1] + 0.26, den[2] + 0.2], me, cae_ * cae_).map((v, i) => v + (i === 1 ? 0.22 * Math.sin(PI * cae_) : 0));
    DE.pon({ x: P[0], y: P[1], z: P[2], esc: lerp(0.26, 0.6, suave(tramo(u, a1, a3))), rx: (PI / 2 - 0.02) * suave(cae_), ry: lerp(0.4, PI, suave(tramo(u, a1, a3))), rz: lerp(PI / 2, 0.06, suave(tramo(u, a1, a3))) });
    const tM = u < a1 ? mezcla([0.05, 1.3, 0.35], [den[0] - 0.01, den[1] + 0.07, den[2] + 0.06], suave(tramo(u, 0, a1))) : u < a3 ? [P[0] - 0.02, P[1] + 0.04, P[2] + 0.05] : [0.2, 1.0, 0.52], bo = [-0.42, 0.965, 0.66], sube = suave(tramo(u, b2, d)), bp = mezcla([bo[0], 1.145, bo[2]], [0.02, 1.07, 0.62], sube);
    B.amigo('bueno', { x: -0.38, z: -0.12, ry: 0.22, sinPies: true, mundo: true, mi: tM, di: u < a3 ? [0.5, 0.5, 0.2] : [0.3, 0, 1], pi: u < a3 ? [0, 0, 1] : [0, -1, 0], fi: u < a3 ? 0.6 : 0.05, md: u < b1 ? [-0.62, 1.05, 0.4] : mezcla(mezcla([-0.62, 1.05, 0.4], [bo[0] - 0.02, 1.62, bo[2] - 0.02], suave(tramo(u, b1, b2))), [bp[0], bp[1] + 0.52, bp[2] - 0.02], sube), dd: [0.1, -1, 0.2], pd: [0, 0, 1], fd: u < b2 ? 0.2 : 0.75, abre: 1, my: u > a3 ? -0.7 : 0, mx: u > b1 ? -0.4 : 0.6, cejaA: 0.7, cejaT: 0.15, bw: 0.26, bd: 0.08, bt: 0.4, bc: 0.14, risa: 0.4, cab: [u > a3 ? 0.16 : 0, u > b1 ? -0.1 : 0.12, 0] });
    if (u > a3) { X.polvo(u, a3, me[0], me[1], me[2], 0.32); F.golpe(1, u, a3, [0.04, 1.06, 0.62], 0.2); }
    const ag = u > b2 ? 1 : 0; B.boli({ x: bp[0], y: bp[1] - (ag ? 0 : 0), z: bp[2], esc: 0.34, ry: 0.15, lado: ag ? 0.2 * Math.sin(u * 26) * (1 - sube * 0.6) : 0, abre: 1.15, pup: ag ? 0.6 : 0.9, ojoG: ag ? 1.1 : 1, my: ag ? 0.4 : 0.6, mx: ag ? 0 : 0.7, cejaA: ag ? 1 : 0.4, bw: 0.14, bu: 0.12 * ag, bd: 0.2 * ag, bl: 0.4, mi: ag ? [0.44, 0.7 + 0.1 * Math.sin(u * 30), 0.1] : [0.3, 0.12, 0.2], md: ag ? [-0.44, 0.7 + 0.1 * Math.cos(u * 30), 0.1] : [-0.3, 0.12, 0.2], di: ag ? null : [0, -1, 0.4], dd: ag ? null : [0, -1, 0.4], fi: ag ? 0 : 0.6, fd: ag ? 0 : 0.6 });
    camara(W, via(u, [[0, [-0.02, 1.6, 2.85], [-0.06, 1.42, 0]], [a3, [-0.03, 1.64, 2.75], [-0.05, 1.39, 0]], [d, [0.0, 1.64, 2.5], [0, 1.36, 0.1]]]), sacude(u, [[a3, 0.035]]));
  } else {
    // primer plano: firma con la lengua fuera; los dos, el boli y el dueño de la mano
    const u = s - c3, d = D - c3, uf = tramo(u, 0.06, d - 0.3), fir = uf < 0.72 ? uf * 1.0 : lerp(0.72, 1, sale(tramo(uf, 0.72, 1))), fin = tramo(u, d - 0.3, d - 0.16); LUZ_MESA(X, { cal: [2.5, -1.2, 3.0, 2.2, 0xffc890], hemi: 0.8 }); B.mesa({ neon: false, cosas: false });
    DE.pon({ x: 0.0, y: 0.012, z: 0.42, esc: 1.2, rx: PI / 2, ry: PI, firma: fir }); const f = B.firmaEn(fir), g2 = B.firmaEn(Math.min(1, fir + 0.012)), vx = Math.max(-1, Math.min(1, (g2[0] - f[0]) / 60)), vy = Math.max(-1, Math.min(1, (g2[1] - f[1]) / 60)), T0 = DE.dorso(f[0], f[1], 0), alza = 0.25 * fin * (1 - 0.4 * fin), le = 1 - fin;
    B.boli({ x: T0[0], y: T0[1] + alza, z: T0[2], esc: 0.9, lado: -0.13 - 0.2 * vx + 0.22 * fin, incl: 0.08 + 0.12 * vy, giro: 0.12 * vx, abre: 0.72 + 0.3 * fin, my: -0.95 * le, mx: -0.2 * le, cejaT: 0.75 * le, cejaA: 0.1 + 0.8 * fin, bw: 0.2, bc: 0.05 + 0.14 * fin, leng: le > 0.02 ? 1.25 : 0, lengX: 0.9, lengR: 0.35 * Math.sin(u * 13), mi: [0.4, 0.62 + 0.05 * Math.sin(u * 17), 0.2], md: [-0.4, 0.62 + 0.05 * Math.cos(u * 17), 0.2], fi: 0.9, fd: 0.9, aplasta: 1 + 0.03 * Math.sin(u * 24) * le });
    const cp = B.deBoli([0, 1.6, 0]), bx = -0.34 + 0.18 * T0[0], hx = cp[0] - 0.02;
    B.amigo('bueno', { x: bx, y: -2.74, z: -1.45, esc: 2.6, ry: 0.1, sinPies: true, mundo: true, mi: [hx, cp[1] + 0.13, cp[2] - 0.05], di: [0.05, -1, 0.25], pi: [-0.2, 0, 1], fi: 0.62, ci: [0.6, 0.6, -0.3], md: [bx - 0.95, 0.1, 0.0], dd: [0.4, 0, 1], pd: [0, -1, 0], fd: 0.05, abre: 0.74, my: -0.85, mx: 0.5 * (T0[0] - bx), cejaT: 0.5 * le, cejaA: 0.7 * fin, bw: 0.24, bd: 0.02 + 0.1 * fin, bu: 0, bt: 0.8 * fin, bc: 0.1 + 0.08 * fin, leng: 1.3 * le, lengR: 0.35 * Math.sin(u * 13), cab: [-0.1, 0.12 * T0[0], 0.07 * Math.sin(u * 13)] });
    const v = (u * 1.5) % 1, ca = B.deBoli([-0.2, 1.12, 0.15]); X.pon(F.gota(0), { x: ca[0] - 0.22 * v, y: ca[1] + 0.2 * v - 0.7 * v * v, z: ca[2], esc: 2.4 * (1 - v) * le });
    if (fin > 0) F.chispas(u, d - 0.3, [T0[0], T0[1] + 0.05, T0[2] + 0.1], 0.5, 12);
    camara(W, via(u, [[0, [-0.06, 2.02, 3.75], [-0.04, 0.72, 0.2]], [d, [0.12, 1.88, 3.5], [0.1, 0.74, 0.2]]]));
  }
};

// 2 · TOCAN 125.000 €: el décimo de oro · el banco, de puntillas · y no reparte
const E2 = function (t, s, e, W, X, F) {
  if (s < TFIR) return E1(t, s + (e.ini - ESC[1].ini), ESC[1], W, X, F);
  const B = W.B, { M, R, D: DD } = MR(e), D = DD - 0.3, c1 = M[1] - 0.1, c2 = M[3] - 0.1;
  if (s < c1) {
    const t0 = R[0].ini - 0.02, k = tramo(s, t0 - 0.26, t0), ro = rebote(tramo(s, t0 - 0.02, t0 + 0.26)), tA = c1 - 0.34, rob = sale(tramo(s, tA, tA + 0.2)), gl = 0.4 + 0.6 * tramo(s, 0, t0); X.luz({ hemi: 0.72, sol: 1.1, contra: 0.6, cal: [3.6 * gl * (1 - 0.7 * rob), 0, 1.9, 1.5, 0xffc44a], fondo: 0x3a1804 }); X.sombra(3, 0, 1, 0);
    B.sol({ y: 1.6, z: -2.4, esc: 7.6, rz: s * 0.4 + 0.5 * tramo(s, t0, t0 + 0.2), tono: 'oro' }); const L = B.quien('listo'), sal = s > t0 ? 0.13 * Math.abs(Math.sin((s - t0) * 9.5)) * (1 - 0.6 * rob) : 0, yy = -0.34;
    const pl = { x: 0.4, y: yy + 0.35 * sal, z: 0, ry: -0.2, sinPies: false, abre: s < t0 ? 1.0 : lerp(1.15, 0.5, tramo(s, tA - 0.42, tA - 0.2)), pup: s < t0 ? 1 : 0.8, mx: s < t0 ? 0.3 : lerp(-0.2, -1, tramo(s, tA - 0.42, tA - 0.24)), my: s < t0 ? -0.9 : lerp(0.9, 0.1, tramo(s, tA - 0.42, tA - 0.24)), cejaA: 0.8, cejaT: lerp(-0.2, 1, tramo(s, tA - 0.42, tA - 0.2)), bw: s < t0 ? 0.1 : 0.27, bu: s < t0 ? 0.05 : 0.02, bd: s < t0 ? 0.1 : 0.09, bt: 0.9, bc: s < t0 ? 0 : 0.18, cab: [s < t0 ? 0.2 : lerp(-0.18, 0, tramo(s, tA - 0.4, tA - 0.2)), -0.1, 0] };
    B.amigo('listo', pl); const bol = L.en([0.112, 1.15, 0.2]), arr = [0, 1.83 + 0.03 * Math.sin(s * 6), 0.55], pos = mezcla(mezcla(bol, arr, sale(k)), [0.3, 1.06, 0.45], rob), esD = lerp(lerp(0.2, 0.92, ro), 0.26, rob);
    if (s > t0 - 0.26) B.decimo(1).pon({ x: pos[0], y: pos[1], z: pos[2], esc: esD, cara: 'oro', rz: lerp(-1.6, 0, sale(k)) + 0.03 * Math.sin(s * 5) - 0.6 * rob, ry: 0.12 * Math.sin(s * 4), curva: 0.2 * Math.sin(s * 5), luz: 0.6 });
    B.amigo('listo', Object.assign(pl, { mundo: true, mi: rob > 0 ? mezcla([0.72, 1.25, 0.3], [pos[0] + 0.12, pos[1], pos[2] + 0.05], suave(tramo(s, tA - 0.1, tA + 0.02))) : [0.72, 1.2 + 0.2 * sal, 0.3], di: [-0.3, 0.8, 0.2], pi: [0, 0, -1], fi: rob > 0 ? 0.75 : 0.1, md: rob > 0 ? mezcla([0.12, 1.12, 0.35], [pos[0] - 0.12, pos[1], pos[2] + 0.05], suave(tramo(s, tA - 0.1, tA + 0.02))) : [0.14, 1.02 + 0.2 * sal, 0.35], dd: [0.3, 0.8, 0.2], pd: [0, 0, -1], fd: rob > 0 ? 0.75 : 0.1 }));
    X.halo({ x: bol[0], y: bol[1], z: bol[2] + 0.05, esc: 0.5 + 0.7 * tramo(s, 0, t0), op: 0.95 * (1 - tramo(s, t0, t0 + 0.2)), color: 0xffd66a }); if (s > t0 - 0.1) X.halo({ x: pos[0], y: pos[1], z: -1.2, esc: 4.6 * ro * (1 - rob), op: 0.5, color: 0xfff0b8 });
    B.amigo('bueno', { x: -0.4, y: yy + 0.06 + sal, z: 0, ry: 0.2, sinPies: false, mi: s < t0 ? [0.36, 0.7, 0.3] : [0.42, 1.5 + 0.06 * Math.sin(s * 19), 0.1], md: s < t0 ? [-0.4, 0.7, 0.3] : [-0.42, 1.5 + 0.06 * Math.cos(s * 19), 0.1], ci: [1, 0, 0], cd: [-1, 0, 0], fi: 0.05, fd: 0.05, pi: [0, 0, 1], pd: [0, 0, 1], abre: s < t0 ? 1.05 : 1.1, mx: s < t0 ? 0.8 : 0.1, my: s < t0 ? -0.2 : 0.8, cejaA: 1, bw: s < t0 ? 0.12 : 0.34, bu: 0.05, bd: s < t0 ? 0.12 : 0.34, bt: 0.32, bl: 0.5, bc: 0.13, cab: [s < t0 ? 0.05 : -0.2, 0.1, 0.06 * Math.sin(s * 9)] });
    const cb = s > t0 ? 0.3 * Math.abs(Math.sin((s - t0) * 7)) * Math.exp(-(s - t0) * 1.1) : 0; B.boli({ x: 0.0, y: 0.5 + 0.5 * sal, z: 1.0, esc: 0.48, abre: 1.2, pup: 0.7, ojoG: 1.1, my: s < t0 ? 0.4 : 0.9, mx: s < t0 ? 0.6 : 0, cejaA: 1, bw: 0.2, bu: 0.1, bd: s < t0 ? 0.12 : 0.36, bl: 0.5, bc: 0.04, capY: cb, capR: 0.5 * cb, mi: [0.46, 0.98 + 0.08 * Math.sin(s * 21), 0.1], md: [-0.46, 0.98 + 0.08 * Math.cos(s * 21), 0.1], fi: 0, fd: 0 });
    F.confeti(s, t0, [0, 1.75, 0.5], 1.0, 46, 1.6); X.lluvia(s, t0, { n: 46, dur: 0.9, de: [0, 3.2, 0.3], abre: [1.5, 0.3, 0.8], v: [0, -0.6, 0], dv: [0.4, 0.5, 0.3], suelo: -2, sem: 3, esc: 0.62, g: 6 });
    camara(W, via(s, [[0, [0.2, 1.36, 2.7], [0.17, 1.26, 0]], [t0 - 0.24, [0.18, 1.36, 2.55], [0.15, 1.26, 0]], [t0 + 0.1, [0, 1.56, 3.35], [0, 1.5, 0], 'g'], [c1, [0.03, 1.52, 3.05], [0.03, 1.45, 0]]]), sacude(s, [[t0, 0.05]]));
  } else if (s < c2) {
    // sale del banco de puntillas, con el saco y un dedo en los labios
    const u = s - c1, d = c2 - c1, x = lerp(-0.62, 0.42, tramo(u, 0, d * 0.92)), pa = u * 11.5, st = Math.sin(pa); LUZ_NOCHE(X); X.navidad(t, 0.8); B.fachada({ txt: 'BANCO', y: -0.72, z: -1.9, esc: 1 });
    const zz = 0.9, P = { x, y: 0.05 + 0.05 * Math.abs(st), z: zz, ry: 0.42, sinPies: false, incl: 0.16, lado: 0.03 * st, abre: 0.85, mx: u < d * 0.45 ? -0.9 : 0.5, my: 0, cejaA: 0.7, cejaT: 0.5, bw: 0.12, bu: 0.02, bd: 0.05, bc: 0.02, cab: [-0.05, u < d * 0.45 ? -0.6 : -0.4, 0], ti: [0.09, 0.06 + 0.16 * Math.max(0, st), 0.12 * Math.cos(pa), 0.75], td: [-0.09, 0.06 + 0.16 * Math.max(0, -st), -0.12 * Math.cos(pa), 0.75] };
    B.amigo('listo', P); const L = B.quien('listo'), bo = L.en('boca'), sx = x - 0.3, sy = 0.86 + 0.05 * Math.abs(st); B.saco('100.500 €', { x: sx, y: sy, z: zz + 0.24, esc: 0.86, ry: 0.06, rz: 0.12 + 0.05 * st });
    B.amigo('listo', Object.assign(P, { mundo: true, md: [sx + 0.03, sy + 0.5, zz + 0.25], dd: [-0.2, 1, 0], pd: [0, 0, 1], fd: 0.9, mi: [bo[0] + 0.03, bo[1] - 0.12, bo[2] + 0.05], di: [-0.08, 1, 0.05], pi: [-1, 0, -0.2], fi: 0.5, ci: [1, -0.6, 0.2] }));
    for (let i = 0; i < 3; i++) { const ti = d * (0.14 + 0.28 * i); F.humo(u, ti, [lerp(-0.62, 0.42, ti / d) - 0.05, 0.05, zz + 0.05, 1], 0.24, 6, null, 0.4); }
    B.boli({ x: -0.34, y: 0.36, z: 1.9, esc: 0.44, ry: 0.42, lado: 0.06, mx: lerp(-0.2, 1, tramo(u, 0, d)), my: 0.55, abre: 0.55 + 0.5 * tramo(u, d * 0.5, d * 0.62), cejaT: 0.6, cejaI: 0.7 * tramo(u, d * 0.5, d * 0.62), bw: 0.14, bu: 0.0, bd: 0.12 * tramo(u, d * 0.5, d * 0.62), bc: -0.05, mi: [0.3, 0.46, 0.25], md: [-0.3, 0.46, 0.25] });
    camara(W, via(u, [[0, [-0.12, 1.5, 4.7], [0, 1.45, 0]], [d, [0.12, 1.36, 4.2], [0.08, 1.36, 0]]]));
  } else {
    // la mano tendida; el otro silba, y el boli se pone rojo
    const u = s - c2, d = D - c2, tR = R[3].ini - c2, ra = suave(tramo(u, 0.2, tR + 0.12)), ex = tR + TEX; LUZ_NOCHE(X, { cal: [2.8, -0.4, 1.9, 2.2, 0xffc890] }); X.navidad(t, 0.7); B.fachada({ txt: 'BANCO', x: 0.2, y: -1.12, z: -3.2 });
    B.amigo('bueno', { x: -0.42, z: 0.15, ry: 0.42, sinPies: true, mundo: true, mi: [0.0 + 0.02 * Math.sin(u * 9), 1.0 + 0.03 * Math.sin(u * 9), 0.62], di: [1, 0.1, 0.35], pi: [0, 1, 0.1], fi: 0.0, md: [-0.72, 0.75, 0.35], abre: 1.05, pup: 0.85, cejaA: 0.8, cejaT: -0.9, bw: 0.17, bu: 0.03, bd: 0.1 + 0.05 * Math.sin(u * 15), bl: 0.4, bc: -0.08, mx: 0.8, my: 0.2, cab: [-0.05, 0.25, -0.06] });
    const si = 0.5 + 0.5 * Math.sin(u * 12), PL = { x: 0.36, y: 0.02 * si, z: 0.1, ry: 0.5, sinPies: true, abre: 0.62, mx: 0.5, my: 1, cejaA: 1, cejaT: -0.1, bw: 0.075, bu: 0.035 + 0.015 * si, bd: 0.045 + 0.015 * si, bc: 0, cab: [-0.34, 0.2, 0.08 * Math.sin(u * 6)], lado: 0.03 * Math.sin(u * 6) };
    B.amigo('listo', PL); const bo = B.quien('listo').en('boca'), sc = [0.24, 0.66, 0.5]; B.saco('100.500 €', { x: sc[0], y: sc[1], z: sc[2], esc: 0.76, ry: -0.05, rz: 0.03 * Math.sin(u * 6) }); B.amigo('listo', Object.assign(PL, { mundo: true, mi: [sc[0] + 0.24, sc[1] + 0.34, sc[2] + 0.22], di: [-1, 0.2, 0.3], pi: [-0.3, 0, -1], fi: 0.35, md: [sc[0] - 0.22, sc[1] + 0.36, sc[2] + 0.2], dd: [1, 0.2, 0.3], pd: [0.3, 0, -1], fd: 0.35 }));
    B.notas(u, 0.05, d - 0.2, [bo[0] + 0.02, bo[1] + 0.04, bo[2]], 0.62, 0.2);
    const va = u > ex ? 1 : 0, y0 = 0.52; B.boli({ x: -0.17, y: y0 + 0.02 * va * Math.sin(u * 70), z: 1.25, esc: 0.46, ry: 0.0, rabia: ra, lado: 0.03 * ra * Math.sin(u * 60), aplasta: va ? 1 + 0.12 * vib(u, ex, 28, 5) : 1 - 0.08 * ra, abre: 0.85, enf: 0.5 * ra, cejaT: 1.1 * ra, cejaA: -0.2 * ra, pup: 0.75, my: 0.1, bw: 0.27, bu: 0.05, bd: 0.09 + 0.1 * va, bt: 1 - 0.4 * va, bc: -0.1, mi: [0.38, 0.3, 0.24], md: [-0.38, 0.3, 0.24], fi: 1, fd: 1, capY: va ? 3.2 * (1 - Math.exp(-(u - ex) * 4)) : 0, capX: 0, capR: va ? 5 * (u - ex) : 0 });
    if (va) { [0, 0.09, 0.18, 0.28].forEach((k, i) => F.humo(u, ex + k, [-0.17 + 0.03 * (i - 1.5), y0 + 0.56, 1.25], 0.4, 9, [0, 1.3], 0.5)); }
    camara(W, via(u, [[0, [0.02, 1.36, 3.2], [0, 1.22, 0]], [tR, [0.04, 1.32, 2.95], [0.03, 1.2, 0]], [d, [0.05, 1.28, 2.8], [0.06, 1.19, 0]]]), sacude(u, [[ex, 0.04]]));
  }
};

// 3 · EL SUPREMO: años de calendario · mazo · año y medio · la mitad
const E3 = function (t, s, e, W, X, F) {
  const B = W.B, { M, R, D: DD } = MR(e), D = DD - 0.3, c1 = M[2] - 0.12, c2 = Math.max(M[3] - 0.02, R[1].fin + 0.26), c3 = M[5] - 0.08;
  if (s < TRAB) return E2(t, s + (e.ini - ESC[2].ini), ESC[2], W, X, F);
  if (s < c1) {
    X.luz({ hemi: 0.85, sol: 1.2, solC: 0xffd2a8, contra: 1.2, cal: [1.6, 1.4, 1.6, 1.6, 0xffa95a], fondo: 0x7b2f7f, suelo: 0x5b2a5e }); X.sombra(3, 0, 1, 0); B.isla({ x: -0.22, y: 2.0, z: -3.2, esc: 0.4 });
    const f = tramo(s, TRAB + 0.22, c1 - 0.14) * 9, i = Math.min(8, Math.floor(f)), a = f >= 9 ? 0 : f - i, ho = (n) => ['TENERIFE', String(2013 + n), null, n % 2 ? '#0f766e' : '#c2410c'], bar = tramo(f, 1.5, 8.6);
    X.calendario({ x: -0.235, y: 1.64 + 0.02 * Math.sin(s * 40) * (f < 9 && f > 0 ? 1 : 0), z: 0, esc: 0.88, ry: 0.1, abajo: ho(f >= 9 ? 9 : i + 1), hoja: f >= 9 ? null : ho(i), a: suave(a) }); if (f <= 0) X.calendario({ x: -0.235, y: 1.64, z: 0, esc: 0.88, ry: 0.1, abajo: ho(0), hoja: null });
    B.boli({ x: 0.32, y: 0.24, z: 0.5, esc: 0.6, ry: -0.22, lado: 0.03 * Math.sin(s * 8), barba: bar, abre: lerp(0.95, 0.45, bar), cejaA: 0.3, cejaT: -0.2 * bar, mx: -0.6, my: 0.35, bw: 0.14, bc: -0.08, mi: [0.3, 0.4 + 0.07 * Math.max(0, Math.sin(s * 22)), 0.3], md: [-0.28, 0.44, 0.3], di: [-0.6, 0.6, 0.3], fi: 0.3, fd: 0.7 });
    camara(W, via(s, [[TRAB, [0.0, 1.24, 3.3], [0.03, 1.18, 0]], [c1, [0.03, 1.2, 3.0], [0.04, 1.15, 0]]]));
  } else if (s < c2) {
    const u = s - c1, tM = R[1].fin + 0.02 - c1, a = u < tM - 0.12 ? 0.3 + 0.45 * suave(tramo(u, 0, tM - 0.14)) : 0.75 * (1 - Math.pow(tramo(u, tM - 0.12, tM), 1.6)); LUZ_SALA(X); B.estrado({ rot: 1.94, re: 0.66 }); const g = u > tM ? 0.1 * vib(u, tM, 30, 8) : 0;
    B.mazo({ x: 0.2, y: 0.9 + (u > tM ? 0.02 * Math.abs(vib(u, tM, 40, 9)) : 0), z: 0.35, ry: 0.32, esc: 0.72, a: a + (u > tM ? 0.12 * Math.abs(vib(u, tM, 26, 9)) : 0) });
    B.boli({ x: -0.34, y: 0.91 + Math.max(0, 0.14 * pico(u, tM, tM + 0.22)), z: 0.42, esc: 0.44, ry: 0.2, barba: 1, abre: u < tM ? 0.8 : 1.2, pup: u < tM ? 1 : 0.6, mx: 0.5, my: 0.4, cejaA: u < tM ? 0.4 : 1, bw: 0.12, bd: 0.06, mi: [0.4, 0.98, 0.16], di: [0, 1, 0], pi: [0, 0, 1], fi: 0, md: [-0.02, 0.44, 0.34], dd: [1, 0.3, 0.2], pd: [0, 0, -1], fd: 0.1, lado: g });
    if (u > tM) { F.golpe(0, u, tM, [0.16, 1.14, 0.75], 0.34); X.polvo(u, tM, 0.2, 1.0, 0.35, 0.5); X.onda(0, u, tM, 0.2, 1.02, 0.35, 0.8); }
    camara(W, via(u, [[0, [0.05, 1.5, 2.9], [0, 1.36, 0]], [tM - 0.05, [0.02, 1.46, 2.7], [0, 1.34, 0]], [c2 - c1, [0, 1.44, 2.55], [0, 1.32, 0], 'g']]), sacude(u, [[tM, 0.08]]));
  } else if (s < c3) {
    // año y medio: las esposas se cierran en sus muñecas
    const u = s - c2, tA = Math.max(M[3] - c2 + 0.06, 0.1), tE = M[4] - c2 - 0.12; LUZ_SALA(X, { cal: [2.1, -0.3, 2.4, 2, 0xffd0a0] }); B.estrado({ rot: false }); const ya = tramo(u, tE - 0.16, tE), q = suave(tramo(u, tA, tE - 0.12)), tem = u > tE ? 0.01 * Math.sin(u * 55) : 0;
    B.amigo('listo', { x: 0.02, y: 0.08 * pico(u, tA, tA + 0.2) - 0.2, z: -0.35, ry: 0, sinPies: true, mundo: true, mi: mezcla([0.3, 0.98, 0.25], [0.15 + tem, 1.22, 0.3], q), md: mezcla([-0.3, 0.98, 0.25], [-0.13 + tem, 1.22, 0.3], q), ci: [0.8, -0.7, -0.2], cd: [-0.8, -0.7, -0.2], di: [0.04, 1, 0.35], dd: [-0.04, 1, 0.35], pi: [0, -0.3, -1], pd: [0, -0.3, -1], fi: 0.3 + 0.55 * ya, fd: 0.3 + 0.55 * ya, abre: 1.15, pup: u > tA ? 0.5 : 0.9, my: u > tE ? -0.7 : 0.8, cejaA: 1, cejaT: -0.8, bw: 0.25, bu: 0.05, bd: 0.16, bt: 0.6, bc: -0.12, bz: 0, cab: [u > tE ? 0.14 : -0.12, 0.05 * Math.sin(u * 20), 0] });
    if (u > tE - 0.3) B.esposado('listo', { esc: 0.52, comba: 0.05, u: sale(tramo(u, tE - 0.3, tE - 0.04)), de: [0.5, 0.9, 0.7], abre: 1 - tramo(u, tE - 0.05, tE) }); if (u > tE) { F.chispas(u, tE, [0.0, 1.2, 0.5], 0.3, 18); F.pow(1, u, tE, [0.01, 1.18, 0.42], 0.13, 0.16); }
    B.boli({ x: 0.36, y: 0.91, z: 0.42, esc: 0.34, ry: -0.3, barba: 0.0, mx: -0.7, my: 0.5, abre: 0.8, cejaT: 0.4, cejaA: 0.3, bw: 0.22, bc: 0.14, bt: 0.6, bd: 0.05, mi: [0.22, 0.5, 0.26], md: [-0.22, 0.5, 0.26], di: [-1, 0.2, 0.2], dd: [1, 0.2, 0.2], fi: 0.3, fd: 0.3 });
    X.cae('a1', 'AÑO Y', s, c2 + tA, { px: 540, py: 556, d: 1.6, alto: 138, mat: B.AMA }); X.cae('a2', 'MEDIO', s, c2 + tA + 0.09, { px: 540, py: 702, d: 1.6, alto: 138, mat: B.AMA });
    camara(W, via(u, [[0, [0, 1.62, 2.5], [0, 1.5, 0]], [c3 - c2, [0, 1.56, 2.2], [0, 1.46, 0]]]), sacude(u, [[tA, 0.05], [tE, 0.045]]));
  } else {
    // la mitad: el boli cae de punta en el saco y lo parte en dos
    const u = s - c3, d = D + TMIT - c3, tP = M[6] - c3 + 0.06, b = u - tP; LUZ_SALA(X, { cal: [2.2, 0, 2.3, 2, 0xffd890] }); B.estrado({ rot: false }); const k = b > 0 ? sale(tramo(b, 0, 0.24)) : 0;
    if (b <= 0) B.saco('100.500 €', { x: 0, y: 0.9, z: 0.35, esc: 0.88, aplasta: 1 + 0.03 * Math.sin(u * 14) }); else { const w = rebote(tramo(b, 0, 0.22)); B.saco('50.250 €', { x: -0.3 * k, y: 0.9, z: 0.45, esc: 0.6 * (0.7 + 0.3 * w), rz: 0.16 * vib(b, 0, 22, 6), ry: 0.12 }); B.saco('50.250 € ', { x: 0.3 * k, y: 0.9, z: 0.45, esc: 0.6 * (0.7 + 0.3 * w), rz: -0.16 * vib(b, 0, 22, 6), ry: -0.12 }); }
    const yb = b < 0 ? 0.92 + 5.2 * -b : 0.91, p = caeBoli(TI + b); delete p.eti; B.boli(Object.assign(p, { x: 0, y: yb, z: 0.42, esc: 0.42, abre: b < 0 ? 1 : p.abre, enf: 0.3, cejaT: b < 0 ? 0.9 : 0.2, bw: 0.22, bt: 0.8, bu: 0.05, bd: 0.12, bl: 0, bo: 0, bc: b < 0 ? 0 : 0.12, my: 0, md: b < 0 ? [-0.3, 0.42, 0.2] : [-0.52, 0.6, 0.2], mi: b < 0 ? [0.3, 0.42, 0.2] : [0.52, 0.6, 0.2] }));
    if (b > 0) { F.golpe(0, u, tP, [0, 1.12, 0.9], 0.34); X.lluvia(u, tP, { n: 40, dur: 0.05, de: [0, 1.1, 0.4], abre: [0.1, 0.1, 0.1], v: [0, 3.0, 0.3], dv: [1.7, 1.0, 0.9], suelo: 0.92, sem: 5, esc: 0.42, g: 9 }); X.polvo(u, tP, 0, 0.95, 0.4, 0.4); }
    const ab = suave(tramo(b, 0.14, 0.32)); B.amigo('bueno', { x: -0.42, y: lerp(-0.26 + 0.02 * Math.sin(u * 9), 0.0, sale(tramo(b, 0.02, 0.24))), z: -0.42, ry: 0.12, sinPies: true, mundo: true, mi: mezcla([-0.3, 0.98, -0.05], [-0.13, 1.24, 0.56], ab), md: mezcla([-0.62, 0.98, -0.05], [-0.47, 1.24, 0.56], ab), di: [-0.8, 0.2, 0.5], dd: [0.8, 0.2, 0.5], pi: [-1, 0, 0], pd: [1, 0, 0], fi: 0.2, fd: 0.2, abre: 0.8, risa: ab, cejaA: 0.8, bw: 0.33, bd: 0.16 * ab, bt: 0.5 * ab, bc: lerp(-0.05, 0.19, ab), my: b < 0 ? 0.5 : -0.4, mx: b < 0 ? 0.5 : 0 });
    B.amigo('listo', { x: 0.46, y: -0.12, z: -0.5, ry: -0.2, sinPies: true, abre: b < 0 ? 1 : 0.8, my: b < 0 ? 0.6 : -0.6, mx: -0.4, cejaA: 0.8, cejaT: -1, bw: 0.22, bu: 0.02, bd: b < 0 ? 0.12 : 0.08 + 0.05 * Math.sin(b * 30), bc: -0.2, mi: [0.28, 1.12, 0.36], md: [-0.28, 1.12, 0.36], fi: 0.5, fd: 0.5, cab: [0.1, 0, 0.06 * Math.sin(u * 14)] });
    camara(W, via(u, [[0, [0, 1.6, 3.0], [0, 1.42, 0]], [tP, [0, 1.56, 2.8], [0, 1.39, 0]], [d, [0, 1.54, 2.68], [0, 1.38, 0], 'g']]), sacude(u, [[tP, 0.08]]));
  }
};

// 4 · LA FIRMA, bajo la lupa
const E4 = function (t, s, e, W, X, F) {
  if (s < TMIT) return E3(t, s + (e.ini - ESC[3].ini), ESC[3], W, X, F);
  const B = W.B, { M, R, D: DD } = MR(e), D = DD - 0.3, tO = R[0].ini, o = suave(tramo(s, tO - 0.02, tO + 0.16)), DE = B.decimo(0); X.luz({ hemi: 0.55, sol: 0.9, contra: 0.8, cal: [1.2 + 2.8 * o, -0.2, 1.7, 1.3, 0xffc65a], col: [1.0, 1.8, 1.4, 1.4, 0x39c6ff], fondo: 0x120b1e }); X.sombra(3, 0, 0.9, 0); B.mesa({ cosas: false, neon: false });
  DE.pon({ x: -0.03, y: 1.2, z: -0.1, esc: 1.14, ry: PI, rz: 0.02 * Math.sin(s * 3), firma: 1, oro: o }); const q = suave(tramo(s, TMIT + 0.02, tO - 0.05)), px = lerp(880, 440, q) + 26 * Math.sin(s * 3) * o, py = lerp(120, 256, q), C = DE.dorso(px, py, 0.3), k = 0.98;
  X.pon(X.lupa, { x: C[0], y: C[1], z: C[2], esc: k, rz: 0 }); B.lente(DE, px, py, 200, o); X.halo({ x: -0.05, y: 1.2, z: -0.4, esc: 3.0 * o, op: 0.6 * o, color: 0xffc65a });
  const go = suave(tramo(s, tO + 0.16, tO + 0.38)), mg = [C[0] + 0.66 * k, C[1] - 0.66 * k, C[2]], bx = 0.31, by = -0.03, bz = 0.5, es = 0.69, sa = 0.05 * pico(s, tO, tO + 0.22); B.boli({ x: bx, y: by + sa, z: bz, esc: es, ry: -0.06, incl: -0.07 * go, aplasta: 1 + 0.07 * go, abre: go > 0.5 ? 0.66 : 0.9, mx: -0.8 * (1 - go), my: 0.9 * (1 - go), cejaA: 0.5, cejaI: 0.6 * go, bw: 0.24, bc: 0.17, bd: 0.05 * go, bt: go, risa: 0.4 * go, md: [(mg[0] - bx) / es, (mg[1] - by) / es, (mg[2] - bz) / es + 0.06], dd: [-0.6, 1, 0], pd: [0, 0, -1], fd: 0.9, mi: mezcla([0.38, 0.3, 0.2], [0.26, 0.62, 0.26], go), ci: [1, -0.2, 0], di: [-1, 0.3, 0.1], pi: [0, 0, -1], fi: lerp(0.9, 0.2, go), eti: { rz: 0.16 * cosa(s, tO, 10, 2.5), y: -0.07, esc: 0.94 } });
  if (s > tO) F.chispas(s, tO, [C[0], C[1], C[2] + 0.1], 0.7, 20);
  camara(W, via(s, [[TMIT, [0.16, 0.98, 3.75], [0.05, 0.84, 0]], [tO, [0.04, 0.92, 3.5], [0.02, 0.83, 0]], [D, [0.02, 0.9, 3.3], [0.02, 0.82, 0]]]), sacude(s, [[tO, 0.03]]));
};

// 5 · EL GRUPO: el boli enseña el décimo del Niño, foto, y la foto es la del chat
const E5 = function (t, s, e, W, X, F) {
  const B = W.B, { M } = MR(e), tF = M[1] - 0.02, fo = s >= tF, q = fo ? tF : s; X.luz({ hemi: 0.85, sol: 1.3, contra: 0.7, cal: [1.7, 0, 2.2, 2.2, 0xfff0d8], fondo: 0x2a1460 }); X.sombra(3, 0, 0.8, 0); B.suelo(false);
  B.sol({ x: -0.2, y: 0.9, z: -1.6, esc: 9, rz: 0.25 * q, tono: 'malva' }); const en = rebote(tramo(q, 0.04, 0.3)), pr = tramo(q, tF - 0.28, tF - 0.12), ce = tramo(q, 0.35, 0.5) * (1 - pr);
  B.decimo(2).pon({ x: lerp(-1.7, -0.45, en), y: 0.9 + 0.012 * Math.sin(q * 6), z: 0.34, esc: 0.7, cara: 'nino', rz: lerp(-0.9, 0.03, en) + 0.02 * Math.sin(q * 5), ry: 0.08, luz: 0.42 });
  B.boli({ x: 0.21, y: 0.02 * Math.abs(Math.sin(q * 7)), z: 0, ry: -0.08, lado: -0.04 - 0.03 * ce, abre: 1, guina: pr, cejaI: 1.0 * ce, cejaA: 0.25 + 0.35 * pr, mx: 0, my: 0, bw: 0.26, bu: 0.0, bd: lerp(0.05, 0.13, pr), bt: 0.55, bl: 0.2, bc: 0.16, risa: 0.6 * pr, md: [-0.25, 0.7, 0.4], dd: [-0.75, 0.5, 0.1], pd: [0, 0, -1], fd: 0.55, mi: mezcla([0.32, 0.34, 0.22], [0.36, 0.66, 0.26], pr), di: pr > 0.3 ? [0, 1, 0.1] : null, pi: [-0.3, 0, 1], fi: 0.95 });
  if (!fo) camara(W, via(s, [[0, [-0.06, 1.0, 4.0], [-0.12, 0.92, 0]], [tF, [-0.12, 0.96, 3.6], [-0.13, 0.91, 0]]])); else camara(W, [[-0.319, 0.461, 4.6], [-0.319, 0.461, 0]]);
};

// 6 · A QUIEN GUARDA EL VUESTRO: señala, da la vuelta a la etiqueta y vuelve a caer de punta
const E6 = function (t, s, e, W, X, F) {
  const B = W.B, { M, D } = MR(e), a = s - D, tZ = M[0] - 0.1; if (s < tZ) return E5(t, s + (e.ini - ESC[5].ini), ESC[5], W, X, F);
  const tS = D - 0.92, tJ = D - 0.7; LUZ_MESA(X); B.mesa({}); B.grieta({ esc: 1 }); let p;
  if (a > -0.6) p = caeBoli(a); else { const en = suave(tramo(s, tZ + 0.1, tZ + 0.3)), en2 = suave(tramo(s, M[1] - 0.05, M[1] + 0.18)), ag = suave(tramo(s, tS, tJ - 0.02)), up = tramo(s, tJ, tJ + 0.2), vu = suave(tramo(s, tZ + 0.12, tZ + 0.42)) * (1 - suave(tramo(s, tS - 0.12, tS + 0.14))), gol = 0.05 * Math.sin(s * 11) * (1 - ag) * (1 - en2), ap = 1 + 0.12 * pico(s, M[1] + 0.05, M[1] + 0.35);
    p = { y: -0.04 + 3.4 * up * up, aplasta: 1 - 0.26 * ag * (1 - up) + 0.16 * up, lado: 0.05 * en - 0.05 * ag, incl: 0.1 * en * (1 - ag), abre: lerp(1.0, 0.46, en2), cejaT: 0.2 + 0.7 * en2, cejaA: 0.35 * (1 - en2), cejaI: 0.7 * en * (1 - en2), pup: 0.95, bw: 0.2, bc: lerp(0.12, -0.02, en2), bz: 0.12 * en2, bd: 0.02, md: mezcla([-0.56, 0.34, 0.24], [-0.42, 0.3, 0.2], ag), dd: [0.3, 1, 0], fd: 0.5, mi: mezcla(mezcla(mezcla([0.42, 0.5, 0.2], [0.58 + gol, 0.86, 0.3], en), [0.56, 0.34 + 0.05 * (ap - 1) * 8, 0.24], en2), [0.42, 0.3, 0.2], ag), di: mezcla([0.15 + 6 * gol, 1, 0.1], [-0.3, 1, 0], en2), pi: mezcla([-0.1, 0, 1], [-0.2, 0, -1], en2), fi: lerp(0.02, 0.5, en2), ci: [0.9, -0.5, 0], eti: { larga: true, rz: 0.05 * Math.sin(s * 5), y: -0.155, vuelta: vu } }; }
  B.boli(p); if (a > -0.4) B.rayas(0, 1.4 + 4 * -a, 3.0 + 4 * -a, -0.35, 0.9, 0.85, Math.floor(s * 30) * 7); X.polvo(s, tJ, 0, 0, 0.1, 0.6);
  camara(W, via(s, [[tZ, [0.02, 1.08, 3.7], [0, 0.96, 0]], [tZ + 0.35, [0.02, 1.02, 3.3], [0, 0.93, 0], 'g'], [tS, [0, 1.0, 3.12], [0, 0.92, 0]], [D - 0.35, [0, 1.12, 3.62], [0, 1.0, 0]], [D, [0, 1.12, 3.62], [0, 1.0, 0]]]), sacude(s, [[tJ, 0.03]]));
};

const TRES = function (t, k, s, e, W) { const X = W.X; X.apagar(); W.B.suelo(true); W.F.empieza(); [E0, E1, E2, E3, E4, E5, E6][k](t, s, e, W, X, W.F); W.F.acaba(); X.cierra(); };

// ═════════ sonido (los fir-* son propios, sintetizados; los demás ya existían) ═════════
const golpes = (L) => {
  const TI = 0.13, TESP = 1.62, TEX = 0.26, TFIR = 0.4, TRAB = 0.46, TMIT = 0.38, a = L.escenas.map(e => ({ i: e.ini, f: e.fin, D: e.fin - e.ini, M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res) })), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: require('path').join(__dirname, '..', 'cache-voz', `sfx-${n}.wav`), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  { const { M, R } = a[0], tB = M[1] - 0.1; pon(0, 0, 'fir-cae', 0.3); pon(0, TI, 'fir-clava', 0.85); pon(0, TI + 0.2, 'pop', 0.3); pon(0, 0.94, 'caja', 0.34); pon(0, 1.24, 'dec-aire', 0.28); pon(0, TESP - 0.12, 'fir-esposas', 0.8); pon(0, tB, 'fir-sirena', 0.2); pon(0, R[1].fin + 0.02, 'abu-chan', 0.42); }
  { const { M, R } = a[1], D = a[1].D - 0.3 + TFIR, c2 = M[3] - 0.1, c3 = M[5] - 0.12, d = c3 - c2, tG = M[2] + 0.02; pon(1, 0.02, 'fir-puerta', 0.24); pon(1, R[0].ini + 0.02, 'abu-zasca', 0.36); pon(1, tG - 0.06, 'paq-papel', 0.3); pon(1, tG + 0.26, 'fir-palmada', 0.7); pon(1, tG + 0.46, 'fir-palmada', 0.8); pon(1, tG + 0.6, 'abu-guino', 0.34); pon(1, c2 + 0.16 * d, 'whoosh', 0.3); pon(1, c2 + 0.52 * d, 'fir-palmada', 0.95); pon(1, c2 + 0.7 * d, 'pop', 0.42); pon(1, c2 + 0.72 * d, 'fir-chillido', 0.24); pon(1, c3 + 0.04, 'fir-firma', 0.6, D - 0.02); }
  { const { M, R } = a[2], t0 = R[0].ini - 0.02, c1 = M[1] - 0.1, c2 = M[3] - 0.1; pon(2, TFIR, 'dec-sube', 0.2); pon(2, t0, 'fir-oro', 0.42); pon(2, t0 + 0.1, 'dec-monedas-muchas', 0.2, c1); pon(2, c1 - 0.36, 'whoosh', 0.34); pon(2, c1 + 0.05, 'abu-puntillas', 0.6, c2); pon(2, c1 + 0.8, 'abu-puntillas', 0.5, c2); pon(2, R[1].ini - 0.04, 'caja', 0.26); const ex = R[3].ini + TEX; pon(2, c2 + 0.03, 'fir-silbido', 0.26, ex); pon(2, ex - 1.05, 'fir-tetera', 0.16, ex); pon(2, ex, 'fir-tapon', 0.5); }
  { const { M, R } = a[3], c1 = M[2] - 0.12, tM = R[1].fin + 0.02, c2 = Math.max(M[3] - 0.02, R[1].fin + 0.26), tA = Math.max(M[3] + 0.06, c2 + 0.1), tE = M[4] - 0.12, c3 = M[5] - 0.08; pon(3, TRAB - 0.06, 'whoosh', 0.3); pon(3, TRAB + 0.2, 'fir-hojas', 0.42, c1); pon(3, tM, 'fir-mazo', 0.8); pon(3, tA, 'dec-golpe', 0.4); pon(3, tA + 0.09, 'dec-golpe', 0.34); pon(3, tE - 0.12, 'fir-esposas', 0.56); pon(3, c3 + 0.02, 'dec-aire', 0.24); pon(3, M[6] + 0.06, 'fir-parte', 0.62); }
  { const { R } = a[4]; pon(4, TMIT, 'dec-aire', 0.3); pon(4, R[0].ini, 'fir-oro', 0.5); pon(4, R[0].fin + 0.02, 'cena-medalla', 0.3); }
  { const { M } = a[5], tF = M[1] - 0.02, q = (M[4] + 0.18 - M[3]) / 3, P = [M[6] - 0.3, M[6] - 0.02, M[6] + 0.26]; pon(5, 0.02, 'whoosh', 0.28); pon(5, 0.36, 'pop', 0.24); pon(5, tF, 'paq-foto', 0.6); [0, 1, 2, 3].forEach(i => pon(5, M[3] - 0.02 + q * i, 'tic', 0.4)); P.forEach((t, i) => pon(5, t, 'fir-plin' + (i + 1), 0.36)); }
  { const { M, D } = a[6], tZ = M[0] - 0.1; pon(6, tZ - 0.02, 'whoosh', 0.42); pon(6, tZ + 0.16, 'paq-papel', 0.26); pon(6, M[1] - 0.02, 'tic', 0.3); pon(6, D - 0.72, 'abu-muelle', 0.42); pon(6, D - 0.5, 'fir-cae2', 0.26); }
  return g;
};

const pildoras = {
  'es-firma-decimo': pildora3d({
    slug: 'es-firma-decimo', cuenta: 'es', voz: VOZ_ELEVEN, T: { es: { titulo: 'Este boli vale 50.250 €: la firma en el décimo que acabó en condena', guion: GUION } },
    fijo: () => '<div class="hud i fmt">CASO REAL</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>',
    cssExtra: CSS, scriptExtra: PAQ.SCRIPT + '\nconst SIN_TABLERO = true;\n' + FAM.SCRIPT + '\n' + BOL.SCRIPT + '\n' + AYUDA + '\nconst ' + [['E0', E0], ['E1', E1], ['E2', E2], ['E3', E3], ['E4', E4], ['E5', E5], ['E6', E6]].map(([n, f]) => `${n} = ${f.toString()}`).join(',\n') + ';',
    escenas: ESCENAS, tres: TRES, golpes, cola: 1.6, corte2d: 'seco', pausas: { 2: { frase: 0, dur: 0.68 }, 3: { frase: 0, dur: 1.1 }, 4: { frase: 0, dur: 0.65 }, 5: { frase: 1, dur: 0.75 }, 6: { frase: 0, dur: 0.9 } }, texto: { es: TEXTO }
  })
};
module.exports = { pildoras, GUION, PALABRAS };
