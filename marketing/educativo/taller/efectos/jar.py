# Efectos y música propios de en-three-pennies (prefijo sfx-jar-), sintetizados: mono, 44,1 kHz, 16 bits.
import numpy as np, wave
SR=44100; OUT='/home/user/finanziapp/marketing/educativo/cache-voz/sfx-jar-%s.wav'; rng=np.random.default_rng(4137)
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
# A · «I'M RICH.»: contrabajo que se pasea y chasquidos
qa_=0.31; W_=['G2','B2','D3','E3','G3','E3','D3','F#2']
guarda_seco('mus-a',mezcla(8*qa_+0.3,*[(i*qa_,bajo(n,0.4,0.9)) for i,n in enumerate(W_)],*[((2*i+1)*qa_,chasq(0.5)) for i in range(4)],*[((2*i+1)*qa_,rasga(c,0.16,0.22)) for i,c in enumerate([('B4','D5','E5'),('B4','D5','G5'),('B4','E5','G5'),('A4','C5','F#5')])]),0.8)
# B · la última de la fábrica: «Auld Lang Syne» (tradicional, dominio público) en una caja de música; al tirar del enchufe se queda sin cuerda
qb=0.42; AL1=[('D4',1),('G4',1.5),('G4',0.5),('G4',1),('B4',1)]; ys=sec([(n[:-1]+str(int(n[-1])+1),d) for n,d in AL1],lambda n,d,k:cj(n,k,1.4),qb,0.62)
ac=[(1*qb,cor(['G3','B3','D4'],4*qb+0.3,0.36,0.3))]; y=[*ys,*ac]; a=5*qb; sag=[('A5',0.72,0.985),('G5',0.4,0.95),('A5',0.62,0.9),('B5',0.9,0.82)]
for n,d,s_ in sag: y.append((a,cj(n,0.6*s_,1.6,s_))); a+=d
t=T(1.7); caida=sum(np.sin(2*np.pi*np.cumsum(fr(n)*np.interp(t,[0,0.3,1.7],[1,0.97,0.62]))/SR*h)/h**1.4 for n in ('D3','A3') for h in (1,2,3))*np.interp(t,[0,0.1,1.7],[0,1,0])*0.24
tramos('mus-b',mezcla(a+0.9,*y,(5*qb,caida)),[0,0.42,2.05,a+0.9])
# C · el balneario del tasador
guarda_seco('mus-c',mezcla(1.3,(0,cor(['C3','G3','E4'],1.3,0.4,0.2)),(0.02,arp(['C4','E4','G4','B4','D5','G5'],0.12,0.7,0.5))),0.8)
# D · la tienda: pizzicatos despistados
guarda_seco('mus-d',mezcla(2.7,*[(i*0.33,bajo(n,0.3,0.7)) for i,n in enumerate(['C3','G2','C3','G2','C3','A2','G2'])],*[((i+0.5)*0.33,rasga(c,0.14,0.26)) for i,c in enumerate([('E4','G4'),('E4','G4'),('E4','G4'),('F4','B4'),('E4','G4'),('F4','A4'),('F4','B4')])]),0.8)
guarda('fanfarria',mezcla(0.4,(0,trompeta('G4',0.08)),(0,trompeta('C5',0.08,0.8)),(0.09,trompeta('C5',0.08)),(0.09,trompeta('E5',0.08,0.8)),(0.18,trompeta('E5',0.17)),(0.18,trompeta('G5',0.17,0.85)),(0.18,trompeta('C5',0.17,0.6))))
# E · $41.37: la cuenta atrás; y el disgusto
guarda_seco('mus-e',mezcla(1.36,*[(i*0.22,pizz(n,0.24,0.97,2200,0.7)) for i,n in enumerate(['C4','D4','E4','F4','F#4','G4'])]),0.8); guarda_seco('mus-e2',mezcla(1.6,(0,cuerda('C3',1.5,0.6,0.1)),(0,cuerda('Eb4',1.5,0.5,0.1)),(0.1,cuerda('G3',1.4,0.4,0.2)),(0.5,trompa('Eb4',0.3,0.5)),(0.82,trompa('D4',0.6,0.5))),0.8)
# F · la tabla: marimba y pizzicato, sin meterse en medio
qf=0.32; F_=[]
for i in range(20):
    ch=[('C3','E4','G4'),('A2','E4','C5'),('F2','F4','A4'),('G2','F4','B4')][(i//4)%4 if i<16 else 0]; F_.append((i*qf,bajo(ch[0] if i%2==0 else ch[0][:-1]+str(int(ch[0][-1])+1),0.28,0.55 if i%2 else 0.8)))
    F_.append(((i+0.5)*qf,rasga(ch[1:],0.13,0.2)))
guarda_seco('mus-f',mezcla(20*qf+0.1,*F_),0.8)
# G · el número de magia
qg=0.3; G_=[]
for i in range(18):
    r=['D3','A2','D3','C3','Bb2','F2','A2','A2'][i%8]; G_+=[(i*qg,bajo(r,0.26,0.8 if i%2==0 else 0.5)),((i+0.5)*qg,rasga([('F4','A4'),('F4','A4'),('F4','A4'),('F#4','A4'),('F4','Bb4'),('F4','Bb4'),('E4','C#5'),('G4','C#5')][i%8],0.12,0.24))]
    if i%2: G_.append((i*qg,chis(0.16)))
guarda_seco('mus-g',mezcla(18*qg+0.1,*G_),0.8)
# H · la despedida: la misma melodía, entera, con cuerda, trompa y arpa; el sol grave llega con el abrazo
qh=0.42; ME=[('D4',1),('G4',1.5),('G4',0.5),('G4',1),('B4',1),('A4',1.5),('G4',0.5),('A4',1),('B4',1),('G4',2.6)]
y=sec(ME,lambda n,d,k:trompa(n,d,k),qh,0.85,0.0,1.04)+sec([(n[:-1]+str(int(n[-1])+1),d) for n,d in ME],lambda n,d,k:cuerda(n,d,k,0.09),qh,0.42,0.0,1.1)
y+=[(1*qh,cor(['G2','D3','B3'],4*qh+0.2,0.7)),(5*qh,cor(['D3','A3','F#4'],2*qh+0.2,0.62)),(7*qh,cor(['C3','G3','E4'],1*qh+0.15,0.6)),(8*qh,cor(['D3','A3','C4'],1*qh+0.15,0.6)),(9*qh,cor(['G2','D3','B3','G4'],2.5*qh,0.75))]
y+=[(1*qh,arp(['G3','B3','D4','G4','B4','D5'],qh*0.66,0.8,0.3)),(5*qh,arp(['D4','F#4','A4','D5'],qh*0.5,0.7,0.3)),(9*qh,arp(['G4','B4','D5','G5','B5'],0.09,1.0,0.36))]
yh=mezcla(12.1*qh,*y); kf=int(9*qh*SR); n_=len(yh)-kf; yh[kf:]*=np.interp(np.arange(n_)/SR,[0,0.45,0.92,2],[1,1,0,0]); tramos('mus-h',yh,[0,2.2,3.74,9*qh+0.95])
# I · el padre, silbando la frase que sigue
guarda_seco('mus-i',mezcla(1.5,*sec([('G5',0.75),('G5',0.25),('B5',0.5),('D6',0.5),('E6',1.6)],lambda n,d,k:silb(n,d,k),0.36,0.8,0.0,0.98),*[(i*0.36,rasga(c,0.2,0.24)) for i,c in enumerate([('G3','B3','D4'),('G3','B3','D4'),('C4','E4','G4'),('C4','E4','G4')])]),0.8); print()

# ——— efectos ———
guarda('arpa',mezcla(0.42,*[(0.022*i,arpa(n,0.36,0.6+0.03*i)) for i,n in enumerate(['D5','E5','F#5','G5','A5','B5','D6','E6','G6'])]))
guarda('mazo',mezcla(1.1,(0,sweep(200,46,0.4)*env(int(0.4*SR),0.0006,0.11)*4.2),(0,filtro(ruido(0.06),320,3800)*env(int(0.06*SR),0.0005,0.012)*3.0),(0,campanas([520,830,1310],0.3,0.055)*0.9),(0.03,filtro(ruido(0.9),150,1200)*np.exp(-T(0.9)/0.2)*0.45)),ini=0.0006)
def clin(f,k=1.0,d=0.28): return campanas([f,f*1.47,f*2.09,f*2.9],d,0.055)*k
guarda('cristal',mezcla(0.5,(0,clin(2350,0.8)),(0.05,clin(3100,0.6)),*[(a,clin(f,0.3,0.16)) for a,f in zip(np.sort(rng.uniform(0.06,0.34,9)),rng.uniform(2700,5200,9))]))
guarda('dedos',mezcla(0.5,*[(0.072*i,pizz(n,0.12,0.96,5200,0.8)) for i,n in enumerate(['G5','A5','B5','C6','D6'])])); t=T(0.36); guarda('rotu',(0.4*np.sin(2*np.pi*np.cumsum(3600+700*np.sin(2*np.pi*11*t))/SR)+filtro(ruido(0.36),4200,9800))*np.abs(np.sin(2*np.pi*8*t))**0.7*np.sin(np.pi*t/0.36)**0.4)
guarda('gafas',mezcla(0.3,(0,tok(480,0.7)),(0.03,campanas([4200,6300],0.24,0.05)*0.5))); guarda('caja',mezcla(0.9,(0,tok(320,0.6)),(0.05,campanas([1976,2637,3951],0.8,0.24)*1.2),(0.06,loza(0.16,5)*0.4)),ini=0.001)
# la fábrica
guarda('estampa',mezcla(1.2,(0,sweep(150,34,0.5)*env(int(0.5*SR),0.0008,0.14)*4.6),(0,filtro(ruido(0.07),220,2600)*env(int(0.07*SR),0.0006,0.016)*2.8),(0,campanas([188,303,505,790],0.8,0.13)*1.1),(0.1,filtro(ruido(0.8),2600,9000)*np.interp(T(0.8),[0,0.08,0.8],[0,1,0])**1.6*0.5)),ini=0.0006)
t=T(0.5); guarda('rueda',mezcla(0.7,(0,filtro(np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.5],[900,1900]))/SR)*0.4+filtro(ruido(0.5),1400,5200),900,6000)*(0.5+0.5*np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.5],[16,34]))/SR))*np.minimum(1,t/0.03)*np.minimum(1,(0.5-t)/0.04)),(0.48,clin(2600,1.4)),(0.55,clin(2900,0.7))))
def maq(d): t=T(d); p=np.maximum(0,np.sin(2*np.pi*2.4*t))**6; return np.sin(2*np.pi*52*t)*0.5+0.35*np.sin(2*np.pi*104*t)+filtro(ruido(d),60,240)*1.2*(0.4+p)
d=2.72; t=T(d+0.95); m_=np.concatenate([maq(d),np.zeros(len(t)-int(d*SR))]); k=int(d*SR); u=np.arange(len(t)-k)/SR; m_[k:]=(np.sin(2*np.pi*np.cumsum(np.interp(u,[0,0.95],[52,17]))/SR)*0.5+0.35*np.sin(2*np.pi*np.cumsum(np.interp(u,[0,0.95],[104,34]))/SR))*np.interp(u,[0,0.95],[1,0]); guarda('maquina',m_*np.minimum(1,t/0.1))
guarda('tiron',mezcla(0.3,(0,filtro(ruido(0.02),1600,8000)*env(int(0.02*SR),0.0004,0.004)*2.4),(0.0,sweep(420,170,0.06)*env(int(0.06*SR),0.0008,0.018)*1.4),(0.02,filtro(ruido(0.16),5000,12000)*np.exp(-T(0.16)/0.03)*0.9)),ini=0.0006); guarda('suspira',mezcla(0.32,(0,voz([236,196,150],0.29,((420,140,1.0),(980,200,0.4)),U_,0.16))))
guarda('oro',mezcla(1.1,*[(0.05*i,cele(n,0.8,0.24,0.5)) for i,n in enumerate(['G6','B6','D7','G7'])])); guarda('nope',mezcla(0.6,(0,sweep(210,62,0.22)*env(int(0.22*SR),0.0006,0.06)*3.4),(0,filtro(ruido(0.045),380,4200)*env(int(0.045*SR),0.0005,0.01)*2.6),(0.02,papel(0.08,0.6)),*[(0.05+a,clin(f,0.34,0.14)) for a,f in zip(np.sort(rng.uniform(0,0.24,5)),rng.uniform(2700,4700,5))]),ini=0.0006); guarda('nope3',mezcla(0.8,(0,sweep(180,44,0.34)*env(int(0.34*SR),0.0006,0.1)*4.2),(0,filtro(ruido(0.06),320,3800)*env(int(0.06*SR),0.0005,0.012)*2.8),*[(0.04+a,clin(f,0.4,0.16)) for a,f in zip(np.sort(rng.uniform(0,0.36,9)),rng.uniform(2500,4900,9))]),ini=0.0006)
# la tienda y la ley
t=T(0.16); guarda('cajon',mezcla(0.9,(0,campanas([1568,2349,3136],0.8,0.22)*1.2),(0.0,filtro(ruido(0.16),400,3000)*np.sin(np.pi*t/0.16)*0.8),(0.14,tok(170,1.1))),ini=0.001); t=T(0.85); guarda('polilla',filtro(ruido(0.85),2600,9500)*np.maximum(0,np.sin(2*np.pi*21*t))**2*np.sin(np.pi*t/0.85)**0.5); guarda('desenrolla',mezcla(0.5,(0,papel(0.42,1.0)),(0.4,tok(260,0.6))))
guarda('clac',mezcla(0.4,(0,tok(300,1.3)),(0.0,filtro(ruido(0.02),900,7000)*env(int(0.02*SR),0.0004,0.005)*2.0),(0.07,tok(230,1.2)),(0.08,campanas([740,1110],0.24,0.05)*0.4)),ini=0.0006); guarda('fuga',mezcla(0.8,(0,silba([900,2100,1300],0.36)*0.6),(0.1,silba([1000,2400,1500],0.38)*0.5))); guarda('tabla',mezcla(0.5,(0,sweep(170,58,0.24)*env(int(0.24*SR),0.0008,0.07)*3.4),(0,filtro(ruido(0.05),300,3400)*env(int(0.05*SR),0.0006,0.011)*2.2),(0.05,papel(0.12,0.4))),ini=0.0006)
for i,n in enumerate(['G5','E5','D5','B4']): guarda('baja%d'%i,mezcla(0.34,(0,marim(n,0.3,0.9)),(0.0,sweep(1900-160*i,900-120*i,0.24)*np.sin(np.pi*T(0.24)/0.24)*0.12)))
for i,n in enumerate(['C5','E5','G5','B5']): guarda('sube%d'%i,mezcla(0.34,(0,marim(n,0.3,0.9)),(0.0,sweep(800+120*i,1700+200*i,0.24)*np.sin(np.pi*T(0.24)/0.24)*0.12)))
guarda('pum',mezcla(0.36,(0,sweep(160,60,0.2)*env(int(0.2*SR),0.001,0.055)*2.8),(0,filtro(ruido(0.05),260,2200)*env(int(0.05*SR),0.0008,0.012)*1.5)),ini=0.0006); guarda('arriba',mezcla(0.9,(0,cele('C6',0.7,0.24,0.8)),(0.07,cele('E6',0.7,0.24,0.7)),(0.14,cele('G6',0.7,0.28,0.7))))
# el truco
guarda('tarjeta',mezcla(0.4,(0,sweep(190,70,0.2)*env(int(0.2*SR),0.0008,0.055)*3.0),(0,filtro(ruido(0.04),700,5600)*env(int(0.04*SR),0.0005,0.008)*2.0)),ini=0.0006); guarda('chistera',mezcla(0.5,(0,filtro(ruido(0.3),900,5200)*np.sin(np.pi*T(0.3)/0.3)**1.4*0.8),(0.24,tok(200,0.7)))); guarda('saca',mezcla(0.6,(0,sweep(500,1500,0.06)*np.sin(np.pi*T(0.06)/0.06)),*[(0.05+0.035*i,campanas([f],0.3,0.07)*0.4) for i,f in enumerate((5200,6100,7300,8400))])); guarda('ding',mezcla(0.6,(0,cele('A5',0.4,0.07,0.9)),(0.0,cele('E6',0.4,0.07,0.7)),(0.06,cele('A6',0.4,0.08,0.8))),ini=0.001)
guarda('nono',mezcla(0.6,*[(0.17*i,tok(900 if i%2 else 1050,0.4)) for i in range(4)])); guarda('desenfunda',mezcla(0.4,(0,filtro(ruido(0.12),1500,9000)*np.interp(T(0.12),[0,0.09,0.12],[0,1,0])**2*1.6),(0.1,campanas([2794,4186],0.28,0.08)*0.7),(0.1,filtro(ruido(0.02),1200,7000)*env(int(0.02*SR),0.0004,0.005)*1.6)),ini=0.001); t=T(0.09); bip=lambda f,k:np.sin(2*np.pi*f*T(0.09))*np.sin(np.pi*T(0.09)/0.09)**0.4*k; guarda('bip',mezcla(0.5,(0,bip(1760,0.7)),(0.11,bip(2349,0.8)),(0.22,cele('A6',0.26,0.12,0.5))))
# la despedida
guarda('cuerda',mezcla(0.8,*[(a,filtro(np.sign(np.sin(2*np.pi*np.cumsum(np.interp(T(0.2),[0,0.2],[f,f*1.4]))/SR)),300,2400)*np.sin(np.pi*T(0.2)/0.2)*0.5) for a,f in ((0.0,190),(0.3,230),(0.56,170))])); guarda('esponja',mezcla(0.4,(0,filtro(ruido(0.2),350,2600)*np.sin(np.pi*T(0.2)/0.2)**1.6*1.2),(0,sweep(210,90,0.12)*env(int(0.12*SR),0.002,0.034)*1.6),(0.08,sweep(500,900,0.1)*np.sin(np.pi*T(0.1)/0.1)*0.4)))
guarda('dos',mezcla(0.9,(0,clin(2093,1.3,0.5)),(0.13,clin(2489,1.2,0.5)),(0.0,clin(4186,0.3,0.3))),ini=0.001); guarda('mimo',mezcla(0.6,(0,mmf([210,262,240],0.5))))
guarda('calderilla',mezcla(1.0,*[(a,clin(f,k,0.22)) for a,f,k in zip(np.sort(rng.uniform(0,0.7,11)),rng.uniform(2500,5200,11),rng.uniform(0.5,1.0,11))])); guarda('clinc',mezcla(0.6,(0,clin(2350,1.2,0.4)),(0.09,clin(2960,0.8,0.4))),ini=0.001)
t=T(0.2); guarda('enciende',mezcla(0.4,(0,tok(420,0.9)),(0.04,np.sin(2*np.pi*np.cumsum(np.interp(T(0.3),[0,0.3],[5200,9400]))/SR)*np.exp(-T(0.3)/0.08)*0.2)))
d=1.72; t=T(d); r_=np.zeros(len(t)+3000)
for a in np.arange(0,d-0.04,0.042): i=int((a+0.003*rng.uniform(-1,1)+0.004)*SR); c=filtro(ruido(0.05),180,3600)*env(int(0.05*SR),0.0008,0.014)*rng.uniform(0.75,1.0); r_[i:i+len(c)]+=c
guarda('redoble',r_[:len(t)]*np.interp(t,[0,0.15,1.2,d],[0,0.3,0.6,1.0])); guarda('telon',filtro(ruido(0.5),500,3600)*np.sin(np.pi*T(0.5)/0.5)**1.3)
guarda('sube-arpa',mezcla(1.15,*[(0.046*i,arpa(n,0.6,0.3+0.022*i)) for i,n in enumerate(['G3','A3','B3','D4','E4','F#4','G4','A4','B4','D5','E5','F#5','G5','A5','B5','D6','E6','F#6','G6'])]))
print()
