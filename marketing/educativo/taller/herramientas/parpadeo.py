# Busca parpadeos: zonas de la imagen iguales antes y después, y distintas en medio (un cartel que se vuelve transparente un instante).
# Uso: python parpadeo.py <reel.mp4> [...]   →  tiempo, parte de la pantalla que parpadea y cuánto cambia. Unos 5 s por vídeo.
# Da sospechas, no fallos: un estallido o un golpe de cámara también salen. Se miran con parpadeo-hoja.py.
import sys, subprocess, numpy as np
from concurrent.futures import ProcessPoolExecutor
W, H, BX, BY = 135, 240, 9, 10

def cuadros(f):
    p = subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-threads', '2', '-i', f, '-vf', f'scale={W}:{H}:flags=area,fps=30,format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
    a = np.frombuffer(p, np.uint8)
    n = len(a) // (W * H)
    return a[:n * W * H].reshape(n, H, W).astype(np.int16)

def dif(a, k):
    """Diferencia media por bloques entre cada fotograma y el que va k después."""
    n = len(a) - k
    r = np.empty((n, H // BY, W // BX), np.float32)
    for i in range(0, n, 64):
        j = min(n, i + 64)
        r[i:j] = np.abs(a[i + k:j + k] - a[i:j]).reshape(j - i, H // BY, BY, W // BX, BX).mean((2, 4))
    return r

def mira(f):
    a = cuadros(f)
    n = len(a)
    vistos = []
    for k in (5, 9, 13):
        uno, dos = dif(a, k), dif(a, 2 * k)
        for i in range(k, n - k):
            quieto = dos[i - k] < 5
            if quieto.mean() < .12:
                continue
            m2 = np.minimum(uno[i - k], uno[i])
            m = quieto & (m2 > 14)
            if m.mean() >= .10:
                vistos.append((i / 30, float(m.mean()), float(m2[m].mean())))
    vistos.sort()
    grupos = []
    for v in vistos:
        if grupos and v[0] - grupos[-1][-1][0] < .35:
            grupos[-1].append(v)
        else:
            grupos.append([v])
    nombre = f.split('out-reels/')[-1].split('/')[0]
    return f'{nombre} {n/30:.1f}s · ' + ('sin parpadeos' if not grupos else ' | '.join(f'{g[0][0]:.2f}-{g[-1][0]:.2f}s {max(x[1] for x in g)*100:.0f}% Δ{max(x[2] for x in g):.0f}' for g in grupos))

if __name__ == '__main__':
    with ProcessPoolExecutor(3) as ex:
        for r in ex.map(mira, sys.argv[1:]):
            print(r, flush=True)
