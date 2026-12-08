# All twelve days of gifts: $52,983

Cuenta: **@finanziapp (EE. UU., inglés de EE. UU., dólares)**. Formato extenso corto: gancho → respuesta → pregunta del espectador → dato que casi nadie sabe (último tercio) → acción para hoy que corta sobre la cifra. Sin marcas ni tiendas en pantalla, sin política, sin «follow».
Slug: **`en-twelve-days-cost`** (comprobado el 8-dic: no existía en publicados.json, cuaderno.json, portadas.json ni reels-voz/) · `pildora3d` · HUD «MONEY, EXPLAINED».
Archivo: **`reels-voz/extenso-doce-dias-en.js`** · Publicación prevista: **viernes 11-dic-2026, 11:00 NY**.
Modelo: la mesa de Acción de Gracias (en-thanksgiving-dinner): los objetos caen con su etiqueta y un contador sube hasta el total.

## Fuentes (consultadas el 8-dic-2026)

El banco se nombra solo como fuente (al final del texto); en el vídeo, «a bank's yearly index».

- **Nota de prensa de PNC**, «PNC's 2026 Christmas Price Index: Holiday Inflation Cools, but the Band Gets a Raise», PITTSBURGH, Dec. 1, 2026 /PRNewswire/ (43.ª edición). Leída en el texto íntegro de PR Newswire que reproducen Webull y Finviz (la página de prnewswire.com no salió en la búsqueda):
  https://www.webull.com/news/16018285593568256 · https://finviz.com/news/428335/pncs-2026-christmas-price-index-holiday-inflation-cools-but-the-band-gets-a-raise
  - Tabla tradicional 2025 → 2026: perdiz y peral 420,18 → 430,18 (+2,4 %; perdiz 20,18 sin cambio, peral 400 → 410, +2,5 %) · tórtolas 750 = · gallinas 346,50 → 360 (+3,9 %) · pájaros 599,96 = · anillos 1.649,90 = · ocas 930 = · cisnes 13.125 → 13.387,50 (+2,0 %) · criadas 151,60 (reexpresado) → 156,16 (+3,0 %) · damas 8.856,88 → 9.193,44 (+3,8 %) · señores 16.836,14 → 17.000 (+1,0 %) · gaiteros 3.797,48 → 4.076,10 (+7,3 %) · tamborileros 4.106,08 → 4.450 (+8,4 %, la mayor).
  - Total 51.569,72 → **52.983,24 (+2,7 %)** · «True Cost of Christmas» (364 regalos) 219.010,98 → **223.602,76 (+2,1 %)** · núcleo sin cisnes +3,0 %.
  - «Together, performer costs rose **3.3%**, while the cost of physical goods increased a more modest **1.6%**.» IPC (BLS) de septiembre 3,7 %.
  - Metodología: las criadas se calculan ahora con el crecimiento salarial agrícola del USDA en lugar del salario mínimo federal; 2025 reexpresado (total publicado en 2025: 51.476,12; la diferencia de 93,60 son las criadas, 58,00 → 151,60).
- **PNC Insights**, «The Cost of Christmas Rises in PNC's 2026 Index», 1-dic-2026 (mismas cifras; cita del CIO: «Goods are having a silent night, while labor-intensive services are still making plenty of noise»; atribuye la subida al crecimiento salarial de artistas y mano de obra cualificada).
  https://www.pnc.com/insights/wealth-management/markets-economy/the-cost-of-christmas-rises-in-pncs-2026-index.html
- **Página del índice de PNC** (precios 2026 de los 12 regalos, iguales a la nota): https://www.pnc.com/en/about-pnc/topics/pnc-christmas-price-index.html

## Gancho visual, de 0 a 3 s

Sin sonido: un peral con su perdiz cae del cielo sobre un pedestal y salta su etiqueta «$430.18»; los otros 11 regalos (tórtolas, gallinas, pájaros, anillos de oro, ocas, cisnes, criadas, damas que bailan, señores que saltan, gaiteros, tamborileros) llueven uno tras otro sobre una cuadrícula de 12 pedestales, cada uno con su etiqueta, mientras el chip TOTAL sube sin parar hasta **$52,983.24**.

| Tiempo | Qué se ve | Cámara | Rótulo |
|---|---|---|---|
| 0,0 s | Peral cayendo (y las tórtolas detrás); chips «12 DAYS OF GIFTS 2026» y «TOTAL» corriendo. | Dolly hacia atrás y arriba desde el peral. | — |
| 0,30 s | El peral aterriza con rebote; etiqueta «$430.18». | Sacudida. | «DAY 1: $430.18» |
| 0,42–1,76 s | Caen los otros 11 cada 0,12–0,16 s; los cisnes ($13,387.50) y los señores ($17,000) hacen saltar el contador. | Órbita amplia desde 1,0 s. | — |
| 1,76 s | Último regalo (tamborileros): contador en $52,983.24, destello. | Cenital girando desde 2,0 s. | — |
| ≈2,6 s ({pop} «All twelve days») | Vista de los 12 con etiquetas. | Órbita de frente. | «ALL 12 GIFTS: $52,983» |

## Guion final

