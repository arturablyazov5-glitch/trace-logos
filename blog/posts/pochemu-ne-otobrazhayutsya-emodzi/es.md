---
title: Por qué Emoji no se muestra — Cajas, Marcas de preguntas y banderas en Windows
description: ¿Ver cajas н, marcas de preguntas de diamante o letras como RU en lugar de emoji? Cada causa explicada — viejo sistema operativo, nuevo emoji, banderas en Windows, fuentes — y las correcciones.
tags: Emoji, Solución de problemas, Tecnología
---
Alguien te envía un mensaje y contiene una caja hy. O un diamante con una marca de preguntas. O letras sencillas RU donde debe estar una bandera de país. El remitente está seguro de que enviaron un buen emoji, ves basura, y ninguno de ustedes sabe qué rompió. Relájate: nada rompió — así es como funciona el sistema emoji. Vamos a diagnosticar todo tipo de carácter de basura, su causa y su cura.

:::note TL;DR
Una caja significa **tu dispositivo no sabe ese personaje** — generalmente el emoji es más nuevo que su sistema. La cura es actualizar el sistema operativo o la aplicación. Las banderas de país mostradas como letras (RU, EE.UU.) son un caso especial: **[Windows](../../logos/tech/windows/) deliberadamente no dibuja la bandera emoji**, y ninguna configuración lo arregla. significa que el personaje se corrompió en tránsito por un error de codificación.
:::

## Cómo un emoji llega a tu pantalla

La mecánica rápida (historia completa en [por qué emoji se ve diferente en todas partes](../pochemu-emodzi-otobrazhayutsya-po-raznomu/)): un emoji es un código de caracteres Unicode, y la imagen es dibujada por su **sistema fuente** (Aplicar Color Emoji, Segoe UI Emoji, Noto). La consecuencia: si la fuente no tiene ninguna obra para un código entrante, no hay nada que mostrar: el sistema dibuja un marcador de posición. El aspecto del titular de la casa es su diagnóstico.

## La caja د: el sistema no conoce el carácter

**Diagnóstico.** Un emoji de una versión estándar fresca llegó, y su sistema operativo lo preda. Nuevo barco emoji cada año (actualizaciones de unicode en el otoño; plataformas desplegaron obras de arte en el año siguiente), por lo que los símbolos más nuevos se convierten en cajas para todos los que no han actualizado.

**Tratamiento:**

1. **Actualizar el sistema** — nuevos emojis se ponen en contacto con iOS, Android, [Windows](../../logos/tech/windows/) y actualizaciones de macOS. La única cura real.
2. **Actualizar la aplicación.** Algunos mensajeros (Telegrama, WhatsApp) dibujan emoji con sus propios sets y muestran nuevos incluso en sistemas antiguos.
3. Entonces, honestamente —no se corrige: sin obras de arte en la fuente, el personaje no puede renderizar. Al menos puede ver cómo es el misterio emoji en un catálogo web — por ejemplo, [nuestra](../../emoji/).

**Para los remitentes** la regla invierte: querer ser entendido por todos — evitar emoji de primer año en boletines y mensajes importantes. [emoji en marketing](../emodzi-v-marketinge/).

## El diamante : corrupto en tránsito

**Diagnóstico.** es el "caracter especial de reposición": los bytes se mangled — en algún lugar el texto fue recodificado incorrectamente. escenas de crimen clásica: exportaciones de sistemas heredados, correos electrónicos con codificación errónea, cadenas de copiar-paste a través de programas, bases de datos sin soporte de cuatro bytes (antiguo utf8 de MySQL en lugar de utf8mb4 — la famosa trampa que comió millones de emoji).

**Tratamiento.** En el extremo receptor — ninguno: la información se ha ido; pedir un reenvío. Si el nace en su propio sistema (sitio, base de datos, exportación) — fijar la codificación: UTF-8 en todas partes, utf8mb4 en MySQL.

## Banderas como letras: RU en lugar de una bandera

El caso más curioso. Una bandera de país en Unicode es **no un solo personaje, sino un par de letras indicadoras**: RU = R + U, y la fuente en sí mismo fusiona el par en el arte de la bandera. Y aquí está la cosa: **[Windows](../../logos/tech/windows/) es la única plataforma importante que deliberadamente no dibuja banderas de país** — Microsoft nunca los agregó a Segoe UI Emoji, así que usted ve las letras. Es una decisión consciente (la geopolítica del plano es un campo de minas, y Microsoft decidió no responder tales preguntas con una fuente), no un mal funcionamiento.

**Tratamiento:**

- En los navegadores — extensiones que sustituyen los emojis web (por ejemplo, Twemoji) parcialmente ayudan.
- Telegram Desktop y algunas aplicaciones muestran banderas — hacen emoji con sus propios sets, pasando por la fuente del sistema.
- Sistema-total — no fijado: es política de plataforma; no esperes que cambie.

## Un perfil negro y blanco en lugar de color

**Diagnóstico.** El carácter tiene dos presentaciones, una de texto con contorno monocromo y otra de emoji a color. La aplicación eligió la primera. En Word y otros editores puedes ver ☺ en lugar de 😊.

**Tratamiento.** Normalmente innecesario: en los teléfonos de los receptores se hace en color. Para forzar el color, un "emoji" invisible selector de presentación" (VS16) sigue el personaje — catálogos y paneles emoji generalmente insertan símbolos con él ya conectado.

## La tabla de diagnóstico

| Lo que ves | Causa | Fijación |
| --- | --- | --- |
| □ Cuadrado | El emoji es más reciente que tu sistema | Actualiza el sistema o la aplicación |
| diamante | encoding corrupted in transit | reenviar; fijar UTF-8 |
| RU, US as letters | [Windows](../../logos/tech/windows/) no dibuja banderas | extensión del navegador / aceptación |
| ☺ Contorno monocromo | Presentación del símbolo como texto | Normalmente no hay que hacer nada |
| vacío | un personaje de control invisible (ZWJ, etc.) | es un personaje de servicio, todo está bien |

## Comprobando un emoji específico

1. Abre el [emoji catálogo](../../emoji/) y encontrar el símbolo — verás cómo debe mirar (Apple y Google Styles), su nombre y cuando fue introducido.
2. Compare con su sistema. Una caja significa que la edad de su sistema operativo es el problema.
3. Para los boletines e interfaces, mantenga la regla de dos plataformas: verifique el emoji en al menos iPhone y Android antes de enviar.

## En resumen

Una caja — actualización; el diamante de la pregunta — el personaje murió en la codificación, pedir un reenvío; banderas en [Windows](../../logos/tech/windows/) — no un error, sino la política de Microsoft. Un emoji es un código que cada sistema dibuja con su propia fuente: cuando falta la obra, usted consigue un marcador de posición.

Revise cualquier emoji — su mirada, nombre y quién lo verá— en nuestro [emoji catálogo](../../emoji/): Manzana y Google obras de arte lado a lado, copia de un clic.
