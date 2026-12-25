# python3 -I tiempos.py linea.txt → tiempos por escena (relativos al corte)
import sys,json,re
t=open(sys.argv[1],encoding='utf-8').read(); i=t.index('{'); j=t.rindex('}'); d=json.loads(t[i:j+1])
E=d['escenas']
for f in d['frases']:
    k=f['esc']; a=E[k][0]; fin=E[k+1][0] if k+1<len(E) else d['total']
    print(f"E{k} corte {a:.2f} dura {fin-a:.2f} | voz {f['ini']-a:.2f}–{f['ini']+f['dur']-a:.2f} | M {[round(m-a,2) for m in f['marcas']]} | R {[r.split('@')[0]+'@'+format(float(r.split('@')[1])-a,'.2f') for r in f['res']]}")
print('total',d['total'])
