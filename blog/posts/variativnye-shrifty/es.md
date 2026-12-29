---
title: Fuentes variables para webs y logotipos. Cómo ajustar el grosor y la anchura
description: Explora los ejes wght, wdth y opsz, configura la fuente en CSS y prueba los saltos de línea en móviles. Calcula cuándo un único archivo reduce el tráfico de datos.
tags: Tipografía, Fuentes variables, Web
---
El título «Exposición de ilustración de libros» cabía en dos líneas. Al añadir «japonesa», la última palabra pasó a una tercera. El diseñador quiere estrechar un poco las letras sin cambiar su altura. Con un eje de anchura basta un ajuste. Si solo varía el grosor, la etiqueta «Variable» junto al nombre de la fuente no le servirá.

Una fuente variable almacena varios dibujos de letras en un archivo junto con los datos que un programa utiliza para construir estilos intermedios. El diseñador de tipos decide qué cambios están disponibles. Leeremos esos ajustes, elegiremos los valores para un sitio web de exhibición y le daremos al desarrollador lo que necesita para reproducir el resultado.

## Por qué cabe un peso 525 entre Regular y Bold

Un diseñador que trabaja con archivos estáticos puede recibir Regular en el peso 400 y Bold en 700. Les gustaría enfatizar un poco más que la copia del cuerpo. Pueden buscar un estilo Medio separado o intentar otra forma de llamar la atención. Con un eje de peso variable que va de 300 a 800, pueden probar 500, 525 y 550 sin cambiar archivos.

Compara esos tres valores en la línea "Admisión por invitación". Mira las letras con aberturas estrechas para ver si todavía hay espacio entre trazos. En palabras con líneas verticales consecutivas, comprueba la facilidad con la que puedes distinguir letras adyacentes y reduce el texto al tamaño de una foto. Una diferencia que apenas notó en un póster puede ser decisiva en un texto pequeño.

![Ag con grosores 400, 525 y 700](/assets/blog/variativnye-shrifty/example.webp "Compara el espacio interior de las dos letras. Las tres muestras usan el mismo tamaño de fuente.")

El software calcula el diseño intermedio utilizando datos en la fuente. Agregar un contorno a las letras existentes produce un resultado diferente. El borde exterior crece en cada dirección y los espacios interiores se reducen. Un diseñador de tipo variable puede ajustar los trazos horizontales y verticales de manera diferente y cambiar el espaciado y los detalles individuales. Es por eso que dos fuentes configuradas en 525 pueden verse muy diferentes en peso.

## Qué ejes buscar en la descripción de una fuente

Cada eje tiene una etiqueta corta de cuatro caracteres. Es útil cuando el editor usa una etiqueta traducida, la descripción de la fuente dice Ancho y su desarrollador pregunta por la gama `wdth`. Comience con cinco etiquetas en la [guía de fuentes variable](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Fonts/Variable_fonts).

| Eje | Qué cambios | Dónde probar |
| --- | --- | --- |
| `wght` | Peso de carrera | Copia corporal y énfasis en un párrafo |
| `wdth` | Ancho de las letras | Un nombre largo en una tarjeta estrecha |
| `opsz` | Tamaño óptico, un diseño adecuado para un tamaño de texto particular | Una frase en un título y un encabezado grande |
| `slnt` | Ángulo de inclinación | Proyectando partes de letras vecinas |
| `ital` | Elección de estilos verticales e cursivos | Letras minúsculas en una cita |

Compara las dos últimas filas. Una letra inclinada puede conservar su construcción original. En cursiva un diseñador podría dibujarla de manera diferente. Coloca las formas vertical y cursiva de la minúscula Cirílica t una al lado de la otra en una tipografía con soporte Cirílico. Revisa la parte superior y cuenta los trazos verticales. Algunas familias cambian la forma en sí, otras simplemente la inclinan.

Un archivo en particular puede tener solo uno o dos ejes. A veces los estilos verticales vienen en un archivo y los cursiva en otro. Los parámetros personalizados también son posibles. Por ejemplo, un eje podría ajustar la redondez de las esquinas. Grabar su etiqueta sensible a mayúsculas y comprobar los límites con la fundición de tipos.Transferir valores desde otro tipo de letra simplemente porque las etiquetas coinciden puede ser arriesgado.

## Qué probar en la web de una exposición

Supongamos que tenemos un tipo de letra experimental con pesos de 300 a 800 y anchos de 80 a 110 por ciento. El diseñador también proporcionó un tamaño óptico para el estilo vertical. Las cursivas vienen por separado. Estos son supuestos para este ejemplo. Compruebe los rangos de su propio archivo y confirme que la licencia cubre el uso del sitio web antes de probar esta configuración.

Construye una página con una copia real de la exposición. Tomemos un título corto, "Libro", la larga "Exposición de ilustración japonesa de libros", el apellido, las fechas y los precios de las entradas de un artista con guión. Incluye el título "Etching, paper, 1968", una descripción de la galería y un botón "Comprar entrada". Para la versión rusa, incluye un nombre con la letra cirílica yo, un signo de rublo y un número de galería con el signo número. Es fácil perder estos caracteres si solo miras los especímenes latinos del proveedor.

