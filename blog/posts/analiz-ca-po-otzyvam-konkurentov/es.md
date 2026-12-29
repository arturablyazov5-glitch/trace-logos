---
title: Cómo Scrape Competitor Comentarios en 2 minutos y Construir Audience Investigación de ellos
description: Cómo exportar 800 reseñas de Yandex Maps, Avito y Telegram en un solo archivo en dos minutos, ejecutarlos a través de un aviso listo y obtener titulares, un bloque de FAQ y posicionamiento.
tags: Marketing, Herramientas, ¿Cómo?
---
El cliente dice: "nuestra ventaja es la calidad y un enfoque personal". Eso se convierte en un titular de la mitad del mercado ya utiliza, y la página de aterrizaje infravalora. La fuente es lo que falla aquí: las ventajas fueron escritas desde el cliente, mientras que otra persona paga por el producto.

La redacción que vende se encuentra en el abierto, dentro de las reseñas de sus competidores. Allí la gente describe en sus propias palabras lo que temieron antes de ordenar, lo que compararon, por qué dejaron su proveedor anterior y lo que terminó importando. Un titular construido de esas tierras de acoso, porque el lector lo escribió ellos mismos.

El valor de una revisión depende de cuántas personas diferentes repiten el mismo pensamiento. Una persona que se queja de los plazos es una anécdota. Cuarenta de ochocientos quejas de los plazos es el 5% del público y una sección de héroes listos. La frecuencia sólo se puede contar en todo el conjunto, por lo que la investigación del público se ejecuta en una tarea aburrida: conseguir ochocientas reseñas de la página de alguien más.

## Por qué las críticas de capturas producen investigación débil

El proceso habitual parece: un marketer abre la tarjeta de un competidor en [Yandex Maps](../../logos/map/yandexmaps/), lee las primeras pantallas, capturas de pantalla lo que se destaca y deja las imágenes en una carpeta. Una hora más tarde hay cuarenta capturas de pantalla, y una docena de citas lo hacen en el documento del cliente.

Esas docenas de citas se convierten en la base del posicionamiento. Fueron escogidas por lo vívida que era el texto, y nadie contó frecuencia, porque no había nada que contar: nadie leyó los ochocientos. Así que un dolor mencionado tres veces va a la sección del héroe mientras que el que aparece en cada quinta revisión permanece invisible.

La segunda pérdida es la búsqueda. Una captura de pantalla no puede ser registrada por palabra, y las partes más valiosas de una revisión se encuentran exactamente de esa manera —a través de frases de disparador: "Yo tenía miedo", "Pensé que", "yo solía comprar", "yo esperaba", "lo único". Cada una de esas marcas una objeción, un miedo o una comparación con un proveedor anterior, que es el punto completo del ejercicio. Una carpeta de imágenes no le da ninguna de ella.

Así que el primer paso es convertir las opiniones en texto con el que Ctrl+F puede trabajar. Copiar-paste es la manera obvia, y ahí es donde se pone frustrante.

## ¿Por qué una lista de revisión se niega a copiar en su totalidad

Las plataformas hacen largas listas con desplazamiento virtual. Sólo las tarjetas actualmente en pantalla viven en la marca de página, más un pequeño búfer arriba y abajo; todo el pasado pergamino se elimina del documento. El navegador copias que marca, por lo que "selecciona todo" agarra dos docenas de tarjetas — el resto físicamente no están en la página en ese momento.

El segundo límite se desploma texto. Una larga revisión se corta en el botón "Más", y el portapapeles obtiene exactamente lo que es visible. Hasta que se haga clic en ese botón, el texto completo no está en el marcador. Eso duele dos veces: las largas críticas son las útiles, donde una persona pone todo el relato de selección, mientras que las notas cortas de cinco estrellas son inútiles para la investigación.

