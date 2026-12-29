---
title: Vector vs Gráficos de Raster — La Diferencia en Palabras de Plain
description: Vector vs raster explicó simplemente — cómo cada obra, cuándo utilizar, por qué los logotipos deben ser vectores y las fotos de raster.
tags: Gráficos, SVG, Básicos
---
"Enviar el logotipo en formato vectorial" — una frase que se atasca cada segundo propietario de negocios. ¿Qué es un vector? ¿Cómo es diferente de una imagen regular? Y ¿por qué el diseñador se guiña en logo_final_2.jpg? Vamos a explicarlo para que nunca tengas que engullevárselo de nuevo.

:::note TL;DR
**Raster** es un mosaico de puntos de colores — píxeles. **Vectorial Vectorial** es una instrucción de dibujo: coordenadas, curvas, rellenos. No se puede ampliar un mosaico sin los puntos que muestran; una instrucción se puede ejecutar en cualquier tamaño — tarjeta de negocios o fachada de construcción. Por eso las fotos son siempre más rápidas, y los logotipos e iconos son siempre vectoriales.
:::

## Raster: un mosaico de píxeles

Una imagen de mapa es una cuadrícula de puntos, cada uno con su propio color. Fotos de cámara, capturas de pantalla, [Photoshop](../../logos/design/photoshop/) imágenes — todo raster. Formatos: JPG, PNG, WebP, GIF, TIFF.

Raster tiene una propiedad dura — **resolución**, el punto cuenta por ancho y altura. Un archivo 1000×1000 contiene exactamente un millón de píxeles, y no más aparecerá. La rociación es indoloro; la ampliación de fuerzas el software para inventar puntos perdidos — la imagen borrosa y los bordes consiguen "estribos".

A cambio, Raster hace lo que los vectores no pueden: transiciones suaves a través de millones de tonos. Ninguna fórmula describe una foto de puesta de sol más eficientemente que una red de pixel honesta.

## Vector: una instrucción de dibujo

Un archivo vectorial no almacena puntos. Almacena una descripción: "desde el punto A al punto B dibuja una curva con esta curva, cierra el contorno, llena de #21A038". Formatos: SVG, AI, EPS, en parte PDF.

Cuando abres un vector, el software **ejecuta la instrucción de nuevo** El mismo icono es igualmente crujiente a 16 píxeles o 16 metros: las instrucciones no se degradan con la escala.

El resto de las superpotencias vectoriales siguen:

- **Tamaño pequeño.** "Un círculo más dos arcos" toma cientos de bytes. Un logotipo SVG es generalmente varias veces más ligero que su propia vista previa PNG.
- **Editabilidad.** Los colores, las formas y el texto son parámetros de la instrucción, no los píxeles horneados — ver [cómo cambiar el color de un logotipo](../kak-izmenit-cvet-logotipa/) para el lado práctico.
- **Periféricos perfectos.** El navegador hace el vector para la pantalla específica, retina incluida — no mush.

## lado a lado

| | Raster | Vectorial Vectorial |
| --- | --- | --- |
| Hecho de | pixels | formas y curvas |
| Ampliación | pérdida de calidad | inexorable |
| Fotorrealismo | ✅ Sí | ⛔ No |
| Tamaño del archivo de logotipo | 10-0cientos de KB | algunos KB |
| Recoloración | repaint | editar una línea |
| Formatos | JPG, PNG, WebP | SVG, AI, EPS |

## Cuándo utilizar qué

:::success Vectorial Vectorial
Logos, iconos, diagramas, gráficos, fuentes, ilustraciones planas, cualquier cosa impresa grande. Regla: si la imagen consiste en formas y líneas — pertenece en vectores.
:::

:::success Raster
Fotos, capturas de pantalla, texturas complejas, pinturas — cualquier cosa con transiciones fotográficas suaves. Regla: si una cámara la disparó o un pincel lo pintó — es raster, y no necesita un vector.
:::

El caso fronterizo es ricas ilustraciones con gradientes y texturas. Técnicamente se pueden construir en vectores, pero los globos de archivo pasan por el equivalente de la raster. Elija por propósito: imprimir en muchos tamaños — vector; pantalla — raster.

## Cómo decir lo que estás mirando

