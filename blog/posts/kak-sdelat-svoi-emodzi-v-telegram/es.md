---
title: Cómo hacer Emoji personalizado y pegatinas en Telegram — Guía completa
description: Creando emoji y pegatinas personalizadas de Telegram: espectros de archivos, el bot @Stickers, paquetes estáticos y animados, emoji Premium para canales. Paso a paso.
tags: ¿Cómo?, Emoji, Telegram
---
In [Telegram](../../logos/social/telegram/) puede subir no sólo pegatinas sino su propio emoji — pequeñas imágenes insertadas directamente en el texto del mensaje que también funcionan como reacciones. Para las marcas es la merch gratis dentro del mensajero: su logotipo como emoji, reacciones de marca en un canal, un paquete de pegatina que se propaga a través de chats. Cubrimos tres rutas: una pegatina de una foto derecha en la aplicación, un paquete de su propio artwork a través del canal @Sticmoji para una costumbre.

:::note TL;DR
Una pegatina de una foto se hace a la derecha en la aplicación: el panel pegatina en cualquier chat → "+" → una foto → cortar el tema → añadir a un paquete. Paquetes de obras de arte preparadas, pegatinas animadas y emoji personalizado ir a través del oficial **@Stickers** bot. Pegatinas: PNG/WebP con un lado en **512** pixels (estático) o TGS/WebM (animado). Emoji personalizado: los mismos formatos, **100×100**. Cualquiera puede crear paquetes gratis; **utilizando** emoji personalizado en mensajes requiere Telegram Premium, aunque todos los vean en los mensajes de canal.
:::

## Pegatinas vs emoji personalizado

| | Pegatinas | Emoji personalizado |
| --- | --- | --- |
| Tamaño del archivo | 512×512 | 100×100 |
| Donde viven | como mensaje separado | dentro del texto, reacciones, estado |
| ¿Quién puede enviar? | todo el mundo, libre | Suscriptores Premium sólo |
| En los puestos de canal | — | visible para todos; los administradores con Premium pueden insertar |
| Formatos | PNG, WebP, TGS, WebM | el mismo |
| Por paquete | hasta 120 | hasta 200 |

La práctica de la toma para las marcas: un paquete de pegatina es una herramienta de acceso masivo (gratuito para todos), emoji personalizado son una herramienta de estilo de canal y estado. En emoji como un canal de marketing, ver [emoji en marketing](../emodzi-v-marketinge/).

## Cómo hacer una pegatina de Telegram en su teléfono en un minuto

La ruta más rápida no necesita ni un editor de gráficos ni el bot: Telegram tiene un editor de pegatina incorporado. Se toma cualquier foto de la galería de su teléfono y guarda la pegatina terminada directamente en su paquete.

1. Abra cualquier chat, Mensajes guardados por ejemplo, y toque el icono de pegatina en el campo de entrada.
2. En el panel de pegatina, grifo **"+"** y elige una foto.
3. El editor corta el tema principal y elimina el fondo en un solo toque.
4. Fijar los bordes con las herramientas borradas y restauradoras. La misma pantalla gira en un contorno blanco que da a la imagen el aspecto clásico pegatina.
5. Opcionalmente añadir texto, un dibujo, emoji u otras pegatinas en la parte superior.
6. Envíe la pegatina al chat o agréguela a un paquete. Para un nuevo paquete, elija un nombre.
7. Elija emoji que transmite la emoción de la pegatina. Telegram sugiere opciones basadas en la imagen, y el emoji elegido son cómo la pegatina se encuentra en el panel más adelante.

Un paquete hecho en el editor consigue su propio `t.me/addstickers/...` enlace para enviar a amigos o alfiler en un canal. Más pegatinas entran en el mismo paquete repitiendo los pasos.

## Cómo hacer una pegatina de una foto con un corte limpio

El corte automático busca el tema principal y lo separa del fondo. Cuanto más fácil es encontrar el borde, menos se fija a mano, así que compruebe la foto para tres cosas antes de abrir el editor:

