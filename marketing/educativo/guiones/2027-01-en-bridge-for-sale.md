# He sold the Brooklyn Bridge. Now they'd sell your house.

Cuenta: **@finanziapp (EE. UU., inglés de EE. UU., dólares)**. HISTORIA REAL. El nombre del vendedor (George C. Parker, muerto en la cárcel en los años treinta) solo va en el texto.
Slug: **`en-bridge-for-sale`** · `pildora3d` · HUD «TRUE STORY» · archivo **`reels-voz/extenso-bridge-en.js`** · mundo **`reels-voz/_puente3d.js`**. Previsto: **domingo 10-ene-2027, 11:00 NY**. No programado por el productor.
Voz: ElevenLabs «Jon» (`VOZ_ELEVEN`). Las seis tomas ya estaban grabadas (encargo 35); aquí no se ha grabado nada.

## Por qué este ángulo

- «Se lo mandaría a mis padres, porque la casa está pagada y a su nombre, y es justo la que buscan los que venden casas ajenas.»
- **El protagonista:** EL PUENTE DE BROOKLYN. La torre es la cara: los arcos góticos, los ojos; los cables, las cejas y los brazos; la frente, para los sellos. Viejo, enorme y con mal despertar.
- **La frase que se repite y crece, hasta que cambia de boca:** «NOT FOR SALE.» (en una señal de autopista, con voz de bocina) → «NOT.» «FOR.» «SALE.», en tres golpes, con el HALF OFF pegado en la frente → y de pronto la grita la casita, con la boca tapada por el SOLD.
- **El salto de la etiqueta da miedo a propósito:** es lo que pasa hoy. El puente alarga el brazo para cogerla y no llega. Una calle tranquila, un porche encendido, un latido y la sombra de un bombín que sube por la fachada.
- **Del vendedor solo se ven el guante, el bombín y la sombra.** Los que «compraron» el puente no salen: aquí nadie es tonto.
- **El hilo del sonido:** un ragtime propio, del sello al mazo. De noche, la misma melodía en una caja de música torcida, que calla justo antes del golpe. La dueña la tararea sin enterarse. Al final, cada rayita de lápiz suena una nota más alta.

## Fuentes (leídas el 25-dic-2026 por el equipo; copias en `fuentes/enero2/35-puente-*`)

- **Lo vendió y cumplió condena** (The New York Times, 8-7-1928, p. 21, transcrito por Barry Popik): «he sold the Brooklyn bridge in 1901, for which he was convicted of grand larceny and served two and a half years in Sing Sing». https://barrypopik.com/blog/buy_sell_the_brooklyn_bridge
- **Cadena perpetua** (NYT, 18-12-1928, p. 33, misma página): «FORGER GETS LIFE TERM». La ley de Nueva York de entonces la hacía automática para reincidentes (CrimeReads).
- **50.000 $ y la segunda vez, a mitad de precio** (Peter Jensen Brown, 2020, que cita el Asbury Park Press del 29-6-1928, p. 1): «he 'sold' the Brooklyn bridge for $50,000 […], and two weeks later sold it again for $25,000». Los diarios de Brooklyn dicen que lo vendió UNA vez: por eso la voz dice «one newspaper swore». https://esnpc.blogspot.com/2020/10/bridges-bunco-and-basso-gullible.html
- **El cheque** (Dean Jobb, CrimeReads, 15-4-2024): «The bogus check he tried to cash in 1928 was for a measly $150.» · «He died in prison eight years later.» https://crimereads.com/brooklyn-bridge-con-artist/
- **Hoy, casas** (FBI, aviso I-061626-PSA, 16-6-2026): «Criminals create fake identifications» · «Check if your County Recorder, Register of Deeds […] offer notification services and send an automated email or text when a legal document is recorded using your name.» https://www.ic3.gov/PSA/2026/PSA260616
- **FBI de Boston** (abril de 2025): «unsuspecting owners who had no idea their land was sold». https://agencychecklists.com/2025/04/07/fbi-boston-warns-quit-claim-deed-fraud-is-on-the-rise-75255/
- **Gratis en Florida, por ley** (Florida Statutes, s. 28.47): «each clerk of the circuit court must create, maintain, and operate a free recording notification service».
- **Gratis en la ciudad de Nueva York** (Department of Finance): «There are no fees to register or to receive a notification». https://www.nyc.gov/site/finance/property/deed-fraud-program-faq.page
- **Y sigue pasando en Brooklyn** (informe oficial del 4-11-2025): el registro mandó al sheriff 37 casos (Manhattan 4, Bronx 9, **Brooklyn 17**, Queens 7). https://www.nyc.gov/assets/finance/downloads/pdf/reports/nord-annual-report-2025.pdf

## Gancho visual, de 0 a 3 s

| Tiempo | Qué se ve | Sonido |
|---|---|---|
| 0,00 | De noche, el puente duerme sobre el río, con burbuja en la nariz. Una mano con guante blanco le está colgando el precio | ronquido y sirena de barco |
| 0,33 | La etiqueta gira hacia la cámara, con el precio en relieve: **$50,000** | ¡clac! |
| 0,88 | Abre UN ojo, enorme (el otro se lo tapa la etiqueta) | cable que se tensa |
| 1,30 | Sello en la frente: **SOLD** | ¡PAM! |
| 1,70 | Se mira en el río y se lo lee del revés; se le erizan los cables | agua, cuerdas |
| 2,20 | **NOT FOR SALE.** | tres bocinazos |
| 2,60 | Un manotazo: **HALF OFF!** | ¡plas! |

