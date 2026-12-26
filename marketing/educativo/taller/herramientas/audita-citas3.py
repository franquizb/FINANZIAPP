# Copia de audita-citas.py para enero3; mira también la tabla «De la voz a la fuente». ¿Existen de verdad las frases citadas? python audita-citas.py <encargo.md> …  → busca cada «cita» de la parte de Datos en las copias de SP/fuentes/enero3/<n>-*
import sys, re, html, glob, os, subprocess, unicodedata
F = '/tmp/claude-0/s/026694574786/scratchpad/fuentes/enero3/'
def norma(t):
    t = unicodedata.normalize('NFKC', t).replace('’', "'").replace('‘', "'").replace('“', '"').replace('”', '"').replace('–', '-').replace('—', '-').replace('\u00ad', '')
    return re.sub(r'[^a-z0-9$%ñáéíóúü]+', ' ', t.lower()).strip()
def lee(p):
    b = open(p, 'rb').read()
    if b[:4] == b'%PDF':
        r = subprocess.run(['pdftotext', '-layout', p, '-'], capture_output=True); return r.stdout.decode('utf8', 'ignore')
    t = b.decode('utf8', 'ignore')
    if '<' in t[:3000]:
        j = ' '.join(re.findall(r'<script[^>]*json[^>]*>(.*?)</script>', t, flags=re.S)); t = re.sub(r'<(script|style)[\s\S]*?</\1>', ' ', t); t = re.sub(r'<[^>]+>', ' ', t) + ' ' + j.replace('\\n', ' ').replace('\\"', '"').replace('\\u2019', "'").replace('\\u201c', '"').replace('\\u201d', '"')
    return html.unescape(html.unescape(t))
for e in sys.argv[1:]:
    n = os.path.basename(e).split('-')[0]; C = {os.path.basename(p): norma(lee(p)) for p in sorted(glob.glob(F + n + '-*'))}; todo = ' '.join(C.values())
    s = open(e, encoding='utf8').read(); D = ''
    for cab in ('## Datos', '## De la voz a la fuente'):
        i = s.find(cab)
        if i < 0: print('   sin apartado', cab); continue
        j = s.find('\n## ', i + 5); D += s[i:j] + '\n'
    ok = 0; mal = []
    for c in re.findall(r'«([^«»]{12,})»', D):
        c = re.sub(r'\*\*', '', c); trozos = [norma(x) for x in re.split(r'\[[^\]]*\]|…|\.\.\.', c)]; trozos = [x for x in trozos if len(x) > 10]
        if not trozos: continue
        f = [x for x in trozos if x not in todo]
        if f: mal.append((c[:110], f[0][:90]))
        else: ok += 1
    print(f"{os.path.basename(e)}: {ok} citas encontradas, {len(mal)} sin encontrar ({len(C)} copias)")
    for a, b in mal: print('   ✗', a, '\n       falta:', b)
