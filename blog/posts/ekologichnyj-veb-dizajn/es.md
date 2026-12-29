---
title: Diseño web sostenible. Cómo medir y reducir la transferencia de datos
description: Mide cuántos datos transfiere un sitio en la primera visita y al volver. Usa un catálogo de ejemplo para priorizar cambios en la cabecera, las fichas y la galería.
tags: Diseño, Optimización, Web
---
El logotipo de la cabecera de tu web pesa 300 KB. Una desarrolladora ha encontrado el original vectorial de 10 KB. Si el sitio registra cien mil páginas vistas al mes, ¿cuántos datos ahorrarás con el cambio? La respuesta «29 GB» solo vale si cada visita obliga a descargar la imagen completa por la red.

Abre un segundo producto en la misma tienda. El encabezado todavía está allí, pero el navegador puede haber recuperado la imagen de la memoria. Mientras tanto, veinte nuevas miniaturas han aparecido debajo de la foto del producto. Mientras el diseñador limpia las rutas del logotipo, el comprador descarga una muestra completa de productos. Una grabación de un viaje de compras puede ayudarlo a decidir qué abordar primero.

## Qué puedes medir en tu web

El diseño web sostenible comienza con una pregunta sobre los recursos. Para que alguien elija un producto, un servidor almacena y sirve fotografías, la red lleva datos y un dispositivo decodifica imágenes y dibuja la página. Podemos eliminar parte de ese trabajo. Un comprador que comprueba el tamaño de un maletero probablemente tenga poco uso para un video sobre la creación de cada par en las recomendaciones.

Cada parte del sistema tiene sus propios costos. En el navegador puede ver qué archivos solicitó y cuántos bytes recibió. En el servidor puede contar cuántas veces generó la misma miniatura. En un teléfono, puede verificar si un clip sigue reproduciéndose después de que alguien se desplaza por él. Ningún contador cubre las tres observaciones.

Comencemos con la transferencia de datos. Es fácil de medir antes y después de un cambio en la misma máquina. Un registro del navegador no puede decirle de dónde obtuvo su electricidad un centro de datos, cuánta energía entró en enfriamiento o cuánta carga compartida de la red se debe atribuir a una visita. Nuestro resultado será kilobytes para una selección de productos. Estimar las emisiones requeriría un modelo separado con supuestos explícitos.

Escribe una tarea de prueba que un colega pueda repetir. Supongamos que un comprador abre el catálogo desde un marcador, elige un par de botas marrones, revisa la tabla de tallas, vuelve y abre un segundo par. Necesitan un primer plano de la suela solo para ese segundo par. Deje de grabar allí. Todas las figuras a continuación son ilustrativas. Sustituye las lecturas de tu navegador a medida que avanzas.

## Cómo registrar la primera visita sin alterar la segunda

Abra las herramientas de desarrollo en [Chrome](../../logos/search/chrome/) antes de visitar el sitio. En el panel Red, active Preserve registro para que el movimiento a otra página mantenga filas anteriores. Registre el ancho de ventana, el zoom, la densidad de píxeles y el tipo de conexión. Si el sitio muestra selecciones aleatorias, elija una sección con un conjunto estable de productos para esta prueba.

Comience en un nuevo perfil sin visitas anteriores a esta tienda. Deje desmarcada la opción Deshabilitar caché. El navegador buscará archivos en la primera página y podrá reutilizarlos durante la compra. Una carrera separada con caché desactivado puede ayudar con el diagnóstico. Déjalo desactivado durante todo el viaje y crearás una serie artificial de primeras visitas.

