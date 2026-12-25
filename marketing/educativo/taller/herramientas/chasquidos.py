# Chasquidos al final (o al principio) de las tomas de ElevenLabs: tras un silencio se cuela el arranque de la frase siguiente.
# python3 -I chasquidos.py <tomas.json> …   ([{f,t}])  → amplitud y largo del ruido suelto
import sys, json, wave, re, os, struct
def lee(f):
    with wave.open(f) as w: sr=w.getframerate(); b=w.readframes(w.getnframes())
    return sr, memoryview(b).cast('h')
def suelto(f, U=.02, sil=.05, largo=.09):
    sr, a = lee(f); n = len(a); v = max(1, int(.005*sr)); E = [max(abs(min(a[i:i+v])), abs(max(a[i:i+v])))/32768 for i in range(0, n-v+1, v)]
    r = {}
    for lado, L in (('fin', E[::-1]), ('ini', E)):
        i = 0
        while i < len(L) and L[i] < U: i += 1          # silencio del borde
        borde = i*.005; j = i; q = 0
        while j < len(L):                                # el trozo suelto acaba cuando hay «sil» segundos seguidos en silencio
            if L[j] < U: q += 1
            else: q = 0
            j += 1
            if q*.005 >= sil: break
        t = (j-q-i)*.005
        if q*.005 >= sil and t <= largo and j < len(L): r[lado] = (max(L[i:j-q] or [0]), t, borde)
    return r
if __name__ == '__main__':
    for p in sys.argv[1:]:
        for k, x in enumerate(json.load(open(p))):
            raw = re.sub(r'-p\d+-t\d+\.wav$', '.wav', x['f']); s = suelto(raw)
            for l, (amp, t, b) in s.items(): print(os.path.basename(p)[6:-5], k, l, f'amplitud {amp:.2f} · {t*1000:.0f} ms · a {b*1000:.0f} ms del borde |', x['t'][-34:] if l=='fin' else x['t'][:34])