Elija tres funciones. Para la descripción de la galería comience con 400, para el botón 550 y para el título 680. Mantenga el ancho habitual del 100 por ciento. Ponga copias anchas y estrechas de la misma página una al lado de la otra. Compáralos en la escala que leerán los visitantes. Es difícil juzgar los trazos finos de una captura de pantalla ampliada.

Mira primero la copia del cuerpo. Si los visitantes no pueden distinguir el tiempo de recorrido resaltado, aumente su peso de 550 a 600 y mire todo el párrafo nuevamente. El tiempo debe ser fácil de detectar sin interferir con las palabras circundantes. Una vez que hayas encontrado un par viable, inténtalo en el título del ticket. Eso te dice si la página necesita un cuarto estilo.

## Cómo encajar un título largo sin sacrificar la lectura

Ahora restaure la palabra "japonés". En la pantalla ancha el título parece natural. En un teléfono, "Ilustración" ocupa una tercera línea. Compruebe si eso es realmente un problema. Puede haber espacio en la tarjeta para un descanso significativo de tres líneas que sea más fácil de leer que dos líneas estrechas.

Haga dos tarjetas más estrechas con el mismo tamaño de fuente. Establezca la primera a 95 por ciento de ancho y la segunda a 90. Deje el espaciado de las letras. En el sitio ruso, mire las letras con varios tallos verticales y pares donde los trazos vecinos pueden fusionarse. Si los espacios delgados desaparecen, retroceda unos pasos. El control deslizante sigue los dibujos del diseñador de tipos. Escalar una imagen terminada horizontalmente cambiaría las proporciones de cada trazo.

Un ancho del 90 por ciento no garantiza que una línea de 300 píxeles ocupe exactamente 270 píxeles. Su longitud depende de las letras, sus combinaciones y el espaciado. Mide el resultado en un navegador. Si tienes dos líneas solo cuando la tarjeta tenía exactamente 320 píxeles de ancho, hazla un poco más estrecha. Puede aparecer un icono favorito al lado del texto o el usuario puede agrandarlo. Deja espacio para más envoltura.

Vamos a grabar una opción para el ejemplo. Vamos a mantener el título largo en 95 por ciento en tarjetas estrechas y permitir tres líneas. La página ancha mantiene su ancho regular. La palabra corta "Libro" permanece intacta. Un valor intermedio fue útil sin reducir la altura de las letras, a pesar de que reconsideramos el objetivo original de dos líneas.

## Cómo trasladar los ajustes al CSS

El desarrollador necesitará el archivo de fuente web, su versión y los rangos en la descripción. Aquí hay una declaración de ejemplo para nuestro hipotético estilo vertical. Sustituye tu propio apellido y ruta.

```css
@font-face {
  font-family: "Exhibit";
  src: url("/fonts/exhibit.woff2") format("woff2");
  font-style: normal;
  font-weight: 300 800;
  font-stretch: 80% 110%;
  font-display: swap;
}

.exhibit {
  font-family: "Exhibit", sans-serif;
  font-weight: 400;
  font-optical-sizing: auto;
}

.exhibit-title {
  font-weight: 680;
  font-stretch: 100%;
}

.exhibit-card-narrow .exhibit-title {
  font-stretch: 95%;
}
```

La clase `exhibit` va en la sección general de la exposición con el encabezado dentro. La tarjeta estrecha necesita un elemento padre con la clase `exhibit-card-narrow`. Con esta configuración, el diseñador decide qué tarjetas cambian de ancho. Cargar la fuente por sí sola no hará que las letras respondan al tamaño de la pantalla.

La declaración `@font-face` le dice al navegador qué valores puede proporcionar el archivo. Las reglas a continuación eligen configuraciones específicas para el texto. Si declara solo 400, el navegador obtiene información diferente sobre las capacidades de la familia. Cuando un control deslizante funciona en un editor pero todo el texto del sitio web se parece, compare estas líneas y el nombre del archivo cargado primero.

Las propiedades ordinarias de CSS son convenientes para parámetros comunes. La propiedad `font-variation-settings` de nivel inferior es útil para ejes personalizados. Si la misma regla incluye tanto `font-weight: 680` como `font-variation-settings: "wght" 400`, ha asignado valores conflictivos a un eje. Retire la segunda declaración y compruebe si la configuración de peso normal tiene efecto.

Compruebe un caso más. Un editor ha marcado una sola fecha dentro de la sección. Los estilos de encabezado siguen siendo los mismos, pero el pasaje enfatizado tiene su propio peso. Seleccione la fecha en sí y compare sus ajustes con la palabra vecina. Agregue una regla separada para enfatizar dentro de los encabezados si es necesario. Luego, abre un párrafo regular con una fecha en negrita y verifica que el cambio para el texto grande deje solo el texto pequeño.

## Por qué importa el tamaño óptico si ya elegiste el cuerpo de letra

