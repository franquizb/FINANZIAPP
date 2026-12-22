// Formato extenso (≈37 s) · @finanziapp.es (España), en 3D (reels-voz/tres.js). VÍDEO DE SERVICIO DEL DÍA DEL SORTEO (22-dic-2026).
// es-no-tires-decimo · «No tires tu décimo. Si acaba en 7, te devuelven los 20 euros.» Se publica en cuanto se saben los premios.
// TODO sale de la constante SORTEO (guion, voz, subtítulos, rótulos, objetos 3D, texto y portada). Guion, fuentes y cuentas:
// guiones/2026-12-es-no-tires-decimo.md. Voz: VOZ_ELEVEN (David Martin), sin tocar sus ajustes.
//
// Fuentes de cada premio (consultadas el 22-dic-2026), por décimo de 20 €:
// - Programa de premios del Sorteo de Navidad: Resolución publicada en el BOE de 20/12/2010 (BOE-A-2010-19540), la última que se puede
//   leer entera: aproximaciones de 20.000, 12.500 y 9.600 € por billete (2.000, 1.250 y 960 € por décimo) al número anterior y posterior
//   de primero, segundo y tercero; 1.000 € (100 €) a los 99 números restantes de la centena de primero, segundo, tercero y los dos
//   cuartos; 1.000 € (100 €) a las dos últimas cifras de primero, segundo y tercero; reintegro de 200 € (20 €) a la última cifra del
//   primero. Del 00000, el anterior es el último número y el siguiente el 00001. https://www.boe.es/boe/dias/2010/12/20/pdfs/BOE-A-2010-19540.pdf
// - 2026, los mismos importes: dosier de prensa de la SELAE (DOSSIER-NAVIDAD-2026.pdf, loteriasyapuestas.es; da 403 desde aquí, leído
//   por el buscador: aproximaciones de 20.000 € al anterior y posterior del primero); Artículo14, 16/12/2026 (2.000, 1.250 y 960 € por
//   décimo; las cantidades pueden sumarse); Vozpópuli, 20/12/2026 (dos últimas cifras de primero, segundo y tercero: 100 €) y
//   22/12/2026 (reintegro solo del Gordo, 20 €; «100 euros al décimo y 20 de reintegro, sumando en total 120»).
// - Caducan a los tres meses desde el día siguiente al sorteo (lista oficial de la SELAE; Instrucción General de Loterías, Decreto de
//   23/03/1956): lunes 22/03/2027.
// - 175 millones de euros en premios caducados entre 2022 y 2024, de TODOS los sorteos de la SELAE (dato de la SELAE a El Español,
//   12/03/2026). https://www.elespanol.com/sociedad/20260312/confirmado-loterias-quedan-pocos-dias-cobrar-premios-sorteo-navidad-espana/1003744161326_0.amp.html
const { pildora3d } = require('./tres');
const { VOZ_ELEVEN } = require('./_comun');
const { cuadra } = require('../reels/_comun');

// ▼▼▼ LOS NÚMEROS DEL SORTEO (los pone la fase B; todo a ceros = sin rellenar) ▼▼▼
const SORTEO = { gordo: '11076', segundo: '41078', tercero: '65539', cuartos: ['83256', '63042'] };
// ▲▲▲

// Para probar sin tocar la constante: SORTEO_PRUEBA=gordo,segundo,tercero,cuarto,cuarto (la capa fija avisa de que es una prueba).
const PRUEBA = (process.env.SORTEO_PRUEBA || '').split(',');
const esPrueba = PRUEBA.length === 5 && PRUEBA.every(x => /^\d{5}$/.test(x));
const N = esPrueba ? { gordo: PRUEBA[0], segundo: PRUEBA[1], tercero: PRUEBA[2], cuartos: PRUEBA.slice(3) } : SORTEO;
const TODOS = [N.gordo, N.segundo, N.tercero, ...N.cuartos];
const RELLENO = !esPrueba && TODOS.some(x => x !== '00000');
if (TODOS.length !== 5 || TODOS.some(x => !/^\d{5}$/.test(x))) throw new Error('es-no-tires-decimo: SORTEO tiene que llevar cinco números de cinco cifras');

// ——— premios por décimo de 20 € ———
const P = { reintegro: 20, dosCifras: 100, centena: 100, antes: [2000, 1250, 960], gordo: 400000 };
cuadra('reintegro: 200 € por billete', P.reintegro * 10, 200);
cuadra('dos últimas cifras: 1.000 € por billete', P.dosCifras * 10, 1000);
cuadra('centena: 1.000 € por billete', P.centena * 10, 1000);
cuadra('anterior y posterior del Gordo: 20.000 € por billete', P.antes[0] * 10, 20000);
cuadra('anterior y posterior del segundo: 12.500 € por billete', P.antes[1] * 10, 12500);
cuadra('anterior y posterior del tercero: 9.600 € por billete', P.antes[2] * 10, 9600);
cuadra('«se suman»: 100 + 20 = 120', P.dosCifras + P.reintegro, 120);
cuadra('sorteo: martes 22/12/2026', new Date(Date.UTC(2026, 11, 22)).getUTCDay(), 2);
cuadra('último día: lunes 22/03/2027', new Date(Date.UTC(2027, 2, 22)).getUTCDay(), 1);
cuadra('caducados 2022–2024: 175 M€ (≈58 al año)', Math.round(175 / 3), 58);

// ——— terminaciones, centenas y vecinos ———
const mod = (n) => String(((n % 100000) + 100000) % 100000).padStart(5, '0');
const vecinos = (n) => [mod(+n - 1), mod(+n + 1)];              // del 00000 el anterior es el 99999; del 99999 el siguiente es el 00000
const FIN1 = N.gordo[4], FIN2 = [N.gordo, N.segundo, N.tercero].map(x => x.slice(3));
const GRUPOS2 = [...new Set(FIN2)].map(f => { const veces = FIN2.filter(x => x === f).length, rein = f[1] === FIN1; return { f, veces, rein, pago: veces * P.dosCifras, total: veces * P.dosCifras + (rein ? P.reintegro : 0) }; });
const CENT = [...new Set(TODOS.map(x => x.slice(0, 3)))].map(c => ({ c, veces: TODOS.filter(x => x.slice(0, 3) === c).length }));
const VEC = [N.gordo, N.segundo, N.tercero].map(vecinos);
const GG = GRUPOS2.find(g => g.f === FIN2[0]);                   // el grupo de la terminación del Gordo
cuadra('vecinos del 00000', vecinos('00000').join(), '99999,00001'); cuadra('vecinos del 99999', vecinos('99999').join(), '99998,00000');
cuadra('la terminación del Gordo siempre lleva reintegro', GG.rein, true);

