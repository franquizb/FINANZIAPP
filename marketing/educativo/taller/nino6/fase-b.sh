#!/bin/bash
# FASE B de es-no-tires-nino: con los números confirmados hace la voz que falta, el vídeo, la portada, el texto y el control, de un tirón (8-10 min).
#   bash fase-b.sh            lee nino6/numeros.json (lo deja numeros.py), rellena la constante SORTEO y lo hace todo
#   bash fase-b.sh --ver      solo enseña qué dirá la voz y qué cobra cada terminación: no escribe nada ni gasta créditos
#   bash fase-b.sh --a-mano   usa la constante SORTEO tal como la hayas escrito tú en el archivo (no lee numeros.json)
#   bash fase-b.sh --forzar   sigue aunque falte la segunda fuente (solo si el supervisor lo dice)
#   bash fase-b.sh --voz-google          PLAN B, sin créditos de ElevenLabs: las siete frases con la voz de Google de los Reels de antes
#   bash fase-b.sh --ensayo --voz-google ensayo de punta a punta con números inventados, en nino6/prueba/ensayo-google/ (no toca out-reels ni la constante)
# Se puede repetir sin miedo: las tomas de voz buenas quedan guardadas y no se vuelven a pagar.
# Códigos: 1 números mal copiados · 3 una frase no dice el texto (repite la misma orden) · 4 falta la segunda fuente · 5 render · 6 ElevenLabs sin créditos (plan B)
set -uo pipefail
SP=$(cd "$(dirname "$0")/.." && pwd); S=$SP/nino6; ED=/home/user/finanziapp/marketing/educativo; SLUG=es-no-tires-nino; F=$ED/reels-voz/extenso-nino-tirar-es.js; OUT=$ED/out-reels/$SLUG/es
export WHISPER_PY=$SP/venv-whisper/bin/python; unset SORTEO_PRUEBA DESTINO REELS MOTOR VOZ_NINO ENSAYO_NINO; VER=0; MANO=0; FORZAR=0; GOOGLE=0; ENSAYO=0; LLAMADA="$*"; for a in "$@"; do case "$a" in --ver) VER=1;; --a-mano) MANO=1;; --forzar) FORZAR=1;; --voz-google) GOOGLE=1;; --ensayo) ENSAYO=1;; *) echo "no entiendo «$a»"; exit 1;; esac; done
T0=$(date +%s); paso(){ echo; echo "── [$(( $(date +%s) - T0 )) s] $1"; }; falla(){ echo "✗ $1"; exit "${2:-1}"; }; cd "$ED"
[ -n "${SIN_GASTAR:-}" ] && [ $VER = 0 ] && falla "SIN_GASTAR está puesto y no deja grabar la voz: lanza la misma orden sin él"
[ $GOOGLE = 1 ] && export VOZ_NINO=google INTENTOS=4
if [ $ENSAYO = 1 ]; then
  [ $GOOGLE = 1 ] || falla "--ensayo va siempre con --voz-google: así no gasta créditos de ElevenLabs"
  export ENSAYO_NINO=1 SORTEO_PRUEBA=ejemplo REELS="$S/prueba/ensayo-google" MOTOR="$S/motor6.cjs"; export DESTINO="$REELS/$SLUG"; OUT=$DESTINO/es; mkdir -p "$OUT"; echo "ENSAYO con números inventados: todo va a $OUT"
fi

paso "1/7 · números"
if [ $MANO = 0 ] && [ $ENSAYO = 0 ]; then
  python3 - "$S/numeros.json" "$F" "$S/ver.json" $VER $FORZAR <<'P' || exit $?
