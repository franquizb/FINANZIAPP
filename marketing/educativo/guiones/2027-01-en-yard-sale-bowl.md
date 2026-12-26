# Sold for $35. Worth $721,800. Can the seller get it back?

Cuenta: **@finanziapp (EE. UU., inglés de EE. UU., dólares)**. DOS HISTORIAS REALES. Ni la casa de subastas, ni los nombres del pleito, ni el del pintor salen en la voz o en la pantalla; en el texto, solo el nombre oficial del caso.
Slug: **`en-yard-sale-bowl`** · `pildora3d` · HUD «TRUE STORY» · archivo **`reels-voz/extenso-bowl-en.js`** · mundo **`reels-voz/_cuenco3d.js`**. Previsto: **jueves 14-ene-2027, 11:00 NY**. No programado por el productor. No caduca, y vuelve a valer en abril y mayo, cuando empiezan los mercadillos de jardín.
Voz: ElevenLabs «Jon» (`VOZ_ELEVEN`). Las siete tomas ya estaban grabadas (encargo 39, con la frase 4 corregida el 26-dic); aquí no se ha grabado nada.

## Por qué este ángulo

- «Se lo mandaría a mi madre, porque deja las llaves en un cuenco viejo que nadie sabe de dónde ha salido.»
- El cuenco lo ha contado todo el mundo. La pregunta que se hace cualquiera al verlo, no: **¿y quien lo vendió puede reclamarlo?** En Arizona lo intentaron.
- **El protagonista: EL CUENCO,** de porcelana azul y blanca, más estirado que un duque. No tiene brazos: a él las cosas le pasan. **La historia la cuentan las manos:** la que le pega el precio, la que le echa las cáscaras de los pistachos, la que le echa cereales, la que le suelta las llaves… y, al final, unos guantes blancos.
- **La frase que mengua y se da la vuelta: «DO YOU KNOW WHO I AM?»** Se la cortan cada vez antes: «DO YOU KNOW WHO—» (cáscaras de pistacho), «DO YOU KN—» (cereales), «DO Y—» (el gato), «…» (llaves, y se apaga la luz). Ya no pregunta. En la sala de subastas, cuando se le acerca otra mano, cierra los ojos y espera las llaves; pero solo le quita la etiqueta. Entonces lo pregunta muy bajito, y se inclina la sala entera: **«YES. WE DO.»**
- **Nadie queda como tonto por venderlo.** Quien lo vendió asoma la mano por encima de la valla, le da dos palmaditas y se va. Él la mira irse.
- **El hilo del sonido:** un tema propio de clavecín, seis notas, una por sílaba («Do-you-know-who-I-AM?»), que acaba en la sensible: una pregunta sin contestar. Se corta cada vez antes, en Arizona se silba en menor, y en «YES. WE DO.» lo resuelve por fin la cuerda entera. En la corte es la misma melodía, en cuerda y trompa: ni gongs ni música «china».

## Fuentes (leídas el 25 y el 26-dic-2026 por el equipo; copias en `fuentes/enero2/39-cuenco-*`)

- **El cuenco** (NPR, 17-3-2021, en WYPR): «sold at a […] auction for $721,800 — more than 20,000 times its original asking price» · «An unidentified Connecticut man bought the bowl from a yard sale near New Haven last year, and later emailed photos […] seeking an evaluation» · «Of the six other bowls of this kind known to exist, […] most are in museums and none is in the United States» (dos en Taipéi, dos en Londres y uno en Teherán) · «about 6 inches in diameter» · «made for the court» del emperador Yongle, «who reigned from 1403 to 1424». https://www.wypr.org/2021-03-03/yard-sale-bowl-revealed-as-rare-chinese-artifact-auctioned-off-for-721-800 · Segunda fuente: https://www.livescience.com/yard-sale-bowl-sold-auction.html
- **El pleito** (sentencia oficial, Estate of Nelson v. Rice, 198 Ariz. 563, 12 P.3d 238, Tribunal de Apelación de Arizona, 31-10-2000): «paid the asking price of $60 for two oil paintings» · «sold the paintings at auction for $1,072,000» · «paid income taxes of $337,000 on the profit» · la tasadora «told them that she did not appraise fine art and that, if she saw any, they would need to hire an additional appraiser» · «the Estate had had ample opportunity to discover what it was selling and failed to do so» · «We affirm.» https://static.case.law/ariz/198/html/0563-01.html
- **La tasación gratis** (ayuda oficial de una de las dos grandes casas, leída otra vez el 26-dic): «estimate submission process is free of charge». https://help.sothebys.com/en/support/solutions/articles/44002297434-is-it-free-to-request-an-estimate-online-
- **Impuestos** (IRS, Topic 409): «Net capital gains from selling collectibles (such as coins or art) are taxed at a maximum 28% rate» · «Losses from the sale of personal-use property, such as your home or car, aren't tax deductible». https://www.irs.gov/taxtopics/tc409

