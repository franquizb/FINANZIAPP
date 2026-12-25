# Efectos sintetizados de los Reels de la cena de Navidad → cena/sfx/*.wav (después se copian a cache-voz/ como sfx-cena-*.wav)
import os, wave, numpy as np
SR = 44100; rng = np.random.default_rng(77); D = '/tmp/claude-0/s/026694574786/scratchpad/cena/sfx'; os.makedirs(D, exist_ok=True)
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
def sordo(d, f0, f1, k, c): t = T(d); return np.sin(2 * np.pi * np.cumsum(f0 + f1 * np.exp(-t * k)) / SR) * np.exp(-t * c)
# despertador de campanas: martillo rápido entre dos campanas
x = np.zeros(int(1.15 * SR)); p = 0.0; i = 0
while p < 0.66:
    b = 1480 if i % 2 else 1610; v = 0.8 + 0.2 * rng.random()
    suma(x, metal(0.34, [b, b * 1.51, b * 2.42, b * 3.63, b * 5.1], [11, 14, 19, 28, 40], [1, .62, .5, .3, .16]), p, v)
    suma(x, banda(ruido(0.008), 2200, 9000) * np.exp(-T(0.008) * 400), p, .5); p += 0.036; i += 1
g('timbre', x, .8)
# copas que brindan: tres choques de cristal
x = np.zeros(int(1.2 * SR))
for a, b, v in [(0, 2350, 1), (0.055, 2790, .8), (0.13, 3140, .6)]:
    suma(x, metal(0.95, [b, b * 1.49, b * 2.31, b * 3.2], [5.5, 8, 12, 18], [1, .5, .34, .2]), a, v); suma(x, banda(ruido(0.006), 3000, 12000) * np.exp(-T(0.006) * 500), a, .7 * v)
g('copas', x, .72)
# vajilla que salta: golpe en la mesa y platos y cubiertos que rebotan
x = np.zeros(int(1.0 * SR)); suma(x, sordo(0.4, 52, 130, 30, 11), 0, 1.5); suma(x, banda(ruido(0.09), 180, 2600) * np.exp(-T(0.09) * 48), 0, .9)
for i in range(30):
    a = 0.02 + 0.62 * rng.random() ** 1.5; b = rng.uniform(1250, 2500) if i % 3 else rng.uniform(3300, 5200); c = 34 if i % 3 else 22
    suma(x, metal(0.22, [b, b * 1.63, b * 2.74], [c, c * 1.3, c * 1.8], [1, .55, .32]), a, rng.uniform(.14, .5) * (1 - .6 * a)); suma(x, banda(ruido(0.005), 1500, 9000) * np.exp(-T(0.005) * 500), a, .25)
g('platos', x)
# mazo: madera contra madera, seco y con cuerpo
x = np.zeros(int(0.62 * SR)); suma(x, sordo(0.3, 118, 210, 60, 20), 0, 1.3); suma(x, metal(0.2, [392, 655, 1040, 1590], [30, 38, 55, 80], [1, .7, .45, .25]), 0, .8); suma(x, banda(ruido(0.03), 500, 5200) * np.exp(-T(0.03) * 150), 0, 1.1)
suma(x, x[:int(.22 * SR)].copy(), 0.105, .22); g('mazo', x)
# resorte: sale disparada hacia arriba
t = T(0.62); f = 170 + 760 * (t / .62) ** .62 + 46 * np.sin(2 * np.pi * 17 * t) * np.exp(-t * 3); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / .012) * np.exp(-t * 4.6) * .8 + .3 * np.sin(4 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7) + .55 * banda(ruido(.62), 700, 6500) * np.minimum(1, t / .05) * np.exp(-t * 6.5); g('resorte', x, .8)
# regalo que se abre: tapón, papel y destello
x = np.zeros(int(1.1 * SR)); suma(x, sordo(0.12, 240, 520, 45, 34), 0, 1.2); suma(x, banda(ruido(0.16), 900, 8000) * np.exp(-T(0.16) * 20), 0.01, .55)
for i, (q, a) in enumerate([(1318.5, .05), (1661.2, .1), (1975.5, .15), (2637, .2), (3322, .26)]): suma(x, metal(0.75, [q, q * 2, q * 3.01], [6.5, 10, 16], [1, .3, .12]), a, .42)
g('regalo', x, .8)
# reloj: ocho tics que suben (una hora detrás de otra)
x = np.zeros(int(0.62 * SR))
for i in range(8):
    b = 1250 * 2 ** (i / 12 * 1.4); suma(x, banda(ruido(0.006), 1500, 9000) * np.exp(-T(0.006) * 420), i * .045, .8); suma(x, metal(0.12, [b, b * 2.2], [42, 60], [1, .35]), i * .045, .6 + .05 * i)
g('ocho', x, .62)
# tela que cae (gorro en la silla)
t = T(0.24); x = banda(ruido(.24), 160, 1500) * np.exp(-t * 26) + .7 * sordo(.24, 88, 60, 30, 22); g('gorro', x, .7)
# crujido y rotura de madera (la mesa que se parte)
x = np.zeros(int(1.1 * SR)); suma(x, sordo(0.5, 44, 120, 26, 8), 0, 1.6); suma(x, banda(ruido(0.12), 200, 3800) * np.exp(-T(0.12) * 34), 0, 1.3)
for i in range(26): a = .5 * rng.random() ** 1.7; b = rng.uniform(260, 900); suma(x, metal(0.09, [b, b * 1.7, b * 2.9], [60, 80, 110], [1, .6, .4]), a, rng.uniform(.2, .8) * (1 - a)); suma(x, banda(ruido(0.014), 700, 6000) * np.exp(-T(0.014) * 230), a, rng.uniform(.2, .7))
g('madera', x)
# medalla que se rompe: campanazo roto y trozos
x = np.zeros(int(1.3 * SR)); suma(x, metal(0.9, [523, 1046 * 1.03, 1750, 2690, 3900], [7, 9, 13, 18, 26], [1, .8, .55, .4, .25]), 0, 1); suma(x, banda(ruido(.05), 900, 9000) * np.exp(-T(.05) * 80), 0, 1.3); suma(x, sordo(.3, 58, 120, 30, 11), 0, 1.3)
for i in range(18): b = rng.uniform(1900, 4600); suma(x, metal(0.2, [b, b * 1.47, b * 2.2], [26, 34, 44], [1, .5, .3]), .06 + .7 * rng.random() ** 1.3, rng.uniform(.12, .42))
g('medalla', x)
print(sorted(os.listdir(D)))
