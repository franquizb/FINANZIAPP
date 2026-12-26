# No tapes los agujeros con pasta de dientes: te juegas 900 €

Cuenta: @finanziapp.es (España, español de España). Formato extenso (≈35 s). Previsto para el **domingo 17/01/2027 a las 12:15 de Madrid**; si se puede, mejor el **sábado 30 o el domingo 31 de enero**: los cambios de piso se juntan a fin de mes.
Slug: **`es-fianza-agujero`** · archivo `reels-voz/extenso-agujero-es.js` · mundo 3D `reels-voz/_agujero3d.js` (el agujero, que es un hueco de verdad en la pared; el tubo de pasta con su capa, la espuma y las pompas, la tarjeta, la puerta y las llaves, la nariz, el calendario, la planta y la inquilina, el trozo de pared que va a juicio, el boquete, el marquito dorado, el papel de salida y sus bolis, la cocina, los bolsillos del casero, el caracol y su estadio, la hoja para la captura, el piso nuevo y el taladro) · la jueza y las manos sueltas son de `reels-voz/_taco3d.js`; el juzgado y el mazo, de `reels-voz/_cabalgata3d.js`; la lupa, de `reels-voz/_paquete3d.js` · HUD «¿QUIÉN TIENE RAZÓN?» · voz `VOZ_ELEVEN`, ya grabada.
Prueba del envío: «Se lo mandaría **a mi hija**, porque deja el piso este mes y anda tapando agujeros con pasta de dientes para que no le quiten la fianza».

**Lo que no se dice:** «la ley dice que los agujeros son uso normal» (lo dicen los jueces, y con agujeros normales: un boquete, no); «ya no te pueden quitar la fianza» ni «te la tienen que devolver entera»; que los caseros sean unos ladrones. Del casero solo se ven los zapatos, las llaves, los bolsillos y la nariz, y no es un malo: también tiene su tubo. El dentífrico es inventado.

## Fuentes (leídas el 25 y el 26/12/2026)

| Lo que dice el vídeo | De dónde sale |
|---|---|
| Los jueces de Barcelona y de Girona: colgar cuadros es uso normal, esos agujeros no los tienes que tapar | Audiencia Provincial de Girona, sentencia 515/2023, de 29 de junio, que hace suya la de la Audiencia de Barcelona de 28-12-2021: no se le puede obligar «a que tape los agujeros hechos en la pared para colgar cuadros, estanterías u otros objetos de adorno si lo hecho se acomoda a criterios de normalidad» |
| Un boquete, no | La misma sentencia («criterios de normalidad») y la OCU (13-8-2026): lo que pide «una verdadera labor de albañilería» corre a cargo del inquilino |
| Desde octubre hay regla nueva: al salir, los dos firmáis un papel con los daños | Ley de Arrendamientos Urbanos, art. 36.7, añadido por el Real Decreto-ley 29/2026, en vigor desde el 8-10-2026: «las partes deberán dejar constancia por escrito del estado de la vivienda […] mediante un documento de finalización del arrendamiento firmado por ambas partes». El Congreso lo convalidó el 12-11-2026 |
| Sin papel, se da por hecho que lo dejaste bien, salvo que él pruebe lo contrario | El mismo artículo: «se presumirá, salvo prueba en contrario, que la vivienda fue entregada en estado adecuado de conservación» |
| Si pasa un mes y no paga, te debe intereses | Art. 36.4: «devengará el interés legal, transcurrido un mes desde la entrega de las llaves» |
| Ocho céntimos al día | Interés legal del dinero, 3,25 %: disposición adicional 42.ª de la Ley 31/2022, prorrogada; tabla del Banco de España, 2026. 900 € es un ejemplo: la fianza legal es un mes de alquiler (art. 36.1) |

- https://www.civil-mercantil.com/sites/civil-mercantil.com/files/NCJ066750.pdf
- https://www.ocu.org/fincas-y-casas/gestion/alquiler/analisis/2021/01/gasto-limpieza-pintura-alquiler
- Ley de Arrendamientos Urbanos: https://www.boe.es/buscar/act.php?id=BOE-A-1994-26003 · Convalidación: https://www.boe.es/buscar/doc.php?id=BOE-A-2026-23755
- Interés legal: https://clientebancario.bde.es/pcb/es/menu-horizontal/podemosayudarte/tiposinteres/guia_textual/tiposinteresreferenciaotrostiposfrecuentes/Tabla_tipos_de_interes_legal.html

## Cuentas (comprobadas con `cuadra()`)