- **El sujeto es grande y totalmente enmarcado.** Las orejas o las manos arojadas por el marco permanecen acolchadas en la pegatina.
- **El fondo es contrastante y sencillo.** Un gato de jengibre contra una pared lisa corta más limpio que el mismo gato en una alfombra de patrón.
- **El disparo es agudo.** Los bordes de borrego se convierten en un esquema de repelente que muestra incluso en una pequeña pegatina.

Si el editor elige el tema equivocado o toma un pedazo de fondo, acercarse con dos dedos y borrar las sobras a mano. Pelo, piel y objetos transparentes cortados peor. Para tales fotos, eliminar el fondo de antemano ([cómo eliminar un fondo](../kak-ubrat-fon-s-kartinki/)) y abrir un PNG transparente listo en el editor.

## Editor o bot: qué ruta para elegir

El editor maneja "una pegatina de una foto en un minuto". Un paquete de marca de obras de arte dibujadas, animación y emoji se construyen a través del bot @Stickers.

| | Editor de aplicaciones | @Stickers bot |
| --- | --- | --- |
| Fuente | una foto de la galería | PNG, WebP, TGS, archivos WebM |
| Preparación | ninguno | archivos a las especificaciones de Telegram |
| Mejor para | adhesivos personales de fotos | packs de marca, animación, emoji |

El resto de la guía cubre la segunda ruta: los archivos para el bot se preparan con antelación, y Telegram los revisa estrictamente.

## Recursos necesarios

