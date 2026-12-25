#!/usr/bin/env python3
"""Números del sorteo del Niño: los lee, los coteja en varias webs y deja nino6/numeros.json.
  python3 numeros.py                      una pasada con las webs de FUENTES
  python3 numeros.py URL [URL…]           añade noticias del día como segunda fuente (vale cualquier página que lleve la lista de terminaciones)
  python3 numeros.py --espera 70 [URL…]   repite cada 40 s hasta que estén todos confirmados en dos fuentes (70 minutos como mucho)
  python3 numeros.py --a-mano fich.txt …  coteja los números que ya están en la constante SORTEO del Reel (rellenada a mano) con esas webs o ficheros de texto
  python3 numeros.py --prueba2026         ensayo con las páginas guardadas del sorteo de 2026 (una de ellas lleva una errata de verdad: 649 por 640)
Sale con 0 si primero, segundo, tercero, las de dos cifras y los reintegros están confirmados en DOS fuentes; con 1 si falta algo."""
import sys, re, html, json, subprocess, time, os, urllib.parse
from concurrent.futures import ThreadPoolExecutor as Hilos
AQUI = os.path.dirname(os.path.abspath(__file__)); ED = '/home/user/finanziapp/marketing/educativo'
PRINCIPAL = 'https://www.elespanol.com/loterias/loteria-nino/'
FUENTES = ['https://officialpress.es/resultados-loteria-el-nino-2027/', 'https://rtvc.es/loteria-del-nino/premios/', 'https://rtvc.es/loteria-del-nino/comprobar-decimos/', 'https://www.abc.es/loteria-del-nino/', 'https://www.eldebate.com/loteria-del-nino/', 'https://www.publico.es/tag/loteria-del-nino', 'https://www.eldiario.es/loteria-del-nino/']
CAT = [('primero', 1, 5), ('segundo', 1, 5), ('tercero', 1, 5), ('cuatro', 2, 4), ('tres', 14, 3), ('dos', 5, 2), ('reintegros', 3, 1)]; IMPRESCINDIBLES = ['primero', 'segundo', 'tercero', 'dos', 'reintegros']

def baja(u):
    if os.path.exists(u): return open(u, encoding='utf8', errors='ignore').read()
    return subprocess.run(['curl', '-sL', '--max-time', '25', '-A', 'Mozilla/5.0 (X11; Linux x86_64)', u], capture_output=True).stdout.decode('utf8', 'ignore')
def noticias(u, h):
    """Noticias de 2027 sobre los números del Niño enlazadas en la portada de un medio (6 por medio): sirven de segunda fuente sin buscarlas a mano."""
    L = [urllib.parse.urljoin(u, x.split('#')[0].split('?')[0]) for x in re.findall(r'href="([^"]+)"', h)]; casa = '.'.join(urllib.parse.urlparse(u).netloc.split('.')[-2:])
    return list(dict.fromkeys(x for x in L if urllib.parse.urlparse(x).netloc.endswith(casa) and '2027' in x and re.search('nin[o/-]|nin$', x) and re.search('terminacion|reintegro|comprob|lista|pedrea|premiad|numero|resultado|primer-premio|directo', x)))[:6]
def texto(t):
    t = re.sub(r'<script.*?</script>|<style.*?</style>', ' ', t, flags=re.S); return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', t)))
def cinco(x): return x.replace('.', '').zfill(5)

def principal(t):
    """El Español: bloques con su título y sus cifras. Devuelve lo que haya (listas incompletas = todavía no)."""
    N = {}; B = re.findall(r'<h4>([^<]+)</h4>\s*<p>[^<]*</p>\s*</div>\s*<div class="winner__numbers-numbers">(.*?)</div>', t, flags=re.S)
    for tit, cuerpo in B:
        k = {'1º': 'primero', '2º': 'segundo', '3º': 'tercero'}.get(tit.strip()[:2]) or ({'4': 'cuatro', '3': 'tres', '2': 'dos'}.get((re.search(r'(\d) cifras', tit) or [0, ''])[1]) if 'cifras' in tit else 'reintegros' if 'reintegro' in tit.lower() else None)
        if not k: continue
        n = next(c for c in CAT if c[0] == k)[2]; v = [re.sub(r'\D', '', x) for x in re.findall(r'<p[^>]*>([^<]*)</p>', cuerpo)]; v = [x.zfill(n) for x in v if x and len(x) <= n]
        N[k] = v if k not in ('primero', 'segundo', 'tercero') else (v[0] if v else None)
    return N if B else None
