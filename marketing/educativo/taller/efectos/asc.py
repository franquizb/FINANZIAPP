# Efectos propios (sintetizados) del Reel del ascensor → cache-voz/sfx-asc-*.wav
src = open('/tmp/claude-0/s/026694574786/scratchpad/gas/sfx.py', encoding='utf-8').read().split('# ——— el grito de la verde')[0].replace('sfx-gas-', 'sfx-asc-').replace('default_rng(73)', 'default_rng(1177)')
exec(src)
ent = lambda t, a=.004: np.minimum(1, t / a)
sal = lambda t, d, b=.03: np.minimum(1, np.maximum(0, d - t) / b)
def golpe(f=58, sube=150, cae=30, largo=11, d=.4): t = T(d); return barre(f + sube * np.exp(-t * cae)) * np.exp(-t * largo)
def ras(d, lo, hi, cae): return banda(ruido(d), lo, hi) * np.exp(-T(d) * cae)
def mas(*xs):
    r = np.zeros(max(len(x) for x in xs))
    for x in xs: r[:len(x)] += x
    return r
# puertas que tiemblan
x = V(.42)
for i in range(15): suma(x, mas(metal(.05, [1500 + 260 * rng.random(), 2700, 4100], [70, 95, 130], [1, .5, .3]), .5 * ras(.03, 900, 6000, 130)), .026 * i, .5 + .5 * rng.random())
g('tiembla', x * sal(T(.42), .42, .12), .5)
# la caída: silbido, viento y un «¡aaah!» de señorito
d = .72; t = T(d); u = t / d; x = V(.8); suma(x, voz(620 * 2 ** (.35 * np.sin(np.pi * np.minimum(1, u * 1.4))) * (1 - .22 * u) * (1 + .04 * np.sin(2 * np.pi * 9 * t)), A_, d, .2, .75, .1) * ent(t, .03) * sal(t, d, .05), 0, .6); suma(x, banda(ruido(d), 500, 5000) * (.2 + .8 * u) * sal(t, d, .03), 0, .3); suma(x, barre(1500 * 2 ** (-1.6 * u)) * ent(t, .03) * sal(t, d, .05), 0, .22); g('cae', x, .7)
# frenazo: chapa, muelle y rebote
x = V(1.1); suma(x, golpe(48, 190, 34, 9, .5), 0, 1.1); suma(x, metal(.5, [212, 365, 587, 911], [7, 9, 12, 16], [1, .8, .6, .4]), 0, .5); suma(x, ras(.12, 500, 7000, 30), 0, .7); d = .8; t = T(d); suma(x, barre(150 + 85 * np.sin(2 * np.pi * 7.5 * t) * np.exp(-t * 3)) * np.exp(-t * 4.5), .06, .5); g('frenazo', x, .8)
# campanita de llegada, y la de cada mazazo (sube de tono)
def ding(f, d=1.0, c=4.5): t = T(d); return (np.sin(2 * np.pi * f * t) * np.exp(-t * c) + .4 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t * c * 2.4) + .2 * np.sin(2 * np.pi * 5.4 * f * t) * np.exp(-t * c * 5)) * ent(t, .0015) * sal(t, d, .05)
g('ding', eco(ding(1318.5), .3, .15), .5)
for i, f in enumerate((784, 987.8, 1174.7)):
    x = V(.9); suma(x, golpe(70, 230, 44, 15, .34), 0, 1.1); suma(x, ras(.05, 700, 6500, 60), 0, .8); d = .26; t = T(d); suma(x, barre(260 * 2 ** (1.3 * t / d)) * np.sin(np.pi * t / d) ** .6, .03, .28); suma(x, ding(f, .6, 7), .24, .5); g(f'mazo{i}', x, .8)
