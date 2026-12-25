# ¿Se ha quedado encendido el desenfoque de latigazo? Con él desaparecen los bordes verticales (o los horizontales) de toda la zona sin rótulos.
# Uso: python borroso.py [--ver=a,b] <reel.mp4> …   → tramos con la imagen barrida; más de 6 fotogramas seguidos (0,2 s) = atascado
import subprocess, sys, numpy as np
W, H = 270, 480; ver = [a for a in sys.argv[1:] if a.startswith('--ver=')]; vs = [a for a in sys.argv[1:] if not a.startswith('--')]
for v in vs:
    p = subprocess.run(['ffmpeg', '-v', 'error', '-i', v, '-vf', f'scale={W}:{H}', '-pix_fmt', 'gray', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE).stdout
    F = np.frombuffer(p, np.uint8).reshape(-1, H, W).astype(np.float32); Z = F[:, int(.29 * H):int(.70 * H), 8:-8]
    a = np.percentile(np.abs(np.diff(Z, axis=2)), 99.3, axis=(1, 2)); b = np.percentile(np.abs(np.diff(Z, axis=1)), 99.3, axis=(1, 2)); q = np.minimum(a / (b + 1), b / (a + 1)); m = np.minimum(a, b)
    if ver: x, y = map(float, ver[0][6:].split(',')); print(' '.join(f'{i / 30:.2f}:{a[i]:.0f}/{b[i]:.0f}' for i in range(int(x * 30), int(y * 30))))
    malos = np.where((m < 14) & (q < .5))[0]; tr = []
    for i in malos:
        if tr and i - tr[-1][1] <= 2: tr[-1][1] = i
        else: tr.append([i, i])
    at = [t for t in tr if t[1] - t[0] >= 6]
    print(('⚠ ' if at else '✓ ') + '/'.join(v.split('/')[-3:-1]), len(F), 'f ·', ' | '.join(f'{x / 30:.2f}-{y / 30:.2f}s' + (' ATASCADO' if y - x >= 6 else '') for x, y in tr) or 'ninguno')