- 900 € × 3,25 % = **29,25 € al año**; entre 365, 0,0801 €: **8 céntimos al día**.
- **El interés se cambia en una sola línea**: `const INTERES_LEGAL = 3.25` en `reels-voz/extenso-agujero-es.js`. De ahí salen la nota en pantalla («Interés legal: 3,25 % al año») y los céntimos del texto. El 8 del rótulo, el de la moneda y el de la voz son fijos: si con el tipo nuevo dejaran de ser 8, el archivo se para y avisa. Redondeando, aguanta del 3,05 % al 3,44 %.

## Guion (107 palabras, 550 caracteres; las frases son las del encargo, sin tocar)

0. «Te vas del piso y tapas los agujeros con pasta de dientes. Que te juegas la fianza: novecientos euros.»
1. «Pues guarda el tubo. Los jueces de Barcelona y de Girona lo tienen claro: colgar cuadros es uso normal. Esos no los tienes que tapar.»
2. «Y desde octubre hay regla nueva: al salir, los dos firmáis un papel con los daños.»
3. «¿No hay papel? Se da por hecho que lo dejaste bien, salvo que él pruebe lo contrario.»
4. «¿Y si pasa un mes y no paga? Te debe intereses. Ocho céntimos al día. Así que mejor el papel.»
5. «Mándaselo a quien se esté mudando y huela a menta.»

## Gancho, sin sonido

| Segundo | Qué se ve |
|---|---|
| 0,0 | El agujero, con los ojos como platos y las manos arriba: un tubo de pasta de dientes le apunta como en un atraco |
| 0,3 | ¡PFFF!, espuma blanca y de menta |
| 0,6 | **FIANZA: 900 €**, temblando |
| 1,0 a 1,5 | Una tarjeta lo alisa: le queda un bigote de menta. Estornuda pompas |
| 2,2 | Tintinean unas llaves. Por debajo de la puerta, la sombra de unos zapatos |
| 2,9 | ¡Clac!, y una nariz: **«¿HUELE A MENTA?»** |
| 4,2 a 5,7 | Lo tapan con lo que sea: un calendario, una planta y alguien que silba. **FIANZA: 900 €** |

## Escenas

1. **Uso normal.** El tubo, a la caja del baño: **GUARDA EL TUBO**. En el juzgado, la jueza se inclina: «¿HUELE A MENTA?» (**BARCELONA Y GIRONA**). ¡PUM!, el mazo: escupe la pasta, le cae un marquito dorado y posa: **USO NORMAL** (nota: «Audiencias de Barcelona y Girona. Agujeros normales: un boquete, no»). Un boquete como una sandía levanta la mano: «¿Y YO?». «TÚ NO.»
2. **El papel.** En la encimera, muy serio, con gafas: ESTADO DE LA VIVIENDA. **NUEVO · DESDE OCTUBRE DE 2026** (nota: «Ley de Arrendamientos Urbanos, art. 36.7»). Dos manos firman a la vez; una apunta «Daños: ninguno». El papel arruga la nariz: «¿HUELE A MENTA?».
3. **Sin papel.** El casero se saca los forros de los bolsillos: nada… y se le cae su propio tubo de pasta. La nariz, colorada: **SIN PAPEL, SE DA POR BUENO**. El agujero sonríe en su marco, y pasa una lupa (nota: «Salvo que él demuestre lo contrario»).
4. **El caracol.** Pasan los días: 1 MES, SIN PAGAR. ¡PAM!, y arranca el caracol de los INTERESES, con una moneda por concha: **8 CÉNTIMOS AL DÍA**. Meta: 900 €. Bosteza todo el estadio.
   **La hoja para la captura (completa 3,3 segundos):** AL DEVOLVER LAS LLAVES · 1 Papel firmado por los dos · 2 Fotos y vídeo de cada cuarto · 3 Lecturas de luz, agua y gas · 4 Apunta el día: tiene un mes.
5. **El bucle.** Piso nuevo, cajas. Un taladro, ¡toc!, y otro agujerito: «HOLA». Encima de la caja, el tubo se gira despacio hacia él y le salta el tapón. Es el fotograma 0.

## Portada

«No tapes los agujeros. Fianza: 900 €», destacado «900 €», etiqueta «Regla nueva»: el agujero con su bigote de menta y cara de susto (el titular entero, con «pasta de dientes» y la cifra, no cabe en tres líneas).

## Antes de publicar

- **La víspera, volver a mirar dos cosas:** que el interés legal siga en el 3,25 % y que nadie haya tocado el artículo 36. Si cambiara el tipo, se corta «Ocho céntimos al día», que va entre dos puntos (la frase se sostiene sin ella), y con ella el rótulo, la moneda y la línea del texto.
- Si sale en febrero, quitar «ENERO» del calendario de la pared (`calendario`, en `_agujero3d.js`).
