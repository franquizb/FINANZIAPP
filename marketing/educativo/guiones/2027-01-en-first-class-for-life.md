# He bought first class for life. Then came the letter.

Cuenta: **@finanziapp (EE. UU., inglés de EE. UU., dólares)**. HISTORIA REAL de una persona que perdió a un hijo; la contó su hija. En voz y pantalla no salen ni su nombre, ni el del hijo, ni la aerolínea, ni la ciudad del bocadillo.
Slug: **`en-first-class-for-life`** · `pildora3d` · HUD «TRUE STORY» · archivo **`reels-voz/extenso-firstclass-en.js`** · mundo **`reels-voz/_pase3d.js`**. Previsto: **sábado 9-ene-2027, 11:00 NY**. No programado por el productor.
Voz: ElevenLabs «Jon» (`VOZ_ELEVEN`). Las seis tomas ya estaban grabadas (encargo 34); aquí no se ha grabado nada.

## Por qué este ángulo

- «Se lo mandaría a mi mejor amiga, porque es a quien llamo a las doce de la noche.»
- **El protagonista:** EL PASE, una tarjeta dorada con alas y gorra de capitán, como un perro fiel. Solo sabe preguntar una cosa: **«WHERE TO?»**.
- **La pregunta que se repite y crece, hasta que deja de ser un chiste:** «WHERE TO?» → PARIS, SYDNEY, LONDON… A SANDWICH (parpadea, se encoge de alas y despega) → en la puerta, sin alas: «where to?», flojito → las doce de la noche: **«NOWHERE. JUST TALK.»** Se quita la gorra y se sienta a su lado → con las alas pegadas con tirita, por debajo de una puerta: «WHERE TO?».
- **Lo que nadie contó:** por qué reservaba vuelos que no cogía. A los dos tercios se para todo.
- **La escena de las doce va sin un solo chiste:** un plano fijo que se acerca despacio, una lámpara, un teléfono de disco, el reloj en las 12:00 y, en la silla de al lado, una gorra de béisbol de niño que nadie señala. Tampoco la cámara. El pase deja de sonreír cuando se oye «after his son died».
- **El hilo del sonido:** una melodía propia y alegre acompaña los vuelos, pierde el acompañamiento con la carta, vuelve a empezar con la lupa y **se corta en seco, a media frase, al llegar a la cocina**. Allí solo hay un tictac y un avión muy lejos. Vuelve despacito con «you up?» (la pregunta) y «always.» (la respuesta).

## Fuentes (leídas el 25-dic-2026 por el equipo; copias en `fuentes/enero2/34-pase-*`)

