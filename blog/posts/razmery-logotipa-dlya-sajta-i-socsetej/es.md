---
title: Tamaños de Logo para sitios web y redes sociales — la hoja de 2026 Cheat
description: Qué tamaño debe tener un logotipo en un encabezado del sitio, Telegram, VK y YouTube avatars, OG previsualizaciones y correos electrónicos. Tablas de tallas y reglas de preparación de archivos.
tags: Logos, Medidas, Social Media
---
«Envíenos el logotipo de la página web» —¿en qué tamaño? No hay una sola respuesta en pixels: un encabezado del sitio muestra el logotipo a 120–200 px, un avatar de Telegram lo exprime en un círculo, los resultados de búsqueda lo encogen a 16 px. La misma marca vive a una docena de tamaños a la vez. Aquí está la hoja de trampa para cada colocación principal, además de las reglas de archivo-prep.

:::note TL;DR
Para los sitios web — **SVG a 28–40 px de altura en el encabezado**; ser vector, es afilado por todas partes. Para social - a **PNG cuadrado de 512×512 o más grande** con una gran marca centrada: las plataformas lo rebanan en sus propios tamaños. El error #1 está subiendo un logotipo de texto horizontal como avatar: después de la cosecha circular, un sinfín de torta inleable.
:::

## Logo en un sitio web

| Lugar | Recomendación |
| --- | --- |
| Header (desktop) | altura 28–40 px, ancho hasta ~200 px |
| Header (mobile) | altura 24 - 32 px |
| Footer | puede ser más pequeño, a menudo monocromo |
| Favicon | 16–48 px, una marca simplificada separada |

Tres reglas:

1. **Formato — SVG.** Un archivo cubre cada densidad de pantalla. PNG-únicamente? Usar el doble del tamaño de la pantalla, o las pantallas retina lo borre (ver [por qué los logos se ven borrosos](../pochemu-logotip-razmytyj/)).
2. **Pon la altura, no la anchura.** Logos de diferentes proporciones alineados por la altura en un encabezado — eso es lo que parece equilibrado junto a la navegación.
3. **No lo estiras en la cabecera.** Un logotipo gigante grita 2008. Debe ser notable, no dominante.

## Avatares de redes sociales

Las plataformas piden un cuadrado pero a menudo muestran un círculo. La marca debe vivir con confianza dentro de un círculo: no hay detalles importantes en las esquinas.

| Plataforma | Tamaño de carga | Visualización |
| --- | --- | --- |
| [Telegram](../../logos/social/telegram/) | 512×512+ | círculo |
| [VK](../../logos/social/vk/) | 400×400+ | círculo |
| [YouTube](../../logos/media/youtube/) | 800×800 | círculo |
| [WhatsApp](../../logos/social/whatsapp/) | 500×500 | círculo |
| [X (Twitter)](../../logos/social/x/) | 400×400 | círculo |

:::danger El error clásico
Subiendo el logo horizontal completo "marca + nombre" como avatar. Después de la cosecha circular el texto se corta o microscópico. Un avatar obtiene el **marca sólo** — icono, letra, símbolo — llenando el 60-80% de la plaza.
:::

Para las características específicas de un canal de Telegram avatar (grifo circular, legibilidad a 40 px) ver [la guía dedicada del canal de Telegram avatar](../logotip-dlya-telegram-kanala/). Para la marca completa de canales de YouTube —cubierta, marca de agua, áreas seguras— vea la guía de marcación de canales de YouTube.

## Cubiertas y previsualizaciones

| Lugar | Tamaño |
| --- | --- |
| OG (link cards in social/messengers) | 1200×630 |
| [VK](../../logos/social/vk/) cobertura comunitaria | 1920×768 |
| [YouTube](../../logos/media/youtube/) banner de canal | 2560×1440 (zona segura 1546×423) |

La vista previa de OG es un punto de contacto infravalorado: es lo que la gente ve cuando su enlace es compartido en [Telegram](../../logos/social/telegram/) o [VK](../../logos/social/vk/). Mantenga el logotipo en la zona central segura: los bordes se interponen en diferentes dispositivos.

## Logos en el correo electrónico

Los clientes de correo electrónico son territorio de restricción: el soporte SVG es pobre, por lo que esta es la excepción a "siempre vector".

