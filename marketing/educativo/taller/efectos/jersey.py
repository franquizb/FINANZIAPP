# Efectos propios (sintetizados) del Reel del jersey → jersey/sfx/*.wav (después se copian a cache-voz/sfx-jer-*.wav)
import os, wave, numpy as np
SR = 44100; rng = np.random.default_rng(77); D = '/tmp/claude-0/s/026694574786/scratchpad/jersey/sfx'; os.makedirs(D, exist_ok=True)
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
A_ = [(760, 90, 1), (1250, 110, .55), (2600, 160, .22), (3500, 220, .1)]; O_ = [(480, 80, 1), (880, 100, .5), (2500, 160, .12)]; I_ = [(310, 60, 1), (2250, 130, .4), (3000, 180, .22)]; U_ = [(330, 60, 1), (760, 90, .35), (2300, 160, .06)]; E_ = [(520, 80, 1), (1850, 120, .45), (2550, 170, .2)]
def voz(f0, form, H=24, tilt=.6):
    f0 = np.asarray(f0, float); ph = 2 * np.pi * np.cumsum(f0) / SR; x = np.zeros(len(f0))
    for h in range(1, H + 1):
        f = f0 * h; a = sum(A / (1 + ((f - F) / (B * 1.6)) ** 2) for F, B, A in form); x += a / h ** tilt * np.sin(h * ph) * (f < 9000)
    return x
def env(t, d, a=.01, r=.05): return np.minimum(1, t / a) * np.minimum(1, np.maximum(0, d - t) / r)
sierra = lambda f, H=14: sum(barre(f * h) / h for h in range(1, H + 1))
# percha que chirría en la barra (dos vaivenes)
x = V(.62)
for a, f0, d in [(.02, 1500, .17), (.3, 1850, .2)]: t = T(d); suma(x, (barre(f0 * (1 + .22 * np.sin(np.pi * t / d)) + 60 * np.sin(2 * np.pi * 70 * t)) + .4 * barre(2.02 * f0 * (1 + .22 * np.sin(np.pi * t / d)))) * np.sin(np.pi * t / d) ** 1.2 * (.7 + .3 * np.sin(2 * np.pi * 46 * t)), a, .8)
g('percha', x, .5)
# la nariz se enciende: bocinazo de juguete en dos notas
x = V(.42)
for a, f, d in [(0, 620, .1), (.12, 930, .2)]: t = T(d); suma(x, (sierra(np.full(len(t), f) * (1 + .012 * np.sin(2 * np.pi * 28 * t)), 9)) * env(t, d, .004, .05), a, .8)
g('nariz', eco(banda(x, 350, 5200), .2, .15), .7)
# silbido inocente
x = V(.75)
for a, f1, f2, d in [(.0, 1480, 1560, .11), (.13, 1870, 1870, .11), (.26, 1660, 1660, .1), (.38, 2090, 1540, .3)]: t = T(d); f = f1 + (f2 - f1) * (t / d) ** 1.5; suma(x, (barre(f * (1 + .008 * np.sin(2 * np.pi * 7 * t))) + .09 * banda(ruido(d), 1200, 3600)) * env(t, d, .02, .05), a, .8)
g('silba', eco(x, .3, .2), .6)
# susto del cuñado: aspira de golpe y «¡ah!»
d = .2; t = T(d); x = V(.62); suma(x, (banda(ruido(d), 900, 3800) * (t / d) ** .7 + .35 * voz(330 + 420 * t / d, I_, 14)) * env(t, d, .02, .02), 0, .55); d = .3; t = T(d); suma(x, voz(420 - 130 * t / d, A_, 20) * env(t, d, .008, .16), .21, .55); g('ahh', eco(x, .25, .2), .75)
# chan, chan, ¡CHAN! (metales graves)
x = V(1.35)
for a, fs, d, v in [(0, [98, 116.5, 146.8], .16, .6), (.2, [98, 116.5, 146.8], .16, .7), (.42, [87.3, 110, 138.6, 174.6], .75, 1)]:
    t = T(d); s = sum(sierra(f * (1 + .004 * np.sin(2 * np.pi * 5.5 * t + i)) * np.ones(len(t)), 16) + .7 * sierra(2 * f * np.ones(len(t)), 10) for i, f in enumerate(fs)); suma(x, banda(s, 90, 2600) * env(t, d, .012, .09 if d < .3 else .45), a, v); t = T(.4); suma(x, 7 * barre(62 + 60 * np.exp(-t * 26)) * np.exp(-t * 9), a, v)
