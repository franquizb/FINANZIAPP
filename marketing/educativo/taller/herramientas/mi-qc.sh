# Control: bash mi-qc.sh <slug> <es|en> → medidas y hojas en $SP/supervisor/<slug>/
SP=/tmp/claude-0/s/026694574786/scratchpad
S=$1; C=$2; D=$SP/supervisor/$S; mkdir -p $D
cd /home/user/finanziapp/marketing/educativo
V=out-reels/$S/$C/reel.mp4
echo "== $S ($C) $(date -u -r $V +%d-%H:%M)"
echo "== duración"; ffprobe -v error -show_entries format=duration -of csv=p=0 $V
echo "== volumen"; ffmpeg -nostats -i $V -af ebur128=peak=true -f null - 2>&1 | sed -n '/Summary/,$p' | grep -E 'I:|Peak:' | tr -s ' '
echo "== arranque"; python3 arranque.py $V 2>&1 | tail -2
echo "== ritmo"; $SP/venv-whisper/bin/python $SP/ritmo.py $V $C 2>&1 | tail -1
echo "== tomas viejas"; node tomas-viejas.cjs "$PWD" 2>&1 | tail -1
echo "== texto"; node -e "const t=require('./etiquetas.cjs').variar(require('fs').readFileSync('out-reels/$S/$C/texto.txt','utf8').trim(),'$C');console.log([...t].length,'caracteres; hashtags',(t.match(/#\w+/g)||[]).length)"
ffmpeg -v error -y -i $V -t 3 -vf "fps=6,scale=270:-1,tile=6x3" -frames:v 1 $D/arranque.jpg
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $V)
ffmpeg -v error -y -i $V -vf "fps=24/$DUR,scale=270:-1,tile=8x3" -frames:v 1 $D/hoja.jpg
echo "hojas: $D/arranque.jpg $D/hoja.jpg"
