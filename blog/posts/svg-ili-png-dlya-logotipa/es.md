---
title: SVG o PNG para logotipos: qué formato elegir según el uso
description: Cuándo elegir SVG o PNG para un logotipo en sitios web, presentaciones, redes sociales e impresión. Compara los formatos y aprende a convertirlos.
tags: SVG, PNG, Formatos
---
Colocas un logotipo en el encabezado de tu sitio y solo después notas que se ve borroso en el teléfono. También puede pasar lo contrario: el logo se ve nítido, pero pesa dos megabytes y retrasa la carga. Los dos problemas pueden empezar al elegir entre SVG y PNG. En pantalla se parecen, pero guardan la imagen de forma distinta y cada formato sirve para usos diferentes.

:::note Qué archivo entregar
Guarda el original editable. Para una web que acepta SVG, entrega los trazados. Para una aplicación que pide PNG, exporta a las dimensiones de destino.
:::

## Lo que hay dentro del archivo

Para elegir deliberadamente, agarrar una cosa: SVG y PNG almacenan cosas fundamentalmente diferentes. **una instrucción para dibujar**, las otras tiendas **el dibujo ya terminado**. Todo lo demás sigue de esa diferencia.

**SVG** (Gráficos Vector escalables) es un archivo XML de texto con una descripción matemática de formas: coordenadas de puntos, curvas de Bézier, rellenos, trazos. Cuando un navegador o editor abre un SVG, se **computes** los píxeles de nuevo, en ese momento, para el tamaño exacto de la pantalla. Así que una línea se mantiene perfectamente nítida en 16 píxeles o 1600: la instrucción se ejecuta en cualquier escala.

**PNG** (Gráficos de Red portátil) funciona de la manera opuesta. Es raster: la imagen es una rejilla fija de píxeles, cada uno con su color grabado. La cuadrícula se establece una vez, ahorre tiempo, y nunca cambia. Mientras muestre el PNG en su tamaño nativo o menor, todo está afilado. Pero agrandarla más allá del tamaño de la hornada y el software tiene que **inventar** Pixels desaparecidos, adivinando el color entre vecinos. Por lo tanto el "mush" en una buena pantalla: un logotipo de 200 píxeles se extendió a 400, con ninguna parte para obtener los datos perdidos.

De este par, instrucción versus impresión, crecen todas las diferencias prácticas que hacen que la elección sea importante.

## Lo que esto significa en la práctica

Como SVG almacena una instrucción, no pierde nada cuando se escala: cada tamaño se calcula desde cero. Desde PNG almacena una red terminada, sólo puede perder cuando se amplía. Esa es la primera y principal consecuencia, y el resto de la ruta detrás de ella.

Una instrucción describe la forma compactamente: "circle radius 45, fill green" toma unas docenas de bytes, mientras que una red pixel honesta del mismo logotipo pesa muchas veces más. **SVG** El logo es generalmente más ligero que su propio PNG. La instrucción también es editable: color vive en un `fill` valor que puedes cambiar sin tocar la forma (cómo se hace en un par de clics – ver [cómo cambiar el color de un logotipo](../kak-izmenit-cvet-logotipa/)). In **PNG**, el color se hornea en cada pixel, y recolorante significa repainting.

Pero la impresión tiene su propia fuerza que la instrucción no puede coincidir. PNG se entiende por literalmente cualquier programa, desde un antiguo cliente de correo a una suite de oficina, porque el raster vino primero y se convirtió en el denominador común. PNG también almacena honestamente lo que un vector no puede capturar en una fórmula: gradientes fotográficos, sombras, texturas complejas. Donde SVG construiría una contrapción pesada, PNG simplemente registra pixeles terminados.

La forma más limpia de verlo todo a la vez es una mesa: aquí las propiedades simplemente coexisten, por lo que compararlas fila por fila es útil.

