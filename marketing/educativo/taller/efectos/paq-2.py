# Efectos nuevos para el Reel inglés: bolígrafo que escribe, hielo que se forma y disparo de captura → paq/sfx/*.wav
import os, wave, numpy as np
SR = 44100; rng = np.random.default_rng(41); D = '/tmp/claude-0/s/026694574786/scratchpad/paq/sfx'; os.makedirs(D, exist_ok=True)
def g(n, x, pico=0.9):
    x = x / (np.max(np.abs(x)) + 1e-9) * pico
    with wave.open(f'{D}/{n}.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
def T(d): return np.arange(int(d * SR)) / SR
def ruido(d): return rng.standard_normal(int(d * SR))
def banda(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (lo / np.maximum(f, 1)) ** 6) * 1 / (1 + (f / hi) ** 6); return np.fft.irfft(X, len(x))
def metal(d, fs, caidas, amps): t = T(d); return sum(a * np.sin(2 * np.pi * f * t + i) * np.exp(-t * c) for i, (f, c, a) in enumerate(zip(fs, caidas, amps)))
def suma(total, x, ini, vol=1):
    a = int(ini * SR); b = min(len(total), a + len(x)); total[a:b] += x[:b - a] * vol; return total
# bolígrafo: trazos cortos y seguidos sobre papel
x = np.zeros(int(3.2 * SR)); p = 0.0
while p < 3.05:
    d = rng.uniform(0.035, 0.085); e = np.sin(np.pi * np.minimum(1, T(d) / d)) ** 0.7; f0 = rng.uniform(1500, 2600)
    suma(x, banda(ruido(d), f0, f0 * 2.6) * e, p, rng.uniform(.45, 1)); p += d + rng.uniform(0.004, 0.03)
g('lapiz', x, .7)
# hielo: crujido que crece, golpe y campanitas de cristal
x = np.zeros(int(1.3 * SR)); t = T(0.32)
for i in range(44): suma(x, banda(ruido(0.012), 1800, 9000) * np.exp(-T(0.012) * 260), 0.0 + 0.3 * rng.random() ** 0.7, rng.uniform(.15, .75))
suma(x, np.sin(2 * np.pi * np.cumsum(60 + 150 * np.exp(-t * 34)) / SR) * np.exp(-t * 12), 0.0, 1.0)
suma(x, banda(ruido(0.07), 900, 9000) * np.exp(-T(0.07) * 70), 0.0, 1.2)
for i, (f, a) in enumerate([(2093, .03), (2637, .09), (3136, .15), (3951, .22), (2793, .31), (4699, .4)]): suma(x, metal(0.7, [f, f * 2.76, f * 5.4], [7, 12, 20], [1, .3, .12]), a, 0.26)
g('hielo', x)
# captura: disparo de cámara (dos clics) y brillo corto
x = np.zeros(int(0.5 * SR))
suma(x, banda(ruido(0.03), 1200, 7000) * np.exp(-T(0.03) * 150), 0, 1); suma(x, metal(0.06, [420, 910], [70, 90], [1, .6]), 0, .8)
suma(x, banda(ruido(0.04), 700, 5200) * np.exp(-T(0.04) * 120), 0.075, .9); suma(x, metal(0.07, [300, 660], [60, 80], [1, .6]), 0.075, .8)
suma(x, metal(0.3, [1568, 3136], [14, 22], [1, .4]), 0.11, .22)
g('foto', x, .85)
print(sorted(os.listdir(D)))
