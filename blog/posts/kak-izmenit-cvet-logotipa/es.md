---
title: Cómo cambiar el color de un logotipo en línea
description: Guía paso a paso para recolorar un logotipo SVG en su navegador — no es necesario Photoshop o Illustrator. Casos de uso común, errores para evitar y notas de copyright.
tags: Logos, SVG, Color
---
Una pisada de sitio oscuro, y necesita un logotipo blanco. Tarjetas de negocios para imprimir llamadas para negro. Una página de pareja en la paleta de alguien más pide el logotipo en sus colores. La tarea surge constantemente, y hace unos años había una respuesta: abierto [Illustrator](../../logos/design/illustrator/), encontrar cada nodo y recolor a mano. Hoy la misma operación se ajusta en un minuto, y sin un solo programa instalado, justo en el navegador. La razón está en el formato de archivo en sí.

## ¿Por qué sólo el vector puede ser recolorado

Toda la facilidad descansa en una propiedad de SVG: en ella, **el color se almacena por separado de la forma**. Dentro de un `<path>` tag se sienta un atributo como `fill="#005BFF"`, un parámetro separado al lado del dibujo. Cambia el valor y los cambios de relleno, mientras que las líneas, curvas y proporciones permanecen intactas. Usted está editando esencialmente un archivo de texto.

PNG es lo opuesto, y eso representa toda la diferencia. En raster, el color es **horneado en cada pixel**: para convertir un logotipo azul blanco, usted repaint miles de puntos mientras que puntúa alrededor de los bordes anti-aliased. Eso es trabajo real en un editor de gráficos en lugar de cambiar un valor. Por lo tanto, la regla simple: sólo SVG recolors fácilmente. Si todo lo que tiene es un PNG, usted necesitará un vector primero; por qué y cómo, que cubremos en [SVG o PNG para un logotipo](../svg-ili-png-dlya-logotipa/).

Y como el color en SVG vive en un valor ordinario que puede cambiar, cambiarlo no requiere un editor pesado. Una interfaz que muestra esos valores y le permite hacer clic en ellos es suficiente.

## Cómo cambiar el color en el Logo Trace

Así es exactamente como funciona el editor en las páginas de catálogo: tira los colores directamente del SVG y te permite reemplazar cualquiera de ellos.

1. Abra la página del logo que desea en el [catálogo](../../logos/).
2. Haga clic en el logo para abrir el panel de edición.
3. En el **"Colores de colores sólidos"** bloque que ves cada color utilizado en el SVG, el mismo `fill` valores.
4. Haga clic en un color y seleccione una nueva en el selector HSV, o escriba un código HEX exacto si ya lo sabe.
5. Descargue el resultado como SVG o PNG, o copie código listo para pegar en su sitio.

Un detalle importante elimina el miedo de arruinar algo: la historia de la edición apoya **deshacer y rehacer**. Puede ejecutar a través de cinco variantes y volver al original en cualquier momento; el archivo en el catálogo no cambia, usted trabaja en una copia. Y si el logotipo es multicolor, tiene varios rellenos independientes: puede recolorar un detalle y dejar el resto, o derrumbar todo a un solo color. Eso es lo que decide qué tareas toman dos clics.

Un matiz se refiere a cómo usted toma el resultado. Un SVG descargado almacena los nuevos colores dentro del archivo, por lo que es seguro de entregar a los desarrolladores o a una imprenta. El código copiado se comporta de manera diferente: va directamente en el marcado HTML, y el color allí vive como un parámetro CSS ordinario que los estilos de página pueden anular. Para el modo oscuro que es conveniente, porque una marca recolora a través de un archivo propio. `fill` para elementos anidados, que ganará el color que elegiste, y la marca en la página terminará en una sombra que nunca viste en el editor.

## Donde esto es realmente necesario

Lo que sigue son exactamente las situaciones que le hicieron abrir este artículo.

- **Logo blanco para un fondo oscuro.** Reemplazar el color principal con `#FFFFFF`. El movimiento estándar para los calzados, los cabeceros oscuros y las diapositivas de tema oscuro, el mismo caso de la introducción.
- **Versión de color único.** Derrumba todos los colores a uno: negro para impresión de tarjetas de visita, gris para una marca de agua de foto. Menos colores significa impresión más barata, más predecible.
- **Logo para camisetas y merch.** Aquí se requiere casi siempre una versión de un solo color: la impresión de tela multicolor es pricier y no siempre disponible, por lo que la marca prepara una versión mono con antelación.
- **Favicon o icono de aplicación.** En tamaños pequeños una versión simplificada de color único lee mejor que una multicolor, más en el [guía de favicon](../kak-sdelat-favicon/).
- **Adaptarse a una paleta de proyectos.** Fijar el logotipo de un socio en los colores de su diseño, pero sólo si la marca guía lo permite. Volveremos a las pautas de abajo.

Tres de los cinco escenarios necesitan un color exacto y la exactitud no puede ser avistada.

## Cómo encontrar el HEX exacto antes de recolorar

Si eliges una sombra visualmente en el picador, el resultado casi siempre pierde el color de la marca ligeramente, y la brecha entre "aproximadamente este azul" y un exacto `#005BFF` es obvio, especialmente al lado del original. Así que cuando usted necesita un color de marca específico, conoce el HEX con antelación.

Para el archivo fuente el código ya se muestra en el bloque "Colores de la marca" en la página del logotipo, por lo que no se necesita caza. Pero si la sombra viene de un logotipo de terceros, una captura de pantalla o el elemento de diseño de otra persona, usted tendrá que leerlo primero. Cómo hacer que de forma fiable (eyedropper, captura de pantalla, código) está cubierto en [«Cómo encontrar el color exacto del logotipo»](../kak-uznat-cvet-logotipa/). Con un HEX en la mano, recolorar se convierte en sustitución de un valor, y falta ya no es posible.

