# «Alquilar es tirar el dinero»: comprar también tira

Cuenta: @finanziapp.es (España, español de España, euros). Extenso **polémico pero honesto**: desmonta con números una frase que todo el mundo repite. La polémica está en la idea; sin personas, partidos, gobiernos ni leyes de vivienda; sin marcas; sin pedir que te sigan ni anunciar el siguiente vídeo.
Slug: **`es-alquilar-tirar-dinero`** (comprobado con grep el 8/12/2026: no estaba en publicados.json, cuaderno.json, portadas.json ni reels-voz/) · `pildora3d` · archivo `reels-voz/extenso-alquiler-es.js`.
HUD: «HACEMOS LA CUENTA» y el reloj. `cola: 0.8`, `corte2d: 'seco'`. Voz: VOZ_NARRADOR (Charon, peninsular) a su tempo de serie 1,2 (con 1,08 la primera toma salió a 56 s).
Publicación prevista: **sábado 12/12/2026, hacia las 12:00 de Madrid**.

## Fuentes (consultadas el 8/12/2026)

| Dato | Fuente | URL |
|---|---|---|
| **Tipo medio de las hipotecas nuevas sobre viviendas: 3,05 %** (fijo 3,06; variable 3,04), septiembre de 2026, provisional. Plazo medio: 25 años. 46.469 hipotecas por 8.287.835 miles de € → 178.352 € de media. | INE, Estadística de Hipotecas (HPT), tablas 24457, 24458 y 13896 (API Tempus; la nota de prensa H0926 da las mismas cifras según la búsqueda, pero www.ine.es devolvía 503 desde aquí) | https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/24457?nult=2 · https://www.ine.es/dyngs/Prensa/H0926.htm |
| **Valor tasado medio de la vivienda libre: 2.355 €/m²** (2.º trim. 2026, Ministerio de Vivienda y Agenda Urbana). 85 m² × 2.355 = 200.175 € → ejemplo de 200.000 €. | Banco de España, Síntesis de indicadores 1.5 «Indicadores del mercado inmobiliario», 3/12/2026 (la web del Ministerio devolvía 503/404) | https://www.bde.es/webbe/es/estadisticas/compartido/datos/pdf/si_1_5.pdf |
| **Bono del Estado a 10 años: 3,8 %** (nov. 2026) → coste de oportunidad de la entrada y los gastos. Tipo de los nuevos préstamos para vivienda (BdE): 3,1 % en oct. 2026 (coherente con el 3,05 % del INE). | Misma síntesis del BdE | ídem |
| **Rentabilidad bruta por alquiler (BdE): 2,8 %** (III-2026). NO se usa como alquiler del ejemplo: según la nota metodológica sale de una encuesta de 2006 actualizada con el IPC de alquileres, que recoge sobre todo contratos antiguos y va por detrás de los nuevos. | BdE, nota metodológica s15 | https://www.bde.es/webbe/es/estadisticas/compartido/docs/s15-nm.pdf |
| **Regla del 5 %** (orientativa): coste irrecuperable ≈ 1 % impuesto sobre la propiedad + 1 % mantenimiento + 3 % coste del capital. Si el alquiler anual es mayor que ≈5 % del precio, comprar suele compensar; si es menor, alquilar. | Ben Felix (PWL Capital), «Renting vs. Buying a Home: The 5% Rule», 2020 (vídeo; no se reabrió hoy) | — |

**No hay fuente oficial única del alquiler medio de un contrato nuevo en España.** El INE (IPVA, IRAV) publica índices, no niveles; el BdE da el 2,8 % de arriba (stock); los portales privados dan 6–7 % del precio para anuncios nuevos (no se usan como fuente). Por eso el alquiler del ejemplo es **900 €/mes (5,4 % del precio), rotulado EJEMPLO**, entre los dos extremos.

**Ejemplos rotulados (no estadística):** IBI 400 €/año (el recibo depende del municipio; no hay media oficial nacional de vivienda a mano), comunidad 70 €/mes, seguro 250 €/año, mantenimiento 0,5 % del precio (1.000 €/año), gastos de compra 10 % (ITP de segunda mano, que fija cada comunidad, + notaría, registro, gestoría y tasación; el cuadro de Hacienda «Tributación autonómica 2026» no se pudo abrir desde aquí).

## Cuentas (comprobadas con `cuadra()` en el archivo)

- Préstamo 160.000 € (80 %), 3,05 %, 25 años → cuota **763 €/mes**. Primer año: **4.820 €** de intereses y 4.335 € de capital (media 402 + 361 = 763).
- Coste perdido comprando, año 1, sin gastos de compra: 4.820 + 400 + 840 + 250 + 1.000 + 2.280 (60.000 × 3,8 %) = **9.590 €** (4,8 % del precio).
- Alquiler: 900 × 12 = **10.800 €** (5,4 %). Regla del 5 %: 10.000 €. 10.800 > 10.000 → «comprar suele compensar», y la cuenta lo confirma (9.590 < 10.800)…
- …hasta que sumas los **20.000 €** de gastos de compra: repartidos en 10 años, 9.590 + 2.000 = 11.590 € > 10.800. Ese es el giro honesto: depende de cuánto te quedes.
- Lo que el vídeo **no** modela (y lo dice el texto: «tu ciudad, tu tipo y los años que te quedes lo cambian»): revalorización o caída del piso, subidas del alquiler, deducciones, que los intereses bajan cada año.

