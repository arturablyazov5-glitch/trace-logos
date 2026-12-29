---
title: Cómo añadir un logotipo a un código QR y probar la impresión
description: Crea un código QR sencillo y otro con la marca, calcula los márgenes en milímetros y prueba con varios teléfonos para averiguar por qué falla la lectura.
tags: Código QR, Branding, Tutorial
---
Guarda una copia del código QR antes de añadir el logotipo. Imprime el cuadrado original junto a la versión con la marca, ambos del mismo tamaño. Si a la cámara le cuesta leer la tarjeta, las dos muestras te ayudarán a decidir enseguida si conviene reducir el logotipo o revisar la impresión.

Supongamos que está preparando una tarjeta de presentación para un expositor. Alguien en el stand quiere abrir el catálogo de productos y guardar un enlace. Hay espacio para un cuadrado de 24 milímetros a cada lado en la parte posterior de la tarjeta. El organizador quiere el emblema del taller en el centro. Sigamos este ejemplo desde la elección de una URL hasta la aprobación del archivo. Todas las dimensiones se refieren a esta tarjeta en particular.

:::note Elige primero el lugar del logotipo
La opción de impresión más predecible mantiene el código intacto. Ponga el emblema por encima del título fuera del margen claro. Si el cliente lo quiere dentro de la red, prepare esa versión para la comparación y mantenga la primera disponible.
:::

## Qué codificar para que quepa en una tarjeta

Comience en un teléfono. Abra la página del catálogo sin iniciar sesión e intente encontrar el producto en exhibición. El equipo de ventas podría haber enviado un enlace general de la tienda con la colección correspondiente de cinco páginas. Pide un enlace directamente a la colección. Ahora puedes probar el título "Ver la colección de iluminación" literalmente.

Pegue la URL completa, incluido HTTPS, en el campo de enlace. Compruebe si hay un espacio posterior, un paréntesis de cierre de un correo electrónico o un punto copiado de una oración. Antes de generar la imagen, abra la dirección pegada de nuevo en una ventana separada. Registre la cadena exacta junto al nombre de la ilustración en la hoja de trabajo de la impresora.

Una URL larga con parámetros de campaña puede requerir una cuadrícula más densa. Si el taller tiene un sitio web, discuta una ruta corta en su propio dominio. Haga que abra la sección directamente o redirija a la URL larga. En el segundo caso, pruebe ambas direcciones. Quien administre el sitio necesita saber a dónde deben ir los visitantes después de que termine la exposición.

Un enlace corto de terceros introduce una dependencia de ese servicio. Lea los términos que se aplican después del período de prueba y compruebe qué dominio muestra una cámara antes de abrir el enlace. El contenido de un código estático impreso permanece igual. El control de la dirección de destino le permite cambiar la página más tarde.

A veces un visitante necesita el número de teléfono del fabricante en el acto, en algún lugar con Internet poco fiable. Considere la impresión del número como texto ordinario. Puede codificar una tarjeta de contacto directamente en el código QR, en cuyo caso, compare la nueva densidad de la cuadrícula y ver cómo los diferentes teléfonos interpretan los campos de contacto. Para nuestra exposición, mantendremos el enlace de la colección e imprimiremos una breve dirección al lado.

Organizar los datos de contacto en la parte posterior e imprimir [la tarjeta de visita en tamaño real](../logotip-dlya-vizitki/). Mantenga una dirección corta al lado de la plaza para que un visitante puede escribir en un navegador de escritorio.

## Cómo obtener dos archivos comparables

