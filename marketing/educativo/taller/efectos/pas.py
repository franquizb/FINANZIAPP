# Efectos y música propios de en-first-class-for-life (prefijo sfx-pas-), sintetizados: mono, 44,1 kHz, 16 bits.
import numpy as np, wave
SR=44100; OUT='/home/user/finanziapp/marketing/educativo/cache-voz/sfx-pas-%s.wav'; rng=np.random.default_rng(250000)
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
def fr(n): return 440.0*2**((NOT[n[:-1]]+12*(int(n[-1])-4)-9)/12)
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
B=0.4665; CH={'F':('A3','C4','F4'),'Bb':('Bb3','D4','F4'),'Dm':('A3','D4','F4'),'Gm':('Bb3','D4','G4'),'C':('G3','C4','E4'),'C7':('Bb3','C4','E4')}
def base(acs,sha=1.0,k=1.0):   # bajo en 1 y 3, acorde en 2 y 4
    y=[]
    for i,(c,bj) in enumerate(acs):
        t=i*2*B; y+=[(t,bajo(bj,0.42,0.95*k)),(t+B,rasga(CH[c],0.3,0.3*k))]
        if sha: y+=[(t+B*0.5*j,chis((0.16 if j%2 else 0.09)*sha)) for j in range(4)]
    return y
def melo(L,ins,k=1.0,t0=0.0):   # [(nota, tiempos)]
    y=[]; t=t0; ant=None
    for n,q in L:
        if n: y.append((t,(ins(n,min(q*B*0.96,1.4),k,ant) if ins is silb else ins(n,0.5,k) if ins is pizz else ins(n,0.4,k)))); ant=n
        t+=q*B
    return y
