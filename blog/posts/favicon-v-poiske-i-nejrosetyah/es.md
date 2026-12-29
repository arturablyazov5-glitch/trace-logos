---
title: Por qué tu favicon aparece en la pestaña del navegador y desaparece de las búsquedas
description: Revisa las dimensiones y las URL de los iconos que faltan o siguen desactualizados en Google, Yandex y las fuentes de respuestas de IA tras un cambio de marca.
tags: Favicon, SEO, Búsqueda
---
Hace un mes que ves el icono nuevo en la pestaña del navegador. Los resultados de búsqueda aún muestran el antiguo. Un compañero abre la web en otro ordenador y te envía una captura con una tercera versión, un símbolo gris genérico. ¿Cuál de los tres hay que corregir?

Primero averigua de dónde procede cada imagen. Un **favicon** identifica un sitio en las pestañas y los marcadores del navegador. Los buscadores también pueden mostrarlo junto al enlace. El navegador y el rastreador de búsqueda pueden elegir diferentes archivos y recuperarlos en diferentes momentos. Con una lista de fuentes en una respuesta de AI, hay una cosa más que verificar antes de tocar la ilustración. ¿A dónde conduce realmente la citación?

## Localiza la página que conserva el símbolo antiguo

Abra el resultado y copie la dirección una vez que la página se haya cargado. Compárela con la dirección de la página de inicio donde revisó el nuevo diseño. Presta especial atención a la parte entre la barra doble y la barra siguiente. Una tienda, una revista y un centro de ayuda para la misma empresa pueden usar diferentes subdominios.

Imagine una escuela de fotografía en `example.org`, una colección de lecciones en `example.org/lessons/` y un horario en `classes.example.org`. Las tres páginas comparten un diseño. Para un estudiante, pertenecen a la misma escuela. Los dos primeros comparten un nombre de host. El horario tiene un nombre de anfitrión propio.

