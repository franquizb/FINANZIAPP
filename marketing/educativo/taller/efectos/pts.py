# Efectos propios (sintetizados) del Reel de las pesetas → cache-voz/sfx-pts-*.wav
src = open('/tmp/claude-0/s/026694574786/scratchpad/gas/sfx.py', encoding='utf-8').read().split('# ——— el grito de la verde')[0].replace('sfx-gas-', 'sfx-pts-').replace('default_rng(73)', 'default_rng(616)')
exec(src)
ent = lambda t, a=.004: np.minimum(1, t / a)
sal = lambda t, d, b=.03: np.minimum(1, np.maximum(0, d - t) / b)
def golpe(f=58, sube=150, cae=30, largo=11, d=.4): t = T(d); return barre(f + sube * np.exp(-t * cae)) * np.exp(-t * largo)
def ras(d, lo, hi, cae): return banda(ruido(d), lo, hi) * np.exp(-T(d) * cae)
def mas(*xs):
    r = np.zeros(max(len(x) for x in xs))
    for x in xs: r[:len(x)] += x
    return r
def ding(f, d=1.0, c=4.5): t = T(d); return (np.sin(2 * np.pi * f * t) * np.exp(-t * c) + .4 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t * c * 2.4) + .2 * np.sin(2 * np.pi * 5.4 * f * t) * np.exp(-t * c * 5)) * ent(t, .0015) * sal(t, d, .05)
# el cajero: dos pitidos amables · los billetes al rozarse
x = V(.4)
for a, f in ((0, 880), (.13, 1174.7)): t = T(.1); suma(x, np.sin(2 * np.pi * f * t) * np.minimum(1, t / .006) * sal(t, .1, .03), a, .8)
g('pitidos', x, .35)
x = V(.5)
for i in range(9): suma(x, ras(.05, 1800, 8500, 60) * (.5 + .5 * rng.random()), .03 * i + .01 * rng.random(), .6)
g('billetes', x, .4)
# ¡PLOF!: un tomo enorme de canto, con su polvareda
x = V(1.1); suma(x, golpe(44, 210, 32, 8.5, .6), 0, 1.35); suma(x, ras(.1, 250, 4200, 34), 0, .9); suma(x, golpe(150, 60, 40, 20, .25), .012, .45); suma(x, banda(ruido(.9), 900, 5200) * np.exp(-T(.9) * 5) * ent(T(.9), .05), .05, .22); g('plof', x, .9)
# la puerta-tapa: bisagra y campanilla de tienda
x = V(.9); d = .3; t = T(d); u = t / d; suma(x, banda(np.sign(np.sin(2 * np.pi * np.cumsum(260 + 240 * u + 60 * np.sin(2 * np.pi * 17 * t)) / SR)), 400, 3200) * np.sin(np.pi * u) ** .8, 0, .22)
for a, f in ((.12, 2093), (.2, 2637), (.31, 2093)): suma(x, ding(f, .5, 9), a, .45)
g('puerta', x, .5)
# bastonazo
x = V(.3); suma(x, ras(.02, 700, 6000, 150), 0, .8); suma(x, metal(.12, [620, 1180, 1930], [34, 48, 70], [1, .6, .4]), 0, .7); suma(x, golpe(190, 120, 50, 30, .14), 0, .6); g('baston', x, .6)
# la caja de los sellos: tapa y muelle
x = V(.6); suma(x, mas(ras(.03, 600, 4800, 100), .7 * metal(.1, [520, 990, 1710], [40, 54, 80], [1, .6, .4])), 0, .9); d = .42; t = T(d); suma(x, barre(240 + 110 * np.sin(2 * np.pi * 10 * t) * np.exp(-t * 5) + 120 * t / d) * np.exp(-t * 7), .04, .5); g('cajita', x, .5)
# dos años que pasan: reloj que se acelera, y hojas
d = 1.95; x = V(d); a = 0; i = 0
while a < d - .08: suma(x, mas(ras(.012, 1500, 6500, 260), .6 * metal(.03, [1500 if i % 2 else 1180, 2900], [110, 160], [1, .5])), a, .75); a += max(.055, .2 - .09 * a); i += 1
suma(x, banda(ruido(d), 500, 2600) * (.5 + .5 * np.sin(2 * np.pi * 1.1 * T(d))) * sal(T(d), d, .2) * ent(T(d), .1), 0, .1); g('tiempo', x, .4)
x = V(.26); suma(x, mas(ras(.02, 900, 6500, 150), .8 * metal(.09, [980, 1720], [50, 80], [1, .5])), 0, 1); suma(x, ras(.02, 900, 6000, 160), .1, .5); g('placa', x, .45)
# se sacude el polvo, y un «tachín» discreto
x = V(.8)
for k in range(5): suma(x, ras(.06, 700, 5200, 46), .05 * k, .7 - .1 * k)
for a, f in ((.12, 1046.5), (.2, 1318.5), (.28, 1568)): suma(x, ding(f, .5, 8), a, .4)
g('sacude', x, .5)
# la copa: cae de pie y resuena · la mandan a paseo
x = V(1.1); suma(x, metal(.9, [523, 1046, 1571, 2349, 3140], [3.5, 5, 7, 10, 13], [1, .7, .5, .35, .2]), 0, .9); suma(x, golpe(120, 150, 40, 20, .25), 0, .6); suma(x, metal(.5, [523, 1046, 1571], [8, 11, 14], [1, .6, .4]), .17, .35); g('copa', x, .55)
d = .5; t = T(d); u = t / d; x = V(.8); suma(x, barre(520 * 2 ** (1.3 * u) * (1 + .05 * np.sin(2 * np.pi * 14 * t))) * np.sin(np.pi * u) ** .6, 0, .4); suma(x, banda(ruido(d), 700, 5200) * np.sin(np.pi * u), 0, .5); suma(x, metal(.3, [740, 1480, 2200], [9, 12, 16], [1, .6, .4]), .48, .25); g('apaseo', x, .5)
# el tablero se abre · cuatro saltos de ficha, cada vez más arriba
x = V(.5); suma(x, banda(ruido(.26), 500, 4200) * np.sin(np.pi * T(.26) / .26), 0, .6); suma(x, golpe(150, 130, 44, 22, .22), .26, 1); suma(x, metal(.1, [480, 920, 1500], [40, 54, 80], [1, .6, .4]), .26, .5); g('tablero', x, .6)
for i, f in enumerate((523.3, 659.3, 784, 1046.5)): x = V(.55); d = .2; t = T(d); suma(x, barre(f * .5 * 2 ** (1.0 * t / d)) * np.sin(np.pi * t / d) ** .8, 0, .28); suma(x, mas(golpe(210, 130, 52, 30, .14), .5 * metal(.08, [900, 1700], [50, 80], [1, .5])), .24, .7); suma(x, ding(f, .32, 10), .245, .55); g(f'salto{i}', x, .5)
x = V(1.1)
for a, f in ((0, 784), (.09, 1046.5), (.18, 1318.5), (.27, 1568)): suma(x, ding(f, .8, 5), a, .5); suma(x, np.sign(np.sin(2 * np.pi * f / 2 * T(.14))) * np.sin(np.pi * T(.14) / .14) ** .5 * .12, a, 1)
g('parati', x, .5)
# carrera de zapatos y derrape de suela
x = V(.75)
for i in range(4): suma(x, mas(golpe(150, 90, 50, 30, .12), .7 * ras(.03, 900, 5200, 110)), .02 + .135 * i, .7 + .1 * i)
d = .26; t = T(d); suma(x, banda(np.sin(2 * np.pi * np.cumsum(1500 - 900 * t / d + 160 * np.sin(2 * np.pi * 31 * t)) / SR), 600, 4200) * np.sin(np.pi * t / d) ** .7, .46, .35); suma(x, banda(ruido(d), 900, 5000) * np.sin(np.pi * t / d), .46, .35); g('carrera', x, .55)
# el del mostrador sella sin mirar
x = V(.24); suma(x, golpe(130, 130, 48, 26, .18), 0, 1); suma(x, ras(.03, 500, 4200, 100), 0, .6); g('tampon', x, .5)
# la pizarra que cae a plomo · la tiza, tres renglones · tres rayas
x = V(1.0); suma(x, golpe(62, 170, 36, 11, .45), 0, 1.15); suma(x, metal(.4, [310, 540, 880, 1370], [11, 15, 21, 30], [1, .8, .5, .3]), 0, .5); suma(x, ras(.08, 400, 5200, 42), 0, .7)
for a in (.13, .22, .29): suma(x, golpe(110, 60, 44, 26, .14), a, .35)
g('pizarra', x, .8)
def tiza(d, n):
    x = V(d + .05); t = 0
    for i in range(n): b = .02 + .6 * d / n * (.6 + .5 * rng.random()); suma(x, mas(banda(ruido(b), 2200, 8500) * np.sin(np.pi * T(b) / b) ** .5, .12 * np.sin(2 * np.pi * (2300 + 500 * rng.random()) * T(b)) * np.sin(np.pi * T(b) / b)), i * d / n, .5 + .4 * rng.random())
    return x
