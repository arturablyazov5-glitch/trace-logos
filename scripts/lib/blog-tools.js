// Optional navigation after the article. Keep editorial Markdown untouched.
const tasks = [
  ['compress-webp', ['chto-takoe-webp', 'kak-umenshit-ves-png', 'png-ili-jpg-chto-luchshe', 'ekologichnyj-veb-dizajn'],
    'Сравнить размер JPG или PNG с WebP', 'Compare JPG or PNG file size with WebP',
    'Comparar el tamaño de un JPG o PNG con WebP', 'Comparar o tamanho de um JPG ou PNG com WebP'],
  ['edit-image', ['kak-sdelat-krugluyu-avatarku', 'logotip-dlya-telegram-kanala', 'logotip-dlya-vk-soobshchestva', 'razmery-logotipa-dlya-sajta-i-socsetej'],
    'Обрезать изображение под квадратную аватарку', 'Crop a square profile picture',
    'Recortar una foto de perfil cuadrada', 'Recortar uma foto de perfil quadrada'],
  ['figma-plugins/pdf-to-svg', ['vektornye-formaty-eps-ai-pdf-svg', 'kak-vstavit-logotip-v-figma', 'chto-takoe-brendbuk'],
    'Импортировать страницы PDF в Figma', 'Import PDF pages into Figma',
    'Importar páginas de PDF a Figma', 'Importar páginas de PDF para o Figma'],
  ['figma-plugins/clean-layers', ['kak-narisovat-logotip-v-figma'],
    'Проверить макет в Figma на скрытые слои', 'Find hidden layers in a Figma design',
    'Buscar capas ocultas en Figma', 'Encontrar camadas ocultas no Figma'],
  ['merge-pdf', ['logotip-dlya-pechati', 'logotip-dlya-prezentacii'],
    'Собрать несколько PDF в один документ', 'Combine several PDFs into one document',
    'Unir varios PDF en un documento', 'Juntar vários PDFs em um documento'],
];

function blogTool(slug, lang) {
  const task = tasks.find(([, posts]) => posts.includes(slug));
  if (!task) return '';
  const locale = ['ru', 'en', 'es', 'pt-br'].indexOf(lang);
  if (locale < 0) throw new Error('Unsupported tool locale ' + lang);
  const title = ['Инструмент по теме', 'Related tool', 'Herramienta relacionada', 'Ferramenta relacionada'][locale];
  return `<aside id="related-tool" style="scroll-margin-top:90px" class="callout callout-tip blog-body"><a href="/tools/${task[0]}/" style="display:flex;align-items:center;justify-content:space-between;gap:16px;text-decoration:none;padding:8px 4px"><span><span class="callout-head">${title}</span><strong>${task[locale + 2]}</strong></span><span aria-hidden="true">↗</span></a></aside>`;
}
module.exports = { blogTool, tasks };
