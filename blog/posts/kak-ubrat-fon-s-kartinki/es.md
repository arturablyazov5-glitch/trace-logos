---
title: Cómo quitar el fondo de una imagen gratis de seis formas
description: Cómo eliminar el fondo de un logotipo o foto: herramientas en línea, AI, Figma, Photoshop, macOS incorporados y funciones de iPhone. Paso a paso, gratis.
tags: ¿Cómo?, Formatos, Herramientas
---
El logo llegó en una placa blanca pero lo necesita transparente. La foto del producto tiene un almacén detrás de él pero necesita un catálogo limpio. Removing un fondo es una de las tareas gráficas más comunes, y en 2026 se tarda segundos: redes neuronales cortar objetos con más precisión que el trabajo a mano. Aquí están seis métodos de trabajo — desde un botón en su teléfono a herramientas profesionales — más los formatos de archivo que no perder su transparencia.

:::note TL;DR
Senderos rápidos: **iPhone/Mac** — la eliminación de fondo se incorpora en el sistema operativo (prisa el tema / Acciones rápidas); **online** — servicios como remove.bg y Adobe Express cortan fondos con AI gratis; **[Figma](../../logos/design/figma/)** y **[Photoshop](../../logos/design/photoshop/)** - cuando necesites control. **PNG**, **WebP** o **SVG**: JPG no apoya la transparencia.
:::

## Primero lo primero: qué salvar el resultado

El error más doloroso: cortar cuidadosamente el fondo y guardar como JPG — el formato no tiene transparencia, por lo que el área cortada se convierte en relleno blanco. Las reglas son simples (detalles en [PNG vs JPG](../png-ili-jpg-chto-luchshe/)):

| Formato | Transparencia | Cuándo utilizar |
| --- | --- | --- |
| **PNG** | ✅ | la elección universal para fotos y logotipos |
| **WebP** | ✅ | para sitios web — más ligero que PNG |
| **SVG** | ✅ | logos de los logos de los logos que podrían convertirse en clásicos, SK |
| **JPG** | ⛔ | nunca para imágenes sin antecedentes |

Si su tarea es específicamente un logotipo transparente, tenemos una guía dedicada: [logo con fondo transparente](../logotip-s-prozrachnym-fonom/). Y los famosos logotipos de marca son más fáciles de descargar que para cortar - nuestros [catálogo](../../logos/) los tiene en SVG y PNG, sin antecedentes.

## Método 1. iPhone y iPad — larga prensa

Desde iOS 16, la eliminación de fondo se incorpora en el sistema:

1. Abra la imagen en Fotos.
2. Presione y mantenga el sujeto — el sistema lo rastrea con un esquema de brillo.
3. Elija **Copiado** o **Compartir → Guardar imagen** — el sujeto se salva como un PNG transparente.

También trabaja en Safari en imágenes web. Calidad en fotos con un tema claro es excelente; fondo complejo y objetos translúcidos (velo, pelo) pueden producir artefactos.

## Método 2. Mac — Acción rápida y vista previa

En macOS la misma red neuronal está disponible en Finder: haga clic derecho en un archivo → **Acciones rápidas → Eliminar el fondo**. Una copia PNG sin antecedentes aparece junto al original. La alternativa es la [Preview](../../logos/design/preview/) app: su herramienta Instant Alpha (mágica varita) selecciona y elimina los fondos de color plano manualmente.

## Método 3. Servicios de inteligencia en línea

Si todo lo que tienes es un navegador, las herramientas en línea lo harán: remove.bg (el punto de referencia para las fotos), Adobe Express, Canva (con límites de nivel libre), PhotoRoom y docenas de otros. El flujo es idéntico en todas partes: subir → la AI corta el tema en segundos → descargar un PNG.

:::warning Dos capturas con servicios en línea
**Resolución.** Los niveles libres a menudo devuelven un resultado reducido (por ejemplo, 0,25 megapíxeles a remove.bg) y venden el tamaño completo. Revise las dimensiones de lo que descargaron.
**Privacidad.** Está subiendo la imagen al servidor de alguien. Está bien para un logotipo de Internet; para un pasaporte o un diseño sin licencia utiliza métodos locales (iPhone, Mac, Figma).
:::

## Método 4. Figma - control, libre

[Figma](../../logos/design/figma/) ahora envía una AI integrada **Retirar el fondo** herramienta: seleccione la imagen en el lienzo, golpee "Remove background" del menú de acciones o la barra de herramientas de la imagen en línea — ningún plugin necesario, resolución y capas permanecer intacta. **Resolución más reciente**, un escalador de inteligencia artificial para imágenes borrosas. Captura: estas herramientas de inteligencia artificial requieren un plan pagado (Profesional/Organización/Enterprise) con un asiento completo y habilitado para la IA. En el nivel libre, un plugin como Remover BG o el Remover de fondo (encuentrarlo en el menú plugins) todavía hace el trabajo — o, para logotipos en una placa blanca, un truco de no-plugin: el **Multiply** modo mezcla hace blanco visualmente transparente en los diseños de luz, aunque eso es camuflaje, no eliminación. Para los flujos de trabajo de logotipo en Figma ver nuestra guía: [cómo insertar un logotipo en Figma](../kak-vstavit-logotip-v-figma/).

## Método 5. Photoshop — cuando el borde debe ser perfecto

[Photoshop](../../logos/design/photoshop/) sigue siendo la opción para casos difíciles: pelo, piel, bordes translúcidos, sombras que desea guardar. Para un resultado rápido, un botón lo hace: con una capa de píxeles seleccionada, el panel Propiedades (Window → Propiedades) tiene una sección de Acciones rápidas con una **Retirar el fondo** botón — la AI encuentra el sujeto y construye una máscara de capa en un par de segundos.

Para refinar el resultado a mano:

1. **Seleccione → Asunto** — AI construye la selección en un clic.
2. Refine con **Seleccione y Máscara**: los deslizadores de rábanos y pluma fijan los esbozos duros.
3. Añadir una máscara de capa — el fondo está oculto, no eliminado: cualquier error es arreglable con un cepillo en la máscara.
4. **Exportar → PNG** con transparencia.

Opciones libres en la misma clase: GIMP (Foreground Select) y el Photopea en línea, que refleja casi por completo la interfaz de Photoshop.

## Método 6. Para logos — convertidor a vectores

Si el fondo que estás eliminando pertenece a un logotipo, los métodos de raster son una media medida: incluso un PNG perfectamente cortado se queda raster y [borrón cuando se escala](../pochemu-logotip-razmytyj/). La solución adecuada es el trazado vectorial: las formas se reenrojan como curvas, el fondo desaparece por definición, y el resultado escala infinitamente. Cómo hacerlo en [Illustrator](../../logos/design/illustrator/), Inkscape o en línea - en [cómo vectorizar un logotipo](../kak-perevesti-logotip-v-vektor/).

## ¿Qué método para elegir?

- **Un sujeto de fotos, lo necesita rápido** → herramientas integradas para iPhone/Mac o quitar.bg.
- **Muchas fotos de producto** → PhotoHabitación / Photoshop acciones — procesamiento por lotes.
- **Un esbozo difícil (hair, vidrio)** → Photoshop o GIMP a mano.
- **Un logotipo de marca** → no lo cortes, descargarlo listo: miles de logos en nuestro [catálogo](../../logos/) ya tienen antecedentes transparentes — ver [cómo descargar el logo](../kak-skachat-logotip-s-sajta/).
- **Su propio logotipo en una placa** → [vectorizarlo](../kak-perevesti-logotip-v-vektor/) una vez y olvidar el problema.