g('tiza0', tiza(.95, 13), .35); g('tiza1', tiza(.42, 7), .4); g('tiza2', tiza(.62, 9), .35)
x = V(.5)
for i in range(3): b = .12; suma(x, mas(banda(ruido(b), 1800, 8000) * np.sin(np.pi * T(b) / b) ** .6, .2 * np.sin(2 * np.pi * (1900 + 260 * i) * T(b)) * np.sin(np.pi * T(b) / b)), .155 * i, .9)
g('rayas', x, .4)
# el bolsillo: abre la boca, ¡ÑAM! y ¡puaj!
d = .24; t = T(d); u = t / d; g('boca', banda(np.sign(np.sin(2 * np.pi * np.cumsum(90 + 130 * u) / SR)), 90, 1500) * np.sin(np.pi * u) ** .6 * .5 + .3 * ras(d, 700, 4000, 12), .45)
x = V(.5); suma(x, golpe(92, 210, 44, 16, .3), 0, 1.1); suma(x, metal(.12, [1250, 2300, 3500], [46, 66, 90], [1, .7, .5]), 0, .6); suma(x, ras(.05, 700, 6500, 70), 0, .8)
for a in (.16, .27): suma(x, mas(golpe(130, 90, 50, 30, .12), .5 * ras(.03, 900, 5000, 120)), a, .4)
g('nam', x, .8)
d = .3; t = T(d); u = t / d; x = V(.7); suma(x, voz(210 * 2 ** (-.5 * u), A_, d, .3, .5, .2) * ent(t, .02) * sal(t, d, .06), 0, .35); suma(x, banda(ruido(d), 400, 3600) * np.sin(np.pi * u ** .6), 0, .7); suma(x, barre(300 * 2 ** (1.4 * u)) * np.sin(np.pi * u) ** .8, 0, .3)
for i in range(8): suma(x, ras(.05, 1800, 8000, 60), .22 + .05 * i, .2)
g('escupe', x, .6)
# portazo del libro (y su campanilla) · el cajero saca la lengua · de puntillas
x = V(.8); suma(x, golpe(70, 180, 40, 13, .4), 0, 1.1); suma(x, ras(.06, 300, 4200, 50), 0, .8); suma(x, ding(2093, .5, 9), .05, .3); suma(x, ding(2637, .45, 10), .13, .22); g('portazo', x, .7)
d = .42; t = T(d); u = t / d; x = V(.6); suma(x, banda(np.sign(np.sin(2 * np.pi * np.cumsum(76 + 30 * np.sin(2 * np.pi * 3 * t)) / SR)) * (1 + .5 * np.sin(2 * np.pi * 27 * t)), 120, 2200) * np.sin(np.pi * u) ** .5, 0, .45); suma(x, banda(ruido(d), 1500, 7000) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 26 * t))) * np.sin(np.pi * u) ** .5, 0, .35); suma(x, ding(1174.7, .16, 16), .4, .3); g('lengua', x, .5)
x = V(.6)
for i in range(4): suma(x, ding(784 + 90 * i, .1, 40), .13 * i, .6)
g('puntillas', x, .3)
print(hechos)
