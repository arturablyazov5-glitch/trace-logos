---
title: Qué es WebP, cómo abrirlo y cuándo elegir PNG o JPG
description: Abre archivos WebP, guárdalos como PNG y compara la compresión de fotos, capturas e imágenes transparentes. Un catálogo de productos sirve de ejemplo para elegir los ajustes.
tags: Formatos, Web, Optimización
---
¿Descargaste una imagen y tu editor no abre el archivo .webp? Si la imagen es estática, lo más rápido suele ser abrirla en un editor compatible y exportarla como PNG. Conserva el original hasta revisar la copia, sobre todo si la imagen tiene animación o un fondo transparente.

**WebP** guarda la imagen como píxeles. El mismo formato admite una foto comprimida con cierta pérdida de detalle, una captura sin pérdida, un recorte con sombra suave o una animación breve. La extensión por sí sola te dice muy poco acerca de cuál de los que tienes.

## Cómo abrir un WebP y guardarlo como PNG

Empieza por el navegador. Las versiones actuales de [Chrome](../../logos/search/chrome/), [Safari](../../logos/search/safari/), [Firefox](../../logos/search/firefox/), [Edge](../../logos/search/edge/) y [Opera](../../logos/search/opera/) muestran imágenes WebP. Arrastra el archivo de la carpeta de descargas a una pestaña vacía y fíjate en si hay movimiento. Una exportación PNG de rutina desde una animación puede darle solo un fotograma fijo.

Para un fotograma, abra el archivo en un editor que lea WebP. Elija Exportar o Guardar como, seleccione PNG y mantenga las dimensiones de píxel originales. Si el editor te ofrece aplanar la imagen en un color, déjalo apagado cuando necesites transparencia. Abre la copia en la aplicación que rechazó el original.

