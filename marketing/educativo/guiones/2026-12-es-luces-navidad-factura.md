# Las luces del árbol, toda la Navidad: 42 céntimos con LED, 3,54 € con las antiguas

Cuenta: @finanziapp.es (España, español de España, euros). Serie «Hacemos la cuenta»: cuánto suman de verdad las luces de Navidad en la factura de la luz. Tono neutral: sin marcas, sin política (no se habla de quién decide el precio de la luz ni de rebajas de impuestos), sin anunciar el siguiente vídeo ni pedir que te sigan.
Slug: **`es-luces-navidad-factura`** (comprobado con grep el 11/12/2026: no estaba en publicados.json, cuaderno.json, portadas.json ni reels-voz/) · `pildora3d` (reels-voz/tres.js) · archivo: `reels-voz/extenso-luces-es.js` (exporta `{ pildoras: { 'es-luces-navidad-factura': … } }`). Independiente del Reel de EE. UU. sobre el mismo tema (en-christmas-lights-cost).
HUD fijo: «HACEMOS LA CUENTA» y el reloj. `cola: 0.8`, `corte2d: 'seco'`. Voz: **VOZ_ELEVEN** (ElevenLabs, David Martin, castellano peninsular), sin tocar sus ajustes.
Publicación prevista: **lunes 14/12/2026, a mediodía de Madrid**.

## Fuentes (todas consultadas el 11/12/2026)

| Dato | Fuente | URL |
|---|---|---|
| **Precio de la luz de 18 a 24 h: 0,30 €/kWh sin impuestos.** Media de las 180 horas de 18 a 24 h del 1 al 30 de noviembre de 2026 del PVPC 2.0TD (término de energía con peajes y cargos, sin impuestos): 53.801,78 / 180 = 298,90 €/MWh. Media de las 720 horas del mes: 151.819,53 / 720 = 210,86 €/MWh. Todas las horas con +01:00, 24 por día; última actualización de la serie: 29/11/2026, 20:46. Del 1 al 11 de diciembre, para comparar: 306,76 (18–24 h) y 241,76 (todas). | Red Eléctrica, REData, «Precios mercado peninsular en tiempo real», serie «PVPC» (id 1001, el de ESIOS), hora a hora | https://apidatos.ree.es/es/datos/mercados/precios-mercados-tiempo-real?start_date=2026-11-01T00:00&end_date=2026-11-30T23:59&time_trunc=hour |
| **Impuesto especial sobre la electricidad: 5,11269632 %.** Art. 99.1. En noviembre y diciembre de 2026 se aplica el tipo ordinario: la rebaja al 0,5 % del RDL 25/2026 dependía de que el IPC de la electricidad subiera más de un 15 % y la AEAT anota «No supera 15 % IPC» para los dos meses. | Ley 38/1992 de Impuestos Especiales, art. 99 (BOE, texto consolidado, última actualización publicada el 30/09/2026) · Agencia Tributaria, «Medidas tributarias para combatir la crisis energética: electricidad» (página actualizada el 25/11/2026) | https://www.boe.es/buscar/act.php?id=BOE-A-1992-28741#a99 · https://sede.agenciatributaria.gob.es/Sede/impuestos-especiales-medioambientales/impuesto-especial-sobre-electricidad/medidas-tributarias-combatir-crisis-energetica-electricidad.html |
| **IVA del 21 %.** Tipo general. El RDL 25/2026 rebajaba al 10 % el IVA de la luz en noviembre y diciembre solo si el IPC del producto subía más de un 15 % interanual (septiembre para noviembre, octubre para diciembre). | Agencia Tributaria, novedades del IVA 2026, RDL 25/2026 (página actualizada el 26/11/2026) · resumen del RDL 25/2026 de Gómez-Acebo & Pombo | https://sede.agenciatributaria.gob.es/Sede/iva/novedades-iva/novedades-normativa-2026/medidas-tributarias-real-decreto-ley-2026_.html |
| **Potencia de una tira de 100 luces: 42 W la incandescente y 5,0 W la LED.** Tabla 2-10, fila «Miniature & Icicle Lights» (tiras de 100 bombillas). El mismo informe: las LED gastan un 90 % menos por bombilla. | U.S. Department of Energy, Building Technologies Program, «Energy Savings Estimates of Light Emitting Diodes in Niche Lighting Applications» (Navigant Consulting, octubre de 2008), pp. 19–20 | https://www1.eere.energy.gov/buildings/publications/pdfs/ssl/nichefinalreport_october2008.pdf |
| **Contraste en España (ensayo).** «una guirnalda de 100 bombillas incandescentes puede consumir hasta 48 Wh, un 92 % más»; «Compramos distintas variedades de cada tipo y calculamos su consumo». | OCU, «Luces de Navidad: consumo y seguridad», 02/12/2022 | https://www.ocu.org/vivienda-y-energia/equipamiento-hogar/informe/luces-navidad-consumo-seguridad |
| **Fechas del ejemplo.** Del martes 1/12/2026 al miércoles 6/1/2027, los dos incluidos: 37 días; el 1/1/2027 es viernes. | Calendario, comprobado con `cuadra()` | — |

