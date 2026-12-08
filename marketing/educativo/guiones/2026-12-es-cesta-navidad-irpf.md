# La cesta de Navidad de la empresa es sueldo para Hacienda

Cuenta: @finanziapp.es (España, español de España, euros). Píldora de «algo que te cobran sin que lo sepas». Tono neutral: no critica a las empresas; sin marcas ni política, sin anunciar el siguiente vídeo ni pedir que te sigan.
Slug: **`es-cesta-navidad-irpf`** (comprobado con grep: no estaba en publicados.json, cuaderno.json, portadas.json ni reels-voz/) · `pildora3d` (reels-voz/tres.js) · archivo: `reels-voz/extenso-cesta-es.js` (exporta `{ pildoras: { 'es-cesta-navidad-irpf': … } }`).
HUD fijo: «TU NÓMINA» y el reloj. `cola: 0.8`, `corte2d: 'seco'`. Voz: VOZ_NARRADOR (Charon) con tempo 1,08, la misma de es-regalo-cambio.
Publicación prevista: **viernes 11/12/2026, hacia las 12:30 de Madrid (11:30 UTC)**.

## Fuentes (todas consultadas el 8/12/2026)

| Dato | Fuente | URL |
|---|---|---|
| **Es renta en especie.** Art. 42.1: «la utilización, consumo u obtención, para fines particulares, de bienes, derechos o servicios de forma gratuita o por precio inferior al normal de mercado, aun cuando no supongan un gasto real para quien las conceda». La cesta no está en el 42.2 (no son especie) ni en el 42.3 (exentas). | Ley 35/2006 del IRPF, art. 42. BOE, texto consolidado (última actualización publicada el 25/11/2026) | https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a42 |
| **Se valora por el valor de mercado.** Art. 43.1: «Con carácter general, las rentas en especie se valorarán por su valor normal en el mercado». El «coste para el pagador, incluidos los tributos» del encargo solo vale para manutención, hospedaje, viajes, seguros, estudios y vivienda ajena (43.1.1.º d); no se dice en el vídeo. | Ley del IRPF, art. 43.1 | https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a43 |
| **Si no te lo repercuten, se suma.** Art. 43.2: «A dicho valor se adicionará el ingreso a cuenta, salvo que su importe hubiera sido repercutido al perceptor de la renta». | Ley del IRPF, art. 43.2 | ídem |
| **Ingreso a cuenta = valor × tipo de retención.** Art. 102.1: se calcula «aplicando a su valor, determinado conforme a las reglas del artículo 43.1 de la Ley […] el tipo que corresponda de los previstos en el artículo 80». | Reglamento del IRPF (RD 439/2007), art. 102. BOE, texto consolidado (25/11/2026) | https://www.boe.es/buscar/act.php?id=BOE-A-2007-6820#a102 |
| **Te lo tienen que decir y certificar.** Art. 108.3: certificado de las retenciones e ingresos a cuenta; 108.4: «comunicar a los contribuyentes la retención o ingreso a cuenta practicado en el momento que satisfagan las rentas indicando el porcentaje aplicado». | Reglamento del IRPF, art. 108 | https://www.boe.es/buscar/act.php?id=BOE-A-2007-6820#a108 |
| **En la renta: 100 + 15.** «Con carácter general, el "Ingreso íntegro" será la suma de la "Valoración" y el "Ingreso a cuenta", salvo que el importe de este último haya sido repercutido al perceptor»; ejemplo oficial: valoración 4.000 €, ingreso a cuenta 920 €, repercutido 0 € (o 920 € si se lo descontaron). | Agencia Tributaria, Manual de ayuda de la Renta 2025, 7.1.8 «Retribuciones en especie» | https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-ayuda-presentacion/irpf-2025/7-cumplimentacion-irpf/7_1-rendimientos-trabajo-personal/7_1_8-cumplimentacion.html |
| **Seguridad Social (solo en el texto).** Art. 147.1: la base de cotización es la «remuneración total, cualquiera que sea su forma o denominación, tanto en metálico como en especie»; el 147.2 («Únicamente no se computarán…») no incluye regalos ni cestas. | Ley General de la Seguridad Social (RDL 8/2015), art. 147. BOE, texto consolidado (25/11/2026) | https://www.boe.es/buscar/act.php?id=BOE-A-2015-11724#a147 |
| **Criterio de la DGT sobre cestas.** V2982-17 (20/11/2017): la cesta de Navidad entregada en diciembre es retribución en especie del trabajo, con ingreso a cuenta. V1292-18 (17/05/2018): mismo criterio (la cesta no está en el art. 42.2 ni en el 42.3) e ingreso a cuenta. | Dirección General de Tributos, consultas vinculantes | https://petete.tributos.hacienda.gob.es/consultas/?num_consulta=V2982-17 |

