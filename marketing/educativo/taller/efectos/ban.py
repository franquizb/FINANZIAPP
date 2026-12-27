# Efectos y música propios de en-banana-man (prefijo sfx-ban-), sintetizados: mono, 44,1 kHz, 16 bits.
import numpy as np, wave
SR=44100; OUT='/home/user/finanziapp/marketing/educativo/cache-voz/sfx-ban-%s.wav'; rng=np.random.default_rng(6200)
def T(d): return np.arange(int(d*SR))/SR
def env(n,a,d):
    t=np.arange(n)/SR; return np.minimum(1,t/max(a,1e-4))*np.exp(-np.maximum(0,t-a)/d)
def sweep(f0,f1,d,c=1.0):
    t=T(d); u=(t/d)**c; return np.sin(2*np.pi*np.cumsum(f0*(f1/f0)**u)/SR)
def ruido(d): return rng.standard_normal(int(d*SR))
def filtro(x,lo,hi):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); g=np.exp(-((np.log(np.maximum(f,1))-np.log(np.sqrt(lo*hi)))/(np.log(hi/lo)/2))**4); return np.fft.irfft(X*g,len(x))
def mezcla(d,*c):
    y=np.zeros(int(d*SR))
    for t0,x in c:
        i=int(t0*SR); n=min(len(x),len(y)-i)
        if n>0: y[i:i+n]+=x[:n]
    return y