**Lo que NO he podido comprobar en la fuente primaria, o he descartado:**
- **El IDAE no da una cifra por tira.** No he encontrado en idae.es ninguna página sobre luces de Navidad con vatios. Lo que circula («según el IDAE, una tira de 100 bombillas, menos de un euro en 21 días; las antiguas, un 95 % más») sale de prensa (consumer.es, que además bloquea la lectura automática) y no lo he podido abrir en el IDAE: no se usa. Los vatios son los del Departamento de Energía de EE. UU. (oficial, 2008) y se presentan como **ejemplo** en pantalla («Ejemplo: potencia media de una tira de 100 luces…»), con la OCU de contraste. La acción del vídeo es precisamente mirar la etiqueta de las propias luces.
- **El IVA al 21 % en noviembre** lo deduzco de la misma condición del IPC que la AEAT da por no cumplida para el impuesto eléctrico (la página del IVA de la AEAT explica la condición pero no dice si se cumplió). No he podido abrir la nota del INE con el IPC de la electricidad de septiembre y octubre de 2026: ine.es falla el certificado a través del proxy de esta máquina. La prensa da +11,4 % y +11,1 % (por debajo del 15 %). Si el supervisor quiere quitar este riesgo: sin impuestos salen 0,33 € y 2,79 € (mismas proporciones); el vídeo no menciona ni rebajas ni tipos.
- **Solo vale para el PVPC.** Quien tiene precio fijo en el mercado libre paga otro kWh; el texto lo dice («Si tienes precio fijo, usa el de tu factura»). La proporción (8,4 veces) no cambia.
- **El giro «lo que más sube la factura en Navidad es la calefacción o el horno»** no se usa: las cifras del IDAE (calefacción ≈ 46–47 % de la energía del hogar) son de toda la energía, no de la factura eléctrica, y no hay fuente seria para el horno en Navidad. El giro que va es el de la propia fuente oficial: una tira antigua (42 W) gasta más que ocho LED (40 W).

## Gancho visual, de 0 a 3 s

**Idea sin sonido:** un árbol de Navidad que se está encendiendo (ola de luces LED frías de abajo arriba) y, delante, una impresora de tickets que saca el ticket de la luz **«LUZ · NAVIDAD · 0,42 €»**; rótulo de abajo **«TODA LA NAVIDAD: 0,42 €»** desde el fotograma 0. A los 4,2 s, corte: el mismo árbol con bombillas antiguas (cálidas) y un ticket que sube y sube hasta **«3,54 €»**, 8,4 veces más largo que el de LED, que sigue a su lado.

| Tiempo | Qué se ve | Cámara | Rótulo 2D |
|---|---|---|---|
| 0,0 s | El árbol ya se enciende (37 % de las bombillas); el ticket asoma por la ranura. | Empuje lento hacia el ticket. | *TODA LA NAVIDAD: 0,42 €* (y el subtítulo «Cien luces LED en») |
| 0,45 s | El ticket ya ha salido entero («0,42 €», «100 LED · 5 W»): destello turquesa y la impresora tiembla. | Sacudida. | — |
| 0,5–1,4 s | Terminan de encenderse las luces del árbol (todas a los 0,42 s). | Empuje. | nota «Ejemplo: 1 tira de 100 LED (5 W), 6 h al día del 1-dic al 6-ene, a 0,38 €/kWh» (desde 0,9 s) |
| 1,45 s | El ticket «0,42 €» en primer término y el árbol encendido detrás; a 1,55–2,15 s («toda la Navidad») destello dorado en la estrella. | Contrapicado que se desliza. | — |
| 2,5 s | El importe del ticket, en grande. | Empuje al ticket. | — |
| 2,58 s («42 céntimos», pop) | Destello turquesa en el ticket; el árbol brilla más. | — | — |
| 4,2 s (corte) | Árbol con bombillas antiguas; el ticket de las antiguas empieza a subir (contador arriba «ANTIGUAS 0,00 € → 3,54 €»; a la izquierda «LED 0,42 €»). | Grúa que sigue la punta del ticket. | — |

