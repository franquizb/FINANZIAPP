# Efectos propios (sintetizados) del Reel de la croqueta → cache-voz/sfx-cro-*.wav
src = open('/tmp/claude-0/s/026694574786/scratchpad/ecce/sfx.py', encoding='utf-8').read().split('# el disparo de una cámara')[0].replace("'sfx-pin-'", "'sfx-cro-'").replace('default_rng(1931)', 'default_rng(420)')
exec(src)
def pizz(f, d=.6, v=1.0):   # contrabajo pellizcado
    t = T(d); r = np.zeros(len(t))
    for k in range(1, 9): r += np.sin(2 * np.pi * f * k * t + .5 * k) * np.exp(-t * (4.2 + 1.9 * k)) / k ** 1.05
    c = ras(.012, 500, 3500, 260); r[:len(c)] += .22 * c; return v * r * ent(t, .003) * sal(t, d, .06)
def marimba(f, d=.32, v=1.0): t = T(d); return v * (np.sin(2 * np.pi * f * t) * np.exp(-t * 11) + .28 * np.sin(2 * np.pi * 3.93 * f * t) * np.exp(-t * 34) + .1 * np.sin(2 * np.pi * 9.2 * f * t) * np.exp(-t * 70)) * ent(t, .002) * sal(t, d, .04)
def chasquido(): x = V(.12); suma(x, ras(.05, 1400, 5200, 95), 0, .9); suma(x, ras(.02, 700, 2200, 160), 0, .5); return x
# la tentación: contrabajo de puntillas, chasquidos y una marimba que se asoma (original; la menor, 108 pulsos)
B = 60 / 108; SW = .64; bajo = [(0, 110), (1, 130.81), (2, 164.81), (2 + SW, 155.56), (3, 146.83), (4, 110), (5, 98), (6, 82.41), (6 + SW, 87.31), (7, 103.83)]; x = V(16 * B + 1.2)
for c in range(2):
    for p, f in bajo: suma(x, pizz(f, .5), (8 * c + p) * B, .9)
    for p in (1, 3, 5, 7): suma(x, chasquido(), (8 * c + p) * B, .16)
for p, f in ((1 + SW, 523.25), (3 + SW, 440), (4 + SW, 622.25), (5 + SW, 659.26), (7 + SW, 493.88), (9 + SW, 523.25), (11 + SW, 440), (12 + SW, 392), (13, 415.3), (13 + SW, 440), (15 + SW, 329.63)): suma(x, marimba(f), p * B, .3)
g('bajo', x, .7)
# ¡ñam!: cruje el rebozado, y dos bocados más
def cruje(d, n, v=1.0):
    x = V(d + .05)
    for i in range(n): a = d * rng.random() ** 1.7; suma(x, ras(.004 + .01 * rng.random(), 1300 + 1500 * rng.random(), 7500 + 2500 * rng.random(), 300), a, v * (.3 + .7 * rng.random()) * (1 - .6 * a / d))
    return x