**Lo que NO he podido comprobar en la fuente primaria:**
- **El texto de las consultas de la DGT.** La base de datos (petete.tributos.hacienda.gob.es) devolvía **502 Bad Gateway** a las 18:31, 18:33 y 18:52 UTC del 8/12/2026, y la copia de iberley daba 403. Número, fecha y criterio de V2982-17 y V1292-18 salen de fuentes secundarias que coinciden (iberley, Vademecum Legal, AECE, Maldita.es). El vídeo no cita ninguna consulta: todo lo que dice se apoya en la Ley, el Reglamento y el Manual de la AEAT, que sí están comprobados. Las consultas solo aparecen en las fuentes del texto; si el supervisor no puede abrirlas antes de publicar, se pueden quitar del texto sin tocar el vídeo.
- **Cuánto cotiza de más a la Seguridad Social.** Que la cesta entra en la base es claro (art. 147.1). Cuánto sube la cuota depende del caso (prorrateo, topes, base máxima): un medio local habla de «un 6,50 %», pero no lo he comprobado y no se dice. En el texto: «cuánto cambia la cuota depende de cada caso».
- **Que la cesta salga en el borrador.** Lógico (la empresa la declara en el modelo 190 y el certificado), pero no he encontrado una página oficial que lo diga de la cesta. Por eso el vídeo dice «guárdala para la renta» y el texto «debería aparecer igual».
- Nota del encargo: el art. 43 **no** valora la cesta «al coste para la empresa, incluidos tributos» (eso es solo para la lista del 43.1.1.º d); la regla general es el valor normal de mercado. El guion usa «lo que vale en el mercado».

## Gancho visual, de 0 a 3 s

**Idea sin sonido:** una cesta de Navidad de mimbre llena (turrón, botella, paleta de jamón, lazo rojo) cae sobre una mesa con mantel navideño y rebota; se le pega delante una etiqueta de precio **«100 € = SUELDO»**; de dentro de la cesta sale disparado un ticket rojo y blanco **«HACIENDA · 15 € · IRPF 15 %»**. Rótulo de abajo: **«TU CESTA DE NAVIDAD = SUELDO»** → **«PARA HACIENDA · 100 € = SUELDO»** → **«HACIENDA · 15 € DE IRPF»**.

| Tiempo | Qué se ve | Cámara | Rótulo 2D |
|---|---|---|---|
| 0,0 s | La cesta ya cae girando sobre la mesa. | Baja siguiéndola. | *TU CESTA DE NAVIDAD = SUELDO* |
| 0,3 s | Choca, rebota, los productos saltan (destello dorado), la mesa tiembla. | Sacudida y empuje. | — |
| 0,55 s | La etiqueta «100 € = SUELDO» vuela y se pega en el frente (se balancea). | Empuje a la etiqueta. | *PARA HACIENDA · 100 € = SUELDO* |
| ≈ 1,6 s («para Hacienda», como tarde 1,6 s) | Sube el ticket de Hacienda «15 €» desde dentro de la cesta (destello rojo). | Órbita a la izquierda y sube al ticket. | *HACIENDA · 15 € DE IRPF* |
| ≈ 3,3 s («Si vale 100 euros») | La etiqueta brilla en ámbar; luego el ticket late en rojo. | Órbita a la derecha. | nota «Ejemplo: cesta de 100 € y un 15 % de retención» |

## Guion final (formato del motor)