```js
[0, 'A partridge in a pear tree: *$430*. §{pop}All twelve days of gifts: *$52,983*.'],                         // GANCHO
[1, 'That\'s a bank\'s yearly index, up *2.7%*. §Count every gift each time the song repeats it, §{ding}and it\'s *364 gifts*: *$223,603*.'], // RESPUESTA
[2, 'So what got pricier: §the birds, §or the people?'],                                                          // PREGUNTA
[3, 'The people. §Drummers are up *8.4%*, §pipers *7.3%*. §{tic}The gold rings? *Flat*.'],                        // DATO
[4, 'The performers rose *3.3%*, §the goods only *1.6%*, §{caja}and the people are *two-thirds* of the bill. §The index\'s point: services are rising faster than things.'], // GIRO (último tercio)
[5, 'So set one total cap for all your gifts before you shop. §Even true love needed one: §{pop}*$52,983*.']    // ACCIÓN + CIERRE sobre la cifra
```

Redondeos en voz: $430 = 430,18 · $52,983 = 52.983,24 (truncado, en pantalla con céntimos) · $223,603 = 223.602,76 · «two-thirds» = 65,8 %.
«services are rising faster than things» se apoya en el 3,3 % frente al 1,6 % del índice y en la cita del CIO; se presenta como la lectura del índice («The index's point»), no como un dato del IPC.

## Escenas

0 gancho (tabla de arriba) · 1 chip «2025 $51,570 → 2026 $52,983» y «UP 2.7%»; en «Count» sube en cada pedestal una columna de cristal con «×12 … ×1» (veces que la canción repite ese regalo); en {ding} se vuelven ámbar y el chip «EVERY REPEAT» rueda hasta $223,602.76: «364 GIFTS: $223,603»; nota de la reexpresión de 2025 · 2 el maniquí turquesa pasa por delante; en «the birds» se encienden en blanco los pedestales de aves, en «or the people?» en ámbar los de artistas · 3 aros rojos en los artistas; primer plano de los tamborileros «+8.4%», de los gaiteros «+7.3%» y en {tic} los anillos dejan de girar: «GOLD RINGS: FLAT» · 4 cenital: chips «PEOPLE +3.3%» (rojo) y «GOODS +1.6%» (gris); en {caja} barra 66 % roja / 34 % gris en el borde: «PEOPLE = 2/3 OF THE BILL · $34,876 OF $52,983»; luego «SERVICES RISE FASTER THAN THINGS» · 5 baja un techo turquesa «GIFT CAP» sobre los regalos y llega el maniquí: «ONE GIFT CAP · BEFORE YOU SHOP»; en {pop} «$52,983» en rojo y corte seco.

## Cuentas (cuadra(), comprobadas con node el 8-dic-2026; están en la cabecera del Reel)

Suma de los 12 = 52.983,24 y 51.569,72 (+2,7 %) · «true cost» Σ precio × (13 − día) = 223.602,76 y 219.010,98 (+2,1 %) · Σ día × (13 − día) = 364 · artistas (5) 34.875,70 vs 33.748,18 = +3,3 % · cosas (7) 18.107,54 vs 17.821,54 = +1,6 % · artistas / total = 65,8 % ≈ 2/3 · artistas = 80 % de la subida de 1.413,52 · núcleo sin cisnes 39.595,74 (+3,0 %) · % de cada regalo 2,4/0/3,9/0/0/0/2/3/3,8/1/7,3/8,4 (máximo, tamborileros 8,4) · 51.476,12 + (151,60 − 58,00) = 51.569,72 · pantalla: 2 regalos cayendo en el fotograma 0, el peral aterriza a 0,30 s, contador final = total, etiquetas, ×12…×1, barra 0,66.

## Texto de la publicación

Está en `TEXTO` del Reel (≈1.200 caracteres, 4 hashtags, primera línea = gancho, «Educational only, not financial advice», fuente al final; nombra al banco solo como fuente).

## Portada

portadas.json: «All 12 days of gifts: $52,983», destacado «$52,983», rojo, fotograma 3,3 s (los 12 regalos con etiquetas, el peral delante y «ALL 12 GIFTS: $52,983»).

## Producción (8-dic-2026)

Voz VOZ_NARRADOR (Iapetus): con tempo 1,17 salió a 2,50 palabras/s (44,0 s); con 1,24 (mismas tomas, solo atempo) 2,65 palabras/s y 41,7 s. revisar-voz: las 6 tomas correctas a la primera; tomas viejas 0. Volumen −14,7 LUFS (sin normalizar). arranque.py: quieto3 0,00 · mov3 12,88 · mov total 17,30 · 5,0 cortes/10 s.

## Lo que no se ha podido comprobar

- La página de la nota en prnewswire.com no salió en la búsqueda ni se pudo descargar pnc.com con curl (la conexión se corta); la nota se leyó en su reproducción íntegra (Webull, Finviz) y las cifras coinciden con las dos páginas de pnc.com leídas con el lector web.
- El índice no desglosa «servicios» frente a «bienes» de toda la economía: el 3,3 % frente al 1,6 % es de sus 12 regalos; la frase general es la lectura del propio índice.
