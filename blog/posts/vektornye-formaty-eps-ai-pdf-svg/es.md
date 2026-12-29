---
title: SVG, PDF, EPS, AI y CDR. Qué archivo del logotipo enviar y cómo revisarlo
description: Abre cinco formatos vectoriales y comprueba qué cambia al convertirlos. Revisa los archivos para una web, etiquetas impresas y un equipo de corte de vinilo.
tags: Formatos, Fundamentos, Herramientas
---
Recibes una carpeta comprimida con dos archivos llamados Logo. Uno ocupa unos kilobytes y el otro, varios megabytes. Los dos tienen extensión SVG, se abren en el navegador y se ven iguales. Con uno puedes cortar vinilo. El otro contiene una foto del rótulo terminado. ¿Cómo averiguas cuál tienes delante?

Al elegir el formato, la pregunta más útil es **¿qué tiene que hacer con el dibujo la siguiente persona?** Quien desarrolla la web lo colocará en la cabecera. La imprenta comprobará el color, quien maneja el plóter necesitará trazados de corte y el diseñador tendrá que sustituir una palabra. Cada operación tiene un archivo adecuado y una comprobación rápida que puede ejecutar antes de enviarlo.

## Qué formato enviar a cada persona

Los cinco formatos de la tabla pueden almacenar líneas vectoriales. Cualquiera de ellos también puede contener una imagen ráster. Si la distinción es nueva para usted, comience con nuestra comparación de [gráficos vectoriales y ráster](../vektor-i-rastr-raznica/). La forma en que se almacena el dibujo determina si puede ampliarlo para llenar un escaparate y ajustar una sola curva en una letra.

| Archivo | Cómo abrirla | Cuándo usarlo |
| --- | --- | --- |
| SVG | Navegador para ver, editor de vectores para cambios | Una marca para un sitio, interfaz o diseño |
| PDF | Visor de PDF, herramienta de comprobación previa para controles de impresión | Aprobación de página y entrega a una impresora |
| EPS | Editor de vectores con soporte EPS | Intercambiar con un proveedor que lo solicite |
| AI | [Illustrator](../../logos/design/illustrator/) | Continuación del trabajo en el original |
| CDR | CorelDRAW | Edición en la aplicación original o envío a una tienda de producción familiar |

La última opción puede depender del proveedor en particular. Si una tienda acepta una versión específica de CDR, registre el número junto con sus datos de contacto. Si prefiere PDF y le envía la configuración de exportación, use esos. Dos tiendas pueden producir etiquetas idénticas con diferentes requisitos de archivo.

## Qué se ve al abrir un SVG como texto

SVG almacena una descripción de imagen en marcado XML. Abra una copia de su propio logotipo en un editor de texto. En un dibujo simple puede encontrar algunas líneas con elementos `path`, `circle`, `rect` o `polygon`. Estos definen rutas, círculos, rectángulos y polígonos. Una ruta compleja tendrá una lista más larga de coordenadas, aunque puede hacer la primera comprobación sin leer cada número.

Buscar por `image`. [Este elemento SVG](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/image) puede incluir otra imagen. Si el valor de `href` comienza con `data:image/png;base64` seguido de una larga cadena de caracteres, el archivo contiene datos PNG. Un nombre como `photo.jpg` puede significar que el dibujo necesita un archivo separado. Una foto disponible en el equipo del creador puede faltar en la máquina del destinatario.

![Una flor con nodos de trazado y otra dentro de un marco de imagen](/assets/blog/vektornye-formaty-eps-ai-pdf-svg/example.webp "Si el SVG contiene un elemento de imagen, comprueba qué carga. Podría ser un mapa de bits.")

Encontrar una imagen todavía deja el resto del logotipo para investigar. Imagine una marca redonda sobre una fotografía de tela. El archivo podría contener letras vectoriales y una foto debajo de ella. Seleccione la imagen en un editor y escóndala temporalmente. Si el nombre completo permanece y puede editar los contornos, pida una copia separada de la marca limpia. Si el apellido también desaparece, busque la letra original.

