# Efectos propios de en-secretary-9m (prefijo sfx-sec-), sintetizados: mono, 44,1 kHz, 16 bits.
import numpy as np, wave
SR=44100; OUT='/home/user/finanziapp/marketing/educativo/cache-voz/sfx-sec-%s.wav'; rng=np.random.default_rng(96)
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
def diente(k=1.0): d=0.012; return filtro(ruido(d),1800*k,7800)*env(int(d*SR),0.0006,0.0022)
def crema(d,n,k0,k1,c=1.0): return [(d*(i/n)**c,diente(k0+(k1-k0)*i/n)*(0.75+0.5*rng.random())) for i in range(n)]
C=261.63; st=lambda n: C*2**(n/12)
# la cremallera que aguanta: dientes que tiemblan y tela que cruje, cada vez más
def escribe(n,y):
    with wave.open(OUT%n,'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype('<i2').tobytes())
    print(n,round(len(y)/SR,2),end=' · ')
t=T(0.9); y=mezcla(0.9,*[(0.0135*i+0.004*rng.random(),diente(0.8)*(0.12+0.02*i)) for i in range(66)],(0,filtro(ruido(0.9),90,520)*(0.1+0.9*(t/0.9)**1.6)*(0.6+0.4*np.sin(2*np.pi*21*t))*0.4),(0,np.sign(np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.9],[80,165]))/SR))*0.07*(t/0.9)**1.5)); y=y-np.mean(y); y=np.tanh(1.2*y/np.max(np.abs(y)))/np.tanh(1.2)*0.89; q=int(0.55*SR); y[:int(0.05*SR)]*=np.linspace(0,1,int(0.05*SR)); y[-600:]*=np.linspace(1,0,600); escribe('aguantaA',y[:q]); escribe('aguantaB',y[q:])
# revienta: zzzip, taponazo y surtidor de monedas
guarda('revienta',mezcla(1.15,*[(a,x*2.0) for a,x in crema(0.09,26,0.7,1.3)],(0.05,sweep(560,80,0.12)*env(int(0.12*SR),0.001,0.04)*2.4),(0.05,sweep(130,44,0.42)*env(int(0.42*SR),0.002,0.13)*2.1),(0.07,filtro(ruido(0.7),500,5200)*env(int(0.7*SR),0.03,0.2)*0.75),*[(a+0.08,x*0.8) for a,x in moneditas(34,0.9)]))
# el tirón que la cierra: zzzzip que sube y clac
guarda('cierra',mezcla(0.36,*[(a,x*1.7) for a,x in crema(0.17,46,0.65,1.7,0.8)],(0,filtro(ruido(0.18),900,5200)*np.sin(np.pi*T(0.18)/0.18)*0.5),(0.175,sweep(1500,520,0.03)*env(int(0.03*SR),0.0006,0.008)*2.2),(0.178,sweep(220,90,0.1)*env(int(0.1*SR),0.001,0.03)*1.5)))
# abre despacio: dientes contados y un brillo
guarda('abre',mezcla(0.75,*[(a,x*1.3) for a,x in crema(0.52,34,0.6,1.5,0.72)],(0.1,filtro(ruido(0.5),700,3600)*np.sin(np.pi*T(0.5)/0.5)*0.16),*[(0.3+0.07*i,campanas([st(24+n),st(36+n)],0.3,0.12)*0.35) for i,n in enumerate([0,4,7,12])]))
# metro: rodar grave y tac-tac de las juntas
def metro(d):
    t=T(d); y=filtro(ruido(d),38,170)*1.0+filtro(ruido(d),300,900)*0.1*(0.7+0.3*np.sin(2*np.pi*0.9*t)); k=0.12
    y=np.pad(y,0)
    c=[(0,y)]
    while k<d-0.15: c+=[(k,sweep(210,70,0.08)*env(int(0.08*SR),0.001,0.022)*1.5),(k+0.115,sweep(190,64,0.08)*env(int(0.08*SR),0.001,0.022)*1.2)]; k+=0.72
    return mezcla(d,*c)
