# Efectos propios (sintetizados) del Reel de la silla → cache-voz/sfx-sil-*.wav
src = open('/tmp/claude-0/s/026694574786/scratchpad/gas/sfx.py', encoding='utf-8').read().split('# ——— el grito de la verde')[0].replace('sfx-gas-', 'sfx-sil-').replace('default_rng(73)', 'default_rng(801)')
exec(src)
ent = lambda t, a=.004: np.minimum(1, t / a)
sal = lambda t, d, b=.03: np.minimum(1, np.maximum(0, d - t) / b)
def golpe(f=58, sube=150, cae=30, largo=11, d=.4): t = T(d); return barre(f + sube * np.exp(-t * cae)) * np.exp(-t * largo)
def ras(d, lo, hi, cae): return banda(ruido(d), lo, hi) * np.exp(-T(d) * cae)
def chirria(d, f0, f1, vib=31):   # metal seco que gira: tono agudo que se engancha y se suelta
    t = T(d); u = t / d; f = f0 + (f1 - f0) * u + 90 * np.sin(2 * np.pi * vib * t); a = (.45 + .55 * np.abs(np.sin(2 * np.pi * vib / 2 * t))) ** 1.6; return sum(np.sin(2 * np.pi * np.cumsum(f * h) / SR + h) / h ** 1.4 for h in (1, 2, 3)) * a
d = .4; t = T(d); g('chirria', chirria(d, 2350, 1750) * ent(t, .03) * sal(t, d, .12), .6)
# el giro del final: viento de aspas que se frena y chirridos cada media vuelta; acaba en el chirrido del fotograma 0
d = 1.25; t = T(d); u = t / d; v = 17 * (1 - u) ** 1.3 + 2.2; a = .5 + .5 * np.sin(2 * np.pi * np.cumsum(v) / SR); x = banda(ruido(d), 260, 5200) * (.25 + .75 * a) * (1 - .75 * u) * ent(t, .05); x = x / np.max(np.abs(x)) * .8
for k in range(9): p = d * (1 - (1 - k / 9) ** .62) if k else .02; q = .1 + .02 * k; suma(x, chirria(q, 2500 - 60 * k, 2100 - 60 * k) * np.hanning(int(q * SR)), min(p, d - q - .02), .16 + .035 * k)
suma(x, golpe(70, 90, 20, 7, .5), 0, .8); g('gira', x * sal(t, d, .02), .85)
# mar y dos gaviotas
d = 1.7; t = T(d); x = banda(ruido(d), 180, 2600) * (.35 + .65 * np.sin(np.pi * np.minimum(1, t / 1.5)) ** 2) * .5
for a0, k in ((.25, 1), (.52, .8), (.95, .6)): q = .24; tt = T(q); uu = tt / q; f = (1500 - 520 * uu) * (1 + .05 * np.sin(2 * np.pi * 34 * tt)); suma(x, sum(np.sin(2 * np.pi * np.cumsum(f * h) / SR) / h for h in (1, 2, 3)) * np.sin(np.pi * uu) ** .7, a0, .32 * k)
g('mar', x * sal(t, d, .5) * ent(t, .08), .6)
# el cordel que lleva la voz: temblor agudo que viaja
d = .5; t = T(d); f = 880 - 260 * t / d; g('cuerda', sum(np.sin(2 * np.pi * np.cumsum(f * h * (1 + .02 * np.sin(2 * np.pi * 28 * t))) / SR) * np.exp(-t * (5 + 2 * h)) / h for h in (1, 2, 3, 5)) * ent(t, .003), .6)
# castañeteo del cartel · polvo · tos · mosca · tripas · gota · ruedas del carrito
x = V(.7)
for i in range(17): suma(x, metal(.03, [1900, 3100], [120, 150], [1, .5]) + .6 * ras(.03, 900, 6000, 180), .036 * i + .008 * rng.random(), rng.uniform(.5, 1))
g('tiembla', x, .6)
d = .8; t = T(d); g('polvo', banda(ruido(d), 300, 3800) * np.minimum(1, t / .04) * np.exp(-t * 4.6), .6)
x = V(.42)
for a0, v in ((0, 1), (.19, .8)): q = .15; tt = T(q); suma(x, (.7 * voz(330 - 420 * tt, A_, q, .7, .8) + .8 * banda(ruido(q), 700, 5000)) * ent(tt, .006) * np.exp(-tt * 19), a0, v)
g('tos', x, .6)
d = 2.4; t = T(d); f = 212 + 26 * np.sin(2 * np.pi * .9 * t) + 9 * np.sin(2 * np.pi * 7 * t); g('mosca', sum(np.sin(2 * np.pi * np.cumsum(f * h) / SR + h) / h ** .75 for h in range(1, 12)) * (.55 + .45 * np.sin(2 * np.pi * .52 * t + .6)) * ent(t, .1) * sal(t, d, .05), .5)
d = .62; t = T(d); u = t / d; f = 78 + 46 * np.sin(np.pi * u) + 14 * np.sin(2 * np.pi * 9 * t); g('tripas', (sum(np.sin(2 * np.pi * np.cumsum(f * h) / SR) / h ** .8 for h in range(1, 7)) * (.6 + .4 * np.sin(2 * np.pi * 17 * t)) + .3 * banda(ruido(d), 120, 700)) * np.sin(np.pi * u) ** .7, .7)
d = .3; t = T(d); f = 620 + 1500 * np.minimum(1, t / .05) ** 2; g('gota', barre(f) * np.exp(-t * 26) * ent(t, .002), .7)
d = 1.5; t = T(d); x = banda(ruido(d), 90, 700) * (.6 + .4 * np.sin(2 * np.pi * 11 * t)) * .8
for i in range(5): suma(x, chirria(.11, 2700, 2350, 40) * np.hanning(int(.11 * SR)), .12 + .28 * i, .22)
g('ruedas', x * ent(t, .1) * sal(t, d, .2), .6)
print(hechos)
