# Who mailed a children's hospital $1 million? The guy who was rigging the contest.

Cuenta: **@finanziapp (EE. UU., inglés de EE. UU., dólares)**. HISTORIA REAL. Sin nombres: ni la cadena, ni el juego, ni el hospital, ni el hombre.
Slug: **`en-rigged-contest`** · `pildora3d` · HUD «TRUE STORY» · archivo **`reels-voz/extenso-rigged-en.js`** · mundo **`reels-voz/_concurso3d.js`**. Previsto: **jueves 7-ene-2027, 11:00 NY**. No programado por el productor.
Voz: ElevenLabs «Jon» (`VOZ_ELEVEN`). Las siete tomas ya estaban grabadas (encargo 32); aquí no se ha grabado nada.

## Por qué este ángulo

- «Se lo mandaría a mi padre, porque lleva treinta años diciendo que esos concursos están amañados. Y tenía razón.»
- Una cifra enorme, un misterio (¿quién lo mandó?) y un culpable que nadie se espera: el jefe de seguridad del concurso.
- **La protagonista:** la caja de patatas. Las patatas son el pelo: se le ponen de punta con el susto y se le caen con el disgusto. Diseño propio, crema y azul.
- **El chiste que se repite y crece:** todo el mundo le arranca la pegatina (¡ras!, «ow!») y debajo pone siempre «TRY AGAIN.»: un niño, una cola que da la vuelta a la manzana, un agente con pinzas y, esposado, el propio ladrón: «TRY AGAIN. IN 37 MONTHS.» Al final, un padre se la arranca a su propia medalla por costumbre.
- La única pegatina que dice **WINNER** es la que llega al hospital.
- **Añadidos al encargo:** el correo lo abre un oso de peluche con placa «MAIL» (el hospital, con cara desde el fotograma 0). El sobre lleva escrito a mano «Children's Hospital»: cuando resbala del bolsillo se lee a quién iba, y el giro se entiende sin sonido. Al hombre se le ve la cara pixelada, como en las noticias.

## Fuentes (leídas el 25-dic-2026 por el equipo; copias en `fuentes/enero2/32-concurso-*`)

- **El sobre** (The Dallas Morning News, 5-2-2020, con su noticia del 8-12-1995): «received a plain white envelope with only a Dallas postmark and no return address or note. But inside was only the $1 million winning game piece» · «one of only three winning pieces issued» · «The prize will be awarded in $50,000 annual donations over 20 years.» https://dallasnews.com/news/from-the-archives/2020/02/05/mcdonalds-monopoly-pass-go-collect-1-million-anonymous-dallas-letter-sent-to-st-jude-childrens-research-hospital-in-95
- **Quién lo mandó** (Associated Press, 11-9-2001, en The Herald): «both prosecution and defense sources confirmed that [he] was behind the contribution. [He] was in Dallas on Nov. 24, 1995, the date the envelope containing the winning card was postmarked.» · la empresa «waived contest rules that required such pieces be redeemed only by winners and agreed to pay […] $50,000 a year for 20 years». https://www.heraldnet.com/news/alleged-mcdonalds-fraudster-reportedly-donated-to-hospital
- **La detención** (discurso del fiscal general de EE. UU., 21-8-2001): «fixing the outcome of several of [the] contests by controlling the distribution of the high value prize pieces». https://www.justice.gov/archive/ag/speeches/2001/0821operationfinal.htm
- **La condena** (agencia, 10-1-2003): «sentenced Thursday to 37 months in prison» · «admitted stealing high-value tickets […] from 1989 to 2001» · «director of security for [the company], which ran the games for the fast-food chain». https://www.mcspotlight.org/media/press/mcds/yahoonews100103.html
- **La norma** (FTC, «What To Know About Real Contests and Prizes»): «Real sweepstakes are free and by chance. It's illegal to ask you to pay or buy something to enter or to increase your odds of winning.» https://consumer.ftc.gov/articles/fake-prize-sweepstakes-and-lottery-scams

## Gancho visual, de 0 a 3,6 s

| Tiempo | Qué se ve | Sonido |
|---|---|---|
| 0,00 | Una mesa de correo con dibujos de niños. Un oso de peluche acaba de abrir un sobre que brilla por dentro; al lado, su almuerzo: la caja de patatas, con las patatas de punta | papel que se rasga |
| 0,26 | Salta una pegatina, gira y se queda pegada a la cámara: **WINNER · $1,000,000** | ¡pin! |
| 1,16 | Se le planta a la caja en la frente. Bizquea para leérsela; se le caen dos patatas | ¡plas! · plic, plic |
| 2,32 | «A million dollars»: el millón, macizo, de lado a lado | golpe grave y campanitas |
| 2,98 | El oso y la caja miran a cámara: ?? | «¿hm?» |

