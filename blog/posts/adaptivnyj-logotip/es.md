---
title: Un logotipo adaptable — Lo que es y cómo hacer uno
description: Lo que es un logotipo adaptable (responsivo), por qué se necesitan versiones simplificadas de la marca para pequeños tamaños, y cómo prepararlos. Un sistema de logotipo completo, símbolo y favicon, con ejemplos de marca.
tags: Logotipos, Receptivo, Diseño
---
El mismo logotipo tiene que encajar en un encabezado del sitio en el escritorio, en un 16×16-pixel [favicon](../kak-sdelat-favicon/), y sobre un avatar social. La captura es que una marca perfectamente legible se convierte en un bloque murky en miniatura: letras fusionar, detalles delgado desaparecen. Es tentador "sólo encoger" un archivo, pero es exactamente donde se esconde el error — la reducción no simplifica el detalle, sólo se fusiona. Tan fuertes marcas lo hacen de manera diferente.

## ¿Por qué un archivo no es suficiente?

Un logotipo vive en tamaños que difieren cientos de veces —de una bandera a un favicon— y esa es la razón clave para que un archivo por todo no funciona. La versión completa con el nombre en 16 píxeles se convierte en mush inalcanzable, y ese es exactamente el mecanismo por el cual una [logo se ve borroso](../pochemu-logotip-razmytyj/) a tamaño pequeño: el software no tiene nada que mostrar sino detalles fusionados.

El enfoque adaptativo resuelve esto a nivel de intención: en lugar de un archivo, la marca prepara un **sistema de varias versiones de una marca**, cada uno por su rango de tamaño. En grandes tamaños todo se muestra, en pequeños sólo el núcleo más reconocible. Por lo tanto el principio principal: el menor el tamaño de la pantalla, el más simple la versión debe ser.

## Los niveles de un logotipo adaptable

El sistema clásico es de tres o cuatro pasos, de lleno a mínimo, y cada paso deja de leer en el tamaño anterior:

| Versión | Lo que muestra | Donde se usa |
| --- | --- | --- |
| Total | Signatura + nombre completo | encabezado del sitio, presentaciones, impresión |
| Reducida | Signo + nombre corto o símbolo solamente | Tablet, cabecera estrecha, móvil |
| Compacto | Signatura o [monograma](../chto-takoe-monogramma/) sólo | Avatares, menús móviles, aplicaciones |
| Minimal | Un icono para un 16-32px [favicon](../kak-sdelat-favicon/) | pestaña de navegador, marcadores |

No todas las marcas necesitan los cuatro pasos — un pequeño proyecto se hace con dos, la versión completa y un icono— pero la lógica es la misma en todas partes.

## Qué marcas tan conocidas lo hacen

Que esta lógica no es teoría es visible en grandes marcas. [Google](../../logos/search/google/) encoge su marca de palabras completa al color "G" — exactamente lo que usted ve en el [favicon](../kak-sdelat-favicon/) y en aplicaciones móviles. [Spotify](../../logos/media/spotify/) está casi siempre representado en su interfaz por el símbolo redondo solo, y [VK](../../logos/social/vk/) usa el marcador completo o un compacto [monograma](../chto-takoe-monogramma/) dependiendo de la colocación.

Y el [Apple](../../logos/tech/apple/) el símbolo es autosuficiente en conjunto — funciona desde el billboard al favicon sin cambios, porque es extremadamente simple de comenzar con. Y esto sugiere una conclusión más importante que cualquier paso: el más simple de la marca de origen, las menos versiones que necesita. No es un accidente que las marcas pasan años [simplificando sus logotipos](../pochemu-brendy-uproshchayut-logotipy/) — La simplificación mejora directamente la adaptabilidad, lo que significa que comienza antes de cortar versiones, con la forma de la marca en sí.

## Cómo construir un logotipo adaptable