1. **Por extensión:** .svg, .ai, .eps — vector; .jpg, .png, .webp, .gif — raster.
2. **Ampliando:** abrir el archivo en 800%. Edges todavía perfecto — vector. Pocos cuadrados aparecieron — raster.
3. **El caso difícil:** un archivo vector puede contener una imagen de raster incrustada. Es técnicamente .svg o .eps pero se comporta como raster. Abra el SVG en un editor de texto: un vector real está hecho de `<path>`, `<circle>`, `<rect>` etiquetas; una grande `<image>` La etiqueta significa que te han engañado.

## Los números: anatomía de dos archivos

Para hacer la diferencia de concreto, aquí está la misma marca de check-in-circle en ambos formatos.

**Vector (SVG):** el archivo es literalmente texto:

```
<svg viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="45" fill="#21A038"/>
  <path d="M30 52 L45 66 L72 38" stroke="#fff" stroke-width="8" fill="none"/>
</svg>
```

Tres líneas, ~200 bytes. Abre en un editor de texto, el color cambia editando seis caracteres, renders en cualquier tamaño.

**Raster (PNG 500×500):** 250.000 píxeles, hasta 4 bytes cada (RGBA) — hasta un megabyte crudo, ~10–30 KB comprimido. No hay estructura dentro: no hay "circle" o "check", sólo puntos. Para cambiar el color que usted repatar cada punto verde mientras que la puntilla alrededor de los bordes anti-aliased.

Una diferencia de peso de 50–100×, y una diferencia de editabilidad categórica. Por eso los diseñadores insisten en "el vector, no una imagen": para ellos es la brecha entre "fijo en un minuto" y "redrawn in a day".

## Los casos entre los que vale la pena saber

- **PDF** es un contenedor: puede contener vector, raster o ambos. [Illustrator](../../logos/design/illustrator/) es vector; un contrato escaneado en PDF es el raster en un envoltorio.
- **SVG con raster embebido** — formalmente vector, en realidad una imagen en un sobre (un `<image>` etiqueta dentro). No escalará sin pérdidas, lo que lo hace traicionero.
- **Fuentes** son vectores: cada carta es descrita por curvas. Por eso el texto en PDF y en sitios web es nítido en cualquier zoom, hasta que alguien lo pega como una captura de pantalla.
- **Icon fuentes** (Font Awesome etc.) — iconos vectoriales empaquetados en una fuente, dando paso gradualmente a sprites SVG simples.
- **Canvas y WebGL** en el navegador son tecnologías de mapas: dibujos de tela borroso en zoom como cualquier imagen.

## ¿Por qué "logo en vector" no es un capricho de diseñador

Un logotipo vive durante décadas y aparece en todas partes: un avatar de 40 píxeles, un encabezado del sitio, un banner, un letrero de tienda, un envoltorio de vehículos. La única forma de garantizar la calidad de cada tamaño es almacenar el logotipo como una instrucción, no un mosaico. versiones de mapa generan de un vector en segundos; recuperar un vector de un mapa es un reenro manual de pago.

## Un miniglosario para hablar el idioma del diseñador

- **Curvas (patas)** — las líneas vectores están hechos de. "Convertir a curvas/outlines" = convertir el texto en formas para que las fuentes dejen de importar.
- **Nodos (anclas)** — las curvas de puntos pasan por el camino. Menos nodos para la misma forma — un archivo más limpio.
- **Localización** — conversión automática de raster a vencedor. Funciona en marcas simples, arruina las complejas — ver [el artículo de la vectorización](../kak-perevesti-logotip-v-vektor/) para detalles.
- **Rasterización** — el reverso: convertir el vector en píxeles. Pasa cada vez que un SVG golpea una pantalla y en cada exportación de PNG.
- **DPI/PPI** — densidad de puntos en pantalla impresa/en. Una propiedad de raster; vectores no tienen uno — se rasterizan a la densidad necesaria en el tiempo de salida.
- **Retina (HiDPI)** — pantallas con densidad de píxel de 2–3×, las imágenes de raster de la razón necesitan un margen de 2x tamaño.

Diez minutos con este glosario y conversaciones con diseñadores y tiendas de impresión deja de sentirse como un idioma extranjero.

## En resumen

El Raster es puntos, vector es instrucciones. Las fotos son raster, los logos son vectores, y la conversión sólo fluye fácilmente de una manera: vector a raster. Mantenga los maestros en vector, genere raster según sea necesario.

Nuestra [Logotipos de vectores](../../logos/) se construye sobre exactamente este principio: cada marca se almacena como un SVG original, y un PNG de cualquier tamaño se genera en el tiempo de descarga.
