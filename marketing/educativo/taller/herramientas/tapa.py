# ¿Tapan los efectos a la voz? Compara, cada 0,1 s, la energía de la voz y la de los efectos entre 300 y 4.000 Hz
import json, sys, wave, numpy as np
S = json.load(open(sys.argv[1])); SR = 44100; N = int(S['total'] * SR) + SR
def lee(f):
    w = wave.open(f); x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float) / 32768
    if w.getnchannels() == 2: x = x.reshape(-1, 2).mean(1)
    if w.getframerate() != SR: n = int(len(x) * SR / w.getframerate()); x = np.interp(np.linspace(0, len(x) - 1, n), np.arange(len(x)), x)
    return x
def pon(t, x, a): a = int(a * SR); b = min(len(t), a + len(x)); t[a:b] += x[:b - a]
v = np.zeros(N); e = np.zeros(N); L = []
for f in S['frases']: pon(v, lee(f['archivo']), f['ini'])
for s in S['sonidos']:
    x = lee(s['archivo']) * s.get('vol', .3)
    if s.get('fin') is not None: x = x[:max(1, int((s['fin'] - s['ini']) * SR))]
    y = np.zeros(N); pon(y, x, s['ini']); L.append((s, y)); e += y
def banda(x): X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < 300) | (f > 4000)] = 0; return np.fft.irfft(X, len(x))
h = int(.1 * SR); rms = lambda x: np.sqrt(np.add.reduceat(x ** 2, np.arange(0, len(x) - h, h)) / h + 1e-12)
V = rms(banda(v)); Ee = rms(banda(e)); ref = np.percentile(V[V > 1e-3], 60)
print('voz (nivel medio):', round(20 * np.log10(ref), 1), 'dB')
for i in range(len(V)):
    if V[i] > ref * .35:
        d = 20 * np.log10(V[i] / Ee[i])
        if d < float(sys.argv[2]) if len(sys.argv) > 2 else 6:
            r = sorted(((rms(banda(y[i * h:(i + 1) * h + h]))[0], s['archivo'].split('sfx-')[1][:-4]) for s, y in L), reverse=True)[:2]
            print(f'{i / 10:5.1f} s  voz {d:+5.1f} dB sobre los efectos ·', ', '.join(n for q, n in r if q > 1e-4))