En sus [directrices de favicon](https://developers.google.com/search/docs/appearance/favicon-in-search), [Google](../../logos/search/google/) asocia un solo icono con cada nombre de host. Dos directorios en ese host comparten un favicon en los resultados de búsqueda si el motor muestra uno. El horario en su subdominio separado puede tener un icono diferente.

Supongamos que actualizaste la plantilla de lección solo. La nueva ilustración aparece en la pestaña al abrir una lección. El rastreador busca una referencia de favicon en la página principal de ese host. Así que empieza por ahí, incluso si la mayoría de los visitantes aterrizan directamente en lecciones individuales.

| Donde aparece el problema | Qué inspeccionar |
| --- | --- |
| Pestaña del navegador para una lección | Esa lección y las imágenes mencionadas en su fuente |
| Resultados de búsqueda para la lección | La página de inicio de la escuela y los archivos a los que hace referencia |
| Enlace al calendario | La página principal del subdominio de horario |
| Fuente en una respuesta | La URL de la cita y la dirección final después de redirigir |

Guarda una captura de pantalla de cada resultado afectado con el título de la página visible. Dentro de unos días, solo una pequeña muestra del icono te dirá poco sobre si proviene de una lección o del horario. Registra la fecha, la dirección y el servicio para que puedas distinguir una nueva observación de una captura de pantalla anterior.

## Busca todos los archivos que puede elegir el navegador

Abra la fuente de la página de inicio desde el menú de su navegador. Encuentre `icon` y mire a través de los elementos `link` cerca del comienzo del documento. En `<link rel="icon" href="/school.png" sizes="120x120">`, las piezas útiles son la ruta de acceso del archivo en `href` y las dimensiones declaradas en `sizes`.

Una ruta que comienza con una barra comienza en la raíz del sitio. Para nuestra escuela, eso significa `https://example.org/school.png`. Abra la dirección en una nueva pestaña para ver la imagen que devuelve el servidor. Repite cada icono que encuentres, incluido `apple-touch-icon`. Registra lo que obtienes en la dirección convencional `/favicon.ico` también.

Ese primer slash hace la diferencia. Si la página en `https://example.org/lessons/` hace referencia a `school.png` y el documento no tiene una URL base especial, el navegador solicita `https://example.org/lessons/school.png`. En la página principal, la misma referencia se resuelve en `https://example.org/school.png`. Una línea de una plantilla compartida ha producido dos direcciones. El desarrollador solo puede haber cargado un archivo.

Una dirección que abre una pantalla de inicio de sesión o el menú de la página principal aún necesita atención. El sitio puede haber devuelto una página web en lugar de una imagen faltante. Mire el tipo de contenido y el cuerpo de la respuesta en el panel de red. Para un PNG, espere `image/png` y la imagen en sí. Una respuesta exitosa con el estado 200 y una página de texto lo dejará sin la imagen.

## Cómo acabó una escuela con tres iconos

La escuela solía tener una cámara negra dentro de un círculo. Un diseñador creó una abertura roja, preparó un SVG para el encabezado y exportó varias imágenes pequeñas. Un desarrollador actualizó la parte superior del sitio. Aquí está lo que nuestra investigación podría aparecer.

| Archivo | Lo que se abrió | Donde aparece la referencia |
| --- | --- | --- |
| `/mark.svg` | Apertura roja | Página de inicio y lecciones |
| `/favicon.ico` | Cámara negra | Plantilla de página de inicio antigua |
| `/school-120.png` | Página con un menú | Página principal |
| `/apple-touch-icon.png` | Cámara negra | Página de inicio y lecciones |
| `https://classes.example.org/favicon.ico` | Calendario azul | Horario |

Ahora tenemos una explicación que vale la pena probar. Un navegador puede mostrar el nuevo diseño. La página de inicio todavía hace referencia a dos copias antiguas. El archivo raster de 120 píxeles no se abre por completo. El resultado de la búsqueda por sí solo no puede decirnos qué archivo ha seleccionado el rastreador, pero la lista ya nos dice qué copias deben reemplazarse.

![Un diafragma nuevo, una cámara antigua y un menú en tres direcciones de iconos](/assets/blog/favicon-v-poiske-i-nejrosetyah/example.webp "Abre cada URL por separado. En este ejemplo, la dirección que termina en .png devuelve una página web.")

Considere el calendario por separado. Si la escuela ejecuta el horario y controla la plantilla de subdominio, déle la misma apertura. Si un proveedor externo maneja las reservas, averig. quién es el propietario de la página primero. Editar la página de inicio de la escuela no puede cambiar la ilustración del sitio web de otra compañía.

En el dominio de la escuela, exporta el conjunto completo desde el mismo dibujo. Restaura el PNG en su dirección declarada. Visita cada URL de nuevo y comprueba el contenido contra fondos claros y oscuros. Registra qué archivos conservaron sus nombres y cuándo estuvo disponible la nueva ilustración. Esa fecha será útil cuando revises el siguiente rastreo.

## Qué tamaños preparar para los buscadores

[Google](../../logos/search/google/) requiere una imagen cuadrada de al menos 8 × 8 píxeles. Su documentación recomienda un archivo de más de 48 × 48. Los formatos compatibles para la búsqueda incluyen PNG e ICO. Incluso si su navegador muestra un SVG, dele al rastreador una opción de trama adecuada también.

[Yandex](../../logos/search/yandex/) lista 120 × 120, 32 × 32 y 16 × 16 píxeles en su [guía para propietarios de sitios](https://yandex.ru/support/webmaster/ru/search-results/favicon). El tamaño más grande o un SVG puede mejorar la definición en todos sus servicios. La misma guía explica algo particularmente relevante para la escuela. Un rastreador puede seleccionar cualquier archivo adecuado de varias opciones, incluida la imagen especificada como `apple-touch-icon`.

Un PNG cuadrado que mide 120 píxeles por lado cumple con las recomendaciones de ambos tamaños. Hace una exportación útil incluso si el diseñador mantiene un [vector master](../svg-ili-png-dlya-logotipa/). Elimina referencias duplicadas obsoletas y asegúrate de que todos los tamaños restantes muestran la misma marca.

:::tip Comprueba el resultado antes de publicar
El [generador de favicon](../../tools/favicon-generator/) acepta tu ilustración, la muestra en una pestaña y muestra las versiones de 16, 32 y 48 píxeles una al lado de la otra. Descarga el paquete y sigue nuestra [guía de instalación](../kak-sdelat-favicon/) para conectar los archivos a tus páginas.
:::

## Qué se distingue a 16 píxeles

La apertura roja tiene seis láminas separadas por espacios blancos estrechos. En un cuadrado de 120 píxeles cada espacio mide tres píxeles. Escala la imagen a 16 píxeles y el ancho calculado cae a 0,4 píxeles. Una línea blanca puede convertirse en un borde rojo pálido. Pierde las seis líneas y la pestaña contiene un punto rojo.

Haga otra versión con una abertura central más amplia y más espacio entre las cuchillas. Coloque ambas versiones entre los iconos de otros [servicios de educación](../logotipy-obrazovatelnyh-servisov/). Vea la página con un zoom normal. ¿Puedes elegir la apertura cuando hay tres círculos rojos más cerca?

Si la imagen sigue mezclada, mantenga un recorte distintivo o pruebe con un [monograma](../chto-takoe-monogramma/). Elija un detalle que también aparezca en el logotipo completo. Alguien que vaya de un resultado al sitio debe reconocer la misma escuela. Esta es una razón práctica para preparar un [logotipo responsivo](../adaptivnyj-logotip/) antes de construir el sitio.

Coloque el diseño contra una superficie oscura. Una abertura transparente en la abertura ahora se verá oscura. Una apertura blanca permanecerá blanca. Decida qué efecto desea. Si el borde desaparece en [modo oscuro](../logotip-dlya-temnoj-temy/), pruebe con un respaldo sólido o ajuste el contraste de la forma en sí. Compruebe también el PNG más simple. Puede aparecer en la búsqueda independientemente del tema del navegador.

### Compara pestañas, marcadores y pantalla de inicio

Usa una lección que los estudiantes revisen frecuentemente en sus teléfonos. Ábrela entre varias otras páginas, guárdala en marcadores y agrega el sitio a la pantalla de inicio de un teléfono de prueba si tus estudiantes usan esa opción. Compara los tres resultados con los archivos de origen: un acceso directo del teléfono puede tener una cantidad diferente de espacio alrededor de la apertura porque se basa en un conjunto separado de iconos.

Suponga que el marcador y el acceso directo del teléfono se ven diferentes. Abra ambas imágenes en el mismo tamaño en un editor y elimine temporalmente el color. Compare el número de cuchillas, la posición de la abertura y la dirección en la que giran. Estos detalles deben identificar la escuela incluso si los fondos difieren. Si una abertura tiene una abertura redonda y la otra un hexágono, verifique qué dibujo aprobó el diseñador.

Los márgenes exteriores pueden variar. Un icono [app](../ikonka-prilozheniya/) puede necesitar espacio para esquinas recortadas. En una pestaña los mismos márgenes podrían quitar varios píxeles preciosos del dibujo. Mantén el contorno consistente y elige el espaciado para cada tamaño.

Finalmente, pida a un estudiante que encuentre la escuela entre pestañas abiertas y regrese a una lección en particular. Si cada lección comparte un icono, los títulos de las páginas deben distinguirlos. Pon "Fotografía nocturna" o "Iluminación de estudio" al principio del título. Liderar con el nombre de la escuela en cada página puede dejar una fila de fragmentos de título idénticos. Un simple cambio de redacción te ahorra dibujar un conjunto separado de iconos para cada lección.

## A qué archivos puede acceder el rastreador

Abra la página de inicio y la imagen en una ventana del navegador donde haya cerrado sesión en su cuenta. Asegúrese de que ambas sean de acceso público. Si los archivos están en otro lugar, compruebe las reglas de `robots.txt` en el host principal y en el host de la imagen. Una visita exitosa desde su computadora solo establece lo que su navegador puede ver.

Para la búsqueda [Google](../../logos/search/google/), Googlebot necesita acceso a la página principal y Googlebot-Image necesita acceso al archivo. El motor de búsqueda recomienda mantener estable la URL del favicon. Después de un reemplazo, puede solicitar otro rastreo de la página de inicio a través de la herramienta de inspección de URL. Cumplir con todos los requisitos aún deja la decisión de mostrar un icono con el motor de búsqueda.

Para [Yandex](../../logos/search/yandex/), compruebe los diagnósticos en el panel del webmaster. La guía permite hasta dos semanas después de que el rastreador recupere el favicon. Contar desde ese evento. El día que el diseñador entregó el archivo te dice poco sobre la fecha del rastreo.

Una vez que la pestaña y la página de inicio se ven bien, la dirección funciona y el rastreador ha recuperado el nuevo archivo, dé tiempo para que cambien los resultados de búsqueda. Cambiar el nombre de la imagen diariamente dificultará la investigación. Necesitaría buscar cinco versiones diferentes en los registros de solicitudes.

## Por qué una respuesta de IA puede mostrar otro icono

Imagina preguntar dónde inscribirte en una clase de fotografía nocturna. Una respuesta podría mencionar la escuela, citar una reseña y vincular a un formulario de reserva. Expanda las fuentes antes de investigar la imagen. ¿Qué página aparece al lado? Si una revista de la ciudad publicó la revisión, su propia marca tiene sentido al lado de esa cita.

Incluso una cita al sitio correcto puede llevar directamente al horario. Compruebe el nombre de host de nuevo. Si coincide, registre la fecha, el aviso, el servicio y la dirección completa. Compara la imagen con cada versión de tu inventario de archivos. A veces, esa comparación revela una copia olvidada de la cámara antigua.

Cada servicio puede presentar fuentes de manera diferente. Una vista puede incluir una pequeña imagen, mientras que otra enumera un dominio solo. El icono no puede explicar por qué una fuente en particular lo convirtió en una respuesta. Nuestro artículo sobre [preparar un sitio para la búsqueda de IA](../sajt-dlya-nejrosetej-geo/) analiza el contenido de la página en sí.

Copia el destino del resultado. Si conduce a un subdominio escolar, repite la comprobación en la página principal de ese subdominio. Puede tener su propio icono incluso cuando los horarios se vean idénticos.

## Qué enviar al equipo de desarrollo

La escuela ahora puede escribir una solicitud precisa. "Las pestañas de la página de inicio y de la lección muestran una abertura roja. Los resultados de búsqueda de la lección todavía tienen una cámara negra. La fuente de la página de inicio hace referencia a dos archivos antiguos, y la dirección PNG de la escuela abre el menú de navegación. Se adjuntan el inventario de URL, una captura de pantalla del resultado y los nuevos archivos de apertura. Estamos revisando el calendario de su anfitrión por separado”.

Después de la corrección, registra cuándo verificaste cada dirección y cuándo tuvo lugar el siguiente rastreo. La próxima vez que alguien vea un nuevo icono en una pestaña y uno antiguo en otro lugar, puede mostrar qué copia aún necesita trabajo o qué servicio aún no ha actualizado su resultado.