## Gancho visual, de 0 a 3 s

| Tiempo | Qué se ve | Sonido |
|---|---|---|
| 0,00 | La mesa de un mercadillo, entre una tostadora y un osito tuerto. Una pistola de etiquetar a un palmo de su frente; él la mira, bizco | — |
| 0,12 | ¡Cla-clac! **$35** en la frente | la pistola, **antes** de la primera palabra (la voz entra en 0,52) |
| 0,42 | Maciza, en oro: **$721,800**. A la tostadora se le disparan las tostadas; una le cae al osito en la cabeza | ¡ding! |
| 1,18 | **DO YOU KNOW WHO I AM?** Mira a la tostadora, que mira a otro lado. Mira al osito, que dice que no | clavecín |
| 1,75 | Quien lo compra enseña tres billetes: 20 + 10 + 5 | papel |
| 2,40 | Una mano asoma por arriba con un llavero | tintineo |
| 3,22 | ¡CLANG! Las llaves, dentro. Mira a cámara | llaves en porcelana, en el hueco de la voz |

## Guion (104 palabras; las tomas del encargo, tal cual)

```js
[0, 'A guy buys §a *yard-sale bowl* §for *{{$35|thirty-five bucks}}*. §It sells for *{{$720,000|seven hundred twenty thousand}}*.'],                  // GANCHO
[1, 'It was made §for an *emperor’s court* in China, §*{{600 years|six hundred years}} ago*. §*Only seven* §are known to exist.'],                    // LA CORTE
[2, '*Can the seller* §*get it back*? §In *Arizona*, §*somebody tried*.'],                                                                            // LA PREGUNTA
[3, 'Two paintings, §*{{60 bucks|sixty bucks}}*. §They went for §*over a million*. §The sellers *sued*. §And *lost*.'],                              // ARIZONA
[4, 'The court said: §*you set the price*, §and never had §the *art checked*. §*That’s on you*.'],                                                    // LA SENTENCIA
[5, 'So §*before your yard sale*, §email *a photo* §to a *big auction house*. §They’ll look *for free*.'],                                            // LA FICHA (para capturar)
[6, 'Send this §to whoever §keeps their *keys* §in an *old bowl*.']                                                                                  // ENVÍO
```

## Escenas

