# Efectos propios de la centralita (es-una-persona) → cache-voz/sfx-cen-*.wav (44,1 kHz, mono). Síntesis propia; semilla fija. Sin sintonías reconocibles.
import numpy as np, wave
SR=44100; OUT='/home/user/finanziapp/marketing/educativo/cache-voz/sfx-cen-'; R=np.random.default_rng(25)
T=lambda d: np.arange(int(d*SR))/SR
def guarda(n,x,pico=.85):
    x=x/np.abs(x).max()*pico; k=int(.004*SR); x[:k]*=np.linspace(0,1,k); x[-k:]*=np.linspace(1,0,k)
    w=wave.open(OUT+n+'.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype(np.int16).tobytes()); w.close(); print(n,round(len(x)/SR,2))
def banda(x,a,b,s=.25):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); g=np.exp(-.5*(np.log(np.maximum(f,1)/np.sqrt(a*b))/(np.log(b/a)*s*2))**2); return np.fft.irfft(X*g,len(x))
def tono(f,d): return np.sin(2*np.pi*np.cumsum(np.broadcast_to(f,(int(d*SR),)))/SR)
# parloteo de máquina: sílabas sin palabras, con dos formantes que saltan y timbre metálico
def bla(d,semilla):
    r=np.random.default_rng(semilla); N=int(d*SR); x=np.zeros(N); t0=0; V=[(760,1250),(420,2150),(520,960),(340,2500),(640,1700)]
    while t0<d-.05:
        L=r.uniform(.075,.12); n=min(N-int(t0*SR),int(L*SR)); t=np.arange(n)/SR; f=r.choice([262,294,330,349,392])*(1+.05*np.sin(np.pi*t/L)); ph=np.cumsum(f)/SR; g=sum(np.sin(2*np.pi*k*ph)/k**.8 for k in range(1,15)); a,b=V[r.integers(0,5)]; y=banda(g,a*.86,a*1.16)*1.0+banda(g,b*.9,b*1.1)*.75+g*.05; y*=np.sin(np.pi*np.clip(t/L,0,1))**.45*(.72+.28*np.sign(np.sin(2*np.pi*62*t))); x[int(t0*SR):int(t0*SR)+n]+=y; t0+=L+r.uniform(.0,.02)
    return x
guarda('bla',bla(.5,3)); guarda('bla2',bla(1.5,9)); guarda('bla3',bla(.42,14))
# teclas de teléfono (tonos de marcar) y «opción no válida»
for n,a,b in (('t1',697,1209),('t2',697,1336),('tg',941,1477)): d=.17; t=T(d); guarda(n,(tono(a,d)+.8*tono(b,d))*np.minimum(1,np.minimum(t/.006,(d-t)/.03))+banda(R.standard_normal(len(t)),900,4000)*1.6*np.exp(-t*220),.7)
d=.5; t=T(d); f=np.where(t<.2,311,233); q=np.tanh(4*(tono(f,d)+.4*tono(3*f,d))); guarda('no',banda(q,250,1500)*((t<.17)|(t>.2))*np.where(t<.2,1,np.exp(-(t-.2)*5)),.8)
# cortocircuito: zumbido de red y chasquidos
d=.8; t=T(d); z=np.tanh(5*(tono(100,d)+.6*tono(200,d)+.4*tono(1400,d)))*(np.sin(2*np.pi*13*t+np.sin(2*np.pi*5*t)*3)>.1)*.35; c=np.zeros(len(t))
for i in range(42): k=int(R.uniform(0,d-.03)*SR); L=int(R.uniform(.003,.02)*SR); c[k:k+L]+=banda(R.standard_normal(L),2000,9000)*np.exp(-np.arange(L)/L*4)*R.uniform(.4,1)*3
guarda('corto',(banda(z,300,3000)+c)*np.exp(-t*1.6),.8)
# el rayo: barrido que sube con chisporroteo
d=.42; t=T(d); u=t/d; f=180*2**(4.2*u); s=np.tanh(3*tono(f*(1+.03*np.sin(2*np.pi*70*t)),d)); guarda('rayo',(banda(s,300,5000)*.8+banda(R.standard_normal(len(t)),1500,9000)*2.2*(R.random(len(t))>.35))*(.35+.65*u),.8)
# cien luces: noventa y cinco clics que suben de tono
def luces(D,n=95):
    N=int((D+.35)*SR); x=np.zeros(N)
    for i in range(n):
        k=int(D*(i/n)**.85*SR); d=.09; t=T(d); f=520*2**(2.0*i/n); y=(np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*2.01*f*t))*np.exp(-t*46)+banda(R.standard_normal(len(t)),2500,8000)*.9*np.exp(-t*240); m=min(len(y),N-k); x[k:k+m]+=y[:m]*(.55+.45*i/n)
    return x
guarda('luces',luces(1.25),.75)
# timbre de teléfono de mesa: dos campanillas a 25 golpes por segundo, con la misma cadencia que el dibujo
d=1.3; t=T(d); x=np.zeros(len(t))
for i in range(int(d*25)):
    k=int(i/25*SR); L=int(.3*SR); f0=[1760,2090][i%2]; m=min(L,len(t)-k); tt=np.arange(m)/SR; on=1 if np.sin(13*i/25)>-.55 else 0; x[k:k+m]+=on*(np.sin(2*np.pi*f0*tt)+.6*np.sin(2*np.pi*2.76*f0*tt)+.3*np.sin(2*np.pi*5.4*f0*tt)*np.exp(-tt*30))*np.exp(-tt*11)
guarda('ring',x,.75)
# la sonrisa que se cae: silbato que baja y plástico que rebota
d=.85; t=T(d); s=tono(1500*2**(-1.9*np.clip(t/.42,0,1))*(1+.02*np.sin(2*np.pi*24*t)),d)*np.where(t<.42,.45*np.minimum(1,t/.02),0); c=np.zeros(len(t))
for k0,a in ((.44,1),(.56,.6),(.64,.38),(.69,.22)): k=int(k0*SR); m=len(t)-k; tt=np.arange(m)/SR; c[k:]+=a*(np.sin(2*np.pi*620*tt)*np.exp(-tt*60)+banda(R.standard_normal(m),1200,5000)*1.6*np.exp(-tt*110))
guarda('sonrisa',s+c,.8)
