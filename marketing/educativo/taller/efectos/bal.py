# Efectos propios (sintetizados) del Reel de Baltasar → cache-voz/sfx-bal-*.wav
src = open('/tmp/claude-0/s/026694574786/scratchpad/gas/sfx.py', encoding='utf-8').read().split('# ——— el grito de la verde')[0].replace('sfx-gas-', 'sfx-bal-').replace('default_rng(73)', 'default_rng(404)')
exec(src)
U_ = [(330, 110, 1), (760, 160, .5), (2400, 350, .15)]
ent = lambda t, a=.004: np.minimum(1, t / a)
sal = lambda t, d, b=.03: np.minimum(1, np.maximum(0, d - t) / b)
def golpe(f=58, sube=150, cae=30, largo=11, d=.4): t = T(d); return barre(f + sube * np.exp(-t * cae)) * np.exp(-t * largo)
def ras(d, lo, hi, cae): return banda(ruido(d), lo, hi) * np.exp(-T(d) * cae)
# ——— gancho
d = .27; t = T(d); u = t / d; g('vuelo', (.7 * banda(ruido(d), 500, 6000) * u ** 1.6 + .55 * voz(620 + 520 * u, A_, d, .1, .8) * u ** .7 + .3 * barre(300 + 900 * u ** 2) * u) * sal(t, d, .006), .8)
x = V(1.35); suma(x, golpe(62, 260, 34, 10, .5), 0, 1.5); suma(x, ras(.16, 250, 2600, 26), 0, 1.1)   # chof
for i, (f, c) in enumerate([(2350, 9), (3170, 11), (4290, 13), (5630, 15), (7120, 18), (8840, 22)]): suma(x, metal(.8, [f, f * 1.07], [c, c * 1.3], [1, .6]), .004 + .003 * i, .32)
suma(x, ras(.22, 3000, 16000, 22), .002, 1.0)
for i in range(26): suma(x, metal(.22, [rng.uniform(3200, 9500)], [rng.uniform(18, 40)], [1]) * ent(T(.22), .001), .05 + .75 * rng.random() ** 1.5, rng.uniform(.06, .3))
for a in (.045, .1, .17): suma(x, ras(.03, 1800, 13000, 110), a, .7)
g('paf', eco(x, .4, .2), .97)
x = V(.62)
for i in range(4):
    a = .02 + .148 * i; d = .105; t = T(d); u = t / d; f = (1180 - 90 * i) * (1 - .22 * u) * (1 + .03 * np.sin(2 * np.pi * 95 * t)); y = sum(np.sin(2 * np.pi * np.cumsum(f * h) / SR) / h ** .9 for h in (1, 2, 3, 4)); suma(x, (y * .4 + .25 * banda(ruido(d), 900, 5000)) * np.sin(np.pi * np.minimum(1, u + .08)) ** .5, a, .8)
g('resbala', x, .45)
x = V(1.2)
for i, n in enumerate([0, 4, 7, 12, 16]): f = 1046.5 * 2 ** (n / 12); suma(x, metal(.8, [f, 2 * f, 3.01 * f], [6, 9, 14], [1, .4, .2]) * ent(T(.8), .002), .045 * i, .45)
d = .9; t = T(d); [suma(x, voz(f * (1 + .006 * np.sin(2 * np.pi * 5.5 * t)), A_, d, .08, .9) * np.minimum(1, t / .1) * np.exp(-t * 2.4) * sal(t, d, .2), .08, .2) for f in (523.3, 659.3, 784)]; g('angel', eco(x, .35, .2), .6)
# ——— la cabalgata: tambores y cornetas (120 pulsos por minuto)
def corneta(f, d, v=1): t = T(d); y = sum(np.sin(2 * np.pi * f * h * (1 + .002 * np.sin(2 * np.pi * 5.2 * t)) * t + h) * np.exp(-((h * f - 1500) / 1700) ** 2) for h in range(1, 14)); return v * y * np.minimum(1, t / .022) * sal(t, d, .05) * (.82 + .18 * np.exp(-t * 14))
B = .5; x = V(4.6)
MEL = [(0, 1, 523.3), (.5, .5, 523.3), (.75, .25, 523.3), (1, 1.5, 784), (2.5, .5, 659.3), (3, .9, 784), (4, .5, 880), (4.5, .5, 784), (5, .5, 659.3), (5.5, .5, 784), (6, 1.9, 1046.5)]
for a, l, f in MEL: suma(x, corneta(f, l * B * .93), a * B, .33); suma(x, corneta(f * .749, l * B * .93), a * B, .2); suma(x, corneta(f / 2, l * B * .93), a * B, .22)
for i in range(9): suma(x, golpe(52, 120, 26, 8, .45), i * B, 1.5); suma(x, ras(.05, 150, 900, 40), i * B, .3)
for i in range(36): p = i * B / 4; fu = [1, .35, .5, .35][i % 4]; suma(x, ras(.09, 700, 9000, 42), p, .55 * fu); suma(x, golpe(190, 90, 60, 34, .1), p, .3 * fu)
for a in (0, 2, 3, 6): suma(x, ras(.9, 3500, 15000, 5.5), a * B, .22)
g('fanfarria', eco(x[:int(4.2 * SR)], .3, .14), .85)
def gotea(d, n, tela, sube=0):
    x = V(d + .2)
    for i in range(n):
        a = d * (i + rng.random()) / n; f = rng.uniform(240, 520) if tela else rng.uniform(900, 2600); v = rng.uniform(.3, 1) * (.5 + .5 * a / d if sube else 1)
        if tela: suma(x, golpe(f, 260, 60, 38, .11), a, .8 * v); suma(x, ras(.03, 500, 4500, 110), a, .35 * v)
        else: suma(x, metal(.07, [f, f * 2.3], [60, 85], [1, .4]), a, .6 * v); suma(x, ras(.012, 1500, 9000, 260), a, .5 * v)
        if rng.random() < .3: suma(x, metal(.05, [f * 1.2], [90], [1]), a + .06, .3 * v)
    return x
