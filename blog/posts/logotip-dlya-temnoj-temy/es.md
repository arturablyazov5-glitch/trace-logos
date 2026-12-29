---
title: Un Logo para el modo oscuro — Cómo adaptarlo
description: Por qué un logotipo desaparece en un fondo oscuro y cómo arreglarlo. Inversión de color, una segunda versión de la marca, fondos transparentes y golpes, auto-switching a través de CSS. Un colapso práctico con ejemplos.
tags: Logotipos, Modo oscuro, Diseño
---
Un logotipo que parece impecable en un sitio blanco se coloca en una interfaz oscura — y se fusiona con el fondo en la imprevisibilidad o crece un desagradable rectángulo blanco. El modo oscuro ha sido durante mucho tiempo un estándar, apoyado por los sitios web, aplicaciones y sistemas operativos mismos, así que casi cada marca finalmente golpea este problema. La buena noticia es que tiene sólo dos causas, y una vez que los comprendes, una solución es fácil de elegir.

## ¿Por qué una marca desaparece en un fondo oscuro

La primera causa es una **color oscuro marca**. Un logotipo negro o azul oscuro es contrastante en blanco, pero en un fondo casi negro su contraste cae casi a cero y la marca simplemente se disuelve. La segunda causa es una **opaque backing**: si el logotipo se guarda como [PNG](../png-ili-jpg-chto-luchshe/) o JPG con un fondo blanco, un rectángulo blanco aparece alrededor de él en una página oscura. A menudo ambas causas ocurren juntas, y luego la marca se fusiona y "pegatinas" a la vez.

:::warning Un rectángulo blanco alrededor del logo
Este es el síntoma más común, y se cura no al igualar el fondo al logotipo, sino al reemplazar el archivo con una versión que tiene un [transparente](../logotip-s-prozrachnym-fonom/): el problema es casi siempre el respaldo opaco. Si no hay versión transparente lista, el fondo tiene que ser eliminado — cómo hacerlo, en cómo quitar un fondo de una imagen.
:::

## De simple a robusto: cómo se fija

Como hay dos causas, las soluciones se desarrollan en escalada, desde lo más fácil hasta lo más fundamental.

El caso más simple es un **marca monocromo**. Si el logotipo es de color único, la inversión es suficiente: negro sobre el tema de la luz, blanco sobre el oscuro. Esto funciona porque tal marca lleva información a través de la forma, no color, y si está en [SVG](../svg-ili-png-dlya-logotipa/), la inversión es más fácil en el código, cambiando el `fill` valor (cómo cambiar los colores a mano – en [cómo cambiar el color de un logotipo](../kak-izmenit-cvet-logotipa/)). Cómo reducir una marca a un color, si todavía está coloreado - en [un logotipo blanco y negro](../cherno-belyj-logotip/).

Pero para un **marca de color** la inversión ya no funciona: un recolor literal arruina los colores de la marca — azul se vuelve naranja, rojo se convierte en cian. Así que aquí el siguiente nivel es necesario — un **versión separada para fondos oscuros**, preparado de antemano. Normalmente mantiene los colores de marca como son pero enciende o reemplaza sólo el elemento que "vanished" (por ejemplo, el texto negro se vuelve blanco), y si es necesario añade un esbozo delgado. Eso es exactamente lo que hacen las grandes marcas: [Apple](../../logos/tech/apple/), [Google](../../logos/search/google/), y [Spotify](../../logos/media/spotify/) especificar variantes separadas de luz y oscuro-background en sus pautas - parte de la [identidad de marca](../chto-takoe-firmennyj-stil/) fijada en el [marca](../chto-takoe-brendbuk/). Muchos logos en nuestros [catálogo](../../logos/) ya incluyen tales variantes en el bloque de versiones.

Pero incluso un color perfectamente elegido no ayudará si el archivo tiene un respaldo opaco, por lo que en la base de cualquier solución se encuentra una tercera condición fundamental: un **transparente**. Y aquí el vector ayuda de nuevo: [SVG](../svg-ili-png-dlya-logotipa/) La transparencia se incorpora en la naturaleza del formato —hay un fondo sólo donde usted dibujó explícitamente un relleno— por lo que SVG es casi siempre más seguro para el modo oscuro que un archivo de raster. Más sobre el archivo en sí — en [un logotipo con fondo transparente](../logotip-s-prozrachnym-fonom/).

## En un sitio web las versiones se cambian

Cuando todas las versiones están listas, queda un último paso, y en un sitio web no lo haces a mano. El navegador ya sabe qué tema ha elegido el sistema, y el `prefers-color-scheme` media query sustituye el archivo correcto en sí:

```css
.logo { content: url("logo-dark.svg"); }        /* default — for the light theme */
@media (prefers-color-scheme: dark) {
  .logo { content: url("logo-light.svg"); }     /* the white version for dark theme */
}
```

Un usuario con un tema de sistema de luz ve el logotipo oscuro, y uno con un tema oscuro ve la luz uno — sin una sola línea de JavaScript. El mismo truco funciona para el [favicon](../kak-sdelat-favicon/), donde también puede definir una versión separada para el tema oscuro del navegador.

## Qué planear por adelantado

Para evitar rehacerlo, tenga en mente algunos matices. El contraste debe ser revisado de forma real, no "a ojo": elementos que son demasiado oscuros se pierden incluso en un gris no negro. Y "modo oscuro" casi nunca significa negro puro — la mayoría de las interfaces usan un gris oscuro como #1e1e1, así que la marca debe ser probada en un fondo real, no #000. Y finalmente, no necesitan versiones de trabajo diferentes [logo adaptador](../adaptivnyj-logotip/). Todo esto es mucho más fácil si la fuente es [vector](../vektor-i-rastr-raznica/): [SVG](../svg-ili-png-dlya-logotipa/) cualquier versión toma un minuto, desde un final [PNG](../png-ili-jpg-chto-luchshe/) - Ya no.

Hay un caso separado que vale la pena mencionar — cuando no puedes controlar el fondo en absoluto, por ejemplo cuando el logotipo va a los socios, en las presentaciones de otras personas, o en plataformas donde aterrizará en quién sabe-qué. Entonces dos versiones no son suficientes, y una tercera opción "neutral" ayuda: una marca con un esbozo delgado o en su propia placa de color de marca pequeña que lee en versiones blancas, en la mano negra

## La corta escapada

Un logotipo desaparece en un fondo oscuro por dos razones: un color oscuro o un respaldo opaco, y las soluciones se acumulan en escalada: una marca monocroma sólo necesita inversión, un color necesita una versión de luz separada, pero en la base de todo se encuentra una marca monocroma. [transparente](../logotip-s-prozrachnym-fonom/), sin el cual ningún color elegido ayudará. En un sitio web las versiones deben cambiar automáticamente a través de `prefers-color-scheme`, y la fuente debe ser guardada como [vector](../svg-ili-png-dlya-logotipa/) - entonces cualquier versión de movimiento oscuro es un trabajo de un minuto.

Logos en el [Trace Logo catálogo](../../logos/) puede ser recolorado en el navegador, y puede descargar una versión clara o oscura en SVG y PNG.
