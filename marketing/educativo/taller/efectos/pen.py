# Efectos propios de en-oily-pennies (prefijo sfx-pen-), sintetizados: mono, 44,1 kHz, 16 bits.
import numpy as np, wave
SR=44100; OUT='/home/user/finanziapp/marketing/educativo/cache-voz/sfx-pen-%s.wav'; rng=np.random.default_rng(915)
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

def cu(f,q=0.09,d=0.3): return campanas([f,f*1.47,f*2.09,f*2.9],d,q)   # centavo de cobre: más apagado que el oro
def lluvia(n,d,lo=1500,hi=4300,q=0.05,forma=lambda u:1): return [(a,cu(f,q,0.2)*rng.uniform(0.3,0.9)*forma(a/d)) for a,f in zip(np.sort(rng.uniform(0,d,n)),rng.uniform(lo,hi,n))]
# clinc clinc; avalancha; el que resbala y da en el cristal
guarda('clincs',mezcla(0.42,(0,cu(3100)*0.9),(0.13,cu(2700)),(0.2,cu(3500)*0.7)))
t=T(1.35); guarda('avalancha',mezcla(1.4,(0,filtro(ruido(1.35),220,3400)*np.minimum(1,t/0.05)*np.exp(-np.maximum(0,t-0.5)/0.24)*1.3),(0,filtro(ruido(1.35),45,190)*np.minimum(1,t/0.08)*np.exp(-np.maximum(0,t-0.45)/0.25)*3.0),(0.0,sweep(120,40,0.5)*env(int(0.5*SR),0.003,0.16)*2.4),*[(0.02+a,x*0.75) for a,x in lluvia(150,1.15,forma=lambda u:1-0.7*u)]))
guarda('titulo',mezcla(0.5,(0,sweep(170,52,0.32)*env(int(0.32*SR),0.001,0.09)*2.8),(0,filtro(ruido(0.08),200,2200)*env(int(0.08*SR),0.001,0.02)*1.6),(0.12,sweep(210,70,0.28)*env(int(0.28*SR),0.001,0.08)*2.2),(0.12,filtro(ruido(0.07),200,2400)*env(int(0.07*SR),0.001,0.018)*1.4)))
t=T(0.2); guarda('cristal',mezcla(0.5,(0,filtro(ruido(0.2),1600,6200)*(t/0.2)**2*0.5),(0.2,sweep(620,210,0.07)*env(int(0.07*SR),0.0008,0.022)*2.0),(0.2,cu(2300,0.12)*1.0),(0.2,sweep(1500,900,0.04)*env(int(0.04*SR),0.0006,0.012)*1.2)))
guarda('sale',mezcla(0.7,(0,filtro(ruido(0.3),260,2800)*env(int(0.3*SR),0.004,0.07)*1.4),(0,sweep(140,330,0.14)*env(int(0.14*SR),0.004,0.06)*1.6),*[(a+0.02,x*0.7) for a,x in lluvia(34,0.5)]))
t=T(0.34); guarda('bleep',np.sin(2*np.pi*1000*t)*np.minimum(1,t/0.004)*np.minimum(1,(0.34-t)/0.004),pico=0.7)
t=T(0.24); guarda('papel',mezcla(0.3,(0,filtro(ruido(0.24),1200,7200)*np.sin(np.pi*t/0.24)**0.7*(0.6+0.4*np.sin(2*np.pi*38*t)))))
# chirrido de rueda (el «uff» de la carretilla): dos notas desafinadas
def chir(f0,f1,d): t=T(d); f=np.interp(t,[0,d*0.5,d],[f0,f1,f0*0.92])*(1+0.03*np.sin(2*np.pi*31*t)); s=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*0.5+np.sin(2*np.pi*np.cumsum(f*2.02)/SR)*0.5; return filtro(s,700,4200)*np.sin(np.pi*t/d)**0.8
guarda('chirrido',mezcla(0.5,(0,chir(900,1240,0.2)),(0.24,chir(820,640,0.22)*0.9)))
# se sacude como un perro y salpica
t=T(0.36); guarda('sacude',mezcla(0.62,(0,filtro(ruido(0.36),160,1800)*(0.3+0.7*np.abs(np.sin(2*np.pi*12*t)))*np.sin(np.pi*t/0.36)**0.6*1.3),*[(0.1+0.045*i,mezcla(0.2,(0,sweep(520-60*i,150,0.06)*env(int(0.06*SR),0.001,0.02)*1.5),(0,filtro(ruido(0.05),300,2600)*env(int(0.05*SR),0.001,0.013)*1.6),(0.05,sweep(240,420,0.06)*env(int(0.06*SR),0.006,0.02)*0.6))) for i in range(4)]))
# la palanca y el volquete
guarda('palanca',mezcla(0.4,(0,sweep(230,90,0.1)*env(int(0.1*SR),0.0008,0.03)*2.2),(0,campanas([640,1010,1730],0.3,0.06)*0.9),(0.09,filtro(ruido(0.22),1800,6500)*np.sin(np.pi*T(0.22)/0.22)*0.5)))
t=T(1.1); guarda('vuelca',mezcla(1.25,(0,filtro(ruido(1.1),240,3200)*np.minimum(1,t/0.12)*np.exp(-np.maximum(0,t-0.6)/0.18)*0.9),(0,filtro(ruido(1.1),50,200)*np.minimum(1,t/0.12)*np.exp(-np.maximum(0,t-0.55)/0.2)*2.0),*[(a,x*0.7) for a,x in lluvia(95,1.0,forma=lambda u:1-0.5*u)]))
# el teléfono: timbre, descuelga, apunta
def timbre(d): t=T(d); return (campanas([1180,1580,2360],d,2.0))*(0.55+0.45*np.sign(np.sin(2*np.pi*24*t)))*np.minimum(1,(d-t)/0.03)
guarda('ring',mezcla(0.72,(0,timbre(0.3)),(0.38,timbre(0.3)))); guarda('descuelga',mezcla(0.3,(0,campanas([1180,1580],0.24,0.05)*0.5),(0.0,filtro(ruido(0.03),500,3800)*env(int(0.03*SR),0.0006,0.007)*1.8),(0.07,filtro(ruido(0.03),400,3000)*env(int(0.03*SR),0.0006,0.007)*1.2)))
t=T(0.5); guarda('apunta',filtro(ruido(0.5),2000,7600)*(np.sin(2*np.pi*9.5*t)**2)*np.minimum(1,t/0.02)*np.minimum(1,(0.5-t)/0.06))
# idea negra: chispazo, zumbido y acorde menor grave
t=T(0.7); guarda('idea',mezcla(0.85,(0,filtro(ruido(0.05),1500,7000)*env(int(0.05*SR),0.0006,0.013)*1.4),(0.02,sum(np.sin(2*np.pi*st(n)*t)/(1+0.3*i) for i,n in enumerate([-12,-9,-5,3]))*np.minimum(1,t/0.03)*np.exp(-t/0.3)*0.7),(0.02,np.sign(np.sin(2*np.pi*100*t))*np.exp(-t/0.2)*0.18),(0.42,sweep(900,1500,0.05)*env(int(0.05*SR),0.002,0.014)*0.7),(0.62,sweep(800,1350,0.05)*env(int(0.05*SR),0.002,0.014)*0.6)))
# gafas, libro, polilla y los nueve que salen
guarda('gafas',mezcla(0.3,(0,sweep(1800,900,0.06)*np.sin(np.pi*T(0.06)/0.06)*0.3),(0.07,campanas([2100,3170,4400],0.2,0.05)*1.2),(0.07,filtro(ruido(0.02),900,5000)*env(int(0.02*SR),0.0006,0.005)*1.4)))
guarda('libro',mezcla(0.75,(0,filtro(ruido(0.16),400,3000)*np.sin(np.pi*T(0.16)/0.16)**1.4*0.7),(0.14,sweep(130,46,0.3)*env(int(0.3*SR),0.001,0.09)*2.8),(0.14,filtro(ruido(0.12),180,1700)*env(int(0.12*SR),0.001,0.03)*2.0),(0.26,filtro(ruido(0.4),1500,6000)*np.sin(np.pi*T(0.4)/0.4)*0.16)))
t=T(0.8); guarda('polilla',filtro(ruido(0.8),300,2600)*np.maximum(0,np.sin(2*np.pi*23*t))**2*np.sin(np.pi*t/0.8)*(0.7+0.3*np.sin(2*np.pi*3*t)))
guarda('nueve',mezcla(1.2,*[(0.1*i,mezcla(0.16,(0,sweep(st(5+n)*0.7,st(5+n)*1.5,0.055)*env(int(0.055*SR),0.002,0.025)*1.4),(0,filtro(ruido(0.05),900,5200)*env(int(0.05*SR),0.001,0.014)*0.6),(0.02,campanas([st(24+n)],0.12,0.05)*0.35))) for i,n in enumerate([0,2,4,5,7,9,11,12,16])]))
guarda('suben',mezcla(0.6,(0,sweep(150,60,0.2)*env(int(0.2*SR),0.001,0.06)*2.2),(0.03,chir(700,520,0.24)*0.9),(0.0,filtro(ruido(0.1),300,2000)*env(int(0.1*SR),0.001,0.03))))
# el mazo, la cifra que aplasta, y el mar de centavos
guarda('mazo',mezcla(0.65,(0,sweep(240,80,0.14)*env(int(0.14*SR),0.0008,0.04)*3.0),(0,filtro(ruido(0.06),500,3600)*env(int(0.06*SR),0.0006,0.012)*2.2),(0.02,campanas([290,480,1210],0.5,0.13)*0.8),(0,sweep(84,36,0.4)*env(int(0.4*SR),0.002,0.12)*1.8)))
guarda('cifra',mezcla(0.6,(0,sweep(150,44,0.36)*env(int(0.36*SR),0.001,0.1)*3.0),(0,filtro(ruido(0.09),180,2000)*env(int(0.09*SR),0.001,0.022)*1.8),(0.06,chir(980,700,0.2)*0.55),(0.02,campanas([520,780,1170],0.4,0.12)*0.5)))
t=T(1.7); guarda('mar',mezcla(1.8,(0,sweep(300,900,0.06)*env(int(0.06*SR),0.001,0.02)*1.2),(0,filtro(ruido(1.7),260,3600)*np.minimum(1,t/0.1)*np.exp(-np.maximum(0,t-0.6)/0.4)*0.9),(0,filtro(ruido(1.7),45,170)*np.minimum(1,t/0.2)*np.exp(-np.maximum(0,t-0.7)/0.35)*2.0),*[(a,x*0.8) for a,x in lluvia(190,1.6,1700,5200,forma=lambda u:1-0.6*u)]))
# claxones: la flota
def cla(fs,d,v=1.0): t=T(d); return sum(np.sign(np.sin(2*np.pi*f*t))+0.5*np.sin(4*np.pi*f*t) for f in fs)*np.minimum(1,t/0.008)*np.minimum(1,(d-t)/0.03)*v
guarda('claxones',filtro(mezcla(1.15,(0.0,cla((392,494),0.16)),(0.2,cla((392,494),0.3)),(0.1,cla((330,415),0.2,0.7)),(0.36,cla((523,659),0.12,0.8)),(0.5,cla((523,659),0.26,0.8)),(0.58,cla((294,370),0.34,0.7)),(0.7,cla((440,554),0.12,0.7)),(0.84,cla((392,494),0.28,0.9)),(0.9,cla((587,740),0.2,0.6))),240,3400))
# tabla, puntero, sello con salpicón
t=T(0.22); guarda('tabla',mezcla(0.45,(0,filtro(ruido(0.22),400,4200)*np.sin(np.pi*t/0.22)**2*0.9),(0.2,sweep(200,95,0.1)*env(int(0.1*SR),0.001,0.03)*1.8))); guarda('puntero',mezcla(0.12,(0,sweep(1100,640,0.03)*env(int(0.03*SR),0.0006,0.009)*1.6),(0,filtro(ruido(0.02),1200,6000)*env(int(0.02*SR),0.0006,0.005))))
guarda('sello',mezcla(0.6,(0,sweep(190,58,0.2)*env(int(0.2*SR),0.0008,0.055)*3.0),(0,filtro(ruido(0.07),300,2800)*env(int(0.07*SR),0.0008,0.017)*2.2),(0.1,sweep(480,150,0.07)*env(int(0.07*SR),0.001,0.022)*1.0),(0.1,filtro(ruido(0.05),300,2600)*env(int(0.05*SR),0.001,0.013)*1.1)))
# oficina: hoja en la mesa y «¡oh!»; siesta; marcha atrás del camión
guarda('hoja',mezcla(0.4,(0,filtro(ruido(0.2),1200,6400)*np.sin(np.pi*T(0.2)/0.2)*0.5),(0.2,filtro(ruido(0.05),400,3400)*env(int(0.05*SR),0.0008,0.012)*2.2),(0.2,sweep(210,90,0.09)*env(int(0.09*SR),0.001,0.026)*1.6)))
guarda('oh',mezcla(0.42,*[(0.02*i,voz([f*0.92,f*1.12,f],0.34,O_,O_,0.05)*0.6) for i,f in enumerate((210,262,330))]))
t=T(0.7); guarda('siesta',filtro(ruido(0.7),200,1500)*(0.55+0.45*np.sin(2*np.pi*26*t))*np.sin(np.pi*t/0.7)**1.3*0.9+0.25*chir(520,430,0.7)*np.sin(np.pi*t/0.7))
guarda('atras',mezcla(0.95,*[(0.32*i,np.sin(2*np.pi*1250*T(0.17))*np.minimum(1,T(0.17)/0.004)*np.minimum(1,(0.17-T(0.17))/0.01)) for i in range(3)]),pico=0.6)
print()