x = V(.9); suma(x, golpe(120, 120, 50, 30, .14), 0, .8); suma(x, cruje(.17, 42), 0, 1.0); suma(x, ras(.05, 900, 6000, 60), 0, .7); suma(x, cruje(.1, 16, .5), .3, .8); suma(x, cruje(.09, 12, .35), .52, .8); g('nam', x, .7)
# ¡clac!, el foco · el interruptor
x = V(.6); suma(x, mas(metal(.12, [540, 1130, 2350, 3900], [38, 52, 80, 110], [1, .8, .5, .3]), .9 * ras(.016, 900, 8000, 200)), 0, 1.0); suma(x, golpe(88, 130, 44, 20, .24), .004, .9); suma(x, ras(.012, 1500, 8000, 240), .05, .35); g('clac', x, .8)
x = V(.25); suma(x, mas(ras(.006, 1600, 9000, 420), metal(.04, [1900, 3300], [110, 150], [1, .5])), 0, .9); suma(x, golpe(210, 80, 60, 46, .07), .002, .5); suma(x, ras(.005, 2000, 9000, 420), .034, .3); g('clic', x, .55)
# vuelve de fantasma: un silbido que sube temblando
x = V(1.1); d = .9; t = T(d); u = t / d; suma(x, np.sin(2 * np.pi * np.cumsum(420 * 2 ** (1.15 * u ** .6) * (1 + .018 * np.sin(2 * np.pi * 7 * t))) / 44100) * np.sin(np.pi * u ** .7) ** .8, 0, .3); suma(x, banda(ruido(d), 900, 4000) * np.sin(np.pi * u) ** 1.2, 0, .12); g('fantasma', eco(x, .3, .2), .4)
# la etiqueta que se da la vuelta · ¡dinero! · se le cae la ceja
x = V(.45); [suma(x, banda(ruido(.05), 900, 6500) * np.sin(np.pi * T(.05) / .05), .055 * i, .6 - .06 * i) for i in range(6)]; g('gira', x, .35)
x = V(1.4); suma(x, mas(ras(.014, 1000, 7500, 200), .6 * golpe(180, 90, 50, 34, .1)), 0, .8); suma(x, metal(1.1, [2093, 3136, 4186, 6272], [4.5, 7, 11, 15], [1, .7, .4, .2]), .045, .6); suma(x, metal(.9, [2637, 3951, 5274], [6, 9, 13], [1, .5, .3]), .105, .45); g('caja', x, .65)
x = V(1.0); d = .5; t = T(d); u = t / d; suma(x, np.sin(2 * np.pi * np.cumsum(1500 * 2 ** (-1.7 * u ** 1.2) * (1 + .01 * np.sin(2 * np.pi * 9 * t))) / 44100) * np.sin(np.pi * np.minimum(1, u * 1.02)) ** .5, 0, .4); suma(x, gota(320, .09), .52, .7); suma(x, gota(470, .07), .62, .3); g('ceja', x, .45)
# la persiana: baja a trompicones… ¡clank!
x = V(1.75); d = 1.6; t = T(d); suma(x, banda(ruido(d), 500, 5200) * (.25 + .75 * np.abs(np.sin(np.pi * np.cumsum(9 + 26 * (t / d) ** 2) / 44100)) ** 6) * ent(t, .1), 0, .7); suma(x, banda(ruido(d), 120, 600) * (.4 + .6 * t / d), 0, .3); g('persiana', x, .4)
x = V(1.1); suma(x, metal(.9, [196, 331, 517, 890, 1460, 2210], [7, 9, 12, 16, 22, 30], [1, .9, .7, .6, .4, .3]), 0, 1.0); suma(x, golpe(56, 160, 36, 13, .4), 0, 1.0); suma(x, ras(.05, 700, 7000, 60), 0, .7); [suma(x, metal(.14, [980, 1730, 2600], [30, 40, 60], [1, .6, .4]), a, v) for a, v in ((.09, .3), (.15, .16))]; g('clank', x, .85)
# el diploma: brilla · se suelta el clavo · al suelo
x = V(.8); [suma(x, ding(f, .5, 9), .05 * i, .4) for i, f in enumerate((1318.5, 1661.2, 1975.5, 2637))]; g('brilla', x, .35)
x = V(.35); suma(x, metal(.22, [2700, 4100, 6200], [22, 32, 46], [1, .6, .4]), 0, .8); suma(x, ras(.006, 2000, 9000, 400), 0, .5); g('clavo', x, .45)
x = V(.7); suma(x, mas(golpe(110, 130, 44, 20, .24), .9 * ras(.03, 300, 4500, 110)), 0, 1.0); suma(x, ras(.05, 2500, 9500, 60), .01, .45); suma(x, mas(golpe(150, 60, 50, 34, .1), .5 * ras(.02, 500, 4000, 150)), .11, .4); g('marco', x, .75)
# el paquete en la mesa · el sello, dos veces · «una» · la tripa: tres tripas distintas
x = V(.6); suma(x, mas(golpe(84, 170, 40, 17, .3), .8 * ras(.025, 300, 3600, 120)), 0, 1.1); suma(x, banda(ruido(.18), 1800, 8500) * np.exp(-T(.18) * 24) * (.5 + .5 * np.sin(2 * np.pi * 47 * T(.18))), .01, .5); g('paquete', x, .8)
x = V(.35); suma(x, mas(golpe(96, 110, 44, 26, .2), .6 * ras(.03, 200, 2200, 100)), 0, 1.0); g('sello', x, .6)
x = V(.7); suma(x, ding(880, .5, 8), 0, .5); suma(x, marimba(880, .3), 0, .5); g('una', x, .45)
def tripa(d, f0, f1, v=1.0, burb=17):
    t = T(d); u = t / d; am = np.zeros(len(t)); p = 0.0
    while p < d: b = (.5 + rng.random()) / burb; q = T(min(b * 1.1, d - p + .001)); i = int(p * 44100); e = np.sin(np.pi * np.linspace(0, 1, len(q))) ** 1.4 * (.45 + .55 * rng.random()); am[i:i + len(e)] = np.maximum(am[i:i + len(e)], e[:len(am[i:i + len(e)])]); p += b
    f = f0 * (f1 / f0) ** u * (1 + .16 * np.sin(2 * np.pi * 3.1 * t + 1) + .07 * np.sin(2 * np.pi * 7.7 * t)); y = np.tanh(2.2 * barre(f)); y = banda(y + .25 * ruido(d), 70, 900) + .7 * banda(y, 260, 620); return v * y * am * np.sin(np.pi * np.clip(u * 1.02, 0, 1)) ** .45
