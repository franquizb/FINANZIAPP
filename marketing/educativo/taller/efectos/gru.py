# Efectos propios (sintetizados) del Reel del grupo del trabajo → cache-voz/sfx-gru-*.wav
src = open('/tmp/claude-0/s/026694574786/scratchpad/ecce/sfx.py', encoding='utf-8').read().split('# el disparo de una cámara')[0].replace("'sfx-pin-'", "'sfx-gru-'").replace('default_rng(1931)', 'default_rng(616)')
exec(src)
def pizz(f, d=.4, v=1.0):
    t = T(d); r = np.zeros(len(t))
    for k in range(1, 9): r += np.sin(2 * np.pi * f * k * t + .5 * k) * np.exp(-t * (6 + 2.6 * k)) / k ** 1.05
    c = ras(.01, 600, 4200, 280); r[:len(c)] += .2 * c; return v * r * ent(t, .003) * sal(t, d, .05)
def marimba(f, d=.32, v=1.0): t = T(d); return v * (np.sin(2 * np.pi * f * t) * np.exp(-t * 11) + .28 * np.sin(2 * np.pi * 3.93 * f * t) * np.exp(-t * 34) + .1 * np.sin(2 * np.pi * 9.2 * f * t) * np.exp(-t * 70)) * ent(t, .002) * sal(t, d, .04)
def tuba(f, d=.24, v=1.0): t = T(d); u = t / d; y = sum(np.sin(2 * np.pi * f * k * t) / k ** 1.5 for k in range(1, 7)); return v * y * ent(t, .018) * np.minimum(1, (1 - u) * 5) * (.8 + .2 * np.exp(-t * 14))
def clarin(f, d=.12, v=1.0): t = T(d); u = t / d; y = sum(np.sin(2 * np.pi * f * k * t) / k for k in (1, 3, 5, 7)); return v * banda(y, 200, 4200) * ent(t, .008) * np.minimum(1, (1 - u) * 4)
def cuac(f=620, d=.09, v=1.0): t = T(d); u = t / d; y = np.sign(np.sin(2 * np.pi * np.cumsum(f * (1 - .28 * u)) / 44100)); return v * (banda(y, 700, 1500) + .7 * banda(y, 2100, 3000)) * np.sin(np.pi * u) ** .5
def vocal(f0, f1, d, v=.5): t = T(d); u = t / d; f = f0 + (f1 - f0) * u; y = barre(f); return (y + .6 * barre(2 * f) + .4 * barre(3 * f) + .2 * barre(4 * f)) * np.sin(np.pi * u) ** .5 * v
# la marcha de los patitos (original): tuba, pizzicato a contratiempo y un clarinetillo; do mayor, 126 pulsos
B = 60 / 126; x = V(24 * B + .8); bajos = [130.81, 98, 130.81, 98, 146.83, 110, 98, 123.47, 130.81, 98, 116.54, 110, 87.31, 92.5, 98, 98, 130.81, 98, 130.81, 98, 146.83, 110, 98, 130.81]; ac = [(261.63, 329.63, 392)] * 4 + [(293.66, 349.23, 440)] * 2 + [(246.94, 293.66, 392)] * 2 + [(261.63, 329.63, 392)] * 2 + [(233.08, 329.63, 392), (220, 329.63, 440), (220, 261.63, 349.23), (220, 261.63, 369.99), (246.94, 329.63, 392), (246.94, 293.66, 392)] + [(261.63, 329.63, 392)] * 4 + [(293.66, 349.23, 440)] * 2 + [(246.94, 293.66, 392), (261.63, 329.63, 392)]
for i in range(24):
    suma(x, tuba(bajos[i]), i * B, .5); [suma(x, pizz(f, .22), (i + .5) * B, .16) for f in ac[i]]; suma(x, ras(.03, 3500, 11000, 130), (i + .5) * B, .1)
