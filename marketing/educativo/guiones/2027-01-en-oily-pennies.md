# His last paycheck: 91,500 oily pennies. The wheelbarrow thought it was the last trip.

Cuenta: **@finanziapp (EE. UU., inglés de EE. UU., dólares)**. HISTORIA REAL. Sin nombres (ni él, ni el jefe, ni el taller, ni el pueblo): «an auto shop in Georgia», y solo en el texto.
Slug: **`en-oily-pennies`** · `pildora3d` · HUD «TRUE STORY» · archivo **`reels-voz/extenso-pennies-en.js`** · mundo **`reels-voz/_carretilla3d.js`**. Previsto: **miércoles 6-ene-2027, 11:00 NY**. No programado por el productor.
Voz: ElevenLabs «Jon» (`VOZ_ELEVEN`). Las seis tomas ya estaban grabadas (encargo 30); aquí no se ha grabado nada.

## Por qué este ángulo

- «Se lo mandaría a mi compañero que acaba de avisar de que se va, porque el jefe le está dando largas con el último sueldo.»
- Una venganza absurda y verdadera que se vuelve contra quien la hizo: pedía $915 y la sentencia fue de $39,934.
- **La protagonista:** la carretilla. En la historia real guardó los centavos en una, en su garaje.
- **El chiste que se repite y crece:** cada vez que cree que ha terminado levanta un cartelito, «LAST TRIP.» Tras los centavos; con los nueve compañeros dentro («LAST TRIP…»); con el mazo del juez al lado («…LAST TRIP?»). Y entonces se da la vuelta: hay otras 43 carretillas tocando el claxon, y el cartel cambia a **«YOUR TURN.»** (39.934 ÷ 915 = 43,6: hacen falta 44).

## Fuentes (leídas el 25-dic-2026 por el equipo; copias en `fuentes/enero2/30-centavos-*`)

- **La demanda del Departamento de Trabajo** (juzgado federal, Distrito Norte de Georgia, 3:21-cv-00220, 30-12-2021): el 26-1-2021 llamó a la Wage and Hour Division porque no le habían pagado el último sueldo; el 12-3-2021 le dejaron «approximately 91,500 pennies on [his] driveway» y encima «a copy of [his] paycheck with an expletive written on the outside». https://storage.courtlistener.com/recap/gov.uscourts.gand.298463/gov.uscourts.gand.298463.1.0.pdf
- **La sentencia** (FOX 5 Atlanta, 16-6-2023, que copia el comunicado oficial): «The court ordered the auto shop operator to pay $39,934, representing back wages owed and an equal amount in liquidated damages, to nine workers.» https://www.fox7austin.com/news/georgia-auto-shop-owner-must-pay-39k-after-paying-former-employee-in-oil-covered-pennies
- **Su parte** (McClatchy, 19-6-2023): sentencia pactada del 13-6-2023; a él le tocaron $8,690. https://news.yahoo.com/worker-paid-91-500-oily-185652913.html
- **Aceite, carretilla y final** (Associated Press, 1-4-2021): «oil- or grease-covered pennies dumped at the end of his driveway», «which he stored in a wheelbarrow in his garage»; él intentaba limpiarlos una o dos horas cada noche y solo llegó a unos 5 $ («probably only cleaned off about $5 worth», nota de la propia empresa); una empresa de contar monedas los recogió, redondeó a $1,000 y donó a dos refugios de animales. https://www.ksat.com/news/weird-news/2021/04/01/coin-firm-pays-it-forward-after-georgia-man-paid-in-pennies/
- **El último sueldo** (Departamento de Trabajo): la ley federal no obliga a pagarlo en el acto; algunos estados sí; si ha pasado el día de pago normal, llamar a la Wage and Hour Division o a la oficina del estado. https://www.dol.gov/general/topic/wages/lastpaycheck
- **Represalias** (Fact Sheet 77A): protege también frente a un antiguo empleador. https://www.dol.gov/agencies/whd/fact-sheets/77a-flsa-prohibiting-retaliation · Teléfono 1-866-487-9243 y quejas confidenciales: https://www.dol.gov/agencies/whd/contact/complaints

## Gancho visual, de 0 a 4 s

