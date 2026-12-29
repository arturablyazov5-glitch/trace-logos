---
title: Cómo abrir y editar un archivo SVG en cualquier dispositivo
description: Cómo ver y editar archivos SVG en Windows, macOS y dispositivos móviles con el navegador, Figma o Inkscape.
tags: SVG, Herramientas, ¿Cómo?
---
Descargas un logotipo y, al abrirlo, aparece un editor lleno de código. También puede que el sistema te pregunte con qué aplicación quieres abrirlo. Son dos comportamientos normales: **un SVG guarda una imagen como texto**. La aplicación adecuada depende de si quieres ver el dibujo o editar el archivo.

:::note TL;DR
**Sólo mira.** — arrastrar el SVG a cualquier navegador: [Chrome](../../logos/search/chrome/), [Safari](../../logos/search/safari/), [Yandex Browser](../../logos/search/yandexbrowser/). **Edita.** — [Figma](../../logos/design/figma/) (gratis, en-browser), Inkscape (gratuito, offline) o [Illustrator](../../logos/design/illustrator/). **Abierto como texto** — no una ruptura: un SVG es texto; el sistema acaba de atar la extensión a un editor de texto.
:::

## ¿Por qué SVG abre "como código"

Empecemos con esa pared de código, ya que asusta a la gente más. Un SVG es un documento XML: dentro están `<svg>`, `<path>`, `<circle>` etiquetas con coordenadas de forma. Un navegador lee estas etiquetas y dibuja una imagen; un editor de texto honestamente los muestra como texto, porque a él, eso es lo que son. Tampoco está mal; el sistema acaba de enviar el archivo al programa incorrecto en doble clic.

Por lo tanto, la solución, sin ninguna "conversión": haga clic con el botón derecho en el archivo → "Abrir con" → elegir un navegador → comprobar "Siempre abierto con esta aplicación." El archivo no cambia por un solo byte — sólo el programa que el sistema lo muestra en sí. Y ahora que está claro que nada está roto, vamos a dividir las dos tareas.

## Primera tarea: sólo lo vea

Si sólo necesita ver el logotipo, el espectador más universal ya está en su dispositivo — el navegador.

Arrastre el archivo en un [Chrome](../../logos/search/chrome/), [Safari](../../logos/search/safari/), [Firefox](../../logos/search/firefox/) o [Yandex Browser](../../logos/search/yandexbrowser/) ventana — la imagen aparece instantáneamente, y la rueda del ratón la acerca sin pérdida de agudeza (todo el punto de vector). Funciona lo mismo en cualquier sistema, por lo que lo que sigue son sólo atajos per-platform más rápido que arrastrar.

- **[Windows](../../logos/tech/windows/) 10/11.** El explorador no siempre muestra las miniaturas SVG — depende de las extensiones instaladas. Si no hay ninguna, el navegador es más seguro; o instala una extensión de miniatura gratuita desde la tienda Microsoft, y una carpeta de iconos se hace visible sin abrir cada archivo.
- **macOS.** Más fácil aquí: espacio de prensa en el archivo [Finder](../../logos/system/finder/) — Quick Look muestra el SVG fuera de la caja. [Preview](../../logos/design/preview/) también lo abre, pero sólo para ver: ahorra que convierte el vector en raster.
- **Teléfono.** Tanto iOS como Android abren SVG en el navegador incorporado — envía el archivo a ti mismo en un mensajero y grifíelo. No se necesita ninguna aplicación separada.

Para un solo archivo no tienes que dejar esta página —deslúdelo a la casilla de abajo. Todo funciona en tu navegador: el archivo nunca se carga, y de inmediato ves sus dimensiones, su código fuente y lo que sea que está mal con él.

:::widget svg-viewer
:::

:::widget ad-rtb-12
:::

