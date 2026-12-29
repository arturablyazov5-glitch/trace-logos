---
title: Cómo descargar el logotipo de cualquier sitio web en SVG o PNG
description: Pega la URL en Trace Logos, elige el símbolo o el logotipo completo y descarga un SVG o PNG. Ejemplo con Aviasales y cuatro métodos manuales.
tags: Logos, ¿Cómo?, Herramientas
---
Para descargar el logotipo de un sitio web, abre el [buscador de Trace Logos](../../tools/logo-finder/), pega la URL de la página y pulsa "Buscar logotipo". Elige "Descargar SVG" o "Descargar PNG" debajo de la versión que necesitas. La búsqueda es gratuita y puedes usarla sin crear una cuenta.

## Método 1. Buscar el logotipo por URL en Trace Logos

Imagina que preparas un informe de gastos de viaje. Quieres colocar un icono pequeño junto al importe de los vuelos y mostrar el nombre del servicio de reservas en la portada. [Aviasales](../../logos/travel/aviasales/) tiene las dos versiones. Puedes conseguirlas en una sola búsqueda con la dirección del sitio.

1. **Introduce la dirección.** Cópiala de la barra del navegador o escribe `aviasales.ru`. Puedes omitir `https://`. Para repetir el ejemplo, pulsa el nombre del servicio debajo del campo de búsqueda. La búsqueda comenzará en ese momento.
2. **Elige una versión.** La tarjeta "Símbolo" muestra un billete blanco sobre un cuadrado azul. Úsalo junto al importe. En "Logo completo" aparece el billete azul junto al nombre del servicio. Elige esa versión para la portada.
3. **Comprueba el fondo.** Pulsa "Fondo oscuro" encima de los resultados para ver los detalles blancos y los bordes. Pulsa "Fondo claro" para volver. Si ves varias miniaturas en una tarjeta, selecciona cada una y compara las opciones sobre el color que tendrá el informe.
4. **Guarda el archivo.** Pulsa "Descargar PNG" para insertar la imagen en una diapositiva. Si vas a cambiar el tamaño del logotipo en varios diseños, elige "Descargar SVG" cuando esté disponible. Los botones de cada tarjeta corresponden a la versión que has seleccionado en ella.

![Resultados para aviasales.ru. El símbolo aparece a la izquierda y el logotipo completo a la derecha. Cada versión tiene sus propios botones de descarga.](/assets/blog/logo-finder/es.webp)

### Cómo pegar el logotipo directamente en un diseño

Pulsa "Copiar SVG" en la tarjeta de la versión vectorial. Abre tu diseño en [Figma](../../logos/design/figma/), haz clic en un espacio vacío del lienzo y pulsa Ctrl+V o Comando+V en Mac. Si aparecen líneas de código, es posible que el cursor siga en una capa de texto. Deshaz la acción, sal del modo de edición de texto y vuelve a pegar el contenido.

Si otra persona prepara las diapositivas, envíale el archivo. Cuando aparezca "Copiar enlace", también puedes compartir el enlace a la versión seleccionada. Guarda una copia del archivo aprobado en la carpeta del proyecto para que todos usen la misma versión en las siguientes entregas.

### Por qué la tarjeta indica 141 × 26 y el archivo mide 2048 × 378

Las dimensiones de la tarjeta corresponden al SVG original. En el ejemplo, el billete y las letras se dibujan mediante trazados. El dibujo ocupa 141 × 26 unidades y el programa puede volver a trazar las formas al tamaño que elijas para la portada.

Al descargar un PNG a partir de un SVG, el buscador genera una imagen de 2048 píxeles en el lado más largo y conserva las proporciones. Descargamos el logotipo completo del ejemplo y obtuvimos un archivo de 2048 × 378 píxeles. Con esas medidas puedes comprobar si la imagen tiene suficiente resolución para el espacio que ocupará en la diapositiva.

