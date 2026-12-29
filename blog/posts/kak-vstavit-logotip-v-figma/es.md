---
title: Cómo insertar un logotipo en Figma e importarlo como componente
description: Tres formas de insertar un logotipo en Figma: arrastrar un SVG, pegar desde el portapapeles o importar un PNG. Cómo convertirlo en un componente.
tags: Figma, Logos, Diseño
---
Estás preparando una maqueta y necesitas insertar el logotipo del cliente en el encabezado, los iconos de los bancos junto a los medios de pago y el logotipo de un socio en el pie de página. Si copias imágenes de mapa de bits de cualquier sitio, pueden quedar borrosas o aparecer con un fondo blanco. En [Figma](../../logos/design/figma/) puedes usar un SVG ligero que conserva la nitidez y permite cambiar los colores.

:::note TL;DR
La manera correcta es **SVG**: arrastrar el archivo en [Figma](../../logos/design/figma/), o copiar código SVG y golpear Ctrl+V - el logotipo se encuentra como un vector editable. PNG es para cuando no existe un vector.
:::

## Método 1. Arrastre un archivo SVG

¿Descargado un SVG? Arrastre desde la carpeta sobre el lienzo. Se desarrolla en un verdadero objeto vectorial: un grupo de formas, cada una con sus propios rellenos.

Lo que tienes:

- **Escalada sin pérdidas** — 16 píxeles o pantalla completa, igualmente nítida.
- **Recoloración** — seleccione formas y cambiar el relleno: una versión blanca para un pie oscuro toma dos segundos.
- **Un archivo de luz** — Los vectores no afloran el documento de la manera que hacen las pilas de PNG.

## Método 2. Paste el código SVG desde el portapapeles

Incluso más rápido: si una fuente ofrece código SVG (un botón "copiar SVG" en catálogos, código de DevTools), pegarlo directamente sobre el lienzo con Ctrl+V/Cmd+V. [Figma](../../logos/design/figma/) reconoce el marcado SVG en el portapapeles y lo expande en un vector. No se necesita ningún archivo en el disco.

Este pare perfectamente con los catálogos de logotipos: cada marca en [nuestra](../../logos/) tiene un botón de copia-SVG — haga clic allí, Ctrl+V in [Figma](../../logos/design/figma/), hecho.

## Método 3. PNG - cuando no hay elección

Un PNG se arrastra de la misma manera pero aterriza como una imagen: sin recolorar, sin agrandamiento limpio. Justificado cuando:

- el logotipo existe sólo en raster (una marca heredada, una foto de señalización);
- específicamente necesita la mirada de raster (una captura de pantalla de aplicación en un mockup).

Higiene: tome el PNG a 2× su tamaño mínimo de mockup, y siempre con un fondo transparente — ver [artículo sobre la transparencia](../logotip-s-prozrachnym-fonom/) por qué.

## Logos como componentes

Si un logotipo aparece más de dos veces (cabeza en cada pantalla, una lista de bancos), lo componente:

1. Inserte el SVG, ordene hacia arriba (un grupo con un nombre de cuerda como `logo/sber`).
2. Ctrl+Alt+K / Cmd+Option+K — crear componente.
3. Coloque instancias a través del archivo: actualice el maestro, todas las copias siguen.

Avanzadas: variantes — las versiones de color y monocromo como variantes intercambiables de un componente. Así es como los logotipos de socio y pago suelen vivir en sistemas de diseño.

:::tip Alinear logos de diferentes proporciones
Una fila de logotipo (bancos, socios, "confiados por") nunca debe ser alineada con el ancho, una marca de palabras amplia se convierte en gigante, una marca cuadrada microscópica. **altura**, centro-alineado y manualmente encoge las marcas visualmente pesadas por 10–15%. La alineación óptica supera matemática.
:::

## Errores comunes

:::danger No.
- **Captura de Pantalla un logotipo de un sitio web.** Usted consigue un raster borroso con un fondo. Un SVG existe para casi cualquier marca — encontrarlo.
- **Aplanar el SVG de alguien innecesariamente.** Las capas y grupos en el original son la estructura que deseas para recolorar.
- **Estréguese desproporcionadamente.** Fácil de agarrar un lado por accidente. Mantenga el Shift o las proporciones de bloqueo en el panel.
- **Recolor a los colores de "casi marca".** Las marcas tienen códigos exactos de HEX: tómenlos del SVG o directrices, no por ojo; [Así es como](../kak-uznat-cvet-logotipa/) en una guía separada.
:::

