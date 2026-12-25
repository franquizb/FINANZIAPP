# Efectos propios (sintetizados) de la caja de objetos perdidos → fsa/sfx/*.wav (después se copian a cache-voz/sfx-caj-*.wav)
import os, wave, numpy as np
SR = 44100; rng = np.random.default_rng(3112); D = '/tmp/claude-0/s/026694574786/scratchpad/fsa/sfx'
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
def voz(f0, form, H=24, tilt=.6):
    ph = 2 * np.pi * np.cumsum(f0) / SR; o = np.zeros(len(f0))
    for h in range(1, H + 1): f = h * f0; a = sum(gn / (1 + ((f - F) / B) ** 2) for F, B, gn in form); o += np.where(f < 15000, a, 0) * np.sin(h * ph) / h ** tilt
    return o
A_ = [(1050, 190, 1), (1650, 260, .8), (3500, 500, .35)]; U_ = [(380, 110, 1), (900, 180, .7), (2700, 400, .25)]; O_ = [(560, 130, 1), (950, 170, .8), (2800, 400, .25)]; E_ = [(620, 150, 1), (2100, 300, .8), (3300, 400, .4)]

rampa = lambda t, d, a=.01, b=.03: np.minimum(1, t / a) * np.minimum(1, (d - t) / b)
# campanada de Nochevieja
d = 2.4; t = T(d); x = metal(d, [98, 196, 233, 294, 392, 494, 587, 784, 1047, 1318], [1.1, 1.5, 1.9, 2.3, 2.6, 3.4, 4.2, 5.2, 7, 9], [.5, 1, .7, .5, .75, .35, .3, .28, .18, .12]); suma(x, banda(ruido(.05), 900, 6000) * np.exp(-T(.05) * 90), 0, .8); suma(x, barre(60 + 60 * np.exp(-T(.25) * 30)) * np.exp(-T(.25) * 12), 0, .8); g('campana', eco(x, .5, .2), .95)
# trituradora: motor y papel
d = 2.6; t = T(d); m = sum(np.sin(2 * np.pi * 92 * h * t + h) / h for h in range(1, 9)) * (1 + .35 * np.sin(2 * np.pi * 46 * t)); p = banda(ruido(d), 900, 6500) * (.35 + .65 * (np.sin(2 * np.pi * 23 * t) > 0)); x = (.5 * m / 2 + .8 * p) * rampa(t, d, .06, .1); g('tritura', x, .8)
# reja: cadena que corre y ¡clang!
x = V(1.6)
for i in range(9): suma(x, metal(.06, [1900 + 260 * (i % 3), 3100, 4700], [60, 70, 90], [1, .6, .4]), i * .02, .22 + .02 * i)
suma(x, metal(1.3, [318, 497, 733, 1012, 1490, 2130, 2980], [3.6, 4.2, 5, 6, 7.5, 9, 12], [1, .9, .8, .6, .5, .35, .25]), .18, 1.1); suma(x, banda(ruido(.12), 200, 5000) * np.exp(-T(.12) * 42), .18, 1.4); t = T(.4); suma(x, barre(58 + 110 * np.exp(-t * 28)) * np.exp(-t * 9), .18, 1.6)
suma(x, metal(.6, [505, 760, 1510], [8, 9, 12], [1, .7, .4]), .36, .35); g('reja', eco(x, .4, .16), .95)
# ¡splat! y resbalón de goma
x = V(1.25); suma(x, banda(ruido(.22), 260, 5200) * np.exp(-T(.22) * 26), 0, 2.2); t = T(.3); suma(x, barre(64 + 190 * np.exp(-t * 24)) * np.exp(-t * 11), 0, 1.7); t = T(.12); suma(x, barre(700 - 420 * t / .12) * np.sin(np.pi * t / .12), .02, .5)
d = .62; t = T(d); suma(x, (barre(760 - 330 * t / d + 60 * np.sin(2 * np.pi * 13 * t)) + .5 * barre(1520 - 660 * t / d)) * (.45 + .55 * np.sin(2 * np.pi * 9 * t) ** 2) * rampa(t, d, .05, .12), .5, .3); g('splat', x, .95)
# aspira con todas sus fuerzas
d = 1.15; t = T(d); r = ruido(d); w = t / d; x = (banda(r, 300, 1100) * (1 - w) + banda(r, 700, 2600) * w * 1.2) * (.25 + .75 * w ** 1.2); x = x / np.max(np.abs(x)) + .35 * voz(190 + 210 * w, U_, 14) / 3 * w; g('aspira', x * rampa(t, d, .08, .03), .85)
# se desinfla: pfff
d = .7; t = T(d); f = 88 - 44 * t / d; q = (np.sin(2 * np.pi * np.cumsum(f) / SR) > .15).astype(float); x = banda(q * ruido(d), 180, 2400) * (1 - t / d) ** 1.1 * np.minimum(1, t / .01) + .5 * barre(f) * q * np.exp(-t * 5); g('pff', x, .85)
# ronquido y silbidito
x = V(1.7); d = .74; t = T(d); suma(x, banda(ruido(d), 130, 1000) * (.25 + .75 * (np.sin(2 * np.pi * (24 + 5 * t) * t) > 0)) * np.sin(np.pi * t / d) ** .8, 0, 1.6); d = .62; t = T(d); suma(x, (barre(1180 - 420 * t / d + 14 * np.sin(2 * np.pi * 6 * t)) + .16 * banda(ruido(d), 900, 3000)) * np.sin(np.pi * t / d), .86, .42); g('ronca', x, .85)
# chof: chorro de crema
x = V(.5); d = .3; t = T(d); suma(x, banda(ruido(d), 350, 3600) * (.4 + .6 * np.sin(2 * np.pi * 19 * t) ** 2) * np.exp(-t * 7), 0, 1.4); t = T(.12); suma(x, barre(210 + 420 * (t / .12) ** 2) * np.sin(np.pi * t / .12), .02, 1); t = T(.1); suma(x, barre(330 + 500 * (t / .1) ** 2) * np.sin(np.pi * t / .1), .2, .5); g('chof', x, .9)
