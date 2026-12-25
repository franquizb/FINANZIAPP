# Efectos propios de en-gold-dog (prefijo sfx-gol-), sintetizados: mono, 44,1 kHz, 16 bits.
import numpy as np, wave
SR=44100; OUT='/home/user/finanziapp/marketing/educativo/cache-voz/sfx-gol-%s.wav'; rng=np.random.default_rng(27)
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
def guarda(n,y,pico=0.89):
    y=y-np.mean(y); k=int(0.004*SR); y[:k]*=np.linspace(0,1,k); q=int(0.02*SR); y[-q:]*=np.linspace(1,0,q); y=np.tanh(1.2*y/np.max(np.abs(y)))/np.tanh(1.2)*pico
    with wave.open(OUT%n,'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype('<i2').tobytes())
    print(n,round(len(y)/SR,2),end=' · ')
def campanas(fs,d,q): t=T(d); return sum(np.sin(2*np.pi*f*t+i)*np.exp(-t/(q/(1+i*0.4)))/(1+i*0.5) for i,f in enumerate(fs))
# formantes: pasa una fuente (f0 que cambia) por tres resonancias
def garganta(f0,am,form,ron=0.0):
    ph=2*np.pi*np.cumsum(f0)/SR; s=sum(np.sin(k*ph)/k**0.9 for k in range(1,14)); s=s+ron*rng.standard_normal(len(f0)); X=np.fft.rfft(s); f=np.fft.rfftfreq(len(s),1/SR); H=sum(a*np.exp(-((f-c)/b)**2) for c,b,a in form); return np.fft.irfft(X*H,len(s))*am
# olfateo: dos aspiraciones cortas y una larga
def snif(d,f): n=int(d*SR); t=T(d); return filtro(ruido(d),f,f*4.2)*np.sin(np.pi*np.minimum(1,t/d))**1.4
guarda('olfateo',mezcla(0.62,(0.0,snif(0.1,900)),(0.14,snif(0.1,1000)*1.1),(0.29,snif(0.1,950)),(0.43,snif(0.17,820)*1.25)))
# ladrido: guau corto y alegre
def guau(k,d=0.2): t=T(d); f0=np.interp(t/d,[0,0.22,1],[250*k,430*k,190*k]); am=np.minimum(1,t/0.012)*np.exp(-np.maximum(0,t-0.06)/0.055); return garganta(f0,am,[(620*k**0.4,190,1.0),(1150*k**0.4,260,0.9),(2500,500,0.35)],0.25)
guarda('ladra',mezcla(0.62,(0,guau(1.0)),(0.27,guau(1.14)*0.95))); guarda('guau',mezcla(0.28,(0,guau(1.05))))
# gemido de perro
t=T(0.62); f0=np.interp(t/0.62,[0,0.25,0.6,1],[620,980,860,540])*(1+0.012*np.sin(2*np.pi*9*t)); guarda('gime',garganta(f0,np.sin(np.pi*np.minimum(1,t/0.62))**0.8,[(900,260,1.0),(1900,420,0.5)],0.03))
# jadeo feliz
guarda('jadeo',mezcla(0.9,*[(0.15*i,filtro(ruido(0.12),700 if i%2 else 1100,3600)*np.sin(np.pi*T(0.12)/0.12)**1.2*(0.8 if i%2 else 1)) for i in range(6)]))
# géiser: tapón que salta, chorro y monedas
def moneditas(n,d,lo=2600,hi=6200): return [(rng.uniform(0.02,d),campanas([f,f*1.51,f*2.27],0.2,0.05)*rng.uniform(0.3,0.9)) for f in rng.uniform(lo,hi,n)]
guarda('geiser',mezcla(1.0,(0,sweep(620,90,0.12)*env(int(0.12*SR),0.001,0.04)*2.2),(0,sweep(140,46,0.4)*env(int(0.4*SR),0.002,0.13)*2.0),(0.02,filtro(ruido(0.7),500,5200)*env(int(0.7*SR),0.03,0.17)*0.9),*[(a+0.05,x*0.8) for a,x in moneditas(26,0.75)]))
guarda('geiser8',mezcla(1.7,(0,sweep(110,34,0.7)*env(int(0.7*SR),0.002,0.24)*2.6),(0,filtro(ruido(0.35),90,420)*env(int(0.35*SR),0.002,0.09)*2.0),*[(0.028*i,sweep(560+40*i,120,0.1)*env(int(0.1*SR),0.001,0.03)*0.9) for i in range(8)],*[(a+0.06,x*0.75) for a,x in moneditas(70,1.35,3200,7600)]))
# la pareja cae frita: silbato que baja y batacazo
for i,(a,b) in enumerate([(1300,330),(1650,420)]): guarda('cae%d'%(i+1),mezcla(0.62,(0,sweep(a,b,0.24,0.8)*np.minimum(1,T(0.24)/0.02)*0.5),(0.255,sweep(170,48,0.28)*env(int(0.28*SR),0.001,0.07)*2.0),(0.255,filtro(ruido(0.12),200,1500)*env(int(0.12*SR),0.001,0.03)*1.2)))
# el palo que se clava: madera y muelle
t=T(0.42); guarda('clava',mezcla(0.5,(0,sweep(420,150,0.07)*env(int(0.07*SR),0.001,0.02)*1.8),(0,filtro(ruido(0.05),700,3600)*env(int(0.05*SR),0.001,0.012)*1.6),(0.03,np.sin(2*np.pi*(190*t+9*np.sin(2*np.pi*17*t)/17))*np.exp(-t/0.12)*0.8)))
# siete latas que asoman: siete pops en escala
guarda('pops',mezcla(0.95,*[(0.1*i,sweep(260*2**(n/12),620*2**(n/12),0.07)*env(int(0.07*SR),0.002,0.03)*1.3+0.25*filtro(ruido(0.07),1800,6000)*env(int(0.07*SR),0.001,0.012)) for i,n in enumerate([0,2,4,5,7,9,12])]))
# tapas que tiemblan, cada vez más
t=T(0.8); y=np.zeros(len(t)); k=0.0
while k<0.78:
    i=int(k*SR); x=campanas([2100+300*rng.random(),3300,4700],0.05,0.012)*(0.25+0.9*k); n=min(len(x),len(y)-i); y[i:i+n]+=x[:n]; k+=0.026+0.012*rng.random()
guarda('tiembla',y+0.5*filtro(ruido(0.8),60,240)*(t/0.8)**1.5)
# trote sobre la hierba
guarda('trote',mezcla(1.25,*[(0.105*i,(filtro(ruido(0.07),180,1100)*env(int(0.07*SR),0.002,0.018)*(1.0 if i%2 else 0.75)+sweep(150,70,0.07)*env(int(0.07*SR),0.001,0.02)*0.6)) for i in range(11)]))
# temblor bajo el oro y brazo que sale
t=T(0.5); guarda('bajo',mezcla(0.5,(0,filtro(ruido(0.5),40,190)*(t/0.5)**1.3*2.4),*[(a,x*0.4*(0.3+a)) for a,x in moneditas(16,0.42)]))
guarda('brazo',mezcla(0.75,(0,sweep(90,42,0.4)*env(int(0.4*SR),0.002,0.13)*2.0),(0,sweep(330,760,0.16)*env(int(0.16*SR),0.01,0.06)*0.7),*[(a,x*0.7) for a,x in moneditas(18,0.5)]))
# palo que le quitan: tirón y zas
t=T(0.2); guarda('quita',mezcla(0.34,(0,filtro(ruido(0.2),700,4600)*np.sin(np.pi*t/0.2)**2*1.0),(0.13,sweep(900,1700,0.08)*env(int(0.08*SR),0.003,0.03)*0.8)))
# piano: nota de pared desafinada
def nota(f,d,q=0.4): t=T(d); return sum((np.sin(2*np.pi*f*h*(1+0.0006*h*h)*t)+0.8*np.sin(2*np.pi*f*h*1.0075*(1+0.0006*h*h)*t))/h**1.35*np.exp(-t/(q/h**0.55)) for h in range(1,9))*np.minimum(1,t/0.002)
C=261.63; st=lambda n: C*2**(n/12)
guarda('tecla',mezcla(1.0,*[(0.105*i,nota(st(n),0.55,0.3)*0.9) for i,n in enumerate([0,4,7,12,7,16])]))
guarda('tecla2',mezcla(0.75,*[(0.1*i,nota(st(n),0.5,0.3)) for i,n in enumerate([12,8,5,-1])]))
guarda('plonc',mezcla(1.1,(0,sum(nota(st(n),1.05,0.42) for n in [-24,-23,-20,-18,-13,-12,-11,-6])*0.4),(0,filtro(ruido(0.09),180,1600)*env(int(0.09*SR),0.001,0.022)*3.0),(0,sweep(150,48,0.3)*env(int(0.3*SR),0.001,0.08)*3.0)))
guarda('plonc2',mezcla(1.4,(0,sum(nota(st(n),1.35,0.6) for n in [-31,-30,-26,-24,-23,-19,-18,-14,-12])*0.42),(0,filtro(ruido(0.14),120,1300)*env(int(0.14*SR),0.001,0.035)*4.0),(0,sweep(120,34,0.5)*env(int(0.5*SR),0.001,0.14)*4.2),*[(0.14+0.055*i+0.02*rng.random(),campanas([1500+900*rng.random(),2900],0.07,0.016)*0.8) for i in range(12)]))
# carro que chirría hacia el contenedor
t=T(1.3); f=1500*(1+0.12*np.sin(2*np.pi*3.4*t)); ch=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*np.maximum(0,np.sin(2*np.pi*3.4*t))**2; guarda('carro',filtro(ch,900,4200)*0.5+filtro(ruido(1.3),70,420)*(0.8+0.3*np.sin(2*np.pi*9*t))*1.1)
# estornudo gigante: aspira y explota (el estallido cae en 0,44 s)
t=T(0.42); f0=np.interp(t/0.42,[0,0.5,1],[170,260,390]); ah=garganta(f0,(t/0.42)**0.7*(0.55+0.45*np.sin(2*np.pi*6.2*t)**2),[(720,200,1.0),(1200,300,0.6)],0.5); guarda('achis',mezcla(1.25,(0,ah*0.55),(0.44,filtro(ruido(0.55),700,6500)*env(int(0.55*SR),0.004,0.1)*2.3),(0.44,sweep(420,120,0.2)*env(int(0.2*SR),0.002,0.06)*1.6),(0.44,sum(nota(st(n),0.7,0.3) for n in [-12,-5,1,6])*0.3)))
# arrancan la pata: crujido y pop
guarda('pata',mezcla(0.5,*[(0.018*i,filtro(ruido(0.02),900,5200)*env(int(0.02*SR),0.001,0.006)*(0.4+0.1*i)) for i in range(9)],(0.17,sweep(240,820,0.08)*env(int(0.08*SR),0.002,0.035)*1.5),(0.17,sweep(170,70,0.14)*env(int(0.14*SR),0.001,0.04)*1.3)))
# escarba: arañazos rápidos en tierra
guarda('escarba',mezcla(0.95,*[(0.086*i,(filtro(ruido(0.075),500 if i%2 else 750,4200)*np.sin(np.pi*T(0.075)/0.075)**0.7+0.7*filtro(ruido(0.075),110,420)*env(int(0.075*SR),0.002,0.02))*(0.75+0.05*i)) for i in range(10)]))
print()
