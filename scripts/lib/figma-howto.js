// Shared HowTo copy for visible logo-card instructions and HowTo JSON-LD.
// Keep in sync with the plugin's selectVariant, insertBtn and detailPreview
// (tools/figma-plugins/trace-logos/ui.html) and svgNode/pngNode (code.js).
const copy = {
  ru: name => ({
    title: `Как вставить лого ${name} в Figma`,
    description: `Три шага, чтобы вставить выбранный вариант логотипа ${name} в Figma через плагин Trace Logos.`,
    steps: [
      ['Откройте плагин Trace Logos', 'В Figma: меню «Plugins» → «Trace Logos». Если ещё не установлен, поставьте один раз из Figma Community.'],
      [`Найдите «${name}» по названию`, `Введите «${name}» в поиск плагина, откройте логотип и выберите нужный из доступных вариантов.`],
      ['Вставьте на холст', 'Нажмите «Вставить SVG в Figma» или «Вставить PNG в Figma» (в зависимости от выбранного варианта) либо перетащите превью на холст. SVG вставляется как редактируемая векторная графика, PNG — как растровое изображение.'],
    ],
  }),
  en: name => ({
    title: `How to add the ${name} logo in Figma`,
    description: `Three steps to insert the selected variant of the ${name} logo in Figma using the Trace Logos plugin.`,
    steps: [
      ['Open the Trace Logos plugin', 'In Figma: the Plugins menu → "Trace Logos". Install it once from the Figma Community if you haven’t already.'],
      [`Search for "${name}"`, `Type "${name}" into the plugin’s search field, open the logo and choose one of the available variants.`],
      ['Insert it on the canvas', 'Use the SVG or PNG insert button for the selected variant, or drag the preview onto the canvas. SVG is inserted as editable vector artwork; PNG is inserted as a raster image.'],
    ],
  }),
  es: name => ({
    title: `Cómo insertar el logotipo de ${name} en Figma`,
    description: `Tres pasos para insertar la variante seleccionada del logotipo de ${name} en Figma con el plugin Trace Logos.`,
    steps: [
      ['Abre el plugin Trace Logos', 'En Figma abre el menú Plugins y elige «Trace Logos». Si aún no tienes el plugin, instálalo desde Figma Community.'],
      [`Busca «${name}»`, `Escribe «${name}» en el buscador del plugin, abre el logotipo y elige una de las variantes disponibles.`],
      ['Insértalo en el lienzo', 'Usa el botón de inserción SVG o PNG, según la variante elegida, o arrastra la vista previa al lienzo. El SVG se inserta como gráfico vectorial editable; el PNG, como imagen rasterizada.'],
    ],
  }),
  'pt-br': name => ({
    title: `Como inserir o logotipo de ${name} no Figma`,
    description: `Três passos para inserir a versão selecionada do logotipo de ${name} no Figma com o plugin Trace Logos.`,
    steps: [
      ['Abra o plugin Trace Logos', 'No Figma, abra o menu Plugins e escolha “Trace Logos”. Se ainda não tiver o plugin, instale-o pela Figma Community.'],
      [`Busque «${name}»`, `Digite «${name}» no campo de busca do plugin, abra o logotipo e escolha uma das versões disponíveis.`],
      ['Insira na área de trabalho', 'Use o botão de inserção de SVG ou PNG, conforme a versão selecionada, ou arraste a prévia para a área de trabalho. O SVG é inserido como arte vetorial editável; o PNG, como imagem rasterizada.'],
    ],
  }),
};

function buildFigmaHowtoSteps(name, lang = 'ru') {
  return copy[lang](name);
}

module.exports = { buildFigmaHowtoSteps };
