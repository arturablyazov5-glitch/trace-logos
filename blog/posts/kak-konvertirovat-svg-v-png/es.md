---
title: Cómo convertir SVG a PNG y qué hacer para pasar de PNG a SVG
description: Paso a paso — convertir SVG a PNG en el navegador, Figma, Photoshop y herramientas en línea. Por qué la ruta PNG→SVG inversa apenas funciona y qué hacer en su lugar.
tags: SVG, Conversión, ¿Cómo?
---
Se ha descargado un logotipo en SVG, y el mercado, CRM o constructor de correo electrónico acepta sólo PNG. La tarea se ve simétrica: hay un botón "convertir" de una manera, y otra de la otra manera. En realidad las dos direcciones funcionan completamente diferente. SVG se convierte en PNG en dos minutos en cualquier herramienta, y hay exactamente un lugar para ponerlo en marcha.

:::note TL;DR
SVG → PNG es trivial: un navegador, [Figma](../../logos/design/figma/), cualquier convertidor en línea. Una cosa importa - el ajuste del tamaño del píxel en la parte delantera, porque la ampliación de un PNG terminado es demasiado tarde. PNG → SVG funciona de manera diferente: el programa **redibuja el archivo desde cero**, adivinando en contornos, y el resultado sólo se adapta a simples marcas de color.
:::

## Por qué SVG se convierte en PNG fácilmente

La razón radica en lo que cada formato almacena. SVG tiene una instrucción: "Roba una curva de aquí a aquí, rellenar con #21A038". Para producir un PNG, el programa simplemente ejecuta esa instrucción y escribe el resultado en píxeles. La descripción es completa y nada necesita adivinar, por lo que cualquier renderizador lo maneja, de un navegador a una utilidad de línea de comandos.

Pero la operación tiene un momento irreversible. Mientras ejecuta la instrucción, el programa debe elegir el tamaño para ejecutarlo, y los píxeles escritos no se pueden recomputar más adelante. Por lo tanto el error de conversión real: tomar el tamaño predeterminado, conseguir una imagen de 48×48 y luego estirarlo a ancho de banner. Así los métodos abajo difieren principalmente en lo conveniente que puede establecer el tamaño.

## Cinco maneras de conseguir un PNG

### 1. Directo en el navegador - para un PNG de un solo paso

Cualquier navegador abre un SVG y puede guardarlo. Arrastre el archivo en un [Chrome](../../logos/search/chrome/) o [Firefox](../../logos/search/firefox/) ventana, luego clic derecho → "Guardar imagen como...": algunos navegadores ofrecen PNG inmediatamente.

El método gana a la velocidad, pero el tamaño aquí se rige por escala en pantalla. Para los grandes PNG, siga adelante con el siguiente.

### 2. Figma: el control de tamaño más predecible

Aquí el tamaño se establece explícitamente, que se adapta a los diseñadores y a todos los demás:

1. Arrastre el SVG en cualquier [Figma](../../logos/design/figma/) archivo — aterriza como un vector editable.
2. Seleccione el objeto → la sección Exportar en la parte inferior derecha.
3. Elija PNG y un multiplicador (1x, 2x, 4x) o un ancho de píxel específico.
4. Exportar — hecho.

Como bono puede recolorar el logotipo o colocar un fondo antes de exportar, que consigue su propio escenario abajo.

### 3. Conversores en línea - rápido, con dos cavernas

Convertio, CloudConvert, svgtopng y decenas de otros se ejecutan en "cargar un archivo — descargar un PNG". Hay exactamente dos caveats, y ambos siguen de lo que está arriba.

El primero es tamaño. Muchos servicios hacen un SVG en su tamaño "noinal" (48×48, digamos), y usted consigue una imagen diminuta; buscar el ajuste de tamaño antes de la conversión. El segundo se refiere a la privacidad: el archivo viaja al servidor de otra persona, por lo que los diseños confidenciales se mantienen mejor fuera de los servicios aleatorios.

### 4. Photoshop e Illustrator - si ya están abiertos

[Photoshop](../../logos/design/photoshop/): Archivo → Abrir, establecer un tamaño de píxel generoso al abrir el SVG, luego Archivo → Exportar → PNG. [Illustrator](../../logos/design/illustrator/): Archivo → Exportar → Exportar Como → PNG, resolución es elegida allí mismo. La lógica es idéntica: tamaño se establece **antes** rasterización, porque cambiarlo después es demasiado tarde.

