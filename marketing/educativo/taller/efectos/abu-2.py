# Efectos propios (sintetizados) del Reel de la hipoteca → abu/sfx-hip/*.wav (después se copian a cache-voz/sfx-hip-*.wav)
import os, wave, numpy as np
SR = 44100; rng = np.random.default_rng(2013); D = '/tmp/claude-0/s/026694574786/scratchpad/abu/sfx-hip'; os.makedirs(D, exist_ok=True)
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
# voz de dibujo: armónicos con formantes [(frecuencia, ancho, ganancia)]
def voz(f0, form, H=24, tilt=.6):
    ph = 2 * np.pi * np.cumsum(f0) / SR; o = np.zeros(len(f0))
    for h in range(1, H + 1): f = h * f0; a = sum(gn / (1 + ((f - F) / B) ** 2) for F, B, gn in form); o += np.where(f < 15000, a, 0) * np.sin(h * ph) / h ** tilt
    return o
A_ = [(1050, 190, 1), (1650, 260, .8), (3500, 500, .35)]; I_ = [(420, 120, .8), (2900, 380, 1), (3900, 500, .6)]; M_ = [(290, 90, 1), (900, 200, .16)]
# la casa grita
d = .72; t = T(d); f0 = 590 * (1 + .16 * np.minimum(1, t / .07) - .2 * (t / d) ** 2) * (1 + .055 * np.sin(2 * np.pi * 12.5 * t)); e = np.minimum(1, t / .012) * np.minimum(1, (d - t) / .3); x = voz(f0, A_) + .5 * voz(f0 * 1.007, A_) + .5 * banda(ruido(d), 1500, 6000) * .35; g('grito', eco(x * e, .3, .2), .75)
# monedas que corren: pasitos de madera y tintineo
x = V(1.9)
for i in range(46): f = [820, 980, 740, 1120][i % 4] * rng.uniform(.95, 1.05); d = .05; t = T(d); suma(x, (barre(f * (1 + .5 * np.exp(-t * 160))) * np.exp(-t * 95) + .25 * banda(ruido(d), 1200, 5200) * np.exp(-t * 190)), .01 + i * .0405 + rng.uniform(-.006, .006), rng.uniform(.55, 1))
for i in range(15): b = rng.uniform(3300, 6100); suma(x, metal(.14, [b, b * 1.41, b * 2.1], [28, 36, 50], [1, .5, .3]), .03 + 1.75 * rng.random(), rng.uniform(.08, .2))
g('patas', x, .7)
# puerta que cruje al abrirse
d = .5; t = T(d); x = V(.75); r = 70 + 210 * (t / d) ** 1.4 * (1 + .25 * np.sin(2 * np.pi * 7 * t)); ph = np.cumsum(r) / SR; k = np.where(np.diff(np.floor(ph), prepend=0) > 0)[0]
for i in k: suma(x, metal(.03, [640 + 500 * i / (d * SR), 1310 + 700 * i / (d * SR), 2350], [130, 170, 230], [1, .8, .4]), i / SR, rng.uniform(.6, 1) * np.sin(np.pi * min(1, .12 + i / (d * SR))) )
g('cruje', eco(x, .25, .2), .75)
# ¡portazo!
x = V(.9); t = T(.6); suma(x, barre(40 + 125 * np.exp(-t * 28)) * np.exp(-t * 7.5), 0, 1.7); suma(x, banda(ruido(.3), 140, 1900) * np.exp(-T(.3) * 20), 0, 1.1); suma(x, banda(ruido(.05), 1200, 9500) * np.exp(-T(.05) * 85), 0, .9); suma(x, metal(.4, [176, 318, 612, 985], [13, 17, 24, 32], [1, .7, .45, .3]), 0, .9)
for a, v in [(.13, .3), (.205, .2), (.265, .12)]: suma(x, metal(.09, [410, 880, 1500], [45, 60, 80], [1, .6, .3]), a, v)
g('portazo', eco(x, .5, .32), .97)
# estampada contra la puerta y resbalón
x = V(.6); suma(x, banda(ruido(.12), 600, 6500) * np.exp(-T(.12) * 52), 0, 1.0); t = T(.3); suma(x, barre(76 + 170 * np.exp(-t * 34)) * np.exp(-t * 14), 0, 1.5); d = .4; t = T(d); suma(x, (barre(980 - 520 * (t / d) ** .8 + 24 * np.sin(2 * np.pi * 27 * t)) + .4 * barre(1960 - 1040 * (t / d) ** .8)) * np.minimum(1, t / .03) * np.minimum(1, (d - t) / .1), .11, .26); g('plaf', x, .92)
# ah… ah… ¡ACHÍS! (la explosión cae en 0,34)
x = V(1.1)
for a, f, v in [(0, 470, .35), (.105, 570, .45), (.205, 700, .55)]: d = .085; t = T(d); e = np.sin(np.pi * t / d) ** .8; suma(x, (voz(f * (1 + .22 * t / d), A_, 16) * .8 + .9 * banda(ruido(d), 1200, 5200)) * e, a, v)
d = .1; suma(x, banda(ruido(d), 2300, 10500) * np.minimum(1, T(d) / .004) * np.exp(-T(d) * 16), .34, 2.4); d = .2; t = T(d); suma(x, voz(980 - 420 * t / d, I_, 14) * np.minimum(1, t / .008) * np.exp(-t * 13), .385, 1.5); d = .3; suma(x, banda(ruido(d), 3800, 11500) * np.minimum(1, T(d) / .03) * np.exp(-T(d) * 13), .47, 1.3); t = T(.35); suma(x, barre(52 + 100 * np.exp(-t * 26)) * np.exp(-t * 11), .34, 2.6); g('achis', eco(x, .35, .22), .92)
# campana de feria
x = V(2.0); b = 1060; suma(x, metal(2.0, [b * k for k in (.5, 1, 1.19, 1.51, 2, 2.52, 3.01, 4.17, 5.4)], [2.1, 1.9, 2.4, 3, 3.6, 5, 6.5, 9, 13], [.35, 1, .55, .3, .7, .35, .4, .25, .15]) * np.minimum(1, T(2.0) / .0015), 0); suma(x, banda(ruido(.02), 2500, 12000) * np.exp(-T(.02) * 200), 0, 1.0); g('din', x, .85)
# mazazo
x = V(.55); t = T(.4); suma(x, barre(46 + 150 * np.exp(-t * 30)) * np.exp(-t * 10), 0, 1.6); suma(x, metal(.2, [245, 520, 905], [26, 34, 48], [1, .7, .4]), 0, .9); suma(x, banda(ruido(.06), 500, 5200) * np.exp(-T(.06) * 75), 0, 1.0); suma(x, metal(.25, [1480, 2210], [17, 22], [.6, .4]), .012, .35); g('mazo', x, .95)
# la moneda sube: silbato de émbolo
d = 1.0; t = T(d); f = 430 + 1650 * (1 - (1 - t / d) ** 2.2) + 26 * np.sin(2 * np.pi * 7 * t); g('sube', (barre(f) + .3 * barre(2 * f) + .12 * banda(ruido(d), 900, 5200)) * np.minimum(1, t / .02) * np.minimum(1, (d - t) / .06) * (.65 + .35 * t / d), .55)
# nieve que cae en la cabeza
x = V(.5); t = T(.4); suma(x, barre(58 + 80 * np.exp(-t * 26)) * np.exp(-t * 12), 0, 1.1); suma(x, banda(ruido(.4), 180, 1700) * np.minimum(1, T(.4) / .008) * np.exp(-T(.4) * 14), 0, 1.2)
for i in range(9): suma(x, banda(ruido(.03), 1500, 6000) * np.exp(-T(.03) * 120), .05 + .035 * i, rng.uniform(.1, .28))
g('nieve', x, .85)
# aguantarse el grito: «mmm… mmm…» que sube y tiembla
x = V(1.85)
for i, a in enumerate([.1, .46, .8, 1.08, 1.3, 1.48, 1.64]): d = [.3, .28, .24, .2, .17, .15, .16][i]; t = T(d); f = (190 + 26 * i) * (1 + .22 * np.sin(np.pi * t / d)) * (1 + .03 * np.sin(2 * np.pi * 19 * t)); suma(x, voz(f, M_, 9, .9) * np.sin(np.pi * t / d) ** .7, a, .7 + .07 * i); suma(x, banda(ruido(d), 500, 1500) * np.sin(np.pi * t / d), a, .05 + .02 * i)
g('mmm', x, .7)
# revienta: tapón y pedorreta de aire
x = V(.75); d = .06; t = T(d); suma(x, barre(260 + 1300 * t / d) * np.minimum(1, t / .001) * np.exp(-t * 34), 0, 1.6); suma(x, banda(ruido(.03), 700, 8000) * np.exp(-T(.03) * 110), 0, 1.2); t = T(.35); suma(x, barre(50 + 130 * np.exp(-t * 26)) * np.exp(-t * 11), 0, 1.4); d = .5; t = T(d); am = np.maximum(0, np.sin(2 * np.pi * np.cumsum(62 - 26 * t / d) / SR)) ** 2; suma(x, banda(ruido(d), 260, 3400) * am * np.exp(-t * 7), .02, 1.5); g('reviente', x, .92)
# corte de chocolate
x = V(.2); suma(x, banda(ruido(.03), 1500, 9500) * np.exp(-T(.03) * 130), 0, 1.0); t = T(.14); suma(x, barre(150 + 160 * np.exp(-t * 60)) * np.exp(-t * 34), 0, 1.2); suma(x, banda(ruido(.02), 2500, 9000) * np.exp(-T(.02) * 170), .034, .5); g('corte', x, .85)
print(sorted(os.listdir(D)))
