---
title: Sistemas de iconos: cómo dar coherencia a 200 iconos
description: Cómo construir un sistema de iconos coherente con una retícula, reglas de trazo y pruebas en los tamaños de uso.
tags: Iconos, Sistema de diseño, Producto
---

Abrir cualquier aplicación grande y mirar de cerca sus iconos. Si el producto se hace con cuidado, ni siquiera notará los iconos — ellos simplemente "trabaja", insinuando las acciones. Y si no, los ojos tropiezan: un icono es delgado, otro negrita, un tercero dibujado en un estilo diferente, un cuarto claramente descargado de la serie de alguien más. Individualmente cada uno puede ser decente, pero juntos gritan "esto fue lanzado juntos en un sentido de prisa"

La diferencia entre estos dos productos no es en la calidad de los iconos individuales sino en presencia de un sistema. Derribamos qué es un sistema de iconos, cómo difiere de un logotipo, y cómo construir un conjunto que se parece a un solo todo.

## Un icono no es un logotipo

Conviene distinguirlos. Un [logotipo](../chto-takoe-logotip/) es la firma de la marca. Un icono identifica una acción o un objeto, como buscar, abrir los ajustes, ir al carrito o indicar que algo te gusta. Una marca puede tener un único logotipo y cientos de iconos.

Por lo tanto, los diferentes requisitos. Un logotipo debe ser único e inolvidable; un icono, por el contrario, debe ser claro y predecible (una lupa debe leer como búsqueda, no sorprender con originalidad). Pero ambos comparten algo: un glifo debe trabajar en [pequeño tamaño](../adaptivnyj-logotip/) y vivir en [vector](../svg-ili-png-dlya-logotipa/).

## Por qué se necesita un estilo unificado

El valor de los iconos no está en cada uno por separado sino en su **Parece una familia**Un conjunto unificado crea un sentido de deliberación y calidad de producto, mientras que un desajuste — un sentido del caos, incluso si el usuario no entiende lo que exactamente les molesta.

Un estilo unificado es también parte de la marca. Iconos en el estilo de marca trabajo para el reconocimiento y [coherencia](../soglasovannost-brenda/) a la par con [color](../psihologiya-cveta-v-logotipe/) y [fuente](../shrift-dlya-logotipa/). Así que un sistema de iconos es generalmente parte de la [sistema de diseño de marca](../dizajn-sistema-brenda/).

## Lo que hace iconos un conjunto

Para que los glifos parezcan una familia, se les presentan parámetros comunes:

- **Una rejilla unificada.** Todos los iconos se construyen en una superficie de tamaño con márgenes iguales. Esta es la base de la consistencia.
- **Un peso de línea.** Glifos gruesos y audaces mezclados juntos inmediatamente despide una "cama de agarre" El peso de la apoplejía debe ser uno en todo el conjunto.
- **Un estilo común.** Línea o esquinas llenas, afiladas o redondeadas, nivel de detalle, todos unificados. [forma](../psihologiya-formy-v-logotipe/) de las esquinas establece el carácter del conjunto: redondeado — más amistoso, agudo— más estricto.
- **La misma lógica.** Las acciones similares se denotan de forma similar; las metáforas no se contradicen entre sí.

:::tip La modularidad ahorra tiempo
La tendencia 2026 es iconos como módulos reutilizables: una cuadrícula unificada, "bloqueos de construcción" comunes (carros, flechas, redondeos), tokens de color swappable. Un conjunto construido de esta manera es fácil de extender: un nuevo icono se dibuja de los mismos elementos y automáticamente "se adapta" al estilo. Es el mismo principio de reutilización que subyacente un [sistema de diseño](../dizajn-sistema-brenda/).
:::

## Qué formato para almacenar iconos en

La respuesta es casi siempre una: [vector](../vektor-i-rastr-raznica/), es decir. [SVG](../svg-ili-png-dlya-logotipa/). Por varias razones:

- **Crímenes a cualquier tamaño.** Los iconos se muestran desde 16 píxeles a grandes botones; [SVG](../svg-ili-png-dlya-logotipa/) permanece afilado por todas partes, mientras [Raster](../vektor-i-rastr-raznica/) "Bluecos"
- **Peso ligero.** Un conjunto de cientos de SVGs de luz apenas carga la interfaz — parte de [diseño web sostenible](../ekologichnyj-veb-dizajn/).
- **Recoloración flexible.** El color de un icono en SVG cambia con un valor — conveniente para [modo oscuro](../logotip-dlya-temnoj-temy/) y estados.

:::warning No ensamblar un conjunto de los iconos de otros "uno por uno"
El camino más rápido al caos visual es tomar glifos de diferentes conjuntos libres según sea necesario. Incluso si cada uno es bueno, juntos no coincidirán en la rejilla, el peso y el estilo. Mejor tomar un conjunto coherente en un estilo unificado o dibujar el propio por reglas comunes. Un icono desajuste es el mismo [error](../oshibki-v-dizajne-logotipa/) como diferentes versiones de logotipo en diferentes lugares.
:::

## En resumen

Un sistema de iconos consigue que doscientos dibujos parezcan de la misma familia. Un [logotipo](../chto-takoe-logotip/) debe distinguirse. Un icono debe ser previsible, leerse [a tamaño pequeño](../adaptivnyj-logotip/) y estar disponible en [formato vectorial](../svg-ili-png-dlya-logotipa/). Una cuadrícula común, el mismo grosor de trazo y unas reglas compartidas permiten ampliar el conjunto sin perder [coherencia](../soglasovannost-brenda/). Al igual que el [color](../psihologiya-cveta-v-logotipe/) y la [tipografía](../shrift-dlya-logotipa/), los iconos forman parte del [sistema de diseño](../dizajn-sistema-brenda/). Si los reúnes uno a uno de distintas bibliotecas, pueden funcionar por separado y desentonar juntos.

Puede descargar logos y glifos en SVG para su producto en el [Trace Logo catálogo](../../logos/).
