# Hoja de fotogramas de un Reel: bash tira.sh <slug> <t1,t2,…|ini:fin:paso> <salida.jpg> [columnas=8] [ancho=270]   (con SORTEO_PRUEBA=… para el del Niño)
export SIN_GASTAR=1; SP=$(cd "$(dirname "$0")/.." && pwd); ED=/home/user/finanziapp/marketing/educativo; S=$1; T=$2; O=$(realpath -m "$3"); C=${4:-8}; A=${5:-270}; D=$(mktemp -d "$SP/nino6/f/t-XXXXXX")
case "$T" in *:*) T=$(python3 -c "a,b,p=map(float,'$T'.split(':'));n=int(round((b-a)/p))+1;print(','.join(f'{a+i*p:.3f}' for i in range(n)))");; esac
cd $ED; flock $SP/tira.lock node ${MOTOR:-reel-rapido.cjs} $S es ${VOZ:---sin-voz} --tiempos=$T --salida=$D 2>&1 | grep -v "^✓\|cuadra" | head -12
python3 - "$O" "$C" "$A" "$T" $D/t-*.jpg <<'P'
import sys
from PIL import Image, ImageDraw
o,c,w,t=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4].split(','); fs=sys.argv[5:]; c=min(c,len(fs)); h=w*16//9; R=(len(fs)+c-1)//c
W=Image.new('RGB',(w*c,h*R),(20,20,20)); d=ImageDraw.Draw(W)
for i,f in enumerate(fs):
    W.paste(Image.open(f).resize((w,h),Image.LANCZOS),((i%c)*w,(i//c)*h)); d.rectangle(((i%c)*w,(i//c)*h,(i%c)*w+46,(i//c)*h+14),fill=(0,0,0)); d.text(((i%c)*w+3,(i//c)*h+2),t[i],fill=(255,255,0))
W.save(o,quality=86); print(o,W.size)
P