| Escena | Qué se ve | Rótulos |
|---|---|---|
| 0 · Gancho | Ver tabla. Con la cifra, el osito se cae de espaldas | $35 · $721,800 · DO YOU KNOW WHO I AM? |
| 1 · La corte | Dos manos de seda lo llevan en un cojín por la alfombra; a su paso se inclina todo el mundo. Corte seco: cinco iguales en vitrinas de museo, el sexto de incógnito con gafas de sol, y el nuestro con las llaves puestas | 600 YEARS AGO · 1 OF 7 |
| 2 · Y en medio, la vida | (2,8 s sin voz) Cáscaras de pistacho (clac, clac), cereales, gato y llaves; se apaga la luz. Al día siguiente asoma una mano por encima de la valla y se le iluminan los ojos. Barrido: Arizona | DO YOU KNOW WHO— · DO YOU KN— · DO Y— · … · ARIZONA COURT · LAWSUIT |
| 3 · Los dos cuadros | Dos jarrones pintados, cogidos de la mano. Etiqueta. Subasta. Una cuerda: de un lado tira quien los vendió; del otro, quien los compró; dos cactus miran. Se rompe. Ellos siguen de la mano | $60 FOR BOTH · $1,072,000 · CASE LOST |
| 4 · La sentencia | El mazo deja plana la pistola de los precios, que escupe una última etiqueta, gigante. Una lupa con un solo ojo a la que nadie preguntó. Y la mano de la valla: dos palmaditas y adiós | YOU SET THE PRICE. · “…ample opportunity to discover what it was selling” · ART EXPERT · Nobody asked me. |
| 5 · La ficha | **Quieta más de 4 s.** Debajo, quien lo compró le da la vuelta (se pone colorado), le hace la foto y la manda | BEFORE YOUR YARD SALE · 1 Flip it over · 2 Take 3 photos · 3 Email 2 or 3 auction houses · 4 Not sure? Don’t price it yet. |
| 6 · «Yes. We do.» y bucle | (4 s sin voz) Guantes blancos, cojín y foco. Cierra los ojos; le quitan la etiqueta. Lo pregunta bajito. Se inclina la sala. Envío: un cuenco viejo, dormido en un recibidor; alguien llega y tira las llaves. Dos ojos. La mesa del mercadillo y la pistola: el fotograma 0 | do you know who I am? · YES. WE DO. |

## Cambios sobre el encargo

- **La frase mengua en vez de crecer** (nota del coordinador: aguanta «sin quejarse, y nadie le hace caso; que duela un poco»). Así «YES. WE DO.» contesta a algo que él ya había dejado de preguntar.
- **«YES. WE DO.» va después de la ficha,** con cuatro segundos sin voz: la ficha se queda quieta y el final no compite con nada.
- **Pistola de etiquetar desde el fotograma 0:** es la misma que aplasta el juez.
- **Lo que le echan dentro es inofensivo:** cáscaras de pistacho, cereales, la lengua de un gato y unas llaves. Nada que el filtro de recomendaciones de Instagram pueda confundir (decisión del coordinador).
- Un osito tuerto en vez de una muñeca tuerta: da menos miedo.
- La voz entra en 0,52 en vez de 0,10: la etiqueta y la cifra suenan solas.
- La frase 4 la corrigió y grabó otra vez el coordinador antes de montar.

## Precisiones

- **«Most are in museums»:** de los otros seis, cinco. Por eso solo hay cinco vitrinas, y el sexto va sin vitrina y con gafas de sol. (El encargo ponía seis.)
- No se dice que quien vendió el cuenco lo reclamara: no se sabe quién es. La mano de la valla es la pregunta que hace la voz.
- Tampoco se dice que nunca se pueda recuperar: se cuenta lo que pasó en Arizona, y el texto avisa de que en otros estados o con otros hechos puede acabar de otra forma.
- «Never had the art checked»: contrataron a una tasadora para los enseres, que les avisó de que no valoraba arte. Está en el texto. No se usa la frase de la sentencia que suena a burla.
- Los pistachos, los cereales y el gato son un dibujo de lo que pudo ser su vida: nadie sabe por dónde pasó.
- Las flores del cuenco, los dos cuadros y el palacio son dibujos propios; no copian la pieza, las pinturas ni ningún edificio.
- «They'll look for free»: el envío de fotos para una estimación es gratis; vender con ellos, no.

## Cuentas comprobadas con `cuadra()`

721.800 ÷ 35 = 20.622 veces · 6 conocidos + este = 7 · de 1403-1424 a 2021, seis siglos · 14-ene-2027 es jueves · texto ≤ 1.900 caracteres.

## Portada

`portadas.json` → `en-yard-sale-bowl`: «Sold for $35. Worth $721,800», destacado «$721,800» en ámbar, etiqueta «True story». El cuenco, con el $35 en la frente y una ceja levantada.