M1=[('C5',1),('A4',.5),('C5',.5),('F5',2)]; M2=[('D5',1),('C5',1),('A4',1),('G4',1)]; M3=[('F4',.5),('A4',.5),('C5',1),('D5',2)]; M4=[('C5',1),('Bb4',1),('G4',2)]; M5=M1; M6=[('G5',1),('F5',1),('D5',1),('E5',1)]
AC=[('F','F2'),('F','C3'),('Bb','Bb2'),('F','F2'),('F','A2'),('Dm','D3'),('Gm','G2'),('C','C3'),('F','F2'),('F','C3'),('Bb','Bb2'),('C7','C3')]
# LA MELODÍA. Alegre mientras vuela; al leer la carta se queda sin acompañamiento, nota a nota
mA=mezcla(13.6,*base(AC,1.0),*melo(M1+M2,marim,0.62),*melo(M3+M4+M5+M6,silb,0.3,8*B),*melo(M3+M4+M5+M6,marim,0.3,8*B),(24.15*B,cele('C5',1.2,0.4,0.55)),(24.85*B,cele('Bb4',1.2,0.4,0.48)),(11.95,cele('A4',1.3,0.5,0.45)),(12.63,cele('F4',1.3,0.55,0.42)),(12.63,cele('D4',1.3,0.55,0.3)))
guarda('mus-a',mA,0.8)
# persecución de puntillas (re menor), el golpe del mazo, sospecha con la lupa… y la melodía vuelve a empezar justo antes de cortarse
c=B/2; R=['D4','F4','A4','D5','C5','A4','F4','A4','Bb3','D4','F4','Bb4']; y=[(0.34+c*0.5*i,pizz(n,0.26,0.968,3200,0.55)) for i,n in enumerate((R+['A4','F4','D4','F4','E4','G4'])[:14])]+[(0.34+c*2*i,bajo(n,0.3,0.7)) for i,n in enumerate(['D3','D3','Bb2','A2'])]+[(0.34+c*0.5*i,chis(0.1+0.06*(i%2))) for i in range(14)]
y+=[(2.16,bajo('D2',0.9,1.5)),(2.78,bajo('A2',0.4,0.8)),(2.78,pizz('D4',0.4,0.97,2600,0.5))]+[(3.1+B*0.5*i,pizz(n,0.3,0.965,2400,0.42)) for i,n in enumerate(['F4','G#4','A4'])]
def trem(ns,d,k): t=T(d); return sum((np.sin(2*np.pi*fr(n)*t)+0.4*np.sin(4*np.pi*fr(n)*t)) for n in ns)/len(ns)*(0.6+0.4*np.sin(2*np.pi*9.5*t))*np.minimum(1,t/0.15)*np.minimum(1,(d-t)/0.12)*k
y+=[(4.0,trem(('D4','F4','A4'),1.6,0.2))]+[(4.05+B*i,bajo(n,0.34,0.62)) for i,n in enumerate(['D3','A2','D3'])]+[(4.28+B*i,cele(n,0.8,0.25,0.24)) for i,n in enumerate(['A5','G#5','A5'])]
t0=5.62+0.1; y+=[(t0+a,s_) for a,s_ in base([('F','F2'),('F','C3'),('Bb','Bb2')],1.0)]+melo([('C5',1),('A4',.5),('C5',.5),('F5',2),('D5',1)],marim,0.55,t0)+melo([('C5',1),('A4',.5),('C5',.5),('F5',2),('D5',1)],silb,0.26,t0)
mB=mezcla(7.74,*y); k=int(0.006*SR); mB[-k:]*=np.linspace(1,0,k)
import wave as _w
def guarda_seco(n,y,pico): y=y-np.mean(y); y[:200]*=np.linspace(0,1,200); y=np.tanh(1.2*y/np.max(np.abs(y)))/np.tanh(1.2)*pico; w=_w.open(OUT%n,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype('<i2').tobytes()); w.close(); print(n,round(len(y)/SR,2),end=' · ')
guarda_seco('mus-b',mB,0.8)   # termina en seco: ahí se calla la música
# vuelve despacito, con los móviles: pregunta (you up?) y respuesta (always.) · y carrerilla hasta el fotograma 0
P=4.43; x=[(0.46,cele('C5',1.2,0.5,0.6)),(0.72,cele('A4',1.2,0.5,0.55)),(1.2,cele('F4',1.4,0.6,0.55)),(1.38,cele('C5',1.4,0.6,0.5)),(1.56,cele('F5',1.5,0.7,0.55)),(1.2,cele('A4',1.4,0.6,0.3))]+[(P-3*B+B*0.5*i,marim(n,0.4,0.36+0.05*i)) for i,n in enumerate(['C5','D5','E5','F5','G5','A5'])]+[(P-3*B+B*i,bajo(n,0.4,0.75)) for i,n in enumerate(['C3','G2','C3'])]+[(P-2.5*B+B*i,rasga(CH['C7'],0.26,0.28)) for i in range(3)]+[(P-3*B+B*0.5*i,chis(0.08+0.03*i)) for i in range(6)]
guarda('mus-c',mezcla(P,*x),0.8); print()

# ——— efectos ———
def fiu(d,f0,f1,f2,al=1.0): t=T(d); u=t/d; f=np.interp(u,[0,0.6,1],[f0,f1,f2]); X=ruido(d); n=len(t); s=np.zeros(n); W_=1024; w=np.hanning(W_)
def fiu(d,f0,f1,k=1.0,ale=0):   # paso de aire que sube o baja, con aleteo
    t=T(d); r=ruido(d); y=np.zeros(len(t)); M=12
    for i in range(M):
        u=(i+0.5)/M; f=f0*(f1/f0)**u; y+=filtro(r,f*0.62,f*1.6)*np.exp(-((t/d-u)/(0.9/M))**2)
    a=np.sin(np.pi*np.minimum(1,t/d))**0.7; return y*a*(1-0.55*ale*(0.5+0.5*np.sin(2*np.pi*22*t)))*k