Tome una leyenda corta debajo de una impresión y un encabezado de galería. Colóquelos juntos y amplíe temporalmente una captura de pantalla de la leyenda a la altura del encabezado. Con un eje `opsz`, el texto más pequeño puede tener aberturas más anchas, trazos finos más fuertes o más espacio entre letras. Los detalles dependen del tipo de letra.

La propiedad `font-optical-sizing: auto` permite al navegador elegir el tamaño óptico según el tamaño del texto cuando la fuente proporciona ese eje. Compárelo con `none`. Si no ves ninguna diferencia, comprueba el eje en el archivo cargado y comprueba si alguien lo ha arreglado manualmente. Lee el título en un teléfono a escala normal. Mantenga el dimensionamiento automático si las letras pequeñas se leen claramente y el envoltorio aún funciona.

## Cuándo un archivo reduce el peso de la página

Usemos tamaños de archivo hipotéticos para ver qué medir en su proyecto. Digamos que un estilo vertical estático toma 32 KB, otros 34 KB y un tercero 36 KB. Eso es 102 KB juntos. Un archivo variable con los mismos caracteres toma 78 KB. Si la primera página usa los tres estilos, guarda 24 KB en archivos de fuente.

Ahora el visitante abre una página con un párrafo que requiere solo el primer archivo. La opción cambia. La versión estática necesita 32 KB, la variable uno 78 KB. La diferencia de 46 KB ahora favorece a la versión estática. Si la programación usa citas en cursiva, agregue cursiva a la opción correspondiente. Compare los mismos scripts, formatos y conjuntos de caracteres.

Compruebe el cálculo en el panel de red de las herramientas de desarrollo de su navegador. Abra la página con una caché vacía, filtre las fuentes y registre los datos transferidos. Repita en la página de entradas y cuando se mueve entre galerías con la caché habitual. También observe cómo se envuelve el encabezado después de cargar. Nuestro artículo sobre [diseño web de menor impacto](../ekologichnyj-veb-dizajn/) cubre otras formas de reducir las descargas.

## Cómo averiguar por qué desaparece la fuente en el móvil

Un caso particularmente engañoso es cuando el título de la exposición inglesa coincide con el diseño y el ruso de repente se ve más amplio. Ambos elementos especifican la misma familia. Seleccione el texto en ruso en las herramientas de desarrollo y vea qué fuente se representa realmente para esos caracteres. La familia solicitada puede diferir del archivo que proporciona una letra en particular.

Imagine que el vendedor prepara archivos latinos y cirílicos separados. El desarrollador incluyó uno para ahorrar ancho de banda. La página de muestra contenía solo letras y números latinos, por lo que el error surgió con los títulos reales. Compruebe el segundo archivo y vuelva a probar con la palabra rusa para "exposición", un apellido y un precio. A veces, un signo de rublo solo regala la fuente de reserva.

Otra causa aparece en una conexión lenta. Mientras se carga la fuente principal, el navegador puede mostrar una reserva. Las letras más anchas hacen que el encabezado ocupe tres líneas al principio, luego se reduce a dos y cambia el botón debajo de él. Abra la página con la regulación de la red y grabe la pantalla. Toca lentamente y observa la posición del botón antes y después del intercambio.

Compara familias de reserva en el título más largo y elige una con una longitud de línea más corta y una altura de letra. Intenta reservar espacio para otra línea debajo del título. Luego, vuelve a ampliar el texto en el navegador y comprueba que el precio y el botón siguen disponibles. Si tuvieras que recortar el título para solucionar el problema, vuelve a revisar el diseño de la tarjeta.

Si todo lo que tienes de la exposición anterior es una foto del póster, intenta [identificar el tipo de letra de una imagen](../kak-uznat-shrift-logotipa/). Una coincidencia cercana en las formas de las letras no te dirá qué archivo usó el diseñador. Pregunte por la versión y la configuración del eje.

## Qué conservar en el logotipo y qué anotar en la guía

Para la exposición, puede establecer el nombre corto en la misma familia, elegir un peso exacto y ajustar el espaciado entre letras individuales. Mantenga un original con texto editable. Para una [marca](../wordmark-logo/) estática, haga una copia con las letras esbozadas. Después de convertir las letras en rutas, los controles deslizantes de fuente ya no se aplican a esa copia.

Para una [marca dinámica](../dinamicheskij-logotip/), decida qué parámetros pueden cambiar. En una secuencia de título de la exposición, las letras podrían expandirse del 95 al 105 por ciento a un peso constante. Compruebe ambos extremos, marcos intermedios y una versión fija. En el punto más ancho, la última letra debe permanecer en el marco. Guarde un dibujo aprobado para el póster impreso.

En el [sistema de diseño de marca](../dizajn-sistema-brenda/) mantenga el título largo original, la configuración de los dos anchos de tarjeta, el tamaño de fuente, la altura de la línea y una captura de pantalla del resultado. Agregue el nombre de archivo y la versión. El siguiente diseñador puede abrir la página, insertar un nuevo título de exposición y ver qué propiedad cambiar si una palabra termina en la tercera línea de nuevo.