# ENSAYO: monta es-no-tires-nino con números inventados y lo deja en nino6/prueba/, nunca en out-reels/. bash ensayo.sh [ejemplo|raro1|…]
export SIN_GASTAR=1; SP=$(cd "$(dirname "$0")/.." && pwd); cd /home/user/finanziapp/marketing/educativo; export SORTEO_PRUEBA=${1:-ejemplo} WHISPER_PY=$SP/venv-whisper/bin/python DESTINO=$SP/nino6/prueba; T0=$(date +%s)
flock $SP/render.lock node $SP/nino6/motor6.cjs es-no-tires-nino es --sin-voz --partes=${PARTES:-3} 2>&1 | grep -v "cuadra" | tail -4
mv $SP/nino6/prueba/es/reel-sin-voz.mp4 $SP/nino6/prueba/ENSAYO-numeros-inventados-$SORTEO_PRUEBA.mp4; echo "ensayo en $(( $(date +%s) - T0 )) s: $SP/nino6/prueba/ENSAYO-numeros-inventados-$SORTEO_PRUEBA.mp4"
