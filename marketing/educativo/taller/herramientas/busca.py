import re,html,sys
def txt(p):
    x=open(p,encoding='utf-8',errors='replace').read()
    x=re.sub(r'(?is)<(script|style).*?</\1>',' ',x); x=re.sub(r'<[^>]+>',' ',html.unescape(x)); return re.sub(r'\s+',' ',x)
p,ant,desp=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); t=txt(p); vistos=0
for pat in sys.argv[4:]:
    for m in list(re.finditer(pat,t))[:3]:
        print('[%s] …%s…\n'%(pat,t[max(0,m.start()-ant):m.end()+desp]))