// ——— la voz: cifras en letra («07» → «cero siete», «32» → «treinta y dos», «00» → «doble cero») ———
const UNI = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
const HASTA29 = ['diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós', 'veintitrés',
  'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
const DECENAS = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
function enLetra(t) {
  if (t.length === 1) return UNI[+t];
  if (t === '00') return 'doble cero';
  if (t[0] === '0') return 'cero ' + UNI[+t[1]];
  if (+t < 30) return HASTA29[+t - 10];
  return DECENAS[+t[0]] + (t[1] === '0' ? '' : ' y ' + UNI[+t[1]]);
}
[['07', 'cero siete'], ['00', 'doble cero'], ['32', 'treinta y dos'], ['10', 'diez'], ['21', 'veintiuno'], ['30', 'treinta'], ['99', 'noventa y nueve'], ['0', 'cero'], ['7', 'siete']]
  .forEach(([a, b]) => cuadra('en letra: ' + a, enLetra(a), b));
const V = (t) => `{{${t}|${enLetra(t)}}}`;                       // en pantalla la cifra, en la voz la letra
const o_ = (t) => (/^o/.test(enLetra(t)) ? 'u' : 'o');           // «48 u 80», «10 u 11»
const lista = (xs, f = (x) => x) => xs.length === 1 ? f(xs[0]) : xs.slice(0, -1).map(f).join(', ') + ' ' + o_(xs[xs.length - 1]) + ' ' + f(xs[xs.length - 1]);
const CIENTOS = { 100: 'cien', 120: 'ciento veinte', 200: 'doscientos', 220: 'doscientos veinte', 300: 'trescientos', 320: 'trescientos veinte' };
const E = (n) => `{{${n}|${CIENTOS[n]}}}`;

// Frase 1 según los casos: tres terminaciones distintas; una repetida (paga doble) y otra suelta; o las tres iguales.
const SUELTAS = GRUPOS2.filter(g => g.veces === 1).map(g => g.f), REPE = GRUPOS2.find(g => g.veces > 1);
const FRASE1 = !REPE ? `Y si acaba en §*${V(FIN2[0])}*, §*${V(FIN2[1])}* §${o_(FIN2[2])} *${V(FIN2[2])}*, §{caja}son *${E(100)} euros*.`
  : SUELTAS.length ? `Y si acaba en §*${V(SUELTAS[0])}*, §{caja}son *${E(100)} euros*. §Y en *${V(REPE.f)}*, §{caja}*${E(200)}*: ha salido dos veces.`
    : `Y si acaba en §*${V(REPE.f)}*, §{caja}son *${E(300)} euros*: ha salido tres veces.`;
// Marca § en la que se para cada fila de rodillos (Gordo, segundo, tercero) y pagos con su marca.
const PARADAS = !REPE ? [0, 1, 2] : SUELTAS.length ? FIN2.map(f => (f === REPE.f ? 2 : 0)) : [0, 0, 0];
const PAGOS = !REPE ? [[3, '100 €']] : SUELTAS.length ? [[1, '100 €'], [3, '200 €']] : [[1, '300 €']];
// Frase 4: las terminaciones que cobran también el reintegro (la del Gordo y, si coincide la última cifra, la del segundo o el tercero).
const CON_REIN = GRUPOS2.filter(g => g.rein && g.total === GG.total).map(g => g.f);
const FRASE4 = `Lo que casi nadie sabe: §*se suman*. §Acabar en ${lista(CON_REIN, t => `*${V(t)}*`)} §son *${E(GG.total)}*: §los ${E(GG.pago)} §y el reintegro.`;

const GUION = [
  [0, `No tires tu décimo. §Si acaba en *${V(FIN1)}*, §te devuelven *los {{20|veinte}} euros*.`],
  [1, FRASE1],
  [2, '¿Nada? §Mira *las tres primeras cifras*: §si son las *del Gordo*, §*del segundo*, §*del tercero* §o *de los cuartos*, §{caja}otros *{{100|cien}}*.'],
  [3, '¿Y el número justo §*antes* §o *después* del Gordo? §{caja}*{{2.000|dos mil}} euros*.'],
  [4, FRASE4],
  [5, 'En tres años §han caducado §*{{175|ciento setenta y cinco}} millones* §en premios sin cobrar.'],
  [6, 'Compruébalo §y mándaselo a *quien juega contigo*: §tenéis hasta el *{{22|veintidós}} de marzo*.']
];
// Frases con números del sorteo (su voz se graba en la fase B); las demás ya están grabadas.
const DEPENDEN = [0, 1, 4];

// ——— números de ejemplo para el décimo de la pantalla (nunca uno premiado sin querer) ———
const VETADOS = new Set([...TODOS, ...VEC.flat()]);
const libre = (n, { fin1, fin2, cent } = {}) => !VETADOS.has(n) && (fin1 ? n[4] === FIN1 : n[4] !== FIN1) && (fin2 ? n.slice(3) === fin2 : !FIN2.includes(n.slice(3))) && (cent ? n.slice(0, 3) === cent : !CENT.some(x => x.c === n.slice(0, 3)));
const busca = (op) => { for (let i = 0; i < 100000; i++) { const n = mod(51830 + i * 7919); if (libre(n, op)) return n; } return '51837'; };
const EJ = { reintegro: busca({ fin1: true }), nada: busca({}), centena: busca({ cent: N.gordo.slice(0, 3) }), suma: (() => { for (let i = 0; i < 1000; i++) { const n = mod((518 + i * 79) % 1000 * 100 + +FIN2[0]); if (!VETADOS.has(n) && !CENT.some(x => x.c === n.slice(0, 3))) return n; } return '518' + FIN2[0]; })() };
if (esPrueba || RELLENO) {
  cuadra('décimo del gancho: solo reintegro', EJ.reintegro[4] === FIN1 && !FIN2.includes(EJ.reintegro.slice(3)), true);
  cuadra('décimo de la centena: solo centena', EJ.centena.slice(0, 3) === N.gordo.slice(0, 3) && EJ.centena[4] !== FIN1, true);
}
const DATOS = { fin1: FIN1, fin2: FIN2, premios: TODOS, vec: VEC[0], ej: EJ, paradas: PARADAS, pagos: PAGOS, suma: { f: FIN2[0], pago: GG.pago + ' €', total: GG.total + ' €' } };

const MONO = `'DejaVu Sans Mono', 'Liberation Mono', monospace`;
const CSS = `
  .hud.i.fmt { letter-spacing: .1em; } .hud.i.fmt.prueba { background: #b91c1c; color: #fff; border-color: #fff; }
  .rt { position: absolute; left: 50%; top: 1300px; padding: 10px 32px 15px; border-radius: 22px; background: rgba(9,14,27,.92); border: 4px solid #e2e8f0;
    color: #fff; font-size: 70px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; white-space: nowrap; opacity: 0; font-variant-numeric: tabular-nums;
    box-shadow: 0 12px 44px rgba(0,0,0,.5); }
  .rt.p { font-size: 54px; } .rt.g { font-size: 84px; } .rt.amb { border-color: #f5b94a; } .rt.roja { border-color: #f87171; } .rt.turq { border-color: #5eead4; }
  .rt .a { color: #ffcf5a; } .rt .r { color: #f87171; } .rt .t { color: #5eead4; }
  .nota { position: absolute; left: 70px; top: 1470px; max-width: 830px; font: 600 24px/1.34 ${MONO}; color: #c3cede; background: rgba(7,11,22,.82);
    border-radius: 10px; padding: 7px 14px; opacity: 0; }
  .flash { position: absolute; inset: 0; background: #fff3cf; opacity: 0; }
  .ficha { position: absolute; inset: 0; background: rgba(6,10,20,.95); opacity: 0; }
  .ficha .hoja { position: absolute; left: 62px; width: 886px; top: 226px; }
  .ficha h2 { margin: 0; font: 900 69px/1 'Inter Display', Inter, sans-serif; letter-spacing: -.03em; color: #fff; white-space: nowrap; }
  .ficha .sub { margin-top: 10px; font: 700 27px/1.2 ${MONO}; color: #94a3b8; letter-spacing: 0; white-space: nowrap; }
  .ficha .f { display: flex; align-items: center; justify-content: space-between; gap: 18px; margin-top: 16px; padding: 15px 26px 18px; border-radius: 26px; background: #121d36; border: 2px solid #2b3d66; }
  .ficha .f .q { font: 700 31px/1.15 Inter, sans-serif; color: #b6c4d9; }
  .ficha .f .n { margin-top: 3px; font: 900 82px/1.02 'Inter Display', Inter, sans-serif; letter-spacing: -.02em; color: #fff; font-variant-numeric: tabular-nums; white-space: nowrap; }
  .ficha .f .n i { font-style: normal; color: #6b7fa8; margin: 0 .14em; font-weight: 700; }
  .ficha .f .n.c { font-size: 68px; line-height: 1.04; }
  .ficha .f .e { font: 900 82px/1 'Inter Display', Inter, sans-serif; letter-spacing: -.03em; color: #ffcf5a; white-space: nowrap; }
  .ficha .f .d { margin-top: 7px; font: 700 30px/1.2 Inter, sans-serif; color: #5eead4; }
  .ficha .v { display: grid; grid-template-columns: auto 1fr auto; gap: 4px 22px; width: 100%; margin-top: 6px; align-items: baseline; }
  .ficha .v small { font: 700 31px/1 Inter, sans-serif; color: #b6c4d9; }
  .ficha .v b { font: 900 50px/1.12 'Inter Display', Inter, sans-serif; color: #fff; font-variant-numeric: tabular-nums; letter-spacing: -.01em; }
  .ficha .v b i { font: 700 32px/1 Inter, sans-serif; color: #8ea0c2; margin: 0 .42em; }
  .ficha .v strong { font: 900 54px/1 'Inter Display', Inter, sans-serif; color: #ffcf5a; letter-spacing: -.02em; text-align: right; }
  .ficha .plazo { margin-top: 18px; padding: 17px 20px 20px; border-radius: 26px; background: #5eead4; color: #06231f; font: 900 57px/1 'Inter Display', Inter, sans-serif; letter-spacing: -.028em; text-align: center; white-space: nowrap; }
  .ficha .pie { margin-top: 14px; font: 700 30px/1.28 Inter, sans-serif; color: #d6deea; text-align: center; }
`;

// Contornos de Inter Display Black (cifras, €, +, =, ., M): con ellos se hacen las cifras macizas de oro.
const GLIFOS = {"0":[682,"M 341 -12 C 542 -12 662 130 662 363 C 662 597 542 739 341 739 C 139 739 20 596 20 363 C 20 131 139 -12 341 -12 M 341 145 C 260 145 211 228 211 363 C 211 500 260 583 341 583 C 421 583 471 500 471 363 C 471 228 421 145 341 145"],"1":[413,"M 374 728 L 194 728 L 16 618 L 16 450 L 178 549 L 179 549 L 179 0 L 374 0"],"2":[630,"M 37 0 L 595 0 L 595 157 L 312 157 L 312 158 L 430 254 C 526 333 593 398 593 507 C 593 652 476 739 315 739 C 139 739 29 634 29 465 L 215 465 C 215 541 255 583 314 583 C 369 583 405 548 405 496 C 405 433 351 395 310 362 L 37 142"],"3":[638,"M 319 -12 C 498 -12 618 81 618 205 C 618 292 560 369 450 380 L 450 382 C 533 392 596 448 596 537 C 596 656 482 739 321 739 C 144 739 38 637 38 504 L 228 504 C 228 556 268 593 321 593 C 373 593 410 559 410 513 C 410 465 371 438 306 438 L 235 438 L 235 301 L 306 301 C 374 301 417 269 417 220 C 417 173 376 140 318 140 C 254 140 215 181 215 250 L 24 250 C 24 114 111 -12 319 -12"],"4":[690,"M 31 141 L 387 141 L 387 0 L 577 0 L 577 141 L 658 141 L 658 290 L 577 290 L 577 728 L 328 728 L 31 294 M 387 290 L 214 290 L 214 291 L 386 546 L 387 546"],"5":[618,"M 306 -12 C 483 -12 598 98 598 250 C 598 388 476 497 347 497 C 293 497 248 481 218 452 L 217 452 L 226 569 L 553 569 L 553 728 L 48 728 L 28 293 L 209 293 C 221 329 257 354 308 354 C 366 354 408 308 408 244 C 408 181 367 138 308 138 C 249 138 205 179 205 234 L 17 234 C 27 81 138 -12 306 -12"],"6":[646,"M 335 -12 C 505 -12 626 91 626 243 C 626 385 519 488 370 488 C 297 488 243 464 205 409 L 204 409 C 204 522 243 591 329 591 C 384 591 421 562 430 516 L 616 516 C 604 640 497 739 336 739 C 138 739 20 591 20 355 C 20 124 136 -12 335 -12 M 333 141 C 275 141 232 184 232 243 C 232 303 275 346 333 346 C 392 346 435 303 435 243 C 435 184 392 141 333 141"],"7":[579,"M 69 0 L 272 0 L 560 569 L 560 728 L 20 728 L 20 562 L 354 562 L 354 562"],"8":[642,"M 320 -12 C 502 -12 622 71 622 197 C 622 297 549 361 432 377 C 537 393 600 449 600 540 C 600 662 491 739 320 739 C 154 739 42 659 42 540 C 42 449 105 392 210 377 C 92 361 20 297 20 197 C 20 71 139 -12 320 -12 M 320 124 C 265 124 225 161 225 213 C 225 264 265 301 320 301 C 376 301 417 264 417 213 C 417 162 376 124 320 124 M 320 443 C 269 443 235 473 235 521 C 235 568 269 598 320 598 C 373 598 406 568 406 521 C 406 473 373 443 320 443"],"9":[646,"M 310 -12 C 508 -12 626 137 626 372 C 626 604 509 739 311 739 C 141 739 20 637 20 484 C 20 342 127 239 275 239 C 348 239 402 264 440 318 L 441 318 C 441 206 402 137 317 137 C 262 137 224 166 216 212 L 29 212 C 42 87 149 -12 310 -12 M 312 382 C 253 382 211 425 211 484 C 211 544 253 587 312 587 C 371 587 413 544 413 484 C 413 425 371 382 312 382"],"€":[685,"M 543 481 L 333 481 C 352 541 391 563 446 563 C 511 563 552 530 569 524 L 642 678 C 587 716 523 737 446 737 C 288 737 168 646 130 481 L 55 481 L 23 399 L 118 399 C 118 387 117 375 117 362 C 117 351 118 339 118 328 L 55 328 L 23 243 L 130 243 C 168 80 289 -10 446 -10 C 521 -10 586 10 639 50 L 566 203 C 550 195 509 163 446 163 C 391 163 352 185 333 243 L 429 243 L 471 328 L 318 328 C 318 339 317 350 317 362 C 317 375 318 388 318 399 L 507 399"],"+":[678,"M 259 18 L 418 18 L 418 205 L 602 205 L 602 356 L 418 356 L 418 544 L 259 544 L 259 356 L 76 356 L 76 205 L 259 205"],"=":[678,"M 76 90 L 602 90 L 602 249 L 76 249 M 76 343 L 602 343 L 602 501 L 76 501"],".":[266,"M 133 -9 C 189 -9 234 36 234 92 C 234 148 189 194 133 194 C 77 194 31 148 31 92 C 31 36 77 -9 133 -9"],"M":[925,"M 39 0 L 238 0 L 238 281 C 238 328 234 421 232 511 C 255 422 280 331 295 281 L 381 0 L 545 0 L 629 281 C 645 333 670 429 693 520 C 691 428 687 330 687 281 L 687 0 L 886 0 L 886 728 L 582 728 L 517 500 C 503 451 481 366 463 292 C 444 366 422 451 408 500 L 343 728 L 39 728"]};

// Mundo 3D propio (se añade al de tres.js). Todo es función del tiempo (sin estado), para poder renderizar por trozos en paralelo.
const SCRIPT = `
const GLIFOS = ${JSON.stringify(GLIFOS)};
function ver(n, s, a, b) { if (!n) return; let p = a < -0.5 ? 1 : rebote(tramo(s, a - 0.08, a + 0.2)); if (b != null) p *= 1 - tramo(s, b - 0.1, b); aparece3(n, p); }
const PI = Math.PI, AMBH = 0xf5b94a, ROJOH = 0xef4444, TURQH = 0x2dd4bf, OROH = 0xffcf5a, GRISO = 0x64748b;
const mezcla = (P, Q, u) => P.map((v, j) => v + (Q[j] - v) * u);
const suave = (x) => x * x * (3 - 2 * x);
const imp = (s, t0, k) => (s < t0 ? 0 : Math.exp(-(s - t0) * k));
const azarDe = (i, k) => { const x = Math.sin(i * 127.1 + (k || 0) * 311.7 + 1.3) * 43758.5453; return x - Math.floor(x); };
// sacudida de cámara: lista de golpes [t0, fuerza]
const sacude = (s, golpes) => { let x = 0, y = 0; golpes.forEach(([t0, f]) => { const a = f * imp(s, t0, 9); x += a * Math.sin((s - t0) * 88); y += a * Math.cos((s - t0) * 73); }); return [x, y]; };

const X3 = (() => {
  const W = W3, T = W.T, S = W.S, cam = W.cam, objs = [];
  const grupo = (padre) => { const g = new T.Group(); if (!padre) { g.visible = false; S.add(g); objs.push(g); } else padre.add(g); return g; };
  const mat = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.55, metalness: 0.08 }, o || {}));
  const pieza = (g, geo, m, x, y, z) => { const o = new T.Mesh(geo, m); o.position.set(x || 0, y || 0, z || 0); o.castShadow = true; o.receiveShadow = true; g.add(o); return o; };
  const lienzo = (w, h, pintar) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); if (pintar) pintar(x, w, h);
    const tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding; tx.anisotropy = 4; return { c, x, tx, clave: null }; };
  const ajusta = (x, txt, peso, fs, max, fam) => { x.font = peso + ' ' + fs + 'px ' + fam; const mw = x.measureText(txt).width; if (mw > max) { fs = Math.floor(fs * max / mw); x.font = peso + ' ' + fs + 'px ' + fam; } return fs; };
  const IN = 'Inter, sans-serif', IND = 'Inter Display, Inter, sans-serif';

  // ——— reflejos: un plató pequeño pintado (focos blancos, cálidos y turquesa) para que el oro y el acero brillen ———
  const ent = lienzo(1024, 512, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#46567d'); g.addColorStop(0.42, '#1a2540'); g.addColorStop(0.55, '#0a1020'); g.addColorStop(1, '#04060c'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.filter = 'blur(16px)'; const gf = x.createLinearGradient(0, 40, 0, 330); gf.addColorStop(0, '#ffffff'); gf.addColorStop(0.55, '#ffe9bd'); gf.addColorStop(1, '#7a6a4a'); x.fillStyle = gf; x.fillRect(610, 40, 330, 285); x.fillStyle = '#10182c'; x.fillRect(742, 40, 16, 285); x.filter = 'blur(9px)'; x.fillStyle = '#ffffff'; [[60, 40, 150, 120], [300, 20, 110, 150], [560, 50, 170, 90], [820, 30, 120, 140]].forEach(r => x.fillRect(...r));
    x.fillStyle = '#ffd79a'; [[215, 90, 50, 150], [740, 110, 46, 130]].forEach(r => x.fillRect(...r)); x.fillStyle = '#5eead4'; [[470, 150, 36, 110], [975, 150, 40, 110]].forEach(r => x.fillRect(...r)); x.filter = 'none';
  });
  ent.tx.mapping = T.EquirectangularReflectionMapping;
  const metal = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, metalness: 1, roughness: 0.24, envMap: ent.tx, envMapIntensity: 1.9 }, o || {}));
  const ORO = metal(0xffbe3d, { emissive: 0xc06c00, emissiveIntensity: 0.4, roughness: 0.2 }), ROJO3 = metal(0xff3a2c, { emissive: 0xa81208, emissiveIntensity: 0.75, metalness: 0.5, envMapIntensity: 1.3 }), ACERO = metal(0xc6cfdb, { roughness: 0.42, metalness: 0.55, side: T.DoubleSide, envMapIntensity: 1.2 }), TURQ3 = metal(0x35e0ca, { emissive: 0x0b8f7f, emissiveIntensity: 0.9, metalness: 0.45, envMapIntensity: 1.2 }), NEGRO3 = mat(0x141c2e, { roughness: 0.5, metalness: 0.4 }), CHAPA = metal(0x8e9bb0, { roughness: 0.36, metalness: 0.72, side: T.DoubleSide, envMapIntensity: 1.5 });

  const haloTx = lienzo(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }).tx;
  const LUCES = S.children.filter(o => o.isHemisphereLight || o.isDirectionalLight).map(l => [l, l.intensity]), REJ = S.children.find(o => o.type === 'GridHelper'); if (REJ) REJ.visible = false;
  const foco = new T.SpotLight(0xffd7a0, 0, 26, 0.4, 0.6, 1.1); foco.position.set(0, 9, 2); S.add(foco); S.add(foco.target);
  // luz general f (1 = normal, 0,1 = apagón) y un foco cálido encima de (fx, fz)
  function ambiente(f, fi, fx, fz) { LUCES.forEach(([l, i0]) => { l.intensity = i0 * f; }); foco.intensity = fi || 0; foco.target.position.set(fx || 0, 0, fz || 0); foco.position.set((fx || 0) + 0.6, 9, (fz || 0) + 2.4); }

  // ——— luces de Navidad desenfocadas al fondo ———
  const bokeh = Array.from({ length: 34 }, (_, i) => { const c = [0xffc56b, 0xff6b5b, 0x5eead4, 0xffe2a0, 0xffa94d][i % 5], s = new T.Sprite(new T.SpriteMaterial({ map: haloTx, color: c, blending: T.AdditiveBlending, depthWrite: false, transparent: true, fog: false }));
    const a = -1.25 + 2.5 * azarDe(i, 1), r = 13 + 7 * azarDe(i, 2); s.position.set(r * Math.sin(a), 0.6 + 9.5 * azarDe(i, 3), -r * Math.cos(a) + 2); s.scale.setScalar(1.1 + 1.5 * azarDe(i, 4)); S.add(s); return { s, f: 6.28 * azarDe(i, 5), v: 1.2 + 2 * azarDe(i, 6) }; });
  function navidad(t, op) { bokeh.forEach(b => { b.s.visible = op > 0.01; b.s.material.opacity = op * (0.34 + 0.26 * Math.sin(t * b.v + b.f)); }); }

  // ——— cifras macizas de oro (altura 1; W.X.pon las coloca por píxeles de pantalla) ———
  const geoG = {};
  function geoGlifo(ch) {
    if (geoG[ch]) return geoG[ch];
    const sp = new T.ShapePath(), c = GLIFOS[ch][1].split(' '); let i = 0; const num = () => +c[i++];
    while (i < c.length) { const op = c[i++]; if (op === 'M') { const a = num(), b = num(); sp.moveTo(a, b); } else if (op === 'L') { const a = num(), b = num(); sp.lineTo(a, b); } else { const v = [num(), num(), num(), num(), num(), num()]; sp.bezierCurveTo(...v); } }
    const g = new T.ExtrudeGeometry(sp.toShapes(true), { depth: 150, bevelEnabled: true, bevelThickness: 30, bevelSize: 15, bevelOffset: -8, bevelSegments: 4, curveSegments: 10 }); g.translate(0, 0, -75); g.scale(1 / 727, 1 / 727, 1 / 727); return (geoG[ch] = g);
  }
  const textos = {};
  function texto(clave, txt, m) {
    const k = clave + '|' + txt; if (textos[k]) return textos[k];
    const g = new T.Group(), d = new T.Group(); g.add(d); let x = 0;
    for (const ch of txt) { if (ch === ' ') { x += 0.17; continue; } const o = new T.Mesh(geoGlifo(ch), m || ORO); o.position.x = x; o.castShadow = true; d.add(o); x += GLIFOS[ch][0] / 727 - 0.015; }
    d.position.set(-x / 2, -0.5, 0); g.visible = false; S.add(g); return (textos[k] = { g, an: x });
  }
  const _v = new T.Vector3(), _d = new T.Vector3(), _q = new T.Quaternion(), _e = new T.Euler(), TAN = Math.tan(23 * PI / 180);
  const porPx = (d) => 2 * d * TAN / 1920;
  function enPantalla(px, py, d) { cam.updateMatrixWorld(); _v.set(px / 540 - 1, 1 - py / 960, 0.5).unproject(cam).sub(cam.position); cam.getWorldDirection(_d); _v.multiplyScalar(d / _v.dot(_d)).add(cam.position); return [_v.x, _v.y, _v.z]; }
  // o = { px, py, d, alto (px), rx, ry, rz, mat, desde: [x, y, z, altoMetros] , u }  → con «desde» y u (0..1) viaja desde un punto del mundo hasta su sitio en la pantalla
  function pon(clave, txt, o) {
    const t = texto(clave, txt, o.mat), p = enPantalla(o.px, o.py, o.d); let esc = o.alto * porPx(o.d), pos = p; if (o.max) esc = Math.min(esc, o.max * porPx(o.d) / t.an);
    if (o.desde && o.u < 1) { pos = mezcla(o.desde, p, o.u); esc = o.desde[3] + (esc - o.desde[3]) * o.u; }
    t.g.visible = true; t.g.position.set(pos[0], pos[1], pos[2]); t.g.scale.setScalar(Math.max(0.001, esc)); _e.set(o.rx || 0, o.ry || 0, o.rz || 0); t.g.quaternion.copy(cam.quaternion).multiply(_q.setFromEuler(_e)); return { pos, esc, an: t.an };
  }
  // cifra que cae de golpe: enorme y pegada a la cámara → su tamaño, con rebote. Golpe en t0.
  function cae(clave, txt, s, t0, o) {
    if (s < t0 - 0.13) return null; const u = tramo(s, t0 - 0.13, t0), k = s < t0 ? 1 + 2.6 * (1 - u * u) : 1 - 0.13 * Math.sin(tramo(s, t0, t0 + 0.2) * PI) * (1 - tramo(s, t0, t0 + 0.2)) + (o.late || 0);
    const q = imp(s, t0, 9); return pon(clave, txt, Object.assign({}, o, { alto: o.alto * k, max: o.max ? o.max * k : null, px: o.px + 12 * q * Math.sin(s * 90), py: o.py + 12 * q * Math.cos(s * 77), rx: (o.rx || 0) - 0.5 * (1 - u), ry: (o.ry || 0) + 0.16 * Math.sin((s - t0) * 2.1), rz: o.rz || 0 }));
  }

  // ——— el décimo (diseño genérico: no imita el de ningún sorteo real), flexible y con cifras que se encienden ———
  const FW = 1024, FH = 512;
  function pintaDecimo(x, num, est) {   // est: por cifra, 0 normal · 1 encendida (oro) · 2 encendida (turquesa) · 3 apagada
    const w = FW, h = FH; x.fillStyle = '#fbf4e2'; x.fillRect(0, 0, w, h);
    x.strokeStyle = '#d8c494'; x.lineWidth = 6; x.strokeRect(18, 106, w - 36, h - 124);
    x.fillStyle = '#b3202a'; x.fillRect(0, 0, w, 92); x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '800 52px ' + IN; x.fillText('LOTERÍA DE NAVIDAD', w / 2, 49);
    x.fillStyle = '#5b6474'; x.font = '700 29px DejaVu Sans Mono, monospace'; x.fillText('SORTEO DEL 22-12-2026', w / 2, 140);
    x.font = '900 226px ' + IND; const an = 158, x0 = w / 2 - an * 2;
    for (let i = 0; i < 5; i++) { const cx = x0 + i * an, e = est ? est[i] : 0;
      if (e === 1 || e === 2) { x.fillStyle = e === 1 ? '#ffb52e' : '#14b8a6'; x.beginPath(); x.roundRect(cx - an / 2 + 3, 176, an - 6, 224, 26); x.fill(); }
      x.fillStyle = e === 1 ? '#231200' : e === 2 ? '#ffffff' : e === 3 ? 'rgba(20,35,63,.24)' : '#14233f'; x.fillText(num[i], cx, 292); }
    x.fillStyle = '#e0ad45'; x.beginPath(); x.roundRect(46, 414, 168, 70, 35); x.fill(); x.fillStyle = '#1a1205'; x.font = '900 48px ' + IN; x.fillText('20 €', 130, 451);
    x.fillStyle = '#5b6474'; x.font = '700 25px DejaVu Sans Mono, monospace'; x.textAlign = 'right'; x.fillText('SERIE 101 · FRACCIÓN 7', w - 46, 451);
  }
  const dorsoTx = lienzo(512, 256, (x, w, h) => { x.fillStyle = '#efe5cd'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(150,120,60,.2)'; x.lineWidth = 3; for (let y = -w; y < h; y += 18) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y + w); x.stroke(); } x.strokeStyle = '#b3202a'; x.lineWidth = 10; x.strokeRect(12, 12, w - 24, h - 24); }).tx;
  function creaDecimo() {
    const L = lienzo(FW, FH), geo = new T.PlaneGeometry(1.2, 0.6, 22, 1), pos = geo.attributes.position, nor = geo.attributes.normal, bx = Array.from({ length: pos.count }, (_, i) => pos.getX(i));
    const papel = (tx, side) => new T.MeshBasicMaterial({ map: tx, toneMapped: false, side });
    const g = new T.Group(), f = new T.Mesh(geo, papel(L.tx, T.FrontSide)), b = new T.Mesh(geo, papel(dorsoTx, T.BackSide)); f.castShadow = true; g.rotation.order = 'YXZ'; g.add(f); g.add(b); g.visible = false; S.add(g); let cur = 0;
    // o = { x, y, z, rx, ry, rz, esc, curva, num, est, brillo }
    return { g, pon(o) {
      const k = o.num + '|' + (o.est || []).join(''); if (k !== L.clave) { L.clave = k; pintaDecimo(L.x, o.num, o.est); L.tx.needsUpdate = true; }
      const c = Math.round((o.curva || 0) * 100) / 100; if (c !== cur) { cur = c; for (let i = 0; i < bx.length; i++) { const a = bx[i] * c; pos.setX(i, Math.abs(c) < 0.01 ? bx[i] : Math.sin(a) / c); pos.setZ(i, Math.abs(c) < 0.01 ? 0 : (1 - Math.cos(a)) / c); nor.setXYZ(i, -Math.sin(a), 0, Math.cos(a)); } pos.needsUpdate = true; nor.needsUpdate = true; }
      g.visible = true; g.position.set(o.x, o.y, o.z); g.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); g.scale.setScalar(Math.max(0.001, o.esc || 1)); _v.set(0, 0, 1).applyEuler(g.rotation); const lz = Math.min(1, (o.brillo == null ? 0.97 : o.brillo) * (0.8 + 0.2 * Math.abs(_v.x * 0.35 + _v.y * 0.5 + _v.z * 0.8))); f.material.color.setScalar(lz); b.material.color.setScalar(lz * 0.9);
    }, punto(lx, ly, lz) { g.updateMatrixWorld(); _v.set(lx, ly, lz || 0).applyMatrix4(g.matrixWorld); return [_v.x, _v.y, _v.z]; } };
  }
  const decimos = [0, 1, 2, 3, 4].map(creaDecimo);
  const cifraX = (i) => (i - 2) * 158 / FW * 1.2;   // x local de la cifra i del décimo

  // ——— cubo de basura de pedal, con tapa: por encima pone «¡NO LO TIRES!» ———
  const cubo = grupo(), perfil = [[0.40, 0], [0.42, 0.03], [0.47, 0.5], [0.505, 0.95], [0.525, 0.975], [0.51, 1.0], [0.485, 0.98], [0.45, 0.5], [0.4, 0.07], [0, 0.07]].map(p => new T.Vector2(p[0], p[1]));
  pieza(cubo, new T.LatheGeometry(perfil, 56), CHAPA); [0.2, 0.36, 0.52, 0.68, 0.84].forEach(y => { const r = pieza(cubo, new T.TorusGeometry(0.402 + 0.107 * y, 0.009, 8, 64), CHAPA, 0, y, 0); r.rotation.x = PI / 2; }); pieza(cubo, new T.CylinderGeometry(0.425, 0.425, 0.07, 48), NEGRO3, 0, 0.035, 0); pieza(cubo, new T.BoxGeometry(0.26, 0.05, 0.22), NEGRO3, 0, 0.05, 0.46);
  const eje = grupo(cubo); eje.position.set(0, 1.01, -0.52); const tapa = grupo(eje); tapa.position.set(0, 0, 0.52);
  pieza(tapa, new T.CylinderGeometry(0.54, 0.555, 0.06, 56), CHAPA, 0, 0.03, 0); { const d = new T.Mesh(new T.CircleGeometry(0.5, 56), mat(0x1b2740, { roughness: 0.6, metalness: 0.5 })); d.rotation.x = PI / 2; d.position.y = -0.004; tapa.add(d); const a = pieza(tapa, new T.TorusGeometry(0.3, 0.012, 8, 56), CHAPA, 0, -0.008, 0); a.rotation.x = PI / 2; }
  const letrero = new T.Mesh(new T.CircleGeometry(0.515, 56), new T.MeshBasicMaterial({ toneMapped: false, map: lienzo(1024, 1024, (x, w, h) => { x.fillStyle = '#e11d2e'; x.fillRect(0, 0, w, h); x.strokeStyle = '#fff'; x.lineWidth = 26; x.beginPath(); x.arc(512, 512, 462, 0, 7); x.stroke(); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '900 268px ' + IND; x.fillText('¡NO LO', 512, 390); x.fillText('TIRES!', 512, 650); }).tx }));
  letrero.rotation.x = -PI / 2; letrero.position.y = 0.064; tapa.add(letrero);
  // papeles arrugados (dentro y por el suelo)
  const geoArr = [0, 1, 2].map(k => { const g = new T.IcosahedronGeometry(0.17, 3), p = g.attributes.position, col = []; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = 1 + 0.2 * Math.sin(x * 31 + k * 5) * Math.sin(y * 27 + k) + 0.14 * Math.sin(z * 46 + x * 20 + k * 3); p.setXYZ(i, x * r, y * r, z * r); const rj = Math.sin(x * 14 + y * 9 + k * 2) > 0.72; col.push(...(rj ? [0.7, 0.12, 0.16] : [0.96, 0.91, 0.8])); } g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g; });
  const mArr = new T.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.9, metalness: 0, emissive: 0x3a3428, emissiveIntensity: 0.6 }), dentro = grupo(cubo), fuera = grupo(cubo);
  [[0, 0.86, 0.02], [0.2, 0.84, 0.1], [-0.21, 0.85, 0.06], [0.07, 0.84, -0.2], [-0.13, 0.83, -0.17], [0.02, 0.83, 0.2], [0.2, 0.82, -0.1]].forEach((p, i) => { const m = pieza(dentro, geoArr[i % 3], mArr, p[0], p[1], p[2]); m.rotation.set(i * 1.3, i * 2.1, i); m.scale.setScalar(0.95 + 0.15 * (i % 2)); });
  [[0.86, 0.14, 0.42], [-0.92, 0.14, 0.2], [0.98, 0.13, -0.35], [-0.72, 0.13, 0.78]].forEach((p, i) => { const m = pieza(fuera, geoArr[(i + 1) % 3], mArr, p[0], p[1], p[2]); m.rotation.set(i, i * 1.7, i * 0.6); m.scale.setScalar(0.85); });
  // otros décimos arrugados que caen y rebotan en la tapa cerrada (nadie los puede tirar)
  const sueltos = Array.from({ length: 9 }, (_, i) => { const m = new T.Mesh(geoArr[i % 3], mArr); m.castShadow = true; m.visible = false; S.add(m); return m; });
  function rebotan(s, t0, cada) { sueltos.forEach((m, i) => { const a = s - (t0 + cada * i); if (a < 0) return; const G = 10, h0 = 4.6, y1 = 1.28, t1 = Math.sqrt(2 * (h0 - y1) / G), an = 2.4 * i + 0.5, vr = 1.5 + 0.8 * azarDe(i, 41), v1 = 3.3 + azarDe(i, 42), t2 = (v1 + Math.sqrt(v1 * v1 + 2 * G * (y1 - 0.15))) / G, b = Math.max(0, Math.min(a - t1, t2)), r = 0.16 + vr * b + 0.35 * sale(tramo(a, t1 + t2, t1 + t2 + 0.5));
    m.visible = true; m.position.set(r * Math.cos(an), a < t1 ? h0 - G * a * a / 2 : y1 + v1 * b - G * b * b / 2, r * Math.sin(an)); m.rotation.set(a < t1 + t2 ? a * 7 + i : (t1 + t2) * 7 + i, i, a < t1 + t2 ? a * 5 : (t1 + t2) * 5); }); }
  // o = { x, z, abre (0 cerrada..1), esc, rot, lleno, suelo }
  function basura(o) { cubo.visible = true; cubo.position.set(o.x || 0, o.y || 0, o.z || 0); cubo.rotation.y = o.rot || 0; cubo.scale.setScalar(o.esc || 1); eje.rotation.x = -1.92 * (o.abre || 0); dentro.visible = o.lleno !== false; fuera.visible = o.suelo !== false; }

  // ——— monedas (instancias): se piden fotograma a fotograma ———
  const caraM = lienzo(256, 256, (x, w) => { const g = x.createRadialGradient(100, 90, 10, 128, 128, 130); g.addColorStop(0, '#fff3c4'); g.addColorStop(1, '#f0b23a'); x.fillStyle = g; x.fillRect(0, 0, w, w); x.strokeStyle = '#b8781a'; x.lineWidth = 9; x.beginPath(); x.arc(128, 128, 104, 0, 7); x.stroke(); x.fillStyle = '#a5670f'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '900 150px ' + IN; x.fillText('€', 128, 136); }).tx;
  const mCara = metal(0xffc64a, { map: caraM, roughness: 0.32, emissive: 0x8a4b00, emissiveIntensity: 0.45, metalness: 0.85 }), NM = 260, inst = new T.InstancedMesh(new T.CylinderGeometry(0.15, 0.15, 0.032, 30), [ORO, mCara, mCara], NM);
  inst.castShadow = true; inst.receiveShadow = true; inst.frustumCulled = false; S.add(inst); let nM = 0; const _m4 = new T.Matrix4(), _p = new T.Vector3(), _s = new T.Vector3(), _q2 = new T.Quaternion(), _e2 = new T.Euler();
  function moneda(x, y, z, rx, ry, rz, esc) { if (nM >= NM) return; _e2.set(rx, ry, rz); _q2.setFromEuler(_e2); _p.set(x, y, z); _s.setScalar(esc || 1); inst.setMatrixAt(nM++, _m4.compose(_p, _q2, _s)); }
  // lluvia de n monedas desde t0: o = { n, dur, de: [x,y,z], abre: [dx,dy,dz], v: [vx,vy,vz], dv: [..], suelo, sem, esc, tope(x, z) }
  function lluvia(s, t0, o) {
    if (s < t0) return; const G = o.g || 9.5;
    for (let i = 0; i < o.n; i++) {
      const j = i + (o.sem || 0) * 97, r = (k) => azarDe(j, k), c = (k) => 2 * r(k) - 1, ti = t0 + (o.dur || 0.6) * r(1), a = s - ti; if (a < 0) continue;
      const P0 = [0, 1, 2].map(k => o.de[k] + (o.abre ? o.abre[k] * c(2 + k) : 0)), V = [0, 1, 2].map(k => (o.v ? o.v[k] : 0) + (o.dv ? o.dv[k] * c(5 + k) : 0)), su = (o.suelo || 0) + 0.02 + 0.03 * r(9);
      const t1 = (V[1] + Math.sqrt(Math.max(0, V[1] * V[1] + 2 * G * (P0[1] - su)))) / G, v1 = 0.3 * (G * t1 - V[1]), t2 = 2 * v1 / G, th = Math.min(a, t1 + t2 * 0.9), x = P0[0] + V[0] * th, z = P0[2] + V[2] * th;
      let y = a < t1 ? P0[1] + V[1] * a - G * a * a / 2 : a < t1 + t2 ? su + v1 * (a - t1) - G * (a - t1) * (a - t1) / 2 : su; if (y < su) y = su;
      const q = tramo(a, t1, t1 + t2), g1 = 9 + 8 * r(10), rx = (1 - q) * a * g1 + 0.12 * c(11), rz = (1 - q) * a * g1 * 0.6 + 0.12 * c(12);
      if (o.vive && a > o.vive) continue; moneda(x, y, z, rx, 6.28 * r(13), rz, (o.esc || 1) * (0.85 + 0.3 * r(14)));
    }
  }

  // ——— bolas de madera del bombo, con el número grabado (modo «cent»: las tres primeras cifras, grandes y encendidas) ———
  const txB = {};
  function txBola(num, modo) {
    const k = num + modo; if (txB[k]) return txB[k];
    return (txB[k] = lienzo(2048, 1024, (x, w, h) => {
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#f0cf9b'); g.addColorStop(0.5, '#e6bd80'); g.addColorStop(1, '#c08c4c'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 74; i++) { const y0 = azarDe(i, 21) * h, a = 5 + 16 * azarDe(i, 22), f = 0.002 + 0.004 * azarDe(i, 23); x.strokeStyle = 'rgba(122,74,26,' + (0.07 + 0.16 * azarDe(i, 24)) + ')'; x.lineWidth = 2 + 5 * azarDe(i, 25); x.beginPath(); for (let X = 0; X <= w; X += 32) x.lineTo(X, y0 + a * Math.sin(X * f + i)); x.stroke(); }
      x.textAlign = 'center'; x.textBaseline = 'middle'; const cx = 512, cy = 512;
      const graba = (t, X, Y, col) => { x.fillStyle = 'rgba(255,240,210,.55)'; x.fillText(t, X + 4, Y + 5); x.fillStyle = col; x.fillText(t, X, Y); };
      if (modo === 'cent') {
        x.save(); x.translate(cx, cy); x.scale(1, 1.22); x.translate(-cx, -cy); x.font = '900 212px ' + IND; const a = x.measureText(num.slice(0, 3)).width; x.font = '800 100px ' + IND; const b = x.measureText(num.slice(3)).width, tot = a + b + 44, xi = cx - tot / 2 + 6;
        x.fillStyle = '#ffb21f'; x.beginPath(); x.roundRect(xi - 20, cy - 112, a + 40, 224, 36); x.fill(); x.strokeStyle = '#8a4b00'; x.lineWidth = 8; x.stroke();
        x.font = '900 212px ' + IND; x.fillStyle = '#231200'; x.fillText(num.slice(0, 3), xi + a / 2, cy + 6); x.font = '800 100px ' + IND; graba(num.slice(3), xi + a + 36 + b / 2, cy + 40, 'rgba(60,32,8,.62)'); x.restore();
      } else { x.font = '900 246px ' + IND; const m = x.measureText(num).width, fs = 246 * 590 / m; x.font = '900 ' + fs + 'px ' + IND; x.save(); x.translate(cx, cy); x.scale(1, 1.42); if (modo === 'oro') { x.fillStyle = '#ffb21f'; x.beginPath(); x.roundRect(-326, -96, 652, 192, 44); x.fill(); } graba(num, 0, 5, '#2a1405'); x.restore(); }
    }).tx);
  }
  const geoB = new T.SphereGeometry(0.5, 56, 40), bolas = Array.from({ length: 8 }, () => { const m = new T.Mesh(geoB, new T.MeshStandardMaterial({ roughness: 0.38, metalness: 0, envMap: ent.tx, envMapIntensity: 0.55 })); m.castShadow = true; m.receiveShadow = true; m.visible = false; S.add(m); return m; });
  function bola(k, o) { const m = bolas[k], tx = txBola(o.num, o.modo || ''); m.visible = true; if (m.material.map !== tx) { m.material.map = tx; m.material.emissiveMap = tx; m.material.emissive.set(0xffffff); m.material.needsUpdate = true; } m.material.emissiveIntensity = o.luz == null ? 0.22 : o.luz; m.position.set(o.x, o.y, o.z); m.rotation.set(o.rx || 0, (o.ry || 0) + Math.atan2(cam.position.x - o.x, cam.position.z - o.z), o.rz || 0); m.scale.setScalar(Math.max(0.001, o.esc || 1)); }

  // ——— baldas doradas para las bolas y canal de madera ———
  const baldas = grupo(), bal = [0, 1, 2].map(() => { const g = new T.Group(); baldas.add(g); pieza(g, new T.BoxGeometry(1, 0.05, 0.62), ORO); pieza(g, new T.BoxGeometry(1, 0.09, 0.03), ORO, 0, 0.04, 0.31); return g; });
  function balda(k, o) { baldas.visible = true; const b = bal[k]; b.visible = true; b.position.set(o.x || 0, o.y, o.z || 0); b.scale.x = o.an; }
  const canal = grupo(); { const m = mat(0x7a1420, { roughness: 0.35, metalness: 0.2 }); pieza(canal, new T.BoxGeometry(9, 0.12, 0.7), m, 0, 0, 0); [-0.36, 0.36].forEach(z => pieza(canal, new T.CylinderGeometry(0.035, 0.035, 9, 14), ORO, 0, 0.09, z).rotation.set(0, 0, PI / 2)); }

  // ——— máquina de rodillos: tres filas (Gordo, 2.º y 3.º) de dos cifras ———
  const maq = grupo(), FIL = [2.62, 1.72, 0.82], XR = [0.16, 0.8];
  const redondo = (w, h, r) => { const s = new T.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
  const caja3 = (w, h, r, d, m, x, y, z, hueco) => { const s = redondo(w, h, r); if (hueco) s.holes.push(redondo(w - hueco, h - hueco, Math.max(0.02, r - hueco / 2))); const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3, curveSegments: 8 }); return pieza(maq, g, m, x, y, z); };
  const mLaca = new T.MeshStandardMaterial({ color: 0xa3141f, roughness: 0.28, metalness: 0.35, envMap: ent.tx, envMapIntensity: 1.0, emissive: 0x4a060b, emissiveIntensity: 0.5 });
  caja3(2.62, 3.5, 0.3, 0.7, mLaca, 0, 1.78, -0.98); caja3(2.3, 2.86, 0.16, 0.02, NEGRO3, 0, 1.7, -0.27); caja3(2.5, 0.12, 0.05, 0.9, ORO, 0, 0.02, -1.0);
  const rotulosM = lienzo(512, 1430, (x, w, h) => { x.clearRect(0, 0, w, h); x.textAlign = 'center'; x.textBaseline = 'middle'; [['GORDO', '#ffcf5a'], ['2.º', '#e2e8f0'], ['3.º', '#e2e8f0']].forEach(([t, c], i) => { const y = (3.13 - FIL[i]) / 2.86 * h; x.fillStyle = c; x.font = '900 ' + (i ? 150 : 96) + 'px ' + IND; x.fillText(t, w / 2 - 26, y - 18); x.font = '700 40px ' + IN; x.fillStyle = '#94a3b8'; x.fillText('ACABA EN', w / 2 - 26, y + 76); }); });
  const planoR = new T.Mesh(new T.PlaneGeometry(1.02, 2.86), new T.MeshBasicMaterial({ map: rotulosM.tx, transparent: true, toneMapped: false })); planoR.position.set(-0.66, 1.7, -0.2); maq.add(planoR);
  const CELDA = 0.72, RR = 0.5, ARC = 0.96, tira = (borrosa) => lienzo(214, 2560, (x, w, h) => { x.fillStyle = '#fdf7e8'; x.fillRect(0, 0, w, h); x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '900 236px ' + IND; x.fillStyle = '#14233f';
    for (let i = -1; i <= 10; i++) { const d = String((i + 10) % 10), y = (i + 0.5) * 256 + 8; if (!borrosa) { x.globalAlpha = 1; x.fillText(d, w / 2, y); x.globalAlpha = 0.12; x.fillRect(0, i * 256 - 2, w, 4); } else for (let k = -9; k <= 9; k++) { x.globalAlpha = 0.05; x.fillText(d, w / 2, y + k * 13); } } x.globalAlpha = 1; });
  const TN = tira(false), TB = tira(true);
  const geoR = (() => { const g = new T.BufferGeometry(), n = 22, p = [], uv = [], ix = [], nn = []; for (let i = 0; i <= n; i++) { const a = -ARC + 2 * ARC * i / n; [-0.3, 0.3].forEach((x, k) => { p.push(x, RR * Math.sin(a), RR * Math.cos(a) - RR); nn.push(0, Math.sin(a), Math.cos(a)); uv.push(k, a * RR / CELDA / 10); }); if (i < n) { const b = i * 2; ix.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } } g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nn, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); return g; })();
  const sombraR = lienzo(8, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(8,10,20,.92)'); g.addColorStop(0.26, 'rgba(8,10,20,.12)'); g.addColorStop(0.5, 'rgba(8,10,20,0)'); g.addColorStop(0.74, 'rgba(8,10,20,.12)'); g.addColorStop(1, 'rgba(8,10,20,.92)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }).tx;
  const rod = FIL.map((y, f) => XR.map((x) => { const mk = (L) => { const t = L.tx.clone(); t.wrapT = T.RepeatWrapping; t.needsUpdate = true; return t; }, tn = mk(TN), tb = mk(TB), m = new T.Mesh(geoR, new T.MeshBasicMaterial({ map: tn, toneMapped: false })); m.position.set(x, y, -0.06); maq.add(m);
    const v = new T.Mesh(new T.PlaneGeometry(0.62, 0.84), new T.MeshBasicMaterial({ map: sombraR, transparent: true, depthWrite: false, toneMapped: false })); v.position.set(x, y, -0.03); maq.add(v); return { m, tn, tb }; }));
  const marcos = FIL.map(y => { const m = metal(0xffb733, { emissive: 0xffa31a, emissiveIntensity: 0.15 }); caja3(1.42, 0.94, 0.12, 0.2, m, 0.48, y, -0.16, 0.18); return m; });
  // bombillas alrededor
  const bomb = []; for (let i = 0; i < 38; i++) { const per = i / 38, L = 2 * (2.46 + 3.34), d = per * L; let x, y;  if (d < 2.46) continue; else if (d < 5.8) { x = 1.23; y = 3.45 - (d - 2.46); } else if (d < 8.26) { x = 1.23 - (d - 5.8); y = 0.11; } else { x = -1.23; y = 0.11 + (d - 8.26); } bomb.push(pieza(maq, new T.SphereGeometry(0.052, 12, 10), new T.MeshBasicMaterial({ color: 0xffe2a0, toneMapped: false }), x, y, -0.2)); }
  const pal = grupo(maq); pal.position.set(1.5, 1.6, -0.55); pieza(pal, new T.CylinderGeometry(0.045, 0.055, 1.0, 14), ACERO, 0, 0.5, 0); pieza(pal, new T.SphereGeometry(0.16, 24, 18), ROJO3, 0, 1.05, 0); pieza(maq, new T.CylinderGeometry(0.14, 0.14, 0.24, 20), ORO, 1.42, 1.6, -0.55).rotation.z = PI / 2;
  // o = { s, paran: [t,t,t], cifras: ['07',…], luz: [0..1 ×3], fiesta, palanca }
  function rodillos(o) {
    maq.visible = true; maq.position.set(o.x || 0, 0, o.z || 0); maq.rotation.y = o.rot || 0; pal.rotation.x = 1.25 * Math.sin(PI * (o.palanca || 0));
    rod.forEach((fila, f) => { fila.forEach((r, c) => { const ts = o.paran[f] + 0.07 * c, tb = ts - 0.2, v0 = 17 + 2 * f, d = +o.cifras[f][c]; let D;
      if (o.s < tb) D = v0 * 0.2 / 3 + v0 * (tb - o.s); else if (o.s < ts) D = v0 * 0.2 / 3 * (1 - sale(tramo(o.s, tb, ts))); else D = -0.13 * Math.sin(PI * tramo(o.s, ts, ts + 0.17));
      const v = 1 - (d + 0.5) / 10 + D / 10, t = o.s < tb ? r.tb : r.tn; t.offset.y = v - Math.floor(v); r.m.material.map = t; const l = o.luz[f]; r.m.material.color.setRGB(1, 1 - 0.1 * l, 1 - 0.55 * l); });
      marcos[f].emissiveIntensity = 0.12 + 1.5 * o.luz[f]; });
    bomb.forEach((b, i) => { const on = o.fiesta ? Math.sin(o.s * 22 + i * PI) > 0 : Math.sin(o.s * 9 - i * 0.85) > 0.1; b.material.color.setHex(on ? 0xfff0c2 : 0x6b4312); });
  }

  // ——— monedones (la terminación y el reintegro) ———
  const caraG = (t, sub) => lienzo(768, 768, (x, w) => { const g = x.createRadialGradient(300, 250, 20, 384, 384, 400); g.addColorStop(0, '#fff6d2'); g.addColorStop(0.6, '#ffce5c'); g.addColorStop(1, '#e79f1e'); x.fillStyle = g; x.fillRect(0, 0, w, w); x.strokeStyle = '#a9670f'; x.lineWidth = 16; x.beginPath(); x.arc(384, 384, 330, 0, 7); x.stroke(); x.setLineDash([6, 20]); x.lineWidth = 22; x.beginPath(); x.arc(384, 384, 358, 0, 7); x.stroke(); x.setLineDash([]);
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#4a2600'; ajusta(x, t, '900', sub ? 250 : 470, 520, IND); x.fillText(t, 384, sub ? 356 : 400); x.font = '800 62px ' + IN; x.fillStyle = '#7a4308'; ajusta(x, sub, '800', 62, 480, IN); x.fillText(sub, 384, 528); }).tx;
  const monG = [0, 1].map(() => { const g = grupo(), m = pieza(g, new T.CylinderGeometry(0.62, 0.62, 0.13, 64), [ORO, null, ORO], 0, 0, 0); m.rotation.x = PI / 2; m.rotation.y = 0; const c = new T.Mesh(new T.CircleGeometry(0.6, 64), new T.MeshStandardMaterial({ roughness: 0.4, metalness: 0.35, envMap: ent.tx, envMapIntensity: 0.7, emissive: 0xffffff, emissiveIntensity: 0.4 })); c.position.z = 0.068; g.add(c); m.material[1] = ORO; const d = new T.Mesh(c.geometry, c.material.clone()); d.rotation.y = PI; d.position.z = -0.068; g.add(d); return { g, c, d, clave: '' }; }), caras = {};
  function monedon(k, o) { const m = monG[k], cl = o.txt + o.sub; if (m.clave !== cl) { m.clave = cl; [[m.c, o.txt, o.sub], [m.d, '?', '']].forEach(([n, a, b]) => { const k2 = a + '|' + b, tx = caras[k2] || (caras[k2] = caraG(a, b)); n.material.map = tx; n.material.emissiveMap = tx; n.material.needsUpdate = true; }); } m.g.visible = true; m.g.position.set(o.x, o.y, o.z); m.g.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); m.g.scale.setScalar(Math.max(0.001, o.esc || 1)); }

  // ——— halos y onda de choque en el suelo ———
  const halos = Array.from({ length: 12 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: haloTx, blending: T.AdditiveBlending, depthWrite: false, transparent: true })); s.visible = false; S.add(s); return s; }); let nH = 0;
  function halo(o) { if ((o.op || 0) < 0.01 || nH >= halos.length) return; const s = halos[nH++]; s.visible = true; s.position.set(o.x, o.y, o.z); s.scale.setScalar(o.esc || 1); s.material.opacity = Math.min(1, o.op); s.material.color.copy(W.color(o.color == null ? 0xfff1d0 : o.color)); }
  const ondas = [0, 1].map(() => { const m = new T.Mesh(new T.RingGeometry(0.94, 1, 72), new T.MeshBasicMaterial({ color: 0xffd98a, transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, toneMapped: false })); m.rotation.x = -PI / 2; m.visible = false; S.add(m); return m; });
  function onda(k, s, t0, x, y, z, r) { const u = tramo(s, t0, t0 + 0.5), m = ondas[k]; m.visible = u > 0 && u < 1; m.position.set(x, y, z); m.scale.setScalar(0.2 + r * sale(u)); m.material.opacity = 0.7 * (1 - u); }

  function apagar() { objs.forEach(g => { g.visible = false; }); decimos.forEach(d => { d.g.visible = false; }); for (const k in textos) textos[k].g.visible = false; bolas.forEach(b => { b.visible = false; }); sueltos.forEach(b => { b.visible = false; }); halos.forEach(h => { h.visible = false; }); ondas.forEach(h => { h.visible = false; }); bal.forEach(b => { b.visible = false; }); nM = 0; nH = 0; ambiente(1, 0); W.multitud(0, { directo: () => ({ x: -60, z: -60, esc: 0 }) }); }
  function cierra() { inst.count = nM; inst.instanceMatrix.needsUpdate = true; inst.visible = nM > 0; }
  return { decimos, cifraX, basura, rebotan, moneda, lluvia, bola, balda, canal, rodillos, monedon, pon, cae, enPantalla, porPx, halo, onda, ambiente, navidad, apagar, cierra, ORO, ROJO3, TURQ3 };
})();
W3.X = X3;

// ——— brazos y manos de un maniquí (como en extenso-decimo-es.js). qa: 0 = andar, 1 = pose; qp: 0 = arriba, 1 = al pecho ———
function brazos(a, qa, qp) {
  const ax = -2.75 * (1 - qp) - 0.95 * qp, az = -0.1 * (1 - qp) - 0.2 * qp, cx = -0.15 * (1 - qp) - 1.15 * qp;
  [[a.izq, -1], [a.der, 1]].forEach(([b, sg]) => { b.hombro.rotation.x = lerp(b.hombro.rotation.x, ax, qa); b.hombro.rotation.z = lerp(b.hombro.rotation.z, sg * az, qa); b.codo.rotation.x = lerp(b.codo.rotation.x, cx, qa); });
}
function manos(hx, hz, g, qp, esc) { const ly = (2.2 * (1 - qp) + 1.5 * qp) * (esc || 1.06) / 1.06, lz = (0.3 * (1 - qp) + 0.62 * qp) * (esc || 1.06) / 1.06; return [hx + Math.sin(g) * lz, ly, hz + Math.cos(g) * lz]; }
`;

// ——— tarjeta final (se captura o se guarda) ———
const punto = '<i>·</i>', eur = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €';
const conMas = GRUPOS2.filter(g => g.total !== P.dosCifras);   // terminaciones que cobran más de 100 € (reintegro o repetida)
const y_ = (xs) => xs.length === 1 ? xs[0] : xs.slice(0, -1).join(', ') + ' y ' + xs[xs.length - 1];
const porIgual = Object.values(conMas.reduce((m, g) => { const k = g.veces + '|' + g.rein; (m[k] = m[k] || { ...g, fs: [] }).fs.push(g.f); return m; }, {}));   // las que cobran lo mismo, juntas
const DETALLE2 = porIgual.map(g => `${y_(g.fs)}: ${g.veces > 1 ? g.veces + ' × 100' : '100'}${g.rein ? ' + 20' : ''} = ${g.total} €`).join('<br>');
const DETALLE3 = CENT.filter(c => c.veces > 1).map(c => `${c.c}: ${c.veces} × 100 = ${c.veces * 100} €`).join('<br>');
const FICHA = `<div class="ficha"><div class="hoja"><h2>¿Tu décimo tiene premio?</h2><div class="sub">Navidad, 22-12-2026 · euros por décimo de 20 €</div>
  <div class="f"><div><div class="q">Acaba en</div><div class="n">${FIN1}</div></div><div class="e">20 €</div></div>
  <div class="f"><div><div class="q">Acaba en</div><div class="n">${GRUPOS2.map(g => g.f).join(punto)}</div><div class="d">${DETALLE2}</div></div><div class="e">100 €</div></div>
  <div class="f"><div><div class="q">Empieza por</div><div class="n c">${CENT.slice(0, 3).map(c => c.c).join(punto)}${CENT.length > 3 ? '<br>' + CENT.slice(3).map(c => c.c).join(punto) : ''}</div>${DETALLE3 ? `<div class="d">${DETALLE3}</div>` : ''}</div><div class="e">100 €</div></div>
  <div class="f"><div style="width:100%"><div class="q">Es el número justo antes o después</div><div class="v">${VEC.map((v, i) => `<small>${['Gordo', '2.º', '3.º'][i]}</small><b>${v[0]}<i>y</i>${v[1]}</b><strong>${eur(P.antes[i])}</strong>`).join('')}</div></div></div>
  <div class="plazo">Cóbralo hasta el 22 de marzo</div>
  <div class="pie">Los premios se suman. ¿Nada de esto? Mira los<br>quintos y la pedrea en la lista oficial.</div></div></div>`;

const nota = (txt) => `<div class="nota">${txt}</div>`;
const ESCENAS = [
  // 0 · Gancho: el décimo cae al cubo, la tapa se cierra («¡NO LO TIRES!»), rebota y su última cifra salta enorme.
  { html: () => `<div class="flash"></div><div class="rt g" data-t="translateX(-50%)" style="top:1338px">ACABA EN <span class="a">${FIN1}</span> → <span class="a">20 €</span></div>`,
    anim: function (s, e, el) { ver(el.querySelector('.rt'), s, 0.62); el.querySelector('.flash').style.opacity = 0.3 * imp(s, 0.6, 13); } },
  // 1 · Máquina de rodillos: las terminaciones del Gordo, del segundo y del tercero.
  { html: () => `<div class="flash"></div>${nota('Dos últimas cifras del Gordo, del segundo<br>o del tercero: 100 € por décimo de 20 €')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, p = D.pagos.map(x => M[x[0]]); ver(el.querySelector('.nota'), s, p[0] + 0.35); el.querySelector('.flash').style.opacity = 0.32 * Math.max(...p.map(t => imp(s, t + 0.02, 10))); } },
  // 2 · La centena: tres primeras cifras del décimo y las cinco bolas premiadas.
  { html: () => `<div class="rt amb" data-t="translateX(-50%)">LAS <span class="a">3 PRIMERAS</span></div><div class="flash"></div>`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res; ver(el.querySelector('.rt'), s, R[0].ini, Math.max(M[1] - 0.12, R[1].ini - 0.24)); el.querySelector('.flash').style.opacity = 0.32 * imp(s, R[3].ini, 10); } },
  // 3 · El anterior y el posterior del Gordo.
  { html: () => `<div class="flash"></div><div class="rt p" data-t="translateX(-50%)" style="top:1330px">2.º: <span class="a">1.250 €</span> · 3.º: <span class="a">960 €</span></div>`,
    anim: function (s, e, el) { const R = e.seg[0].res; el.querySelector('.flash').style.opacity = 0.34 * imp(s, R[2].ini, 10); ver(el.querySelector('.rt'), s, R[2].ini + 0.45); } },
  // 4 · Se suman: la terminación y el reintegro.
  { html: () => `<div class="flash"></div><div class="rt turq g" data-t="translateX(-50%)">¡<span class="t">SE SUMAN</span>!</div>`,
    anim: function (s, e, el) { const R = e.seg[0].res, n = R.length - 1; ver(el.querySelector('.rt'), s, R[0].ini + 0.05, R[n].ini - 0.25); el.querySelector('.flash').style.opacity = 0.42 * imp(s, R[n].ini, 9); } },
  // 5 · 175 millones caducados: monedas a la basura.
  { html: () => `<div class="rt roja g" data-t="translateX(-50%)"><span class="r">SIN COBRAR</span></div>${nota('Premios caducados entre 2022 y 2024 en todos<br>los sorteos de Loterías (dato de la SELAE)')}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas; ver(el.querySelector('.rt'), s, M[2] + 0.05); ver(el.querySelector('.nota'), s, M[1] - 0.2); } },
  // 6 · Acción: compruébalo, mándaselo a quien juega contigo; y la tarjeta para guardar.
  { html: () => `<div class="rt turq g" data-t="translateX(-50%)"><span class="t">COMPRUÉBALO</span></div><div class="rt turq p" data-t="translateX(-50%)">A QUIEN <span class="t">JUEGA CONTIGO</span></div>${FICHA}`,
    anim: function (s, e, el) { const M = e.seg[0].marcas, R = e.seg[0].res, r = el.querySelectorAll('.rt'), t0 = M[1] - 0.12; ver(r[0], s, 0.08, M[0] + 0.1); ver(r[1], s, M[0] + 0.2, t0);
      const f = el.querySelector('.ficha'); f.style.opacity = s >= t0 ? Math.min(1, 0.35 + tramo(s, t0, t0 + 0.12)) : 0;
      [...f.querySelector('.hoja').children].forEach((n, i) => { const esP = n.className === 'plazo', a = esP ? R[1].ini : t0 + 0.03 + 0.055 * i, p = esP ? rebote(tramo(s, a - 0.05, a + 0.2)) : sale(tramo(s, a, a + 0.24)); n.style.opacity = Math.min(1, p * 1.5);
        n.style.transform = esP ? 'scale(' + (1.35 - 0.35 * p + 0.03 * Math.sin(Math.max(0, s - a) * 7) * imp(s, a, 1.2)) + ')' : 'translateY(' + (1 - p) * 46 + 'px)'; });
      document.getElementById('sub').style.visibility = s >= t0 ? 'hidden' : 'visible'; } }
];