def guarda(n,y,pico=0.89,ini=0.004):
    y=y-np.mean(y); k=int(ini*SR); y[:k]*=np.linspace(0,1,k); q=int(0.02*SR); y[-q:]*=np.linspace(1,0,q); y=np.tanh(1.2*y/np.max(np.abs(y)))/np.tanh(1.2)*pico
    with wave.open(OUT%n,'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype('<i2').tobytes())
    print(n,round(len(y)/SR,2),end=' · ')
def campanas(fs,d,q): t=T(d); return sum(np.sin(2*np.pi*f*t+i)*np.exp(-t/(q/(1+i*0.4)))/(1+i*0.5) for i,f in enumerate(fs))
def garganta(f0,am,form,ron=0.0):
    ph=2*np.pi*np.cumsum(f0)/SR; s=sum(np.sin(k*ph)/k**0.9 for k in range(1,14)); s=s+ron*rng.standard_normal(len(f0)); X=np.fft.rfft(s); f=np.fft.rfftfreq(len(s),1/SR); H=sum(a*np.exp(-((f-c)/b)**2) for c,b,a in form); return np.fft.irfft(X*H,len(s))*am
def moneditas(n,d,lo=2600,hi=6200): return [(rng.uniform(0.02,d),campanas([f,f*1.51,f*2.27],0.2,0.05)*rng.uniform(0.3,0.9)) for f in rng.uniform(lo,hi,n)]
def moneda(f,q=0.16): return campanas([f,f*1.505,f*2.31],0.5,q)
C=261.63; st=lambda n: C*2**(n/12)

def voz(f,d,fa,fb,ron=0.05): t=T(d); u=t/d; f0=np.interp(u,np.linspace(0,1,len(f)),f); am=np.minimum(1,t/0.012)*np.minimum(1,(d-t)/0.05); a=garganta(f0,am,fa,ron); b=garganta(f0,am,fb,ron); return a*(1-u)+b*u
A_=[(780,180,1.0),(1250,240,0.8),(2700,450,0.3)]; I_=[(340,120,1.0),(2300,320,0.9),(3000,400,0.4)]; O_=[(480,140,1.0),(900,200,0.7)]; U_=[(320,110,1.0),(760,180,0.5)]

E_=((520,110,1.0),(1850,190,0.7),(2550,240,0.4)); M_=((260,90,1.0),(1050,160,0.22),(2200,240,0.1)); H_=lambda d:filtro(ruido(d),500,3600)*env(int(d*SR),0.01,0.05)
def tok(f=170,k=1.0): return mezcla(0.16,(0,sweep(f,f*0.42,0.11)*env(int(0.11*SR),0.0008,0.032)*2.4*k),(0,filtro(ruido(0.05),260,2600)*env(int(0.05*SR),0.0008,0.012)*1.5*k),(0,campanas([f*7.1,f*10.3],0.12,0.03)*0.35*k))
def loza(d=0.4,n=9): return mezcla(d+0.15,*[(a,campanas([f,f*1.83,f*2.6],0.14,0.03)*rng.uniform(0.3,0.9)*(1-0.6*a/d)) for a,f in zip(np.sort(rng.uniform(0,d,n)),rng.uniform(1700,3900,n))])


def papel(d=0.18,k=1.0): t=T(d); return filtro(ruido(d),1300,7400)*np.sin(np.pi*t/d)**1.2*(0.6+0.4*np.sin(2*np.pi*31*t))*k
def boing(f,d,k=9): t=T(d); return np.sin(2*np.pi*np.cumsum(f*(1+0.35*np.sin(2*np.pi*k*t)*np.exp(-t/0.12))+f*0.8*np.exp(-t/0.05))/SR)*np.exp(-t/(d*0.35))
def zipp(d,f0,f1,k=1.0):   # cremallera: dientes que pasan cada vez más deprisa
    t=T(d); r=np.interp(t,[0,d],[f0,f1]); g=np.maximum(0,np.sin(2*np.pi*np.cumsum(r)/SR))**6; return filtro(ruido(d),1500,8200)*g*np.minimum(1,t/0.01)*np.minimum(1,(d-t)/0.03)*2.2*k
def silba(fs,d): t=T(d); f=np.interp(t,np.linspace(0,d,len(fs)),fs); return (np.sin(2*np.pi*np.cumsum(f)/SR)+0.12*filtro(ruido(d),1500,4200))*np.sin(np.pi*np.minimum(1,t/d))**0.5*0.8
def mmf(f,d): return filtro(voz(f,d,U_,M_,0.05),120,900)*1.6   # voz con la boca cerrada

# ——— instrumentos ———
NOT={'C':0,'C#':1,'D':2,'Eb':3,'E':4,'F':5,'F#':6,'G':7,'G#':8,'A':9,'Bb':10,'B':11}
def fr(n): return n if not isinstance(n,str) else 440.0*2**((NOT[n[:-1]]+12*(int(n[-1])-4)-9)/12)
def pizz(n,d=0.5,g=0.985,br=2600,k=1.0):   # cuerda pulsada (Karplus-Strong, por bloques)
    f=fr(n) if isinstance(n,str) else n; N=int(round(SR/f)); L=int(d*SR); b=filtro(rng.standard_normal(max(N+1,2048)),60,br)[:N+1]; b=b/np.max(np.abs(b)); y=np.zeros(L+N+2); y[:N+1]=b
    i=N+1
    while i<L:
        m=min(N,L-i); y[i:i+m]=g*0.5*(y[i-N:i-N+m]+y[i-N-1:i-N-1+m]); i+=m
    y=y[:L]; t=T(d)[:L]; return (y*np.minimum(1,t/0.002)*np.minimum(1,(d-t)/0.03)*0.9+0.35*np.sin(2*np.pi*f*t)*np.exp(-t/(0.16*d+0.05)))*k
def rasga(ns,d=0.32,k=0.5): return mezcla(d+0.06,*[(0.011*i,pizz(n,d,0.972,2100,k)) for i,n in enumerate(ns)])
def bajo(n,d=0.42,k=1.0): f=fr(n); t=T(d); return (np.sin(2*np.pi*f*t)+0.45*np.sin(4*np.pi*f*t)+0.16*np.sin(6*np.pi*f*t))*np.minimum(1,t/0.004)*np.exp(-t/0.17)*k+pizz(n,d,0.97,900,0.35*k)
def silb(n,d,k=1.0,n0=None):   # silbido suave, con su poco de aire y vibrato
    f=fr(n); t=T(d); g=np.exp(-t/0.022); ff=f*(1+((fr(n0)/f-1) if n0 else -0.03)*g)*(1+0.0055*np.sin(2*np.pi*5.4*t)*np.minimum(1,t/0.18)); ph=2*np.pi*np.cumsum(ff)/SR; a=np.minimum(1,t/0.03)*np.minimum(1,(d-t)/0.05); return ((np.sin(ph)+0.09*np.sin(2*ph))*0.8+0.05*filtro(ruido(d)[:len(t)],1500,5200))*a*k
def cele(n,d=1.1,q=0.42,k=1.0): f=fr(n); t=T(d); return (np.sin(2*np.pi*f*t)*np.exp(-t/q)+0.32*np.sin(2*np.pi*f*3.01*t)*np.exp(-t/(q*0.35))+0.16*np.sin(2*np.pi*f*2*t)*np.exp(-t/(q*0.7))+0.05*np.sin(2*np.pi*f*6.2*t)*np.exp(-t/(q*0.12)))*np.minimum(1,t/0.002)*np.minimum(1,(d-t)/0.05)*k
def chis(k=1.0): return filtro(ruido(0.07),4200,11000)*env(int(0.07*SR),0.006,0.016)*k
def marim(n,d=0.35,k=1.0): f=fr(n); t=T(d); return (np.sin(2*np.pi*f*t)*np.exp(-t/0.1)+0.3*np.sin(2*np.pi*f*3.93*t)*np.exp(-t/0.028)+0.1*np.sin(2*np.pi*f*9.2*t)*np.exp(-t/0.01))*np.minimum(1,t/0.0015)*k
def ding(a='C6',b='A5',k=1.0,q=0.5): return mezcla(1.5,(0,cele(a,1.3,q)*k),(0.2,cele(b,1.3,q*1.1)*k))

import wave as _w
def guarda_seco(n,y,pico): y=y-np.mean(y); y[:200]*=np.linspace(0,1,200); y=np.tanh(1.2*y/np.max(np.abs(y)))/np.tanh(1.2)*pico; w=_w.open(OUT%n,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype('<i2').tobytes()); w.close(); print(n,round(len(y)/SR,2),end=' · ')

# ——— instrumentos de la casa: clave, arpa, cuerda, trompa ———
def clave(n,d=0.5,k=1.0): f=fr(n); return mezcla(d+0.04,(0,pizz(f,d,0.991,7600,0.62*k)),(0.002,pizz(f*2,d*0.8,0.985,9000,0.26*k)),(0,filtro(ruido(0.016),2400,9000)*env(int(0.016*SR),0.0004,0.003)*0.22*k))
def arpa(n,d=1.3,k=1.0): f=fr(n); return pizz(f,d,0.9965,2300,0.8*k)+np.sin(2*np.pi*f*T(d))*np.exp(-T(d)/0.42)*np.minimum(1,T(d)/0.003)*0.3*k
def cuerda(n,d,k=1.0,at=0.22,br=1.0):
    f=fr(n); t=T(d); y=np.zeros(len(t))
    for j,det in enumerate((0.9965,1.0,1.0037)):
        ph=2*np.pi*np.cumsum(f*det*(1+0.0035*np.sin(2*np.pi*(5.1+0.3*j)*t+j)*np.minimum(1,t/0.5)))/SR
        y+=sum(np.sin(h*ph+j*h)/h**(1.35/br) for h in range(1,9))
    return y*0.3*np.minimum(1,t/at)*np.minimum(1,(d-t)/0.28)*k
def trompa(n,d,k=1.0): f=fr(n); t=T(d); b=np.minimum(1,t/0.09)*np.minimum(1,(d-t)/0.14); ph=2*np.pi*np.cumsum(f*(1+0.003*np.sin(2*np.pi*4.8*t)*np.minimum(1,t/0.4)-0.02*np.exp(-t/0.03)))/SR; return sum(np.sin(h*ph)*np.exp(-0.62*(h-1)*(1.35-0.35*b)) for h in range(1,8))*b*0.7*k

def cj(n,k=1.0,d=1.5,s=1.0): f=fr(n)*0.998*s; return campanas([f,f*2.003,f*3.99,f*6.1],d,0.46)*k   # caja de música
def cor(ns,d,k=1.0,at=0.2): return sum(cuerda(n,d,k*(0.9 if i==0 else 0.62),at) for i,n in enumerate(ns))
def arp(ns,paso,d=0.9,k=0.6,ins=arpa): return mezcla(len(ns)*paso+d,*[(i*paso,ins(n,d,k*(0.8+0.02*i))) for i,n in enumerate(ns)])
def sec(L,ins,q,k=1.0,t0=0.0,ex=1.25): # [(nota, negras)]
    y=[]; a=t0
    for n,d in L:
        if n!='-': y.append((a,ins(n,d*q*ex,k)))
        a+=d*q
    return y
def trompeta(n,d,k=1.0): f=fr(n); t=T(d); b=np.minimum(1,t/0.022)*np.minimum(1,(d-t)/0.05); ph=2*np.pi*np.cumsum(f*(1+0.004*np.sin(2*np.pi*5.6*t)*np.minimum(1,t/0.2)-0.015*np.exp(-t/0.012)))/SR; return sum(np.sin(h*ph)*np.exp(-0.26*(h-1)*(1.4-0.4*b)) for h in range(1,12))*b*0.42*k
def chasq(k=1.0): return filtro(ruido(0.05),1500,4200)*env(int(0.05*SR),0.0006,0.008)*k   # chasquido de dedos

def tramos(n,y,cortes,pico=0.8):   # una sola pieza, repartida en trozos con su propio volumen (fundidos de 40 ms)
    y=y-np.mean(y); y=np.tanh(1.2*y/np.max(np.abs(y)))/np.tanh(1.2)*pico; k=int(0.04*SR)
    for j,(a,b) in enumerate(zip(cortes[:-1],cortes[1:])):
        z=y[int(a*SR):min(len(y),int(b*SR)+k)].copy(); m=min(k,len(z)//2); z[:m]*=np.linspace(0,1,m); z[-m:]*=np.linspace(1,0,m)
        w=_w.open(OUT%(n+str(j+1)),'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((z*32767).astype('<i2').tobytes()); w.close(); print(n+str(j+1),round(len(z)/SR,2),end=' · ')
# ——— música ———
def piano(n,d,k=1.0,br=1.0):   # piano de fieltro
    f=fr(n); t=T(d); B=0.0004; y=sum(np.sin(2*np.pi*f*h*np.sqrt(1+B*h*h)*t+0.3*h)*np.exp(-t*(0.9+0.55*h)*(f/260)**0.5)/h**(1.55/br) for h in range(1,9)); ham=filtro(ruido(0.03),180,1400)*env(int(0.03*SR),0.001,0.007)*0.35; y=y*np.minimum(1,t/0.006)*np.minimum(1,(d-t)/0.08); y[:len(ham)]+=ham; return y*0.6*k
def fagot(n,d,k=1.0): f=fr(n); t=T(d); ph=2*np.pi*np.cumsum(f*(1+0.006*np.sin(2*np.pi*5*t)*np.minimum(1,t/0.15)-0.03*np.exp(-t/0.02)))/SR; s=sum(np.sin(h*ph)/h**0.7 for h in range(1,16)); X=np.fft.rfft(s); q=np.fft.rfftfreq(len(s),1/SR); return np.fft.irfft(X*(np.exp(-((q-440)/190)**2)+0.55*np.exp(-((q-1180)/230)**2)+0.25*np.exp(-((q-150)/90)**2)),len(s))*np.minimum(1,t/0.02)*np.minimum(1,(d-t)/0.05)*0.5*k
def eco(y,ret=0.09,k=0.35,n=3):   # sala grande
    r=int(ret*SR); z=np.zeros(len(y)+r*n); z[:len(y)]+=y
    for i in range(1,n+1): z[i*r:i*r+len(y)]+=y*k**i
    return z
# ——— efectos ———
guarda('swish',mezcla(0.24,(0,filtro(ruido(0.23),300,4200)*np.linspace(0,1,int(0.23*SR))**2.2)))
guarda('mazo',mezcla(1.1,(0,tok(92,1.9)),(0,sweep(150,38,0.5)*env(int(0.5*SR),0.001,0.13)*2.2),(0.004,campanas([98,147.6,233,311],0.9,0.26)*0.55),(0.0,filtro(ruido(0.07),900,5200)*env(int(0.07*SR),0.0006,0.01)*0.9),(0.12,tok(120,0.35)),(0.2,tok(130,0.16))),0.92,0.001)
def ooh(f,d): t=T(d); f0=f*np.interp(t,[0,d*0.25,d*0.6,d],[0.9,1.14,1.05,0.86]); return garganta(f0,np.sin(np.pi*np.minimum(1,t/d))**0.7,O_,0.05)
guarda('oh',eco(mezcla(0.85,*[(rng.uniform(0,0.08),ooh(f,rng.uniform(0.6,0.75))*rng.uniform(0.5,1)) for f in (150,176,196,220,247,294,262)]),0.07,0.4,2))
def rasgon(d,f0=1200,f1=5200,k=1.0):   # cinta que se despega: tirones cada vez más deprisa
    t=T(d); r=np.interp(t,[0,d],[46,130]); g=np.abs(np.sin(np.pi*np.cumsum(r)/SR))**5; n=ruido(d); a=filtro(n,f0*0.6,f1*0.7); b=filtro(n,f0,f1*1.6); u=t/d; return (a*(1-u)+b*u)*(0.35+0.9*g)*np.minimum(1,t/0.01)*np.minimum(1,(d-t)/0.02)*k
guarda('despega',rasgon(0.2)); guarda('rasga',mezcla(0.42,(0,rasgon(0.36,900,5600)),(0.34,filtro(ruido(0.05),2200,9000)*env(int(0.05*SR),0.0006,0.01)*1.6)))
def muerde(k=1.0): return mezcla(0.42,(0,sweep(190,70,0.12)*env(int(0.12*SR),0.002,0.04)*1.8),(0.0,filtro(ruido(0.1),350,3000)*env(int(0.1*SR),0.002,0.026)*1.7),(0.05,filtro(ruido(0.08),700,5200)*env(int(0.08*SR),0.001,0.016)*0.9),(0.15,filtro(ruido(0.1),260,2200)*env(int(0.1*SR),0.004,0.024)*0.9),(0.26,filtro(ruido(0.1),240,1900)*env(int(0.1*SR),0.004,0.022)*0.6))*k
guarda('nam',muerde()); guarda('nam2',muerde()[:int(0.24*SR)])
guarda('pat',mezcla(0.14,(0,sweep(210,120,0.06)*env(int(0.06*SR),0.001,0.018)*1.4),(0,filtro(ruido(0.07),500,3600)*env(int(0.07*SR),0.001,0.012))))
guarda('glup',mezcla(0.2,(0,voz([190,120,105],0.07,U_,U_,0.02)*1.0),(0.06,sweep(260,540,0.09,0.7)*np.sin(np.pi*T(0.09)/0.09)**0.8*1.0)))
_t=T(0.5); guarda('reb',(np.sin(2*np.pi*np.cumsum(np.interp(_t,np.linspace(0,0.5,14),rng.uniform(700,2600,14))*(1+0.35*np.sign(np.sin(2*np.pi*31*_t))))/SR)*0.5+filtro(ruido(0.5),1800,7000)*0.5*(0.4+0.6*np.abs(np.sin(2*np.pi*23*_t))))*np.interp(_t,[0,0.01,0.17,0.24,0.5],[0,1,0.9,0.12,0.06]))
guarda('vuelo',filtro(ruido(0.86),260,2600)*np.sin(np.pi*T(0.86)/0.86)**1.3*(1+0.35*np.sin(2*np.pi*9*T(0.86))))
guarda('caja',mezcla(0.3,(0,tok(140,1.0)),(0.03,papel(0.16,0.5)),(0.1,tok(170,0.35)),(0.17,tok(180,0.2))))
guarda('tic',mezcla(0.05,(0,marim('G5',0.05,1.0)),(0,filtro(ruido(0.012),1800,6000)*env(int(0.012*SR),0.0004,0.003)*0.5)))
guarda('din',mezcla(0.6,(0,cele('E6',0.5,0.075,0.9)),(0.0,tok(210,0.4)),(0.05,cele('B6',0.4,0.06,0.35))))
def lluvia(d,lo,hi,got,k=1.0,gl=2400,gh=6200):
    y=filtro(ruido(d),lo,hi)*0.5
    for a in np.sort(rng.uniform(0,d-0.03,int(got*d))):
        i=int(a*SR); f=rng.uniform(gl,gh); m=int(0.02*SR); q=np.sin(2*np.pi*f*T(0.02)[:m])*np.exp(-T(0.02)[:m]/0.003)*rng.uniform(0.2,1.0); y[i:i+m]+=q[:len(y)-i]
    return y*k
def fund(y,a,b): t=np.arange(len(y))/SR; d=len(y)/SR; return y*np.minimum(1,t/a)*np.minimum(1,(d-t)/b)
guarda('llu-a',fund(lluvia(1.3,500,5200,60),0.7,0.12)); guarda('llu-b',fund(lluvia(2.0,120,700,0),0.1,0.12)); guarda('llu-c',fund(lluvia(2.7,420,3600,95,1.0,700,2600),0.12,0.1))
_a=lluvia(5.6,500,4800,70,1.0,1200,5200); _b=lluvia(5.6,120,700,0,1.6); _tt=T(5.6)[:len(_a)]; _m=np.interp(_tt,[0,0.72,0.78,1.16,1.24,2.5,3.2,4.3,4.4,5.6],[0.8,0.8,0.0,0.0,1.0,1.0,0.6,0.5,0.0,0.0]); _n=np.interp(_tt,[0,0.72,0.78,1.16,1.24,4.3,4.4,5.2,5.6],[0,0,0.9,0.9,0.1,0.1,0.8,0.7,0.0]); guarda('llu-e',_a*_m+_b*_n,0.8)
def fuu(d,f): t=T(d); return filtro(ruido(d),f*0.6,f*2.4)*np.sin(np.pi*t/d)**2
guarda('puerta',mezcla(1.9,(0,fuu(0.62,240)),(0.55,fuu(0.95,210)*0.22),(1.0,fuu(0.88,230)*0.18)))
guarda('frota',mezcla(1.25,*[(0.24*i,filtro(ruido(0.2),700,3200)*np.sin(np.pi*T(0.2)/0.2)**1.5*(1-0.08*i)) for i in range(5)]))
guarda('hoja',papel(0.24))
guarda('gota',eco(mezcla(0.3,(0,sweep(820,1900,0.05,1.6)*np.sin(np.pi*T(0.05)/0.05)**0.7),(0.0,filtro(ruido(0.006),1800,7000)*0.5),(0.055,sweep(1250,1700,0.05)*np.sin(np.pi*T(0.05)/0.05)*0.25)),0.11,0.36,4))
def rele(k=1.0,f=130): return mezcla(0.5,(0,tok(f,1.5)),(0,filtro(ruido(0.04),1200,6000)*env(int(0.04*SR),0.0005,0.007)*1.2),(0.035,tok(f*1.5,0.6)),(0.0,sweep(118,50,0.42)*np.exp(-T(0.42)/0.12)*0.55))*k
guarda('clac',eco(rele(),0.085,0.34,3),0.9,0.001); guarda('clac2',filtro(eco(rele(),0.11,0.4,3),90,900))
_h=T(3.2); guarda('zumba',(np.sin(2*np.pi*120*_h)+0.5*np.sin(2*np.pi*240*_h+0.4)+0.22*np.sin(2*np.pi*480*_h)*(1+0.3*np.sin(2*np.pi*7*_h))+0.08*filtro(ruido(3.2),2400,6000))*np.interp(_h,[0,0.08,1.2,2.2,3.2],[0,1,0.9,0.5,0]))
guarda('pasos',mezcla(0.9,*[(a,mezcla(0.12,(0,tok(230,0.8)),(0.0,filtro(ruido(0.09),900,5200)*env(int(0.09*SR),0.004,0.02)*0.8)))for a in (0.02,0.24,0.46)]))
guarda('paraguas',mezcla(0.34,(0,filtro(ruido(0.24),500,3400)*np.sin(np.pi*T(0.24)/0.24)**1.2),(0.24,tok(330,0.6))))
guarda('moneditas',mezcla(0.5,*moneditas(7,0.22))); guarda('vaso',mezcla(0.2,(0,tok(190,1.0)),(0.0,filtro(ruido(0.05),400,2400)*env(int(0.05*SR),0.001,0.01))))
guarda('cuenta',mezcla(1.0,*[(0.045*i,cele('G6' if i%2 else 'E6',0.06,0.02,0.5+0.02*i)) for i in range(21)]))
guarda('paf',papel(0.11)); guarda('pasitos',mezcla(0.42,*[(0.075*i,marim(['E4','G4'][i%2],0.09)) for i in range(5)]))
guarda('sello',mezcla(0.5,(0,tok(105,2.2)),(0,sweep(170,46,0.24)*env(int(0.24*SR),0.001,0.06)*1.6),(0.02,filtro(ruido(0.09),500,2600)*env(int(0.09*SR),0.001,0.02)*0.7),(0.05,cele('C6',0.2,0.05,0.3))),0.92,0.001)
guarda('tose',mezcla(0.7,(0,filtro(ruido(0.2),240,2200)*np.sin(np.pi*T(0.2)/0.2)*(0.5+0.5*np.abs(np.sin(2*np.pi*27*T(0.2))))),(0.3,filtro(ruido(0.3),500,5200)*np.exp(-T(0.3)/0.09)*0.8),(0.42,filtro(ruido(0.2),240,2000)*np.sin(np.pi*T(0.2)/0.2)*(0.5+0.5*np.abs(np.sin(2*np.pi*24*T(0.2))))*0.7)))
guarda('vibra',(np.sin(2*np.pi*165*T(0.3))+0.4*np.sin(2*np.pi*330*T(0.3)))*(np.sin(2*np.pi*26*T(0.3))>-0.4)*np.minimum(1,T(0.3)/0.01)*np.minimum(1,(0.3-T(0.3))/0.02))
guarda('etiq',mezcla(0.2,(0,papel(0.07,0.6)),(0.05,sweep(260,130,0.07)*env(int(0.07*SR),0.001,0.02)*1.5),(0.05,filtro(ruido(0.07),700,4600)*env(int(0.07*SR),0.0008,0.012)*1.1)))
guarda('ejem',mezcla(0.5,(0,mmf([230,250,215],0.13)),(0.19,mmf([255,300,262],0.2)*1.15)))
guarda('interr',mezcla(0.16,(0,tok(310,1.0)),(0.0,filtro(ruido(0.02),2200,9000)*env(int(0.02*SR),0.0004,0.003)*1.6),(0.05,tok(260,0.4))),0.9,0.001)
_s=T(4.3); guarda('sala',filtro(ruido(4.3),90,420)*0.5+0.12*np.sin(2*np.pi*60*_s)+0.06*np.sin(2*np.pi*180*_s))
# ——— música: el tema de quien se cree arte (sol-do, «I'm art»). Clave presumida al principio; piano y cuerda, y de verdad, para los desconocidos. En el silencio no suena nada ———
q=0.2
A_t=[('G4',1),('C5',1),('E5',1),('G5',1),('F5',0.5),('E5',0.5),('D5',1),('G4',1),('E5',1),('C5',0.5),('D5',0.5),('B4',1)]
def clav(d,L,B): return mezcla(d,*sec(L,clave,q,0.8),*[(a*q,clave(n,0.4,0.5)) for a,n in B])
y=clav(1.3,A_t[:7],[(1,'C3'),(2,'E3'),(3,'G3'),(4,'D3')]); y=y[:int(1.08*SR)]; guarda('mus-a',y)   # se corta en seco con el bocado
guarda('mus-b',mezcla(1.62,(0,clav(1.2,A_t[:7],[(1,'C3'),(2,'E3'),(3,'G3'),(4,'D3')])[:int(1.16*SR)]),(1.16,sum(clave(n,0.4,0.5) for n in ('C4','C#4','F#4','G4','C5')))))
def pz(L,B,g,k=0.8): return sec(L,lambda n,d,k: pizz(n,max(0.3,d),0.985,3000,k)+0.3*cele(n,max(0.3,d),0.16,k),g,k)+[(a*g,pizz(n,0.5,0.985,1500,0.7)) for a,n in B]
guarda('mus-c',mezcla(1.75,*pz([('G4',1),('C5',1),('E5',1),('G5',1),('E5',1),('C5',1),('G4',1),('C5',1.5)],[(1,'C3'),(3,'G3'),(4,'C3'),(6,'G3'),(7,'C3')],0.2)))
guarda('wom',mezcla(0.42,(0,fagot('C3',0.13,0.9)),(0.14,fagot('G2',0.26,1.1))))
def pno(L,g,k=0.9): return sec(L,piano,g,k,0.0,1.9)
guarda('mus-d',mezcla(4.3,*pno([('E4',1),('G4',1),('C5',1),('B4',1),('A4',1),('G4',1),('F4',1.2),('E4',1.6)],0.468),*[(a,cuerda(n,d,0.24,0.3,0.8)) for a,n,d in ((0,'C3',1.5),(1.4,'A2',1.5),(2.8,'F2',1.45))],(0,piano('C3',1.6,0.5)),(1.4,piano('A2',1.6,0.5)),(2.8,piano('F2',1.5,0.5))))
guarda('duda',mezcla(1.0,(0,cj('G4',0.7,0.8)),(0.3,cj('B4',0.8,0.7))))
guarda('hondo',cuerda('A2',1.9,0.8,0.4,0.7)*np.interp(T(1.9)[:len(cuerda('A2',1.9))],[0,1.2,1.9],[1,0.8,0]))
g=0.36; M=[('G4',1),('C5',2),('D5',1),('E5',2),('D5',1),('C5',2),('A4',1),('B4',2),('G4',1),('A4',1),('B4',1),('C5',1),('D5',2),('B4',1),('C5',3)]
CH=[(1,('C3','E4','G3')),(4,('A2','C4','E3')),(7,('F2','A3','C4')),(10,('G2','B3','D4')),(13,('F2','A3','C4')),(16,('G2','B3','D4')),(19,('C3','E4','G3'))]
y=mezcla(8.4,*pno(M,g,0.95),*[(a*g,piano(n,1.5,0.42)) for a,c in CH for n in c],*[(a*g,cuerda(c[0],3*g+0.2,0.3,0.3,0.8)) for a,c in CH],*[(a*g,cuerda(c[1],3*g+0.2,0.16,0.35,0.8)) for a,c in CH],*[((13+i)*g,pizz(n,0.4,0.985,2600,0.42)) for i,n in enumerate(('F3','C4','A3','G3','D4','B3','C3','G3','E4'))])
tramos('mus-f',y,[0,4.45,8.2])
guarda('mus-g',mezcla(2.9,*[(a,cele(n,1.4,0.6,0.7)) for a,n in ((0,'E5'),(0.42,'C5'),(0.84,'G4'),(1.26,'A4'),(1.68,'C5'),(2.1,'B4'),(2.5,'G4'))],(0,cor(('C3','G3'),1.4,0.22,0.3)),(1.26,cor(('F3','C4'),1.5,0.22,0.3))))
guarda('mus-h',mezcla(2.0,(0,clave('G4',0.3,0.8)),(0.17,clave('C5',0.7,1.0)),(0.17,clave('C3',0.6,0.6)),(0.23,clave('D5',0.1,0.4)),(0.28,clave('C5',0.5,0.6)),*[(0.75+0.17*i,clave(n,0.4,0.75)) for i,n in enumerate(('E5','G5','F5','D5'))],(0.75,clave('F3',0.5,0.5)),(1.09,clave('G3',0.5,0.5)),(1.43,clave('G4',0.5,0.6)),(1.43,clave('B4',0.5,0.5))))
print()