- **Su hija** (Narratively, 2019, «The Man With the Golden Airline Ticket»): «The cost was $250,000» · «just as I was walking on the plane, they handed me a letter terminating the [pass]» · «When everyone was asleep in the house, and I had nobody to talk to […] I would telephone [the airline's] reservations» · «Then, after an hour of nothing they had to hang up. So I would make a reservation» · «**I needed someone to talk to at midnight. The 800 number was open.**» Ella le había preguntado «what the media tends to overlook when they cover this story». https://www.narratively.com/p/the-man-with-the-golden-airline-ticket
- **Los números** (Los Angeles Times, 5-5-2012): «calculated that each was costing [the airline] more than $1 million a year» · «3,009 reservations in less than four years […] but canceled 2,523 of them» · «an Illinois federal judge ruled that [he] had violated the contract by booking empty seats» · él lo negó: «saying his contract did not ban making multiple reservations». https://www.latimes.com/archives/la-xpm-2012-may-05-la-fi-0506-golden-ticket-20120506-story.html
- **Vuelos, bocadillo y desconocidos** (New York Post en Fox News, 13-5-2012): «more than 10 million miles and 10,000 flights» · «just for a baseball game or a sandwich» · «He gave away all of his 14 million air miles» · «fly hopeless strangers home». https://foxnews.com/us/new-york-man-fights-to-get-back-his-unlimited-ticket-from-american-airlines.amp
- **La cláusula** (copiada en Narratively): la aerolínea «reserves the right to revoke […] Holder will thereupon forfeit all rights […] without refund».
- **Norma** (FTC, 16 CFR § 239.4): si un anuncio dice «lifetime», debe aclarar «the life to which the representation refers». https://www.law.cornell.edu/cfr/text/16/239.4

## Gancho visual, de 0 a 3,2 s

| Tiempo | Qué se ve | Sonido |
|---|---|---|
| 0,00 | El pase sale volando de una cartera, directo a la cámara y con la boca abierta de felicidad; detrás, él corre con su maleta | ¡fiuuu! |
| 0,33 | Se estampa contra el cristal de la pantalla | ¡plas! |
| 0,42 · 0,68 · 0,94 | Le caen tres sellos: **$250,000** · **FIRST CLASS** · **FOR LIFE** | pum, pum, pum |
| 1,12 | Se despega (los sellos se caen) y saca el cartel: **WHERE TO?** | din-don de cabina |
| 1,40 | El panel gira las letras: PARIS, SYDNEY, LONDON… **A SANDWICH** | clac-clac-clac |
| 2,70 | Mira a cámara, parpadea, se encoge de alas y despega | ¡fiuuu! |

## Guion (102 palabras; las tomas del encargo, tal cual)

```js
[0, 'He paid *{{$250,000|a quarter million dollars}}* §to fly *first class*. §*For life*.'],                                                                             // GANCHO
[1, 'So he *flew*. §*{{10,000|Ten thousand}} flights*. §Sometimes §just to get a *sandwich*.'],                                                                        // EL BOCADILLO
[2, 'It cost the airline §*over a million a year*. §So one day, §at the gate, §they hand him a *letter*. §*It’s over*.'],                                              // LA CARTA
[3, 'They said §he booked *seats nobody used*. §A *judge* §sided with the airline. §*Lifetime* means §whatever the *fine print* says.'],                               // LA LETRA PEQUEÑA
[4, 'Here’s what the news missed: §after his son died, §he’d call the airline §at midnight, §just to have *someone to talk to*. §Before hanging up, §he’d book a flight.'],   // LAS DOCE
[5, 'Send this §to whoever you’d call §at *midnight*.']                                                                                                                // ENVÍO
```

## Escenas

| Escena | Qué se ve | Rótulos |
|---|---|---|
| 0 · Gancho | Ver tabla | $250,000 · FIRST CLASS · FOR LIFE · WHERE TO? · PARIS, SYDNEY, LONDON, A SANDWICH |
| 1 · El bocadillo | Vuela agarrado al pase sobre un mundo pequeñito (la torre, la ópera, el reloj, en el orden del panel). En primera, él, con la mano en el corazón, presenta a su acompañante; la cámara descubre en el 1A a un sándwich con servilleta y cinturón, y una mano le sirve champán | 10,000 FLIGHTS · 1A |
| 2 · La carta | Un avión-hucha despega tres veces, pierde monedas por el ala y se queda en los huesos. En la puerta, los dos van a embarcar y una mano les tiende un sobre. Al pase se le cae un ala | −$1,000,000 / YEAR · THE END. |
| 3 · La letra pequeña | (0,9 s sin voz) Se le cae la otra: «where to?». El asterisco de FOR LIFE saca patas y corre hoja abajo entre asientos vacíos con el cinturón abrochado. Cae el mazo; el asterisco salta al plato de la aerolínea y la balanza se inclina. La lupa lee la cláusula y, después, la norma (2 s) | where to? · FOR LIFE · NOBODY · UNLESS WE SAY IT WAS MISUSED. NO REFUND. · “LIFETIME” WARRANTY? THE AD SHOULD SAY WHOSE LIFE. FTC Guides, 16 CFR § 239.4 |
| 4 · Las doce | (1,8 s de silencio antes de la voz y 1,5 s después) Un solo plano. Descuelga. «WHERE TO?» El bocadillo del teléfono, vacío, hasta «someone to talk to». El pase baja el cartel, se quita la gorra y se sienta a su lado. Por la ventana pasa un avión pequeñito | WHERE TO? · NOWHERE. JUST TALK. |
| 5 · Envío y bucle | Dos móviles se encienden a la vez en dos casas. Por debajo de una puerta se cuela el pase, plano como una tarjeta, y se levanta de un brinco: alas con tirita. Coge carrerilla hacia la cámara… y vuelve a salir de la cartera: el fotograma 0 | 12:00 · you up? · always. · WHERE TO? |

## Cambios sobre el encargo

- La norma se lee en la propia lupa (primero la cláusula, luego la guía), no en un recuadro aparte: así no hay dos textos a la vez.
- Los asientos de «seats nobody used» llevan el letrero NOBODY. El asterisco no se queda escondido: acaba en el plato de la aerolínea, que es lo que pasó en el juicio (ganó la letra pequeña).
- A las doce el pase conserva las alas: las llamadas fueron antes de la carta.

## Precisiones

- «They said» y «a judge sided with the airline»: es lo que alegó la empresa en un pleito civil. Él lo negó, y el texto dice las dos cosas juntas. No se usa ninguna palabra más fuerte.
- «*UNLESS WE SAY IT WAS MISUSED. NO REFUND.» es un resumen propio de la cláusula, no una cita.
- El contrato, la carta («THE END.»), el panel, los móviles y el pase son dibujos inventados, sin nombres ni logotipos.
- No se dice cómo murió su hijo ni nada más de su vida privada. Tampoco los 21 millones que repiten otras webs: no están ni en el Los Angeles Times ni en el texto de su hija.
- No se dice que llegaran a un acuerdo: las fuentes no coinciden.
- La norma de la FTC es una guía para anuncios de garantías «lifetime»; no se dice que se aplicara a este caso.
- El nombre de su hija solo sale en el texto, para que se lea su artículo: es periodista y lo publicó ella.

## Cuentas comprobadas con `cuadra()`

$250,000 es «a quarter million» · 2.523 ÷ 3.009 = 84 % (solo en el texto) · 9-ene-2027 es sábado · texto ≤ 1.900 caracteres.

## Portada

`portadas.json` → `en-first-class-for-life`: «He bought first class for life. Then came the letter.», destacado «for life.» en ámbar, etiqueta «True story».