### 5. Línea de comandos — cuando hay muchos archivos

Para un lote es más rápido instalar una herramienta una vez que empujar cada archivo a través de una interfaz a mano:

```
# librsvg (macOS: brew install librsvg)
rsvg-convert -w 1024 logo.svg -o logo.png

# Inkscape
inkscape logo.svg --export-type=png --export-width=1024
```

Nota la bandera de ancho (`-w 1024`): determina la calidad final. La misma elección de tamaño, sólo escrito explícitamente.

:::tip La principal regla de conversión
Render el PNG **en el tamaño que necesita o más grande**. Desde un SVG usted consigue un PNG de cualquier tamaño de forma gratuita, mientras que la ampliación de un PNG terminado sin mush no funcionará. En duda, tomar 1024 px o más.
:::

## ¿Por qué el camino inverso falla

Ahora está claro lo que hace que el trabajo de la dirección de futuro: el programa tiene una descripción completa de las formas. Retroceder, esa descripción simplemente no existe. Un PNG tiene sólo una cuadrícula de puntos de color — ningún "circle" y ningún "curve" se registra dentro del archivo.

Así que un PNG → Conversor SVG no traduce nada. **adivinanzas** contornos de los límites de color. La operación se llama trazado, y su resultado depende de cuán cercanamente se asemeja la imagen a un conjunto de formas simples:

- **Una simple marca de color** (una silueta, un icono) — el rastreo hace un trabajo decente. Inkscape (Path → Trace Bitmap) o los servicios vectorizadores dan un resultado viable.
- **Un logotipo con gradientes, detalles y texto finos** - te dan bordes desgarradores, detalles perdidos y un archivo más pesado que el PNG fuente.
- **Una foto** — el resultado no tiene sentido en ningún momento.

Puedes juzgar un rastro sin mirar a los bordes. Abre el SVG resultante en [Figma](../../logos/design/figma/) y contar los puntos de anclaje: una marca dibujada a mano tiene docenas, una trazada tiene cientos o miles, porque el programa describe cada paso del límite de píxel con su propio punto. Por lo tanto, el peso: un logotipo de gradiente trazado supera fácilmente la fuente PNG varias veces. El segundo signo muestra en color: un relleno plano se rompe en decenas de tonos casi idénticos, y recolorar tal marca con un solo `fill` editar deja de funcionar, que es generalmente la razón para querer un vector en absoluto.

Porque el rastreo honesto es duro, algunos servicios lo fingen.

:::warning Una trampa común
Algunos convertidores en "PNG a SVG" envuelven su imagen de mapa dentro de una concha SVG (en inglés)`<image href="...">`). La extensión de archivo cambia a `.svg` mientras que el contenido se mantiene el mismo PNG con cada limitación de raster. El chequeo es fácil: abrir el archivo en un editor de texto. `<path>`, `<circle>`, `<rect>` etiquetas; un solo `<image>` La etiqueta de adentro da la falsificación.
:::

Hay dos formas honestas para un logotipo complejo: dibujar en vector a mano, o encontrar el SVG original. El segundo es más rápido y gratis: las marcas más conocidas tienen un vector, y nuestro catálogo contiene exactamente esos archivos oficiales.

## Comparando las direcciones

| Tareas | Dificultad | Herramienta | Calidad de los resultados |
| --- | --- | --- | --- |
| SVG → PNG | 2 minutos | [Figma](../../logos/design/figma/), navegador, en línea | idéntico al original |
| PNG → SVG (marca simple) | 10 minutos | Trace de Inkscape | aceptable |
| PNG → SVG (complex logo) | horas de trabajo | redibuji manual | depende del artista |

## Escenarios típicos

La regla "primer tamaño" casi siempre significa "frame first" en la práctica. Cuatro situaciones lo muestran con mayor claridad.

**Un avatar de redes sociales.** Convertir un logotipo horizontal directamente da una tira estrecha, inútil para un avatar redondo. Construir un cuadro 1024×1024 en [Figma](../../logos/design/figma/), colocar la marca con 15-20% relleno y un fondo de color y exportar ese marco.

**Un logotipo para un logotipo [PowerPoint](../../logos/office/microsoftpowerpoint/) cubierta.** Moderno [PowerPoint](../../logos/office/microsoftpowerpoint/) acepta SVG directamente (Insert → Pictures), y gana vectores aquí: el logo se mantiene fresco en cualquier proyector. PNG sólo es necesario para versiones de Office más viejas que 2016.

