# Efectos propios (sintetizados) del Reel del timbre → cache-voz/sfx-tim-*.wav
src = open('/tmp/claude-0/s/026694574786/scratchpad/gas/sfx.py', encoding='utf-8').read().split('# ——— el grito de la verde')[0].replace('sfx-gas-', 'sfx-tim-').replace('default_rng(73)', 'default_rng(1042)')
exec(src)
ent = lambda t, a=.004: np.minimum(1, t / a)
sal = lambda t, d, b=.03: np.minimum(1, np.maximum(0, d - t) / b)
def golpe(f=58, sube=150, cae=30, largo=11, d=.4): t = T(d); return barre(f + sube * np.exp(-t * cae)) * np.exp(-t * largo)
def ras(d, lo, hi, cae): return banda(ruido(d), lo, hi) * np.exp(-T(d) * cae)
# campana de timbre de casa: barra afinada con martillito
def nota(f, d=1.3, c=4.2): t = T(d); return (np.sin(2 * np.pi * f * t) * np.exp(-t * c) + .42 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t * c * 2.4) + .2 * np.sin(2 * np.pi * 5.4 * f * t) * np.exp(-t * c * 5)) * ent(t, .0015) * sal(t, d, .05)
def dindon(f1, f2, paso=.2, c=4.2): x = V(1.6); suma(x, nota(f1, 1.3, c), 0, 1); suma(x, nota(f2, 1.35, c), paso, 1); suma(x, ras(.012, 2500, 11000, 300), 0, .25); suma(x, ras(.012, 2500, 11000, 300), paso, .2); return x
for i, (a, b) in enumerate([(880, 698.5), (987.8, 784), (1108.7, 880), (784, 622.3)]): g(f'din{i}', dindon(a, b), .6)
g('dindon', eco(dindon(830.6, 659.3, .22, 3.2), .35, .16), .7)
# la fiesta: timbres por todas partes, cláxones de tractor, campana de iglesia y gente
x = V(1.75); rs = np.random.default_rng(5)
suma(x, ras(.09, 700, 9000, 40), 0, .9)
for i in range(22): a = .03 + 1.35 * i / 22 + .03 * rs.random(); f = 660 * 2 ** (rs.integers(0, 9) / 12); suma(x, dindon(f, f * .794, .13 + .05 * rs.random(), 7)[:int(.7 * SR)], a, .16 + .1 * rs.random())
def claxon(f, d): t = T(d); y = sum(np.sign(np.sin(2 * np.pi * f * h * t)) / h for h in (1, 1.26)); return banda(y, 250, 3200) * ent(t, .012) * sal(t, d, .04)
for a, f, d in [(.12, 311, .2), (.36, 311, .34), (.62, 392, .2), (.86, 392, .36), (1.24, 330, .4)]: suma(x, claxon(f, d), a, .13)
for a in (.05, .62, 1.18): t = T(1.0); suma(x, sum(k * np.sin(2 * np.pi * f * t) * np.exp(-t * c) for f, c, k in [(392, 3, 1), (470, 3.6, .7), (784, 5, .6), (1177, 7, .3)]), a, .2)
for k in range(7): d = 1.5; t = T(d); f0 = (190 + 45 * k) * (1 + .16 * np.sin(np.pi * np.minimum(1, t / d))) * (1 + .012 * np.sin(2 * np.pi * (4 + .5 * k) * t)); suma(x, voz(f0, A_, d, .5, .8, .1) * np.minimum(1, t / .14) * sal(t, d, .35), .05 + .02 * k, .085)
g('fiesta', x * sal(T(1.75), 1.75, .3), .8)
# flecha que baja · bola de paja con viento
d = .3; t = T(d); u = t / d; x = V(.5); suma(x, barre(1500 - 1050 * u ** .8) * np.sin(np.pi * np.minimum(1, u * 1.05)) ** .5, 0, .55); suma(x, golpe(95, 170, 40, 16, .24), d - .02, 1); g('flecha', x, .6)
d = 1.1; t = T(d); x = banda(ruido(d), 300, 1500) * (.35 + .3 * np.sin(2 * np.pi * .9 * t + .3)) * np.sin(np.pi * t / d) ** .8
for i in range(26): suma(x, ras(.03, 1800, 9000, 110), d * i / 26 + .012 * rng.random(), .5 * (.4 + .6 * abs(np.sin(i * .62))))
g('paja', x, .5)
# saltitos de la señora · peine · «lista»: lápiz
x = V(.36); [suma(x, golpe(170, 90, 60, 36, .1) + .5 * ras(.02, 700, 5000, 140)[:0].sum() if False else golpe(170, 90, 60, 36, .1), a, 1) for a in (0, .17)]; [suma(x, ras(.02, 700, 5000, 150), a, .4) for a in (0, .17)]; g('salta', x, .5)
x = V(.5)
for j in range(2):
    for i in range(12): suma(x, ras(.008, 2600 + 160 * i, 9000, 380), .22 * j + .012 * i, .6)