| Criterio | SVG | PNG |
| --- | --- | --- |
| Tipo | Vector (formulas) | Raster (pixels) |
| Escalada | Sin pérdida, cualquier tamaño | Desaparecido sólo; arriba significa borrón |
| Tamaño del archivo | Generalmente más pequeño para los logos simples | Más grande, especialmente en alta resolución |
| Recoloración | Cambio `fill` valores | Necesita un editor, repaint pixels |
| Antecedentes transparentes | Sí, nativamente | Sí, a través del canal alfa |
| Soporte en correo electrónico y mensajeros | No siempre es correcto | Por todos lados |
| Edición en [Figma](../../logos/design/figma/)/[Illustrator](../../logos/design/illustrator/) | Lleno: forma, nodos, color | Limitada: una imagen plana, sin objetos separados |
| Animación | Posible (SMIL, CSS) | No, necesita GIF o vídeo |
| Imprenta tienda | No hay límites | Fracasos por encima de la resolución nativa |

La tabla muestra que SVG gana casi todas las filas. Lo que plantea la pregunta lógica: ¿por qué mantener PNG en absoluto si el vector es objetivamente mejor? La respuesta se esconde en una fila que lee "no siempre", que significa apoyo.

## Donde gana SVG

En todas partes un navegador muestra el logotipo, vector se convierte en la opción obvia, por exactamente la razón con la que empezamos. **sitio web** SVG pesa menos y permanece crujiente en cualquier pantalla, Retina incluye: separado `@2x` versiones nunca necesitan cableado. **editores** — [Figma](../../logos/design/figma/), Sketch, [Illustrator](../../logos/design/illustrator/) — vector puede ser separado, recolorado, sus nodos desnudos; para el trabajo de diseño que es todo el punto del formato. **Impreso** no puedes trabajar sin vector: la impresión aumenta la imagen a tamaño de banner, y sólo SVG sobrevive sin perder. Logo **animación** (un suave descoloramiento, una rotación, un cambio de color) vive justo dentro del SVG a través de CSS, sin vídeo separado.

El denominador común es simple: si la imagen es mostrada por un programa que lee la instrucción, déle la instrucción. El problema comienza donde no existe tal programa.

## Donde se necesita PNG

Y no existe en los rincones más conservadores del mundo digital. **Correo electrónico** es el principal: algunos clientes, especialmente los corporativos en [Outlook](../../logos/office/outlook/), no renderice SVG en absoluto, y el receptor ve espacio en blanco en lugar de un logotipo. **Presentaciones** en PowerPoint y Google Slides manejan el vector de golpe o error y pierden algunos efectos. **Redes sociales**, cuando subes un avatar o tapa, todavía demanda raster: la plataforma re-comprime el archivo en su propio formato. Finalmente, **logos complejos de los logos** con gradientes fotorrealistas y texturas globo en SVG hasta que el raster resulte más ligero y seguro.

![Dos tamaños de archivo para un mismo espacio](/assets/blog/svg-ili-png-dlya-logotipa/example.webp "El logotipo ocupa 160 × 40 píxeles CSS. Para una pantalla 2× duplica ambas dimensiones del archivo y conserva el tamaño de presentación.")

También hay un caso técnico donde PNG sigue siendo la única opción. Si el logotipo está incrustado en un **imagen terminada**, diga una tarjeta de vista previa OG para las redes sociales, todo lo que lo rodea ya es más rápido, e insertar un vector no tiene sentido.

Aviso: en todos estos casos tomamos PNG porque el medio ambiente no puede hacer vectores. Esa es la clave para toda la confusión, y también para los errores típicos.

## Tres errores que crecen de un malentendido

Casi todos los problemas de formato se reducen a una cosa: la impresión se utiliza como un maestro, o de la otra manera. Por lo tanto, tres deslizamientos clásicos.

:::warning Cuándo sustituir un PNG en la web
Compara las dimensiones del archivo con el espacio que ocupa en pantalla. Si los bordes se ven borrosos, prueba el SVG original.
:::

