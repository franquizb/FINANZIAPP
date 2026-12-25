# Hoja de 10 fotogramas donde se lee cada número del vídeo ya montado: bash mirar.sh <reel.mp4> <salida.jpg>
export SIN_GASTAR=1; SP=$(cd "$(dirname "$0")/.." && pwd); cd /home/user/finanziapp/marketing/educativo; export WHISPER_PY=$SP/venv-whisper/bin/python; V=$1; O=$2; D=$(mktemp -d "$SP/nino6/f/m-XXXXXX")
flock $SP/tira.lock node ${MOTOR:-reel-rapido.cjs} es-no-tires-nino es --sin-voz --linea 2>&1 | python3 -c "
import sys,json
t=sys.stdin.read(); d=json.loads(t[t.find('{\n'):t.rfind('}')+1]); F=d['frases']; a,b,c,e,f=[F[i]['marcas'] for i in range(5)]
print('\n'.join(f'{x:.2f}' for x in [0,.62,1.62,a[-2]-.05,a[-1]+.5,b[-1]+.6,c[-1]+.45,e[4]+.6,f[1]+.7,d['escenas'][5][0]+2.6]))" > $D/t.txt
i=0; while read -r x; do ffmpeg -nostdin -v error -y -ss $x -i "$V" -frames:v 1 -vf scale=432:-1 $D/$(printf %02d $i).jpg; i=$((i+1)); done < $D/t.txt
ffmpeg -nostdin -v error -y -framerate 1 -i $D/%02d.jpg -vf tile=5x2 -frames:v 1 "$O"; echo "hoja: $O"
