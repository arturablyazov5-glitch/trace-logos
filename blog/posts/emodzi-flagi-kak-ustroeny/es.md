---
title: ¿Por qué Windows muestra letras en lugar de banderas?
description: Cómo se forman las banderas de países, la de Escocia y la arcoíris. Qué hacer si ves JP en vez de 🇯🇵 y cómo usar un SVG o PNG en tu web.
tags: Emoji, Básicos, Formatos
---
En el móvil recibes un mensaje con 🇯🇵. Al abrir el mismo chat en el ordenador, ves las letras JP. El texto sigue intacto. Cada aplicación decide cómo mostrar los dos caracteres que identifican a Japón.

:::note En pocas palabras
Una fuente puede mostrar **dos indicadores regionales**, 🇯 y 🇵, como una sola bandera. Para conservar el mismo diseño en todas las pantallas, descarga el SVG o el PNG del [catálogo de banderas](../../emoji/flags/).
:::

## Cómo se convierten dos letras en una bandera

Unicode define 26 indicadores regionales, de 🇦 a 🇿. La letra J tiene el código U+004A y el indicador 🇯 lleva el código U+1F1EF. Por eso, escribir JP con el teclado habitual produce dos letras incluso en un teléfono que muestra las banderas.

Muchos pares coinciden con códigos de países y territorios de la norma ISO 3166-1, como JP para Japón y BR para Brasil. También existen casos como 🇪🇺 para la Unión Europea. Unicode define la secuencia y el diseñador de la fuente dibuja la bandera. De ahí que [un emoji pueda variar de un dispositivo a otro](../pochemu-emodzi-otobrazhayutsya-po-raznomu/).

Puedes comprobarlo sin instalar un editor. En un mensaje escribe JP con letras normales. En otro pega 🇯🇵 desde la [ficha de Japón](../../emoji/flags/flag-japan/). Copia cada mensaje por separado en el lector. En el primero no hay ningún emoji que extraer. En el segundo, el lector identifica la bandera y muestra U+1F1EF U+1F1F5. Aunque a simple vista los mensajes parezcan iguales, el buscador de emojis los distingue.

Prueba ahora con 🇯 🇵, con un espacio en medio. Siguen ahí los dos indicadores, pero el programa ya no encuentra el par contiguo. Es fácil introducir un espacio al copiar símbolos de dos celdas de una hoja de cálculo. Bórralo y pega el par de nuevo. Si sigues viendo letras, revisa la fuente.

También puedes hacer el recorrido inverso. Imagina que tienes una lista de códigos de dos letras para una web y necesitas las imágenes. Escribe JP en el buscador de la [página de banderas](../../emoji/flags/), abre el resultado y comprueba el nombre del país. Prueba después con CA. En esa página encontrarás Canadá. Para una lista corta, resulta más fácil buscar cada código que distinguir decenas de banderas diminutas en el teclado.

## ¿Por qué Windows muestra letras?

