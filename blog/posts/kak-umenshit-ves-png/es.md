---
title: Cómo reducir el peso de un PNG y comprobar si cambiaron los píxeles
description: Ajusta el PNG al límite de subida. Compara la compresión sin pérdida, el cambio de tamaño y la reducción de la paleta en un logotipo, una captura y una foto.
tags: Tutorial, Formatos de archivo, Optimización
---
El formulario admite archivos PNG de hasta 200 KB. Tu logotipo pesa 270 KB y «Guardar como» produce un archivo casi igual de grande. Antes de tocar el control de calidad, revisa dos requisitos. ¿Exige el formulario unas medidas exactas en píxeles? ¿Necesitas un fondo transparente? De esas respuestas depende qué métodos de compresión puedes usar.

:::note Cómo conservar todos los píxeles
Haga una copia del PNG y pruebe la optimización sin pérdidas. Compare las imágenes decodificadas. Si el archivo sigue siendo demasiado grande, decida dónde puede comprometer. Reducir el ancho cambia la cuadrícula de píxeles, mientras que reducir la paleta puede cambiar los colores incluso en las dimensiones originales.
:::

## Por qué dos archivos que se ven iguales pueden pesar distinto

Tome un cuadrado que mida 1,000 píxeles en cada lado. Contiene un millón de píxeles. Almacene un byte cada uno para rojo, verde, azul y opacidad en cada píxel y tendrá cuatro millones de bytes de datos sin procesar. Un cuadrado de 4.000 píxeles contiene dieciséis millones de píxeles. La misma representación tomaría 64 millones de bytes.

Es un cálculo para una matriz sin comprimir. No puede decirte el tamaño del PNG terminado. Dibuja un círculo rojo sólido en el primer cuadrado y coloca una fotografía de un sombrero rojo de punto en el segundo. Incluso a iguales dimensiones, el sombrero tendrá reflejos, sombras y fibras individuales en todo momento. Esas variaciones requieren más trabajo para describirlo de manera compacta.

