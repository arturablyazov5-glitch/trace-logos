// The Spanish homepage uses the same generated layout and data as the EN mirror.
// Shared data-i18n labels are baked separately with the Spanish dictionary.
const { escHtml } = require('./en-transform');

const COPY = [
  ['brand logos in vector (SVG) and emoji: free download', 'logotipos vectoriales (SVG) y emojis para descargar gratis'],
  ['brand logos in vector (SVG) and emoji', 'logotipos vectoriales (SVG) y emojis'],
  ['brand logos in vector (SVG and PNG) and', 'logotipos de marcas en SVG y PNG y'],
  ['Logos of Russian and international brands in vector (SVG) and PNG, plus Apple, Google and Microsoft emoji.', 'Logotipos de marcas rusas e internacionales en SVG y PNG, además de emojis de Apple, Google y Microsoft.'],
  ['Apple, Google and Microsoft emoji.', 'emojis de Apple, Google y Microsoft.'],
  ['Search, color editor, Figma export — free.', 'Búsqueda, editor de colores y exportación a Figma gratis.'],
  ['Download, recolor and export to Figma.', 'Descarga, cambia los colores y exporta a Figma.'],
  ['Free, no signup.', 'Gratis y sin registro.'],
  ['"inLanguage": "en"', '"inLanguage": "es"'],
  ['Open library of vector logos (SVG), emoji and icons', 'Biblioteca abierta de logotipos vectoriales (SVG), emojis e iconos'],
  ['"name": "Logos"', '"name": "Logotipos"'],
  ['Vector logos of Russian and international brands: SVG and PNG — free download', 'Descarga gratis logotipos de marcas rusas e internacionales en SVG y PNG'],
  ['"name": "Emoji"', '"name": "Emojis"'],
  ['Apple, Google and Microsoft emoji in PNG — free download', 'Descarga gratis emojis de Apple, Google y Microsoft en PNG'],
  ['Articles about logos, SVG and PNG formats, emoji and brands', 'Artículos sobre logotipos, archivos SVG y PNG, emojis y marcas'],
  ['"name": "Bank logos"', '"name": "Logotipos de bancos"'],
  ['SVG and PNG logos of Russian banks: T-Bank, Alfa, VTB, Sber', 'Logotipos SVG y PNG de bancos rusos como T-Bank, Alfa, VTB y Sber'],
  ['"name": "Social media logos"', '"name": "Logotipos de redes sociales"'],
  ['SVG and PNG logos of social networks and messengers', 'Logotipos SVG y PNG de redes sociales y aplicaciones de mensajería'],
  ['"name": "Marketplace logos"', '"name": "Logotipos de plataformas de comercio electrónico"'],
  ['SVG and PNG logos of marketplaces: Ozon, Wildberries, Avito', 'Logotipos SVG y PNG de plataformas como Ozon, Wildberries y Avito'],
  ['"name": "AI logos"', '"name": "Logotipos de IA"'],
  ['SVG and PNG logos of AI and neural networks: ChatGPT, Claude, Gemini', 'Logotipos SVG y PNG de herramientas de IA como ChatGPT, Claude y Gemini'],
  ['"name": "Sitemap"', '"name": "Mapa del sitio"'],
  ["All logo categories, emoji and collections of Trace Logo's", "Todas las categorías de logotipos, emojis y colecciones de Trace Logo's"],
  ['class="hero-h1-row">Logos ', 'class="hero-h1-row">Logotipos '],
  ['<br class="hero-br-mobile"> brands and ', '<br class="hero-br-mobile"> de marcas y '],
  ['</a> emoji</span>', '</a> emojis</span>'],
  ['>for design and development</span>', '>para diseño y desarrollo</span>'],
  ['Grinning face', 'Cara sonriente'],
  ['Download, recolor and export to Figma — <strong>no signup</strong>', 'Descarga, cambia los colores y exporta a Figma <strong>sin registro</strong>'],
  ['Find a logo or emoji…', 'Busca un logotipo o un emoji…'],
  ['aria-label="Search logos and emoji"', 'aria-label="Buscar logotipos y emojis"'],
  ['aria-label="Search results"', 'aria-label="Resultados de búsqueda"'],
  ['>Find</button>', '>Buscar</button>'],
  ['class="hero-or">or</span>', 'class="hero-or">o</span>'],
  ['>Go straight to the library</a>', '>Ir al catálogo</a>'],
  ['>Popular logos</h2>', '>Logotipos populares</h2>'],
  ['The most in-demand brands in the catalog', 'Las marcas más buscadas del catálogo'],
  ['>All logos →</a>', '>Todos los logotipos →</a>'],
  ['>All tools →</a>', '>Todas las herramientas →</a>'],
  ['>Logo categories</h2>', '>Categorías de logotipos</h2>'],
  ['sections — from banks to AI', 'categorías, de banca a inteligencia artificial'],
  ['>Open catalog →</a>', '>Abrir el catálogo →</a>'],
  ['>Apple, Google and Microsoft emoji</h2>', '>Emojis de Apple, Google y Microsoft</h2>'],
  ['emoji in PNG and SVG — search in Russian and English', 'emojis en PNG y SVG con búsqueda en ruso e inglés'],
  ['>All emoji →</a>', '>Todos los emojis →</a>'],
  ['Logos and emoji — right inside Figma', 'Logotipos y emojis directamente en Figma'],
  ['No need to download files and drag them onto the canvas. Find a brand or emoji', 'Busca una marca o un emoji'],
  ['in the plugin and insert it into your design in one click — as vector layers ready to edit.', 'en el plugin e insértalo en tu diseño con un clic, como capas vectoriales editables.'],
  ['emoji in Russian and English', 'emojis en ruso e inglés'],
  ['Insert as vector layers — no raster or extra code', 'Inserción como capas vectoriales editables'],
  ['Color editor and variant picker inside the plugin', 'Editor de colores y selector de variantes en el plugin'],
  ['Install in Figma', 'Instalar en Figma'],
  ['Free with no signup', 'Gratis y sin registro'],
  ['Find a logo…', 'Busca un logotipo…'],
  ['class="ff-tab active">Logos</span>', 'class="ff-tab active">Logotipos</span>'],
  ['class="ff-tab">Emoji</span>', 'class="ff-tab">Emojis</span>'],
  ['Insert into Figma', 'Insertar en Figma'],
  ['Figma plugin', 'Plugin de Figma'],
  ['>Tools</h2>', '>Herramientas</h2>'],
  ['Everything for working with logos — right in the browser', 'Edita y exporta logotipos desde el navegador'],
  ['>Color editor</div>', '>Editor de colores</div>'],
  ['Recolor logos online: HSV picker, change history, undo and redo.', 'Cambia los colores con el selector HSV, consulta el historial y deshaz o rehace cambios.'],
  ['Export to Figma', 'Exportar a Figma'],
  ['Copy ready SVG and paste straight onto the Figma canvas — no code cleanup.', 'Copia el SVG y pégalo directamente en el lienzo de Figma.'],
  ['SVG, PNG & ZIP', 'SVG, PNG y ZIP'],
  ['Download in the format you need or grab all logo variants in one archive.', 'Descarga el formato que necesites o todas las variantes en un archivo ZIP.'],
  ['>Compress images</div>', '>Comprimir imágenes</div>'],
  ['Convert photos to WebP and optimize SVGs in batches with a before-and-after preview.', 'Convierte fotos a WebP y optimiza SVG por lotes con vista previa del antes y el después.'],
  ['>Remove watermarks</div>', '>Quitar marcas de agua</div>'],
  ['Remove watermarks from photos with inpainting. Your images stay on your device.', 'Quita marcas de agua de tus fotos sin subirlas a un servidor.'],
  ['>Merge PDFs</div>', '>Combinar PDF</div>'],
  ['Drag and reorder PDFs, then download them as a single file.', 'Arrastra y reordena los PDF y descárgalos en un solo archivo.'],
  ['>Crop and rotate photos</div>', '>Recortar y girar fotos</div>'],
  ['Crop, rotate, and straighten images in your browser.', 'Recorta, gira y endereza imágenes en el navegador.'],
  ['>iOS call screen</div>', '>Pantalla de llamada de iOS</div>'],
  ['Create an incoming iPhone call screenshot with a custom name, time, background, and button language.', 'Crea una captura de llamada entrante de iPhone con el nombre, la hora, el fondo y el idioma que elijas.'],
  ['Chrome extension that exports reviews from Yandex Maps, Avito, and Ozon, plus Telegram comments, into one .md file.', 'Extensión de Chrome que exporta reseñas de Yandex Maps, Avito y Ozon, y comentarios de Telegram, a un archivo .md.'],
  ['>Logo collections</h2>', '>Colecciones de logotipos</h2>'],
  ['Ready-made sets for a specific task', 'Selecciones de logotipos por tema'],
];

