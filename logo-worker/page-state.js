// A successful HTTP response may be an interstitial or a parking template.
// Require page-level evidence so a CAPTCHA widget on a real site stays valid.
export function pageState(html) {
  const prefix = html.slice(0, 100000);
  const title = prefix.match(/<title\b[^>]*>([^<]{0,300})<\/title>/i)?.[1]?.trim() || '';
  const challengeTitle = /^(?:just a moment[.!…]*|checking (?:your )?browser[.!…]*|browser verification|security check|access denied|attention required[! ]*(?:\| cloudflare)?|verify (?:that )?you are (?:a )?human|вы не робот\??|проверка браузера|проверка безопасности|доступ ограничен|доступ запрещён)$/i;
  const challengeHeading = /<(?:h1|h2)\b[^>]*>\s*(?:вы не робот\??|browser verification|checking your browser|verify (?:that )?you are human|проверка браузера)\s*<\/(?:h1|h2)>/i;
  const challengeMarkup = /(?:id=["'](?:challenge-form|challenge-stage|cf-challenge-running|captcha)["']|\/cdn-cgi\/challenge-platform\/|smartcaptcha|captcha-container)/i;
  if (challengeTitle.test(title) || challengeHeading.test(prefix) && challengeMarkup.test(prefix)) return 'blocked';
  // Some JS-only security interstitials have no meaningful title or form.
  const emptyTitle=!title || /^[.\s…]+$/.test(title);
  const delayedRefresh=/<meta\b[^>]*http-equiv=["']refresh["'][^>]*content=["'][1-9]\d*;/i.test(prefix);
  if (emptyTitle && delayedRefresh && /<noscript\b[^>]*>[^<]{0,150}javascript (?:is )?disabled/i.test(prefix)) return 'blocked';
  const spinnerOnly=!title && html.length<50000 && /<img\b[^>]*src=["']data:image\/gif/i.test(prefix) && !/<(?:header|main|article|nav)\b/i.test(prefix);
  if (spinnerOnly && /document\.cookie/.test(prefix) && /location\.reload/.test(prefix)) return 'blocked';
  const sale = /(?:domain (?:name )?(?:is )?for sale|домен(?:ное имя)?\s+[^<\n]{0,80}(?:прода[её]тся|выставлен[о]? на продажу)|домен\s+прода[её]тся|domain parking|домен припаркован|купить домен)/i;
  if (sale.test(title) && /reg\.ru|sedo\.|parkingcrew|afternic|dan\.com|domainmarket|domain parking|домен[^<]{0,80}прода/i.test(prefix)) return 'empty';
  if (/domain_page/i.test(prefix) && /shopbtn|domain[-_]parking/i.test(prefix) && /reg\.ru|sedo\.|parkingcrew|afternic/i.test(prefix)) return 'empty';
}
