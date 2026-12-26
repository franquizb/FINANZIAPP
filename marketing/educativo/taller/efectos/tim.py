# Lecho musical con el silencio del cajón: lecho.py <spec.json> <g0> <g1> → cache-voz/sfx-tim-lecho.wav (misma música y misma bajada bajo la voz que mezcla.py, pero callada entre g0 y g1)
import json, sys, wave, subprocess, os, numpy as np
S = json.load(open(sys.argv[1])); g0, g1 = float(sys.argv[2]), float(sys.argv[3]); SR = 44100; ED = '/home/user/finanziapp/marketing/educativo/'; tmp = os.path.dirname(sys.argv[1]) + '/musica.wav'; n = int(round(S['total'] * SR))
subprocess.run(['python3', ED + 'musica.py', str(S['total']), tmp], check=True)
def lee(f):
    w = wave.open(f); x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float) / 32768; return x.reshape(-1, w.getnchannels()).mean(1), w.getframerate()
m, _ = lee(tmp); m = np.pad(m, (0, max(0, n - len(m))))[:n]; a = np.zeros(n)
for f in S['frases']: x, sr = lee(f['archivo']); i = int(f['ini'] * SR); a[i:i + int(len(x) * SR / sr)] = 1
g = np.where(a > 0, .22, .75); k = int(.35 * SR); s = np.concatenate([[0.], np.cumsum(np.pad(g, (k, k), mode='edge'))]); h = k + (k - 1) // 2 + 1; g = (s[h:h + n] - s[h - k:h - k + n]) / k
t = np.arange(n) / SR; hueco = np.interp(t, [0, g0 - .5, g0, g1, g1 + .3, 1e3], [1, 1, 0, 0, 1, 1]); y = m * g * hueco
with wave.open(ED + 'cache-voz/sfx-tim-lecho.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes())
print('lecho', round(n / SR, 2), 's · callado de', g0, 'a', g1, '· pico', round(np.max(np.abs(y)), 3))
