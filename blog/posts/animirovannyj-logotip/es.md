---
title: Logos animados — Cuando usted necesita uno, los formatos y cómo no superarlo
description: Necesita animación su logotipo, los escenarios donde funciona (splash, intros, historias), los formatos (Lottie, SVG, GIF, video) y las reglas del buen movimiento del logotipo.
tags: Animación, Logos, Diseño
---
Los logotipos han comenzado a moverse por todas partes. Una marca se reúne de golpes en un video intro, pulsos en la pantalla de una aplicación, ondas en una historia. La animación se ha convertido en un capítulo casi obligatorio en los libros de marca de grandes empresas y una fuente de dolor para todos los demás: encargar es caro, y ninguna referencia hermosa le dice si va a pagar. La respuesta es más simple de lo que parece, y descansa en un momento de trabajo ocupado.

:::note TL;DR
La animación del logotipo se paga en **cuatro escenarios**: pantallas de salpicaduras, intros de vídeo y outros, historias, cargadores. Todos ellos comparten una pausa que el espectador viviría de todos modos. Formatos por propósito: **Lottie** para sitios y aplicaciones (ligero, vector), **video** para clips, **GIF** sólo como último recurso. La fórmula para el buen movimiento: 1-3 segundos, un juego, aterrizando en la marca estática canónica.
:::

## Donde la animación paga

Los cuatro escenarios de trabajo difieren en detalle, pero una cosa los une: en todos ellos el espectador ya está en pausa.

- **App splash screen.** Carga toma un segundo o dos, independientemente, y una marca animada se convierte en una pausa forzada en un momento marcado.
- **Introducciones de vídeo y outros.** [YouTube](../../logos/media/youtube/) clips, anuncios, webinars: 1–2 segundos de animación de marca se convirtió en un estándar de la industria, mientras que una imagen estática al final de un clip se ve barato.
- **Historias y carretes.** En un pienso en movimiento una marca estática pierde el concurso de atención con sus vecinos, y un logotipo ligero revela el nivel.
- **Cargadores y microinteracciones.** Un marcador en lugar del aerosol de stock es donde la marca vive dentro del producto, y el usuario está esperando en el servidor de todos modos.

## Donde se pone en el camino

Quitar la pausa y la misma animación comienza a trabajar en contra de usted.

**Encabezamiento del sitio.** Un logotipo permanentemente en movimiento en la esquina saca la atención del contenido que la persona vino para. Una animación discreta en la carga de página o el audífono es aceptable; después de eso, la quietud.

**Imprima, señalización, documentos.** El medio físicamente no puede moverse, pero "el logotipo animado en todas partes" aparece en los escritos regularmente, y el cliente se sorprende más tarde por una línea separada en la estimación.

**Correo electrónico.** La animación en una firma significa un GIF: peso extra, ruido visual y una alta probabilidad el cliente de correo muestra sólo el primer marco.

Un caso en línea fronteriza es banners y presentaciones en pantallas de exposiciones. Formalmente el espectador pasa por encima de nada para ocuparlos, sin embargo no tienen pausa: la pantalla captura su visión periférica durante unos segundos. Lo que funciona aquí es un lento bucle sin movimientos agudos, legible desde cualquier momento. Una animación con un principio y un final es algo así que un espectador simplemente nunca se pone en contacto completo.

La división entre "donde esperan" y "donde están ocupados" también establece los requisitos para el movimiento en sí.

## Las reglas de buena moción

