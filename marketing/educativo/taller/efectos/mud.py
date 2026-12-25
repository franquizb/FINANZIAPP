# Efectos propios (sintetizados) del Reel del alquiler → cache-voz/sfx-mud-*.wav
src = open('/tmp/claude-0/s/026694574786/scratchpad/gas/sfx.py', encoding='utf-8').read().split('# ——— el grito de la verde')[0].replace('sfx-gas-', 'sfx-mud-').replace('default_rng(73)', 'default_rng(2901)')
exec(src)
ent = lambda t, a=.004: np.minimum(1, t / a)
sal = lambda t, d, b=.03: np.minimum(1, np.maximum(0, d - t) / b)
def golpe(f=58, sube=150, cae=30, largo=11, d=.4): t = T(d); return barre(f + sube * np.exp(-t * cae)) * np.exp(-t * largo)
def ras(d, lo, hi, cae): return banda(ruido(d), lo, hi) * np.exp(-T(d) * cae)
def cruje(d, f0, f1, dens, lo=350, hi=4200):   # madera que cruje: golpecitos secos cada vez más juntos
    x = V(d + .06); p = 0.
    while p < d:
        u = p / d; f = f0 + (f1 - f0) * u; suma(x, metal(.03, [f, f * 2.31, f * 3.7], [95, 130, 170], [1, .6, .35]) + .5 * ras(.03, lo, hi, 150), p, (.35 + .65 * np.sin(np.pi * u)) * rng.uniform(.6, 1)); p += (1 / dens) * (1.35 - .8 * np.sin(np.pi * u)) * rng.uniform(.75, 1.25)
    return x
# ——— el tirón: cruje el marco y gime la pana
d = .27; t = T(d); x = V(.34); suma(x, cruje(d, 260, 420, 62), 0, .9); suma(x, golpe(86, 60, 26, 13, .26), .06, .9); suma(x, banda(ruido(d), 180, 900) * np.sin(np.pi * t / d) ** 1.5, 0, .22); g('tiron', x, .7)
# ——— brazos de goma: chirrido que sube y se tensa
d = .4; t = T(d); u = t / d; f = 240 + 620 * u ** 2.2; y = sum(np.sin(2 * np.pi * np.cumsum(f * h * (1 + .018 * np.sin(2 * np.pi * (26 + 40 * u) * t))) / SR + h) / h ** 1.2 for h in (1, 2, 3, 4, 5)); g('goma', (y * .5 + .2 * banda(ruido(d), 1500, 7000) * u) * ent(t, .03) * (.35 + .65 * u) * sal(t, d, .006), .7)
# ——— ¡TWANG!: latigazo y muelle que tiembla
x = V(.75); suma(x, ras(.05, 1800, 14000, 70), 0, 1.0); d = .7; t = T(d); f = 118 + 210 * np.exp(-t * 16); y = np.sin(2 * np.pi * np.cumsum(f * (1 + .16 * np.exp(-t * 5) * np.sin(2 * np.pi * 21 * t))) / SR) + .45 * np.sin(2 * np.pi * np.cumsum(2.02 * f * (1 + .2 * np.exp(-t * 5) * np.sin(2 * np.pi * 21 * t))) / SR); suma(x, y * np.exp(-t * 5.2) * ent(t, .002), .004, .85); suma(x, golpe(70, 160, 30, 12, .35), 0, .8); g('twang', x, .85)
# ——— rebobinado: la cinta corre (gorjeo agudo cada vez más rápido) y los cabezales zumban por abajo
def cinta(d, r0, r1, f0, f1, vol=1):
    x = V(d + .1); p = 0.; i = 0
    while p < d - .02:
        u = p / d; l = 1 / (r0 + (r1 - r0) * u); f = (f0 + (f1 - f0) * u) * rng.uniform(.72, 1.38); q = T(min(l * .92, .09)); v = q / q[-1]; suma(x, np.sin(2 * np.pi * np.cumsum(f * (1.35 - .6 * v)) / SR) * np.sin(np.pi * v) ** .7 * rng.uniform(.4, 1), p, vol); p += l; i += 1
    t = T(d); suma(x, banda(ruido(d), 5200, 13000) * (.25 + .5 * (t / d)) * (1 + .5 * np.sin(2 * np.pi * np.cumsum(9 + 20 * t / d) / SR)), 0, .16); suma(x, np.sin(2 * np.pi * np.cumsum(70 + 85 * t / d) / SR) * ent(t, .05), 0, .3)
    return x * np.concatenate([ent(T(d), .02) * sal(T(d), d, .02), np.zeros(len(x) - len(t))])
