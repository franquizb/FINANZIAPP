# Efectos propios de es-inocentadas → jersey/sfx/ino-*.wav y cache-voz/sfx-ino-*.wav
import shutil
src=open('/tmp/claude-0/s/026694574786/scratchpad/jersey/sfx.py',encoding='utf-8').read(); exec(src[:src.index('# percha que chirr')])
# celo que se despega
d=.3; t=T(d); x=banda(ruido(d),1500,7500)*(0.35+0.65*(np.sin(2*np.pi*(55*t+160*t**2))>0.1))*np.sin(np.pi*np.minimum(1,t/d))**.6; g('ino-celo',x,.6)
# risita aguda del monigote: ji, ji, ji, ji, ji, ji
x=V(1.0)
for i in range(7):
    dd=.082; t=T(dd); f=np.full(len(t),(690-26*i)*(1+.05*(i%2)))*(1+.16*np.sin(np.pi*t/dd)); suma(x,(voz(f,I_,12)+.22*banda(ruido(dd),2200,7000)*np.exp(-t*50))*np.sin(np.pi*t/dd)**.8,.02+i*.128,1-.09*i)
g('ino-risita',eco(x,.2,.14),.75)
x=V(.75)
for i in range(6):
    dd=.06; t=T(dd); f=np.full(len(t),(1080-30*i)*(1+.06*(i%2)))*(1+.2*np.sin(np.pi*t/dd)); suma(x,(voz(f,I_,9)+.2*banda(ruido(dd),3000,8000)*np.exp(-t*60))*np.sin(np.pi*t/dd)**.8,.02+i*.1,1-.09*i)
g('ino-mini',eco(x,.15,.12),.6)
# matasuegras: ¡piiií!
d=.46; t=T(d); f=(560+150*np.minimum(1,t/.07))*(1+.018*np.sin(2*np.pi*42*t)); x=banda(sierra(f,14),450,5200)*env(t,d,.012,.09)+.3*banda(ruido(d),900,5000)*env(t,d,.004,.3); g('ino-mata',eco(x,.2,.15),.8)
# esposas: trinquete y ¡clac!
x=V(.7)
for i in range(6): t=T(.03); suma(x,banda(ruido(.03),2500,9000)*np.exp(-t*240),.0+i*.021,.35+.06*i)
suma(x,metal(.55,[1850,2930,4410,6120,8230],[14,17,21,28,34],[1,.8,.6,.45,.3]),.135,.55); t=T(.05); suma(x,banda(ruido(.05),700,7000)*np.exp(-t*120),.135,1.0); suma(x,metal(.3,[2100,3300,5200],[30,34,40],[1,.7,.5]),.2,.22); g('ino-esposas',eco(x,.25,.15),.9)
# rotulador que tacha: ris, ras, ris, ras
x=V(.34)
for i in range(4): dd=.065; t=T(dd); suma(x,(banda(ruido(dd),1600,6500)+.5*barre(np.linspace(1500+300*(i%2),2100-300*(i%2),len(t))))*np.sin(np.pi*t/dd)**.7,.0+i*.062,.8+.1*i)
g('ino-tacha',x,.65)
# impresora de tiques
d=1.05; t=T(d); x=banda(sierra(np.full(len(t),96.0)*(1+.02*np.sin(2*np.pi*9*t)),16),300,3800)*.5*(0.55+.45*(np.sin(2*np.pi*13*t)>-.2))
for i in range(38): tt=T(.012); suma(x,banda(ruido(.012),2500,8000)*np.exp(-tt*380),i*.027,.75)
g('ino-tique',x*env(t,d,.015,.06),.6)
# sollozo de la cartera
x=V(.6); d=.16; t=T(d); suma(x,banda(ruido(d),1400,6000)*(t/d)**1.5,.0,.5); d=.3; t=T(d); f=820*(1-.42*(t/d))*(1+.04*np.sin(2*np.pi*17*t)); suma(x,voz(f,U_,10)*env(t,d,.03,.14),.2,1); g('ino-llora',eco(x,.2,.15),.6)
import glob,os
for f in glob.glob(D+'/ino-*.wav'): shutil.copy(f,'/home/user/finanziapp/marketing/educativo/cache-voz/sfx-'+os.path.basename(f)); print(os.path.basename(f),end=' ')