El bot acepta sólo archivos que se reúnen [Requisitos oficiales de Telegram](https://core.telegram.org/stickers) y rechaza al resto con un error.

**Pegatinas estaticas:** PNG o WebP, 512×512 píxeles (un lado exactamente 512, el otro hasta 512), fondo transparente. [nuestra guía](../kak-ubrat-fon-s-kartinki/); por qué no JPG: [el artículo de los formatos](../png-ili-jpg-chto-luchshe/).

**Pegatinas animadas** TGS es la animación vectorial de Adobe After Effects, exportada con el plugin Bodymovin-TG: un lienzo 512×512, hasta 3 segundos, 60 FPS, enrollado, bajo 64 KB. WebM es vídeo VP9 de cualquier editor de vídeo: un lado a 512 píxeles, hasta 3 segundos, hasta 30 FPS, bajo 256 KB y **no hay pista de audio**. Una pista silenciosa todavía cuenta como audio, así que desnúdela a la exportación.

**Emoji personalizado:** todo lo mismo, pero en un lienzo de 100×100. La consecuencia clave del pequeño tamaño: **no hay detalles finos** — un emoji hace a la altura de la letra inferior en el texto. Exactamente la lógica del favicon: [por qué sólo formas simples sobreviven a 16 píxeles](../kak-sdelat-favicon/).

## Paso 1. Preparar la obra

1. **Dibuja o reutiliza.** [Figma](../../logos/design/figma/) es conveniente (básicos en [cómo diseñar un logotipo en Figma](../kak-narisovat-logotip-v-figma/)), como es Procreate. Construya la versión emoji de un logotipo de la marca compacta, no la marca completa.
2. **Prueba la escala.** Arrugar el diseño para reducir el tamaño de la letra en un teléfono: si el objeto deja de leer — simplificar. La regla emoji: un objeto, un significado.
3. **El fondo transparente es obligatorio.** Una pegatina con una caja blanca alrededor es el sello distintivo de un paquete descuidado; cubremos [cómo eliminar un fondo](../kak-ubrat-fon-s-kartinki/) por separado.
4. **Exportación**: pegatinas — 512×512 PNG/WebP, emoji — 100×100. De Figma: un marco del tamaño adecuado → Exportar PNG.

:::tip Un esquema salva temas oscuros
Telegram tiene temas ligeros y oscuros y su pegatina debe leer en ambos. La solución clásica — un perfil ligero de 6-12 px alrededor del tema (como las propias pegatinas de Telegram): separa la imagen de cualquier fondo.
:::

## Paso 2. Sube a través de @Stickers

@Stickers es el bot oficial de Telegram, marcado con un cheque azul junto a su nombre. El bot tiene una mini aplicación donde usted crea sticker y paquetes emoji y ver las estadísticas de uso. Las mismas acciones funcionan como comandos de texto; aquí está el orden para ellos.

1. Abierto **@Stickers** y enviar un comando: **/newpack** crea un paquete de pegatina estática, **/newvideo** un paquete de video pegatinas, **/newemojipack** un juego de emoji personalizado.
2. Enviar el título de la mochila: todo el que abra el enlace lo verá.
3. Enviar archivos uno por uno **como documentos**, sin comprimir. En un teléfono: paperclip → "File" → elegir la imagen de la galería o de los archivos. Enviada como foto, la imagen se comprimió y pierde su fondo transparente.
4. Después de cada archivo, envía un emoji que describe la pegatina: así es como se encuentra el paquete en el panel.
5. Enviar **/publish**. El bot ofrece subir un icono de paquete de 100×100 (deslizarlo con /skip) y pide un nombre latino corto sin espacios, luego devuelve un enlace como `t.me/addstickers/...` o `t.me/addemoji/...`.

Emoji de color único, como una marca de marca monocroma, vale la pena hacer adaptable: enviar el bot **/adaptive** mientras crea el conjunto. En mensajes tales emoji toman el color del texto, y como un estado que toman el color del acento del tema del usuario.

:::warning El bot rechaza un archivo
Compruebe el archivo en contra de los requisitos: un lado exactamente 512 píxeles (100×100 para emoji); formato PNG o WebP, JPG no hará; enviado como documento en lugar de una foto; un WebM no tiene pista de audio y funciona no más de 3 segundos.
:::

Pin el enlace en tu canal, incrustarlo en un post o en un [Código QR con logo](../qr-kod-s-logotipom/). Manejo de paquetes también vive en el bot: /addsticker, /delsticker, /ordersticker, instalar estadísticas a través de /packstats.

## Paso 3. Limpiar el emoji en tu canal

Emoji personalizado brilla en canales y grupos:

- **Puestos** emoji de marca son visibles para todos los suscriptores, Premium o no (un administrador Premium los inserta).
- **Reacciones.** Los ajustes de canales pueden permitir reacciones personalizadas-emoji - su logotipo en lugar de un corazón (para canales optimizados).
- **Situación de Emoji** — Los usuarios Premium pueden establecer su emoji junto a su nombre: el mecánico de "desgaste el merch" de la marca.
- **Grupo emoji pack.** Un grupo que alcanza el nivel 4 puede elegir un paquete emoji personalizado que todos los miembros usan, Premium o no.

Para el aspecto de canal completo — avatar, cubrir, un estilo coherente— ver [un logotipo para su canal de Telegram](../logotip-dlya-telegram-kanala/).

## Trampas jurídicas

La carga de los logotipos de otras personas, personajes de dibujos animados o memes con héroes reconocibles es una violación: Telegram elimina tales paquetes en quejas de los titulares de derechos. Lo que usted puede y no puede hacer con las marcas de otros: [puede utilizar el logotipo de otra persona](../mozhno-li-ispolzovat-chuzhoy-logotip/). Emoji estándar son más simples: los símbolos Unicode son propiedad común, pero los vendedores específicos **artes** (Aplicar, Google) está protegido — no lo reemplaque en pegatinas. Compare cómo el mismo emoji difiere entre los proveedores en nuestros [emoji catálogo](../../emoji/), y por qué difieren en absoluto - [en este artículo](../pochemu-emodzi-otobrazhayutsya-po-raznomu/).

## Lista de verificación de pre-publicación

- Todos los archivos del tamaño adecuado (512×512 / 100×100), transparentes, enviados como documentos.
- Cada artículo lee en tamaño real en un teléfono, en temas claros y oscuros.
- El paquete se llama para la búsqueda (nombre de marca + "pantallas"/"emoji").
- El enlace de paquete está clavado en el canal y se añade a su descripción.
- Nada en la manada infringe la IP de nadie.

Si necesita fuentes de emoji de alta resolución para un paquete — el [Trace Logos catálogo emoji](../../emoji/) tiene más de 1.900 PNG, muchos con versiones de Apple y Google. Y en donde emoji vino de en primer lugar: [¿Qué emoji son?](../chto-takoe-emodzi-i-otkuda-oni/).
