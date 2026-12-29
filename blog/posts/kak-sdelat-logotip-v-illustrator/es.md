---
title: Cómo hacer un logotipo en Adobe Illustrator — Paso a paso
description: Diseño de un logotipo en Adobe Illustrator: configuración de documentos, formas y Pathfinder, rejillas y guías, texto delineado, exportación SVG, PDF y PNG
tags: ¿Cómo?, Herramientas, Diseño
---
Adobe [Illustrator](../../logos/design/illustrator/) es el estándar profesional del diseño del logotipo: prácticamente todas las marcas en nuestro [catálogo](../../logos/) para un principiante el programa parece aterrador — cientos de herramientas, de las cuales un logotipo necesita tal vez diez. Aquí está toda la ruta: desde un nuevo documento a un kit de archivos tanto la imprenta como el desarrollador aceptarán.

:::note TL;DR
La ruta: un documento RGB para la pantalla (la versión CMYK viene más tarde) → la marca es **montado de formas y Pathfinder**, no dibujado con la pluma → cuadrículas y guías para alineación → tipo → **Crear líneas de distribución** antes de exportar → Exportar para SVG/PNG, Guardar En PDF. ¿No Illustrator? El mismo proceso funciona en el libre Inkscape y en [Figma](../kak-narisovat-logotip-v-figma/).
:::

## Cómo Illustrator difiere de Figma para este trabajo

Ambos son editores vectoriales, y una marca simple puede ser construida en ambos — ver [nuestra guía de Figma](../kak-narisovat-logotip-v-figma/). Illustrator gana donde la precisión e impresión de la materia: CMYK completo y Pantone (y [por eso importa.](../logotip-dlya-pechati/)), booleanos de Pathfinder finos, herramientas para curvas complejas (herramienta de la India, redondeo por esquina), exportación EPS para proveedores conservadores que necesitan [el formato adecuado para el trabajo adecuado](../vektornye-formaty-eps-ai-pdf-svg/). El precio: la suscripción y la curva de aprendizaje.

## Paso 1. El documento

Crear un **1000×1000 px RGB** documento — modo de pantalla es más conveniente para el diseño; la versión CMYK de impresión es una conversión al final. Añadir dos tableros de arte más de inmediato: 48×48 y 16×16 — controles para probar la marca en icono y [favicon](../kak-sdelat-favicon/) tamaño. Activar Guías Inteligentes (`⌘U`) — sin ellos la alineación es la tortura.

## Paso 2. La marca: formas + Pathfinder

La regla universal es aplicable: los logos limpios son **montado de formas simples**, Las herramientas:

1. **Forma de forma**: Elipse (Ellipse)`L`), Rectángulo (`M`- Polygon, espera un turno para verdaderas proporciones.
2. **Pathfinder** (Window → Pathfinder) — el corazón del proceso: Unite fusiona formas, Minus Front resta la parte superior, Intersect mantiene la solapadura. Una crescent = círculo de menos; una hoja = la intersección de dos círculos.
3. **Ronda**: arrastrar los widgets de Live Corners — el radio de cada esquina se ajusta por separado, que muchos editores no pueden hacer.
4. **La pluma** (`P`) — sólo para formas no puede producir formas. Regla: mínimo puntos de anclaje; cada punto extra es potencial wobble.
5. **Guías de formas**: construir una cuadrícula de círculos (como en la [Marca de ChatGPT](../istoriya-logotipa-chatgpt/) o el [Apple](../istoriya-logotipa-apple/) manzana), seleccione y convierta a guías (`⌘5`) - los arcos son verificados contra ellos.

:::tip Indemnización óptica
Ilustrador es matemáticamente perfecto — pero el ojo no es: un círculo junto a una misma plaza de altura parece más pequeño; una línea horizontal de igual peso parece más gruesa que una vertical. Los profesionales corregieron estos por ojo en la geometría — esto es lo que separa una marca viviente de una máquina — un buen caso estudio es [el arcs en el logotipo de Spotify](../istoriya-logotipa-spotify/).
:::

## Paso 3. El marcador

Establecer el nombre con la herramienta Tipo (`T`). Elegir la cara es su propia disciplina con trampas legales: la fuente debe ser licenciada para uso comercial - [la guía de fuente completa](../shrift-dlya-logotipa/) cubre esto en profundidad. Ajuste el seguimiento y el atraque a mano (`Alt+arrows` entre letras): el ajuste predeterminado casi siempre necesita correcciones en un par de puntos.

**Antes de la exportación — Tipo → Crear líneas de acción (`⇧⌘O`):** El texto se convierte en curvas y se detiene dependiendo de las fuentes instaladas. Mantenga una copia con texto en vivo — no hay forma de volver de las curvas.

## Paso 4. Color y versiones

Asignar colores y guardarlos como Swatches globales (la casilla de verificación global) — cambiar una sombra y luego actualizar cada objeto de una vez. Construir la paleta por el método en [cómo construir una paleta de color marca](../kak-podobrat-cvetovuyu-palitru-brenda/). Producir el kit obligatorio inmediatamente - [por eso se ve como lo hace](../vidy-logotipov/): versión de color, negro, blanco (ver en una pizarra oscura), la marca compacta sin texto.

## Paso 5. Cheques

- Copiar la marca a las tablas de control de 48 y 16 px: la silueta debe sobrevivir.
- Ver → **Previsualización de Pixel**: así es como las pantallas verán la marca — líneas de pelo que mush en píxeles muestran al instante.
- Convertir una copia en grayscale (editar → Editar Colores → Convertir a Grayscale): la composición debe funcionar sin color.
- Objeto → Camino → **Limpiar**: elimina puntos de estrado y objetos basura que más tarde hincharían el SVG.

## Paso 6. Exportación: tres puertas

| Destino | ¿Cómo? | Ajustes |
| --- | --- | --- |
| Web, desarrolladores | Archivo → Exportar → Exportar como → **SVG** | Estilo: Presentación Atributos; Decimal: 3; texto ya delineado |
| Imprenta tienda | Archivo → Guardar como → **PDF** | convertir colores a CMYK (en inglés)[detalles](../logotip-dlya-pechati/)) |
| Social, documentos | Exportar como → **PNG** | 1x/2x/4x, Transparente (probado)[por qué la transparencia](../logotip-s-prozrachnym-fonom/)) |

Ejecute el SVG exportado a través de un optimizador - Illustrator escribe metadatos redundantes, y cubremos [cómo limpiar un SVG así](../kak-optimizirovat-svg/). Archivo del archivo AI de trabajo con texto en vivo - que es su fuente maestra, y vale la pena saber [lo que debe estar en el kit](../kak-zakazat-logotip-u-dizajnera/) un diseñador entrega.

## Errores principiantes del Ilustrador Común

1. **No se delineó.** Objeto → Sendero → Esquema de líneas antes de finalizar: los trazos escalan de forma diferente que los rellenos.
2. **Ojo sin rejilla.** Los desalineamientos de medio píxeles son invisibles en una maqueta y en un alambramiento en la señalización.
3. **Transparencia y efectos en SVG.** Sombras, efectos de raster y modos de mezcla rompen SVG — la marca debe ser rellenos puros.
4. **Una tabla para todas las versiones.** Cada versión obtiene su propio tablero de arte: exportación de lotes, nada se pierde.
5. **Un documento CMYK para una marca de pantalla.** Los colores van aburridos en la etapa de diseño. El orden es el reverso: RGB para el diseño, CMYK por conversión para impresión.

Siguiente: ejecutar la marca a través de la [error de lista de verificación](../oshibki-v-dizajne-logotipa/), montar el [paleta](../kak-podobrat-cvetovuyu-palitru-brenda/) y una mini guía — explicamos [lo que un libro de marca es en realidad](../chto-takoe-brendbuk/) alternativas libres a todo lo anterior: Inkscape y [Figma](../kak-narisovat-logotip-v-figma/); la ruta generativa - [logo AI](../logotip-nejrosetyu/) pulido en el mismo Illustrator.
