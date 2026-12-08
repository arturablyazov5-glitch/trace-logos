const { BASE_ORIGIN: BASE_URL } = require('./en-transform');

// Mirrors the Organization block in index.html — every SEO page carries its own
// copy so an AI crawler/LLM landing directly on a deep page (90% of traffic)
// still sees a publisher entity, not just an anonymous ImageObject/FAQPage.
const FIGMA_PLUGIN_URL  = "https://www.figma.com/community/plugin/1643124536537861799/trace-logos";
const GITHUB_URL        = "https://github.com/arturablyazov5-glitch/trace-logos";
const GITHUB_PROFILE_URL = "https://github.com/rafael-mansurov";
const TELEGRAM_URL      = "https://t.me/mansurov_rafael";
// Shared @id with AUTHOR/AUTHOR_EN in build-blog.js — same real person, same
// entity node, referenced from both the logo pages and the blog so Google/AI
// entity resolution treats them as one Person instead of two disconnected stubs.
const PERSON = {
  "@type": "Person",
  "@id": `${BASE_URL}/#person-rafael-mansurov`,
  "name": "Рафаэль Мансуров",
  "url": TELEGRAM_URL,
  "sameAs": [TELEGRAM_URL, GITHUB_PROFILE_URL],
};
const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${BASE_URL}/#organization`,
  "name": "Trace Logo's",
  "url": `${BASE_URL}/`,
  "logo": `${BASE_URL}/assets/logos/svgs/trace-logos.svg`,
  // More sameAs = higher confidence for AI/Google entity resolution linking
  // this Organization node to the real-world brand (entity clarity/GEO).
  "sameAs": [FIGMA_PLUGIN_URL, GITHUB_URL, TELEGRAM_URL],
  // E-E-A-T: an anonymous Organization has no accountable author behind it —
  // founder ties the catalog to the named Person also credited on every blog post.
  "founder": { "@id": PERSON["@id"] },
};

module.exports = { FIGMA_PLUGIN_URL, ORGANIZATION, PERSON };