# los tres SÍ
for i, f in enumerate((587.3, 740, 880)): x = V(.5); suma(x, golpe(90, 150, 40, 18, .25), 0, .9); suma(x, ding(f, .45, 9), .0, .7); g(f'si{i}', x, .7)
# el palo que se estira, a carracas
x = V(.62)
for i in range(22): a = .56 * (i / 22) ** .8; suma(x, mas(metal(.03, [900 + 60 * i, 1900 + 90 * i], [110, 150], [1, .6]), .6 * ras(.018, 1200, 8000, 190)), a, .5 + .02 * i)
g('palo', x, .55)
# rotulador: cuatro pasadas con chirrido
for i in range(4): d = .5; t = T(d); u = t / d; x = banda(ruido(d), 1800, 7500) * np.sin(np.pi * u) ** .6 * .5 + .16 * barre(1500 + 260 * i + 170 * np.sin(2 * np.pi * 5 * t)) * np.sin(np.pi * u) ** 1.5; g(f'rotula{i}', x, .4)
# faro que se enciende · bocinita dormida · freno de mano que suspira
x = V(.3); suma(x, ras(.02, 1500, 9000, 200), 0, .7); suma(x, ding(1568, .25, 16), .015, .4); g('faro', x, .4)
d = .34; t = T(d); y = sum(np.sign(np.sin(2 * np.pi * np.cumsum(f * (1 + .1 * t / d)) / SR)) for f in (330, 415)); g('mec', banda(y, 300, 2600) * ent(t, .02) * sal(t, d, .06), .4)
for i in range(3): d = .42; t = T(d); u = t / d; x = V(.5); suma(x, banda(ruido(d), 900 - 120 * i, 5200 - 500 * i) * np.sin(np.pi * u ** .5) ** 1.3, 0, .9); suma(x, golpe(120 - 14 * i, 60, 40, 26, .16), 0, .5); g(f'freno{i}', x, .45)
# bailecito de la puerta: palmadas y silbidito
x = V(1.2)
for a in (0, .19, .29, .48, .57, .76, .86): suma(x, ras(.03, 900, 6500, 90), a, .7)
for a, f in ((0, 1046), (.19, 1318), (.29, 1568), (.48, 1318), (.57, 1568), (.76, 1760), (.86, 2093)): t = T(.13); suma(x, np.sin(2 * np.pi * f * t + 3 * np.sin(2 * np.pi * 6 * t)) * np.sin(np.pi * t / .13) ** .7, a, .35)
g('baile', x, .5)
# ojo enorme tras la lupa · lupa que encuentra
d = .26; t = T(d); g('ojo', barre(240 + 520 * (t / d) ** 1.6) * np.sin(np.pi * t / d) ** .6 + .3 * ras(d, 400, 2500, 14), .5)
# trampilla: chasquido, caída larga y ¡pof! lejano
x = V(1.35); suma(x, metal(.12, [700, 1330, 2100], [30, 40, 60], [1, .7, .4]), 0, .7); suma(x, golpe(110, 170, 50, 20, .2), 0, .9); d = .72; t = T(d); u = t / d; suma(x, barre(1400 * 2 ** (-2.1 * u)) * ent(t, .02) * sal(t, d, .1) * (1 - .6 * u), .08, .45); suma(x, golpe(62, 60, 26, 13, .35), .9, .4); suma(x, ras(.12, 200, 1800, 30), .9, .2); g('trampilla', x, .7)
# avisos del grupo (propios): cinco burbujas cada vez más nerviosas
for i, f0 in enumerate((520, 580, 650, 740, 860)): d = .16; t = T(d); f = f0 * (1 + .6 * np.exp(-t * 40)); x = V(.24); suma(x, (barre(f) + .3 * barre(2 * f)) * np.exp(-t * 22) * ent(t, .002), 0, 1); suma(x, ding(f0 * 2, .2, 18), .03, .25); g(f'aviso{i}', x, .5)
# goma del antifaz · tapón
x = V(.4); d = .16; t = T(d); suma(x, barre(300 + 500 * (t / d) ** 2) * (t / d), 0, .3); suma(x, ras(.05, 900, 8000, 70), d, 1); suma(x, golpe(200, 120, 50, 26, .2), d, .7); g('goma', x, .55)
x = V(.22); t = T(.2); suma(x, barre(380 * 2 ** (-.9 * t / .2)) * np.exp(-t * 26), 0, 1); suma(x, ras(.02, 700, 5000, 160), 0, .5); g('tapon', x, .5)
# la nota: ¡paf! y papel
x = V(.36); suma(x, ras(.07, 700, 8000, 46), 0, 1); suma(x, golpe(150, 120, 50, 24, .2), 0, .8); suma(x, ras(.1, 2500, 9000, 34), .08, .3); g('paf', x, .7)
print(hechos)