Nota cuando cada acción comienza y termina. En la parte inferior del panel, comprueba la transferencia total sin filtro. A continuación, selecciona imágenes y comprueba su cuota. La referencia [Panel de red](https://developer.chrome.com/docs/devtools/network/reference/) describe columnas, filtros y la barra de resumen. El filtrado cambia las cifras en la parte inferior, así que anote qué solicitudes estaba mirando junto a cada número.

Busque el archivo de encabezado. Compare la dirección completa en la primera y segunda páginas, el estado de la respuesta y la columna Tamaño. Una etiqueta de memoria caché de disco o memoria explica por qué un logotipo apareció en la pantalla sin transferir ningún bytes de imagen. Una respuesta 304 significa que el navegador se puso en contacto con el servidor para verificar y puede reutilizar una copia guardada. Los encabezados todavía viajaban por la red.

:::tip Si no encuentras la fila del logotipo
Seleccione la imagen en la página con el inspector. Vea si tiene una dirección separada. Inline SVG viene con el HTML. Una imagen codificada como una URL de datos podría vivir dentro de una hoja de estilos. Cambia al documento correspondiente y comprueba su tamaño de transferencia. El mismo marcado en línea repetido en varios documentos viajará con cada uno de ellos.
:::

Ahora borre la lista de solicitudes en el panel mientras mantiene los datos del sitio en el navegador. Inicie la ruta nuevamente con una visita regular desde el marcador. Haga las mismas paradas y abra la misma fotografía. Evite una recarga difícil. Ahora tiene dos grabaciones para ayudar a separar las descargas únicas de los costos recurrentes.

## Cuánto se ahorra al sustituir una imagen

Volver a la imagen de cabecera de 300 KB. Para simplificar, usaremos unidades decimales y contaremos solo los cuerpos de respuesta transferidos. Supongamos que ambos archivos permanecen en la caché por igual tiempo, el navegador los solicita en las mismas circunstancias y el tamaño del vector ya refleja la compresión de transferencia. Cada descarga completa ahorra 290 KB.

| Lo que pasó durante el mes | Transferencias completas | Variación |
|---|---|---|
| Una descarga en cada vista de página | 100,000 | 29 GB |
| Una descarga por cada cinco vistas | 20,000 | 5,8 GB |
| La mayoría de los visitantes regresaron con una copia guardada, dejando cinco mil descargas completas. | 5,000 | 1,45 GB |

¿Qué fila se acerca más a su tienda? Dos grabaciones locales no pueden decirle. Pida al equipo datos agregados para el mismo mes por URL de imagen, tamaño de respuesta y estado. Si una red de entrega de contenido sirve a los archivos, obtenga datos del lado que responde a los visitantes. Un servidor de origen puede enviar una copia a un nodo intermedio que sirve a muchos compradores.

![Ahorro de datos con 100 000, 20 000 y 5 000 descargas](/assets/blog/ekologichnyj-veb-dizajn/example.webp "Cada descarga completa ahorra 290 KB. Con 100 000 descargas completas se ahorran 29 GB.")

Separa las respuestas completas ordinarias de las respuestas sin un cuerpo. Si el servidor ofrece varios tamaños o formatos en una URL, compare los volúmenes reales para cada grupo. Sin estadísticas, tenga en cuenta varios escenarios en el cálculo. A veces puede elegir entre tareas simplemente sabiendo cuántas descargas traerían su nivel de beneficios.

Digamos que veinte miniaturas de recomendación pesan 45 KB cada una. En las dimensiones correctas cada una tomará 16 KB. Cargar toda la fila ahorra 580 KB. Eso es exactamente dos ahorros de logotipo de 290 KB. Si los compradores descargan toda la fila diez mil veces al mes, el resultado coincide con el reemplazo del logotipo en la segunda fila de la tabla.

Pero la grabación del teléfono muestra solo cuatro miniaturas. El resto está esperando a que alguien se desplace. Multiplicar 580 KB por el recuento de vistas del producto repetiría nuestro error original. Suma las transferencias reales de miniaturas individuales. Con cuatro descargas completas ahorras 116 KB por vista. Ahora vale la pena comprobar cuántos compradores llegan a esa fila y qué imágenes llegan demasiado pronto.

## Dónde se esconden los originales en un catálogo

Ordena las imágenes por el tamaño transferido. Abre el más pesado y búscalo en la página. En nuestro ejemplo, una foto de 2.400 píxeles de ancho de la suela se encuentra en una franja debajo de la imagen principal. Se muestra a 80 píxeles de ancho CSS. Al hacer clic se abre un primer plano, por lo que el desarrollador decidió usar un archivo en ambos lugares.

Prepara una miniatura de prueba de 160 píxeles de ancho para una pantalla con dos píxeles físicos por píxel CSS. Deja que el archivo grande se cargue cuando alguien abra el primer plano. Repita el viaje. En la primera página del producto, el comprador solo obtiene la imagen única pequeña. En el segundo descarga ambos archivos. Averig. con qué frecuencia la descarga adicional vale la pena.

Supongamos que el original es de 600 KB y la miniatura es de 20 KB. Diez compradores de cada cien amplían la foto. El arreglo anterior tomó 60 MB para cien primeras visitas a la página del producto. El nuevo toma 2 MB para miniaturas y 6 MB para diez originales. Si cada comprador abre la foto, sin embargo, el total se convierte en 62 MB con una espera adicional al hacer clic. La decisión depende de la frecuencia con que la gente toma esa acción.

Para ver qué imagen ha seleccionado el navegador de las opciones disponibles, inspeccione la propiedad `currentSrc` del elemento de imagen y compare la URL con la entrada del panel. Si una pantalla estrecha sigue recibiendo un disparo amplio, compruebe la descripción en `sizes` contra el ancho de columna real. Fije primero la discrepancia. Es más fácil [comparar WebP con otros formatos](../chto-takoe-webp/) a dimensiones iguales.

Trata la imagen principal visible a la llegada de manera diferente. La carga perezosa puede retrasar el momento en que los compradores puedan ver las botas ellos mismos. Pregunta a un participante de la prueba cuándo podrían decirle el material y elegir un color. Grabar ese punto junto con el tamaño de la transferencia. Guardar datos ayuda a que los detalles poco o nada borrosos obliguen a alguien a abrir un primer plano de cada par.

### Por qué se descarga dos veces una imagen

El registro de un solo producto puede contener dos imágenes con direcciones diferentes y contenido idéntico. Expanda primero la columna Iniciador. Ayuda a identificar el documento o el script que activó la solicitud. En nuestro ejemplo, la HTML inicial contenía una foto de un par negro. Después de cargar, un script restauró la selección del comprador y sustituyó al par marrón. El comprador notó solo la segunda foto.

Prueba esa explicación con un perfil limpio y después de seleccionar un color. Si la segunda solicitud aparece solo en una visita de retorno, intente almacenar el color seleccionado en la URL del producto y mostrar la foto correspondiente inmediatamente. Abre el enlace marcado y comprueba que el color sigue siendo el correcto. Este cambio también ayuda a las personas que comparten un enlace a un par en particular con familiares o amigos.

Un síntoma similar puede tener una causa diferente. La página pide una imagen grande por adelantado y el navegador más tarde elige una más pequeña de un conjunto sensible. Encuentra la sugerencia de precarga en el documento original. En una página de prueba, alinee la fotografía con la selección de tamaño o quítela y mida de nuevo. Compare el tiempo en que aparece la fotografía principal. La sugerencia puede haber ayudado a pantallas anchas, así que repita el experimento en una también.

## Cuándo volver al logotipo

Mira las URLs del mismo emblema en el encabezado y el pie de página. En nuestra tienda ficticia tienen nombres diferentes porque dos personas los exportaron de forma independiente. Compare los dibujos, márgenes y colores con ambos fondos primero. Si el contenido coincide, use una dirección compartida para ambas ubicaciones. Compruebe el registro nuevamente después del cambio. El almacenamiento y la revalidación dependen de [configuración de almacenamiento en caché HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching).

Si la imagen recibe una nueva dirección en cada visita debido a una marca de tiempo actual, discuta una versión vinculada al contenido del archivo con su desarrollador. Un logotipo actualizado obtendrá una nueva dirección. Las páginas guardadas hace mucho tiempo pueden seguir haciendo referencia a la antigua. Compruebe dónde más está en uso el archivo antes de eliminarlo del servidor.

Para una geometría simple, compare [SVG y PNG](../svg-ili-png-dlya-logotipa/). Obtenga las rutas originales del diseñador. Incorporar una fotografía pesada en SVG mantiene los datos de la foto dentro de ella. Abra el archivo vectorial como texto y busque imágenes incrustadas. Cuando las descripciones de ruta de acceso largas representan la mayor parte del archivo, intente [optimizar el SVG](../kak-optimizirovat-svg/) en una copia.

Compara las letras más pequeñas, máscaras y bordes en fondos blancos y oscuros. Si la textura o un requisito de la plataforma requiere ilustraciones rasterizadas, consulta [cómo reducir el tamaño PNG](../kak-umenshit-ves-png/) mientras se conserva el diseño visible. Compara lo que el navegador realmente recibió a través de la red. La compresión del servidor puede cambiar la clasificación que obtendrías al mirar los tamaños de archivo en la carpeta de un diseñador.

El [catálogo Trace Logos](../../logos/) ilustra esta división del trabajo. Mostramos pequeñas vistas previas en la cuadrícula y mantenemos los archivos originales disponibles para descargar. Abre primero la cuadrícula, luego una marca individual y observa las solicitudes. Repita el experimento en tu tienda con la cuadrícula del producto y un primer plano. Eso te muestra exactamente cuándo los compradores gastan datos en detalles.

:::warning Qué deja fuera la tabla
El mismo volumen de transferencia puede ocultar diferentes cantidades de trabajo en el dispositivo. Compare un póster estático con la reproducción automática de un video que ya se ha descargado. Deje la página abierta después de desplazarse por ella y compruebe la reproducción y la actividad de la CPU. Si el clip se sigue reproduciendo fuera de la vista, pruebe una versión de clic para reproducir. Grabe eso como una observación separada.
:::

### Qué archivo revisar primero si hay una portada y un icono

Pesamos dos activos de nuestro blog y catálogo. La cubierta 1200 × 675 de nuestro [artículo WebP](../chto-takoe-webp/) toma 115.582 bytes en disco. El [icono vectorial VK](../../logos/social/vk/) toma 409 bytes. Recortar 1% de la cubierta ahorra alrededor de 1.156 bytes, casi tres veces el tamaño de todo el icono.

Ahora imagine que la portada está en caché y la página agrega una cadena aleatoria a la URL del icono en cada visita. En la siguiente página, una URL estable podría guardar una transferencia. Etiquetar las medidas. El tamaño de una carpeta de activos, una primera visita y una visita repetida responden a diferentes preguntas.

## Cómo conservar las mejoras al cambiar la colección

Dele al editor una página de producto de muestra con las dimensiones etiquetadas para las vistas de cuadrícula, galería y zoom. Identifique el original de cada imagen y los detalles que la gente necesita ver en la versión pequeña. Para nuestras botas, esas son las costuras en la puntera, la textura de cuero y el color del encaje. La próxima colección tendrá sus propias características distintivas, por lo que el editor necesita una forma de comparar versiones.

Establece un límite para un viaje específico utilizando los resultados de una prueba exitosa. Digamos que después de los cambios, navegar por dos pares tomó 2.4 MB en una primera visita y 400 KB en una repetición. Graba el teléfono que usaste y la foto que agrandaste. Un solo número sin esas condiciones le dirá a un colega poco en un mes.

Cuando se lance la nueva colección, repita la ruta y compare las transferencias más grandes en la parte superior de la lista. Si vuelve la fotografía original, abra la plantilla del producto. Si solo crecen las visitas repetidas, comience con URL y encabezados de respuesta. Si el tráfico se mantuvo nivelado pero el comprador amplía cada par, mire las miniaturas juntas. Esta vez valdría la pena devolverle a la fotografía algunos de esos kilobytes.