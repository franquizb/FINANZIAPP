# Efectos propios (sintetizados) del Reel de las 330 nóminas → cache-voz/sfx-huc-*.wav
src = open('/tmp/claude-0/s/026694574786/scratchpad/gas/sfx.py', encoding='utf-8').read().split('# ——— el grito de la verde')[0].replace('sfx-gas-', 'sfx-huc-').replace('default_rng(73)', 'default_rng(330)')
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
# glup: la moneda entra y se la traga
x = V(.3); suma(x, tin(2900), 0, .5); d = .16; t = T(d); u = t / d; suma(x, barre(330 * 2 ** (-.9 * u + .9 * u ** 4)) * np.sin(np.pi * u) ** .7, .05, .9); g('glup', x, .6)
# catarata: solo agudos, para no pisar la voz
d = 1.9; x = V(d)
for i in range(150): a = (d - .25) * rng.random() ** .9; suma(x, tin(3600 + 3200 * rng.random(), .09), a, (.18 + .3 * rng.random()) * min(1, a / .15 + .3))
suma(x, banda(ruido(d), 5200, 11000) * np.sin(np.pi * T(d) / d) ** .5, 0, .16); g('catarata', x, .4)
# goma que se estira
d = 1.5; t = T(d); u = t / d; x = V(d); suma(x, barre(210 * 2 ** (1.5 * u) * (1 + .03 * np.sin(2 * np.pi * (7 + 9 * u) * t))) * (.35 + .65 * np.abs(np.sin(2 * np.pi * 3.1 * t))) * ent(t, .1) * sal(t, d, .12), 0, .4); suma(x, banda(np.sign(np.sin(2 * np.pi * np.cumsum(150 + 330 * u) / SR)), 900, 3600) * np.abs(np.sin(2 * np.pi * 3.1 * t)) ** 3, 0, .12); g('hincha', x, .4)
# hipo: sube y se corta
d = .13; t = T(d); u = t / d; x = V(.24); suma(x, voz(300 * 2 ** (1.15 * u ** 1.6), I_ if 'I_' in globals() else A_, d, .5, .3, .3) * ent(t, .006) * sal(t, d, .012), 0, .8); suma(x, barre(420 * 2 ** (1.2 * u)) * np.sin(np.pi * u) ** .5, 0, .5); suma(x, ras(.03, 600, 3000, 120), d - .01, .5); g('hipo', x, .6)
# lamparita (un chas de tela y el clic del cordón) · cartel que se planta
x = V(.35); suma(x, ras(.05, 700, 5200, 60), 0, .6); suma(x, golpe(180, 100, 50, 26, .16), 0, .5); suma(x, mas(ras(.008, 2000, 8000, 400), metal(.05, [2400, 3900], [90, 130], [1, .6])), .16, .7); g('lampara', x, .5)
x = V(.3); suma(x, metal(.16, [520, 870, 1390], [30, 42, 60], [1, .7, .4]), 0, .7); suma(x, golpe(200, 120, 52, 30, .14), 0, .6); suma(x, ras(.02, 700, 5600, 160), 0, .6); g('cartel', x, .5)
# auricular: dos golpes de baquelita
x = V(.45)
for a, v in ((0, 1), (.1, .55), (.17, .3)): suma(x, mas(metal(.09, [760, 1330, 2100], [44, 60, 84], [1, .6, .4]), .8 * golpe(210, 110, 54, 34, .12), .6 * ras(.015, 900, 6000, 190)), a, v)
g('auricular', x, .5)
# ¡plas!, la nota en la frente
x = V(.4); suma(x, ras(.05, 500, 7500, 70), 0, 1.1); suma(x, golpe(150, 170, 46, 20, .22), .004, .8); suma(x, banda(ruido(.2), 1500, 7000) * np.exp(-T(.2) * 18), .05, .25); g('plas', x, .7)
# paraguas que se clava
x = V(.3); suma(x, mas(ras(.02, 800, 6000, 150), .7 * metal(.12, [940, 1720, 2600], [36, 52, 76], [1, .6, .4])), 0, .8); suma(x, golpe(170, 110, 48, 28, .16), 0, .6); g('paraguas', x, .5)
# ronquido: aspira, silba
x = V(1.45); d = .62; t = T(d); u = t / d; suma(x, banda(np.sign(np.sin(2 * np.pi * np.cumsum(46 + 14 * u) / SR)) * (.6 + .4 * np.sin(2 * np.pi * 23 * t)), 90, 1500) * np.sin(np.pi * u) ** .7, 0, .5); d = .6; t = T(d); u = t / d; suma(x, np.sin(2 * np.pi * np.cumsum(1250 * 2 ** (-.7 * u)) / SR) * np.sin(np.pi * u) ** .8 * .22, .72, 1); suma(x, banda(ruido(d), 900, 4200) * np.sin(np.pi * u), .72, .1); g('ronca', x, .4)
# tres hojas del calendario
for k in range(3): x = V(.24); suma(x, banda(ruido(.13), 900 + 250 * k, 7000) * np.sin(np.pi * T(.13) / .13) ** .7, 0, .6); suma(x, ras(.02, 1200, 8000, 170), .11, .8); g(f'hoja{k}', x, .4)
# puerta y pasitos de zapato bueno
x = V(.7); d = .24; t = T(d); u = t / d; suma(x, banda(np.sign(np.sin(2 * np.pi * np.cumsum(210 + 180 * u + 40 * np.sin(2 * np.pi * 19 * t)) / SR)), 400, 3000) * np.sin(np.pi * u) ** .8, 0, .16)
for i in range(4): suma(x, mas(golpe(230, 90, 60, 44, .08), .7 * metal(.04, [1500, 2700], [90, 130], [1, .5])), .1 + .115 * i, .5)
g('entra', x, .4)
# el sobre, a la cara · gafas y corbata, con su golpe
x = V(.3); suma(x, banda(ruido(.1), 700, 6000) * np.sin(np.pi * T(.1) / .1), 0, .6); suma(x, mas(ras(.03, 700, 7000, 110), .5 * golpe(190, 120, 52, 30, .14)), .085, .9); g('sobre', x, .5)
x = V(.7); suma(x, golpe(74, 170, 38, 13, .36), 0, 1.0); suma(x, mas(ras(.012, 1800, 8500, 260), metal(.08, [2100, 3300, 4700], [60, 80, 110], [1, .6, .4])), 0, .7); suma(x, ras(.05, 400, 4600, 60), 0, .5); d = .16; t = T(d); suma(x, barre(340 * 2 ** (1.1 * t / d)) * np.sin(np.pi * t / d) ** .7, .12, .3); g('abogado', x, .75)
# mazo: ¡PUM! con peana y sala (tres, cada uno algo más grave)
for k, f in enumerate((66, 58, 52)): x = V(1.1); suma(x, golpe(f, 190, 36, 10.5, .5), 0, 1.25); suma(x, metal(.26, [410, 760, 1240, 1990], [22, 30, 42, 60], [1, .8, .5, .3]), 0, .7); suma(x, ras(.03, 600, 6500, 120), 0, .8); suma(x, banda(ruido(.7), 300, 2600) * np.exp(-T(.7) * 7) * ent(T(.7), .02), .03, .12); g(f'mazo{k}', x, .85)
# confeti: ¡pop! y papelitos; y al revés
x = V(.7); suma(x, golpe(240, 260, 60, 30, .12), 0, .8); suma(x, ras(.04, 900, 8000, 90), 0, .7)
for i in range(22): suma(x, ras(.02, 3500, 11000, 160), .05 + .55 * rng.random(), .12 + .16 * rng.random())
g('confeti', x, .5); g('confeti-r', x[::-1][int(.12 * SR):], .4)
# la nómina cae a plomo · seis ceros, cada vez más agudos y más temblones
x = V(.55); suma(x, golpe(86, 170, 40, 15, .32), 0, 1); suma(x, ras(.07, 500, 7000, 48), 0, .9); suma(x, banda(ruido(.3), 1200, 6500) * np.exp(-T(.3) * 12), .04, .3); g('nomina', x, .7)
x = V(.62)
for i in range(6): suma(x, tin(2400 * 2 ** (i / 6), .1), .083 * i, .5 + .06 * i)
g('ceros', x, .4)
# tablones de madera: ¡PLAF! · el de «delito», metálico
for k, f in enumerate((62, 56)): x = V(.9); suma(x, golpe(f, 170, 34, 11, .45), 0, 1.2); suma(x, metal(.2, [330, 610, 980, 1500], [24, 32, 44, 60], [1, .8, .5, .3]), 0, .8); suma(x, ras(.06, 400, 5600, 60), 0, .8); suma(x, mas(golpe(120, 60, 46, 30, .14), .5 * metal(.08, [420, 800], [50, 70], [1, .5])), .11, .4); g(f'tablon{k}', x, .8)
x = V(1.1); suma(x, golpe(50, 200, 34, 9.5, .5), 0, 1.3); suma(x, metal(.6, [392, 783, 1175, 1860, 2790], [8, 11, 15, 22, 34], [1, .8, .6, .35, .2]), 0, .55); suma(x, ras(.05, 500, 7000, 80), 0, .8); g('delito', x, .85)
# se desinfla: pedorreta que baja y zigzaguea, y se apaga con un silbidito
d = 1.42; t = T(d); u = t / d; am = .55 + .45 * np.sin(2 * np.pi * 1.9 * t * (1 + .5 * u)); f0 = (118 + 70 * np.sin(2 * np.pi * 2.0 * t) * (1 - .4 * u)) * 2 ** (.9 * u); x = V(1.6); suma(x, banda(np.sign(np.sin(2 * np.pi * np.cumsum(f0) / SR)) * (1 + .5 * np.sin(2 * np.pi * 31 * t)), 130, 3000) * am * ent(t, .02) * sal(t, d, .25), 0, .5); suma(x, banda(ruido(d), 1500, 8500) * am * ent(t, .02) * sal(t, d, .3), 0, .35); suma(x, np.sin(2 * np.pi * np.cumsum(900 * 2 ** (1.0 * u + .25 * np.sin(2 * np.pi * 2.0 * t))) / SR) * u ** 1.5 * sal(t, d, .12), 0, .16); g('desinfla', x, .6)
# aterriza en el plato: plof y loza
x = V(.8); suma(x, golpe(120, 170, 44, 18, .28), 0, 1); suma(x, metal(.45, [1180, 2090, 3170, 4480], [11, 15, 21, 30], [1, .7, .5, .3]), .005, .5); suma(x, ras(.04, 500, 5000, 80), 0, .6); suma(x, metal(.2, [1180, 2090, 3170], [22, 30, 40], [1, .6, .4]), .13, .28); suma(x, tin(2700), .2, .3); g('aterriza', x, .7)
# el dedo tiembla · la tecla y su pitido · hop, cubiertos arriba
x = V(1.0)
for i in range(13): suma(x, ras(.012, 1800, 7000, 240), .074 * i, .4 + .3 * rng.random())
g('tiembla', x, .25)
x = V(.5); suma(x, mas(ras(.014, 1400, 7500, 220), .8 * golpe(210, 110, 60, 36, .1)), 0, 1); t = T(.2); suma(x, (np.sin(2 * np.pi * 1318.5 * t) + .3 * np.sin(2 * np.pi * 2637 * t)) * ent(t, .005) * sal(t, .2, .05), .07, .5); g('tecla', x, .5)
x = V(.5); suma(x, metal(.3, [2350, 3520, 5270], [14, 20, 30], [1, .6, .4]), 0, .5); suma(x, metal(.3, [2790, 4180, 6100], [14, 20, 30], [1, .6, .4]), .1, .45); g('cubiertos', x, .35)
print(hechos)
