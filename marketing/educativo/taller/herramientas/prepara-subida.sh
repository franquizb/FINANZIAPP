#!/bin/bash
# Deja un Reel listo para que el dueño lo suba a mano: bash prepara-subida.sh <ES|EN> <nn> <slug>
#   → para-subir/<CUENTA>-<nn>-<nombre>.mp4 (el mismo archivo que publicaría la cola, sin recomprimir), .txt (el texto tal como saldría, con sus cinco hashtags) y la portada.
SP=/tmp/claude-0/s/026694574786/scratchpad; ED=/home/user/finanziapp/marketing/educativo; cd $ED; C=$1; N=$2; S=$3; l=${S%%-*}; B=$C-$N-${S#*-}; D=$SP/para-subir
V=out-reels/$S/$l/reel.mp4; [ -f $V ] || { echo "FALTA $V"; exit 1; }
ln -f $V $D/$B.mp4 2>/dev/null || cp $V $D/$B.mp4
node -e "const t=require('./etiquetas.cjs').variar(require('fs').readFileSync('out-reels/$S/$l/texto.txt','utf8').trim(),'$l');require('fs').writeFileSync('$D/$B.txt',t+'\n');console.log('$B',[...t].length,'caracteres,',(t.match(/#[\p{L}\p{N}_]+/gu)||[]).length,'hashtags')"
cp out-reels/$S/$l/portada-diseno.jpg $D/portadas-$C/$B.jpg