:::warning Comprueba si el programa admite SVG
Envía una prueba del correo y abre el mensaje en otro cliente. Si falta el logo, prueba con un PNG y comprueba también el texto alternativo.
:::

:::warning Qué pasa al ampliar un PNG
Si solo tienes una miniatura, pide el original antes de [reconstruir el dibujo en vector](../kak-perevesti-logotip-v-vektor/). Cambiar la extensión no recupera los detalles.
:::

Los tres desaparecen si se tiene en cuenta la jerarquía: SVG es el maestro, PNG se deriva de ella. Y si es así, la conversión debe funcionar de una manera.

## Cómo obtener PNG de SVG, y por qué no el reverso

La dirección correcta va de la instrucción a la impresión. Desde un SVG puedes renderizar un PNG de cualquier tamaño en cualquier momento y permanecer nítida. En nuestro catálogo ambos botones — **SVG** y **PNG** — están listos en cada página del logotipo, por lo que no se necesita conversión manual. Y si necesita un PNG de un tamaño inusual, abra el SVG en [Figma](../../logos/design/figma/) o bien en el navegador y exportar en la resolución necesaria: que le da una imagen afilada hecha para la tarea. Un paseo completo de cinco métodos se sienta en [«Cómo convertir SVG a PNG y volver»](../kak-konvertirovat-svg-v-png/).

El camino inverso, haciendo SVG de PNG, es exactamente el compromiso para evitar. El software no conoce las curvas originales y sólo puede auto-trace los contornos (esto se llama tracing) o ofrecer para redibujar el logotipo a mano. Las primeras ruinas complejo formas, el segundo costo del dinero. Por eso la regla "mantener al maestro en vector" existe: recuperarlo de raster es mucho más barato que generar el RNG. [«Cómo convertir un logotipo en vector»](../kak-perevesti-logotip-v-vektor/).

## Qué hacer cuando el PNG sustituyó al maestro

Un caso separado aparece más a menudo de lo que esperaba: el vector existió pero se perdió. El diseñador entregó el proyecto, se trasladó, y la carpeta de la empresa sólo tiene PNGs para el sitio web. Formalmente el logotipo existe; en la práctica la marca ha perdido su maestro y ahora golpea un techo de resolución con cada nueva tarea.

La cura comienza con la búsqueda, y sólo entonces con el rastreo. Comprobar en orden: el archivo de correo electrónico con el diseñador, la nube de la empresa, el kit de prensa en su propio sitio (el vector fue publicado a menudo allí para los periodistas), y los archivos en la imprenta que produjo las tarjetas de negocio. El vector aparece en uno de esos lugares aproximadamente la mitad del tiempo, y que batirá cualquier rocío en el costo.

## SVG y PNG no son los únicos formatos

En las inmediaciones vive el vector AI, EPS y PDF, utilizado por diseñadores profesionales y tiendas de impresión. También hay el raster JPG, que a diferencia de PNG no puede hacer transparencia y tan apenas se adapta a los logotipos, pero es irreemplazable para las fotos. Cuando cada uno es apropiado y cómo difieren de nuestro par se establece en [«Qué formato debe ser un logotipo»](../v-kakom-formate-nuzhen-logotip/).

## Qué elegir al final

De vuelta a ese logotipo borroso desde el principio. Su problema vino de usar una impresión como maestro: una rejilla de píxeles terminada se estiraba donde se necesitaba una instrucción. Tenga en cuenta esta jerarquía y la elección deja de ser una conjetura. **SVG es el maestro**, de la cual nace un PNG de cualquier tamaño. **PNG es el derivado** para entornos donde el vector no se abre: correo electrónico, presentaciones, algunas redes sociales y logotipos con efectos complejos. En duda, toma SVG: desde él siempre puedes conseguir un PNG, mientras que la carretera de regreso es mucho más costoso.

Cada logotipo en el [Trace Logo catálogo](../../logos/) viene tanto en SVG como en PNG a la vez: master e imprimir en un lugar, libre de descargar.
