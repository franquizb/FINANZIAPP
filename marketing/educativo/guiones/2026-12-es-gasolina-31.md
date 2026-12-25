# Gasolina: llena antes de que acabe el año. Diésel: te toca en enero

Cuenta: @finanziapp.es (España, español de España, euros). Formato extenso (≈34 s). Sale el **miércoles 30/12/2026 a las 12:15 de Madrid**, y solo vale ese día: el 1 de enero caduca.
Slug: **`es-gasolina-31`** · archivo `reels-voz/extenso-gasolina-es.js` · mundo 3D `reels-voz/_gasolina3d.js` (las dos mangueras, los coches con cara, la gasolinera y la playa) y caras `reels-voz/_cara3d.js` (kit nuevo, para cualquier objeto) · HUD «ÚLTIMO DÍA: 31» · voz `VOZ_ELEVEN`.
Prueba del envío: «Se lo mandaría **a mi padre**, que siempre va en reserva, porque **mañana es el último día**».

## Fuentes (consultadas el 23/12/2026)

| Lo que dice el vídeo | De dónde sale |
|---|---|
| En enero la rebaja del impuesto baja a 15 céntimos por litro en la gasolina y sigue en 20 en el diésel | Real Decreto-ley 49/2026, de 21 de diciembre (BOE del 22), artículo 1 y preámbulo. https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-26787 |
| En diciembre era de 20 céntimos para los dos; tipo de la gasolina 95: 27,269 → 32,269 céntimos por litro; diésel: 17,9 → 17,9 | Agencia Tributaria, carteles de tipos y nota del 22-12-2026. https://sede.agenciatributaria.gob.es/Sede/todas-noticias/2026/diciembre/22/nuevas-medidas-combatir-crisis-energetica-medio.html |
| La rebaja acaba el 31 de enero para todos | El mismo artículo 1: vale del 1 al 31 de enero de 2027 |
| IVA del 21 % | El 10 % del RDL 7/2026 acabó el 30-6-2026; los RDL 18, 25 y 49/2026 no lo repiten para los carburantes |

## Cuentas (el archivo del Reel las comprueba con `cuadra()`)

- 1 de enero, gasolina: 20 − 15 = 5 céntimos de impuesto; con el 21 % de IVA, 6,05 céntimos por litro; en 50 litros, **3,03 €** («3 euros»).
- 1 de febrero sin prórroga, gasolina: 15 céntimos + IVA = 18,15; en 50 litros, **9,08 €** («9 euros»).
- 1 de febrero sin prórroga, diésel: 20 céntimos + IVA = 24,20; en 50 litros, **12,10 €** («12»).

## Guion (105 palabras, formato del motor)

0. «Si tu coche es de gasolina, llénalo antes de que acabe el año. Si es diésel, ni te muevas.»
1. «El uno de enero sube el impuesto de la gasolina: seis céntimos por litro, con el IVA. El del diésel se queda igual.»
2. «En un depósito de cincuenta litros, son tres euros. No te haces rico. Pero hoy son tuyos.»
3. «Y ojo, diésel, que tú vas después.»
4. «La rebaja de los carburantes acaba el treinta y uno de enero. Si no la alargan, en febrero un depósito sube nueve euros si es de gasolina… y doce si es diésel.»
5. «Mándaselo a quien siempre va en reserva.»

No se cambió ninguna frase del encargo.

## Gancho (0–3 s), sin sonido

| Segundo | Qué se ve |
|---|---|
| 0,0 | La manguera verde, con gorrito de fiesta, grita abrazada a un despertador que marca **31 DIC, 23:59** |
| 0,42 | Cae el rótulo macizo: **LLÉNALO ANTES DE ENERO** (no «antes del 31»: ese día todavía vale) |
| 1,6 | Latigazo a la manguera negra, en su hamaca, con gafas de sol y bebida: «DIÉSEL: TRANQUI» |
| 2,5 | La verde llena un coche rojo a presión y al coche se le hinchan los mofletes |
| 3,0 | «Si es diésel»: coche azul en la playa con rodajas de pepino en los faros. Se le cae una y un guante se la vuelve a poner |

## Escenas

1. Las campanadas: la verde se come doce gotas como si fueran las uvas. El surtidor pega un salto («SUBE EL IMPUESTO»). Cae **+6 CTS** y a la verde se le vuelan los papeles de su plan («PLAN: NO PERDER LA CALMA»). La negra enseña la foto del susto: «5 cts + 21 % de IVA = 6 CTS POR LITRO». Ella, con su +0 de flotador y un matasuegras.
2. El depósito se llena hasta 50 litros y el coche eructa tres monedas: **3 €**. «No te haces rico»: chistera y monóculo, y la chistera sale volando. Al bolsillo del vaquero, con guiño.
3. La negra se parte de risa… y se parte la hamaca. Silencio.
4. La cinta de «REBAJA» y la guillotina: la hoja del **31 de enero** la corta. Tiran de los dos trozos («SI NO HAY PRÓRROGA») y se sueltan. Febrero: dos barras, **+9 €** y **+12 €**, y a la negra se le caen las gafas.
5. Cartel para hacer captura (3,2 s): «31 DE DICIEMBRE: llena si es gasolina · 31 DE ENERO: llena sea lo que sea, si no hay prórroga». Llega un coche a tirones con la luz de la reserva. La verde ve el reloj y grita: empalma con el fotograma 0.

## Lo que va en rótulo pequeño y en el texto, y no en la voz

- Sube el impuesto; el precio final lo pone cada gasolinera y depende del mercado.
- Península y Baleares: en Canarias, Ceuta y Melilla no se paga este impuesto.
- El decreto está en vigor, pero el Congreso tiene que convalidarlo.
- No llenar bidones para guardarlos en casa.

**Antes de publicar**: volver a mirar el BOE el 29 y el 30 por si cambia el decreto (lo hace el supervisor).

## Portada

«Gasolina: llénalo **antes de enero**» · color rojo · etiqueta «Último día: 31» · fotograma de la verde gritando con el despertador (0,2 s).

## Voz y medidas (23/12/2026)

Voz de siempre (`VOZ_ELEVEN`): 527 caracteres y la primera frase repetida por acento, unos 620 de ElevenLabs en total. 34,3 s · −14,8 LUFS · 15,8 cortes cada 10 s · movimiento en los tres primeros segundos 21,9, sin ningún tramo quieto · 3,26 palabras por segundo · las seis frases, revisadas palabra por palabra y con acento de España.
