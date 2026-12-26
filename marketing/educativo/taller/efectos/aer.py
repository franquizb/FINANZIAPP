# Efectos propios (sintetizados) del Reel del aeropuerto → cache-voz/sfx-aer-*.wav
src = open('/tmp/claude-0/s/026694574786/scratchpad/gas/sfx.py', encoding='utf-8').read().split('# ——— el grito de la verde')[0].replace('sfx-gas-', 'sfx-aer-').replace('default_rng(73)', 'default_rng(2044)')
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
# la ventosa: golpe, chasquido de goma mojada y el palito que se queda vibrando
for i, (f, v) in enumerate(((150, 9.0), (175, 10.5), (130, 8.0), (195, 11.5))):
    x = V(.75); suma(x, golpe(f * .5, 190, 46, 20, .3), 0, 1.1); d = .07; t = T(d); suma(x, barre(f * 5.2 * 2 ** (-2.2 * t / d)) * np.sin(np.pi * t / d) ** .5, 0, .75); suma(x, ras(.05, 700, 5200, 80), 0, .7)
    d = .6; t = T(d); suma(x, barre(f * (1.5 + .42 * np.sin(2 * np.pi * v * t) * np.exp(-t * 4))) * np.exp(-t * 6.5) * ent(t, .01), .05, .5); g(f'plof{i}', x, .8)
# la oferta: una moneda de nada, con dos botecitos
x = V(.7)
for a, v in ((0, 1), (.16, .5), (.25, .26)): suma(x, ding(2637, .4, 11), a, v); suma(x, ding(3520, .3, 15), a + .003, .4 * v)
g('tin', x, .5)
# el rollo de papel, con su carraca de caja registradora · el tope · el ¡chof! al aplastar la oferta
d = .66; t = T(d); u = t / d; x = V(.8); suma(x, banda(ruido(d), 900, 6500) * (.35 + .65 * np.sin(np.pi * u)) * ent(t, .03) * sal(t, d, .08), 0, .5)
for i in range(26): a = .62 * (i / 26) ** .85; suma(x, mas(metal(.02, [1300 + 18 * i, 2500 + 30 * i], [120, 170], [1, .6]), .5 * ras(.014, 1500, 8000, 220)), a, .42)
g('rollo', x, .5)
x = V(.4); suma(x, golpe(74, 120, 40, 18, .3), 0, 1); suma(x, ras(.06, 400, 3000, 60), 0, .5); g('tope', x, .6)
x = V(.3); d = .16; t = T(d); suma(x, barre(420 * 2 ** (-1.9 * t / d)) * np.exp(-t * 14), 0, .8); suma(x, ras(.12, 300, 2600, 26), 0, .7); g('chof', x, .5)
# el cuello que se estira · la etiqueta de cartón · la tabla que se descuelga con sus cuerdas
d = .34; t = T(d); u = t / d; g('cuello', (barre(230 * 2 ** (1.5 * u)) + .3 * barre(460 * 2 ** (1.5 * u))) * np.sin(np.pi * u) ** .5 + .12 * banda(ruido(d), 500, 2500), .5)
x = V(.34)
for a, v in ((0, 1), (.09, .55), (.19, .3)): suma(x, ras(.05, 700, 4200, 70), a, v); suma(x, golpe(300, 100, 60, 40, .1), a, .5 * v)
g('etiqueta', x, .45)
x = V(.5); suma(x, golpe(190, 160, 50, 24, .2), 0, 1); suma(x, metal(.2, [620, 1130, 1790], [30, 42, 60], [1, .7, .4]), 0, .5); suma(x, ras(.05, 600, 5000, 80), 0, .6); suma(x, golpe(220, 90, 50, 30, .16), .15, .4); g('tabla', x, .6)
# grillos: dos versos
x = V(.62)
for a in (0, .22):
    for k in range(4): d = .034; t = T(d); suma(x, np.sin(2 * np.pi * 4350 * t) * np.sin(np.pi * t / d) ** .7, a + k * .042, .8)
