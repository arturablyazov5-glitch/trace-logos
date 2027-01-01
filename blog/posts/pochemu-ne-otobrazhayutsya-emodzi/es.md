---
title: ¿Por qué veo cuadrados, interrogantes o letras en vez de emojis?
description: Averigua si falta la fuente o si se perdió el carácter. Comprueba el código del emoji, recupera el color e identifica las banderas que ves como letras en Windows.
tags: Emoji, Solución de problemas, Tecnología
---
Un mensaje dice «Te espero junto al» y termina con un cuadrado vacío. Quien lo envió asegura que ahí hay un faro. Copia el cuadrado del mensaje y pégalo en el [lector de emojis](../../emoji/combinations/). Si aparece un faro 🛙 con el código U+1F6D9, el carácter llegó intacto. Ahora puedes averiguar por qué la aplicación no lo dibuja.

:::note En pocas palabras
**Un cuadrado vacío** suele indicar que a la fuente le falta el dibujo. **Un rombo con una interrogación** puede ser el carácter de sustitución U+FFFD que el programa insertó al leer el texto. **Dos letras en lugar de una bandera** en [Windows](../../logos/tech/windows/) dependen de cómo interprete la aplicación los indicadores regionales.
:::

## Cómo llega el emoji a la pantalla

En un mensaje de texto viaja un carácter Unicode o una secuencia de varios. La aplicación puede buscar el dibujo en una fuente del sistema, cargar otra fuente o usar su propia colección de imágenes. Por eso [un mismo emoji se ve distinto en cada dispositivo](../pochemu-emodzi-otobrazhayutsya-po-raznomu/).

Para distinguir el texto de una imagen, abre el [corazón blanco 🤍](../../emoji/smileys/white-heart/) y copia el carácter. Pégalo en una nota junto a la palabra «Gracias». Descarga el PNG de la misma ficha y añádelo a la nota como archivo adjunto. Quizá veas dos corazones idénticos. Selecciona la palabra junto con el primer corazón e intenta llevarlos a un campo de búsqueda.

El primer corazón pasa al buscador junto con las letras. Puedes usarlo para localizar la ficha, escribir otro igual y borrarlo como parte del texto. Un archivo adjunto tiene otras propiedades. Puedes ampliar la imagen, recortarla y enviarla como archivo. Al seleccionar el texto, la imagen puede quedarse en la nota. Lo mismo ocurre con una captura de pantalla. Si recibes una foto de una pantalla con un cuadrado vacío, pide que te envíen la línea en un mensaje de texto para comprobar los códigos.

La diferencia te indica por dónde empezar. Si solo desaparece el carácter de la nota, revisa la fuente. Si el primer corazón sigue ahí y en lugar del archivo adjunto ves un marco vacío, abre el archivo y comprueba que terminó de cargarse.

## Por qué aparece un cuadrado vacío □ o ▯

Cuando falta el dibujo, el programa puede mostrar el contorno de un rectángulo. Los emojis antiguos siguen funcionando mientras los nuevos aparecen como cuadrados. Incluso ocurre dentro de un mismo grupo. Una fuente puede tener la [cara derritiéndose 🫠](../../emoji/smileys/melting-face/) de Emoji 14.0 y todavía carecer de la [cara agrietada 🫫](../../emoji/smileys/cracking-face/) de Emoji 18.0.

**Cómo comprobar la fuente**

1. **Abre el texto en otra aplicación del mismo dispositivo.** Por ejemplo, copia la frase del navegador en una nota. Si allí ves el emoji, revisa la fuente de la primera aplicación.
2. **Busca actualizaciones de la aplicación y del sistema.** En [Android](../../logos/tech/android/) y [Windows](../../logos/tech/windows/), por ejemplo, las aplicaciones pueden recibir los nuevos diseños en fechas distintas.
3. **Compara el dibujo con el catálogo.** El [catálogo de emojis](../../emoji/) guarda imágenes en archivos separados. Así puedes ver el dibujo aunque todavía falte en tu teclado.

