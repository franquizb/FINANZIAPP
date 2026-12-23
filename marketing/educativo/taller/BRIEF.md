# NOVEDADES DEL 23-DIC-2026 (mandan sobre todo lo demás)

**Lo que enseñan los datos de esta noche**
- `es-no-tires-decimo` (22-dic, 12:01): 8.065 visualizaciones en 19 horas, **215 envíos**, 169 me gusta, 105 guardados. Uno de cada 38 que lo ven
  lo manda: seis veces más que el viral. Tenía algo que casi todos tenían EN LA MANO ese día (el décimo), una acción inmediata («no lo tires, mira esto») y
  una fecha.
- `es-gordo-hacienda` (22-dic, 19:26): 135 visualizaciones y 76,6 % de omisión. Hablaba de los que ganan: le toca a uno de cada cien mil. **Si la
  primera frase no le pasa a la mayoría de quien la ve, el vídeo no sale de la salida.** La frase 0 tiene que hablar de TI o de alguien de TU casa.
- EE. UU. está atascado en unas 130 visualizaciones: allí solo hay una bala, los 2 primeros segundos y el envío. Un objeto reconocible, una cifra, una cara.

**Listón visual nuevo: `es-sobre-abuela` y `es-hipoteca-2013`** (míralos: `SP/supervisor/es-sobre-abuela/hoja.jpg` y `arranque.jpg`, `SP/supervisor/es-hipoteca-2013/hoja.jpg`).
Por qué están por encima de los demás: PERSONAJES CON CARA que reaccionan a lo que se dice (la abuela de ojos como platos, la casa que se tapa la boca, las monedas
que huyen corriendo), un chiste visual por escena y un remate. Un objeto sin cara es decorado; con ojos es un personaje. Todo Reel nuevo lleva al menos
un protagonista con cara y carácter, que aparece en el fotograma 0 y cierra el vídeo.
- Piezas para reutilizar (impórtalas; lee la cabecera de cada archivo): `reels-voz/_familia3d.js` (W3.F: abuela, inspector, madre, padre, niño, poses que se
  mezclan, billetes, sobre, balanza, mapa de España, golpes, confeti, salón de Navidad), `reels-voz/_casa3d.js` (W3.C: casa con cara, monedas con
  piernas, botes con tope, torre de feria, puerta-calendario, banco con dientes, saco, jardín nevado), `reels-voz/_cena3d.js` (W3.C también: cena de Navidad, despertador, libro de la
  ley, tribunal, regalos, medidor). OJO: `_casa3d` y `_cena3d` usan los dos el nombre W3.C: no se pueden cargar juntos. No edites ninguno de los cuatro
  mundos (`_paquete3d`, `_familia3d`, `_casa3d`, `_cena3d`): lo nuevo va en un archivo tuyo.
- Los mundos nuevos se guardan en su propio archivo `reels-voz/_<tema>3d.js` si otro Reel los puede usar.

**Trabajar rápido y sin agotar el límite de uso** (el 23-dic, seis productores a la vez lo gastaron en dos horas y el trabajo estuvo siete horas parado)
- `node $SP/lint3d.cjs <slug> <es|en>` (desde ED) pasa todas las escenas en 4 segundos, sin navegador ni cerrojo: excepciones, NaN y, con `--cajas=t1,t2`, dónde
  cae cada objeto en pantalla. Pásalo SIEMPRE antes de pedir fotogramas.
- Dos cerrojos: tiras de prueba con `flock $SP/tira.lock node reel-rapido.cjs … --tiempos=… --salida=…`; montaje final con `flock $SP/render.lock node
  reel-rapido.cjs … --partes=3`. La portada (`node portada.js <slug> <es|en>`) va con `tira.lock`. Así una prueba no espera a un montaje.
- Mira los fotogramas juntos en una hoja, no releas archivos enteros que ya conoces y junta órdenes. Primero el vídeo terminado y publicable; los adornos, después.
- Mundos nuevos con cara para inspirarte: `_caja3d` (caja de objetos perdidos), `_jersey3d` (jersey, buzón de Hacienda, hucha, zapatillas), `_ayuda3d` (fajo de
  billetes en el aeropuerto). Hojas en `SP/supervisor/en-unclaimed-money`, `es-jersey-feo` y `es-ayuda-hijo`.

