# Encargo 12 · No tires tu décimo del Niño (ES) — SE PUBLICA EL MISMO DÍA DEL SORTEO

Lee antes SP/BRIEF.md (entero), `guiones/2026-12-es-no-tires-decimo.md` y `reels-voz/extenso-no-tires-es.js`: el método es el mismo (una constante `SORTEO`, frases fijas grabadas antes y frases con números grabadas el día). Es el segundo vídeo más visto de la cuenta: 8.065 visualizaciones y 215 envíos en 19 horas.
- Slug `es-no-tires-nino` · archivo `reels-voz/extenso-nino-tirar-es.js` · cuenta es · HUD «SORTEO DEL 6-ENE» · sale el miércoles **6-ene-2027, en cuanto haya números oficiales** (el sorteo empieza a las 12:00 de Madrid; objetivo, publicar antes de las 14:00).
- Prueba del envío: «Se lo mandaría a mi madre, que lleva décimo conmigo y hoy está tirando papel de regalo».
- **No puede parecer el mismo vídeo de Navidad**: otro mundo, otro protagonista, otro gancho.

## Protagonista
EL DÉCIMO DEL NIÑO: un décimo pequeño con cara de crío travieso (diseño propio), corona de roscón torcida. Está perdido en la montaña de papel de regalo de la mañana de Reyes.

## Gancho (0–3 s), sin sonido
Fotograma 0: salón la mañana de Reyes; una bolsa de basura enorme se traga papel de regalo como un monstruo; entre el papel, el décimo grita y se agarra al borde. A 0,5 s, golpe: rótulo **¡NO LO TIRES!**. A 1,4 s se da la vuelta y su última cifra sale enorme y dorada, junto a las otras dos que también cobran.

## Voz (≈95 palabras). [N] = lleva números: se graba el día 6. El resto, antes.
0. [N] «No tires tu décimo del Niño. Si acaba en X, en Y o en Z, te devuelven los veinte euros.»
1. [N] «Si acaba en AA, BB, CC, DD o EE, son cuarenta.»
2. [N] «Y si acaba en PP, como el primer premio, cien.»
3. «Hay más: catorce terminaciones de tres cifras pagan cien euros, y dos de cuatro cifras, trescientos cincuenta. Míralas en la lista oficial.»
4. «¿Coinciden varias? Se suman.»
5. «Tienes hasta el seis de abril para cobrarlo.»
6. «Mándaselo a quien juega contigo. Y mira dos veces la bolsa del papel de regalo.»

Escenas: (1) tres zapatos de Reyes en la ventana, cada uno con una de las tres cifras; de cada uno salta un billete de 20. (2) cinco regalos se abren a la vez, ¡pum, pum, pum, pum, pum!, con las cinco terminaciones y 40 €. (3) el roscón: al partirlo sale la sorpresa, que es la terminación del primer premio: 100 €. (4) cascada de bolas de tres y cuatro cifras. (5) dos coronas que encajan y suman. (6) Pantalla para HACER CAPTURA (≥ 4 s): tabla con las tres cifras del reintegro, las cinco
terminaciones de dos, los tres primeros premios y «cobra hasta el 6-abr-2027». (7) una mano rebusca en la bolsa y rescata al décimo, que se sacude el confeti: empalma.

## Reglas de los premios por décimo de 20 € (tabla de 2026, 70 % de la emisión; el 5 y el 6 de enero confírmalas con la prensa de 2027)
| Qué | Por décimo |
|---|---|
| Primer premio, segundo, tercero | 200.000 €, 75.000 €, 25.000 € |
| 2 extracciones de 4 cifras | 350 € |
| 14 extracciones de 3 cifras | 100 € |
| 5 extracciones de 2 cifras | 40 € |
| Dos últimas cifras del primero | 100 € |
| Centenas del primero, segundo y tercero | 100 € |
| Tres últimas cifras del primero y del segundo | 100 € |
| Anterior y posterior | 1.200 € (primero), 610 € (segundo) |
| Reintegro: última cifra del primero y otras dos extracciones | 20 € |

Casos raros que el código tiene que resolver solo (pruébalos uno a uno): cifras de reintegro repetidas, terminaciones de dos cifras repetidas o iguales a las del primer premio (se suman), ceros delante, «doble cero», 00000 y 99999.
Si la constante está a ceros, aviso rojo en pantalla: «PRUEBA: NÚMEROS INVENTADOS».

## Plan del día 6 (hora UTC; Madrid es una más)
1. 07:18: el aviso diario me despierta. Lanzo una espera en segundo plano hasta las 11:15.
2. 11:00: empieza el sorteo. Los números se toman de RTVE y se confirman en otra fuente independiente. Ninguno se da por bueno con una sola.
3. ≈12:10: constante, tres frases grabadas (≈250 créditos), render rápido, hoja revisada, texto y portada con los números.
4. `reprogramar.cjs es es-no-tires-nino --ya`.
- Caducidad: tres meses → 6 de abril de 2027 (en Navidad fue 22-dic → 22-mar). Confírmala en la prensa de esa semana.
- La web de Loterías da 403: usa la prensa. El décimo de ejemplo nunca lleva un número premiado.
- «Hasta 40.000 € no pagan impuestos.» Sin animar a jugar. «Comprueba siempre tu número en la lista oficial», en el texto.