g('peine', x, .45)
# desmayo de gusto: silbato que cae y chirrido de tornillo que se balancea
d = .5; t = T(d); u = t / d; x = V(1.1); suma(x, barre(1250 * 2 ** (-1.5 * u) * (1 + .02 * np.sin(2 * np.pi * 9 * t))) * ent(t, .02) * sal(t, d, .06), 0, .7)
for i, a in enumerate((.42, .62, .8)): dd = .15; t = T(dd); suma(x, barre(720 + 160 * np.sin(np.pi * t / dd) * (-1) ** i) * np.sin(np.pi * t / dd) ** 1.5, a, .3 * (1 - .28 * i))
g('desmayo', x, .6)
# timbrazo cansado (con la nariz roja): más seco y desafinado
x = V(.9); suma(x, nota(830.6, .7, 8), 0, 1); suma(x, nota(643, .7, 8), .15, 1); suma(x, ras(.03, 900, 5000, 80), 0, .3); g('cansado', x, .6)
# empujón entre dedos
x = V(.4); suma(x, ras(.1, 500, 6000, 32), 0, .7); suma(x, golpe(110, 170, 45, 18, .26), .05, 1); suma(x, metal(.2, [520, 910], [16, 22], [1, .5]), .06, .25); g('empuja', x, .7)
# cajón de cocina, suave
d = .74; t = T(d); u = t / d; x = V(1.0); suma(x, banda(ruido(d), 140, 1300) * (.7 + .3 * np.sin(2 * np.pi * 21 * t)) * np.sin(np.pi * u ** .8) ** .9, 0, .8); suma(x, golpe(105, 60, 30, 20, .22), d - .04, .55); suma(x, metal(.3, [1650, 2350], [14, 18], [1, .5]), d - .02, .05); g('cajon', x, .5)
# caja de música: tres notas que suben, espera, y un acorde que se apaga
def cajita(f, d=1.5): t = T(d); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 3.4) + .5 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 6) + .22 * np.sin(2 * np.pi * 4.1 * f * t) * np.exp(-t * 14)) * ent(t, .0012) * sal(t, d, .2)
x = V(1.95)
for a, f, v in [(0, 1046.5, .7), (.3, 1318.5, .75), (.6, 1568, .8), (.98, 1396.9, .75), (1.2, 1318.5, .7)]: suma(x, cajita(f, 1.2), a, v)
g('cajita', eco(x * sal(T(1.95), 1.95, .3), .3, .22), .5)
# lágrima
x = V(.7); d = .16; t = T(d); suma(x, barre(900 + 1300 * (t / d) ** 2) * np.exp(-t * 18) * ent(t, .002), 0, 1); suma(x, cajita(2093, .6), .02, .35); g('lagrima', eco(x, .3, .25), .5)
# la cifra que amanece: acorde muy suave que se va
x = V(1.0)
for f, v in [(523.3, .8), (659.3, .7), (784, .7), (1046.5, .5)]: t = T(1.0); suma(x, np.sin(2 * np.pi * f * t) * np.minimum(1, t / .16) * np.exp(-np.maximum(0, t - .16) * 5.2), 0, v)
g('amanece', x * sal(T(1.0), 1.0, .3), .45)
# pedorreta (saca la lengua)
d = .5; t = T(d); f = 82 + 18 * np.sin(2 * np.pi * 5 * t); pul = np.maximum(0, np.sin(2 * np.pi * np.cumsum(f) / SR)) ** 3; g('pedorreta', (banda(ruido(d), 300, 3600) * pul + .35 * barre(f * 2) * pul) * ent(t, .02) * sal(t, d, .08), .6)
# marca verde (tres notas) · casilla vacía
for i, f in enumerate((783.99, 987.77, 1174.7)): x = V(.4); suma(x, ras(.05, 1500, 7000, 60), 0, .4); suma(x, nota(f, .38, 10), .03, 1); g(f'marca{i}', x, .55)
x = V(.4); suma(x, nota(392, .2, 14), 0, .8); suma(x, nota(329.6, .28, 11), .12, .8); g('vacia', x, .45)
# el dedo que se acerca: trémolo que sube y se queda en el aire
d = 1.8; t = T(d); u = t / d; x = sum(np.sin(2 * np.pi * np.cumsum(f * 2 ** (.42 * u ** 1.4)) / SR + i) for i, f in enumerate((392, 494, 587))) * (.55 + .45 * np.sin(2 * np.pi * np.cumsum(9 + 6 * u) / SR)) * u ** 1.3 * sal(t, d, .03); g('acerca', banda(x, 200, 4000), .5)
print(hechos)
