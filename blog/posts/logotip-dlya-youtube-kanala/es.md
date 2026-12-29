---
title: Logo y arte del canal de YouTube — Tamaños y requisitos para 2026
description: Avatar canal de YouTube, banner y marca de agua — tamaños exactos, área segura de banner, requisitos de archivo y errores comunes
tags: YouTube, ¿Cómo?, Marcas
---
Arte de canal en [YouTube](../../logos/media/youtube/) es sólo tres imágenes — avatar, banner y marca de agua. Sin embargo, casi todos se equivocan la bandera: [YouTube](../../logos/media/youtube/) muestra diferentes rebanadas de ella a diferentes dispositivos, por lo que un logotipo que se veía genial en el mockup termina en pantalla en una TV y medio-cropped en un teléfono. Aquí están todos los tamaños y áreas seguras.

:::note TL;DR
**Avatar** — 800×800 px (siempre se muestra como un círculo). **Banner** — 2560×1440 px, pero mantener todo importante dentro de la **1546×423 px área segura en el centro**: es la única región que cada dispositivo muestra. **Watermark** — 150×150 px. Formatos: PNG o JPG; PNG para el avatar y marca de agua. Mantenga el maestro del logotipo en SVG y la raster de exportación por ranura.
:::

## Canal avatar

Tamaño requerido — **800×800 píxeles**, siempre se muestra como un **círculo** de 32 px (comments) a 176 px (cabeza de canal).

- **Diseño para el círculo.** Un logotipo cuadrado con detalles de esquina los pierde a la cosecha. La marca debe caber en el círculo con ~10% margen.
- **No hay texto pequeño.** En comentarios el avatar es de 32 píxeles; sólo una marca simple sobrevive. [tipos de logos](../vidy-logotipov/): monogramas y marcas escala, no las cerraduras completas.
- **Formato — PNG.** JPG produce artefactos de borde en rellenos planos (formatos comparados en [PNG vs JPG](../png-ili-jpg-chto-luchshe/)). No es necesario la transparencia: [YouTube](../../logos/media/youtube/) añade un fondo de todos modos — mejor establece el suyo propio.
- **Maestro en vector.** Mantenga el logotipo como SVG y exporte un 800×800 sin pérdidas — cómo funciona [vector vs raster](../vektor-i-rastr-raznica/).

## Banner: la gran trampa

El archivo cargado es **2560×1440 px** (16:9, hasta 6 MB). Pero sólo los televisores muestran todo. El escritorio muestra una tira horizontal de ~2560×423; los teléfonos muestran un fragmento central aún más estrecho.

:::warning El área segura es 1546×423
La única región **cada uno** el dispositivo está garantizado para mostrar es el **1546×423 pixel centro de rectángulo muerto** El logotipo, el nombre del canal y el calendario de subidas deben sentarse completamente dentro de él. Todo exterior es fondo decorativo que se puede permitir perder.
:::

El flujo de trabajo práctico:

1. Crear un lienzo 2560×1440 [Figma](../../logos/design/figma/), [Canva](../../logos/design/canva/) o [Adobe Photoshop](../../logos/design/photoshop/) ([Canva](../../logos/design/canva/) tiene una plantilla lista con las zonas marcadas).
2. Añadir guías para el rectángulo central 1546×423.
3. Logo y texto entrar en él sólo; estirar el fondo a través de la tela completa.
4. Después de subir, verifique la vista previa: [YouTube](../../logos/media/youtube/) muestra cómo el banner se ve en TV, escritorio y móvil.

## Composición de la banca: lo que entra en 1546×423

El área segura es una estrecha tira horizontal de aproximadamente 3.7:1, y que dicta la composición:

- **El esquema clásico:** logo izquierda o centrado, nombre de canal al lado de él, un descriptor corto ("financia personal en palabras claras") debajo, y el horario ("nuevos vídeos cada miércoles") en un rincón de la zona. Tres líneas máximo.
- **Contraste contra el fondo.** En el exterior de la zona el fondo puede ser tan decorativo como desee, pero dentro de ella el texto debe leer: poner una placa semitransparente bajo el letrado o oscurecer el centro de la imagen de fondo.
- **No duplicar el avatar.** El logotipo ya se encuentra junto al nombre del canal, si también llena el centro de banners, el encabezado parece un almacén de una marca. La bandera es mejor servida por el marcador de palabras o un lema.
- **Revise ambos temas.** Una bandera sirve a la interfaz de usuario oscura y ligera: texto blanco que abraza el borde inferior de la zona puede fundirse en el tema de la luz.

## Thumbnails como una extensión del logo