const COLLECTIONS = {
  browsers: 'Logotipos de navegadores',
  'cloud-storage': 'Logotipos de servicios de almacenamiento en la nube',
  'music-streaming': 'Logotipos de servicios de música en streaming',
  'video-streaming': 'Logotipos de servicios de vídeo en streaming',
  'design-tools': 'Logotipos de herramientas de diseño',
  education: 'Logotipos de plataformas educativas',
  'health-fitness': 'Logotipos de aplicaciones de salud y ejercicio',
  'russian-tv-channels': 'Logotipos de canales de televisión rusos',
};

function translateSpanishHome(html, dictionary) {
  for (const [english, spanish] of COPY) html = html.replaceAll(english, spanish);
  html = html.replace(/Search (\d+) logos and (\d+) emojis en ruso e inglés/g,
    'Busca entre $1 logotipos y $2 emojis en ruso e inglés');
  html = html.replace(/\balt="([^"]+) logo"/g, 'alt="Logotipo de $1"');
  return html.replace(/(<a\b[^>]*href="\/en\/(logos|collections)\/([^/"]+)\/"[^>]*>(?:(?!<\/a>)[\s\S])*?<span class="catalog-cat-name">)[^<]+<\/span>/g,
    (match, opening, section, slug) => {
      const label = section === 'logos' ? dictionary[`sitemapCat_${slug}`]
        : dictionary[`sitemapColl_${slug}`] || COLLECTIONS[slug];
      return label ? `${opening}${escHtml(label)}</span>` : match;
    });
}

module.exports = { translateSpanishHome };