g('rebobina', cinta(1.95, 17, 34, 3600, 6200), .6)
g('avanza', cinta(.97, 26, 44, 4200, 7600), .6)
# ——— libros que se colocan solos: 26 toquecitos que van subiendo
x = V(.95)
for i in range(26): a = .78 * i / 25; suma(x, ras(.03, 2200 + 60 * i, 11000, 130), a, .7 * rng.uniform(.6, 1)); suma(x, golpe(150 + 5 * i, 60, 60, 60, .06), a, .35)
g('libros', x, .55)
# ——— cuadro que se cuelga
x = V(.2); suma(x, golpe(210, 160, 60, 34, .16), 0, 1); suma(x, ras(.02, 1500, 8000, 190), 0, .5); g('cuadro', x, .7)
# ——— el contrato se estira: un tono, y luego otro más alto, con campanita al llegar
for k, b in ((1, 1.0), (2, 1.26)):
    d = .3; t = T(d); u = t / d; f = b * (190 + 330 * u ** 1.4); x = V(.95); y = np.sin(2 * np.pi * np.cumsum(f * (1 + .03 * np.sin(2 * np.pi * 24 * t))) / SR) + .3 * np.sin(2 * np.pi * np.cumsum(2 * f) / SR); suma(x, y * np.sin(np.pi * np.minimum(1, u * 1.02)) ** .5, 0, .7); suma(x, metal(.6, [2093 * b, 4186 * b, 5274 * b], [8, 12, 15], [1, .4, .3]) * ent(T(.6), .002), .25, .5); g(f'estira{k}', x, .6)
# ——— llave: giro y ¡clac!
x = V(.34); suma(x, metal(.05, [3100, 4700], [90, 110], [1, .6]), 0, .35); suma(x, metal(.05, [3500, 5200], [90, 110], [1, .6]), .045, .35); suma(x, golpe(120, 260, 60, 26, .2), .1, 1.2); suma(x, metal(.12, [1450, 2980, 4630], [42, 55, 70], [1, .7, .5]), .1, .7); suma(x, ras(.03, 1500, 12000, 120), .1, .8); g('clac', x, .9)
# ——— platillo de la balanza
x = V(.7); suma(x, golpe(74, 90, 28, 12, .35), 0, 1.3); suma(x, metal(.65, [311, 742, 1290, 2110], [7, 9, 13, 18], [.5, .35, .2, .12]) * ent(T(.65), .002), 0, .7); g('plato', x, .7)
# ——— el recibo crece: tres silbidos, cada uno más alto, con moneda
for k in (1, 2, 3):
    d = .2; t = T(d); u = t / d; f = (330 + 110 * k) * (1 + .7 * u); x = V(.6); suma(x, (np.sin(2 * np.pi * np.cumsum(f) / SR) + .25 * np.sin(2 * np.pi * np.cumsum(3 * f) / SR)) * np.sin(np.pi * u) ** .6, 0, .7); suma(x, metal(.4, [3520 * 2 ** (k / 12), 5280 * 2 ** (k / 12)], [13, 17], [1, .6]) * ent(T(.4), .001), .17, .4); g(f'sube{k}', x, .55)
# ——— el tope: placa pesada y papel que se arruga por abajo
x = V(.7); suma(x, golpe(52, 230, 34, 9, .55), 0, 1.6); suma(x, ras(.05, 120, 900, 60), 0, .7); d = .4; t = T(d); suma(x, np.sin(2 * np.pi * np.cumsum(230 * np.exp(-t * 4) + 60) / SR) * np.exp(-t * 6), .05, .4); g('tope', x, .95)
# ——— suspiro de cojín
d = .75; t = T(d); u = t / d; g('suspiro', (banda(ruido(d), 260, 1500) * np.sin(np.pi * u ** .5) ** 1.3 + .25 * np.sin(2 * np.pi * np.cumsum(190 - 60 * u) / SR) * np.sin(np.pi * u)) * sal(t, d, .1), .6)
# ——— el gato: «¡miáu!» con susto (la i se abre en a y se cierra en u)
d = .42; t = T(d); u = t / d; f0 = 640 + 420 * np.sin(np.pi * np.minimum(1, u * 1.15)) ** 1.2 - 120 * u; e = ent(t, .02) * sal(t, d, .12)
a = voz(f0, I_, d, .06, .8); rng = np.random.default_rng(11); b = voz(f0, A_, d, .06, .8); rng = np.random.default_rng(11); c = voz(f0, [(420, 120, 1), (900, 160, .5), (2600, 300, .2)], d, .05, .9)
w1 = np.clip(1 - u / .28, 0, 1); w3 = np.clip((u - .62) / .3, 0, 1); g('miau', (a * w1 + b * (1 - w1) * (1 - w3) + c * w3) * e, .75)
print(hechos)
