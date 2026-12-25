const { BASE_ORIGIN: BASE_URL } = require('./en-transform');

// Mirrors the Organization block in index.html — every SEO page carries its own
// copy so an AI crawler/LLM landing directly on a deep page (90% of traffic)
// still sees a publisher entity, not just an anonymous ImageObject/FAQPage.
const FIGMA_PLUGIN_URL  = "https://www.figma.com/community/plugin/1643124536537861799/trace-logos";
const GITHUB_URL        = "https://github.com/arturablyazov5-glitch/trace-logos";
const FIGMA_PUBLISHER_URL = "https://www.figma.com/@trace_logos";

// The profile template and JSON-LD share the same public identities.
const profiles = [
  { name: 'TenChat', url: 'https://tenchat.ru/mansurov_rafael', icon: 'tenchat' },
  { name: 'vc.ru', url: 'https://vc.ru/id6050143' },
  { name: 'GitHub', url: 'https://github.com/arturablyazov5-glitch', icon: 'github' },
  { name: 'Pinterest', url: 'https://www.pinterest.com/rafael_mansurov/', icon: 'pinterest' },
  { name: 'Threads', url: 'https://www.threads.com/@mansurov_rafaell', icon: 'threads' },
  { name: 'Instagram', url: 'https://www.instagram.com/mansurov_rafaell/', icon: 'instagram' },
];
const channels = [
  { name: 'Telegram', url: 'https://t.me/mansurov_web', icon: 'telegram' },
  { name: 'YouTube', url: 'https://www.youtube.com/@mansurov_rafael', icon: 'youtube' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@mansurov_rafael', icon: 'tiktok' },
];
const projectLinks = [
  { name: 'Каталог', url: BASE_URL + '/', icon: 'trace-logos' },
  { name: 'Исходники', url: GITHUB_URL, icon: 'github' },
  { name: 'Figma', url: FIGMA_PUBLISHER_URL, icon: 'figma' },
];
// Shared @id with AUTHOR/AUTHOR_EN in build-blog.js — same real person, same
// entity node, referenced from both the logo pages and the blog so Google/AI
// entity resolution treats them as one Person instead of two disconnected stubs.
const PERSON = {
  "@type": "Person",
  "@id": `${BASE_URL}/#person-rafael-mansurov`,
  "name": "Рафаэль Мансуров",
  "alternateName": "Rafael Mansurov",
  "jobTitle": "Лэндолог",
  "knowsAbout": [
    "Маркетинг", "Копирайтинг", "UX-дизайн", "UI-дизайн", "Веб-аналитика",
    "Методология проектирования сайтов", "Веб-дизайн", "SEO", "Разработка сайтов"
  ],
  "url": `${BASE_URL}/rafael-mansurov/`,
  "sameAs": profiles.map(({ url }) => url),
};
const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${BASE_URL}/#organization`,
  "name": "Trace Logo's",
  "url": `${BASE_URL}/`,
  "logo": `${BASE_URL}/assets/logos/svgs/trace-logos.svg`,
  // More sameAs = higher confidence for AI/Google entity resolution linking
  // this Organization node to the real-world brand (entity clarity/GEO).
  "sameAs": [FIGMA_PLUGIN_URL, GITHUB_URL, FIGMA_PUBLISHER_URL],
  // E-E-A-T: an anonymous Organization has no accountable author behind it —
  // founder ties the catalog to the named Person also credited on every blog post.
  "founder": { "@id": PERSON["@id"] },
};

module.exports = { FIGMA_PLUGIN_URL, ORGANIZATION, PERSON, profiles, channels, projectLinks };
