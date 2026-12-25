# Efectos propios de la mañana de Reyes → cache-voz/sfx-rey-*.wav (44,1 kHz, mono). Síntesis sencilla; semilla fija.
import numpy as np, wave
SR=44100; OUT='/home/user/finanziapp/marketing/educativo/cache-voz/sfx-rey-'; R=np.random.default_rng(6)
T=lambda d: np.arange(int(d*SR))/SR
def guarda(n,x,pico=.85):
    x=x/np.abs(x).max()*pico; k=int(.004*SR); x[:k]*=np.linspace(0,1,k); x[-k:]*=np.linspace(1,0,k)
    w=wave.open(OUT+n+'.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype(np.int16).tobytes()); w.close(); print(n,round(len(x)/SR,2))
def banda(x,a,b,s=.25):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); g=np.exp(-.5*(np.log(np.maximum(f,1)/np.sqrt(a*b))/(np.log(b/a)*s*2))**2); return np.fft.irfft(X*g,len(x))
def tono(f,d): return np.sin(2*np.pi*np.cumsum(np.broadcast_to(f,(int(d*SR),)))/SR)
# aspiradora de papel con gruñido: rugido grave con temblor + soplido que sube + papeles
def traga(d,a,b):
    t=T(d); u=t/d; e=a+(b-a)*u**1.4; so=banda(R.standard_normal(len(t)),500,2600)*3; so2=banda(R.standard_normal(len(t)),2500,7000)*2*(R.random(len(t))>.0)
    pap=np.zeros(len(t)); 
    for i in range(int(26*d)):
        k=R.integers(0,len(t)-2200); g=banda(R.standard_normal(2200),2500,9000)*np.hanning(2200); pap[k:k+2200]+=g*R.uniform(.4,1)
    f=74+26*u+5*np.sin(2*np.pi*7*t); gr=np.tanh(3*(tono(f,d)+.5*tono(2.02*f,d)+.35*tono(3.05*f,d)))*(.6+.4*np.sin(2*np.pi*27*t)); return e*(so*.9+so2*.35+pap*1.1+gr*.5)
guarda('traga',traga(.46,.75,1)); guarda('traga2',traga(1.05,.05,.78))
# marimba: catorce notas de escala pentatónica que suben
esc=[0,2,4,7,9]; 
def nota(f,d=.5): t=T(d); return tono(f,d)*np.exp(-t*11)+.35*tono(3.93*f,d)*np.exp(-t*26)+.12*tono(9.2*f,d)*np.exp(-t*60)+.25*banda(R.standard_normal(len(t)),900,3000)*np.exp(-t*160)
for i in range(14): guarda(f'nota{i}',nota(392*2**((esc[i%5]+12*(i//5))/12)),.7)
# ¡pum!: tapón, tapa que salta y muelle que vibra, cada uno un tono más alto
for i in range(5):
    d=.75; t=T(d); f0=170*2**([0,2,4,5,7][i]/12); x=tono(f0*(1+1.6*np.exp(-t*34)),d)*np.exp(-t*13)*1.0+banda(R.standard_normal(len(t)),700,5000)*3*np.exp(-t*55); v=tono(f0*2.5*(1+.32*np.exp(-t*2.5)*np.sin(2*np.pi*13*t)),d)*np.exp(-t*5.2)*.34; n=np.zeros(len(t)); q=nota(784*2**([0,2,4,5,7][i]/12),.5); n[:len(q)]=q*.38; guarda(f'pum{i}',x+v+n,.85)
# hipo de saco: glotis que se corta hacia arriba
d=.26; t=T(d); f=190+520*np.clip((t-.05)/.07,0,1)**1.5; x=np.tanh(2.2*(tono(f,d)+.5*tono(2*f,d)))*np.where(t<.13,np.clip(t/.03,0,1),np.exp(-(t-.13)*60)); guarda('hipo',banda(x,300,1800)*2+x*.3,.7)
# roscón que se parte: corteza que cruje y ¡plop!
d=.8; t=T(d); x=np.zeros(len(t))
for i in range(34):
    k=int(R.uniform(0,.42)**.8*SR); L=int(R.uniform(.004,.013)*SR); x[k:k+L]+=banda(R.standard_normal(L),900,5000)*R.uniform(.3,1)*np.hanning(L)
k=int(.45*SR); L=len(t)-k; tt=np.arange(L)/SR; x[k:k+L]+=.5*np.sin(2*np.pi*np.cumsum(240+900*np.clip(tt/.05,0,1))/SR)*np.exp(-tt*26); guarda('roscon',x,.8)
