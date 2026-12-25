# ¿«c/z» interdental o «s»? Mide, dentro de cada toma, el ruido agudo (4–9,5 kHz) en las c/z y en las s de la misma frase. La z de España apenas tiene energía ahí; la s, mucha.
import sys,wave,re,numpy as np,os
from faster_whisper import WhisperModel
m=WhisperModel('small',device='cpu',compute_type='int8')
for f in sys.argv[1:]:
    w=wave.open(f); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
    y=np.interp(np.arange(int(len(x)*16000/sr))*sr/16000,np.arange(len(x)),x).astype(np.float32)
    seg,_=m.transcribe(y,language='es',word_timestamps=True); W=[q for s in seg for q in s.words]
    h=int(.005*sr); n=int(.02*sr); F=[]
    for i in range(0,len(x)-n,h):
        X=np.abs(np.fft.rfft(x[i:i+n]*np.hanning(n)))**2; q=np.fft.rfftfreq(n,1/sr); F.append((i/sr+.01,X[(q>4000)&(q<9500)].sum(),X[(q>150)&(q<3500)].sum()))
    F=np.array(F); ref=np.percentile(F[:,2],90); print('\n'+os.path.basename(f),' '.join(q.word.strip() for q in W))
    for q in W:
        p=q.word.strip().lower()
        if not re.search(r'c[eiéí]|z|s',p): continue
        a=F[(F[:,0]>=q.start-.03)&(F[:,0]<=q.end+.03)]
        r=10*np.log10((a[:,1]+1e-12)/ref); sorda=(10*np.log10((a[:,1]+1e-12)/(a[:,2]+1e-12)))
        k=np.argmax(np.where(sorda>-3,r,-99)); print(f'   {p:16s} {q.start:5.2f}-{q.end:5.2f}  ruido agudo {r[k]:6.1f} dB (respecto a las vocales) en {a[k,0]:.2f} s')
