# Your mom got a letter from Social Security. The raise on it isn't the raise she keeps

Cuenta: @finanziapp (EE. UU., inglés americano, dólares). Formato extenso (≈37 s). Sale el **domingo 3/1/2027, 11:00 de Nueva York (16:00 UTC)** (el encargo decía el 2; ningún texto depende del día).
Slug: **`en-ss-letter`** · archivo `reels-voz/extenso-letter-en.js` · mundo 3D propio: `reels-voz/_carta3d.js`, sobre `_ayuda3d.js`, `_tarjeta3d.js`, `_vivos3d.js`, `_familia3d.js` y `_paquete3d.js` · HUD «CHECK THE MAIL» · voz `VOZ_ELEVEN`.
Prueba del envío: "I'd send this **to my brother** because **Mom just got that letter and she thinks she's getting the whole raise**."

**Protagonista:** MOM, una señora con rizos de plata, gafas de ojo de gato con cadena y rebeca coral. Lista como el hambre: nadie la engaña y el vídeo lo demuestra. Está en el fotograma 0 y en el último. **El malo:** la mano de Medicare, un guante de hospital azul con pulsera «MEDICARE» que sale del buzón, del bote de galletas, del reloj de cuco y de su propio bolso a llevarse sus $6.50. **Secundarios:** la báscula con cara y el lobo con corbata.

## Fuentes

| Lo que dice el vídeo | De dónde sale | Leído |
|---|---|---|
| Checks go up 3.6% in January | Federal Register, 26/10/2026: «a 3.6 percent cost-of-living increase in Social Security benefits […] effective December 2026», «payable in January 2027». https://www.govinfo.gov/content/pkg/FR-2026-10-26/html/2026-21796.htm | 25/12/2026 |
| About $75 a month for the average retiree (nota: $2,095 → $2,170) | SSA, 14/10/2026: «On average, Social Security retirement benefits will increase by about $75 per month starting in January.» https://www.ssa.gov/news/en/press/releases/2026-10-14.html | 23/12/2026 (supervisor) |
| Medicare goes up $6.50 (nota: $202.90 → $209.40) | CMS: «The standard monthly premium for Medicare Part B enrollees will be $209.40 for 2027, an increase of $6.50 from $202.90 in 2026.» https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles | 25/12/2026 |
| La carta existe y trae la cantidad nueva y los descuentos | SSA: «provides exact dates and dollar amounts of an individual's new benefit amount and any deductions». https://www.ssa.gov/news/en/cola/index.html | 23/12/2026 (supervisor) |
| It's a scam. It's automatic | SSA OIG, 21/10/2026: «Social Security beneficiaries do not need to register, apply, or otherwise activate the benefit increase – the COLA is automatic.» https://oig.ssa.gov/scam-alerts/2026-10-21-social-security-2027-cola-announced-beneficiaries-are-not-the-only-ones-looking-forward-to-the-cola/ | 25/12/2026 (frase copiada de la página) |
| Payday: Jan 13, Jan 20, Jan 27 | SSA, calendario de pagos de 2027 (publicación 05-10031): segundo, tercer y cuarto miércoles según el día de nacimiento. https://www.ssa.gov/pubs/EN-05-10031-2027.pdf | 23/12/2026 (supervisor); hoy, las mismas fechas en dos webs que copian el calendario |
| Excepción (nota y texto): desde antes de mayo de 1997 o con SSI, otras fechas | El mismo calendario | 23/12/2026 (supervisor) |

La web de la SSA devuelve 403 a las peticiones automáticas: sus páginas no he podido volver a abrirlas hoy. Las del Federal Register, CMS y la oficina del inspector general, sí.

**Lo que hay que matizar, y dónde se matiza:** los 75 dólares son una media (en la voz, «for the average retiree»; en pantalla, «average retired worker»). Los 6,50 son la prima estándar (nota); en torno al 9 % paga más por tener ingresos altos (en el texto, «her numbers may be different»). Quien no tiene Medicare no paga nada: la voz dice «if she's on Medicare».

## Cuentas (van con `cuadra()` en el archivo)

- 75 − 6,50 = 68,50 $ (cuenta nuestra).
- 209,40 − 202,90 = 6,50 $. 2.170 − 2.095 = 75 $. 2.095 $ más un 3,6 % son 2.170 $.
- 13, 20 y 27 de enero de 2027 son el segundo, tercer y cuarto miércoles. El 3/1/2027 es domingo.

## Guion (107 palabras, formato del motor)

