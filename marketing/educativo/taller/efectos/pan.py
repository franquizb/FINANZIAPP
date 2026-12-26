# Efectos propios (sintetizados) del Reel del pan → cache-voz/sfx-pan-*.wav
src = open('/tmp/claude-0/s/026694574786/scratchpad/gas/sfx.py', encoding='utf-8').read().split('# ——— el grito de la verde')[0].replace('sfx-gas-', 'sfx-pan-').replace('default_rng(73)', 'default_rng(777)')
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
# mazo: ¡PUM!, y migas que caen
for k, f in enumerate((62, 54)):
    x = V(1.2); suma(x, golpe(f, 190, 36, 10.5, .5), 0, 1.25); suma(x, metal(.26, [400, 740, 1210, 1960], [22, 30, 42, 60], [1, .8, .5, .3]), 0, .7); suma(x, ras(.03, 600, 6500, 120), 0, .8); suma(x, banda(ruido(.7), 300, 2600) * np.exp(-T(.7) * 7) * ent(T(.7), .02), .03, .12)
    for i in range(14): suma(x, ras(.012, 2600, 9000, 260), .16 + .5 * rng.random(), .1 + .14 * rng.random())
    g(f'mazo{k}', x, .85)
# un pico que se cae a la madera
x = V(.4)
for a, v in ((0, 1), (.09, .55), (.15, .3), (.19, .18)): suma(x, mas(metal(.05, [1500, 2420, 3600], [80, 110, 150], [1, .6, .3]), .5 * ras(.008, 1500, 7000, 300)), a, v)
g('pico', x, .4)
# el grillo, con su violín: dos «cri-cri»
def cri(d=.17, f=4300): t = T(d); return np.sin(2 * np.pi * f * t + 1.6 * np.sin(2 * np.pi * 41 * t)) * (.5 + .5 * np.sin(2 * np.pi * 41 * t - 1.3)) ** 2 * ent(t, .012) * sal(t, d, .03)
x = V(.75)
for a in (0, .2, .5): suma(x, cri(.16 if a < .5 else .2), a, .8)
g('grillo', x, .4)
# sale de debajo del mantel · «¡hola!» sin palabras: dos notitas · aterriza en la mesa
x = V(.5); suma(x, banda(ruido(.22), 500, 5200) * np.sin(np.pi * T(.22) / .22) ** .7, 0, .5); d = .26; t = T(d); suma(x, barre(260 * 2 ** (1.3 * t / d)) * np.sin(np.pi * t / d) ** .8, .1, .4); g('mantel', x, .4)
x = V(.4); suma(x, mas(golpe(170, 120, 46, 24, .2), .6 * ras(.03, 600, 5000, 110)), 0, .9); suma(x, metal(.2, [2350, 3520], [24, 34], [1, .6]), .02, .2); g('mesa', x, .45)
# la cuenta se desenrolla: papel que corre, y un «tachín»
x = V(.6); d = .4; t = T(d); suma(x, banda(ruido(d), 1300, 8500) * (.4 + .6 * np.abs(np.sin(2 * np.pi * (14 + 22 * t / d) * t))) * ent(t, .02) * sal(t, d, .05), 0, .7); suma(x, ding(1568, .3, 11), .36, .2); g('desenrolla', x, .4)
# el tenedor: un clin, y aparta el dedo
x = V(.6); suma(x, metal(.5, [2630, 4110, 6020], [8, 12, 18], [1, .6, .35]), 0, .5); d = .12; t = T(d); suma(x, barre(520 * 2 ** (-.8 * t / d)) * np.sin(np.pi * t / d) ** .7, .05, .5); g('clin', x, .45)
# ni, ni, ni: tres golpes que suben
for k, f in enumerate((220, 277.2, 349.2)): x = V(.6); suma(x, golpe(58 + 6 * k, 190, 38, 13, .34), 0, 1.0); suma(x, ras(.03, 700, 6000, 110), 0, .6); suma(x, np.sign(np.sin(2 * np.pi * f * T(.18))) * np.exp(-T(.18) * 13), 0, .16); g(f'ni{k}', x, .75)
# la carta se abre · chocan los cinco
x = V(.4); suma(x, banda(ruido(.16), 500, 4600) * np.sin(np.pi * T(.16) / .16), 0, .5); suma(x, mas(ras(.03, 500, 4200, 100), .7 * golpe(150, 90, 48, 28, .14)), .15, .9); g('carta', x, .4)
x = V(.35); suma(x, ras(.04, 700, 7500, 90), 0, 1); suma(x, golpe(210, 160, 60, 32, .12), 0, .5); g('cinco', x, .4)
# cubiertos que se posan muy despacio
x = V(.7)
for a, f in ((0, 2350), (.34, 2790)): suma(x, metal(.3, [f, f * 1.52, f * 2.3], [16, 22, 34], [1, .5, .3]), a, .4)
g('posa', x, .3)
# la toga: tela al viento · y ¡CHAN!, bajo y cuerda, para el giro
x = V(1.3); d = 1.2; t = T(d); suma(x, banda(ruido(d), 180, 2400) * (.35 + .65 * np.abs(np.sin(2 * np.pi * 4.6 * t)) ** 2) * ent(t, .05) * sal(t, d, .5), 0, .5); g('toga', x, .4)
x = V(1.7); suma(x, golpe(46, 200, 32, 6.5, .8), 0, 1.3); d = 1.5; t = T(d)
for f, a in ((73.4, .5), (110, .4), (146.8, .4), (174.6, .32), (220, .3), (293.7, .16)): suma(x, (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * 2 * f * t) + .33 * np.sin(2 * np.pi * 3 * f * t) + .2 * np.sin(2 * np.pi * 4 * f * t)) * np.exp(-t * 2.6) * ent(t, .004) * sal(t, d, .3), 0, a * .5)
suma(x, ras(.06, 300, 6000, 50), 0, .5); g('chan', eco(x, .4, .2), .85)
# glup · la cuenta se enrolla y corre de puntillas · ¡TAC!, el tenedor
x = V(.4); d = .2; t = T(d); u = t / d; suma(x, barre(300 * 2 ** (-1.0 * u + 1.3 * u ** 4)) * np.sin(np.pi * u) ** .6, 0, .9); suma(x, ras(.03, 400, 2600, 120), .17, .3); g('glup', x, .6)
x = V(.62); suma(x, banda(ruido(.13), 1300, 8000) * np.sin(np.pi * T(.13) / .13) ** .7, 0, .6)
for i in range(5): suma(x, mas(ding(620 + 70 * i, .08, 46), .3 * ras(.012, 1500, 6000, 240)), .13 + .064 * i, .6)
g('huye', x, .4)
x = V(1.0); suma(x, mas(ras(.02, 700, 7500, 150), .8 * golpe(120, 160, 46, 20, .24)), 0, 1.0); d = .8; t = T(d); suma(x, np.sin(2 * np.pi * 196 * t * (1 + .004 * np.sin(2 * np.pi * 23 * t))) * np.exp(-t * 6) * (.5 + .5 * np.sin(2 * np.pi * 23 * t)), .01, .5); suma(x, metal(.6, [1180, 2450, 3890], [8, 12, 18], [1, .6, .4]), 0, .4); g('tac', x, .8)
# la tiza, cuatro renglones · el cartelito con su visto bueno · la mano que corta el paso, y fuera
def tiza(d, n):
    x = V(d + .05)
    for i in range(n): b = .02 + .6 * d / n * (.6 + .5 * rng.random()); suma(x, mas(banda(ruido(b), 2600, 9000) * np.sin(np.pi * T(b) / b) ** .5, .1 * np.sin(2 * np.pi * (2500 + 500 * rng.random()) * T(b)) * np.sin(np.pi * T(b) / b)), i * d / n, .5 + .4 * rng.random())
    return x