**Voz**
- Tras grabar, transcribe la TOMA LIMPIA de cada frase (el .wav de `cache-voz/`), no la mezcla. En `es-sobre-abuela` la mezcla sonaba a «tu abuelo» y la toma
  decía «tu abuela» sin duda: un efecto de sonido tapaba la última vocal. **No pongas golpes ni efectos fuertes encima de la última sílaba de una palabra que
  importa** (género, cifra, plazo): retrásalos 0,1–0,15 s.
- Quedan ≈14.000 créditos para todo el lote (hasta el 6 de enero): mismo presupuesto, 1.300 caracteres por Reel con repeticiones.

---

# LO QUE MANDA DESDE EL 22-DIC-2026 (por encima de todo lo que diga más abajo)

**`es-decimo-compartido` (13-dic) lleva 51.644 visualizaciones, 39.281 cuentas, 223 envíos, 263 guardados.** El segundo mejor
de las dos cuentas es 1.888. Y tuvo la omisión MÁS ALTA de diciembre (53,7 %): lo que dispara el alcance no es la omisión, son
los ENVÍOS y los GUARDADOS. Estúdialo: `reels-voz/extenso-decimo-es.js` y `guiones/2026-12-es-decimo-compartido.md`; vídeo en
`out-reels/es-decimo-compartido/es/reel.mp4`. Qué tenía:
1. Hablaba de lo que todo el país tiene en la cabeza ESA semana.
2. Te afecta a ti Y a otra persona concreta (con quien compartes el décimo) → se lo mandas.
3. Una consecuencia de dinero o legal que no sabías, con cifras concretas.
4. Qué hacer exactamente, y antes de qué fecha → lo guardas.
5. Un objeto que se reconoce al instante, y un golpe visual en el primer segundo (el sello «DONACIÓN»).

**Prueba obligatoria antes de escribir una línea:** completa «Se lo mandaría a ___ porque esta semana ___». Si no sale natural,
cambia el enfoque hasta que salga. El guion lleva una sola invitación a mandarlo a esa persona concreta («mándaselo a quien
juega contigo» / "send this to whoever…"), dicha con naturalidad en la acción final; y el texto de la publicación, otra.
El listón visual sube: que sea espectacular (objetos grandes, golpes con el sonido, cámara viva, luz), no una presentación.

- Fecha de hoy y voz: comprueba la fecha con `date`. ElevenLabs (VOZ_ELEVEN) sigue siendo obligatorio; quedan ≈20.000 créditos.
- Las consultas a comentarios del viral dejaron dos dudas reales: «¿vale por WhatsApp?» y «¿no hace falta notario?».
- Trabaja rápido: sin adornos en el informe, sin medir lo que `mi-qc.sh` ya mide, y sin repetir comprobaciones ya hechas.
- Ninguna orden tuya puede tardar más de lo necesario: lanza el render en segundo plano y aprovecha para escribir texto y portada.

**Herramientas y normas nuevas (22-dic, mediodía)**
- RENDER RÁPIDO: `node reel-rapido.cjs <slug> <es|en>` desde ED (≈2 min en vez de 4; `--sin-voz`, `--partes=4`, `--linea`, y
  `--tiempos=0.5,2 --salida=dir` para sacar fotogramas sueltos en segundos). Úsalo para TODO, también para el vídeo final, siempre
  dentro de `flock SP/render.lock`. Exige que las escenas sean funciones puras del tiempo (nada de estado acumulado ni Math.random).
- LISTÓN VISUAL: los dos Reels del paquete de hoy (`out-reels/es-paquete-entregado/es/reel.mp4` y `out-reels/en-package-delivered/en/reel.mp4`).
  Sus piezas están en `reels-voz/_paquete3d.js` (puerta con corona, paquete, móvil, tienda, calendario, botón, monedas, muñecos
  macizos, lupa, sellos, avión de papel, nieve, luces): impórtalas, no las copies, y no cambies ese archivo sin necesidad.
- PROHIBIDO `rm` (o `mv`) con comodines dentro del repositorio: pide permiso al propietario y te deja parado. Borra por nombre
  exacto y solo lo que hayas creado tú.
- Tu encargo está en `SP/encargos/`: guion, escenas y datos ya decididos y comprobados. No reabras lo que pone «comprobado».
- Créditos de voz: mira antes el texto con ojo crítico y graba UNA vez. Si una toma tiene un defecto pequeño, arréglala con ffmpeg
  o corta y empalma; no la vuelvas a pedir. Presupuesto por Reel: 1.300 caracteres, repeticiones incluidas.
- Al acabar, el informe cabe en 12 líneas: qué has hecho, medidas de `mi-qc.sh`, créditos gastados, qué NO has podido comprobar.