import json,sys,re,time
j,f,v,ver,forzar=sys.argv[1:]; ver=ver=='1'; forzar=forzar=='1'
try: d=json.load(open(j))
except Exception: print('✗ no hay numeros.json: lanza antes  python3 numeros.py'); sys.exit(4)
N,C=d['numeros'],d['confirmado']; falta=[k for k in ('primero','segundo','tercero','dos','reintegros') if not C.get(k)]
print('números de las',d['hora'],'UTC'); 
if falta and not forzar: print('✗ sin segunda fuente: '+', '.join(falta)+'. Lanza  python3 numeros.py <dirección de otra noticia>'); sys.exit(4)
for k in ('tres','cuatro'):
    if not C.get(k): print(f'⚠ {k}: sin confirmar en dos fuentes; el vídeo saldrá sin enseñarlas'); N[k]=[]
q=lambda L:'['+', '.join(f"'{x}'" for x in L)+']'
nuevo="const SORTEO = {\n  primero: '%s', segundo: '%s', tercero: '%s',\n  cuatro: %s,\n  tres: %s,\n  dos: %s,\n  reintegros: %s\n};"%(N['primero'],N['segundo'],N['tercero'],q(N['cuatro']),q(N['tres']),q(N['dos']),q(N['reintegros']))
print(nuevo); json.dump(N,open(v,'w'))
if ver: sys.exit(0)
t=open(f,encoding='utf8').read(); open(v.replace('ver.json','extenso-nino-tirar-es.antes.js'),'w',encoding='utf8').write(t)
t,n=re.subn(r"^const SORTEO = \{\n.*?^\};$",lambda m:nuevo,t,flags=re.M|re.S); assert n==1,n; open(f,'w',encoding='utf8').write(t); print('escrito en el Reel')
P
fi
[ $VER = 1 ] && [ $MANO = 0 ] && export SORTEO_PRUEBA=$(cat "$S/ver.json")
node -e "
const m=require('$F'),{limpiar}=require('./voz.cjs'),r=m.pildoras['$SLUG'];
if(m.CEROS){console.log('✗ la constante SORTEO sigue a ceros');process.exit(1)}
console.log('\nLA VOZ DIRÁ:');m.DEPENDEN.forEach(i=>console.log('  '+limpiar(m.GUION[i][1])));
console.log('\nLA TABLA: acaba en '+m.DATOS.re.join(' · ')+' → 20 €   |   '+m.DATOS.dos.map(d=>d.t+' → '+d.v+' €').join(' · ')+'   |   '+m.DATOS.pp+' → 100 €'+(m.DATOS.suma?'   |   ejemplo de la suma: '+m.DATOS.suma.t+' = '+m.DATOS.suma.L.join(' + ')+' = '+m.DATOS.suma.total+' €':''));
m.REV.A.forEach(a=>console.log('⚠ '+a)); console.log((m.GOOGLE?'voz de Google, las siete frases: 0 créditos de ElevenLabs':'voz: '+m.CARACTERES.reduce((a,b)=>a+b,0)+' caracteres')+' · texto: '+[...r.texto.es].length+' caracteres');" 2>&1 | grep -v "cuadra" || true
node -e "const m=require('$F');process.exit(m.CEROS?1:0)" >/dev/null 2>&1 || falla "los números no pasan las comprobaciones del archivo: lee las líneas ✗ de arriba"
[ $VER = 1 ] && exit 0
( "$WHISPER_PY" -c "from faster_whisper import WhisperModel;WhisperModel('small',device='cpu',compute_type='int8')" >/dev/null 2>&1 & )   # calienta el modelo mientras se graba

paso "2/7 · $([ $GOOGLE = 1 ] && echo 'voz de Google (plan B): las siete frases' || echo 'voz de las tres frases con números')"
bash "$SP/drive.sh" "$S/fase-b-voz.sh" 2>&1 | grep -v "keyFilename\|cuadra"; c=${PIPESTATUS[0]}
if [ "$c" -eq 6 ]; then echo; echo "✗ ELEVENLABS NO TIENE CRÉDITOS (contesta 401 o 402). No insistas: usa el PLAN B, con la voz de Google y los mismos números:"; echo "    bash $S/fase-b.sh ${LLAMADA:+$LLAMADA }--voz-google"; exit 6; fi
[ "$c" -eq 0 ] || falla "la voz no ha salido bien (código $c). Repite la misma orden: solo se vuelve a grabar la frase mala" 3