- Formato: **transparente PNG**.
- Ancho de diseño 120–200 px; el archivo en sí 2× que (240–400 px) para retina.
- Siempre establece el `width` atributo y texto alt: muchos destinatarios tienen imágenes apagadas por defecto y ver el alt en lugar del logotipo.

## Imprimir: un sistema de coordenadas diferente

Imprimir el tamaño utiliza unidades físicas a 300 dpi, no pixels. Tarjeta de negocio, cabeza de carta, señalización — siempre entrega el vector (SVG, EPS, PDF) y la pregunta de tamaño desaparece: escala de vectores a cualquier medio. [la guía de formato del logotipo](../v-kakom-formate-nuzhen-logotip/).

## Un kit completo en 10 minutos

1. Tome el maestro SVG del logotipo y un SVG separado de la marca solo (sin texto).
2. De la marca, exportar 512×512 y 1024×1024 PNG — cubre cada avatar. El mismo 1024×1024 es lo que App Store requiere para un icono de aplicación móvil — reglas y gotchas en [la guía de iconos de la aplicación](../ikonka-prilozheniya/).
3. Desde el logo completo — un PNG de 400 px de ancho para correos electrónicos y documentos.
4. Revise cada versión en fondo claro y oscuro; si la marca desaparece en la oscuridad, necesita una variante de luz.

:::tip La regla del margen
Tienda versiones de raster en 2× qué plataformas requieren. Downscaling toma un segundo; el aumento indeseable es imposible. Mejor aún, almacenar el vector y generar raster a la demanda.
:::

## Su logo en resultados de búsqueda y snippets

Dos casas más para su logotipo que se olvidan:

- **El favicon en resultados de búsqueda** — Yandex y Google muestran el icono del sitio junto al snippet; sin uno, un globo gris toma el asiento. Requisitos y montaje - en [la guía del mar](../kak-sdelat-favicon/).
- **El logo de la organización para motores de búsqueda** - De lo que se ha sacado `Organization` microdata (el `logo` campo) y perfiles de negocio. Recomendaciones: cuadrado-ish, 112×112 mínimo, en una URL estable. Este es el logotipo que se extiende en paneles de conocimiento.
- **OG markup** — las previsualizaciones de enlace se construyen desde `og:image` (1200×630). Sin una imagen explícita de OG, las redes sociales sacan una imagen aleatoria de la página — la ponen deliberadamente, logo en la zona central segura.

## Servir las densidades correctamente: srcset

Si debe utilizar PNG en el marcador (por ejemplo, un logotipo fotográfico), sirva dos densidades a través de `srcset` y dejar que el navegador elija:

```
<img src="/logo-200.png"
     srcset="/logo-200.png 1x, /logo-400.png 2x"
     width="200" height="60" alt="Company logo">
```

SVG no necesita nada de esto: una URL cubre cada densidad, que una vez más argumenta para vectores.

## La lista de verificación del transportista: guardar esto

| Carrier | Archivo | Tamaño |
| --- | --- | --- |
| Encabezado del sitio | SVG | 28–40 px altura en el diseño |
| Favicon | SVG + ICO + PNG | 32/180/192 |
| Avatares sociales | PNG cuadrado | 1024×1024 (marca al 60-80%) |
| OG vista previa | PNG/JPG | 1200×630 |
| Correo electrónico | PNG | 240–400 px de ancho (displayed 120–200) |
| Decks | SVG o PNG | PNG de 800 px de ancho |
| Mensajeros/adhesivos | PNG | 512×512 |
| Imprimir | vector (PDF/EPS/SVG) | cualquier tamaño físico |
| Logotipo estructurado-data | PNG | 112×112+, cuadrado |

Envuelve estos nombres una vez en una carpeta con nombres de cuerda — y "qué tamaño del logotipo necesito para..." deja de ser una pregunta. [la guía de formato del logotipo](../v-kakom-formate-nuzhen-logotip/).

## En resumen

Website — SVG a 28–40 px altura; social — un PNG cuadrado de 512+ px con la marca solamente; email — PNG a doble tamaño; print — vector. Y nunca puso un logotipo horizontal en un avatar circular.

Nuestra [Logotipos](../../logos/) hace que el tamaño sea fácil: cada marca de barcos como SVG y PNG, y el PNG se puede descargar en cualquier tamaño — desde icono a 4K.
