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
  let caseLinks = '';
  if (lang === 'ru') {
    const studies = require('./client-cases').casesForPost(slug);
    if (studies.length) caseLinks = `<aside class="callout callout-tip blog-body">
      <span class="callout-head">${studies.length > 1 ? 'Кейсы' : 'Кейс'} Рафаэля Мансурова</span>
      ${studies.map(({ href, label }) => `<a href="${href}">${label}</a>`).join('<br>')}
    </aside>`;
  }
  caseLinks += require('./emoji-collections').blogCollections(slug, lang);
  const task = tasks.find(([, posts]) => posts.includes(slug));
  if (!task) return caseLinks;
  const locale = ['ru', 'en', 'es', 'pt-br'].indexOf(lang);
  if (locale < 0) throw new Error('Unsupported tool locale ' + lang);
  const title = ['Инструмент по теме', 'Related tool', 'Herramienta relacionada', 'Ferramenta relacionada'][locale];
  return caseLinks + `<aside id="related-tool" style="scroll-margin-top:90px" class="callout callout-tip blog-body"><a href="/tools/${task[0]}/" style="display:flex;align-items:center;justify-content:space-between;gap:16px;text-decoration:none;padding:8px 4px"><span><span class="callout-head">${title}</span><strong>${task[locale + 2]}</strong></span><span aria-hidden="true">↗</span></a></aside>`;
}
// The localized builds rewrite the shortcut URL.
const finderGuides = new Set(['kak-skachat-logotip-s-sajta', 'svg-ili-png-dlya-logotipa', 'kak-vstavit-logotip-v-figma']);
function withFinderLink(body, slug, lang) {
  if (!finderGuides.has(slug)) return body;
  const [title, action] = {
    ru: ['Найти логотип по адресу сайта и скачать доступные файлы', 'Найти логотип'],
    en: ['Find a logo by website address and download the available files', 'Find a logo'],
    es: ['Busca un logotipo por la dirección del sitio y descarga los archivos disponibles', 'Buscar logotipo'],
    'pt-br': ['Encontre um logotipo pelo endereço do site e baixe os arquivos disponíveis', 'Buscar logotipo'],
  }[lang];
  const card = `<a class="blog-finder" href="/tools/logo-finder/">
        <strong>${title}</strong>
        <span class="blog-finder-action">${action}<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></span>
        <span class="blog-finder-art" aria-hidden="true">
          <span class="blog-finder-window"><span>aviasales.ru</span><img src="/assets/logos/svgs/aviasales-full.svg" width="141" height="26" alt=""></span>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>
        </span>
      </a>`;
  const insertionPoint = slug === 'kak-skachat-logotip-s-sajta' ? /<\/h2>/ : /<\/p>/;
  return body.replace(insertionPoint, end => end + '\n      ' + card);
}
module.exports = { blogTool, tasks, withFinderLink };
