# Efectos y música propios de en-284-billion-bill (prefijo sfx-bil-), sintetizados: mono, 44,1 kHz, 16 bits.
import numpy as np, wave
SR=44100; OUT='/home/user/finanziapp/marketing/educativo/cache-voz/sfx-bil-%s.wav'; rng=np.random.default_rng(2844)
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

# EL TEMA DE LA BOMBILLA (propio), en do mayor: tres notas, «Was-it-me?»: sol-do-si. Se queda en la sensible. Al final, «It was me»: sol-do-mi
W3=[('G4',.5),('C5',.5),('B4',1.4)]; R3=[('G4',.5),('C5',.5),('E5',1.6)]
def tema(ins,q,k=1.0,L=W3,oct=0,ex=1.15):
    y=[]; a=0
    for n,d in L: y.append((a,ins(n[:-1]+str(int(n[-1])+oct),d*q*ex,k))); a+=d*q
    return y
off=lambda t,L: [(a+t,x) for a,x in L]
def fagot(n,d,k=1.0): f=fr(n); t=T(d); b=np.minimum(1,t/0.02)*np.minimum(1,(d-t)/0.05); ph=2*np.pi*np.cumsum(f*(1+0.004*np.sin(2*np.pi*5*t)))/SR; return sum(np.sin(h*ph)*a for h,a in ((1,.5),(2,1),(3,.7),(4,.45),(5,.5),(6,.25),(7,.18)))*b*0.4*k
def piano(n,d=1.6,k=1.0): f=fr(n); t=T(d); return sum(np.sin(2*np.pi*f*h*(1+0.0004*h*h)*t+h)*np.exp(-t/(0.75/(1+0.55*(h-1))))/h**1.25 for h in range(1,8))*np.minimum(1,t/0.004)*np.minimum(1,(d-t)/0.1)*0.6*k
# 0 · la cocina: casi nada; un pulso de contrabajo, como un contador que no para
guarda_seco('mus-a',mezcla(4.1,*[(0.36*i,pizz(n,0.3,0.965,1100,0.9)) for i,n in enumerate(['C2','G2','C2','G2','Bb1','F2','Bb1','F2','G1','D2','G1'])],*[(0.18+0.36*i,chis(0.16)) for i in range(11)],*off(2.92,tema(lambda n,d,k:cele(n,0.9,0.34,k),0.32,0.75))),0.8)
# 1 · la rueda de reconocimiento: contrabajo y chasquidos; cada sospechoso, con su instrumento
guarda_seco('mus-b',mezcla(2.75,*[(0.3*i,pizz(n,0.32,0.968,1000,0.95)) for i,n in enumerate(['C2','Eb2','G2','F#2','F2','D2','G2','B1','C2'])],*[(0.3+0.6*i,chasq(0.55)) for i in range(4)]),0.8)
guarda_seco('w-arbol',mezcla(0.75,*tema(marim,0.24,0.9)),0.8); guarda_seco('w-luces',mezcla(0.9,*tema(lambda n,d,k:cele(n,0.6,0.2,k),0.24,0.8,oct=1)),0.8); guarda_seco('w-muneco',mezcla(0.75,*tema(fagot,0.24,0.9,oct=-2)),0.8); guarda_seco('w-me',mezcla(0.4,(0,fagot('B2',0.32,0.8))),0.8)
# 2 · la buena noticia: musiquilla de premio
guarda_seco('mus-c',mezcla(4.2,*[(0.26*i,pizz(n,0.24,0.965,1400,0.8)) for i,n in enumerate(['C3','G2','C3','G2','F2','C3','F2','C3','G2','D3','G2','D3','C3','G2','C3'])],*[(0.13+0.26*i,rasga(c,0.12,0.26)) for i,c in enumerate([('E4','G4','C5')]*4+[('F4','A4','C5')]*4+[('F4','G4','B4')]*4+[('E4','G4','C5')]*3)],*sec([('E5',.5),('G5',.5),('E5',.5),('C5',1.5),('F5',.5),('A5',.5),('F5',.5),('C5',1.5),('D5',.5),('F5',.5),('B4',1),('D5',1),('C5',2)],lambda n,d,k:marim(n,0.3,k),0.26,0.5)),0.8)
# 3 · el coro · la búsqueda · Hawái · YES. · el alivio
guarda_seco('coro',mezcla(1.0,*off(0.0,tema(fagot,0.15,0.8,oct=-1)),*off(0.15,tema(marim,0.15,0.8)),*off(0.3,tema(lambda n,d,k:clave(n,0.3,k),0.15,0.7)),*off(0.45,tema(lambda n,d,k:cele(n,0.5,0.16,k),0.15,0.8,oct=1))),0.8)
guarda_seco('mus-d',mezcla(2.3,*[(0.135*i,pizz(n,0.16,0.955,1500,0.75)) for i,n in enumerate(['A2','A2','C3','A2','E3','A2','D3','C3','A2','A2','C3','A2','F3','E3','D3','B2'])]),0.8)
def slide(n0,n1,d,k=1.0): f0,f1=fr(n0),fr(n1); t=T(d); u=np.minimum(1,t/(0.4*d)); f=f0*(f1/f0)**suav(u)*(1+0.007*np.sin(2*np.pi*5.5*t)*u); ph=2*np.pi*np.cumsum(f)/SR; return sum(np.sin(h*ph)/h**1.5 for h in range(1,6))*np.minimum(1,t/0.01)*np.exp(-t/(0.7*d))*np.minimum(1,(d-t)/0.05)*0.6*k
suav=lambda u: u*u*(3-2*u)
guarda_seco('hawai',mezcla(1.5,(0.0,rasga(('C4','E4','G4','C5'),0.4,0.5)),(0.02,slide('G4','E5',0.6,0.8)),(0.36,rasga(('C4','E4','G4','C5'),0.25,0.35)),(0.54,rasga(('F4','A4','C5'),0.4,0.45)),(0.56,slide('E5','C5',0.7,0.7)),(0.0,bajo('C3',0.35,0.7)),(0.54,bajo('F2',0.35,0.7)),(0.9,rasga(('F4','A4','C5'),0.25,0.3))),0.8)
def tim(f,k=1.0): return mezcla(0.7,(0,sweep(f*1.12,f,0.6,0.4)*env(int(0.6*SR),0.002,0.17)*2.6*k),(0,filtro(ruido(0.06),120,1400)*env(int(0.06*SR),0.0006,0.014)*1.6*k))
guarda_seco('yes',mezcla(0.8,*[(0,trompeta(n,0.34,0.55)) for n in ('C4','G4','C5','E5')],*[(0,cuerda(n,0.42,0.5,0.012)) for n in ('C3','G3','C4','E4')],(0,tim(65.4,1.2))),0.86)
guarda_seco('mus-e',mezcla(2.0,*[(0.06*i,arpa(n,1.3,0.55)) for i,n in enumerate(['C3','G3','C4','E4','G4','C5','E5','G5'])],(0.0,cor(['C3','G3','E4'],1.9,0.32,0.2)),*off(0.62,tema(lambda n,d,k:cele(n,1.0,0.34,k),0.32,0.6,L=R3))),0.8)
# 5 · la ficha
guarda_seco('mus-g',mezcla(4.7,*[(0.29*i,pizz(n,0.26,0.965,1500,0.75)) for i,n in enumerate(['C3','G2','A2','E3','F2','C3','G2','D3']*2)],*[(0.145+0.29*i,rasga(c,0.11,0.24)) for i,c in enumerate([('E4','G4')]*2+[('C4','E4')]*2+[('F4','A4')]*2+[('D4','G4')]*2+[('E4','G4')]*2+[('C4','E4')]*2+[('F4','A4')]*2+[('D4','G4')]*2)]),0.8)
# 6 · los del grupo se escaquean · y la bombilla contesta: «It was me. You weren't home yet.»
guarda_seco('no1',mezcla(0.32,(0,fagot('E3',0.12,0.9)),(0.13,fagot('C3',0.16,0.9))),0.8); guarda_seco('no2',mezcla(0.32,(0,marim('E5',0.16,0.9)),(0.13,marim('C5',0.2,0.9))),0.8)
y=mezcla(3.4,*off(0.0,tema(lambda n,d,k:piano(n,1.7,k),0.38,0.8,L=R3)),(0.38,piano('C3',1.8,0.5)),(0.4,piano('G3',1.7,0.4)),*[(0.95+a,piano(n,1.5,0.72)) for a,n in ((0,'D5'),(0.2,'C5'),(0.4,'A4'),(0.6,'C5'))],(0.95,piano('F3',1.6,0.5)),(0.97,piano('A3',1.5,0.4)),(1.5,cor(['C3','G3','C4','E4'],1.8,0.5,0.5)),(1.75,piano('G4',1.5,0.7)),(1.95,piano('E5',1.4,0.7)),(2.15,piano('G5',1.2,0.8)),*[(1.5+0.09*i,cele(n,0.8,0.28,0.2)) for i,n in enumerate(['C5','E5','G5','C6','E6','G6'])]); t=T(3.4)[:len(y)]; guarda_seco('mus-h',y*np.interp(t,[0,2.45,3.0,3.4],[1,1,0.3,0]),0.84); print()

