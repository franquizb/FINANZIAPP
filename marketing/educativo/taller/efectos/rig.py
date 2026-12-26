# Efectos propios de en-rigged-contest (prefijo sfx-rig-), sintetizados: mono, 44,1 kHz, 16 bits.
import numpy as np, wave
SR=44100; OUT='/home/user/finanziapp/marketing/educativo/cache-voz/sfx-rig-%s.wav'; rng=np.random.default_rng(1995)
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

def ras(d=0.2,k=1.0,lo=900,hi=7600):   # papel que se rasga: grano que acelera
    t=T(d); g=(rng.uniform(0,1,int(d*SR))>0.985-0.03*(t/d))*rng.uniform(0.4,1,int(d*SR)); return (filtro(ruido(d),lo,hi)*(0.35+0.65*np.abs(np.sin(2*np.pi*(60+90*t/d)*t)))*np.sin(np.pi*np.minimum(1,t/d))**0.35*0.9+filtro(g,1500,9000)*2.2)*k
def ay(f=520,d=0.2): return voz([f*0.9,f*1.12,f*0.72],d,A_,U_,0.04)
def papel(d=0.18,k=1.0): t=T(d); return filtro(ruido(d),1300,7400)*np.sin(np.pi*t/d)**1.2*(0.6+0.4*np.sin(2*np.pi*31*t))*k
def plic(f): return mezcla(0.14,(0,sweep(f*1.3,f,0.03)*env(int(0.03*SR),0.0006,0.009)*1.6),(0,campanas([f*1.9,f*2.8],0.12,0.028)*0.6),(0,filtro(ruido(0.02),900,5200)*env(int(0.02*SR),0.0005,0.004)*0.7))
guarda('abre',ras(0.2,0.9)); guarda('rasga',ras(0.34,1.0,700,6800))
# la pegatina: ¡pin!, gira, y ¡plas! en la frente
guarda('pin',mezcla(0.62,(0,sweep(500,1500,0.05)*env(int(0.05*SR),0.001,0.02)*1.4),(0.02,campanas([st(24),st(31),st(36)],0.5,0.15)*0.9),*[(0.03+0.045*i,papel(0.05,0.35*(1-0.1*i))) for i in range(7)]))
guarda('plas',mezcla(0.5,(0,filtro(ruido(0.06),350,4200)*env(int(0.06*SR),0.0007,0.014)*2.4),(0,sweep(260,90,0.12)*env(int(0.12*SR),0.001,0.035)*2.4),(0.05,sweep(900,520,0.12)*np.sin(np.pi*T(0.12)/0.12)*0.5)))
guarda('plic1',plic(980)); guarda('plic2',plic(780)); guarda('plic3',plic(640)); guarda('plic4',plic(520)); guarda('plic5',plic(430))
guarda('millon',mezcla(1.1,(0,sweep(160,42,0.45)*env(int(0.45*SR),0.001,0.13)*3.2),(0,filtro(ruido(0.1),180,2000)*env(int(0.1*SR),0.001,0.026)*1.8),*[(0.05+0.055*i,campanas([st(n),st(n+12)],0.42,0.11)*0.6) for i,n in enumerate((12,16,19,24,28))]))
guarda('hum',mezcla(0.34,(0,voz([300,330],0.12,U_,U_,0.02)*0.8),(0.14,voz([380,470],0.16,U_,U_,0.02))))
# recuadro vacío · sobre que se sacude y no suena nada
guarda('recuadro',mezcla(0.3,(0,sweep(620,900,0.05)*np.sin(np.pi*T(0.05)/0.05)*0.9),(0.1,sweep(620,900,0.05)*np.sin(np.pi*T(0.05)/0.05)*0.9)))
guarda('sacude',mezcla(0.6,*[(0.07*i,papel(0.08,0.9 if i%2 else 0.7)) for i in range(7)]))
# 1995: ¡ras! ¡ay! · y la cola entera: ras, ras, ras…
guarda('ras-ay',mezcla(0.5,(0,ras(0.15,1.1)),(0.15,ay(560,0.24)*0.9))); guarda('ras-ay2',mezcla(0.5,(0,ras(0.15,1.1)),(0.16,ay(430,0.26)*0.8)))
guarda('cola',mezcla(0.72,*[(0.5*(i/11)**0.7,ras(0.09,0.5+0.05*i)) for i in range(12)]))
t=T(1.5); guarda('gentio',filtro(ruido(1.5),260,1500)*(0.6+0.4*np.sin(2*np.pi*3.1*t)*np.sin(2*np.pi*5.3*t))*np.minimum(1,t/0.1)*np.minimum(1,(1.5-t)/0.2))
guarda('gota',mezcla(0.24,(0,sweep(420,1300,0.07)*env(int(0.07*SR),0.003,0.022)*1.4),(0.08,sweep(520,900,0.04)*env(int(0.04*SR),0.003,0.012)*0.5)))
# el reglamento: ¡PUM!, la hoja, el dedo · la mano con traje la baja, magdalena
guarda('tocho',mezcla(0.8,(0,sweep(150,34,0.5)*env(int(0.5*SR),0.001,0.15)*3.6),(0,filtro(ruido(0.1),160,2200)*env(int(0.1*SR),0.0008,0.024)*2.4),(0.01,filtro(ruido(0.35),1200,6000)*np.exp(-T(0.35)/0.08)*0.4)))
guarda('hoja',mezcla(0.36,(0,filtro(ruido(0.12),900,6400)*np.sin(np.pi*T(0.12)/0.12)*1.0),(0.12,sweep(420,260,0.05)*env(int(0.05*SR),0.001,0.016)*1.4),(0.12,filtro(ruido(0.03),600,4000)*env(int(0.03*SR),0.0006,0.007)*1.2)))
guarda('dedo',mezcla(0.7,*[(0.21*i,sweep(300,220,0.04)*env(int(0.04*SR),0.001,0.013)*1.5) for i in range(4)]))
guarda('baja',mezcla(0.34,(0,sweep(700,360,0.22)*np.sin(np.pi*T(0.22)/0.22)*0.7),(0.22,tok(260,0.7)))); guarda('magdalena',mezcla(0.6,(0,sweep(300,130,0.09)*env(int(0.09*SR),0.002,0.028)*1.9),(0,filtro(ruido(0.06),300,1800)*env(int(0.06*SR),0.002,0.018)*0.9),(0.14,campanas([st(28),st(35)],0.42,0.12)*0.8)))
guarda('caja',mezcla(0.7,(0,filtro(ruido(0.05),700,5000)*env(int(0.05*SR),0.0008,0.012)*1.6),(0.05,campanas([1568,2349,3136],0.6,0.16)*1.1),(0.09,campanas([1760,2637],0.5,0.13)*0.7)))
guarda('anios',mezcla(2.2,*[(0.1*i,mezcla(0.09,(0,papel(0.06,0.7)),(0.0,sweep(st(7+i*0.75),st(7+i*0.75)*0.85,0.03)*env(int(0.03*SR),0.001,0.011)*1.1))) for i in range(20)],(2.0,campanas([st(24),st(28),st(31)],0.2,0.1)*0.5)))
# foco · gafas · señala · manos arriba · chaqueta que se abre: premios · credencial
t=T(0.6); guarda('foco',mezcla(0.7,(0,filtro(ruido(0.02),700,5600)*env(int(0.02*SR),0.0005,0.004)*2.2),(0,sweep(210,120,0.04)*env(int(0.04*SR),0.001,0.012)*1.6),(0.03,np.sin(2*np.pi*120*t)*np.exp(-t/0.25)*0.25)))
guarda('gafas',mezcla(0.34,(0,sweep(1700,2600,0.12)*np.sin(np.pi*T(0.12)/0.12)*0.25),(0.1,campanas([2637,3520],0.22,0.05)*0.6)))
guarda('senala',mezcla(0.4,(0,sweep(300,860,0.1)*np.sin(np.pi*T(0.1)/0.1)*0.9),(0.1,boing(420,0.28,14)*0.6)) if 'boing' in globals() else sweep(300,860,0.12)*np.sin(np.pi*T(0.12)/0.12))
guarda('manos',mezcla(0.3,(0,filtro(ruido(0.16),400,3200)*np.sin(np.pi*T(0.16)/0.16)**1.4*1.0)))
guarda('chaqueta',mezcla(1.5,(0,filtro(ruido(0.2),180,1500)*np.sin(np.pi*T(0.2)/0.2)**1.2*1.8),(0.16,sweep(120,52,0.16)*env(int(0.16*SR),0.002,0.05)*2.0),*[(0.2+a,campanas([f,f*1.5],0.4,0.1)*0.32) for a,f in zip(np.sort(rng.uniform(0,0.8,16)),rng.uniform(1900,4400,16))]))
guarda('cred',mezcla(0.9,(0,campanas([1244,1865,2489],0.4,0.09)*0.8),(0.02,sweep(110,46,0.5)*env(int(0.5*SR),0.002,0.16)*2.4)))
# EL SOBRE: tres tironcitos de papel, se vence, cae y toca el suelo
guarda('tiron',mezcla(0.24,(0,filtro(ruido(0.18),1500,6200)*np.sin(np.pi*T(0.18)/0.18)**1.6*(0.5+0.5*np.sin(2*np.pi*44*T(0.18)))))); guarda('vence',filtro(ruido(0.32),1300,5600)*(T(0.32)/0.32)**1.3*np.minimum(1,(0.32-T(0.32))/0.04))
t=T(0.95); guarda('cae',filtro(ruido(0.95),500,2600)*(0.2+0.8*np.sin(2*np.pi*1.58*t)**2)*np.sin(np.pi*t/0.95)**0.7); guarda('suelo',mezcla(0.5,(0,filtro(ruido(0.05),400,3600)*env(int(0.05*SR),0.0008,0.011)*2.2),(0,sweep(170,74,0.14)*env(int(0.14*SR),0.001,0.04)*2.0),(0.03,filtro(ruido(0.3),1600,5600)*np.exp(-T(0.3)/0.07)*0.3)))
# calva: caen todas · sello · esposas
guarda('calva',mezcla(0.95,*[(0.42+0.5*((i*7%30)/30)**0.8-0.42+0.36,plic(1250-26*(i*7%30))*rng.uniform(0.4,0.9)) for i in range(29) if i%2==0]))
guarda('sello',mezcla(0.75,(0,sweep(180,42,0.34)*env(int(0.34*SR),0.0008,0.1)*3.6),(0,filtro(ruido(0.08),220,2600)*env(int(0.08*SR),0.0008,0.019)*2.4),(0.0,campanas([146,220],0.6,0.2)*0.6)))
guarda('esposas',mezcla(0.3,*[(a,campanas([f,f*1.7],0.14,0.03)*0.8) for a,f in ((0,2100),(0.06,1700),(0.1,2500))]))
t=T(0.22); guarda('tabla',mezcla(0.4,(0,filtro(ruido(0.22),400,4200)*np.sin(np.pi*t/0.22)**2*0.9),(0.18,sweep(200,95,0.1)*env(int(0.1*SR),0.001,0.03)*1.6))); guarda('lupa',campanas([st(33),st(40)],0.4,0.1))
# el salón: reloj de pared, medalla, «mm-hm», trombón de nada · la ranura
def tic(f): return mezcla(0.06,(0,sweep(f,f*0.7,0.02)*env(int(0.02*SR),0.0005,0.006)*1.5),(0,filtro(ruido(0.012),1800,7000)*env(int(0.012*SR),0.0004,0.003)*0.8))
guarda('reloj',mezcla(2.8,*[(0.5*i,tic(1500 if i%2 else 1150)) for i in range(6)])); guarda('medalla',mezcla(0.95,(0,campanas([1046,1568,2093],0.6,0.18)*1.0),(0.02,acorde([0,4,7],0.1)*0.5),(0.14,acorde([4,7,12],0.36)*0.55)) if 'acorde' in globals() else campanas([1046,1568,2093],0.8,0.22))
guarda('mmhm',mezcla(0.5,(0,voz([128,132,124],0.17,M_,M_,0.02)),(0.21,voz([150,166,140],0.24,M_,M_,0.02)*1.1))); guarda('ras',ras(0.18,1.1)); guarda('guau',mezcla(0.6,(0,voz([330,325],0.16,O_,A_,0.03)*0.8),(0.2,voz([262,240,205],0.36,O_,U_,0.03))))
guarda('ranura',mezcla(0.42,(0,campanas([410,690,1180],0.25,0.05)*1.1),(0,tok(240,1.0)),(0.09,filtro(ruido(0.2),1400,6000)*np.sin(np.pi*T(0.2)/0.2)*0.6)))
print()
