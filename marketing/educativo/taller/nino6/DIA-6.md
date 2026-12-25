# Día 6 de enero de 2027: poner los números al Reel del Niño

Reel `es-no-tires-nino`. Está todo hecho menos los números. Son **tres órdenes** y unos 10 minutos.
Horas en UTC (Madrid es una más). «En segundo plano» quiere decir **lanzar con `run_in_background`**: así avisa al terminar. Tiene que estar en Instagram **antes de las 13:00**.

```bash
SP=/tmp/claude-0/s/026694574786/scratchpad      # la carpeta donde está nino6/
```

## Por la mañana (07:30), 2 minutos

1. Comprobar que nada ha cambiado, en cualquier noticia de esa semana: **reintegro 20 €, dos cifras 40 €, tres cifras y dos últimas del primero 100 €, cuatro cifras 350 €**, premios de 200.000, 75.000 y 25.000 €, y que se cobra **hasta el 6 de abril**. Si algo no coincide, para y avisa: el plazo y los 100 y 350 € van en la voz ya grabada.
2. `bash $SP/nino6/fase-b.sh --ver` tiene que contestar «no hay numeros.json». Si contesta otra cosa, ve a «Si algo falla».
3. Créditos de ElevenLabs: hacen falta **unas 250 letras, que son 100 créditos** (0,4 por letra). El 25 de diciembre quedaban unos 18.800: compruébalo con `bash $SP/saldo.sh`. Hasta que salgan los números, pon `SIN_GASTAR=1` delante de cualquier orden: impide grabar. Si faltaran créditos, el plan B está más abajo.

## 1 · A las 11:00, los números (espera solo)

El sorteo empieza a las 11:00 y acaba hacia las 12:00. En segundo plano (`run_in_background`, con 7.200.000 ms de límite):

```bash
python3 $SP/nino6/numeros.py --espera 100 > $SP/nino6/numeros.log 2>&1; tail -15 $SP/nino6/numeros.log
```

Mira cada 40 segundos El Español y siete webs más, con las noticias que enlazan. Termina solo, y avisa, cuando el registro dice **«✓ LISTO»**: los números están iguales en **dos fuentes** y guardados en `nino6/numeros.json`.
Si a las 12:15 falta una segunda fuente, busca una noticia de otro medio que traiga las terminaciones y dásela: `python3 $SP/nino6/numeros.py https://…`

## 2 · Leer lo que va a decir (5 segundos, no gasta nada)

```bash
bash $SP/nino6/fase-b.sh --ver
```

Enseña las tres frases y la tabla. **Compáralas con la web**. Si sale un aviso ⚠ de número repetido, míralo dos veces: puede ser verdad (en 2020 pasó).

## 3 · Hacerlo todo (8–10 minutos)

En segundo plano (`run_in_background`, con 1.800.000 ms de límite):

```bash
bash $SP/nino6/fase-b.sh > $SP/nino6/fase-b.log 2>&1; echo "código $?"; tail -40 $SP/nino6/fase-b.log
```

Rellena la constante, graba las tres frases, monta el vídeo, ajusta el volumen, hace la portada y el texto con las cifras y pasa el control. Acaba con **«✓ TERMINADO»**.

| Paso | Tarda | Voz |
|---|---|---|
| Números y comprobaciones | 2 s | – |
| Voz de las tres frases, oída por Gemini | 20–60 s | **≈250 caracteres** (de 220 a 280, según los números). El doble si hay que repetirlas todas |
| Vídeo (4 partes) | 5–8 min (8 con la máquina ocupada) | – |
| Volumen | 30–45 s | – |
| Portada | 6 s | – |
| Control (`mi-qc.sh`, parpadeos, números del texto) | 1 min | – |
| Hoja para mirar | 20 s | – |

Se puede repetir sin miedo: la voz buena se guarda y no se vuelve a pagar.

### Plan B: ElevenLabs sin créditos

Si ElevenLabs contesta 401 o 402, `fase-b.sh` se para, lo dice y propone esta orden (también en segundo plano):

```bash
bash $SP/nino6/fase-b.sh --voz-google > $SP/nino6/fase-b.log 2>&1; echo "código $?"; tail -40 $SP/nino6/fase-b.log
```

Hace lo mismo con la voz de Google de los Reels de antes del 11 de diciembre (Charon, español de España). Graba **las siete frases**, para que no se mezclen dos voces, y no gasta ni un crédito.

