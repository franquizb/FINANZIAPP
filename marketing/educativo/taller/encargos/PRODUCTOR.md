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
- Voz de ElevenLabs (`VOZ_ELEVEN`): apunta a 560 letras por Reel, con 700 como tope. Cada letra cuesta 0,4 créditos. No regeneres una toma buena por un detalle que se arregle en el montaje. **Los encargos 30 a 49 ya tienen la voz grabada**: copia las frases tal cual, partidas igual, una por escena. Puedes añadir marcas `§`, `*resaltados*` y `{{cifra|en letra}}`, que no cambian lo que se dice. Antes de montar comprueba con `SIN_GASTAR=1 node $SP/datos/tomas.cjs <slug> <es|en>` que todas salen `"real":true`; si alguna sale `false`, has cambiado el texto. Trabaja siempre con `SIN_GASTAR=1`.
- Para mirar o medir sin riesgo de gastar, pon `SIN_GASTAR=1` delante de la orden. Poner `HTTPS_PROXY` a una dirección muerta NO sirve: curl mira antes `https_proxy`. Así se perdieron 197 créditos el 25-dic.
- Antes de pedir fotogramas, `node $SP/lint3d.cjs <slug> <es|en>` (desde ED): pasa todas las escenas en 4 segundos, sin navegador, y avisa de excepciones y NaN; con `--cajas=t1,t2` dice dónde cae cada objeto en pantalla.
- Dos cerrojos: tiras de fotogramas y portadas con `flock $SP/tira.lock …`; montaje final con `flock $SP/render.lock node reel-rapido.cjs <slug> <es|en> --partes=3`. Mientras esperas, escribe el texto, el guion o la siguiente escena.
- Reutiliza los mundos compartidos de `reels-voz/_*3d.js` (lee la cabecera de cada uno), pero no edites ninguno ni los archivos de otros productores: lo nuevo va en `reels-voz/_<tema>3d.js`.
- Gasta poco uso (es lo que cortó a todos el 23-dic): mira los fotogramas juntos en una hoja, no releas archivos enteros que ya conoces y junta órdenes. Primero el vídeo terminado y publicable; los adornos, después.
- Entrega de cada Reel: `reel.mp4`, `portada-diseno.jpg`, `texto.txt`, entrada en `portadas.json`, guion con fuentes en `guiones/<año-mes>-<slug>.md`, volumen normalizado y `bash $SP/mi-qc.sh <slug> <es|en>` pasado. La cuenta de EE. UU. es @finanziapp; la de España, @finanziapp.es.

**Fallos que ya hemos tenido (25-dic): míralos antes de montar**
- **Carteles que parpadean.** El motor funde la entrada de la capa 2D de cada escena, también con corte2d 'seco'. Si alargas un cartel, una tabla o un rótulo de una escena a la siguiente, se vuelve transparente 0,3 s justo cuando la gente hace la captura. Se arregla con `el.style.opacity = 1` al principio del `anim` de la escena que recibe. Compruébalo en el mp4 final: `$SP/venv-whisper/bin/python $SP/parpadeo.py <reel.mp4>` (5 s) da los segundos sospechosos y `python3 -I $SP/parpadeo-hoja.py <salida.jpg> slug@segundo …` te los enseña.
- **La clase «a» está reservada:** el motor hace aparecer poco a poco todo lo que lleve `class="a"`. No la uses para dar color a una palabra; ponle otro nombre.
- **Fechas en los rótulos:** «antes del 31» deja fuera el 31. Lee el titular grande junto a la etiqueta de arriba y comprueba que no se contradicen.
- **Subtítulos sobre papel blanco:** el subtítulo es claro. Si detrás hay un formulario, una carta o una pared clara, se pierde, sobre todo las palabras atenuadas que aún no se han dicho. Oscurece esa zona o baja el papel, y míralo en un fotograma grande.
- **Tiempos de las palabras apelotonados:** después de grabar, mira que el subtítulo no se quede clavado ni una escena desaparezca. `alinear.py` avisa con «⚠ REVISAR» y `python3 -I $SP/tiempos-mal.py` repasa todas las tomas en un segundo.
- **Suelo que parpadea:** si pones un suelo propio en y = 0, coincide con el del motor y los dos se pelean. Súbelo a 0,004.
- **Destellos:** nunca más de dos por segundo en toda la pantalla (cámaras de fotos, explosiones, parpadeos de luz). Hay personas fotosensibles. Tampoco un día y una noche que se alternan deprisa. `$SP/venv-whisper/bin/python $SP/destellos.py <reel.mp4>` lo mira.
- **Órdenes que piden permiso:** nada de `rm` con comodines ni `rm -r`. Se quedan esperando a que alguien conteste y paran a todo el mundo (el 23-dic nos costó día y medio). Usa carpetas nuevas en vez de limpiar las viejas.
- **La voz manda (26-dic).** Medimos por primera vez cuánto tapaban los efectos a la voz: en los Reels que mejor han ido, casi ninguna palabra (0 de 110 en el del décimo compartido, 4 de 106 en el de la camarera); en los nuestros de Navidad, hasta la mitad. Desde hoy `mezcla.py` aparta solo la música y los efectos de las frecuencias de la voz mientras se habla (`despeje.py`). Ayúdale: los golpes gordos, en los huecos entre frases o al final de la palabra, no encima de la cifra ni del verbo; la música hecha a medida, por debajo de 0,3. Compruébalo en el mp4 final con `bash $SP/revisa.sh <slug> <es|en>`: la línea «voz sobre el fondo» tiene que dar 0,75 o más y casi ninguna palabra tapada.
- **Una sola música (27-dic).** `reel-voz.js` mete siempre por debajo un colchón de acordes (`musica.py`: do mayor, la menor, fa y sol, cuatro segundos cada uno). Si pones música tuya que cubra casi todo el vídeo, escribe `musica: false,` en la ficha del Reel: si no, suenan las dos a la vez, y tus silencios no son silencio. Si no tienes música propia, o solo suena a ratos, deja el colchón.
- Para rehacer solo el sonido de un Reel ya montado (13 s en vez de 5 min): `flock $SP/tira.lock node $SP/pat/solo-audio.cjs <slug> <es|en>`, con la misma duración. `$SP/pat/tapa.py` dice en qué segundos los efectos tapan la voz.

**Qué está funcionando (cifras del 25-dic)**
- España: los Reels con protagonista y cara pasan de 1.200 reproducciones en un día; los de antes se quedaban en 150-200.
- EE. UU.: el techo era de unas 130. Lo ha roto una HISTORIA REAL con una cifra enorme y un giro («este décimo regalado ya había ganado 10 millones; luego llegaron la demanda y Hacienda»): 1.209, con un 38 % que pasa de largo. El consejo práctico contado como consejo («la app dice entregado») perdió al 62 % en los tres primeros segundos y se quedó en 107. O sea: abre con lo que le PASÓ a alguien, o con la cifra que nadie se cree, y deja el consejo para después.

**Límites**
- No publiques, no programes, no hagas commit, no despliegues nada y no contestes comentarios: de eso se encarga el supervisor.
- No borres nada que no hayas creado tú, y nunca con comodines dentro del repositorio.
- Sin marcas, sin logotipos ni formularios oficiales copiados, sin política. Nada de datos personales del dueño fuera de aquí.

**Al terminar cada Reel**, SendMessage a "main" con un informe de 10 líneas como mucho: qué se ve, resultados de `mi-qc.sh`, caracteres de voz, qué frase cambiaste y por qué, archivos nuevos y qué no has podido comprobar. Di con claridad si algo no quedó como querías.