En el pienso un canal es reconocido por miniaturas, no el avatar, por lo que las miniaturas necesitan un sistema, como un logotipo hace:

1. **Un rincón fijo para la marca.** Escoge una esquina (normalmente inferior derecha, lejos de la timetamp) y coloca el logotipo de la trituración allí en cada video.
2. **Una paleta tuya.** Dos-tres colores de marca en placas y contornos hacen una fila de miniaturas reconocibles antes de que se lean los títulos - elegirlos está cubierto en [psicología de color en los logos](../psihologiya-cveta-v-logotipe/).
3. **Una tipografía.** Grande (legible a 120 px), audaz, sin sombras de arco iris. Puntos de bonificación si coincide con la tipografía del logotipo - ver [elegir un logotipo de fuente](../shrift-dlya-logotipa/).
4. **Una plantilla.** Construir un diseño maestro en [Figma](../../logos/design/figma/) con capas fijas (background, foto, placa, texto, logotipo) — cada nueva miniatura tarda cinco minutos, y el canal de alimentación lee como un producto.

## Watermark

El logotipo semitransparente en la esquina inferior derecha de cada vídeo; en el hover se convierte en un botón Suscribir. Requisitos: **150×150 px**, cuadrado, hasta 1 MB.

- Usa una marca de color simple simplificada —blanca o luz: se sienta encima de las imágenes y no debe luchar contra la imagen.
- PNG con fondo transparente es obligatorio, de lo contrario la marca obtiene una placa cuadrada debajo de ella (cómo obtener transparencia) [logo con fondo transparente](../logotip-s-prozrachnym-fonom/)).
- En la pantalla, elija "vídeo real" — el marcador de agua funciona como la firma permanente del canal.

## Tamaño de la hoja de trampolín

| Ranura | Tamaño del archivo | En realidad visible | Formato |
| --- | --- | --- | --- |
| Avatar | 800×800 px | círculo 32-176 px | PNG |
| Banner | 2560×1440 px | 1546×423 px área segura | JPG/PNG, hasta 6 MB |
| Watermark | 150×150 px | ~30 px en la esquina de vídeo | transparente PNG |
| Thumbnail | 1280×720 px | de 120 px en la alimentación | JPG/PNG, hasta 2 MB |

Las miniaturas técnicamente no son "arte canal", pero muestran su logotipo a los espectadores más a menudo que cualquier otra cosa, mantengan la marca en el mismo rincón de cada miniatura para el reconocimiento de alimentación.

## Errores comunes

- **Logo en la esquina de la bandera.** Bastante en la moqueta, fuera de la pantalla por teléfono. Zona central solamente.
- **Una imagen para cada plataforma.** El [YouTube](../../logos/media/youtube/) la bandera, [VK](../../logos/social/vk/) cubierta y una [Telegram](../../logos/social/telegram/) canal avatar son tres formatos diferentes con diferentes cultivos; la lista de tamaño completo está en [tamaños de logotipo para sitios web y redes sociales](../razmery-logotipa-dlya-sajta-i-socsetej/), y [Telegram](../../logos/social/telegram/) canal art tiene [su propia guía](../logotip-dlya-telegram-kanala/).
- **Un maestro solo de raster.** Un logotipo que existe sólo como un 500×500 PNG tendrá que ser estirado para el banner — hola borrón (qué hacer al respecto — [cómo vectorizar un logotipo](../kak-perevesti-logotip-v-vektor/)).
- **Texto pequeño sobre el avatar.** Un eslogan, año fundador, "oficial" — en 32 píxeles todo es ruido.

## Lista de verificación de arte del canal

1. Avatar 800×800, marca encaja en el círculo con margen, no pequeño texto.
2. Banner 2560×1440, todo importante dentro del centro 1546×423.
3. Banner vista previa en TV / escritorio / móvil.
4. Watermark 150×150, PNG transparente, se establece en "vídeo real".
5. Thumbnail plantilla construida, logo en la misma esquina en cada vídeo.
6. Logo master es SVG; las exportaciones por parcela son PNG.
7. Avatar y banner alineados con sus otras plataformas — una imagen a través de [Telegram](../../logos/social/telegram/), [VK](../../logos/social/vk/) y el sitio web.

## En resumen

Tres archivos: un avatar de 800×800 diseñado para una cosecha circular, una bandera de 2560×1440 con todo lo importante dentro del centro 1546×423, y una marca de agua transparente 150×150. Master en vector, exportar PNG por ranura. Los iconos de plataforma y marca para miniaturas y arte están en nuestro [Logotipos](../../logos/) - ya en SVG y PNG.
