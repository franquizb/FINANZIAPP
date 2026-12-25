# Efectos propios (sintetizados) del Reel del patinete → cache-voz/sfx-pat-*.wav. Uso: sfx.py [segundos de cinta] [traqueteo] [disco]
import sys
src = open('/tmp/claude-0/s/026694574786/scratchpad/gas/sfx.py', encoding='utf-8').read().split('# ——— el grito de la verde')[0].replace('sfx-gas-', 'sfx-pat-').replace('default_rng(73)', 'default_rng(121)')
exec(src)
E_ = [(560, 140, 1), (2050, 260, .8), (2900, 380, .5)]; U_ = [(330, 110, 1), (760, 160, .5), (2400, 350, .15)]; M_ = [(260, 90, 1), (1100, 200, .2), (2300, 350, .1)]
DC = float(sys.argv[1]) if len(sys.argv) > 1 else .8; DT = float(sys.argv[2]) if len(sys.argv) > 2 else 1.0; DD = float(sys.argv[3]) if len(sys.argv) > 3 else 1.6
def ent(t, a=.004): return np.minimum(1, t / a)
def sal(t, d, b=.03): return np.minimum(1, np.maximum(0, d - t) / b)
def golpe(f=58, sube=150, cae=30, largo=11, d=.4): t = T(d); return barre(f + sube * np.exp(-t * cae)) * np.exp(-t * largo)
def ras(d, lo, hi, cae): return banda(ruido(d), lo, hi) * np.exp(-T(d) * cae)
def zumbido(d, f=100):
    t = T(d); y = sum(np.sin(2 * np.pi * f * h * t + h) / h ** .85 for h in range(1, 15)) * (.75 + .25 * np.sin(2 * np.pi * 50 * t)) * .5; x = V(d); suma(x, banda(y, 60, 1700), 0, 1); p = .0
    while p < d - .03: k = rng.uniform(.006, .02); suma(x, ras(k, 2500, 14000, 90), p, rng.uniform(.25, 1.1)); p += rng.uniform(.03, .13)
    return x
def chapa(d, fs, k=1): return metal(d, fs, [5 + 2.2 * i for i in range(len(fs))], [1 / (1 + .45 * i) for i in range(len(fs))]) * k

# ——— desguace
g('iman', zumbido(1.45) * sal(T(1.45), 1.45, .12), .5)
x = V(1.25); suma(x, golpe(48, 210, 34, 8, .55), 0, 1.8); suma(x, ras(.1, 400, 11000, 45), 0, 1.3); suma(x, chapa(1.1, [212, 347, 498, 731, 1084, 1622, 2380]), .003, .75); suma(x, metal(.5, [4210, 5630, 7350], [12, 16, 22], [.35, .3, .2]), .01, .55); suma(x, chapa(.5, [260, 415, 640]), .085, .35); g('clac', eco(x, .45, .28), .97)
d = .62; t = T(d); f0 = 560 * (1 + .55 * np.minimum(1, t / .07)) * (1 - .22 * np.maximum(0, t - .3) / .3) * (1 + .05 * np.sin(2 * np.pi * 9 * t)); g('ay', eco(voz(f0, A_, d, .14, .72, .1) * ent(t, .015) * sal(t, d, .16), .25, .2), .85)
x = V(.75); suma(x, golpe(75, 190, 42, 15, .35), 0, 1.6); suma(x, ras(.09, 300, 5200, 55), 0, 1.2); suma(x, metal(.3, [520, 910, 1430], [22, 28, 36], [.5, .35, .2]), 0, .5); suma(x, ras(.12, 900, 6000, 26), .16, .22); g('sello', eco(x, .25, .2), .95)
x = V(1.25)   # los cubos saludan: «¡o-la!» de lata
for i, (a, f) in enumerate([(.0, 330), (.2, 455), (.42, 262), (.62, 520)]):
    d = .13; t = T(d); y = voz(f * (1 + .12 * t / d), O_, d, .1, .8) * np.sin(np.pi * t / d) ** .5; suma(x, y * (.6 + .4 * np.sin(2 * np.pi * 92 * t)), a, .8); d = .22; t = T(d); y = voz(f * (1.32 - .3 * t / d), A_, d, .1, .8) * np.sin(np.pi * np.minimum(1, t / d + .12)) ** .6; suma(x, y * (.6 + .4 * np.sin(2 * np.pi * 92 * t)), a + .13, .9); suma(x, metal(.12, [1900 + 170 * i, 3300], [40, 50], [.4, .3]), a, .4)