Si envías indicaciones, escribe el nombre del lugar de referencia. Un faro junto al nombre del muelle puede llamar la atención. Un cuadrado al final de la frase deja al lector con la duda. La misma idea sirve para [boletines y anuncios](../emodzi-v-marketinge/).

## Qué significa el rombo con una interrogación

El signo � tiene su propio código, U+FFFD. Es el [carácter de sustitución de Unicode](https://unicode.org/versions/Unicode18.0.0/core-spec/chapter-23/). Al leer datos, un programa puede insertar � cuando no consigue convertir una parte en texto. También puede pasar con un fragmento de una palabra corriente.

**Qué puedes recuperar.** Si la copia guardada contiene solo U+FFFD, ese código no permite deducir el emoji original. Busca el correo inicial, abre el archivo de origen con la codificación correcta o pide a quien lo envió que copie el carácter del primer mensaje. Reenviar la copia dañada conserva el rombo.

Esta comprobación también ayuda en el trabajo. Imagina una encuesta en la que los clientes valoran un servicio con una de tres caras. En el formulario de respuestas ves las tres expresiones. Tras exportar los datos a una hoja de cálculo aparecen rombos idénticos. Si los contaras como una cuarta respuesta, alterarías el informe.

Elige una fila que puedas encontrar tanto en el original como en la exportación. Copia la respuesta del formulario y comprueba el código. Abre después una copia del archivo exportado como texto sin formato y mira la misma fila. Por último, compara el resultado con la hoja de cálculo. Si el archivo todavía conserva la cara original, repite la importación con la codificación que usó el servicio al crear el archivo.

Si los rombos ya están en el archivo exportado, vuelve al formulario y descarga los datos en otro formato disponible. Conserva el archivo original por separado hasta comprobar el resultado. Volver a guardar un texto leído con la codificación equivocada puede hacer permanente un error que aún tenía solución.

Para verificar el informe, busca al menos un ejemplo de cada una de las tres caras. Así sabrás si vuelven a distinguirse.

## Por qué ves letras en lugar de banderas

La bandera de un país combina dos indicadores regionales. En [Windows](../../logos/tech/windows/), una fuente puede mostrar letras y otra dibujar la bandera. Este [ejemplo con dos fuentes](https://learn.microsoft.com/en-us/globalization/fonts-layout/emoji) muestra cómo influye el navegador.

**Cómo identificar el país**

- Abre el [buscador de banderas](../../emoji/flags/) y escribe el código de dos letras. Para Japón es JP.
- Si tienes el mensaje original, copia el símbolo completo y comprueba los códigos. Las letras corrientes JP pueden parecerse a los dos indicadores.
- La bandera de Escocia requiere otra comprobación. La [guía de banderas](../emodzi-flagi-kak-ustroeny/) explica cómo localizar las etiquetas invisibles si solo ves una bandera negra.

## Por qué el emoji se ve en blanco y negro

Algunos símbolos admiten dos estilos. La cara ☺ tiene el código U+263A. La versión de texto ☺︎ añade U+FE0E y la de emoji ☺️ añade U+FE0F. La cara parecida 😊 tiene su propio código, U+1F60A. Para pasar de una cara a la otra, hay que cambiar el carácter de base.

Copia las dos formas de la [tabla de texto y emojis](../../emoji/text-symbols/) en un mensaje. El selector indica el estilo que prefieres. El resultado depende de las fuentes disponibles y de la aplicación. Usa una imagen si todos tienen que ver el mismo color.

En la pantalla del móvil, las dos sonrisas pueden parecer casi iguales. La diferencia importa en una búsqueda exacta. Una plantilla de correo puede terminar en «Hasta pronto ☺️» y otra en «Hasta pronto 😊». Si buscas la palabra «pronto», puedes encontrar ambas. Una búsqueda que compare los caracteres exactos del emoji dará con una sola. Para reunir todas las plantillas con sonrisa, comprueba los dos signos.

También puedes verificar qué selector has copiado. Pega las dos versiones del sol una junto a la otra, ☀︎ y ☀️. El lector muestra dos líneas que empiezan por U+2600 y se diferencian en el último código. Copia la que quieras con el botón de al lado. Es útil cuando en el editor ambos soles parecen iguales y cuesta seleccionar un carácter invisible con el cursor.

## Cómo distinguir los problemas

| Qué ves | Posible causa | Primera comprobación |
| --- | --- | --- |
| Cuadrado vacío □ | Falta el dibujo en la fuente | Pega el carácter en otra aplicación |
| Rombo con una interrogación � | Error al leer el texto | Revisa el archivo original |
| JP o BR | Se muestran los indicadores por separado | Comprueba el código del país |
| Símbolo en blanco y negro ☺︎ | Estilo de texto | Compáralo con ☺️ |
| Dos dibujos en lugar de uno | La aplicación no reconoce la secuencia | Busca el conector U+200D |

### Cuando un emoji se divide en varias imágenes

Empieza con 👩‍💻 y 👩💻. En la primera secuencia, el conector invisible U+200D va entre la mujer y el portátil. En la segunda, los dos símbolos están uno junto al otro. Una aplicación con el dibujo de la [mujer frente al ordenador](../../emoji/people/woman-technologist/) muestra un retrato a la izquierda y dos imágenes a la derecha. Otro programa puede mostrar las mismas dos imágenes en ambos casos.

¿Cómo puedes saber si se perdió el conector o si el programa lo pasó por alto al dibujar el emoji? Copia solo el ejemplo de la izquierda. La secuencia completa es U+1F469 U+200D U+1F4BB. Si el lector solo encuentra una mujer y un portátil en líneas distintas, comprueba si el original conserva el conector. A veces basta con volver a copiar el emoji completo desde la ficha.

Algo parecido ocurre con el tono de piel. El emoji 👍🏽 tiene dos códigos, U+1F44D y U+1F3FD. Si pegas U+1F3FD por separado, solo puedes saber el tono. Podría pertenecer al pulgar hacia arriba o a otro gesto. Pide a la otra persona que copie el gesto entero. Ten a mano la [lista de tonos del pulgar hacia arriba](../../emoji/people/thumbs-up/#skin-tones) al comprobar varias opciones. Elige la que necesitas y compara el final de la secuencia.

## Cómo comprobar un emoji concreto

1. Busca el símbolo en el [catálogo de emojis](../../emoji/). La ficha muestra el nombre, el año y los códigos.
2. Compara los códigos con los del mensaje. Revisa también el final. Puede haber un selector de estilo o un modificador de tono de piel.
3. Abre el mensaje recibido en el móvil y en el ordenador. Si los códigos coinciden y los dibujos cambian, compara las fuentes.

Al escribir al equipo de soporte, indica el nombre y la versión de la aplicación, el modelo del dispositivo y el lugar donde desapareció la imagen. Incluye un ejemplo breve que se pueda pegar en un campo de prueba. «Hasta pronto 👩‍💻» basta para comprobar la diferencia entre un retrato y dos símbolos. Puedes omitir el resto de la conversación privada.

Añade una captura de esa misma línea. El equipo tendrá tanto el contenido exacto del campo como el resultado en tu pantalla. Si abre el ejemplo en su aplicación y ve un solo retrato, podrá comparar los ajustes de visualización. Si U+200D también desaparece al guardar, sabrá qué paso repetir para reproducir el problema.

## Cuándo pedir el original

Si copiaste un cuadrado literal □, el lector muestra U+25A1. Se trata de un signo geométrico con su propio código. Al igual que U+FFFD, no permite saber qué emoji quiso enviar la otra persona. Si obtuviste U+1F6D9, encontraste el faro del primer ejemplo.

Abre la [ficha del faro](../../emoji/travel/lighthouse/) para comprobar la imagen. Si necesitas el punto exacto de encuentro, pide el nombre del lugar.
