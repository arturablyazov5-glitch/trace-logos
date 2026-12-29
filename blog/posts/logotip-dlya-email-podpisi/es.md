---
title: Un Logo para una firma de correo electrónico — Cómo insertarlo Así que no se rompe
description: Cómo añadir un logotipo a una firma de correo electrónico: por qué no puede utilizar SVG, qué tamaño y formato elegir, cómo evitar un fondo blanco y una imagen "rota". Un desglose práctico para los clientes de Gmail, Outlook y correo.
tags: Logotipos, Correo electrónico, PNG
---
Una firma de correo electrónico es un pequeño pero notable escaparate de la marca: cada destinatario lo ve, a menudo varias veces en un hilo. Y es en el email que un logotipo se rompe con más frecuencia: a veces no se muestra en absoluto, a veces crece un rectángulo blanco, a veces "pesa" más que el propio email. Todos estos problemas tienen una causa: el correo electrónico no se construye como un navegador, y es el entorno más finito para la firma.

## Por qué un logotipo se rompe en el email

Para entender qué hacer, primero tenemos que ver por qué se rompe. Los diferentes clientes de correo — Gmail, Outlook, Apple Mail, aplicaciones móviles— muestran mensajes de su propia manera y capacidades muy cortadas, y por lo tanto cuatro fallas típicas. La primera: SVG no se muestra. La mayoría de los clientes, especialmente los basados en Outlook, no renderizan [SVG](../svg-ili-png-dlya-logotipa/), y el receptor ve espacio vacío en lugar de la marca. El segundo: un rectángulo blanco — si el logotipo está en un fondo opaco, un bloque blanco aparece alrededor de él en un tema de correo electrónico oscuro. El tercero: una imagen "rota" — si el logotipo vive en un enlace indisponible, un icono de imagen rota muestra en su lugar. Y el cuarto: un archivo pesado — un gran [PNG](../png-ili-jpg-chto-luchshe/) bloats cada email (en peso) en [cómo reducir el peso de PNG](../kak-umenshit-ves-png/)).

La trampa del email es que el autor ve su propia firma como perfecta — en su cliente, en su pantalla, en su tema. Pero los receptores lo abren en una docena de programas diferentes, y hay superficies lo que el autor no vio: en la empresa Outlook la marca desapareció, en el tema oscuro de un colega un sello blanco encendido alrededor de ella, en un teléfono la imagen no terminó carga y colgó como un icono "broken" de la pantalla.

## Qué formato y tamaño elegir

Cada uno de estos fallos sugiere directamente la solución. Como SVG no muestra, el formato tomado es raster — a **[PNG](../png-ili-jpg-chto-luchshe/) con fondo transparente**: se abre por todas partes y no da respaldo blanco (si usted necesita efectos o una foto, JPG es posible, pero sin transparencia; la diferencia - en [PNG o JPG - que es mejor](../png-ili-jpg-chto-luchshe/)). Desde que un archivo pesado daña, el tamaño se mantiene pequeño: una altura de 100-200 píxeles es generalmente suficiente, y la imagen se prepara para el tamaño real de la pantalla, no una gigante — el mismo principio que en un [logo adaptador](../adaptivnyj-logotip/), y también cuidado [peso](../ekologichnyj-veb-dizajn/). Y para que la marca se mantenga nítida en las pantallas densas, el PNG se exporta en 2× el tamaño necesario y un tamaño más pequeño establecido en la marca de firma.

:::warning No inserte SVG en una firma
El error más común es tomar el vector "correcto" [SVG](../svg-ili-png-dlya-logotipa/) e insertarlo en una firma, ya que para un vector web realmente es mejor. Pero en su pantalla se muestra, y para la mitad de los receptores - no, porque su cliente de correo no lo entiende. Para el correo electrónico el logotipo se exporta siempre a [PNG](../png-ili-jpg-chto-luchshe/); SVG mientras tanto se mantiene como la fuente de la que se hace un PNG del tamaño necesario. La misma regla funciona aquí como en todas partes: el formato es elegido para el medio ambiente, no por el otro lado.
:::

## Fondo transparente y modo oscuro

El fondo merece una atención separada, porque muchos leen el email en un tema oscuro, y eso son dos trampas a la vez. Un fondo transparente es obligatorio — de lo contrario un rectángulo blanco aparece alrededor de la marca (cómo conseguirlo, en [un logotipo con fondo transparente](../logotip-s-prozrachnym-fonom/); y si no hay versión lista, el fondo se elimina, como en [cómo quitar un fondo de una imagen](../kak-ubrat-fon-s-kartinki/)). Pero un fondo transparente por sí solo no es suficiente: un logotipo oscuro en un fondo oscuro de correo electrónico simplemente desaparecerá, por lo que se necesita una versión ligera — el mismo principio que en [un logotipo para el modo oscuro](../logotip-dlya-temnoj-temy/). Una opción universalmente segura es una marca con un esquema de contraste o en un respaldo neutral de la firma misma, que lee tanto en luz como en oscuridad.

## Cómo insertar un logotipo en una firma

Cuando el archivo está listo, la inserción actual permanece, y se hace en pasos. Primero exporta un PNG del tamaño necesario con un fondo transparente. Luego coloca la imagen — ya sea subir a alojamiento confiable e insertar a través de un enlace absoluto, o añadirlo a través de la configuración del cliente de correo. A continuación, establece un enlace para que el logotipo sea clicable y conduce a la página web. Usted debe añadir texto completo — en caso de que la imagen no se carga, el resultado de la marca de correo electrónico de correo electrónico de correo electrónico de correo electrónico de correo electrónico de correo electrónico de correo electrónico de correo electrónico de correo electrónico de correo electrónico de correo electrónico de alta

:::tip Coincide con la firma de la marca
El logotipo, los colores y la fuente en la firma deben coincidir con el resto de la marca — sitio web, tarjeta de visita, social— porque una firma se ve más a menudo que mucho más. [coherencia](../soglasovannost-brenda/) no menos que diferentes versiones de marca en diferentes páginas del sitio. Una firma es tanto un punto de contacto como un [favicon](../favicon-v-poiske-i-nejrosetyah/) o un avatar, y merece el mismo cuidado.
:::

## La corta escapada

Un logotipo para una firma de correo electrónico se rompe con frecuencia porque el email es el entorno más finito para las imágenes: diferentes clientes cortan capacidades, no muestran SVG, y se comportan de forma diferente con el fondo. Por lo tanto, todas las soluciones: la marca se toma como un [PNG](../png-ili-jpg-chto-luchshe/) con un [transparente](../logotip-s-prozrachnym-fonom/) (no [SVG](../svg-ili-png-dlya-logotipa/)), pequeño en tamaño y luz, hecho clicable, y dado el texto alt. Modo oscuro está planificado para y una versión ligera preparado, y antes de utilizar la firma se prueba en diferentes clientes de correo. Y su estilo se mantiene unificado con la marca - parte de [coherencia](../soglasovannost-brenda/).

Puede descargar un logo, hacer una versión ligera y exportar un PNG para una firma en el [Trace Logo catálogo](../../logos/).