g('hola', eco(x, .25, .16), .6)
x = V(1.35); suma(x, golpe(70, 180, 40, 16, .3), 0, 1.4); suma(x, ras(.07, 500, 10000, 60), 0, 1.2); suma(x, chapa(.4, [280, 455, 760, 1210]), 0, .4)
for a in (.2, .33, .47, .6): [suma(x, ras(.03, 700, 7000, 80), a + .016 * j, rng.uniform(.4, .9)) for j in range(5)]; suma(x, golpe(110, 90, 40, 26, .14), a, .6)
suma(x, glup(150, 430, .16) if 'glup' in globals() else (barre(150 + 280 * (T(.16) / .16) ** 1.7) * np.sin(np.pi * T(.16) / .16) ** .6), .82, .9); g('nam', x, .85)

# ——— semáforo, silbato y guardia de cuerda
x = V(.2); suma(x, metal(.12, [1650, 2480, 4100], [45, 60, 80], [1, .6, .3]), 0, 1); suma(x, ras(.012, 900, 9000, 150), 0, .6); g('tic', x, .6)
d = .62; t = T(d); y = sum(np.sign(np.sin(2 * np.pi * f * t)) * a for f, a in ((196, .6), (277.2, .5), (98, .5))); x = V(.9); suma(x, banda(y, 90, 2600) * ent(t, .006) * sal(t, d, .09), 0, .8); suma(x, golpe(55, 170, 32, 11, .4), 0, 1.3); g('rojo', eco(x, .3, .2), .8)
d = 2.6; t = T(d); tr = np.sin(2 * np.pi * 27 * t); f = 2780 * (1 + .012 * tr) * (1 + .05 * (1 - np.exp(-t * 20))); y = (barre(f) + .55 * barre(f * 1.17) + .22 * barre(2 * f)) * (.62 + .38 * np.sign(tr) * np.abs(tr) ** .5); g('silbato', (y + .35 * banda(ruido(d), 2000, 9000)) * ent(t, .02) * sal(t, d, .05), .6)
PA = np.pi / 11; x = V(3.4)   # el guardia anda: un paso cada 0,2856 s
for i in range(11):
    a = .02 + PA * i; suma(x, metal(.07, [980 + 240 * (i % 2), 2100 + 300 * (i % 2)], [55, 70], [1, .4]), a, .8); suma(x, golpe(120, 90, 45, 30, .12), a, .7); d = .09; q = T(d); suma(x, barre(1500 + 700 * (i % 2) + 500 * np.sin(np.pi * q / d)) * np.sin(np.pi * q / d), a + .12, .13)
    for j in range(6): suma(x, ras(.006, 2500, 12000, 300), a + PA * j / 6, .28)
g('cuerda', x, .6)

