---
title: Cómo publicar un estudio que otros puedan citar
description: ¿Qué significa que el blanco ocupe un 38 % de media? Delimitamos la muestra de logos, explicamos el cálculo y dejamos los datos para comprobar el resultado.
tags: Investigación, Datos, Metodología
---
«De media, el 38 % de un logotipo es blanco». Tacharía ese titular de mi propio estudio. La cuenta está bien hecha, pero los resultados no permiten sacar esa conclusión sobre los logotipos en general.

Tomamos veinte archivos SVG concretos, los pusimos sobre fondo blanco y los renderizamos en cuadrados de 256 píxeles de lado. En ocho de las imágenes resultantes, más de la mitad de los píxeles eran de color blanco puro. La proporción media de blanco en los veinte archivos fue del 37,96 %. La mediana fue mucho menor, apenas un 17,61 %. Cada dato merece citarse en un contexto distinto.

Partiremos de una pregunta que se hizo un diseñador en el trabajo y llegaremos a una hoja de cálculo abierta a todos. Pondremos a prueba el método, cambiaremos una condición y veremos qué conclusión se sostiene. Para repetir el experimento, descarga el [CSV con los recuentos originales](/assets/blog/issledovanie-dlya-citirovaniya/pixels.csv). Contiene veinte filas. Solo una columna exige conocer los nombres de los archivos. Puedes comprobar el resto con una calculadora corriente.

## Para qué contamos los píxeles blancos

Imagina una galería de aplicaciones de muestra. Cada ejemplo tiene una baldosa blanca cuadrada con una marca en ella. Algunos azulejos se parecen a botones de colores. Otros casi desaparecen en la página blanca. Un diseñador propone una línea fina alrededor de cada azulejo. Un desarrollador pregunta con qué frecuencia ocurre realmente ese problema.

Podríamos abordar la cuestión de varias maneras. Comprueba si un fondo blanco toca cada borde. Mide el contraste entre las áreas más claras y la página. Pídele a un grupo de personas que arreglen las marcas por el tamaño percibido. Empezamos con una pregunta más pequeña. ¿En cuántas fichas terminadas coincide al menos la mitad del área con el fondo de la página en color?

Esto nos dice inmediatamente qué medir. Una abertura blanca en una letra también entra en el conteo. Si hay una sombra gris apenas visible cerca del borde, esos píxeles ya no coinciden exactamente. Ambos detalles pueden importarle al diseñador, así que dejaremos la decisión sobre la frontera abierta por ahora.

![Veinte iconos con sus porcentajes de píxeles de blanco puro. Entre los ocho en los que el blanco supera el 50 % están Apple, Nike, Figma y Notion.](/assets/blog/issledovanie-dlya-citirovaniya/tiles.webp "Reducimos las imágenes para compararlas. Los valores se calcularon sobre las versiones de 256 × 256 píxeles antes de montar la ilustración.")

## Cómo delimitar la muestra

Buscamos deliberadamente diferentes construcciones. Tomamos varias aplicaciones con fondos de colores, varias siluetas negras en campos de luz y marcas hechas de piezas de colores separadas. Añadimos servicios con letras reconocibles. Es un conjunto conveniente para encontrar casos extremos. El resultado depende de cuántos ejemplos de cada tipo entraron en la carpeta.

Mirar [Spotify](../../logos/media/spotify/) y [Apple](../../logos/tech/apple/). En un archivo un campo de color ocupa la mayor parte del cuadrado. En el otro espacio en blanco rodea una silueta. Recoge veinte ejemplos de uno solo de estos tipos y obtendrás una media muy diferente. Dar solo el tamaño de la muestra sin explicar la selección dejaría a los lectores con la falsa impresión de una muestra aleatoria.

:::widget icon-row
media/spotify
tech/apple
design/figma
market/avito
:::

Mantuvimos el nombre de cada archivo del catálogo. Extraiga la lista de la primera columna. Incluye: [Figma](../../logos/design/figma/) y [Avito](../../logos/market/avito/). Para una prueba propia, reemplaza cuatro entradas con cuatro nuevos archivos de la [colección de herramientas de diseño](../../collections/design-tools/). Escribe por qué elegiste esos cuatro antes de hacer la aritmética. Luego, vuelve a calcular la medida. Eso se convierte en su extensión de la investigación con una muestra diferente.

Una marca a menudo tiene varias versiones. Un nombre completo, un emblema compacto y una sola aplicación de color pueden diferir mucho en área. Usamos los archivos primarios nombrados en el CSV. Una ruta a la versión correcta y la fecha de la copia importan más aquí que una larga descripción promocional de la empresa. Recopilamos los datos en una copia local del catálogo el 26 de diciembre de 2026. Si la fuente ha cambiado, compare primero el dibujo. El número antiguo pertenece al archivo antiguo.

