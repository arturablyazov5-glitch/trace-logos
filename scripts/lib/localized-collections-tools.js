const path = require('path');
const fs = require('fs');
const { tokenizer } = require('acorn');
const { BASE_ORIGIN, escHtml, escAttr } = require('./en-transform');
const { LANDINGS } = require('./en-landings');

const ROOT = path.join(__dirname, '..', '..');
const { collections } = require('../../collections.json');
const { tools } = require('../../tools.json');

const TOOL_ASSETS = [
  'button-labels.js', 'context-menu-demo-data.js', 'context-menu-demo.js',
  'instructions.js', 'paywall-component.js', 'utils.js',
  // Static plugin guides have no client-side demo to translate.
  ...LANDINGS.filter(({ slug }) => !['trace-logos', 'plates-to-component'].includes(slug))
    .map(({ slug }) => `lp-${slug}.js`),
];
const TOOL_ASSET_PATH = /^\/tools\/assets\/([^/?]+)(?:\?[^"]*)?$/;

function sectionPaths() {
  return [
    ...collections.map(({ slug }) => `/collections/${slug}/`),
    '/tools/',
    ...tools.map(({ slug }) => `/tools/${slug}/`),
    ...LANDINGS.map(({ relPath }) => '/' + relPath.replace(/index\.html$/, '')),
  ];
}

const ENTITIES = {
  lt: '<', gt: '>', amp: '&', apos: "'", quot: '"', nbsp: ' ', ndash: '–',
  mdash: '—', hellip: '…', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”',
};

function normalize(text) {
  return text.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (original, entity) => {
    if (entity.startsWith('#')) {
      const codePoint = entity[1] === 'x' ? parseInt(entity.slice(2), 16) : Number(entity.slice(1));
      if (codePoint > 0 && codePoint <= 0x10ffff) return String.fromCodePoint(codePoint);
    }
    return ENTITIES[entity] ?? original;
  }).replace(/\s+/g, ' ').trim();
}

const PRODUCT_NAMES = new Set([
  'Clean Layers', 'Photo Editor', 'Reviews Exporter', 'Style Scanner',
  'Taptop Helper', 'Tilda Helper', 'Trace Typograf', 'Typograf', 'PDF to Figma',
]);

function translatable(text) {
  return /\p{L}/u.test(text) && !PRODUCT_NAMES.has(text)
    && !/^(?:[#.][\w-]+|\/[\w/_-]+|rgb\(|var\(|\$\s+|\w+[=:][^ ]+)/.test(text)
    && !/^(?:Figma|Tilda|Taptop|GitHub|YouTube|Telegram|Yandex|Apple|Google|Microsoft|Ozon|Windows|macOS|Android|Linux|English|Русский|Trace Logo['’]s|\w+:\/\/\S+|[\w/.-]+\.(?:png|svg|zip|pdf|json|txt|md|js|html)|[\dA-Z +−×%→←↑↓/•·._-]+)$/.test(text);
}

function mapText(text, translate, escape = s => s) {
  const key = normalize(text);
  if (!translatable(key)) return text;
  const value = translate(key);
  if (!value || key === value) return text;
  return text.match(/^\s*/)[0] + escape(value) + text.match(/\s*$/)[0];
}

function schemaUrl(value, localeCode, pageUrl) {
  if (!value.startsWith(BASE_ORIGIN + '/')) return value;
  const relative = value.slice(BASE_ORIGIN.length).replace(/^\/en(?=\/)/, '');
  const pathname = relative.split(/[?#]/, 1)[0];
  const localized = pathname === '/' || pathname === pageUrl || SECTION_PATHS.has(pathname)
    || /^\/logos\/(?:[^/]+\/[^/]+\/)?$/.test(pathname);
  return localized ? BASE_ORIGIN + '/' + localeCode + relative : value;
}

const SECTION_PATHS = new Set(sectionPaths());

function rewriteSchema(node, transform, pageUrl, localeCode) {
  if (Array.isArray(node)) return node.map(child => rewriteSchema(child, transform, pageUrl, localeCode));
  if (!node || typeof node !== 'object') return node;
  const entityType = node['@type'];
  const brand = ['Brand', 'Person', 'Organization', 'Thing', 'ImageObject'].includes(entityType)
    || entityType === 'ListItem' && typeof node.url === 'string' && /\/logos\/[^/]+\/[^/]+\/$/.test(node.url);
  for (const [key, val] of Object.entries(node)) {
    if (typeof val === 'object') {
      node[key] = rewriteSchema(val, transform, pageUrl, localeCode);
    } else if (typeof val === 'string') {
      if (key === 'inLanguage') {
        node[key] = localeCode === 'pt-br' ? 'pt-BR' : localeCode;
      } else if (['url', '@id', 'item'].includes(key)) {
        node[key] = schemaUrl(val, localeCode, pageUrl);
      } else if (['headline', 'description', 'text', 'alternateName'].includes(key) || key === 'name' && !brand) {
        node[key] = mapText(val, transform);
      } else if (entityType === 'Person' && key === 'name' && val === 'Рафаэль Мансуров') {
        node[key] = 'Rafael Mansurov';
      }
    }
  }
  return node;
}

const HTML_TOKEN = /<!--[\s\S]*?-->|<(script|style|svg|code|pre)\b[^>]*>[\s\S]*?<\/\1\s*>|<[a-zA-Z/!](?:[^<>"']|"[^"]*"|'[^']*')*>|[^<]+|</g;
const ATTRIBUTE = /(\s(?:title|aria-label|alt|placeholder|data-caption|data-tooltip|data-paywall-primary-label|data-title|data-desc|data-description)=)(["'])(.*?)\2/gs;
const META_TEXT = /\b(?:name|property)="(?:description|keywords|(?:og|twitter):(?:description|title|image:alt))"/;
const CATALOG_CARD = /<a\b[^>]*\bclass="[^"]*\blogo-card\b[^"]*"[^>]*>[\s\S]*?<\/a>/g;

function rewriteScript(code, translate, includeEnglish = false, iosPreview = false) {
  // Token positions let us adjust UI literals without touching JavaScript identifiers,
  // URLs, DOM selectors, expressions or event names.
  const scanner = tokenizer(code, { ecmaVersion: 'latest', allowHashBang: true });
  const edits = [];
  // The iOS utility exports a mock-up in the language selected by the user.
  // Localize its controls, keeping the screenshot's RU and EN labels intact.
  const previewRanges = iosPreview ? [...code.matchAll(/const (?:ACTIVE_LABELS|LANGS) = \{[\s\S]*?^  \};/gm)] : [];
  // This function already selects its copy at runtime from document.lang.
  // Keep the language table intact while translating other instruction labels.
  const multilingualRanges = [...code.matchAll(/^  function ensureFaqLastQuestion\(\) \{[\s\S]*?^  \}/gm)];
  if (code.includes('Legacy downloads use the shared checkout.')) {
    multilingualRanges.push(...code.matchAll(/^  const copy = \{[\s\S]*?^  \};/gm));
  }
  let previous;
  let token = scanner.getToken();
  while (token.type.label !== 'eof') {
    const next = scanner.getToken();
    if (token.type.label === 'string' || token.type.label === 'template') {
      const text = token.value;
      const key = next.type.label === ':' && (previous?.type.label === '{' || previous?.type.label === ',');
      const control = /^(?:use (?:strict|asm)$|\([\w-]+:)/.test(text ?? '');
      const displayEnglish = includeEnglish && !control && /(?:[A-Z][a-z]+ |\s[A-Za-z]{2,}|…)/u.test(text ?? '');
      const previewLabel = [...previewRanges, ...multilingualRanges]
        .some(match => token.start >= match.index && token.end <= match.index + match[0].length);
      if (typeof text === 'string' && !previewLabel && (displayEnglish || /\p{Script=Cyrillic}/u.test(text))
        && !key && !/^[#./][^\s]*$/.test(text)) {
        const attributeOrMarkup = /<\/?[a-zA-Z][^>]*>/.test(text);
        const value = attributeOrMarkup
          ? rewriteMarkup(text, translate, '', '', false)
          : text.split('\n').map(line => mapText(line, translate)).join('\n');
        if (value !== text) {
          const escaped = token.type.label === 'template'
            ? value.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${')
            : JSON.stringify(value);
          edits.push({ start: token.start, end: token.end, value: escaped });
        }
      }
    }
    previous = token;
    token = next;
  }
  for (const edit of edits.reverse()) {
    code = code.slice(0, edit.start) + edit.value + code.slice(edit.end);
  }
  return code;
}

function rewriteMarkup(html, translate, url, localeCode, includeScripts = true) {
  return html.replace(HTML_TOKEN, (token, section) => {
    if (section === 'script') {
      const start = token.slice(0, token.indexOf('>') + 1);
      const inner = token.slice(start.length, token.lastIndexOf('</script'));
      if (start.includes('type="application/ld+json"')) {
        const data = rewriteSchema(JSON.parse(inner), translate, url, localeCode);
        return start + '\n' + JSON.stringify(data, null, 2).replace(/</g, '\\u003c') + '\n</script>';
      }
      if (!includeScripts || /\bsrc=/.test(start) || !/\p{Script=Cyrillic}/u.test(inner)) return token;
      const iosPreview = url === '/tools/ios-call-screen/';
      const code = rewriteScript(inner, translate, false, iosPreview);
      return start + code + '</script>';
    }
    if (section || token.startsWith('<!--')) return token;
    if (token.startsWith('<')) {
      token = token.replace(ATTRIBUTE, (original, prefix, quote, text) => {
        const value = mapText(text, translate, escAttr);
        return value === text ? original : `${prefix}"${value}"`;
      });
      if (token.startsWith('<meta') && META_TEXT.test(token)) {
        token = token.replace(/(\scontent=")([^"]+)"/, (_, prefix, text) => prefix + mapText(text, translate, escAttr) + '"');
      }
      return token;
    }
    return mapText(token, translate, escHtml);
  });
}

function readToolAsset(name) {
  const source = fs.readFileSync(path.join(ROOT, 'tools', 'assets', name), 'utf8');
  if (name.startsWith('lp-')) {
    const languageCondition = "document.documentElement.lang === 'en'";
    if (!source.includes(languageCondition)) throw new Error(`Missing landing language condition: ${name}`);
    return source.replace(languageCondition, "document.documentElement.lang !== 'ru'");
  }
  return source;
}

function collectSectionPhrases(html, url) {
  const phrases = new Set();
  transformSection(html, url, 'es', phrase => { phrases.add(phrase); return phrase; });
  return [...phrases];
}

function collectSectionAssetPhrases() {
  const phrases = new Set();
  for (const asset of TOOL_ASSETS) {
    rewriteScript(readToolAsset(asset), phrase => { phrases.add(phrase); return phrase; }, asset.startsWith('lp-'));
  }
  return [...phrases];
}

function transformSection(html, url, localeCode, translate) {
  const cards = [];
  const preserve = card => {
    cards.push(card);
    return `<!-- LOCALIZED_SECTION_CARD_${cards.length - 1} -->`;
  };
  let source = html.replace(CATALOG_CARD, preserve);
  if (url === '/tools/ios-call-screen/') {
    source = source.replace(/<span class="ios-action-label"[^>]*>[^<]*<\/span>/g, preserve);
  }
  return rewriteMarkup(source, translate, url, localeCode)
    .replace(/<!-- LOCALIZED_SECTION_CARD_(\d+) -->/g, (_, index) => cards[index]);
}

function localizedCopy(localeCode) {
  return require(path.join(ROOT, 'tools', `section-copy-${localeCode}.json`));
}

// Headlines with colored spans and line breaks need to be written as a whole,
// then divided at the existing emphasis boundaries.
const TOOL_HEADINGS = {
  '/tools/': {
    es: ['Herramientas para', 'diseño y desarrollo web'],
    'pt-br': ['Ferramentas para', 'design e desenvolvimento web'],
  },
  '/tools/merge-pdf/': {
    es: ['Unir', 'archivos PDF'],
    'pt-br': ['Juntar', 'arquivos PDF'],
  },
  '/tools/edit-image/': {
    es: ['Recortar y', 'girar fotos'],
    'pt-br': ['Recortar e', 'girar fotos'],
  },
  '/tools/extensions/reviews-exporter/': {
    es: ['Reseñas.', 'En un solo archivo', '.md'],
    'pt-br': ['Avaliações.', 'Em um só arquivo', '.md'],
  },
  '/tools/extensions/tilda-helper/': {
    es: ['Copia el', 'ID.', 'Y sigue trabajando.'],
    'pt-br': ['Copie o', 'ID.', 'E continue trabalhando.'],
  },
  '/tools/extensions/taptop-helper/': {
    es: ['Mueve capas', 'en grupo.', 'Publica todas las páginas.'],
    'pt-br': ['Mova camadas', 'em grupo.', 'Publique todas as páginas.'],
  },
  '/tools/extensions/trace-typograf/': {
    es: ['Cuida la tipografía', 'de tus textos.'],
    'pt-br': ['Ajuste a tipografia', 'dos seus textos.'],
  },
  '/tools/figma-plugins/typograf/': {
    es: ['Corrección tipográfica', 'al instante.'],
    'pt-br': ['Tipografia corrigida', 'na hora.'],
  },
  '/tools/figma-plugins/photo-editor/': {
    es: ['Edita tus fotos.', 'Directamente en', 'Figma.'],
    'pt-br': ['Edite suas fotos.', 'Direto no', 'Figma.'],
  },
  '/tools/figma-plugins/clean-layers/': {
    es: ['Elimina', 'las capas ocultas.'],
    'pt-br': ['Remova', 'as camadas ocultas.'],
  },
  '/tools/figma-plugins/style-scanner/': {
    es: ['¿Qué estilos', 'usa tu', 'diseño?'],
    'pt-br': ['Quais estilos', 'o seu layout', 'usa?'],
  },
  '/tools/figma-plugins/pdf-to-svg/': {
    es: ['Del PDF.', 'Directo a', 'Figma.'],
    'pt-br': ['Do PDF.', 'Direto para o', 'Figma.'],
  },
};

function localizeToolHeading(html, url, localeCode) {
  const segments = TOOL_HEADINGS[url]?.[localeCode];
  if (!segments) return html;
  let index = 0;
  const result = html.replace(/(<h1\b[^>]*>)([\s\S]*?)(<\/h1>)/, (_, open, content, close) =>
    open + content.replace(HTML_TOKEN, token => {
      if (token.startsWith('<') || !token.trim()) return token;
      const leading = token.match(/^\s*/)[0];
      const trailing = /&nbsp;$/.test(token) ? ' ' : token.match(/\s*$/)[0];
      return leading + escHtml(segments[index++] ?? token.trim()) + trailing;
    }) + close);
  if (index !== segments.length) throw new Error(`Unexpected heading structure in ${url}`);
  return result;
}

function localizeSectionPage(html, url, localeCode) {
  const phrases = localizedCopy(localeCode);
  const localized = transformSection(html, url, localeCode, phrase => phrases[phrase]);
  return localizeToolHeading(localized, url, localeCode)
    .replace(/(<script\b[^>]*?\ssrc=")([^"]+)"/g, (original, prefix, src) => {
      const match = src.match(TOOL_ASSET_PATH);
      if (!match || !TOOL_ASSETS.includes(match[1])) return original;
      return `${prefix}/${localeCode}${src}"`;
    });
}

function localizedSectionAssets(localeCode) {
  const phrases = localizedCopy(localeCode);
  return TOOL_ASSETS.map(name => ({
    pathname: `/tools/assets/${name}`,
    code: rewriteScript(readToolAsset(name), phrase => phrases[phrase], name.startsWith('lp-')),
  }));
}

const utilityPaths = new Set(tools.map(({ slug }) => `/tools/${slug}/`));
function englishUtility(html, url) {
  if (!utilityPaths.has(url)) return html;
  const phrases = localizedCopy('en');
  const result = transformSection(html, url, 'en', key => phrases[key]);
  if (url !== '/tools/ios-call-screen/') return result;
  return result.replace('toggle-btn active" data-lang="ru"', 'toggle-btn" data-lang="ru"')
    .replace('toggle-btn" data-lang="en"', 'toggle-btn active" data-lang="en"')
    .replace("renderActiveActions('ru')", "renderActiveActions('en')")
    .replace('id="l-msg">Сообщение', 'id="l-msg">Message')
    .replace('id="l-rmnd">Напомнить', 'id="l-rmnd">Remind Me');
}

module.exports = { utilityPaths, englishUtility, sectionPaths, localizeSectionPage, localizedSectionAssets, collectSectionPhrases, collectSectionAssetPhrases };
