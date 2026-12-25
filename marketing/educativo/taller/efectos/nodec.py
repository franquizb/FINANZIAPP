# Efectos propios (sintetizados) de es-no-tires-decimo → nodec/sfx/*.wav
import os, wave, numpy as np
SR = 44100; rng = np.random.default_rng(11); D = '/tmp/claude-0/s/026694574786/scratchpad/nodec/sfx'; os.makedirs(D, exist_ok=True)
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
# golpe grave (impacto): para sellos y cifras que caen
t = T(0.55); golpe = np.sin(2 * np.pi * np.cumsum(46 + 120 * np.exp(-t * 26)) / SR) * np.exp(-t * 8.5) + 0.5 * banda(ruido(0.55), 180, 2600) * np.exp(-t * 34)
g('golpe', golpe)
# tapa metálica del cubo que se cierra de golpe
tapa = np.zeros(int(0.8 * SR)); suma(tapa, metal(0.8, [212, 337, 511, 783, 1190, 1730, 2410], [9, 10, 12, 14, 18, 24, 30], [1, .8, .7, .55, .4, .3, .22]), 0)
suma(tapa, banda(ruido(0.12), 300, 6000) * np.exp(-T(0.12) * 45), 0, 0.5); suma(tapa, golpe[:int(0.3 * SR)], 0, 1.4)
suma(tapa, metal(0.3, [337, 783, 1730], [22, 26, 30], [1, .7, .4]), 0.085, 0.28); g('tapa', tapa)
# moneda suelta y lluvia de monedas
def moneda(f): return metal(0.42, [f, f * 1.51, f * 2.32, f * 3.1], [11, 14, 18, 24], [1, .7, .5, .3])
uno = moneda(3150); g('moneda', suma(np.zeros(int(0.5 * SR)), uno, 0) , 0.7)
def lluvia(d, n, k): 
    x = np.zeros(int((d + 0.5) * SR))
    for i in range(n): suma(x, moneda(rng.uniform(2500, 4700)), d * (rng.random() ** k), rng.uniform(0.25, 1))
    return x
g('monedas', lluvia(0.95, 34, 1.25), 0.8); g('monedas-muchas', lluvia(2.1, 120, 0.95), 0.8)
# bola de madera contra bola de madera
t = T(0.28); clac = (np.sin(2 * np.pi * 930 * t) * np.exp(-t * 60) + .8 * np.sin(2 * np.pi * 1480 * t) * np.exp(-t * 80) + .5 * np.sin(2 * np.pi * 410 * t) * np.exp(-t * 34)) + .3 * banda(ruido(.28), 800, 5000) * np.exp(-t * 130); g('clac', clac)
# bola que cae en su estante (más grave)
t = T(0.34); g('bola', np.sin(2 * np.pi * np.cumsum(150 + 170 * np.exp(-t * 40)) / SR) * np.exp(-t * 15) + .5 * np.interp(np.arange(len(t)), np.arange(len(clac)), clac, right=0))
# rodillos girando (tictac rápido que frena) y parada seca
rod = np.zeros(int(2.6 * SR)); x = 0
while x < 2.5: suma(rod, banda(ruido(0.02), 1200, 6500) * np.exp(-T(0.02) * 240), x, 0.8); x += 0.036
g('rodillo', rod, 0.6)
par = np.zeros(int(0.5 * SR)); suma(par, metal(0.5, [520, 1040, 1571, 2630], [13, 15, 20, 26], [1, .7, .45, .3]), 0); suma(par, golpe[:int(0.3 * SR)], 0, 1.1); suma(par, banda(ruido(.04), 900, 7000) * np.exp(-T(.04) * 120), 0, .8); g('parada', par)
# subida de tensión (0,55 s) antes de un golpe y barrido corto de aire
t = T(0.6); g('sube', banda(ruido(0.6), 700, 7500) * (t / 0.6) ** 2.6 * 0.8 + np.sin(2 * np.pi * np.cumsum(180 + 900 * (t / .6) ** 2) / SR) * (t / .6) ** 3 * 0.35)
t = T(0.3); g('aire', banda(ruido(0.3), 500, 5200) * np.sin(np.pi * t / 0.3) ** 1.5)
# brillo (la cifra se enciende)
t = T(0.9); br = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * c) * np.minimum(1, t / .004) for f, c, a in [(1318, 5, 1), (1975, 6, .8), (2637, 7, .6), (3951, 9, .3)]); g('brillo', br, .75)
# interruptor (apagón)
t = T(0.4); g('apagon', np.sin(2 * np.pi * np.cumsum(90 * np.exp(-t * 6)) / SR) * np.exp(-t * 7) + .8 * banda(ruido(.4), 1500, 7000) * np.exp(-t * 160))
print(sorted(os.listdir(D)))
