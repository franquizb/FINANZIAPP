# $27 to light this house all season, or $3

Cuenta: **@finanziapp (EE. UU., inglés de EE. UU., dólares)**. Formato extenso corto: gancho → respuesta → la cuenta → pregunta del espectador → dato que casi nadie sabe (último tercio) → acción para hoy que corta sobre la cifra. Sin marcas, sin tiendas, sin política, sin «follow».
Slug: **`en-christmas-lights-cost`** (comprobado el 11-dic: no existía en publicados.json, cuaderno.json, portadas.json ni reels-voz/) · `pildora3d` · HUD «MONEY, EXPLAINED».
Archivo: **`reels-voz/extenso-luces-en.js`** · Publicación prevista: **domingo 13-dic-2026, 11:00 NY**.
Voz: **ElevenLabs «Jon»** (`VOZ_ELEVEN`, sin tocar sus ajustes). Guion cerrado antes de generar la voz: 108 palabras habladas, 574 caracteres.

## Fuentes (consultadas el 11-dic-2026)

- **Precio de la electricidad**: U.S. Energy Information Administration (EIA), *Electric Power Monthly*, **Table 5.3** «Average Price of Electricity to Ultimate Customers», sector residencial, **septiembre de 2026 = 18,17 ¢/kWh** (provisional). Es el último mes publicado: «Data for September 2026 · Release Date: November 24, 2026 · Next Release Date: December 23, 2026» (el 13-dic sigue siendo el último). Contexto en la misma tabla: acumulado 2026 18,19; 12 meses hasta septiembre 18,05; septiembre de 2025 18,05.
  https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_03 (y la hoja https://www.eia.gov/electricity/monthly/xls/table_5_03.xlsx, que da lo mismo).
- **Potencia de las tiras**: U.S. Department of Energy (Building Technologies Program, EERE), *Energy Savings Estimates of Light Emitting Diodes in Niche Lighting Applications*, Navigant Consulting, septiembre de 2008 (revisado en octubre de 2008), **Table 2-10** «Conventional and LED Holiday Light Lamp Average Wattage» (vatios por tira): miniatura e «icicle» (100 bombillas) **42 W incandescente frente a 5,0 W LED**; **C-9** (25 bombillas) **175 W frente a 2,5 W**; C-7 100 W frente a 2,5 W. El mismo informe: «users who wanted to control the energy consumption would… use timers to regulate on-time».
  https://www1.eere.energy.gov/buildings/publications/pdfs/ssl/nichefinalreport_october2008.pdf
- **Comprobación cruzada (DOE Energy Saver)**: la página «LED Lighting» de Energy Saver (copia archivada de diciembre de 2016; la página ya no está en energy.gov) daba, para un árbol de 6 pies 12 h al día durante 40 días a 0,119 $/kWh, **10,00 $ con C-9 incandescentes y 0,27 $ con C-9 LED**: 10 $ = 175 W × 480 h × 0,119 $ exactos, los mismos 175 W. El blog del DOE «How Do Holiday Lights Work?» (16-dic-2015) repite «$0.27… compared to $10». ENERGY STAR: las tiras certificadas usan «approximately 92% less energy than conventional incandescent light strings».
  https://webarchive.library.unt.edu/web/20161227070510/https://energy.gov/energysaver/led-lighting · https://www.energy.gov/articles/how-do-holiday-lights-work · https://www.energystar.gov/products/decorative_light_strings
- **Lo que es EJEMPLO (rotulado)**: la casa con 15 tiras de 100 minis, 6 horas por noche y 40 noches (del Día de Acción de Gracias, jueves 26-nov-2026, al 4-ene-2027; hasta Reyes serían 42). La etiqueta de vatios del enchufe («120V 60Hz 1.46A 175W») es genérica, sin marca.
- **Lo que NO se dice**: el inflable gigante del jardín. Solo hay blogs de compañías eléctricas (150–200 W, «a large inflatable snow globe… about 150 watts») y un artículo de prensa (200 W); ninguna fuente primaria con potencia típica medida, así que no entra ni en la voz ni en el texto.

## Gancho visual, de 0 a 3 s (hoja sin sonido)

Objeto cotidiano: **una casa que se enciende con luces de Navidad** y el **contador de la factura** encima que sube a «$27.47» antes de 0,6 s; en el {pop} las mismas 15 tiras pasan a LED y el contador baja a «$3.27».

| Tiempo | Qué se ve | Cámara | Rótulo |
|---|---|---|---|
| 0,0 s | Casa de noche con 6 tiras ya encendidas (tejado, aleros, esquinas), luz cálida; contador rojo «OLD BULBS · 6 H × 40 NIGHTS $12.06» subiendo. | Órbita hacia la derecha acercándose. | «$27 OR $3?» |
| 0,1–0,55 s | Se encienden puerta, ventanas, arbustos, árbol y camino; el contador llega a **$27.47** y late. | Órbita. | — |
| 0,55 s → {pop} (≤ 2,4 s) | La casa cálida gira con el árbol en paralaje. | Órbita continua. | — |
| {pop} «or $3» (≤ 2,4 s) | Destello: todas las bombillas pasan a LED (frías, nítidas), la casa se enfría y el contador baja a **$3.27** en turquesa. | Corte a órbita hacia la izquierda. | «SAME HOUSE, LED BULBS» |
| «Same fifteen strings» | Etiquetas 1–15 saltan una por tira. | Grúa. | «15 STRINGS OF MINI LIGHTS» |
| «just different bulbs» | Dos bombillas gigantes giran: incandescente (cristal cálido) «OLD» y LED (lente facetada) «LED». | Órbita corta. | «JUST DIFFERENT BULBS» |

## Guion final (cerrado antes de la voz)

```js
[0, '*$27* to light this house all season, §{pop}or *$3*. §Same fifteen strings, §just different bulbs.'],                 // GANCHO
[1, 'An old string of mini lights uses about *42 watts*. §{tic}An LED string, about *5*.'],                                   // RESPUESTA
[2, 'Six hours a night for 40 nights, §at about *18 cents* a kilowatt-hour, §{ding}that\'s *{{$1.83|a dollar eighty-three}}* a string, §against *22 cents*.'], // LA CUENTA
[3, 'So which lights really run up the bill?'],                                                                                 // PREGUNTA
[4, 'The old big bulbs. §One string uses *175 watts*, §as much as *35* LED strings. §{caja}More than all fifteen LED strings combined.'], // EL DATO
[5, 'Check the watt label by the plug, §and put them on a timer. §One string of old big bulbs, all season: §{pop}*{{$7.63|seven dollars and sixty-three cents}}*.'] // ACCIÓN + CIERRE
```

Las dos cifras con céntimos van escritas como se dicen (`{{subtítulo|voz}}`) para que la voz no las lea raras; los subtítulos enseñan «$1.83» y «$7.63». Después de generar la voz solo se movieron marcas § de la última frase (no cambian la toma: la clave de la caché es el texto que se lee).

## Escenas

0 gancho (tabla de arriba) · 1 una tira antigua cuelga delante de una columna roja que sube a 42 W (1 m = 25 W); en el {tic}, la tira LED y su columna turquesa de 5 W; chips «OLD STRING · 100 MINIS 42 W» / «LED STRING 5 W», «LED: ABOUT 88% LESS POWER» y la nota del DOE · 2 un calendario de 40 noches (8 × 5) se enciende noche a noche con el contador «N NIGHTS»; entra «U.S. AVG · EIA 18.17¢/kWh»; en el {ding}, dos tiras con su factura «$1.83» y «22¢» · 3 la casa LED; el maniquí turquesa sube por el camino y mira el tejado; «?» y «WHICH LIGHTS COST THE MOST?» · 4 una tira C9 antigua (25 bombillas grandes de colores) cuelga en el porche: «1 OLD C9 STRING 175 W»; se encienden 35 tiras LED en el césped (7 × 5) con el contador «×35» y «1 OLD STRING = 35 LED STRINGS»; en {caja}, dos columnas (1 m = 4 $): «$7.63» contra «$3.27» y «$7.63 > ALL 15 LED $3.27» · 5 primer plano de la etiqueta «175W» junto al enchufe; el enchufe entra en un temporizador «6 H» y la rueda gira; en el {pop}, «$7.63 · 1 OLD STRING · ALL SEASON» en grande; corte seco.

## Cuentas (cuadra(), comprobadas con node el 11-dic-2026; están en la cabecera del Reel)

6 h × 40 noches = 240 h · kWh por tira: 42 W → 10,08; 5 W → 1,2; 175 W → 42 · a 18,17 ¢: **1,83 $** (mini incandescente), **0,22 $** (LED), **7,63 $** (C9) · 15 tiras: **27,47 $** frente a **3,27 $** (630 W frente a 75 W); la voz dice «$27» y «$3» (sin los céntimos) · 175/5 = **35** tiras LED · 175 W > 75 W y 7,63 $ > 3,27 $ (2,3 veces) · ahorro por tira mini 1,61 $ · LED −88 % (42 → 5 W) · toda la noche (12 h): 54,95 $ y 6,54 $ (el doble) · Energy Saver: 175 W × 480 h × 0,119 $ = 10,00 $ · 26-nov-2026 (jueves) → 4-ene-2027 = 40 noches · pantalla: 6 tiras ya encendidas en el fotograma 0 (contador 12,06 $), las 15 a los 0,55 s (27,47 $), cuadrícula de 7 × 5 = 35.

## Texto de la publicación

Está en `TEXTO` del Reel (≤ 1.900 caracteres, 4 hashtags, primera línea = gancho, la fórmula vatios × horas ÷ 1.000 × precio, «toda la noche = el doble», «Educational only, not financial advice», fuentes al final; casa y etiqueta rotuladas como ejemplo; «move it to savings» como educación general sin productos).

## Portada

portadas.json: «$27 to light this house, or $3», destacado «$27», rojo, fotograma 0,6 s (la casa encendida con el contador en «$27.47» y «$27 OR $3?»), `encuadre_y` 670 (el titular tapa el contador). Archivo: `out-reels/en-christmas-lights-cost/en/portada-diseno.jpg`.

## Producción (11-dic-2026)

- Voz ElevenLabs «Jon»: 6 tomas nuevas, 574 caracteres; `revisar-voz.cjs … en 2`: las 6 pasan a la primera (0 repeticiones). Comprobación aparte con Gemini: dice «twenty-seven dollars», «a dollar eighty-three», «twenty-two cents» y «seven dollars and sixty-three cents» (Whisper small escribe «$27,000» en la 1.ª frase: es un fallo de formato de Whisper; medium y Gemini oyen «dollars»).
- Vídeo: `out-reels/en-christmas-lights-cost/en/reel.mp4`, **37,7 s**, **−13,9 LUFS** (pico −1,3 dBFS, sin normalizar), ritmo **2,93 palabras/s**, arranque.py **mov3 8,43 · quieto3 0,00 · 3,2 cortes/10 s · mov total 10,28**, tomas viejas 0, texto 1.295 caracteres con 5 hashtags tras `etiquetas.cjs`.
- Para llegar a mov total ≥ 10 y 3 cortes/10 s: órbitas en lugar de travellings lentos, el cambio a LED es un corte de verdad (otro ángulo + destello), la tira LED se enciende en el {tic} y el calendario ya está encendiéndose en el corte.

## Lo que no se ha podido comprobar

- No hay una cifra oficial del DOE más reciente que la de 2008 para la potencia típica de una tira; las LED de hoy rondan esos 5 W y las incandescentes minis de 100 los 40–42 W, pero varía según el producto (por eso «about» y «wattages vary by product» en el texto).
- La potencia típica de los inflables (no se usa).