El tercer problema aparece durante el desplazamiento manual: las tarjetas se re-rendered, por lo que una sola revisión fácilmente aterriza en el documento dos veces. A las ochocientas filas duplica la superficie cuando usted comienza a contar y "no tiene nada que ver con los plazos" resulta ser 60 en lugar de 43, tomando la conclusión del 5% con él.

Las rutas oficiales tampoco cierran la tarea. [Yandex Business](../../logos/ads/yandexbusiness/) dashboard muestra su organización y se mantiene en silencio sobre la de al lado, mientras que los vecinos son precisamente a quién le importa. [Avito](../../logos/market/avito/) tiene una API con una sección "Ratings and reviews", pero las claves se emiten para su propia cuenta de vendedor y otro vendedor se mantiene fuera del alcance. Un raspador Python de crecimiento familiar sobrevive hasta el próximo rediseño de la plataforma, convirtiendo un trabajo de un solo paso en un proyecto lateral con proxies y captchas.

Mientras tanto, el navegador ya ha dibujado cada revisión que usted necesita en su pantalla. Tomando desde allí tiene sentido.

## Cómo raspar las opiniones de un competidor en dos minutos

La extensión funciona dentro de la pestaña abierta: desplaza la lista para usted, expande textos colapsados, deja duplicados y guarda el resultado a un archivo. No hay claves de API, no proxies, no desarrollador.

[Opiniones Exportador](../../tools/extensions/reviews-exporter/) es un [Chrome](../../logos/search/chrome/) extensión que hace esto en tres plataformas: las opiniones de una organización sobre [Yandex Maps](../../logos/map/yandexmaps/), las opiniones de un vendedor en [Avito](../../logos/market/avito/) y los comentarios sobre un post de canal en [Telegram](../../logos/social/telegram/) Web. Un botón "Revisiones de color" aparece junto a la lista, la página se desplaza por sí misma, y al final pulsa "Descargar archivo".

:::tip Un minuto para instalar
1. Descargar el archivo del [página de extensión](../../tools/extensions/reviews-exporter/) y deshacerlo en una carpeta permanente.
2. Abierto `chrome://extensions` en [Chrome](../../logos/search/chrome/) y enciende "Modo de desarrollador" en la esquina superior derecha.
3. Haga clic en "Load desempaquetado" y seleccione la carpeta desempaquetada.
4. Abrir una tarjeta de competidor en [Yandex Maps](../../logos/map/yandexmaps/), página de comentarios de un vendedor en [Avito](../../logos/market/avito/) o un hilo de discusión de un post en [Telegram](../../logos/social/telegram/) Web, luego presiona el botón de recogida.
:::

La salida es un archivo Markdown: un encabezado con los números, luego cada revisión en orden, numerado, con su fecha y puntuación.

```
# Reseñas

- **Empresa:** Muebles a medida «Ejemplo»
- **Reseñas recopiladas:** 812
- **Puntuación media:** 4,62/5

### Distribución por puntuación

- 5★: 640
- 4★: 92
- 3★: 38
- 2★: 17
- 1★: 25

---

## 1. María

- **Fecha:** 12 de junio de 2026
- **Puntuación:** 5/5
- **Reacciones:** 👍 3

Tardé mucho en elegir entre tres talleres. Me preocupaba que me entregaran la cocina sin…
```

El encabezado responde "donde empiezo a leer". Las reseñas de una y dos estrellas llevan los textos más largos: un cliente satisfecho escribe "gracias, todas geniales", mientras que alguien que fue decepcionado expone toda la historia — la comparación, las expectativas, la lista de lo que les importaba. En el ejemplo anterior son 42 las opiniones de 812, y dan más materia prima para ofertas que las seiscientas cinco estrellas.

Desde allí se abre el archivo en cualquier editor, idealmente en dos ventanas: el texto en una, el documento del cliente en la otra.

## Qué buscar: siete categorías y sus frases de disparador

La gente no declara sus necesidades en fórmulas hechas listas, por lo que el escaneo va por marcadores. Cada categoría abajo tiene sus propias palabras características, y el archivo se combe por ellos.

