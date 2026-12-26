# Efectos propios de en-grandpas-footstool (prefijo sfx-pie-), sintetizados: mono, 44,1 kHz, 16 bits.
import numpy as np, wave
SR=44100; OUT='/home/user/finanziapp/marketing/educativo/cache-voz/sfx-pie-%s.wav'; rng=np.random.default_rng(43170)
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
# gancho: los pies bajan · ¡POF! con billetes · aspira · cremallera · silba disimulando
guarda('baja',silba([1500,1180,860],0.32)); t=T(0.9)
guarda('pof',mezcla(1.25,(0,sweep(190,40,0.4)*env(int(0.4*SR),0.001,0.12)*3.4),(0,filtro(ruido(0.09),300,3600)*env(int(0.09*SR),0.0008,0.02)*2.4),(0.01,sweep(520,1500,0.06)*env(int(0.06*SR),0.001,0.02)*1.4),(0.05,filtro(ruido(0.9),900,6200)*(0.45+0.55*np.abs(np.sin(2*np.pi*17*t)*np.sin(2*np.pi*11.3*t)))*np.minimum(1,t/0.03)*np.exp(-t/0.4)*0.9)))
guarda('titulo',mezcla(0.42,(0,sweep(160,46,0.3)*env(int(0.3*SR),0.001,0.09)*3.0),(0,filtro(ruido(0.07),200,2200)*env(int(0.07*SR),0.001,0.018)*1.5))); guarda('plap',mezcla(0.16,(0,filtro(ruido(0.04),500,4400)*env(int(0.04*SR),0.0007,0.009)*2.0),(0,sweep(420,220,0.05)*env(int(0.05*SR),0.001,0.014)*1.2)))
t=T(0.52); guarda('aspira',mezcla(0.56,(0,filtro(ruido(0.52),500,3800)*(t/0.52)**0.8*np.minimum(1,(0.52-t)/0.03)*0.9),(0,np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.52],[320,1900]))/SR)*(t/0.52)*np.minimum(1,(0.52-t)/0.03)*0.4))); guarda('cierra',mezcla(0.24,(0,zipp(0.14,70,190)),(0.14,tok(420,0.6)))); guarda('silbido',mezcla(0.4,(0,silba([1175,1190],0.12)),(0.14,silba([1568,1390],0.22))))
# rodillo y bomba · billete que se escapa, y lo sorbe · la cremallera se abre
t=T(0.5); guarda('rodillo',mezcla(0.52,(0,filtro(ruido(0.5),90,520)*(0.5+0.5*np.sin(2*np.pi*13*t))*np.sin(np.pi*t/0.5)**0.5*2.0),*[(0.06+0.12*i,sweep(720+60*i,980+60*i,0.06)*np.sin(np.pi*T(0.06)/0.06)*0.5) for i in range(4)]))
guarda('bomba',mezcla(0.95,(0,silba([1700,700],0.2)*0.6),(0.2,sweep(170,44,0.3)*env(int(0.3*SR),0.001,0.09)*3.0),(0.21,boing(210,0.6,8)*1.6),(0.24,silba([500,1500],0.42)*0.35))); guarda('pip',sweep(700,1500,0.05)*np.sin(np.pi*T(0.05)/0.05))
t=T(0.16); guarda('sorbe',mezcla(0.24,(0,filtro(ruido(0.16),700,3600)*(0.5+0.5*np.sin(2*np.pi*46*t))*(t/0.16)**0.6),(0,np.sin(2*np.pi*np.cumsum(np.interp(t,[0,0.16],[380,1250]))/SR)*(t/0.16)*0.5),(0.16,sweep(900,420,0.04)*env(int(0.04*SR),0.0008,0.012)*1.4)))
guarda('abre',zipp(0.28,60,150)); guarda('brillo',mezcla(0.95,*[(0.05*i,campanas([st(n),st(n)*2.01],0.55,0.16)*0.5) for i,n in enumerate((19,24,28,31,36))]))
# sello · niega con la boca cerrada · gotas · lluvia · ¡ACHÍS! del tejado, con tejas
guarda('sello',mezcla(0.6,(0,sweep(180,46,0.28)*env(int(0.28*SR),0.0008,0.08)*3.4),(0,filtro(ruido(0.07),240,2800)*env(int(0.07*SR),0.0008,0.017)*2.2))); guarda('no',mezcla(0.46,(0,mmf([190,170],0.15)),(0.2,mmf([160,135],0.2))))
def gota(f): return mezcla(0.16,(0,sweep(f,f*2.1,0.05)*env(int(0.05*SR),0.002,0.016)*1.4),(0.03,sweep(f*1.3,f*2.4,0.03)*env(int(0.03*SR),0.002,0.01)*0.6))
guarda('gota1',gota(520)); guarda('gota2',gota(430)); t=T(3.4); guarda('lluvia',filtro(ruido(3.4),700,6500)*(0.75+0.25*np.sin(2*np.pi*0.9*t))*np.minimum(1,t/0.12)*np.minimum(1,(3.4-t)/0.15)*0.6+filtro((rng.uniform(0,1,len(t))>0.9985)*rng.uniform(0.3,1,len(t)),1200,5200)*3.0)
t=T(0.38); guarda('ah',mezcla(0.4,(0,voz([190,260],0.36,A_,A_,0.05)*(T(0.36)/0.36)**0.7),(0,filtro(ruido(0.38),500,3000)*(t/0.38)**1.6*0.7))); guarda('achis',mezcla(1.0,(0,filtro(ruido(0.22),700,5600)*env(int(0.22*SR),0.002,0.07)*2.2),(0,voz([420,330,150],0.26,E_,O_,0.05)*1.4),(0,sweep(130,38,0.4)*env(int(0.4*SR),0.001,0.12)*3.2),*[(0.16+0.06*i+0.02*rng.uniform(0,1),tok(rng.uniform(280,560),0.5)) for i in range(10)]))
def splash(): return mezcla(0.2,(0,filtro(ruido(0.14),500,3600)*env(int(0.14*SR),0.004,0.035)*1.1),(0,sweep(150,80,0.08)*env(int(0.08*SR),0.002,0.024)*1.2))
guarda('pasos-agua',mezcla(2.1,*[(0.476*i,splash()*(0.8+0.2*(i%2))) for i in range(4)])); guarda('cubo',mezcla(0.5,(0,campanas([340,560,910,1500],0.44,0.1)*1.1),(0,tok(200,0.7))))
# LA MELODÍA: caja de música. Con el abuelo, cuatro notas; sin él, se queda a medias; la última llega al abrirse la cremallera
def cm(n,q=0.3,k=1.0): return campanas([st(n+12),st(n+12)*2.003,st(n+12)*3.98],0.9,q)*k+0.12*mezcla(0.9,(0,filtro(ruido(0.012),2500,8000)*env(int(0.012*SR),0.0004,0.003)))
guarda('melodia',mezcla(2.0,(0,cm(7)),(0.36,cm(4)),(0.72,cm(5)),(1.08,cm(2)))); guarda('melodia-sola',mezcla(1.6,(0,cm(7,0.4)*0.9),(0.5,cm(4,0.5)*0.7)))
def almohada(ns,d): t=T(d); return sum(np.sin(2*np.pi*st(n)*t+0.25*np.sin(2*np.pi*4.6*t))+0.35*np.sin(2*np.pi*2*st(n)*t) for n in ns)/len(ns)*np.minimum(1,t/0.25)*np.minimum(1,(d-t)/0.5)
guarda('melodia-fin',mezcla(2.75,(0,cm(7)),(0.3,cm(4)),(0.6,cm(5)),(0.9,cm(2)),(1.2,cm(0,0.7,1.25)),(1.2,cm(12,0.6,0.6)),(1.26,cm(4,0.6,0.5)),(1.32,cm(7,0.6,0.5)),(1.2,almohada((-12,0,4,7),1.5)*0.8)))
# abuelo: cremallera, shh, se cuadra · se apaga la lámpara · furgoneta, golpes en el cristal y MMMF
guarda('shh',filtro(ruido(0.42),2200,7800)*np.sin(np.pi*T(0.42)/0.42)**0.7); guarda('taconazo',mezcla(0.14,(0,tok(330,0.9)),(0.012,tok(400,0.6)))); guarda('apaga',mezcla(0.9,(0,filtro(ruido(0.016),700,5200)*env(int(0.016*SR),0.0005,0.004)*2.0),(0,sweep(240,130,0.04)*env(int(0.04*SR),0.001,0.012)*1.4),(0.05,filtro(ruido(0.8),120,520)*np.sin(np.pi*T(0.8)/0.8)*0.5)))
t=T(1.7); guarda('furgo',mezcla(1.75,(0,sweep(140,60,0.14)*env(int(0.14*SR),0.001,0.04)*2.2),(0,filtro(ruido(0.05),300,2600)*env(int(0.05*SR),0.0008,0.012)*1.6),(0.05,(np.sign(np.sin(2*np.pi*np.cumsum(np.interp(t,[0,1.7],[34,52]))/SR))*0.4+filtro(ruido(1.7),80,600)*0.7)*np.minimum(1,t/0.1)*np.exp(-np.maximum(0,t-0.5)/0.7)*0.9)))
guarda('mmmf',mezcla(0.95,(0,mmf([240,310,260],0.3)*1.2),(0.36,mmf([280,360,250],0.42)*1.3),*[(0.05+0.149*i,mezcla(0.08,(0,sweep(300,170,0.05)*env(int(0.05*SR),0.0008,0.014)*1.3),(0,campanas([1300,2100],0.07,0.016)*0.3))) for i in range(6)]))
# la entrega: suelta el aire, se abre, suspira, caen los fajos, la notita
t=T(0.7); guarda('suelta',filtro(ruido(0.7),350,2600)*np.sin(np.pi*np.minimum(1,t/0.7)**0.55)**1.2*(1-0.25*np.sin(2*np.pi*9*t))); guarda('abre-lenta',zipp(0.38,34,80)*0.9); guarda('suspiro',mezcla(0.6,(0,voz([330,300,230],0.52,A_,A_,0.12)*np.sin(np.pi*T(0.52)/0.52)*0.8),(0,filtro(ruido(0.52),600,3000)*np.sin(np.pi*T(0.52)/0.52)*0.5)))
guarda('fajos',mezcla(0.9,*[(0.25+0.036*i,mezcla(0.1,(0,sweep(210+8*i,110,0.05)*env(int(0.05*SR),0.001,0.015)*1.3),(0,filtro(ruido(0.04),500,3200)*env(int(0.04*SR),0.001,0.01)*0.9))) for i in range(15)])); guarda('notita',papel(0.24,0.9)); guarda('abrazo',filtro(ruido(0.4),250,1500)*np.sin(np.pi*T(0.4)/0.4)**1.3)
# el tejado: escalera, martillos, tachán
guarda('escalera',mezcla(0.9,*[(0.22*i,mezcla(0.12,(0,tok(260+30*(i%2),0.7)),(0,campanas([720,1130],0.1,0.02)*0.5))) for i in range(4)])); guarda('martillos',mezcla(0.62,*[(0.095*i,mezcla(0.09,(0,tok(520 if i%2 else 430,0.9)),(0,campanas([1900,2900],0.07,0.014)*0.6))) for i in range(6)])); guarda('tachan',mezcla(0.95,(0,campanas([st(12),st(16),st(19)],0.2,0.08)*0.8),(0.13,campanas([st(16),st(19),st(24)],0.75,0.24)*1.0),(0.13,sweep(180,80,0.1)*env(int(0.1*SR),0.001,0.03)*1.4)))
# tabla · cojín · fajo · se queda en el aire · dedo · cajas y sofá · «uh-oh»
t=T(0.22); guarda('tabla',mezcla(0.4,(0,filtro(ruido(0.22),400,4200)*np.sin(np.pi*t/0.22)**2*0.9),(0.18,sweep(200,95,0.1)*env(int(0.1*SR),0.001,0.03)*1.6))); guarda('trastos',mezcla(0.95,(0,sweep(400,900,0.06)*np.sin(np.pi*T(0.06)/0.06)),(0.12,sweep(480,1050,0.06)*np.sin(np.pi*T(0.06)/0.06)),(0.24,sweep(560,1250,0.06)*np.sin(np.pi*T(0.06)/0.06)),(0.6,tok(420,0.6)),(0.74,tok(200,0.4)),(0.84,campanas([2300,3500],0.1,0.03)*0.7)))
guarda('fajo',mezcla(0.3,(0,sweep(170,80,0.12)*env(int(0.12*SR),0.001,0.035)*2.2),(0,filtro(ruido(0.07),400,2800)*env(int(0.07*SR),0.001,0.017)*1.5))); guarda('salta',boing(300,0.4,10)); guarda('frena',mezcla(0.3,(0,voz([520,640],0.2,I_,I_,0.03)*0.6),(0,sweep(900,1300,0.12)*np.sin(np.pi*T(0.12)/0.12)*0.4))); guarda('ding',campanas([st(24),st(36),st(43)],0.7,0.2))
guarda('pasos',mezcla(0.9,*[(0.196*i,tok(130 if i%2 else 150,0.8)) for i in range(4)])); guarda('caja-suelta',mezcla(0.5,(0,sweep(150,50,0.24)*env(int(0.24*SR),0.001,0.07)*3.0),(0,filtro(ruido(0.12),200,2200)*env(int(0.12*SR),0.001,0.03)*1.7))); guarda('sofa',mezcla(0.95,(0,filtro(ruido(0.3),140,1100)*env(int(0.3*SR),0.006,0.09)*1.9),(0,sweep(130,60,0.2)*env(int(0.2*SR),0.002,0.06)*1.8),(0.16,voz([170,190,130],0.6,A_,O_,0.1)*np.sin(np.pi*T(0.6)/0.6)*0.8))); guarda('uhoh',mezcla(0.5,(0,mmf([330,320],0.14)),(0.2,mmf([240,215],0.24))))
print()