def completo(N): return bool(N) and all((N.get(k) if c == 1 else len(N.get(k) or []) == c) for k, c, _ in CAT)

def mira(txt, N):
    """¿Lleva este texto los mismos números? Para cada categoría busca la ventana del texto donde salen juntos. → {cat: (ok, detalle)}"""
    R = {}
    for k, c, n in CAT:
        v = N.get(k) or []; v = [v] if isinstance(v, str) else v
        if not v: R[k] = (None, 'sin número que cotejar'); continue
        if n == 5: ok = any(cinco(x) == v[0] for x in re.findall(r'(?<![\d.])(?:\d{1,2}\.\d{3}|\d{5})(?![\d]|\.\d)', txt)); R[k] = (ok, '' if ok else 'no aparece ' + v[0]); continue
        if n == 1:   # los tres reintegros, justo después de la palabra «reintegro»
            mejor = None
            for m in re.finditer(r'[Rr]eintegros?', txt):
                d = re.findall(r'(?<![\d.,º])\d(?![\d.,]*\d|\s*(?:€|euros|cifra|de cada|premio|series|extracc))', txt[m.end():m.end() + 420])[:12]
                for i in range(max(1, len(d) - 2)):
                    if sorted(d[i:i + 3]) == sorted(v): mejor = True
            R[k] = (bool(mejor), '' if mejor else 'no encuentro juntos ' + ' '.join(v)); continue
        T = re.findall(r'(?<![\d.,/-])\d{%d}(?![\d/-]|[.,]\d)' % n, txt); best = (-1, [])
        for i in range(len(T)):
            W = T[i:i + len(v) + (3 if n < 4 else 1)]; q = list(v); a = 0
            for x in W:
                if x in q: q.remove(x); a += 1
            if a > best[0]: best = (a, W, q)
        if best[0] == len(v): R[k] = (True, ''); continue
        falta = best[2] if best[0] > 0 else v; sobra = [x for x in best[1] if x not in v][:4] if best[0] >= max(1, len(v) // 2) else []; ok = False
        R[k] = (None if best[0] < max(1, len(v) // 2) else ok, ('esta web no lleva la lista' if best[0] < max(1, len(v) // 2) else 'NO CUADRA: falta ' + ', '.join(falta) + (' y en su sitio hay ' + ', '.join(sobra) if sobra else '')))
    return R

def del_reel():
    r = subprocess.run(['node', '-e', "const m=require('./reels-voz/extenso-nino-tirar-es.js');console.log('@@'+JSON.stringify(m.N))"], cwd=ED, capture_output=True, text=True, env={**os.environ, 'SORTEO_PRUEBA': ''}); m = re.search(r'@@(\{.*\})', r.stdout)
    if not m: print(r.stderr[-900:]); sys.exit(2)
    return json.loads(m[1])

def pasada(urls, mano=None, prueba=False):
    hora = time.strftime('%H:%M:%S', time.gmtime()); F = {}
    if mano: N = mano; nombre = 'constante SORTEO (a mano)'
    else:
        t = baja(PRUEBA_HTML) if prueba else baja(PRINCIPAL); N = principal(t); nombre = 'elespanol.com'
        if N is None: print(hora, '⚠ no entiendo la página de El Español (¿ha cambiado?). Rellena la constante a mano y usa --a-mano'); return None
        hay = {k: (N.get(k) if c == 1 else f"{len(N.get(k) or [])}/{c}") for k, c, _ in CAT}; print(hora, 'El Español:', ' · '.join(f'{k} {v or "—"}' for k, v in hay.items()), flush=True)
        if not N.get('primero') and not N.get('dos'): return None
    def lee(u):
        try: return u, baja(u)
        except Exception: return u, ''
    with Hilos(8) as H:
        A = dict(H.map(lee, urls)); mas = [] if prueba else [x for x in dict.fromkeys(x for u, h in A.items() if '://' in u for x in noticias(u, h)) if x not in A]; A.update(H.map(lee, mas))
    if mas: print(f'         leídas {len(urls)} webs y {len(mas)} noticias enlazadas en ellas', flush=True)
    for u, h in A.items():
        x = texto(h)
        if len(x) > 200: F[u] = mira(x, N)
    vota = {k: [u for u in F if F[u][k][0]] for k, _, _ in CAT}; contra = {k: [(u, F[u][k][1]) for u in F if F[u][k][0] is False and 'NO CUADRA' in F[u][k][1]] for k, _, _ in CAT}
    print(f'\n{"":12s} {nombre}'); 
    for k, c, _ in CAT:
        v = N.get(k); v = v if isinstance(v, str) else ' '.join(v or []); lleno = bool(v) and (c == 1 or len(N.get(k)) == c); est = '✓ CONFIRMADO' if lleno and vota[k] else '… sin segunda fuente' if lleno else '… incompleto'
        print(f'{k:11s} {v or "—"}\n{"":12s}{est}' + (' por ' + ', '.join(sorted({re.sub(r"^https?://(www\.)?", "", u).split("/")[0] if "://" in u else os.path.basename(u) for u in vota[k]})) if vota[k] else ''))
        for u, d in contra[k]: print(f'{"":12s}⚠ {u[:90]}: {d}')
    conf = {k: bool(vota[k]) and (c == 1 or len(N.get(k) or []) == c) for k, c, _ in CAT}
    if not conf['reintegros'] and N.get('primero') and N.get('reintegros') and N['primero'][4] not in N['reintegros']: print('⚠ los reintegros no llevan la última cifra del primer premio')
    json.dump({'hora': hora, 'numeros': N, 'confirmado': conf, 'fuentes': {k: vota[k] for k in vota}, 'contra': contra}, open(os.path.join(AQUI, 'numeros-2026.json' if prueba else 'numeros.json'), 'w'), ensure_ascii=False, indent=1)
    falta = [k for k in IMPRESCINDIBLES if not conf[k]]; ops = [k for k in ('tres', 'cuatro') if not conf[k]]
    if falta: print('\n✗ TODAVÍA NO: falta confirmar ' + ', '.join(falta) + '. Pasa como argumento la dirección de otra noticia que lleve los números.')
    else: print('\n✓ LISTO: todo lo imprescindible está en dos fuentes.' + (f' Sin confirmar: {", ".join(ops)} (el vídeo saldrá sin enseñarlas; mejor buscar otra noticia y repetir).' if ops else ' Los 27 números, confirmados.') + ' Siguiente: bash fase-b.sh')
    return not falta and not ops, not falta

A = sys.argv[1:]; prueba = '--prueba2026' in A; mano = '--a-mano' in A; espera = 0
if '--espera' in A: i = A.index('--espera'); espera = float(A[i + 1]); del A[i:i + 2]
urls = [a for a in A if not a.startswith('--')]
if prueba:
    f = AQUI + '/fuentes/'; PRUEBA_HTML = AQUI + '/fuentes/elespanol-2026-relleno.html'; t = open(f + 'elespanol.bin', encoding='utf8').read()
    L = ['06.703', '45.875', '32.615', '1829', '3682'] + '058 156 248 325 367 392 400 457 510 511 640 643 861 887'.split() + '27 37 44 54 94'.split() + ['0', '1', '3']; it = iter(L); i = t.find('id="lottery_winner_numbers"'); j = t.find('check__number'); z = re.sub(r'(<p(?: data-empty="true")?>)-+(</p>)', lambda m: m[1] + next(it) + m[2], t[i:j]); open(PRUEBA_HTML, 'w', encoding='utf8').write(t[:i] + z + t[j:])
    urls = [f + x for x in ('eldebate-term26.bin', 'official.bin', 'forbes26.bin')]
else: urls = urls + ([] if mano else FUENTES)
fin = time.time() + espera * 60; r = None
while True:
    r = pasada(urls, del_reel() if mano else None, prueba)
    if (r and r[0]) or time.time() >= fin: break
    time.sleep(40)
sys.exit(0 if r and r[1] else 1)
