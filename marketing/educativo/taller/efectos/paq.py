# Efectos propios (sintetizados) de los Reels del paquete → paq/sfx/*.wav (después se copian a cache-voz/ con nombre nuevo)
import os, wave, numpy as np
SR = 44100; rng = np.random.default_rng(23); D = '/tmp/claude-0/s/026694574786/scratchpad/paq/sfx'; os.makedirs(D, exist_ok=True)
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
# tirón: chasquido seco de la cinta y silbido que sube
x = np.zeros(int(0.62 * SR)); t = T(0.5); f = 260 + 1900 * (t / .5) ** 0.7
suma(x, banda(ruido(0.05), 500, 6000) * np.exp(-T(0.05) * 90), 0.03, 1.0)
suma(x, np.sin(2 * np.pi * np.cumsum(70 + 130 * np.exp(-T(0.2) * 30)) / SR) * np.exp(-T(0.2) * 16), 0.03, 1.0)
suma(x, banda(ruido(0.5), 600, 7000) * np.minimum(1, t / .03) * np.exp(-t * 7), 0.045, 0.75)
suma(x, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / .02) * np.exp(-t * 8), 0.045, 0.42)
g('tiron', x)
# aviso del móvil: dos notas de cristal
x = np.zeros(int(0.8 * SR))
for i, (fq, a) in enumerate([(1174.7, 0), (1760, 0.085)]): suma(x, metal(0.6, [fq, fq * 2, fq * 3.01], [8, 12, 18], [1, .35, .14]) * np.minimum(1, T(0.6) / .003), a, 1)
g('aviso', x, .7)
# caja de cartón que cae
t = T(0.42); x = np.sin(2 * np.pi * np.cumsum(62 + 90 * np.exp(-t * 34)) / SR) * np.exp(-t * 13) + .75 * banda(ruido(.42), 140, 1300) * np.exp(-t * 30) + .25 * banda(ruido(.42), 1500, 5200) * np.exp(-t * 70)
y = np.zeros(int(0.6 * SR)); suma(y, x, 0); suma(y, x[:int(.2 * SR)], 0.125, 0.3); g('caja', y)
# cadena que se tensa: eslabones
x = np.zeros(int(0.8 * SR)); p = 0.0
while p < 0.42:
    b = rng.uniform(1500, 3300); suma(x, metal(0.2, [b, b * 1.42, b * 2.17], [34, 40, 52], [1, .7, .5]), p, rng.uniform(.3, 1)); p += rng.uniform(0.022, 0.06)
g('cadena', x, .75)
# cadena que se rompe: golpe metálico y eslabones que saltan
x = np.zeros(int(1.2 * SR)); suma(x, metal(0.8, [640, 1130, 1870, 2950, 4100], [8, 10, 13, 18, 26], [1, .8, .6, .45, .3]), 0, 1); suma(x, banda(ruido(.05), 800, 8000) * np.exp(-T(.05) * 80), 0, 1.4)
t = T(0.3); suma(x, np.sin(2 * np.pi * np.cumsum(55 + 120 * np.exp(-t * 30)) / SR) * np.exp(-t * 11), 0, 1.6)
for i in range(16): b = rng.uniform(1700, 3900); suma(x, metal(0.16, [b, b * 1.5, b * 2.3], [36, 42, 50], [1, .6, .4]), 0.09 + 0.6 * rng.random() ** 1.2, rng.uniform(.15, .55))
g('rompe', x)
# hoja de papel que se pasa
t = T(0.26); x = banda(ruido(0.26), 1400, 9000) * (np.sin(np.pi * np.minimum(1, t / .26)) ** 1.2) * (0.55 + 0.45 * np.sin(2 * np.pi * 38 * t) ** 2); suma(x, banda(ruido(.03), 900, 6000) * np.exp(-T(.03) * 130), 0.2, .9); g('papel', x, .75)
print(sorted(os.listdir(D)))
