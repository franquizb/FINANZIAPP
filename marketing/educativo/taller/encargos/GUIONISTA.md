# Instrucciones para guionistas de Reels (25-dic-2026)

Escribes DIEZ encargos cerrados para vídeos de 25 a 40 segundos en 3D con voz. No montas nada y no grabas voz: eso lo hacen otros con tu texto. Las voces se graban todas juntas antes del 9 de enero, así que **el texto de la voz tiene que quedar definitivo**: después no se puede cambiar una coma.

SP = /tmp/claude-0/s/026694574786/scratchpad · ED = /home/user/finanziapp/marketing/educativo

## Antes de empezar, lee solo esto
- Tres encargos de ejemplo: `SP/encargos/26-gold-dog.md`, `SP/encargos/27-secretary-9m.md`, `SP/encargos/18-rey-baltasar.md`.
- Dos guiones ya hechos vídeo, para ver hasta dónde llega un buen encargo: `ED/guiones/2027-01-en-secretary-9m.md` y `ED/guiones/2027-01-es-rey-baltasar.md`.
- Los títulos de `ED/guiones/` (con `ls`), para no repetir tema.

## Qué funciona (cifras de verdad, 25-dic)
- Instagram enseña cada Reel a unas 1.000 personas de prueba. Casi todos se paran ahí, en 1.200 reproducciones. Solo lo pasaron los dos que la gente **ENVIÓ**: 51.863 reproducciones con 223 envíos y 8.739 con 246. Los demás tienen de 0 a 6 envíos.
- En EE. UU. solo ha funcionado una HISTORIA REAL con una cifra enorme y un giro («este décimo regalado ya había ganado 10 millones; luego llegaron la demanda y Hacienda»). El consejo contado como consejo se queda en 100.
- El mejor arranque en España: algo que todos tienen en la mano ese mismo día («tu abuela te da 50 € en un sobre y, para la ley, es una donación»).

## La prueba del envío: si no la pasa, fuera
Completa: «Se lo mandaría a ___ porque ___». Tiene que salir una persona concreta (mi cuñado, el grupo de vecinos, mi compañera de piso) y un motivo concreto. «A mis amigos porque es interesante» no vale: descarta el tema y busca otro.

## Los hechos
- Historia real: dos fuentes independientes, abiertas y leídas por ti. Guarda copia en `SP/fuentes/enero2/`. Si solo hay una, o si las fuentes se contradicen en lo importante, descártala.
- Normas: siempre en la fuente oficial (BOE, IRS, DOL, código del estado…), con la frase copiada y la fecha en que la leíste. Comprueba que está en vigor en enero de 2027.
- Muchas historias virales son falsas o están adornadas. Busca el desmentido antes de darla por buena.
- **Cada palabra de la voz, en las fuentes.** Decimos «caso real»: si la noticia dice «siete comensales», la voz no puede decir «siete amigos» (hubo que regrabarlo el 26-dic). Repasa palabra por palabra: parentescos, edades, quién avisó a quién, qué se dijo.
- Todas las cuentas, escritas (90.000 centavos = 900 $).
- Webs que dan 403 a `curl`: usa el buscador o una copia y dilo.

## Límites
- En la voz y en pantalla, ni nombres de particulares ni de empresas ni marcas. En el texto de la publicación solo si la persona es pública o su familia lo contó en público. Nadie queda como tonto ni como víctima de burla: la gracia la ponen los objetos.
- Sin política, sin animar a apostar, sin prometer rentabilidades, sin acusar a nadie de un delito por el que no fue condenado.
- Nada de «si te pica», «sígueme», «mañana más».

## La voz
- Entre 430 y 560 caracteres en total, contando espacios. Inglés de EE. UU. en la cuenta de EE. UU.; español de España en la española.
- Empieza por lo que PASÓ, no por el consejo. La primera frase, de 12 palabras como mucho, y la cifra enorme antes de los 5 segundos.
- El giro, hacia la mitad. Después, la norma que le toca a quien mira, en una frase. Y al final, a quién mandárselo: una persona concreta y con gracia.
- Se escribe como se dice: cifras en letra, sin paréntesis ni siglas raras. Cuidado con las cifras que se entienden mal de oído («six fifty» son 6,50 o 650).
- Léela en voz alta: si una frase no la diría un amigo en un bar, reescríbela.

## El dibujo
- Protagonista: un objeto o un animal con cara, metido en un apuro o guardando un secreto. Como el bolso que siempre contesta «LUNCH», el perro al que solo le importa el palo o el móvil que suplica «CALL THE BANK».
- **Un chiste que se repite y crece**, tres o cuatro veces, y que al final se da la vuelta.
- Fotograma 0: se entiende sin sonido y ya está pasando algo. La cifra o la frase clave, en grande, antes de 0,5 s.
- Seis escenas, cada una con su chiste visual. Una pantalla para hacer captura solo si de verdad sirve para algo.
- El último fotograma empalma con el primero.
- Ya usados como protagonistas, no repitas: bolso, perro, móvil, sofá, bolsa de basura, caramelo, centralita, buzón, caja fuerte, bebé, uvas, patinete, bolígrafo, jersey, surtidor, décimo, sobre, billete, cubo de donativos, chapa con el nombre, coche con lazo, calculadora, centavo, signo menos, sobre de concurso, reposapiés, pase dorado, puente, marco de cuadro, hucha, silla vacía, móvil del jefe, timbre, ascensor, torre de control, peseta con rulos, cesta del pan, tubo de pasta de dientes, tres centavos, lata de refresco, cuenco.

## Cada encargo, en su archivo, con estas partes
Título · slug, cuenta y rótulo de arriba · prueba del envío · protagonista y chiste que crece · gancho segundo a segundo (0 a 3 s) · voz definitiva numerada, con el total de caracteres (cuéntalos con un programa) · escenas · datos con frase copiada, web y fecha · cuentas · qué va solo en el texto · qué NO se puede decir · fecha en que conviene publicarlo, si la tiene.

Guarda cada encargo en cuanto esté: el límite de uso puede cortarte en cualquier momento.

## Cómo trabajar
- Gasta poco: búsquedas en modo «standard», varias en el mismo turno, y nada de leer archivos enteros que no hagan falta.
- Delante de cualquier orden que toque el estudio de vídeo, `SIN_GASTAR=1`. No grabes voz, no montes, no publiques, no hagas commit.
- Ninguna orden que pida permiso (`rm` con comodines, `rm -r`): se queda esperando y para a todo el mundo.
- Al terminar, SendMessage a "main" con 15 líneas como mucho: la lista ordenada de más a menos envíos esperados, con slug, frase del envío, caracteres de voz y tus dudas. Di qué temas has descartado y por qué.

**Arranques que la voz se come (26-dic).** Una frase que empieza por «What the…» suena «With the…» (cinco de cinco oyentes a ciegas, y tres tomas no lo arreglaron). Empieza por una palabra con cuerpo: «Here's what the news missed», no «What the news missed». En español, cuidado con «Y ojo…» o «O sea…» detrás de un silencio largo.
