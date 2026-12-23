# Instrucciones comunes para cada productor de Reels

Haces DOS Reels de principio a fin. El primero, terminado del todo antes de empezar el segundo.

**Carpetas** (rutas absolutas siempre)
- ED = /home/user/finanziapp/marketing/educativo (el estudio de vídeo)
- SP = /tmp/claude-0/s/026694574786/scratchpad

**Antes de escribir una línea, lee enteros** `SP/BRIEF.md` (manual: motor, voz, render, normas, control de calidad; las novedades del 23-dic mandan) y tus dos encargos.
Mira después el listón de hoy, que hay que igualar o pasar: `SP/supervisor/es-firma-decimo/arranque.jpg`, `SP/supervisor/en-fsa-deadline/arranque.jpg`, `SP/supervisor/en-overtime-tt/hoja.jpg` y `SP/supervisor/es-jersey-feo/hoja.jpg`.
Lo que tienen en común:
- El protagonista con cara está en el fotograma 0, ya en apuros o a punto de liarla, y la frase o la cifra que importa se lee en grande antes de 0,5 s.
- A los 2 s ya ha pasado una segunda cosa (las esposas, la lápida, el inspector).
- Cada escena tiene un chiste visual que se entiende sin sonido, y los personajes reaccionan a lo que se dice.
- El último fotograma empalma con el primero.

**Cómo trabajar**
- Los guiones vienen casi cerrados y con los hechos comprobados en la fuente oficial. Pule el ritmo para que suene natural; no cambies ninguna cifra, plazo ni condición. Haz las lecturas que pide cada encargo antes de grabar. Si un dato no cuadra, párate y dímelo con SendMessage a "main".
- Voz de ElevenLabs (`VOZ_ELEVEN`): apunta a 550 caracteres por Reel, con 1.300 como tope contando repeticiones. No regeneres una toma buena por un detalle que se arregle en el montaje.
- Antes de pedir fotogramas, `node $SP/lint3d.cjs <slug> <es|en>` (desde ED): pasa todas las escenas en 4 segundos, sin navegador, y avisa de excepciones y NaN; con `--cajas=t1,t2` dice dónde cae cada objeto en pantalla.
- Dos cerrojos: tiras de fotogramas y portadas con `flock $SP/tira.lock …`; montaje final con `flock $SP/render.lock node reel-rapido.cjs <slug> <es|en> --partes=3`. Mientras esperas, escribe el texto, el guion o la siguiente escena.
- Reutiliza los mundos compartidos de `reels-voz/_*3d.js` (lee la cabecera de cada uno), pero no edites ninguno ni los archivos de otros productores: lo nuevo va en `reels-voz/_<tema>3d.js`.
- Gasta poco uso (es lo que cortó a todos el 23-dic): mira los fotogramas juntos en una hoja, no releas archivos enteros que ya conoces y junta órdenes. Primero el vídeo terminado y publicable; los adornos, después.
- Entrega de cada Reel: `reel.mp4`, `portada-diseno.jpg`, `texto.txt`, entrada en `portadas.json`, guion con fuentes en `guiones/<año-mes>-<slug>.md`, volumen normalizado y `bash $SP/mi-qc.sh <slug> <es|en>` pasado. La cuenta de EE. UU. es @finanziapp; la de España, @finanziapp.es.

**Límites**
- No publiques, no programes, no hagas commit, no despliegues nada y no contestes comentarios: de eso se encarga el supervisor.
- No borres nada que no hayas creado tú, y nunca con comodines dentro del repositorio.
- Sin marcas, sin logotipos ni formularios oficiales copiados, sin política. Nada de datos personales del dueño fuera de aquí.

**Al terminar cada Reel**, SendMessage a "main" con un informe de 10 líneas como mucho: qué se ve, resultados de `mi-qc.sh`, caracteres de voz, qué frase cambiaste y por qué, archivos nuevos y qué no has podido comprobar. Di con claridad si algo no quedó como querías.
