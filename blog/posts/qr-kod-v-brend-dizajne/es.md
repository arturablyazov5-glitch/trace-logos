---
title: Cómo calcular el tamaño de un código QR y probarlo en el envase
description: Prepara el texto, calcula la zona libre y prueba el código en una bolsa o caja llena. Distingue un problema de lectura de un fallo en la página de destino.
tags: Código QR, Diseño, Envases
---
Una bolsa de café promete una receta de café de filtro. Apuntas el móvil al código QR y acabas en la página de inicio del tostador. La cámara leyó el código al primer intento. ¿Dónde están las instrucciones para preparar esos granos en concreto?

Siga a un cliente durante todo ese viaje antes de aprobar el empaque. Pídale que encuentre la receta, prepare la primera taza y le muestre dónde encontró la cantidad de agua que debe usar. Verá qué problemas puede solucionar el diseñador de envases, dónde puede ayudar la impresora y qué preguntas pertenecen al editor del sitio web.

Tome un rango ficticio de tres cafés con una receta diferente para cada uno. El equipo quiere una plantilla de etiqueta común, un nombre de variedad prominente en el frente y un código QR que se ajuste a la identidad visual. Necesitan una prueba de impresión que puedan firmar y una prueba que puedan repetir cuando los granos, las direcciones de las páginas o el material de la bolsa cambien.

## Empieza por la promesa

Pon una bolsa y un teléfono sobre la mesa. Termina la frase "Saqué mi teléfono porque quería..." Un cliente puede querer saber cuánto café moler por taza. Otro quiere reordenar los mismos granos. Una tercera persona quiere verificar la fecha de tueste. Escribe sus palabras exactas. Luego decide qué respuestas caben en la bolsa. La fecha puede ir a lo largo de la costura. Una sola línea puede dar la proporción de café a agua. Una receta paso a paso con fotografías gana el viaje a una pantalla.

Eso le da una leyenda como "Cómo preparar este café con filtro". Tienes una acción, un método y una razón para usar el código en esta bolsa. Compare eso con "Escanearme". Un cliente tiene que sacar un teléfono y abrir el enlace para descubrir lo que significa el segundo mensaje. Pruebe el título cubriendo la plaza con papel. Pregunte qué espera ver la gente. Si esperan un video y tienes instrucciones escritas, prueba "Una receta de cinco pasos".

Deje una dirección corta junto al código para cualquiera que quiera escribirla. Pídale a un colega que la lea en voz alta por teléfono. Si tienen que explicar letras mayúsculas, distinguir un cero de una O y repetir los guiones dos veces, pregunte a quien administra el sitio para un camino más simple. Agregue un enlace regular a la lista de productos para los compradores que ya están mirando la bolsa en un teléfono.

Use el nombre en la etiqueta como encabezado de la página. Muestre el método, el peso del café y el volumen de agua inmediatamente debajo. La oferta para comprar otra bolsa puede esperar hasta después de las instrucciones. Si el tercer café tiene solo una guía general de preparación, ajuste el título en esa etiqueta antes de que el diseñador duplique el diseño en toda la gama.

## Tres bolsas para tres destinos

Asigne a cada versión un número de producción corto. Llévelo a través de la etiqueta, la ilustración del código y la lista de páginas del editor. Estas rutas de ejemplo son relativas al sitio web. Codifica la URL completa incluyendo el dominio en cada cuadrado.

| Prueba | Texto | Ruta | Destino previsto |
| --- | --- | --- | --- |
| 01 | Café de filtro en cinco pasos | /brew/sun | Bolsa clara, receta de café de filtro |
| 02 | Preparar en la taza | /brew/hill | Bolsa verde, receta en taza |
| 03 | Métodos de preparación | /brew/lake | Bolsa azul, selección de métodos |

Una confusión es fácil de pasar por alto si revisa cada archivo de forma aislada. Los tres códigos escanean y las tres páginas se cargan. Desplaza las pruebas y dárselas a una persona. Dé la tabla a otra. El primero lee el número en el papel y el encabezado en la pantalla. El segundo coincide con el par de la tabla. Esto atrapará una plantilla en la que alguien cambió el color y el título y dejó el código anterior en su lugar.

Una ruta estable permite al editor actualizar una receta en la misma dirección. Si el sitio se mueve, el propietario tendrá que mantener la URL original funcionando o redirigirla a la nueva receta. Averigúe quién controla el dominio y quién puede cambiar el destino dentro de un año. La plaza impresa todavía estará en los estantes de la cocina mucho después de que el contratista se vaya.

## Incluye el margen libre en las medidas

