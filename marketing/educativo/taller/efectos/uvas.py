# Efectos propios (sintetizados) del Reel de las doce uvas → uvas/sfx/*.wav (después se copian a cache-voz/sfx-uva-*.wav)
import wave, numpy as np
SR = 44100; rng = np.random.default_rng(77); D = '/tmp/claude-0/s/026694574786/scratchpad/uvas/sfx'
def g(n, x, pico=0.9):
    x = x / (np.max(np.abs(x)) + 1e-9) * pico
    with wave.open(f'{D}/{n}.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
    print(n, round(len(x) / SR, 2), end=' · ')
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
def eco(x, d=0.5, vol=0.25):
    r = V(len(x) / SR + d); suma(r, x, 0); h = banda(ruido(d), 250, 4800) * np.exp(-T(d) * 9); k = np.fft.irfft(np.fft.rfft(x, len(r) * 2) * np.fft.rfft(h, len(r) * 2), len(r) * 2)[:len(r)]; return r + vol * k / (np.max(np.abs(k)) + 1e-9) * np.max(np.abs(x))
def env(t, a, d): return np.minimum(1, t / a) * np.exp(-np.maximum(0, t - a) * d)
def formante(fuente, F):   # voz de juguete: fuente con armónicos y tres formantes
    return sum(a * banda(fuente, f * .86, f * 1.16) for f, a in F)
def sierra(f): ph = np.cumsum(f) / SR; return 2 * (ph % 1) - 1

# campanadas: una por mes, subiendo por la escala (do mayor pentatónica); cortas, para no pisar la voz
N = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 24]
for i, n in enumerate(N):
    f = 261.6 * 2 ** (n / 12); d = 1.5 if i == 11 else 1.05; t = T(d); b = metal(d, [f * .5, f, f * 1.19, f * 1.5, f * 2, f * 2.74, f * 4.1], [2.4, 3.2, 4.4, 5, 6, 9, 14], [.42, 1, .32, .22, .4, .22, .12]) * np.minimum(1, t / .003); b += .25 * banda(ruido(d), 1500, 6000) * np.exp(-t * 90); g(f'dong{i}', eco(b * np.minimum(1, (d - t) / .2), .5, .22), .7)
# coro de doce uvas que gritan bajito «¡iiih!»
x = V(.75)
for i in range(12):
    d = .34 + .1 * rng.random(); t = T(d); f0 = (560 + 420 * rng.random()) * (1 + .35 * np.exp(-t * 14) - .18 * t / d) * (1 + .03 * np.sin(2 * np.pi * (9 + 4 * rng.random()) * t)); suma(x, formante(sierra(f0), [(420, .6), (2500, .8), (3300, .5)]) * np.minimum(1, t / .015) * np.minimum(1, (d - t) / .1), .02 * i * rng.random() * 2, .3)
