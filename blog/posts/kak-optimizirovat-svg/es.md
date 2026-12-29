---
title: Cómo optimizar SVG — Tamaño del archivo cortado 2-10× con pérdida de calidad cero
description: Por qué los SVG exportados pesan más de lo que deberían: editor basura, puntos de exceso, raster incrustado. SVGO, SVGOMG y técnicas de optimización manual.
tags: SVG, Optimización, Sitios web
---
SVG cuenta como un formato ligero y permanece uno justo hasta la exportación. Abrir un archivo exportado desde [Illustrator](../../logos/design/illustrator/) o [Figma](../../logos/design/figma/) en un editor de texto: allí encontrará metadatos editores, comentarios de tarjetas de visita, coordenadas con ocho lugares decimales, y estilos duplicados en cada una de cuarenta formas. Ninguna de estas líneas afecta la imagen, sin embargo todos ellos viajan al usuario. Una exportación típica comprime 2-10×, y no un solo pixel cambia en pantalla. Veamos de dónde viene el peso extra y cómo eliminarlo para que ocurra por sí mismo.

:::note TL;DR
Ejecute el archivo a través **SVGO** (o su versión web **SVGOMG**) — que cubre el 90% del trabajo automáticamente: tira metadatos, coordenadas redondas, grupos desplomados. El 10% restante es manual: comprobar el mapa embebido, formas invisibles y texto que no se convirtió en curvas. Y para evitar que se olvidara el paso, conectarlo a la construcción del proyecto.
:::

## Donde el peso extra viene de

SVG es un formato de texto, y los editores escriben en él lo que les conviene; el navegador no tiene uso para esas líneas. La basura se acumula de cinco maneras típicas:

- **Metadatos del editor:** a `<metadata>` bloque, un "Generador: Adobe [Illustrator](../../logos/design/illustrator/)" comentario, privado `sodipodi:` y `inkscape:` atributos. El navegador no tiene uso para ninguno de ellos.
- **Precisión excesiva:** la coordenadas `12.000000381469727` en lugar de `12`. Cero diferencia visible, peso tangible una vez que hay miles de puntos.
- **Grupos y movimientos vacíos:** sobras de capas, gradientes no utilizados, envolturas sin contenido.
- **Estilos duplicados:** `fill="#21A038"` en cada una de 40 formas en lugar de una declaración en el grupo.
- **Objetos ocultos:** formas con `display:none` o fuera de la vistaBox - trazas del proceso de dibujo que lo hizo a la exportación.

Observe que los cinco son mecánicos: pueden ser encontrados y eliminados por signos formales, sin entender la imagen. Por eso la automatización hace la mayor parte del trabajo.

## Automatización: SVGO y SVGOMG

**SVGOMG** es una interfaz web: arrastrar el archivo, mover las gafas, descargar el resultado; el antes y después de que el peso muestra inmediatamente. Para tareas de una sola vez es ideal.

**SVGO** es una utilidad de línea de comandos para los flujos de archivos y construye:

```
npx svgo logo.svg              # optimize a file
npx svgo -f ./icons -o ./dist  # a whole folder
```

Los defectos son seguros y no deben cambiarse sin causa. Dos toggles piden atención:

- **Precisión (redondeo).** 2–3 dígitos son seguros; un valor de 1 distorsiona visiblemente detalles finos y curvas suaves.
- **Quita la vistaBox.** Dejalo apagado: sin una vistaBox el archivo deja de escalar a través de CSS. Esa es la causa clásica de "Incrusto el SVG y no cambiará el tamaño".

:::warning Revisa el resultado con tus ojos
Abra el archivo optimizado junto al original y compare los detalles y gradientes finos. Ajustes agresivos ocasionalmente rompen archivos complejos: máscaras, filtros, rellenos de patrón. Si algo rompe, paso atrás la precisión.
:::

## ¿Qué automatización no puede hacer

SVGO trabaja en la forma del registro, pero no entiende el contenido. Así que cuatro casos siguen siendo que necesitan un humano, y el primero explica más "por qué mi SVG pesa 800 KB" historias.

### Encuentra el mapa dentro

