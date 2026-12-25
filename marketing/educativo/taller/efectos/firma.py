# Efectos propios (sintetizados) del Reel del boli → firma/sfx/*.wav (después se copian a cache-voz/sfx-fir-*.wav)
import os, wave, numpy as np
SR = 44100; rng = np.random.default_rng(29); D = '/tmp/claude-0/s/026694574786/scratchpad/firma/sfx'; os.makedirs(D, exist_ok=True)
def g(n, x, pico=0.9):
    x = x / (np.max(np.abs(x)) + 1e-9) * pico
    with wave.open(f'{D}/{n}.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
def T(d): return np.arange(int(d * SR)) / SR
def ruido(d): return rng.standard_normal(int(d * SR))
def banda(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (lo / np.maximum(f, 1)) ** 6) * 1 / (1 + (f / hi) ** 6); return np.fft.irfft(X, len(x))
def metal(d, fs, caidas, amps): t = T(d); return sum(a * np.sin(2 * np.pi * f * t + i) * np.exp(-t * c) for i, (f, c, a) in enumerate(zip(fs, caidas, amps)))
def suma(total, x, ini, vol=1):
    a = int(ini * SR); b = min(len(total), a + len(x))
    if b > a: total[a:b] += x[:b - a] * vol
    return total
def barre(f): return np.sin(2 * np.pi * np.cumsum(f) / SR)
def V(d): return np.zeros(int(d * SR))
def eco(x, d=0.35, vol=0.18):
    r = V(len(x) / SR + d); suma(r, x, 0); h = banda(ruido(d), 300, 5200) * np.exp(-T(d) * 13); k = np.fft.irfft(np.fft.rfft(x, len(r)) * np.fft.rfft(h, len(r)), len(r)); return r + vol * k / (np.max(np.abs(k)) + 1e-9) * np.max(np.abs(x))
# el boli se clava: golpe seco en la madera y regla que vibra («¡toc… boi-oi-oing!»)
x = V(1.0); t = T(.3); suma(x, barre(62 + 190 * np.exp(-t * 42)) * np.exp(-t * 17), 0, 1.5); suma(x, banda(ruido(.05), 300, 5200) * np.exp(-T(.05) * 90), 0, 1.2); suma(x, metal(.12, [410, 930, 1610], [40, 55, 80], [1, .6, .4]), 0, .8)
d = .86; t = T(d); f = 148 * (1 + .34 * np.exp(-t * 3.6) * np.sin(2 * np.pi * 12.5 * t)); am = .55 + .45 * np.cos(2 * np.pi * 12.5 * t); suma(x, sum(barre(f * h) / h ** 1.15 for h in range(1, 9)) * am * np.minimum(1, t / .004) * np.exp(-t * 4.3), .03, .42); g('clava', x, .92)
# silbido de caída: corto (arranque) y largo (final del bucle)
for n, d in [('cae', .15), ('cae2', .5)]: t = T(d); fr = 2100 * (1 - .52 * (t / d) ** 1.3); g(n, (barre(fr) + .2 * barre(2 * fr) + .12 * banda(ruido(d), 1200, 6000)) * np.minimum(1, t / .012) * (.25 + .75 * t / d), .5)
# esposas: carraca, clac y clac; el primer cierre cae en 0,12 s
x = V(.95)
for i in range(7): b = rng.uniform(3000, 3700); suma(x, metal(.03, [b, b * 1.6, b * 2.3], [160, 190, 240], [1, .7, .4]), .016 * i, .42 + .05 * i)
for a, v in [(.12, 1.), (.205, .85)]: suma(x, banda(ruido(.03), 900, 9000) * np.exp(-T(.03) * 150), a, 1.0 * v); suma(x, metal(.36, [1780, 2710, 4120, 5980, 7600], [17, 22, 30, 42, 55], [1, .8, .6, .4, .25]), a, .75 * v); t = T(.1); suma(x, barre(150 + 170 * np.exp(-t * 60)) * np.exp(-t * 38), a, 1.2 * v)
for i in range(9): b = rng.uniform(2600, 5600); suma(x, metal(.14, [b, b * 1.41, b * 2.2], [30, 38, 50], [1, .6, .4]), .3 + .05 * i + .02 * rng.random(), .24 * (1 - .09 * i))
g('esposas', x, .92)
# sirena lejana, dos tonos
x = V(1.5)
for i in range(4): d = .34; t = T(d); f = [446, 594][i % 2]; e = np.minimum(1, t / .02) * np.minimum(1, (d - t) / .03); suma(x, sum(np.sin(2 * np.pi * f * h * t) / h ** 1.25 for h in range(1, 8)) * e, .02 + .34 * i, .8)
x = banda(x, 300, 2600); n = len(x); x *= np.minimum(1, np.arange(n) / (.1 * SR)) * np.minimum(1, (n - np.arange(n)) / (.45 * SR)); g('sirena', eco(x, .4, .35), .6)
# palmadita en la chaqueta
x = V(.16); t = T(.14); suma(x, barre(96 + 70 * np.exp(-t * 50)) * np.exp(-t * 30), 0, 1.3); suma(x, banda(ruido(.06), 250, 1700) * np.exp(-T(.06) * 60), 0, .9); g('palmada', x, .8)
# chillido del boli
d = .24; t = T(d); u = t / d; f = 560 + 620 * np.sin(np.pi * np.minimum(1, u * 1.15)) ** 1.2; y = sum(barre(f * h) / h * (1 + 2.2 * np.exp(-((h * 820 - 2500) / 900.) ** 2)) for h in range(1, 7)) * np.minimum(1, t / .012) * np.minimum(1, (d - t) / .05) * (1 + .2 * np.sin(2 * np.pi * 31 * t)); g('chillido', y, .55)
# la firma: roce del boli en el papel, trazo a trazo, y rúbrica larga
d = 1.75; x = V(d); a = .02
while a < 1.12: k = rng.uniform(.07, .14); t = T(k); suma(x, banda(ruido(k), rng.uniform(1500, 2300), rng.uniform(5200, 8200)) * np.sin(np.pi * t / k) ** .7, a, rng.uniform(.55, 1)); a += k * .92
t = T(.42); suma(x, banda(ruido(.42), 1700, 7400) * np.sin(np.pi * np.minimum(1, t / .42)) ** .6 * (1 + .3 * t / .42), 1.14, 1.05); suma(x, banda(ruido(.02), 700, 5000) * np.exp(-T(.02) * 180), 1.56, 1.6); g('firma', x, .55)
# silbido despreocupado (melodía propia)
x = V(1.75); a = .03
for f0, d in [(1174.7, .17), (1318.5, .13), (1480, .17), (1760, .34), (1480, .15), (1568, .15), (1174.7, .42)]:
    t = T(d + .03); f = f0 * (1 + .012 * np.sin(2 * np.pi * 6.2 * t)) * (1 - .05 * np.exp(-t * 60)); suma(x, (barre(f) + .06 * barre(2 * f) + .1 * banda(ruido(d + .03), f0 * .8, f0 * 1.6)) * np.minimum(1, t / .025) * np.minimum(1, (d + .03 - t) / .04), a, .9); a += d
g('silbido', x, .5)
# tetera que va a estallar y tapón que salta con vapor
d = 1.05; t = T(d); u = t / d; f = 760 + 1500 * u ** 1.5; g('tetera', (barre(f) + .45 * barre(1.503 * f) + .35 * banda(ruido(d), 1500, 6500)) * (.62 + .38 * np.sin(2 * np.pi * np.cumsum(14 + 22 * u) / SR)) * np.minimum(1, t / .08) * (.15 + .85 * u ** 1.4), .5)
x = V(.85); t = T(.09); suma(x, barre(330 + 760 * (t / .09)) * np.minimum(1, t / .002) * np.exp(-t * 34), 0, 1.4); suma(x, banda(ruido(.012), 700, 9000), 0, 1.1); d = .72; t = T(d); suma(x, banda(ruido(d), 1900, 9500) * np.minimum(1, t / .02) * np.exp(-t * 5.2) * (1 + .25 * np.sin(2 * np.pi * 24 * t)), .03, .62); g('tapon', x, .8)
# nueve hojas de calendario
x = V(1.6)
for i in range(9): d = .1; t = T(d); suma(x, banda(ruido(d), 1300, 8500) * np.sin(np.pi * t / d) ** 1.2, .145 * i, .6 + .04 * i); suma(x, banda(ruido(.016), 700, 4600) * np.exp(-T(.016) * 220), .145 * i + .085, .95)
g('hojas', x, .65)
# mazo del juez: madera contra madera, en una sala grande
x = V(.4); t = T(.3); suma(x, barre(84 + 150 * np.exp(-t * 46)) * np.exp(-t * 15), 0, 1.5); suma(x, metal(.24, [392, 905, 1490, 2380], [26, 36, 52, 75], [1, .8, .5, .3]), 0, 1.1); suma(x, banda(ruido(.02), 700, 7000) * np.exp(-T(.02) * 190), 0, 1.0); g('mazo', eco(x, .7, .42), .92)
# tres avisos, cada uno un poco más arriba
for n, (a, b) in enumerate([(1318.5, 1760), (1480, 1975.5), (1760, 2349.3)]): x = V(.62); [suma(x, metal(.5, [f, 2 * f, 3.01 * f], [9, 15, 24], [1, .3, .12]) * np.minimum(1, T(.5) / .003), k, 1) for f, k in [(a, 0), (b, .075)]]; g(f'plin{n + 1}', x, .6)
# campanilla de la puerta de la tienda
x = V(1.0); [suma(x, metal(.8, [f, f * 2.76, f * 5.4], [5, 9, 15], [1, .4, .2]) * np.minimum(1, T(.8) / .003), a, 1) for f, a in [(1244.5, 0), (987.8, .19)]]; g('puerta', x, .5)
# la firma se enciende: acorde que se abre con destellos
x = V(1.5); d = 1.1; t = T(d); e = np.minimum(1, t / .05) * np.exp(-t * 2.4)
for f in [293.7, 440, 587.3, 740, 880]: suma(x, sum(barre(f * (1 + .002 * k) * np.ones(len(t))) for k in (-1, 0, 1)) * e, 0, .16)
for i, s_ in enumerate([0, 4, 7, 12, 16, 19, 24]): f = 587.3 * 2 ** (s_ / 12); suma(x, metal(.8, [f, 2 * f, 3 * f], [5, 9, 14], [1, .35, .15]) * np.minimum(1, T(.8) / .003), .035 * i, .5)
g('oro', x, .7)
# el saco se parte: clavada, tela que se rasga y monedas
x = V(1.3); t = T(.3); suma(x, barre(58 + 170 * np.exp(-t * 36)) * np.exp(-t * 14), 0, 1.6); suma(x, banda(ruido(.04), 300, 6000) * np.exp(-T(.04) * 90), 0, 1.2); d = .2; t = T(d); suma(x, banda(ruido(d), 900, 6500) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 78 * t))) * np.exp(-t * 9), .02, .75)
for i in range(26): b = rng.uniform(2700, 5600); suma(x, metal(.22, [b, b * 1.48, b * 2.3], [20, 27, 38], [1, .6, .35]), .06 + .85 * rng.random() ** 1.4, rng.uniform(.12, .4))
g('parte', x, .92)
print(sorted(os.listdir(D)))
