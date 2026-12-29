---
title: ¿Qué revelan las descargas sobre la demanda de logos?
description: Dos recuentos de Trace Logos difieren en 29.313 acciones. Examinamos qué registra cada contador y qué datos faltan para medir la popularidad de una marca.
tags: Descargas, Analítica, Logotipos
---
¿Cuántas veces se han descargado logotipos de [Trace Logos](../../logos/design/tracelogos/)? La exportación del 25 de diciembre de 2026 registra 113 528 descargas de archivos. Abre el apartado contiguo, también llamado «Descargas», y suma las cifras de cada logotipo. El resultado es 142 841. Hay una diferencia de casi treinta mil.

El segundo apartado nos indica qué marcas concentran más acciones en el catálogo. En la fecha del análisis, bastaban 27 fichas para superar la mitad del total. Si tienes una tarde para revisar unas decenas de archivos tras cambiar el proceso de exportación, empieza por ahí. Para elegir el formato más solicitado de cada marca harían falta más datos.

Repasemos las cifras desde el principio. Guardamos una [instantánea de los contadores del 25 de diciembre de 2026](/assets/blog/skachivaniya-i-spros/data.json). El campo measuredAt indica la hora UTC, dieciocho segundos después de la medianoche. Todas las cifras del artículo proceden de ese archivo. Las fichas de los logotipos y las clasificaciones se actualizan con cada compilación del sitio y pueden mostrar cifras distintas.

## De dónde salen las 29 313 acciones de diferencia

El accesorio tiene dos niveles de agregación. La sección de acciones da totales separados para archivos guardados y copias del portapapeles. Al preparar la exportación, el programa comprueba el formato de cada fila. SVG, PNG, ICO, WebP, PDF, EPS, AI, ICNS y ZIP entran en el primer total. Dos operaciones de copia para SVG y PNG pasan a la segunda. Los registros califican si su identificador comienza con Icon/.

En esta sección se descargan 113.528 y se copian otros 28.379. Suma las dos cifras. Obtenemos 141.907 acciones de esos tipos conocidos. Aproximadamente cuatro de cada cinco involucran archivos. Si eres responsable de la ventana de exportación y decides si quieres mantener el botón de copia prominente, la instantánea ya te da una razón para incluirla en la siguiente prueba.

El contador para iconos individuales tiene una regla más amplia. Para identificadores con el mismo prefijo, el script de compilación agrega valores en todas las variantes y formatos. Se salta la comprobación separada contra la lista de nueve extensiones y dos operaciones. El código del proyecto señala que este contador también incluye incrustaciones. La instantánea terminada ha perdido los detalles de las acciones individuales.

Ahora podemos terminar la resta. La diferencia entre la suma de los iconos individuales y las descargas de archivos es de 29.313. Las copias del portapapeles representan 28 379 de eso. El resto es 934. Sabemos que esas acciones lo convirtieron en el contraataque más amplio. Asignar la diferencia total a una operación específica sin una exportación detallada por formato sería una conjetura.

![Un contador mecánico del 25 de diciembre de 2026 suma 113.528, 28.379 y 934 para dar un total de 142.841.](/assets/blog/skachivaniya-i-spros/figure.webp "La parte azul indica las descargas de archivos y la turquesa, las copias. La franja dorada de la derecha representa las 934 acciones restantes.")

Haz una pausa aquí e intenta reconstruir una sola fila de los totales. Descubrir por qué eso falla también nos dice qué afirmaciones puede apoyar la tabla.

## ¿Cuántos archivos proceden de una aplicación de mensajería?

La instantánea muestra 10.240 para [Max](../../logos/social/max/). Imaginemos que tenemos justo este contador y los totales generales arriba. ¿Podrían todas las 10.240 acciones haber sido descargas de archivos? Hay espacio para ellos en 113.528. ¿Podrían todos ser una copia? El total de copias también es lo suficientemente grande. Ambos extremos se ajustan a las figuras visibles.

Comprueba la aritmética. En el primer escenario, las otras entradas comparten 103.288 descargas, las 28.379 copias y las 934 restantes. En el segundo comparten 113.528 descargas, 18.139 copias y el mismo resto. Ambos escenarios dejan 132 601 acciones para los vecinos. Conocer el total de la lista más grande no nos ayuda a elegir entre ellos.

:::widget icon-row
social/max
social/telegram
bank/sber
social/vk
market/ozon
:::

Podrías tomar el porcentaje total de descargas y multiplicarlo por el recuento de un listado. Con un pequeño redondeo se obtiene un número entero para cualquier participante. Eso asigna el mismo porcentaje de copias a cada listado. Sería idéntico para [Telegram](../../logos/social/telegram/) y [Sber](../../logos/bank/sber/) simplemente por la forma en que escribimos la fórmula. Probar esa suposición requeriría filas de formato separadas para cada marca.

