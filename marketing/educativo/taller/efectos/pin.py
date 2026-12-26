# Efectos propios (sintetizados) del Reel del pincel → cache-voz/sfx-pin-*.wav
src = open('/tmp/claude-0/s/026694574786/scratchpad/gas/sfx.py', encoding='utf-8').read().split('# ——— el grito de la verde')[0].replace('sfx-gas-', 'sfx-pin-').replace('default_rng(73)', 'default_rng(1931)')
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
def tin(f=3100, d=.16): t = T(d); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 26) + .6 * np.sin(2 * np.pi * 1.47 * f * t) * np.exp(-t * 34) + .35 * np.sin(2 * np.pi * 2.1 * f * t) * np.exp(-t * 50)) * ent(t, .001)
def piano(f, d=1.8, v=1.0):   # cuerda golpeada, con fieltro: armónicos que se apagan antes cuanto más altos
    t = T(d); r = np.zeros(len(t))
    for k in range(1, 8): r += np.sin(2 * np.pi * f * k * np.sqrt(1 + .0004 * k * k) * t + .3 * k) * np.exp(-t * (1.5 + .9 * k)) * (.9 ** k) / k ** 1.25
    return v * (r + .05 * np.concatenate([ras(.03, 300, 1800, 120), np.zeros(max(0, len(t) - len(ras(.03, 300, 1800, 120))))])[:len(t)]) * ent(t, .006) * sal(t, d, .3)
def trazo(d, lo=900, hi=5200): t = T(d); return banda(ruido(d), lo, hi) * np.sin(np.pi * t / d) ** .6 * (.6 + .4 * np.sin(2 * np.pi * 31 * t))
def gota(f=900, d=.12): t = T(d); return barre(f * 2 ** (1.1 * t / d)) * np.exp(-t * 26) * ent(t, .002)
# el disparo de una cámara: dos clics secos y el flash que carga
def foto(k): x = V(.3); suma(x, mas(ras(.012, 1800, 9000, 260), .5 * golpe(240 + 30 * k, 90, 70, 60, .06)), 0, .8); suma(x, ras(.014, 1400, 7000, 240), .055, .6); return x
for k in range(2): g(f'foto{k}', foto(k), .4)
# cae la gota
x = V(.3); suma(x, gota(760, .1), 0, .8); suma(x, gota(1180, .08), .07, .4); g('plic', x, .5)
# el sello, de goma, apagado · se resquebraja · y revienta en monedas (corto, que la voz viene detrás)
x = V(.5); suma(x, golpe(74, 120, 40, 18, .3), 0, 1.2); suma(x, ras(.05, 200, 1600, 70), 0, .6); g('sello', x, .7)
x = V(.45)
for i in range(9): suma(x, ras(.012, 1500, 8000, 260), .36 * (i / 9) ** .8 + .02 * rng.random(), .25 + .06 * i)
g('grieta', x, .4)
x = V(.9); suma(x, golpe(52, 210, 38, 12, .4), 0, 1.3); suma(x, ras(.09, 500, 8000, 42), 0, .9)
for i in range(16): a = .015 + .5 * rng.random() ** 1.5; suma(x, tin(2300 + 1900 * rng.random(), .12), a, .5 * np.exp(-a * 6.5))
g('rompe', x, .85)
# el gato: pasitos de almohadilla · y un ronroneo muy digno
x = V(1.3)
for i in range(9): suma(x, ding(880 * 2 ** ((0, 3, 0, 5, 0, 3, 7, 5, 0)[i] / 12), .09, 40), .14 * i, .5)
g('gato', x, .35)
d = .34; t = T(d); u = t / d; x = V(.4); f = 430 * 2 ** (.55 * np.sin(np.pi * u ** .8)); suma(x, (barre(f) + .5 * barre(2 * f) + .25 * barre(3 * f)) * (.62 + .38 * np.sin(2 * np.pi * 27 * t)) * np.sin(np.pi * u) ** .7, 0, .5); g('prr', x, .4)
# la campana de la ermita, lejos · yeso que se desmorona
x = V(1.9)
for m, c, a in ((1, 2.4, 1), (2, 3.4, .6), (2.4, 4.2, .5), (3, 5.5, .34), (4.5, 8, .2)): t = T(1.8); suma(x, np.sin(2 * np.pi * 392 * m * t + m) * np.exp(-t * c) * ent(t, .003) * sal(t, 1.8, .3), 0, .4 * a)
g('campana', eco(x, .4, .22), .5)
x = V(1.2)
for i in range(30): suma(x, ras(.014, 1800, 8000, 240), 1.1 * rng.random(), .12 + .2 * rng.random())
g('yeso', x, .3)
# una pincelada · plas, plas, plas: tres plastones, cada uno más alto
x = V(.3); suma(x, trazo(.2), 0, .6); g('brocha', x, .4)
for k, f in enumerate((180, 226, 285)):
    x = V(.5); suma(x, ras(.045, 300, 3600, 62), 0, 1.0); suma(x, golpe(f, 150, 46, 26, .2), 0, .9); d = .12; t = T(d); suma(x, barre(f * 2.4 * 2 ** (1.2 * t / d)) * np.exp(-t * 22), .02, .5)
    for i in range(4): suma(x, gota(700 + 500 * rng.random(), .07), .07 + .2 * rng.random(), .22)
    g(f'plas{k}', x, .65)
