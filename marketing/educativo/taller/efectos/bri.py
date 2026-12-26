# Efectos y música propios de en-bridge-for-sale (prefijo sfx-bri-), sintetizados: mono, 44,1 kHz, 16 bits.
import numpy as np, wave
SR=44100; OUT='/home/user/finanziapp/marketing/educativo/cache-voz/sfx-bri-%s.wav'; rng=np.random.default_rng(1901)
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

import wave as _w
def guarda_seco(n,y,pico): y=y-np.mean(y); y[:200]*=np.linspace(0,1,200); y=np.tanh(1.2*y/np.max(np.abs(y)))/np.tanh(1.2)*pico; w=_w.open(OUT%n,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype('<i2').tobytes()); w.close(); print(n,round(len(y)/SR,2),end=' · ')
# ——— instrumentos de los años veinte: piano de taberna, banjo y tuba ———
def piano(n,d=0.5,k=1.0):
    f=fr(n); t=T(d); y=np.zeros(len(t))
    for det in (0.9985,1.0022):
        for h,a,q in ((1,1,0.34),(2,0.62,0.22),(3,0.4,0.15),(4,0.26,0.1),(5,0.17,0.07),(7,0.1,0.05)): y+=a*np.sin(2*np.pi*f*det*h*t*(1+0.0004*h*h)+h)*np.exp(-t/q)
    return (y*0.4+0.25*filtro(ruido(d)[:len(t)],1800,7000)*np.exp(-t/0.006))*np.minimum(1,t/0.0015)*np.minimum(1,(d-t)/0.03)*k
def tuba(n,d=0.3,k=1.0): f=fr(n); t=T(d); ph=2*np.pi*f*t; return (np.sin(ph)+0.5*np.sin(2*ph)+0.3*np.sin(3*ph)+0.12*np.sin(4*ph))*np.minimum(1,t/0.018)*np.minimum(1,(d-t)/0.05)*(0.75+0.25*np.exp(-t/0.06))*k
def banjo(ns,k=1.0): return mezcla(0.2,*[(0.006*i,pizz(n,0.18,0.95,5200,k)) for i,n in enumerate(ns)])
def tapa(k=1.0): return mezcla(0.06,(0,filtro(ruido(0.045),1700,5600)*env(int(0.045*SR),0.0006,0.009)*k))
CB={'F':('A4','C5','F5'),'D7':('F#4','C5','D5'),'Gm':('G4','Bb4','D5'),'C7':('G4','Bb4','E5'),'G7':('G4','B4','F5'),'F7':('A4','C5','Eb5'),'Bb':('Bb4','D5','F5'),'Bo':('B4','D5','F5')}
B=0.374
def acomp(L,k=1.0,t0=0.0):
    y=[]
    for i,(c,bj) in enumerate(L): t=t0+i*2*B; y+=[(t,tuba(bj,0.26,0.95*k)),(t+B,banjo(CB[c],0.3*k)),(t+B,tapa(0.3*k)),(t+1.5*B,tapa(0.14*k))]
    return y
def linea(L,ins,k=1.0,t0=0.0,q=None):   # corcheas; '-' alarga
    y=[]; e=q or B/2
    for i,n in enumerate(L):
        if n!='-': y.append((t0+i*e+(0.03 if (i%2 and not q) else 0),ins(n,0.5,k*(1.0 if i%4 else 1.12))))
    return y