x = V(1.0); suma(x, tripa(.62, 74, 128), 0, .9); suma(x, tripa(.22, 150, 86, .6, 24), .64, .6); g('rug0', x, .75)
x = V(.75); suma(x, tripa(.3, 92, 168, 1.0, 22), 0, 1.0); suma(x, tripa(.3, 140, 70, .7, 15), .32, .7); g('rug1', x, .8)
x = V(.7); suma(x, tripa(.5, 120, 190, 1.0, 20), 0, .8); g('rug2', x, .5)
# la lupa · ejem, ejem · ¡pum! · de 4,20 a cero · ella, muy ofendida
x = V(.6); [suma(x, ding(f, .4, 12), a, .3) for f, a in ((1760, 0), (2217.5, .07))]; g('lupa', x, .3)
x = V(.42); [suma(x, banda(ruido(.09), 300, 2600) * np.sin(np.pi * T(.09) / .09) + .5 * banda(barre(170 * np.ones(len(T(.09)))), 100, 1500) * np.sin(np.pi * T(.09) / .09), a, .6) for a in (0, .15)]; g('ejem', x, .35)
x = V(1.0); suma(x, golpe(58, 200, 36, 11, .5), 0, 1.3); suma(x, metal(.2, [390, 720, 1210, 1950], [24, 32, 44, 62], [1, .8, .5, .3]), 0, .8); suma(x, ras(.03, 600, 6500, 120), 0, .9); g('mazo', x, .88)
x = V(1.0); [suma(x, banda(ruido(.045), 900, 6500) * np.sin(np.pi * T(.045) / .045), .045 * i, .5) for i in range(4)]; suma(x, mas(ding(392, .7, 5), .5 * ding(370, .7, 5)), .17, .6); suma(x, golpe(98, 60, 40, 20, .24), .17, .7); g('cero', x, .6)
x = V(.4); d = .24; t = T(d); y = barre(330 * 2 ** (.35 * np.sin(np.pi * t / d) - .3 * t / d)); suma(x, banda(y + .6 * barre(2 * 330 * 2 ** (.35 * np.sin(np.pi * t / d) - .3 * t / d)), 200, 3000) * np.sin(np.pi * t / d) ** .5, 0, .5); g('ofende', x, .35)
# las puertas · revienta · y el alud de cajitas
x = V(.6); d = .5; t = T(d); u = t / d; suma(x, banda(np.sign(barre(70 + 110 * u + 22 * np.sin(2 * np.pi * 3 * t))) * .4, 260, 2600) * np.sin(np.pi * u) ** .8, 0, .6); g('puerta', x, .35)
x = V(.9); suma(x, golpe(50, 230, 34, 10, .5), 0, 1.4); suma(x, ras(.1, 250, 6500, 34), 0, 1.0); [suma(x, mas(golpe(170 + 90 * rng.random(), 80, 50, 34, .09), .7 * ras(.02, 500, 4500, 150)), .03 + .3 * rng.random(), .45) for _ in range(9)]; g('revienta', x, .9)
x = V(1.9)
for i in range(64): a = 1.65 * rng.random() ** 1.2; suma(x, mas(golpe(150 + 160 * rng.random(), 70, 55, 36, .08), .8 * ras(.016 + .012 * rng.random(), 500, 5200, 150)), a, (.25 + .5 * rng.random()) * (1 - .45 * a / 1.65))
g('alud', x, .6)
x = V(1.1); [suma(x, mas(ding(f, .5, 6), .6 * marimba(f, .4)), a, .4) for f, a in ((523.25, 0), (659.26, .1), (783.99, .2), (1046.5, .3), (1046.5, .46))]; suma(x, mas(ras(.02, 300, 3000, 140), golpe(190, 60, 60, 40, .08)), 0, .5); g('ole', x, .5)
# el gorro · el cartelito · ¡plaf! · se despega: rrrip… ¡pop!
x = V(.35); suma(x, gota(520, .1), 0, .9); suma(x, banda(ruido(.12), 600, 4200) * np.sin(np.pi * T(.12) / .12), 0, .3); g('gorro', x, .45)
x = V(.5); suma(x, mas(golpe(200, 60, 55, 34, .1), .6 * ras(.018, 500, 4200, 160)), 0, .8); [suma(x, banda(np.sign(barre(620 * np.ones(len(T(.05))))) * .3, 500, 2600) * np.sin(np.pi * T(.05) / .05), a, .3) for a in (.1, .22)]; g('cartel', x, .4)
x = V(.9); suma(x, golpe(62, 220, 40, 14, .42), 0, 1.3); suma(x, metal(.4, [230, 410, 690, 1150], [13, 17, 24, 32], [1, .8, .6, .4]), 0, .7); suma(x, banda(ruido(.16), 300, 4200) * np.exp(-T(.16) * 26), .004, 1.0); suma(x, cruje(.14, 26, .7), .005, .9); g('plaf', x, .9)
x = V(.5); d = .17; t = T(d); suma(x, banda(ruido(d), 1200, 7500) * (.3 + .7 * np.abs(np.sin(2 * np.pi * 38 * t))) * (.4 + .6 * t / d), 0, .7); suma(x, gota(360, .1), .18, 1.0); suma(x, golpe(150, 140, 50, 28, .14), .18, .6); g('despega', x, .6)
# el rótulo: en este caso · sí · no
x = V(.5); suma(x, mas(golpe(78, 120, 40, 18, .3), .6 * ras(.03, 250, 2600, 110)), 0, 1.0); g('caso', x, .65)
x = V(.8); [suma(x, ding(f, .55, 7), a, .45) for f, a in ((783.99, 0), (1174.66, .07))]; g('si', x, .45)
x = V(.5); d = .2; t = T(d); [suma(x, banda(np.sign(np.sin(2 * np.pi * f * t)) * .4, 120, 2600) * np.exp(-t * 7) * sal(t, d, .04), a, .5) for f, a in ((196, 0), (155.56, .1))]; suma(x, golpe(74, 110, 40, 20, .26), .1, .9); g('no', x, .6)
# la mesa: el plato · seis tenedores que se paran · y todos al techo · alguien silba
x = V(.6); suma(x, metal(.45, [1870, 3240, 5100], [10, 15, 24], [1, .6, .35]), 0, .5); suma(x, ras(.01, 900, 6000, 260), 0, .4); g('plato', x, .4)
for k in range(6): x = V(.4); suma(x, metal(.3, [2350 + 210 * k, 3990 + 260 * k, 6100 + 180 * k], [16, 24, 36], [1, .6, .3]), 0, .7); suma(x, ras(.006, 1800, 9000, 380), 0, .5); g(f'ten{k}', x, .4)
x = V(.6); suma(x, banda(ruido(.14), 500, 4200) * np.sin(np.pi * T(.14) / .14), 0, .6); [suma(x, metal(.24, [2500 + 330 * i, 4200 + 210 * i], [20, 30], [1, .5]), .1 + .012 * i, .3) for i in range(5)]; suma(x, mas(golpe(140, 70, 50, 32, .1), .5 * ras(.02, 300, 2600, 140)), .1, .7); g('techo', x, .6)
def silbido(notas, v=.3):
    n = sum(d for _, d in notas); x = V(n + .1); a = 0
    for f, d in notas:
        t = T(d); y = np.sin(2 * np.pi * np.cumsum(f * (1 + .012 * np.sin(2 * np.pi * 6 * t)) * np.ones(len(t))) / 44100) if f else np.zeros(len(t)); suma(x, (y + .05 * banda(ruido(d), f - 200, f + 200) if f else y) * ent(t, .02) * sal(t, d, .03), a, v); a += d
    return x
g('silba', silbido([(1174.7, .12), (1396.9, .12), (1318.5, .2)]), .3)
# ella, bajito: un «psst» y un ronroneo · la tela de la toga · un dedo que duda
x = V(.85); suma(x, banda(ruido(.05), 1200, 5000) * np.exp(-T(.05) * 60), 0, .7); d = .2; t = T(d); suma(x, banda(ruido(d), 4200, 11000) * np.sin(np.pi * t / d) ** .6, .05, .5); [suma(x, marimba(f, .25), a, .35) for f, a in ((392, .34), (440, .46), (415.3, .58))]; g('psst', x, .4)
x = V(.9); d = .75; t = T(d); suma(x, banda(ruido(d), 260, 2400) * np.sin(np.pi * t / d) ** 1.1 * (.7 + .3 * np.sin(2 * np.pi * 7 * t)), 0, .6); g('toga', x, .3)
