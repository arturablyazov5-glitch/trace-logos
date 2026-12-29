---
title: Cómo diseñar un logotipo en Figma – una guía de paso a paso del principiante
description: Diseño de un logotipo en Figma desde cero: configuración de archivos, formas y operaciones booleanas, texto y fuentes, color, pruebas de tamaño, SVG y exportación PNG
tags: ¿Cómo?, Figma, Diseño
---
[Figma](../../logos/design/figma/) es gratis, se ejecuta en el navegador y todavía tiene todo lo que un logotipo adecuado necesita: curvas vectoriales, operaciones booleanas, tipografía y exportación a cualquier formato. Aquí está todo el viaje paso a paso - desde un archivo vacío a un kit SVG + PNG listo para su uso.

:::note TL;DR
La ruta: crear un archivo y marcos de tamaño → construir la marca de formas y booleanos (no líneas de mano libre) → añadir texto y bosquejarlo antes de la exportación → asignar colores como estilos → prueba a 16, 48 y 512 píxeles → exportar SVG para la web y PNG para todo lo demás. Cada paso en detalle a continuación.
:::

## Por qué Figma trabaja para logos

Un logotipo debe ser vectorial, de lo contrario [borrón cuando se escala](../pochemu-logotip-razmytyj/) (por qué el raster funciona de esa manera: [vector vs raster](../vektor-i-rastr-raznica/)). Figma es un editor vectorial, por lo que el requisito se cumple automáticamente. [Illustrator](../../logos/design/illustrator/) tiene menos herramientas de ilustración especializadas, pero para el 90% de los logos — marcas geométricas y composiciones de tipo— el mástil es más que suficiente, y la curva de aprendizaje es incomparablemente más suave.

## Paso 1. Configuración de archivos

1. Cree un nuevo archivo de diseño.
2. Hacer tres marcos (`F`): **512×512** - trabajando, **48×48** y **16×16** — control. Los marcos pequeños son donde se verifica si la marca sobrevive en icono y [favicon](../kak-sdelat-favicon/) tamaños.
3. Habilitar una Rejilla de Diseño en el marco de trabajo — una rejilla de 8 píxeles, diga: composición de disciplinas despreocupadas.

## Paso 2. La marca: formas, no dibujo

El secreto principal de los logos limpios: no son tirados de forma gratuita, pero **montado de formas simples** — círculos, rectángulos, arcos. Mira las marcas de nuestro catálogo: los [Telegram](../../logos/social/telegram/) plano de papel es triángulos; el [Sber](../../logos/bank/sber/) chevron es un segmento de círculo.

Las herramientas de trabajo:

- **Forma de forma** (`O` - Elipse, `R` — rectángulo) — la base de cualquier composición.
- **Operaciones booleanas** (tabla superior: Union, Subtract, Intersect, Exclude) — restar un círculo de otro y conseguir una crescent; intersects y que obtiene lentes y segmentos. Esta es la herramienta principal del diseño del logotipo.
- **Radio de esquina** — arrastre la empuñadura de la esquina o establezca un radio en el panel derecho.
- **Pluma** (`P`) para contornos que no puedes construir con figuras básicas. Cuantos menos puntos de ancla uses, más limpia quedará la curva.

:::tip Los círculos ejercen
Un simulacro clásico: construye la marca de círculos y sus intersecciones solamente. Decenas de grandes logos se construyen de esta manera: desde el viejo pájaro de Twitter hasta el [Apple](../istoriya-logotipa-apple/) manzana, cuyos arcos se alinean con círculos de diferentes radios. Las disciplinas de restricción forman mejor que el talento.
:::

## Paso 3. El marcador