ACS=[('F','F2'),('D7','D2'),('Gm','G2'),('C7','C2'),('F','F2'),('D7','A2'),('G7','G2'),('C7','C2'),('F','F2'),('F7','Eb3'),('Bb','D3'),('Bo','B2'),('F','C3'),('D7','D3'),('Gm','G2'),('C7','C3')]
MEL=['A4','C5','-','D5','C5','-','A4','-', 'Bb4','D5','-','E5','D5','-','Bb4','-', 'A4','C5','-','F5','D5','-','C5','A4', 'B4','D5','-','G5','F5','-','E5','D5', 'C5','-','C5','D5','Eb5','-','C5','-', 'D5','F5','-','D5','B4','-','D5','F5', 'E5','C5','A4','C5','D5','-','F#4','A4', 'G4','A4','Bb4','C5','E5','G5','Bb5','-']
# A · los apaños de 1901-1928: ocho compases, del sello al mazo
guarda_seco('mus-a',mezcla(32*B,*acomp(ACS),*linea(MEL,piano,0.62)),0.8)
# B · de noche: un zumbido grave, la misma melodía en caja de música, muy despacio y torcida, y un latido. Calla justo antes del golpe
def dron(d,f): t=T(d); return (np.sin(2*np.pi*f*t)+0.6*np.sin(2*np.pi*f*1.006*t)+0.35*np.sin(2*np.pi*f*2.01*t)+0.5*filtro(ruido(d)[:len(t)],70,260)*2)*(t/d)**1.4*np.minimum(1,(d-t)/0.05)
def lat(k=1.0): return mezcla(0.36,(0,sweep(74,40,0.16)*env(int(0.16*SR),0.004,0.05)*3*k),(0.17,sweep(66,38,0.15)*env(int(0.15*SR),0.004,0.045)*2.2*k))
def cj(n,k=1.0): f=fr(n)*0.993; return campanas([f,f*2.004,f*3.99],1.4,0.42)*k
guarda_seco('mus-b',mezcla(4.12,(1.4,dron(2.7,55.0)*0.55),(1.55,cj('A5',0.4)),(1.98,cj('C6',0.4)),(2.41,cj('D6',0.36)),(2.84,cj('C6',0.34)),(3.3,cj('Ab5' if False else 'G#5',0.34)),(2.75,lat(0.7)),(3.2,lat(0.85)),(3.6,lat(1.0))),0.8)
# C · la tabla: el mismo acompañamiento, tranquilo
A4_=[('F','F2'),('F','C3'),('Gm','G2'),('C7','C3'),('F','F2'),('D7','D3'),('Gm','G2'),('C7','C3'),('F','F2'),('F','C3')]
guarda('mus-c',mezcla(7.75,*acomp(A4_,0.8),*linea(['A4','-','-','C5','-','-','F5','-','D5','-','-','C5','-','-','-','-','A4','-','-','C5','-','-','D5','-','Bb4','-','-','G4','-','-','-','-','A4','-','C5','-','F5','-','-','-'],piano,0.34)),0.8); print()
# ——— efectos ———
def bocina(n,d,k=1.0): f=fr(n); t=T(d); ph=2*np.pi*f*t*(1+0.002*np.sin(2*np.pi*6*t)); y=sum(np.sin(h*ph)/h**0.8 for h in range(1,12)); return filtro(y,70,1500)*np.minimum(1,t/0.02)*np.minimum(1,(d-t)/0.05)*k
guarda('bocina',mezcla(0.95,(0,bocina('Bb2',0.13)),(0.17,bocina('Bb2',0.13)),(0.34,bocina('F2',0.5,1.15)))); [guarda('bocina%d'%(i+1),mezcla(0.5,(0,bocina(n,d,1.0)),(0,campanas([520,830,1370],0.35,0.08)*1.2),(0,tok(190,1.2)))) for i,(n,d) in enumerate((('Bb2',0.15),('Bb2',0.15),('F2',0.42)))]
t=T(1.9); guarda('sirena',filtro(sum(np.sin(2*np.pi*87.3*h*t)/h for h in range(1,7)),60,520)*np.sin(np.pi*t/1.9)**0.8)
t=T(1.0); guarda('ronca',(filtro(ruido(1.0),130,900)*(0.5+0.5*np.sign(np.sin(2*np.pi*np.cumsum(np.interp(t,[0,1],[23,34]))/SR)))*1.0+0.3*np.sin(2*np.pi*np.cumsum(np.interp(t,[0,1],[62,88]))/SR))*np.sin(np.pi*t/1.0)**0.8); t=T(0.66); guarda('sopla',(filtro(ruido(0.66),600,2600)*0.6+0.35*np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.66],[880,640]))/SR))*np.minimum(1,t/0.05)*np.minimum(1,(0.66-t)/0.2)); t=T(0.38); guarda('sopla2',(filtro(ruido(0.38),600,2600)*0.6+0.35*np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.38],[1000,900]))/SR))*np.minimum(1,t/0.12)*np.minimum(1,(0.38-t)/0.01))
guarda('clac',mezcla(0.3,(0,tok(330,1.0)),(0.012,campanas([1500,2300],0.2,0.03)*0.4),(0.1,papel(0.14,0.5)))); guarda('plop',mezcla(0.16,(0,sweep(420,1300,0.05)*np.sin(np.pi*T(0.05)/0.05)*1.2),(0.045,filtro(ruido(0.03),1200,7000)*env(int(0.03*SR),0.0006,0.006)*1.3)))
def tensa(d,f0,f1): t=T(d); f=np.interp(t,[0,d],[f0,f1]); return (np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*0.25+np.sin(2*np.pi*np.cumsum(f)/SR)*0.5)*(0.6+0.4*np.sin(2*np.pi*31*t))*np.sin(np.pi*t/d)**0.6
guarda('cable',mezcla(0.46,(0,filtro(tensa(0.4,170,520),160,2400)*1.2),(0.05,filtro(tensa(0.32,260,700),200,2600)*0.6))); guarda('eriza',mezcla(0.62,*[(0.022*i,pizz(300*1.13**i,0.4,0.985,6000,0.5)) for i in range(11)]))
guarda('sello',mezcla(0.7,(0,sweep(170,40,0.36)*env(int(0.36*SR),0.0008,0.1)*3.8),(0,filtro(ruido(0.08),220,2800)*env(int(0.08*SR),0.0008,0.018)*2.4),(0.05,filtro(ruido(0.5),120,700)*np.exp(-T(0.5)/0.12)*0.6))); guarda('agua',mezcla(0.5,(0,filtro(ruido(0.44),350,2600)*np.sin(np.pi*T(0.44)/0.44)**1.2),(0.1,sweep(300,520,0.08)*np.sin(np.pi*T(0.08)/0.08)*0.4)))
guarda('plas',mezcla(0.3,(0,filtro(ruido(0.05),500,5400)*env(int(0.05*SR),0.0006,0.011)*2.6),(0,sweep(300,130,0.08)*env(int(0.08*SR),0.0008,0.022)*1.7)))
# las rebajas
t=T(0.42); guarda('gira',filtro(ruido(0.42),500,5200)*(0.5+0.5*np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.42],[26,8]))/SR))*np.minimum(1,t/0.05)*np.minimum(1,(0.42-t)/0.02)); guarda('planta',mezcla(0.3,(0,tok(210,1.1)),(0,papel(0.16,0.9)))); guarda('quita',papel(0.3,1.0))
t=T(0.7); guarda('matasuegras',(np.sign(np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.12,0.5,0.7],[300,540,520,300]))/SR))*0.35+0.3*np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.12,0.5,0.7],[600,1080,1040,600]))/SR))*np.minimum(1,t/0.03)*np.minimum(1,(0.7-t)/0.12)*(0.7+0.3*np.sin(2*np.pi*27*t)))
guarda('patitas',mezcla(0.8,*[(0.12*i,mezcla(0.05,(0,sweep(700 if i%2 else 580,330,0.03)*env(int(0.03*SR),0.0006,0.009)),(0,filtro(ruido(0.02),900,5000)*env(int(0.02*SR),0.0005,0.004)*0.6))) for i in range(6)])); guarda('barrera',mezcla(0.6,(0,campanas([1568,2093],0.55,0.18)),(0.08,tok(360,0.6)))); guarda('latigazo',mezcla(0.4,(0,filtro(ruido(0.05),900,7600)*env(int(0.05*SR),0.0006,0.008)*2.6),(0,boing(150,0.36,11)*1.2)))
guarda('sale',mezcla(0.56,(0,silba([500,1500,420],0.54)))); guarda('splash',mezcla(0.9,(0,filtro(ruido(0.7),350,5200)*np.minimum(1,T(0.7)/0.006)*np.exp(-T(0.7)/0.16)*1.6),(0,sweep(160,60,0.2)*env(int(0.2*SR),0.002,0.06)*1.6),*[(0.2+0.07*i,sweep(f,f*1.7,0.05)*np.sin(np.pi*T(0.05)/0.05)*0.35) for i,f in enumerate((420,560,380,640,500))]))
guarda('caja',mezcla(1.0,(0,tok(300,0.7)),(0.07,tok(260,0.6)),(0.14,campanas([1568,2349,3136],0.8,0.26)*1.3),(0.16,loza(0.2,5)*0.4)))
# la cárcel y el cheque
def tiza(d): t=T(d); return filtro(ruido(d),1800,7200)*(0.6+0.4*np.sin(2*np.pi*57*t))*np.sin(np.pi*t/d)**0.5+0.2*np.sin(2*np.pi*np.cumsum(np.interp(t,[0,d],[2100,1500]))/SR)*np.sin(np.pi*t/d)
guarda('tiza',tiza(0.3)); guarda('tiza-media',tiza(0.16)); guarda('uy',mezcla(0.4,(0,voz([520,640,430],0.34,U_,I_,0.03)*0.8))); guarda('resbala',mezcla(0.3,(0,sweep(700,1900,0.16)*np.sin(np.pi*T(0.16)/0.16)),(0.1,voz([700,980],0.16,A_,A_,0.05)*0.8)))
guarda('rueda',mezcla(1.15,*[(0.155*i,mezcla(0.14,(0,tok(300-18*i,0.8)),(0,papel(0.1,0.7)))) for i in range(6)],(0.93,mezcla(0.2,(0,tok(170,1.2)),(0,papel(0.18,0.9)))))); guarda('traga',mezcla(0.26,(0,sweep(330,150,0.09)*np.sin(np.pi*T(0.09)/0.09)),(0.1,sweep(190,420,0.07)*np.sin(np.pi*T(0.07)/0.07)*0.9)))
guarda('mazo',mezcla(1.1,(0,sweep(210,50,0.36)*env(int(0.36*SR),0.0006,0.1)*3.8),(0,filtro(ruido(0.06),300,3400)*env(int(0.06*SR),0.0006,0.013)*2.8),(0,campanas([590,942,1510],0.3,0.05)*0.7),(0.05,filtro(ruido(0.9),160,1200)*np.exp(-T(0.9)/0.24)*0.45)))
# la noche: viento, etiqueta que tiembla, se suelta, vuela cien años; grillos que se callan; el golpe
t=T(3.1); guarda('viento',filtro(ruido(3.1),180,900)*(0.45+0.55*np.sin(np.pi*t/3.1)**2)*(0.8+0.2*np.sin(2*np.pi*1.3*t))*np.minimum(1,t/0.3)*np.minimum(1,(3.1-t)/0.5)+0.12*np.sin(2*np.pi*np.cumsum(520+160*np.sin(2*np.pi*0.42*t))/SR)*np.sin(np.pi*t/3.1)**2)
t=T(0.6); guarda('aleteo',filtro(ruido(0.6),500,4200)*np.maximum(0,np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.6],[7,17]))/SR))**3*(t/0.6)**0.5*np.minimum(1,(0.6-t)/0.03)); guarda('suelta',mezcla(0.4,(0,tok(520,0.8)),(0.02,filtro(ruido(0.34),400,2600)*np.sin(np.pi*T(0.34)/0.34)**1.3)))
guarda('anos',mezcla(1.1,*[(a,mezcla(0.03,(0,filtro(ruido(0.012),1500,6500)*env(int(0.012*SR),0.0004,0.0028)*1.2),(0,campanas([1400,2200],0.03,0.006)*0.4))) for a in np.cumsum(np.interp(np.linspace(0,1,34),[0,0.5,1],[0.05,0.018,0.05]))]))
t=T(0.95); gr=np.zeros(len(t)); 
for f,p,o in ((4300,0.31,0.0),(4720,0.37,0.12)): gr+=np.sin(2*np.pi*f*t)*(np.sin(2*np.pi*30*t)>0)*(((t+o)%p)<0.15)
guarda('grillos',filtro(gr,3200,6200)*np.minimum(1,t/0.05)*np.minimum(1,(0.95-t)/0.02))
guarda('golpe',mezcla(1.6,(0,sweep(190,32,0.6)*env(int(0.6*SR),0.0006,0.19)*4.4),(0,filtro(ruido(0.09),220,3600)*env(int(0.09*SR),0.0006,0.02)*3.2),(0,campanas([233,349,494],1.4,0.34)*0.8),(0.03,filtro(ruido(1.5),90,800)*np.exp(-T(1.5)/0.4)*0.8))); guarda('apaga',mezcla(0.1,(0,filtro(ruido(0.016),700,5200)*env(int(0.016*SR),0.0005,0.004)*2.0),(0,sweep(240,130,0.04)*env(int(0.04*SR),0.001,0.012)*1.4)))
t=T(0.42); guarda('imprime',(filtro(ruido(0.42),700,4600)*(0.5+0.5*np.sign(np.sin(2*np.pi*19*t)))*0.8+0.22*np.sign(np.sin(2*np.pi*np.where((t*19)%2<1,330,392)*t)))*np.minimum(1,t/0.01)*np.minimum(1,(0.42-t)/0.03)); guarda('gotas',mezcla(0.5,*[(0.13*i,mezcla(0.1,(0,sweep(f,f*2,0.05)*env(int(0.05*SR),0.002,0.014)))) for i,f in enumerate((620,480,700))]))
TA_=[('A4',0.19),('C5',0.38),('D5',0.19),('C5',0.38),('A4',0.38),('Bb4',0.19),('D5',0.38)]; y=[]; a=0
for n,d in TA_: y.append((a,voz([fr(n)*0.985,fr(n),fr(n)*0.995],d*0.92,M_,M_,0.02))); a+=d
guarda('tararea',mezcla(2.15,*y)); t=T(2.1); guarda('riega',filtro(ruido(2.1),1500,6800)*(0.8+0.2*np.sin(2*np.pi*5*t))*np.minimum(1,t/0.15)*np.minimum(1,(2.1-t)/0.15)*0.6)
guarda('grita',mezcla(0.72,(0,mmf([300,350],0.15)),(0.18,mmf([300,340],0.13)),(0.34,mmf([380,430,320],0.34)*1.2)))
# la tabla y el envío
t=T(0.22); guarda('tabla',mezcla(0.4,(0,filtro(ruido(0.22),400,4200)*np.sin(np.pi*t/0.22)**2*0.9),(0.18,sweep(200,95,0.1)*env(int(0.1*SR),0.001,0.03)*1.6),(0.18,campanas([620,930],0.2,0.05)*0.4))); guarda('correo',mezcla(0.8,(0,cele('C6',0.7,0.25,0.8)),(0.11,cele('F6',0.7,0.3,0.8)))); guarda('movil',mezcla(0.7,(0,cele('A5',0.6,0.22,0.7)),(0.1,cele('C6',0.6,0.22,0.7)),(0.2,cele('F6',0.5,0.25,0.6)))); guarda('guino',mezcla(0.24,(0,marim('F5',0.2,0.8)),(0.08,marim('A5',0.16,0.8))))
def raspa(d): t=T(d); return filtro(ruido(d),1400,5200)*(0.7+0.3*np.sin(2*np.pi*43*t))*np.sin(np.pi*t/d)**0.6
q=0.197; guarda('rayitas',mezcla(2.4,*[(q*i,mezcla(1.0,(0,raspa(0.12)*0.3),(0.09,cele(n,0.9,0.34,0.6)))) for i,n in enumerate(['F4','G4','A4','Bb4','C5','D5'])],(q*6+0.1,cele('F5',1.1,0.5,0.7)),(q*6+0.1,cele('A4',1.1,0.5,0.4)),(q*6+0.1,cele('C5',1.1,0.5,0.35))))
print()