## Gancho, medio segundo a medio segundo (sin sonido)

- 0,0 s: recibo «ALQUILER · 10.800 € · AL AÑO» ya cayendo, grande, sobre una papelera de rejilla. Rótulo «ALQUILAR · ¿TIRAR EL DINERO?».
- 0,45 s: entra en la papelera: destello rojo, temblor, la cámara baja con él. Aparece «10.800 €» encima.
- 1,3–1,55 s: latigazo a la papelera de al lado («COMPRAR»); rótulo «Y COMPRAR · TAMBIÉN».
- 1,6–2,9 s: caen uno tras otro INTERESES 4.820 €, IBI 400, COMUNIDAD 840, SEGURO 250, MANTENIMIENTO 1.000 y SIN RENDIR 2.280; el contador sube 4.820 → 9.590.
- En «Pero quien compra»: plano de las dos papeleras con 10.800 € y 9.590 €; rótulo «AL AÑO · EJEMPLO: ALQUILAR 10.800 € / COMPRAR 9.590 €» y nota «sin contar los gastos de compra».

## Guion (voz)

0. «Alquilar es tirar el dinero»: 10.800 euros al año, a la papelera. Pero quien compra ese mismo piso tira 9.590. — gancho
1. Ejemplo en España: piso de 200.000 euros e hipoteca al 3,05 %, la media de las nuevas. El primer año, 4.820 euros de intereses. — respuesta
2. Súmale el IBI, la comunidad, el seguro, el mantenimiento y lo que no rinden los 60.000 euros de entrada y gastos. — dato
3. ¿Y la cuota? 763 euros al mes, menos que el alquiler. Pero 361 son capital: eso no lo tiras, lo ahorras. — la pregunta del espectador / mito
4. Regla orientativa: si un año de alquiler pasa del 5 % del precio, comprar suele compensar. Aquí, 10.800 frente a 10.000. — regla (marcada como orientativa)
5. Lo que casi nadie suma: comprar cuesta unos 20.000 euros en impuestos y notaría. Si vendes pronto, no vuelven. — el dato del último tercio (giro)
6. Hoy, suma tu coste perdido real, no la cuota. ¿Alquilar es tirar el dinero? Haz la cuenta. — acción + cierre repetible

## Escenas

0. Dos papeleras, recibos que caen (gancho de arriba).
1. Piso de 100 bloques (W.casa): el tejado (20 bloques = 20 %) se enciende turquesa: la entrada. El recibo de intereses sale de la casa a la papelera.
2. Primer plano de la papelera del que compra: caen IBI, COMUNIDAD, SEGURO, MANTENIMIENTO; pila de monedas «60.000 €» y el recibo ámbar «SIN RENDIR 2.280 €». Contador hasta 9.590 €.
3. Recibo «CUOTA 763 € AL MES» que se parte: INTERESES 402 € a la papelera, CAPITAL 361 € vuelve a la casa y enciende 2 bloques más (≈2,2 %).
4. La casa: 5 bloques (5 %) salen en ámbar con «5 % = 10.000 €»; a su lado el recibo del alquiler 10.800 €.
5. Recibo gigante «IMPUESTOS Y NOTARÍA 20.000 € AL COMPRAR» cae en la papelera, que rebosa.
6. Las dos papeleras con sus totales (10.800 € / 9.590 € + 20.000 € al comprar); el recibo de la cuota cae entre las dos con un «NO». Cola: el fotograma 0.

## Texto de la publicación

En `TEXTO` de `reels-voz/extenso-alquiler-es.js` (1.671 caracteres; `cuadra` ≤ 1.900): gancho, cuentas del ejemplo, la cuota no se compara, regla del 5 % como aproximación, acción para hoy, «Contenido educativo, no es asesoramiento financiero», ejemplos señalados y fuentes al final.

## Portada

`portadas.json` → «Alquilar: 10.800 €. Comprar: 9.590 €» · destacado «9.590 €» · rojo · hacemos-la-cuenta · fotograma de las dos papeleras con los contadores.

## Verificación escéptica

- El «tira 9.590» del gancho incluye 2.280 € que no se pagan sino que se dejan de ganar (coste de oportunidad): la voz lo dice en la escena 2 («lo que no rinden»).
- 9.590 € no incluye los gastos de compra: el gancho lo dice en la nota y la escena 5 los suma.
- No se dice que alquilar sea mejor ni peor: el cierre es «haz la cuenta».
- El 3,05 % es de hipotecas inscritas en septiembre (escrituradas antes); el BdE da 3,1 % para octubre: coherente.
