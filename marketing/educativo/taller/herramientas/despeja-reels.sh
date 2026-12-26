#!/bin/bash
# Rehace el sonido de Reels ya montados con el mezclador de ahora (el fondo se aparta de la voz) y dice cuánto mejora:
#   bash despeja-reels.sh "slug es" "slug en" …     El sonido de antes queda en despeje/viejo/<slug>.m4a por si hay que volver.
SP=/tmp/claude-0/s/026694574786/scratchpad; ED=/home/user/finanziapp/marketing/educativo; cd $ED; export SIN_GASTAR=1 WHISPER_PY=$SP/venv-whisper/bin/python; mkdir -p $SP/despeje/viejo
lufs() { ffmpeg -nostats -hide_banner -i "$1" -af ebur128 -f null - 2>&1 | sed -n '/Summary/,$p' | awk '/ I:/{print $2; exit}'; }
for x in "$@"; do set -- $x; V=out-reels/$1/$2/reel.mp4; O=$SP/despeje/viejo/$1.m4a; T=$SP/despeje/$1-tomas.json; [ -f $V ] || { echo "$1 ✗ sin vídeo"; continue; }
  [ -f $O ] || ffmpeg -nostdin -v error -y -i $V -vn -c:a copy $O; D0=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $V)
  node $SP/datos/tomas.cjs $1 $2 2>/dev/null | grep "^@@" | cut -c3- > $T; A=$(python3 $SP/tapada.py $O $T | head -1 | sed 's/inteligibilidad media //; s/ · peor décima / · /; s/ · palabras por debajo de 0,50: / · tapadas /')
  flock $SP/tira.lock node $SP/pat/solo-audio.cjs $1 $2 > $SP/despeje/$1.log 2>&1 || { echo "$1 ✗ $(tail -2 $SP/despeje/$1.log | tr '\n' ' ' | cut -c1-220)"; continue; }
  L=$(lufs $V); if python3 -c "import sys;sys.exit(0 if abs(float('$L')+14)>0.4 else 1)"; then bash $SP/normalizar.sh $V >/dev/null 2>&1; L="$L→$(lufs $V)"; fi
  B=$(python3 $SP/tapada.py $V $T | head -1 | sed 's/inteligibilidad media //; s/ · peor décima / · /; s/ · palabras por debajo de 0,50: / · tapadas /'); D1=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $V)
  python3 -c "print('%-26s %s   →   %s · %s LUFS%s'%('$1','$A','$B','$L','' if abs($D0-$D1)<.05 else ' ⚠ duración $D0 → $D1'))"
done
