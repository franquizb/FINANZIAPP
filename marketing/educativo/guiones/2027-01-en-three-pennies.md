# Three pennies sold for $800,000. So… your jar?

Cuenta: **@finanziapp (EE. UU., inglés de EE. UU., dólares)**. HISTORIA REAL + LEY NUEVA. Ni la casa de subastas, ni la empresa de máquinas de contar monedas, ni nombres de políticos salen en la voz, en la pantalla ni en el texto.
Slug: **`en-three-pennies`** · `pildora3d` · HUD «TRUE STORY» · archivo **`reels-voz/extenso-jar-en.js`** · mundo **`reels-voz/_bote3d.js`**. Previsto: **martes 12-ene-2027, 11:00 NY**. No programado por el productor.
Voz: ElevenLabs «Jon» (`VOZ_ELEVEN`). Las seis tomas ya estaban grabadas (encargo 37); aquí no se ha grabado nada.

> **5 de enero: mirar si el Tesoro o la Reserva Federal han publicado guía.** Todo el texto de la tabla sale de la constante `TABLA`, al principio de `reels-voz/extenso-jar-en.js`: se cambia ahí y en ningún otro sitio. `cuadra()` comprueba al montar que la tabla da lo mismo que la regla de la ley. Después, montar otra vez; no hace falta tocar la voz.

## Por qué este ángulo

- «Se lo mandaría a mi padre, porque tiene un bote de centavos encima de la nevera desde 1998 y cree que algún día valdrá algo.»
- **Los protagonistas: LOS TRES ÚLTIMOS CENTAVOS,** tres duques que se despiden. El de Filadelfia (chistera y monóculo), el de Denver (vaquero, con bigote) y la de oro macizo (corona y pestañas). Bajan del cielo en cojines de terciopelo; al final, suben.
- **El que quiere ser como ellos: EL BOTE,** un tarro de pepinillos con VACATION FUND en cinta de carrocero y 4.137 centavos dentro.
- **La frase que crece y se da la vuelta: «I'M RICH.»** Con gafas de sol → «I'M RICH!», en el balneario del tasador → «I'M… RICH?», después del primer NOPE → y al final, abrazado a dos centavos viejos: «I'M RICH.» Esta vez es verdad.
- **Gracia y un punto de pena:** la prensa vieja se queda sin corriente con una sonrisa y los tres se quitan el sombrero. En la despedida se cruzan en el aire con dos jubilados que bajan en una esponja de fregar, y vuelven a descubrirse.
- **El hilo del sonido:** «Auld Lang Syne» (melodía tradicional, de dominio público, sintetizada aquí). En una caja de música mientras posan; se queda sin cuerda cuando tiran del enchufe; vuelve entera en la despedida, y el padre silba la frase siguiente.

## Fuentes (leídas el 25-dic-2026 por el equipo; copias en `fuentes/enero2/37-bote-*`)

- **La subasta** (ABC News, 15-12-2025): «the final set, No. 232, sold for $800,000, as it included the very last circulating pennies from Philadelphia and Denver and the final gold omega penny». https://abcnews.com/US/pretty-penny-us-cents-sell-167-million/story?id=128411587
- **Uno, de oro** (NBC, 16-12-2025): «a special 2025 penny struck in 24-karat gold at the Philadelphia Mint». https://www.nbcnewyork.com/news/national-international/last-pennies-ever-minted-sold-16-million-historic-auction/6431771/
- **Con los troqueles** (Boston.com, 17-12-2025): «That bidder also got the three dies that struck those Lincoln cents.» Va en el texto. https://www.boston.com/news/national-news/2025/12/17/last-u-s-cents-sold-at-auction-for-a-sum-of-16-76-million-were-worth-a-pretty-penny/
- **La ley, texto aprobado** (H.R. 10167, «Common Cents Act»). Art. 3(a): «Any person […] selling goods or services in a cash transaction or entering into any other transaction that results in a payment or transfer of cash […] may, if exact change cannot be provided at that time of such transaction, round the covered amount» · «ends with 1 cent, 2 cents, 6 cents, or 7 cents […] may be rounded down» · «ends with 3 cents, 4 cents, 8 cents, or 9 cents […] may be rounded up» · 3(a)(2)(B): un total de 1 o 2 centavos «may be rounded up to $.05» · 3(c): la nómina en metálico, solo hacia arriba · 3(d): no vale para «electronic fund transfer, check, gift card, money order, credit card» · 3(e): «Nothing in this Act may be construed to require any person to round» · 3(f): «the total transaction amount, including taxes» · 2(4): los centavos ya acuñados «shall remain legal tender for all debts». https://www.govinfo.gov/content/pkg/BILLS-119hr10167enr/xhtml/BILLS-119hr10167enr.html
- **Firmada y en vigor** (Mayer Brown, 24-11-2026): firmada el 20 de noviembre de 2026; «immediately establishes a federal framework for cash rounding». https://www.mayerbrown.com/en/insights/publications/2026/11/the-common-cents-act-a-federal-framework-for-the-end-of-the-penny
- **Se acaban** (National Retail Federation): «an acute penny shortage swept through the nation». https://nrf.com/blog/what-the-common-cents-act-means-for-retailers-and-cash-sales

## Gancho visual, de 0 a 3 s