paso "3/7 · vídeo"
export SIN_GASTAR=1   # a partir de aquí no se graba nada más
[ -f "$OUT/reel.mp4" ] && mv "$OUT/reel.mp4" "$S/reel-anterior.mp4"
flock "$SP/render.lock" node "${MOTOR:-reel-rapido.cjs}" $SLUG es --partes=${PARTES:-4} 2>&1 | grep -E "✓ es-|⚠|✗|rror" | tail -6; [ -s "$OUT/reel.mp4" ] || falla "no hay vídeo: repite la orden (la voz ya está pagada)" 5

paso "4/7 · volumen"
lufs(){ ffmpeg -nostats -hide_banner -i "$OUT/reel.mp4" -af ebur128 -f null - 2>&1 | sed -n '/Summary/,$p' | awk '/ I:/{print $2; exit}'; }; L=$(lufs); echo "sale a $L LUFS"
if python3 -c "import sys;sys.exit(0 if abs(float('$L')+14)>0.8 else 1)"; then bash "$SP/normalizar.sh" "$OUT/reel.mp4"; echo "ahora a $(lufs) LUFS"; fi

paso "5/7 · portada con los números"
flock "$SP/tira.lock" node "$S/portada-fase.cjs" 2>&1 | grep -v cuadra || echo "⚠ la portada con números ha fallado; la de siempre: node portada.js $SLUG es"

paso "6/7 · control"
QC="$SP/mi-qc.sh"; if [ $ENSAYO = 1 ]; then sed "s#out-reels/#$REELS/#g; s#supervisor/#nino6/prueba/qc/#g" "$QC" > "$S/prueba/qc.sh"; QC="$S/prueba/qc.sh"; mkdir -p "$S/prueba/qc"; fi
bash "$QC" $SLUG es 2>&1 | grep -v cuadra; "$WHISPER_PY" "$SP/parpadeo.py" "$OUT/reel.mp4" 2>&1 | tail -4
node -e "
const fs=require('fs'),m=require('$F'),t=fs.readFileSync('$OUT/texto.txt','utf8'),N=m.N,todos=[N.primero,N.segundo,N.tercero,...N.cuatro,...N.tres,...N.dos],f=todos.filter(x=>!t.includes(x));
console.log(f.length?'✗ faltan en el texto: '+f:'✓ los '+todos.length+' números están en el texto'); if($MANO||$ENSAYO)process.exit(0);
const J=JSON.parse(fs.readFileSync('$S/numeros.json','utf8')).numeros,ig=['primero','segundo','tercero','cuatro','tres','dos','reintegros'].filter(k=>N[k].length&&String(N[k])!==String(J[k])); console.log(ig.length?'✗ el Reel no lleva los números de numeros.json: '+ig:'✓ el Reel lleva los mismos números que numeros.json');" 2>&1 | grep -v cuadra

paso "7/7 · hoja para mirar"
MIRAR="$S/MIRAR.jpg"; [ $ENSAYO = 1 ] && MIRAR="$REELS/MIRAR.jpg"; bash "$S/mirar.sh" "$OUT/reel.mp4" "$MIRAR"
echo; echo "✓ TERMINADO en $(( $(date +%s) - T0 )) s"; echo "vídeo:    $OUT/reel.mp4"; echo "portada:  $OUT/portada-diseno.jpg"; echo "texto:    $OUT/texto.txt"; echo "mirar:    $MIRAR"; [ $ENSAYO = 1 ] && { echo "ENSAYO: esto no se publica"; exit 0; }; echo "publicar: NODE_USE_ENV_PROXY=1 bash $SP/drive.sh $ED/reprogramar.cjs es $SLUG --ya"