**Alabado por el producto.** La característica o resultado que la gente paga: "los frentes todavía se ven nuevos después de dos años", "ajustado perfectamente, sin huecos". Aquí es donde las promesas concretas provienen de en lugar de "calidad".

**Alabado sea el servicio.** Cómo se trató al cliente: velocidad de respuesta, entrega programada, visita al sitio del fin de semana. Busque "entregado", "respuesta", "regresado". Material para el bloque de trabajo.

**Quejas.** El dolor de su competidor y su titular. Los marcadores son claros: "deadlines", "tenían que esperar", "se redimieron". Cada queja frecuente se desarrolla en una declaración sobre usted: "deadline en el contrato, con una penalización por cada día de retraso".

**Objeciones.** Lo que impidió que la gente decidiera. Busque "Pensé que", "Dudé", "Parecía". Cada objeción encontrada es una línea en el FAQ del sitio.

**Miedos.** Rooted en la experiencia anterior: "Yo tenía miedo", "los anteriores", "nos quemamos antes".Respuesta con una garantía, un reporte de fotos o un caso de la práctica.

**Criterios de decisión.** Lo que la gente comparó antes de comprar: "Elegí entre", "a diferencia", "los otros tenían". Una estructura lista para un bloque de comparación y una pista sobre qué parámetros vale la pena enumerar en absoluto.

**El proveedor anterior.** Por qué dejaron un competidor y por qué vinieron: "nosotros solíamos pedir", "nos cambiamos", "antes de que compramos".El material más valioso para posicionamiento, porque el cliente marca la diferencia en sí mismo.

Los mecánicos son simples: búsqueda por los marcadores de una categoría, mover las citas que encuentras en el documento, contar cuántas veces aparece cada pensamiento. Aquí es donde el archivo se paga por sí mismo — la búsqueda de ochocientos comentarios toma minutos, mientras que leerlos a mano toma dos noches.

## Cómo las citas se convierten en titulares y bloques

Las citas crudas no venden al cliente por sí solas, por lo que la interpretación viene siguiente, y sigue una regla: una queja frecuente sobre un competidor se convierte en una promesa afirmativa, una objeción frecuente se convierte en una pregunta con una respuesta, un criterio de decisión frecuente se convierte en un parámetro de comparación.

En la práctica parece esto. El archivo de un fabricante de muebles tiene 47 opiniones mencionando los plazos, 31 de los cuales se quejan de una fecha empuje. Así que la sección del héroe obtiene "Una cocina en 30 días laborables. La fecha está en el contrato, con 1% de descuento por cada día de retraso" en lugar de "muebles personalizados de calidad". La promesa es específica, respaldada por un proceso, y cierra un dolor que medimos.

Luego 19 reseñas que contienen "fue asustado" producen el bloque de garantías: las personas temían que las mediciones no coincidieran con el alcoba. La respuesta es una visita al sitio libre y un dibujo firmado antes de que comience la producción.Otras 24 reseñas con "elección entre" muestran que las personas comparan los materiales delanteros y la longitud de la garantía, por lo que esos dos parámetros pertenecen a la tabla de comparación, incluso cuando el cliente prefiere hablar de otros.

Recoge a cada competidor que puedes alcanzar en lugar de uno: de diez a quince cartas en un nicho es un par de horas de trabajo y varios miles de comentarios en la entrada. Volumen cambia la imagen cualitativamente. Una queja que repite a través de los quince marca un dolor en toda la industria, y la sección del héroe lo cierra. Una queja que los vecinos consiguen y su cliente no entra en el bloque de posicionamiento. Alaba a los vecinos recibir y su cliente nunca menciona se convierte en una pregunta para que no hacer más adelante.

## Cuando las opiniones se agotan: donde más vive la redacción

