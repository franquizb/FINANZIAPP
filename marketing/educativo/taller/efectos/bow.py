# Efectos y música propios de en-yard-sale-bowl (prefijo sfx-bow-), sintetizados: mono, 44,1 kHz, 16 bits.
import numpy as np, wave
SR=44100; OUT='/home/user/finanziapp/marketing/educativo/cache-voz/sfx-bow-%s.wav'; rng=np.random.default_rng(1424)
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
# EL TEMA DEL CUENCO (propio), en sol mayor: seis notas, una por sílaba, «Do-you-know-who-I-AM?». Acaba en la sensible (fa#): una pregunta sin contestar
QN=['G4','A4','B4','D5','C5','F#5']; QD=[.5,.5,1,.5,.5,2]
def Q(ins,q,k=1.0,n=6,ex=1.2,otras=None):
    y=[]; a=0
    for no,d in list(zip(otras or QN,QD))[:n]: y.append((a,ins(no,max(0.08,d*q*ex),k))); a+=d*q
    return y
off=lambda t,L: [(a+t,x) for a,x in L]
clv=lambda n,d,k: clave(n,max(0.3,d),k)
# 0 · el gancho: clavecín con su bajo; se corta con las llaves
d=2.76; guarda_seco('mus-a',mezcla(d,*[(0.045*i,arpa(n,0.9,0.5)) for i,n in enumerate(['G3','B3','D4','G4','B4'])],(0.36,bajo('D3',0.3,0.6)),*off(0.72,Q(clv,0.27,0.9)),*[(0.72+0.27*i,bajo(n,0.3,0.8)) for i,n in enumerate(['G2','D3','B2','D3','A2','D3'])],*[(0.72+0.27*i+0.135,rasga(c,0.12,0.26)) for i,c in enumerate([('B3','D4'),('B3','D4'),('B3','D4'),('C4','F#4'),('C4','F#4'),('C4','F#4')])],*[(2.34+0.135*i,clave(n,0.3,0.7)) for i,n in enumerate(['A4','B4','C5'])]),0.8)
d=1.6; guarda_seco('mus-b',mezcla(d,(0,bajo('D2',0.6,1.0)),*[(0.075*i,clave(n,0.5,0.75-0.02*i)) for i,n in enumerate(['D4','F#4','A4','C5','D5','F#5','A5','C5','D5','F#5','A5','C6','D5','F#5','A5','C6'])],*[(0.6+0.3*i,bajo('D3' if i%2 else 'A2',0.28,0.7)) for i in range(3)]),0.8)
# 1 · la corte: el mismo tema, ancho, en cuerda y trompa, con arpa (nada de gongs) · las vitrinas: tres gotas de cristal
q=0.39; guarda_seco('mus-c',mezcla(3.3,*Q(lambda n,d,k:cuerda(n,d+0.12,k*0.9,0.07)+0.5*trompa(n,d+0.12,k),q,0.8,ex=1.1),(0,cor(['G2','D3','B3'],1.2,0.55,0.1)),(1.05,cor(['E2','B2','G3'],1.2,0.55,0.1)),(2.1,cor(['A2','D3','C4'],1.15,0.55,0.1)),*[(0.195*i,arpa(n,0.7,0.34)) for i,n in enumerate(['G3','B3','D4','G4','B4','E3','G3','B3','E4','G4','B4','A3','C4','D4','F#4','A4'])]),0.8)
guarda_seco('mus-d',mezcla(1.9,*sec([('D6',1),('B5',.5),('D6',.5),('A5',2)],lambda n,d,k:cele(n,1.0,0.36,k),0.3,0.8),(0,cor(['G3','D4'],1.8,0.2,0.2))),0.8)
# 2 · cada vez le dejan preguntar menos
guarda_seco('q4',mezcla(0.42,*Q(clv,0.17,0.9,4)),0.8); guarda_seco('q3',mezcla(0.32,*Q(clv,0.17,0.9,3)),0.8); guarda_seco('q2',mezcla(0.24,*Q(clv,0.17,0.9,2)),0.8); guarda_seco('q1',mezcla(1.2,(0,clave('G4',1.1,0.9))),0.8)
guarda_seco('mus-e',mezcla(1.5,*[(0.13*i,arpa(n,1.0,0.6)) for i,n in enumerate(['D4','G4','B4','D5','G5','B5','F#5'])],(0,cor(['G3','D4','B4'],1.45,0.3,0.25))),0.8)
# Arizona: el tema, silbado y en mi menor, con guitarra
q=0.21; guarda_seco('mus-f',mezcla(2.1,(0.0,rasga(('E3','B3','E4','G4'),0.7,0.5)),*off(0.12,Q(lambda n,d,k:silb(n,d,k),q,0.62,otras=['E5','F#5','G5','B5','A5','D#5' if 'D#' in NOT else 'Eb5'])),*[(0.12+0.21*i,pizz(n,0.3,0.975,1500,0.75)) for i,n in enumerate(['E2','B2','E3','B2','E2','B2','E3','B2','E2'])],(1.17,rasga(('B2','F#3','A3','Eb4'),0.7,0.45))),0.8)
# 3 · los dos cuadros · la puja, cada vez más arriba · el tira y afloja · y nada
guarda_seco('mus-g',mezcla(2.0,*sec([('B4',.5),('D5',.5),('G5',1),('F#5',.5),('E5',.5),('D5',1),('B4',.5),('D5',.5),('A5',1)],lambda n,d,k:marim(n,0.3,k),0.31,0.7),*[(0.31*i,pizz(n,0.3,0.97,1700,0.7)) for i,n in enumerate(['G2','D3','G2','D3','D2','A2'])]),0.8)
t=T(1.25); guarda_seco('mus-h',mezcla(1.25,(0,sum(cuerda(n,1.25,0.4,0.05) for n in ('D4','F#4','A4','C5'))*(0.55+0.45*np.sign(np.sin(2*np.pi*13*t)))*np.interp(t,[0,1.25],[0.35,1.0])),(0,sweep(146.8,293.7,1.25)*0.18)),0.8)
guarda_seco('mus-i',mezcla(0.86,*[(0.121*i,pizz('D2' if i%2==0 else 'A2',0.2,0.96,1200,0.9)) for i in range(7)],*[(0.242*i,tok(120,0.6)) for i in range(4)]),0.8)
guarda_seco('mus-j',mezcla(1.0,*sec([('B4',.6),('A4',.6),('F#4',1.6)],lambda n,d,k:arpa(n,0.9,k),0.2,0.7)),0.8)
# 4 · el redoble · el bajo de la sentencia · la lupa · la valla se queda sola
t=T(0.95); guarda_seco('mus-k',filtro(ruido(0.95),45,150)*(0.5+0.5*np.abs(np.sin(2*np.pi*9*t)))*np.interp(t,[0,0.95],[0.2,1])*3,0.8)
guarda_seco('mus-l',mezcla(1.25,*sec([('D3',1),('C3',1),('B2',1),('A2',1)],lambda n,d,k:bajo(n,0.32,k),0.27,0.9),*[(0.135+0.27*i,rasga(('C4','F#4'),0.12,0.24)) for i in range(4)]),0.8)
guarda_seco('mus-m',mezcla(1.3,*sec([('G4',.5),('-',.5),('E4',.5),('-',.5),('C#4' if 'C#' in NOT else 'C4',1.4)],lambda n,d,k:marim(n,0.4,k),0.24,0.8),(0,pizz('C3',0.3,0.97,1500,0.6)),(0.48,pizz('A2',0.3,0.97,1500,0.6)),(0.96,pizz('D3',0.4,0.97,1500,0.6))),0.8)
guarda_seco('mus-n',mezcla(1.6,(0.09,arpa('B4',0.8,0.7)),(0.27,arpa('B4',0.8,0.6)),(0.6,arpa('A4',0.9,0.6)),(0.84,arpa('F#4',0.9,0.6)),(0.0,cor(['D3','A3','C4'],1.55,0.28,0.3))),0.8)
# 5 · la ficha: clavecín discreto
q=0.3; guarda_seco('mus-o',mezcla(5.1,*[(q*i,pizz(n,0.28,0.97,1700,0.75)) for i,n in enumerate(['G2','D3','B2','D3','C3','G3','D3','A2']*2)],*[(q*i+q/2,rasga(c,0.12,0.24)) for i,c in enumerate([('B3','D4','G4')]*4+[('C4','E4','G4')]*2+[('C4','D4','F#4')]*2+[('B3','D4','G4')]*4+[('C4','E4','G4')]*2+[('C4','D4','F#4')]*2)],*off(0.6,Q(clv,q,0.42)),*off(3.0,Q(clv,q,0.42))),0.8)
# 6 · la sala, a oscuras · una nota sola mientras espera las llaves · lo pregunta muy bajito · YES. WE DO.: por fin, sol mayor · nana en caja de música · y otra vez el mercadillo
t=T(1.2); guarda_seco('mus-p',cor(['G2','D3','G3'],1.2,0.6,0.35)*np.interp(t,[0,0.8,1.2],[0.5,1,0.5]),0.8)
t=T(1.35); guarda_seco('tension',(np.sin(2*np.pi*987.8*t)+0.3*np.sin(2*np.pi*1975.5*t)+0.5*np.sin(2*np.pi*990.6*t))*np.minimum(1,t/0.35)*np.minimum(1,(1.35-t)/0.4)*(0.8+0.2*np.sin(2*np.pi*6*t)),0.8)
guarda_seco('q-bajito',mezcla(1.3,*Q(lambda n,d,k:cele(n,0.8,0.26,k),0.17,0.8)),0.8)
def tim(f,k=1.0): return mezcla(0.7,(0,sweep(f*1.12,f,0.6,0.4)*env(int(0.6*SR),0.002,0.17)*2.6*k),(0,filtro(ruido(0.06),120,1400)*env(int(0.06*SR),0.0006,0.014)*1.6*k))
def tutti(ns,d,k=1.0): return sum(cuerda(n,d,0.5*k,0.018) for n in ns)+sum(trompa(n,d,0.4*k) for n in ns[1:4])
y=mezcla(2.6,(0,tutti(['G2','D3','B3','D4','G4','B4','D5'],0.36)),(0,tim(98)),(0.26,tutti(['D3','A3','C4','F#4','A4','D5'],0.3)),(0.44,tutti(['G2','G3','D4','G4','B4','D5','G5'],2.1,1.15)),(0.44,tim(98,1.2)),*[(0.44+0.05*i,arpa(n,1.2,0.6)) for i,n in enumerate(['G3','B3','D4','G4','B4','D5','G5','B5','D6','G6'])],*[(0.6+0.11*i,cele(n,0.9,0.3,0.22)) for i,n in enumerate(['D6','G6','B6','G6','D6','B5'])]); t=T(2.6)[:len(y)]; guarda_seco('mus-r',y*np.interp(t,[0,0.9,1.2,1.55,2.6],[1,0.9,0.28,0.0,0.0]),0.84)
guarda_seco('mus-s',mezcla(2.6,*sec([('G4',.5),('A4',.5),('B4',1),('D5',.5),('C5',.5),('B4',.5),('A4',.5),('G4',2)],lambda n,d,k:cj(n,k,1.2),0.33,0.6)),0.8)
guarda_seco('mus-t',mezcla(1.5,*[(0.165*i,clave(n,0.4,0.6+0.03*i)) for i,n in enumerate(['D4','F#4','A4','C5','D5','F#5','A5','C5'])],*[(0.33*i,bajo(n,0.3,0.7)) for i,n in enumerate(['D3','A2','D3','D2'])]),0.8); print()