g('coro', eco(x, .3, .2), .7)
# tijeras: chas metálico
x = V(.3); t = T(.12); suma(x, banda(ruido(.12), 2500, 9000) * np.minimum(1, t / .05) * np.exp(-np.maximum(0, t - .05) * 60), 0, .5); suma(x, metal(.2, [3150, 4720, 6900], [26, 30, 40], [1, .7, .5]) + 1.4 * banda(ruido(.2), 1800, 8000) * np.exp(-T(.2) * 70), .055, 1); g('snip', x, .8)
# lluvia sobre el paraguas
d = 3.6; t = T(d); x = .35 * banda(ruido(d), 900, 7000)
for i in range(170): q = .02 + .02 * rng.random(); u = T(q); suma(x, np.sin(2 * np.pi * (700 + 1500 * rng.random()) * u * (1 + 3 * u)) * np.exp(-u * 160), rng.random() * (d - .1), .35 + .5 * rng.random())
g('lluvia', x * np.minimum(1, t / .08) * np.minimum(1, (d - t) / .3), .5)
# el viento da la vuelta al paraguas: ráfaga y «¡flop!»
d = .7; t = T(d); r = np.sin(np.pi * np.minimum(1, t / .5)) ** 2; x = banda(ruido(d), 300, 2600) * r * (.6 + .4 * np.sin(2 * np.pi * 5 * t)); suma(x, barre(np.linspace(330, 95, int(.16 * SR))) * np.exp(-T(.16) * 16) + .8 * banda(ruido(.16), 400, 5000) * np.exp(-T(.16) * 45), .1, 1.3); g('flop', x, .85)
# se cala: chof
d = .55; t = T(d); x = banda(ruido(d), 250, 3800) * np.exp(-t * 13) * np.minimum(1, t / .004)
for i in range(9): u = T(.05); suma(x, np.sin(2 * np.pi * (500 + 900 * rng.random()) * u * (1 + 5 * u)) * np.exp(-u * 70), .08 + .4 * rng.random(), .4)
g('chof', x, .8)
# zumbido de la bombilla, y se desinfla al bajar la potencia
d = 2.4; t = T(d); x = (sierra(np.full(len(t), 100.)) * .5 + np.sin(2 * np.pi * 200 * t) + .5 * np.sin(2 * np.pi * 400 * t)) * (.8 + .2 * np.sin(2 * np.pi * 13 * t)); g('zumba', banda(x, 90, 2600) * np.minimum(1, t / .06) * np.minimum(1, (d - t) / .08), .45)
d = .62; t = T(d); f = 420 * np.exp(-t * 3.4) + 90; x = (np.sin(2 * np.pi * np.cumsum(f) / SR) + .4 * sierra(f)) * np.minimum(1, t / .01) * np.minimum(1, (d - t) / .12)
for i in range(6): suma(x, banda(ruido(.02), 1500, 7000) * np.exp(-T(.02) * 220), .065 * i, 1.4)
g('baja', banda(x, 80, 5000), .75)
# la lengua del banco: rollo de papel que se desenrolla a toda prisa
d = 1.1; t = T(d); x = .5 * banda(ruido(d), 1200, 7500) * np.minimum(1, t / .05) * np.minimum(1, (d - t) / .25); p = 0
while p < d - .05: suma(x, banda(ruido(.02), 900, 6000) * np.exp(-T(.02) * 200), p, 1.5); p += .055 - .03 * min(1, p / .5)
g('rollo', x, .7)
# kárate: «¡ja!» de juguete
d = .3; t = T(d); f0 = 430 * (1 + .5 * np.exp(-t * 18) - .35 * t / d); g('kiai', eco(formante(sierra(f0) + .5 * banda(ruido(d), 800, 5000), [(880, 1), (1450, .8), (2900, .4)]) * np.minimum(1, t / .012) * np.minimum(1, (d - t) / .12), .2, .15), .8)
# burbujas de la aleta que se hunde
x = V(.8)
for i in range(14): q = .06 + .05 * rng.random(); u = T(q); f = (240 + 300 * rng.random()) * (1 + 7 * u); suma(x, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * u / q), .68 * (i / 14) ** .9, .5 + .5 * rng.random())
g('burbujas', x, .7)
# cohete y palmera
d = 1.7; t = T(d); x = V(d); u = T(.32); suma(x, np.sin(2 * np.pi * np.cumsum(700 + 1500 * u / .32) / SR) * np.sin(np.pi * u / .32) ** 1.5, 0, .22); u = T(1.2); suma(x, (banda(ruido(1.2), 60, 900) * np.exp(-u * 7) + .5 * np.sin(2 * np.pi * (70 + 60 * np.exp(-u * 20)) * u) * np.exp(-u * 8)) * np.minimum(1, u / .003), .33, 1.2)
for i in range(60): q = T(.012); suma(x, banda(ruido(.012), 2500, 11000) * np.exp(-q * 300), .5 + 1.0 * rng.random() ** 1.3, .35 * rng.random())
g('cohete', eco(x, .4, .3), .8)
print()
