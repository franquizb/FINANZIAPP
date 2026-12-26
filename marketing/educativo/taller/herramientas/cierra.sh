#!/bin/bash
# Cierra un Reel aprobado: volumen, sonidos, calendario, repositorio y copia ligera.
# bash cierra.sh <slug> <es|en> <extenso-x> <_mundo3d> <prefijo-sfx> "<título del commit>" "<texto del calendario a cambiar>" "<texto nuevo>" <mmdd>
set -u; SP=/tmp/claude-0/s/026694574786/scratchpad; R=/home/user/finanziapp; ED=$R/marketing/educativo; T=$ED/taller; S=$1; L=$2; X=$3; W=$4; P=$5; TIT=$6; VIEJO=$7; NUEVO=$8; DIA=$9; cd $ED; V=out-reels/$S/$L/reel.mp4
lufs(){ ffmpeg -nostats -hide_banner -i $V -af ebur128 -f null - 2>&1 | sed -n '/Summary/,$p' | awk '/ I:/{print $2; exit}'; }
A=$(lufs); if python3 -c "import sys;sys.exit(0 if abs(float('$A')+14)>0.4 else 1)"; then bash $SP/normalizar.sh $V >/dev/null; echo "volumen $A → $(lufs) LUFS"; else echo "volumen $A LUFS"; fi
G=$(grep -rlE "sfx-$P-|['\"]$P-" $SP --include=*.py 2>/dev/null | grep -v "venv\|/p[0-9]\|/d[0-9]" | sort -t/ -k9 -r | awk '/sfx/{print;f=1;exit} {u=u?u:$0} END{if(!f&&u)print u}'); [ -n "$G" ] && cp "$G" $T/efectos/$P.py && echo "generador de sonidos: $G"
node --check reels-voz/$X.js && node --check reels-voz/$W.js && python3 -m json.tool portadas.json >/dev/null || { echo "✗ algo no pasa la comprobación"; exit 1; }
python3 - "$VIEJO" "$NUEVO" <<'P' || exit 1
import sys
p='/tmp/claude-0/s/026694574786/scratchpad/encargos/CALENDARIO.md'; s=open(p,encoding='utf-8').read(); a,b=sys.argv[1:]
if s.count(a)!=1: print('✗ calendario: «'+a+'» sale',s.count(a),'veces'); sys.exit(1)
open(p,'w',encoding='utf-8').write(s.replace(a,b))
P
cp $SP/encargos/*.md $T/encargos/; cp $SP/revisa.sh $SP/cierra.sh $T/herramientas/; cd $R; git fetch -q
git add marketing/educativo/portadas.json marketing/educativo/reels-voz/$X.js marketing/educativo/reels-voz/$W.js marketing/educativo/guiones/*-$S.md marketing/educativo/taller
git diff --cached | grep -aiE "private_key|xi-api-key: *[A-Za-z0-9]|Bearer [A-Za-z0-9]{8}|EAA[A-Za-z0-9]{20}|AIza[A-Za-z0-9]" | head -3; git diff --cached --stat | tail -9
git commit -q -m "$TIT" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01Y4t7dZ4YAeoEEvCDtZ27JS"
git push -u origin main 2>&1 | grep -v "moved\|^remote" | tail -1; git status -sb | head -1; cd $ED
ffmpeg -nostdin -v error -y -i $V -vf scale=720:-2 -c:v libx264 -preset veryfast -crf 26 -c:a aac -b:a 128k -movflags +faststart "$SP/entrega/$DIA-$S.mp4" && ls -la $SP/entrega/$DIA-$S.mp4 | awk '{print $5,$9}'