## Cómo comprobar el contraste con los números

Un código exacto resuelve la primera mitad de la tarea. La segunda mitad comienza donde la marca recolorida aterriza en un fondo específico, y aquí el ojo engaña tan fácilmente como lo hace al elegir una sombra.

Los umbrales vienen del estándar de accesibilidad de WCAG: grandes gráficos y elementos de interfaz necesitan una relación de contraste de al menos 3:1 en el fondo. Un logotipo formalmente no es texto, pero cuando lleva el nombre de la empresa, legibilidad obedece los mismos números. Cualquier calculadora de contraste en línea comprueba un par de colores: introducir dos valores HEX y leer la relación.

Una dificultad separada aparece en un fondo no uniforme. Una foto o gradiente bajo el logotipo da contraste diferente en diferentes puntos, y una marca que lee en la esquina izquierda desaparece en la derecha. La solución estándar aquí es una placa de respaldo: un panel semitransparente bajo la marca o una capa de obscuramiento sobre toda la imagen. Las pautas del sistema de pago hacen exactamente esto, prescribiendo qué versión de la placa va en qué fondo.

## Qué hacer cuando todo lo que tienes es un PNG

Todo lo descrito hasta ahora funciona en una condición: un vector está a mano. Pero lo que generalmente llega es un PNG, descargado hace mucho tiempo, y la cuestión de cómo recolorarlo vuelve.

La respuesta directa: encontrar el SVG primero, y volver a la raster sólo después de que la búsqueda falla. Un vector oficial casi siempre existe, y recuperarlo es más rápido que luchar con píxeles. [nuestro catálogo](../../logos/), el kit de prensa en el sitio de la empresa y su sección "Media"; el orden de búsqueda completo está cubierto en [cómo descargar un logotipo de un sitio web](../kak-skachat-logotip-s-sajta/).

Cuando no existe ningún vector en ningún lugar, recolorar un PNG sigue siendo posible, aunque la dificultad depende de la marca. Un logotipo de un solo color en un fondo transparente toma un minuto: en cualquier editor se superpone una capa del color necesario en un modo de mezcla que preserva el canal alfa. Una marca con gradientes, sombras o varios colores resiste esto, porque cada sombra tiene que ser seleccionado por separado y los bordes antialias convertidos [cómo convertir un logotipo en vector](../kak-perevesti-logotip-v-vektor/).

## Errores comunes

Casi todos los problemas de recoloración se reducen a dos causas: confiar en el ojo donde se necesita un código, e ignorar el contexto en el que se encuentra el logotipo.

:::warning Cambiar el color por ojo en lugar de por HEX
El escoge visual en el escote casi siempre desciende del color de la marca. Si necesita un tono de marca específico, escriba el HEX exacto. Un par de por ciento de brillo muestra al instante.
:::

:::warning Bajo contraste en un nuevo fondo
Al recolorar un logotipo blanco o ligero, compruebe el contraste con el fondo en el que se encuentra, especialmente si la marca termina en una foto o gradiente. Demasiado ligero una marca en un fondo ligero se vuelve inleable, y que cuenta como un fallo de accesibilidad.
:::

:::warning Recoloración de elementos que no debe tocar
En algunos logotipos, ciertos detalles (el ® junto al nombre, un elemento de forma protegida) no pueden ser cambiados por la marca guía, incluso cuando el editor técnicamente lo permite. Aquí la libertad técnica golpea un límite legal.
:::

El último error conduce fuera de la interfaz y a la ley. Merece una palabra separada: la herramienta permitirá todo, mientras que la marca puede prohibirla.

## La libertad técnica no anula los derechos

El editor recolorará cualquier logotipo a cualquier color, ese es su trabajo. Pero la mayoría de las marcas publican **Directrices** que gobiernan la paleta, espacio mínimo claro, proporciones y antecedentes permitidos. Para materiales oficiales (páginas de socios, comunicados de prensa, presentaciones con el logotipo de otra persona) comprobar las reglas de la marca; en la página del logotipo en nuestro catálogo vinculamos la directriz cuando se publica.

Las restricciones típicas se repiten de marca a marca, y conocerlas con anticipación ayuda. Una versión monocroma se permite generalmente en dos variantes solamente: totalmente negra y totalmente blanca. Recolorar en un color arbitrario es más a menudo prohibido de forma directa. La inversión (una marca blanca en el fondo de la marca) se permite casi siempre, mientras que el color de marca en el fondo coloreado de otra persona no se permite casi nunca. [«¿Puede utilizar el logotipo de otra persona»](../mozhno-li-ispolzovat-chuzhoy-logotip/).

## ¿Qué sigue?

Un logotipo recolorado terminado no tiene que ser descargado como un archivo. Copia el código SVG directamente del editor y [pegarlo en Figma](../kak-vstavit-logotip-v-figma/): se aterriza sobre el lienzo completamente vectorial y editable, como si lo hubieras hecho allí. Desde allí la marca viaja a un diseño de página web, una presentación o merch.

Y si la versión recolorada es necesaria regularmente, guárdala a la biblioteca compartida del equipo; una carpeta personal no ayudará aquí. De lo contrario en seis meses cada diseñador comenzará a recolorar el logotipo de nuevo y perderá inevitablemente la sombra.

## En resumen

Recoloring a logo stopped being a designer's job specifically because SVG stores color as a separate value; you can change it with a click in the browser. Pero la facilidad de la herramienta termina donde comienzan dos límites: la precisión (necesita un HEX y un contraste) y los derechos (necesita la directriz de la marca). Tenga en cuenta y pruebe el editor de color en cualquier logotipo en cualquier logotipo. [nuestro catálogo](../../logos/).