El interruptor "Image / Code" es la parte más importante: una prensa convierte el mismo archivo de un logotipo en marcado y espalda. Esa es la naturaleza dual que hace que un SVG abra como una imagen un momento y como una pared de código el siguiente. Y las notas bajo la respuesta de vista previa la pregunta de este artículo entero es sobre: si el archivo no abrió, o mira hacia fuera, dicen exactamente por qué.

Ver cubre una buena mitad de los casos. Pero si el logotipo necesita recoloración, agachado o una solución de forma, el navegador no es suficiente — y aquí la segunda mitad de la naturaleza dual de SVG entra.

## Segunda tarea: editarlo

Como un SVG es también texto que describe formas, puede ser cambiado. La herramienta depende de lo profundo que vaya.

### Figma — libre y sin instalación

Para el 90% de las tareas de logotipo [Figma](../../logos/design/figma/) es bastante: funciona en el navegador y es libre para uso personal. Arrastre el SVG sobre el lienzo — aterriza como un vector totalmente editable: recolor, reshape, eliminar elementos, exportar de nuevo a SVG o PNG. Un punto de entrada razonable para cualquiera que sólo necesita arreglar el logotipo de alguien más sin habilidades de diseño.

### Inkscape — un editor sin conexión

Cuando usted necesita un editor de escritorio sin internet, hay Inkscape ([Windows](../../logos/tech/windows/), macOS, Linux) — un editor vectorial de código abierto. SVG es su formato nativo, con el soporte más completo de todos: trazado de mapas, trabajo de nodo fino, reemplazo de color en todo el archivo. [Figma](../../logos/design/figma/)Es, pero en la capacidad rivaliza con paquetes pagados.

### Adobe Illustrator — el estándar profesional

Si ya lo has hecho [Illustrator](../../logos/design/illustrator/), no instalar nada extra - abre y salva SVG. Un matiz para recordar: con una llanura "salvar como," [Illustrator](../../logos/design/illustrator/) añade datos de servicio y abre el archivo. Para la web, ahorre a través de "Export As" con "Minify" comprobado: obtendrá un SVG limpio y ligero.

### Un editor de texto — sí, en realidad

