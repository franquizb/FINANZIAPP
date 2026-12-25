# Efectos propios (sintetizados) del Reel de la ayuda por hijo → ayuda/sfx/*.wav (después se copian a cache-voz/sfx-ayu-*.wav)
import wave, numpy as np
SR = 44100; rng = np.random.default_rng(77); D = '/tmp/claude-0/s/026694574786/scratchpad/ayuda/sfx'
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

# aviso de megafonía: tres campanadas blandas con eco de sala
x = V(1.1)
for i, f in enumerate([784, 988, 1319]): suma(x, metal(.75, [f, 2 * f, 3 * f, 4.2 * f], [4.2, 6, 9, 14], [1, .28, .1, .05]) * np.minimum(1, T(.75) / .005), .17 * i, 1)
g('dindon', eco(x, .8, .35), .7)
# puertas correderas: aire a presión y tope
x = V(.55); d = .3; t = T(d); suma(x, banda(ruido(d), 700, 5200) * np.sin(np.pi * np.minimum(1, t / d)) ** .7 * (1 - .4 * t / d), 0, .9); suma(x, barre(180 + 260 * t / d) * np.sin(np.pi * t / d) * .25, 0); t = T(.2); suma(x, barre(90 + 120 * np.exp(-t * 40)) * np.exp(-t * 22), .2, .9); suma(x, banda(ruido(.05), 400, 3200) * np.exp(-T(.05) * 60), .2, .8); g('puertas', x, .75)
# gentío con maletas: ruedas sobre baldosas y pasos que vienen y se van
d = 2.0; t = T(d); r = banda(ruido(d), 120, 1500); tr = .55 + .45 * np.sign(np.sin(2 * np.pi * 19 * t)) * np.exp(-((t * 19) % 1) * 5); x = r * tr * .7
for i in range(17): a = .05 + .112 * i + rng.uniform(-.015, .015); suma(x, banda(ruido(.05), 180, [900, 1700][i % 2]) * np.exp(-T(.05) * 75), a, 2.6 * rng.uniform(.6, 1)); 
for a in (.25, .85, 1.4): suma(x, banda(ruido(.07), 900, 5000) * np.exp(-T(.07) * 50), a, .8)
g('gentio', x * np.sin(np.pi * np.minimum(1, t / d)) ** .6, .75)
# una cruz en el tablero: relé
x = V(.09); suma(x, metal(.08, [1850, 2960, 4400], [60, 80, 110], [1, .6, .4]), 0); suma(x, banda(ruido(.02), 900, 7000) * np.exp(-T(.02) * 190), 0, 1.2); g('rele', x, .6)
# el carrito le pisa el pie: chirrido de goma y golpe
x = V(.62); t = T(.2); suma(x, barre(70 + 130 * np.exp(-t * 36)) * np.exp(-t * 15), 0, 1.2); suma(x, banda(ruido(.12), 250, 3600) * np.exp(-T(.12) * 38), 0, .9); d = .34; t = T(d); f = 1050 + 900 * np.sin(np.pi * t / d) + 45 * np.sin(2 * np.pi * 31 * t); suma(x, (barre(f) + .5 * barre(2 * f) + .25 * barre(3 * f)) * np.sin(np.pi * t / d) ** .6, .05, .5); g('pisa', x, .85)
# «ay» de juguete
d = .42; t = T(d); f0 = 420 + 260 * np.sin(np.pi * np.minimum(1, t / d * 1.1)) ** 1.2 + 14 * np.sin(2 * np.pi * 9 * t); s = sierra(f0); a = np.clip(t / d * 1.6 - .2, 0, 1); x = (1 - a) * formante(s, [(980, 1), (1700, .7), (3100, .35)]) + a * formante(s, [(480, 1), (2700, .8), (3500, .4)]); g('ay', x * np.minimum(1, t / .015) * np.minimum(1, (d - t) / .14), .7)
# se apagan las luces: tres interruptores y un zumbido que se muere
x = V(.75)
for i in range(3): suma(x, metal(.05, [1500 - 200 * i, 2700], [70, 90], [1, .5]), .2 * i, .8); suma(x, banda(ruido(.03), 300, 4200) * np.exp(-T(.03) * 120), .2 * i, 1.1); t = T(.16); suma(x, barre(95 * np.exp(-t * 3)) * np.exp(-t * 18), .2 * i, .8)
g('luces', x, .8)
# trompeta con sordina, triste
x = V(1.15)
for a, d, f0, f1 in [(0, .3, 392, 392), (.32, .75, 370, 330)]:
    t = T(d); f = f0 + (f1 - f0) * (t / d) ** 2 + 5 * np.sin(2 * np.pi * 5.6 * t) * np.minimum(1, t / .2); s = sierra(f); w = .5 + .5 * np.sin(2 * np.pi * (1.4 if d > .4 else 2.6) * t - 1.2); y = banda(s, 300, 900) * (1 - w) + banda(s, 700, 2300) * w; suma(x, y * np.minimum(1, t / .03) * np.minimum(1, (d - t) / .16), a)
