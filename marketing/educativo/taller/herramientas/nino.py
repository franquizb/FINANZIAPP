import numpy as np
r=np.random.default_rng(7); N=100000; n=np.arange(N)
tab=[(1,2000000),(1,750000),(1,250000),(20,3500),(1400,1000),(5000,400),(2,12000),(2,6100),(99*3,1000),(99*2,1000),(999,1000),(9999,200),(20000,200)]
print('Niño: premios por serie',sum(a for a,_ in tab),'reparto',sum(a*b for a,b in tab),'de',N*200,'=',sum(a*b for a,b in tab)/(N*200))
def nino(distintos):
    g=r.integers(0,N,3); m=np.zeros(N); 
    m[g[0]]+=200000; m[g[1]]+=75000; m[g[2]]+=25000
    for i,v in ((0,1200),(1,610)):
        m[(g[i]-1)%N]+=v; m[(g[i]+1)%N]+=v
    for i in range(3): m[(n//100==g[i]//100)&(n!=g[i])]+=100
    for i in (0,1): m[(n%1000==g[i]%1000)&(n!=g[i])]+=100
    m[(n%100==g[0]%100)&(n!=g[0])]+=100
    m[(n%10==g[0]%10)&(n!=g[0])]+=20
    if distintos:
        o=r.permutation([d for d in range(10) if d!=g[0]%10])[:2]
    else: o=r.integers(0,10,2)
    for d in o: m[n%10==d]+=20
    for _ in range(2): m[n%10000==r.integers(0,10000)]+=350
    for _ in range(14): m[n%1000==r.integers(0,1000)]+=100
    for _ in range(5): m[n%100==r.integers(0,100)]+=40
    return m
for dis in (True,False):
    a=[];b=[];c=[]
    for _ in range(400):
        m=nino(dis); a.append((m>0).mean()); b.append((m>20).mean()); c.append(m.mean())
    print('Niño, terminaciones distintas' if dis else 'Niño, pueden repetirse','| cobra algo %.2f%% (min %.2f)'%(100*np.mean(a),100*min(a)),'| gana MÁS de lo que pagó %.2f%%'%(100*np.mean(b)),'| vuelve %.2f € por décimo'%np.mean(c), '| solo recupera los 20: %.1f%% de los que cobran'%(100*(1-np.mean(b)/np.mean(a))))
# Navidad: programa de siempre (BOE-A-2010-19540 y premios de 2026)
def navidad():
    e=r.permutation(N)[:13+1794]; g,s,t=e[0],e[1],e[2]; q=e[3:5]; v=e[5:13]; p=e[13:]
    m=np.zeros(N); m[g]+=400000; m[s]+=125000; m[t]+=50000; m[q]+=20000; m[v]+=6000; m[p]+=100
    for x,val in ((g,2000),(s,1250),(t,960)):
        m[(x-1)%N]+=val; m[(x+1)%N]+=val
    for x in (g,s,t,q[0],q[1]): m[(n//100==x//100)&(n!=x)]+=100
    for x in (g,s,t): m[(n%100==x%100)&(n!=x)]+=100
    m[(n%10==g%10)&(n!=g)]+=20
    return m
a=[];b=[];c=[]
for _ in range(400):
    m=navidad(); a.append((m>0).mean()); b.append((m>20).mean()); c.append(m.mean())
print('Navidad | cobra algo %.2f%% = uno de cada %.2f'%(100*np.mean(a),1/np.mean(a)),'| gana MÁS de lo que pagó %.2f%% = uno de cada %.1f'%(100*np.mean(b),1/np.mean(b)),'| vuelve %.2f €'%np.mean(c))
