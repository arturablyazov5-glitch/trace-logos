---
title: Cómo crear un logotipo con fondo transparente y comprobarlo
description: Cómo eliminar el fondo blanco de un logotipo — herramientas en línea, Figma, Photoshop. Por qué JPG siempre tiene un fondo y cómo verificar la transparencia.
tags: Logos, PNG, ¿Cómo?
---
Coloca un logotipo en una bandera de colores, y llega a un rectángulo blanco, como un sello en un sobre. La caja blanca alrededor de un logotipo es el dolor eterno de cubiertas, landing pages y postes sociales. Veamos de dónde viene, cómo quitarlo en un minuto, y cómo descargar logotipos sin él en primer lugar.

:::note TL;DR
El fondo blanco es una propiedad de **JPG: el formato simplemente no tiene transparencia**. PNG, SVG y WebP hacen. Si usted tiene un JPG, el fondo debe ser eliminado con una herramienta; si tiene una opción - sólo tiene que descargar el logo como un PNG transparente o SVG. Eso supera cualquier procesamiento.
:::

## ¿Por qué un logotipo tiene un fondo en absoluto

Una imagen no tiene concepto de "vacío" — cada pixel debe tener un valor. Los formatos lo manejan de manera diferente:

- **JPG** Transparencia físicamente no existe en el formato, por lo que las áreas vacías se llenan de blanco.
- **PNG** almacena color más un canal alfa - por pixel transparencia. Un PNG transparente se sienta en cualquier fondo.
- **SVG** es vector: no hay fondo a menos que alguien deliberadamente dibujara un rectángulo.

Por lo tanto, regla uno: **encontrar el archivo fuente en lugar de fijar un JPG**. La eliminación de fondo es siempre un compromiso; un archivo guardado con transparencia desde el principio siempre es mejor.

## Cómo comprobar si el fondo es transparente

Un fondo blanco en una página blanca es invisible — fácil de engañar. Cheques rápidos:

1. Suelte el archivo en [Figma](../../logos/design/figma/) y poner una capa de color debajo.
2. Abra el archivo en un navegador en modo oscuro.
3. La extensión: .jpg - fondo garantizado; .png y .svg - transparencia posible pero no garantizada (PNGs puede ser salvado con un fondo blanco también).

## Remoción de un fondo blanco

### Herramientas en línea — 30 segundos

