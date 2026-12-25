# Qué efectos marcan los picos de la mezcla: python picos.py <spec.json>
import json, sys, wave, numpy as np
S = json.load(open(sys.argv[1])); SR = 44100; N = int(S['total'] * SR) + SR
def lee(f):
    w = wave.open(f); x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float) / 32768
    if w.getnchannels() == 2: x = x.reshape(-1, 2).mean(1)
    if w.getframerate() != SR: n = int(len(x) * SR / w.getframerate()); x = np.interp(np.linspace(0, len(x) - 1, n), np.arange(len(x)), x)
    return x
v = np.zeros(N); e = np.zeros(N); L = []
for f in S['frases']: x = lee(f['archivo']); a = int(f['ini'] * SR); b = min(N, a + len(x)); v[a:b] += x[:b - a]
for s in S['sonidos']:
    x = lee(s['archivo']) * s.get('vol', .3)
    if s.get('fin') is not None: x = x[:max(1, int((s['fin'] - s['ini']) * SR))]
    a = int(s['ini'] * SR); b = min(N, a + len(x)); y = x[:b - a]; e[a:b] += y; L.append((a, b, s['archivo'].split('sfx-')[1][:-4], y))
m = v + e; h = int(.05 * SR); p = np.array([np.abs(m[i * h:(i + 1) * h]).max() for i in range(N // h)]); print('pico de la voz sola: %.2f · de la mezcla: %.2f' % (np.abs(v).max(), np.abs(m).max()))
for i in np.argsort(-p)[:12]:
    q = sorted(((np.abs(y[max(0, i * h - a):max(0, (i + 1) * h - a)]).max() if (i + 1) * h > a and i * h < b else 0, n) for a, b, n, y in L), reverse=True)[:2]; print('%6.2f s  %.2f  voz %.2f · %s' % (i * .05, p[i], np.abs(v[i * h:(i + 1) * h]).max(), ', '.join('%s %.2f' % (n, x) for x, n in q if x > .02)))
