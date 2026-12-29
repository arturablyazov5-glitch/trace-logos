---
title: Cómo creé Trace Logos y llegué a 29 788 visitas al mes desde los buscadores
description: De 84 iconos para mis diseños a un catálogo de 2161 logotipos. Comparto los informes de búsqueda, las páginas que atrajeron visitas, un fallo al exportar SVG y cómo conté las descargas.
tags: Caso práctico, Desarrollo, SEO
---
En julio de 2026, [Trace Logos](../../logos/design/tracelogos/) recibió 2562 visitas desde los buscadores. En noviembre fueron 29 788. La página que más clics consiguió ese mes en la búsqueda web de [Google](../../logos/search/google/) fue la [ficha en inglés del logotipo de Claude](/en/logos/ai/claude/). Al leer las consultas descubrí que la gente buscaba el icono en un formato concreto, ICO. Cuando empecé a reunir iconos para mis diseños, a mí me bastaba con un botón para copiar un SVG.

Soy [Rafael Mansurov](/rafael-mansurov/). Diseño y desarrollo sitios web para empresas. En este proyecto reuní los logotipos, escribí el código, creé las herramientas de diseño y me ocupé del posicionamiento orgánico. Voy a contar cómo averigüé qué venía a hacer la gente al sitio y qué cambié a partir de esos datos.

:::widget catalog-stats
:::

## Siempre acababa buscando los mismos logotipos

Al diseñar una página de pago necesito los logotipos de los medios de pago. Para la sección de contacto busco iconos de mensajería. En una fila de socios suele quedar mejor el logotipo completo, con el nombre de la empresa. A veces el socio solo me envía una URL. Tengo que entrar en su web, localizar una imagen que sirva y probarla sobre el fondo de mi diseño.

Me cansé de buscar en internet logotipos que ya había usado. Preparé un catálogo privado y le asigné un dominio para tenerlo todo a mano con un solo enlace. Después lo abrí al público.

