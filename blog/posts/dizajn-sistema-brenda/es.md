---
title: Qué es un sistema de diseño de marca y cómo empezar con una tarjeta
description: Crea un sistema de diseño para anunciar turnos de voluntariado. Vincula colores y logotipos a componentes y plantillas y comprueba dónde se reflejan los cambios.
tags: Branding, Sistema de diseño, Interfaces
---
Se han cubierto todas las plazas del turno de voluntariado. En la web, el botón de inscripción se ha vuelto gris. El correo sigue invitando a apuntarse. En las redes, una coordinadora ha tachado la fecha a mano. Tres personas recibieron la misma noticia y la comunicaron de tres formas distintas. De paso, han dado a entender que se canceló la actividad.

Vamos a crear un **sistema de diseño de marca** para este equipo. Reúne reglas, archivos y piezas reutilizables que cualquiera puede combinar para crear materiales. Empezaremos por la ficha de un turno. Nos mostrará por qué los colores necesitan nombres, cuándo vale la pena hacer un componente separado y cómo un cambio en el original puede dejar todo el sitio web intacto.

## Qué diferencia hay entre un sistema de diseño y un manual de marca

Supongamos que una [caridad](../logotip-dlya-nko/) pasa los fines de semana ayudando en un refugio de animales. Cada semana un coordinador anuncia el próximo turno. A veces el equipo necesita tres personas más para pasear perros. A veces tiene suficientes personas y necesita a los que se inscribieron para confirmar una nueva hora de reunión.

La guía para diseñadores especifica un verde para las pantallas, muestra el logotipo en las fotografías y da ejemplos de cómo el personal habla a los voluntarios. Un nuevo coordinador puede leerlo todo y aún así tiene que decidir qué poner en el espacio donde solía estar el botón de registro.

Dale a esa persona una tarjeta ya hecha con campos para fecha, lugar y tarea. Déjala elegir un estado llamado Full. La tarjeta ahora dice que el cambio se está llevando a cabo, muestra la hora y ofrece otras fechas a los nuevos visitantes. El coordinador puede concentrarse en si los hechos son correctos.

| Lo que el equipo tiene | Preguntar respuestas | Ejemplo |
| --- | --- | --- |
| [Identidad visual](../chto-takoe-firmennyj-stil/) | ¿Cómo nos reconocerá la gente? | Marca verde y fotografías del refugio |
| [Libro de marca](../chto-takoe-brendbuk/) | ¿Por qué miramos y sonamos de esta manera? | Razones de la paleta y ejemplos de mensajes |
| Sistema de diseño | ¿Cómo hago la siguiente tarjeta usando las mismas reglas? | Un elemento reutilizable con campos, estados e instrucciones |

El sistema de diseño no tiene forma de saber por sí solo que el sábado está lleno. Alguien tiene que ingresar esa información o conectar la página a los registros de reserva. Escribe quién puede cerrar el registro y dónde se registra la decisión. Esa es la primera dependencia que se establece antes de dibujar un botón.

## Cómo elegir la primera pieza de la biblioteca común

Ponga algunos anuncios recientes al lado. Abra la página de reserva, el correo electrónico, un post social y el aviso impreso en el refugio. Marque las piezas que tienen en común. Use un segundo color para los hechos que no están de acuerdo. Vale la pena investigar un desajuste en los tiempos de llegada incluso si la tipografía es impecable.

Supongamos que el sitio web obtiene el tiempo del horario. El autor del correo electrónico lo copia del mensaje de la semana pasada. El editor social pregunta en un chat grupal. La persona del refugio imprime una captura de pantalla el viernes por la mañana. Cuando el comienzo se mueva una hora más tarde el viernes por la tarde, ¿cuál de esos cuatro cambiará?

Elija una sola entrada de programación como fuente para la fecha, hora y dirección. Haga que el sitio web la lea directamente cuando sea posible. Dé a los otros editores un enlace a esa entrada exacta y una forma de escuchar los cambios. Acordar quién llama al refugio para reemplazar la impresión cuando llega una actualización tarde.

Ahora volvamos a los cuatro ejemplos. “Sábado, comienza a las 10” aparece en varios lugares. La descripción completa de lo que hay que traer aparece en uno solo. Eso nos da un límite útil. Haga que la hora y el estado sean parte de la tarjeta compartida. Deje una lista de equipos más larga para la página de detalles del turno.

## Qué es un token y por qué un mismo verde tiene tres nombres

En diseño, un **token** es un valor con nombre que se puede reutilizar. El diseñador lo elige en una biblioteca y el desarrollador utiliza el nombre equivalente en los estilos de la web. La parte útil es lo que sucede cuando dos cosas que se ven iguales hoy necesitan cambiar independientemente.

Imagina una [paleta para la asociación](../kak-podobrat-cvetovuyu-palitru-brenda/). El verde principal es #14633E. Aparece en el logotipo, en el fondo del botón principal y en el texto «Plazas disponibles». El equipo decide cambiar el fondo del botón. ¿Deben cambiar a la vez el logotipo y el aviso de disponibilidad?

