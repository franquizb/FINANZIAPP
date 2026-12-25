# Efectos propios (sintetizados) de Baby New Year → bebe/sfx/*.wav (después se copian a cache-voz/sfx-beb-*.wav)
import wave, numpy as np
SR = 44100; rng = np.random.default_rng(2027); D = '/tmp/claude-0/s/026694574786/scratchpad/bebe/sfx'
def g(n, x, pico=0.9):
    x = x / (np.max(np.abs(x)) + 1e-9) * pico; m = min(len(x), int(.012 * SR)); x[-m:] *= np.linspace(1, 0, m)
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
# puerta de caja fuerte: chirrido corto y ¡clang! a los 0,27 s
x = V(1.3); d = .27; t = T(d); f = 260 + 330 * (t / d) ** 1.5 + 24 * np.sin(2 * np.pi * 31 * t); s = sum(np.sin(2 * np.pi * np.cumsum(f * h) / SR) / h for h in range(1, 9)) * (.55 + .45 * np.sign(np.sin(2 * np.pi * 58 * t))); suma(x, banda(s, 500, 4200) * np.minimum(1, t / .02) * np.minimum(1, (d - t) / .03), 0, .34)
suma(x, metal(1.0, [186, 312, 468, 702, 1015, 1530, 2240, 3120], [4.5, 5, 6, 7, 9, 11, 14, 18], [1, 1, .8, .6, .5, .4, .25, .15]), .27, .75); suma(x, banda(ruido(.09), 200, 5200) * np.exp(-T(.09) * 55), .27, 1.1); t = T(.35); suma(x, barre(52 + 120 * np.exp(-t * 30)) * np.exp(-t * 11), .27, 1.7); g('cofre', eco(x, .3, .14), .95)
# aleteo de polilla
d = .7; t = T(d); a = np.maximum(0, np.sin(2 * np.pi * 27 * t)) ** 2; x = banda(ruido(d), 420, 3600) * a * np.minimum(1, t / .06) * np.minimum(1, (d - t) / .2) + .16 * np.sin(2 * np.pi * 108 * t) * a; g('aleteo', x, .8)
# golpecitos de pie: tres bebés, cada uno a lo suyo (0,4 s)
x = V(1.5)
for k in range(3):
    for i, (dt, fr) in enumerate([(0, 210), (.07, 250), (.146, 185)]): tt = T(.08); suma(x, (barre(fr * (1 + 1.2 * np.exp(-tt * 70))) + .4 * banda(ruido(.08), 600, 3000)) * np.exp(-tt * 55), .02 + .4 * k + dt, [1, .7, .85][i])
g('pies', x, .8)
# cientos de tapas: clac, clac, clac… que se alejan
x = V(2.3)
for i in range(120):
    u = i / 120; q = .02 + 1.75 * u ** .8 + .03 * rng.random(); fr = 480 + 620 * rng.random(); dd = .06; tt = T(dd); c = (metal(dd, [fr, fr * 1.7, fr * 2.9], [60, 80, 110], [1, .6, .35]) + .8 * banda(ruido(dd), 900, 5200) * np.exp(-tt * 120)); suma(x, c, q, (1 - .72 * u) * (.6 + .5 * rng.random()))
g('clacs', eco(x, .4, .2), .85)
# ceja: silbatito que sube (y su contrario, que baja)
d = .24; t = T(d); e = np.minimum(1, t / .02) * np.minimum(1, (d - t) / .07); g('ceja', (barre(620 + 520 * (t / d) ** 1.4) + .25 * barre(2 * (620 + 520 * (t / d) ** 1.4))) * e, .6); d = .34; t = T(d); e = np.minimum(1, t / .02) * np.minimum(1, (d - t) / .1); g('cae', (barre(1050 - 640 * (t / d) ** .8) + .25 * barre(2 * (1050 - 640 * (t / d) ** .8))) * e, .6)
# un diente contra un candado: tres tin y su tembleque
x = V(1.0)
for i in range(3):
    suma(x, metal(.3, [2350 + 160 * i, 3920, 5870, 7600], [22, 28, 36, 50], [1, .7, .5, .25]), .1 + .26 * i, 1)
    for j in range(6): suma(x, metal(.05, [2900, 4700], [90, 120], [1, .6]), .13 + .26 * i + .016 * j, .32 * (1 - j / 7))
g('diente', x, .7)
# los años que pasan: trinquete que acelera
x = V(1.0)
for i in range(18): q = .82 * (i / 18) ** .87; tt = T(.045); suma(x, metal(.045, [900 + 45 * i, 1650 + 70 * i], [90, 120], [1, .6]) + .7 * banda(ruido(.045), 1200, 6000) * np.exp(-tt * 150), q, .6 + .02 * i)
g('anios', x, .8)
# «hello?» dentro de una hucha: voz de bebé por formantes, con tres ecos cada vez más bajos
def habla(f0, F, A, n):
    ph = 2 * np.pi * np.cumsum(f0) / SR; o = np.zeros(len(f0))
    for h in range(1, 30):
        f = h * f0; a = np.zeros(len(f0))
        for (fr, bw, am) in zip(F, [120, 180, 320], [1, .8, .35]): a += am / (1 + ((f - fr) / bw) ** 2)
        o += np.where(f < 9000, a, 0) * np.sin(h * ph) / h ** .4
    return o * A
d = .52; t = T(d); u = t / d; ip = lambda P: np.interp(u, [p[0] for p in P], [p[1] for p in P]); f0 = ip([(0, 330), (.3, 350), (.6, 330), (1, 520)]); F1 = ip([(0, 600), (.32, 620), (.42, 400), (.5, 420), (.62, 600), (.85, 480), (1, 420)]); F2 = ip([(0, 2050), (.32, 2000), (.42, 1250), (.5, 1150), (.62, 1050), (.85, 900), (1, 850)]); F3 = ip([(0, 3000), (.42, 2900), (1, 2800)]); A = ip([(0, 0), (.08, .25), (.16, 1), (.34, .9), (.42, .5), (.5, .55), (.62, 1), (.85, .8), (1, 0)])
h = habla(f0, [F1, F2, F3], A, 0) + 1.3 * banda(ruido(d), 900, 5000) * ip([(0, 0), (.03, 1), (.12, .5), (.18, 0), (1, 0)]); x = V(1.75)
for i, (q, v) in enumerate([(0, 1), (.42, .5), (.8, .24)]): suma(x, banda(h, 250 + 150 * i, 4200 - 900 * i), q, v)
g('hello', eco(x, .5, .5), .85); g('hello-solo', h, .85)
