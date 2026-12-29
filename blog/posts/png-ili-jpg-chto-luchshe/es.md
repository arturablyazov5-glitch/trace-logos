---
title: PNG vs JPG — Las diferencias y cuál elegir para cada tarea
description: PNG vs JPG en palabras sencillas — compresión sin pérdidas, transparencia, peso, artefactos. Una tabla para qué, más donde WebP encaja.
tags: Formatos, Gráficos, Básicos
---
¿Ahorra como PNG o JPG? La pregunta surge cien veces al día — exportando un mockup, subiendo una foto de producto, enviando escaneos. La mayoría de la gente responde al azar, y los cuesta: el formato equivocado significa un archivo cinco veces más pesado que lo necesario, o manchas sucias alrededor del texto. La regla real es simple y simple.

:::note TL;DR
**JPG es para fotografías**: millones de tonos, transiciones suaves, tamaño pequeño gracias a la compresión perdida. **PNG es para gráficos**: logos, capturas de pantalla, diagramas, texto en imágenes - cualquier cosa con bordes afilados o transparencia. Mezclalos y consigues un archivo hinchado (foto como PNG) o artefactos (logo como JPG).
:::

## La diferencia de núcleo: cómo se comprime

**JPG comprime con pérdida.** El algoritmo desecha detalles el ojo apenas se registra: micro-transiciones, ruido de alta frecuencia. En una foto la pérdida es invisible, y el archivo se contrae 5-10×. Calidad 80-90% es el punto dulce web.

**PNG comprime sin pérdidas.** Cada pixel se restaura exactamente. El precio de la honestidad es el peso: una foto guardada como PNG pesa varias veces su gemelo JPG sin diferencia visible.

Esa es la lógica de decisión completa: donde la pérdida es invisible (fotos) — JPG ahorra peso; donde cada borde importa (gráficos) — PNG los mantiene limpios.

## ¿Por qué un logotipo como JPG es siempre un error

JPG trabaja en bloques de 8×8 pixel y maneja límites puntiagudos peor de todos: características "dirt" — artefactos de compresión— aparece alrededor de letras, líneas y contornos.

- **No hay transparencia.** El logo se solda en un rectángulo blanco para siempre — qué hacer al respecto: [el artículo de fondo transparente](../logotip-s-prozrachnym-fonom/).
- **La pérdida se acumula.** Cada re-salvado es otra ronda de compresión. Un archivo que ha pasado por cinco ediciones se ve visiblemente peor que el original.

Para logotipos e iconos la jerarquía de formato es: SVG (vector — la mejor opción), luego PNG, y nunca JPG. Por qué vector está más allá de la competencia: [SVG vs PNG](../svg-ili-png-dlya-logotipa/).

## ¿Por qué una foto como PNG también es un error

El caso inverso es inofensivo pero desperdicio: una foto PNG pesa 5–20 MB donde un JPG entregaría 500 KB sin diferencia visible. En un sitio web que es carga lenta y una penalización Web Core Vitals; en el correo electrónico — mensajes rebotados; en un teléfono — almacenamiento desperdicio. El caso para fotos PNG: versiones intermedias durante la edición multi-paso, para evitar apilar JPG pérdida.

## La mesa de qué va.

| Tareas | Formato |
| --- | --- |
| Foto para web/social | JPG (o WebP) |
| Logo, icono | SVG; si es imposible — PNG |
| Pantalla de la interfaz de usuario | PNG |
| Gráfico, diagrama | PNG o SVG |
| Imagen con texto (mememe, banner) | PNG |
| Escaneos de documentos | JPG (o PDF) |
| Imagen con transparencia | PNG |
| Foto para imprimir | JPG de calidad máxima / TIFF |

## ¿Qué hay de WebP y AVIF?

Formatos modernos que hacen ambos trabajos: compresión perdida mejor que JPG (25–35% más ligero en igual calidad) y sin pérdidas con transparencia mejor que PNG. Cada navegador actual los soporta, y para el **web** WebP es el defecto adecuado — no por accidente hace nuestro catálogo sirve logotipo previsualizaciones como WebP.

¿Por qué JPG y PNG siguen vivos? Compatibilidad más allá del navegador: software legado, portales gubernamentales, mercados e impresiones todavía exigen los clásicos. El esquema de trabajo: mantener los originales en PNG/JPG (o verdaderos archivos fuente), convertir a WebP para el sitio automáticamente.