La [especificación PNG](https://www.w3.org/TR/png-3/) describe filtros que preparan filas de imágenes para la compresión. Por ejemplo, un codificador puede almacenar la diferencia entre cada byte y el byte correspondiente del píxel anterior. Una tira larga de un color produce muchos ceros. El decodificador recupera los valores originales cuando lee el archivo.

Un optimizador puede elegir otra combinación de filtros y ajustes de compresión, lo que explica cómo dos archivos pueden diferir en tamaño y, al mismo tiempo, producir la misma imagen cuando se descomprimen. Si el editor ya ha elegido ajustes efectivos, un segundo paso podría no ahorrar nada. No tiene sentido prometer un porcentaje antes de probar una imagen en particular.

## Qué dimensiones conservar

Volver al formulario de subida. Digamos que el logotipo tiene un espacio de 400 píxeles de ancho y las propiedades del archivo muestran un ancho de 4.000. Si la imagen solo aparecerá en ese bloque, intente una copia de 800 píxeles de ancho. Esto le da dos píxeles de imagen por cada píxel horizontal en el diseño. Compruebe si eso es suficiente en una pantalla con la densidad correspondiente.

Con las proporciones preservadas, la altura también disminuye en un factor de cinco. La imagen ahora contiene un vigésimo quinto del recuento de píxeles original. Esa es una razón convincente para mirar primero las dimensiones. Usted sabrá la proporción real de tamaños de archivo sólo después de exportar.

Si el formulario requiere exactamente 1200 × 630 píxeles, la reducción de la imagen está fuera de la mesa. Mira lo que está ocupando el espacio. Un pequeño emblema puede sentarse en un lienzo transparente con márgenes que el diseñador dejó para una presentación. Si elimina esos márgenes y agranda la marca para llenar el lienzo nuevamente, incluso podría ganar tamaño de archivo. Acordar los límites con quien quiera que coloque la imagen primero.

Cuando exporte desde [Figma](../../logos/design/figma/), compruebe lo que ha seleccionado. Un grupo de logotipos y su marco circundante pueden tener diferentes dimensiones. Confirme el resultado en las propiedades del archivo terminado. Si el símbolo se usará en varios lugares, prepara versiones con las [medidas para webs y redes sociales](../razmery-logotipa-dlya-sajta-i-socsetej/).

:::warning Dónde guardar el original
Deje la fuente en una carpeta separada y copie el nombre por ancho, por ejemplo `logo-800.png`. Cuando necesite una imagen para una pantalla grande, vuelva al original. Al ampliar una copia pequeña se le dará [bordes borrosos](../pochemu-logotip-razmytyj/).
:::

## Cómo comprimir un PNG sin perder datos y verificar el resultado

Comience por copiar la exportación terminada a un archivo llamado `trial.png`. Si tiene [Oxipng](https://github.com/oxipng/oxipng) instalado, ejecute `oxipng -o 2 trial.png` en la carpeta que contiene la copia. La utilidad puede sobrescribir su archivo de entrada. En este experimento el original permanece disponible para la comparación. [OptiPNG](https://optipng.sourceforge.net/) es otra herramienta para el trabajo.

Registre ambos tamaños de archivo en bytes. Compare las longitudes de archivo reales porque "Tamaño en disco" en las propiedades de archivo puede reflejar la asignación de almacenamiento redondeada. Deje un pequeño margen al cargar cerca de un límite. El sitio y el editor pueden convertir bytes a kilobytes de manera diferente.

Para una imagen estática típica de ocho bits, puede comparar píxeles con la biblioteca [Pillow](https://pillow.readthedocs.io/en/stable/reference/Image.html).Introduzca las siguientes líneas una a la vez en una consola Python interactiva con la biblioteca instalada. Aquí el original se llama `source.png` y el segundo archivo contiene el resultado optimizado.

```python
from PIL import Image
a = Image.open("source.png").convert("RGBA")
b = Image.open("trial.png").convert("RGBA")
print(a.size == b.size and a.tobytes() == b.tobytes())
```

Un resultado de `True` significa que las dimensiones y los valores de canal coinciden después de esta conversión. La prueba incluso incluye el color de los píxeles totalmente transparentes. No puede ver ese color a simple vista. Cuando necesita valores de canal idénticos, esta comparación le indica más que solo acercar el zoom.

El experimento tiene límites. La conversión a una representación de ocho bits puede ocultar diferencias en un original de dieciséis bits. Un PNG animado requiere verificar cada fotograma y su duración de visualización. También puede comparar perfiles de color por separado. Dos conjuntos idénticos de números con diferentes perfiles pueden verse diferentes en aplicaciones administradas por color.

## Cuándo un filtro hace que el PNG pese más

Hemos probado dos archivos del catálogo. Hemos renderizado el SVG [Telegram](../../logos/social/telegram/) a 512 × 512 píxeles. Para [Aviasales](../../logos/travel/aviasales/) hemos utilizado la variante de trama 1024 × 1024 aviasales-2026.png. Codificamos cada trama tres veces con 0.34.5. La tabla muestra los tamaños de archivo en bytes.

| Tamaño | Nivel 6 | Nivel 9 | Nivel 9 con filtrado adaptativo |
| --- | --- | --- | --- |
| 512 × 512 | 11,163 | 6,462 | 7,615 |
| 1024 × 1024 | 816,356 | 811,835 | 622,881 |

En comparación con el nivel 9 sin filtrado adaptativo, el filtro agregó 1.153 bytes al primer icono y guardó 188.954 en el segundo. Decodificamos los seis PNG y comprobamos cada byte RGBA contra su trama de entrada. Todo igualado.

![Tamaño de dos PNG en bytes con y sin filtrado](/assets/blog/kak-umenshit-ves-png/example.webp "El rojo indica el nivel 9 y el azul añade filtrado adaptativo. Compara las barras de cada tarjeta por separado porque las escalas son distintas.")

:::widget icon-row
social/telegram
travel/aviasales
:::

Mantenga el archivo original en ejecución. El segundo PNG comenzó en 700.698 bytes. El simple hecho de convertir la compresión hasta nueve habría enviado 111.137 bytes adicionales al navegador.

## Cuándo reducir la paleta

Ahora tome la situación opuesta. La plataforma quiere exactamente 1200 × 630 píxeles y el archivo optimizado sigue siendo 40 KB por encima del límite. La imagen tiene tipo blanco, un panel azul y una sombra. Vamos a tratar de reemplazar una descripción completa de cada píxel con el índice de un color en una tabla.

Un PNG indexado puede contener hasta 256 entradas de paleta. Cada una puede tener su propio grado de transparencia. Si todas las combinaciones originales de color y opacidad encajan en esa tabla, es posible que pueda mantener cada píxel intacto. Cuando hay más combinaciones, el programa tiene que seleccionar tonos similares y combinarlos. Este proceso se llama cuantificación.

Para un logotipo de dos colores, 256 entradas pueden parecer excesivas. Amplía el borde de una letra inclinada. El suavizado ha introducido valores intermedios de opacidad. Justo debajo hay una sombra con una gama de tonos propios. Incluso un simple dibujo tiene áreas donde se puede mostrar una paleta más pequeña.

Si el editor te permite configurarlas, haz tres versiones con diferentes recuentos de colores. Empieza en 256 y luego prueba 128 y 64. Abre la misma exportación original cada vez. De lo contrario, el último paso mostrará el efecto acumulativo de varias conversiones.

| Lo que ves después de exportar | Causa probable | Qué probar |
| --- | --- | --- |
| Bandas en una sombra suave | Tonos similares combinados | Aumentar la paleta o eliminar la sombra en el diseño |
| Grano en un relleno plano | El programa simula sombras con puntos vecinos | Comparar versiones con y sin tramado |
| Línea blanca sobre un fondo oscuro | Los píxeles de luz permanecen a lo largo del borde | Verifica el original en el mismo fondo |
| El azul primario cambió | El optimizador fusionó colores | Comparar valores en el medio del panel |

Un degradado hace una prueba de tramado particularmente útil. Desde la distancia, los puntos colocados uno al lado del otro pueden ocultar un paso abrupto entre tonos. De cerca verás grano. Los puntos alternos a veces aumentan el tamaño del archivo. Compruebe tanto la suavidad de la transición en el tamaño de pantalla como el recuento de bytes después de guardar.

## Herramientas para un archivo o una carpeta entera

Abra la imagen en [Squoosh](https://squoosh.app/) y arrastre el divisor de comparación sobre un área con letras pequeñas. Seleccione el formato de salida y confirme que el archivo descargado es un PNG. Según la [descripción de los desarrolladores](https://github.com/GoogleChromeLabs/squoosh), el procesamiento se lleva a cabo en el navegador. Para obtener material confidencial, primero revise las reglas de su equipo.

[TinyPNG](https://tinypng.com/) utiliza compresión con pérdida. Pruébalo en una imagen pública si se aceptan cambios leves de color. Coloque la versión descargada en el mismo diseño de prueba. Un recuento más pequeño de kilobytes no te dice nada sobre lo que le sucedió a una carta en particular.

Para tareas recurrentes es útil guardar la configuración. Pruebe `pngquant --quality=65-85 trial.png` en una copia de un archivo. Los números especifican un rango de calidad en la escala [pngquant](https://github.com/kornelski/pngquant). El límite inferior permite que el programa rechace un resultado que califica demasiado bajo. Este comando no establece ni un porcentaje de ahorro ni un límite de tamaño de archivo exacto.

Antes de procesar una carpeta, seleccione una muestra de cada tipo de imagen. Incluya un icono con un contorno nítido, una captura de pantalla de interfaz con texto pequeño y una cubierta con una fotografía. Después del procesamiento, compare los nombres de archivo de entrada y salida. Si el programa se niega a guardar una versión, podría terminar con menos resultados de los esperados.

## Cómo preparar una captura de interfaz con texto pequeño

Las capturas de pantalla tienen sus propias limitaciones. Supongamos que estás escribiendo instrucciones para la configuración del perfil y quieres mostrar un solo interruptor. La captura de pantalla original captura todo el escritorio, la fotografía del usuario y una imagen de fondo grande. Encoge todo el marco proporcionalmente a la anchura del artículo y los lectores necesitarán una lupa para la etiqueta del interruptor.

Seleccione primero el área relevante. Mantenga el título de la ventana, el nombre de la sección y cambie con su etiqueta. Si el lector siguió la ruta allí en el paso anterior, puede recortar el resto de la ventana. Compruebe que quedan suficientes puntos de referencia para reconocer la pantalla. A veces, restaurar una sola línea encima de la selección es suficiente.

Exportar el recorte sin escalar y comprobar si cumple con el límite después de la optimización ordinaria. Quitar una foto grande puede ahorrar más que reducir la paleta de toda la captura de pantalla. Cortar de esta manera conserva la nitidez original del texto. Antes de publicar, compruebe si hay detalles personales que se deslizaron en el marco.

Si la explicación aún necesita una vista general, divida la ilustración en dos. Muestra una vista reducida de toda la ventana en la primera y describe la sección correspondiente. Utilice la segunda para un primer plano de la etiqueta del interruptor. Compare el tamaño combinado de ambas imágenes con la primera versión. Un límite por archivo y una carga total de página requieren diferentes cálculos.

### Qué hacer con los bordes transparentes del logotipo

En un logotipo, el punto problemático suele ser el lugar donde el dibujo se encuentra con el fondo. Haz tres rectángulos debajo de una copia. Llena uno blanco, otro negro y el tercero con el color de la página principal. Mueva la misma imagen sobre los fondos a una escala constante. Inspeccione el interior de los anillos, trazos diagonales y contornos primero.

Si el original ya muestra una franja pálida, vuelva a visitar [eliminación de fondo](../kak-ubrat-fon-s-kartinki/). Separar una marca del blanco puede haber dejado una fila de puntos casi blancos a lo largo del borde. La compresión repetida conservará el defecto o lo hará más fácil de ver. Es mejor exportar un nuevo [logotipo transparente](../logotip-s-prozrachnym-fonom/) desde el diseño de origen.

Mantén los fondos de prueba en capas separadas en el archivo de comparación. Escondelos antes de exportar y vuelve a abrir el resultado. El tablero de ajedrez familiar del editor puede ocultar un defecto, así que repite el control sobre los colores sólidos. Si el logotipo pasa a los tres, registre el método de exportación junto con el nombre de archivo. Necesitará esa nota la próxima vez que cambie el logotipo.

## Cómo elegir entre dos copias que cumplen el límite

Supongamos que el mismo original de 270 KB produce dos versiones. Una toma 193 KB y la otra solo 115 KB. Estas cifras son ilustrativas. En un fondo claro se ven idénticas. En la oscuridad, el archivo más pequeño muestra un borde gris irregular alrededor de las letras blancas. Para un formulario con un límite de 200 KB, guardaría la primera copia.

Sube el archivo y mira qué archivo muestra la plataforma. Algunos sitios crean miniaturas y vuelven a cambiar el tamaño de las imágenes después de subirlas. Abra la imagen del listado terminado por separado y compare sus dimensiones con las suyas. Si la distorsión apareció solo en esa etapa, verifique la configuración de miniaturas antes de otra exportación.

Si ninguna de las dos copias funciona, vuelve a los requisitos. Para una fotografía sin transparencia, compara [PNG y JPG](../png-ili-jpg-chto-luchshe/). Para una fotografía transparente en un sitio web, prueba [WebP](../chto-takoe-webp/). El [catálogo Trace Logos](../../logos/) utiliza ese formato para miniaturas, mientras que los visitantes pueden obtener el archivo original de la página de detalles. Para una marca con rutas vectoriales existentes, compruebe [Soporte SVG](../svg-ili-png-dlya-logotipa/).

Si la plataforma acepta PNG solo, cambiar de formato no ayudará. En el diseño de origen, intente reemplazar una textura ruidosa con un color sólido y eliminar una sombra translúcida amplia. Exporte después de cada cambio. De esa manera sabrá exactamente qué detalle tuvo que ir para cumplir con el límite y si puede restaurar el resto.