guarda('fiu',mezcla(0.4,(0,fiu(0.36,500,3000,1.0,1)),(0,sweep(420,1500,0.33)*np.sin(np.pi*T(0.33)/0.33)*0.22)))
guarda('cristal',mezcla(0.5,(0,filtro(ruido(0.05),400,4200)*env(int(0.05*SR),0.0007,0.011)*2.2),(0,sweep(230,90,0.12)*env(int(0.12*SR),0.0008,0.035)*2.4),(0.0,campanas([1850,2790,4100],0.4,0.09)*0.5),(0.07,sweep(900,1400,0.12)*np.sin(np.pi*T(0.12)/0.12)*0.25)))
for i,f in enumerate((150,172,196)): guarda('sello%d'%(i+1),mezcla(0.4,(0,sweep(f,f*0.3,0.22)*env(int(0.22*SR),0.0008,0.06)*3.2),(0,filtro(ruido(0.06),260,3000)*env(int(0.06*SR),0.0008,0.014)*2.2)))
guarda('despega',mezcla(0.26,(0,sweep(300,1250,0.09)*np.sin(np.pi*T(0.09)/0.09)**0.7*1.2),(0.08,filtro(ruido(0.03),700,5200)*env(int(0.03*SR),0.0006,0.007)*1.6)))
guarda('ding',ding()); guarda('ding-bajo',ding('C5','A4',0.9,0.55)); guarda('ding-lejos',ding('C6','A5',0.5,0.3))
def flap(k=1.0): return mezcla(0.05,(0,filtro(ruido(0.03),900,6200)*env(int(0.03*SR),0.0005,0.0055)*1.6*k),(0,sweep(620,320,0.03)*env(int(0.03*SR),0.0006,0.008)*0.9*k))
for n,d in (('flaps',0.17),('flaps-largo',0.26)): m=int(d/0.0165); guarda(n,mezcla(d+0.1,*[(d*i/m+rng.uniform(-.003,.003) if i else 0.004,flap(rng.uniform(0.5,1.0))) for i in range(m)],(d,flap(1.5)),(d,tok(260,0.45))))
guarda('panel',mezcla(0.5,(0,tok(120,1.0)),(0.01,campanas([410,633,980],0.4,0.08)*0.35),(0.1,tok(150,0.35))))
guarda('plink',mezcla(0.2,(0,marim('A5',0.16,0.8)))); guarda('hum',mezcla(0.42,(0,mmf([210,300,235],0.34)*1.0)) if False else mezcla(0.4,(0,voz([230,320,250],0.32,M_,M_,0.03))))
guarda('despegue',mezcla(0.42,(0,fiu(0.4,700,3600,1.0,1)),(0,sweep(300,1300,0.36)*np.sin(np.pi*T(0.36)/0.36)*0.2)))
# escena 1
t=T(2.1); guarda('viento',(filtro(ruido(2.1),300,1500)*0.8+filtro(ruido(2.1),1500,5000)*0.22)*(0.7+0.3*np.sin(2*np.pi*0.7*t))*np.minimum(1,t/0.1)*np.minimum(1,(2.1-t)/0.12)*(1-0.35*(0.5+0.5*np.sin(2*np.pi*3.34*t-0.6))))
u=np.linspace(0,1,64)[1:]; tk=1.7*u**0.62; guarda('contador',mezcla(2.5,*[(a,flap(0.35+0.5*(i/63))) for i,a in enumerate(tk)],(1.72,campanas([1568,2349,3136],0.75,0.22)*1.2),(1.72,tok(300,0.5))))
guarda('tachan',mezcla(1.0,*[(0.032*i,cele(n,0.8,0.24,0.42)) for i,n in enumerate(('F4','A4','C5','F5','A5','C6'))],(0.2,cele('F6',0.8,0.3,0.4))))
t=T(1.2); guarda('champan',mezcla(1.25,(0,filtro(ruido(1.2),1600,8200)*np.minimum(1,t/0.05)*np.minimum(1,(1.2-t)/0.15)*0.26*(0.8+0.2*np.sin(2*np.pi*13*t))),*[(rng.uniform(0,1.15),sweep(f,f*1.5,0.03)*env(int(0.03*SR),0.002,0.008)*rng.uniform(0.3,0.8)) for f in rng.uniform(520,1500,46)]))
# escena 2
t=T(2.4); mot=np.zeros(len(t)); f=60+18*np.abs(np.sin(np.pi*(t%0.78)/0.78)); ph=2*np.pi*np.cumsum(f)/SR; guarda('motor',((np.sign(np.sin(ph))*0.3+np.sin(ph)*0.6)+filtro(ruido(2.4),120,900)*0.6)*np.minimum(1,t/0.06)*np.minimum(1,(2.4-t)/0.1)); guarda('monedas',mezcla(2.5,*moneditas(95,2.2))); guarda('oinc',mezcla(0.36,(0,voz([330,250],0.13,E_,I_,0.5)*0.9),(0.16,voz([360,270],0.16,I_,E_,0.5))))
guarda('menos',mezcla(0.6,(0,sweep(165,42,0.32)*env(int(0.32*SR),0.0008,0.09)*3.4),(0,filtro(ruido(0.07),240,2600)*env(int(0.07*SR),0.0008,0.017)*1.8),(0.02,campanas([2300,3480,5200],0.4,0.1)*0.4)))
guarda('brincos',mezcla(0.8,*[(0.185*i,mezcla(0.1,(0,tok(300+40*(i%2),0.55)),(0,sweep(500,900,0.05)*np.sin(np.pi*T(0.05)/0.05)*0.35))) for i in range(4)]))
guarda('papel',papel(0.22,1.0)); guarda('sobre',mezcla(0.5,(0,papel(0.16,1.0)),(0.17,papel(0.26,0.7))))
def pluma(d,f): t=T(d); return mezcla(d+0.25,(0,filtro(ruido(d),700,3600)*(0.5+0.5*np.sin(2*np.pi*5.5*t))*np.sin(np.pi*t/d)**0.8*0.8),(d-0.03,filtro(ruido(0.12),300,1800)*env(int(0.12*SR),0.003,0.03)*1.1),(d-0.03,sweep(f,f*0.55,0.12)*env(int(0.12*SR),0.002,0.04)*0.9))
guarda('ala1',pluma(0.56,170)); guarda('ala2',pluma(0.56,140))
# escena 3
t=T(0.4); guarda('rollo',mezcla(0.46,(0,filtro(ruido(0.4),500,4200)*(0.55+0.45*np.sin(2*np.pi*24*t))*np.sin(np.pi*t/0.4)**0.6),(0.38,tok(240,0.5)))); guarda('salta',mezcla(0.2,(0,sweep(480,1300,0.07)*np.sin(np.pi*T(0.07)/0.07)**0.6)))
guarda('patitas',mezcla(1.7,*[(0.093*i,mezcla(0.05,(0,sweep(900 if i%2 else 760,420,0.03)*env(int(0.03*SR),0.0006,0.008)),(0,filtro(ruido(0.02),1200,6000)*env(int(0.02*SR),0.0005,0.004)*0.6))) for i in range(17)]))
guarda('mazo',mezcla(1.1,(0,sweep(210,52,0.34)*env(int(0.34*SR),0.0006,0.09)*3.6),(0,filtro(ruido(0.06),300,3400)*env(int(0.06*SR),0.0006,0.013)*2.8),(0,campanas([590,942,1510],0.3,0.05)*0.7),(0.16,sweep(190,60,0.2)*env(int(0.2*SR),0.001,0.05)*0.8),(0.05,filtro(ruido(0.9),160,1200)*np.exp(-T(0.9)/0.22)*0.35)))
guarda('brinco',mezcla(0.36,(0,sweep(330,880,0.2)*np.sin(np.pi*T(0.2)/0.2)**0.6*0.8),(0.2,sweep(880,520,0.12)*np.sin(np.pi*T(0.12)/0.12)*0.5)))
t=T(0.34); guarda('balanza',mezcla(0.9,(0,campanas([740,1123,1890,2730],0.8,0.2)*0.9),(0,tok(210,0.7)),(0.04,np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.34],[620,390])*(1+0.03*np.sin(2*np.pi*31*t)))/SR)*np.sin(np.pi*t/0.34)*0.3)))
guarda('lupa',mezcla(0.8,(0,fiu(0.18,500,1800,0.8)),(0.17,campanas([2093,3140,4186],0.6,0.16)*0.8),(0.17,tok(230,0.5)))); guarda('lupa2',mezcla(0.62,(0,fiu(0.2,1500,700,0.7)),(0.19,cele('F5',0.4,0.2,0.6)),(0.19,cele('A5',0.4,0.2,0.5))))
# las doce: tictac, el auricular, el tono, la gorra, se sienta, y un avión muy lejos
def tic(f): return mezcla(0.08,(0,filtro(ruido(0.012),1500,6500)*env(int(0.012*SR),0.0004,0.0028)*1.3),(0,campanas([f,f*1.62],0.07,0.012)*0.6))
sala=lambda d:filtro(ruido(d),180,900)*0.03; guarda('tictac',mezcla(10.4,*[(0.28+i*1.0,tic(1250 if i%2 else 1650)) for i in range(11)],(0,sala(10.4))))
guarda('auricular',mezcla(0.4,(0,tok(330,0.5)),(0.02,campanas([2100,3300],0.2,0.03)*0.2),(0.12,tok(420,0.25)))); t=T(0.62); guarda('tono',(np.sin(2*np.pi*350*t)+np.sin(2*np.pi*440*t))*np.minimum(1,t/0.02)*np.minimum(1,(0.62-t)/0.012)*0.5); guarda('gorra',mezcla(0.5,(0,filtro(ruido(0.42),250,1900)*np.sin(np.pi*T(0.42)/0.42)**1.5))); guarda('sienta',mezcla(0.34,(0,sweep(170,105,0.12)*env(int(0.12*SR),0.004,0.04)*1.3),(0.0,filtro(ruido(0.2),250,1500)*env(int(0.2*SR),0.02,0.06)*0.6)))
t=T(2.9); guarda('avion-lejos',(filtro(ruido(2.9),130,620)*0.8+0.16*np.sin(2*np.pi*np.cumsum(np.interp(t,[0,2.9],[128,108]))/SR)+0.1*np.sin(2*np.pi*np.cumsum(np.interp(t,[0,2.9],[191,162]))/SR))*np.sin(np.pi*t/2.9)**1.6)
# el envío: vibran los dos a la vez, dos mensajes, se cuela por debajo de la puerta, brinca, carrerilla y otra vez la cartera
t=T(0.3); guarda('vibra',(np.sign(np.sin(2*np.pi*150*t))*0.3+np.sin(2*np.pi*150*t)*0.8+filtro(ruido(0.3),200,1500)*0.3)*np.minimum(1,t/0.01)*np.minimum(1,(0.3-t)/0.04)); guarda('msg1',mezcla(0.3,(0,sweep(620,900,0.05)*np.sin(np.pi*T(0.05)/0.05)),(0.05,marim('E5',0.2,0.7)))); guarda('msg2',mezcla(0.3,(0,sweep(700,1050,0.05)*np.sin(np.pi*T(0.05)/0.05)),(0.05,marim('A5',0.2,0.7))))
guarda('desliza',mezcla(0.32,(0,filtro(ruido(0.26),900,5200)*np.sin(np.pi*T(0.26)/0.26)**0.8),(0.0,sweep(260,420,0.24)*np.sin(np.pi*T(0.24)/0.24)*0.2))); guarda('levanta',mezcla(0.5,(0,boing(240,0.42,10)*1.0),(0.0,sweep(300,900,0.12)*np.sin(np.pi*T(0.12)/0.12)*0.4)))
guarda('viene',mezcla(0.62,(0,fiu(0.58,420,2600,1.0,1)*(T(0.58)[:len(T(0.58))]/0.58)**0.5),(0.0,sweep(260,900,0.54)*np.sin(np.pi*T(0.54)/0.54)*0.16))); guarda('cartera',mezcla(0.3,(0,filtro(ruido(0.09),350,2400)*env(int(0.09*SR),0.002,0.024)*1.5),(0.0,sweep(240,150,0.07)*env(int(0.07*SR),0.001,0.02)*1.2)))
print()
