# Efectos propios (sintetizados) del Reel de la gasolina → cache-voz/sfx-gas-*.wav (44,1 kHz, mono)
import os, wave, sys, numpy as np
SR = 44100; rng = np.random.default_rng(73); D = '/home/user/finanziapp/marketing/educativo/cache-voz'
hechos = []
def g(n, x, pico=0.9):
    x = x / (np.max(np.abs(x)) + 1e-9) * pico; hechos.append((n, round(len(x) / SR, 2)))
    with wave.open(f'{D}/sfx-gas-{n}.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
def T(d): return np.arange(int(d * SR)) / SR
def V(d): return np.zeros(int(d * SR))
def ruido(d): return rng.standard_normal(int(d * SR))
def banda(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (lo / np.maximum(f, 1)) ** 6) * 1 / (1 + (f / hi) ** 6); return np.fft.irfft(X, len(x))
def suma(total, x, ini, vol=1):
    a = int(ini * SR); b = min(len(total), a + len(x))
    if b > a: total[a:b] += x[:b - a] * vol
    return total
def barre(f): return np.sin(2 * np.pi * np.cumsum(f) / SR)
def metal(d, fs, caidas, amps): t = T(d); return sum(a * np.sin(2 * np.pi * f * t + i) * np.exp(-t * c) for i, (f, c, a) in enumerate(zip(fs, caidas, amps)))
def eco(x, d=0.35, vol=0.18):
    r = V(len(x) / SR + d); suma(r, x, 0); h = banda(ruido(d), 300, 5200) * np.exp(-T(d) * 13); k = np.fft.irfft(np.fft.rfft(x, len(r)) * np.fft.rfft(h, len(r)), len(r)); return r + vol * k / (np.max(np.abs(k)) + 1e-9) * np.max(np.abs(x))
def voz(f0, F, d, soplo=0.12, inc=0.85, ronca=0.0):
    # voz de dibujo animado: armónicos de f0(t) con formantes F = [(Hz, ancho, ganancia)…]
    t = T(d); f = np.broadcast_to(f0, t.shape) * (1 + 0.006 * np.cumsum(rng.standard_normal(len(t))) / np.sqrt(np.arange(1, len(t) + 1))); ph = 2 * np.pi * np.cumsum(f) / SR; y = np.zeros_like(t)
    for h in range(1, 60):
        fh = f * h
        if fh.min() > 9000: break
        a = sum(gn / (1 + ((fh - Fr) / bw) ** 2) for Fr, bw, gn in F) / h ** inc; y += a * np.sin(ph * h + 0.3 * h)
    if ronca: y *= 1 - ronca * (0.5 + 0.5 * np.sin(ph / 2))
    n = ruido(d); r = sum(banda(n, max(80, Fr - bw), Fr + bw) * gn for Fr, bw, gn in F); return y / (np.max(np.abs(y)) + 1e-9) + soplo * r / (np.max(np.abs(r)) + 1e-9)
A_ = [(980, 210, 1), (1550, 240, .8), (3300, 420, .5), (4500, 600, .3)]; O_ = [(520, 150, 1), (980, 180, .6), (2900, 400, .25)]; I_ = [(380, 120, .8), (2700, 350, .9), (3600, 400, .6)]

# ——— el grito de la verde: «¡AAAH!» agudo y tembloroso (dura 1,1 s; se corta donde haga falta)
d = 1.1; t = T(d); f0 = 640 * (1 + .34 * (1 - np.exp(-t * 14))) * (1 + .045 * np.sin(2 * np.pi * 8.5 * t)); e = np.minimum(1, t / .018) * np.minimum(1, (d - t) / .12); g('grito', eco(voz(f0, A_, d, .16, .7, .12) * e, .25, .2), .85)
# el final del grito (el bucle): arranca desde abajo
d = .62; t = T(d); f0 = 420 * (1 + 1.05 * np.minimum(1, t / .16) ** .7) * (1 + .045 * np.sin(2 * np.pi * 8.5 * t)); e = np.minimum(1, t / .03); g('grito-fin', voz(f0, A_, d, .16, .7, .12) * e, .85)
# grito cortado de la negra (más grave)
d = .75; t = T(d); f0 = 330 * (1 + .55 * (1 - np.exp(-t * 11))) * (1 + .05 * np.sin(2 * np.pi * 8 * t)); e = np.minimum(1, t / .02) * np.minimum(1, (d - t) / .16); g('grito-negra', eco(voz(f0, A_, d, .15, .72, .18) * e, .25, .2), .85)
# despertador de campanas
d = 1.3; t = T(d); x = V(d)
for i in range(int(d * 27)): suma(x, metal(.11, [[2140, 5230, 8100], [2610, 6120, 9000]][i % 2], [26, 34, 50], [1, .55, .3]) * np.minimum(1, T(.11) / .001), i / 27, .8 + .2 * rng.random())
g('despertador', x * np.minimum(1, (d - t) / .05), .7)
# susto: «¡hih!» hacia dentro
d = .24; t = T(d); e = np.sin(np.pi * np.minimum(1, t / d)) ** .7; g('susto', (.75 * voz(520 + 620 * (t / d) ** .8, I_, d, .9, .9) + .4 * banda(ruido(d), 1500, 6000)) * e, .75)

# ——— rincón de la negra: guitarra hawaiana que se desliza y dos rasgueos de ukelele
def slide(notas, d, desde=-4, vib=.008):
    t = T(d); r = 2 ** (desde / 12 * np.exp(-t * 7.5)) * (1 + vib * np.minimum(1, t / .35) * np.sin(2 * np.pi * 5.6 * t)); y = np.zeros_like(t)
    for f in notas:
        for h in range(1, 7): y += np.sin(2 * np.pi * np.cumsum(f * h * r) / SR + h) * np.exp(-t * (1.1 + .75 * h)) / h ** 1.25
    return y * np.minimum(1, t / .02)
def cuerda(f, d, brillo=.5):   # Karplus-Strong
    n = int(d * SR); P = int(SR / f); b = list(banda(rng.standard_normal(P * 4), 60, 6500)[:P]); y = np.zeros(n); i = 0
    for k in range(n): v = b[i]; y[k] = v; w = b[(i + 1) % P]; b[i] = .996 * (brillo * v + (1 - brillo) * w); i = (i + 1) % P
    return y
def rasgueo(notas, d=.5, paso=.012): x = V(d + .1); [suma(x, cuerda(f, d) * np.exp(-T(d) * 5), .0 + i * paso, 1) for i, f in enumerate(notas)]; return x
x = V(2.3); suma(x, slide([392, 493.9, 587.3], 1.9), .02, .55)
for a, n, v in [(.0, [392, 493.9, 587.3, 784], .9), (.3, [392, 493.9, 587.3], .5), (.42, [392, 493.9, 587.3, 784], .8), (.62, [523.3, 659.3, 784], .8), (.92, [523.3, 659.3, 784], .5), (1.04, [392, 493.9, 587.3, 784], .9)]: suma(x, rasgueo(n), a, .3 * v)
g('hawai', x * np.minimum(1, (2.3 - T(2.3)) / .5), .75)
x = V(2.0); suma(x, slide([587.3, 740, 880], .8, -3), 0, .4); suma(x, slide([392, 493.9, 784], 1.5, 3, .01), .5, .55)
for a, n, v in [(.0, [293.7, 440, 587.3], .8), (.28, [293.7, 440, 587.3], .5), (.5, [392, 493.9, 587.3, 784], 1)]: suma(x, rasgueo(n), a, .3 * v)
g('hawai2', x * np.minimum(1, (2.0 - T(2.0)) / .5), .75)
# sorbo con pajita
d = .62; t = T(d); r = 21 + 10 * np.sin(2 * np.pi * 3.1 * t) + 6 * t; am = (.5 + .5 * np.sin(2 * np.pi * np.cumsum(r) / SR)) ** 1.6; x = banda(ruido(d), 350, 1500) * am + .5 * banda(ruido(d), 1800, 4200) * (.3 + .7 * am) + .3 * barre(620 + 420 * t / d) * am; x *= np.minimum(1, t / .05) * np.minimum(1, (d - t) / .07); y = V(d + .22); suma(y, x, 0); t2 = T(.16); suma(y, voz(300 - 60 * t2 / .16, A_, .16, .5) * np.exp(-t2 * 16) * np.minimum(1, t2 / .01), d + .03, .35); g('sorbo', y, .6)
# pepino que resbala y cae · guante que lo pega
x = V(.75); d = .3; t = T(d); suma(x, barre(900 - 420 * (t / d) ** 1.4 + 30 * np.sin(2 * np.pi * 22 * t)) * np.minimum(1, t / .02) * np.minimum(1, (d - t) / .05), 0, .35); t = T(.12); suma(x, barre(230 + 300 * np.exp(-t * 60)) * np.exp(-t * 26), .36, 1); suma(x, banda(ruido(.05), 600, 3800) * np.exp(-T(.05) * 70), .36, .6); suma(x, barre(200 + 200 * np.exp(-t * 60)) * np.exp(-t * 34), .52, .35); g('resbala', x, .6)
x = V(.3); t = T(.16); suma(x, barre(170 + 420 * np.exp(-t * 55)) * np.exp(-t * 22), 0, 1); suma(x, banda(ruido(.08), 900, 7000) * np.exp(-T(.08) * 60), 0, .8); g('pega', x, .65)

# ——— tragos
def glup(f0=150, f1=430, d=.1): t = T(d); return (barre(f0 + (f1 - f0) * (t / d) ** 1.7) + .4 * barre(2 * (f0 + (f1 - f0) * (t / d) ** 1.7))) * np.sin(np.pi * t / d) ** .6
# bombeo al coche: latidos que suben de tono (uno cada 0,483 s)
x = V(2.6)
for i in range(6): a = .06 + .4833 * i; suma(x, glup(120 + 14 * i, 330 + 34 * i, .17), a, 1); suma(x, banda(ruido(.26), 500 + 90 * i, 2200 + 300 * i) * np.sin(np.pi * T(.26) / .26) ** 1.3, a + .06, .55); d = .2; t = T(d); f = 260 * (1 + .1 * i) * (1 + .5 * t / d); suma(x, (barre(f) + .5 * barre(2 * f)) * np.sin(np.pi * t / d) * (.5 + .5 * np.sin(2 * np.pi * 47 * t)), a + .16, .28)
g('bombea', x, .7)
# doce campanadas, doce tragos (0,95 s)
x = V(1.6)
for i in range(12): a = .02 + .078 * i; suma(x, glup(170 + 9 * i, 470 + 22 * i, .07), a, .9); b = 523.3 * 2 ** ([0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19][i] / 12); suma(x, metal(.6, [b, b * 2.0, b * 2.76, b * 5.4], [7, 10, 16, 28], [.8, .5, .35, .15]) * np.minimum(1, T(.6) / .002), a, .42)
g('uvas', x * np.minimum(1, (1.6 - T(1.6)) / .4), .7)
# el surtidor pega el salto: muelle y registradora
x = V(1.05); d = .55; t = T(d); f = 150 * (1 + .55 * np.exp(-t * 5) * np.sin(2 * np.pi * (13 - 6 * t) * t)) + 150 * t; suma(x, (barre(f) + .55 * barre(2 * f) + .3 * barre(3 * f)) * np.minimum(1, t / .004) * np.exp(-t * 4.5), 0, .9); suma(x, banda(ruido(.05), 900, 9000) * np.exp(-T(.05) * 60), 0, .8)
for i in range(6): suma(x, metal(.05, [1900 + 260 * i, 4100 + 300 * i], [60, 80], [1, .5]), .1 + .07 * i, .5)
suma(x, metal(.5, [2093, 2637, 4186], [7, 8, 12], [1, .7, .35]), .5, .5); g('salto', x, .75)
# escupe: «¡pfff!»
d = .34; t = T(d); g('escupe', banda(ruido(d), 700, 6500) * np.minimum(1, t / .006) * np.exp(-t * 10) * (.6 + .4 * np.sin(2 * np.pi * 34 * t)), .6)

# ——— matasuegras: sale «¡fuiiii!», se queda y se recoge
x = V(.85); d = .4; t = T(d); f = 430 + 210 * (1 - np.exp(-t * 16)) + 9 * np.sin(2 * np.pi * 27 * t); s = sum(np.sin(2 * np.pi * np.cumsum(f * h) / SR) / h ** .7 for h in range(1, 14)); suma(x, (s * .5 + .5 * banda(ruido(d), 1500, 6000)) * np.minimum(1, t / .015) * np.minimum(1, (d - t) / .04), 0, .7); d = .16; t = T(d); suma(x, barre(620 - 380 * t / d) * np.sin(np.pi * t / d) + .4 * banda(ruido(d), 900, 4500) * np.sin(np.pi * t / d), .42, .5); g('matasuegras', x, .6)
# risa chula: «¡ja, ja, ja, ja…!» (10 sílabas) y risita corta de tres
def risa(n, f0, paso, d=.12):
    x = V(n * paso + .3)
    for i in range(n): t = T(d); f = f0 * (1 + .16 * np.sin(i * 1.9)) * (1.14 - .3 * t / d); suma(x, banda(ruido(.05), 700, 4200) * np.sin(np.pi * T(.05) / .05), i * paso, .3); suma(x, voz(f, A_, d, .22, .85, .15) * np.sin(np.pi * np.minimum(1, t / d)) ** .6, i * paso + .035, .9 + .15 * np.sin(i * 2.3))
    return x
g('risa', eco(risa(12, 245, .185), .3, .16), .75); g('risita', eco(risa(5, 280, .15), .25, .14), .65)

# ——— la hamaca: cruje, se parte y batacazo en la arena (el golpe cae en 0,62 s)
x = V(1.35); p = 0.
while p < .4: b = rng.uniform(420, 900); suma(x, metal(.05, [b, b * 2.1, b * 3.3], [70, 90, 120], [1, .6, .3]) * np.minimum(1, T(.05) / .001), p, .35 + .9 * p); p += rng.uniform(.018, .05) * (1.25 - p)
suma(x, banda(ruido(.012), 1800, 15000), .42, 1.8); suma(x, banda(ruido(.09), 900, 9000) * np.exp(-T(.09) * 55), .42, 1.0); d = .22; t = T(d); suma(x, barre(720 - 520 * (t / d) ** .6) * np.exp(-t * 9), .43, .5); t = T(.5); suma(x, barre(44 + 120 * np.exp(-t * 24)) * np.exp(-t * 8), .62, 1.7); suma(x, banda(ruido(.45), 180, 2600) * np.exp(-T(.45) * 11), .62, .9); g('hamaca', x, .95)
# grillo del silencio
x = V(1.0)
for a in (.0, .5):
    for k in range(4): d = .035; t = T(d); suma(x, barre(np.full(len(t), 4350.)) * np.sin(np.pi * t / d) + .3 * barre(np.full(len(t), 8700.)) * np.sin(np.pi * t / d), a + .055 * k, .8)
g('grillo', x, .3)

# ——— guillotina: cuchilla que baja (0,16 s), tajo y metal que vibra
x = V(1.25); d = .17; t = T(d); suma(x, (banda(ruido(d), 1800, 9500) + .5 * barre(1500 + 2600 * (t / d) ** 2)) * (t / d) ** 1.2, 0, .8); t = T(.35); suma(x, barre(58 + 170 * np.exp(-t * 34)) * np.exp(-t * 12), .17, 1.7); suma(x, banda(ruido(.04), 800, 12000) * np.exp(-T(.04) * 80), .17, 1.3); wob = 1 + .5 * np.sin(2 * np.pi * 17 * T(1.0)); suma(x, metal(1.0, [1244, 2790, 3910, 5480], [4.2, 5.5, 7.5, 11], [.8, .6, .45, .3]) * wob, .175, .42); g('guillotina', x, .95)
# goma que se estira
d = 1.05; t = T(d); u = t / d; fr = 190 + 420 * u ** 1.5 + 14 * np.sin(2 * np.pi * 31 * t); am = .55 + .45 * np.sin(2 * np.pi * np.cumsum(18 + 30 * u) / SR); g('estira', (barre(fr) + .55 * barre(2.02 * fr) + .35 * barre(3.01 * fr)) * am * np.minimum(1, t / .05) * (.3 + .7 * u) * np.minimum(1, (d - t) / .02), .55)
# gomazo: dos latigazos y dos bofetadas
x = V(.6)
for a in (0, .07): t = T(.08); suma(x, barre(1900 - 1500 * t / .08) * np.exp(-t * 20), a, .35); suma(x, banda(ruido(.11), 1000, 10000) * np.exp(-T(.11) * 60), a + .075, 1); suma(x, barre(150 + 300 * np.exp(-T(.15) * 60)) * np.exp(-T(.15) * 24), a + .075, 1)
g('gomazo', x, .8)
# barras que suben: rugido y tono que trepa
d = 1.7; t = T(d); u = t / d; f = 82 * 2 ** (1.9 * u); x = (sum(np.sin(2 * np.pi * np.cumsum(f * h) / SR) / h for h in range(1, 9)) * .5 + .7 * banda(ruido(d), 60, 420) + .25 * banda(ruido(d), 900, 4000) * u) * np.minimum(1, t / .05) * (.35 + .65 * u) * np.minimum(1, (d - t) / .05); g('barras', x, .6)
# golpe de barra: seco, con campana de feria
def gol(b, k): x = V(1.0); t = T(.4); suma(x, barre(52 + 150 * np.exp(-t * 30)) * np.exp(-t * 11), 0, 1.6 * k); suma(x, banda(ruido(.07), 500, 9000) * np.exp(-T(.07) * 60), 0, 1.0 * k); suma(x, metal(.9, [b, b * 2.0, b * 2.76, b * 4.1], [5, 7, 11, 18], [1, .5, .4, .2]), .01, .6); return x
g('nueve', gol(880, .8), .8); g('doce', gol(622, 1.2), .95)
# gafas que resbalan
d = .22; t = T(d); g('gafas', barre(1500 - 900 * (t / d) ** .8) * np.sin(np.pi * t / d) ** .7 + .2 * banda(ruido(d), 1500, 6000) * np.sin(np.pi * t / d), .4)

# ——— coche en reserva: cuatro tirones con tos y apagón (1,07 s de marcha)
x = V(1.9)
for i in range(4):
    a = .02 + .267 * i; d = .15; t = T(d); f = (64 - 4 * i) * (1 + .5 * np.exp(-t * 20)); s = sum(np.sin(2 * np.pi * np.cumsum(f * h) / SR + h) / h ** .75 for h in range(1, 16)); suma(x, (s * .5 + banda(ruido(d), 120, 1500)) * np.minimum(1, t / .01) * np.minimum(1, (d - t) / .04), a, 1); d = .1; t = T(d); suma(x, voz(205 - 40 * t / d, A_, d, 1.2, .9, .3) * np.minimum(1, t / .008) * np.exp(-t * 22), a + .15, .75)
suma(x, banda(ruido(.02), 700, 9000) * np.exp(-T(.02) * 120), 1.09, 1.6); t = T(.25); suma(x, barre(70 + 130 * np.exp(-t * 30)) * np.exp(-t * 14), 1.09, 1.5); d = .62; t = T(d); suma(x, banda(ruido(d), 1500, 7500) * np.exp(-t * 4.5), 1.14, .4); suma(x, (barre(210 - 120 * t / d) + .5 * barre(420 - 240 * t / d)) * np.exp(-t * 4) * (.6 + .4 * np.sin(2 * np.pi * 13 * t)), 1.14, .4); g('tirones', x, .8)
# cartel que salta desde abajo
x = V(.8); d = .16; t = T(d); suma(x, barre(180 + 620 * (t / d) ** 1.5) * np.sin(np.pi * t / d) ** .6, 0, .6); t = T(.4); f = 210 * (1 + .4 * np.exp(-t * 7) * np.sin(2 * np.pi * 14 * t)); suma(x, (barre(f) + .5 * barre(2 * f)) * np.exp(-t * 7), .15, .7); suma(x, metal(.6, [1046.5, 1318.5, 1568], [6, 7, 8], [.6, .5, .5]), .17, .5); g('cartel', x, .7)
# brindis de ricos: arpa fina y, luego, chistera que salta y monóculo que cae al suelo
x = V(1.0)
for i, s_ in enumerate([0, 4, 7, 11, 14, 16, 19]): f = 523.3 * 2 ** (s_ / 12); suma(x, metal(.6, [f, 2 * f, 3 * f], [6, 10, 15], [1, .35, .15]) * np.minimum(1, T(.6) / .003), .055 * i, .7)
g('ricos', x, .5)
x = V(.95); d = .3; t = T(d); suma(x, barre(300 + 900 * (t / d)) * np.sin(np.pi * t / d) ** .7, 0, .5); suma(x, barre(260 + 500 * np.exp(-T(.12) * 40)) * np.exp(-T(.12) * 30), 0, .9)
for a, v in [(.2, 1), (.31, .6), (.39, .4), (.45, .25), (.5, .16)]: suma(x, metal(.25, [3150, 5230, 7900], [16, 22, 30], [1, .6, .4]), a, .5 * v)
g('chistera', x, .6)
# monedas que caen una a una en tela vaquera (0, 0,14, 0,28) y palmaditas
x = V(.75)
for i, a in enumerate((0, .14, .28)): suma(x, metal(.3, [2300 + 140 * i, 4100 + 200 * i, 6700], [13, 18, 26], [1, .6, .35]) * np.minimum(1, T(.3) / .001), a, .6); suma(x, barre(120 + 90 * np.exp(-T(.1) * 40)) * np.exp(-T(.1) * 32), a + .01, .8)
g('bolsillo', x, .65)
x = V(.75)
for a in (0, .2416, .4833): suma(x, barre(105 + 130 * np.exp(-T(.12) * 45)) * np.exp(-T(.12) * 28), a, 1); suma(x, metal(.12, [2500, 4300], [30, 40], [.4, .3]), a + .01, .5); suma(x, banda(ruido(.05), 400, 3000) * np.exp(-T(.05) * 60), a, .4)
g('palmaditas', x, .55)
print(hechos)
# ——— piezas que dependen de la voz: python3 sfx.py [segundos de las 12 gotas] [segundos del llenado]
DU = float(sys.argv[1]) if len(sys.argv) > 1 else .95; DL = float(sys.argv[2]) if len(sys.argv) > 2 else 1.9
x = V(DU + .65)
for i in range(12): a = DU * i / 12; suma(x, glup(170 + 9 * i, 470 + 22 * i, .07), a, .9); b = 523.3 * 2 ** ([0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19][i] / 12); suma(x, metal(.6, [b, b * 2.0, b * 2.76, b * 5.4], [7, 10, 16, 28], [.8, .5, .35, .15]) * np.minimum(1, T(.6) / .002), a, .42)
g('uvas', x * np.minimum(1, (DU + .65 - T(DU + .65)) / .4), .7)
# depósito que se llena: borboteo que sube de tono hasta el tope
x = V(DL + .05); d = DL; t = T(d); u = t / d; fr = 260 * 2 ** (2.3 * u); n = ruido(d); y = np.zeros_like(t); b0 = np.cumsum(fr) / SR
for h, v in ((1, 1), (2.7, .35)): y += v * np.sin(2 * np.pi * b0 * h + 1.6 * banda(n, 5, 60) / (np.max(np.abs(banda(n, 5, 60))) + 1e-9) * 3)
suma(x, y * (.45 + .55 * np.sin(2 * np.pi * np.cumsum(9 + 7 * u) / SR) ** 2) * np.minimum(1, t / .05) * np.minimum(1, (d - t) / .03), 0, .5); suma(x, banda(n, 500, 3200) * (.35 + .35 * u) * np.minimum(1, t / .05) * np.minimum(1, (d - t) / .03), 0, .6)
p = .03
while p < d - .1: q = p / d; suma(x, glup(300 + 700 * q, 620 + 1500 * q, rng.uniform(.035, .06)), p, rng.uniform(.35, .7)); p += rng.uniform(.035, .1)
g('llena', x, .6)
print(hechos[-2:])
