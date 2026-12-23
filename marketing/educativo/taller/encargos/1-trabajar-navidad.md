# Encargo 1 · Trabajar en Navidad (ES + EN, un mismo mundo 3D)

Lee antes SP/BRIEF.md (entero) y mira `reels-voz/_paquete3d.js` + `reels-voz/extenso-paquete-es.js`: es el listón visual actual y tiene piezas que puedes reutilizar (calendario de taco, monedas, cifras macizas, botón, avión de papel, nieve, luces, sello).
Los datos y los guiones de abajo YA están comprobados por el supervisor en la fuente original: no los investigues otra vez. Solo verifica que lo que dibujas y escribes coincide con ellos.

| | ES | EN |
|---|---|---|
| Slug | `es-trabajar-navidad` | `en-working-christmas` |
| Archivo | `reels-voz/extenso-trabajar-es.js` | `reels-voz/extenso-working-en.js` |
| Sale | jueves 24-dic, 12:15 de Madrid | viernes 25-dic, 9:00 de Nueva York |
| Prueba del envío | «Se lo mandaría a mi hermana, la enfermera, porque mañana le toca turno» | "I'd send this to my brother, he's on shift today" |
| HUD | «TUS DERECHOS» | «YOUR RIGHTS» |

Mundo común nuevo: `reels-voz/_cena3d.js`. Haz primero el español entero; cuando esté terminado, avisa con SendMessage a "main" y sigue con el inglés.

## Gancho (0–3 s), tiene que entenderse SIN sonido
- Fotograma 0: cena de Navidad de frente, luz de velas, platos, pavo, copas, 4–5 personas con gorro de Papá Noel brindando; la cámara ya avanza. Detrás, una hoja de calendario ENORME con el «25» en rojo (festivo).
- 0,3–0,6 s: cae un despertador gigante en la mesa (saltan los platos; golpe y timbre) y la persona del centro sale disparada de la silla. Su gorro se queda girando en el aire.
- 0,6 s, rótulo: «TE TOCA TRABAJAR» / "WORKING CHRISTMAS?".
- 1,0–1,5 s: el gorro cae en la SILLA VACÍA; foco sobre ella; la familia gira la cabeza hacia la silla. Es la imagen que hace que se mande.
- 2–3 s: golpe de oro: «TE DEBEN ALGO» / en inglés, un «$0 EXTRA» macizo que cae y agrieta la mesa.

## Voz ES (texto cerrado, ≈89 palabras)
0. «¿Te toca trabajar en Navidad? Pues te deben algo.»
1. «El veinticinco es festivo. Si lo trabajas, te corresponde otro día libre.»
2. «¿No te lo dan? Entonces te lo pagan: esas horas, con un setenta y cinco por ciento más. Y aparte de tu sueldo.»
3. «A diez euros la hora, ocho horas son ciento cuarenta euros.»
4. «Lo dice la ley, y el Supremo lo confirmó en abril.»
5. «Ojo: Nochebuena no es festivo. Año Nuevo y Reyes, sí.»
6. «Mándaselo a quien este año falte en tu mesa por trabajar.»

Escenas: (1) la persona ya en su puesto (bar, hospital o tienda, sin marca) con gorro y delantal; dos regalos delante: «OTRO DÍA LIBRE» o «+75 %». (2) Se abre el segundo: chorro de monedas; un recibo de sueldo intacto a un lado y las monedas AL LADO, no dentro: «APARTE DE TU SUELDO». (3) 8 h × 10 € = 80 € → +60 € → **140 €** en cifras macizas. (4) mazo de juez que golpea: «TRIBUNAL SUPREMO · abril de 2026». (5) hojas de calendario: 24 en negro «NO», 25, 1 y 6 en rojo «SÍ». (6) la persona vuelve con el abrigo, se sienta, abrazo; avión de papel; empalma con el brindis del principio.