En [Windows](../../logos/tech/windows/), el resultado depende de la aplicación y de la fuente. Con Segoe UI Emoji puedes ver JP donde esperabas 🇯🇵. Si el navegador o el chat usa otra fuente, el mismo ordenador puede mostrar la bandera. Compara los dos ejemplos de la [guía de visualización de emojis](https://learn.microsoft.com/en-us/globalization/fonts-layout/emoji).

En un selector de países, añade el nombre junto a cada bandera. Así se podrá leer «Japón» aunque solo aparezca JP. Si te importa la forma del dibujo, usa una [imagen vectorial](../../logos/flag/). Para elegir el idioma, es más claro escribir «日本語». Alguien que vive en otro país también puede querer leer en japonés.

Imagina que preparas el calendario de un torneo internacional. Al lado de la hora de cada partido aparecen dos banderas. Envíate una fila por el mismo medio que usarán los espectadores. Si es una web, abre el enlace. Si es un correo, haz un envío de prueba. En un chat basta un mensaje corriente. Una captura de tu diseño aporta poco en este caso. Lleva los píxeles de tu pantalla, así que los demás verán las mismas banderas que tú.

Empieza con dos dispositivos. En uno mira el original y en el otro abre el mensaje que te ha llegado. Si se leen los dos nombres de los equipos aunque falten las imágenes, el calendario se entiende. Si solo quedan dos códigos, piensa qué función cumplen las banderas. Escribir «Japón» resuelve el problema en el calendario. En un concurso de adivinar países, revela la respuesta.

Para el concurso prepara una imagen. Comprueba cómo queda sobre el fondo de la pregunta. El blanco de la bandera de Japón puede confundirse con el blanco de la tarjeta y dejar a la vista un círculo rojo. Un borde gris fino alrededor del espacio de la imagen permite distinguir los límites de la bandera sin tocar el archivo.

## Escocia, Gales y las etiquetas invisibles

La [bandera de Escocia 🏴󠁧󠁢󠁳󠁣󠁴󠁿](../../emoji/flags/flag-scotland/) empieza con una bandera negra 🏴. Le siguen cinco etiquetas invisibles que forman el código gbsct y una etiqueta de cierre. Si la fuente solo reconoce el primer carácter, se ve la bandera negra.

Las banderas de [Inglaterra](../../emoji/flags/flag-england/) y [Gales](../../emoji/flags/flag-wales/) siguen el mismo patrón con los códigos gbeng y gbwls. Las tres figuran en la lista de secuencias recomendadas desde Emoji 5.0.

La diferencia se ve en el apartado Unicode de la ficha de cada bandera. La [bandera negra](../../emoji/flags/black-flag/) tiene un solo código, U+1F3F4. En Escocia la secuencia empieza igual y sigue con U+E0067, U+E0062, U+E0073, U+E0063, U+E0074 y U+E007F. El último cierra la secuencia. Aunque veas una sola bandera en cada ejemplo, la segunda ocupa siete puntos de código.

Esta distinción importa en un campo con límite de longitud. Un formulario puede aceptar un carácter visible y guardar solo el primer punto de código. La bandera de Escocia se ve bien en el borrador y se vuelve negra al guardar. Para averiguar en qué paso se perdieron las etiquetas, copia el símbolo antes y después de guardar. Pega las dos versiones por separado en el lector y compara los códigos. Cambiar de fuente no recupera los caracteres que el formulario descartó.

## Cómo se forma la bandera arcoíris

Otras banderas llevan un **conector de ancho cero** (ZWJ, U+200D) entre dos símbolos visibles. Cuando la aplicación reconoce la secuencia, muestra un solo dibujo.

- La [bandera arcoíris 🏳️‍🌈](../../emoji/flags/rainbow-flag/) une una bandera blanca 🏳️ y un arcoíris 🌈.
- La [bandera transgénero 🏳️‍⚧️](../../emoji/flags/transgender-flag/) combina la bandera blanca 🏳️ con el símbolo transgénero ⚧️.
- La [bandera pirata 🏴‍☠️](../../emoji/flags/pirate-flag/) une una bandera negra 🏴 y una calavera con dos tibias cruzadas ☠️.

Los [emojis de familias y profesiones](../chto-takoe-emodzi-i-otkuda-oni/) usan el mismo conector. Si la bandera blanca y el arcoíris aparecen por separado, [comprueba qué emojis admite la aplicación](../pochemu-ne-otobrazhayutsya-emodzi/).

La bandera arcoíris contiene otro detalle invisible. Después de la bandera blanca U+1F3F3 aparece U+FE0F. Este selector pide que el carácter se muestre como emoji. Le siguen el conector U+200D y, al final, el arcoíris U+1F308. Si sustituyes el conector por un espacio, cambia el mensaje. El lector verá una bandera blanca y, a su lado, un arcoíris independiente. Podrían servir para ilustrar un comentario sobre el tiempo, pero ya no identifican la misma bandera.

Para entender qué hace el selector, busca la bandera blanca en la [tabla de símbolos de texto y emojis](../../emoji/text-symbols/). Copia primero la versión de texto y luego la de emoji. Pega las dos en el mismo campo. Si la aplicación admite los dos estilos, puedes ver la diferencia enseguida. Si los dibujos coinciden, revisa el último código. La aplicación puede mostrar el mismo diseño aunque la primera cadena termine en U+FE0E y la segunda en U+FE0F.

Si desarrollas formularios, usa esta bandera para comprobar cómo se trata el texto. Envía un mensaje con la bandera arcoíris por el mismo campo que usa el visitante. Si el programa elimina los caracteres invisibles al guardar, comprueba si conserva U+200D. Borrar esos caracteres sin tener en cuenta el contexto puede cambiar el significado de un mensaje corriente.

## ¿Cuántas banderas hay?

| Tipo | Cómo se forma | Cantidad | Ejemplos |
| --- | --- | --- | --- |
| Países, territorios y organizaciones | Pares de indicadores regionales | 259 | 🇯🇵 🇧🇷 🇪🇺 |
| Regiones | Bandera y etiquetas invisibles | 3 | 🏴󠁧󠁢󠁳󠁣󠁴󠁿 🏴󠁧󠁢󠁷󠁬󠁳󠁿 🏴󠁧󠁢󠁥󠁮󠁧󠁿 |
| Banderas compuestas | Bandera y símbolo unidos por ZWJ | 3 | 🏳️‍🌈 🏳️‍⚧️ 🏴‍☠️ |
| Símbolos independientes | Un carácter base | 5 | 🏁 🚩 🎌 🏳️ 🏴 |

El grupo Flags de la [lista de Emoji 18.0](https://www.unicode.org/Public/18.0.0/emoji/emoji-test.txt) reúne **270 emojis**. Puedes [buscar una bandera](../../emoji/flags/) por nombre, código, color o dibujo. Prueba con «hoja de arce».

:::tip Cómo separar los indicadores
Los espacios mantienen los indicadores separados, como en 🇹 🇷 🇦 🇨 🇪. Antes de usarlos en tu perfil, comprueba cómo trata la plataforma los [símbolos en los nombres](../simvoly-i-emodzi-dlya-nika/).
:::

¿Y si solo tienes una captura de pantalla? Como no puedes copiar el código de la imagen, empieza por el detalle más reconocible. En Canadá es la hoja. En la página de banderas, selecciona el rojo y el blanco y añade la hoja. Abre la [ficha de Canadá](../../emoji/flags/flag-canada/) y compara la distribución de las franjas. Ya puedes copiar el emoji y obtener en tu texto el par que corresponde a CA.

Con dos franjas hace falta mirar un poco más. [Polonia](../../emoji/flags/flag-poland/) tiene la mitad superior blanca y la inferior roja. [Indonesia](../../emoji/flags/flag-indonesia/) y [Mónaco](../../emoji/flags/flag-monaco/) llevan los colores en el orden inverso. Si solo indicas los colores y la dirección de las franjas, las tres banderas aparecen entre los resultados. Mira el color de arriba. Si es rojo, quedan dos opciones parecidas en este grupo.

En un icono pequeño se puede perder la diferencia de proporciones, sobre todo si alguien ajustó todas las banderas de la tabla al mismo ancho y alto. Antes de escribir el pie de foto, busca cerca el nombre de una ciudad, un equipo o un país. Si tienes el mensaje original, hay un atajo. Pega el emoji en el lector e identifica el país. Indonesia usa ID y Mónaco, MC. Los símbolos se parecen, pero llevan a fichas distintas.

También pasa al revés. En el teléfono de quien envía el mensaje, la bandera puede ondear. En el ordenador del destinatario puede verse plana. Las dos imágenes corresponden al mismo código. Si pruebas un formulario de registro, compara el código guardado con el país elegido. Si preparas una ilustración para imprimir, compara el dibujo con el modelo.

Hay otra razón para conservar el código original. Emoji 16.0 incorporó la [bandera de Sark](../../emoji/flags/flag-sark/) con el código CQ. En una aplicación antigua quizá solo veas los dos indicadores. El código te permite encontrar la ficha correcta aunque la fuente todavía no muestre el dibujo. Puedes consultar el año de cada emoji en el [historial de versiones](../../emoji/versions/).

## Cómo comprobar una bandera antes de enviarla

1. **Copia toda la bandera.** Pégala en el [lector de emojis](../../emoji/combinations/). Si reconoce el país, tienes los dos indicadores.
2. **Prueba la bandera en otra aplicación.** Para una maqueta, descarga la [bandera en SVG](../../logos/flag/).
3. **Comprueba el código.** Unicode tiene [reglas específicas para las banderas](https://blog.unicode.org/2022/03/the-past-and-future-of-flag-emoji.html). Un par arbitrario de indicadores puede seguir apareciendo como dos letras incluso en una fuente nueva.
4. **Revisa los caracteres de la secuencia.** En la [introducción a los emojis](../chto-takoe-emodzi-i-otkuda-oni/) verás cómo varios caracteres pueden formar una sola imagen.