| Tiempo | Qué se ve | Sonido |
|---|---|---|
| 0,00 | En una tele, tres centavos con cara de duques bajan en cojines de terciopelo. BREAKING… Delante, de espaldas, algo de cristal se está incorporando | arpa |
| 0,28 | ¡PAM! Mazo: **$800,000** · **FOR 3 PENNIES** | mazo, **antes** de la primera palabra (la voz entra en 0,42) |
| 1,20 | Contraplano: el bote, encima de la nevera, con telarañas y un ojo ya abierto. Se mira la barriga | clinc |
| 1,50 | Cuenta con los dedos. Se le acaban. Rotulador en el cristal: **×4,137** | dedos, rotulador |
| 2,44 | Le caen del cielo unas gafas de sol: **I'M RICH.** | caja registradora, en el hueco de la voz |

## Guion (105 palabras; las tomas del encargo, tal cual)

```js
[0, 'Somebody paid §*{{$800,000|eight hundred thousand dollars}}* §for *{{3 pennies|three pennies}}*.'],                              // GANCHO
[1, 'They were §the *last ones made* §before the Mint §*pulled the plug*. §One’s *solid gold*. §The ones in *your jar*? §Still *one cent*. §*Each*.'],   // LAS ÚLTIMAS Y EL TASADOR
[2, 'But stores §are *running out*, §so there’s a *new federal law*. §If they §*can’t make change*, §they *can round* §your *cash total*. §Ends in {{1, 2, 6 or 7|one, two, six or seven}}? §*Down*. §{{3, 4, 8 or 9|Three, four, eight or nine}}? §*Up*.'],   // LA LEY (para capturar)
[3, 'Cards §still pay *to the penny*. §So if it ends in *{{2|two}}*, §pay *cash*. §If it ends in *{{3|three}}*, §use a *card*.'],      // EL TRUCO
[4, 'You just saved §*two cents*. §*You’re welcome*.'],                                                                                // LA DESPEDIDA
[5, 'Send this §to whoever §has *the jar*.']                                                                                          // ENVÍO
```

## Escenas

| Escena | Qué se ve | Rótulos |
|---|---|---|
| 0 · Gancho | Ver tabla | BREAKING… · $800,000 · FOR 3 PENNIES · VACATION FUND · ×4,137 · I'M RICH. |
| 1 · Las últimas | (1,25 s sin voz) La última prensa, con dos manómetros por ojos, estampa la última; las tres posan con sus maletas. Alguien tira del enchufe, literal. La máquina se duerme y ellas se descubren. En la oscuridad, la de oro se enciende sola. El bote, de balneario en la mesa del tasador, con una taza que hace de mayordomo; la lupa, y tres sellos en los tres huecos de la voz | LAST SHIFT · DO NOT UNPLUG · I'M RICH! · NOPE ×3 · I'M… RICH? |
| 2 · La ley | Del hueco de los centavos sale una polilla con su maleta. Fanfarria: los tres desenrollan la ley. El bote quiere cobrar sus $41.37; no hay cambio, ¡clac!, $41.35. **La tabla, 6 s entera y quieta:** 1, 2, 6 y 7 bajan por un tobogán; 3, 4, 8 y 9 suben por una escalera | NEW FEDERAL LAW · Common Cents Act · $41.37 → $41.35 · la tabla |
| 3 · El truco | Número de magia. El de la chistera saca un billete del sombrero; el vaquero desenfunda la tarjeta. Los dos tiques bailan | $4.62 → $4.60 · $4.63 |
| 4 · La despedida | (2,05 s sin voz) Los tres suben al cielo con el pañuelo y se cruzan con dos centavos viejos que bajan en una esponja de fregar. La cifra cae maciza, como los $800,000, y suena a dos centavos. El bote los abraza | SO LONG! · YOU SAVED: $0.02 · I'M RICH. |
| 5 · Envío y bucle | El padre, en chándal, se vacía el bolsillo en el bote sin mirar. En la tele se abre el telón y bajan tres centavos en cojines: el fotograma 0 | I'M RICH. · BREAKING… |

## Cambios sobre el encargo

- Los tres centavos llevan el hilo entero (nota del supervisor): posan, se despiden, leen la ley, hacen el truco y se van. El bote es quien los mira.
- El último «I'M RICH.» es nuevo: la frase acaba significando otra cosa.
- La máquina de contar monedas no sale: el bote va directo a la caja con sus $41.37. La limusina tampoco cabía; la taza de mayordomo, sí.
- La voz entra en 0,42 en vez de 0,10: así el mazo suena solo, en silencio.

## Precisiones

- «Can round», no «have to»: la ley no obliga a nadie, y solo vale si no hay cambio exacto. Lo dicen la voz, el titular de la tabla y el texto.
- $41.37 → $41.35 es legal: el art. 3(a) incluye cualquier operación que acabe en un pago en metálico, y un total acabado en 7 puede bajar a 5.
- «The last ones made before the Mint pulled the plug»: no son «the last pennies ever made». La Casa de la Moneda puede seguir haciéndolos para coleccionistas, y el texto lo dice.
- «Still one cent» habla de su valor como dinero. No se dice que en un bote no pueda haber ninguno raro.
- El comprador se llevó también los tres troqueles: está en el texto.
- $4.63 en metálico serían $4.65; el dibujo solo enseña la tarjeta y el texto da las dos cifras.
- Las monedas son dibujos inventados: ni retrato, ni omega, ni diseño oficial. El pergamino y la tabla, tampoco copian ningún documento.

## Cuentas comprobadas con `cuadra()`

4.137 centavos = $41.37 → $41.35 · $4.62 → $4.60 y $4.63 → $4.65 en metálico · cada casilla de la tabla contra la regla de la ley · 12-ene-2027 es martes · texto ≤ 1.900 caracteres.

## Portada

`portadas.json` → `en-three-pennies`: «3 pennies sold for $800,000. Your jar?», destacado «$800,000» en ámbar, etiqueta «True story». El bote, con gafas de sol y ×4,137 en el cristal: I'M RICH.
