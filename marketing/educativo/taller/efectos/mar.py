# Efectos y música propios de en-ugly-painting (prefijo sfx-mar-), sintetizados: mono, 44,1 kHz, 16 bits.
import numpy as np, wave
SR=44100; OUT='/home/user/finanziapp/marketing/educativo/cache-voz/sfx-mar-%s.wav'; rng=np.random.default_rng(1776)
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
q=0.32; qq=q/2
# EL MINUETO DEL DIVO (propio), en sol: compases de 0,96 s. (nota, corcheas)
MIN=[[('D5',2),('G5',2),('F#5',1),('E5',1)],[('D5',1),('C5',1),('B4',2),('D5',2)],[('-',6)],[('E5',2),('C5',1),('D5',1),('E5',2)],[('D5',2),('B4',1),('C5',1),('D5',2)],[('C5',1),('B4',1),('A4',2),('D5',2)],[('B4',1),('A4',1),('G4',2),('B4',2)],[('A4',2),('tr',2),('D5',2)]]
BAJ=[['G3','B3','D4'],['G3','F#3','G3'],['G2','-','-'],['C3','E3','G3'],['B2','D3','G3'],['A2','C3','F#3'],['G2','B2','D3'],['D3','F#3','A3']]
def compas(i,t0,k=1.0,tr=0,ins=clave,ub=0.6):
    y=[]; a=t0
    for n,d in MIN[i]:
        if n=='tr':
            for j in range(4): y.append((a+j*qq/2,ins(sube('B4' if j%2==0 else 'A4',tr),0.16,0.62*k)))
        elif n!='-': y.append((a,ins(sube(n,tr),min(0.9,d*qq+0.22),k*(1.0 if a==t0 else 0.86))))
        a+=d*qq
    for j,n in enumerate(BAJ[i]):
        if n!='-': y.append((t0+j*q,ins(sube(n,tr),0.5,ub*k*(1.0 if j==0 else 0.72))))
    return y