g('lluvia', gotea(1.6, 34, 0), .5); g('paraguas', gotea(2.6, 58, 1, 1), .6)
x = V(1.45); d = 1.35; t = T(d); u = t / d; suma(x, banda(ruido(d), 120, 900) * np.sin(np.pi * u) ** .8, 0, .5)   # a cámara lenta, con dos latidos
for a in (.28, .86): suma(x, golpe(46, 60, 22, 12, .3), a, 1.3); suma(x, golpe(42, 50, 22, 14, .26), a + .17, .8)
g('lento', x, .7)
# ——— los regalos del juez
def chuf(d, r0, r1, sordo):
    x = V(d + .1); p = 0.; i = 0
    while p < d - .04:
        suma(x, ras(.085, 260, 5200 if not sordo else 520, 32), p, [1, .5, .7, .5][i % 4]); suma(x, golpe(88, 50, 40, 30, .1), p, .5); suma(x, metal(.03, [2300, 3900], [120, 150], [1, .5]), p + .03, 0 if sordo else .18); p += r0 + (r1 - r0) * p / d; i += 1
    return x
g('tren', chuf(2.1, .125, .1, 0), .5); g('trensordo', chuf(1.5, .1, .09, 1), .55)
x = V(.95)
for a, l in ((0, .24), (.32, .5)):
    t = T(l); y = sum(np.sin(2 * np.pi * f * (1 + .012 * (1 - np.exp(-t * 30)) - .02 * np.maximum(0, t - l + .09) / .09) * t) * v for f, v in ((698.5, 1), (880, .85), (1046.5, .7), (1397, .3))); suma(x, (y * .3 + .22 * banda(ruido(l), 900, 7000)) * np.minimum(1, t / .03) * sal(t, l, .06), a, .9)
g('chuchu', eco(x, .3, .18), .7)
# ——— el dedo, y el caramelo que escarba y se lanza
x = V(.5); d = .4; t = T(d); suma(x, barre(230 + 150 * np.exp(-t * 9) * np.sin(2 * np.pi * 17 * t)) * np.exp(-t * 9), 0, 1); suma(x, ras(.03, 300, 2600, 90), 0, .8); suma(x, golpe(110, 140, 44, 24, .2), 0, .9); g('toque', x, .8)
x = V(.5)
for i in range(6): suma(x, ras(.05, 500, 5200, 42), .066 * i, .6 + .08 * i); suma(x, golpe(150 + 16 * i, 80, 50, 34, .08), .066 * i, .5)
g('escarba', x, .55)
d = .97; t = T(d); u = t / d; f = 300 - 120 * np.sin(np.pi * np.minimum(1, u * 1.1)) + 330 * np.maximum(0, u - .6) ** 1.4 / .4 ** 1.4; y = voz(f, A_, d, .12, .72, .15); g('aparta', (.8 * y * np.minimum(1, t / .16) + .5 * banda(ruido(d), 90, 700) * (.3 + .7 * u ** 2) + .35 * barre(70 + 60 * u)) * sal(t, d, .012), .75)
print(hechos)
