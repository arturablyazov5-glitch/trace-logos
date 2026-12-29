---
title: Qué son los emojis y de dónde vienen
description: La historia de emoji, desde los 176 iconos de Shigetaka Kurita en 1999 a 3700+ caracteres Unicode — que los inventaron, cómo llegaron al iPhone, y por qué no son los mismos que los emoticones.
tags: Emoji, Historia, Unicode
---
La palabra "emoji" suena inglés, y casi todo el mundo asume que es un pariente de "emoción". La coincidencia ha engañado a toda una generación: es en realidad japonés puro, donde 絵 (e) significa "picture" y 文 Imprimir (moji) significa "character". Un cuadro-character. Y la etimología funciona como un indicador de la verdad sobre su origen: emoji fue inventado persona en Japón, sin un año específico.

Desde que empezamos a desbunking, vamos a arreglar la distinción principal de inmediato, de lo contrario toda la historia que sigue lee mal.

:::tip No son emoticonos.
Los emoticonos se escriben con caracteres del teclado, como `:)`, `;-)` o `<3`. Ya se usaban en los años ochenta, mucho antes de los emojis. La diferencia está en el código. Para escribir `:)` hacen falta dos caracteres. En cambio, 😊 es **un solo carácter gráfico** con su propio número en Unicode, `U+1F60A`. Lo que sigue es la historia de esos códigos.
:::

## Una persona y 176 imágenes

Desde que se inventó emoji, tienen un autor. Fue Shigetaka Kurita: en 1999 un diseñador japonés que trabajaba en el servicio móvil de Internet de modo i para el portador NTT DoCoMo. Su tarea fue totalmente concreta. Las pantallas de los primeros teléfonos celulares eran minúsculas y monocromas, y transmitir emoción o contexto en un mensaje corto con texto por sí sola era casi imposible: los personajes eran escasos y el tono se perdió.

Kurita encontró la respuesta en imágenes. Dibujó 176 iconos en 12×12 píxeles: un sol, un paraguas, un corazón, una cara sonriente, signos zodiacos, transporte. Su inspiración vino de lo que estaba a la mano en la cultura visual japonesa: pictogramas simplificados de manga, señales de carretera, símbolos meteorológicos de periódicos. La clave encontrar era técnica. Cada icono tomó el espacio de exactamente un personaje, por lo que se podía insertar una letra correcta en texto.

Eso selló el destino del formato, pero hasta ahora — sólo en Japón.

## ¿Por qué las fotos japonesas casi se quedaron japonesas

Durante los próximos años, los emoji fueron un fenómeno local, y había una razón por la que pudieron haberse quedado de esa manera. Cada portador japonés (DoCoMo, au, SoftBank) tenía su propio conjunto incompatible de imágenes. Un mensaje con emoji enviado de una red a otra convertido en una mush de marcas de preguntas: en lugar de un corazón el receptor vio "no sabemos cuál es este símbolo". Mientras todos dibujaron su propio alfabeto, no surgió un lenguaje común.

Para que las fotos funcionen para todos, los portaaviones habrían tenido que **acuerda un código único**, uno cualquier teléfono del mundo leería lo mismo y sólo hay un estándar global para los caracteres de texto.

## Cómo emoji se convirtió en parte de la norma global

Ese estándar es Unicode, el sistema que asigna un número único a cada signo de texto en el planeta, desde latín y Cirilico a jeroglíficos y símbolos matemáticos. Añadiendo emoji a él significa colocarlos junto a letras. El punto de inflexión tardó tres años:

1. **2007.** [Google](../../logos/search/google/) comenzó a agregar apoyo para el emoji japonés en [Gmail](../../logos/office/gmail/) para el mercado japonés y vio lo popular que era.
2. **2009–2010.** [Google](../../logos/search/google/) y [Apple](../../logos/tech/apple/) conjuntamente se propuso al Consorcio Unicode que emoji se incluye en el estándar a la par con alfabetos.
3. **2010.** Unicode 6.0 oficialmente agregó el primer emoji 722. Desde ese momento los símbolos dejaron de ser "una característica de portador japonés" y se convirtieron en parte de la infraestructura de texto de Internet, como Cyrillic.

Con un estándar común, cualquier fabricante podía incorporar los símbolos al teclado. En 2011 [Apple](../../logos/tech/apple/) abrió el teclado de emojis a todos los usuarios de iOS. Hasta entonces era una opción oculta conocida sobre todo en Japón. Un año después, [Google](../../logos/search/google/) añadió compatibilidad con Android. De pronto, cientos de millones de personas tenían los emojis al alcance de la mano. En 2015, el diccionario Oxford eligió la «cara con lágrimas de alegría» 😂 como palabra del año. Ese mismo año llegaron los tonos de piel y después se ampliaron las opciones de género y profesión. Cada año se aprueban nuevos emojis.

Lo que naturalmente plantea la pregunta: ¿quién decide qué emoji puede existir?

## ¿Quién decide qué será un emoji?

Nuevo emoji no son dibujados por una persona: son **propuesta** a través de un proceso formal en el Consorcio Unicode, y cualquiera puede presentar — un usuario ordinario, una empresa, un diseñador. Pero querer no es suficiente. Una propuesta debe demostrar que el símbolo es realmente necesario, a través de estadísticas de búsqueda, la frecuencia de palabras similares, o una clara brecha en el conjunto. Así es como el wok, el signo "bajo construcción" y docenas de platos nacionales entraron en el estándar: sus autores lograron justificar la brecha.

