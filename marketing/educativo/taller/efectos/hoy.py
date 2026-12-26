# Efectos propios (sintetizados) del Reel del agujero → cache-voz/sfx-hoy-*.wav
src = open('/tmp/claude-0/s/026694574786/scratchpad/ecce/sfx.py', encoding='utf-8').read().split('# el disparo de una cámara')[0].replace("'sfx-pin-'", "'sfx-hoy-'").replace('default_rng(1931)', 'default_rng(3607)')
exec(src)
def silbido(notas, v=.3):   # silbar con disimulo: seno con vibrato y un poco de aire
    n = sum(d for _, d in notas); x = V(n + .1); a = 0
    for f, d in notas:
        t = T(d); y = np.sin(2 * np.pi * np.cumsum(f * (1 + .012 * np.sin(2 * np.pi * 6 * t)) * np.ones(len(t))) / 44100) if f else np.zeros(len(t)); suma(x, (y + .05 * banda(ruido(d), f - 200, f + 200) if f else y) * ent(t, .02) * sal(t, d, .03), a, v); a += d
    return x
def olfatea(d=.17): t = T(d); u = t / d; return banda(ruido(d), 700, 4200) * np.sin(np.pi * u ** .7) ** 1.2 * (.7 + .3 * np.sin(2 * np.pi * 45 * t))
# el atraco: dos notas graves que esperan
x = V(1.1); [suma(x, piano(f, 1.0, .7), a, .5) for f, a in ((98, 0), (103.8, .3))]; g('duelo', x, .45)
# ¡pfff!, la pasta
x = V(.7); d = .5; t = T(d); suma(x, banda(ruido(d), 500, 7000) * np.exp(-t * 7) * ent(t, .01), 0, .9); suma(x, barre(180 * 2 ** (-.7 * t / d)) * np.exp(-t * 12), 0, .5); [suma(x, gota(300 + 300 * rng.random(), .07), .12 + .4 * rng.random(), .3) for _ in range(7)]; g('pfff', x, .5)
# la tarjeta que alisa · el estornudo y sus pompas
x = V(.6); d = .46; t = T(d); suma(x, banda(ruido(d), 1500, 7500) * np.sin(np.pi * t / d) ** .6 * (.6 + .4 * np.sin(2 * np.pi * 60 * t)), 0, .7); g('raspa', x, .35)
x = V(.5); suma(x, banda(ruido(.12), 900, 3800) * np.sin(np.pi * T(.12) / .12), 0, .4); d = .26; t = T(d); suma(x, banda(ruido(d), 600, 8000) * np.exp(-t * 15), .12, 1.0); suma(x, barre(420 * 2 ** (-1.1 * t / d)) * np.exp(-t * 14), .12, .5); g('achis', x, .5)
x = V(.8); [suma(x, gota(520 + 160 * i + 200 * rng.random(), .09), .09 * i, .5) for i in range(7)]; g('pompas', x, .35)
# las llaves · un paso · la puerta
x = V(.75)
for i in range(13): suma(x, tin(2700 + 2600 * rng.random(), .1), .6 * (i / 13) + .03 * rng.random(), .3 + .3 * rng.random())
g('llaves', x, .4)
x = V(.3); suma(x, golpe(82, 60, 40, 24, .18), 0, 1.0); suma(x, ras(.02, 300, 2600, 140), 0, .5); g('paso', x, .5)
x = V(.5); suma(x, mas(metal(.09, [620, 1180, 2100], [44, 60, 90], [1, .7, .4]), .8 * ras(.02, 700, 6500, 170)), 0, 1.0); suma(x, golpe(96, 130, 44, 20, .22), .02, .9); g('puerta', x, .75)
# olfatea: snif, snif
x = V(.5); suma(x, olfatea(), 0, .6); suma(x, olfatea(.14), .22, .7); g('snif', x, .4)
# ¡plaf!, el calendario · la planta que se arrastra · silbando con disimulo
x = V(.45); suma(x, ras(.05, 400, 6500, 62), 0, 1.0); suma(x, golpe(120, 150, 44, 22, .22), 0, 1.0); suma(x, ras(.03, 1500, 7000, 120), .09, .3); g('plaf', x, .8)
x = V(.45); d = .3; t = T(d); suma(x, banda(ruido(d), 200, 1600) * np.sin(np.pi * t / d) ** .7, 0, .7); [suma(x, ras(.03, 1800, 8000, 90), .1 + .07 * i, .25) for i in range(4)]; g('planta', x, .4)
g('silba', silbido([(1318.5, .13), (1568, .13), (1318.5, .13), (0, .04), (1174.7, .22)]), .35)
# a la caja: el tubo que protesta y las solapas
x = V(.6); d = .4; t = T(d); suma(x, banda(ruido(d), 500, 3000) * np.sin(np.pi * t / d) ** .7, 0, .5); suma(x, barre(520 * 2 ** (-.9 * t / d) * (1 + .06 * np.sin(2 * np.pi * 14 * t))) * np.sin(np.pi * t / d) ** .6, 0, .3); g('mete', x, .4)
x = V(.4); suma(x, mas(ras(.03, 250, 3200, 90), golpe(130, 90, 46, 26, .16)), 0, 1.0); suma(x, ras(.02, 400, 3600, 130), .055, .5); g('caja', x, .65)
# ¡pum!, el mazo · escupe la pasta · el marco · tachán
x = V(1.0); suma(x, golpe(60, 190, 36, 11, .5), 0, 1.25); suma(x, metal(.22, [420, 760, 1240, 1980], [22, 30, 42, 60], [1, .8, .5, .3]), 0, .7); suma(x, ras(.03, 600, 6500, 120), 0, .8); g('mazo', x, .85)
x = V(.5); suma(x, gota(300, .1), 0, .9); d = .3; t = T(d); suma(x, banda(ruido(d), 700, 6500) * np.exp(-t * 11), .02, .7); g('escupe', x, .5)
x = V(1.0); suma(x, metal(.8, [784, 1568, 2350], [6, 9, 14], [1, .6, .4]), .02, .5); suma(x, golpe(110, 80, 44, 24, .16), 0, .9); g('marco', x, .55)
x = V(1.0); [suma(x, ding(f, .6, 6), .05 * i, .35) for i, f in enumerate((523.3, 659.3, 784, 1046.5))]; g('tachan', x, .4)
# «¿y yo?»: voz de boquete, dos notas que preguntan · «tú no»: dos que contestan
def vocal(f0, f1, d, v=.5): t = T(d); u = t / d; f = f0 + (f1 - f0) * u; y = barre(f); return (y + .6 * barre(2 * f) + .4 * barre(3 * f) + .2 * barre(4 * f)) * np.sin(np.pi * u) ** .5 * v
x = V(.4); suma(x, banda(vocal(150, 160, .09), 100, 1800), 0, .7); suma(x, banda(vocal(170, 270, .15), 100, 2000), .1, .9); g('yo', x, .55)
x = V(.45); suma(x, banda(vocal(330, 320, .1), 150, 2600), 0, .7); suma(x, banda(vocal(300, 230, .2), 150, 2600), .13, .8); g('no', x, .5)
# el papel se posa · se coloca las gafas · dos bolis: clic, clic · las firmas · lo que se apunta · visto
x = V(.5); suma(x, banda(ruido(.18), 700, 6500) * np.sin(np.pi * T(.18) / .18), 0, .5); suma(x, mas(ras(.03, 400, 3800, 100), .6 * golpe(170, 70, 48, 30, .12)), .14, .9); g('papel', x, .45)
g('gafas', np.concatenate([tin(2900, .2), V(.1)]), .3)
x = V(.35); [suma(x, mas(metal(.05, [2300, 3900], [90, 130], [1, .5]), .6 * ras(.006, 2000, 9000, 400)), a, .8) for a in (0, .06, .1)]; g('clics', x, .5)
def pluma(d, n):
    x = V(d + .05)
    for i in range(n): b = .02 + .7 * d / n; suma(x, banda(ruido(b), 2600, 8500) * np.sin(np.pi * T(b) / b) ** .6, i * d / n, .4 + .4 * rng.random())
    return x
