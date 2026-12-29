---
title: Fotos de marcación de agua — Colocar un logotipo para que proteja sin repulsar
description: Cómo hacer fotos de marca de agua — opacidad, tamaño, colocación, procesamiento de lotes. Lo que una marca de agua realmente protege y lo que es una ilusión.
tags: Watermark, Logos, ¿Cómo?
---
Un fotógrafo firma sus tomas, una tienda marca su logotipo en las fotos de productos, un canal autor marca memes que se extenderán sin crédito de todos modos. Una marca de agua es la forma más accesible para decir "esto es mío". Pero generalmente se hace en uno de dos extremos: una pequeña firma de esquina se desploma en un segundo, o una cuadrícula en todo el marco que mata la imagen misma. Vamos a colocar la marca inteligentemente - y hablar honestamente proteger.

:::note TL;DR
La fórmula de trabajo: **un logotipo semitransparente blanco o negro** (30–50% de opacidad), tamaño 5–10% del marco, en una zona que **no se puede atracar** — cerca del centro semántico o en el borde del sujeto. Legalmente la marca no crea derechos (de todos modos los posee), pero fija la atribución, deter la hurtadilla y — el punto de negocio — funciona como publicidad libre cuando se reposted.
:::

## ¿Qué marca de agua es realmente para

Los motivos son importantes, porque la ejecución los sigue:

1. **Atribución en reposts.** Imágenes viven sus propias vidas en línea: una foto de meme o producto se extenderá sin un enlace a usted. La marca es la única firma que viaja con la imagen. **marketing**, no protección: una marca reconocible en una imagen viral es la impresión de marca libre.
2. **Una barrera psicológica.** Un ladrón elige la imagen sin marcar al lado, porque es más fácil. Un marca de agua no parará de determinar el robo; detiene a la clase perezosa.
3. **Prueba de autoría.** En una disputa, una copia marcada es un argumento (aunque los archivos fuente y los metadatos pesan más).

:::warning Qué marca de agua NO hace
No "registre copyright" — los derechos surgen automáticamente en el momento de la creación; la marca no añade nada legalmente. No detiene herramientas de IA y personas determinadas: las marcas de agua estándar se eliminan en segundos. No reemplaza un contrato cuando entrega fotos a los clientes. Véalo sobriamente: una firma y un anuncio, no una caja fuerte.
:::

## La fórmula

### Opacidad: 30-50%

Un logotipo totalmente opaco argumenta con la fotografía; a 30–50% la marca es visible en la atención pero no bloquea la percepción. Para fotos ligeras — blanco semitransparente; para oscuro — generalmente blanco también; para marcos ocupados — blanco con una sombra suave.

### Versión de Logo: monocromo

Un logotipo de color casi siempre se enfrenta a la paleta del marco. La versión correcta es **de un color**: blanco o negro, sin gradientes, sin fin de detalles. Esa es la variante monocromo que cada kit de logotipo debe incluir, cubierto en [la guía de formato](../v-kakom-formate-nuzhen-logotip/); falta de ella - hacer uno en un minuto por recolorar el SVG.

### Tamaño: 5–10% del marco

Más pequeño — invisible y cultivable sin pérdida; más grande — lucha contra la imagen. Para las redes sociales, donde las fotos son vistas en los teléfonos, permanezcan cerca del límite superior.

### Colocación: donde el corte duele

La esquina es el peor punto: un cultivo de dos por ciento elimina la marca sin traza. **en el borde del sujeto principal** o en el tercio inferior cerca del centro: quitar la marca de allí daña visiblemente la foto. Para los disparos de producto el clásico está bajo el objeto; para los panoramas —a lo largo del borde inferior, repetido.

### El patrón de repetición — para previsualizaciones solamente

Una cuadrícula de logotipos translúcidos en el marco encaja en un escenario: **pre-purchase previsualizaciones** (sitios de stock, fotógrafos antes del pago). Se puede vender con tal imagen; nadie puede utilizarla. Las publicaciones finales no son de marca de patrón.

## Herramientas

**Una foto:** cualquier editor — [Figma](../../logos/design/figma/), [Photoshop](../../logos/design/photoshop/), incluso el teléfono incorporado. Logo en la parte superior, blanco, 40% opacidad, hecho.

**Batch:**

- **[Photoshop](../../logos/design/photoshop/):** grabar una acción → Archivo → Automatizar → Batch sobre una carpeta.
- **[Lightroom](../../logos/design/adobelightroom/):** marcando el agua en la configuración de exportación — el camino del fotógrafo.
- **Servicios de lote en línea:** rápido, pero recuerda que estás subiendo fotos al servidor de alguien.
- **Línea de comandos:** ImageMagick sellos mil fotos en un comando (`magick photo.jpg logo.png -gravity southeast -compose over -composite out.jpg`).

La fuente de sobreimpresión debe ser un PNG transparente o un SVG: un JPG con una caja blanca convierte la marca de agua en un parche — [Por eso](../logotip-s-prozrachnym-fonom/).

## Alternativas y adiciones

- **Metadatos (EXIF/IPTC):** escribir autoría en los campos del archivo — invisible y útil como evidencia, aunque las redes sociales a menudo lo despojan.
- **Un crédito de la capitulación** — el mínimo obligatorio en el que una marca es inapropiada (art, portfolio).
- **Marcas de agua invisibles** (steganografía) — existen servicios comerciales para empresas de licencias graves; sobrematar las necesidades cotidianas.

## En resumen

Una marca de agua es una firma y publicidad gratuita, no armadura: un logotipo monocromo a 30–50% opacidad, 5–10% del marco, colocado donde la reproducción no puede alcanzar. Configurar la estampación de lotes una vez — y marcar todo lo que deja para el Internet.

La forma más fácil de conseguir una marca monocroma es de un vector: descargar el SVG en nuestro [Logotipos](../../logos/), recolorarlo a blanco en la página - y su marca de agua está listo.
