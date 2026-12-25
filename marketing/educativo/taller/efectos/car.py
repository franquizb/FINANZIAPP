# «car-globo»: el lazo se desinfla volando (pedorreta de globo que sube, da tumbos y se apaga). 1,22 s.
import numpy as np, wave
sr=44100; D=1.22; n=int(sr*D); t=np.arange(n)/sr; rng=np.random.default_rng(29)
u=t/D
f=230*(1+0.9*np.sin(np.pi*np.minimum(1,u*1.25))**0.8)*(1+0.16*np.sin(2*np.pi*7.5*t)+0.06*np.sin(2*np.pi*17*t))*(1-0.55*u**2.2)
ph=np.cumsum(f)/sr; x=2*(ph%1)-1
puls=(np.sin(2*np.pi*np.cumsum(28+26*u)/sr)>-0.25).astype(float); k=int(sr*0.004); puls=np.convolve(puls,np.ones(k)/k,'same')
x=np.tanh(2.2*x)*(.28+.72*puls)
r=rng.standard_normal(n); R=np.fft.rfft(r); fr=np.fft.rfftfreq(n,1/sr); R*=np.exp(-((fr-2600)/1700)**2); r=np.fft.irfft(R,n); r/=abs(r).max()
X=np.fft.rfft(x); X*=1/(1+(fr/2600)**4)*(1-np.exp(-(fr/170)**2)); x=np.fft.irfft(X,n); x/=abs(x).max()
env=np.minimum(1,t/0.012)*np.where(u<0.8,1-0.25*u,(1-0.2)*np.maximum(0,(1-u)/0.2)**0.8)
y=(0.8*x+0.35*r*(0.5+0.5*puls))*env; y*=0.72/abs(y).max()
w=wave.open('/home/user/finanziapp/marketing/educativo/cache-voz/sfx-car-globo.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((y*32767).astype(np.int16).tobytes()); w.close(); print('ok',len(y)/sr)