## Guion final (formato del motor; 7 frases, 108 palabras escritas, unas 114 dichas)

```js
[0, 'Cien luces {{LED|led}} en el árbol, toda la Navidad: §{pop}*42 céntimos* de luz.'],                                     // GANCHO
[1, 'Si son de las antiguas, §{caja}*{{3,54 €|tres euros con cincuenta y cuatro}}*.'],                                       // GIRO DEL GANCHO
[2, 'Son seis horas al día, §de seis a doce de la noche, §hasta Reyes, §{ding}con la luz al precio de noviembre.'],          // RESPUESTA
[3, '¿Y por qué tanta diferencia? §Por los vatios: §la tira {{LED|led}} gasta *5*; §{ding}la antigua, *42*.'],               // PREGUNTA
[4, 'Así que una sola tira antigua §gasta *más que ocho {{LED|led}} juntas*.'],                                               // DATO (último tercio)
[5, 'Y si la dejas encendida día y noche, §{caja}la antigua llega a *10 euros*.'],                                            // DATO 2
[6, 'Hoy, §mira los vatios en la etiqueta §y ponle *un temporizador*. §{pop}Si pone 5, son céntimos; §si pone 42, *son euros*.'] // ACCIÓN + CIERRE
```
`{{LED|led}}`: la voz lee «led» (no deletrea) y los subtítulos enseñan «LED». `{{3,54 €|tres euros con cincuenta y cuatro}}`: evita una lectura rara de la cifra.

## Escenas

0. **Gancho** (arriba). Árbol LED, impresora y ticket corto «0,42 €».
1. **Las antiguas**: el mismo árbol con bombillas cálidas; dos impresoras: la de LED con su ticket corto y la de las antiguas, cuyo ticket sube hasta 2,52 m (8,4 veces) con «3,54 €» en la punta; contador «ANTIGUAS» que corre hasta 3,54 € y rótulo «ANTIGUAS: 3,54 €» en el {caja}.
2. **Las condiciones**: calendario de 37 casillas con su número (L M X J V S D; diciembre en turquesa, enero en ámbar) que se encienden del 1 de diciembre al 6 de enero; «CADA DÍA 18 → 24 h», «1 DIC → 6 ENE: 37 DÍAS» y, en el ding, «PRECIO (NOV.) 0,38 €/kWh» y «222 HORAS A 0,38 €/kWh». Nota: «PVPC (Red Eléctrica), media de 18 a 24 h en noviembre de 2026: 0,30 €/kWh; con IVA e impuesto eléctrico, 0,38 €/kWh».
3. **Por los vatios**: dos etiquetas de producto, «100 LED · 5 W» (turquesa) y «100 ANTIGUAS · 42 W» (roja, salta en el ding), con un árbol de cada tipo detrás. Nota del ejemplo y su fuente.
4. **El dato**: ocho árboles LED pequeños caen uno a uno y cada uno apila un bloque de 5 W (contador 5 → 40 W); al lado, la columna roja de 42 W del árbol antiguo y su marca: «1 ANTIGUA > 8 LED».
5. **Día y noche**: el sol y la luna giran detrás del árbol antiguo (la luz de la escena sube y baja); su ticket sigue saliendo (7,11 m en total) con el importe corriendo de 3,54 a 10,00 € en la punta y en el contador; «DÍA Y NOCHE: 10 €». Nota: «888 h a 0,27 €/kWh … Con LED: 1,19 €».
6. **Acción y cierre**: la etiqueta «5 W» («MIRA LOS VATIOS»), el temporizador de enchufe con la rueda de 24 h y el tramo de 18 a 24 en turquesa gira hasta las 24 h («PON UN TEMPORIZADOR») y en el pop hace clic y apaga el árbol; «5 W: CÉNTIMOS · 42 W: EUROS». Cola de 0,8 s: el árbol se vuelve a encender como en el fotograma 0 con «TODA LA NAVIDAD: 0,42 €» (bucle).

