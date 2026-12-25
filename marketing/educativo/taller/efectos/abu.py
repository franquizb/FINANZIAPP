# Efectos propios (sintetizados) del Reel de la abuela → abu/sfx/*.wav (después se copian a cache-voz/sfx-abu-*.wav)
import os, wave, numpy as np
SR = 44100; rng = np.random.default_rng(51); D = '/tmp/claude-0/s/026694574786/scratchpad/abu/sfx'; os.makedirs(D, exist_ok=True)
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
def eco(x, d=0.35, vol=0.18, n=900):   # cola corta de sala
    r = V(len(x) / SR + d); suma(r, x, 0); h = banda(ruido(d), 300, 5200) * np.exp(-T(d) * 13); k = np.fft.irfft(np.fft.rfft(x, len(r)) * np.fft.rfft(h, len(r)), len(r)); return r + vol * k / (np.max(np.abs(k)) + 1e-9) * np.max(np.abs(x))
# sello de caucho: golpe sordo con palmada corta
x = V(0.45); t = T(0.4); suma(x, barre(58 + 95 * np.exp(-t * 34)) * np.exp(-t * 14), 0); suma(x, banda(ruido(.06), 300, 2600) * np.exp(-T(.06) * 70), 0, 1.0); suma(x, banda(ruido(.05), 200, 900) * np.exp(-T(.05) * 60), .12, .25); g('sello', x)
# cartones que saltan en el tablero: 15 «pop» que suben
x = V(1.05)
for i in range(15): d = .09; t = T(d); f0 = 300 * 2 ** (i / 9) * rng.uniform(.96, 1.04); suma(x, barre(f0 * (1 + 1.1 * t / d)) * np.minimum(1, t / .003) * np.exp(-t * 38), .02 + .045 * i, .8); suma(x, banda(ruido(.018), 900, 4200) * np.exp(-T(.018) * 260), .02 + .045 * i, .35)
g('pops', x, .7)
# el mínimo se desploma: silbato de émbolo que baja a tres peldaños
x = V(0.75)
for i, f0 in enumerate([1250, 980, 760]): t = T(.19); suma(x, (barre(f0 * (1 - .42 * t / .19)) + .25 * barre(2 * f0 * (1 - .42 * t / .19))) * np.minimum(1, t / .008) * np.minimum(1, (.19 - t) / .02), .2 * i, .8)
g('desploma', x, .6)
# formularios que llueven
x = V(1.9)
for i in range(16): d = .2; t = T(d); suma(x, banda(ruido(d), 1300, 8200) * np.sin(np.pi * t / d) ** 1.4 * (.5 + .5 * np.sin(2 * np.pi * 34 * t) ** 2), .02 + .105 * i, rng.uniform(.45, 1)); suma(x, banda(ruido(.03), 500, 3500) * np.exp(-T(.03) * 130), .02 + .105 * i + .17, .7)
g('papeles', x, .7)
# olfateo: tres inspiraciones cortas
x = V(0.9)
for i, (a, d) in enumerate([(0, .13), (.2, .13), (.42, .26)]): t = T(d); n = ruido(d); e = np.sin(np.pi * np.minimum(1, t / d)) ** .8; b = banda(n, 700, 2300) * (1 - t / d) + banda(n, 1700, 5200) * (t / d); suma(x, b * e, a, 1)
g('olfa', x, .75)
# la zapatilla heroica: acorde de coro que se abre y campanilla
d = .95; t = T(d); x = V(1.2); env = np.minimum(1, t / .07) * np.minimum(1, (d - t) / .3)
for f in [261.6, 329.6, 392, 523.3, 659.3, 784]:
    for k in range(4): vib = 1 + .006 * np.sin(2 * np.pi * (5.2 + .4 * k) * t + k); c = barre(f * (1 + .003 * (k - 1.5)) * vib); suma(x, (c + .4 * barre(2 * f * (1 + .003 * (k - 1.5)) * vib) + .16 * barre(3 * f * vib)) * env, 0, .12)
