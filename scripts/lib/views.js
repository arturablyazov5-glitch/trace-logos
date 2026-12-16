const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { loadEnv } = require('./load-env');

const holdState = path.resolve(__dirname, '../../.blog-embargo-backup/state.json');
const blogViewsRequired = () => process.env.TRACE_REQUIRE_BLOG_VIEWS === '1' || fs.existsSync(holdState);

async function getBlogViews({ required = blogViewsRequired() } = {}) {
  loadEnv();
  const { SUPABASE_URL, ADMIN_KEY } = process.env;

  if (!SUPABASE_URL || !ADMIN_KEY) {
    const message = 'Для загрузки просмотров блога нужны SUPABASE_URL и ADMIN_KEY в .env или окружении сборки.';
    if (required) throw new Error(message);
    console.warn(message);
    return {};
  }

  const url = `${SUPABASE_URL}/functions/v1/track`;

  try {
    const data = await fetchJson(url, ADMIN_KEY);
    const rows = data.post_views;
    if (!Array.isArray(rows) || rows.some(row =>
      typeof row?.slug !== 'string' || !row.slug || !Number.isSafeInteger(row.count) || row.count < 0
    )) {
      throw new Error('некорректный формат ответа');
    }
    if (!rows.some(row => row.count > 0)) throw new Error('ответ не содержит просмотров');
    return Object.fromEntries(rows.map(row => [row.slug, row.count]));
  } catch {
    const message = 'Не удалось получить корректную статистику просмотров блога из Supabase. Проверьте доступ и ответ track.';
    if (required) throw new Error(message);
    console.warn(message);
    return {};
  }
}

async function fetchJson(url, adminKey) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(url, {
      headers: { 'x-admin-key': adminKey },
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error(await res.text());
    }

    return await res.json();
  } catch (err) {
    try {
      const out = execFileSync('curl', [
        '-fsS',
        '--connect-timeout', '20',
        '--max-time', '60',
        '-H', `x-admin-key: ${adminKey}`,
        url,
      ], { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
      return JSON.parse(out);
    } catch (curlErr) {
      throw new Error(curlErr?.stderr?.toString().trim() || curlErr?.message || err?.message || 'Failed to fetch blog views');
    }
  } finally {
    clearTimeout(timeout);
  }
}

module.exports = { getBlogViews, blogViewsRequired };
