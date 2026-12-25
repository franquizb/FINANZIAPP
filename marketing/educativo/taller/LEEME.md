# Taller: el plan en marcha y las herramientas del supervisor

Copia de seguridad de la carpeta temporal de la sesión, que se borra con el contenedor. Si la sesión se pierde, con esto se retoma el trabajo.

- `encargos/CALENDARIO.md`: qué sale cada día, qué está programado y qué falta por hacer. **Empieza por aquí.**
- `encargos/PRODUCTOR.md` y `encargos/GUIONISTA.md`: las instrucciones comunes de quien monta y de quien escribe.
- `encargos/<n>-<tema>.md`: el encargo cerrado de cada Reel (protagonista, gancho, voz, escenas, datos con su fuente).
- `encargos/datos-1-enero.md`: qué cambia en el bolsillo el 1-ene-2027 en España y EE. UU., con la frase y la web oficial.
- `BRIEF.md`: el manual del productor. Se le da a leer entero a cada agente.
- `herramientas/`: los guiones de apoyo.
- `efectos/`: los programas que fabrican los efectos de sonido de cada Reel (`cache-voz/sfx-*.wav`), por si hay que volver a montarlo en otra máquina.
- `voces/`: las voces de ElevenLabs de los Reels sin publicar, sin pérdida. Se pagaron con créditos; en otra máquina, `voces.cjs restaura` las devuelve a `cache-voz/` antes de montar nada.
- `nino6/`: todo lo del Reel del sorteo del Niño para el 6 de enero. En otra máquina, cópialo a `$SP/nino6/` y sigue `DIA-6.md`.
- **El «tic» de ElevenLabs:** una de cada cinco tomas traía pegado al final el arranque de la frase siguiente, un chasquido de 5 a 55 ms. Desde el 25-dic-2026 `voz.cjs` lo silencia solo al grabar.
- **Freno de gasto:** con `SIN_GASTAR=1` delante de cualquier orden no se graba ninguna voz.

## Montar la carpeta temporal en una sesión nueva

Los guiones buscan las cosas en `SP`, la carpeta temporal de la sesión: cambia la ruta en la primera línea de `drive.sh` y de `mi-qc.sh`.

```bash
SP=<carpeta temporal de la sesión>
T=/home/user/finanziapp/marketing/educativo/taller
mkdir -p $SP/datos $SP/supervisor $SP/fbt
cp -r $T/encargos $T/BRIEF.md $T/herramientas/* $SP/
cd $SP/fbt && npm init -y && npm install google-auth-library
python3 -m venv $SP/venv-whisper && $SP/venv-whisper/bin/pip install faster-whisper numpy
```

`drive.sh` necesita el secreto del entorno `GOOGLE_APPLICATION_CREDENTIALS_JSON`: lo escribe en un archivo temporal que solo puede leer el propietario y lo borra al terminar. Aquí no hay ninguna clave.

## Uso