# ——— papeles que no bastan y la placa que sí
d = .16; t = T(d); x = V(.3); suma(x, banda(ruido(d), 1400, 9000) * np.sin(np.pi * t / d) ** .8, 0, .7); suma(x, barre(500 + 1300 * t / d) * np.sin(np.pi * t / d), 0, .35); suma(x, ras(.03, 1500, 12000, 90), .13, .8); g('carta', x, .55)
x = V(.6); suma(x, golpe(82, 170, 42, 17, .3), 0, 1.3); suma(x, ras(.06, 300, 5000, 65), 0, .9)
for a in (.0, .13): d = .1; t = T(d); suma(x, banda(np.sign(np.sin(2 * np.pi * (175 - 40 * (a > 0)) * t)), 100, 2300) * ent(t, .005) * sal(t, d, .02), a, .55)
g('no', x, .75)
d = .55; t = T(d); u = t / d; x = V(.75); suma(x, (barre(210 + 330 * np.sin(np.pi * np.minimum(1, u * .8))) * .5 + .5 * banda(ruido(d), 200, 1500)) * np.sin(np.pi * np.minimum(1, u + .1)) ** .7, 0, .6); d = .2; t = T(d); suma(x, (barre(2300 - 500 * t / d + 60 * np.sin(2 * np.pi * 70 * t)) + .5 * banda(ruido(d), 1800, 6000)) * np.sin(np.pi * t / d) ** .6, .34, .45); g('llega', x, .55)
x = V(2.0); d = 1.7; t = T(d)
for f, a in ((523.3, 1), (659.3, .8), (784, .8), (1046.5, .5)): suma(x, voz(f * (1 + .006 * np.sin(2 * np.pi * 5.4 * t)), A_, d, .1, .9) * np.minimum(1, t / .12) * np.exp(-t * 1.3) * sal(t, d, .4), 0, .22 * a)
for i, n in enumerate([0, 4, 7, 12, 16, 19, 24, 28]): f = 1046.5 * 2 ** (n / 12); suma(x, metal(.7, [f, f * 2.01, f * 3.02], [6, 9, 14], [1, .4, .2]) * ent(T(.7), .002), .035 * i, .3)
suma(x, metal(1.1, [6200, 7400, 8900], [4, 5, 7], [.3, .25, .2]), .02, .3); g('brillo', eco(x, .4, .22), .7)
x = V(.6)
for i in range(9): suma(x, metal(.04, [700 + 90 * i, 1500 + 160 * i], [80, 100], [1, .5]), .034 * i, .6)
suma(x, golpe(130, 140, 40, 22, .2), .32, .9); suma(x, metal(.2, [620, 1180], [22, 30], [.6, .4]), .32, .5); g('barrera', x, .5)
x = V(1.3); d = .18; t = T(d); suma(x, banda(ruido(d), 500, 5000) * (t / d) ** 1.5, 0, .5); suma(x, chapa(1.05, [318, 512, 777, 1190, 1760, 2520, 3490]), .15, .8); suma(x, golpe(70, 160, 34, 14, .3), .15, .9); suma(x, ras(.05, 1200, 12000, 70), .15, .7); g('chapa', eco(x, .3, .2), .75)

# ——— debajo de la tabla
d = .3; t = T(d); x = V(.5); suma(x, banda(ruido(d), 250, 3800) * np.sin(np.pi * t / d) ** 1.2, 0, .8); suma(x, barre(260 + 700 * np.sin(np.pi * t / d)) * np.sin(np.pi * t / d), 0, .3); suma(x, golpe(95, 120, 38, 20, .22), .24, .9); g('vuelta', x, .6)
d = .62; t = T(d); u = t / d; g('lupa', (barre(1500 - 900 * u ** .8 + 25 * np.sin(2 * np.pi * 7 * t)) + .2 * barre(3000 - 1800 * u ** .8)) * np.minimum(1, t / .04) * sal(t, d, .05), .4)
x = V(.62); t = T(.1); suma(x, barre(300 + 900 * (t / .1) ** 1.6) * np.sin(np.pi * t / .1) ** .5, 0, 1); d = .3; t = T(d); f0 = 640 * (1 + .3 * np.sin(np.pi * np.minimum(1, t / d * 1.1))); y = voz(f0, E_, d, .12, .8); z = voz(f0, I_, d, .12, .8); u = np.clip((t / d - .35) / .3, 0, 1); suma(x, (y * (1 - u) + z * u) * ent(t, .015) * sal(t, d, .08), .09, .85); g('ey', eco(x, .2, .15), .65)

