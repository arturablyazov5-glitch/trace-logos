---
title: Iconos de aplicación — iOS y Android Tamaños, reglas y errores
description: Haciendo un icono de aplicación de un logotipo — 1024×1024 para la App Store, 512×512 para Google Play, iconos adaptativos para Android, radios de esquina y fallos comunes.
tags: Iconos, Aplicaciones, Diseño
---
Un icono de aplicación es el más pequeño portaaviones de marca y, al mismo tiempo, el más cargado. La gente encuentra su aplicación en la pantalla por ella, entre cincuenta vecinos. La gente decide instalar por ella en la tienda, donde los competidores se sientan justo al lado de ella. Y todo esto en un par de centímetros cuadrados. De ese solo hecho — pequeño tamaño bajo carga enorme— sigue literalmente cada regla a continuación, incluyendo el hecho de que [Apple](../../logos/tech/apple/)'s y [Google](../../logos/search/google/)'s requisitos están en lugares directamente opuestos.

:::note TL;DR
Preparas un archivo maestro **1024×1024 sin esquinas redondeadas y sin transparencia** — todo está montado de él. iOS: el sistema redondea las esquinas en sí, la transparencia está prohibida. Android: un icono adaptable de dos capas (background + foreground), con la forma de máscara fijada por el dispositivo. Y la prueba principal todo sirve: la marca debe llenar el centro y sobrevivir a 48 píxeles.
:::

## Un archivo maestro que todo está construido

Empecemos con las buenas noticias, porque elimina el miedo principal. No necesitas cortar a mano docenas de tamaños para cada pantalla: [Xcode](../../logos/dev/xcode/), Android Studio y constructores multiplataforma (Expo, Flutter) generan todo el conjunto de una fuente. Su trabajo se reduce a una cosa — el maestro adecuado.

| Plataforma | Qué preparar | Tamaño |
| --- | --- | --- |
| App Store (iOS) | icono maestro | 1024×1024 PNG, sin transparencia |
| iPhone/iPad | generado por el maestro | 60–180 juegos de px |
| Google Play | tienda icono | 512×512 PNG |
| Android (dispositivo) | adaptable: fondo + primer plano | 108×108 dp (zona segura 66 dp) |

Como todo crece de un archivo, necesitas entender cómo cada plataforma quiere verlo. Quieren cosas diferentes, y ambos tienen razones sólidas.

## Las reglas de iOS: el sistema lo hace para ti

iOS toma el aspecto uniforme de los iconos en pantalla en sí mismo y levanta ese trabajo fuera del desarrollador. Por lo tanto todas las prohibiciones, cada lógica si usted recuerda el sistema operativo aplica el borde final en sí mismo:

- **No redondees las esquinas tú mismo.** El sistema aplica automáticamente su máscara de superellipse de firma. Envíela pre-redondeada y obtenga doble redondeo con artefactos de esquina.
- **No hay transparencia.** El fondo debe rellenarse: la App Store rechazará áreas transparentes o las llenará negras.
- **No hay texto** — excepto cuando el texto es la marca. Las pequeñas leyendas en un icono son inleables y parecen amateurs.
- **Versión oscura y con una tintura (iOS 18+).** El sistema necesita variantes de movimiento oscuro, así que piensa con antelación sobre cómo la marca vive en un fondo oscuro.

Android comienza de la idea opuesta exacta, por lo que exige un maestro diferente.

## Android reglas: un icono de dos capas

Si iOS decide por sí mismo cómo recortar el icono, Android ya que la versión 8 va más allá: it **divide el icono en dos capas**, fondo y primer plano, luego aplica la máscara en sí: un círculo, una plaza redondeada, un "teardrop", además anima las capas con paralaje. El desarrollador no sabe con antelación qué forma elegirá el dispositivo del usuario, y de esa ignorancia sigue tres reglas:

- **La marca va en la zona segura.** De un lienzo de 108 dp, el centro 66 dp está garantizado visible. Mantenga todo importante dentro de ese círculo, o la máscara corta el borde.
- **El fondo es una capa separada.** Un color sólido o simple gradiente; un fondo patrón se ve inquieto y jittery bajo paralaje.
- **No confíes en la forma.** Como la máscara es impredecible, la marca debe trabajar en cualquiera de ellos, círculo y cuadrado por igual.

Para toda su diferencia, ambas plataformas convergen en un requisito para la marca en sí misma, debe ser extremadamente simple. Por lo tanto, el enfoque para hacer un icono de un logotipo.

## Cómo hacer un icono de un logotipo

El proceso es un pariente del favicón (encubierto en [un artículo separado](../kak-sdelat-favicon/)), pero los requisitos son más estrictos: el icono es más grande y compite para la atención más fuerte. Cinco pasos, cada uno una una consecuencia directa de la prueba "reconocible en 48 píxeles":

1. **Tome la marca en lugar del logotipo completo.** Un logotipo horizontal con texto se convierte en una tira inleable dentro de una plaza. Lo que entra en el icono es el símbolo: una letra, una marca, una forma simplificada.
2. **Escale más grande que parece correcto.** La marca debe llenar el 60-75% del lienzo. Un pequeño icono tímido en medio de un campo vacío simplemente se pierde en la pantalla.
3. **Mínimo detalle.** El cheque es simple: encoge a 48×48 — todavía reconocible? Entonces los gradientes son simples, las líneas gruesas, los elementos uno o dos.
4. **Contrasting background.** El icono vive en papel pintado desconocido, por lo que su propio fondo es obligatorio. Una marca blanca en el color de la marca es un clásico que funciona.
5. **Compruébalo junto a los competidores.** Captura de Pantalla una pantalla de inicio, deja caer su icono en la red, y mira honestamente: ¿la ve el ojo en un segundo?

Cuando uno de los pasos es saltado, el resultado es predecible y siempre el mismo.

:::warning Fallos típicos
- **Todo el logo con texto** - una tira imparable.
- **Una captura de pantalla del sitio web o una mascota detallada** - mush a tamaño pequeño.
- **Líneas de lastre** - desaparecer en pantallas densas cuando se encogieron.
- **Fondo blanco sin frontera** — el icono se fusiona con el tema de luz del lanzador.
- **Diferentes marcas en el icono y en la aplicación** - el usuario no los conecta.
:::

## Icon, favicon y avatar — un sistema

Observe la prueba "supervives a pequeño tamaño" que tiene más que el icono solo. Una marca tiene tres "portaderos pequeños", y hacerlos por separado significa resolver una tarea tres veces. Es más inteligente hacerlo una vez: la misma marca, el mismo color de fondo, la misma lógica de simplificación. El icono de la aplicación es el más detallado de los tres, el favicon el más ascético, el avatar en entre (y se recubre a un círculo [artículo sobre tamaños](../razmery-logotipa-dlya-sajta-i-socsetej/)). Si la marca está diseñada desde el principio en el principio "sobrevives a 16 píxeles", los tres portadores salen de una fuente en media hora.

## El icono como un escaparate: por qué se mueve instala

Hasta ahora hemos discutido el icono como navegación. Pero tiene un segundo trabajo, y explica por qué el icono vale la pena el esfuerzo. En los resultados de la tienda el usuario ve el icono, el nombre y la calificación, luego decide si pulsar por este trío. Por lo tanto, el icono es también un escaparate, y los escaparates se optimizan. Por lo tanto ASO (establecer optimización) prácticas:

- **Iconos de prueba A/B.** Ambas plataformas ofrecen herramientas integradas (experimentos de consola). Los equipos regularmente obtienen ±10–30% para instalar la conversión de un simple intercambio de iconos: la ganancia más barata en el marketing móvil.
- **Qué probar.** Color de fondo, tamaño de marca, presencia de una frontera. No se prueban detalles finos — son invisibles en los resultados de todos modos.
- **Estacionalidad.** Las grandes aplicaciones intercambian el icono de los eventos (Nuevo Año, ventas): un icono de evento se destaca en una fila de los ordinarios. Pero es importante volver a la versión base — reconocimiento de los desdibujos de carnaval perpetuo.
- **Icon = promesa.** La tienda castiga el desvario: un icono "casino" en una aplicación Sudoku trae a los usuarios equivocados, desinstalan a la vez, las gotas de retención, sags ranking.

De este mismo "el icono es una cara que respondes" lógica crecen las razones formales para los rechazos de revisión.

## Errores de submisión de tiendas y cómo terminan

| Error | Consequence |
| --- | --- |
| Canal alfa en un icono App Store | rechazo automático de construcción |
| esquinas redondeadas a mano | doble redondeo, artefactos de esquina |
| Texto pequeño en el icono | la revisión puede perderla, los usuarios no |
| Un competidor o el logotipo de otra persona | rechazo + riesgo de denuncia de derechos |
| Diferentes iconos en la tienda y en la aplicación | confusión, "descargado de lo incorrecto" quejas |
| Una foto como el icono | casi siempre mush en pequeños tamaños |

Una sutileza Android separada sigue de la imprevisibilidad de la máscara: los fabricantes difieren — un círculo en Pixel, una plaza redondeada en Samsung, un "teardrop" en algunas conchas chinas. Así que el icono adaptable se prueba en al menos dos máscaras; el emulador de Android Studio puede hacer esto.

## Qué hacer cuando la marca no encaja en un cuadrado

Un problema separado golpea a las marcas cuya marca es horizontal por naturaleza: un monograma largo, un logo de la familia, un logotipo de dos palabras. La plaza es hostil a ellas, y arde todo en produce exactamente esa tira inleable.

Hay tres maneras legítimas de salir. La primera es tomar un fragmento: la letra inicial, un detalle característico de la marca, un elemento reconocible como una cola o un serif. La segunda es construir un monograma de las iniciales cuando el nombre funciona largo. La tercera está usando el símbolo gráfico de la marca, si uno existe separadamente de la marca de palabras.

Una regla cubre los tres: el fragmento elegido también debe aparecer en otro lugar para el usuario, de lo contrario el enlace a la marca nunca se forma. Por lo tanto, paga empujar ese fragmento a otros portadores también — el avatar social, el favicon, el embalaje. Después de unos meses de tal repetición el detalle comienza a leer como una marca en su propio derecho, y la cuestión de qué poner en la plaza cierra para siempre.

## Lista de verificación técnica antes de presentar

1. Maestro 1024×1024, PNG, sin canal alfa, esquinas cuadradas.
2. Android: fondo + capas de primer plano, marca en la zona segura de 66 p.m.
3. Prueba a 48 px y en fondos de pantalla ligeros/de oscuros.
4. Versión oscura para iOS 18+.
5. La fuente es vectorial: el próximo rediseño le agradecerá. Por qué vector es una base obligatoria está cubierta en el [artículo sobre vectores y raster](../vektor-i-rastr-raznica/).
6. Verifique dos máscaras Android (cerca y cuadrado redondeado).
7. Icon alineado con el favicon y el avatar — una marca, un color, un sistema.

## La línea inferior

Todo se reduce a una cadena: una marca vectorial → a 1024×1024 master con espacio para ahorrar en la simplicidad → conjuntos autogenerados. iOS se redondea y prohíbe la transparencia, Android quiere dos capas y una zona segura, pero ambas plataformas sirven una y la misma prueba: es el icono reconocible a 48 pixeles en papel pintado ocupado entre cincuenta vecinos? Pasa esa prueba y pasas revisión y el escaparate.

Para ver cómo las marcas fuertes resuelven sus marcas en pequeños tamaños, navega por nuestras marcas [Logotipos](../../logos/) — muchas empresas tienen tanto logos completos como iconos distintos en vectores.