## Cuatro condiciones para repetir la prueba

Empieza con el [Figma](../../logos/design/figma/) fuente. Su nombre en la tabla es `figma.svg`. Lo abrimos con Sharp 0.34.5 con una densidad de entrada de 300. Establecemos un cuadrado de salida de 256 por 256, usamos el ajuste `contain` y especificamos un fondo blanco. Este ajuste conserva las proporciones y rellena el espacio restante a un cuadrado. Colocamos áreas transparentes sobre blanco. Convertimos el resultado en sRGB y leemos los tres canales de cada píxel.

Para el primer recuento, un píxel blanco necesita tres valores de canal de 255. En el segundo, cada canal debe ser al menos 245. Un píxel con valores 255, 255 y 244 se queda corto en un canal. No hace que ninguno de los dos cuente. Comprobar solo la media de los tres canales habría admitido que era casi blanco. Un método que simplemente dice "colores claros" deja demasiado espacio para la interpretación.

Aquí hay un breve cálculo para un archivo. Guárdelo en un proyecto con Sharp instalado y coloca el SVG relevante al lado. Si su proceso ya ha convertido el archivo a PNG, comience comparando las dimensiones y el color de fondo. De lo contrario, puede pasar tiempo tratando de averiguar dónde entraron los márgenes adicionales.

```js
const sharp = require('sharp')
async function count(file) {
  const png = await sharp(file, {density: 300})
    .resize(256, 256, {fit: 'contain', background: 'white'})
    .flatten({background: 'white'})
    .removeAlpha().toColourspace('srgb').png().toBuffer()
  const rgb = await sharp(png).raw().toBuffer()
  let exact = 0, near = 0
  for (let i = 0; i < rgb.length; i += 3) {
    const low = Math.min(rgb[i], rgb[i+1], rgb[i+2])
    if (low === 255) exact++
    if (low >= 245) near++
  }
  return {file, exact, near, total: rgb.length / 3}
}
count('figma.svg').then(console.log)
```

Cada archivo nos dio 65.536 píxeles. En `figma.svg` exactamente 50.909 eran de color blanco puro. Divide ese número por 65.536 y multiplica por cien. El resultado es de aproximadamente 77.68 por ciento. La condición más permisiva elevó el conteo a 51,509. Un detalle útil para cualquiera que prepare un gráfico es que ambas columnas incluyen píxeles blancos puros. Si añadimos las columnas, se contarán dos veces.

Si recibes dos formatos, revisa [qué cambia al pasar de SVG a PNG](../svg-ili-png-dlya-logotipa/). Es posible que los bordes de la miniatura ya se hayan suavizado antes de la primera medición.

## La media, la mediana y la afirmación sobre la mitad

Ordena la hoja de cálculo por `exact_white`. Las entradas más pequeñas pertenecen a `tiktok.svg` y `puma.svg`. El primero tiene 4.846 píxeles y el segundo 4.919. En el otro extremo se encuentra `nike.svg` con 54,124. Hay una brecha considerable entre ellos. Para responder a nuestra pregunta de mosaico solo necesitamos las filas con un valor superior a 32.768.

Hay ocho de veinte. Si un archivo hubiera contenido exactamente la mitad de píxeles blancos, habríamos tenido que tenerlo en cuenta por separado. Al principio preguntamos por "al menos la mitad". En el corto resultado reportamos "más de la mitad". Comprueba la columna. No hay vínculos exactos aquí. En otra muestra, una palabra podría cambiar la respuesta.

| Pregunta editorial | Cálculo | Resultado |
| --- | --- | --- |
| ¿Cuántos iconos superaron la mitad? | Filas por encima del umbral | 8 de 20 |
| ¿Qué porcentaje del total de píxeles es blanco? | Píxeles blancos divididos entre 1.310.720 | 37,96 % |
| ¿Dónde está el centro de la lista ordenada? | Media de las posiciones 10 y 11 | 17,61 % |

El medio tiene una propiedad conveniente aquí. Todas las celdas tienen el mismo área. Puedes calcular cada uno de los veinte porcentajes primero y luego tomar su promedio, o dividir el total de píxeles blancos por el área total de inmediato. Obtendrás la misma respuesta. Mezclar archivos con lados de 32 y 1.024 píxeles en la carpeta y el archivo grande obtiene mucho más peso en el área combinada. Hay pocas razones para darle esa ventaja en una pregunta sobre azulejos iguales.

La mediana es fácil de comprobar a mano. El décimo lugar pertenece a `duolingo.svg` con 10.114 píxeles y el undécimo a `youtube.svg` con 12.968. El promedio de esas dos cifras es de 11.541. Divide por la zona. La brecha con la media general surgió porque ocho archivos con extensos campos blancos elevaron el total sustancialmente. En el medio de la lista ordenada todavía tenemos fotos con relativamente poco blanco.

