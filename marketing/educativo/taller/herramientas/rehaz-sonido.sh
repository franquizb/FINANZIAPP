#!/bin/bash
# Rehace solo el sonido de Reels ya montados y lo compara con el de antes: bash rehaz-sonido.sh "slug es" "slug en" …
SP=/tmp/claude-0/s/026694574786/scratchpad; ED=/home/user/finanziapp/marketing/educativo; cd $ED; export SIN_GASTAR=1 WHISPER_PY=$SP/venv-whisper/bin/python; mkdir -p $SP/antes-del-tic/audio
for x in "$@"; do set -- $x; V=out-reels/$1/$2/reel.mp4; A=$SP/antes-del-tic/audio/$1.wav; [ -f $A ] || ffmpeg -nostdin -v error -y -i $V -vn -ac 1 -ar 44100 $A; D0=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $V); [ -f $SP/antes-del-tic/$1.mp4 ] || cp $V $SP/antes-del-tic/$1.mp4
  flock $SP/tira.lock node $SP/pat/solo-audio.cjs $1 $2 > $SP/antes-del-tic/audio/$1.log 2>&1 || { echo "$1 ✗ $(tail -2 $SP/antes-del-tic/audio/$1.log | tr '\n' ' ' | cut -c1-200)"; continue; }
  L=$(ffmpeg -nostats -hide_banner -i $V -af ebur128 -f null - 2>&1 | sed -n '/Summary/,$p' | awk '/ I:/{print $2; exit}'); if python3 -c "import sys;sys.exit(0 if abs(float('$L')+14)>0.4 else 1)"; then bash $SP/normalizar.sh $V >/dev/null 2>&1; L="$L→$(ffmpeg -nostats -hide_banner -i $V -af ebur128 -f null - 2>&1 | sed -n '/Summary/,$p' | awk '/ I:/{print $2; exit}')"; fi
  D1=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $V); ffmpeg -nostdin -v error -y -i $V -vn -ac 1 -ar 44100 $SP/antes-del-tic/audio/$1-nuevo.wav
  python3 - "$A" "$SP/antes-del-tic/audio/$1-nuevo.wav" "$1" "$L" "$D0" "$D1" <<'P'
import sys, wave, numpy as np
def l(f):
    w=wave.open(f); return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
a,b=l(sys.argv[1]),l(sys.argv[2]); n=min(len(a),len(b)); a,b=a[:n],b[:n]; g=(a@b)/(b@b); r=a-g*b; h=int(.01*44100); e=np.sqrt(np.add.reduceat(r**2,np.arange(0,n-h,h))/h); p=np.where(e>.012)[0]*.01; T=[]
for x in p:
    if T and x-T[-1][1]<=.03: T[-1][1]=x
    else: T.append([x,x])
print(f"{sys.argv[3]}: {sys.argv[4]} LUFS · {float(sys.argv[5]):.2f} → {float(sys.argv[6]):.2f} s · parecido {np.corrcoef(a,b)[0,1]:.4f} · cambios en", ', '.join(f'{x:.2f}'+(f'-{y:.2f}' if y>x else '') for x,y in T[:14]) or 'nada')
P
done