0. "Your mom got a letter from Social Security. The raise on it isn't the raise she keeps."
1. "Checks go up three point six percent in January. For the average retiree, about seventy-five dollars a month."
2. "But if she's on Medicare, that goes up too: six dollars and fifty cents, usually taken right out of her check."
3. "So seventy-five turns into about sixty-eight fifty."
4. "And if anyone calls to activate her raise? It's a scam. It's automatic."
5. "Payday depends on her birthday. Born the first to the tenth? January thirteenth. Eleventh to the twentieth? January twentieth. After that? The twenty-seventh."
6. "Send this to her. Or better, call her."

Cambios respecto al encargo (ninguna cifra cambia):
- «Six fifty a month» pasa a «six dollars and fifty cents»: de oído, «six fifty» también es 650 dólares.
- «About sixty-eight» pasa a «about sixty-eight fifty»: es lo que marca la báscula.
- La frase 5 decía «Eleventh to the twentieth: the twentieth», que de oído no se entiende. Ahora pregunta y responde.
- El guante de la mano pedía ser blanco. Es azul, de hospital: blanco no se distinguía de la nieve, del pelo ni de la tarta.

## Gancho, sin sonido

| Segundo | Qué se ve |
|---|---|
| 0,0 | «+$75» macizo. MOM, junto a su buzón nevado, abre el sobre y sale un fajo que le ilumina la cara. Ella no lo ve, pero del buzón ya asoma una mano enguantada con pulsera «MEDICARE», al acecho |
| 0,56 | ¡Zas! La mano agarra el fajo |
| 0,9 | Le arranca un pellizco: «−$6.50» |
| 1,3 | La mano se mete en el buzón y cierra la puerta. Ella gira la cabeza muy despacio hacia cámara y mira por encima de las gafas |
| 2,3 | Con la lupa encuentra la letra pequeña: «MEDICARE −$6.50». Se la lleva al ojo, enorme. Detrás, la mano se asoma, saluda y se esconde |

## Escenas

1. MOM mide el cheque, tira de él y se estira como un chicle: «+3.6%». Sale el fajo, «+$75 A MONTH», y ella se abanica con los billetes. Por la izquierda, la mano se acerca de puntillas.
2. La mano sale del bote de galletas, del reloj de cuco («cu-cú») y de su propio bolso. MOM la espera con la revista del bingo: ¡zas!, y cierra el bolso.
3. La báscula de la cocina, con cara: la aguja es la nariz. «$75»… la mano pellizca… «$68.50».
4. Suena el teléfono de disco. Del auricular sale un lobo con corbata: «HI, THIS IS SOCIAL SECURITY…». MOM lo vuelve a meter con un dedo («SCAM»), cuelga y le da un sorbo al café («IT'S AUTOMATIC»).
5. Para hacer captura: caen los tres pisos de una tarta, uno por fecha de cobro, y MOM sale de golpe por detrás, como en la foto de todos los cumpleaños. La tarta se ve entera más de siete segundos y se ilumina el piso que toca. La mano intenta robar nata y se lleva un manotazo.
6. MOM, sola con su taza. Vibra el móvil: «MY BOY». Se le ilumina la cara. Fuera, sube la bandera del buzón: ha llegado otra carta. Mete el abrecartas… y la mano vuelve a asomar. El último fotograma es el primero.

## Portada

«Mom's $75 raise isn't $75» · color rojo · etiqueta «Social Security» · fotograma de MOM mirando por encima de las gafas con «−$6.50» (2,1 s).

## Voz y medidas (montaje del 25/12/2026)

- Voz: 7 tomas, 623 caracteres, ninguna repetida. La transcripción automática de la mezcla final (modelo mediano) coincide con el guion. El modelo pequeño oyó una vez «goes up to $6.50»: por eso el sello del «−$6.50» cae en la pausa que hay entre «too» y «six dollars».
- 37,4 s · 1080×1920 a 30 fotogramas por segundo · −14,6 LUFS, pico −1,4 dB.
- Primeros 3 s: movimiento 15,2 y ningún tramo quieto · movimiento total 13,4 · 5,6 cortes cada 10 s · 2,98 palabras por segundo · sin parpadeos.
- Texto de la publicación: unos 1.450 caracteres y 5 etiquetas (con las que pone `etiquetas.cjs`).
- Franja superior más oscura que en otros Reels (`.vin` en el archivo del Reel), para que el subtítulo se lea sobre la ventana, el pelo y la tarta.
- Efectos propios: `cache-voz/sfx-let-{bascula,buzon,cuco,goma,guante,lobo,velas,vibra}.wav`, sintetizados para este Reel.