Cuando el editor no pueda leer WebP, pruebe la utilidad gratuita [dwebp](https://developers.google.com/speed/webp/docs/dwebp), una vez instalada, abra un terminal en la carpeta que contiene el archivo y ejecute `dwebp photo.webp -o photo.png`. La copia aparecerá al lado del original. Este comando es para imágenes fijas.

Cambiar la extensión en el nombre de archivo no hará la conversión. Renombrar `photo.webp` a `photo.png` y los datos dentro sigue siendo WebP. Algunos programas inspeccionan el contenido y logran abrir el archivo renombrado. Otros confían en la extensión para elegir un decodificador e informar de un error.

### ¿Por qué pesa más el archivo si la imagen se ve igual?

Imagine una fotografía de producto en una página de la tienda. Alguien ya la comprimió antes de su publicación. Un decodificador puede reconstruir la imagen que vio en el sitio web. Un PNG puede conservar esos píxeles decodificados, incluyendo cualquier textura suavizada o bordes ásperos dejados por la primera compresión. Almacenar ese resultado sin pérdida puede ocupar mucho más espacio.

Para un póster grande, pida la fotografía original. Para una imagen pequeña en un informe, la conversión puede ser suficiente. Echa un vistazo de cerca a los bordes del objeto. Si necesita transparencia, una exportación de JPG la reemplazará con un fondo sólido. Nuestra [Guía de PNG o JPG](../png-ili-jpg-chto-luchshe/) compara las dos opciones.

## Qué modo de WebP probar en la web

Como propietario de un sitio, se está acercando al problema desde el otro extremo. Tiene la fuente y la opción de exportar. Comience con los detalles que un visitante necesita ver. Puede tolerar un ligero cambio en el grano de un escritorio de madera mucho más fácilmente que un punto decimal faltante en una captura de pantalla de un precio.

| Imagen | Primera exportación en probar | Dónde buscar |
| --- | --- | --- |
| Fotografía interior | WebP con pérdida | Superficies de madera y sombras en la pared |
| Producto recortado | WebP con transparencia | Esquema contra varios orígenes |
| Captura de pantalla | WebP y PNG sin pérdidas | Etiquetas, divisores delgados y números pequeños |
| Ilustración plana | PNG, sin pérdidas WebP o el SVG original | Bordes entre colores contrastantes |
| Animación corta | WebP animado | Primer cuadro, último cuadro y bucle |

En modo con pérdidas, el codificador puede usar áreas vecinas para predecir lo que viene a continuación. Almacenar la diferencia entre la predicción y la fuente puede ser más barato que grabar todo directamente. La precisión con la que el codificador retiene esa diferencia afecta a lo que ves cuando abres el resultado.

En el modo sin pérdidas puedes hacer una pregunta más exacta. Pon la versión decodificada y la fuente en capas separadas, alineándolas perfectamente y usando una mezcla de diferencias para buscar cambios visibles. Compruebe la transparencia por separado. Para una comparación precisa, decodifique ambos en el mismo espacio de color y compare los canales de píxeles, incluido alfa.

## Cuánto puedes ahorrar en fotografías

En su [resumen del formato](https://developers.google.com/speed/webp/), [Google](../../logos/search/google/) informa que los archivos WebP sin pérdida en sus comparaciones eran un 26% más pequeños que los PNG. Para el WebP con pérdida en comparación con JPEG de calidad comparable, la reducción informada fue del 25 al 34 por ciento.

Son dos experimentos diferentes. En uno se pueden comparar píxeles decodificados. En el otro hay que decidir qué tan cerca se ven las imágenes bajo la medida de calidad elegida. Los resultados también dependen de cuánto trabajo haya realizado el archivo original. Pruebe [optimizar el PNG](../kak-umenshit-ves-png/) antes de decidir qué cambio de formato le compra.

Tome una página de la tienda hipotética con doce fotos de productos. Cada azulejo solía tomar 180 kilobytes y ahora toma 120. Eso ahorra 720 kilobytes si alguien navega por toda la página y descarga los doce archivos. Si el sitio carga inicialmente solo tres imágenes, el ahorro a la llegada es de 180 kilobytes.

Ahora ponga una fotografía grande de la ventana de la tienda por encima de la cuadrícula. Bajar eso de 900 a 600 kilobytes ahorra 300 kilobytes en la primera pantalla. El porcentaje de reducción es idéntico para cada imagen. Para un comprador que abre el primer producto y deja el listado, el trabajo en la fotografía de la ventana ahorrará más.

## Cómo preparar una foto de producto con fondo transparente

Supongamos que la tienda vende lámparas de escritorio. El fotógrafo proporciona un recorte sobre un fondo transparente en un PNG de 2.400 píxeles de ancho. La cuadrícula muestra la lámpara a 300 píxeles de ancho y la página del producto permite a los compradores acercarse. Para una venta, el fondo blanco se volverá azul pálido.

Guarde la fuente en una carpeta separada. Haga una copia de 600 píxeles para la cuadrícula si desea cubrir pantallas con el doble de densidad de píxeles. La imagen grande puede esperar la vista de zoom. Un visitante que se desplaza a través de la cuadrícula tiene poco uso para la fotografía completa de cada lámpara.

Primero guarde la copia redimensionada como PNG. Esta será la referencia. Comparar un nuevo WebP directamente con el original de 2.400 píxeles también contaría con una reducción de cuatro veces a lo largo de cada lado. Un píxel ahora ocupa el lugar de dieciséis píxeles de fuente. Sería difícil decir cuánto se ahorró el formato.

### Tres exportaciones del mismo original

La utilidad [cwebp](https://developers.google.com/speed/webp/docs/cwebp) facilita la repetición de una comparación. Llame al archivo de referencia de 600 píxeles `lamp.png`. Ejecute cada exportación desde ese mismo archivo y mantenga los resultados uno al lado del otro.

- `cwebp -lossless lamp.png -o lamp-lossless.webp` le ofrece una versión sin pérdidas.
- `cwebp -q 85 lamp.png -o lamp-85.webp` hace una primera muestra con pérdida.
- El `cwebp -q 65 lamp.png -o lamp-65.webp` muestra lo que sucede con una compresión de color más fuerte.

Los números 85 y 65 son ajustes del codificador. No te dicen qué porcentaje del detalle original queda. Un deslizador JPEG con el mismo número puede darte un resultado bastante diferente. Abre las imágenes.

Nuestra lámpara tiene un fino cordón negro, una sombra mate y una sombra tenue debajo de la base. Ponga la referencia en blanco y azul pálido. Si una franja blanca ya corre a lo largo del cordón en azul, mira [cómo se eliminó el fondo](../kak-ubrat-fon-s-kartinki/) antes de cambiar la compresión.

La sombra es una buena prueba para transiciones suaves. Compare dos versiones en su tamaño previsto y busque pasos en el gradiente. Agrandar un área sospechosa para encontrar la diferencia, luego volver a la cuadrícula del producto para decidir si es importante. Asegúrese de que una sombra débil no se haya convertido en un parche sucio alrededor de la base.

:::note Cuándo importa el color exacto de los píxeles invisibles
Un píxel completamente transparente tiene un color que no se puede ver en la pantalla. Algunos flujos de trabajo de edición deben conservarlo para su posterior procesamiento. Para una exportación sin pérdidas con cwebp, agregue la opción `-exact` si esos valores de color ocultos necesitan sobrevivir y verifíquelos en el archivo decodificado.
:::

### Qué datos anotar junto al resultado

Mantenga una tabla pequeña en la carpeta. Para cada archivo, el ancho de registro, el tamaño en bytes, la configuración del codificador, el fondo y el primer defecto visible. Si la versión más pequeña rompe el cable y la del medio se ve bien, ahora tienes una razón para mantener la del medio. Un colega puede reproducir la elección cuando llegue otro color.

Prueba los mismos ajustes en una lámpara blanca con una pantalla de tela y en una de metal pulido. El tejido fino y los reflejos agudos pueden comportarse de manera diferente a una superficie lisa. Antes de automatizar todo el catálogo, incluya los ejemplos difíciles de cada familia de productos.

## Comprueba qué recibe el visitante

Después de cargar la imagen, abra la página pública como visitante. En las herramientas de desarrollador del navegador, abra el panel de red, vuelva a cargar la página y filtre las imágenes. Seleccione la solicitud de la lámpara. Compruebe el tipo de respuesta, el tamaño transferido y la vista previa. Un servicio puede entregar `image/webp` desde una dirección que aún termina en.jpg.

Si necesita una reserva, HTML ofrece el elemento `picture`. Un `source` dentro de él puede especificar `type="image/webp"` y la dirección de la copia WebP en `srcset`. El elemento `img` proporciona una imagen de reserva y la alternativa de texto. Pruebe la página real después de que cualquier servicio de imagen o editor de sitio la haya procesado.

Abra la página en un teléfono. ¿Se ha descargado la fotografía de 2.400 píxeles para una pequeña baldosa? Ahora abra el producto y amplíe. Si la [imagen se ve borrosa](../pochemu-logotip-razmytyj/), el espectador puede haber recibido la copia de la cuadrícula. Las dimensiones correctas en la carpeta de origen no garantizan que la página seleccionada sea el archivo correcto.

Vaya desde el producto de nuevo a la lista. Algunos archivos pueden estar ya en la caché del navegador. Compare una primera visita con una visita repetida y mantenga las cifras separadas. El artículo sobre [reducción de la transferencia de datos del sitio web](../ekologichnyj-veb-dizajn/) explica por qué multiplicar el tamaño del archivo por las vistas de página puede exagerar los ahorros.

## Cuánto ocupa una misma imagen en dos formatos

Tomamos el icono [GitHub](../../logos/dev/github/) del catálogo y la portada de este artículo. Rendimos el icono en tres tamaños y decodificamos la portada en su resolución nativa. Guardamos cada trama dos veces con 0.34.5 nítido, usando el nivel de compresión PNG 9 con filtrado adaptativo apagado y WebP en modo sin pérdidas. Después de decodificar cada par, comparamos cada byte RGBA, incluido alfa. Los cuatro pares emparejados.

![Tamaño en bytes de la portada en PNG y WebP sin pérdida](/assets/blog/chto-takoe-webp/example.webp "La diferencia es de 495 239 bytes. Al decodificar las imágenes, todos los valores de cada canal coinciden.")

| Tamaño en píxeles | PNG, bytes | WebP, bytes |
| --- | --- | --- |
| 64 × 64 | 1,479 | 686 |
| 256 × 256 | 5,981 | 2,522 |
| 512 × 512 | 13,745 | 5,118 |
| 1200 × 675 | 1,191,401 | 696,162 |

Con 64 píxeles de ancho, el icono se redujo en más de la mitad. Eso ahorró solo 793 bytes. La cubierta ahorró 495.239 bytes. En una página con uno de cada uno, la cubierta merece su atención primero.

Comenzamos con la imagen de portada decodificada. Esta comparación no dice nada sobre los detalles perdidos cuando la ilustración original se comprimió por primera vez. Una fotografía diferente puede dar ahorros bastante diferentes.

## ¿Y si el WebP pesa más?

Primero compruebe que las dos imágenes tengan las mismas dimensiones de píxel. Un editor puede mostrar ambas vistas previas a la anchura de la ventana mientras exporta una al doble de la resolución. Compruebe las propiedades del archivo y los ajustes de tamaño guardados con el preajuste de exportación.

Si las dimensiones coinciden, mira los modos. Un JPG fuertemente comprimido ya ha perdido información. Un WebP sin pérdidas puede gastar bastantes bytes preservando cada bloque pequeño y halo dejado por ese pase anterior. Vuelve al archivo de la cámara y haz un par de exportaciones frescas.

Un simple icono puede dar un resultado similar. Un PNG de dos colores con una paleta eficiente puede ser muy pequeño ya. Si se ve bien y gana en bytes, mantenerlo. Para ilustraciones dibujadas como rutas, incluya el vector original en la comparación.

### ¿Merece la pena añadir AVIF?

Si tu editor ofrece AVIF, añádelo en los mismos términos. Haz una copia de 600 píxeles de la lámpara, colócala en ambos fondos e inspecciona el mismo cable y sombra. Compara con el mejor resultado anterior. Incluya el tiempo necesario para preparar las fotos cuando llegue un envío.

Si alguien hace cada versión extra a mano, cuente con qué frecuencia cambian las fotos de los productos. Una pequeña reducción en una página que pocas personas alcanzan puede costar horas de trabajo cada mes. Una imagen principal solicitada con frecuencia con una exportación automática merece un cálculo diferente.

## Por qué el catálogo ofrece tres tamaños de WebP

En [nuestro catálogo](../../logos/), una miniatura y una descarga hacen diferentes trabajos. Un visitante escanea muchas marcas pequeñas para encontrar una marca, luego abre una para elegir un archivo para su propio proyecto. Hacer que cada baldosa lleve un archivo de producción haría que la primera tarea sea innecesariamente costosa.

Para la cuadrícula principal se prepara WebP con un lado máximo de 192 píxeles. Un bloque que muestra otros logotipos en la categoría utiliza 120 píxeles. Las vistas previas más pequeñas de otras categorías tienen un límite de 48 píxeles. Estos son tres destinos. Una sola baldosa necesita solo uno de ellos.

Para las descargas que mantenemos [SVG y PNG](../svg-ili-png-dlya-logotipa/). Alguien que pone un logotipo en un signo grande necesita un original diferente de alguien que compara una fila de iconos en un teléfono.

Utilice la misma distinción para las lámparas. Dé a la cuadrícula la copia más ligera que conserva el cable y la sombra en ambos fondos. Deje que el visor del producto solicite la fotografía más grande cuando alguien quiera una mirada más cercana. Mantenga el original del fotógrafo para el próximo trabajo.