El error inverso también es posible. Un cliente encuentra un `path` y asume que tiene ilustraciones vectoriales. Resulta que el único camino es un marco que corta una fotografía a un círculo. Después de inspeccionar el código, compruebe el objeto real que necesita la siguiente persona. Nuestra guía para [abrir archivos SVG](../chem-otkryt-svg-fajl/) le permite explorar la estructura de su propio archivo.

### Por qué sobra espacio alrededor del logotipo en la web

Supongamos que la marca consta de rutas pero tiene la mitad del tamaño de su vecino en el encabezado del sitio. Mire el cuadro de selección. Si hay mucho espacio vacío alrededor del dibujo, inspeccione el `viewBox`. Cuatro números definen el origen y las dimensiones del rectángulo que el SVG mapea en el área disponible.

Un archivo con `viewBox="0 0 200 200"` puede tener ilustraciones que ocupan solo el cuadrado central de 100 × 100. Muestra todo el área en un cuadro de 40 × 40 píxeles y el dibujo visible ocupa solo 20 × 20. Aumentar el ancho del sitio web también aumenta los márgenes. Pregunte al diseñador cuánto espacio requieren las pautas de marca. Para una copia recortada, ajuste la página al dibujo y deje suficiente espacio para proyectar trazos.

Después de [añadir SVG al sitio](../kak-vstavit-svg-na-sajt/), compare el resultado con el original en fondos claros y oscuros. Un respaldo blanco accidental aparece inmediatamente en este último. Compruebe la [versión optimizada](../kak-optimizirovat-svg/) después de reducir el tamaño del archivo también. Si parte de las letras desaparece, vuelva a la copia anterior y encuentre la etapa en la que sucedió.

## Qué distingue un PDF de aprobación de uno de imprenta

Imagínese una página con una fotografía de un cuadro de marca en la parte superior y las dimensiones de la etiqueta escritas a continuación. Ese PDF funciona para la discusión con el cliente. Envíelo a la impresora pidiendo una sola etiqueta y el operador tiene que averiguar qué parte de la página es la ilustración, dónde termina el papel y dónde encontrar el dibujo en tamaño real.

Prepare un documento impreso separado según las especificaciones del proveedor. Pregunte por el tamaño del recorte, cuánto fondo debe extenderse más allá del borde, los ajustes de color aceptados y los requisitos de fuente. Si la impresora especifica un estándar PDF/X en particular, pase la designación completa a la persona que guarda el documento. Una solicitud de "un PDF de impresión" deja abiertas esas preguntas.

Compruebe las dimensiones de la página en las propiedades del documento. Si imprime una muestra en casa, elija el tamaño real y mantenga una regla contra el resultado. Una configuración de ajuste a página puede cambiar la escala. Una impresión casera le ayuda a evaluar el tamaño y los márgenes de las letras. Compruebe los colores de producción con la impresora en una prueba utilizando el material elegido.

Una página PDF completa puede consistir en una fotografía. Zoom en y verá píxeles individuales si la resolución es lo suficientemente baja. Una imagen nítida a gran aumento todavía deja abierta la cuestión de las rutas. Pida a la impresora que compruebe los tipos de objetos y la resolución de las imágenes en una herramienta de prev. Nuestra guía de [logotipos para imprimir](../logotip-dlya-pechati/) cubre más de los requisitos.

## Cuándo sirve EPS y qué ocurre con la transparencia

EPS significa Encapsulado PostScript. Lo encontrarás en bibliotecas de ilustraciones antiguas y en tiendas con flujos de trabajo configurados para recibirlo. Si un proveedor solicita EPS, averigúe si colocará la ilustración en otro documento, editará líneas o las enviará a un cortador. Esas tres operaciones pueden requerir diferentes versiones del mismo símbolo.