Ensayado de un tirón el 25 de diciembre con números inventados: siete frases a la primera en 40 segundos, acento de España, vídeo de 36,7 s, 8 minutos y medio en total sin contar la cola. Va al mismo ritmo que la voz de siempre (3,3 palabras por segundo), pero suena más aguda y más animada: se nota que es otra. Para oírla: `$SP/nino6/prueba/ensayo-google/es-no-tires-nino/es/reel.mp4`.

## 4 · Mirar (1 minuto)

- `$SP/nino6/MIRAR.jpg`: que **no** haya un letrero rojo arriba («PRUEBA»), y que las cifras de los zapatos, los regalos, el roscón, las bolas y la tabla sean las de la web.
- `out-reels/es-no-tires-nino/es/portada-diseno.jpg`: «¿Acaba en X, Y o Z? No lo tires».
- En el registro: «✓ los números están en el texto» y volumen entre −15 y −13 LUFS.

## 5 · Publicar (solo el supervisor)

La orden sale escrita al final del registro:

```bash
NODE_USE_ENV_PROXY=1 bash $SP/drive.sh /home/user/finanziapp/marketing/educativo/reprogramar.cjs es es-no-tires-nino --ya
```

Facebook sale en el acto; Instagram, en la siguiente pasada de la cola (5 minutos como mucho, más la pausa al azar). Lánzala **antes de las 12:45**.

## Si algo falla

| Qué dice | Qué hacer |
|---|---|
| ✗ SORTEO mal copiado (código 1) | Un número está mal. La línea dice cuál. Corrígelo (abajo, «A mano») y repite |
| ✗ una frase no dice el texto (código 3) | Repite la orden 3: solo se vuelve a grabar esa frase |
| ✗ ElevenLabs no tiene créditos (código 6) | Plan B: `bash $SP/nino6/fase-b.sh --voz-google` |
| ✗ falta la segunda fuente (código 4) | `python3 $SP/nino6/numeros.py <otra noticia>` y repite. Con prisa y permiso del supervisor: `fase-b.sh --forzar` |
| ✗ no hay vídeo (código 5) | Repite la orden 3: la voz ya está pagada |
| ⚠ solo falla el acento | Déjalo: la voz es de España |
| No salen las de tres o las de cuatro cifras | No hace falta nada: el vídeo sale sin ellas y manda a la lista oficial |
| La cola de montajes está ocupada | `fase-b.sh` espera su turno. Ese día no lances otros montajes desde las 11:30 |

## A mano, si no va ninguna web

La constante se llama **`SORTEO`** y está al principio de `/home/user/finanziapp/marketing/educativo/reels-voz/extenso-nino-tirar-es.js`, entre las líneas ▼▼▼ y ▲▲▲. Todo entre comillas y **con los ceros de delante**. Así quedaría con los números de 2026:

```js
const SORTEO = {
  primero: '06703', segundo: '45875', tercero: '32615',      // cinco cifras
  cuatro: ['3682', '1829'],                                  // las dos de cuatro cifras, o [] si no están confirmadas
  tres: ['367', '643', '156', '325', '511', '058', '457', '510', '861', '640', '400', '887', '392', '248'],   // las catorce, o []
  dos: ['27', '54', '37', '44', '94'],                       // las cinco
  reintegros: ['0', '1', '3']                                // los tres; uno es la última cifra del primer premio
};
```

Después: `python3 $SP/nino6/numeros.py --a-mano https://noticia-1 https://noticia-2` (coteja lo que has escrito), `bash $SP/nino6/fase-b.sh --a-mano --ver` y `bash $SP/nino6/fase-b.sh --a-mano`.

**Lo que el archivo comprueba solo**, y si falla no monta nada: que cada número tenga sus cifras (¿falta un cero delante?), que haya cinco de dos, catorce de tres (o ninguna), dos de cuatro (o ninguna) y tres reintegros, que uno de los reintegros sea la última cifra del primer premio y que los tres primeros premios sean distintos. Avisa, sin parar, si una terminación sale dos veces. Con la constante a ceros, el vídeo lleva un letrero rojo y `fase-b.sh` se niega a seguir.

## Para ensayar sin riesgo

`bash $SP/nino6/fase-b.sh --ensayo --voz-google` hace los siete pasos con números inventados. Todo queda en `nino6/prueba/ensayo-google/`, nunca en `out-reels/`, y no gasta créditos.