# ——— efectos ———
def loz(k=1.0,f=1850,q=0.09): return campanas([f,f*1.52,f*2.41,f*3.3],0.5,q)*0.7*k   # el timbre de la porcelana
guarda('clac',mezcla(0.34,(0,tok(520,1.0)),(0,filtro(ruido(0.03),1500,7000)*env(int(0.03*SR),0.0004,0.005)*2.2),(0.052,tok(300,1.6)),(0.052,filtro(ruido(0.05),500,5200)*env(int(0.05*SR),0.0004,0.009)*2.6),(0.056,loz(0.6))),ini=0.0004)
guarda('ding',mezcla(1.2,(0,cele('D6',1.0,0.3,0.9)),(0.05,cele('G6',1.0,0.3,0.8)),(0,tok(150,0.6)),*[(0.03+a,x*0.12) for a,x in moneditas(8,0.4)]),ini=0.001)
guarda('billetes',mezcla(0.3,(0,papel(0.13,1.0)),(0.12,papel(0.1,0.7)))); guarda('tosta',mezcla(0.42,(0,boing(330,0.36,14)*0.9),(0,tok(420,0.8))),ini=0.0006)
guarda('clang',mezcla(0.7,(0,tok(230,1.0)),(0,loz(1.5,1620,0.13)),*[(a,campanas([f,f*1.51,f*2.27],0.22,0.05)*r) for a,f,r in ((0.0,3100,1.0),(0.018,4200,0.8),(0.05,2700,0.8),(0.085,5200,0.6),(0.13,3600,0.5),(0.2,4600,0.3),(0.28,3300,0.18))],(0,filtro(ruido(0.04),2500,9000)*env(int(0.04*SR),0.0004,0.008)*2.2)),ini=0.0004)
[guarda('casca%d'%(i+1),mezcla(0.26,(0,tok(f,0.9)),(0,filtro(ruido(0.02),2200,8200)*env(int(0.02*SR),0.0003,0.0035)*1.8),(0.001,loz(0.75,g_,0.06)),(0.05,tok(f*1.3,0.3))),ini=0.0004) for i,(f,g_) in enumerate(((640,2050),(820,2480),(980,2900)))]; guarda('crac',mezcla(0.1,(0,filtro(ruido(0.012),1600,7000)*env(int(0.012*SR),0.0003,0.0025)*2),(0.03,filtro(ruido(0.012),1900,7600)*env(int(0.012*SR),0.0003,0.0025)*1.4)),ini=0.0003); guarda('chof',mezcla(0.5,(0,filtro(ruido(0.3),500,4200)*np.exp(-T(0.3)/0.07)*np.minimum(1,T(0.3)/0.006)*1.6),(0,sweep(420,150,0.12)*env(int(0.12*SR),0.001,0.03)*1.5),*[(0.04+0.03*i,sweep(f,f*1.9,0.045)*np.sin(np.pi*T(0.045)/0.045)*0.6) for i,f in enumerate((520,680,460,760,600))]),ini=0.0008); guarda('aros',mezcla(0.7,*[(a,tok(f,0.35)+0) for a,f in zip(np.sort(rng.uniform(0,0.55,16)),rng.uniform(420,900,16))]))
guarda('lame',mezcla(0.75,*[(0.02+0.242*i,mezcla(0.16,(0,filtro(ruido(0.09),700,4600)*np.sin(np.pi*T(0.09)/0.09)**1.3),(0.06,sweep(380,760,0.06)*np.sin(np.pi*T(0.06)/0.06)*0.8))) for i in range(3)])); t=T(0.75); guarda('ronrona',filtro(ruido(0.75),60,420)*(0.5+0.5*np.sin(2*np.pi*24*t))**2*np.sin(np.pi*t/0.75)**0.5*2)
guarda('luz',mezcla(0.1,(0,tok(760,0.8)),(0.022,tok(520,0.5))),ini=0.0004); t=T(1.0); guarda('grillos',np.sin(2*np.pi*4350*t)*np.maximum(0,np.sin(2*np.pi*31*t))**2*(np.sin(2*np.pi*2.1*t+0.4)>-0.1)*np.minimum(1,t/0.2)*np.minimum(1,(1.0-t)/0.25))
t=T(0.28); guarda('barrido',filtro(ruido(0.28),500,5200)*np.sin(np.pi*t/0.28)**1.6); guarda('plaf',mezcla(0.3,(0,filtro(ruido(0.12),500,5200)*env(int(0.12*SR),0.0006,0.022)*2),(0,tok(150,0.9))),ini=0.0006)
guarda('mazo',mezcla(0.6,(0,sweep(190,72,0.16)*env(int(0.16*SR),0.0006,0.045)*3.2),(0,filtro(ruido(0.05),600,5000)*env(int(0.05*SR),0.0004,0.009)*2.8),(0,campanas([620,1130,1720],0.4,0.05)*0.7),(0.02,filtro(ruido(0.5),120,900)*np.exp(-T(0.5)/0.12)*0.5)),ini=0.0004)
guarda('chafa',mezcla(0.9,(0,sweep(170,52,0.24)*env(int(0.24*SR),0.0006,0.07)*4),(0,filtro(ruido(0.06),500,5000)*env(int(0.06*SR),0.0004,0.011)*3),*[(0.01+0.02*i,campanas([f,f*1.37,f*1.93],0.2,0.03)*0.8) for i,f in enumerate((900,1400,1100,760,1650))],(0.1,boing(260,0.5,12)*0.5)),ini=0.0004)
t=T(0.86); guarda('cruje',filtro(np.sign(np.sin(2*np.pi*np.cumsum(70+26*np.sin(2*np.pi*2.07*t))/SR)),220,2200)*np.abs(np.sin(2*np.pi*1.035*t))**0.8*0.6); guarda('zas',mezcla(0.5,(0,filtro(ruido(0.04),900,8200)*env(int(0.04*SR),0.0003,0.006)*3.2),(0,sweep(900,180,0.09)*env(int(0.09*SR),0.0005,0.02)*2),(0.02,boing(180,0.4,10)*0.5),(0.03,filtro(ruido(0.3),500,4200)*np.sin(np.pi*T(0.3)/0.3)**1.6*0.4)),ini=0.0004)
guarda('etiq',mezcla(0.4,(0,filtro(ruido(0.14),900,6800)*np.sin(np.pi*T(0.14)/0.14)**1.2),(0.1,boing(420,0.3,13)*0.6))); guarda('parpa',mezcla(0.3,(0,sweep(700,1200,0.04)*np.sin(np.pi*T(0.04)/0.04)),(0.12,sweep(620,1050,0.04)*np.sin(np.pi*T(0.04)/0.04))))
guarda('palmadita',mezcla(0.3,(0,sweep(330,170,0.09)*env(int(0.09*SR),0.004,0.026)*2),(0.0,loz(0.35,1500,0.12)),(0,filtro(ruido(0.05),300,1800)*env(int(0.05*SR),0.003,0.012))),ini=0.002); guarda('foto',mezcla(0.16,(0,tok(900,0.6)),(0,filtro(ruido(0.02),2500,9000)*env(int(0.02*SR),0.0004,0.004)*1.4),(0.07,tok(700,0.6)),(0.07,filtro(ruido(0.02),2000,8000)*env(int(0.02*SR),0.0004,0.004)*1.2)),ini=0.0004); guarda('gira',filtro(ruido(0.3),500,3400)*np.sin(np.pi*T(0.3)/0.3)**1.6); guarda('envia',mezcla(0.6,(0,filtro(ruido(0.4),800,6500)*np.sin(np.pi*T(0.4)/0.4)**1.5),(0.02,sweep(500,1500,0.3)*np.sin(np.pi*T(0.3)/0.3)*0.4)))
guarda('foco',mezcla(0.9,(0,tok(130,1.8)),(0.0,campanas([330,495,742],0.7,0.1)*0.6),(0.03,(np.sin(2*np.pi*120*T(0.8))+0.4*np.sin(2*np.pi*240*T(0.8)))*np.exp(-T(0.8)/0.25)*0.22)),ini=0.0006); guarda('cojin',mezcla(0.3,(0,filtro(ruido(0.22),160,1100)*np.sin(np.pi*T(0.22)/0.22)**1.4)))
t=T(0.5); guarda('despega',filtro(ruido(0.5),1400,8200)*np.maximum(0,np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.5],[34,74]))/SR))**5*np.interp(t,[0,0.05,0.4,0.5],[0,0.7,1,0])*2)
t=T(0.6); guarda('telas',sum(np.concatenate([np.zeros(int(0.03*i*SR)),filtro(ruido(0.42),260+60*i,2400+300*i)*np.sin(np.pi*T(0.42)/0.42)**1.4,np.zeros(int(0.6*SR))])[:int(0.6*SR)] for i in range(5)))
guarda('pasos',mezcla(1.2,*[(0.36*i,mezcla(0.14,(0,tok(105,0.9)),(0.0,filtro(ruido(0.05),500,2600)*env(int(0.05*SR),0.001,0.01)*0.6))) for i in range(3)])); guarda('llavero',mezcla(1.0,*[(a,campanas([f,f*1.51,f*2.27],0.14,0.035)*r) for a,f,r in zip(np.sort(rng.uniform(0,0.85,13)),rng.uniform(3000,5600,13),rng.uniform(0.3,1.0,13))]))
def trin(f,n): return mezcla(0.09*n+0.05,*[(0.085*i,sweep(f*(1+0.05*i),f*1.35,0.06)*np.sin(np.pi*T(0.06)/0.06)) for i in range(n)])
guarda('pajaros',mezcla(1.3,(0,trin(3100,3)),(0.5,trin(3700,2)*0.7),(0.86,trin(2900,4)*0.8))); print()