NOM=['C','C#','D','Eb','E','F','F#','G','G#','A','Bb','B']
def sube(n,s):
    if not s: return n
    m=NOT[n[:-1]]+12*int(n[-1])+s; return NOM[m%12]+str(m//12)
def vals(*L): return mezcla(L[0],*L[1:])
# A · el gancho y el mercadillo: ocho compases; el segundo tiempo fuerte (1,92) es del arpa. Se corta en seco con el ¡crac!
guarda_seco('mus-a',mezcla(8*3*q+0.1,*[x for i in range(8) for x in compas(i,i*3*q,0.6 if i==1 else 1.0)]),0.8)
# el motivo de «IT'S ABOUT ME.»: cuatro notas de arpa
def yo(tr=0,k=1.0): return mezcla(1.5,*[(0.045*i,arpa(sube(n,tr),1.3,k*(0.72+0.09*i))) for i,n in enumerate(['G4','B4','D5','G5'])],(0.3,arpa(sube('B5',tr),1.1,0.5*k)))
guarda('yo',yo(),ini=0.001)
# B · el papel: un hilo de cuerda y cristal mientras resbala; al abrirse, sol mayor y la trompa; y la noche de 1776
vid=lambda n,d,k: campanas([fr(n),fr(n)*2.0,fr(n)*3.98],d,0.5)*k
TB0=0.0 # = 1,2 s de la escena 2 (7,80)
B_=[(0.0,cuerda('B3',1.9,0.5,0.5)),(0.0,cuerda('E4',1.9,0.42,0.6)),(0.1,vid('B5',1.4,0.2)),(0.55,vid('E6',1.4,0.18)),(1.0,vid('G6',1.3,0.16)),(1.4,vid('B6',1.2,0.13)),
    (1.72,cuerda('C3',1.2,0.6,0.2)),(1.72,cuerda('G3',1.2,0.5,0.2)),(1.72,cuerda('E4',1.2,0.45,0.2)),(2.82,cuerda('D3',0.95,0.6,0.15)),(2.82,cuerda('A3',0.95,0.5,0.15)),(2.82,cuerda('F#4',0.95,0.5,0.15)),(2.9,vid('A5',1.0,0.16)),(3.2,vid('D6',1.0,0.16)),
    # 3,62 = 11,42: todos miran. Sol mayor, ancho, y la trompa
    (3.6,cuerda('G2',1.95,1.0,0.12)),(3.6,cuerda('D3',1.95,0.8,0.12)),(3.6,cuerda('B3',1.95,0.72,0.14)),(3.6,cuerda('G4',1.95,0.6,0.16)),(3.66,trompa('D4',0.36,0.8)),(3.98,trompa('G4',0.36,0.9)),(4.3,trompa('A4',0.34,0.95)),(4.6,trompa('B4',0.62,1.0)),(3.62,sweep(70,46,0.6)*env(int(0.6*SR),0.004,0.2)*1.3),(4.62,vid('D6',1.2,0.2)),(4.72,vid('G6',1.2,0.18)),
    # 5,12 = 12,92: la imprenta, de noche
    (5.12,cuerda('G2',1.3,0.7,0.2)),(5.12,cuerda('D4',1.3,0.5,0.25)),(5.12,cuerda('B3',1.3,0.45,0.25)),(5.16,trompa('D5',0.7,0.5)),(6.3,cuerda('E3',1.1,0.6,0.2)),(6.3,cuerda('B3',1.1,0.45,0.2)),(6.3,cuerda('G4',1.1,0.42,0.2)),(7.3,cuerda('C3',1.0,0.6,0.2)),(7.3,cuerda('G3',1.0,0.45,0.2)),(7.3,cuerda('E4',1.0,0.45,0.2)),(8.2,cuerda('D3',0.75,0.62,0.15)),(8.2,cuerda('A3',0.75,0.5,0.15)),(8.2,cuerda('F#4',0.75,0.5,0.15))]
guarda_seco('mus-b1',mezcla(3.9,*[(t,x) for t,x in B_ if t<3.55]),0.8); guarda_seco('mus-b2',mezcla(2.0,*[(t-3.6,x) for t,x in B_ if 3.55<t<5.1]),0.8); guarda_seco('mus-b3',mezcla(3.9,*[(t-5.12,x) for t,x in B_ if t>5.1]),0.8)
# C · las subastas: una negra de entrada y dos compases hasta el primer mazo (2,24); escala de arpa con los años; un tono más arriba, hasta el segundo (3,72)
C_=[(0.0,clave('D4',0.3,0.6)),(qq,clave('F#4',0.3,0.6))]+compas(0,q)+compas(1,q+3*q)
C_+=[(2.52+0.085*i,arpa(n,0.7,0.62)) for i,n in enumerate(['D4','E4','F#4','G4','A4','B4','C5','D5','E5'])]+[(3.24,clave('E5',0.24,0.5)),(3.24,clave('A3',0.24,0.36))]+[(3.86+0.012*i,clave(n,0.55,0.7)) for i,n in enumerate(['A2','E3','A3','C#4','E4','A4','A5'])]
guarda_seco('mus-c',mezcla(4.42,*C_),0.8)
# D · «And the frame he wanted so bad?»: el minueto, más lento, solo con la derecha; se desafina con el crujido y se calla
DD=[('D5',0.0),('G5',0.4),('F#5',0.8),('E5',1.0),('D5',1.2),('C5',1.4),('B4',1.6)]
guarda_seco('mus-d',mezcla(2.0,*[(t,clave(n,0.55,0.8)) for n,t in DD[:3]],(0.92,clave(fr('E5')*0.955,0.5,0.8)),(0.0,clave('G3',0.6,0.5)),(0.4,clave('B3',0.6,0.4)),(0.8,clave('D4',0.4,0.4))),0.8)
# E · la tapa: el minueto en menor, muy despacio, en una caja de música que se queda sin cuerda
def cj(n,k=1.0,d=1.5): f=fr(n)*0.997; return campanas([f,f*2.003,f*3.99],d,0.5)*k
guarda_seco('mus-e',mezcla(2.0,(0.0,cj('D5')),(0.0,cuerda('G3',1.7,0.34,0.3)),(0.0,cuerda('Bb3',1.7,0.28,0.3)),(0.36,cj('G5')),(0.76,cj('F5')),(0.99,cj('Eb5')),(1.26,cj('D5',0.95))),0.8)
# F · Hacienda: pizzicatos de puntillas
F_=[]; NF=['G2','D3','Bb2','D3','C3','G3','Eb3','D3','G2','D3','Bb2','D3','Eb3','C3','D3','F#3']; pf=0.355
for i,n in enumerate(NF): F_.append((i*pf,bajo(n,0.4,0.8 if i%2==0 else 0.55)))
for i,ns in enumerate([('Bb4','D5'),('Bb4','D5'),('C5','Eb5'),('A4','D5'),('Bb4','D5'),('Bb4','G5'),('G4','C5'),('A4','C5')]): F_+=[((2*i+1)*pf,rasga([ns[0],ns[1]],0.2,0.34))]
guarda_seco('mus-f',mezcla(16*pf+0.1,*F_),0.8)
# G · la carretera: el mismo minueto, a galope, con rasgueo y silbido
G_=[]; pg=0.185
for i in range(16):
    c=[('G4','B4','D5'),('G4','B4','D5'),('G4','C5','E5'),('F#4','A4','D5')][(i//4)%4]
    if i%2==0: G_.append((i*pg,bajo(['G2','D3','C3','D3'][(i//4)%4] if i%4==0 else ['D3','G2','G2','A2'][(i//4)%4],0.3,0.8)))
    else: G_.append((i*pg,rasga(c,0.16,0.34)))
    G_.append((i*pg,chis(0.12 if i%2 else 0.06)))
for n,a,d in [('D5',0,2),('G5',2,2),('F#5',4,1),('E5',5,1),('D5',6,3),('E5',9,1),('C5',10,2),('E5',12,2),('D5',14,2)]: G_.append((a*pg,silb(n,d*pg*0.94,0.34)))
guarda_seco('mus-g',mezcla(16*pg+0.05,*G_),0.8)
# H · la vuelta: los dos últimos compases; resuelven en el fotograma 0
guarda_seco('mus-h',mezcla(6*q,*compas(6,0),*compas(7,3*q)),0.8); print()

# ——— efectos ———
# gancho: solo por debajo de la voz y por encima; los golpes, en los huecos
guarda('plas',mezcla(0.16,(0,filtro(ruido(0.045),700,7000)*env(int(0.045*SR),0.0005,0.008)*2.6),(0,sweep(260,120,0.06)*env(int(0.06*SR),0.0006,0.016)*1.6)),ini=0.0006)
guarda('revienta',mezcla(1.3,(0,sweep(105,34,0.7)*env(int(0.7*SR),0.002,0.2)*3.6),(0,filtro(ruido(0.9),6500,14000)*env(int(0.9*SR),0.001,0.16)*0.9),*[(0.03+0.05*i,campanas([f],0.4,0.1)*0.3) for i,f in enumerate((7400,8900,6900,9800,8100,10400,7700))]))
guarda('grave',mezcla(0.7,(0,sweep(96,36,0.55)*env(int(0.55*SR),0.003,0.17)*3)))
MU=((250,90,1.0),(620,130,0.5),(2100,240,0.08)); MU2=((330,110,1.0),(800,160,0.6),(2300,260,0.1))
guarda('mu',mezcla(0.5,(0,voz([128,150,196],0.42,MU,MU2,0.03)))); guarda('mu2',mezcla(0.6,(0,voz([140,158,176,238],0.5,MU,MU2,0.03))))
guarda('plof',mezcla(0.32,(0,sweep(190,72,0.16)*env(int(0.16*SR),0.0015,0.045)*2.6),(0,filtro(ruido(0.12),260,1900)*env(int(0.12*SR),0.001,0.024)*1.7)),ini=0.0006)
# el comprador
def puaj(): return mezcla(0.4,(0,voz([250,225,190],0.34,U_,((620,150,1.0),(1500,240,0.5),(2600,300,0.2)),0.12)))
guarda('puaj',puaj()); guarda('metro',zipp(0.42,40,120)); guarda('corazon',mezcla(0.9,(0,sweep(520,1250,0.05)*np.sin(np.pi*T(0.05)/0.05)*0.9),(0.05,cele('E6',0.7,0.26,0.8)),(0.13,cele('B6',0.7,0.26,0.6))))
# el masaje y el crac
t=T(0.95); guarda('tornillo',filtro(ruido(0.95),3200,9000)*np.maximum(0,np.sin(2*np.pi*3.3*t))**2*(0.6+0.4*np.sin(2*np.pi*61*t))+0.12*np.sin(2*np.pi*np.cumsum(3300+500*np.sin(2*np.pi*3.3*t))/SR)*np.maximum(0,np.sin(2*np.pi*3.3*t))**3); guarda('gusto',mezcla(0.32,(0,voz([330,390,300],0.3,A_,O_,0.05))))
guarda('crac',mezcla(0.6,(0,filtro(ruido(0.03),900,7000)*env(int(0.03*SR),0.0004,0.006)*3.4),(0.035,filtro(ruido(0.035),700,6000)*env(int(0.035*SR),0.0004,0.007)*2.6),(0.075,filtro(ruido(0.05),500,5000)*env(int(0.05*SR),0.0004,0.012)*3.0),(0,sweep(330,150,0.05)*env(int(0.05*SR),0.0006,0.014)*2.0),(0.075,sweep(240,68,0.26)*env(int(0.26*SR),0.0008,0.07)*3.4),(0.16,filtro(ruido(0.3),300,2200)*np.exp(-T(0.3)/0.07)*0.4)),ini=0.0006)
t=T(1.5); st_=np.zeros(len(t)); 
for a in (0.05,0.3,0.52,0.78,1.0,1.24): u=np.clip((t-a)/0.2,0,1); st_=np.maximum(st_,np.sin(np.pi*u)**1.2*(t>=a)*(t<a+0.2))
guarda('resbala',filtro(ruido(1.5),3000,10500)*(0.22+0.78*st_)*np.minimum(1,t/0.05)*np.minimum(1,(1.5-t)/0.08))
guarda('posa',mezcla(0.3,(0,papel(0.12,0.9)),(0.01,sweep(170,90,0.08)*env(int(0.08*SR),0.001,0.022)*1.3)))
def cruje(d,n): return mezcla(d+0.1,(0,filtro(ruido(d),1800,8600)*np.sin(np.pi*T(d)/d)**1.1*0.5),*[(a,filtro(ruido(0.012),2200,9500)*env(int(0.012*SR),0.0003,0.003)*rng.uniform(0.6,1.5)) for a in np.sort(rng.uniform(0.02,d-0.02,n))])
guarda('abre1',cruje(0.5,16)); guarda('abre2',mezcla(0.75,(0,cruje(0.5,18)),(0.5,papel(0.12,0.8))))
# 1776
guarda('prensa',mezcla(0.75,(0,filtro(tok(150,1.0),60,2600)*1.4),(0,sweep(130,46,0.3)*env(int(0.3*SR),0.001,0.09)*3.0),(0.03,campanas([410,655],0.3,0.06)*0.4),(0.14,filtro(ruido(0.5),260,1500)*np.sin(np.pi*T(0.5)/0.5)*(0.5+0.5*np.sin(2*np.pi*23*T(0.5)))*0.35)),ini=0.0006)
guarda('dobla',papel(0.24,1.0)); guarda('gota',mezcla(0.14,(0,sweep(700,1500,0.05)*env(int(0.05*SR),0.001,0.016)*0.9)))
# las subastas
guarda('pasitos',mezcla(0.9,*[(0.185*i,mezcla(0.08,(0,marim(n,0.08,0.8)))) for i,n in enumerate(['G5','B5','D6','B5'])]))
guarda('mazo',mezcla(0.9,(0,sweep(230,62,0.26)*env(int(0.26*SR),0.0006,0.07)*3.6),(0,filtro(ruido(0.05),350,3600)*env(int(0.05*SR),0.0005,0.01)*2.8),(0,campanas([610,970,1540],0.25,0.045)*0.8),(0.03,filtro(ruido(0.7),180,1300)*np.exp(-T(0.7)/0.15)*0.35)),ini=0.0006)
guarda('mazo2',mezcla(1.4,(0,sweep(190,40,0.42)*env(int(0.42*SR),0.0006,0.13)*4.2),(0,filtro(ruido(0.06),300,3600)*env(int(0.06*SR),0.0005,0.013)*3.0),(0,campanas([470,745,1180],0.4,0.07)*0.9),(0.03,filtro(ruido(1.2),140,1100)*np.exp(-T(1.2)/0.3)*0.5)),ini=0.0006)
t=T(0.95); ap=np.zeros(len(t)+4000)
for a in np.sort(rng.uniform(0,0.92,150)): i=int(a*SR); c=filtro(ruido(0.03),900,5200)*env(int(0.03*SR),0.0006,0.006)*rng.uniform(0.3,1.0); ap[i:i+len(c)]+=c
guarda('aplauso',ap[:len(t)]*np.minimum(1,t/0.1)*np.minimum(1,(0.95-t)/0.5))
guarda('flash',mezcla(0.3,(0,filtro(ruido(0.02),2600,11000)*env(int(0.02*SR),0.0004,0.004)*1.6),(0.02,np.sin(2*np.pi*np.cumsum(np.interp(T(0.22),[0,0.22],[5200,8200]))/SR)*np.exp(-T(0.22)/0.07)*0.16)))
t=T(0.8); guarda('hojas',filtro(ruido(0.8),2400,9500)*np.maximum(0,np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.8],[11,16]))/SR))**2.4*np.sin(np.pi*t/0.8)**0.6)
guarda('aparta',mezcla(0.62,(0,filtro(ruido(0.3),500,3800)*np.sin(np.pi*T(0.3)/0.3)**1.5*0.9),(0.05,voz([380,560,430],0.2,O_,A_,0.05)*0.9),(0.1,boing(170,0.45,8)*0.7)))
# adiós al marco
guarda('cric',mezcla(0.4,(0,filtro(ruido(0.02),1200,7000)*env(int(0.02*SR),0.0004,0.005)*2.2),(0.04,tok(260,0.7)),*[(0.14+0.06*i,tok(f,0.35)) for i,f in enumerate((420,520,360,470))])); guarda('pinchar',mezcla(0.22,(0,sweep(1100,300,0.07)*np.sin(np.pi*T(0.07)/0.07)*0.8),(0.1,sweep(900,260,0.07)*np.sin(np.pi*T(0.07)/0.07)*0.7)))
t=T(0.82); guarda('vuela',(np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.25,0.82],[1250,1650,420]))/SR)*0.5+0.35*filtro(ruido(0.82),900,4200)*(0.5+0.5*np.sin(2*np.pi*6.5*t)))*np.sin(np.pi*t/0.82)**0.5)
def chapa(fs,d,q): return campanas(fs,d,q)
guarda('clang',mezcla(1.0,(0,chapa([213,347,559,811,1290,2110],0.9,0.16)*1.5),(0,sweep(170,58,0.24)*env(int(0.24*SR),0.0006,0.07)*3.0),(0,filtro(ruido(0.05),500,6500)*env(int(0.05*SR),0.0005,0.011)*2.6),(0.13,chapa([360,590,930],0.4,0.07)*0.5),(0.25,chapa([330,610],0.3,0.05)*0.3)),ini=0.0006)
guarda('platano',mezcla(0.4,(0,filtro(ruido(0.09),350,3600)*env(int(0.09*SR),0.0008,0.022)*2.4),(0,sweep(260,95,0.12)*env(int(0.12*SR),0.001,0.034)*2.0),(0.07,sweep(420,240,0.12)*np.sin(np.pi*T(0.12)/0.12)*0.5)),ini=0.0006)
t=T(1.05); guarda('chirria',(filtro(np.sign(np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.4,1.05],[640,560,430])*(1+0.02*np.sin(2*np.pi*17*t)))/SR))*0.5,400,3200)*(0.55+0.45*np.sin(2*np.pi*13*t))+0.25*np.sin(2*np.pi*233*t)*(t/1.05))*np.sin(np.pi*t/1.05)**0.8)
guarda('clonc',mezcla(1.3,(0,chapa([147,238,391,622,985,1580],1.2,0.26)*1.6),(0,sweep(140,52,0.3)*env(int(0.3*SR),0.0006,0.09)*3.2),(0,filtro(ruido(0.04),350,4600)*env(int(0.04*SR),0.0005,0.01)*2.2),(0.085,chapa([238,391,700],0.5,0.09)*0.6)),ini=0.0006)
guarda('rendija',mezcla(0.4,(0,chapa([700,1130,1810],0.3,0.05)*0.6),(0.03,filtro(ruido(0.2),1500,5200)*np.sin(np.pi*T(0.2)/0.2)*0.4)))
guarda('tarta',mezcla(0.9,(0,sweep(150,48,0.3)*env(int(0.3*SR),0.001,0.09)*3.4),(0,filtro(ruido(0.16),220,1800)*env(int(0.16*SR),0.001,0.036)*2.0),(0.012,chapa([196,317,520,830],0.7,0.12)*0.9)),ini=0.0006)
guarda('corta',mezcla(0.4,(0,filtro(ruido(0.16),2200,11000)*np.interp(T(0.16),[0,0.02,0.16],[0,1,0])**1.6*1.4),(0.05,campanas([2900,4350,6100],0.3,0.07)*0.35),(0.07,tok(240,0.8)))); guarda('monedas',mezcla(0.9,*moneditas(12,0.6,4200,8600)))
guarda('cartel',mezcla(0.7,(0,tok(420,0.7)),(0.06,campanas([2093,3136],0.55,0.2)*0.7)))
# la carretera
t=T(1.0); f=np.interp(t,[0,0.42,0.6,1.0],[118,112,84,60]); guarda('coche',(sum(np.sin(2*np.pi*np.cumsum(f*h)/SR)/h**0.9 for h in range(1,5))*0.6+0.7*filtro(ruido(1.0),60,420))*np.interp(t,[0,0.38,0.6,1.0],[0.1,1,0.7,0]))
t=T(0.34); guarda('frena',(np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.34],[2350,1900])*(1+0.012*np.sin(2*np.pi*38*t)))/SR)*0.5+0.4*filtro(ruido(0.34),1600,5200))*np.sin(np.pi*t/0.34)**0.7)
t=T(0.78); guarda('atras',(np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.78],[170,330]))/SR)+0.4*np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.78],[340,660]))/SR))*np.sin(np.pi*t/0.78)**0.6)
guarda('helado',mezcla(0.4,(0,filtro(ruido(0.1),260,2600)*env(int(0.1*SR),0.0008,0.024)*2.6),(0,sweep(230,80,0.14)*env(int(0.14*SR),0.001,0.04)*2.2)),ini=0.0006); guarda('pena',mezcla(0.5,(0,mmf([300,300],0.13)),(0.16,mmf([262,232],0.26))))
guarda('brillos',mezcla(1.2,(0,cele('D6',0.7,0.22,0.7)),(0.16,cele('G6',0.7,0.22,0.7)),(0.32,cele('B6',0.8,0.3,0.7)))); guarda('asoma',mezcla(0.9,(0,papel(0.2,1.1)),(0.2,cele('E6',0.6,0.22,0.6)),(0.27,cele('B6',0.6,0.25,0.5))))
guarda('manga',papel(0.3,0.8)); guarda('guino',mezcla(0.24,(0,marim('G5',0.2,0.8)),(0.08,marim('B5',0.16,0.8))))
print()