const TRES = function (t, k, s, e, W) {
  const X = W.X; X.apagar();
  const DUR = e.fin - e.ini, M = e.seg.flatMap(g => g.marcas), R = e.seg.flatMap(g => g.res), dec = X.decimos;
  const q = (a, d) => sale(tramo(s, a, a + (d || 0.4)));
  let camP = [0, 2, 6], camL = [0, 1, 0];
  const cam = (P, L, sh) => { sh = sh || [0, 0]; camP = [P[0] + sh[0], P[1] + sh[1], P[2]]; camL = L; W.camara(camP[0], camP[1], camP[2], L[0] + sh[0] * 0.4, L[1] + sh[1] * 0.4, L[2]); };
  const mira = (p) => { const dx = camP[0] - p[0], dy = camP[1] - p[1], dz = camP[2] - p[2], h = Math.hypot(dx, dz); return [-Math.atan2(dy, h), Math.atan2(dx, dz)]; };
  // décimo colocado por píxeles de pantalla (centro y ancho), de cara a la cámara
  const enCam = (px, py, d, ancho, o) => { const p = X.enPantalla(px, py, d), m = mira(p); return Object.assign({ x: p[0], y: p[1], z: p[2], rx: m[0] + (o.gx || 0), ry: m[1] + (o.gy || 0), rz: o.gz || 0, esc: ancho * X.porPx(d) / 1.2 }, o); };
  X.navidad(t, k === 4 ? 0.12 : 0.9);

  if (k === 0) {
    // 0,00 s el décimo cae hacia el cubo abierto · 0,22 s la tapa se cierra de golpe · 0,26 s rebota en la tapa · 0,56 s de cara a la cámara ·
    // 0,62 s la última cifra se enciende y salta enorme · «te devuelven»: 20 € y lluvia de monedas.
    const TL = 0.22, TB = 0.26, TH = 0.56, TD = 0.62, m0 = M[0], m1 = R[1] ? R[1].ini : 2.4, sh = sacude(s, [[TL, 0.17], [TD, 0.12], [m1, 0.09]]);
    const a = sale(tramo(s, 0.24, 0.8)), b = suave(tramo(s, 0.8, DUR));
    cam(mezcla(mezcla([0.35, 3.45, 3.45], [0.15, 3.25, 4.2], a), [1.15, 2.75, 4.35], b), mezcla(mezcla([0.02, 1.74, 0], [0, 1.12, 0.1], a), [0, 1.0, 0.1], b), sh);
    X.basura({ x: 0, z: 0, rot: 0.1, abre: s < TL ? 1 - Math.pow(tramo(s, 0.06, TL), 2.2) : 0.07 * Math.sin(PI * tramo(s, TL, TL + 0.14)) });
    X.rebotan(s, 0.55, 0.3); X.onda(0, s, TL, 0, 1.12, 0, 2.2); X.halo({ x: 0, y: 1.15, z: 0.2, esc: 3.4, op: 0.75 * imp(s, TL, 9), color: 0xfff0d0 });
    // el décimo
    const H = enCam(540 + 10 * Math.sin(s * 1.7), 672 + 8 * Math.sin(s * 2.3), 3.0, 800, { gx: 0.05 * Math.sin(s * 2.1), gy: 0.1 * Math.sin(s * 1.6 + 0.6), gz: -0.05 + 0.03 * Math.sin(s * 1.9) }), num = D.ej.reintegro;
    let o;
    if (s < TB) { const u = s / TB, c = 0.4 * u + 0.6 * u * u; o = { x: 0.02 + 0.05 * Math.sin(s * 9), y: lerp(2.12, 1.16, c), z: 0.28 - 0.1 * u, rx: lerp(-0.42, -1.3, c), ry: lerp(0.3, 0.05, u), rz: lerp(0.3, 0.02, u), esc: 1.06, curva: 1.25 - 0.9 * u, num, est: null }; }
    else if (s < TH) { const u = tramo(s, TB, TH), c = sale(u); o = { x: lerp(0, H.x, c), y: lerp(1.16, H.y, c) + 0.06 * Math.sin(PI * u), z: lerp(0.18, H.z, c), rx: lerp(-1.3, H.rx - 2 * PI, c), ry: lerp(0.05, H.ry, c), rz: lerp(0.02, H.rz, c), esc: lerp(1.06, H.esc, c), curva: -1.6 * Math.sin(PI * u), num, est: null }; }
    else o = Object.assign(H, { curva: 0.35 * Math.sin(s * 2.6) * imp(s, TH, 0.4) + 0.12, num, est: s < TD - 0.03 ? null : [3, 3, 3, 3, 1] });
    dec[0].pon(o);
    // la última cifra salta del décimo, da una vuelta entera cuando la voz la dice y vuelve a él para dejar sitio a los 20 €
    const t7 = R[0].ini + 0.02;
    if (s >= TD - 0.03 && s < m1 - 0.02) {
      const p0 = dec[0].punto(X.cifraX(4), -0.04, 0.03), u = sale(tramo(s, TD - 0.03, TD + 0.16)) * (1 - Math.pow(tramo(s, m1 - 0.24, m1 - 0.02), 2)), b = tramo(s, TD + 0.1, TD + 0.34), v = tramo(s, t7 - 0.06, t7 + 0.5);
      X.pon('fin1', D.fin1, { px: 545, py: 1078, d: 2.1, alto: 440 * (1 + 0.24 * Math.sin(PI * b) * (1 - b) + 0.2 * Math.sin(PI * tramo(s, t7 - 0.06, t7 + 0.34))), ry: 0.42 * Math.sin((s - TD) * 2.3) * (1 - Math.sin(PI * v)) + 2 * PI * suave(v), rx: 0.08 * Math.sin(s * 1.9), rz: -0.06 + 3.14 * (1 - u), desde: [p0[0], p0[1], p0[2], 0.16], u });
      const c = X.enPantalla(545, 1085, 2.6); X.halo({ x: c[0], y: c[1], z: c[2], esc: 2.4, op: 0.5 * imp(s, TD, 5) + 0.6 * imp(s, t7, 4) + 0.14, color: OROH });
      X.lluvia(s, t7, { n: 26, dur: 0.12, de: [c[0], c[1], c[2] - 0.2], abre: [0.15, 0.15, 0.05], v: [0, 1.5, 0.3], dv: [2.3, 1.0, 0.7], sem: 2 });
    }
    if (s > m1 - 0.13) { X.cae('v20', '20 €', s, m1, { px: 540, py: 1090, d: 2.15, alto: 330, max: 900, rz: -0.03 }); const c = X.enPantalla(540, 1090, 2.9); X.halo({ x: c[0], y: c[1], z: c[2], esc: 3.4, op: 0.7 * imp(s, m1, 4) + 0.16, color: OROH }); }
    X.lluvia(s, m1 - 0.05, { n: 120, dur: 1.1, de: [0, 4.4, 0.2], abre: [1.5, 0.5, 0.9], v: [0, -2.5, 0], dv: [0.5, 1, 0.5], cubo: 1, sem: 1 });
  } else if (k === 1) {
    const par = D.paradas.map(i => M[i] + 0.12), pag = D.pagos.map(x => M[x[0]] + 0.1), ult = pag[pag.length - 1], fin = pag[0], sh = sacude(s, [...par.map(x => [x, 0.05]), ...pag.map(x => [x, 0.13])]);
    // cámara: empieza pegada a la fila del Gordo y se abre con cada fila que se para; con el premio, plano entero
    const FY = [2.62, 1.72, 0.82], orden = [...new Set(par)].sort((a, b) => a - b), PL = [[5.15, 2.16, 0.2], [5.7, 2.02, 0.08], [6.2, 1.84, -0.04]];
    let C = PL[0]; orden.slice(0, -1).forEach((x, i) => { C = mezcla(C, PL[i + 1], suave(tramo(s, x + 0.1, x + 0.34))); });
    const ab = suave(tramo(s, fin - 0.2, fin + 0.16)); C = mezcla(C, [8.3, 1.36, -0.16], ab); const dd = C[0] - 0.25 * sale(tramo(s, 0, 0.5)) - 0.03 * s, g = C[2] - 0.05 * s, ly = C[1];
    cam([dd * Math.sin(g), ly + 0.3, dd * Math.cos(g)], [0.1, ly, 0], sh);
    X.rodillos({ s: s, paran: par, cifras: D.fin2, luz: par.map(x => (s >= x ? 0.5 + 0.5 * imp(s, x, 4) + (s >= fin ? 0.25 * Math.sin(s * 16) : 0) : 0)), fiesta: s >= fin, palanca: tramo(s, 0, 0.35), rot: 0 });
    par.forEach((x, i) => X.halo({ x: 0.48, y: FY[i], z: 0.35, esc: 2.4, op: 0.7 * imp(s, x, 6), color: OROH }));
    pag.forEach((x, i) => { if (s > x - 0.13 && (i === pag.length - 1 || s < pag[i + 1] - 0.16)) X.cae('pago' + i, D.pagos[i][1], s, x, { px: 540, py: 1346, d: 2.3, alto: 222, max: 860, rz: -0.03 });
      X.lluvia(s, x, { n: 110, dur: 0.75, de: [0, 0.75, 0.15], abre: [0.7, 0.1, 0.1], v: [0, 3.4, 3.0], dv: [1.7, 1.3, 1.2], sem: 3 + i }); });
    X.lluvia(s, fin + 0.1, { n: 60, dur: 1.4, de: [0, 6.2, 0.4], abre: [1.9, 0.6, 0.6], v: [0, -2, 0], sem: 6 });
  } else if (k === 2) {
    const c1 = Math.max(M[1] - 0.12, R[1].ini - 0.24), caen = [R[1].ini, M[2], M[3], R[2].ini, R[2].ini + 0.2].map(x => x + 0.12), pago = R[3].ini + 0.02;
    if (s < c1) {
      // primer plano del décimo: nada… y se encienden las tres primeras cifras
      const t3 = [0, 1, 2].map(i => R[0].ini + 0.05 + 0.2 * i), z = suave(tramo(s, M[0] - 0.05, M[0] + 0.5)), sh = sacude(s, t3.map(x => [x, 0.03]));
      cam([-0.5 + 0.6 * s / c1, 2.1, 4.4], [0, 1.9, 0], sh);
      if (s < M[0] + 0.02) X.cae('cero', '0 €', s, 0.16, { px: 540, py: 1262 + 900 * Math.pow(tramo(s, M[0] - 0.14, M[0] + 0.02), 2), d: 2.3, alto: 250, rz: -0.04, mat: X.ROJO3 });
      const no = (1 - z) * 0.16 * Math.sin(s * 19); X.halo({ x: 0, y: 2.1, z: -1, esc: 6, op: 0.28, color: 0xffb060 });
      dec[0].pon(enCam(lerp(540, 752, z), lerp(860, 880, z) + 8 * Math.sin(s * 3), 2.6, lerp(900, 1480, z), { gx: 0.06 * Math.sin(s * 2.4), gy: no + 0.16 * z * Math.cos(s * 1.5), gz: -0.04 + no * 0.5, curva: 0.35 * Math.sin(s * 3), num: D.ej.nada, est: [0, 1, 2].map(i => (s >= t3[i] ? 1 : s > M[0] - 0.1 ? 0 : 3)).concat([3, 3]) }));
    } else {
      // las cinco bolas premiadas caen en sus baldas con las tres primeras cifras encendidas
      const u = s - c1, sh = sacude(s, [...caen.map((x, i) => [x, i ? 0.05 : 0.09]), [pago, 0.12]]), g = 0.24 - 0.3 * tramo(s, c1, DUR), baja = suave(tramo(s, pago - 0.22, pago + 0.12)), ap = 1 - sale(tramo(s, c1, c1 + 0.7)), dd = 7.5 - 0.8 * ap + 2.2 * baja - 0.12 * tramo(s, pago + 0.12, DUR);
      cam([dd * Math.sin(g), 2.1 + 0.5 * ap, dd * Math.cos(g)], [0, 1.80 + 0.55 * ap - 0.54 * baja, 0], sh);
      const B = [[0, 2.72, 0.6], [-0.62, 1.56, 0.48], [0.62, 1.56, 0.48], [-0.6, 0.52, 0.44], [0.6, 0.52, 0.44]], nom = ['GORDO', '2.º', '3.º', '4.º', '4.º'];
      [[2.72 - 0.6 - 0.03, 1.7], [1.56 - 0.48 - 0.03, 2.6], [0.52 - 0.44 - 0.03, 2.6]].forEach((b, i) => X.balda(i, { x: 0, y: b[0], z: 0, an: b[1] }));
      B.forEach((b, i) => { const x = caen[i]; if (s < x - 0.26) return; const f = tramo(s, x - 0.26, x), r = tramo(s, x, x + 0.24), y = s < x ? b[1] + 4.2 * (1 - f * f) : b[1] + 0.16 * Math.sin(PI * r) * (1 - r), late = s >= pago ? 0.05 * Math.max(0, Math.sin((s - pago) * 13 - i * 0.6)) : 0;
        X.bola(i, { num: D.premios[i], modo: 'cent', x: b[0], y, z: i ? 1.5 * (1 - f * f * f) : 0, esc: b[2] * 2 * (1 + late), rx: -2.6 * (1 - f), ry: 0.1 * Math.sin(s * 1.4 + i), rz: 0.5 * (1 - f), luz: 0.2 + 0.5 * imp(s, x, 5) + (s >= pago ? 0.15 : 0) });
        X.halo({ x: b[0], y: b[1], z: -0.5, esc: b[2] * 5.5, op: 0.65 * imp(s, x, 4) + 0.12, color: OROH });
        W.rotulo('n' + i, nom[i], b[0], b[1] - b[2] + 0.02, 0.5, q(x, 0.2), i ? '#e2e8f0' : '#ffcf5a', i ? 0.2 : 0.23); });
      if (s > pago - 0.13) X.cae('cent', '100 €', s, pago, { px: 540, py: 1398, d: 2.3, alto: 226, rz: 0.03 });
      X.lluvia(s, pago - 0.05, { n: 130, dur: 1.0, de: [0, 6.4, 0.5], abre: [1.7, 0.7, 0.5], v: [0, -3, 0.2], dv: [0.4, 0.6, 0.4], sem: 9 });
    }
  } else if (k === 3) {
    // el Gordo en el canal; el anterior y el posterior ruedan y chocan con él
    const ta = R[0].ini + 0.1, td = R[1].ini + 0.1, tp = R[2].ini + 0.02, sh = sacude(s, [[ta, 0.09], [td, 0.09], [tp, 0.14]]), ab = sale(tramo(s, 0.15, ta + 0.1)), g = -0.34 + 0.6 * s / DUR, dd = lerp(3.0, 7.0, ab), Y0 = 0.68;
    cam([dd * Math.sin(g), Y0 + 0.35 + 0.35 * ab, dd * Math.cos(g)], [0, lerp(lerp(Y0 - 0.12, Y0 - 0.2, ab), Y0 - 0.64, suave(tramo(s, tp - 0.22, tp + 0.1))), 0], sh);
    X.canal.visible = true; X.canal.position.set(0, 0.11, 0);
    const emp = 0.09 * (imp(s, ta, 8) * Math.sin((s - ta) * 24) - imp(s, td, 8) * Math.sin((s - td) * 24)), gz = 0.12 * imp(s, 0, 1.4) * Math.sin(s * 5), late = s >= tp ? 0.04 * Math.sin((s - tp) * 12) : 0;
    X.bola(5, { num: D.premios[0], x: emp, y: Y0, z: 0, rz: -emp * 2 + gz, luz: 0.24 });
    [[6, 0, -1, ta], [7, 1, 1, td]].forEach(([b, j, lado, x]) => { if (s < x - 0.55) return; const u = tramo(s, x - 0.55, x), reb = 0.1 * Math.sin(PI * tramo(s, x, x + 0.26)) * (1 - tramo(s, x, x + 0.26)), px = lado * (1.02 + 4.4 * (1 - u * (0.55 + 0.45 * u)) + reb) + (s > x ? emp : 0);
      X.bola(b, { num: D.vec[j], modo: 'oro', x: px, y: Y0, z: 0, rz: -(px - lado * 1.02) / 0.5, luz: 0.24 + 0.5 * imp(s, x, 4) + (s >= tp ? 0.22 : 0), esc: 1 + late }); X.halo({ x: lado * 0.5, y: Y0, z: 0.4, esc: 1.7, op: 0.95 * imp(s, x, 9), color: 0xffffff });
      W.rotulo('v' + j, j ? 'EL DE DESPUÉS' : 'EL DE ANTES', px, Y0 + 0.74, 0, q(x, 0.2), '#ffcf5a', 0.2); if (s >= tp) X.halo({ x: px, y: Y0, z: -0.5, esc: 3, op: 0.45, color: OROH }); });
    W.rotulo('gor', 'GORDO', emp, Y0 + 0.74, 0, q(0.3, 0.25), '#e2e8f0', 0.2);
    if (s > tp - 0.13) X.cae('dosmil', '2.000 €', s, tp, { px: 540, py: 1130, d: 2.3, alto: 250, max: 930, rz: -0.02 });
    [-1.02, 1.02].forEach((x, j) => X.lluvia(s, tp, { n: 80, dur: 0.9, de: [x * 0.9, 0.2, 0.6], abre: [0.4, 0.1, 0.1], v: [x * 0.3, 1.3, 2.6], dv: [1.8, 0.8, 1.2], sem: 12 + j }));
  } else if (k === 4) {
    // apagón: la terminación (100 €) y el reintegro (20 €) giran a oscuras; «se suman»: el +; el décimo; chocan y queda el total
    const n = R.length - 1, tm = R[0].ini + 0.05, tf = R[1].ini, tt = R[n].ini + 0.03, sh = sacude(s, [[tm, 0.1], [tf, 0.05], [tt, 0.2]]), luz = s < tt ? 0.22 + 0.25 * q(tm, 0.3) : 0.75;
    X.ambiente(luz, 5.5, 0, 0.4); const g = -0.26 + 0.42 * s / DUR; cam([5.6 * Math.sin(g), 1.75, 5.6 * Math.cos(g)], [0, 1.45, 0], sh);
    const jun = tramo(s, tt - 0.2, tt), vu = s < tm ? (tm - s) * 6.2 : 0, sal = [M[M.length - 2], M[M.length - 1]];
    if (s < tt) [[0, -1], [1, 1]].forEach(([j, l]) => { const ent = sale(tramo(s, 0, 0.5)), p = X.enPantalla(540 + l * lerp(256, 0, jun * jun), 1040 - 900 * (1 - ent) + 8 * Math.sin(s * 3 + j * 2), 4.6), m = mira(p); X.monedon(j, { txt: s < tm - 0.26 ? '?' : j ? '20 €' : D.suma.pago, sub: s < tm - 0.26 ? '' : j ? 'REINTEGRO' : 'ACABA EN ' + D.suma.f, x: p[0], y: p[1], z: p[2], rx: m[0], ry: m[1] + vu * (j ? -1 : 1) + 0.18 * Math.sin(s * 2 + j), esc: 448 * X.porPx(4.6) / 1.24 * (1 + 0.16 * imp(s, tm, 7)) }); X.halo({ x: p[0], y: p[1], z: p[2] - 0.4, esc: 2.6, op: 0.25 + 0.4 * imp(s, tm, 5), color: OROH }); });
    if (s > tm - 0.13 && s < tt - 0.12) X.cae('mas', '+', s, tm, { px: 540, py: 1040, d: 2.6, alto: 240, mat: X.TURQ3 });
    if (s > tf - 0.35) { const u = sale(tramo(s, tf - 0.35, tf - 0.02)); dec[1].pon(enCam(540, lerp(-200, 668, u) + 7 * Math.sin(s * 2.2), 3.4, 690, { gx: 0.05 * Math.sin(s * 2), gy: 0.16 * Math.sin(s * 1.7), gz: -0.03, curva: 0.3 * Math.sin(s * 2.4), num: D.ej.suma, est: s >= tf ? [3, 3, 3, 1, 1] : null, brillo: 0.6 + 0.3 * imp(s, tf, 5) })); X.halo({ x: 0, y: 2.3, z: -0.6, esc: 4, op: 0.5 * imp(s, tf, 3) + 0.12, color: OROH }); }
    if (s > tt - 0.13) { const c = X.enPantalla(540, 1070, 3.2); X.halo({ x: c[0], y: c[1], z: c[2], esc: 4.4, op: 0.95 * imp(s, tt, 3) + 0.25, color: OROH }); X.cae('total', D.suma.total, s, tt, { px: 540, py: 1062, d: 2.2, alto: 330, max: 930, rz: -0.03 });
      [[0, 300, D.suma.pago], [1, 780, '20 €']].forEach(([j, px, tx]) => { if (s < sal[j] - 0.1) return; const u = rebote(tramo(s, sal[j] - 0.1, sal[j] + 0.2)), p = X.enPantalla(px, 1392, 3.4), m = mira(p); X.monedon(j, { txt: tx, sub: j ? 'REINTEGRO' : 'ACABA EN ' + D.suma.f, x: p[0], y: p[1], z: p[2], rx: m[0], ry: m[1] + 4 * (1 - tramo(s, sal[j] - 0.1, sal[j] + 0.25)), esc: 300 * X.porPx(3.4) / 1.24 * u }); });
      X.lluvia(s, tt, { n: 150, dur: 1.2, de: [0, 6, -0.3], abre: [1.9, 0.7, 0.7], v: [0, -2.4, 0], dv: [0.4, 0.8, 0.4], sem: 17 }); }
  } else if (k === 5) {
    // un chorro de monedas se va al cubo; 175 M€; la tapa se cierra
    const tn = R[0].ini + 0.05, tc = M[2] + 0.5, sh = sacude(s, [[tn, 0.15], [tc, 0.13]]), u = s / DUR; cam([-1.3 + 1.9 * u, 3.7 - 0.5 * u, 3.7 + 0.5 * u], [0, 1.18 - 0.2 * u, 0], sh);
    X.basura({ x: 0, z: 0, rot: 0.05, abre: s < tc ? 1 - Math.pow(tramo(s, tc - 0.17, tc), 2.2) : 0.07 * Math.sin(PI * tramo(s, tc, tc + 0.14)), lleno: true }); X.onda(0, s, tc, 0, 1.12, 0, 2);
    const NC = 170; for (let i = 0; i < NC; i++) { const f = (s * 1.55 + i / NC + 5) % 1, vuelta = Math.floor(s * 1.55 + i / NC + 5), nace = (vuelta - i / NC - 5) / 1.55; if (nace > tc - 0.55 || nace < -1.2) continue; const y = 5.6 - 4.9 * (0.35 * f + 0.65 * f * f), r = 0.34 * Math.sqrt(azarDe(i, 31)) * (1.5 - 0.65 * f), a = 6.28 * azarDe(i, 32); if (y < 0.72) continue; X.moneda(r * Math.cos(a), y, r * Math.sin(a), f * 12 * azarDe(i, 33) + i, i, f * 9 + i, 0.9); }
    for (let i = 0; i < 46; i++) { const a = 6.28 * azarDe(i, 34), r = 0.4 * Math.sqrt(azarDe(i, 35)); if (s < tc) X.moneda(r * Math.cos(a), 0.86 + 0.1 * azarDe(i, 36), r * Math.sin(a), 0.5 * azarDe(i, 37) - 0.25, 6 * azarDe(i, 38), 0.5 * azarDe(i, 39) - 0.25, 1); }
    X.halo({ x: 0, y: 1.2, z: 0, esc: 3, op: 0.35 + 0.3 * Math.sin(s * 11), color: OROH });
    if (s > tn - 0.13) X.cae('mill', '175 M€', s, tn, { px: 540, py: 1130, d: 2.2, alto: 285, max: 930, rz: -0.035, mat: X.ROJO3 });
  } else {
    // tú (turquesa) compruebas el décimo; se lo mandas a los cuatro que juegan contigo; tarjeta final
    const tm = M[0], tf = M[1] - 0.12, sh = sacude(s, [[0.1, 0.05]]), u = suave(tramo(s, 0, tf)), g = -0.3 + 0.5 * u;
    cam([6.5 * Math.sin(g), 2.75 - 0.2 * u, 6.5 * Math.cos(g) - 0.2], [0, 1.02, -0.2], sh); X.ambiente(0.62, 2.2, 0, 0.3);
    if (s < tf + 0.3) {
      const AM = [[-1.02, -0.35], [1.02, -0.35], [-0.62, -1.7], [0.62, -1.7]], HZ = 0.35, m = manos(0, HZ, 0, 1, 1.06), le = AM.map((_, i) => tm + 0.22 + 0.11 * i), op = 1 + 0.14 * imp(s, 0.12, 6) * Math.sin(s * 30);
      W.heroe({ x: 0, z: HZ, gira: 0, luz: 1 }); brazos(W.H, 1, 1);
      dec[0].pon({ x: m[0], y: m[1] + 0.02, z: m[2] + 0.04, rx: -0.34, ry: 0.06 * Math.sin(s * 3), rz: 0, esc: 0.72 * op, curva: 0.25, num: D.ej.reintegro, est: [3, 3, 3, 3, 1] }); X.halo({ x: 0, y: 1.5, z: 0.2, esc: 2.6, op: 0.1 + 0.5 * imp(s, 0.1, 4), color: TURQH });
      W.multitud(t, { directo: (i) => i < 4 ? { x: AM[i][0], z: AM[i][1], rot: Math.atan2(-AM[i][0] * 0.35, 2.4), color: TURQH, cq: q(le[i] + 0.34, 0.2), brillo: 0.12 } : { x: -60, z: -60, esc: 0 } });
      AM.forEach((p, i) => { const a = W.gente[i], gi = Math.atan2(-p[0] * 0.35, 2.4), co = q(le[i], 0.35); brazos(a, co, 1); if (s < le[i]) return; const v = tramo(s, le[i], le[i] + 0.38), c = suave(v), f = manos(p[0], p[1], gi, 1, a.esc); 
        const pz = mezcla([m[0], m[1] + 0.05, m[2]], [f[0], f[1] + 0.02, f[2] + 0.03], c); pz[1] += 0.75 * Math.sin(PI * v); dec[1 + i].pon({ x: pz[0], y: pz[1], z: pz[2], rx: lerp(-0.34, -0.36, c), ry: gi * c + 2 * PI * c, rz: 0.3 * Math.sin(PI * v), esc: lerp(0.5, 0.6, c), curva: 0.8 * Math.sin(PI * v), num: D.ej.reintegro, est: [3, 3, 3, 3, 1] }); X.halo({ x: pz[0], y: pz[1], z: pz[2] - 0.15, esc: 1.5, op: 0.12 + 0.5 * imp(s, le[i] + 0.38, 5), color: TURQH }); });
    }
  }
  X.cierra();
};