Dale a cada uso un nombre que describa su trabajo. Los tres pueden apuntar a la misma muestra por ahora.

| Nombre en el sistema | Trabajo | Valor inicial |
| --- | --- | --- |
| `green-700` | Swatch en la paleta | `#14633E` |
| `brand-primary` | Color principal de la marca | `green-700` |
| `action-primary` | Antecedentes del botón principal | `green-700` |
| `status-open` | Texto anunciando lugares abiertos | `green-700` |

Para cambiar el botón, apunte `action-primary` a otro color aprobado. Las otras dos referencias permanecen donde estaban. Para revisar el verde original en cualquier lugar donde todavía se aplique, cambie la muestra. Estas dos ediciones tienen consecuencias muy diferentes. Compruebe el contraste de la etiqueta del botón contra su nuevo fondo en cada estado.

### Cuándo dejar de inventar nombres

Piense en un cambio que requeriría un comportamiento diferente. En un [fondo oscuro](../logotip-dlya-temnoj-temy/) el texto de disponibilidad puede necesitar ser mucho más claro mientras el logotipo se encuentra en su propio panel pálido. Los roles separados ganan su lugar aquí. Dos cartas idénticas en sábados consecutivos pueden compartir los mismos nombres.

Pruebe el mismo enfoque con tipo. De acuerdo en el estilo para el nombre de turno, fecha y detalles de apoyo. Si el equipo utiliza una [fuente variable](../variativnye-shrifty/), registrar la configuración de esos roles. Un colega debe ser capaz de establecer un nuevo titular sin tratar de reconstruir una posición deslizante a partir de una captura de pantalla.

## Cómo convertir reglas en un componente

Cree una tarjeta para el próximo turno. Ponga la fecha y la hora en la parte superior. Debajo de eso, déle a la tarea un nombre claro, luego el lugar de reunión y una línea corta sobre la disponibilidad. Termine con la siguiente acción útil. Llene todo con detalles reales de un turno antes de decidir cuánto espacio reservar.

Convierte ese bloque en un **componente**, una pieza reutilizable con campos y variantes definidos. Un coordinador que cree la tarjeta de la próxima semana debería poder cambiar el refugio y la tarea sin mover la fecha, elegir un nuevo verde o volver a dibujar el botón. Ponga los diferentes estados uno junto al otro.

![Ficha del turno antes y después del cambio de las 10 a las 11](/assets/blog/dizajn-sistema-brenda/example.webp "Primero hay que apuntarse y luego confirmar la nueva hora. ¿Qué texto pondrías en cada botón?")

| Estado | Qué decirle al lector | Acciones para ofrecer |
| --- | --- | --- |
| Abrir | Necesitamos tres personas más | Registrarse |
| Lleno | Todos los lugares tomados, cambio adelante | Ver otras fechas |
| Cancelado | Por favor, quédense en casa este sábado | Elija otro turno |
| Reprogramado | Inicio movido del 10 al 11 | Confirmar la nueva hora |

Compara la segunda y tercera fila. Los nuevos visitantes no pueden unirse a ninguno de los turnos. Alguien que ya se ha registrado debe salir de casa para uno y quedarse en casa para el otro. Un botón desactivado en ambos lugares oculta la diferencia más importante. Mantenga las palabras visibles cuando el color y la interacción no estén disponibles.

Vuelva a pasar por cada fila como voluntario registrado. Para un turno completo, esa persona puede querer instrucciones o una forma de renunciar a un lugar. Un posible voluntario quiere otra cita. Si la página sabe quién ha iniciado sesión, use esa información para elegir la acción. Si no lo hace, etiquete ambas rutas claramente.

### Textos largos y campos vacíos

Reemplaza “Riverside Shelter” por “Temporal Centro para el Cuidado de Animales del Distrito Norte”. Prueba el diseño de teléfono más estrecho. ¿La dirección hace que la hora de inicio se pierda de vista? Deje que el nombre se envuelva y compruebe dónde comienza una tarjeta adyacente. Una fila ordenada de igual altura puede llegar a costa de la última palabra de la dirección.

Retire la fotografía. Duplique la tarjeta junto a una versión con una fotografía. Compruebe si un espacio en blanco sobrevive o una línea de tipo blanco desaparece sobre un fondo blanco vacío. Utilice la misma prueba para una nota opcional del coordinador. Un campo vacío debe tener un resultado definido.

Prepare ejemplos con uno, dos y cinco lugares restantes. Asegúrese de que la oración se lea naturalmente en cada caso. Pruebe otro idioma con una fecha más larga u otro orden de palabras. La [guía de localización](../lokalizaciya-brenda/) explica cómo probar nombres y etiquetas que se alargan al cambiar de idioma.

## Cuándo conviene separar las plantillas

