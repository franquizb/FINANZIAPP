#!/bin/bash
# Créditos de ElevenLabs gastados de verdad en el mes de pago (gratis, solo lee): bash saldo.sh [desde=2026-12-10] [cupo=30000]
# La clave no deja leer la suscripción, pero sí las estadísticas de uso. Desde el 25-dic-2026 sabemos que multilingual v2 cuesta 0,4 créditos por letra, no 1.
D=${1:-2026-12-10}; C=${2:-30000}; a=$(date -u -d "$D" +%s)000; b=$(date -u +%s)000
q(){ curl -sS -m 25 "https://api.elevenlabs.io/v1/usage/character-stats?start_unix=$a&end_unix=$b&metric=$1" | python3 -I -c "import sys,json; d=json.load(sys.stdin); print(int(sum(sum(v) for v in d['usage'].values())))"; }
g=$(q credits); l=$(q tts_characters); echo "gastados $g créditos ($l letras) desde el $D · quedan unos $((C-g)) si el cupo es de $C"