En la práctica, el edificio repite la misma lógica. Empiezas con la versión completa en vector — la fuente debe ser [SVG](../svg-ili-png-dlya-logotipa/) o AI, de la cual cada derivado viene sin pérdida (por qué vector – en [vector vs raster](../vektor-i-rastr-raznica/)). Luego en la marca se encuentra la parte que es reconocible por sí misma - el símbolo, primera letra, [monograma](../chto-takoe-monogramma/): se convierte en la base de la versión compacta. Luego simplificas esa base hacia pequeños tamaños, eliminando líneas delgadas, texto pequeño, gradientes y sombras — cualquier cosa que desaparece en miniatura. Y por separado preparas un icono cuadrado para 16–32 píxeles para los 16–32 píxeles [favicon](../kak-sdelat-favicon/). El cheque principal es mirar cada versión no en el mockup al 100%, sino en su tamaño real, donde se sentará.

:::tip La regla "bebir a un icono"
Una prueba de adaptabilidad simple: reducir el logotipo a 16 píxeles y mirar desde una distancia. Si la marca sigue siendo reconocible — el sistema es bueno. Si se convirtió en un bloque — usted necesita una versión simplificada separada para pequeños tamaños, y es mejor hacerlo deliberadamente que confiar en "lo hará".
:::

## Cómo sustituir las versiones en un sitio web

Cuando las versiones están listas, en un sitio web el derecho es sustituido por ancho de pantalla – a través de `<picture>` o las consultas de los medios CSS:

```html
<picture>
  <source media="(max-width: 600px)" srcset="logo-mark.svg">   <!-- narrow screen: symbol only -->
  <img src="logo-full.svg" alt="Logo">                          <!-- wide: full version -->
</picture>
```

En el móvil un símbolo compacto muestra, en el escritorio el marcador completo. El mismo principio "una versión dedicada para cada contexto" se basa en [tamaños de logotipo para diferentes plataformas](../razmery-logotipa-dlya-sajta-i-socsetej/), donde cada red social tiene sus propios requisitos para avatar y cubrir.

## La adaptabilidad es parte de una idea más grande de una marca flexible

El tamaño no es la única dimensión a la que una marca tiene que adaptarse y la adaptabilidad se sienta al lado de dos tareas relacionadas. Además del tamaño, un logotipo debe trabajar en la luz y la oscuridad — un desglose separado, [un logotipo para el modo oscuro](../logotip-dlya-temnoj-temy/). Y debe existir en diferentes formatos: [SVG](../svg-ili-png-dlya-logotipa/) para la web, [PNG](../png-ili-jpg-chto-luchshe/) para correo electrónico y presentaciones (una visión general completa) en [qué formato necesita un logotipo](../v-kakom-formate-nuzhen-logotip/)). Y si la marca cambia no sólo por tamaño sino por llenado, eso ya es un [logo dinámico](../dinamicheskij-logotip/) - el siguiente paso de la misma idea.

:::warning No confunda adaptabilidad con estiramiento
Un logotipo adaptable es diferentes versiones para diferentes tamaños, no un archivo que CSS se encoge a 16 píxeles. El estiramiento no simplifica los detalles, se fusionan, es exactamente por eso una marca [Parece borroso](../pochemu-logotip-razmytyj/) incluso cuando el archivo es vectorial. Todo el punto de adaptabilidad es sustituir una forma simplificada deliberadamente para cada tamaño en lugar de depender en escala.
:::

## La corta escapada

Un logotipo adaptable es un sistema de varias versiones de una marca, cada una de ellas para su rango de tamaño, porque reducir un archivo no simplifica los detalles, pero sólo los fusiona. Generalmente hay tres o cuatro pasos — de lleno a un mínimo [favicon](../kak-sdelat-favicon/) icono — y el principio principal es simple: el tamaño más pequeño, el más simple de la versión. Se guardan como [vector](../svg-ili-png-dlya-logotipa/) y sustituida por ancho de pantalla. Y desde el más simple de la marca de origen, las menos versiones que necesita, la adaptabilidad real comienza no con los archivos de corte, pero con [sencillez](../pochemu-brendy-uproshchayut-logotipy/) de la forma en sí.

Para ver cómo se construyen marcas simplificadas de marcas conocidas — y descargarlas en SVG o PNG—, diríjase a la [Trace Logo catálogo](../../logos/).