## Guion (97 palabras, 543 caracteres; las tomas del encargo, tal cual)

```js
[0, 'A *children’s hospital* §opens an *envelope*. §Inside: §*{{$1 million|a million dollars}}*.'],                                                   // GANCHO
[1, '*No name*. §*No note*. §Just a *winning piece* §from a *fast-food contest*.'],                                                                    // EL MISTERIO
[2, 'The rules say §you *can’t give* a prize *away*. §The company *pays anyway*: §*{{$50,000|fifty grand}} a year*, §for *{{20 years|twenty years}}*.'], // LA EMPRESA PAGA
[3, '*Six years later*, §the FBI *arrests the guy* §*stealing* the winning pieces. §The contest’s own §*head of security*.'],                          // EL LADRÓN
[4, 'And the *envelope*? §That was *him*.'],                                                                                                            // EL GIRO
[5, 'So yeah, §it was *rigged*. §And *by law*, §you never have to *buy anything* §to enter a *sweepstakes*.'],                                         // PARA CAPTURAR
[6, 'Send this to whoever §*always said* those things were rigged. §They were *right*.']                                                               // ENVÍO
```

## Escenas

| Escena | Qué se ve | Rótulos |
|---|---|---|
| 0 · Gancho | Ver tabla | WINNER · $1,000,000 |
| 1 · El concurso | El remite, vacío; el oso sacude el sobre y no cae nada. 1995: un niño le arranca la pegatina del moflete; la cola da la vuelta a la manzana; la caja, culpable, suda aceite | NO NAME. · NO NOTE. · TRY AGAIN. (× toda la cola) · PEEL & WIN! |
| 2 · La norma y la empresa | El reglamento cae en la mesa como un ladrillo y saca la hoja. Una mano con traje se la baja y le pone una magdalena encima. Nieva: un cheque por año | NO GIVING PRIZES AWAY. · $50,000 × 20 YEARS |
| 3 · Seis años después | Se enciende un foco. El agente, con pinzas. La caja señala con una patata. El hombre de la cara pixelada sube las manos y se le abre la chaqueta: forrada de premios. La credencial | August 2001 · HEAD OF SECURITY · nota «He took the winning pieces from 1989 to 2001» |
| 4 · El sobre | **2,95 s sin voz.** Del bolsillo de dentro asoma, a tironcitos, un sobre blanco; se lee «Children's Hospital»; se vence y cae como una hoja hasta los pies de la caja. A ella se le caen las patatas | (nada encima) |
| 5 · Amañado y captura | Calva. El ladrón, esposado, le arranca la suya. Sello. La tabla, completa durante 2,6 s; la lupa sobre la letra pequeña | TRY AGAIN. IN 37 MONTHS. · RIGGED · REAL SWEEPSTAKES ARE FREE · NO PURCHASE NECESSARY |
| 6 · Envío y bucle | Un padre en su sillón, brazos cruzados. La medalla. Por costumbre, le arranca la pegatina. Por la ranura cae un sobre blanco… en la mesa del oso: el fotograma 0 | WAS RIGHT · TRY AGAIN. |

## Precisiones

- No se dice por qué lo mandó: nadie lo sabe seguro. El texto lo dice así.
- No se dice que todos los concursos estén amañados: «that one really was rigged».
- «Six years later»: del matasellos (24-11-1995) a la detención (21-8-2001) van cinco años y nueve meses; AP dice «nearly six years» y el texto, «almost six years later».
- «You never have to buy anything»: vale para los sorteos (sweepstakes). Un concurso de habilidad sí puede cobrar; va en el texto.
- Nada que recuerde a la marca: ni rojo con amarillo, ni arcos, ni tablero, ni señor con bigote y chistera. El sello del sobre, los cheques y la credencial son inventados.
- Nada de niños enfermos: un oso, dibujos y luz.
- La noticia de quién mandó el sobre salió el 11 de septiembre de 2001; no se menciona en el vídeo ni en el texto.

## Cuentas comprobadas con `cuadra()`

20 × $50,000 = $1,000,000 · de noviembre de 1995 a agosto de 2001, seis años redondeando · 7-ene-2027 es jueves · texto ≤ 1.900 caracteres.

## Portada

`portadas.json` → `en-rigged-contest`: «Who mailed a hospital $1 million?», destacado «$1 million» en ámbar, etiqueta «True story». La caja, bizca, leyéndose la pegatina que lleva en la frente.
