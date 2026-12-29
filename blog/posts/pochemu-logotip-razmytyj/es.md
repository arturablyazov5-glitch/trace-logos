---
title: Por qué su Logo parece borroso y cómo arreglarlo — cada causa explicada
description: El logotipo se ve suave en su sitio, en una cubierta o en impresión? Derribamos seis causas de desdibujo —desde PNGs en escala hasta pantallas retina— y arreglamos cada uno.
tags: Logos, Calidad, SVG
---
El logo se veía perfecto en la maqueta — y se volvió a la mush en el sitio web. O en el proyector. O en tarjetas de visita de la imprenta. Un logotipo borroso es lo que los visitantes notan al instante: hace que una marca se vea barata antes de que alguien lea una sola palabra. Buenas noticias: sólo hay seis causas, y cada uno es fijable.

:::note TL;DR
Nueve veces de diez un logotipo es borroso porque **un pequeño archivo de raster se estiraba a un tamaño de pantalla más grande**. La cura es o SVG (los vencedores no pueden difuminarse, el período) o un PNG al menos 2× el tamaño de la pantalla, debido a las pantallas de retina.
:::

## Causa 1. Se extendió un pequeño PNG

El clásico. El archivo es 200×200, la ranura del sitio es de 400 px de ancho. El navegador tiene que inventar los píxeles faltantes — interpolato — y los bordes nadan.

**Check:** comparar el tamaño real del píxel del archivo con su tamaño de pantalla. Mostrar más grande que el archivo = diagnóstico confirmado.

**Arregla:** obtener una fuente más grande. "El aumento sin pérdidas" de un PNG terminado no existe; los escaladores de inteligencia ayudan a las fotos pero generalmente dejan los artefactos en los logotipos de filos.

## Causa 2. Las pantallas de Retina necesitan el doble de los píxeles

Incluso con un partido de tamaño perfecto — un 200 px PNG en una ranura de 200 px — todavía se ve suave en los iPhones y portátiles más modernos. Estas pantallas empaquetan 2-3 píxeles físicos en cada píxel CSS: una ranura de 200×200 realmente renderiza 400×400 o 600×600 puntos.

**Arregla:** la regla 2x. El archivo debe ser al menos doble el tamaño de la pantalla: 200 px ranura → 400 px PNG. O SVG, que no se preocupa por la densidad de píxeles en absoluto.

## Causa 3. Es un JPG

JPG comprime con pérdida y maneja bordes duros —de los que se hacen logos— especialmente mal. El "dirt" alrededor de letras y contornos es artefactos de compresión, a menudo equivocado para el borrón.

**Arregla:** Re-salvar un JPG no ayudará; la pérdida ya sucedió. Necesitas la fuente PNG o SVG. Cubrimos por qué JPG es incorrecto para los logotipos en [nuestra comparación de formato](../svg-ili-png-dlya-logotipa/).

## Causa 4. La plataforma lo recomprimió

Subiste un gran archivo, pero la red social, el mercado o CMS lo redimensionó y aplicó su propia compresión JPG. Los avatares y las cubiertas sufren más.

**Arregla:** Sube exactamente el tamaño que la plataforma pide (para que su resizer se mantenga apagado), con calidad para ahorrar. Para avatares — un cuadrado de 400×400+ sin fin de detalles: a 40 px, líneas delgadas desaparecen en cualquier formato.

## Causa 5. Tamaños fraccionales y transformaciones CSS

El diseño también puede difuminar un logotipo: un elemento con ancho fraccional (199.5 px de flexbox), escalando a través de `transform: scale()`, o una imagen estirada `width: 100%`.

**Arregla:** dar las dimensiones de la imagen entero - o utilizar SVG, que se encoge estas. Si un SVG todavía se ve suave en tamaños pequeños, compruebe si `filter` o `opacity` está forzando al navegador para pre-rasterizarlo.

## Causa 6. Imprimir: 72 dpi en lugar de 300

Gran en pantalla, mush en tarjetas de visita. Resolución de pantalla (72–96 dpi) no es suficiente para imprimir, que necesita 300 dpi. A 1000×1000 px PNG impresiones agudamente a sólo ~8.5 cm.

**Arregla:** enviar vectores a imprimir (EPS, PDF, SVG — lo que la tienda acepte). ¿No hay vector? Luego raster a 300 píxeles por pulgada de tamaño físico.

