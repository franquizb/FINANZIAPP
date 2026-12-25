# Efectos propios de en-minus-sign (prefijo sfx-men-), sintetizados: mono, 44,1 kHz, 16 bits.
import numpy as np, wave
SR=44100; OUT='/home/user/finanziapp/marketing/educativo/cache-voz/sfx-men-%s.wav'; rng=np.random.default_rng(9223)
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
# cifras que caen: ocho golpes seguidos · la última fila, con remate y la loza temblando
guarda('fila1',mezcla(0.42,*[(0.022*i,tok(150+9*i,0.7+0.04*i)) for i in range(8)],(0.03,loza(0.3,6)*0.5)))
guarda('fila2',mezcla(0.85,*[(0.022*i,tok(190+12*i,0.75+0.05*i)) for i in range(8)],(0.16,sweep(150,38,0.5)*env(int(0.5*SR),0.001,0.14)*3.2),(0.16,filtro(ruido(0.12),160,1800)*env(int(0.12*SR),0.001,0.03)*2.0),(0.18,loza(0.45,12)*0.8)))
guarda('fila0',mezcla(0.3,*[(0.022*i,tok(140+8*i,0.8)) for i in range(7)]))
guarda('plop',mezcla(0.32,(0,sweep(620,190,0.08)*env(int(0.08*SR),0.001,0.024)*1.6),(0.05,sweep(300,760,0.07)*env(int(0.07*SR),0.004,0.022)*1.1),(0.02,filtro(ruido(0.16),700,4200)*env(int(0.16*SR),0.003,0.04)*0.7)))
guarda('asoma',mezcla(0.34,(0,sweep(210,620,0.24)*np.sin(np.pi*T(0.24)/0.24)*0.9)))
# pasitos del palito: patitas de alambre
def paso(f): return mezcla(0.05,(0,sweep(f,f*0.55,0.026)*env(int(0.026*SR),0.0005,0.008)*1.6),(0,filtro(ruido(0.014),1500,6500)*env(int(0.014*SR),0.0004,0.003)*0.9))
guarda('patitas',mezcla(0.42,*[(0.044*i,paso(1500 if i%2 else 1250)*(0.8+0.03*i)) for i in range(8)]))
guarda('paseo',mezcla(1.4,*[(0.21*i,paso(900 if i%2 else 760)) for i in range(6)]))
# AHEM: dos sílabas con voz de palito; cada vez, más alto
def ahem(f,k=1.0): return mezcla(0.5,(0,voz([f*1.02,f*0.94,f*0.98],0.13,A_,E_,0.04)*0.9*k),(0.12,H_(0.09)*0.9*k),(0.17,voz([f*1.16,f*1.1,f*0.86],0.22,E_,M_,0.05)*1.1*k))
guarda('ahem1',ahem(430,0.8)); guarda('ahem2',ahem(400)); guarda('ahem',ahem(370))
guarda('ahem3',mezcla(0.95,(0,ahem(400)*1.0),(0.02,filtro(ruido(0.8),2600,9000)*(0.5+0.5*rng.uniform(0,1,int(0.8*SR)))*np.minimum(1,T(0.8)/0.03)*np.exp(-T(0.8)/0.5)*0.5),*[(0.0+a,np.sign(np.sin(2*np.pi*f*T(d)))*np.minimum(1,T(d)/0.006)*np.minimum(1,(d-T(d))/0.02)*0.16) for a,f,d in ((0.0,660,0.1),(0.12,660,0.08),(0.22,880,0.3))]))
# pulgar: chof con pito · despegue · muelle
guarda('chof',mezcla(0.5,(0,sweep(170,48,0.22)*env(int(0.22*SR),0.001,0.06)*3.0),(0,filtro(ruido(0.12),260,2400)*env(int(0.12*SR),0.001,0.03)*2.0),(0.03,sweep(1500,620,0.14)*env(int(0.14*SR),0.004,0.05)*0.7)))
guarda('ventosa',mezcla(0.3,(0,filtro(ruido(0.12),500,2600)*(T(0.12)/0.12)**2*0.8),(0.12,sweep(260,920,0.07)*env(int(0.07*SR),0.001,0.022)*1.7)))
def boing(f,d,k=9): t=T(d); return np.sin(2*np.pi*np.cumsum(f*(1+0.35*np.sin(2*np.pi*k*t)*np.exp(-t/0.12))+f*0.8*np.exp(-t/0.05))/SR)*np.exp(-t/(d*0.35))
guarda('boing',boing(330,0.45))
# champán, coscorrón y «ow» · focos y cámaras
guarda('corcho',mezcla(0.75,(0,sweep(780,170,0.06)*env(int(0.06*SR),0.0006,0.018)*3.0),(0,filtro(ruido(0.03),700,6000)*env(int(0.03*SR),0.0005,0.007)*1.8),(0.03,filtro(ruido(0.7),2400,9000)*np.exp(-T(0.7)/0.24)*0.45)))
guarda('coscorron',mezcla(0.5,(0,sweep(900,420,0.05)*env(int(0.05*SR),0.0006,0.014)*2.2),(0,campanas([1240,1890],0.2,0.05)*0.8),(0.07,voz([560,640,420],0.24,A_,O_,0.05)*0.9)))
def clic(): return mezcla(0.16,(0,filtro(ruido(0.012),1500,8000)*env(int(0.012*SR),0.0004,0.003)*1.6),(0.045,filtro(ruido(0.016),900,6000)*env(int(0.016*SR),0.0004,0.004)*1.3),(0.0,filtro(ruido(0.12),3500,10000)*np.exp(-T(0.12)/0.03)*0.3))
guarda('fotos',mezcla(0.95,(0,clic()),(0.09,clic()*0.6),(0.26,clic()*0),(0.33,clic()*0.5),(0.41,clic()*0.6),(0.68,clic()),(0.76,clic()*0.6)))
t=T(0.34); guarda('micros',filtro(ruido(0.34),300,2600)*np.sin(np.pi*t/0.34)**1.5*(1+0.4*np.sin(2*np.pi*11*t)))
# balancín: golpazo, tabla y pesa que sale silbando · paracaídas
guarda('golpazo',mezcla(0.95,(0,sweep(170,30,0.6)*env(int(0.6*SR),0.001,0.17)*3.6),(0,filtro(ruido(0.16),130,1700)*env(int(0.16*SR),0.001,0.04)*2.4),(0.01,boing(150,0.5,7)*1.3),(0.0,campanas([310,520,870],0.5,0.12)*0.5)))
t=T(0.7); guarda('grito-sube',mezcla(0.75,(0,voz([500,820,1180],0.6,A_,A_,0.08)*np.exp(-T(0.6)/0.3)*1.2),(0,np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.7],[700,2300]))/SR)*np.sin(np.pi*t/0.7)*0.25)))
guarda('paraca',mezcla(0.4,(0,filtro(ruido(0.06),200,2400)*env(int(0.06*SR),0.001,0.018)*2.6),(0,sweep(240,90,0.12)*env(int(0.12*SR),0.001,0.035)*2.0),(0.07,filtro(ruido(0.3),700,3600)*np.sin(np.pi*T(0.3)/0.3)*0.35)))
# periódico: gira y ¡plas!
t=T(0.38); guarda('periodico',mezcla(0.62,(0,filtro(ruido(0.38),500,4200)*(0.3+0.7*np.abs(np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.38],[9,4]))/SR)))*np.minimum(1,t/0.05)*0.8),(0.36,filtro(ruido(0.06),300,4200)*env(int(0.06*SR),0.0007,0.014)*2.6),(0.36,sweep(200,70,0.16)*env(int(0.16*SR),0.001,0.045)*2.4)))
# gala: fanfarria corta y ovación
def metalk(f,d): t=T(d); return sum(np.sin(2*np.pi*f*k*t+0.3*np.sin(2*np.pi*5.5*t))/k**0.9 for k in range(1,8))*np.minimum(1,t/0.018)*np.minimum(1,(d-t)/0.05)*0.4
def acorde(ns,d): return sum(metalk(st(n),d) for n in ns)
t=T(1.6); guarda('gala',mezcla(1.75,(0,acorde([-5,0,4],0.12)),(0.15,acorde([-5,0,4],0.12)),(0.3,acorde([0,4,7,12],0.75)),(0.0,filtro(ruido(1.6),500,3200)*np.minimum(1,t/0.2)*np.exp(-np.maximum(0,t-0.7)/0.35)*(0.75+0.25*np.sin(2*np.pi*13*t))*0.35),(0,sweep(300,80,0.1)*env(int(0.1*SR),0.001,0.03)*1.8)))
guarda('sacudida',mezcla(0.62,(0,filtro(ruido(0.3),300,2400)*(0.3+0.7*np.abs(np.sin(2*np.pi*15*T(0.3))))*np.sin(np.pi*T(0.3)/0.3)*1.2),(0.16,sweep(700,2100,0.34)*np.sin(np.pi*T(0.34)/0.34)*0.4)))
guarda('corona',mezcla(0.85,(0,campanas([620,930,1510,2380],0.6,0.16)*1.2),(0,sweep(260,110,0.08)*env(int(0.08*SR),0.001,0.025)*1.6),*[(0.12+0.075*i*(1-0.05*i),campanas([700,1080,1660],0.12,0.035)*0.6*(1-0.12*i)) for i in range(6)]))
# silencio de golpe: la cinta se para · la corona se mueve · se sacude el polvo
t=T(0.42); guarda('para',mezcla(0.45,(0,np.sin(2*np.pi*np.cumsum(420*np.maximum(0.02,(1-t/0.42)**1.6))/SR)*np.minimum(1,(0.42-t)/0.05)*0.7),(0,filtro(ruido(0.3),200,1600)*env(int(0.3*SR),0.002,0.07)*0.6)))
guarda('corona-mueve',mezcla(0.62,*[(0.05*i,campanas([820+40*i,1270,2010],0.08,0.02)*(0.4+0.08*i)) for i in range(6)],(0.46,campanas([560,880,1420,2250],0.3,0.07)*1.1),(0.46,sweep(210,100,0.07)*env(int(0.07*SR),0.001,0.02)*1.4)))
guarda('palmadas',mezcla(0.4,*[(0.075*i,filtro(ruido(0.05),700,3800)*env(int(0.05*SR),0.001,0.011)*1.5) for i in range(4)]))
guarda('sube',mezcla(0.24,(0,sweep(420,820,0.1)*np.sin(np.pi*T(0.1)/0.1)*0.7),(0.12,tok(300,0.9))))
# EL golpe: una barra de hierro que se tumba
guarda('barra',mezcla(1.2,(0,sweep(150,36,0.8)*env(int(0.8*SR),0.001,0.24)*4.2),(0,filtro(ruido(0.04),500,5000)*env(int(0.04*SR),0.0006,0.008)*2.2),(0.0,campanas([174,233,349],1.0,0.4)*1.0),(0.0,campanas([587,932,1397,2230],0.4,0.055)*1.7),(0,campanas([5200,6900],0.9,0.3)*0.22)))
# la cifra se pone roja: 23 fichas, cada una más grave, y una sirena que sube por debajo
t=T(1.35); guarda('rojo',mezcla(1.5,*[(0.052*i,mezcla(0.1,(0,sweep(st(22-1.35*i),st(22-1.35*i)*0.72,0.05)*env(int(0.05*SR),0.0008,0.016)*1.3),(0,filtro(ruido(0.02),900,5200)*env(int(0.02*SR),0.0005,0.005)*0.9))*(0.26+0.74*(i/22)**1.6)) for i in range(23)],(0,np.sin(2*np.pi*np.cumsum(np.interp(t,[0,1.35],[62,98]))/SR)*(t/1.35)**1.4*0.9)))
guarda('dun',mezcla(1.0,*[(a,acorde(n,d)*k+0) for a,n,d,k in ((0,[-17,-12,-5],0.1,1.0),(0.125,[-17,-12,-5],0.1,1.0),(0.25,[-20,-14,-8],0.34,1.25))],(0.25,sweep(90,36,0.4)*env(int(0.4*SR),0.002,0.13)*2.4)))
# rebobinado · la Tierra: calculadora, papel y campanilla
t=T(1.5); w=np.interp(t,[0,0.12,1.3,1.5],[0.3,1,1.25,0.2]); guarda('rebobina',filtro(np.sin(2*np.pi*np.cumsum((4300+1500*np.sin(2*np.pi*13*t)+1100*np.sin(2*np.pi*31*t))*w)/SR)*0.6+ruido(1.5)*0.25,3000,8400)*np.minimum(1,t/0.05)*np.minimum(1,(1.5-t)/0.08))
guarda('factura',mezcla(0.95,*[(0.045*i,tok(520,0.35)) for i in range(4)],(0.2,filtro(ruido(0.09),600,5200)*env(int(0.09*SR),0.001,0.02)*2.4),(0.2,sweep(180,62,0.2)*env(int(0.2*SR),0.001,0.055)*2.4),(0.27,campanas([1568,2093,3136],0.6,0.18)*0.9)))
# estornudo: ah… ah… ¡ACHÍS! · grillo · maleta · aviso
t=T(0.42); guarda('ah',mezcla(0.24,(0,voz([330,480],0.22,A_,A_,0.03)*0.9),(0,filtro(ruido(0.22),900,4200)*(T(0.22)/0.22)**1.5*0.5)))
guarda('achis',mezcla(0.95,(0,filtro(ruido(0.16),1400,7600)*env(int(0.16*SR),0.002,0.05)*2.2),(0,voz([620,520,260],0.2,E_,O_,0.04)*1.2),(0,sweep(170,50,0.24)*env(int(0.24*SR),0.001,0.07)*2.6),*[(0.12+0.055*i,campanas([st(29-2*i),st(36-2*i)],0.1,0.03)*0.5) for i in range(11)]))
def cri(): return mezcla(0.2,*[(0.032*i,np.sin(2*np.pi*4300*T(0.018))*np.sin(np.pi*T(0.018)/0.018)) for i in range(4)])
guarda('grillo',mezcla(0.95,(0,cri()),(0.38,cri()),(0.72,cri()*0.8)),pico=0.6)
guarda('maleta',mezcla(0.2,(0,tok(420,0.8)),(0.07,campanas([1500,2300],0.1,0.02)*0.7)))
guarda('aviso',mezcla(0.95,(0,campanas([st(31),st(43),st(50)],0.5,0.13)),(0.12,campanas([st(36),st(48),st(55)],0.75,0.24)*1.1)))
guarda('parpadeo',mezcla(0.2,(0,paso(700)*0.8),(0.11,paso(900)*0.8)))
# tabla, taco que se deshoja, pegatina
t=T(0.22); guarda('tabla',mezcla(0.4,(0,filtro(ruido(0.22),400,4200)*np.sin(np.pi*t/0.22)**2*0.9),(0.18,sweep(200,95,0.1)*env(int(0.1*SR),0.001,0.03)*1.6)))
guarda('taco',mezcla(0.95,(0,tok(230,1.0)),*[(0.4+0.13*i,filtro(ruido(0.12),1100,6200)*np.sin(np.pi*T(0.12)/0.12)*0.7) for i in range(3)])); guarda('pegatina',mezcla(0.2,(0,filtro(ruido(0.05),500,4600)*env(int(0.05*SR),0.0008,0.011)*2.2),(0,sweep(280,130,0.07)*env(int(0.07*SR),0.001,0.02)*1.6)))
# enero: corazón, la app se abre, uf, bostezo, HI y el grito
def lat(): return mezcla(0.42,(0,sweep(86,42,0.14)*env(int(0.14*SR),0.004,0.045)*2.6),(0.17,sweep(74,38,0.14)*env(int(0.14*SR),0.004,0.045)*1.9))
guarda('corazon',mezcla(1.75,(0,lat()),(0.55,lat()),(1.05,lat()*1.1),(1.45,lat()*1.2)))
guarda('abre',mezcla(0.5,(0,campanas([st(12),st(24)],0.3,0.09)*0.8),(0.09,campanas([st(16),st(28)],0.3,0.1)*0.8),(0.18,campanas([st(19),st(31)],0.3,0.12))))
t=T(0.42); guarda('uf',filtro(ruido(0.42),500,2600)*np.sin(np.pi*np.minimum(1,t/0.42)**0.6)**1.4)
guarda('bostezo',mezcla(0.36,(0,voz([380,560,330],0.32,A_,O_,0.05)*np.sin(np.pi*T(0.32)/0.32))))
guarda('barrita',mezcla(0.7,(0,sweep(190,70,0.2)*env(int(0.2*SR),0.001,0.06)*2.2),(0,campanas([466,698,1175,1864],0.6,0.16)*1.1),(0,filtro(ruido(0.03),700,5200)*env(int(0.03*SR),0.0006,0.007)*1.6)))
guarda('hi',mezcla(0.34,(0,H_(0.07)*0.7),(0.05,voz([420,560,470],0.25,A_,I_,0.05))))
guarda('grito',mezcla(0.42,(0,voz([620,980,900],0.36,A_,A_,0.09)*1.1),(0,filtro(ruido(0.36),1200,5200)*np.sin(np.pi*T(0.36)/0.36)*0.35)))
guarda('movil-cae',mezcla(0.62,(0,tok(210,1.3)),(0.1,tok(260,0.7)),(0.17,tok(300,0.4)),(0.01,loza(0.4,9)*0.7)))
print()
