---
title: Cómo encontrar un color de salida del logotipo — el código HEX en 30 segundos
description: Cinco maneras de obtener el color HEX del logotipo — navegador y los eyedroppers Figma, guías oficiales, la fuente SVG y herramientas en línea. Por qué un eyedropper en un JPG miente.
tags: Colores, Logos, ¿Cómo?
---
Necesitas un botón "Regístrate con VK" en el azul exacto de la marca, un fondo que coincida con el logotipo de un cliente, o una cubierta en los colores corporativos — y no hay código de color a la vista. Ojoballing no funciona: la brecha entre "probablemente verde" y el oficial #21A038 es visible al instante y se ve descuidado. Aquí está cómo conseguir el HEX exacto de cualquier color del logotipo.

:::note TL;DR
La fuente más fiable es la **logo SVG file** — el color está escrito en el código, sin distorsión. **eyedropper** en [Figma](../../logos/design/figma/) o una extensión del navegador. Lo más peligroso es un eyedropper en un JPG de búsqueda de imagen: compresión distorsiona los colores y copiará un tono dañado.
:::

## Lo que HEX es y por qué todos lo hablan

HEX escribe color como #RRGGBB: dos dígitos hexadecimales cada uno para rojo, verde y azul. #FF0000 es rojo puro. Es el lenguaje universal entendido por CSS, [Figma](../../logos/design/figma/), [Photoshop](../../logos/design/photoshop/), constructores de sitios y cada desarrollador. Libros de marca duplican los colores en RGB (pantallas) y CMYK/Pantone (impresión), pero para el trabajo digital HEX es suficiente.

## Método 1. Léelo desde el SVG — el estándar de oro

Si tiene el logotipo de SVG, el color ya está dentro. Abra el archivo en cualquier editor de texto y busque `fill` atributos:

```
<path fill="#21A038" d="M45.2 12.6..."/>
```

Ese es el color exacto de la marca como el diseñador lo definió — sin compresión, sin color de deriva. Múltiples rellenos significa múltiples colores de paleta.

## Método 2. El ombligo de Figma

Suelta el logo [Figma](../../logos/design/figma/), seleccione una forma - el relleno muestra en el panel derecho con su HEX. O presione I para el eyedropper en cualquier lugar de lienzo. Funciona con vectores y archivos de mapa por igual.

## Método 3. El eyedropper del navegador

- **Extensiones de color-picker** (ColorZilla y amigos) — muestre cualquier píxel de cualquier página.
- **DevTools:** si el color se establece en el CSS del sitio, inspeccionar el elemento (F12), el valor exacto está justo ahí en los estilos.
- **[Chrome](../../logos/search/chrome/) sin extensiones:** cualquier reloj de color en DevTools abre un eyedropper que puedes apuntar en la página.

## Método 4. Directrices oficiales de marca

Las grandes empresas publican páginas de marca donde se escriben los colores corporativos: HEX, RGB, CMYK, Pantone. Legalmente esta es la fuente "más correcta" — el color que la marca en sí le pide que utilice. Buscar "marcas de nombres".

## Método 5. Herramientas en línea

Servicios de imagen-color-picker: subir una imagen, hacer clic en un punto, obtener el HEX. Obras — con la caveat abajo.

## ¿Por qué el párpado a veces miente

:::warning Tres fuentes de distorsión
1. **Compresión JPG.** JPG crea píxeles de transición a lo largo de los bordes de color. Muestra el borde de una carta y consigue una mezcla con el fondo, no el color de la marca.
2. **Perfiles de color.** La misma imagen puede producir valores ligeramente diferentes a través de monitores y navegadores, especialmente si se guarda en la pantalla P3 en lugar de sRGB.
3. **Transparencia y superposición.** Un logotipo sentado en una capa semitransparente le da al eyedropper un color mezclado, no el original.
:::

Por lo tanto, la regla: el eyedropper para trabajos rápidos, SVG o las directrices para el trabajo final.

## Qué hacer con el color siguiente

Con el HEX en la mano, usted típicamente: construir una paleta alrededor de ella, comprobar el contraste de texto en ese fondo (accesibilidad quiere al menos 4.5:1 para el texto del cuerpo), convertir a RGB o CMYK para imprimir. Cualquier convertidor de color lo hace al instante.

Y si su tarea es la inversa —no la lectura del color sino el cambio en el logotipo mismo— tenemos una guía separada: [cómo cambiar el color de un logotipo](../kak-izmenit-cvet-logotipa/).

## La hoja de infidelidad del sistema de color: HEX, RGB, HSL, CMYK, Pantone

Un color, cinco notaciones — y paga saber cuál es para qué:

| Sistema | Ejemplo (por ejemplo)[Sber](../../logos/bank/sber/) verde) | Se utiliza en |
| --- | --- | --- |
| HEX | #21A038 | CSS, [Figma](../../logos/design/figma/), todo lo digital |
| RGB | rgb(33, 160, 56) | mismo número, diferente envoltura |
| HSL | hsl(131, 66%, 38%) | práctico para tonos de conducción en CSS |
| CMYK | ≈ 79/0/89/0 | Impreso |
| Pantone | un color de mancha del catálogo | marca de impresión donde la sombra es crítica |

Las consecuencias que importan. HEX y RGB son el mismo número: la conversión es exacta. **CMYK es un espacio de color diferente**: algunos colores brillantes de pantalla son inalcanzables en impresión, por lo que una conversión casual en línea puede decepcionar en papel. Para impresión seria, las marcas ordenan pruebas o usan Pantone — un catálogo físico de tintas de referencia independientes de la configuración de cualquier impresora.

**HSL** es el ayudante infravalorado: la dulzura-saturación le permite derivar una paleta del color de la marca significativamente: la sombra del azafato = mismo tono, menor ligereza; un fondo pastel = mismo tono, baja saturación, mayor ligereza.

## Recoger toda la paleta de la marca, no sólo un color

La tarea real es generalmente "recoger los colores de la marca para un mockup".

1. **La primaria** — del logotipo de SVG o de las directrices (métodos arriba).
2. **Colores secundarios.** Abre el sitio o la aplicación de la marca. En las herramientas de desarrollo del navegador, busca las variables CSS de `:root`. Muchos sitios guardan ahí la paleta completa, con tonos principales, acentos, fondos y colores del texto.
3. **Contraste** — antes de usar una paleta prestada, ejecute los pares de texto/de fondo a través de un chequeador de contraste (4.5:1 mínimo para el texto corporal, 3:1 para grande).
4. **Fijación** — almacenar el resultado como [Figma](../../logos/design/figma/) estilos o variables CSS para que el color se ingrese una vez, no se copiar-pasted alrededor.

:::tip Video y gradientes de eyedropping
Dos casos traicioneros. Video: los colores en las imágenes se hacen por compresión y graduación - no muestre un color de marca de un [YouTube](../../logos/media/youtube/) frame; find a static source. Gradients: a gradient logo has two or more "primary" colors — sample both end; in the SVG they're explicit stops inside `<linearGradient>`.
:::

## En resumen

HEX de la fuente SVG es el estándar de oro, las pautas de marca son la fuente oficial, el eyedropper es la manera rápida — utilizado cuidadosamente en JPGs. Haga clic en el medio de rellenos sólidos, no bordes, y no confíe en los colores de imágenes re-codificadas.

Para saltar el trabajo del detective completamente: cada página de marca en nuestra [Logotipos](../../logos/) tiene un bloque "Colores de marca" — todos los códigos oficiales HEX extraídos directamente del SVG original, copiados con un clic.