## Convertirse de nuevo y adelante

- **JPG → PNG:** siempre es posible, sin sentido para la calidad — las pérdidas de JPG ya sucedieron y no regresarán. Por lo general, se hace para la transparencia después de la eliminación de fondo.
- **PNG → JPG:** derecho para fotos accidentalmente guardadas como PNG. Zonas transparentes inundan blanco — ver no hay ninguno.
- Herramientas: cualquier editor, [Preview](../../logos/design/preview/) on Mac, Fotos en [Windows](../../logos/tech/windows/), convertidores en línea, Squoosh para lotes.

:::tip El cheque de pre-carga
Ver la imagen al 100% y ver los límites de objetos y texto. Lodos sucios — un JPG sobre-comprimido; encontrar una mejor fuente. Una foto más de 1–2 MB — convertir a JPG/WebP en 80–85% de calidad: nadie verá la diferencia excepto el medidor de velocidad de página.
:::

## Bajo la capucha: por qué JPG es "bloqueo" y PNG es "honesto"

Un pequeño mecánico — explica cada efecto visible.

**JPG** rebana la imagen en bloques de 8×8 pixel y describe cada uno a través de una transformación de frecuencia (DCT): transiciones suaves toman algunos coeficientes, saltos agudos tomar muchos. La compresión recorta los "expensivos" de alta frecuencia — invisibles en una foto, pero a la orilla de una carta se vuelve sonar y suciedad. El mismo mecanismo causa bloqueo en las sombras de fotos fuertemente comprimidas: aceptar 8 bloques brillantes.

**PNG** funciona como un archivador: predice cada pixel de sus vecinos y deflate-comprime la diferencia (el mismo algoritmo que ZIP). Nada se descarta — tan grandes áreas planas y patrones de repetición se comprime excelentemente, mientras que el ruido fotográfico (todo pixel impredecible) apenas se comprime en absoluto.

La misma imagen de texto: PNG — 80 KB, letras perfectas; JPG al 80% — 120 KB y grime alrededor del tipo. La misma foto de la puesta de sol: JPG al 85% — 400 KB sin pérdida visible; PNG — 6 MB. Escoge el formato para la naturaleza de la imagen, no "lo que es mejor en general".

## PNG puntos finos pocos personas saben

- **PNG-8 vs PNG-24.** Palette PNG (≤256 colores) es varias veces más ligero — para gráficos planos sin gradientes es un corte de peso legítimo. [Figma](../../logos/design/figma/) y [Photoshop](../../logos/design/photoshop/) Los exportadores ofrecen la opción.
- **La transparencia viene en grados.** PNG-8 sólo hace píxeles on/off (como GIF) — sombras suaves necesitan PNG-24 con un canal alfa real.
- **Los metadatos pesan.** Las capturas de pantalla de teléfono llevan EXIF; optimizadores (TinyPNG, Squoosh, oxipng) lo tiran y reempacan la compresión — 20–70% de descuento, sin pérdidas.
- **El PNG no es para CMYK.** El formato vive en RGB solamente — imprimir con las separaciones necesita TIFF o PDF.

## Puntos finos JPG que ahorran nervios

- **Calidad 100 √® sin pérdida.** Incluso al máximo, JPG dirige la imagen a través de DCT — pérdida más pequeña, pero pérdida. "100" simplemente abría el archivo; el rango de trabajo es de 80 a 90.
- **Progressive JPG** cargas borrosas a rayas en lugar de línea por línea — subjetivamente más rápido en las redes lentas; la casilla de verificación está en cada exportador.
- **Cada salvamento se degrada.** La regla de una sola compresión: editar en la fuente (PSD, PNG, RAW), exportar a JPG una vez al final.
- **Existe una rotación sin pérdidas.** 90° rotación JPG sin recompresión es posible (jpegtran y algunos espectadores) — una pequeña cosa que importa en el procesamiento de escaneo a granel.

## En resumen

Una regla cubre el 95% de los casos: **fotos — JPG, gráficos — PNG, web — WebP, cuando sea posible, logos — idealmente SVG en conjunto**. No guardes logos como JPG, no guardes fotos como PNG, y tus imágenes dejarán de ser pesadas o sucias.

En nuestra [Logotipos](../../logos/) la elección de formato ya está hecha correctamente para usted: vectores como SVG, versiones de raster como PNG transparente, y previsualizaciones de catálogo servido como WebP ligero.
