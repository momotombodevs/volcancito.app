# Auditoría de los textos de Volcancito

3 de diciembre de 2026 · Rama `feat/volcancito-primer`, revisión `d826ee6`.

Recorrí la portada y Ayuda como una persona que quiere saber si su hijo podría jugar y qué puede hacer hoy. Seguí los enlaces en escritorio y probé el menú a 390 px de ancho. En la versión revisada, ambas tiendas figuran como pendientes. Las propuestas de texto mantienen el tuteo que ya usa la web.

## 1. Portada y navegación

**Conservaría el titular y la G del guardabarranco.** «Con palabras de Nicaragua» cobra sentido al mirar el dibujo. Debajo ya se leen la edad y el precio. Si se quiere acortar ese párrafo, usaría «Juegos de letras y números con dibujos y voz para niñas y niños de 3 a 8 años. Gratis y sin anuncios».

**Cambiaría primero el botón «Muy pronto».** En móvil es la única acción destacada junto a «Menú». Al tocarlo se llega a «¿Jugamos?», donde los dos distintivos de tienda son texto. La página sí ofrece tres ejemplos de juego que se pueden ver ahora mismo.

| Elemento        | Texto propuesto       | Destino                             |
| --------------- | --------------------- | ----------------------------------- |
| Botón principal | Ver los juegos        | Sección de juegos, `/#como`         |
| Enlace del menú | Palabras de Nicaragua | Mosaico ilustrado, `/#palabras`     |
| Enlace del menú | Para familias         | Límites y perfiles, `/#papas`       |
| Enlace del menú | Ayuda                 | Instrucciones y contacto, `/ayuda/` |

El botón asume la función de «Cómo se juega». Los otros enlaces siguen el orden de lectura. Bajo la introducción bastaría una línea de texto que diga «En preparación para iPhone, iPad y Android».

<details>
<summary>Ver la portada y el menú en escritorio y móvil</summary>

![Portada de escritorio con la G, los dos distintivos y el botón Muy pronto](capturas/01-portada.jpg)
![Portada móvil con Menú y Muy pronto en la cabecera](capturas/09-portada-movil.jpg)
![Menú móvil abierto con los cuatro enlaces actuales](capturas/10-menu-movil.jpg)

</details>

## 2. Juegos y tarjetas

**Conservaría las tres demostraciones y las pondría antes de la lista de nueve juegos.** «Nueve juegos en una app» comunica cantidad. Quien eligió «Ver los juegos» quiere ver qué hace un niño con el dedo. Usaría «Así se juega» para el título y «Los nueve juegos» para la lista. Las nueve etiquetas actuales se parecen a botones y se comportan como texto.

La primera tarjeta dice «A de abeja», pero la pantalla fija muestra uvas, una vocal que falta y tres opciones. En las otras tarjetas también se puede describir exactamente lo que muestra el teléfono.

| Tarjeta propuesta  | Texto listo para usar                                   |
| ------------------ | ------------------------------------------------------- |
| Encontrar la vocal | Al ver las uvas, elige la «u» para completar «uva».     |
| Trazar un número   | Sigue con el dedo la línea de puntos para dibujar el 1. |
| Armar una oración  | Ordena las palabras para formar «El pato nada».         |

Dejaría «cinco preguntas» junto al ejemplo de Vocales, donde se ve la ronda. Bajo el encabezado de los nueve juegos parece describir también actividades tan distintas como Memoria y las fichas de Nicaragua.

<details>
<summary>Ver el catálogo y las tres tarjetas</summary>

![Los nueve nombres de juegos antes de las demostraciones](capturas/02-juegos.jpg)
![Tarjetas con las uvas, el trazo del número 1 y las palabras de la oración del pato](capturas/03-tarjetas.jpg)

</details>

## 3. Palabras de Nicaragua

**Conservaría el mosaico.** El guardabarranco, el gallo pinto y el sacuanjoche ya muestran qué distingue a Volcancito. El título «De la a a Nicaragua» obliga a releer dos aes seguidas y el párrafo enumera cosas que ya se ven.

Usaría **«Palabras de Nicaragua»** tanto en el menú como en el título. Debajo escribiría «En la app, tu hijo puede abrir la ficha del guardabarranco y escuchar dos datos sobre el ave». Así la familia descubre para qué sirven las fichas ilustradas. [Ficha del guardabarranco en la app](../../src/lib/screens.ts)

<details>
<summary>Ver el mosaico y su texto actual</summary>

