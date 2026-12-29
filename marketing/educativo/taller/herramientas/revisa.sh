#!/bin/bash
# Revisión completa de un Reel terminado, de una vez: bash revisa.sh <slug> <es|en>   → texto, medidas, avisos, transcripción de la mezcla y hojas en supervisor/<slug>/
# Las pruebas no dependen unas de otras: van a la vez y se imprimen en orden al terminar.
SP=/tmp/claude-0/s/026694574786/scratchpad; ED=/home/user/finanziapp/marketing/educativo; PY=$SP/venv-whisper/bin/python; cd $ED; S=$1; L=$2; V=out-reels/$S/$L/reel.mp4; O=$SP/supervisor/$S; mkdir -p $O; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
bash $SP/mi-qc.sh $S $L 2>&1 | grep -v "^ *$\|^hojas\|^==" > $T/1 &
$PY $SP/parpadeo.py $V > $T/2 2>&1 &
{ python3 $SP/borroso.py $V; $PY $SP/destellos.py $V; } > $T/3 2>&1 &
$PY $SP/oye.py $V $L > $T/5 2>&1 &
{ SIN_GASTAR=1 node $SP/datos/tomas.cjs $S $L 2>/dev/null | grep "^@@" | cut -c3- > $O/tomas.json; python3 -I $SP/chasquidos.py $O/tomas.json | grep "fin.*a 0 ms" || echo "sin chasquidos"; python3 -c "import json;L=json.load(open('$O/tomas.json'));print(len(L),'tomas, reales:',sum(x['real'] for x in L))"; python3 -I $SP/tiempos-mal.py | head -1
  echo "--- voz sobre el fondo (ideal ≥0,75 y casi ninguna tapada): $(python3 $SP/tapada.py $V $O/tomas.json | head -9)"; } > $T/4 2>&1 &
ffmpeg -nostdin -v error -y -i out-reels/$S/$L/portada-diseno.jpg -vf scale=480:-2 $O/port.jpg &
wait
cat out-reels/$S/$L/texto.txt; echo; cat $T/1; ffprobe -v error -show_entries stream=codec_type,duration -of csv=p=0 $V | tr '\n' ' '; echo; cat $T/2 $T/3 $T/4; echo "--- se oye:"; cat $T/5; echo "hojas: $O/arranque.jpg $O/hoja.jpg $O/port.jpg"