Podemos extraer un poco más de información mirando a un grupo. Tome las primeras diez entradas. Suman 46.020 acciones. En toda la instantánea solo hay 29.313 acciones fuera de las descargas de archivos. Incluso si los diez primeros tienen cada uno de ellos, ese grupo todavía tiene al menos 16 707 descargas. Su límite superior es la suma completa de las diez entradas. El rango es amplio, pero ambos límites vienen directamente del archivo sin suposiciones sobre el comportamiento del usuario.

Busca las variantes de un mismo servicio entre los [logotipos de aplicaciones de mensajería](../logotipy-messendzherov/) y cuenta cuántas filas distintas ocupan en el archivo. Esa cifra te servirá para comprobar la agrupación.

## 27 filas reúnen la mitad del total

Nuestra siguiente pregunta no requiere desglose de formato. Queremos saber cuánta actividad de catálogo se concentra en unas pocas entradas. Abre la sección de descargas de nivel superior. Cada par tiene un identificador interno a la izquierda y un recuento acumulativo a la derecha. Tomamos solo estos pares y conservamos las llaves exactamente como están escritas. Mantenemos nombres y diferencias similares en la capitalización por separado.

La instantánea tiene 1.486 claves de este tipo. Ese es el número de registros con un contador acumulativo. Un participante que falta en el archivo nunca ingresa el cálculo. Para todas las acciones a continuación, la unidad sigue siendo una clave de exportación. Para medir la cobertura de todo el catálogo tendríamos que hacer coincidir las claves con una lista de páginas disponibles en la misma fecha.

Ordena las filas por el número de la derecha en orden descendente. En la siguiente columna, escriba un total en ejecución. La primera fila obtiene su propio valor. Para cada fila subsiguiente, sume su recuento al total anterior. En la parte inferior, comprueba si hay 142 841. Si accidentalmente incluyeste acciones también, encontrarás una gran contribución adicional allí.

| Primeras filas | Acciones acumuladas | Porcentaje del total |
| --- | --- | --- |
| 1 | 10 240 | 7,17 % |
| 5 | 30 550 | 21,39 % |
| 10 | 46 020 | 32,22 % |
| 20 | 64 455 | 45,12 % |
| 27 | 71 994 | 50,40 % |
| 50 | 85 824 | 60,08 % |
| 100 | 103 826 | 72,69 % |

La mitad del total es 71 420.5. En la fila 26 habíamos alcanzado sólo 71.098. El siguiente añadió 896 y nos llevó. De ahí viene la cifra inicial de 27. Es menos del dos por ciento de las filas. Si envía los primeros 27 archivos para verificaciones manuales, sus claves realmente representan más de la mitad de las acciones en la instantánea de origen. Su parte de futuras solicitudes sigue siendo desconocida.

Una diferencia más ayuda con la planificación. Los cincuenta principales contribuyen con 85.824 acciones. Los siguientes cincuenta juntos suman solo 18.002. Eso promedia alrededor de 360 por clave adicional. Si todavía no has marcado un solo archivo transparente o una marca de texto larga en esta etapa, puede ser útil elegir el siguiente lote según la construcción del diseño.

## Por qué la media es 96 y la mediana es siete

Divide todas las acciones por 1.486. El resultado es aproximadamente 96.12. Puedes elegir una lista al azar y concluir que sus siete acciones significan fracaso. Comprueba el medio de la lista ordenada. Con un número par de filas hay dos entradas centrales, números 743 y 744. Ambos contadores leen siete. Esa es la mediana.

En la parte inferior hay 273 filas con una sola acción. Un total de 654 filas tienen recuentos de uno a cinco. Juntos contribuyen con 1.449 acciones, poco más del uno por ciento de la suma. Eleva el límite superior a diez y el grupo crece a 822 filas. Eso ya es más de la mitad de las claves, aunque juntas contribuyeron con solo 2.732 acciones, aproximadamente el 1,91 % del total.

Es fácil confundir dos mitades diferentes aquí. Puedes alcanzar la mitad de las acciones en 27 filas desde la parte superior. Para inspeccionar la mitad de las teclas distintas se necesitan 743 filas de cada extremo. El primer enfoque funciona para comprobar archivos utilizados con frecuencia. El segundo ayuda a un equipo editorial a comprender la variedad de recursos de origen que maneja.

Toma la [colección de aplicaciones de mensajería](../../collections/messengers-social/). Varias entradas grandes cerca del inicio de la instantánea pertenecen a este grupo. Seleccionar por el contador combinado solo podría traer varias marcas cuadradas similares en el lote de prueba. A auditoría de logos también necesita una marca de palabras, una versión para un fondo oscuro y un archivo con proporciones inusuales. Las estadísticas no dan ninguna garantía de que su primer lote los incluirá.

## Qué nos diría otra fecha