La [Guía de ahorro de EPS](https://helpx.adobe.com/illustrator/desktop/save-and-export/export-files-to-different-formats/save-artwork-in-eps-format.html) explica las opciones de compatibilidad, fuente y transparencia. Preste atención a las letras de color de un cruce de sombras translúcido. Preparar un dibujo para el intercambio puede dividirlo en áreas más pequeñas y convertir algunas en imágenes rasterizadas. El resultado podría ser similar mientras el operador aún necesita una línea continua.

Haga que el destinatario abra la exportación en su aplicación real. Compare el área donde la sombra se encuentra con las letras y vea si se puede seleccionar el límite requerido. Para cortar, envíe una copia por separado sin sombras. Si un cliente solo tiene un EPS y quiere el logotipo en un sitio web, abra una copia en un editor compatible, guarde un SVG e inspeccione el dibujo en un navegador.

## Qué conservan AI y CDR para el siguiente diseñador

En [formato AI](https://helpx.adobe.com/illustrator/desktop/save-and-export/export-files-to-different-formats/save-artwork-in-illustrator-ai-format.html), [Illustrator](../../logos/design/illustrator/) puede conservar mesas de trabajo, capas, texto editable y efectos. [CDR](https://product.corel.com/help/CorelDRAW/Documentation-Windows/CorelDRAW-en/CorelDRAW-CorelDRAW-CDR.html) es el formato de trabajo para CorelDRAW. Un original se vuelve valioso cuando tienes que cambiar la dirección de una tienda, agregar una palabra en otro idioma o recuperar una versión para el embalaje oscuro.

Compruebe esto en una copia. Trate de colocar el cursor dentro de la dirección y reemplazar un dígito. Si el editor selecciona solo una colección de nodos, alguien ya ha convertido el texto en contornos. Las letras terminadas mantendrán su forma en una computadora sin la fuente, aunque cambiar un dígito requerirá dibujarlo o restablecer la línea.

:::tip Guarda dos versiones del texto
Guarde el documento de trabajo con texto editable y una nota que identifique la fuente. Para entregar un logotipo terminado, puede guardar una copia con letras esbozadas. Si el diseñador dibujó la letra a mano, pida las rutas originales. Puede que no haya ningún archivo de fuente correspondiente.
:::

Antes de cerrar el trabajo, abra el archivo de trabajo en una carpeta nueva y vea si solicita imágenes faltantes. Incluso con todos los archivos vinculados presentes, podría carecer de la fuente. Pregunte al diseñador por su nombre, versión y una forma de comprar una licencia si planea editar el texto usted mismo.

Si el archivo contiene solo letras delineadas, solicite un archivo de trabajo separado con texto en vivo. En el [tutorial del logotipo de Illustrator](../kak-sdelat-logotip-v-illustrator/), busque el paso de escribir la palabra a editar puntos individuales. Más allá de ese punto ya no puede reemplazar una letra del teclado.

## Cómo revisar los archivos para una web, una etiqueta y un escaparate

Imagine que un florista llamado Stem tiene un emblema ovalado con letras, una ramita fina y una sombra. El desarrollador necesita un dibujo de 120 píxeles de ancho. La impresora está preparando una etiqueta redonda de 45 mm de ancho. Un fabricante de letreros cortará un nombre de vinilo blanco de un metro de ancho. Cada uno envía el mismo correo electrónico pidiendo "el logotipo en formato vectorial".

Abra el archivo maestro primero. Oculte el fondo y la sombra. En nuestro ejemplo, la ramita tiene una línea central con trazos y las hojas son formas cerradas. El nombre es texto en vivo. Mantenga el maestro por separado y haga tres copias para que los cambios en las letras de la ventana no terminen en el sitio.

**Versión web.** Coloque el SVG en el encabezado a su ancho previsto. Si las venas diminutas desaparecen, retírelas de la versión compacta y mantenga la forma de la hoja. Para un listado en una plataforma que solo acepta imágenes rasterizadas, haga un [PNG del SVG](../kak-konvertirovat-svg-v-png/) transparente. Guárdelo en el tamaño que solicite la plataforma. Tienes el original, así que hay pocas razones para agrandar una pequeña copia para otra página.

**Etiqueta impresa.** En este ejemplo, la impresora pide dos milímetros de sangrado en cada lado. Para un círculo de 45 mm de diámetro, el fondo necesita un diámetro de 49 mm. Ahora el borde exterior del fondo y la línea de corte difieren. Pregunte dónde espera la impresora cada uno y compruebe que la guía no se imprimirá en la etiqueta. Restaurar la sombra en esta versión solamente y comparar el PDF con una prueba.

**Escaparate.** El rótulo necesita los bordes de cada letra. Enviar la ramita como una sola línea central y el software de corte podría ver un paso de la hoja por el tallo. Una tira de vinilo necesita ambos bordes. Después de hablar con el operador, convierta el trazo en un contorno cerrado en una copia e inspeccione la base de cada hoja. Los límites internos dejados en una unión podrían hacer que la hoja divida toda una hoja en pedazos.

Compruebe las aberturas en letras y pida al operador una vista previa de corte. Busque rutas duplicadas que se encuentren exactamente una encima de la otra. Son difíciles de detectar desde el relleno en la pantalla, pero el cortador puede pasar por un área dos veces. Confirmar dimensiones, unidades y qué lado del vidrio obtiene el vinilo. Acordar quién refleja las letras para la instalación en el interior.

## Cómo comparar la conversión con el original

Haga una imagen de referencia de la versión de trabajo y vuelva a abrir la exportación en una aplicación diferente. Si está preparando un icono para un diseño, compruebe cómo el [logotipo importa](../kak-vstavit-logotip-v-figma/) en [Figma](../../logos/design/figma/). Dé a ambas imágenes el mismo ancho y coloque una sobre la otra. Reduzca temporalmente la opacidad de la superior. Un doble borde alrededor de todo el dibujo sugiere que la exportación cambió los límites o la escala.

Si una sola palabra difiere, compruebe qué fuente seleccionó el programa de recepción. Si una foto cambió, compare su posición con el marco que la recorta. Un rectángulo blanco detrás de toda la imagen es más fácil de detectar con un fondo de color temporal. Quite ese fondo y restaure la opacidad original después de verificar.

Supongamos que dos letras del signo han perdido sus aberturas mientras la referencia todavía las muestra. Inspeccionelas en la vista de contorno. Si los límites internos permanecen, el problema puede ser cómo el editor llena una forma con agujeros. Si las líneas desaparecieron, repita la exportación de la copia anterior. Es más fácil deshacer un paso aquí que cortar todas esas aberturas a mano.

Guarde la imagen de referencia junto al archivo que envió. Permite que el destinatario marque las diferencias antes de imprimir o cortar incluso sin su aplicación.

Para letras de ventana grande, agregue una dimensión que alguien pueda verificar independientemente. Por ejemplo, especifique la distancia desde el borde izquierdo de la primera letra hasta el borde derecho de la última. Si su ancho incluye una sombra o márgenes vacíos, el operador puede detectar la discrepancia al trazar los contornos solo.

## Qué hacer si solo tienes una imagen

Primero revisa los correos electrónicos antiguos de la impresora. Una tarjeta de visita PDF aún puede contener letras vectoriales incluso si el sitio web ha llevado un pequeño PNG durante años. Compruebe que el diseño coincida con la versión actual. Si no encuentras un original adecuado, puedes [convertir la imagen en rutas vectoriales](../kak-perevesti-logotip-v-vektor/) trazándola automáticamente o dibujando a mano. Compara formas de letras, aberturas y puntas afiladas con la muestra más clara disponible.

Ponga el archivo de trabajo, tres versiones revisadas y una pequeña imagen etiquetada en la carpeta de entrega. Nombres como "sitio web", "etiqueta de 45 mm" y "ventana de 1000 mm" le dicen al personal qué dibujo enviar a un proveedor. Cuando el signo cambia, la siguiente copia puede venir del original de nuevo, con letras editables, la sombra y todas las venas de las hojas.