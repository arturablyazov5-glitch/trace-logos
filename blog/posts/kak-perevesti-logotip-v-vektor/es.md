---
title: Cómo vectorizar un logotipo y cuándo conviene redibujarlo
description: Aprende a vectorizar un logotipo que solo tienes en PNG o JPG. Compara el trazado automático de Inkscape con el redibujo manual en Figma.
tags: Vectorial Vectorial, Logos, ¿Cómo?
---
La imprenta te pide «el logotipo en curvas» y el editor del sitio requiere un SVG, pero solo tienes un PNG antiguo. A veces basta con usar el trazado automático y otras hace falta redibujar el símbolo. La forma del logotipo y la calidad de la imagen original determinan cuánto trabajo requiere cada método.

:::note TL;DR
Dos caminos. **Auto-tracing** (Inkscape, herramientas en línea): rápido, pero decente sólo en simples marcas de un color con bordes limpios. **Rederechazo manual** ([Figma](../../logos/design/figma/), [Illustrator](../../logos/design/illustrator/)): más lento, pero produce vectores genuinamente limpios. La regla: marca de un color sin fin detalle — tratar de rastrear; gradientes, texto, pequeños detalles — redireccionar solamente.
:::

## Primero: ¿estás seguro de que el vector no existe?

Antes de reconstruir de raster, pasar diez minutos cazando el original — existe más a menudo de lo que pensaría:

- **Correo electrónico y archivos.** Mensajes del diseñador o estudio, carpetas de nube viejas. Busque .ai, .eps, .svg, .pdf.
- **Vendedores.** La imprenta que hizo sus tarjetas de visita o la agencia que construyó el sitio a menudo mantiene el vector.
- **Su propio sitio web.** El logotipo de cabecera puede ser un SVG — cómo comprobar y extraerlo: [cómo descargar un logotipo de un sitio](../kak-skachat-logotip-s-sajta/).
- **¿Una marca conocida?** Entonces el vector definitivamente existe en los catálogos — nuestro [Logotipos de vectores](../../logos/) tiene cientos de marcas en SVG.

Verifique el papel de impresión por separado. Una tarjeta de visita, folleto o propuesta guardada en PDF casi siempre mantiene el logotipo como vector dentro: abrir ese PDF en [Illustrator](../../logos/design/illustrator/) o Inkscape y sacar la marca como un grupo ordinario de curvas. El mismo truco funciona en cubiertas - un PPTX desempaqueta como una cremallera, y las imágenes incrustadas se sientan en la `media` carpeta en su formato original.

Un original encontrado siempre golpea cualquier reconstrucción.

## Camino 1. Auto-tracing — 10 minutos

Tracing contornos de los límites de píxel con curvas por una señal formal: un cambio de color. La mejor herramienta gratuita es **Inkscape**:

1. Abra el PNG (File → Open).
2. Seleccione la imagen → Camino → **Trace Bitmap**.
3. Logo de un color — Un solo escaneo (Brightness cutoff); multicolor — Multicolor con el recuento de color que coincide con el logotipo.
4. Ajuste el Umbral mientras observa la vista previa: el objetivo es bordes limpios sin agujeros marcados.
5. Aplicar → eliminar el mapa de fuente → Guardar Como → SVG.

El procesamiento post-procesamiento es casi siempre necesario: Path → Simplify (Ctrl+L) elimina los nodos de exceso del algoritmo colocado en cada pixel — de lo contrario el archivo pesa cientos de KB (por qué importa: [Optimización SVG](../kak-optimizirovat-svg/)).

**Opciones en línea** (servicios de victorionar) hacen lo mismo sin instalar nada, menos controles finos y más límites de nivel libre.

:::warning Cuando el rastreo fallará
- **Una fuente pequeña o comprimida.** Desde un 200×200 PNG o un JPG de artefactos, el algoritmo traza artefactos de compresión en lugar del propio logotipo. Mínimo para resultados de cuerda: 500–1000 px en el lado largo.
- **Gradientes.** Tracing rompe transiciones suaves en docenas de formas escalonadas.
- **Texto pequeño.** Las letras pierden su forma: serifs y líneas capilares se fusionan en parches. El texto siempre es re-tiposet.
- **Elementos fotográficos.** No es significativamente vectorizable en absoluto.
:::