## Hoja de comer

| Síntoma | Causa | Fijación |
| --- | --- | --- |
| Blurry en todas partes en el sitio | PNG pequeño estirado | SVG o 2× PNG |
| Afilar en el monitor, suave en el iPhone | retina | 2x regla o SVG |
| "La culpa" alrededor de las letras | artefactos JPG | encontrar fuente PNG/SVG |
| Blurry sólo en una plataforma | recompresión de plataforma | Subir el tamaño exacto |
| Blurry sólo en impresión | 72 dpi | vectores o 300 dpi |

:::tip La respuesta universal
¿Nota el patrón? Casi todas las filas de esa tabla se curan por la palabra "SVG". Los vectores no dependen del tamaño de la ranura, la densidad de pantalla o el dpi de impresión. Si una plataforma acepta SVG — siempre elegir, y toda la clase de problemas de " logotipo de la cereza" desaparece.
:::

## Diagnóstico paso a paso en cinco minutos

Cuando el borrón está ahí, pero la causa no es obvia, caminar la cadena:

1. **Abra el archivo en sí, por separado del sitio** (trag en un navegador, vista al 100%). Fichero agudo? El problema es en cómo se muestra — vaya al paso 3. Archivo ya borroso — paso 2.
2. **El archivo es borroso.** Compruebe sus propiedades: extensión (JPG?), dimensiones de píxel (pequeño de lo necesario?). Caza para una mejor fuente - ningún procesamiento guardará este archivo.
3. **Archivo afilado, sitio borroso.** Open DevTools (haga clic con el botón derecho en el logotipo → Inspeccionar) y compare dos números: el tamaño real del archivo y su tamaño mostrado. Visualizado más grande que el archivo → causas 1–2.
4. **Desenfoque en un solo lugar** (una red social, un mercado, un correo electrónico) → la plataforma lo recomprimió, causa 4. Compare su carga con una copia recargada — la diferencia se mostrará.

Esta secuencia cubre prácticamente todos los casos y, más importante, muestra **Donde** para fijar: el archivo, el diseño o la configuración de carga.

## ¿Pueden los escaladores de inteligencia artificial ahorrar un logotipo borroso?

Los escaladores (Topaz, Real-ESRGAN, editor incorporado) trabajan milagros en las fotos, por lo que la tentación es real. El resultado generalmente decepciona: en los bordes y la tipografía, las redes neuronales pintan contornos ondulados, esquinas de letras redondeadas y detalles "inventa".El camino correcto para un logotipo es diferente, no restaurando píxeles pero **de regreso a vectores**: encontrar el SVG original o rojiza - ver [cómo vectorizar un logotipo](../kak-perevesti-logotip-v-vektor/). Un escalador es aceptable como un stopgap para una imagen secundaria - no para la marca que representa la marca.

## El caso especial: borrón en vídeo y presentaciones

Un logotipo de esquina en un vídeo o en un desdibujo de diapositivas por sus propias razones:

- **Compresión de vídeo.** [YouTube](../../logos/media/youtube/) y las plataformas sociales se comprimen agresivamente, y un pequeño logotipo sufre primero. Cura: un logotipo más grande en el marco, un fondo contrastante, y — para intros— la animación vectorial en lugar de una imagen estática (ver [logos animados](../animirovannyj-logotip/)).
- **Proyectores en resoluciones extranjeras.** Un proyector 1024×768 estirará su cubierta limpia. Inserte SVG en diapositivas (PowerPoint lo soporta) o PNG de doble tamaño.
- **[Zoom](../../logos/videocall/zoom/)/ compartir pantalla** comprime el flujo, un logotipo siempre se ve peor en una parte que localmente. Ese es el límite del canal, no el de su archivo.

## En resumen

El Blur siempre es una escasez de píxeles en algún lugar: demasiado pocos en el archivo, comido por compresión, o no lo suficientemente denso para retina o impresión. La fijación es una de dos cosas: un vector — o un raster con un margen 2×.

Para saltar la caza de fuentes afiladas a través de Internet — cada marca en nuestra [Logotipos](../../logos/) viene como un SVG original más un PNG de alta resolución. Descargue el tamaño que necesita, no mush incluido.