g('firma', pluma(.72, 11), .3); g('escribe', pluma(.46, 8), .3)
x = V(.7); suma(x, ding(1318.5, .4, 9), 0, .5); suma(x, ding(1975.5, .5, 8), .08, .45); g('visto', x, .45)
# los forros por fuera · el tubo que se le cae · colorada
x = V(.4); [suma(x, banda(ruido(.09), 400, 3200) * np.sin(np.pi * T(.09) / .09), a, .6) for a in (0, .11)]; g('forros', x, .35)
x = V(.6)
for a, v in ((0, 1), (.13, .5), (.21, .26)): suma(x, mas(golpe(210, 90, 60, 34, .1), .8 * ras(.018, 500, 5200, 150), .3 * metal(.05, [1200, 2050], [80, 110], [1, .5])), a, v)
g('tubo', x, .7)
x = V(.6); d = .45; t = T(d); suma(x, barre(300 * 2 ** (1.0 * t / d)) * np.sin(np.pi * t / d) ** .7, 0, .5); g('colorada', x, .35)
# «lo dejaste bien» · la lupa
x = V(1.2); [suma(x, ding(f, .9, 5), a, .45) for f, a in ((1046.5, 0), (1318.5, .07), (1568, .14))]; g('bien', x, .5)
x = V(.7); d = .5; t = T(d); suma(x, np.sin(2 * np.pi * (880 + 90 * np.sin(2 * np.pi * 5 * t)) * t) * np.sin(np.pi * t / d) ** .8, 0, .3); g('lupa', x, .3)
# pasan los días · ¡un mes! · sin pagar · ¡pam!
x = V(.72)
for i in range(22): suma(x, mas(ding(1400 + 22 * i, .03, 90), .4 * ras(.006, 2500, 9000, 400)), .66 * i / 22, .35)
g('dias', x, .3)
x = V(.6); d = .16; t = T(d); [suma(x, np.sign(np.sin(2 * np.pi * f * t)) * np.exp(-t * 6) * sal(t, d, .03), a, .3) for f, a in ((233.1, 0), (185, .12))]; g('sinpagar', banda(x, 120, 3200), .5)
x = V(.7); suma(x, ras(.04, 500, 9000, 70), 0, 1.1); suma(x, golpe(90, 240, 46, 17, .28), 0, 1.0); suma(x, banda(ruido(.45), 300, 3000) * np.exp(-T(.45) * 9), .02, .4); g('pam', x, .8)
# el caracol, que se estira · ocho céntimos: una moneda y ya · bosteza el estadio
x = V(2.4)
for i in range(5): d = .3; t = T(d); suma(x, banda(ruido(d), 260, 1500) * np.sin(np.pi * t / d) * (.6 + .4 * np.sin(2 * np.pi * 24 * t)), .46 * i, .5)
g('caracol', x, .3)
x = V(.8); suma(x, golpe(64, 170, 38, 14, .4), 0, 1.1); suma(x, metal(.6, [2489, 3951, 5588], [7, 11, 17], [1, .6, .35]), .01, .6); suma(x, ras(.02, 900, 7000, 150), 0, .5); g('centimos', x, .75)
x = V(1.6)
for v in range(6):
    f = 150 * 2 ** (rng.random() * .9); d = .9 + .3 * rng.random(); t = T(d); u = t / d; suma(x, (barre(f * (1 + .25 * np.sin(np.pi * u ** .6) - .25 * u)) + .5 * barre(2 * f * (1 + .25 * np.sin(np.pi * u ** .6) - .25 * u))) * np.sin(np.pi * u) ** .8, .08 * v, .14)