## Preparando la fuente: la mitad del éxito de rastreo

Antes de alimentar al PNG al algoritmo, pasar cinco minutos en preparación — el salto de calidad es real:

1. **Encuentra la versión más grande.** Búsqueda de imagen inversa a menudo superficies copias de alta resolución. También verifique el archivo web de la marca.
2. **El contraste más alto.** Aumente el contraste y mate mediatones en los bordes — los límites se vuelven más fáciles de encontrar.
3. **Limpia el fondo.** Las estacas, marcas de agua y texturas se convierten en formas extra. Pintarlas blancas antes de rastrear.
4. **Culpa.** Mantenga sólo la marca en el marco: todo lo demás en la página del catálogo se esboza junto con ella.
5. **Para JPG — suavizar los artefactos.** Un ligero desdibujo (Gaussian 0,5-1 px) mejora paradójicamente el rastreo JPG: el algoritmo deja descifrar bloques de compresión.

## Sendero 2. Reenrojecimiento manual - una noche

Prepa salva el rastreo donde la marca es simple de comenzar. Ningún umbral salva un gradiente, un trazo de línea de pelo o forma de letra, por lo que el segundo camino se apodera.

La reconstrucción honesta: la raster va por debajo, y las formas se reconstruyen en la parte superior. [Figma](../../logos/design/figma/):

1. Inserte el PNG, cierre la capa, suelte la opacidad al 30–50%.
2. Construir sobre la parte superior de primitivos geométricos: círculos, rectángulos, opacidades booleanas (Unión, Subtract). La herramienta de pluma (P) sólo para lo que la geometría no puede montar.
3. **No rastrees el texto.** — identifique la fuente (Lo que ayuda el emparejador de FontSquirrel) y vuelva a escribirla. Si la fuente se paga, elija una fuente gratuita cercana.
4. Colores de muestra de grandes rellenos sólidos — o mejor, encontrar los códigos de marca exactos; [Cubrimos cómo](../kak-uznat-cvet-logotipa/) en una guía separada.
5. Verificar siluetas: sobreponer tu vector en la fuente y cambiar de visibilidad. Las desviaciones muestran a los bordes y curvas.
6. Exportar SVG — luego montar el kit de archivo completo por [la guía de formato](../v-kakom-formate-nuzhen-logotip/).

Suena largo, pero un logotipo de media complejidad tarda 1–3 horas sin experiencia. Bono: terminas con un archivo perfectamente limpio, mejor que muchos "originals".

## Camino 3. Ordenarlo

En las plataformas de trabajo independiente, vectorizar un logotipo suele costar poco y llevar uno o dos días. Conviene encargarlo si hay degradados, ilustraciones o letras dibujadas a mano y tienes poco tiempo. Envía la imagen de mayor resolución que tengas, el nombre de la fuente o una muestra, los códigos HEX de la marca si los conoces y la lista de formatos que necesitas. Si el profesional tiene que elegir la tipografía y los colores a ojo, quizá no notes la diferencia hasta que imprimas. Aclara antes cuántas revisiones incluye el precio. Muchos profesionales incluyen uno o dos ajustes de la silueta.

Verificar la entrega: curvas (`<path>`), texto delineado o la fuente adjunta, colores como códigos exactos. Un solo `<image>` La etiqueta interior significa que tienes el mismo raster de vuelta en un envoltorio diferente.

## Comparando los caminos

| | Localización | DIY redibujo | Ordenación |
| --- | --- | --- | --- |
| Hora | 10 a 30 minutos | 1 a 3 horas | 1 a 2 días |
| Precio | gratis | gratis | barato |
| Símbolo sencillo | ✅ Muy bien | ✅ Muy bien | ✅ |
| Degradados y detalles | ⛔ Mal | ⚠️ Requiere paciencia | ✅ |
| Texto | ⛔ Letras deformadas | ✅ Se vuelve a componer | ✅ |
| Limpieza del archivo | ⚠️ Hay que retocarlo | ✅ Impecable | ✅ Conviene revisarlo |