for k, (d, n) in enumerate(((.4, 6), (.62, 10), (.5, 8), (.46, 8))): g(f'tiza{k}', tiza(d, n), .35)
x = V(.7); suma(x, metal(.12, [700, 1180], [44, 62], [1, .6]), 0, .5); suma(x, ding(1318.5, .4, 9), .44, .5); suma(x, ding(1975.5, .4, 9), .52, .45); g('visto', x, .4)
x = V(.7); suma(x, ras(.05, 500, 6500, 70), 0, 1.0); suma(x, golpe(110, 170, 44, 18, .24), 0, .9); d = .4; t = T(d); suma(x, banda(ruido(d), 500, 4200) * np.sin(np.pi * t / d) ** .8, .22, .35); g('alto', x, .65)
x = V(.5); suma(x, mas(metal(.1, [980, 1720], [50, 80], [1, .5]), .6 * ras(.02, 900, 6000, 150)), 0, .8); d = .3; t = T(d); suma(x, barre(520 * 2 ** (.8 * t / d)) * np.sin(np.pi * t / d) ** .8, .04, .25); g('mapa', x, .4)
x = V(.9)
for i in range(6): suma(x, mas(ras(.04, 500, 4800, 80), .3 * golpe(240, 80, 60, 44, .06)), .13 * i + .02 * rng.random(), .5 + .3 * rng.random())
g('mastica', x, .35)
# la estrella: tres pasos de cristal, cada uno más arriba, y un redoble de platillos · la ola de manos
x = V(1.0)
for i, f in enumerate((784, 987.8, 1174.7)): suma(x, mas(ding(f, .5, 7), .3 * ras(.012, 3000, 9000, 220)), .26 * i, .5)
g('pasos', x, .4)
x = V(1.1); d = .6; t = T(d); suma(x, banda(ruido(d), 3500, 12000) * (t / d) ** 2 * .5, 0, .5); suma(x, ras(.5, 3500, 12000, 8), d, .5)
for i, f in enumerate((523.3, 659.3, 784, 1046.5)): suma(x, ding(f, .5, 6), d - .1 + .05 * i, .35)
g('tachan', x, .4)
x = V(.75)
for i in range(7): suma(x, mas(banda(ruido(.06), 900, 6000) * np.sin(np.pi * T(.06) / .06), .6 * ding(620 * 2 ** (i / 9), .12, 26)), .055 * i, .5)
g('manos', x, .35)
x = V(.35); d = .2; t = T(d); suma(x, barre(330 * 2 ** (1.2 * t / d)) * np.sin(np.pi * t / d) ** .7, 0, .5); suma(x, ding(1318.5, .2, 16), .14, .3); g('yo', x, .4)
# el euro cae en el platillo · se lo guarda · ¡CLAC!, el foco
x = V(1.0); suma(x, tin(2600, .3), 0, .7); suma(x, metal(.5, [1720, 3050, 4600], [10, 14, 20], [1, .7, .4]), 0, .4)
for i in range(5): suma(x, tin(2600 + 40 * i, .08), .14 + .09 * .72 ** i * i, .3 * .75 ** i)
g('euro', x, .45)
x = V(.45); d = .22; t = T(d); suma(x, barre(420 * 2 ** (1.1 * t / d)) * np.sin(np.pi * t / d) ** .8, 0, .4); suma(x, banda(ruido(.1), 700, 5000) * np.sin(np.pi * T(.1) / .1), .2, .5); suma(x, tin(3000, .1), .22, .3); g('guarda', x, .4)
x = V(.8); suma(x, mas(ras(.014, 600, 7000, 220), .9 * metal(.16, [310, 660, 1240], [26, 36, 52], [1, .8, .5]), .8 * golpe(80, 160, 44, 20, .24)), 0, 1.0); d = .7; t = T(d); suma(x, (np.sin(2 * np.pi * 100 * t) + .5 * np.sin(2 * np.pi * 200 * t) + .3 * np.sin(2 * np.pi * 300 * t)) * np.exp(-t * 5) * ent(t, .02), .02, .1); g('clac', x, .7)
print(hechos)
