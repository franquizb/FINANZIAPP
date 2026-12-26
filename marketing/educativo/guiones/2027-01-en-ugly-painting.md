# He paid $4 for the frame. Then he threw the frame away.

Cuenta: **@finanziapp (EE. UU., inglés de EE. UU., dólares)**. HISTORIA REAL. Ni la casa de subastas, ni el comprador de 2000, ni el pueblo salen en la voz, en la pantalla ni en el texto.
Slug: **`en-ugly-painting`** · `pildora3d` · HUD «TRUE STORY» · archivo **`reels-voz/extenso-painting-en.js`** · mundo **`reels-voz/_marco3d.js`**. Previsto: **lunes 11-ene-2027, 11:00 NY**. No programado por el productor.
Voz: ElevenLabs «Jon» (`VOZ_ELEVEN`). Las ocho tomas ya estaban grabadas (encargo 36); aquí no se ha grabado nada.

## Por qué este ángulo

- «Se lo mandaría a mi mujer, porque no puede pasar por delante de un mercadillo sin parar el coche.»
- El hallazgo lo ha contado todo el mundo. El remate no: **el marco, lo único que quería, acabó en la basura.**
- **El protagonista:** EL MARCO. Dorado, barroco, desconchado, con dos volutas por bigote. Un divo.
- **La frase que crece y se da la vuelta:** «IT'S ABOUT ME.» en el mercadillo (y esta vez es verdad) → «IT'S ABOUT ME…» durante el masaje → «IT'S ABOUT ME!» en las dos subastas, hasta que un guante blanco lo aparta → «…it's about me?», con una monda de plátano por peluca y la tapa del cubo bajando.
- **Su pareja cómica: LA VACA** del cuadro. No habla. Se tapa la cara con la pezuña cuando él abre la boca, se quita el sombrero ante el papel y, al final, es la única que mira la puntita que asoma.
- **El hilo del sonido:** un minueto propio para clave, el himno del divo. En el mercadillo va a tiempo y lo corta el ¡crac!; en las subastas, de gala; bajo la tapa, en menor y en una caja de música que se queda sin cuerda; en el coche, al galope. Los dos últimos compases resuelven en el fotograma 0. «IT'S ABOUT ME.» son cuatro notas de arpa.

## Fuentes (leídas el 25-dic-2026 por el equipo; copias en `fuentes/enero2/36-cuadro-*`)

- **La noticia original** (The Philadelphia Inquirer, 3-4-1991, reeditada el 31-8-2009): «buys a ragged old painting because he likes its wooden frame. Price, $4.» · «hidden between the painting and its wood backing, he finds a folded document» · «an old painting of a country scene, which he later discarded along with the frame» · «He didn't realize its value until a friend who collects Civil War artifacts urged him to have it appraised.» · «ran off about 200 copies that night» · «sold at auction two months later for $2.42 million». https://www.inquirer.com/philly/news/local/20090831_A_million-dollar_flea_market_find.html
- **El marco no tenía arreglo** (The New York Times, 1991, citado por Snopes): «he removed the painting — a dismal country scene — and concluded the frame could not be salvaged». https://www.snopes.com/luck/declare.asp
- **La tinta fresca** (NYT, 1991, citado por Kottke): «The ink was still wet on this copy when it was folded» · «shows up in the bottom margin in reverse». https://kottke.org/23/05/immaculate-declaration-independence-flea-market-painting
- **1989 y la segunda venta** (CBS News/AP, 30-6-2000): «An amateur collector found the document in 1989 hidden behind a torn painting» · «paid $8.14 million for a 1776 copy» · «planned to send the document on a national tour» · «produced […] the night of July 4, 1776». https://www.cbsnews.com/news/lear-buys-declaration-of-independence
- **Cuántas quedan** (Archivos Nacionales de EE. UU., blog Pieces of History, 3-7-2018, revisado en 2023): «only 26 known copies survive». https://prologue.blogs.archives.gov/2018/07/03/dunlaps-declaration-of-independence/
- **Norma** (IRS, Topic 409): «Net capital gains from selling collectibles (such as coins or art) are taxed at a maximum 28% rate.» · «Net short-term capital gains are subject to taxation as ordinary income.» https://www.irs.gov/taxtopics/tc409

## Gancho visual, de 0 a 3 s

| Tiempo | Qué se ve | Sonido |
|---|---|---|
| 0,00 | Mesa de mercadillo. El marco guiña un ojo; una mano le está pegando la etiqueta, **$4**. Por detrás asoma la puntita de un papel | ¡plas! (antes de que empiece la voz) |
| 0,34 | El lienzo se hincha y revienta por una esquina: chorro de luz y, maciza, **$2,420,000** | retumba solo por debajo y por encima de la voz |
| 1,06 | La vaca se vuelve a mirar qué tiene detrás. Se le descruzan los ojos | un mugidito |
| 1,94 | Él cree que los focos son suyos y se atusa la voluta: **IT'S ABOUT ME.** | arpa, en el hueco de la voz |
| 2,56 | La vaca se tapa la cara con la pezuña | plof, en el otro hueco |

## Guion (102 palabras; las tomas del encargo, tal cual)

