# Manual para agentes (producción y revisión de Reels)

Lo leen los agentes que lanza la sesión supervisora. El supervisor decide el tema, el guion final y **es el único que
publica o programa**. Tú produces, compruebas y entregas un informe.

## Reglas que no se saltan

- No publiques, programes, despliegues ni toques credenciales. No hagas commit ni push: deja los cambios en el árbol y dilo.
- Cada dato lleva su fuente en la cabecera del archivo y cada cuenta se comprueba con `cuadra()` (`reels/_comun.js`).
  Los ejemplos inventados se presentan como ejemplos («si cobras 1.600…»), nunca como estadística.
- Español de España (cuenta `es`) o inglés de EE. UU. (cuenta `en`): son dos cuentas distintas, no traducciones.
  En EE. UU., ahorrar e invertir van juntos (ver ESTRATEGIA.md): un vídeo de ahorro para `en` explica también dónde
  crece ese dinero, como educación general, sin productos ni marcas ni promesas de rentabilidad.
  En la cuenta `es` tiene que notarse que es España en el gancho o en el texto de la publicación («en España», euros,
  Hacienda, la nómina, el súper de aquí): sin esas señales Instagram enseña los vídeos sobre todo en México. El hashtag
  `#españa` y la variación de hashtags los pone solo `etiquetas.cjs` al programar.
- Prohibido «si te pica» en cualquier forma. Sin marcas comerciales. Sin promesas de rentabilidad.
- Un solo render a la vez (la máquina tiene 4 núcleos). No lances dos `reel-voz.js` en paralelo.
- Si algo no cuadra (un dato sin fuente, la voz que no pasa la revisión, un plano que no se entiende), dilo en el informe:
  no lo maquilles.

## Dónde está cada cosa (`marketing/educativo/`)

- `README.md`: el motor, la voz, los subtítulos, los efectos, la cola de publicación. Léelo antes de empezar.
- `reel-voz.js`: el motor. `reels-voz/tres.js`: el mundo 3D (API en su cabecera). `reels-voz/reto-es.js`: los días 1 y 2 de
  la serie en 3D; son el mejor ejemplo de coreografía. `reels-voz/plantillas.js`: escenas 2D.
- `reels-voz/REGISTRO.md`: qué se ha publicado y qué anuncia cada vídeo para el siguiente.
- `investigacion/`: dosieres con fuentes para los vídeos de contraste.

## Herramientas de esta sesión

`SP` es la carpeta temporal de la sesión: te la dice el supervisor. Hay una copia de todo, con las instrucciones para
montarla de nuevo, en `taller/` (`taller/LEEME.md`), junto al calendario y a los encargos.

- `bash $SP/drive.sh <script.sh>`: ejecuta un script de shell con la credencial de Google en las variables `FBT` y `SA`
  (hace falta para la voz y para revisarla). Con un `.cjs`, se las pasa como los dos primeros argumentos.
- `WHISPER_PY=$SP/venv-whisper/bin/python`: Python con Whisper, para que los subtítulos vayan palabra a palabra.
- `$SP/venv-whisper/bin/python $SP/ritmo.py <reel.mp4>`: palabras por segundo de la voz (objetivo: 3,2–3,6).

## Cómo se hace un Reel `<slug>` de la cuenta `<es|en>`

1. **Escenas sin voz** (gratis y rápido): `node reel-voz.js <slug> <cuenta> --vista --sin-voz` deja un fotograma por frase en
   `out-reels/<slug>/<cuenta>/vista-NN.jpg`. Júntalos en una hoja con PIL y **mírala** (herramienta Read). Para ver una
   animación, `--escena=N` saca 8 fotogramas de esa escena. Repite hasta que cada plano se entienda sin leer.
2. **Voz, revisión y render** (en segundo plano y con margen: un vídeo 3D tarda 15–20 s por segundo de vídeo):
   ```bash
   cd /home/user/finanziapp/marketing/educativo && export WHISPER_PY=$SP/venv-whisper/bin/python
   node reel-voz.js <slug> <cuenta> --vista && node revisar-voz.cjs "$FBT" "$SA" <slug> <cuenta> 5 && node reel-voz.js <slug> <cuenta>
   ```
   `revisar-voz.cjs` hace que Gemini escuche cada toma: repite las que no dicen el texto o suenan con acento de América.
3. **Control de calidad del vídeo final**: 15 fotogramas con ffmpeg en una hoja y mírala entera; volumen
   (`ffmpeg -i reel.mp4 -af ebur128 -f null -`, objetivo −14 LUFS ± 1); duración; ritmo con `ritmo.py`.

## Lo que hay que saber de la voz

