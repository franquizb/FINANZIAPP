# Efectos y música propios de en-soda-town (prefijo sfx-sod-), sintetizados: mono, 44,1 kHz, 16 bits.
import numpy as np, wave
SR=44100; OUT='/home/user/finanziapp/marketing/educativo/cache-voz/sfx-sod-%s.wav'; rng=np.random.default_rng(1919)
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
# LA SINTONÍA DEL REFRESCO (propia), en fa: compases de cuatro negras
def clin(f,k=1.0,d=0.28): return campanas([f,f*1.47,f*2.09,f*2.9],d,0.055)*k
MJ=[[('C5',.5),('F5',.5),('A5',1),('G5',.5),('F5',.5),('D5',1)],[('C5',.5),('F5',.5),('G5',1.5),('A5',.5),('G5',1)],[('C5',.5),('F5',.5),('A5',1),('C6',.5),('A5',.5),('G5',1)],[('F5',1.5),('D5',.5),('F5',2)]]
AJ=[[('F2',('A4','C5','F5')),('C3',('A4','C5','F5'))],[('Bb2',('Bb4','D5','F5')),('C3',('Bb4','C5','E5'))],[('F2',('A4','C5','F5')),('D3',('A4','D5','F5'))],[('G2',('Bb4','D5','F5')),('F2',('A4','C5','F5'))]]
def jingle(bars,q,ins=silb,km=0.4,kr=0.3,kb=0.85,ex=0.94,oct=0):
    y=[]
    for n,i in enumerate(bars):
        t=n*4*q; a=t
        for no,d in MJ[i%4]:
            nn=no[:-1]+str(int(no[-1])+oct); y.append((a,ins(nn,d*q*ex,km))); a+=d*q
        for h,(bj,ac) in enumerate(AJ[i%4]): y+=[(t+2*h*q,bajo(bj,0.36,kb)),(t+(2*h+1)*q,rasga(ac,0.16,kr)),(t+(2*h+1.5)*q,rasga(ac,0.1,kr*0.5)),(t+(2*h+1)*q,chis(0.12))]
    return mezcla(len(bars)*4*q+0.12,*y)
QJ=0.31
guarda_seco('mus-a',jingle([0,1,2,3,0],QJ),0.8)
# 1919: la misma, en un gramófono (sin graves ni agudos, con su chisporroteo)
def gramo(y): r=np.zeros(len(y)); ix=rng.integers(0,len(y)-200,int(len(y)/SR*16)); r[ix]=rng.uniform(-1,1,len(ix)); return filtro(y,420,2600)+0.5*filtro(r,900,5000)*3+0.012*filtro(rng.standard_normal(len(y)),500,4000)
guarda_seco('mus-b',gramo(jingle([1,2,3,0,1,2],0.29,ins=lambda n,d,k:trompeta(n,d,k*0.8),km=0.5)),0.8)
guarda_seco('mus-c',jingle([0,1,2,3,0],QJ,ins=lambda n,d,k:marim(n,d+0.2,k*1.6),km=0.42),0.8)
# las décadas, cada vez más deprisa… hasta que alguien para la cinta
v=jingle([0,1,2,3],0.2,km=0.44); n_=int(2.42*SR); v=v[:n_]; k=int(2.02*SR); u=np.linspace(0,1,n_-k); pos=k+np.cumsum(1-u**0.7); v=np.concatenate([v[:k],np.interp(pos,np.arange(len(v)),v)*(1-0.4*u)]); guarda_seco('mus-d',v,0.8)
# el almacén: casi nada
d=9.4; t=T(d); dr=(np.sin(2*np.pi*43.65*t)+0.6*np.sin(2*np.pi*65.4*t+1)+0.4*np.sin(2*np.pi*43.9*t)+0.5*filtro(ruido(d),50,170)*1.6)*np.minimum(1,t/1.2)*np.minimum(1,(d-t)/1.0); guarda_seco('dron',dr,0.8)
# «I got lucky»: la sintonía, sola, despacio, en caja de música
guarda_seco('mus-e',mezcla(2.0,*sec([('C5',.5),('F5',.5),('A5',1),('G5',.5),('F5',1.6)],lambda n,d,k:cj(n,k,1.5),0.42,0.7)),0.8)
guarda_seco('mus-f',jingle([2,3,0,1],0.3,ins=lambda n,d,k:silb(n,d,k),km=0.46),0.8); print()

