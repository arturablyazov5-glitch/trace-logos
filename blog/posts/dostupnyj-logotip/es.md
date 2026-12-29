---
title: Logotipos accesibles en la web. Cómo elegir el texto alternativo y probar el enlace
description: Elige el texto alternativo para un enlace de inicio, el logotipo de un socio y una imagen decorativa. Revisa las excepciones de contraste de WCAG 2.2, el foco y el área de clic.
tags: Logotipo, Accesibilidad, Diseño
---
Imagina que un lector de pantalla te lee una lista de enlaces. Oyes «pájaro azul», «comprar entradas», «horarios» y «cómo llegar». ¿Qué enlace te devuelve a la página de inicio del teatro? Quien escribió el texto alternativo describió el logotipo con precisión y omitió justo la pista que necesitabas.

Para elegir el texto correcto, pregunte qué cambiaría si elimina la imagen. Es posible que pierda la única forma de identificar a un organizador. Puede dejar un enlace sin nombre. A veces el nombre ya está impreso y la página se vuelve más fácil de escuchar cuando la segunda mención desaparece.

## Un pájaro, tres funciones

Tome un teatro de ficción llamado Vuelo. En el encabezado del sitio web un pájaro lleva una cinta que lleva el nombre en su pico. Seleccione el dibujo y llegará a la página principal. El mismo pájaro aparece entre los organizadores al pie de un programa del festival. En el boleto el diseñador repite el pájaro a lo largo del talón como un patrón. La carpeta de diseño contiene un SVG. El editor web necesita tres decisiones.

![Un pájaro en el enlace de navegación y un estampado de pájaros en la entrada](/assets/blog/dostupnyj-logotip/example.webp "A la izquierda, indica adónde lleva el enlace. La entrada ya incluye el nombre del teatro y el lector de pantalla puede saltarse el estampado.")

| Donde aparece el pájaro | Lo que el visitante necesita | Texto alternativo de la imagen |
| --- | --- | --- |
| Solo contenido del enlace de encabezado | Nombre y destino del teatro | Teatro de vuelo a casa |
| Lista de organizadores sin etiquetas escritas | Quién está involucrado | Teatro de vuelo |
| Patrón junto al nombre del teatro en una entrada | El patrón no agrega información | Valor vacío `alt=""` |