## Exportación de nuevo

[Figma](../../logos/design/figma/) exporta el logotipo de cualquier manera que necesite: seleccione → Export → SVG para web, PNG en un multiplicador para raster, PDF para imprimir. Para desarrolladores, entregar SVG, no PNG — incrustar SVG da frescura y flexibilidad; [la guía de embedición](../kak-vstavit-svg-na-sajt/) cubre los detalles.

## Logos en un sistema de diseño: almacenarlos bien

Si el proyecto es más grande que una maqueta, los logotipos pertenecen a una biblioteca, no se dispersan en las páginas:

1. **Una página dedicada "Logos"** en el archivo del sistema de diseño: logo completo, marca, monocromo, inverso, cada uno de los componentes nombrados `logo/<brand>/<variant>`.
2. **Variantes por propiedades:** uno `logo/sber` componente con color (full/mono/blanco) y diseño (full/mark) propiedades supera cuatro componentes separados: el cambio ocurre en un clic dentro del mockup.
3. **Ranuras de tamaño fijo:** envuelve el logotipo en un marco de auto-capa de altura fija (por ejemplo, 32 px) — los encabezados y las listas se alinean sin fiddling manual.
4. **No desprenda casos** para recolor: querer un color diferente significa que el componente carece de una variante. Agreguelo al maestro y el cambio se propaga por todas partes.

La estructura se paga en la primera marca del cliente: cambiar las actualizaciones maestras cien pantallas en un minuto.

## Puntos de manejo de SVG de terceros en Figma

- **El SVG aterrizó como una capa plana.** El autor se ha aplanado antes de la exportación. La recoloración individual no funcionará — encontrar una fuente capa (los SVG de nuestro catálogo mantienen sus capas).
- **Los colores no cambiarán a través de los colores de selección.** El SVG puede definir colores a través de construcciones de estilo [Figma](../../logos/design/figma/) no mapea; volver a copiar como SVG y pegar de nuevo normalmente normaliza la estructura.
- **El logo llegó gigante o pequeño.** El SVG no tenía ancho/altura, así que [Figma](../../logos/design/figma/) usó el viewBox. Simplemente establece el tamaño con Shift mantenido - las proporciones permanecen.
- **Los derrames cerebrales se desvían cuando se agrandan.** Los trazos de cheque están dentro de las formas; los trazos externos se comportan mal bajo el escalado. Para los tamaños pequeños, una versión con trazos ligeramente más gruesos funciona mejor — que es exactamente por qué las marcas mantienen variantes de tamaño pequeño separadas.

## FAQ

**¿Cómo puedo poner un logotipo en todos los maquetas de inmediato?** No lo haces, y eso es correcto: hacer un componente y colocar instancias. Pasar en masa sin un componente es deuda técnica que dispara en la primera edición.

**Can [Figma](../../logos/design/figma/) ¿Animar un logotipo?** Prototipar anima las transiciones entre variantes (Smart Animate) — lo suficiente para simples revelaciones. El movimiento real significa After Effects y Lottie export, cubiertas en [el artículo del logotipo animado](../animirovannyj-logotip/).

**¿Por qué la exportación PNG es borrosa?** Verifique el multiplicador de exportación: 1x de un pequeño marco produce un pequeño archivo. Use 2x-4x o establezca un ancho exacto en el campo Exportar.

## En resumen

Arrastre o pega el SVG → seccionar si se repite → alinear por altura → exportar de nuevo como SVG. Raster sólo cuando un vector no existe en la naturaleza.

La fuente rápida de vectores es nuestra [Logotipos](../../logos/): cientos de marcas en SVG con copia de código de un solo clic - luego Ctrl+V en [Figma](../../logos/design/figma/). Para emoji en mockups hay un [catálogo separado](../../emoji/) con alta resistencia Apple y Google PNGs.