Mapas y sitios de revisión cubren la demanda del consumidor, aunque hay muchos nichos vacíos allí. Entonces la fuente se convierte en comentarios en [Telegram](../../logos/social/telegram/): bajo el post de un competidor o un canal de la industria, la gente argumenta, hace preguntas y comparte experiencia en las mismas categorías que las opiniones, sólo más libremente. La extensión recoge todo el hilo de discusión junto con el texto de correo, fecha, vistas y reacciones en el encabezado, y marca adjuntos en comentarios como líneas separadas.

Para B2B esta es a menudo la única fuente disponible: un proveedor de equipo no tendrá ochocientas reseñas en Maps, sin embargo un post en un canal profesional tendrá treinta comentarios llenos de objeciones concretas de la contratación. La gente escribe allí exactamente lo que escribiría en una reseña.

## Un aviso listo: quince archivos, un informe

Quince archivos de mil reseñas cada uno son inalterables a mano, parada completa. Un modelo de lenguaje ayuda aquí, con una caveat: cuenta y agrupa bien, e interpreta mal.

Cargue cada archivo recogido de una vez [Claude](../../logos/ai/claude/) — lleva quince de ellos en una conversación sin perderlos a mitad de camino. [ChatGPT](../../logos/ai/chatgpt/) maneja también, sólo se deriva en resumir en lugar de contar con más a menudo en archivos largos. El impulso vale la pena tomar todo:

```
Lee y analiza todas las reseñas de los archivos adjuntos.

Entrégame lo siguiente.

1. Las 5 a 10 frases más frecuentes y el número de veces que aparece cada una.

2. Una lista de los 10 a 15 motivos de queja más frecuentes.

3. Una lista de los 10 a 15 aspectos que más agradecen o valoran los clientes.

4. Otras observaciones útiles que hayas extraído de las reseñas.
```

Cada artículo allí gana su lugar. La primera entrega la frecuencia para la colección entera fue: el modelo cuenta repeticiones y nombres un número, y ese número toma un segundo para verificar por la búsqueda del archivo. La segunda y tercera dividieron esas repeticiones en dolores y alabanzas, que es decir en titulares y el bloque de trabajo. La cuarta captura lo que cayó fuera de las siete categorías, y que es generalmente donde un argumento inesperado para el cliente viene.

Exigiendo el conteo es la parte clave. Sin ella el modelo responde en generalidades como "muchos clientes mencionan la entrega lenta", y aterrizas de vuelta en la situación que hace que las capturas de pantalla sean inútiles.

Dibujar las conclusiones sobre ofertas usted mismo. Un modelo propone frases mediadas que leen suavemente y vende peor que una sentencia de cliente en vivo. Por la misma razón, no le des los titulares: todo el poder de este método está hablando en las palabras de su audiencia, y los lectores mancha Texto generado por la AI más rápido de lo que esperabas.

:::warning Los límites
Las reseñas se publican abiertamente, y recogerlas para análisis está bien. Pero el archivo lleva nombres de autores, por lo que se queda dentro del equipo en lugar de viajar a chats compartidos, y nunca se convierte en una lista de correo de autores de revisión. Anonymize citas antes de entrar en una presentación de clientes.
:::

## ¿Dónde empezar hoy?

Tome el proyecto en el que está trabajando ahora mismo. Encuentre de diez a quince competidores en [Yandex Maps](../../logos/map/yandexmaps/) o [Avito](../../logos/market/avito/), recoger un archivo de cada tarjeta y leer primero las reseñas de una y dos estrellas. Ese paso por sí solo supera una docena de frases que aparecen en ningún sitio en el nicho.

Luego ejecuta los archivos a través de las siete categorías, cuenta las frecuencias y mueve todo lo que aparece más de cinco veces en el documento del cliente. Ese documento también vende su trabajo: el cliente ve números y citas en lugar de "nosotros analizamos el público objetivo".

[Instala la extensión](../../tools/extensions/reviews-exporter/) y recoger su primer archivo hoy — una tarjeta toma un par de minutos, mientras que recoger los argumentos para una sección de héroe generalmente toma una semana.
