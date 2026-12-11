const { BASE_ORIGIN, escAttr, escHtml } = require('./en-transform');

const labels = {
  es: {
    copy: 'Copiar', added: 'Añadido', modified: 'Actualizado', downloaded: 'Descargas',
    otherCategories: 'Otras categorías',
    step: 'Paso', openPlugin: 'Abrir el plugin de Figma', and: 'y', in: 'en', download: 'Descarga',
    brandColors: 'Colores de marca, códigos HEX y RGB de', specs: 'Características del logotipo de',
    searchInPlugin: 'Busca', catalogCount: 'logotipos en el catálogo',
    pluginIntro: 'En Figma abre el menú Plugins y elige «Trace Logos». Si aún no tienes el plugin, instálalo desde Figma Community.',
    pluginCanvas: 'Colócalo en el lienzo',
    pluginCanvasText: 'Haz clic en la vista previa para insertar una capa vectorial editable y cambiar sus colores o exportarla.',
    pluginOpen: 'Abre el plugin Trace Logos',
    logoCount: 'logotipos',
    copyright: 'Marca comercial de su titular',
    badgeSoon: '(próximamente)', badgeCurrent: '(actual)',
    variants: {
      Full: 'Logotipo completo', 'Full EN': 'Logotipo completo (EN)', '3D Logo': 'Logotipo 3D',
      'PNG Icon': 'Icono PNG', 'SVG Icon': 'Icono SVG', Alternative: 'Alternativo',
      'Alternative 2': 'Alternativo 2', 'Old Logo': 'Logotipo anterior', Compact: 'Compacto',
      Large: 'Grande', Short: 'Corto', Vertical: 'Vertical', Extended: 'Extendido',
      'For Partners': 'Para socios', Detail: 'Detalle', 'Download Badge': 'Insignia de descarga',
      'Outline Icon': 'Icono de contorno', 'Coat of Arms': 'Escudo', '185 years': '185 años',
    },
  },
  'pt-br': {
    copy: 'Copiar', added: 'Adicionado', modified: 'Atualizado', downloaded: 'Downloads',
    otherCategories: 'Outras categorias',
    step: 'Passo', openPlugin: 'Abrir o plugin do Figma', and: 'e', in: 'em', download: 'Baixe',
    brandColors: 'Cores da marca, códigos HEX e RGB de', specs: 'Características do logotipo de',
    searchInPlugin: 'Busque', catalogCount: 'logotipos no catálogo',
    pluginIntro: 'No Figma, abra o menu Plugins e escolha “Trace Logos”. Se ainda não tiver o plugin, instale-o pela Figma Community.',
    pluginCanvas: 'Insira na área de trabalho',
    pluginCanvasText: 'Clique na prévia para inserir uma camada vetorial editável, alterar as cores ou exportar o logotipo.',
    pluginOpen: 'Abra o plugin Trace Logos',
    logoCount: 'logotipos',
    copyright: 'Marca registrada de seu respectivo titular',
    badgeSoon: '(em breve)', badgeCurrent: '(atual)',
    variants: {
      Full: 'Logotipo completo', 'Full EN': 'Logotipo completo (EN)', '3D Logo': 'Logotipo 3D',
      'PNG Icon': 'Ícone PNG', 'SVG Icon': 'Ícone SVG', Alternative: 'Alternativo',
      'Alternative 2': 'Alternativo 2', 'Old Logo': 'Logotipo antigo', Compact: 'Compacto',
      Large: 'Grande', Short: 'Curto', Vertical: 'Vertical', Extended: 'Estendido',
      'For Partners': 'Para parceiros', Detail: 'Detalhe', 'Download Badge': 'Selo de download',
      'Outline Icon': 'Ícone em contorno', 'Coat of Arms': 'Brasão', '185 years': '185 anos',
    },
  },
};

