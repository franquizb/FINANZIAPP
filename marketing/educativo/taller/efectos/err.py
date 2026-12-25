# Efectos propios de en-bank-error (prefijo sfx-mov-), sintetizados: mono, 44,1 kHz, 16 bits.
import numpy as np, wave
SR=44100; OUT='/home/user/finanziapp/marketing/educativo/cache-voz/sfx-mov-%s.wav'; rng=np.random.default_rng(107)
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

# motor: sierra grave con pistonadas; f(t) en Hz de explosión
def motor(f,d,b=0.5,gan=1.0):
    t=T(d); fr=np.interp(t/d,np.linspace(0,1,len(f)),f); ph=2*np.pi*np.cumsum(fr)/SR; s=sum(np.sin(k*ph+0.6*k)/k**0.75 for k in range(1,16)); s=s*(0.7+0.3*np.sin(ph/4))+b*filtro(ruido(d),90,900)*(0.5+0.5*np.sin(ph)); return np.tanh(1.6*filtro(s,60,2600)/np.max(np.abs(s)))*gan
def voz(f,d,fa,fb,ron=0.05): t=T(d); u=t/d; f0=np.interp(u,np.linspace(0,1,len(f)),f); am=np.minimum(1,t/0.012)*np.minimum(1,(d-t)/0.05); a=garganta(f0,am,fa,ron); b=garganta(f0,am,fb,ron); return a*(1-u)+b*u
A_=[(780,180,1.0),(1250,240,0.8),(2700,450,0.3)]; I_=[(340,120,1.0),(2300,320,0.9),(3000,400,0.4)]; O_=[(480,140,1.0),(900,200,0.7)]; U_=[(320,110,1.0),(760,180,0.5)]
# ronquido con burbuja: entra al final y sigue en el fotograma 0
t=T(0.95); r=filtro(ruido(0.95),180,1400)*(0.55+0.45*np.sin(2*np.pi*27*t))*np.sin(np.pi*np.clip(t/0.62,0,1))**1.2+0.55*np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.6,0.95],[0,620,1150]))/SR)*np.clip((t-0.6)/0.35,0,1)**1.5*0.35; q=int(0.62*SR); r=np.tanh(r/np.max(np.abs(r)))*0.7
def escribe(n,y):
    with wave.open(OUT%n,'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype('<i2').tobytes())
    print(n,round(len(y)/SR,2),end=' · ')
r[-300:]*=np.linspace(1,0,300); escribe('ronca',r[:q]); escribe('burbuja',r[q:])
# ¡DING!: pompa que revienta, aviso de dos notas y monedas
guarda('ding',mezcla(1.2,(0,sweep(900,2600,0.03)*env(int(0.03*SR),0.0006,0.01)*1.6),(0.01,campanas([st(24),st(36),st(43)],0.7,0.22)*1.3),(0.11,campanas([st(31),st(43),st(50)],1.0,0.4)*1.5),(0.02,sweep(150,52,0.3)*env(int(0.3*SR),0.002,0.09)*1.6),*[(a+0.12,x*0.6) for a,x in moneditas(30,0.8)]))
# rodillos que frenan y se paran uno a uno
y=[]; k=0.0; i=0
while k<0.95: y.append((k,filtro(ruido(0.012),1400,6200)*env(int(0.012*SR),0.0006,0.003)*1.1+sweep(700,380,0.012)*env(int(0.012*SR),0.0006,0.004)*0.6)); k+=0.021+0.05*(k/0.95)**2
guarda('rodillos',mezcla(1.25,*y,*[(0.32+0.11*j,sweep(st(12+n),st(12+n)*0.98,0.09)*env(int(0.09*SR),0.001,0.03)*1.0) for j,n in enumerate([0,2,4,5,7,9])],(0.99,campanas([st(36),st(40),st(43)],0.26,0.12)*1.1)))
# grititos del móvil: «¡ih!», «oh-oh» y «¡uaaah!»
guarda('ih',mezcla(0.24,(0,voz([420,760,640],0.2,I_,I_)))); guarda('ohoh',mezcla(0.56,(0,voz([430,380],0.2,O_,O_)),(0.27,voz([330,250],0.26,O_,U_)))); guarda('uaa',mezcla(0.5,(0,voz([360,820,700,420],0.46,U_,A_,0.12))))
# persiana: sube de golpe / baja
guarda('persube',mezcla(0.34,*[(0.0125*i,filtro(ruido(0.01),900,5200)*env(int(0.01*SR),0.0006,0.003)*(0.5+0.04*i)) for i in range(14)],(0,sweep(260,980,0.18)*np.sin(np.pi*T(0.18)/0.18)*0.5),(0.18,sweep(420,170,0.06)*env(int(0.06*SR),0.001,0.018)*2.0),(0.225,filtro(ruido(0.04),500,2600)*env(int(0.04*SR),0.001,0.01)*0.9)))
guarda('perbaja',mezcla(0.36,*[(0.01*i,filtro(ruido(0.01),700,4200)*env(int(0.01*SR),0.0006,0.003)*(0.9-0.03*i)) for i in range(13)],(0.13,sweep(240,85,0.12)*env(int(0.12*SR),0.001,0.035)*2.2),(0.13,filtro(ruido(0.08),250,2200)*env(int(0.08*SR),0.001,0.02)*1.4)))
# el coche: «¿vroom?», pasada con derrape y acelerón de meta
guarda('vroom',mezcla(0.78,(0,motor([34,40,96,88,60,72,104],0.74,0.5)*np.minimum(1,T(0.74)/0.03)*np.minimum(1,(0.74-T(0.74))/0.08)))); d=1.0; t=T(d); f=1250*(1+0.05*np.sin(2*np.pi*11*t))*np.interp(t,[0,0.35,1],[1.12,1.0,0.86]); sk=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*0.5+np.sin(2*np.pi*np.cumsum(f*1.503)/SR)*0.5; guarda('derrape',mezcla(1.15,(0,motor([120,150,96,62,40,58,44],1.1,0.6)*np.minimum(1,T(1.1)/0.05)*0.9),(0.05,filtro(sk,900,4600)*np.sin(np.pi*np.clip(t/0.62,0,1))**0.8*0.8),(0.05,filtro(ruido(0.6),500,2600)*np.sin(np.pi*T(0.6)/0.6)*0.5)))
def rasga(d,k): t=T(d); return filtro(ruido(d),900*k,7200)*(0.35+0.65*(np.sin(2*np.pi*np.cumsum(np.interp(t,[0,d],[70,190]))/SR)>0))*np.sin(np.pi*t/d)**0.5
guarda('meta',mezcla(0.98,(0,motor([70,96,150,190,150,104,70],0.95,0.7)*np.minimum(1,T(0.95)/0.03)*np.minimum(1,(0.95-T(0.95))/0.2)),(0.31,rasga(0.24,1.0)*1.7),(0.33,sweep(170,55,0.2)*env(int(0.2*SR),0.001,0.06)*1.8)))
# el aviso sale (bloop) y lo barren (fssst-plas)
guarda('bloop',mezcla(0.24,(0,sweep(280,860,0.09)*env(int(0.09*SR),0.004,0.04)*1.3),(0.07,campanas([st(31),st(43)],0.16,0.05)*0.5))); t=T(0.2); guarda('barre',mezcla(0.34,(0,filtro(ruido(0.2),700,5600)*np.sin(np.pi*t/0.2)**2*1.1),(0.1,filtro(ruido(0.04),500,3400)*env(int(0.04*SR),0.001,0.01)*1.7),(0.1,sweep(300,140,0.06)*env(int(0.06*SR),0.001,0.018)*1.1)))
t=T(0.6); guarda('peonza',filtro(ruido(0.6),500,2600)*(0.4+0.6*np.maximum(0,np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.6],[13,4]))/SR))**2)*np.minimum(1,t/0.03)*(1-t/0.6)**0.6+0.35*np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.6],[980,360])*(1+0.06*np.sin(2*np.pi*9*t)))/SR)*(1-t/0.6))
# teclas de la cajera y zumbido de error
def pi(f): return (np.sin(2*np.pi*f*T(0.09))+0.4*np.sin(4*np.pi*f*T(0.09)))*env(int(0.09*SR),0.002,0.05)
for n,f in (('tec4',880),('tec7',1175)): guarda(n,mezcla(0.13,(0,pi(f)),(0,filtro(ruido(0.02),900,5000)*env(int(0.02*SR),0.0006,0.005)*0.9)))
t=T(0.42); z=np.sign(np.sin(2*np.pi*155*t))+0.6*np.sign(np.sin(2*np.pi*207*t)); guarda('error',filtro(z,120,2400)*((t<0.17)|(t>0.215))*np.minimum(1,(0.42-t)/0.03))
# el saco revienta la puerta: portazo, apretón y pop
guarda('irrumpe',mezcla(0.85,(0,sweep(190,60,0.16)*env(int(0.16*SR),0.001,0.045)*2.4),(0,filtro(ruido(0.1),250,2600)*env(int(0.1*SR),0.001,0.026)*1.7),(0.05,filtro(np.sign(np.sin(2*np.pi*np.cumsum(np.interp(T(0.12),[0,0.12],[210,420]))/SR)),300,2200)*np.sin(np.pi*T(0.12)/0.12)*0.8),(0.165,sweep(320,900,0.05)*env(int(0.05*SR),0.001,0.02)*2.0),(0.17,sweep(120,46,0.3)*env(int(0.3*SR),0.002,0.09)*2.2),*[(a+0.2,x*0.5) for a,x in moneditas(24,0.5)]))
# caen del cielo: silbido corto, golpe, muelles y bocina
def cae(k,boc): return mezcla(0.72,(0,sweep(1500*k,520*k,0.12)*np.minimum(1,T(0.12)/0.01)*0.35),(0.13,sweep(120*k,38*k,0.36)*env(int(0.36*SR),0.001,0.1)*3.0),(0.13,filtro(ruido(0.14),120,1500)*env(int(0.14*SR),0.001,0.035)*2.2),*[(0.24+0.1*j,sweep(520*k,300*k,0.06)*env(int(0.06*SR),0.002,0.02)*(0.6-0.2*j)) for j in range(2)],*[(0.3,sum(np.sign(np.sin(2*np.pi*f*T(0.2))) for f in boc)*np.minimum(1,T(0.2)/0.01)*np.minimum(1,(0.2-T(0.2))/0.03)*0.16)])
guarda('caeA',cae(1.0,(392,494))); guarda('caeB',cae(1.16,(523,659)))
# la aspiradora del banco y el saldo que se hunde, con alarma
t=T(0.78); guarda('aspira',filtro(ruido(0.78),300,3800)*np.minimum(1,t/0.12)*(0.7+0.3*np.sin(2*np.pi*31*t))+0.5*np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.5,0.78],[260,760,980]))/SR)*np.minimum(1,t/0.1)+mezcla(0.78,*[(0.12+0.6*a,x*0.5) for a,x in moneditas(22,0.95)])[:len(t)]*1.0)
guarda('hunde',mezcla(1.15,(0,sweep(880,110,0.5,0.8)*np.minimum(1,T(0.5)/0.01)*np.minimum(1,(0.5-T(0.5))/0.05)*0.9),(0.42,sweep(110,42,0.4)*env(int(0.4*SR),0.002,0.13)*2.6),*[(0.5+0.2*j,(np.sign(np.sin(2*np.pi*(740 if j%2 else 988)*T(0.15)))*np.minimum(1,(0.15-T(0.15))/0.02))*0.35) for j in range(3)]))
t=T(1.0); guarda('sirena',filtro(np.sin(2*np.pi*np.cumsum(760+240*np.sin(2*np.pi*1.7*t-1.2))/SR)+0.3*np.sin(6*np.pi*np.cumsum(760+240*np.sin(2*np.pi*1.7*t-1.2))/SR),400,2600)*np.minimum(1,t/0.15)*np.minimum(1,(1-t)/0.3))
# el mazo y las siete hojas
guarda('mazo',mezcla(0.6,(0,sweep(260,95,0.12)*env(int(0.12*SR),0.0008,0.035)*2.8),(0,filtro(ruido(0.06),500,3600)*env(int(0.06*SR),0.0006,0.012)*2.0),(0.03,campanas([310,520,1290],0.5,0.12)*0.8),(0.0,sweep(90,40,0.35)*env(int(0.35*SR),0.002,0.1)*1.5)))
for i in range(7): guarda('hoja%d'%(i+1),mezcla(0.16,(0,filtro(ruido(0.05),900,6200)*np.sin(np.pi*T(0.05)/0.05)*0.6),(0.045,filtro(ruido(0.03),500,3600)*env(int(0.03*SR),0.0006,0.007)*1.6),(0.045,sweep(st(5+2*i),st(5+2*i)*0.8,0.07)*env(int(0.07*SR),0.001,0.022)*1.5)))
# cajita de música del cochecito (melodía propia), con la caída de la moneda aparte
def caja(n,d=0.5): f=st(12+n); t=T(d); return (np.sin(2*np.pi*f*t)+0.45*np.sin(2*np.pi*f*2.76*t)*np.exp(-t/0.05)+0.25*np.sin(2*np.pi*f*2*t))*np.exp(-t/0.16)*np.minimum(1,t/0.002)
M=[(0,12),(0.21,7),(0.42,9),(0.63,4),(0.84,5),(1.05,9),(1.26,7),(1.68,12),(1.89,7),(2.1,9),(2.31,14),(2.52,12)]; guarda('feria',mezcla(3.1,*[(a,caja(n)) for a,n in M],*[(0.42*i,caja(-12+[0,5,7,0,5,7,0][i],0.4)*0.6) for i in range(7)])); guarda('ranura',mezcla(0.34,(0,moneda(3600,0.05)*0.7),(0.07,moneda(2500,0.09)*0.9),(0.07,sweep(240,140,0.05)*env(int(0.05*SR),0.001,0.015)*1.0)))
# el saco cae en la cama; manotazo; botón y «conectado»
guarda('plof',mezcla(0.6,(0,sweep(140,44,0.32)*env(int(0.32*SR),0.002,0.09)*2.6),(0,filtro(ruido(0.22),120,900)*env(int(0.22*SR),0.004,0.06)*1.4),*[(0.14+0.13*j,sweep(300,460,0.08)*env(int(0.08*SR),0.004,0.03)*(0.55-0.2*j)) for j in range(3)],*[(a+0.05,x*0.35) for a,x in moneditas(14,0.4)]))
guarda('manotazo',mezcla(0.4,(0,filtro(ruido(0.09),700,4600)*np.sin(np.pi*T(0.09)/0.09)**2*0.7),(0.09,filtro(ruido(0.05),700,5200)*env(int(0.05*SR),0.0006,0.011)*2.6),(0.09,sweep(420,150,0.07)*env(int(0.07*SR),0.0008,0.02)*1.7),(0.17,voz([520,340],0.18,A_,U_)*0.5)))
guarda('llama',mezcla(1.0,(0,sweep(360,520,0.05)*env(int(0.05*SR),0.001,0.02)*1.6),(0.07,(np.sin(2*np.pi*440*T(0.2))+np.sin(2*np.pi*480*T(0.2)))*np.minimum(1,T(0.2)/0.01)*np.minimum(1,(0.2-T(0.2))/0.02)*0.45),*[(0.3+0.075*i,campanas([st(24+n),st(36+n)],0.6,0.24)*0.8) for i,n in enumerate([0,4,7,12])]))
# pasitos del saco que se va; el coche apartado: fiuu y bocinita que se aleja
guarda('pasitos',mezcla(1.3,*[(0.24*i,sweep(190 if i%2 else 230,90,0.07)*env(int(0.07*SR),0.001,0.022)*(1-0.12*i)+filtro(ruido(0.07),300,1800)*env(int(0.07*SR),0.001,0.012)*0.6*(1-0.12*i)) for i in range(5)]))
t=T(0.34); guarda('aparta',mezcla(0.72,(0,filtro(ruido(0.34),500,4600)*np.sin(np.pi*t/0.34)**1.6),(0.08,sum(np.sign(np.sin(2*np.pi*np.cumsum(np.interp(T(0.4),[0,0.4],[f*1.08,f*0.8]))/SR)) for f in (392,494))*np.exp(-T(0.4)/0.14)*0.28)))
guarda('salto',mezcla(0.5,(0,sweep(240,620,0.22)*np.sin(np.pi*T(0.22)/0.22)*0.8),(0.34,sweep(200,90,0.09)*env(int(0.09*SR),0.001,0.026)*1.5),(0.34,filtro(ruido(0.06),300,2200)*env(int(0.06*SR),0.001,0.014)*0.9)))
print()
