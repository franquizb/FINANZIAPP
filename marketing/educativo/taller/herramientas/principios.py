# Busca tomas con el principio comido: python principios.py <lista.json>   (lista: [{"f":wav,"t":texto,"l":"es|en","de":slug o encargo}])
# Mira dos cosas: lo brusco que arranca la voz y si la primera palabra se entiende.
import sys, json, re, subprocess, unicodedata, numpy as np
from faster_whisper import WhisperModel
L=json.load(open(sys.argv[1],encoding='utf-8')); m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=2)
def lim(s): return re.sub(r'[^a-z0-9ñ]','',''.join(c for c in unicodedata.normalize('NFD',s.lower().replace('ñ','\0')) if unicodedata.category(c)!='Mn').replace('\0','ñ'))
def lee(f,sr): return np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-i',f,'-ac','1','-ar',str(sr),'-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
R=[]
for x in L:
    a=lee(x['f'],16000); e=np.sqrt(np.convolve(a[:16000]**2,np.ones(80)/80,'same')); mx=np.sqrt((a**2).mean())
    i=int(np.argmax(e>0.05*mx)); j=int(np.argmax(e>0.6*mx)); sube=(j-i)/16
    seg,_=m.transcribe(a[:16000*3],language=x['l'],beam_size=3,word_timestamps=True,condition_on_previous_text=False)
    w=[q for s in seg for q in (s.words or [])]; p=w[0] if w else None
    esp=lim(re.sub(r'\[[^\]]*\]','',x['t']).split()[0]); oye=lim(p.word) if p else ''
    mal=(oye!=esp and not (esp.isdigit() or oye.isdigit())) or (p and p.probability<0.55)
    mal=int(bool(mal)); R.append((int(mal and sube<12), mal, float(sube), x['de'], esp, oye, round(p.probability,2) if p else 0, round(p.end-p.start,2) if p else 0, x['t'][:60], x['f'].split('/')[-1]))
R.sort(key=lambda r:(-r[0],-r[1],r[2]))
for r in R:
    if r[1] or r[2]<4: print('%s sube %5.1f ms | %-26s | esperado «%s» oye «%s» p=%.2f dur %.2f | %s | %s'%('⚠⚠' if r[0] else ('⚠ ' if r[1] else '  '),r[2],*r[3:]))
print(len(R),'tomas miradas,',sum(r[0] for r in R),'con el principio comido y mal entendido,',sum(r[1] for r in R),'con la primera palabra dudosa')