function decodeHtml(text) {
  return text.replace(/&(amp|quot|apos|lt|gt|nbsp|#39);/g, (_, entity) =>
    ({ amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: '\u00a0', '#39': "'" })[entity]);
}

function formatList(text, copy) {
  return text.replace(/\band\b/g, copy.and);
}

function faqTranslation(question, answer, locale, categoryName, itemName) {
  const pt = locale.code === 'pt-br';
  const copy = labels[locale.code];
  const choice = (es, br) => pt ? br : es;
  const patterns = [
    [/^What formats is the (.+) logo available in\?$/, ([, n]) => choice(`¿En qué formatos está disponible el logotipo de ${n}?`, `Em quais formatos o logotipo de ${n} está disponível?`),
      [/ is available in (.+?)\.(?: The main vector format is SVG\.)?$/, ([, f]) => choice(`El logotipo de ${itemName} está disponible en ${formatList(f, copy)}.`, `O logotipo de ${itemName} está disponível em ${formatList(f, copy)}.`) + (answer.endsWith('The main vector format is SVG.') ? choice(' El formato vectorial principal es SVG.', ' O principal formato vetorial é SVG.') : '')]],
    [/^Is there a vector version of the (.+) logo\?$/, ([, n]) => choice(`¿Hay una versión vectorial de ${n}?`, `Existe uma versão vetorial de ${n}?`),
      [/.+/, () => choice('Sí. Descarga el SVG y ábrelo en Figma, Illustrator o Inkscape. El archivo vectorial se puede escalar sin perder calidad.', 'Sim. Baixe o SVG e abra-o no Figma, Illustrator ou Inkscape. O arquivo vetorial pode ser redimensionado sem perder qualidade.')]],
    [/^How do I download the (.+) logo as an ICO file\?$/, ([, n]) => choice(`¿Cómo descargo el logotipo de ${n} en ICO?`, `Como baixar o logotipo de ${n} em ICO?`),
      [/.+/, () => choice('Usa el botón para descargar el archivo ICO y utilizarlo como icono en Windows.', 'Use o botão para baixar o arquivo ICO e utilizá-lo como ícone no Windows.')]],
    [/^Is the (.+) logo free to download\?$/, ([, n]) => choice(`¿Puedo descargar gratis el logotipo de ${n}?`, `Posso baixar grátis o logotipo de ${n}?`),
      [/.+/, () => choice('Sí, puedes descargarlo gratis y sin registro. Respeta las directrices del titular de la marca.', 'Sim, você pode baixá-lo grátis e sem cadastro. Respeite as diretrizes do titular da marca.')]],
    [/^What are the official colors of the (.+) logo\?$/, ([, n]) => choice(`¿Cuáles son los colores del logotipo de ${n}?`, `Quais são as cores do logotipo de ${n}?`),
      [/: ([^.]+)\./, ([, colors]) => choice(`Los colores extraídos del SVG original son: ${colors}.`, `As cores extraídas do SVG original são: ${colors}.`)]],
    [/^What macOS icon styles are available for (.+)\?$/, ([, n]) => choice(`¿Qué estilos de macOS hay para ${n}?`, `Quais estilos de macOS estão disponíveis para ${n}?`),
      [/available in (\d+) styles:/, ([, count]) => choice(`Hay ${count} estilos. Puedes cambiar de estilo en las pestañas de la vista previa.`, `Há ${count} estilos. Alterne entre eles nas abas da prévia.`)]],
    [/^How many design variants does the (.+) logo have\?$/, ([, n]) => choice(`¿Cuántas variantes tiene el logotipo de ${n}?`, `Quantas versões tem o logotipo de ${n}?`),
      [/has (\d+) additional variants?: (.+)\.$/, ([, n, names]) => {
        const variants = names.split(', ').map(label => copy.variants[label] || label).join(', ');
        return choice(`Además del logotipo principal, hay ${n} versiones adicionales: ${variants}.`, `Além do logotipo principal, há ${n} opções adicionais: ${variants}.`);
      }]],
    [/^What other logos are part of the (.+) ecosystem\?$/, ([, n]) => choice(`¿Qué otros logotipos hay en el ecosistema ${n}?`, `Quais outros logotipos fazem parte do ecossistema ${n}?`),
      [/includes: (.+)\.$/, ([, names]) => choice(`El ecosistema también incluye: ${names}.`, `O ecossistema também inclui: ${names}.`)]],
    [/^What other logos are in the ".+" category\?$/, () => choice(`¿Qué otros logotipos hay en «${categoryName}»?`, `Quais outros logotipos estão na categoria “${categoryName}”?`),
      [/includes: (.+)\.$/, ([, names]) => choice(`En esta categoría también encontrarás: ${names}.`, `Nesta categoria você também encontra: ${names}.`)]],
    [/^(?:What's the difference between|How do) the (.+) and (.+) logos(?: differ)?\?$/, ([, a, b]) => choice(`¿En qué se diferencian los logotipos de ${a} y ${b}?`, `Qual é a diferença entre os logotipos de ${a} e ${b}?`),
      [/uses ([^.]+?)\s*[,;]\s*(.+?) uses ([^.]+)\./, ([, a, b, c]) => choice(`Las paletas son distintas: ${itemName} usa ${a}, mientras que ${b} usa ${c}.`, `As paletas são diferentes: ${itemName} usa ${a}, enquanto ${b} usa ${c}.`)]],
  ];
  for (const [qre, output, [are, answerOutput]] of patterns) {
    const q = question.match(qre);
    if (!q) continue;
    const a = answer.match(are);
    if (!a) break;
    return { question: output(q), answer: answerOutput(a).replace(/ and (\d+) more\b/g, choice(' y $1 más', ' e mais $1')) };
  }
  throw new Error(`Missing ${locale.code} FAQ translation for ${question}: ${answer}`);
}

function brandNameFromHeading(html, backup) {
  return decodeHtml(html.match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1]?.replace(/ Logo$/, '') || backup);
}

function renderAbout(text) {
  const links = /<a href="(\/logos\/[a-z\dа-яё-]+\/(?:[a-z\dа-яё-]+\/)?)">([^<>]+)<\/a>/gi;
  let html = '';
  let cursor = 0;
  for (const match of text.matchAll(links)) {
    html += escHtml(text.slice(cursor, match.index));
    html += `<a href="${escAttr(match[1])}">${escHtml(decodeHtml(match[2]))}</a>`;
    cursor = match.index + match[0].length;
  }
  return html + escHtml(text.slice(cursor));
}

function localizeLogoPage(source, { item, category }, url, locale, dictionary, categoryLabels) {
  const pt = locale.code === 'pt-br';
  const copy = labels[locale.code];
  const name = item.name_en || item.name;
  const displayName = item.seo_en?.use_catalog_name_in_mirrors
    ? name + (item.alt_name_en ? ` (${item.alt_name_en})` : '')
    : brandNameFromHeading(source, name);
  const localUrl = `${BASE_ORIGIN}/${locale.code}${encodeURI(url)}`;
  const categoryName = dictionary[`sitemapCat_${category}`] || category;
  const metadata = source.match(/<td class="meta-val">([^<]+)<\/td>/)?.[1] || 'PNG';
  const formats = formatList(decodeHtml(metadata), copy);
  const heading = `Logotipo de ${displayName}`;
  const title = `${heading} ${copy.in} ${formats} · ${locale.download.toLowerCase()}`;
  const description = (pt ? item.desc_pt : item.desc_es) ||
    `${copy.download} o logotipo de ${displayName} ${copy.in} ${formats}.`.replace('Descarga o ', 'Descarga el ');
  const fact = pt ? `${displayName}: logotipo disponível em ${formats}.` : `${displayName}: logotipo disponible en ${formats}.`;
  const localizedAbout = (pt ? item.about_pt : item.about_es) || locale.about[url];
  const about = [fact, localizedAbout].filter(Boolean).join(' ');
  const howtoTitle = pt ? `Como inserir o logotipo de ${name} no Figma` : `Cómo insertar el logotipo de ${name} en Figma`;
  const howto = [
    [copy.pluginOpen, copy.pluginIntro],
    [`${copy.searchInPlugin} «${name}»`, pt
      ? `Digite «${name}» no campo de busca. O componente «${item.figma.replaceAll('/', ' / ')}» inclui as versões do logotipo.`
      : `Escribe «${name}» en el buscador. El componente «${item.figma.replaceAll('/', ' / ')}» incluye las variantes del logotipo.`],
    [copy.pluginCanvas, copy.pluginCanvasText],
  ];
  const faq = [];
  let html = source
    .replace('\n  squareIcoOnly: true,', '')
    .replace(/<title>[^<]+<\/title>/, () => `<title>${escHtml(title)} · Trace Logo's</title>`)
    .replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*/g, (_, open) => open + escAttr(description))
    .replace(/(<meta (?:name|property)="(?:og:title|twitter:title)" content=")[^"]*/g, (_, open) => open + escAttr(title))
    .replace(/(<h1\b[^>]*>)[^<]*(<\/h1>)/, (_, open, close) => open + escHtml(heading) + close)
    .replace(/(<p class="logo-desc" id="logo-desc">)[\s\S]*?(<\/p>)/, (_, open, close) => open + renderAbout(about) + close)
    .replace(/(<time datetime="(\d{4}-\d{2}-\d{2})">)[^<]*(<\/time>)/g,
      (_, open, iso, close) => open + new Intl.DateTimeFormat(locale.htmlLang, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso)) + close)
    .replace(/(<th scope="row" class="meta-key">)(Added|Modified|Downloaded)(<\/th>)/g,
      (_, open, name, close) => open + copy[name.toLowerCase()] + close)
    .replace(/(<td class="meta-val">)([0-9]+) times?(<\/td>)/g,
      (_, open, count, close) => open + Number(count).toLocaleString(locale.htmlLang) + close)
    .replace(/(<td class="meta-val">)([^<]+)(<\/td>)/g,
      (match, open, val, close) => val === metadata ? open + escHtml(formats) + close : match)
    .replace(/(<caption class="sr-only">)[^<]+( brand colors, HEX and RGB codes| logo specs)(<\/caption>)/g,
      (_, open, kind, close) => open + escHtml((kind.startsWith(' brand') ? copy.brandColors : copy.specs) + ' ' + name) + close)
    .replace(/(<span class="catalog-cat-count-label"[^>]*>)[^<]*(<\/span>)/g, (_, open, close) => open + ' ' + copy.logoCount + close)
    .replace(/(<h2[^>]*class="catalog-section-title"[^>]*>)Other categories(<\/h2>)/g, (_, open, close) => open + copy.otherCategories + close)
    .replace(/(<(?:a|span)\b[^>]*data-section-en="([^"]*)"[^>]*>)([^<]+)(<\/(?:a|span)>)/g,
      (_, open, en, text, close) => open + escHtml(categoryLabels.get(decodeHtml(en)) || decodeHtml(text)) + close)
    .replace(/<span class="variant-label" data-mirror-label="([^"]*)">[^<]*(<\/span>)/g,
      (_, label, close) => '<span class="variant-label">' + label + close)
    .replace(/(<span class="variant-label">)([^<]+)(<\/span>)/g,
      (_, open, variant, close) => open + escHtml(copy.variants[decodeHtml(variant)] || decodeHtml(variant)) + close)
    .replace(/id="embed-code"\s+data-page-url="[^"]+"/, `id="embed-code" data-page-url="${escAttr(localUrl)}"`)
    .replace(/data-alt="[^"]+"/, `data-alt="${escAttr(heading)}"`)
    .replace(/(id="preview-img"[^>]*\balt=")[^"]*/, (_, attr) => attr + escAttr(heading))
    .replace(/aria-label="Copy (#[\dA-F]{6})"/gi, `aria-label="${copy.copy} $1"`)
    .replace(/\(current\)(?=")/g, copy.badgeCurrent)
    .replace(/\(soon\)(?=")/g, copy.badgeSoon)
    .replace(/(<h2 id="howto-title"[^>]*>)[^<]*(<\/h2>)/, (_, open, close) => open + escHtml(howtoTitle) + close)
    .replace(/(<span class="howto-step-badge">)Step (\d+)(<\/span>)/g, (_, open, n, close) => open + copy.step + ' ' + n + close)
    .replace(/(<span class="howto-step-title">)[^<]*(<\/span>)\s*(<p class="howto-step-desc">)[^<]*(<\/p>)/g,
      (() => { let n = 0; return (_, titleOpen, titleClose, bodyOpen, bodyClose) => {
        const [title, body] = howto[n++];
        return titleOpen + escHtml(title) + titleClose + '\n' + bodyOpen + escHtml(body) + bodyClose;
      }; })())
    .replace('>Open the Figma plugin</span>', `>${copy.openPlugin}</span>`)
    .replace('>Download ICO</span></button>', `>${escHtml(dictionary.downloadIco)}</span></button>`)
    .replace(/(data-catalog-count="(\d+)">)[^<]+/, (_, open, n) => open + n + '+ ' + copy.catalogCount)
    .replace(/<details class="faq-item" data-q-en="([^"]*)" data-a-en="([^"]*)">\s*<summary class="faq-q">[^<]*<\/summary>\s*<p class="faq-a">([\s\S]*?)<\/p>/g,
      (_, q, a, visible) => {
        const plain = decodeHtml(decodeHtml(a).replace(/<[^>]+>/g, ''));
        const translated = faqTranslation(decodeHtml(q), plain, locale, categoryName, name);
        faq.push(translated);
        let text = escHtml(translated.answer);
        for (const link of visible.matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g)) {
          const label = link[2];
          if (text.includes(label)) text = text.replace(label, () => link[0]);
          else if (link[1].includes('/blog/')) {
            text += pt ? ` <a href="${link[1]}">Leia mais</a>.` : ` <a href="${link[1]}">Leer más</a>.`;
          }
        }
        return `<details class="faq-item">\n          <summary class="faq-q">${escHtml(translated.question)}</summary>\n          <p class="faq-a">${text}</p>`;
      });

  html = html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (_, opening, json, close) => {
    const schema = JSON.parse(json);
    for (const node of schema['@graph']) {
      if (node['@type'] === 'WebPage') {
        Object.assign(node, { '@id': localUrl, url: localUrl, name: title, description, inLanguage: locale.htmlLang });
        node.isPartOf['@id'] = `${BASE_ORIGIN}/${locale.code}/#website`;
      } else if (node['@type'] === 'BreadcrumbList') {
        const [home, catalog, group, logo] = node.itemListElement;
        home.item = `${BASE_ORIGIN}/${locale.code}/`;
        catalog.item = home.item + 'logos/';
        catalog.name = dictionary.breadcrumbLogos;
        group.item = catalog.item + '?s=' + category;
        group.name = categoryName;
        logo.item = localUrl;
      } else if (node['@type'] === 'ImageObject') {
        Object.assign(node, { name: heading, description: fact, copyrightNotice: copy.copyright });
      } else if (node['@type'] === 'HowTo') {
        node.name = howtoTitle;
        node.description = howto[2][1];
        node.step.forEach((step, index) => {
          [step.name, step.text] = howto[index];
        });
      } else if (node['@type'] === 'FAQPage') {
        if (node.mainEntity.length !== faq.length) throw new Error(`FAQ JSON-LD/HTML mismatch for ${url}`);
        node.mainEntity.forEach((entry, index) => {
          entry.name = faq[index].question;
          entry.acceptedAnswer.text = faq[index].answer;
        });
      }
    }
    return opening + '\n' + JSON.stringify(schema, null, 2).replaceAll('<', '\\u003c') + '\n' + close;
  });
  return html;
}

module.exports = { localizeLogoPage };