## Voz EN (texto cerrado, ≈80 palabras)
0. "Working on Christmas? By federal law, your boss owes you zero extra."
1. "Time and a half for holidays? That's a myth. No federal law requires it in a private job."
2. "Holiday pay comes from your contract, your company's policy, or your state."
3. "So before your shift, check your handbook. If it's in your contract, they owe it to you."
4. "And those hours still count. Go over forty this week, and that is time and a half."
5. "Send this to whoever's missing from your table today."

Escenas: (1) medalla de oro «×1.5» que se rompe: «MYTH». (2) tres regalos: «CONTRACT», «POLICY», «STATE»; se abren y sale luz o monedas. (3) manual de la empresa bajo la lupa. (4) indicador de horas: 32 + 8 (Navidad) = 40; al pasar de 40 se enciende «×1.5». (5) silla vacía, avión de papel, reencuentro.

## Datos y fuentes (comprobados el 22-dic-2026 por el supervisor)
ES
- RD 2001/1983, art. 47 (vigente «en materia de fiestas laborales», según la derogatoria del RD 1561/1995): si no se puede disfrutar el festivo, la empresa paga, «además de los salarios correspondientes a la semana, el importe de las horas trabajadas en el día festivo […] incrementadas en un 75 por 100, como mínimo, salvo descanso compensatorio». https://www.boe.es/buscar/act.php?id=BOE-A-1983-20906
- Tribunal Supremo, Sala de lo Social, sentencia 425/2026, de 20 de abril (rec. 91/2025, ECLI:ES:TS:2026:1930): horas en festivo no compensadas con descanso = hora ordinaria + 75 %, además del salario; primero se busca acuerdo para librar otro día. Deja fuera a quien está contratado específicamente para trabajar fines de semana. El caso era de autobuses de la Comunidad de Madrid.
- Estatuto de los Trabajadores, art. 37.2 (Navidad y Año Nuevo, fiestas nacionales, retribuidas y no recuperables) y art. 59 (un año para reclamar). https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430
- El 24 y el 31 no son festivo nacional. El 6 de enero de 2027 es festivo en todas las comunidades (Resolución de 8-oct-2026 de la Dirección General de Trabajo, BOE de 13-oct-2026).
- Cuenta: 8 × 10 = 80; 80 × 1,75 = 140.
EN
- 29 CFR § 778.102: "The Act does not generally require […] that an employee be paid overtime compensation for hours in excess of eight per day, or for work on Saturdays, Sundays, holidays or regular days of rest." Y: "Nothing in the Act, however, will relieve an employer of any obligation he may have assumed by contract or of any obligation imposed by other Federal or State law". https://www.ecfr.gov/current/title-29/section-778.102
- Más de 40 horas trabajadas en la semana = 1,5 veces (FLSA, sección 7(a)), para quien tiene derecho a horas extra ("nonexempt").
- Rhode Island (R.I. Gen. Laws §§ 25-3-1 y 25-3-3): obliga a pagar al menos 1,5 veces en Navidad, con excepciones (restaurantes, hoteles, sanidad…). Va en el texto, como ejemplo de ley estatal; NO digas que es el único estado.

## Al texto de la publicación (no a la voz)
ES: tu convenio puede mejorarlo; no vale para autónomos, y los funcionarios tienen sus normas; si te contrataron solo para fines de semana y festivos, es distinto; tienes un año para reclamar; un mensaje listo para copiar y mandar a la empresa («Hola: el 25 de diciembre trabajé X horas. ¿Qué día libro a cambio? Si no puede ser, necesito que me paguéis esas horas con el 75 % de recargo, como dice el artículo 47 del Real Decreto 2001/1983. Gracias.»).
EN: applies to private-sector jobs; federal employees have their own rules; Rhode Island como ejemplo; paid time off you didn't work usually doesn't count toward 40; un mensaje listo para copiar ("Hi, I worked December 25. Can you tell me what our holiday pay policy is, and where it's written?").

## Tono
Cálido y del lado de quien trabaja. Sin atacar a las empresas, sin política, sin prometer («te deben» se explica en la frase siguiente).