Amplía el primer código. Cada cuadradito de la cuadrícula es un módulo. Un código QR estándar necesita un margen vacío de cuatro módulos a cada lado. La [guía de tamaños del desarrollador](https://www.qrcode.com/en/howto/code.html) incluye un ejemplo resuelto. Mide desde el borde de la matriz. Mantén el texto, los bordes, los patrones de fondo y los bordes de las fotografías fuera de esa tira.

Supongamos que la primera matriz tiene 29 módulos de ancho. El diseñador elige un ancho de módulo de 0,5 mm para la prueba. El patrón ocupa 14,5 mm. Cada margen agrega 2 mm. Permite 18,5 mm en ambas direcciones. El título y cualquier marco van fuera de ese cuadrado. Elegimos el tamaño del módulo para la aritmética. El equipo acordará el tamaño de producción con la impresora después de las pruebas.

![Cuadrícula QR con un margen de cuatro módulos](/assets/blog/qr-kod-v-brend-dizajne/example.webp "El patrón ocupa 29 módulos. Al añadir cuatro a cada lado, se necesita espacio para imprimir 37.")

Compruebe si la ilustración suministrada ya incluye los márgenes. Si la imagen completa mide 18,5 mm y puede contar cuatro celdas vacías alrededor del patrón, la asignación ya está allí. Si alguien recorta el fondo blanco a los cuadrados oscuros, restaure el espacio despejado en el diseño. Es fácil perder ese error en una mesa de trabajo blanca. Desliza un rectángulo brillante detrás de la ilustración y observa lo cerca que está de la cuadrícula.

La segunda etiqueta tiene una dirección más larga. Supongamos que la nueva cuadrícula tiene 33 módulos. Al mismo paso necesita 20,5 mm, incluidos los márgenes. Fijándola en el cuadrado original reduce el tamaño del módulo a aproximadamente 0,45 mm. Haga una nueva prueba. El tamaño de la cuadrícula depende de la versión del código, la cantidad y el tipo de datos y el nivel de corrección de errores. Compruebe las tablas [versión y capacidad](https://www.qrcode.com/en/about/version.html) para obtener los detalles.

:::warning Qué mide el porcentaje de corrección
La [especificación de corrección de errores](https://www.qrcode.com/en/about/error_correction.html) describe la recuperación en términos de palabras de código, unidades de datos. Ese porcentaje no puede decirle cuánta superficie puede cubrir con ilustraciones. Si el escrito requiere una marca dentro de la matriz, siga la guía separada para [hacer un código QR con un logotipo](../qr-kod-s-logotipom/) y pida una prueba de control sin el inserto.
:::

## Dónde puede aparecer la marca

Para este rango, el logotipo permanece fuera del margen claro. Por encima del cuadrado, establezca el método de preparación en el mismo tipo que el nombre del café. Ponga la dirección a continuación. Extienda el panel de color hasta el borde de la etiqueta en el lado del texto. Imprima el código en tinta oscura sobre un fondo claro. Las instrucciones estarán en un lugar familiar, cualquiera que sea el café que el cliente elija la próxima vez.

Supongamos que el director de arte quiere módulos de color verde oscuro y esquinas redondeadas. Haga un control negro y una prueba verde con geometría idéntica. Para la tercera prueba vuelva al negro y cambie solo la forma. Numera las espaldas. Si cambias el color, la forma y el papel juntos, un escaneo fallido te dice poco sobre qué cambio revertir.

Sostenga la bolsa a la distancia del brazo. ¿Qué llama la atención primero, la receta o el marco decorativo? Gire la bolsa e intente leer el título. Nuestra guía de [logos en el empaque](../logotip-na-upakovke/) cubre el nombre en la parte frontal. Aquí necesita una superficie que un cliente pueda sostener cómodamente frente a una cámara.

## Cómo ganar espacio en una etiqueta estrecha

Vuelve al segundo cálculo. Hay exactamente 20 mm antes del pliegue. Un cuadrado de 20.5 mm lo cruzará. Verifica la dirección para un nombre de campaña largo. ¿Puede el editor reemplazarlo por una ruta corta permanente en el mismo sitio? Generar un código nuevo y contar los módulos nuevamente. Incluso una dirección mucho más corta puede dejar la cuadrícula sin cambios si los datos aún se ajustan a la misma versión.

Si eso falla, corte dos tiras de papel a la anchura de la etiqueta. Ponga el título junto al código en una y encima de ella en la otra. El primero cruza el pliegue. El segundo empuja la historia del tostador hacia abajo en la bolsa. Corta la frase que repite el frente y mira cuánta altura libera. Consulta la información del producto con la persona responsable del etiquetado. Guarda el espacio que tienen reservado para los detalles requeridos.

¿Podría la receta ir en una tarjeta en la caja de envío? Repita el nombre de la variedad en la tarjeta. Pida a un empacador que ensamble un pedido de dos cafés diferentes con las inserciones correctas. Si tienen que volver a abrir la caja para comprobar el emparejamiento, la decisión añade trabajo a cada envío. Una dirección corta impresa en la bolsa y un enlace directo en el correo electrónico de confirmación podrían ser más fáciles.

Las bolsas de venta llegan sin esa caja. Enumere las piezas que los clientes realmente se llevan a casa a través de cada canal de ventas. Solo la bolsa va a todas partes en este ejemplo. El equipo mueve el panel a la etiqueta trasera más amplia y ordena una prueba para cada café.

## Qué problemas oculta una prueba en plano

Llena la bolsa a su peso normal de venta y séllala. La etiqueta estaba plana sobre el escritorio. Ahora su borde se envuelve alrededor de un refuerzo lateral. Si toma ambas manos para suavizar la bolsa, ¿cómo sostendrá el cliente el teléfono? Mueva el panel hacia el centro de la zona plana y repita. Abra la bolsa, vierta la mitad del contenido y pruebe una vez más.

Para una caja de cartón, ensambla la pieza en blanco y cierra la solapa. Supón que la cinta cruza una esquina del código. Aparece una franja de resplandor debajo de una lámpara. Mueva la cinta primero, manteniendo el código en su lugar. Luego intente otro lado de la caja. ¿Qué arreglo puede reproducir el personal a mano cientos de veces? Tome una foto de un cartón terminado que muestre dónde debe detenerse la cinta.

Con una etiqueta transparente, compruebe lo que se muestra a través de los cuadrados pálidos. Pegue una muestra en papel blanco y otra en un frasco lleno. Si el contraste cae en el frasco, pida a la impresora un respaldo opaco. Solicita el mismo acabado que planeas pedir. Una impresión mate de oficina te dice muy poco sobre reflexiones sobre película brillante.

## Anota dónde se interrumpe el intento

Prueba varios teléfonos que tus clientes realmente usen. Empieza con la cámara normal y deja que el cliente recoja la bolsa de forma natural. Permita que terminen sin entrenamiento. Registra si se mueven a una ventana, giran la bolsa o cambian la distancia. Repita con el control en el mismo lugar.

- **No encontraron el código.** Mira dónde se ven después de leer el nombre del café. Mueva el título más cerca de las instrucciones o déles una señal clara en la parte posterior.
- **La cámara no mostró ningún enlace.** Comparar con el control. Compruebe los pliegues, reflejos, márgenes claros y el tamaño del módulo impreso.
- **Apareció la dirección pero la página no cargó.** Copielo desde la pantalla, ábralo manualmente y compárelo con la tabla del editor. Compruebe la conexión y redirige.
- **La receta era para otro café.** Retén esa etiqueta. Haga coincidir el número en el archivo de diseño, el archivo de impresión y la bolsa terminada.

"Funciona bien" da poco para el turno siguiente. Prueba un registro que alguien pueda reproducir un mes después. "A prueba 02, bolsa llena, luz de arriba. Link apareció después de girar la bolsa. El brillo cubría la esquina superior en la posición inicial. Prueba mate escaneada inmediatamente. Se abrieron las instrucciones de la taza". Esta nota ficticia ya le indica qué muestra mostrar a la impresora.

## Qué guardar para la próxima tirada

Presentar la [ilustración vectorial](../vektor-i-rastr-raznica/), dimensiones incluyendo márgenes, una foto de la bolsa llena y la tabla de direcciones con el diseño aprobado. Registrar el material probado. Ponga un panel de muestra con un título y espacio para la dirección corta en el [sistema de diseño de marca](../dizajn-sistema-brenda/). El diseñador puede reemplazar el contenido y recalcular la cuadrícula para la siguiente variedad.

Cuando llegue la entrega, extraiga diferentes variedades de varios cartones. Combínalas con las pruebas firmadas y abra las recetas de las etiquetas de producción. Guarde una bolsa de cada variedad para el próximo movimiento del sitio web. El editor puede repetir el viaje exacto disponible para alguien en casa.

¿Qué sucede cuando los granos se agotan? Mantenga la receta en línea y etiquete el lote agotado. Ofrezca una variedad similar a través de un enlace separado. Quien haya abierto la última bolsa esta mañana todavía quiere saber cuánta agua verter.