La causa más común de peso enorme: una imagen de raster base64 se encuentra dentro del vector (`<image href="data:image/png…`). La extensión es vectorial, el contenido es raster, con cada limitación de pixel. `<image>` tag: si está ahí, el archivo tiene que ser redrewn como un vector honesto, y ninguna optimización ayudará.

El cheque toma segundos: abre el archivo en un editor de texto y busca la cadena `data:image`. Lo encontré, y hay un raster dentro de llevar casi todo el peso. El mismo signo aparece indirectamente en el tamaño: un 800 KB SVG de una imagen simple físicamente no puede consistir en coordenadas solas, sólo una imagen con código base64 toma tanto.

### Resolver la cuestión del texto

A `<text>` etiqueta renders en la fuente del espectador: no font, y la leyenda salta a otro y cambia. Para logos, texto se convierte en curvas (Outline o Flatten en el editor). Esto tiene un precio: cada letra-curve toma docenas de puntos, y las capas largas inflan el archivo. Por lo tanto, la regla: logos e iconos van a curvas, diagramas con docenas de etiquetas mantienen `<text>` con fuentes de sistema.

### Simplificar los caminos

In [Figma](../../logos/design/figma/): seleccione la forma → Aplanado, luego eliminar puntos excedentes. En Inkscape: Path → Simplificar (Ctrl+L) reduce el recuento de nodos con la agresividad ajustable. La técnica ayuda especialmente después de la tracción de raster auto, que ama colocar un punto en cada pixel.

### Combinación de rellenos idénticos

Cuarenta formas en un solo color? `fill` una vez en el grupo. Recoloring se vuelve más simple también - el muy amable nuestro [editor de color](../kak-izmenit-cvet-logotipa/) - Se apoya.

El mismo movimiento fija la situación del espejo, donde un color se escribe tres maneras a la vez en el mismo archivo: `fill="#FF0000"`, `fill="red"` y `style="fill:rgb(255,0,0)"`. El navegador dibuja formas idénticas, una búsqueda de código encuentra una deletreación de tres, y recoloración por el reemplazo de cadena funciona a mitad de camino. Después de la normalización el color tiene una ortografía única en el archivo.

## Lo que esto da en kilobytes

| Archivo | Antes | Después de SVGO | Esmalte manual |
| --- | --- | --- | --- |
| Icon de Icon [Figma](../../logos/design/figma/) | 4 KB | 1.5 KB | 1 KB |
| Logotipos [Illustrator](../../logos/design/illustrator/) | 25 KB | 8 KB | 5 KB |
| PNG auto-trace | 300 KB | 150 KB | redraw → 10 KB |

Kilobytes parece trivia hasta que haya treinta iconos en una página: allí la brecha entre "instant" y "visiblemente carga" se vuelve tangible, especialmente en el móvil. Y el SVG inline va directamente al HTML, por lo que su peso se añade al peso de cada página.

## Autopsia de archivos: lo que se echa exactamente

Para hacer concreto los números de la mesa, aquí hay un icono típico de exportación línea por línea:

```
<?xml version="1.0" encoding="UTF-8"?>            ← not needed for the web
<!-- Generator: Adobe Illustrator 27.0 -->        ← business-card comment
<svg xmlns:xlink="..." xml:space="preserve"        ← unused attributes
     width="24.000000px" height="24.000000px">     ← surplus zeros
  <g id="Layer_1_copy_2">                          ← layer name from the editor
    <path fill="#FF0000" d="M12.000000,2.000000    ← 6 decimal places
      C12.000000,2.000000 11.999999,2.000001..."/>  ← micro-movements of the curve
  </g>
</svg>
```

Después de SVGO la esencia sigue siendo:

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
  <path fill="red" d="M12 2C12 2 12 2..."/>