La [primera versión que guardé el 19 de mayo de 2026](https://github.com/arturablyazov5-glitch/trace-logos/blob/9158fc1ca72ab9ef9880151170f6d756d1ef6f60/logos.json) contenía 84 iconos en 13 categorías. En la primera ficha, la de [Telegram](../../logos/social/telegram/), ya había incluido «телеграм», «телега», «тг» y «tg» como términos de búsqueda. Quería encontrar el icono con la primera palabra que se me ocurriera.

![Campo de búsqueda e iconos de mi primera colección](/assets/blog/trace-logos-case/archive.png "Esta colección conserva los iconos y términos de búsqueda que guardé el 19 de mayo de 2026. Diseñé la interfaz más tarde.")

En la [copia de aquella colección](/rafael-mansurov/collection-2026-05-19.json), el apodo ruso «телега» aparece junto al nombre de capa `Icon/Social/Telegram`. Cuando un archivo de [Figma](../../logos/design/figma/) contiene decenas de iconos diminutos, un nombre descriptivo ayuda a encontrar la capa correcta.

## Un logotipo puede tener varias versiones

Un icono cuadrado encaja bien en un botón de contacto. Ese mismo icono puede desentonar entre varios logotipos horizontales en una fila de socios. Quería comparar las dos versiones y elegir la que mejor funcionara en la composición.

Creé una página por marca y agrupé allí sus variantes. En ella se pueden comparar proporciones, elegir entre el símbolo y el logotipo completo, cambiar el color y descargar el archivo. Si añado otra versión, la dirección sigue siendo la misma.

:::widget logo-full
social/telegram
travel/aviasales
:::

Hasta para contar los logotipos tuve que tomar una decisión. En mi lista también figuraban los que pensaba añadir más adelante. El [20 de mayo corregí el contador](https://github.com/arturablyazov5-glitch/trace-logos/commit/7c485dfee65) para que solo incluyera los disponibles. El [catálogo del 31 de mayo](https://github.com/arturablyazov5-glitch/trace-logos/blob/5a811f14a514ef2ba98b9043c150f00dd8b86829/logos.json) tenía 440 registros, de los que solo 288 permitían descargar un archivo.

Organicé los datos por categorías. Cada registro contiene un nombre, otras formas de escribirlo, la ruta del archivo y, cuando la tengo, la URL de origen. Esos registros alimentan la web y el [catálogo público para desarrolladores](/logos.json). Cuando cambia un logotipo, actualizo el registro y la imagen. La próxima vez que genero el sitio, el cambio se aplica a todas las páginas correspondientes.

![El catálogo pasó de 84 iconos el 19 de mayo a 2161 logotipos el 25 de diciembre de 2026](/assets/blog/trace-logos-case/catalog-es.svg "Datos del catálogo en distintas fechas de 2026. Entre el 10 y el 25 de noviembre, el número de logotipos disponibles pasó de 819 a 1507.")

El mayor salto se produjo cuando [añadí 688 logotipos el 25 de noviembre](https://github.com/arturablyazov5-glitch/trace-logos/blob/2c2b68f4503c411e17a5def3f6b76779cd621d01/logos.json). Si hubiera contado los archivos, habría incluido las variantes de color y las miniaturas. Usé las [copias del catálogo de distintas fechas](/assets/blog/trace-logos-case/catalog.csv) y la [respuesta del servidor MCP del 25 de diciembre](/assets/blog/trace-logos-case/mcp-catalog.json). El servidor devolvió 2161 logotipos y 1918 [emojis](../../emoji/). El gráfico solo incluye los logotipos.

## Por qué le di una página a cada logotipo

La búsqueda por apodos me servía una vez dentro del catálogo. Quien llegaba desde un buscador ya había escrito lo que quería encontrar. Si lo enviaba a la página de inicio, le tocaba escribirlo de nuevo.

El [27 de mayo añadí las páginas de logotipos y categorías](https://github.com/arturablyazov5-glitch/trace-logos/commit/bcf2516c2bec33bce2f3c956e3569805968fb523). La [ficha de Telegram](../../logos/social/telegram/) reúne el logotipo, sus variantes y las opciones de exportación. Un diseñador puede enviarle el enlace directamente al compañero que necesita el archivo.

Para diseñar una página de pago quizá convenga más una [colección de logotipos de medios de pago](../../collections/payment-systems/). Si el tamaño de la imagen cambia al pegarla, puede servir una [guía para insertar un vector](../kak-vstavit-logotip-v-figma/). Enlacé las fichas, las colecciones y las guías para poder pasar de unas a otras en pleno trabajo.

### Qué ve un rastreador

Genero el HTML de cada dirección al compilar el sitio. La respuesta del servidor ya incluye el título, la descripción, el encabezado y los enlaces a los archivos. Se puede comprobar en el código fuente de la página con JavaScript desactivado.

Cada versión lingüística tiene su propia URL `canonical` y los enlaces `hreflang` conectan las traducciones. Describo la imagen en los datos estructurados e incluyo las fichas y las imágenes en el [mapa del sitio](/sitemap.xml). Al compilar, compruebo si hay URL duplicadas, páginas sin encabezado o enlaces rotos a archivos.

También consulto los informes de los buscadores. [Google Search Console](../../logos/search/google/) había clasificado varias páginas como «Descubierta, actualmente sin indexar». El buscador conocía esas URL, pero todavía no las había incorporado al índice. El 12 de octubre recibí la confirmación de que 1892 páginas habían superado la validación de ese problema.

![Aviso de validación de 1892 páginas de trace-logos.ru](/assets/blog/trace-logos-case/indexing.png "Fragmento del correo de Search Console del 12 de octubre de 2026. La cifra corresponde a una comprobación concreta. El total de páginas indexadas varía.")

## Cómo creció el tráfico orgánico

Instalé [Yandex Metrica](../../logos/ads/yandexmetrika/) el [12 de junio de 2026](https://github.com/arturablyazov5-glitch/trace-logos/commit/ffc464cf6fa). Comparé cinco meses completos, del 1 de julio al 30 de noviembre. En ese periodo el sitio recibió 118 194 visitas, **90 921 procedentes de búsquedas orgánicas**.

![Visitas mensuales desde los buscadores entre julio y noviembre de 2026](/assets/blog/trace-logos-case/organic-es.svg "En noviembre, Metrica registró 11,6 veces más visitas orgánicas que en julio. De junio y diciembre solo tenía datos parciales.")

| Mes | Todos los buscadores | Yandex | Google |
| --- | --- | --- | --- |
| Julio | 2 562 | 2 409 | 142 |
| Agosto | 11 980 | 11 254 | 694 |
| Septiembre | 21 190 | 17 469 | 3 597 |
| Octubre | 25 401 | 21 473 | 3 661 |
| Noviembre | 29 788 | 24 167 | 5 231 |

La primera columna numérica incluye otros buscadores, que aportaron 390 visitas en noviembre. Las 29 788 visitas de ese mes correspondieron a 25 843 visitantes. Usé la atribución al último clic, la hora de Moscú y el filtro de bots. El [CSV de los cinco meses](/assets/blog/trace-logos-case/organic.csv) separa las visitas de los visitantes.

Octubre me llamó la atención. Las visitas totales bajaron de 33 695 en septiembre a 30 772 en octubre. Las directas pasaron de 10 666 a 2996. Sin embargo, las visitas orgánicas aumentaron en 4211. Solo [Yandex](../../logos/search/yandex/) aportó 4004 de esas visitas adicionales. Si me hubiera fijado únicamente en el tráfico total, habría pasado por alto el crecimiento en los buscadores.

### Por qué páginas entraba la gente

Revisé [todas las páginas de entrada desde los buscadores](/assets/blog/trace-logos-case/entries.csv) durante los 28 días del 27 de noviembre al 24 de diciembre de 2026. De las 29 945 visitas orgánicas, **21 994, un 73,4 %, empezaron en la ficha de un logotipo**. Solo 173 comenzaron en una página de inicio.

![Las fichas de logotipos recibieron 21 994 entradas desde buscadores, los artículos 4087, las colecciones 962, otras páginas 2729 y las páginas de inicio 173](/assets/blog/trace-logos-case/entries-es.svg "Páginas de entrada en Metrica. Otras páginas incluyen herramientas, emojis y secciones del catálogo. Los porcentajes están redondeados.")

Agrupé las rutas por tipo de página en todos los idiomas. Solo la [ficha de Max en ruso](https://trace-logos.ru/logos/social/max/) recibió 1623 entradas. Otras 1024 visitas empezaron en mi [guía para crear emojis personalizados](https://trace-logos.ru/blog/kak-sdelat-svoi-emodzi-v-telegram/), 521 en la [colección de servicios de mensajería](https://trace-logos.ru/collections/messengers-social/) y 475 en la [herramienta para quitar marcas de agua](https://trace-logos.ru/tools/watermark/).

![Páginas de entrada desde buscadores en Yandex Metrica del 27 de noviembre al 24 de diciembre de 2026](/assets/blog/trace-logos-case/metrika-organic-entry-pages.png "La tabla bajo el gráfico muestra 29 945 visitas orgánicas. Las 37 318 de la parte superior incluyen todas las fuentes de esos 28 días. Al agrupar las URL por ruta, la ficha de Max pasa de 1622 a 1623 visitas.")

Ahora, cuando pruebo el sitio, abro una ficha en una pestaña nueva. Quien llega allí quizá nunca haya visto la portada. ¿Se entiende a la primera cómo elegir una variante y copiarla al diseño?

## Por qué dos informes daban cifras tan distintas

Los buscadores cuentan los clics en los resultados. Mi herramienta de analítica mide visitas. Por ejemplo, en noviembre [Metrica](../../logos/ads/yandexmetrika/) atribuyó 5231 visitas a [Google](../../logos/search/google/), mientras que el buscador registró 5655 clics en la búsqueda web.

La diferencia era mayor en [Yandex](../../logos/search/yandex/). Su [informe de Webmaster](/assets/blog/trace-logos-case/yandex.csv) registró 759 262 impresiones y 35 809 clics en noviembre. La analítica del sitio atribuyó 24 167 visitas a ese buscador el mismo mes. Para medir visitas uso una única herramienta de analítica. Para investigar consultas y páginas, consulto los informes de cada buscador.

![Clics diarios desde la búsqueda en Yandex Webmaster](/assets/blog/trace-logos-case/webmaster-search-clicks.png "Yandex Webmaster registró 117 809 clics del 19 de mayo al 22 de diciembre de 2026. Las primeras impresiones aparecen el 11 de junio.")

### Qué consultas trajeron visitantes desde Google

Comparé cuatro meses completos, de agosto a noviembre de 2026, según las fechas de Search Console en la zona horaria del Pacífico. En octubre los clics de la búsqueda web bajaron un 3,6 % respecto a septiembre. En noviembre subieron un 38,4 % respecto a octubre.

![Agosto, 759 clics. Septiembre, 4237. Octubre, 4085. Noviembre, 5655.](/assets/blog/trace-logos-case/search-es.svg "Sumas mensuales de los datos diarios de Search Console. Una misma persona puede hacer varios clics.")

| Mes de 2026 | Impresiones | Clics | Clics por cada 100 impresiones |
| --- | --- | --- | --- |
| [Agosto](/assets/blog/trace-logos-case/aug.png) | 55 829 | 759 | 1,36 |
| [Septiembre](/assets/blog/trace-logos-case/sep.png) | 354 184 | 4 237 | 1,20 |
| [Octubre](/assets/blog/trace-logos-case/oct.png) | 286 151 | 4 085 | 1,43 |
| [Noviembre](/assets/blog/trace-logos-case/nov.png) | 352 798 | 5 655 | 1,60 |

Los enlaces de la tabla abren fragmentos de los correos mensuales. El de septiembre muestra unos 4450 clics. La [exportación diaria](/assets/blog/trace-logos-case/search-daily.csv) del mismo mes suma 4237. No pude averiguar la causa de la diferencia, así que usé los datos diarios en toda la [comparación mensual](/assets/blog/trace-logos-case/search.csv). Los ejemplos de páginas y consultas que siguen proceden de los correos.

Dos colecciones encabezaron el [informe de agosto](/assets/blog/trace-logos-case/aug-pages.png). Los logotipos de plataformas de comercio electrónico recibieron 28 clics y los de bancos rusos, 26. Ambas páginas resuelven la necesidad que me llevó a reunir iconos. En una visita se pueden conseguir varios logotipos para la misma sección de una web.

En [septiembre](/assets/blog/trace-logos-case/sep-pages.png), mi [guía de símbolos y emojis para nombres de usuario](https://trace-logos.ru/blog/simvoly-i-emodzi-dlya-nika/) ocupó el primer puesto con 417 clics. En [octubre](/assets/blog/trace-logos-case/oct-pages.png) bajó a 226. Mientras tanto, la [ficha de Claude](/en/logos/ai/claude/) en inglés ganó 85 clics y llegó a 132.

En [noviembre](/assets/blog/trace-logos-case/nov-pages.png) esa ficha recibió 313 clics. La [página de Max](https://trace-logos.ru/logos/social/max/) en ruso recibió 125. Entre las [consultas de noviembre](/assets/blog/trace-logos-case/nov-queries.png) encontré `claude icon ico` y `claude ico file`, con 25 y 20 clics respectivamente.

Esas consultas me dieron una prueba útil para la interfaz. Si alguien especifica un formato en la búsqueda, debería ver enseguida si lo ofrezco. Compruebo lo fácil que resulta localizar la opción de exportación junto a la imagen. Ninguno de los dos informes me dice quién llegó a descargar un archivo ICO.

![Gráfico de rendimiento de Google Search Console con clics e impresiones de la búsqueda web](/assets/blog/trace-logos-case/gsc-performance.png "Búsqueda web del 19 de mayo al 23 de diciembre de 2026, hora del Pacífico. El informe muestra clics, impresiones, porcentaje de clics y posición media.")

Los [datos diarios](/assets/blog/trace-logos-case/search-history.csv) suman 22 312 clics y 1 528 659 impresiones durante ese periodo. La primera fila disponible corresponde al 9 de junio. La exportación no contiene registros anteriores.

En diciembre recibí un [aviso de 7000 clics en 28 días](/assets/blog/trace-logos-case/december.png) con fecha del 18 de diciembre de 2026. Ese intervalo se solapa con noviembre, así que lo dejé fuera del gráfico mensual.

### Una herramienta para fotos casi alcanzó al logotipo con más clics

También comparé [dos periodos consecutivos de 28 días](/assets/blog/trace-logos-case/web-28d.csv). El sitio recibió 4741 clics en la búsqueda web del 29 de octubre al 25 de noviembre de 2026 y 8679 del 26 de noviembre al 23 de diciembre. Me sorprendió la página para eliminar marcas de agua. Pasó de 2 clics a 442. En los mismos periodos, la [ficha de Claude](/en/logos/ai/claude/) en inglés pasó de 264 a 472.

Esa comparación me ayuda a decidir qué desarrollar después. Quien ya tiene una imagen quizá necesite ayuda para editarla.

## Por qué el mismo SVG se comportaba de dos formas al pegarlo en un diseño

En junio tenía dos botones con el texto «Copiar SVG». En el catálogo preparaba el vector para pegarlo en [Figma](../../logos/design/figma/). El botón de la ficha individual procesaba el archivo de otra manera.

En la [corrección del 9 de junio](https://github.com/arturablyazov5-glitch/trace-logos/commit/4a7e6c98181ff94785931c2fd4826b931b2b9771) se ve cómo añadí el nombre de la capa y fijé las dimensiones. Para un icono cuadrado usé 32 × 32 píxeles. Para un logotipo horizontal fijé la altura en 24 píxeles y calculé el ancho según la proporción original. Forzar un logotipo alargado a encajar en un cuadrado lo habría deformado antes de que el diseñador llegara a pegarlo.

Otro problema surgió con los espacios en los nombres de las imágenes. El [10 de octubre corregí la codificación de las URL](https://github.com/arturablyazov5-glitch/trace-logos/commit/763e7d61853eed92c4031392143d0dfcce800a12) en el mapa del sitio, los datos estructurados y el código de inserción. Es fácil pasar por alto ese fallo si solo se mira la imagen en la página.

## Cómo llevé el catálogo a las herramientas de diseño y al chat

Para copiar un logotipo aún tenía que alternar entre el navegador y el archivo de diseño. El 31 de mayo guardé en el repositorio la [primera versión del complemento](https://github.com/arturablyazov5-glitch/trace-logos/commit/bf1a3b6932a). [Al día siguiente](https://github.com/arturablyazov5-glitch/trace-logos/commit/49bb94e1c2e5747f3c843252815b02dbf23117b2) trabajé en las vistas previas, la opción de arrastrar imágenes al lienzo y la edición de colores. Con el [complemento para Figma](../../tools/figma-plugins/trace-logos/) se puede elegir una variante dentro del propio archivo de diseño.

Los desarrolladores trabajan en otro entorno. En octubre creé un [paquete de línea de comandos y una extensión para VS Code](../../developers/). Basta con ejecutar `npx trace-logos search telegram` en la terminal para encontrar la ficha. Las dos herramientas consultan el mismo catálogo, así que puedo añadir logotipos sin actualizar la extensión.

En diciembre conecté un [servidor MCP](../../mcp/) a la biblioteca para que un agente pudiera buscar archivos desde el chat. Lo probé con el apodo ruso «телега» y con el nombre en inglés. Ambas consultas devolvieron `logos/social/telegram`. La lista de variantes identificaba el logotipo horizontal y sus formatos disponibles. Esta es la [respuesta del 25 de diciembre](/assets/blog/trace-logos-case/mcp-search.json).

A veces la única pista que tengo es la web del socio. Creé un [buscador de logotipos por URL](../../tools/logo-finder/) que consulta primero el catálogo y, si hace falta, busca la imagen en el sitio. En el caso de [Aviasales](../../logos/travel/aviasales/), una dirección basta para conseguir el símbolo y el logotipo completo.

![Dos versiones de un logotipo encontradas a partir de la dirección de un sitio web](/assets/blog/logo-finder/es.webp "El buscador de logotipos ofrece opciones de descarga independientes para cada resultado.")

Expliqué este ejemplo en mi [guía para encontrar un logotipo en un sitio web](../kak-skachat-logotip-s-sajta/).

## Cómo cuento las descargas y las copias

### En qué hicieron clic quienes llegaron desde los buscadores

Volví a las mismas 29 945 visitas orgánicas del 27 de noviembre al 24 de diciembre de 2026. Esta vez consulté el informe de conversiones de [Metrica](../../logos/ads/yandexmetrika/) para dos botones.

| Botón | Visitas con clic | Porcentaje de visitas | Clics |
| --- | --- | --- | --- |
| Copiar SVG | 2 955 | 9,87 % | 4 646 |
| Descargar SVG | 463 | 1,55 % | 1 116 |

En casi una de cada diez visitas orgánicas alguien pulsó «Copiar SVG». Las visitas con un clic en copiar fueron 6,4 veces más frecuentes que las visitas con un clic en descargar. Por eso compruebo qué aparece en el lienzo al pegar. El clic por sí solo no confirma que la imagen se haya pegado o el archivo se haya transferido correctamente.

Transcribí [las cifras de esta tabla](/assets/blog/trace-logos-case/svg-goals.csv) de la interfaz de Metrica. Una misma persona podía hacer varios clics o usar ambos botones en una sola visita. Por eso presento los porcentajes por separado.

### Descargas y copias de todas las fuentes de tráfico

Registro por separado las descargas, las copias al portapapeles y las copias del código de inserción en [Supabase](../../logos/dev/supabase/). Mientras escribía este caso, comparé el total del panel con el desglose por formato. El panel indicaba 142 843 exportaciones. Contarlas todas como descargas habría inflado el resultado.

![Panel con un total de 142 843 exportaciones](/assets/blog/trace-logos-case/exports.png "Informe interno del 25 de diciembre de 2026 a las 03:13, hora de Moscú. El acumulado incluye registros históricos, por lo que su lista difiere del catálogo actual.")

Hasta ese momento contabilicé **113 530 descargas de archivos y 28 379 copias de SVG o PNG al portapapeles**. Excluí 933 copias del código de inserción y una copia de un símbolo. Quedaron 141 909 descargas y copias de logotipos. Aquí se puede consultar el [desglose por formato](/assets/blog/trace-logos-case/exports.csv). El contador no guarda la fecha exacta en que empezó a registrar datos.

Aproximadamente una de cada cinco acciones fue una copia al portapapeles. Eso explica por qué pruebo el pegado en un diseño con tanto cuidado como la descarga de archivos. Dividir esas acciones por los clics de búsqueda daría una tasa de conversión engañosa. El contador abarca todas las fuentes de tráfico y un periodo distinto.

## Qué aplico a los proyectos de mis clientes

Cuando hablamos de una web nueva, pido una consulta real de un cliente y el resultado que necesita. Supongamos que busca un plano técnico y conoce el número de pieza. Abro la página de la pieza en el móvil, elijo el modelo correcto e intento descargar el plano. Si tengo que volver a introducir el número de pieza, ya sé qué corregir.

Mediría por separado las entradas desde los buscadores y las visitas en las que se descargó un plano. Así, tras el lanzamiento, podría investigar dónde se detiene la gente. Es la misma prueba sencilla que dio origen a mi catálogo. Quería escribir una palabra conocida y pegar el icono correcto en mi diseño.

Para quienes estén preparando un sitio web, aquí explico [cómo trabajo con mis clientes, en ruso](/rafael-mansurov/#cooperation).