guarda('metro',metro(4.3),ini=0.05)
# silbido de disimulo: cuatro notas; sale cada vez que el bolso miente
def fiu(f0,f1,d,v=1.0): t=T(d); f=(f0*(f1/f0)**(t/d))*(1+0.008*np.sin(2*np.pi*6.5*t)); a=np.minimum(1,t/0.018)*np.minimum(1,(d-t)/0.03); return (np.sin(2*np.pi*np.cumsum(f)/SR)+0.1*np.sin(4*np.pi*np.cumsum(f)/SR)+0.05*filtro(ruido(d),1200,4200))*a*v
guarda('silba',mezcla(0.78,(0,fiu(st(28),st(31),0.13)),(0.16,fiu(st(31),st(28),0.13)),(0.32,fiu(st(28),st(24),0.13)),(0.48,fiu(st(26),st(31.4),0.28,0.9))))
# hipo del bolso con moneda
t=T(0.16); hi=garganta(np.interp(t/0.16,[0,0.3,1],[330,760,520]),np.minimum(1,t/0.006)*np.exp(-t/0.05),[(700,220,1.0),(1700,380,0.7)],0.12); guarda('hipo',mezcla(0.62,(0,hi*1.2),(0.03,sweep(300,900,0.06)*env(int(0.06*SR),0.002,0.02)),(0.07,moneda(3300,0.13)*0.75)))
# manos a la boca: dos palmadas sordas
guarda('mmf',mezcla(0.34,(0,filtro(ruido(0.05),260,1500)*env(int(0.05*SR),0.001,0.014)*2),(0,sweep(210,95,0.08)*env(int(0.08*SR),0.001,0.024)*1.6),(0.07,garganta(np.interp(T(0.22)/0.22,[0,0.4,1],[230,290,210]),np.sin(np.pi*T(0.22)/0.22),[(260,110,1.0),(620,160,0.25)],0.02)*0.5)))
# rebobinar: cinta que corre al revés y frena en seco
t=T(0.86); f=np.interp(t,[0,0.14,0.62,0.86],[500,1900,2300,300]); guarda('rebobina',mezcla(1.08,(0,(np.sin(2*np.pi*np.cumsum(f*(1+0.18*np.sin(2*np.pi*23*t)))/SR)*0.5+filtro(ruido(0.86),900,5600)*0.5)*np.minimum(1,t/0.05)*(0.75+0.25*np.sin(2*np.pi*31*t))),*[(0.05+0.115*i,sweep(900,300,0.03)*env(int(0.03*SR),0.001,0.01)*0.9) for i in range(7)],(0.88,sweep(700,160,0.06)*env(int(0.06*SR),0.001,0.018)*2.2),(0.88,filtro(ruido(0.05),600,3800)*env(int(0.05*SR),0.001,0.012)*1.6)))
# máquina de escribir: teclas, timbre y carro
def tecla(v=1.0): return (filtro(ruido(0.035),900,5400)*env(int(0.035*SR),0.0008,0.006)*1.6+sweep(330,150,0.035)*env(int(0.035*SR),0.0008,0.009))*v
guarda('tecleo',mezcla(1.3,*[(a,tecla(0.7+0.5*rng.random())) for a in [0,0.09,0.17,0.3,0.38,0.46,0.55,0.68,0.76,0.84]],(0.94,campanas([2350,4720],0.35,0.16)*0.6)))
# el jefe a gritos: una sílaba sin palabra
def grito(k,d): t=T(d); u=t/d; f0=np.interp(u,[0,0.2,0.55,1],[150*k,235*k,215*k,120*k])*(1+0.02*np.sin(2*np.pi*27*t)); am=np.minimum(1,t/0.014)*np.minimum(1,(d-t)/0.07); a=garganta(f0,am,[(740,170,1.0),(1180,220,0.8),(2500,420,0.35)],0.2); i=garganta(f0,am,[(330,120,1.0),(2100,300,0.9),(2850,380,0.4)],0.15); m=np.clip((u-0.3)/0.45,0,1); return a*(1-m)+i*m*0.8
guarda('grita',mezcla(0.72,(0,grito(1.0,0.3)),(0.33,grito(1.12,0.34)*1.05)))
# susurro de ella
t=T(0.6); guarda('susurro',filtro(ruido(0.6),2300,7200)*(np.sin(np.pi*np.minimum(1,t/0.2))**2*(t<0.2)+np.sin(np.pi*np.clip((t-0.24)/0.14,0,1))**2+np.sin(np.pi*np.clip((t-0.42)/0.18,0,1))**2))
# las décadas: golpe de caja china, moneda y glup; cada una más aguda por arriba y más gorda por abajo
def glup(k,g): return (sweep(420*k,130*k,0.09)*env(int(0.09*SR),0.004,0.035)*1.5,sweep(110*k/g,62/g,0.2)*env(int(0.2*SR),0.004,0.07)*0.9*g)
for i,n in enumerate([0,2,4,5,7,9]):
    g1,g2=glup(1.0-0.07*i,1+0.16*i); guarda('dec%d'%i,mezcla(0.62,(0,sweep(st(24+n)*1.4,st(24+n),0.05)*env(int(0.05*SR),0.0008,0.016)*1.9),(0,filtro(ruido(0.04),500,3000)*env(int(0.04*SR),0.001,0.01)*0.8),(0.1,campanas([st(36+n),st(43+n)],0.3,0.09)*0.55),(0.345,g1*1.35),(0.4,g2*1.5),*[(0.42+0.02*j,moneda(3000+500*j,0.06)*0.18) for j in range(i+1)]))
