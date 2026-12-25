# ajusta-efectos.py <spec.json> [margen dB=4] → factor por efecto para que la voz quede «margen» dB por encima (300-4.000 Hz) en el 75 % de los instantes en que suenan a la vez
import json,sys,wave,numpy as np
S=json.load(open(sys.argv[1])); MG=float(sys.argv[2]) if len(sys.argv)>2 else 4; SR=44100; N=int(S['total']*SR)+SR; h=int(.05*SR)
def lee(f):
    w=wave.open(f); x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float)/32768
    return x.reshape(-1,w.getnchannels()).mean(1) if w.getnchannels()>1 else x
def banda(x): X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X[(f<300)|(f>4000)]=0; return np.fft.irfft(X,len(x))
rms=lambda x: np.sqrt(np.add.reduceat(x**2,np.arange(0,len(x)-h,h))/h+1e-14)
v=np.zeros(N)
for f in S['frases']: x=lee(f['archivo']); a=int(f['ini']*SR); v[a:a+len(x)]+=x[:N-a]
v*=10**(-1.5/20)/np.max(np.abs(v)); V=rms(banda(v)); ref=np.percentile(V[V>1e-3],60); viva=V>ref*.4; out={}
for s in S['sonidos']:
    x=lee(s['archivo'])*s.get('vol',.3)
    if s.get('fin') is not None: x=x[:max(1,int((s['fin']-s['ini'])*SR))]
    y=np.zeros(N); a=int(max(0,s['ini'])*SR); b=min(N,a+len(x)); y[a:b]=x[:b-a]; E=rms(banda(y)); m=viva&(E>ref*.12)
    n=s['archivo'].split('sfx-')[1][:-4]
    if m.sum()==0: k=1
    else: d=20*np.log10(V[m]/E[m]); k=10**(min(0,np.percentile(d,25)-MG)/20)
    out[n]=min(out.get(n,1),k)
print('{ '+', '.join(f"'{n}': {k:.2f}" for n,k in out.items() if k<0.97)+' }')
