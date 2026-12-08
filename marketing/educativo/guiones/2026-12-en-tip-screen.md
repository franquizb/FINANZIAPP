# This $6 coffee just became $7.80.

Cuenta: **@finanziapp (EE. UU., inglés de EE. UU., dólares)**. Formato extenso corto, **polémico pero honesto**: la pantalla de propinas que pide 20/25/30 % en un mostrador («tipflation»). La polémica está en el tema; no se ataca a trabajadores ni a negocios concretos; sin política (nada de salarios mínimos ni partidos). El vídeo **no dice cuánto dejar**: da la herramienta (decide tu regla antes de llegar a la pantalla y pulsa «custom» si hace falta).
Slug: **`en-tip-screen`** (comprobado el 8-dic-2026: no existía en publicados.json, cuaderno.json, portadas.json ni reels-voz/) · `pildora3d` · HUD «MONEY, EXPLAINED».
Archivo del Reel: **`reels-voz/extenso-propinas-en.js`**. Publicación prevista: **sábado 12-dic-2026, 11:00 NY (16:00 UTC)**.
Medido (8-dic-2026): **43,6 s**, −14,4 LUFS, 3,03 palabras/s, mov3 6,01, quieto3 0,00, mov total 11,06, 4,8 cortes/10 s. Voz: 7 tomas; la 6 se repitió una vez («room» por «rule»).

## Fuentes (consultadas el 8-dic-2026)