## Cómo poner a prueba el resultado

"Solo contabas blanco puro. Los bordes alisados y las áreas cercanas a los contornos de luz tendrán píxeles casi idénticos". Cambia a la columna `near_white`. La media se eleva al 38,69 por ciento y la mediana al 17,71. Ocho archivos aún cruzan la mitad. Para la pregunta original sobre el recuento de mosaicos, la respuesta se mantuvo hasta este cambio particular de umbral.

Aquí hay una objeción más fuerte. Toma un cuadrado oscuro sólido y corta un gran agujero blanco en el medio. Ahora coloca un pequeño cuadrado oscuro en el centro de un campo blanco. Ajusta sus tamaños hasta que las cantidades de blanco coincidan. En una página blanca los bordes de la primera baldosa se destacarán perfectamente y los de la segunda se desvanecerán. Podríamos medir el área hasta el último píxel y aún así dar el consejo equivocado sobre una frontera.

Para el siguiente experimento contaría las coincidencias por separado a lo largo del perímetro exterior. Un cuadrado con un lado de 256 tiene 1,020 píxeles distintos si se cuenta cada esquina una vez. Entonces probaría una tira de varios píxeles de ancho. Esto responde a otra pregunta y merece su propia columna. La forma exacta en que eliges márgenes dentro de un SVG También puede afectar el resultado.

## Quitamos el logotipo con más blanco

Un revisor podría sospechar que una imagen sorprendente fue elegida deliberadamente para llevar a toda la conclusión. Eso es fácil de probar en nuestra exportación. Toma la fila con la mayoría de los píxeles blancos, elimínela temporalmente y vea si la sentencia anterior todavía tiene una base.

Quita `nike.svg`. Siete de diecinueve imágenes superan el umbral, un 36,8 %. ¿Qué superficie ocupa el blanco? La columna `exact_white` suma 443 368 píxeles de 1 245 184, el 35,61 %.

Devuelve ese archivo y quita `tiktok.svg` del otro extremo. Pasan ocho de diecinueve, un 42,1 %. Ahora hay 492 646 píxeles blancos de 1 245 184, el 39,56 %. En esta segunda prueba «más del cuarenta por ciento» es cierto para la cantidad de imágenes y falso para la superficie. Una palabra decide si el titular resiste la comprobación.

¿Cómo podrías usar ese rango? Supongamos que el equipo hubiera acordado crear un modo de visualización especial si al menos cuatro de cada diez azulejos resultaran en su mayoría blancos. Con la muestra completa la condición se mantiene exactamente en el límite. Cambia una sola entrada y la decisión podría cambiar. Primero pediría la lista de fichas reales en la pantalla planificada. Si sabes cuáles cuatro marcas aparecerán en la primera fila, revisa esas cuatro directamente y omite las suposiciones sobre el promedio.

Mantén las dos pruebas separadas de la tabla principal. No contienen nuevas observaciones. Simplemente mostramos cómo la respuesta depende del contenido de una pequeña colección. No hay motivos para presentar esos dos límites como una estimación estadística para todo el catálogo. Ayudan a un editor a ver por qué el título debe mantener las palabras de los veinte archivos seleccionados.

Este ejercicio tiene otro beneficio práctico. Cuando vuelvas a medir en un mes, agregar un nuevo logotipo y reemplazar el archivo fuente de una marca existente proporciona diferentes explicaciones para una figura cambiada. Mantén la lista de archivos para cada exportación y una fecha de verificación por separado. Podrás separar ambas causas y reportar la contribución de cada una.

## Qué datos necesita quien solo va a citar una línea

Para este artículo podríamos decir, "En una prueba de Trace Logos de veinte SVG primarios seleccionados deliberadamente, ocho imágenes contenían más de la mitad de píxeles blancos puros después de encajar en cuadrados blancos que miden 256 por 256". Si el espacio lo permite, incluya la fecha del conjunto de datos y un enlace al CSV. Si un editor corta las palabras sobre el fondo, la oración ya no contiene suficiente información para verificar el resultado.

Nuestro Estudio de las proporciones del logo Utiliza diferentes unidades. Allí la cuestión era si una palabra en particular encajaría en su espacio asignado. Es tentador llevar esos hallazgos al color del espacio vacío. Una marca denominativa ancha dejará tiras arriba y abajo. Sin el archivo en sí, sin embargo, no sabemos el color de su fondo. La nueva pregunta nos obligó a abrir las fuentes de nuevo.

Antes de publicar, entregue la hoja de trabajo a alguien que no participó en el cálculo. Pídales que encuentren la octava fila por encima del umbral, nombre los dos archivos del medio y explique qué le sucede a un píxel transparente. Si pueden hacer los tres, los lectores tienen más que un título listo. Pueden comprobar la conclusión, plantear una objeción precisa y calcular un resultado propio.