guarda('glup',mezcla(0.5,(0,moneda(3400,0.1)*0.4),(0.1,glup(1.0,1)[0]*1.5),(0.15,glup(1.0,1.1)[1]*1.6)))
# viento de ventisca
t=T(3.4); a=0.55+0.45*np.sin(2*np.pi*0.55*t+0.6); f=np.interp(t,[0,0.7,1.5,2.2,3.0,3.4],[420,820,520,960,560,480]); ph=2*np.pi*np.cumsum(f)/SR; n1=filtro(ruido(3.4),260,1500); lp=np.cumsum(rng.standard_normal(len(t)))*0; guarda('viento',n1*a+0.35*np.sin(ph+0.9*np.sin(2*np.pi*4.1*t))*a**2+filtro(ruido(3.4),60,240)*0.5,ini=0.2)
# botas en la nieve
def nieve(v=1.0): return filtro(ruido(0.13),700,5200)*np.sin(np.pi*T(0.13)/0.13)**0.8*(0.6+0.4*np.sin(2*np.pi*70*T(0.13)))*v
guarda('nieve',mezcla(1.55,*[(0.235*i,nieve(1 if i%2 else 0.8)) for i in range(6)]))
# tira y afloja: goma que se estira
t=T(0.8); f=np.interp(t,[0,0.2,0.36,0.56,0.8],[210,390,260,470,330]); guarda('estira',filtro(np.sign(np.sin(2*np.pi*np.cumsum(f*(1+0.03*np.sin(2*np.pi*38*t)))/SR)),350,2600)*np.sin(np.pi*t/0.8)**0.6)
# birretes: aleteo que sube y acorde que se abre
def alas(d,r,v): t=T(d); return filtro(ruido(d),420,2600)*np.maximum(0,np.sin(2*np.pi*r*t))**2*np.sin(np.pi*t/d)*v
guarda('birretes',mezcla(1.5,(0,sweep(160,52,0.3)*env(int(0.3*SR),0.002,0.09)*1.6),*[(0.045*i,alas(0.5,13+1.5*rng.random(),0.8*(1-0.045*i))) for i in range(18)]))
def pad(n,d): t=T(d); f=st(n); return sum(np.sin(2*np.pi*f*h*(1+0.0015*k)*t+k)/h**1.7 for h in (1,2,3) for k in (-1,0,1))*np.minimum(1,t/0.16)*np.minimum(1,(d-t)/0.9)
guarda('acorde',mezcla(2.7,*[(0.0,pad(n,2.65)*0.24) for n in [-12,0,4,7,12]],*[(0.06*i,campanas([st(24+n),st(36+n),st(43+n)],1.4,0.5)*0.42) for i,n in enumerate([0,4,7,12,16,19])]))
# bastón de teatro: silbato que sube y tirón que baja
guarda('baston',mezcla(0.72,(0,sweep(520,1350,0.2)*np.minimum(1,T(0.2)/0.02)*0.45),(0.21,filtro(ruido(0.05),400,2600)*env(int(0.05*SR),0.001,0.014)*1.6),(0.24,sweep(1500,300,0.34,0.8)*np.minimum(1,(0.34-T(0.34))/0.1)*0.6),(0.24,filtro(ruido(0.34),600,4200)*np.sin(np.pi*T(0.34)/0.34)*0.5)))
# cuenco de meditar con tictac
t=T(1.1); guarda('cuenco',mezcla(1.1,(0,sum(np.sin(2*np.pi*f*t)*(1+0.25*np.sin(2*np.pi*4.5*t))*np.exp(-t/q)*a for f,q,a in [(196,0.8,1),(392.7,0.6,0.55),(589,0.45,0.35),(1022,0.3,0.2)])),*[(0.08*i+0.1,filtro(ruido(0.012),2200,7000)*env(int(0.012*SR),0.0006,0.003)*0.5*(1 if i%2 else 0.7)) for i in range(12)]))
# dominó: moneda que cae sobre moneda; de fina a enorme
def cae(f,g,d=0.4): return (campanas([f,f*1.51,f*2.6,f*3.7],d,0.05+0.03*g)*0.9+np.pad(sweep(170/g**0.4,60/g**0.4,min(d,0.12*g))*env(int(min(d,0.12*g)*SR),0.001,0.03*g),(0,int(d*SR)-int(min(d,0.12*g)*SR)))*0.5*g)
guarda('dom1',cae(3300,1.0,0.35)); guarda('dom2',cae(2700,1.2,0.4)); guarda('dom3',cae(2250,1.4,0.42))
guarda('dom4',mezcla(0.95,*[(0.5*(i/7)**0.83,cae(1900*0.84**i,1.5+0.3*i,0.42)*(0.6+0.08*i)) for i in range(8)]))
guarda('mega',mezcla(1.0,(0,sweep(105,30,0.7)*env(int(0.7*SR),0.002,0.24)*3.0),(0,filtro(ruido(0.3),90,900)*env(int(0.3*SR),0.001,0.07)*2.2),(0,campanas([410,617,1105,1630,2240],0.95,0.3)*1.1),*[(a+0.03,x*0.45) for a,x in moneditas(24,0.6)]))
# tictac que se acelera mientras crece la barba
k=0.0; q=[]; i=0
while k<1.05: q.append((k,filtro(ruido(0.014),2000 if i%2 else 2700,7200)*env(int(0.014*SR),0.0006,0.0035)*1.3)); k+=max(0.035,0.2*max(0.0,1-k)**1.5+0.035); i+=1
guarda('tictac',mezcla(1.2,*q)); t=T(0.62); guarda('barba',filtro(ruido(0.62),900,4200)*np.sin(np.pi*t/0.62)**1.2*(0.55+0.45*np.sin(2*np.pi*26*t))+0.35*sweep(240,620,0.62)*np.sin(np.pi*t/0.62)**1.5)
# el bolso se hincha
t=T(0.7); f=np.interp(t,[0,0.7],[130,330]); guarda('hincha',filtro(np.sign(np.sin(2*np.pi*np.cumsum(f*(1+0.05*np.sin(2*np.pi*13*t)))/SR)),200,1500)*np.sin(np.pi*t/0.7)**0.7*0.7+filtro(ruido(0.7),400,2200)*np.sin(np.pi*t/0.7)*0.5)
print()