Si la página solo ofrece un PNG pequeño, guardarlo otra vez no recuperará los detalles que faltan. Busca otra versión antes de usarlo en una portada. En el buscador puedes comparar [ejemplos de SVG y PNG](../../tools/logo-finder/#lf-which).

## Cómo encuentra Trace Logos el logotipo de una página

[Trace Logos](../../tools/logo-finder/) consulta primero su catálogo. Tiene en cuenta tanto el dominio como la ruta. Por ejemplo, `yandex.ru` corresponde a [Yandex](../../logos/search/yandex/) y `yandex.ru/pogoda/ru` a [Yandex Weather](../../logos/reviews/yandexweather/). Si buscas un producto concreto, copia la URL de su página. Al recortarla hasta el dominio, puedes perder la parte que identifica el producto.

Cuando puede cargar las dos versiones desde el catálogo, el buscador las muestra directamente. En este ejemplo, ambas tarjetas llevan la etiqueta "Catálogo de Trace Logos". El buscador pudo entregar los dos archivos sin abrir la web de reservas.

Si el catálogo no contiene las dos versiones, el buscador solicita la página pública. Examina las imágenes y los SVG de la cabecera, comprueba los destinos de los enlaces y revisa los iconos y los datos de la empresa incluidos en el código. Un logotipo suele enlazar con la página principal. El icono del carrito que hay al lado suele llevar al pedido. El destino ayuda a distinguirlos.

Algunas imágenes aparecen solo cuando la página termina de cargar. El buscador puede abrirla en un navegador y comprobar qué elementos se ven en la cabecera, incluidas las imágenes definidas mediante estilos. Si falta el logotipo completo, puede seguir un enlace al kit de marca. También puede completar el resultado con una versión del catálogo. Cada tarjeta indica su fuente.

**¿Cuánto tarda la búsqueda?** Los archivos del catálogo pueden estar listos en segundos. Cuando hay que cargar páginas, el tiempo depende de la respuesta del sitio y puede superar los tres segundos.

### Qué significan las etiquetas bajo la imagen

- **"Archivo del sitio"** indica que el buscador encontró una imagen independiente. Compárala con la cabecera, sobre todo si la página incluye logotipos de otras empresas.
- **"Del código de la página"** indica que el dibujo puede estar dentro del HTML. La tarjeta puede ofrecer un SVG aunque el menú de la página no permita guardar la imagen.
- **"De dos partes"** significa que el buscador unió el símbolo y el nombre. Compara las letras, la separación y la posición con la cabecera original.
- **"Icono del sitio"** puede ser la imagen que ves en la pestaña del navegador. Sirve para reconocer el sitio, pero puede faltar el nombre.

## Qué hacer si solo aparece un símbolo o el logotipo de otra empresa

Abre la misma dirección en una ventana sin iniciar sesión. Si aparece un formulario de acceso, puede que el buscador tampoco pueda ver la página con el logotipo. Prueba la página pública del producto, la presentación de la empresa o la sección de contacto. Evita pegar enlaces privados de acceso.

Si ves otra marca, compara el dominio que aparece encima de las tarjetas con el que introdujiste. Una flecha entre dos dominios indica un cambio de dirección. Vuelve a la página del producto y comprueba qué URL queda en el navegador cuando termina de cargar.

Pulsa "¿El logotipo es incorrecto?" bajo el resultado para enviar la dirección al equipo. Si necesitas el archivo de inmediato, busca por nombre.

## Método 2. Buscar el producto por nombre en el catálogo

Abre el [catálogo de logotipos](../../logos/) y escribe el nombre del producto. Es útil cuando varios servicios comparten un dominio o cuando solo tienes una lista de empresas en un correo.

En la página de la marca, compara las versiones. Los símbolos funcionan en una lista que ya incluye los nombres. Si las imágenes van solas, los logotipos completos permiten identificar incluso las empresas que el lector ve por primera vez.

Puede que necesites letras blancas para una portada azul oscuro. Antes de cambiar los colores del archivo, comprueba cómo usa la empresa su logotipo sobre fondos oscuros.

## Método 3. Descargar la versión oficial del kit de prensa

Busca "Prensa", "Medios", "Manual de marca" o "Brand assets" en el pie del sitio. Allí puede haber un paquete de logotipos e instrucciones de uso. Si la empresa ofrece varios productos, comprueba el nombre de la carpeta dentro del paquete.

Las palabras `horizontal` y `vertical` suelen indicar cómo se distribuyen el símbolo y el nombre. La etiqueta `mono` suele identificar una versión de un solo color. Abre el archivo y compáralo con el ejemplo del manual. Un logotipo blanco puede parecer invisible en un visor de fondo blanco.

Si un colaborador te envió archivos para el informe, pregúntale qué versión prefiere en la portada. Aprovecha para confirmar los márgenes y el fondo. Cuando necesitas exactamente la versión que aparece en la cabecera, prueba a guardarla desde la página.

## Método 4. Guardar la imagen con el menú del navegador

Haz clic con el botón derecho en el logotipo y elige "Abrir imagen en una pestaña nueva". En el móvil, mantén pulsada la imagen hasta que aparezca el menú. El nombre del comando depende del navegador.

Si ves el logotipo entero en la pestaña nueva, guarda la imagen. Si solo aparece el símbolo, es posible que el nombre sea texto colocado a su lado. Si el menú solo permite abrir un enlace, inspecciona el elemento que contiene.

## Método 5. Encontrar el SVG o PNG original en el código

En [Chrome](../../logos/search/chrome/), haz clic con el botón derecho en el logotipo y elige "Inspeccionar". El panel Elements resalta el elemento que hay bajo el puntero. Si es un enlace `<a>`, despliégalo.

**Si ves un elemento `<img>`**, coloca el puntero sobre la dirección de `src` para ver la imagen. En `srcset` puede haber varias resoluciones. Para saber cuál cargó el navegador, abre Network, selecciona el filtro Img y recarga la página. Selecciona una solicitud y mira la pestaña Preview. Consulta la [referencia de filtros de Network](https://developer.chrome.com/docs/devtools/network/reference/#filter-by-type).

**Si ves un elemento `<svg>`**, selecciónalo entero, incluida la etiqueta de cierre `</svg>`. Elige Copy → Copy element en el menú contextual. Pega el código en un editor de texto plano y guarda el archivo con la extensión `.svg`. Comprueba que la etiqueta principal incluya `xmlns="http://www.w3.org/2000/svg"`. Abre el archivo en otra pestaña.

**Si el archivo está vacío**, busca una referencia como `<use href="#logo">`. La figura puede haberse quedado en la página original. Busca `id="logo"` en Elements. Si el dibujo depende de muchas figuras, máscaras y estilos, pide un SVG independiente a la empresa. Consulta cómo funcionan las referencias de un SVG.

**Si el enlace no contiene imágenes**, revisa `background-image` y `mask-image` en Styles. Si encuentras un valor `url(...)`, abre el archivo indicado. Una máscara puede contener solo la silueta y recibir el color de la página.

## Cómo comprobar el logotipo antes de enviar el informe

Coloca el archivo donde lo verá el lector y mira la diapositiva al tamaño de presentación. Si las letras se confunden, deja más espacio para el logotipo o escribe el nombre al lado del símbolo.

Cambia el fondo de la diapositiva. Si queda un rectángulo blanco alrededor del símbolo, puede formar parte del archivo. Cambiar el fondo en el buscador solo afecta a la vista previa. Busca una versión transparente o consulta [cómo comprobar el fondo](../logotip-s-prozrachnym-fonom/).

Abre el informe exportado en otro dispositivo. Comprueba que las letras siguen en su sitio y el símbolo aparece completo. Guarda la URL junto al archivo para poder localizar otra versión si te la piden.