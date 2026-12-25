# Efectos propios (sintetizados) de la caja de objetos perdidos → caja/sfx/*.wav (después se copian a cache-voz/sfx-caj-*.wav)
import os, wave, numpy as np
SR = 44100; rng = np.random.default_rng(2612); D = '/tmp/claude-0/s/026694574786/scratchpad/caja/sfx'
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
# ah-¡CHÚS! (la explosión cae en 0,17): aire hacia dentro, reventón, «chuu» de dibujo, papeles
x = V(1.35)
d = .17; t = T(d); suma(x, (voz(430 * (1 + .75 * (t / d) ** 1.5), A_, 16) * .9 + .8 * banda(ruido(d), 1400, 5600)) * (t / d) ** .7, 0, .5)
d = .16; suma(x, banda(ruido(d), 2100, 11000) * np.minimum(1, T(d) / .003) * np.exp(-T(d) * 13), .17, 2.3)
d = .34; t = T(d); suma(x, voz(900 - 560 * (t / d) ** .6, U_, 16) * np.minimum(1, t / .01) * np.exp(-t * 7), .2, 1.5)
d = .5; t = T(d); suma(x, barre(52 + 170 * np.exp(-t * 26)) * np.exp(-t * 8), .17, 1.5)
d = .9; t = T(d); suma(x, banda(ruido(d), 500, 4200) * np.minimum(1, t / .02) * np.exp(-t * 4.2), .19, .8)
for i in range(26): d = .035; suma(x, banda(ruido(d), 1500, 7500) * np.sin(np.pi * T(d) / d), .26 + .95 * (i / 26) ** 1.3 + .02 * rng.random(), rng.uniform(.18, .5) * (1 - i / 34))
g('achis', x, .95)
# tragos: glu (cada vez más gordos)
for k, b in enumerate([1.0, .84, .66]):
    d = .34; x = V(d + .06); t = T(.13); suma(x, barre(b * (420 - 250 * (t / .13))) * np.sin(np.pi * t / .13) ** .7, 0, .9); t = T(.2); suma(x, barre(b * (150 + 330 * (t / .2) ** 2)) * np.sin(np.pi * t / .2) ** .8, .115, 1.0); suma(x, voz(b * (190 + 60 * np.sin(np.pi * T(.2) / .2)), U_, 12) * np.sin(np.pi * T(.2) / .2), .06, .5); suma(x, banda(ruido(.05), 300, 1600) * np.exp(-T(.05) * 60), .0, .5); g(f'gulp{k + 1}', x, .85)
# eructo de cartón (y la moneda)
d = .5; t = T(d); f = (96 + 26 * np.sin(np.pi * np.minimum(1, t / .3)) - 34 * (t / d) ** 2) * (1 + .1 * np.sin(2 * np.pi * 27 * t) + .05 * banda(ruido(d), 5, 60)); m = np.clip(t / .12, 0, 1); x = V(.8); suma(x, (voz(f, O_, 40, .35) * (1 - m) + voz(f, A_, 40, .35) * m) * np.minimum(1, t / .015) * np.minimum(1, (d - t) / .16), 0, 1); suma(x, banda(ruido(d), 200, 1500) * np.exp(-t * 7), 0, .25); suma(x, metal(.4, [2350, 3320, 5010], [8, 11, 16], [1, .6, .4]), .1, .32); g('eructo', x, .8)
# el buzón mastica papel
x = V(.62)
for i in range(4):
    a = .02 + .135 * i
    for j in range(7): d = .02; suma(x, banda(ruido(d), 1100, 7200) * np.exp(-T(d) * 150), a + .008 * j + .004 * rng.random(), rng.uniform(.5, 1))
    t = T(.06); suma(x, barre(230 - 90 * t / .06) * np.sin(np.pi * t / .06), a + .05, .55)