# ——— Reyes, camello y cinta de medir
x = V(1.3)
for i, f in enumerate([784, 987.8, 1174.7]): a = .24 * i; t = T(.09); suma(x, barre(190 + 520 * (t / .09) ** 1.5) * np.sin(np.pi * t / .09) ** .6, a, .8); suma(x, metal(.8, [f, 2 * f, 2.99 * f, 4.2 * f], [6, 9, 14, 20], [1, .5, .3, .15]) * ent(T(.8), .002), a + .07, .55)
g('coronas', eco(x, .35, .2), .6)
d = .72; t = T(d); u = t / d; f0 = 118 * (1 + .35 * np.sin(np.pi * u) - .15 * u); y = voz(f0, M_, d, .2, .7, .3); z = voz(f0, A_, d, .25, .75, .35); m = np.clip((u - .22) / .2, 0, 1); x = V(1.7); suma(x, (y * (1 - m) + z * m) * (.7 + .3 * np.sin(2 * np.pi * 21 * t)) * ent(t, .05) * sal(t, d, .16), 0, .9)
for i in range(8): a = .42 + .1375 * i; suma(x, golpe(150 + 40 * (i % 2), 120, 50, 34, .1), a, .8); suma(x, ras(.02, 500, 3000, 120), a, .5)
g('camello', eco(x, .25, .14), .7)
d = DC; x = V(d + .5); n = int(26 + 20 * d)
for i in range(n): u = i / n; suma(x, metal(.03, [900 + 2300 * u, 2100 + 3000 * u], [110, 140], [1, .5]), d * (1 - (1 - u) ** 1.25), .5)
t = T(d); suma(x, barre(300 + 1100 * (t / d) ** 1.3) * ent(t, .04) * sal(t, d, .02), 0, .16); suma(x, metal(.4, [1318.5, 2637, 3951], [9, 13, 18], [1, .5, .3]), d, .8); suma(x, golpe(120, 150, 42, 24, .2), d, .8); g('cinta', x, .55)
x = V(.85); d = .34; t = T(d); suma(x, barre(1250 - 850 * (t / d) ** .8) * np.sin(np.pi * np.minimum(1, t / d + .08)) ** .6, 0, .5); t = T(.09); suma(x, barre(170 + 380 * np.exp(-t * 60)) * np.exp(-t * 30), .4, 1); suma(x, ras(.05, 300, 2500, 70), .4, .6); g('bigote', x, .55)

# ——— despedida y punto limpio
def violin(notas, d, vib=.013):
    t = T(d); f = np.zeros_like(t); 
    for a, n in notas: f = np.where(t >= a, n, f)
    k = np.exp(-np.arange(int(.05 * SR)) / (.012 * SR)); k /= k.sum(); f = np.convolve(np.concatenate([np.full(len(k), f[0]), f]), k)[len(k):len(k) + len(t)]; f = f * (1 + vib * np.minimum(1, t / .2) * np.sin(2 * np.pi * 6.1 * t)); y = np.zeros_like(t); ph = 2 * np.pi * np.cumsum(f) / SR
    for h in range(1, 16): y += np.sin(ph * h + h) / h ** 1.05 * (1.5 if h in (3, 4, 5) else 1)
    return (y + .12 * banda(ruido(d), 2500, 8000)) * ent(t, .06) * sal(t, d, .25)
x = V(2.3); suma(x, violin([(0, 880), (.42, 830.6), (.8, 698.5), (1.15, 659.3)], 2.1), 0, .5); suma(x, violin([(0, 587.3), (.8, 440), (1.15, 415.3)], 2.1, .01), 0, .3); g('violin', eco(x, .5, .25), .5)
x = V(.95); suma(x, golpe(85, 160, 36, 13, .4), 0, 1.4); suma(x, ras(.08, 250, 4200, 50), 0, 1); suma(x, metal(.35, [410, 690, 1130], [16, 22, 30], [.6, .4, .3]), 0, .5); suma(x, golpe(120, 90, 40, 26, .16), .13, .5); suma(x, ras(.04, 400, 4000, 80), .13, .4); g('tapa', eco(x, .2, .15), .8)
x = V(DT + .1); p = 0.; i = 0
while p < DT - .05:
    suma(x, golpe(95 + 25 * (i % 2), 90, 40, 28, .14), p, .9); suma(x, chapa(.16, [[430, 890, 1510, 2650], [520, 1040, 1820, 3150]][i % 2]) * np.exp(-T(.16) * 14), p + .01, .5); [suma(x, metal(.05, [rng.uniform(1800, 4200), rng.uniform(4200, 7500)], [60, 80], [1, .5]), p + rng.uniform(.02, .085), .35) for _ in range(3)]; p += .0924; i += 1