g('wah', eco(x, .3, .15), .6)
# arranca la cinta: zumbador y motor con rodillos
d = 2.4; t = T(d); m = banda(sierra(np.full(len(t), 62.)), 40, 420) * .6 + banda(ruido(d), 150, 1200) * (.35 + .25 * np.sin(2 * np.pi * 13 * t)); x = m * np.minimum(1, t / .2) * np.minimum(1, (d - t) / .5); b = T(.24); suma(x, np.sign(barre(np.full(len(b), 233.))) * .5 * np.minimum(1, (.24 - b) / .02), 0, .55); g('cinta', x, .6)
# rugidito de dinosaurio
d = .62; t = T(d); f0 = 190 + 150 * np.sin(np.pi * t / d) + 26 * np.sin(2 * np.pi * 33 * t); s = sierra(f0) * (.75 + .25 * np.sin(2 * np.pi * 41 * t)) + .25 * ruido(d); x = formante(s, [(620, 1), (1250, .8), (2600, .4)]) * np.minimum(1, t / .05) * np.minimum(1, (d - t) / .2); g('rugido', x, .7)
# el ascensor sale disparado: motor que sube y viento
d = 4.3; t = T(d); u = t / d; f = 110 * 2 ** (2.3 * u); x = (barre(f) * .5 + .3 * barre(2.01 * f) + .15 * barre(3 * f)) * (.8 + .2 * np.sin(2 * np.pi * 17 * t)); w = ruido(d); x += .6 * (banda(w, 300, 1200) * (1 - u) + banda(w, 700, 4200) * u); g('ascensor', x * np.minimum(1, t / .12) * np.minimum(1, (d - t) / .1) * (.55 + .45 * u), .6)
d = .5; t = T(d); u = t / d; f = 260 * 2 ** (1.5 * u); x = (barre(f) * .6 + .3 * barre(2 * f)) + .7 * banda(ruido(d), 500, 4800); g('ascensor2', x * np.minimum(1, t / .04) * np.minimum(1, (d - t) / .04), .6)
# campana de llegada al piso
x = metal(1.3, [1568, 2350, 3136, 4180, 6270], [3.2, 4.4, 6, 9, 14], [1, .5, .45, .25, .12]) * np.minimum(1, T(1.3) / .002); y = V(1.5); suma(y, x, 0); suma(y, x[:int(.9 * SR)], .13, .75); g('campana', y, .7)
# cinta de plástico que se rompe
x = V(.4); d = .09; t = T(d); suma(x, banda(ruido(d), 1500, 9500) * (.4 + .6 * np.sign(np.sin(2 * np.pi * 90 * t))) * (t / d), 0, .7); suma(x, banda(ruido(.12), 700, 8000) * np.exp(-T(.12) * 45), .085, 1.3); t = T(.18); suma(x, barre(240 + 500 * np.exp(-t * 40)) * np.exp(-t * 20), .085, .7); g('rasga', x, .85)
# golpes desde dentro de la caja fuerte
x = V(1.1)
for a in (0, .16, .32, .68, .84): t = T(.24); suma(x, metal(.24, [172, 268, 415, 640], [18, 24, 30, 42], [1, .6, .5, .3]), a, rng.uniform(.8, 1)); suma(x, banda(ruido(.02), 150, 900) * np.exp(-T(.02) * 120), a, 1)
g('toctoc', x, .75)
# caja fuerte: carraca de la rueda, cerrojo y bisagra
x = V(.95)
for i in range(9): suma(x, metal(.03, [2100 + 90 * i, 3700], [130, 160], [1, .5]), .035 * i, .55)
t = T(.3); suma(x, metal(.3, [140, 233, 390, 820, 1350], [13, 16, 22, 30, 38], [1, .7, .5, .35, .3]), .36, 1.3); suma(x, banda(ruido(.06), 200, 3000) * np.exp(-T(.06) * 60), .36, .9); d = .42; t = T(d); f = 480 + 240 * np.sin(np.pi * t / d) + 60 * np.sin(2 * np.pi * 23 * t); suma(x, banda(sierra(f), 500, 2600) * np.sin(np.pi * t / d), .45, .28); g('cajafuerte', x, .8)
# sellazo gigante
x = V(.9); t = T(.6); suma(x, barre(44 + 120 * np.exp(-t * 26)) * np.exp(-t * 7), 0, 1.5); suma(x, banda(ruido(.3), 120, 1800) * np.exp(-T(.3) * 16), 0, 1.0); suma(x, banda(ruido(.05), 1200, 9000) * np.exp(-T(.05) * 75), 0, 1.0); suma(x, banda(ruido(.35), 300, 1500) * np.exp(-T(.35) * 9), .06, .3); g('sellazo', x, .95)
# sale disparado: silbido que sube y tapón
x = V(.62); d = .4; t = T(d); suma(x, barre(520 + 1500 * (t / d) ** 1.3) * np.minimum(1, t / .02) * np.minimum(1, (d - t) / .03), .0, .5); suma(x, banda(ruido(d), 700, 5000) * (t / d), 0, .35); t = T(.12); suma(x, barre(330 + 700 * np.exp(-t * 60)) * np.exp(-t * 34), 0, 1.3); g('sale', x, .75)
# ta-chán
x = V(1.15)
for a, d, fs, v in [(0, .13, [392, 494, 587], .7), (.15, .85, [523, 659, 784, 1047], 1)]:
    t = T(d)
    for f in fs:
        for k in (-1, 1): suma(x, banda(sierra(f * (1 + .0025 * k) * (1 + .003 * np.sin(2 * np.pi * 5.5 * t) * (d > .4))), 250, 3400) * np.minimum(1, t / .018) * np.minimum(1, (d - t) / (.03 if d < .2 else .4)), a, v / len(fs))
