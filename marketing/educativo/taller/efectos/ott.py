# Efectos propios de en-overtime-tt (prefijo sfx-ott-), sintetizados: mono, 44,1 kHz, 16 bits.
import numpy as np, wave, sys
SR=44100; OUT='/home/user/finanziapp/marketing/educativo/cache-voz/sfx-ott-%s.wav'; rng=np.random.default_rng(12)
def T(d): return np.arange(int(d*SR))/SR
def env(n,a,d,s=0.0):
    t=np.arange(n)/SR; e=np.minimum(1,t/max(a,1e-4)); return e*np.exp(-np.maximum(0,t-a)/d)
def sweep(f0,f1,d,curva=1.0):
    t=T(d); u=(t/d)**curva; f=f0*(f1/f0)**u; return np.sin(2*np.pi*np.cumsum(f)/SR)
def ruido(d): return rng.standard_normal(int(d*SR))
def filtro(x,lo,hi):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); g=np.exp(-((np.log(np.maximum(f,1))-np.log(np.sqrt(lo*hi)))/(np.log(hi/lo)/2))**4) ; return np.fft.irfft(X*g,len(x))
def mezcla(d,*c):
    y=np.zeros(int(d*SR))
    for t0,x in c:
        i=int(t0*SR); n=min(len(x),len(y)-i)
        if n>0: y[i:i+n]+=x[:n]
    return y
