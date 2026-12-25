# Normaliza el audio de un reel a −14 LUFS (pico −1,5 dBTP) sin tocar el vídeo. Uso: bash normalizar.sh <reel.mp4>
set -e; V=$1; T=$(mktemp --suffix=.mp4)
J=$(ffmpeg -hide_banner -i "$V" -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
D=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "$V")   # el sonido, a la medida de la imagen: si sobra una décima, el bucle se para
ffmpeg -nostdin -v error -y -i "$V" -c:v copy -t "$D" -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true" -c:a aac -b:a 192k "$T"
mv "$T" "$V"; echo "normalizado: $V"
