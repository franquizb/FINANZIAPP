# Efectos propios (sintetizados) del Reel del boli → nino/sfx/*.wav (después se copian a cache-voz/sfx-fir-*.wav)
import os, wave, numpy as np
SR = 44100; rng = np.random.default_rng(61); D = '/tmp/claude-0/s/026694574786/scratchpad/nino/sfx'; os.makedirs(D, exist_ok=True)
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
# --- efectos del Niño -------------------------------------------------------
def madera(f, d=.07, v=1.): return metal(d, [f, f * 2.32, f * 4.1], [70, 95, 130], [1, .5, .25]) * v
# el bombo girando: bolitas de madera que repican en una jaula de metal
x = V(2.3)
for i in range(190): a = rng.uniform(0, 2.2); suma(x, madera(rng.uniform(1300, 2900), .05), a, rng.uniform(.15, .8))
for i in range(60): b = rng.uniform(3800, 6800); suma(x, metal(.05, [b, b * 1.5], [90, 120], [1, .5]), rng.uniform(0, 2.2), rng.uniform(.05, .22))
g('bombo', x * (0.75 + .25 * np.sin(2 * np.pi * 2.6 * T(2.3))), .85)
# barrigazo: golpe hueco y muelle
x = V(.7); t = T(.35); suma(x, barre(70 + 170 * np.exp(-t * 30)) * np.exp(-t * 13), 0, 1.4); suma(x, banda(ruido(.06), 300, 3800) * np.exp(-T(.06) * 70), 0, .8); t = T(.5); suma(x, barre(330 * (1 + .3 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 5))) * np.exp(-t * 7), .05, .3)
for i in range(16): suma(x, madera(rng.uniform(1400, 2800), .05), .03 + .3 * rng.random(), .3)
g('choque', x, .92)
# cartel que se planta
x = V(.4); suma(x, banda(ruido(.12), 500, 7000) * np.exp(-T(.12) * 38), 0, 1.); t = T(.2); suma(x, barre(120 + 160 * np.exp(-t * 45)) * np.exp(-t * 22), 0, 1.1); g('carton', x, .85)
# chupete: tres chupetones rápidos
x = V(1.0)
for i in range(4): t = T(.11); f = 520 + 420 * np.sin(np.pi * t / .11) ; suma(x, (barre(f) * .6 + .25 * barre(2.02 * f)) * np.sin(np.pi * t / .11) ** 1.4, .23 * i, .8); suma(x, banda(ruido(.02), 1500, 6000) * np.exp(-T(.02) * 180), .23 * i + .1, .5)
g('chupete', x, .7)
# diez bolas que se colocan
x = V(.6)
for i in range(10): suma(x, madera(900 + 130 * i, .09), .02 + .03 * i, .8)
g('bolas', x, .75)
# gong de salón, corto
x = V(1.5); suma(x, metal(1.45, [196, 294, 392, 523, 659, 988], [3.2, 3.8, 4.4, 5.5, 7, 9], [1, .7, .55, .4, .3, .2]), 0, 1.); suma(x, banda(ruido(.04), 400, 3000) * np.exp(-T(.04) * 90), 0, .5); g('gong', x, .8)
# monóculo que cae y tintinea
x = V(.9); t = T(.26); f = 1500 * (1 - .5 * t / .26); suma(x, barre(f) * np.minimum(1, t / .02) * .35, 0, .6)
for a, v in [(.27, 1.), (.41, .6), (.51, .4), (.58, .25)]: suma(x, metal(.3, [3150, 4720, 7010], [16, 22, 32], [1, .6, .35]), a, v)
g('monoculo', x, .7)
# cuatro personas que celebran («¡eeeh!»), con vocales sintéticas
def voz(f0, d, fm, sem):
    t = T(d); f = f0 * (1 + .16 * np.sin(np.pi * np.minimum(1, t / d)) + .012 * np.sin(2 * np.pi * 5.6 * t + sem)); x = np.zeros(len(t))
    for h in range(1, 26):
        fh = f0 * h; a = sum(k / (1 + ((fh - q) / b) ** 2) for q, b, k in fm); x += a * np.sin(2 * np.pi * np.cumsum(f * h) / SR + h)
    return x * np.minimum(1, t / .05) * np.minimum(1, (d - t) / .25)
E_ = [(520, 90, 1.), (1850, 140, .6), (2500, 180, .35)]
x = V(1.7)
for i, (f0, a) in enumerate([(165, 0.0), (240, .04), (300, .09), (205, .13), (355, .17)]): suma(x, voz(f0, 1.35, E_, i), a, .5)
suma(x, banda(ruido(1.6), 900, 5200) * np.exp(-T(1.6) * 1.6) * (0.4 + .6 * (rng.random(int(1.6 * SR)) > .5)), 0, .12)
for i in range(46): suma(x, banda(ruido(.018), 900, 5200) * np.exp(-T(.018) * 170), .15 + 1.35 * rng.random(), .5)
g('vitores', eco(x), .8)
# la sonrisa que se cae: tres notas de trombón cada vez más graves
for n, f0 in [('cae1', 233), ('cae2', 208), ('cae3', 165)]:
    t = T(.36); f = f0 * (1 - .13 * (t / .36) ** 1.5) * (1 + .012 * np.sin(2 * np.pi * 6 * t)); x = sum(barre(f * h) / h ** 1.1 * np.exp(-((h - 3) / 5.) ** 2) for h in range(1, 12)); g(n, x * np.minimum(1, t / .02) * np.minimum(1, (.36 - t) / .09), .7)
# ¡ñam!: bocado con dientes
x = V(.45); suma(x, banda(ruido(.05), 700, 7000) * np.exp(-T(.05) * 75), .0, 1.); suma(x, madera(720, .1), 0, 1.); suma(x, madera(1080, .1), .012, .8); t = T(.16); suma(x, barre(300 - 900 * t) * np.exp(-t * 18), .01, 1.); t = T(.2); suma(x, barre(180 + 260 * t / .2) * np.sin(np.pi * t / .2) * .5, .16, .7); g('nam', x, .92)
