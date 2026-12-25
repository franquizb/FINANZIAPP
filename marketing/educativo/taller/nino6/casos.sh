# Mira un caso de prueba en 16 fotogramas clave: bash casos.sh <nombre> <salida.jpg>
export SIN_GASTAR=1; SP=$(cd "$(dirname "$0")/.." && pwd); cd /home/user/finanziapp/marketing/educativo; export SORTEO_PRUEBA=$1 WHISPER_PY=$SP/venv-whisper/bin/python MOTOR=$SP/nino6/motor6.cjs
TS=$(flock $SP/tira.lock node $MOTOR es-no-tires-nino es --sin-voz --linea 2>&1 | python3 -c "
import sys,json
t=sys.stdin.read(); d=json.loads(t[t.find('{\n'):t.rfind('}')+1]); F=d['frases']; m0,m1,m2,m3,m4=[F[i]['marcas'] for i in range(5)]
T=[1.65, m0[1]+.35, m0[-2]-.1, m0[-1]+.45]+[x+.3 for x in m1]+[m2[0]+.6, m2[-1]+.5, m3[1]+1.7, m3[4]+.5, m4[1]+.7, d['escenas'][5][0]+2.4]
print(','.join(f'{x:.2f}' for x in sorted(T)[:18]))")
bash $SP/nino6/tira.sh es-no-tires-nino "$TS" "$2" 9 230