# ——— efectos ———
def tecla(k=1.0,f=1500): return mezcla(0.05,(0,filtro(ruido(0.014),1800,8000)*env(int(0.014*SR),0.0003,0.0028)*1.6*k),(0,sweep(f,f*0.5,0.02)*env(int(0.02*SR),0.0004,0.006)*0.8*k),(0.018,filtro(ruido(0.01),1200,5000)*env(int(0.01*SR),0.0003,0.002)*0.7*k))
guarda('teclas',mezcla(0.55,*[(0.034*(i-4)+0.004 if i>4 else 0.0,tecla(0.8+0.03*i,1000+90*i)) for i in range(4,16)],(0.0,filtro(ruido(0.4),2500,9500)*(rng.uniform(0,1,int(0.4*SR))>0.985)*2.2*np.interp(T(0.4),[0,0.38,0.4],[0.5,1,0]))),ini=0.0003); guarda('teclas-lentas',mezcla(1.1,*[(0.24*i+0.01,tecla(0.9,1200+60*i)) for i in range(4)],(0.86,filtro(ruido(0.22),2500,9500)*(rng.uniform(0,1,int(0.22*SR))>0.985)*2.4*np.interp(T(0.22),[0,0.22],[0.2,1]))))
guarda('tope',mezcla(0.9,(0,sweep(150,48,0.26)*env(int(0.26*SR),0.0006,0.08)*4),(0,filtro(ruido(0.06),300,3200)*env(int(0.06*SR),0.0004,0.013)*2.4),(0.004,campanas([176,283,419,655],0.8,0.16)*0.9),*[(0.06+0.05*i,tok(f,0.25)) for i,f in enumerate((900,1100,780))]),ini=0.0004)
def miau(d=0.3): return filtro(voz([420,760,620,380],d,I_,A_,0.05),400,4200)*1.2
guarda('miau',miau()); guarda('taza',mezcla(0.5,(0,campanas([1900,2900,4300],0.3,0.06)*0.8),(0.12,campanas([1750,2700],0.3,0.05)*0.6),(0.3,campanas([1500,2450],0.2,0.04)*0.4)))
guarda('pasitos',mezcla(0.85,*[(0.064*i,tok(620+40*(i%3),0.4)) for i in range(12)])); guarda('encaja',mezcla(0.34,(0,tok(420,1.1)),(0.0,filtro(ruido(0.02),1500,7000)*env(int(0.02*SR),0.0004,0.004)*1.6),(0.03,cele('G5',0.3,0.09,0.5))),ini=0.0004); guarda('gafas',mezcla(0.1,(0,tecla(0.5,2200)))); t=T(1.0); guarda('tiembla',sum(np.sin(2*np.pi*f*t) for f in (2350,3120))*np.maximum(0,np.sin(2*np.pi*19*t))**2*np.interp(t,[0,0.1,0.6,1.0],[0,1,0.6,0]))
t=T(1.35); guarda('fsss',filtro(ruido(1.35),2600,10500)*np.interp(t,[0,0.12,0.5,1.0,1.35],[0,0.5,1,0.6,0])+0.18*np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.8,1.35],[900,520,240])*(1+0.05*np.sin(2*np.pi*21*t)))/SR)*np.interp(t,[0,0.3,1.0,1.35],[0,0.4,1,0]))
guarda('corneta',mezcla(0.62,(0,filtro(ruido(0.05),700,7000)*env(int(0.05*SR),0.0006,0.012)*1.8),(0.02,trompeta('G4',0.1,0.7)),(0.12,trompeta('C5',0.1,0.7)),(0.22,trompeta('E5',0.32,0.8))),ini=0.0006); guarda('hojas',mezcla(0.8,*[(0.064*i,papel(0.055,0.8)) for i in range(11)])); guarda('fajo',mezcla(0.2,(0,sweep(170,80,0.12)*env(int(0.12*SR),0.001,0.034)*2.2),(0,filtro(ruido(0.05),300,2400)*env(int(0.05*SR),0.0008,0.012))))
guarda('hucha',mezcla(0.75,(0,campanas([2350,3560,5300],0.35,0.08)),(0.05,campanas([1900,2900],0.3,0.06)*0.7),(0.0,tok(300,0.5)),(0.12,campanas([2100,3300],0.25,0.05)*0.4)),ini=0.0005); guarda('saltitos',mezcla(0.36,(0.0,boing(330,0.16,13)*0.5),(0.15,boing(360,0.16,13)*0.5)))
guarda('puertaN',mezcla(0.42,(0,filtro(ruido(0.1),400,2600)*np.sin(np.pi*T(0.1)/0.1)*0.6),(0.3,tok(120,1.6)),(0.3,campanas([190,310],0.1,0.04)*0.6))); t=T(0.9); guarda('tono',(np.sin(2*np.pi*440*t)+np.sin(2*np.pi*480*t))*(((t%0.45)<0.3)*1.0)*0.5*np.minimum(1,t/0.01)*np.minimum(1,(0.9-t)/0.05)); t=T(0.75); guarda('vuelo',filtro(ruido(0.75),400,4600)*np.sin(np.pi*t/0.75)**1.4*(0.7+0.3*np.sin(2*np.pi*11*t))); guarda('baja-gafas',mezcla(0.26,(0,slide('C6','E5',0.24,0.7))))
guarda('saltos',mezcla(0.8,*[(0.066*i,mezcla(0.16,(0,sweep(f,f*1.6,0.06)*np.sin(np.pi*T(0.06)/0.06)),(0,tok(f*0.7,0.3)))) for i,f in enumerate([fr(n) for n in ('C5','D5','E5','F5','G5','A5','B5','C6','E6')])])); guarda('canicas',mezcla(1.2,*[(a,campanas([f,f*1.6],0.12,0.025)*q_) for a,f,q_ in zip(np.sort(rng.uniform(0,1.0,16)),rng.uniform(1500,2900,16),np.linspace(1,0.25,16))])); guarda('caja',mezcla(0.9,(0,tok(210,1.0)),(0.03,cele('E6',0.8,0.25,0.9)),(0.09,cele('G6',0.8,0.25,0.9)),(0.0,filtro(ruido(0.03),1800,8000)*env(int(0.03*SR),0.0004,0.006)*1.4)),ini=0.0005)
def rasc(d): t=T(d); return filtro(ruido(d),2600,9000)*(0.4+0.6*np.abs(np.sin(2*np.pi*13*t)))*np.sin(np.pi*t/d)**0.5
guarda('lapiz',rasc(0.17)); guarda('lapiz2',rasc(0.46)); t=T(0.16); guarda('bip',np.sin(2*np.pi*988*t)*np.minimum(1,t/0.006)*np.minimum(1,(0.16-t)/0.02))
t=T(2.05); guarda('servo',filtro(np.sign(np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.2,1.8,2.05],[70,118,110,64]))/SR)),200,1800)*0.35*np.minimum(1,t/0.1)*np.minimum(1,(2.05-t)/0.06)+0.15*filtro(ruido(2.05),800,3000)*np.minimum(1,t/0.1)*np.minimum(1,(2.05-t)/0.06)); guarda('clonc',mezcla(0.6,(0,sweep(230,84,0.14)*env(int(0.14*SR),0.0006,0.04)*3),(0,campanas([540,910,1430],0.5,0.07)),(0,filtro(ruido(0.04),500,4600)*env(int(0.04*SR),0.0004,0.008)*2.2)),ini=0.0004); guarda('hoja',papel(0.12,1.0))
guarda('globo',mezcla(0.12,(0,sweep(520,980,0.07)*np.sin(np.pi*T(0.07)/0.07)))); guarda('clic',mezcla(0.12,(0,tok(640,1.0)),(0.0,filtro(ruido(0.012),1800,7000)*env(int(0.012*SR),0.0003,0.0026)*1.6),(0.026,tok(420,0.6))),ini=0.0003); guarda('fss',filtro(ruido(0.4),2800,10000)*np.interp(T(0.4),[0,0.05,0.4],[0,1,0]))
t=T(4.6); guarda('viento',filtro(ruido(4.6),180,900)*(0.55+0.45*np.sin(2*np.pi*0.23*t+1))*np.minimum(1,t/0.6)*np.minimum(1,(4.6-t)/0.9)+0.2*filtro(ruido(4.6),2500,7000)*(0.5+0.5*np.sin(2*np.pi*0.31*t))*np.minimum(1,t/0.6)*np.minimum(1,(4.6-t)/0.9))
t=T(1.35); guarda('coche',mezcla(1.6,(0,(filtro(ruido(1.35),50,260)*1.6+filtro(ruido(1.35),700,2600)*0.35)*np.interp(t,[0,0.55,0.95,1.35],[0,1,0.5,0])),(1.28,tok(96,1.3)),(1.28,filtro(ruido(0.08),200,1500)*env(int(0.08*SR),0.001,0.02))))
def cruj(k=1.0): d=0.15; t=T(d); g=(rng.uniform(0,1,len(t))>0.93)*1.0; return (filtro(ruido(d)*g,700,5200)*3+filtro(ruido(d),250,1300)*0.7)*np.sin(np.pi*np.minimum(1,t/d))**1.1*k
guarda('pasos',mezcla(1.75,*[(a,cruj(k)) for a,k in ((0.0,0.55),(0.3,0.7),(0.6,0.8),(0.9,0.9),(1.2,1.0),(1.5,0.8))])); guarda('puertaC',mezcla(0.6,(0,tok(260,0.7)),(0.05,filtro(ruido(0.35),300,1800)*np.sin(np.pi*T(0.35)/0.35)*0.3),(0.08,sweep(300,420,0.25)*np.sin(np.pi*T(0.25)/0.25)*0.12))); print()