g('grillo', eco(x, .12, .12), .4)
# la paleta que se alza · el flequillo que se cae (silbato hacia abajo)
x = V(.3); d = .16; t = T(d); suma(x, banda(ruido(d), 600, 3800) * np.sin(np.pi * t / d), 0, .5); suma(x, ding(1174.7, .24, 14), .08, .5); g('paleta', x, .45)
d = .34; t = T(d); u = t / d; g('flequillo', (barre(1050 * 2 ** (-1.7 * u) * (1 + .03 * np.sin(2 * np.pi * 13 * t))) + .25 * barre(2100 * 2 ** (-1.7 * u))) * np.sin(np.pi * u ** .7) ** .6, .5)
# el mazo sobre la paleta: ¡PUM! y astillas
x = V(.9); suma(x, golpe(52, 230, 36, 10, .5), 0, 1.25); suma(x, ras(.06, 500, 7000, 50), 0, .9); suma(x, metal(.18, [430, 780, 1240], [24, 34, 50], [1, .7, .4]), 0, .5)
for i in range(9): suma(x, mas(metal(.05, [900 + 900 * rng.random(), 2300 + 900 * rng.random()], [70, 100], [1, .5]), .6 * ras(.03, 1200, 8000, 120)), .06 + .32 * rng.random(), .35)
g('mazo', x, .9)
# láminas de estación: cascada de clics que se va calmando
x = V(1.15); a = 0
while a < 1.05: suma(x, mas(ras(.012, 1100, 6500, 260), .55 * metal(.018, [780 + 240 * rng.random(), 1900], [150, 210], [1, .5])), a, .4 + .5 * rng.random()); a += .017 + .03 * max(0, a - .55)
g('laminas', x, .5)
# campanil de megafonía (tres notas propias)
x = V(1.5)
for i, f in enumerate((783.99, 1046.5, 1318.5)): suma(x, ding(f, 1.1, 4.2), .13 * i, .8)
g('campanil', eco(x, .25, .18), .55)
# monedas que caen, a puñados
x = V(1.9)
for i in range(64): a = 1.75 * rng.random() ** .8; f = 2100 + 2300 * rng.random(); suma(x, ding(f, .22, 20), a, .16 + .3 * rng.random())
g('monedas', x, .55)
# saca pecho: globo que se hincha
d = .3; t = T(d); u = t / d; g('hincha', barre(170 * 2 ** (1.1 * u)) * np.sin(np.pi * u) ** .5 + .25 * banda(ruido(d), 500, 3000) * u * sal(t, d, .04), .45)
# la tapa que salta y el vapor · cuenco de yoga · inspira y espira
x = V(.75); suma(x, metal(.3, [880, 1490, 2380], [13, 18, 26], [1, .7, .5]), 0, .6); suma(x, golpe(210, 120, 50, 26, .16), 0, .7); d = .6; t = T(d); suma(x, banda(ruido(d), 1500, 7500) * np.sin(np.pi * np.minimum(1, t / .5)) ** .8 * np.exp(-t * 3), .05, .6); g('tapa', x, .55)
d = 1.5; t = T(d); g('cuenco', sum(a * np.sin(2 * np.pi * f * t + .4 * np.sin(2 * np.pi * 4.6 * t)) * np.exp(-t * c) for f, a, c in ((392, 1, 1.6), (394.6, .7, 1.6), (1064, .35, 2.8), (1960, .14, 5))) * ent(t, .012) * sal(t, d, .4), .55)
d = 1.0; t = T(d); x = V(d); suma(x, banda(ruido(d), 700, 2600) * np.where(t < .45, np.sin(np.pi * t / .45) ** 1.4 * .7, 0), 0, .7); suma(x, banda(ruido(d), 350, 1500) * np.where(t > .5, np.sin(np.pi * np.minimum(1, (t - .5) / .5)) ** 1.2, 0), 0, .9); g('aire', x, .4)
# culetazo del robot · cascotes · el calcetín (¡plas! de lana) · el palo que se parte · el sello
x = V(.4); suma(x, golpe(120, 140, 42, 20, .28), 0, 1); suma(x, metal(.22, [560, 910, 1600], [18, 26, 40], [1, .6, .4]), 0, .45); suma(x, golpe(150, 90, 50, 28, .14), .13, .35); g('culo', x, .6)
x = V(.5)
for i in range(7): suma(x, mas(metal(.035, [1500 + 1300 * rng.random(), 3300], [100, 150], [1, .5]), .5 * ras(.02, 1500, 7000, 170)), .42 * rng.random(), .25 + .3 * rng.random())
g('cascotes', x, .4)
x = V(.34); suma(x, ras(.09, 350, 3600, 38), 0, 1); suma(x, golpe(135, 110, 48, 24, .2), 0, .9); g('calcetin', x, .6)
x = V(.34); suma(x, ras(.022, 900, 8500, 160), 0, 1); suma(x, ras(.03, 700, 7000, 120), .035, .8); suma(x, metal(.08, [820, 1460, 2350], [48, 66, 90], [1, .7, .4]), 0, .6); suma(x, golpe(230, 120, 60, 34, .12), .03, .5); g('crac', x, .6)
x = V(.7); suma(x, golpe(48, 210, 34, 9.5, .5), 0, 1.3); suma(x, ras(.09, 350, 5200, 36), 0, .9); suma(x, golpe(190, 60, 40, 22, .2), .012, .4); g('sello', x, .9)
# el pulgar: dieciséis toquecitos blandos, al compás de los saltos
x = V(1.6)
for i in range(16): suma(x, mas(golpe(420 + 60 * (i * 7 % 5), 160, 70, 60, .07), .5 * ras(.016, 900, 5200, 220)), 1.44 * i / 16, .5 + .3 * rng.random())
g('teclas', x, .4)
# ¡allá va!: tope de botón y tapón que sale disparado
x = V(.6); suma(x, golpe(160, 130, 52, 28, .16), 0, .8); d = .36; t = T(d); u = t / d; suma(x, barre(330 * 2 ** (1.9 * u)) * np.sin(np.pi * u) ** .7, .04, .5); suma(x, banda(ruido(.5), 700, 6500) * np.sin(np.pi * np.minimum(1, T(.5) / .5)) ** 1.5, .06, .6); g('envia', x, .6)
# el vuelo: aire y silbido que se acerca; acaba en seco, porque el ¡plof! abre el vídeo
d = 1.62; t = T(d); u = t / d; x = V(d); suma(x, banda(ruido(d), 400, 3600) * (.18 + .82 * u ** 1.6) * ent(t, .05) * sal(t, d, .012), 0, .55); suma(x, (barre(560 * 2 ** (1.05 * u ** 1.5) * (1 + .035 * np.sin(2 * np.pi * 9.5 * t))) + .25 * barre(1120 * 2 ** (1.05 * u ** 1.5))) * (.25 + .75 * u ** 1.4) * ent(t, .06) * sal(t, d, .012), 0, .42); g('vuela', x, .6)
# la grieta avanza: tres crujidos secos
for i in range(3):
    x = V(.3)
    for k in range(4 + i): suma(x, mas(ras(.014, 1400, 7500, 240), .5 * metal(.03, [900 + 300 * rng.random(), 2300], [90, 140], [1, .5])), .11 * rng.random() ** .7, .5 + .4 * rng.random())
    g(f'crec{i}', x, .5)
print(hechos)