- **Pew Research Center, «Tipping Culture in America: Public Sees a Changed Landscape»**, 9-nov-2023. American Trends Panel, **11.945 adultos**, 7–27 ago 2023. Es la **última** encuesta de Pew sobre propinas (no hay de 2025–2026; búsqueda del 8-dic-2026).
  https://www.pewresearch.org/2023/11/09/tipping-culture-in-america-public-sees-a-changed-landscape/
  - «Around seven-in-ten U.S. adults (**72%**) say tipping is expected in more places today than it was five years ago.»
  - «Only **a quarter** of Americans who buy coffee or other beverages at a coffee shop say they **always or often** tip in this situation.» (capítulo https://www.pewresearch.org/2023/11/09/services-americans-do-and-dont-tip-for-and-how-much/)
  - «More Americans oppose (**40%**) than favor (**24%**) businesses suggesting tip amounts… on the bill or on a checkout screen.» 32 % ni a favor ni en contra. (https://www.pewresearch.org/2023/11/09/how-americans-see-recent-developments-in-tipping/)
  - «About **a quarter** of Americans say social pressure to leave a tip is a major factor…» (capítulo «Factors affecting…»; no se usa en el vídeo).
  - Solo 34 % / 33 % dicen que es muy fácil saber si / cuánto dejar (no se usa).
- **Datos de un procesador de pagos** (plataforma TPV de restaurantes; se cita como «payment processor data», sin marca): «Average Restaurant Tip Percentages & Tipping Trends in the U.S. (2026)», **15-sep-2026**: «**15.8%** at quick-service restaurants (QSRs) as of **Q2 2026**»; «Quick-service tips have been flat at 15.8% for **seven consecutive quarters**»; servicio en mesa 19,1 %. Método: solo restaurantes de su plataforma con propina activada y pedidos «**where a tip was added** to the order via a card or digital payment»; **sin efectivo**. https://pos.toasttab.com/blog/data/restaurant-tipping-trends (y nota de prensa del 11-mar-2026, Q4 2025: 15,8 %).
  - Precisión: es la media **entre los pedidos con propina**, no de todos los clientes; «quick-service» = servicio en mostrador (no solo cafeterías). En pantalla: «quick-service orders with a card tip added (cash not counted)».
- **Haggag, K. y Paci, G. (2014), «Default Tips», American Economic Journal: Applied Economics 6(3): 1–19**, doi 10.1257/app.6.3.1 (PDF leído). Más de 13 millones de carreras de taxi en Nueva York; un terminal pasaba de botones $2/$3/$4 (tarifa < $15) a 20/25/30 % (≥ $15):
  - «this local treatment effect is an increase in tip amounts of approximately $0.27–$0.30, which is **more than a 10 percent increase** in the average tip at that margin».
  - «rides with the higher tip suggestions are over 50 percent more likely to receive a **zero-valued tip**… (1.7 and 2.8 percentage point increases)» (sin propina con tarjeta).
  - Los dos fabricantes calculaban el % sobre bases distintas (tarifa + recargo frente al importe entero con impuestos y peajes).
- **Página de ayuda de un procesador de pagos de EE. UU., «Set up and customize tipping»** (sin marca en vídeo ni texto): «Set tip calculation — Select if you want your tips to be added **After taxes or Before taxes**»; «Allow custom amounts — Turn on/off». https://squareup.com/help/us/en/article/8631-set-up-and-customize-tipping
  - Por eso decimos «**some** screens even take the percent of your total with tax» (lo elige el negocio) y «tap custom **if you need to**» / «look for "custom"» (el botón puede no estar).

## Gancho visual, de 0 a 3 s

**Idea sin sonido:** una pantalla de pago sobre un mostrador gira hacia ti; los botones «20% · 25% · 30%» crecen; el de 30 % se enciende en ámbar y el total salta de **$6.00 a $7.80**; delante, el vaso de café con la funda «$6». Rótulo «**$6 COFFEE → $7.80**» a 0,45 s.

| Tiempo | Qué se ve | Cámara | Rótulo / sonido |
|---|---|---|---|
| 0,0 s | La pantalla ya girando hacia ti (botones visibles de lado), vaso «$6» delante; chips «COFFEE $6.00» y «AT THE SCREEN $6.00». | Acercamiento a la pantalla. | 1.ª frase |
| 0,3 s | Se enciende «30%»; el total y el chip corren a $7.80. | — | — |
| 0,45–0,62 s | Rótulo «$6 COFFEE → $7.80»; destello ámbar en la pantalla; el vaso da un saltito. | Sacudida corta. | — |
| ~1,35 s | **Corte**: plano alto por encima del hombro sobre pantalla y vaso. | Grúa lateral. | {caja} en «$7.80» |
| ~2,9 s | **Corte**: barrido bajo desde el vaso hacia la pantalla. | Travelling. | — |

## Guion final

```js
[0, 'This *$6* coffee just became §{caja}*$7.80*. §The screen asked for *30 percent*.'],                                    // GANCHO
[1, '*72%* of Americans say tipping is expected in more places now. §But only *1 in 4* coffee buyers usually tip.'],        // RESPUESTA
[2, 'So who decides, §you or the screen? §At 20%, a workday coffee adds up to §{ding}*$300* a year.'],                     // PREGUNTA + CUENTA
[3, 'Counter tips that do get left average §*15.8%* in one processor\'s card data, §below the *lowest* button.'],           // DATO
[4, 'And the buttons work on you. §In *13 million* taxi rides, §higher presets raised tips *over 10%*. §Some screens even take the percent of your total *with tax*.'], // LO QUE CASI NADIE SABE (último tercio)
[5, 'So pick your rule *before* the screen, §one for a table, §one for the counter, §and tap *custom* if you need to.'],    // ACCIÓN
[6, 'Your coffee, your call. §{pop}Where do you draw the line?'],                                                           // CIERRE REPETIBLE
```

127 palabras. Precisiones para no exagerar: «expected in more places now» = «than five years ago» (nota en pantalla); «1 in 4 coffee buyers usually tip» = «always or often», entre quienes compran en cafeterías; «counter tips that do get left» = media entre pedidos con propina con tarjeta en restaurantes de mostrador (nota); «over 10%» es el efecto en las tarifas cerca de $15 (nota); «some screens» y «if you need to» porque lo configura el negocio. Postura: no se dice cuánto dejar; la tarjeta «MY RULE» va con huecos.

Voz: VOZ_NARRADOR, tempo 1,17, pausaMax 0,26 (como en-gift-card-rules).

## Escenas

| Escena | Qué se ve | Rótulos |
|---|---|---|
| 0 · Gancho | Ver tabla de arriba. | «$6 COFFEE → $7.80» |
| 1 · Respuesta | Pared de 100 pantallitas «%»; 72 se encienden en ámbar. En «But only»: cuatro vasos en el mostrador; una moneda turquesa cae en uno («TIP»). | «72%: TIPS EXPECTED IN MORE PLACES» · «COFFEE: 1 IN 4 TIP»; nota Pew |
| 2 · Pregunta + cuenta | Maniquí turquesa frente a una pantalla de propinas gigante (30 % encendido, $7.80). En «At 20%»: 250 vasos se encienden en ámbar uno a uno; contador hasta $300. | «YOU OR THE SCREEN?» · chips «EXAMPLE · 20% OF $6 $1.20/day» y «× 250 WORKDAYS» · «$300 A YEAR» |
| 3 · Dato | Cuatro barras: 15,8 % (turquesa, «AVG 15.8%») junto a 20/25/30 % (ámbar); una línea ámbar marca el 20 %. | «AVG COUNTER TIP 15.8%» · «BELOW THE LOWEST BUTTON»; nota del procesador |
| 4 · Lo que casi nadie sabe | Taxis amarillos desde arriba («13 MILLION»). Corte: pantalla «TAXI FARE» que pasa de $2/$3/$4 a 20/25/30 %; dos pilas, la segunda +10 %. Corte: recibo de ejemplo con 8 % de impuesto: 20 % de $6.48 = $1.30 frente a 20 % de $6 = $1.20. | «BIGGER BUTTONS: TIPS +10%» · «% OF THE TOTAL WITH TAX»; notas Haggag & Paci y «EXAMPLE · 8% sales tax» |
| 5 · Acción | Maniquí en el mostrador; tarjeta «MY RULE · DECIDED BEFORE — TABLE ___ · COUNTER ___»; se enciende «Custom». | «TAP CUSTOM» |
| 6 · Cierre | La pantalla vuelve hacia ti; en {pop} una línea turquesa cruza los botones. Corte seco. | «WHERE DO YOU DRAW THE LINE?» |

## Cuentas comprobadas con `cuadra()` (en el archivo del Reel)

- $6 × 1,30 = **$7.80**; × 1,20 = $7.20; × 1,25 = $7.50. Botones: 20 % = $1.20, 25 % = $1.50, 30 % = $1.80.
- Ejemplo rotulado: $1.20 × 250 días laborables (≈ 50 semanas × 5) = **$300**.
- Pew: 72 de 100 pantallas encendidas; «a quarter» = 1 de 4.
- 15,8 % < 20 % (4,2 puntos por debajo del botón más bajo).
- Ejemplo con impuesto (rotulado EXAMPLE, 8 %): $6 → $6.48; 20 % = $1.296 ≈ **$1.30** frente a $1.20 (10 ¢ más).
- Taxis en pantalla: tres botones antes ($2/$3/$4) y después (20/25/30 %), como en el artículo.

## Texto de la publicación

Ver `TEXTO` en el archivo del Reel (≈1.500 caracteres, 5 hashtags, «Educational only, not financial advice», fuentes al final, sin «Comment WORD» ni «Follow»). Primera línea = gancho; termina con «Where do you draw the line?» como pregunta abierta.

## Portada

`portadas.json` → `en-tip-screen`: «A $6 coffee, $7.80 at the screen», destacado «$7.80», ámbar, serie money-explained, etiqueta «Tipflation», fotograma 1.100 ms (pantalla con 30 % encendido y $7.80).

## Lo que no se pudo comprobar

- No hay encuesta de Pew de 2025–2026 sobre propinas: se usa la de agosto de 2023 (dicho en pantalla y en el texto).
- La cifra de 15,8 % es de **una** plataforma de pagos, solo pedidos con propina con tarjeta y en restaurantes de servicio rápido; no hay dato público fiable de «cafeterías» en concreto ni de la propina media incluyendo a quien no deja nada.
- Cuántas pantallas calculan el % sobre el total con impuestos: solo consta que algunos terminales lo permiten (lo elige el negocio); no hay dato de cuántas lo hacen, por eso «some screens».
- El estudio de los botones es de taxis de Nueva York (rides de 2009), no de cafeterías.
