---
title: Favicons en 2026 — Formatos, Tamaños y el HTML derecho
description: Que archivos favicon que realmente necesita en 2026 — SVG, ICO, PNG y Apple-touch-icon. Un conjunto mínimo de 4 archivos, listo para pasar HTML y errores comunes.
tags: Favicon, Sitios web, SVG
---
Abra un Yandex o [Google](../../logos/search/google/) resultados página para cualquier consulta y mirar el borde izquierdo de los resultados. Además de cada enlace se sienta un pequeño icono del sitio, y donde se pierde el motor de búsqueda dibuja un globo gris. Los usuarios deciden qué hacer en parte por esa imagen — lo que significa que un favicón hace su trabajo real fuera de la pestaña del navegador, donde la gente apenas lo nota, y dentro del lugar más competitivo en Internet. De eso sigue tanto su exigencia (legibilidad a 16 pix respuestas)

:::note TL;DR
El mínimo moderno: **favicon.ico** (32×32, para los navegadores antiguos y las solicitudes por defecto), **favicon.svg** (escalas en cualquier lugar y soporta el modo oscuro), **apple‐touch‐icon.png** (180×180, para iPhone y iPad) y un **192×192 PNG** para Android. Los otros 26 archivos de guías de década no sirven ningún propósito.
:::

## Donde funciona un favicón

Tres escenarios de visualización difieren en el costo de equivocarse, así que comienza con el más caro.

**Resultados de búsqueda.** Yandex y [Google](../../logos/search/google/) colocar el icono junto al snippet, y en el móvil junto a cada resultado. Espacio en blanco allí cuesta clics en la misma posición de clasificación.

**pestañas de navegador.** Con veinte pestañas abiertas, los títulos se contraen a dos letras y los usuarios encuentran la página que quieren por su icono.

**Marcas y la pantalla de inicio del teléfono.** Un sitio guardado en la pantalla de inicio obtiene su icono — o un marcador de posición del sistema si nunca se preparó uno.

Los tres muestran el icono entre 16 y 180 píxeles. Un único archivo vector cubre toda esa gama, que es exactamente por qué el conjunto de treinta ficheros dejó de ser necesario.

## El conjunto de archivos mínimo

| Archivo | Tamaño | Por quien |
| --- | --- | --- |
| favicon.ico | 32×32 | navegadores antiguos, el predeterminado `/favicon.ico` solicitud |
| favicon.svg | vector | navegadores modernos, modo oscuro |
| apple‐touch‐icon.png | 180×180 | iPhone/iPad, "Añadir a la pantalla de inicio" |
| icono‐192.png | 192×192 | Android, PWA manifest |

Tres líneas las conectan:

```
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
```

Todavía poner favicon.ico en la raíz del sitio incluso cuando está conectado a través `<link>`: navegadores, bots de búsqueda y lectores de RSS ir a `/favicon.ico` directamente, pasando la marcación.

ICO se queda en el set por razones históricas: el formato puede contener varios tamaños dentro de un archivo, y en un punto sólo Internet Explorer leerlo. Empaquetar toda la gama 16-a-256 en no sirve ningún propósito hoy: un navegador moderno toma el SVG, mientras que una sola imagen de 32×32 sigue siendo el retroceso para cualquier cosa que salta el marcador. Los generadores Favicon todavía ofrecen un ICO multi-size de inertia, y no desextraercia.

## Qué puede hacer un favicón SVG

Vector ganó su lugar en este set a través de dos habilidades falta de raster.

