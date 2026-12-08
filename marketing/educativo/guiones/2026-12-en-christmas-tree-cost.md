# This $120 Christmas tree is cheaper than the $80 one

Cuenta: **@finanziapp (EE. UU., inglés de EE. UU., dólares)**. Formato extenso corto: gancho → respuesta → pregunta del espectador → dato que casi nadie sabe (último tercio) → acción para hoy que corta sobre la cifra. Sin marcas, sin tiendas, sin política (no se mencionan los aranceles), sin «follow».
Slug: **`en-christmas-tree-cost`** (comprobado: no existía en publicados.json, cuaderno.json, portadas.json ni reels-voz/) · `pildora3d` · HUD «MONEY, EXPLAINED».
Archivo: **`reels-voz/extenso-arbol-en.js`** · Publicación prevista: **jueves 10-dic-2026, 11:00 NY**.
Fórmula: coste por uso (la de es-reto-07, camiseta vs zapatillas), con árbol natural vs artificial.

## Fuentes (consultadas el 8-dic-2026)

Cada asociación habla por su lado del mercado, y así se dice en pantalla y en el texto.

- **National Christmas Tree Association (NCTA)**, asociación de **productores de árbol natural**. Encuesta anual al consumidor (≈2.000 personas, cada enero):
  «reported paying a median price of **$80** for their tree in **2022**» y «a median price of **$75** for their tree in **2023**» (último dato publicado por la NCTA).
  https://realchristmastrees.org/2023/11/02/what-ncta-wants-everyone-to-know-about-the-farm-grown-christmas-tree-supply-for-2023/ ·
  https://realchristmastrees.org/2024/11/02/what-ncta-wants-everyone-to-know-about-the-farm-grown-christmas-tree-supply-for-2024/
- ABC News, 24-nov-2026: los árboles naturales «starting at about $90»; Real Christmas Tree Board: más del 90 % de los productores no sube el precio mayorista en 2026.
  https://abcnews.com/GMA/Living/prices-real-christmas-trees-expected-stay-steady-holiday/story?id=138386931
- **American Christmas Tree Association (ACTA)**, asociación de **fabricantes de árbol artificial**: «Studies have shown that most artificial Christmas trees are used for an average of **10 years**» y «A well-made artificial tree is typically reused for an average of 10 years». Es una afirmación del sector: se dice «its industry group says».
  https://christmastreeassociation.org/2018-acta-life-cycle-assessment · https://christmastreeassociation.org/resource-hub/artificial-trees-the-smart-choice
- **ACTA, nota del 12-nov-2026** (encuesta Ipsos KnowledgePanel, 23–25 oct 2026, n = 1.017): «**13%** of Americans who display an artificial Christmas tree reuse it for five years, and another **27%** keep it six to ten years»; el 83 % de los hogares con árbol pone uno artificial (78 % solo artificial + 5 % ambos; topline de Ipsos).
  https://christmastreeassociation.org/press-releases/a-meaningful-christmas-doesnt-have-to-cost-more-american-christmas-tree-association-acta-shares-tips-for-celebrating-in-a-challenging-economy ·
  https://www.ipsos.com/sites/default/files/ct/news/documents/2026-10/Annual%20Christmas%20Tree%20Omni%20Topline%20October%202026.pdf (la pregunta de los años «held for future release»: no está en el topline).
- **Análisis de ciclo de vida**, «Comparative LCA of the Environmental Impacts of Real Christmas and Artificial Christmas Trees», **WAP Sustainability Consulting**, versión pública 2018, revisión crítica marzo 2018. «The American Christmas Tree Association (ACTA) **commissioned** this comparative LCA study.» «the breakeven point between the two trees is **4.7 years**» (todas las categorías y finales de vida, lo más conservador). Matiz del mismo estudio: solo en gases de efecto invernadero, 4 años si el natural se composta, 3 si se incinera y **nunca** si va al vertedero (su huella sale negativa). https://christmastreeassociation.org/s/2018-ACTA.pdf
- **Precios del vídeo = EJEMPLOS** (rotulados): natural $80 (en el rango NCTA $75–80 y «desde $90» de 2026), artificial $120 y $400. **No hay** una media reciente y seria del precio del artificial: la ACTA no la publica; la NCTA dio $107 en 2017 (PBS, 2018); Finder (comparador) da $122.76 en 2024 y $126.20 previstos en 2025 «a partir de datos de la NCTA», pero es una previsión de un tercero y no se usa como dato.

## Gancho visual, de 0 a 3 s

Sin sonido: dos árboles caen del cielo, el natural con etiqueta roja «$80», el artificial con «$120». Cada año cae un natural nuevo con su «$80» (la etiqueta se repite) mientras el chip del artificial divide: $120 → $60 → $40 … → $12 en el año 10. Se cruzan en el año 2.

