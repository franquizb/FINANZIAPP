# Fallos de grabación que una transcripción no ve: final cortado, final que sube como si faltara algo, chasquidos, silencios raros, ritmo o volumen fuera de lo normal.
# python fallos-toma.py <tomas.json> [etiquetas.json]
import sys, json, subprocess, numpy as np
SR = 44100; L = json.load(open(sys.argv[1])); E = json.load(open(sys.argv[2])) if len(sys.argv) > 2 else [str(i) for i in range(len(L))]
def f0s(a, paso=.02, v=.04):
    n = int(v*SR); h = int(paso*SR); R = []
    for i in range(0, len(a)-n, h):
        s = a[i:i+n]*np.hanning(n); e = np.sqrt((a[i:i+n]**2).mean())
        if e < .015: R.append((i/SR, 0, e)); continue
        S = np.fft.rfft(s, 2*n); r = np.fft.irfft(np.abs(S)**2)[:n]; lo, hi = SR//320, SR//60; j = lo+int(r[lo:hi].argmax()); R.append((i/SR, SR/j if r[j] > .45*r[0] else 0, e))
    return np.array(R)
D = []
for k, x in enumerate(L):
    a = np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-i',x['f'],'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout, np.int16).astype(float)/32768
    d = len(a)/SR; T = f0s(a); vz = T[T[:,1] > 0]; cola = np.abs(a[-int(.02*SR):]).max(); rms = 20*np.log10(np.sqrt((a**2).mean())+1e-9)
    fin = vz[vz[:,0] > vz[-1,0]-.35] if len(vz) else vz; med = np.median(vz[:,1]) if len(vz) else 0
    sube = 12*np.log2(np.median(fin[-4:,1])/np.median(fin[:4,1])) if len(fin) >= 8 else 0; alto = 12*np.log2(np.median(fin[-4:,1])/med) if len(fin) >= 8 and med else 0
    q = T[:,2] < .012; hueco = 0; c = 0
    for b in q[5:-8]: c = c+1 if b else 0; hueco = max(hueco, c*.02)
    dif = np.abs(np.diff(a)); clic = float(dif.max()); D.append(dict(e=E[k], d=d, lps=len(x['t'])/d, rms=rms, cola=cola, sube=sube, alto=alto, hueco=hueco, clic=clic, f0=med, t=x['t']))
def z(k): v = np.array([x[k] for x in D]); m = np.median(v); s = np.median(np.abs(v-m))*1.4826+1e-9; return m, s
M = {k: z(k) for k in ('lps','rms','f0')}
print(len(D), 'tomas ·', ' · '.join(f"{k} {M[k][0]:.1f}±{M[k][1]:.1f}" for k in M))
for x in D:
    av = []
    if x['cola'] > .06: av.append(f"final cortado ({x['cola']:.2f})")
    if not x['t'].rstrip('”"').endswith('?') and x['sube'] > 4 and x['alto'] > 3: av.append(f"final que sube ({x['sube']:+.1f} semitonos)")
    if x['hueco'] > .75: av.append(f"silencio de {x['hueco']:.2f} s")
    if x['clic'] > .55: av.append(f"chasquido ({x['clic']:.2f})")
    for k, n, lim in (('lps','ritmo',3.2),('rms','volumen',3.5),('f0','tono',3.5)):
        s = (x[k]-M[k][0])/M[k][1]
        if abs(s) > lim: av.append(f"{n} raro ({x[k]:.1f})")
    if av: print(x['e'], '|', ', '.join(av), '|', x['t'][:90])