g('traqueteo', x, .6)
x = V(1.25)
for k in range(2):
    for j in range(9): suma(x, metal(.5, [2217, 2349, 4650, 6900], [7, 8, 14, 22], [1, .7, .35, .2]) * ent(T(.5), .001), .4 * k + .03 * j, .3)
g('ring', eco(x, .25, .15), .55)
x = V(.6)
for a, v in ((0, 1), (.12, .5), (.2, .28), (.25, .15)): suma(x, metal(.2, [1240, 2070, 3480, 5100], [20, 26, 34, 46], [1, .7, .4, .2]), a, v); suma(x, golpe(210, 160, 50, 40, .08), a, .5 * v)
g('lata', x, .5)

# ——— baile a 132 pulsos por minuto, frenazo del disco, el imán que baja y ¡clonc!
B = 60 / 132; d = DD; x = V(d + .3); nb = int(d / B) + 1
bajo = [110, 110, 220, 110, 130.8, 130.8, 146.8, 164.8]
for i in range(nb):
    a = B * i; suma(x, golpe(50, 170, 34, 13, .3), a, 1.5); suma(x, ras(.05, 6000, 15000, 70), a + B / 2, .5); suma(x, ras(.025, 7000, 15000, 130), a + B / 4, .22); suma(x, ras(.025, 7000, 15000, 130), a + 3 * B / 4, .22)
    if i % 2: [suma(x, ras(.09, 900, 6500, 38), a + .008 * j, .5) for j in range(3)]
    for j in range(2): f = bajo[(2 * i + j) % 8]; q = T(B / 2 * .9); y = sum(np.sin(2 * np.pi * f * h * q) / h ** .9 * np.exp(-q * 3 * h) for h in range(1, 9)); suma(x, y * ent(q, .004) * sal(q, B / 2 * .9, .02), a + j * B / 2, .42)
    q = T(.13); ac = [440, 554.4, 659.3, 880] if (i // 2) % 2 == 0 else [392, 493.9, 587.3, 784]; y = sum(np.sin(2 * np.pi * f * h * q) / h ** 1.2 for f in ac for h in range(1, 6)); suma(x, y * ent(q, .003) * np.exp(-q * 17), a + B / 2, .16); suma(x, y * ent(q, .003) * np.exp(-q * 22), a + 3 * B / 4, .1)
g('disco', x[:int(d * SR)] * sal(T(d), d, .01), .75)
d = .3; t = T(d); u = t / d; f = 900 * (1 + 1.1 * np.sin(2 * np.pi * 1.6 * u)) * np.exp(-1.1 * u) + 120; g('rasca', (barre(f) * .5 + .9 * banda(ruido(d), 500, 5200) * (.4 + .6 * np.abs(np.sin(2 * np.pi * 1.6 * u)))) * ent(t, .004) * sal(t, d, .05), .7)
d = .62; t = T(d); u = t / d; y = sum(np.sin(2 * np.pi * np.cumsum((150 - 50 * u) * h) / SR + h) / h ** .8 for h in range(1, 14)); g('baja', (banda(y, 60, 1900) * .6 + .5 * barre(1400 - 1000 * u ** .7)) * u ** 1.1 * sal(t, d, .02), .6)
x = V(.6); suma(x, golpe(75, 220, 40, 13, .4), 0, 1.4); suma(x, chapa(.55, [390, 640, 985, 1530, 2290, 3300]), .002, .8); suma(x, ras(.05, 1500, 12000, 70), 0, .9); suma(x, zumbido(.58) * np.minimum(1, T(.58) / .1), 0, .28); g('clonc', x, .85)
print(hechos)