```js
[0, 'Esa cesta de Navidad de la empresa §es *sueldo* §para Hacienda. §{pop}Si vale 100 euros, con un 15 %, *son 15 de IRPF*.'],            // GANCHO
[1, 'En España es *retribución en especie*: §tributa en el IRPF §{ding}por lo que vale *en el mercado*, §aunque sea un detalle.'],            // RESPUESTA (arts. 42 y 43.1)
[2, '¿Y quién paga esos 15? §La empresa los ingresa *a cuenta* en Hacienda §{caja}y, si te los descuenta, *salen de tu nómina*.'],             // PREGUNTA (RIRPF 102)
[3, 'Lo que casi nadie sabe: §si *no* te los descuenta, §esos 15 euros *también son sueldo*. §{tic}En tu renta, la cesta cuenta *115*.'],      // DATO (art. 43.2 + Manual AEAT)
[4, 'Cuando te llegue, §mira si tu nómina de diciembre §la trae *como especie* §{pop}y guárdala para la renta. §Porque la cesta *también es sueldo*.'] // ACCIÓN + CIERRE
```
112 palabras.

## Escenas

1. **Gancho** (arriba).
2. Maniquí que entra con la cesta en brazos; en «tributa» sale el ticket de Hacienda; en el ding la etiqueta «100 €» brilla en ámbar. Rótulos: RETRIBUCIÓN EN ESPECIE → TRIBUTA EN EL IRPF → POR SU VALOR DE MERCADO → AUNQUE SEA UN DETALLE. Nota: Ley del IRPF, arts. 42 y 43.
3. EMPRESA (maniquí) a la izquierda, TÚ con la cesta a la derecha, HACIENDA (puerta roja) al fondo. Tres monedas rojas (los 15 €) sobre la cesta → en «La empresa» vuelan de la empresa a Hacienda → en {caja} otras tres salen de TÚ hacia la empresa (te lo descuenta). Rótulos: ¿QUIÉN PAGA LOS 15 €? → LA EMPRESA HACE UN INGRESO A CUENTA → SI TE LO DESCUENTA: SALE DE TU NÓMINA. Nota: Reglamento, art. 102.
4. Primer plano de la cesta en la mesa con «100 € = SUELDO». «+ 15 €» y tres monedas ámbar junto a la empresa → vuelan a la etiqueta → en {tic} la etiqueta cambia a **«115 € = SUELDO»** en ámbar con sacudida. Rótulos: LO QUE CASI NADIE SABE → ¿Y SI NO TE LO DESCUENTA? → ESOS 15 € TAMBIÉN SON SUELDO → EN TU RENTA, LA CESTA 115 €. Nota: art. 43.2; en la renta, los 15 € se restan como ya pagados.
5. La cesta cae en brazos del maniquí; entra la nómina de diciembre (Salario · En especie: cesta 100 € · Ingreso a cuenta 15 €); en «la trae» la fila de la especie se enciende en ámbar; en {pop} la nómina vuela a la caja turquesa «RENTA» y el maniquí se enciende; «Porque la cesta también es sueldo»: la etiqueta late. Cola de 0,8 s con el encuadre del fotograma 0 (bucle). Nota: nómina de ejemplo; Reglamento, art. 108.

## Cuentas (`cuadra()` en el archivo, comprobadas con node)

100 × 15 % = 15 (ingreso a cuenta); no repercutido: 100 + 15 = 115 en la renta; repercutido: 100 en la renta y 15 menos en la nómina; con un 15 % en la renta, 115 × 15 % = 17,25 − 15 ya ingresados = 2,25 (no se usa en el vídeo ni en el texto); etiquetas y ticket de pantalla; texto ≤ 1.900 caracteres (1.464).

## Texto de la publicación

Está en `TEXTO` del archivo (1.464 caracteres): gancho, 4 puntos (especie a valor de mercado, ingreso a cuenta, descontado o sumado como 115 € con los 15 € restados en la renta, Seguridad Social sin cifra), acción para hoy, «Contenido educativo, no es asesoramiento financiero» y fuentes. Hashtags: #navidad #irpf #nomina #hacienda #finanzaspersonales.

## Portada (`portadas.json`)

«Tu cesta de Navidad es sueldo» (destacado «es sueldo», ámbar; el titular más largo no cabía en 3 líneas), serie `pildora`, etiqueta «Tu nómina», fotograma a 2.600 ms (cesta con «100 € = SUELDO» y el ticket «HACIENDA 15 €» fuera).