```js
[0, 'This *ugly painting* cost §*{{$4|four bucks}}*. §Behind it? §*{{$2 million|Two million dollars}}*.'],                                        // GANCHO
[1, 'The buyer §doesn’t even *like* it. §He just wants §the *frame*.'],                                                                           // LO QUIERE A ÉL
[2, 'He takes it apart, §and out comes §a *folded piece of paper*. §The *Declaration of Independence*.'],                                         // EL PAPEL
[3, 'One of §the *first copies ever printed*. §{{July 4|July fourth}}, §*{{1776|seventeen seventy-six}}*.'],                                      // 1776
[4, 'It sells for §*{{$2.4 million|two point four million}}*. §*Nine years* later, §for *{{$8 million|eight}}*.'],                               // LAS SUBASTAS
[5, 'And the *frame* §he wanted so bad? §He *threw it out*.'],                                                                                    // LA BASURA
[6, 'So *look before you toss*. §And if you sell, §the *IRS* can take §*up to {{28%|twenty-eight percent}}* of the profit.'],                     // HACIENDA
[7, 'Send this §to whoever §can’t drive past §a *flea market*.']                                                                                  // ENVÍO
```

## Escenas

| Escena | Qué se ve | Rótulos |
|---|---|---|
| 0 · Gancho | Ver tabla | $4 · $2,420,000 · IT'S ABOUT ME. |
| 1 · Lo quiere a él | El comprador mira a la vaca con cara de asco, mide el marco con un metro y se le ponen ojos de corazón | $4 |
| 2 · El papel | Destornillador; él gime de gusto. ¡Crac!: cede el listón de abajo y de entre el lienzo y la tabla resbala, a tironcitos, un papel doblado. La vaca se quita el sombrero. El papel cae en el banco y se abre solo | IT'S ABOUT ME… · IN CONGRESS, JULY 4, 1776. A DECLARATION |
| 3 · 1776 | (1,05 s sin voz: todos lo miran, y él, celoso, entorna los ojos) La cámara entra en el papel: un impresor con las manos negras de tinta y unos doscientos pliegos tendidos como la colada. Una mano con prisa dobla uno con la tinta fresca | JULY 4, 1776 |
| 4 · Las subastas | El pliego en su caballete; el marco se cuela delante y posa. Mazo. Vuelan los calendarios. Mazo más grande | 1991 · $2,420,000 · 1992…1999 · 2000 · $8,140,000 · IT'S ABOUT ME! |
| 5 · La basura | (0,65 s sin voz: el guante lo aparta) En casa, el comprador lo abraza; se le cae el listón; se le acaban los corazones. Por los aires, tan contento, al cubo | — |
| 6 · La tapa y Hacienda | (1,85 s sin voz: EL plano) Le cae una monda de plátano; la tapa baja, le toca la cresta y lo empuja, y él sigue sonriendo. Clonc. En «look before you toss» asoman dos ojos por la rendija. Le cae encima una tarta de dinero y un guante de traje corta una porción: exactamente el 28 % de la tarta | …it's about me? · UP TO 28% · Top federal rate on collectibles held over a year (2,3 s) |
| 7 · Envío y bucle | Un descapotable pasa de largo, ve el cartel, frena y da marcha atrás; al copiloto se le cae el helado. En la mesa, el marco rescatado y brillante; asoma la puntita de un papel, la vaca la mira y una mano le pega el precio: el fotograma 0 | FLEA MARKET → · $4 |

## Cambios sobre el encargo

- Al final vuelve la vaca, y no «otro cuadro espantoso»: es la que ve asomar el papel, y así el bucle no da un salto.
- Los corazones del comprador se apagan en casa, cuando el listón se cae solo: así se entiende por qué lo tira («could not be salvaged») sin decirlo.
- «Look before you toss» se oye con el marco mirando por la rendija del cubo.

## Precisiones

- Nunca «the original» ni «signed». El texto aclara que el pergamino firmado está en los Archivos Nacionales.
- Quedan 26 copias conocidas (Archivos Nacionales). La CBS decía 25 en 2000.
- La gira era un plan del comprador de 2000 («planned»): el texto lo dice así.
- $2,420,000 y $8,140,000 son precios de remate. El segundo incluye la comisión; el texto avisa de que nadie se lleva el total.
- 28 % es el tipo federal máximo si lo has tenido más de un año. Lo dice la nota en pantalla y lo explica el texto.
- El texto dice que la mayoría de los marcos viejos solo esconden polvo: no se prometen tesoros.
- El pliego es un dibujo propio: el encabezado es el de 1776 y el resto son rayas. La primera línea se transparenta del revés abajo, como en el ejemplar de verdad.
- Los fogonazos de la sala son tres en 2,4 s: nunca más de dos por segundo.

## Cuentas comprobadas con `cuadra()`

2.420.000 → «two million» y «two point four million» · 2000 − 1991 = 9 · 8.140.000 → «eight» · 11-ene-2027 es lunes · texto ≤ 1.900 caracteres.

## Portada

`portadas.json` → `en-ugly-painting`: «This ugly $4 painting hid $2.4 million», destacado «$2.4 million» en ámbar, etiqueta «True story». El divo, atusándose, con su cartel; la vaca, con los ojos como platos, y la luz que sale de detrás.