Para el primer caso, abra el enlace y verifique el destino. Si va directamente al programa, prueba "Programa de teatro de vuelo". Alguien que abra una lista de enlaces fuera de la página tendrá tanto el nombre como el destino. Los ejemplos [W3C para imágenes funcionales](https://www.w3.org/WAI/tutorials/images/functional/) muestran este uso de una alternativa de texto.

En la segunda, marca el encabezado de la lista. En "Organizadores", el nombre del teatro es suficiente. Si el fundador, el productor y la agencia de entradas comparten una fila, etiqueta sus roles en texto visible. Incluso alguien que reconoce el pájaro inmediatamente puede no tener idea de cómo el festival divide las responsabilidades. Después de una cancelación esa persona tendrá que saber quién maneja las entradas.

Para la repetición decorativa, mantenga el atributo alt y deje su valor vacío. Omitir el atributo puede hacer que un lector de pantalla anuncie un nombre de archivo. En una larga lista de boletos, ese ruido adicional puede preceder a cada número de asiento.

¿Qué pasa si el teatro publica una historia del emblema? Un viejo pájaro con las alas bajas se sienta al lado de uno nuevo con las alas elevadas. Ahora el dibujo en sí necesita una descripción. Si el título ya explica las diferencias en detalle, acorta la alternativa y escucha todo el pasaje. Comprueba que el lector pueda hacer coincidir cada descripción con la versión correcta.

Un [logotipo de organización sin fines de lucro](../logotip-dlya-nko/) puede desempeñar dos funciones en el mismo cartel. En la lista de socios identifica una organización benéfica. Además de las reglas de donación, enlaza con el coordinador. Lea los enlaces en voz alta en secuencia. ¿Cuál le gustaría seguir para preguntar acerca de donar un abrigo?

## Por qué el lector de pantalla repite el nombre

En una amplia pantalla, el diseñador coloca "Flight theatre home" a la derecha del pájaro. El desarrollador pone esas palabras en el mismo enlace y mantiene el texto alternativo original. El enlace ahora tiene dos fuentes de redacción idénticas. Inspeccionar el nombre accesible en el navegador. Esta es la tecnología de asistencia de cadena que se utiliza para identificar el elemento a una persona.

Si el texto visible ya nombra el teatro y el destino, dale a la imagen un alt vacío. Mantén la imagen y las palabras dentro de un enlace. Presiona Tab para moverte por el encabezado. Si la imagen y el texto eran enlaces separados antes, es posible que haya habido dos paradas en el camino a la misma página. Uno lo hará después de combinarlos. Pruebe el camino de regreso con Shift y Tab también.

Estrecha la ventana. En nuestro encabezado las palabras desaparecen para dejar espacio a un selector de fechas. Si la implementación las ha eliminado del árbol de accesibilidad también, el enlace contiene solo una imagen con un alt vacío. Un lector de pantalla puede ahora anunciar la URL. La versión ancha aún pasa la prueba. Por eso es importante la segunda medición.

Puedes mantener la etiqueta en el marcado y ocultarla visualmente en pantallas pequeñas utilizando un método que mantenga las palabras disponibles para la tecnología de asistencia. Si el enlace contiene solo una imagen de todos los tamaños, puede darle a esa imagen una alt útil. Amplíe la ventana nuevamente para asegurarse de haber evitado una segunda copia del nombre.

### Prueba el control por voz

El visitante ve «Flight» en la cinta y pronuncia esa palabra para activar el enlace. Si el desarrollador ha sobrescrito el nombre con `aria-label` y solo ha escrito «Inicio», el nombre accesible ya no incluye la pista visible. Vuelva a poner el nombre del teatro al principio. Compare el resultado con [criterio 2.5.3 en la etiqueta en el nombre](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html).

Un SVG incrustado directamente en la página necesita su propia comprobación. No tiene equivalente al atributo alt en un elemento img. Para este viaje, puede proporcionar el texto en el enlace y ocultar el dibujo redundante en el interior con `aria-hidden="true"`. Inspeccione el resultado. El atributo pertenece solo al gráfico. Ocultar todo el enlace podría dejar a los usuarios del teclado en un control que el lector de pantalla no puede explicar.

## Qué requisito de contraste se aplica al logotipo

La primera auditoría de cabecera puede poner las letras pálidas en la cinta en el mismo informe que el precio del boleto y el botón de compra. Mire esas entradas por separado. [WCAG 2.2 criterio 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) hace una excepción para el texto que es parte de un logotipo o marca. Ese criterio no establece una relación mínima para la letra en la marca.

Para el texto normal de una página, el umbral habitual del nivel AA es de 4,5 a 1. Para el texto grande, según la definición de las WCAG, es de 3 a 1. Comprueba por separado la línea gris «Empieza a las 7 de la tarde» junto al pájaro. Incluso si el diseñador exporta ambos archivos en un solo archivo, los visitantes aún necesitan la hora de inicio. Mueva la programación al texto ordinario que el editor puede actualizar.

Los controles y los gráficos tienen un [criterio separado, 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). Para obtener la información visual necesaria para identificar un control y su estado, compruebe una relación de 3 a 1 con respecto a los colores adyacentes, teniendo en cuenta las excepciones en el criterio. Nuestro teatro tiene un botón de fecha representado por un calendario solo. Mide los trazos del calendario contra el botón. El tratamiento especial de las letras en la cinta no te dice nada sobre esos trazos.

Incluso cuando las palabras de la cinta no tengan un mínimo formal, intente leerlas bajo las condiciones del visitante. En un póster, el ave blanca aterriza sobre un área brillante de una fotografía de escenario. Ajuste el cultivo. Si el problema se repite con el próximo espectáculo, déle a la marca su propio fondo o reserve un lugar permanente fuera de la fotografía.

Muestra el primer plano y el fondo desde el estado real de la página. Un panel translúcido sobre una fotografía da diferentes pares de colores bajo diferentes letras. Compruebe la zona más clara detrás de las letras blancas y la más oscura detrás de las oscuras. Guarde una captura de pantalla con el ancho de la ventana. Un solo color de marca en un informe dejará a un colega incapaz de reproducir el resultado.

:::tip Qué revela la escala de grises
Haz una copia en escala de grises del encabezado. ¿Puedes distinguir las alas de la cinta y decir qué lugar se selecciona? Una distinción perdida te da un lugar para investigar. Un [logotipo monocromático](../cherno-belyj-logotip/) ayuda a aislar la silueta. Ninguno de los ejercicios simula todo tipo de visión de color o reemplaza una medición de contraste.
:::

## Si el color es lo único que distingue las sedes

El teatro tiene un escenario principal y un escenario de estudio. Un pájaro aparece en azul y el otro en verde. El público tiene que recordar la clave en la parte superior y usar el color de cada fila para averiguar a dónde ir. A mayor zoom la tecla está fuera de la ventana. Incluso las personas que pueden ver claramente ambos colores pueden dirigirse a la dirección equivocada.

Escribe el escenario al lado de cada actuación. Incluye la dirección y la entrada en la confirmación. Los regulares pueden escanear por color y los recién llegados pueden leer las palabras. Cubre la parte superior del calendario con la mano e intenta elegir dos actuaciones en el mismo escenario. Abre el boleto y compara el nombre del escenario con el horario.

Si el espacio es estrecho, elija etiquetas cortas que tengan sentido sin la clave. "Principal" y "Estudio" funcionan bajo un encabezado que dice "Etapa". Las iniciales individuales en aves similares necesitan otra explicación. Compruebe lo que sucede cuando las tarjetas se apilan en una columna y el encabezado de la columna desaparece.

:::warning El icono de la pestaña cumple otra función
Prueba el pájaro sin su pequeña cinta de 16 píxeles en un fondo claro y oscuro. Si todo lo que ves es una mancha, prepara una [versión compacta](../adaptivnyj-logotip/). Esto te ayuda a elegir un [favicon](../favicon-v-poiske-i-nejrosetyah/). El enlace de encabezado todavía necesita un nombre útil y un enfoque visible.
:::

## Cómo localizar los límites del enlace sin ratón

Comienza en la barra de direcciones y usa Tab. Graba cuando veas el foco en el logotipo. ¿Puedes ver el contorno sobre un encabezado blanco y un [fondo oscuro](../logotip-dlya-temnoj-temy/)? ¿Un contenedor redondeado sujeta las esquinas? Pulsa Intro y comprueba la página a la que llegas.

Desplácese hacia abajo en el horario y vuelva al logotipo con el teclado. Un banner adhesivo que anuncia un cambio de horario puede cubrirlo. [Criterio 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) en el nivel AA requiere que el contenido creado por el autor nunca debe oscurecer completamente el componente enfocado. Para este teatro, el objetivo es mantener el pájaro entero y el contorno visible para que el visitante pueda decir dónde están.

Cambie a tocar. Resalta los límites del enlace en el inspector. El dibujo puede tener 18 píxeles de ancho, mientras que el relleno dentro del enlace da un objetivo de 36 por 36. El espacio fuera del enlace no cuenta para su área. Encuentra dónde comienza el botón de fecha adyacente.

[WCAG 2.2 criterio 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) establece una línea base de 24 por 24 CSS píxeles en el nivel AA. Las excepciones incluyen el espaciado entre los objetivos. Si tiene espacio, amplíe el enlace en sí. Para un diseño denso, compare sus objetivos con los ejemplos de círculo en la explicación del criterio.

### Qué cambia al ampliar la página

Duplica el zoom del navegador. En nuestro encabezado, los botones ahora forman una segunda fila. Una tira translúcida debajo solía superponerse solo al borde de una foto. Cuando el pájaro recibe el enfoque, la parte inferior de su contorno ahora coincide con esa tira. Pulse Tab y volver atrás. Si puede ver el cambio en una sola dirección, capturar ambas paradas en secuencia.

Abra el menú y ciérrelo con el teclado. ¿Dónde vuelve el enfoque? Si un menú llena la pantalla mientras el contorno del enfoque se mueve detrás de él, grabe un problema de navegación separado. Mejorar el contraste del ave dejará ese problema intacto.

Pruebe un tema de contraste del sistema si el equipo de prueba lo ofrece. Compare el vínculo antes y después de que reciba el foco. En el tema estándar, el diseñador usó solo una sombra. Los colores del sistema pueden eliminar la sombra. Dale al enlace enfocado un contorno explícito y repite la ruta a través del menú. Marca los botones adyacentes que comparten el estilo.

Dele al desarrollador dos capturas de pantalla de la misma área. Mostrar el foco en el elemento anterior en el primero y el pájaro en el segundo. Incluya la secuencia de teclas y la configuración de zoom. Una sola captura de pantalla sin contorno deja al desarrollador adivinando dónde estaba el enfoque.

## Cómo explicar el problema al equipo de desarrollo

Reemplace "logotipo inaccesible" por una acción reproducible. Por ejemplo, en la página de rendimiento con un ancho de ventana de 360 píxeles, el primer enlace después del enlace de omisión se lee como una URL. Con 960 píxeles, se lee como "Vuelo a casa en el teatro". Adjunta el árbol de accesibilidad para ambos anchos y el nombre que esperas escuchar en ambos casos.

Grabar el sistema operativo, navegador y lector de pantalla. El anuncio exacto de un rol de enlace puede variar. Pídale a alguien que regrese de una página de rendimiento a la página principal, seleccione el escenario del estudio y encuentre la dirección en un boleto. Déjelos terminar sin pistas sobre el pájaro.

Si regresan con éxito y eligen el lugar equivocado, vuelva a revisar las etiquetas en el programa. Si nombran el escenario correcto y pierden el enlace mientras usa el teclado, inspeccione el contorno y el orden de enfoque. Cada resultado le da al equipo un lugar específico para comenzar. Registra qué viaje has probado para que el resto del sitio pueda ser auditado por separado.