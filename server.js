#!/usr/bin/env node
// Простой статический сервер. Запуск: node server.js
const http = require('http');
const { findArticle } = require('./scripts/lib/blog-sources');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const preview = process.env.FOUNDER_PREVIEW === '1' && process.env.HOST === '127.0.0.1';

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg':  'image/svg+xml; charset=utf-8',
  '.js':   'text/javascript; charset=utf-8',
  '.css':  'text/css',
  '.webp': 'image/webp',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.mp4':  'video/mp4',
};

// Opt-in local review of the profile and its case study. No writes, view fetches
// or other posts from the publishing queue. The regular server stays static.
async function founderPreview(pathname) {
  const { caseSlug, renderProfile } = require('./scripts/build-founder');
  const { collection } = require('./scripts/lib/case-schema');
  const { cases, casePath, renderCase, renderCollection, casesForPost } = require('./scripts/lib/client-cases');
  if (pathname === collection.pathname) return renderCollection();
  const item = cases.find(entry => casePath(entry) === pathname);
  if (item) return renderCase(item);
  const profile = pathname === '/rafael-mansurov/';
  const related = pathname.match(/^\/blog\/([a-z0-9-]+)\/$/)?.[1];
  const postSlug = related && casesForPost(related).length ? related : caseSlug;
  const article = '/blog/' + postSlug + '/';
  if (!profile && pathname !== article && pathname !== '/en' + article) return;
  const { readPost, renderPost } = require('./scripts/build-blog');
  const file = findArticle(path.join(ROOT, 'blog/posts'), postSlug);
  const post = file && readPost(file);
  if (profile) {
    return (await renderProfile(Boolean(post))).replace('/js/founder.min.js', '/js/founder.js');
  }
  if (!post) return;
  const { html, htmlEn } = renderPost(post, 0, [post], {}, {});
  return pathname === article ? html : htmlEn;
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;

  // Preview edits to the shared components without writing generated files.
  // Previously generated pages can still request the standalone banner.
  if (preview && ['/components/site-chrome.min.js', '/components/cookie-consent.min.js'].includes(pathname)) {
    try {
      const { CLASSIC_BUNDLES } = require('./scripts/build-js-bundles');
      const sources = CLASSIC_BUNDLES['components/site-chrome.min.js'];
      const code = sources.map(file => fs.readFileSync(path.join(ROOT, file), 'utf8')).join('\n;\n');
      res.writeHead(200, { 'Content-Type': mime['.js'], 'Cache-Control': 'no-store' });
      return res.end(code);
    } catch (error) {
      console.error(error);
      return res.writeHead(500).end('Could not load preview components.');
    }
  }

  if (preview && pathname.endsWith('/')) {
    try {
      const html = await founderPreview(pathname);
      if (html) {
        res.writeHead(200, { 'Content-Type': mime['.html'], 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' });
        return res.end(html);
      }
    } catch (error) {
      console.error(error);
      return res.writeHead(500).end('Could not render the local profile or article.');
    }
  }

  if (pathname === '/api/logo-finder/history') {
    import('./logo-worker/history.js').then(({history})=>history(req,res))
      .catch(()=>res.writeHead(503).end());
    return;
  }

  if (pathname === '/api/logo-finder') {
    import('./logo-worker/local.js').then(({ serve }) => serve(req, res))
      .catch(() => res.writeHead(503).end());
    return;
  }

  // Normalize path (resolve trailing slash → index.html)
  const normPath = (pathname === '/' || pathname.endsWith('/'))
    ? pathname.replace(/\/?$/, '/index.html')
    : pathname;

  // For /en/* try the generated file first, fall back to non-en version.
  let resolved = normPath;
  if (normPath.startsWith('/en/')) {
    const enFile = path.join(ROOT, decodeURIComponent(normPath));
    if (!fs.existsSync(enFile)) {
      resolved = normPath.slice(3) || '/index.html';
    }
  }

  const file = path.join(ROOT, decodeURIComponent(resolved));
  if (!file.startsWith(ROOT + path.sep) && file !== ROOT) {
    res.writeHead(403); return res.end('Forbidden');
  }

  fs.readFile(file, (err, data) => {
    if (err) {
      return fs.readFile(path.join(ROOT, '404.html'), (e2, page) => {
        res.writeHead(404, { 'Content-Type': mime['.html'] });
        res.end(e2 ? 'Not found' : page);
      });
    }
    const ext = path.extname(file);
    const headers = { 'Content-Type': mime[ext] || 'application/octet-stream' };
    if (['.mp4', '.ogg', '.mp3'].includes(ext)) {
      headers['Accept-Ranges'] = 'bytes';
      const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
      if (range) {
        const start = Number(range[1]);
        const end = range[2] ? Math.min(Number(range[2]), data.length - 1) : data.length - 1;
        if (start > end) return res.writeHead(416, { 'Content-Range': 'bytes */' + data.length }).end();
        headers['Content-Range'] = `bytes ${start}-${end}/${data.length}`;
        headers['Content-Length'] = end - start + 1;
        res.writeHead(206, headers);
        return res.end(data.subarray(start, end + 1));
      }
    }
    if (ext === '.js' || ext === '.css' || ext === '.html') headers['Cache-Control'] = 'no-store';
    // Админка не должна индексироваться (и в прод она не деплоится — см. .gitignore).
    if (pathname.startsWith('/admin')) headers['X-Robots-Tag'] = 'noindex, nofollow';
    res.writeHead(200, headers);
    res.end(data);
  });
}).listen(PORT, process.env.HOST, () => {
  console.log(`Открой: http://localhost:${PORT}`);
});
