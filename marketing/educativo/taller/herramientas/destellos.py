# ¿Hay más de dos destellos por segundo en un Reel? (personas fotosensibles)  python destellos.py <reel.mp4> …
# Destello = la luz media de la pantalla sube de golpe y vuelve a bajar en menos de 0,3 s. Da sospechas: míralas.
import subprocess, sys, numpy as np
for v in sys.argv[1:]:
    p = subprocess.run(['ffmpeg','-nostdin','-v','error','-i',v,'-vf','scale=36:64','-pix_fmt','gray','-f','rawvideo','-'],capture_output=True).stdout
    m = (np.frombuffer(p,np.uint8).reshape(-1,64,36).astype(float)/255).mean((1,2)); T = []
    for i in range(1,len(m)-9):
        if m[i]-m[max(0,i-3):i].min() > .1 and m[i]-m[i+1:i+9].min() > .1 and (not T or i-T[-1] > 3): T.append(i)
    mal = [T[i]/30 for i in range(len(T)-2) if T[i+2]-T[i] <= 30]
    print(('⚠ ' if mal else '✓ ')+'/'.join(v.split('/')[-3:-1]), len(T), 'destellos', 'tres en un segundo en '+', '.join(f'{t:.1f} s' for t in mal) if mal else '')
