# Hoja de sospechas de parpadeo: por cada «slug segundo», el fotograma de antes, el de en medio y el de después.
# Uso: python3 -I parpadeo-hoja.py <salida.jpg> [--sep=0.30] slug@segundo slug@segundo ...
import sys, subprocess, tempfile, os
from concurrent.futures import ThreadPoolExecutor
ED = '/home/user/finanziapp/marketing/educativo'
args = sys.argv[1:]
sep = 0.30
for a in list(args):
    if a.startswith('--sep='):
        sep = float(a[6:]); args.remove(a)
salida, items = args[0], [x.split('@') for x in args[1:]]
tmp = tempfile.mkdtemp(prefix='parp-', dir='/tmp/claude-0/s/026694574786/scratchpad')
def uno(q):
    n, slug, t, k, d = q
    f = f'{ED}/out-reels/{slug}/{slug[:2]}/reel.mp4'
    seg = max(0, float(t) + d)
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-ss', f'{seg:.3f}', '-i', f, '-frames:v', '1', '-vf',
                    f"scale=180:320,drawtext=text='{n+1} {seg:.2f}':x=6:y=6:fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.7",
                    '-q:v', '3', f'{tmp}/{n:02d}{k}.jpg'], check=False)
trabajos = [(n, s, t, k, d) for n, (s, t) in enumerate(items) for k, d in (('a', -sep), ('b', 0), ('c', sep))]
with ThreadPoolExecutor(6) as ex:
    list(ex.map(uno, trabajos))
fs = sorted(os.path.join(tmp, x) for x in os.listdir(tmp))
lista = os.path.join(tmp, 'l.txt')
open(lista, 'w').write(''.join(f"file '{x}'\n" for x in fs))
subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lista, '-vf', f'tile=12x{(len(items)+3)//4}', '-frames:v', '1', '-q:v', '3', salida])
print(len(fs), 'fotogramas →', salida)
for n, (s, t) in enumerate(items):
    print(n + 1, s, t)
