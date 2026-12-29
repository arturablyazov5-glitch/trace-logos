---
title: Qué formato de archivo debe ser un logotipo — SVG, PNG, AI, EPS o PDF
description: Una guía completa de formatos de archivo de logotipos — qué pedir de un diseñador, qué utilizar en la web, y qué enviar a imprimir. Tabla de comparación incluida.
tags: Formatos, Logos, SVG
---
Un diseñador le envía el logotipo como un solo archivo JPG — y un mes después descubre que no se puede ampliar para una banner, colocado en un fondo de color, o enviado a una imprenta. ¿Te suena familiar? Es el error más común al encargar un logotipo. Vamos a romper cada formato, lo que cada uno es, y lo que debe ser en su carpeta de conjuntos de marca.

:::note TL;DR
Un logotipo debe existir en al menos dos formas: **vector** (SVG, AI o EPS) — el archivo maestro todo lo demás está hecho de, y **Raster** (PNG con fondo transparente) para tareas cotidianas. Si todo lo que tienes es un JPG, no tienes un logotipo, tienes una fotografía de uno.
:::

## Vector vs raster

Todo se divide en dos grupos, y esto importa más que la extensión de archivo.

**Formatos vectoriales** (SVG, AI, EPS, PDF) almacenan descripciones matemáticas de formas: "un círculo de radio 50 lleno de #21A038". Escalar a tamaño de la valija — los bordes se mantienen perfectamente nítidas.

**Formatos de mapas** (PNG, JPG, WebP) almacena una cuadrícula de píxeles con una resolución fija. Un 500×500 PNG se extendió a una cartulina gira a mush.

Comparamos los dos formatos web principales en detalle en [SVG o PNG para un logotipo](../svg-ili-png-dlya-logotipa/) — aquí vemos la alineación completa. ¿Nuevo para el vector vs raster en general? [vector vs gráficos de raster: la diferencia en términos simples](../vektor-i-rastr-raznica/).

## Formato por formato

### SVG — el formato principal para la web

Vector, se abre en cualquier navegador, pesa kilobytes, escalas sin pérdida, y los colores se pueden editar directamente en el código. Para sitios web, aplicaciones, presentaciones y [Figma](../../logos/design/figma/) Es la primera opción. Los únicos lugares que no le gustan SVG son viejas tiendas de impresión y algunos mercados que aceptan raster sólo.

### PNG - el caballo de trabajo

Rastreo con soporte transparente en el fondo. Irreemplazable donde los vectores no pueden ir: redes sociales, mercados, documentos de Word, correos electrónicos. Mantenga un PNG grande (1000+ px en el lado largo) — siempre puede escalar, nunca subir.

### JPG – casi nunca

JPG no tiene transparencia: el logotipo vive dentro de un rectángulo blanco para siempre. También comprime con pérdida, dejando artefactos sucios alrededor de bordes afilados. El único caso en el que JPG está bien es una foto que sucede con contener un logotipo. Para la ruptura completa, vea [PNG o JPG: que elegir](../png-ili-jpg-chto-luchshe/).

### AI — fuente Adobe Illustrator

[Illustrator](../../logos/design/illustrator/)'s formato nativo, el "archivo madre" el diseñador exporta todo lo demás. [Illustrator](../../logos/design/illustrator/), por lo que es para almacenamiento, no uso diario. Siempre lo solicite y lo mantenga seguro.

### EPS — vector para tiendas de impresión

Un antiguo formato de intercambio de vectores que imprimen tiendas y productores de merch todavía solicitan porque casi cualquier software profesional lo abre. Desactualizado por sí mismo, pero útil para tener en el kit.

### PDF - el correo universal

Un PDF puede contener datos vectoriales verdaderos, lo que lo hace tan bueno como EPS. Se abre en cualquier dispositivo: un cliente puede verlo, una imprenta puede extraer las curvas. Simplemente verifique que hay un vector real dentro, no un bitmap incrustado.

### WebP y AVIF - no para logotipos

Formatos de mapa moderno para fotos en sitios web. Los logotipos no pertenecen allí: SVG es más ligero y más agudo.

## Cuadro de comparación

| Formato | Tipo | Transparencia | Uso para |
| --- | --- | --- | --- |
| SVG | vector | ✅ | web, aplicaciones, [Figma](../../logos/design/figma/), cubiertas |
| PNG | Raster | ✅ | social, documentos, mercados |
| JPG | Raster | ⛔ | casi nunca |
| AI | vector | ✅ | master file, futuras ediciones |
| EPS | vector | ✅ | Imprenta, merch |
| PDF | vector/rastre | ✅ | compartir con los proveedores, imprimir |