Para una prueba, usa un generador que acepte tu propia imagen y exporte SVG, como [QRCode Monkey](https://www.qrcode-monkey.com/). Elige URL, pega la dirección, mantén los cuadrados negros sobre blanco y crea el primer código. Descárguelo, ábralo fuera del generador y léalo con una cámara. Compare la dirección mostrada con el brief.

Prepare un símbolo compacto. Un logotipo tipográfico completa con un eslogan pequeño tendría espacio para unos pocos trazos en el centro del código. Vea cómo un [símbolo difiere de un logotipo completo](../vidy-logotipov/) o compare versiones en el [catálogo](../../logos/). Para el taller tomaremos una silueta de lámpara simple sin letras, cordón colgante o rayos de luz delgados.

![El mismo código QR antes y después de añadir un símbolo central](/assets/blog/qr-kod-s-logotipom/example.webp "Los dos llevan a la portada de Trace Logos. Escanéalos desde la misma distancia y luego aleja la pantalla.")

Si el generador le permite elegir la corrección de errores, configúrelo en H para el experimento de superposición antes de guardar cualquiera de las muestras. Si la configuración está oculta, compruebe la documentación para el modo utilizado cuando se agrega un logotipo. No puedes asumir que cada aplicación elige automáticamente H. Para una comparación precisa, comienza con un código guardado en un nivel conocido y duplicalo en un editor.

Agregue el logotipo a través de la sección Agregar imagen de logotipo o colóquelo sobre la cuadrícula en una capa separada en la copia. Busque debajo de las partes transparentes del dibujo. Si aparecen cuadrados negros entre los trazos de la lámpara, pruebe con un fondo ligero. Al evaluar la cobertura, cuente todo el fondo hasta su borde exterior, incluidos los márgenes blancos en el archivo original.

Apila las dos exportaciones y cambia la capa superior. Las cuadrículas fuera del emblema deben coincidir si quieres probar el dibujo solo. Un generador puede elegir una nueva disposición de celdas oscuras al crear el segundo código. Ambos pueden almacenar la misma URL. Para una prueba controlada, vuelva a una copia de la primera exportación y compare las versiones con el mismo patrón.

## Por qué no puedes tapar un cuarto del cuadrado

Cada cuadradito de la cuadrícula se llama módulo. El lector localiza el patrón, determina la posición de la cuadrícula y lee los valores de los módulos. El código QR incluye datos adicionales para recuperar información. La corrección de errores Reed–Solomon trabaja con grupos de bits llamados palabras de código. Cada palabra de código del QR contiene ocho bits.

En su [explicación de corrección de errores](https://www.qrcode.com/en/about/error_correction.html), el desarrollador del formato da cifras aproximadas relativas al número total de palabras de código. Utilice éstas para comparar niveles al elegir la configuración del generador.

| Nivel | Porcentaje aproximado de palabras de código recuperables |
|---|---|
| L | 7 % |
| M | 15 % |
| Q | 25 % |
| H | 30 % |

El mismo cuadrado blanco puede cubrir varios bits de una palabra clave o tocar partes de otras diferentes. La posición importa. Partes de la cuadrícula también ayudan a la cámara a localizar el código e interpretar su estructura. Un fallo en esa etapa podría detener el escáner antes de que pueda utilizar los datos de recuperación.

:::warning Los porcentajes no determinan el tamaño del logotipo
Un respaldo que cubre una quinta parte del ancho y una quinta parte de la altura ocupa una vigésima quinta parte del área, o 4%. Restar cuatro de treinta no te dice nada sobre la capacidad de corrección de errores restante. Incluso una medición exacta del área responde solo a una pregunta geométrica.
:::

Conserva los tres cuadrados grandes de las esquinas y las tiras de luz alrededor de ellos. Mantén intactas las celdas alternas entre marcadores. Busca pequeños cuadrados de alineación dentro del campo. Su número y posición depende de la versión, por lo que incluso el centro geométrico puede estar ocupado. Si no está seguro de qué partes son patrones funcionales y cuáles llevan datos, coloque el logotipo fuera.

La corrección más alta requiere espacio. Mover de M a H para una URL puede aumentar el número de celdas. En un área fija en una tarjeta de visita, eso hace que cada celda sea más pequeña. Compara ambos códigos simples en papel antes de agregar ilustraciones. A veces acortar una dirección por unos pocos caracteres ayuda más si eso permite una versión más pequeña.

## Cómo pasar de módulos a milímetros

Los códigos QR estándar vienen en [40 versiones](https://www.qrcode.com/en/about/version.html). El primero tiene 21 módulos en cada lado, cada versión posterior agrega cuatro y la última tiene 177. Estos números excluyen el margen claro. Las [instrucciones de tamaño](https://www.qrcode.com/en/howto/code.html) especifican una tira vacía de al menos cuatro módulos de ancho en los cuatro lados.

Supongamos que nuestro generador produce la versión 3. La red es de 29 celdas de ancho. Suma cuatro a la izquierda y otras cuatro a la derecha. Eso da 37 módulos a través de todo el ancho. Divide los 24 milímetros disponibles por 37. Cada celda mide aproximadamente 0,649 milímetros, y la franja blanca a cada lado tendrá aproximadamente 2,59 milímetros de ancho.

Vamos a comprobar el cálculo a la inversa. Si la impresora propone un módulo de 0,6 milímetros, todo el cuadrado con márgenes tomará 22,2 milímetros. Eso deja otros 1,8 milímetros en nuestra área. Centrándolo da 0.9 milímetros a cada lado más allá del margen requerido. Deje ese espacio vacío hasta que haya acordado las tolerancias de corte.

Ahora imagine la versión 6 con una cuadrícula de 41 × 41. Con el mismo tamaño de módulo de 0.6 milímetros, el ancho total es de 49 × 0.6 o 29.4 milímetros. La parte posterior de la tarjeta no tiene mucho espacio. Podrías recuperar algo de espacio del título, acortar la URL y comprobar la nueva versión o discutir celdas más pequeñas con la impresora. Estirar el código en un eje convertiría las celdas en rectángulos.

### Cómo saber si el generador incluyó los márgenes

Abra la exportación en un fondo gris del editor. Seleccione todo el objeto y compare sus límites con las esquinas de los cuadrados negros grandes. Si el cuadro de selección sigue los bordes negros exteriores, el archivo puede carecer del margen claro. Midelo tú mismo. Si hay transparencia alrededor del patrón, asegúrate de que la tarjeta terminada tenga una superficie de luz lisa debajo.

Para una muestra de trama, use un número entero de píxeles por celda. A diez píxeles por módulo, esos mismos 37 módulos necesitan un PNG de 370 píxeles de ancho, incluidos los márgenes. Zoom en e inspeccionar los bordes de la celda. Cuando comparta ilustraciones en un chat, envíelo como un documento para conservar el archivo original. Nuestra comparación de [PNG y JPG](../png-ili-jpg-chto-luchshe/) explica las diferencias de compresión de imágenes.

## Cómo distinguir un problema de impresión de uno de diseño

Guarde una versión en color como un tercer archivo. Mantenga el fondo blanco y reemplace el negro con un color de marca oscuro. Si desea amarillo pálido, úselo para la lámpara o un rumbo fuera del campo. Compruebe la impresión bajo la iluminación que tendrá en el stand. Observe con qué claridad puede ver los límites mientras inclina ligeramente una tarjeta brillante.

Si has reemplazado las celdas cuadradas por puntos redondos, retrocede un paso e imprime una muestra separada con puntos como único cambio. A igual anchura, un círculo inscrito cubre menos área que un cuadrado. En letra pequeña, los espacios entre puntos pueden cambiar sustancialmente. Una comparación con cuadrados negros muestra si vale la pena mantener el detalle.

:::danger Comprueba el archivo final
Abra el PDF exacto aceptado por la impresora. Compruebe que el respaldo del emblema sobrevivió a la exportación y que las marcas de recorte o un título no se hayan movido al margen blanco. Obtenga una prueba en el tamaño de producción con el mismo acabado. Cubra el segundo código con una hoja opaca durante el escaneo o el teléfono podría elegir la muestra vecina.
:::

Toma dos teléfonos diferentes y usa sus cámaras incorporadas. Para cada muestra, prueba con una distancia normal de lectura de tarjetas de visita, luego un ángulo y una sombra. Apunta la cámara entre intentos. Registra si la dirección apareció en el primer intento, si tuviste que mover la tarjeta y si se abrió la sección correcta. Registra el reconocimiento y la carga del sitio web por separado.

Si ambas muestras funcionan en un monitor y fallan en el papel, inspeccione el tamaño físico, la extensión de la tinta y el deslumbramiento. Si la versión simple en la misma hoja lee consistentemente, restaure las celdas cuadradas y reduzca todo el respaldo del emblema. Si el reconocimiento es inmediato pero la página solicita una contraseña, alerta al propietario del catálogo.

Acordar cuántos intentos son suficientes antes de revisar los resultados. Para una demostración de stand, el equipo podría requerir tres escaneos consecutivos con éxito en cada uno de los dos teléfonos bajo iluminación ordinaria. Es una condición interna de prueba. No puede garantizar el rendimiento de cada cámara. Para un etiquetado obligatorio legible por máquina, obtenga los requisitos y el procedimiento de prueba aplicables del operador del sistema.

### Cómo interpretar una prueba ambigua

Imagínese el registro de prueba. Cerca de una ventana, ambos teléfonos encontraron inmediatamente la dirección en las tres tarjetas. Bajo una lámpara, el primer teléfono necesitó tres intentos para leer el cuadrado simple y el segundo nunca mostró un enlace. Tan pronto como alguien giró la tarjeta, ambos reconocieron la versión con un logotipo. Es tentador concluir que el emblema mejoró el resultado. Pero el resplandor se movió al mismo tiempo que la ilustración cambió.

Coloque una hoja sobre la mesa con marcas para las esquinas de la tarjeta. Intercambie muestras de una en una, manteniendo el teléfono y la lámpara en su posición. Pida a la impresora una hoja idéntica antes de barnizar. Si el fallo ocurre solo en brillo bajo luz directa, discuta un área mate alrededor del código y pida una nueva prueba con ese acabado. Es poco probable que el redibujo de la lámpara dentro del cuadrado ayude en este experimento.

Mantenga los resultados inconvenientes en el registro también. Supongamos que el segundo teléfono reconoce la dirección fácilmente de cerca, pero busca el enfoque cuando la tarjeta se encuentra debajo del vidrio en el mostrador. Haga un letrero ampliado separado para el mostrador y pruébelo desde donde se encuentran los visitantes. La tarjeta de mano y el letrero de visualización tendrán diferentes tamaños con el mismo enlace.

## Qué guardar en la carpeta del proyecto

Guarde la URL original, el código simple, la versión aprobada con el logotipo y una foto de la prueba junto a una regla. Grabar la versión de la cuadrícula, nivel de corrección conocido, ancho total incluyendo márgenes y la fecha en que se marcó el enlace. Si alguien más tarde le pide que cambie la URL codificada en el patrón, hacer un nuevo par de muestras. Incluso una pequeña edición cambia el patrón debajo del emblema.

Para la tarjeta de visita en nuestro ejemplo, ejecute el control final en el stand. Entregue la tarjeta a alguien que no esté involucrado y pídales que encuentren la lámpara en exhibición. Si abren la colección y guardan la página correcta, la tarjeta está lista para su aprobación. Un frasco o bolsa plantea otra pregunta. Cubrimos superficies curvas, costuras cercanas y etiquetas de acción en nuestra guía de [códigos QR en diseño de envases](../qr-kod-v-brend-dizajne/).