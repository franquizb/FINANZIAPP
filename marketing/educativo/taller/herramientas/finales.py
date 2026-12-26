# Dibuja el tono del último segundo de cada toma: python finales.py <tomas.json> <etiquetas.json> <etiqueta>…
import sys, json, subprocess, numpy as np
SR=16000; L=json.load(open(sys.argv[1])); E=json.load(open(sys.argv[2])); Q=sys.argv[3:]
def f0(s):
    s=s-s.mean(); s=s*np.hanning(len(s)); n=len(s); F=np.fft.rfft(s,2*n); r=np.fft.irfft(np.abs(F)**2)[:n]; w=np.hanning(n); W=np.fft.rfft(w,2*n); rw=np.fft.irfft(np.abs(W)**2)[:n]; r=r/(rw+1e-9); r/=r[0]+1e-12
    lo,hi=SR//260,SR//55; k=np.arange(lo,hi); v=r[lo:hi]; m=v.max(); 
    if m<.5: return 0
    p=[i for i in range(1,len(v)-1) if v[i]>v[i-1] and v[i]>=v[i+1] and v[i]>.86*m]   # el primer pico alto: evita saltar a la octava de abajo
    return SR/(k[p[0]] if p else k[int(v.argmax())])
for q in Q:
    x=L[E.index(q)]; a=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-i',x['f'],'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout,np.int16).astype(float)/32768
    e=np.abs(a); fin=np.where(e>.03)[0][-1]; T=[]
    for i in range(0,len(a)-800,320):
        s=a[i:i+800]; T.append((i/SR,f0(s) if np.sqrt((s**2).mean())>.012 else 0,np.sqrt((s**2).mean())))
    T=np.array(T); v=T[T[:,1]>0]; med=np.median(v[:,1]); C=v[v[:,0]>fin/SR-1.0]
    print(f"{q} tono medio {med:.0f} Hz | …{x['t'][-46:]}"); print('   ',' '.join(f"{12*np.log2(f/med):+.0f}" for _,f,_ in C)); u=C[-6:,1]; print(f"    final: {12*np.log2(np.median(u)/med):+.1f} semitonos sobre su media; últimos 0,12 s frente a 0,3 s antes: {12*np.log2(np.median(C[-4:,1])/np.median(C[-14:-7,1])):+.1f}")