Hasta ahora hemos utilizado una única instantánea acumulativa. No puede decirnos cuántas de las 273 acciones solitarias ocurrieron ayer. Considera dos claves de práctica. Uno tiene mil hoy y el otro doscientos. Hace una semana el primero tenía 995 y el segundo 20. El primero ganó cinco en una semana y el segundo 180. El primero todavía ocupa un lugar más alto en la tabla de hoy. Enviaría el segundo para una revisión de los cambios recientes.

Para repetir ese cálculo con datos en vivo, guarde otra instantánea utilizando las mismas reglas de conteo. Traiga ambas fechas en la misma zona horaria. Une filas en la llave completa. Cuando ambos lados tienen un valor, resta el recuento anterior del más reciente. Deja de lado cualquier diferencia negativa y comprueba si hay cambios en las teclas o en los métodos de conteo. Un signo menos solo apenas significa que alguien devolvió un logotipo.

Para una clave que aparece solo en el segundo archivo, se desconoce la fecha inicial. La página puede ser nueva. Anteriormente podría haber usado un nombre diferente. A Historia de las versiones de logo Ayuda aquí. Si una imagen cambia mientras la clave permanece igual, las acciones antiguas permanecen unidas a ella. Llamar a toda la demanda acumulada para el nuevo dibujo sería engañoso.

Incluso dos fechas no nos dan el número de personas diferentes. Alguien puede descargar un SVG y luego abrir otra versión y tomar un PNG. El programa graba dos acciones de archivo. Otra persona puede guardar un archivo y usarlo en varios proyectos. No tenemos información sobre su uso posterior. Dividir la suma por el número de visitantes no daría el porcentaje de diseñadores que eligieron la marca.

## Qué conviene precisar al preguntar por la popularidad

Los conteos de acciones tienen otra limitación que dos fechas no pueden resolver. No sabemos con qué frecuencia la gente incluso tuvo la oportunidad de elegir una marca en particular. Compara dos listas de práctica durante una semana. Uno apareció diez mil veces en una lista y el otro mil veces. El primero llevó a cien salvadas y el segundo cuarenta. El primero tiene más salva. El segundo tiene más salvadas por cada cien apariciones, cuatro contra uno.

Esa diferencia podría determinar la siguiente pieza de trabajo. Para facilitar la carga del servidor, comprueba el tamaño del archivo servido cien veces. Para decidir qué marca merece un juicio más alto en la lista, el segundo ya vale la pena echarle un vistazo. Para ese experimento también necesitaríamos conocer las circunstancias de cada apariencia. Una consulta de nombre exacta y un encuentro casual en la página de inicio dan diferentes razones para abrir un listado.

Para el siguiente informe, elegiría un lugar en el sitio y una acción por adelantado. Por ejemplo, solo tome los resultados de búsqueda y cuente las visitas a la página del logotipo desde una fila visible. Cada clave necesita un recuento de apariciones en la lista visible, su posición y el número de visitas. Compara las entradas que ocuparon posiciones similares para consultas similares. Las descargas desde la página del logotipo pueden ser un siguiente paso separado.

Este enfoque ayuda a investigar un cero. Si nadie vio la marca, cero visitas nos dice poco acerca de la elección. Si la gente lo vio a menudo y siguió abriendo un vecino, comience con la imagen, el nombre y la etiqueta. Un listado de personas que se abren y se van antes de ahorrar presenta un problema diferente. Un editor puede investigar primero los formatos disponibles. Nuestra instantánea carece de todos estos pasos intermedios. Todavía puede manejar una tarea para la cual las acciones completadas son suficientes.

## ¿Podemos afirmar que revisamos la mitad de las descargas?

Supongamos que un equipo editorial puede abrir treinta archivos manualmente después de un cambio de exportación. Tomaría las primeras 27 teclas de la tabla y las haría coincidir con su listado actual. Para los otros tres lugares elegiría diferentes casos usando la guía para entregar logotipos a un equipo. Tal vez una composición larga, una versión ligera sobre un fondo transparente y una marca con varias imágenes incrustadas. Si el primer grupo ya cubre esos casos, pase los tres puntos libres en otras características.

Dé el guardado y copiado de archivos a columnas separadas en el informe de prueba. Comprueba que el archivo se abre después de hacer clic en el botón y pegar el contenido del portapapeles en un documento en blanco. Grabar el nombre de la variante y el formato elegido. Eso inmediatamente le dice qué operación produjo un error. Un solo contador agregado en la página carece de ese detalle.

Antes de entregar el informe tacharía «Revisamos la mitad de las descargas». Las primeras 27 claves suman 71 994 acciones. Apliquemos la prueba de las diez primeras. Restando las 29 313 acciones de otros tipos, el mínimo queda en 42 681 descargas. El máximo es 71 994. La mitad de las descargas, 56 764, cae dentro del intervalo. Los datos admiten ambas respuestas.

Esta frase sí se sostiene. «Las primeras 27 claves concentraron el 50,40 % de todas las acciones sobre logotipos en los datos del 25 de diciembre de 2026».