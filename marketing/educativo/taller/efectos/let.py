# Efectos propios (sintetizados) de la carta de la Seguridad Social → letter/sfx/*.wav (después se copian a cache-voz/sfx-let-*.wav)
import wave, numpy as np
SR = 44100; rng = np.random.default_rng(650); D = '/tmp/claude-0/s/026694574786/scratchpad/letter/sfx'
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

def habla(f0, F, A, H=30):
    ph = 2 * np.pi * np.cumsum(f0) / SR; o = np.zeros(len(f0))
    for h in range(1, H):
        f = h * f0; a = np.zeros(len(f0))
        for (fr, bw, am) in zip(F, [120, 180, 320], [1, .8, .35]): a += am / (1 + ((f - fr) / bw) ** 2)
        o += np.where(f < 9000, a, 0) * np.sin(h * ph) / h ** .4
    return o * A
# guante de goma que sale disparado y da un chasquido a los 0,09 s
x = V(.55); d = .09; t = T(d); suma(x, banda(barre(500 + 1500 * (t / d) ** 2) * (.6 + .4 * np.sign(np.sin(2 * np.pi * 160 * t))), 500, 5000) * (t / d), 0, .35); suma(x, banda(ruido(.05), 700, 9000) * np.exp(-T(.05) * 130), .09, 1.6); t = T(.4); suma(x, barre(230 + 160 * np.sin(2 * np.pi * 17 * t) * np.exp(-t * 9)) * np.exp(-t * 11), .09, .8); g('guante', x, .9)
# el mismo guante, que se despide: goma que rechina
d = .4; t = T(d); x = banda(np.sign(barre(620 + 240 * np.sin(2 * np.pi * 6 * t))) * (.5 + .5 * np.sin(2 * np.pi * 71 * t)), 700, 4200) * np.sin(np.pi * t / d) ** .6; g('goma', x, .6)
# puerta del buzón: chirrido y ¡clac!
x = V(.7); d = .16; t = T(d); f = 900 + 500 * t / d; suma(x, banda(sum(np.sin(2 * np.pi * np.cumsum(f * h) / SR) / h for h in range(1, 6)) * (.6 + .4 * np.sign(np.sin(2 * np.pi * 44 * t))), 700, 5000) * np.minimum(1, t / .02), 0, .16); suma(x, metal(.4, [410, 655, 980, 1510, 2230], [12, 14, 17, 22, 28], [1, .8, .6, .4, .25]), .17, .7); suma(x, banda(ruido(.05), 300, 6000) * np.exp(-T(.05) * 90), .17, 1.0); g('buzon', eco(x, .2, .12), .9)
# cu-cú
x = V(1.0)
for q, f in [(0, 784), (.3, 622)]: d = .24; t = T(d); e = np.minimum(1, t / .02) * np.minimum(1, (d - t) / .06); suma(x, (np.sin(2 * np.pi * f * t) + .25 * np.sin(4 * np.pi * f * t) + .06 * banda(ruido(d), 1000, 5000)) * e, q, 1)
g('cuco', eco(x, .3, .16), .7)
# móvil que vibra encima de la mesa: dos zumbidos
x = V(1.15)
for q in (0, .55): d = .4; t = T(d); e = np.minimum(1, t / .015) * np.minimum(1, (d - t) / .04); suma(x, (np.sign(np.sin(2 * np.pi * 165 * t)) * .5 + banda(ruido(d), 300, 2600) * .35 * (np.sin(2 * np.pi * 82 * t) > 0)) * e, q, 1)
g('vibra', banda(x, 140, 3500), .6)
# el lobo habla con voz de vendedor (no se entiende nada, que para eso está el bocadillo)
d = 1.3; t = T(d); sil = np.array([.0, .12, .2, .33, .42, .55, .68, .8, .92, 1.05, 1.18]); f0 = 118 + 26 * np.sin(2 * np.pi * 1.7 * t) + 14 * np.sin(2 * np.pi * 4.1 * t); F1 = 420 + 260 * (.5 + .5 * np.sin(2 * np.pi * 3.1 * t + 1)); F2 = 1250 + 650 * np.sin(2 * np.pi * 2.3 * t); F3 = np.full(len(t), 2600.); A = np.clip(sum(np.exp(-((t - q - .05) / .045) ** 2) for q in sil), 0, 1); g('lobo', banda(habla(f0, [F1, F2, F3], A), 300, 3400), .75)
# báscula: plato que baila
x = V(.9); t = T(.9); suma(x, barre(300 + 60 * np.sin(2 * np.pi * 7 * t) * np.exp(-t * 3)) * np.exp(-t * 6), 0, .8); suma(x, metal(.6, [880, 1320, 2210], [9, 11, 15], [1, .6, .4]), .0, .5); suma(x, banda(ruido(.06), 200, 3000) * np.exp(-T(.06) * 60), 0, 1.0); g('bascula', x, .8)
# velas que se encienden: cinco soplidos cortos hacia arriba
x = V(.8)
for i in range(5): d = .13; t = T(d); suma(x, banda(ruido(d), 700 + 260 * i, 3600 + 700 * i) * np.sin(np.pi * t / d) ** 1.4, .11 * i, .8)
g('velas', x, .5)