g('mastica', x, .7)
# ¡puaj! lo escupe
x = V(.42); suma(x, banda(ruido(.03), 700, 7000) * np.exp(-T(.03) * 120), 0, 1.4); d = .2; t = T(d); suma(x, voz(620 - 330 * t / d, E_, 16) * np.minimum(1, t / .006) * np.exp(-t * 12), .012, 1); t = T(.3); suma(x, banda(ruido(.3), 900, 4200) * np.sin(np.pi * t / .3) ** 2, .05, .4); g('escupe', x, .85)
# público que ruge
d = 2.6; t = T(d); e = np.minimum(1, t / .1) * (.55 + .45 * np.exp(-t * 1.1)) * np.minimum(1, (d - t) / .9); x = (banda(ruido(d), 420, 1500) * .9 + banda(ruido(d), 1500, 3600) * .55) * (1 + .22 * banda(ruido(d), .5, 7)) * e * .5
for i in range(17): dd = rng.uniform(.35, .8); tt = T(dd); f0 = rng.uniform(230, 620); f = f0 * (1 + rng.uniform(.15, .5) * np.sin(np.pi * np.minimum(1, tt / dd * 1.2))); suma(x, voz(f, [O_, U_, A_][i % 3], 12) * np.sin(np.pi * tt / dd) ** .6, rng.uniform(0, 1.5), rng.uniform(.05, .13))
for i in range(3): dd = .42; tt = T(dd); f = 1500 + 900 * np.sin(np.pi * tt / dd) + 250 * i; suma(x, barre(f) * np.sin(np.pi * tt / dd), .15 + .45 * i, .1)
g('gentio', x, .8)
# compás de concierto: bombo y palmas (0,73 s por bote)
x = V(1.5)
for i in range(2): t = T(.28); suma(x, barre(48 + 130 * np.exp(-t * 34)) * np.exp(-t * 11), .73 * i, 1.3); suma(x, banda(ruido(.03), 1500, 9000) * np.exp(-T(.03) * 150), .73 * i, .3)
for i in range(2):
    for j in range(3): suma(x, banda(ruido(.09), 900, 4200) * np.exp(-T(.09) * 48), .365 + .73 * i + .011 * j, .6)
g('compas', x, .8)
# psst: secreto
x = V(.5); d = .16; t = T(d); suma(x, banda(ruido(.02), 600, 3000) * np.exp(-T(.02) * 200), 0, 1); suma(x, banda(ruido(d), 4200, 11500) * np.minimum(1, t / .02) * np.minimum(1, (d - t) / .03), .015, .8); suma(x, banda(ruido(.03), 2200, 9000) * np.exp(-T(.03) * 130), .18, 1); d = .14; t = T(d); suma(x, banda(ruido(d), 4200, 11500) * np.minimum(1, t / .02) * np.minimum(1, (d - t) / .03), .26, .6); suma(x, banda(ruido(.03), 2200, 9000) * np.exp(-T(.03) * 130), .4, .8); g('psst', x, .55)
# las cajas de la estantería se despiertan: marimba que sube (12 golpes cada 0,055 s) y acorde
x = V(1.6); n = [0, 4, 7, 12, 9, 14, 12, 16, 19, 16, 21, 24]
for i, k in enumerate(n): f = 262 * 2 ** (k / 12); suma(x, metal(.32, [f, f * 3.93, f * 9.2], [11, 24, 45], [1, .35, .15]), .055 * i, .7 + .03 * i); suma(x, banda(ruido(.02), 700, 3500) * np.exp(-T(.02) * 180), .055 * i, .25)
for k in (12, 16, 19, 24): f = 262 * 2 ** (k / 12); suma(x, metal(.8, [f, f * 3.93], [5, 14], [1, .25]), .7, .5)
g('cajas', eco(x, .3, .16), .75)
# marcha nupcial (dominio público), cuatro campanas
x = V(1.5)
for a, k, v in [(0, 0, 1), (.26, 5, .9), (.42, 5, .75), (.52, 5, 1)]: f = 392 * 2 ** (k / 12); suma(x, metal(.9, [f, f * 2, f * 3.01, f * 4.2, f * .5], [4.5, 6, 9, 13, 4], [1, .55, .35, .2, .4]), a, v)
g('boda', eco(x, .4, .24), .7)
# apretón de goma y suspiro
d = .42; t = T(d); f = 820 + 620 * np.sin(np.pi * t / d) + 40 * np.sin(2 * np.pi * 31 * t); x = V(.6); suma(x, (barre(f) + .5 * barre(2.02 * f) + .25 * banda(ruido(d), 1500, 5000)) * np.sin(np.pi * t / d) ** .7, 0, .8); g('apreton', x, .6)
# silbido de algo que cae y ¡plop!
d = .62; t = T(d); x = V(.95); suma(x, (barre(1900 - 1250 * (t / d) ** .9 + 18 * np.sin(2 * np.pi * 9 * t)) + .1 * banda(ruido(d), 1000, 4000)) * np.minimum(1, t / .04) * np.minimum(1, (d - t) / .02), 0, .55); t = T(.14); suma(x, barre(240 + 460 * (t / .14) ** 2) * np.sin(np.pi * t / .14), d, 1.2); suma(x, banda(ruido(.05), 200, 1800) * np.exp(-T(.05) * 70), d, .9); g('silbido', x, .7)
# saludos: pops de tapón que suben (la familia asoma)
x = V(.7)
for i, k in enumerate([0, 3, 5, 7, 12]): t = T(.09); f = 330 * 2 ** (k / 12); suma(x, barre(f * (1 + .9 * (t / .09) ** 2)) * np.sin(np.pi * t / .09) ** .7, .012 + .075 * i, .8); suma(x, banda(ruido(.012), 900, 5000) * np.exp(-T(.012) * 260), .012 + .075 * i, .5)
g('asoman', x, .7)
print('ok', sorted(os.listdir(D)))