g('chan', eco(x, .5, .22), .85)
# alarma de la nariz: ni-no ni-no blando
x = V(1.0)
for i in range(4): d = .2; t = T(d); suma(x, banda(sierra(np.full(len(t), [740, 560][i % 2]), 8), 400, 3000) * env(t, d, .01, .03), i * .22, .7 - .1 * i)
g('alarma', eco(x, .25, .2), .6)
# «psst, psst»
x = V(.72)
for a in [0, .34]: suma(x, banda(ruido(.012), 300, 3000) * np.exp(-T(.012) * 200), a, 1.2); d = .2; t = T(d); suma(x, banda(ruido(d), 4600, 11000) * env(t, d, .008, .04), a + .015, .8); suma(x, banda(ruido(.02), 2500, 9000) * np.exp(-T(.02) * 180), a + .225, 1.3)
g('psst', x, .75)
# el buzón se lo traga: glup
x = V(.5); t = T(.16); suma(x, barre(520 - 330 * (t / .16) ** .7) * np.sin(np.pi * t / .16) ** .7, 0, .9); t = T(.12); suma(x, barre(190 + 260 * t / .12) * np.sin(np.pi * t / .12), .17, .7); suma(x, banda(ruido(.05), 200, 1500) * np.exp(-T(.05) * 60), .29, .5); g('glup', x, .8)
# contador: 30 lengüetas que se aceleran como n = 30·u^1,5 en 0,92 s
Tc = .92; x = V(Tc + .15)
for i in range(1, 31): a = Tc * (i / 30) ** (1 / 1.5); suma(x, metal(.05, [1900 + 40 * i, 3300 + 60 * i], [90, 120], [.6, .4]) + banda(ruido(.05), 900, 5200) * np.exp(-T(.05) * 150), a, .55 + .015 * i)
g('contador', x, .75)
# sirena de tope
x = V(1.05); d = 1.0; t = T(d); f = 640 + 330 * (.5 - .5 * np.cos(2 * np.pi * 2.6 * t)); suma(x, banda(sierra(f, 9), 350, 3600) * env(t, d, .02, .25), 0, .7); suma(x, metal(.8, [1244, 2490, 3730], [5, 7, 9], [1, .5, .25]), 0, .8); g('sirena', eco(x, .3, .2), .75)
# cerdito: oinc y chillido
x = V(.62)
for a, d in [(0, .2), (.27, .26)]: t = T(d); m = .5 + .5 * np.sign(np.sin(2 * np.pi * (34 - 10 * t / d) * t)); suma(x, (voz(210 + 90 * np.sin(np.pi * t / d), E_, 20) * .7 + .9 * banda(ruido(d), 500, 2600)) * (.35 + .65 * m) * np.sin(np.pi * t / d) ** .6, a, .8)
g('oinc', banda(x, 200, 5000), .7)
d = .5; t = T(d); f = 760 + 640 * np.minimum(1, t / .12) - 260 * (t / d) ** 2; x = (voz(f * (1 + .03 * np.sin(2 * np.pi * 31 * t)), I_, 12) + .3 * banda(ruido(d), 1500, 6000)) * env(t, d, .015, .2); g('chillido', eco(x, .3, .2), .7)
# ronquido con silbidito
x = V(1.45); d = .75; t = T(d); m = (.5 + .5 * np.sin(2 * np.pi * 27 * t + 1.2 * np.sin(2 * np.pi * 5 * t))) ** 2; suma(x, (banda(ruido(d), 130, 900) * 1.2 + .8 * voz(np.full(len(t), 82.), O_, 18)) * m * np.sin(np.pi * t / d) ** .8, 0, .9); d = .5; t = T(d); suma(x, (barre(1150 - 380 * t / d) * .28 + .25 * banda(ruido(d), 900, 2600)) * np.sin(np.pi * t / d), .86, .55); g('ronca', x, .75)
# interruptor de cadenita
x = V(.3); suma(x, metal(.12, [2600, 4100, 5900], [50, 60, 80], [.6, .5, .3]) + banda(ruido(.12), 1500, 7000) * np.exp(-T(.12) * 120), 0); suma(x, metal(.16, [1700, 3100, 4700], [42, 60, 80], [.8, .5, .3]), .085, .8); g('interruptor', x, .7)
# bostezo del buzón
d = 1.0; t = T(d); f = 150 + 95 * np.sin(np.pi * np.minimum(1, t / .75)) - 40 * (t / d) ** 2; k = np.clip((t - .12) / .3, 0, 1); x = (voz(f, O_, 26) * (1 - k) + voz(f, A_, 26) * k + .35 * banda(ruido(d), 400, 2400)) * np.sin(np.pi * np.minimum(1, t / d) ** .8) ** 1.1; g('bosteza', eco(x, .3, .18), .7)
# se desinfla: aire con pedorreta y silbato que baja
d = .85; t = T(d); m = .45 + .55 * np.abs(np.sin(2 * np.pi * (30 - 14 * t / d) * t)); x = V(1.0); suma(x, banda(ruido(d), 500, 4200) * m * (1 - t / d) ** .8 * np.minimum(1, t / .02), 0, .8); suma(x, barre(900 - 640 * (t / d) ** .7 + 40 * np.sin(2 * np.pi * 24 * t)) * (1 - t / d) * np.minimum(1, t / .03), 0, .45); g('desinfla', x, .75)
# por los aires: silbato de émbolo que sube y baja (0,9 s)
d = .92; t = T(d); u = t / d; f = 420 + 1500 * 4 * u * (1 - u) * .62; x = (barre(f * (1 + .02 * np.sin(2 * np.pi * 9 * t))) + .22 * barre(2 * f)) * env(t, d, .02, .08) + .12 * banda(ruido(d), 800, 4000) * np.sin(np.pi * u); g('vuelo', x, .6)
# aterrizaje con muelle
x = V(.8); t = T(.3); suma(x, barre(60 + 90 * np.exp(-t * 30)) * np.exp(-t * 13), 0, 1.1); d = .6; t = T(d); suma(x, barre(210 + 90 * np.exp(-t * 3) + 70 * np.sin(2 * np.pi * (15 - 6 * t) * t) * np.exp(-t * 3)) * np.exp(-t * 5.2) * np.minimum(1, t / .01), .03, .75); g('boing', x, .8)
# risa de reno: je, je, je, je
x = V(1.15)
for i in range(6): d = .12; t = T(d); suma(x, (voz((430 - 24 * i) * (1 + .14 * np.sin(np.pi * t / d)), E_, 20) + .5 * banda(ruido(d), 1200, 5000) * np.exp(-t * 40)) * env(t, d, .012, .06), .02 + .155 * i, .9 - .09 * i)
g('risa', eco(x, .25, .18), .75)
# puertas del armario que aguantan y traquetean, cada vez más
x = V(1.15); a = .0; i = 0
while a < 1.1: suma(x, metal(.09, [180 + 60 * rng.random(), 410 + 90 * rng.random(), 900], [45, 60, 80], [1, .6, .3]) + .6 * banda(ruido(.09), 200, 2200) * np.exp(-T(.09) * 80), a, .35 + .6 * a); a += .115 - .05 * a + .02 * rng.random(); i += 1
t = T(1.1); suma(x, barre(140 + 60 * t + 12 * np.sin(2 * np.pi * 13 * t)) * (t / 1.1) ** 1.5 * .35, 0); g('traquetea', x, .8)
# ropa que sale a chorro: aleteos de tela
x = V(1.5)
for i in range(26): d = .16 + .1 * rng.random(); t = T(d); m = .55 + .45 * np.sin(2 * np.pi * (22 + 14 * rng.random()) * t); suma(x, banda(ruido(d), 180, 2400) * m * np.sin(np.pi * t / d) ** 1.3, .02 + .048 * i + .02 * rng.random(), .5 + .5 * rng.random())
g('ropa', x, .7)
# shhh
d = .62; t = T(d); x = banda(ruido(d), 2300, 8800) * np.minimum(1, t / .05) * np.minimum(1, (d - t) / .22) * (.85 + .15 * np.sin(2 * np.pi * 6 * t)); g('shh', x, .7)
# camiseta que tapa la cámara
d = .42; t = T(d); x = banda(ruido(d), 160, 2600) * np.sin(np.pi * t / d) ** 1.6 * (.7 + .3 * np.sin(2 * np.pi * 26 * t)); g('trapo', x, .7)
