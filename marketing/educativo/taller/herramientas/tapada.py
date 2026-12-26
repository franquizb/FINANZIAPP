# ¿Se entiende cada palabra por encima de la música y los efectos? Medido en el sonido FINAL del Reel, no en el proyecto.
#   python tapada.py <reel.mp4> <tomas.json> [todas]
# Busca cada toma de voz dentro de la mezcla, la resta (con un filtro corto, por si hay medio paso de desfase) y compara,
# por bandas de 500 a 4.000 Hz, la voz con lo que queda. Nota de 0 a 1 (índice de inteligibilidad): por debajo de 0,5 cuesta entenderla.
# También avisa si en una palabra la voz del final no se parece a la toma (cortes, chasquidos encima, voz que falta).
import sys, json, os, signal, subprocess, numpy as np
signal.signal(signal.SIGPIPE, signal.SIG_DFL)
SR=22050
def lee(f): return np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-i',f,'-vn','-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout,np.int16).astype(float)/32768
M=lee(sys.argv[1]); L=json.load(open(sys.argv[2],encoding='utf-8')); todas=len(sys.argv)>3
B=[(355,710,.20),(710,1400,.25),(1400,2800,.32),(2800,5600,.23)]
nf=1; 
while nf<len(M)+8*SR: nf*=2
FM=np.fft.rfft(M,nf)
def bandas(x):
    n=len(x)
    if n<64: return [1e-12]*4
    X=np.abs(np.fft.rfft(x*np.hanning(n)))**2; f=np.fft.rfftfreq(n,1/SR); return [X[(f>=a)&(f<b)].sum()+1e-12 for a,b,_ in B]
R=[]; antes=0
for i,t in enumerate(L):
    v=lee(t['f']); c=np.fft.irfft(FM*np.conj(np.fft.rfft(v,nf)),nf)[:len(M)]; d=int(np.argmax(np.abs(c)))
    K=16; m=np.zeros(len(v)+2*K); a=max(0,d-K); z=min(len(M),d+len(v)+K); m[a-(d-K):a-(d-K)+z-a]=M[a:z]
    # filtro de 2K+1 pasos por mínimos cuadrados (sistema de Toeplitz)
    n=len(v); y=m[:n+2*K]; vv=np.concatenate([v,np.zeros(2*K)]); F=1
    while F<2*len(vv): F*=2
    V=np.fft.rfft(vv,F); r=np.fft.irfft(V*np.conj(V),F); p=np.fft.irfft(np.fft.rfft(y,F)*np.conj(V),F)[:2*K+1]
    A=np.array([[r[abs(j-k)] for k in range(2*K+1)] for j in range(2*K+1)]); h=np.linalg.solve(A+np.eye(2*K+1)*r[0]*1e-4,p)
    voz=np.convolve(v,h)[:len(y)]; resto=y-voz; par=1-(resto**2).sum()/((y**2).sum()+1e-12)
    J=t['f']+'.palabras.json'; W=json.load(open(J,encoding='utf-8')) if os.path.exists(J) else []
    W=W.get('palabras',W) if isinstance(W,dict) else W; tx=[q for q in t['t'].split() if any(ch.isalnum() for ch in q)]
    for k,w in enumerate(W):
        ini=w[0] if isinstance(w,list) else w.get('ini',w.get('i',0)) if isinstance(w,dict) else w
        sig=W[k+1] if k+1<len(W) else None; fin=(sig[0] if isinstance(sig,list) else sig.get('ini',sig.get('i',0)) if isinstance(sig,dict) else sig) if sig is not None else len(v)/SR-.1
        fin=min(fin,ini+.9); s0,s1=int(ini*SR)+K,int(fin*SR)+K
        if s1-s0<256: s1=s0+256
        b1,b2=bandas(voz[s0:s1]),bandas(resto[s0:s1]); q=sum(wt*min(1,max(0,(10*np.log10(x/y_)+15)/30)) for (x,y_,(_,_,wt)) in zip(b1,b2,B)); e=10*np.log10((voz[s0:s1]**2).mean()+1e-12)
        R.append(dict(i=i,t=(d/SR)+ini,w=tx[k] if len(tx)==len(W) else (w.get('t','?') if isinstance(w,dict) else f'#{k}'),q=q,e=e))
    print(f'  frase {i}: en {d/SR:5.2f} s · la voz explica el {100*par:.0f} % del sonido') if todas else None
if not R: print('sin tiempos de palabras'); sys.exit()
q=np.array([x['q'] for x in R]); ref=np.percentile([x['e'] for x in R],70); mal=[x for x in R if x['q']<.5 and x['e']>ref-22]
print(f"inteligibilidad media {q.mean():.2f} · peor décima {np.percentile(q,10):.2f} · palabras por debajo de 0,50: {len(mal)} de {len(R)}")
for x in mal[:60]: print(f"   {x['t']:5.1f} s «{x['w']}» {x['q']:.2f}")