suma(x, banda(ruido(.6), 4000, 13000) * np.exp(-T(.6) * 6), .15, .16); g('tachan', eco(x, .35, .2), .75)
# el arco pita
x = V(.85)
for i in range(4): t = T(.13); suma(x, (np.sign(barre(np.full(len(t), 1480.))) * .5 + barre(np.full(len(t), 1480.))) * np.minimum(1, t / .004) * np.minimum(1, (.13 - t) / .01), .2 * i)
g('pita', banda(x, 500, 5200), .55)
# puede pasar: dos notas que suben
x = V(.8); suma(x, metal(.4, [1047, 2094, 3141], [9, 12, 17], [1, .4, .2]), 0); suma(x, metal(.65, [1568, 3136, 4704], [6, 9, 14], [1, .4, .2]), .11); g('pasa', x, .7)
# atasco: choque de goma y dos globos que se frotan
x = V(1.5); t = T(.3); suma(x, barre(75 + 170 * np.exp(-t * 28)) * np.exp(-t * 12), 0, 1.4); suma(x, banda(ruido(.12), 300, 5200) * np.exp(-T(.12) * 36), 0, 1.0); d = .3; t = T(d); suma(x, barre(300 * (1 + .5 * np.exp(-t * 7) * np.sin(2 * np.pi * 14 * t))) * np.exp(-t * 7), .02, .6)
for a, d, f0, f1 in [(.34, .22, 900, 1500), (.6, .2, 1350, 820), (.86, .26, 780, 1620), (1.16, .24, 1500, 950)]: t = T(d); f = f0 + (f1 - f0) * t / d + 70 * np.sin(2 * np.pi * 47 * t); suma(x, (barre(f) + .6 * barre(2 * f) + .3 * barre(3 * f)) * np.sin(np.pi * t / d) * (.7 + .3 * np.sin(2 * np.pi * 47 * t)), a, .34)
g('atasco', x, .85)
# risa de bebé: cuatro «jeh» cortos
x = V(.95)
for i in range(5): d = .12; t = T(d); f0 = (520 + 60 * np.sin(i * 1.7)) * (1 + .22 * np.exp(-t * 20)); s = sierra(f0) + .3 * ruido(d) * np.exp(-t * 60); suma(x, formante(s, [(850, 1), (1900, .8), (3400, .35)]) * np.minimum(1, t / .012) * np.exp(-t * 13), .02 + .165 * i, [1, .9, 1, .8, .6][i])
g('bebe', x, .6)
# letras que giran
def letras(n, dur, nom):
    x = V(dur + .1)
    for i in range(n): a = dur * (i / n) ** 1.15 + rng.uniform(-.004, .004); suma(x, banda(ruido(.018), 1100, 7500) * np.exp(-T(.018) * 230), max(0, a), rng.uniform(.6, 1)); suma(x, metal(.03, [760, 1430], [110, 140], [1, .5]), max(0, a), .5)
    g(nom, x, .7)
letras(34, .5, 'letras'); letras(16, .22, 'letras2')
# se le vuelan las hojas
d = .85; t = T(d); x = banda(ruido(d), 250, 2400) * np.sin(np.pi * t / d) ** 1.2 * .8
for i in range(9): q = .11; tt = T(q); suma(x, banda(ruido(q), 1400, 8500) * np.sin(np.pi * tt / q) * (.5 + .5 * np.sin(2 * np.pi * 38 * tt) ** 2), .04 + .075 * i, rng.uniform(.5, 1))
g('vuelan', x, .7)
# carrerita de niña y abrazo
x = V(1.0); a = 0.; i = 0
while a < .95: suma(x, banda(ruido(.05), 220, [1300, 1900][i % 2]) * np.exp(-T(.05) * 80), a, .7 + .3 * a); a += .118 - .02 * a; i += 1
g('correteo', x, .6)
x = V(1.5); t = T(.3); suma(x, banda(ruido(.3), 120, 900) * np.minimum(1, t / .02) * np.exp(-t * 12), 0, .8)
for i, f in enumerate([349.2, 440, 523.3, 659.3, 880]): suma(x, metal(1.3, [f, 2 * f, 3 * f], [2.4, 4, 7], [1, .25, .08]) * np.minimum(1, T(1.3) / .01), .05 + .06 * i, .4)
g('abrazo', x, .7)
print()