1. Herramienta de texto (en inglés)`T`), escriba el nombre. Al elegir una tipografía — con todas las trampas de licencias— vea [elegir un logotipo de fuente](../shrift-dlya-logotipa/): uso comercial requiere una licencia abierta o comprada.
2. Seguimiento ajustado (espaciamiento de la letra): los logos casi siempre se benefician de un seguimiento ligeramente más o menos que por defecto — comparar variantes.
3. **Esbozo del texto antes de la exportación final:** clic derecho → Esquema de línea / Flatten (`⌘E`). De lo contrario el SVG se abre sin su fuente en cualquier máquina donde no se instala. Mantenga una copia con texto en vivo para futuras ediciones!

## Paso 4. Color

Asignar colores y guardarlos como Estilos de Color — esto fija los códigos HEX exactos para su futuro [identidad visual](../chto-takoe-firmennyj-stil/). Orientación: [psicología de color en el diseño de logotipos](../psihologiya-cveta-v-logotipe/) y [de marca de colores de las compañías famosas](../firmennye-cveta-izvestnyh-brendov/). Haga tres versiones de la marca de inmediato: color, negro y blanco (ver el blanco en un marco oscuro) — usted necesitará monocromo más a menudo de lo que usted piensa.

## Paso 5. Pruebas de tamaño

Copiar la marca en los marcos de control 48×48 y 16×16 (escalas de vencedor sin pérdidas):

- A **48 px** el símbolo debe reconocerse de inmediato.
- A **16 px** debe conservar una silueta reconocible. Los detalles finos se fundirán. Si eso impide identificar la forma, simplifícala. Las grandes marcas preparan versiones específicas para tamaños pequeños. Ya explicamos [por qué simplifican sus logotipos](../pochemu-brendy-uproshchayut-logotipy/).

También vea la marca en grayscale (un plugin o un relleno temporal) — la composición debe funcionar sin la ayuda de color.

## Medida 6. Exportación

En el panel Exportar añadir formatos:

- **SVG** — el principal ejecutable: el maestro escalable para la web y para el entrega a los diseñadores — explicamos [por qué SVG](../svg-ili-png-dlya-logotipa/) Antes de exportar asegúrate de que el texto se esboce, se eliminan capas ocultas, la marca agrupada.
- **PNG** — exportar a 1x, 2x y 4x con fondo transparente para plataformas que rechazan el vector; cubremos [que tamaños necesitas](../razmery-logotipa-dlya-sajta-i-socsetej/) para cada plataforma por separado.

Ejecute el SVG exportado a través de un optimizador: Figma es generoso con atributos redundantes; [cómo optimizar SVG](../kak-optimizirovat-svg/) es una guía separada.

## Errores comunes de principiantes

1. **Strokes en lugar de rellenos.** Una marca de trazo se comporta impredeciblemente en la exportación y escalado. Aplana la versión final (`⌘E`, convertir los golpes en rellenos.
2. **Demasiado detalle.** El marco 16×16 recorta el exceso de más que cualquier mentor.
3. **Texto no publicado.** Un SVG con tipo de vida se rompe en la computadora de alguien más.
4. **Un archivo en lugar de un kit.** La salida debe ser varias versiones: completa, compacta, monocroma: el contenido del kit se enumera en nuestra pieza [tipos de logos](../vidy-logotipov/).
5. **Copiar referencias verbatim.** Ser inspirado en el catálogo es fino y animado; replicar la marca de alguien [no](../mozhno-li-ispolzovat-chuzhoy-logotip/).

## ¿Qué sigue?

Con el logo hecho: probarlo en medios reales (avatar, cabecera del sitio, [app icono](../ikonka-prilozheniya/)), montar una mini guía con códigos de color, y considerar [Registro de marcas](../kak-zaregistrirovat-logotip/) Si el dibujo de rasguño no es lo tuyo, hay una marca [Generación de inteligencia artificial](../logotip-nejrosetyu/) ruta con un esmalte Figma después, y una encuesta de todos los caminos DIY en [cómo hacer un logotipo usted mismo](../kak-sdelat-logotip-samomu/).