**Impresión en una camiseta o una taza.** Las tiendas de impresión piden PNG de alta resolución, y el tamaño se deriva del físico: una impresión de 30 cm a 300 dpi es de unos 3550 píxeles. Render generosamente — 4000 px en el lado largo.

**Un lote de iconos para un sitio web.** La conversión es redundante aquí: SVG en marcado es más ligero, crujiente y recolor de CSS. Los métodos de embedding están cubiertos en [cómo incrustar SVG en un sitio web](../kak-vstavit-svg-na-sajt/).

## Por qué un convertidor devuelve un PNG vacío

Una queja común separada: el servicio terminado, pero el PNG salió transparente o negro. La causa es siempre la misma — el renderizador no pudo ejecutar completamente la instrucción del archivo. Hay tres razones específicas, por descender probabilidad:

1. **Colores fijados a través de clases CSS** mientras que `fill` atributos se sientan vacíos — el renderizador simplificado del servicio saltó los estilos. Fijado por la re-salvable de la SVG de [Figma](../../logos/design/figma/): hornea estilos en atributos de forma.
2. **El archivo utiliza fuentes o imágenes externas** — sin acceso a ellos el convertidor dibuja vacío. Convertir texto en curvas antes de convertir.
3. **Filtros y máscaras** — efectos exóticos no son compatibles con cada renderizador. Abra el archivo en un navegador: si está vacío allí también, el problema está en el archivo en sí mismo.

La respuesta universal a los servicios en línea de fusibles es [Figma](../../logos/design/figma/): su renderizado es el más predecible de los disponibles públicamente.

## Cuestiones comunes

**¿Qué tamaño PNG para las redes sociales?** Avatars — 400×400 mínimo, postes y cubiertas — por la especificaciones de la plataforma, pero no menos de 1080 en el lado largo. Es más fácil hacer 2048 px una vez y escalar.

**¿Sobrevivirá la transparencia?** Sí: PNG soporta un canal alfa, y cada método enumerado deja el fondo transparente por defecto. Un fondo blanco aparece sólo cuando se exporta a JPG.

**¿Puedo convertir un lote a la vez?** Los servicios en línea suelen cubrir el conteo, por lo que para los lotes utilizar la línea de comandos (método 5) o [Figma](../../logos/design/figma/): seleccionar todos los objetos y exportarlos juntos.

**¿Qué debo usar para una campaña de correo electrónico?** PNG solamente: los clientes de correo apenas soportan vector, y [Gmail](../../logos/office/gmail/) y [Outlook](../../logos/office/outlook/) Deja un SVG silenciosamente, dejando un espacio en blanco. Render al doble del tamaño que la imagen ocupa en pantalla.

**¿Por qué mi PNG está atornillado en los bordes?** Un SVG tiene una vistaBox — el marco en el que vive la imagen. Formas que terminaron fuera de ella después de las ediciones manuales se cortan por el renderizador. [Figma](../../logos/design/figma/) y comprobar que todo el contenido se encuentra dentro del marco.

**¿Cómo obtengo un PNG con un fondo en lugar de transparencia?** In [Figma](../../logos/design/figma/), colocar un rectángulo del color necesario bajo el logotipo y exportarlos juntos. En la línea de comandos, `rsvg-convert` tiene `-b '#FFFFFF'` bandera para esto.

**¿Por qué? [Illustrator](../../logos/design/illustrator/) exportar un PNG con enormes márgenes?** Exporta todo el artboard. O cabe el artboard al logo (Objeto → Artboards → Fito a Artwork Bounds) o utilizar Export Selection.

## La línea inferior

La asimetría de las dos direcciones se reduce a una cosa: un vector registra una descripción de formas, un raster no. Así que cualquier herramienta convierte SVG en PNG, y la única cosa a ver es el tamaño: configurarlo de frente y generosamente. No hay vuelta en la carretera: el trazado va a tirar a través de una simple marca de color, y todo lo demás tiene que ser redoblado a mano o encontrado como un vector original.

Esa última opción es casi siempre más rápida: [Logotipos](../../logos/) cada marca ya tiene SVG y PNG, y las descargas PNG al tamaño que necesita, ninguna conversión necesaria en absoluto.
