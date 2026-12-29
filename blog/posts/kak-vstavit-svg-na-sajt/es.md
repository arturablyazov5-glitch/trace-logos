---
title: Cómo insertar SVG en un sitio web — img, Inline, Background y qué elegir
description: Cuatro maneras de poner SVG en HTML y CSS — la etiqueta img, código inline, imagen de fondo y precios de uso. Pros, cons, notas de seguridad y ejemplos de código.
tags: SVG, Desarrollo web, Sitios web
---
Hay cuatro maneras diferentes de poner un SVG en un sitio web, y no son intercambiables: uno le da caching, otro control de color CSS, un tercero ahorra solicitudes. La elección afecta la velocidad, flexibilidad e incluso seguridad. Vamos a pasar por cada uno con código y una lista honesta de compensaciones.

:::note TL;DR
**Logos e imágenes** — `<img src="logo.svg">`: simple, encaje, seguro. **Iconos que cambian de color** (aficionados, modo oscuro) - inline `<svg>` en el HTML. **Decoración y fondos** — CSS `background-image`. **`<use>` sprites** — cuando tienes muchos iconos repetidos.
:::

## Método 1. La etiqueta img - el predeterminado

```
<img src="/images/logo.svg" alt="Company logo" width="140" height="40">
```

Se comporta como cualquier imagen: caché por el navegador, cargas perezosas con `loading="lazy"`, mantiene el apoyo HTML.

**Pros:** caching, simplicidad, seguridad — scripts dentro del SVG no funcionan en este modo.

**Cons:** no hay acceso a los internos de CSS. No se puede recolorar el logotipo en el audífono con `fill` — los estilos de página no llegan dentro `<img>`.

:::tip Siempre configurado ancho y altura
Sin dimensiones explícitas algunos navegadores miden el SVG sólo después de que carga — y el diseño salta. `width`/`height` reserve el espacio en primera línea y el cambio de diseño de la eliminación (los CLS de Core Web Vitals).
:::

## Método 2. Inline SVG - control completo

```
<button class="btn">
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
    <path d="M12 2L2 22h20L12 2z" fill="currentColor"/>
  </svg>
  Send
</button>
```

**Pros:** control completo CSS/JS — color, animación, transiciones de arrastre. La palabra mágica `fill="currentColor"` hace que el icono hereda el color del texto: botones cambios de color — icono sigue, modo oscuro incluido, automáticamente. Zero solicitudes de red.

**Cons:** no caching (se envía con cada página), bloats HTML, e iconos repetidos se copian-pasted alrededor.

**Elige para:** Iconos de interfaz de usuario que cambian el color por estado, y elementos por encima de los múltiples que no pueden esperar a una solicitud.

## Método 3. Imágen de fondo CSS - para la decoración

```
.hero {
  background-image: url('/images/pattern.svg');
  background-size: cover;
}
```

**Pros:** encaje, decoración separada del contenido, `background-repeat` y amigos trabajan.

**Cons:** no recolorante (workaround: pintar iconos de un color a través de `mask-image` + `background-color`); invisible para los lectores de pantalla - tan sólo decoración, nunca significado.

## Método 4. SVG sprite con uso - para muchos iconos

Todos los iconos viven en un archivo sprite, referenciado por id:

```
<svg class="icon"><use href="/sprite.svg#icon-search"/></svg>
```

**Pros:** una solicitud para todos los iconos, caché, `currentColor` funciona.

**Cons:** requiere construir el sprite (generalmente automatizado), y la carga per-icon perezosa es torpe.

**Elige para:** sistemas de diseño e interfaces con docenas de iconos repetidos.

## Cuadro sinóptico

| | img | inline | de antecedentes | sprite |
| --- | --- | --- | --- | --- |
| Caché | ✅ | ⛔ | ✅ | ✅ |
| CSS recoloring | ⛔ | ✅ | ⛔ | ✅ |
| Accesibilidad (alt) | ✅ | ✅ | ⛔ | ✅ |
| Mantiene el mago HTML | ✅ | ⛔ | ✅ | ✅ |
| Uso típico | Logotipo | Iconos de interfaz | Decoración | Muchos iconos de interfaz |

## Seguridad: por qué no debe inline a terceros SVG