// ——— efectos de sonido propios (los pone el motor rápido, scratchpad/nodec/motor.cjs; el de siempre los ignora) ———
const golpes = (L) => {
  const a = L.escenas.map(e => ({ i: e.ini, M: e.seg.flatMap(g => g.marcas), R: e.seg.flatMap(g => g.res) })), f = (n) => require('path').join(__dirname, '..', 'cache-voz', `sfx-dec-${n}.wav`), g = [], pon = (k, t, n, vol, fin) => g.push({ t: a[k].i + t, archivo: f(n), vol, ...(fin != null ? { fin: a[k].i + fin } : {}) });
  pon(0, 0.19, 'tapa', 0.62); pon(0, 0.3, 'aire', 0.3); pon(0, 0.6, 'golpe', 0.55); pon(0, 0.61, 'brillo', 0.34); pon(0, a[0].R[1].ini - 0.02, 'golpe', 0.4); pon(0, a[0].R[1].ini, 'monedas', 0.34);
  const par = [...new Set(PARADAS.map(i => a[1].M[i] + 0.12))].sort((x, y) => x - y), pag = PAGOS.map(x => a[1].M[x[0]] + 0.1);
  pon(1, 0, 'rodillo', 0.3, par[par.length - 1]); par.forEach(t => pon(1, t, 'parada', 0.42)); pag.forEach(t => { pon(1, t, 'golpe', 0.5); pon(1, t, 'monedas-muchas', 0.34); });
  const r2 = a[2].R, m2 = a[2].M, caen = [r2[1].ini, m2[2], m2[3], r2[2].ini, r2[2].ini + 0.2]; [0, 1, 2].forEach(i => pon(2, r2[0].ini + 0.05 + 0.2 * i, 'moneda', 0.2)); caen.forEach((t, i) => pon(2, t + 0.12, 'bola', i ? 0.4 : 0.5)); pon(2, r2[3].ini, 'golpe', 0.5); pon(2, r2[3].ini, 'monedas-muchas', 0.32);
  const r3 = a[3].R; pon(3, r3[0].ini + 0.1, 'clac', 0.5); pon(3, r3[1].ini + 0.1, 'clac', 0.5); pon(3, r3[2].ini, 'golpe', 0.55); pon(3, r3[2].ini, 'monedas-muchas', 0.36);
  const r4 = a[4].R, n = r4.length - 1; pon(4, 0, 'apagon', 0.45); pon(4, r4[0].ini + 0.03, 'golpe', 0.5); pon(4, r4[1].ini, 'brillo', 0.3); pon(4, r4[n].ini - 0.56, 'sube', 0.26); pon(4, r4[n].ini + 0.02, 'golpe', 0.65); pon(4, r4[n].ini + 0.02, 'monedas-muchas', 0.36); a[4].M.slice(-2).forEach(t => pon(4, t, 'moneda', 0.3));
  pon(5, 0, 'monedas-muchas', 0.3); pon(5, 1.5, 'monedas-muchas', 0.22, a[5].M[2] + 0.5); pon(5, a[5].R[0].ini + 0.04, 'golpe', 0.6); pon(5, a[5].M[2] + 0.47, 'tapa', 0.5);
  pon(6, 0.08, 'brillo', 0.26); [0, 1, 2, 3].forEach(i => pon(6, a[6].M[0] + 0.24 + 0.11 * i, 'aire', 0.18)); pon(6, a[6].M[1] - 0.12, 'aire', 0.34); pon(6, a[6].R[1].ini, 'golpe', 0.42);
  return g;
};