## Guion (101 palabras; las tomas del encargo, tal cual)

```js
[0, 'This guy *sold the Brooklyn Bridge*. §*{{$50,000|Fifty thousand dollars}}*.'],                                                                                     // GANCHO
[1, 'One newspaper §swore §he did it *twice*. §The second time, §*half off*.'],                                                                                        // LAS REBAJAS
[2, 'He did §{{2½ years|two and a half years}} for it. §What finally sank him §was a *bad check*. §*{{$150|A hundred and fifty bucks}}*. §He got *life*.'],              // EL CHEQUE
[3, 'Nobody’s buying *bridges* anymore. §Now §they sell *your house*. §Fake *ID*, §fake *deed*, §and you’re the *last to know*.'],                                      // HOY
[4, 'So ask your county §about *deed alerts*: §if somebody §files papers §on your place, §you get an *email*. §In a lot of places, §it’s *free*.'],                      // PARA CAPTURAR
[5, 'Send this §to whoever owns §the house §you *grew up in*.']                                                                                                         // ENVÍO
```

## Escenas

| Escena | Qué se ve | Rótulos |
|---|---|---|
| 0 · Gancho | Ver tabla | $50,000 · SOLD · NOT FOR SALE. · HALF OFF! |
| 1 · Las rebajas | Un periódico de 1928 gira y se planta. Globos, cupones y «2 FOR 1». Una cabina de peaje con patas se instala tan contenta en el puente; él la manda al río de un papirotazo. La etiqueta da la vuelta | HE SOLD THE BRIDGE TWICE! · 2 FOR 1 · TOLL · $25,000 |
| 2 · El cheque | (0,8 s sin voz) Tres señales, tres golpes. En la cárcel, el guante marca con tiza dos rayas y media. Un cheque con cara de culpable tropieza en la escalinata del juzgado, rueda hasta el suelo, sonríe… y le cae el mazo | NOT. FOR. SALE. · 1901 · $150 · LIFE |
| 3 · Hoy | (1,5 s sin voz) El guante cuelga una etiqueta en el muro de la cárcel. El viento la suelta y vuela cien años; el puente no llega a cogerla. La sombra del bombín, la casita y el golpe, justo en la boca (el porche). Una impresora escupe un carné y una escritura con la tinta fresca. La dueña riega de espaldas | FOR SALE · 1928 → 2027 · SOLD · ID CARD: NAME YOU, REALLY? NOPE · DEED, OWNER: ME! · NOT FOR SALE! |
| 4 · Captura | (0,8 s sin voz) La tabla, en una señal de autopista que sostiene el puente: completa 5,9 s. Debajo, el guante cruza con una escritura y la pega en la casita: ¡ding!, y se queda de piedra. El aviso no lo impide: lo delata | DEED ALERTS y sus tres pasos |
| 5 · Envío y bucle | Los padres en el porche, con el móvil. Las rayitas de lápiz con tu altura en el marco de la puerta. De noche, el puente se duerme otra vez y una mano con guante blanco le cuelga el precio: el fotograma 0 | No new deeds 👍 · 4 yrs, 6, 8, 10, 13, 16 |

## Cambios sobre el encargo

- En la segunda venta la etiqueta tacha los $50,000 y pone $25,000: así «half off» se entiende también sin sonido.
- El puente intenta coger la etiqueta al vuelo: de gruñón pasa a querer proteger a la casita, y por eso es él quien enseña las alertas.
- La frase del vendedor al policía («Let me have your card») no cabía sin voz: no está.

## Precisiones

- Lo de «dos veces por semana durante treinta años» es leyenda; el texto lo dice así.
- «One newspaper swore»: la segunda venta solo la cuenta un periódico. La cabecera («The Daily Holler») y su titular son inventados.
- La perpetua NO fue por el puente: la voz y el dibujo la ponen después del cheque. El texto añade que influyeron sus antecedentes.
- «In a lot of places, it's free»: no en todas. Gratis comprobado: todos los condados de Florida y la ciudad de Nueva York.
- Una alerta no impide el fraude: avisa. Lo dice el texto, y en el dibujo la escritura se queda pegada aunque suene el aviso.
- No se nombra ni se recomienda ninguna empresa de vigilancia de escrituras.
- El carné, la escritura, el cheque y las señales son dibujos inventados, sin formularios oficiales.

## Cuentas comprobadas con `cuadra()`

25.000 $ es la mitad de 50.000 $ · 10-ene-2027 es domingo · texto ≤ 1.900 caracteres.

## Portada

`portadas.json` → `en-bridge-for-sale`: «This guy sold the Brooklyn Bridge for $50,000», destacado «$50,000» en ámbar, etiqueta «True story». El puente, con el SOLD en la frente, el precio colgando y un solo ojo abierto: NOT FOR SALE.