| Para | Orden |
|---|---|
| Ver la cola de publicación | `NODE_USE_ENV_PROXY=1 bash $SP/drive.sh $SP/ver-cola.cjs` |
| Programar un Reel (desde `marketing/educativo`, de uno en uno) | `NODE_USE_ENV_PROXY=1 bash $SP/drive.sh reprogramar.cjs es <slug> 2026-12-27T11:15:00Z --al-azar` |
| Cifras de Instagram (los 8 últimos de cada cuenta, en 4 segundos; sin `--ultimos`, todos) | `NODE_USE_ENV_PROXY=1 node $SP/insights.cjs salida.json --ultimos=8` |
| Pasar las escenas 3D sin navegador: fallos y posición de cada objeto (desde `marketing/educativo`) | `node $SP/lint3d.cjs <slug> es --cajas=0.5,2` |
| Comentarios | `NODE_USE_ENV_PROXY=1 node $SP/comentarios.cjs salida.json` |
| Control de calidad de un vídeo | `bash $SP/mi-qc.sh <slug> es` |
| Transcribir | `$SP/venv-whisper/bin/python $SP/transcribir.py <archivo> es small` |
| Oír las tomas limpias y compararlas con el guion (1 minuto) | `node $SP/tomas.cjs <slug> es \| grep '^@@' \| cut -c3- > t.json` y `$SP/venv-whisper/bin/python $SP/oir-tomas.py t.json es` |
| Saber cuántos créditos de voz se han gastado de verdad (gratis) | `bash $SP/saldo.sh`: cada letra cuesta 0,4 créditos, no 1 |
| Contar las letras de voz que lleva cada Reel (no graba) | `node $SP/creditos.cjs [slug …]`: es el mínimo gastado, no ve las tomas repetidas |
| Guardar o recuperar las voces ya pagadas | `node taller/herramientas/voces.cjs guarda <slug> …`, `guarda-encargos <voces-encargos.json>` o `restaura` |
| Grabar por adelantado la voz de un encargo, antes de montar el Reel | `node $SP/graba-encargos.cjs 30 31 …` (gasta). Con `SIN_GASTAR=1` solo dice qué hay grabado |
| Repasar tomas recién grabadas | `oir-tomas.py` (¿dice el texto?), `fallos-toma.py` (final cortado o que sube, chasquidos, ritmo raro) y `chasquidos.py` |
| Repetir una sola frase, guardando la anterior | `node $SP/repite-toma.cjs <encargo> <frase> [veces]` (gasta) |
| Rehacer el sonido de varios Reels y compararlo con el de antes | `bash $SP/rehaz-sonido.sh "slug es" "slug en"`: 20 segundos cada uno |
| Comprobar que las citas de un encargo existen en las copias de las fuentes | `python3 -I $SP/audita-citas.py encargos/30-*.md` |
| Buscar carteles que parpadean en un vídeo final (5 segundos por vídeo) | `$SP/venv-whisper/bin/python $SP/parpadeo.py out-reels/<slug>/es/reel.mp4` y, para verlos, `python3 -I $SP/parpadeo-hoja.py hoja.jpg <slug>@<segundo>` |
| Buscar un desenfoque que se queda encendido | `python3 $SP/borroso.py out-reels/<slug>/es/reel.mp4`: avisa si dura más de 0,2 s; míralo, porque un fondo desenfocado vacío también salta |
| Buscar más de dos destellos por segundo (personas fotosensibles) | `$SP/venv-whisper/bin/python $SP/destellos.py out-reels/<slug>/es/reel.mp4` |
| Buscar tomas con los tiempos de las palabras apelotonados (subtítulo clavado, escena perdida) | `python3 -I $SP/tiempos-mal.py`. Desde el 25-dic, `alinear.py` se comprueba solo y repite |
| Comprobar si una toma cambia de acento | `$SP/venv-whisper/bin/python $SP/eses.py tomas.json` compara las eses y el tono de todas las frases; si la dudosa cae entre las demás, está bien |
| Transcribir el sonido de un vídeo | `$SP/venv-whisper/bin/python $SP/oye.py <vídeo> es` |
| Rehacer solo el sonido de un vídeo ya montado (13 segundos) | `node $SP/solo-audio.cjs <slug> es`; `tapa.py` dice dónde los efectos tapan la voz |
| Saber cuánto bajar cada efecto para que no tape la voz | `python3 -I $SP/ajusta-efectos.py out-reels/<slug>/es/.mezcla.json` da un factor por efecto |
| Saber qué efecto marca el pico de la mezcla | `python3 $SP/picos.py <spec.json>` |
| Ver a qué segundo de su escena cae cada frase | `reel-rapido.cjs <slug> es --linea > linea.txt` y `python3 -I $SP/tiempos.py linea.txt` |
| Probabilidades del sorteo del Niño | `python3 $SP/nino.py` |

No están en git, por tamaño: los vídeos (`out-reels/`) y las tomas de voz (`cache-voz/`).
