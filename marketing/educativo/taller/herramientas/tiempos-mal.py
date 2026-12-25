# ¿Hay tomas con los tiempos de las palabras apelotonados? python3 -I tiempos-mal.py   (mira todo cache-voz en un segundo)
import json, glob, os, wave, time
C = '/home/user/finanziapp/marketing/educativo/cache-voz/'; n = 0; mal = []
for p in glob.glob(C + '*.wav.palabras.json'):
    w = p[:-len('.palabras.json')]
    if not os.path.exists(w): continue
    try: P = json.load(open(p))
    except Exception: continue
    if not P or not isinstance(P[0], list): continue
    n += 1
    with wave.open(w) as f: d = f.getnframes() / f.getframerate()
    atras = [i for i in range(1, len(P)) if P[i][0] < P[i-1][0] - .02]; cero = sum(1 for a, b in P if b - a < .02)
    if atras or cero > 2 or P[-1][1] < d - 1.2: mal.append((os.path.getmtime(p), os.path.basename(w), f'dura {d:.2f}', f'acaba {P[-1][1]:.2f}', f'atrás {atras}', f'sin duración {cero}'))
print(n, 'tomas miradas,', len(mal), 'dudosas')
for m in sorted(mal): print(time.strftime('%d-%b %H:%M', time.gmtime(m[0])), *m[1:])