| Tiempo | Qué se ve | Sonido |
|---|---|---|
| 0,00 | De noche, la carretilla mira hacia arriba con los ojos como platos: tres centavos en la nariz, más en el aire, y encima la caja de un camión que se vuelca | clinc, clinc |
| 0,28 | ¡Avalancha! La sepulta un montón de centavos negros. **91,500 PENNIES**, macizo y goteando | estruendo de monedas |
| 1,20 | Silencio. Un centavo resbala y le da al cristal de la cámara | plop |
| 1,56 | La carretilla asoma con el recibo pegado en la cara: **LAST PAYCHECK · [BLEEP]** | pitido de censura |
| 2,38 | Se lo quita, muy digna, y levanta el cartelito: **LAST TRIP.** | chirrido de rueda |
| «oil» | Se sacude como un perro y salpica la cámara | sacudida y cuatro salpicones |

## Guion (98 palabras, 552 caracteres; las tomas del encargo, tal cual)

```js
[0, 'His *last paycheck* came in §*pennies*. §*{{91,000|Ninety-one thousand}}* of them. §Covered in *oil*.'],                                                     // GANCHO
[1, 'His boss §*dumped them* on his driveway. §All because the guy §*called the Labor Department* §about the §*{{$900|nine hundred bucks}}* he was owed.'],        // POR QUÉ
[2, '*Big mistake*. §The feds §*opened the books*. §*Nine people* hadn’t been getting §their *overtime*.'],                                                       // EL GIRO
[3, 'A court §ordered the boss to pay §almost *{{$40,000|forty thousand dollars}}*. §That’s about §*{{4 million|four million}} pennies*.'],                        // LA FACTURA
[4, 'So if payday comes and goes §with *no last check*, §*call the Labor Department*. §*Getting back at you* for it §is *illegal*.'],                              // PARA CAPTURAR
[5, 'Send this to whoever §just *put in* their §*two weeks*.']                                                                                                    // ENVÍO
```

## Escenas

| Escena | Qué se ve | Rótulos |
|---|---|---|
| 0 · Gancho | Ver tabla | 91,500 PENNIES · [BLEEP] · LAST TRIP. |
| 1 · La llamada | Una bota pisa la palanca y vuelca el camión; en la puerta del garaje, la sombra con la llave inglesa. Una casa de muñecas de tres pisos: el trabajador llama; arriba contesta el teléfono con corbata y apunta $915; abajo, en el sótano, a la sombra se le enciende una bombilla negra que gotea aceite | January 2021 · ALL HE ASKED FOR: $915 |
| 2 · Las cuentas | El teléfono se baja las gafas, abre el libro: polvo y una polilla. La columna OVERTIME, vacía. Salen nueve recortables con la mano levantada; los nueve, a la carretilla | 9 WORKERS. NO OVERTIME. · nota «Source: U.S. Department of Labor» · LAST TRIP… |
| 3 · La factura | Cae el mazo; **$39,934** la aplasta; la cifra se rompe en centavos y la calle se inunda | …LAST TRIP? · ≈ 4,000,000 PENNIES · nota «Half back wages, half damages, for 9 workers» |
| 4 · YOUR TURN y captura | (1,5 s sin voz) Se da la vuelta: las otras 43, tocando el claxon; la bota del jefe retrocede. Después, la tabla para capturar, completa durante 3 s | YOUR TURN. · BEEP! · NO LAST CHECK? · RETALIATION IS ILLEGAL |
| 5 · Envío y bucle | Una hoja cae en la mesa, MY TWO WEEKS, y todas las cabezas se giran. La carretilla, tumbada con gafas de sol; clinc; clinc, clinc; mira hacia arriba: el fotograma 0 | YOU KNOW WHO · LAST TRIP. |

## Precisiones

- La voz dice «ninety-one thousand», «nine hundred bucks», «almost forty thousand dollars» y «about four million»; en pantalla van las cifras exactas: 91,500 · $915 · $39,934.
- Al jefe no se le ve la cara: una bota, una sombra y una llave inglesa. Nadie se burla de nadie.
- Fue un pleito civil con sentencia pactada: ni «delito» ni «cárcel». No se dice que pagar en monedas sea ilegal, ni que la ley federal obligue a pagar el último sueldo en el acto.
- El centavo es un dibujo inventado («1¢»), no el de verdad. Las horas del libro (51, 48, 56…) son del dibujo.
- El contenido del recado va tapado con un [BLEEP].

## Cuentas comprobadas con `cuadra()`

91,500 ÷ 100 = $915 · $39,934 es «almost forty thousand» y 3.993.400 centavos («about four million») · 39,934 ÷ 2 = 19,967 · 39,934 ÷ 915 = 43,6 → 44 carretillas · 6-ene-2027 es miércoles · texto ≤ 1.900 caracteres.

## Portada

`portadas.json` → `en-oily-pennies`: «His last paycheck: 91,500 oily pennies», destacado «91,500» en ámbar, etiqueta «True story», la carretilla chorreando aceite sobre su montón.