Y aquí esconde una sutileza que explica una de las agarre más comunes sobre emoji. Después de la aprobación, Unicode arregla los **código y descripción corta** del símbolo, pero no su apariencia. Cómo dibujar exactamente el "cara de la sonrisa" aprobado cada plataforma se decide. Así que el mismo código se ve diferente en iPhone, Android y [Windows](../../logos/tech/windows/), y a veces el significado cambia con él. Ese es un gran tema de su propio, cubierto en [«Por qué emoji se muestra de manera diferente»](../pochemu-emodzi-otobrazhayutsya-po-raznomu/).

## Donde las cajas vacías vienen de

Separar el código de la imagen también explica un segundo rompecabezas diario: por qué un rectángulo vacío aparece a veces en lugar de un emoji. Ese rectángulo tiene un nombre — tofu, por su parecido a un pedazo de tofu.

El dispositivo recibió el código del símbolo, lo encontró en el texto y trató de dibujarlo, pero la fuente instalada no tenía imagen para ese código. Esto sucede con el nuevo emoji aprobado en la actualización estándar del año pasado: su teléfono ya conoce el símbolo mientras el teléfono de su corresponsal, ejecutando firmware de dos años, no todavía. El símbolo en sí no se pierde; se sienta honestamente en el mensaje y hará actualizaciones de la fuente.

De ahí una toma práctica para cualquiera que ponga emoji en boletines e interfaces: símbolos frescos dan resultados desiguales a través de un público mixto, mientras que un conjunto de hace cinco años hace casi en todas partes. Cómo contabilizar eso en copia está cubierto en [emoji en marketing](../emodzi-v-marketinge/). Puedes comprobar un símbolo específico en Emojipedia: cada emoji que aparece en la lista del año que entró en la norma y muestra la obra de cada vendedor. Un símbolo mayor de cinco años hace casi todas partes, mientras que un signo de la última actualización llega a los dispositivos recientes.

## Cómo varios códigos se reúnen en un símbolo

También hay el caso inverso, donde la imagen es una y los códigos detrás de ella son varios. Las banderas, familias y profesiones con tonos de piel se montan técnicamente a partir de símbolos base pegados por el conector invisible ZWJ (conector de cero ancho).

Funciona así: "mujer" más ZWJ más "rocket" produce una mujer astronauta. Si el dispositivo entiende la secuencia, dibuja un signo sólido. Si no lo hace, el pegamento se separa y su corresponsal ve dos emoji separados en una fila — una mujer y un cohete. Eso es exactamente por qué los símbolos composite rompen más a menudo que los simples, y las banderas se comportan especialmente caprichosamente: cada una bandera

Saber esto ahorra tiempo de depuración: si un signo se convirtió en dos, el tema es el soporte ZWJ en el lado del destinatario, y reescribir el texto no ayudará.

## ¿Puedes hacer tu propio emoji

Como un consorcio aprueba los símbolos, una pregunta justa sigue: puede agregar su propio signo, un logotipo de la empresa, por ejemplo. En el estándar — no. Unicode se niega deliberadamente a registrar marcas y símbolos comerciales, porque el estándar describe los sistemas de escritura de la humanidad, y un logotipo no tiene lugar allí. Una propuesta que lleva una marca de marca se rechaza en la primera etapa.

Aunque existe un recorrido de trabajo, y es más conveniente de todos modos. Las plataformas permiten sus propios sets sobre el estándar: emoji personalizado en Slack y Telegram, paquetes de pegatina, reacciones en chats corporativos. Técnicamente estas son imágenes ordinarias ligadas a un código de texto como `:logo:`, y ellos trabajan sólo dentro de su propia plataforma. A cambio se puede dibujar uno en una hora y actualizarlo cuando quiera, mientras que la ruta de la propuesta Unicode toma años y termina con un símbolo que no es suyo.

La práctica de la toma para las marcas: un signo de empresa vive en pegatinas y emoji personalizado, mientras que el conjunto estándar se utiliza como es, sin intentos de extenderlo.

## ¿Cuántos emojis hay ahora?

Desde que el conjunto crece anualmente, el conteo pasó hace mucho tiempo los miles. Unicode 15 tiene más que **3700 emoji**, símbolos compuestos incluidos. Cada año añade otros 30–100, desde objetos domésticos a símbolos culturales que faltaban.

:::success ¿Por qué sabes algo de esto?
Una práctica desmontada sigue de toda la historia: emoji trabaja como un sistema de símbolos con significado fijo. Esto le ayuda a elegir más precisamente para el marketing (un símbolo pasa por años de selección y lleva un significado definido y aprobado), decir emoji aparte de emoticonos en la escritura de diseño, y entender por qué el mismo signo se ve diferente a los diferentes receptores.
:::

## Dónde descargar emoji PNGs

Si después de toda la teoría usted necesita el símbolo como un archivo, el [Trace Logo catálogo emoji](../../emoji/) ofertas [Apple](../../logos/tech/apple/) y [Google](../../logos/search/google/) versiones para cada uno. En una página emoji puede copiar el símbolo en un clic, descargar el PNG del proveedor que desee, y ver el código Unicode y la categoría. Buscar funciona tanto en ruso como en inglés, por lo que encontrará un emoji por nombre o simplemente por significado.

## Qué recordar

Emoji fue inventado por un diseñador japonés en 1999 para las pequeñas pantallas de los primeros teléfonos celulares, y desde el principio eran signos en una línea de texto, igual en el estado de las letras. No se quedaron local sólo porque en 2010 entraron Unicode y obtuvieron un solo código cualquier dispositivo entiende; luego [Apple](../../logos/tech/apple/) y [Google](../../logos/search/google/) Ponerlos en el teclado, y el crecimiento nunca se detuvo. De esa misma división entre código y imagen crecen todas sus probabilidades cotidianas: una mirada diferente en diferentes plataformas, cajas de tofu en lugar de nuevos símbolos, y los signos compuestos se desmoronan.

PNG lista de cada vendedor sentarse en el [emoji catálogo](../../emoji/).