---

# Encargo común para los productores de Reels (diciembre de 2026)

Repo: /home/user/finanziapp/marketing/educativo (ED). Scratchpad: /tmp/claude-0/s/026694574786/scratchpad (SP).
Lee primero ED/AGENTES.md (manual: reglas, flujo de render) y ED/README.md (motor). API del mundo 3D en la cabecera de ED/reels-voz/tres.js.
OJO: AGENTES.md cita rutas de un scratchpad antiguo que ya no existe. Usa SOLO las herramientas de esta lista.

## Herramientas (máquina nueva: out-reels/ y cache-voz/ están vacíos; las tomas de voz se generan de cero)
- Credencial de Google (voz y revisar-voz): escribe tu orden en un .sh y ejecútalo con `bash SP/drive.sh tu-script.sh`.
  Dentro del .sh tienes las variables FBT y SA. Ejemplo de script:
  ```
  cd /home/user/finanziapp/marketing/educativo
  export WHISPER_PY=/tmp/claude-0/s/026694574786/scratchpad/venv-whisper/bin/python
  flock /tmp/claude-0/s/026694574786/scratchpad/render.lock node reel-voz.js <slug> <cuenta> --vista
  node revisar-voz.cjs "$FBT" "$SA" <slug> <cuenta> 5
  flock /tmp/claude-0/s/026694574786/scratchpad/render.lock node reel-voz.js <slug> <cuenta>
  ```
  (Comprueba en reel-voz.js cómo recibe la credencial —FBT/SA en el entorno o en argumentos— y adáptalo.)
- WHISPER_PY = SP/venv-whisper/bin/python (faster-whisper; el modelo «small» se descarga la primera vez).
- Medidas: `bash SP/mi-qc.sh <slug> <es|en>` (duración, LUFS, arranque.py, ritmo, tomas viejas, longitud del texto, hojas 0–3 s y del vídeo entero en SP/supervisor/<slug>/).
- Ritmo: `SP/venv-whisper/bin/python SP/ritmo.py <video> <es|en>`. Transcribir: `SP/transcribir.py <archivo> <es|en> [small|medium]`.
- Volumen fuera de −14 ±1 LUFS: `bash SP/normalizar.sh <reel.mp4>` (apúntalo en meta.json).
- UN SOLO RENDER A LA VEZ: otros agentes trabajan a la vez y la máquina es pequeña. Toda orden que use el motor o Chromium
  (node reel-voz.js en cualquier modo, node portada.js, scripts de fotogramas) va envuelta en `flock SP/render.lock <orden>`.
  No anides flock sobre el mismo archivo. Lanza los renders largos en segundo plano.
- Antes de crear un slug, comprueba con grep que NO existe en publicados.json, cuaderno.json, portadas.json ni reels-voz/.

## Reglas (propietario y datos)
- No publiques, no programes, no hagas commit ni push, no llames a APIs de Meta. portadas.json: solo con Edit, un reemplazo pequeño, y comprueba después que tu entrada sigue.
- Sin marcas comerciales, sin «si te pica», sin anunciar el siguiente vídeo ni pedir que te sigan, sin política.
- Voz de narrador (VOZ_NARRADOR de _comun.js / la de los extenso), nunca VOZ_SECA. España 3,2–3,6 palabras/s; EE. UU. 2,6–3,2.
- Texto de la publicación: ≤ 1.900 caracteres (Instagram corta a 2.200). ES: «Contenido educativo, no es asesoramiento financiero» y fuentes al final. EN: primera línea = gancho, 0–5 hashtags, «Educational only, not financial advice», sin «Comment WORD» ni «Follow».

## LO QUE DICEN LOS DATOS (13 Reels del 19-11 al 30-11, medido el 8-12)
La omisión de los 3 primeros segundos decide: con ≤ 33 % todos pasaron de 1.260 vistas; con ≥ 34 % se quedaron en 127–545.
- GANARON (1.260–1.890 vistas, omisión 21–33 %): décimo de lotería que entra en el bombo (es-loteria-navidad), camiseta vs zapatillas
  con etiquetas que caen (es-reto-07), bolsa de patatas 1,73 € → al campo 0,28 (es-agricultor), etiqueta 199/99 + calendario
  (es-black-friday-30-dias), bolsa de tienda «0 DÍAS» vs paquete «14 DÍAS» (es-devolucion-tienda-internet, 53 % de retención),
  etiqueta de $150 que se vuelve reloj (en-reto-03), casa vs casa de intereses (en-mortgage-rate), mesa de Acción de Gracias
  con platos y pavo (en-thanksgiving-dinner).