// ——— texto de la publicación (≤ 1.900 caracteres) ———
const o2 = (xs) => lista(xs);
const REPES = GRUPOS2.filter(g => g.veces > 1).map(g => ` (en ${g.f}, ${g.pago} €: ha salido dos veces)`).join('');
const TEXTO = `No tires tu décimo de Navidad: si acaba en ${FIN1}, te devuelven los 20 €. Y si acaba en ${o2(GRUPOS2.map(g => g.f))}, son 100 €. 🎄

Los números de hoy, 22 de diciembre:
• Gordo: ${N.gordo}
• Segundo: ${N.segundo}
• Tercero: ${N.tercero}
• Cuartos: ${N.cuartos.join(' y ')}

Míralo en este orden (por décimo de 20 €):
1) Acaba en ${FIN1}, como el Gordo: reintegro, 20 €.
2) Acaba en ${o2(GRUPOS2.map(g => g.f))}: 100 €${REPES}.
3) Empieza por ${o2(CENT.map(c => c.c))}: 100 €.
4) Es el de antes o el de después: del Gordo (${VEC[0].join(' y ')}), 2.000 €; del segundo (${VEC[1].join(' y ')}), 1.250 €; del tercero (${VEC[2].join(' y ')}), 960 €.
5) ¿Nada? Faltan los ocho quintos (6.000 €) y la pedrea (1.794 números con 100 €): están en la lista oficial.

Los premios se suman: ${porIgual.map(g => `acabar en ${o2(g.fs)} son ${g.total} €`).join(' y ')}.

Los de menos de 2.000 € se cobran en cualquier administración de lotería y no pagan impuestos. Hay hasta el 22 de marzo de 2027. Entre 2022 y 2024 caducaron 175 millones de euros en premios de todos los sorteos.

Mándaselo a quien lleva décimo contigo, antes de que lo tire 👇

Contenido educativo, no es asesoramiento financiero. Confirma siempre tu número en la lista oficial.

Fuentes: números del sorteo según RTVE y El Español (22/12/2026); programa de premios del Sorteo de Navidad (BOE-A-2010-19540, mismos importes por terminación, centena y aproximación); premios caducados, dato de Loterías en El Español (12/03/2026).

#loteriadenavidad #loteria #gordodenavidad #finanzaspersonales`;

const pildoras = {
  'es-no-tires-decimo': pildora3d({
    slug: 'es-no-tires-decimo', cuenta: 'es', voz: VOZ_ELEVEN,
    T: { es: { titulo: `No tires tu décimo: si acaba en ${FIN1}, te devuelven los 20 euros`, guion: GUION } },
    fijo: () => `<div class="hud i fmt${RELLENO ? '' : ' prueba'}">${RELLENO ? 'SORTEO DEL 22-DIC' : 'PRUEBA: NÚMEROS INVENTADOS'}</div><div class="hud d"><i></i><span id="reloj">00:00</span></div>`,
    cssExtra: CSS, scriptExtra: SCRIPT, datos: () => DATOS,
    escenas: ESCENAS, tres: TRES, golpes,
    cola: 2.1, corte2d: 'seco',
    texto: { es: TEXTO }
  })
};

// Titular de la portada con la terminación de hoy (en portadas.json va uno fijo, sin número).
const PORTADA = { titulo: `¿Acaba en ${FIN1}? No tires tu décimo`, destacado: FIN1 };

module.exports = { pildoras, SORTEO, N, DEPENDEN, RELLENO, DATOS, FIN1, FIN2, GRUPOS2, CENT, VEC, PORTADA };