## Lo que deberías tener en la mano

:::success El kit de logotipo mínimo
- **SVG** — la versión primaria para todo lo digital.
- **Transparent PNG** — grandes (1000+ px), más copias pre-size si es necesario.
- **AI o EPS** — el archivo fuente para futuras ediciones e impresión.
- **Versiones de fondo oscuro y ligero** — al menos una variante monocroma blanca.
:::

:::warning Banderas rojas al aceptar el trabajo
- El diseñador ofrece sólo PNG/JPG — pide el vector; existe si el logotipo se dibuja honestamente.
- El "vector" abre y contiene una imagen incrustada, es un mapa de bits o un engaño simple.
- El logotipo existe sólo en color en blanco — solicite versiones de fondo oscuro ahora; más tarde cuesta extra.
:::

## FAQ

**¿Puede un PNG convertirse a SVG?** El rastreo automático funciona de forma tolerable sólo en simples marcas de un color. Los logos complejos tienen que ser redoblados a mano — un servicio normal y estándar.

**¿Por qué el sitio de una marca ofrece sólo PNG?** Los kits de prensa se estancan. Busque una sección de marca-ajustes / guidelines de marca — las grandes empresas suelen publicar vectores allí.

**¿Qué formato para imprimir?** Las tiendas de impresión quieren vector (EPS o PDF) con colores CMYK o Pantone. Un archivo de pantalla RGB puede cambiar de color en papel.

**¿Cómo difiere SVG de AI si ambos son vectores?** SVG es un estándar web abierto: navegadores, cada editor e incluso un editor de texto plano lo entienden. AI es el formato propietario de Adobe con capas, tableros de arte y efectos que SVG no tiene. La regla práctica: AI es para el trabajo del diseñador, SVG es para el uso de todos los demás.

**Todo lo que tengo es un archivo .cdr — ¿ahora qué?** Es CorelDRAW, popular entre las tiendas de impresión y agencias de anuncios. Difícil de abrir sin Corel: Inkscape importa parcialmente .cdr, pero el camino confiable es pedir al autor para una exportación de PDF o SVG — Corel hace ambos nativos.

**¿Es un PDF hecho de Word un vector?** Depende del contenido: si el logotipo se coloca en el documento como PNG/JPG, se mantiene raster dentro del PDF. Vector PDF sólo viene de una fuente vectorial.

## Organizar sus archivos de logotipo

Los archivos aman perderse en los hilos de correo electrónico y mensajeros, así que orden de una vez:

1. **Una carpeta de nube** — "Brand/Logo" con un enlace de acciones para los contratistas.
2. **Nombres de archivos Sane:** `logo-primary.svg`, `logo-mono-white.svg`, `logo-1000px.png` - No `final_v2_new(1).png`. A partir de ahora te lo agradecerás.
3. **Un README.txt** con dos líneas: los colores (códigos HEX) y la tipografía utilizada. Esa micro-guidelina responde al 90% de las preguntas del contratista.
4. **El archivo maestro se queda en casa.** No envíes la AI/EPS a trabajar con — envía copias SVG/PNG; trata al maestro como un documento original.

La configuración lleva media hora y ahorra semanas: cada "tenemos un logotipo pero nadie sabe dónde está el vector" es una historia sobre una carpeta perdida.

## Revisando un archivo que te han enviado

Una lista de verificación de aceptación rápida para los no diseñadores:

- **Abra el SVG en un navegador y haga un zoom al 800%** - los bordes deben permanecer perfectos. El desbloqueo significa raster dentro, no vector.
- **Abra el SVG en un editor de texto** - Deberías ver `<path>`, `<circle>`, `<rect>` Una gigante `<image>` La etiqueta es un PNG disfrazado.
- **Ver el PNG en un fondo oscuro** — esto verifica tanto la transparencia como la existencia de una versión ligera.
- **Compare los colores contra el mockup** — un archivo re-salvado a través de varios programas puede haber derivado.

Cinco minutos de comprobación en los tiempos de entrega descubriendo "el vector nunca existió" un año después cuando el diseñador ya no responde.

## En resumen

Vector es la fuente de la verdad; el raster es un consumible. Almacene el maestro AI/EPS, trabaje con SVG, genere PNGs según sea necesario y nunca acepte un logotipo entregado como un solo JPG.

Por cierto, cada marca en nuestra [Logotipos](../../logos/) está disponible tanto en SVG como en PNG — versiones oficiales y no distorsionadas que puede descargar de forma gratuita o copiar en un solo clic.