| Tiempo | Qué se ve | Cámara | Rótulo |
|---|---|---|---|
| 0,0 s | Natural (año 1) cayendo y artificial cayendo; chips «REAL · PER SEASON $80» y «FAKE · YEAR 1 $120». | Dolly hacia dentro. | «$120 TREE < $80 TREE?» |
| 0,3–0,5 s | Aterrizan con rebote; etiquetas 3D «$80» y «$120» saltan. | Sacudida. | — |
| 0,95 s | Cae el natural del año 2 con otro «$80»; el artificial pasa a «$60», destello turquesa. | — | «YEAR 2: $60 < $80» |
| 1,3–2,6 s | Años 3–6: la fila de naturales crece hacia atrás; $40, $30, $24, $20. | Órbita. | — |
| 2,6–3,4 s | Años 7–10: diez naturales contra un artificial; $17 … $12. | Grúa. | «10 YEARS: $12 vs $80» |
| ≈3,4 s («Count the years») | Primer plano del artificial con «$12». | Órbita corta. | pop |

## Guion final

```js
[0, 'This *$120* Christmas tree is cheaper than the *$80* one. §{pop}Count the years.'],                     // GANCHO
[1, 'The real one, you buy every December: §$80, §$160, §{tic}$240. §The fake one, you pay once. §{ding}By year two, it\'s ahead.'], // RESPUESTA
[2, 'So how long does a fake tree really last?'],                                                              // PREGUNTA
[3, 'Its industry group says *ten years*, on average. §That\'s *$12 a season*, §against *$80*.'],              // DATO
[4, 'The catch: §a *$400* tree needs *five Christmases* to break even. §{caja}And the industry\'s own study says it needs about *five years* to beat a real tree\'s footprint.'], // EL GIRO (último tercio)
[5, 'Before you buy, divide the price by the years you\'ll use it. §{pop}Ten years at $120: *$12* a season.'] // ACCIÓN + CIERRE sobre la cifra
```

«the industry's own study» = el LCA que encargó la ACTA (asociación de fabricantes de artificial) a WAP Sustainability; en pantalla: «LCA commissioned by the American Christmas Tree Association · WAP Sustainability, 2018 · break-even 4.7 yrs». «about five years» = 4,7.

## Escenas

0 gancho (tabla de arriba) · 1 tres naturales caen en las marcas con el total rojo $80/$160/$240 y franjas en el suelo (1 m = $100); el artificial «$120» con franja turquesa; en el ding «YEAR 2: $160 > $120» · 2 el artificial gira solo, el maniquí turquesa llega, «? YEARS» / «HOW MANY YEARS WILL IT LAST?» · 3 diez bloques-año se encienden; la etiqueta «$120» se parte en diez «$12»; cae un natural con «$80»; chip «INDUSTRY CLAIM ~10 YEARS» y nota ACTA · 4 artificial grande ámbar «$400 EXAMPLE»; caen cinco naturales ($80…$400) y lo igualan: «5 CHRISTMASES TO BREAK EVEN»; en {caja} cinco bloques ámbar y «INDUSTRY STUDY: ~5 YEARS · TO BEAT A REAL TREE'S FOOTPRINT» con la nota del LCA · 5 «$120 ÷ 10 YEARS» → en el pop «$12 A SEASON»; corte seco.

## Cuentas (cuadra(), comprobadas con node el 8-dic-2026; están en la cabecera del Reel)

80/160/240 acumulado · año 2: 160 > 120 · equilibrio 120/80 = 1,5 → 2.ª temporada · 120/10 = 12 · 120/2 = 60 · 10 años natural = 800; diferencia 680; por temporada 80 − 12 = 68 · 400/80 = 5; en el año 4, 320 < 400 · 400/10 = 40 · round(4,7) = 5 · 13 + 27 = 40 % · pantalla: 120/60/40/30/24/20/17/15/13/12 (redondeo de 120/n), cruce en el año 2 antes de 1 s.

## Texto de la publicación

Está en `TEXTO` del Reel (≤ 1.900 caracteres, 4 hashtags, primera línea = gancho, «Educational only, not financial advice», fuentes al final, precios rotulados como ejemplo, «move it to savings» como educación general sin productos).

## Portada

portadas.json: «This $120 tree is cheaper than the $80 one», destacado «$120», turquesa, fotograma 3,6 s (diez naturales contra el artificial con «$12»).

## Lo que no se ha podido comprobar

- Precio medio 2025/2026 del árbol natural y del artificial con fuente primaria: la NCTA no ha publicado su encuesta de 2024 ni de 2025 en su web; por eso los precios son ejemplos rotulados.
- La media de «10 años» es una afirmación de la ACTA («studies have shown») sin estudio citado; la distribución completa de su encuesta de 2026 no es pública (solo 13 % y 27 %).