El primero es un archivo por cada tamaño: el navegador lo hace a 16 o 512 píxeles, y copias separadas por tamaño se vuelven innecesarias. El segundo está reaccionando al modo oscuro, porque una consulta de medios funciona justo dentro del archivo:

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <style>
    path { fill: #000; }
    @media (prefers-color-scheme: dark) {
      path { fill: #fff; }
    }
  </style>
  <path d="..."/>
</svg>
```

Una marca negra en una pestaña de tema ligero, una blanca en la oscuridad, un archivo para ambos casos. PNG no puede tirar de ese truco, así que las copias de mapa permanecen sólo donde el vector todavía no se lee: navegadores antiguos, iOS y Android.

## Cómo hacer un favicon de un logotipo

Los archivos generan automáticamente, pero la fuente tiene que ser preparada a mano, y los cuatro pasos sirven a ese tamaño de 16 píxeles:

1. **Tome la marca y deje el logotipo completo a un lado.** La parte de texto se convierte en un lodo gris a 16 píxeles. Lo que entra en un favicón es un icono: una letra, un símbolo, una marca simplificada. [Sber](../../logos/bank/sber/)"s pestaña muestra el cheque en un círculo; la palabra "[Sber](../../logos/bank/sber/)" nunca encajaría allí.
2. **Simplificar.** Dejar los detalles finos, líneas delgadas y gradientes de tres colores. El cheque toma un segundo: encoger el icono a 16×16 y ver si todavía es reconocible.
3. **Construir una composición cuadrada.** Un favicón es cuadrado, y un logotipo horizontal se comprime en una tira dentro de ella. La marca debe llenar casi toda la plaza con márgenes pequeños.
4. **Exportar el set.** De la fuente SVG producen el ICO (32×32) y dos PNG (180 y 192). [Figma](../../logos/design/figma/) o la línea de comandos maneja esto.

:::tip Sobre esquinas redondeadas
iOS redondea las esquinas de la manzana-touch‐icon en sí, por lo que no hay necesidad de hacerlo usted mismo. Necesita un fondo opaco, aunque: iOS llena áreas transparentes con negro, y el icono sale inesperadamente mutilado.
:::

## ¿Qué motores de búsqueda no perdonarán

Como el trabajo principal del icono sucede en los resultados, Yandex y [Google](../../logos/search/google/) tienen sus propios requisitos para ello, y difieren:

- **[Google](../../logos/search/google/)** toma un icono por dominio, pide un tamaño que es un múltiplo de 48 píxeles (48, 96, 144) o SVG, y puede ocultar un icono que estime inadecuado, por ejemplo uno con contenido minúsculo inelegible. Refresca en los resultados cuando la página está removida.
- **Yandex** soporta SVG y grandes PNGs. En el móvil el icono se sienta junto a cada resultado, por lo que su contribución a click-through es más visible aquí. Usted puede acelerar el refresco con un recrudecimiento en Webmaster.
- **Ambos sistemas** filtrar los iconos vacíos y blancos (se fusionan con el fondo de resultados), los marcadores de posición CMS predeterminados (un stock WordPress favicon instantáneamente indica un sitio sin tocar) e imágenes no relacionadas con el tema.

Planifique la ventana de refrescos con antelación. Google redibuja el icono después de recrudecer la página, que tarda de varios días a un par de semanas en un pequeño sitio; Yandex funciona en su propio horario, y la única manera de darse prisa es un recrudecimiento en Webmaster. Así que el icono se cambia junto con la versión del sitio, de modo que el nuevo ya está en resultados por el tiempo que el tráfico crece.

Por lo tanto, la conclusión práctica: un favicón pertenece al kit de herramientas SEO junto con el título y descripción del snippet, un sitio con un icono reconocible recoge más clics en la misma posición.

## Errores comunes

:::danger ¿Qué no hacer?
- **Un logotipo completo y detallado** - se convierte en ruido a 16 píxeles.
- **Treinta archivos por guía 2015** — fichas de msapplication e iconos para dispositivos de larga data arrancan la raíz del sitio y `<head>`.
- **No `/favicon.ico` en la raíz** — algunos bots y servicios nunca leen `<link>` etiquetas.
- **Un solo 16×16 PNG para todo** — te mush en pantallas retinas y en marcadores, mientras que los motores de búsqueda prefieren iconos más grandes.
:::

## Iconos para PWA: manifest.json

Si el sitio se instala en la pantalla de inicio como una aplicación, el navegador busca iconos en el manifiesto y salta `<link>` tags:

```
{
  "icons": [
    { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "/icon-maskable.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```

La entrada clave aquí es la **icono máscara**: Android lo cultiva a la forma de lanzador (círculo, cuadrado redondeado), por lo que la marca debe sentarse en la zona central segura (alrededor del 80% del diámetro) mientras que el fondo llena todo el lienzo. La lógica coincide con los iconos adaptables para las aplicaciones nativas, cubiertos en el artículo [en los iconos de la aplicación](../ikonka-prilozheniya/). Puedes probar tu icono enmascarable en máscara.app.

## Cómo confirmarlo todo funciona

1. Abra el sitio en incognito: el caché del favicón es terco, y un refresco de página simple no cambiará el icono.
2. Solicitud `https://your-site/favicon.ico` directamente — la dirección debe servir un archivo, mientras que un 404 significa que nunca fue colocado en la raíz.
3. Cambiar el sistema a la apariencia oscura y mirar la pestaña: una marca negra sin ninguna consulta mediática se fusiona en el cromo del navegador oscuro, y en un fondo claro que el error permanece invisible.
4. Añadir el sitio a una pantalla de inicio del iPhone y ver el apple‐touch‐icon en acción.
5. Mantenga el control de los resultados de búsqueda: los motores re-comparar iconos en su propio horario, de varios días a un par de semanas.

## Cuestiones comunes

**¿Puede animarse un favicón?** Algunos navegadores soportan los favicones GIF, pero una pestaña parpadeante es irritante y los motores de búsqueda ignoran la animación. Hay un caso legítimo - intercambiar el favicon de JS a la señalización de estado: notificaciones sin leer, una llamada en curso.

**¿Por qué no la actualización del favicon para los visitantes?** El caché de favicon sobrevive un caché de navegador ordinario claro.`favicon-v2.svg`) y actualizar los caminos en `<link>` - que lo aclara para todos de inmediato.

**¿Los subdominios necesitan su propio favicón?** Sí: blog.site.ru y app.site.ru son sitios separados para un navegador y un motor de búsqueda. Sin sus propios iconos obtienen globos.

**¿Es obligatorio un favicon SVG?** El sitio funciona sin uno: un ICO más un par de PNG cubren cada navegador. SVG guarda archivos y reacciona al modo oscuro, por lo que se añade cuando una marca vectorial ya existe. Un logotipo que existe sólo como raster no vale la pena vectorizar para el favicon solo: 32×32 y 180×180 hacen el trabajo.

**¿Y si la marca de marca es ilegible en 16 píxeles?** Haga una versión simplificada separada para el favicon: una sola letra, un fragmento de la marca, o una forma simple en el color de la marca. Muchas marcas hacen exactamente esto, y su favicon difiere del logotipo completo.

## La línea inferior

Un favicon vive en resultados de búsqueda con competidores justo al lado de él, por lo que su único requisito real es reconocibilidad a 16 píxeles; todo lo demás sigue. Ese requisito forma la fuente (la marca sola, dibujada grande y libre de fino detalle), y las habilidades de SVG acortar la lista de archivos a ico, svg y dos pngs más tres líneas en `<head>`.

Todo comienza con una marca vectorial: si ya tienes el SVG del logotipo, el favicon se reúne en diez minutos. Vectores para casi cualquier marca conocida se sienta en nuestra [Logotipos](../../logos/) — descargar el SVG, simplificarlo a la marca y montar el conjunto. Y para un proyecto de mascotas que sólo necesita un símbolo, mirar en el [emoji catálogo](../../emoji/).