Un sitio web puede mostrar el estado actual cuando alguien abre una tarjeta. Un correo electrónico que ya ha llegado puede permanecer sin cambios en una bandeja de entrada durante días. Una imagen social puede seguir circulando mucho después de que un voluntario la reenvía. Decida qué datos puede llevar cada medio de manera segura y cómo puede un lector alcanzar el horario actual.

Para el correo electrónico de confirmación, ponga la fecha y la dirección en texto ordinario que la gente pueda copiar. Incluya un enlace al turno específico. Si la hora cambia, envía una actualización a las personas afectadas y pon los tiempos antiguos y nuevos cerca del principio. Una plantilla actualizada no editará el mensaje de ayer.

Para una imagen social, mantenga la fecha, la tarea y el nombre de la organización benéfica en grande. Ponga el enlace de reserva en vivo en el texto que lo acompaña. Considere cómo se leerá la imagen después del último lugar. La promesa de que tres lugares aún están abiertos puede sobrevivir al hecho por varios días.

Elija una versión de la marca para cada plantilla. Un correo electrónico ancho puede acomodar el nombre. Una pequeña pestaña del navegador necesita una forma simple. La guía de [favicons en la búsqueda](../favicon-v-poiske-i-nejrosetyah/) explica de dónde viene ese pequeño archivo y cómo comprobarlo por separado del encabezado de la página.

Intenta buscar la nueva hora de inicio en la búsqueda. Si la respuesta sigue diciendo diez, primero averigua de dónde vino ese número. La [guía para comprobar si un sitio busca respuestas de IA](../sajt-dlya-nejrosetej-geo/) muestra cómo distinguir una página obsoleta de una referencia obsoleta a ella.

## Por qué un cambio en la biblioteca no llegó a la web

El diseñador ha cambiado el fondo del botón en la biblioteca compartida. El color antiguo todavía aparece en la programación. Abra una tarjeta específica en el diseño de trabajo y siga el botón hasta el original. Puede ser una copia separada, tener una anulación local o estar esperando una actualización de la biblioteca.

Si el diseño es correcto, abra la página en vivo y pida a un desarrollador que trace el color que está usando el navegador. ¿El botón se refiere al color de la acción o a un valor fijo copiado hace meses? Compruebe si la implementación ha recibido el cambio. Publicar una actualización dentro de una herramienta de diseño puede dejar el código del sitio web exactamente como estaba.

Por último, abra el sitio en un teléfono. El formulario móvil puede provenir de una plantilla diferente o un servicio de registro con sus propias configuraciones. Anote eso al lado del ejemplo. La próxima vez que el equipo cambie el botón, sabrán en qué segundo lugar verificar.

:::tip Cómo probar la conexión sin tocar los materiales publicados
En una copia de trabajo privada, dele brevemente al botón principal un color de prueba visible. Abra el listado, los detalles del cambio y el formulario de registro. Registre qué botones cambiaron y cuáles se quedaron en el lugar. Restaurar el valor original antes de compartir el archivo. Repita la prueba por separado en una copia de desarrollo del sitio si necesita verificar la implementación.
:::

## Cómo mantener la utilidad de un sistema pequeño

Nombra a la persona que acepta cambios en la tarjeta. Para cada cambio, mantén un motivo breve, un ejemplo y una lista de lugares para verificar. “Agregó un estado reprogramado después de que dos voluntarios llegaron a las diez” le dice al siguiente diseñador por qué ambas veces deben permanecer en la pantalla.

Muestre un caso en el que el componente no pertenezca. La organización benéfica también acepta solicitudes para transportar un perro a otra ciudad. No hay tiempo de reunión común. Los voluntarios necesitan la ruta, el tamaño del transportista y una forma de elegir una etapa del viaje. Rellene esos datos en el campo de dirección y algunas de las condiciones se perderán. Dé el viaje su propia forma. El botón, los estilos de campo y los mensajes de error pueden permanecer compartidos.

Esa excepción ayuda al siguiente diseñador a decidir qué pedir prestado, ya que pueden ver dónde termina el trabajo de la tarjeta de cambio y usar las piezas más pequeñas en un orden diferente.

Ejecutar la primera prueba en el próximo turno real. Dar el coordinador de la programación y la biblioteca. ¿Pueden anunciar la fecha, cerrar el registro y notificar a las personas que se inscribieron sin pedirle a un diseñador que se mueva? Observe el momento en que alcanzan una captura de pantalla o escriben una etiqueta a mano.

Después de unas cuantas rondas, compruebe qué plantillas usa la gente. Un equipo pequeño puede posponer las que nunca han salido del archivo de ejemplo. La [guía del logotipo de la startup](../logotip-dlya-startapa/) aplica una prueba similar al primer conjunto de materiales de la marca.

Ahora puedes comprobar [la consistencia de la marca](../soglasovannost-brenda/) con una sola pregunta. El sábado está lleno. ¿Puede un voluntario mirando la tarjeta, el correo electrónico o un anuncio compartido decir si aún deben venir? Si la respuesta es clara en los tres lugares, su primer componente ha hecho un trabajo útil.