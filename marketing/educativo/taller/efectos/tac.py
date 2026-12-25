# Efectos propios (sintetizados) del Reel del taco → cache-voz/sfx-tac-*.wav
src = open('/tmp/claude-0/s/026694574786/scratchpad/gas/sfx.py', encoding='utf-8').read().split('# ——— el grito de la verde')[0].replace('sfx-gas-', 'sfx-tac-').replace('default_rng(73)', 'default_rng(909)')
exec(src)
ent = lambda t, a=.004: np.minimum(1, t / a)
sal = lambda t, d, b=.03: np.minimum(1, np.maximum(0, d - t) / b)
def golpe(f=58, sube=150, cae=30, largo=11, d=.4): t = T(d); return barre(f + sube * np.exp(-t * cae)) * np.exp(-t * largo)
def ras(d, lo, hi, cae): return banda(ruido(d), lo, hi) * np.exp(-T(d) * cae)
# arrancar la hoja: fibras que saltan cada vez más deprisa y un ¡ras! agudo
def arranca(d, k):
    x = V(d + .1); t = T(d); u = t / d; suma(x, banda(ruido(d), 2600 * k, 12500) * (u ** 1.3) * sal(t, d, .02), 0, .8); n = 46
    for i in range(n): a = d * (1 - (1 - i / n) ** .7); suma(x, ras(.012, 1800 * k, 13000, 330), a, rng.uniform(.4, 1.1) * (.4 + .6 * i / n))
    suma(x, ras(.07, 3000, 15000, 60), d - .02, .9); return x
g('ras', arranca(.24, 1), .75); g('ras2', arranca(.18, 1.25), .75)
# guiño: dos campanitas
x = V(.5); suma(x, metal(.4, [2349, 4698], [11, 16], [1, .4]), 0, .8); suma(x, metal(.4, [3136, 6272], [11, 16], [1, .4]), .075, .8); g('guino', x, .6)
# teclado de juguete
x = V(1.2)
for i in range(17): suma(x, metal(.03, [2600 + 300 * rng.random(), 4100], [150, 190], [1, .5]) + .7 * ras(.03, 1500, 9000, 170), .062 * i + .014 * rng.random(), rng.uniform(.5, 1))
g('teclas', x, .6)
# burbujas de respuesta: tres notas que caen de desgana
for i, f0 in enumerate((620, 520, 430)): d = .22; t = T(d); f = f0 * (1 + .5 * np.exp(-t * 34)); x = V(.4); suma(x, (barre(f) + .3 * barre(2 * f)) * np.exp(-t * 17) * ent(t, .003), 0, 1); suma(x, ras(.012, 1500, 9000, 260), 0, .5); g(f'burbuja{i + 1}', x, .7)
# ojos en blanco · alivio · chirrido de la carpeta · polilla
d = .5; t = T(d); u = t / d; g('ojos', barre(330 + 260 * np.sin(np.pi * u)) * np.sin(np.pi * u) ** .7 * (1 + .25 * np.sin(2 * np.pi * 13 * t)), .6)
d = .6; t = T(d); u = t / d; g('alivio', banda(ruido(d), 500, 3200) * np.sin(np.pi * u ** .6) ** 1.4 * sal(t, d, .1), .5)
d = .34; t = T(d); f = 900 + 420 * t / d + 60 * np.sin(2 * np.pi * 27 * t); g('chirria', sum(np.sin(2 * np.pi * np.cumsum(f * h) / SR) / h for h in (1, 2, 3)) * (.4 + .6 * np.abs(np.sin(2 * np.pi * 14 * t))) * np.sin(np.pi * t / d), .5)
d = .9; t = T(d); g('polilla', banda(ruido(d), 900, 6500) * (.5 + .5 * np.sin(2 * np.pi * 21 * t)) ** 3 * np.sin(np.pi * np.minimum(1, t / d * 1.05)) ** .6, .5)
# fajo que aterriza · el reloj que baja · toquecito en el hombro
x = V(.3); suma(x, golpe(120, 120, 50, 26, .2), 0, 1); suma(x, ras(.07, 900, 7000, 60), 0, .7); suma(x, ras(.03, 2500, 12000, 120), .035, .5); g('fajo', x, .7)
d = .2; t = T(d); x = V(.32); suma(x, barre(780 - 330 * t / d) * np.exp(-t * 12) * ent(t, .003), 0, .8); suma(x, metal(.05, [2900, 4300], [90, 120], [1, .6]), 0, .5); g('baja', x, .6)
x = V(.5)
for a in (0, .17, .34): suma(x, golpe(210, 90, 60, 40, .1), a, 1); suma(x, ras(.02, 500, 4000, 150), a, .5)
g('toque', x, .6)
# ¡CLIN! de caja registradora con timbre
x = V(1.3); suma(x, metal(.05, [1900, 3300], [80, 110], [1, .7]), 0, .5); suma(x, metal(1.2, [2093, 4186, 5587, 7040], [4.2, 6, 8, 11], [1, .6, .4, .3]) * ent(T(1.2), .002), .03, .9); suma(x, golpe(90, 160, 40, 18, .25), 0, .7); g('clin', x, .8)
# tirita · sorpresa · cajón · plancha con vapor
x = V(.34); suma(x, ras(.09, 1600, 11000, 34)[::-1], 0, .5); suma(x, golpe(190, 200, 60, 30, .16), .09, .9); suma(x, ras(.03, 700, 7000, 100), .09, .9); g('tirita', x, .7)
d = .4; t = T(d); u = t / d; g('sorpresa', voz(430 + 420 * u ** .5, A_, d, .3, .8) * ent(t, .01) * np.exp(-t * 4) * sal(t, d, .08), .6)
d = .34; t = T(d); u = t / d; x = V(.6); suma(x, banda(ruido(d), 180, 1700) * (.6 + .4 * np.sin(2 * np.pi * 33 * t)) * np.sin(np.pi * u) ** .5, 0, .8); suma(x, golpe(95, 90, 30, 18, .3), d - .02, 1.1); suma(x, metal(.2, [1230, 2310], [24, 34], [1, .5]), d, .3); g('cajon', x, .7)
d = .6; t = T(d); g('plancha', banda(ruido(d), 3800, 14000) * np.minimum(1, t / .05) * np.exp(-t * 5), .5)
print(hechos)