![Mosaico con animales, comida, plantas y símbolos de Nicaragua](capturas/04-palabras.jpg)

</details>

## 4. Para familias

**Concentraría esta sección en lo que controla el adulto.** «Para dejarle el teléfono sin estar mirando la pantalla» presupone cómo quiere acompañar a su hijo. En la imagen se ven los perfiles, el tiempo de uso semanal y el límite diario.

Titularía la sección **«Tiempo de juego y perfiles»** y abriría con «Elige un límite diario y consulta el progreso de cada niño». Mantendría los valores de 15, 30 o 45 minutos y la opción sin límite. También conservaría el ejemplo de las estrellas de cada niño. El precio tiene un lugar claro en la portada y la explicación de los datos puede enlazar a Privacidad.

Hay un detalle importante para las instrucciones. En el video se lee **«Zona de papás»** y en la web se lee **«Zona de padres»**. Usaría «Para familias» como etiqueta editorial y comprobaría el nombre de la versión que se va a publicar para citarlo literalmente en Ayuda.

<details>
<summary>Ver el texto junto a los controles de la app</summary>

![Sección para padres junto al teléfono que muestra Zona de papás, Tiempo de uso y Límite diario](capturas/05-familias.jpg)

</details>

## 5. Preguntas de la portada y Ayuda

**Dejaría tres preguntas en la portada.** Hoy hay nueve y Ayuda muestra las mismas nueve respuestas. La que aparece abierta, «¿Qué es Volcancito?», vuelve a explicar la edad, el precio y la lista completa de juegos. El acordeón sí funciona y comunica cuándo está abierto.

| Pregunta para la portada              | Respuesta propuesta                                                                       |
| ------------------------------------- | ----------------------------------------------------------------------------------------- |
| ¿Puede jugar si todavía no sabe leer? | Sí. En Vocales escucha una pregunta, mira el dibujo y elige la letra que falta.           |
| ¿Se puede jugar sin internet?         | Sí. Los juegos que ya están en el teléfono funcionan sin conexión.                        |
| ¿Mi hijo necesita su propio correo?   | La cuenta la crea una persona adulta con su correo. Cada niño juega con su propio perfil. |

La respuesta sobre internet se limita al juego. Los Términos hablan del contenido que ya está en el teléfono y Privacidad explica que el progreso también se guarda en la nube. [Textos de la app](../../src/content/legal.json)

En **Ayuda** dejaría las instrucciones para agregar otro niño, cambiar el límite y borrar datos. Cambiaría «Las respuestas a lo que más nos preguntan» por «Cómo agregar un perfil, cambiar el tiempo de juego o borrar la cuenta». Para el borrado ya existe una guía con pasos y una alternativa para quien desinstaló la app. La enlazaría desde esa respuesta. [Página de Ayuda](../../src/pages/ayuda.astro) · [Guía de borrado](../../src/pages/borrar-cuenta.astro)

<details>
<summary>Comparar las preguntas de la portada con Ayuda</summary>

![Las nueve preguntas de la portada con la definición de Volcancito abierta](capturas/06-preguntas.jpg)
![Página de Ayuda que empieza repitiendo la definición, la edad y el precio](capturas/08-ayuda.jpg)

</details>

## 6. Cierre y pie de página

**Guardaría «¿Jugamos?» para cuando lleve a una descarga.** Por ahora terminaría las preguntas con un enlace «Ver ayuda y contacto». La mascota puede acompañarlo. Así una familia con una duda pendiente llega a las instrucciones y al correo de soporte.

En el pie priorizaría Ayuda, Privacidad, Términos y Borrar cuenta. El espacio que ocupa «llms.txt» en la navegación visible sirve mejor para el enlace a la guía de borrado.

<details>
<summary>Ver el destino actual de «Muy pronto» y los enlaces del pie</summary>

![Cierre de la página con la mascota, ¿Jugamos?, dos distintivos de tienda sin enlace y el pie](capturas/07-cierre.jpg)

</details>

## Cómo comprobar la mejora

Primero probaría el cambio de «Muy pronto» a «Ver los juegos». Tras cinco segundos en la portada, le preguntaría a una persona adulta para qué edades es la app, cuánto cuesta y dónde tocaría para ver qué hará su hijo. Después le pediría encontrar dónde se cambia el tiempo diario. Estas prioridades proceden del recorrido observado. La prueba con familias está prevista en el proyecto. [Plan de investigación](../user-research-plan.md)
