const fs = require('node:fs');
const path = require('node:path');
const { parseArticleMarkdown } = require('./blog-sources');

const LOCALES = {
  es: {
    locale: 'es', ogLocale: 'es_ES', blog: 'Blog', blogTitle: 'Blog de Trace Logo\'s',
    read: 'Leer el artículo', readTime: 'min de lectura', updated: 'Actualizado el',
    onPage: 'En esta página', progress: 'Progreso de lectura',
    code: 'código', copy: 'Copiar', copied: 'Copiado',
    widgets: { logo: 'Logotipo de', fullLogo: 'Logotipo completo de', top: 'Más descargados', downloads: 'Descargas de nuestro catálogo' },
    callouts: { note: 'Nota', tip: 'Consejo', warning: 'Importante', success: 'Permitido', danger: 'No permitido' },
  },
  'pt-br': {
    locale: 'pt-BR', ogLocale: 'pt_BR', blog: 'Blog', blogTitle: 'Blog do Trace Logo\'s',
    read: 'Ler o artigo', readTime: 'min de leitura', updated: 'Atualizado em',
    onPage: 'Neste artigo', progress: 'Progresso da leitura',
    code: 'código', copy: 'Copiar', copied: 'Copiado',
    widgets: { logo: 'Logotipo de', fullLogo: 'Logotipo completo de', top: 'Mais baixados', downloads: 'Downloads do nosso catálogo' },
    callouts: { note: 'Nota', tip: 'Dica', warning: 'Importante', success: 'Permitido', danger: 'Não permitido' },
  },
};

function localDate(iso, lang) {
  return new Intl.DateTimeFormat(LOCALES[lang].locale, {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(`${iso}T12:00:00Z`));
}

// Follow the site's Europe/Moscow publication schedule, including around midnight.
function localPublicationDay() {
  const parts = new Intl.DateTimeFormat('en', {
    timeZone: 'Europe/Moscow', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(new Date());
  const fields = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${fields.year}-${fields.month}-${fields.day}`;
}

function privateTranslationsDir(root) {
  // Keep unpublished translations outside the public Git checkout.
  return process.env.TRACE_BLOG_TRANSLATIONS_DIR ||
    path.resolve(root, '..', 'blog-translations-pending');
}

function readTranslations(directory, lang) {
  const file = path.join(directory, `${lang}.json`);
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
}

function readArticleTranslation(directory, lang) {
  const source = fs.readFileSync(path.join(directory, lang + '.md'), 'utf8');
  const { meta, body } = parseArticleMarkdown(source);
  const tags = meta.tags?.split(',').map(tag => tag.trim()).filter(Boolean);
  return { ...meta, body, tags };
}

function validateTranslation(translation, lang, slug) {
  const { title, description, body, tags } = translation ?? {};
  if (![title, description, body].every(value => typeof value === 'string' && value.trim()) ||
      !Array.isArray(tags) || !tags.every(tag => typeof tag === 'string')) {
    throw new Error(`Invalid ${lang} blog translation: ${slug}`);
  }
  return { title, description, body, tags };
}

// A local build can render scheduled translations alongside the RU/EN sources.
// Never change the publication clock or promote a future entry into public JSON.
function blogBuildPosts(posts) {
  if (process.env.TRACE_BLOG_INCLUDE_SCHEDULED === '1') return posts;
  const day = localPublicationDay();
  return posts.filter(post => post.date <= day);
}

function loadLocalizedPosts(root, posts) {
  const due = blogBuildPosts(posts);
  return Object.fromEntries(Object.keys(LOCALES).map(lang => {
    const translations = {
      ...readTranslations(privateTranslationsDir(root), lang),
      ...readTranslations(path.join(root, 'blog', 'translations'), lang),
    };
    const localized = due.flatMap(post => {
      const directory = path.join(root, 'blog/posts', post.slug);
      const bundled = fs.existsSync(path.join(directory, 'ru.md'));
      const translation = bundled ? readArticleTranslation(directory, lang) : translations[post.slug];
      if (!bundled && !translation) return [];
      const { title, description, body, tags } = validateTranslation(translation, lang, post.slug);
      return [{ ...post, title, description, body, tags, tags_en: tags }];
    });
    return [lang, localized];
  }));
}

// Only the scheduled publication command copies due entries into the public source.
function promoteLocalBlogTranslations(root, posts, sanitizeBody) {
  const day = localPublicationDay();
  const directory = path.join(root, 'blog', 'translations');
  const changes = [];
  for (const lang of Object.keys(LOCALES)) {
    const pending = readTranslations(privateTranslationsDir(root), lang);
    const published = readTranslations(directory, lang);
    const eligible = posts.filter(({ slug, date }) =>
      date <= day && !fs.existsSync(path.join(root, 'blog/posts', slug, 'ru.md')) && Object.hasOwn(pending, slug) && !Object.hasOwn(published, slug));
    if (!eligible.length) continue;
    for (const { slug } of eligible) {
      const translation = validateTranslation(pending[slug], lang, slug);
      published[slug] = { ...translation, body: sanitizeBody(translation.body) };
    }
    changes.push({ lang, published });
  }
  for (const { lang, published } of changes) {
    fs.mkdirSync(directory, { recursive: true });
    const file = path.join(directory, `${lang}.json`);
    const temp = `${file}.${process.pid}.tmp`;
    fs.writeFileSync(temp, JSON.stringify(published, null, 2) + '\n');
    fs.renameSync(temp, file);
  }
}

function pruneLocalizedPosts(directory, posts) {
  if (!fs.existsSync(directory)) return;
  const keep = new Set(posts.map(post => post.slug));
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isDirectory() || keep.has(entry.name)) continue;
    const leaf = path.join(directory, entry.name);
    const page = path.join(leaf, 'index.html');
    if (fs.existsSync(page)) fs.unlinkSync(page);
    if (!fs.readdirSync(leaf).length) fs.rmdirSync(leaf);
  }
}

module.exports = { LOCALES, localDate, localPublicationDay, blogBuildPosts, loadLocalizedPosts, promoteLocalBlogTranslations, pruneLocalizedPosts };
