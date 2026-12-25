# Como pat/tapa.py, pero las frases sin grabar cuentan como voz a nivel medio (sirve para el ensayo). python3 -I tapa6.py <spec.json> [margen dB=6]
import json, sys, wave, numpy as np
S = json.load(open(sys.argv[1])); m = float(sys.argv[2]) if len(sys.argv) > 2 else 6; SR = 44100; N = int(S['total'] * SR) + SR; REF = float(sys.argv[3]) if len(sys.argv) > 3 else None
def lee(f):
    w = wave.open(f); x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float) / 32768
    if w.getnchannels() == 2: x = x.reshape(-1, 2).mean(1)
    if w.getframerate() != SR: n = int(len(x) * SR / w.getframerate()); x = np.interp(np.linspace(0, len(x) - 1, n), np.arange(len(x)), x)
    return x
def pon(t, x, a): a = int(a * SR); b = min(len(t), a + len(x)); t[a:b] += x[:b - a]
def banda(x): X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < 300) | (f > 4000)] = 0; return np.fft.irfft(X, len(x))
h = int(.1 * SR); rms = lambda x: np.sqrt(np.add.reduceat(x ** 2, np.arange(0, len(x) - h, h)) / h + 1e-12)
v = np.zeros(N); e = np.zeros(N); L = []; H = []
for f in S['frases']:
    x = lee(f['archivo']); pon(v, x, f['ini'])
    if np.abs(x).max() < 1e-3: H.append((f['ini'], f['ini'] + len(x) / SR))
for s in S['sonidos']:
    x = lee(s['archivo']) * s.get('vol', .3)
    if s.get('fin') is not None: x = x[:max(1, int((s['fin'] - s['ini']) * SR))]
    y = np.zeros(N); pon(y, x, s['ini']); L.append((s, y)); e += y
V = rms(banda(v)); E = rms(banda(e)); ref = np.percentile(V[V > 1e-3], 60) if (V > 1e-3).any() else 10 ** (-24 / 20)
print('voz (nivel medio):', round(20 * np.log10(ref), 1), 'dB · frases sin grabar:', [(round(a, 1), round(b, 1)) for a, b in H]); n = 0
for i in range(len(V)):
    t = i / 10; hueco = any(a <= t < b - .1 for a, b in H); q = ref if hueco else V[i]
    if q > ref * .35:
        d = 20 * np.log10(q / E[i])
        if d < m:
            n += 1; r = sorted(((rms(banda(y[i * h:(i + 1) * h + h]))[0], s['archivo'].split('sfx-')[1][:-4], round(s['ini'], 2)) for s, y in L), reverse=True)[:2]
            print(f'{t:5.1f} s {"(sin grabar)" if hueco else ""} voz {d:+5.1f} dB ·', ', '.join(f'{k} ({a})' for g, k, a in r if g > 1e-4))
print(n, 'décimas por debajo de', m, 'dB')