- PERDIERON (127–545): torres de bloques y contador de deuda (en-credit-card-minimum 224, es-revolving-cuota 127), dos nóminas
  llenas de texto (es-paga-extra 199), «was $199» en EE. UU. el mismo Black Friday (303), coche con etiqueta (545).
- CRITERIO: el gancho es un OBJETO COTIDIANO que todo el mundo reconoce (un regalo, un décimo, una tarjeta regalo, un árbol de
  Navidad, una bolsa, un plato) con UNA cifra o un giro enorme que cambia delante de ti en < 0,7 s. Nada de torres abstractas,
  contadores de deuda en abstracto ni documentos. El tema: algo que compras o te cobran estos días, o un derecho que no sabías.
- Fotograma 0 ya en acción; acontecimiento con rótulo de 2–4 palabras antes de 0,7 s; cambio grande cada 1,5–2,5 s hasta los
  8 s y luego cada 3–5 s; cámara siempre en movimiento. Medida de apoyo (arranque.py): quieto3 = 0,00, mov3 ≥ 2,5, mov total
  ≥ 10 y ≥ 3 cortes/10 s. La prueba que manda es la hoja de 0–3 s sin sonido.
- Estructura: (1) gancho en la primera frase y la primera imagen; (2) respuesta corta; (3) la pregunta del espectador; (4) el
  dato que casi nadie sabe en el último tercio; (5) cierre repetible y una acción para hoy. Duración 30–45 s.
- Modelos a estudiar (código en reels-voz/): extenso-devolucion-es.js, extenso-loteria-es.js, extenso-agricultor-es.js,
  extenso-thanksgiving-en.js (v2), reto-en.js día 3, extenso-hipoteca-en.js.

## Flujo
(1) Investiga cada cifra en la fuente primaria (URL y fecha). (2) Escribe guiones/2026-12-<slug>.md: fuentes, gancho medio
segundo a medio segundo, guion, escenas, cuadra() comprobadas con node, texto de la publicación, portada. (3) Verifícate como
escéptico: reabre cada fuente, rehaz cada cuenta, quita lo que exagere. (4) Produce: entrada en portadas.json, --vista --sin-voz
y hojas del gancho, voz + revisar-voz, tomas-viejas = 0, render, normaliza si hace falta, portada, `bash SP/mi-qc.sh`. Mira tú
mismo la hoja de 0–3 s y corrige hasta que cuente el gancho sin sonido.
Devuelve: ruta del vídeo, slug, medidas (duración, LUFS, ritmo, mov3, mov total, cortes/10 s), fuentes clave y lo que no hayas
podido comprobar.

## VOZ NUEVA: ELEVENLABS (desde el 11-dic-2026) — OBLIGATORIO
- En el Reel: `const { VOZ_ELEVEN } = require('./_comun');` y `voz: VOZ_ELEVEN` (España: David Martin; EE. UU.: Jon). No
  cambies sus ajustes (velocidad, tempo, pausaMax están calibrados: ≈3,2 palabras/s en España y ≈3,0 en EE. UU.).
- CADA TOMA GASTA CRÉDITOS DEL PROPIETARIO (≈1 por carácter; quedan ≈22.000 para todo el lote). Reglas:
  1) Prueba la animación SIEMPRE con `--vista --sin-voz` (gratis) hasta que el gancho y las escenas estén bien.
  2) Cierra el texto del guion ANTES de generar la voz. Después no cambies ni una coma salvo error grave (cada cambio = toma nueva).
  3) Guion de 90–120 palabras como máximo (≈30–42 s).
  4) `node revisar-voz.cjs "$FBT" "$SA" <slug> <cuenta> 2` (máximo 2 intentos por frase). Si una frase falla 2 veces solo por
     «acento» pero coincide el texto, déjala y dilo en el informe: la voz es nativa de España.
  5) Nunca borres cache-voz/ ni regeneres a mano.
- Escribe los números como se dicen si hay riesgo de lectura rara («1,73 €» → «un euro con setenta y tres»); en los subtítulos
  puedes usar {{1,73 €|un euro con setenta y tres}}.
- Datos 11-dic: en España funcionan los derechos/“te cobran sin saberlo” con objeto cotidiano (devolución 1.411, regalo 665 en
  2 días con retención >100 %); en EE. UU. el árbol tuvo el mejor arranque (20 % de omisión) pero pocas vistas: el tema importa.
