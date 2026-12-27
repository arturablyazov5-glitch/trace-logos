const fs = require('fs');
const path = require('path');
const { LANDINGS } = require('./lib/en-landings');
const { tools } = require('../tools.json');
const { escHtml } = require('./lib/en-transform');

const routes = new Map(tools.map(({slug}) => [slug, slug]));
for (const {slug, relPath} of LANDINGS) routes.set(slug, path.dirname(relPath).slice(6));
const links = {
  'trace-logos': ['optimize-svg', 'photo-editor'],
  'plates-to-component': ['clean-layers', 'style-scanner'],
  'compress-webp': ['optimize-svg', 'edit-image'],
  'optimize-svg': ['logo-finder', 'compress-webp', 'pdf-to-svg'],
  'logo-finder': ['favicon-generator', 'optimize-svg', 'compress-webp'],
  'favicon-generator': ['logo-finder', 'optimize-svg', 'compress-webp'],
  typograph: ['typograf', 'trace-typograf'],
  'edit-image': ['compress-webp', 'watermark'],
  watermark: ['edit-image', 'compress-webp'],
  'merge-pdf': ['pdf-to-svg'],
  'pdf-to-svg': ['merge-pdf', 'clean-layers'],
  'photo-editor': ['compress-webp', 'edit-image'],
  'clean-layers': ['style-scanner', 'typograf'],
  'style-scanner': ['clean-layers', 'photo-editor'],
  typograf: ['typograph', 'trace-typograf'],
  'trace-typograf': ['typograph', 'typograf'],
  'tilda-helper': ['trace-typograf', 'taptop-helper'],
  'taptop-helper': ['trace-typograf', 'tilda-helper'],
  'reviews-exporter': ['trace-typograf', 'typograf'],
};
const labels = {
  'favicon-generator': ['Генератор фавиконок', 'Favicon generator', 'Generador de favicons', 'Gerador de favicons'],
  'logo-finder': ['label', 'label_en', 'label_es', 'label_pt_br'].map(field => tools.find(tool => tool.slug === 'logo-finder')[field]),
  'optimize-svg': ['Оптимизировать SVG', 'Optimize SVG', 'Optimizar SVG', 'Otimizar SVG'],
  typograph: ['Типограф онлайн', 'Online typographer', 'Tipógrafo en línea', 'Tipógrafo online'],
  'compress-webp': ['Конвертировать JPG и PNG в WebP', 'Convert JPG and PNG to WebP', 'Convertir JPG y PNG a WebP', 'Converter JPG e PNG para WebP'],
  'edit-image': ['Обрезать и отразить фото', 'Crop and flip a photo', 'Recortar y voltear una foto', 'Recortar e espelhar uma foto'],
  watermark: ['Убрать белую надпись с фото', 'Remove white text from a photo', 'Quitar texto blanco de una foto', 'Remover texto branco de uma foto'],
  'merge-pdf': ['Объединить PDF в один файл', 'Merge PDF files', 'Unir archivos PDF', 'Juntar arquivos PDF'],
  'pdf-to-svg': ['Импортировать PDF в Figma', 'Import PDF into Figma', 'Importar PDF a Figma', 'Importar PDF para o Figma'],
  'photo-editor': 'Photo Editor · Figma', 'clean-layers': 'Clean Layers · Figma',
  'style-scanner': 'Style Scanner · Figma', typograf: 'Typograf · Figma',
  'trace-typograf': 'Trace Typograf · Tilda / Taptop',
  'tilda-helper': 'Tilda Helper', 'taptop-helper': 'Taptop Helper',
};
const tips = {
  'compress-webp': [
    "Почему WebP весит больше исходного JPG?|Если JPG уже сильно сжат, высокое качество WebP может увеличить размер файла. Сравни оба варианта, снизь качество на несколько делений и проверь мелкие детали. Если выигрыша нет, оставь оригинал.",
    "Why is my WebP larger than the original JPG?|A high WebP quality setting can increase the size of an already compressed JPG. Lower the quality a few points and inspect fine details. Keep the original if it is still smaller.",
    "¿Por qué pesa más el WebP que el JPG original?|Si el JPG ya está muy comprimido, una calidad alta en WebP puede aumentar el tamaño. Baja la calidad unos puntos y revisa los detalles. Conserva el original si sigue pesando menos.",
    "Por que o WebP ficou maior que o JPG original?|Se o JPG já estiver bem comprimido, a qualidade alta do WebP pode aumentar o tamanho. Reduza a qualidade alguns pontos e confira os detalhes. Mantenha o original se ainda for menor.",
  ],
  'watermark': [
    "Как убрать белую надпись и сохранить светлый фон?|На своём снимке выдели каждую строку отдельно, чтобы в область обработки попало меньше фона. Если исчезают блики, повысь порог белого. Сравни края букв с оригиналом перед скачиванием.",
    "How can I remove white text without losing highlights?|On your own photo, select each line separately to limit the background inside the selection. Raise the white threshold if highlights disappear. Compare the edges with the original before downloading.",
    "¿Cómo quitar texto blanco sin perder los reflejos?|En tu foto, selecciona cada línea por separado para incluir menos fondo. Si desaparecen los reflejos, sube el umbral de blanco. Compara los bordes con el original antes de descargar.",
    "Como remover texto branco sem perder os reflexos?|Na sua foto, selecione cada linha separadamente para incluir menos fundo. Se os reflexos sumirem, aumente o limite de branco. Compare as bordas com o original antes de baixar.",
  ],
  'merge-pdf': [
    "Как объединить PDF и сохранить поиск по тексту?|Расставь документы в нужном порядке и оставь сжатие выключенным. При сжатии страницы превращаются в изображения JPEG. Если исходник уже был сканом без текстового слоя, после объединения поиск в нём не появится.",
    "How can I merge PDFs and keep text searchable?|Arrange the documents and leave compression off. Compression turns each page into a JPEG image. Merging a scan that has no text layer will not make it searchable.",
    "¿Cómo unir PDF y conservar la búsqueda de texto?|Ordena los documentos y desactiva la compresión, que convierte cada página en una imagen JPEG. Un escaneo sin capa de texto seguirá sin permitir búsquedas.",
    "Como juntar PDFs e manter a busca por texto?|Ordene os documentos e deixe a compressão desativada. Ela transforma cada página em uma imagem JPEG. Uma digitalização sem camada de texto continuará sem busca.",
  ],
  'pdf-to-svg': [
    "Как перенести логотип из PDF в Figma для редактирования?|Выберите страницу с логотипом и импортируйте её в векторном режиме. Если в PDF были контуры, вы сможете менять их форму и цвет. Скан останется картинкой, а текст в кривых нельзя будет редактировать как обычный текст.",
    "How do I edit a logo from a PDF in Figma?|Import the logo page in vector mode. You can edit the shape and color of existing paths. A scan stays an image, and text converted to outlines cannot be edited as live text.",
    "¿Cómo editar un logotipo de un PDF en Figma?|Importa la página en modo vectorial. Podrás cambiar la forma y el color de los trazados existentes. Un escaneo seguirá siendo una imagen y el texto convertido en curvas ya no será editable como texto.",
    "Como editar no Figma um logotipo de um PDF?|Importe a página em modo vetorial para alterar a forma e a cor dos traçados existentes. Uma digitalização continua sendo uma imagem e o texto convertido em curvas deixa de ser editável como texto.",
  ],
  'photo-editor': [
    "Как убрать прозрачные поля вокруг PNG в Figma?|Выберите слой с изображением и обрежьте прозрачные края в Photo Editor. Проверьте границы по тени и полупрозрачным деталям. Белые пиксели фона останутся видимыми.",
    "How do I trim transparent padding around a PNG in Figma?|Select the image layer and trim the transparent edges in Photo Editor. Check shadows and translucent details near the edges. Opaque white pixels will remain visible.",
    "¿Cómo recortar los márgenes transparentes de un PNG en Figma?|Selecciona la capa de imagen y recorta los bordes transparentes en Photo Editor. Revisa las sombras y los detalles translúcidos. Los píxeles blancos opacos seguirán visibles.",
    "Como cortar as margens transparentes de um PNG no Figma?|Selecione a camada da imagem e corte as bordas transparentes no Photo Editor. Confira as sombras e os detalhes translúcidos. Os pixels brancos opacos continuarão visíveis.",
  ],
  'clean-layers': [
    "Как удалить скрытые слои в Figma только в одном фрейме?|Выделите нужный фрейм и проверьте число найденных слоёв в Clean Layers. Если в макете есть скрытые варианты для согласования, сохраните копию фрейма перед очисткой. Заливки и обводки можно проверить отдельно.",
    "How do I remove hidden layers from just one Figma frame?|Select the frame and review the layer count in Clean Layers. Duplicate the frame first if it contains hidden alternatives for review. You can check fills and strokes separately.",
    "¿Cómo eliminar capas ocultas de un solo marco en Figma?|Selecciona el marco y revisa el recuento en Clean Layers. Duplica el marco si contiene alternativas ocultas que quieras conservar. Puedes revisar rellenos y trazos por separado.",
    "Como remover camadas ocultas de um único quadro no Figma?|Selecione o quadro e confira a contagem no Clean Layers. Duplique o quadro se houver alternativas ocultas para revisão. Você pode verificar preenchimentos e traços separadamente.",
  ],
  'style-scanner': [
    "Как проверить макет Figma перед передачей заказчику?|Выделите фреймы, которые отдаёте заказчику. В Style Scanner найдите стили и переменные из внешних библиотек. Перейдите к связанным слоям и проверьте, есть ли у получателя доступ к этим библиотекам.",
    "How do I check a Figma design before handoff?|Select the frames you plan to deliver. Use Style Scanner to find styles and variables from external libraries. Jump to the linked layers and check that the recipient has access to each library.",
    "¿Cómo revisar un diseño de Figma antes de entregarlo?|Selecciona los marcos que vas a entregar. Busca estilos y variables de bibliotecas externas con Style Scanner. Abre las capas vinculadas y comprueba que el cliente tenga acceso a las bibliotecas.",
    "Como revisar um design no Figma antes da entrega?|Selecione os quadros que vai entregar. Use o Style Scanner para localizar estilos e variáveis de bibliotecas externas. Abra as camadas vinculadas e confira se o cliente tem acesso às bibliotecas.",
  ],
  'typograf': [
    "Как расставить неразрывные пробелы в Figma?|Выделите текстовые слои и запустите Typograf. После обработки проверьте узкие карточки и кнопки. Если предлог переехал на следующую строку вместе со словом, высота текста могла измениться.",
    "How do I add nonbreaking spaces to Russian text in Figma?|Select the text layers and run Typograf. Check narrow cards and buttons afterwards. Keeping a short preposition with the next word can change the height of the text.",
    "¿Cómo añadir espacios de no separación en textos rusos de Figma?|Selecciona las capas de texto y ejecuta Typograf. Revisa las tarjetas estrechas y los botones. Mantener una preposición junto a la palabra siguiente puede cambiar la altura del texto.",
    "Como inserir espaços inseparáveis em textos russos no Figma?|Selecione as camadas de texto e execute o Typograf. Confira os cartões estreitos e os botões. Manter a preposição junto da próxima palavra pode alterar a altura do texto.",
  ],
  'trace-typograf': [
    "Как исправить переносы предлогов в Tilda и Taptop?|Откройте текстовое поле в редакторе и примените Trace Typograf. Неразрывный пробел удержит короткий предлог рядом со следующим словом. Перед публикацией проверьте переносы в мобильной версии.",
    "How do I fix line breaks in Russian copy on Tilda or Taptop?|Open a text field in the editor and apply Trace Typograf. A nonbreaking space keeps a short preposition with the following word. Check the mobile layout before publishing.",
    "¿Cómo ajustar los saltos de línea en textos rusos de Tilda o Taptop?|Abre el campo de texto y aplica Trace Typograf. Un espacio de no separación mantiene la preposición corta junto a la palabra siguiente. Revisa la versión móvil antes de publicar.",
    "Como ajustar as quebras de linha em textos russos no Tilda ou Taptop?|Abra o campo de texto e aplique o Trace Typograf. Um espaço inseparável mantém a preposição curta junto da próxima palavra. Confira a versão móvel antes de publicar.",
  ],
  'tilda-helper': [
    "Как узнать ID блока в Тильде для CSS?|Найдите блок в редакторе и скопируйте его селектор через Tilda Helper. Для CSS нужен селектор вида #rec123456. Если вы скопировали только ID, добавьте перед ним один знак решётки.",
    "How do I find a Tilda block ID for CSS?|Locate the block in the editor and copy its selector with Tilda Helper. CSS uses a selector such as #rec123456. If you copied just the ID, add a single hash sign in front.",
    "¿Cómo encontrar el ID de un bloque de Tilda para CSS?|Localiza el bloque en el editor y copia el selector con Tilda Helper. En CSS se usa un selector como #rec123456. Si solo copiaste el ID, añade una almohadilla al principio.",
    "Como encontrar o ID de um bloco do Tilda para usar no CSS?|Localize o bloco no editor e copie o seletor com o Tilda Helper. O CSS usa um seletor como #rec123456. Se copiou apenas o ID, adicione uma cerquilha no início.",
  ],
  'taptop-helper': [
    "Как перенести несколько слоёв на другую страницу Taptop?|Удерживайте Cmd на Mac или Ctrl в Windows и по очереди выберите нужные слои. Скопируйте выделение, откройте вторую страницу и вставьте слои. Перед публикацией проверьте их порядок на панели слоёв.",
    "How do I copy multiple layers between Taptop pages?|Hold Cmd on Mac or Ctrl on Windows and click each layer you need. Copy the selection, open the destination page and paste. Check the stacking order in the layers panel before publishing.",
    "¿Cómo copiar varias capas entre páginas de Taptop?|Mantén pulsada la tecla Cmd en Mac o Ctrl en Windows y selecciona las capas. Copia la selección, abre la página de destino y pega las capas. Revisa su orden antes de publicar.",
    "Como copiar várias camadas entre páginas do Taptop?|Segure Cmd no Mac ou Ctrl no Windows e clique nas camadas desejadas. Copie a seleção, abra a página de destino e cole as camadas. Confira a ordem antes de publicar.",
  ],
  'reviews-exporter': [
    "Как выгрузить отзывы с Яндекс Карт для анализа?|Откройте карточку организации и перейдите к отзывам. Запустите Reviews Exporter и сохраните файл Markdown. Для сравнения филиалов сделайте отдельную выгрузку по каждому адресу и укажите филиал в имени файла.",
    "How do I export Yandex Maps reviews for analysis?|Open the business listing and go to its reviews. Run Reviews Exporter and save the Markdown file. To compare locations, export each branch separately and include its name in the filename.",
    "¿Cómo exportar reseñas de Yandex Maps para analizarlas?|Abre la ficha del negocio y entra en las reseñas. Ejecuta Reviews Exporter y guarda el archivo Markdown. Exporta cada sucursal por separado e incluye su nombre en el archivo.",
    "Como exportar avaliações do Yandex Maps para análise?|Abra a ficha da empresa e acesse as avaliações. Execute o Reviews Exporter e salve o arquivo Markdown. Exporte cada filial separadamente e inclua o nome dela no arquivo.",
  ],
  'edit-image': [
    'Как обрезать фото для аватарки или сторис?|Для квадратной аватарки выбери 1 : 1 и оставь лицо в центре, чтобы круглая рамка не срезала края. Для сторис выбери 9 : 16. Если надпись на селфи читается задом наперёд, отрази фото по горизонтали.',
    'How do I crop a profile photo or story?|Choose 1 : 1 and center the face so it fits inside a round profile picture. Use 9 : 16 for a vertical story. Flip the image horizontally to fix reversed text in a selfie.',
    '¿Cómo recortar una foto de perfil o una historia?|Elige 1 : 1 y centra la cara para que encaje en un marco circular. Usa 9 : 16 para una historia vertical. Voltea la foto horizontalmente para corregir el texto invertido.',
    'Como recortar uma foto de perfil ou um story?|Escolha 1 : 1 e centralize o rosto para caber na moldura circular. Use 9 : 16 para um story vertical. Espelhe a foto na horizontal para corrigir o texto invertido.',
  ],
};
const marker = /<!-- RELATED_TOOLS:START -->[\s\S]*?<!-- RELATED_TOOLS:END -->\n?/g;
const languages = ['', 'en', 'es', 'pt-br'];
function withRelatedTools(original, slug, lang) {
  const i = languages.indexOf(lang);
  const base = lang ? '/' + lang + '/tools/' : '/tools/';
  const heading = ['Другие инструменты', 'Related tools', 'Otras herramientas', 'Outras ferramentas'][i];
  const html = original.replace(marker, '');
  if (slug === 'ios-call-screen') return html;
  const anchors = links[slug].map(id => {
    if (!routes.has(id) || !labels[id]) throw new Error('Missing tool ' + id);
    const text = Array.isArray(labels[id]) ? labels[id][i] : labels[id];
    const kind = routes.get(id).startsWith('figma-plugins/') ? 'Figma' :
      routes.get(id).startsWith('extensions/') ? 'Chrome' : 'Web';
    const marks = {
      'favicon-generator': ['✦', 'ICO'],
      'logo-finder': ['URL', 'SVG'], 'compress-webp': ['JPG', 'WebP'], 'optimize-svg': ['&lt;/&gt;', 'SVG'],
      'edit-image': ['⌗', '9:16'], watermark: ['✦', '↺'], 'merge-pdf': ['+', 'PDF'],
      'pdf-to-svg': ['PDF', '✳'], 'clean-layers': ['◇', '✦'], 'style-scanner': ['◉', 'Aa'],
      'photo-editor': ['◩', '⌗'], 'tilda-helper': ['T', '#'], 'taptop-helper': ['T', '◇']
    };
    const [back, front] = marks[id] || ['Tt', '«»'];
    const action = ['Открыть', 'Open', 'Abrir', 'Abrir'][i];
    return `<a href="${base}${routes.get(id)}/"><small>${kind}</small><strong>${escHtml(text)}</strong><span class="rt-open">${action} ↗</span><span class="rt-art" aria-hidden="true"><i>${back}</i><i>${front}</i></span></a>`;
  });
  const [title, body] = tips[slug]?.[i].split('|') || [];
  const block = `<!-- RELATED_TOOLS:START -->
<link rel="stylesheet" href="/tools/assets/related.css">
<aside id="related-tools">
${title ? `<div class="related-tip"><h2>${escHtml(title)}</h2><p>${escHtml(body)}</p></div>` : ''}
<h2>${heading}</h2>
<nav aria-label="${heading}">${anchors.join('\n')}</nav>
</aside>
<!-- RELATED_TOOLS:END -->
`;
  const result = html.replace(/<footer\b/, block + '<footer');
  if (!result.includes(block.trimEnd())) throw new Error('Missing insertion point ' + slug);
  return result;
}

module.exports = { withRelatedTools, routes };
if (require.main === module) {
  for (const lang of languages) {
    for (const [slug, route] of routes) {
      const file = path.join(__dirname, '..', lang, 'tools', route, 'index.html');
      const original = fs.readFileSync(file, 'utf8');
      const result = withRelatedTools(original, slug, lang);
      if (original !== result && !process.argv.includes('--dry-run')) fs.writeFileSync(file, result);
    }
  }
}