g('bostezo', banda(x, 120, 1700), .35)
# la hoja sube · y lista
x = V(.6); suma(x, banda(ruido(.26), 500, 5200) * np.sin(np.pi * T(.26) / .26), 0, .5); suma(x, mas(ras(.03, 400, 4000, 100), golpe(140, 80, 46, 26, .16)), .2, .9); g('hoja', x, .55)
for k, f in enumerate((587.3, 659.3, 740, 880)): x = V(.35); suma(x, ding(f, .25, 14), 0, .6); suma(x, ras(.01, 1500, 7000, 240), 0, .3); g(f'fila{k}', x, .4)
x = V(1.1); [suma(x, piano(f, 1.0, .5), a, .5) for f, a in ((440, 0), (554.4, .06), (659.3, .12))]; g('listo', x, .45)
# el taladro · ¡toc!, un agujero nuevo · «hola» · el tubo que se gira · el tapón
x = V(1.75); d = 1.65; t = T(d); y = barre(128 * (1 + .03 * np.sin(2 * np.pi * 3 * t))); suma(x, banda(np.sign(y) * .5 + ruido(d) * .5, 180, 3400) * (.75 + .25 * np.sin(2 * np.pi * 31 * t)) * ent(t, .08) * sal(t, d, .06), 0, .6); g('taladro', x, .4)
x = V(.5); suma(x, gota(420, .1), 0, 1.0); suma(x, golpe(150, 170, 50, 26, .16), 0, .9); suma(x, ras(.02, 700, 6500, 150), 0, .6); [suma(x, ras(.012, 1800, 8000, 240), .06 + .2 * rng.random(), .14) for _ in range(8)]; g('toc', x, .75)
x = V(.35); suma(x, banda(vocal(520, 560, .08), 300, 3600), 0, .6); suma(x, banda(vocal(700, 640, .11), 300, 3600), .09, .7); g('hola', x, .4)
x = V(1.0); d = .85; t = T(d); suma(x, banda(ruido(d), 300, 1500) * np.sin(np.pi * t / d) ** .8 * (.5 + .5 * np.sin(2 * np.pi * 13 * t)), 0, .5); suma(x, barre(150 * 2 ** (.5 * t / d)) * np.sin(np.pi * t / d), 0, .3); g('gira', x, .4)
x = V(.4); suma(x, gota(620, .09), 0, 1.0); suma(x, ras(.012, 900, 7000, 220), 0, .6); suma(x, golpe(230, 120, 60, 36, .08), 0, .5); g('tapon', x, .6)