suma(x, metal(.9, [2093, 3136, 4186, 5274], [5, 6, 8, 10], [.5, .4, .3, .2]) * np.minimum(1, T(.9) / .004), .03, .45); g('heroe', x, .8)
# zapatilla que gira por el aire
d = .56; t = T(d); r = 12 + 15 * t / d; am = .5 + .5 * np.sin(2 * np.pi * np.cumsum(r) / SR); x = banda(ruido(d), 350, 2600) * (.25 + .75 * am) * np.minimum(1, t / .06) * (.5 + .8 * t / d) + .35 * barre(330 + 420 * (t / d) ** 1.5) * am * np.minimum(1, t / .06); g('gira', x, .8)
# ¡ZASCA!: palmada seca, cuerpo y cola de sala
x = V(0.32); suma(x, banda(ruido(.14), 900, 9500) * np.exp(-T(.14) * 62), 0, 1.0); suma(x, banda(ruido(.012), 2500, 14000), 0, 1.5); t = T(.2); suma(x, barre(150 + 260 * np.exp(-t * 60)) * np.exp(-t * 24), 0, 1.25); suma(x, banda(ruido(.05), 1500, 9000) * np.exp(-T(.05) * 120), .011, .8); g('zasca', eco(x, .4, .3), .97)
# carrera en el sitio: bongos que aceleran y silbido de salida
x = V(1.15); p = 0.; i = 0
while p < .56: f0 = [330, 420][i % 2] * (1 + .25 * p); d = .13; t = T(d); suma(x, barre(f0 * (1 + .35 * np.exp(-t * 60))) * np.exp(-t * 30) + .3 * banda(ruido(d), 700, 3000) * np.exp(-t * 130), p, .8 + .2 * (i % 2)); p += .072 - .03 * p; i += 1
t = T(.42); suma(x, (barre(700 + 1500 * (t / .42) ** 1.4)) * np.minimum(1, t / .03) * np.exp(-t * 6), .56, .5); suma(x, banda(ruido(.42), 600, 5200) * np.minimum(1, t / .03) * np.exp(-t * 9), .56, .6); g('carrera', x, .8)
# muelle: el sombrero aterriza en el moño
d = .6; t = T(d); f = 190 * (1 + .5 * np.exp(-t * 7) * np.sin(2 * np.pi * (15 - 8 * t) * t)) + 60 * t; x = (barre(f) + .5 * barre(2 * f) + .2 * barre(3 * f)) * np.minimum(1, t / .004) * np.exp(-t * 5.5); g('muelle', x, .75)
# golpe fuera de cuadro y cacharros
x = V(.95); t = T(.3); suma(x, barre(70 + 90 * np.exp(-t * 30)) * np.exp(-t * 14), 0, 1.1); suma(x, banda(ruido(.2), 200, 2400) * np.exp(-T(.2) * 26), 0, .9)
for a, b, v in [(.1, 1350, .8), (.2, 1900, .55), (.29, 1520, .5), (.4, 2300, .35), (.47, 1750, .28), (.6, 2550, .18)]: suma(x, metal(.3, [b, b * 1.47, b * 2.09, b * 2.9], [15, 18, 24, 32], [1, .7, .5, .3]), a, v)
g('cacharros', x, .8)
# soplido
d = .42; t = T(d); g('sopla', banda(ruido(d), 500, 3400) * np.minimum(1, t / .05) * np.exp(-t * 5.5) * (1 + .15 * np.sin(2 * np.pi * 21 * t)), .6)
# guiño: destello de triángulo
x = metal(.9, [2637, 3951, 5274, 7040], [5.5, 7, 9, 13], [1, .5, .35, .2]) * np.minimum(1, T(.9) / .002); g('guino', x, .6)
# sobre que se hincha: goma que chirría y aire; en tres alturas
for k, f0 in enumerate([210, 270, 345]): d = .3; t = T(d); fr = f0 * (1 + .75 * (t / d) ** .8) * (1 + .03 * np.sin(2 * np.pi * 47 * t)); x = (barre(fr) + .55 * barre(2 * fr) + .3 * barre(3.01 * fr)) * np.minimum(1, t / .015) * np.minimum(1, (d - t) / .05) + .8 * banda(ruido(d), 900, 5200) * np.minimum(1, t / .02) * np.exp(-t * 7); g(f'infla{k + 1}', x, .62)
# goma a punto de reventar
d = .66; t = T(d); fr = 520 + 760 * (t / d) ** 1.6; am = .55 + .45 * np.sin(2 * np.pi * np.cumsum(20 + 26 * t / d) / SR); g('tensa', (barre(fr) + .5 * barre(1.5 * fr) + .3 * barre(2.02 * fr)) * am * np.minimum(1, t / .05) * (.35 + .65 * t / d), .5)
# reventón: petardazo, bombo y confeti que revolotea
x = V(1.35); suma(x, banda(ruido(.012), 1500, 15000), 0, 1.7); suma(x, banda(ruido(.22), 500, 8000) * np.exp(-T(.22) * 34), 0, 1.1); t = T(.45); suma(x, barre(46 + 150 * np.exp(-t * 26)) * np.exp(-t * 8), 0, 1.5)
for i in range(26): d = .06; suma(x, banda(ruido(d), 2500, 10000) * np.sin(np.pi * T(d) / d), .12 + 1.0 * rng.random(), rng.uniform(.08, .26))
g('revienta', x, .95)
# llaves
x = V(.62)
for i in range(13): b = rng.uniform(2300, 5200); suma(x, metal(.2, [b, b * 1.39, b * 2.2], [24, 30, 40], [1, .6, .4]), [0, .035, .06, .1, .13, .17, .2, .24, .3, .33, .37, .43, .47][i], rng.uniform(.4, 1) * (1 - .05 * i))
g('llaves', x, .6)
# frenazo y golpe de chapa
x = V(.8); d = .3; t = T(d); e = np.minimum(1, t / .03) * np.minimum(1, (d - t) / .03); suma(x, (.6 * barre(1450 - 260 * t / d + 25 * np.sin(2 * np.pi * 61 * t)) + .5 * barre(1930 - 330 * t / d) + .6 * banda(ruido(d), 900, 4200)) * e, 0, .8); suma(x, metal(.35, [210, 340, 520, 880], [16, 18, 22, 30], [1, .7, .5, .3]), .3, .8); d = .22
for a, f0 in [(.44, 440), (.44, 554)]: t = T(d); suma(x, (barre(np.full(len(t), f0)) + .5 * barre(np.full(len(t), 2 * f0)) + .35 * barre(np.full(len(t), 3. * f0)) + .2 * barre(np.full(len(t), 5. * f0))) * np.minimum(1, t / .008) * np.minimum(1, (d - t) / .03), a, .38)
g('freno', x, .7)
# transferencia: caja registradora de cristal
x = V(.9); [suma(x, metal(.6, [f, f * 2.01, f * 3.02], [7, 11, 17], [1, .35, .15]) * np.minimum(1, T(.6) / .003), a, 1) for f, a in [(1046.5, 0), (1318.5, .07), (1568, .14), (2093, .21)]]; g('abono', x, .65)
# de puntillas: pizzicato
x = V(.95)
for i, f0 in enumerate([164.8, 196, 185, 220, 207.7]): d = .3; t = T(d); suma(x, sum(np.sin(2 * np.pi * f0 * h * t) * np.exp(-t * (13 + 6 * h)) / h ** 1.1 for h in range(1, 9)) * np.minimum(1, t / .002), .02 + .15 * i, .85)
g('puntillas', x, .75)
# foco que se enciende y «¡chan!» de metales
x = V(1.0); suma(x, banda(ruido(.02), 600, 5200) * np.exp(-T(.02) * 180), 0, 1.4); suma(x, metal(.12, [310, 760], [40, 60], [1, .6]), .012, .8); d = .62; t = T(d); e = np.minimum(1, t / .02) * np.exp(-t * 3.6)
for f in [116.5, 233.1, 277.2, 329.6, 466.2]: suma(x, sum(np.sin(2 * np.pi * f * h * t + h) / h * np.minimum(1, t / (.008 * h)) for h in range(1, 9)) * e, .05, .3)
g('chan', x, .8)
# pesa de hierro
x = V(.8); t = T(.4); suma(x, barre(52 + 110 * np.exp(-t * 32)) * np.exp(-t * 11), 0, 1.5); suma(x, metal(.7, [196, 415, 660, 1010, 1540], [9, 11, 15, 20, 28], [1, .8, .55, .4, .25]), 0, .75); suma(x, banda(ruido(.05), 500, 5000) * np.exp(-T(.05) * 80), 0, .8); g('pesa', x, .92)
# pesa de juguete: «plin»
x = metal(.7, [2349, 3729, 5587], [8, 11, 16], [1, .45, .25]) * np.minimum(1, T(.7) / .002); y = V(.9); suma(y, x, 0); suma(y, x, .11, .32); suma(y, x, .19, .14); g('plin', y, .6)
# nueve luces que se encienden: escala pentatónica
x = V(1.35)
for i, s_ in enumerate([0, 2, 4, 7, 9, 12, 14, 16, 19]): f = 523.3 * 2 ** (s_ / 12); suma(x, metal(.45, [f, 2 * f, 3 * f], [9, 14, 22], [1, .35, .12]) * np.minimum(1, T(.45) / .003), .085 * i, .8)
g('nueve', x, .6)
# aplastón
x = V(.7); t = T(.42); suma(x, barre(42 + 150 * np.exp(-t * 24)) * np.exp(-t * 9), 0, 1.5); suma(x, banda(ruido(.18), 200, 3200) * np.exp(-T(.18) * 28), 0, 1); d = .2; t = T(d); suma(x, barre(520 - 330 * (t / d)) * np.minimum(1, t / .01) * np.exp(-t * 12), .03, .4); g('aplasta', x, .92)
# hojas del calendario a toda prisa
x = V(.62)
for i in range(9): d = .07; t = T(d); suma(x, banda(ruido(d), 1500, 9000) * np.sin(np.pi * t / d) ** 1.2, .052 * i, .6 + .05 * i); suma(x, banda(ruido(.012), 900, 5000) * np.exp(-T(.012) * 260), .052 * i + .055, .8)
g('hojas', x, .7)
# lacre: aplastón blando y sello
x = V(.55); t = T(.36); suma(x, barre(64 + 120 * np.exp(-t * 28)) * np.exp(-t * 12), 0, 1.4); d = .16; t = T(d); suma(x, banda(ruido(d), 300, 1700) * np.sin(np.pi * t / d) * (.5 + .5 * np.sin(2 * np.pi * 55 * t) ** 2), 0, .9); suma(x, banda(ruido(.03), 800, 4500) * np.exp(-T(.03) * 130), 0, .8); g('lacre', x, .9)
# avión de papel
d = .85; t = T(d); g('avion', banda(ruido(d), 700, 4200) * np.sin(np.pi * t / d) ** 1.3 * (.7 + .3 * np.sin(2 * np.pi * 9 * t)) + .12 * barre(900 + 500 * np.sin(np.pi * t / d)) * np.sin(np.pi * t / d) ** 2, .5)
# sobre gordo que aplasta al nieto: silbido de caída y «pof» de almohada
x = V(1.05); d = .24; t = T(d); suma(x, barre(1500 - 900 * t / d) * np.minimum(1, t / .02), 0, .4); t = T(.5); suma(x, barre(44 + 90 * np.exp(-t * 22)) * np.exp(-t * 8), d, 1.5); suma(x, banda(ruido(.4), 150, 1500) * np.exp(-T(.4) * 13), d, 1.0); g('pof', x, .92)
# beso: se pega, chirría y suelta («¡muac!»)
x = V(.62); d = .17; t = T(d); e = np.sin(np.pi * t / d) ** .7; fr = 900 + 750 * (t / d) ** 2; suma(x, (.5 * barre(fr) + .3 * barre(1.52 * fr) + .9 * banda(ruido(d), 1800, 6000)) * e * (.55 + .45 * np.sin(2 * np.pi * 88 * t)), 0, .75); d = .07; t = T(d); suma(x, barre(420 + 1700 * (t / d)) * np.exp(-t * 34) * np.minimum(1, t / .002), .17, 1.5); suma(x, banda(ruido(.02), 1200, 7500) * np.exp(-T(.02) * 200), .17, 1.4); g('beso', eco(x, .25, .14), .9)
# corazones: arpa
x = V(1.3)
for i, s_ in enumerate([0, 4, 7, 11, 12, 16, 19, 23, 24]): f = 392 * 2 ** (s_ / 12); suma(x, metal(.7, [f, 2 * f, 3 * f, 4 * f], [5, 8, 12, 18], [1, .4, .2, .1]) * np.minimum(1, T(.7) / .003), .06 * i, .7)
g('arpa', x, .55)
print(sorted(os.listdir(D)))