SVG es XML, y puede llevar `<script>`, manipuladores de eventos y referencias externas. `<img>` y `background` el navegador ignora todo esto — pero **inlining ejecuta scripts** con los privilegios completos de tu página.

:::danger La regla
Inline sólo SVGs que controla: su propia o de una fuente de confianza, se ejecuta a través de un optimizador (SVGO scripts de tiras). `<img>` sólo, servido de un dominio separado.
:::

## FAQ

**¿Necesito un retroceso de PNG?** No. Cada navegador que se encuentra en 2026 soporta SVG. Los inconvenientes IE son arqueología.

**¿Por qué mi inline SVG es enorme en la página?** Probablemente le falta un `viewBox` o lleva codificado gigante `width`/`height`. Asegúrese `viewBox` existe y el tamaño se hace en CSS.

**¿Cómo animar a SVG?** Inline it and use regular CSS animaciones en caminos y grupos. Para trabajos complejos — GSAP o Lottie (qué animación de logotipo es incluso para — [por separado](../animirovannyj-logotip/)).

**¿Funciona la carga perezosa para SVG?** Para `<img>` - Sí, claro. `loading="lazy"`. Inline SVG barcos con el HTML y no puede ser perezoso - un argumento más contra inlinizar todo.

**¿Puede SVG ser un cursor o un favicon?** Favicon — sí, a través de `<link rel="icon" type="image/svg+xml">` ([el artículo favicon](../kak-sdelat-favicon/)). Cursor - formalmente posible (`cursor: url(icon.svg)`Pero es más seguro.

## Accesibilidad: los tres atributos que todo el mundo olvida

Un SVG debe tener sentido para los lectores de pantalla, no sólo los ojos:

- **Una imagen significativa** (logo, ilustración): `<img>` - una normalidad `alt`; en línea SVG `role="img"` más un `<title>` como primer niño:

```
<svg role="img" viewBox="0 0 100 100">
  <title>Company logo</title>
  ...
</svg>
```

- **Un icono decorativo** al lado del texto (el icono dentro de un botón "Enviar"): lo contrario: ocultarlo con `aria-hidden="true"`, o el lector anuncia tanto el texto como el icono.
- **Un SVG interactivo** (un botón de sólo icono): `aria-label` en el botón en sí, `aria-hidden` en el SVG dentro.

Tres líneas de código que separan un sitio ordenado de uno donde un usuario ciego escucha "gráfico gráfico" en lugar de navegación.

## Rendimiento: lo que cada método cuesta, en números

Tome una página típica con un logotipo y 20 iconos:

- **Todo en línea:** +30–60 KB en cada documento HTML; iconos nunca caché en las páginas. En un sitio de 100 páginas el usuario descarga los iconos 100 veces.
- **Todo a través de la ing:** 21 solicitudes en primera visita, luego caché. Pero 20 solicitudes en primera línea es una pausa visible en las redes lentas (HTTP/2 suaviza, no cancela).
- **Sprite + logo inline:** 1 solicitud de caché para todos los iconos, el logotipo se convierte instantáneamente con cero solicitudes. Generalmente el óptimo.

Dos multiplicadores para cualquier método: ejecutar el SVG a través de un optimizador (30–70% de descuento) [Optimización SVG](../kak-optimizirovat-svg/)) y confirmar el servidor gzips/brotlis SVG — texto comprime 3–5×.

## La queja clásica: el logo SVG "jumps" en carga

La página renderiza, el logotipo aparece en un ritmo más tarde, cambiando el encabezado. Causas y curas:

1. **No hay ancho/altura en el img** — el navegador no conoce el tamaño hasta la carga.
2. **El SVG carga desde un fondo CSS** después de la persiana de estilo - para un uso de logotipo de encabezado `<img>` o inline.
3. **El logo depende de una fuente web** (No se ha esbozado el texto SVG) — esbozo del texto.

Para arriba-el-pleto también hay el patrón de "inline crítica": el logotipo de encabezado inline (instant), todo lo demás como archivos en caché.

## En resumen

`<img>` para logotipos e imágenes, inline para iconos recolorables, fondo para decoración, sprites para iconos en granel. Y nunca inline SVG de fuentes no confiadas.

Cada SVG en nuestro [Logotipos](../../logos/) es vector limpio sin scripts o chatarra: descargar el archivo para `<img>` o copiar el marcador directamente a su portapapeles con un botón.