La última fila es la que importa: explica por qué la ruta rápida raramente termina siendo la final. Tracing devuelve un resultado en diez minutos, y limpiarlo hasta un archivo usable entonces toma tanto tiempo como redireccionar una marca simple de cero.

## Después de la vectorización: finalización a grado profesional

Conseguir curvas no es la línea de meta.

- **Simplifique** (Ctrl+L en Inkscape) - eliminar los nodos per-pixel.
- **Fija la geometría.** Reemplazar casi círculos con círculos reales, casi rayas con rectas: el trazador no sabe que el arco estaba destinado a ser perfecto — lo haces.
- **Cierra los contornos, barre el polvo.** Zoom al 800%: encontrarás micro-formas y brechas de contorno.
- **Asignar colores exactos.** Tome la marca HEX de las directrices o la fuente SVG en lugar de cualquier rastro producido - [cómo encontrarlo](../kak-uznat-cvet-logotipa/) es una guía separada.
- **Ejecute el optimizador** — el archivo final se pone varias veces más ligero con [nuestra guía SVGO](../kak-optimizirovat-svg/).
- **Superfície con el original** - el último cheque antes de la entrega.

## AI vectorization: the state of 2026

Los vectores AI merecen su propia nota — en un par de años se han movido de demos a trabajo de producción de una determinada clase. Modelos que generan SVG de raster ya manejan marcas planas de media complejidad decentemente: menos "ropa" en curvas que trazado clásico, formas significativas en lugar de pixel-outlining ciego.Los puntos débiles permanecen: texto (siempre re-tipo), fino detalles decorativos y estilo de herramientas de transición práctica.

## FAQ

**¿Es una "conversor PNG a SVG" en línea lo mismo?** Sí — el mismo tracing, menos configuración. Y algunos servicios simplemente envuelven el raster en una cáscara SVG: la extensión cambia, los píxeles no. Cheque: abre el resultado en un editor de texto; debe ver `<path>`, mientras que un `<image>` La etiqueta da la falsificación.

**¿Qué archivos debo entregar después de la vectorización?** El conjunto mínimo: SVG para la web, PDF o EPS para la imprenta, PNG sobre transparencia para documentos. Añadir una versión de un solo color: impresión de tela, grabado y sellos necesitan una silueta sin gradientes. La lista completa está cubierta en [la guía de formato](../v-kakom-formate-nuzhen-logotip/).

**El logotipo no es mío — ¿puedo reencontrarlo?** Para usos referentiales legítimos (que muestran la marca en una cubierta, un icono de banco en una lista) — sí, pero la rojiza debe ser exacta, sin distorsión. El lado legal en detalle: [puede utilizar el logotipo de otra persona](../mozhno-li-ispolzovat-chuzhoy-logotip/).

**¿Cuántos nodos debe tener un buen vector?** Benchmark: una marca simple — docenas, no cientos. Abrir el resultado en Inkscape y la prensa N (redactor de nodos): una curva doblada con puntos significa trazado sin terminar. Un arco liso toma 2-4 nodos.

**¿Cómo puedo redireccionar un gradiente?** Ojo ambos colores finales de la fuente y reconstruir el gradiente con la herramienta del editor — no "repetir en píxeles". En SVG un gradiente es un matemático `<linearGradient>` con paradas exactas, más limpia que cualquier rastro.

## En resumen

Caza para el vector original primero — existe más a menudo de lo que piensas. No se encuentra: una simple marca de un color — Inkscape Trace Bitmap plus Simplify; todo lo demás — un redibujo manual sobre una fuente translúcida con texto de re-tipo. De cualquier manera, el archivo final es un SVG limpio con colores de marca exactos.

Para marcas conocidas, salta todo el proceso: nuestro [Logotipos](../../logos/) ya tiene los vectores oficiales: descargar el SVG y seguir adelante.