- El filtro de Google bloquea a veces frases inocentes: reescribe la frase con otras palabras y vuelve a lanzar.
- Evita frases de una o dos palabras sueltas: únelas a la anterior con `[short pause]`.
- Si `revisar-voz.cjs` repite una toma, borra también sus tiempos de palabras (lo hace solo desde el 11 nov 2026). Para
  comprobar que ningún Reel usa tiempos más viejos que su audio: `node tomas-viejas.cjs "$PWD"` (debe decir 0).
- En el guion: `*resaltado*` marca palabras en los subtítulos; `§` es un momento para la animación; `§{pop}`, `§{ding}`,
  `§{caja}` y `§{tic}` añaden además un efecto de sonido. La voz nunca lee nada de eso.
- `{{subtítulo|voz}}`: la voz lee la segunda grafía y los subtítulos enseñan la primera (`{{COAG.|Coag.}}`, cuando una sigla
  suena mal). Cambia la toma: pásala por `revisar-voz.cjs`.

## Lo que hay que saber del 3D

- Cada escena tiene un solo plano y el corte es seco. La cámara tiene 46° de campo vertical y el cuadro es vertical:
  a una distancia `d` solo caben `d × 0,48` metros de ancho. Calcula el encuadre antes de renderizar.
- Lo importante va entre el 30 % y el 80 % de la altura: arriba están los subtítulos (262–470 px) y abajo y a la derecha,
  los botones de Instagram. Tarjetas y rótulos 2D: entre 480 y 1.500 px de alto.
- Un solo color de acento por idea: turquesa lo que controlas, rojo lo que se escapa, ámbar lo que has detectado.
- Para mover maniquíes a tu manera usa `W.multitud(t, { directo })`. Si necesitas un objeto nuevo, créalo dentro de
  `SCRIPT_3D`, exponlo en `W` y apágalo al principio de `W.fotograma` para que no se cuele en otras escenas.
- Nadie pasa pegado a la cámara ni tapa al protagonista (mira cómo lo resuelve el día 1 con `evita`).

## Formato de cada vídeo

- **Estructura en tres actos** (método que compartió el propietario el 12 nov 2026, de @resueltaestudio): inicio = contexto y
  problema en una sola frase; nudo = la información ordenada de menos a más sorprendente; desenlace = qué hacer + pregunta o
  anuncio del siguiente. Cada frase tiene una función (gancho, problema, mito, dato, giro, acción, cierre): la que no la tiene
  se quita.
- **Los 3 primeros segundos deciden si Instagram reparte el vídeo** («Tasa de omisión»: los que despegaron tenían 24–30 %;
  los que no, 40–87 %). La primera frase es un caso concreto con una contradicción o una cifra que no cuadra («Ese capricho
  de 120 € no cuesta 120 €», «A car with 79,900 miles sells for $200 more»), nunca una pregunta de manual ni una definición,
  y el fotograma 0 ya enseña esa contradicción en grande.
- **Lo que multiplica el alcance son los ENVÍOS** (medido el 23 dic 2026). Los dos únicos vídeos que han roto el techo de 1.900 vistas son
  los dos únicos que la gente mandó en masa, y no por retener mejor el arranque:

  | Vídeo | Vistas | Envíos | Guardados | Omisión |
  |---|---|---|---|---|
  | es-decimo-compartido (13 dic) | 51.786 | 223 | 260 | 53,8 % |
  | es-no-tires-decimo (22 dic, en 19 horas) | 8.065 | 215 | 105 | 41,2 % |
  | todos los demás | ≤ 1.888 | 0–11 | 0–10 | 20–87 % |
  | es-gordo-hacienda (22 dic, 7 horas después) | 135 | 0 | 0 | 76,6 % |

  - **Prueba antes de escribir una línea**: completa «se lo mandaría a ___ porque esta semana ___». Si no sale natural, cambia el enfoque.
  - Los que se mandan tienen: el tema del que se habla ESA semana, algo que casi todos tienen en la mano (un décimo, un sobre, un paquete),
    una consecuencia de dinero o legal que no sabían, con cifras, y qué hacer antes de qué fecha.
  - La primera frase tiene que pasarle a la mayoría de quien la ve. «El Gordo son 400.000 €, pero llegan 328.000 €» solo le pasa a uno
    de cada cien mil: se quedó en 135 vistas el mismo día que el otro volaba.
  - Una sola invitación a mandarlo, a esa persona concreta («mándaselo a quien guarda vuestro décimo»), en la acción final.
- **Protagonista con cara** (desde el 22 dic 2026): un objeto con ojos es un personaje; sin ellos, es decorado. `_familia3d.js` (abuela,
  inspector, familia), `_casa3d.js` (casa y monedas vivas) y `_cena3d.js` tienen personajes para reutilizar.
- **No pongas un golpe de sonido encima de la última sílaba de una palabra que importa** (género, cifra, plazo): en es-sobre-abuela
  tapaba la vocal y se oía «tu abuelo». La toma limpia estaba bien.
