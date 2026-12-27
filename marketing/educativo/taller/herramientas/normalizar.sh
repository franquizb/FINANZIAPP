#!/bin/bash
# Deja un Reel a −14 LUFS sin tocar el equilibrio entre la voz y el fondo: sube o baja todo por igual y un limitador frena solo los picos
# que pasarían de −1,5 dB. (Hasta el 27-dic usaba loudnorm, que con picos altos pasa a modo dinámico: comprime y sube el fondo entre palabras.)
# Uso: bash normalizar.sh <reel.mp4>     Se puede pasar más de una vez: si ya está a ±0,3, no hace nada.
V="$1"; T="${V%.mp4}.norm.mp4"; D=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "$V")
mide() { ffmpeg -nostats -hide_banner -i "$1" -af "${2:+$2,}ebur128=peak=true" -f null - 2>&1 | sed -n '/Summary/,$p' | awk '/ I:/{i=$2} /Peak:/{p=$2} END{print i, p}'; }
read I P < <(mide "$V"); G=$(python3 -c "print(round(-14-($I),2))"); python3 -c "import sys;sys.exit(0 if abs($G)<=0.3 and $P<=-1.0 else 1)" && { echo "$I LUFS, pico $P: ya está bien"; exit 0; }
for k in 1 2 3; do F="volume=${G}dB,alimiter=limit=0.82:attack=3:release=60:level=false:latency=true"; read I2 P2 < <(mide "$V" "$F"); E=$(python3 -c "print(round(-14-($I2),2))"); python3 -c "import sys;sys.exit(0 if abs($E)<=0.15 else 1)" && break; G=$(python3 -c "print(round($G+$E,2))"); done
ffmpeg -nostdin -v error -y -i "$V" -map 0:v:0 -map 0:a:0 -c:v copy -t "$D" -af "$F" -ar 48000 -c:a aac -b:a 192k -movflags +faststart "$T" && mv "$T" "$V"; echo "$I → $(mide "$V" | awk '{print $1" LUFS, pico "$2}')"