# ——— efectos ———
def fizz(d,a=1.0,b=1.0): t=T(d); r=np.zeros(len(t)); ix=np.sort(rng.integers(0,len(t)-400,int(d*900))); r[ix]=rng.uniform(0.2,1,len(ix)); return (filtro(r,4200,13000)*3+0.35*filtro(ruido(d),5200,14000))*np.interp(t,[0,d],[a,b])
guarda('burbujea',fizz(0.32,0.6,1.0)); guarda('sube-gas',fizz(1.6,0.15,1.0)*np.minimum(1,T(1.6)/0.2))
guarda('pop',mezcla(1.0,(0,sweep(620,1700,0.035)*np.sin(np.pi*T(0.035)/0.035)*2.2),(0.012,sweep(240,52,0.3)*env(int(0.3*SR),0.0006,0.08)*3.8),(0.01,filtro(ruido(0.05),700,8000)*env(int(0.05*SR),0.0004,0.009)*3.0),(0.03,campanas([1240,1980],0.3,0.05)*0.5)),ini=0.0004)
t=T(1.5); guarda('geiser',(filtro(ruido(1.5),4800,13500)*0.9+filtro(ruido(1.5),60,170)*1.4)*np.interp(t,[0,0.06,0.5,1.5],[0,1,0.7,0])); guarda('paraguas',mezcla(0.2,(0,filtro(ruido(0.12),900,6500)*np.interp(T(0.12),[0,0.02,0.12],[0,1,0])**1.4),(0.05,tok(520,0.3))))
guarda('puntillas',mezcla(0.7,*[(0.13*i,pizz(n,0.14,0.955,2600,0.8)) for i,n in enumerate(['C4','Eb4','F4','F#4','G4'])]))
def bofe(f,k): return mezcla(0.4,(0,filtro(ruido(0.045),800,7600)*env(int(0.045*SR),0.0004,0.008)*3.4*k),(0,filtro(ruido(0.09),350,2600)*env(int(0.09*SR),0.0006,0.02)*2.0*k),(0,sweep(f,f*0.4,0.1)*env(int(0.1*SR),0.0006,0.028)*2.4*k))
guarda('zas',mezcla(0.5,(0,bofe(260,1.15)),(0.07,boing(240,0.36,11)*0.35)),ini=0.0004); [guarda('zas%d'%(i+1),bofe(f,1.0),ini=0.0004) for i,f in enumerate((230,280,350))]; guarda('zas4',mezcla(0.6,(0,bofe(390,1.3)),(0,sweep(170,50,0.24)*env(int(0.24*SR),0.0008,0.07)*2.4)),ini=0.0004)
guarda('clic',mezcla(0.16,(0,tok(700,0.7)),(0.03,campanas([2600,3900],0.12,0.03)*0.4)),ini=0.0006); guarda('cae',mezcla(0.6,(0,sweep(110,38,0.45)*env(int(0.45*SR),0.002,0.13)*3)))
t=T(0.42); guarda('acerca',filtro(ruido(0.42),900,6500)*np.sin(np.pi*t/0.42)**1.6)
# 1919
guarda('telon',mezcla(0.6,(0,filtro(ruido(0.19),700,4600)*np.sin(np.pi*T(0.19)/0.19)**1.1),(0.02,filtro(ruido(0.5),5600,13500)*np.exp(-T(0.5)/0.12)*0.9))); guarda('cajon',mezcla(0.2,(0,tok(190,1.2)),(0.05,tok(240,0.5))),ini=0.0006); guarda('galletas',mezcla(0.4,(0,clin(1500,1.0,0.3)),(0.06,clin(1900,0.5,0.24))),ini=0.0008); guarda('calderilla',mezcla(0.8,*[(a,clin(f,q_,0.2)) for a,f,q_ in zip(np.sort(rng.uniform(0,0.55,10)),rng.uniform(2700,5200,10),rng.uniform(0.5,1.0,10))]))
guarda('abrazo',mezcla(0.3,(0,filtro(ruido(0.2),300,2200)*np.sin(np.pi*T(0.2)/0.2)**1.5),(0.02,sweep(230,150,0.16)*np.sin(np.pi*T(0.16)/0.16)*0.7))); guarda('color',mezcla(0.8,*[(0.03*i,campanas([f],0.5,0.14)*0.4) for i,f in enumerate((4200,5300,6600,8200))]))
# el testamento
t=T(1.2); guarda('pluma',filtro(ruido(1.2),3600,10500)*np.maximum(0,np.sin(2*np.pi*6.2*t+0.5*np.sin(2*np.pi*2.3*t)))**1.5*np.minimum(1,t/0.05)*np.minimum(1,(1.2-t)/0.1)); guarda('sello',mezcla(0.24,(0,sweep(210,80,0.12)*env(int(0.12*SR),0.0008,0.032)*2.6),(0,filtro(ruido(0.04),400,3200)*env(int(0.04*SR),0.0006,0.009)*1.8)),ini=0.0006); guarda('asoma',boing(300,0.4,8)*0.8)
for i,n in enumerate(['F4','A4','C5','F5','A5','C6']): guarda('chistera%d'%i,mezcla(0.3,(0,marim(n,0.26,0.9)),(0,tok(230+30*i,0.35))))
# el móvil y el almacén
guarda('corazones',mezcla(0.95,*[(0.066*i,mezcla(0.09,(0,sweep(520+60*i,980+110*i,0.05)*np.sin(np.pi*T(0.05)/0.05)))) for i in range(13)])); guarda('apaga',mezcla(0.14,(0,tok(900,0.6)),(0.02,sweep(2400,200,0.08)*np.exp(-T(0.08)/0.02)*0.5)),ini=0.0006)
t=T(1.3); guarda('puertas',filtro(ruido(1.3),40,150)*(0.7+0.3*np.sin(2*np.pi*9*t))*np.minimum(1,t/0.1)*np.minimum(1,(1.3-t)/0.15)*2+0.12*filtro(np.sign(np.sin(2*np.pi*np.cumsum(np.interp(t,[0,1.3],[96,132]))/SR)),90,400)*np.sin(np.pi*t/1.3)); guarda('luces',mezcla(1.0,(0,tok(150,1.6)),(0.0,campanas([310,466,622],0.7,0.12)*0.7),(0.09,tok(180,1.0)),(0.05,(np.sin(2*np.pi*120*T(0.9))+0.4*np.sin(2*np.pi*240*T(0.9)))*np.exp(-T(0.9)/0.3)*0.3)),ini=0.0006)
guarda('holas',mezcla(0.95,*[(0.05*i,cele(n,0.4,0.1,0.5)) for i,n in enumerate(['F5','A5','C6','F6','D6','A5','C6','E6','G6','C6','F6','A6'])]))
def tic(k=1.0): return mezcla(0.03,(0,filtro(ruido(0.012),3800,11000)*env(int(0.012*SR),0.0003,0.0022)*k),(0,sweep(1500,700,0.008)*0.3*k))
T58=[1-(1-i/57)**2.1 for i in range(58)]; guarda('clics',mezcla(2.0,*[(1.8*u_,tic(0.6+0.5*rng.uniform())) for u_ in T58]))
guarda('bum',mezcla(2.4,(0,sweep(120,30,0.9)*env(int(0.9*SR),0.0008,0.3)*5),(0,filtro(ruido(0.09),180,3000)*env(int(0.09*SR),0.0006,0.022)*3.0),(0,campanas([174.6,261.6,349.2],2.2,0.6)*0.9),(0.04,filtro(ruido(2.2),70,600)*np.exp(-T(2.2)/0.5)*0.9)),ini=0.0006)
guarda('latido',mezcla(1.0,(0,sweep(72,40,0.16)*env(int(0.16*SR),0.004,0.05)*3),(0.19,sweep(64,38,0.15)*env(int(0.15*SR),0.004,0.045)*2.2))); guarda('vuelta',filtro(ruido(0.3),500,3800)*np.sin(np.pi*T(0.3)/0.3)**1.6); guarda('banda',mezcla(0.5,(0,papel(0.36,0.9)),(0.34,filtro(ruido(0.1),300,2400)*env(int(0.1*SR),0.002,0.025)*0.9)))
# la pregunta y el que la agita
for i,f in enumerate((420,520,470,610,700)): guarda('burbuja%d'%i,mezcla(0.14,(0,sweep(f,f*2.1,0.07)*np.sin(np.pi*T(0.07)/0.07))))
guarda('silba',mezcla(0.32,(0,silb('C6',0.1,0.8)),(0.11,silb('F6',0.18,0.8,'C6'))))
t=T(2.4); guarda('agita',(filtro(ruido(2.4),500,2600)*0.9+filtro(ruido(2.4),4000,11000)*0.5)*np.maximum(0,np.sin(2*np.pi*np.cumsum(np.interp(t,[0,2.4],[4.6,6.4]))/SR))**1.6*np.interp(t,[0,0.4,1.4,2.4],[0,0.35,0.8,1.0])); guarda('deja',mezcla(0.4,(0,tok(170,1.1)),(0.09,tok(150,0.6)),(0.18,tok(160,0.4))),ini=0.0006)
t=T(1.5); guarda('mecedora',filtro(np.sign(np.sin(2*np.pi*np.cumsum(180+40*np.sin(2*np.pi*1.2*t))/SR)),160,900)*np.maximum(0,np.sin(2*np.pi*1.7*t))**4*0.5+filtro(ruido(1.5),2400,7000)*np.maximum(0,np.sin(2*np.pi*22*t))**3*np.interp(t,[0,1.5],[0.1,0.5]))
print()