- **Cada vídeo lleva al menos un mito desmentido o un dato que casi nadie sabe**, y el más fuerte va en el último tercio. Nuestros
  datos lo confirman: retienen 41–49 % los de «lo que crees es falso» o «un derecho que no sabías» (garantía de 3 años, la
  milésima de la gasolinera, 14 días para devolver, 79.900 millas) y 15–24 % los de manual (fondo de emergencia, 50/30/20,
  Roth, 5 $ al día). Un tema de manual solo entra reformulado como mito («todo el mundo dice X; para ti es Y»).
- En el vídeo de la vivienda (82 s, 24 %) el dato estrella llegó a los 25 s y después la curva bajó: en los largos, el primer
  pico antes de los 5 s y el mayor al final.
- No sirve puntuar el guion con un juez automático solo con el texto: lo probamos con 16 vídeos publicados y no predijo la
  retención (el día 1 de la serie, 86 %, sacó la nota más baja).

- **Arranque lleno**: el fotograma 0 ya tiene la escena completa y la primera frase.
- **El gancho es VISUAL, no solo de voz** (propietario, 17 nov 2026: «el gancho es vocal y no visual; la gente se queda por la
  vista, no solo por el oído»). Los datos lo confirman con la medida que más pesa, la omisión de los 3 primeros segundos
  (`reels_skip_rate`; Spearman con las vistas: −0,88 en España y −0,61 en EE. UU.). En 43 Reels, los que arrancan con
  movimiento continuo tienen una omisión mediana del 32 %, y los que arrancan casi quietos, del 52 %. Los 5 de España que
  pasaron de 1.300 vistas tienen una omisión de 24–30 %. Los clones, que arrancaron con una tarjeta-título quieta, dieron
  58 % y 63 %. También retienen más: una mediana del 36 % frente al 25 %. Reglas:
  - **Fotograma 0 en plena acción**: el objeto principal ya se mueve (cae, entra, se rompe, gira, choca). Nada de tarjeta de
    cita quieta ni de multitud parada.
  - **Un acontecimiento visual antes de 0,7 s** que cuente el gancho sin sonido: con el móvil en silencio, la imagen y un
    rótulo de 2–4 palabras bastan para entender la contradicción.
  - **Ritmo**: algo grande cambia cada 1,5–2,5 s en los primeros 8 s (plano, cámara, objeto nuevo) y después cada 3–5 s.
    Ningún plano fijo pasa de 2 s: la cámara siempre se mueve.
  - **Prueba sin sonido** (la que manda): hoja de 0–3 s a 6 fotogramas por segundo
    (`ffmpeg -vf "fps=6,scale=270:-1,tile=6x3"`). Sin oír nada, la hoja tiene que contar el gancho y cada fotograma se tiene
    que ver distinto.
  - **Medida de apoyo**: `python3 arranque.py out-reels/<slug>/<cuenta>/reel.mp4`. Con `quieto3` ≥ 0,45 el arranque está
    casi quieto: se cambia o se justifica en el informe. Para estos arranques apuntamos a `quieto3=0.00` y `mov3` ≥ 2,5.
  - **Lo que esta medida NO dice**: el movimiento de los píxeles no predice el alcance por sí solo. es-gasolina-1499 arrancó
    quieto y pasó de 1.500 vistas porque su imagen ya contaba la cifra. Las cuentas de referencia de EE. UU. que reparten
    tienen muchos segundos sin cambio visible (investigacion/2026-11-aprender-eeuu.md). Lo importante es que la imagen
    cuente la historia; el movimiento ayuda a retener. Un rótulo que tiembla o una línea que oscila suben `mov3` sin ser un
    gancho.
- 25–35 s las píldoras; hasta 90 s un vídeo de contraste si cada 5–8 s pasa algo nuevo en pantalla.
- **Texto de la publicación**: gancho de una línea, 2–3 líneas que aporten algo que no está en el vídeo, qué hacer hoy y
  (en la serie) «Mañana, día N: …». Nunca es la transcripción. Los vídeos con datos llevan las fuentes al final.
- Serie «30 días para ordenar tu dinero»: «DÍA n/30», una sola acción por día y tarjeta final con lo aprendido hoy.
- **Sin anunciar el siguiente vídeo** (propietario, 14 nov 2026: «ahí se va la mayor parte»). El final es la idea que el
  espectador se lleva y repetiría a alguien («no sube el precio: encoge el paquete»), con una acción si encaja.
- **Formato extenso en prueba** (45–60 s): gancho → respuesta → pregunta abierta en medio → dato relevante en el último
  tercio → cierre que enseña. Guiones en `guiones/`.

## El informe que entregas

Qué has hecho, archivos tocados, ruta del vídeo final y de la hoja de fotogramas, duración, volumen y ritmo, qué frases
de voz hubo que repetir, y todo lo que no hayas podido comprobar.