</svg>
```

Cada línea de basura es inofensiva por sí sola. Pero hay cientos en cada archivo y docenas de archivos — así es como 4 KB se convierte en 1 KB sin ningún cambio visible en absoluto.

## Cómo comprobar que en realidad se puso mejor

El tamaño de archivo en su gestor de archivos es una medida cruda: no dice nada sobre lo que pasó con la imagen o cuánto trabajo tiene el navegador. Tres cheques cierran la pregunta.

La primera es una comparación visual a un zoom del 400%, donde redondear a un único decimal se come visiblemente redondeando y curvas. La segunda es la cuenta de nodos: abrir el archivo optimizado en [Figma](../../logos/design/figma/) y ver el número de puntos en el contorno. Después de la auto-tracción puede haber varios miles de ellos en una marca simple, y luego una redaña ayuda mientras que la configuración de SVGO no cambia nada. La tercera es la pestaña de la Red en DevTools, donde la columna de Tamaño muestra tanto el tamaño original del archivo y lo que pasó por el alambre.

Los iconos de línea merecen un aspecto separado. Cada `<path>` dentro del HTML se convierte en un nodo DOM, por lo que un conjunto de treinta iconos complejos pesa tanto la carga como la renderización.

## Gzip y Brotli: el multiplicador final

Desde que SVG se queda texto, se comprime muy bien en la mosca. Un servidor correctamente configurado sirve archivos con Brotli o Gzip — es otro 60-80% de la talla transferida en la parte superior de toda la optimización anterior. Puedes consultar en DevTools → Red → la columna Tamaño: si se transfiere es mucho menor que el tamaño, la compresión está funcionando.

El pedido importa: la compresión funciona encima de la optimización. Un archivo que se ejecuta a través de SVGO pesa menos después de Brotli que un no optimizado después del mismo Brotli, porque los metadatos repetidos comprime bien pero nunca todo el camino a cero.

## Cómo hacer que la optimización suceda por sí misma

Todo lo anterior funciona para un archivo de una sola salida. En un proyecto con docenas de iconos, una ejecución manual eventualmente se olvidará, por lo que el paso se conecta al proceso:

- **Un config en el repositorio.** An `svgo.config.js` archivo fija la configuración para todo el equipo - por ejemplo, eliminarViewBox fuera y precisión 3:

```
module.exports = {
  plugins: [
    { name: 'preset-default',
      params: { overrides: { removeViewBox: false } } },
  ],
};
```

- **Un gancho o paso CI:** ejecutar svgo sobre archivos cambiados en el pre-commit — entonces un SVG no optimizado físicamente no puede entrar en el repositorio.
- **Bundlers:** Vite y Webpack tienen plugins que optimizan SVG en la mosca de importación; en proyectos de React SVGR combina optimización con convertir iconos en componentes.
- **[Figma](../../logos/design/figma/) plugins** (SVGO Compressor y similar) optimizan el derecho a la exportación —a mano para diseñadores que entregan archivos a desarrolladores.

Un principio: la optimización tiene que suceder automáticamente. "Recordar ejecutar SVGOMG" deja de funcionar para cada equipo a lo largo del tiempo.

## Cuando la optimización no es necesaria

La automatización no paga por todas partes, y tres casos honestamente se quedan fuera de la regla:

- **Un solo logotipo en una página de aterrizaje estática** - una diferencia de 3 KB no moverá ninguna métrica mensurable.
- **SVG para imprimir o para entregar a un diseñador** — allí la estructura de capa importa, y la optimización agresiva la derrumba. Optimize una copia para la web, mantener la fuente como es.
- **Archivos que aún serán editados** — optimización irreversiblemente simplifica la estructura: los nombres de capas, grupos y guías desaparecen.

Las tres excepciones se reducen a una regla: un SVG optimizado es un artefacto de producción, como la JS acuñada. La fuente vive por separado.

## En resumen

El peso extra en SVG aparece mecánicamente, a la exportación, por lo que se elimina mecánicamente también: SVGO con defectos es un paso obligatorio para cualquier archivo que se dirige a un sitio web. A mano se verifican cuatro cosas: si el raster se sienta dentro, qué hacer sobre el texto, si las rutas son sobrecomplicadas después de la localización, si los rellenos son duplicados. Y dejar la vistaBox solo.

Cada SVG en nuestro [Logotipos](../../logos/) ya está optimizado y normalizado: descarga o copia el código sin metadatos, sin basura y sin sorpresas dentro.