## Cuentas (`cuadra()` en el archivo, comprobadas con node el 11/12/2026)

- Días: del 1/12/2026 al 6/1/2027 = 37; horas: 37 × 6 = 222 (día y noche: 888).
- Precio: 298,90 €/MWh = 0,30 €/kWh sin impuestos; × 1,0511269632 × 1,21 = × 1,2719 → **0,3802 ≈ 0,38 €/kWh**. Media del mes: 0,2109 → 0,2682 ≈ 0,27 €/kWh.
- LED: 5 W × 222 h = 1,11 kWh × 0,3802 = 0,4220 → **0,42 €**. Antiguas: 42 W × 222 h = 9,324 kWh × 0,3802 = 3,5446 → **3,54 €** (con el precio redondeado, 0,38, salen las mismas cifras). 42 / 5 = 8,4 («más de ocho veces»).
- 8 × 5 W = 40 W < 42 W < 45 W = 9 × 5 W → «una sola tira antigua gasta más que ocho LED juntas» (y no más que nueve).
- Día y noche: 42 W × 888 h = 37,296 kWh × 0,2682 = 10,002 → **10 €**; LED: 4,44 kWh → 1,19 €.
- Texto: árbol de tres tiras, 1,27 € / 10,63 €; por día, 1 céntimo / 10 céntimos.
- Pantalla: ticket de las antiguas 8,4 veces el de LED (0,30 → 2,52 m); el de día y noche, 2,82 veces el de las antiguas (7,11 m); columna LED de 8 × 5 W.
- Texto de la publicación: 1.707 caracteres (≤ 1.900), 5 hashtags, aviso educativo.

## Texto de la publicación

Está en `TEXTO` del archivo (1.707 caracteres): gancho, tres puntos que no están en el vídeo (la cuenta en kWh, qué precio es y que el de todas las horas es 0,27 €/kWh, el árbol de tres tiras y el día y noche con LED), la acción para hoy con la fórmula (vatios × horas ÷ 1.000 × precio del kWh) y el temporizador de enchufe, una pregunta, «Contenido educativo, no es asesoramiento financiero» y las fuentes. Hashtags: #navidad #lucesdenavidad #facturadelaluz #ahorro #finanzaspersonales (etiquetas.cjs añade #españa al programar).

## Portada (`portadas.json`)

«Luces LED toda la Navidad: 0,42 €» (destacado «0,42 €», turquesa), serie `hacemos-la-cuenta`, fotograma a 6.600 ms con `encuadre_y` 680 (el árbol con bombillas antiguas, su ticket gigante y «ANTIGUAS: 3,54 €»: completa el titular en vez de repetirlo; con 600 asomaban cortados los chips de arriba).

## Producción y medidas (11/12/2026)

- Voz: ElevenLabs (VOZ_ELEVEN), 7 tomas + 1 repetición = unos 594 caracteres (≈ créditos). `revisar-voz.cjs … 2`: frases 1, 2, 3, 4, 6 y 7 a la primera (españa 10/10); la 5 («Así que una sola tira antigua…») salió «latinoamérica 0/10» en la toma 1 y pasó en la 2 (10/10). Su alineación de palabras se rehízo con Whisper «medium» (con «small» casaba 10 de 12 palabras; con «medium», 12 de 12).
- Vídeo final: `out-reels/es-luces-navidad-factura/es/reel.mp4` · 34,1 s · −14,9 LUFS integrados, pico −1,3 dBFS (no hace falta normalizar) · 3,21 palabras/s · arranque: mov3 7,78, quieto3 0,00, mov total 11,10, 5,6 cortes/10 s · tomas viejas 0 · texto con hashtags variados: 1.695 caracteres.
- Gancho, segunda versión: entre 1,45 y 2,5 s, contrapicado con el ticket delante y el árbol detrás y destello en la estrella en «toda la Navidad» (en la primera, de 1 a 2,3 s los fotogramas se parecían demasiado).