1. **La animación revela la marca.** Las mejores animaciones del logotipo actúan el significado del símbolo: una flecha vuela, un círculo cierra, una carta se reúne de golpes. Rasgos y giros aleatorios añaden ruido y no dicen nada sobre la marca.
2. **1-3 segundos.** Más largo, y el usuario comienza a esperar, y esperar nunca es perdonado. Para salpicaduras e introduje el lugar dulce se sienta alrededor de 1,5 segundos.
3. **Un juego.** Una animación de bucle a simple vista se convierte en irritante. Un bucle es sólo aceptable en cargadores, donde honestamente significa "trabaja".
4. **El marco final coincide con el canon.** La animación siempre se sitúa en la versión de la marca descrita en la directriz; por qué el canon permanece intacto está cubierto en el artículo [sobre libros de marca](../chto-takoe-brendbuk/).
5. **Respetar el sistema vestibular.** Los flashes y el agitado son apagados, y en los sitios web honor `prefers-reduced-motion`: algunos usuarios apagan deliberadamente las animaciones y necesitan un retroceso estático.

## Formatos: qué hacer y dónde utilizarlo

| Formato | Lo que es | Donde | Peso |
| --- | --- | --- | --- |
| Lottie (JSON) | animación vectorial de After Effects | sitios, aplicaciones | muy ligero |
| SVG + CSS/JS | animación en el código | emplazamientos | luz |
| MP4/MOV | video (MOV lleva transparencia) | clips, presentaciones | médium medio |
| WebM | video con canal alfa para la web | sitios, insertos de antecedentes | médium medio |
| GIF | raster frame-by-frame | mensajeros, legados | pesado |

**Lottie** se convirtió en el estándar de facto para la animación del producto: el diseñador construye el movimiento en After Effects, el plugin Bodymovin exporta JSON, el desarrollador conecta un reproductor. Vector, peso insignificante y control desde el código — velocidad, comenzar en el evento, detener en el último marco.

**Animación SVG** trajes simples casos en un sitio web. Revelas, trazos y llenas animan con CSS simple justo dentro del vector que ya tiene; cómo se construye SVG internamente está cubierto en [incrustando SVG en un sitio web](../kak-vstavit-svg-na-sajt/). No hay dependencias, no hay jugadores.

**Video (MP4, MOV, WebM)** es para clips y presentaciones. Si necesita transparencia, pida MOV con un canal alfa (ProRes 4444) para la edición, o WebM para la web.

:::warning Acerca de GIF específicamente
GIF físicamente no puede hacer transparencia parcial: un píxel tiene un color o no. Por lo tanto, el flequillo sucio a lo largo de los bordes de la marca en cualquier fondo que no sea el que el GIF fue rendido. Añadir 256 colores y peso de archivo indecente. Use GIF sólo donde nada más funciona, y renderizarlo para un color de fondo específico.
:::

## Cómo preparar el archivo fuente para un diseñador de movimiento

El formato de salida es elegido, pero la calidad de la animación se decide antes, en la entrada. Un diseñador de movimiento trabaja con su archivo vectorial, y la estimación depende directamente de cómo se construye ese archivo.

El requisito principal: **la marca debe dividirse en capas**. Un logotipo colapsado en un solo `path` por Flatten resiste la animación, porque no hay nada que mover, y el diseñador tendrá que redibujar los contornos de cero, que se factura por separado. El chequeo es fácil: abrir el SVG en [Figma](../../logos/design/figma/) y mira el panel de capas. Elementos separados de la marca significa que el archivo está listo. Un solo objeto significa que necesitas una mejor fuente.

Los detalles ahorran tiempo. Convierte el texto en curvas para evitar que otro ordenador sustituya la tipografía. Pon nombres útiles a las capas. «Flecha», «círculo» y «letra Я» dicen más que «Trazado 47». Elimina los objetos ocultos y las máscaras de recorte sobrantes antes de llevar el archivo a After Effects. Allí reaparecen y complican el montaje.

Y comprobar los fundamentos: la animación necesita una **vector** fuente. No se puede construir movimiento de un JPG; eso necesita [conversión a vector](../kak-perevesti-logotip-v-vektor/) primero.

## Cinco errores que notaste inmediatamente

Las reglas de arriba describen cómo debe hacerse. En la práctica los clientes repiten el mismo conjunto de señoritas, y todos ellos crecen de querer más por el mismo dinero.