for p, f in ((0, 783.99), (.5, 659.26), (1, 783.99), (1.5, 880), (2, 783.99), (3, 659.26), (4, 698.46), (4.5, 587.33), (5, 698.46), (5.5, 783.99), (6, 698.46), (7, 587.33), (8, 659.26), (8.5, 783.99), (9, 1046.5), (10, 932.33), (11, 880), (12, 698.46), (12.5, 739.99), (13, 783.99), (14, 880), (14.5, 987.77), (15, 783.99), (16, 783.99), (16.5, 659.26), (17, 783.99), (17.5, 880), (18, 783.99), (19, 659.26), (20, 698.46), (20.5, 783.99), (21, 880), (21.5, 987.77), (22, 1046.5)): suma(x, clarin(f, .11), p * B, .16)
g('marcha', x, .7)
# el grupo 2: discoteca de andar por casa (original; la menor, 120 pulsos)
B = .5; x = V(8 * B + .4)
for i in range(8):
    suma(x, golpe(52, 130, 34, 14, .3), i * B, .9); suma(x, ras(.05, 5000, 13000, 70), (i + .5) * B, .22)
    if i % 2: suma(x, mas(ras(.06, 900, 5200, 55), .5 * ras(.02, 1500, 8000, 160)), i * B, .55)
    f = [110, 110, 87.31, 98][(i // 2) % 4]; suma(x, tuba(f, .16), i * B, .42); suma(x, tuba(2 * f, .13), (i + .5) * B, .36); [suma(x, clarin(q, .09), (i + .5) * B, .1) for q in [(440, 523.25, 659.26), (440, 523.25, 659.26), (349.23, 440, 523.25), (392, 493.88, 587.33)][(i // 2) % 4]]
for p, f in ((0, 880), (.75, 1046.5), (1.5, 1318.5), (2, 1174.66), (3, 1046.5), (4, 1046.5), (4.75, 880), (5.5, 1046.5), (6, 1174.66), (7, 987.77)): suma(x, marimba(f, .2), p * B, .34)
g('disco', x, .75)
# pasitos de los nueve · los globos que caen
x = V(1.9)
for i in range(46): suma(x, ras(.012, 700, 4200, 260), .04 * i + .006 * rng.random(), .25 + .3 * rng.random())
for i in range(12): suma(x, golpe(150, 50, 60, 46, .06), .15 * i, .35)
g('pasos', x, .3)
for k, f in enumerate((520, 660, 590)): x = V(.2); suma(x, gota(f, .1), 0, .8); g(f'globo{k}', x, .3)
# ¡zas!, tres veces: cada una más grande · y su aviso, cada vez más grave
for k in range(3):
    n = 1 + .35 * k; x = V(.9); suma(x, golpe(74 - 12 * k, 190 + 60 * k, 36, 13 - 2 * k, .4 + .1 * k), 0, 1.1 * n); suma(x, ras(.05 + .02 * k, 500, 9000, 58 - 10 * k), 0, .9 * n); suma(x, banda(ruido(.3 + .08 * k), 400, 5200) * np.exp(-T(.3 + .08 * k) * 9) * ent(T(.3 + .08 * k), .004), .01, .7 * n); suma(x, mas(ras(.02, 300, 2600, 140), golpe(170, 70, 60, 40, .08)), .06, .4); g(f'zas{k}', x, .9)
    x = V(.8); f = [659.26, 523.25, 392][k]; suma(x, mas(golpe(110 - 22 * k, 90, 46, 24 - 5 * k, .24), .5 * ras(.02, 400, 3200, 150)), 0, .6 + .25 * k); suma(x, marimba(f, .3), 0, .7); suma(x, marimba(f * .75, .4), .1, .7); g(f'tira{k}', x, .6)
# la multa · la carta: se dobla y vuela · se posa · la taza encima
x = V(1.0); suma(x, golpe(48, 230, 34, 10, .55), 0, 1.4); suma(x, ras(.07, 500, 7500, 46), 0, .9); suma(x, metal(.7, [2093, 3136, 4186], [6, 9, 14], [1, .6, .35]), .02, .3); g('multa', x, .9)
x = V(.4); [suma(x, banda(ruido(.05), 1500, 9000) * np.exp(-T(.05) * 50), a, .7) for a in (0, .05, .11)]; suma(x, mas(ras(.02, 500, 4200, 160), golpe(220, 60, 60, 46, .06)), .12, .5); g('pliega', x, .5)
x = V(.8); d = .6; t = T(d); suma(x, banda(ruido(d), 500, 3200) * np.sin(np.pi * (t / d) ** .6) ** 1.4, 0, .6); g('vuela', x, .35)
x = V(.45); suma(x, mas(ras(.03, 700, 5200, 100), golpe(180, 60, 55, 36, .1)), 0, .8); suma(x, banda(ruido(.18), 900, 5200) * np.exp(-T(.18) * 18), .02, .5); g('posa', x, .5)
x = V(.7); suma(x, metal(.4, [620, 1390, 2480, 3900], [15, 22, 32, 46], [1, .7, .45, .25]), 0, .8); suma(x, golpe(98, 120, 44, 22, .22), 0, 1.0); suma(x, banda(ruido(.12), 1200, 8000) * np.exp(-T(.12) * 30), .004, .8); g('taza', x, .8)
# de puntillas · se le cae la bolsa: «¡ah!»
x = V(1.2); [suma(x, pizz(f, .2), .098 * i, .7) for i, f in enumerate((392, 415.3, 440, 466.16, 493.88, 523.25, 554.37, 587.33))]; g('puntillas', x, .4)
x = V(.7); d = .16; t = T(d); suma(x, banda(ruido(d), 900, 7500) * (.4 + .6 * np.abs(np.sin(2 * np.pi * 33 * t))) * np.exp(-t * 9), 0, .9); suma(x, banda(vocal(620, 940, .16), 400, 4200), .1, .9); [suma(x, cuac(760 + 60 * i, .06), .32 + .09 * i, .35) for i in range(2)]; g('bolsa', x, .55)
# la ventanilla: el timbre, el sello que se impacienta · NO · coge aire · las gafas · gira · SÍ
x = V(1.0); suma(x, ding(2093, .9, 5), 0, .6); g('timbre', x, .4)
x = V(.2); suma(x, mas(golpe(190, 70, 60, 40, .09), .6 * ras(.012, 600, 4200, 220)), 0, .9); g('toc', x, .4)
x = V(.7); suma(x, golpe(58, 210, 38, 14, .4), 0, 1.3); suma(x, ras(.05, 250, 4200, 66), 0, 1.0); suma(x, mas(tuba(98, .2), .6 * tuba(103.83, .2)), .03, .4); g('no', x, .9)
x = V(.6); d = .42; t = T(d); suma(x, banda(ruido(d), 700, 4600) * np.sin(np.pi * (t / d) ** 1.4) ** 1.3, 0, .6); g('aire', x, .3)
x = V(.35); suma(x, tin(2900, .2), 0, .8); suma(x, tin(3700, .16), .06, .5); g('gafas', x, .45)
x = V(.45); [suma(x, mas(ras(.008, 1200, 7000, 300), .5 * golpe(260, 60, 70, 60, .05)), .035 * i, .5) for i in range(8)]; g('giro', x, .35)
x = V(1.2); suma(x, golpe(62, 200, 38, 13, .4), 0, 1.3); suma(x, ras(.05, 250, 5200, 60), 0, 1.0); [suma(x, mas(ding(f, .9, 4.5), .5 * marimba(f, .4)), .03 + .05 * i, .35) for i, f in enumerate((523.25, 659.26, 783.99, 1046.5))]; g('si', x, .88)
# el rollo de papel · ¡chac! · se sacude la manga, y cae lo que cae
x = V(.7); d = .5; t = T(d); suma(x, banda(ruido(d), 700, 6500) * (.35 + .65 * np.abs(np.sin(2 * np.pi * 27 * t))) * ent(t, .01) * np.minimum(1, (d - t) * 9), 0, .8); suma(x, mas(ras(.03, 400, 4200, 100), golpe(140, 90, 46, 26, .16)), .48, .9); g('rollo', x, .5)
x = V(.5); suma(x, metal(.2, [2650, 4300, 6700], [22, 32, 46], [1, .7, .4]), 0, .7); suma(x, banda(ruido(.07), 2500, 11000) * np.exp(-T(.07) * 34), 0, .8); suma(x, metal(.16, [1900, 3500], [30, 44], [1, .5]), .07, .5); suma(x, golpe(210, 90, 60, 40, .08), .07, .5); g('chac', x, .7)
x = V(.6); [suma(x, banda(ruido(.08), 300, 2600) * np.sin(np.pi * T(.08) / .08), .1 * i, .6) for i in range(5)]; g('sacude', x, .4)
x = V(1.1); suma(x, metal(.5, [2489, 3951, 5588], [9, 14, 20], [1, .6, .35]), .0, .6); suma(x, metal(.3, [2489, 3951], [16, 22], [1, .6]), .17, .35); suma(x, mas(ras(.012, 900, 5200, 240), golpe(300, 60, 70, 60, .05)), .14, .5); suma(x, tin(4100, .12), .28, .4); g('caen', x, .55)
# la gorra · el cordón · el tablero · las filas · si no, no
x = V(.3); suma(x, gota(430, .1), 0, .9); suma(x, ras(.03, 300, 2600, 110), 0, .5); g('gorra', x, .45)
x = V(.5); suma(x, metal(.18, [1500, 2700, 4200], [24, 34, 50], [1, .6, .3]), 0, .7); d = .3; t = T(d); suma(x, barre(180 * (1 + .25 * np.sin(2 * np.pi * 13 * t) * np.exp(-t * 7))) * np.exp(-t * 9), .03, .7); g('cordon', x, .55)
x = V(.7); suma(x, mas(golpe(92, 140, 42, 18, .3), .9 * ras(.03, 400, 4800, 100)), 0, 1.1); [suma(x, mas(ras(.01, 900, 5200, 240), .5 * golpe(300, 60, 70, 60, .05)), .1 + .1 * i, .4) for i in range(3)]; g('tablero', x, .8)
for k, f in enumerate((587.33, 698.46)): x = V(.4); suma(x, mas(marimba(f, .3), .5 * marimba(2 * f, .2)), 0, .7); g(f'fila{k}', x, .4)
x = V(.6); suma(x, mas(tuba(130.81, .13), marimba(261.63, .2)), 0, .6); suma(x, mas(tuba(98, .22), marimba(196, .3)), .16, .8); suma(x, golpe(74, 110, 40, 20, .26), .16, .8); g('sinono', x, .65)
# el Brazo recoge: la corbata, el cierre de la maleta y sube de puntillas · ha salido del grupo
x = V(.5); d = .3; t = T(d); suma(x, banda(ruido(d), 400, 3000) * np.sin(np.pi * t / d), 0, .6); suma(x, ras(.03, 300, 2200, 110), .24, .5); g('corbata', x, .35)
x = V(.4); [suma(x, mas(metal(.06, [1900, 3400], [70, 100], [1, .5]), .6 * ras(.01, 1200, 8000, 280)), a, .8) for a in (0, .07)]; g('maleta', x, .5)
x = V(1.5); [suma(x, pizz(f, .22), .2 * i, .7) for i, f in enumerate((261.63, 293.66, 329.63, 349.23, 392, 440))]; g('sube', x, .4)
x = V(.9); suma(x, mas(golpe(110, 80, 46, 24, .2), .4 * ras(.02, 400, 3200, 150)), 0, .5); [suma(x, marimba(f, .4), a, .7) for f, a in ((392, 0), (523.25, .1), (659.26, .2))]; g('salido', x, .55)
# no, no, no (en pato) · se cae el letrero · ¡tachán! · se para la música
x = V(1.0); [suma(x, cuac(560 + 110 * rng.random(), .075), .012 * j + .125 * i, .28) for i in range(7) for j in range(2)]; g('cuac', x, .5)
x = V(.8); suma(x, metal(.1, [900, 1700], [40, 60], [1, .5]), 0, .5); suma(x, mas(golpe(82, 170, 40, 16, .36), ras(.05, 300, 5200, 60)), .02, 1.1); suma(x, metal(.4, [340, 610, 1130], [14, 20, 28], [1, .7, .5]), .03, .5); g('letrero', x, .85)
x = V(1.2); suma(x, golpe(62, 190, 38, 14, .4), 0, 1.0); suma(x, ras(.3, 3500, 13000, 11), 0, .5); [suma(x, clarin(f, .5, .8) * np.exp(-T(.5) * 5), .0, .3) for f in (523.25, 659.26, 783.99, 1046.5)]; [suma(x, ras(.02, 1200, 8000, 200), .03 + .4 * rng.random(), .3) for _ in range(12)]; g('tachan', x, .85)
x = V(.7); d = .5; t = T(d); suma(x, barre(330 * 2 ** (-2.6 * (t / d) ** 1.3)) * np.minimum(1, (d - t) * 6), 0, .6); suma(x, banda(ruido(d), 300, 2600) * np.exp(-t * 5), 0, .25); g('para', x, .5)
# asoma la corbata · «¿se puede?»: dos golpecitos y un carraspeo · se miran · otra vez las bolsas
x = V(1.1); d = .9; t = T(d); u = t / d; suma(x, np.sin(2 * np.pi * np.cumsum(880 * 2 ** (-.9 * u) * (1 + .012 * np.sin(2 * np.pi * 6 * t))) / 44100) * np.sin(np.pi * u) ** .6, 0, .35); g('asoma', x, .3)
x = V(.75); [suma(x, mas(golpe(230, 60, 60, 44, .07), .6 * ras(.01, 900, 5200, 240)), a, .7) for a in (0, .13)]; suma(x, banda(vocal(150, 165, .1), 100, 1900), .32, .7); suma(x, banda(vocal(190, 290, .17), 100, 2200), .44, .8); g('puede', x, .5)
x = V(.6); [suma(x, pizz(f, .2), a, .8) for f, a in ((311.13, 0), (293.66, .14), (261.63, .32))]; g('miran', x, .45)
x = V(.5); [suma(x, banda(ruido(.05), 900, 7000) * np.exp(-T(.05) * 40), .028 * i, .5) for i in range(9)]; g('bolsas', x, .4)