Y como un SVG es literalmente texto, las pequeñas ediciones son más rápidas en el código, sin editor de gráficos en absoluto. `fill="#FF0000"` y reemplazar el valor. Cambiar el tamaño - tweak `width` y `height` (o eliminar ambos: entonces el tamaño de la disposición del sitio controla el tamaño a través de CSS, mientras `viewBox` VS Code con un plugin de vista previa lo hace cómodo: código a la izquierda, una actualización de imagen en vivo a la derecha.

Así que no sostienes todo esto en tu cabeza, aquí está todo el tenedor en una mesa, por tarea:

| Tareas | Herramienta | Precio |
| --- | --- | --- |
| Ver | cualquier navegador | gratis |
| Recolor, pinza | [Figma](../../logos/design/figma/) | gratis |
| Edición seria en línea | Inkscape | gratis |
| Trabajo profesional | [Illustrator](../../logos/design/illustrator/) | suscripción |
| Edición de una línea | editor de texto | gratis |

Observe lo que falta de la mesa y eso no es un accidente.

:::warning Qué NO abrir SVG con
- **Pintura y la "Fotos" predeterminada** - o no lo abrirá o se rasterizará a salvo, matando el vector.
- **[Photoshop](../../logos/design/photoshop/)** — lo abre pero inmediatamente lo convierte en un raster: es un editor de raster, vector no sobrevive allí.
- **Word y PowerPoint** — puede insertar un SVG en un documento, pero no editar el vector dentro.
La lógica es una: cualquier cosa que convierte las formas en píxeles en ahorro destruye la propiedad principal del formato.
:::

:::widget ad-rtb-13
:::

## Cuestiones comunes

La naturaleza dual de SVG genera un par de preguntas recurrentes, vamos a resolverlas para que no lo adivines.

**¿Por qué un cuadrado negro en lugar de una imagen?** Lo más probable es que las formas no tengan conjunto de relleno y el renderizador utilizado negro por defecto, o el archivo utiliza variables CSS sólo el sitio de origen entiende. [Figma](../../logos/design/figma/) — muestra la estructura de capa y los colores reales.

**¿Está seguro SVG?** De una fuente de confianza — sí. Pero técnicamente un SVG puede contener scripts, por lo que el SVG de otra persona de un lugar al azar no debe ser inlineado en su sitio — más en el artículo sobre [incrustando SVG en un sitio web](../kak-vstavit-svg-na-sajt/).

**¿Cómo abrir SVG en Word o PowerPoint?** Inserciones de oficina modernas SVG directamente: Insertar → Fotos → elegir el archivo; las operaciones básicas siguen (tamaño, rotación, cambio de color). Las versiones anteriores a 2016 no entienden SVG — convert a PNG para ellos.

**Un SVG de Internet no abrirá nada.** Compruebe que el archivo en sí descargado: una página HTML a menudo guarda en su lugar ("Guardar enlace como" a veces guarda la página). Abrirlo en un editor de texto: si comienza con `<!DOCTYPE html>`, es una página - buscar la dirección `.svg` enlace.

## Es seguro abrir el SVG de otra persona

Una pregunta viene antes de la elección del programa: es seguro abrir un archivo que alguien le envió. La naturaleza dual del formato funciona contra el usuario aquí, porque un archivo de texto puede llevar código ejecutable. `<script>` etiquetas y manipuladores de eventos dentro, y un navegador los ejecutará.

En la práctica el riesgo se divide en dos. Abrir el archivo localmente arrastrandolo a un navegador es casi inofensivo: el script se ejecuta en el contexto de una página en blanco sin nada que robar. El escenario peligroso es diferente: inscribir el SVG de otra persona en su propio sitio, donde el código gana acceso a la página y los datos de sus visitantes. `<img>` tag, que bloquea los scripts dentro, o corre a través de SVGO primero, que tira los nodos de script. Más sobre métodos de incrustación en [el artículo sobre SVG en sitios web](../kak-vstavit-svg-na-sajt/).

## De donde los SVG "rompidos" vienen

Worth sabiendo por separado por qué un archivo externo correcto de repente se comporta mal — ahorra horas de diagnóstico. Cada causa se reduce al enlace "text describe la imagen" que se está rompiendo en algún lugar:

- **Los colores se mudaron a clases de CSS.** Algunos editores escriben colores en un `<style>` bloque con clases. El archivo es válido, pero algunos programas (y la vieja Oficina) ignoran los estilos — la imagen se hace negra. [Figma](../../logos/design/figma/), que mueve estilos en atributos de forma.
- **Texto en vivo en lugar de curvas.** Si es un `<text>` tag se queda en el SVG y la fuente necesaria no está en la máquina, el caption cambia o se renderiza en una fuente incorrecta. Un logotipo bien preparado almacena texto convertido a curvas.
- **Enlaces externos.** SVG puede hacer referencia a imágenes y fuentes por URL — mover el archivo o perder internet hace que esas piezas se desvanezcan.
- **Una entrepierna `viewBox`.** Después de las ediciones manuales, las formas pueden terminar fuera del área visible — el archivo se ve vacío aunque los datos estén allí. [Figma](../../logos/design/figma/) muestra todo el contenido, incluyendo lo que está fuera de marco.

## La línea inferior

Todo el aparente fusible de SVG es el lado de su conveniencia: es una imagen y texto a la vez, así que lo ve con lo que se extrae de las etiquetas (un navegador) y editarlo con lo que entiende vector ([Figma](../../logos/design/figma/), Inkscape, [Illustrator](../../logos/design/illustrator/)). Y "abrido como texto" es simplemente la naturaleza del formato. A diferencia de la mayoría de los gráficos, trabajar con SVG requiere comprar ningún programa en absoluto.

Y la razón más común para abrir un SVG — solo para cambiar el color de un logotipo— se maneja sin editor en absoluto: en nuestro [Logotipos](../../logos/) el editor de color se construye directamente en la página de cada marca.