**Animación en lugar de marca.** El logo se dibuja "para el movimiento" desde el principio, y se desmorona cuando estática. Sin embargo, la mayoría de las impresiones de la marca permanecen estáticas — tarjetas de visita, documentos, el encabezado del sitio, imprimir. Así que la marca viene primero y el movimiento para él segundo.

**Demasiado a la vez.** Las cartas vuelan desde diferentes direcciones, las marcas giran, los pulsos de fondo. La atención dispers y el espectador no recuerda nada de ella. Un movimiento por animación lee mejor que tres.

**Animación más larga que el contenido.** Una introducción de dos segundos antes de un clip de quince segundos de historia come un séptimo de la duración de la carrera. Los formatos cortos consiguen su propia versión de medio segundo acortada.

**No hay retroceso estático.** Un correo electrónico, un PDF, un informe impreso y un usuario con `prefers-reduced-motion` Si el primer marco está vacío, no ven nada.

**Un archivo para cada medio.** Un MP4 pesado se deja caer en la presentación, el sitio web y la aplicación por igual. Cada medio necesita su propio formato de la tabla anterior, por lo que el breve especifica un paquete de exportaciones.

## Lo que cuesta y lo que poner en el breve

El mercado está empatado, al igual que el mercado de los logotipos mismos; lo cubrimos en [cuánto cuesta un logotipo](../skolko-stoit-logotip/). La animación de plantillas en servicios en línea es barata y se ve genérica. Un diseñador de movimiento freelance cobra una cuota de medio alcance y construye un escenario individual. Un estudio cuesta mucho pero ofrece el escenario, el diseño de sonido y un paquete de formatos para cada medio a la vez.

El breve vale la pena presionar sobre cuatro cosas: escenarios de uso (splash, intro, historias?), los formatos que necesita de la tabla anterior, duración y si hay sonido. Y en la entrega, aceptar **la fuente de efectos posteriores más las exportaciones en cada formato acordado**. La fuente es obligatoria: sin ella sólo el mismo contratista puede hacer la próxima edición, y ellos fijarán el precio ellos mismos.

:::tip Un cheque antes de que te firmes
Mira la animación tres veces seguidas, la forma en que un usuario diario de la aplicación lo verá. Lo que deleita la primera vista irrita en el décimo, y eso es exactamente la sensación que tu audiencia conseguirá.
:::

## Cómo saber si necesita animación en absoluto

Antes de ir a un diseñador de movimiento, responder tres preguntas. ¿La marca posee un medio de los cuatro escenarios anteriores: una aplicación con una pantalla de salpicaduras, video regular, historias activas, un producto con cargadores? Si ninguna de ellas, la animación se convierte en un archivo sin ningún lado a ir.

La segunda pregunta es sobre la marca estática. ¿Se ha asentado, y es una remarcación de la mesa para el próximo año? Animar un logotipo que pronto cambiará significa pagar dos veces.

El tercero es sobre la fuente. ¿Existe un archivo vectorial de capa en algún lugar? Sin ella la estimación crece por el costo de una rojiza antes de que el trabajo en el movimiento incluso comienza.

Tres síes significan que la animación pagará. Un solo no significa que el dinero se gasta mejor en la identidad estática, que funciona a través de cada medio a la vez.

## La línea inferior

La animación del logotipo se destina precisamente donde el espectador ya tiene una pausa: salpicadura, intro, historia, cargador. Todo lo demás se convierte en un intento de entretener a alguien que está ocupado, y se dará cuenta. La fórmula para el buen movimiento se deriva de esa misma pausa: la animación hace que el significado de la marca, se ajuste a 1-3 segundos, juega una vez y aterriza en la versión canónica del logotipo.

Fuentes vectoriales para cientos de marcas se sientan en nuestra [Logotipos](../../logos/): descargar el SVG y entregar a su diseñador de movimiento una base adecuada en lugar de una captura de pantalla.
