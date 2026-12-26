# Claridad de la voz en los tres primeros segundos (y en todo el Reel): python arranque-voz.py <audio o vídeo> <tomas.json> [segundos=3]
import sys, numpy as np
SP='/tmp/claude-0/s/026694574786/scratchpad/'; src=open(SP+'tapada.py',encoding='utf-8').read(); src=src[:src.index("if not R:")]; s=float(sys.argv[3]) if len(sys.argv)>3 else 3.0; v=sys.argv[1]; sys.argv=sys.argv[:3]
g={}; exec(compile(src,'t','exec'),g); R=g['R']; q=np.array([r['q'] for r in R]); t=np.array([r['t'] for r in R]); a=q[t<s]
print('arranque %.2f (tapadas %d de %d) · todo %.2f (tapadas %d de %d)'%(a.mean(),(a<.5).sum(),len(a),q.mean(),(q<.5).sum(),len(q)))
