#!/bin/bash
# Cambia en la cola, a su misma hora, los Reels cuyo archivo acaba de cambiar: bash cambia-cola.sh "es slug" "en slug" …
SP=/tmp/claude-0/s/026694574786/scratchpad; cd /home/user/finanziapp/marketing/educativo
for x in "$@"; do set -- $x; R=$(NODE_USE_ENV_PROXY=1 bash $SP/drive.sh reprogramar.cjs $1 $2 2>&1 | grep -v "keyFilename\|UNDICI\|trace-warnings"); echo "$R" | grep -q "✓ $2 reprogramado" && echo "✓ $2 $(echo "$R" | grep -o "reprogramado para .*")" || { echo "✗ $2"; echo "$R" | tail -4; }; done