# medio planeta: jajajá de muñequito, muy bajo, cada vez más gente
x = V(1.35)
for v in range(9):
    f0 = 250 * 2 ** (rng.random() * 1.3); a = .04 + .1 * v
    for i in range(5):
        d = .085; t = T(d); suma(x, (barre(f0 * 2 ** (-.35 * t / d - .04 * i)) + .4 * barre(2 * f0 * 2 ** (-.35 * t / d - .04 * i))) * np.sin(np.pi * t / d), a + .12 * i, .16)
g('risas', banda(x, 200, 3800), .35)
# de cabeza al vaso
x = V(.7); suma(x, golpe(150, 190, 34, 20, .22), 0, .9); suma(x, banda(ruido(.3), 700, 6500) * np.exp(-T(.3) * 13) * ent(T(.3), .01), .015, .8)
for i in range(7): suma(x, gota(480 + 620 * rng.random(), .08), .08 + .34 * rng.random(), .3)
g('zambulle', x, .7)
# el autobús, frenando · la caja de la taquilla
x = V(.8); d = .55; t = T(d); suma(x, banda(ruido(d), 90, 420) * (.7 + .3 * np.sin(2 * np.pi * 21 * t)) * np.sin(np.pi * t / d) ** .6, 0, .8); suma(x, banda(ruido(.22), 2200, 8000) * np.sin(np.pi * T(.22) / .22), .5, .3); g('bus', x, .4)
x = V(1.0); suma(x, mas(ras(.02, 900, 7000, 160), .6 * golpe(190, 90, 50, 34, .12)), 0, .8); suma(x, metal(.8, [2093, 3136, 4186], [5.5, 8, 12], [1, .7, .4]), .05, .6); suma(x, metal(.6, [2637, 3951], [7, 11], [1, .5]), .11, .4); g('caja', x, .65)
# las entradas, a borbotones
x = V(.7); d = .5; t = T(d); suma(x, banda(ruido(d), 1200, 8500) * (.3 + .7 * np.abs(np.sin(2 * np.pi * 17 * t))) * ent(t, .012) * np.exp(-t * 5), 0, .9); suma(x, golpe(230, 150, 40, 26, .14), 0, .5); g('entradas', x, .55)
# cálido: un golpe de fieltro con dos notas · la manta · la sopa · la lamparita · las cinco ventanas
x = V(.9); suma(x, golpe(82, 90, 34, 15, .34), 0, 1.0); [suma(x, piano(f, .8, .5), .004, .5) for f in (261.6, 392)]; g('calido', x, .7)
x = V(.5); suma(x, banda(ruido(.34), 220, 2600) * np.sin(np.pi * T(.34) / .34) ** .8, 0, .7); suma(x, golpe(120, 60, 40, 28, .16), .24, .5); g('manta', x, .4)
x = V(.5); suma(x, metal(.4, [1480, 2380, 3620], [13, 19, 28], [1, .6, .3]), 0, .6); suma(x, gota(620, .09), .05, .4); g('sopa', x, .4)
x = V(.5); suma(x, ras(.01, 1600, 7000, 280), 0, .8); suma(x, ding(1046.5, .4, 9), .03, .35); g('luz', x, .4)
for k, f in enumerate((523.3, 659.3, 784, 987.8, 1174.7)): x = V(.9); suma(x, ding(f, .8, 6), 0, .6); suma(x, piano(f / 2, .8, .4), 0, .4); g(f'v{k}', x, .45)
# la tarta: el cuchillo · dos palmaditas en su parte
x = V(.4); suma(x, trazo(.14, 1500, 7500), 0, .6); suma(x, golpe(190, 90, 50, 30, .14), .12, .8); g('corta', x, .4)
x = V(.5); [suma(x, mas(ras(.02, 300, 2600, 140), golpe(150, 60, 60, 40, .1)), a, .8) for a in (0, .24)]; g('palmitas', x, .35)
# pinta la estrella · se despega de la pared · la palma en el ladrillo
x = V(.8)
for i in range(4): suma(x, trazo(.15, 800 + 150 * i, 5000), .15 * i, .5); suma(x, ding(659.3 * 2 ** ((0, 4, 7, 12)[i] / 12), .2, 14), .15 * i, .3)
g('pinta', x, .4)
x = V(.9); suma(x, gota(330, .1), 0, 1.0); suma(x, ras(.03, 700, 6000, 110), 0, .6); suma(x, golpe(120, 150, 44, 20, .2), 0, .7)
for i, f in enumerate((1046.5, 1318.5, 1568, 2093)): suma(x, ding(f, .5, 9), .03 + .045 * i, .35)
g('despega', x, .65)
x = V(.5); suma(x, ras(.035, 250, 3800, 90), 0, 1.0); suma(x, golpe(96, 130, 46, 20, .22), 0, 1.0); g('palma', x, .7)
# el trozo que cruza la mesa · una mano sobre otra
x = V(1.1); d = 1.0; t = T(d); suma(x, banda(ruido(d), 260, 2100) * np.sin(np.pi * t / d) ** .8, 0, .6); g('desliza', x, .35)
x = V(1.4); [suma(x, piano(f, 1.3, .6), a, .5) for f, a in ((329.6, 0), (392, .09))]; g('caricia', x, .4)
# la ventana: cuatro notas de piano, muy despacio · y el final, que se queda abierto
x = V(3.6)
for f, a, v in ((130.8, 0, .7), (196, .02, .45), (329.6, .04, .7), (392, .3, .6), (523.3, .56, .75), (493.9, 1.7, .3), (440, 2.25, .28)): suma(x, piano(f, 2.4 if a < 1 else 1.3, v), a, .5)
g('piano0', eco(x, .5, .22), .6)
x = V(2.4)
for f, a, v in ((174.6, 0, .6), (261.6, .02, .45), (440, .05, .6), (523.3, .28, .55), (659.3, .54, .5)): suma(x, piano(f, 1.8, v), a, .5)
g('piano1', eco(x, .5, .22), .6)
# toc, toc en el cristal, y el cartel · se pone contento · cuatro uñas · y a presumir
x = V(.4); [suma(x, mas(ding(1480, .1, 38), .5 * ras(.008, 1500, 6000, 300)), a, .7) for a in (0, .12)]; g('toc', x, .4)
x = V(.6)
for i, f in enumerate((587.3, 740, 880, 1174.7)): d = .1; t = T(d); suma(x, barre(f * 2 ** (.12 * np.sin(np.pi * t / d))) * np.sin(np.pi * t / d) ** .7, .085 * i, .5)
g('contento', x, .45)
for k, f in enumerate((783.99, 987.77, 1174.66, 1567.98)): x = V(.6); suma(x, trazo(.09, 1200, 6500), 0, .3); suma(x, ding(f, .5, 9), .03, .7); g(f'una{k}', x, .5)
x = V(.9); [suma(x, ding(f, .5, 9), .05 * i, .3) for i, f in enumerate((1568, 1975.5, 2349.3, 3136))]; g('presume', x, .4)
# la lavadora: agua a borbotones, tambor que cojea · el destornillador
x = V(4.4); d = 4.3; t = T(d); suma(x, banda(ruido(d), 260, 2300) * (.55 + .45 * np.sin(2 * np.pi * 3.1 * t) ** 2) * ent(t, .15) * sal(t, d, .3), 0, .5)
for i in range(34): suma(x, gota(300 + 520 * rng.random(), .09), 4.1 * rng.random(), .3)
for i in range(13): suma(x, golpe(88, 50, 40, 26, .16), .32 * i, .5)
g('agua', x, .4)
x = V(.5); d = .16; t = T(d); suma(x, barre(500 * 2 ** (1.0 * t / d)) * np.sin(np.pi * t / d) ** .8, 0, .4); suma(x, metal(.3, [2890, 4480], [14, 22], [1, .6]), .1, .5); g('destor', x, .4)
# no puede evitarlo: sale del agua · y ¡fogonazo!
x = V(.7); d = .24; t = T(d); suma(x, barre(230 * 2 ** (1.5 * t / d)) * np.sin(np.pi * t / d) ** .7, 0, .7); suma(x, banda(ruido(.25), 700, 6000) * np.exp(-T(.25) * 13), .02, .5)
for i in range(4): suma(x, gota(600 + 500 * rng.random(), .08), .1 + .24 * rng.random(), .3)
g('sale', x, .5)
x = V(1.2); suma(x, mas(ras(.014, 1500, 9000, 220), .7 * golpe(120, 180, 50, 24, .2)), 0, 1.0); suma(x, ras(.016, 1400, 7000, 230), .06, .7); d = 1.0; t = T(d); suma(x, barre(5200 * 2 ** (.5 * t / d)) * np.exp(-t * 4.5) * ent(t, .02), .05, .06); suma(x, banda(ruido(.5), 2500, 11000) * np.exp(-T(.5) * 9), 0, .35); g('flash', x, .7)
