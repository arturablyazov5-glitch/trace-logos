---
title: Cómo hacer un Avatar redondo — Sin que nada se agrieten
description: Preparación de un avatar para cultivos circulares: la zona segura, tamaños para Telegram, VK, YouTube y WhatsApp, herramientas de cultivo, errores de logotipo en círculo
tags: ¿Cómo?, Social Media, Diseño
---
Subes un logotipo limpio a un perfil y la plataforma lo cultiva en un círculo, dejando chatarras: esquinas cortadas, texto desactivado, media letra más allá del borde. La cosecha circular es el estándar de casi todas las plataformas, pero **todo sube como un cuadrado**, por lo que toda la ciencia se reduce a una cosa: colocar el contenido correctamente dentro del círculo futuro. Aquí están las zonas seguras, tamaños de plataforma, herramientas y errores típicos.

:::note TL;DR
Regla uno: **un cuadrado se sube, un círculo se muestra** — todo lo importante debe caber en un círculo de ~80% del lado de la plaza; las esquinas siempre se cortan. Preparar un **800×800** master (con capacidad para cada plataforma), la marca centrada con márgenes, el fondo propio — no transparente. Compruebe el resultado en el tamaño más pequeño — en la lista de chat, no en la página de perfil.
:::

## La geometría: lo que se corta exactamente

Un círculo inscrito en una plaza cubre ~78.5% de su área - significando **una quinta parte de su imagen está garantizada de residuos**, todo ello esquinas. Se pone peor: algunas plataformas se cultivan con un margen, y elementos de la UI (el punto en línea, el anillo de historias) superponen el borde del círculo. Por lo tanto, la fórmula práctica de la zona segura:

- **El centro (60% del lado)** — la zona de garantía: la marca y los elementos esenciales van aquí.
- **El anillo 60-80%** — la zona de riesgo: elementos de fondo que pueden ser recortados.
- **Cornelas y borde** — fungible: sólo de fondo.

## Tamaños de la plataforma

| Plataforma | Tamaño de carga | Notas |
| --- | --- | --- |
| [Telegram](../../logos/social/telegram/) | 512×512+ | círculo en todas partes; ~40 px en la lista de chat ([guía de canal](../logotip-dlya-telegram-kanala/)) |
| [VK](../../logos/social/vk/) | 400×400+ | círculo; detalles en el [guía comunitaria](../logotip-dlya-vk-soobshchestva/) |
| [YouTube](../../logos/media/youtube/) | 800×800 | círculo; también muestra bajo vídeos a ~24 px ([guía](../logotip-dlya-youtube-kanala/)) |
| [WhatsApp](../../logos/social/whatsapp/) | 500×500 | círculo en chats |
| [Instagram](../../logos/social/instagram/) | 320×320+ | círculo + las historias suenan sobre el borde |
| [X](../../logos/social/x/) | 400×400 | círculo |

Uno **800×800** master cubre todo: plataformas a escala baja por su cuenta, mientras que el aumento de una imagen pequeña es imposible — [explicamos por qué](../pochemu-logotip-razmytyj/) por separado.

## Hacer un avatar de un logotipo

1. **Utilice la marca compacta, no el logotipo completo.** El texto dentro de un círculo de 40 píxeles es inalcable — usted necesita la versión del icono — ver [icono vs logo](../ikonka-i-logotip-raznica/) y [por qué existen diferentes versiones](../vidy-logotipov/) por más.
2. **Un lienzo cuadrado, la marca se centró.** In [Figma](../../logos/design/figma/): un marco de 800×800, la marca en el 55-65% del ancho, centro muerto. Superar una plantilla de círculo para confirmar nada se apaga.
3. **Establece un fondo.** Las plataformas inundan fondos transparentes con su propio color (el oscuro tema - y una marca negra desaparece). Fiable: un color de fondo de marca + una marca de contraste - ver [elegir a ese par](../kak-podobrat-cvetovuyu-palitru-brenda/) para cómo.
4. **No te dibujes el círculo.** Un error común es colocar la marca en un círculo blanco en la plaza "para estar seguros": la plataforma de cultivo aterriza ligeramente diferente, produciendo un anillo de artefacto en el borde.
5. **Exportar PNG** al 800×800 [por qué no JPG](../png-ili-jpg-chto-luchshe/) para gráficos como este.

## Hacer un avatar de una foto

Para perfiles personales y marcas personales, se aplican reglas de retrato:

- **La cara en el círculo dos tercios superior**, ojos a aproximadamente un tercio de la parte superior: un cultivo de cintura ajustado lee peor que una cabeza con aire.
- **Córtate, no confíes en el auto-crop**: la plataforma toma el centro de la plaza, no la cara.
- **Contraste con el fondo.** Una cara sobre un fondo ocupado se fusiona a 40 píxeles — [eliminar o desenfocar el fondo](../kak-ubrat-fon-s-kartinki/), - Agregue un respaldo sólido.
- Herramientas: la reproducción circular existe en cada editor — desde macOS Vista previa a los cultivos en línea; en Figma, un marco con un radio de esquina del 50% preve el cultivo.

## El cheque: tres tamaños

Un avatar vive a tres escalas, y todos necesitan cheques:

1. **La página de perfil** (~100-160 px) — casi todo parece bien aquí.
2. **La lista de chat / feed** (~40-48 px) — texto y líneas delgadas mueren aquí; este es el cheque principal.
3. **Micro contexts** (~24 px): comentarios, reacciones, "estilando..." — sólo un parche de color y una silueta sobreviven. [el color es el principal activo del avatar](../kak-podobrat-cvetovuyu-palitru-brenda/), como con [favicones](../kak-sdelat-favicon/).

:::tip Los vecinos prueban
Abra su perfil en una lista de diálogo entre una docena de otros y responda honestamente: ¿se encuentra su avatar dentro de medio segundo? Si no - simplificar la marca y fortalecer el color. Recomendamos la misma prueba para [iconos mensajeros](../logotipy-messendzherov/) — un avatar compite en la misma rejilla.
:::

## Errores comunes

1. **El logo completo con texto** — letras cortadas por el círculo, el resto inlepable.
2. **Esenciales en las esquinas** - cortado por geometría, sin excepciones.
3. **Un fondo transparente** — la plataforma elige el color de respaldo para ti.
4. **Un archivo de fuente pequeña** — mush a cualquier tamaño por encima de la lista de chat.
5. **Diferentes avatares en diferentes plataformas** — el reconocimiento se construye mediante la repetición: una marca en todas partes — ver [construcción de ese sistema](../chto-takoe-firmennyj-stil/) para cómo.

Guías adyacentes: [un logotipo para un canal de Telegram](../logotip-dlya-telegram-kanala/), [para YouTube](../logotip-dlya-youtube-kanala/), [para una comunidad VK](../logotip-dlya-vk-soobshchestva/) y [tamaños de logotipo para cada plataforma](../razmery-logotipa-dlya-sajta-i-socsetej/). Las versiones compactas de marca encajan para los avatares acompañar a la mayoría de las marcas en [catálogo](../../logos/).