Servicios de recuperación de antecedentes (conferencia)[quitar.bg](https://www.remove.bg/) y docenas de clones) manipulan los logotipos en sólidos fondos casi perfectamente: subir un JPG, descargar un PNG transparente. Limitaciones: los niveles libres a menudo devuelven tamaños reducidos, y detalles finos o elementos semitransparentes (shadows, fade-outs) pueden sufrir.

### Figma — IA integrada (sobre planes pagados)

[Figma](../../logos/design/figma/) ahora nave un in-in **Retirar el fondo** Herramienta AI: seleccione la imagen, golpee "Remove background" desde el menú de acciones o la barra de herramientas de la imagen en línea — no se necesita plugin. **Resolución más reciente**, un escalador de IA para imágenes borrosas, y ambos se pueden aplicar a varias imágenes de inmediato. Captura: estas herramientas AI requieren un plan pagado (Profesional/Organización/Enterprise) con un asiento completo y IA habilitado — no disponible en el nivel gratuito, donde los plugins (Remove BG y clones) todavía hacen el trabajo. El mismo motor AI también potencia **Vectorize**, lanzado en 2026: un clic convierte la imagen en un vector editable (color completo, escala gris o contorno blanco y negro), por lo que para los logos hechos de formas simples que normalmente no necesita reconstruir a mano — ejecutar Vectorizar y limpiar el resultado. Es sólo pagado-plan-pagado; en el nivel libre está de nuevo para insertar la imagen y trazar la marca con la herramienta de pluma usted mismo.

### Photoshop - máxima calidad

Select Subject (la selección de AI) → invert → borrar fondo → exportar PNG. Limpiar máscara manual para casos difíciles. Este es el camino cuando el logotipo debe ser grande y sin defectos.

:::warning La trampa "frange blanco"
La extracción automática a menudo deja un halo blanco delgado alrededor de los contornos - sobras de los píxeles de borde semitransparente de JPG. Invisible en fondos ligeros, que brillan en los oscuros. [Photoshop](../../logos/design/photoshop/) Lo arregla a través de Layer → Coleccion → Quitar Mate Blanco; las herramientas en línea generalmente no. Una razón más para encontrar el archivo fuente.
:::

## La mejor solución: descargarlo transparente

Para las marcas conocidas, la eliminación manual de antecedentes es trabajo doble — fuentes transparentes ya existen:

- **El logo SVG** - transparente por naturaleza.
- **PNGs de kits de prensa oficiales** - casi siempre alfa-canal.
- **Catálogos de logotipo** - servir archivos listos para usar.

En nuestra [catálogo](../../logos/) Tanto el SVG como el PNG de cada marca vienen con fondos transparentes por defecto.

## ¿Y si necesitas un fondo diferente?

El caso relacionado: no eliminar sino reemplazar —por ejemplo, poner la variante del logotipo blanco en un color de marca. Cuestiones de orden: fuente transparente primero, luego una capa de color debajo en su editor. No la otra forma — repintar pixeles de fondo alrededor de un logotipo conduce a bordes sucios. ¿Necesita recolorar el logotipo también? Aquí está [la guía de color](../kak-izmenit-cvet-logotipa/).

## FAQ

**¿Por qué el logotipo todavía tiene un fondo en Word/PowerPoint?** Asegúrese de insertar un PNG, no un JPG. PowerPoint también tiene la eliminación integrada: Formato de imagen → Remove Antecedentes.

**¿Mi PNG transparente tiene un fondo negro después de subir?** La plataforma se convirtió en JPG. Compruebe los requisitos de carga: donde sólo se acepta JPG, la transparencia es imposible — preparar una versión en un contexto sólido.

**¿El redimensionamiento mantiene la transparencia?** Sí — cualquier editor conserva el canal alfa al cambiar el tamaño de un PNG. Simplemente no pase por JPG a lo largo del camino.

**¿La WebP apoya la transparencia?** Sí, y comprime mejor que PNG. Para la web un WebP transparente es una gran opción; para el correo electrónico y los documentos permanecen con PNG — soporte más amplio.

**¿Por qué los bordes son repelidos después de la extracción de fondo?** El servicio online funcionó en una pequeña fuente. La regla: eliminar el fondo de la versión más grande que se puede encontrar, a escala baja después.

## Eliminación de fondo en Photoshop: la ruta detallada

Para la máxima calidad, paso a paso:

1. **Abra el archivo, duplicar la capa** (Ctrl+J) — trabajar en la copia.
2. **Seleccione → Asunto** — la selección de AI. En logotipos de filosuras aterriza el 90% del camino.
3. **Refine:** Seleccione y Máscara. Cepille las áreas problemáticas; Shift Edge a −10... -20% come el franquicia de fondo sobrante.
4. **Producto como máscara de capa** (No destruya píxeles - máscaras se mantienen editables).
5. **Contraste:** poner un relleno rojo brillante debajo — cada defecto de máscara y halo blanco muestra en él.
6. **Matar al halo:** Capa → Cuidar → Quitar Mate Blanco (Remove Negro Mate para fondo oscuro fuente).
7. **Exportación:** Archivo → Exportar → PNG. No JPG — o todo el ejercicio fue para nada.

La misma ruta en GIMP gratis: Seleccione por Color para un fondo sólido → Crecer/Shrink la selección por un pixel → eliminar → Exportar Como PNG.

## Los casos especiales: "casi blanco" y antecedentes gradientes

Las uñas de automatización blanco puro y tropiezos en dos casos:

- **Un fondo "casi blanco"** (tapapel enlatado, un gradiente de estudio suave). La varita mágica con tolerancia 10–20 generalmente lo toma en 2–3 clics. Si el logotipo en sí contiene elementos blancos, están en riesgo: seleccione el tema, no el fondo.
- **Detalles blancos sobre un fondo blanco.** El infierno clásico: una carta blanca en blanco es indistinguible a cualquier algoritmo. Los caminos honestos: encontrar una versión en oscuro-background y eliminar eso; [vectorizar el logo](../kak-perevesti-logotip-v-vektor/) por su propia guía; o rastrear los detalles manualmente con la herramienta de la pluma.

## Después de tener el PNG: una mini-list

1. **Pruebas sobre tres antecedentes** — blanco, negro, color de marca: halos y sobras translúcidas toda la superficie.
2. **Almacene el maestro** al máximo tamaño en la carpeta de la marca (organizado por [la guía de formato](../v-kakom-formate-nuzhen-logotip/)).
3. **Nunca re-salvo como JPG** — una conversión descuidada y la transparencia se ha ido, la caja blanca ha vuelto.
4. **Compresss para la web:** TinyPNG y amigos cortan peso PNG 2–3× sin pérdida visible.

## En resumen

La caja blanca significa JPG. Fijas, en calidad ascendente: eliminador en línea → [Photoshop](../../logos/design/photoshop/) → encontrar una fuente transparente. Para las marcas conocidas tomar el tercer camino - más rápido y libre de artefactos.

SVGs y PNG transparentes para cualquier marca viven en nuestra [Logotipos](../../logos/): descarga en cualquier tamaño o copia para el portapapeles en un clic.