def guarda(n,y,pico=0.89):
    y=y-np.mean(y); k=int(0.004*SR); y[:k]*=np.linspace(0,1,k); q=int(0.02*SR); y[-q:]*=np.linspace(1,0,q); y=np.tanh(1.2*y/np.max(np.abs(y)))/np.tanh(1.2)*pico
    with wave.open(OUT%n,'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype('<i2').tobytes())
    print(n,round(len(y)/SR,2))
# neón que prende: dos chispazos y zumbido que se queda
def chispa(d,f): t=T(d); return (np.sign(np.sin(2*np.pi*f*t))*0.5+filtro(ruido(d),1800,9000)*0.8)*env(len(t),0.002,d*0.35)
t=T(0.62); z=(np.sin(2*np.pi*120*t)+0.6*np.sin(2*np.pi*240*t+.4)+0.35*np.sin(2*np.pi*480*t))*np.minimum(1,t/0.05)*np.exp(-t/0.25)
guarda('neon',mezcla(0.95,(0.0,chispa(0.07,118)),(0.1,chispa(0.05,132)*0.8),(0.17,chispa(0.1,120)*0.9),(0.2,z*0.55),(0.21,0.35*sweep(1800,3200,0.18)*env(int(0.18*SR),0.01,0.08))))
# neón que se apaga: clic de cadena y caída
t=T(0.4); guarda('apaga',mezcla(0.6,(0.0,filtro(ruido(0.03),2500,9000)*env(int(0.03*SR),0.001,0.008)*1.6),(0.07,filtro(ruido(0.04),1500,6000)*env(int(0.04*SR),0.001,0.01)*1.8),(0.09,sweep(240,55,0.4)*env(int(0.4*SR),0.005,0.13)*0.8)))
# cara contra el cristal: plaf húmedo y chirrido de goma
t=T(0.5); vib=1+0.05*np.sin(2*np.pi*13*t); f=np.linspace(620,1250,len(t))*vib; ch=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*0.3+np.sin(2*np.pi*np.cumsum(f*2)/SR)*0.3
guarda('cristal',mezcla(0.85,(0,filtro(ruido(0.12),180,1500)*env(int(0.12*SR),0.002,0.03)*1.6+sweep(260,90,0.12)*env(int(0.12*SR),0.002,0.04)),(0.12,filtro(ch,500,3800)*np.minimum(1,t/0.05)*np.exp(-np.maximum(0,t-0.25)/0.08)*0.8)))
# prensa: bajada de aire y golpe de hierro
def clang(fs,d,q): t=T(d); return sum(np.sin(2*np.pi*f*t+i)*np.exp(-t/(q/(1+i*0.4)))/(1+i*0.5) for i,f in enumerate(fs))
guarda('prensa',mezcla(1.0,(0,sweep(120,34,0.5)*env(int(0.5*SR),0.002,0.16)*1.7),(0,filtro(ruido(0.16),90,900)*env(int(0.16*SR),0.001,0.045)*2.0),(0.0,clang([311,487,733,1130,1720],0.6,0.12)*0.32),(0.24,filtro(ruido(0.6),1800,7000)*env(int(0.6*SR),0.05,0.16)*0.32)))
# prensa que frena a un dedo: silbido de aire y chirrido corto
t=T(0.42); f=np.linspace(2300,1500,len(t))*(1+0.03*np.sin(2*np.pi*31*t)); guarda('frena',mezcla(0.85,(0,filtro(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)),900,5200)*np.minimum(1,t/0.02)*np.exp(-t/0.17)*0.7),(0.0,sweep(170,60,0.2)*env(int(0.2*SR),0.002,0.06)*0.9),(0.3,filtro(ruido(0.5),2200,8000)*env(int(0.5*SR),0.03,0.14)*0.4)))
# tecla gigante: toc de madera, muelle y campanita
def tecla(f): return mezcla(0.42,(0,sweep(190,70,0.16)*env(int(0.16*SR),0.001,0.05)*1.4),(0,filtro(ruido(0.05),700,4200)*env(int(0.05*SR),0.001,0.014)*1.5),(0.05,clang([f,f*2.01],0.34,0.13)*0.22))
for i,f in enumerate([1046.5,1318.5,1568.0]): guarda('tecla%d'%(i+1),tecla(f))
# alarma: dos tonos
def tono(f,d): t=T(d); return (np.sign(np.sin(2*np.pi*f*t))*0.35+np.sin(2*np.pi*f*t))*np.minimum(1,t/0.01)*np.minimum(1,(d-t)/0.02)
a=np.concatenate([tono(784,0.19),tono(587,0.19)]*4); guarda('alarma',filtro(a,300,3200)*np.linspace(1,0.55,len(a)))
# disco rayado
t=T(0.34); f=520+1500*np.abs(np.sin(2*np.pi*3.1*t))**1.5; guarda('raya',(filtro(np.sin(2*np.pi*np.cumsum(f)/SR)*0.7+ruido(0.34)*0.6*np.abs(np.sin(2*np.pi*3.1*t)),400,5200))*np.minimum(1,t/0.01)*np.exp(-t/0.3))
# megáfono: clic, pitido de acople y «bo-bop»
def voz(f,d): t=T(d); return sum(np.sin(2*np.pi*f*k*t)*(0.9**k)/(1+abs(k*f-1000)/500) for k in range(1,14))*env(len(t),0.012,d*0.5)
guarda('megafono',filtro(mezcla(0.75,(0,filtro(ruido(0.03),900,5000)*env(int(0.03*SR),0.001,0.008)*2),(0.04,np.sin(2*np.pi*1450*T(0.1))*env(int(0.1*SR),0.01,0.05)*0.5),(0.16,voz(196,0.2)*1.2),(0.36,voz(262,0.32)*1.3)),420,3600))
# caída del impreso: tablón de cartón gordo
guarda('cae',mezcla(0.9,(0,sweep(105,38,0.45)*env(int(0.45*SR),0.002,0.14)*1.7),(0,filtro(ruido(0.3),160,2200)*env(int(0.3*SR),0.001,0.07)*1.5),(0.17,filtro(ruido(0.2),200,1800)*env(int(0.2*SR),0.001,0.05)*0.6)))
# moneda a la pata coja: tres botecitos
guarda('bota',mezcla(0.9,*[(0.0+0.26*i,mezcla(0.25,(0,sweep(330+60*i,620+90*i,0.12)*env(int(0.12*SR),0.004,0.06)),(0,clang([2093+i*180,3140],0.22,0.06)*0.25)))for i in range(3)]))
# manos arriba: tres «zup» que suben
guarda('manos',mezcla(0.62,*[(0.07*i,sweep(300*1.22**i,950*1.22**i,0.15,0.7)*env(int(0.15*SR),0.01,0.06)+filtro(ruido(0.12),1200,6000)[:int(0.12*SR)].tolist().__len__()*0) for i in range(3)]))
