---
title: Cómo funciona la bandera Emoji — y por qué Windows no muestra
description: Bandera emoji desde el interior: indicadores regionales, códigos ISO, por qué Windows muestra letras en lugar de banderas, y de dónde viene la bandera de Escocia.
tags: Emoji, Básicos, Formatos
---
El emoji de bandera es el rincón más extraño del estándar emoji: son el único emoji que formalmente... no existen. Unicode no tiene carácter "plano de Japón" — tiene un par de letras que los dispositivos tienen *convenido* por lo tanto todas las probabilidades: Windows convierte banderas en letras, la bandera de Escocia se monta de "etiquetas" invisibles, y la bandera del arco iris es una bandera blanca pegada a un arco iris. Vamos a desmontar el mecanismo.

:::note TL;DR
Las banderas nacionales se forman con dos **indicadores regionales** (🇯 + 🇵 = 🇯🇵) según los códigos ISO 3166. El sistema guarda una regla en vez de codificar cada bandera por separado. **Windows es la única plataforma principal que no dibuja las banderas nacionales**. En su lugar aparecen letras como US, FR o JP. Escocia, Gales e Inglaterra usan **secuencias de etiquetas**. La bandera arcoíris y la pirata combinan símbolos con **ZWJ**. Puedes verlas todas en la [sección de banderas](../../emoji/flags/) del catálogo.
:::

## No hay banderas — sólo cartas

Hacia 2010, al incorporar los emojis a Unicode, el consorcio se encontró con un problema político. La lista de países cambia, hay territorios en disputa y una norma de codificación no debería decidir qué es un país. Unicode añadió 26 caracteres, los **indicadores regionales** 🇦…🇿, que corresponden al alfabeto latino. Si dos indicadores consecutivos forman un código de país **ISO 3166-1** (US, FR, JP…), el dispositivo *puede* mostrarlos como una sola bandera.

La palabra clave es "puede". Unicode no requiere la bandera ni almacena su imagen: cada plataforma decide si apoyar un par y cómo es la bandera. El mismo texto muestra una bandera en un iPhone y dos cartas donde las banderas no son compatibles, un caso especial de la historia más amplia de la [por qué emoji se ve diferente en todas partes](../pochemu-emodzi-otobrazhayutsya-po-raznomu/).

## ¿Por qué Windows muestra letras

Entre las grandes plataformas, Windows es la única que **omite las banderas nacionales por diseño**. Tanto en Windows 10 como en Windows 11, 🇯🇵 se ve como «JP». Microsoft no ha dado una explicación oficial. Una hipótesis es que dibujar banderas obliga a tomar posición sobre territorios en disputa. Google, Apple y Samsung optaron por mostrarlas.

La consecuencia práctica para diseñadores y desarrolladores: si su audiencia se sienta en el escritorio de Windows (por ejemplo, leyendo su sitio desde una oficina), las banderas en su conmutador de idiomas se degradan en pares de letras. Para interfaces, las imágenes de bandera son la ruta confiable, por ejemplo, los SVG en nuestro [bandera catálogo](../../logos/flag/), que parecen idénticos en todas partes.

## Escocia, Gales y las etiquetas invisibles

Para las regiones sin código propio en ISO 3166-1 se usan **secuencias de etiquetas**. La bandera de Escocia 🏴󠁧󠁢󠁳󠁣󠁴󠁿 se compone de una bandera negra 🏴, caracteres invisibles que forman «gbsct» (Gran Bretaña → Escocia) y una etiqueta de cierre. En 2017 se incorporaron tres banderas de este tipo al estándar, las de Escocia, Gales e Inglaterra.

El mecanismo es teóricamente extensible (cualquier región ISO 3166-2 podría ser codificada), pero el consorcio congeló la lista: cada nueva bandera regional es un conflicto político potencial. Unicode ya no acepta propuestas para nuevas banderas de país o región — más sobre cómo suceden los emoji nuevos en absoluto en cómo proponer su propio emoji.

## La bandera del arco iris es un piojo

El tercer mecanismo es **secuencias ZWJ** (Asunión de cero ancho):

- 🏳️‍🌈 Bandera arcoíris = bandera blanca 🏳️ + ZWJ + arcoíris 🌈
- 🏴‍☠️ Bandera pirata = bandera negra 🏴 + ZWJ + calavera con tibias cruzadas ☠️

La lógica es frugal: no añadas un carácter, describa un nuevo concepto como una combinación de los existentes, de la misma manera que se construyen las familias y profesiones; explicamos [lo que son los emojis y cómo funcionan](../chto-takoe-emodzi-i-otkuda-oni/) por separado. Si una plataforma no conoce la combinación, muestra las partes por separado: una bandera blanca junto a un arco iris. Ver eso significa que el dispositivo tiene una fuente emoji anticuada — cubremos [por qué emoji no se muestra](../pochemu-ne-otobrazhayutsya-emodzi/) en un artículo separado.

## ¿Cuántas banderas hay?

| Tipo | Mecanismo | Conde | Ejemplo |
| --- | --- | --- | --- |
| Países &quot; territorios &quot; | Parejas de indicador ISO 3166-1 | 258 | 🇯🇵 🇧🇷 🇫🇷 |
| Regiones | secuencias de etiquetas | 3 | 🏴󠁧󠁢󠁳󠁣󠁴󠁿 🏴󠁧󠁢󠁷󠁬󠁳󠁿 🏴󠁧󠁢󠁥󠁮󠁧󠁿 |
| ZWJ splices | bandera + ZWJ + símbolo | 2 | 🏳️‍🌈 🏴‍☠️ |
| Standalone | emoji ordinario | 4 | 🏁 🚩 🏳️ 🏴 |

Alrededor de 270 banderas en total — toda la colección con obras de arte de Apple vive en la [Sección de banderas](../../emoji/flags/) de nuestro catálogo de emoji.

:::tip Trick: una bandera como dos letras
Los indicadores regionales también sirven para decorar nombres y encabezados. Al separarlos con espacios se ven como letras estilizadas 🇹 🇷 🇦 🇨 🇪. Hay más ideas en [símbolos y emojis para apodos](../simvoly-i-emodzi-dlya-nika/).
:::

## Takeaways

1. **Una bandera es una regla, no una imagen.** El dispositivo lo monta de las letras en la mosca; por eso no puedes "half-copy" una bandera, sólo como un par.
2. **No confíes en banderas en la UI.** Debido a Windows, una parte visible de los usuarios ve letras: para los conmutadores de lenguaje utilizan banderas SVG desde [el catálogo](../../logos/flag/).
3. **No habrá nuevas banderas.** La lista está congelada: Unicode no acepta propuestas nuevas de banderas de país ni región.
4. **Las banderas son un escaparate de toda la maquinaria emoji:** indicadores, etiquetas y ZWJ en una sección. Comprender banderas y usted entiende el estándar - continuar con [la historia de origen emoji](../chto-takoe-emodzi-i-otkuda-oni/).
