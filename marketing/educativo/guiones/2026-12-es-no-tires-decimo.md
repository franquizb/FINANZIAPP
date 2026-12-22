# No tires tu décimo: si acaba en la última cifra del Gordo, te devuelven los 20 €

Cuenta: @finanziapp.es (España, español de España, euros). Formato extenso (≈38 s). **Vídeo de servicio del día del sorteo**, martes 22/12/2026. Se publica en cuanto hay números oficiales, confirmados en dos fuentes independientes.
Slug: **`es-no-tires-decimo`** · archivo `reels-voz/extenso-no-tires-es.js` · `pildora3d` · HUD «SORTEO DEL 22-DIC» · voz `VOZ_ELEVEN` (David Martin).
Prueba del envío: «Se lo mandaría **a quien lleva décimo conmigo** porque **hoy mucha gente lo tira sin mirar los premios pequeños**».

## Cómo se hizo

Todo sale de una sola constante, `SORTEO = { gordo, segundo, tercero, cuartos }`: guion, voz, subtítulos, rótulos, objetos 3D, texto y portada. Las frases sin números se grabaron antes del sorteo; las otras tres, después. Si la constante está a ceros, el vídeo lleva un aviso rojo («PRUEBA: NÚMEROS INVENTADOS»).

El guion se adapta solo a los casos raros, probados uno a uno: terminaciones repetidas (pagan doble o triple), «doble cero», ceros delante, dos premios en la misma centena, y anterior y posterior del 00000 y del 99999.

## Premios por décimo de 20 €

| Qué mirar | Premio | Fuente |
|---|---|---|
| Última cifra del Gordo (reintegro) | 20 € | BOE-A-2010-19540 · Vozpópuli, 22/12/2026 |
| Dos últimas cifras del Gordo, del segundo o del tercero | 100 € | BOE-A-2010-19540 · Vozpópuli, 20/12/2026 |
| Tres primeras cifras del Gordo, segundo, tercero o cuartos (centena) | 100 € | BOE-A-2010-19540 |
| Número anterior y posterior | 2.000 € (Gordo), 1.250 € (segundo), 960 € (tercero) | BOE-A-2010-19540 · Artículo14, 16/12/2026 |
| Los premios se suman (100 + 20 = 120) | — | Vozpópuli, 22/12/2026 |
| Pedrea (1.794 números) y ocho quintos (6.000 €): solo en la lista oficial | 100 € y 6.000 € | RTVC, premios de 2026 |

- El BOE de 20/12/2010 es el último programa de premios que se puede leer entero; los importes de 2026 coinciden con el dosier de la SELAE (leído por el buscador: su web da 403) y con la prensa de esta semana.
- **Caducan a los tres meses**: lunes 22/03/2027.
- **175 millones de euros en premios caducados** entre 2022 y 2024, de todos los sorteos de la SELAE: dato de la SELAE a El Español, 12/03/2026. En pantalla se dice que es de todos los sorteos, no solo del de Navidad.

## Guion (formato del motor)

0. «No tires tu décimo. Si acaba en X, te devuelven los veinte euros.»
1. «Y si acaba en AA, BB o CC, son cien euros.» (cambia si se repite alguna terminación)
2. «¿Nada? Mira las tres primeras cifras: si son las del Gordo, del segundo, del tercero o de los cuartos, otros cien.»
3. «¿Y el número justo antes o después del Gordo? Dos mil euros.»
4. «Lo que casi nadie sabe: se suman. Acabar en AA son ciento veinte: los cien y el reintegro.»
5. «En tres años han caducado ciento setenta y cinco millones en premios sin cobrar.»
6. «Compruébalo y mándaselo a quien juega contigo: tenéis hasta el veintidós de marzo.»

## Escenas

1. El décimo cae a la papelera, la tapa se cierra de golpe («¡NO LO TIRES!»), rebota y su última cifra sale enorme, en oro.
2. Máquina de rodillos: se paran las terminaciones del Gordo, el segundo y el tercero; caen 100 €.
3. Primer plano de las tres primeras cifras y cinco bolas que caen en sus baldas.
4. El Gordo en el canal; ruedan y chocan el de antes y el de después: 2.000 €.
5. Apagón: dos monedones que giran, un «+» y el total.
6. Un chorro de monedas se va a la basura: 175 M€ sin cobrar.
7. Tú y los que juegan contigo; tarjeta final para guardar con todos los números, el plazo y «mira los quintos y la pedrea en la lista oficial».

## Verificación escéptica

- El décimo de ejemplo nunca lleva un número premiado: el código descarta los cinco premios, sus vecinos y las terminaciones que no tocan.
- «Se cobra en cualquier administración y no paga impuestos» vale por debajo de 2.000 € (hasta 40.000 € están exentos).
- El texto pide confirmar siempre el número en la lista oficial.
